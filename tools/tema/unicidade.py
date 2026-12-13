#!/usr/bin/env python3
"""Unicidade do ângulo: alguém já contou isto no YouTube em PT, ES ou EN? Roda ANTES de ranquear.

Por quê (2026-12-02): lista o que já foi contado para a nossa narrativa não copiar a deles.
Regra do usuário (02/12): tema conhecido vale; copiar narrativa não. O veredito abaixo é só triagem:
quem decide é a leitura da legenda dos 3 maiores (skill radar §Narrativa própria).

Uso: python3 tools/tema/unicidade.py <slug> --pt "frase" --pt "frase" --es "frase" --en "frase"
     [--regex "termos do ângulo"]   (só conta vídeo cujo título bate no regex; sem regex, conta todos)
Saída: tools/dados/unicidade/<slug>.json e veredito:
  LIVRE        nenhum vídeo > 4 min com o ângulo em nenhuma das 3 línguas
  SÓ PT        existe só em PT (mostra o maior); decidir lendo a legenda se o recorte é o mesmo
  CAI          existe em ES ou em 2+ línguas: ler as legendas e escrever ≥ 3 diferenças de narrativa
O veredito é triagem pelo título; LIVRE ou SÓ PT exige ler a legenda dos 3 mais próximos antes do brief.
"""
import argparse, json, pathlib, re, subprocess

FMT = "%(id)s\t%(view_count)s\t%(duration)s\t%(channel)s\t%(title)s"

def busca(q, n=10):
    r = subprocess.run(["yt-dlp", "--extractor-args", "youtube:lang=pt", "--flat-playlist",
                        "--print", FMT, f"ytsearch{n}:{q}"], capture_output=True, text=True, timeout=120)
    for ln in r.stdout.splitlines():
        p = ln.split("\t")
        if len(p) < 5: continue
        try: dur = float(p[2])
        except ValueError: dur = 0
        if dur < 240: continue
        try: v = int(p[1])
        except ValueError: v = 0
        yield {"id": p[0], "views": v, "canal": p[3], "titulo": p[4], "consulta": q}

def lingua_titulo(t):
    t = t.lower()
    if re.search(r"[ãõç]|\b(não|como|quando|que|do|da|dos|das)\b", t): return "PT"
    if re.search(r"[ñ¿¡]|\b(el|los|las|del|cuando|qué)\b", t): return "ES"
    return "EN"

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slug")
    for l in ("pt", "es", "en"): ap.add_argument(f"--{l}", action="append", default=[])
    ap.add_argument("--regex", default="")
    a = ap.parse_args()
    rx = re.compile(a.regex, re.I) if a.regex else None
    achados = {}
    for lq, frases in (("PT", a.pt), ("ES", a.es), ("EN", a.en)):
        for q in frases:
            for v in busca(q):
                if rx and not rx.search(v["titulo"]): continue
                v["lingua"] = lingua_titulo(v["titulo"])  # língua do título, não da consulta
                achados.setdefault(v["id"], v)
    por = {}
    for v in achados.values(): por.setdefault(v["lingua"], []).append(v)
    for l in por: por[l].sort(key=lambda x: -x["views"])
    linguas = set(por)
    veredito = "LIVRE" if not linguas else "SÓ PT" if linguas == {"PT"} else "CAI"
    out = pathlib.Path("tools/dados/unicidade"); out.mkdir(parents=True, exist_ok=True)
    (out / f"{a.slug}.json").write_text(json.dumps({"veredito": veredito, "regex": a.regex,
        "consultas": {"pt": a.pt, "es": a.es, "en": a.en}, "videos": por}, ensure_ascii=False, indent=1))
    print(f"{a.slug}: {veredito}")
    for l, vs in por.items():
        for v in vs[:3]:
            print(f"  {l} {v['views']:>9} {v['canal'][:20]} | {v['titulo'][:70]} (youtu.be/{v['id']})")

if __name__ == "__main__":
    main()
