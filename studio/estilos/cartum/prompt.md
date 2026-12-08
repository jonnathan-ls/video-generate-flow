# Cartum sobre mapa: prompt do estilo (nosso, 2026-12-02)

Texto escrito pelo Claude (Opus) depois de assistir ao filme "One Piece of Paper" (Lemo-Opuscar, LemoLab: https://lemomo-ai.github.io/lemo-opuscar-films/comic-history.mp4). Tudo aqui é feito por código nosso em three.js.

## A ideia em uma frase
A história vira uma **mesa de cartógrafo**: um mapa político antigo, pintado em aquarela sobre papel, onde bonecos de papel e feltro (os cartolas da briga) gesticulam, carimbam, recortam e empurram pedaços do mapa, enquanto a câmera desliza o tempo todo sobre o papel.

## Mundo e material
- **Tudo é papel físico sob luz de mesa.** Fibra do papel visível, bordas levemente irregulares, sombra curta e macia de cada camada sobre a de baixo (camadas a 2–6 mm de altura real). Nada é plano de computador: cada peça tem espessura, borda clara e sombra.
- **Mapa:** contornos reais de países (Natural Earth, domínio público), preenchidos em aquarela lavada e dessaturada: ocre, verde-sálvia, rosa-velho, azul-acinzentado. A tinta escorre um pouco além da linha e tem manchas de pigmento mais escuro na borda (efeito de aquarela que seca). Oceano em azul-papel com hachura fina de linhas paralelas perto da costa.
- **Letreiros do mapa:** serifa antiga, caixa alta, letras espaçadas (ex.: B R A S I L, O C E A N O  A T L Â N T I C O), cor de tinta marrom-escura, levemente desbotada. Fontes OFL (IM FELL English SC ou Old Standard TT).
- **Acessórios de cartógrafo:** rosa dos ventos desenhada a tinta, barra de escala, linhas de rota tracejadas a lápis vermelho, alfinetes de cabeça colorida, pedaços de fita crepe amarelada segurando cartões.
- **Cartão de data:** um cartão de papel creme preso com fita no canto superior esquerdo, com a data em serifa grossa (ex.: JULHO · 1936). Entra caindo e sendo "colado" (pequeno quique + som de fita).
- **Luz:** uma luz quente de luminária de mesa vinda de cima e da esquerda, sombras suaves; vinheta muito leve só nos cantos (o usuário rejeita vinheta pesada).
- **Mesa até o horizonte:** o mapa ocupa todo o quadro; quando a câmera sobe, aparece a borda do papel sobre madeira escura e outros papéis espalhados (nunca fundo vazio).

## Bonecos (o coração do estilo)
- **Recorte de feltro e papel**, desenhados por código: cada parte (cabeça, tronco, braço superior, antebraço, mão, chapéu) é uma peça separada com contorno escuro grosso (3–4 px a 1080p), textura de feltro (ruído fino) e sombra curta sobre o mapa. Nenhuma imagem gerada por IA.
- **Articulados como marionete de papel:** ombro, cotovelo, cabeça e boca giram em pinos; a boca abre e fecha em 2–3 formas. Os gestos são poucos e claros: braços cruzados, dedo apontando, punho na mesa, carimbo batendo, chapéu levantando de raiva.
- **Proporção de cartum:** cabeça grande (1/3 do corpo), corpo curto, terno escuro, cartola ou chapéu-coco. Expressão marcada pelas sobrancelhas (bravo, presunçoso, assustado).
- **Quem pode ser caricatura:** só **cartolas genéricos**, identificados por uma faixa ou plaquinha com o nome da entidade (ex.: CBD, COB). Nunca o rosto de uma pessoa real. **Nunca caricatura de atleta, de Getúlio Vargas, de Hitler nem de qualquer figura histórica real.** Figura real aparece só como foto de arquivo dentro de um porta-retrato de papel.
- **Atletas:** silhuetas simples de papel, sem rosto, em cores sóbrias, com mala ou remo; postura conta a emoção (ombros caídos, esperando). Nunca cômicos.
- **Balões de fala:** papel branco recortado, contorno preto, letras de cartum em caixa alta (fonte OFL Lilita One ou Bangers). **Balão nunca põe na boca de alguém uma frase que a fonte não registra.** Só sinais (!, ?, !!), onomatopeia (TUM!, CRAC) ou palavra do próprio fato já narrado (ex.: NEGADO no carimbo).

## Ações de papel (é o que faz o estilo andar)
- **Carimbo:** um carimbo de borracha desce, bate (o papel afunda 1 mm, tinta vermelha aparece com falhas de borracha), sobe. Som seco + leve tremida da câmera.
- **Recorte:** tesoura corta uma região do mapa ao longo da fronteira; a peça descola, levanta com sombra maior e é arrastada por uma mão de luva.
- **Rasgo:** papel rasga com borda fibrosa branca.
- **Rota:** linha tracejada vermelha se desenha a lápis enquanto um barquinho de papel dobrado (origami) navega por ela, balançando sobre a hachura do mar.
- **Peças que entram:** caem do alto girando um pouco e assentam com pequeno quique (0,4–0,5 s); saem sendo puxadas para fora do quadro em 0,25 s.
- **Divisão em quadros (opcional):** um retângulo de papel com borda branca abre no canto como "janela de quadrinho" para mostrar um detalhe (documento, carimbo), enquanto o mapa segue vivo atrás.

## Câmera (contra o "PowerPoint")
- **A câmera nunca para.** Ela é uma câmera física sobre a mesa: desliza, desce e sobe, inclina 10–25° em relação ao mapa (perspectiva rasa, a mesa some ao fundo), com foco raso leve (fundo e borda do mapa suaves).
- Movimentos de 1,5–3,5 s encadeados por `K.path` (sem frear em cada ponto); uma deriva lenta somada por baixo, sempre.
- Viagens geográficas são **contínuas**: do Brasil à Europa a câmera atravessa o Atlântico seguindo a rota, nunca corte seco.
- Um protagonista por vez: enquanto o boneco fala, o mapa só respira; quando a ação é do mapa (recorte, rota), os bonecos ficam parados na periferia.

## Som (parte da cena)
Papel e mesa: folhas deslizando, fita crepe, carimbo de borracha (batida seca + estalo), tesoura cortando papel, rasgo, lápis riscando, alfinete entrando em cortiça, quique de cartão, barquinho de papel (mar suave por baixo enquanto ele navega), murmúrio abafado de multidão só como ambiente distante. Boca do boneco: sem voz inventada; só um "hmpf" de foley ou o gesto com som de feltro. Música: piano ou cordas leves de época. Cada ação visível soa no tempo da imagem (skill `audio`).

## Proibido
- Suástica ou símbolo nazista desenhado (só dentro de foto de arquivo, com contexto).
- Caricatura de pessoa real, atleta, Vargas, Hitler.
- Fala inventada em balão.
- Fundo vazio, peça plana sem sombra, câmera parada, texto parado por mais de 3 s.
- Paleta saturada de desenho infantil; o tom é de jornal antigo e aquarela gasta.
- Imagem gerada por IA para os bonecos ou o mapa.
