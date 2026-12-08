#!/usr/bin/env python3
"""Checagem de repetição entre os vídeos do repositório (knowledge/crescimento/ypp-risco.md).

Uso: repeticao_check.py <pasta-do-video>
Compara com os outros vídeos (videos/*):
  1. roteiro: reporta fração de sequências de 6 palavras iguais a outro roteiro (informativo, sem corte numérico inventado)
  2. metadado: verifica presença da chave `estilo` em metadata.json (operacional)
A cópia de canais de fora é conferida por originality_check.py.
"""
from __future__ import annotations

import argparse
import json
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


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("pasta")
    a = ap.parse_args()
    eu = Path(a.pasta).resolve()
    r = Report()
    outros = sorted(p for p in eu.parent.iterdir() if p.is_dir() and p != eu and (p / "script.md").exists())
    if not (eu / "script.md").exists():
        r.err("sem script.md na pasta")
        return r.finish("repeticao_check")
    print(f"comparando com {len(outros)} vídeo(s)")

    mine = shingles(tokens(script_text(eu / "script.md")), 6)
    for o in outros:
        frac = len(mine & shingles(tokens(script_text(o / "script.md")), 6)) / max(len(mine), 1)
        print(f"  roteiro x {o.name}: {frac:.1%} de sequências iguais")

    # operacional: integridade do metadado estilo
    if not meta(eu).get("estilo"):
        r.warn("metadata.json sem a chave `estilo`; preencher em metadata.json")
    return r.finish("repeticao_check")


if __name__ == "__main__":
    sys.exit(main())
