# Escolha de estilo por vídeo

Mostra ao usuário os melhores estilos para o tema do vídeo, com imagem, para ele escolher. Entram os estilos aprovados aqui (`studio/estilos/`) e os 99 do Lemo-Opuscar (github.com/lemomo-ai/lemo-opuscar).

## Como fazer (Opus decide a arte, regra 8)
1. Leia o brief do vídeo: tema, ângulo, público e riscos.
2. Rode `python3 studio/escolha-estilo/escolher.py lista`. Sai uma linha por estilo: id, nome, categoria, usos e o que o filme de demonstração faz.
3. Separe uns 15. Olhe as imagens deles antes de fechar a lista: monte uma folha de contato com `media/catalogo/nossos/*.jpg` e `media/catalogo/opuscar/*.jpg` e leia-a. Nome e descrição sozinhos enganam.
4. Escreva `<pasta-do-video>/estilo-ranking.json` em ordem, do melhor para o pior:
   `{"video","tema","contexto","top":[{"id":"nosso:<id>"|"opuscar:<slug>","porque","cuidado"}]}`
   - `porque`: uma frase simples sobre o que o estilo faz por este tema.
   - `cuidado`: o risco. Movimento (nada parado mais de 3 s; recorte sobre foto parada vira "PowerPoint"), tom errado para o tema, licença de foto, conteúdo realista de IA.
   - Sem nota numérica: não há medida por trás dela.
5. Rode `python3 studio/escolha-estilo/escolher.py pagina <json>`. Ele gera a página e imprime o link pelo IP. O usuário responde no chat com o número.

## Quantos mostrar
- **7, provisório.** O número veio do exemplo do usuário em 2026-11-25; não foi medido.
- Calibração: anotar em `ESTADO.md` a posição escolhida em cada vídeo.
  - Se, depois de 5 vídeos, ele nunca passou do 4º, reduzir para 5.
  - Se escolheu o 6º ou o 7º, ou disse "nenhum", subir para 9.

## Se o escolhido for do Opuscar
- Licença (`knowledge/licenses.md`): imagens e filmes são CC BY 4.0 e o código é MIT.
- Os textos de estilo e os prompts deles (`STYLE.md`, `DEMO.md`) são CC BY-NC 4.0 e **não entram na produção**.
- Caminho:
  1. Assistir ao filme deles (link no card).
  2. Escrever o **nosso** `prompt.md` a partir do que se vê, sem copiar o texto deles.
  3. Fazer o teste de 15 s.
  4. Com nota ≥ 7 do usuário, o estilo vira `studio/estilos/<id>/`. Depois disso, entra em `NOSSOS` no `escolher.py` e ganha um quadro em `media/catalogo/nossos/`.
- A página leva o crédito "Lemo-Opuscar, LemoLab, CC BY 4.0".

## Arquivos
- `media/catalogo/opuscar/` guarda `catalog.json` e uma imagem 1280×720 por estilo, baixadas do repositório deles em 2026-11-25.
- `media/catalogo/nossos/<id>.jpg` é um quadro tirado a 55% de cada 15 s aprovado.
- Exemplo real: `channels/pt-br-historia/videos/2026-11-24-gestapo/estilo-ranking.json`.
