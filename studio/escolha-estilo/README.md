# Escolha de estilo por vídeo

Mostra ao usuário os melhores estilos para o roteiro aprovado e as cenas reais do vídeo (etapa 3, quando o `brief.md` ainda não tem `estilo:`, depois do roteiro e antes do mapa de cenas e da 1ª parte do vídeo; usuário, 2026-12-04, 2026-12-05, 2026-12-06), com imagem, para ele escolher. Entram os estilos aprovados aqui (`studio/estilos/`) e os 99 do Lemo-Opuscar (github.com/lemomo-ai/lemo-opuscar).

## Como fazer (Opus decide a arte — usuário, 2026-11-20, 2026-12-03)
1. Leia **todas as decisões anteriores do vídeo** antes de abrir a lista (usuário, 2026-12-04):
   - `script.md` (roteiro aprovado, protagonista e cenas reais — usuário, 2026-12-04);
   - `packaging.md` (título escolhido e conceito visual da thumb: foco principal, composição, cores e emoção — ref: 5zu8s38ZwtQ 0:47; eRWyf-oDdCI 3:50, 4:32; igk3kvNQRVQ 12:10);
   - `research.md` (`## Modelo identificado` com capas do nicho, `## Referências estruturais` com comentários/expectativas do público e `## Lacunas e ângulo` — ref: -G34rwQFWcI 6:52; SXN9SMLWLzw 17:42; 0TolBiTrUg4 22:32);
   - `brief.md` (tema, ângulo, emoção principal e riscos — ref: 4wMc7C1vVeo 1:05, 2:02) e seções "Direção do vídeo" e "Público" do `brief.md` (persona, identidade e diferencial 3D — ref: iUNQyMGAx8s 11:57; BSx1r5kj_OE 10:32; 659t-D3e0Z0 6:37).
2. Rode `python3 studio/escolha-estilo/escolher.py lista`. Sai uma linha por estilo: id, nome, categoria, usos e o que o filme de demonstração faz.
3. **Avalie todos** (usuário, 2026-12-02: «dado todos os estilos… isso deveria fazer parte do flow»). Nada de pré-lista de 15.
   - Olhe a imagem de **cada** estilo (folhas de contato de `media/catalogo/nossos/*.jpg` e `media/catalogo/opuscar/*.jpg`). Nome e descrição sozinhos enganam.
   - **Coerência com a thumb e a 1ª cena (eliminatório):** o estilo precisa conseguir entregar a 1ª cena = promessa visual da thumb de `packaging.md` (mesmo foco/protagonista, clima e leitura imediata sem som em 0–5 s), sem ficar parado nela (ref: 5zu8s38ZwtQ 0:47; eRWyf-oDdCI 3:50, 4:32; TOHQXdCAo5k 2:08; 5wvmDSMH9AM 10:35; 4wMc7C1vVeo 12:36; igk3kvNQRVQ 12:10).
   - **Protagonista em cena e variedade visual do roteiro:** o estilo precisa manter o protagonista do roteiro em cena (nunca trocá-lo por gráficos/mapas abstratos quando o roteiro e os comentários de `research.md` pedem o sujeito vivo em foco — ref: 4wMc7C1vVeo 13:25; knowledge/referencias/externas/history-in-bold-mussolini.md), sustentar a variedade de planos/escalas e emoções do roteiro (close íntimo + plano aberto para explicação complexa — ref: PIjeg7mAF4g 6:57, 7:49, 17:55; 4wMc7C1vVeo 21:01; JrtiBIx59do 13:51), respeitar o clima emocional (ref: o4yf_v6vBDA 8:34; 1S0mNJ9Mskc 5:14) e sustentar a USP visual 3D já nos 30 s iniciais (ref: eRWyf-oDdCI 13:34, 21:58).
   - Avalie o movimento **com o material que este vídeo tem**, não com o da demonstração: estilo que na demo se move por filme e aqui teria só foto parada vira "PowerPoint" e não serve (usuário, 2026-11-22, 2026-12-02).
   - **Custo não ordena** (usuário, 2026-12-02: «não deve tomar vieses… porque tá aprovado no canal»): "pronto" ou "novo" aparece só como informação.
   - Grave `<pasta-do-video>/estilo-avaliacao.md` com todos (hoje 110), justificando eliminações e ordenação (usuário, 2026-12-02).
   - No ranking, campo opcional `nome` (português) para a página; o `cuidado` de quem põe foto real na cena avisa do risco de "PowerPoint" (usuário, 2026-11-22). Exemplo real: `videos/2026-12-02-brasil-berlim-1936/estilo-avaliacao.md`.
4. Escreva `<pasta-do-video>/estilo-ranking.json` em ordem, do melhor para o pior:
   `{"video","tema","contexto","top":[{"id":"nosso:<id>"|"opuscar:<slug>","porque","cuidado"}]}`
   - `porque`: uma frase simples citando **como o estilo entrega a cena da thumb (1ª cena)** e mantém o protagonista e as cenas reais do roteiro em foco (ref: 5zu8s38ZwtQ 0:47; igk3kvNQRVQ 12:10; usuário, 2026-12-04).
   - `cuidado`: o risco — movimento (nada parado mais de 3 s; recorte sobre foto parada vira "PowerPoint" — usuário, 2026-11-19, 2026-11-22), desalinhamento com o protagonista/thumb ou incapacidade de close emocional (ref: igk3kvNQRVQ 12:10; PIjeg7mAF4g 17:55), tom errado para o tema.
5. Rode `python3 studio/escolha-estilo/escolher.py pagina <json>`. Ele gera a página e imprime o link pelo IP. O usuário responde no chat com o número.

## Se o escolhido for do Opuscar
- Caminho:
  1. Assistir ao filme deles (link no card).
  2. Adaptar/escrever o `prompt.md` do estilo para o nosso fluxo.
  3. Validar o estilo diretamente na **1ª parte real do vídeo** (1º bloco do roteiro aprovado, já com mapa de cenas e todas as técnicas — não existe mais etapa isolada de 15 s; usuário, 2026-12-05: "tira essa porra dessa etapa de 15 segundos. O ponto é o primeiro render de visualização já é tipo a primeira parte do vídeo em si").
  4. Após aprovação do usuário, o estilo vira `studio/estilos/<id>/`, entra em `NOSSOS` no `escolher.py` e ganha um quadro em `media/catalogo/nossos/`.

## Arquivos
- `media/catalogo/opuscar/` guarda `catalog.json` e uma imagem 1280×720 por estilo, baixadas do repositório deles em 2026-11-25.
- `media/catalogo/nossos/<id>.jpg` é um quadro tirado a 55% de cada 15 s aprovado.
- Exemplo real: `videos/2026-11-24-gestapo/estilo-ranking.json`.
