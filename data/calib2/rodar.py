"""Calibração 2 (2026-11-24): mede os sinais de cada vídeo da amostra só com o que existia ANTES da publicação dele."""
import json, sys, traceback
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, 'pipeline/research'); sys.path.insert(0, 'data/calib2')
import sinais, ytapi
from temas import T
A = json.load(open('data/calib2/amostra.json'))
out = {}
try: out = json.load(open('data/calib2/sinais.json'))
except Exception: pass
def um(x):
    t = T.get(x['n'])
    if not t or str(x['n']) in out: return
    try:
        r = sinais.medir(t[0], t[1], t[2], t[3], ate=x['date'], excluir={x['id']})
        out[str(x['n'])] = {**{k: v for k, v in r.items() if not k.startswith('videos')}, 'id': x['id'], 'mult_video': x['mult'], 'cls': x['cls'], 'canal': x['channel'], 'subs': x['subs']}
        print(x['n'], t[0], r['br_assistem'], r['mundo_assistem'], r['concorrencia'], flush=True)
    except Exception as e:
        print('ERRO', x['n'], e, flush=True)
with ThreadPoolExecutor(4) as ex: list(ex.map(um, A))
json.dump(out, open('data/calib2/sinais.json', 'w'), ensure_ascii=False, indent=0)
print('FIM', len(out), 'API', ytapi.UNITS)
