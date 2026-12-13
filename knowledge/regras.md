# Regras de produção

Regras que valem para qualquer vídeo, vindas das análises dos vídeos de referência e do que o usuário validou (CLAUDE.md regra 9). Antes ficavam espalhadas por canal; juntadas aqui em 2026-12-07 (usuário, 2026-12-07: foco é a produção dos vídeos, sem organização por canal). Histórico dos canais: `../ai-youtube-channel-arquivo/repo-arquivo/canais-2026-12-07/`.

- **Caderno:** pedidos do usuário que podem valer para outros vídeos e ainda **não** viraram regra.
- **Regras:** princípios já adotados; o caso que originou cada uma fica no histórico.
- **Regras do estilo:** valem só quando o vídeo usa aquele estilo.

## Caderno
Formato: `- [ ] <etapa> · <o que ele pediu> · <AAAA-MM-DD>`. Anotar não muda regra. Em "aplica os aprendizados": proponha onde cada linha entra; ele escolhe; marque `[x] → <onde entrou>` ou `[-] (descartado)`. Itens já resolvidos ficam no histórico dos canais.
Método adaptado do fluxo de edição de Lucas Leite (github.com/LeiteZ/fluxo-de-edicao, MIT).
- [ ] tema · o ângulo precisa ser único: ninguém contou essa narrativa em português (fora do PT pode existir) · 2026-12-02
- [ ] todas · roteiro e toda a produção caminham para ser únicos: modelar (estrutura, técnica) pode, copiar (narrativa, roteiro, cenas) não · 2026-12-02
- [ ] tema · busca do ângulo inédito precisa incluir o número central e o nome do personagem (o MEFO passou no debate e era contado em PT com 144 mil) · 2026-12-02
- [ ] tema · busca de ângulo no YouTube com `--extractor-args "youtube:lang=pt"` (sem isso o título PT vem traduzido p/ inglês e o vídeo PT passa despercebido; fortuna de Hitler passou assim) · 2026-12-02
- [ ] tema · na busca de unicidade, conferir também vídeos estrangeiros com dublagem automática em PT (`yt-dlp -F`, faixa `dubbed-auto`): contam como "já contado em PT" se o recorte for o mesmo · 2026-12-02
- [ ] publicação · sem data fixa na fila: publica quando tudo estiver pronto e o usuário decidir · 2026-12-02
- [ ] estilo · recomendar estilo só pela narrativa e pelo tom do vídeo, sem pesar histórico de aprovado/60 s · 2026-11-25
- [ ] estilo · catálogo simples: aprovados primeiro, depois os outros, sem selo aprovado/reprovado; talvez trocar o teste de 15 s por imagem parada · 2026-11-25
- [ ] roteiro/cta · enquanto o canal for novo (sem biblioteca de vídeos), fechar com CTA único de comentário/sugestão de próxima história em vez de apontar "próximo vídeo ao lado" · 2026-11-28
- [ ] materiais · manter volume equilibrado de imagens reais de arquivo (5–8 imagens) embasando cenas-chave, não apenas 3 · 2026-11-28
- [ ] app/pre-postagem · incluir etapa visual de Pré-Postagem (`pre-postagem.html`) antes de agendar: ~10 thumbnails de arquétipos outliers reais casadas com o título, lapidações de título ao vivo no feed, seleção das 3 do Teste A/B e revisão da descrição/capítulos · 2026-11-29
- [ ] estilo · Movimento avaliado com o material que o vídeo tem, não com a demo do estilo (Montagem anos 30 dependia de filme que não existe para a parte brasileira) · 2026-12-02
- [ ] tema · partir da lista de gosto do usuário; dado (procura, oferta, onda) só informa e molda o ângulo, nunca elimina tema dele; ele é indeciso: Claude recomenda 1 · 2026-12-03
- [ ] embalagem · mostrar 3 variações de capa lado a lado (padrão teste A/B), visual limpo sem bloco de texto explicativo na página · 2026-12-06
- [ ] embalagem · não deixar traço fino/círculo desalinhado na capa; usar visão do repositório para posicionar ou manter imagem limpa · 2026-12-06
- [ ] embalagem · manter o mesmo impacto e consistência de fonte nas 3 variações do teste A/B, cada variação baseada em template de outlier real · 2026-12-06
- [ ] roteiro · questionário de assinatura do criador antes do roteiro focado em sentimento, percepção cotidiana e vivência (sem perguntas técnicas — usuário, 2026-12-06) · 2026-12-06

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

### Travas de produção (usuário, 2026-12-07)
1. **ZERO imagem estática / slide / PowerPoint:** todo elemento desenhado precisa ser animado ao vivo em código com dinamismo a cada 2–3 s, nunca substituído por `.jpg` parado (usuário, 2026-12-07).
2. **ZERO repetição de qualquer ativo:** nenhum vídeo, desenho ou prancha pode aparecer mais de uma vez no vídeo inteiro (usuário, 2026-12-07).
3. **ZERO elemento não pedido na tela:** nunca colocar cabeçalho com nome do canal, "caderno de ciência", tópico ou minutagem no topo do vídeo (usuário, 2026-12-07).
4. **Música por bloco/emoção:** seguir `.agents/skills/audio/SKILL.md` §Música e trocar de música/clima a cada bloco/virada narrativa, nunca 1 loop único contínuo (usuário, 2026-12-07; ref: PIjeg7mAF4g 19:07; iUNQyMGAx8s 0:42).
5. **Conferência visual obrigatória de cada clipe:** todo clipe de vídeo precisa ser verificado visualmente contra a frase exata antes do render e entrar em moldura 16:9/4:3 sem zoom excessivo (usuário, 2026-12-07).

- **Partícula em cena 3D por código:** só muito leve, fina e rara; partícula densa ou sempre em movimento é coisa de motion graphics puro e atrapalha a leitura da cena (usuário, 2026-12-10, nota do filme O olhar deles em Low-Poly: "nos primeiros minutos ficou as partículas muito grossas, toda hora movimentando").
- **Enquadramento mostra a cena inteira:** cortes e aproximações dinâmicos sim, mas sem zoom forte que corta o quadro; título/placa nunca cortado na borda (usuário, 2026-12-10, mesma nota: "ficou cortando muito... títulos de motion ficaram cortados. Às vezes ficou com zoom muito forte").

## Regras do estilo `nimel-hibrido`
Prompt inteiro em `studio/estilos/nimel-hibrido/prompt.md`.
- **Desenho e escrita progressivos sem ícone de ferramenta:** traço e texto nascem ao vivo na tela com espessura firme, sem ícone de caneta ou pincel, acompanhados por som sutil da biblioteca de sons do estilo apenas nos destaques principais (usuário, 2026-12-07; ref: 81Wyc063P3w 12:28).
- **Movimento contínuo sereno e transições que se transformam:** papel e partículas derivam devagar sem correria, nenhum elemento fica 100% congelado esperando a fala acabar e cartões ou quadros laterais se transformam suavemente na próxima composição em vez de sumir em corte seco (usuário, 2026-12-07; ref: 81Wyc063P3w 6:40, 7:26).
- **Quadros reais com camadas, foco seguro e molduras variadas no grid:** vídeos reais únicos em 16:9 ou 4:3 dentro das margens fixas de 84 px, alternando 3 molduras de caderno e aplicando ferramentas locais de foco, recorte de sujeito/objeto ou profundidade 2.5D quando a cena pedir interação com o desenho (usuário, 2026-12-07; ref: 81Wyc063P3w 9:47; 5w1MaQHh-xc 3:50, 5:13, 6:43).
- **Cenas aprovadas ficam travadas contra regressão:** toda cena marcada como aprovada na Mesa de Prévia ao Vivo fica bloqueada em `locks.json` e nenhuma revisão seguinte pode alterar seus quadros (usuário, 2026-12-07; ref: 81Wyc063P3w 1:25, 12:11).
- **Grid e margens uniformes:** margem segura fixa de `84 px` nos 4 lados (`1920×1080`), colunas alinhadas e espaçamento uniforme entre título, cena e rodapé — nenhum texto ou elemento encosta nas quinas. (usuário, 2026-12-07)
- **Fundo vivo sem cabeçalho inventado (nunca liso/cru):** papel creme texturizado com grade pontilhada sutil em velocidade serena, moldura dupla editorial e marcas de registro discretas nos cantos — nunca colocar cabeçalho com nome do canal, "caderno de ciência", tópico ou minutagem no topo do vídeo (usuário, 2026-12-07).
- **Vídeos reais integrados sem zoom/corte exagerado:** vídeos inéditos (zero repetição no filme inteiro) distribuídos de forma uniforme a cada ~10–15 s (nunca buracos de 40–50 s), sempre em **molduras 16:9 ou 4:3 inteiras** (nunca espremidos em faixas verticais estreitas que dão zoom e cortam o sujeito), variando posição (esquerda, direita, central grande, Polaroid angulado com fita crepe). (usuário, 2026-12-07)
- **Desenho editorial nítido (não cartoon infantil, não cubos esbranquiçados):** traço forte e claro em nanquim + pincel/gravura científica representando literalmente a cena narrada, com dinamismo visual a cada 2–3 s. (usuário, 2026-12-07)
- **Som fiel e sutil:** som sutil de caneta/escrita apenas nos destaques principais e pincel leve nas marcações, sem excesso de barulho de lápis e nunca som deslocado sobre vídeo real. (usuário, 2026-12-07)
