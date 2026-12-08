#!/usr/bin/env python3
"""Catálogo de estilos: gera media/catalogo/index.html a partir da lista ESTILOS abaixo.
Uso:  python3 pipeline/catalogo/galeria.py
Ver:  python3 pipeline/catalogo/serve.py   → link pelo IP: python3 pipeline/catalogo/link.py (aceita Range: dá para pular no vídeo)
Vídeo novo: coloque o mp4 em media/catalogo/<frente>/<chave>.mp4 (hardlink do original),
acrescente a linha em ESTILOS e o veredito em knowledge/referencias/estilos.md."""
import json, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2]
CAT = ROOT / "media" / "catalogo"

# trecho de teste (bancada) = frente + tema. Estilo só se compara no mesmo trecho: mesma voz, mesmo texto (ref: knowledge/referencias/estilos.md).
TRECHOS = {
    "titanic-15s": ("Titanic · 15 s", "gancho da luz verde no Carpathia"),
    "vietna-15s": ("Vietnã · 15 s", "queda de Saigon"),
    "vietna-60s": ("Vietnã · 60 s", "âncora num trecho real do vídeo"),
}
# vereditos sempre do usuário (usuário; knowledge/referencias/estilos.md)
GRUPOS = {
    "aprovado": "Aprovados",
    "teste": "Em teste",
    "retestar": "Vale nova rodada",
    "reprovado": "Reprovados",
}
# família do estilo (linha do quadro geral): chave do vídeo → nome do estilo
FAMILIA = {
    "ps_lowpoly": "Low-Poly", "ps_lowpoly_protocolo": "Low-Poly", "ps_lowpoly_skill": "Low-Poly", "lowpoly_vietna_gancho": "Low-Poly",
    "ps_painted_prompt": "Painted", "ps_painted_skill": "Painted", "ps_popup": "Paper Pop-Up", "ps_inktoon": "Ink and Toon",
    "ps_softclay": "Soft Clay", "diorama": "Diorama", "cv_porto": "claude-video: Porto", "codigo3d": "Código 3D",
    "cv_documento": "claude-video: Documento", "colagem": "Colagem", "dirco": "Kit director-de-collage",
    "direto": "Pedido direto", "claudevideo": "claude-video: Risografia", "cv_mesa": "claude-video: Sessão na mesa",
    "titanic_3d_atual": "3D do projeto antigo", "titanic_shadowbox": "Shadow Box", "titanic_pencil": "Pencil Sketch",
    "titanic_voxel": "Voxel", "titanic_voxel2": "Voxel", "titanic_spot": "Spotlight Stage", "titanic_pin": "Pin Wall", "blender_fotorreal": "Fotorreal (Blender)", "blender_lowpoly": "Low-Poly (Blender)", "titanic_museum": "Museum Gallery",
}
ESTILOS = [
    ("15s", "ps_lowpoly", "Low-Poly", "aprovado", "three.js, prompt style (lab rodada 3)"),
    ("15s", "ps_lowpoly_protocolo", "Low-Poly (protocolo completo)", "aprovado", "three.js, protocolo completo: plano de tomadas, regras de mistakes/learnings, fx_check e render_check (teste-protocolo)"),
    ("15s", "ps_lowpoly_skill", "Low-Poly (skill)", "aprovado", "three.js, CLAUDE.md enxuto + skills estilo-lowpoly e audio (teste-skills, sem nota ainda)"),
    ("15s", "ps_painted_prompt", "Painted (só prompt)", "teste", "Opus + painted.md inteiro + brief de 26 linhas (teste-painted A)"),
    ("15s", "ps_painted_skill", "Painted (skills)", "teste", "Opus + CLAUDE.md + skills estilo-painted/audio/roteiro (teste-painted B)"),
    ("15s", "ps_popup", "Paper Pop-Up", "aprovado", "three.js, prompt style (lab rodada 3)"),
    ("15s", "ps_inktoon", "Ink and Toon", "aprovado", "three.js, prompt style (lab rodada 3)"),
    ("15s", "ps_softclay", "Soft Clay", "aprovado", "three.js, prompt style (lab rodada 3)"),
    ("15s", "diorama", "Diorama", "aprovado", "cena em camadas + câmera (lab rodada 1); dá para melhorar"),
    ("15s", "cv_porto", "claude-video: Porto", "retestar", "HTML + GSAP (skill claude-video)"),
    ("15s", "codigo3d", "Código 3D", "retestar", "three.js genérico (lab rodada 1)"),
    ("15s", "cv_documento", "claude-video: Documento", "retestar", "HTML + GSAP (skill claude-video)"),
    ("15s", "colagem", "Colagem nossa", "reprovado", "Flow + recortes no Remotion"),
    ("15s", "dirco", "Kit director-de-collage", "reprovado", "kit antigo de colagem"),
    ("15s", "direto", "Pedido direto (sem kit)", "reprovado", "um prompt só"),
    ("15s", "claudevideo", "claude-video: Risografia", "reprovado", "HTML + GSAP"),
    ("15s", "cv_mesa", "claude-video: Sessão na mesa", "reprovado", "HTML + GSAP"),
    ("15s", "blender_lowpoly", "Low-Poly (Blender)", "aprovado", "O Low-Poly aprovado refeito no Blender + Cycles na GPU: mesmo mundo facetado e mesma câmera grua, com luz e sombra calculadas; compare com o Low-Poly em código"),
    ("15s", "blender_fotorreal", "Fotorreal (Blender)", "aprovado", "Blender + Cycles na GPU, texturas e céus escaneados CC0, câmera de operador e drone; sem pessoas (kit The Next Leap + vídeo fotorreal por código)"),
    ("60s", "lowpoly_vietna_gancho", "Low-Poly v2: âncora do Vietnã", "aprovado", "prompt inteiro + base 15 s; nota 9 na imagem"),
    ("15s", "titanic_3d_atual", "3D do projeto antigo", "reprovado", "Norte, sem prompt de estilo. Cortes do render 3D v5 do projeto antigo, sem legenda, voz nova + mar", "titanic"),
    ("15s", "titanic_shadowbox", "Shadow Box", "aprovado", "Prompt inteiro + foto de Rostron, 1913. Caixa de papel recortado com luz atrás; foto real de Rostron (domínio público) na moldura; luz verde acende na fala", "titanic"),
    ("15s", "titanic_pencil", "Pencil Sketch", "aprovado", "Prompt inteiro + foto de Rostron, 1913. Lápis desenha o Carpathia, a luz verde e o Titanic imaginado; a borracha apaga","titanic"),
    ("15s", "titanic_voxel", "Voxel", "aprovado", "Prompt inteiro + retrato de Rostron em cubos. Maquete de cubos no mar: o Carpathia cai coluna por coluna, a luz verde acende, o Titanic imaginado sobe e afunda pela proa","titanic"),
    ("15s", "titanic_voxel2", "Voxel · quadro cheio", "teste", "Mesmo Voxel, sem pedestal: o mar de cubos vai até o fim do quadro e a frente é um corte do fundo do mar com as palavras","titanic"),
    ("15s", "titanic_spot", "Spotlight Stage", "aprovado", "Prompt inteiro + foto de Rostron, 1912. Teatrinho de papel à noite: ondas de cartão, o Carpathia entra pela coxia, o retrato desce nas varas, a luz verde acende e o Titanic imaginado afunda","titanic"),
    ("15s", "titanic_pin", "Pin Wall", "reprovado", "Prompt inteiro + retrato de Rostron em pinos. Parede de pinos: o mar balança, o Carpathia sobe da água, o retrato de Rostron se levanta em relevo, a luz verde acende e o Titanic imaginado afunda pela proa","titanic"),
    ("15s", "titanic_museum", "Museum Gallery", "reprovado", "Prompt inteiro + foto de Rostron, 1912. Sala de museu à noite: cinco quadros com placa de latão; cada lâmpada acende na palavra (Carpathia, Rostron, a luz verde brilhando) e a câmera termina no mar vazio: o Titanic já tinha afundado","titanic"),
]

vids = []
for fr, k, nome, g, como, *tm in ESTILOS:
    src = f"{fr}/{k}.mp4"
    if not (CAT / src).exists():
        print("falta:", src)
        continue
    t = f"{tm[0] if tm else 'vietna'}-{fr}"
    vids.append({"k": f"{fr}/{k}", "tr": t, "fam": FAMILIA.get(k, nome), "nome": nome, "g": g, "como": como, "src": src})

# Imagem parada: um quadro da mesma cena (Saigon, 29/04/1975) em cada estilo do kit, só para ver o visual.
# media/catalogo/quadro/<estilo do kit>.jpg; a situação vem do teste em vídeo de cada estilo.
KIT = pathlib.Path.home() / "projects/kit-flow-generate/kits/kit-style-video-prompts"
SITUACAO = {
    "low-poly": "aprovado", "paper-pop-up": "aprovado", "ink-toon": "aprovado", "soft-clay": "aprovado",
    "tiny-diorama": "aprovado", "shadow-box": "aprovado", "pencil-sketch": "aprovado", "voxel": "aprovado",
    "spotlight-stage": "aprovado", "blender-the-next-leap": "aprovado", "painted": "teste",
    "pin-wall": "reprovado", "museum-gallery": "reprovado",
}
NOME_Q = {"blender-the-next-leap": "Fotorreal (Blender)", "tiny-diorama": "Diorama", "ink-toon": "Ink and Toon",
          "blender-the-claw": "The Claw (Blender)", "blender-the-launch-crew": "The Launch Crew (Blender)"}
DO_VIDEO = {"low-poly", "paper-pop-up", "ink-toon", "soft-clay", "tiny-diorama", "painted", "blender-the-next-leap"}
PREVIA = {"led-wall"}
nomes = sorted({f.stem for f in KIT.glob("*.md")} | {f.stem for f in (CAT / "quadro").glob("*.jpg")})
quadros = [{"k": n, "nome": NOME_Q.get(n, n.replace("-", " ").title()), "g": SITUACAO.get(n, "nunca"),
            "src": f"quadro/{n}.jpg" if (CAT / "quadro" / f"{n}.jpg").exists() else "",
            "de": "quadro do vídeo de 15 s" if n in DO_VIDEO else ("prévia (parou no meio)" if n in PREVIA else "imagem nova")} for n in nomes]

page = (pathlib.Path(__file__).parent / "pagina.html").read_text(encoding="utf-8")
out = (page.replace("__VIDS__", json.dumps(vids, ensure_ascii=False))
       .replace("__TRECHOS__", json.dumps(TRECHOS, ensure_ascii=False))
       .replace("__GRUPOS__", json.dumps(GRUPOS, ensure_ascii=False))
       .replace("__QUADROS__", json.dumps(quadros, ensure_ascii=False)))
(CAT / "index.html").write_text(out, encoding="utf-8")
print(f"{len(vids)} vídeos, {sum(1 for q in quadros if q['src'])}/{len(quadros)} imagens → {CAT/'index.html'}")
