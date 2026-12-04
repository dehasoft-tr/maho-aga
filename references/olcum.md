# Ölçüm (`calistir.sh olc`): Maho'yu tamamlayan nesnel bulgular

Maho **ne yaşandığını** söyler; ölçüm **neyin yanlış olduğunu rakamla** söyler. İkisi ayrı sinyal, birbirinin yerine geçmez.
Maho takılıp ölçüm temizse sorun anlamda ya da düzende (kelime, öncelik); ölçüm kirli Maho geçtiyse risk gerçek kullanıcıda
(kötü gözlü, güneş altında, kalın parmak).

| Bulgu | Eşik | Maho'da karşılığı |
|---|---|---|
| `kucuk_hedef` | web 36 px, tablet 44, mobil 48 (kısa kenar) | "kalın parmakla basamadım" |
| `kucuk_yazi` | < 14 px (tercih 16); ikon üstte etiket altta kutu düğmede (≥48 px, ikon ≥20 px) < 12 px | "okuyamadım" |
| `dusuk_kontrast` | < 4.5:1 | "soluk, görmedim" |
| `sadece_ikon` | basılabilir ve yazısız / yalnız simge | "bu resim ne?" |
| `etiketsiz_alan` | kalıcı etiketi (label) yok, yalnız ipucu yazısı | "ne yazacağımı unuttum" |
| `yabanci_kelime` | yaygın İngilizce arayüz kelimeleri | "bu kelime ne?" |
| `ekran_alti` | basılabilir öğe ilk ekranın altında ya da yarım kesik | "bulamadım" |
| `teknik_mesaj` | Error, invalid, validation.x, HTTP 4xx/5xx, null, [object Object] | "bozdum galiba" |
| `esit_dugme` | aynı üst öğede ≥ 3 aynı görünümlü düğme | "hangisine basayım?" |

Sınırlar (dürüst olun): ölçüm yalnız **DOM'dan** okur; `<canvas>`, görüntü içindeki yazı, arka plan görseli üstündeki yazı ve
gradyan arka plan kontrastı yanlış ya da eksik çıkabilir. Yabancı kelime listesi kısadır (ürün adı, marka sayılmaz). Bulguyu
rapora koymadan önce ekranda gerçekten öyle mi diye bakın.
