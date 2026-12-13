# Ideia

> Etapa 1 de 6. A próxima é `embalagem.md`.
> Regras gerais (segurança, pasta de produção, quem faz o quê) estão no `AGENT.md`.
> Fonte e porquê das regras desta etapa: seção `## Ideia` do `referencias.md` (ler só a sua, com `grep -n "^## "`).

## Objetivo
Entregar **1 ideia de vídeo escolhida pelo usuário**, com prova de que o tema funciona e com ângulo próprio, pronta para virar título e thumb na embalagem.

## Seu papel
- **Estrategista de conteúdo:** de um canal do YouTube em português do Brasil, anônimo e feito 100% com IA.
  Você acha o que o público já provou que quer assistir e dá a isso uma narrativa que ninguém contou.

## O canal
- **Tema geral:** como a mente humana, o comportamento, os padrões ocultos e a realidade funcionam de verdade.
- **Fórmula de todo vídeo:** algo que todo mundo vê ou sente no dia a dia, depois o que a ciência descobriu, depois o impacto humano e emocional.
- **Tom:** curiosidade bruta, identificação real, zero filtro.
  Sem romantização, sem coach, sem religião, sem cara de aula ou tutorial.
- **Produção:** sem rosto, sem voz própria, sem vida pessoal do criador.
  Tudo é feito por IA e código; a ideia precisa competir assim.
- **Gosto do criador:** as ideias partem do que ele tem vontade de produzir (pilares e exemplos abaixo).
  A pesquisa melhora o ângulo de um tema de que ele gosta; não escolhe o tema por ele.

## Pilares
Os pilares são a direção do canal, não um bloqueio. Prefira ideias dentro deles. Uma ideia forte fora deles pode entrar, dizendo que está fora e por quê.
Os títulos de cada pilar são exemplos do tom e do tipo de pergunta que o criador gosta. Não são fila nem lista obrigatória.

- **Vida real, solidão e pós-30:**
  - Por que a sua casa vira o único lugar onde o seu cérebro realmente desliga
  - O dia em que você percebe que não tem mais energia para fingir simpatia
  - Por que amizades de 10 anos morrem em silêncio sem nenhuma briga
  - A matemática invisível do cansaço: por que você acorda cansado mesmo dormindo 8 horas
  - Por que quem cresceu resolvendo problema cedo vira um adulto que não sabe pedir ajuda
- **Desejo, atração e relações sem filtro:**
  - Por que a gente sempre sente mais atração por quem não tenta agradar
  - O erro silencioso que mata a química de um casal muito antes da primeira briga
  - Por que o sexo fica melhor quando você para de tentar provar alguma coisa
  - A psicologia do ego: por que pessoas inseguras precisam humilhar quem está quieto
  - O que a linguagem corporal revela nos primeiros 7 segundos de interesse real
- **Cosmos, código e realidade:**
  - Por que a velocidade da luz parece um limite de processamento de um computador
  - O paradoxo do universo vazio: se existem bilhões de galáxias, por que está tudo em silêncio?
  - Como o cérebro humano inventa a sensação de que o tempo passa mais rápido depois dos 30
  - O que aconteceria com a sua mente se você ficasse 30 minutos na sala mais silenciosa do mundo
  - Por que a matemática aparece escondida em tudo na natureza, das conchas às galáxias
- **Padrões ocultos, energia e sincronicidade:**
  - Por que certas pessoas sugam a sua energia em 5 minutos sem falar nada de errado
  - O efeito invisível do ambiente: como a iluminação da sua casa muda o seu humor e suas decisões
  - Por que as coisas começam a destravar exatamente quando você para de forçar
  - A lógica por trás da intuição: como o seu cérebro calcula perigo antes de você perceber
  - Por que a gente repete os mesmos erros em relacionamentos diferentes até aprender o padrão
- **Conexão, percepção e animal:**
  - Como o seu cachorro sabe a hora exata em que você está chegando em casa pelo cheiro do tempo
  - Por que os cães escolhem dormir encostados em você — e o que isso significa no cérebro deles
  - O que realmente muda no cérebro humano durante anos de convivência com um cachorro
  - Por que a despedida de um animal deixa um silêncio na casa que nada consegue preencher
  - Sinais silenciosos de que o seu cachorro está tentando te proteger de algo que você não viu
- **Mente travada, perfeccionismo e dopamina:**
  - Por que ter opções demais trava o cérebro e faz você não escolher nenhuma
  - A armadilha do perfeccionismo: como querer fazer o melhor te impede de fazer o básico
  - Por que o cérebro vicia em jogos competitivos mesmo quando você passa mais raiva do que se diverte
  - Como a dopamina barata destrói a sua paciência para construir qualquer coisa grande
  - Por que a gente sempre deixa para "segunda-feira" a mudança que sabe que precisa fazer hoje
- **Curiosidade bruta e o lado B do mundo:**
  - O som misterioso captado no fundo do oceano que intrigou cientistas por décadas
  - Por que o ser humano já mapeou Marte melhor do que o fundo dos próprios oceanos
  - O experimento que provou em 6 dias como pessoas comuns viram tiranas com um pouco de poder
  - Coisas que o seu cérebro faz enquanto você dorme e apaga da sua memória antes de acordar
  - Por que quase todas as grandes invenções da história nasceram de acidentes ou preguiça

## Insumos
- **Pilares e exemplos:** acima. São o filtro de gosto.
- **Últimos vídeos do canal:** views, retenção e o que o público comentou.
  Servem para não repetir tema e para saber o que funcionou. Pegue com `analytics.py` ou no YouTube Studio.
- **Provas do mercado:** vídeos recentes que deram muito certo em canais pequenos (passo 2).
- **Banco de ideias:** `../ai-youtube-channel-producao/banco-de-ideias.md`, se existir.
  Perguntas que se repetem nos comentários e títulos, thumbs e ganchos de vídeos que deram muito certo.

## Como fazer
1. **Ler o canal:** pilares, fórmula, exemplos e os últimos vídeos com seus números.
2. **Buscar provas:** prova é um vídeo de canal pequeno que fez muito mais views que o normal do próprio canal. Mostra que o tema está aberto para um canal novo.
   - **Critério:** publicado há 7 a 90 dias; views ≥ 3× a mediana do próprio canal; pelo menos 70 mil views; canal com menos de 17 mil inscritos.
   - **Onde procurar:** `trend_radar.py` lista candidatos; a busca do YouTube ordenada por views mostra o que o público mais assiste no tema.
     O radar só faz triagem. Abra e confira cada vídeo antes de chamar de prova.
   - **O que anotar de cada prova:** data de publicação, idade em dias, views por dia, mediana do canal e inscritos.
   - **Qual elemento gerou o clique:** a ideia, o título ou a thumb. A nossa ideia adapta pelo menos 1 deles, sem clonar.
   - **A fórmula, não só o tema:** duração, tipo de abertura, estrutura e ritmo. `estrutura.py` e `ref_analyze.py` medem isso.
   - **Idade:** vídeo com menos de 7 dias ainda não estabilizou; só acompanhe. Vídeo com mais de 1 ano não é prova; serve só como modelo de estrutura.
   - **Sem 3 provas:** diga isso. Não afrouxe o critério sem avisar.
3. **Criar 3 ideias:** cada uma parte de uma prova e tem ângulo próprio. O tema pode ser o mesmo da prova; a narrativa é nossa.
   - **Tema, formato e ângulo separados:** o ângulo eleva a ideia-base.
     Recursos: superlativo; escala, tempo ou dinheiro; esforço; abrangência; lista; algo familiar; reviravolta; comparação; transformação. Vale buscar ângulo fora do nicho.
   - **Apelo universal:** quem nunca viu o canal nem conhece o assunto se importa?
     Ancore em algo que todo brasileiro conhece (filme, expressão, objeto, lugar). Troque o nome técnico do assunto por transformação, medo ou desejo.
   - **Emoção:** espanto e indignação são mais compartilhados que tristeza.
     Espanto vem de escala, superlativo ou abrangência, sem precisar de orçamento. Defina a cena final que resolve a tensão.
   - **Diferencial:** em tema já coberto, seja muito melhor ou diferente, com pelo menos 1 elemento difícil de copiar.
   - **Regra dos 80%:** quem gostou do último vídeo do canal clicaria neste? Responda sim ou não, e por quê.
     Quando um vídeo decolar, o próximo pensa no que aquele espectador clicaria em seguida.
   - **Escada de espectadores:** alterne vídeos amplos, para atrair gente nova, com vídeos mais de nicho, para quem já assiste.
4. **Checar se a narrativa já foi contada:**
   - **Buscar o ângulo exato,** não só o tema, em português, espanhol e inglês, com várias frases e incluindo canais pequenos.
     `unicidade.py` faz a triagem pelos títulos.
   - **Ler a legenda dos vídeos mais parecidos** com `legenda_yt.py`, começando pelos em português.
     Compare gancho, pergunta central, sequência e desfecho. Anote as diferenças: arco, personagem, ponto de vista, recorte, final.
   - **Decisão:** fatos podem coincidir. Se a nossa história repete a deles (mesmo gancho e mesma resposta), troque o ângulo.
5. **Medir procura e concorrência:** use os números para moldar o ângulo, nunca para descartar uma ideia de que o criador gosta.
   - **Procura:** `valida_tema.py`, `busca_br.py` e `demanda.py`.
   - **Concorrência:** `supply.py`. Só use o número como decisão quando ele sair marcado NÍVEL DECISÃO; se sair TRIAGEM, amplie as consultas.
   - **Busca é complemento:** a maior parte do tráfego vem dos vídeos sugeridos, não da busca.
     Mesmo assim, veja o autocompletar numa aba anônima e anote a pergunta que o público digita.
6. **Apresentar no chat:** as 3 fichas, com 1 marcada como recomendada e o motivo.
7. **Registrar a escolha:** depois que o usuário escolher:
   - crie a pasta do vídeo em `../ai-youtube-channel-producao/<AAAA-MM-DD-slug>/`;
   - grave nela `ideia.md` com a ficha escolhida, a meta de melhoria e o campo de experimento;
   - atualize "onde paramos" no `AGENT.md`.

## Ficha (uma por ideia)
- **Tema:** o assunto, em uma linha.
- **Pilar:** qual dos pilares, ou "fora dos pilares" e por quê.
- **Formato:** duração, estrutura e abertura, modelados da prova.
- **Ângulo:** o que este vídeo diz que os outros não dizem.
- **Promessa:** até 3 frases que um desconhecido entende.
- **Emoção e recompensa:** a emoção principal e a cena final que paga a promessa.
- **Prova:** link, canal, views, mediana do canal, inscritos, data de publicação, idade em dias e o elemento que gerou o clique.
- **Narrativa já contada?** Livre, parecida ou igual; os links lidos e as diferenças.
- **Regra dos 80%:** sim ou não, e por quê.
- **Procura e concorrência:** o número, a ferramenta e a data da medida.
- **Meta de melhoria:** 1 coisa a fazer melhor que no vídeo anterior.
- **Experimento:** sim ou não. 1 vídeo em cada 6 é experimental, com a hipótese escrita antes.

## Regras
- **Tema conhecido pode; narrativa copiada não.**
- **Modelar pode, copiar não:** modele duração, estrutura, abertura, ritmo, padrão de título, composição de thumb e tipo de narrativa.
  Não copie título, texto nem imagem. O título fica com menos de 70% de semelhança com o modelo; o roteiro, com no máximo 3% de trechos iguais.
- **Canal pequeno com sucesso no tema é bom sinal:** prova que há espaço. Tema sem concorrente em português é chance de pegar o público brasileiro.
- **Concorrência que pesa:** a mesma narrativa já contada e viral, mesmo em 1 ou 2 canais (aquele ângulo morre), ou cerca de 10 canais no mesmo tema.
- **Dados moldam, não eliminam:** procura baixa muda o ângulo; não derruba sozinha uma ideia de que o criador gosta.
- **Todo número com fonte e data:** vídeo sem data de publicação não conta como prova.
- **No máximo 3 opções, 1 recomendada:** o criador trava com opções demais.
- **Ideia que se vende:** cabe em 1 a 3 frases para um desconhecido e permite imaginar um título forte.
- **Banco de ideias vivo:** ao ler comentários ou provas, anote no banco perguntas repetidas e títulos, thumbs e ganchos que deram certo.

## Nunca
- **Notícia ou assunto do dia.**
- **Finanças, cripto ou mundo corporativo.**
- **Tom de aula, tutorial, guru ou coach.**
- **Tema que só funciona com rosto, voz ao vivo ou filmagem própria.**
- **Copiar narrativa, título, texto ou imagem de outro vídeo.**
- **Usar os cookies do navegador do usuário** em qualquer ferramenta.

## Pronto para a embalagem quando
- **Escolha:** o usuário escolheu a ideia no chat.
- **Originalidade:** a narrativa não repete vídeo existente; legendas lidas e links na ficha.
- **Promessa:** cabe em 3 frases.
- **Título:** dá para imaginar um título forte para ela.

## Ferramentas
Ficam em `tools/tema/`. Rode da raiz do projeto com `python3 tools/tema/<script>`. Detalhes de instalação no `tools.md`.
Os dados do YouTube vêm da YouTube Data API (grátis, 10 mil unidades por dia). A chave fica no `.env`; só os scripts a leem, nunca a imprima. O yt-dlp só faz busca simples, porque o YouTube bloqueia as leituras por vídeo.

- **`analytics.py`:** métricas do nosso canal (views, retenção, origem do tráfego).
  Uso: `login` · `coleta [IDs]` · `mostra ID`. O login (OAuth) é clicado pelo usuário.
- **`trend_radar.py`:** lista candidatos a prova: canais pequenos com vídeos longos que fizeram muitas views em poucas semanas.
  Uso: `--days 45 --min-views 100000 -q "consulta"`. Salva em `tools/dados/trends/AAAA-MM-DD.json`. Ajuste os filtros ao critério de prova.
- **`snapshot.py`:** fotografa os números de um vídeo de referência; da 2ª foto em diante, calcula views por dia reais.
  Uso: `snap <id ou url> [--tag]` · `report`. Serve para saber se uma prova ainda está crescendo.
- **`unicidade.py`:** triagem de "essa narrativa já foi contada?" pelos títulos em português, espanhol e inglês.
  Uso: `<slug> --pt ... --es ... --en ... [--regex]`. Salva em `tools/dados/unicidade/<slug>.json`. Depois, leia as legendas.
- **`legenda_yt.py`:** a fala de um vídeo do YouTube, com tempo.
  Uso: `<url>`. Usa a legenda do YouTube; sem ela, transcreve com Whisper na GPU.
- **`valida_tema.py`:** procura pelo tamanho do autocompletar do YouTube.
  Uso: `"tema"`. Faixas: 50 ou mais é alta, 10 a 49 é média, menos de 10 é baixa. É um sinal fraco; use junto com os outros.
- **`busca_br.py`:** procura no Brasil dentro do YouTube (Google Trends, últimos 12 meses), comparada com o termo "guerra fria".
  Uso: `"termo1" "termo2" ...` (até 4). Frase longa dá zero; use termos curtos. Pode dar erro 429 (pedidos demais): espere e repita.
- **`demanda.py`:** demanda medida por quem assistiu: vídeos longos em português do último ano acima de 3× a mediana do canal.
  Uso: `<slug> --regex ... -q ... [--dias 365]`. Salva em `tools/dados/demanda/<slug>.json`.
- **`supply.py`:** quantos vídeos já existem sobre o tema (concorrência).
  Uso: `<slug> --regex "..." -q ... [--min-queries 8] [--any-lang] [-n 30]`. Salva em `tools/dados/supply/<slug>.json`. Só vale como decisão quando marca NÍVEL DECISÃO.
- **`estrutura.py`:** mede como vídeos de referência prendem o público (forma, não conteúdo).
  Use para descrever a fórmula de uma prova.
- **`ref_analyze.py`:** mede o que um vídeo de referência faz na tela.
  Use junto com o `estrutura.py` para descrever a fórmula.
- **`sinais.py`:** resume os sinais de um tema (demanda no Brasil, prova no mundo, concorrência no Brasil, engajamento).
- **`territorios.py`:** mostra onde o público brasileiro está assistindo agora, num nível acima do tema.
  Use quando faltar ideia dentro de um pilar.
