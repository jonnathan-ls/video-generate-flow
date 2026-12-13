#!/usr/bin/env python3
"""Separa um áudio em camadas com Demucs (htdemucs, MIT, código e pesos): voz e o resto, ou voz, bateria,
baixo e outros.

Para que serve: limpar som de arquivo (discurso histórico com música por cima), estudar a música e o som de
um vídeo de referência sem a narração, medir quanto efeito e música há sob a voz de um concorrente.
Nunca para reaproveitar música ou voz de terceiros no nosso vídeo (Content ID e direitos autorais).

Uso: tools/ambientes/ferramentas/bin/python tools/visao/separa_audio.py entrada.(wav|mp3|mp4) pasta_saida/ [--4]
Saída: pasta_saida/vocals.wav + no_vocals.wav (padrão) ou vocals/drums/bass/other.wav (--4).
"""
from __future__ import annotations

import argparse
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _gpu import torch_cuda  # noqa: E402


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("entrada"); ap.add_argument("saida")
    ap.add_argument("--4", dest="quatro", action="store_true", help="voz, bateria, baixo e outros")
    a = ap.parse_args(argv)
    torch_cuda()
    out = Path(a.saida); out.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as td:
        cmd = [sys.executable, "-m", "demucs", "-n", "htdemucs", "-d", "cuda", "-o", td, a.entrada]
        if not a.quatro:
            cmd[3:3] = ["--two-stems", "vocals"]
        subprocess.run(cmd, check=True)
        for f in Path(td).rglob("*.wav"):
            shutil.move(str(f), out / f.name)
    print("camadas → " + ", ".join(sorted(p.name for p in out.glob("*.wav"))))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
