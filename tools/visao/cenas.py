#!/usr/bin/env python3
"""Acha os cortes de um vídeo com PySceneDetect (BSD-3) e, opcional, separa cada tomada num arquivo.

Para que serve: medir o ritmo de corte de uma referência (complementa o ffmpeg scdet do ref_analyze.py, que
erra em fusões lentas: o detector adaptativo compara cada quadro com a média dos vizinhos), quebrar um
filme de arquivo de domínio público em tomadas para escolher trechos, conferir o ritmo do nosso próprio corte.
É análise leve de vídeo (decodifica e compara quadros pequenos); o corte das tomadas usa NVENC.

Uso: tools/ambientes/ferramentas/bin/python tools/visao/cenas.py video.mp4 cenas.json [--corta pasta/]
Saída: {"fps", "duracao_s", "tomadas": [{"i", "inicio", "fim", "dur"}], "media_s", "mediana_s"}
"""
from __future__ import annotations

import argparse
import json
import statistics
import subprocess
import sys
from pathlib import Path


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("video"); ap.add_argument("saida"); ap.add_argument("--corta")
    a = ap.parse_args(argv)
    from scenedetect import AdaptiveDetector, detect, open_video
    v = open_video(a.video)
    cenas = detect(a.video, AdaptiveDetector(), show_progress=False)
    if not cenas:  # vídeo sem corte: uma tomada só
        cenas = [(v.base_timecode, v.base_timecode + v.duration)]
    tom = [{"i": i, "inicio": round(s.get_seconds(), 3), "fim": round(e.get_seconds(), 3),
            "dur": round(e.get_seconds() - s.get_seconds(), 3)} for i, (s, e) in enumerate(cenas)]
    durs = [t["dur"] for t in tom]
    Path(a.saida).write_text(json.dumps({"fps": round(float(v.frame_rate), 3), "duracao_s": round(v.duration.get_seconds(), 2), "tomadas": tom,
                                         "media_s": round(statistics.mean(durs), 2),
                                         "mediana_s": round(statistics.median(durs), 2)}, ensure_ascii=False, indent=1))
    if a.corta:
        p = Path(a.corta); p.mkdir(parents=True, exist_ok=True)
        for t in tom:
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", str(t["inicio"]), "-to", str(t["fim"]), "-i", a.video,
                            "-c:v", "h264_nvenc", "-preset", "p5", "-cq", "19", "-c:a", "aac", str(p / f"tomada_{t['i']:03d}.mp4")],
                           check=True)
    print(f"{len(tom)} tomadas · média {statistics.mean(durs):.2f} s · mediana {statistics.median(durs):.2f} s → {a.saida}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
