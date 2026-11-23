#!/usr/bin/env python3
"""sheet.py <pasta_de_quadros> <saida.jpg> [colunas] [largura_de_cada]: folha de contato com o tempo em cada quadro."""
import sys, glob, os
from PIL import Image, ImageDraw
d, out = sys.argv[1], sys.argv[2]; cols = int(sys.argv[3]) if len(sys.argv) > 3 else 3; w = int(sys.argv[4]) if len(sys.argv) > 4 else 640
fs = sorted(glob.glob(os.path.join(d, 't*.jpg')), key=lambda p: float(os.path.basename(p)[1:-4]))
ims = []
for f in fs:
    im = Image.open(f).convert('RGB'); im = im.resize((w, int(im.height * w / im.width))); ImageDraw.Draw(im).text((8, 6), os.path.basename(f)[1:-4] + 's', fill=(255, 255, 0)); ims.append(im)
rows = (len(ims) + cols - 1) // cols; h = ims[0].height
S = Image.new('RGB', (cols * w, rows * h))
for i, im in enumerate(ims): S.paste(im, ((i % cols) * w, (i // cols) * h))
S.save(out, quality=82)
