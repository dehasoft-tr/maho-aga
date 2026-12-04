// Maho eğitim arayüzü. Yalnız 127.0.0.1'i dinler. Veri: ~/.config/maho-aga/ (depoya girmez).
import { createServer } from 'node:http';
import { readFileSync, appendFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import { EKSENLER, EKRANLAR, sayfa } from './ornek.mjs';
import { ozetle, metin } from './tercih.mjs';
const PORT = Number(process.env.PORT || 8765);
const VERI = process.env.MAHO_VERI || join(homedir(), '.config', 'maho-aga');
mkdirSync(VERI, { recursive: true });
const DOSYA = join(VERI, 'secimler.jsonl'), TERCIH = join(VERI, 'tercihler.md');
const oku = () => (existsSync(DOSYA) ? readFileSync(DOSYA, 'utf8').split('\n').filter(Boolean).map((s) => JSON.parse(s)) : []);
const rastgele = (l) => l[Math.floor(Math.random() * l.length)];
const bekleyen = new Map();
function ciftUret() {
  const k = oku();
  // En az sorulmuş ekseni seç; o eksende en az sorulmuş iki değeri karşılaştır.
  const say = {}; for (const x of k) { say[x.eksen] = (say[x.eksen] || 0) + 1; for (const d of [x.a[x.eksen], x.b[x.eksen]]) say[`${x.eksen}.${d}`] = (say[`${x.eksen}.${d}`] || 0) + 1; }
  const enAz = (l, anahtar) => { const m = Math.min(...l.map((e) => say[anahtar(e)] || 0)); return rastgele(l.filter((e) => (say[anahtar(e)] || 0) === m)); };
  const eksen = enAz(Object.keys(EKSENLER), (e) => e);
  const ekran = rastgele(Object.keys(EKRANLAR).filter((e) => EKRANLAR[e].eksen.includes(eksen)));
  const d = Object.keys(EKSENLER[eksen].deger);
  const bir = enAz(d, (v) => `${eksen}.${v}`), iki = rastgele(d.filter((v) => v !== bir));
  // Diğer eksenler iki ekranda aynı: kesinleşmiş tercih varsa o, yoksa ölçülü bir varsayılan.
  const taban = { dugme: 'orta', renk: 'marka', zemin: 'kart', kose: 'orta', yogunluk: 'normal', yardim: 'kisa', eylem: 'yazi', ikincil: 'dugme' };
  for (const s of ozetle(k).kesin) for (const [e, t] of Object.entries(EKSENLER)) if (t.ad === s.eksen) taban[e] = Object.keys(t.deger).find((v) => t.deger[v] === s.tercih) || taban[e];
  const [x, y] = Math.random() < .5 ? [bir, iki] : [iki, bir];
  const c = { id: randomUUID(), ekran, eksen, a: { ...taban, [eksen]: x }, b: { ...taban, [eksen]: y } };
  bekleyen.set(c.id, c); if (bekleyen.size > 50) bekleyen.delete(bekleyen.keys().next().value);
  return { id: c.id, ekranAdi: EKRANLAR[ekran].ad, a: sayfa(ekran, c.a), b: sayfa(ekran, c.b) };
}
const durum = () => { const k = oku(); return { toplam: k.length, ...ozetle(k), dosya: TERCIH }; };
const gonder = (res, kod, govde, tip = 'application/json') => { res.writeHead(kod, { 'content-type': `${tip}; charset=utf-8`, 'cache-control': 'no-store' }); res.end(tip === 'application/json' ? JSON.stringify(govde) : govde); };
createServer((req, res) => {
  // DNS yeniden bağlama ve başka sitelerden istek koruması.
  if (!/^(127\.0\.0\.1|localhost):\d+$/.test(req.headers.host || '')) return gonder(res, 403, { hata: 'yalnız yerel' });
  if (req.method === 'GET' && req.url === '/') return gonder(res, 200, readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'arayuz.html'), 'utf8'), 'text/html');
  if (req.method === 'GET' && req.url === '/cift') return gonder(res, 200, ciftUret());
  if (req.method === 'GET' && req.url === '/durum') return gonder(res, 200, durum());
  if (req.method === 'POST' && (req.url === '/sec' || req.url === '/geri')) {
    if (!String(req.headers['content-type']).startsWith('application/json')) return gonder(res, 415, { hata: 'json bekleniyor' });
    let g = ''; req.on('data', (p) => { g += p; if (g.length > 5000) req.destroy(); });
    req.on('end', () => {
      if (req.url === '/geri') { const k = oku().slice(0, -1); writeFileSync(DOSYA, k.map((x) => JSON.stringify(x) + '\n').join('')); writeFileSync(TERCIH, metin(k)); return gonder(res, 200, durum()); }
      let v; try { v = JSON.parse(g); } catch { return gonder(res, 400, { hata: 'bozuk json' }); }
      const c = bekleyen.get(v.id);
      if (!c || !['A', 'B', 'ikisi_iyi', 'ikisi_kotu'].includes(v.secim)) return gonder(res, 400, { hata: 'geçersiz seçim' });
      bekleyen.delete(v.id);
      const { id, ...cift } = c;
      appendFileSync(DOSYA, JSON.stringify({ zaman: new Date().toISOString(), ...cift, secim: v.secim, sebepler: (Array.isArray(v.sebepler) ? v.sebepler : []).slice(0, 8).map((s) => String(s).slice(0, 40)), not: String(v.not || '').replace(/\s+/g, ' ').trim().slice(0, 300) }) + '\n');
      writeFileSync(TERCIH, metin(oku()));
      gonder(res, 200, durum());
    });
    return;
  }
  gonder(res, 404, { hata: 'yok' });
}).listen(PORT, '127.0.0.1', () => console.log(`Maho eğitim arayüzü: http://127.0.0.1:${PORT}\nVeri: ${VERI}`));
