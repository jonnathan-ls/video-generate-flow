#!/usr/bin/env python3
"""Checa se cada tomada renderizada mostra o que a frase narrada diz (modelo de visão local, sem custo).
Pega o quadro do meio de cada tomada e pergunta ao Ollama (orchestra/tools/visao.py, consenso 4b+8b).
Uso: python3 pipeline/validate/beat_match.py <out_dir_do_compile> [P01 P02 ...]
Saída: <out_dir>/beat_match.json e uma linha por tomada reprovada."""
import json, pathlib, subprocess, sys, tempfile
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "orchestra/tools"))
from visao import ask, json_of  # noqa: E402

PROMPT = ("Você confere um documentário de história. A narração neste momento diz: «{fala}». "
          "Olhe a imagem. Ela mostra algo coerente com essa frase (o lugar, a época, o tipo de objeto ou ação)? "
          "Seja rigoroso: um escritório genérico para uma frase sobre bombardeio é incoerente. "
          'Responda só JSON: {{"ok": true ou false, "motivo": "uma frase curta"}}')


def main() -> int:
    out = pathlib.Path(sys.argv[1]); ids = sys.argv[2:] or (out / "ids.txt").read_text().split()
    res, bad = [], 0
    tmp = pathlib.Path(tempfile.mkdtemp())
    for pid in ids:
        props = json.loads((out / "props" / f"{pid}.json").read_text())
        words = props["words"]
        for k, sh in enumerate(props["spec"]["shots"]):
            if sh.get("date", {}).get("top", "").startswith("CAPÍTULO"):
                continue
            a, b = sh["start_s"], sh["end_s"]
            fala = " ".join(w["word"] for w in words if a - 0.2 <= w["start"] < b)
            if not fala:
                continue
            img = tmp / f"{pid}_{k}.jpg"
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{(a + b) / 2:.2f}", "-i", str(out / f"{pid}_video.mp4"), "-frames:v", "1", "-vf", "scale=768:-2", str(img)], check=True)
            txt, prov = ask(PROMPT.format(fala=fala), [str(img)], prov="local")
            j = json_of(txt) or {"ok": None, "motivo": txt[:120]}
            r = {"cena": pid, "tomada": k, "t": round(a, 1), "fundo": sh.get("scene", {}).get("bg"), "fala": fala, **j}
            res.append(r)
            if j.get("ok") is False:
                bad += 1
                print(f"REPROVA {pid}#{k} t={a:.1f}s {r['fundo']}: {j.get('motivo')} | «{fala[:70]}»", flush=True)
    (out / "beat_match.json").write_text(json.dumps(res, ensure_ascii=False, indent=1))
    print(f"{len(res)} tomadas, {bad} reprovadas")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
