#!/usr/bin/env python3
"""Corta a voz de um bloco da narração do cemitério (24 kHz mono -> 48 kHz estéreo, mesmo tratamento do Vietnã).
NÃO insere respiros: eles já estão no áudio. Grava respiros.json (respiros do manifest dentro do bloco, em tempo do bloco)
só para montar o RESP da cena (d=0: a cena desacelera, o tempo não muda).
Uso: python3 cenas/_motor/voz_bloco.py B01 0 40.65
Saída: media/pt-br-historia/cemiterio/blocos/<ID>/voz.wav + words.json + respiros.json"""
import json, shutil, subprocess, sys
from pathlib import Path
REPO = Path(__file__).resolve().parents[6]
ID, a, b = sys.argv[1], float(sys.argv[2]), float(sys.argv[3])
V = REPO / 'media/pt-br-historia/cemiterio/voz'; O = REPO / 'media/pt-br-historia/cemiterio/blocos' / ID; S = O / 'src'; S.mkdir(parents=True, exist_ok=True)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', str(a), '-to', str(b), '-i', str(V / 'narration.wav'), '-af',
                'aresample=48000,volume=-3.8dB,alimiter=limit=0.25:level=disabled:attack=2:release=60,pan=stereo|c0=c0|c1=c0',
                '-ar', '48000', '-c:a', 'pcm_s24le', str(S / 'voz_lim.wav')], check=True)
W = json.load(open(V / 'words.json'))['words']
M = json.load(open(V / 'manifest.json'))
# Palavra -> parágrafo pelo índice (words.json tem exatamente os tokens do texto, na ordem).
# O parágrafo do manifest tem o tempo exato da síntese; se o alinhamento escorregou nele (palavra fora do trecho
# falado, primeira palavra > 0,5 s do início, ou 2+ palavras com < 60 ms), refaz o tempo daquele parágrafo
# distribuindo as palavras pelo trecho falado (proporcional às letras) e avisa.
ws = []; k0 = 0
for p in M['paragraphs']:
    toks = p['text'].split(); mine = W[k0:k0 + len(toks)]; k0 += len(toks)
    e = min([r['start'] for r in M.get('respiros', []) if p['start'] <= r['start'] < p['end']] + [p['end']])
    if p['end'] <= a or p['start'] >= b: continue
    bad = (any(not (p['start'] - 0.3 <= w['start'] <= e + 0.3) for w in mine) or abs(mine[0]['start'] - p['start']) > 0.5
           or sum(w['end'] - w['start'] < 0.06 for w in mine) >= 2)
    if bad:
        tot = sum(len(t) + 1 for t in toks); t0 = p['start'] + 0.05; span = e - p['start'] - 0.1; acc = 0; mine = []
        for t in toks:
            s0 = t0 + span * acc / tot; acc += len(t) + 1; mine.append({'word': t, 'start': round(s0, 3), 'end': round(t0 + span * acc / tot, 3)})
        print('AVISO: alinhamento refeito por proporção no parágrafo', p['index'], repr(p['text'][:40]))
    ws += [dict(w, start=round(w['start'] - a, 3), end=round(min(w['end'], b) - a, 3)) for w in mine if a <= w['start'] < b - 0.3]
for i, w in enumerate(ws): w['i'] = i
json.dump({'words': ws}, open(S / 'words.json', 'w'), ensure_ascii=False, indent=0)
rs = [{'start': round(r['start'] - a, 3), 'end': round(min(r['end'], b) - a, 3), 'note': r.get('note', '')}
      for r in M.get('respiros', []) if a <= r['start'] < b]
json.dump(rs, open(O / 'respiros.json', 'w'), ensure_ascii=False, indent=1)
shutil.copy(S / 'voz_lim.wav', O / 'voz.wav'); shutil.copy(S / 'words.json', O / 'words.json')
print(ID, 'ok', round(b - a, 2), 's ·', len(ws), 'palavras ·', len(rs), 'respiros', [(r['start'], r['end']) for r in rs])
