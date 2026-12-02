#!/usr/bin/env python3
"""Troca os efeitos sintetizados do kit pelos do Earshot (padrão do canal desde 2026-11-25; validado no cemitério 15 s).

O kit continua decidindo QUANDO e COM QUE FORÇA cada som toca (eventos + faixas sintetizadas). Este script só troca
o timbre: para cada evento gera o som no Earshot (licença MIT, fontes CC0; knowledge/licenses.md), põe o pico do som
no instante do evento e iguala o nível ao do som sintetizado naquele ponto (RMS em [t−0,1; t+0,25] s, teto de 1,6× o
pico original). O evento vai para a mesma faixa (ação ou fundo) onde o som sintetizado estava.

Uso (antes do mix_auto.py / mix.sh):
  earshot_sfx.py <sfx_act.wav> <sfx_bed.wav> <eventos.json> [--leito "steady heavy rain on a tarp"]
- Os originais ficam ao lado como *_sint.wav (referência de nível; rodar de novo lê deles, não dos já trocados).
- Descrição do som (inglês, o Earshot entende inglês): campo "som" do evento; sem ele, o padrão por tipo (PADRAO).
  "som": "sint" mantém o som sintetizado naquele evento.
- Leito (som contínuo do lugar): --leito ou campo "leito" no topo do JSON. Sem leito, o fundo sintetizado fica.
- "leito_env" no topo do JSON: [[t, ganho, abafado 0..1], ...] molda o leito no tempo (ex.: chuva abafada sob a lona).
- Evento com "som_dur" (s) pede um som longo; com "som_inicio": true ele começa no evento (ambiente que entra, ex.: cidade).
- Cache em media/earshot/cache: o mesmo pedido (descrição + semente) não é gerado duas vezes.
"""
from __future__ import annotations

import argparse, hashlib, json, shutil, subprocess, sys, time
from pathlib import Path

import numpy as np
import soundfile as sf

REPO = Path(__file__).resolve().parents[2]
EARSHOT = REPO / ".venv-earshot/bin/earshot"
CACHE = REPO / "media/earshot/cache"
SR = 48000
# tipo do kit -> pedido padrão. Medido no cemitério: raspar alto sob a voz incomoda; preferir pancada/terra.
PADRAO = {
    "thud": "a heavy thud on dirt", "impact": "a heavy impact with debris", "boom": "a distant explosion",
    "stamp": "a rubber stamp hitting paper", "press": "a heavy press thump", "slap": "a footstep on wet ground",
    "tock": "a hollow wooden knock", "tick": "a small clock tick", "click": "a small switch click",
    "key": "a typewriter key", "typing": "typing on a keyboard", "typebar": "a typewriter key strike",
    "pop": "a soft pop", "whoosh": "a low dark whoosh", "swish": "a quick cloth swish", "riser": "a rising tension swell",
    "paper": "paper rustle", "tape": "tape being pulled", "stroke": "a pencil stroke on paper",
    "ding": "a small bell ding", "bell": "a small bell ding", "glitch": "a short digital glitch",
    "shutter": "a camera shutter", "erase": "an eraser rubbing paper", "crash": "a building collapsing with rubble", "rumble": "a deep earth rumble",
}
PULA = {"ambient", "silence", "label", "pin", "sweep"}   # marcas sem som próprio a trocar (ou som de interface do kit)


def load(f: Path) -> np.ndarray:
    x, sr = sf.read(str(f), always_2d=True)
    x = x.mean(1)
    if sr != SR:
        import soxr
        x = soxr.resample(x, sr, SR)
    return x


def make(want: str, seed: int, dur: float | None = None) -> tuple[Path, dict]:
    key = hashlib.sha1(f"{want}|{seed}|{dur}".encode()).hexdigest()[:16]
    wav, meta = CACHE / f"{key}.wav", CACHE / f"{key}.json"
    if wav.exists() and meta.exists():
        return wav, json.loads(meta.read_text())
    CACHE.mkdir(parents=True, exist_ok=True)
    cmd = [str(EARSHOT), "make", want, "--seed", str(seed), "-o", str(wav), "--json"]
    if dur:
        cmd += ["--dur", f"{dur:g}"]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        raise SystemExit(f"earshot falhou em '{want}': {r.stderr.strip()[-400:]}")
    j = json.loads(r.stdout)
    tk = j["takes"][0]
    m = {"want": want, "sound": j.get("sound"), "peak_s": tk["peak_s"], "dur_s": tk["dur_s"]}
    meta.write_text(json.dumps(m))
    return wav, m


def digest(f: Path) -> str:
    return hashlib.sha1(f.read_bytes()).hexdigest()


def rms(v: np.ndarray) -> float:
    return float(np.sqrt(np.mean(v ** 2))) if len(v) else 0.0


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("act"); ap.add_argument("bed"); ap.add_argument("eventos")
    ap.add_argument("--leito", default=None)
    a = ap.parse_args()
    act_f, bed_f = Path(a.act), Path(a.bed)
    sint = {p: p.with_name(p.stem + "_sint.wav") for p in (act_f, bed_f)}
    # *_sint.wav é renovado quando o kit gerou faixa nova (o arquivo atual não é o que este script escreveu)
    marca = act_f.with_name(act_f.stem + ".earshot.json")
    feitos = json.loads(marca.read_text()) if marca.exists() else {}
    for p, s in sint.items():
        if not s.exists() or feitos.get(p.name) != digest(p):
            shutil.copy2(p, s)
    oa, ob = load(sint[act_f]), load(sint[bed_f])
    N = max(len(oa), len(ob))
    oa, ob = np.pad(oa, (0, N - len(oa))), np.pad(ob, (0, N - len(ob)))
    js = json.loads(Path(a.eventos).read_text())
    leito = a.leito or js.get("leito")
    t0 = time.time()
    act, bg = np.zeros(N), np.zeros(N)
    keep_a, keep_b = np.zeros(N, bool), np.zeros(N, bool)   # trechos onde o som sintetizado fica ("som": "sint")
    seen: dict[str, int] = {}
    rep = []
    for i, e in enumerate(js["events"]):
        want = e.get("som") or PADRAO.get(e["kind"])
        if e["kind"] in PULA and not e.get("som"):
            continue
        a0, b0 = int(max(e["t"] - 0.1, 0) * SR), int(min(e["t"] + 0.25, N / SR) * SR)
        if b0 <= a0:
            continue
        pa, pb = np.abs(oa[a0:b0]).max(), np.abs(ob[a0:b0]).max()
        if max(pa, pb) < 1e-3:
            continue                                         # o kit não tocou nada ali (filtro de densidade): fica mudo
        isact = pa >= 1e-3
        if want == "sint" or not want:
            (keep_a if isact else keep_b)[a0:min(N, a0 + int(1.2 * SR))] = True
            rep.append((e["t"], e["kind"], "sintetizado", "acao" if isact else "fundo", ""))
            continue
        s = seen.get(want, 0); seen[want] = s + 1
        f, m = make(want, s, e.get("som_dur"))
        x = load(f)
        ref = oa if isact else ob
        pref = np.abs(ref[a0:b0]).max()
        pk = int(m["peak_s"] * SR)
        xa = x[max(pk - int(0.1 * SR), 0): pk + int(0.25 * SR)]
        g = min(rms(ref[a0:b0]) / max(rms(xa), 1e-9), 1.6 * pref / max(np.abs(x).max(), 1e-9))
        g *= float(e.get("som_ganho", 1.0))
        st = int(e["t"] * SR) - pk
        y = x * g
        if e.get("som_inicio"):                              # ambiente longo: começa no evento, com entrada suave
            st = int(e["t"] * SR); fi = min(len(y), int(1.5 * SR)); y[:fi] *= np.linspace(0, 1, fi)
        if st < 0:
            y, st = y[-st:], 0
        y = y[: N - st].copy()
        fade = min(len(y), int(0.03 * SR))
        if fade:
            y[-fade:] *= np.linspace(1, 0, fade)
        (act if isact else bg)[st: st + len(y)] += y
        rep.append((e["t"], e["kind"], m["sound"], "acao" if isact else "fundo", f"{20 * np.log10(pref + 1e-9):.1f} dBFS"))
    act[keep_a] += oa[keep_a]
    if leito:
        dur = N / SR
        f, m = make(leito, 0, min(dur, 30.0))
        r = load(f)
        if len(r) < N:                                       # leito mais curto que o bloco: repete com emenda de 1 s
            xf = int(SR); out = r.copy()
            while len(out) < N:
                k = min(xf, len(r), len(out))
                out[-k:] = out[-k:] * np.linspace(1, 0, k) + r[:k] * np.linspace(0, 1, k)
                out = np.concatenate([out, r[k:]])
            r = out
        r = r[:N]
        # nível: o do fundo sintetizado nos trechos sem evento (mediana de janelas de 1 s)
        w = SR
        lv = [rms(ob[j:j + w]) for j in range(0, N - w + 1, w)] or [rms(ob)]
        lr = [rms(r[j:j + w]) for j in range(0, N - w + 1, w)] or [rms(r)]
        gl = float(np.median(lv)) / max(float(np.median(lr)), 1e-9)
        env = js.get("leito_env")                            # [[t, ganho, abafado 0..1], ...]: chuva abafada sob a lona etc.
        if env:
            tt = np.arange(N) / SR; ts = [k[0] for k in env]
            ge = np.interp(tt, ts, [k[1] for k in env]); ab = np.interp(tt, ts, [k[2] if len(k) > 2 else 0 for k in env])
            if ab.max() > 0:
                from scipy.signal import butter, lfilter
                b_, a_ = butter(2, 500 / (SR / 2)); lp = lfilter(b_, a_, r)
                r = r * (1 - ab) + lp * ab * 1.6
            r = r * ge
        bg += r * gl
        bg[keep_b] += ob[keep_b]
        rep.append((0, "leito", m["sound"], "fundo", f"ganho {gl:.2f}"))
    else:
        bg += ob                                             # sem leito: fundo sintetizado inteiro fica
        print("aviso: sem leito; o fundo sintetizado ficou (passe --leito \"<som do lugar em inglês>\")")
    for name, v, f in (("acao", act, act_f), ("fundo", bg, bed_f)):
        sf.write(str(f), np.stack([v, v], 1).clip(-1, 1), SR, subtype="PCM_16")
    marca.write_text(json.dumps({f.name: digest(f) for f in (act_f, bed_f)}))
    for x in rep:
        print(*x, sep="\t")
    print(f"earshot: {len(rep)} sons trocados em {time.time() - t0:.1f} s -> {act_f.name}, {bed_f.name} (originais *_sint.wav)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
