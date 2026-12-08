#!/usr/bin/env python3
"""Gera efeitos sonoros REAIS via Earshot (GPU) + trilha ambiente + mixagem da 1ª parte v2."""
from __future__ import annotations

import json
import subprocess
from pathlib import Path
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, filtfilt

SR = 48000
DUR = 79.22
N = int(round(DUR * SR))
BASE = Path("videos/2026-12-06-o-olhar-deles/parte1")
SOM = BASE / "som_v2"
SOM.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(20261207)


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


def ref_burst(dur=0.28, amp=0.55):
    n = int(dur * SR)
    t = np.linspace(0, dur, n, endpoint=False)
    env = (1 - np.exp(-t * 140)) * np.exp(-t * 9.0)
    return rng.standard_normal(n) * env * amp


scenes = [
    {"id": "C01", "start": 0.00, "end": 5.10, "kind": "scene"},
    {"id": "C02", "start": 5.10, "end": 23.60, "kind": "scene"},
    {"id": "C03", "start": 23.60, "end": 29.95, "kind": "scene"},
    {"id": "C04", "start": 29.95, "end": 54.65, "kind": "scene"},
    {"id": "C05", "start": 54.65, "end": 79.22, "kind": "scene"},
]

# Every animation event has an explicit English Earshot description + clear level!
events = [
    {"t": 1.40, "kind": "stroke", "reason": "word:acima", "note": "traço mel sobrancelha", "som": "a sharp pencil drawing a quick bold curve on paper", "som_ganho": 1.15},
    {"t": 3.14, "kind": "shutter", "reason": "word:lobos", "note": "corte dividido Lobo vs Cão", "som": "a crisp camera shutter click with paper snap", "som_ganho": 1.10},
    {"t": 5.52, "kind": "paper", "reason": "word:para", "note": "entra recorte anatômico", "som": "heavy textured paper sliding briskly onto a desk", "som_ganho": 1.15},
    {"t": 8.26, "kind": "stroke", "reason": "word:sobrancelha", "note": "marca-texto mel puxa sobrancelha", "som": "a thick marker highlighter swiping quickly across paper", "som_ganho": 1.20},
    {"t": 11.18, "kind": "whoosh", "reason": "word:ternura", "note": "transição para vídeo real do cão", "som": "a soft warm cinematic whoosh transition", "som_ganho": 1.05},
    {"t": 14.74, "kind": "pop", "reason": "word:Sabe", "note": "entra texto cinético 3 SEMANAS", "som": "a crisp wooden knock pop", "som_ganho": 1.10},
    {"t": 18.64, "kind": "stroke", "reason": "word:pote", "note": "pincelada risca 3 SEMANAS", "som": "a bold felt brush marker slashing fast across cardstock", "som_ganho": 1.25},
    {"t": 20.06, "kind": "stamp", "reason": "word:5", "note": "entra 5 MINUTOS e seta pro pote", "som": "a crisp rubber stamp hitting paper", "som_ganho": 1.15},
    {"t": 22.22, "kind": "click", "reason": "word:engenharia", "note": "linhas de engenharia travam", "som": "a crisp mechanical drafting click", "som_ganho": 1.10},
    {"t": 23.82, "kind": "paper", "reason": "word:erro", "note": "corte editorial O Erro Comum", "som": "a crisp magazine page turn", "som_ganho": 1.10},
    {"t": 29.05, "kind": "stroke", "reason": "word:petisco", "note": "risco forte corta chantagem", "som": "a heavy marker slashing briskly across thick paper", "som_ganho": 1.30},
    {"t": 30.36, "kind": "slap", "reason": "word:4", "note": "cartão PNAS cai na mesa", "som": "a thick newspaper clipping slapping flat onto a wooden desk", "som_ganho": 1.20},
    {"t": 31.30, "kind": "slap", "reason": "word:publicados", "note": "cartão Current Biology cai", "som": "a stiff magazine page slapping onto a table", "som_ganho": 1.15},
    {"t": 32.25, "kind": "slap", "reason": "word:de", "note": "cartão Science cai", "som": "a paper document dropping crisply onto a desk", "som_ganho": 1.15},
    {"t": 33.05, "kind": "stroke", "reason": "word:mostraram", "note": "marca-texto destaca os 4 estudos", "som": "a highlighter pen swiping across newsprint paper", "som_ganho": 1.20},
    {"t": 35.96, "kind": "paper", "reason": "word:Para", "note": "entra ilustração anatômica", "som": "a sketchbook page flipping with pencil stroke", "som_ganho": 1.10},
    {"t": 39.38, "kind": "bell", "reason": "word:abriram", "note": "circuito químico de ocitocina", "som": "a warm soft acoustic bell chime", "som_ganho": 1.05},
    {"t": 44.44, "kind": "rumble", "reason": "word:cientistas", "note": "scanner fMRI", "som": "a soft low rhythmic MRI machine pulse", "som_ganho": 1.00},
    {"t": 50.10, "kind": "bell", "reason": "word:que", "note": "núcleo caudado acende", "som": "a clear warm resonant chime", "som_ganho": 1.10},
    {"t": 53.25, "kind": "whoosh", "reason": "scene:C04@23.30", "note": "respiro naturalista", "som": "a gentle airy swell transition", "som_ganho": 1.00},
    {"t": 63.36, "kind": "key", "reason": "word:girar", "note": "chave girando na fechadura", "som": "a metal house key turning crisply in a door lock", "som_ganho": 1.20},
    {"t": 65.06, "kind": "whoosh", "reason": "word:Ele", "note": "corte para cão na janela", "som": "a quick soft cloth swish", "som_ganho": 1.05},
    {"t": 69.70, "kind": "swish", "reason": "word:rabo", "note": "arco para-brisa no rabo", "som": "a quick playful rubber windshield wiper swish", "som_ganho": 1.15},
    {"t": 72.80, "kind": "paper", "reason": "word:porta", "note": "porta abre e festa pela sala", "som": "a wooden front door latch clicking open", "som_ganho": 1.15},
]

(SOM / "scenes.json").write_text(json.dumps({"scenes": scenes}, ensure_ascii=False, indent=2))
(SOM / "events.json").write_text(json.dumps({"events": events}, ensure_ascii=False, indent=2))

# Reference level tracks for earshot_sfx.py
act_ref = np.zeros(N, dtype=np.float64)
for ev in events:
    add_sig(act_ref, ev["t"], ref_burst(0.28, 0.42), 1.0)
bed_ref = lp(rng.standard_normal(N), 380, order=2) * 0.012


def save_wav(path: Path, x: np.ndarray) -> None:
    x = np.clip(x, -0.98, 0.98)
    wavfile.write(path, SR, (x * 32767.0).astype(np.int16))


save_wav(SOM / "sfx_act.wav", act_ref)
save_wav(SOM / "sfx_bed.wav", bed_ref)

# Run REAL Earshot GPU SFX generator!
subprocess.run([
    ".venv/bin/python", "pipeline/audio/earshot_sfx.py",
    str(SOM / "sfx_act.wav"), str(SOM / "sfx_bed.wav"), str(SOM / "events.json")
], check=True)

# Load Earshot-generated SFX + existing warm music + voice
_, act_i16 = wavfile.read(SOM / "sfx_act.wav")
_, bed_i16 = wavfile.read(SOM / "sfx_bed.wav")
_, mus_i16 = wavfile.read(BASE / "som" / "musica.wav")
_, voz_i16 = wavfile.read(BASE / "voz" / "narration.wav")


def to_f(x):
    a = x.astype(np.float64) / 32768.0
    if a.ndim > 1:
        a = a.mean(axis=1)
    return a[:N] if len(a) >= N else np.pad(a, (0, N - len(a)))


voz = to_f(voz_i16)
act = to_f(act_i16)
bed = to_f(bed_i16)
mus = to_f(mus_i16)

# Mix with CLEAR, PUNCHY, AUDIBLE Earshot SFX (act * 0.72 so every card/slash/stamp/key is unmistakably heard!)
mix_raw = voz * 0.92 + act * 0.72 + bed * 0.70 + mus * 0.36
save_wav(SOM / "mix_raw.wav", mix_raw)

subprocess.run([
    "ffmpeg", "-y", "-loglevel", "error", "-i", str(SOM / "mix_raw.wav"),
    "-af", "loudnorm=I=-15.6:TP=-1.2:LRA=9:linear=true",
    "-ar", "48000", "-ac", "1", str(SOM / "mix.wav")
], check=True)
print("OK -> Earshot GPU SFX + mix_v2 prontos!")
