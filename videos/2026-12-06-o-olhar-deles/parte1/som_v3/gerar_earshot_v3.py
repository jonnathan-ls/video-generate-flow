#!/usr/bin/env python3
"""Gera efeitos sonoros Earshot (GPU/cache) + trilha ambiente + voz pm_santa (80.5s) para v3."""
from __future__ import annotations

import json
import subprocess
from pathlib import Path
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, filtfilt

SR = 48000
BASE = Path("videos/2026-12-06-o-olhar-deles/parte1")
SOM = BASE / "som_v3"
SOM.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(20261208)

sr_v, voz_i16 = wavfile.read(BASE / "voz_santa" / "narration.wav")
assert sr_v == SR
voz = voz_i16.astype(np.float64) / 32768.0
N = len(voz)
DUR = N / SR


def lp(x: np.ndarray, cutoff: float, order: int = 3) -> np.ndarray:
    b, a = butter(order, min(cutoff / (SR / 2), 0.99), btype="low")
    return filtfilt(b, a, x)


def add_sig(buf: np.ndarray, t0: float, sig: np.ndarray, gain: float = 1.0) -> None:
    i0 = int(round(t0 * SR))
    if i0 < 0:
        sig = sig[-i0:]
        i0 = 0
    i1 = min(len(buf), i0 + len(sig))
    if i1 > i0:
        buf[i0:i1] += sig[: i1 - i0] * gain


def ref_burst(dur=0.28, amp=0.44):
    n = int(dur * SR)
    t = np.linspace(0, dur, n, endpoint=False)
    env = (1 - np.exp(-t * 140)) * np.exp(-t * 9.0)
    return rng.standard_normal(n) * env * amp


scenes = [
    {"id": "C01", "start": 0.00, "end": 6.10, "kind": "scene"},
    {"id": "C02", "start": 6.10, "end": 24.40, "kind": "scene"},
    {"id": "C03", "start": 24.40, "end": 31.80, "kind": "scene"},
    {"id": "C04", "start": 31.80, "end": 57.30, "kind": "scene"},
    {"id": "C05", "start": 57.30, "end": round(DUR, 2), "kind": "scene"},
]

# Exact pm_santa word timestamps!
events = [
    {"t": 1.34, "kind": "stroke", "reason": "word:acima", "note": "traço mel sobrancelha", "som": "a sharp pencil drawing a quick bold curve on paper", "som_ganho": 1.15},
    {"t": 3.78, "kind": "shutter", "reason": "word:lobos", "note": "corte dividido Lobo vs Cão", "som": "a crisp camera shutter click with paper snap", "som_ganho": 1.15},
    {"t": 6.30, "kind": "paper", "reason": "word:serve", "note": "entra recorte anatômico q2", "som": "heavy textured paper sliding briskly onto a desk", "som_ganho": 1.15},
    {"t": 9.26, "kind": "stroke", "reason": "word:sobrancelha", "note": "marca-texto mel puxa sobrancelha", "som": "a thick marker highlighter swiping quickly across paper", "som_ganho": 1.20},
    {"t": 12.34, "kind": "whoosh", "reason": "word:ternura", "note": "corte para vídeo ternura", "som": "a soft warm cinematic whoosh transition", "som_ganho": 1.05},
    {"t": 15.60, "kind": "pop", "reason": "word:Sabe", "note": "corte pote + 3 SEMANAS", "som": "a crisp wooden knock pop", "som_ganho": 1.15},
    {"t": 18.94, "kind": "stroke", "reason": "word:pote", "note": "pincelada risca 3 SEMANAS", "som": "a bold felt brush marker slashing fast across cardstock", "som_ganho": 1.25},
    {"t": 20.52, "kind": "stamp", "reason": "word:cinco", "note": "entra 5 MINUTOS", "som": "a crisp rubber stamp hitting paper", "som_ganho": 1.15},
    {"t": 22.70, "kind": "click", "reason": "word:engenharia", "note": "linhas de engenharia travam", "som": "a crisp mechanical drafting click", "som_ganho": 1.10},
    {"t": 24.80, "kind": "paper", "reason": "word:erro", "note": "corte editorial O Erro Comum", "som": "a crisp magazine page turn", "som_ganho": 1.10},
    {"t": 30.56, "kind": "stroke", "reason": "word:petisco", "note": "risco forte corta chantagem", "som": "a heavy marker slashing briskly across thick paper", "som_ganho": 1.30},
    {"t": 32.18, "kind": "slap", "reason": "word:quatro", "note": "cartão PNAS cai na mesa", "som": "a thick newspaper clipping slapping flat onto a wooden desk", "som_ganho": 1.20},
    {"t": 32.82, "kind": "slap", "reason": "word:publicados", "note": "cartão Current Biology cai", "som": "a stiff magazine page slapping onto a table", "som_ganho": 1.15},
    {"t": 33.70, "kind": "slap", "reason": "word:revistas", "note": "cartão Science cai", "som": "a paper document dropping crisply onto a desk", "som_ganho": 1.15},
    {"t": 34.62, "kind": "stroke", "reason": "word:mostraram", "note": "marca-texto destaca os 4 estudos", "som": "a highlighter pen swiping across newsprint paper", "som_ganho": 1.20},
    {"t": 37.44, "kind": "paper", "reason": "word:conseguir", "note": "entra blueprint crânio lobo vs cão", "som": "a sketchbook page flipping with pencil stroke", "som_ganho": 1.15},
    {"t": 41.16, "kind": "bell", "reason": "word:abriram", "note": "circuito químico de ocitocina", "som": "a warm soft acoustic bell chime", "som_ganho": 1.05},
    {"t": 45.96, "kind": "rumble", "reason": "word:cientistas", "note": "scanner fMRI", "som": "a soft low rhythmic MRI machine pulse", "som_ganho": 1.00},
    {"t": 52.26, "kind": "bell", "reason": "word:acende", "note": "núcleo caudado acende", "som": "a clear warm resonant chime", "som_ganho": 1.15},
    {"t": 55.20, "kind": "whoosh", "reason": "scene:C04@23.40", "note": "respiro naturalista 2s", "som": "a gentle airy swell transition", "som_ganho": 1.05},
    {"t": 65.42, "kind": "key", "reason": "word:girar", "note": "chave girando na fechadura", "som": "a metal house key turning crisply in a door lock", "som_ganho": 1.20},
    {"t": 67.50, "kind": "whoosh", "reason": "word:pendurado", "note": "corte para cão abanando o rabo", "som": "a quick soft cloth swish", "som_ganho": 1.05},
    {"t": 71.36, "kind": "swish", "reason": "word:rabo", "note": "arco para-brisa no rabo", "som": "a quick playful rubber windshield wiper swish", "som_ganho": 1.20},
    {"t": 74.54, "kind": "paper", "reason": "word:porta", "note": "porta abre e festa pela sala", "som": "a wooden front door latch clicking open", "som_ganho": 1.20},
]

(SOM / "scenes.json").write_text(json.dumps({"scenes": scenes}, ensure_ascii=False, indent=2))
(SOM / "events.json").write_text(json.dumps({"events": events}, ensure_ascii=False, indent=2))

act_ref = np.zeros(N, dtype=np.float64)
for ev in events:
    add_sig(act_ref, ev["t"], ref_burst(0.28, 0.44), 1.0)
bed_ref = lp(rng.standard_normal(N), 380, order=2) * 0.015


def save_wav(path: Path, x: np.ndarray) -> None:
    x = np.clip(x, -0.98, 0.98)
    wavfile.write(path, SR, (x * 32767.0).astype(np.int16))


save_wav(SOM / "sfx_act.wav", act_ref)
save_wav(SOM / "sfx_bed.wav", bed_ref)

subprocess.run([
    ".venv/bin/python", "pipeline/audio/earshot_sfx.py",
    str(SOM / "sfx_act.wav"), str(SOM / "sfx_bed.wav"), str(SOM / "events.json")
], check=True)

# Generate warm felt-piano underscore matching exact DUR
t_arr = np.linspace(0, DUR, N, endpoint=False)
music = np.zeros(N, dtype=np.float64)
chords = [
    (146.83, 220.00, 293.66, 369.99),
    (123.47, 185.00, 246.94, 293.66),
    (196.00, 246.94, 293.66, 369.99),
    (164.81, 220.00, 277.18, 329.63),
]
for bar_idx in range(int(DUR / 4.0) + 1):
    t_bar = bar_idx * 4.0
    ch = chords[bar_idx % len(chords)]
    seg_n = int(min(4.6, DUR - t_bar) * SR)
    if seg_n <= 0:
        continue
    ts = np.linspace(0, seg_n / SR, seg_n, endpoint=False)
    pad = sum(np.sin(2 * np.pi * f * ts) * 0.22 for f in ch)
    env = np.minimum(1.0, ts / 0.8) * np.exp(-np.maximum(0, ts - 2.6) * 1.4)
    add_sig(music, t_bar, lp(pad * env, 950), 0.14)
    arp_gain = 0.11 if t_bar < 55.0 else 0.20
    for step, f in enumerate(ch):
        nt = t_bar + step * 1.0
        if nt >= DUR - 0.5:
            break
        nn = int(min(1.8, DUR - nt) * SR)
        tn = np.linspace(0, nn / SR, nn, endpoint=False)
        note = np.sin(2 * np.pi * (f * 2) * tn) * 0.7
        nenv = (1 - np.exp(-tn * 45)) * np.exp(-tn * 2.2)
        add_sig(music, nt, lp(note * nenv, 1500), arp_gain)

win = int(0.25 * SR)
v_rms = np.sqrt(np.convolve(voz ** 2, np.ones(win) / win, mode="same") + 1e-10)
duck = lp(np.where(v_rms > 0.015, 0.30, 0.95), 2.5, order=2)
m_env = np.minimum(1.0, t_arr / 1.5) * np.minimum(1.0, (DUR - t_arr) / 1.8)
music = music * m_env * np.clip(duck, 0.26, 1.0)

_, act_i16 = wavfile.read(SOM / "sfx_act.wav")
_, bed_i16 = wavfile.read(SOM / "sfx_bed.wav")
act = (act_i16.astype(np.float64) / 32768.0)
if act.ndim > 1: act = act.mean(axis=1)
act = act[:N]
bed = (bed_i16.astype(np.float64) / 32768.0)
if bed.ndim > 1: bed = bed.mean(axis=1)
bed = bed[:N]

mix_raw = voz * 0.92 + act * 0.72 + bed * 0.75 + music * 0.36
save_wav(SOM / "mix_raw.wav", mix_raw)

subprocess.run([
    "ffmpeg", "-y", "-loglevel", "error", "-i", str(SOM / "mix_raw.wav"),
    "-af", "loudnorm=I=-15.6:TP=-1.2:LRA=9:linear=true",
    "-ar", "48000", "-ac", "1", str(SOM / "mix.wav")
], check=True)
print(f"OK -> som_v3/mix.wav ({DUR:.2f}s) pronto!")
