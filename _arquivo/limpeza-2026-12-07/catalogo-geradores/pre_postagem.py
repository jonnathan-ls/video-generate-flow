#!/usr/bin/env python3
"""Painel de Pré-Postagem (`media/catalogo/pre-postagem.html`).

Reúne tudo antes de agendar no YouTube Studio:
- 6 lapidações do Título A (clicar atualiza ao vivo todos os 10 cards do feed)
- 10 Thumbnails concorrentes em 1280×720 baseadas em arquétipos reais de outliers (PT & EN),
  com seleção interativa das 3 do Teste A/B + botão de copiar escolha
- Toggle Desktop / Mobile (390px) / Miniatura 160×90
- Preview real da Descrição (corte exato das 2 primeiras linhas antes do "...mais"), capítulos e tags.

Uso: python3 pipeline/catalogo/pre_postagem.py [pasta-do-video]
"""
from __future__ import annotations

import html
import json
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageEnhance, ImageFont

sys.path.insert(0, str(Path(__file__).parent))
from _nav import CAT, LIGHTBOX_CSS, LIGHTBOX_HTML_JS, NAV_CSS, garantir_symlink, render_nav  # noqa: E402
from link import link  # noqa: E402

REPO = Path(__file__).resolve().parents[2]
FONT_ANTON = REPO / "media" / "pt-br-historia" / "brand" / "fonts" / "Anton-Regular.ttf"
FONT_SERIF = Path("/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf")
FONT_SANS = Path("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf")
OUT_DIR = REPO / "media" / "pt-br-historia" / "cemiterio" / "pre_postagem"
OUT_HTML = CAT / "pre-postagem.html"


def fonte(path: Path, size: int):
    for p in (path, FONT_ANTON, FONT_SANS):
        if p.exists():
            try:
                return ImageFont.truetype(str(p), size)
            except OSError:
                pass
    return ImageFont.load_default()


def draw_outlined(draw: ImageDraw.ImageDraw, pos: tuple[int, int], txt: str, f, fill, stroke=6):
    x, y = pos
    for dx in (-stroke, 0, stroke):
        for dy in (-stroke, 0, stroke):
            if dx or dy:
                draw.text((x + dx, y + dy), txt, font=f, fill=(0, 0, 0, 240))
    draw.text((x, y + stroke + 2), txt, font=f, fill=(0, 0, 0, 200))
    draw.text((x, y), txt, font=f, fill=fill)


def add_left_grad(im: Image.Image, width=620, max_alpha=195) -> Image.Image:
    grad = Image.new("RGBA", im.size, (0, 0, 0, 0))
    gd = ImageDraw.Draw(grad)
    for x in range(width):
        a = int(max_alpha * ((1 - x / width) ** 1.45))
        gd.line([(x, 0), (x, im.height)], fill=(8, 10, 14, a))
    return Image.alpha_composite(im, grad)


def compor_t01_ou_anton(base: Path, dst: Path, linhas: list[tuple[str, bool]], font_sz=114, y0=None):
    im = Image.open(base).convert("RGBA").resize((1280, 720), Image.Resampling.LANCZOS)
    im = add_left_grad(im, 640, 200)
    draw = ImageDraw.Draw(im)
    f = fonte(FONT_ANTON, font_sz)
    y = y0 if y0 is not None else (142 if len(linhas) == 3 else 198)
    for txt, am in linhas:
        cor = (255, 212, 42, 255) if am else (255, 255, 255, 255)
        draw_outlined(draw, (56, y), txt, f, cor, stroke=6)
        y += int(font_sz * 1.12)
    im.convert("RGB").save(dst, quality=90, optimize=True)


def compor_zero_texto(base: Path, dst: Path):
    im = Image.open(base).convert("RGB").resize((1280, 720), Image.Resampling.LANCZOS)
    im = ImageEnhance.Contrast(im).enhance(1.06)
    im.save(dst, quality=90, optimize=True)


def compor_venice_box(base: Path, dst: Path):
    """Arquétipo Primal Space 'Crazy Engineering of Venice' (11M): caixa limpa + seta curva branca."""
    im = Image.open(base).convert("RGBA").resize((1280, 720), Image.Resampling.LANCZOS)
    draw = ImageDraw.Draw(im)
    f = fonte(FONT_ANTON, 76)
    bx0, by0, bx1, by1 = 672, 114, 1228, 324
    draw.rounded_rectangle((bx0, by0, bx1, by1), radius=14, fill=(10, 12, 16, 232), outline=(255, 212, 42, 255), width=5)
    draw.text((bx0 + 34, by0 + 18), "3 METROS", font=f, fill=(255, 212, 42, 255))
    draw.text((bx0 + 34, by0 + 106), "ABAIXO", font=f, fill=(255, 255, 255, 255))
    pts = [(940, 338), (908, 442), (822, 518), (690, 554), (562, 560)]
    draw.line(pts, fill=(255, 255, 255, 255), width=14, joint="curve")
    draw.polygon([(520, 560), (585, 522), (580, 598)], fill=(255, 255, 255, 255))
    im.convert("RGB").save(dst, quality=90, optimize=True)


def compor_split_screen(base: Path, dst: Path):
    """Arquétipo Split-Screen 1835 × HOJE (Ampulheta 12,4× + MrBeast)."""
    im = Image.open(base).convert("RGBA").resize((1280, 720), Image.Resampling.LANCZOS)
    draw = ImageDraw.Draw(im)
    draw.rectangle((635, 0, 645, 720), fill=(255, 255, 255, 240))
    f = fonte(FONT_ANTON, 88)
    for txt, cor, bx0, bx1 in [("1835", (255, 212, 42, 255), 34, 290), ("HOJE", (255, 255, 255, 255), 956, 1246)]:
        draw.rounded_rectangle((bx0, 30, bx1, 146), radius=12, fill=(10, 12, 18, 222))
        bb = draw.textbbox((0, 0), txt, font=f)
        tw, th = bb[2] - bb[0], bb[3] - bb[1]
        draw.text((bx0 + (bx1 - bx0 - tw) // 2 - bb[0], 30 + (116 - th) // 2 - bb[1]), txt, font=f, fill=cor)
    im.convert("RGB").save(dst, quality=90, optimize=True)


def compor_dinastias_arquivo(rugendas: Path, parking: Path, dst: Path):
    """Arquétipo 'Grandes Dinastias' (748k / 13×): gravura histórica sépia real à esquerda + frase de impacto à direita."""
    im = Image.new("RGBA", (1280, 720), (14, 12, 10, 255))
    # Lado esquerdo: gravura real de Salvador colonial (Rugendas, Domínio Público) em sépia dramático
    arc = Image.open(rugendas).convert("RGB")
    aw, ah = arc.size
    scale = max(780 / aw, 720 / ah)
    arc = arc.resize((int(aw * scale), int(ah * scale)), Image.Resampling.LANCZOS)
    cx = (arc.width - 780) // 2
    arc = arc.crop((cx, 0, cx + 780, 720))
    arc = ImageEnhance.Color(arc).enhance(0.45)
    arc = ImageEnhance.Contrast(arc).enhance(1.22)
    im.paste(arc.convert("RGBA"), (0, 0))

    # Lado direito: fundo escuro do estacionamento fundindo com degradê forte
    bg = Image.open(parking).convert("RGBA").resize((1280, 720), Image.Resampling.LANCZOS)
    bg = ImageEnhance.Brightness(bg.convert("RGB")).enhance(0.32).convert("RGBA")
    mask = Image.new("L", (1280, 720), 0)
    md = ImageDraw.Draw(mask)
    for x in range(440, 1280):
        v = int(255 * min(1.0, (x - 440) / 280))
        md.line([(x, 0), (x, 720)], fill=v)
    im = Image.composite(bg, im, mask)

    draw = ImageDraw.Draw(im)
    f_big = fonte(FONT_SERIF, 86)
    f_sub = fonte(FONT_SERIF, 62)
    draw_outlined(draw, (650, 128), "PIOR", f_big, (255, 255, 255, 255), stroke=5)
    draw_outlined(draw, (650, 226), "DO QUE", f_sub, (255, 255, 255, 255), stroke=5)
    draw_outlined(draw, (650, 304), "VOCÊ", f_big, (255, 212, 42, 255), stroke=5)
    draw_outlined(draw, (650, 404), "IMAGINA", f_big, (255, 212, 42, 255), stroke=5)
    im.convert("RGB").save(dst, quality=90, optimize=True)


def compor_brasil_outrora(base: Path, dst: Path):
    """Arquétipo 'Brasil de Outrora' (62×): 1 palavra gigante amarela no topo + faixa curta na base."""
    im = Image.open(base).convert("RGBA").resize((1280, 720), Image.Resampling.LANCZOS)
    # Degradê topo e base
    ov = Image.new("RGBA", (1280, 720), (0, 0, 0, 0))
    od = ImageDraw.Draw(ov)
    for y in range(210):
        a = int(175 * (1 - y / 210))
        od.line([(0, y), (1280, y)], fill=(6, 8, 12, a))
    for y in range(510, 720):
        a = int(210 * ((y - 510) / 210))
        od.line([(0, y), (1280, y)], fill=(6, 8, 12, a))
    im = Image.alpha_composite(im, ov)
    draw = ImageDraw.Draw(im)
    f_top = fonte(FONT_ANTON, 120)
    f_bot = fonte(FONT_ANTON, 64)
    for txt, fnt, y, cor in [
        ("SALVADOR", f_top, 20, (255, 212, 42, 255)),
        ("O CEMITÉRIO SOB O ASFALTO", f_bot, 596, (255, 255, 255, 255)),
    ]:
        bb = draw.textbbox((0, 0), txt, font=fnt)
        tw = bb[2] - bb[0]
        draw_outlined(draw, ((1280 - tw) // 2 - bb[0], y), txt, fnt, cor, stroke=6)
    im.convert("RGB").save(dst, quality=90, optimize=True)


TITULOS = [
    ("T1 (Atual aprovado)", "O estacionamento que escondeu um cemitério em Salvador", "Curto (54 car.), contraste direto e 100% fiel às fontes."),
    ("T2 (Escala + ?)", "O estacionamento que escondeu até 100 mil mortos em Salvador?", "Adiciona estaca numérica brutal (com '?' exigido pelas fontes)."),
    ("T3 (Pergunta ativa)", "Como Salvador perdeu um cemitério embaixo de um estacionamento", "Forte gatilho de curiosidade ('Como uma cidade perde...?')."),
    ("T4 (Contraste temporal)", "O cemitério de 150 anos escondido sob um estacionamento", "Destaca o peso histórico + surpresa do lugar cotidiano."),
    ("T5 (Descoberta direta)", "Escavaram um estacionamento em Salvador e acharam um cemitério", "Ação imediata (verbo de descoberta na 1ª palavra)."),
    ("T6 (Mistério conciso)", "O cemitério perdido sob um estacionamento em Salvador", "53 car., ultra-limpo no mobile, tom de documentário clássico."),
]

THUMBS = [
    {
        "id": "T01", "rec": True, "arquetipo": "Primal Space (7,2M) · Raio-X no Asfalto",
        "nome": "Fenda no Asfalto + Cruz & Y",
        "estrategia": "Molde direto do vídeo de 7,2M sobre o rei no estacionamento. Contraste azul-chuva vs. fenda âmbar; lê em 0,3 s.",
        "texto": "EMBAIXO DO ASFALTO",
    },
    {
        "id": "T02", "rec": False, "arquetipo": "Neo (16M) · Corte Subterrâneo ZERO TEXTO",
        "nome": "Subsolo Limpo (Sem Texto)",
        "estrategia": "Zero texto — o contraste entre os carros normais em cima e a câmara iluminada 3 m abaixo gera clique puro por curiosidade visual.",
        "texto": "(sem texto)",
    },
    {
        "id": "T03", "rec": False, "arquetipo": "Primal Space Veneza (11M) · Corte + Seta",
        "nome": "Corte Arquitetônico + Seta Curva",
        "estrategia": "Igreja baiana + estacionamento + corte limpo com seta branca apontando para o subsolo ('3 METROS ABAIXO').",
        "texto": "3 METROS ABAIXO",
    },
    {
        "id": "T04", "rec": True, "arquetipo": "Ampulheta (12,4×) + MrBeast · Split-Screen",
        "nome": "Tela Dividida: 1835 × HOJE",
        "estrategia": "A abordagem de tela dividida que você mencionou, calibrada para história: campo colonial em chamas/ocaso à esquerda vs. estacionamento chuvoso à direita.",
        "texto": "1835 | HOJE",
    },
    {
        "id": "T05", "rec": False, "arquetipo": "Johnny Harris (8,1M) · Pessoa + Escala Numérica",
        "nome": "Arqueóloga Tensa + Escala Numérica",
        "estrategia": "Rosto com emoção como para-rolagem (ref: 0TolBiTrUg4 8:09) + número de escala ('ATÉ 100 MIL?').",
        "texto": "ATÉ 100 MIL?",
    },
    {
        "id": "T06", "rec": False, "arquetipo": "Neo (16M) · Quadro de Investigação",
        "nome": "Mapa + Fios Vermelhos + Estacionamento",
        "estrategia": "Estética de investigação/detetive ligando fisicamente o mapa antigo de Salvador ao estacionamento moderno.",
        "texto": "A PISTA REAL",
    },
    {
        "id": "T07", "rec": False, "arquetipo": "LEMMiNO (30M) · Minimalismo Zenital ZERO TEXTO",
        "nome": "Drone 90° — Uma Vaga Brilhando",
        "estrategia": "Minimalismo hipnótico (zero texto): estacionamento cinza frio de cima com uma única vala dourada brilhando no centro.",
        "texto": "(sem texto)",
    },
    {
        "id": "T08", "rec": False, "arquetipo": "Grandes Dinastias (748k / 13×) · Arquivo Real",
        "nome": "Gravura Real de Rugendas + Choque",
        "estrategia": "Usa gravura histórica real de Salvador (Domínio Público) em sépia à esquerda + frase de alto impacto editorial à direita.",
        "texto": "PIOR DO QUE VOCÊ IMAGINA",
    },
    {
        "id": "T09", "rec": False, "arquetipo": "Brasil de Outrora (62×) · Lugar + 1 Palavra",
        "nome": "Vista Épica de Salvador + Lona Acesa",
        "estrategia": "Ancora forte no Brasil com 'SALVADOR' gigante no topo + vista ampla da cidade colonial e estacionamento iluminado.",
        "texto": "SALVADOR / O CEMITÉRIO SOB O ASFALTO",
    },
    {
        "id": "T10", "rec": False, "arquetipo": "NatGeo / Fern · Corte Noturno Sob Chuva",
        "nome": "Arqueólogo na Chuva + 3 m de Camadas",
        "estrategia": "Versão refinada da antiga C, agora 100% casada com o título A: troca 'SUMIU DO MAPA' por '3 METROS ABAIXO'.",
        "texto": "3 METROS ABAIXO",
    },
]


def gerar_todas_thumbs():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    dec_dir = REPO / "media/pt-br-historia/cemiterio/decisao"
    arq_dir = REPO / "media/pt-br-historia/cemiterio/arquivo"

    # T01: já pronta na opção A
    compor_t01_ou_anton(dec_dir / "thumb-1-base.png", OUT_DIR / "T01.jpg", [("EMBAIXO", False), ("DO", False), ("ASFALTO", True)])
    # T02: Neo zero texto
    if (OUT_DIR / "T02-base.jpg").exists():
        compor_zero_texto(OUT_DIR / "T02-base.jpg", OUT_DIR / "T02.jpg")
    # T03: Primal Space Veneza corte + seta + caixa
    if (OUT_DIR / "T03-base.jpg").exists():
        compor_venice_box(OUT_DIR / "T03-base.jpg", OUT_DIR / "T03.jpg")
    # T04: Split-screen 1835 x HOJE
    if (OUT_DIR / "T04-base.jpg").exists():
        compor_split_screen(OUT_DIR / "T04-base.jpg", OUT_DIR / "T04.jpg")
    # T05: Protagonista + ATÉ 100 MIL?
    if (OUT_DIR / "T05-base.jpg").exists():
        compor_t01_ou_anton(OUT_DIR / "T05-base.jpg", OUT_DIR / "T05.jpg", [("ATÉ", False), ("100 MIL?", True)], font_sz=126, y0=182)
    # T06: Quadro investigação + A PISTA REAL
    if (OUT_DIR / "T06-base.jpg").exists():
        compor_t01_ou_anton(OUT_DIR / "T06-base.jpg", OUT_DIR / "T06.jpg", [("A PISTA", False), ("REAL", True)], font_sz=110, y0=410)
    # T07: LEMMiNO zenital zero texto
    if (OUT_DIR / "T07-base.jpg").exists():
        compor_zero_texto(OUT_DIR / "T07-base.jpg", OUT_DIR / "T07.jpg")
    # T08: Grandes Dinastias (gravura real Rugendas + estacionamento)
    compor_dinastias_arquivo(arq_dir / "salvador-colonial-rugendas.jpg", dec_dir / "thumb-1-base.png", OUT_DIR / "T08.jpg")
    # T09: Brasil de Outrora vista ampla
    if (OUT_DIR / "T09-base.jpg").exists():
        compor_brasil_outrora(OUT_DIR / "T09-base.jpg", OUT_DIR / "T09.jpg")
    # T10: Corte noturno sob chuva refinado com 3 METROS ABAIXO
    compor_t01_ou_anton(dec_dir / "thumb-3-base.png", OUT_DIR / "T10.jpg", [("3 METROS", True), ("ABAIXO", False)], font_sz=118, y0=195)

    # Gerar grade 160x90 de conferência mobile
    grid = Image.new("RGB", (5 * 168 + 8, 2 * 98 + 8), (16, 16, 18))
    gd = ImageDraw.Draw(grid)
    for i, t in enumerate(THUMBS):
        p = OUT_DIR / f"{t['id']}.jpg"
        if not p.exists():
            continue
        im = Image.open(p).convert("RGB").resize((160, 90), Image.Resampling.LANCZOS)
        r, c = divmod(i, 5)
        x, y = 8 + c * 168, 8 + r * 98
        grid.paste(im, (x, y))
        gd.rectangle((x, y, x + 32, y + 14), fill=(0, 0, 0))
        gd.text((x + 3, y + 2), t["id"], fill=(255, 220, 60))
    grid.save(OUT_DIR / "preview160-grid.jpg", quality=92)


def main() -> int:
    v = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else REPO / "channels/pt-br-historia/videos/2026-11-24-cemiterio-salvador"
    est = (REPO / "ESTADO.md").read_text(encoding="utf-8") if (REPO / "ESTADO.md").exists() else ""
    desc = (v / "descricao.txt").read_text(encoding="utf-8") if (v / "descricao.txt").exists() else ""
    meta = json.loads((v / "metadata.json").read_text(encoding="utf-8")) if (v / "metadata.json").exists() else {}

    gerar_todas_thumbs()
    garantir_symlink(CAT / "pre-postagem-thumbs", OUT_DIR)

    # Botões de lapidação de título
    t_btns = []
    for i, (rot, tit, nota) in enumerate(TITULOS):
        cls = "tbtn on" if i == 0 else "tbtn"
        t_btns.append(
            f'<button type="button" class="{cls}" data-tit="{html.escape(tit)}" data-id="{html.escape(rot.split()[0])}">'
            f'<b>{html.escape(rot)} <small>({len(tit)} car.)</small></b>'
            f'<span>{html.escape(tit)}</span>'
            f'<em>{html.escape(nota)}</em></button>'
        )

    # 10 Cards de thumbnail no formato Feed YouTube
    cards = []
    for t in THUMBS:
        tid = t["id"]
        src = f"pre-postagem-thumbs/{tid}.jpg"
        rec_cls = " rec" if t["rec"] else ""
        rec_pill = '<span class="pill-rec">★ Trio A/B Recomendado</span>' if t["rec"] else ""
        sel_init = ' data-init="1"' if t["rec"] else ""
        cards.append(f"""
<article class="tcard{rec_cls}" data-tid="{tid}"{sel_init}>
  <div class="tcard-hdr">
    <span class="tid">{tid}</span>
    <span class="arq">{html.escape(t['arquetipo'])}</span>
    {rec_pill}
  </div>
  <div class="yt-card">
    <a class="yt-thumb" href="{src}" data-lb="{src}" data-cap="{tid} — {html.escape(t['nome'])} ({html.escape(t['arquetipo'])})">
      <img src="{src}" alt="{tid} — {html.escape(t['nome'])}">
      <span class="yt-dur">10:40</span>
    </a>
    <div class="yt-meta">
      <div class="yt-av">L</div>
      <div class="yt-info">
        <h3 class="yt-title js-tit">{html.escape(TITULOS[0][1])}</h3>
        <div class="yt-sub">Lacre · 142 mil visualizações · há 2 dias</div>
      </div>
    </div>
  </div>
  <div class="tcard-info">
    <strong>{html.escape(t['nome'])}</strong>
    <p>{html.escape(t['estrategia'])}</p>
  </div>
  <button type="button" class="pick-btn" data-pick="{tid}">Selecionar para Teste A/B</button>
</article>
""")

    # Preview da descrição com corte exato das 2 primeiras linhas
    desc_linhas = desc.strip().splitlines()
    preview_2l = desc_linhas[0] if desc_linhas else ""
    tags_html = "".join(f'<span class="tag">{html.escape(tg)}</span>' for tg in meta.get("tags", []))

    page = f"""<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Pré-Postagem (10 Thumbs + Títulos + Descrição) — Cemitério em Salvador</title>
<style>
:root{{--bg:#0f0f0f;--card:#181818;--card2:#212121;--bd:#303030;--fg:#f1f1f1;--mut:#aaaaaa;--gold:#e8b54a;--ok:#4ade80}}
*{{box-sizing:border-box}}
body{{margin:0;background:var(--bg);color:var(--fg);font:15px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;padding-bottom:96px}}
{NAV_CSS}
{LIGHTBOX_CSS}
.wrap{{max-width:1320px;margin:0 auto;padding:0 18px}}
.hero{{background:linear-gradient(135deg,#1d1912,#14161a);border:1px solid #3a3120;border-radius:14px;padding:18px 22px;margin-bottom:16px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px}}
.hero h1{{margin:0 0 5px;font-size:22px;color:#fff}}
.hero p{{margin:0;color:#cfc8bc;font-size:13.5px;max-width:760px}}
.modes{{display:flex;gap:8px;flex-wrap:wrap}}
.mbtn{{background:#24211c;border:1px solid #3e372a;color:#efe9de;padding:7px 13px;border-radius:999px;cursor:pointer;font-size:12.5px;font-weight:600}}
.mbtn.on{{background:var(--gold);color:#111;border-color:var(--gold)}}

/* Seletor de títulos */
.sec{{margin-bottom:22px}}
.sec-h{{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-bottom:10px}}
.sec-h h2{{margin:0;font-size:16px;color:var(--gold);text-transform:uppercase;letter-spacing:.04em}}
.sec-h span{{font-size:12.5px;color:var(--mut)}}
.tgrid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(360px,1fr));gap:9px}}
.tbtn{{text-align:left;background:var(--card);border:1px solid var(--bd);border-radius:10px;padding:10px 12px;color:var(--fg);cursor:pointer;display:flex;flex-direction:column;gap:3px;transition:border-color .15s,background .15s}}
.tbtn:hover{{border-color:#756236}}
.tbtn.on{{border-color:var(--gold);background:#241e12;box-shadow:0 0 0 1px rgba(232,181,74,.3)}}
.tbtn b{{font-size:12px;color:var(--gold)}}
.tbtn b small{{color:var(--mut);font-weight:500}}
.tbtn span{{font-size:14.5px;font-weight:700;color:#fff}}
.tbtn em{{font-size:12px;color:var(--mut);font-style:normal}}

/* Grid das 10 thumbnails */
.grid10{{display:grid;grid-template-columns:repeat(auto-fill,minmax(360px,1fr));gap:16px}}
body.mob .grid10{{grid-template-columns:1fr;max-width:400px;margin:0 auto}}
body.tiny .grid10{{grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}}
body.tiny .tcard-info,body.tiny .tcard-hdr .arq{{display:none}}

.tcard{{background:var(--card);border:1px solid var(--bd);border-radius:13px;padding:12px;display:flex;flex-direction:column;gap:9px;transition:border-color .15s,box-shadow .15s}}
.tcard.rec{{border-color:#5b4b25}}
.tcard.picked{{border-color:var(--ok);box-shadow:0 0 0 2px rgba(74,222,128,.35);background:#152019}}
.tcard-hdr{{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:11.5px}}
.tid{{background:#fff;color:#111;font-weight:800;padding:2px 7px;border-radius:5px}}
.arq{{color:var(--mut)}}
.pill-rec{{margin-left:auto;background:#2b2313;color:var(--gold);border:1px solid #6b5422;padding:1px 7px;border-radius:999px;font-weight:700;font-size:11px}}

.yt-card{{background:#0f0f0f;border-radius:10px;padding:8px;border:1px solid #262626}}
.yt-thumb{{position:relative;display:block;border-radius:8px;overflow:hidden;aspect-ratio:16/9;background:#000}}
.yt-thumb img{{width:100%;height:100%;object-fit:cover;display:block}}
.yt-dur{{position:absolute;bottom:6px;right:6px;background:rgba(0,0,0,.86);color:#fff;font-size:11.5px;font-weight:700;padding:1px 5px;border-radius:4px}}
.yt-meta{{display:flex;gap:9px;margin-top:9px}}
.yt-av{{width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,#e8b54a,#9b5e18);color:#111;font-weight:900;display:flex;align-items:center;justify-content:center;flex:0 0 32px;font-size:14px}}
.yt-title{{margin:0 0 3px;font-size:14.5px;line-height:1.3;font-weight:600;color:#f1f1f1;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}}
.yt-sub{{font-size:12px;color:var(--mut)}}
.tcard-info strong{{display:block;font-size:13.5px;color:#fff;margin-bottom:2px}}
.tcard-info p{{margin:0;font-size:12.5px;color:#bdbdbd;line-height:1.4}}
.pick-btn{{margin-top:auto;background:#252525;border:1px solid #3d3d3d;color:#fff;border-radius:8px;padding:8px 10px;font-weight:700;font-size:13px;cursor:pointer}}
.pick-btn:hover{{border-color:var(--gold);color:var(--gold)}}
.tcard.picked .pick-btn{{background:var(--ok);color:#0a1910;border-color:var(--ok)}}

/* Preview da descrição */
.desc-box{{background:var(--card);border:1px solid var(--bd);border-radius:13px;padding:16px 18px}}
.desc-cut{{background:#232323;border-radius:10px;padding:12px 14px;font-size:14px;color:#f1f1f1;margin-bottom:10px}}
.desc-cut .meta-ln{{font-weight:700;font-size:13px;margin-bottom:4px;color:#fff}}
.desc-cut .more{{color:#aaa;font-weight:700}}
.desc-full{{white-space:pre-wrap;font:13.5px/1.55 system-ui,sans-serif;background:#121212;border:1px solid #2b2b2b;border-radius:9px;padding:14px;color:#dedede;max-height:420px;overflow:auto}}
.tags{{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}}
.tag{{background:#222;border:1px solid #363636;border-radius:999px;padding:3px 10px;font-size:12px;color:#ccc}}

/* Barra fixa de seleção */
.dock{{position:fixed;bottom:0;left:0;right:0;z-index:50;background:rgba(16,16,18,.96);backdrop-filter:blur(10px);border-top:1px solid #3c3424;padding:11px 18px}}
.dock-in{{max-width:1320px;margin:0 auto;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between}}
.dock-txt{{font-size:13.5px;color:#eee}}
.dock-txt b{{color:var(--gold)}}
.copy-btn{{background:var(--gold);color:#111;border:none;border-radius:8px;padding:8px 16px;font-weight:800;font-size:13px;cursor:pointer}}
.copy-btn:hover{{filter:brightness(1.08)}}
</style>
</head>
<body>
{render_nav("pre-postagem.html", v, est)}
<div class="wrap">
  <section class="hero">
    <div>
      <h1>Pré-Postagem — Escolha o Título + Trio de Thumbnails (Teste A/B)</h1>
      <p>10 thumbnails construídas a partir de <strong>arquétipos reais de outliers</strong> (Primal Space 7,2M/11M, Neo 16M, LEMMiNO 30M, Ampulheta 12×, Brasil de Outrora 62×, Grandes Dinastias 13× e 22 breakouts PT-BR). Clique num título para testar todos os cards ao vivo e marque suas <strong>3 capas</strong>.</p>
    </div>
    <div class="modes">
      <button type="button" class="mbtn on" id="m-desk">🖥 Desktop</button>
      <button type="button" class="mbtn" id="m-mob">📱 Mobile (390px)</button>
      <button type="button" class="mbtn" id="m-tiny">🔍 Miniatura 160px</button>
    </div>
  </section>

  <section class="sec">
    <div class="sec-h">
      <h2>1. Lapidações do Título (clique para testar em todas as 10 capas ao vivo)</h2>
      <span>1 título fixo no Teste A/B de miniaturas</span>
    </div>
    <div class="tgrid">{"".join(t_btns)}</div>
  </section>

  <section class="sec">
    <div class="sec-h">
      <h2>2. As 10 Thumbnails (clique na imagem para ampliar · selecione até 3 para o Teste A/B)</h2>
      <span>Recomendação do especialista marcada em ★ (T01 Raio-X + T04 Split-Screen 1835×Hoje + T05 Arqueóloga+Escala)</span>
    </div>
    <div class="grid10">{"".join(cards)}</div>
  </section>

  <section class="sec">
    <div class="sec-h">
      <h2>3. Revisão da Descrição, Capítulos e Tags (como aparece no YouTube)</h2>
      <span>Conferir saída real de slop_check, repeticao_check e status privado antes de publicar</span>
    </div>
    <div class="desc-box">
      <div class="desc-cut">
        <div class="meta-ln">142 mil visualizações · há 2 dias · #históriadobrasil #salvador #documentário</div>
        <div>{html.escape(preview_2l)} <span class="more">...mais</span></div>
      </div>
      <details open>
        <summary style="cursor:pointer;color:var(--gold);font-weight:700;margin-bottom:8px">Descrição completa + Capítulos + Fontes + Créditos CC BY-SA 4.0</summary>
        <div class="desc-full">{html.escape(desc)}</div>
      </details>
      <div class="tags">{tags_html}</div>
    </div>
  </section>
</div>

<div class="dock">
  <div class="dock-in">
    <div class="dock-txt" id="dock-sum">Selecionado: <b>T1</b> · Teste A/B (3/3): <b>T01, T04, T05</b></div>
    <button type="button" class="copy-btn" id="btn-copy">Copiar escolha para colar no chat</button>
  </div>
</div>

{LIGHTBOX_HTML_JS}
<script>
// operacional + ref: 0TolBiTrUg4 25:48; oGjHGcmHin4 4:04 (YouTube Test & Compare: máx. 3 thumbnails)
let curTitId='T1', curTit={json.dumps(TITULOS[0][1])};
let picked=['T01','T04','T05'];

function syncUI(){{
  document.querySelectorAll('.js-tit').forEach(el=>el.textContent=curTit);
  document.querySelectorAll('.tcard').forEach(c=>{{
    const id=c.dataset.tid, on=picked.includes(id);
    c.classList.toggle('picked', on);
    c.querySelector('.pick-btn').textContent = on ? '✓ Selecionada ('+(picked.indexOf(id)+1)+'/3)' : 'Selecionar para Teste A/B';
  }});
  document.getElementById('dock-sum').innerHTML =
    `Título: <b>${{curTitId}}</b> (“${{curTit}}”) · Teste A/B (${{picked.length}}/3): <b>${{picked.join(', ')||'nenhuma'}}</b>`;
}}

document.querySelectorAll('.tbtn').forEach(b=>b.addEventListener('click',()=>{{
  document.querySelectorAll('.tbtn').forEach(x=>x.classList.remove('on'));
  b.classList.add('on');
  curTitId=b.dataset.id; curTit=b.dataset.tit;
  syncUI();
}}));

document.querySelectorAll('.pick-btn').forEach(b=>b.addEventListener('click',()=>{{
  const id=b.dataset.pick;
  if(picked.includes(id)) picked=picked.filter(x=>x!==id);
  else {{
    if(picked.length>=3) picked.shift();
    picked.push(id);
  }}
  syncUI();
}}));

document.getElementById('btn-copy').onclick=async()=>{{
  const msg=`Aprovo para o Teste A/B: Título ${{curTitId}} ("${{curTit}}") + Thumbs ${{picked.join(', ')}}.`;
  try{{await navigator.clipboard.writeText(msg); document.getElementById('btn-copy').textContent='✓ Copiado!'; setTimeout(()=>document.getElementById('btn-copy').textContent='Copiar escolha para colar no chat',1800);}}
  catch(e){{alert(msg);}}
}};

const setMode=(m)=>{{
  document.body.classList.remove('mob','tiny');
  if(m) document.body.classList.add(m);
  document.querySelectorAll('.mbtn').forEach(x=>x.classList.remove('on'));
}};
document.getElementById('m-desk').onclick=(e)=>{{setMode('');e.target.classList.add('on');}};
document.getElementById('m-mob').onclick=(e)=>{{setMode('mob');e.target.classList.add('on');}};
document.getElementById('m-tiny').onclick=(e)=>{{setMode('tiny');e.target.classList.add('on');}};

syncUI();
</script>
</body>
</html>
"""
    OUT_HTML.write_text(page, encoding="utf-8")
    try:
        url = link("pre-postagem.html")
    except OSError:
        url = "http://127.0.0.1:8780/pre-postagem.html"
    print(f"OK → {OUT_HTML.relative_to(REPO)} (10 thumbs + 6 títulos)\n{url}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
