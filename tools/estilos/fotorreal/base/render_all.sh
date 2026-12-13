#!/usr/bin/env bash
# Render das 4 tomadas, 16:9 e depois 9:16, retomável (pula quadros prontos).
cd "$(dirname "$0")"; B=~/apps/blender-4.5.17-linux-x64/blender
for asp in 16x9 9x16; do
  for s in 1 2 3 4; do
    t0=$(date +%s)
    $B -b -P cena.py -- --shot $s --aspect $asp --spp 48 --out frames_$asp > log_render_${asp}_s$s.txt 2>&1
    echo "$asp s$s $(( $(date +%s) - t0 ))s" >> tempos_render.txt
  done
done
echo FIM >> tempos_render.txt
