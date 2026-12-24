# Tasarımı koruma: sade olsun, ilkelleşmesin

**Maho teşhis koyar, tedaviyi yazmaz.** "Okuyamadım" bir bulgudur; "her yazıyı büyüt, düğmeyi yeşil yap" bir sonuç değildir.
Hedef: aynı ürün, aynı kalite hissi, daha anlaşılır. Maho geçip ürün 2005 formuna dönmüşse düzeltme **başarısızdır**.

## 1. Düzeltmeden önce: tasarım dilini çıkar
`calistir.sh stil <url> <platform>` (URL yoksa koddaki tema/jeton dosyaları) ile renk, yazı tipi, boyut ölçeği, köşe yarıçapı ve
gölgeleri al; projede tasarım sistemi/bileşen kütüphanesi varsa onu bul. Düzeltmeler **yalnız bunlarla** yapılır:
- Yeni renk, yazı tipi, gölge ya da köşe biçimi icat etme. Vurgu rengi markanınkidir; "yeşil düğme" diye bir kural yok.
- Mevcut bileşen ve varyantları kullan (primary/secondary/ghost, input, alert). Ham HTML öğesiyle yeniden çizme.
- Boşluk ve tipografi ölçeğinde kal. Büyütmek gerekiyorsa bir üst basamağa çık.
- Ekranın düzeni (kart, iki sütun, görsel alan, koyu tema) bulguya sebep değilse dokunma.

## 2. Düzeltme merdiveni: en az bozan basamaktan başla
Bir üst basamağa yalnız alttaki Maho testini geçemezse çık.

| Basamak | Ne | Örnek |
|---|---|---|
| 1 Söz | Etiket, düğme yazısı, hata ve yardım metni | "Submit" → "Faturayı Kes" |
| 2 Hiyerarşi | Mevcut varyantlarla ağırlık: biri birincil, kalanı ikincil | "Sil"i sessiz/ayrı yap |
| 3 Okunurluk | Kontrast, boyut, dokunma alanı (görünüm aynı, alan iç boşlukla büyür) | gri tonu bir basamak koyult |
| 4 Gruplama | Boşluk, sıra, başlık | tema seçiciyi formdan uzaklaştır |
| 5 Kademeli açma | Seyrek işi katla/menüye al | "Diğer işlemler" |
| 6 Düzen | Yeniden yerleşim, adımlara bölme | **önce kullanıcıya sor** |

## 3. Kontrol listeleri amaçtır, görünüm değil

| Kural şunu ister | Şunu istemez (ilkel okuma) | Modern karşılığı |
|---|---|---|
| Ana eylem belli olsun | Dev, doygun yeşil, tam genişlik düğme | Markanın dolu birincil düğmesi, diğerleri ikincil |
| Basılacak alan yeterli olsun | Her şeyi kocaman yap | Görsel aynı, görünmez dokunma alanı/iç boşluk |
| İkon anlaşılsın | Her ikonun yanına yazı yığ | Ana ve belirsiz eylemde yazı; yerleşik ikonlar (kapat, geri, ara) ve tekrar eden satır eylemleri ikon + erişilebilir ad kalabilir |
| Okunsun | Saf siyah, her yerde kalın, kalın gri çerçeve | Jetondaki koyu metin; hiyerarşi ağırlık ve boşlukla |
| İpucu gerekmesin | Her alanın altına paragraf | İyi etiket; yardım yalnız takılınan alana |
| Hover'a bağlı kalmasın | Hover'ı yasakla | Hover süs ve hız için kalır; tek yol olamaz |
| Dağılmasın | Görsel, ikon, boşluk, kartları sil | Dikkati çalanı sessizleştir |

## 4. Hangi bulgu düzeltilir
- **VAZGEÇTİRİR:** düzeltilir.
- **YAVAŞLATIR:** 1-4. basamakla çözülüyorsa düzeltilir; düzen değişikliği istiyorsa kullanıcıya sor.
- **HUZURSUZ EDER:** yalnız 1-3. basamak ve görünümü bozmuyorsa; değilse raporda "kabul edildi" diye bırak.
- Maho'nun tepkisi hedef kitleyle çelişiyorsa (her gün kullanılan yoğun ERP tablosu, uzman paneli) yoğunluğu koru; ilk kullanım
  yolunu netleştir ve raporda belirt. Ekranın gerçek kullanıcısını sormadan yoğun ekranı sihirbaza çevirme.

## 5. Çift kapı: bir düzeltme ancak ikisini de geçerse kabul edilir
1. **Maho:** görev öncekinden iyi (ya da geçti).
2. **Tasarım bekçisi:** görsel kalite öncekinden kötü değil.

Bekçi ayrı ve yeni bir ajandır (`tasarim-bekcisi`; yoksa genel ajana `agents/tasarim-bekcisi.md` rolünü ver). Ona yalnız iki
görüntü verilir, **A/B** adıyla; hangisinin yeni olduğu, Maho'nun ne dediği ve ne değiştirdiğin söylenmez. Dosya adı da ele
vermesin (`once.png`/`sonra.png` değil `a.png`/`b.png`; sırayı turdan tura değiştir). Aynı platform ve boyutta çekilmiş olsunlar.

Bekçi yeniyi **GERİLEMİŞ** bulursa: değişikliği saydığı kayıplara göre merdivenin daha alt basamağıyla yeniden yap (en fazla 2 kez).
İki hedef birlikte sağlanamıyorsa iki görüntüyü kullanıcıya göster, kararı o versin.

## 6. Ercüment cilası (güzelleştirme modu) ve bu dosyanın sınırı
Bölüm 1'deki "yeni gölge/köşe icat etme" **Maho düzeltmeleri** içindir: sadeleştirme tasarım dilini bozmasın. Ercüment (`agents/ercument.md`)
ise zaten bozulmuş ya da ilkel kalmış yüzeyi toparlar; bu yüzden şunlara izin verilir, ama **yalnız yüzeyde** (köşe, gölge, kenarlık, ikon seti, boşluk, tipografi ağırlığı):
- Köşe yarıçapını, gölgeyi, kenarlık kalınlığını `references/modern-tasarim.md` aralıklarına çekmek; ekranlar arası tek ölçüye indirmek.
- İkon setini tek aileye birleştirmek (çizgi kalınlığı, dil), ikon kutusu ölçülerini düzenlemek.
- Boşluğu 4/8 ölçeğine oturtmak; tipografiyi 3-4 boyuta indirip hiyerarşiyi ağırlıkla kurmak.

Hâlâ **yasak** (kullanıcı açıkça istemedikçe): marka/vurgu rengini değiştirmek, yazı tipi ailesini değiştirmek, düzeni (iki sütun, yan menü, kart yapısı)
yeniden kurmak, içerik ve yazı eklemek/silmek. Maho'yu geçiren üç şey cilada **korunur**: ana eylemde yazı, ≥44px dokunma alanı, okunur boyut/kontrast.
Cila sonrası çift kapı yerine **üçlü kapı** (Maho + bekçi + Ercüment) çalışır.
