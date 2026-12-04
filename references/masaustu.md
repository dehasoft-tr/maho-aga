# Masaüstü / ERP / iş uygulaması kontrol listesi

> Bunlar **amaç** listesidir, görünüm tarifi değil. Projenin tasarım diliyle uygula; ilkelleştiren okuma için `tasarim-koruma.md`.

Yoğun ekranlarda (WinForms, WPF, ERP) bile "ilk kez gören biri" işini bitirebilmeli.

1. **Ekranın amacı başlıkta:** "Fatura Kes", "Cari Ekle". Teknik form adı ("frmCariKart") yok.
2. **Önce zorunlu alanlar, gelişmiş alanlar katlanır** ("Daha fazla bilgi ▾" yazılı).
3. **Kaydet düğmesi sabit ve görünür** (sağ alt), kaydırmadan ulaşılır. Değişiklik varsa Kaydet vurgulanır.
4. **Sekme sayısı ≤ 5;** her sekme adı fiil/nesne olarak anlaşılır. Kritik alan gizli sekmede kalmaz.
5. **Tablo:** satıra tıklayınca ne olacağı yazılı ("Açmak için çift tıklayın" yerine her satırda "Aç" düğmesi).
6. **Sağ tık menüsü ve kısayollar yedeklidir.** Her işlemin görünür düğmesi vardır.
7. **Toplu işlem:** seçili satır sayısı görünür ("3 kayıt seçili") ve işlem düğmesi bunu söyler ("3 kaydı sil").
8. **Mesaj kutuları:** "Evet/Hayır" yerine eylemin kendisi ("Sil" / "Vazgeç"). Teknik hata kodu yerine "Ne oldu, ne yapmalı".
9. **Alan kısıtı önceden söylenir:** tarih biçimi, zorunlu uzunluk placeholder yerine etikette.
10. **Tab sırası** görsel sırayla aynı; Enter ile sonraki alana geçilir.
11. **Arama** ekranın üstünde, yanında yazılı "Ara" düğmesi; boş sonuçta "Sonuç yok, filtreleri temizle".
12. **Yüksek DPI / küçük ekran:** 1366×768'de de ana akış sığar.
