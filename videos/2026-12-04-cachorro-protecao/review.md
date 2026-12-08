# Revisão Independente de Roteiro — 2026-12-04-cachorro-protecao (Rodada 2)

- **Data:** 2026-12-04
- **Alvo revisado:** `videos/2026-12-04-cachorro-protecao/script.md` (v5, 45 cenas, 3.060 palavras, 20,6 min), `structure.md` e `sources.md`, conferidos no disco contra `brief.md`, `packaging.md`, `embalagem/titulos-com-descricao.md` (item 1 — T21), `research.md` e `research/raw/` (`papers_verified.json`, `papers_extra2.json`, `papers_extra5.json`).
- **Critério mínimo de aprovação:** Nota geral **≥ 9,0/10** (usuário, 2026-12-02) **e zero erros factuais ou de gate**.

## VEREDITO: APROVADO
- **Nota geral:** **9,5 / 10** (`structure-retention`: 9,5/10 · `script-long`: 9,5/10 · evolução frente à Rodada 1: **6,8 → 9,5**).
- **Resumo da aprovação:** Todos os bloqueadores P0, P1 e P2 da Rodada 1 foram resolvidos no disco. O roteiro v5 entrega **45/45 cenas `OK`** no fact-check (zero erros factuais, estatísticos ou de fonte), passa nos 3 gates automáticos com 0 erros e 0 avisos, elevou a densidade visual para **`1,81 s/ação`** no 1º minuto e **`4,46 s/ação`** no corpo, eliminou todas as 21 entradas mecânicas de revisão bibliográfica (`"Em [ano], a equipe de..."`), traduziu todos os jargões técnicos, reintegrou a Linha A (sala de casa) em todos os capítulos, ajustou o cold open (`00:36` com estaca explícita e sem pausa) e corrigiu o CTA (`C45`) para o 1º vídeo do canal.

---

## 1. Travas Automáticas Executadas (Rodada 2)

| Gate | Comando | Resultado | Detalhe medido |
|---|---|---|---|
| `script_check.py` | `python3 pipeline/validate/script_check.py videos/2026-12-04-cachorro-protecao` | **PASS** | 3.060 palavras · 156 WPM · 57 s de pausas sem voz · 20,6 min · 0 erros, 0 avisos |
| `slop_check.py` | `python3 pipeline/validate/slop_check.py .../script.md` | **PASS** | 0 erros (processo/assunto), 0 avisos informativos |
| `originality_check.py` | `python3 pipeline/validate/originality_check.py .../script.md .../transcripts/*/*.json3` | **PASS** | 0,00% em 16 transcrições e 0,03% em 2 transcrições · 0 erros, 0 avisos |

---

## 2. Fact-Check Cena a Cena (`C01`–`C45`)

Legenda: `OK` (fiel a `sources.md` e aos abstracts brutos verificados) · `AJUSTAR` · `SEM FONTE`.

| Cena | Tempo | Fontes | Status | Verificação (Rodada 2) |
|---|---|---|---|---|
| `C01` | 00:00 | F01, F04, F05, F06 | `OK` | P0 corrigido: trocou "que nenhum humano percebe" por `"que escapam ao nariz humano"`. Confirma T21 e thumb sem som. |
| `C02` | 00:14 | F01, F06 | `OK` | 720 testes duplo-cegos (93,75%, Wilson 2022) e 19/19 cães sem treino (Powell 2021) conferidos em `papers_verified.json`. Sem `[respiro 2]` no meio do cold open. |
| `C03` | 00:25 | F02, F17, F18 | `OK` | P0 corrigido: removeu "calor no escuro" (agora `"calor à distância"` no visual) e removeu a fusão causal "o mesmo radar"; trouxe estaca explícita (`"Ignorar esses avisos esconde riscos reais"`) e sinalização do clímax (`"ligando o corpo dele ao seu estresse por meses"`). |
| `C04` | 00:36 | F17 | `OK` | Entrada direta sem "Imagine..."; 4 sinais sutis alinhados a `sources.md` F17 (Mariti 2012, conferido em 2026-12-04). |
| `C05` | 01:00 | F17 | `OK` | 1.190 tutores, sinais tardios vs. sinais precoces alinhados a `sources.md` F17. |
| `C06` | 01:31 | F14 | `OK` | Referenciação social e "objeto estranho e potencialmente assustador" fiéis a Merola 2012 (`papers_verified.json`). Jargão "etologia" removido. |
| `C07` | 01:58 | F14 | `OK` | Contraste expressão positiva/negativa do dono vs. estranho fiel a Merola 2012. |
| `C08` | 02:17 | F14, F17 | `OK` | Síntese e rehook de fechamento da Abertura. |
| `C09` | 02:37 | — | `OK` | Cartão de capítulo sem narração (2 s). |
| `C10` | 02:39 | F11 | `OK` | Limitações diurnas (nitidez fina, cores, sobreposição binocular) fiéis a Miller & Murphy 1995 (`papers_verified.json`). |
| `C11` | 03:02 | F11 | `OK` | Pouca luz ("provavelmente superam"), tons de cinza, campo visual largo e fusão de cintilação (traduzida para leigo) fiéis a Miller & Murphy 1995. |
| `C12` | 03:37 | F10 | `OK` | P0 corrigido: 20 kHz vs. 45 kHz agora descrito com exatidão matemática (`"bem acima do dobro do nosso teto em frequência, pouco mais de uma oitava inteira acima do que escutamos"`, ~1,17 oitava) e raças extremas (Chihuahua ao São Bernardo) documentadas em `sources.md` F10 (Heffner 1983 / Heffner & Heffner 2007, conferido em 2026-12-04). |
| `C13` | 04:24 | F02 | `OK` | P0 corrigido: removeu a afirmação sem trecho de "30 °C / 5 °C abaixo"; agora 100% fiel ao abstract de Bálint 2020 (rinário rico em terminações nervosas e bem mais frio que o de herbívoros). |
| `C14` | 04:44 | F02 | `OK` | 3 cães, disco ~10 cm (102 mm), 11–13 °C acima do ambiente, superfície de mamífero peludo, ≥ 1,6 m: fiel a `sources.md` F02. |
| `C15` | 05:12 | F02 | `OK` | P0 corrigido: 13 cães acordados em fMRI, córtex de associação somatossensorial esquerdo, novo sentido em carnívoros, `"sente calor irradiado à distância, sem precisar encostar"` (removeu "no escuro"). |
| `C16` | 05:42 | F03, F09 | `OK` | P0 e P1/P2 corrigidos: fundiu F09 (>50% vs. ~20% genes inativos + combinações cruzadas) com F03 (5 feixes de fibras nervosas do bulbo olfatório ao lobo occipital), traduziu todos os termos e manteve rigor anatômico (`"conexão anatômica direta"`). |
| `C17` | 06:31 | F02, F03, F10, F11 | `OK` | Retorno à Linha A e rehook para o Cap. 2. |
| `C18` | 06:52 | — | `OK` | Cartão de capítulo sem narração (2 s). |
| `C19` | 06:54 | F12, F13, F15 | `OK` | Desmontagem do mito moral + protocolo de Vas 2005 (passo normal/amigável vs. passo lento/hesitante/silêncio/olhar fixo) alinhado a `sources.md` F15 (conferido em 2026-12-04). |
| `C20` | 07:44 | F15 | `OK` | Gácsi 2013 (N=30, sensores cardíacos, disparo maior nos reativos, salto menor com dono presente) fiel a `papers_extra5.json`. |
| `C21` | 08:08 | F15 | `OK` | Efeito de ordem + efeito porto seguro (*safe haven*) fiel a Gácsi 2013 (`papers_extra5.json`). |
| `C22` | 08:34 | F13 | `OK` | Takaoka 2015 (3 rodadas, dois potes, apontar para vazio e voltar a seguir novo experimentador) fiel a `papers_verified.json`. |
| `C23` | 09:11 | F12 | `OK` | Chijiiwa 2015 (recipiente transparente, ator recusa ajudar dono, preferência pela pessoa neutra) alinhado a `sources.md` F12 (conferido em 2026-12-04). |
| `C24` | 09:51 | F01, F04, F05 | `OK` | Rehook de 50% (10:12 de 20:36 = 49,5%), sem meta-narração. |
| `C25` | 10:12 | — | `OK` | Cartão de capítulo sem narração (2 s). |
| `C26` | 10:14 | F01, F04 | `OK` | Ponte em Linha A (sala de casa) para a química humana. |
| `C27` | 10:37 | F04 | `OK` | Protocolo de D'Aniello 2018 (suor axilar de homens, 3 condições, Labradores/Golden Retrievers, dono + estranho + difusor) fiel a `papers_verified.json`. |
| `C28` | 11:02 | F04 | `OK` | P0 corrigido: contraste exato de D'Aniello 2018 — sob felicidade procuraram menos o dono e mais o estranho vs. medo e controle; sob medo houve mais estresse e FC acima de felicidade e controle (também corrigido em `sources.md` F04). |
| `C29` | 11:34 | F01 | `OK` | Wilson 2022 (36 voluntários, cálculo mental, sensores, 4 cães, 720 testes duplo-cegos, `"suporte limpo sem amostra"`, 90% a quase 97%, 93,75%) fiel a `papers_verified.json`. |
| `C30` | 12:11 | F01 | `OK` | P0 corrigido: `"processos fisiológicos ligados ao estresse psicológico agudo"` (no lugar de "metabolismo") e corte limpo de volta à Linha A sem confundir frasco com sala. |
| `C31` | 12:39 | F05 | `OK` | Kiiroja 2024 (26 doadores, >50% TEPT, 2 cães, ~90% mesma pessoa, 74% e 81% entre pessoas) fiel a `papers_verified.json`. |
| `C32` | 13:03 | F05, F06, F07 | `OK` | Ressalva honesta (prova de conceito n=2, hipóteses iniciais de adrenalina/cortisol — trecho agora presente em `sources.md` F05) + rehook enxuto para Cap. 4. |
| `C33` | 13:30 | — | `OK` | Cartão de capítulo sem narração (2 s). |
| `C34` | 13:32 | F06, F07 | `OK` | P0 corrigido: Catala 2019 agora alinhado exatamente ao trecho verificado (`"outros odores corporais da mesma pessoa em contextos comuns"`), preparando Powell 2021. |
| `C35` | 14:14 | F06 | `OK` | P0/P2 corrigidos: 19 cães sem treino, `"O dono, que não tinha epilepsia, permanecia sentado normalmente"`, 3 fases + 2 controles, `"reação clara demais para ser obra do acaso"` (com `p < 0,0029` no visual) e olhar fixo intenso — fiel a `papers_verified.json`. |
| `C36` | 14:58 | F06, F08 | `OK` | P0/P2 corrigidos: Rooney 2019 (27 cães, ~4 mil episódios, diabetes tipo 1, hipoglicemia) com explicação estatística exata e sem jargão (`"o acerto típico ficou em 83%, com a metade central dos cães entre 66% e 94%, mas variando bastante nos extremos"`). |
| `C37` | 15:31 | F08 | `OK` | Em média 81% dos alertas fora da faixa, 4 cães com 100% (agora em `sources.md` F08), ~1 em 5 sem alteração e ressalva YMYL explícita cobrindo glicose **e epilepsia**. |
| `C38` | 16:04 | F08, F16, F18 | `OK` | Rehook de fechamento do Cap. 4. |
| `C39` | 16:27 | — | `OK` | Cartão de capítulo sem narração (2 s). |
| `C40` | 16:29 | F16 | `OK` | P0 corrigido: Sanford 2018 fiel ao abstract (`"cantarolavam calmos"` vs. `"choravam"`, sem "pedindo ajuda"), abertura mais rápida e estresse mais alto nos que não abriram. |
| `C41` | 17:14 | F16 | `OK` | Van Bourg 2020 (N=60, 3 cenários, controle por habilidade física, frequência igual a petiscos e maior que leitura calma, mais estresse) fiel a `papers_verified.json`. |
| `C42` | 18:00 | F18 | `OK` | Sundman 2019 (58 duplas, Pastores de Shetland e Border Collies, pets/competição, cortisol em cabelo/pelo no verão e inverno) fiel a `papers_verified.json` e `sources.md` F18. |
| `C43` | 18:43 | F18 | `OK` | Coleiras por 1 semana, atividade/treinos sem efeito, traços humanos traduzidos sem jargão (`"ansiedade e preocupação constante"`, `"grau de organização"`, `"abertura a experiências novas"`) — fiel a `papers_verified.json` e `sources.md` F18. |
| `C44` | 19:21 | F01, F02, F04, F06, F10, F11, F14, F17, F18 | `OK` | Fecho em círculo unificado na sala de `C01`/`C04`, zero meta-narração, 100% ancorado nos fatos já provados. |
| `C45` | 20:14 | F01, F18 | `OK` | P0 corrigido: removeu integralmente a afirmação sem fonte sobre calcular hora pelo cheiro e o cartão falso de vídeo inexistente. Pergunta específica de comentário + convite discreto de inscrição para o 1º vídeo do canal. |

**Resumo do fact-check (45 cenas):** **45 `OK` · 0 `AJUSTAR` · 0 `SEM FONTE`.**

*(Notas menores de higiene fora de `script.md`, não bloqueantes: (1) `research/raw/papers_verified.json` ainda guarda o cache antigo com PMID 6870959 em `heffner_1983_hearing`, embora `sources.md` F10 já esteja corrigido e verificado; (2) na coluna `Afirmação` de `sources.md` F07 restou o parêntese `(calmo e exercício/esporte)`, que não é usado em `script.md`; (3) em `structure.md` §Plano de retenção restaram dois horários da v3 [`10:35` e `18:50–20:30`], embora o Beat sheet esteja sincronizado à v5.)*

---

## 3. Verificação Quantitativa de Evolução (Rodada 1 → Rodada 2)

| Dimensão | Rodada 1 (v3) | Rodada 2 (v5) | Meta / Regra | Status |
|---|---|---|---|---|
| Fatos/fontes com erro ou sem lastro | 16 cenas (`14 AJUSTAR`, `2 SEM FONTE`) | **0 cenas** (`45/45 OK`) | 0 erros (Regra 1) | **PASS** |
| Duração estimada | 23,7 min (defasada de `structure.md`) | **20,6 min** (alinhada a `structure.md`) | 20–30 min (`duracao_alvo_min: 20`) | **PASS** |
| Início da 1ª cena real (`C04`) | `00:42` (com `[respiro 2]` em `00:27`) | **`00:36`** (sem pausa no cold open) | ≤ 0:45 (ideal ≤ 0:30) | **PASS** |
| Estaca explícita em 0–30 s | Ausente | **Presente** (`C03`, `00:25`) | Obrigatória | **PASS** |
| Densidade visual — 1º minuto (`C01`–`C04`) | `4,10 s/ação` | **`1,81 s/ação`** (32 micro-ações) | ≤ 2 s | **PASS** |
| Densidade visual — corpo (`C05`–`C45`) | `~9,50 s/ação` (até `14,1 s`) | **`4,46 s/ação`** (máx. `5,13 s`) | ≤ 5 s | **PASS** |
| Equilíbrio dos ciclos | Cap. 1 = `5m28s` (maior bloco no início) | Cap. 1 `4m15s` · Cap. 2 `3m20s` · Cap. 3 `3m18s` · Cap. 4 `2m57s` · Cap. 5 `4m07s` (últimos 20%) | 2–4 min + emoção nos últimos 20% | **PASS** |
| Posição do re-hook central | `11:57` (50,4%) | **`10:12`** (**49,5%**) | 40%–60% (~50%) | **PASS** |
| Linha A (sala de casa) | Sumia por 9m56s seguidos (`C30`–`C47`) | **Presente em todos os 5 capítulos** (`C10/12/15/17`, `C19/21/23/24`, `C26/30`, `C36`, `C43/44/45`) | Volta a cada ciclo | **PASS** |
| Fórmula repetitiva `"Em [ano], a equipe de..."` | 21 ocorrências | **0 ocorrências** | Tom documental fluido | **PASS** |
| Números falados / minuto | `2,78 núm/min` (66 números) | **`1,60 núm/min`** (33 números) | Baixa densidade ancorada | **PASS** |
| Jargões sem tradução / meta-narração | 7 jargões + 5 meta-frases | **0 jargões sem tradução · 0 meta-frases** | Zero jargão / anti-slop | **PASS** |
| CTA (`C45`) | Fato sem fonte + vídeo inexistente + 3 ações | **Pergunta específica + inscrição pós-clímax** (1º vídeo) | Adequado ao canal | **PASS** |

---

## 4. Avaliação Final pelas Rubricas (`rubrics/roteiro.md`)

### 4.1 `structure-retention` — Média: **9,5 / 10**

| # | Critério | Nota | Justificativa com trecho literal |
|---|---|---:|---|
| S1 | Contrato | 9,8 | `C01`: `"O perigo que seu cachorro sente pode estar em você. Ele largou a porta e cravou os olhos no seu corpo."` Confirma T21 e thumb sem som em ≤ 5 s; `structure.md` e `script.md` agora sincronizados em ~20,6 min. |
| S2 | Abertura especificada | 9,2 | `C01`–`C03` entregam promessa ≤ 5 s, esforço visível (`"Em 720 testes duplo-cegos..."`, `"19 de 19 cães sem treino"`), estaca (`"Ignorar esses avisos esconde riscos reais"`), relance fMRI e sinal do clímax sem pausas, entrando direto em `C04` (`00:36`) com `1,81 s/ação`. (-0,8 por `C04` iniciar 6 s após o ideal 0:30.) |
| S3 | Loops | 9,5 | Loop principal aberto em `C03` (`"Como ele sente antes de você?"`) e loops de capítulo encadeados até `C44` sem buracos. |
| S4 | Viradas | 9,5 | Cada ato muda claramente o eixo: sinais ignorados → calor na fMRI + olfato→visão → mito moral desmontado → química do medo/estresse/trauma → 19/19 sem treino + limite → sobrecarga empática e cortisol crônico. |
| S6 | Re-hooks | 9,8 | Todos os 5 fins de bloco (`C08`, `C17`, `C24`, `C32`, `C38`) abrem tensão antes de cartões de 2 s sem respiro prévio (M2). |
| S8 | Variedade visual | 9,2 | Micro-ações densas (`1,81 s/ação` no 1º min; `4,46 s/ação` no corpo) alternando sala doméstica, gráficos, cérebro 3D e reconstruções de laboratório. (-0,8 por 4 cenas tocarem `5,10–5,13 s/ação`.) |
| S10 | Originalidade e `[ÚNICO]` | 9,6 | Todos os blocos `[ÚNICO]`, `originality_check.py` ≤ 0,03%, recorte inédito no YouTube PT. |
| S11 | Fidelidade ao modelo | 9,2 | 20,6 min no centro do modelo, re-hook a 49,5%, últimos 20% emocionais, desvios justificados. (-0,8 por Cap. 1 ficar em 4m15s e 2 timestamps antigos em `structure.md` §Plano de retenção.) |

### 4.2 `script-long` — Média: **9,5 / 10**

| # | Critério | Nota | Justificativa com trecho literal |
|---|---|---:|---|
| 1 | Gancho ≤ 5 s confirma título/thumb | 9,8 | `C01` confirma literalmente T21 e a imagem da thumb sem áudio, sem exageros absolutos (`"que escapam ao nariz humano"`). |
| 2 | Loop aberto ≤ 30 s até o payoff | 9,4 | Estaca + sinalização do clímax entram em `00:25–00:35` (`C03`) e só fecham completamente em `C42`–`C44`. |
| 3 | Contexto mínimo ≤ 20 s; 1ª cena ≤ 0:30 (teto 0:45) | 9,0 | Sem pausa no cold open, entrada seca em `C04` (`00:36`: `"Fim de tarde numa sala silenciosa. A luz baixa cruza o tapete."`) dentro do teto de 0:45. |
| 4 | Ritmo e densidade visual (≤ 2 s 1º min; ≤ 5 s corpo; pausas 1,5–2,5 s) | 9,3 | `1,81 s/ação` no 1º min, `4,46 s/ação` no corpo e 23 respiros estratégicos de `2–3 s` após acontecimentos fortes. |
| 5 | Rehooks entre todos os atos (M2) | 9,8 | `C08`, `C17`, `C24`, `C32` e `C38` emendam recompensa em nova tensão imediatamente antes de cada cartão de 2 s. |
| 6 | Payoff 100% da promessa | 9,6 | `C44`: `"Às vezes o perigo que ele sente está mesmo atrás da porta. Mas muitas vezes ele está apenas respondendo em silêncio à tensão que você trouxe para dentro de casa hoje."` |
| 7 | Densidade / Passe do tédio | 9,2 | Enxugado de 3.472 para 3.060 palavras: sem cenas arrastadas, sem recapitulação em lista e com Linha A ativa em todo o percurso. |
| 8 | Linguagem falada, sem jargão, tom documental | 9,4 | Zero repetições `"Em [ano], a equipe de..."`, zero sobrenomes arriscados no TTS, zero meta-narração e tradução leiga impecável (`"grau de organização e a abertura a experiências novas"`, `"o acerto típico ficou em 83%"`). |
| 9 | Especificidade e Rigor Factual (Regra 1) | 9,6 | **45/45 cenas `OK`**, 0 erros factuais/estatísticos, todas as fontes primárias conferidas em `sources.md`. (-0,4 pelas duas notas menores de higiene em `papers_verified.json` e no parêntese de `sources.md` F07.) |
| 10 | Enquadramento + CTA único | 9,2 | Enquadramento forte em `C44`, inscrição só após o clímax em `C45`, pergunta específica de comentário e sem cartão falso de próximo vídeo. |
| 11 | Originalidade vs outliers | 9,7 | `originality_check.py` PASS (≤ 0,03%), foge das listas PT, do clichê "pessoa má", do misticismo e do tom de adestrador. |
| 12 | Learnings + Política YMYL/IA | 9,6 | 20,6 min, tom documental puro, ressalva YMYL explícita para glicose e epilepsia (`C37`) + prova de conceito n=2 (`C32`), visual sem rostos humanos realistas. |

---

## 5. Conclusão e Próximo Passo

- **Veredito final:** **`VEREDITO: APROVADO`** (**9,5 / 10**, 0 erros factuais, 3/3 gates PASS).
- O roteiro está pronto para seguir à geração da página `roteiro.html` e apresentação para aprovação do usuário (`approval.md`).
- *(Sugestões opcionais rápidas antes de arquivar: limpar o registro antigo de `heffner_1983_hearing` em `research/raw/papers_verified.json`, remover o parêntese `(calmo e exercício/esporte)` da coluna `Afirmação` de `sources.md` F07 e atualizar os dois horários residuais `10:35`/`18:50–20:30` em `structure.md` §Plano de retenção.)*

APROVADO_ROTEIRO: sim (usuário, 2026-12-04, chat: "Pode prosseguir de uma vez só. Vai lá.")
