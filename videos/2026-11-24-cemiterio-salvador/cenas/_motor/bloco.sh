#!/bin/bash
# bloco.sh <ID> [opções do render.mjs, ex.: --redo 30-36]
# Fecha um bloco: som (3 faixas) → timbre Earshot → mix automático (gates F7/F9/F10/F13) → vídeo por trechos com cache → junta → render_check
# → copia para a página de produção (blocos_pagina/<ID>.mp4). Precisa de voz.wav + words.json em media/.../blocos/<ID>/.
# Só som mudou?  bloco.sh <ID> --so-som   (refaz som e mix e troca o áudio do vídeo, sem render de imagem: ~1 min)
set -e
ID=$1; shift
HERE=$(cd "$(dirname "$0")" && pwd); REPO=$(cd "$HERE/../../../../../.." && pwd)
O=$REPO/media/pt-br-historia/cemiterio/blocos/$ID; PAGE=$REPO/media/pt-br-historia/cemiterio/blocos_pagina
PY=$REPO/.venv/bin/python
SO_SOM=0; ARGS=(); for a in "$@"; do [ "$a" = "--so-som" ] && SO_SOM=1 || ARGS+=("$a"); done
T0=$(date +%s)
cd "$HERE"
node render.mjs --cena "$ID" --sfx | tail -2; [ "${PIPESTATUS[0]}" = 0 ] || { echo "ERRO: som do bloco falhou"; exit 1; }
# timbre dos efeitos: Earshot (padrão desde 2026-11-25); o kit decide quando e quanto. SINT=1 mantém o sintetizado.
[ "${SINT:-0}" = 1 ] || $PY "$REPO/pipeline/audio/earshot_sfx.py" "$O/sfx_act.wav" "$O/sfx_bed.wav" "$O/sfx.events.json" | tail -1
$PY "$REPO/pipeline/audio/mix_auto.py" "$O/voz.wav" "$O/sfx_bed.wav" "$O/sfx_act.wav" "$O/sfx.events.json" "$O/mix.wav" | tail -9
[ $SO_SOM = 1 ] || node render.mjs --cena "$ID" --video "${ARGS[@]}" | tail -2
ffmpeg -y -v error -i "$O/video.mp4" -i "$O/mix.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart "$O/$ID.mp4"
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$O/mix.wav")
$PY "$REPO/pipeline/validate/render_check.py" "$O/$ID.mp4" --dur "$DUR" | tail -3 || true
mkdir -p "$PAGE" && cp "$O/$ID.mp4" "$PAGE/$ID.mp4"
echo "$ID pronto em $(( $(date +%s) - T0 )) s -> $PAGE/$ID.mp4"
