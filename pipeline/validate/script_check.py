#!/usr/bin/env python3
"""Validação determinística de script.md (_arquivo/protocols/script-long.md, script-short.md).

Uso: script_check.py <pasta-do-video> [--wpm 150]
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
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "research"))
from estrutura import ANO, NUM  # noqa: E402  (mesma régua usada nas referências)

SCENE_RE = re.compile(r"^\[CENA\s+(\d+)\s*\|\s*(\d{1,2}):(\d{2})\s*\|([^\]]*)\]", re.M)
MAX_GAP_LONG = 45
MAX_GAP_SHORT = 3
MAX_WORDS_SHORT = 130
# Densidade de dado (números e anos por minuto falado). Medido em 11 vídeos longos de história em PT que estouraram
# (channels/pt-br-historia/videos/2026-11-24-cemiterio-salvador/research.md): mediana 1,9 núm/min e 0,27 ano/min;
# máximo 3,9 e 1,35. Nosso Vietnã: 7,6 e 2,9 (narração "número atrás de número"). Acima da mediana = aviso;
# acima do máximo das referências = erro. Provisório: recalibrar com a retenção dos nossos vídeos.
NUM_MED, NUM_MAX = 1.9, 3.9
ANO_MED, ANO_MAX = 0.27, 1.35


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
    wpm = a.wpm or float(fm.get("wpm") or (150 if lang == "pt" else 155))

    text = script.read_text(encoding="utf-8")
    body = narration(text)
    for _name, _s in slop_hits(body)[:15]:
        r.warn(f"slop (R17): {_name} -> «{_s}»")
    words = len(body.split())
    # pausas sem voz entram na duração: "> [respiro N | ...]" e "> [cartão ..., N s sem voz ...]"
    pausa_s = sum(int(m) for m in re.findall(r"^>\s*\[respiro\s+(\d+)", text, re.M))
    pausa_s += sum(int(m) for m in re.findall(r"^>\s*\[cart[aã]o[^\]]*?(\d+)\s*s\b", text, re.M))
    est_min = words / wpm + pausa_s / 60
    print(f"Palavras narradas: {words} · WPM: {wpm:.0f} · pausas sem voz: {pausa_s} s · duração estimada: {est_min:.1f} min")

    if fmt == "short":
        if words > MAX_WORDS_SHORT:
            r.err(f"short com {words} palavras (máx. {MAX_WORDS_SHORT})")
    else:
        target = fm.get("duracao_alvo_min")
        if target:
            t = float(target)
            if abs(est_min - t) / t > 0.10:
                r.err(f"duração estimada {est_min:.1f} min fora de ±10% do alvo {t} min")
        else:
            r.warn("brief.md sem duracao_alvo_min")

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
        max_gap = MAX_GAP_SHORT if fmt == "short" else MAX_GAP_LONG
        est_end = est_min * 60
        for i, t in enumerate(times):
            nxt = times[i + 1] if i + 1 < len(times) else est_end
            if nxt - t > max_gap:
                r.err(f"cena {scenes[i][0]} dura ~{nxt - t:.0f}s (> {max_gap}s sem mudança de padrão)")
        for n, _, _, attrs in scenes:
            if "visual:" not in attrs:
                r.err(f"cena {n} sem 'visual:'")

    low = body.lower()
    for p in banned_phrases(lang):
        if p in low:
            r.err(f"frase proibida: '{p}'")

    sentences = [s for s in re.split(r"[.!?]+", body) if s.strip()]
    if sentences:
        avg = sum(len(s.split()) for s in sentences) / len(sentences)
        long_ones = sum(1 for s in sentences if len(s.split()) > 30)
        print(f"Média de palavras/frase: {avg:.1f} · frases > 30 palavras: {long_ones}")
        if avg > 20:
            r.err(f"média de {avg:.1f} palavras por frase (máx. 20; texto é falado)")
        if long_ones:
            r.warn(f"{long_ones} frase(s) com mais de 30 palavras")

    if est_min > 0 and fmt != "short":
        nmin, amin = len(NUM.findall(body)) / est_min, len(ANO.findall(body)) / est_min
        print(f"Números por minuto: {nmin:.1f} (referências: mediana {NUM_MED}, máx. {NUM_MAX}) · "
              f"anos por minuto: {amin:.2f} (mediana {ANO_MED}, máx. {ANO_MAX})")
        for v, med, mx, nome in ((nmin, NUM_MED, NUM_MAX, "números"), (amin, ANO_MED, ANO_MAX, "anos")):
            if v > mx:
                r.err(f"{v:.1f} {nome} por minuto: acima de todos os vídeos de referência ({mx}); corte dados")
            elif v > med:
                r.warn(f"{v:.1f} {nome} por minuto: acima da mediana das referências ({med})")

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
        if not any("[NOVA]" in attrs or "[NOVA]" in text for *_, attrs in scenes):
            r.err("nenhuma cena [NOVA] (cada Short precisa de pelo menos 1 cena feita só para ele)")
    return r.finish("script_check")


if __name__ == "__main__":
    sys.exit(main())
