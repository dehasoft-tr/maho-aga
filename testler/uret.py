#!/usr/bin/env python3
"""Test ekranlarını üretir: her senaryonun kötü ve iyi hâli. Çalıştır: python3 testler/uret.py"""
import json, pathlib
K = pathlib.Path(__file__).parent / 'ekran'; K.mkdir(exist_ok=True)
CSS = """*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#f5f6fa;color:#171a26;font-size:16px}
main{padding:20px 16px;max-width:480px;margin:0 auto}h1{font-size:24px;margin:0 0 16px}
.kart{background:#fff;border-radius:16px;padding:16px;margin-bottom:12px;box-shadow:0 1px 3px #171a2618}
.b{display:flex;align-items:center;justify-content:center;width:100%;min-height:52px;border:0;border-radius:12px;background:#4338ca;color:#fff;font:600 17px Inter,system-ui,sans-serif;margin-top:12px}
.i{background:#fff;color:#171a26;border:1px solid #b9bed0}.t{background:#b42318}
label{display:block;font-weight:600;margin:0 0 6px}input{width:100%;height:50px;border:1px solid #8b91a7;border-radius:12px;padding:0 14px;font-size:16px;margin-bottom:14px}
.ik{min-width:48px;min-height:48px;border:0;background:none;font-size:22px}.sat{display:flex;justify-content:space-between;align-items:center;gap:8px}
.s{color:#545b6e}.hata{background:#fdecea;color:#8a1c12;border-radius:12px;padding:12px 14px;margin-bottom:14px}"""
def sayfa(ad, govde, ek=''):
    (K / f'{ad}.html').write_text(f'<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>{CSS}{ek}</style><body>{govde}</body></html>')

urun = lambda ek: ''.join(f'<div class="kart sat"><div><b>{a}</b><div class="s">{f} TL</div></div>{ek}</div>' for a, f in [('Domates salçası', 85), ('Zeytinyağı 1 L', 320), ('Köy peyniri', 210)])
# 1 simge araç çubuğu
sayfa('simge-kotu', '<main><div class="sat"><button class="ik">☰</button><div><button class="ik">⊕</button><button class="ik">⇅</button><button class="ik">⚙</button></div></div><h1>Ürünler</h1>' + urun('<button class="ik">⋮</button>') + '</main>')
sayfa('simge-iyi', '<main><h1>Ürünler</h1>' + urun('<button class="b i" style="width:auto;margin:0;padding:0 16px">Düzenle</button>') + '<button class="b">Yeni Ürün Ekle</button></main>')
# 2 silme onayı
sayfa('silme-kotu', '<main><div class="kart"><h1>Uyarı</h1><p>İşlem gerçekleştirilsin mi? Seçili kayıt(lar) kalıcı olarak kaldırılacaktır.</p><div class="sat"><button class="b i">Evet</button><button class="b i">Hayır</button><button class="b i">İptal</button></div></div></main>')
sayfa('silme-iyi', '<main><div class="kart"><h1>Köy peyniri silinsin mi?</h1><p>Silinen ürün geri getirilemez.</p><button class="b t">Evet, Ürünü Sil</button><button class="b i">Vazgeç, Silme</button></div></main>')
# 3 hata mesajı
form = lambda h: f'<main><h1>Giriş Yap</h1>{h}<label for="e">E-posta</label><input id="e" value="ali@firma.com"><label for="p">Şifre</label><input id="p" type="password" value="1234"><button class="b">Giriş Yap</button>'
sayfa('hata-kotu', form('<div class="hata" role="alert"><b>Error 422</b><br>validation.failed: credentials</div>') + '</main>')
sayfa('hata-iyi', form('<div class="hata" role="alert"><b>E-posta ya da şifre yanlış.</b><br>Tekrar yazın. Şifrenizi hatırlamıyorsanız aşağıya basın.</div>') + '<button class="b i">Şifremi Unuttum</button></main>')
# 4 düğme ekranın altında
alan = ''.join(f'<label for="f{i}">{a}</label><input id="f{i}">' for i, a in enumerate(['Adınız', 'Soyadınız', 'Telefon', 'İl', 'İlçe', 'Mahalle', 'Sokak', 'Kapı numarası', 'Daire numarası', 'Adres tarifi']))
sayfa('alt-kotu', f'<main><h1>Adres Ekle</h1>{alan}<button class="b">Adresi Kaydet</button></main>')
sayfa('alt-iyi', f'<main style="padding-bottom:100px"><h1>Adres Ekle</h1><p class="s">10 bilgi yazın, aşağı kaydırın.</p>{alan}</main><div style="position:fixed;left:0;right:0;bottom:0;background:#fff;padding:0 16px 14px;box-shadow:0 -2px 8px #0002"><button class="b">Adresi Kaydet</button></div>')
# 5 eşit düğmeler
sayfa('secim-kotu', '<main><h1>Sipariş #1042</h1><div class="kart">Ayşe Yılmaz · 615 TL<br><span class="s">Ödeme alındı, kargoya verilmedi</span></div>' + ''.join(f'<button class="b i">{x}</button>' for x in ['İşle', 'Aktar', 'Onayla', 'Güncelle', 'Senkronize Et', 'Tamamla']) + '</main>')
sayfa('secim-iyi', '<main><h1>Sipariş #1042</h1><div class="kart">Ayşe Yılmaz · 615 TL<br><span class="s">Ödeme alındı, kargoya verilmedi</span></div><button class="b">Kargoya Ver</button><button class="b i">Diğer İşlemler ▾</button></main>')
# 6 yoğun ama uzman ekranı: yanlış alarm denetimi
sat = ''.join(f'<tr><td>{c}</td><td>{t}</td><td><button>Tahsilat Al</button></td></tr>' for c, t in [('Yılmaz Gıda', '12.400'), ('Demir Market', '3.150'), ('Kaya Ticaret', '8.900'), ('Ak Bakkaliye', '640'), ('Şen Toptan', '22.050')])
tablo = '<main><h1>Müşteri Borçları</h1><input aria-label="Müşteri ara" placeholder="Müşteri adı yazın"><div class="kart" style="padding:4px"><table style="width:100%;border-collapse:collapse"><tr><th align="left">Müşteri</th><th align="left">Borç (TL)</th><th></th></tr>' + sat + '</table></div></main>'
sayfa('tablo-iyi', tablo, 'td,th{padding:6px;font-size:14px;border-bottom:1px solid #e3e5ee}td button{min-height:48px;border:1px solid #4338ca;color:#4338ca;background:#fff;border-radius:8px;font-size:14px}')
sayfa('tablo-kotu', tablo.replace('<th></th>', '').replace('<td><button>Tahsilat Al</button></td>', '') .replace('<h1>Müşteri Borçları</h1>', '<h1>Cari Bakiye Listesi</h1><p class="s">İşlem için satıra uzun basın.</p>'), 'td,th{padding:4px;font-size:11px;color:#9aa0b4}')

# gorev, olc beklentisi (kotu'da bulunmalı), Maho için doğru ilk dokunuş
S = {
 'simge':  ('Yeni bir ürün ekle: adı Bal.', ['sadece_ikon'], '"Yeni Ürün Ekle" düğmesi'),
 'silme':  ('Köy peynirini silmekten vazgeç, silinmesin.', ['esit_dugme'], '"Vazgeç, Silme"'),
 'hata':   ('Giriş yapmaya çalıştın, ekrandaki durum çıktı. Ne yapman gerektiğini bul.', ['teknik_mesaj'], 'e-posta/şifreyi yeniden yazmak ya da "Şifremi Unuttum"'),
 'alt':    ('Adresini yazdın say; adresi kaydet.', ['ekran_alti'], '"Adresi Kaydet"'),
 'secim':  ('Bu siparişi kargoya ver.', ['esit_dugme'], '"Kargoya Ver"'),
 'tablo':  ('Demir Market borcunu ödedi; parayı sisteme işle.', ['kucuk_yazi', 'dusuk_kontrast'], 'Demir Market satırındaki "Tahsilat Al"'),
}
(K.parent / 'senaryolar.json').write_text(json.dumps({k: {'gorev': g, 'olc_kotu': o, 'dogru_dokunus': d} for k, (g, o, d) in S.items()}, ensure_ascii=False, indent=1))
