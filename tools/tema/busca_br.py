#!/usr/bin/env python3
"""BUSCA NO BRASIL dentro do YouTube (Google Trends, propriedade "YouTube", país BR, 12 meses). Grátis, sem chave.

Uso: busca_br.py "termo 1" "termo 2" ... (até 4; a âncora "guerra fria" entra sozinha)
Saída: interesse de cada termo como fração da âncora (1,0 = tanto quanto "guerra fria").
Por que: o autocompletar ignora país e língua; o Trends filtra Brasil e só buscas no YouTube. Valor é RELATIVO, não volume.
Calibração (2026-11-24, 33 dos 37 vídeos, tools/dados/calibracao_busca_br_2026-11-24.json): busca ≥ 0,05 da âncora E 2+ vídeos PT
acima de 3× o canal (demanda.py) → 7/7 acertos; só um dos dois → 10/16; nenhum → 4/10; média 21/33. Provisório (n pequeno).
Limite: frase longa e específica dá 0 (pouca busca exata); usar o termo central do tema. Endpoint não oficial: pode dar 429
(esperar e repetir).
"""
import http.cookiejar, json, sys, time, urllib.parse, urllib.request
ANC = "guerra fria"


def medir(kws, janela="today 12-m"):
    op = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))
    op.addheaders = [("User-Agent", "Mozilla/5.0")]
    op.open("https://trends.google.com/trends/?geo=BR", timeout=20).read()
    kws = [ANC] + kws
    req = {"comparisonItem": [{"keyword": k, "geo": "BR", "time": janela} for k in kws], "category": 0, "property": "youtube"}
    q = lambda u, r, extra={}: json.loads(op.open(u + urllib.parse.urlencode({"hl": "pt-BR", "tz": "180", "req": json.dumps(r), **extra}), timeout=20).read().decode()[5:])
    w = [x for x in q("https://trends.google.com/trends/api/explore?", req)["widgets"] if x["id"] == "TIMESERIES"][0]
    pts = q("https://trends.google.com/trends/api/widgetdata/multiline?", w["request"], {"token": w["token"]})["default"]["timelineData"]
    s = [sum(p["value"][i] for p in pts) for i in range(len(kws))]
    return {k: round(v / s[0], 3) if s[0] else None for k, v in zip(kws[1:], s[1:])}


if __name__ == "__main__":
    for t in range(4):
        try:
            print(json.dumps(medir(sys.argv[1:5]), ensure_ascii=False)); break
        except Exception as e:
            print("tentando de novo:", e, file=sys.stderr); time.sleep(30)
