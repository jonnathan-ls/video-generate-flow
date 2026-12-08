#!/usr/bin/env python3
"""Detector de "AI slop" em texto (usuário, knowledge/regras.md Regra 16; knowledge/anti-slop.md).

Uso: slop_check.py <arquivo.md|.txt>   ou   echo "texto" | slop_check.py -
Bloqueia (saída 1) apenas quando o texto explica o processo em vez do assunto (usuário, knowledge/regras.md Regra 16).
Demais padrões com origem (usuário / ref) são reportados como aviso informativo, sem corte numérico arbitrário.
"""
from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

W = r"[\wÀ-ÿ'’-]+"
# Bloqueante (usuário, knowledge/regras.md Regra 16: fala do assunto, nunca do processo)
BLOCKING = [
    ("explica o processo em vez do assunto", re.compile(r"\b(cada v[íi]deo|aqui voc[êe] (encontra|vai)|neste canal|nosso objetivo|com fontes?\b|um (tema|assunto) por v[íi]deo)", re.I)),
]
# Informativos com origem (sem corte numérico arbitrário)
ADVISORY = [
    # usuário, 2026-11-19 (knowledge/anti-slop.md)
    ("lista de três itens curtos (ritmo de efeito)", re.compile(rf"\b{W}( {W}){{0,7}}, {W}( {W}){{0,7}},? e {W}( {W}){{0,7}}[.:;!?\n]", re.I)),
    # usuário, 2026-11-19 (knowledge/anti-slop.md)
    ("'não é X, é Y' / 'mais do que X'", re.compile(r"\b(não (é|foi|são) [^.,;]{1,40}[,;] (é|foi|são)|mais do que (apenas |só )?\w+|não (apenas|só) [^.]{1,40}, mas)", re.I)),
    # ref: N6iqRTF5MZM (knowledge/crescimento/insumos/registro.md; knowledge/anti-slop.md)
    ("travessão como aposto", re.compile(r"\s[—–]\s|\s-\s[a-zà-ÿ]")),
    # ref: ZWKxukGWF5U 9:35; SXN9SMLWLzw 69:56 (cortar o que soa a anúncio)
    ("palavra de anúncio", re.compile(r"\b(mergulh\w+|jornada|imers[ãa]o|imersiv\w+|fascinante|incr[íi]vel|extraordin[áa]ri\w+|surpreendente|revela\w*|desvend\w+|descubra|explor(a|e|ar|amos) )\b", re.I)),
]
CHECKS = BLOCKING + ADVISORY


def check(text: str):
    hits = []
    for name, rx in CHECKS:
        for m in rx.finditer(text):
            hits.append((name, m.group(0).strip().replace("\n", " ")[:70]))
    return hits


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("path")
    a = ap.parse_args()
    text = sys.stdin.read() if a.path == "-" else Path(a.path).read_text(encoding="utf-8")
    text = "\n".join(l for l in text.splitlines() if not l.lstrip().startswith(("#", "<!--", "[CENA")))
    block_hits = [(n, m.group(0).strip().replace("\n", " ")[:70]) for n, rx in BLOCKING for m in rx.finditer(text)]
    adv_hits = [(n, m.group(0).strip().replace("\n", " ")[:70]) for n, rx in ADVISORY for m in rx.finditer(text)]
    for n, s in block_hits:
        print(f"  [FAIL] slop: {n} -> «{s}»")
    for n, s in adv_hits:
        print(f"  [WARN] slop: {n} -> «{s}»")
    print(f"{len(block_hits)} erro(s) (processo/assunto), {len(adv_hits)} aviso(s) informativo(s)")
    return 1 if block_hits else 0


if __name__ == "__main__":
    sys.exit(main())
