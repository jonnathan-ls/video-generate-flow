#!/usr/bin/env python3
"""Página da pesquisa de tema (pré-produção) no app local.

Uso:  python3 tools/app/pesquisa.py [tools/dados/pre-producao/AAAA-MM-DD.json]
      (sem argumento: a pesquisa mais nova de qualquer canal)
Ver:  o link pelo IP da rede que o script imprime (servidor: tools/app/serve.py)

Entrada: o JSON da pesquisa (julgamento: o que é, narrativa, prova, riscos) escrito pela skill `radar`
+ os números medidos em tools/dados/supply/<slug>.json (concorrência e vídeos). Exibe apenas os números brutos
medidos, sem cortes arbitrários de semáforo.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from link import link  # noqa: E402

REPO = Path(__file__).resolve().parents[2]
OUT = REPO / "tools" / "midia" / "catalogo" / "pesquisa.html"


def cel_demanda(t: dict, dem: dict) -> tuple[str, str]:
    # ref: BSx1r5kj_OE 3:44, 6:40 (outlier ≥ 3× o próprio canal); sem cortes numéricos arbitrários
    o = dem["outliers"]
    txt = f"{o} vídeo{'s' if o != 1 else ''} PT acima de 3× o canal · {t['procura']} sugestões"
    if t.get("ruido"):
        txt += f" (busca misturada: {t['ruido']})"
    return "n", txt


def cel_concorrencia(s: dict) -> tuple[str, str]:
    n, v = s["S_channels"], s["S_videos"]
    txt = f"{n} canal" if n == 1 else f"{n} canais"
    txt += f" · {v} vídeo{'s' if v != 1 else ''}"
    return "n", txt


def cel_narrativa(n: dict) -> tuple[str, str]:
    # usuário, 2026-12-02: tema conhecido vale; não pode copiar a narrativa (apenas informativo, sem corte 🔴)
    st = n["status"]
    if st == "livre":
        return "n", "ninguém contou assim"
    if st == "nao_buscada":
        return "n", "ângulo novo ainda não buscado"
    top = max((v["views"] for v in n.get("ja_feita", []) if v.get("lingua", "pt") == "pt"), default=0)
    return "n", f"já contada em PT · maior {fmt(top)} views"


def cel_prova(p: dict) -> tuple[str, str]:
    # ref: BSx1r5kj_OE 3:44 (prova de público via outlier); rótulo textual sem cor de semáforo
    padrao = {"pt": "sim, no Brasil", "fora": "só fora do Brasil", "nenhuma": "ainda sem prova"}[p["status"]]
    return "n", p.get("curto") or padrao


def fmt(n: int) -> str:
    if n >= 1_000_000:
        return f"{n / 1e6:.1f} mi".replace(".", ",")
    if n >= 1000:
        return f"{round(n / 1000)} mil"
    return str(n)


def main() -> int:
    if len(sys.argv) > 1:
        src = (REPO / sys.argv[1]) if not Path(sys.argv[1]).is_absolute() else Path(sys.argv[1])
    else:
        src = max(REPO.glob("tools/dados/pre-producao/*.json"))
    d = json.loads(src.read_text(encoding="utf-8"))
    temas = []
    for t in d["temas"]:
        s = json.loads((REPO / "tools" / "dados" / "supply" / f"{t['slug']}.json").read_text(encoding="utf-8"))
        dem = json.loads((REPO / "tools" / "dados" / "demanda" / f"{t['slug']}.json").read_text(encoding="utf-8"))
        sem = [cel_demanda(t, dem), cel_concorrencia(s), cel_narrativa(t["narrativa"]), cel_prova(t["prova"])]
        temas.append({**t, "sem": sem,
                      # usuário, 2026-11-19 (radar/SKILL.md: só NÍVEL DECISÃO habilita seleção)
                      "medida": "decisão" if s["grade"].startswith("NÍVEL") else "triagem",
                      "dem": {k: dem[k] for k in ("n_videos", "n_canais", "views_total", "outliers", "outliers_pequenos")},
                      # ref: BSx1r5kj_OE 3:44, 6:40 (outlier ≥ 3×)
                      "dem_videos": [v for v in dem["videos"] if (v["mult"] or 0) >= 3][:8],
                      "S_videos": s["S_videos"], "S_channels": s["S_channels"],
                      "mediana": s["median_without_leader"], "abaixo5k": s["share_below_5k"],
                      "concorrentes": [{k: v[k] for k in ("id", "title", "channel", "subs", "age", "views", "min")}
                                       for v in s["videos"][:8]]})
    regua = {"outliers": "—", "procura": "—", "canais": ["—", "—"], "viral": 0}
    page = (Path(__file__).parent / "pesquisa.html").read_text(encoding="utf-8")
    out = (page.replace("__DADOS__", json.dumps({**{k: v for k, v in d.items() if k != "temas"}, "temas": temas,
                                                  "regua": regua, "fonte": str(src.relative_to(REPO))}, ensure_ascii=False)))
    OUT.write_text(out, encoding="utf-8")
    print(f"{len(temas)} temas → {OUT.relative_to(REPO)}\n{link('pesquisa.html')}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
