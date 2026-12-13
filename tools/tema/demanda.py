#!/usr/bin/env python3
"""DEMANDA de um tema medida por quem ASSISTIU (não por sugestão de busca).

Uso: demanda.py <slug> --regex "gestapo" -q "gestapo" -q "gestapo história" ... [--dias 365] [--excluir ID]
Saída: tools/dados/demanda/<slug>.json + resumo no terminal. yt-dlp para achar vídeos; YouTube Data API (cota grátis) para números.

Por que assim (2026-11-24): as sugestões do autocompletar ignoram país e língua ("gestapo": 201 sugestões, só 7 em
português e sobre a história; o resto era novela turca, música, outras línguas). O YouTube não publica volume de busca,
e mais de 70% do tempo assistido vem de recomendação, não de busca (Neal Mohan, CES 2018). Então a prova de demanda é:
vídeos LONGOS em PORTUGUÊS sobre o tema, do último ano, e quantos deles passaram de 3× o normal do próprio canal
(mesma definição de "acerto" da calibração; o múltiplo separa "o tema puxou" de "o canal é grande").

Medidas:
- n_videos / n_canais: vídeos longos (≥ 8 min) em PT, 7 a <dias> dias, com o tema no título.
- views_total e mediana.
- outliers: vídeos com views ≥ 3× a mediana dos uploads recentes do próprio canal (canal com ≥ 5 uploads medidos).
- outliers_pequenos: os outliers de canal com < 50 mil inscritos (canal pequeno que estourou = público existe e está aberto).
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import re
import statistics as st
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import ytapi  # noqa: E402
from supply import is_pt  # noqa: E402

REPO = Path(__file__).resolve().parents[2]
OUTLIER = 3.0  # = "acerto" da calibração (tools/dados/calibracao_tema_2026-11-24.json)
PEQUENO = 50_000  # = canal pequeno do radar (rubrics/niche-scoring.md)


def busca(q: str, n: int) -> list[dict]:
    out = []
    for modo in ("ytsearch", "ytsearchdate"):
        txt = subprocess.run(["yt-dlp", "--sleep-requests", "1", "--flat-playlist", "-j", f"{modo}{n}:{q}"],
                             capture_output=True, text=True).stdout
        for l in txt.splitlines():
            try:
                out.append(json.loads(l))
            except Exception:
                pass
    return out


def base_canal(cid: str, excluir: set[str]) -> float | None:
    try:
        ups = [u for u in ytapi.recent_uploads(cid, 30) if u["age"] >= 7 and u["id"] not in excluir]
    except Exception:
        return None
    vs = [u["views"] for u in ups]
    return st.median(vs) if len(vs) >= 5 else None


def medir(slug: str, regex: str, qs: list[str], dias: int = 365, excluir: set[str] | None = None, n: int = 30) -> dict:
    excluir = excluir or set()
    rx = re.compile(regex, re.I)
    with ThreadPoolExecutor(3) as ex:
        achados = [e for l in ex.map(lambda q: busca(q, n), qs) for e in l]
    ids = sorted({e["id"] for e in achados if e.get("id") and e["id"] not in excluir
                  and rx.search(e.get("title") or "") and (e.get("duration") or 9999) >= 480})
    meta = ytapi.videos(ids)
    vs = [m for m in meta.values() if m["min"] >= 8 and 7 <= m["age"] <= dias and rx.search(m["title"]) and is_pt(m)]
    cids = sorted({m["cid"] for m in vs})
    subs = ytapi.channels(cids)
    with ThreadPoolExecutor(4) as ex:
        bases = dict(zip(cids, ex.map(lambda c: base_canal(c, excluir), cids)))
    for m in vs:
        b = bases.get(m["cid"])
        m["subs"] = subs.get(m["cid"], {}).get("subs")
        m["mult"] = round(m["views"] / b, 1) if b else None
    out_ = [m for m in vs if (m["mult"] or 0) >= OUTLIER]
    views = sorted((m["views"] for m in vs), reverse=True)
    return {"slug": slug, "data": dt.date.today().isoformat(), "dias": dias, "regex": regex, "consultas": qs,
            "n_videos": len(vs), "n_canais": len(cids), "views_total": sum(views),
            "mediana": st.median(views) if views else 0,
            "outliers": len(out_), "outliers_pequenos": sum(1 for m in out_ if (m["subs"] or 0) < PEQUENO),
            "videos": sorted(({k: m.get(k) for k in ("id", "title", "channel", "subs", "age", "views", "min", "mult")}
                              for m in vs), key=lambda m: -m["views"])}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("slug")
    ap.add_argument("--regex", required=True)
    ap.add_argument("-q", action="append", required=True)
    ap.add_argument("--dias", type=int, default=365)
    ap.add_argument("--excluir", action="append", default=[])
    a = ap.parse_args()
    r = medir(a.slug, a.regex, a.q, a.dias, set(a.excluir))
    pasta = REPO / "tools" / "dados" / "demanda"; pasta.mkdir(parents=True, exist_ok=True)
    (pasta / f"{a.slug}.json").write_text(json.dumps(r, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{a.slug}: {r['n_videos']} vídeos PT de {r['n_canais']} canais em {a.dias} d | views {r['views_total']:,} | "
          f"mediana {r['mediana']:,} | outliers ≥3× {r['outliers']} (canal pequeno {r['outliers_pequenos']}) | API {ytapi.UNITS['used']} un.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
