#!/usr/bin/env bash
# Kullanım: ekran.sh <url> <cikti.png> [web|mobil|tablet]
# Başlıksız Chromium ile yalnız ilk ekranı (kaydırmadan) çeker; Maho da bunu görür.
set -euo pipefail
url="${1:?url gerekli}"; out="${2:?cikti.png gerekli}"; mod="${3:-web}"
case "$mod" in
  mobil)  vp="390,844"  ;;
  tablet) vp="820,1180" ;;
  web)    vp="1366,768" ;;
  *) echo "mod: web|mobil|tablet" >&2; exit 2 ;;
esac
command -v npx >/dev/null || { echo "npx yok: Node.js 20+ kurun" >&2; exit 1; }
cek() { npx --yes playwright screenshot --viewport-size="$vp" --wait-for-timeout=1500 "$url" "$out"; }
if ! cek 2>/dev/null; then
  echo "Chromium kuruluyor (yalnız ilk seferde)..." >&2
  npx --yes playwright install chromium >&2
  cek
fi
echo "TAMAM $out ($mod, $vp)"
