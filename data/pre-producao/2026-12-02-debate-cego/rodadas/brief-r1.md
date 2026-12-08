# Rodada 1 (cega) — qual o próximo vídeo do canal e os 7 seguintes

Você é um de dois analistas independentes. O outro recebe exatamente este mesmo texto. Responda sozinho, só com os dados abaixo e os arquivos permitidos.

## O canal
- Canal de documentários de história em português do Brasil, narração + cenas 3D feitas por código (sem imagens de vítimas). Vídeos de 20–30 min.
- Tem 9 inscritos (7 vieram de Shorts). O único vídeo longo (Guerra do Vietnã) teve 98% das impressões em "Sugeridos", com CTR 1,2%, majoritariamente ao lado de vídeos fora de história → o título precisa de âncora histórica inequívoca.

## Arquivos que você PODE ler (e só estes)
- `channels/pt-br-historia/brand.md` (marca e o que não fazemos)
- `channels/pt-br-historia/learnings.md` (só as regras)
- `knowledge/referencias/estouros/diagnostico.md`
- `knowledge/referencias/aprilynne/tecnicas-por-area.md` §1 e §9
- `channels/pt-br-historia/pre-producao/2026-12-02-debate-cego/criterios.md` e `dados.md`

## PROIBIDO ler (viés de escolhas antigas)
`ESTADO.md`, `channels/pt-br-historia/backlog.md`, `decisions.md`, `experiments.md`, qualquer outra coisa em `channels/pt-br-historia/pre-producao/` além dos dois arquivos acima, `videos/`, `_arquivo/`, `data/` inteiro. Não procure escolhas anteriores. Se ler algo proibido por engano, diga qual.

## Regras de pontuação (resumo de `criterios.md`)
Pontuação 0–100 = 25·C1 onda + 25·C2 público + 20·C3 prova de canal pequeno + 10·C4 narrativa livre + 10·C5 embalagem/âncora + 5·C6 pouca concorrência + 5·C7 viabilidade. C1, C2, C3 e C6 já estão medidos abaixo (coluna "Medido", máx. 75). Você atribui C5 (âncora + estaca forte = 1; só âncora = 0,5; precisa explicar = 0) e C7 (sim = 1; com restrição = 0,5; não = 0) e propõe o ângulo; C4 será medido depois com busca no YouTube do ângulo que você propuser (assuma 0,5 provisório e diga se acha que o ângulo é novo).
Ordem: pontuação bruta → mix 2 amplos : 1 micro em cada janela de 3 → no máximo 2 seguidos do mesmo sub-tema → empate < 2 pontos desempata pela regra dos 80% (quem viu o último vídeo, sobre uma guerra do séc. XX, se interessaria?).
Você PODE discordar dos dados ou das regras, mas diga qual dado e por quê. Não invente números: todo número que citar tem de estar abaixo ou nos arquivos permitidos.

## O que entregar (markdown, em português)
1. Tabela: posição 1–8, tema, ângulo (1 frase), título provisório (≤ 60 caracteres, com âncora histórica), amplo ou micro, C5, C7, pontuação total com C4 = 0,5.
2. Para cada um dos 8: ficha curta (regra 80%; âncora + transformação; emoção + cena de abertura; prova por outlier citando o vídeo da tabela; o que a pessoa busca; escada para o próximo vídeo).
3. Por que o 1º está em 1º e não o 2º; por que cada um que tem "Medido" alto ficou fora dos 8 (se ficou).
4. Três afirmações dos dados que você acha mais frágeis e como isso mudaria a fila.
5. Riscos (marca, homônimo, saturação, onda que já passou).

---

# Dados medidos hoje (2026-12-02) — os 23 finalistas

Fonte de cada coluna: onda = `decide.avaliar` (vídeos PT do tema acima de 3× a mediana do próprio canal, últimos 90 d); procura e 1 mi+ = `valida_tema.py`; oferta = `supply.py` (vídeos longos PT ≥ 15 min, 7–120 d; 10 consultas, 16 nos que não convergiram); demanda = `demanda.py` (vídeos PT do último ano; outlier = ≥ 3× a mediana do canal; 'pequenos' = canal < 500 mil); prova = canal < 50 mil com vídeo ≥ 8 min > 100 mil views (1), só outlier em canal < 500 mil (0,5).

C2 = média dos postos percentuais (0–1) de mediana da oferta, outliers da demanda e vídeos 1 mi+, entre os 23; TRIAGEM corta C2 pela metade (regra escrita em `criterios.md`). 'Medido' = 25·C1 + 25·C2 + 20·C3 + 5·C6 (máx. 75); faltam C4 narrativa (10), C5 embalagem (10) e C7 viabilidade (5), que dependem do ângulo.

| Tema | Onda | Procura | 1 mi+ | Oferta (canais/vídeos 120 d) | Mediana oferta | Outliers dem. (peq.) | Grau | C2 | C3 | C6 | Medido /75 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| hitler | 2 | 250 | 15 | 6/8 | 97.105 | 15 (8) | DECISÃO | 0.92 | 1 | 0.5 | 70.6 |
| titanic | 2 | 260 | 13 | 8/9 | 136.141 | 18 (11) | DECISÃO | 0.95 | 1 | 0 | 68.9 |
| segunda guerra mundial | 8 | 238 | 12 | 8/11 | 34.455 | 14 (8) | DECISÃO | 0.82 | 1 | 0 | 65.5 |
| ditadura militar | 5 | 179 | 10 | 6/6 | 78.042 | 9 (7) | DECISÃO | 0.70 | 1 | 0.5 | 65.1 |
| primeira guerra mundial | 3 | 191 | 9 | 4/4 | 110.890 | 7 (4) | DECISÃO | 0.64 | 1 | 0.5 | 63.4 |
| lampião | 10 | 245 | 7 | 14/55 | 14.167 | 25 (20) | DECISÃO | 0.70 | 1 | 0 | 62.4 |
| stalingrado | 5 | 143 | 10 | 10/11 | 5.869 | 13 (9) | DECISÃO | 0.66 | 1 | 0 | 61.5 |
| vikings | 2 | 257 | 9 | 12/12 | 33.835 | 11 (5) | DECISÃO | 0.66 | 1 | 0 | 61.5 |
| getúlio vargas | 4 | 186 | 6 | 10/11 | 41.424 | 10 (8) | DECISÃO | 0.58 | 1 | 0 | 59.6 |
| cleópatra | 2 | 258 | 9 | 11/11 | 4.307 | 11 (7) | DECISÃO | 0.55 | 1 | 0 | 58.8 |
| hiroshima | 2 | 255 | 15 | 18/18 | 222 | 10 (7) | DECISÃO | 0.55 | 1 | 0 | 58.6 |
| união soviética | 4 | 151 | 3 | 6/6 | 17.326 | 7 (5) | DECISÃO | 0.42 | 1 | 0.5 | 58.1 |
| guerra fria | 2 | 229 | 10 | 7/7 | 2.314 | 2 (2) | DECISÃO | 0.36 | 1 | 0.5 | 56.4 |
| tragédia de caraguatatuba | 8 | 3 | 1 | 22/22 | 1.177 | 15 (15) | DECISÃO | 0.39 | 1 | 0 | 54.6 |
| dom pedro ii | 2 | 106 | 2 | 11/13 | 13.999 | 7 (6) | DECISÃO | 0.36 | 1 | 0 | 54.1 |
| império romano | 2 | 195 | 4 | 6/6 | 1.208 | 6 (5) | DECISÃO | 0.27 | 1 | 0.5 | 54.1 |
| egito antigo | 2 | 156 | 10 | 7/7 | 8.737 | 5 (4) | TRIAGEM | 0.23 | 1 | 0.5 | 53.2 |
| guerra de canudos | 3 | 63 | 2 | 13/13 | 833 | 11 (9) | DECISÃO | 0.33 | 1 | 0 | 53.1 |
| peste negra | 3 | 155 | 9 | 3/3 | 9.942 | 5 (4) | DECISÃO | 0.41 | 0.5 | 1 | 50.2 |
| stalin | 3 | 248 | 6 | 2/2 | 0 | 6 (6) | DECISÃO | 0.20 | 0.5 | 1 | 45.1 |
| império otomano | 2 | 105 | 0 | 3/3 | 186 | 5 (5) | DECISÃO | 0.05 | 0.5 | 1 | 41.3 |
| guerra do paraguai | 2 | 129 | 3 | 11/11 | 3.154 | 5 (4) | DECISÃO | 0.23 | 0.5 | 0 | 40.7 |
| pompeia | 3 | 156 | 6 | 15/15 | 526 | 7 (7) | TRIAGEM | 0.15 | 0.5 | 0 | 38.7 |

## Prova de canal pequeno (melhor vídeo por tema)

- **hitler** (C3 1): Ampulheta (39.100 inscritos) — «QUEM FOI HITLER: a história completa» — 989.166 views. 37.2 min. 26 dias — https://youtu.be/lGbl3BFD17k
- **titanic** (C3 1): A vida Através das Eras (18.500 inscritos) — «113 Anos Depois | Dentro do Titanic: O Camarote que Ninguém Deveria Encontrar» — 1.078.515 views. 30.4 min. 347 dias — https://youtu.be/j_i1YGk9Fks
- **segunda guerra mundial** (C3 1): orbis historias (4.810 inscritos) — «A SEGUNDA GUERRA MUNDIAL: TUDO O QUE ACONTECEU» — 527.155 views. 36.2 min. 17 dias — https://youtu.be/e0ilaWufId4
- **ditadura militar** (C3 1): O Diário de Titus Valério (25.400 inscritos) — «Como Começou a Ditadura Militar no Brasil? (1964–1985)» — 2.318.971 views. 25.6 min. 120 dias — https://youtu.be/UfGD0lqHObI
- **primeira guerra mundial** (C3 1): History Easy Guide (4.620 inscritos) — «A Primeira Guerra Mundial em 17 minutos (1914–1918)» — 278.396 views. 17.5 min. 35 dias — https://youtu.be/IdvlTEQ72r8
- **lampião** (C3 1): Baixa Visibilidade  (2.990 inscritos) — «O único registro de Lampião vivo.» — 1.417.289 views. 11.5 min. 28 dias — https://youtu.be/q6Y5GW2qZ9U
- **stalingrado** (C3 1): BattleHUB (3.160 inscritos) — «A BATALHA DE STALINGRADO (1942–43): Dentro do Cerco Que Mudou o rumo da 2ª Guerra mundial» — 137.190 views. 26.8 min. 92 dias — https://youtu.be/a6PHbiAKttM
- **vikings** (C3 1): História do Mundo (18.100 inscritos) — «O Fim dos Vikings: O Maior Mistério da Idade Média» — 159.439 views. 81.3 min. 196 dias — https://youtu.be/kAP-cvzKYI0
- **getúlio vargas** (C3 1): O Diário de Titus Valério (25.400 inscritos) — «Getúlio Vargas Era de Esquerda ou de Direita?» — 920.019 views. 30.6 min. 107 dias — https://youtu.be/dWpguOx1JxE
- **cleópatra** (C3 1): História do Mundo (18.100 inscritos) — «Egito de Cleópatra: A Civilização Que Desafiou a Roma Antiga» — 242.070 views. 66.9 min. 77 dias — https://youtu.be/1LImwJdMRaA
- **hiroshima** (C3 1): Crônicas da Guerra (9.200 inscritos) — «O que o Alto Comando Japonês Disse Quando Percebeu que Hiroshima Havia Desaparecido...» — 386.762 views. 21.0 min. 357 dias — https://youtu.be/nWdJAryFkZk
- **união soviética** (C3 1): Entre Eras (1.160 inscritos) — «A Ascensão e Queda da UNIÃO SOVIÉTICA em 35 Minutos» — 133.238 views. 35.9 min. 10 dias — https://youtu.be/XE4VIpKYKPE
- **guerra fria** (C3 1): Viajante do Tempo (1.060 inscritos) — «GUERRA FRIA: A História Completa (o mundo esteve a um passo do fim)» — 145.354 views. 33.5 min. 28 dias — https://youtu.be/qe3PAHar5oc
- **tragédia de caraguatatuba** (C3 1): AntigamenteBR (8.330 inscritos) — «Caraguatatuba Instantes Antes da Serra Engolir a Cidade (1967)» — 2.148.983 views. 23.0 min. 96 dias — https://youtu.be/wsYvujpyi28
- **dom pedro ii** (C3 1): O Reconstrutor (12.600 inscritos) — «Assim foi a Vida de Dom Pedro II como Imperador do Brasil (1840–1889) | Reconstrução com IA» — 377.548 views. 20.8 min. 196 dias — https://youtu.be/CpkqjnaGOAc
- **império romano** (C3 1): Um Mundo Paralelo (1.890 inscritos) — «E Se o Império Romano Nunca Tivesse Caído? Assim Seria o Mundo Hoje» — 161.238 views. 14.7 min. 46 dias — https://youtu.be/nGdndpHHxRA
- **egito antigo** (C3 1): História do Mundo (18.100 inscritos) — «O Fim do Antigo Egito: A Verdadeira História da Queda dos Faraós» — 378.774 views. 79.6 min. 199 dias — https://youtu.be/dPfV5_tDCzo
- **guerra de canudos** (C3 1): Brasil de Outrora (4.580 inscritos) — «Canudos Não Acabou em 1897: A Cidade Renasceu E Sumiu Debaixo d`Água» — 160.861 views. 23.0 min. 46 dias — https://youtu.be/hWBEh5Gzab8
- **peste negra** (C3 0.5): Assim Era (26.500 inscritos) — «Peste Negra: O Ano em que Enterraram os Próprios Filhos | 1348» — 57.182 views. 27.9 min. 133 dias — https://youtu.be/1iQm7pc0_1w
- **stalin** (C3 0.5): Der PanzerGrenadier PT (2.520 inscritos) — «O SEGREDO de STALIN: Como 18 Divisões Salvaram Moscou?» — 42.077 views. 70.6 min. 29 dias — https://youtu.be/DEIEejQ1-ZU
- **império otomano** (C3 0.5): Tomás – O Peso da Vitória (733 inscritos) — «O cerco BRUTAL que parou o Império Otomano — Malta resistiu quando ninguém acreditava» — 23.032 views. 105.0 min. 31 dias — https://youtu.be/BfGSVLtHj64
- **guerra do paraguai** (C3 0.5): Naquele Tempo (200 inscritos) — «A BRUTAL Guerra do PARAGUAI - História Completa» — 42.266 views. 30.6 min. 27 dias — https://youtu.be/0JJ3k7TteMU
- **pompeia** (C3 0.5): Antes do Desastre (1.470 inscritos) — «POMPEIA. 79: A Maioria da Cidade Saiu a Tempo. Por Que Ninguém Conta Isso?» — 48.437 views. 33.5 min. 56 dias — https://youtu.be/neUqweL3s5s

## Ondas (vídeos que contam)

- **hitler**: Fatos Desconhecidos «Esse era o MUNDO PERFEITO que HITLER planejou...» 1.528.716 views. 12.3× (2026-09-19); Ampulheta «QUEM FOI HITLER: a história completa» 989.121 views. 444.7× (2026-11-06)
- **titanic**: A Lente Curiosa «Titanic Como Você Nunca Viu: As Últimas 2 Horas e 40 Minutos» 226.993 views. 95.0× (2026-09-29); Último Registro «O NAVIO QUE NÃO PODIA AFUNDAR: A noite em que o Titanic desapareceu no» 109.551 views. 15.4× (2026-09-03)
- **segunda guerra mundial**: orbis historias «A SEGUNDA GUERRA MUNDIAL: TUDO O QUE ACONTECEU» 527.030 views. 13.7× (2026-11-15); ElHistorian «Segunda Guerra Mundial: a semana de 1941 que decidiu a guerra?» 234.274 views. 44.3× (2026-11-06); History Easy Guide «A HISTÓRIA INTEIRA da Segunda Guerra Mundial» 122.258 views. 66.5× (2026-11-02)
- **ditadura militar**: Era Esquecida do Brasil «Como Era Viver no Brasil Durante a Ditadura Militar (1964–1985) Rotina» 1.280.995 views. 1791.6× (2026-09-11); Cada Patente «DITADURA MILITAR NO BRASIL» 132.745 views. 3.8× (2026-11-13); Toda Matéria «Ditadura Militar (1964–1985) em 12 minutos: tudo que cai no ENEM» 119.742 views. 29.1× (2026-10-29)
- **primeira guerra mundial**: History Easy Guide «A Primeira Guerra Mundial em 17 minutos (1914–1918)» 278.396 views. 151.4× (2026-10-28); Epopeia «PRIMEIRA GUERRA MUNDIAL: a história completa» 177.911 views. 17.4× (2026-11-07); Ponteiro «A Primeira Guerra Mundial Explicada em 24 Minutos» 53.120 views. 271.0× (2026-11-10)
- **lampião**: Baixa Visibilidade  «O único registro de Lampião vivo.» 1.417.116 views. 873.1× (2026-11-04); Contos do Nordeste «LAMPIÃO VOLTOU PARA PAGAR UMA DÍVIDA A UM VELHO COITEIRO. MAS ENCONTRO» 1.271.624 views. 66.2× (2026-10-24); Relato Suprimido «O Último Dia de LAMPIÃO | Quem Entregou o Rei do Cangaço» 269.825 views. 3.9× (2026-11-14)
- **stalingrado**: Sala de Guerra «STALINGRADO: A História Completa #1» 176.551 views. 7.6× (2026-10-04); O Mundo na História «Stalingrado: 4 dias para cercar um exército inteiro» 85.240 views. 326.6× (2026-10-11); Der Kommandant POR «Os 20 Erros Fatais do Exército Alemão em Stalingrado | 1942-1943» 25.625 views. 9.6× (2026-11-11)
- **vikings**: Histórias Milenares «ESSA FOI A BATALHA QUE DEU FIM A ERA DOS VIKINGS!» 281.396 views. 6.8× (2026-09-06); Ampulheta «VIKINGS: a história completa» 75.344 views. 33.9× (2026-11-09)
- **getúlio vargas**: Toda Matéria «ERA VARGAS: o resumo definitivo que cai no ENEM (1930-1945)» 113.605 views. 27.6× (2026-09-03); Batalhas Reveladas «Getúlio Vargas Era de Esquerda ou Direita?» 50.203 views. 21.0× (2026-10-11); Linha do Tempo «GETÚLIO VARGAS: o ditador que o Brasil amou» 43.871 views. 33.3× (2026-11-25)
- **cleópatra**: Conquistas da Cleópatra  «Obcecado! Não abuse do Arquétipo da Cleópatra [extremamente poderoso]» 9.893 views. 7.8× (2026-09-16); código do observador «HELIO COUTO O Arquétipo de Cleópatra: Estratégia e Poder.» 6.457 views. 9.0× (2026-11-22)
- **hiroshima**: Fatos Desconhecidos «Onde está o Enola Gay que bombardeou Hiroshima?» 531.246 views. 4.3× (2026-11-03); Ampulheta «HIROSHIMA E NAGASAKI: a história completa» 78.466 views. 35.3× (2026-11-16)
- **união soviética**: Entre Eras «A Ascensão e Queda da UNIÃO SOVIÉTICA em 35 Minutos» 133.194 views. 43.4× (2026-11-22); Atlas das Ruínas «UNIÃO SOVIÉTICA: da Revolução ao Último Dia» 42.408 views. 65.2× (2026-11-09); Der Kommandant POR «A História COMPLETA da União Soviética (1922–1991) | TOTALMENTE em Cor» 21.769 views. 8.2× (2026-10-24)
- **guerra fria**: Epopeia «GUERRA FRIA: a história completa» 30.573 views. 3.0× (2026-11-13); Lamparina «GUERRA FRIA: da bomba atômica à queda do Muro» 17.234 views. 61.8× (2026-11-17)
- **tragédia de caraguatatuba**: Histórias da Tragédia «Como a serra desceu sobre Caraguatatuba em 1967» 993.324 views. 26.3× (2026-11-03); Camadas do Tempo «A TRAGÉDIA DE CARAGUATATUBA: A serra engoliu a cidade e o Brasil não s» 37.104 views. 3.4× (2026-10-17); Avisos Ignorados «A TRAGÉDIA DE CARAGUATATUBA (1967): A serra desceu e soterrou bairros » 33.106 views. 29.3× (2026-11-17)
- **dom pedro ii**: Fóssil Medieval «1889: Assim era a vida de Dom Pedro II após ser exilado do Brasil» 114.371 views. 7.5× (2026-11-03); Paulo Rezzutti «Dom Pedro II e o 15 de novembro» 68.700 views. 7.5× (2026-11-11)
- **império romano**: Um Mundo Paralelo «E Se o Império Romano Nunca Tivesse Caído? Assim Seria o Mundo Hoje» 161.238 views. 153.9× (2026-10-17); Epopeia «IMPÉRIO ROMANO: a história completa de como Roma conquistou o mundo e » 62.606 views. 6.1× (2026-11-05)
- **egito antigo**: Atlas das Eras «3.000 Anos em 25 Minutos: Toda a História do Egito Antigo» 205.116 views. 370.2× (2026-11-05); Egito Oculto «A Noite no Egito Antigo Era ASSUSTADORA (Sem Brincadeira)» 91.739 views. 5.3× (2026-11-22)
- **guerra de canudos**: Brasil de Outrora «Canudos Não Acabou em 1897: A Cidade Renasceu E Sumiu Debaixo d`Água» 160.855 views. 8.8× (2026-10-17); História do Mundo Animado «Guerra de Canudos: Documentário COMPLETO» 2.667 views. 7.6× (2026-11-25); Luneta «Guerra de Canudos: O Massacre que o Brasil Tentou Esquecer (Documentár» 1.917 views. 3.7× (2026-11-15)
- **peste negra**: Canal Top10 «A evolução das pandemias: Da Peste Negra à Doença do Carrapato» 186.646 views. 5.4× (2026-10-10); ElHistorian «PESTE NEGRA: a história completa. contada por quem estava lá» 17.897 views. 3.4× (2026-11-08); O Passado Completo «O Que Foi a Peste Negra: Origem. Causas e Consequências da Doença Mais» 1.988 views. 3.3× (2026-09-29)
- **stalin**: Der PanzerGrenadier PT «O SEGREDO de STALIN: Como 18 Divisões Salvaram Moscou?» 42.077 views. 5.2× (2026-11-03); História em Cena «Como Stalin Eliminou Seus Próprios Aliados e Concentrou o Poder na Uni» 9.756 views. 18.0× (2026-11-23); Atlas das Ruínas «STALIN: da Ascensão ao Último Dia» 8.352 views. 12.8× (2026-11-19)
- **império otomano**: Tomás – O Peso da Vitória «O cerco BRUTAL que parou o Império Otomano — Malta resistiu quando nin» 23.032 views. 8.8× (2026-11-01); Atlas do Impossível «Império Otomano: 600 anos de ascensão e queda» 241 views. 6.5× (2026-09-26)
- **guerra do paraguai**: Naquele Tempo «A BRUTAL Guerra do PARAGUAI - História Completa» 42.266 views. 90.6× (2026-11-05); Carimbo «GUERRA DO PARAGUAI: Como o Brasil venceu e perdeu ao mesmo tempo» 13.032 views. 71.8× (2026-11-19)
- **pompeia**: Antes do Desastre «POMPEIA. 79: A Maioria da Cidade Saiu a Tempo. Por Que Ninguém Conta I» 48.437 views. 9.9× (2026-10-07); Dia Zero «A TRAGÉDIA DE POMPEIA: Como uma ERUPÇÃO soterrou uma cidade romana | D» 1.187 views. 4.2× (2026-10-04); Do Zero à História «A História INTEIRA de Pompeia em 8 Minutos» 347 views. 3.2× (2026-10-10)
