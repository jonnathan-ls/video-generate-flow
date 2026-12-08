#!/bin/bash
# short.sh <ID> <fatia1> [fatia2 ...] [--so-som]
# Fecha um Short vertical feito de cenas do longo (lib/short.js; estratégia em knowledge/shorts.md).
# Cada fatia é uma pasta de cena (ex.: SH2a = parte vinda da B03, SH2b = parte vinda da B04) com `from`/`dur` no style.js.
# Passos: som e vídeo 1080×1920 de cada fatia → junta → voz inteira (media/.../shorts/<ID>/narration.wav) → mix com o ajuste
# de Short (fala sem respiro: rabo de efeito curto) → master −15 LUFS → render_check → blocos_pagina/<ID>.mp4 (página de produção).
set -e
ID=$1; shift
HERE=$(cd "$(dirname "$0")" && pwd); REPO=$(cd "$HERE/../../../../../.." && pwd)
M=$REPO/media/pt-br-historia/cemiterio; O=$M/blocos/$ID; PAGE=$M/blocos_pagina; PY=$REPO/.venv/bin/python
SO_SOM=0; PARTS=(); for a in "$@"; do [ "$a" = "--so-som" ] && SO_SOM=1 || PARTS+=("$a"); done
mkdir -p "$O"; T0=$(date +%s); cd "$HERE"
for P in "${PARTS[@]}"; do
  node render.mjs --cena "$P" --sfx | tail -n 1
  [ $SO_SOM = 1 ] || node render.mjs --cena "$P" --video --w 1080 --h 1920 | tail -n 1
done
# junta som (com deslocamento de cada fatia), eventos e voz
$PY - "$O" "$M/shorts/$ID" "${PARTS[@]}" <<'EOF'
import json, sys, shutil, numpy as np, soundfile as sf
from pathlib import Path
O, src, parts = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3:]
B = O.parent
off, ev, tracks = 0.0, [], {"sfx_bed.wav": [], "sfx_act.wav": []}
for p in parts:
    e = json.loads((B / p / "sfx.events.json").read_text())
    for x in e["events"]:
        ev.append({**x, "t": round(x["t"] + off, 2)})
    for t in tracks:
        a, sr = sf.read(B / p / t, always_2d=True)
        n = round(e["duration"] * sr)
        a = a[:n] if len(a) >= n else np.vstack([a, np.zeros((n - len(a), a.shape[1]))])
        tracks[t].append(a)
    off += e["duration"]
for t, xs in tracks.items():
    sf.write(O / t, np.vstack(xs), sr, subtype="FLOAT")
(O / "sfx.events.json").write_text(json.dumps({"duration": round(off, 3), "events": ev}, indent=1))
v, vsr = sf.read(src / "narration.wav")
v = v if v.ndim == 1 else v.mean(1)
import subprocess
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(src / "narration.wav"), "-af", f"aresample=48000,apad,atrim=0:{off}", str(O / "voz.wav")], check=True)
shutil.copy(src / "words.json", O / "words.json")
print(f"juntou {len(parts)} fatia(s): {off:.2f}s, {len(ev)} eventos")
EOF
if [ $SO_SOM = 0 ]; then
  L=$O/partes.txt; : > "$L"; for P in "${PARTS[@]}"; do echo "file '$M/blocos/$P/video.mp4'" >> "$L"; done
  ffmpeg -y -v error -f concat -safe 0 -i "$L" -c copy "$O/video.mp4"
fi
[ "${SINT:-0}" = 1 ] || $PY "$REPO/pipeline/audio/earshot_sfx.py" "$O/sfx_act.wav" "$O/sfx_bed.wav" "$O/sfx.events.json" | tail -n 1   # timbre Earshot
MIX_FAR=-11 MIX_WIN=0.6 MIX_NEAR=-4 MIX_BED=0.2 $PY "$REPO/pipeline/audio/mix_auto.py" "$O/voz.wav" "$O/sfx_bed.wav" "$O/sfx_act.wav" "$O/sfx.events.json" "$O/mix.wav" | tail -n 7
I=$(ffmpeg -hide_banner -i "$O/mix.wav" -af loudnorm=print_format=json -f null - 2>&1 | grep input_i | grep -oE "[-0-9.]+")
G=$(python3 -c "print(round(-15.0 - $I, 2))")
ffmpeg -y -v error -i "$O/mix.wav" -af "aresample=192000,volume=${G}dB,alimiter=limit=0.84:attack=1:release=50:level=false,aresample=48000" "$O/mix_short.wav"
ffmpeg -y -v error -i "$O/video.mp4" -i "$O/mix_short.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart "$O/$ID.mp4"
$PY "$REPO/pipeline/validate/render_check.py" "$O/$ID.mp4" | tail -n 7 || true
mkdir -p "$PAGE" && cp "$O/$ID.mp4" "$PAGE/$ID.mp4"
echo "$ID pronto em $(( $(date +%s) - T0 )) s -> $PAGE/$ID.mp4 (master ${G} dB)"
