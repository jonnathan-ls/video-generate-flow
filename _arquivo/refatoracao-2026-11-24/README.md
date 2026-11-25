# Refatoração das instruções (2026-11-24)

Motivo: as instruções estavam espalhadas, repetidas e com regra velha; o vídeo bom saiu do prompt inteiro do estilo + brief curto. Agora a skill `video` diz a etapa e manda abrir **uma** referência por vez. Nada aqui é lido para produzir.

| Saiu | Por quê | Foi para |
|---|---|---|
| skills `estilo-lowpoly`, `-popup`, `-inktoon`, `-softclay`, `-diorama`, `-painted` | 6 cópias do mesmo texto | skill `estilo` (tabela dos estilos) |
| skills `script`, `review`, `video-structure` | sobrepunham a `roteiro` | skill `roteiro` §Processo + `rubrics/roteiro.md` |
| skills `postmortem`, `weekly-review` | repetiam a `canal` | skill `canal` §4 e §5 |
| skills `select`, `niche-research` | fluxo antigo (backlog semanal, nicho já decidido) | radar atual: skill `radar` |
| agentes `analyst`, `operator`, `packager`, `scriptwriter`, `strategist`, `trend-researcher` | só repetiam a skill da etapa | a skill da etapa; ficam `producer` e `reviewer` |
| `.agents/skills/*` (cópias) e `.codex/agents` | espelhos desatualizados para outros assistentes | `.agents/skills/<nome>` agora é atalho para `.claude/skills/<nome>` |
| `channels/*/mistakes.md`, `style-guide.md`, `brand-assets.md` | regra velha (colagem, 50–75 min, −14 LUFS) ou vazia | princípios vivos em `learnings.md` §Regras; proibições de thumb na skill `package`; tom na `roteiro` |
| `knowledge/channel-description.md`, `longform-production-lessons.md`, `production-recipes.md` | texto de uma vez só / kit antigo | — |
| `research/niche-pt-br-2026-11-19-v1-SUPERADA.md` | versão superada | — |
| Vietnã no `ESTADO.md` | histórico de um vídeo publicado | `ESTADO-vietna-ate-2026-11-24.md` |

Entrou (adaptado do fluxo de edição de Lucas Leite, github.com/LeiteZ/fluxo-de-edicao, MIT): mapa de cenas aprovado por imagem antes do render e busca de materiais com licença (`video/etapas/mapa-de-cenas.md`); zoom em foto e ofício de movimento (skill `estilo`); sincronia e camadas de som (skill `audio`); caderno de aprendizados (`learnings.md`); medir a câmera da referência (proposta em `knowledge/referencias/README.md`).

Referências antigas dentro de pastas de vídeos já publicados e do `lab/` foram mantidas como registro do que aconteceu.
