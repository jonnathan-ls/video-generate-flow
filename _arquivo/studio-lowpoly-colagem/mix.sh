#!/bin/bash
# mix.sh <voz.wav> <sfx.wav> <saida.wav> [ganho_sfx] [limiar] [razão]
# Voz + som da cena com ducking forte (o som cede à voz), normalização LINEAR em duas passadas (-14 LUFS, pico <= -1,5 dBTP).
# O loudnorm dinâmico distorcia a voz e derrubava o F7; o linear só aplica ganho fixo.
set -e
VOZ=$1; SFX=$2; OUT=$3; G=${4:-0.15}; THR=${5:-0.004}; RAT=${6:-20}; LUFS=${7:--15.6}; TPK=${8:--1.2}
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
ffmpeg -y -loglevel error -i "$VOZ" -i "$SFX" -filter_complex "[0:a]asplit[v1][v2];[1:a]volume=${G}[s];[s][v2]sidechaincompress=threshold=${THR}:ratio=${RAT}:attack=5:release=150:makeup=1[d];[v1][d]amix=inputs=2:normalize=0:duration=first" -ar 48000 "$TMP/pre.wav"
M=$(ffmpeg -hide_banner -i "$TMP/pre.wav" -af loudnorm=I=${LUFS}:TP=${TPK}:LRA=7:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
AF=$(python3 -c "
import json,sys;d=json.loads(sys.stdin.read())
print(f\"loudnorm=I=${LUFS}:TP=${TPK}:LRA=7:measured_I={d['input_i']}:measured_TP={d['input_tp']}:measured_LRA={d['input_lra']}:measured_thresh={d['input_thresh']}:offset={d['target_offset']}:linear=true\")" <<< "$M")
ffmpeg -y -loglevel error -i "$TMP/pre.wav" -af "$AF" -ar 48000 "$OUT"
