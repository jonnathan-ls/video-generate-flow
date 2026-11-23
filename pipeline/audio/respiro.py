#!/usr/bin/env python3
"""Insere respiros (silêncio de voz) numa narração já gravada e desloca o words.json.

Para blocos cortados de uma voz antiga, sem marcas [respiro] no roteiro. Voz nova: use as marcas no
texto (pipeline/tts/kokoro_tts.py), que já saem no lugar certo.

Uso:
  python3 pipeline/audio/respiro.py voz.wav words.json saida/ --at "Hanói.:4.5:usina em chamas" --at "Phu,:5"
  --at PALAVRA[#n]:SEGUNDOS[:nota]   o respiro começa no fim da palavra (n-ésima ocorrência, padrão 1ª)
Saída: saida/voz.wav, saida/words.json (tempos deslocados), saida/respiros.json
Sem dependências além de numpy + soundfile (.venv).
"""
from __future__ import annotations

import argparse, json, re, unicodedata
from pathlib import Path

import numpy as np
import soundfile as sf


def norm(w: str) -> str:
    w = unicodedata.normalize("NFKD", w.lower())
    return re.sub(r"[^a-z0-9%]", "", "".join(c for c in w if not unicodedata.combining(c)))


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("voice", type=Path)
    ap.add_argument("words", type=Path)
    ap.add_argument("out", type=Path)
    ap.add_argument("--at", action="append", required=True, help="PALAVRA[#n]:SEGUNDOS[:nota]")
    a = ap.parse_args()

    v, sr = sf.read(a.voice, always_2d=False)
    data = json.loads(a.words.read_text())
    words = data["words"]
    cuts = []
    for spec in a.at:
        w, dur, *note = spec.split(":")
        nth = int(w.split("#")[1]) if "#" in w else 1
        target = norm(w.split("#")[0])
        hits = [x for x in words if norm(x["word"]) == target]
        if len(hits) < nth:
            ap.error(f"palavra '{w}' não encontrada ({len(hits)} ocorrências)")
        x = hits[nth - 1]
        nxt = next((y for y in words if y["start"] >= x["end"] - 1e-6 and y is not x), None)
        # corta no meio do silêncio entre a palavra e a seguinte: não corta respiração nem sílaba
        t = x["end"] if nxt is None else (x["end"] + min(nxt["start"], x["end"] + 0.6)) / 2
        cuts.append((t, float(dur), note[0] if note else x["word"]))
    cuts.sort()

    parts, last, shift, resp = [], 0, 0.0, []
    for t, d, note in cuts:
        i = int(round(t * sr))
        parts += [v[last:i], np.zeros((int(round(d * sr)),) + v.shape[1:], v.dtype)]
        resp.append({"start": round(t + shift, 3), "end": round(t + shift + d, 3), "note": note})
        last, shift = i, shift + d
    parts.append(v[last:])
    a.out.mkdir(parents=True, exist_ok=True)
    sf.write(a.out / "voz.wav", np.concatenate(parts), sr)

    for x in words:
        s = sum(d for t, d, _ in cuts if t <= x["start"])
        x["start"], x["end"] = round(x["start"] + s, 3), round(x["end"] + s, 3)
    data["respiros"] = resp
    (a.out / "words.json").write_text(json.dumps(data, ensure_ascii=False, indent=1))
    (a.out / "respiros.json").write_text(json.dumps({"respiros": resp, "cuts_original": [[round(t, 3), d] for t, d, _ in cuts]}, ensure_ascii=False, indent=1))
    print(f"{len(cuts)} respiros, +{shift:.1f}s → {len(np.concatenate(parts)) / sr:.1f}s")
    for r in resp:
        print(f"  {r['start']:6.2f}–{r['end']:6.2f}  {r['note']}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
