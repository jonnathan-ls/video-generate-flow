#!/usr/bin/env python3
"""Legenda do filme inteiro a partir do words.json de cada parte.

Uso: filme_legenda.py <filme.txt> <saida_sem_ext> [ID=words.json ...] [--evitar=<filme_sem_legenda.mp4>]
  - Lê a ordem das partes no filme.txt (concat do ffmpeg); a duração vem do ffprobe de cada mp4.
  - Palavras de cada parte: <blocos>/<ID>/words.json (padrão: ../blocos relativo ao filme.txt) ou --words.
  - Gera <saida>.ass (legenda queimada, estilo aprovado em 2026-11-23) e <saida>.pt-BR.srt (arquivo do upload).

Estilo aprovado: Anton 96, CAIXA ALTA, frase inteira na tela, palavra falada em dourado, as outras creme,
contorno preto suave (4 px, alfa 40, blur 2), sem sombra, sem mudar tamanho. Linha centrada em y=860 de 1080,
acima da faixa de baixo (deixa espaço para a legenda automática do YouTube).
"""
import json, os, subprocess, sys

FG, HI = '#f6f1e6', '#f5c542'
OUT_C, OUT_W, OUT_A, BLUR = '#000000', 4, '40', 2
MAXW, MAXC, PAUSA = 7, 34, 0.35


def bgr(h):
    h = h.lstrip('#'); return f"&H{h[4:6]}{h[2:4]}{h[0:2]}&"


def dur(p):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]))


def load_words(p):
    d = json.load(open(p))
    return d['words'] if isinstance(d, dict) else d


def chunks(W, maxw, maxc):
    ch, cur = [], []
    for i, w in enumerate(W):
        cur.append(w); nxt = W[i + 1] if i + 1 < len(W) else None
        n = len(' '.join(x['word'] for x in cur + ([nxt] if nxt else [])))
        if (len(cur) >= maxw or w['word'][-1] in '.;:?!' or (w['word'][-1] == ',' and len(cur) >= 3)
                or not nxt or nxt['start'] - w['end'] > PAUSA or n > maxc):
            ch.append(cur); cur = []
    return ch


def band_density(video, y0, cache):
    """Densidade de bordas (texto/placa) por coluna, 4 quadros/s, na faixa y0..y0+200 do vídeo 1920x1080."""
    import numpy as np
    if os.path.exists(cache):
        return np.load(cache)
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', video, '-vf',
                                   f'fps=4,crop=1400:200:260:{y0},scale=700:100,format=gray', '-f', 'rawvideo', '-'])
    a = np.frombuffer(raw, np.uint8).reshape(-1, 100, 700).astype(np.int16)
    e = ((np.abs(np.diff(a, axis=2))[:, :-1, :] + np.abs(np.diff(a, axis=1))[:, :, :-1]) > 70).mean(1)
    np.save(cache, e); return e


def busy(e, c, ypx=None):
    """Maior densidade de bordas na caixa onde a frase vai ficar, durante a frase."""
    import numpy as np
    w = min(1400, 46 * len(' '.join(x['word'] for x in c)) + 80)
    x0, x1 = int((960 - w / 2 - 260) / 2), int((960 + w / 2 - 260) / 2)
    i0, i1 = int(c[0]['start'] * 4), int(c[-1]['end'] * 4) + 2
    seg = e[i0:i1, max(0, x0):min(699, x1)]
    return float(np.median(seg.mean(1))) if seg.size else 0.0  # mediana: ignora flash e multidão de passagem


def ts_ass(x):
    return f"{int(x // 3600)}:{int(x % 3600 // 60):02d}:{x % 60:05.2f}"


def ts_srt(x):
    ms = int(round(x * 1000)); return f"{ms // 3600000:02d}:{ms % 3600000 // 60000:02d}:{ms % 60000 // 1000:02d},{ms % 1000:03d}"


def main():
    a = sys.argv[1:]
    lst, out = a[0], a[1]
    extra = dict(x.split('=', 1) for x in a[2:] if '=' in x and not x.startswith('--'))
    evitar = next((x.split('=', 1)[1] for x in a[2:] if x.startswith('--evitar=')), None)
    base = os.path.dirname(os.path.abspath(lst)); blocos = os.path.join(base, '..', 'blocos')
    parts = [l.split("'")[1] for l in open(lst) if l.startswith('file')]
    W, t = [], 0.0
    for f in parts:
        pid = os.path.splitext(os.path.basename(f))[0]; d = dur(os.path.join(base, f))
        wp = extra.get(pid) or os.path.join(blocos, pid, 'words.json')
        if os.path.exists(wp):
            ws = [w for w in load_words(wp) if w['start'] < d - 0.05]
            for w in ws:
                W.append({'word': w['word'], 'start': t + w['start'], 'end': t + min(w['end'], d), 'part': pid})
            print(f"{pid}: {len(ws)} palavras, início {t:.2f}s")
        else:
            print(f"{pid}: sem palavras (vinheta/música), início {t:.2f}s")
        t += d
    # chunk por parte (não atravessa a troca de bloco)
    ch = []
    for pid in dict.fromkeys(w['part'] for w in W):
        ch += chunks([w for w in W if w['part'] == pid], MAXW, MAXC)
    L = ["[Script Info]", "ScriptType: v4.00+", "PlayResX: 1920", "PlayResY: 1080", "WrapStyle: 2", "", "[V4+ Styles]",
         "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
         f"Style: D,Anton,96,&H00FFFFFF,&H00FFFFFF,&H{OUT_A}{bgr(OUT_C)[2:-1]},&HFF000000,0,0,0,0,100,100,2,0,1,{OUT_W},0,5,0,0,0,1",
         "", "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"]
    over = 0; prev_end = 0; up = []
    if evitar:  # placa ou texto na faixa de baixo -> a frase sobe para o topo (se o topo estiver livre)
        eb = band_density(evitar, 760, out + '.band_baixo.npy'); et = band_density(evitar, 90, out + '.band_topo.npy')
    for ci, c in enumerate(ch):
        nxt0 = ch[ci + 1][0]['start'] if ci + 1 < len(ch) else 1e9
        end = min(c[-1]['end'] + 0.35, nxt0 - 0.04)
        if c[0]['start'] < prev_end: over += 1
        prev_end = end
        y = 860
        if evitar and busy(eb, c) > 0.02 and busy(et, c) < busy(eb, c) / 2:
            y = 190; up.append(f"{c[0]['start']:.1f}s")
        for j, w in enumerate(c):
            s = w['start']; e = c[j + 1]['start'] if j + 1 < len(c) else end
            txt = ' '.join("{\\c" + bgr(HI if k == j else FG) + "}" + x['word'].upper() for k, x in enumerate(c))
            L.append(f"Dialogue: 0,{ts_ass(s)},{ts_ass(e)},D,,0,0,0,,{{\\an5\\pos(960,{y})\\blur{BLUR}}}{txt}")
    open(out + '.ass', 'w').write('\n'.join(L) + '\n')
    # .srt: blocos maiores (até 2 linhas de 42), por parte
    S = []
    for pid in dict.fromkeys(w['part'] for w in W):
        S += chunks([w for w in W if w['part'] == pid], 14, 80)
    srt = []
    for i, c in enumerate(S):
        nxt0 = S[i + 1][0]['start'] if i + 1 < len(S) else 1e9
        s, e = c[0]['start'], min(c[-1]['end'] + 0.2, nxt0 - 0.04)
        words = [x['word'] for x in c]; txt = ' '.join(words)
        if len(txt) > 42:  # quebra em 2 linhas perto do meio
            best = min(range(1, len(words)), key=lambda k: abs(len(' '.join(words[:k])) - len(txt) / 2))
            txt = ' '.join(words[:best]) + '\n' + ' '.join(words[best:])
        srt.append(f"{i + 1}\n{ts_srt(s)} --> {ts_srt(e)}\n{txt}\n")
    open(out + '.pt-BR.srt', 'w', encoding='utf-8').write('\n'.join(srt))
    if evitar: print(f"frases no topo (placa embaixo): {len(up)}: {' '.join(up)}")
    print(f"total {t:.2f}s · {len(ch)} frases na tela · {len(S)} blocos .srt · sobreposições: {over}")


if __name__ == '__main__':
    main()
