---
name: canal
description: Gestão do canal no YouTube - checklist de configuração do Studio, rotina de cada vídeo publicado (checkpoints 24h/72h/7d/28d), coleta de métricas reais (Analytics API → data/metrics.sqlite) e revisão semanal. Use para conferir se o canal está pronto, acompanhar um vídeo ou responder "como está o canal".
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
4. Checkpoints (rodar `analytics.py coleta <id>` antes de cada um; agente `analyst`, skill `postmortem`):
   - **24 h:** impressões, CTR, views. CTR < 60% da mediana do canal com ≥ 1.000 impressões e sem teste rodando → trocar thumb.
   - **72 h:** retenção aos 30 s, duração média, origem do tráfego.
   - **7 d:** curva de retenção (tabela `retencao`), inscritos por 1.000 views → post-mortem v1.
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

## 4. Revisão semanal (segunda) e mensal
Skill `weekly-review` com os dados do item 3. No máximo 3 ajustes por semana, cada um com o número que o justifica.
