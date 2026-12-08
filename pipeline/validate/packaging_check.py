#!/usr/bin/env python3
"""Validação determinística da embalagem (../ai-youtube-channel-arquivo/repo-arquivo/protocols/packaging.md).

Formato esperado em packaging.md:
  ## Títulos
  - T01: <título>
  ...
Thumbnails em <pasta-do-video>/thumbs/*.jpg|png

Uso: packaging_check.py <pasta-do-video> [--thumbs]
  --thumbs  valida as thumbnails e gera prévias 160x90 em thumbs/preview160/ para checagem visual.
"""
from __future__ import annotations

import argparse
import difflib
import json
import re
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from common import Report, banned_phrases, channel_lang  # noqa: E402

TITLE_RE = re.compile(r"^-\s*T(\d+):\s*(.+)$", re.M)
MAX_TITLE = 60    # ref: cF0wTWOQE1s 4:39 (< 55 ideal); SXN9SMLWLzw 38:23 (média 54,5); 60 = teto técnico mobile
MIN_TITLES = 20   # ref: EBMhiweVN2E 16:53 (30 títulos); SXN9SMLWLzw 32:30 (até 20 variações)
MAX_THUMB_BYTES = 2 * 1024 * 1024  # operacional (limite oficial do YouTube Studio)


def check_titles(video: Path, r: Report) -> None:
    p = video / "packaging.md"
    if not p.exists():
        r.err("packaging.md não existe")
        return
    titles = TITLE_RE.findall(p.read_text(encoding="utf-8"))
    if len(titles) < MIN_TITLES:
        if not titles:
            r.err("nenhum título no formato '- T01: título'")
        else:
            r.warn(f"{len(titles)} títulos (ref: EBMhiweVN2E 16:53 / SXN9SMLWLzw 32:30 sugerem 20–30; só aviso)")
    banned = banned_phrases(channel_lang(video))
    for n, t in titles:
        t = t.strip()
        if len(t) > MAX_TITLE:
            r.err(f"T{n}: {len(t)} caracteres (máx. técnico {MAX_TITLE}; ref: cF0wTWOQE1s 4:39 ideal < 55) — {t}")
        words3 = re.findall(r"[A-Za-zÀ-ÿ]{3,}", t)
        caps = [w for w in words3 if w.isupper()]
        # ref: SXN9SMLWLzw 36:55 (evitar tudo em maiúsculas; no máximo 1 palavra em maiúscula para ênfase)
        if len(words3) >= 2 and len(caps) == len(words3):
            r.warn(f"T{n}: título inteiro em MAIÚSCULAS (evitar tudo em maiúsculas; ref: SXN9SMLWLzw 36:55)")
        elif len(caps) > 1:
            r.warn(f"T{n}: {len(caps)} palavras em CAIXA ALTA (máx. 1 para ênfase; ref: SXN9SMLWLzw 36:55)")
        # usuário, 2026-11-24 / 2026-11-29 (banned_phrases contém apenas itens com origem do usuário)
        for b in banned:
            if b in t.lower():
                r.err(f"T{n}: frase proibida '{b}'")


def ref_titles(video: Path) -> list[str]:
    """Títulos do panorama do research.md (linhas de tabela com URL; título = 2ª coluna)."""
    rs = video / "research.md"
    out = []
    if rs.exists():
        for line in rs.read_text(encoding="utf-8").splitlines():
            cells = [c.strip() for c in line.strip().strip("|").split("|")]
            if line.strip().startswith("|") and "http" in line and len(cells) >= 2 and len(cells[1]) > 8:
                out.append(cells[1])
    return out


def norm(s: str) -> str:
    return re.sub(r"[^a-z0-9 ]", "", s.lower().replace("ã", "a").replace("á", "a").replace("é", "e").replace("ç", "c").replace("ó", "o").replace("í", "i").replace("ú", "u").replace("â", "a").replace("ê", "e").replace("ô", "o"))


def check_similarity(video: Path, r: Report) -> None:
    """Compara títulos com referências do research.md (ref: cF0wTWOQE1s 1:31; CUft-1LV34Y 7:34 — modelar padrão sem copiar palavras)."""
    refs = ref_titles(video)
    if not refs:
        return
    p = video / "packaging.md"
    for n, t in TITLE_RE.findall(p.read_text(encoding="utf-8")) if p.exists() else []:
        nt = norm(t)
        best = max(((difflib.SequenceMatcher(None, nt, norm(ref)).ratio(), ref) for ref in refs), key=lambda x: x[0])
        if nt and nt == norm(best[1]):
            r.err(f"T{n}: cópia literal do título de referência '{best[1][:50]}' (ref: cF0wTWOQE1s 1:31; CUft-1LV34Y 7:34)")
        elif best[0] >= 0.5:
            print(f"  T{n}: proximidade {best[0]:.0%} com '{best[1][:50]}' (informativo)")


def probe(path: Path) -> tuple[int, int] | None:
    try:
        out = subprocess.run(
            ["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
             "stream=width,height", "-of", "json", str(path)],
            capture_output=True, text=True, check=True).stdout
        s = json.loads(out)["streams"][0]
        return int(s["width"]), int(s["height"])
    except Exception:
        return None


def check_thumbs(video: Path, r: Report) -> None:
    d = video / "thumbs"
    files = sorted([*d.glob("*.jpg"), *d.glob("*.jpeg"), *d.glob("*.png")]) if d.exists() else []
    # ref: 0TolBiTrUg4 25:48 (3 conceitos); oGjHGcmHin4 4:04 (Test & Compare de 3 opções)
    if len(files) < 3:
        r.err(f"{len(files)} thumbnails em thumbs/ (mínimo 3; ref: 0TolBiTrUg4 25:48; oGjHGcmHin4 4:04)")
    prev = d / "preview160"
    for f in files:
        if f.stat().st_size > MAX_THUMB_BYTES:
            r.err(f"{f.name}: {f.stat().st_size/1e6:.1f} MB (máx. 2 MB)")
        dims = probe(f)
        if dims != (1280, 720):
            r.err(f"{f.name}: dimensões {dims} (exigido 1280x720)")
        prev.mkdir(exist_ok=True)
        # ref: 0TolBiTrUg4 23:29 (teste de clareza em tamanho pequeno)
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(f), "-vf", "scale=160:90",
                        str(prev / (f.stem + ".png"))], check=False)
    if files:
        print(f"Prévias 160x90 em {prev} — inspecione visualmente (ref: 0TolBiTrUg4 23:29).")


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("video_dir")
    ap.add_argument("--thumbs", action="store_true")
    a = ap.parse_args()
    video = Path(a.video_dir)
    r = Report()
    check_titles(video, r)
    check_similarity(video, r)
    if a.thumbs:
        check_thumbs(video, r)
    return r.finish("packaging_check")


if __name__ == "__main__":
    sys.exit(main())
