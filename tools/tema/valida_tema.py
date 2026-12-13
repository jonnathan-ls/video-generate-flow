#!/usr/bin/env python3
"""Ficha rápida de um tema: tem gente procurando? quanto já existe? o que as pessoas querem saber sobre ele?

Uso: python3 tools/tema/valida_tema.py "peste negra" ["outro tema" ...]   (~8 s por tema, grátis)

Sinais (régua calibrada em 2026-11-24 com 36 vídeos de 17 canais pequenos de história PT-BR;
dados em tools/dados/calibracao_tema_2026-11-24.json; método em knowledge/crescimento/metodos.md):
- PROCURA = "largura" do autocompletar do YouTube: quantas buscas diferentes aparecem ao digitar "<tema> a", "<tema> b"... "<tema> z".
  Foi o ÚNICO sinal que separou acertos de fracassos (AUC 0,68; p≈0,04). Faixas: ≥50 alta (75% de acerto na amostra),
  10-49 média (57%), <10 baixa (47%). Base da amostra: 58%.
- CONCORRÊNCIA = vídeos longos (≥8 min) na busca, quantos com ≥100 mil e ≥1 mi de views. Na calibração NÃO previu resultado
  (AUC ~0,5): tema lotado deu acerto (2ª Guerra, Hitler) e tema vazio deu fracasso. Mostrado só como contexto.
- O QUE PERGUNTAM = as sugestões mais comuns; servem para escolher o ângulo e o título.
Autocompletar e busca não são APIs oficiais: podem mudar sem aviso. Para decidir produção, confirmar com supply.py
(oferta recente, nível decisão) e com o radar (outlier de canal pequeno no tema nos últimos 120 dias).
"""
from __future__ import annotations

import json
import statistics as st
import string
import subprocess
import sys
import time
import unicodedata
import urllib.parse
import urllib.request


def norm(s: str) -> str:
    s = unicodedata.normalize("NFKD", s.lower())
    return "".join(c for c in s if not unicodedata.combining(c))


def sug(q: str) -> list[str]:
    u = "https://suggestqueries.google.com/complete/search?client=firefox&ds=yt&hl=pt-BR&gl=BR&q=" + urllib.parse.quote(q)
    for _ in range(3):
        try:
            req = urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"})
            return json.loads(urllib.request.urlopen(req, timeout=15).read().decode("utf-8", "ignore"))[1]
        except Exception:
            time.sleep(2)
    return []


def ficha(tema: str) -> dict:
    key = [w for w in norm(tema).split() if len(w) > 3][:2] or norm(tema).split()[:1]
    larg: dict[str, int] = {}
    for x in sug(tema):
        larg[x] = larg.get(x, 0) + 2
    for l in string.ascii_lowercase:
        for x in sug(f"{tema} {l}"):
            if all(k in norm(x) for k in key):
                larg[x] = larg.get(x, 0) + 1
        time.sleep(0.05)
    vs: list[dict] = []
    for _ in range(3):  # a busca às vezes volta vazia ou cortada (visto em 2026-11-24); repetir
        out = subprocess.run(["yt-dlp", "--flat-playlist", "-j", f"ytsearch40:{tema}"], capture_output=True, text=True).stdout
        vs = [json.loads(l) for l in out.splitlines() if l.startswith("{")]
        if len(vs) >= 20:
            break
        time.sleep(3)
    out = "x" if vs else ""
    vs = [v for v in vs if (v.get("duration") or 0) >= 480 and v.get("view_count") is not None]
    views = sorted((v["view_count"] for v in vs), reverse=True)
    n = len([x for x in larg if norm(x) != norm(tema)])
    faixa = "ALTA" if n >= 50 else "MÉDIA" if n >= 10 else "BAIXA"
    return {"tema": tema, "largura": n, "procura": faixa,
            "acerto_amostra": {"ALTA": "75%", "MÉDIA": "57%", "BAIXA": "47%"}[faixa],
            "longos_na_busca": len(views), "com_100mil": sum(v >= 100_000 for v in views),
            "com_1mi": sum(v >= 1_000_000 for v in views),
            "mediana_top10": int(st.median(views[:10])) if views else 0,
            "perguntam": [x for x, _ in sorted(larg.items(), key=lambda kv: -kv[1])][:8],
            "busca_ok": bool(out.strip())}


def main(argv) -> int:
    if not argv:
        print(__doc__); return 1
    for t in argv:
        f = ficha(t)
        print(f"\n## {f['tema']}")
        print(f"- Procura: **{f['procura']}** ({f['largura']} buscas relacionadas; na calibração, essa faixa acertou {f['acerto_amostra']}; média 58%)")
        if f["busca_ok"]:
            med = f"{f['mediana_top10']:,}".replace(",", ".")
            print(f"- Já existe: {f['longos_na_busca']} vídeos longos na busca, {f['com_100mil']} com 100 mil+, {f['com_1mi']} com 1 mi+ "
                  f"(mediana dos 10 maiores: {med}). Contexto, não prevê resultado.")
        else:
            print("- Busca do YouTube falhou agora (yt-dlp); rodar de novo.")
        print("- O que perguntam: " + " · ".join(f["perguntam"]))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
