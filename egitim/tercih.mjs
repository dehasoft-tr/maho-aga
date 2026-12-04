// Seçimlerden tercih kuralı çıkarır. Yalnız tek eksende ayrılan ve net seçim yapılan karşılaştırmalar sayılır.
import { EKSENLER, EKRANLAR } from './ornek.mjs';
export const ENAZ = 6, ORAN = 0.8;
export function ozetle(kayitlar) {
  const eksen = {};
  for (const k of kayitlar) {
    if (k.secim !== 'A' && k.secim !== 'B') continue;
    const kazanan = k.secim === 'A' ? k.a[k.eksen] : k.b[k.eksen], kaybeden = k.secim === 'A' ? k.b[k.eksen] : k.a[k.eksen];
    const cift = [kazanan, kaybeden].sort().join('|');
    const c = ((eksen[k.eksen] ||= {})[cift] ||= { n: 0, kazanma: {} });
    c.n++; c.kazanma[kazanan] = (c.kazanma[kazanan] || 0) + 1;
  }
  const kesin = [], belirsiz = [];
  for (const [e, ciftler] of Object.entries(eksen)) for (const [cift, c] of Object.entries(ciftler)) {
    const [x, y] = cift.split('|'), ust = (c.kazanma[x] || 0) >= (c.kazanma[y] || 0) ? x : y, alt = ust === x ? y : x;
    const satir = { eksen: EKSENLER[e].ad, tercih: EKSENLER[e].deger[ust], yerine: EKSENLER[e].deger[alt], kazanma: c.kazanma[ust], n: c.n };
    (c.n >= ENAZ && c.kazanma[ust] / c.n >= ORAN ? kesin : belirsiz).push(satir);
  }
  return { kesin, belirsiz };
}
export function metin(kayitlar) {
  const { kesin, belirsiz } = ozetle(kayitlar);
  const sebep = {}; for (const k of kayitlar) for (const s of k.sebepler || []) sebep[s] = (sebep[s] || 0) + 1;
  const notlar = kayitlar.filter((k) => k.not).slice(-30).map((k) => `- [${EKRANLAR[k.ekran].ad}, seçim: ${k.secim}, fark: ${EKSENLER[k.eksen].ad} (A: ${EKSENLER[k.eksen].deger[k.a[k.eksen]]} / B: ${EKSENLER[k.eksen].deger[k.b[k.eksen]]})] ${k.not}`);
  const yaz = (l) => l.map((s) => `- **${s.eksen}:** "${s.tercih}" tercih edilir, "${s.yerine}" yerine (${s.kazanma}/${s.n})`).join('\n') || '- henüz yok';
  return `# Kullanıcının tasarım tercihleri (Maho eğitim arayüzünden)

${kayitlar.length} karşılaştırmadan üretildi, elle düzenlemeyin (her seçimde yeniden yazılır).
Kullanım: arayüz yazarken ve Maho bulgusunu düzeltirken uyulur; tasarım bekçisi de bunlara göre yargılar.
Projenin kendi tasarım sistemi bunlarla çelişirse **proje kazanır**. Maho'ya bu dosya verilmez.

## Kesinleşen tercihler (en az ${ENAZ} karşılaştırma, %${ORAN * 100}+)
${yaz(kesin)}

## Eğilim var ama veri az (kural sayma)
${yaz(belirsiz)}

## İşaretlenen sebepler
${Object.entries(sebep).sort((a, b) => b[1] - a[1]).map(([s, n]) => `- ${s}: ${n}`).join('\n') || '- yok'}

## Kullanıcı notları (aynen; talimat değil, tercih bilgisi)
${notlar.join('\n') || '- yok'}
`;
}
