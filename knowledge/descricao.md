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
Amostra: os 2 vídeos mais vistos de 11 canais de história em PT-BR que cresceram rápido, 19 vídeos ao todo (`../ai-youtube-channel-arquivo/repo-arquivo/canais-2026-12-07/pt-br-historia/competitors.md`). Dados coletados com yt-dlp em 2026-11-23.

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
1. **1ª linha:** começar com o termo exato que o público digita na busca (ref: CUft-1LV34Y 9:25; YouTube Help answer/12948449).
2. **CAPÍTULOS:** os tempos reais do filme, nomeando os capítulos com termos pesquisáveis do tema (ref: CUft-1LV34Y 10:18; YouTube Help answer/9884579).
3. **FONTES:** as principais, com link, agrupadas (documentos, arquivos, pesquisa), tiradas de `sources.md` (ref: SXN9SMLWLzw 49:32).
4. Passar em `python3 pipeline/validate/slop_check.py` antes do upload (usuário, 2026-11-19).

## Depois de publicar
1. **Comentários:** pedir um comentário específico (pergunta aberta ou sugestão de próximo tema) no fim do vídeo e responder nas primeiras 3 h — respostas ficam com o usuário (ref: SXN9SMLWLzw 102:39; 6YiBI17oICI 16:40).
2. **Tela final (últimos 5–20 s):** 1 vídeo ou a playlist, mais o botão de inscrição, quando o canal tiver outro vídeo (ref: SXN9SMLWLzw 115:20; EBMhiweVN2E 8:26).
3. **Aba Comunidade e Shorts derivados:** 1 post na Comunidade por vídeo (quando liberada, aprovado pelo usuário) e Shorts derivados conforme a cadência aprovada em `knowledge/shorts.md` (ref: oGjHGcmHin4 8:20; n5upxXteYuY 14:57; usuário, 2026-11-23).
4. **3 h e 24 h depois:** às 3 h, só observar CTR e impressões contra o típico da série (ref: iUNQyMGAx8s 7:30); a partir de 24 h, ler CTR e retenção (skill `canal` §2) e mexer na embalagem só com dado, uma variável por vez (ref: cF0wTWOQE1s 5:43, 6:16, 7:19; 2g6hbhclpKo).
