#!/usr/bin/env python3
"""Compila uma lista curta de tomadas (beats.txt) em props de cena do Remotion (VietnaScene, kind 'shots').

Por que existe (2026-11-22): montar cada cena à mão, com revisão por cena, levava dias. Aqui a direção de arte
escreve uma linha por tomada, e o compilador acha o tempo de cada tomada na fala, aplica câmera contínua
(pan/zoom forte + transição deslizando) e gera as props de todas as cenas de uma vez.

Formato de beats.txt (um bloco por parágrafo do roteiro, na mesma ordem):
  # P01
  cue | fundo | câmera | atores | efeitos | texto
  - cue: primeiras palavras da fala onde a tomada começa (a 1ª tomada do bloco começa em 0)
  - fundo: nome do arquivo em public/<pasta>/ sem extensão (.jpg ou .png)
  - câmera: R L (viaja à direita/esquerda), I (aproxima), O (afasta), U D (sobe/desce); pode juntar: RI
  - atores: nome:x0,y0>x1,y1@altura[~flip][~wake][~rotor] separados por ';'  (x,y em % da tela, y = base)
  - efeitos: expl:x,y@palavra ; flash:x,y@palavra ; fire:x,y ; smoke:x,y ; tracers:x,y ; dark@palavra
  - ambiente por fundo (vale em toda tomada com aquele fundo): "@ fundo | water:y; rain; rain+; birds:y; glow:x,y[,r]; fog:y; embers:x,y"
    (os mesmos itens também podem ir na coluna de efeitos de uma tomada)
  - capítulo: "# P04 = 1|A guerra francesa" põe um cartão de 2,6 s antes da fala do bloco
  - cada tomada precisa de --min-live (padrão 3) elementos que se movem: atores + ambiente + efeitos
  - texto: date:TOPO|GRANDE  ou  stat:GRANDE|rótulo  ou  name:NOME|sub   (aparece na cue, ou @palavra no fim)
Uso: python3 pipeline/assembly/film_compile.py beats.txt voz_dir out_dir --pub vietna
"""
from __future__ import annotations

import argparse
import json
import re
import subprocess
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
PUBLIC = ROOT / "studio/remotion/public"
LENIENT, MISSING = False, set()

SFX = [  # (trecho do nome, som do mixer, motivo)
    (("f105", "b52", "c123", "c47", "plane"), "plane", "motor do avião que cruza a tela"),
    (("huey", "h21", "ch53", "heli"), "rotor", "pás do helicóptero que cruza a tela"),
    (("destroyer", "ship", "cargueiro", "steamer", "sampan", "lcvp"), "engine", "motor do barco em movimento"),
    (("t54", "jeep", "jipe", "truck", "sedan", "limo"), "jeep", "motor do veículo em movimento"),
    (("crowd", "protest", "multidao", "civis"), "crowd", "multidão em movimento"),
    (("pasta", "cedula", "doc", "selo"), "paper", "papel deslizando na mesa"),
    (("marines", "column", "col", "soldados", "soldiers"), "steps", "tropa em movimento"),
]


def norm(w: str) -> str:
    w = unicodedata.normalize("NFD", w.lower())
    return re.sub(r"[^a-z0-9]", "", "".join(c for c in w if unicodedata.category(c) != "Mn"))


def find(words: list[dict], cue: str, after: float) -> float:
    toks = [norm(t) for t in cue.split() if norm(t)]
    for i, w in enumerate(words):
        if w["start"] < after - 0.01:
            continue
        if all(i + k < len(words) and norm(words[i + k]["word"]) == t for k, t in enumerate(toks)):
            return w["start"]
    raise SystemExit(f"cue não encontrada depois de {after:.1f}s: «{cue}»")


def cam(code: str, d: float, k: int) -> dict:
    s = 70 + 22 * d  # quanto mais longa a tomada, mais a câmera anda (px)
    pan, z0, z1, whip = [0, 0], 1.10, 1.22, 1
    if "R" in code: pan[0], whip = -s, 1
    if "L" in code: pan[0], whip = s, -1
    if "U" in code: pan[1] = s * 0.6
    if "D" in code: pan[1] = -s * 0.6
    if "I" in code: z0, z1 = 1.04, 1.30
    if "O" in code: z0, z1 = 1.30, 1.06
    if not code.strip(): pan[0], whip = (-s, 1) if k % 2 == 0 else (s, -1)
    return {"pan": pan, "z0": z0, "z1": z1, "whip": whip}


def sfx_of(name: str) -> tuple[str, str]:
    for keys, kind, why in SFX:
        if any(x in name for x in keys):
            return kind, why
    return "none", "sem som próprio"


def actor(spec: str, pub: str, t0: float, t1: float) -> dict:
    m = re.match(r"\s*([\w\-]+):(-?[\d.]+),(-?[\d.]+)>(-?[\d.]+),(-?[\d.]+)@([\d.]+)(.*)", spec)
    if not m:
        raise SystemExit(f"ator inválido: {spec}")
    n, x0, y0, x1, y1, h, opts = m.groups()
    src = f"{pub}/{n}.png"
    if not (PUBLIC / src).exists():
        if LENIENT:
            MISSING.add(src); return None
        raise SystemExit(f"falta o recorte {src}")
    from PIL import Image
    w, hh = Image.open(PUBLIC / src).size
    kind, why = sfx_of(n)
    a = {"src": src, "ar": round(w / hh, 3), "from": [float(x0), float(y0)], "to": [float(x1), float(y1)], "h": float(h),
         "t0_s": round(t0 + 0.1, 2), "t1_s": round(t1, 2), "ease": "linear", "sfx": kind, "note": why, "depth": 1.4}
    if "~flip" in opts: a["flip"] = True
    if "~wake" in opts: a["wake"] = True
    if "~rotor" in opts: a["rotor"] = [50, 8, 95]
    # recortes sempre vivos (balanço contínuo, mesmo parados)
    sway = {"plane": (4, 1.0, 50), "rotor": (5, 2.0, 36), "engine": (3, 1.5, 70), "jeep": (1.5, 0.4, 7),
            "crowd": (2, 0.5, 18), "steps": (2, 0.5, 18), "paper": (1, 0.6, 60)}.get(kind, (1.5, 0.6, 55))
    a["bob"], a["rock"], a["period"] = sway
    if kind == "plane": a["depth"] = 1.8
    return a


AMB_ONE = ("water", "rain", "birds", "glow", "fog", "embers")


def amb(spec: str) -> dict | None:
    m = re.match(r"(water|rain\+?|birds|glow|fog|embers)(?::([-\d.,]+))?$", spec.strip())
    if not m:
        return None
    k, nums = m.groups(); v = [float(x) for x in nums.split(",")] if nums else []
    if k == "water": return {"kind": "water", "y": v[0] if v else 65}
    if k.startswith("rain"): return {"kind": "rain", "heavy": k.endswith("+")}
    if k == "birds": return {"kind": "birds", "y": v[0] if v else 22}
    if k == "glow": return {"kind": "glow", "x": v[0], "y": v[1], **({"r": v[2]} if len(v) > 2 else {})}
    if k == "fog": return {"kind": "fog", "y": v[0] if v else 55}
    if k == "embers": return {"kind": "embers", "x": v[0], "y": v[1]}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("beats"); ap.add_argument("voz"); ap.add_argument("out")
    ap.add_argument("--pub", default="vietna")
    ap.add_argument("--lenient", action="store_true", help="troca mídia ausente por provisória e lista no fim")
    ap.add_argument("--tail", type=float, default=1.2, help="respiro depois de cada bloco (s)")
    ap.add_argument("--min-live", type=int, default=3, help="mínimo de elementos que se movem por tomada")
    a = ap.parse_args()
    global LENIENT; LENIENT = a.lenient
    voz, out, pub = Path(a.voz), Path(a.out), a.pub
    manifest = json.loads((voz / "manifest.json").read_text(encoding="utf-8"))
    words = json.loads((voz / "words.json").read_text(encoding="utf-8"))["words"]
    src = Path(a.beats).read_text(encoding="utf-8")
    # ambiente por fundo: "@ fundo | water:62; glow:40,50"
    AMBT = {m.group(1): [y for y in (amb(x) for x in m.group(2).split(";")) if y] for m in re.finditer(r"^@\s*(\S+)\s*\|(.*)$", src, flags=re.M)}
    src = re.sub(r"^@.*$", "", src, flags=re.M)
    blocks = re.split(r"^# (P\d+)(?:\s*=\s*(.+))?\s*$", src, flags=re.M)[1:]
    blocks = [(blocks[i], blocks[i + 1], blocks[i + 2]) for i in range(0, len(blocks), 3)]
    weak = []
    paras = manifest["paragraphs"]
    assert len(blocks) == len(paras), f"{len(blocks)} blocos para {len(paras)} parágrafos"
    (out / "props").mkdir(parents=True, exist_ok=True); (out / "voz").mkdir(parents=True, exist_ok=True)
    ids = []
    for (pid, chap, body), para in zip(blocks, paras):
        start, end = para["start"], para["end"]
        lead = 2.6 if chap else 0.0  # cartão de capítulo antes da fala
        dur = lead + end - start + a.tail
        ws = [dict(w, start=w["start"] - start + lead, end=w["end"] - start + lead) for w in words if start - 0.05 <= w["start"] < end + 0.05]
        lines = [l for l in body.strip().splitlines() if l.strip() and not l.startswith("//")]
        beats, after = [], 0.0
        for i, l in enumerate(lines):
            f = [x.strip() for x in l.split("|", 5)] + [""] * 6
            t = (lead if lead and i == 0 else 0.0) if i == 0 else find(ws, f[0], after)
            beats.append((t, f)); after = t + 0.3
        shots = []
        for k, (t, f) in enumerate(beats):
            t1 = beats[k + 1][0] if k + 1 < len(beats) else dur
            d = t1 - t
            bg = next((f"{pub}/{f[1]}{e}" for e in (".jpg", ".png") if (PUBLIC / f"{pub}/{f[1]}{e}").exists()), None)
            if not bg:
                if not LENIENT:
                    raise SystemExit(f"{pid}: falta o fundo {f[1]}")
                MISSING.add(f[1]); bg = f"{pub}/office_65.jpg"
            c = cam(f[2], d, k + len(ids))
            sc = {"bg": bg, "pan": c["pan"], "z0": c["z0"], "z1": c["z1"], "ox": "50%", "oy": "55%",
                  "actors": [y for y in (actor(x, pub, t, t1) for x in f[3].split(";") if x.strip()) if y], "fx": []}
            for e in [x.strip() for x in f[4].split(";") if x.strip()]:
                m = re.match(r"(\w+)(?::(-?[\d.]+),(-?[\d.]+))?(?:@(.+))?", e)
                kind, x, y, w = m.groups()
                at = find(ws, w, t) if w else t + 0.4
                x, y = float(x or 50), float(y or 60)
                if kind == "expl": sc["fx"].append({"kind": "explosion", "x": x, "y": y, "at_s": at, "size": 190})
                elif kind == "flash": sc["fx"].append({"kind": "flash", "x": x, "y": y, "at_s": at})
                elif kind == "fire": sc["fx"].append({"kind": "fire", "x": x, "y": y, "from_s": t, "w": 200})
                elif kind == "smoke": sc["fx"].append({"kind": "smoke", "x": x, "y": max(y, 74), "from_s": t, "w": 140})
                elif kind == "tracers": sc["fx"].append({"kind": "tracers", "x": x, "y": y, "from_s": t + 0.2, "to_s": t1})
                elif kind == "dark": sc["fx"].append({"kind": "blackout", "at_s": at})
                elif kind == "dom": sc["fx"].append({"kind": "dominoes", "x": x, "y": y, "n": 7, "w": 900, "fall_s": at})
                if kind in ("dark", "tracers", "fire"): sc["night"] = True
            sc["amb"] = list(AMBT.get(f[1], [])) + [y for y in (amb(x) for x in f[4].split(";")) if y]
            live = len(sc["actors"]) + len(sc["amb"]) + sum(1 for x in sc["fx"] if x["kind"] != "blackout")
            if live < a.min_live:
                weak.append(f"{pid} t={t:.1f}s {f[1]} ({live} vivos)")
            sh = {"kind": "plate", "start_s": round(t, 3), "end_s": round(t1, 3), "hold": True, "scene": sc}
            if k == 0: sh["cut"] = True
            else: sh["xf"] = True
            txt = f[5]
            if txt:
                tm = re.match(r"(date|stat|name):([^|@]*)\|?([^@]*)(?:@(.+))?", txt)
                kind, p1, p2, w = tm.groups()
                at = find(ws, w, t) if w else t + 0.3
                if kind == "date": sh.update(kind="date", date={"top": p1, "big": p2})
                elif kind == "stat": sh.update(kind="stat", stat={"big": p1, "label": p2, "big_at_s": at, "label_at_s": at + 0.5})
                elif kind == "name": sh["names"] = [{"text": p1, "sub": p2, "at_s": at, "out_s": t1 - 0.3}]
            shots.append(sh)
        if chap:
            n, title = (chap.split("|", 1) + [""])[:2] if "|" in chap else ("", chap)
            first = json.loads(json.dumps(shots[0]["scene"]))
            first["actors"] = []; first["fx"] = []; first.update(z0=1.0, z1=1.12, pan=[0, 0])
            shots.insert(0, {"kind": "date", "start_s": 0.0, "end_s": lead, "cut": True, "scene": first,
                             "date": {"top": f"CAPÍTULO {n}".strip(), "big": title.strip()}})
            shots[1].pop("cut", None); shots[1]["xf"] = True
        spec = {"kind": "shots", "shots": shots, "vignette": 0.15}
        rel = [{"i": i, "word": w["word"], "start": round(w["start"], 3), "end": round(w["end"], 3)} for i, w in enumerate(ws)]
        (out / "props" / f"{pid}.json").write_text(json.dumps({"scene": pid, "spec": spec, "words": rel, "events": [], "durationSec": round(dur, 2)}, ensure_ascii=False), encoding="utf-8")
        af = ["-af", f"adelay={int(lead * 1000)}:all=1"] if lead else []
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", str(start), "-to", str(end + a.tail), "-i", str(voz / "narration.wav"), *af, str(out / "voz" / f"{pid}.wav")], check=True)
        ids.append(pid)
        print(pid, f"{dur:5.1f}s", len(shots), "tomadas")
    (out / "ids.txt").write_text(" ".join(ids))
    if weak:
        print(f"TOMADAS PARADAS ({len(weak)}): menos de {a.min_live} elementos vivos")
        print("\n".join("  " + w for w in weak))
        if not LENIENT:
            raise SystemExit(1)
    if MISSING:
        print("FALTAM (provisório usado):", " ".join(sorted(MISSING)))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
