#!/usr/bin/env python3
"""Mede COMO vídeos de referência prendem o público (forma, não conteúdo) — base do roteirista.

Uso: estrutura.py <saida.json> <id> [<id> ...]
Por vídeo (yt-dlp: metadados + legenda automática em PT com tempo por palavra; cache em tools/dados/cache/estrutura/):
- duração, views, capítulos; palavras por minuto (ritmo da narração);
- números por minuto e anos por minuto (densidade de dado: a queixa do Vietnã foi "número atrás de número");
- gancho = texto dos primeiros 45 s;
- "mais repetidos" (heatmap do YouTube, 100 fatias): é o quanto cada trecho foi REVISTO, não a retenção
  (retenção só o dono do canal vê). Picos = trecho que o público volta para ver; vales = trecho pulado.
  Guardamos os 3 picos e 3 vales (fora dos 5% iniciais e finais) com o texto falado ali.
- teste: densidade de números nas fatias de pico vs de vale (o público pula trecho com muito número?).
"""
from __future__ import annotations

import json
import re
import subprocess
import sys
import time
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
CACHE = REPO / "tools" / "dados" / "cache" / "estrutura"
NUM = re.compile(r"\b\d[\d.,]*\b|\b(?:mil|milh[õo]es?|bilh[õo]es?|cem|cento|duzent\w+|trezent\w+|quinhent\w+)\b", re.I)
ANO = re.compile(r"\b1[0-9]{3}\b|\b20[0-4][0-9]\b")


def baixa(vid: str) -> tuple[dict, list[tuple[float, str]]]:
    d = CACHE / vid
    d.mkdir(parents=True, exist_ok=True)
    meta = d / "meta.json"
    if not meta.exists():
        for tentativa in range(3):  # o YouTube limita pedidos seguidos: espera e tenta de novo
            if tentativa:
                time.sleep(20 * tentativa)
            subprocess.run(["yt-dlp", "--sleep-requests", "1.5", "--skip-download", "--write-auto-subs", "--ignore-errors", "--sub-langs", "pt-orig,pt-BR",
                            "--sub-format", "json3", "--write-info-json", "-o", str(d / "v"),
                            f"https://www.youtube.com/watch?v={vid}"], capture_output=True, text=True)
            if next(d.glob("v.info.json"), None):
                break
        info = next(d.glob("v.info.json"), None)
        if not info:
            raise RuntimeError("sem metadados")
        j = json.loads(info.read_text())
        meta.write_text(json.dumps({k: j.get(k) for k in ("id", "title", "channel", "duration", "view_count",
                                                         "upload_date", "chapters", "heatmap")}, ensure_ascii=False))
        info.unlink()
    m = json.loads(meta.read_text())
    palavras: list[tuple[float, str]] = []
    sub = next(iter(sorted(d.glob("v.*.json3"))), None)
    if sub:
        for ev in json.loads(sub.read_text()).get("events", []):
            t0 = ev.get("tStartMs", 0)
            for s in ev.get("segs") or []:
                w = s.get("utf8", "").strip()
                if w:
                    palavras.append(((t0 + s.get("tOffsetMs", 0)) / 1000, w))
    return m, palavras


def texto(pal, a, b):
    return " ".join(w for t, w in pal if a <= t < b)


def medir(vid: str) -> dict:
    m, pal = baixa(vid)
    dur = m["duration"] or 1
    full = " ".join(w for _, w in pal)
    r = {"id": vid, "title": m["title"], "channel": m["channel"], "views": m["view_count"], "min": round(dur / 60, 1),
         "capitulos": [(round(c["start_time"]), c["title"]) for c in (m.get("chapters") or [])],
         "tem_legenda": bool(pal)}
    if pal:
        mins = dur / 60
        r |= {"palavras_min": round(len(full.split()) / mins), "numeros_min": round(len(NUM.findall(full)) / mins, 1),
              "anos_min": round(len(ANO.findall(full)) / mins, 2), "gancho_45s": texto(pal, 0, 45)}
    hm = m.get("heatmap") or []
    if hm:
        ok = [h for h in hm if 0.05 * dur <= h["start_time"] <= 0.95 * dur]
        pick = lambda hs: [{"s": round(h["start_time"]), "valor": round(h["value"], 2),
                            "fala": texto(pal, h["start_time"] - 10, h["end_time"] + 10)[:400]} for hs_ in [hs] for h in hs_]
        r["picos"] = pick(sorted(ok, key=lambda h: -h["value"])[:3])
        r["vales"] = pick(sorted(ok, key=lambda h: h["value"])[:3])
        if pal:  # densidade de números por fatia, comparando metade mais revista com a menos revista
            dens = []
            for h in ok:
                tx = texto(pal, h["start_time"], h["end_time"])
                n = len(tx.split())
                if n >= 5:
                    dens.append((h["value"], len(NUM.findall(tx)) / n))
            dens.sort()
            k = len(dens) // 2
            if k:
                r["num_por_100_palavras"] = {"metade_menos_revista": round(100 * sum(x for _, x in dens[:k]) / k, 2),
                                             "metade_mais_revista": round(100 * sum(x for _, x in dens[k:]) / (len(dens) - k), 2)}
    return r


def main() -> int:
    out = Path(sys.argv[1])
    res = []
    for vid in sys.argv[2:]:
        try:
            r = medir(vid)
            res.append(r)
            print(f"{vid} {r['min']:5.1f} min | {r.get('palavras_min', '?')} pal/min | {r.get('numeros_min', '?')} núm/min | "
                  f"heatmap {'sim' if r.get('picos') else 'não'} | {r['title'][:60]}", flush=True)
        except Exception as e:  # falhou: avisa e segue
            print(f"{vid}: ERRO {e}", flush=True)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(res, ensure_ascii=False, indent=1), encoding="utf-8")
    return 0


if __name__ == "__main__":
    sys.exit(main())
