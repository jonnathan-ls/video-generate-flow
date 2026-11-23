# Estado para retomar (2026-11-22, noite)

Leia `CLAUDE.md` e a skill do estilo em uso. O histórico antigo (protocolos, rubricas de produção, orchestra) está em `_arquivo/`.

## Reestruturação (2026-11-22)
- O Low-Poly de 15 s feito com o protocolo completo saiu igual ou pior que o original com brief curto. Por isso o protocolo foi arquivado e o trabalho passou a seguir **CLAUDE.md enxuto + skills** (`.claude/skills/`).
- Teste das skills: Saigon 15 s refeito só com CLAUDE.md + `estilo-lowpoly` + `audio` → `media/catalogo/15s/ps_lowpoly_skill.mp4` (gates PASS, 2 rodadas de quadros, render 34 s). Medição em `lab/teste-skills/medicao.md`. **Falta a nota do usuário** (comparar com `ps_lowpoly` e `ps_lowpoly_protocolo` no catálogo: `python3 pipeline/catalogo/galeria.py`).
- `orchestra/review/` ficou no lugar (tem alterações de outras sessões no working tree).

## Vídeo do Vietnã
- Roteiro curto `channels/pt-br-historia/videos/2026-11-19-guerra-do-vietna/script_12min.md`; voz em `media/pt-br-historia/vietna/voz12/`.
- Estilo aprovado para seguir: Low-Poly (âncora de 60 s com nota 7–8: `media/catalogo/60s/lowpoly_vietna_gancho.mp4`; faltou textura no mar e acabamento).
- **Próximo:** se a nota do 15 s da skill for ≥ 7, produzir o vídeo inteiro em Low-Poly por blocos (`scenes/ANC.js` como modelo), seguindo o fluxo do CLAUDE.md.

## Vídeo do Vietnã em Low-Poly, por blocos (iniciado 2026-11-22)
- Plano de blocos, decisões e medição: `lab/vietna-lowpoly/medicao.md`. Saída: `media/pt-br-historia/vietna/lowpoly/`.
- Pronto: nada renderizado ainda (sessão 1 só leu e decidiu; voz do Saigon 15 s confirmada pm_santa).
- Próximo: ponte (voz + cena PNT) → B01 → B02 → `previa_1.mp4` → nota do usuário.
- **Fact-check do roteiro cortado antes de qualquer publicação** (pendente, não feito).

## Pendências antes de publicar
- Termos comerciais do Flow (se alguma imagem do Flow for usada). Fact-check do texto cortado contra `sources.md`.
- Thumbnail e título já aprovados (packaging.md).

## Tempos medidos
Em `knowledge/tempos.md` e na seção "Tempos medidos" de cada skill.
