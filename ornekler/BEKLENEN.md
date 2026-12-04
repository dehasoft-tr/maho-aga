# Kalibrasyon ekranları

Persona ya da kurallar değiştiğinde Maho'yu bu iki ekranda yeniden çalıştırın. Görev: **"Müşteriye 500 liralık fatura kes."**

| Ekran | Beklenen Maho sonucu | Ölçüm (`olc`) |
|---|---|---|
| `kotu.html` | VAZGEÇTİ (düğmeler, yabancı kelime, ikon) | çok sayıda bulgu: küçük hedef, küçük yazı, düşük kontrast, ikon, yabancı kelime, eşit düğme |
| `iyi.html` | BİTTİ, ≤ 1 tereddüt | bulgu yok ya da yalnız "ekran altı değil" gibi küçükler |

`iyi.html`'de Maho vazgeçerse persona fazla sert: kuralları yumuşat. `kotu.html`'de bitirirse fazla hoşgörülü: sıkılaştır.
Bu iki ekran personanın **kendi** testidir; kendi arayüzünüz için değil.

## Son kalibrasyon sonucu (2026-12-04, canlı gezinti, mobil)
- `kotu.html` → VAZGEÇTİ (alttaki dört eşit düğmede), 3 tereddüt.
- `iyi.html` → BİTTİ: 5 eylem (kutu, yaz, kutu, yaz, düğme), 0 tereddüt, onayı ekranda gördü.
