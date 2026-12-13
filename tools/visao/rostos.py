#!/usr/bin/env python3
"""Onde estão as pessoas numa foto de arquivo: rostos (YuNet) e, opcional, corpo e pulsos (ViTPose++).

Para que serve: dar zoom ou mover a câmera até uma pessoa da foto sem cortar a cabeça, achar o ponto de
foco de um Ken Burns, reenquadrar 16:9 → 9:16. Acha ONDE está o rosto, nunca QUEM é: quem é vem da fonte
da foto em sources.md.

Como: YuNet (OpenCV Zoo, MIT) roda na GPU via onnxruntime-gpu, na foto inteira e em ladrilhos com
sobreposição (rosto pequeno de foto de grupo some quando a foto inteira é reduzida a 640 px). O corpo vem
do ViTPose++ (Apache-2.0, GPU), na caixa de pessoa estimada por rosto. MediaPipe foi testado e ficou de fora:
feito para UMA pessoa perto da câmera (achou zero na foto de grupo) e, no Linux, a GPU dele falha.

Uso (tools/ambientes/ferramentas):
  tools/ambientes/ferramentas/bin/python tools/visao/rostos.py foto.jpg saida.json [--corpo] [--previa previa.jpg]
Saída: {"largura", "altura", "rostos": [{"caixa": [x,y,w,h], "confianca", "olhos": [[x,y],[x,y]], "nariz",
        "boca": [[x,y],[x,y]], "corpo": {"pontos": {"pulso_d": [x,y,conf], ...17}, "caixa": [x,y,w,h]} }],
        "foco": [x,y] (centro do maior rosto)} — coordenadas em pixels da foto original.
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _gpu import MODELOS, imagem_rgb, onnx_gpu  # noqa: E402

LADO = 640  # o modelo 2023mar tem entrada fixa 640x640
YUNET = MODELOS / "face_detection_yunet_2023mar.onnx"


def _yunet(sess, rgb, limiar):
    """Uma passada do YuNet numa imagem qualquer (ajusta para 640 com borda). Devolve [x,y,w,h,score,10 kps]."""
    from PIL import Image
    h, w = rgb.shape[:2]
    esc = LADO / max(h, w)
    nw, nh = round(w * esc), round(h * esc)
    tela = np.zeros((LADO, LADO, 3), np.float32)
    tela[:nh, :nw] = np.asarray(Image.fromarray(rgb).resize((nw, nh), Image.BILINEAR), np.float32)
    x = tela[..., ::-1].transpose(2, 0, 1)[None].copy()  # BGR, NCHW, 0-255 (padrão do OpenCV)
    out = dict(zip([o.name for o in sess.get_outputs()], sess.run(None, {"input": x})))
    res = []
    for s in (8, 16, 32):
        cols = LADO // s
        cls, obj = out[f"cls_{s}"][0, :, 0], out[f"obj_{s}"][0, :, 0]
        sc = np.sqrt(np.clip(cls, 0, 1) * np.clip(obj, 0, 1))
        for i in np.nonzero(sc >= limiar)[0]:
            r, c = divmod(int(i), cols)
            b, k = out[f"bbox_{s}"][0, i], out[f"kps_{s}"][0, i]
            cx, cy = (c + b[0]) * s, (r + b[1]) * s
            bw, bh = np.exp(b[2]) * s, np.exp(b[3]) * s
            kp = [((c + k[2 * j]) * s, (r + k[2 * j + 1]) * s) for j in range(5)]
            v = [cx - bw / 2, cy - bh / 2, bw, bh, float(sc[i])] + [q for p in kp for q in p]
            res.append([float(q) / esc for q in v[:4]] + [float(v[4])] + [float(q) / esc for q in v[5:]])
    return res


def _nms(caixas, iou_max=0.3):
    caixas = sorted(caixas, key=lambda b: -b[4])
    fica = []
    for b in caixas:
        ok = True
        for f in fica:
            x1, y1 = max(b[0], f[0]), max(b[1], f[1])
            x2, y2 = min(b[0] + b[2], f[0] + f[2]), min(b[1] + b[3], f[1] + f[3])
            inter = max(0, x2 - x1) * max(0, y2 - y1)
            if inter / (b[2] * b[3] + f[2] * f[3] - inter + 1e-9) > iou_max:
                ok = False
                break
        if ok:
            fica.append(b)
    return fica


def detecta(rgb, limiar=0.6):
    sess = onnx_gpu(YUNET)
    h, w = rgb.shape[:2]
    caixas = _yunet(sess, rgb, limiar)
    # ladrilhos de ~2/3 do lado menor com 1/3 de sobreposição: rosto pequeno fica 2-3x maior para o modelo
    t = int(min(h, w) * 2 / 3)
    if t >= 2 * LADO // 3:
        passo = t // 2
        for y in range(0, max(1, h - t) + passo, passo):
            for x in range(0, max(1, w - t) + passo, passo):
                y0, x0 = min(y, h - t), min(x, w - t)
                for b in _yunet(sess, rgb[y0:y0 + t, x0:x0 + t], limiar):
                    b[0] += x0; b[1] += y0
                    for j in range(5):
                        b[5 + 2 * j] += x0; b[6 + 2 * j] += y0
                    caixas.append(b)
    return _nms(caixas)


PONTOS = ["nariz", "olho_e", "olho_d", "orelha_e", "orelha_d", "ombro_e", "ombro_d", "cotovelo_e", "cotovelo_d",
          "pulso_e", "pulso_d", "quadril_e", "quadril_d", "joelho_e", "joelho_d", "tornozelo_e", "tornozelo_d"]


def corpo(rgb, rostos):
    """17 pontos do corpo (ViTPose++, Apache-2.0, GPU) na caixa de pessoa estimada a partir de cada rosto
    (3 rostos de largura, 7 de altura para baixo). Os pulsos marcam onde estão as mãos.
    O MediaPipe ficaria aqui, mas no Linux a GPU dele falha na etapa dos pontos (medido em 2026-11-24)."""
    from PIL import Image
    from transformers import AutoProcessor, VitPoseForPoseEstimation
    from _gpu import torch_cuda
    torch = torch_cuda()
    nome = "usyd-community/vitpose-plus-base"
    proc = AutoProcessor.from_pretrained(nome)
    mod = VitPoseForPoseEstimation.from_pretrained(nome).cuda().eval()
    H, W = rgb.shape[:2]
    caixas = []
    for r in rostos:
        x, y, w, h = r["caixa"]
        x0, y0 = max(0, x - 1.5 * w), max(0, y - 0.6 * h)
        caixas.append([x0, y0, min(W, x + 2.5 * w) - x0, min(H, y + 7 * h) - y0])
    if not caixas:
        return
    ent = proc(Image.fromarray(rgb), boxes=[caixas], return_tensors="pt").to("cuda")
    with torch.no_grad():
        out = mod(**ent, dataset_index=torch.zeros(len(caixas), dtype=torch.long, device="cuda"))  # 0 = COCO
    res = proc.post_process_pose_estimation(out, boxes=[caixas])[0]
    for r, p in zip(rostos, res):
        pts = [[round(float(a), 1), round(float(b), 1), round(float(s), 2)] for (a, b), s in zip(p["keypoints"], p["scores"])]
        vis = [q for q in pts if q[2] > 0.4] or pts
        xs, ys = [q[0] for q in vis], [q[1] for q in vis]
        r["corpo"] = {"pontos": dict(zip(PONTOS, pts)),
                      "caixa": [round(min(xs)), round(min(ys)), round(max(xs) - min(xs)), round(max(ys) - min(ys))]}


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("foto"); ap.add_argument("saida")
    ap.add_argument("--corpo", action="store_true", help="17 pontos do corpo (ViTPose++) de cada pessoa")
    ap.add_argument("--limiar", type=float, default=0.6)
    ap.add_argument("--previa", help="jpg com as caixas desenhadas, para conferir")
    a = ap.parse_args(argv)
    rgb = imagem_rgb(a.foto)
    H, W = rgb.shape[:2]
    rostos = []
    for b in detecta(rgb, a.limiar):
        k = [[round(b[5 + 2 * j], 1), round(b[6 + 2 * j], 1)] for j in range(5)]
        rostos.append({"caixa": [round(v) for v in b[:4]], "confianca": round(b[4], 3),
                       "olhos": k[0:2], "nariz": k[2], "boca": k[3:5]})
    rostos.sort(key=lambda r: -r["caixa"][2] * r["caixa"][3])
    if a.corpo:
        corpo(rgb, rostos)
    foco = None
    if rostos:
        x, y, w, h = rostos[0]["caixa"]
        foco = [round(x + w / 2), round(y + h / 2)]
    Path(a.saida).write_text(json.dumps({"largura": W, "altura": H, "rostos": rostos, "foco": foco}, ensure_ascii=False))
    if a.previa:
        from PIL import Image, ImageDraw
        im = Image.fromarray(rgb); d = ImageDraw.Draw(im)
        for i, r in enumerate(rostos):
            x, y, w, h = r["caixa"]
            d.rectangle([x, y, x + w, y + h], outline=(255, 210, 0), width=3)
            d.text((x, y - 12), f"{i}:{r['confianca']:.2f}", fill=(255, 210, 0))
            if "corpo" in r:
                cx, cy, cw, ch = r["corpo"]["caixa"]
                d.rectangle([cx, cy, cx + cw, cy + ch], outline=(0, 200, 255), width=2)
        im.save(a.previa, quality=88)
    print(f"{len(rostos)} rostos{' (com corpo: ' + str(sum('corpo' in r for r in rostos)) + ')' if a.corpo else ''} → {a.saida}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
