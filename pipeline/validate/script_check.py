#!/usr/bin/env python3
"""Validação determinística de script.md.

Uso: script_check.py <pasta-do-video> [--wpm 156]
     script_check.py <pasta-do-video>/shorts/SH1-slug.md   (roteiro de Short: formato short, sources.md da pasta do vídeo)
"""
from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from common import Report, banned_phrases, channel_lang, read_frontmatter  # noqa: E402
from slop_check import check as slop_hits  # noqa: E402

SCENE_RE = re.compile(r"^\[CENA\s+(\d+)\s*\|\s*(\d{1,2}):(\d{2})\s*\|([^\]]*)\]", re.M)
MAX_WORDS_SHORT = 130  # usuário, 2026-11-23 (knowledge/shorts.md: 30–50 s; 130 palavras ≈ 50 s)
# ref: iUNQyMGAx8s 8:42, 8:53 (não pedir inscrição cedo, antes de entregar valor)
EARLY_SUBSCRIBE = {
    "pt": ["antes de começar, se inscreva", "não esqueça de se inscrever"],
    "en": ["before we start, subscribe", "don't forget to subscribe"],
}


def narration(text: str) -> str:
    lines = []
    for line in text.splitlines():
        s = line.strip()
        if not s or s.startswith(("#", "[CENA", ">", "<!--", "---")):
            continue
        lines.append(s)
    return " ".join(lines)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("video_dir")
    ap.add_argument("--wpm", type=float, default=None)
    a = ap.parse_args()
    arg = Path(a.video_dir)
    r = Report()

    short_file = arg.is_file()
    if short_file:  # roteiro de Short em <video>/shorts/SHn-*.md
        script = arg
        video = arg.parent.parent if arg.parent.name == "shorts" else arg.parent
    else:
        video = arg
        script = video / "script.md"
    if not script.exists():
        r.err("script.md não existe")
        return r.finish("script_check")
    fm = read_frontmatter(video / "brief.md") if (video / "brief.md").exists() else {}
    fmt = "short" if short_file else fm.get("formato", "longo")
    lang = channel_lang(video)
    wpm = a.wpm or float(fm.get("wpm") or (156 if lang == "pt" else 155))  # operacional: 156 wpm medido no pm_santa 0,88

    text = script.read_text(encoding="utf-8")
    body = narration(text)
    # usuário, knowledge/regras.md Regra 16: texto público passa por slop_check.py
    for _name, _s in slop_hits(body)[:15]:
        r.warn(f"slop (R17): {_name} -> «{_s}»")
    words = len(body.split())
    # pausas sem voz entram na duração: "> [respiro N | ...]" e "> [cartão ..., N s sem voz ...]"
    pausa_s = sum(int(m) for m in re.findall(r"^>\s*\[respiro\s+(\d+)", text, re.M))
    pausa_s += sum(int(m) for m in re.findall(r"^>\s*\[cart[aã]o[^\]]*?(\d+)\s*s\b", text, re.M))
    est_min = words / wpm + pausa_s / 60
    print(f"Palavras narradas: {words} · WPM: {wpm:.0f} · pausas sem voz: {pausa_s} s · duração estimada: {est_min:.1f} min")

    if fmt == "short":
        # usuário, 2026-11-23 (knowledge/shorts.md: 30–50 s)
        if words > MAX_WORDS_SHORT:
            r.err(f"short com {words} palavras (máx. {MAX_WORDS_SHORT})")

    # operacional: contrato de formato [CENA NN | mm:ss | visual: ...]
    scenes = SCENE_RE.findall(text)
    if not scenes:
        r.err("nenhuma marcação [CENA NN | mm:ss | visual: ...] encontrada")
    else:
        nums = [int(n) for n, *_ in scenes]
        if nums != sorted(nums) or len(set(nums)) != len(nums):
            r.err("numeração das cenas fora de ordem ou duplicada")
        times = [int(m) * 60 + int(s) for _, m, s, _ in scenes]
        if times != sorted(times):
            r.err("timestamps das cenas não são crescentes")
        for n, _, _, attrs in scenes:
            if "visual:" not in attrs:
                r.err(f"cena {n} sem 'visual:'")

    # usuário, 2026-11-24 / 2026-11-29 (banned_phrases contém apenas voz de repórter e adiamento para o fim)
    low = body.lower()
    for p in banned_phrases(lang):
        if p in low:
            r.err(f"frase proibida: '{p}'")
    # ref: iUNQyMGAx8s 8:42, 8:53 (não pedir inscrição cedo, antes do clímax/fim)
    early_part = low[: int(len(low) * 0.75)]
    for p in EARLY_SUBSCRIBE.get(lang, []):
        if p in early_part:
            r.err(f"pedido de inscrição cedo no roteiro: '{p}' (ref: iUNQyMGAx8s 8:42, 8:53)")

    # usuário, CLAUDE.md Regra inviolável 1: fato tem fonte em sources.md
    src = video / "sources.md"
    if not src.exists():
        r.err("sources.md não existe (R1)")
    elif fmt == "short":
        known = set(re.findall(r"\bF\d+\b", src.read_text(encoding="utf-8")))
        for n, _, _, attrs in scenes:
            cited = re.findall(r"\bF\d+\b", attrs)
            for f in cited:
                if f not in known:
                    r.err(f"cena {n} cita {f}, que não está em sources.md")
    return r.finish("script_check")


if __name__ == "__main__":
    sys.exit(main())
