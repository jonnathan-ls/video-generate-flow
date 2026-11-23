#!/usr/bin/env python3
"""Mix automático voz + fundo + ações (faixas do kit: sfx_bed.wav e sfx_act.wav, de `render.mjs --sfx`).

- Fundo: cede muito à voz (sidechain forte), fica contínuo e audível nos respiros.
- Ações: ganho calculado a cada 0,1 s. Nos 0,6 s de um evento de ação, o som fica ~6 dB abaixo da voz (F13: audível
  sob a fala; F7: a voz continua ≥ 4 dB acima). Fora disso, o rabo do som fica ≥ 11 dB abaixo da voz. Sem voz, ganho cheio.
- Ganho fixo até −15,6 LUFS sem passar de −1,2 dBTP de pico. Testa 2 níveis de fundo (0,3 e 0,2) e fica com o que passa F7/F10/F13; no empate, o fundo mais baixo.
Uso: mix_auto.py voz.wav sfx_bed.wav sfx_act.wav sfx.events.json saida.wav
"""
from __future__ import annotations

import contextlib, io, json, subprocess, sys, tempfile
from pathlib import Path

import numpy as np
import soundfile as sf

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "validate"))
import fx_check  # noqa: E402
from common import Report  # noqa: E402

HOP = 0.05
# equalização dos efeitos (fundo e ações; a voz não passa por aqui): tira o grave sujo, abre espaço para a voz
# na presença (2,8 kHz) e amacia o agudo áspero de plim/tick (nota do usuário, 2026-11-23)
FX_EQ = "highpass=f=60,equalizer=f=2800:t=o:w=1.2:g=-4,highshelf=f=7000:g=-3"


def band(x, sr, lo=200.0, hi=4000.0):
    X = np.fft.rfft(x, axis=0)
    f = np.fft.rfftfreq(len(x), 1 / sr)
    X[(f < lo) | (f > hi)] = 0
    return np.fft.irfft(X, len(x), axis=0)


def level(x, sr, win=0.1):
    """nível (RMS, linear) em janelas de `win` s, a cada HOP s."""
    h, w = int(HOP * sr), int(win * sr)
    k = len(x) // h
    p = np.pad(x ** 2, (0, w))
    c = np.concatenate([[0], np.cumsum(p)])
    i = np.arange(k) * h
    return np.sqrt((c[i + w] - c[i]) / w)


def level_act(voz, act, sr, fx, out, base=1.0, near=-6.0, far=-13.0, boost=14.0):
    v, _ = sf.read(voz)
    a, _ = sf.read(act)
    v = v if v.ndim == 1 else v.mean(1)
    a2 = a if a.ndim == 2 else a[:, None]
    n = min(len(v), len(a2))
    v, a2 = v[:n], a2[:n]
    am = a2.mean(1)
    # F7 olha a faixa da voz (0,1 s); F13 olha o som inteiro (0,5 s)
    # o canal mais alto manda (som com pan cai mais num lado; o F7 mede um canal só)
    vb = level(band(v, sr), sr)
    ab = np.max([level(band(a2[:, c], sr), sr) for c in range(a2.shape[1])], axis=0)
    v5, a5 = level(v, sr, 0.5), level(am, sr, 0.5)
    k = len(vb)
    t = np.arange(k) * HOP
    speech = vb > 0.05 * vb.max()
    ev = np.zeros(k, bool)
    for e in fx["events"]:
        if e["kind"] not in fx_check.QUIET:
            ev |= (t >= e["t"]) & (t <= e["t"] + 0.5)
    db = lambda x: 10 ** (x / 20)
    g = np.full(k, base)
    # teto da faixa da voz (F7): voz ≥ 4 dB acima na ação, ≥ 11 dB fora dela
    cap = np.where(ev, vb * db(-6.0), vb * db(far)) / (ab + 1e-9)
    # alvo de audibilidade (F13): ação a `near` dB da voz em 0,5 s, com reforço máximo de `boost` dB
    want = np.minimum(v5 * db(near) / (a5 + 1e-9), base * db(boost))
    g = np.where(speech & ev, np.minimum(want, cap), g)
    g = np.where(speech & ~ev, np.minimum(base, cap), g)
    # suaviza: ataque rápido para baixar (não deixa passar), soltura de 0,2 s
    for i in range(1, k):
        if g[i] > g[i - 1]:
            g[i] = min(g[i], g[i - 1] * db(6 * HOP / 0.2 * 1.0) if g[i - 1] > 0 else g[i])
    for i in range(k - 2, -1, -1):
        g[i] = min(g[i], g[i + 1] * db(3.0)) if not ev[i] else g[i]
    g = np.minimum.reduce([np.roll(g, s) for s in (-2, -1, 0, 1, 2)])   # janela de ±0,1 s: nada escapa entre medidas
    # teto de pico: depois do ganho final (alvo −15,6 LUFS, medido pela voz), a ação não passa de −2 dBFS
    vi, vtp = _loud(voz)
    pk_cap = 10 ** ((-2.0 - (-15.6 - vi)) / 20)
    h = int(HOP * sr)
    pk = np.array([np.abs(a2[i * h:(i + 2) * h]).max() if i * h < n else 0 for i in range(k)])
    g = np.minimum(g, pk_cap / (pk + 1e-9))
    env = np.interp(np.arange(n) / sr, t, g)
    sf.write(out, a2 * env[:, None], sr, subtype="FLOAT")


def _loud(f):
    m = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(f), "-af", "loudnorm=print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
    d = json.loads(m[m.rindex("{"):m.rindex("}") + 1])
    return float(d["input_i"]), float(d["input_tp"])


def mix(voz, bed, act_lv, out, gb, lufs=-15.6, tpk=-1.2):
    """Voz intacta. O fundo cede à voz (sidechain); fundo + ações passam por um teto de pico calculado junto com a voz,
    para o ganho final chegar a `lufs` sem passar de `tpk`. Nada comprime a voz."""
    tmp = Path(tempfile.mkdtemp())
    fc = (f"[1:a]volume={gb},{FX_EQ}[b];[b][0:a]sidechaincompress=threshold=0.002:ratio=16:attack=5:release=150:makeup=1:mix=1[bd]")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", voz, "-i", bed, "-filter_complex", fc, "-map", "[bd]", "-ar", "48000", str(tmp / "bd.wav")], check=True)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", act_lv, "-af", FX_EQ, "-ar", "48000", "-c:a", "pcm_f32le", str(tmp / "ac.wav")], check=True)
    act_lv = tmp / "ac.wav"
    v, sr = sf.read(voz)
    bd, _ = sf.read(tmp / "bd.wav")
    ac, _ = sf.read(act_lv)
    st = lambda x: x if x.ndim == 2 else np.stack([x, x], 1)
    v, bd, ac = st(v), st(bd), st(ac)
    n = min(len(v), len(bd), len(ac))
    v, fx = v[:n], bd[:n] + ac[:n]
    sf.write(tmp / "pre.wav", v + fx, sr, subtype="FLOAT")
    li, _ = _loud(tmp / "pre.wav")
    P = 10 ** ((tpk - 0.6) / 20) / 10 ** ((lufs - li) / 20)        # pico permitido antes do ganho final
    h = int(HOP * sr)
    k = n // h + 1
    vp = np.array([np.abs(v[i * h:(i + 1) * h]).max(initial=0) for i in range(k)])
    fp = np.array([np.abs(fx[i * h:(i + 1) * h]).max(initial=0) for i in range(k)])
    g = np.clip((P - vp) / (fp + 1e-9), 0.0, 1.0)
    g = np.minimum.reduce([np.roll(g, s_) for s_ in (-1, 0, 1)])
    env = np.interp(np.arange(n), np.arange(k) * h + h / 2, g)
    y = v + fx * env[:, None]
    sf.write(tmp / "pre2.wav", y, sr, subtype="FLOAT")
    li, tp = _loud(tmp / "pre2.wav")
    gain = min(lufs - li, tpk - tp)
    sf.write(out, y * 10 ** (gain / 20), sr, subtype="PCM_24")


def score(voz, out, fx, words=None):
    r = Report()
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        fx_check.check_voice(Path(voz), Path(out), r, fx)
        fx_check.check_audible(Path(voz), Path(out), fx, r)
        if words:
            fx_check.check_breath(words["words"], words, fx, Path(out), r)
    return r, buf.getvalue()


def main() -> int:
    voz, bed, act, evf, out = sys.argv[1:6]
    fx = json.loads(Path(evf).read_text())
    wf = Path(voz).with_name("words.json")
    words = json.loads(wf.read_text()) if wf.exists() else None
    tmp = Path(tempfile.mkdtemp())
    sr = sf.info(voz).samplerate
    best = None
    for near in (-6.0, -8.0):
        lv = tmp / f"act_{near}.wav"
        level_act(voz, act, sr, fx, str(lv), near=near)
        for gb in (0.3, 0.2):
            f = tmp / f"m_{near}_{gb}.wav"
            mix(voz, bed, str(lv), str(f), gb)
            r, txt = score(voz, f, fx, words)
            ok = int(txt.split("F13: ")[1].split(" de ")[0])
            print(f"  ação {near:+.0f} dB da voz · fundo {gb}: {len(r.errors)} erro(s) · {ok} ações audíveis")
            for e in r.errors:
                print("     ", e[:150])
            key = (-len(r.errors), ok, -gb)   # empate: fundo mais baixo
            if best is None or key > best[0]:
                best = (key, f, (near, gb), txt)
    Path(best[1]).replace(out)
    print(best[3])
    print(f"escolhido: ação {best[2][0]:+.0f} dB · fundo {best[2][1]} -> {out}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
