#!/usr/bin/env python3
"""Ponte: aplica os bloqueios do repositório (.claude/hooks/guard.py e execucao.py) quando quem
trabalha é o Antigravity (agy). Os bloqueios são do repositório; este arquivo só traduz o formato
de entrada/saída do Antigravity para o dos mesmos scripts. Doc do formato:
https://antigravity.google/docs/hooks (PreToolUse: toolCall{name,args} → decision allow|deny).
"""
from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
SCRIPTS = [REPO / ".claude" / "hooks" / "guard.py", REPO / ".claude" / "hooks" / "execucao.py"]


def traduz(call: dict) -> tuple[str, dict] | None:
    nome, a = call.get("name", ""), call.get("args") or {}
    if nome == "run_command":
        return "Bash", {"command": a.get("CommandLine", ""), "description": a.get("toolSummary", "")}
    if nome in ("write_file", "write_to_file"):
        return "Write", {"file_path": a.get("Path") or a.get("TargetFile", ""),
                         "content": a.get("Content") or a.get("CodeContent", "")}
    if nome in ("edit_file", "replace_file_content", "multi_replace_file_content"):
        return "Edit", {"file_path": a.get("Path") or a.get("TargetFile", ""),
                        "new_string": a.get("Replacement") or a.get("ReplacementContent")
                        or json.dumps(a, ensure_ascii=False)}
    return None


def responde(decisao: str, motivo: str = "") -> None:
    out = {"decision": decisao}
    if motivo:
        out["reason"] = motivo
    print(json.dumps(out, ensure_ascii=False))
    sys.exit(0)


def main() -> None:
    try:
        payload = json.load(sys.stdin)
    except Exception:
        responde("allow")
    t = traduz(payload.get("toolCall") or {})
    if not t:
        responde("allow")
    entrada = json.dumps({"tool_name": t[0], "tool_input": t[1], "transcript_path": ""}, ensure_ascii=False)
    for s in SCRIPTS:
        r = subprocess.run([sys.executable, str(s)], input=entrada, capture_output=True, text=True,
                           cwd=REPO, timeout=20)
        if r.returncode == 2:
            responde("deny", r.stderr.strip())
        try:
            hs = json.loads(r.stdout).get("hookSpecificOutput", {}) if r.stdout.strip() else {}
        except Exception:
            hs = {}
        if hs.get("permissionDecision") == "deny":
            responde("deny", hs.get("permissionDecisionReason", "bloqueado pelo repositório"))
    responde("allow")


if __name__ == "__main__":
    main()
