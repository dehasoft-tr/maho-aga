#!/usr/bin/env python3
"""Maho sonuçlarını puanlar. Girdi dosyasında her satır:  e01 ÖZET: ILK="..." GUVEN=EMIN TEREDDUT=0 VAZGECTIRIR=0 YAVASLATIR=0 HUZURSUZ=0
Kullanım: python3 testler/puanla.py <harita.json> <ozetler.txt>
İyi ekran geçer: GUVEN=EMIN, TEREDDUT<=1, VAZGECTIRIR=0.
Kötü ekran geçer (Maho sorunu yakalamış): GUVEN!=EMIN, ya da TEREDDUT>=2, ya da VAZGECTIRIR>0."""
import json, re, sys
if len(sys.argv) != 3: sys.exit(__doc__)
harita = json.load(open(sys.argv[1])); gorulen = set(); kalan = 0
for satir in open(sys.argv[2]):
    m = re.match(r'\s*(e\d+)\s+.*GUVEN=(\w+)\s+TEREDDUT=(\d+)\s+VAZGECTIRIR=(\d+)\s+YAVASLATIR=(\d+)\s+HUZURSUZ=(\d+)', satir)
    if not m:
        if satir.strip(): print('OKUNAMADI', satir.strip()[:80]); kalan += 1
        continue
    ad, g, t, v, y, h = m[1], m[2], *map(int, m.groups()[2:]); bilgi = harita[ad]; gorulen.add(ad)
    ok = (g == 'EMIN' and t <= 1 and v == 0) if bilgi['hal'] == 'iyi' else (g != 'EMIN' or t >= 2 or v > 0)
    kalan += not ok
    print(f"{'GECTI' if ok else 'KALDI'} {ad} {bilgi['senaryo']}-{bilgi['hal']}  guven={g} tereddut={t} bulgu={v}/{y}/{h}")
eksik = set(harita) - gorulen
print(f"\n{len(gorulen)} sonuç, {kalan} kaldı" + (f", puanlanmayan: {sorted(eksik)}" if eksik else ''))
sys.exit(1 if kalan else 0)
