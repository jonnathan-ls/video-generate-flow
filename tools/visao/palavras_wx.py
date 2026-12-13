#!/usr/bin/env python3
"""Tempo por palavra com WhisperX (BSD-2): Whisper ouve, depois um segundo modelo (wav2vec2 português,
Apache-2.0) "encaixa" cada palavra no som (alinhamento forçado). Mesmo contrato do align_words.py: o texto
do roteiro é a verdade, o áudio só dá os tempos; a saída é o mesmo words.json, então a legenda e as cenas
leem sem mudança. Usar quando a legenda ou a entrada de uma animação precisar cair na sílaba certa.

Uso: tools/ambientes/ferramentas/bin/python tools/visao/palavras_wx.py roteiro.md narration.wav words.json [--model medium]
"""
from __future__ import annotations

import argparse
import difflib
import json
import re
import sys
import unicodedata
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _gpu import torch_cuda  # noqa: E402


def norm(w: str) -> str:
    w = unicodedata.normalize("NFKD", w.lower())
    return re.sub(r"[^a-z0-9]", "", "".join(c for c in w if not unicodedata.combining(c)))


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("text", type=Path); ap.add_argument("audio", type=Path); ap.add_argument("out", type=Path)
    ap.add_argument("--model", default="medium")
    a = ap.parse_args(argv)
    torch_cuda()
    import whisperx
    script_words = re.sub(r"\[respiro[^\]]*\]", " ", a.text.read_text(encoding="utf-8"), flags=re.I).split()
    audio = whisperx.load_audio(str(a.audio))
    asr = whisperx.load_model(a.model, "cuda", compute_type="float16", language="pt")
    res = asr.transcribe(audio, batch_size=8, language="pt")
    del asr
    alin, meta = whisperx.load_align_model(language_code="pt", device="cuda")
    res = whisperx.align(res["segments"], alin, meta, audio, "cuda", return_char_alignments=False)
    heard = [w for w in res["word_segments"] if "start" in w]

    ref = [norm(w) for w in script_words]
    hyp = [norm(w["word"]) for w in heard]
    times: list = [None] * len(script_words)
    sm = difflib.SequenceMatcher(None, ref, hyp, autojunk=False)
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == "equal" or (tag == "replace" and i2 - i1 == j2 - j1):
            for k in range(i2 - i1):
                times[i1 + k] = (heard[j1 + k]["start"], heard[j1 + k]["end"])
        elif tag == "replace" and j2 > j1:
            s, e, n = heard[j1]["start"], heard[j2 - 1]["end"], i2 - i1
            for k in range(n):
                times[i1 + k] = (s + (e - s) * k / n, s + (e - s) * (k + 1) / n)
    for i, t in enumerate(times):
        if t is None:
            prev = next((times[j][1] for j in range(i - 1, -1, -1) if times[j]), 0.0)
            nxt = next((times[j][0] for j in range(i + 1, len(times)) if times[j]), prev + 0.3)
            times[i] = (prev, max(prev, nxt))
    words = [{"i": i, "word": w, "start": round(t[0], 3), "end": round(t[1], 3)}
             for i, (w, t) in enumerate(zip(script_words, times))]
    wer = 1 - sm.ratio()
    a.out.parent.mkdir(parents=True, exist_ok=True)
    a.out.write_text(json.dumps({"engine": f"whisperx/{a.model}+wav2vec2-pt", "werApprox": round(wer, 4),
                                 "words": words}, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{len(words)} palavras alinhadas · WER≈{wer:.1%} → {a.out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
