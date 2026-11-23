# Ampulheta: "PRIMEIRA GUERRA MUNDIAL: a história completa" (0:00–7:05)

- **Vídeo:** canal Ampulheta (34,5 mil inscritos), 176 mil views, 1 h 36 min, publicado em 2026-11-13. https://www.youtube.com/watch?v=9Fwdr-ZSeJQ
- **Análise:** `media/reference/ref-9Fwdr/` (fora do git): `linha_do_tempo.png`, folhas a 0,5 e 4 quadros/s, espectrogramas em `spec/`, `aud_feat.npz`, `words_auto.json`. Feita em 2026-11-23, a pedido do usuário, com foco em som, ritmo da fala, capítulos e vinheta.
- Para medir: legenda automática do YouTube (início de cada palavra, ±0,1 s), energia em fatias de 25 ms (graves < 150 Hz, voz 200–3500 Hz, agudos > 5 kHz) e cortes pelo `scdet`. Os sons foram identificados pelo espectrograma e pela imagem, sem ouvir: o tipo de cada som é uma **inferência**.

## Estrutura (medida)
| Tempo | Parte | O que faz |
|---|---|---|
| 0:00–0:12 | Gancho, fato | "Um mês depois do tiro… ainda trocavam telegramas… Willy e Nicky. Eram primos." Mapa → retratos → telegramas caindo. |
| 0:12–0:30 | Gancho, 3 perguntas | Por que não pararam? Por que durou 4 anos? Por que o primeiro e o último morto estão enterrados frente a frente? **Legenda queimada só aqui**, com a palavra-chave em laranja. Um corte a cada 3–4 s. |
| 0:30–0:38 | Vinheta (8 s) | Viagem no tempo em 4 s (66 mi de anos → pirâmides → Roma → castelo → caravela → fábrica → foguete 1969), com **tique-taque** sincronizado a cada troca de ano. Foguete sobe = **estrondo grave**. Estrelas viram o logo "AMPULHETA – Histórias que o tempo guardou" com um **sino**. Título "Primeira Guerra Mundial 1914–1918" sobre a cena do trem. |
| 0:38–4:38 | Abertura em cena (4 min) | Sarajevo, 28/6/1914, contado minuto a minuto, com 9 cortes só. A câmera viaja pela rua. Termina voltando à pergunta: "Por que ninguém conseguiu parar?" |
| 4:38–4:46 | Cartão de capítulo | Corte seco no som. "CAPÍTULO I – O mundo dos primos" sobre o mapa, com carimbo "1914". 6 s sem voz, fundo musical suave. |
| 4:46– | Capítulo I | Mapa → porto → mapa-múndi → livro → sala de governo → foto de família → árvore genealógica. |

## Som (medido)
1. **A voz para.** São 13 respiros de 4 a 12 s em 7 min, um a cada ~30 s, sempre **depois** de um acontecimento: bomba (4,9 s), prisão (6,4 s), tiros (5 s), carta de perdão (6,2 s), entrada do capítulo (6,4 s), porta que fecha (6,6 s). Nesse tempo, imagem e som contam sozinhos.
2. **Nunca há silêncio.** Sempre tem um fundo: multidão, rio, campo com pássaros, trem, música grave baixa. Sem voz, o nível fica ~10 dB abaixo da voz (32,5 contra 42,1 dB, mediana), mas não some. Os graves quase não mudam com ou sem voz: o fundo é constante.
3. **O efeito cai na palavra.** "e **explode**" (95,0 s) → a fumaça aparece em 95,25 s. "dois **tiros**" (163,75 s) → a voz para, corte para o céu com pombos voando e um fundo largo por 3 s.
4. **Fundo troca no corte.** Cada lugar tem seu ambiente. No capítulo, o som corta seco junto com a imagem (277,9 s). Na transição de tela dividida (254–258 s), o fundo fica abafado e um **som que sobe** leva ao "4 impérios".
5. **Vinheta = assinatura sonora:** tique-taque → estrondo → sino, em 8 s.

## Fala
- **162 palavras/min contando só o tempo falando**; ~120 por minuto de vídeo, porque os respiros comem ~25% do tempo (gancho 131, abertura 119, cap. I 123 por minuto de vídeo).
- Pausa curta entre frases (~0,5 s, parecida com a nossa). A diferença está **só nos respiros longos**.
- Nossa voz no Vietnã: `voz12b` 156 palavras/min falando (130 por minuto de vídeo), âncora 136, maior pausa 1,2–2,0 s, **nenhum respiro**. Velocidade igual; falta o respiro.

## Imagem
- Vetor plano 2D, rico em gente pequena (multidões de dezenas de figuras), e a câmera viaja sem cortar (até 90 s). 19 cortes em 7 min, 10 deles no gancho.
- Rótulos pequenos: lugar + data ("SARAJEVO – 28 de junho de 1914"), nome + idade ("GAVRILO PRINCIP, 19 anos"), citação em papel com a fonte embaixo, carimbo "MITO".
- 45% dos quadros quase parados (mudança < 1%), mas sempre algo se mexe em pequeno.

## O que levar para a nossa produção
1. **Respiro depois de cada acontecimento grande:** 4 a 6 s sem voz, só imagem e som. Um a cada ~30 s. Entra no roteiro (`[respiro 5 | nota]`, lido pelo `kokoro_tts.py`) ou numa voz pronta (`pipeline/audio/respiro.py`). Gates F9/F10/F12 do `fx_check`.
2. **Fundo por lugar, contínuo,** ~10 dB abaixo da voz. Troca no corte. Nunca silêncio total.
3. **Efeito na palavra** (±0,25 s), e o efeito de impacto antes de um respiro.
4. **Velocidade da voz fica** (0,88). O ritmo pausado vem dos respiros, não de falar devagar.
5. **Vinheta própria do canal** (5 a 8 s) depois das perguntas do gancho, com assinatura sonora.
6. **Cartão de capítulo:** corte seco no som, título sobre o mapa, 5 a 6 s sem voz.
7. **Legenda queimada só nas perguntas do gancho**, com a palavra-chave em destaque.
