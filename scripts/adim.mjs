// Gerçek tıklama: Maho'nun bastığı yere gerçekten basar, ne olduğunu ve yeni ekranı verir.
// Her çağrıda sayfa sıfırdan açılır ve eylemler baştan sırayla tekrarlanır (durumsuz, güvenilir).
// Kullanım: calistir.sh adim <url> <cikti.png> <web|mobil|tablet> '<eylemler JSON>' [--seviye=3]
// Eylem: {"t":"yazi","v":"Kaydet"} yazıya tıkla | {"t":"nokta","x":200,"y":300} | {"t":"yaz","v":"500"} | {"t":"kaydir"}
import { chromium } from 'playwright';
import { writeFileSync } from 'node:fs';
const [, , url, out, mod = 'web', json = '[]', ...bayrak] = process.argv;
const VP = { web: [1366, 768], mobil: [390, 844], tablet: [820, 1180] }[mod];
if (!url || !out || !VP) { console.error('kullanim: adim <url> <cikti.png> <web|mobil|tablet> \'[eylemler]\' [--seviye=3]'); process.exit(2); }
const eylemler = JSON.parse(json);
const zor = bayrak.includes('--seviye=3');
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: VP[0], height: VP[1] }, isMobile: mod === 'mobil', hasTouch: mod !== 'web' });
const p = await ctx.newPage();
await p.goto(url, { waitUntil: 'load' });
if (zor) await p.addStyleTag({ content: 'html{filter:blur(.7px) contrast(.8) brightness(1.25)!important}' });
await p.waitForTimeout(1000);
const gor = async () => p.screenshot();
const ETK = 'a[href],button,input,select,textarea,summary,[role=button],[role=link],[role=tab],[onclick]';
const kayit = [];
for (const [i, a] of eylemler.entries()) {
  const once = await gor(), onceUrl = p.url();
  const k = { adim: i + 1, eylem: a };
  try {
    if (a.t === 'kaydir') { await p.mouse.wheel(0, Math.round(VP[1] * 0.7)); k.not = 'sayfa aşağı kaydırıldı'; }
    else if (a.t === 'yaz') { await p.keyboard.type(String(a.v), { delay: 30 }); }
    else {
      let x = a.x, y = a.y;
      if (a.t === 'yazi') {
        // Önce basılabilir öğe (düğme/bağlantı), sonra alan etiketi, sonra ipucu yazısı, en son düz yazı.
        const adaylar = [p.locator(ETK).filter({ hasText: a.v }), p.getByLabel(a.v), p.getByPlaceholder(a.v), p.getByText(a.v)];
        let bx = null;
        for (const c of adaylar) { const l = c.locator('visible=true').first(); if (await l.count()) { bx = await l.boundingBox({ timeout: 1500 }); if (bx) break; } }
        if (!bx) throw new Error('ekranda bu yazı bulunamadı');
        x = bx.x + bx.width / 2; y = bx.y + bx.height / 2;
      }
      k.nokta = [Math.round(x), Math.round(y)];
      k.dokunulan = await p.evaluate(([x, y, ETK]) => {
        const e = document.elementFromPoint(x, y); if (!e) return 'boş alan';
        const et = e.closest(ETK);
        return et ? `<${et.tagName.toLowerCase()}> "${(et.innerText || et.value || et.getAttribute('aria-label') || '').trim().slice(0, 30)}"` : `etkileşimsiz alan <${e.tagName.toLowerCase()}>`;
      }, [x, y, ETK]);
      await (mod === 'web' ? p.mouse.click(x, y) : p.touchscreen.tap(x, y));
    }
  } catch (e) { k.hata = String(e.message).split('\n')[0]; }
  await p.waitForTimeout(500);
  if (/^<(button|a|summary)/.test(k.dokunulan || "")) { await p.evaluate(() => document.activeElement && document.activeElement.blur()); await p.mouse.move(0, 0); await p.waitForTimeout(200); }
  const sonra = await gor();
  k.tepki = Buffer.compare(once, sonra) !== 0 || onceUrl !== p.url();
  // Alan kutusuna basınca odak o kutudaysa tepki sayılır (kutu zaten odaklıysa görüntü değişmez, ama yazılabilir).
  if (!k.tepki && /^<(input|textarea|select)/.test(k.dokunulan || '')) {
    const odakAlan = await p.evaluate(() => /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || ''));
    if (odakAlan) { k.tepki = true; k.not = 'kutu zaten odaklıydı, yazmaya hazır'; }
  }
  if (p.url() !== onceUrl) k.yeni_url = p.url();
  // Ekranda beliren uyarı/hata/bildirim metinleri: kısa ya da belirsizse (örn. yalnız "yok") rapora bulgu olur.
  const mesajlar = await p.evaluate(() => [...document.querySelectorAll('[role=alert],[role=status],[class*=error i],[class*=alert i],[class*=toast i],[class*=invalid i]')]
    .filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; })
    .map((e) => (e.innerText || '').replace(/\s+/g, ' ').trim()).filter((t) => t && t.length < 300));
  if (mesajlar.length) k.mesajlar = [...new Set(mesajlar)].slice(0, 4);
  kayit.push(k);
}
writeFileSync(out, await gor());
console.log(JSON.stringify({ cikti: out, adimlar: kayit }, null, 2));
await b.close();
