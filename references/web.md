# Web arayüzü kontrol listesi

> Bunlar **amaç** listesidir, görünüm tarifi değil. Projenin tasarım diliyle uygula; ilkelleştiren okuma için `tasarim-koruma.md`.

Hem "önce" modunda (tasarım kuralı) hem Maho bulgularını düzeltirken kullanılır.

1. **Tek ana eylem.** Ekranda en fazla bir tane dolu renkli birincil düğme. Diğerleri soluk ya da bağlantı.
2. **Düğme = fiil.** "Faturayı Kes", "Kaydet", "Ara". "Gönder", "Tamam", "İşlem Yap" ve "OK" değil.
3. **Belirsiz ikon tek başına durmaz.** Ana ve tanıdık olmayan eylemde yazı; yerleşik ikonlar (kapat, geri, ara) erişilebilir adla kalabilir.
4. **Hover tek yol olmasın.** Hover ile çıkan işin dokunarak/tıklayarak ulaşılan görünür bir yolu da olsun.
5. **Ana yollar görünür.** Geniş ekranda temel menü yazılı; dar ekranda menü düğmesine "Menü" yazısı yeter.
6. **Form:** etiket her zaman alanın üstünde ve kalıcı (placeholder etiket yerine geçmez). Zorunlu alan "(zorunlu)" yazar, yıldızla değil.
7. **Hata alanın hemen altında**, projenin hata renginde ve düz cümle: "Telefon 10 haneli olmalı". Üstte toplu hata listesi yok.
8. **Tehlikeli eylem ayrı.** "Sil" birincil düğmenin yanında durmaz; basınca "Emin misiniz? Bu geri alınamaz" ve net "Vazgeç" düğmesi.
9. **Yazı:** gövde ≥ 16px, düğme yazısı ≥ 16px, kontrast ≥ 4.5:1, açık gri üstüne açık gri yok.
10. **Fold:** işin tamamlanması için gereken düğme ilk ekranda görünür. Aşağıda bir şey varsa kaydırma ipucu.
11. **Geri bildirim:** basınca 1 sn içinde bir şey değişir (yükleniyor, başarı mesajı net: "Kaydedildi ✓").
12. **Dil:** günlük Türkçe. Dashboard→Ana Sayfa, Profil→Bilgilerim, Filtrele→Ara/Daralt, Submit→Gönder.
13. **Boş durum:** liste boşsa "Henüz kayıt yok. [Yeni Ekle]" de, boş beyaz sayfa bırakma.
14. **Sihirbaz:** uzun form adımlara bölünür, "Adım 2 / 4" görünür.
