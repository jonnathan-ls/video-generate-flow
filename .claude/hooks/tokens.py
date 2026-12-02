#!/usr/bin/env python3
"""Trava automática de gasto de tokens (regra do usuário, 2026-11-25).

Por quê: cada ação relê a conversa inteira. Medido no quadro 1 do cemitério: 216 ações x ~143 mil
tokens de conversa = ~31 milhões lidos (22% da cota). Numa sessão nova a conversa tem ~35 mil.

1. Conversa longa: não bloqueia mais (o usuário pediu em 2026-11-25: a trava parava até pedidos simples). Acima de
   (tamanho inicial + AVISO), a cada mensagem do usuário lembra o Claude de oferecer sessão nova no fim do pedido.
2. Ajudantes: no máximo MAX_AJUDANTES chamadas de Agent genéricas por mensagem do usuário. Os ajudantes de
   produção (producer, reviewer) têm teto próprio MAX_PRODUCAO: a skill video manda cada bloco pesado para um
   deles, em sequência (GPU única), e um vídeo de ~10 min tem ~8-10 blocos + revisão.
3. Registro: no fim de cada resposta (Stop) grava em sessoes.csv uma linha do turno (ações, ajudantes,
   contexto no fim, tokens relidos = soma do contexto a cada ação). Serve para recalibrar os números abaixo.

AVISO, MAX_AJUDANTES e MAX_PRODUCAO são provisórios (2026-11-25). Bloqueios vão para tokens.log; recalibrar
com ~10 bloqueios ou ~5 vídeos em sessoes.csv (ver se travou trabalho legítimo ou deixou passar gasto alto).
"""
import json
import os
import sys
import time

AVISO = 100_000  # provisório: acima do tamanho inicial + isto, só sugere sessão nova no fim do pedido (nunca bloqueia)
MAX_AJUDANTES = 3   # genéricos (Explore, general-purpose...): o paralelo largo que estourou a cota
MAX_PRODUCAO = 12   # provisório: ~10 blocos + 2 revisões de um vídeo longo numa mensagem
PRODUCAO = ("producer", "reviewer")
# app, lista de tarefas, passar a tarefa adiante e ferramentas que só falam com o usuário (cartão de
# plugin/skill, pergunta): não releem trabalho e barrá-las travou o cartão de plugins numa conversa longa.
LIVRES = ("mcp__ccd_", "ToolSearch", "SuggestPluginInstall", "SuggestSkills", "AskUserQuestion")
AQUI = os.path.dirname(os.path.abspath(__file__))
ESTADO = os.path.join(AQUI, ".tokens_estado.json")
LOG = os.path.join(AQUI, "tokens.log")
REGISTRO = os.path.join(AQUI, "sessoes.csv")


def registrar(sid, s, ctx):
    """Uma linha por turno: o que a resposta gastou."""
    if not s.get("acoes"):
        return
    novo = not os.path.exists(REGISTRO)
    try:
        with open(REGISTRO, "a") as f:
            if novo:
                f.write("data,sessao,base,acoes,ajudantes,producao,contexto_fim,relidos\n")
            f.write(f"{time.strftime('%Y-%m-%d %H:%M')},{sid[:8]},{s.get('base', 0)},{s['acoes']},"
                    f"{s.get('ajudantes', 0)},{s.get('producao', 0)},{ctx},{s.get('relidos', 0)}\n")
    except Exception:
        pass


def carregar():
    try:
        return json.load(open(ESTADO))
    except Exception:
        return {}


def salvar(e):
    try:
        json.dump(e, open(ESTADO, "w"))
    except Exception:
        pass


def contexto(caminho):
    """Tamanho da conversa na última resposta do modelo (entrada + cache), lido do fim do registro."""
    try:
        with open(caminho, "rb") as f:
            f.seek(0, 2)
            f.seek(max(0, f.tell() - 400_000))
            linhas = f.read().decode("utf-8", "ignore").splitlines()
    except Exception:
        return 0
    for l in reversed(linhas):
        try:
            u = json.loads(l).get("message", {}).get("usage")
        except Exception:
            continue
        if u:
            return u.get("input_tokens", 0) + u.get("cache_read_input_tokens", 0) + u.get("cache_creation_input_tokens", 0)
    return 0


def inicial(caminho):
    """Tamanho da conversa na primeira resposta do modelo: o que carrega sozinho (medido 71 mil em 2026-11-25)."""
    try:
        with open(caminho, encoding="utf-8", errors="ignore") as f:
            for l in f:
                if '"usage"' not in l:
                    continue
                u = json.loads(l).get("message", {}).get("usage")
                if u:
                    return u.get("input_tokens", 0) + u.get("cache_read_input_tokens", 0) + u.get("cache_creation_input_tokens", 0)
    except Exception:
        pass
    return 0


def negar(motivo, registro):
    with open(LOG, "a") as f:
        f.write(time.strftime("%Y-%m-%d %H:%M ") + registro + "\n")
    print(json.dumps({"hookSpecificOutput": {"hookEventName": "PreToolUse",
                                             "permissionDecision": "deny",
                                             "permissionDecisionReason": motivo}}))
    sys.exit(0)


def main():
    d = json.load(sys.stdin)
    ev, sid = d.get("hook_event_name"), d.get("session_id", "?")
    e = carregar()
    s = e.setdefault(sid, {"ajudantes": 0, "extra": 0})

    if ev == "Stop":
        registrar(sid, s, contexto(d.get("transcript_path", "")))
        s.update(acoes=0, relidos=0)
        salvar(e)
        return

    if ev == "UserPromptSubmit":
        ctx = contexto(d.get("transcript_path", ""))
        s.update(ajudantes=0, producao=0)
        if "base" not in s:
            s["base"] = inicial(d.get("transcript_path", ""))
        salvar(e)
        if s["base"] and ctx > s["base"] + AVISO:
            print(json.dumps({"hookSpecificOutput": {"hookEventName": "UserPromptSubmit", "additionalContext":
                f"Conversa com {ctx // 1000} mil tokens (começou com {s['base'] // 1000} mil). Não bloqueie nada: "
                "ao terminar o que ele pediu agora, se a próxima etapa for independente, ofereça seguir numa sessão nova."}}))
        return

    if ev != "PreToolUse":
        return
    tool = d.get("tool_name", "")
    s["acoes"] = s.get("acoes", 0) + 1
    s["relidos"] = s.get("relidos", 0) + contexto(d.get("transcript_path", ""))
    salvar(e)
    if tool.startswith(LIVRES):
        return

    if tool in ("Agent", "Task"):
        if (d.get("tool_input") or {}).get("subagent_type") in PRODUCAO:
            s["producao"] = s.get("producao", 0) + 1
            salvar(e)
            if s["producao"] > MAX_PRODUCAO:
                negar(f"Trava de tokens: {MAX_PRODUCAO} ajudantes de produção nesta mensagem (teto provisório). "
                      "Diga ao usuário em uma linha quantos blocos faltam e siga na próxima mensagem dele.",
                      f"producao>{MAX_PRODUCAO} sessão={sid[:8]}")
            return
        s["ajudantes"] += 1
        salvar(e)
        if s["ajudantes"] > MAX_AJUDANTES:
            negar(f"Trava de tokens: já foram {MAX_AJUDANTES} ajudantes nesta mensagem do usuário. Cada ajudante gasta "
                  "a cota da sessão. Não abra mais: junte o trabalho nos que já rodaram ou faça direto, e diga ao "
                  "usuário em uma linha quantos queria abrir e por quê.",
                  f"ajudantes>{MAX_AJUDANTES} sessão={sid[:8]}")



if __name__ == "__main__":
    try:
        main()
    except SystemExit:
        raise
    except Exception:
        pass  # a trava nunca quebra o trabalho por erro próprio
