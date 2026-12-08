#!/usr/bin/env python3
"""Página visual do mapa de cenas de um vídeo: agrupada por bloco, com destaque grande
para quadros-chave (`cena-NN.jpg`), stills dos blocos (`blocos/*/stills/`), folhas de
contato (`logs/*-folha.jpg`), cards limpos e detalhes técnicos colapsáveis.

Uso: python3 pipeline/catalogo/mapa.py <pasta-do-vídeo>
Saída: media/catalogo/mapa.html + link pelo IP da rede.
"""
from __future__ import annotations

import html
import json
import os
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from _nav import CAT, LIGHTBOX_CSS, LIGHTBOX_HTML_JS, NAV_CSS, REPO, garantir_symlink, render_nav  # noqa: E402
from link import link  # noqa: E402

OUT = CAT / "mapa.html"
LINHA = re.compile(r"^\|\s*(\d{2})([a-z]?)\s*(★)?\s*\|\s*(\d{1,2}:\d{2})\s*\|(.*)\|\s*$")


def link_seguro(pagina: str) -> str:
    try:
        return link(pagina)
    except OSError:
        return f"http://127.0.0.1:8780/{pagina.lstrip('/')}"


def parse_tempo(t: str) -> int:
    m = re.match(r"(\d+):(\d{2})", t.strip())
    return int(m[1]) * 60 + int(m[2]) if m else 0


def frase_curta(txt: str, lim: int = 120) -> str:
    """Resumo enxuto de 'o que aparece', sem jargão de bastidor."""
    txt = re.sub(r"`[^`]*`", "", txt).strip()
    if not txt:
        return ""
    txt = txt[:1].upper() + txt[1:]
    if len(txt) <= lim:
        return txt
    corte = txt[:lim].rsplit(" ", 1)[0].rstrip(".,;:")
    return corte + "…"


def bloco_id_de_titulo(raw_h3: str) -> tuple[str, str, str]:
    """Retorna (id_bloco, titulo_limpo, faixa_tempo)."""
    h = raw_h3.strip()
    m_rng = re.search(r"(\d{1,2}:\d{2}\s*[–-]\s*\d{1,2}:\d{2})", h)
    rng = m_rng[1] if m_rng else ""
    if re.match(r"(?i)^vinheta\b", h):
        return "VIN", "Vinheta do canal", rng
    m_b = re.match(r"(?i)^Bloco\s+(\d+)\s*[—–-]\s*(.+)$", h)
    if m_b:
        bid = f"B{int(m_b[1]):02d}"
        tit = re.sub(r"\s*\((?:cart|cena)[^)]*\)", "", m_b[2]).strip()
        return bid, tit, rng
    return "BL", re.sub(r"\s*\([^)]*\)", "", h).strip(), rng


def achar_blocos_dir(v: Path) -> Path | None:
    """Descobre a pasta media/<canal>/<slug>/blocos a partir de mixagem.json, bloco.sh ou slug."""
    mix_p = v / "mixagem.json"
    if mix_p.exists():
        try:
            mix = json.loads(mix_p.read_text(encoding="utf-8"))
            if mix.get("blocos"):
                p = REPO / mix["blocos"]
                if p.is_dir():
                    return p
        except (OSError, json.JSONDecodeError):
            pass
    bloco_sh = v / "cenas" / "_motor" / "bloco.sh"
    if bloco_sh.exists():
        txt = bloco_sh.read_text(encoding="utf-8", errors="ignore")
        m = re.search(r"media/[A-Za-z0-9_./-]+/blocos", txt)
        if m and (REPO / m[0]).is_dir():
            return REPO / m[0]
    canal = v.parents[1].name if len(v.parents) >= 2 else ""
    media_canal = REPO / "media" / canal
    if media_canal.is_dir():
        sem_data = re.sub(r"^\d{4}-\d{2}-\d{2}-", "", v.name)
        tokens = [t for t in sem_data.split("-") if len(t) >= 4]
        for d in sorted(media_canal.iterdir()):
            if d.is_dir() and any(d.name == s or s.startswith(d.name) for s in [v.name, sem_data] + tokens):
                if (d / "blocos").is_dir():
                    return d / "blocos"
    return None


def stills_do_bloco(blocos_dir: Path | None, bid: str) -> list[tuple[float, Path]]:
    if not blocos_dir:
        return []
    st_dir = blocos_dir / bid / "stills"
    if not st_dir.is_dir():
        return []
    out = []
    for p in st_dir.iterdir():
        if p.suffix.lower() in (".png", ".jpg", ".jpeg", ".webp"):
            m = re.search(r"t(\d+(?:\.\d+)?)", p.stem)
            t = float(m[1]) if m else 0.0
            out.append((t, p))
    return sorted(out, key=lambda x: (x[0], x[1].name))


def ler_mapa(v: Path) -> tuple[list[dict], str, str]:
    linhas = (v / "mapa.md").read_text(encoding="utf-8").splitlines()
    titulo = next((l.lstrip("# ").strip() for l in linhas if l.startswith("# ")), "Mapa de cenas")
    aprov = next((l.split(":", 1)[1].strip().lower() for l in linhas if l.startswith("APROVADO_MAPA:")), "nao")
    blocos: list[dict] = []
    bloco_atual: dict | None = None
    dentro = False
    cp_idx = 0

    for l in linhas:
        if l.startswith("## "):
            dentro = l[3:].strip().lower() == "cenas"
            continue
        if not dentro:
            continue
        if l.startswith("### "):
            bid, tit, rng = bloco_id_de_titulo(l[4:])
            epico = "épico" in l.lower()
            bloco_atual = {"id": bid, "titulo": tit, "faixa": rng, "epico": epico, "cenas": []}
            blocos.append(bloco_atual)
            continue
        m = LINHA.match(l)
        if not m or bloco_atual is None:
            continue
        col = [c.strip() for c in m[5].split("|")]
        while len(col) < 5:
            col.append("")
        n = int(m[1])
        sub = m[2]
        chave = bool(m[3])
        tempo = m[4]
        momento = {
            "cod": f"{n:02d}{sub}",
            "t": tempo,
            "visual": col[0],
            "gatilho": col[1],
            "camera": col[2],
            "som": col[3],
            "material": col[4],
        }
        cenas = bloco_atual["cenas"]
        if cenas and cenas[-1]["n"] == n:
            cenas[-1]["momentos"].append(momento)
            cenas[-1]["chave"] |= chave
            cenas[-1]["arquivo"] |= "a licenciar" in col[4].lower() or "arquivo" in col[4].lower()
            continue
        eh_cartao = "cartão de capítulo" in col[4].lower() or "cartão de capítulo" in col[0].lower()
        cp_id = ""
        if eh_cartao:
            cp_idx += 1
            cp_id = f"CP{cp_idx}"
        cenas.append({
            "n": n,
            "t": tempo,
            "t_s": parse_tempo(tempo),
            "txt": col[0],
            "chave": chave,
            "cartao": eh_cartao,
            "cp_id": cp_id,
            "arquivo": "a licenciar" in col[4].lower() or "arquivo" in col[4].lower(),
            "momentos": [momento],
        })
    return blocos, aprov, titulo


def escolher_still(c_ts: int, min_ts: int, span: int, stills: list[tuple[float, Path]], usados: set[str]) -> tuple[float, Path] | None:
    if not stills:
        return None
    frac = max(0.0, min(1.0, (c_ts - min_ts) / max(1, span)))
    max_st = max(s[0] for s in stills) or 1.0
    alvo = frac * max_st
    ordenados = sorted(stills, key=lambda x: abs(x[0] - alvo))
    for cand in ordenados:
        if cand[1].name not in usados:
            usados.add(cand[1].name)
            return cand
    return ordenados[0]


def main() -> int:
    if len(sys.argv) < 2:
        print("Uso: python3 pipeline/catalogo/mapa.py <pasta-do-vídeo>", file=sys.stderr)
        return 1
    v = Path(sys.argv[1]).resolve()
    blocos, aprov, titulo = ler_mapa(v)
    pasta = v.name
    quadros_dir = CAT / "mapa" / pasta
    quadros_dir.mkdir(parents=True, exist_ok=True)

    blocos_dir = achar_blocos_dir(v)
    tem_sym_blocos = garantir_symlink(quadros_dir / "_blocos", blocos_dir) if blocos_dir else False
    logs_dir = v / "logs"
    tem_sym_logs = garantir_symlink(quadros_dir / "_logs", logs_dir) if logs_dir.is_dir() else False

    secoes_html = []
    chips_html = []
    n_cenas = n_q = n_stills_usados = n_falta = n_folhas = 0

    for b in blocos:
        bid = b["id"]
        chips_html.append(f'<a class="chip" href="#blk-{bid}">{html.escape(bid)}</a>')
        stills_b = stills_do_bloco(blocos_dir, bid) if tem_sym_blocos else []
        usados: set[str] = set()
        cenas_normais = [c for c in b["cenas"] if not c["cartao"]]
        min_ts = min((c["t_s"] for c in cenas_normais), default=0)
        max_ts = max((c["t_s"] for c in cenas_normais), default=min_ts + 1)
        span = max(1, max_ts - min_ts + 8)

        cards_html = []
        for c in b["cenas"]:
            n_cenas += 1
            cid = f"cena-{c['n']:02d}"
            if c["cartao"]:
                cp_stills = stills_do_bloco(blocos_dir, c["cp_id"]) if (tem_sym_blocos and c["cp_id"]) else []
                cp_img = ""
                if cp_stills:
                    _, sp = cp_stills[-1]
                    src = f"mapa/{pasta}/_blocos/{c['cp_id']}/stills/{sp.name}"
                    cp_img = f'<img class="cap-img" src="{src}" alt="{html.escape(c["txt"])}" loading="lazy" decoding="async" data-lb="{src}" data-cap="{html.escape(c["txt"])}">'
                cards_html.append(
                    f'<div class="cap" id="{cid}" data-kind="cap">{cp_img}'
                    f'<div class="cap-tx"><span class="tag">{html.escape(c["cp_id"] or "CAP")} · {c["t"]}</span>'
                    f'<strong>{html.escape(re.sub(r"^Cartão de capítulo:\s*", "", c["txt"], flags=re.I))}</strong></div></div>'
                )
                continue

            img_kf = quadros_dir / f"cena-{c['n']:02d}.jpg"
            img_src = ""
            img_tag = ""
            kind_attr = "scene"
            if img_kf.exists():
                n_q += 1
                img_src = f"mapa/{pasta}/{img_kf.name}?v={int(img_kf.stat().st_mtime)}"
                img_tag = "★ Quadro-chave"
                kind_attr = "key"
            else:
                st = escolher_still(c["t_s"], min_ts, span, stills_b, usados)
                if st:
                    n_stills_usados += 1
                    st_t, st_p = st
                    img_src = f"mapa/{pasta}/_blocos/{bid}/stills/{st_p.name}"
                    img_tag = f"{bid} · {st_t:.0f}s"
                    kind_attr = "still"
                elif c["chave"]:
                    n_falta += 1
                    kind_attr = "key"

            cap_full = f"Cena {c['n']:02d} ({c['t']}) — {frase_curta(c['txt'], 200)}"
            if img_src:
                media_h = (
                    f'<div class="vis" data-lb="{html.escape(img_src)}" data-cap="{html.escape(cap_full)}">'
                    f'<img src="{html.escape(img_src)}" alt="Cena {c["n"]:02d}" loading="lazy" decoding="async">'
                    f'<span class="ov-l">#{c["n"]:02d} · {c["t"]}</span>'
                    f'<span class="ov-r{" gold" if c["chave"] else ""}">{html.escape(img_tag)}</span>'
                    f'</div>'
                )
            else:
                media_h = (
                    f'<div class="ph"><span>#{c["n"]:02d} · {c["t"]}</span>'
                    f'<small>{"quadro-chave a fazer" if c["chave"] else "sem prévia"}</small></div>'
                )

            # Detalhes colapsáveis (momentos, gatilho, câmera, som, material)
            det_linhas = []
            for mom in c["momentos"]:
                campos = []
                if mom["gatilho"]:
                    campos.append(f'<b>Gatilho:</b> {html.escape(mom["gatilho"])}')
                if mom["camera"]:
                    campos.append(f'<b>Câmera:</b> {html.escape(mom["camera"])}')
                if mom["som"]:
                    campos.append(f'<b>Som:</b> {html.escape(mom["som"])}')
                if mom["material"]:
                    campos.append(f'<b>Material:</b> {html.escape(mom["material"])}')
                det_linhas.append(
                    f'<div class="mom"><div class="mom-h"><b>{html.escape(mom["cod"])}</b> · {mom["t"]} — {html.escape(mom["visual"])}</div>'
                    f'<div class="mom-m">{" · ".join(campos)}</div></div>'
                )
            n_moms = len(c["momentos"])
            badges = []
            if n_moms > 1:
                badges.append(f"{n_moms} momentos")
            if c["arquivo"]:
                badges.append("arquivo")
            sum_lbl = "Detalhes" + (f" ({' · '.join(badges)})" if badges else "")

            cls_card = "card" + (" key" if c["chave"] else "") + (" has-img" if img_src else " no-img")
            cards_html.append(
                f'<article class="{cls_card}" id="{cid}" data-kind="{kind_attr}" data-hasimg="{"1" if img_src else "0"}">'
                f'{media_h}'
                f'<div class="body">'
                f'<p class="lead">{html.escape(frase_curta(c["txt"]))}</p>'
                f'<details class="det"><summary>{html.escape(sum_lbl)}</summary>{"".join(det_linhas)}</details>'
                f'</div></article>'
            )

        # Galeria colapsável do bloco (folha de contato + stills completos)
        folha_p = logs_dir / f"{bid}-folha.jpg"
        tem_folha = tem_sym_logs and folha_p.exists()
        if tem_folha:
            n_folhas += 1
        gal_html = ""
        if tem_folha or stills_b:
            partes_g = []
            if tem_folha:
                fsrc = f"mapa/{pasta}/_logs/{folha_p.name}?v={int(folha_p.stat().st_mtime)}"
                partes_g.append(
                    f'<div class="folha-box"><p class="sub" style="margin:0 0 6px">Folha de contato ({bid}-folha.jpg) — clique para ampliar</p>'
                    f'<img class="folha" src="{fsrc}" alt="Folha {bid}" loading="lazy" decoding="async" data-lb="{fsrc}" data-cap="Folha de contato {bid} — {html.escape(b["titulo"])}"></div>'
                )
            if stills_b:
                thumbs = "".join(
                    f'<img src="mapa/{pasta}/_blocos/{bid}/stills/{sp.name}" alt="{bid} {st_t:.1f}s" loading="lazy" decoding="async" '
                    f'data-lb="mapa/{pasta}/_blocos/{bid}/stills/{sp.name}" data-cap="{bid} ({html.escape(b["titulo"])}) — {st_t:.1f}s">'
                    for st_t, sp in stills_b
                )
                partes_g.append(f'<div class="strip">{thumbs}</div>')
            lbl_g = f"Galeria do bloco {bid}: " + " + ".join(
                x for x in ("folha de contato" if tem_folha else "", f"{len(stills_b)} stills" if stills_b else "") if x
            )
            gal_html = f'<details class="gal"><summary>{html.escape(lbl_g)}</summary>{"".join(partes_g)}</details>'

        ep_badge = '<span class="ep">Momento épico</span>' if b["epico"] else ""
        secoes_html.append(
            f'<section class="blk" id="blk-{bid}">'
            f'<div class="blk-h"><span class="bid">{html.escape(bid)}</span><h2>{html.escape(b["titulo"])}</h2>'
            f'{ep_badge}<span class="rng">{html.escape(b["faixa"])} · {len(b["cenas"])} cenas</span></div>'
            f'<div class="grid">{"".join(cards_html)}</div>'
            f'{gal_html}'
            f'</section>'
        )

    est_badge = (
        '<span class="st ok">Aprovado</span>' if aprov == "sim"
        else '<span class="st wait">Aguardando aprovação</span>'
    )
    page = f"""<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Mapa visual — {html.escape(titulo)}</title>
<style>
:root{{--bg:#121110;--shell:#1a1815;--shell2:#23201b;--line:#363229;--fg:#efe9de;--mut:#a69e8f;--ac:#e8b54a;--ok:#5fbf7a;--lk:#7ec4ff}}
*{{box-sizing:border-box}}html{{color-scheme:dark;scroll-behavior:smooth}}
body{{margin:0;background:var(--bg);color:var(--fg);font:15px/1.5 system-ui,-apple-system,sans-serif}}
main{{max-width:1180px;margin:0 auto;padding:0 16px 80px}}
{NAV_CSS}
.top{{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-bottom:6px}}
h1{{font-size:22px;margin:0}}
.st{{font-size:12px;font-weight:700;padding:3px 10px;border-radius:999px;border:1px solid var(--line)}}
.st.ok{{color:var(--ok);border-color:#2f593b;background:#16241a}}
.st.wait{{color:var(--ac);border-color:#695220;background:#262013}}
.sub{{color:var(--mut);font-size:14px;margin:0 0 14px}}
.bar{{position:sticky;top:52px;z-index:20;background:rgba(18,17,16,.94);backdrop-filter:blur(8px);padding:10px 0;margin:0 0 18px;border-bottom:1px solid var(--line);display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between}}
.flt,.chips{{display:flex;flex-wrap:wrap;gap:5px}}
.flt button,.chip{{background:var(--shell);border:1px solid var(--line);color:var(--fg);border-radius:999px;padding:4px 11px;font-size:12px;cursor:pointer;text-decoration:none}}
.flt button.on,.flt button:hover,.chip:hover{{border-color:var(--ac);color:var(--ac);background:var(--shell2)}}
.blk{{margin:0 0 34px;scroll-margin-top:115px}}
.card,.cap{{scroll-margin-top:115px}}
.blk-h{{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 12px;padding-bottom:8px;border-bottom:1px solid var(--line)}}
.blk-h h2{{font-size:17px;margin:0;color:var(--fg)}}
.bid{{background:var(--ac);color:#17130c;font-weight:800;font-size:12px;padding:2px 8px;border-radius:6px;letter-spacing:.04em}}
.ep{{font-size:11px;font-weight:700;text-transform:uppercase;color:#17130c;background:#f0945b;padding:2px 8px;border-radius:999px}}
.rng{{margin-left:auto;font-size:13px;color:var(--mut);font-variant-numeric:tabular-nums}}
.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:12px}}
.card{{background:var(--shell);border:1px solid var(--line);border-radius:12px;overflow:hidden;display:flex;flex-direction:column;transition:border-color .15s}}
.card:hover{{border-color:#5a5242}}
.card.key{{border-color:var(--ac);box-shadow:0 0 0 1px rgba(232,181,74,.25)}}
@media(min-width:920px){{.card.key{{grid-column:span 2}}}}
.vis{{position:relative;aspect-ratio:16/9;background:#090908;cursor:zoom-in;overflow:hidden}}
.vis img{{width:100%;height:100%;object-fit:cover;display:block;transition:transform .2s}}
.vis:hover img{{transform:scale(1.02)}}
.ov-l,.ov-r{{position:absolute;bottom:8px;padding:3px 8px;border-radius:6px;font-size:12px;font-weight:600;background:rgba(12,11,10,.78);backdrop-filter:blur(4px);color:#f3ede2;font-variant-numeric:tabular-nums}}
.ov-l{{left:8px}}.ov-r{{right:8px;color:var(--mut)}}
.ov-r.gold{{background:rgba(232,181,74,.92);color:#17130c}}
.ph{{aspect-ratio:16/9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:var(--mut);font-size:13px;background:repeating-linear-gradient(45deg,#1d1a16 0 12px,#171512 12px 24px)}}
.body{{padding:10px 12px 12px;display:flex;flex-direction:column;gap:8px;flex:1}}
.lead{{margin:0;font-size:14px;color:var(--fg);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}}
.det summary{{cursor:pointer;font-size:12px;color:var(--mut);list-style:none;user-select:none}}
.det summary::-webkit-details-marker{{display:none}}
.det summary::before{{content:"▸ ";color:var(--ac)}}
.det[open] summary::before{{content:"▾ "}}
.mom{{margin-top:8px;padding-top:8px;border-top:1px solid #2a2620;font-size:13px}}
.mom-h{{color:var(--fg);margin-bottom:3px}}
.mom-m{{color:var(--mut);font-size:12px;line-height:1.45}}
.cap{{grid-column:1/-1;display:flex;align-items:center;gap:12px;background:linear-gradient(90deg,#201c15,#161411);border:1px dashed var(--line);border-radius:10px;padding:8px 12px}}
.cap-img{{width:110px;aspect-ratio:16/9;object-fit:cover;border-radius:6px;cursor:zoom-in;flex-shrink:0}}
.cap-tx{{display:flex;flex-direction:column;gap:2px}}
.cap-tx .tag{{font-size:11px;color:var(--ac);font-weight:700;text-transform:uppercase;letter-spacing:.05em}}
.cap-tx strong{{font-size:15px}}
.gal{{margin-top:12px;background:var(--shell);border:1px solid var(--line);border-radius:10px;padding:8px 12px}}
.gal summary{{cursor:pointer;font-size:13px;color:var(--lk);font-weight:600}}
.folha-box{{margin:10px 0 12px}}
.folha{{width:100%;max-height:360px;object-fit:contain;background:#0a0a09;border-radius:8px;border:1px solid var(--line);cursor:zoom-in;display:block}}
.strip{{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:6px;margin-top:10px}}
.strip img{{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:6px;cursor:zoom-in;border:1px solid #2b2720;display:block}}
.strip img:hover{{border-color:var(--ac)}}
.hide{{display:none!important}}
{LIGHTBOX_CSS}
</style></head><body>
{render_nav('mapa.html', v)}
<main>
<div class="top"><h1>{html.escape(titulo)}</h1>{est_badge}</div>
<p class="sub">{n_cenas} cenas em {len(blocos)} blocos · <b>{n_q}</b> quadros-chave ★ · <b>{n_stills_usados}</b> prévias de stills dos blocos · <b>{n_folhas}</b> folhas de contato. Clique em qualquer imagem para ampliar; abra "Detalhes" só quando quiser ver gatilho, câmera e som.</p>

<div class="bar">
  <div class="flt">
    <button class="on" data-f="all">Todas ({n_cenas})</button>
    <button data-f="key">★ Quadros-chave ({n_q + n_falta})</button>
    <button data-f="img">Com imagem ({n_q + n_stills_usados})</button>
    <button data-f="cap">Cartões</button>
  </div>
  <div class="chips">{''.join(chips_html)}</div>
</div>

{''.join(secoes_html)}
</main>

<script>
const flts=document.querySelectorAll('.flt button');
const items=document.querySelectorAll('.card,.cap');
flts.forEach(b=>b.addEventListener('click',()=>{{
  flts.forEach(x=>x.classList.remove('on'));
  b.classList.add('on');
  const f=b.dataset.f;
  items.forEach(el=>{{
    const k=el.dataset.kind, has=el.dataset.hasimg==='1';
    const show=(f==='all')||(f==='key'&&k==='key')||(f==='img'&&has)||(f==='cap'&&k==='cap');
    el.classList.toggle('hide',!show);
  }});
}}));
</script>
{LIGHTBOX_HTML_JS}
</body></html>"""
    OUT.write_text(page, encoding="utf-8")
    print(f"{n_cenas} cenas ({len(blocos)} blocos), {n_q} quadros-chave, {n_stills_usados} stills, {n_folhas} folhas → {OUT.relative_to(REPO)}\n{link_seguro('mapa.html')}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
