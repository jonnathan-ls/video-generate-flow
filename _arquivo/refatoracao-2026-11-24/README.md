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

## Antes e depois (palavras, `wc -w`)
| Camada | Antes | Depois |
|---|---|---|
| `CLAUDE.md` | 854 | 673 |
| `ESTADO.md` | 1.442 | 597 |
| Skills do canal (sem remotion/impeccable) | 14.377 em 22 arquivos | 10.339 em 12 (11 skills + 1 etapa) |
| Agentes | 1.179 em 8 | 287 em 2 |
| Aprendizados do canal (learnings + mistakes + style-guide + brand-assets) | 2.108 em 4 | 582 em 1 |
| Rubricas de roteiro | dentro de 2 skills | `rubrics/roteiro.md` 680, só na revisão |
O que pesa de fato é o que entra por etapa: mapa de cenas = `CLAUDE.md` + `video` + a etapa ≈ 2,1 mil palavras (antes, a mesma etapa não existia e o render lia CLAUDE + skill do estilo + audio + roteiro ≈ 4,2 mil, sem contar o prompt do estilo, que segue inteiro).
