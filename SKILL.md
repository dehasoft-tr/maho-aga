---
name: maho-aga
description: Arayüzü "köyden gelmiş, teknolojiden uzak" Maho Ağa ile sınar ve en basit kullanıcının bile kullanabileceği hâle getirir. Ekran görüntüsü, canlı URL, form, mobil/web/masaüstü ekranı, UI/UX sadeliği verildiğinde; "maho ağa", "maho ağaya göster", "kullanıcı dostu mu", "sade mi", "en basit kullanıcı testi", "arayüzü sadeleştir" dendiğinde ya da yeni arayüz yazmadan önce basitlik kuralları istendiğinde kullan.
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
3. **Maho'yu çalıştır** (aşağıdaki şablon).
4. **Raporla** (`references/rapor-sablonu.md`).
5. **Düzelt** (yalnız "test et ve düzelt" modunda): VAZGEÇTİRİR bulgularından başla.
6. **Tekrar test et.** Maho görevi **tek seferde ve ≤ 1 tereddütle** bitirene dek; en fazla 3 tur. 3. turda hâlâ geçmediyse dur, kalan maddeleri açıkça listele.

## Sorular

Platform, giriş, görev, seviye, mod. Dördünü tek `AskUserQuestion`'da sor; kullanıcının mesajında zaten varsa o soruyu atla.

| Soru | Seçenekler |
|---|---|
| Platform | Web · Mobil (iOS/Android) · Tablet · Masaüstü/ERP |
| Girdi | Ekran görüntüsü yolu · Canlı URL (ben çekerim) · Henüz yok, yazacağım (önce modu) |
| Seviye | 1 Maho (varsayılan) · 2 Hafif · 3 Zor mod (`persona.md`) |
| Mod | Sadece test et · Test et ve düzelt · Tasarım öncesi kurallar |

**Görev** açık uçlu sorulur ve en önemlisidir: *"Maho bu ekranda ne yapmaya çalışacak?"* ("fatura kes", "şifreyi sıfırla",
"siparişi iptal et"). Görev yoksa Maho'ya sorulacak şey yok; "güzel mi?" sorusu geçersizdir. Kullanıcı bilmiyorsa o ekranın
ana işini kendin öner ve onaylat.

## Modlar

### A. Sadece test et
3., 4. adım; bir tur. Düzeltme yapma, raporu ver.

### B. Test et ve düzelt
Tam döngü. Düzeltmeyi kullanıcının kodunda yap; platformun kontrol listesini kullan:
`references/web.md`, `references/mobil.md`, `references/masaustu.md`. Her düzeltmeden sonra yeni ekran görüntüsü al
(URL ise `ekran.sh` ile tekrar). Eski görüntüyle test etme.

### C. Tasarım öncesi kurallar
Kod yazmadan önce yalnız platformun kontrol listesini oku ve arayüzü ona göre yaz; ardından kullanıcıya "bitince Maho'ya
gösterelim mi?" diye tek satır sor. Bu modda Maho çalışmaz.

## Maho'yu çalıştırma

`Agent` aracıyla çağır. `maho-aga` ajanı kuruluysa `subagent_type: "maho-aga"`; değilse genel ajan kullan ve ajanın rolünü
görev metninin başına yaz. Her tur **yeni** ajan (önceki turu hatırlamasın; hatırlarsa öğrenir, test bozulur).

Görev metni, bu sırayla ve **yalnız bunlar**:

```
<references/persona.md'nin TAMAMI, olduğu gibi>

SEVİYE: <1|2|3>
PLATFORM: <web|mobil|tablet|masaüstü>
EKRAN: <mutlak yol .png>   ← önce Read ile aç
GÖREV: "<görev>"

Yukarıdaki kurallarla bu işi yapmaya çalış. Çıktı biçimine aynen uy.
```

Ekleme: tasarımın amacı, kodu, "bu düğme şunu yapar", önceki tur bulguları, "bence şurası sorun". Maho'nun körlüğünü bozar.

### Çok adımlı akış
Görev birden çok ekrandan oluşuyorsa (giriş → liste → form → onay), ekranları tek seferde verme: Maho gelecek ekranı
bilmemeli. Birinci ekranı ver; Maho'nun bastığı yeri oku; **doğru yere bastıysa** ona ait sonraki ekranı `SendMessage` ile
aynı ajana ver (başka yere bastıysa o yerin vereceği ekranı ya da "bir şey olmadı" de). Bir adımda vazgeçerse akış biter.
Skor: toplam tıklama ve her adımdaki tereddüt.

### Kaydırma
Maho yalnız ilk ekranı görür. Gereken şey ekranın altındaysa ve kaydırma ipucu yoksa Maho'nun "bulamadım" demesi **doğru
bulgudur**, ekranı değiştirme.

## Düzeltme ilkeleri (B modunda)

Bulguyu semptom yerine **kök nedene** çevir:

| Maho'nun dediği | Kök neden | Düzeltme yönü |
|---|---|---|
| "Hangisine basayım?" | Eşit ağırlıkta çok seçenek | Tek birincil eylem, kalanı ikincil/gizli |
| "Bu resim ne?" | İkon tek başına | İkon + yazı |
| "Bulamadım" | Aşağıda, gizli menüde, hover'da | İlk ekrana, yazılı |
| "Bu kelime ne?" | Teknik/yabancı dil | Günlük Türkçe |
| "Bozdum galiba" | Teknik hata mesajı | Ne oldu + ne yapmalı |
| "Silinirse ne olur?" | Geri dönüşü belirsiz | Net onay + "Vazgeç" |
| "Olmadı, tekrar bastım" | Geri bildirim yok | Anında durum değişikliği |

Düzeltirken Maho'ya uymak için ürünü **çocuklaştırma**: amaç sade ve net, ama güçlü özellikleri silme; gelişmiş seçenekleri
katla, kaldırma.

## Dürüstlük

- Maho'nun bulgularını yumuşatma ve rapora kendi yorumunu "Maho dedi" diye ekleme. Maho'nun cümleleri aynen gelir.
- Maho takıldığı bir yeri sen "aslında anlaşılıyor" diye geçemezsin; itiraz edeceksen kullanıcıya gerekçeyle söyle, kararı o versin.
- Test edilmeyen (görüntüsü alınmayan) ekranı "geçti" sayma. Geçtiyse hangi görüntüyle geçtiğini yaz.
- Maho bir **tahmin** aracıdır, gerçek kullanıcı testi değildir. Raporun sonunda tek cümleyle belirt.
