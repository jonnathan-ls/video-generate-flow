# Diagnóstico do gancho (15 s) — 2026-12-05

Só medição e comparação com fonte. Nada foi alterado. Sem referência que cubra = escrito assim. Caminhos de referência partem de `knowledge/`.
Fala do usuário (2026-12-05): "não tá chamando a atenção, não tá prendendo ... a velocidade da fala, as cenas de fato pela fala".

## 1. Medida do nosso 15 s
- **Texto falado literal (36 palavras):** "O perigo que seu cachorro sente pode estar em você. Ele largou a porta e cravou os olhos no seu corpo. Ele capta sinais no seu hálito e no seu suor que escapam ao nariz humano." (`15s/voz/words.json`, `voz/manifest.json`: Kokoro pm_santa, velocidade 0,88)
- **Tempo por palavra (words.json):** frase 1 = 0,00–3,26 s (10 palavras); pausa 3,26–5,04 s (1,78 s); frase 2 = 5,04–8,10 s (11); pausa 0,70 s; frase 3 = 8,80–13,26 s (15); pausa final 13,26–15,00 s (1,74 s).
- **Palavras/s:** 36 ÷ 15 s = 2,40 (média do clipe); só nos trechos falados (10,78 s) = 3,34 palavras/s = 200 palavras/min.
- **Promessa do título (T21):** a 1ª frase é o título quase literal e termina em 3,26 s.
- **Cortes (render, ffmpeg scdet):** 2,27 / 5,00 / 6,37 / 7,57 / 9,40 / 12,17 s = 6 cortes, 7 planos (1,20–2,85 s) = 24 cortes/min. Plano mais longo 2,85 s.
- **Imagem = fala (`decupagem.md`):** 7 de 7 planos têm palavra-gatilho e mostram o que se ouve (perigo/sente = cão em alerta; você = dono no halo; porta; olhos; corpo; hálito/suor = plumas; nariz = macro do focinho). Falha de especificidade: a imagem ilustra a frase, mas nenhuma imagem traz dado novo (nem número, nem lugar, nem selo).
- **Pergunta/curiosidade aberta:** nenhuma pergunta nos 15 s. A 1ª pergunta do roteiro aparece em CENA 03 (`script.md`, 00:25–00:36 "Como ele sente antes de você?"). Conflito: implícito (cão vs. dono). Risco pessoal ("você"): aparece a 2,8 s, mas o "perigo" nunca é nomeado nos 15 s. Números/fonte: nenhum nos 15 s (o primeiro número, "720 testes", fica em CENA 02, 00:14 do roteiro de 20–30 min, ou seja, depois do trecho).
- **Luminosidade (ffmpeg signalstats):** luma média por segundo 41–58 de 255 (mediana ~48 = ~14% na escala 16–235).

## 2. Ganchos medidos nas referências do usuário
Método: legenda do YouTube com tempo (`referencias/estouros/transcricoes/*.txt`, 17 vídeos PT-BR de canais pequenos com a fala começando em ≤ 10 s; `referencias/aprilynne/transcricoes/*.txt` são vídeos sobre YouTube com a Aprilynne, não de nicho mente). Contagem minha por script, tolerância ± ~6 palavras no corte de 15 s (a legenda é por linha). Não existe referência de nicho mente/comportamento medida: sem referência que cubra esse nicho.
- **Palavras até 15 s:** mediana 35, faixa 20–53 (n=17). Palavras/s em 30 s (média incl. pausas): mediana 2,70, faixa 2,27–3,32.
- **Número/dado concreto dentro dos 15 s:** 12 de 17 abrem com número, data ou escala ("Imagine 129 homens deixando a Inglaterra", "8.000 soldados, cada um com um rosto completamente diferente", "Outono de 1983. Moscou...").
- **Pergunta nos 30 s:** 4 de 17.
- **Ampulheta (analisado pelo usuário):** 0:00–0:12 fato; 0:12–0:30 três perguntas; 162 palavras/min só falando, ~120–131 por minuto de vídeo no gancho; pausa entre frases ~0,5 s; respiros de 4–12 s depois de acontecimento (`referencias/externas/ampulheta-primeira-guerra.md:10-11,18,25-26`); 14 cortes/min no gancho (`ampulheta-segunda-guerra.md:8`); History In Bold 9,6 cortes/min no gancho (`history-in-bold-mussolini.md:7`).
- **Regras já escritas (fonte do usuário):** `hooks.md:4,6,9,17,18`; `retention.md:27,29,34`; `roteiro-faceless-prompt.md:38-39`; `referencias/aprilynne/tecnicas-por-area.md:113,115,120,121`.

## 3. Tabela

| Critério | Referência (arquivo:linha, número) | Nosso 15 s | Passa/Falha |
|---|---|---|---|
| Quantidade de palavras (suspeito 1) | Mediana 35 palavras até 15 s, faixa 20–53 (`estouros/transcricoes`, 17 vídeos, medido); gancho Ampulheta 131 palavras/min de vídeo (`ampulheta-primeira-guerra.md:25`) | 36 palavras = 144/min de vídeo | **Passa** (na mediana). Quantidade não é o problema |
| Velocidade da fala (suspeito 3) | 162 palavras/min só falando, pausa entre frases ~0,5 s (`ampulheta-primeira-guerra.md:25-26`); voz fixa 0,88 (`:38`, `retention.md:33`) | Voz 0,88 (igual). Mas 200 palavras/min nos trechos falados (3,34 pal/s) e 3 pausas de 1,78 / 0,70 / 1,74 s | **Falha parcial**: rajada 24% acima de 162, comparada por palavras (não há referência em sílabas). Média do clipe (2,40 pal/s) fica abaixo da mediana 2,70 das referências, porque as pausas concentram o tempo |
| Respiro depois de acontecimento | Respiros 4–12 s depois de acontecimento (`ampulheta-primeira-guerra.md:18`); `[respiro 2]` 1,5–2,5 s após frase forte (`retention.md:33`) | Pausa de 1,78 s a 3,26 s, logo depois do título (não depois de acontecimento) | **Sem referência que cubra** pausa nos primeiros 5 s; a medida (1,78 s) está dentro de 1,5–2,5 s |
| Início do roteiro: promessa ≤ 5 s, 1ª frase = título (suspeito 2) | `hooks.md:4,9`; `tecnicas-por-area.md:113` | Título dito inteiro em 0,00–3,26 s | **Passa** (literalmente) |
| Início do roteiro: 1ª imagem/frase concreta (cena, número, data) | 12/17 abrem com número ou escala (medido); "0–5 s em cena/fato concreto" (`estouros/diagnostico.md:13-15`); `retention.md:29` especificidade; `hooks.md:12` | 0 números, 0 nomes, 0 lugares em 36 palavras; "perigo" nunca nomeado | **Falha** |
| Loop aberto: pergunta concreta em até 20–30 s | `hooks.md:6`; `roteiro-faceless-prompt.md:39` (2–3 perguntas entre 5–30 s); Ampulheta 3 perguntas em 0:12–0:30 (`ampulheta-primeira-guerra.md:11`) | 0 perguntas nos 15 s; a 1ª é em 00:25 do roteiro (fora do trecho) | **Falha dentro do trecho** (o roteiro cobre depois dos 15 s; 4/17 referências têm pergunta nos 30 s, então o padrão não é uniforme) |
| Não entregar a resposta no gancho | `hooks.md:17` | Os 15 s respondem o "quê" (hálito e suor que o humano não percebe); o "perigo" fica em aberto | **Passa parcialmente**: resposta entregue, risco não nomeado |
| Estaca / "você" (risco pessoal) | `hooks.md:5` (por que importa agora); `tecnicas-por-area.md:115` | "você" a 2,8 s; sem consequência dita | **Passa fraco**: estaca sem concretude |
| Cenas pela fala (suspeito 4): imagem = o dito | `retention.md:34` (item 9); `tecnicas-por-area.md:121`; `decupagem` | 7/7 planos com gatilho e imagem que mostra o dito | **Passa** em sincronia. Ressalva: imagem só ilustra, não traz dado novo |
| Ritmo de cortes (gancho = mais rápido do vídeo) | `hooks.md:18`; `retention.md:27` (3–5 s); `tecnicas-por-area.md:120`; 14 e 9,6 cortes/min nas referências (`ampulheta-segunda-guerra.md:8`, `history-in-bold-mussolini.md:7`) | 24 cortes/min, plano mais longo 2,85 s | **Passa** (acima das referências) |
| Impressão visual: cena escura, cão parado de perfil | Luma de referência: sem referência que cubra. Só "Visual parado" (`hooks.md:18`) e "nada parado" (cortes) | Luma ~48/255; cão se move em todos os planos segundo a decupagem; sem referência que diga "claro vs. escuro" | **Sem referência que cubra** claro/escuro. "Parado": passa (0 trechos congelados, `render_check.json`) |

## 4. O que a referência faz no lugar (só exemplos literais, sem roteiro novo)
- **Falta de dado concreto no início:** abre com número ou escala. Exemplos: "Imagine 129 homens deixando a Inglaterra" (`vr-VHvH3Kic`, 0:10); "8.000 soldados, cada um com um rosto completamente diferente" (`SYsIldcDB_w`, 0:02); "Imagine descobrir que uma pessoa viveu sozinha em uma ilha durante 18 anos" (`l0_qFh4mPY4`, 0:02); "Outono de 1983." (`LI6RHZnElo8`, 0:03).
- **Falta de pergunta no trecho:** Ampulheta abre com fato e, entre 0:12 e 0:30, faz 3 perguntas ("Por que não pararam? Por que durou 4 anos?"; `ampulheta-primeira-guerra.md:11`). Regra: `hooks.md:6`, `roteiro-faceless-prompt.md:39`.
- **Rajada de fala:** a referência mantém velocidade 0,88 e põe o ritmo nas pausas, não na fala (`ampulheta-primeira-guerra.md:38`); pausa curta entre frases ~0,5 s, respiro longo só depois de acontecimento (`:18,26`). A referência não indica como reduzir 200 para 162 palavras/min (mais palavras? menos? sem referência que cubra).
- **Imagem só ilustra:** `hooks.md:22` pede "cada imagem com um acontecimento concreto"; Ampulheta usa rótulos pequenos, lugar + data ("SARAJEVO – 28 de junho de 1914"; `ampulheta-primeira-guerra.md:30`) e selo da fonte nas cenas do roteiro (CENA 02: "WILSON · PLOS ONE 2022").
- **Claro/escuro e cão de perfil:** sem referência que cubra.

## Limites
- Os 17 vídeos medidos são história/mistério PT-BR (canais pequenos); não há gancho medido de nicho mente/comportamento nem de faceless sobre animais. Contagens de palavras vêm de legenda automática (± ~6 palavras).
- "Eu não assistiria" (usuário) é a única medida de atenção; retenção real: hipótese, não medido.
