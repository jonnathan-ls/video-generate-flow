#!/usr/bin/env python3
"""Sinais de um tema para decidir vídeo: demanda no Brasil, prova no mundo, concorrência no Brasil e engajamento.

O MESMO código mede a calibração (com `ate` = data em que o vídeo de teste saiu, olhando só o que existia antes)
e os temas novos (`ate` = hoje). Assim a régua testada é exatamente a régua usada.

Uso como comando:
  sinais.py <slug> --pt "termo" --rx "regex pt" --en "termo en" --es "termo es" [--ate AAAA-MM-DD]
Saída: tools/dados/sinais/<slug>.json

Sinais (janela = 365 dias antes de `ate`, vídeos longos ≥ 8 min):
- br_assistem: vídeos em PT sobre o tema com views ≥ 3× a mediana dos uploads recentes do próprio canal
  (o tema puxou mais que o normal daquele canal = o público brasileiro clicou).
- br_videos / br_views: quantos vídeos PT e quantas views no total.
- concorrencia: canais diferentes com vídeo longo PT sobre o tema nos 120 dias antes de `ate`;
  concorrencia_forte: desses, quantos têm ≥ 100 mil inscritos.
- mundo_assistem: vídeos em inglês ou espanhol com views ≥ 3× a média do canal (views do canal ÷ nº de vídeos).
- engaj: mediana de (curtidas + comentários) ÷ views dos vídeos PT do tema com ≥ 1.000 views.
Busca no Brasil (Google Trends) fica em busca_br.py (outra fonte, outro limite de pedidos).
Calibração 2 (tools/dados/calib2, 155 vídeos): nenhum destes sinais previu acerto (AUC 0,46–0,54); régua de decisão em decide.py.
"""
from __future__ import annotations

import argparse
import datetime as dt
import hashlib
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
CACHE = REPO / "tools" / "dados" / "cache" / "busca"
OUTLIER = 3.0
FORTE = 100_000
EN_ES = re.compile(r"[ñ¿¡]|\b(the|of|and|how|why|what|was|were|el|los|las|del|una|con|qué|cómo|fue)\b", re.I)


def busca(q: str, n: int = 40) -> list[dict]:
    CACHE.mkdir(parents=True, exist_ok=True)
    ck = CACHE / (hashlib.md5(f"{q}|{n}".encode()).hexdigest() + ".json")
    if ck.exists():
        return json.loads(ck.read_text())
    txt = subprocess.run(["yt-dlp", "--sleep-requests", "1", "--flat-playlist", "-j", f"ytsearch{n}:{q}"],
                         capture_output=True, text=True).stdout
    out = []
    for l in txt.splitlines():
        try:
            e = json.loads(l)
            out.append({"id": e.get("id"), "title": e.get("title") or "", "duration": e.get("duration")})
        except Exception:
            pass
    if out:
        ck.write_text(json.dumps(out, ensure_ascii=False))
    return out


_BASE: dict[str, float | None] = {}


def base_mediana(cid: str) -> float | None:
    if cid not in _BASE:
        try:
            ups = [u for u in ytapi.recent_uploads(cid, 30) if u["age"] >= 7]
            vs = [u["views"] for u in ups]
            _BASE[cid] = st.median(vs) if len(vs) >= 5 else None
        except Exception:
            _BASE[cid] = None
    return _BASE[cid]


def _rx(termo: str) -> re.Pattern:
    palavras = sorted(re.findall(r"\w[\w-]+", termo), key=len, reverse=True)
    p = palavras[0] if palavras else termo
    return re.compile(re.escape(p[:-1] if len(p) > 6 else p), re.I)


def _coleta(qs: list[str], rx: re.Pattern, excluir: set[str]) -> list[dict]:
    with ThreadPoolExecutor(3) as ex:
        achados = [e for l in ex.map(busca, qs) for e in l]
    ids = sorted({e["id"] for e in achados if e.get("id") and e["id"] not in excluir and rx.search(e["title"])
                  and (e.get("duration") or 9999) >= 480})
    return [m for m in ytapi.videos(ids).values() if m["min"] >= 8 and rx.search(m["title"]) and m["id"] not in excluir]


def medir(pt: str, rx_pt: str, en: str, es: str, ate: str | None = None, excluir: set[str] | None = None,
          n_lista: int = 15) -> dict:
    hoje = dt.date.today()
    fim = dt.date.fromisoformat(ate) if ate else hoje
    ini, ini_conc = fim - dt.timedelta(days=365), fim - dt.timedelta(days=120)
    excluir = excluir or set()
    na_janela = lambda m, i0: i0 <= dt.date.fromisoformat(m["date"]) <= fim - dt.timedelta(days=7)

    rx = re.compile(rx_pt, re.I)
    br = [m for m in _coleta([pt, f"{pt} história", f"{pt} documentário"], rx, excluir) if is_pt(m)]
    br_j = [m for m in br if na_janela(m, ini)]
    for m in br_j:
        b = base_mediana(m["cid"])
        m["mult"] = round(m["views"] / b, 1) if b else None
    conc = {m["cid"] for m in br if ini_conc <= dt.date.fromisoformat(m["date"]) <= fim}
    subs = ytapi.channels(sorted(conc | {m["cid"] for m in br_j}))

    mundo = []
    for termo, extra in ((en, "history"), (es, "historia")):
        if not termo:
            continue
        mundo += [m for m in _coleta([termo, f"{termo} {extra}"], _rx(termo), excluir)
                  if na_janela(m, ini) and not is_pt(m) and (m["lang"][:2] in ("en", "es") or EN_ES.search(m["title"]))]
    mundo = list({m["id"]: m for m in mundo}.values())
    ch = ytapi.channels(sorted({m["cid"] for m in mundo}))
    for m in mundo:
        c = ch.get(m["cid"])
        media = c["views"] / c["videos"] if c and c["videos"] else None
        m["mult"] = round(m["views"] / media, 1) if media else None
        m["subs"] = c["subs"] if c else None

    eng = [(m["likes"] + m["comments"]) / m["views"] for m in br_j if m["views"] >= 1000]
    return {
        "termo": pt, "ate": fim.isoformat(),
        "br_assistem": sum(1 for m in br_j if (m["mult"] or 0) >= OUTLIER),
        "br_videos": len(br_j), "br_views": sum(m["views"] for m in br_j),
        "concorrencia": len(conc),
        "concorrencia_forte": sum(1 for c in conc if (subs.get(c, {}).get("subs") or 0) >= FORTE),
        "mundo_assistem": sum(1 for m in mundo if (m["mult"] or 0) >= OUTLIER),
        "mundo_videos": len(mundo),
        "engaj": round(st.median(eng), 4) if eng else None,
        "videos_br": sorted(({k: m.get(k) for k in ("id", "title", "channel", "date", "views", "mult")} for m in br_j),
                            key=lambda m: -m["views"])[:n_lista],
        "videos_mundo": sorted(({k: m.get(k) for k in ("id", "title", "channel", "subs", "date", "views", "mult")}
                                for m in mundo if (m["mult"] or 0) >= OUTLIER), key=lambda m: -m["views"])[:10],
    }


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("slug")
    ap.add_argument("--pt", required=True)
    ap.add_argument("--rx", required=True)
    ap.add_argument("--en", default="")
    ap.add_argument("--es", default="")
    ap.add_argument("--ate")
    a = ap.parse_args()
    r = medir(a.pt, a.rx, a.en, a.es, a.ate)
    pasta = REPO / "tools" / "dados" / "sinais"
    pasta.mkdir(parents=True, exist_ok=True)
    (pasta / f"{a.slug}.json").write_text(json.dumps(r, ensure_ascii=False, indent=1), encoding="utf-8")
    print(json.dumps({k: v for k, v in r.items() if not k.startswith("videos")}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
