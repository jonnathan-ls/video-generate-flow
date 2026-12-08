#!/usr/bin/env python3
"""Gera eventos, cenas, trilha ambiente editorial, SFX e mixagem da 1ª parte (Nimel · Editorial Claro)."""
from __future__ import annotations

import json
import math
import subprocess
from pathlib import Path
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, filtfilt

SR = 48000
DUR = 79.22
N = int(round(DUR * SR))
BASE = Path("videos/2026-12-06-o-olhar-deles/parte1")
SOM = BASE / "som"
SOM.mkdir(parents=True, exist_ok=True)

rng = np.random.default_rng(20261206)


def lp(x: np.ndarray, cutoff: float, order: int = 3) -> np.ndarray:
    b, a = butter(order, min(cutoff / (SR / 2), 0.99), btype="low")
    return filtfilt(b, a, x)


def bp(x: np.ndarray, lo: float, hi: float, order: int = 2) -> np.ndarray:
    b, a = butter(order, [max(lo / (SR / 2), 0.001), min(hi / (SR / 2), 0.99)], btype="band")
    return filtfilt(b, a, x)


def add_sig(buf: np.ndarray, t0: float, sig: np.ndarray, gain: float = 1.0) -> None:
    i0 = int(round(t0 * SR))
    if i0 < 0:
        sig = sig[-i0:]
        i0 = 0
    i1 = min(len(buf), i0 + len(sig))
    if i1 > i0:
        buf[i0:i1] += sig[: i1 - i0] * gain


# --- Organic Editorial SFX Primitives ---
def sfx_paper_stroke(dur=0.28):
    n = int(dur * SR)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = rng.standard_normal(n)
    x = bp(noise, 1400, 5200)
    env = np.sin(np.pi * (t / dur)) ** 1.3 * np.exp(-t * 3.5)
    return x * env * 0.35


def sfx_click(freq=1100, dur=0.065):
    n = int(dur * SR)
    t = np.linspace(0, dur, n, endpoint=False)
    tone = np.sin(2 * np.pi * freq * t) * np.exp(-t * 65)
    snap = bp(rng.standard_normal(n), 900, 3800) * np.exp(-t * 110) * 0.4
    return (tone + snap) * 0.45


def sfx_pulse_deep(freq=110, dur=0.32):
    n = int(dur * SR)
    t = np.linspace(0, dur, n, endpoint=False)
    f = freq * (1.0 + 0.35 * np.exp(-t * 24))
    phase = 2 * np.pi * np.cumsum(f) / SR
    env = (1 - np.exp(-t * 160)) * np.exp(-t * 10)
    return np.sin(phase) * env * 0.55


def sfx_whoosh(dur=0.35):
    n = int(dur * SR)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = bp(rng.standard_normal(n), 280, 1400)
    env = np.sin(np.pi * (t / dur)) ** 2.0
    return noise * env * 0.25


def sfx_pen_slash(dur=0.24):
    n = int(dur * SR)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = bp(rng.standard_normal(n), 1800, 6200)
    env = (1 - np.exp(-t * 90)) * np.exp(-t * 11)
    return noise * env * 0.48


def sfx_harmonic_chime(freqs=(293.66, 440.0, 587.33), dur=1.4):
    n = int(dur * SR)
    t = np.linspace(0, dur, n, endpoint=False)
    sig = np.zeros(n)
    for idx, f in enumerate(freqs):
        sig += np.sin(2 * np.pi * f * t) * (0.5 ** idx)
    env = (1 - np.exp(-t * 25)) * np.exp(-t * 2.4)
    return lp(sig, 2200) * env * 0.30


def sfx_mri_hum(dur=1.2):
    n = int(dur * SR)
    t = np.linspace(0, dur, n, endpoint=False)
    sig = (np.sin(2 * np.pi * 130 * t) * 0.6 + np.sin(2 * np.pi * 260 * t) * 0.25)
    lfo = 0.65 + 0.35 * np.sin(2 * np.pi * 4.5 * t)
    env = np.sin(np.pi * (t / dur)) ** 1.2
    return sig * lfo * env * 0.22


def sfx_key_turn(dur=0.22):
    n = int(dur * SR)
    t = np.linspace(0, dur, n, endpoint=False)
    c1 = np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 85)
    c2 = np.sin(2 * np.pi * 3100 * np.maximum(0, t - 0.08)) * np.exp(-np.maximum(0, t - 0.08) * 95) * (t >= 0.08)
    return (c1 + c2 * 0.8) * 0.26


# --- Events & Scenes JSON (for fx_check.py) ---
scenes = [
    {"id": "C01", "start": 0.00, "end": 5.10, "kind": "scene"},
    {"id": "C02", "start": 5.10, "end": 23.60, "kind": "scene"},
    {"id": "C03", "start": 23.60, "end": 29.95, "kind": "scene"},
    {"id": "C04", "start": 29.95, "end": 54.65, "kind": "scene"},
    {"id": "C05", "start": 54.65, "end": 79.22, "kind": "scene"},
]

events = [
    {"t": 1.40, "kind": "paper", "reason": "word:acima", "note": "traço mel destaca músculo AU101"},
    {"t": 3.14, "kind": "click", "reason": "word:lobos", "note": "divisão editorial Lobo vs Cão"},
    {"t": 6.66, "kind": "paper", "reason": "word:puxar", "note": "diagrama de vetor da sobrancelha"},
    {"t": 11.18, "kind": "whoosh", "reason": "word:ternura", "note": "corte para cena naturalista da mesa"},
    {"t": 14.74, "kind": "click", "reason": "word:Sabe", "note": "entra cartela 3 semanas"},
    {"t": 18.64, "kind": "click", "reason": "word:pote", "note": "virada para 5 minutos"},
    {"t": 21.86, "kind": "chime", "reason": "word:engenharia", "note": "grade editorial de engenharia"},
    {"t": 23.82, "kind": "whoosh", "reason": "word:erro", "note": "enquadramento dividido O Erro Comum"},
    {"t": 29.05, "kind": "slash", "reason": "word:petisco", "note": "risco mel corta frase de chantagem"},
    {"t": 30.36, "kind": "pulse", "reason": "word:4", "note": "entra numeral 04 + cartão PNAS"},
    {"t": 31.45, "kind": "pulse", "reason": "word:publicados", "note": "cartão Current Biology"},
    {"t": 32.25, "kind": "pulse", "reason": "word:de", "note": "cartão Science"},
    {"t": 33.05, "kind": "pulse", "reason": "word:mostraram", "note": "cartão Behavioural Processes"},
    {"t": 35.96, "kind": "paper", "reason": "word:Para", "note": "blueprint anatômico do rosto"},
    {"t": 39.38, "kind": "chime", "reason": "word:abriram", "note": "circuito químico humano-cão"},
    {"t": 44.44, "kind": "mri", "reason": "word:cientistas", "note": "wireframe scanner fMRI"},
    {"t": 50.10, "kind": "chime", "reason": "word:que", "note": "núcleo caudado acende em mel"},
    {"t": 53.25, "kind": "chime", "reason": "scene:C04@53.25", "note": "respiro naturalista na janela"},
    {"t": 63.36, "kind": "key", "reason": "word:girar", "note": "chave girando antes da porta"},
    {"t": 65.06, "kind": "whoosh", "reason": "word:Ele", "note": "corte para cão na janela"},
    {"t": 69.70, "kind": "wiper", "reason": "word:rabo", "note": "limpador de para-brisa no máximo"},
    {"t": 72.80, "kind": "whoosh", "reason": "word:porta", "note": "porta abre e festa pela sala"},
]

(SOM / "scenes.json").write_text(json.dumps({"scenes": scenes}, ensure_ascii=False, indent=2))
(SOM / "events.json").write_text(json.dumps({"events": events}, ensure_ascii=False, indent=2))

# --- 1. Room Bed (warm subtle acoustic air, never dead silence) ---
raw_noise = rng.standard_normal(N)
bed = lp(raw_noise, 420, order=2) * 0.012
# Slight warm air lift during sunlit home scenes (C05)
t_arr = np.linspace(0, DUR, N, endpoint=False)
bed *= np.where(t_arr >= 53.2, 1.35, 1.0)

# --- 2. Action SFX ---
act = np.zeros(N, dtype=np.float64)
for ev in events:
    k = ev["kind"]
    t0 = ev["t"]
    if k == "paper":
        add_sig(act, t0, sfx_paper_stroke(), 0.75)
    elif k == "click":
        add_sig(act, t0, sfx_click(1150), 0.55)
    elif k == "whoosh":
        add_sig(act, t0 - 0.14, sfx_whoosh(0.32), 0.70)
    elif k == "slash":
        add_sig(act, t0, sfx_pen_slash(0.24), 0.90)
    elif k == "pulse":
        add_sig(act, t0, sfx_pulse_deep(105, 0.30), 0.60)
    elif k == "chime":
        add_sig(act, t0, sfx_harmonic_chime((293.66, 440.0, 587.33), 1.35), 0.65)
    elif k == "mri":
        add_sig(act, t0, sfx_mri_hum(1.4), 0.55)
    elif k == "key":
        add_sig(act, t0, sfx_key_turn(0.22), 0.75)
    elif k == "wiper":
        for i in range(4):
            add_sig(act, t0 + i * 0.42, sfx_click(920 + (i % 2) * 180, 0.05), 0.38)

# --- 3. Minimalist Warm Editorial Underscore (Felt Piano + Warm Pad, D Major / Bm) ---
music = np.zeros(N, dtype=np.float64)
# Gentle 4-bar chord progression (1 bar = 4.0s -> calm, contemplative Kinfolk/Vox pulse)
chords = [
    (146.83, 220.00, 293.66, 369.99),  # Dmaj7
    (123.47, 185.00, 246.94, 293.66),  # Bm7
    (196.00, 246.94, 293.66, 369.99),  # Gmaj7
    (164.81, 220.00, 277.18, 329.63),  # A6
]
bar_dur = 4.0
for bar_idx in range(int(DUR / bar_dur) + 1):
    t_bar = bar_idx * bar_dur
    ch = chords[bar_idx % len(chords)]
    # Soft warm pad chord
    seg_n = int(min(bar_dur + 0.6, DUR - t_bar) * SR)
    if seg_n <= 0:
        continue
    ts = np.linspace(0, seg_n / SR, seg_n, endpoint=False)
    pad = np.zeros(seg_n)
    for f in ch:
        pad += np.sin(2 * np.pi * f * ts) * 0.22 + np.sin(2 * np.pi * (f * 2) * ts) * 0.03
    env = np.minimum(1.0, ts / 0.8) * np.exp(-np.maximum(0, ts - 2.6) * 1.4)
    add_sig(music, t_bar, lp(pad * env, 950), 0.14)

    # Gentle felt-piano arpeggio notes (only after 53.2s respiro & lightly in C01-C04)
    arp_gain = 0.11 if t_bar < 52.0 else 0.19
    for step, f in enumerate(ch):
        nt = t_bar + step * 1.0
        if nt >= DUR - 0.5:
            break
        nn = int(min(1.8, DUR - nt) * SR)
        tn = np.linspace(0, nn / SR, nn, endpoint=False)
        note = (np.sin(2 * np.pi * (f * 2) * tn) * 0.7 + np.sin(2 * np.pi * (f * 4) * tn) * 0.15)
        nenv = (1 - np.exp(-tn * 45)) * np.exp(-tn * 2.2)
        add_sig(music, nt, lp(note * nenv, 1600), arp_gain)

# Fade music in softly at 0.5s, swell slightly at 53.2s respiro, gentle fade out at end
m_env = np.minimum(1.0, t_arr / 1.5) * np.minimum(1.0, (DUR - t_arr) / 1.8)
# Subtle ducking envelope based on narration voice RMS!
sr_v, voz_i16 = wavfile.read(BASE / "voz" / "narration.wav")
assert sr_v == SR
voz = voz_i16.astype(np.float64) / 32768.0
if len(voz) < N:
    voz = np.pad(voz, (0, N - len(voz)))
else:
    voz = voz[:N]

# Compute smooth voice activity envelope (window 0.25s) to duck music cleanly under speech
win = int(0.25 * SR)
v_rms = np.sqrt(np.convolve(voz ** 2, np.ones(win) / win, mode="same") + 1e-10)
duck = np.where(v_rms > 0.015, 0.34, 0.92)
duck = lp(duck, 2.5, order=2)
music = music * m_env * np.clip(duck, 0.28, 1.0)


def save_wav(path: Path, x: np.ndarray) -> None:
    x = np.clip(x, -0.98, 0.98)
    wavfile.write(path, SR, (x * 32767.0).astype(np.int16))


save_wav(SOM / "sfx_bed.wav", bed)
save_wav(SOM / "sfx_act.wav", act)
save_wav(SOM / "musica.wav", music)

# Combine layers cleanly: voice dominant, SFX crisp & subtle, music warm & supportive
mix_raw = voz * 0.92 + bed * 0.85 + act * 0.42 + music * 0.48
save_wav(SOM / "mix_raw.wav", mix_raw)

# Two-pass linear loudness normalization to -15.6 LUFS, TP -1.2 dBTP (audio/SKILL.md)
subprocess.run([
    "ffmpeg", "-y", "-loglevel", "error", "-i", str(SOM / "mix_raw.wav"),
    "-af", "loudnorm=I=-15.6:TP=-1.2:LRA=9:linear=true",
    "-ar", "48000", "-ac", "1", str(SOM / "mix.wav")
], check=True)
print("OK -> som/mix.wav, events.json, scenes.json prontos!")
