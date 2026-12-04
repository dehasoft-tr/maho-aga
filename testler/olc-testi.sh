#!/usr/bin/env bash
# Ölçüm regresyon testi: kötü ekranda beklenen bulgular ÇIKMALI, iyi ekranda hiç bulgu ÇIKMAMALI.
set -uo pipefail
d="$(cd "$(dirname "$0")" && pwd)"
python3 "$d/uret.py"
t="$(mktemp -d)"; kalan=0
for s in $(python3 -c "import json;print(*json.load(open('$d/senaryolar.json')))"); do
  for h in kotu iyi; do
    "$d/../scripts/calistir.sh" olc "file://$d/ekran/$s-$h.html" mobil > "$t/r.json" || { echo "CALISMADI $s-$h"; kalan=1; continue; }
    python3 - "$d/senaryolar.json" "$t/r.json" "$s" "$h" <<'PY' || kalan=1
import json, sys
sen = json.load(open(sys.argv[1]))[sys.argv[3]]; r = json.load(open(sys.argv[2])); h = sys.argv[4]
var = {k: v for k, v in r['ozet'].items() if v}
if h == 'kotu': eksik = [k for k in sen['olc_kotu'] if k not in var]; ok = not eksik; not_ = f'eksik={eksik} bulunan={var}'
else:
    var.pop('ekran_alti', None) if sys.argv[3] == 'alt' else None  # uzun form: alanlar altta olabilir, ana düğme sabit
    ok = not var; not_ = f'fazla={var} ' + str([x for k in var for x in r['bulgular'][k][:3]]) if var else ''
print(('GECTI ' if ok else 'KALDI ') + f'{sys.argv[3]}-{h} ' + ('' if ok else not_)); sys.exit(0 if ok else 1)
PY
  done
done
rm -rf "$t"; exit $kalan
