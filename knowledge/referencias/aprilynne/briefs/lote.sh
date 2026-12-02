#!/usr/bin/env bash
# Extrai técnicas de cada transcrição com o Gemini leve, 4 em paralelo. Pula as já feitas.
cd "$(dirname "$0")/.."
for t in transcricoes/*.txt; do
  v=$(basename "$t" .txt); [ -s "notas/$v.md" ] && continue
  sed "s#ARQ#knowledge/referencias/aprilynne/transcricoes/$v.txt#" briefs/extrai.tpl > "briefs/$v.md"
  echo "$v"
done | xargs -P 4 -I{} ../../../pipeline/agy.sh leve briefs/{}.md notas/{}.md
