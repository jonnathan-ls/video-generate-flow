#!/usr/bin/env python3
"""Narração PT-BR com Kokoro (kokoro-onnx, pesos Apache-2.0).

Gera uma tomada por parágrafo (parágrafos separados por linha em branco), apara o silêncio
das bordas, insere pausas fixas entre parágrafos e escreve:
  <out>/narration.wav      áudio completo, 24 kHz mono
  <out>/manifest.json      tempos de cada parágrafo e de cada respiro (base do scenes.json)

Respiro: `[respiro 5]` ou `[respiro 5 | a bomba explode]` em qualquer ponto do texto (no meio do
parágrafo ou numa linha sozinha) vira N segundos sem voz, no lugar da pausa normal. É onde a imagem e
o som contam sozinhos (régua: knowledge/referencias/externas/ampulheta-primeira-guerra.md).

Uso:
  tools/ambientes/principal/bin/python tools/audio/kokoro_tts.py texto.md saida/ --voice pm_alex --speed 1.0
"""
from __future__ import annotations

import argparse
import json
import os
import re
from pathlib import Path

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

REPO = Path(__file__).resolve().parents[2]
MODEL_DIR = REPO / "tools" / "modelos" / "kokoro"
PAUSE_S = 0.55          # pausa entre parágrafos
EDGE_DB = -42           # limiar de silêncio relativo ao pico
RESPIRO = re.compile(r"\[respiro\s+([\d.,]+)\s*(?:s\b)?\s*(?:\|\s*([^\]]*))?\]", re.I)


def strip_marks(text: str) -> str:
    """Texto falado: sem marcas de respiro (o align_words usa a mesma função)."""
    return re.sub(r"\s+", " ", RESPIRO.sub(" ", text)).strip()


def pieces(text: str) -> list[tuple[str, float | None, str]]:
    """[(trecho falado, respiro depois em s ou None, nota do respiro)]."""
    out, pos = [], 0
    for m in RESPIRO.finditer(text):
        out.append((text[pos:m.start()].strip(), float(m.group(1).replace(",", ".")), (m.group(2) or "").strip()))
        pos = m.end()
    out.append((text[pos:].strip(), None, ""))
    return out


def trim(audio: np.ndarray, sr: int) -> np.ndarray:
    peak = float(np.max(np.abs(audio))) or 1.0
    active = np.flatnonzero(np.abs(audio) > peak * 10 ** (EDGE_DB / 20))
    if not len(active):
        return audio
    return audio[max(0, active[0] - int(0.02 * sr)): active[-1] + int(0.08 * sr)]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("text", type=Path)
    ap.add_argument("out", type=Path)
    ap.add_argument("--voice", default="pm_alex")
    ap.add_argument("--speed", type=float, default=1.0)
    ap.add_argument("--pause", type=float, default=PAUSE_S, help="pausa entre parágrafos (s)")
    a = ap.parse_args()
    if not 0.7 <= a.speed <= 1.3:
        ap.error("velocidade fora de 0,7–1,3")

    paragraphs = [re.sub(r"\s+", " ", p).strip()
                  for p in re.split(r"\n\s*\n", a.text.read_text(encoding="utf-8")) if p.strip()]
    if not paragraphs:
        ap.error("texto vazio")

    # só GPU (regra do repositório): sem CUDA o programa para em vez de cair no processador
    import onnxruntime as ort
    ort.preload_dlls()
    os.environ["ONNX_PROVIDER"] = "CUDAExecutionProvider"
    tts = Kokoro(str(MODEL_DIR / "kokoro-v1.0.onnx"), str(MODEL_DIR / "voices-v1.0.bin"))
    if "CUDAExecutionProvider" not in tts.sess.get_providers():
        raise SystemExit("Kokoro sem GPU: confira onnxruntime-gpu e as bibliotecas nvidia-* no .venv")
    if a.voice not in tts.get_voices() or not a.voice.startswith("p"):
        ap.error(f"voz inválida para PT-BR: {a.voice}. Opções: "
                 + ", ".join(v for v in tts.get_voices() if v.startswith("p")))

    a.out.mkdir(parents=True, exist_ok=True)
    chunks, items, resp, t, sr = [], [], [], 0.0, 24000
    for i, p in enumerate(paragraphs):
        start = t
        for said, breath, note in pieces(p):
            if said:
                audio, sr = tts.create(said, voice=a.voice, speed=a.speed, lang="pt-br")
                audio = trim(audio, sr)
                chunks.append(audio)
                t += len(audio) / sr
            if breath is not None:
                if not said and resp and abs(resp[-1]["end"] - t) < 1e-6:
                    resp[-1]["end"] = round(resp[-1]["end"] + breath, 3)   # dois respiros seguidos somam
                else:
                    resp.append({"start": round(t, 3), "end": round(t + breath, 3), "note": note})
                chunks.append(np.zeros(int(breath * sr), dtype=np.float32))
                t += breath
        if strip_marks(p):
            items.append({"index": len(items), "text": strip_marks(p), "start": round(start, 3), "end": round(t, 3)})
        ends_in_breath = re.search(RESPIRO.pattern + r"\s*$", p, re.I) is not None
        if i < len(paragraphs) - 1 and not ends_in_breath:   # o respiro no fim do parágrafo substitui a pausa
            chunks.append(np.zeros(int(a.pause * sr), dtype=np.float32))
            t += a.pause

    full = np.concatenate(chunks)
    sf.write(a.out / "narration.wav", full, sr)
    manifest = {"engine": "kokoro-onnx", "model": "kokoro-v1.0", "license": "Apache-2.0",
                "voice": a.voice, "speed": a.speed, "sampleRate": sr,
                "duration": round(len(full) / sr, 3), "paragraphs": items, "respiros": resp}
    (a.out / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    words = sum(len(strip_marks(p).split()) for p in paragraphs)
    talk = manifest["duration"] - sum(r["end"] - r["start"] for r in resp)
    print(f"{a.voice}: {manifest['duration']:.1f}s · {words} palavras · {words / talk * 60:.0f} WPM falando · "
          f"{len(resp)} respiros ({sum(r['end'] - r['start'] for r in resp):.1f}s)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
