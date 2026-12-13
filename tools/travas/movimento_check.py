#!/usr/bin/env python3
"""Gate de movimento e passe do tédio por fluxo óptico (Farneback, 30 fps, largura 480 px).

Fontes das réguas (medidas em knowledge/referencias/medicoes/auditoria-tecnicas-2026-12-04.md §2.2):
- Régua do estilo fotorreal-codigo (tools/midia/catalogo/15s/fotorreal_codigo_cao.mp4; estilo/SKILL.md:29; usuário, 2026-11-22):
    fluxo total 3,10 %/s · câmera 2,76 %/s · próprio 3,56 %/s · pixels mov. próprio 33,8% · quase parados 8,2%
- Referência de qualidade Ampulheta II Guerra (knowledge/referencias/externas/ampulheta-segunda-guerra.md:4,12,21):
    fluxo total 9,04 %/s · câmera 9,09 %/s · próprio 8,40 %/s · pixels mov. próprio 37,0% · quase parados 13,4%
- Referência de qualidade Coliseu Deconstructed 3D (knowledge/referencias/externas/deconstructed-coliseu.md:11,20):
    fluxo total 12,28 %/s · câmera 11,78 %/s · próprio 5,71 %/s · pixels mov. próprio 38,1% · quase parados 4,5%
- Referência History In Bold Mussolini (knowledge/referencias/externas/history-in-bold-mussolini.md:7,12):
    fluxo total 2,84 %/s · câmera 2,37 %/s · próprio 2,79 %/s · pixels mov. próprio 18,0% · quase parados 29,8%
- Passe do tédio da abertura (0–60 s): evento visual/corte a cada ≤ 2,0 s (mapa-de-cenas.md:18; estilo/SKILL.md:31;
    tecnicas-por-area.md:120; knowledge/hooks.md:22). Corpo (> 60 s): ≤ 5,0 s (video/SKILL.md:33; tecnicas-por-area.md:137).
- Nada parado > ~3 s e cena inteira viva, não efeito sutil (usuário, 2026-11-19, 2026-11-22, 2026-12-05;
    knowledge/regras.md; feedback-collage-ceiling.md:8,11).

Uso:
  python3 tools/travas/movimento_check.py <video.mp4> [--dur N] [--regua ref.mp4]
      [--nivel referencia|estilo] [--intro 60] [--events events.json] [--json saida.json]

Sai com código 1 se algum critério FALHAR; 0 se PASS. Só lê arquivos; nunca altera mídia.
"""
from __future__ import annotations

import argparse
import json
import os
import subprocess
import sys
from pathlib import Path

try:
    import cv2
    import numpy as np
except ModuleNotFoundError:
    venv_py = Path(__file__).resolve().parents[2] / "tools" / "ambientes" / "ferramentas" / "bin" / "python"
    if venv_py.is_file() and os.path.abspath(sys.executable) != str(venv_py):
        os.execv(str(venv_py), [str(venv_py), *sys.argv])
    raise

# Réguas medidas das referências do usuário (auditoria-tecnicas.md §2.2)
REGUAS = {
    "estilo": {
        "nome": "Régua do estilo fotorreal-codigo (fotorreal_codigo_cao.mp4)",
        "fonte": "estilo/SKILL.md:29; usuário 2026-11-22; auditoria-tecnicas.md §2.2",
        "fluxo_total_pct_s": 3.10,
        "camera_pct_s": 2.76,
        "proprio_pct_s": 3.56,
        "pixels_proprio_pct": 33.8,
        "quase_parados_pct": 8.2,
    },
    "ampulheta": {
        "nome": "Ampulheta II Guerra (régua de qualidade do usuário)",
        "fonte": "ampulheta-segunda-guerra.md:4,12,21; auditoria-tecnicas.md §2.2",
        "fluxo_total_pct_s": 9.04,
        "camera_pct_s": 9.09,
        "proprio_pct_s": 8.40,
        "pixels_proprio_pct": 37.0,
        "quase_parados_pct": 13.4,
    },
    "coliseu": {
        "nome": "Coliseu Deconstructed 3D (régua de qualidade do usuário)",
        "fonte": "deconstructed-coliseu.md:11,20; auditoria-tecnicas.md §2.2",
        "fluxo_total_pct_s": 12.28,
        "camera_pct_s": 11.78,
        "proprio_pct_s": 5.71,
        "pixels_proprio_pct": 38.1,
        "quase_parados_pct": 4.5,
    },
}

# Limites do passe do tédio (mapa-de-cenas.md:18; estilo/SKILL.md:31; tecnicas-por-area.md:120,137)
TEDIO_INTRO_MAX_S = 2.0   # ref: TOHQXdCAo5k 9:22; 5zu8s38ZwtQ 7:28; mapa-de-cenas.md:18
TEDIO_CORPO_MAX_S = 5.0   # ref: 5zu8s38ZwtQ 7:17; PIjeg7mAF4g 5:01; video/SKILL.md:33
PLANO_MIN_FLUXO_PCT_S = 3.10  # piso por plano = régua do estilo fotorreal_codigo_cao.mp4 (estilo/SKILL.md:29; usuário, 2026-11-22)
PLANO_MAX_PARADOS_PCT = 13.4  # teto de quadros quase parados por plano = Ampulheta II Guerra (auditoria-tecnicas.md §2.2)


def probe_video(src: str) -> tuple[int, int, float]:
    out = subprocess.run(
        [
            "ffprobe", "-v", "error", "-select_streams", "v:0",
            "-show_entries", "stream=width,height:format=duration",
            "-of", "json", src,
        ],
        capture_output=True, text=True, check=True,
    ).stdout
    info = json.loads(out)
    st = info["streams"][0]
    dur = float(info.get("format", {}).get("duration") or 0.0)
    return int(st["width"]), int(st["height"]), dur


def measure_video(src: str, dur: float | None = None, fps: int = 30, width: int = 480) -> dict:
    w0, h0, full_dur = probe_video(src)
    use_dur = min(dur, full_dur) if (dur is not None and full_dur > 0) else (dur or full_dur)
    h = int(round(h0 * width / w0 / 2) * 2)

    cmd = ["ffmpeg", "-v", "error"]
    if dur is not None:
        cmd += ["-t", str(dur)]
    cmd += [
        "-i", src,
        "-vf", f"fps={fps},scale={width}:{h}:flags=area",
        "-pix_fmt", "gray", "-f", "rawvideo", "-",
    ]
    raw = subprocess.run(cmd, capture_output=True, check=True).stdout
    n = len(raw) // (width * h)
    if n < 2:
        raise RuntimeError(f"Vídeo muito curto para medir fluxo óptico: {n} quadros ({src})")
    fr = np.frombuffer(raw[: n * width * h], np.uint8).reshape(n, h, width)

    # Detecção de cortes por diferença média absoluta (mesmo método da auditoria-tecnicas.md §2)
    dif = np.array(
        [float(np.mean(np.abs(fr[i].astype(np.int16) - fr[i - 1].astype(np.int16)))) for i in range(1, n)],
        dtype=np.float64,
    )
    thr = max(12.0, float(np.median(dif)) * 6.0)
    cuts = [i + 1 for i, d in enumerate(dif) if d > thr]
    bounds = [0] + cuts + [n]

    yy, xx = np.mgrid[0:h, 0:width]
    xs = (xx - width / 2.0).ravel()
    ys = (yy - h / 2.0).ravel()
    A = np.stack([np.ones_like(xs), xs, ys], axis=1)
    pinv = np.linalg.pinv(A)

    mag_f = np.full(n - 1, np.nan)
    cam_f = np.full(n - 1, np.nan)
    res_f = np.full(n - 1, np.nan)
    frac_f = np.full(n - 1, np.nan)
    p95_f = np.full(n - 1, np.nan)
    zoom_f = np.full(n - 1, np.nan)

    cut_set = set(cuts)
    for i in range(1, n):
        if i in cut_set:
            continue
        flow = cv2.calcOpticalFlowFarneback(fr[i - 1], fr[i], None, 0.5, 4, 21, 3, 7, 1.5, 0)
        u = flow[..., 0].ravel()
        v = flow[..., 1].ravel()
        cu = pinv @ u
        cv_ = pinv @ v
        pu = A @ cu
        pv = A @ cv_
        mag = np.hypot(u, v)
        cam = np.hypot(pu, pv)
        res = np.hypot(u - pu, v - pv)
        idx = i - 1
        mag_f[idx] = float(mag.mean())
        cam_f[idx] = float(cam.mean())
        res_f[idx] = float(res.mean())
        frac_f[idx] = float((res > 0.5).mean())
        p95_f[idx] = float(np.percentile(res, 95))
        zoom_f[idx] = float((cu[1] + cv_[2]) / 2.0)

    # Conversão px (480) -> % da largura da tela por segundo
    px_to_pct_s = (100.0 / width) * fps

    planos = []
    for idx_p, (a, b) in enumerate(zip(bounds[:-1], bounds[1:]), start=1):
        sl = slice(max(a, 0), max(b - 1, 0))
        m = mag_f[sl]
        c = cam_f[sl]
        r = res_f[sl]
        fr_ = frac_f[sl]
        z = zoom_f[sl]
        ok = ~np.isnan(m)
        if not ok.any():
            continue
        fluxo_pct_s = float(np.nanmean(m)) * px_to_pct_s
        cam_pct_s = float(np.nanmean(c)) * px_to_pct_s
        prop_pct_s = float(np.nanmean(r)) * px_to_pct_s
        pix_prop = float(np.nanmean(fr_)) * 100.0
        parados = float(np.mean(m[ok] < 0.05)) * 100.0
        zoom_pct_s = float(np.nanmean(z)) * fps * 100.0
        planos.append({
            "plano": f"P{idx_p}",
            "ini_s": round(a / fps, 3),
            "fim_s": round(b / fps, 3),
            "dur_s": round((b - a) / fps, 2),
            "fluxo_pct_s": round(fluxo_pct_s, 2),
            "camera_pct_s": round(cam_pct_s, 2),
            "proprio_pct_s": round(prop_pct_s, 2),
            "pixels_proprio_pct": round(pix_prop, 1),
            "quadros_quase_parados_pct": round(parados, 1),
            "zoom_pct_s": round(zoom_pct_s, 2),
        })

    ok_all = ~np.isnan(mag_f)
    total = {
        "arquivo": src,
        "dur_s": round(n / fps, 2),
        "n_quadros": int(n),
        "n_planos": len(planos),
        "cortes_s": [round(c / fps, 2) for c in cuts],
        "cortes_por_min": round(len(cuts) / (n / fps) * 60.0, 1),
        "fluxo_pct_s": round(float(np.nanmean(mag_f)) * px_to_pct_s, 2),
        "camera_pct_s": round(float(np.nanmean(cam_f)) * px_to_pct_s, 2),
        "proprio_pct_s": round(float(np.nanmean(res_f)) * px_to_pct_s, 2),
        "pixels_proprio_pct": round(float(np.nanmean(frac_f)) * 100.0, 1),
        "quadros_quase_parados_pct": round(float(np.mean(mag_f[ok_all] < 0.05)) * 100.0, 1),
        "plano_mais_longo_s": max((p["dur_s"] for p in planos), default=0.0),
    }

    # Janelas deslizantes de 2,0 s (passo 0,5 s) para detectar trechos lentos dentro de planos longos
    win_frames = int(round(2.0 * fps))
    step_frames = int(round(0.5 * fps))
    janelas_lentas = []
    if len(mag_f) >= win_frames:
        for start in range(0, len(mag_f) - win_frames + 1, step_frames):
            seg = mag_f[start : start + win_frames]
            ok_s = ~np.isnan(seg)
            if ok_s.any():
                fl = float(np.nanmean(seg)) * px_to_pct_s
                if fl < PLANO_MIN_FLUXO_PCT_S:
                    janelas_lentas.append({
                        "ini_s": round(start / fps, 2),
                        "fim_s": round((start + win_frames) / fps, 2),
                        "fluxo_pct_s": round(fl, 2),
                    })

    return {
        "total": total,
        "planos": planos,
        "janelas_2s_lentas": janelas_lentas,
        "meta": {"fps": fps, "width": width, "dur_alvo_s": round(use_dur, 2)},
    }


def load_visual_events(path: str) -> list[float]:
    data = json.loads(Path(path).read_text(encoding="utf-8"))
    evs = data.get("events", data if isinstance(data, list) else [])
    times = []
    for e in evs:
        if isinstance(e, dict) and e.get("kind") not in ("ambient", "silence") and e.get("visual", True):
            if "t" in e:
                times.append(float(e["t"]))
    return sorted(set(times))


def evaluate(meas: dict, regua: dict, intro_s: float, nivel: str, visual_events: list[float] | None) -> dict:
    tot = meas["total"]
    planos = meas["planos"]

    # Piso total: nível 'referencia' cobra Ampulheta II Guerra (9,04 %/s); nível 'estilo' cobra régua do estilo (3,10 %/s ou --regua)
    min_total_fluxo = regua["fluxo_total_pct_s"]
    min_total_cam = regua["camera_pct_s"]
    min_pixels_prop = REGUAS["estilo"]["pixels_proprio_pct"]  # 33,8% (fotorreal_codigo_cao.mp4)
    max_parados_total = REGUAS["ampulheta"]["quase_parados_pct"]  # 13,4% (Ampulheta II Guerra)

    planos_parados = [
        p for p in planos
        if p["fluxo_pct_s"] < PLANO_MIN_FLUXO_PCT_S or p["quadros_quase_parados_pct"] > PLANO_MAX_PARADOS_PCT
    ]

    # Passe do tédio: intro (0..intro_s) <= 2,0 s; corpo (> intro_s) <= 5,0 s
    tedio_intro = []
    tedio_corpo = []
    # Plano que atravessa o fim da intro é medido em duas partes: o trecho até intro_s com o limite da
    # intro e o resto com o do corpo (antes, um plano único de 0 s até o fim era julgado todo como intro).
    for p in planos:
        partes = [(p["ini_s"], min(p["fim_s"], intro_s), True), (max(p["ini_s"], intro_s), p["fim_s"], False)]
        for ini, fim, in_intro in partes:
            if fim - ini <= 0:
                continue
            limit = TEDIO_INTRO_MAX_S if in_intro else TEDIO_CORPO_MAX_S
            if fim - ini <= limit + 0.05:
                continue
            if visual_events is not None:
                # Se eventos visuais foram fornecidos, verifica maior lacuna dentro do trecho
                pts = [ini] + [t for t in visual_events if ini < t < fim] + [fim]
                max_gap = max(b - a for a, b in zip(pts[:-1], pts[1:]))
                if max_gap <= limit + 0.05:
                    continue
                entry = f"{p['plano']} ({ini:.2f}-{fim:.2f}s, gap {max_gap:.2f}s > {limit:.1f}s)"
            else:
                entry = f"{p['plano']} ({ini:.2f}-{fim:.2f}s, dur {fim - ini:.2f}s > {limit:.1f}s)"
            (tedio_intro if in_intro else tedio_corpo).append(entry)

    checks = {
        "fluxo_total": {
            "ok": tot["fluxo_pct_s"] >= min_total_fluxo,
            "valor": f"{tot['fluxo_pct_s']:.2f} %/s (mín. {min_total_fluxo:.2f} %/s — {regua['nome']})",
        },
        "camera_total": {
            "ok": tot["camera_pct_s"] >= min_total_cam,
            "valor": f"{tot['camera_pct_s']:.2f} %/s (mín. {min_total_cam:.2f} %/s — {regua['nome']})",
        },
        "movimento_proprio": {
            "ok": tot["pixels_proprio_pct"] >= min_pixels_prop,
            "valor": f"{tot['pixels_proprio_pct']:.1f}% pixels / {tot['proprio_pct_s']:.2f} %/s (mín. {min_pixels_prop:.1f}% — régua estilo)",
        },
        "quadros_quase_parados": {
            "ok": tot["quadros_quase_parados_pct"] <= max_parados_total,
            "valor": f"{tot['quadros_quase_parados_pct']:.1f}% (máx. {max_parados_total:.1f}% — Ampulheta II Guerra)",
        },
        "planos_parados": {
            "ok": not planos_parados,
            "valor": (
                "0 planos parados"
                if not planos_parados
                else [
                    f"{p['plano']} ({p['ini_s']:.2f}-{p['fim_s']:.2f}s: {p['fluxo_pct_s']:.2f}%/s, parados {p['quadros_quase_parados_pct']:.1f}%)"
                    for p in planos_parados
                ]
            ),
        },
        "passe_tedio_intro": {
            "ok": not tedio_intro,
            "valor": f"0 trechos > {TEDIO_INTRO_MAX_S:.1f}s na intro (0–{intro_s:.0f}s)" if not tedio_intro else tedio_intro,
        },
    }
    if tot["dur_s"] > intro_s:
        checks["passe_tedio_corpo"] = {
            "ok": not tedio_corpo,
            "valor": f"0 trechos > {TEDIO_CORPO_MAX_S:.1f}s no corpo" if not tedio_corpo else tedio_corpo,
        }

    ok = all(c["ok"] for c in checks.values())
    return {
        "resultado": "PASS" if ok else "FAIL",
        "nivel": nivel,
        "regua": regua,
        "referencias_comparacao": {
            "fotorreal_estilo": REGUAS["estilo"]["fluxo_total_pct_s"],
            "ampulheta_ii_guerra": REGUAS["ampulheta"]["fluxo_total_pct_s"],
            "coliseu_3d": REGUAS["coliseu"]["fluxo_total_pct_s"],
        },
        "checks": checks,
    }


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description="Gate de movimento e passe do tédio (fluxo óptico vs. referências do usuário).")
    ap.add_argument("video", help="Arquivo de vídeo (.mp4)")
    ap.add_argument("--dur", type=float, default=None, help="Medir só os primeiros N segundos (padrão: vídeo inteiro)")
    ap.add_argument("--regua", default=None, help="Vídeo de régua opcional para medir dinamicamente")
    ap.add_argument("--nivel", choices=("referencia", "estilo"), default="referencia",
                    help="Régua padrão: 'referencia' (Ampulheta 9,04 %/s) ou 'estilo' (fotorreal 3,10 %/s)")
    ap.add_argument("--intro", type=float, default=60.0, help="Duração da intro para limite ≤ 2,0 s (padrão: 60 s)")
    ap.add_argument("--events", default=None, help="JSON de eventos visuais para checar lacunas intra-plano no passe do tédio")
    ap.add_argument("--json", dest="json_out", default=None, help="Salvar relatório JSON neste caminho")
    a = ap.parse_args(argv)

    meas = measure_video(a.video, dur=a.dur)
    if a.regua:
        rm = measure_video(a.regua, dur=min(15.0, a.dur) if a.dur else 15.0)
        regua = {
            "nome": f"Régua medida ({Path(a.regua).name})",
            "fonte": f"medido em {a.regua}; estilo/SKILL.md:29; usuário, 2026-11-22",
            "fluxo_total_pct_s": rm["total"]["fluxo_pct_s"],
            "camera_pct_s": rm["total"]["camera_pct_s"],
            "proprio_pct_s": rm["total"]["proprio_pct_s"],
            "pixels_proprio_pct": rm["total"]["pixels_proprio_pct"],
            "quase_parados_pct": rm["total"]["quadros_quase_parados_pct"],
        }
    else:
        regua = REGUAS["ampulheta"] if a.nivel == "referencia" else REGUAS["estilo"]

    evs = load_visual_events(a.events) if a.events else None
    ev_res = evaluate(meas, regua, a.intro, a.nivel, evs)
    out = {**meas, **ev_res}

    if a.json_out:
        Path(a.json_out).parent.mkdir(parents=True, exist_ok=True)
        Path(a.json_out).write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")

    tot = meas["total"]
    print(f"Arquivo: {a.video} ({tot['dur_s']:.2f}s, {tot['n_planos']} planos, {tot['cortes_por_min']:.1f} cortes/min)")
    print(f"Medido : fluxo {tot['fluxo_pct_s']:.2f} %/s | câmera {tot['camera_pct_s']:.2f} %/s | "
          f"próprio {tot['proprio_pct_s']:.2f} %/s ({tot['pixels_proprio_pct']:.1f}% px) | parados {tot['quadros_quase_parados_pct']:.1f}%")
    print(f"Réguas : estilo 3,10 %/s | Ampulheta 9,04 %/s | Coliseu 12,28 %/s")
    for k, c in ev_res["checks"].items():
        print(f"{'PASS' if c['ok'] else 'FAIL'}  {k}: {c['valor']}")
    print("Planos :")
    for p in meas["planos"]:
        flag = " [PARADO]" if (p["fluxo_pct_s"] < PLANO_MIN_FLUXO_PCT_S or p["quadros_quase_parados_pct"] > PLANO_MAX_PARADOS_PCT) else ""
        tflag = " [>2s]" if (p["ini_s"] < a.intro and p["dur_s"] > TEDIO_INTRO_MAX_S + 0.05) else ""
        print(f"  {p['plano']:>3s} {p['ini_s']:5.2f}-{p['fim_s']:5.2f}s ({p['dur_s']:4.2f}s) | "
              f"fluxo {p['fluxo_pct_s']:5.2f}%/s | cam {p['camera_pct_s']:5.2f}%/s | "
              f"prop {p['proprio_pct_s']:5.2f}%/s ({p['pixels_proprio_pct']:4.1f}% px) | "
              f"parados {p['quadros_quase_parados_pct']:4.1f}%{flag}{tflag}")
    print(ev_res["resultado"])
    return 0 if ev_res["resultado"] == "PASS" else 1


if __name__ == "__main__":
    sys.exit(main())
