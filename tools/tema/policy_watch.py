#!/usr/bin/env python3
"""Vigia das páginas oficiais de política do YouTube: avisa quando o texto mudou desde a última leitura.

Uso:
  python3 tools/tema/policy_watch.py          # lê as páginas, compara, grava a versão nova
  python3 tools/tema/policy_watch.py --so-ver # compara sem gravar

Guarda o texto de cada página em tools/dados/policy_watch/<nome>.txt (no git, para ver a história).
Saída 0 = nada mudou; 3 = alguma página mudou (o diff vai para a tela) → atualizar knowledge/crescimento/ypp-risco.md.
Só stdlib.
"""
from __future__ import annotations

import difflib
import html
import re
import sys
import urllib.request
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
DIR = REPO / "tools" / "dados" / "policy_watch"
PAGINAS = {
    "monetizacao-politicas": "https://support.google.com/youtube/answer/1311392?hl=en",
    "ypp-visao-geral": "https://support.google.com/youtube/answer/72851?hl=en",
    "ia-divulgacao": "https://support.google.com/youtube/answer/14328491?hl=en",
    "spam-praticas-enganosas": "https://support.google.com/youtube/answer/2801973?hl=en",
}


def texto(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (policy-watch)"})
    raw = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")
    m = re.search(r'<article class="article page".*?</article>', raw, re.S)
    raw = m.group(0) if m else raw
    raw = re.sub(r"<(script|style)[^>]*>.*?</\1>", " ", raw, flags=re.S)
    raw = re.sub(r"<br\s*/?>|</(p|li|h\d|div|tr)>", "\n", raw)
    raw = html.unescape(re.sub(r"<[^>]+>", " ", raw))
    linhas = [re.sub(r"\s+", " ", l).strip() for l in raw.splitlines()]
    return "\n".join(l for l in linhas if l) + "\n"


def main(argv) -> int:
    DIR.mkdir(parents=True, exist_ok=True)
    mudou = False
    for nome, url in PAGINAS.items():
        try:
            novo = texto(url)
        except Exception as e:
            print(f"{nome}: falhou ao ler ({e})"); continue
        arq = DIR / f"{nome}.txt"
        velho = arq.read_text(encoding="utf-8") if arq.exists() else None
        if velho is None:
            print(f"{nome}: primeira leitura ({len(novo.splitlines())} linhas)")
        elif velho == novo:
            print(f"{nome}: sem mudança")
        else:
            mudou = True
            print(f"{nome}: MUDOU ({url})")
            for l in difflib.unified_diff(velho.splitlines(), novo.splitlines(), "antes", "agora", n=0, lineterm=""):
                print("   ", l)
        if "--so-ver" not in argv:
            arq.write_text(novo, encoding="utf-8")
    return 3 if mudou else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
