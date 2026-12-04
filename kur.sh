#!/usr/bin/env bash
# Depoyu Claude Code'a bağlar: skill + alt ajan (symlink).
set -euo pipefail
dizin="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$HOME/.claude/skills" "$HOME/.claude/agents"
ln -sfn "$dizin" "$HOME/.claude/skills/maho-aga"
ln -sf  "$dizin/agents/maho-aga.md" "$HOME/.claude/agents/maho-aga.md"
echo "Skill : $HOME/.claude/skills/maho-aga -> $dizin"
echo "Ajan  : $HOME/.claude/agents/maho-aga.md"
command -v node >/dev/null && echo "Node  : $(node -v)" || echo "UYARI: Node.js yok (yalnız canlı URL ekran görüntüsü için gerekli)"
echo "Hazır. Claude Code'u yeniden başlatın ve /maho-aga yazın."
