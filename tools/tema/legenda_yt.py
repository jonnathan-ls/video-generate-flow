#!/usr/bin/env python3
"""Fala de um vídeo do YouTube, com tempo: um só lugar para isso no repositório (insumo.py e ref_analyze.py usam).

1. Legenda do próprio YouTube (manual ou automática), uma língua exata por vez: pedir várias juntas dá HTTP 429
   (medido em 2026-11-22 e 2026-11-24). É de graça e leva segundos.
2. Sem legenda: baixa só o áudio e transcreve com Whisper na GPU (tools/gpu.py, ambiente .venv).

Uso direto: python3 tools/tema/legenda_yt.py <url>   → imprime "[m:ss] texto" por linha.
"""
from __future__ import annotations

import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
LINGUAS = ("pt-BR", "pt", "en")


def _srt(texto: str) -> list[tuple[float, str]]:
    falas, ult = [], ""
    for blk in re.split(r"\n\s*\n", texto):
        ln = [l for l in blk.strip().splitlines() if l.strip()]
        if len(ln) < 3 or "-->" not in ln[1]:
            continue
        h, m, s = ln[1].split("-->")[0].strip().replace(",", ".").split(":")
        txt = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", " ".join(ln[2:])).replace("&nbsp;", " ").replace("\\h", " ")).strip()
        if txt and txt != ult:  # a legenda automática repete a linha anterior a cada bloco
            falas.append((int(h) * 3600 + int(m) * 60 + float(s), txt)); ult = txt
    return falas


def legenda(url: str) -> list[tuple[float, str]]:
    with tempfile.TemporaryDirectory() as td:
        d = Path(td)
        for lang in LINGUAS:
            subprocess.run(["yt-dlp", "-q", "--no-playlist", "--skip-download", "--write-subs", "--write-auto-subs",
                            "--sub-langs", lang, "--convert-subs", "srt", "-o", str(d / "v.%(ext)s"), url],
                           capture_output=True, text=True)
            srt = next(d.glob("*.srt"), None)
            if srt:
                return _srt(srt.read_text(errors="ignore"))
    return []


def _whisper_local(audio: str) -> list[tuple[float, str]]:
    sys.path.insert(0, str(REPO / "tools"))
    from gpu import whisper
    import numpy as np  # áudio decodificado pelo ffmpeg: o leitor interno do faster-whisper quebra com o av deste .venv
    pcm = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", audio, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    segs, _ = whisper("medium").transcribe(np.frombuffer(pcm, np.float32), vad_filter=True)  # língua detectada: insumo pode ser em inglês
    return [(s.start, s.text.strip()) for s in segs if s.text.strip()]


def whisper(url: str) -> list[tuple[float, str]]:
    with tempfile.TemporaryDirectory() as td:
        subprocess.run(["yt-dlp", "-q", "--no-playlist", "-f", "ba", "-o", f"{td}/a.%(ext)s", url], check=True)
        audio = str(next(Path(td).glob("a.*")))
        r = subprocess.run([str(REPO / "tools/ambientes/principal/bin/python"), __file__, "--whisper", audio], capture_output=True, text=True)
        if r.returncode:
            raise RuntimeError(f"Whisper falhou: {r.stderr.strip()[-400:]}")
        return [tuple(x) for x in json.loads(r.stdout)]


def fala(url: str) -> tuple[list[tuple[float, str]], str]:
    """(falas, origem): origem é 'legenda do YouTube' ou 'Whisper medium (GPU)'."""
    f = legenda(url)
    return (f, "legenda do YouTube") if f else (whisper(url), "Whisper medium (GPU)")


def linhas(falas) -> list[str]:
    return [f"[{int(t // 60)}:{int(t % 60):02d}] {x}" for t, x in falas]


if __name__ == "__main__":
    if sys.argv[1:2] == ["--whisper"]:
        print(json.dumps(_whisper_local(sys.argv[2]), ensure_ascii=False))
    elif sys.argv[1:]:
        f, origem = fala(sys.argv[1])
        print(f"# origem: {origem}"); print("\n".join(linhas(f)))
    else:
        print(__doc__)
