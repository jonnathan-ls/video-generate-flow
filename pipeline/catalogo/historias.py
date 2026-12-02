#!/usr/bin/env python3
"""Farol das histórias candidatas (4 perguntas por história) no app local.

Uso:  python3 pipeline/catalogo/historias.py [data/historias/AAAA-MM-DD_farol.json]  (sem argumento: o mais novo)
Entrada: medição de pipeline/research/historias.py + julgamento da narrativa (Opus, lendo títulos e buscas do recorte exato).
Saída: media/catalogo/historias.html + link pelo IP da rede.

Régua (provisória; recalibrar quando houver ≥ 10 vídeos nossos com resultado de 28 dias):
- Tem público: maior views de vídeo longo em PT sobre o tema, qualquer data. 🟢 ≥ 100 mil (corte de breakout do radar), 🟡 ≥ 30 mil, 🔴 abaixo.
- Concorrência: canais PT com vídeo longo do tema nos últimos 120 dias. 🟢 ≤ 3, 🟡 4-7, 🔴 ≥ 8 (tercis de 31 temas medidos em 2026-11-24).
- Narrativa inédita: 🔴 já contada em PT com ≥ 100 mil views; 🟡 contada sem viralizar; 🟢 ninguém contou o recorte.
- Leigo entende de cara: julgamento sobre o título possível (hipótese, não medido).
"""
from __future__ import annotations

import html
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from link import link  # noqa: E402
from territorios import fmt  # noqa: E402

REPO = Path(__file__).resolve().parents[2]
OUT = REPO / "media" / "catalogo" / "historias.html"
D = {"g": "🟢", "y": "🟡", "r": "🔴"}
TERR = {"brasil": "História do Brasil", "antiguidade": "Antiguidade"}


def cor_publico(v: int) -> str:
    return "g" if v >= 100_000 else ("y" if v >= 30_000 else "r")


def cor_conc(n: int) -> str:
    return "g" if n <= 3 else ("y" if n <= 7 else "r")


def main() -> int:
    src = Path(sys.argv[1]) if len(sys.argv) > 1 else max((REPO / "data" / "historias").glob("*_farol.json"))
    hs = json.loads(src.read_text(encoding="utf-8"))
    for h in hs:
        h["cores"] = [cor_publico(h["publico"]), cor_conc(h["concorrencia"]), h["narrativa"][0], h["entende"][0]]
        peso = {"g": 0, "y": 1, "r": 3}
        h["ordem"] = (h["narrativa"][0] == "r", sum(peso[c] for c in h["cores"]), h["concorrencia"])
    hs.sort(key=lambda h: h["ordem"])
    linhas = []
    for i, h in enumerate(hs, 1):
        c = h["cores"]
        pv = h["publico_video"] or {}
        parecidos = "".join(
            f'<a class="v" href="https://www.youtube.com/watch?v={a["id"]}" target="_blank" rel="noopener">'
            f'<img loading="lazy" src="https://i.ytimg.com/vi/{a["id"]}/mqdefault.jpg" alt="">'
            f'<b>{html.escape(a["title"])}</b><span>{html.escape(a["channel"])} · {a["date"][:7]}</span>'
            f'<span class="num">{fmt(a["views"])} views</span></a>' for a in h["parecidos"])
        fonte = (f'<a href="{html.escape(h["fonte_url"])}" target="_blank" rel="noopener">fonte</a>' if h["fonte_url"] else "")
        linhas.append(f"""<details class="tm"{' open' if i == 1 else ''}><summary>
<span class="pos">{i}</span><span class="nome">{html.escape(h['historia'])}<small>{TERR.get(h['territorio'], '')}</small></span>
<span class="q">{D[c[0]]}<b class="num">{fmt(h['publico'])}</b></span>
<span class="q">{D[c[1]]}<b class="num">{h['concorrencia']}</b></span>
<span class="q">{D[c[2]]}</span><span class="q">{D[c[3]]}</span></summary>
<div class="det">
<p><b>Tem público?</b> {D[c[0]]} O vídeo mais visto do tema em português tem {fmt(h['publico'])} views{f': “{html.escape(pv.get("title", ""))}”' if pv else ''}.</p>
<p><b>Concorrência?</b> {D[c[1]]} {h['concorrencia']} {"canal postou" if h['concorrencia'] == 1 else "canais postaram"} vídeo longo do tema em português nos últimos 4 meses.</p>
<p><b>Narrativa inédita?</b> {D[c[2]]} {html.escape(h['narrativa'][1])}</p>
<p><b>Leigo entende de cara?</b> {D[c[3]]} {html.escape(h['entende'][1])}</p>
<p class="fato"><b>O fato:</b> {html.escape(h['fato'])} {fonte}</p>
{f'<p class="sub">Vídeos em português mais parecidos com o recorte:</p><div class="vids">{parecidos}</div>' if parecidos else '<p class="sub">Nenhum vídeo em português com esse recorte.</p>'}
</div></details>""")
    page = f"""<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Histórias candidatas</title>
<style>
:root{{--bg:#121110;--shell:#1a1815;--card:#201e1a;--line:#363229;--fg:#efe9de;--mut:#a69e8f;--dim:#7d766a;--ac:#e8b54a}}
*{{box-sizing:border-box}}html{{color-scheme:dark}}
body{{margin:0;background:var(--bg);color:var(--fg);font:15px/1.45 system-ui,sans-serif}}
main{{max-width:1100px;margin:0 auto;padding:20px 16px 64px}}
h1{{font-size:20px;margin:0 0 4px}}.sub{{color:var(--mut);font-size:14px;margin:10px 0 8px}}
a{{color:var(--ac)}}.num{{font-variant-numeric:tabular-nums}}
.regua{{background:var(--shell);border:1px solid var(--line);border-radius:10px;padding:12px 16px;font-size:13.5px;color:var(--mut);margin:0 0 16px}}
.regua b{{color:var(--fg)}}
.cab,.tm>summary{{display:grid;grid-template-columns:24px 2.4fr repeat(4,.8fr);gap:10px;align-items:center;padding:12px 16px}}
.cab{{font-size:12px;color:var(--mut);padding-bottom:6px}}
.tm{{border:1px solid var(--line);border-radius:10px;background:var(--shell);margin:0 0 8px;overflow:hidden}}
.tm>summary{{list-style:none;cursor:pointer;font-size:14px}}
.tm>summary::-webkit-details-marker{{display:none}}
.tm[open]>summary,.tm>summary:hover{{background:var(--card)}}
.pos{{color:var(--dim)}}.nome{{font-weight:600;font-size:15px}}.nome small{{display:block;font-weight:400;color:var(--dim);font-size:12px}}
.q b{{margin-left:6px;font-weight:500}}
.det{{background:var(--card);padding:4px 16px 16px;font-size:14px}}.det p{{margin:8px 0}}
.fato{{color:var(--mut)}}
.vids{{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:12px}}
.v{{color:var(--fg);text-decoration:none;font-size:13px;display:flex;flex-direction:column;gap:3px}}
.v img{{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:6px;background:#000}}
.v span{{color:var(--mut);font-size:12px}}
@media (max-width:700px){{.cab{{display:none}}.tm>summary{{grid-template-columns:20px repeat(4,1fr)}}.tm>summary .nome{{grid-column:2/-1}}.tm>summary .q:nth-of-type(3){{grid-column:2}}}}
</style></head><body><main>
<h1>Histórias candidatas: Brasil e Antiguidade</h1>
<p class="sub">Medido em {src.stem[:10]}. As melhores primeiro. Toque numa história para ver o porquê, a fonte e os vídeos mais parecidos.</p>
<div class="regua"><b>Como ler as 4 perguntas.</b>
<b>Tem público?</b> = views do vídeo mais visto do tema em português (🟢 100 mil ou mais).
<b>Concorrência?</b> = quantos canais postaram vídeo longo do tema nos últimos 4 meses (🟢 até 3, 🔴 8 ou mais).
<b>Narrativa inédita?</b> = procurei o recorte exato no YouTube com 10 formas de busca (🟢 ninguém contou, 🟡 contaram sem viralizar, 🔴 já contaram e viralizou).
<b>Leigo entende?</b> = alguém sem saber nada entende o título de cara (minha avaliação, não é medido).
Régua provisória: ainda não temos vídeo nosso publicado para calibrar.</div>
<div class="cab"><span></span><span>História</span><span>Tem público?</span><span>Concorrência?</span><span>Narrativa inédita?</span><span>Leigo entende?</span></div>
{''.join(linhas)}
</main></body></html>"""
    OUT.write_text(page, encoding="utf-8")
    print(f"{len(hs)} histórias → {OUT.relative_to(REPO)}\n{link('historias.html')}")
    for h in hs:
        print(" ".join(D[c] for c in h["cores"]), h["slug"])
    return 0


if __name__ == "__main__":
    sys.exit(main())
