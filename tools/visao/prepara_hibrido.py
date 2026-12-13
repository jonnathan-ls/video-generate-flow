#!/usr/bin/env python3
"""Prepara materiais reais para o estilo híbrido na GPU em uma chamada única (tools/ambientes/ferramentas).

Encadeia as ferramentas locais instaladas a partir de Lucas Leite (ref: 5w1MaQHh-xc; 81Wyc063P3w 9:47):
  1. PySceneDetect (cenas.py): detecta cortes internos em clipe bruto para não pegar transição suja.
  2. Frame representativo + YuNet/ViTPose++ (rostos.py): devolve foco seguro (x, y) para nunca cortar cabeça/sujeito.
  3. BEN2 (recorte.py, opcional --recorte): gera PNG transparente do sujeito para passar texto/traço por trás (drawSubjectCutout).
  4. Depth Anything V2 (profundidade.py, opcional --profundidade): gera mapa de profundidade para parallax 2.5D (drawDepthParallax).

Uso:
  tools/ambientes/ferramentas/bin/python tools/visao/prepara_hibrido.py <clipe_ou_foto> <pasta_saida> [--recorte] [--profundidade] [--tempo 1.5]
Saída:
  <pasta_saida>/preparo.json com metadados, cortes, foco seguro e caminhos das camadas geradas.
"""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parent.parent
PY_TOOLS = REPO / "tools" / "ambientes" / "ferramentas" / "bin" / "python"
VIDEO_EXTS = {".mp4", ".mov", ".mkv", ".webm", ".avi", ".m4v"}


def run_tool(script: str, args: list[str]) -> subprocess.CompletedProcess:
    py = str(PY_TOOLS) if PY_TOOLS.exists() else sys.executable
    return subprocess.run([py, str(HERE / script), *args], check=True, capture_output=True, text=True)


def extract_frame(video: Path, t: float, out_jpg: Path) -> None:
    subprocess.run(
        ["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{t:.2f}", "-i", str(video), "-frames:v", "1", "-q:v", "2", str(out_jpg)],
        check=True,
    )


def probe_duration(path: Path) -> float:
    r = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
        capture_output=True,
        text=True,
    )
    try:
        return round(float(r.stdout.strip()), 3)
    except ValueError:
        return 0.0


def main() -> int:
    ap = argparse.ArgumentParser(description="Prepara clipe ou foto na GPU para cena híbrida.")
    ap.add_argument("entrada", help="Caminho do vídeo (.mp4) ou imagem (.jpg/.png)")
    ap.add_argument("saida", help="Pasta onde salvar camadas e preparo.json")
    ap.add_argument("--tempo", type=float, default=None, help="Segundo do quadro-base no vídeo (padrão: meio do clipe)")
    ap.add_argument("--recorte", action="store_true", help="Gera camada sem fundo (BEN2 recorte.py) para texto/traço atrás")
    ap.add_argument("--profundidade", action="store_true", help="Gera mapa 2.5D (Depth Anything V2 profundidade.py)")
    ap.add_argument("--corpo", action="store_true", help="Inclui pontos de corpo (ViTPose++) na detecção de foco")
    args = ap.parse_args()

    src = Path(args.entrada).resolve()
    if not src.exists():
        print(f"Arquivo não encontrado: {src}", file=sys.stderr)
        return 2

    out_dir = Path(args.saida).resolve()
    out_dir.mkdir(parents=True, exist_ok=True)
    stem = src.stem
    is_video = src.suffix.lower() in VIDEO_EXTS

    info: dict = {
        "entrada": str(src),
        "tipo": "video" if is_video else "imagem",
        "cortes": [],
        "foco": None,
        "quadro_base": None,
        "recorte_png": None,
        "profundidade_png": None,
    }

    if is_video:
        dur = probe_duration(src)
        info["duracao_s"] = dur
        cenas_json = out_dir / f"{stem}_cortes.json"
        run_tool("cenas.py", [str(src), str(cenas_json)])
        if cenas_json.exists():
            info["cortes"] = json.loads(cenas_json.read_text(encoding="utf-8"))
        t_pick = args.tempo if args.tempo is not None else max(0.2, dur * 0.5)
        frame_jpg = out_dir / f"{stem}_quadro.jpg"
        extract_frame(src, t_pick, frame_jpg)
        info["quadro_base"] = str(frame_jpg)
    else:
        frame_jpg = src
        info["quadro_base"] = str(frame_jpg)

    rostos_json = out_dir / f"{stem}_foco.json"
    previa_jpg = out_dir / f"{stem}_foco_previa.jpg"
    r_args = [str(frame_jpg), str(rostos_json), "--previa", str(previa_jpg)]
    if args.corpo:
        r_args.append("--corpo")
    run_tool("rostos.py", r_args)
    if rostos_json.exists():
        rdata = json.loads(rostos_json.read_text(encoding="utf-8"))
        info["foco"] = rdata.get("foco")
        info["pessoas_detectadas"] = len(rdata.get("rostos", rdata.get("pessoas", [])))

    if args.recorte:
        cut_png = out_dir / f"{stem}_recorte.png"
        run_tool("recorte.py", [str(frame_jpg), str(cut_png)])
        info["recorte_png"] = str(cut_png)

    if args.profundidade:
        dep_png = out_dir / f"{stem}_profundidade.png"
        run_tool("profundidade.py", [str(frame_jpg), str(dep_png)])
        info["profundidade_png"] = str(dep_png)

    out_json = out_dir / "preparo.json"
    out_json.write_text(json.dumps(info, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({"ok": True, "preparo": str(out_json), "foco": info["foco"], "cortes": len(info["cortes"])}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
