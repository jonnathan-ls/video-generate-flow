#!/usr/bin/env python3
"""Gera media/catalogo/arquitetura.html: mapa visual interativo da arquitetura do workflow, MDs, Antes vs. Depois e gargalos.

Uso: python3 pipeline/catalogo/arquitetura.py
"""
from __future__ import annotations

from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
SRC = Path("/home/jonnathan/.gemini/antigravity/brain/001d30c0-84fa-4485-b81b-9b5add6ead5e/arquitetura-workflow.html")
OUT = REPO / "media" / "catalogo" / "arquitetura.html"

STANDALONE_THEME = """
  <style>
    :root {
      --background: #F5F3EF;
      --card: #FBFAF7;
      --foreground: #1C1C1E;
      --muted-foreground: #66625A;
      --placeholder: #8C877E;
      --border: #DDD7CB;
      --card-border: #E8E3D9;
      --primary: #C88A4B;
      --primary-foreground: #FFFFFF;
      --success: #2E7D4F;
      --warning: #B76E1C;
      --error: #B83A3A;
    }
  </style>
"""


def main() -> int:
    html_text = SRC.read_text(encoding="utf-8")
    html_text = html_text.replace("</head>", STANDALONE_THEME + "\n</head>", 1)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(html_text, encoding="utf-8")
    print(f"{OUT.relative_to(REPO)}: {OUT.stat().st_size} bytes")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
