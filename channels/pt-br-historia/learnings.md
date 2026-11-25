# Aprendizados do canal

Um lugar só para o que o canal aprendeu. Substitui `mistakes.md` e o guia de estilo antigo (em `_arquivo/refatoracao-2026-11-24/`).
- **Caderno:** pedidos do usuário que podem valer para outros vídeos, ainda **não** viraram regra.
- **Regras:** princípios gerais já adotados. Cada uma vale para qualquer vídeo; o caso que a originou fica no histórico.
- **Métricas:** regras que saem de dado de vídeo publicado (post-mortem, skill `canal` §4).

## Caderno
Formato: `- [ ] <etapa> · <o que ele pediu> · <AAAA-MM-DD>`. Anotar não muda regra. Em "aplica os aprendizados": proponha onde cada linha entra; ele escolhe; marque `[x] → <onde entrou>` ou `[-] (descartado)`.
Método adaptado do fluxo de edição de Lucas Leite (github.com/LeiteZ/fluxo-de-edicao, MIT).


## Regras
### Imagem e movimento
1. Nada parado na tela por mais de ~3 s: a câmera anda sempre, e algo entra ou se move na palavra que o nomeia.
2. Toda tomada tem vida própria além da câmera (água, fumaça, fogo, luz, bandeira, gente, veículo). Fundo só com pan parece slide.
3. A tomada mostra o que a frase diz naquele instante; texto e mapa acompanham uma cena, não são a cena.
4. Física óbvia: o nariz do veículo aponta para onde ele anda, barco na água, carro na rua, quem não voa não desce do ar. Animação difícil (passada de perna) se evita com o que desliza.
5. Transição não chama mais atenção que a cena: corte seco ou dissolução curta, a câmera seguindo o mesmo sentido.
6. Documentário respira: pausa depois do acontecimento forte, cartão de capítulo, texto grande só para o número que importa.
7. Recorte deslizando sobre foto parada tem teto baixo ("PowerPoint"); movimento vem da cena inteira ou de animação do próprio objeto. Não iterar nessa abordagem.
8. Gate que conta elementos não prova que o olho vê movimento: afirme só depois de ver em vídeo ou quadros seguidos.
9. A produção parte do código e do prompt do estilo aprovado, nunca de um motor antigo parecido; a amostra é comparada lado a lado com a régua antes do 1º bloco.

### Som
10. Som com motivo na tela, no tempo da imagem; voz sempre clara. Excesso, repetição e som fora da cena derrubam a atenção (usuário, 2026-11-19).
11. Movimento relevante (linha de mapa, navio cruzando) tem som baixo com a duração do movimento; cena sem esse som soa vazia.
12. Palavra repetida exige a ocorrência certa (`palavra#N`).

### Texto
13. Texto público passa por `slop_check.py` e fala do assunto, nunca do processo.
14. Roteiro só chega ao usuário depois do fact-check linha a linha. Nome que soa parecido com outro ganha rótulo na 1ª menção.

### Processo
15. Falha de coleta nunca vira "zero": abaixo de 70% lido, o resultado é "falhou".
16. Decisão (tema, nicho) exige medida que convirja em várias consultas; triagem rápida não decide.
17. Estimativa de tempo vem do medido (`knowledge/tempos.md`), nunca de proporção chutada.
18. Reflexão do usuário não é ordem: plano curto e "ok" antes; pedido aprovado vai até o fim.
19. Ferramenta que falha 2 vezes do mesmo jeito: mude a abordagem. Render em lote confere se tudo saiu antes de juntar; falta de memória se resolve baixando a concorrência.
20. Espera em segundo plano olha o arquivo de saída; depois de recompilar, encerre os processos antigos antes de testar.

## Métricas (de vídeo publicado)
| ID | Regra | Tipo | Evidência (vídeos + métrica, com fonte) | Confiança | Status (hipótese/obrigatória/revogada) | Data |
|---|---|---|---|---|---|---|
