# maho-aga

Arayüzünüzü **köyden yeni gelmiş, teknolojiden uzak bir adama** gösterip en basit kullanıcının bile kullanabileceği hâle getiren Claude Code skill'i.

Maho Ağa bir alt ajandır. Ekran görüntüsünü ve bir görevi alır ("fatura kes"), **sesli düşünerek** işi yapmaya çalışır:
*"Abi bu mavi daire ne, bi bastım olmadı. Aşağıda bişey mi var, göremedim..."* Takıldığı her yer gerçek bir tasarım
hatasıdır; skill bunları ağırlığıyla birlikte tabloya çevirir, düzeltir ve Maho görevi tek seferde bitirene kadar tekrar sınar.

## Neden alt ajan

Arayüzü yapan kişi (ya da ana oturum) her şeyi bildiği için kendi tasarımını hep "yeterince net" bulur. Maho kod, açıklama
ya da bağlam görmez; yalnız ekranı ve görevi alır. Her tur yeni bir Maho çalışır, öğrenmez.

## Kurulum

```bash
git clone https://github.com/dehasoft-tr/maho-aga.git
cd maho-aga && ./kur.sh
```

`kur.sh` skill'i `~/.claude/skills/maho-aga` ve ajanı `~/.claude/agents/maho-aga.md` olarak bağlar. Claude Code'u yeniden
başlatın. Canlı URL (ekran görüntüsü, ölçüm, gezinti) için Node.js 20+ yeterli; Playwright ve Chromium ilk çalışmada kendiliğinden iner. Görüntüyü kendiniz verirseniz hiçbir şey gerekmez.

## Ercüment: Maho çirkinleştirmesin

Maho ekranı sadeleştirirken ilkelleştirebilir (kocaman düğme, kalın çerçeve, balon köşe, karışık ikon). **Ercüment**
kıdemli, sabrı az bir tasarımcıdır: ekranı görür, "kardeşim bu kadar da değil" der ve modern, göze hitap eden
somut değerleri verir (köşe 8-12px, tek yumuşak gölge, tek aile çizgi ikon, 4/8 boşluk, 3-4 boyutlu tipografi). Maho
"anlaşılıyor mu"yu, tasarım bekçisi "bozulmadı mı"yı, Ercüment "güzel mi"yi ölçer; "test et ve düzelt" üçünü birlikte çalıştırır.
Marka rengi, yazı tipi ve düzene dokunmaz; Maho'yu geçiren şeyleri (yazılı ana eylem, ≥44px dokunma alanı) korur.
İlkeler: `references/modern-tasarim.md`.

## Kullanım

```
/maho-aga
```

ya da doğrudan: *"Şu giriş ekranını Maho Ağa'ya göster"*, *"Bu siparişi iptal et formunu Maho'ya yaptır"*.

Skill sorar: platform (web, mobil, tablet, masaüstü/ERP), girdi (görüntü yolu, canlı URL ya da henüz yok), seviye, mod ve
**görev** ("Maho bu ekranda ne yapmaya çalışacak?").

| Mod | Ne yapar |
|---|---|
| Sadece test et | Maho dener, rapor verir |
| Test et ve düzelt | Düzelt → Maho tekrar dene, görev tek seferde bitene kadar (en çok 3 tur) |
| Tasarım öncesi kurallar | Kod yazmadan önce platformun basitlik kontrol listesi |
| İki tasarımı karşılaştır | İki ayrı Maho, aynı görev; skorlar yan yana |
| Güzelleştir (Ercüment) | Ercüment ekranı güzellik açısından denetler, rakamlı reçete verir (köşe, gölge, ikon, boşluk, tipografi); uygulanır, Maho ve bekçiyle doğrulanır |

| Seviye | Kim |
|---|---|
| 1, Maho | İkon, yabancı kelime, gizli hareket, ekran altı yok |
| 2, Hafif | Yaygın ikonları bilir; gizli şeyler ve yabancı kelime yine yok |
| 3, Zor mod | Maho + güneş parlaması, titrek el, gözlüksüz |

Çok adımlı akışlarda ekranlar sırayla verilir; Maho gelecek ekranı önceden görmez.

## Canlı gezinti (URL verirseniz)

Maho'nun bastığı yere **gerçekten basılır** (Playwright), sonuç ve yeni ekran kendisine verilir. Çok adımlı akışı el ile ekran
ekran hazırlamak gerekmez; "bastım, bir şey olmadı" gibi gerçek bulgular kendiliğinden çıkar. Bu tür bir tepkisizlik raporda
bulgu olur. Seviye 3'te sayfaya bulanıklık ve parlama filtresi uygulanır.

## Ölçüm

Maho'nun yorumunun yanında sayfanın kodundan nesnel bulgular çıkarılır: küçük dokunma hedefi, küçük yazı, düşük kontrast,
yazısız ikon, etiketsiz alan, yabancı kelime, ekranın altında kalan düğme, eşit görünümlü düğme grubu
(`references/olcum.md`). Maho takılıp ölçüm temizse sorun anlamda ya da düzende; Maho geçip ölçüm kirliyse risk gerçek kullanıcıda.

```bash
~/.claude/skills/maho-aga/scripts/calistir.sh olc https://ornek.com mobil
```

İlk çalıştırmada Playwright ve Chromium kendiliğinden kurulur.

## Geçmiş ve kalibrasyon

Her tur proje klasöründe `.maho/gecmis.md` dosyasına işlenir; düzeltme turlarında ilerleme görünür (VAZGEÇTİ → YARIM → BİTTİ).
`ornekler/` içindeki bilerek kötü (`kotu.html`) ve iyi (`iyi.html`) ekran, personayı değiştirdikten sonra Maho'nun ne fazla sert
ne fazla hoşgörülü olduğunu doğrulamak içindir (`ornekler/BEKLENEN.md`).

## Sadelik ile tasarım kalitesi dengesi

Maho **teşhis koyar, tasarım kararı vermez**. Düzeltmede:
- Projenin tasarım dili çıkarılır (`calistir.sh stil <url>`) ve yalnız o renk, bileşen ve ölçekle çalışılır.
- En az bozan basamaktan başlanır: söz → hiyerarşi → okunurluk → gruplama → kademeli açma → düzen (sorularak).
- **Çift kapı:** Maho geçmeli **ve** ayrı bir `tasarim-bekcisi` ajanı önce/sonra görüntülerini kör (A/B) karşılaştırıp
  görünümün gerilemediğini söylemeli (`references/tasarim-koruma.md`).

## Eğitim arayüzü: tercihlerinizi öğretin

```bash
~/.claude/skills/maho-aga/egitim/baslat.sh
```

Tarayıcıda aynı ekranın iki hâli yan yana gelir (tek tasarım kararında ayrılır: düğme boyu, renk, yüzey, köşe, yoğunluk, yardım
metni, satır eylemi, ikincil eylem). Seçtikçe `~/.config/maho-aga/tercihler.md` yazılır; skill arayüz yazarken ve düzeltirken,
tasarım bekçisi de yargılarken bunu kullanır. Bu **model eğitimi değildir**, okunan bir tercih dosyasıdır; Maho'nun cahil bakışı
değişmez. Sunucu yalnız 127.0.0.1'i dinler, seçimler makinenizde kalır, depoya girmez.

## Test seti

`testler/` içinde altı tuzağın kötü ve iyi hâli vardır; ölçüm testi (`testler/olc-testi.sh`) ve kör Maho testi + puanlama
(`testler/README.md`) skill'in yanlış alarm ve kaçırma oranını denetler.

## Çıktı

1. **Maho'nun sesi:** adım adım monolog (aynen, yumuşatılmadan)
2. **Bulgular:** sorun, neden, ağırlık (VAZGEÇTİRİR / YAVAŞLATIR / HUZURSUZ EDER), düzeltme
3. **Skor:** görev bitti mi, kaç tıkta, kaç tereddüt, nerede vazgeçti

## İçerik

```
SKILL.md                  akış, sorular, Maho'yu çağırma şablonu, düzeltme ilkeleri
agents/maho-aga.md        alt ajan (yalnız Read aracı: kod göremez)
references/persona.md     Maho'nun bildikleri/bilmedikleri, seviyeler, çıktı biçimi
references/web.md         web kontrol listesi
references/mobil.md       mobil kontrol listesi
references/masaustu.md    masaüstü / ERP kontrol listesi
references/rapor-sablonu.md
references/olcum.md       ölçüm eşikleri ve sınırları
scripts/ekran.sh          URL'den ilk ekran görüntüsü (web/mobil/tablet)
scripts/calistir.sh       ölçüm (olc) ve gerçek tıklama (adim) için tek giriş
scripts/olc.mjs, adim.mjs ölçüm ve canlı gezinti (Playwright)
ornekler/                 kalibrasyon: kotu.html, iyi.html, BEKLENEN.md
```

## Sınır

Maho gerçek kullanıcı testinin yerini tutmaz; kuralları tutarlı bir **simülasyondur**. Amaç, gerçek kullanıcıya gitmeden
önce en bariz sadelik hatalarını ucuza yakalamaktır.
