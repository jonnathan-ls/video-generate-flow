#!/usr/bin/env python3
"""Página da narrativa de um vídeo (pesquisa + estrutura) para o usuário ler no celular.

Uso: python3 pipeline/catalogo/narrativa.py <pasta-do-vídeo>
Lê research/raw/estrutura.json (referências medidas), research/raw/nosso.json (opcional: nosso vídeo anterior
medido igual), structure.md e research.md. Saída: media/catalogo/narrativa.html + link pelo IP da rede.
"""
from __future__ import annotations

import html
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from _nav import CAT, NAV_CSS, REPO, render_nav  # noqa: E402
from link import link  # noqa: E402

OUT = CAT / "narrativa.html"


def inline(t: str) -> str:
    t = html.escape(t, quote=False)
    t = re.sub(r"\[([^\]]+)\]\((https?://[^)]+)\)", r'<a href="\2" target="_blank" rel="noopener">\1</a>', t)
    t = re.sub(r"\*\*([^*]+)\*\*", r"<b>\1</b>", t)
    return re.sub(r"`([^`]+)`", r"<code>\1</code>", t)


def md(txt: str) -> str:
    """Markdown mínimo (títulos, listas, tabelas, negrito, links): o repositório não tem lib de markdown."""
    out: list[str] = []
    tab: list[str] = []
    lst = False

    def fecha():
        nonlocal tab, lst
        if tab:
            rows = [r for r in tab if not re.match(r"^\|[\s|:-]+\|$", r)]
            cel = lambda r, tag: "".join(f"<{tag}>{inline(c.strip())}</{tag}>" for c in r.strip().strip("|").split("|"))
            out.append("<div class=tw><table><tr>" + cel(rows[0], "th") + "</tr>"
                       + "".join(f"<tr>{cel(r, 'td')}</tr>" for r in rows[1:]) + "</table></div>")
            tab = []
        if lst:
            out.append("</ul>")
            lst = False

    for l in txt.splitlines():
        if l.startswith("|"):
            if lst:
                out.append("</ul>")
                lst = False
            tab.append(l)
            continue
        if tab:
            fecha()
        m = re.match(r"^(#{1,3}) (.*)", l)
        if m:
            fecha()
            out.append(f"<h{len(m[1]) + 1}>{inline(m[2])}</h{len(m[1]) + 1}>")
        elif re.match(r"^\s*(-|\d+\.) ", l):
            if not lst:
                out.append("<ul>")
                lst = True
            out.append(f"<li>{inline(re.sub(r'^\s*(-|\d+\.) ', '', l))}</li>")
        elif l.strip():
            fecha()
            out.append(f"<p>{inline(l)}</p>")
    fecha()
    return "\n".join(out)


def barras(refs: list[dict], nosso: dict | None, campo: str, rotulo: str) -> str:
    itens = sorted((r for r in refs if campo in r), key=lambda r: r[campo])
    if nosso and campo in nosso:
        itens.append({"title": "Nosso Vietnã", campo: nosso[campo], "nosso": 1})
    mx = max(i[campo] for i in itens) or 1
    return f"<h3>{rotulo}</h3>" + "".join(
        f'<div class="bar{" n" if i.get("nosso") else ""}"><span class="bl">{html.escape(i["title"][:48])}</span>'
        f'<span class="bt"><i style="width:{100 * i[campo] / mx:.0f}%"></i></span>'
        f'<b>{str(i[campo]).replace(".", ",")}</b></div>' for i in itens)


def secao(t: str, nome: str) -> str:
    m = re.search(rf"^## {re.escape(nome)}\n(.*?)(?=^## |\Z)", t, re.S | re.M)
    return m[1] if m else ""


def main() -> int:
    v = Path(sys.argv[1]).resolve()
    refs = json.loads((v / "research" / "raw" / "estrutura.json").read_text(encoding="utf-8"))
    nosso_f = v / "research" / "raw" / "nosso.json"
    nosso = (json.loads(nosso_f.read_text(encoding="utf-8")) or [None])[0] if nosso_f.exists() else None
    estrutura = (v / "structure.md").read_text(encoding="utf-8")
    pesquisa = (v / "research.md").read_text(encoding="utf-8")
    titulo = estrutura.splitlines()[0].split(":", 1)[-1].strip()
    titulo = titulo[:1].upper() + titulo[1:]
    corpo_estrutura = "\n".join(estrutura.splitlines()[2:])
    page = f"""<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Narrativa do vídeo</title>
<style>
:root{{--bg:#121110;--shell:#1a1815;--card:#201e1a;--line:#363229;--fg:#efe9de;--mut:#a69e8f;--ac:#e8b54a;--bad:#e2664f}}
*{{box-sizing:border-box}}html{{color-scheme:dark}}
body{{margin:0;background:var(--bg);color:var(--fg);font:15px/1.5 system-ui,sans-serif}}
main{{max-width:960px;margin:0 auto;padding:0 16px 64px}}
{NAV_CSS}
h1{{font-size:22px;margin:0 0 4px}}h2{{font-size:18px;margin:32px 0 8px;color:var(--ac)}}h3{{font-size:15px;margin:18px 0 6px}}
a{{color:var(--ac)}}code{{font-size:12px;color:var(--mut)}}.sub{{color:var(--mut)}}
.box{{background:var(--shell);border:1px solid var(--line);border-radius:10px;padding:12px 16px;margin:12px 0}}
.tw{{overflow-x:auto}}table{{border-collapse:collapse;font-size:13px;width:100%}}
td,th{{border-bottom:1px solid var(--line);padding:6px 8px;text-align:left;vertical-align:top}}th{{color:var(--mut);font-weight:500}}
.bar{{display:grid;grid-template-columns:minmax(110px,38%) 1fr 44px;gap:8px;align-items:center;font-size:12.5px;margin:3px 0}}
.bl{{color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}}.bt{{background:var(--card);border-radius:4px;height:12px}}
.bt i{{display:block;height:100%;background:#7d766a;border-radius:4px}}.bar b{{font-weight:500;text-align:right}}
.bar.n .bl,.bar.n b{{color:var(--bad);font-weight:700}}.bar.n .bt i{{background:var(--bad)}}
details{{margin:24px 0}}summary{{cursor:pointer;color:var(--ac);font-weight:600}}
</style></head><body>
{render_nav('narrativa.html', v)}
<main>
<h1>{html.escape(titulo)}</h1>
<p class="sub">Narrativa e regras do roteiro. Medido em {len(refs)} vídeos de história em português que estouraram em canal pequeno.</p>
<div class="box"><b>Por que o Vietnã confundiu.</b> Quantos números e quantos anos cada vídeo fala por minuto
(legenda automática do YouTube, contagem por programa). Cinza: os vídeos que estouraram. Vermelho: o nosso.
{barras(refs, nosso, "numeros_min", "Números falados por minuto")}
{barras(refs, nosso, "anos_min", "Anos falados por minuto")}</div>
<h2>O que prende e o que derruba</h2>{md(secao(pesquisa, "Modelo identificado"))}
<h2>A nossa narrativa</h2>{md(corpo_estrutura)}
<h2>Ninguém contou assim</h2>{md(secao(pesquisa, "Recorte já feito"))}
<details><summary>Fontes, riscos e vídeos medidos</summary>
{md(secao(pesquisa, "Referências estruturais"))}{md(secao(pesquisa, "Riscos"))}
<p>Fatos com trecho literal e divergências: <code>{html.escape(str((v / "sources.md").relative_to(REPO)))}</code></p></details>
</main></body></html>"""
    OUT.write_text(page, encoding="utf-8")
    try:
        url = link("narrativa.html")
    except OSError:
        url = "http://127.0.0.1:8780/narrativa.html"
    print(f"→ {OUT.relative_to(REPO)}\n{url}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
