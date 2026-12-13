#!/usr/bin/env python3
"""Escolha de estilo de um vídeo: os nossos estilos aprovados + os 99 do Lemo-Opuscar, numa página com imagem.

Quem escolhe o top é o Opus (direção de arte, usuário 2026-12-03), lendo tema, narrativa e contexto do vídeo. Este script só:
  1) lista o catálogo inteiro em texto curto para o Opus ler:    escolher.py lista
  2) monta a página com imagem a partir do ranking que o Opus escreveu:
                                                               escolher.py pagina <pasta-do-video>/estilo-ranking.json
     → tools/midia/catalogo/escolha-<video>.html e imprime o link pelo IP (o usuário abre no celular).

Ranking (JSON escrito pelo Opus, ver README.md):
  {"video": "2026-11-24-gestapo", "tema": "...", "contexto": "...",
   "top": [{"id": "nosso:shadowbox" | "opuscar:newsreel", "porque": "...", "cuidado": "..."}]}

Imagens: tools/midia/catalogo/nossos/<id>.jpg (quadro do 15 s aprovado) e tools/midia/catalogo/opuscar/<slug>.jpg (galeria deles).
"""
from __future__ import annotations

import html, json, subprocess, sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
CAT = REPO / "tools/midia/catalogo"
OPUS = CAT / "opuscar/catalog.json"
GALERIA = "https://lemomo-ai.github.io/lemo-opuscar/styles/{}/"

# Nossos aprovados (tools/estilos/<id>): nome, o que é, para que serve, vídeo de 15 s aprovado no app.
NOSSOS = {
    "lowpoly":   ("Low-Poly", "mundo 3D facetado, cores chapadas, câmera grua que nunca para", "guerra, cidade, paisagem, mapa vivo", "15s/ps_lowpoly.mp4"),
    "popup":     ("Paper Pop-Up", "livro de papel que se abre em cenários dobrados", "lenda, história contada, cronologia", "15s/ps_popup.mp4"),
    "inktoon":   ("Ink and Toon", "3D com traço de nanquim e sombra de quadrinho", "ação, drama, personagem", "15s/ps_inktoon.mp4"),
    "softclay":  ("Soft Clay", "massinha macia, bonecos e objetos arredondados", "tema leve, curiosidade, cotidiano", "15s/ps_softclay.mp4"),
    "diorama":   ("Diorama", "maquete em camadas com câmera que passeia", "lugar, cena de época, reconstrução", "15s/diorama.mp4"),
    "shadowbox": ("Shadow Box", "caixa de papel recortado com luz atrás; aceita foto real na moldura", "história com documento ou retrato real, clima noturno", "15s/titanic_shadowbox.mp4"),
    "pencil":    ("Pencil Sketch", "lápis desenhando na folha, borracha apaga", "investigação, hipótese, reconstrução de memória", "15s/titanic_pencil.mp4"),
    "voxel":     ("Voxel", "maquete de cubos que se monta coluna por coluna", "construção, destruição, mapa, escala", "15s/titanic_voxel.mp4"),
    "spotlight": ("Spotlight Stage", "teatrinho de papel com refletor, peças descem nas varas", "drama, julgamento, personagem em cena", "15s/titanic_spot.mp4"),
    "cartum":    ("Cartum sobre mapa", "mapa antigo em aquarela na mesa; bonecos de papel e feltro carimbam e brigam", "disputa política, diplomacia, viagem, rota, fronteira", "15s/cartum_berlim.mp4"),
    "fotorreal": ("Fotorreal", "Blender com luz real, texturas escaneadas, câmera de drone; sem pessoas", "lugar real, natureza, escala, desastre", "15s/blender_fotorreal.mp4"),
    "fotorreal-codigo": ("Fotorreal em código", "three.js na GPU com GI, texturas PBR CC0, bokeh óptico e silhuetas humanas; sem pelo fio a fio", "comportamento animal, interiores atmosféricos, laboratório, macro sensorial", "15s/fotorreal_codigo_cao.mp4"),
}


def catalogo() -> dict[str, dict]:
    out = {}
    for k, (nome, oque, bom, vid) in NOSSOS.items():
        out[f"nosso:{k}"] = {"nome": nome, "origem": "nosso", "oque": oque, "bom": bom, "img": f"nossos/{k}.jpg", "video": vid}
    for s in json.loads(OPUS.read_text()):
        out[f"opuscar:{s['slug']}"] = {"nome": s["en"], "origem": "opuscar", "cat": s["cat_en"], "oque": s["line"],
                                       "bom": ", ".join(s.get("uses", [])), "img": f"opuscar/{s['slug']}.jpg",
                                       "link": GALERIA.format(s["slug"])}
    return out


def lista() -> None:
    for k, v in catalogo().items():
        cat = v.get("cat", "APROVADO AQUI")
        print(f"{k} | {v['nome']} | {cat} | usos: {v['bom']} | {v['oque']}")


CSS = """
:root{--bg:#0f0f10;--panel:#1b1b1d;--line:#2a2a2d;--fg:#ecebe8;--mut:#a3a19b;--ac:#e0b04a;--ok:#62c27c;--ref:#6fa9e0;color-scheme:dark}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.45 system-ui,sans-serif}
main{max-width:1100px;margin:auto;padding:20px 16px 48px}
h1{font-size:20px;margin:0 0 4px}.sub{color:var(--mut);margin:0 0 6px}
.how{background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:10px 14px;margin:14px 0 20px;color:var(--mut)}
.how b{color:var(--fg)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:16px}
.card{background:var(--panel);border:1px solid var(--line);border-radius:10px;overflow:hidden;display:flex;flex-direction:column}
.card img{width:100%;aspect-ratio:16/9;object-fit:cover;display:block;background:#000}
.body{padding:12px 14px 14px;display:flex;flex-direction:column;gap:6px;flex:1}
.top{display:flex;align-items:center;gap:8px}.n{font-size:22px;font-weight:700;color:var(--ac);min-width:28px}
.nome{font-weight:650;font-size:16px}
.tag{font-size:12px;border-radius:99px;padding:2px 8px;margin-left:auto;white-space:nowrap}
.tag.nosso{background:#1f3a27;color:var(--ok)}.tag.opuscar{background:#1d2c3d;color:var(--ref)}
.porque{margin:0}.cuidado{margin:0;color:var(--mut);font-size:14px}.cuidado b{color:#d9a441}
.custo{font-size:13px;color:var(--mut)}a{color:var(--ac)}
footer{margin-top:28px;color:var(--mut);font-size:13px}
"""


def pagina(rank_f: Path) -> None:
    r = json.loads(rank_f.read_text())
    cat = catalogo()
    cards = []
    for i, e in enumerate(r["top"], 1):
        v = cat.get(e["id"])
        if not v:
            raise SystemExit(f"id fora do catálogo: {e['id']} (ver: escolher.py lista)")
        if not (CAT / v["img"]).exists():
            raise SystemExit(f"falta a imagem {v['img']}")
        v = {**v, "nome": e.get("nome", v["nome"])}  # nome em português, se o ranking der
        nosso = v["origem"] == "nosso"
        tag = "Pronto aqui" if nosso else "Novo: valida nos 15 s do gancho"
        custo = ("Pronto para produzir." if nosso else
                 "Novo para nós: validado nos primeiros 15 s reais do gancho depois do roteiro aprovado, antes do resto do vídeo.")
        ver = (f'<a href="{html.escape(v["video"])}">ver o 15 s aprovado</a>' if nosso else
               f'<a href="{html.escape(v["link"])}" target="_blank" rel="noopener">ver o filme deles</a>')
        cuidado = f'<p class="cuidado"><b>Cuidado:</b> {html.escape(e["cuidado"])}</p>' if e.get("cuidado") else ""
        cards.append(f"""<article class="card"><img src="{v['img']}" alt="{html.escape(v['nome'])}" loading="lazy">
<div class="body"><div class="top"><span class="n">{i}</span><span class="nome">{html.escape(v['nome'])}</span>
<span class="tag {v['origem']}">{tag}</span></div>
<p class="porque">{html.escape(e['porque'])}</p>{cuidado}
<div class="custo">{custo} · {ver}</div></div></article>""")
    video = r["video"]
    doc = f"""<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Estilo: {html.escape(r.get('tema', video))}</title>
<style>{CSS}</style></head><body><main>
<h1>Estilo para: {html.escape(r.get('tema', video))}</h1>
<p class="sub">{html.escape(r.get('contexto', ''))}</p>
<div class="how">Os {len(cards)} melhores de {len(cat)} estilos ({len(NOSSOS)} aprovados aqui + {len(cat) - len(NOSSOS)} do Lemo-Opuscar), em ordem.
<b>Responda no chat com o número</b> (ou "nenhum"). Verde = pronto; azul = estilo novo, validado nos primeiros 15 s reais do gancho depois do roteiro.</div>
<div class="grid">{''.join(cards)}</div>
<footer>Imagens azuis: Lemo-Opuscar, LemoLab, CC BY 4.0 (github.com/lemomo-ai/lemo-opuscar). Verdes: quadros dos nossos testes aprovados.</footer>
</main></body></html>"""
    out = CAT / f"escolha-{video}.html"
    out.write_text(doc)
    print(out)
    print(subprocess.run([sys.executable, str(REPO / "tools/app/link.py"), out.name], capture_output=True, text=True).stdout.strip())


if __name__ == "__main__":
    if len(sys.argv) >= 2 and sys.argv[1] == "lista":
        lista()
    elif len(sys.argv) >= 3 and sys.argv[1] == "pagina":
        pagina(Path(sys.argv[2]))
    else:
        print(__doc__)
        sys.exit(2)
