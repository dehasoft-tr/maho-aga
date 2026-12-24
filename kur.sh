#!/usr/bin/env bash
# Depoyu Claude Code'a bağlar: skill + alt ajan (symlink).
set -euo pipefail
dizin="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$HOME/.claude/skills" "$HOME/.claude/agents"
ln -sfn "$dizin" "$HOME/.claude/skills/maho-aga"
for a in "$dizin"/agents/*.md; do ln -sf "$a" "$HOME/.claude/agents/$(basename "$a")"; done
echo "Skill : $HOME/.claude/skills/maho-aga -> $dizin"
echo "Ajanlar: $HOME/.claude/agents/ (maho-aga, tasarim-bekcisi, ercument)"
command -v node >/dev/null && echo "Node  : $(node -v)" || echo "UYARI: Node.js yok (yalnız canlı URL ekran görüntüsü için gerekli)"
echo "Hazır. Claude Code'u yeniden başlatın ve /maho-aga yazın."
