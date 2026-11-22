# Deconstructed: "How the Colosseum Actually Worked"

- **Vídeo:** canal Deconstructed, ~9,8 mi de views, 16 min 51 s, 156 palavras/min. https://www.youtube.com/watch?v=bmvxRMYxlhE
- **Análise:** `media/reference/ref-blender/`, 2026-11-22.

## Números (medidos)
- 93 tomadas; mediana de 5,2 s, média de 10,9 s (há voos longos); 5,5 cortes/min.
- No olho, praticamente nenhum quadro fica parado: a câmera está sempre voando.

## O que acontece na tela
- **3D realista (Blender) com câmera em voo contínuo.** O plano abre do lado de fora do Coliseu, se aproxima da fachada, entra na arena, **mergulha por um alçapão** e percorre o subterrâneo (elevadores, jaulas, corredores). A câmera explica o mecanismo.
- **Explicação visual em cima do 3D:** medidas desenhadas na maquete ("48 m"), uma Estátua da Liberdade surge ao lado para dar escala, a arena se enche de água (naumaquia).
- **Pessoas e animais pequenos**, animados de longe (gladiador e leão). Nunca há rosto de perto, o que evita animação difícil.
- **Texto mínimo:** só rótulo de lugar ("COLOSSEUM") e medidas.

## Gancho (0–60 s)
Voo de estabelecimento sobre o Coliseu, logo entra num mistério físico ("o que havia embaixo da arena?") e a câmera literalmente desce para responder. Promessa visual imediata.

## Técnicas reaproveitáveis
- **A câmera conta a história:** cada pergunta da narração vira um movimento (entrar, descer, atravessar, comparar escala).
- Comparação de escala com objeto conhecido.
- Gente de longe (sem animação de rosto ou passada de perto).
- Para nós, isso é o **low-poly em three.js**: mesmo princípio, estilo mais simples, custo zero, na GPU.

## O que não dá
- O realismo do Blender exige modelagem e render pesados. O low-poly mantém o princípio (voo contínuo por um mundo 3D) com custo viável.
