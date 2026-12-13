"""Busca no YouTube Brasil (Google Trends, 5 anos) para cada termo da calibração 2, relativa a 'guerra fria'."""
import json, sys, time
sys.path.insert(0, 'pipeline/research'); sys.path.insert(0, 'data/calib2')
import busca_br
from temas import T
termos = sorted({t[0] for t in T.values() if t})
out = {}
try: out = json.load(open('data/calib2/busca.json'))
except Exception: pass
falta = [t for t in termos if t not in out]
for i in range(0, len(falta), 4):
    b = falta[i:i+4]
    for k in range(6):
        try:
            out.update(busca_br.medir(b, janela="today 5-y")); print(b, flush=True); break
        except Exception as e:
            print('429?', e, flush=True); time.sleep(40 * (k + 1))
    json.dump(out, open('data/calib2/busca.json', 'w'), ensure_ascii=False, indent=0)
    time.sleep(8)
print('FIM', len(out), 'de', len(termos))
