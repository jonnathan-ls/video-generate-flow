#!/usr/bin/env python3
"""Mix automático voz + fundo + ações (faixas do kit: sfx_bed.wav e sfx_act.wav, de `render.mjs --sfx`).

- Fundo: cede muito à voz (sidechain forte), fica contínuo e audível nos respiros.
- Ações: ganho calculado a cada 0,1 s. Nos 0,6 s de um evento de ação, o som fica ~6 dB abaixo da voz (F13: audível
  sob a fala; F7: a voz continua ≥ 4 dB acima). Fora disso, o rabo do som fica ≥ 11 dB abaixo da voz. Sem voz, ganho cheio.
- Ganho fixo até −15,6 LUFS sem passar de −1,2 dBTP de pico. Testa 2 níveis de fundo (0,3 e 0,2) e fica com o que passa F7/F10/F13; no empate, o fundo mais baixo.
Uso: mix_auto.py voz.wav sfx_bed.wav sfx_act.wav sfx.events.json saida.wav
Salva também as camadas do mix escolhido em <pasta da saída>/camadas/ (voz, fundo, acoes): a mixagem do filme
(pipeline/audio/mixagem.py) ajusta volume por camada sem refazer som nem imagem.
"""
from __future__ import annotations

import contextlib, io, json, os, shutil, subprocess, sys, tempfile
from pathlib import Path

import numpy as np
import soundfile as sf

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "validate"))
import fx_check  # noqa: E402
from common import Report  # noqa: E402

HOP = 0.05
# equalização dos efeitos (fundo e ações; a voz não passa por aqui): tira o grave sujo, abre espaço para a voz
# na presença (2,8 kHz) e amacia o agudo áspero de plim/tick (nota do usuário, 2026-11-23)
# 2026-11-23 (nota do usuário: "explosão, helicóptero, tanque, navio quase não ouço"). Medido no Vietnã: efeitos principais
# 21 dB sob a voz e o F13 já falhava (7 de 19 ações inaudíveis no B04). Agora: a faixa da fala (1 e 2,8 kHz) sai dos efeitos
# e o grave sobe, então explosão/motor ficam fortes sem cobrir a voz (o F7 mede só 200–4000 Hz); fundo cede menos.
# Medido no B04: efeitos principais −21 → ~−8 dB da voz, F7 ok. Variáveis MIX_* servem para testar outro ajuste.
FX_EQ = os.environ.get("MIX_EQ", "highpass=f=40,equalizer=f=1000:t=o:w=1.5:g=-7,equalizer=f=2800:t=o:w=1.2:g=-8,lowshelf=f=160:g=5,highshelf=f=7000:g=-2")
WIN = float(os.environ.get("MIX_WIN", "1.2"))          # janela de um som de ação depois do evento (s)
FAR = float(os.environ.get("MIX_FAR", "-7"))
SC = os.environ.get("MIX_SC", "threshold=0.01:ratio=5:attack=10:release=250")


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


def level_act(voz, act, sr, fx, out, base=1.0, near=-6.0, far=None, boost=14.0):
    far = FAR if far is None else far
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
            ev |= (t >= e["t"]) & (t <= e["t"] + WIN)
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
    # bloco sem fala (vinheta): a voz não serve de referência (−70 LUFS derrubava as ações a −56 dB); o teto do mix() cuida do pico
    if vi > -60:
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
    fc = (f"[1:a]volume={gb},{FX_EQ}[b];[b][0:a]sidechaincompress={SC}:makeup=1:mix=1[bd]")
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
    if n / sr < 12:
        # bloco curto (cartão ~6 s): o loudnorm do render_check lê ~0,5 dB abaixo do ebur128 (-16,2 contra -15,7 medidos no CP1); alvo sobe para caber no -14 ±2
        lufs = max(lufs, -14.6)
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
    G = 10 ** (gain / 20)
    if np.abs(v).max() < 1e-4:
        # bloco sem fala (vinheta): só pancadas curtas, o pico trava o volume (-18,5 LUFS medido); limitador rápido leva ao alvo
        sf.write(tmp / "pre3.wav", y * 10 ** ((lufs - li) / 20), sr, subtype="FLOAT")
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(tmp / "pre3.wav"), "-af",
                        f"alimiter=limit={10 ** ((tpk - 0.8) / 20):.4f}:attack=2:release=60:level=0:latency=1", "-c:a", "pcm_f32le", str(tmp / "lim.wav")], check=True)
        y, _ = sf.read(tmp / "lim.wav"); y = st(y)[:n]; G = 1.0
        env = env * 0 + 1
    elif lufs - li > tpk - tp + 1.0:
        # pico da voz trava o volume (bloco curto, ex. cartão: -16,7 LUFS medido, fora do alvo -14 ±2);
        # limitador rápido só nos picos (lookahead 5 ms), no máximo o que falta para o alvo
        sf.write(tmp / "pre3.wav", y * 10 ** ((lufs - li) / 20), sr, subtype="FLOAT")
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(tmp / "pre3.wav"), "-af",
                        f"alimiter=limit={10 ** ((tpk - 0.8) / 20):.4f}:attack=5:release=50:level=0:latency=1", "-c:a", "pcm_f32le", str(tmp / "lim.wav")], check=True)
        y, _ = sf.read(tmp / "lim.wav"); y = st(y)[:n]; G = 10 ** ((lufs - li) / 20)
        v = v * 1.0; y = y / G  # camadas abaixo saem com o mesmo ganho; o limitador só toca o pico da soma
    sf.write(out, y * G, sr, subtype="PCM_24")
    # camadas: voz + fundo + acoes = saída (antes do arredondamento em 24 bits); a mixagem do filme parte delas
    cam = Path(str(out) + ".camadas"); cam.mkdir(exist_ok=True)
    sf.write(cam / "voz.wav", v * G, sr, subtype="FLOAT")
    sf.write(cam / "fundo.wav", bd[:n] * env[:, None] * G, sr, subtype="FLOAT")
    sf.write(cam / "acoes.wav", ac[:n] * env[:, None] * G, sr, subtype="FLOAT")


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
    for near in [float(x) for x in os.environ.get("MIX_NEAR", "-2,-4").split(",")]:
        lv = tmp / f"act_{near}.wav"
        level_act(voz, act, sr, fx, str(lv), near=near)
        for gb in [float(x) for x in os.environ.get("MIX_BED", "0.5,0.4,0.3").split(",")]:
            f = tmp / f"m_{near}_{gb}.wav"
            mix(voz, bed, str(lv), str(f), gb)
            r, txt = score(voz, f, fx, words)
            ok = int(txt.split("F13: ")[1].split(" de ")[0]) if "F13: " in txt else 0
            print(f"  ação {near:+.0f} dB da voz · fundo {gb}: {len(r.errors)} erro(s) · {ok} ações audíveis")
            for e in r.errors:
                print("     ", e[:150])
            key = (-len(r.errors), ok, -gb)   # empate: fundo mais baixo
            if best is None or key > best[0]:
                best = (key, f, (near, gb), txt)
    shutil.move(str(best[1]), out)
    cam = Path(out).with_name("camadas")
    if cam.exists():
        shutil.rmtree(cam)
    shutil.move(str(best[1]) + ".camadas", cam)
    print(best[3])
    print(f"escolhido: ação {best[2][0]:+.0f} dB · fundo {best[2][1]} -> {out}")
    print(f"GATE som: {-best[0][0]} erro(s)" + ("" if best[0][0] == 0 else "  <-- REVISAR"))
    return 0


if __name__ == "__main__":
    sys.exit(main())
