#!/usr/bin/env python3
"""Página de aprovação dos Shorts de um vídeo: os 3 roteiros lado a lado, cena a cena,
com o quadro 0, a cena nova destacada e de onde vem cada fato (link da fonte).

Uso: python3 pipeline/catalogo/shorts.py <pasta-do-vídeo>
Lê shorts/SH*.md (marcas [CENA NN | mm:ss | visual: ... | base: ... | fontes: Fn]), ../sources.md
e, se existir, shorts/review.md (nota da revisão). Saída: media/catalogo/shorts.html + link pelo IP da rede.
"""
from __future__ import annotations

import html
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from _nav import CAT, NAV_CSS, REPO, garantir_symlink, render_nav  # noqa: E402
from link import link  # noqa: E402

OUT = CAT / "shorts.html"
CENA = re.compile(r"^\[CENA\s+(\d+)\s*\|\s*(\d{1,2}:\d{2})\s*\|(.*)\]\s*$")
FONTE = re.compile(r"^\|\s*(F\d+)\s*\|\s*([^|]+)\|\s*([^|]+)\|")
URL = re.compile(r"\((https?://[^)]+)\)")
WPS = 2.3  # palavras/s medidas na voz (Vietnã SH1: 111 palavras = 48,4 s)


def fontes(v: Path) -> dict[str, tuple[str, str]]:
    """F -> (o que diz, url). URL pode vir de outra linha (\"(F4)\")."""
    rows, urls = {}, {}
    for l in (v / "sources.md").read_text(encoding="utf-8").splitlines():
        m = FONTE.match(l)
        if not m:
            continue
        f, diz, onde = m.group(1), m.group(2).strip(), m.group(3)
        u = URL.search(onde)
        urls[f] = u.group(1) if u else ""
        ref = re.search(r"\((F\d+)\)", onde)
        rows[f] = (diz, ref.group(1) if ref and not u else "")
    return {f: (diz, urls.get(f) or urls.get(ref, "")) for f, (diz, ref) in rows.items()}


def ler_short(p: Path) -> dict:
    linhas = p.read_text(encoding="utf-8").splitlines()
    titulo = linhas[0].removeprefix("# Short:").strip()
    coment = " ".join(l.strip("<!-> ") for l in linhas if l.startswith("<!--"))
    cenas, cur = [], None
    for l in linhas:
        m = CENA.match(l)
        if m:
            attrs = {}
            for parte in m.group(3).split("|"):
                k, _, val = parte.partition(":")
                attrs[k.strip()] = val.strip()
            cur = {"n": m.group(1), "t": m.group(2), **attrs, "fala": ""}
            cenas.append(cur)
        elif cur is not None and l.strip() and not l.startswith("<!--"):
            cur["fala"] += (" " if cur["fala"] else "") + l.strip()
    palavras = sum(len(c["fala"].split()) for c in cenas)
    return {"titulo": titulo, "coment": coment, "cenas": cenas, "palavras": palavras, "seg": palavras / WPS}


def main() -> int:
    v = Path(sys.argv[1]).resolve()
    shorts = sorted((v / "shorts").glob("SH*.md"))
    if not shorts:
        print("sem shorts/SH*.md", file=sys.stderr)
        return 1
    F = fontes(v)
    thumb = next((t for t in (v / "thumbs").glob("A.*")), None)
    thumb_rel = ""
    if thumb and garantir_symlink(CAT / f"{v.name}-thumb{thumb.suffix}", thumb):
        thumb_rel = f"{v.name}-thumb{thumb.suffix}"
    review = (v / "shorts" / "review.md")
    rev_txt = review.read_text(encoding="utf-8") if review.exists() else ""

    cards = []
    for p in shorts:
        s = ler_short(p)
        sid = p.stem.split("-")[0]
        nota = re.search(rf"{sid}.*?(\d+(?:[.,]\d+)?)\s*/\s*25", rev_txt, re.S)
        badge = f'<span class="badge ok">revisão {nota.group(1)}/25</span>' if nota else '<span class="badge and">revisão pendente</span>'
        linhas = []
        for c in s["cenas"]:
            vis = c.get("visual", "")
            nova = "[NOVA]" in vis
            q0 = "[QUADRO 0]" in vis
            vis_txt = vis.replace("[NOVA]", "").replace("[QUADRO 0]", "").strip()
            chips = []
            for f in re.findall(r"F\d+", c.get("fontes", "")):
                diz, url = F.get(f, ("fonte não encontrada", ""))
                a = f'<a href="{html.escape(url)}" target="_blank" rel="noopener">' if url else "<span>"
                chips.append(f'{a}{html.escape(diz)}{"</a>" if url else "</span>"}')
            selos = ("<em class='selo q0'>quadro 0</em>" if q0 else "") + ("<em class='selo nova'>cena nova</em>" if nova else "")
            cls = "c" + (" nova" if nova else "") + (" fim" if c.get("fontes", "").strip() == "—" else "")
            linhas.append(
                f'<div class="{cls}"><div class="t"><b>{c["t"]}</b>{selos}</div><div>'
                f'<p class="fala">{html.escape(c["fala"])}</p>'
                f'<p class="vis">🎬 {html.escape(vis_txt)}</p>'
                + (f'<p class="src">📎 {" · ".join(chips)}</p>' if chips else "")
                + "</div></div>"
            )
        fim = f'<img class="thumbfim" src="{html.escape(thumb_rel)}" alt="Thumb do vídeo longo, mostrada no fim do Short">' if thumb_rel else ""
        cards.append(
            f'<section class="sh" id="{sid}"><div class="head"><h2>{html.escape(s["titulo"])}</h2>{badge}</div>'
            f'<p class="sub">{s["palavras"]} palavras · cerca de {s["seg"]:.0f} s de voz (estimado pela velocidade medida da voz)</p>'
            f'<p class="when">{html.escape(s["coment"].split("Beat:")[0].strip())}</p>'
            + "".join(linhas) + fim + "</section>"
        )

    page = f"""<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Shorts — aprovação dos roteiros</title>
<style>
:root{{--bg:#121110;--shell:#1a1815;--line:#363229;--fg:#efe9de;--mut:#a69e8f;--ac:#e8b54a;--ok:#5fbf7a;--lk:#7ec4ff}}
*{{box-sizing:border-box}}html{{color-scheme:dark}}
body{{margin:0;background:var(--bg);color:var(--fg);font:15.5px/1.5 system-ui,-apple-system,sans-serif}}
main{{max-width:1400px;margin:0 auto;padding:0 14px 60px}}
{NAV_CSS}
h1{{font-size:21px;margin:14px 0 4px}}
.intro{{color:var(--mut);margin:0 0 14px;font-size:14px}}
.grid{{display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:14px;align-items:start}}
.sh{{background:#161411;border:1px solid var(--line);border-radius:14px;padding:12px}}
.head{{display:flex;justify-content:space-between;align-items:center;gap:8px}}
h2{{font-size:17px;margin:0;color:var(--ac)}}
.sub,.when{{color:var(--mut);font-size:12.5px;margin:4px 0}}
.badge{{font-size:11.5px;font-weight:700;padding:2px 8px;border-radius:999px;border:1px solid var(--line);white-space:nowrap}}
.badge.ok{{color:var(--ok)}}.badge.and{{color:var(--ac)}}
.c{{display:grid;grid-template-columns:46px 1fr;gap:8px;background:var(--shell);border:1px solid var(--line);border-radius:10px;padding:8px 10px;margin:7px 0}}
.c.nova{{border-left:4px solid var(--ok)}}.c.fim{{border-style:dashed}}
.t{{color:var(--mut);font-size:12px;display:flex;flex-direction:column;gap:3px}}.t b{{color:var(--fg)}}
.selo{{font-style:normal;font-size:10px;font-weight:700;text-transform:uppercase}}.selo.nova{{color:var(--ok)}}.selo.q0{{color:var(--ac)}}
.fala{{margin:0 0 4px;font-size:16px}}
.vis{{margin:0 0 3px;font-size:12.5px;color:var(--mut)}}
.src{{margin:0;font-size:12px;color:var(--mut)}}.src a{{color:var(--lk)}}
.thumbfim{{width:100%;border-radius:9px;margin-top:6px;border:1px solid var(--line)}}
</style></head><body>
{render_nav('shorts.html', v)}
<main>
<h1>Shorts do vídeo do cemitério: 3 roteiros para aprovar</h1>
<p class="intro">Cada Short conta uma história diferente e termina com uma pergunta que o vídeo longo responde. Verde = cena nova, feita só para o Short. 📎 = de onde vem o fato (toque para abrir a fonte).</p>
<div class="grid">{"".join(cards)}</div>
</main></body></html>"""
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(page, encoding="utf-8")
    try:
        lk = link("shorts.html")
    except OSError:
        lk = "http://127.0.0.1:8780/shorts.html"
    print(f"{len(shorts)} shorts → {OUT.relative_to(REPO)}\n{lk}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
