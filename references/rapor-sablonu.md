# Rapor şablonu (kullanıcıya sunulan nihai çıktı)

```
# Maho Ağa raporu: <ekran/akış adı>
Platform: <web|mobil|masaüstü> · Görev: "<görev>" · Seviye: <1|2|3> · Tur: <n>/3

## Maho ne dedi (özet)
<en çarpıcı 3-5 cümle, Maho'nun ağzından, Maho çıktısından aynen>

## Skor
Görev: <BİTTİ|YARIM|VAZGEÇTİ> · Tıklama: <x> (en az <y>) · Tereddüt: <n> · Vazgeçme: <yer|yok>

## Bulgular → düzeltmeler
| # | Ağırlık | Sorun | Yakalayan | Düzeltme |
|---|---|---|---|---|
| 1 | VAZGEÇTİRİR | ... | Maho · Ölçüm · İkisi | ... |

`Yakalayan`: yalnız Maho yaşadıysa **Maho** (anlam/düzen sorunu), yalnız kodda ölçüldüyse **Ölçüm** (Maho'ya takılmadı ama gerçek risk),
ikisi de gördüyse **İkisi** (en güvenilir bulgu).

## Önceki tura göre (tur ≥ 2)
<ne düzeldi, ne kaldı, yeni ne çıktı>

## Görsel kalite (düzeltme yapıldıysa)
Bekçi: <A/B puanları ve sonuç> · Kullanılan basamaklar: <1-6> · Kabul edilip bırakılan bulgular: <liste|yok>

## Karar
<GEÇTİ: Maho görevi tek seferde, ≤ 1 tereddütle bitirdi ve görünüm gerilemedi · DÜZELT: aşağıdaki maddeler · DURDUR: 3 tur doldu, kalanlar listelendi>
```
