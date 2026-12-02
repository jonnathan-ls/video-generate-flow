#!/usr/bin/env python3
"""Validador de som e efeitos (_arquivo/rubrics/sound-fx.md, regra R16).

Uso:
  fx_check.py fx.json scenes.json words.json [--voice narration.wav --mix mix.wav] [--asr roteiro.md]

--voice/--mix : checa F7 (voz ≥ 10 dB acima do resto em ≥ 95% das janelas de fala; mediana ≥ 16 dB)
              e F9/F10/F12 (respiros; regra em .claude/skills/audio/SKILL.md, medida na Ampulheta)
--asr         : checa F8 (erro de transcrição do mix ≤ erro da voz + 2 pontos); rode `source pipeline/env.sh` antes
"""
from __future__ import annotations

import argparse
import difflib
import json
import math
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from common import Report  # noqa: E402

HEAVY = {"impact", "boom"}
MINOR = {"drum", "sweep", "pin", "label", "paper", "ambient", "bell", "silence"}  # ambientes e detalhes: não entram no espaçamento (F4)


def norm_word(w: str) -> str:
    w = unicodedata.normalize("NFKD", w.lower())
    return re.sub(r"[^a-z0-9]", "", "".join(c for c in w if not unicodedata.combining(c)))


# F2–F5 (quantidade e espaçamento) vieram da colagem: hoje são aviso, porque tudo o que se move na cena tem som
# (skill audio). Reprovam: F1, F6–F12.
def check_events(fx: dict, scenes: list[dict], words: list[dict], r: Report) -> None:
    ev = fx["events"]
    dur = fx.get("duration") or max(e["t"] for e in ev)
    minutes = dur / 60.0

    missing = [e for e in ev if not e.get("reason")]
    if missing:
        r.err(f"F1: {len(missing)} de {len(ev)} eventos sem 'reason' (ex.: t={missing[0]['t']}s {missing[0]['kind']})")

    heavy = [e for e in ev if e["kind"] in HEAVY]
    cap = max(2, math.ceil(3 * minutes))
    if len(heavy) > cap:
        r.warn(f"F2: {len(heavy)} impactos pesados em {dur:.0f}s (máx. {cap}): " + ", ".join(f"{e['t']}s" for e in heavy))

    wh = [e for e in ev if e["kind"] == "whoosh"]
    cap_w = max(1, math.ceil(dur / 15))
    if len(wh) > cap_w:
        r.warn(f"F3: {len(wh)} whooshes em {dur:.0f}s (máx. {cap_w}; só em saltos de lugar/tempo)")

    seq = sorted((e for e in ev if e["kind"] not in MINOR), key=lambda e: e["t"])
    for a, b in zip(seq, seq[1:]):
        if b["t"] - a["t"] < 1.0:
            r.warn(f"F4: eventos a {b['t'] - a['t']:.2f}s um do outro: {a['kind']}@{a['t']} e {b['kind']}@{b['t']}")

    by_kind: dict[str, list[float]] = {}
    for e in ev:
        by_kind.setdefault(e["kind"], []).append(e["t"])
    for k, ts in by_kind.items():
        ts.sort()
        for i, t0 in enumerate(ts):
            n = sum(1 for t in ts[i:] if t - t0 <= 10)
            if n > 4:
                r.warn(f"F5: '{k}' repetido {n}x em 10 s a partir de {t0}s")
                break

    sc = {s["id"]: s for s in scenes}
    ws = [(norm_word(w["word"]), w["start"]) for w in words]
    for e in ev:
        reason = e.get("reason", "")
        if reason.startswith("word:"):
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

    for s in scenes:
        if s.get("kind") in ("map", "march", "shots") and not any(e["kind"] == "sweep" and (e.get("scene") == s["id"] or e.get("reason", "").endswith(s["id"]) or f":{s['id']}@" in e.get("reason", "")) for e in ev):
            r.err(f"F11: a cena {s['id']} ({s['kind']}) tem movimento de mapa/rota sem som associado (sweep)")

    print(f"Eventos: {len(ev)} em {dur:.0f}s · pesados {len(heavy)} · whooshes {len(wh)} · densidade {len(ev) / minutes:.0f}/min")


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
    # nos 0,6 s de um som de ação (F13 pede que ele se ouça sob a fala), a voz só precisa ficar ≥ 4 dB acima: a ação
    # cobre a fala por um instante, nunca a encobre. No resto, o fundo fica ≥ 10 dB abaixo.
    need = np.full(k, 10.0)
    for e in (fx or {}).get("events", []):
        if e["kind"] not in QUIET:
            need[int(e["t"] / 0.1):int((e["t"] + 0.6) / 0.1) + 1] = 4.0
    bad = float(((ratio < need) & speech).sum() / max(1, speech.sum()))
    med = float(np.median(ratio[speech]))
    print(f"F7 (faixa 200–4000 Hz): janelas de fala com voz abaixo do mínimo (10 dB; 4 dB na ação): {bad:.1%} · mediana voz/resto: {med:.1f} dB")
    if bad > 0.05:
        r.err(f"F7: {bad:.1%} das janelas de fala com a voz pouco acima do resto (máx. 5%)")
    if med < 16:
        r.err(f"F7: mediana voz/resto {med:.1f} dB (mín. 16 dB)")


def respiros_of(words: list[dict], data: dict) -> list[tuple[float, float]]:
    """Respiros = lista 'respiros' do words.json; senão, todo vão ≥ 3,5 s entre palavras."""
    if data.get("respiros"):
        return [(x["start"], x["end"]) for x in data["respiros"]]
    return [(a["end"], b["start"]) for a, b in zip(words, words[1:]) if b["start"] - a["end"] >= 3.5]


def check_breath(words: list[dict], data: dict, fx: dict, mix: Path | None, r: Report) -> None:
    if not words:  # bloco sem fala (vinheta, respiro): não há fala corrida para medir
        print("F9: bloco sem fala (nada a medir)")
        return
    resp = respiros_of(words, data)
    # F9: fala corrida no máximo 45 s sem um respiro de ≥ 3,5 s
    edges = [words[0]["start"]] + [x for a, b in resp for x in (a, b)] + [words[-1]["end"]]
    runs = [(edges[i], edges[i + 1]) for i in range(0, len(edges), 2)]
    longest = max(b - a for a, b in runs)
    print(f"F9: {len(resp)} respiro(s) · maior trecho de fala corrida {longest:.1f}s (máx. 45)")
    # Short (≤ 60 s, vertical) não tem respiro: pausa de 3,5 s derruba a retenção (knowledge/shorts.md)
    if words[-1]["end"] <= 60:
        return
    for a, b in runs:
        if b - a > 45:
            r.err(f"F9: {b - a:.0f}s de fala sem respiro ({a:.1f}–{b:.1f}s). Marque [respiro 5] depois do acontecimento mais forte")
    # F12: cada respiro começa com um acontecimento de som (não só o fundo)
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
    # F10: respiro nunca é silêncio: nível ≥ fala − 18 dB (alvo ~ −10, a Ampulheta fica em −9,6)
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


QUIET = {"ambient", "silence", "label", "pin", "paper", "sweep", "whoosh", "stroke"}  # sons de fundo ou de traço: não precisam furar a voz


def check_audible(voice: Path, mix: Path, fx: dict, r: Report) -> None:
    """F13: todo som de ação se ouve. Nos 0,5 s do evento, o pico do som (mix − voz, janela de 0,1 s) fica no máximo 12 dB abaixo
    da voz; sem voz, sobe ≥ 3 dB acima do fundo do segundo anterior. Medido no B01: explosões a −23 dB = inaudíveis."""
    import numpy as np
    import soundfile as sf
    v, sr = sf.read(voice)
    m, _ = sf.read(mix)
    v = v if v.ndim == 1 else v.mean(1)
    m = m if m.ndim == 1 else m.mean(1)
    n = min(len(v), len(m))
    v, m = v[:n], m[:n]
    a = float(np.dot(m, v) / (np.dot(v, v) or 1))
    res, vv = m - a * v, a * v
    db = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9) if len(x) else -180.0
    bad = []
    for e in fx["events"]:
        if e["kind"] in QUIET:
            continue
        i = int(e["t"] * sr)
        w, pre = slice(i, i + int(0.5 * sr)), slice(max(0, i - sr), max(0, i - int(0.1 * sr)))
        # pico do som: a janela de 0,1 s mais alta dentro dos 0,5 s (um estalo curto 12 dB abaixo da voz se ouve)
        seg, h = res[w], int(0.1 * sr)
        fxl = max((db(seg[j:j + h]) for j in range(0, max(1, len(seg) - h + 1), h // 2)), default=-180.0)
        vl = db(vv[w])
        ok = fxl >= vl - 12 if vl > -45 else fxl >= db(res[pre]) + 3
        if not ok:
            bad.append(f"{e['kind']}@{e['t']}s ({fxl - vl:+.0f} dB da voz)" if vl > -45 else f"{e['kind']}@{e['t']}s (some no fundo)")
    tot = sum(1 for e in fx["events"] if e["kind"] not in QUIET)
    print(f"F13: {tot - len(bad)} de {tot} sons de ação audíveis")
    if bad:
        r.err(f"F13: {len(bad)} som(ns) de ação inaudível(is): " + ", ".join(bad[:8]) + (" …" if len(bad) > 8 else ""))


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
        check_audible(Path(a.voice), Path(a.mix), fx, r)
    check_breath(words, wdata, fx, Path(a.mix) if a.mix else None, r)
    if a.asr and a.voice and a.mix:
        ref = [norm_word(w) for w in Path(a.asr).read_text(encoding="utf-8").split()]
        e_voice, e_mix = asr_error(Path(a.voice), ref), asr_error(Path(a.mix), ref)
        print(f"F8: erro de transcrição: voz sozinha {e_voice:.1%} · mix {e_mix:.1%} · diferença {(e_mix - e_voice) * 100:+.1f} p.p.")
        if e_mix - e_voice > 0.02:
            r.err(f"F8: o mix piora a transcrição em {(e_mix - e_voice) * 100:.1f} p.p. (máx. 2,0)")
    return r.finish("fx_check")


if __name__ == "__main__":
    sys.exit(main())
