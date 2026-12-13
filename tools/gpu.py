"""Whisper só na GPU (regra do repositório: nada pesado roda no processador).

Carrega as bibliotecas CUDA instaladas pelo pip (nvidia-cublas-cu12, nvidia-cudnn-cu12) antes do
faster-whisper, para não depender de LD_LIBRARY_PATH. Se a GPU falhar, o erro sobe: sem troca para CPU.
"""
from __future__ import annotations

import ctypes
import glob
import site


def _carrega_cuda() -> None:
    for sp in site.getsitepackages():
        for pad in ("cublas/lib/libcublasLt.so.12", "cublas/lib/libcublas.so.12", "cudnn/lib/libcudnn*.so.9"):
            for f in sorted(glob.glob(f"{sp}/nvidia/{pad}")):
                ctypes.CDLL(f, mode=ctypes.RTLD_GLOBAL)


def whisper(nome: str = "medium"):
    _carrega_cuda()
    from faster_whisper import WhisperModel
    return WhisperModel(nome, device="cuda", compute_type="int8_float16")
