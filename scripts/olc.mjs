// Ölçüm: sayfanın kodundan nesnel bulgular (Maho'nun yorumunu tamamlar, yerine geçmez).
// Kullanım: calistir.sh olc <url> [web|mobil|tablet]
import { chromium } from 'playwright';
const [, , url, mod = 'web'] = process.argv;
const VP = { web: [1366, 768], mobil: [390, 844], tablet: [820, 1180] }[mod];
if (!url || !VP) { console.error('kullanim: olc <url> [web|mobil|tablet]'); process.exit(2); }
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: VP[0], height: VP[1] }, isMobile: mod === 'mobil', hasTouch: mod !== 'web' });
const p = await ctx.newPage();
await p.goto(url, { waitUntil: 'load' });
await p.waitForTimeout(1200);
const shot = 'data:image/png;base64,' + (await p.screenshot()).toString('base64');
const sonuc = await p.evaluate(async ({ mod, vh, vw, shot }) => {
  const minHedef = { web: 36, tablet: 44, mobil: 48 }[mod];
  const YABANCI = /\b(submit|dashboard|sync|save|cancel|delete|settings|profile|filter|draft|login|logout|sign ?in|sign ?up|home|search|send|token|upload|download|next|back|confirm|apply|reset|refresh|invoice|checkout|ok)\b/i;
  const ETK = 'a[href],button,input:not([type=hidden]),select,textarea,[role=button],[role=link],[role=tab],[onclick],summary';
  const gorunur = (e) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && s.opacity !== '0'; };
  const rgb = (c) => { const m = c.match(/[\d.]+/g); return m ? m.map(Number) : [0, 0, 0, 1]; };
  const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
  const arka = (e) => { for (let x = e; x; x = x.parentElement) { const c = rgb(getComputedStyle(x).backgroundColor); if ((c[3] ?? 1) > .5) return c; } return [255, 255, 255, 1]; };
  // Arka plan rengi: önce gerçek ekran pikselinden (gradyan, resim, yarı saydam katman doğru okunur);
  // eleman ilk ekranın dışındaysa DOM'daki düz arka plana düşer.
  const img = new Image(); await new Promise((r) => { img.onload = r; img.src = shot; });
  const cv = document.createElement('canvas'); cv.width = vw; cv.height = vh;
  const cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(img, 0, 0);
  const pikselArka = (e, yaz) => {
    const r = e.getBoundingClientRect();
    const x = Math.max(0, Math.floor(r.left)), y = Math.max(0, Math.floor(r.top));
    const w = Math.min(vw, Math.ceil(r.right)) - x, h = Math.min(vh, Math.ceil(r.bottom)) - y;
    if (w < 4 || h < 4 || r.bottom > vh + 1 || r.right > vw + 1) return null;
    // Üstü başka bir katmanla (sabit çubuk, pencere) örtülüyse piksel o katmana aittir: DOM arka planına düş.
    const ust = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    if (ust && ust !== e && !e.contains(ust) && !ust.contains(e)) return null;
    const d = cx.getImageData(x, y, Math.min(w, 300), Math.min(h, 80)).data, sayac = new Map();
    for (let i = 0; i < d.length; i += 4) {
      if (Math.abs(d[i] - yaz[0]) + Math.abs(d[i + 1] - yaz[1]) + Math.abs(d[i + 2] - yaz[2]) < 60) continue;
      const k = ((d[i] >> 4) << 8) | ((d[i + 1] >> 4) << 4) | (d[i + 2] >> 4);
      const v = sayac.get(k) || [0, 0, 0, 0]; v[0]++; v[1] += d[i]; v[2] += d[i + 1]; v[3] += d[i + 2]; sayac.set(k, v);
    }
    let en = null; for (const v of sayac.values()) if (!en || v[0] > en[0]) en = v;
    return en ? [en[1] / en[0], en[2] / en[0], en[3] / en[0], 1] : null;
  };
  const kontrast = (e) => { const yaz = rgb(getComputedStyle(e).color); const a = lum(yaz), c = lum(pikselArka(e, yaz) || arka(e)); const [h, l] = a > c ? [a, c] : [c, a]; return (h + .05) / (l + .05); };
  const etiket = (e) => (e.innerText || e.value || '').trim();
  const kisa = (e) => `<${e.tagName.toLowerCase()}> "${(etiket(e) || e.getAttribute('aria-label') || e.placeholder || '').slice(0, 30)}"`;
  const bul = { kucuk_hedef: [], kucuk_yazi: [], dusuk_kontrast: [], sadece_ikon: [], etiketsiz_alan: [], yabanci_kelime: [], ekran_alti: [], esit_dugme: [], kirik_gorsel: [], ipucu_dolu_gibi: [], teknik_mesaj: [] };
  const etkin = [...document.querySelectorAll(ETK)].filter(gorunur);
  for (const e of etkin) {
    const r = e.getBoundingClientRect();
    if (Math.min(r.width, r.height) < minHedef) bul.kucuk_hedef.push(`${kisa(e)} ${Math.round(r.width)}x${Math.round(r.height)}px (en az ${minHedef})`);
    const t = etiket(e);
    if (!t && !/^(input|select|textarea)$/i.test(e.tagName)) bul.sadece_ikon.push(`${kisa(e)} yazısız`);
    if (t && /^[\p{Extended_Pictographic}←-⇿☰⚙✕✖\s]+$/u.test(t)) bul.sadece_ikon.push(`${kisa(e)} yalnız simge`);
    if (/^(input|select|textarea)$/i.test(e.tagName) && !/^(button|submit|reset|checkbox|radio)$/i.test(e.type)) {
      if (!(e.labels && e.labels.length) && !e.getAttribute('aria-label') && !e.getAttribute('aria-labelledby')) bul.etiketsiz_alan.push(`${kisa(e)}: kalıcı etiketi yok${e.placeholder ? ' (yalnız ipucu yazısı)' : ''}`);
    }
    if (e.placeholder && (/^[•●*·.\s]{4,}$/.test(e.placeholder) || /^[\w.+-]+@[\w-]+\.[\w.]+$/.test(e.placeholder) || /^[\d\s().+-]{7,}$/.test(e.placeholder))) bul.ipucu_dolu_gibi.push(`${kisa(e)}: ipucu yazısı gerçek değer gibi ("${e.placeholder}"), kutu dolu sanılır`);
    if (r.top + r.height / 2 > vh) bul.ekran_alti.push(`${kisa(e)} ilk ekranın altında`);
    else if (r.bottom > vh + 4) bul.ekran_alti.push(`${kisa(e)} ilk ekranda yarım kesiliyor`);
  }
  for (const e of document.querySelectorAll('body *')) {
    if (!gorunur(e)) continue;
    const kendi = [...e.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim()).map((n) => n.textContent.trim()).join(' ');
    if (!kendi) continue;
    const fs = parseFloat(getComputedStyle(e).fontSize);
    // İkon üstte, etiket altta kutu düğmede (alt sekme çubuğu gibi) 12px yeter: kutu en az 48x48 ve ikon en az 20px ise.
    const kutu = e.closest('button,a,[role=button],[role=tab]'), ik = kutu && kutu.querySelector('svg,img');
    const ikonAlti = !!ik && kutu.getBoundingClientRect().height >= 48 && kutu.getBoundingClientRect().width >= 48 && ik.getBoundingClientRect().height >= 20 && ik.getBoundingClientRect().bottom <= e.getBoundingClientRect().bottom - fs / 2;
    if (fs < (ikonAlti ? 12 : 14)) bul.kucuk_yazi.push(`"${kendi.slice(0, 30)}" ${fs}px (en az 14, tercihen 16)`);
    const k = kontrast(e);
    const iri = fs >= 24 || (fs >= 18.66 && parseInt(getComputedStyle(e).fontWeight) >= 700); // WCAG: iri yazıda 3:1 yeter
    const esik = iri ? 3 : 4.5;
    if (k < esik - 0.05) bul.dusuk_kontrast.push(`"${kendi.slice(0, 30)}" kontrast ${k.toFixed(1)}:1 (en az ${esik}${iri ? ', iri yazı' : ''})`);
    const tk = kendi.match(/\b(error|exception|invalid|failed|undefined|null|NaN|stack ?trace|SQLSTATE|validation\.[\w.]+|HTTP ?[45]\d\d)\b|\[object Object\]/i);
    if (tk) bul.teknik_mesaj.push(`"${kendi.slice(0, 40)}" → teknik dil "${tk[0]}"`);
    const y = kendi.match(YABANCI);
    if (y) bul.yabanci_kelime.push(`"${kendi.slice(0, 30)}" → "${y[0]}"`);
  }
  for (const im of document.querySelectorAll('img')) if (gorunur(im) && im.complete && im.naturalWidth === 0) bul.kirik_gorsel.push(`<img> ${(im.alt || im.getAttribute('src') || '').slice(0, 40)}: yüklenmemiş`);
  const gruplar = new Map();
  for (const e of etkin.filter((x) => /^(button|a)$/i.test(x.tagName) || x.getAttribute('role') === 'button')) {
    const r = e.getBoundingClientRect(); if (r.top > vh) continue;
    const anahtar = e.parentElement; const s = getComputedStyle(e);
    const g = gruplar.get(anahtar) || []; g.push({ e, bg: s.backgroundColor, w: Math.round(r.width / 20) }); gruplar.set(anahtar, g);
  }
  for (const g of gruplar.values()) if (g.length >= 3 && new Set(g.map((x) => x.bg)).size === 1) bul.esit_dugme.push(`${g.length} düğme aynı görünümde: ${g.map((x) => kisa(x.e)).join(', ')}`);
  const ozet = {}; for (const k in bul) { bul[k] = [...new Set(bul[k])].slice(0, 25); ozet[k] = bul[k].length; }
  return { ozet, bulgular: bul, etkilesimli_oge: etkin.length };
}, { mod, vh: VP[1], vw: VP[0], shot });
console.log(JSON.stringify({ url, mod, ...sonuc }, null, 2));
await b.close();
