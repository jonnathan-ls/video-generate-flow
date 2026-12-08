# Shorts

## Fatos de plataforma (verificar periodicamente)
- Vertical (9:16), 1080x1920. Shorts podem ter até 3 minutos, a faixa usada aqui é 30–50 s (item 4).
- Métrica-chave no Studio: **"viewed vs swiped away"** (% que assistiu em vez de deslizar). Também: duração média e % assistido (pode passar de 100% com replays).
- Shorts trazem descoberta e inscritos, mas convertem pouco em horas de exibição. Use-os para alimentar o canal longo (recurso de vincular vídeo relacionado).

## Estratégia funil (usuário, 2026-11-23)
Objetivo até a monetização: Shorts formam público **para os longos**. Retenção do início ao fim e inscrição valem mais que views.
1. **Mesmo canal.** Todo Short nasce de um longo, com o mesmo tema e a mesma promessa. Nada de trivia solta: o YouTube separa o histórico de Shorts e longos, e inscrito vindo de tema aleatório não clica no longo (usuário, 2026-11-23; ref: Izmx3UVjNIc 5:32; [YouTube](https://support.google.com/youtube/answer/16559651)).
2. **Reescrito e re-renderizado na vertical por código**, não um corte do 16:9. As cenas do longo são código: o motor renderiza 1080×1920 (`render.mjs --w 1080 --h 1920`) com a câmera reenquadrada. Roteiro próprio de 30–50 s (rubrica `script-short`) (usuário, 2026-11-23).
3. **Fim que puxa o longo:** o Short responde uma coisa e deixa aberta a pergunta que o longo responde. Upload com "vídeo relacionado" = o longo (usuário, 2026-11-23).
4. **Duração 30–50 s.** Não há duração mínima para receita de Shorts; Short com mais de 1 min que tenha reivindicação de direitos é bloqueado (usuário, 2026-11-23; [YouTube](https://support.google.com/youtube/answer/15424877?hl=en), [política](https://support.google.com/youtube/answer/12504220?hl=en)).
5. **Cadência inicial:** 3 Shorts por longo (1 antes como trailer, 2 depois) (usuário, 2026-11-23).
6. **Medir aos 7 dias:** viewed vs swiped, inscritos por Short (origem das inscrições), cliques no vídeo relacionado (usuário, 2026-11-23).
7. **Reativar longo parado:** um Short derivado com o longo antigo como vídeo relacionado pode reativar distribuição (ref: SXN9SMLWLzw 120:53).

## Som do Short (medido no teste de Tonkin, 2026-11-23)
- O Short fala sem respiro: rabo de efeito que no longo passa (7 dB sob a voz por 1,2 s) encobre o fim das palavras (F7 8 %).
- Mix do Short: `MIX_FAR=-11 MIX_WIN=0.6 MIX_NEAR=-4 MIX_BED=0.2` → F7 0 %. Depois, +2,4 dB com limitador → −15,1 LUFS.
- Fundo contínuo (mar, vento, motor) baixado só no Short: `shortCut(..., soft: { engine: 0.3, waves: 0.5, wind: 0.5 })`.

## Retenção e inscrito certo (pesquisa 2026-11-23)
Fonte de plataforma: [YouTube Blog, jul/2026](https://blog.youtube/creator-and-artist-stories/youtube-related-videos-traffic-guide/).
1. **Vídeo relacionado em todo Short** (Studio > Conteúdo > Short > Vídeo relacionado), apontando para o longo do mesmo tema. [YouTube]
2. **Fim = pagamento + pergunta aberta + chamada curta falada nos últimos 5 s, com sinal na tela** (thumb do longo). Só o link não basta. A chamada vem **depois** do pagamento (usuário, 2026-11-23; YouTube Blog).
3. **O Short funciona sozinho** (entende-se sem o longo) e **não sacia tudo**: deixa a pergunta que o longo responde (usuário, 2026-11-23; YouTube Blog).
4. **O longo entrega a promessa do Short nos primeiros 5–10 s** (sem intro, sem logo) → o gancho do longo e a pergunta final do Short têm que ser a mesma (usuário, 2026-11-23; YouTube Blog).

## Reusar o próprio longo no Short (conferido em 2026-11-23)
- **Permitido.** A ajuda oficial do YouTube tem uma ferramenta para "recortar trechos dos seus vídeos longos" e publicá-los como Shorts, e diz: "Você não será penalizado por usar seu conteúdo em um clipe ou Short" ([YouTube, Video clips & Shorts](https://support.google.com/youtube/answer/15824265)). O nosso Short vai além do recorte: roteiro próprio, voz nova e quadro vertical refeito.
- A política de **conteúdo reutilizado** fala de material de **outros** copiado sem mudança substancial ([YouTube, monetização](https://support.google.com/youtube/answer/1311392)).
- O risco real é o **conteúdo inautêntico**: "conteúdo que parece feito com um modelo", "produzido em massa, genérico, repetitivo" (mesma página). Regras do canal:
  1. No máximo 3 Shorts por longo no lançamento (exceção: +1 Short novo de reativação se o longo ficar parado no checkpoint de 28 dias, com ângulo e cena próprios — ref: SXN9SMLWLzw 120:53). Cada um conta uma história diferente, com roteiro próprio (usuário, 2026-11-23).
  2. Nunca dois Shorts com o mesmo gancho, as mesmas cenas na mesma ordem ou a mesma frase além da chamada final (usuário, 2026-11-23).

## Embalagem do Short (conferido em 2026-11-23)
- **Não há teste A/B para Short:** "O teste A/B não está disponível para Shorts" ([YouTube](https://support.google.com/youtube/answer/16391400)). A capa e o título são escolhidos uma vez só.
- **Capa:** o certo é escolher um quadro do vídeo. Fontes de terceiros dizem que dá para subir imagem própria no Studio desde 2025–2026 ([vidIQ](https://vidiq.com/blog/post/youtube-shorts-custom-thumbnails/), [PPC Land](https://ppc.land/youtube-ends-2-year-wait-for-shorts-thumbnails-but-blocks-a-b-testing/)). Na hora do upload, ver o que a conta mostra. A capa aparece na aba Shorts do canal, na busca e nas sugestões, não no feed.
- **Vídeo relacionado:** a ferramenta do YouTube só liga o longo sozinha quando o Short é público. No nosso upload, preencher o campo à mão.
