# Descrição, tags, hashtags e o pós-publicação (pesquisa de 2026-11-23)

Substitui a parte de descrição de `seo.md`. O horário está em `postagem.md`; o título e a thumbnail estão em `packaging.md`.

## O que o YouTube diz (fonte oficial)
- **Primeiras linhas:** são o que o espectador vê antes de "mais". O YouTube recomenda que elas descrevam o vídeo.
- **Palavras-chave:** escolher **1 ou 2 termos principais** e usá-los no título e na descrição. Cada vídeo precisa ter uma descrição única. O limite é de 5.000 caracteres.
  Fonte: [Ajuda do YouTube, dicas de descrição](https://support.google.com/youtube/answer/12948449?hl=pt-BR).
- **Tags pesam pouco:** o YouTube diz que título, thumbnail e descrição pesam mais na descoberta do que as tags. As tags ajudam quando o termo costuma ser escrito errado. Encher a descrição de palavras-chave viola a política de spam.
  Fonte: [Ajuda do YouTube, tags](https://support.google.com/youtube/answer/146402?hl=pt-BR).
- **Capítulos:**
  - o primeiro começa em `00:00`;
  - no mínimo 3, em ordem;
  - cada um com pelo menos 10 s.

  Fonte: [Ajuda do YouTube, capítulos](https://support.google.com/youtube/answer/9884579?hl=pt-BR).
- **Hashtags:**
  - até 3 aparecem junto do título;
  - acima de 60, o YouTube ignora todas;
  - quanto mais hashtags, menos relevante cada uma fica;
  - hashtag sem relação com o vídeo é proibida.

  Fonte: [Ajuda do YouTube, hashtags](https://support.google.com/youtube/answer/6390658?hl=pt-BR).
- **O que não tem prova:** os números de mercado sobre a descrição ("200 palavras ranqueiam melhor", "a palavra-chave nos primeiros 15 termos sobe 3 posições") vêm de blogs sem método publicado. A descrição ajuda a busca e o contexto, mas quem distribui o vídeo é o clique e a retenção.
  Fontes: [Search Engine Land](https://searchengineland.com/guide/youtube-video-descriptions), [Backlinko](https://backlinko.com/hub/youtube/video-description).
- **Tráfego de fora** (Google, redes) não atrapalha a recomendação. É o que diz o Creator Liaison do YouTube, em reportagem.
  Fonte: [Search Engine Journal](https://www.searchenginejournal.com/does-google-traffic-affect-youtube-recommendations-what-to-know/540280/).

## O que os canais que explodiram fazem
Amostra: os 2 vídeos mais vistos de 11 canais de história em PT-BR que cresceram rápido, 19 vídeos ao todo (`channels/pt-br-historia/competitors.md`). Dados coletados com yt-dlp em 2026-11-23.

| Item | O que se vê |
|---|---|
| **1ª frase** | 18 de 19 abrem com um fato concreto (data, lugar, número) ou com a pergunta do vídeo; o outro abre direto nos capítulos. Nenhum começa com "Neste vídeo". Ex.: "Em 8 de setembro de 1900, a cidade mais rica do Texas desapareceu em poucas horas." (Minutos Finais) |
| **Tamanho** | 120 a 660 palavras; mediana de 259 |
| **Corpo** | Um parágrafo que lista os assuntos do vídeo em ordem, com nomes próprios. É isso que dá as palavras de busca sem empilhar termos. |
| **Hashtags** | 13 de 19 usam. O canal-modelo (Ampulheta) usa 3; os outros, de 5 a 14. |
| **Capítulos** | Só 5 de 19, e entre eles estão os vídeos-tema longos (Ampulheta, Era Humana, Pablo Soncini). |
| **Fontes** | Cerca de metade lista. Os mais caprichados agrupam por tipo (livros, documentos, instituições). |
| **Créditos** | O Ampulheta tem um bloco CRÉDITOS (mapas, sons). |
| **Aviso de IA na descrição** | Só um vídeo tem (Brasil de Outrora), porque usa imagens realistas de pessoas recriadas com IA e cenas dramatizadas. Nenhum canal estilizado faz isso. |
| **Pedido de inscrição** | 5 de 19, uma linha só. |

Modelo mais próximo do nosso: Ampulheta, "SEGUNDA GUERRA MUNDIAL: do primeiro tiro ao último dia" (1,6 mi). A ordem dele é:
1. pergunta;
2. parágrafo com todos os assuntos;
3. redes;
4. CAPÍTULOS;
5. FONTES em grupos;
6. CRÉDITOS;
7. 3 hashtags.

## Regra do Lacre: descrição do vídeo longo
1. **Linhas 1–2 (até cerca de 150 caracteres):** o fato concreto do gancho, com o **termo principal do título** escrito por extenso (ex.: "Guerra do Vietnã"). Sem "Neste vídeo", sem adjetivo vazio, sem revelar a resposta que o título promete.
2. **Parágrafo de assuntos (2–4 frases):** o que o vídeo percorre, em ordem, com nomes, datas e lugares. Cada item já está no roteiro e em `sources.md`.
3. **CAPÍTULOS:** os tempos reais do filme (regras oficiais acima).
4. **FONTES:** as principais, com link, agrupadas (documentos, arquivos, pesquisa), tiradas de `sources.md`.
5. **CRÉDITOS:** só o que a licença exige (música com atribuição, foto que pede crédito).
6. **Links do canal**, quando existirem: playlist da série e 1 vídeo relacionado.
7. **3 hashtags no fim:** o tema, o recorte do canal e o formato (ex.: `#guerradovietnã #históriadobrasil #documentário`).
8. **Proibido:**
   - frase de aviso de IA (o aviso é a marcação do upload, ver `policies-ai.md`);
   - empilhar palavras-chave;
   - pedido de inscrição longo;
   - texto genérico que serviria para qualquer vídeo.
9. **Tags:** de 5 a 15. Termo principal, variações e grafias erradas comuns (ex.: "guerra do vietna" sem til).
10. Passar em `python3 pipeline/validate/slop_check.py` antes do upload.

## Depois de publicar (prática de mercado, sem estudo controlado)
Não achei estudo que isole o efeito de comentário fixado, tela final ou post na comunidade. É prática comum e custa pouco. Fontes: [Search Engine Land, hashtags](https://searchengineland.com/guide/youtube-hashtags), [Entrepreneur](https://www.entrepreneur.com/building-a-business/run-your-business/3-native-youtube-seo-tools-most-creators-dont-leverage), [Backlinko, fatores de ranking](https://backlinko.com/youtube-ranking-factors) (correlação entre número de comentários e posição, não causa).
1. **Comentário fixado:** uma pergunta ligada ao vídeo, que convide a responder. Não pode ser genérica.
2. **Tela final (últimos 5–20 s):** 1 vídeo ou a playlist, mais o botão de inscrição, quando o canal tiver outro vídeo.
3. **Cards:** de 1 a 2, nos pontos de queda prevista (`structure.md`), quando houver vídeo relacionado.
4. **Post na comunidade e Short derivado** logo depois da publicação (`knowledge/shorts.md`). Os guias falam nas primeiras horas, sem prova de efeito.
5. **24 h depois:** ler CTR e retenção (skill `canal` §2). Mexer na embalagem só com dado.
