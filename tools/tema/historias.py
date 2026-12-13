#!/usr/bin/env python3
"""Mede as perguntas objetivas de cada HISTÓRIA candidata (o julgamento da narrativa vem depois, lendo títulos e transcrições).

Uso: historias.py <arquivo.json>   (lista de {slug, historia, tema_q: [..], tema_rx, angulo_q: [..], angulo_rx})
Saída: <arquivo>_medido.json + resumo no terminal.

Por história:
- publico = maior nº de views de um vídeo longo (≥ 8 min) em PT sobre o TEMA, qualquer data (corte verde ≥ 100 mil = breakout do radar; provisório).
- concorrencia = canais diferentes com vídeo longo em PT sobre o TEMA nos últimos 120 dias (≤ 3 verde, 4-7 amarelo, ≥ 8 vermelho:
  tercis de 31 temas medidos em 2026-11-24; provisório).
- angulo = vídeos (qualquer língua, qualquer duração ≥ 3 min) cujo título casa o recorte exato; servem para a leitura da narrativa.
Busca: YouTube por relevância (yt-dlp, 40 por consulta, com cache) + dados oficiais da API (views, data, idioma).
"""
from __future__ import annotations

import datetime as dt
import json
import re
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import ytapi  # noqa: E402
from sinais import busca  # noqa: E402
from supply import is_pt  # noqa: E402


def coleta(qs: list[str], rx: re.Pattern, min_min: float) -> list[dict]:
    with ThreadPoolExecutor(3) as ex:
        achados = [e for l in ex.map(busca, qs) for e in l]
    ids = sorted({e["id"] for e in achados if e.get("id") and rx.search(e["title"])})
    return [m for m in ytapi.videos(ids).values() if m["min"] >= min_min and rx.search(m["title"])]


def medir(c: dict) -> dict:
    hoje = dt.date.today()
    tema = [m for m in coleta(c["tema_q"], re.compile(c["tema_rx"], re.I), 8) if is_pt(m)]
    conc = {m["cid"] for m in tema if (hoje - dt.date.fromisoformat(m["date"])).days <= 120}
    ang = coleta(c["angulo_q"], re.compile(c["angulo_rx"], re.I), 3)
    top = max(tema, key=lambda m: m["views"], default=None)
    campos = ("id", "title", "channel", "date", "views", "min", "lang")
    return {**c, "publico": top["views"] if top else 0, "publico_video": {k: top[k] for k in campos} if top else None,
            "concorrencia": len(conc), "tema_videos": len(tema),
            "angulo": sorted(({**{k: m[k] for k in campos}, "pt": is_pt(m)} for m in ang), key=lambda m: -m["views"])}


def main() -> int:
    src = Path(sys.argv[1])
    out = []
    for c in json.loads(src.read_text(encoding="utf-8")):
        try:
            r = medir(c)
            out.append(r)
            pt = [a for a in r["angulo"] if a["pt"]]
            print(f"{r['slug']:14s} público {r['publico']:>10,} | concorrência {r['concorrencia']:2d} | ângulo PT {len(pt):2d} "
                  f"(maior {max((a['views'] for a in pt), default=0):,}) | ângulo outras {len(r['angulo']) - len(pt)}", flush=True)
        except Exception as e:  # falhou: avisa e segue (não inventa número)
            print(f"{c['slug']}: ERRO {e}", flush=True)
    src.with_name(src.stem + "_medido.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    return 0


if __name__ == "__main__":
    sys.exit(main())
