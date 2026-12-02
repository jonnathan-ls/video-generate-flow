# Mapa de cenas e materiais (etapas 7 e 8)

Origem do método: fluxo de edição de Lucas Leite (github.com/LeiteZ/fluxo-de-edicao, MIT, guias `etapa-motion-mapa` e `etapa-assets`), adaptado a documentário sem rosto em 3D por código.
**Por quê:** mudar o plano aqui custa uma conversa; depois do render, custa um bloco inteiro.

## Mapa de cenas
Parte do roteiro aprovado (`script.md`, marcas `[CENA ...]`) e do prompt inteiro do estilo. O mapa vem **antes** da voz: a palavra-gatilho é a do texto; na etapa de voz, o `words.json` dá o tempo exato de cada uma.
1. **Gancho primeiro, frase a frase.** Para cada frase do gancho: o que aparece, em que palavra entra, o que a câmera faz, o que soa. O gancho pesa mais na retenção; o corpo pode ir por cena.
2. **Uma linha por cena** no `mapa.md` da pasta do vídeo:
   - **o que aparece** (a ideia visual numa frase, nascida *desta* fala; se serviria para qualquer vídeo, está fraca);
   - **quando:** a palavra-gatilho de cada entrada importante (o elemento entra *na palavra*);
   - **como:** o que a câmera faz (intenção em palavras: "desce devagar até o porto"), o que se move por conta própria, qual é o ápice;
   - **batidas de som:** os momentos fortes, que viram eventos na etapa de som;
   - **material:** o que não dá para fazer em código (foto de arquivo, documento, mapa histórico), com o termo de busca.
3. **Duração:** a cena dura a fala que ilustra; acima de ~12 s, dividir em momentos com troca de lugar ou de plano. Nada parado por mais de ~3 s. No 1º minuto, um evento visual a cada ~1,5–2 s (MrBeast troca a cada 1,4 s na intro). Alternar escala (aberto/médio/close) e tipo de material (cena 3D, mapa, documento, foto de arquivo); em explicação complicada, voltar ao plano aberto para o espectador se localizar. No zoom, manter o ponto de interesse no mesmo lugar do quadro. O 1º quadro repete composição e cores da thumbnail. Fonte: `knowledge/referencias/aprilynne/mrbeast-de-ponta-a-ponta.md` itens 3, 7 e 8.
4. **Tempo de leitura:** placa ou texto na tela fica **1–1,5 s depois da última palavra** que ele acompanha (salvo corte ou cena seguinte que obrigue).
5. **Aprilynne (`tecnicas-por-area.md`, 2026-12-02):** a 1ª imagem do vídeo é o que a thumb prometeu (Th17); depois de cada revelação, a cena da próxima pergunta entra em 1–2 s (M2); a última cena volta à primeira (M1).
6. **Antes de mostrar, releia:** a energia combina com o ponto do vídeo? Estou repetindo a mesma entrada e o mesmo zoom em todas? Há um protagonista por vez?

### Aprovação do usuário (barata e visual)
- Para o gancho e as cenas-chave, faça os **quadros parados** do passo de painéis do prompt do estilo (um quadro por momento, já com o visual final). Para o resto, uma frase basta.
- Ponha numa página do app: quadro + 1 frase por cena, na ordem do vídeo. Mande o link pelo IP (`python3 pipeline/catalogo/link.py <pagina>`).
- Fale das cenas pelo conteúdo ("a cena do porto"), nunca por código. Ele aprova, ajusta ou risca; grave a decisão no `mapa.md` sem perder o que já estava aprovado. Num vídeo longo, aprovar por trecho, começando pelo gancho.

## Materiais
1. Liste o que o mapa pede e confira primeiro o que já existe em `media/<canal>/` (pode estar com outro nome).
2. **Quem resolve:**
   | Precisa de | Quem |
   |---|---|
   | maquete, veículo, mapa estilizado, placa, diagrama | o render, em código (não é material) |
   | foto ou filme de arquivo, documento, mapa histórico | Claude busca, com licença |
   | material sem fonte livre (acervo pago, foto de família) | o usuário: pedir com o nome do arquivo esperado |
3. **Fontes com licença:** domínio público ou licença livre declarada (Wikimedia Commons com a licença do arquivo, acervos públicos como Arquivo Nacional, Biblioteca Nacional, Library of Congress, NARA). Imagem sem licença clara não entra; vira pedido ao usuário. Cada item entra em `sources.md`: URL, licença, data de acesso, o que mostra (quem é a pessoa vem da fonte, nunca da ferramenta).
4. **Mostrar:** uma folha de contato por rodada (opções lado a lado), descartando antes o que está claramente errado (época errada, marca d'água, recorte ruim). A primeira opção de cada item é a recomendação.
5. Foto de pessoa: `rostos.py` acha onde está cada rosto (para o zoom) e `recorte.py` tira o fundo; `profundidade.py` faz a foto virar 2.5D. Uso e tempos em `pipeline/tools/README.md`.
6. O que faltar: o render segue com um marcador visível no lugar e a lista do que falta vai ao usuário.
