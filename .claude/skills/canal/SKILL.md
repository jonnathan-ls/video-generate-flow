---
name: canal
description: Gestão do canal no YouTube - checklist de configuração do Studio, rotina de cada vídeo publicado (checkpoints 3h/24h/72h/7d/28d e post-mortem), coleta de métricas reais (Analytics API → data/metrics.sqlite), revisão semanal e mensal. Use para conferir se o canal está pronto, acompanhar um vídeo ou responder "como está o canal".
---
# Canal

Fonte única de configuração: `knowledge/channel-setup.md` (tabela com estado de cada item). Marca e playlists: seção "Canal no YouTube" de `knowledge/channel-setup.md` (usuário, 2026-12-07: sem pasta por canal no repositório).
Métrica só de fonte real: Studio ou `data/metrics.sqlite`. Nunca estimar (ref: SXN9SMLWLzw 49:32; -G34rwQFWcI 8:37).
**Metas de processo:** acompanhar metas sob nosso controle e views médias por longo, sem metas com prazo para inscritos; substituir "algoritmo" por "público" nas análises (ref: SXN9SMLWLzw 16:12; 5wvmDSMH9AM 18:52).

## 1. Canal pronto para postar (conferir antes do 1º upload e a cada mês)
| Item | Onde no Studio | Esperado |
|---|---|---|
| Nome, @, foto, banner, descrição | Personalização > Perfil | preenchidos (`knowledge/channel-setup.md`, incluindo arquétipo vibe/papel/valor, fórmula característica e foco único no YouTube no início — ref: 1S0mNJ9Mskc 1:08; n5upxXteYuY 4:29; EBMhiweVN2E 12:49; iUNQyMGAx8s 10:50) |
| Marca d'água | Personalização > Branding | `marca-dagua-150.png`, vídeo inteiro |
| Padrões de upload | Configurações > Padrões de upload | Privado, Educação, PT-BR, licença padrão, comentários com revisão de spam |
| Público | Configurações > Canal > Configurações avançadas | "não é para crianças" |
| Recursos avançados | Configurações > Canal > Qualificação | Ativado (thumbnail própria, vídeo longo acima de 15 min, link externo) |
| Recurso Hype | Ajuda oficial / Studio (< 500 mil inscritos) | conferir se está ativo no Brasil; confirmado, habilitar no CTA de roteiro/descrição (ref: oGjHGcmHin4 24:01, 24:38) |
| Playlists | Conteúdo > Playlists | as séries de `knowledge/channel-setup.md`; cada vídeo entra numa |
| Guia Início | Personalização > Layout | depois do 1º vídeo: trailer + vídeo em destaque + Playlists |
| Analytics por API | `pipeline/research/analytics.py login` | `secrets/oauth_token.json` existe |
Claude confere lendo o Studio (só leitura). Clique em Salvar e qualquer termo ficam com o usuário quando for aceite; o resto Claude faz e mostra.

## 2. Ciclo de um vídeo
1. Upload **privado** (skill `publicar`): título, descrição com fontes, capítulos, `.srt`, playlist, thumbnail.
2. Thumbnail: gerar no Flow no estilo do vídeo (3 opções; usuário, 2026-11-25) e testar também o gerador do Studio ("Ask Studio", 2026) se aparecer. Subir 3 no **Testar e comparar** (ref: 0TolBiTrUg4 25:48, 27:41; oGjHGcmHin4 4:04).
3. Aprovação do usuário → `approval.md` → público ou agendado.
4. Checkpoints (rodar `analytics.py coleta <id>` antes de cada um; diagnóstico pela seção 4):
   - **3 h:** conferir CTR e impressões contra o típico da mesma **série/categoria** (**só observa**, nada muda antes de 24 h — ref: iUNQyMGAx8s 7:30; cF0wTWOQE1s 5:43; 2g6hbhclpKo). Ler comentários nas primeiras 3 h e preparar rascunhos de resposta para o usuário publicar (ref: SXN9SMLWLzw 102:39). Se a aba Comunidade estiver liberada, preparar 1 post do vídeo (bastidor ou enquete) para o usuário aprovar (ref: n5upxXteYuY 14:57; segurança).
   - **24 h:** views, impressões e CTR. Só trocar se **views, impressões e CTR** estiverem todos abaixo do típico **e** retenção/AVD estiverem boas; se views e impressões estiverem altas com CTR baixo, **NÃO trocar** (expansão para público novo — ref: 0TolBiTrUg4 26:51). Com CTR e impressões na média, aguardar passar a **janela de tração do canal** (onde a faixa cinza "Típico neste período" inclina no Studio — ref: cF0wTWOQE1s 6:16). Ao trocar, testar nova thumb em A/B primeiro e mexer no título só após 2–3 dias, uma variável por vez, aguardando o efeito sem alterar mais de **1×/semana**, com a data anotada no `metrics.md` (ref: cF0wTWOQE1s 5:43, 6:50, 7:19; SXN9SMLWLzw 119:42, 123:48). Teste A/B: o vencedor é o de **maior participação no tempo de exibição**, não o de maior CTR (ref: 0TolBiTrUg4 26:51; oGjHGcmHin4 5:45; SXN9SMLWLzw 46:15).
   - **48–72 h:** retenção aos 30 s, duração média, origem do tráfego; primeira leitura da curva (queda aos 30 s, trechos planos ou íngremes) — 2 dias depois (ref: iUNQyMGAx8s 8:16; EBMhiweVN2E 32:49).
   - **7 d:** curva de retenção (`pipeline/research/retencao_quedas.py <pasta> --salvar` aponta frase e bloco de cada queda), inscritos por 1.000 views → post-mortem v1.
   - **28 d:** post-mortem final → `knowledge/regras.md` (Caderno). Reavaliar a thumb (vencedora inicial entre fãs pode perder tração em público amplo — ref: oGjHGcmHin4 6:23). **Nunca apagar vídeo fraco:** em vídeos antigos parados, enviar tráfego via **telas finais de vídeos ativos** + 1 Short derivado com ele como vídeo relacionado (ref: SXN9SMLWLzw 119:42, 120:46, 120:53, 124:47).
   - **Reflexão de 48 h:** registrar `## Reflexão 48 h` no `postmortem.md` ("o que funcionou, o que eu faria com mais tempo e se a meta de melhoria da ficha foi cumprida"), usando a resposta para definir a meta de 1 melhoria do próximo vídeo (ref: n5upxXteYuY 14:03; oC240AOSSRI 10:23).
5. Registrar em `videos/<id>/metrics.md`: valor, data e "fonte: Analytics API" ou "fonte: Studio (print)".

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
Árvore fixa, nesta ordem; "baixo" = abaixo do típico do canal no Studio (guia completo e 4 relatórios do Modo Avançado: `knowledge/crescimento/analise-metricas.md` — ref: EBMhiweVN2E 32:19; SXN9SMLWLzw 88:10, 93:24; IHDJkJpYC90; 2g6hbhclpKo):
1. **Impressões baixas** → tema/demanda.
2. **CTR baixo** → separar CTR por **origem de tráfego** antes de culpar a thumb (CTR cai naturalmente com alcance; ref: IHDJkJpYC90; 2g6hbhclpKo) → embalagem.
3. **Retenção aos 30 s baixa** (longo) → ler os 30 s como **teto da curva inteira** (ref: SXN9SMLWLzw 93:31): o gancho não confirmou a promessa ou demorou.
4. **Quedas no meio** → `python3 pipeline/research/retencao_quedas.py <pasta-do-video> --salvar` dá tempo, frase e bloco; **voltar 5–10 s antes** do timestamp da queda (ref: 2g6hbhclpKo), usar AVP junto de AVD (velocidade 2× corta AVD pela metade — ref: IHDJkJpYC90), ler a curva também pelas **marcas de capítulos** (saltos e quedas 10–15 s antes da troca por entregar o ponto cedo demais) e não cortar o final por padrão se uma queda pequena mantiver 30 s–1 min de valor ao público fiel (ref: SXN9SMLWLzw 93:24, 96:06, 96:54); classificar (enchimento, tangente, visual monótono, áudio). Ferramentas e métodos: skill `crescimento`.
5. **Assistido bom e inscritos/1.000 baixo** → promessa do canal pouco clara ou falta chamar o próximo vídeo.
6. **Short:** visto vs deslizado baixo → quadro 0 e primeira frase.

`postmortem.md`: ler antes `brief.md` (meta de melhoria e `experimento: sim`), `packaging.md` (título/thumb escolhidos e variantes A/B), `structure.md` (hipóteses), `script.md` (para cruzar quedas) e `metrics.md` (usuário, 2026-12-04). Registrar métricas (tabela com fonte e data), diagnóstico pela árvore, comparação com as hipóteses do `structure.md`, `## Reflexão 48 h` ("o que funcionou, o que faria com mais tempo, meta cumprida?" → alimenta a meta de melhoria do próximo vídeo; ref: oC240AOSSRI 10:23; n5upxXteYuY 14:03), `## Lições`, decisão sobre experimentos. No 28 d, as lições vão para `learnings.md` como hipótese e o vídeo passa a `analyzed`.

## 5. Revisão semanal (segunda), mensal e periódica
- **Semanal** → `knowledge/revisoes/semana-<AAAA-WW>.md`: vídeos da semana vs. mediana; melhor e pior, com o porquê pela árvore; experimentos (`knowledge/experimentos.md`); caderno de aprendizados pendente; acompanhar **fãs ativos / Destaque da comunidade** para preparar rascunhos de resposta ao usuário (ref: oGjHGcmHin4 8:20); reservar **hora semanal de estudo** (ref: oC240AOSSRI 6:57); até 3 ajustes, cada um com o número que o justifica (usuário, 2026-11-20; ref: 1S0mNJ9Mskc 24:42; n5upxXteYuY 20:13).
- **Mensal:** tendência de 28 dias (inscritos, horas, views, RPM); formatos a dobrar, manter ou cortar; `competitors.md` (acompanhar canais **1–2 passos à frente** — ref: e1wcnodjdzY 4:01); progresso para o YPP (`knowledge/benchmarks.md`) e checklist de risco (`knowledge/crescimento/ypp-risco.md`); no máximo 3 mudanças propostas ao usuário (usuário, 2026-11-20, 2026-11-24).
  Itens das referências (`knowledge/referencias/aprilynne/tecnicas-por-area.md` §1 e §9):
  - **Demografia, países e card de público:** atualizar a seção de público de `knowledge/channel-setup.md` com o dado real, listar os **próximos 5 mercados** além do Brasil para orientar dublagem/tradução e pautas, e conferir o card **"O que seu público assiste"** no Studio quando houver dado (ref: oGjHGcmHin4 12:25, 13:13; iUNQyMGAx8s 11:57; SXN9SMLWLzw 51:53; oC240AOSSRI 1:46).
  - **Dublagem automática:** conferir se está disponível para o canal e o que exige; decisão do usuário (ref: oGjHGcmHin4 13:37).
  - **Parcela da TV (Th11):** checar em `Análises > Público > Tipo de dispositivo`; a partir de **≥ 10%** vindo da TV, o **Teste dos 50%** (metade superior da thumb) é obrigatório nas thumbnails (ref: KE4zqD0ONDI 0:42–0:48, 1:25).
  - **Formatos repetíveis e outliers próprios:** destrinchar cada vídeo nosso acima da média e transformar sua estrutura em receita/formato repetível; focar em **1–3 formatos** consistentes até 100 mil inscritos (expandindo para 4–5 após 100k) (ref: EBMhiweVN2E 21:18; 659t-D3e0Z0 3:51; SXN9SMLWLzw 8:55, 13:23; mOFJLBV0LbM 7:15).
  - **Regra dos 10 vídeos no nicho e ritmo × qualidade:** tratar o nicho como hipótese e não julgar antes de 10 vídeos publicados; se muitos vídeos na mesma fórmula não tracionarem, mudar abordagem/formato em vez de repetir igual (ref: EBMhiweVN2E 6:31, 12:11, 12:28). No início, manter constância sem travar no perfeccionismo para o sistema achar o público certo; após ganhar domínio, flexibilizar cadência se necessário para elevar qualidade (ref: oGjHGcmHin4 10:39; EBMhiweVN2E 23:24; 5wvmDSMH9AM 22:49; iUNQyMGAx8s 4:28).
  - **Banco contínuo de ideias e referências:** converter perguntas e pedidos recorrentes nos comentários em pauta do backlog e manter arquivo contínuo de títulos, thumbs e ganchos outliers (ref: e1wcnodjdzY 6:27; -G34rwQFWcI 6:52; n5upxXteYuY 3:27; EBMhiweVN2E 29:17).
  - **Shorts × longos:** comparar a CTR dos longos com e sem Shorts recentes; se cair com Shorts, rever o ritmo de 3 por longo (ref: Izmx3UVjNIc 5:32; hoje 7 dos 9 inscritos vieram de Shorts).
  - **Experimento:** 1 vídeo em cada 6 marcado como experimento (estilo, formato ou estrutura nova), com hipótese escrita antes e lida no 28 d, sem abrir mão das boas práticas (ref: 6YiBI17oICI 13:35, 13:41, 14:31).
  - **Escada de espectadores:** recorrentes × novos no Studio orienta a alternância amplo/nicho da skill `radar` (ref: SXN9SMLWLzw 98:13).
- **Trimestral / Semestral / Anual:** a cada ciclo/trimestre, reler as reflexões 48 h acumuladas para recalibrar volume × qualidade e planejar vídeo âncora executando as melhorias (ref: n5upxXteYuY 17:50, 20:13); a cada semestre, revisar os próprios vídeos antigos do canal (ref: oC240AOSSRI 6:57); a cada ano, revisar `knowledge/channel-setup.md` e o guia de estilos (ref: 1S0mNJ9Mskc 24:42).
