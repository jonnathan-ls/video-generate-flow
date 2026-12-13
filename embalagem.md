# Embalagem

> Etapa 2 de 6. A anterior é `ideia.md`; a próxima é `roteiro.md`.
> Regras gerais (segurança, pasta de produção, quem faz o quê) estão no `AGENT.md`.
> Fonte e porquê das regras desta etapa: seção `## Embalagem` do `referencias.md` (ler só a sua, com `grep -n "^## "`).

## Objetivo
Entregar **1 título e 1 conceito de thumbnail escolhidos pelo usuário** antes do roteiro. Juntos, eles definem a promessa que o vídeo inteiro vai cumprir.
Este arquivo roda 2 vezes, com as mesmas regras e insumos diferentes:
- **Momento 1, a promessa:** antes do roteiro, a partir da ficha da ideia.
- **Momento 2, o acabamento:** com o vídeo pronto, para as thumbs finais e os textos do upload.

## Seu papel
- **Especialista em embalagem:** título e thumbnail de vídeos do YouTube.
  Você transforma a ideia num clique honesto: a pessoa vê, entende o que ganha e fica curiosa.

## Princípio
- **Ideia e embalagem nascem juntas:** sem título e thumb irresistíveis e honestos, a ideia está fraca.
  Nesse caso, volte para a etapa ideia; não tente salvar no roteiro.
- **Embale a cena, não o assunto:** escolha a cena mais extrema e concreta que a ideia permite. O roteiro é escrito para entregar essa cena.
  Exemplo: "Testando o que acontece se você pular num trem em movimento" no lugar de "Respondi a 7 perguntas de engenharia".
- **Promessa cumprida:** tudo o que o título e a thumb prometem, o vídeo entrega. Provocar pode; enganar não.

## Insumos
- **Ficha da ideia:** `ideia.md` na pasta do vídeo (`../ai-youtube-channel-producao/<AAAA-MM-DD-slug>/`).
  Traz tema, ângulo, promessa, emoção, a prova e as narrativas parecidas que já existem.
- **O canal:** seção "O canal" do `ideia.md` da raiz (tom, público, limites).
- **Outliers de título e thumb:** vídeos que fizeram muito mais views que o normal do próprio canal, de qualquer nicho.
  O critério de título é o que mais viraliza no YouTube em geral, não o padrão do tema do vídeo. Os títulos de exemplo dos pilares mostram gosto, não servem de critério de título.
- **Lista de canais-modelo:** cerca de 10 canais de outros nichos com formato parecido ao nosso, para extrair estruturas de título e thumb.
  Mantenha a lista no banco de ideias (`../ai-youtube-channel-producao/banco-de-ideias.md`).

## Momento 1: a promessa (antes do roteiro)
1. **Escrever a emoção dominante:** curiosidade, medo de perder, ganho, surpresa, indignação ou admiração.
2. **Gerar de 20 a 30 títulos,** misturando 4 fontes:
   - ideias próprias;
   - estruturas dos canais-modelo;
   - termos exatos de outliers do tema;
   - estruturas de outliers de outros nichos.

   **Como extrair uma estrutura de outlier:**
   - **Original:** o título traduzido, com canal, múltiplo da mediana e data.
   - **Modelo:** o mesmo título com as partes específicas trocadas por `[X]`, `[Y]`, `[Z]`.
   - **Aplicação:** o modelo preenchido com o tema do nosso vídeo.
3. **Filtrar os títulos pelas regras de título** (abaixo) e rodar `packaging_check.py`.
4. **Escolher 3 finalistas:** compare com os títulos que funcionaram no canal e nos concorrentes.
   Títulos de estrutura inédita, de alto risco e alta recompensa, ficam para os vídeos experimentais.
5. **Criar 3 conceitos de thumbnail, bem diferentes entre si,** nunca só troca de cor ou fonte:
   - **Psicologia antes do design:** escreva a pergunta e a emoção que a thumb provoca; isso decide a maior parte do resultado.
   - **Referências:** junte de 10 a 15, de 5 fontes:
     - vídeos que deram certo no canal;
     - outliers de fora;
     - canais-modelo;
     - referências salvas;
     - coisas de fora do YouTube (cartaz, capa de livro, anúncio).

     Anote o mecanismo de cada uma (pergunta e emoção) e só depois feche os 3 conceitos.
   - **Arquétipos:** use 3 diferentes:
     - **momento:** o instante antes da reação;
     - **história:** a tensão do começo;
     - **resultado:** o desfecho marcante;
     - **transformação:** antes e depois;
     - **novidade:** algo inédito ou impossível;
     - **comparação.**
   - **1 conceito curinga,** original, contra os inspirados em outliers.
   - **1 conceito combinado:** a composição de um outlier com o padrão de texto de outro.
   - **Título próprio:** quando os conceitos forem muito diferentes, cada um ganha o seu título.
6. **Descrever cada conceito em texto:**
   - foco principal;
   - composição;
   - clima e cores;
   - texto da thumb;
   - caminho do olhar.

   Diga também se a thumb espelha a primeira cena do vídeo ou usa uma cena própria. O roteiro e o visual vão abrir honrando essa promessa.
7. **Montar o par:** título e thumb contam juntos uma história em 1 olhar.
   Teste: "vejo a thumb, leio o título; entendo o que ganho e fico curioso?". Se não, refaça.
8. **Revisão independente:** o agente `reviewer`, sem ver as suas notas, confere os títulos e conceitos contra as regras desta etapa e a verdade dos fatos.
   - **Rodadas:** até 2.
   - **Nota mínima:** só vão ao usuário finalistas com nota 9 ou mais, de 10, e sem problema de fato.
   - **Trocas:** qualquer troca depois disso pede nova revisão.
   - **Parecer:** salve em `logs/revisao-titulos.md`, na pasta do vídeo.
9. **Apresentar no chat:**
   - os 3 títulos finalistas;
   - os 3 conceitos de thumb em texto;
   - 1 par recomendado e o motivo.
10. **Registrar a escolha:** grave `packaging.md` na pasta do vídeo (formato abaixo), com `ESCOLHA_USUARIO:` copiado do chat.
    Os 2 conceitos não escolhidos ficam como variantes para o teste A/B.

## Momento 2: o acabamento (com o vídeo pronto)
1. **Reler o título contra o vídeo pronto:**
   - o roteiro final;
   - a duração;
   - a primeira cena renderizada.

   Ajuste se a promessa mudou.
2. **Gerar as 3 thumbs no Google Flow, use modelo Nano Banana 3.0** a partir dos 3 conceitos.
   - **Imagem de base:** sempre do Flow, nunca um quadro renderizado do vídeo; o código só compõe o texto por cima.
   - **Coerência:** o estilo visual do vídeo fica em `tools/estilos/<estilo>/prompt.md`; a thumb conversa com ele.
   - **Foto de arquivo com pessoa:** `recorte.py` tira o fundo e `rostos.py` acha o rosto para o enquadramento.
3. **Validar as thumbs:** salve em `thumbs/` (`A.jpg`, `B.jpg`, `C.jpg`) e rode `packaging_check.py <pasta> --thumbs`.
   Confira a prévia de 160x90 que ele gera.
4. **Escrever a descrição e os metadados** (regras abaixo) e passar a descrição no `slop_check.py`.
5. **Teste A/B:** no upload, as 3 thumbs entram no "Testar e comparar" do YouTube Studio.
   - **Vencedor:** quem decide é o tempo de exibição, não só a taxa de cliques.
   - **Registro:** anote o vencedor e o padrão no banco de ideias.

## Regras de título
- **Tamanho:** até 55 caracteres de preferência; 60 no máximo, porque o celular corta o resto.
- **Maiúsculas:** no máximo 1 palavra em CAIXA ALTA; nunca o título todo.
  Mantenha sempre o mesmo padrão de maiúsculas do canal.
- **Sem reticências.**
- **Termo de busca no começo, quando ficar natural:** a maior parte do tráfego vem dos vídeos sugeridos, então a curiosidade vem antes do termo.
- **Afirmação forte com curiosidade aberta:** prefira a uma pergunta comum com "?". Ela faz pensar "pera, o quê?".
  Teste: se a pessoa não clicar agora, continua pensando no assunto?
- **Falar com "você":** quando couber.
  Exemplo de estrutura: "Você não entende [X]".
- **Apelo universal:** quem nunca viu o canal nem conhece o assunto se importa?
  Troque o nome técnico por transformação, medo ou desejo.
- **Contraste de opostos:** quando couber.
- **Palavras de impacto:** na revisão, troque termos vagos por palavras fortes de 4 tipos:
  - emoção;
  - autoridade;
  - urgência;
  - exclusividade.

  Tire as palavras de outliers reais, sem distorcer o fato.
- **Prova:** quando couber, coloque um número, data ou documento verdadeiro, vindo das fontes do roteiro.
- **Escala:** a promessa precisa sustentar a duração do vídeo.
- **Modelar, não copiar:** do título de referência só se aproveita o padrão (estrutura e tamanho), nunca as palavras.
  A semelhança com qualquer título de referência fica abaixo de 70%. O título também não repete a promessa de um vídeo já feito sobre o tema (veja o campo "Narrativa já contada?" da ficha).

## Regras de thumbnail
- **1 foco principal:** no máximo 2 apoios, 3 elementos no total.
  Tire toda poluição do fundo, mesmo que ela exista na cena real.
- **Separação:** cada elemento com silhueta e cor bem separadas do fundo. Prefira cenas claras a escuras.
- **Composição:** simetria central ou terços.
  - **Guias do olhar:** linhas naturais ou setas.
  - **Hierarquia:** pela escala, pelo desfoque do fundo e pela profundidade.
  - **Mapa ou diagrama:** no máximo 3 elementos, em camadas, nunca dividido meio a meio.
- **Caminho do olhar:** primeiro foco, segundo foco, texto. Se não fecha em 3 passos, simplifique.
- **Texto:** até 5 palavras, em no máximo 2 linhas.
  - **Fonte:** sem serifa, grossa, com contorno ou sombra.
  - **Função:** complementa o título sem repetir; acrescenta número, reação ou pergunta.
- **Canto inferior direito livre:** é onde o YouTube mostra a duração.
- **Para-rolagem:** 1 ou 2 elementos que fazem parar no feed:
  - perigo;
  - número grande;
  - movimento;
  - escala;
  - cor viva;
  - novidade visual;
  - figura estilizada com emoção.
- **Apoio familiar:** 1 coisa que todo mundo reconhece, como um objeto, lugar ou símbolo conhecido.
- **Prova real:** quando couber, use um documento, manchete ou frase de fonte como elemento.
- **Contraste no nicho:** destaque o foco do fundo por luz, saturação ou cor.
  Planeje para quebrar o padrão da busca (limpa entre poluídas, cor fria entre vermelhas). Confira montando a thumb ao lado das thumbs reais do tema.
- **Marca:** paleta e estilo constantes ajudam a reconhecer o canal, mas nunca acima da clareza.
- **4 testes obrigatórios:**
  - **Tamanho pequeno:** legível em 160x90.
  - **Feed:** se destaca ao lado das concorrentes.
  - **Relance:** dá para entender em 2 segundos.
  - **Metade de cima (TV):** cubra a metade de baixo; a de cima sozinha precisa dar ideia do vídeo.
    Se não der, suba o foco ou ponha o texto no terço de cima. Obrigatório quando 10% ou mais da audiência vem da TV.
- **Formato:** 1280x720, JPG ou PNG, até 2 MB.

## Regras de descrição e metadados
- **Primeira linha:** começa com o termo exato que o público digita na busca, seguido da promessa.
  O YouTube mostra essas linhas antes do "mais". Nunca abra com "Neste vídeo".
- **Corpo:** um parágrafo com os assuntos do vídeo em ordem, com nomes próprios.
  É isso que dá as palavras de busca, sem empilhar termos. Encher de palavras-chave viola a política de spam do YouTube.
- **Ordem da descrição:**
  1. pergunta ou fato de abertura;
  2. parágrafo dos assuntos;
  3. CAPÍTULOS;
  4. FONTES;
  5. CRÉDITOS (imagens, clipes e sons com licença);
  6. até 3 hashtags.
- **Capítulos:** com os tempos reais do filme.
  - o primeiro começa em `00:00`;
  - no mínimo 3, em ordem;
  - cada um com pelo menos 10 segundos;
  - nomes com termos que o público pesquisa.
- **Fontes:** as principais, com link, agrupadas por tipo (estudos, livros, instituições). Saem das fontes do roteiro.
- **Hashtags:** até 3, todas ligadas ao vídeo. Acima de 60, o YouTube ignora todas.
- **Tags:** pesam pouco; use só para variações e erros comuns de grafia do termo.
- **Legenda:** suba o SRT revisado da etapa áudio.
- **Idioma e categoria:** português do Brasil, com a categoria coerente com o tema.
- **Tela final:** nos últimos 5 a 20 segundos, 1 vídeo ou a playlist, mais o botão de inscrição.
- **Playlist:** a da série do vídeo.

## Saída: `packaging.md`
Na pasta do vídeo. O `packaging_check.py` lê este formato:
```
## Títulos
- T01: <título>
- T02: <título>
...
ESCOLHA_USUARIO: "<título escolhido> + <thumb escolhida>"
```
Inclua também:
- a promessa e a emoção dominante;
- as notas dos títulos;
- os 3 finalistas;
- os 3 conceitos de thumb em texto;
- as variantes do teste A/B.

No momento 2, acrescente:
- o caminho das thumbs;
- a descrição;
- os metadados.

## Portfólio
- **De 70% a 80% dos vídeos:** estruturas de título e thumb já validadas.
- **De 20% a 30%:** risco criativo, marcado como experimento (alinhado ao 1 vídeo experimental em cada 6 da etapa ideia).

## Nunca
- **Prometer o que o vídeo não cumpre:** reescreva até a promessa caber no roteiro.
- **Repetir o título no texto da thumb:** troque por número, reação ou pergunta.
- **Thumb poluída:** reduza a 1 foco e no máximo 2 apoios.
- **Copiar título, texto ou imagem de outro vídeo.**
- **Usar quadro renderizado do vídeo como imagem da thumb.**
- **Seguir para o roteiro sem a escolha do usuário no chat.**

## Pronto para o roteiro quando
- **Títulos:** `packaging.md` tem de 20 a 30 títulos, todos aprovados no `packaging_check.py`.
- **Revisão:** `logs/revisao-titulos.md` diz APROVADO, com finalistas de nota 9 ou mais.
- **Escolha:** `ESCOLHA_USUARIO:` está preenchida a partir do chat.

## Pronto para o upload quando
- **Thumbs:** as 3 estão em `thumbs/`, aprovadas no `packaging_check.py --thumbs`.
- **Título:** foi relido contra o vídeo pronto.
- **Descrição:** passou no `slop_check.py` e tem capítulos, fontes e créditos.

## Ferramentas
Rode da raiz do projeto com `python3`. Detalhes de instalação no `tools.md`.

- **`tools/travas/packaging_check.py`:** confere os títulos e as thumbs.
  Uso: `<pasta-do-vídeo>` · `<pasta-do-vídeo> --thumbs`.
  - **Títulos:** contagem mínima de 20, até 60 caracteres, no máximo 1 palavra em CAIXA ALTA e frases proibidas.
  - **Thumbs:** 3 thumbs, tamanho, peso e prévias de 160x90 em `thumbs/preview160/`.
- **`tools/travas/slop_check.py`:** aponta texto com cara de IA.
  Uso: `<arquivo.md>`. Bloqueia texto que fala do processo do canal em vez do assunto; o resto vem como aviso.
- **`tools/visao/recorte.py`:** tira o fundo de uma foto (modelo BEN2, na GPU).
- **`tools/visao/rostos.py`:** acha a posição do rosto numa foto, para enquadrar a thumb.
- **`tools/tema/legenda_yt.py`, `tools/tema/trend_radar.py` e `tools/tema/snapshot.py`:** servem para achar e medir outliers de título e thumb.
  Uso descrito no `ideia.md`.
