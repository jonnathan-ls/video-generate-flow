#!/usr/bin/env python3
"""Página da pesquisa de tema (pré-produção) no app local.

Uso:  python3 pipeline/catalogo/pesquisa.py [channels/<canal>/pre-producao/AAAA-MM-DD.json]
      (sem argumento: a pesquisa mais nova de qualquer canal)
Ver:  o link pelo IP da rede que o script imprime (servidor: pipeline/catalogo/serve.py)

Entrada: o JSON da pesquisa (julgamento: o que é, narrativa, prova, riscos) escrito pela skill `radar`
+ os números medidos em data/supply/<slug>.json (concorrência e vídeos). A cor de cada pergunta sai
da RÉGUA abaixo, igual para todo tema; o JSON não escolhe cor de número medido.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from link import link  # noqa: E402

REPO = Path(__file__).resolve().parents[2]
OUT = REPO / "media" / "catalogo" / "pesquisa.html"

# Régua. Verde = bom, amarelo = atenção, vermelho = alerta, cinza = falta medir.
# Cada corte tem origem em dado (não em exemplo do usuário). Recalibrar quando houver resultado dos nossos vídeos.
# Demanda = quem ASSISTIU (pipeline/research/demanda.py) + sugestões de busca. Calibração própria com os mesmos 37 vídeos
#   (data/calibracao_demanda_2026-11-24.json; acerto = ≥ 3× a mediana do canal; base 22/37 = 59%):
#   vídeos em PT do último ano que passaram de 3× o próprio canal: 0–1 acertou 7/17 (41%); 2 ou mais acertou 15/20 (75%).
#   2+ desses vídeos E 50+ sugestões de busca: 7/8 (88%). Sugestões sozinhas: ≥ 50 acertou 10/13; mas ignoram a língua
#   ("gestapo": 201 sugestões, só 7 em português e sobre a história), por isso só confirmam e caem para amarelo com ruído.
#   Amostra pequena (37): provisório até termos ≥ 10 vídeos nossos com resultado de 28 dias.
OUTLIERS_MIN, PROCURA_ALTA = 2, 50
# Concorrência: a contagem NÃO previu resultado na calibração (AUC 0,49–0,60). Corte = tercis dos 31 temas
#   medidos em data/supply (2026-11-24): terço menos disputado ≤ 3 canais, terço mais disputado ≥ 8. Régua relativa, provisória.
CANAIS_POUCOS, CANAIS_MUITOS = 3, 8
# Narrativa já contada: 100 mil views = mesmo corte de "breakout" do radar (canal pequeno que estourou). Provisório.
VIRAL = 100_000


def cor_demanda(t: dict, dem: dict) -> tuple[str, str]:
    o = dem["outliers"]
    txt = f"{o} vídeo{'s' if o != 1 else ''} PT acima de 3× o canal"
    if o < OUTLIERS_MIN:
        return "r", txt
    if t["procura"] >= PROCURA_ALTA and not t.get("ruido"):
        return "g", txt + " · busca confirma"
    return "y", txt + (f" · busca misturada ({t['ruido']})" if t.get("ruido") else " · busca fraca")


def cor_concorrencia(s: dict) -> tuple[str, str]:
    n, v = s["S_channels"], s["S_videos"]
    txt = f"{n} canal" if n == 1 else f"{n} canais"
    txt += f" · {v} vídeo{'s' if v != 1 else ''}"
    if n <= CANAIS_POUCOS:
        return "g", txt
    if n < CANAIS_MUITOS:
        return "y", txt
    return "r", txt


def cor_narrativa(n: dict) -> tuple[str, str]:
    st = n["status"]
    if st == "livre":
        return "g", "ninguém contou assim"
    if st == "nao_buscada":
        return "n", "ângulo novo ainda não buscado"
    # Só conta o público brasileiro (vídeos em PT): versão em outra língua é outro público, fica como informação.
    top = max((v["views"] for v in n.get("ja_feita", []) if v.get("lingua", "pt") == "pt"), default=0)
    if top >= VIRAL:
        return "r", f"já contada · {fmt(top)} views"
    return "y", f"já contada, sem viralizar · {fmt(top)}"


def cor_prova(p: dict) -> tuple[str, str]:
    # validador: confirma que o tema tem público. Nunca é vermelho (ninguém em PT = espaço livre).
    cor, padrao = {"pt": ("g", "sim, no Brasil"), "fora": ("y", "só fora do Brasil"), "nenhuma": ("n", "ainda sem prova")}[p["status"]]
    return cor, p.get("curto") or padrao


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
        src = max(REPO.glob("channels/*/pre-producao/*.json"))
    d = json.loads(src.read_text(encoding="utf-8"))
    temas = []
    for t in d["temas"]:
        s = json.loads((REPO / "data" / "supply" / f"{t['slug']}.json").read_text(encoding="utf-8"))
        dem = json.loads((REPO / "data" / "demanda" / f"{t['slug']}.json").read_text(encoding="utf-8"))
        sem = [cor_demanda(t, dem), cor_concorrencia(s), cor_narrativa(t["narrativa"]), cor_prova(t["prova"])]
        alertas = sum(1 for c, _ in sem[:3] if c in "rn")  # a prova só confirma: não pesa contra
        verdes = sum(1 for c, _ in sem if c == "g")
        temas.append({**t, "sem": sem, "ordem": (alertas, -verdes),
                      "medida": "decisão" if s["grade"].startswith("NÍVEL") else "triagem",
                      "dem": {k: dem[k] for k in ("n_videos", "n_canais", "views_total", "outliers", "outliers_pequenos")},
                      "dem_videos": [v for v in dem["videos"] if (v["mult"] or 0) >= 3][:8],
                      "S_videos": s["S_videos"], "S_channels": s["S_channels"],
                      "mediana": s["median_without_leader"], "abaixo5k": s["share_below_5k"],
                      "concorrentes": [{k: v[k] for k in ("id", "title", "channel", "subs", "age", "views", "min")}
                                       for v in s["videos"][:8]]})
    temas.sort(key=lambda t: t["ordem"])
    regua = {"outliers": OUTLIERS_MIN, "procura": PROCURA_ALTA, "canais": [CANAIS_POUCOS, CANAIS_MUITOS], "viral": VIRAL}
    page = (Path(__file__).parent / "pesquisa.html").read_text(encoding="utf-8")
    out = (page.replace("__DADOS__", json.dumps({**{k: v for k, v in d.items() if k != "temas"}, "temas": temas,
                                                  "regua": regua, "fonte": str(src.relative_to(REPO))}, ensure_ascii=False)))
    OUT.write_text(out, encoding="utf-8")
    print(f"{len(temas)} temas → {OUT.relative_to(REPO)}\n{link('pesquisa.html')}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
