// Tasarım dili envanteri: ekranda kullanılan renk, yazı tipi, boyut, köşe, gölge ve CSS değişkenleri.
// Kullanım: calistir.sh stil <url> [web|mobil|tablet]
import { chromium } from 'playwright';
const [, , url, mod = 'web'] = process.argv;
const VP = { web: [1366, 768], mobil: [390, 844], tablet: [820, 1180] }[mod];
if (!url || !VP) { console.error('kullanim: stil <url> [web|mobil|tablet]'); process.exit(2); }
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: VP[0], height: VP[1] } });
await p.goto(url, { waitUntil: 'load' });
await p.waitForTimeout(1200);
const sonuc = await p.evaluate(() => {
  const say = {}; const ekle = (k, v) => { if (!v) return; (say[k] ||= new Map()).set(v, (say[k].get(v) || 0) + 1); };
  for (const e of document.querySelectorAll('body, body *')) {
    const r = e.getBoundingClientRect(); if (!r.width || !r.height) continue;
    const s = getComputedStyle(e);
    if ([...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) { ekle('yazi_rengi', s.color); ekle('yazi_boyutu', s.fontSize); ekle('yazi_agirligi', s.fontWeight); ekle('yazi_tipi', s.fontFamily.split(',')[0].replace(/"/g, '')); }
    if (s.backgroundColor !== 'rgba(0, 0, 0, 0)') ekle('arka_plan', s.backgroundColor);
    if (s.backgroundImage.includes('gradient')) ekle('gradyan', s.backgroundImage.slice(0, 90));
    if (s.borderRadius !== '0px') ekle('kose', s.borderRadius);
    if (s.boxShadow !== 'none') ekle('golge', s.boxShadow);
    if (e.matches('button,[role=button],input[type=submit]')) ekle('dugme', `bg ${s.backgroundColor} · yazı ${s.color} ${s.fontSize}/${s.fontWeight} · köşe ${s.borderRadius} · yükseklik ${Math.round(r.height)}`);
  }
  const degiskenler = {};
  const kok = getComputedStyle(document.documentElement);
  for (const ad of kok) if (ad.startsWith('--') && Object.keys(degiskenler).length < 60) degiskenler[ad] = kok.getPropertyValue(ad).trim().slice(0, 60);
  const cik = {}; for (const k in say) cik[k] = [...say[k]].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([v, n]) => `${v} (${n})`);
  return { ...cik, css_degiskenleri: degiskenler };
});
console.log(JSON.stringify({ url, mod, ...sonuc }, null, 2));
await b.close();
