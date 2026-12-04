#!/usr/bin/env python3
"""Test ekranlarının görüntülerini, iyi/kötü olduğu belli olmayan adlarla hazırlar.
Kullanım: python3 testler/kor-hazirla.py <cikti-klasoru> [tohum]
Klasöre e01.png.. yazar; harita ve görev listesi klasörün DIŞINA (<klasor>-harita.json) gider."""
import json, pathlib, random, subprocess, sys
kok = pathlib.Path(__file__).resolve().parent.parent
if len(sys.argv) < 2: sys.exit(__doc__)
cikti = pathlib.Path(sys.argv[1]).resolve(); cikti.mkdir(parents=True, exist_ok=True)
subprocess.run([sys.executable, str(kok / 'testler/uret.py')], check=True)
sen = json.loads((kok / 'testler/senaryolar.json').read_text())
liste = [(s, h) for s in sen for h in ('kotu', 'iyi')]
random.seed(int(sys.argv[2]) if len(sys.argv) > 2 else None); random.shuffle(liste)
harita = {}
for i, (s, h) in enumerate(liste, 1):
    ad = f'e{i:02d}'
    subprocess.run([str(kok / 'scripts/calistir.sh'), 'adim', (kok / f'testler/ekran/{s}-{h}.html').as_uri(), str(cikti / f'{ad}.png'), 'mobil', '[]'], check=True, capture_output=True)
    harita[ad] = {'senaryo': s, 'hal': h, 'gorev': sen[s]['gorev']}
    print(f'{cikti}/{ad}.png  GÖREV: {sen[s]["gorev"]}')
pathlib.Path(f'{cikti}-harita.json').write_text(json.dumps(harita, ensure_ascii=False, indent=1))
