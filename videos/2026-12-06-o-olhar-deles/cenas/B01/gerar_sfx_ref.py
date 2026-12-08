#!/usr/bin/env python3
"""Gera faixas de referência (sfx_act.wav e sfx_bed.wav) a partir de sfx_events.json
para alimentar o motor oficial do repositório:
  1) pipeline/audio/earshot_sfx.py
  2) pipeline/audio/mix_auto.py
  3) pipeline/audio/mixagem.py
"""
from __future__ import annotations

import json
from pathlib import Path
import numpy as np
import soundfile as sf
from scipy.signal import butter, filtfilt

SR = 48000
B01 = Path("videos/2026-12-06-o-olhar-deles/cenas/B01")
SOM = B01 / "som"
SOM.mkdir(parents=True, exist_ok=True)

QUIET = {"ambient", "silence", "label", "pin", "paper", "sweep", "whoosh", "stroke"}


def lp(x: np.ndarray, cutoff: float, order: int = 3) -> np.ndarray:
    b, a = butter(order, min(cutoff / (SR / 2), 0.99), btype="low")
    return filtfilt(b, a, x)


def add_burst(buf: np.ndarray, t0: float, dur: float, amp: float, rng: np.random.Generator) -> None:
    i0 = int(round(t0 * SR))
    n = int(round(dur * SR))
    tt = np.linspace(0, dur, n, endpoint=False)
    env = (1.0 - np.exp(-tt * 140.0)) * np.exp(-tt * 9.5)
    sig = rng.standard_normal(n) * env * amp
    if i0 < 0:
        sig = sig[-i0:]
        i0 = 0
    i1 = min(len(buf), i0 + len(sig))
    if i1 > i0:
        buf[i0:i1] += sig[: i1 - i0]


def main() -> None:
    fx = json.loads((B01 / "sfx_events.json").read_text(encoding="utf-8"))
    voz, sr_v = sf.read(B01 / "voz/voz.wav")
    assert sr_v == SR
    N = len(voz)
    dur = N / SR
    fx["duration"] = round(dur, 3)

    # Moldar leito: suave sob fala e vivo (~-12 dB da fala) nos dois respiros (31.3-33.1 e 60.58-63.08)
    fx["leito_env"] = [
        [0.0, 0.55, 0.30],
        [30.9, 0.55, 0.30],
        [31.3, 1.35, 0.05],
        [33.1, 1.35, 0.05],
        [33.6, 0.55, 0.30],
        [60.2, 0.55, 0.30],
        [60.6, 1.45, 0.02],
        [63.1, 1.45, 0.02],
        [63.6, 0.55, 0.25],
        [round(dur, 2), 0.55, 0.25],
    ]
    (SOM / "sfx.events.json").write_text(json.dumps(fx, ensure_ascii=False, indent=2), encoding="utf-8")

    rng = np.random.default_rng(20261207)
    act = np.zeros(N, dtype=np.float64)
    bed = lp(rng.standard_normal(N), 480.0, order=2) * 0.14

    # Eleva suavemente o leito de referência nos respiros (garante F10 ~-11 a -14 dB da fala, nunca silêncio!)
    for a, b in [(31.1, 33.2), (60.4, 63.2)]:
        i0, i1 = int(a * SR), min(N, int(b * SR))
        bed[i0:i1] *= 2.8

    for e in fx["events"]:
        t = float(e["t"])
        kind = e["kind"]
        if kind in QUIET:
            add_burst(bed, t, 0.32, 0.16, rng)
        else:
            if abs(t - 31.5) < 0.2:
                amp = 0.14  # Respiro 1 sereno (~-14 dB da fala)
            else:
                amp = 0.22 if kind in ("stamp", "slap", "bell") else 0.19
            add_burst(act, t, 0.28, amp, rng)

    sf.write(SOM / "sfx_act.wav", np.clip(act, -0.95, 0.95), SR, subtype="PCM_16")
    sf.write(SOM / "sfx_bed.wav", np.clip(bed, -0.95, 0.95), SR, subtype="PCM_16")
    print(f"Faixas de referência prontas ({dur:.2f}s, {len(fx['events'])} eventos) -> {SOM}")


if __name__ == "__main__":
    main()
