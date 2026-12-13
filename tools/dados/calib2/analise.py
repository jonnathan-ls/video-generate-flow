"""Análise da calibração 2: quais sinais separam acerto (≥3× o canal) de vídeo fraco (<1× o canal)."""
import json, itertools
S = json.load(open('data/calib2/sinais.json')); B = json.load(open('data/calib2/busca.json'))
import sys; sys.path.insert(0,'data/calib2'); from temas import T
R = []
for n, s in S.items():
    s['busca'] = B.get(T[int(n)][0]); s['y'] = s['cls'] == 'a'; R.append(s)
print('linhas', len(R), 'acertos', sum(r['y'] for r in R))
def auc(f):
    xs = [(f(r), r['y']) for r in R if f(r) is not None]
    p = [x for x, y in xs if y]; q = [x for x, y in xs if not y]
    return round(sum((a > b) + .5 * (a == b) for a in p for b in q) / (len(p) * len(q)), 3), len(xs)
F = {'br_assistem': lambda r: r['br_assistem'], 'br_videos': lambda r: r['br_videos'], 'br_views': lambda r: r['br_views'],
     'concorrencia': lambda r: r['concorrencia'], 'conc_forte': lambda r: r['concorrencia_forte'],
     'mundo_assistem': lambda r: r['mundo_assistem'], 'mundo_videos': lambda r: r['mundo_videos'],
     'engaj': lambda r: r['engaj'], 'busca': lambda r: r['busca'], 'subs_canal': lambda r: r['subs']}
for k, f in F.items(): print(f'{k:15s} AUC {auc(f)}')
def tab(nome, f, cortes):
    print('\n', nome)
    for lo, hi in zip(cortes, cortes[1:] + [10**12]):
        g = [r['y'] for r in R if f(r) is not None and lo <= f(r) < hi]
        if g: print(f'  {lo}–{hi if hi < 10**12 else "+"}: {sum(g)}/{len(g)} = {sum(g)/len(g):.0%}')
tab('br_assistem', F['br_assistem'], [0, 1, 2, 4, 8])
tab('mundo_assistem', F['mundo_assistem'], [0, 1, 3, 6, 10])
tab('busca', F['busca'], [0, 0.01, 0.05, 0.2, 1])
tab('concorrencia', F['concorrencia'], [0, 1, 3, 6, 10])
tab('engaj', F['engaj'], [0, 0.02, 0.03, 0.045, 0.06])
json.dump(R, open('data/calib2/tabela.json', 'w'), ensure_ascii=False, indent=0)
