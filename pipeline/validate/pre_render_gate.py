#!/usr/bin/env python3
"""Portão antes do render completo de um bloco: nada de gastar GPU num vídeo inteiro sem planta conferida.

Por quê: o loop de revisão vinha de pular o mapa de cenas e os quadros parados e ir direto ao render
completo (8 a 10 renders inteiros no mesmo bloco; diagnóstico 2026-12-07). O autor de referência trabalha
em etapas com revisão depois de cada uma e vê a animação antes de renderizar (ref: 81Wyc063P3w, dicas 2 e 7).

Confere em <bloco>:
  1. mapa.md com a tabela de decupagem (uma linha por cena);
  2. stills/ com quadros parados (pelo menos 1 por cena do scenes.json);
  3. inventario_clipes.json cobrindo todo arquivo de clips/, cada um com descrição verificada e único no filme;
  4. prévia liberada na mesa (locks.json → previa_liberada) depois da última mudança de scene.html/overrides.json;
  5. trava das cenas aprovadas (aviso: as entradas mudaram; o render será conferido por trava_cenas_check.py).
Uso: pre_render_gate.py <bloco>     (sai 1 se faltar algo; render_nimel.mjs chama sozinho com --video)
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from trava_cenas_check import hashes_entradas, ler  # noqa: E402


def main() -> int:
    if len(sys.argv) != 2:
        print(__doc__)
        return 2
    b = Path(sys.argv[1]).resolve()
    falhas: list[str] = []

    mapa = b / "mapa.md"
    linhas = [l for l in mapa.read_text().splitlines() if l.startswith("| C") or l.startswith("| R")] if mapa.exists() else []
    if not linhas:
        falhas.append("mapa.md ausente ou sem a tabela de cenas")

    try:
        n_cenas = len(json.loads((b / "scenes.json").read_text())["scenes"])
    except Exception:
        n_cenas = 0
        falhas.append("scenes.json ausente ou ilegível")
    stills = list((b / "stills").glob("*.png")) if (b / "stills").exists() else []
    if len(stills) < max(1, n_cenas):
        falhas.append(f"stills/ tem {len(stills)} quadros parados; precisa de pelo menos {max(1, n_cenas)} (1 por cena)")

    clips = sorted(p.name for p in (b / "clips").glob("*.mp4")) if (b / "clips").exists() else []
    if clips:
        try:
            inv = {c["arquivo"]: c for c in json.loads((b / "inventario_clipes.json").read_text())["clipes"]}
        except Exception:
            inv = None
            falhas.append("inventario_clipes.json ausente ou ilegível")
        if inv is not None:
            for c in clips:
                e = inv.get(c)
                if not e:
                    falhas.append(f"clipe sem conferência visual no inventário: {c}")
                elif not str(e.get("descricao_verificada", "")).strip() or e.get("unico_no_filme") is not True:
                    falhas.append(f"clipe sem descrição verificada ou repetido no filme: {c}")

    lk = ler(b)
    lib = lk.get("previa_liberada")
    if not lib:
        falhas.append("prévia não liberada na mesa (abrir a mesa, conferir e clicar 'Liberar render')")
    else:
        atual = hashes_entradas(b)
        mud = [k for k in ("scene.html", "overrides.json") if lib.get("entradas", {}).get(k) != atual.get(k)]
        if mud:
            falhas.append(f"mudou depois da liberação na mesa: {', '.join(mud)} (conferir de novo na mesa)")

    if lk.get("cenas"):
        print(f"  aviso: {len(lk['cenas'])} cenas travadas ({', '.join(sorted(lk['cenas']))}); "
              f"depois do render rodar trava_cenas_check.py verificar")

    if falhas:
        print(f"FAIL pré-render {b.name}:")
        for f in falhas:
            print(f"  - {f}")
        return 1
    print(f"PASS pré-render {b.name}: mapa {len(linhas)} cenas, {len(stills)} quadros parados, {len(clips)} clipes conferidos, prévia liberada")
    return 0


if __name__ == "__main__":
    sys.exit(main())
