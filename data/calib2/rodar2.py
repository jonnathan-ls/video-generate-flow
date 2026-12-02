"""Igual a rodar.py, mas guarda a lista completa de vídeos PT de cada tema (data e múltiplo) para testar janelas curtas."""
import json, sys
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, 'pipeline/research'); sys.path.insert(0, 'data/calib2')
import sinais, ytapi
from temas import T
A = json.load(open('data/calib2/amostra.json')); out = {}
def um(x):
    t = T.get(x['n'])
    if not t: return
    try:
        r = sinais.medir(t[0], t[1], t[2], t[3], ate=x['date'], excluir={x['id']}, n_lista=999)
        out[str(x['n'])] = {'ate': r['ate'], 'cls': x['cls'], 'videos_br': r['videos_br'], 'videos_mundo': r['videos_mundo']}
    except Exception as e:
        print('ERRO', x['n'], e, flush=True)
with ThreadPoolExecutor(4) as ex: list(ex.map(um, A))
json.dump(out, open('data/calib2/listas.json', 'w'), ensure_ascii=False)
print('FIM', len(out), 'API', ytapi.UNITS)
