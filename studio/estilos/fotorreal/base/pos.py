#!/usr/bin/env python3
"""Pós do teste Blender: junta as 4 tomadas, põe textos (≤6 palavras), silhueta, grão leve, áudio e encoda com h264_nvenc.
Uso: python3 pos.py 16x9|9x16 <audio da narração+efeitos> <saida.mp4>"""
import subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ASP = sys.argv[1]
AQUI = Path(__file__).resolve().parent
REPO = AQUI.parents[3]
W, H = (1920, 1080) if ASP == '16x9' else (1080, 1920)
FONTE = str(AQUI / 'vendor/Inter-ExtraBold.ttf')  # OFL
AUDIO = Path(sys.argv[2])  # narração + efeitos já mixados
SAIDA = Path(sys.argv[3])
TMP = AQUI / f'pos_{ASP}'; TMP.mkdir(exist_ok=True)
FR = AQUI / f'frames_{ASP}'

# placas de texto: (início, fim, texto, com silhueta?)
PLACAS = [(0.35, 4.7, '29 DE ABRIL · SAIGON', False),
          (5.1, 8.6, '30 DE ABRIL', False),
          (9.0, 12.0, 'DUONG VAN MINH', True),
          (12.06, 12.75, '2 DIAS NO CARGO', False)]

def placa(i, txt, silh):
    """PNG transparente do tamanho do quadro: texto embaixo à esquerda, sombra macia; silhueta de busto opcional."""
    esc = W / 1920 if ASP == '16x9' else 1.0
    tam = int(60 * esc) if ASP == '16x9' else 70
    f = ImageFont.truetype(FONTE, tam)
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    x = int(W * 0.06); y = int(H * (0.82 if ASP == '16x9' else 0.72))
    if silh:  # busto genérico, sem rosto: cabeça + ombros, branco a 85%
        s = int(tam * 2.2); bx, by = x, y - s - int(tam * 0.5)
        d.ellipse([bx + s * 0.3, by, bx + s * 0.7, by + s * 0.45], fill=(255, 255, 255, 215))
        d.chord([bx, by + s * 0.48, bx + s, by + s * 1.4], 180, 360, fill=(255, 255, 255, 215))
    sombra = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ds = ImageDraw.Draw(sombra)
    ds.text((x + 2, y + 3), txt, font=f, fill=(0, 0, 0, 230), stroke_width=10, stroke_fill=(0, 0, 0, 110))
    if silh: ds.rectangle([x - 6, y - int(tam * 3.0), x + int(tam * 2.4), y - 4], fill=(0, 0, 0, 120))
    sombra = sombra.filter(ImageFilter.GaussianBlur(14))
    d.text((x, y), txt, font=f, fill=(255, 255, 255, 245))
    sombra.alpha_composite(im)
    p = TMP / f'placa{i}.png'; sombra.save(p); return p

entradas, filtros = [], []
n = 0
for s in (1, 2, 3, 4):
    entradas += ['-framerate', '30', '-start_number', '1', '-i', str(FR / f's{s}_{ASP}_%04d.png')]
    n += 1
filtros.append(''.join(f'[{k}:v]' for k in range(4)) + 'concat=n=4:v=1:a=0,format=rgba[base]')
ult = 'base'
for i, (t0, t1, txt, silh) in enumerate(PLACAS):
    p = placa(i, txt, silh)
    entradas += ['-loop', '1', '-framerate', '30', '-t', '15', '-i', str(p)]
    k = 4 + i
    fd = min(0.25, (t1 - t0) / 3)
    filtros.append(f'[{k}:v]format=rgba,fade=t=in:st={t0}:d={fd}:alpha=1,fade=t=out:st={t1 - fd}:d={fd}:alpha=1[p{i}]')
    filtros.append(f'[{ult}][p{i}]overlay=0:0:enable=\'between(t,{t0},{t1})\'[v{i}]')
    ult = f'v{i}'
# grão leve variando no tempo e vinheta suave (o usuário não quer vinheta pesada)
filtros.append(f'[{ult}]noise=alls=7:allf=t,vignette=angle=PI/7,fade=t=out:st=14.6:d=0.4,format=yuv420p[vout]')
entradas += ['-i', str(AUDIO)]
cmd = ['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', *entradas,
       '-filter_complex', ';'.join(filtros), '-map', '[vout]', '-map', '8:a',
       '-c:v', 'h264_nvenc', '-preset', 'p6', '-rc', 'vbr', '-cq', '19', '-b:v', '16M',
       '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', '-t', '15', '-r', '30', str(SAIDA)]
subprocess.run(cmd, check=True)
print(SAIDA)
