#!/usr/bin/env python3
"""Como Claude executa trabalho pesado (usuário, 2026-11-22, 2026-11-24).

PreToolUse Bash:
  1. GPU sempre (CLAUDE.md regra 4; usuário, 2026-11-24): bloqueia codificar com libx264/libx265, Chrome com SwiftShader ou
     sem GPU, e rodar modelo forçado no processador. Se a GPU falhar, conserta; nunca cai para a CPU (usuário, 2026-11-24).
  2. Estimativa antes de render (usuário, 2026-11-22, 2026-11-24):
     só roda se a descrição do comando (ou a última fala do Claude) disser o tempo esperado
     ("~5 min, medido" / "chute: 10 min"). Basta pôr a estimativa na descrição do comando.
Comandos de leitura (grep, cat, ls...) e --help passam sempre (usuário, 2026-11-24).
"""
from __future__ import annotations

import json
import re
import sys

LEITURA = re.compile(r"^\s*(cd\s+\S+\s*(&&|;)\s*)?(grep|rg|egrep|find|ls|cat|head|tail|wc|sed -n|echo|printf|git\s+(log|show|diff|grep|status|commit|add|mv))\b")
CPU = [
    (re.compile(r"(-c:v|-vcodec|-codec:v)\s+libx26[45]\b"), "codificar com libx264/libx265 (use h264_nvenc)"),
    (re.compile(r"swiftshader|--use-gl=swiftshader|--use-angle=swiftshader", re.I), "Chrome com SwiftShader (use --use-angle=vulkan)"),
    (re.compile(r"--disable-gpu\b"), "Chrome sem GPU"),
    (re.compile(r"--device[ =]+[\"']?cpu\b|device=[\"']cpu[\"']|--cpu\b|--gl=swangle|--gl=swiftshader", re.I), "modelo ou render forçado no processador"),
    (re.compile(r"CUDA_VISIBLE_DEVICES=(\"\"|''|-1)(\s|$)"), "GPU escondida do programa"),
]
# Só render (o usuário decide em cima da espera; pergunta e ferramenta rápida não precisam de estimativa, 2026-11-24)
LONGO = re.compile(r"(^|[;&|(]\s*|\b(bash|sh|node|npx|exec|nohup|time)\s+)(\S*/)?(bloco\.sh|short\.sh|render\.mjs|render_all\.sh|filme\.sh|blender)\b", re.M)  # executado, não citado
LEVE = re.compile(r"(--help|\s-h\b|--so-som|--dry|--list|--lista)")
ESTIMATIVA = re.compile(r"(~|≈|\bcerca de\b|\buns\b|estimativa|chute|medid)|\d+([,.]\d+)?\s*(min|minutos?|s\b|seg|segundos?|h\b|horas?)", re.I)


def ultima_fala_claude(path: str) -> str:
    try:
        linhas = open(path, encoding="utf-8").read().splitlines()[-60:]
    except Exception:
        return ""
    for ln in reversed(linhas):
        try:
            e = json.loads(ln)
        except Exception:
            continue
        if e.get("type") == "assistant":
            for c in (e.get("message") or {}).get("content") or []:
                if isinstance(c, dict) and c.get("type") == "text" and c.get("text", "").strip():
                    return c["text"]
    return ""


def sem_texto(cmd: str) -> str:
    """Tira o que é texto e não execução: corpo de heredoc e strings entre aspas."""
    cmd = re.sub(r"<<-?\s*['\"]?(\w+)['\"]?[^\n]*\n.*?\n\s*\1\s*(\n|$)", "\n", cmd, flags=re.S)
    return cmd


def sem_aspas(cmd: str) -> str:
    return re.sub(r"'[^']*'|\"[^\"]*\"", "''", cmd)


def negar(motivo: str) -> None:
    print(json.dumps({"hookSpecificOutput": {"hookEventName": "PreToolUse", "permissionDecision": "deny",
                                             "permissionDecisionReason": motivo}}, ensure_ascii=False))
    sys.exit(0)


def main() -> None:
    try:
        payload = json.load(sys.stdin)
    except Exception:
        return
    if payload.get("tool_name") != "Bash":
        return
    inp = payload.get("tool_input") or {}
    cmd = sem_texto(str(inp.get("command", "")))
    if LEITURA.match(cmd):
        return
    for rx, o_que in CPU:
        if rx.search(sem_aspas(cmd)):
            negar(f"GPU sempre (CLAUDE.md regra 4; usuário, 2026-11-24): {o_que}. Se a GPU falhou, conserte a causa; não troque para o processador.")
    if LONGO.search(sem_aspas(cmd)) and not LEVE.search(cmd):
        desc = str(inp.get("description", ""))
        if not ESTIMATIVA.search(desc) and not ESTIMATIVA.search(ultima_fala_claude(payload.get("transcript_path", ""))):
            negar("Execução longa sem estimativa: diga ao usuário quanto tempo vai levar e se é medido "
                  "(knowledge/tempos.md) ou chute; ponha também na descrição do comando (ex.: '~5 min, medido') e rode de novo.")


if __name__ == "__main__":
    main()
