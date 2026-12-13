#!/usr/bin/env python3
"""Página visual do roteiro de um vídeo: barra de navegação unificada,
resumo por KPIs, filtros rápidos, miniaturas de quadros-chave com lightbox
e uma cena por cartão (tempo, fala, visual, som e pausas).

Uso: python3 tools/app/roteiro.py <pasta-do-vídeo>
Lê script.md (marcas [CENA NN | mm:ss | visual: ... | sfx: ... | fontes: ...]) e, se existir, review.md.
Saída: tools/midia/catalogo/roteiro.html + link pelo IP da rede.
"""
from __future__ import annotations

import html
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from _nav import CAT, LIGHTBOX_CSS, LIGHTBOX_HTML_JS, NAV_CSS, REPO, render_nav  # noqa: E402
from link import link  # noqa: E402

OUT = CAT / "roteiro.html"
MARCA = re.compile(r"^<!--\s*(NOVO|MUDOU)\s+v\d+\s*-->")
CENA = re.compile(r"^\[CENA\s+(\d+)\s*\|\s*(\d{1,2}:\d{2})\s*\|(.*)\]\s*$")


def link_seguro(pagina: str) -> str:
    try:
        return link(pagina)
    except OSError:
        return f"http://127.0.0.1:8780/{pagina.lstrip('/')}"


def campos(attrs: str) -> dict:
    out = {}
    for parte in attrs.split("|"):
        if ":" in parte:
            k, v = parte.split(":", 1)
            out[k.strip()] = v.strip()
    return out


def main() -> int:
    v = Path(sys.argv[1]).resolve()
    linhas = (v / "script.md").read_text(encoding="utf-8").splitlines()
    titulo = linhas[0].split(":", 1)[-1].strip()
    cenas, atual, capitulo, marca = [], None, None, None
    for l in linhas[1:]:
        m = CENA.match(l)
        mv = MARCA.match(l)
        if mv:
            marca = mv[1].lower()
        elif m:
            atual = {"n": int(m[1]), "t": m[2], **campos(m[3]), "fala": [], "dir": [], "cap": capitulo, "marca": marca}
            capitulo, marca = None, None
            cenas.append(atual)
        elif l.startswith("## "):
            capitulo = l[3:].strip()
        elif atual and l.startswith(">"):
            atual["dir"].append(l.lstrip("> ").strip("[]"))
        elif atual and l.strip() and not l.startswith(("<!--", "#")):
            atual["fala"].append(l.strip())

    nota = ""
    rv = v / "review.md"
    if rv.exists():
        nota = ([l.strip("# ").strip() for l in rv.read_text(encoding="utf-8").splitlines() if l.lower().lstrip("# ").startswith("nota")] or [""])[0]

    quadros_dir = CAT / "mapa" / v.name
    cards = []
    cap_chips = []
    cap_idx = 0
    n_imgs = 0
    n_epicos = 0

    for c in cenas:
        if c["cap"]:
            cap_idx += 1
            cap_id = f"cap-{cap_idx:02d}"
            cap_curto = c["cap"].split("—")[0].strip() if "—" in c["cap"] else c["cap"]
            cap_chips.append(f'<a class="chip" href="#{cap_id}">{html.escape(cap_curto)}</a>')
            cards.append(f'<h2 id="{cap_id}">{html.escape(c["cap"])}</h2>')

        n = c["n"]
        cid = f"cena-{n:02d}"
        vis_raw = c.get("visual", "")
        epico = "MOMENTO ÉPICO" in vis_raw
        if epico:
            n_epicos += 1
        eh_cartao = "cartão de capítulo" in vis_raw.lower()
        fala_raw = " ".join(c["fala"])
        fala_h = html.escape(fala_raw) if fala_raw else "<i>sem narração</i>"
        pausas = "".join(
            f'<div class="meta-row dir"><span>⏸</span><span>{html.escape(d.replace("respiro", "pausa sem voz de").replace(" | ", " s · ", 1) if d.startswith("respiro") else d)}</span></div>'
            for d in c["dir"]
        )
        mk = c.get("marca")
        selo = f'<span class="selo {mk}">{mk}</span>' if mk else ""

        # Verifica quadro-chave / still em tools/midia/catalogo/mapa/<pasta>/cena-NN.jpg
        img_p = None
        for ext in (".jpg", ".png", ".webp"):
            cand = quadros_dir / f"cena-{n:02d}{ext}"
            if cand.exists():
                img_p = cand
                break

        thumb_h = ""
        has_img = False
        if img_p is not None:
            has_img = True
            n_imgs += 1
            src = f"mapa/{v.name}/{img_p.name}?v={int(img_p.stat().st_mtime)}"
            cap_lb = f"Cena {n:02d} ({c['t']}) — {fala_raw or vis_raw}"
            thumb_h = (
                f'<div class="thumb" data-lb="{html.escape(src)}" data-cap="{html.escape(cap_lb)}">'
                f'<img src="{html.escape(src)}" alt="Quadro da cena {n:02d}" loading="lazy" decoding="async">'
                f'<span class="q-tag">★ Quadro #{n:02d}</span>'
                f'</div>'
            )

        if eh_cartao and not has_img:
            cards.append(
                f'<div class="c cartao" id="{cid}" data-img="0" data-ep="0" data-mk="{mk or ""}">'
                f'<div class="t"><b>#{n:02d}</b><span>{c["t"]}</span>{selo}</div>'
                f'<div class="body"><div class="cap-badge">Cartão de capítulo</div><p class="fala" style="margin:4px 0 0"><b>{fala_h}</b></p>{pausas}</div>'
                f'</div>'
            )
            continue

        vis_txt = vis_raw.replace("MOMENTO ÉPICO: ", "")
        sfx_h = f'<div class="meta-row"><span>🔊</span><span>{html.escape(c["sfx"])}</span></div>' if c.get("sfx") and c["sfx"].lower() != "nenhum" else ""
        ep_pill = '<span class="badge and">★ Momento épico</span>' if epico else ""
        mapa_lk = f'<a class="lk-mapa" href="mapa.html#{cid}">Ver no mapa ↗</a>'
        cls = "c" + (" ep" if epico else "") + (" has-img" if has_img else "") + (f" {mk}" if mk else "")

        cards.append(
            f'<article class="{cls}" id="{cid}" data-img="{"1" if has_img else "0"}" data-ep="{"1" if epico else "0"}" data-mk="{mk or ""}">'
            f'<div class="t"><b>#{n:02d}</b><span>{c["t"]}</span>{selo}</div>'
            f'<div class="body">'
            f'<div class="top-row">{ep_pill}{mapa_lk}</div>'
            f'<p class="fala">{fala_h}</p>'
            f'<div class="meta">'
            f'<div class="meta-row"><span>👁</span><span>{html.escape(vis_txt)}</span></div>'
            f'{sfx_h}{pausas}'
            f'</div></div>'
            f'{thumb_h}'
            f'</article>'
        )

    palavras = sum(len(" ".join(c["fala"]).split()) for c in cenas)
    brief_p = v / "brief.md"
    # operacional: 156 wpm falando (medido no pm_santa 0,88; pausas sem voz somadas à parte abaixo)
    wpm = float(next((l.split(":")[1] for l in brief_p.read_text(encoding="utf-8").splitlines() if l.startswith("wpm:")), 156)) if brief_p.exists() else 156.0
    pausa_s = sum(int(m) for c in cenas for d in c["dir"] for m in re.findall(r"^(?:respiro\s+(\d+))", d))
    pausa_s += sum(int(m) for c in cenas for d in c["dir"] if d.startswith("cart") for m in re.findall(r"(\d+)\s*s\b", d)[:1])
    dur = palavras / wpm + pausa_s / 60
    n_novo = sum(c.get("marca") == "novo" for c in cenas)
    n_mudou = sum(c.get("marca") == "mudou" for c in cenas)
    vozes = sorted(CAT.glob("*-voz-*.mp3"), key=lambda p: p.stat().st_mtime, reverse=True)
    audio_box = (
        f'<div class="kpi" style="margin:0 0 14px;display:flex;flex-wrap:wrap;align-items:center;gap:12px">'
        f'<div><b>🎧 Narração completa (Kokoro GPU)</b><span>Ouça o roteiro inteiro acompanhando a decupagem visual cena a cena</span></div>'
        f'<audio controls preload="metadata" src="{html.escape(vozes[0].name)}" style="flex:1;min-width:260px;height:38px"></audio>'
        f'</div>'
    ) if vozes else ""

    page = f"""<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Roteiro — {html.escape(titulo[:1].upper() + titulo[1:])}</title>
<style>
:root{{--bg:#121110;--shell:#1a1815;--shell2:#23201b;--line:#363229;--fg:#efe9de;--mut:#a69e8f;--ac:#e8b54a;--ok:#5fbf7a;--lk:#7ec4ff}}
*{{box-sizing:border-box}}html{{color-scheme:dark;scroll-behavior:smooth}}
body{{margin:0;background:var(--bg);color:var(--fg);font:15.5px/1.55 system-ui,-apple-system,sans-serif;-webkit-font-smoothing:antialiased}}
main{{max-width:960px;margin:0 auto;padding:0 16px 76px}}
{NAV_CSS}
{LIGHTBOX_CSS}
h1{{font-size:22px;margin:0 0 6px}}
h2{{font-size:13.5px;margin:28px 0 10px;color:var(--ac);text-transform:uppercase;letter-spacing:.06em;scroll-margin-top:115px}}
.sub{{color:var(--mut);font-size:14px;margin:0 0 12px}}
.kpis{{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:8px;margin:12px 0 14px}}
.kpi{{background:var(--shell);border:1px solid var(--line);border-radius:10px;padding:10px 12px}}
.kpi b{{display:block;font-size:17px;line-height:1.2;margin-bottom:2px;font-variant-numeric:tabular-nums}}
.kpi span{{font-size:12px;color:var(--mut)}}
.badge{{display:inline-flex;align-items:center;font-size:11.5px;font-weight:700;padding:2px 8px;border-radius:999px;border:1px solid var(--line)}}
.badge.ok{{color:var(--ok);border-color:#2f593b;background:#142318}}
.badge.and{{color:var(--ac);border-color:#695220;background:#262013}}
.bar{{position:sticky;top:52px;z-index:20;background:rgba(18,17,16,.94);backdrop-filter:blur(8px);padding:9px 0;margin:0 0 14px;border-bottom:1px solid var(--line);display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between}}
.flt,.chips{{display:flex;flex-wrap:wrap;gap:5px}}
.flt button,.chip{{background:var(--shell);border:1px solid var(--line);color:var(--fg);border-radius:999px;padding:4px 10px;font-size:12px;cursor:pointer;text-decoration:none}}
.flt button.on,.flt button:hover,.chip:hover{{border-color:var(--ac);color:var(--ac);background:var(--shell2)}}
.c{{display:grid;grid-template-columns:56px 1fr;gap:12px;background:var(--shell);border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin:0 0 9px;scroll-margin-top:115px;align-items:start}}
.c.has-img{{grid-template-columns:56px 1fr 220px}}
.c.ep{{border-color:var(--ac);background:linear-gradient(180deg,#211d15,#191713)}}
.c.cartao{{background:linear-gradient(90deg,#201c15,#161411);border-style:dashed}}
.c.novo{{border-left:4px solid #5fbf7a}}.c.mudou{{border-left:4px solid #6fa8dc}}
.t{{display:flex;flex-direction:column;gap:2px;color:var(--mut);font-size:12.5px;font-variant-numeric:tabular-nums;padding-top:1px}}
.t b{{color:var(--fg);font-size:13.5px}}
.selo{{display:inline-block;margin-top:4px;font-size:10.5px;font-weight:700;text-transform:uppercase}}
.selo.novo{{color:#5fbf7a}}.selo.mudou{{color:#6fa8dc}}
.body{{min-width:0}}
.top-row{{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:5px}}
.lk-mapa{{margin-left:auto;font-size:12px;color:var(--lk);text-decoration:none;opacity:.85}}
.lk-mapa:hover{{text-decoration:underline;opacity:1}}
.fala{{margin:0 0 8px;font-size:16px;line-height:1.5;color:var(--fg)}}
.meta{{display:flex;flex-direction:column;gap:4px;border-top:1px solid #2a2620;padding-top:7px}}
.meta-row{{display:grid;grid-template-columns:18px 1fr;gap:6px;font-size:13px;color:var(--mut);line-height:1.4}}
.meta-row.dir{{color:var(--ac)}}
.cap-badge{{display:inline-block;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--ac)}}
.thumb{{position:relative;border-radius:9px;overflow:hidden;border:1px solid var(--line);cursor:zoom-in;aspect-ratio:16/9;background:#0a0908}}
.thumb:hover{{border-color:var(--ac)}}
.thumb img{{width:100%;height:100%;object-fit:cover;display:block;transition:transform .2s}}
.thumb:hover img{{transform:scale(1.03)}}
.q-tag{{position:absolute;bottom:6px;left:6px;background:rgba(12,11,10,.82);color:var(--ac);font-size:11px;font-weight:700;padding:2px 7px;border-radius:5px}}
.hide{{display:none!important}}
@media(max-width:720px){{.c.has-img{{grid-template-columns:48px 1fr}}.thumb{{grid-column:1/-1;max-width:340px}}}}
</style></head><body>
{render_nav('roteiro.html', v)}
<main>
<h1>{html.escape(titulo[:1].upper() + titulo[1:])}</h1>
<p class="sub">Leitura cena a cena com miniaturas dos quadros-chave (clique na imagem para ampliar). {f'<span class="badge ok">{html.escape(nota)}</span>' if nota else ''}</p>

<div class="kpis">
  <div class="kpi"><b>{len(cenas)}</b><span>Cenas no roteiro</span></div>
  <div class="kpi"><b>{palavras}</b><span>Palavras ({wpm:.0f} ppm)</span></div>
  <div class="kpi"><b>~{int(dur)}:{round(dur % 1 * 60):02d}</b><span>Duração (+ {pausa_s}s pausas)</span></div>
  <div class="kpi"><b>{n_imgs}</b><span>Cenas com quadro-chave</span></div>
</div>
{audio_box}

<div class="bar">
  <div class="flt">
    <button class="on" data-f="all">Todas ({len(cenas)})</button>
    <button data-f="img">Com imagem ({n_imgs})</button>
    {f'<button data-f="ep">★ Épicos ({n_epicos})</button>' if n_epicos else ''}
    {f'<button data-f="mk">Alteradas ({n_novo + n_mudou})</button>' if (n_novo + n_mudou) else ''}
  </div>
  <div class="chips">{''.join(cap_chips)}</div>
</div>

{''.join(cards)}
</main>
<script>
const flts=document.querySelectorAll('.flt button');
const cards=document.querySelectorAll('.c');
flts.forEach(b=>b.addEventListener('click',()=>{{
  flts.forEach(x=>x.classList.remove('on'));
  b.classList.add('on');
  const f=b.dataset.f;
  cards.forEach(el=>{{
    const show=(f==='all')||(f==='img'&&el.dataset.img==='1')||(f==='ep'&&el.dataset.ep==='1')||(f==='mk'&&el.dataset.mk!=='');
    el.classList.toggle('hide',!show);
  }});
}}));
</script>
{LIGHTBOX_HTML_JS}
</body></html>"""
    OUT.write_text(page, encoding="utf-8")
    print(f"{len(cenas)} cenas, {n_imgs} miniaturas → {OUT.relative_to(REPO)}\n{link_seguro('roteiro.html')}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
