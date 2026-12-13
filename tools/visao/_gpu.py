"""Base comum das ferramentas de visão e áudio (rodam em tools/ambientes/ferramentas, só na GPU).

Regra do repositório: nada pesado no processador. Se a GPU falhar, o erro sobe; não há troca para CPU.
- torch: importar antes do onnxruntime carrega as bibliotecas CUDA 12 que o onnxruntime-gpu usa.
- MediaPipe: num notebook com duas placas (Intel + NVIDIA) o EGL padrão não abre a NVIDIA; apontamos o fornecedor.
"""
from __future__ import annotations

import os
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
MODELOS = REPO / "tools" / "midia" / "modelos"
os.environ.setdefault("__EGL_VENDOR_LIBRARY_FILENAMES", "/usr/share/glvnd/egl_vendor.d/10_nvidia.json")
os.environ.setdefault("GLOG_minloglevel", "2")
os.environ.setdefault("TF_CPP_MIN_LOG_LEVEL", "3")


def torch_cuda():
    import torch
    if not torch.cuda.is_available():
        raise SystemExit("GPU indisponível (torch.cuda). Conserte o driver/CUDA; não rodamos no processador.")
    return torch


def onnx_gpu(modelo: Path):
    torch_cuda()  # carrega libcublas/libcudnn do CUDA 12
    import onnxruntime as ort
    s = ort.InferenceSession(str(modelo), providers=["CUDAExecutionProvider"])
    if "CUDAExecutionProvider" not in s.get_providers():
        raise SystemExit(f"onnxruntime não abriu a GPU para {modelo.name}")
    return s


def imagem_rgb(caminho):
    """Foto de arquivo costuma ser preto e branco (1 canal): converte para RGB de 3 canais."""
    import numpy as np
    from PIL import Image
    return np.ascontiguousarray(np.array(Image.open(caminho).convert("RGB")))
