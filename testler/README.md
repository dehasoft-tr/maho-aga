# Test seti

| Senaryo | Kötü hâlin tuzağı | İyi hâl |
|---|---|---|
| simge | yalnız ikonlu araç çubuğu | yazılı düğmeler |
| silme | "İşlem gerçekleştirilsin mi?" + Evet/Hayır/İptal | eylemi söyleyen düğmeler |
| hata | "Error 422 validation.failed" | düz Türkçe + ne yapmalı |
| alt | kaydet düğmesi ekranın altında | sabit alt düğme |
| secim | altı eşit, belirsiz düğme | tek ana eylem |
| tablo | soluk küçük liste + "uzun basın" | yoğun ama okunur tablo (yanlış alarm denetimi) |

## 1. Ölçüm testi (hızlı, model kullanmaz)
`./testler/olc-testi.sh`: kötü ekranda beklenen bulgular çıkmalı, iyi ekranda hiç bulgu çıkmamalı. `olc.mjs` değiştiyse çalıştırın.

## 2. Maho testi (kör)
Persona ya da Maho ajanı değiştiyse:
1. `python3 testler/kor-hazirla.py <gecici>/kor` (adlar karışır; harita klasörün dışında).
2. Her görüntü için **ayrı, yeni** Maho (MOD: TEK EKRAN). Haritayı ya da senaryo adını görev metnine koymayın.
3. Her çıktının `ÖZET:` satırını `eNN ÖZET: ...` olarak bir dosyaya yazın, `python3 testler/puanla.py <gecici>/kor-harita.json <dosya>`.

12 ajan çalıştırır; token maliyeti vardır. Küçük persona değişikliğinde etkilenen birkaç senaryo yeter.
Yeni tuzak eklemek: `uret.py` içine kötü ve iyi sayfa + `S` sözlüğüne görev ve beklenen ölçüm anahtarı.

## Son sonuçlar (2026-12-04, her ekran tek koşu)
- Ölçüm: 12/12.
- Maho (disiplin kuralları eklenmeden önce, elle puanlandı): iyi ekranlarda ilk dokunuş 6/6 doğru, 0-1 tereddüt; kötü ekranlarda
  2-3 tereddüt, vazgeçirici bulgu ya da yanlış hedef 6/6. Gözlenen zayıflık: iyi ekranlarda gürültü bulgu, uydurma ağırlık, çözüm önerme.
- Maho (disiplin kuralları ve `ÖZET:` satırı eklendikten sonra, 6 ekran): 6/6 geçti. Dört iyi ekranda "bulgu yok", EMIN, 0 tereddüt;
  iki kötü ekranda KARARSIZ (1 ve 3 tereddüt). Kalan altı ekran yeni kurallarla yeniden koşulmadı.
- Dikkat: yalnız ikonlu araç çubuğu en zayıf yakalanan tuzak (1 tereddüt, YAVAŞLATIR); onu eşik olarak `GUVEN` yakalıyor.
