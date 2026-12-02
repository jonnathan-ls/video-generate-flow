#!/usr/bin/env bash
# Delega uma tarefa ao Gemini pelo agy (CLI do Antigravity, login Google, grátis no plano).
# Uso: pipeline/agy.sh <leve|forte> <arquivo_brief.md> <arquivo_saida> [pasta_extra ...]
#   leve  = gemini-4-hydrogen-medium (mecânico: resumir, extrair, conferir, listar)
#   forte = gemini-4-neon-high      (raciocínio: síntese, segunda opinião, análise)
# O brief é autocontido (a conversa principal não vai junto). A resposta vai para o
# arquivo de saída; o Claude lê só esse arquivo (ou o começo dele).
set -euo pipefail
nivel="${1:?leve|forte}"; brief="${2:?brief}"; saida="${3:?saida}"; shift 3
case "$nivel" in
  leve)  modelo="gemini-4-hydrogen-medium" ;;
  forte) modelo="gemini-4-neon-high" ;;
  *) modelo="$nivel" ;;
esac
raiz="$(cd "$(dirname "$0")/.." && pwd)"
brief="$(realpath "$brief")"; saida="$(realpath -m "$saida")"
extra=(); for d in "$@"; do extra+=(--add-dir "$d"); done
mkdir -p "$(dirname "$saida")"
cd "$raiz"
inicio=$(date +%s)
agy -p "$(cat "$brief")" --model "$modelo" --add-dir "$raiz" "${extra[@]}" \
  --output-format text > "$saida" 2> "${saida}.err" || { echo "FALHOU ($modelo): ver ${saida}.err"; exit 1; }
echo "ok $modelo $(( $(date +%s) - inicio ))s -> $saida ($(wc -w < "$saida") palavras)"
