#!/usr/bin/env python3
"""Territórios de história: onde o público brasileiro está assistindo AGORA (nível acima do tema).

Uso: territorios.py  (territórios e consultas em TERRITORIOS abaixo)
Saída: tools/dados/territorios/AAAA-MM-DD.json + tabela no terminal.

Método (igual para todo território):
- Busca no YouTube "este ano, ordenado por views" com 4 consultas em português por território (só yt-dlp).
- Fica com vídeos longos (≥ 8 min) em português publicados entre 7 e 90 dias atrás (dados pela API oficial).
- Estouro = vídeo com views ≥ 3× a mediana dos últimos uploads do próprio canal (mesma régua do radar e da calibração).
- Estouro de canal pequeno = estouro num canal com < 100 mil inscritos (sinal de que dá para entrar sem ser grande).
- Canais = quantos canais diferentes publicaram vídeo longo em PT no território nesses 90 dias (concorrência).
Limite: a busca do YouTube devolve até ~60 vídeos por consulta; é amostra, não censo. Território é triagem de direção,
não decide vídeo (a decisão continua nas 4 perguntas por história).
"""
from __future__ import annotations

import datetime as dt
import json
import subprocess
import sys
import time
from pathlib import Path
from urllib.parse import quote

sys.path.insert(0, str(Path(__file__).parent))
import ytapi  # noqa: E402
from sinais import base_mediana  # noqa: E402
from supply import is_pt  # noqa: E402

REPO = Path(__file__).resolve().parents[2]
SP_ANO_VIEWS = "CAMSBAgFEAE%253D"  # ordenar por views, este ano, vídeos
PEQUENO = 100_000
TERRITORIOS = {
    "brasil": ("História do Brasil", ["história do brasil documentário", "brasil império história", "brasil colônia história", "ditadura militar brasil história"]),
    "misterios": ("Mistérios e enigmas da história", ["mistério histórico nunca resolvido", "desaparecimento misterioso história", "enigma da história documentário", "mistérios da história"]),
    "crimes": ("Crimes e casos históricos", ["crime histórico documentário", "caso real história assassino", "serial killer história documentário", "maior roubo da história"]),
    "desastres": ("Desastres e tragédias", ["tragédia história documentário", "naufrágio história", "maior desastre da história", "acidente que mudou a história"]),
    "guerras": ("Guerras mundiais", ["segunda guerra mundial documentário", "primeira guerra mundial história", "batalha história documentário", "nazismo história"]),
    "antiguidade": ("Antiguidade (Egito, Roma, Grécia)", ["egito antigo documentário", "império romano história", "grécia antiga história", "faraó história"]),
    "medieval": ("Idade Média", ["idade média história", "vikings história documentário", "cruzadas história", "vida na idade média"]),
    "civilizacoes": ("Povos antigos e civilizações perdidas", ["civilização perdida documentário", "astecas história", "maias história", "incas história"]),
    "lideres": ("Ditadores, reis e líderes", ["biografia ditador história", "rei mais cruel da história", "imperador história documentário", "líder que mudou a história"]),
    "sobrevivencia": ("Sobrevivência e expedições", ["sobrevivência história real", "expedição história documentário", "exploradores história", "náufragos história real"]),
    "guerrafria": ("Guerra Fria e espionagem", ["guerra fria documentário", "espionagem história", "união soviética história", "kgb história"]),
    "arqueologia": ("Arqueologia e descobertas", ["descoberta arqueológica", "arqueologia documentário", "achado arqueológico história", "pré-história documentário"]),
}


def busca(q: str) -> list[dict]:
    ck = REPO / "tools" / "dados" / "cache" / "territorios" / f"{dt.date.today().isoformat()}_{quote(q, safe='')}.json"
    if ck.exists():
        return json.loads(ck.read_text())
    url = f"https://www.youtube.com/results?search_query={quote(q)}&sp={SP_ANO_VIEWS}"
    txt = subprocess.run(["yt-dlp", "--sleep-requests", "1.5", "--flat-playlist", "--skip-download", "-j",
                          "--playlist-end", "60", url], capture_output=True, text=True).stdout
    out = []
    for l in txt.splitlines():
        try:
            e = json.loads(l)
            out.append({"id": e.get("id"), "duration": e.get("duration")})
        except Exception:
            pass
    time.sleep(1.5)
    if out:
        ck.parent.mkdir(parents=True, exist_ok=True)
        ck.write_text(json.dumps(out))
    return out


def medir(slug: str, nome: str, qs: list[str]) -> dict:
    ids = sorted({e["id"] for q in qs for e in busca(q) if e.get("id") and (e.get("duration") or 9999) >= 480})
    vs = [m for m in ytapi.videos(ids).values() if m["min"] >= 8 and 7 <= m["age"] <= 90 and is_pt(m)]
    subs = ytapi.channels(sorted({m["cid"] for m in vs}))
    for m in vs:
        b = base_mediana(m["cid"])
        m["mult"] = round(m["views"] / b, 1) if b else None
        m["subs"] = (subs.get(m["cid"]) or {}).get("subs")
    est = sorted((m for m in vs if (m["mult"] or 0) >= 3), key=lambda m: -m["views"])
    campos = ("id", "title", "channel", "subs", "date", "views", "mult", "min")
    return {"slug": slug, "nome": nome, "consultas": qs, "buscados": len(ids), "videos": len(vs),
            "canais": len({m["cid"] for m in vs}), "estouros": len(est),
            "estouros_pequenos": sum(1 for m in est if (m["subs"] or 0) < PEQUENO),
            "canais_estouro": len({m["cid"] for m in est}),
            "views_max": max((m["views"] for m in vs), default=0),
            "exemplos": [{k: m.get(k) for k in campos} for m in est[:8]],
            "estouros_lista": [{k: m.get(k) for k in campos} for m in est]}


def main() -> int:
    res = []
    for slug, (nome, qs) in TERRITORIOS.items():
        try:
            r = medir(slug, nome, qs)
            res.append(r)
            print(f"{nome:42s} vídeos {r['videos']:3d} | canais {r['canais']:3d} | estouros {r['estouros']:2d} "
                  f"(pequenos {r['estouros_pequenos']:2d}) | máx {r['views_max']:,}", flush=True)
        except Exception as e:  # território falhou: avisa e segue (não inventa número)
            print(f"{nome}: ERRO {e}", flush=True)
    pasta = REPO / "tools" / "dados" / "territorios"
    pasta.mkdir(parents=True, exist_ok=True)
    (pasta / f"{dt.date.today().isoformat()}.json").write_text(json.dumps(res, ensure_ascii=False, indent=1), encoding="utf-8")
    return 0


if __name__ == "__main__":
    sys.exit(main())
