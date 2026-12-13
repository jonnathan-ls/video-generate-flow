#!/usr/bin/env python3
"""Limpeza de fechamento: tira o que sobra de uma produção ou de um teste.

Regra (2026-11-24): depois de agendado, o vídeo guarda só a ENTREGA (`final/`) e as FONTES pequenas
(música licenciada, imagens-fonte). Cache de render, prévias, revisões e versões superadas saem.
Desde 2026-12-07 a produção não vai para o git (só o kit): o filme concluído vai para `../ai-youtube-channel-producao/finais/` (2026-12-13);
o resto da pasta do vídeo, se o usuário quiser guardar, vai para `../ai-youtube-channel-arquivo/videos/`.

Uso:
  limpeza.py video <media/canal/video>            lista o que sairia (não apaga)
  limpeza.py video <media/canal/video> --apagar   apaga (só depois do ok do usuário)

Antes de `video`: mover para `final/` o filme, os Shorts, a legenda .srt, as thumbs e as capas.
"""
from __future__ import annotations

import shutil
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
FICA = {"final", "musica", "src_img", "logs"}  # entrega + fontes pequenas + logs de tempo


def tam(p: Path) -> int:
    if p.is_file():
        return p.stat().st_size
    return sum(f.stat().st_size for f in p.rglob("*") if f.is_file())


def gb(n: int) -> str:
    return f"{n / 1e9:6.2f} GB" if n >= 1e8 else f"{n / 1e6:6.0f} MB"


def video(pasta: Path, apagar: bool) -> None:
    if not (pasta / "final").is_dir():
        sys.exit(f"{pasta}/final não existe: mova a entrega para final/ antes da limpeza.")
    sai = [p for p in sorted(pasta.iterdir()) if p.name not in FICA]
    total = 0
    for p in sai:
        n = tam(p); total += n
        print(f"{'APAGA' if apagar else 'sairia'}  {gb(n)}  {p.relative_to(REPO)}")
        if apagar:
            shutil.rmtree(p) if p.is_dir() else p.unlink()
    print(f"\nfica: {', '.join(sorted(x.name for x in pasta.iterdir()))}" if apagar else "")
    print(f"{'liberado' if apagar else 'liberaria'}: {gb(total)}")


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a or a[0] != "video":
        sys.exit(__doc__)
    video((REPO / a[1]).resolve() if not Path(a[1]).is_absolute() else Path(a[1]), "--apagar" in a)
