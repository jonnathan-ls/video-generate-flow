#!/usr/bin/env python3
"""Confere a Regra 8 do CLAUDE.md (usuário, 2026-12-04): toda regra, limite, corte ou critério cita a fonte na mesma linha.

Escopo:
  - CLAUDE.md e AGENTS.md
  - .claude/skills/**/*.md, .claude/agents/**/*.md, .claude/hooks/**/*.py
  - knowledge/**/*.md (exceto knowledge/referencias/**, tempos.md, registro.md, perfil-e-temas-*)
  - rubrics/**/*.md
  - studio/escolha-estilo/README.md, studio/fisica/README.md, studio/estilos/*/README.md

Fontes aceitas na mesma linha:
  - análise de vídeo de referência: `ref:` / `(ref:`
  - fala/decisão do usuário com data: `usuário` + ano `20XX` (ex.: `(usuário, 2026-12-04)`)
  - exceção de segurança: `(segurança)` (upload privado/aprovação e login/2FA/CAPTCHA/termos/.env)

Uso:
  python3 pipeline/validate/regras_check.py [--resumo] [arquivo ...]
Saída:
  arquivo:linha de cada regra sem fonte (ou contagem por arquivo com --resumo).
  Código 1 se houver alguma regra sem fonte; 0 se nenhuma.
"""
from __future__ import annotations

import argparse
import ast
import re
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]

LIST_ITEM_RE = re.compile(r"^\s*(?:[-*+]|\d+[.)])\s+")
TABLE_SEP_RE = re.compile(r"^\s*\|[\s\-:|]+\|\s*$")

CRITERION_RE = re.compile(
    r"(?:"
    r"\bnunca\b|"
    r"\bsempre\b|"
    r"\bobrigat[oó]ri[oa]s?\b|"
    r"\bproibid[oa]s?\b|"
    r"\bno\s+m[aá]ximo\b|"
    r"\bno\s+m[ií]nimo\b|"
    r"\bm[aá]xim[oa]s?\b|"
    r"\bm[ií]nim[oa]s?\b|"
    r"\bmáx\.?(?!\w)|"
    r"\bmín\.?(?!\w)|"
    r"(?:≤|≥|<|>)\s*~?\s*[−-]?\d|"
    r"\bdevem?\b|"
    r"\bn[aã]o\s+podem?\b|"
    r"\bcorte\b|"
    r"\bnota\b"
    r")",
    re.I,
)

PROSE_RULE_RE = re.compile(
    r"(?:"
    r"\bproibid[oa]s?\b|"
    r"\bobrigat[oó]ri[oa]s?\b|"
    r"\bnunca\b|"
    r"\bno\s+m[aá]ximo\b|"
    r"\bno\s+m[ií]nimo\b|"
    r"^\s*(?:\*\*)?Regras?(?:\s*\([^)]*\))?:\s*|"
    r"^\s*\*\*Regra\s+do\b|"
    r"^\s*\*\*Thumbnail\s+proibida"
    r")",
    re.I,
)

FORBIDDEN_LICENSE_RE = re.compile(
    r"(?:\blicen[cç]a\s+comercial\b|knowledge/licenses\.md|\bR13\b|\bNONCOMMERCIAL\b)",
    re.I,
)

SOURCE_RE = re.compile(
    r"(?:"
    r"\(ref:|"
    r"(?<!\w)ref:|"
    r"\busu[aá]rio[^)\n]{0,40}20\d{2}|"
    r"20\d{2}[^)\n]{0,20}\busu[aá]rio\b|"
    r"\(seguran[cç]a\)|"
    r";\s*seguran[cç]a\)"
    r")",
    re.I,
)

EXCLUDED_REL_PATHS = {
    ("knowledge", "tempos.md"),
    ("knowledge", "crescimento", "insumos", "registro.md"),
}

SKIP_SECTION_RE = re.compile(
    r"^##\s+(?:"
    r"Medi[cç][oõ]es\b|"
    r"Medidas\b|"
    r"Calibra[cç][aã]o\b|"
    r"Validar\s+tema\b|"
    r"Busca\s+no\s+Brasil\b|"
    r"O\s+que\s+o\s+YouTube\s+diz\b|"
    r"O\s+que\s+diz\s+o\s+YouTube\b|"
    r"O\s+que\s+os\s+canais\b|"
    r"O\s+que\s+se\s+sabe\b|"
    r"Aprofundamento\b|"
    r"Requisitos\s+do\s+YPP\b|"
    r"Fatos\s+de\s+plataforma\b|"
    r"Som\s+do\s+Short\b|"
    r"Outliers\s+Reais\b|"
    r"Caderno\b|"
    r"M[eé]tricas\b|"
    r"1\.\s+Monetiza[cç][aã]o|"
    r"2\.\s+Divulga[cç][aã]o|"
    r"4\.\s+Requisitos\s+do\s+YPP|"
    r"Monetiza[cç][aã]o:"
    r")",
    re.I,
)

HOOK_CONST_RE = re.compile(r"^\s*(?:(?:MAX|MIN|LIMIT|NONCOMMERCIAL|PROIBID)[A-Z0-9_]*\s*=|AVISO\s*=\s*\d)")


def is_checked_path(path: Path) -> bool:
    """Retorna True se o arquivo entra no escopo da trava (Regra 8 do CLAUDE.md)."""
    suf = path.suffix.lower()
    if suf not in (".md", ".py"):
        return False
    try:
        rel = path.resolve().relative_to(REPO)
    except ValueError:
        return False
    parts = rel.parts
    if not parts:
        return False
    if parts in EXCLUDED_REL_PATHS:
        return False
    if suf == ".py":
        return len(parts) >= 3 and parts[:2] == (".claude", "hooks") and "__pycache__" not in parts
    if parts in (("CLAUDE.md",), ("AGENTS.md",)):
        return True
    if len(parts) >= 3 and parts[:2] == ("knowledge", "criador") and parts[-1].startswith("perfil-e-temas-"):
        return False
    if parts[0] == "knowledge":
        return len(parts) < 2 or parts[1] != "referencias"
    if parts[0] == "rubrics":
        return True
    if len(parts) >= 2 and parts[0] == ".claude" and parts[1] in ("skills", "agents"):
        return True
    if parts in (("studio", "escolha-estilo", "README.md"), ("studio", "fisica", "README.md")):
        return True
    if len(parts) == 4 and parts[:2] == ("studio", "estilos") and parts[3] == "README.md":
        return True
    return False


def iter_default_files() -> list[Path]:
    files: list[Path] = []
    for root_file in (REPO / "CLAUDE.md", REPO / "AGENTS.md"):
        if root_file.is_file():
            files.append(root_file)
    for base in (
        REPO / "knowledge",
        REPO / "rubrics",
        REPO / ".claude" / "skills",
        REPO / ".claude" / "agents",
        REPO / ".claude" / "hooks",
        REPO / "studio",
    ):
        if not base.exists():
            continue
        for pat in ("*.md", "*.py"):
            for p in sorted(base.rglob(pat)):
                if "node_modules" in p.parts or "__pycache__" in p.parts:
                    continue
                if p.is_file() and is_checked_path(p):
                    files.append(p)
    return sorted(set(files))


def check_python_hook(text: str) -> list[tuple[int, str]]:
    """Confere regras, limites e bloqueios em .claude/hooks/*.py."""
    lines = text.splitlines()
    violations: list[tuple[int, str]] = []

    for idx, line in enumerate(lines):
        lineno = idx + 1
        stripped = line.strip()
        if FORBIDDEN_LICENSE_RE.search(line):
            violations.append((lineno, stripped))
            continue
        if HOOK_CONST_RE.match(line):
            prev = lines[idx - 1] if idx > 0 else ""
            if not (SOURCE_RE.search(line) or (prev.strip().startswith("#") and SOURCE_RE.search(prev))):
                violations.append((lineno, stripped))

    try:
        tree = ast.parse(text)
    except SyntaxError:
        return violations

    for node in ast.walk(tree):
        if isinstance(node, (ast.Module, ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)):
            if not node.body or not isinstance(node.body[0], ast.Expr):
                continue
            val = node.body[0].value
            if not (isinstance(val, ast.Constant) and isinstance(val.value, str)):
                continue
            start_ln = node.body[0].lineno
            doc_lines = val.value.splitlines()
            for offset, dline in enumerate(doc_lines):
                if not LIST_ITEM_RE.match(dline):
                    continue
                # Agrupa continuação indentada do mesmo item de lista no docstring
                block_lines = [dline]
                k = offset + 1
                while k < len(doc_lines) and doc_lines[k].strip() and not LIST_ITEM_RE.match(doc_lines[k]) and doc_lines[k].startswith(" "):
                    block_lines.append(doc_lines[k])
                    k += 1
                joined = " ".join(x.strip() for x in block_lines)
                if CRITERION_RE.search(joined) and not SOURCE_RE.search(joined):
                    violations.append((start_ln + offset, dline.strip()))

    seen: set[int] = set()
    uniq: list[tuple[int, str]] = []
    for ln, txt in sorted(violations):
        if ln not in seen:
            seen.add(ln)
            uniq.append((ln, txt))
    return uniq


def check_text(text: str, is_python: bool = False) -> list[tuple[int, str]]:
    """Retorna lista de (numero_da_linha_1based, texto_da_linha) para regras sem fonte."""
    if is_python:
        return check_python_hook(text)

    lines = text.splitlines()
    violations: list[tuple[int, str]] = []
    in_fence = False
    in_skipped = False
    in_frontmatter = len(lines) > 0 and lines[0].strip() == "---"

    for idx, line in enumerate(lines):
        lineno = idx + 1
        stripped = line.strip()

        if in_frontmatter:
            if lineno > 1 and stripped == "---":
                in_frontmatter = False
            continue

        if stripped.startswith(("```", "~~~")):
            in_fence = not in_fence
            continue
        if in_fence or not stripped:
            continue

        if FORBIDDEN_LICENSE_RE.search(line):
            violations.append((lineno, stripped))
            continue

        if stripped.startswith("#"):
            if SKIP_SECTION_RE.match(stripped):
                in_skipped = True
            elif re.match(r"^#{1,2}\s+", stripped):
                in_skipped = False
            continue
        if in_skipped:
            continue

        is_list = bool(LIST_ITEM_RE.match(line))
        is_table = False
        is_table_header = False
        if stripped.startswith("|"):
            if TABLE_SEP_RE.match(line):
                continue
            if idx + 1 < len(lines) and TABLE_SEP_RE.match(lines[idx + 1]):
                is_table_header = True
            else:
                is_table = True

        if is_table_header:
            continue

        line_no_code = re.sub(r"`[^`]*`", "", line)
        if is_list or is_table:
            if CRITERION_RE.search(line_no_code) and not SOURCE_RE.search(line):
                violations.append((lineno, stripped))
        elif PROSE_RULE_RE.search(line_no_code) and not SOURCE_RE.search(line):
            violations.append((lineno, stripped))

    return violations


def check_file(path: Path) -> list[tuple[int, str]]:
    return check_text(path.read_text(encoding="utf-8"), is_python=path.suffix.lower() == ".py")


def rel_label(path: Path) -> str:
    try:
        return str(path.resolve().relative_to(REPO))
    except ValueError:
        return str(path)


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description="Verifica fonte obrigatória em regras (CLAUDE.md Regra 8).")
    ap.add_argument("--resumo", action="store_true", help="Mostra apenas a contagem por arquivo")
    ap.add_argument("arquivos", nargs="*", help="Arquivos específicos (padrão: varre todo o escopo)")
    args = ap.parse_args(argv)

    if args.arquivos:
        files = [Path(p) if Path(p).is_absolute() else (REPO / p) for p in args.arquivos]
    else:
        files = iter_default_files()

    total = 0
    files_with_issues = 0
    for f in files:
        if not f.exists():
            continue
        hits = check_file(f)
        if not hits:
            continue
        files_with_issues += 1
        total += len(hits)
        label = rel_label(f)
        if args.resumo:
            print(f"{label}: {len(hits)}")
        else:
            for lineno, snippet in hits:
                print(f"{label}:{lineno}: {snippet[:140]}")

    if args.resumo:
        print(f"Total: {total} regra(s) sem fonte em {files_with_issues} arquivo(s) (de {len(files)} verificados)")
    return 1 if total else 0


if __name__ == "__main__":
    sys.exit(main())
