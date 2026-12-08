#!/usr/bin/env python3
"""Mesa de prévia ao vivo: ver o bloco animado com o som ANTES do render, ajustar e travar o que foi aprovado.

Por quê: o autor de referência usa um app próprio de revisão, feito com o Claude, onde assiste, ajusta,
dá feedback estruturado e vê as animações antes de renderizar; prefere isso ao editor de vídeo comum
(ref: 81Wyc063P3w, dica 7). Nossas cenas são código no navegador, então só um app nosso mostra a cena antes
do render; um editor de vídeo (FilmCraft, Premiere) só abre o MP4 já renderizado.

Roda dentro do servidor do catálogo (serve.py, porta 8780): página media/catalogo/mesa-edicao.html.
  python3 pipeline/catalogo/mesa.py            grava a página e lista os blocos achados
  python3 pipeline/catalogo/link.py mesa-edicao.html     link para abrir (celular ou PC)
Rotas (serve.py repassa tudo que começa com /mesa/):
  GET  /mesa/api/blocos                 blocos com scene.html (videos/*/cenas/B*)
  GET  /mesa/api/bloco?id=…             cenas, áudio de prévia, ajustes salvos, travas
  GET  /mesa/cena/<id>/<arquivo>        arquivos do bloco (cookie mesa_cena resolve /clips/… e /nimel_kit.js)
  POST /mesa/api/salvar    {id, overrides}            grava <bloco>/overrides.json (o render usa sozinho):
                                                      clips / textos / elementos (desenho com nome) -> {dx, dy, scale, rotDeg, ...}
  POST /mesa/api/feedback  {id, texto}                grava <bloco>/feedback_mesa.md
  POST /mesa/api/marca     {id, t, cena, x, y, w, h, alvo, texto, img}  comentário preso a um ponto do quadro
                           → <bloco>/marcas.json + marcas/<n>.jpg (status "aberta"; só se aplica quando o usuário pede)
  POST /mesa/api/marca     {id, apagar: n}         apaga a marca n
  POST /mesa/api/aprovar   {id, cenas:[…]}            trava as cenas (trava_cenas_check.py aprovar)
  POST /mesa/api/liberar   {id}                       libera o render completo (pre_render_gate.py)
"""
from __future__ import annotations

import datetime as dt
import base64
import json
import re
import subprocess
import sys
from http import cookies
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlparse

REPO = Path(__file__).resolve().parents[2]
KIT = REPO / "studio/estilos/nimel-hibrido/base"
FONTS = REPO / "media/catalogo/fonts"
TRAVA = REPO / "pipeline/validate/trava_cenas_check.py"
PAGINA = REPO / "media/catalogo/mesa-edicao.html"
MIME = {".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
        ".json": "application/json", ".mp4": "video/mp4", ".wav": "audio/wav", ".mp3": "audio/mpeg", ".png": "image/png",
        ".jpg": "image/jpeg", ".ttf": "font/ttf", ".woff2": "font/woff2", ".css": "text/css"}


def blocos() -> dict[str, Path]:
    out = {}
    for s in sorted(REPO.glob("videos/*/cenas/B*/scene.html")):
        b = s.parent
        out[f"{b.parent.parent.name}__{b.name}"] = b
    return out


def _audio(b: Path) -> str | None:
    for rel in (f"render/{b.name}_final_audio.wav", "som/mix_sem_musica.wav", "voz/voz.wav"):
        if (b / rel).exists():
            return rel
    return None


def info(i: str) -> dict:
    b = blocos()[i]
    rd = lambda n, d: json.loads((b / n).read_text()) if (b / n).exists() else d  # noqa: E731
    lk = rd("locks.json", {})
    return {"id": i, "bloco": b.name, "video": b.parent.parent.name, "scenes": rd("scenes.json", {"scenes": []})["scenes"],
            "audio": _audio(b), "overrides": rd("overrides.json", {"clips": {}, "scenes": {}}),
            "travadas": sorted(lk.get("cenas", {})), "previa_liberada": bool(lk.get("previa_liberada")),
            "renderizado": (b / "video_raw.mp4").exists(),
            "feedback": (b / "feedback_mesa.md").read_text() if (b / "feedback_mesa.md").exists() else "",
            "marcas": _marcas(b)}


def _marcas(b: Path) -> list:
    p = b / "marcas.json"
    return json.loads(p.read_text()) if p.exists() else []


def _arquivo(b: Path, rel: str) -> Path | None:
    rel = rel.lstrip("/")
    for base in (b, b.parent / "_motor", KIT, FONTS):
        p = (base / rel) if base in (b,) else (base / Path(rel).name)
        try:
            p.resolve().relative_to(base.resolve())
        except ValueError:
            continue
        if p.is_file():
            return p
    return None


def auto_desenhos(html: str) -> str:
    """Toda função `function drawAlgo(` da cena vira elemento arrastável na mesa, sem marcar nada à mão.

    Mesma regra de `injetaAutoDesenhos` em render_nimel.mjs (mesa e render têm de dar as mesmas chaves).
    Entra na mesma linha do `})();` final, então os números de linha (parte da chave) não mudam.
    Pedido do usuário (2026-12-08): "tudo que for novo... ser automaticamente mexível sozinho".
    """
    fim = html.rfind("})();", 0, html.rfind("</script>"))
    if fim < 0:
        return html
    nomes = sorted(set(re.findall(r"\bfunction\s+(draw[A-Za-z0-9_]+)\s*\(", html)))
    if not nomes:
        return html
    def humano(n: str) -> str:
        return re.sub(r"(?<=[a-z0-9])(?=[A-Z])", " ", n[4:]).lower().strip() or n
    linhas = "".join(f"if(typeof {n}==='function'&&!{n}.__grupo&&!K.{n})try{{{n}=K.grupoFn('{humano(n)}',{n})}}catch(e){{}}" for n in nomes)
    cod = f"if(typeof K!=='undefined'&&K.grupoFn){{{linhas}}}"
    return html[:fim] + cod + html[fim:]


def _cena_cookie(h) -> str | None:
    c = cookies.SimpleCookie(h.headers.get("Cookie", ""))
    return c["mesa_cena"].value if "mesa_cena" in c else None


def arquivo_raiz(h) -> Path | None:
    """Para /clips/… e /nimel_kit.js pedidos pela cena aberta na mesa (caminhos absolutos do scene.html)."""
    i = _cena_cookie(h)
    bs = blocos()
    if not i or i not in bs:
        return None
    return _arquivo(bs[i], unquote(urlparse(h.path).path))


def _json(h, code: int, obj) -> None:
    data = json.dumps(obj, ensure_ascii=False).encode()
    h.send_response(code)
    h.send_header("Content-Type", "application/json; charset=utf-8")
    h.send_header("Content-Length", str(len(data)))
    h.end_headers()
    h.wfile.write(data)


def _trava(*args: str) -> tuple[int, str]:
    r = subprocess.run([sys.executable, str(TRAVA), *args], capture_output=True, text=True)
    return r.returncode, (r.stdout + r.stderr).strip()


def get(h) -> Path | None | bool:
    """Devolve True se respondeu, um Path para o serve.py mandar (com Range), ou None se não é da mesa."""
    u = urlparse(h.path)
    if not u.path.startswith("/mesa/"):
        return None
    if u.path == "/mesa/api/blocos":
        _json(h, 200, [{"id": k, "nome": f"{v.parent.parent.name} · {v.name}"} for k, v in blocos().items()])
        return True
    if u.path == "/mesa/api/bloco":
        i = parse_qs(u.query).get("id", [""])[0]
        if i not in blocos():
            _json(h, 404, {"erro": "bloco não encontrado"})
        else:
            _json(h, 200, info(i))
        return True
    if u.path.startswith("/mesa/cena/"):
        resto = unquote(u.path[len("/mesa/cena/"):])
        i, _, rel = resto.partition("/")
        bs = blocos()
        p = _arquivo(bs[i], rel) if i in bs else None
        if p and p.name == "scene.html":
            h._mesa_cookie = i
            corpo = auto_desenhos(p.read_text()).encode()
            h.send_response(200)
            h.send_header("Content-Type", "text/html; charset=utf-8")
            h.send_header("Content-Length", str(len(corpo)))
            h.end_headers()
            h.wfile.write(corpo)
            return True
        return p or False
    return False


def post(h) -> bool:
    u = urlparse(h.path)
    if not u.path.startswith("/mesa/api/"):
        return False
    n = int(h.headers.get("Content-Length", "0") or 0)
    try:
        d = json.loads(h.rfile.read(n) or b"{}")
    except json.JSONDecodeError:
        _json(h, 400, {"erro": "json inválido"})
        return True
    bs = blocos()
    i = d.get("id")
    if i not in bs:
        _json(h, 404, {"erro": "bloco não encontrado"})
        return True
    b = bs[i]
    quando = dt.datetime.now().strftime("%Y-%m-%d %H:%M")
    if u.path == "/mesa/api/salvar":
        ov = d.get("overrides") or {"clips": {}, "scenes": {}}
        for g in ("textos", "elementos"):  # grupo vazio não entra no arquivo (render igual ao de antes)
            if g in ov and not ov[g]:
                del ov[g]
        (b / "overrides.json").write_text(json.dumps(ov, ensure_ascii=False, indent=1))
        _json(h, 200, {"ok": True, "msg": "ajustes salvos; o próximo render usa sozinho"})
    elif u.path == "/mesa/api/feedback":
        (b / "feedback_mesa.md").write_text(f"# Feedback da mesa — {b.name} ({quando})\n\n{d.get('texto', '').strip()}\n")
        _json(h, 200, {"ok": True, "msg": "feedback salvo"})
    elif u.path == "/mesa/api/marca":
        ms = _marcas(b)
        if "apagar" in d:
            ms = [m for m in ms if m["n"] != d["apagar"]]
            msg = "marca apagada"
        else:
            n = max([m["n"] for m in ms] or [0]) + 1
            img = str(d.get("img", ""))
            rel = None
            if img.startswith("data:image/jpeg;base64,"):
                (b / "marcas").mkdir(exist_ok=True)
                rel = f"marcas/{n:03d}.jpg"
                (b / rel).write_bytes(base64.b64decode(img.split(",", 1)[1]))
            ms.append({"n": n, "quando": quando, "t": round(float(d.get("t", 0)), 2), "cena": d.get("cena"),
                       "x": d.get("x"), "y": d.get("y"), "w": d.get("w"), "h": d.get("h"),
                       "alvo": d.get("alvo"), "texto": str(d.get("texto", "")).strip(), "quadro": rel, "status": "aberta"})
            msg = f"marca {n} salva"
        (b / "marcas.json").write_text(json.dumps(ms, ensure_ascii=False, indent=1))
        _json(h, 200, {"ok": True, "msg": msg, "marcas": ms})
    elif u.path == "/mesa/api/aprovar":
        cs = [str(c) for c in d.get("cenas", [])]
        code, out = _trava("aprovar", str(b), *cs, "--por", f"usuário aprovou na mesa de prévia em {quando}")
        _json(h, 200 if code == 0 else 400, {"ok": code == 0, "msg": out})
    elif u.path == "/mesa/api/liberar":
        code, out = _trava("liberar-render", str(b), "--por", f"usuário liberou na mesa de prévia em {quando}")
        _json(h, 200 if code == 0 else 400, {"ok": code == 0, "msg": out})
    else:
        _json(h, 404, {"erro": "rota desconhecida"})
    return True


PAGE = r"""<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Mesa de prévia</title>
<style>
:root{--bg:#F2ECE0;--fg:#18191E;--soft:#5b5a57;--acc:#C8563C;--ok:#3d7a4f;--card:#fbf8f2;--line:#d9d0bf}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]){--bg:#17181c;--fg:#ece6da;--soft:#a9a49a;--card:#202127;--line:#34353c}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.45 system-ui,sans-serif}
main{max-width:1200px;margin:0 auto;padding:16px}
h1{font-size:20px;margin:0 0 12px}select,button,input,textarea{font:inherit;color:inherit}
select,textarea{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:8px;width:100%}
button{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:8px 12px;cursor:pointer}
button.pri{background:var(--acc);color:#fff;border-color:var(--acc)}button:disabled{opacity:.5}
#palco{position:relative;width:100%;aspect-ratio:16/9;background:#000;border-radius:8px;overflow:hidden;margin:12px 0}
#palco iframe{position:absolute;left:0;top:0;width:1920px;height:1080px;border:0;transform-origin:0 0}
.linha{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
#tl{position:relative;height:34px;border-radius:6px;overflow:hidden;background:var(--card);border:1px solid var(--line);cursor:pointer;margin:8px 0}
#tl .seg{position:absolute;top:0;bottom:0;border-right:1px solid var(--line);font-size:12px;padding:8px 4px;overflow:hidden;white-space:nowrap}
#tl .seg.trav{background:color-mix(in srgb,var(--ok) 22%,transparent)}
#tl .seg.atual{outline:2px solid var(--acc);outline-offset:-2px}
#cursor{position:absolute;top:0;bottom:0;width:2px;background:var(--acc);pointer-events:none}
.grid{display:grid;grid-template-columns:1fr;gap:12px}@media(min-width:900px){.grid{grid-template-columns:1fr 1fr}}
.card{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:12px}
.card h2{font-size:15px;margin:0 0 8px}.clip{border-top:1px solid var(--line);padding:8px 0}
.clip label{display:grid;grid-template-columns:90px 1fr 48px;gap:6px;align-items:center;font-size:13px}
.msg{font-size:13px;color:var(--soft);min-height:1.4em;white-space:pre-wrap}
textarea{min-height:110px}
#marca{position:absolute;inset:0;pointer-events:none;z-index:3}#marca.on{pointer-events:auto;cursor:crosshair;outline:3px dashed var(--acc);outline-offset:-3px}
#marca .m{position:absolute;border:3px solid var(--acc);border-radius:50%;box-shadow:0 0 0 2px #fff8}
#marca .m b{position:absolute;top:-12px;left:-12px;background:var(--acc);color:#fff;border-radius:10px;font-size:12px;padding:0 6px}
#marca .alvo{position:absolute;border:2px dotted #fff;background:#fff2}
.mk{display:grid;grid-template-columns:120px 1fr auto;gap:8px;align-items:start;border-top:1px solid var(--line);padding:8px 0;font-size:13px}
.mk img{width:120px;border-radius:4px;cursor:pointer}
#edit{position:absolute;inset:0;z-index:4;pointer-events:none;touch-action:none}#edit.on{pointer-events:auto;outline:3px solid var(--ok);outline-offset:-3px}
#edit svg{width:100%;height:100%;display:block}
#edit .o{fill:#ffffff14;stroke:#fff;stroke-dasharray:6 4;stroke-width:1.5;vector-effect:non-scaling-stroke}
#edit .s{fill:none;stroke:var(--acc);stroke-width:2.5;vector-effect:non-scaling-stroke}
#edit .h{fill:#fff;stroke:var(--acc);stroke-width:3;vector-effect:non-scaling-stroke}#edit .h.g{fill:var(--acc)}
#nota{display:none;margin-top:8px}#nota.on{display:block}.tempo{font-variant-numeric:tabular-nums;color:var(--soft)}
</style></head><body><main>
<h1>Mesa de prévia</h1>
<select id="sel"></select>
<div id="palco"><div id="marca"></div><div id="edit"></div><iframe id="cena"></iframe><video id="rend" muted playsinline style="display:none;position:absolute;inset:0;width:100%;height:100%"></video></div>
<div class="linha"><button id="play" class="pri">▶ Tocar</button><button id="modo">Ver render pronto (fluido)</button><span class="tempo" id="tempo">0,0 s</span>
<span class="tempo" id="fps"></span><span class="tempo" id="aviso"></span></div>
<div id="tl"><div id="cursor"></div></div>
<div class="grid">
 <section class="card"><h2>Cena atual: <span id="cenaAtual">—</span></h2>
  <div class="linha"><button id="aprovar">✓ Aprovar esta cena</button><button id="liberar">Liberar render do bloco</button></div>
  <p class="msg" id="msgTrava"></p>
  <h2>Mexer no quadro</h2><div class="linha"><button id="mexer" class="pri">✥ Mexer no quadro</button><button id="varios">☐ Selecionar vários</button></div>
  <p class="msg" id="msgSoltos" style="color:var(--acc)"></p>
  <div id="clips"><p class="msg">Toque em "✥ Mexer no quadro" e pegue qualquer clipe, texto ou desenho.</p></div>
  <div class="linha"><button id="salvar" class="pri">Salvar ajustes</button><button id="desfazer">Desfazer ajustes não salvos</button></div>
  <p class="msg" id="msgAjuste"></p></section>
 <section class="card"><h2>Feedback</h2>
  <p class="msg">Escreva o que mudar. "Marcar momento" põe a cena e o segundo na frente.</p>
  <div class="linha"><button id="marcar">Marcar momento</button><button id="marcarQ" class="pri">◎ Marcar no quadro</button></div>
  <p class="msg">"Marcar no quadro": toque num ponto ou arraste um círculo em volta do que quer mudar; o comentário fica preso àquele elemento, no segundo certo.</p>
  <div id="nota"><p class="msg" id="alvoTxt"></p><textarea id="notaTxt" placeholder="O que mudar aqui?"></textarea>
   <div class="linha"><button id="notaOk" class="pri">Salvar marca</button><button id="notaX">Cancelar</button></div></div>
  <h2 style="margin-top:12px">Marcas no quadro <span class="tempo" id="nMarcas"></span></h2><div id="marcas"></div>
  <textarea id="fb"></textarea>
  <div class="linha"><button id="salvarFb" class="pri">Salvar feedback</button><button id="copiar">Copiar feedback</button></div>
  <p class="msg" id="msgFb"></p></section>
</div></main>
<script>
const $=s=>document.querySelector(s);
let B=null,ov={clips:{},textos:{},elementos:{},scenes:{}},ovSalvo='{}',tocando=false,ocupado=false,ultT=0,frames=0,t0fps=0;
const audio=new Audio();audio.preload='auto';
const fmt=t=>t.toFixed(1).replace('.',',')+' s';
const win=()=>$('#cena').contentWindow;
function escala(){const p=$('#palco');$('#cena').style.transform=`scale(${p.clientWidth/1920})`}
addEventListener('resize',escala);
async function api(u,d){const r=await fetch(u,d?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)}:{});return r.json()}
async function carregaLista(){
  const l=await api('/mesa/api/blocos');
  $('#sel').innerHTML=l.map(b=>`<option value="${b.id}">${b.nome}</option>`).join('');
  let q=new URLSearchParams(location.search).get('bloco');try{q=q||localStorage.getItem('mesaBloco')}catch(e){}
  if(q&&l.some(b=>b.id===q))$('#sel').value=q;
  abre($('#sel').value);
}
$('#sel').onchange=e=>abre(e.target.value);
async function abre(id){
  pausa();if(render)$('#modo').click();try{localStorage.setItem('mesaBloco',id)}catch(e){}
  B=await api('/mesa/api/bloco?id='+encodeURIComponent(id));
  ov=norm(B.overrides||{});ovSalvo=JSON.stringify(ov);sels=[];
  $('#fb').value=B.feedback.replace(/^# .*\n\n?/,'');
  audio.src=B.audio?`/mesa/cena/${id}/${B.audio}`:'';
  $('#aviso').textContent=B.audio?'':'sem áudio de prévia neste bloco';
  $('#cena').src=`/mesa/cena/${id}/scene.html`;escala();
  $('#cena').onload=()=>espera();desenhaTL();listaMarcas();
}
async function espera(){
  for(let i=0;i<300;i++){const w=win();if(w&&w.__ready)break;if(w&&w.__error){$('#aviso').textContent='erro na cena: '+w.__error.slice(0,140);return}await new Promise(r=>setTimeout(r,100))}
  modoAoVivo(win());win().__MESA_OVERRIDES=ov;await vai(0);
}
// Ao tocar, os clipes de arquivo rodam sozinhos em vez de pular quadro a quadro (pular custa ~300 ms por quadro).
// Só na mesa; o render continua quadro a quadro, exato.
function modoAoVivo(w){
  const P=w.HTMLMediaElement.prototype,d=Object.getOwnPropertyDescriptor(P,'currentTime');w.__MESA_VIDS=new Set();
  Object.defineProperty(P,'currentTime',{configurable:true,get(){return d.get.call(this)},set(v){
    w.__MESA_VIDS.add(this);
    if(!w.__MESA_LIVE){if(!this.paused)this.pause();return d.set.call(this,v)}
    if(!this.paused&&Math.abs(d.get.call(this)-v)<0.35){setTimeout(()=>this.dispatchEvent(new Event('seeked')),0);return}
    d.set.call(this,v);this.play().catch(()=>{});
  }});
}
function aoVivo(on){const w=win();if(!w||!w.__MESA_VIDS)return;w.__MESA_LIVE=on;if(!on)w.__MESA_VIDS.forEach(v=>v.pause())}
function dur(){return B&&B.scenes.length?B.scenes[B.scenes.length-1].end:(audio.duration||60)}
function cenaEm(t){return B.scenes.find(s=>t>=s.start&&t<s.end)||B.scenes[B.scenes.length-1]}
function desenhaTL(){
  const tl=$('#tl'),D=dur();tl.querySelectorAll('.seg').forEach(e=>e.remove());
  for(const s of B.scenes){const e=document.createElement('div');e.className='seg'+(B.travadas.includes(s.id)?' trav':'');
    e.dataset.id=s.id;e.style.left=(s.start/D*100)+'%';e.style.width=((s.end-s.start)/D*100)+'%';
    e.textContent=(B.travadas.includes(s.id)?'✓ ':'')+s.id;tl.insertBefore(e,$('#cursor'))}
}
$('#tl').onclick=e=>{const r=e.currentTarget.getBoundingClientRect();const t=(e.clientX-r.left)/r.width*dur();audio.currentTime=t;if(render){rv.currentTime=t;ultT=t;mostra(t)}else if(!tocando)vai(t)};
async function vai(t){
  const w=win();if(!w||!w.seek||ocupado)return;ocupado=true;
  try{w.__MESA_OVERRIDES=ov;w.__MESA_DRAWN_CLIPS={};await w.seek(t);ultT=t;frames++;}catch(e){$('#aviso').textContent=String(e)}
  ocupado=false;mostra(t);
}
function mostra(t){
  $('#tempo').textContent=fmt(t)+' / '+fmt(dur());$('#cursor').style.left=(t/dur()*100)+'%';
  const c=cenaEm(t);if(!c)return;$('#cenaAtual').textContent=c.id+(B.travadas.includes(c.id)?' (aprovada)':'');
  document.querySelectorAll('#tl .seg').forEach(e=>e.classList.toggle('atual',e.dataset.id===c.id));
  if(!tocando&&!render)desenhaEdit();
  desenhaMarcas();
}
async function loop(){while(tocando){
  if(audio.ended||audio.currentTime>=dur()){pausa();return}
  await vai(audio.currentTime);
  const n=performance.now();if(n-t0fps>1000){$('#fps').textContent=`prévia ao vivo: ${frames} quadros/s (o render final tem 30)`;frames=0;t0fps=n}
  await new Promise(r=>setTimeout(r,0))}}
let render=false;const rv=$('#rend');
function fonte(){return render?rv:audio}
$('#modo').onclick=()=>{if(!B||!B.renderizado)return;pausa();if(editando)$('#mexer').click();render=!render;const t=ultT;
  $('#cena').style.display=render?'none':'';rv.style.display=render?'':'none';
  $('#modo').textContent=render?'Ver prévia ao vivo (ajustável)':'Ver render pronto (fluido)';
  if(render){rv.src=`/mesa/cena/${B.id}/video_raw.mp4`;rv.onloadedmetadata=()=>{rv.currentTime=t};rv.ontimeupdate=()=>{ultT=rv.currentTime;mostra(ultT)};
    audio.currentTime=t;$('#fps').textContent='render pronto: ajustes daqui só aparecem no próximo render'}else{vai(t)}};
rv.onplay=()=>{audio.currentTime=rv.currentTime;audio.play().catch(()=>{})};rv.onpause=()=>audio.pause();
function toca(){if(!B)return;if(editando)$('#mexer').click();if(render){tocando=true;$('#play').textContent='❚❚ Pausar';rv.currentTime=ultT;rv.play();return}tocando=true;$('#play').textContent='❚❚ Pausar';audio.currentTime=ultT;aoVivo(true);audio.play().catch(()=>{});t0fps=performance.now();frames=0;loop()}
function pausa(){tocando=false;aoVivo(false);audio.pause();$('#play').textContent='▶ Tocar';if(render){rv.pause();return}if(B)vai(audio.currentTime||ultT)}
$('#play').onclick=()=>tocando?pausa():toca();
const norm=o=>{for(const k of ['clips','textos','elementos','scenes'])o[k]=o[k]||{};return o};
const esc=t=>String(t).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const nomeTipo=t=>({texto:'texto',clipe:'clipe',desenho:'desenho',etiqueta:'etiqueta'})[t]||t;
const rotulo=a=>a.tipo==='texto'?'texto “'+a.nome+'”':nomeTipo(a.tipo)+' '+a.nome;
function sujo(){$('#msgAjuste').textContent='ajuste não salvo: toque em "Salvar ajustes"'}
// ---- Mexer no quadro: pegar qualquer elemento, arrastar, mudar tamanho e girar ----
const E=$('#edit');let editando=false,varios=false,sels=[],gesto=null,pedido=false,rodando=false;
function els(){const w=win();return ((w&&w.__MESA_ELEMENTS)||[]).filter(e=>e.grupo&&e.chave!=null&&e.pts)}
function acha(s){return s&&els().find(e=>e.grupo===s.grupo&&e.chave===s.chave)}
const mesmo=(a,b)=>a.grupo===b.grupo&&a.chave===b.chave;
function vivos(){return sels.map(acha).filter(Boolean)}
const P=e=>e.pts.map(([x,y])=>[x*1920,y*1080]);
const centro=p=>[p.reduce((a,q)=>a+q[0],0)/p.length,p.reduce((a,q)=>a+q[1],0)/p.length];
const px=()=>1920/Math.max(1,E.clientWidth); // unidades da cena por pixel de tela
function relE(e){const r=E.getBoundingClientRect();return [(e.clientX-r.left)/r.width*1920,(e.clientY-r.top)/r.height*1080]}
function dentroPoli(p,[x,y]){let d=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [xi,yi]=p[i],[xj,yj]=p[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)d=!d}return d}
function alca(p){const c=centro(p),m=[(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2];const dx=m[0]-c[0],dy=m[1]-c[1],L=Math.hypot(dx,dy)||1,f=40*px();return [m,[m[0]+dx/L*f,m[1]+dy/L*f]]}
// contorno com alças: 1 elemento = o próprio contorno girado; vários = caixa em volta de todos
function caixa(vs){if(vs.length===1)return P(vs[0]);const t=vs.flatMap(P),xs=t.map(q=>q[0]),ys=t.map(q=>q[1]);
  const a=Math.min(...xs),b=Math.min(...ys),c=Math.max(...xs),d=Math.max(...ys);return [[a,b],[c,b],[c,d],[a,d]]}
function desenhaEdit(){
  if(!editando){E.innerHTML='';return}
  const r=13*px(),vs=vivos();let h='<svg viewBox="0 0 1920 1080" preserveAspectRatio="none">';
  for(const e of els())if(!vs.includes(e))h+=`<polygon points="${P(e).join(' ')}" class="o"/>`;
  for(const e of vs)h+=`<polygon points="${P(e).join(' ')}" class="s"/>`;
  if(vs.length){const p=caixa(vs),[m,a]=alca(p);
    if(vs.length>1)h+=`<polygon points="${p.join(' ')}" class="s" style="stroke-dasharray:10 6"/>`;
    h+=`<line x1="${m[0]}" y1="${m[1]}" x2="${a[0]}" y2="${a[1]}" class="s"/>`+
       `<circle cx="${p[2][0]}" cy="${p[2][1]}" r="${r}" class="h"/><circle cx="${a[0]}" cy="${a[1]}" r="${r}" class="h g"/>`}
  E.innerHTML=h+'</svg>';soltos()}
// desenho que o motor não conseguiu registrar (feito fora de grupo): avisa para não parecer que "não pega"
function soltos(){const w=win(),so=Object.keys((w&&w.__MESA_SOLTOS)||{});
  $('#msgSoltos').textContent=editando&&so.length?`⚠ ${so.length} desenho(s) desta tela não dá para pegar ainda (linha ${so.map(k=>k.slice(1)).join(', ')} da cena). O render avisa e pede para corrigir.`:''}
async function atualiza(){pedido=true;if(rodando)return;rodando=true;
  while(pedido){pedido=false;while(ocupado)await new Promise(r=>setTimeout(r,8));await vai(ultT)}rodando=false}
$('#mexer').onclick=async()=>{if(!B)return;if(render)$('#modo').click();if(tocando)pausa();if(marcando)$('#marcarQ').click();
  editando=!editando;E.classList.toggle('on',editando);$('#mexer').textContent=editando?'✓ Terminar de mexer':'✥ Mexer no quadro';
  if(!editando){sels=[];gesto=null}desenhaEdit();painelSel()};
$('#varios').onclick=()=>{varios=!varios;$('#varios').classList.toggle('pri',varios);
  $('#varios').textContent=varios?'✓ Vários (toque para somar)':'☐ Selecionar vários';if(!editando&&B)$('#mexer').click();else painelSel()};
E.onpointerdown=e=>{if(!editando)return;e.preventDefault();const q=relE(e),tol=26*px(),multi=varios||e.shiftKey;
  let vs=vivos(),modo=null,toque=null;
  if(vs.length){const p=caixa(vs),[,a]=alca(p);
    if(Math.hypot(q[0]-a[0],q[1]-a[1])<tol)modo='girar';else if(Math.hypot(q[0]-p[2][0],q[1]-p[2][1])<tol)modo='tamanho'}
  if(!modo){const sob=vs.filter(x=>dentroPoli(P(x),q)).sort((a,b)=>a.w*a.h-b.w*b.h)[0];
    if(sob){modo='mover';if(multi)toque=sob}}
  if(!modo){const s=els().filter(x=>dentroPoli(P(x),q)).sort((a,b)=>a.w*a.h-b.w*b.h)[0];
    if(!s){if(!multi)sels=[];desenhaEdit();painelSel();return}
    const it={grupo:s.grupo,chave:s.chave,tipo:s.tipo,nome:s.nome};sels=multi?[...sels,it]:[it];modo='mover';vs=vivos()}
  const C=centro(caixa(vs)),itens=[];
  for(const s of vs){const g=s.grupo;ov[g]=ov[g]||{};const o=ov[g][s.chave]=ov[g][s.chave]||{};
    // desenho e texto giram e crescem em volta do próprio centro (fixado no primeiro ajuste)
    if(g!=='clips'&&s.c0&&!Number.isFinite(o.cx)&&!o.rotDeg&&(o.scale||1)===1){o.cx=+s.c0[0].toFixed(1);o.cy=+s.c0[1].toFixed(1)}
    const p=P(s),k=s.k||1;
    itens.push({g,chave:s.chave,o0:{...o},k,c:centro(p),w0:Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1])/k,h0:Math.hypot(p[2][0]-p[1][0],p[2][1]-p[1][1])/k})}
  gesto={modo,q0:q,C,itens,toque,andou:false};E.setPointerCapture(e.pointerId);desenhaEdit();painelSel()};
E.onpointermove=e=>{if(!gesto)return;const q=relE(e),G=gesto,C=G.C;
  if(Math.hypot(q[0]-G.q0[0],q[1]-G.q0[1])>4*px())G.andou=true;if(!G.andou)return;
  let r=1,d=0;
  if(G.modo==='tamanho')r=Math.max(0.15,Math.hypot(q[0]-C[0],q[1]-C[1])/Math.max(1,Math.hypot(G.q0[0]-C[0],G.q0[1]-C[1])));
  if(G.modo==='girar')d=Math.atan2(q[1]-C[1],q[0]-C[0])-Math.atan2(G.q0[1]-C[1],G.q0[0]-C[0]);
  for(const I of G.itens){const o=ov[I.g][I.chave],o0=I.o0;let mx=0,my=0;
    if(G.modo==='mover'){mx=q[0]-G.q0[0];my=q[1]-G.q0[1]}
    else{const vx=I.c[0]-C[0],vy=I.c[1]-C[1];   // em grupo, o centro de cada um também acompanha o grupo
      mx=C[0]+(vx*Math.cos(d)-vy*Math.sin(d))*r-I.c[0];my=C[1]+(vx*Math.sin(d)+vy*Math.cos(d))*r-I.c[1]}
    let dx=(o0.dx||0)+mx/I.k,dy=(o0.dy||0)+my/I.k;
    if(G.modo==='tamanho'){const s0=o0.scale||1,sc=+(s0*r).toFixed(3);o.scale=sc;
      if(I.g==='clips'){const f=sc/s0-1;dx-=I.w0*f/2;dy-=I.h0*f/2}}
    if(G.modo==='girar'){let rr=(o0.rotDeg||0)+d*180/Math.PI;rr=((rr+540)%360)-180;o.rotDeg=Math.abs(rr)<1.5?0:+rr.toFixed(1)}
    o.dx=+dx.toFixed(1);o.dy=+dy.toFixed(1)}
  sujo();atualiza()};
E.onpointerup=E.onpointercancel=()=>{if(!gesto)return;const G=gesto;gesto=null;
  if(G.toque&&!G.andou)sels=sels.filter(x=>!mesmo(x,G.toque)); // em "vários", tocar de novo tira da seleção
  for(const I of G.itens){const g=ov[I.g]||{},o=g[I.chave];
    if(o&&!Object.keys(o).some(c=>c!=='cx'&&c!=='cy'&&!(c==='scale'?o[c]===1:o[c]===0)))delete g[I.chave]}
  desenhaEdit();painelSel()};
const DENTRO=[['videoZoom','zoom dentro',0.8,1.6,1],['panX','enquadrar ↔',-0.3,0.3,0],['panY','enquadrar ↕',-0.3,0.3,0]];
function painelSel(){const box=$('#clips');
  if(!editando){box.innerHTML='<p class="msg">Toque em "✥ Mexer no quadro" e pegue qualquer clipe, texto ou desenho.</p>';return}
  if(!sels.length){box.innerHTML=`<p class="msg">Toque num elemento do quadro (contorno tracejado) para pegar.${varios?' Toque em vários para mexer juntos.':' Para pegar vários: "Selecionar vários" ou Shift+clique.'}</p>`;return}
  if(sels.length>1){box.innerHTML=`<p><b>${sels.length} elementos juntos</b></p><p class="msg">${esc(sels.map(s=>s.nome).join(' · '))}\nArraste qualquer um para mover todos · bolinha branca: tamanho · bolinha de cima: girar · toque num marcado para tirar</p>`+
    '<div class="linha"><button id="volta">Voltar todos ao original</button><button id="limpaSel">Soltar seleção</button></div>';
    $('#volta').onclick=()=>{for(const s of sels)delete (ov[s.grupo]||{})[s.chave];sujo();atualiza().then(painelSel)};
    $('#limpaSel').onclick=()=>{sels=[];desenhaEdit();painelSel()};return}
  const sel=sels[0],o=(ov[sel.grupo]||{})[sel.chave]||{};
  box.innerHTML=`<p><b>${esc(nomeTipo(sel.tipo)+': '+sel.nome)}</b></p><p class="msg">Arraste para mover · bolinha branca do canto: tamanho · bolinha de cima: girar${varios?' · toque em outros para somar':''}</p>`+
   (sel.grupo==='clips'?'<div class="clip">'+DENTRO.map(([c,n,a,z,d])=>`<label>${n}<input type="range" min="${a}" max="${z}" step="0.01" value="${o[c]??d}" data-c="${c}"><span>${(+(o[c]??d)).toFixed(2)}</span></label>`).join('')+'</div>':'')+
   '<div class="linha"><button id="volta">Voltar ao original</button></div>';
  box.querySelectorAll('input').forEach(i=>i.oninput=()=>{const g=ov.clips[sel.chave]=ov.clips[sel.chave]||{};g[i.dataset.c]=+i.value;
    i.nextElementSibling.textContent=(+i.value).toFixed(2);sujo();atualiza()});
  $('#volta').onclick=()=>{delete (ov[sel.grupo]||{})[sel.chave];sujo();atualiza().then(painelSel)}}
function resumoAjustes(){const l=[];for(const [g,n] of [['clips','clipe'],['textos','texto'],['elementos','desenho']])
  for(const [k,v] of Object.entries(ov[g]||{}))l.push(`- ${n} ${k.replace(/@L\d+$/,'')}: ${Object.entries(v).filter(([c])=>c!=='cx'&&c!=='cy').map(([c,x])=>c+'='+x).join(', ')}`);
  return l.join('\n')||'nenhum'}
$('#desfazer').onclick=()=>{ov=norm(JSON.parse(ovSalvo));$('#msgAjuste').textContent='voltou ao salvo';vai(ultT).then(painelSel)};
$('#salvar').onclick=async()=>{const r=await api('/mesa/api/salvar',{id:B.id,overrides:ov});ovSalvo=JSON.stringify(ov);$('#msgAjuste').textContent=r.msg||r.erro};
$('#aprovar').onclick=async()=>{const c=cenaEm(ultT);if(!c)return;
  if(!B.renderizado){$('#msgTrava').textContent='Este bloco ainda não foi renderizado: aprove depois do render (a trava compara o vídeo).';return}
  const r=await api('/mesa/api/aprovar',{id:B.id,cenas:[c.id]});$('#msgTrava').textContent=r.msg||r.erro;
  if(r.ok){B.travadas.push(c.id);desenhaTL();mostra(ultT)}};
$('#liberar').onclick=async()=>{const r=await api('/mesa/api/liberar',{id:B.id});$('#msgTrava').textContent=r.msg||r.erro};
$('#marcar').onclick=()=>{const c=cenaEm(ultT);const f=$('#fb');f.value+=(f.value&&!f.value.endsWith('\n')?'\n':'')+`- [${c?c.id:''} @ ${fmt(ultT)}] `;f.focus()};
function textoFb(){const mud=JSON.stringify(ov)!==ovSalvo?'\n(ajustes no quadro ainda não salvos)':'';
  return `Bloco ${B.bloco} (${B.video})\nCenas aprovadas: ${B.travadas.join(', ')||'nenhuma'}\n\n${$('#fb').value.trim()}${mud}\n\nMarcas no quadro:\n${(B.marcas||[]).map(m=>`- ${m.n}. [${m.cena} @ ${fmt(m.t)}] ${m.alvo?m.alvo.tipo+' '+m.alvo.nome:'ponto ('+m.x+', '+m.y+')'}: ${m.texto}`).join('\n')||'nenhuma'}\n\nAjustes no quadro:\n${resumoAjustes()}`}
$('#salvarFb').onclick=async()=>{const r=await api('/mesa/api/feedback',{id:B.id,texto:textoFb()});$('#msgFb').textContent=r.msg||r.erro};
$('#copiar').onclick=async()=>{try{await navigator.clipboard.writeText(textoFb());$('#msgFb').textContent='copiado'}catch(e){$('#fb').select();$('#msgFb').textContent='selecionado: copie com o menu do aparelho'}};
// ---- Comentário preso ao ponto do quadro ----
let marcando=false,arrasto=null,pend=null;
const M=$('#marca');
function rel(e){const r=M.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]}
$('#marcarQ').onclick=()=>{if(!B)return;if(tocando)pausa();if(editando)$('#mexer').click();marcando=!marcando;M.classList.toggle('on',marcando);$('#marcarQ').textContent=marcando?'Cancelar marcação':'◎ Marcar no quadro';if(!marcando)desenhaMarcas()};
M.onpointerdown=e=>{if(!marcando)return;e.preventDefault();M.setPointerCapture(e.pointerId);arrasto=rel(e);M.querySelectorAll('.m.nova').forEach(x=>x.remove())};
M.onpointermove=e=>{if(!arrasto)return;const [x,y]=rel(e);circ(arrasto,[x,y])};
M.onpointerup=async e=>{if(!arrasto)return;const a=arrasto,b2=rel(e);arrasto=null;
  let x=Math.min(a[0],b2[0]),y=Math.min(a[1],b2[1]),w=Math.abs(b2[0]-a[0]),h=Math.abs(b2[1]-a[1]);
  if(w<0.02&&h<0.02){w=0.06;h=0.06*16/9;x=a[0]-w/2;y=a[1]-h/2}
  pend={x:+x.toFixed(4),y:+y.toFixed(4),w:+w.toFixed(4),h:+h.toFixed(4),t:ultT,cena:(cenaEm(ultT)||{}).id};
  if(render)await vai(ultT);
  pend.alvo=alvo(pend);circ([x,y],[x+w,y+h]);
  $('#alvoTxt').textContent=`${pend.cena} @ ${fmt(pend.t)} · ${pend.alvo?rotulo(pend.alvo):'ponto do desenho (sem elemento com nome ali)'}`;
  $('#nota').classList.add('on');$('#notaTxt').focus()};
function circ(a,b2){let e=M.querySelector('.m.nova');if(!e){e=document.createElement('div');e.className='m nova';M.appendChild(e)}
  const x=Math.min(a[0],b2[0]),y=Math.min(a[1],b2[1]);Object.assign(e.style,{left:x*100+'%',top:y*100+'%',width:Math.max(Math.abs(b2[0]-a[0]),.01)*100+'%',height:Math.max(Math.abs(b2[1]-a[1]),.01)*100+'%'})}
function alvo(m){const w=win();const els=(w&&w.__MESA_ELEMENTS)||[];const cx=m.x+m.w/2,cy=m.y+m.h/2;
  const dentro=els.filter(e=>cx>=e.x&&cx<=e.x+e.w&&cy>=e.y&&cy<=e.y+e.h);
  dentro.sort((a,b)=>(a.tipo==='texto'?0:1)-(b.tipo==='texto'?0:1)||a.w*a.h-b.w*b.h);
  const e=dentro[0];return e?{tipo:e.tipo,nome:e.nome,x:+e.x.toFixed(4),y:+e.y.toFixed(4),w:+e.w.toFixed(4),h:+e.h.toFixed(4)}:null}
function quadro(m){try{const src=render?rv:win().document.querySelector('canvas');const c=document.createElement('canvas');c.width=640;c.height=360;
  const g=c.getContext('2d');g.drawImage(src,0,0,640,360);g.strokeStyle='#C8563C';g.lineWidth=4;g.beginPath();
  g.ellipse((m.x+m.w/2)*640,(m.y+m.h/2)*360,Math.max(m.w*320,10),Math.max(m.h*180,10),0,0,Math.PI*2);g.stroke();return c.toDataURL('image/jpeg',.8)}catch(e){return ''}}
$('#notaX').onclick=()=>{pend=null;$('#nota').classList.remove('on');$('#notaTxt').value='';$('#marcarQ').click()};
$('#notaOk').onclick=async()=>{if(!pend)return;const txt=$('#notaTxt').value.trim();if(!txt){$('#notaTxt').focus();return}
  const r=await api('/mesa/api/marca',{id:B.id,...pend,texto:txt,img:quadro(pend)});
  if(r.ok){B.marcas=r.marcas;pend=null;$('#notaTxt').value='';$('#nota').classList.remove('on');$('#msgFb').textContent=r.msg;if(marcando)$('#marcarQ').click();listaMarcas()}else $('#msgFb').textContent=r.erro};
function desenhaMarcas(){if(marcando)return;M.innerHTML='';for(const m of (B&&B.marcas)||[]){if(Math.abs(m.t-ultT)>1.5)continue;
  const e=document.createElement('div');e.className='m';Object.assign(e.style,{left:m.x*100+'%',top:m.y*100+'%',width:m.w*100+'%',height:m.h*100+'%'});
  e.innerHTML=`<b>${m.n}</b>`;e.title=m.texto;M.appendChild(e)}}
function listaMarcas(){const ms=(B&&B.marcas)||[];$('#nMarcas').textContent=ms.length?`(${ms.length})`:'';
  $('#marcas').innerHTML=ms.length?ms.map(m=>`<div class="mk">${m.quadro?`<img src="/mesa/cena/${B.id}/${m.quadro}" data-t="${m.t}">`:'<span></span>'}
   <div><b>${m.n}. ${m.cena||''} @ ${fmt(m.t)}</b> · ${m.alvo?esc(rotulo(m.alvo)):'ponto do desenho'}<br>${m.texto.replace(/</g,'&lt;')}</div>
   <button data-n="${m.n}">apagar</button></div>`).join(''):'<p class="msg">Nenhuma marca ainda.</p>';
  $('#marcas').querySelectorAll('img').forEach(i=>i.onclick=()=>{const t=+i.dataset.t;audio.currentTime=t;if(render){rv.currentTime=t;ultT=t;mostra(t)}else vai(t)});
  $('#marcas').querySelectorAll('button').forEach(x=>x.onclick=async()=>{const r=await api('/mesa/api/marca',{id:B.id,apagar:+x.dataset.n});if(r.ok){B.marcas=r.marcas;listaMarcas();desenhaMarcas()}});
  desenhaMarcas()}
carregaLista();
</script></body></html>
"""


def gerar() -> Path:
    PAGINA.write_text(PAGE)
    return PAGINA


if __name__ == "__main__":
    gerar()
    for k in blocos():
        print(k)
    print(f"página: {PAGINA.relative_to(REPO)}")
