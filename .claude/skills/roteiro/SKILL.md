---
name: roteiro
description: Princípios de roteiro do canal (gancho, retenção, fontes, texto sem "AI slop"). Use ao escrever ou revisar qualquer roteiro, trecho de 15/60 s, título ou descrição. As skills script, review e video-structure seguem estes princípios.
---
# Roteiro

## Fontes primeiro
- Junte os fatos em `sources.md` (URL, data de acesso, trecho que sustenta) **antes** de escrever. Mínimo 5 fontes independentes num vídeo explicativo.
- Número, data, nome e citação só com fonte. Sem fonte: vira opinião explícita ou sai. "Não verificado" é resposta aceitável; inventar não é.

## Estrutura
- **Formato medido** (Ampulheta, `knowledge/referencias/externas/ampulheta-primeira-guerra.md`): gancho com um fato (≈12 s) → 2 a 3 perguntas que só fecham depois (≈18 s, a única parte com legenda queimada, palavra-chave em destaque) → vinheta do canal (5–8 s) → abertura **em cena**, contada minuto a minuto num lugar e data (vários minutos) → cartão de capítulo (corte seco, título, 5–6 s sem voz) → capítulos.
- **Gancho (0–30 s):** confirma nos primeiros 5–10 s a promessa do título e da thumbnail (`packaging.md` é o contrato), mostra o que está em jogo e abre uma pergunta que só se fecha mais tarde.
- **Contexto (≤ 60 s):** só o mínimo para entender.
- **Atos (3–5 blocos):** cada um entra com um mini-gancho, entrega uma virada e termina abrindo o próximo.
- **Payoff:** a resposta prometida, o mais tarde possível sem enrolar. **Fechamento (≤ 20 s):** conclusão e indicação de um vídeo específico do canal.
- Mudança de padrão (imagem, tom, número, pergunta, exemplo) a cada ≤ 45 s.
- **Respiros:** depois de cada acontecimento forte, `[respiro 5 | o que se vê e se ouve]` (4–6 s sem voz). Um a cada ~30 s, nunca mais de 45 s de fala corrida (gate F9). A frase antes do respiro termina no acontecimento ("…e a usina explode."), não numa explicação.
- Duração: palavras = (minutos − respiros) × 156 (pm_santa a 0,88, medido falando). Com um respiro de 5 s a cada 30 s, dá ~130 palavras por minuto de vídeo.

## Escrita para ser falada
- Frases curtas (média ≤ 20 palavras), sujeito e verbo concretos, voz ativa.
- Escreva pensando na imagem: cada frase precisa de algo que se mova na tela (o estilo mostra veículo, mapa, maquete). Frase abstrata sem imagem possível vira problema na produção.
- Rótulos curtos na tela: lugar + data ("HANÓI – 19 de dezembro de 1946"), nome + idade, citação com a fonte embaixo.
- Marque as cenas: `[CENA 03 | 00:45 | visual: "<o que aparece>" | sfx: <opcional>]`.

## Sem "AI slop" (`knowledge/anti-slop.md`)
- Fora: adjetivo vazio ("incrível", "fascinante"), lista de três só pelo ritmo, "não é X, é Y", frase de manifesto, tom de anúncio.
- Dentro: um nome, número ou lugar real. Escreva como alguém que conhece o assunto falando com um amigo.
- Todo texto público passa em `python3 pipeline/validate/slop_check.py <arquivo>`.

## Gates
- `python3 pipeline/validate/script_check.py <pasta-do-vídeo>` (marcação, duração, frases proibidas em `banned_phrases_pt.txt`).
- Revisão independente (skill `review`, agente `reviewer`): abre cada fonte, pontua, veredito APROVADO/REFAZER. No máximo 2 ciclos; depois escalar.
- O usuário aprova o roteiro: `approval.md` com `APROVADO_ROTEIRO: sim` e `CITACAO_ROTEIRO: "<mensagem literal>"`.

## Skills ligadas
`video-structure` (beat sheet e plano de retenção) → `script` (escreve) → `review` (revisa e pede aprovação).
