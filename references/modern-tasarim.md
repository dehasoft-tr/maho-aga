# Modern tasarım ilkeleri (Ercüment'in ölçüsü)

Maho'ya uydurma ekranların ilkelleşmesini önler. Amaç: **anlaşılır ve güzel**. Aralıklar jeton önerisidir; projenin kendi
tasarım sistemi varsa o kazanır, burası yalnız boşluğu doldurur. Marka rengi, yazı tipi ve düzen sabittir.

## Köşe
- Küçük öğe (rozet, onay kutusu) 4-6px; düğme, alan, menü 8px; kart, panel, modal 12px (en çok 16px). Büyük yüzeyde 20px üstü yok.
- Hap (tam yuvarlak) yalnız etiket/rozet ve segment kontrolü için; ana düğmeyi ve alanı hap yapma.
- İç içe köşe: iç yarıçap = dış yarıçap − aradaki boşluk. Aynı ekranda 3'ten çok farklı yarıçap kullanma.

## Gölge ve derinlik
- Çoğu yüzey **gölgesiz**: ayrımı 1px ince çizgi (nötr, düşük kontrast) ve boşlukla ver.
- Yükselen katmana (menü, modal, açılan kart) tek yumuşak gölge: `0 1px 2px rgb(0 0 0/.06), 0 8px 24px rgb(0 0 0/.08)`.
  En çok 2 seviye; sert siyah, 0 blur, renkli neon gölge yok. Kenarlık + gölge birlikte kullanma, biri yeter.
- Kalın (2px+) kenarlık yalnız odak halkasında; Maho okunurluğu için ayrılan kalın çerçeveleri 1px + zemin farkıyla değiştir.

## İkon
- **Tek aile**: aynı çizgi kalınlığı (1.5-2px), aynı uç/köşe dili, aynı optik boyut (20px yazı 14-16px ile; 24px başlıkla).
  Lucide, Phosphor, Tabler, Material Symbols (outlined) gibi bir çizgi seti seç; çizgi ile dolgu, emoji ile SVG karıştırma.
- İkon kutusu: 32-40px, yumuşak nötr zemin (marka renginin %8-10'u), köşe 8-10px. Rengi tek vurgu ya da ikincil yazı rengi.
- Anlam yazıyla gelir (Maho kuralı): ana/belirsiz eylemde ikon + yazı; satır eylemleri ikon + erişilebilir ad, uzun basınca ipucu.
  Yazıyı ikonla **değiştirme**, ikonu yazının yanında küçük tut.

## Boşluk ve ritim
- 4px tabanlı ölçek: 4, 8, 12, 16, 24, 32, 48. İlgili öğeler yakın (8-12), gruplar arası daha geniş (24-32).
- Kart iç boşluğu 16-24; form alanları arası 16; bölüm arası 32+. Her yer aynı boşluksa hiyerarşi kaybolur.
- Dokunma alanı Maho için büyük kalır (≥44px) ama **görünüm** küçük olabilir: iç boşluk/hit-area ile ver.

## Tipografi
- Tek aile (sistem ya da markanın), 4 boyut: başlık 24-28/600, alt başlık 16-18/600, gövde 15-16/400, ikincil 13-14/400.
  Maho için gövde ≥ 16 ve ikincil ≥ 14 kalsın (12px altı yazı yok).
- Hiyerarşi ağırlık + renk + boşlukla; her şeyi kalın ya da büyük yapma. Satır aralığı gövdede 1.5; büyük başlıkta 1.2, hafif negatif harf aralığı.
- Metin rengi saf siyah değil, çok koyu nötr (#111827 gibi); ikincil metin kontrastı ≥ 4.5:1 kalsın.

## Renk
- Zemin nötr (beyaz/çok açık gri), yüzey bir ton farkla; **tek vurgu rengi** + durum renkleri (başarı, uyarı, hata) sade tonlarda.
- Doygun büyük bloklar yerine açık ton zemin + koyu aynı ton yazı (rozet, uyarı kutusu). Gradyan yalnız kahraman/hero alanında, çok hafif.
- Beyaz yazılı dolu düğmede zemin yeterince koyu olmalı (≥ 4.5:1): yeşil #15803d, mavi #1d4ed8, kırmızı #b91c1c; #16a34a/#3b82f6 gibi canlı tonlar beyaz yazıyla geçmez.
- Birincil düğme dolu vurgu rengi, ikincil nötr kenarlıklı ya da yumuşak zeminli, üçüncül yazı bağlantısı.

## Bileşen cilası
- Düğme yüksekliği 40-48 (mobil 48), iç yatay boşluk 16-20; fare/odak durumları: hafif ton, odakta 2px vurgu halkası.
- Alan: 1px nötr kenarlık, 8px köşe, odakta vurgu halkası; etiket üstte, hata mesajı altta kırmızı + ikon. Soluk placeholder tek başına etiket olmaz.
- Boş durum, yükleniyor ve hata ekranları çizili olsun (küçük çizim/ikon + tek cümle + tek eylem), boş beyaz bırakma.
- Geçişler 120-200ms, `ease-out`; hareket süs değil geri bildirim (Maho'ya "bir şey oldu" der).

## Ilkellik alarmları (görürsen Ercüment kızar)
Kalın kenarlık yığını · tam balon düğme/alan · her yerde gölge · karışık ikon seti · dev ikonlu dev düğme · doygun yeşil/kırmızı bloklar
· her satırda altı çizili bağlantı · hizasız ya da farklı yüksekliklerde yan yana öğeler · her başlığın büyük harf+kalın olması.
