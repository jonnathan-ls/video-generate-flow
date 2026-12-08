#!/usr/bin/env python3
"""Página única de Pós-Produção (`media/catalogo/pos-producao.html`).

Consolida tudo o que resta após o fechamento/limpeza (`final/` + metadados + gates + checkpoints):
- Player do filme final (`final/filme.mp4`) e legenda `.srt`
- Trio de thumbnails do Teste A/B (`final/thumbs/{A,B,C}.jpg`) com lightbox
- Links diretos do YouTube e Studio, agendamento e aprovação
- Descrição completa, capítulos, tags e gates finais
- Checkpoints pós-publicação (24h, 72h, 7d, 28d)

Uso: python3 pipeline/catalogo/pos_producao.py [pasta-do-video]
"""
from __future__ import annotations

import html
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from _nav import CAT, LIGHTBOX_CSS, LIGHTBOX_HTML_JS, NAV_CSS, garantir_symlink, render_nav  # noqa: E402
from link import link  # noqa: E402

REPO = Path(__file__).resolve().parents[2]
OUT = CAT / "pos-producao.html"


def ler(p: Path) -> str:
    try:
        return p.read_text(encoding="utf-8")
    except OSError:
        return ""


def main() -> int:
    v = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else REPO / "channels/pt-br-historia/videos/2026-11-24-cemiterio-salvador"
    meta = json.loads(ler(v / "metadata.json") or "{}")
    desc = ler(v / "descricao.txt")
    est = ler(REPO / "ESTADO.md")
    gates_log = ler(v / "logs/v7-filme-gates.log")

    # Pasta final em media/
    vid_rel = Path(meta.get("video", "media/pt-br-historia/cemiterio/final/filme.mp4"))
    final_dir = (REPO / vid_rel).parent
    slug_link = "cemiterio-final"
    garantir_symlink(CAT / slug_link, final_dir)

    titulo = meta.get("titulo", v.name)
    vid_id = meta.get("video_id", "—")
    yt_url = meta.get("url", f"https://youtu.be/{vid_id}" if vid_id != "—" else "")
    studio_url = meta.get("studio_url", f"https://studio.youtube.com/video/{vid_id}/edit" if vid_id != "—" else "")
    vis = meta.get("visibilidade", "—")
    playlist = meta.get("playlist", "—")
    estilo = meta.get("estilo", "lowpoly")
    sint = "Sim" if meta.get("conteudo_sintetico") else "Não"

    # Tamanho do filme final
    filme_p = final_dir / "filme.mp4"
    tam_gb = f"{filme_p.stat().st_size / 1e9:.2f} GB" if filme_p.exists() else "—"

    # Thumbnails em final/thumbs/
    t_mapa = meta.get("thumbnails_teste_mapa", {})
    thumbs_html = []
    for letra in ("A", "B", "C"):
        tp = final_dir / "thumbs" / f"{letra}.jpg"
        if not tp.exists():
            continue
        src = f"{slug_link}/thumbs/{letra}.jpg"
        rot = t_mapa.get(letra, f"Variante {letra}")
        thumbs_html.append(
            f'<div class="tcard">'
            f'<a class="timg" href="{src}" data-lb="{src}" data-cap="{letra}: {html.escape(rot)}">'
            f'<img src="{src}" alt="Thumb {letra}">'
            f'<span class="tbadge">{letra}</span></a>'
            f'<div class="tcap"><b>Variante {letra}</b><span>{html.escape(rot)}</span></div>'
            f'</div>'
        )

    # Capítulos extraídos da descrição
    caps = re.findall(r"^(\d{2}:\d{2})\s+(.+)$", desc, re.M)
    caps_html = "".join(
        f'<li><span>{html.escape(t)}</span><b>{html.escape(n)}</b></li>' for t, n in caps
    )

    # Tags
    tags_html = "".join(f'<span class="tag">{html.escape(tg)}</span>' for tg in meta.get("tags", []))

    # Resumo de gates (lido do log real; sem PASS/valores hardcoded)
    lufs = re.search(r"(-[\d.,]+)\s*LUFS", gates_log)
    dbtp = re.search(r"(-[\d.,]+)\s*dBTP", gates_log)
    rc_st = "PASS" if ("render_check" in gates_log and "FAIL" not in gates_log) else ("FAIL" if "FAIL" in gates_log else "SEM LOG")
    fx_st = "PASS" if "fx_check: PASS" in gates_log else ("FAIL" if "fx_check: FAIL" in gates_log else "SEM LOG")
    rc_det = f"{lufs[1]} LUFS · {dbtp[1]} dBTP" if (lufs and dbtp) else "sem medição no log"
    gate_cards = [
        ("render_check", rc_st, rc_det),
        ("fx_check", fx_st, "lido de logs/v7-filme-gates.log" if gates_log else "sem log encontrado"),
    ]
    gates_html = "".join(
        f'<div class="gitem"><span class="{"ok" if st == "PASS" else ""}">● {html.escape(st)}</span><b>{html.escape(nm)}</b><small>{html.escape(det)}</small></div>'
        for nm, st, det in gate_cards
    )

    # Checkpoints
    cps = [
        ("24 horas", "30/11/2026 10:00", "CTR inicial, retenção 30 s, primeiras impressões e comentários"),
        ("72 horas", "02/12/2026 10:00", "Estabilização do Teste A/B e curva de retenção por bloco"),
        ("7 dias", "06/12/2026 10:00", "Comparar CTR/APV com benchmarks e registrar aprendizados"),
        ("28 dias", "27/12/2026 10:00", "Post-mortem completo + vencedor definitivo do experimento E3"),
    ]
    cps_html = "".join(
        f'<div class="cp"><b>{html.escape(p)}</b><span>{html.escape(dt)}</span><small>{html.escape(o)}</small></div>'
        for p, dt, o in cps
    )

    nav_html = render_nav("pos-producao.html", v, est)

    page = f"""<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Pós-Produção — {html.escape(titulo)}</title>
<style>
:root{{--bg:#11100f;--card:#191714;--card2:#211e1a;--bd:#342f26;--fg:#efe9de;--mut:#a69e8f;--gold:#e8b54a;--ok:#5fbf7a;--lk:#7ec4ff}}
*{{box-sizing:border-box}}
body{{margin:0;background:var(--bg);color:var(--fg);font:15px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;padding-bottom:64px}}
{NAV_CSS}
{LIGHTBOX_CSS}
.wrap{{max-width:1180px;margin:0 auto;padding:0 16px}}
.hero{{background:linear-gradient(135deg,#1d1a13,#14171c);border:1px solid #443924;border-radius:14px;padding:18px 22px;margin-bottom:18px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px}}
.hero h1{{margin:0 0 6px;font-size:22px;color:#fff}}
.hero p{{margin:0;color:#cfc8bc;font-size:13.5px}}
.btns{{display:flex;flex-wrap:wrap;gap:8px}}
.btn{{display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:9px;font-size:13px;font-weight:700;text-decoration:none;border:1px solid var(--bd);background:var(--card2);color:var(--fg)}}
.btn.pri{{background:var(--gold);color:#111;border-color:var(--gold)}}
.btn:hover{{filter:brightness(1.08)}}
.kpis{{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin-bottom:18px}}
.kpi{{background:var(--card);border:1px solid var(--bd);border-radius:11px;padding:11px 14px}}
.kpi b{{display:block;font-size:15.5px;color:#fff;margin-bottom:2px}}
.kpi span{{font-size:12px;color:var(--mut)}}
.sec{{background:var(--card);border:1px solid var(--bd);border-radius:13px;padding:16px 18px;margin-bottom:18px}}
.sec h2{{margin:0 0 12px;font-size:15px;color:var(--gold);text-transform:uppercase;letter-spacing:.05em}}
.player-grid{{display:grid;grid-template-columns:1.5fr 1fr;gap:16px;align-items:start}}
@media(max-width:860px){{.player-grid{{grid-template-columns:1fr}}}}
video{{width:100%;border-radius:10px;background:#000;border:1px solid #2b2720}}
.caps{{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}}
.caps li{{display:flex;gap:10px;align-items:baseline;background:var(--card2);border:1px solid var(--bd);border-radius:8px;padding:8px 10px;font-size:13.5px}}
.caps span{{color:var(--gold);font-weight:700;font-variant-numeric:tabular-nums}}
.files-row{{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}}
.tgrid{{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}}
@media(max-width:780px){{.tgrid{{grid-template-columns:1fr}}}}
.tcard{{background:var(--card2);border:1px solid var(--bd);border-radius:10px;overflow:hidden}}
.timg{{position:relative;display:block;aspect-ratio:16/9;background:#000;cursor:zoom-in}}
.timg img{{width:100%;height:100%;object-fit:cover;display:block}}
.tbadge{{position:absolute;top:8px;left:8px;background:rgba(0,0,0,.85);color:var(--gold);font-weight:800;font-size:12px;padding:2px 8px;border-radius:6px;border:1px solid #594926}}
.tcap{{padding:9px 11px;font-size:12.5px}}
.tcap b{{display:block;color:#fff;margin-bottom:2px}}
.tcap span{{color:var(--mut)}}
.ggrid{{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px}}
.gitem{{background:var(--card2);border:1px solid var(--bd);border-radius:10px;padding:11px 12px;display:flex;flex-direction:column;gap:3px}}
.gitem .ok{{color:var(--ok);font-size:11.5px;font-weight:800}}
.gitem b{{font-size:14px;color:#fff}}
.gitem small{{font-size:12px;color:var(--mut);line-height:1.35}}
.cpgrid{{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}}
.cp{{background:var(--card2);border:1px solid var(--bd);border-radius:10px;padding:11px 12px;display:flex;flex-direction:column;gap:3px}}
.cp b{{color:var(--gold);font-size:14px}}
.cp span{{font-size:12.5px;color:#fff;font-weight:600}}
.cp small{{font-size:12px;color:var(--mut)}}
.desc-pre{{white-space:pre-wrap;font:13.5px/1.55 system-ui,sans-serif;background:#12110f;border:1px solid var(--bd);border-radius:9px;padding:14px;color:#dedede;margin:0}}
.tags{{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}}
.tag{{background:#22201b;border:1px solid var(--bd);border-radius:999px;padding:3px 10px;font-size:12px;color:#ccc}}
</style>
</head>
<body>
{nav_html}
<div class="wrap">
  <section class="hero">
    <div>
      <h1>{html.escape(titulo)}</h1>
      <p>Painel único de Pós-Produção · Entrega preservada em <code>final/</code> após limpeza de 53,07 GB.</p>
    </div>
    <div class="btns">
      {f'<a class="btn pri" href="{html.escape(yt_url)}" target="_blank" rel="noopener">▶ Abrir no YouTube</a>' if yt_url else ''}
      {f'<a class="btn" href="{html.escape(studio_url)}" target="_blank" rel="noopener">⚙ Editar no Studio</a>' if studio_url else ''}
    </div>
  </section>

  <div class="kpis">
    <div class="kpi"><b>{html.escape(vis)}</b><span>Status no YouTube</span></div>
    <div class="kpi"><b>{html.escape(vid_id)}</b><span>Video ID</span></div>
    <div class="kpi"><b>{html.escape(playlist)}</b><span>Playlist</span></div>
    <div class="kpi"><b>{html.escape(estilo)} · {tam_gb}</b><span>Estilo e tamanho final</span></div>
    <div class="kpi"><b>Conteúdo sintético: {sint}</b><span>Marcação no Studio</span></div>
  </div>

  <section class="sec">
    <h2>1. Filme Final (10:41) & Capítulos</h2>
    <div class="player-grid">
      <div>
        <video controls preload="metadata" src="{slug_link}/filme.mp4"></video>
        <div class="files-row">
          <a class="btn" href="{slug_link}/filme.mp4" download>⬇ Baixar filme.mp4</a>
          <a class="btn" href="{slug_link}/legenda.pt-BR.srt" download>⬇ Baixar legenda.pt-BR.srt</a>
        </div>
      </div>
      <div>
        <ul class="caps">{caps_html}</ul>
      </div>
    </div>
  </section>

  <section class="sec">
    <h2>2. Trio de Thumbnails — Teste A/B (Somente miniatura)</h2>
    <div class="tgrid">{"".join(thumbs_html)}</div>
  </section>

  <section class="sec">
    <h2>3. Gates Finais & Limpeza</h2>
    <div class="ggrid">{gates_html}</div>
  </section>

  <section class="sec">
    <h2>4. Checkpoints Pós-Publicação (Analytics)</h2>
    <div class="cpgrid">{cps_html}</div>
  </section>

  <section class="sec">
    <h2>5. Descrição Publicada & Tags</h2>
    <pre class="desc-pre">{html.escape(desc)}</pre>
    <div class="tags">{tags_html}</div>
  </section>
</div>
{LIGHTBOX_HTML_JS}
</body>
</html>
"""
    OUT.write_text(page, encoding="utf-8")
    try:
        url = link("pos-producao.html")
    except OSError:
        url = "http://127.0.0.1:8780/pos-producao.html"
    print(f"OK → {OUT.relative_to(REPO)}\n{url}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
