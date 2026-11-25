---
name: roteiro
description: Estrutura, roteiro e revisão de um vídeo (longo e Shorts) - gancho, retenção, fontes, documentário sem voz de repórter, texto sem "AI slop". Use ao planejar a estrutura, escrever ou revisar qualquer roteiro, trecho de 15/60 s, título ou descrição.
---
# Roteiro

Processo (seção "Processo" no fim): estrutura (`structure.md`) → roteiro (`script.md` + `sources.md`) → revisão independente (`review.md`) → aprovação do usuário. Rubricas em `rubrics/roteiro.md`.

## Fontes primeiro
- Junte os fatos em `sources.md` (URL, data de acesso, trecho que sustenta) **antes** de escrever. Mínimo 5 fontes independentes num vídeo explicativo.
- Número, data, nome e citação só com fonte. Sem fonte: vira opinião explícita ou sai. "Não verificado" é resposta aceitável; inventar não é.

## Narrativa original (antes de escrever)
- Ler `## Recorte já feito` do `research.md`. Sem essa seção, parar e fazer a busca (skill `video-research`, passo 5b).
- Gancho, pergunta central, sequência e resposta final **não podem repetir** os de um vídeo existente do mesmo recorte. Os fatos podem ser os mesmos (história é pública); a narrativa não.
- As fontes vêm dos documentos, nunca de outro vídeo. Nenhuma frase de transcrição alheia entra no roteiro.
- O revisor confere: a tabela do recorte e a frase "o que só nós contamos".

## Documentário, não telejornal (regra do canal, usuário 2026-11-24)
O Lacre faz documentário de história. Todo roteiro soa como documentário, nunca como notícia ou reportagem de TV. Padrão: roteirista excepcional.
- **História contada, não notícia relatada:** em cena, em ordem, no passado. Pode abrir no meio (o momento mais tenso) e voltar ao começo.
- **Sem voz de repórter:** nada de "não encontramos", "até a produção deste vídeo", "procuramos", "segundo apuramos", nem manchete ("um dos maiores da América Latina" logo depois do clímax).
- **Instituição é coadjuvante:** órgãos, audiências, comissões e notas oficiais cabem num parágrafo curto, no passado. Nunca três frases seguidas de "instituição + verbo + objeto".
- **Títulos de capítulo narrados:** a voz lê ("Parte um. O depósito."), depois 4 s de silêncio no cartão.
- **Final fechado:** toda pergunta do gancho tem resposta dentro do vídeo. Se o fato do presente está em aberto, a pergunta é outra (uma que a história responde). A última frase é uma conclusão concreta, não um "ainda não se sabe".
- **Nota da revisão:** a meta é a nota máxima. Todo critério abaixo de 5 vira correção, salvo o que depende de algo que ainda não existe (ex.: um vídeo do canal para indicar), e o motivo fica escrito no `review.md`.

## Estrutura
- **Formato medido** (Ampulheta, `knowledge/referencias/externas/ampulheta-primeira-guerra.md`): gancho com um fato (≈12 s) → 2 a 3 perguntas que só fecham depois (≈18 s, a única parte com legenda queimada, palavra-chave em destaque) → vinheta do canal (5–8 s) → abertura **em cena**, contada minuto a minuto num lugar e data (vários minutos) → cartão de capítulo (corte seco, a voz lê o título, depois 4 s sem voz) → capítulos.
- **Gancho (0–30 s):** confirma nos primeiros 5–10 s a promessa do título e da thumbnail (`packaging.md` é o contrato), mostra o que está em jogo e abre uma pergunta que só se fecha mais tarde.
- **Contexto (≤ 60 s):** só o mínimo para entender.
- **Atos (3–5 blocos):** cada um entra com um mini-gancho, entrega uma virada e termina abrindo o próximo.
- **Payoff:** a resposta prometida, o mais tarde possível sem enrolar. **Fechamento (≤ 20 s):** conclusão e indicação de um vídeo específico do canal.
- Mudança de padrão (imagem, tom, número, pergunta, exemplo) a cada ≤ 45 s.
- **Respiros:** depois de cada acontecimento forte, `[respiro 5 | o que se vê e se ouve]` (4–6 s sem voz). Um a cada ~30 s, nunca mais de 45 s de fala corrida (gate F9). A frase antes do respiro termina no acontecimento ("…e a usina explode."), não numa explicação.
- Duração: palavras = (minutos − respiros) × 156 (pm_santa a 0,88, medido falando). Com um respiro de 5 s a cada 30 s, dá ~130 palavras por minuto de vídeo.

## O que prende e o que derruba (medido em 2026-11-24)
Fonte: 11 vídeos longos de história em PT que estouraram, medidos com `pipeline/research/estrutura.py` (detalhe em `channels/pt-br-historia/videos/2026-11-24-cemiterio-salvador/research.md`). Antes de escrever, rode o script nas referências do vídeo novo e compare.
- **Densidade de dado:** referências ~1,9 número e ~0,27 ano por minuto falado. O Vietnã teve 7,6 e 2,9 e ficou confuso. Teto: **≤ 2 números e ≤ 0,3 ano por minuto**; `script_check` avisa acima da mediana e reprova acima do máximo das referências. Escolha os 3–5 anos que importam; o resto vira "no século 18", "dez anos depois".
- **Número bom é físico:** a metade mais revista dos vídeos tinha mais números que a menos revista (5 de 6). O que prende é o número que se vê ("três vagas", "bola de ferro de 20 kg"); o que confunde é a lista de datas, cargos e nomes.
- **Uma informação nova por frase.** Nome + cargo + data + lugar na mesma frase vira enxurrada.
- **Gancho, 3 tipos que funcionaram:** em cena com 1 lugar + 1 momento e uma imagem física (5 de 11); "você está…/imagine…" (4 de 11); inversão do que se acreditava (2 de 11). Sempre abre um mistério que fecha depois.
- **O público revê:** o momento físico e concreto (o colapso, o corpo, o objeto) e a ironia documental (quem assinou o laudo morreu, o documento sobreviveu). Construa o vídeo para chegar nesses momentos e marque o **momento mais épico** no `structure.md`: ele também serve para testar o estilo.
- **O público pula:** lição de moral no fim, reconstrução depois da tragédia, explicação abstrata, depoimentos paralelos depois do clímax. Fechamento ≤ 20 s com imagem, sem sermão.
- **Ritmo da voz:** mediana 130 palavras/min (107–152). "Corrido" vem de dado demais, não de velocidade.

## Escrita para ser falada
- Frases curtas (média ≤ 20 palavras), sujeito e verbo concretos, voz ativa.
- Escreva pensando na imagem: cada frase precisa de algo que se mova na tela (o estilo mostra veículo, mapa, maquete). Frase abstrata sem imagem possível vira problema na produção.
- Rótulos curtos na tela: lugar + data ("HANÓI – 19 de dezembro de 1946"), nome + idade, citação com a fonte embaixo.
- Marque as cenas: `[CENA 03 | 00:45 | visual: "<o que aparece>" | sfx: <opcional>]`.

## Sem "AI slop" (`knowledge/anti-slop.md`)
- Fora: adjetivo vazio ("incrível", "fascinante"), lista de três só pelo ritmo, "não é X, é Y", frase de manifesto, tom de anúncio.
- Dentro: um nome, número ou lugar real. Escreva como alguém que conhece o assunto falando com um amigo.
- Todo texto público passa em `python3 pipeline/validate/slop_check.py <arquivo>`.

## Gates do texto
- `python3 pipeline/validate/script_check.py <pasta-do-vídeo>` (marcação, duração, frases proibidas em `banned_phrases_pt.txt`).
- Revisão independente: seção Processo, passo 3.
- O usuário aprova o roteiro: `approval.md` com `APROVADO_ROTEIRO: sim` e `CITACAO_ROTEIRO: "<mensagem literal>"`.

## Proibido e tom
- Política partidária atual; julgamento moral de pessoa viva sem fonte; detalhe gráfico de vítima. Em tragédia, nomear as vítimas como pessoas, nunca choque gratuito.
- Narrador em 3ª pessoa cinematográfica; 2ª pessoa só no gancho ("Imagine que você está…").

## Processo
**Leia:** `research.md` (referências medidas e `## Recorte já feito`), `packaging.md` (título e thumb são o contrato), `knowledge/hooks.md` e `knowledge/retention.md` se precisar de técnica, regras do caderno em `channels/<canal>/learnings.md`.

### 1. Estrutura → `structure.md` (forma antes da primeira linha)
Siga o padrão comum das referências do `research.md` (atos, duração por bloco, abertura, viradas); todo desvio é justificado (máx. 2 sem evidência). Conteúdo, ângulo e texto são originais (`knowledge/modeling.md`). Seções lidas pelo `status_gate.py`:
`## Promessa e contrato` (o que título + thumb prometem; o gancho confirma em ≤ 10 s) · `## Modelo identificado e desvios` · `## Beat sheet` (≥ 5 atos: minuto-alvo, loop que abre e fecha, virada, visual-chave) · `## Abertura` (0–5, 5–10, 10–30, 30–45 s) · `## Plano de retenção` (≥ 4 riscos com mitigação; melhor momento no último quarto, 2º melhor entre 10–25%; re-hook entre 40–60%; marcar o **momento mais épico**) · `## Mapa de cenas e estilo` (estilo aprovado, respiros ≥ 1 a cada 45 s; o mapa detalhado vem depois, skill `video`) · `## Hipóteses e métricas-alvo` (CTR, retenção 30 s, % assistida, em números e com o porquê; `knowledge/benchmarks.md` até ter 10 vídeos) · `## Shorts derivados` (4–5 momentos com gancho próprio).
Rubrica `structure-retention` ≥ 80. Cronologia pura → reorganizar em perguntas e viradas.

### 2. Roteiro → `script.md`
- Fontes em `sources.md` antes de escrever. Palavras-alvo pela fórmula da seção Estrutura; ±10% da duração do `brief.md`.
- Toda cena marcada: `[CENA NN | mm:ss | visual: "<o que aparece>" | sfx: <opcional>]` (a página `pipeline/catalogo/roteiro.py` lê essas marcas).
- Autoavaliação pela rubrica `script-long` (mínimo 80; ⛔ < 3 reprova) e `python3 pipeline/validate/script_check.py <pasta>`.
- **Short** (vertical, 20–50 s, ≤ 130 palavras): a 1ª frase prende sem contexto (0–1,5 s), uma ideia só, payoff nos últimos 20%, a última frase emenda na primeira; recorte do longo reescrito para funcionar sozinho. Rubrica `script-short` (≥ 20/25). Plataforma e reuso: `knowledge/shorts.md`.

### 3. Revisão independente → `review.md` (agente `reviewer`, contexto limpo)
1. Fact-check linha a linha: abrir cada fonte; `OK` / `AJUSTAR` (exagera) / `SEM FONTE`. Zero pendências.
2. Contrato: o gancho entrega o que título + thumb prometem; o payoff entrega tudo.
3. Rubrica com o trecho que justifica cada nota; meta é a nota máxima (critério < 5 vira correção, salvo o que depende de algo que ainda não existe, com o motivo escrito).
4. Política (`knowledge/policies-ai.md`): inautêntico, YMYL, pessoa real, conteúdo sintético.
5. Originalidade: `python3 pipeline/validate/originality_check.py script.md <transcrições>` (≤ 3% de 6-gramas) e a tabela do recorte.
6. Veredito `VEREDITO: APROVADO` ou `REFAZER` com correções. No máximo 2 ciclos; depois, escalar ao usuário.
7. Aprovado: mande ao usuário a página `roteiro.html` (`python3 pipeline/catalogo/roteiro.py <pasta>`, link pelo IP) e um resumo de até 3 linhas. A aprovação dele vai para `approval.md` com a citação literal.
