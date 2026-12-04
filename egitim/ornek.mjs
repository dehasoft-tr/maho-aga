// Örnek ekran üreteci: aynı iş, farklı tasarım kararları. Karşılaştırılan iki ekran tek eksende ayrılır.
export const EKSENLER = {
  dugme:    { ad: 'Ana düğme boyu', deger: { dev: 'çok büyük, bağıran', orta: 'orta, ölçülü', ince: 'ince, kibar' } },
  renk:     { ad: 'Renk dili', deger: { marka: 'tek marka rengi, gerisi nötr', anlam: 'anlam renkleri (yeşil onay, mavi bağlantı)', koyu: 'koyu tema' } },
  zemin:    { ad: 'Yüzey', deger: { kart: 'yumuşak gölgeli kart', duz: 'düz beyaz, ayraç çizgili', cerceve: 'kalın çerçeveli kutular' } },
  kose:     { ad: 'Köşeler', deger: { yuvarlak: 'çok yuvarlak', orta: 'hafif yuvarlak', keskin: 'keskin' } },
  yogunluk: { ad: 'Yoğunluk', deger: { ferah: 'ferah, bol boşluk', normal: 'dengeli', siki: 'sıkı, çok bilgi' } },
  yardim:   { ad: 'Yardım metni', deger: { yok: 'yardım metni yok', kisa: 'tek satır yönlendirme', uzun: 'açıklayıcı paragraf' } },
  eylem:    { ad: 'Satır eylemleri', deger: { yazi: 'yazılı düğme', ikonyazi: 'ikon + yazı', ikon: 'yalnız ikon', kutu: 'kare kutu: ikon üstte, küçük yazı altta' } },
  ikincil:  { ad: 'İkincil eylem', deger: { dugme: 'çerçeveli düğme', metin: 'sade metin bağlantı' } },
};
export const EKRANLAR = {
  fatura:  { ad: 'Fatura kes', eksen: ['dugme', 'renk', 'zemin', 'kose', 'yogunluk', 'yardim', 'ikincil'] },
  liste:   { ad: 'Ürün listesi', eksen: ['eylem', 'dugme', 'renk', 'zemin', 'kose', 'yogunluk'] },
  silme:   { ad: 'Silme onayı', eksen: ['dugme', 'renk', 'zemin', 'kose', 'yardim', 'ikincil'] },
  giris:   { ad: 'Giriş hatası', eksen: ['dugme', 'renk', 'zemin', 'kose', 'yardim', 'ikincil'] },
  siparis: { ad: 'Sipariş detayı', eksen: ['dugme', 'renk', 'zemin', 'kose', 'yogunluk', 'ikincil'] },
};
function css(v) {
  const koyu = v.renk === 'koyu';
  const r = { yuvarlak: 18, orta: 10, keskin: 2 }[v.kose || 'orta'];
  const b = { ferah: 22, normal: 14, siki: 8 }[v.yogunluk || 'normal'];
  const [h, fs, fw] = { dev: [68, 22, 800], orta: [50, 17, 600], ince: [42, 15, 500] }[v.dugme || 'orta'];
  const z = koyu ? '#10121a' : '#f5f6fa', kart = koyu ? '#1a1d29' : '#fff', m = koyu ? '#eef0f8' : '#171a26', s = koyu ? '#a7adc2' : '#565d70', c = koyu ? '#343a4f' : '#d6d9e4';
  const marka = v.renk === 'anlam' ? '#15803d' : koyu ? '#6d6af8' : '#4338ca', bag = v.renk === 'anlam' ? '#0b57d0' : s;
  const yuzey = { kart: `background:${kart};box-shadow:0 1px 2px #0001,0 8px 24px #171a2614`, duz: `background:transparent;border-bottom:1px solid ${c};border-radius:0;padding-left:0;padding-right:0`, cerceve: `background:${kart};border:2px solid ${koyu ? '#8a91ab' : '#4a5063'}` }[v.zemin || 'kart'];
  return `*{box-sizing:border-box}body{margin:0;font-family:Inter,-apple-system,system-ui,sans-serif;background:${v.zemin === 'duz' ? kart : z};color:${m};font-size:${v.yogunluk === 'siki' ? 14 : 16}px;line-height:1.4}
main{padding:${b + 6}px 16px}h1{font-size:${v.yogunluk === 'siki' ? 19 : 24}px;margin:0 0 ${b}px}p{color:${s};margin:0 0 ${b}px}.s{color:${s}}
.k{${yuzey};border-radius:${v.zemin === 'duz' ? 0 : r}px;padding:${b}px;margin-bottom:${Math.round(b * .8)}px}
label{display:block;font-weight:600;margin-bottom:6px}input{width:100%;height:${v.yogunluk === 'siki' ? 40 : 50}px;border:${v.zemin === 'cerceve' ? 2 : 1}px solid ${v.zemin === 'cerceve' ? (koyu ? '#8a91ab' : '#4a5063') : c};background:${kart};color:${m};border-radius:${Math.min(r, 14)}px;padding:0 12px;font-size:16px;margin-bottom:${b}px}
.b{display:flex;align-items:center;justify-content:center;width:100%;height:${h}px;border:0;border-radius:${Math.min(r, h / 2)}px;background:${marka};color:#fff;font:${fw} ${fs}px Inter,system-ui,sans-serif;margin-top:8px}
.t{background:#b42318}.i{background:transparent;border:1px solid ${c};color:${m}}.l{background:none;border:0;color:${bag};height:44px;font-weight:500;${v.renk === 'anlam' ? 'text-decoration:underline' : ''}}
.sat{display:flex;justify-content:space-between;align-items:center;gap:10px}.e{border:1px solid ${c};background:${kart};color:${m};border-radius:${Math.min(r, 20)}px;min-height:40px;min-width:40px;padding:0 12px;font-size:14px}
.h{background:${koyu ? '#3a1b1f' : '#fdecea'};color:${koyu ? '#ffb4ab' : '#8a1c12'};border-radius:${Math.min(r, 14)}px;padding:12px 14px;margin-bottom:${b}px}`;
}
const KALEM = 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z', COP = 'M4 7h16M10 11v6M14 11v6M5 7l1 13h12l1-13M9 7V4h6v3';
const kutu = (yol, ad, renk) => `<button class="e" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;width:58px;height:58px;padding:0;font-size:12px;font-weight:600"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="${renk}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${yol}"/></svg>${ad}</button>`;
const ikinci = (v, y) => `<button class="b ${v.ikincil === 'metin' ? 'l' : 'i'}">${y}</button>`;
const yardim = (v, kisa, uzun) => ({ yok: '', kisa: `<p>${kisa}</p>`, uzun: `<p>${uzun}</p>` }[v.yardim || 'kisa']);
const GOVDE = {
  fatura: (v) => `<h1>Fatura Kes</h1>${yardim(v, 'Müşterinin adını ve tutarı yazın.', 'Bu ekrandan müşterinize fatura kesebilirsiniz. Önce müşterinin adını, sonra tahsil edeceğiniz tutarı yazın ve alttaki düğmeye basın.')}<div class="k"><label>Müşterinin adı</label><input value="Ali Yılmaz"><label>Tutar (TL)</label><input value="500"><label>Açıklama</label><input></div><button class="b">Faturayı Kes</button>${ikinci(v, 'Vazgeç')}`,
  liste: (v) => `<h1>Ürünler</h1>` + [['Domates salçası', 85, 12], ['Zeytinyağı 1 L', 320, 4], ['Köy peyniri', 210, 0], ['Süzme bal', 275, 9]].map(([a, f, n]) => `<div class="k sat"><div><b>${a}</b><div class="s">${f} TL · ${n ? n + ' adet' : 'tükendi'}</div></div><div style="display:flex;gap:6px">${{ yazi: '<button class="e">Düzenle</button>', ikonyazi: '<button class="e">✎ Düzenle</button>', ikon: '<button class="e">✎</button><button class="e">🗑</button>', kutu: kutu(KALEM, 'Düzenle', '#4338ca') + kutu(COP, 'Sil', '#b42318') }[v.eylem || 'yazi']}</div></div>`).join('') + '<button class="b">Yeni Ürün Ekle</button>',
  silme: (v) => `<div class="k" style="margin-top:90px"><h1>Köy peyniri silinsin mi?</h1>${yardim(v, 'Silinen ürün geri getirilemez.', 'Bu ürünü sildiğinizde stok kayıtları ve fiyat geçmişi de kaldırılır. Bu işlem geri alınamaz, lütfen emin olun.')}<button class="b t">Evet, Ürünü Sil</button>${ikinci(v, 'Vazgeç, Silme')}</div>`,
  giris: (v) => `<h1>Giriş Yap</h1><div class="h"><b>E-posta ya da şifre yanlış.</b>${v.yardim === 'yok' ? '' : v.yardim === 'uzun' ? '<br>Lütfen bilgilerinizi kontrol edip tekrar yazın. Büyük küçük harfe dikkat edin. Şifrenizi hatırlamıyorsanız aşağıdan yenileyebilirsiniz.' : '<br>Tekrar deneyin.'}</div><div class="k"><label>E-posta</label><input value="ali@firma.com"><label>Şifre</label><input type="password" value="123456"></div><button class="b">Giriş Yap</button>${ikinci(v, 'Şifremi Unuttum')}`,
  siparis: (v) => `<h1>Sipariş #1042</h1><div class="k"><div class="sat"><b>Ayşe Yılmaz</b><b>615 TL</b></div><div class="s">Ödeme alındı, kargoya verilmedi</div></div><div class="k">${[['Domates salçası × 2', 170], ['Zeytinyağı 1 L', 320], ['Kargo', 125]].map(([a, f]) => `<div class="sat" style="padding:4px 0"><span>${a}</span><span>${f} TL</span></div>`).join('')}</div><div class="k"><div class="s">Teslimat adresi</div>Çınar Mah. 12. Sok. No:4, Karatay / Konya</div><button class="b">Kargoya Ver</button>${ikinci(v, 'Diğer İşlemler')}`,
};
export const sayfa = (ekran, v) => `<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${css(v)}</style><body><main>${GOVDE[ekran](v)}</main></body></html>`;
