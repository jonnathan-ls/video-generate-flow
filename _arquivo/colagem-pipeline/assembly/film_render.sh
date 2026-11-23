#!/bin/bash
# Renderiza todas as cenas compiladas por film_compile.py (2 em paralelo na GPU, limite de 6 GB de VRAM),
# mixa o som de cada uma e junta tudo num único MP4.
# Uso: film_render.sh <dir_de_saida_do_compile> [ids...]   (sem ids: todos de ids.txt)
set -e
ROOT=/home/jonnathan/projects/ai-youtube-channel; R=$(realpath "$1"); shift
IDS=${*:-$(cat "$R/ids.txt")}
one() {
  s=$1; R=$2; ROOT=$3
  # concurrency 4: com 2 cenas em paralelo e efeitos de ambiente, 6 abas estouravam a RAM (2026-11-22).
  # Se falhar, tenta de novo com 2 abas antes de desistir.
  (cd $ROOT/studio/remotion && npx remotion render VietnaScene $R/${s}_video.mp4 --props=$R/props/$s.json --concurrency=4 --gl=vulkan >$R/$s.log 2>&1) \
  || (cd $ROOT/studio/remotion && npx remotion render VietnaScene $R/${s}_video.mp4 --props=$R/props/$s.json --concurrency=2 --gl=vulkan >$R/$s.log 2>&1) \
  || { echo "$s FALHOU (ver $R/$s.log)"; return 1; }
  $ROOT/.venv/bin/python $ROOT/pipeline/assembly/vietna_mix_scene.py $R/voz/$s.wav $R/props/$s.json $R/${s}_mix.wav >>$R/$s.log 2>&1
  ffmpeg -y -loglevel error -i $R/${s}_video.mp4 -i $R/${s}_mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -shortest $R/$s.mp4
  echo "$s ok"
}
export -f one
S=$(date +%s)
printf '%s\n' $IDS | xargs -P 2 -I{} bash -c "one {} $R $ROOT" || true
cd $R && : > concat.txt && for s in $(cat ids.txt); do [ -f $s.mp4 ] && echo "file '$s.mp4'" >> concat.txt; done
ffmpeg -y -loglevel error -f concat -safe 0 -i concat.txt -c copy filme.mp4
FALTA=$(for s in $(cat ids.txt); do [ -f $s.mp4 ] || echo -n "$s "; done)
[ -n "$FALTA" ] && echo "ATENÇÃO: filme incompleto, faltam: $FALTA"
echo "filme.mp4 pronto em $(( $(date +%s)-S )) s"
