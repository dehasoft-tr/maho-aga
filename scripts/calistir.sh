#!/usr/bin/env bash
# Ölçüm ve gerçek tıklama betiklerinin tek girişi. İlk çalışmada bağımlılıkları kendisi kurar.
# Kullanım: calistir.sh olc  <url> [web|mobil|tablet]
#           calistir.sh adim <url> <cikti.png> <web|mobil|tablet> '<eylemler JSON>' [--seviye=3]
set -uo pipefail
d="$(cd "$(dirname "$0")" && pwd)"
komut="${1:?olc | adim | stil}"; shift
command -v node >/dev/null || { echo "Node.js 20+ gerekli" >&2; exit 1; }
[ -d "$d/node_modules/playwright" ] || (cd "$d" && npm install --silent --no-audit --no-fund >&2) || exit 1
hata="$(mktemp)"
if ! node "$d/$komut.mjs" "$@" 2>"$hata"; then
  if grep -q "Executable doesn't exist" "$hata"; then
    echo "Chromium kuruluyor (yalnız ilk seferde)..." >&2
    (cd "$d" && npx playwright install chromium >&2) && node "$d/$komut.mjs" "$@"; sonuc=$?
    rm -f "$hata"; exit $sonuc
  fi
  cat "$hata" >&2; rm -f "$hata"; exit 1
fi
rm -f "$hata"
