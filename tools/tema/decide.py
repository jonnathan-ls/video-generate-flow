#!/usr/bin/env python3
"""Tabela de decisão de tema: Demanda (onda recente no Brasil), Prova no mundo, Concorrência no Brasil e Chance.

Uso: decide.py  (temas em TEMAS abaixo ou em tools/dados/decide/temas.json: [[slug, pt, regex_pt, en, es], ...])
Saída: tools/dados/decide/AAAA-MM-DD.json + tabela no terminal.

Régua = calibração 2 (tools/dados/calib2, 2026-11-24): 155 vídeos de 62 canais PT de história/documentário,
78 acertos (≥ 3× a mediana do próprio canal) e 77 fracos (< 1×), sinais medidos SÓ com o que existia antes
de cada vídeo sair (mesmo código: sinais.medir com `ate`).
Resultado:
- Nenhum sinal de 365 dias previu (AUC 0,46–0,54: igual a sorteio): vídeos que bombaram no ano, busca no Google
  Trends, concorrência, engajamento, prova no mundo. Nem 11 traços do título/vídeo em 1.020 vídeos (AUC ≤ 0,54).
- Único sinal com alguma força: ONDA = 1+ vídeo PT do tema que passou de 3× o próprio canal nos 90 dias antes.
  Com onda 45/75 acertaram (60%); sem onda 33/80 (41%) na amostra meio a meio. Intervalo de 95% por canal da
  diferença: −0,4 a +35 pontos (evidência fraca; foram testadas 15 janelas). PROVISÓRIO.
- Convertido para o mundo real (no universo de 1.515 vídeos, 18,7% acertam, 48,6% são fracos, o resto fica no meio;
  para o meio supõe-se taxa de onda entre as duas): com onda ≈ 24% de chance de acerto e 42% de ficar fraco;
  sem onda ≈ 15% de acerto e 54% de fraco.
Concorrência e prova no mundo aparecem como informação: não previram acerto.
"""
from __future__ import annotations

import datetime as dt
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import sinais  # noqa: E402

REPO = Path(__file__).resolve().parents[2]
ONDA_DIAS, ONDA_MULT = 90, 3.0
# Chance calibrada (ver docstring). (acerto, fraco) por situação.
CHANCE = {True: (0.24, 0.42), False: (0.15, 0.54)}
TEMAS = [
    ["gestapo", "gestapo", "gestapo", "gestapo", "gestapo"],
    ["mussolini", "mussolini", "mussolini|fascis", "mussolini", "mussolini"],
    ["megatsunami", "megatsunami", "megatsunami|maior onda|onda gigante", "megatsunami", "megatsunami"],
    ["primeira-guerra", "primeira guerra mundial", "primeira guerra|1914", "world war 1", "primera guerra mundial"],
    ["segunda-guerra", "segunda guerra mundial", "segunda guerra|2ª guerra", "world war 2", "segunda guerra mundial"],
    ["itaipu", "itaipu", "itaipu|sete quedas", "itaipu dam", "represa itaipu"],
    ["guerra-fria", "guerra fria", "guerra fria", "cold war", "guerra fría"],
]


def avaliar(slug: str, pt: str, rx: str, en: str, es: str) -> dict:
    r = sinais.medir(pt, rx, en, es, n_lista=999)
    hoje = dt.date.fromisoformat(r["ate"])
    onda = [v for v in r["videos_br"] if (v["mult"] or 0) >= ONDA_MULT
            and (hoje - dt.date.fromisoformat(v["date"])).days <= ONDA_DIAS]
    ac, fr = CHANCE[bool(onda)]
    return {"slug": slug, "tema": pt, "onda": len(onda), "onda_videos": onda,
            "concorrencia": r["concorrencia"], "concorrencia_forte": r["concorrencia_forte"],
            "mundo_assistem": r["mundo_assistem"], "chance_acerto": ac, "chance_fraco": fr,
            **{k: r[k] for k in ("br_assistem", "br_videos", "engaj", "videos_mundo")}}


def main() -> int:
    f = REPO / "tools" / "dados" / "decide" / "temas.json"
    temas = json.loads(f.read_text()) if f.exists() else TEMAS
    res = []
    for t in temas:
        try:
            res.append(avaliar(*t))
            x = res[-1]
            print(f"{x['tema']:26s} onda {x['onda']:2d} | mundo {x['mundo_assistem']:2d} | concorrência {x['concorrencia']:2d} "
                  f"({x['concorrencia_forte']} grandes) | acerto {x['chance_acerto']:.0%} fraco {x['chance_fraco']:.0%}", flush=True)
        except Exception as e:  # tema falhou: avisa e segue (não inventa número)
            print(f"{t[1]}: ERRO {e}", flush=True)
    pasta = REPO / "tools" / "dados" / "decide"
    pasta.mkdir(parents=True, exist_ok=True)
    (pasta / f"{dt.date.today().isoformat()}.json").write_text(json.dumps(res, ensure_ascii=False, indent=1), encoding="utf-8")
    return 0


if __name__ == "__main__":
    sys.exit(main())
