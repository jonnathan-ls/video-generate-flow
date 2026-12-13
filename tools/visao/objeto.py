#!/usr/bin/env python3
"""Recorta QUALQUER coisa (tanque, avião, bandeira, documento, pessoa) com SAM 2.1 (Apache-2.0, código e pesos),
numa foto ou seguindo o objeto do começo ao fim de um vídeo de arquivo.

Você diz onde está o objeto com um ponto (--ponto X,Y) ou uma caixa (--caixa X,Y,W,H); pode vir do
rostos.py (caixa do corpo) ou do olho do diretor de arte na folha de quadros.

Uso:
  foto:  tools/ambientes/ferramentas/bin/python tools/visao/objeto.py foto.jpg mascara.png --ponto 960,700
  vídeo: tools/ambientes/ferramentas/bin/python tools/visao/objeto.py clipe.mp4 pasta_mascaras/ --caixa 100,200,300,150 [--quadro 0]
Saída: PNG em tons de cinza (branco = objeto); no vídeo, um PNG por quadro (000000.png ...), mesmo fps do clipe.
"""
from __future__ import annotations

import argparse
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _gpu import imagem_rgb, torch_cuda  # noqa: E402

MODELO = "facebook/sam2.1-hiera-small"


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("entrada"); ap.add_argument("saida")
    ap.add_argument("--ponto"); ap.add_argument("--caixa"); ap.add_argument("--quadro", type=int, default=0)
    a = ap.parse_args(argv)
    if not (a.ponto or a.caixa):
        ap.error("diga onde está o objeto: --ponto X,Y ou --caixa X,Y,W,H")
    torch = torch_cuda()
    from PIL import Image
    pts = np.array([[float(v) for v in a.ponto.split(",")]]) if a.ponto else None
    lab = np.array([1]) if a.ponto else None
    box = None
    if a.caixa:
        x, y, w, h = [float(v) for v in a.caixa.split(",")]
        box = np.array([x, y, x + w, y + h])
    video = Path(a.entrada).suffix.lower() in (".mp4", ".mov", ".mkv", ".webm")
    with torch.inference_mode(), torch.autocast("cuda", dtype=torch.bfloat16):
        if not video:
            from sam2.sam2_image_predictor import SAM2ImagePredictor
            pred = SAM2ImagePredictor.from_pretrained(MODELO, device="cuda")
            pred.set_image(imagem_rgb(a.entrada))
            masks, scores, _ = pred.predict(point_coords=pts, point_labels=lab, box=box, multimask_output=box is None)
            m = masks[int(np.argmax(scores))]
            Image.fromarray((m > 0).astype(np.uint8) * 255).save(a.saida)
            print(f"máscara ({float(scores.max()):.2f} de confiança, {(m > 0).mean():.1%} da imagem) → {a.saida}")
            return 0
        from sam2.sam2_video_predictor import SAM2VideoPredictor
        out = Path(a.saida); out.mkdir(parents=True, exist_ok=True)
        with tempfile.TemporaryDirectory() as td:
            # o SAM 2 lê uma pasta de JPEGs; decodificação na GPU (NVDEC)
            subprocess.run(["ffmpeg", "-loglevel", "error", "-hwaccel", "cuda", "-i", a.entrada, "-q:v", "2",
                            "-start_number", "0", f"{td}/%06d.jpg"], check=True)
            pred = SAM2VideoPredictor.from_pretrained(MODELO, device="cuda")
            st = pred.init_state(video_path=td)
            pred.add_new_points_or_box(st, frame_idx=a.quadro, obj_id=1, points=pts, labels=lab, box=box)
            n = 0
            for rev in (False, True):  # segue para frente e para trás a partir do quadro marcado
                for fi, _, logits in pred.propagate_in_video(st, start_frame_idx=a.quadro, reverse=rev):
                    m = (logits[0, 0] > 0).cpu().numpy().astype(np.uint8) * 255
                    Image.fromarray(m).save(out / f"{fi:06d}.png"); n += 1
        print(f"{len(list(out.glob('*.png')))} máscaras → {out}/")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
