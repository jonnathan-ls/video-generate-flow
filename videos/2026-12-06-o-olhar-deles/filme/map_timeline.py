#!/usr/bin/env python3
import json, subprocess
from pathlib import Path
from PIL import Image, ImageDraw

BASE = Path("videos/2026-12-06-o-olhar-deles/filme")
d = json.load(open(BASE / "voz" / "words.json"))
ws = d["words"] if isinstance(d, dict) else d

def fmt(t):
    h = int(t // 3600); m = int((t % 3600) // 60); s = int(t % 60); ms = int(round((t - int(t)) * 1000))
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"

cues, buf = [], []
for w in ws:
    buf.append(w)
    txt = " ".join(x["word"] for x in buf)
    if len(buf) >= 7 or len(txt) >= 42 or txt.endswith((".", "?", "!")):
        cues.append((buf[0]["start"], buf[-1]["end"], txt))
        buf = []
if buf:
    cues.append((buf[0]["start"], buf[-1]["end"], " ".join(x["word"] for x in buf)))

srt_lines = [f"{i}\n{fmt(s)} --> {fmt(e)}\n{txt}\n" for i, (s, e, txt) in enumerate(cues, 1)]
(BASE / "legenda.srt").write_text("\n".join(srt_lines), encoding="utf-8")
print(f"SRT OK: {len(cues)} legendas")

anchors = [
    ("C01", "Existe um"), ("C02", "Ele serve para"), ("C03", "O erro que quase"),
    ("C04", "Só que quatro"), ("C05", "Antes de ir para"), ("C06", "A segunda cena"),
    ("C07", "Na correria do"), ("C09", "Em 2019"), ("C10", "Na hora de comparar"),
    ("C11", "Quando esse músculo"), ("C12", "E não ficou só"), ("C13", "Ao longo de milhares"),
    ("C14", "Você vê isso"), ("C16", "Em 2003"), ("C17", "Na primeira rodada"),
    ("C18", "O erro que muita"), ("C19", "É outra cabeça"), ("C21", "Em 2015"),
    ("C22", "Tá, mas aí"), ("C23", "O resultado na sala"), ("C24", "E para provar"),
    ("C25", "Isso explica muito"), ("C27", "Por muito tempo"), ("C28", "Num estudo publicado"),
    ("C29", "Enquanto cada cheiro"), ("C30", "Entre todos os cinco"), ("C31", "Quando você junta"),
    ("C32", "Da próxima vez"), ("C33", "E o seu cachorro"),
]
wl = [w["word"].lower() for w in ws]
found = {}
cursor = 0
for cid, phrase in anchors:
    parts = phrase.lower().split()
    for i in range(cursor, len(ws) - len(parts) + 1):
        if all(wl[i+j].startswith(parts[j][:4]) for j in range(len(parts))):
            st = ws[i]["start"]
            found[cid] = round(st, 2)
            print(f"{cid}: {st:6.2f}s  ({phrase})")
            cursor = i + 1
            break
    else:
        print(f"{cid}: NOT FOUND ({phrase})")

print("=== PAUSAS >= 1.5s ===")
pauses = []
for i in range(len(ws) - 1):
    gap = ws[i+1]["start"] - ws[i]["end"]
    if gap >= 1.5:
        e0, s1 = ws[i]["end"], ws[i+1]["start"]
        w0, w1 = ws[i]["word"], ws[i+1]["word"]
        pauses.append([round(e0,2), round(s1,2), w0, w1])
        print(f"  {e0:6.2f}s -> {s1:6.2f}s ({gap:.2f}s)  {w0} -> {w1}")

(BASE / "timeline.json").write_text(json.dumps({"scenes": found, "pauses": pauses, "dur": round(ws[-1]["end"]+0.8, 2)}, indent=2))

cd = BASE / "clips"
clips = sorted(cd.glob("*.mp4"))
sheet = Image.new("RGB", (1280, 440), (245, 243, 239))
draw = ImageDraw.Draw(sheet)
for idx, c in enumerate(clips[:8]):
    tmp = f"/tmp/fc_{idx}.jpg"
    subprocess.run(["ffmpeg","-y","-loglevel","error","-ss","1.5","-i",str(c),"-frames:v","1","-vf","scale=320:180:force_original_aspect_ratio=increase,crop=320:180",tmp], check=True)
    im = Image.open(tmp)
    x, y = (idx % 4) * 320, (idx // 4) * 220
    sheet.paste(im, (x, y))
    draw.rectangle([x, y+180, x+320, y+215], fill=(28,28,30))
    draw.text((x+8, y+190), c.name, fill=(255,255,255))
sheet.save("/tmp/filme_clips_sheet.jpg", quality=90)
print("CLIPS_SHEET_OK")
