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
başlatın. Canlı URL'den ekran görüntüsü almak için Node.js 20+ yeterli (Playwright `npx` ile iner); görüntüyü kendiniz verirseniz hiçbir şey gerekmez.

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

| Seviye | Kim |
|---|---|
| 1, Maho | İkon, yabancı kelime, gizli hareket, ekran altı yok |
| 2, Hafif | Yaygın ikonları bilir; gizli şeyler ve yabancı kelime yine yok |
| 3, Zor mod | Maho + güneş parlaması, titrek el, gözlüksüz |

Çok adımlı akışlarda ekranlar sırayla verilir; Maho gelecek ekranı önceden görmez.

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
scripts/ekran.sh          URL'den ilk ekran görüntüsü (web/mobil/tablet)
```

## Sınır

Maho gerçek kullanıcı testinin yerini tutmaz; kuralları tutarlı bir **simülasyondur**. Amaç, gerçek kullanıcıya gitmeden
önce en bariz sadelik hatalarını ucuza yakalamaktır.
