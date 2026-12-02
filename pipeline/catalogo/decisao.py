#!/usr/bin/env python3
"""Central de Decisão / Simulador de Espectador do YouTube (`media/catalogo/decisao.html`).

Reúne em uma única tela visual e sonora o que o usuário realmente precisa para decidir:
1. Modo Feed do YouTube (Desktop + Mobile): 3 pacotes concorrentes (Título + Preview de Thumb Frankenstein)
2. Teste de Retenção no Ouvido: áudio real Kokoro dos primeiros ~40 s de cada pacote (+ comparação com v6 anterior)
3. Origem real: thumbnails e múltiplos dos outliers reais que inspiraram cada estrutura
4. Arco narrativo completo (em 1 olhada visual) e recomendação objetiva de especialista.

Uso: python3 pipeline/catalogo/decisao.py [pasta-do-video]
"""
from __future__ import annotations

import html
import json
import subprocess
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, str(Path(__file__).parent))
from _nav import CAT, LIGHTBOX_CSS, LIGHTBOX_HTML_JS, NAV_CSS, garantir_symlink, render_nav  # noqa: E402
from link import link  # noqa: E402

REPO = Path(__file__).resolve().parents[2]
FONT_PATH = REPO / "media" / "pt-br-historia" / "brand" / "fonts" / "Anton-Regular.ttf"
DEC_DIR = REPO / "media" / "pt-br-historia" / "cemiterio" / "decisao"
OUTLIER_DIR = REPO / "media" / "insumos" / "outliers-cemiterio"
OUT = CAT / "decisao.html"


def carregar_fonte(tamanho: int):
    for p in (FONT_PATH, Path("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf")):
        if p.exists():
            try:
                return ImageFont.truetype(str(p), tamanho)
            except OSError:
                pass
    return ImageFont.load_default()


def compor_thumb(base_png: Path, out_jpg: Path, linhas: list[tuple[str, bool]]) -> bool:
    """Compõe texto grande (1280x720) com sombra pesada e palavra-destaque amarela à esquerda."""
    if not base_png.exists():
        return False
    im = Image.open(base_png).convert("RGBA").resize((1280, 720), Image.Resampling.LANCZOS)
    # Gradiente escuro suave na esquerda para garantir leitura em 160x90
    grad = Image.new("RGBA", (1280, 720), (0, 0, 0, 0))
    gd = ImageDraw.Draw(grad)
    for x in range(620):
        alpha = int(195 * ((1 - x / 620) ** 1.45))
        gd.line([(x, 0), (x, 720)], fill=(8, 10, 14, alpha))
    im = Image.alpha_composite(im, grad)

    draw = ImageDraw.Draw(im)
    f = carregar_fonte(114)
    y = 148 if len(linhas) == 3 else 198
    x = 56
    for texto, amarelo in linhas:
        cor = (255, 212, 42, 255) if amarelo else (255, 255, 255, 255)
        # Sombra / contorno grosso para legibilidade mobile
        for dx, dy in [(-5, -5), (5, -5), (-5, 5), (5, 5), (0, 8), (6, 8), (-6, 0), (6, 0)]:
            draw.text((x + dx, y + dy), texto, font=f, fill=(0, 0, 0, 235))
        draw.text((x, y), texto, font=f, fill=cor)
        y += 126

    out_jpg.parent.mkdir(parents=True, exist_ok=True)
    im.convert("RGB").save(out_jpg, quality=90, optimize=True)
    return True


def duracao_audio(p: Path) -> str:
    if not p.exists():
        return "—"
    r = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)],
        capture_output=True, text=True
    )
    try:
        s = float(r.stdout.strip())
        return f"{int(s)}s"
    except ValueError:
        return "—"


PACOTES = [
    {
        "id": "pacote-1",
        "letra": "A",
        "badge": "RECOMENDADO · MOLDE PRIMAL SPACE (7,2M)",
        "recomendado": True,
        "nome": "O Raio-X do Estacionamento",
        "titulo": "O estacionamento que escondeu um cemitério em Salvador",
        "thumb_base": "thumb-1-base.png",
        "thumb_final": "thumb-1.jpg",
        "thumb_linhas": [("EMBAIXO", False), ("DO", False), ("ASFALTO", True)],
        "duracao_sim": "11:20",
        "outliers_origem": [
            ("zouFjgkE_4Y", "Primal Space · 7,2M (3,14×)", "Design de estacionamento + fenda no asfalto + abertura 3D sem vinheta"),
            ("LCn0gAydBaw", "Fordlândia · 757k (38,8×)", "Escala brutal no Brasil + copy curta de alto contraste"),
        ],
        "hook_texto": (
            "Alguns segredos ficam escondidos na mata ou no fundo do mar. Outros ficam embaixo de um estacionamento no meio de uma capital.\n\n"
            "Por décadas, carros pararam todos os dias sobre um terreno cinza em Salvador, sem que quase ninguém desconfiasse do que havia três metros abaixo do asfalto. [1,5s]\n\n"
            "Ali, durante mais de um século, a cidade enterrou africanos escravizados. Pesquisadores estimam que podem ser até cem mil pessoas. E o cemitério inteiro simplesmente desapareceu do mapa. [1,5s]\n\n"
            "Até que uma pesquisadora abriu uma planta desenhada à mão no século dezoito — e encontrou uma cruz minúscula num canto do papel.\n\n"
            "Essa é a história de como Salvador perdeu um cemitério inteiro, e de como uma única marca num mapa levou até ele."
        ),
        "visual_45s": [
            ("0–8s", "Mata fechada → fundo do mar → corte seco para vista de cima de carros parando no estacionamento sob chuva"),
            ("8–20s", "Raio-X 3D atravessa o asfalto e desce 3 m pelas camadas de terra com contador de profundidade"),
            ("20–32s", "Terreno antigo se abre sob o asfalto; silhuetas e marcação 'ATÉ 100 MIL?' aparecem e somem na névoa"),
            ("32–44s", "Planta do séc. XVIII desliza na tela; zoom rápido na cruz + letra Y brilhando → entra direto no Ato 1 (0 vinheta)"),
        ],
        "arco": [
            ("0:00", "Cold Open 3D", "Contraste estacionamento × 3 m abaixo + promessa clara (sem vinheta)"),
            ("0:44", "Como sumiu (2,5 min)", "Depósito + Malês + Cemiterada + 3 m de entulho/aterro + asfalto"),
            ("3:20", "A caçada nos mapas", "Livro do contador + 3 mapas do séc. XVIII + cruz e Y alinhados no satélite"),
            ("6:00", "5 dias sob chuva", "14 de maio (190 anos dos malês) + 4 dias de nada + 2,9 m no 5º dia + 17 dentes"),
            ("8:40", "Os 11 livros & destino", "Livros do Banguê (UNESCO) + carros quebrando ossos + fechamento + Enquadramento"),
        ],
        "pros": "Usa exatamente o molde visual e narrativo do vídeo de 7,2M do Primal Space (estacionamento + descoberta 3D). Equilibra choque imediato, clareza instantânea no feed e zero sensação de reportagem.",
        "risco": "Precisa entregar a transição de 'como sumiu' em ~2,5 min (rápido e cinemático) para não atrasar a entrada da investigação.",
    },
    {
        "id": "pacote-2",
        "letra": "B",
        "badge": "MOLDE DETETIVE · NATGEO (4,4M) + BREAKOUTS PT",
        "recomendado": False,
        "nome": "A Cruz no Mapa de 200 Anos",
        "titulo": "O mapa antigo que revelou um cemitério sob o estacionamento",
        "thumb_base": "thumb-2-base.png",
        "thumb_final": "thumb-2.jpg",
        "thumb_linhas": [("A PISTA", False), ("SECRETA", True)],
        "duracao_sim": "11:45",
        "outliers_origem": [
            ("tn7ybEP6fSU", "NatGeo · 4,4M (15,5×)", "Abertura com tensão de risco imediato e dúvida se vão encontrar algo"),
            ("MzB1WOJUenY", "NatGeo NY · 4,96M (17,5×)", "Revelar segredos escondidos embaixo de uma grande cidade moderna"),
        ],
        "hook_texto": (
            "Num canto de um mapa de Salvador desenhado há mais de duzentos anos, existe uma marca quase invisível: uma cruz pequena e, ao lado dela, a letra ípsilon. [1,5s]\n\n"
            "Durante gerações, ninguém ligou para aquele rabisco. Mas quando uma pesquisadora cruzou três mapas antigos com uma imagem de satélite de hoje, o ponto não caiu numa igreja, nem numa praça. Caiu bem no meio de um estacionamento movimentado. [1,5s]\n\n"
            "Embaixo daquele concreto, escondido por quase três metros de aterro, estava o que pode ser um dos maiores cemitérios de africanos escravizados do Brasil — desaparecido há quase dois séculos.\n\n"
            "Só que um mapa antigo podia estar errado. E quando os arqueólogos abriram o asfalto debaixo de chuva forte, passaram quatro dias cavando sem encontrar nada."
        ),
        "visual_45s": [
            ("0–10s", "Zoom extremo em papel antigo até revelar a cruz + letra Y desenhadas à mão"),
            ("10–24s", "3 mapas antigos se alinham em transparência e fundem no satélite → pino vermelho crava no estacionamento"),
            ("24–36s", "Câmera mergulha pelo concreto (3 m de aterro) revelando o tamanho do terreno histórico"),
            ("36–46s", "Corte para a noite de chuva: lona azul, 4 dias passando rápido no relógio e o fundo do buraco vazio"),
        ],
        "arco": [
            ("0:00", "Cold Open Detetive", "A cruz + Y no mapa → cai no estacionamento → 4 dias de chuva sem achar nada"),
            ("0:46", "A pista impossível", "Silvana + livro do contador + cruzamento dos 3 mapas e autorização do Iphan"),
            ("3:15", "O que estava lá embaixo", "Flashback intenso: depósito de corpos, Malês, Cemiterada e os 3 m de aterro"),
            ("6:30", "O 5º dia a 2,9 m", "Volta à chuva da abertura → 14 de maio → atravessa o aterro → 17 dentes"),
            ("9:00", "Nomes & fechamento", "11 Livros do Banguê + peso dos carros + sítio arqueológico + Enquadramento"),
        ],
        "pros": "Tem pessoa estilizada na thumb (padrão forte nos breakouts PT-BR) e começa direto pela investigação de detetive, gerando loop fortíssimo ('o mapa estava errado?').",
        "risco": "Título um pouco mais longo (59 caracteres, perto do limite de truncamento no mobile) e exige flashback bem amarrado para explicar o passado no Ato 2.",
    },
    {
        "id": "pacote-3",
        "letra": "C",
        "badge": "MOLDE MISTÉRIO URBANO · CESGRANRIO (748×) + FORDLÂNDIA",
        "recomendado": False,
        "nome": "O Apagamento de 3 Metros",
        "titulo": "Como Salvador perdeu um cemitério sob um estacionamento",
        "thumb_base": "thumb-3-base.png",
        "thumb_final": "thumb-3.jpg",
        "thumb_linhas": [("SUMIU", True), ("DO MAPA", False)],
        "duracao_sim": "11:10",
        "outliers_origem": [
            ("SwSZfnCH1NE", "Cesgranrio · 240k (748×)", "Prova de altíssima demanda em PT-BR por cemitério de escravizados"),
            ("0kvMHeylGyI", "Sidestep · 1,63M (96×)", "Apelo emocional de cemitério esquecido descoberto em campo"),
        ],
        "hook_texto": (
            "Como uma cidade inteira perde um cemitério com dezenas de milhares de mortos? [1,5s]\n\n"
            "Não foi um terremoto. Não foi uma enchente. Foi camada por cima de camada de cidade.\n\n"
            "Durante cerca de cento e cinquenta anos, Salvador levou africanos escravizados para covas rasas num terreno aberto perto do centro. Depois que o lugar fechou, veio o entulho, vieram quase três metros de aterro, vieram os prédios e, por fim, o asfalto de um estacionamento. [1,5s]\n\n"
            "Em dois séculos, o cemitério sumiu da paisagem e da memória. Até que uma pesquisadora encontrou uma cruz minúscula num mapa do século dezoito, convenceu os órgãos públicos a abrir o concreto — e descobriu que, embaixo dos carros, o chão antigo ainda estava lá."
        ),
        "visual_45s": [
            ("0–8s", "Pergunta impossível com vista aérea de Salvador → chão racha sem terremoto, depois volta limpo"),
            ("8–22s", "Time-lapse em corte lateral: terreno aberto → entulho → 3 m de camadas → prédios → asfalto + carros"),
            ("22–34s", "A cidade escurece enquanto o estacionamento vira ponto central com silhueta de mapa antigo sobreposto"),
            ("34–46s", "Concreto abre em corte 3D revelando o chão original 3 m abaixo sob luz de lanterna"),
        ],
        "arco": [
            ("0:00", "Cold Open Mistério", "Pergunta impossível + time-lapse de 3 m de camadas engolindo o cemitério"),
            ("0:46", "Camada 1: O terreno", "Depósito de corpos + Malês (1835) + Cemiterada (1836) até fechar em 1844"),
            ("3:30", "Camada 2: O apagamento", "Entulho, 3 m de aterro, Pupileira e estacionamento sobre o chão"),
            ("5:40", "Camada 3: Cavando de volta", "A cruz + Y nos 3 mapas → 4 dias de chuva → 17 dentes a 2,9 m no 5º dia"),
            ("8:45", "Camada 4: Os livros", "Livros do Banguê vs. apagamento + peso dos carros + fechamento + Enquadramento"),
        ],
        "pros": "Título curto (55 caracteres) com pergunta implícita poderosíssima ('Como Salvador perdeu...') e thumb de corte geológico que explica o vídeo em 0,5 segundo.",
        "risco": "O gancho entrega o final ('descobriu que o chão antigo ainda estava lá') um pouco mais cedo do que os Pacotes A e B, reduzindo levemente o suspense da escavação.",
    },
]


def main() -> int:
    v = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else REPO / "channels/pt-br-historia/videos/2026-11-24-cemiterio-salvador"
    est = (REPO / "ESTADO.md").read_text(encoding="utf-8") if (REPO / "ESTADO.md").exists() else ""

    # Compor as 3 thumbs com tipografia Anton
    for p in PACOTES:
        compor_thumb(DEC_DIR / p["thumb_base"], DEC_DIR / p["thumb_final"], p["thumb_linhas"])

    # Symlinks no catálogo para mídia de decisão e thumbnails dos outliers
    garantir_symlink(CAT / "decisao-media", DEC_DIR)
    garantir_symlink(CAT / "decisao-outliers", OUTLIER_DIR)

    # Cards do modo Feed YouTube
    feed_cards = []
    for p in PACOTES:
        rec_cls = " rec" if p["recomendado"] else ""
        rec_tag = f'<span class="badge-rec">{html.escape(p["badge"])}</span>' if p["recomendado"] else f'<span class="badge-alt">{html.escape(p["badge"])}</span>'
        thumb_src = f"decisao-media/{p['thumb_final']}"
        audio_src = f"decisao-media/{p['id']}.mp3"
        dur_hook = duracao_audio(DEC_DIR / f"{p['id']}.mp3")

        vis_lis = "".join(
            f'<li><span class="t">{html.escape(t)}</span> {html.escape(d)}</li>'
            for t, d in p["visual_45s"]
        )
        arco_steps = "".join(
            f'<div class="arco-step"><div class="at">{html.escape(t)}</div><div class="an">{html.escape(n)}</div><div class="ad">{html.escape(d)}</div></div>'
            for t, n, d in p["arco"]
        )
        out_cards = "".join(
            f'<a class="out-ref" href="https://www.youtube.com/watch?v={html.escape(oid)}" target="_blank" rel="noopener">'
            f'<img src="decisao-outliers/{html.escape(oid)}.jpg" alt="{html.escape(rot)}">'
            f'<div><b>{html.escape(rot)}</b><span>{html.escape(desc)}</span></div></a>'
            for oid, rot, desc in p["outliers_origem"]
        )

        feed_cards.append(f"""
<article class="pkg{rec_cls}" id="{p['id']}">
  <div class="pkg-top">
    <span class="letra">Opção {p['letra']}</span>
    {rec_tag}
    <span class="chars">{len(p['titulo'])} caracteres</span>
  </div>

  <!-- Simulador exato de card do Feed do YouTube -->
  <div class="yt-card">
    <a class="yt-thumb" href="{thumb_src}" data-lb="{thumb_src}" data-cap="Opção {p['letra']} — {html.escape(p['titulo'])} (Prévia de conceito; thumb final gerada no Google Flow)">
      <img src="{thumb_src}" alt="Prévia thumbnail opção {p['letra']}">
      <span class="yt-dur">{p['duracao_sim']}</span>
    </a>
    <div class="yt-meta">
      <div class="yt-av">L</div>
      <div class="yt-info">
        <h2 class="yt-title">{html.escape(p['titulo'])}</h2>
        <div class="yt-sub">Lacre · 142 mil visualizações · há 3 dias</div>
      </div>
    </div>
  </div>

  <!-- Player de áudio real do gancho -->
  <div class="audio-box">
    <div class="audio-hdr">
      <strong>🎧 Ouça a abertura real (voz Kokoro · {dur_hook})</strong>
      <span class="pill-ok">Sem vinheta · direto na ação</span>
    </div>
    <audio controls preload="metadata" src="{audio_src}"></audio>
    <details>
      <summary>Ler texto do gancho + decupagem visual segundo a segundo (0–45 s)</summary>
      <div class="hook-txt">{html.escape(p['hook_texto']).replace(chr(10), '<br>')}</div>
      <ul class="vis-list">{vis_lis}</ul>
    </details>
  </div>

  <!-- Arco visual completo do vídeo -->
  <div class="arco-box">
    <div class="sub-ttl">Arco completo do vídeo (reconstruído do zero)</div>
    <div class="arco-grid">{arco_steps}</div>
  </div>

  <!-- Outliers reais que originaram este pacote -->
  <div class="out-box">
    <div class="sub-ttl">Outliers reais que originaram esta estrutura</div>
    <div class="out-grid">{out_cards}</div>
  </div>

  <!-- Parecer objetivo do especialista -->
  <div class="parecer">
    <div><b class="ok">Por que funciona:</b> {html.escape(p['pros'])}</div>
    <div><b class="warn">Ponto de atenção:</b> {html.escape(p['risco'])}</div>
  </div>
</article>
""")

    dur_ant = duracao_audio(DEC_DIR / "anterior-v6.mp3")
    nav_html = render_nav("decisao.html", v, est)

    page = f"""<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Simulador de YouTube & Central de Decisão — Cemitério em Salvador</title>
<style>
:root{{--bg:#0f0f0f;--card:#181818;--card2:#212121;--bd:#303030;--fg:#f1f1f1;--mut:#aaaaaa;--gold:#e8b54a;--ok:#4ade80;--warn:#fbbf24}}
*{{box-sizing:border-box}}
body{{margin:0;background:var(--bg);color:var(--fg);font:15px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;padding-bottom:60px}}
{NAV_CSS}
{LIGHTBOX_CSS}
.wrap{{max-width:1280px;margin:0 auto;padding:0 18px}}
.hero{{background:linear-gradient(135deg,#1d1912,#14161a);border:1px solid #3a3120;border-radius:14px;padding:18px 22px;margin-bottom:20px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px}}
.hero h1{{margin:0 0 6px;font-size:22px;color:#fff}}
.hero p{{margin:0;color:#cfc8bc;font-size:14px;max-width:780px}}
.mode-bar{{display:flex;gap:8px;align-items:center}}
.mode-btn{{background:#24211c;border:1px solid #3e372a;color:#efe9de;padding:8px 14px;border-radius:999px;cursor:pointer;font-size:13px;font-weight:600}}
.mode-btn.on{{background:var(--gold);color:#111;border-color:var(--gold)}}
.note-flow{{font-size:12.5px;color:#b8b0a2;background:#171614;border:1px dashed #3e372a;border-radius:10px;padding:10px 14px;margin-bottom:18px}}

/* Grid dos 3 pacotes */
.feed-grid{{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;align-items:start}}
body.mobile-sim .feed-grid{{grid-template-columns:1fr;max-width:410px;margin:0 auto}}
@media(max-width:1020px){{.feed-grid{{grid-template-columns:1fr}}}}

.pkg{{background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:12px}}
.pkg.rec{{border-color:var(--gold);box-shadow:0 0 0 1px rgba(232,181,74,.28)}}
.pkg-top{{display:flex;flex-wrap:wrap;gap:6px;align-items:center}}
.letra{{background:#fff;color:#111;font-weight:800;font-size:12px;padding:3px 9px;border-radius:6px}}
.badge-rec{{background:#2b2313;color:var(--gold);border:1px solid var(--gold);font-size:11px;font-weight:700;padding:2px 8px;border-radius:999px}}
.badge-alt{{background:#222;color:#ccc;border:1px solid #3a3a3a;font-size:11px;font-weight:600;padding:2px 8px;border-radius:999px}}
.chars{{margin-left:auto;font-size:11.5px;color:var(--mut)}}

/* YouTube Card realista */
.yt-card{{background:#0f0f0f;border-radius:12px;padding:10px;border:1px solid #262626}}
.yt-thumb{{position:relative;display:block;border-radius:10px;overflow:hidden;aspect-ratio:16/9;background:#000}}
.yt-thumb img{{width:100%;height:100%;object-fit:cover;display:block;transition:transform .2s}}
.yt-thumb:hover img{{transform:scale(1.02)}}
.yt-dur{{position:absolute;bottom:7px;right:7px;background:rgba(0,0,0,.86);color:#fff;font-size:12px;font-weight:700;padding:2px 6px;border-radius:4px}}
.yt-meta{{display:flex;gap:10px;margin-top:10px;align-items:flex-start}}
.yt-av{{width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#e8b54a,#9b5e18);color:#111;font-weight:900;display:flex;align-items:center;justify-content:center;flex:0 0 34px;font-size:15px}}
.yt-title{{margin:0 0 4px;font-size:15px;line-height:1.3;font-weight:600;color:#f1f1f1;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}}
.yt-sub{{font-size:12.5px;color:var(--mut)}}

/* Audio box */
.audio-box{{background:var(--card2);border:1px solid #323232;border-radius:10px;padding:11px}}
.audio-hdr{{display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;font-size:13px}}
.pill-ok{{font-size:11px;background:#132a1c;color:var(--ok);border:1px solid #1e4d30;padding:2px 7px;border-radius:999px}}
audio{{width:100%;height:36px}}
details{{margin-top:8px;font-size:13px;color:#d6d6d6}}
summary{{cursor:pointer;color:var(--gold);font-weight:600;font-size:12.5px}}
.hook-txt{{margin-top:8px;padding:10px;background:#151515;border-radius:8px;line-height:1.5;color:#e5e5e5}}
.vis-list{{margin:8px 0 0;padding-left:0;list-style:none;display:flex;flex-direction:column;gap:5px}}
.vis-list li{{background:#151515;padding:6px 8px;border-radius:6px;font-size:12.5px}}
.vis-list .t{{display:inline-block;background:#2b2313;color:var(--gold);font-weight:700;padding:1px 6px;border-radius:4px;margin-right:5px;font-size:11px}}

/* Arco */
.sub-ttl{{font-size:12px;text-transform:uppercase;letter-spacing:.05em;color:var(--mut);font-weight:700;margin-bottom:7px}}
.arco-grid{{display:flex;flex-direction:column;gap:5px}}
.arco-step{{display:grid;grid-template-columns:44px 128px 1fr;gap:6px;background:#141414;border:1px solid #262626;border-radius:7px;padding:6px 8px;font-size:12px;align-items:baseline}}
.arco-step .at{{color:var(--gold);font-weight:700;font-variant-numeric:tabular-nums}}
.arco-step .an{{color:#fff;font-weight:600}}
.arco-step .ad{{color:#bcbcbc}}

/* Outliers origem */
.out-grid{{display:flex;flex-direction:column;gap:7px}}
.out-ref{{display:flex;gap:9px;align-items:center;background:#141414;border:1px solid #262626;border-radius:8px;padding:6px;text-decoration:none;color:inherit}}
.out-ref:hover{{border-color:var(--gold)}}
.out-ref img{{width:88px;height:50px;object-fit:cover;border-radius:5px;flex:0 0 88px}}
.out-ref b{{display:block;font-size:12px;color:#fff}}
.out-ref span{{display:block;font-size:11.5px;color:#b0b0b0;line-height:1.3}}

/* Parecer */
.parecer{{background:#141517;border-left:3px solid var(--gold);border-radius:6px;padding:9px 11px;font-size:12.5px;display:flex;flex-direction:column;gap:6px;color:#d6d6d6}}
.parecer .ok{{color:var(--ok)}}
.parecer .warn{{color:var(--warn)}}

/* Comparação com abertura anterior */
.old-box{{margin-top:22px;background:#171515;border:1px solid #3a2a2a;border-radius:12px;padding:14px 18px;display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}}
.old-box h3{{margin:0 0 4px;font-size:15px;color:#f3a6a6}}
.old-box p{{margin:0;font-size:13px;color:#bfb0b0;max-width:640px}}
.old-box audio{{width:320px;max-width:100%}}
</style>
</head>
<body>
{nav_html}
<div class="wrap">
  <section class="hero">
    <div>
      <h1>Simulador de Espectador — Cemitério em Salvador</h1>
      <p>Veja os 3 pacotes reconstruídos <strong>do zero</strong> a partir de outliers reais (como aparecem no feed do YouTube) e <strong>ouça cada abertura na voz real</strong> antes de decidirmos qual roteiro e estrutura entram em produção.</p>
    </div>
    <div class="mode-bar">
      <button class="mode-btn on" id="btn-desk" type="button">🖥 Feed Desktop</button>
      <button class="mode-btn" id="btn-mob" type="button">📱 Feed Mobile (390px)</button>
    </div>
  </section>

  <div class="note-flow">
    <strong>Como usar esta tela:</strong> (1) Olhe os 3 cards no topo e teste em qual você clicaria no instinto; (2) Clique em <strong>Play</strong> para ouvir cada gancho de ~45 s sem ler texto (e compare com a abertura antiga no rodapé); (3) Me diga no chat qual opção (<strong>A</strong>, <strong>B</strong> ou <strong>C</strong> — ou mistura delas) venceu. <em>Obs.: as imagens abaixo são prévias visuais de decisão; a thumbnail final aprovada será gerada no Google Flow conforme a regra do canal.</em>
  </div>

  <section class="feed-grid">
    {"".join(feed_cards)}
  </section>

  <section class="old-box">
    <div>
      <h3>🔇 Comparação justa: abertura anterior (v5/v6 — {dur_ant})</h3>
      <p>Ouça lado a lado com as opções A, B e C acima para sentir a diferença entre o começo descritivo anterior ("Salvador, maio... 3 perguntas") e os ganchos modelados em outliers reais.</p>
    </div>
    <audio controls preload="metadata" src="decisao-media/anterior-v6.mp3"></audio>
  </section>
</div>
{LIGHTBOX_HTML_JS}
<script>
const d=document.getElementById('btn-desk'), m=document.getElementById('btn-mob');
d.onclick=()=>{{document.body.classList.remove('mobile-sim');d.classList.add('on');m.classList.remove('on');}};
m.onclick=()=>{{document.body.classList.add('mobile-sim');m.classList.add('on');d.classList.remove('on');}};
// Pausar outros audios quando der play em um
document.querySelectorAll('audio').forEach(a=>a.addEventListener('play',()=>{{
  document.querySelectorAll('audio').forEach(o=>{{if(o!==a)o.pause();}});
}}));
</script>
</body>
</html>
"""
    OUT.write_text(page, encoding="utf-8")
    try:
        url = link("decisao.html")
    except OSError:
        url = "http://127.0.0.1:8780/decisao.html"
    print(f"OK → {OUT.relative_to(REPO)}\n{url}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
