# Revisão independente: roteiro v7 (Opção A — do zero)
Data: 2026-11-29 · Revisor: agente reviewer (contexto limpo) · Arquivo: `script.md` v7 (42 cenas: 38 narradas + 4 cartões de 2 s; 1.503 palavras; ~10,8 min estimados a 155 wpm)
Nota: 99/100 (v7 · rubrica script-long atualizada)

## VEREDITO: APROVADO (v7, após 7 ajustes cirúrgicos aplicados em `script.md`)
- **Nota da rubrica `script-long` atualizada:** **99/100** (`69,5 / 70 × 100`; mínimo 80; vs. 98/100 da v6 e 94/100 da v5). Nenhum critério ⛔ abaixo de 5; único critério em 4 é o #10 por dependência legítima (`PENDENTE: nomear o próximo vídeo do canal`).
- **Fact-check linha a linha (C01–C42 contra `sources.md` F1–F48 + Divergências):** 38 cenas narradas conferidas — **31 OK direto** e **7 ajustes cirúrgicos aplicados diretamente em `script.md`** (C02, C14, C15, C18, C21, C24, C27–C28) por precisão factual, consistência temporal/material e corte de qualificadores sem fonte.
- **Contrato de embalagem (`packaging.md`):** OK. Título no passado (`"O estacionamento que escondeu um cemitério em Salvador"`), verbo `"estacionam"` ausente na narração e no título, estimativa de 100 mil atribuída (`"Pesquisadores estimam que podem ser até cem mil pessoas"` em C03; Olivieri `"entre oitenta e cem mil"` em C37), promessa da Opção A (`"EMBAIXO DO ASFALTO"`) confirmada na 2ª frase em ≤ 8,5 s (C01) e 100% fechada no payoff (C30–C31, C41).

## 1. Gates determinísticos (pós-ajustes em `script.md`)
| Gate | Resultado | Detalhe |
|---|---|---|
| `script_check.py` | **PASS** (0 erros, 1 aviso) | 1.503 palavras narradas · 155 wpm · 67 s de pausas sem voz · ~10,8 min estimados · média 10,0 palavras/frase · 0 frases > 30 palavras · 1,2 números/min (mediana ref. 1,9) · 0,28 ano/min (3 anos, 1× cada: 1835, 1836, 1844; 2009 apenas visual; aviso: 0,28/0,3 acima da mediana 0,27, abaixo do teto 0,30 e máx. ref. 1,35). |
| `slop_check.py` | **PASS** (0 marcas; limite 2) | Zero marcas de "AI slop" em todo o roteiro. |
| `repeticao_check.py` | **PASS** (0 erros, 1 aviso) | 0,0% de sequências iguais frente a `2026-11-19-guerra-do-vietna` e `2026-11-23-titanic`. Aviso estrutural antigo: `metadata.json` sem chave `estilo`. |
| Fala contínua / micro-ritmo | **PASS** | Maior bloco corrido estimado antes da voz: C17–C18 (86 palavras ≈ 33,3 s a 155 wpm; teto F9 = 45 s). 100% das 38 cenas narradas com decupagem frase→micro-ação; 18 micro-ações nos primeiros 49 s; 4 cartões de 2 s sem narração; pausas em 1,5–2 s (3 s na Cemiterada C13; 4 s no 5º dia C30 e tela final C42). |

## 2. Fact-check linha a linha (C01–C42)
| Cena(s) | Escopo / Trecho verificado | Status | Ação tomada e base em `sources.md` |
|---|---|---|---|
| C01 | `"embaixo de um estacionamento no meio de uma capital"` | **OK** | F13 (estacionamento Complexo Pupileira, Salvador), F16. Confirma thumb/título em ≤ 8,5 s. |
| **C02** | `"três metros abaixo do asfalto"` | **AJUSTADO** | Divergências (`sources.md` L60) exige forma segura `"cerca de três metros"` (2,8 m F34 / 2,90 m F18 / ~3 m F17). Corrigido para `"cerca de três metros abaixo do asfalto"` (narração e visual, evitando repetir `"quase"` na mesma frase). |
| C03–C05 | `"mais de um século"`, `"Pesquisadores estimam que podem ser até cem mil pessoas"`, `"planta desenhada à mão no século dezoito"`, `"cruz minúscula"`, loop central | **OK** | F1 (~150 anos), F3, F4, F8, F10, F11, F23, F47. Estimativa atribuída e coerente com C37. |
| C06–C09 | Cartão `"O apagamento"` (2 s); Largo da Pólvora a ~300 m, pólvora defensiva, execuções; ~150 anos, africanos escravizados/indígenas/presos/pobres, Câmara (não batizados) → Santa Casa, sem ritual, covas rasas e coletivas; Reis (doenças), corpos expostos, citação literal de Jeane Dias | **OK** | F1, F4, F5 (citação literal), F6, F7, F32, F36, F37, F46, F47. Sem a inferência causal antiga do nome. |
| C10–C12 | Malês (jan/1835, ~600 revoltosos, iorubá `imalé`, amuletos árabes, ~3 h, 16 condenados, 4 executados); 14/05 no Campo da Pólvora, forca sem carrasco → fuzilamento dos 4 nomes, cemitério de indigentes próximo; Reis 645/639 enterros em 1835–1836; hipótese Malês e Búzios | **OK** | F9, F29, F35, F36, F37, F38, F39, F40, F48. |
| C13 | Cemiterada (out/1836, lei proibia enterro em igrejas, empresa privada Campo Santo, irmandades `"ganhavam com eles"`, ~4 mil com machados, muros e parte da capela em < 1 h) | **OK** | F41, F42; Divergências (sem dia 25/28). |
| **C14** | `"Uma obra vizinha já jogava entulho no terreno abandonado."` | **AJUSTADO** | F34 registra entulho de obra vizinha *antes* do fechamento (`"uma obra próxima ao local que passou a jogar entulho sobre o terreno"`). Trocado `"no terreno abandonado"` por `"sobre o terreno"`. Demais dados (1844, quase 3 m, Pupileira internato de crianças órfãs) OK (F1, F2, F13, F18, F41–F43, F47). |
| **C15** (Rehook 1) | `"E mais de dois séculos atrás, uma única marca minúscula tinha sobrevivido num canto de mapa."` | **AJUSTADO** | Erro temporal/lógico: `"mais de dois séculos atrás"` refere-se ao desenho do mapa (séc. XVIII), não ao momento em que sobreviveu. Corrigido para `"E uma marca minúscula, desenhada mais de dois séculos atrás, tinha sobrevivido num canto de mapa."` (F3, F10, F11, F19; visual alinhado). |
| C16–C17 | Cartão `"A caçada"` (2 s); Silvana Olivieri, doutoranda da UFBA | **OK** | F10, F13. |
| **C18** | `"Ele descrevia o antigo cemitério com precisão histórica."` | **AJUSTADO** | F23 cita apenas o livro de 1862 de Antônio Joaquim Damázio, contador da Santa Casa; `"com precisão histórica"` não consta na fonte. Enxugado para `"Ele descrevia o antigo cemitério."` |
| C19–C20 | Plantas/mapas do séc. XVIII; cruz + letra `Y` | **OK** | F10, F11, F23. |
| **C21** | `"Cruzou três mapas históricos, alinhando ruas antigas em transparência."` | **AJUSTADO** | F12 (`"cruzamento de três mapas históricos"`) e F23 não especificam método `"em transparência"` na narração. Ajustado para `"Cruzou três mapas históricos, comparando os traçados antigos."` (mantendo a transparência apenas como recurso visual 3D). |
| C22–C23 | Sobreposição com satélite → estacionamento da Pupileira; Santa Casa autorizou pesquisa; Iphan liberou escavação | **OK** | F2, F13, F23, F33. |
| **C24** (Rehook 2) | `"abrindo o concreto debaixo de chuva forte"` | **AJUSTADO** | Inconsistência interna com o resto do roteiro e com o próprio visual de C24 (`"asfalto encharcado"`). Trocado `"concreto"` por `"asfalto"` (narração e visual). |
| C25–C26 | Cartão `"Quinto dia"` (2 s); 14 de maio, ato inter-religioso, 190 anos exatos (1835→2025) do fuzilamento dos 4 condenados | **OK** | F14, F15, F38, F39, F40. |
| **C27–C28** | C27: `"sobre uma lona azul esticada"` · C28: `"quase três metros de cidade inteira soterrando o passado"` | **AJUSTADO** | Cor `"azul"` da lona não consta em `sources.md` → `"sobre uma lona esticada"` na narração (mantendo `"lona azul"` na direção 3D); removido `"inteira"` (exagero já barrado na v6) → `"quase três metros de cidade soterrando o passado"`. Demais fatos (Jeane Dias, ~1 semana de chuva, 3 vagas, 1,5 m vs ~2,90 m) OK (F14, F16, F17, F18, F32, F34). |
| C29–C32 | Solo natural escuro; 5º dia, ossos e 1º dente a quase 3 m, ≥ 3 corpos, 17 dentes, nenhum esqueleto completo, ≤ 35 anos; confirmação da cruz; **Rehook 3** (`"ossos não trazem nome... estariam nos livros"`) | **OK** | F4, F11, F17, F18, F34, F44, F46, F47. |
| C33–C38 | Cartão `"Os livros"` (2 s); 11 volumes Livros do Banguê (Centro de Memória da Santa Casa); esquife simples, transporte e cobrança; dados do registro + marcas no corpo; ~80 mil em pouco mais de um século (1742–1856) + Olivieri 80–100 mil (sem registro e caridade) + Pretos Novos 20–30 mil; diploma Memória do Mundo (UNESCO, 2009 visual); posição da Santa Casa vs Olivieri (`"foi apagando"`) | **OK** | F19, F20, F28, F36, F44, F45, F47. Divergências respeitadas. |
| C39–C42 | Alerta de pressão dos carros quebrando ossos; acordo Iphan + Santa Casa fecha estacionamento em outubro, sítio arqueológico, placa; ano seguinte audiência pública pede fim das festas, casamentos e estacionamento para memorial; Enquadramento (`"quase dois séculos"`, 1844→2025 = 181 anos) + CTA único (`~9 s` com `[respiro 4]`) | **OK** | F3, F11, F21, F22, F24, F25, F26. Sem tempo presente sobre estacionamento; sem `"fim definitivo"`. |

## 3. Rubrica `script-long` atualizada (pesos = 14 · `/ 70 × 100`)
| # | Critério | Peso | Nota v7 | Pontos | Justificativa concreta |
|---|---|---|---|---|---|
| 1 ⛔ | Gancho confirma promessa em ≤ 10 s | 2 | **5** | 10,0 | C01 (`00:00`, ~8,5 s) confirma `"embaixo de um estacionamento no meio de uma capital"` na 2ª frase em alinhamento direto à Opção A (`"EMBAIXO DO ASFALTO"`); zero vinheta longa; título no passado (`packaging.md`). |
| 2 ⛔ | Loop aberto em ≤ 30 s até o payoff | 1 | **5** | 5,0 | C02–C03 (`00:08–00:30`) abrem o mistério subterrâneo (`"cerca de três metros abaixo do asfalto"` + cemitério que `"desapareceu do mapa"`); C04–C05 amarram a busca pela cruz até C30–C31 e C41. |
| 3 | Contexto enxuto (≤ 60 s) | 1 | **5** | 5,0 | Abertura fecha em 49 s e entra direto no Ato 1; Cemiterada comprimida de 7 cenas (v6) para 1 cena tensa (C13, ~27 s); vídeo enxuto (~10,8 min) sem desvios burocráticos. |
| 4 ⛔ | Ritmo, micro-ações frase-a-frase e pausas 1,5–2,5 s | 2 | **5** | 10,0 | 42 cenas (38 narradas + 4 cartões de 2 s sem narração); 100% decupadas frase→micro-ação (18 no 1º min); maior fala contínua estimada ~33,3 s (C17–C18, teto F9 = 45 s); respiros em 1,5–2 s (3 s C13, 4 s C30/C42). |
| 5 | Rehooks obrigatórios entre todos os atos | 1 | **5** | 5,0 | Todas as 4 transições antes de cartão (C05→Ato 1, C15→Ato 2, C24→Ato 3, C32→Ato 4) fecham abrindo tensão/pergunta concreta; zero ponto final seco. |
| 6 ⛔ | Payoff entrega 100% da promessa | 2 | **5** | 10,0 | Responde integralmente como o cemitério sumiu (Ato 1), quem está lá (Atos 1 e 4) e como a cruz levou até os ossos no 5º dia e ao reconhecimento do chão (Atos 2–4, C30–C31, C41). |
| 7 | Densidade: zero enchimento e zero `[COMUM]` burocrático | 1 | **5** | 5,0 | Todos os blocos `[ÚNICO]`; 0 marcas no `slop_check`; 0,0% de sobreposição no canal; zero enchimento institucional. |
| 8 | Linguagem falada, frases curtas | 1 | **5** | 5,0 | Média 10,0 palavras/frase, 0 frases > 30 palavras; voz ativa, natural para leitura em voz alta. |
| 9 | Especificidade (números com fonte, histórias) | 1 | **5** | 5,0 | 1,2 número/min, 3 anos falados 1× cada (1835, 1836, 1844); detalhes físicos concretos (300 m, 600 revoltosos, 4 nomes, 645/639, 4 mil machados, 3 vagas, 1,5 m vs ~3 m, 17 dentes, ≤ 35 anos, 11 volumes, Pretos Novos 20–30 mil). |
| 10 | Enquadramento + CTA único (≤ 10–12 s) | 0,5 | **4** | 2,0 | C41 eleva o significado sem sermão; C42 tem CTA único em ~9 s (`[respiro 4]`). Fica em 4 apenas pelo `PENDENTE: nomear o próximo vídeo` (ainda inexistente no canal). |
| 11 | Originalidade vs outliers | 1 | **5** | 5,0 | Arco investigativo próprio (Raio-X do estacionamento + cruz/Y + Malês + Cemiterada + 5º dia + Livros do Banguê); 0% sobreposição no canal e sem equivalente documental em PT. |
| 12 | Learnings obrigatórios aplicados | 0,5 | **5** | 2,5 | Cold open sem vinheta longa, 4 cartões de 2 s sem narração, pausas 1,5–2 s, decupagem frase→micro-ação, rehooks em todos os atos, `slop_check` 0 marcas, título e narração no passado. |

**Cálculo v7:** 10 + 5 + 5 + 10 + 5 + 10 + 5 + 5 + 5 + 2 + 5 + 2,5 = **69,5 / 70 × 100 = 99/100** (vs. 98/100 da v6 e 94/100 da v5).

## 4. Política e licenças
- Pessoas reais (Silvana Olivieri, Jeane Dias, João José Reis, Antônio Joaquim Damázio, os quatro executados dos malês): falas, cargos e números 100% alinhados a `sources.md`, sem distorção nem julgamento sem fonte.
- Imagens de arquivo (cabeçalho de `script.md` + `sources.md`): C08 (`cena-10-rugendas-enterro-de-um-negro.jpg`, Domínio público), C12 e C34 (`cena-22-56-livro-bangue-p71v-72.jpg`, **CC BY-SA 4.0 — crédito obrigatório na descrição**), C36 (`cena-58-livro-bangue-1764-1772.jpg`, Domínio público).
- Conteúdo 3D estilizado (Low-Poly, não realista): não exige selo *altered or synthetic content*.

---
# Revisão independente: roteiro v6 (o estacionamento que escondia um cemitério)
Data: 2026-11-28 · Revisor: agente reviewer (contexto limpo) · Arquivo: `script.md` v6 (68 cenas, ~14,8 min a 118 wpm; maior fala contínua 38,1 s)
Nota: 98/100 (v6 · rubrica script-long atualizada)

## VEREDITO: APROVADO (v6, após 7 ajustes cirúrgicos aplicados em `script.md`)
- **Nota da rubrica `script-long` atualizada:** **98/100** (`68,5 / 70 × 100`; mínimo 80; vs. 94/100 da v5 na rubrica anterior). Nenhum critério ⛔ abaixo de 5; nenhum critério abaixo de 4.
- **Fact-check dos 6 rehooks e trechos alterados na v6:** 14 blocos verificados contra `sources.md` — **8 OK direto** e **6 corrigidos diretamente em `script.md`** (C13, C22, C31, C37, C61, C66) + **1 ajuste de duração de CTA** (C68 `[respiro 8]` → `[respiro 4]` para fechar em `≤ 10–12 s`), seguindo a regra #24 de autonomia operacional.
- **Contrato de embalagem (`packaging.md`):** OK. Título escolhido `"O estacionamento que escondia um cemitério em Salvador"` no passado (`"estacionam"` ausente na narração e no título); promessa confirmada em ≤ 6 s (C01); payoff fecha 100% das 3 perguntas do gancho.
- **Pendência legítima (não bloqueia):** nomear o próximo vídeo do canal na C68 (`PENDENTE`, depende de um segundo vídeo ainda inexistente).

## 1. Gates determinísticos (pós-ajustes em `script.md`)
| Gate | Resultado | Detalhe |
|---|---|---|
| `script_check.py` | **PASS** (0 erros, 2 avisos) | 1.596 palavras · 118 wpm · 75 s de pausas · ~14,8 min · média 9,1 palavras/frase · 0 frases > 30 palavras · 1,0 número/min · 0,27 ano/min (4 anos, 1× cada: 1835, 1836, 1844, 2009). Avisos: (1) falso positivo de "lista de três" em C17 (enumeração literal da FAPESP F48); (2) 0,2707 ano/min roçando a mediana 0,27 (teto 0,30 / máx. ref. 1,35). |
| `slop_check.py` | **PASS** (1 marca; limite 2) | Única marca: `"mais de quinhentos depoimentos, interrogatórios e relatórios."` (C17) — citação factual literal de F48 (FAPESP), falso positivo verificado. |
| `repeticao_check.py` | **PASS** (0 erros, 1 aviso) | 0,0% de sequências iguais frente a `2026-11-19-guerra-do-vietna` e `2026-11-23-titanic`. Aviso estrutural antigo: `metadata.json` sem chave `estilo`. |
| Fala contínua / micro-ritmo | **PASS** | Maior trecho corrido entre respiros/cartões: C58–C60 (75 palavras ≈ 38,1 s a 118 wpm; teto 45 s). Todas as 60 cenas narradas com decupagem frase→micro-ação; 18 micro-ações nos primeiros 49 s; 8 cartões de 2 s sem narração; pausas em 2 s (3 s na Cemiterada C28; 4 s no clímax C51 e tela final C68). |

## 2. Fact-check rigoroso dos 6 rehooks e trechos novos/alterados na v6
| Bloco / Cena | Trecho original na v6 | Status | Ação tomada e base em `sources.md` |
|---|---|---|---|
| Ajuste C09 | `"Mas também indígenas e presos. E gente pobre."` | **OK** | F4 (Agência Gov / Palmares): africanos escravizados, indígenas, presos, pobres. |
| **Rehook 1** (C13) | `"E entre esses corpos sem nome, podem estar homens que fizeram a capital tremer numa única madrugada."` | **AJUSTADO** | Em 1835 Salvador era capital da província (não do Brasil desde 1763); F9/F29/F35/F37 usam `"integrantes"`/`"participantes"`/`"revoltosos"` (não só `"homens"`); `"fizeram tremer"` é hipérbole sem fonte e `"sem nome"` atrita com os nomes nos livros (C19/C57). Corrigido para: `"E entre esses corpos sem lápide, podem estar participantes de um levante que enfrentou Salvador numa única madrugada."` (visual alinhado; F35 adicionado). |
| Ajuste C21 | `"João José Reis também contou os enterros no Campo da Pólvora naqueles dois anos: o da revolta e o seguinte."` | **OK** | F36 (Alma Preta / Reis): 645 enterros em 1835–1836, 639 escravizados. |
| **Rehook 2** (C22) | `"Menos de dois anos depois, outra multidão tomaria as ruas de Salvador. Desta vez, armada de machados. E o motivo eram os mortos."` | **AJUSTADO** | A frase anterior termina em `"a dos Búzios"` (1798), criando ambiguidade sintática para `"Menos de dois anos depois"` (jan/1835 → out/1836 = 1 ano e 9 meses). Corrigido para `"Menos de dois anos depois dos malês, outra multidão..."` (F41, F42). |
| Ajuste C28 | `"Os muros e parte da capela vieram abaixo em menos de uma hora."` | **OK** | F41 (A Tarde): `"Muros e parte da capela foram abaixo em menos de uma hora."` |
| **Rehook 3** (C31) | `"Mas fechar o portão foi só o começo. A cidade inteira ainda iria cobrir, camada por camada, tudo o que ficou ali embaixo."` | **AJUSTADO** | Nenhuma fonte (F1, F2, F41, F42) menciona portão no Campo da Pólvora (descrito como terreno aberto em C07/C11), e `"A cidade inteira"` exagera F3/F18/F34. Corrigido para `"Mas fechar o cemitério foi só o começo. A cidade ainda iria cobrir, camada por camada, tudo o que ficou ali embaixo."` (visual e sfx de C31 alinhados sem portão de ferro). |
| **Rehook 4** (C37) | `"Mas, mais de dois séculos antes, alguém tinha deixado uma pista minúscula num canto de papel."` | **AJUSTADO** | `"antes"` podia remeter ao século XIX (sugerindo século XVII), enquanto os mapas de F10 são do século XVIII (`>200 anos atrás`). Corrigido para `"Mas, mais de dois séculos atrás, alguém tinha deixado uma pista minúscula num canto de papel."` (F10, F11). |
| **Rehook 5** (C45) | `"Ter a autorização no papel era uma coisa. Provar que a cruz estava certa, embaixo de chuva e asfalto, era outra."` | **OK** | F33 (autorização Santa Casa), F2 (Iphan), F11 (cruz), F16 (quase 1 semana de chuva), F13/F18 (estacionamento/aterro). |
| Ajuste C51 | `"Pelos vestígios, eram pessoas jovens. Tinham no máximo trinta e cinco anos."` | **OK** | F46 (`"17 a 35 anos"`), F47 (17 dentes), F34 (pelo menos 3 corpos). |
| Ajuste C58 | `"Em pouco mais de um século, estima-se que cerca de oitenta mil pessoas tenham sido enterradas e registradas assim... Ela estima entre oitenta e cem mil pessoas."` | **OK** | F44 (1742–1856, ~80 mil) e F47 (Olivieri 80–100 mil, não registrados e caridade). |
| **Rehook 6** (C61) | `"Mas enquanto se discutia se houve apagamento, o trânsito no estacionamento continuava esmagando o que restava lá embaixo."` | **AJUSTADO** | Cronologia OK (debate F45 em jun/2025; interdição F24 em 29/10/2025). Trocado `"esmagando"` por `"pressionando"` para espelhar literalmente F25 (`"causa pressão nas camadas de aterro, fragmentando e acelerando a destruição dos restos ósseos"`) sem antecipar o efeito de C63 (visual alinhado). |
| Parte 8 comprimida (C63–C65) | C63 (pressão dos carros), C64 (acordo Iphan + Santa Casa, sítio, placa), C65 (Pretos Novos 20–30 mil) | **OK** | F25, F24, F22, F26, F47. Removida a frase burocrática da comissão e a pausa redundante após C65. |
| Parte 8 comprimida (C66) | `"No ano seguinte, uma audiência pública pediu o fim definitivo das festas, dos casamentos e do estacionamento ali, para transformar o terreno num memorial."` | **AJUSTADO** | F21 (A Tarde 13/08/2026) cita `"interrupção"` das atividades (não `"fim definitivo"`). Removido `"definitivo"` → `"pediu o fim das festas, dos casamentos e do estacionamento ali..."`. Mantém ambas as datas em sequência sem afirmar no presente que carros estacionam hoje (Divergências, `sources.md`). |
| Enquadramento (C67) + CTA (C68) | C67 (`"quase dois séculos... um cemitério."`); C68 (`"A próxima história já está aqui do lado. É só clicar para continuar."` + `[respiro 8]`) | **AJUSTADO (C68)** | C67 **OK** (F3, F11, F22; 1844→2025 = 181 anos). Em C68, fala (~5,4–7,1 s) + `[respiro 8]` somava 13,4–15,1 s (acima do teto `≤ 10–12 s` da rubrica #10). Reduzido para `[respiro 4]` → **9,4–11,1 s totais**. |

## 3. Rubrica `script-long` atualizada (pesos = 14 · `/ 70 × 100`)
| # | Critério | Peso | Nota v6 | Pontos | Justificativa concreta |
|---|---|---|---|---|---|
| 1 ⛔ | Gancho confirma promessa em ≤ 10 s | 2 | **5** | 10,0 | C01 (`00:00`, ~5 s) confirma `"Salvador + estacionamento + cemitério"` na 1ª/2ª frase; vinheta longa eliminada; título no passado (`packaging.md`). |
| 2 ⛔ | Loop aberto em ≤ 30 s até o payoff | 1 | **5** | 5,0 | C02 (`00:06–00:20`) abre o loop concreto (`"E se o cemitério não estiver aqui?"`) antes dos 20 s; C03 soma a escala incerta; C05 formaliza as 3 perguntas. |
| 3 | Contexto enxuto (≤ 60 s) | 1 | **4** | 4,0 | Abertura fecha em 49 s e entra direto em C06/C07. Fica em 4 (como na v5) pelo desvio da Cemiterada (C24–C30, ~1m20s), embora necessário para explicar 1844. |
| 4 ⛔ | Ritmo, micro-ações frase-a-frase e pausas 1,5–2,5 s | 2 | **5** | 10,0 | 68 cenas; maior bloco corrido 38,1 s (C58–C60); 100% das cenas narradas com micro-ações numeradas (18 no 1º min); pausas em 2 s (3 s C28, 4 s C51/C68); 8 cartões curtos de 2 s sem narração. |
| 5 | Rehooks obrigatórios entre todos os atos | 1 | **5** | 5,0 | Todos os 8 fechos de bloco antes de cartão (C05, C13, C22, C31, C37, C45, C53, C61) abrem tensão/pergunta para o próximo capítulo; zero ponto final seco. |
| 6 ⛔ | Payoff entrega 100% da promessa | 2 | **5** | 10,0 | Responde de forma fechada como o cemitério sumiu (Partes 3–4), quem está lá (Partes 1–2 e 7) e confirma a cruz no mapa (Partes 5–6, C51–C52, C67). |
| 7 | Densidade: zero enchimento e zero `[COMUM]` burocrático | 1 | **5** | 5,0 | Blocos rotulados `[ÚNICO]` e Parte 8 `[COMUM→COMPRIMIDO]` enxugada (sem frase da comissão nem pausa redundante); 0,0% de repetição no canal. |
| 8 | Linguagem falada, frases curtas | 1 | **5** | 5,0 | Média de 9,1 palavras/frase, 0 frases > 30 palavras; voz ativa e dicção natural. |
| 9 | Especificidade (números com fonte, histórias) | 1 | **5** | 5,0 | 1,0 número/min, 4 anos (1× cada); dados físicos concretos (3 vagas, 300 m, 645/639 enterros, 4 nomes, 1,5 m vs ~3 m, 17 dentes, 11 tomos, Pretos Novos 20–30 mil). |
| 10 | Enquadramento + CTA único (≤ 10–12 s) | 0,5 | **4** | 2,0 | C67 eleva o sentido histórico sem sermão; C68 tem CTA único em ~9,4–11,1 s. Fica em 4 apenas por `PENDENTE: nomear o próximo vídeo` (ainda inexistente no canal). |
| 11 | Originalidade vs outliers | 1 | **5** | 5,0 | Fio investigativo próprio (mapa cruz+Y, malês, Cemiterada, Livros do Banguê); 0% de sobreposição no canal e no recorte. |
| 12 | Learnings obrigatórios aplicados | 0,5 | **5** | 2,5 | Cartões sem "Parte N"/narração (2 s), respiros calibrados, micro-ações frase-a-frase, rehooks em todas as transições, `slop_check` limpo. |

**Cálculo v6:** 10 + 5 + 4 + 10 + 5 + 10 + 5 + 5 + 5 + 2 + 5 + 2,5 = **68,5 / 70 × 100 = 98/100** (vs. 94/100 da v5).

## 4. Política e licenças
- Pessoas reais (Silvana Olivieri, Jeane Dias, Rosana Souza, João José Reis, os quatro executados): todas as falas e números conferem com `sources.md`, sem distorção.
- Imagens de arquivo citadas no cabeçalho de `script.md` (C09 Rugendas; C21, C55 e C57 Livros do Banguê): numeração atualizada para v6 e licenças conferidas em `sources.md` (lembrar crédito obrigatório CC BY-SA 4.0 na descrição para C21/C55).
- Conteúdo 3D estilizado (não realista): não exige selo *altered or synthetic content*.

---
# Revisão independente: roteiro v4 → v5 (o estacionamento que escondia um cemitério)
Data: 2026-11-25 · Revisor: agente reviewer (contexto limpo) · Arquivo: `script.md` v5 (70 cenas, ~16,0 min; maior fala seguida 42 s)

## VEREDITO: APROVADO (ciclo 2, v5)
- **Nota da rubrica: 94/100** (mínimo 80). Nenhum critério ⛔ abaixo de 3.
- **Fact-check das cenas alteradas: 100% OK** (tabela abaixo). As 13 correções do ciclo 1 foram aplicadas.
- **Dois ajustes de texto antes da voz** (não são fato e não pedem nova revisão):
  1. C27: "cuidavam dos enterros, ganhavam com os enterros" repete a palavra. Trocar o final por "ganhavam com eles".
  2. C56: "fazia esse transporte, cobrava pelo enterro." falta o "e": "fazia esse transporte e cobrava pelo enterro."
- Recomendado: C61, "a Santa Casa apagou" → "foi apagando" (CartaCapital usa o gerúndio, "apagando a existência"; a frase está atribuída a Olivieri, por isso não bloqueia).
- Pendência que depende de algo que ainda não existe: nomear o próximo vídeo na C69 (marcador `PENDENTE` na linha 303 do script).

## Ciclo 2: reconferência das cenas alteradas (v5)
| Cena v5 | Texto | Status | Fonte |
|---|---|---|---|
| 09 | sem "Por isso, Campo da Pólvora" | OK | A Tarde 31/08/2026 (F46): pólvora "por estratégia defensiva"; execuções públicas |
| 27–28 | "ganhavam com os enterros"; visual "livro de contas" | OK (texto: ver ajuste 1) | A Tarde 07/11/2026 (F41): irmandades "lucravam significativamente com esses rituais" |
| 30 | "reconstruiu o cemitério… só começaram em 1844" | OK | F41: reconstrução 1840–1844; "só passou a receber sepultamentos… em 1844" |
| 36 | "internato de crianças órfãs" | OK | Alma Preta (F47): "internato que recebia crianças órfãs" |
| 47 | "os quatro condenados tinham sido fuzilados" | OK | F46: quatro nomes, fuzilados em maio de 1835 |
| 51 | "Dezessete dentes, ao todo. Nenhum esqueleto completo… de até trinta e cinco anos." | OK | F47: 17 dentes. A Tarde 31/08/2026, reaberta hoje: "não encontraram esqueletos completos, mas sim fragmentos como arcadas dentárias"; idade "de 17 a 35 anos". "De até 35" omite o piso sem distorcer. O duplo "dezessete" sumiu |
| 56 | sem "anotava tudo" | OK (texto: ver ajuste 2) | Wikipedia pt (F44) |
| 58 | "Silvana Olivieri lembra que muitos enterros nem chegavam ao livro, e outros eram feitos por caridade. Por isso, ela estima entre oitenta e cem mil" | OK | F47: "muitos enterros não foram registrados e outros eram feitos por caridade"; "estimativa inicial de 80 a 100 mil" |
| 59 | "receberam o diploma Memória do Mundo, do programa da UNESCO" | OK | F44: "Diploma de Memória do Mundo" (2009) |
| — | cena "papéis × chão" cortada | OK | A ideia fica em C38 e C54 (duas vezes, aceitável) |
| 65 | só a comparação com os Pretos Novos (20 a 30 mil) | OK | F47. A manchete "América Latina" saiu |
| — | cena da UFRB cortada | OK | Parte 8 sem notícia em aberto |
| 66 (aprox.) | respiro 3 depois do fechamento do estacionamento | OK | — |
| 68–69 | "A próxima história já está aqui do lado. E, se quiser acompanhar as outras, é só se inscrever." | OK | Breve, sem a fórmula "se você gosta…"; a inscrição foi pedido explícito do usuário. O tema "esquecer" agora aparece 2× (C67, C68), não 3× |

`script_check.py` na v5: PASS (0 erros, 8 avisos de "lista de três", falso positivo: números e nomes de instituições).

### Rubrica v5 (mudou só onde as correções atuaram)
| # | Critério | Peso | v4 | v5 | Motivo |
|---|---|---|---|---|---|
| 6 ⛔ | Payoff | 2 | 4 | 5 | Sem manchete nem notícia em aberto depois do clímax; fecha em "um cemitério" (C67) |
| 7 | Densidade | 1 | 3 | 4 | "Papéis × chão" agora 2×; resta o eco "enterros/enterros" da C27 |
| 10 | Fechamento + outro vídeo | 0,5 | 3 | 4 | Inscrição sem fórmula; vídeo ainda não nomeado (depende de vídeo que não existe) |
| 12 | Learnings | 0,5 | 4 | 5 | Antítese da C63 saiu |

**Cálculo v5:** 10 + 4 + 4 + 10 + 4 + 10 + 4 + 5 + 5 + 2 + 5 + 2,5 = 65,5 → 65,5 / 70 × 100 = **94/100**.

---
# Ciclo 1 (v4), mantido como histórico
## Veredito do ciclo 1: REFAZER (88/100)

## Gates rodados
| Gate | Resultado |
|---|---|
| `script_check.py` | PASS. 8 avisos de "lista de três", quase todos falso positivo (enumerações de fato, não ritmo de slop) |
| `slop_check.py` | 8 marcas (limite 2), lidas uma a uma: falso positivo na maioria (antíteses de fato). Exceção real: C63, ver repetição |
| `repeticao_check.py` | PASS. Aviso: `metadata.json` sem a chave `estilo` |
| Números por minuto | 0,9 (teto 2): OK |
| Anos por minuto | 0,24 (teto 0,3): OK |
| Originalidade | v3 já tinha 0% de 6-gramas; os trechos novos são fala própria. Limite: não há transcrição completa salva do recorte |

## Pedido 2: cada ano falado no máximo uma vez
| Ano | Cena | Status |
|---|---|---|
| 1835 | C16 | 1 vez: OK |
| 1836 | C29 | 1 vez: OK |
| 1844 | C31 (C32 usa "No mesmo ano") | 1 vez: OK |
| 2009 | C60 | 1 vez: OK |

## Pedido 3: fala contínua acima de 45 s (118 palavras/min, segmentos entre respiros e cartões)
- Maior trecho: **C65–C67, 87 palavras, 44,2 s**, no limite. Depois: C50–C52 (40,7 s) e C21–C23 (37,6 s). **PASS.**
- Recomendação: se a C67 continuar (ver correções), pôr um `[respiro 3]` depois da C66.

## 1. Fact-check cena a cena (só o que mudou ou exige ajuste; o resto da v3 segue OK)
Fontes reabertas em 2026-11-25: Alma Preta (F36/F47), A Tarde 31/08/2026 (F39/F46), FAPESP (F29/F35/F48), A Tarde 07/11/2026 (F41), A Tarde 01/11/2024 (F42), Wikipedia pt, Livros do Banguê (F44), CartaCapital "passado soterrado" (F6/F34/F45), busca UNESCO/MoW.

| Cena | Frase do roteiro | Status | O que a fonte diz |
|---|---|---|---|
| 09 | "A Coroa portuguesa guardava pólvora nesse largo… **Por isso, Campo da Pólvora.**" | AJUSTAR | A Tarde 31/08/2026: a Coroa guardava pólvora no largo "por estratégia defensiva"; execuções públicas. Nenhuma fonte explica a origem do nome; o "Por isso" é inferência causal. Tirar o "Por isso" (ex.: "Daí vinha o nome do lugar" também é inferência; melhor só "Era o Campo da Pólvora.") |
| 16 | 1835, cerca de 600 revoltosos, ~3 h | OK | FAPESP: 600 revoltosos, cerca de 3 horas, liderança de muçulmanos escravizados e libertos |
| 20–23 | imalé, amuletos com textos árabes, devassa | OK | FAPESP: amuletos com escrita árabe; "mais de 500 depoimentos, interrogatórios e relatórios" |
| 24–25 | 4 executados, ninguém aceitou ser carrasco, fuzilados em maio de 1835 | OK | A Tarde 31/08/2026: os quatro nomes; "fuzilados"; "maio de 1835" |
| 27 | lei já proibia enterro nas igrejas; perto do altar, sinal de classe | OK | A Tarde 01/11/2024: lei de 12/11/1828; proximidade do altar-mor como distintivo |
| 28 | "ganhavam com **as taxas**" + visual "livro de taxas" | AJUSTAR | A Tarde 07/11/2026: as irmandades "lucravam significativamente com esses rituais". Nenhuma fonte fala em taxas. Trocar por "ganhavam com os enterros" e o visual por "livro de contas" |
| 29–30 | outubro de 1836, multidão, machados, muros e capela abaixo em menos de 1 h | OK | A Tarde 07/11/2026 e 01/11/2024 (~4 mil pessoas, 28/10/1836). "Outubro de 1836" é a forma segura |
| 31 | "reconstruiu **tudo**. Os enterros… só **voltaram** em 1844." | AJUSTAR | A Tarde 07/11/2026: domínio à Santa Casa em 1839, reconstrução 1840–1844, "só passou a receber sepultamentos… em 1844". O cemitério nunca chegou a funcionar antes (foi destruído na inauguração): "voltaram" está errado. Trocar por "só começaram em 1844" e tirar o "tudo" ("reconstruiu o cemitério") |
| 32 | Campo Santo para pobres e negros pagos pela Santa Casa; Campo da Pólvora desativado | OK | A Tarde 01/11/2024 e 07/11/2026 |
| 34 | fechou por entulho de obra próxima | OK | CartaCapital: fechou "devido a uma obra próxima… entulho" |
| 37 | "um internato de **meninas** órfãs" | AJUSTAR | Alma Preta: "um internato que recebia crianças órfãs, daí o nome". Trocar por "crianças órfãs" |
| 46 | Câmara cuidou nas primeiras duas décadas do século 18; não batizados | OK | Alma Preta |
| 48 | "o mesmo dia em que… **os malês** tinham sido fuzilados" | AJUSTAR | Foram quatro condenados (A Tarde 31/08/2026; F15: "líderes"). "Os malês" generaliza para o grupo inteiro. Trocar por "os quatro condenados" |
| 50–51 | esperavam 1,5 m; achados a 2,9 m; vários aterramentos | OK | CartaCapital; Alma Preta: primeiro dente a 2,90 m |
| 52 | "Dezessete dentes… entre dezessete e trinta e cinco anos." | AJUSTAR (clareza) | Dados OK (Alma Preta: 17 dentes; A Tarde 31/08/2026: 17 a 35 anos por "estudos desses vestígios"). Mas os dois "dezessete" seguidos fazem o ouvinte achar que é o mesmo número. Separar: "Pelos dentes, eram jovens: a maioria com menos de trinta e cinco anos" ou mover a contagem de dentes para outra frase |
| 55–58 | Livros do Banguê: nome, etnia, viagem, proprietário, custos, marcas no corpo; banguê = esquife simples | OK | Wikipedia pt: "reproduções de marcas de propriedade nos corpos"; controle contábil; 11 tomos |
| 57 | "cobrava pelo enterro e **anotava tudo**" | AJUSTAR | Contradiz a própria C59 ("nem todo enterro entrava no livro") e a fonte (Alma Preta/Olivieri: "muitos enterros não foram registrados"). Trocar por "e registrava cada enterro pago" ou "e anotava em livro" |
| 59 | "E nem todo enterro entrava no livro. Os de caridade, por exemplo. Por isso, o número real **deve passar** dos oitenta mil." | AJUSTAR | Alma Preta: Olivieri estima 80 a 100 mil porque "muitos enterros não foram registrados **e** outros eram feitos por caridade" (duas razões; caridade não é exemplo de não registrado). O roteiro afirma em voz própria. Atribuir: "Para a pesquisadora Silvana Olivieri, o número real pode chegar a cem mil: muitos enterros não foram anotados, e outros eram feitos de graça, por caridade." Também: os 80 mil da Wikipedia vão de 1742 a 1856 e incluem anos depois do fechamento do Campo da Pólvora; "enterradas e registradas assim" (pela Santa Casa) está correto, não dizer "ali" |
| 60 | "a UNESCO reconheceu esses livros como Memória do Mundo" | AJUSTAR (leve) | Wikipedia pt: em 2009 os livros receberam o "Diploma de Memória do Mundo". A busca indica registro nacional do programa (MoWBrasil), não o Registro Internacional; não achei página oficial. Forma segura: "Em 2009, os livros receberam o diploma Memória do Mundo, do programa da UNESCO." |
| 64 | Rosana Souza (Santa Casa): "não cabe falar em apagamento"; Olivieri: "apagando a existência" | OK | CartaCapital, as duas falas |
| 66 | fechado em outubro, acordo Iphan + Santa Casa, sítio arqueológico, placa | OK | (verificado na v3; F24/F26/F22) |
| 67 | "pode ser um dos maiores cemitérios de pessoas escravizadas da América Latina" | AJUSTAR (regra) | Atribuído e com fonte (Alma Preta), mas é a manchete que a skill `roteiro` proíbe logo depois do clímax. Cortar a frase. A comparação com os Pretos Novos (20 a 30 mil, Alma Preta: OK) pode ficar sozinha ou sair |
| 68 | "O material… **deve seguir** para a UFRB, a pedido do Iphan. E Jeane Dias defende um centro de memória" | AJUSTAR (regra) | Alma Preta (dez/2025): "a previsão é que os materiais sejam transferidos": futuro sem desfecho conhecido. É voz de notícia e cadeia de instituições depois do clímax (C66→C67→C68). Cortar a C68 inteira |

**Tabela de Divergências (`sources.md`):** as formas seguras foram respeitadas em 1836 (mês, sem dia), número de mortos (estimativa atribuída) e profundidade (2,9 m). F46, F47 e F48 sustentam o que o roteiro diz, com as exceções marcadas acima (C09, C37, C59).

## 2. Repetição e enchimento (pedido 4)
- **"Papéis guardaram, chão perdeu"** aparece três vezes: C38, C54 e C63 (C63 em antítese pura, a única marca real do `slop_check`). Manter só uma. Sugestão: C63 sem narração, só a tela dividida e o grave.
- **Tema "esquecer"** três vezes no fim: C70 "ficaram esquecidos", C71 "quase ninguém lembra", C72 "histórias que a cidade esqueceu". Some com a reescrita da C72.
- **Trechos novos sem conteúdo:** nenhum puro enchimento; os novos (Campo Santo, Livros do Banguê, malês) trazem fato. O bloco C27–C32 (Cemiterada) é o desvio mais longo (~1 min), mas explica por que o Campo da Pólvora seguiu recebendo enterros: fica.

## 3. Fim (pedido 5)
| Pedido | Cena | Status |
|---|---|---|
| Pergunta para comentários | C71: "E na sua cidade? Tem algum lugar que já foi outra coisa e quase ninguém lembra?" | OK. Concreta, ligada ao tema |
| Próximo vídeo | C72: "E tem mais uma esperando aqui do lado." | PENDENTE (depende do que ainda não existe). Não nomeia vídeo; o canal ainda não tem outro vídeo. Deixar marcador `[NOMEAR VÍDEO E TEMA]` para preencher antes do render da tela final |
| Inscrição breve e sutil | C72: "Se você gosta de histórias que a cidade esqueceu, se inscreve no canal." | AJUSTAR. É a fórmula padrão de youtuber ("se você gosta de…, se inscreve"). Prender ao próximo vídeo, ex.: "A próxima história está aqui do lado. E, se quiser acompanhar as outras, o canal é este." |
| Tela final nos últimos 20 s | C72 + `[respiro 14]` | OK. ~10 s de fala + 14 s de respiro ≈ 24 s; a fala cabe dentro dos últimos 20 s se a tela final entrar no começo da C72 |

## 4. Rubrica script-long
| # | Critério | Peso | Nota | Justificativa (trecho) |
|---|---|---|---|---|
| 1 ⛔ | Gancho confirma a promessa em ≤ 10 s | 2 | 5 | Título escolhido "O estacionamento que escondia um cemitério em Salvador"; o gancho abre no estacionamento e afirma o cemitério embaixo antes de 0:10 (mantido da v3 aprovada) |
| 2 ⛔ | Loop aberto em ≤ 30 s | 1 | 4 | Mistério aberto cedo; as perguntas formais só chegam perto de 0:30 |
| 3 | Contexto enxuto | 1 | 4 | Cemiterada C27–C32 (~1 min) é desvio longo, mas tem função (explica a continuidade do Campo da Pólvora) |
| 4 ⛔ | Ritmo: mudança a cada ≤ 45 s | 2 | 5 | 72 cenas em 16,4 min; maior trecho de fala corrida 44,2 s (C65–C67); respiros e cartões marcados |
| 5 | Pontes entre atos | 1 | 4 | Boas pontes por capítulo narrado; a Parte 8 entra por trâmite ("Em outubro, o estacionamento foi fechado…", C66) |
| 6 ⛔ | Payoff entrega a promessa | 2 | 4 | C63/C70 fecham bem ("Uma cruz desenhada à mão trouxe o lugar de volta"); perde 1 ponto pela manchete (C67) e pela notícia em aberto (C68) logo depois do clímax |
| 7 | Densidade: sem enchimento | 1 | 3 | "Papéis × chão" três vezes (C38, C54, C63); "esquecer" três vezes (C70–C72) |
| 8 | Linguagem falada | 1 | 5 | Frases curtas; "Banguê era o esquife simples em que os corpos eram levados." soa natural |
| 9 | Especificidade | 1 | 5 | 17 dentes, 2,90 m contra 1,5 m esperados, 300 m até o largo, quatro nomes dos fuzilados, 11 tomos |
| 10 | Fechamento + outro vídeo | 0,5 | 3 | Pergunta boa (C71); vídeo não nomeado (pendência que depende de vídeo inexistente) e inscrição em fórmula (C72) |
| 11 | Originalidade | 1 | 5 | Mapa + cruz + Livros do Banguê como fio; 0% de sobreposição na v3; trechos novos próprios |
| 12 | Learnings obrigatórios | 0,5 | 4 | 0,24 ano/min, cada ano uma vez, sons com motivo; perde 1 pela antítese da C63 |

**Cálculo:** 5×2 + 4×1 + 4×1 + 5×2 + 4×1 + 4×2 + 3×1 + 5×1 + 5×1 + 3×0,5 + 5×1 + 4×0,5 = 61,5 → 61,5 / 70 × 100 = **88/100**.
Critérios abaixo de 5 com correção: 6 (cortar C67/C68), 7 (repetições), 10 (C72), 12 (C63). Os critérios 2, 3 e 5 ficam em 4 por escolha narrativa já aprovada pelo usuário na v3; não exigem mudança.

## 5. Política
- Pessoas reais citadas (Olivieri, Rosana Souza, Jeane Dias, os quatro executados): falas e fatos com fonte, sem distorção depois das correções da C59.
- Imagens públicas de arquivo em molduras: conferir licença de cada imagem em `sources.md` antes do render (não é escopo do roteiro).
- Conteúdo sintético: cenas 3D estilizadas, não realistas; não exige o selo *altered or synthetic*.

## 6. Correções obrigatórias (para APROVADO)
1. **C09:** tirar "Por isso, Campo da Pólvora." (origem do nome sem fonte).
2. **C28:** "as taxas" → "os enterros"; visual "livro de taxas" → "livro de contas".
3. **C31:** "reconstruiu tudo" → "reconstruiu o cemitério"; "só voltaram em 1844" → "só começaram em 1844".
4. **C37:** "meninas órfãs" → "crianças órfãs".
5. **C48:** "os malês tinham sido fuzilados" → "os quatro condenados tinham sido fuzilados".
6. **C52:** desfazer os dois "dezessete" seguidos.
7. **C57:** tirar "anotava tudo" (contradiz a C59).
8. **C59:** atribuir a estimativa a Olivieri e dar as duas razões separadas (não registrados; caridade).
9. **C60:** "a UNESCO reconheceu" → "receberam o diploma Memória do Mundo, do programa da UNESCO".
10. **C63:** cortar a narração (terceira vez da ideia papéis × chão); deixar a tela dividida em silêncio.
11. **C67:** cortar "pode ser um dos maiores… da América Latina".
12. **C68:** cortar a cena.
13. **C72:** inscrição sem a fórmula "se você gosta…, se inscreve"; deixar marcador para nomear o próximo vídeo (pendência: o vídeo ainda não existe).
- Recomendado, não obrigatório: `[respiro 3]` depois da C66 se a C67 ficar; adicionar `estilo` ao `metadata.json`.

Ciclo: 1 de 2 para a v4. Se a próxima versão não passar, escalar ao usuário.
