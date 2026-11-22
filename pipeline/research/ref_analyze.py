#!/usr/bin/env python3
"""Análise de um vídeo de referência: o que ele faz na tela, medido, para virar ficha em knowledge/referencias/.

Faz, sem LLM (barato em token):
  1. baixa o vídeo em 480p + legendas automáticas + metadados (media/reference/<slug>/, fora do git)
  2. detecta os cortes (ffmpeg scdet) e mede a duração de cada tomada
  3. mede o movimento dentro de cada tomada (diferença entre quadros a 4 qps): parada / câmera lenta / movimento forte
  4. folhas para o olho do diretor de arte: gancho denso (1º minuto a 2 qps), uma janela densa opcional,
     e uma folha de tomadas (quadro do meio, tempo, duração, classe de movimento)
  5. analysis.json + rascunho da ficha (métricas preenchidas; observações ficam para quem olhou as folhas)
Uso: python3 pipeline/research/ref_analyze.py <url> <slug> [--dense 59-80] [--max-shots 144]
"""
from __future__ import annotations

import argparse, json, re, subprocess, sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"


def font(n):
    try:
        return ImageFont.truetype(FONT, n)
    except OSError:
        return ImageFont.load_default()


def run(cmd, **k):
    return subprocess.run(cmd, check=True, capture_output=True, text=True, **k)


def download(url: str, d: Path) -> dict:
    if not (d / "video.mp4").exists():
        run(["yt-dlp", "-q", "--no-playlist", "-f", "bv*[height<=480][ext=mp4]+ba[ext=m4a]/b[height<=480]/b",
             "--merge-output-format", "mp4", "-o", str(d / "video.%(ext)s"), "--write-info-json", url])
        # legenda à parte e opcional: pedir muitas línguas de uma vez dá HTTP 429 (2026-11-22)
        subprocess.run(["yt-dlp", "-q", "--no-playlist", "--skip-download", "--write-auto-subs", "--write-subs",
                        "--sub-langs", "pt-BR,pt,en", "--convert-subs", "srt", "-o", str(d / "video.%(ext)s"), url],
                       capture_output=True)
    info = json.loads(next(d.glob("*.info.json")).read_text())
    return {k: info.get(k) for k in ("title", "channel", "uploader_id", "duration", "view_count", "upload_date", "webpage_url")}


def transcript(d: Path) -> str:
    srt = sorted(d.glob("*.srt"), key=lambda p: (".pt" not in p.name, p.name))
    if not srt:
        return ""
    lines, last = [], ""
    for l in srt[0].read_text(errors="ignore").splitlines():
        l = re.sub(r"<[^>]+>", "", l).strip()
        if not l or l.isdigit() or "-->" in l or l == last:
            continue
        lines.append(l); last = l
    return " ".join(lines)


def cuts(video: Path, thr: float) -> list[float]:
    p = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(video), "-vf", f"scale=320:-2,scdet=threshold={thr}", "-an", "-f", "null", "-"],
                       capture_output=True, text=True)
    return [float(x) for x in re.findall(r"lavfi\.scd\.time:\s*([\d.]+)", p.stderr)]


def frames_gray(video: Path, fps=4, w=96, h=54) -> np.ndarray:
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(video), "-vf", f"fps={fps},scale={w}:{h},format=gray",
                          "-f", "rawvideo", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(-1, h, w).astype(np.float32)


def grab(video: Path, t: float, w: int) -> Image.Image:
    out = subprocess.run(["ffmpeg", "-loglevel", "error", "-ss", f"{t:.2f}", "-i", str(video), "-frames:v", "1",
                          "-vf", f"scale={w}:-2", "-f", "image2pipe", "-vcodec", "png", "-"], capture_output=True).stdout
    from io import BytesIO
    return Image.open(BytesIO(out)).convert("RGB") if out else Image.new("RGB", (w, w * 9 // 16))


def sheet(items: list[tuple[float, str]], video: Path, out: Path, cols: int, w: int):
    h = w * 9 // 16; rows = (len(items) + cols - 1) // cols; f = font(12)
    im = Image.new("RGB", (cols * w, rows * (h + 16)), (18, 18, 18)); d = ImageDraw.Draw(im)
    for i, (t, label) in enumerate(items):
        x, y = (i % cols) * w, (i // cols) * (h + 16)
        im.paste(grab(video, t, w).resize((w, h)), (x, y))
        d.text((x + 3, y + h + 1), label, fill=(255, 225, 0), font=f)
    im.save(out, quality=80)


def mmss(t: float) -> str:
    return f"{int(t // 60)}:{t % 60:04.1f}"


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("url"); ap.add_argument("slug")
    ap.add_argument("--dense", help="janela extra densa a 4 qps, ex.: 59-80")
    ap.add_argument("--max-shots", type=int, default=144)
    ap.add_argument("--thr", type=float, default=10.0, help="limiar do scdet (menor = mais cortes)")
    a = ap.parse_args()
    d = ROOT / "media/reference" / a.slug; d.mkdir(parents=True, exist_ok=True)
    meta = download(a.url, d); video = d / "video.mp4"
    dur = float(run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(video)]).stdout)
    text = transcript(d); (d / "transcricao.txt").write_text(text)

    cs = [0.0] + [c for c in cuts(video, a.thr) if c > 0.3] + [dur]
    g = frames_gray(video)
    shots = []
    for s, e in zip(cs[:-1], cs[1:]):
        fr = g[int(s * 4) + 1:max(int(e * 4) - 1, int(s * 4) + 2)]
        # só movimento grande: reduz a 24x13 (média 4x4) para chuva, brilho e granulação não contarem como movimento
        fr = fr[:, :52, :].reshape(len(fr), 13, 4, 24, 4).mean(axis=(2, 4)) if len(fr) else fr
        m = float(np.mean(np.abs(np.diff(fr, axis=0)))) if len(fr) > 1 else 0.0
        cls = "parada" if m < 0.8 else "lenta" if m < 3.0 else "forte"
        shots.append({"ini": round(s, 2), "dur": round(e - s, 2), "mov": round(m, 2), "classe": cls})
    L = np.array([x["dur"] for x in shots])
    def stats(sel):
        sel = [x for x in shots if sel(x)]
        if not sel:
            return {}
        q = np.array([x["dur"] for x in sel])
        return {"tomadas": len(sel), "mediana_s": round(float(np.median(q)), 2), "media_s": round(float(q.mean()), 2),
                "cortes_por_min": round(len(sel) / (sum(q) / 60), 1),
                "parada_%": round(100 * sum(x["dur"] for x in sel if x["classe"] == "parada") / sum(q)),
                "lenta_%": round(100 * sum(x["dur"] for x in sel if x["classe"] == "lenta") / sum(q)),
                "forte_%": round(100 * sum(x["dur"] for x in sel if x["classe"] == "forte") / sum(q))}
    res = {"meta": meta, "duracao_s": round(dur, 1), "palavras_por_min": round(len(text.split()) / (dur / 60)) if text else None,
           "geral": stats(lambda x: True), "gancho_60s": stats(lambda x: x["ini"] < 60),
           "maior_tomada_s": float(L.max()), "tomadas": shots}
    (d / "analysis.json").write_text(json.dumps(res, ensure_ascii=False, indent=1))

    # folhas: gancho a 2 qps, janela densa a 4 qps, tomadas (amostradas até max-shots)
    sheet([(t / 2, mmss(t / 2)) for t in range(0, int(min(60, dur) * 2))], video, d / "folha_gancho.jpg", 12, 160)
    if a.dense:
        x0, x1 = map(float, a.dense.split("-"))
        sheet([(x0 + i / 4, mmss(x0 + i / 4)) for i in range(int((x1 - x0) * 4))], video, d / "folha_densa.jpg", 12, 160)
    pick = shots if len(shots) <= a.max_shots else [shots[int(i * len(shots) / a.max_shots)] for i in range(a.max_shots)]
    for k in range(0, len(pick), 72):
        sheet([(x["ini"] + x["dur"] / 2, f"{mmss(x['ini'])} {x['dur']:.1f}s {x['classe']}") for x in pick[k:k + 72]],
              video, d / f"folha_tomadas_{k // 72 + 1}.jpg", 9, 213)
    print(json.dumps({k: v for k, v in res.items() if k != "tomadas"}, ensure_ascii=False, indent=1))
    print("folhas em", d)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
