#!/usr/bin/env python3
"""Folhas de revisão "imagem × frase": o quadro do meio de cada tomada com a fala daquele trecho embaixo.
Uma folha de 6x5 tomadas cobre ~2,5 min de vídeo; o diretor de arte confere o vídeo inteiro em 4 a 5 imagens.
Uso: python3 pipeline/validate/beat_sheet.py <out_dir_do_compile> <pasta_saida>"""
import json, pathlib, subprocess, sys, tempfile, textwrap
from PIL import Image, ImageDraw, ImageFont

out, dst = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]); dst.mkdir(parents=True, exist_ok=True)
try:
    font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 13)
except OSError:
    font = ImageFont.load_default()
W, H, TXT, COLS, ROWS = 320, 180, 54, 6, 5
tiles, tmp = [], pathlib.Path(tempfile.mkdtemp())
for pid in (out / "ids.txt").read_text().split():
    props = json.loads((out / "props" / f"{pid}.json").read_text())
    for k, sh in enumerate(props["spec"]["shots"]):
        a, b = sh["start_s"], sh["end_s"]
        fala = " ".join(w["word"] for w in props["words"] if a - 0.2 <= w["start"] < b) or "(sem fala)"
        img = tmp / f"{pid}_{k}.jpg"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{(a + b) / 2:.2f}", "-i", str(out / f"{pid}.mp4"),
                        "-frames:v", "1", "-vf", f"scale={W}:{H}", str(img)], check=True)
        tiles.append((f"{pid}#{k}", fala, img))
per = COLS * ROWS
for s in range(0, len(tiles), per):
    sheet = Image.new("RGB", (COLS * W, ROWS * (H + TXT)), (20, 20, 20)); d = ImageDraw.Draw(sheet)
    for i, (tag, fala, img) in enumerate(tiles[s:s + per]):
        x, y = (i % COLS) * W, (i // COLS) * (H + TXT)
        sheet.paste(Image.open(img), (x, y))
        d.text((x + 4, y + 2), tag, fill=(255, 230, 0), font=font)
        for j, line in enumerate(textwrap.wrap(fala, 44)[:3]):
            d.text((x + 4, y + H + 2 + j * 16), line, fill=(235, 235, 235), font=font)
    sheet.save(dst / f"revisao_{s // per + 1}.jpg", quality=82)
print(len(tiles), "tomadas em", (len(tiles) + per - 1) // per, "folhas ->", dst)
