"""Barra de navegação superior unificada e utilitários compartilhados (lightbox, symlinks)
para todas as páginas do app local em `media/catalogo/`.
"""
from __future__ import annotations

import html
import os
import re
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
CAT = REPO / "media" / "catalogo"

GENERATED_PAGES = {
    "decisao.html",
    "producao.html",
    "pre-postagem.html",
    "pos-producao.html",
    "embalagem.html",
    "materiais.html",
    "gates.html",
    "roteiro.html",
    "mapa.html",
    "narrativa.html",
    "shorts.html",
}

NAV_CSS = """
.topnav-wrap{position:sticky;top:0;z-index:40;background:rgba(18,17,16,.95);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid #363229;margin:0 0 18px}
.topnav{max-width:1180px;margin:0 auto;padding:10px 16px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 14px}
.topnav-steps{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.topnav-aux{display:flex;flex-wrap:wrap;align-items:center;gap:5px;padding-left:10px;border-left:1px solid #2e2a22}
.topnav a{display:inline-flex;align-items:center;gap:5px;background:#1a1815;border:1px solid #363229;border-radius:999px;padding:5px 12px;font-size:13px;font-weight:500;color:#efe9de;text-decoration:none;white-space:nowrap;transition:border-color .15s,background .15s,color .15s}
.topnav a:hover{border-color:#e8b54a;background:#242019;color:#e8b54a}
.topnav a.cur,.topnav a[aria-current="page"]{border-color:#e8b54a;background:#2b2313;color:#e8b54a;font-weight:700}
.topnav-aux a{background:transparent;border-color:transparent;color:#a69e8f;padding:4px 9px;font-size:12px;font-weight:500}
.topnav-aux a:hover{background:#1f1c17;border-color:#363229;color:#efe9de}
.topnav-aux a.cur,.topnav-aux a[aria-current="page"]{border-color:#695220;background:#241e12;color:#e8b54a;font-weight:600}
@media(max-width:760px){.topnav{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;padding:9px 12px}.topnav::-webkit-scrollbar{display:none}.topnav-steps,.topnav-aux{flex-wrap:nowrap}}
"""

LIGHTBOX_CSS = """
#lb{position:fixed;inset:0;z-index:100;background:rgba(8,8,8,.93);display:none;flex-direction:column;align-items:center;justify-content:center;padding:20px}
#lb.open{display:flex}
#lb img{max-width:94vw;max-height:78vh;border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.75);background:#0c0b0a}
#lb .caplb{margin-top:12px;max-width:860px;text-align:center;color:#efe9de;font-size:14px;line-height:1.45}
#lb .ctrl{position:fixed;top:14px;right:18px;display:flex;gap:8px}
#lb button{background:#24211c;border:1px solid #363229;color:#efe9de;border-radius:8px;padding:7px 12px;font-size:14px;cursor:pointer}
#lb button:hover{border-color:#e8b54a;color:#e8b54a}
"""

LIGHTBOX_HTML_JS = """
<div id="lb" role="dialog" aria-modal="true" aria-label="Visualização ampliada">
  <div class="ctrl">
    <button id="lb-prev" type="button">← Anterior</button>
    <button id="lb-next" type="button">Próximo →</button>
    <button id="lb-close" type="button">Fechar ✕</button>
  </div>
  <img id="lb-img" src="" alt="">
  <div class="caplb" id="lb-cap"></div>
</div>
<script>
(function(){
  const lbs=[...document.querySelectorAll('[data-lb]')];
  if(!lbs.length)return;
  const lb=document.getElementById('lb'), lbImg=document.getElementById('lb-img'), lbCap=document.getElementById('lb-cap');
  const prev=document.getElementById('lb-prev'), next=document.getElementById('lb-next');
  if(lbs.length<2){prev.style.display='none';next.style.display='none';}
  let idx=-1;
  function abrir(i){
    idx=(i+lbs.length)%lbs.length;
    lbImg.src=lbs[idx].dataset.lb;
    lbCap.textContent=lbs[idx].dataset.cap||'';
    lb.classList.add('open');
  }
  function fechar(){lb.classList.remove('open');lbImg.src='';}
  lbs.forEach((el,i)=>el.addEventListener('click',e=>{e.preventDefault();abrir(i);}));
  document.getElementById('lb-close').onclick=fechar;
  prev.onclick=()=>abrir(idx-1);
  next.onclick=()=>abrir(idx+1);
  lb.addEventListener('click',e=>{if(e.target===lb)fechar();});
  document.addEventListener('keydown',e=>{
    if(!lb.classList.contains('open'))return;
    if(e.key==='Escape')fechar();
    if(e.key==='ArrowLeft'&&lbs.length>1)abrir(idx-1);
    if(e.key==='ArrowRight'&&lbs.length>1)abrir(idx+1);
  });
})();
</script>
"""


def slugs_video(v: Path) -> list[str]:
    sem_data = re.sub(r"^\d{4}-\d{2}-\d{2}-", "", v.name)
    tokens = [t for t in sem_data.split("-") if len(t) >= 4]
    cands = [v.name, sem_data] + tokens
    return list(dict.fromkeys(c for c in cands if c))


def achar_pagina_cat(v: Path | None, sufixo: str, est: str = "") -> str:
    """Procura em media/catalogo/ páginas específicas deste vídeo (ex.: cemiterio-15s.html, cemiterio-blocos.html)."""
    if est:
        for m in re.findall(rf"([A-Za-z0-9_-]*{re.escape(sufixo)}[A-Za-z0-9_-]*\.html)", est):
            if (CAT / m).exists():
                return m
    if v is not None:
        for s in slugs_video(v):
            cand = f"{s}-{sufixo}.html"
            if (CAT / cand).exists():
                return cand
    cands = sorted(CAT.glob(f"*-{sufixo}.html"), key=lambda p: p.stat().st_mtime, reverse=True)
    return cands[0].name if cands else ""


def garantir_symlink(link_path: Path, target: Path) -> bool:
    """Cria ou atualiza um symlink relativo em `link_path` apontando para `target`."""
    if not target.exists():
        return False
    link_path.parent.mkdir(parents=True, exist_ok=True)
    rel = os.path.relpath(target.resolve(), link_path.parent.resolve())
    if link_path.is_symlink():
        if os.readlink(link_path) == rel:
            return True
        link_path.unlink()
    elif link_path.exists():
        return False
    link_path.symlink_to(rel)
    return True


def nav_items(v: Path | None = None, est: str = "") -> list[tuple[str, str]]:
    pag_blocos = achar_pagina_cat(v, "blocos", est) or "cemiterio-blocos.html"
    return [
        ("decisao.html", "1. Simulador"),
        ("roteiro.html", "2. Roteiro & Voz"),
        ("materiais.html", "3. Materiais"),
        ("mapa.html", "4. Mapa Visual"),
        (pag_blocos, "5. Blocos & Filme"),
        ("pre-postagem.html", "6. Pré-Postagem"),
        ("producao.html", "7. Progresso & Gates"),
        ("shorts.html", "8. Shorts"),
    ]


def nav_aux_items(v: Path | None = None, est: str = "") -> list[tuple[str, str]]:
    return [
        ("pos-producao.html", "Pós-Produção"),
        ("embalagem.html", "Embalagem"),
        ("gates.html", "Gates"),
        ("index.html", "Estilos"),
    ]


def _render_group(items: list[tuple[str, str]], atual: str) -> str:
    links = []
    for href, rot in items:
        if not href:
            continue
        if href != atual and href not in GENERATED_PAGES and not (CAT / href).exists():
            continue
        attrs = ' class="cur" aria-current="page"' if href == atual else ""
        links.append(f'<a href="{html.escape(href)}"{attrs}>{html.escape(rot)}</a>')
    return "".join(links)


def render_nav(atual: str, v: Path | None = None, est: str = "") -> str:
    steps = _render_group(nav_items(v, est), atual)
    aux = _render_group(nav_aux_items(v, est), atual)
    aux_html = f'<div class="topnav-aux" aria-label="Atalhos secundários">{aux}</div>' if aux else ""
    return (
        f'<header class="topnav-wrap">'
        f'<nav class="topnav" aria-label="Fluxo de produção (6 passos)">'
        f'<div class="topnav-steps">{steps}</div>'
        f'{aux_html}'
        f'</nav></header>'
    )
