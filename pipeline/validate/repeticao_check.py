#!/usr/bin/env python3
"""Gate anti "conteúdo inautêntico" (knowledge/crescimento/ypp-risco.md): o vídeo novo repete o próprio canal?

Uso: repeticao_check.py <pasta-do-video> [--max-texto 0.05]
Compara com os outros vídeos do mesmo canal (channels/<canal>/videos/*):
  1. roteiro: fração de sequências de 6 palavras iguais a outro roteiro (FAIL acima de --max-texto; vinheta fixa é exceção legítima)
  2. abertura: 1ª frase parecida com a 1ª frase de outro vídeo (WARN)
  3. título: mesma fórmula (dois-pontos / pergunta / número) dos 3 vídeos anteriores (WARN)
  4. estilo: mesmo `estilo` do metadata.json nos 3 vídeos anteriores (WARN)
  5. ritmo: mais de 1 vídeo longo com publicação no mesmo dia (WARN)
A cópia de canais de fora é outro gate: originality_check.py.
"""
from __future__ import annotations

import argparse
import difflib
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from common import Report  # noqa: E402
from originality_check import script_text, shingles, tokens  # noqa: E402


def meta(p: Path) -> dict:
    try:
        return json.loads((p / "metadata.json").read_text(encoding="utf-8"))
    except Exception:
        return {}


def titulo(p: Path) -> str:
    t = meta(p).get("titulo")
    if t:
        return t
    s = p / "script.md"
    if s.exists():
        first = s.read_text(encoding="utf-8").splitlines()[0]
        return re.sub(r"^#\s*(Roteiro:\s*)?", "", first).split(" — ")[0].strip()
    return ""


def formula(t: str) -> tuple:
    return (":" in t, t.rstrip().endswith("?"), bool(re.search(r"\d", t)))


def abertura(p: Path) -> str:
    txt = script_text(p / "script.md")
    return re.split(r"(?<=[.!?])\s", txt, maxsplit=1)[0] if txt else ""


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("pasta")
    ap.add_argument("--max-texto", type=float, default=0.05)
    a = ap.parse_args()
    eu = Path(a.pasta).resolve()
    r = Report()
    outros = sorted(p for p in eu.parent.iterdir() if p.is_dir() and p != eu and (p / "script.md").exists())
    if not (eu / "script.md").exists():
        r.err("sem script.md na pasta")
        return r.finish("repeticao_check")
    print(f"comparando com {len(outros)} vídeo(s) do canal")

    mine = shingles(tokens(script_text(eu / "script.md")), 6)
    ab = tokens(abertura(eu))
    for o in outros:
        frac = len(mine & shingles(tokens(script_text(o / "script.md")), 6)) / max(len(mine), 1)
        print(f"  roteiro x {o.name}: {frac:.1%} de sequências iguais")
        if frac > a.max_texto:
            r.err(f"roteiro repete {frac:.0%} de {o.name} (máx. {a.max_texto:.0%}); reescrever os trechos comuns")
        sim = difflib.SequenceMatcher(None, ab[:12], tokens(abertura(o))[:12]).ratio()
        if sim > 0.6:
            r.warn(f"1ª frase parecida com a de {o.name} ({sim:.0%}); variar o tipo de abertura")

    # anteriores = os 3 últimos por nome de pasta (a pasta começa pela data)
    ant = [o for o in outros if o.name < eu.name][-3:]
    t = titulo(eu)
    if t and len(ant) == 3 and all(formula(titulo(o)) == formula(t) for o in ant if titulo(o)):
        r.warn(f"título com a mesma fórmula dos 3 anteriores: {t!r}")
    est = meta(eu).get("estilo")
    if not est:
        r.warn("metadata.json sem a chave `estilo`; preencher para o controle de variação")
    elif len(ant) == 3 and all(meta(o).get("estilo") == est for o in ant):
        r.warn(f"4º vídeo seguido no estilo {est}; variar formato ou estilo")
    dia = (meta(eu).get("publish_at") or "")[:10]
    if dia:
        mesmo = [o.name for o in outros if (meta(o).get("publish_at") or "")[:10] == dia]
        if mesmo:
            r.warn(f"outro vídeo longo publicado no mesmo dia ({', '.join(mesmo)})")
    return r.finish("repeticao_check")


if __name__ == "__main__":
    sys.exit(main())
