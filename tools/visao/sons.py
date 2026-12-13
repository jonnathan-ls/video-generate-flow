#!/usr/bin/env python3
"""Busca de efeito sonoro por descrição em texto com CLAP (LAION, pesos Apache-2.0, via transformers).

Para que serve: com uma biblioteca de sons de licença livre (CC0, Biblioteca de Áudio do YouTube) numa pasta,
o roteiro diz "porta de ferro batendo" e o CLAP devolve os arquivos mais parecidos. Também confere se um som
gerado "soa como" o que a cena pede (nota de 0 a 1 por descrição).

Uso:
  índice: tools/ambientes/ferramentas/bin/python tools/visao/sons.py indexa media/sons/   (grava media/sons/.clap.npz)
  busca:  tools/ambientes/ferramentas/bin/python tools/visao/sons.py busca media/sons/ "porta de ferro batendo" [--n 5]
  nota:   tools/ambientes/ferramentas/bin/python tools/visao/sons.py nota arquivo.wav "explosão distante" "chuva"
O CLAP foi treinado em inglês: descrições em inglês acertam mais (o comando avisa se a frase parece português).
"""
from __future__ import annotations

import argparse
import subprocess
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _gpu import torch_cuda  # noqa: E402

MODELO = "laion/clap-htsat-unfused"  # 6/6 certos no teste de 2026-11-24; o larger_clap_general errou quase tudo
EXT = {".wav", ".mp3", ".ogg", ".flac", ".m4a", ".aif", ".aiff"}
SR = 48000


def _carrega():
    torch = torch_cuda()
    from transformers import ClapModel, ClapProcessor
    return torch, ClapProcessor.from_pretrained(MODELO), ClapModel.from_pretrained(MODELO, dtype=torch.float16).cuda().eval()  # meia precisão: cabe ao lado de outro render


def _audio(p: Path, seg=10.0):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(p), "-t", str(seg), "-ac", "1", "-ar", str(SR),
                          "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32)


def _emb_audio(torch, proc, mod, arqs):
    out = []
    for i in range(0, len(arqs), 8):
        lote = [_audio(p) for p in arqs[i:i + 8]]
        ent = proc.feature_extractor(lote, sampling_rate=SR, return_tensors="pt").to("cuda")  # sem padding=True: ele troca o "repeatpad" do CLAP
        ent["input_features"] = ent["input_features"].half()
        with torch.no_grad():
            e = mod.get_audio_features(**ent)
        out.append(torch.nn.functional.normalize(e.float(), dim=-1).cpu().numpy())
    return np.concatenate(out)


def _emb_texto(torch, proc, mod, textos):
    if any(c in "ãõçáéíóúâê" for t in textos for c in t.lower()):
        print("aviso: o CLAP entende melhor descrição em inglês", file=sys.stderr)
    ent = proc.tokenizer(textos, return_tensors="pt", padding=True).to("cuda")
    with torch.no_grad():
        e = mod.get_text_features(**ent)
    return torch.nn.functional.normalize(e.float(), dim=-1).cpu().numpy()


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("acao", choices=["indexa", "busca", "nota"]); ap.add_argument("alvo"); ap.add_argument("textos", nargs="*")
    ap.add_argument("--n", type=int, default=5)
    a = ap.parse_args(argv)
    torch, proc, mod = _carrega()
    alvo = Path(a.alvo)
    if a.acao == "nota":
        ea, et = _emb_audio(torch, proc, mod, [alvo]), _emb_texto(torch, proc, mod, a.textos)
        for t, s in sorted(zip(a.textos, (et @ ea.T)[:, 0]), key=lambda x: -x[1]):
            print(f"{s:.3f}  {t}")
        return 0
    idx = alvo / ".clap.npz"
    if a.acao == "indexa" or not idx.exists():
        arqs = sorted(p for p in alvo.rglob("*") if p.suffix.lower() in EXT)
        if not arqs:
            raise SystemExit(f"nenhum áudio em {alvo}")
        np.savez(idx, emb=_emb_audio(torch, proc, mod, arqs), arqs=np.array([str(p.relative_to(alvo)) for p in arqs]))
        print(f"{len(arqs)} sons indexados → {idx}")
        if a.acao == "indexa":
            return 0
    z = np.load(idx)
    for t, et in zip(a.textos, _emb_texto(torch, proc, mod, a.textos)):
        s = z["emb"] @ et
        print(f"\n{t}")
        for i in np.argsort(-s)[:a.n]:
            print(f"  {s[i]:.3f}  {z['arqs'][i]}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
