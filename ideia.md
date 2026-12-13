# Ideia

> Etapa 1 de 6. Depois dela vem `embalagem.md`.
> Regras gerais do canal (segurança, sem ferramenta paga, canal 100% IA e anônimo) estão no `AGENT.md`.

## Objetivo
Sair com **1 ideia de vídeo validada pelo usuário no chat**, pronta para a embalagem.

**Quem faz o quê:**
- **A IA:** faz tudo (busca, mede, escreve as fichas, cria a pasta).
- **O usuário:** só valida ou questiona no chat.

## Entrada
- **O canal** (abaixo): guarda-chuva, 7 pilares e fórmula. É o filtro de gosto.
- **Os últimos vídeos do canal com views**, para não repetir o que já foi feito e ver o que andou melhor. Fonte: `analytics.py` ou YouTube Studio.

### O canal
**Guarda-chuva:** canal anônimo sobre como a mente humana, o comportamento, os padrões ocultos e a realidade funcionam de verdade, com curiosidade bruta, identificação real e zero filtro (sem romantização, sem coach, sem religião chata).

**7 pilares** (toda ideia cai em um deles):
1. Vida Real, Solidão & Pós-30
2. Desejo, Atração & Relações Sem Filtro
3. Cosmos, Código & Realidade
4. Padrões Ocultos, Energia & Sincronicidade
5. Conexão, Percepção & Luto Animal
6. A Mente Travada, Perfeccionismo & Dopamina
7. Curiosidade Bruta & O Lado B do Mundo

**Fórmula** (usuário, 2026-12-06): observar algo que todo mundo vê ou sente no dia a dia + explicar o que a ciência descobriu + conectar com o impacto humano e emocional.

## Passos
1. **Ler o canal.** Pilares, fórmula e os últimos vídeos com views.
2. **Buscar provas.** Prova é um vídeo que deu muito certo num canal pequeno do mesmo assunto. Critério:
   - publicado há 7 a 120 dias;
   - views ≥ 3× a mediana do próprio canal;
   - ≥ 100 mil views;
   - canal com menos de 500 mil inscritos.
   - Origem do critério: aulas da Aprilynne, já usadas no canal.
   - Se não achar 3 provas, **dizer isso**. Não baixar o critério sem avisar.
3. **Gerar 3 ideias.** Cada uma parte de uma prova, cai num pilar e tem ângulo próprio. O tema pode ser o mesmo; a narrativa é nossa.
4. **Checar se a narrativa já foi contada.** Buscar em português, espanhol e inglês e ler a legenda dos vídeos mais parecidos. Título parecido é só triagem; quem decide é a leitura.
5. **Mostrar as 3 fichas no chat**, com 1 recomendada e o motivo.
6. **O usuário valida ou questiona.** Com a ideia escolhida, a IA cria `videos/<AAAA-MM-DD-slug>/ideia.md` com a ficha e segue para a embalagem.

## Ficha (formato da saída, uma por ideia)
- **Tema:** o assunto, em uma linha.
- **Pilar:** qual dos 7.
- **Ângulo:** o que este vídeo diz que os outros não dizem.
- **Promessa:** até 3 frases que um desconhecido entende.
- **Emoção e recompensa:** a emoção principal e a cena final que paga a promessa.
- **Prova:** link, canal, views, mediana do canal, inscritos e data de publicação.
- **Narrativa já contada?** Livre / parecida / igual, com os links lidos.
- **Procura e concorrência:** número, fonte e data. Serve para moldar o ângulo, não para eliminar a ideia.

## Regras
- O tema cai num dos 7 pilares.
- Tema conhecido pode; narrativa copiada não.
- Modelar o formato de outro vídeo pode; copiar título, texto ou imagem não.
- Todo número tem fonte e data. Vídeo sem data de publicação não vale como prova.
- Os dados moldam o ângulo; não eliminam a ideia sozinhos (usuário, 2026-12-03).
- No máximo 3 opções, 1 recomendada.

## Bloqueios (nunca)
- Notícia ou assunto do dia (usuário, 2026-12-02).
- Finanças, cripto, mundo corporativo.
- Tom de aula, tutorial ou coach.
- Copiar narrativa, título, texto ou imagem de outro vídeo.

## Checagem para passar à embalagem
Todas precisam ser "sim":
- [ ] O usuário escolheu a ideia no chat.
- [ ] A narrativa não repete vídeo existente (legendas lidas, links na ficha).
- [ ] A promessa cabe em 3 frases.
- [ ] Dá para imaginar um título forte para ela.

## Ferramentas desta etapa
Ficam em `tools/tema/`. Detalhes no `tools.md`.

| Script | Para que serve | Uso |
|---|---|---|
| `analytics.py` | Métricas do nosso canal (YouTube Analytics). O login (OAuth) é clicado pelo usuário. | `login` · `coleta [IDs]` · `mostra ID` |
| `trend_radar.py` | Acha provas: vídeos longos de canais pequenos com muitas views recentes. Salva em `tools/dados/trends/AAAA-MM-DD.json`. É triagem; conferir cada vídeo. | `--days 45 --min-views 100000 -q "consulta"` |
| `supply.py` | Mede quantos vídeos já existem sobre o tema (concorrência). Salva em `tools/dados/supply/<slug>.json`. | `<slug> --regex "..." -q ... [--min-queries 8] [--any-lang] [-n 30]` |
| `unicidade.py` | Triagem de "essa narrativa já foi contada?" pelos títulos em PT, ES e EN. Salva em `tools/dados/unicidade/<slug>.json`. Depois, ler as legendas. | `<slug> --pt ... --es ... --en ... [--regex]` |
| `valida_tema.py` | Mede procura pela amplitude do autocompletar do YouTube. Faixas: ≥ 50 alta, 10–49 média, < 10 baixa (calibrado em 36 vídeos do histórico; acerto AUC 0,68, ou seja, fraco). | `"tema"` |

> Texto antigo desta etapa (radar, rankings de nicho, banco de temas): no git (`tema.md` antes de 2026-12-13) e em `../ai-youtube-channel-arquivo/reorganizacao-2026-12-13/tema-literal.md`.
