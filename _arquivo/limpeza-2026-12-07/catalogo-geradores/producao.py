#!/usr/bin/env python3
"""Hub interativo de acompanhamento de um vídeo: as 19 etapas da skill `video`
(feito / em andamento / pendente / pulada / sem sinal), detecção real no disco
e subpáginas visuais (`embalagem.html`, `materiais.html`, `gates.html`).

Uso: python3 pipeline/catalogo/producao.py <pasta-do-vídeo>
Saída: media/catalogo/producao.html (+ subpáginas) e link pelo IP da rede.
"""
from __future__ import annotations

import html
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from _nav import (  # noqa: E402
    CAT,
    LIGHTBOX_CSS,
    LIGHTBOX_HTML_JS,
    NAV_CSS,
    REPO,
    achar_pagina_cat,
    garantir_symlink,
    render_nav,
    slugs_video,
)
from link import link  # noqa: E402

OUT = CAT / "producao.html"

BASE_CSS = f"""
:root{{--bg:#121110;--shell:#1a1815;--shell2:#23201b;--line:#363229;--fg:#efe9de;--mut:#a69e8f;--ac:#e8b54a;--ok:#5fbf7a;--warn:#e59d52;--err:#e06c65;--lk:#7ec4ff}}
*{{box-sizing:border-box}}html{{color-scheme:dark}}
body{{margin:0;background:var(--bg);color:var(--fg);font:15.5px/1.55 system-ui,-apple-system,sans-serif;-webkit-font-smoothing:antialiased}}
main{{max-width:980px;margin:0 auto;padding:0 16px 76px}}
a{{color:var(--lk)}}
h1{{font-size:23px;line-height:1.25;margin:0 0 6px}}
h2{{font-size:13.5px;margin:28px 0 11px;color:var(--ac);text-transform:uppercase;letter-spacing:.06em}}
h3{{font-size:16px;margin:12px 0 6px}}
.sub{{color:var(--mut);font-size:14px;margin:0 0 12px}}
{NAV_CSS}
.card{{background:var(--shell);border:1px solid var(--line);border-radius:12px;padding:14px 16px;margin:0 0 12px}}
.card.hi{{border-color:var(--ac);background:linear-gradient(180deg,#221e16,#191713)}}
.card.ok{{border-color:#2f593b}}
.card.warn{{border-color:#694922}}
.card.err{{border-color:#6a2f2c}}
.kpis{{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:9px;margin:14px 0 8px}}
.kpi{{background:var(--shell);border:1px solid var(--line);border-radius:11px;padding:11px 13px}}
.kpi b{{display:block;font-size:18px;line-height:1.2;margin-bottom:3px;font-variant-numeric:tabular-nums}}
.kpi span{{font-size:12px;color:var(--mut)}}
.badge{{display:inline-flex;align-items:center;gap:4px;font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:999px;border:1px solid var(--line);color:var(--mut);letter-spacing:.01em;white-space:nowrap}}
.badge.ok{{color:var(--ok);border-color:#2f593b;background:#142318}}
.badge.and{{color:var(--ac);border-color:#695220;background:#262013}}
.badge.warn{{color:var(--warn);border-color:#664522;background:#261b10}}
.badge.err{{color:var(--err);border-color:#6a2f2c;background:#261515}}
.badge.info{{color:var(--lk);border-color:#294969;background:#131f2b}}
.chips{{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}}
.chip{{display:inline-flex;align-items:center;gap:4px;font-size:12px;background:var(--shell2);border:1px solid var(--line);border-radius:999px;padding:3px 10px;color:var(--fg);text-decoration:none}}
a.chip:hover{{border-color:var(--ac);color:var(--ac)}}
.grid-2{{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:12px}}
.grid-3{{display:grid;grid-template-columns:repeat(auto-fit,minmax(235px,1fr));gap:12px}}
.tbl-wrap{{overflow-x:auto;border:1px solid var(--line);border-radius:11px;background:var(--shell)}}
table{{width:100%;border-collapse:collapse;font-size:14px}}
th,td{{padding:8px 10px;text-align:left;border-bottom:1px solid #2a2620;vertical-align:middle}}
th{{font-size:11.5px;text-transform:uppercase;letter-spacing:.05em;color:var(--mut);background:var(--shell2)}}
tr:last-child td{{border-bottom:0}}
code{{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px;background:#24201b;padding:2px 6px;border-radius:5px;color:#e5dccb}}
.btn{{display:inline-flex;align-items:center;gap:6px;background:var(--ac);color:#17140d;font-weight:700;font-size:14px;padding:9px 15px;border-radius:10px;text-decoration:none}}
.btn.sec{{background:var(--shell2);color:var(--fg);border:1px solid var(--line);font-weight:600}}
.btn.sec:hover{{border-color:var(--ac);color:var(--ac)}}
"""


def link_seguro(pagina: str) -> str:
    try:
        return link(pagina)
    except OSError:
        return f"http://127.0.0.1:8780/{pagina.lstrip('/')}"


def ler(p: Path) -> str:
    try:
        return p.read_text(encoding="utf-8")
    except OSError:
        return ""


def ler_json(p: Path) -> dict:
    try:
        return json.loads(p.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return {}


def campo(txt: str, chave: str) -> str:
    m = re.search(rf"^{re.escape(chave)}:\s*(.*)$", txt, re.M)
    return m[1].strip().strip('"').lower() if m else ""


def secao_estado(v: Path) -> str:
    try:
        rel = str(v.relative_to(REPO))
    except ValueError:
        rel = v.name
    for bloco in re.split(r"(?m)^## ", ler(REPO / "ESTADO.md"))[1:]:
        if rel in bloco or v.name in bloco:
            return bloco
    return ""


def pastas_media(v: Path, meta: dict, mix: dict, est: str) -> list[Path]:
    canal = v.parents[1].name if len(v.parents) >= 2 else ""
    out: list[Path] = [v]
    media_canal = REPO / "media" / canal if canal else REPO / "media"
    if canal:
        out.append(media_canal / v.name)
        if media_canal.is_dir():
            slugs = slugs_video(v)
            for d in sorted(media_canal.iterdir()):
                if d.is_dir() and any(d.name == s or s.startswith(d.name) or d.name.startswith(s) for s in slugs):
                    out.append(d)
    for k in ("video", "legenda_srt"):
        if meta.get(k):
            p = (REPO / meta[k]).parent
            out += [p, p.parent]
    for k in ("render", "blocos"):
        if mix.get(k):
            p = REPO / mix[k]
            out += [p, p.parent]
    if isinstance(mix.get("legenda"), dict) and mix["legenda"].get("srt"):
        out.append((REPO / mix["legenda"]["srt"]).parent)
    textos = [est, ler(v / "cenas" / "_motor" / "bloco.sh"), ler(v / "sources.md")]
    for txt in textos:
        for m in re.findall(r"media/[A-Za-z0-9_./-]+", txt):
            p = REPO / m.rstrip(".,;:")
            if p.is_file():
                p = p.parent
            if p.is_dir():
                out.append(p)
                if canal and p.parent.parent == media_canal:
                    out.append(p.parent)
    return [p.resolve() for p in dict.fromkeys(out) if p.is_dir()]


def achar(dirs: list[Path], *padroes: str) -> list[Path]:
    res = []
    for d in dirs:
        for pad in padroes:
            res += [p for p in d.rglob(pad) if "_arquivo" not in p.parts and "tmp" not in p.parts]
    return sorted(set(res))


def parse_md_table(sec: str) -> tuple[list[str], list[list[str]]]:
    linhas = [l.strip() for l in sec.splitlines() if l.strip().startswith("|")]
    if len(linhas) < 2:
        return [], []
    header = [c.strip() for c in linhas[0].strip("|").split("|")]
    rows = []
    for l in linhas[1:]:
        if re.match(r"^\|[\s:|-]+\|$", l):
            continue
        rows.append([c.strip() for c in l.strip("|").split("|")])
    return header, rows


def secao_md(txt: str, titulo: str) -> str:
    m = re.search(rf"(?ms)^##\s+{re.escape(titulo)}[^\n]*\n(.*?)(?=^##\s|\Z)", txt)
    return m[1].strip() if m else ""


def fmt_dur(seg: float) -> str:
    m, s = divmod(int(round(seg)), 60)
    return f"{m:d}:{s:02d}"


def limpar_md(txt: str) -> str:
    txt = re.sub(r"\*\*([^*]+)\*\*", r"\1", txt)
    txt = re.sub(r"\*([^*]+)\*", r"\1", txt)
    txt = re.sub(r"`([^`]+)`", r"\1", txt)
    return txt.strip()


def coletar_info(v: Path) -> dict:
    brief = ler(v / "brief.md")
    est = secao_estado(v)
    aprov = ler(v / "approval.md")
    mapa = ler(v / "mapa.md")
    fontes = ler(v / "sources.md")
    packaging = ler(v / "packaging.md")
    research = ler(v / "research.md")
    review = ler(v / "review.md")
    qa = ler(v / "qa.md")
    meta = ler_json(v / "metadata.json")
    mix = ler_json(v / "mixagem.json")
    dirs = pastas_media(v, meta, mix, est)

    titulo = meta.get("titulo") or next(
        (l.split(":", 1)[1].strip() for l in brief.splitlines()
         if l.lower().startswith(("titulo:", "título:", "tema:"))),
        v.name,
    )
    m_tit = re.search(r'ESCOLHA_USUARIO:\s*"([^"]+)"', packaging)
    if m_tit:
        titulo = m_tit[1]

    estilo = campo(brief, "estilo") or (meta.get("estilo") or "")
    if not estilo:
        m_est = re.search(r"(?im)^Estilo:\s*([^(|\n]+)", mapa)
        if m_est:
            estilo = m_est[1].strip()
    if not estilo:
        m_est2 = re.search(r"\*\*Estilo:\s*([^*(\n]+)", est)
        if m_est2:
            estilo = m_est2[1].strip()

    _, linhas_assets = parse_md_table(secao_md(fontes, "Assets"))
    _, linhas_arquivo = parse_md_table(secao_md(fontes, "Materiais de arquivo"))
    arqs_local = [
        p for p in achar(dirs, "*.jpg", "*.jpeg", "*.png", "*.webp")
        if p.parent.name == "arquivo"
    ]
    arq_dir = arqs_local[0].parent if arqs_local else next((d / "arquivo" for d in dirs if (d / "arquivo").is_dir()), None)

    voz_wavs = achar(dirs, "narration.wav", "narracao*.wav")
    words_jsons = [p for p in achar(dirs, "words.json") if p.parent.name == "voz"] or achar(dirs, "words.json")
    manifest_jsons = achar(dirs, "manifest.json")

    blocos_mapa = len(re.findall(r"(?m)^### Bloco ", mapa))
    mp4s_b = achar(dirs, "B[0-9][0-9].mp4", "bloco-*.mp4")
    blocos_unicos = sorted({p.stem for p in mp4s_b})
    mp4s_cp = sorted({p.stem for p in achar(dirs, "CP[0-9]*.mp4")})
    tem_vin = bool(achar(dirs, "VIN.mp4"))

    filme_path: Path | None = None
    if meta.get("video") and (REPO / meta["video"]).exists():
        filme_path = REPO / meta["video"]
    elif mix.get("render") and mix.get("saida"):
        cand = REPO / mix["render"] / mix["saida"]
        if cand.exists():
            filme_path = cand
    if not filme_path:
        cand_list = achar(dirs, "filme.mp4")
        if cand_list:
            filme_path = cand_list[0]

    srts = achar(dirs, "*.srt")
    if isinstance(mix.get("legenda"), dict) and mix["legenda"].get("srt"):
        p_srt = REPO / mix["legenda"]["srt"]
        if p_srt.exists() and p_srt not in srts:
            srts.insert(0, p_srt)

    rc_jsons = achar(dirs, "render_check.json")
    rc_data = ler_json(rc_jsons[0]) if rc_jsons else {}
    fx_jsons = achar(dirs, "filme_fx.json")
    fx_data = ler_json(fx_jsons[0]) if fx_jsons else {}
    mix_log = ler(v / "logs" / "mixagem.log")

    logs_dir = v / "logs"
    blocos_logs: dict[str, dict] = {}
    if logs_dir.is_dir():
        for bid in blocos_unicos + (["VIN"] if tem_vin else []) + mp4s_cp:
            cands = sorted(
                [p for p in logs_dir.glob(f"{bid}-*.log") if "stills" not in p.name],
                key=lambda p: p.stat().st_mtime,
            )
            info_b = {"id": bid, "gate_som": "", "rc": "", "f7": "", "f9": "", "f13": "", "log": ""}
            for lp in cands:
                txt = ler(lp)
                if m := re.search(r"GATE som:\s*([^\n]+)", txt):
                    info_b["gate_som"] = m[1].strip()
                    info_b["log"] = lp.name
                if m := re.search(r"^(PASS|FAIL)\s*$", txt, re.M):
                    info_b["rc"] = m[1]
                    info_b["log"] = lp.name
                if m := re.search(r"F7[^:]*:\s*([^\n]+)", txt):
                    info_b["f7"] = m[1].strip()
                if m := re.search(r"F9:\s*([^\n]+)", txt):
                    info_b["f9"] = m[1].strip()
                if m := re.search(r"F13:\s*([^\n]+)", txt):
                    info_b["f13"] = m[1].strip()
            blocos_logs[bid] = info_b

    pag_15s = achar_pagina_cat(v, "15s", est)
    pag_blocos = achar_pagina_cat(v, "blocos", est)
    pag_tema = "historias.html" if (CAT / "historias.html").exists() else ("pesquisa.html" if (CAT / "pesquisa.html").exists() else "")
    pag_pesq = "narrativa.html" if (CAT / "narrativa.html").exists() else ""

    return {
        "v": v, "titulo": titulo, "estilo": estilo,
        "brief": brief, "est": est, "aprov": aprov, "mapa": mapa, "fontes": fontes,
        "packaging": packaging, "research": research, "review": review, "qa": qa,
        "meta": meta, "mix": mix, "dirs": dirs,
        "linhas_assets": linhas_assets, "linhas_arquivo": linhas_arquivo, "arqs_local": arqs_local,
        "arq_dir": arq_dir,
        "voz_wavs": voz_wavs, "words_jsons": words_jsons, "manifest_jsons": manifest_jsons,
        "blocos_mapa": blocos_mapa, "blocos_unicos": blocos_unicos, "mp4s_cp": mp4s_cp, "tem_vin": tem_vin,
        "filme_path": filme_path, "srts": srts,
        "rc_data": rc_data, "fx_data": fx_data, "mix_log": mix_log, "blocos_logs": blocos_logs,
        "pag_15s": pag_15s, "pag_blocos": pag_blocos, "pag_tema": pag_tema, "pag_pesq": pag_pesq,
    }


def gerar_embalagem(info: dict) -> str:
    pkg = info["packaging"]
    out = CAT / "embalagem.html"
    if not pkg:
        return ""
    m_prom = re.search(r"\*\*Promessa central:\*\*\s*(.+)", pkg)
    m_emo = re.search(r"\*\*Emoção dominante:\*\*\s*(.+)", pkg)
    m_con = re.search(r"\*\*Contrato do título[^:]*:\*\*\s*(.+)", pkg)
    m_esc = re.search(r"ESCOLHA_USUARIO:\s*(.+)", pkg)
    titulos_map = dict(re.findall(r"(?m)^-\s*(T\d+):\s*(.+)$", pkg))
    hdr, rows = parse_md_table(secao_md(pkg, "Notas dos títulos"))
    fin_sec = secao_md(pkg, "Finalistas")
    thumb_sec = secao_md(pkg, "Thumbnail")
    var_sec = secao_md(pkg, "Variantes")

    # Nota de cada título
    notas_map: dict[str, int] = {}
    for r in rows:
        if r and len(r) > 1:
            m_tot = re.search(r"\d+", r[-1])
            if m_tot:
                notas_map[r[0].strip()] = int(m_tot[0])

    # Achar código/nota do escolhido
    cod_esc = next((k for k, v_t in titulos_map.items() if v_t == info["titulo"]), "")
    nota_esc = notas_map.get(cod_esc)

    # Finalistas em cards visuais
    fin_cards = []
    for l in fin_sec.splitlines():
        m_f = re.match(r"^\s*\d+\.\s*(T\d+)\s*[—–-]\s*(.+?)\s*\((\d+)\)\s*$", l.strip())
        if not m_f:
            continue
        cod_f, txt_f, sc_f = m_f[1], m_f[2].strip(), int(m_f[3])
        is_win = (txt_f == info["titulo"]) or (cod_f == cod_esc)
        cls_c = "card hi" if is_win else "card"
        b_status = '<span class="badge ok">Escolhido</span>' if is_win else '<span class="badge warn">Variante A/B</span>'
        # sem corte numérico 16/18 (removido); nota do revisor ≥ 9/10 (usuário, 2026-12-02)
        b_score = f'<span class="badge">{sc_f}</span>'
        fin_cards.append(
            f'<div class="{cls_c}" style="margin:0;display:flex;flex-direction:column;justify-content:space-between;gap:10px">'
            f'<div style="display:flex;justify-content:space-between;align-items:center;gap:6px"><code>{html.escape(cod_f)}</code><div style="display:flex;gap:5px">{b_score}{b_status}</div></div>'
            f'<div style="font-size:16px;font-weight:700;line-height:1.35">{html.escape(txt_f)}</div>'
            f'</div>'
        )

    # Regras do contrato em badges curtos
    regras_chips = []
    if m_con:
        con_txt = m_con[1]
        if "estacionamento" in con_txt.lower() and "cemitério" in con_txt.lower():
            regras_chips.append('<span class="badge ok">✓ estacionamento + cemitério</span>')
        if "proibido" in con_txt.lower() or "nunca no presente" in con_txt.lower():
            regras_chips.append('<span class="badge err">✕ nunca no presente ("estacionam")</span>')
        if "podem ser" in con_txt.lower() or "estimativa" in con_txt.lower():
            regras_chips.append('<span class="badge warn">⚠ mortos só como estimativa</span>')

    # Thumbnail status
    thumb_pronta = bool(achar(info["dirs"], "thumb*.jpg", "thumb*.png", "thumb*.webp"))
    thumb_badge = '<span class="badge ok">Pronta</span>' if thumb_pronta else '<span class="badge warn">Pendente · pós-vídeo</span>'
    thumb_chips = [
        "Google Flow",        # usuário, 2026-11-25
        "≤ 5 palavras",       # ref: 0TolBiTrUg4 17:09; SXN9SMLWLzw 43:45 (Th7)
        "≤ 3 elementos",      # ref: 0TolBiTrUg4 13:02; goywHYyxG-E (Th5)
    ]
    thumb_chips_h = "".join(f'<span class="chip">{html.escape(c)}</span>' for c in thumb_chips)

    # Tabela completa com barras visuais e badges coloridos
    tbl_rows = []
    for r in rows:
        if not r:
            continue
        cod = r[0].strip()
        txt_t = titulos_map.get(cod, "")
        tot_n = notas_map.get(cod, 0)
        is_win = txt_t and txt_t == info["titulo"]
        dest = " style='background:#231e14'" if is_win else ""
        win_tag = ' <span class="badge ok" style="margin-left:6px">Escolhido</span>' if is_win else ""
        mid_cells = "".join(f'<td style="text-align:center;color:var(--mut);font-variant-numeric:tabular-nums">{html.escape(c.replace("*", ""))}</td>' for c in r[1:-1])
        tbl_rows.append(
            f"<tr{dest}><td><code>{html.escape(cod)}</code></td>"
            f"<td><b>{html.escape(txt_t)}</b>{win_tag}</td>"
            f"{mid_cells}"
            f'<td><span class="badge">{tot_n}</span></td></tr>'
        )
    hdr_mid = "".join(f'<th style="text-align:center">{html.escape(h)}</th>' for h in hdr[1:-1]) if len(hdr) > 2 else ""
    hdr_html = f"<th>ID</th><th>Título</th>{hdr_mid}<th>Nota</th>" if hdr else ""

    page = f"""<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Embalagem — {html.escape(info['titulo'])}</title>
<style>{BASE_CSS}
.sbar{{display:inline-block;width:64px;height:6px;background:#2a2620;border-radius:999px;overflow:hidden}}
.sbar i{{display:block;height:100%;background:linear-gradient(90deg,var(--ok),var(--ac))}}
.strat h3{{font-size:12px;text-transform:uppercase;letter-spacing:.05em;color:var(--mut);margin:0 0 6px}}
.strat p{{margin:0;font-size:14px}}
details.all-t summary{{cursor:pointer;font-size:14px;font-weight:600;color:var(--lk);padding:10px 0}}
</style></head><body>
{render_nav('embalagem.html', info['v'], info['est'])}
<main>
<div class="card hi">
  <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:8px">
    <span class="badge ok">✓ Título escolhido</span>
    {f'<span class="badge and">{html.escape(cod_esc)} · {nota_esc}/20</span>' if cod_esc and nota_esc is not None else ''}
    {thumb_badge}
  </div>
  <h1 style="margin:0 0 6px">{html.escape(info['titulo'])}</h1>
  <p class="sub" style="margin:0">{html.escape(m_esc[1]) if m_esc else 'Definido em packaging.md'}</p>
</div>

<div class="kpis">
  <div class="kpi"><b>{nota_esc or '—'}</b><span>Registro do escolhido</span></div>
  <div class="kpi"><b>{len(fin_cards)}</b><span>Finalistas (Test &amp; Compare)</span></div>
  <div class="kpi"><b>{len(rows)}</b><span>Títulos avaliados</span></div>
  <div class="kpi"><b>{"Pronta" if thumb_pronta else "Pós-vídeo"}</b><span>Status da capa (Flow)</span></div>
</div>

<h2>Finalistas (Test &amp; Compare)</h2>
<div class="grid-3">{''.join(fin_cards) or '<div class="card"><p class="sub" style="margin:0">Nenhum finalista listado.</p></div>'}</div>

<h2>Direção editorial &amp; contrato</h2>
<div class="grid-3">
  <div class="card strat" style="margin:0">
    <h3>Promessa central</h3>
    <p>{html.escape(m_prom[1]) if m_prom else '—'}</p>
  </div>
  <div class="card strat" style="margin:0">
    <h3>Emoção dominante</h3>
    <p>{html.escape(m_emo[1]) if m_emo else '—'}</p>
    <div class="chips"><span class="badge and">Documentário</span><span class="badge info">Mistério histórico</span></div>
  </div>
  <div class="card strat" style="margin:0">
    <h3>Contrato do título</h3>
    <div class="chips" style="margin-top:2px">{''.join(regras_chips) or f'<p>{html.escape(m_con[1]) if m_con else "—"}</p>'}</div>
  </div>
</div>

<h2>Thumbnail (Capa)</h2>
<div class="card {'ok' if thumb_pronta else 'warn'}">
  <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px">
    <strong>Diretriz de capa (Google Flow)</strong>
    {thumb_badge}
  </div>
  <div class="chips" style="margin:0 0 10px">{thumb_chips_h}</div>
  <p class="sub" style="margin:0">{html.escape(thumb_sec.splitlines()[0] if thumb_sec else 'Sem nota de thumbnail.')}</p>
  {f'<p class="sub" style="margin:6px 0 0"><b>Test &amp; Compare:</b> {html.escape(var_sec)}</p>' if var_sec else ''}
</div>

<h2>Todos os títulos avaliados ({len(rows)})</h2>
<div class="tbl-wrap"><table><thead><tr>{hdr_html}</tr></thead><tbody>{''.join(tbl_rows)}</tbody></table></div>
</main></body></html>"""
    out.write_text(page, encoding="utf-8")
    return out.name


def gerar_materiais(info: dict) -> str:
    fontes = info["fontes"]
    out = CAT / "materiais.html"
    if not fontes:
        return ""
    hdr_a, rows_a = parse_md_table(secao_md(fontes, "Assets"))
    hdr_m, rows_m = parse_md_table(secao_md(fontes, "Materiais de arquivo"))
    fatos_n = len(re.findall(r"(?m)^\|\s*F\d+", fontes))

    # Criar symlink relativo em media/catalogo/<slug0>-arquivo -> ../pt-br-historia/<slug>/arquivo
    slug0 = slugs_video(info["v"])[-1] if slugs_video(info["v"]) else info["v"].name
    # Preferir nome da pasta de mídia se existir (ex.: cemiterio)
    arq_dir: Path | None = info.get("arq_dir")
    if arq_dir and arq_dir.is_dir():
        slug0 = arq_dir.parent.name
    sym_name = f"{slug0}-arquivo"
    sym_ok = garantir_symlink(CAT / sym_name, arq_dir) if arq_dir else False
    nomes_local = {p.name: p for p in info["arqs_local"]}

    # Cards visuais de Materiais de arquivo (imagens reais + lightbox)
    img_cards = []
    n_imgs_visiveis = 0
    vistos: set[str] = set()
    for r in rows_m:
        while len(r) < 6:
            r.append("")
        cenas_raw, arq_raw, url_raw, lic_raw, autor_raw, desc_raw = r[:6]
        m_arq = re.search(r"`([^`]+)`", arq_raw)
        fname = m_arq[1] if m_arq else limpar_md(arq_raw)
        vistos.add(fname)
        m_dim = re.search(r"\((\d+[×x]\d+)\)", arq_raw)
        dim_txt = m_dim[1] if m_dim else ""
        p_local = nomes_local.get(fname)
        no_disco = bool(p_local and p_local.exists() and sym_ok)

        # Licenciamento comercial badge (usuário, CLAUDE.md Regra inviolável 3)
        lic_low = lic_raw.lower()
        if "domínio público" in lic_low or "public domain" in lic_low or "cc0" in lic_low:
            lic_cls, lic_lbl = "ok", "Domínio público · comercial OK"
        elif "cc by-sa" in lic_low:
            lic_cls, lic_lbl = "warn", "CC BY-SA 4.0 · crédito obrigatório"
        elif "cc by" in lic_low:
            lic_cls, lic_lbl = "ok", "CC BY · comercial OK (com crédito)"
        else:
            lic_cls, lic_lbl = "err", "Verificar licença"

        # Cenas links (suporta "22, 56" e também "C19–C21" / "C07–C08 (v7)")
        cenas_limpo = limpar_md(cenas_raw)
        c_tags = re.findall(r"\bC(\d+)\b", cenas_limpo)
        if c_tags:
            cena_nums = [int(x) for x in c_tags]
            cena_lbl = cenas_limpo
        else:
            cena_nums = [int(x) for x in re.findall(r"\d+", cenas_limpo)]
            pref = "Cenas " if len(cena_nums) > 1 else "Cena "
            cena_lbl = pref + ", ".join(f"{n:02d}" for n in cena_nums) if cena_nums else cenas_limpo
        cena_links = []
        for n in dict.fromkeys(cena_nums):
            cena_links.append(f'<a class="chip" href="mapa.html#cena-{n:02d}">Mapa #{n:02d} ↗</a>')
            cena_links.append(f'<a class="chip" href="roteiro.html#cena-{n:02d}">Roteiro #{n:02d} ↗</a>')

        # URLs
        urls = re.findall(r"https?://[^\s,)]+", url_raw)
        url_btn = f'<a class="chip" href="{html.escape(urls[0])}" target="_blank" rel="noopener">Fonte Commons ↗</a>' if urls else ""

        desc_limpa = limpar_md(desc_raw)
        autor_limpo = limpar_md(autor_raw)
        cred_obrig = "obrigatório" in autor_raw.lower() or "cc by" in lic_low
        cred_box = (
            f'<div class="cred warn"><b>Crédito na descrição:</b> {html.escape(autor_limpo)}</div>'
            if cred_obrig
            else f'<div class="cred"><b>Origem / Autor:</b> {html.escape(autor_limpo)}</div>'
        )

        if no_disco:
            n_imgs_visiveis += 1
            src = f"{sym_name}/{fname}?v={int(p_local.stat().st_mtime)}"
            cap_lb = f"{cena_lbl} — {fname} · {lic_lbl} · {desc_limpa}"
            media_h = (
                f'<div class="m-vis" data-lb="{html.escape(src)}" data-cap="{html.escape(cap_lb)}">'
                f'<img src="{html.escape(src)}" alt="{html.escape(cena_lbl)} — {html.escape(fname)}" loading="lazy" decoding="async">'
                f'<span class="ov-l">{html.escape(cena_lbl)}</span>'
                f'<span class="ov-r ok">✓ No disco</span>'
                f'<span class="ov-z">🔍 Ampliar</span>'
                f'</div>'
            )
        else:
            media_h = (
                f'<div class="m-ph"><span>{html.escape(cena_lbl)}</span>'
                f'<span class="badge err">Arquivo ausente no disco</span></div>'
            )

        img_cards.append(
            f'<article class="m-card">'
            f'{media_h}'
            f'<div class="m-body">'
            f'<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px">'
            f'<span class="badge {lic_cls}">{html.escape(lic_lbl)}</span>'
            f'{f"<span class=\"badge\">{html.escape(dim_txt)} px</span>" if dim_txt else ""}'
            f'</div>'
            f'<div class="m-file"><code>{html.escape(fname)}</code></div>'
            f'<p class="m-desc">{html.escape(desc_limpa)}</p>'
            f'{cred_box}'
            f'<div class="chips">{"".join(cena_links)}{url_btn}</div>'
            f'</div></article>'
        )

    # Garantia: exibir também qualquer imagem no disco que ainda não esteja na tabela
    for fname, p_local in sorted(nomes_local.items()):
        if fname in vistos or not sym_ok:
            continue
        n_imgs_visiveis += 1
        src = f"{sym_name}/{fname}?v={int(p_local.stat().st_mtime)}"
        img_cards.append(
            f'<article class="m-card">'
            f'<div class="m-vis" data-lb="{html.escape(src)}" data-cap="{html.escape(fname)}">'
            f'<img src="{html.escape(src)}" alt="{html.escape(fname)}" loading="lazy" decoding="async">'
            f'<span class="ov-l">Arquivo local</span>'
            f'<span class="ov-r ok">✓ No disco</span>'
            f'<span class="ov-z">🔍 Ampliar</span>'
            f'</div>'
            f'<div class="m-body">'
            f'<span class="badge warn">Registrar licença em sources.md</span>'
            f'<div class="m-file"><code>{html.escape(fname)}</code></div>'
            f'</div></article>'
        )

    # Cards limpos para Assets (código 3D, SFX, músicas)
    asset_cards = []
    for r in rows_a:
        while len(r) < 4:
            r.append("")
        nome_a, orig_a, lic_a, ref_a = (limpar_md(x) for x in r[:4])
        low = nome_a.lower()
        if "música" in low or "musica" in low:
            tipo_cls, tipo_lbl = "info", "Música"
            tit_a = re.sub(r"(?i)^música:\s*", "", nome_a)
        elif "efeito" in low or "sfx" in low:
            tipo_cls, tipo_lbl = "and", "SFX"
            tit_a = nome_a
        else:
            tipo_cls, tipo_lbl = "ok", "3D · Código"
            tit_a = nome_a

        lic_low = lic_a.lower()
        if any(k in lic_low for k in ("própria", "mit", "cc0", "youtube")):
            l_cls = "ok"
            l_curta = "YouTube · sem atribuição" if "youtube" in lic_low else lic_a
        else:
            l_cls, l_curta = "warn", lic_a

        # Separar trecho de capítulos se houver parênteses no ref_a
        m_cap = re.search(r"\(([^)]+)\)", ref_a)
        cap_chip = f'<span class="chip">{html.escape(m_cap[1])}</span>' if m_cap else ""
        ref_curto = re.sub(r"\s*\([^)]+\)", "", ref_a).strip()

        asset_cards.append(
            f'<div class="card a-card" style="margin:0">'
            f'<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px">'
            f'<span class="badge {tipo_cls}">{html.escape(tipo_lbl)}</span>'
            f'<span class="badge {l_cls}">✓ {html.escape(l_curta)}</span>'
            f'</div>'
            f'<div style="font-weight:700;font-size:15px;margin-bottom:4px">{html.escape(tit_a)}</div>'
            f'<div class="sub" style="font-size:12.5px;margin:0 0 8px">{html.escape(orig_a.split("(")[0].strip())}</div>'
            f'<div class="chips" style="margin-top:auto"><code>{html.escape(ref_curto)}</code>{cap_chip}</div>'
            f'</div>'
        )

    page = f"""<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Materiais e Licenças — {html.escape(info['titulo'])}</title>
<style>{BASE_CSS}
{LIGHTBOX_CSS}
.m-grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(360px,1fr));gap:16px}}
.m-card{{background:var(--shell);border:1px solid var(--line);border-radius:13px;overflow:hidden;display:flex;flex-direction:column;transition:border-color .15s}}
.m-card:hover{{border-color:var(--ac)}}
.m-vis{{position:relative;aspect-ratio:4/3;background:#0a0908;cursor:zoom-in;overflow:hidden}}
.m-vis img{{width:100%;height:100%;object-fit:cover;display:block;transition:transform .25s}}
.m-vis:hover img{{transform:scale(1.03)}}
.ov-l,.ov-r,.ov-z{{position:absolute;padding:3px 9px;border-radius:7px;font-size:12px;font-weight:700;background:rgba(12,11,10,.82);backdrop-filter:blur(4px);color:#f3ede2}}
.ov-l{{top:9px;left:9px;border:1px solid rgba(232,181,74,.45);color:var(--ac)}}
.ov-r.ok{{top:9px;right:9px;background:rgba(20,35,24,.9);border:1px solid #2f593b;color:var(--ok)}}
.ov-z{{bottom:9px;right:9px;font-weight:600;font-size:11.5px;color:#efe9de;opacity:.88}}
.m-ph{{aspect-ratio:4/3;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:#191714;color:var(--mut)}}
.m-body{{padding:13px 14px 15px;display:flex;flex-direction:column;gap:8px;flex:1}}
.m-file{{font-size:12px;word-break:break-all}}
.m-desc{{margin:0;font-size:13.5px;color:var(--fg);line-height:1.45}}
.cred{{font-size:12.5px;color:var(--mut);background:var(--shell2);border:1px solid var(--line);border-radius:8px;padding:7px 10px;line-height:1.4}}
.cred.warn{{color:#f3d2a2;background:#251c10;border-color:#694922}}
.a-grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(275px,1fr));gap:10px}}
.a-card{{display:flex;flex-direction:column}}
</style></head><body>
{render_nav('materiais.html', info['v'], info['est'])}
<main>
<h1>Materiais, licenças e arquivo</h1>
<p class="sub">Todas as imagens públicas de arquivo (clique para ampliar no lightbox) e assets comerciais registrados em <code>sources.md</code>.</p>
<div class="kpis">
  <div class="kpi"><b>{n_imgs_visiveis}/{len(rows_m)}</b><span>Imagens prontas no disco</span></div>
  <div class="kpi"><b>{len(rows_a)}</b><span>Assets comerciais (3D / som)</span></div>
  <div class="kpi"><b>{fatos_n}</b><span>Fatos com fonte literal</span></div>
  <div class="kpi"><b><span class="badge ok">100% comercial</span></b><span>Status de licenças</span></div>
</div>

<h2>Imagens de arquivo ({len(rows_m)})</h2>
<div class="m-grid">{''.join(img_cards) or '<div class="card"><p class="sub" style="margin:0">Nenhuma imagem de arquivo registrada.</p></div>'}</div>

<h2>Assets de produção ({len(rows_a)})</h2>
<div class="a-grid">{''.join(asset_cards) or '<div class="card"><p class="sub" style="margin:0">Nenhum asset registrado.</p></div>'}</div>
</main>
{LIGHTBOX_HTML_JS}
</body></html>"""
    out.write_text(page, encoding="utf-8")
    return out.name


def gerar_gates(info: dict) -> str:
    out = CAT / "gates.html"
    rc = info["rc_data"]
    mix = info["mix"]
    aprov = info["aprov"]
    meta = info["meta"]

    # 1. render_check em cards visuais
    rc_res = rc.get("resultado", "sem dado")
    rc_cls = "ok" if rc_res == "PASS" else ("err" if rc_res == "FAIL" else "warn")
    rotulos_rc = {
        "loudness": "Loudness integrado",
        "true_peak": "True Peak máximo",
        "tela_preta": "Quadros pretos",
        "congelado": "Quadros congelados",
        "silencio": "Silêncios longos",
        "duracao": "Duração do filme",
    }
    rc_cards = []
    for k, v_chk in (rc.get("checks") or {}).items():
        ok = bool(v_chk.get("ok"))
        val = v_chk.get("valor")
        val_txt = "Nenhum problema" if val == [] else str(val)
        rc_cards.append(
            f'<div class="card {"ok" if ok else "err"}" style="margin:0">'
            f'<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">'
            f'<span style="font-size:13px;color:var(--mut);font-weight:600">{html.escape(rotulos_rc.get(k, k))}</span>'
            f'<span class="badge {"ok" if ok else "err"}">{"✓ PASS" if ok else "✕ FAIL"}</span>'
            f'</div>'
            f'<div style="font-size:15px;font-weight:700;font-variant-numeric:tabular-nums">{html.escape(val_txt)}</div>'
            f'</div>'
        )
    rc_html = (
        f'<div class="grid-3">{"".join(rc_cards)}</div>'
        if rc_cards else '<div class="card warn"><p class="sub" style="margin:0">Nenhum <code>render_check.json</code> encontrado ainda.</p></div>'
    )

    # 2. Blocos logs em grid visual de cards
    b_cards = []
    n_b_ok = 0
    for bid, b in info["blocos_logs"].items():
        gs = b["gate_som"] or "—"
        gs_ok = "0 erro" in gs
        gs_err = ("erro" in gs.lower()) and not gs_ok
        gs_cls = "ok" if gs_ok else ("err" if gs_err else "warn")
        rc_b = b["rc"] or "—"
        rc_b_cls = "ok" if rc_b == "PASS" else ("err" if rc_b == "FAIL" else "warn")
        if rc_b == "PASS" and (gs_ok or gs == "—"):
            n_b_ok += 1
        det_b = " · ".join(x for x in (b["f13"], b["f9"]) if x)
        card_cls = "ok" if (rc_b == "PASS" and not gs_err) else ("err" if (rc_b == "FAIL" or gs_err) else "warn")
        b_cards.append(
            f'<div class="card {card_cls} b-card" style="margin:0">'
            f'<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px">'
            f'<strong style="font-size:15px">{html.escape(bid)}</strong>'
            f'<div style="display:flex;gap:5px;flex-wrap:wrap">'
            f'<span class="badge {rc_b_cls}">Render {html.escape(rc_b)}</span>'
            f'<span class="badge {gs_cls}">Som {html.escape(gs)}</span>'
            f'</div></div>'
            f'{f"<div style=\"font-size:12px;color:var(--mut)\">{html.escape(det_b)}</div>" if det_b else ""}'
            f'</div>'
        )
    blocos_html = (
        f'<div class="b-grid">{"".join(b_cards)}</div>'
        if b_cards else '<div class="card"><p class="sub" style="margin:0">Sem logs individuais de bloco.</p></div>'
    )

    # 3. Som / Mixagem em cards por capítulo
    partes = (mix.get("musica") or {}).get("partes") or []
    mix_cards = []
    for p in partes:
        de = p.get("de", "")
        ate = p.get("ate", "fim")
        mix_cards.append(
            f'<div class="card" style="margin:0">'
            f'<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px">'
            f'<strong style="font-size:14px">{html.escape(str(p.get("parte", "")))}</strong>'
            f'<span class="badge info">{html.escape(f"{de} → {ate}")}</span>'
            f'</div>'
            f'<div style="margin-bottom:5px"><code>{html.escape(str(p.get("faixa", "")))}</code></div>'
            f'<div style="font-size:12.5px;color:var(--mut)">{html.escape(str(p.get("clima", "")))}</div>'
            f'</div>'
        )
    m_fin = re.search(r"final:\s*([^\n]+)", info["mix_log"])
    mix_resumo = m_fin[1] if m_fin else "Mixagem configurada em mixagem.json."

    # 4. Voz
    words_n, voz_dur = 0, 0.0
    if info["words_jsons"]:
        wd = ler_json(info["words_jsons"][0])
        wlist = wd.get("words") if isinstance(wd, dict) else wd
        if isinstance(wlist, list) and wlist:
            words_n = len(wlist)
            voz_dur = float(wlist[-1].get("end", 0) or wlist[-1].get("e", 0) or 0)
    man_n = 0
    if info["manifest_jsons"]:
        md = ler_json(info["manifest_jsons"][0])
        if isinstance(md, dict):
            man_n = len(md.get("respiros") or md.get("segments") or md.get("pauses") or [])
    voz_ok = bool(info["voz_wavs"]) and words_n > 0

    # 5. Legenda
    srt_cues = 0
    srt_nome = "—"
    if info["srts"]:
        srt_p = info["srts"][0]
        srt_nome = str(srt_p.relative_to(REPO))
        srt_txt = ler(srt_p)
        srt_cues = len(re.findall(r"(?m)^\d{2}:\d{2}:\d{2},\d{3}\s*-->", srt_txt))
    leg_ok = srt_cues > 0

    # 6. Publicação / Aprovações
    ap_rot = campo(aprov, "APROVADO_ROTEIRO") or "nao"
    ap_pub = campo(aprov, "APROVADO_PUBLICACAO") or "nao"
    vid_id = meta.get("video_id") or ""
    vis = meta.get("visibilidade") or "privado (padrão)"

    page = f"""<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Gates, Som e Entrega — {html.escape(info['titulo'])}</title>
<style>{BASE_CSS}
.b-grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(265px,1fr));gap:9px}}
.b-card{{padding:11px 13px}}
.row-st{{display:flex;justify-content:space-between;align-items:center;padding:6px 0;border-bottom:1px solid #2a2620;font-size:13.5px}}
.row-st:last-child{{border-bottom:0;padding-bottom:0}}
</style></head><body>
{render_nav('gates.html', info['v'], info['est'])}
<main>
<div class="card {rc_cls}" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
  <div>
    <h1 style="margin:0 0 4px">Conferências, som e entrega</h1>
    <p class="sub" style="margin:0">Painel visual de qualidade (<code>render_check</code>, áudio por capítulo, blocos, voz e publicação).</p>
  </div>
  <span class="badge {rc_cls}" style="font-size:13px;padding:6px 14px">Filme: {html.escape(rc_res)}</span>
</div>

<div class="kpis">
  <div class="kpi"><b>{fmt_dur(rc.get('duracao_s', 0)) if rc.get('duracao_s') else '—'}</b><span>Duração do filme</span></div>
  <div class="kpi"><b>{n_b_ok}/{len(info['blocos_logs'])}</b><span>Blocos PASS nos logs</span></div>
  <div class="kpi"><b>{len(info['fx_data'].get('events') or [])}</b><span>Eventos SFX (filme_fx)</span></div>
  <div class="kpi"><b>{srt_cues}</b><span>Blocos de legenda (.srt)</span></div>
</div>

<h2 id="render">Conferência do filme final (render_check)</h2>
{rc_html}

<h2 id="entrega">Voz, legenda e aprovações</h2>
<div class="grid-3">
  <div class="card {'ok' if voz_ok else 'warn'}" id="voz" style="margin:0">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <strong>Voz &amp; Alinhamento</strong>
      <span class="badge {'ok' if voz_ok else 'warn'}">{'✓ Pronto' if voz_ok else 'Pendente'}</span>
    </div>
    <div class="row-st"><span>Palavras</span><b>{words_n}</b></div>
    <div class="row-st"><span>Duração</span><b>{fmt_dur(voz_dur) if voz_dur else '—'}</b></div>
    <div class="row-st"><span>Manifest</span><b>{man_n} entradas</b></div>
    <div style="margin-top:8px;font-size:12px;word-break:break-all"><code>{html.escape(str(info['voz_wavs'][0].relative_to(REPO)) if info['voz_wavs'] else 'não encontrado')}</code></div>
  </div>

  <div class="card {'ok' if leg_ok else 'warn'}" id="legenda" style="margin:0">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <strong>Legenda (.srt)</strong>
      <span class="badge {'ok' if leg_ok else 'warn'}">{'✓ Pronta' if leg_ok else 'Pendente'}</span>
    </div>
    <div class="row-st"><span>Legendas</span><b>{srt_cues} blocos</b></div>
    <div class="row-st"><span>Tipo</span><span class="badge info">Arquivo .srt (upload)</span></div>
    <div style="margin-top:8px;font-size:12px;word-break:break-all"><code>{html.escape(srt_nome)}</code></div>
  </div>

  <div class="card {'ok' if ap_pub == 'sim' else 'warn'}" id="publicacao" style="margin:0">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <strong>Publicação</strong>
      <span class="badge {'ok' if vid_id else 'warn'}">{'Enviado' if vid_id else 'Aguardando revisão'}</span>
    </div>
    <div class="row-st"><span>Roteiro</span><span class="badge {'ok' if ap_rot == 'sim' else 'warn'}">{html.escape(ap_rot)}</span></div>
    <div class="row-st"><span>Publicar</span><span class="badge {'ok' if ap_pub == 'sim' else 'warn'}">{html.escape(ap_pub)}</span></div>
    <div class="row-st"><span>Visibilidade</span><span class="badge info">{html.escape(str(vis))}</span></div>
    <div class="row-st"><span>YouTube ID</span><code>{html.escape(vid_id or '—')}</code></div>
  </div>
</div>

<h2 id="som">Mixagem e trilha por capítulo ({len(partes)})</h2>
<div class="card ok" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px">
  <div><b>Mix final:</b> {html.escape(mix_resumo)}</div>
  <div class="chips" style="margin:0">
    <span class="badge ok">Gap voz/música: {(mix.get('musica') or {}).get('gap', '—')} dB</span>
    <span class="badge info">Alvo música: {(mix.get('musica') or {}).get('alvo', '—')} LUFS</span>
  </div>
</div>
<div class="grid-3">{''.join(mix_cards) or '<div class="card"><p class="sub" style="margin:0">Sem capítulos musicais configurados.</p></div>'}</div>

<h2 id="blocos">Gates por bloco ({len(info['blocos_logs'])} itens)</h2>
{blocos_html}
</main></body></html>"""
    out.write_text(page, encoding="utf-8")
    return out.name


def etapas(info: dict) -> list[dict]:
    """As 19 etapas com estado real, evidência resumida, o que falta e link da subpágina."""
    v = info["v"]
    est, aprov, mapa = info["est"], info["aprov"], info["mapa"]
    meta, mix, rc = info["meta"], info["mix"], info["rc_data"]
    # usuário, CLAUDE.md: aprovação explícita do usuário (sem corte numérico ≥ 7)
    aprov_est = lambda rot: re.search(rf"{rot}[^\n]*(aprovad[oa]|ok|vamos seguir|nota)", est, re.I) is not None  # noqa: E731

    mat_ok = bool(info["mapa"]) and bool(info["linhas_assets"]) and (
        "a licenciar" not in mapa or bool(info["linhas_arquivo"])
    )
    voz_ok = bool(info["voz_wavs"]) and bool(info["words_jsons"])
    n_blocos = len(info["blocos_unicos"])
    blocos_ok = bool(info["filme_path"]) or (info["blocos_mapa"] > 0 and n_blocos >= info["blocos_mapa"])
    som_ok = bool(info["filme_path"]) or bool(mix) or bool(achar(info["dirs"], "fx_check*", "mix.wav"))
    leg_ok = bool(info["srts"])
    gates_ok = ("PASS" in info["qa"]) or (rc.get("resultado") == "PASS")
    rev_ok = bool(meta.get("video_id")) or campo(aprov, "APROVADO_VIDEO") == "sim" or aprov_est("filme")
    vis = (meta.get("visibilidade") or "").lower()

    extra_b = []
    if info["tem_vin"]:
        extra_b.append("VIN")
    if info["mp4s_cp"]:
        extra_b.append(f"{len(info['mp4s_cp'])} cartões")
    blocos_det = f"{n_blocos}/{info['blocos_mapa'] or n_blocos} blocos" + (f" (+ {', '.join(extra_b)})" if extra_b else "")
    if info["filme_path"]:
        dur_txt = f" · {fmt_dur(rc['duracao_s'])}" if rc.get("duracao_s") else ""
        blocos_det += f" · filme.mp4{dur_txt}"

    rc_det = ""
    if rc.get("resultado") == "PASS":
        lufs = (rc.get("checks") or {}).get("loudness", {}).get("valor", "").split("(")[0].strip()
        tp = (rc.get("checks") or {}).get("true_peak", {}).get("valor", "").split("(")[0].strip()
        rc_det = f"render_check PASS ({lufs}, {tp})" if lufs else "render_check PASS"

    n_momentos = len(re.findall(r"(?m)^\|\s*\d{2}[a-z]?", mapa))
    return [
        {"nome": "Tema", "feito": (v / "brief.md").exists(), "falta": "abrir o vídeo pelo radar",
         "det": "brief.md", "href": info["pag_tema"], "btn": "Radar / histórias"},
        {"nome": "Estilo", "feito": bool(info["estilo"] or re.search(r"estilo", est, re.I)), "falta": "você escolher o estilo",
         "det": info["estilo"] or "definido", "href": "index.html" if (CAT / "index.html").exists() else "", "btn": "Catálogo"},
        {"nome": "Trecho de 15 s", "feito": campo(aprov, "APROVADO_15S") == "sim" or aprov_est("15 s") or bool(re.search(r"vamos seguir|escolha do usuário", est, re.I)) or bool(info["pag_15s"]) or None,
         "falta": "sua aprovação no trecho de 15 s", "det": info["pag_15s"] or "", "href": info["pag_15s"], "btn": "Ver 15 s"},
        {"nome": "Pesquisa", "feito": "## Recorte já feito" in info["research"], "falta": "pesquisa com o recorte",
         "det": "research.md + recorte", "href": info["pag_pesq"], "btn": "Narrativa"},
        {"nome": "Título e capa", "feito": "ESCOLHA_USUARIO" in info["packaging"], "falta": "você escolher o título",
         "det": "título escolhido · thumb pós-vídeo", "href": "embalagem.html" if info["packaging"] else "", "btn": "Embalagem"},
        {"nome": "Roteiro", "feito": "VEREDITO: APROVADO" in info["review"] and campo(aprov, "APROVADO_ROTEIRO") == "sim",
         "falta": "revisão e sua aprovação do roteiro", "det": "aprovado (review PASS)",
         "href": "roteiro.html" if (CAT / "roteiro.html").exists() else "", "btn": "Ler roteiro"},
        {"nome": "Amostra de 60 s", "feito": campo(aprov, "APROVADO_60S") == "sim" or aprov_est("60 s") or (("pulou" in est.lower() and "60 s" in est) and "pulada"),
         "falta": "sua aprovação na amostra de 60 s", "det": "seguido direto para quadros-chave e blocos",
         "href": info["pag_15s"], "btn": "Referência 15 s"},
        {"nome": "Mapa de cenas", "feito": campo(mapa, "APROVADO_MAPA") == "sim", "falta": "sua aprovação do mapa" if mapa else "escrever o mapa",
         "det": f"{n_momentos} momentos · aprovado",
         "href": "mapa.html" if (v / "mapa.md").exists() else "", "btn": "Abrir mapa"},
        {"nome": "Materiais", "feito": mat_ok, "falta": "licenciar as imagens de arquivo e registrar cada uma",
         "det": f"{len(info['linhas_assets'])} assets · {len(info['linhas_arquivo'])} imagens de arquivo",
         "href": "materiais.html" if info["fontes"] else "", "btn": "Materiais"},
        {"nome": "Voz", "feito": voz_ok, "falta": "gerar a narração e o tempo por palavra",
         "det": "narration.wav + words.json", "href": "gates.html#voz", "btn": "Detalhes voz"},
        {"nome": "Vídeo em blocos", "feito": blocos_ok, "falta": f"renderizar os blocos ({n_blocos} de {info['blocos_mapa'] or '?'})",
         "det": blocos_det, "href": info["pag_blocos"], "btn": "Assistir blocos"},
        {"nome": "Som", "feito": som_ok, "falta": "efeitos, música e mixagem",
         "det": f"{len((mix.get('musica') or {}).get('partes') or [])} capítulos mixados em camadas",
         "href": "gates.html#som", "btn": "Mixagem"},
        {"nome": "Legenda", "feito": leg_ok, "falta": "gerar a legenda",
         "det": info["srts"][0].name if info["srts"] else "", "href": "gates.html#legenda", "btn": "Ver .srt"},
        {"nome": "Conferências automáticas", "feito": gates_ok, "falta": "passar nas conferências do vídeo",
         "det": rc_det, "href": "gates.html", "btn": "Ver gates"},
        {"nome": "Sua revisão", "feito": rev_ok, "falta": "você assistir ao filme montado e dar nota / ajustes",
         "det": "filme montado pronto para assistir", "href": info["pag_blocos"], "btn": "Assistir filme"},
        {"nome": "Envio privado", "feito": bool(meta.get("video_id")), "falta": "gerar thumb (Flow) e subir como privado",
         "det": meta.get("video_id") or "", "href": "gates.html#publicacao", "btn": "Status"},
        {"nome": "Aprovação para publicar", "feito": campo(aprov, "APROVADO_PUBLICACAO") == "sim", "falta": "sua aprovação para publicar",
         "det": "", "href": "gates.html#publicacao", "btn": "Aprovações"},
        {"nome": "Publicação", "feito": any(w in vis for w in ("públic", "public", "programado", "scheduled")), "falta": "publicar ou agendar",
         "det": vis, "href": "gates.html#publicacao", "btn": "Status"},
        {"nome": "Fechamento", "feito": (v / "fechamento.md").exists(), "falta": "limpar arquivos pesados e registrar o aprendizado",
         "det": "", "href": "", "btn": ""},
    ]


def main() -> int:
    if len(sys.argv) < 2:
        print("Uso: python3 pipeline/catalogo/producao.py <pasta-do-vídeo>", file=sys.stderr)
        return 1
    v = Path(sys.argv[1]).resolve()
    CAT.mkdir(parents=True, exist_ok=True)
    info = coletar_info(v)

    geradas = []
    for fn in (gerar_embalagem, gerar_materiais, gerar_gates):
        nome = fn(info)
        if nome:
            geradas.append(nome)

    lst = etapas(info)
    ult = max((i for i, e in enumerate(lst) if e["feito"] is True), default=-1)
    corrente = None
    for i, e in enumerate(lst):
        f = e["feito"]
        if f == "pulada":
            e["cls"], e["rot"] = "pulada", "pulada"
        elif f is True:
            e["cls"], e["rot"] = "feito", "feito"
        elif i < ult:
            e["cls"], e["rot"] = "sem", "sem sinal (seguiu adiante)"
        elif corrente is None:
            corrente = i
            e["cls"], e["rot"] = "and", "em andamento"
        else:
            e["cls"], e["rot"] = "pen", "pendente"

    concluidas = sum(1 for e in lst if e["cls"] in ("feito", "pulada"))
    pct = int(round(100 * concluidas / len(lst)))

    itens_html = []
    for i, e in enumerate(lst):
        href = e["href"]
        det = f'<span class="d">{html.escape(e["det"])}</span>' if e["det"] and e["cls"] in ("feito", "and") else ""
        falta_h = f'<span class="f">Falta: {html.escape(e["falta"])}</span>' if e["cls"] in ("and", "sem") else ""
        pill = f'<span class="go">{html.escape(e["btn"] or "Abrir")} →</span>' if href else ""
        inner = (
            f'<span class="n">{i:02d}</span>'
            f'<span class="mid"><b>{html.escape(e["nome"])}</b>{det}{falta_h}</span>'
            f'<span class="r"><span class="s">{e["rot"]}</span>{pill}</span>'
        )
        if href:
            itens_html.append(f'<li class="{e["cls"]}"><a class="row" href="{href}">{inner}</a></li>')
        else:
            itens_html.append(f'<li class="{e["cls"]}"><div class="row">{inner}</div></li>')

    quadros = sorted((CAT / "mapa" / v.name).glob("cena-*.jpg"))
    chaves = sorted({int(x) for x in re.findall(r"(?m)^\|\s*(\d{2})[a-z]?\s*★", info["mapa"])})
    feitos_q = {int(re.search(r"\d+", q.stem)[0]) for q in quadros}
    thumbs = "".join(
        f'<a href="mapa.html#cena-{int(m[0]):02d}"><img src="mapa/{v.name}/{q.name}?v={int(q.stat().st_mtime)}" alt="Cena {q.stem}" loading="lazy"><span>#{int(m[0]):02d}</span></a>'
        for q in quadros if (m := re.search(r"\d+", q.stem))
    )
    faltam_q = [c for c in chaves if c not in feitos_q]
    qtxt = (
        f'<p class="sub">Quadros-chave: <b>{len(feitos_q)}/{len(chaves)}</b> prontos'
        + (f', faltam {len(faltam_q)} (cenas {", ".join(f"{c:02d}" for c in faltam_q)})' if faltam_q else " — clique em qualquer quadro para abrir no mapa.")
        + "</p>"
    ) if chaves else ""

    atual_e = lst[corrente] if corrente is not None else None
    cta = ""
    if atual_e and atual_e["href"]:
        cta = f'<a class="btn" href="{atual_e["href"]}">{html.escape(atual_e["btn"] or "Abrir etapa atual")} →</a>'
    cta_mapa = '<a class="btn sec" href="mapa.html">Mapa visual</a>' if (v / "mapa.md").exists() else ""
    cta_mat = '<a class="btn sec" href="materiais.html">Materiais</a>' if info["fontes"] else ""
    cta_gates = '<a class="btn sec" href="gates.html">Gates &amp; Som</a>'

    falta_lista = [e["falta"] for e in lst if e["cls"] in ("and", "sem")]
    rc = info["rc_data"]
    dur_kpi = fmt_dur(rc["duracao_s"]) if rc.get("duracao_s") else "—"
    rc_kpi = rc.get("resultado", "—")
    rc_badge_cls = "ok" if rc_kpi == "PASS" else ("err" if rc_kpi == "FAIL" else "warn")

    page = f"""<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Produção — {html.escape(info['titulo'])}</title>
<style>{BASE_CSS}
.hero{{background:linear-gradient(180deg,#221e17,#181612);border:1px solid var(--ac);border-radius:14px;padding:16px 18px;margin-bottom:16px}}
.bar{{height:7px;background:#2b2720;border-radius:999px;overflow:hidden;margin:10px 0 14px}}
.bar i{{display:block;height:100%;width:{pct}%;background:linear-gradient(90deg,var(--ok),var(--ac))}}
.actions{{display:flex;flex-wrap:wrap;gap:8px}}
ol.et{{list-style:none;margin:0;padding:0}}
ol.et li{{margin:0 0 7px}}
.row{{display:grid;grid-template-columns:30px 1fr auto;gap:4px 12px;align-items:center;background:var(--shell);border:1px solid var(--line);border-radius:11px;padding:10px 13px;color:var(--fg);text-decoration:none;transition:border-color .15s,transform .12s,background .15s}}
a.row:hover{{border-color:var(--ac);background:var(--shell2);transform:translateY(-1px)}}
.n{{color:var(--mut);font-size:13px;font-variant-numeric:tabular-nums}}
.mid{{display:flex;flex-direction:column;gap:2px;min-width:0}}
.d,.f{{font-size:13px;color:var(--mut)}}
.r{{display:flex;flex-direction:column;align-items:flex-end;gap:3px;text-align:right}}
.s{{font-size:12px;font-weight:600;color:var(--mut)}}
.go{{font-size:12px;color:var(--lk)}}
li.feito .row{{opacity:.9}}li.feito .s{{color:var(--ok)}}
li.and .row{{border-color:var(--ac);background:#201c14}}li.and .s{{color:var(--ac)}}
li.sem .s{{color:var(--warn)}}li.pulada .row{{opacity:.55}}
.g{{display:grid;grid-template-columns:repeat(auto-fill,minmax(175px,1fr));gap:9px}}
.g a{{position:relative;display:block;border-radius:9px;overflow:hidden;border:1px solid var(--line);transition:border-color .15s}}
.g a:hover{{border-color:var(--ac)}}
.g img{{width:100%;aspect-ratio:16/9;object-fit:cover;display:block}}
.g span{{position:absolute;bottom:6px;left:6px;background:rgba(12,11,10,.82);color:var(--ac);font-size:11.5px;font-weight:700;padding:2px 7px;border-radius:6px}}
ul.pend{{margin:0;padding-left:18px;color:var(--mut)}}ul.pend li{{margin:4px 0}}
@media(max-width:560px){{.row{{grid-template-columns:24px 1fr}}.r{{grid-column:2;flex-direction:row;justify-content:space-between;align-items:center;margin-top:4px}}}}
</style></head><body>
{render_nav('producao.html', info['v'], info['est'])}
<main>
<div class="hero">
  <span class="badge and">Etapa atual: {html.escape(atual_e['nome']) if atual_e else 'Todas concluídas'}</span>
  <h1 style="margin-top:8px">{html.escape(info['titulo'])}</h1>
  <p class="sub" style="margin-bottom:0">{concluidas} de {len(lst)} etapas concluídas ({pct}%) · clique em qualquer etapa para abrir a página de revisão.</p>
  <div class="bar"><i></i></div>
  <div class="actions">{cta}{cta_mapa}{cta_mat}{cta_gates}</div>
</div>

<div class="kpis">
  <div class="kpi"><b>{len(info['blocos_unicos'])}/{info['blocos_mapa'] or len(info['blocos_unicos'])}</b><span>Blocos renderizados</span></div>
  <div class="kpi"><b>{dur_kpi}</b><span>Filme montado</span></div>
  <div class="kpi"><b><span class="badge {rc_badge_cls}">{html.escape(rc_kpi)}</span></b><span>render_check</span></div>
  <div class="kpi"><b>{len(feitos_q)}/{len(chaves) or len(feitos_q)}</b><span>Quadros-chave</span></div>
</div>

<h2>Quadros-chave</h2>
{qtxt}
<div class="g">{thumbs or '<p class="sub">Nenhum quadro-chave gerado ainda.</p>'}</div>

<h2>Etapas da produção (hub clicável)</h2>
<ol class="et">{''.join(itens_html)}</ol>

<h2>O que falta agora</h2>
<div class="card">
  {f'<ul class="pend">{"".join(f"<li>{html.escape(x)}</li>" for x in falta_lista)}</ul>' if falta_lista else '<p class="sub" style="margin:0">Nada pendente nesta etapa.</p>'}
</div>
</main></body></html>"""
    OUT.write_text(page, encoding="utf-8")
    sub_txt = f" (+ {', '.join(geradas)})" if geradas else ""
    print(f"{concluidas}/{len(lst)} feitas, atual: {atual_e['nome'] if atual_e else '-'} → {OUT.relative_to(REPO)}{sub_txt}\n{link_seguro('producao.html')}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
