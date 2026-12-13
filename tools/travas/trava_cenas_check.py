#!/usr/bin/env python3
"""Trava de cenas aprovadas: o que o usuário aprovou não muda sem ele pedir.

Por quê: o loop de revisão vinha de consertar uma cena e estragar outra já aprovada sem ninguém ver
(diagnóstico 2026-12-07, arquivado em ../ai-youtube-channel-arquivo/media-arquivo/limpeza-2026-12-07/catalogo/diagnostico-edicao.html). O autor de referência trava as cenas
aprovadas no app de revisão e só mexe no que recebeu feedback (ref: 81Wyc063P3w, dica 7).

Como funciona: ao aprovar, grava em <bloco>/locks.json uma miniatura cinza (64x36) de 3 quadros de cada
cena (25 %, 50 % e 75 % do tempo dela) tirada do vídeo renderizado, mais o hash das entradas do bloco.
Depois de qualquer novo render, `verificar` tira os mesmos quadros do vídeo novo e compara.

Uso:
  trava_cenas_check.py aprovar  <bloco> C01 C02 ... [--video X] --por "frase do usuário no chat"
  trava_cenas_check.py verificar <bloco> [--video X]       (sai 1 se uma cena travada mudou)
  trava_cenas_check.py liberar  <bloco> C03 --motivo "pedido do usuário: ..."   (destrava 1 cena)
  trava_cenas_check.py liberar-render <bloco> --por "mesa"  (prévia conferida; libera o render completo)
  trava_cenas_check.py status   <bloco>
Vídeo padrão: <bloco>/video_raw.mp4 (último render bruto).
"""
from __future__ import annotations

import argparse
import base64
import datetime as dt
import hashlib
import json
import subprocess
import sys
from pathlib import Path

# Limiar técnico (não é regra de conteúdo): diferença média por pixel na miniatura cinza 0–255.
# Medido em 2026-12-07 no B01 (video_raw.mp4): mesmo quadro em dois arquivos do mesmo render = 0,00;
# quadro vizinho (1/30 s, folga de tempo de um render novo) = 0,62–0,93; 1 s depois = 5,3–9,3.
# O limite fica logo acima da folga de 1 quadro: pega troca de elemento, texto ou enquadramento.
LIMIAR = 1.5
TW, TH = 64, 36
ENTRADAS = ["scene.html", "overrides.json", "scenes.json", "voz/voz.wav"]


def _agora() -> str:
    return dt.datetime.now().isoformat(timespec="seconds")


def _sha(p: Path) -> str | None:
    return hashlib.sha1(p.read_bytes()).hexdigest()[:16] if p.exists() else None


def hashes_entradas(b: Path) -> dict:
    out = {e: _sha(b / e) for e in ENTRADAS}
    for c in sorted((b / "clips").glob("*.mp4")) if (b / "clips").exists() else []:
        out[f"clips/{c.name}"] = _sha(c)
    return out


def miniatura(video: Path, t: float) -> bytes:
    r = subprocess.run(["ffmpeg", "-loglevel", "error", "-ss", f"{t:.3f}", "-i", str(video), "-frames:v", "1",
                        "-vf", f"scale={TW}:{TH}:flags=area,format=gray", "-f", "rawvideo", "-"],
                       capture_output=True, check=True).stdout
    if len(r) != TW * TH:
        raise RuntimeError(f"quadro vazio em {t:.2f} s de {video}")
    return r


def diff(a: bytes, b: bytes) -> float:
    return sum(abs(x - y) for x, y in zip(a, b)) / len(a)


def cenas(b: Path) -> dict:
    d = json.loads((b / "scenes.json").read_text())
    return {s["id"]: (float(s["start"]), float(s["end"])) for s in d["scenes"]}


def ler(b: Path) -> dict:
    p = b / "locks.json"
    return json.loads(p.read_text()) if p.exists() else {"bloco": b.name, "cenas": {}, "previa_liberada": None, "historico": []}


def gravar(b: Path, d: dict) -> None:
    (b / "locks.json").write_text(json.dumps(d, ensure_ascii=False, indent=1))


def tempos(t0: float, t1: float) -> list[float]:
    return [round(t0 + (t1 - t0) * f, 3) for f in (0.25, 0.5, 0.75)]


def aprovar(b: Path, ids: list[str], video: Path, por: str) -> int:
    if not por.strip():
        print("faltou --por com a frase do usuário", file=sys.stderr)
        return 2
    cs, d = cenas(b), ler(b)
    ent = hashes_entradas(b)
    for i in ids:
        if i not in cs:
            print(f"cena {i} não existe em scenes.json", file=sys.stderr)
            return 2
        t0, t1 = cs[i]
        d["cenas"][i] = {"t0": t0, "t1": t1, "quando": _agora(), "por": por, "video": video.name,
                         "quadros": {str(t): base64.b64encode(miniatura(video, t)).decode() for t in tempos(t0, t1)}}
    d["entradas"] = ent
    d["historico"].append({"quando": _agora(), "acao": "aprovar", "cenas": ids, "por": por})
    gravar(b, d)
    print(f"travadas em {b.name}: {', '.join(ids)}")
    return 0


def verificar(b: Path, video: Path) -> int:
    d = ler(b)
    if not d["cenas"]:
        print(f"{b.name}: nenhuma cena travada")
        return 0
    if not video.exists():
        print(f"FAIL {b.name}: vídeo {video.name} não existe para conferir as cenas travadas")
        return 1
    ruim = []
    for i, c in sorted(d["cenas"].items()):
        pior = max(diff(base64.b64decode(q), miniatura(video, float(t))) for t, q in c["quadros"].items())
        status = "ok" if pior <= LIMIAR else "MUDOU"
        print(f"  {i} ({c['t0']:.2f}–{c['t1']:.2f} s): diferença {pior:.2f} (limite {LIMIAR}) {status}")
        if pior > LIMIAR:
            ruim.append(i)
    mud = [k for k, v in hashes_entradas(b).items() if d.get("entradas", {}).get(k) != v]
    if mud:
        print(f"  entradas alteradas desde a aprovação: {', '.join(mud)}")
    if ruim:
        print(f"FAIL {b.name}: cena aprovada mudou sem pedido: {', '.join(ruim)} "
              f"(desfazer, ou liberar com --motivo citando o pedido do usuário)")
        return 1
    print(f"PASS {b.name}: {len(d['cenas'])} cenas travadas iguais")
    return 0


def liberar(b: Path, ids: list[str], motivo: str) -> int:
    if not motivo.strip():
        print("faltou --motivo com o pedido do usuário", file=sys.stderr)
        return 2
    d = ler(b)
    for i in ids:
        d["cenas"].pop(i, None)
    d["historico"].append({"quando": _agora(), "acao": "liberar", "cenas": ids, "motivo": motivo})
    gravar(b, d)
    print(f"destravadas: {', '.join(ids)}")
    return 0


def liberar_render(b: Path, por: str) -> int:
    d = ler(b)
    d["previa_liberada"] = {"quando": _agora(), "por": por, "entradas": hashes_entradas(b)}
    d["historico"].append({"quando": _agora(), "acao": "liberar-render", "por": por})
    gravar(b, d)
    print(f"render completo liberado para {b.name}")
    return 0


def status(b: Path) -> int:
    d = ler(b)
    print(json.dumps({"cenas_travadas": {k: {x: v[x] for x in ("t0", "t1", "quando", "por")} for k, v in d["cenas"].items()},
                      "previa_liberada": d.get("previa_liberada") and {k: d["previa_liberada"][k] for k in ("quando", "por")},
                      "limiar": LIMIAR}, ensure_ascii=False, indent=1))
    return 0


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("acao", choices=["aprovar", "verificar", "liberar", "liberar-render", "status"])
    ap.add_argument("bloco")
    ap.add_argument("cenas", nargs="*")
    ap.add_argument("--video")
    ap.add_argument("--por", default="")
    ap.add_argument("--motivo", default="")
    a = ap.parse_args()
    b = Path(a.bloco).resolve()
    v = Path(a.video).resolve() if a.video else b / "video_raw.mp4"
    if a.acao == "aprovar":
        return aprovar(b, a.cenas, v, a.por)
    if a.acao == "verificar":
        return verificar(b, v)
    if a.acao == "liberar":
        return liberar(b, a.cenas, a.motivo)
    if a.acao == "liberar-render":
        return liberar_render(b, a.por or "mesa")
    return status(b)


if __name__ == "__main__":
    sys.exit(main())
