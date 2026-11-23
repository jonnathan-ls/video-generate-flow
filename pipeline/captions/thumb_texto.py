#!/usr/bin/env python3
"""Põe o título da thumbnail sobre a imagem (Anton, terço esquerdo, contorno preto suave como a legenda aprovada).
Uso: thumb_texto.py <imagem> <saida.jpg> "LINHA 1" "LINHA 2" [--cor2=#f5c542] [--lado=esq|dir]
Saída 1280x720 JPG (< 2 MB, limite do YouTube)."""
import sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont

FONT = 'media/pt-br-historia/vietna/render_v2/fonts/anton.ttf'
a = [x for x in sys.argv[1:] if not x.startswith('--')]
opt = dict(x[2:].split('=', 1) for x in sys.argv[1:] if x.startswith('--'))
img, out, linhas = a[0], a[1], a[2:]
cores = ['#f6f1e6', opt.get('cor2', '#f5c542')] + ['#f6f1e6'] * 5
im = Image.open(img).convert('RGB')
W, H = 1280, 720
s = max(W / im.width, H / im.height); im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
im = im.crop(((im.width - W) // 2, (im.height - H) // 2, (im.width - W) // 2 + W, (im.height - H) // 2 + H))
# escurece levemente o lado do texto para leitura em 160x90
dir_ = opt.get('lado', 'esq') == 'dir'
g = Image.linear_gradient('L').rotate(90 if not dir_ else -90).resize((W, H))
g = g.point(lambda v: int(max(0, (v - 110)) * 0.55))
im = Image.composite(Image.new('RGB', (W, H), (10, 8, 6)), im, g)
txt = Image.new('RGBA', (W, H)); d = ImageDraw.Draw(txt)
size = 190; f = ImageFont.truetype(FONT, size)
while max(d.textlength(l, font=f) for l in linhas) > W * float(opt.get('larg', 0.46)): size -= 6; f = ImageFont.truetype(FONT, size)
lh = int(size * 1.02); y0 = (H - lh * len(linhas)) // 2
x0 = 60 if not dir_ else W - 60 - int(max(d.textlength(l, font=f) for l in linhas))
sh = Image.new('RGBA', (W, H)); ds = ImageDraw.Draw(sh)
for i, l in enumerate(linhas):
    ds.text((x0, y0 + i * lh), l, font=f, fill=(0, 0, 0, 255), stroke_width=10, stroke_fill=(0, 0, 0, 255))
sh = sh.filter(ImageFilter.GaussianBlur(4))
for i, l in enumerate(linhas):
    d.text((x0, y0 + i * lh), l, font=f, fill=cores[i], stroke_width=5, stroke_fill='#000000')
im = Image.alpha_composite(Image.alpha_composite(im.convert('RGBA'), sh), txt).convert('RGB')
im.save(out, quality=92); print(out, size)
