#!/usr/bin/env python3
"""Validador de som e efeitos (usuário, 2026-11-19 knowledge/regras.md Regras 11-12; ref: externas/ampulheta-primeira-guerra.md).

Uso:
  fx_check.py fx.json scenes.json words.json [--voice narration.wav --mix mix.wav] [--asr roteiro.md]

--voice/--mix : checa F7 (mediana voz/resto ≥ 10 dB; ref: externas/ampulheta-primeira-guerra.md L19, L36)
              e F9/F10/F12 (respiros; usuário 2026-11-28 + ref: externas/ampulheta-primeira-guerra.md)
--asr         : mede a diferença de transcrição entre voz e mix (informativo); rode `source pipeline/env.sh` antes
"""
from __future__ import annotations

import argparse
import difflib
import json
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from common import Report  # noqa: E402


def norm_word(w: str) -> str:
    w = unicodedata.normalize("NFKD", w.lower())
    return re.sub(r"[^a-z0-9]", "", "".join(c for c in w if not unicodedata.combining(c)))


# Reprovam: F1 (motivo), F6 (sincronia palavra/cena), F7 (voz vs. fundo), F9/F10/F12 (respiros e fundo contínuo), F11 (mapa/rota).
def check_events(fx: dict, scenes: list[dict], words: list[dict], r: Report) -> None:
    ev = fx["events"]
    dur = fx.get("duration") or max(e["t"] for e in ev)
    minutes = dur / 60.0

    # F1: todo evento sonoro precisa de motivo narrativo (usuário, 2026-11-19 knowledge/regras.md Regra 11 / decisions.md R16)
    missing = [e for e in ev if not e.get("reason")]
    if missing:
        r.err(f"F1: {len(missing)} de {len(ev)} eventos sem 'reason' (ex.: t={missing[0]['t']}s {missing[0]['kind']})")

    sc = {s["id"]: s for s in scenes}
    ws = [(norm_word(w["word"]), w["start"]) for w in words]
    for e in ev:
        reason = e.get("reason", "")
        if reason.startswith("word:"):
            # F6 word: efeito cai na palavra (ref: externas/ampulheta-primeira-guerra.md L20, L37: ±0,25 s; 0,3 s / 0,9 s folga operacional; usuário, 2026-11-19 knowledge/regras.md Regras 11/13)
            target = norm_word(reason[5:].split("#")[0])
            cand = [t for w, t in ws if w == target]
            if "#" in reason:
                nth = int(reason.rsplit("#", 1)[1])
                cand = cand[nth - 1:nth]
            if not cand:
                r.err(f"F6: palavra '{target}' do reason não existe no roteiro (t={e['t']}s)")
            elif min(abs(e["t"] - t) for t in cand) > (0.9 if "#" in reason else 0.3) + 1e-6:
                r.err(f"F6: {e['kind']}@{e['t']}s está a {min(abs(e['t'] - t) for t in cand):.2f}s da palavra '{target}' (máx. 0,3)")
        elif reason.startswith(("scene:", "motion:")):
            # F6 scene/motion: som no tempo da imagem (usuário, 2026-11-19 knowledge/regras.md Regra 11; ref: externas/ampulheta-primeira-guerra.md L37)
            sid, _, off = reason.split(":", 1)[1].partition("@")
            s = sc.get(sid)
            if not s:
                r.err(f"F6: cena '{sid}' não existe (t={e['t']}s)")
                continue
            if off:
                lo, hi = s["start"] + float(off) - 0.3 - 1e-6, s["start"] + float(off) + 0.3 + 1e-6
            else:
                lo, hi = (s["start"] - 0.3, s["start"] + 0.6) if e.get("visual", True) else (s["start"] - 0.3, s["end"] + 0.3)
            if not lo <= e["t"] <= hi:
                r.err(f"F6: {e['kind']}@{e['t']}s fora da janela da cena {s['id']} ({lo:.1f}–{hi:.1f}s)")

    # F11: movimento de mapa/rota tem som baixo associado (usuário, 2026-11-19 knowledge/regras.md Regra 12)
    for s in scenes:
        if s.get("kind") in ("map", "march", "shots") and not any(e["kind"] == "sweep" and (e.get("scene") == s["id"] or e.get("reason", "").endswith(s["id"]) or f":{s['id']}@" in e.get("reason", "")) for e in ev):
            r.err(f"F11: a cena {s['id']} ({s['kind']}) tem movimento de mapa/rota sem som associado (sweep)")

    print(f"Eventos: {len(ev)} em {dur:.0f}s · densidade {len(ev) / minutes:.0f}/min")


def check_voice(voice: Path, mix: Path, r: Report, fx: dict | None = None) -> None:
    import numpy as np
    import soundfile as sf

    v, sr = sf.read(voice)
    m, sr2 = sf.read(mix)
    v = v if v.ndim == 1 else v[:, 0]
    m = m if m.ndim == 1 else m[:, 0]
    n = min(len(v), len(m))
    v, m = v[:n], m[:n]
    a = float(np.dot(m, v) / (np.dot(v, v) or 1))
    res, v = m - a * v, a * v   # compara a voz como ela está no mix (com o ganho final), não o arquivo da voz

    def band(x: "np.ndarray", lo: float = 200.0, hi: float = 4000.0) -> "np.ndarray":
        X = np.fft.rfft(x)
        f = np.fft.rfftfreq(len(x), 1 / sr)
        X[(f < lo) | (f > hi)] = 0
        return np.fft.irfft(X, len(x))

    # o que mascara a fala é o que cai na faixa da voz; grave profundo (impactos) quase não conta
    v, res = band(v), band(res)
    win = int(0.1 * sr)
    k = n // win
    vr = np.sqrt((v[: k * win].reshape(k, win) ** 2).mean(1))
    rr = np.sqrt((res[: k * win].reshape(k, win) ** 2).mean(1))
    speech = vr > 0.1 * vr.max()
    ratio = 20 * np.log10((vr + 1e-9) / (rr + 1e-9))
    # F7: fundo ~10 dB abaixo da voz (ref: externas/ampulheta-primeira-guerra.md L19, L36; usuário, 2026-11-19 knowledge/regras.md Regra 11)
    med = float(np.median(ratio[speech])) if speech.any() else 0.0
    below10 = float(((ratio < 10.0) & speech).sum() / max(1, speech.sum()))
    print(f"F7 (faixa 200–4000 Hz): mediana voz/resto {med:.1f} dB (mín. 10 dB) · janelas < 10 dB: {below10:.1%}")
    if speech.any() and med < 10.0:
        r.err(f"F7: mediana voz/resto {med:.1f} dB (mín. 10 dB; ref: externas/ampulheta-primeira-guerra.md L19, L36)")


def respiros_of(words: list[dict], data: dict) -> list[tuple[float, float]]:
    """Respiros = lista 'respiros' do words.json; senão, todo vão ≥ 1,5 s entre palavras (respiro de 1,5–2,5 s: regra do usuário, learnings 2026-11-28)."""
    if data.get("respiros"):
        return [(x["start"], x["end"]) for x in data["respiros"]]
    return [(a["end"], b["start"]) for a, b in zip(words, words[1:]) if b["start"] - a["end"] >= 1.5]


def check_breath(words: list[dict], data: dict, fx: dict, mix: Path | None, r: Report) -> None:
    if not words:  # bloco sem fala (vinheta, respiro): não há fala corrida para medir
        print("F9: bloco sem fala (nada a medir)")
        return
    resp = respiros_of(words, data)
    # F9: respiro a cada ~30 s (ref: externas/ampulheta-primeira-guerra.md L18, L35; teto 45 s = folga operacional; respiro ≥ 1,5 s: usuário, 2026-11-28)
    edges = [words[0]["start"]] + [x for a, b in resp for x in (a, b)] + [words[-1]["end"]]
    runs = [(edges[i], edges[i + 1]) for i in range(0, len(edges), 2)]
    longest = max(b - a for a, b in runs)
    print(f"F9: {len(resp)} respiro(s) · maior trecho de fala corrida {longest:.1f}s (máx. 45)")
    # Short (≤ 60 s, vertical) não tem respiro: fala corrida do começo ao fim (operacional)
    if words[-1]["end"] <= 60:
        return
    for a, b in runs:
        if b - a > 45:
            r.err(f"F9: {b - a:.0f}s de fala sem respiro ({a:.1f}–{b:.1f}s). Marque [respiro 2] depois do acontecimento mais forte")
    # F12: cada respiro começa depois de um acontecimento de som (ref: externas/ampulheta-primeira-guerra.md L18, L35, L37)
    for a, b in resp:
        if not any(a - 1.0 <= e["t"] <= a + 1.5 and e["kind"] not in ("ambient", "silence") for e in fx["events"]):
            r.err(f"F12: respiro {a:.1f}–{b:.1f}s sem acontecimento de som entre {a - 1:.1f} e {a + 1.5:.1f}s")
    if mix is None:
        return
    import numpy as np
    import soundfile as sf
    m, sr = sf.read(mix)
    m = m if m.ndim == 1 else m.mean(1)
    win = int(0.5 * sr)
    k = len(m) // win
    db = 20 * np.log10(np.sqrt((m[: k * win].reshape(k, win) ** 2).mean(1)) + 1e-9)
    tt = (np.arange(k) + 0.5) * 0.5
    in_resp = np.zeros(k, bool)
    for a, b in resp:
        in_resp |= (tt >= a) & (tt <= b)
    ws = [(w["start"], w["end"]) for w in words]
    speaking = np.array([any(s - 0.1 <= t <= e + 0.1 for s, e in ws) for t in tt])
    ref = float(np.median(db[speaking])) if speaking.any() else float(db.max())
    # F10: nunca há silêncio; fundo contínuo ~10 dB abaixo da fala (ref: externas/ampulheta-primeira-guerra.md L19, L36; -18 dB e -35 dB = folgas técnicas)
    for a, b in resp:
        sel = (tt >= a) & (tt <= b)
        if sel.any():
            lv = float(np.median(db[sel])) - ref
            print(f"F10: respiro {a:.1f}–{b:.1f}s em {lv:+.1f} dB da fala")
            if lv < -18:
                r.err(f"F10: respiro {a:.1f}–{b:.1f}s quase mudo ({lv:+.1f} dB da fala; mín. −18, alvo −10)")
    dead = tt[(db - ref < -35) & (tt > 1.0) & (tt < tt[-1] - 1.0)]
    if len(dead):
        r.err(f"F10: {len(dead) * 0.5:.1f}s de silêncio no mix (>35 dB abaixo da fala), ex.: {dead[0]:.1f}s. Fundo contínuo por lugar")


# Classificação operacional de eventos de fundo/traço (usada também por pipeline/audio/mix_auto.py)
QUIET = {"ambient", "silence", "label", "pin", "paper", "sweep", "whoosh", "stroke"}


def check_audible(voice: Path, mix: Path, fx: dict, r: Report) -> None:
    """Stub de compatibilidade para pipeline/audio/mix_auto.py (limiares F13 removidos: sem origem em ref/usuário)."""
    return None


def asr_error(audio: Path, ref: list[str]) -> float:
    import numpy as np
    sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
    from pipeline.gpu import whisper

    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(audio), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
    model = whisper("medium")  # só GPU (pipeline/gpu.py)
    segs, _ = model.transcribe(np.frombuffer(raw, np.float32), language="pt", beam_size=5)
    hyp = [norm_word(w) for s in segs for w in s.text.split()]
    return 1 - difflib.SequenceMatcher(None, ref, hyp, autojunk=False).ratio()


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("fx")
    ap.add_argument("scenes")
    ap.add_argument("words")
    ap.add_argument("--voice")
    ap.add_argument("--mix")
    ap.add_argument("--asr")
    a = ap.parse_args()
    r = Report()
    fx = json.loads(Path(a.fx).read_text())
    scenes = json.loads(Path(a.scenes).read_text())["scenes"]
    wdata = json.loads(Path(a.words).read_text())
    words = wdata["words"]
    check_events(fx, scenes, words, r)
    if a.voice and a.mix:
        check_voice(Path(a.voice), Path(a.mix), r, fx)
    check_breath(words, wdata, fx, Path(a.mix) if a.mix else None, r)
    if a.asr and a.voice and a.mix:
        ref = [norm_word(w) for w in Path(a.asr).read_text(encoding="utf-8").split()]
        e_voice, e_mix = asr_error(Path(a.voice), ref), asr_error(Path(a.mix), ref)
        print(f"ASR (informativo): erro voz sozinha {e_voice:.1%} · mix {e_mix:.1%} · diferença {(e_mix - e_voice) * 100:+.1f} p.p.")
    return r.finish("fx_check")


if __name__ == "__main__":
    sys.exit(main())
