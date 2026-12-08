#!/usr/bin/env python3
"""Página dos territórios de história (direção antes do tema) no app local.

Uso:  python3 pipeline/catalogo/territorios.py [data/territorios/AAAA-MM-DD.json]  (sem argumento: o mais novo)
Entrada: saída de pipeline/research/territorios.py. Saída: media/catalogo/territorios.html + link pelo IP da rede.

Contagens exibidas (sem semáforo por tercis):
- Vídeos que estouraram = ≥ 3× o normal do próprio canal (ref: BSx1r5kj_OE 3:44).
- Canal pequeno = canais com < 100 mil inscritos (ref: BSx1r5kj_OE 5:16, 5:22).
- Canais diferentes = canais distintos com estouro.
- Usa a curadoria título a título (data/territorios/<data>_curadoria.json): ruído sai antes de contar.
"""
from __future__ import annotations

import html
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from link import link  # noqa: E402

REPO = Path(__file__).resolve().parents[2]
OUT = REPO / "media" / "catalogo" / "territorios.html"


def fmt(n: int | None) -> str:
    if n is None:
        return "?"
    if n >= 1_000_000:
        return f"{n / 1e6:.1f} mi".replace(".", ",")
    return f"{round(n / 1000)} mil" if n >= 1000 else str(n)


def main() -> int:
    src = Path(sys.argv[1]) if len(sys.argv) > 1 else max(f for f in (REPO / "data" / "territorios").glob("*.json") if "_" not in f.stem)
    bruto = json.loads(src.read_text(encoding="utf-8"))
    cur = json.loads(src.with_name(src.stem + "_curadoria.json").read_text(encoding="utf-8"))["videos"]
    nomes = {t["slug"]: t["nome"] for t in bruto} | {"biblia": "Bíblia e arqueologia bíblica"}
    todos = {v["id"]: v for t in bruto for v in t["estouros_lista"]}
    ts = []
    for slug, nome in nomes.items():
        vs = sorted((todos[i] for i, c in cur.items() if c["territorio"] == slug), key=lambda v: -v["views"])
        ts.append({"slug": slug, "nome": nome, "exemplos": vs, "estouros": len(vs),
                   # ref: BSx1r5kj_OE 5:16, 5:22 (canal sem selo / < 100 mil inscritos)
                   "estouros_pequenos": sum(1 for v in vs if v["subs"] is not None and v["subs"] < 100_000),
                   "canais": len({v["channel"] for v in vs}), "achado": slug == "biblia"})
    fora = sum(1 for c in cur.values() if c["territorio"] is None)
    # ordenação auxiliar por estouros em canal pequeno (usuário, 2026-11-19; ref: BSx1r5kj_OE 5:16)
    ts.sort(key=lambda t: (-t["estouros_pequenos"], t["nome"]))
    linhas = []
    for i, t in enumerate(ts, 1):
        vids = "".join(
            f'<a class="v" href="https://www.youtube.com/watch?v={v["id"]}" target="_blank" rel="noopener">'
            f'<img loading="lazy" src="https://i.ytimg.com/vi/{v["id"]}/mqdefault.jpg" alt="">'
            f'<b>{html.escape(v["title"])}</b><span>{html.escape(v["channel"])} · {fmt(v["subs"])} inscritos</span>'
            f'<span class="num">{fmt(v["views"])} views · {str(v["mult"]).replace(".", ",")}× o normal do canal</span></a>'
            for v in t["exemplos"])
        linhas.append(f"""<details class="tm"{' open' if i == 1 else ''}><summary>
<span class="pos">{i}</span><span class="nome">{html.escape(t['nome'])}</span>
<span><b class="num">{t['estouros']}</b> {"vídeo estourou" if t["estouros"] == 1 else "vídeos estouraram"}</span>
<span><b class="num">{t['estouros_pequenos']}</b> em canal pequeno</span>
<span><b class="num">{t['canais']}</b> {"canal" if t["canais"] == 1 else "canais diferentes"}</span></summary>
{'<p class="nota">Achado no caminho: não fiz busca própria para este território, então o número é o mínimo.</p>' if t['achado'] else ''}
<div class="vids">{vids or '<p class="sub">Nenhum vídeo estourou nesta coleta.</p>'}</div></details>""")
    page = f"""<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Territórios de história</title>
<style>
:root{{--bg:#121110;--shell:#1a1815;--card:#201e1a;--line:#363229;--fg:#efe9de;--mut:#a69e8f;--dim:#7d766a;--ac:#e8b54a}}
*{{box-sizing:border-box}}html{{color-scheme:dark}}
body{{margin:0;background:var(--bg);color:var(--fg);font:15px/1.45 system-ui,sans-serif}}
main{{max-width:1100px;margin:0 auto;padding:20px 16px 64px}}
h1{{font-size:20px;margin:0 0 4px}}.sub{{color:var(--mut);font-size:14px;margin:0 0 14px}}
.num{{font-variant-numeric:tabular-nums}}
.regua{{background:var(--shell);border:1px solid var(--line);border-radius:10px;padding:12px 16px;font-size:13.5px;color:var(--mut);margin:0 0 16px}}
.regua b{{color:var(--fg)}}
.tm{{border:1px solid var(--line);border-radius:10px;background:var(--shell);margin:0 0 8px;overflow:hidden}}
.tm>summary{{list-style:none;cursor:pointer;display:grid;grid-template-columns:24px 1.4fr repeat(3,1fr);gap:12px;align-items:center;padding:14px 16px;font-size:14px}}
.tm>summary::-webkit-details-marker{{display:none}}
.tm[open]>summary,.tm>summary:hover{{background:var(--card)}}
.pos{{color:var(--dim)}}.nome{{font-weight:600;font-size:15.5px}}
.vids{{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:12px;padding:12px 16px 18px;background:var(--card)}}
.v{{color:var(--fg);text-decoration:none;font-size:13px;display:flex;flex-direction:column;gap:3px}}
.v img{{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:6px;background:#000}}
.v span{{color:var(--mut);font-size:12px}}
.nota{{margin:0;padding:8px 16px 0;background:var(--card);color:var(--mut);font-size:13px}}
@media (max-width:700px){{.tm>summary{{grid-template-columns:20px 1fr;}}.tm>summary>span:nth-child(n+3){{grid-column:2}}}}
</style></head><body><main>
<h1>Para onde olhar na história</h1>
<p class="sub">Medido em {src.stem}: vídeos longos em português coletados na amostra. Toque num território para ver os vídeos que estouraram.</p>
<div class="regua"><b>Como ler.</b> <b>Vídeos estouraram</b> = vídeo com 3 vezes ou mais as views normais do próprio canal (ref: BSx1r5kj_OE 3:44).
<b>Em canal pequeno</b> = desses, quantos foram em canais com menos de 100 mil inscritos (ref: BSx1r5kj_OE 5:16).
<b>Canais diferentes</b> = quantos canais distintos tiveram esses estouros.
Revisei os {len(cur)} vídeos título a título e tirei {fora} que não eram história (futebol, podcast, aula de ENEM, filme, notícia).
Amostra: até 60 vídeos por busca, 4 buscas por território.</div>
{''.join(linhas)}
</main></body></html>"""
    OUT.write_text(page, encoding="utf-8")
    print(f"{len(ts)} territórios → {OUT.relative_to(REPO)}\n{link('territorios.html')}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
