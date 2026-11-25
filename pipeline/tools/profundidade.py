#!/usr/bin/env python3
"""Profundidade de uma foto (Depth Anything V2 **Small**, Apache-2.0) e, opcional, um parallax 2.5D de prévia.

Para que serve: foto de arquivo parada ganha movimento de câmera de cena inteira (perto mexe mais que longe),
o que o usuário pede no lugar de recorte sobre foto parada. Base, Large e Giant são CC-BY-NC: PROIBIDOS.

Uso: .venv-ferramentas/bin/python pipeline/tools/profundidade.py foto.jpg mapa.png [--video previa.mp4 --seg 6
     --foco X,Y --amp 0.035]
  mapa.png: 16 bits, claro = perto. É o que a cena 3D (three.js, deslocamento por mapa) ou o HyperFrames leem.
  --video: prévia de parallax na GPU (torch grid_sample + h264_nvenc): câmera desliza e aproxima do --foco
           (ex.: o "foco" do rostos.py). Amplitude em fração da largura.
"""
from __future__ import annotations

import argparse
import subprocess
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _gpu import imagem_rgb, torch_cuda  # noqa: E402

MODELO = "depth-anything/Depth-Anything-V2-Small-hf"


def mapa(rgb, torch):
    from PIL import Image
    from transformers import AutoImageProcessor, AutoModelForDepthEstimation
    proc = AutoImageProcessor.from_pretrained(MODELO)
    mod = AutoModelForDepthEstimation.from_pretrained(MODELO).cuda().eval()
    ent = proc(images=Image.fromarray(rgb), return_tensors="pt").to("cuda")
    with torch.no_grad():
        d = mod(**ent).predicted_depth[None]
    d = torch.nn.functional.interpolate(d, size=rgb.shape[:2], mode="bicubic", align_corners=False)[0, 0]
    d = (d - d.min()) / (d.max() - d.min() + 1e-6)  # 0 = longe, 1 = perto (o modelo dá disparidade)
    return d


def video(rgb, d, saida, seg, foco, amp, torch, fps=30):
    H, W = rgb.shape[:2]
    W2, H2 = W - W % 2, H - H % 2
    img = torch.from_numpy(rgb).cuda().permute(2, 0, 1)[None].float() / 255
    dd = d[None, None]
    ys, xs = torch.meshgrid(torch.linspace(-1, 1, H, device="cuda"), torch.linspace(-1, 1, W, device="cuda"), indexing="ij")
    fx, fy = (2 * foco[0] / W - 1, 2 * foco[1] / H - 1) if foco else (0.0, 0.0)
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W2}x{H2}",
                           "-r", str(fps), "-i", "-", "-c:v", "h264_nvenc", "-preset", "p5", "-cq", "19",
                           "-pix_fmt", "yuv420p", str(saida)], stdin=subprocess.PIPE)
    n = int(seg * fps)
    for i in range(n):
        t = i / (n - 1)
        e = t * t * (3 - 2 * t)  # suave no começo e no fim
        zoom = 1 + 2 * amp + 0.10 * e  # margem: o deslocamento máximo nunca mostra a borda
        cx, cy = fx * 0.6 * e, fy * 0.6 * e
        dx = amp * 2 * (e - 0.5)  # a câmera desliza na horizontal
        gx = cx + (xs - cx) / zoom - dx * (dd[0, 0] - 0.5)
        gy = cy + (ys - cy) / zoom
        quadro = torch.nn.functional.grid_sample(img, torch.stack([gx, gy], -1)[None], mode="bilinear",
                                                 padding_mode="border", align_corners=True)
        ff.stdin.write((quadro[0, :, :H2, :W2].clamp(0, 1) * 255).byte().permute(1, 2, 0).contiguous().cpu().numpy().tobytes())
    ff.stdin.close()
    ff.wait()


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("foto"); ap.add_argument("mapa")
    ap.add_argument("--video"); ap.add_argument("--seg", type=float, default=6)
    ap.add_argument("--foco"); ap.add_argument("--amp", type=float, default=0.035)
    a = ap.parse_args(argv)
    torch = torch_cuda()
    from PIL import Image
    rgb = imagem_rgb(a.foto)
    d = mapa(rgb, torch)
    Image.fromarray((d.cpu().numpy() * 65535).astype(np.uint16)).save(a.mapa)
    if a.video:
        foco = [float(v) for v in a.foco.split(",")] if a.foco else None
        video(rgb, d, a.video, a.seg, foco, a.amp, torch)
    print(f"mapa → {a.mapa}" + (f" · prévia → {a.video}" if a.video else ""))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
