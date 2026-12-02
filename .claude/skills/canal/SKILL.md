---
name: canal
description: Gestão do canal no YouTube - checklist de configuração do Studio, rotina de cada vídeo publicado (checkpoints 24h/72h/7d/28d e post-mortem), coleta de métricas reais (Analytics API → data/metrics.sqlite), revisão semanal e mensal. Use para conferir se o canal está pronto, acompanhar um vídeo ou responder "como está o canal".
---
# Canal

Fonte única de configuração: `knowledge/channel-setup.md` (tabela com estado de cada item). Marca e playlists: `channels/<canal>/brand.md`.
Métrica só de fonte real: Studio ou `data/metrics.sqlite`. Nunca estimar (CLAUDE.md, regra 1).

## 1. Canal pronto para postar (conferir antes do 1º upload e a cada mês)
| Item | Onde no Studio | Esperado |
|---|---|---|
| Nome, @, foto, banner, descrição | Personalização > Perfil | preenchidos (`brand.md`) |
| Marca d'água | Personalização > Branding | `marca-dagua-150.png`, vídeo inteiro |
| Padrões de upload | Configurações > Padrões de upload | Privado, Educação, PT-BR, licença padrão, comentários com revisão de spam |
| Público | Configurações > Canal > Configurações avançadas | "não é para crianças" |
| Recursos avançados | Configurações > Canal > Qualificação | Ativado (thumbnail própria, vídeo > 15 min, link externo) |
| Playlists | Conteúdo > Playlists | as séries de `brand.md`; cada vídeo entra numa |
| Guia Início | Personalização > Layout | depois do 1º vídeo: trailer + vídeo em destaque + Playlists |
| Analytics por API | `pipeline/research/analytics.py login` | `secrets/oauth_token.json` existe |
Claude confere lendo o Studio (só leitura). Clique em Salvar e qualquer termo ficam com o usuário quando for aceite; o resto Claude faz e mostra.

## 2. Ciclo de um vídeo
1. Upload **privado** (skill `publicar`): título, descrição com fontes, capítulos, `.srt`, playlist, thumbnail.
2. Thumbnail: gerar no Flow no estilo do vídeo (3 opções) e testar também o gerador do Studio ("Ask Studio", 2026) se aparecer. Subir 3 no **Testar e comparar**.
3. Aprovação do usuário → `approval.md` → público ou agendado.
4. Checkpoints (rodar `analytics.py coleta <id>` antes de cada um; diagnóstico pela seção 4):
   - **24 h:** impressões, CTR, views. CTR < 60% da mediana do canal com ≥ 1.000 impressões e sem teste rodando → trocar thumb.
   - **48–72 h:** retenção aos 30 s, duração média, origem do tráfego; primeira leitura da curva (queda aos 30 s, trechos planos ou íngremes) — Aprilynne lê o gráfico 2 dias depois (iUNQyMGAx8s 8:16).
   - **7 d:** curva de retenção (`pipeline/research/retencao_quedas.py <pasta> --salvar` aponta frase e bloco de cada queda), inscritos por 1.000 views → post-mortem v1.
   - **28 d:** post-mortem final → `learnings.md`.
5. Registrar em `channels/<canal>/videos/<id>/metrics.md`: valor, data e "fonte: Analytics API" ou "fonte: Studio (print)".

## 3. Coleta de métricas
```bash
python3 pipeline/research/analytics.py login        # uma vez; o usuário clica Permitir
python3 pipeline/research/analytics.py coleta        # todos os vídeos do canal
python3 pipeline/research/analytics.py mostra <ID>
```
- Pré-requisito único: cliente OAuth "App para computador" no projeto Google Cloud `lacre-pesquisa`, salvo em `secrets/oauth_client.json` (fora do git). APIs ligadas: YouTube Analytics API e YouTube Data API v3. Grátis.
- Tabelas: `video` (id, título, data), `video_metric` (uma linha por métrica por coleta), `retencao` (curva por 1% do vídeo).
- Impressões/CTR por API podem não vir para canal novo: nesse caso ler no Studio (Análises > Alcance) e anotar com print.

## 4. Diagnóstico e post-mortem (`videos/<id>/postmortem.md`)
Árvore fixa, nesta ordem (limiares provisórios, da referência antiga do canal; recalibrar com 10 vídeos):
1. **Impressões baixas** (< 50% da mediana do canal) → tema/demanda.
2. **CTR baixo** (< 70% da mediana) → embalagem.
3. **Retenção aos 30 s** < 65% (longo) → o gancho não confirmou a promessa ou demorou.
4. **Quedas no meio** → `python3 pipeline/research/retencao_quedas.py <pasta-do-video> --salvar` dá tempo, frase e bloco; classificar (enchimento, tangente, visual monótono, áudio). Ferramentas e métodos: skill `crescimento`.
5. **Assistido bom e inscritos/1.000 baixo** → promessa do canal pouco clara ou falta chamar o próximo vídeo.
6. **Short:** visto < 60% → quadro 0 e primeira frase.

`postmortem.md`: métricas (tabela com fonte e data), diagnóstico pela árvore, comparação com as hipóteses do `structure.md`, `## Lições` (1 a 3), decisão sobre experimentos. No 28 d, as lições vão para `learnings.md` (nova = hipótese; confirmada em 2 vídeos = obrigatória; contradita em 2 = revogada, a linha fica) e o vídeo passa a `analyzed`.

## 5. Revisão semanal (segunda) e mensal
- **Semanal** → `channels/<canal>/reviews/semana-<AAAA-WW>.md`: vídeos da semana vs. mediana; melhor e pior, com o porquê pela árvore; experimentos (`experiments.md`); caderno de aprendizados pendente; até 3 ajustes, cada um com o número que o justifica.
- **Mensal:** tendência de 28 dias (inscritos, horas, views, RPM); formatos a dobrar, manter ou cortar; `competitors.md`; progresso para o YPP (`knowledge/benchmarks.md`) e checklist de risco (`knowledge/crescimento/ypp-risco.md`); no máximo 3 mudanças propostas ao usuário.
