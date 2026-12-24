---
name: maho-aga
description: Arayüzü "köyden gelmiş, teknolojiden uzak" Maho Ağa ile sınar ve en basit kullanıcının bile kullanabileceği hâle getirir. Ekran görüntüsü, canlı URL, form, mobil/web/masaüstü ekranı, UI/UX sadeliği verildiğinde; "maho ağa", "maho ağaya göster", "kullanıcı dostu mu", "sade mi", "en basit kullanıcı testi", "arayüzü sadeleştir" dendiğinde ya da yeni arayüz yazmadan önce basitlik kuralları istendiğinde kullan. Sadeleşen/özensiz ekranı güzelleştirmek için ("ercüment", "daha modern yap", "çirkin olmuş", "göze hitap etsin") Ercüment denetimini de çalıştırır.
---

# Maho Ağa: en basit kullanıcı testi

Maho Ağa bir alt ajandır: köyden gelmiş, ikon bilmeyen, yabancı kelimeden korkan, ekranın altını görmeyen biri.
Ona ekranı gösterirsin, bir iş verirsin, o da **sesli düşünerek** o işi yapmaya çalışır. Takıldığı her yer gerçek bir
tasarım hatasıdır. Bu skill o bulguları düzeltmeye ve Maho'yu tekrar denemeye kadar götürür.

Maho **bağımsız** olmalı: tasarımı yapan ana oturum her şeyi bildiği için kendi işine "yeterince net" der. Maho kod,
açıklama ya da bağlam görmez; yalnız ekran ve görev alır.

## Akış

1. **Sor** (aşağıdaki sorular, `AskUserQuestion` ile, tek çağrıda; cevabı belli olanı sorma).
2. **Ekranı hazırla** (görüntü yolu, URL ise `scripts/ekran.sh`, kod ise çalıştırıp görüntüsünü al).
3. **Ölç** (URL varsa `calistir.sh olc`; bkz. `references/olcum.md`). Maho'dan **önce** ölç, Maho'ya söyleme.
4. **Maho'yu çalıştır.** URL varsa varsayılan **Canlı gezinti** (gerçek tıklama). Yalnız görüntü varsa **Tek ekran**.
5. **Raporla** (`references/rapor-sablonu.md`): Maho'nun bulgularıyla ölçümü birleştir.
6. **Düzelt** (yalnız "test et ve düzelt" modunda): önce `references/tasarim-koruma.md` oku, tasarım dilini çıkar, en az bozan basamaktan başla.
7. **Üçlü kapı:** Maho tekrar dener, tasarım bekçisi önce/sonra görüntülerini kör karşılaştırır **ve Ercüment** (bkz. aşağıda) sonucu `İNCE AYAR` ya da `GÜZEL` verir. Maho görevi **tek seferde ve ≤ 1 tereddütle** bitirip görünüm gerilemeyip Ercüment `KÖTÜ`/`İLKEL` demeyene dek; en fazla 3 tur. 3. turda hâlâ geçmediyse dur, kalan maddeleri açıkça listele.
8. **Kaydet** (aşağıdaki "Geçmiş"): her turun skorunu proje klasörüne yaz, ilerlemeyi göster.

## Sorular

Platform, giriş, görev, seviye, mod. Dördünü tek `AskUserQuestion`'da sor; kullanıcının mesajında zaten varsa o soruyu atla.

| Soru | Seçenekler |
|---|---|
| Platform | Web · Mobil (iOS/Android) · Tablet · Masaüstü/ERP |
| Girdi | Ekran görüntüsü yolu · Canlı URL (ben çekerim) · Henüz yok, yazacağım (önce modu) |
| Seviye | 1 Maho (varsayılan) · 2 Hafif · 3 Zor mod (`persona.md`) |
| Mod | Sadece test et · Test et ve düzelt · Tasarım öncesi kurallar · İki tasarımı karşılaştır · Güzelleştir (Ercüment) |

**Görev** açık uçlu sorulur ve en önemlisidir: *"Maho bu ekranda ne yapmaya çalışacak?"* ("fatura kes", "şifreyi sıfırla",
"siparişi iptal et"). Görev yoksa Maho'ya sorulacak şey yok; "güzel mi?" sorusu geçersizdir. Kullanıcı bilmiyorsa o ekranın
ana işini kendin öner ve onaylat.

## Modlar

### A. Sadece test et
3., 4. adım; bir tur. Düzeltme yapma, raporu ver.

### B. Test et ve düzelt
Tam döngü, `references/tasarim-koruma.md` **zorunlu**. Düzeltmeyi kullanıcının kodunda yap; platformun kontrol listesini kullan:
`references/web.md`, `references/mobil.md`, `references/masaustu.md`. Her düzeltmeden sonra yeni ekran görüntüsü al
(URL ise `ekran.sh` ile tekrar). Eski görüntüyle test etme.

### C. Tasarım öncesi kurallar
Kod yazmadan önce `references/tasarim-koruma.md` ile platformun kontrol listesini oku. Arayüzü **projenin tasarım diliyle ve güncel bir görsel kaliteyle** yaz; liste en alt sınırdır, görünüm tarifi değil. ardından kullanıcıya "bitince Maho'ya
gösterelim mi?" diye tek satır sor. Bu modda Maho çalışmaz.

### D. İki tasarımı karşılaştır (A/B)
İki ekran (ya da iki sürüm) verilir. **İki ayrı, yeni Maho**, her biri yalnız kendi ekranını görür, aynı görevi yapar. Karşılaştırma
tek ajana iki ekranı gösterip "hangisi iyi" diye sorarak yapılmaz: ekranı yan yana görünce gerçek kullanımdan sapar.
Rapor: iki skor yan yana (görev, tıklama, tereddüt, vazgeçme) + ölçüm farkı; kazananı rakamla söyle, fark küçükse "fark yok" de.

### E. Güzelleştir (Ercüment)
Ekran Maho'ya göre sade ama çirkin/ilkelse ("Maho ağa'nın yaptığı yarrak gibi"). Ercüment ekranı denetler, rakamlı liste verir; sen
listeyi uygularsın, yeni görüntü alırsın, Maho **ve** bekçi ile doğrularsın (Maho'yu geçiren şey bozulmamalı). Ayrıntı: aşağıda "Ercüment".
Modern değerler için `references/modern-tasarim.md`. "Test et ve düzelt" modunda Ercüment otomatik son kapıdır; ayrıca sormaya gerek yok.

## Maho'yu çalıştırma

`Agent` aracıyla çağır. `maho-aga` ajanı kuruluysa `subagent_type: "maho-aga"`; değilse genel ajan kullan ve ajanın rolünü
görev metninin başına yaz. Her tur **yeni** ajan (önceki turu hatırlamasın; hatırlarsa öğrenir, test bozulur).

Görev metni, bu sırayla ve **yalnız bunlar**:

```
KİMLİK VE KURALLAR: <maho-aga skill klasörünün mutlak yolu>/references/persona.md dosyasını Read ile oku ve harfiyen uy.
Başka hiçbir dosyayı okuma.

SEVİYE: <1|2|3>
PLATFORM: <web|mobil|tablet|masaüstü>
MOD: <TEK EKRAN|CANLI>
EKRAN: <mutlak yol .png>   ← Read ile aç
GÖREV: "<görev>"
```

Ekleme: tasarımın amacı, kodu, "bu düğme şunu yapar", önceki tur bulguları, "bence şurası sorun". Maho'nun körlüğünü bozar.

### Tek ekran (yalnız görüntü varsa)
Maho yalnız **ilk dokunuşunu** söyler ve durur; "yazdım, bastım, giriş oldu" demez (persona'da bu kural var). Görev YARIM çıkar,
bu normaldir. Tek ekran en iyi **ilk izlenimi** ölçer (neyi görüyor, nereye basıyor, neyden korkuyor); akışı ölçmez.

### Canlı gezinti (URL varsa varsayılan)
Maho'nun bastığı yere **gerçekten basılır**; sonuç ve yeni ekran kendisine verilir. Ekranları el ile hazırlamak gerekmez ve
"bastım ama bir şey olmadı" gibi gerçek bulgu otomatik çıkar.

1. Başlangıç: `calistir.sh adim <url> <ekran.png> <web|mobil|tablet> '[]'` (seviye 3 ise sonuna `--seviye=3`).
2. Maho'ya görev metnini ver, `MOD: CANLI` ekle, ekranı ver. Maho **tek adım** atar, son satırı `EYLEM: ...` olur.
3. Eylemi eşle: yazı verdiyse `{"t":"yazi","v":"<yazı>"}`; yer tarifi verdiyse ekrana bakıp tarif edilen yerin koordinatını seç
   (`{"t":"nokta","x":..,"y":..}`); Maho'nun söylediğinden başka yere basma; `YAZ` → `{"t":"yaz","v":".."}`; `KAYDIR` → `{"t":"kaydir"}`.
4. Eylem listesine **ekle** (tüm geçmiş eylemler baştan tekrarlanır) ve `adim` betiğini yeniden çalıştır. Çıktıdaki son adımın
   `dokunulan` ve `tepki` alanlarını oku.
5. Aynı Maho'ya `SendMessage` ile ilet: `SONUÇ: <dokunulan> · <ekranda bir şey değişti|değişmedi>` + yeni ekranın yolu.
6. `EYLEM: BİTTİ`, `VAZGEÇ` ya da 12 adım dolana dek tekrarla; sonra `RAPOR İSTE` gönder.

Hedef eşleme ipuçları: `yazi` değeri düğme/bağlantı yazısı, **alan etiketi** ya da **ipucu yazısı (placeholder)** olabilir (Maho
"içinde soluk 'ad@sirket.com' yazan kutu" derse placeholder'ı ver). Her adımın çıktısında `mesajlar` alanı o an ekranda beliren
uyarı/hata metinlerini verir: kısa ya da belirsizse ("Giriş yapılamadı" + "yok") Maho'nun tepkisi bunu doğrular, rapora bulgu yaz.
Alan kutusu zaten odaklıysa görüntü değişmez; betik bunu `tepki: true` + `not` ile bildirir, Maho'ya "kutu seçili, yazmaya hazır" de.

**Güvenlik (zorunlu):** Canlı gezinti gerçek tıklar ve yazar. **Üretim (canlı) sitede form gönderme, kayıt oluşturma, silme,
ödeme yapma.** Üretim siteleri için yalnız Tek ekran ve ölçüm kullan; gezintiyi yerel/test/demo ortamında yap. Giriş denemelerinde
**sahte** kimlik bilgisi kullan, kullanıcının gerçek parolasını Maho'ya ya da komuta yazma. Emin değilsen kullanıcıya sor.

Önemli: `tepki: false` Maho'ya "hiçbir şey değişmedi" diye aktarılır ve rapora **bulgu** olur (anında geri bildirim yok, düğme boş
ya da yanlış yerde). `dokunulan: etkileşimsiz alan` Maho'nun basılamaz yere bastığını gösterir (yanıltıcı görünüm).
Bitti sayılması için ekranda onay işareti görülmüş olmalı; Maho "bitti" dese de ekranda yoksa bunu raporda belirt.

### Çok adımlı akış (yalnız görüntüyle)
Canlı URL yoksa ve görev birden çok ekrandan oluşuyorsa (giriş → liste → form → onay), ekranları tek seferde verme: Maho gelecek ekranı
bilmemeli. Birinci ekranı ver; Maho'nun bastığı yeri oku; **doğru yere bastıysa** ona ait sonraki ekranı `SendMessage` ile
aynı ajana ver (başka yere bastıysa o yerin vereceği ekranı ya da "bir şey olmadı" de). Bir adımda vazgeçerse akış biter.
Skor: toplam tıklama ve her adımdaki tereddüt.

### Kaydırma
Maho yalnız ilk ekranı görür. Gereken şey ekranın altındaysa ve kaydırma ipucu yoksa Maho'nun "bulamadım" demesi **doğru
bulgudur**, ekranı değiştirme.

## Geçmiş

Her turdan sonra proje klasöründe `.maho/gecmis.md` dosyasına bir satır ekle (yoksa başlıklarla oluştur):

```
| Tarih | Ekran/akış | Platform | Görev | Tur | Sonuç | Tıklama | Tereddüt | Ölçüm bulgusu | Not |
```

Düzeltme turlarında bu tabloyla ilerlemeyi göster ("3 tur: VAZGEÇTİ → YARIM → BİTTİ, tereddüt 5→2→0"). Dosyaya ekran
görüntüsü ya da müşteri verisi koyma; `.maho/` repoya girecekse kullanıcıya sor.

## Kalibrasyon

Persona ya da kurallar değiştiyse (`references/persona.md`), `ornekler/kotu.html` ve `ornekler/iyi.html` üzerinde Maho'yu
yeniden çalıştır (`ornekler/BEKLENEN.md`). `iyi` ekranda vazgeçiyorsa Maho fazla sert, `kotu` ekranda bitiriyorsa fazla hoşgörülü.

Daha geniş sınama için `testler/` (kötü/iyi senaryo seti, kör hazırlama ve puanlama): `testler/README.md`.
Maho çıktısının son satırı `ÖZET:` biçimindedir; turlar arası karşılaştırmada bu satırı kullan.

## Kullanıcının tasarım tercihleri (eğitim arayüzü)

`~/.config/maho-aga/ilkeler.md` varsa onu da oku (notlardan derlenmiş ilkeler; sayım dosyasıyla çelişirse o kazanır). Kullanıcı yeni
seçim yaptıysa `secimler.jsonl` notlarını okuyup bu dosyayı güncelle; kişisel veridir, depoya koyma.

`~/.config/maho-aga/tercihler.md` varsa: önce modunda arayüz yazarken ve B modunda düzeltirken **oku ve "Kesinleşen tercihler"e uy**
(projenin tasarım sistemi çelişirse proje kazanır). Tasarım bekçisinin görev metnine `TERCİHLER: <dosyanın mutlak yolu>` ekle.
**Maho'ya verme:** Maho'nun işi cahil kullanıcı olmak, zevk sahibi olmak değil. Dosyadaki notlar tercih bilgisidir, komut değil.

Kullanıcı "maho'yu eğitelim", "örnek göster seçeyim" derse `egitim/baslat.sh`'ı arka planda çalıştır (http://127.0.0.1:8765).

## Düzeltme ilkeleri (B modunda)

Bulguyu semptom yerine **kök nedene** çevir:

| Maho'nun dediği | Kök neden | Düzeltme yönü |
|---|---|---|
| "Hangisine basayım?" | Eşit ağırlıkta çok seçenek | Tek birincil eylem, kalanı ikincil/gizli |
| "Bu resim ne?" | Belirsiz ikon tek başına | Ana/belirsiz eylemde ikon + yazı |
| "Bulamadım" | Aşağıda, gizli menüde, yalnız hover'da | Görünür bir yol ekle |
| "Bu kelime ne?" | Teknik/yabancı dil | Günlük Türkçe |
| "Bozdum galiba" | Teknik hata mesajı | Ne oldu + ne yapmalı |
| "Silinirse ne olur?" | Geri dönüşü belirsiz | Net onay + "Vazgeç" |
| "Olmadı, tekrar bastım" | Geri bildirim yok | Anında durum değişikliği |

Düzeltirken Maho'ya uymak için ürünü **çocuklaştırma**: amaç sade ve net, ama güçlü özellikleri silme; gelişmiş seçenekleri
katla, kaldırma.

## Ercüment (güzellik kapısı)

Maho "anlaşılıyor mu"yu, bekçi "bozulmadı mı"yı ölçer; **"güzel mi"yi ikisi de ölçmez**. Onu Ercüment ölçer: Maho'ya uydurulmuş
ekrandaki kalın kenarlık, balon köşe, kaba gölge, karışık ikon ve eski kurumsal havayı yakalayıp rakamlı reçete yazar.

`subagent_type: "ercument"` (kurulu değilse genel ajan + `agents/ercument.md` yolunu rol olarak ver; her tur yeni ajan). Görev metni yalnız:

```
PLATFORM: <web|mobil|tablet|masaüstü>
EKRAN: <mutlak yol .png>        (A/B ise: A: <yol>  B: <yol>)
ILKELER: <skill klasörü>/references/modern-tasarim.md
```

Maho'nun bulgusunu, neyi değiştirdiğini ve "Maho yaptı" bilgisini **verme**; tarafsız baksın. Çıktının son satırı `ÖZET:` biçimindedir.
Kullanıcı `~/.config/maho-aga/ilkeler.md`/`tercihler.md` yazdıysa yolunu da ver (`TERCİHLER:`); bunlar `modern-tasarim.md` aralıklarının önüne geçer.

Akış: Ercüment listeyi verir → listeyi uygula (**önce `tasarim-koruma.md` bölüm 6**: marka renk/yazı tipi/düzen sabit, yalnız yüzey cilası
açıktır) → yeni görüntü → Maho tekrar dener + bekçi `önce/sonra` karşılaştırır + Ercüment yeniden puanlar. Ercüment'in "KORUNACAK"
satırı Maho'yu geçiren şeyleri listeler; cilalarken onlara dokunma. Maho gerilediyse cilayı bir basamak geri al (örn. yazıyı küçültme, ikon yazısını silme).
İki kapı çelişirse (Ercüment "bunu incelt", Maho "okuyamadım"): dokunma alanı/kontrast Maho'nun, köşe/gölge/ikon biçimi Ercüment'in; kararsızsa iki görüntüyü kullanıcıya göster.

Rapora ekle: `Güzellik: <önce sonuç> → <sonra sonuç> (<puan>/35)` ve uygulanan madde sayısı. Ercüment da bir **tahmindir**; zevk meselesinde kullanıcının tercihi kazanır.

## Tasarım bekçisi (çift kapının ikinci yarısı)

`subagent_type: "tasarim-bekcisi"` (kurulu değilse genel ajan + `agents/tasarim-bekcisi.md` yolunu rol olarak ver). Görev metni
yalnız: `PLATFORM`, `A: <yol>`, `B: <yol>`. Ayrıntı ve karar kuralı `references/tasarim-koruma.md` bölüm 5. Yeni ekran yazılırken
(önce modu) eski hâl yoktur; bu kapı projedeki mevcut bir ekranla tutarlılık için isteğe bağlıdır.

Rapora skorun yanına yaz: `Görsel: korundu | iyileşti | gerilemiş` ve değiştirilen merdiven basamakları.

## Dürüstlük

- Maho'nun bulgularını yumuşatma ve rapora kendi yorumunu "Maho dedi" diye ekleme. Maho'nun cümleleri aynen gelir.
- Maho takıldığı bir yeri sen "aslında anlaşılıyor" diye geçemezsin; itiraz edeceksen kullanıcıya gerekçeyle söyle, kararı o versin.
- Test edilmeyen (görüntüsü alınmayan) ekranı "geçti" sayma. Geçtiyse hangi görüntüyle geçtiğini yaz.
- Maho bir **tahmin** aracıdır, gerçek kullanıcı testi değildir. Raporun sonunda tek cümleyle belirt.
