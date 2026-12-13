#!/usr/bin/env python3
"""Som do filme no estilo desktop: eventos saem da própria linha do tempo da tela (out/timeline.json).
Janela abre = whoosh curto; etiqueta = pop; notificação = sino; diálogo = alerta; clique = mouse; notas = teclado.
Earshot troca o timbre (texto em inglês, cache). Música sintetizada por capítulo com corte seco nos cartões.
Rodar da raiz do projeto: tools/ambientes/principal/bin/python videos/2026-12-06-o-olhar-deles/filme/desktop/som_desktop.py
"""
from __future__ import annotations
import json, subprocess
from pathlib import Path
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, filtfilt

SR = 48000
D = Path("videos/2026-12-06-o-olhar-deles/filme/desktop")
OUT = D / "out" / "som"; OUT.mkdir(parents=True, exist_ok=True)
DUR = 623.16
N = int(round(DUR * SR))
rng = np.random.default_rng(20261208)

sr_v, v16 = wavfile.read(D.parent / "voz" / "narration.wav"); assert sr_v == SR
voz = v16.astype(np.float64) / 32768.0
if voz.ndim > 1: voz = voz.mean(axis=1)
voz = np.pad(voz, (0, max(0, N - len(voz))))[:N]

def lp(x, fc, order=3):
    b, a = butter(order, min(fc / (SR / 2), .99), btype="low"); return filtfilt(b, a, x)
def add(buf, t0, sig, g=1.0):
    i0 = int(round(t0 * SR));
    if i0 < 0: sig, i0 = sig[-i0:], 0
    i1 = min(len(buf), i0 + len(sig))
    if i1 > i0: buf[i0:i1] += sig[:i1 - i0] * g
def burst(dur=.24, amp=.36):
    n = int(dur * SR); t = np.arange(n) / SR
    return rng.standard_normal(n) * (1 - np.exp(-t * 140)) * np.exp(-t * 10) * amp

# ---------- eventos a partir da tela ----------
tl = json.loads((D / "out" / "timeline.json").read_text())
VAR = {  # variações por tipo: o mesmo som não repete em seguida
    "win": ["a soft quick airy user interface swoosh", "a light short whoosh of a window sliding in", "a gentle soft air swipe transition", "a smooth quick soft swoosh"],
    "video": ["a soft digital pop of a video player opening", "a gentle soft whoosh with a light click"],
    "chip": ["a light soft bubble pop", "a small soft plastic pop", "a tiny gentle tap pop", "a soft round pop"],
    "toast": ["a gentle soft notification chime", "a warm two-note phone notification ding", "a soft bright message notification bell"],
    "dialog": ["a soft computer alert tone", "a gentle low dialog box pop tone"],
    "click": ["a crisp computer mouse click", "a soft trackpad click", "a light mouse button click"],
    "notes": ["soft laptop keyboard typing a short sentence", "quiet fast typing on a laptop keyboard"],
    "spot": ["a soft rising swell into a soft bass hit", "a smooth airy riser ending in a soft thump"],
    "scanner": ["a soft rhythmic muffled MRI scanner pulse"],
    "timer": ["a crisp gentle mechanical clock tick"],
    "back": ["a soft low airy zoom out whoosh", "a gentle deep soft reverse swoosh"],
}
GAIN = {"win": .9, "video": .9, "chip": .5, "toast": .8, "dialog": .8, "click": .55, "notes": .55, "spot": 1.1, "scanner": .6, "timer": .5, "back": .75}
KIND = {"video": "video", "chip": "chip", "toast": "toast", "dialog": "dialog", "notes": "notes", "spotlight": "spot", "scanner": "scanner", "timer": "timer", "comment": "dialog"}
cand = []
for it in tl["items"]:
    k = KIND.get(it["kind"], "win"); t = it["t0"]
    if t < 0: t = 0.05
    if k in ("win", "video"): t += .3          # pico na chegada da janela
    if k == "spot": t += .35
    cand.append((t, k, f"{it['kind']}:{(it.get('title') or it.get('text') or '')[:24]}"))
for c in tl["cams"]:                                  # câmera volta para a mesa inteira (pausa da voz) = recuo suave
    if c.get("z", 0) == 1 and not c.get("push") and c["t"] > 1: cand.append((c["t"] + .2, "back", "camera recua"))
for c in tl["cur"]:
    if c.get("click"): cand.append((c["t"], "click", "cursor"))
cand.sort()
PRI = {"spot": 5, "toast": 4, "dialog": 4, "win": 3, "video": 3, "notes": 2, "scanner": 2, "timer": 2, "chip": 1, "click": 1, "back": 3}
events, used = [], {}
for t, k, note in cand:
    if events and t - events[-1]["t"] < .28:          # nada embolado
        if PRI[k] > PRI[events[-1]["_k"]]: events.pop()
        else: continue
    i = used.get(k, 0); used[k] = i + 1
    ev = {"t": round(t, 3), "kind": "whoosh" if k in ("win", "spot", "back") else ("typing" if k == "notes" else ("tick" if k == "timer" else ("bell" if k == "toast" else ("click" if k == "click" else "pop")))),
          "reason": f"scene:tela@{t:.2f}", "note": note, "som": VAR[k][i % len(VAR[k])], "_k": k}
    if k == "notes": ev["som_dur"] = 1.6; ev["som_inicio"] = True
    if k == "spot": ev["som_dur"] = 1.4
    events.append(ev)
act = np.zeros(N)
for ev in events: add(act, ev["t"], burst(.24, .36), GAIN[ev["_k"]])
bed = lp(rng.standard_normal(N), 360, 2) * .011
for ev in events: ev.pop("_k")
(OUT / "events.json").write_text(json.dumps({"events": events, "leito": "very quiet calm room tone with a faint soft computer fan hum"}, ensure_ascii=False, indent=1))
def save(p, x): wavfile.write(p, SR, (np.clip(x, -.98, .98) * 32767).astype(np.int16))
save(OUT / "sfx_act.wav", act); save(OUT / "sfx_bed.wav", bed)
subprocess.run(["tools/ambientes/principal/bin/python", "tools/audio/earshot_sfx.py", str(OUT / "sfx_act.wav"), str(OUT / "sfx_bed.wav"), str(OUT / "events.json")], check=True)

# ---------- música por capítulo, corte seco nos cartões ----------
CH = {0: [(146.83, 220, 293.66, 369.99), (123.47, 185, 246.94, 293.66), (196, 246.94, 293.66, 369.99), (164.81, 220, 277.18, 329.63)],
      1: [(130.81, 196, 246.94, 329.63), (110, 164.81, 220, 261.63), (174.61, 220, 261.63, 329.63), (196, 246.94, 293.66, 392)],
      2: [(164.81, 246.94, 293.66, 392), (130.81, 196, 261.63, 329.63), (146.83, 220, 293.66, 369.99), (123.47, 185, 246.94, 329.63)],
      3: [(174.61, 220, 261.63, 329.63), (146.83, 220, 261.63, 349.23), (116.54, 174.61, 233.08, 293.66), (130.81, 196, 261.63, 329.63)],
      4: [(146.83, 220, 293.66, 369.99), (196, 246.94, 293.66, 369.99), (123.47, 185, 246.94, 293.66), (164.81, 220, 277.18, 329.63)]}
def act_of(t): return 0 if t < 141.18 else 1 if t < 267.08 else 2 if t < 350.3 else 3 if t < 472.98 else 4
music = np.zeros(N)
for b in range(int(DUR / 4) + 1):
    tb = b * 4.0
    if tb >= 608.5: break
    ch = CH[act_of(tb)][b % 4]; n = int(min(4.6, DUR - tb) * SR); ts = np.arange(n) / SR
    pad = sum(np.sin(2 * np.pi * f * ts) * .2 for f in ch); env = np.minimum(1, ts / .8) * np.exp(-np.maximum(0, ts - 2.6) * 1.4)
    add(music, tb, lp(pad * env, 900), .13)
    for s, f in enumerate(ch):
        nt = tb + s; nn = int(min(1.6, DUR - nt) * SR); tn = np.arange(nn) / SR
        add(music, nt, lp(np.sin(2 * np.pi * 2 * f * tn) * .65 * (1 - np.exp(-tn * 45)) * np.exp(-tn * 2.3), 1450), .10)
cut = np.ones(N)
for a, b in [(141.18, 143.98), (267.08, 269.6), (350.3, 353.04), (472.98, 475.44), (609.0, DUR)]: cut[int(a * SR):min(N, int(b * SR))] = 0
cut = lp(cut, 8, 2)
win = int(.25 * SR); cs = np.cumsum(np.pad(voz ** 2, (win, 0))); rms = np.sqrt((cs[win:] - cs[:-win]) / win + 1e-10)
duck = lp(np.where(rms > .015, .28, .88), 2.5, 2)
music *= np.clip(cut, 0, 1) * np.clip(duck, .25, 1)
# cartão de capítulo: a música corta seco, fica um tom grave de sala (nunca mudo; F10)
ts = np.arange(N) / SR
drone = lp(sum(np.sin(2 * np.pi * f * ts) for f in (110, 164.81, 220)) * .3 + lp(rng.standard_normal(N), 900, 2) * .6, 1400) * (1 - np.clip(cut, 0, 1))
music += drone * .16

def rd(p):
    _, x = wavfile.read(p); x = x.astype(np.float64) / 32768.0
    if x.ndim > 1: x = x.mean(axis=1)
    return np.pad(x, (0, max(0, N - len(x))))[:N]
a, bd = rd(OUT / "sfx_act.wav"), rd(OUT / "sfx_bed.wav")
save(OUT / "voz.wav", voz)
save(OUT / "mix_raw.wav", voz * .94 + a * .48 + bd * .68 + music * .34)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(OUT / "mix_raw.wav"), "-af",
                "loudnorm=I=-14.5:TP=-2.0:LRA=8,volume=2.2dB,aresample=192000,alimiter=limit=0.80:level=false:attack=2:release=40,aresample=48000",
                "-ar", "48000", "-ac", "1", str(OUT / "mix.wav")], check=True)
print(f"OK {len(events)} eventos -> {OUT/'mix.wav'}")
