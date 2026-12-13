#!/usr/bin/env python3
"""Acha onde o vídeo perdeu público e diz o que estava passando: frase da legenda, bloco do filme e capítulo.

Uso:
  python3 tools/tema/retencao_quedas.py <pasta-do-video> [--db tools/dados/metrics.sqlite] [--salvar]

Lê: <pasta>/metadata.json (video_id, video, legenda_srt), <pasta>/descricao.txt (capítulos "MM:SS Título"),
filme.txt ao lado do vídeo (lista de blocos do ffmpeg concat, opcional) e a tabela `retencao` de
tools/dados/metrics.sqlite (gravada por analytics.py coleta). Sem dado de retenção, avisa e sai.
--salvar grava <pasta>/retencao.md. Só stdlib + ffprobe.
"""
from __future__ import annotations

import json
import re
import sqlite3
import statistics
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]


def dur(p: Path) -> float | None:
    try:
        out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)],
                             capture_output=True, text=True, check=True).stdout
        return float(out.strip())
    except Exception:
        return None


def ts(s: str) -> float:
    h, m, rest = s.replace(",", ".").split(":")
    return int(h) * 3600 + int(m) * 60 + float(rest)


def mmss(t: float) -> str:
    return f"{int(t // 60)}:{int(t % 60):02d}"


def srt(p: Path):
    if not p.exists():
        return []
    out = []
    for blk in re.split(r"\n\s*\n", p.read_text(encoding="utf-8").strip()):
        ln = blk.strip().splitlines()
        if len(ln) >= 3 and "-->" in ln[1]:
            a, b = (ts(x.strip()) for x in ln[1].split("-->"))
            out.append((a, b, " ".join(ln[2:])))
    return out


def blocos(video: Path):
    lst = video.parent / "filme.txt"
    if not lst.exists():
        return []
    out, t = [], 0.0
    for nome in re.findall(r"file '([^']+)'", lst.read_text()):
        d = dur(video.parent / nome) or 0.0
        out.append((t, t + d, Path(nome).stem)); t += d
    return out


def capitulos(p: Path):
    out = []
    if p.exists():
        for ln in p.read_text(encoding="utf-8").splitlines():
            m = re.match(r"^(\d{1,2}):(\d{2})\s+(.+)$", ln.strip())
            if m:
                out.append((int(m[1]) * 60 + int(m[2]), m[3]))
    return out


def em(lista, t):
    return next((n for a, b, n in lista if a <= t < b), "-")


def cap(caps, t):
    nome = "-"
    for a, n in caps:
        if a <= t:
            nome = n
    return nome


def fala(legs, t0, t1):
    txt = [x for a, b, x in legs if b >= t0 - 3 and a <= t1]
    return " ".join(txt)[:220] or "(sem fala)"


def main(argv):
    if not argv:
        print(__doc__); return 1
    pasta = Path(argv[0]).resolve()
    dbp = Path(argv[argv.index("--db") + 1]) if "--db" in argv else REPO / "tools" / "dados" / "metrics.sqlite"
    meta = json.loads((pasta / "metadata.json").read_text())
    vid, video = meta["video_id"], REPO / meta["video"]
    D = dur(video)
    legs = srt(REPO / meta.get("legenda_srt", ""))
    if not D:
        D = legs[-1][1] if legs else None
    if not D:
        print("sem duração do vídeo (ffprobe e legenda falharam)"); return 1
    con = sqlite3.connect(dbp)
    try:
        ult = con.execute("select max(coletado) from retencao where video=?", (vid,)).fetchone()[0]
    except sqlite3.OperationalError:
        ult = None
    if not ult:
        print(f"sem curva de retenção para {vid} em {dbp}. Rode: python3 tools/tema/analytics.py coleta {vid}")
        return 2
    pts = con.execute("select ratio, audience_watch_ratio, relative_perf from retencao where video=? and coletado=? order by ratio",
                      (vid, ult)).fetchall()
    bl, caps = blocos(video), capitulos(pasta / "descricao.txt")

    t = [r * D for r, _, _ in pts]; w = [a for _, a, _ in pts]
    intro_i = min(range(len(t)), key=lambda i: abs(t[i] - 30))
    queda = [w[i - 1] - w[i] for i in range(1, len(w))]
    meio = [q for i, q in enumerate(queda, 1) if t[i] > 30 and pts[i][0] < 0.97]
    base = statistics.median(meio) if meio else 0.0
    lim = max(2 * base, 0.01)

    # agrupa pontos vizinhos acima do limite em trechos
    trechos, atual = [], None
    for i, q in enumerate(queda, 1):
        if t[i] <= 30 or pts[i][0] >= 0.97:
            continue
        tipo = "queda" if q > lim else "pico" if q < -0.01 else None
        if tipo and atual and atual["tipo"] == tipo and i == atual["i1"] + 1:
            atual["i1"] = i; atual["delta"] += q
        elif tipo:
            atual = {"tipo": tipo, "i0": i - 1, "i1": i, "delta": q}; trechos.append(atual)
        else:
            atual = None
    quedas = sorted([x for x in trechos if x["tipo"] == "queda"], key=lambda x: -x["delta"])[:5]
    picos = sorted([x for x in trechos if x["tipo"] == "pico"], key=lambda x: x["delta"])[:3]
    rel = [r for _, _, r in pts if r is not None]

    L = [f"# Retenção: {meta.get('titulo', vid)}",
         f"Fonte: YouTube Analytics API (público orgânico), coleta {ult}. Duração {mmss(D)}. {len(pts)} pontos.",
         "",
         f"- **Intro (30 s):** {w[intro_i]:.0%} ainda assistindo.",
         f"- **No fim:** {w[-1]:.0%}. Perda média por ponto no miolo: {base:.1%} (limite para marcar: {lim:.1%}).",
         f"- **Comparado a vídeos de duração parecida no YouTube:** {statistics.mean(rel):.2f} (0,5 = típico)." if rel else "",
         "", "## Maiores quedas", "| Tempo | Perda | Bloco | Capítulo | O que estava sendo dito |", "|---|---|---|---|---|"]
    for x in quedas:
        a, b = t[x["i0"]], t[x["i1"]]
        L.append(f"| {mmss(a)}–{mmss(b)} | {x['delta']:.1%} | {em(bl, a)} | {cap(caps, a)} | {fala(legs, a, b)} |")
    if not quedas:
        L.append("| — | nenhuma queda acima do limite | | | |")
    if picos:
        L += ["", "## Picos (gente voltando para rever)", "| Tempo | Ganho | Bloco | O que estava sendo dito |", "|---|---|---|---|"]
        for x in picos:
            a, b = t[x["i0"]], t[x["i1"]]
            L.append(f"| {mmss(a)}–{mmss(b)} | {-x['delta']:.1%} | {em(bl, a)} | {fala(legs, a, b)} |")
    L += ["", "Próximo passo: para cada queda, abrir o trecho do vídeo e classificar a causa pela árvore da skill `canal` (§4)",
          "(enchimento, tangente, visual parado, som, promessa já paga). Conferir com Studio > Momentos-chave."]
    txt = "\n".join(x for x in L if x is not None)
    print(txt)
    if "--salvar" in argv:
        (pasta / "retencao.md").write_text(txt + "\n", encoding="utf-8")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
