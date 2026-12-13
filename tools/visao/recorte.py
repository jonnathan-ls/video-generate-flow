#!/usr/bin/env python3
"""Separa a pessoa (ou o objeto principal) do fundo com BEN2 (MIT, código e pesos). Sai PNG com transparência.

Para que serve: thumbnail com "pessoa grande" sobre cenário, texto ou mapa atrás de uma figura de arquivo,
escurecer só o fundo para destacar alguém. Sozinho, recorte sobre foto parada vira "PowerPoint"
(feedback do usuário): combine com movimento da cena inteira (profundidade.py) ou com a câmera do estilo.

Uso: tools/ambientes/ferramentas/bin/python tools/visao/recorte.py foto.jpg saida.png [--fundo-escuro escuro.jpg]
  --fundo-escuro: também grava a foto com o fundo a 35% de brilho (a pessoa intacta).
"""
from __future__ import annotations

import argparse
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _gpu import torch_cuda  # noqa: E402


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("foto"); ap.add_argument("saida")
    ap.add_argument("--fundo-escuro")
    a = ap.parse_args(argv)
    torch = torch_cuda()
    from ben2 import BEN_Base
    from PIL import Image
    mod = BEN_Base.from_pretrained("PramaLLC/BEN2").to("cuda").eval()
    foto = Image.open(a.foto).convert("RGB")
    with torch.no_grad():
        rgba = mod.inference(foto, refine_foreground=False)
    rgba.save(a.saida)
    if a.fundo_escuro:
        escuro = Image.eval(foto, lambda v: int(v * 0.35))
        Image.composite(foto, escuro, rgba.getchannel("A")).convert("RGB").save(a.fundo_escuro, quality=92)
    print(f"recorte → {a.saida}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
