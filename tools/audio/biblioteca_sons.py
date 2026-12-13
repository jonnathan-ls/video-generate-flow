#!/usr/bin/env python3
"""Biblioteca fixa de sons da marca, montada só com sons de blocos JÁ APROVADOS pelo revisor.

Por quê: cada bloco novo pedia sons do zero e o timbre mudava de bloco para bloco (perda de assinatura).
O autor de referência mantém uma biblioteca curada de sons da marca e reaproveita (ref: 81Wyc063P3w,
dica da biblioteca de sons). Aqui a biblioteca nasce dos sons gerados localmente (Earshot) que já entraram
nos blocos aprovados; nada pago, nada baixado.

Uso:
  python3 tools/audio/biblioteca_sons.py monta nimel-hibrido <pasta_cenas> [<pasta_cenas> ...]
      lê <cena>/sfx_events.json de cada bloco, acha o .wav no cache do Earshot e copia para
      tools/midia/biblioteca-sons/<estilo>/<tipo>/, gravando indice.json (descrição, tipo, pico_s, dur_s, origem).
  python3 tools/audio/biblioteca_sons.py busca nimel-hibrido <tipo> [--n 3]
      lista os sons aprovados de um tipo (stroke, paper, stamp, bell, ...) para reaproveitar.
Depois de montar, a busca por descrição usa o CLAP:
  tools/ambientes/ferramentas/bin/python tools/visao/sons.py indexa tools/midia/biblioteca-sons/nimel-hibrido/
"""
from __future__ import annotations

import argparse
import glob
import json
import shutil
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
CACHE = REPO / "tools/midia/earshot/cache"
BIB = REPO / "tools/midia/biblioteca-sons"


def _cache_por_desc() -> dict[str, Path]:
    out: dict[str, Path] = {}
    for f in sorted(glob.glob(str(CACHE / "*.json"))):
        try:
            d = json.loads(Path(f).read_text())
        except Exception:
            continue
        w = Path(f).with_suffix(".wav")
        if d.get("want") and w.exists():
            out.setdefault(d["want"], w)
    return out


def monta(estilo: str, cenas: list[str]) -> int:
    cache = _cache_por_desc()
    raiz = BIB / estilo
    raiz.mkdir(parents=True, exist_ok=True)
    idx_p = raiz / "indice.json"
    idx = json.loads(idx_p.read_text()) if idx_p.exists() else {"estilo": estilo, "sons": []}
    ja = {s["arquivo"] for s in idx["sons"]}
    faltou = 0
    for c in cenas:
        ev_p = Path(c) / "sfx_events.json"
        if not ev_p.exists():
            print(f"sem sfx_events.json em {c}", file=sys.stderr)
            faltou += 1
            continue
        d = json.loads(ev_p.read_text())
        pedidos = [(e.get("kind", "outro"), e.get("som")) for e in d.get("events", [])]
        if d.get("leito"):
            pedidos.append(("ambiente", d["leito"]))
        for tipo, desc in pedidos:
            wav = cache.get(desc)
            if not wav:
                print(f"não achei no cache: {desc}", file=sys.stderr)
                faltou += 1
                continue
            meta = json.loads(wav.with_suffix(".json").read_text())
            rel = f"{tipo}/{wav.name}"
            if rel in ja:
                continue
            (raiz / tipo).mkdir(exist_ok=True)
            shutil.copy2(wav, raiz / rel)
            idx["sons"].append({"arquivo": rel, "tipo": tipo, "descricao": desc,
                                "pico_s": meta.get("peak_s"), "dur_s": meta.get("dur_s"),
                                "origem": str(Path(c).relative_to(REPO)) if Path(c).is_absolute() else c})
            ja.add(rel)
    idx["sons"].sort(key=lambda s: (s["tipo"], s["arquivo"]))
    idx_p.write_text(json.dumps(idx, ensure_ascii=False, indent=1))
    tipos: dict[str, int] = {}
    for s in idx["sons"]:
        tipos[s["tipo"]] = tipos.get(s["tipo"], 0) + 1
    print(f"{len(idx['sons'])} sons em {raiz.relative_to(REPO)}: " + ", ".join(f"{k} {v}" for k, v in sorted(tipos.items())))
    return 1 if faltou else 0


def busca(estilo: str, tipo: str, n: int) -> int:
    idx = json.loads((BIB / estilo / "indice.json").read_text())
    achou = [s for s in idx["sons"] if s["tipo"] == tipo][:n]
    for s in achou:
        print(f"{s['arquivo']}\tpico {s['pico_s']} s\t{s['descricao']}")
    return 0 if achou else 1


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    m = sub.add_parser("monta"); m.add_argument("estilo"); m.add_argument("cenas", nargs="+")
    b = sub.add_parser("busca"); b.add_argument("estilo"); b.add_argument("tipo"); b.add_argument("--n", type=int, default=3)
    a = ap.parse_args()
    sys.exit(monta(a.estilo, a.cenas) if a.cmd == "monta" else busca(a.estilo, a.tipo, a.n))
