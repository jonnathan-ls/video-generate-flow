# ai-youtube-channel

Sistema para operar canais no YouTube com IA: estratégia, pesquisa, roteiro, produção, operação de plataforma e análise. O usuário valida e direciona; a IA executa.

- **Regras, fluxo e mapa:** [CLAUDE.md](CLAUDE.md) (versão enxuta de 2026-11-22)
- **Como fazer cada coisa:** skills em `.claude/skills/` (estilos, `audio`, `legenda`, `roteiro`, `publicar`, pesquisa)
- **Onde paramos:** [ESTADO.md](ESTADO.md)
- **Laboratório (testes, separado da produção):** [lab/README.md](lab/README.md)
- **Histórico (protocolos antigos, orchestra):** [_arquivo/](_arquivo/README.md)

## Enforcement automático
- `.claude/hooks/guard.py` (PreToolUse) bloqueia:
  - mudança de status fora do gate;
  - aprovação sem a citação do usuário;
  - publicação/agendamento sem janela aprovada (shell e navegador);
  - modelos de licença não comercial.
- `pipeline/validate/`:
  - `status_gate.py`: a única forma de avançar o status;
  - `script_check.py`;
  - `packaging_check.py`.

## Estado da implementação
- [x] Governança: constituição, protocolos editoriais, rubricas, agentes, skills, hooks, validadores, knowledge.
- [ ] Fase 0: pesquisa de nicho PT-BR
- [ ] Setup do canal (runbooks do YouTube Studio escritos durante a execução real)
- [ ] Pipeline de produção + protocolos de produção (voz, cenas, renderers, montagem, QA de render, metadados, upload)
- [ ] Analytics (coleta → SQLite) + rotinas agendadas
- [ ] Integração dos kits do usuário como renderers
- [ ] Canal EN
