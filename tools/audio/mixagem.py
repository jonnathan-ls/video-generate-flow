#!/usr/bin/env python3
"""Mixagem do filme em camadas: muda música e volume de efeitos sem refazer imagem nem som dos blocos.

uso: tools/ambientes/principal/bin/python tools/audio/mixagem.py <mixagem.json>

Entradas (tudo já salvo):
- render/<filme.txt>: ordem dos blocos (os .mp4 de cada bloco). Só a imagem deles é usada (cópia, sem re-render).
- blocos/<ID>/camadas/{voz,fundo,acoes}.wav: camadas do mix escolhido pelo mix_auto (gates F7/F13 já passados).
  Bloco sem camadas (vinheta, ponte, gancho antigo) entra com o áudio do próprio .mp4, como camada "outros".
- mixagem.json: ajustes ({de, ate, camada, db | mudo}), música por capítulo, nível da música.
  `de`/`ate` aceitam segundos do filme ou o nome do bloco: "B01" (início do bloco), "B01:fim", "B01+2.5".
  Com nome de bloco, inserir ou trocar um bloco (ex.: cartão de capítulo) não desalinha a música.
  `entrada`/`saida` (s) na parte: fade próprio no ponto exato; 0.3 = corte seco no cartão de capítulo.

Música: cada parte pega um trecho de uma faixa (`faixa`, `ini`), com fade de `cruzamento` s. O nível NÃO é só LUFS
igual para todas: depois do ducking, mede voz − música nas janelas de fala de cada capítulo e corrige cada parte
até chegar em `gap` dB (padrão do arquivo, ou o da parte). Assim um trecho com mais médios (onde a voz mora) não
fica "mais alto" que os outros. Final: −15,6 LUFS, limiter sobreamostrado uma vez só, vídeo copiado.
Tempo medido (Vietnã, 11:27): ver knowledge/tempos.md.
"""
from __future__ import annotations

import json, re, subprocess, sys, tempfile, time
from pathlib import Path

import numpy as np
import soundfile as sf

SR = 48000
ALVO_FINAL = -15.6
JAN = 0.4          # janela de medida (s)


def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True, stdin=subprocess.DEVNULL)
    if r.returncode:
        sys.exit(" ".join(map(str, cmd))[:300] + "\n" + r.stderr[-2000:])
    return r.stderr


def dur(f):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)],
                                capture_output=True, text=True).stdout)


def ler(f, ss=None, t=None, af=None):
    """qualquer áudio -> float32 estéreo 48 kHz"""
    cmd = ["ffmpeg", "-nostdin", "-v", "error"]
    if ss is not None:
        cmd += ["-ss", f"{ss:.3f}"]
    if t is not None:
        cmd += ["-t", f"{t:.3f}"]
    cmd += ["-i", str(f), "-vn"]
    if af:
        cmd += ["-af", af]
    cmd += ["-ac", "2", "-ar", str(SR), "-f", "f32le", "-"]
    r = subprocess.run(cmd, capture_output=True)
    if r.returncode:
        sys.exit(r.stderr.decode()[-1500:])
    return np.frombuffer(r.stdout, np.float32).reshape(-1, 2).astype(np.float64)


def lufs(x, tmp):
    p = tmp / "lufs.wav"
    sf.write(p, x, SR, subtype="FLOAT")
    err = run(["ffmpeg", "-nostats", "-i", str(p), "-af", "ebur128=peak=true", "-f", "null", "-"])
    tail = err[err.rfind("Summary"):]
    return float(re.search(r"I:\s+(-?[\d.]+) LUFS", tail).group(1)), float(re.search(r"Peak:\s+(-?[\d.]+) dBFS", tail).group(1))


def janelas_db(x):
    w = int(JAN * SR)
    k = len(x) // w
    return 10 * np.log10(np.mean(x[:k * w].reshape(k, w, -1) ** 2, axis=(1, 2)) + 1e-12)


def colar(dst, src, off):
    a = int(round(off * SR))
    n = min(len(src), len(dst) - a)
    if n > 0:
        dst[a:a + n] += src[:n]


def rampa(n, de, ate, ganho_db, r=0.05):
    """envelope de ganho com rampas de r s"""
    t = np.arange(n) / SR
    g = np.ones(n)
    alvo = 0.0 if ganho_db is None else 10 ** (ganho_db / 20)
    dentro = np.clip(np.minimum((t - de) / r + 1, (ate - t) / r + 1), 0, 1)
    return g + (alvo - 1) * dentro


def main(mapa):
    T0 = time.time()
    mapa = Path(mapa).resolve()
    m = json.loads(mapa.read_text())
    raiz = mapa
    while not (raiz / ".git").exists() and raiz != raiz.parent:
        raiz = raiz.parent
    render, blocos = raiz / m["render"], raiz / m["blocos"]
    tmp = Path(tempfile.mkdtemp(prefix="mixagem_"))

    # 1. camadas do filme
    lista = [l.split("'")[1] for l in (render / "filme.txt").read_text().splitlines() if l.startswith("file")]
    dd = [dur(render / f) for f in lista]
    total = sum(dd)
    N = int(round(total * SR))
    cam = {c: np.zeros((N, 2)) for c in ("voz", "fundo", "acoes", "outros")}
    off = 0.0
    ini_b, fim_b = {}, {}
    for f, d in zip(lista, dd):
        ini_b[Path(f).stem], fim_b[Path(f).stem] = off, off + d
        off += d

    def pos(v):
        if not isinstance(v, str):
            return float(v)
        b, _, extra = v.partition("+")
        if b.endswith(":fim"):
            return fim_b[b[:-4]] + float(extra or 0)
        return ini_b[b] + float(extra or 0)

    off = 0.0
    for f, d in zip(lista, dd):
        ID = Path(f).stem
        pasta = blocos / ID / "camadas"
        if (pasta / "voz.wav").exists():
            for c in ("voz", "fundo", "acoes"):
                colar(cam[c], ler(pasta / f"{c}.wav", t=d), off)
            tipo = "camadas"
        else:
            colar(cam["outros"], ler(render / f, t=d), off)
            tipo = "áudio do .mp4"
        print(f"{ID:4s} {off:7.2f}-{off + d:7.2f}s  {tipo}")
        off += d

    # 2. ajustes por tempo
    # camada "efeitos" = fundo + acoes
    for a in m.get("ajustes", []):
        a = dict(a, de=pos(a["de"]), ate=pos(a["ate"]))
        db = None if a.get("mudo") else a.get("db", 0)
        g = rampa(N, a["de"], a["ate"], db)
        for c in (["fundo", "acoes"] if a["camada"] == "efeitos" else [a["camada"]]):
            cam[c] *= g[:, None]
        print(f"ajuste {a['camada']} {a['de']}-{a['ate']}s {'mudo' if db is None else f'{db:+g} dB'}  {a.get('nota', '')}")
    filme = cam["voz"] + cam["fundo"] + cam["acoes"] + cam["outros"]
    del cam
    sf.write(tmp / "filme.wav", filme, SR, subtype="FLOAT")

    # 3. música por capítulo, nivelada pela distância da voz
    mu = m["musica"]
    pasta_mu = raiz / mu["pasta"]
    xf = mu.get("cruzamento", 2.5)
    duck = mu.get("ducking", "threshold=0.06:ratio=4:attack=20:release=500")
    F = janelas_db(filme)
    fala = F > np.percentile(F, 40)
    partes = []
    for p in mu["partes"]:
        p = dict(p, de=pos(p["de"]), ate=pos(p.get("ate", total)))
        # entrada/saida (s): fade próprio, começando/terminando no ponto exato (corte seco no cartão de capítulo)
        fin = p.get("entrada", xf) if p["de"] > 0 else 1.0
        fout = p.get("saida", xf)
        de = p["de"] if "entrada" in p or p["de"] == 0 else max(0.0, p["de"] - xf / 2)
        ate = p["ate"] if "saida" in p else min(total, p["ate"] + xf / 2)
        pre = "acompressor=threshold=0.05:ratio=4:attack=50:release=800:makeup=4" if p.get("comprimir") else None
        x = ler(pasta_mu / p["faixa"], ss=p["ini"], t=ate - de, af=pre)
        n = len(x)
        env = np.minimum(np.minimum(np.arange(n) / (fin * SR), 1), np.minimum((n - np.arange(n)) / (fout * SR), 1))
        x = x * env[:, None]
        li, _ = lufs(x, tmp)
        partes.append(dict(p=p, de=de, ate=ate, x=x, ganho=mu.get("alvo", -31) - li))

    def montar():
        cama = np.zeros((N, 2))
        for q in partes:
            colar(cama, q["x"] * 10 ** (q["ganho"] / 20), q["de"])
        sf.write(tmp / "cama.wav", cama, SR, subtype="FLOAT")
        run(["ffmpeg", "-y", "-v", "error", "-i", str(tmp / "filme.wav"), "-i", str(tmp / "cama.wav"), "-filter_complex",
             f"[1:a][0:a]sidechaincompress={duck}[d]", "-map", "[d]", "-c:a", "pcm_f32le", str(tmp / "duck.wav")])
        d, _ = sf.read(tmp / "duck.wav")
        return d[:N]

    for it in range(3):
        d = montar()
        D = janelas_db(d)
        k = min(len(F), len(D))
        for q in partes:
            a, b = int(q["p"]["de"] / JAN), min(int(q["p"]["ate"] / JAN), k)
            sel = fala[a:b] & (D[a:b] > -80)
            q["gap"] = float(np.median((F[a:b] - D[a:b])[sel])) if sel.any() else float("nan")
            q["perto"] = float(np.percentile((F[a:b] - D[a:b])[sel], 10)) if sel.any() else float("nan")
        erro = [q["p"].get("gap", mu["gap"]) - q["gap"] for q in partes]
        if it == 2 or max(abs(e) for e in erro if e == e) < 0.5:
            break
        for q, e in zip(partes, erro):
            if e == e:
                q["ganho"] -= e
    for q in partes:
        p = q["p"]
        print(f"{p['parte'][:42]:42s} {p['faixa']:22s} trecho {p['ini']:5.0f}-{p['ini'] + q['ate'] - q['de']:5.0f}s  "
              f"voz−música {q['gap']:4.1f} dB (10% mais perto {q['perto']:4.1f})")

    # 4. final
    y = filme + d
    li, _ = lufs(y, tmp)
    sf.write(tmp / "pre.wav", y * 10 ** ((ALVO_FINAL - li) / 20), SR, subtype="FLOAT")
    run(["ffmpeg", "-y", "-v", "error", "-i", str(tmp / "pre.wav"), "-af",
         "aresample=192000,alimiter=limit=0.76:level=false:attack=1:release=50,aresample=48000", "-c:a", "pcm_f32le", str(tmp / "mix.wav")])
    video = render / "filme_video.mp4"
    if not video.exists() or video.stat().st_mtime < max((render / f).stat().st_mtime for f in lista):
        run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", str(render / "filme.txt"), "-an", "-c:v", "copy", str(video)])
    saida = render / m.get("saida", "filme_final.mp4")
    run(["ffmpeg", "-y", "-v", "error", "-i", str(video), "-i", str(tmp / "mix.wav"), "-map", "0:v", "-map", "1:a", "-c:v", "copy",
         "-c:a", "aac", "-b:a", "256k", "-shortest", "-movflags", "+faststart", str(saida)])
    err = run(["ffmpeg", "-nostats", "-i", str(saida), "-af", "ebur128=peak=true", "-f", "null", "-"])
    tail = err[err.rfind("Summary"):]
    print(f"final: {re.search(r'I:\s+(-?[\d.]+) LUFS', tail).group(1)} LUFS, pico {re.search(r'Peak:\s+(-?[\d.]+) dBFS', tail).group(1)} dBFS"
          f" -> {saida}  ({time.time() - T0:.0f} s)")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
