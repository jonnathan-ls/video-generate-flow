#!/usr/bin/env python3
"""Catálogo de estilos: gera media/catalogo/index.html a partir da lista ESTILOS abaixo.
Uso:  python3 pipeline/catalogo/galeria.py
Ver:  python3 -m http.server 8780 -d media/catalogo   → http://localhost:8780/
Vídeo novo: coloque o mp4 em media/catalogo/<frente>/<chave>.mp4 (hardlink do original),
acrescente a linha em ESTILOS e o veredito em knowledge/referencias/estilos.md."""
import json, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2]
CAT = ROOT / "media" / "catalogo"

FRENTES = {
    "15s": "15 s: queda de Saigon (mesma narração em todos)",
    "60s": "60 s: amostra-âncora num vídeo real",
}
GRUPOS = {
    "teste": "Em teste (falta nota)",
    "aprovado": "Aprovados",
    "retestar": "Reprovados, mas vale nova rodada",
    "reprovado": "Reprovados",
}
# (frente, chave do arquivo, nome, grupo, como foi feito)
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
    ("60s", "lowpoly_vietna_gancho", "Low-Poly: gancho do Vietnã", "aprovado",
     "Opus direto: tabela de câmera de 15 linhas + gates; 17 min; nota 7–8"),
]

vids = []
for fr, k, nome, g, como in ESTILOS:
    src = f"{fr}/{k}.mp4"
    if not (CAT / src).exists():
        print("falta:", src)
        continue
    vids.append({"k": f"{fr}/{k}", "fr": fr, "nome": nome, "g": g, "como": como, "src": src})

page = """<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Catálogo de estilos</title>
<style>
:root{--bg:#111;--fg:#eee;--mut:#999;--card:#1c1c1c;--ac:#e0b04a;--ok:#5fbf77;--re:#d9a441;--no:#b55}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.4 system-ui,sans-serif}
header{position:sticky;top:0;background:#000d;backdrop-filter:blur(6px);padding:10px 16px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;z-index:2}
h1{font-size:17px;margin:0 12px 0 0}button{background:#2a2a2a;color:var(--fg);border:1px solid #444;border-radius:6px;padding:6px 12px;cursor:pointer}
button.on{background:var(--ac);color:#000;border-color:var(--ac)}
.sep{width:12px}
#lista{padding:6px 16px}
.grupo{margin:8px 0}.grupo h3{font-size:13px;margin:0 0 6px;color:var(--mut);text-transform:uppercase;letter-spacing:.05em}
.grupo h3 i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px}
.chips{display:flex;flex-wrap:wrap;gap:6px}
.chips label{background:var(--card);border:1px solid #333;border-radius:6px;padding:4px 10px;cursor:pointer;user-select:none}
.chips label.sel{border-color:var(--ac);color:var(--ac)}
#palco{display:grid;gap:10px;padding:10px 16px 40px}
.cel{background:var(--card);border-radius:8px;overflow:hidden}.cel b{display:block;padding:6px 10px 0;font-weight:600}
.cel small{display:block;padding:0 10px 6px;color:var(--mut)}
video{width:100%;display:block;background:#000}
.vazio{color:var(--mut);padding:40px;text-align:center}
</style></head><body>
<header><h1>Catálogo de estilos</h1><a href="producao.html" style="color:var(--ac)">▶ Produção ao vivo</a>
<span id="frentes"></span><span class="sep"></span>
<button id="m1" class="on">Um por vez</button><button id="mN">Lado a lado</button><span class="sep"></span>
<button id="play">▶ Tocar juntos</button><button id="pause">❚❚</button><button id="zero">⟲</button>
<label><input type="checkbox" id="som" checked> som só do 1º</label>
</header>
<div id="lista"></div><div id="palco"></div>
<script>
const V=__VIDS__,F=__FRENTES__,G=__GRUPOS__,COR={teste:'#6aa8e0',aprovado:'var(--ok)',retestar:'var(--re)',reprovado:'var(--no)'};
let fr='15s',modo='1',sel=new Set();
try{const s=JSON.parse(localStorage.getItem('catsel')||'null');if(s){sel=new Set(s.sel);modo=s.modo;fr=s.fr}}catch(e){}
const $=id=>document.getElementById(id);
function salvar(){try{localStorage.setItem('catsel',JSON.stringify({sel:[...sel],modo,fr}))}catch(e){}}
function daFrente(){return V.filter(v=>v.fr===fr)}
function desenha(){
 if(![...sel].some(k=>daFrente().some(v=>v.k===k))){const p=daFrente()[0];sel=new Set(p?[p.k]:[])}
 $('frentes').innerHTML=Object.entries(F).map(([k,t])=>'<button data-fr="'+k+'" class="'+(k===fr?'on':'')+'" title="'+t+'">'+k+'</button>').join(' ');
 $('frentes').querySelectorAll('button').forEach(b=>b.onclick=()=>{fr=b.dataset.fr;sel=new Set();salvar();desenha()});
 $('m1').classList.toggle('on',modo==='1');$('mN').classList.toggle('on',modo!=='1');
 $('lista').innerHTML='<div style="color:var(--mut);font-size:13px">'+F[fr]+'</div>'+Object.entries(G).map(([g,t])=>{
  const vs=daFrente().filter(v=>v.g===g);if(!vs.length)return'';
  return '<div class="grupo"><h3><i style="background:'+COR[g]+'"></i>'+t+'</h3><div class="chips">'+
   vs.map(v=>'<label data-k="'+v.k+'" class="'+(sel.has(v.k)?'sel':'')+'">'+v.nome+'</label>').join('')+'</div></div>'}).join('');
 $('lista').querySelectorAll('label[data-k]').forEach(l=>l.onclick=()=>{const k=l.dataset.k;
  if(modo==='1')sel=new Set([k]);else sel.has(k)?sel.delete(k):sel.add(k);salvar();desenha()});
 const vs=daFrente().filter(v=>sel.has(v.k)),p=$('palco');p.innerHTML='';
 if(!vs.length){p.innerHTML='<div class="vazio">Escolha um ou mais estilos acima.</div>';return}
 const n=vs.length,cols=modo==='1'?1:(n<=1?1:n<=4?2:3);p.style.gridTemplateColumns='repeat('+cols+',minmax(0,1fr))';
 p.style.maxWidth=modo==='1'?'1280px':'none';p.style.margin='0 auto';
 vs.forEach(v=>{const c=document.createElement('div');c.className='cel';
  c.innerHTML='<b>'+v.nome+'</b><small>'+v.como+'</small><video src="'+v.src+'" controls preload="metadata" playsinline></video>';p.appendChild(c)});somSo()}
function somSo(){const so=$('som').checked;todos().forEach((x,i)=>x.muted=so&&i>0)}
const todos=()=>[...$('palco').querySelectorAll('video')];
$('m1').onclick=()=>{modo='1';sel=new Set([...sel].slice(0,1));salvar();desenha()};
$('mN').onclick=()=>{modo='N';salvar();desenha()};
$('play').onclick=()=>{const t=todos()[0]?todos()[0].currentTime:0;todos().forEach(x=>{x.currentTime=t;x.play()})};
$('pause').onclick=()=>todos().forEach(x=>x.pause());
$('zero').onclick=()=>todos().forEach(x=>{x.pause();x.currentTime=0});
$('som').onchange=somSo;desenha();
</script></body></html>"""
out = (page.replace("__VIDS__", json.dumps(vids, ensure_ascii=False))
       .replace("__FRENTES__", json.dumps(FRENTES, ensure_ascii=False))
       .replace("__GRUPOS__", json.dumps(GRUPOS, ensure_ascii=False)))
(CAT / "index.html").write_text(out, encoding="utf-8")
print(f"{len(vids)} vídeos → {CAT/'index.html'}")
