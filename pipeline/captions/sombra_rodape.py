#!/usr/bin/env python3
"""Gera a sombra suave do rodapé (PNG com transparência) que vai por baixo da legenda.

uso: python3 pipeline/captions/sombra_rodape.py <saida.png> [largura=1920] [altura=1080] [faixa=0.30] [forca=0.75]
Preto que sai de `forca` (opacidade) na borda de baixo até 0 a `faixa` da altura, com curva suave
(como o fundo dos controles do player do YouTube). Pedido do usuário em 2026-11-23.
Aplicar antes da legenda:  -filter_complex "[0:v][1:v]overlay=0:0,ass=legenda.ass:fontsdir=fonts"
"""
import subprocess, sys
import numpy as np

saida = sys.argv[1]
W = int(sys.argv[2]) if len(sys.argv) > 2 else 1920
H = int(sys.argv[3]) if len(sys.argv) > 3 else 1080
faixa = float(sys.argv[4]) if len(sys.argv) > 4 else 0.30
forca = float(sys.argv[5]) if len(sys.argv) > 5 else 0.75

y = np.arange(H, dtype=np.float32)
topo = H * (1 - faixa)
u = np.clip((y - topo) / (H - topo), 0, 1)
a = forca * (u * u * (3 - 2 * u)) ** 1.6          # smoothstep amaciado: começa invisível, escurece perto da borda
img = np.zeros((H, W, 4), np.uint8)
img[..., 3] = np.round(a * 255).astype(np.uint8)[:, None]
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", f"{W}x{H}", "-i", "-",
                "-frames:v", "1", saida], input=img.tobytes(), check=True)
print(saida)
