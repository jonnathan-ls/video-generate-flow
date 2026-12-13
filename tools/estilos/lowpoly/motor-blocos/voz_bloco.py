#!/usr/bin/env python3
"""Corta a voz de um bloco do voz12b (48 kHz estéreo, mesmo nível dos blocos B01/B02) e insere os respiros.
Uso: tools/ambientes/principal/bin/python cenas/_motor/voz_bloco.py B03 191.6 250.6 --at "ataque#3:3:nota"
Saída: media/pt-br-historia/vietna/blocos/<ID>/voz.wav + words.json + respiros.json (src/ guarda o corte sem respiro)."""
import json, subprocess, sys
from pathlib import Path
REPO = Path(__file__).resolve().parents[6]
ID, a, b = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]); rest = sys.argv[4:]
V = REPO / 'media/pt-br-historia/vietna/voz12b'; O = REPO / 'media/pt-br-historia/vietna/blocos' / ID; S = O / 'src'; S.mkdir(parents=True, exist_ok=True)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', str(a), '-to', str(b), '-i', str(V / 'narration.wav'), '-af', 'aresample=48000,volume=-3.8dB,alimiter=limit=0.25:level=disabled:attack=2:release=60,pan=stereo|c0=c0|c1=c0', '-c:a', 'pcm_s24le', str(S / 'voz_lim.wav')], check=True)
W = json.load(open(V / 'words.json'))['words']
ws = [dict(w, start=round(w['start'] - a, 3), end=round(w['end'] - a, 3)) for w in W if a <= w['start'] < b]
for i, w in enumerate(ws): w['i'] = i
json.dump({'words': ws}, open(S / 'words.json', 'w'), ensure_ascii=False, indent=0)
if rest:
    subprocess.run([str(REPO / 'tools/ambientes/principal/bin/python'), str(REPO / 'tools/audio/respiro.py'), str(S / 'voz_lim.wav'), str(S / 'words.json'), str(O)] + rest, check=True)
else:
    import shutil; shutil.copy(S / 'voz_lim.wav', O / 'voz.wav'); shutil.copy(S / 'words.json', O / 'words.json')
print(ID, 'ok', round(b - a, 1), 's +', rest)
