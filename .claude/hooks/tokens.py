#!/usr/bin/env python3
"""Registro passivo de gasto de tokens em sessoes.csv (sem travas nem tetos provisórios sem fonte; usuário, 2026-12-04).

No fim de cada resposta (Stop) grava em sessoes.csv uma linha do turno (ações, contexto no fim, tokens relidos).
"""
import json
import os
import sys
import time

AQUI = os.path.dirname(os.path.abspath(__file__))
ESTADO = os.path.join(AQUI, ".tokens_estado.json")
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
        s.update(ajudantes=0, producao=0)
        if "base" not in s:
            s["base"] = inicial(d.get("transcript_path", ""))
        salvar(e)
        return

    if ev != "PreToolUse":
        return
    s["acoes"] = s.get("acoes", 0) + 1
    s["relidos"] = s.get("relidos", 0) + contexto(d.get("transcript_path", ""))
    salvar(e)



if __name__ == "__main__":
    try:
        main()
    except SystemExit:
        raise
    except Exception:
        pass  # a trava nunca quebra o trabalho por erro próprio
