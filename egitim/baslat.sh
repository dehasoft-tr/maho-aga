#!/usr/bin/env bash
# Eğitim arayüzünü açar. Kapatmak için Ctrl+C. Port: PORT=9000 ./egitim/baslat.sh
d="$(cd "$(dirname "$0")" && pwd)"; port="${PORT:-8765}"
( for _ in $(seq 1 30); do curl -s -o /dev/null "http://127.0.0.1:$port/durum" && break; sleep 0.3; done
  command -v open >/dev/null && open "http://127.0.0.1:$port" ) &
PORT="$port" exec node "$d/sunucu.mjs"
