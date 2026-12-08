#!/usr/bin/env python3
"""Gera som equilibrado do filme inteiro (623s): voz pm_santa + Earshot espaçado + trilha por capítulo + cortes secos."""
from __future__ import annotations

import json
import subprocess
from pathlib import Path
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, filtfilt

SR = 48000
BASE = Path("videos/2026-12-06-o-olhar-deles/filme")
SOM = BASE / "som"
SOM.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(20261209)

sr_v, voz_i16 = wavfile.read(BASE / "voz" / "narration.wav")
assert sr_v == SR
voz = voz_i16.astype(np.float64) / 32768.0
N = int(round(623.0 * SR))
if len(voz) < N:
    voz = np.pad(voz, (0, N - len(voz)))
else:
    voz = voz[:N]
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


def ref_burst(dur=0.25, amp=0.38):
    n = int(dur * SR)
    t = np.linspace(0, dur, n, endpoint=False)
    env = (1 - np.exp(-t * 140)) * np.exp(-t * 10.0)
    return rng.standard_normal(n) * env * amp


# Spaced, balanced Earshot events (1 per beat, NEVER overlapping or clashing with voice!)
events = [
    {"t": 1.35, "kind": "stroke", "reason": "scene:C01@1.35", "som": "a sharp pencil drawing a quick bold curve on paper"},
    {"t": 3.75, "kind": "shutter", "reason": "scene:C01@3.75", "som": "a crisp camera shutter click with paper snap"},
    {"t": 6.20, "kind": "paper", "reason": "scene:C02@0.08", "som": "heavy textured paper sliding briskly onto a desk"},
    {"t": 15.65, "kind": "pop", "reason": "scene:C02@9.53", "som": "a crisp wooden knock pop"},
    {"t": 18.95, "kind": "stroke", "reason": "scene:C02@12.83", "som": "a bold felt brush marker slashing fast across cardstock"},
    {"t": 20.50, "kind": "stamp", "reason": "scene:C02@14.38", "som": "a crisp rubber stamp hitting paper"},
    {"t": 24.65, "kind": "paper", "reason": "scene:C03@0.07", "som": "a crisp magazine page turn"},
    {"t": 30.60, "kind": "stroke", "reason": "scene:C03@6.02", "som": "a heavy marker slashing briskly across thick paper"},
    {"t": 32.20, "kind": "slap", "reason": "scene:C04@0.30", "som": "a thick newspaper clipping slapping flat onto a wooden desk"},
    {"t": 33.75, "kind": "slap", "reason": "scene:C04@1.85", "som": "a paper document dropping crisply onto a desk"},
    {"t": 37.55, "kind": "paper", "reason": "scene:C04@5.65", "som": "a sketchbook page flipping with pencil stroke"},
    {"t": 42.10, "kind": "bell", "reason": "scene:C04@10.20", "som": "a warm soft acoustic bell chime"},
    {"t": 55.25, "kind": "bell", "reason": "scene:C04@23.35", "som": "a clear warm resonant chime"},
    {"t": 59.45, "kind": "whoosh", "reason": "scene:C04@27.55", "som": "a gentle airy swell transition"},
    {"t": 68.00, "kind": "key", "reason": "scene:C05@6.12", "som": "a metal house key turning crisply in a door lock"},
    {"t": 74.25, "kind": "swish", "reason": "scene:C05@12.37", "som": "a quick playful rubber windshield wiper swish"},
    {"t": 77.65, "kind": "paper", "reason": "scene:C05@15.77", "som": "a wooden front door latch clicking open"},
    {"t": 118.50, "kind": "paper", "reason": "scene:C07@0.06", "som": "a crisp magazine page turn"},
    {"t": 141.25, "kind": "stamp", "reason": "scene:C08@0.07", "som": "a crisp rubber stamp hitting paper"},
    {"t": 160.40, "kind": "stroke", "reason": "scene:C10@0.08", "som": "a thick marker highlighter swiping quickly across paper"},
    {"t": 207.40, "kind": "click", "reason": "scene:C12@0.14", "som": "a crisp mechanical drafting click"},
    {"t": 244.00, "kind": "paper", "reason": "scene:C14@0.32", "som": "a wooden front door latch clicking open"},
    {"t": 267.15, "kind": "stamp", "reason": "scene:C15@0.07", "som": "a crisp rubber stamp hitting paper"},
    {"t": 294.55, "kind": "click", "reason": "scene:C17@7.83", "som": "a crisp mechanical drafting click"},
    {"t": 316.20, "kind": "bell", "reason": "scene:C18@13.26", "som": "a warm soft acoustic bell chime"},
    {"t": 350.35, "kind": "stamp", "reason": "scene:C20@0.05", "som": "a crisp rubber stamp hitting paper"},
    {"t": 376.80, "kind": "bell", "reason": "scene:C22@0.10", "som": "a warm soft acoustic bell chime"},
    {"t": 418.20, "kind": "click", "reason": "scene:C24@0.14", "som": "a crisp mechanical drafting click"},
    {"t": 441.35, "kind": "whoosh", "reason": "scene:C24@23.29", "som": "a gentle airy swell transition"},
    {"t": 473.05, "kind": "stamp", "reason": "scene:C26@0.07", "som": "a crisp rubber stamp hitting paper"},
    {"t": 476.00, "kind": "rumble", "reason": "scene:C27@0.56", "som": "a soft low rhythmic MRI machine pulse"},
    {"t": 506.00, "kind": "slap", "reason": "scene:C28@6.80", "som": "a paper document dropping crisply onto a desk"},
    {"t": 516.00, "kind": "pop", "reason": "scene:C28@16.80", "som": "a crisp wooden knock pop"},
    {"t": 520.20, "kind": "bell", "reason": "scene:C29@0.18", "som": "a clear warm resonant chime"},
    {"t": 561.70, "kind": "whoosh", "reason": "scene:C30@22.84", "som": "a gentle airy swell transition"},
    {"t": 611.80, "kind": "bell", "reason": "scene:C33@0.08", "som": "a warm soft acoustic bell chime"},
]

(SOM / "events.json").write_text(json.dumps({"events": events}, ensure_ascii=False, indent=2))
act_ref = np.zeros(N, dtype=np.float64)
for ev in events:
    add_sig(act_ref, ev["t"], ref_burst(0.24, 0.36), 1.0)
bed_ref = lp(rng.standard_normal(N), 360, order=2) * 0.011


def save_wav(path: Path, x: np.ndarray) -> None:
    x = np.clip(x, -0.98, 0.98)
    wavfile.write(path, SR, (x * 32767.0).astype(np.int16))


save_wav(SOM / "sfx_act.wav", act_ref)
save_wav(SOM / "sfx_bed.wav", bed_ref)

subprocess.run([
    ".venv/bin/python", "pipeline/audio/earshot_sfx.py",
    str(SOM / "sfx_act.wav"), str(SOM / "sfx_bed.wav"), str(SOM / "events.json")
], check=True)

# 4 Distinct Warm Musical Progressions per Act + Dry Cuts at Chapter Cards + Silent Final Breath!
t_arr = np.linspace(0, DUR, N, endpoint=False)
music = np.zeros(N, dtype=np.float64)
act_chords = {
    0: [(146.83, 220.00, 293.66, 369.99), (123.47, 185.00, 246.94, 293.66), (196.00, 246.94, 293.66, 369.99), (164.81, 220.00, 277.18, 329.63)],  # Dmaj7 warm curious
    1: [(130.81, 196.00, 246.94, 329.63), (110.00, 164.81, 220.00, 261.63), (174.61, 220.00, 261.63, 329.63), (196.00, 246.94, 293.66, 392.00)],  # Cmaj7 anatomical clarity
    2: [(164.81, 246.94, 293.66, 392.00), (130.81, 196.00, 261.63, 329.63), (146.83, 220.00, 293.66, 369.99), (123.47, 185.00, 246.94, 329.63)],  # Em7 scientific intrigue
    3: [(174.61, 220.00, 261.63, 329.63), (146.83, 220.00, 261.63, 349.23), (116.54, 174.61, 233.08, 293.66), (130.81, 196.00, 261.63, 329.63)],  # Fmaj7 warm oxytocin
    4: [(146.83, 220.00, 293.66, 369.99), (196.00, 246.94, 293.66, 369.99), (123.47, 185.00, 246.94, 293.66), (164.81, 220.00, 277.18, 329.63)],  # Dmaj7 emotional return
}

def act_of(t):
    if t < 141.18: return 0
    if t < 267.08: return 1
    if t < 350.30: return 2
    if t < 472.98: return 3
    return 4

for bar_idx in range(int(DUR / 4.0) + 1):
    t_bar = bar_idx * 4.0
    if t_bar >= 608.5:  # Silent final breath (prompt.md: último respiro sem música!)
        break
    ch = act_chords[act_of(t_bar)][bar_idx % 4]
    seg_n = int(min(4.6, DUR - t_bar) * SR)
    if seg_n <= 0:
        continue
    ts = np.linspace(0, seg_n / SR, seg_n, endpoint=False)
    pad = sum(np.sin(2 * np.pi * f * ts) * 0.20 for f in ch)
    env = np.minimum(1.0, ts / 0.8) * np.exp(-np.maximum(0, ts - 2.6) * 1.4)
    add_sig(music, t_bar, lp(pad * env, 900), 0.13)
    for step, f in enumerate(ch):
        nt = t_bar + step * 1.0
        if nt >= 608.5:
            break
        nn = int(min(1.6, DUR - nt) * SR)
        tn = np.linspace(0, nn / SR, nn, endpoint=False)
        note = np.sin(2 * np.pi * (f * 2) * tn) * 0.65
        nenv = (1 - np.exp(-tn * 45)) * np.exp(-tn * 2.3)
        add_sig(music, nt, lp(note * nenv, 1450), 0.10)

# Dry music cuts at all 4 Chapter Cards & Silent Final Breath (audio/SKILL.md!)
cut_mask = np.ones(N, dtype=np.float64)
for c0, c1 in [(141.18, 143.98), (267.08, 269.60), (350.30, 353.04), (472.98, 475.44), (609.00, 623.00)]:
    i0, i1 = int(c0 * SR), min(N, int(c1 * SR))
    cut_mask[i0:i1] = 0.0
cut_mask = lp(cut_mask, 8.0, order=2)

# Smooth voice ducking (O(N) cumulative sum — instant!)
win = int(0.25 * SR)
cs = np.cumsum(np.pad(voz ** 2, (win, 0)))
v_rms = np.sqrt((cs[win:] - cs[:-win]) / win + 1e-10)
duck = lp(np.where(v_rms > 0.015, 0.28, 0.88), 2.5, order=2)
music = music * np.clip(cut_mask, 0.0, 1.0) * np.clip(duck, 0.25, 1.0)

_, act_i16 = wavfile.read(SOM / "sfx_act.wav")
_, bed_i16 = wavfile.read(SOM / "sfx_bed.wav")
act = act_i16.astype(np.float64) / 32768.0
if act.ndim > 1: act = act.mean(axis=1)
act = act[:N]
bed = bed_i16.astype(np.float64) / 32768.0
if bed.ndim > 1: bed = bed.mean(axis=1)
bed = bed[:N]

# Balanced mix: crisp voice, subtle clear Earshot SFX (never clashing!), supportive music
mix_raw = voz * 0.94 + act * 0.48 + bed * 0.68 + music * 0.34
save_wav(SOM / "mix_raw.wav", mix_raw)

subprocess.run([
    "ffmpeg", "-y", "-loglevel", "error", "-i", str(SOM / "mix_raw.wav"),
    "-af", "loudnorm=I=-14.5:TP=-2.0:LRA=8,volume=2.2dB,aresample=192000,alimiter=limit=0.80:level=false:attack=2:release=40,aresample=48000",
    "-ar", "48000", "-ac", "1", str(SOM / "mix.wav")
], check=True)
print(f"OK -> filme/som/mix.wav ({DUR:.2f}s) pronto!")
