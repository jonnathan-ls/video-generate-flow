# Mapa de cenas e materiais (etapa 3 — antes do 1º render; usuário, 2026-12-05, 2026-12-06)

Origem do método: fluxo de edição de Lucas Leite (ref: W7E7Ln0z6aY; github.com/LeiteZ/fluxo-de-edicao, MIT, guias `etapa-motion-mapa` e `etapa-assets`), adaptado a documentário sem rosto em 3D por código.
**Por quê:** mudar o plano aqui custa uma conversa; depois do render, custa um bloco inteiro.

## Mapa de cenas
Parte do roteiro aprovado (`script.md`, marcas `[CENA ...]`), de `packaging.md` (título e conceito da thumb escolhida — ref: 5zu8s38ZwtQ 0:47; igk3kvNQRVQ 12:10), de `research.md` (ritmo medido, capas do nicho e comentários do público — ref: -G34rwQFWcI 6:52), da persona (seção "Público" do `brief.md`, para calibrar edição e clareza visual — ref: PIjeg7mAF4g 0:35; iUNQyMGAx8s 11:57; SXN9SMLWLzw 51:53), do prompt inteiro do estilo escolhido e, para os blocos seguintes, da `1ª parte` aprovada (régua visual e sonora do vídeo — usuário, 2026-11-22, 2026-12-05). O mapa da 1ª parte vem **antes** da voz e do 1º render, para que a 1ª visualização já traga todas as técnicas aplicadas (usuário, 2026-12-05: "O ponto é o primeiro render de visualização já é tipo a primeira parte do vídeo em si"): a palavra-gatilho é a do texto; na etapa de voz, o `words.json` dá o tempo exato de cada uma.
1. **Gancho primeiro, frase a frase.** Para cada frase do gancho: o que aparece, em que palavra entra, o que a câmera faz, o que soa. O gancho pesa mais na retenção e recebe o maior cuidado; o corpo pode ir por cena (ref: SXN9SMLWLzw 72:30, 77:42, 80:25; eRWyf-oDdCI 22:13; DmIvnjYkmn4 7:15; TOHQXdCAo5k 9:41; usuário, 2026-11-28). Prever na intro:
   - **Autoplay sem som (0–5 s):** mostrar visualmente o assunto da thumb de modo entendível sem áudio (prévia muda no feed), mantendo esse tema dominante nas cenas da intro (ref: eRWyf-oDdCI 4:32; 5wvmDSMH9AM 10:35; 4wMc7C1vVeo 12:36).
   - **Prova e amostra visual até 0:30:** o documento real/prova de escala citado no roteiro aparecendo na tela + amostra variada dos melhores visuais 3D do vídeo (USP) (ref: 5zu8s38ZwtQ 3:56–5:36; eRWyf-oDdCI 13:34, 14:23, 21:58).
   - **Relance épico (Jenga) + superação:** relance de 1–2 s do momento mais épico sem revelar o desfecho e escalada que supera a expectativa ainda na intro (ref: 4wMc7C1vVeo 11:55; eRWyf-oDdCI 17:52; 5wvmDSMH9AM 12:20).
2. **Uma linha por cena** no `mapa.md` da pasta do vídeo (usuário, 2026-11-28; ref: PIjeg7mAF4g 4:26; SXN9SMLWLzw 72:30; ref: knowledge/referencias/externas/ampulheta-segunda-guerra.md):
   - **o que aparece** (mostrar o fato/ação acontecendo na tela em vez de contar — que prenda mesmo sem áudio — nascido *desta* fala; se serviria para qualquer vídeo, está fraca; ref: TOHQXdCAo5k 8:05);
   - **quando:** a palavra-gatilho de cada entrada importante (o elemento entra *na palavra*);
   - **como:** o que a câmera faz (intenção em palavras: "desce devagar até o porto"), o que se move por conta própria, qual é o ápice;
   - **batidas de som:** os momentos fortes, que viram eventos na etapa de som;
   - **material:** o que não dá para fazer em código (foto de arquivo, documento, mapa histórico), com o termo de busca.
3. **Duração, ritmo, ponto focal e câmera:** a cena dura a fala que ilustra. Nada parado por mais de ~3 s (usuário, 2026-11-19). No 1º minuto, evento visual a cada ~1,5–2 s; no corpo, evento visual/corte a cada **≤ 5 s**, alternando **5 escalas** (superaberto, aberto, médio, close, superclose) e tipos de material (cena 3D, mapa, documento, foto de arquivo) (ref: TOHQXdCAo5k 9:22, 9:35; 5zu8s38ZwtQ 7:17, 7:28; PIjeg7mAF4g 6:57, 7:49).
   - **Picos e vales de energia:** cada ciclo abre em alta energia (cortes rápidos) e cede para exploração mais calma (planos mais longos e pausas deliberadas) para respirar (ref: 5zu8s38ZwtQ 10:26; PIjeg7mAF4g 21:13).
   - **Ponto focal:** um foco claro no centro ou terços, isolado do fundo por luz, cor ou desfoque; guiar o olhar por movimento; manter o foco no mesmo lugar em cortes/zooms (se mudar de posição, usar transição mais lenta ou segurar o plano) (ref: PIjeg7mAF4g 9:46, 10:28, 10:47, 13:14).
   - **Câmera para emoção e clareza:** close para intimidade, plano aberto/aéreo para escala ou isolamento, zoom lento para tensão, corte rápido para perto para urgência, câmera firme e plano aberto dividindo explicações complexas em etapas curtas que antecipam a dúvida (ref: PIjeg7mAF4g 17:55; 4wMc7C1vVeo 21:01; JrtiBIx59do 10:39).
   - **Luz e cor para clima:** dentro da paleta do estilo, ajustar iluminação e temperatura de cor pelo clima emocional da cena (fria/fechada para tensão, quente/aberta para alívio) (ref: o4yf_v6vBDA 8:34).
   - **Thumb e intro têm papéis separados (alinhados à promessa):** a thumb para a rolagem (gerada no Flow após o vídeo) e o 1º quadro confirma a promessa visual da thumb escolhida em `packaging.md` (mesmo foco/cores/composição ou cena coerente conforme definido lá) sem ficar parado nela (ref: 5zu8s38ZwtQ 0:47; igk3kvNQRVQ 12:10).
4. **Tempo de leitura:** placa ou texto na tela fica **1–1,5 s depois da última palavra** que ele acompanha (salvo corte ou cena seguinte que obrigue) (ref: W7E7Ln0z6aY; github.com/LeiteZ/fluxo-de-edicao).
5. **Viradas, clímax e fecho:** depois de cada revelação, a cena da próxima pergunta entra em 1–2 s (ref: SXN9SMLWLzw 66:10); reservar planos abertos / maior escala visual para o clímax e desfecho (ref: 4wMc7C1vVeo 23:12); a última cena retorna ao lugar/imagem da primeira evidenciando o contraste visual antes × depois (mudado) (ref: fdcJoPZKm9c 1:46).
6. **Direção visual das referências externas:**
   - Panorama maior que a tela para câmera viajar sem corte; paleta por bloco (noite, dia, neve, fogo) marcando mudança de tempo/lugar; personagens simples/líderes reconhecíveis por silhueta; animação pequena contínua em cada objeto + data/hora discretas (ref: knowledge/referencias/externas/ampulheta-segunda-guerra.md).
   - Cada pergunta da fala vira um movimento de câmera (entrar, descer, atravessar) que explica o mecanismo; medidas sobre a maquete e comparação de escala com objeto conhecido; pessoas/animais de longe, evitando close de rosto ou passada (ref: knowledge/referencias/externas/deconstructed-coliseu.md).
   - Manter protagonista visual recorrente quando a narrativa permitir (nunca substituir o sujeito principal por gráficos abstratos quando a história é sobre ele — ref: 4wMc7C1vVeo 13:25; knowledge/referencias/externas/history-in-bold-mussolini.md); cada tomada traz cena/enquadramento novo sem repetir fundo; data e nome pequenos no canto (texto grande só para número-chave) (usuário, learnings.md).
7. **Antes de mostrar, releia:** a energia combina com o ponto do vídeo? Estou repetindo a mesma entrada e o mesmo zoom em todas? Há um protagonista por vez? (ref: PIjeg7mAF4g 9:46, 21:13).

### Aprovação do usuário (barata e visual)
- Para o gancho e as cenas-chave, faça os **quadros parados** do passo de painéis do prompt do estilo (um quadro por momento, já com o visual final). Para o resto, uma frase basta.
- Ponha numa página do app: quadro + 1 frase por cena, na ordem do vídeo. Mande o link pelo IP (`python3 pipeline/catalogo/link.py <pagina>`).
- Fale das cenas pelo conteúdo ("a cena do porto"), nunca por código (usuário, 2026-11-24). Ele aprova, ajusta ou risca; grave a decisão no `mapa.md` sem perder o que já estava aprovado. Num vídeo longo, aprovar por trecho, começando pelo gancho.

## Materiais
1. Liste o que o mapa pede — cruzando com `research.md` (`## Dossiê de fontes`) e `packaging.md` (provas reais previstas para o vídeo ou para a thumb final; ref: igk3kvNQRVQ 10:24) — e confira primeiro o que já existe em `media/` (pode estar com outro nome).
2. **Quem resolve:**
   | Precisa de | Quem |
   |---|---|
   | maquete, veículo, mapa estilizado, placa, diagrama | o render, em código (não é material) |
   | foto ou filme de arquivo, documento, mapa histórico | Claude busca |
   | material sem acesso direto (acervo fechado, foto de família) | o usuário: pedir com o nome do arquivo esperado |
3. **Fontes de arquivo:** registrar cada item em `sources.md` (URL, data de acesso, o que mostra — ref: SXN9SMLWLzw 49:32).
4. **Mostrar:** uma folha de contato por rodada (opções lado a lado), descartando antes o que está claramente errado (época errada, marca d'água, recorte ruim). A primeira opção de cada item é a recomendação.
5. Foto de pessoa e objeto: `rostos.py` acha onde está cada rosto (para o zoom), `recorte.py` tira o fundo, `objeto.py` (SAM 2.1; ref: 5w1MaQHh-xc) recorta/rastreia objetos específicos e `profundidade.py` faz a foto virar 2.5D. Uso e tempos em `pipeline/tools/README.md`.
6. O que faltar: o render segue com um marcador visível no lugar e a lista do que falta vai ao usuário.
