#!/usr/bin/env python3
"""Põe música por parte do vídeo, seguindo um mapa JSON (ver skill audio).

uso: python3 pipeline/audio/music_map.py <filme.mp4> <musica.json> <saida.mp4>

Cada parte: faixa, de/ate (tempo do filme), ini (início dentro da faixa), alvo (LUFS opcional),
comprimir (opcional, para faixa clássica muito dinâmica). A música entra e sai com fade de
`cruzamento` s, fica sob o som do filme com ducking, e o áudio final passa uma vez só pela
normalização linear (-15,6 LUFS) com limiter sobreamostrado. O vídeo é copiado sem re-render.
Salva também <saida>_musica.wav (só a música) para conferência.
"""
import json, re, subprocess, sys, tempfile
from pathlib import Path

ALVO_FINAL = -15.6


def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode:
        sys.exit(r.stderr[-2000:])
    return r.stderr


def lufs(path_or_args):
    args = path_or_args if isinstance(path_or_args, list) else ["-i", str(path_or_args)]
    err = run(["ffmpeg", "-nostats", *args, "-af", "ebur128=peak=true", "-f", "null", "-"])
    tail = err[err.rfind("Summary"):]
    return float(re.search(r"I:\s+(-?[\d.]+) LUFS", tail).group(1)), float(re.search(r"Peak:\s+(-?[\d.]+) dBFS", tail).group(1))


def main(filme, mapa, saida):
    m = json.loads(Path(mapa).read_text())
    raiz = Path(mapa).resolve()
    while not (raiz / ".git").exists() and raiz != raiz.parent:
        raiz = raiz.parent
    pasta = raiz / m["pasta"]
    xf = m.get("cruzamento", 2.5)
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", filme],
                               capture_output=True, text=True).stdout)
    tmp = Path(tempfile.mkdtemp(prefix="music_map_"))
    segs = []
    for i, p in enumerate(m["partes"]):
        de = max(0.0, p["de"] - (xf / 2 if p["de"] > 0 else 0))
        ate = min(dur, p["ate"] + xf / 2)
        d = ate - de
        pre = "aresample=48000,aformat=channel_layouts=stereo"
        if p.get("comprimir"):
            pre += ",acompressor=threshold=0.05:ratio=4:attack=50:release=800:makeup=4"
        bruto = tmp / f"s{i}_bruto.wav"
        run(["ffmpeg", "-y", "-v", "error", "-ss", str(p["ini"]), "-t", f"{d:.3f}", "-i", str(pasta / p["faixa"]), "-af", pre, str(bruto)])
        i_lufs, _ = lufs(bruto)
        ganho = p.get("alvo", m["alvo"]) - i_lufs
        fin = xf if p["de"] > 0 else 1.0
        seg = tmp / f"s{i}.wav"
        run(["ffmpeg", "-y", "-v", "error", "-i", str(bruto), "-af",
             f"volume={ganho:.2f}dB,afade=t=in:d={fin},afade=t=out:st={d - xf:.3f}:d={xf},adelay={int(de * 1000)}:all=1", str(seg)])
        segs.append(seg)
        print(f"{p['parte'][:40]:40s} {p['faixa']:24s} {de:6.1f}-{ate:6.1f}s  ganho {ganho:+.1f} dB")
    cama = Path(str(saida).rsplit(".", 1)[0] + "_musica.wav")
    ins = sum([["-i", str(s)] for s in segs], [])
    run(["ffmpeg", "-y", "-v", "error", *ins, "-filter_complex",
         f"amix=inputs={len(segs)}:duration=longest:normalize=0,apad=whole_dur={dur:.3f},atrim=0:{dur:.3f}[a]", "-map", "[a]", str(cama)])
    duck = ("[0:a]aresample=48000,aformat=channel_layouts=stereo,asplit=2[f][c];"
            f"[1:a][c]sidechaincompress={m.get('ducking', 'threshold=0.06:ratio=4:attack=20:release=500')}[d];"
            "[f][d]amix=inputs=2:duration=first:normalize=0")
    cru = tmp / "mix_bruto.wav"
    run(["ffmpeg", "-y", "-v", "error", "-i", filme, "-i", str(cama), "-filter_complex", duck + "[a]", "-map", "[a]", "-c:a", "pcm_f32le", str(cru)])
    i_mix, _ = lufs(cru)
    g = ALVO_FINAL - i_mix
    fim = tmp / "mix.wav"
    run(["ffmpeg", "-y", "-v", "error", "-i", str(cru), "-af",
         f"volume={g:.2f}dB,aresample=192000,alimiter=limit=0.76:level=false,aresample=48000", str(fim)])
    run(["ffmpeg", "-y", "-v", "error", "-i", filme, "-i", str(fim), "-map", "0:v", "-map", "1:a", "-c:v", "copy",
         "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", saida])
    i_fin, pk = lufs(saida)
    print(f"final: {i_fin} LUFS, pico {pk} dBFS ({saida})")


if __name__ == "__main__":
    if len(sys.argv) != 4:
        sys.exit(__doc__)
    main(*sys.argv[1:])
