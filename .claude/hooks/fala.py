#!/usr/bin/env python3
"""Como Claude fala com o usuário (regras que ele já teve de repetir; CLAUDE.md §Comunicação).

Eventos:
  Stop                       → confere a resposta final; se falhar, pede reescrita (decision: block).
  PreToolUse AskUserQuestion → pergunta técnica ao usuário é bloqueada (decisão técnica é do Claude).

Conceitos verificados na resposta final (fora de blocos de código):
  1. Curta: no máximo 3 pontos, uma linha cada (passos numerados de ação do usuário não contam).
  2. Sem bastidor técnico: nome de arquivo, caminho, extensão de programa.
  3. Link do app pelo IP da rede, nunca localhost.
  4. Sem código interno (B03, T01, S05, CP2, mo01, F13, R16, L02...): descrever a cena ou a regra.
Linha longa (só isso): não bloqueia. Uma reescrita relê a conversa inteira (6 reescritas = 0,74 milhão de
tokens, medido em 2026-11-25), e linha longa é falha leve; fica registrada e vira lembrete na próxima mensagem
do usuário (evento UserPromptSubmit). Excesso de pontos, bastidor, localhost e código interno seguem bloqueando.
Escape: se o usuário pediu detalhe técnico na última mensagem, ou se o hook já pediu uma reescrita
neste turno (stop_hook_active), a resposta passa. Nunca bloqueia ferramenta, só a forma da resposta.
"""
from __future__ import annotations

import json
import os
import re
import sys

AVISO = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".fala_aviso.json")
LINHA_LONGA = "linha(s) com mais de"

MAX_PONTOS = 3
MAX_LINHAS = 5          # 3 pontos + uma abertura curta + um link
MAX_CHARS_LINHA = 220   # "uma linha" num celular, com folga

CODIGO = re.compile(r"(?<![\w/.-])(?:B\d{2}|T\d{2}|S\d{2}|SH\d|CP\d|mo\d{2}|F\d{1,2}|R\d{1,2}|L\d{2}|GAN|ANC|PNT|VIN)(?![\w/.-])")
LOCAL = re.compile(r"\b(localhost|127\.0\.0\.1|0\.0\.0\.0)\b", re.I)
ARQUIVO = re.compile(r"(?<![\w/:.-])(?:[\w-]+/)+[\w.-]+|\b[\w-]+\.(?:py|md|json|sh|mjs|js|ts|tsx|toml|yaml|yml|wav|mp4|srt|txt|sqlite|html)\b")
URL = re.compile(r"https?://\S+")
PEDIU_TECNICO = re.compile(r"(t[eé]cnic|detalh|arquivo|caminho|c[oó]digo|script|commit|diff|log\b|lista tudo|completo|explica)", re.I)
TERMO_TECNICO = re.compile(
    r"\b(gpu|cpu|cuda|nvenc|libx26[45]|codec|ffmpeg|lufs|dbtp|json|script|python|three\.?js|remotion|webgl|vulkan|"
    r"kokoro|whisper|onnx|modelo de ia|checkpoint|render(?:izador)?|engine|motor|pipeline|api|token|cache|fps|bitrate|"
    r"sample rate|kit|hook|subagente|agente|prompt)\b", re.I)


def texto_sem_codigo(t: str) -> str:
    return re.sub(r"```.*?```", "", t, flags=re.S)


def ultima_fala(payload: dict) -> tuple[str, str]:
    """(última resposta do assistente, última mensagem real do usuário)."""
    resp = payload.get("last_assistant_message") or ""
    user = ""
    try:
        linhas = open(payload["transcript_path"], encoding="utf-8").read().splitlines()
    except Exception:
        return resp, user
    ultimo_texto = ""
    for ln in linhas:
        try:
            e = json.loads(ln)
        except Exception:
            continue
        msg = e.get("message") or {}
        cont = msg.get("content")
        if e.get("type") == "user":
            if isinstance(cont, str):
                user, ultimo_texto = cont, ""
            elif isinstance(cont, list) and any(c.get("type") == "text" for c in cont if isinstance(c, dict)) \
                    and not any(c.get("type") == "tool_result" for c in cont if isinstance(c, dict)):
                user = " ".join(c.get("text", "") for c in cont if isinstance(c, dict) and c.get("type") == "text")
                ultimo_texto = ""
        elif e.get("type") == "assistant" and isinstance(cont, list):
            for c in cont:
                if isinstance(c, dict) and c.get("type") == "text" and c.get("text", "").strip():
                    ultimo_texto = c["text"]
    return (resp or ultimo_texto), user


def problemas(resp: str) -> list[str]:
    corpo = texto_sem_codigo(resp)
    linhas = [l.strip() for l in corpo.splitlines() if l.strip()]
    passos = [l for l in linhas if re.match(r"^\d+[.)]\s", l)]
    resto = [l for l in linhas if l not in passos and not re.match(r"^#+\s|^\|", l)]
    pontos = [l for l in resto if re.match(r"^[-*•]\s", l)]
    out = []
    if len(pontos) > MAX_PONTOS or len(resto) > MAX_LINHAS:
        out.append(f"longa demais ({len(pontos)} pontos, {len(resto)} linhas): no máximo {MAX_PONTOS} pontos de uma linha, "
                   "só o que ele decide ou precisa saber (ação dele vai em passos numerados)")
    longas = [l for l in resto if len(l) > MAX_CHARS_LINHA]
    if longas:
        out.append(f"{len(longas)} linha(s) com mais de {MAX_CHARS_LINHA} caracteres: cada ponto cabe numa linha")
    sem_url = URL.sub("", corpo)
    if LOCAL.search(corpo):
        out.append("link com localhost: use o link pelo IP da rede (python3 pipeline/catalogo/link.py <pagina>)")
    arqs = sorted(set(m.group(0) for m in ARQUIVO.finditer(sem_url)))
    if arqs:
        out.append("bastidor técnico na resposta (" + ", ".join(arqs[:4]) + "): diga o que aconteceu, sem nome de arquivo ou programa")
    cods = sorted(set(m.group(0) for m in CODIGO.finditer(sem_url)))
    if cods:
        out.append("código interno (" + ", ".join(cods[:6]) + "): descreva a cena ou a regra com palavras")
    return out


def stop(payload: dict) -> None:
    if payload.get("stop_hook_active"):
        return
    resp, user = ultima_fala(payload)
    if not resp.strip() or PEDIU_TECNICO.search(user or ""):
        return
    p = problemas(resp)
    if p and all(LINHA_LONGA in x for x in p):
        try:
            json.dump({"sessao": payload.get("session_id", ""), "problema": p[0]}, open(AVISO, "w"), ensure_ascii=False)
        except Exception:
            pass
        return
    if p:
        print(json.dumps({"decision": "block", "reason":
            "Reescreva só a resposta final ao usuário (CLAUDE.md §Comunicação), sem refazer o trabalho: " + "; ".join(p) + "."},
            ensure_ascii=False))


def pergunta(payload: dict) -> None:
    qs = (payload.get("tool_input") or {}).get("questions") or []
    txt = " ".join(q.get("question", "") + " " + " ".join(o.get("label", "") + " " + o.get("description", "")
                                                          for o in q.get("options", [])) for q in qs)
    termos = sorted(set(m.group(0).lower() for m in TERMO_TECNICO.finditer(txt)))
    if len(termos) >= 2:
        print(json.dumps({"hookSpecificOutput": {"hookEventName": "PreToolUse", "permissionDecision": "deny",
              "permissionDecisionReason": "Pergunta técnica (" + ", ".join(termos[:5]) + "): decisão técnica é sua; "
              "decida, explique em uma frase simples e pergunte ao usuário só o que é decisão do canal, sem jargão."}},
              ensure_ascii=False))


def lembrete(payload: dict) -> None:
    try:
        a = json.load(open(AVISO))
        os.remove(AVISO)
    except Exception:
        return
    if a.get("sessao") == payload.get("session_id", ""):
        print(json.dumps({"hookSpecificOutput": {"hookEventName": "UserPromptSubmit", "additionalContext":
              "Na resposta anterior: " + a.get("problema", "") + ". Nesta, cada ponto em uma linha curta."}},
              ensure_ascii=False))


def main() -> None:
    try:
        payload = json.load(sys.stdin)
    except Exception:
        return
    ev = payload.get("hook_event_name", "")
    if ev == "Stop":
        stop(payload)
    elif ev == "UserPromptSubmit":
        lembrete(payload)
    elif ev == "PreToolUse" and payload.get("tool_name") == "AskUserQuestion":
        pergunta(payload)


if __name__ == "__main__":
    main()
