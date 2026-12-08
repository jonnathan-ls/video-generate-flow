# Aprendizados do canal

Um lugar só para o que o canal aprendeu. Substitui `mistakes.md` e o guia de estilo antigo (em `_arquivo/refatoracao-2026-11-24/`).
- **Caderno:** pedidos do usuário que podem valer para outros vídeos, ainda **não** viraram regra.
- **Regras:** princípios gerais já adotados. Cada uma vale para qualquer vídeo; o caso que a originou fica no histórico.
- **Métricas:** regras que saem de dado de vídeo publicado (post-mortem, skill `canal` §4).

## Caderno
Formato: `- [ ] <etapa> · <o que ele pediu> · <AAAA-MM-DD>`. Anotar não muda regra. Em "aplica os aprendizados": proponha onde cada linha entra; ele escolhe; marque `[x] → <onde entrou>` ou `[-] (descartado)`.
Método adaptado do fluxo de edição de Lucas Leite (github.com/LeiteZ/fluxo-de-edicao, MIT).
- [ ] tema · o ângulo precisa ser único: ninguém contou essa narrativa em português (fora do PT pode existir) · 2026-12-02
- [ ] todas · roteiro e toda a produção caminham para ser únicos: modelar (estrutura, técnica) pode, copiar (narrativa, roteiro, cenas) não · 2026-12-02
- [ ] tema · busca do ângulo inédito precisa incluir o número central e o nome do personagem (o MEFO passou no debate e era contado em PT com 144 mil) · 2026-12-02
- [ ] tema · busca de ângulo no YouTube com `--extractor-args "youtube:lang=pt"` (sem isso o título PT vem traduzido p/ inglês e o vídeo PT passa despercebido; fortuna de Hitler passou assim) · 2026-12-02
- [ ] tema · na busca de unicidade, conferir também vídeos estrangeiros com dublagem automática em PT (`yt-dlp -F`, faixa `dubbed-auto`): contam como "já contado em PT" se o recorte for o mesmo · 2026-12-02
- [-] tema · ângulo já contado em espanhol (língua próxima do PT) ou em várias línguas inviabiliza o ângulo, mesmo sem dublagem PT; Stalingrado/Outubro Vermelho caiu por isso · 2026-12-02 → substituída em 02/12 pela decisão do usuário: tema conhecido vale, não pode copiar a narrativa (skill radar §Narrativa própria)
- [x] todas · revisor com nota ≥ 9 em toda etapa: usuário confirmou que ficou como queria · 2026-12-02
- [ ] publicação · sem data fixa na fila: publica quando tudo estiver pronto e o usuário decidir · 2026-12-02
- [ ] estilo · recomendar estilo só pela narrativa e pelo tom do vídeo, sem pesar histórico de aprovado/60 s · 2026-11-25
- [ ] estilo · catálogo simples: aprovados primeiro, depois os outros, sem selo aprovado/reprovado; talvez trocar o teste de 15 s por imagem parada · 2026-11-25
- [x] ritmo/audio · reduzir duração das pausas/respiros entre falas (4–5 s ficou longo demais; buscar meio-termo entre Vietnã corrido e Cemitério lento: ~1,5–2,5 s) · 2026-11-28 → Regras + skills roteiro/audio/estilo
- [x] capitulos · cartão de capítulo só com o nome (sem "Parte 1/2/3"), curto (~1,5–2,5 s) e sem narração do título (padrão de documentário YouTube) · 2026-11-28 → Regras + skills roteiro/audio/estilo
- [x] animacao/cena · aumentar alinhamento visual palavra-a-palavra: cada ideia concreta relevante na frase dispara um evento/foco visual na cena (meio-termo entre vazio e poluído) · 2026-11-28 → Regras + skills roteiro/estilo
- [x] app/mapa · `mapa.html` mais visual (mais imagens/quadros por cena e menos texto corrido para facilitar aprovação) · 2026-11-28 → pipeline/catalogo/mapa.py
- [x] app/producao · `producao.html` sincronizada com o disco e funcionando como hub clicável (cada etapa leva à subpágina correspondente para revisar e decidir) · 2026-11-28 → pipeline/catalogo/producao.py
- [ ] roteiro/cta · enquanto o canal for novo (sem biblioteca de vídeos), fechar com CTA único de comentário/sugestão de próxima história em vez de apontar "próximo vídeo ao lado" · 2026-11-28
- [ ] materiais · manter volume equilibrado de imagens reais de arquivo (5–8 imagens) embasando cenas-chave, não apenas 3 · 2026-11-28
- [ ] app/pre-postagem · incluir etapa visual de Pré-Postagem (`pre-postagem.html`) antes de agendar: ~10 thumbnails de arquétipos outliers reais casadas com o título, lapidações de título ao vivo no feed, seleção das 3 do Teste A/B e revisão da descrição/capítulos · 2026-11-29
- [x] radar · checagem de unicidade (PT+ES+EN, legenda lida) antes de ranquear a fila; a fila de 02/12 caiu inteira depois de ranqueada · 2026-12-02 → skill radar §Narrativa própria (unicidade.py)

- [ ] estilo · Movimento avaliado com o material que o vídeo tem, não com a demo do estilo (Montagem anos 30 dependia de filme que não existe para a parte brasileira) · 2026-12-02

## Regras
### Imagem e movimento
1. Nada parado na tela por mais de ~3 s: a câmera anda sempre, e algo entra ou se move na palavra que o nomeia (usuário, 2026-11-19; ref: 5zu8s38ZwtQ 7:28).
2. Toda tomada tem vida própria além da câmera (água, fumaça, fogo, luz, bandeira, gente, veículo). Fundo só com pan parece slide (usuário, 2026-11-22; ref: ampulheta-segunda-guerra.md).
3. A tomada mostra o que a frase diz naquele instante; texto e mapa acompanham uma cena, não são a cena (usuário, 2026-11-19).
4. Física óbvia: o nariz do veículo aponta para onde ele anda, barco na água, carro na rua, quem não voa não desce do ar. Animação difícil (passada de perna) se evita com o que desliza (usuário, 2026-11-21; ref: deconstructed-coliseu.md).
5. Transição não chama mais atenção que a cena: corte seco ou dissolução curta, a câmera seguindo o mesmo sentido (usuário, 2026-11-22; ref: history-in-bold-mussolini.md; PIjeg7mAF4g 12:04).
6. Documentário respira: pausa depois do acontecimento forte, cartão de capítulo, texto grande só para o número que importa (ref: ampulheta-primeira-guerra.md; usuário, 2026-11-28).
7. Recorte deslizando sobre foto parada tem teto baixo ("PowerPoint"); movimento vem da cena inteira ou de animação do próprio objeto. Não iterar nessa abordagem (usuário, 2026-11-22).
8. A produção parte do código e do prompt do estilo aprovado, nunca de um motor antigo parecido; a amostra é comparada lado a lado com a régua antes do 1º bloco (usuário, 2026-11-22).
9. **Alinhamento visual frase-a-frase e rehooks:** cada ideia concreta relevante da frase dispara um micro-evento/foco visual explícito (meio-termo entre vazio e poluído), concentrando a maior densidade no 1º minuto (entrada *cold open* → 1ª cena em ≤ 2 s); todo fim de bloco fecha com rehook antes do cartão curto (`1,5–2,5 s`), nunca em ponto final seco + silêncio (usuário, 2026-11-28; ref: goywHYyxG-E; N6iqRTF5MZM; SXN9SMLWLzw 66:10).

### Som
10. Som com motivo na tela, no tempo da imagem; voz sempre clara. Excesso, repetição e som fora da cena derrubam a atenção (usuário, 2026-11-19).
11. Movimento relevante (linha de mapa, navio cruzando) tem som baixo com a duração do movimento; cena sem esse som soa vazia (usuário, 2026-11-19).
12. **Capítulos:** cartão só com o nome do capítulo (sem "Parte 1/2/3"), curto (`1,5–2,5 s`), **sem narração do título** — apenas batida/transição sonora curta entrando direto na próxima frase (usuário, 2026-11-28).
13. **Pausas/respiros:** meio-termo de `1,5–2,5 s` após frases fortes (`3–4 s` apenas em viradas grandes; evitar silêncios longos de 4–6 s que quebram retenção) (usuário, 2026-11-28).

### Texto
14. Texto público passa por `slop_check.py` e fala do assunto, nunca do processo (usuário, 2026-11-19).
15. Roteiro só chega ao usuário depois do fact-check linha a linha. Nome que soa parecido com outro ganha rótulo na 1ª menção (ref: SXN9SMLWLzw 49:32; usuário, 2026-11-20).

### Processo
16. Decisão (tema, nicho) exige medida que convirja em várias consultas; triagem rápida não decide (usuário, 2026-11-19).
17. Estimativa de tempo vem do medido (`knowledge/tempos.md`), nunca de proporção chutada (usuário, 2026-11-22, 2026-11-24).
18. Reflexão do usuário não é ordem: plano curto e "ok" antes; pedido aprovado vai até o fim (usuário, 2026-11-22).
19. **Autonomia operacional ponta a ponta:** falhas técnicas/de gate (tela preta, `render_check`, `GATE som`, `fx_check`, `movimento_check`, erro de script) são corrigidas e revalidadas automaticamente até PASS — nunca pausar para perguntar ao usuário sobre ajuste operacional. Só pausar para decisões criativas/aprovações (tema, estilo, roteiro, mapa de cenas, 1ª parte do vídeo, vídeo montado, thumb/título, publicação) (usuário, 2026-11-28, 2026-12-05).

## Métricas (de vídeo publicado)
| ID | Regra | Tipo | Evidência (vídeos + métrica, com fonte) | Confiança | Status (hipótese/obrigatória/revogada) | Data |
|---|---|---|---|---|---|---|
| M1 | Eliminar vinheta/pausa longa (> 2 s) no 1º minuto e não dizer "vamos ver no fim do vídeo"; entregar uma peça concreta da promessa antes de voltar no tempo | Retenção (1º min) | Vietnã `4pRRuWLEJVQ` (YouTube Studio, 2026-11-29, 92 views): intro 0:29 em 72,9%, mas queda de `-17,0 pp` em 0:29–1:04 após pausa/vinheta de 8,6 s e frase "Vamos lê-lo no fim deste vídeo" | Baixa (1 vídeo) | hipótese | 2026-11-29 |
| M2 | Evitar pausas de 4–6 s e cartões de capítulo sem re-hook no miolo (50–65% do vídeo); manter cartões curtos (1,5–2,5 s) com tensão aberta antes | Retenção (miolo) | Vietnã `4pRRuWLEJVQ` (YouTube Studio, 2026-11-29): queda de `-8,5 pp` em 6:33–7:44 coincidindo com pausas de 3,7 s e 5,5 s (CP3) vs. platô de `-1,7 pp` em 1:04–3:13 onde o ritmo não parou | Baixa (1 vídeo) | hipótese | 2026-11-29 |
| M3 | Em canal novo, sempre auditar CTR por origem de tráfego antes de culpar a thumbnail; Sugeridos descalibrados derrubam o CTR agregado mesmo com embalagem saudável | Embalagem / Distribuição | Vietnã `4pRRuWLEJVQ` (YouTube Studio, 2026-11-29): CTR geral 1,4% (2.161 impr.), mas 98,3% das impr. foram em Sugeridos mistos (1,2% CTR) vs. 11,1% em Navegação e 18,8% em Pesquisa | Baixa (1 vídeo) | hipótese | 2026-11-29 |
| M4 | Shorts derivados de 45–50 s combinando quadro 0 visual forte (padrão SH2) + corpo enxuto (padrão SH1) trazem inscritos e tráfego de alta retenção para o longo | Shorts / Funil | 3 Shorts do Vietnã (YouTube Studio, 2026-11-29): 3.092 views (1.614 intencionais), +7 inscritos, público casual 0%→15%→26%, 5 views no longo com 6:56 AVD; SH2 teve 65,5% ficaram (47% AVP), SH1 teve 54,7% ficaram (74% AVP) | Baixa (1 vídeo / 3 Shorts) | hipótese | 2026-11-29 |
