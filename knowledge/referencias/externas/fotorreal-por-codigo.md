# Fotorreal por código (referência de estilo)

Analisado em 2026-11-24. Material bruto em `../ai-youtube-channel-arquivo/lab/ref-fotorreal/`: o vídeo, a transcrição local, a folha de contato e os dois repositórios.

## Fontes
- **Vídeo:** "Claude Can Now Create Photorealistic Videos (With Only Code)", canal Moritz | AI Systems, 18/11/2026. https://youtu.be/3utcgqnRMH0
- **Repositório do aspirador:** https://github.com/moritzkremb/robovac-pov (`PROMPT.md`, `README.md`).
- **Repositório do gato no jardim:** https://github.com/BubbleBrainBB/awesome-fable-5.2 (pasta `cat-garden`: README, `qc_report.txt`, `audio_report.txt`).

## O que o vídeo mostra
- **Dois filmes feitos só com código**, sem modelo de vídeo de IA, sem assets baixados e sem programa 3D. Um é o ponto de vista de um gato num jardim; o outro, de um aspirador-robô numa sala.
- **Custo medido pelo autor:**
  - o Claude trabalhou "just over two hours" (pouco mais de 2 horas);
  - o render levou cerca de 3 h num M4 Max e 62 min em outra máquina;
  - o filme tem 1.590 quadros;
  - são 36 raios por pixel, o que dá cerca de 75 milhões de caminhos de luz por quadro (transcrição, 2:37–10:38).
- **A tese:** quem faz parecer real é a luz. Ela é calculada por *path tracing*, uma técnica que segue raios de luz quicando pela cena, como num filme de animação.
- **Limite, segundo o próprio vídeo:** funciona com objetos, lugares e câmera; é fraco com rosto, gente e cena muito agitada. Tem a vantagem de ser editável e consistente, coisa que o vídeo de IA não tem.

## O que ensina (princípios gerais)
1. **Luz antes de detalhe.**
   - O público decide se é "real" pela luz e pelo jeito da câmera, muito antes de olhar o objeto. A frase está no `PROMPT.md` do aspirador.
   - Sol baixo, sombra de borda macia, luz do céu e luz rebatida do chão. A luz rebatida é o que deixa o lugar com cara de fotografado.
2. **A câmera é um aparelho, não um ponto de vista.** O que entra:
   - distorção de lente grande-angular e profundidade de campo;
   - obturador de 180°, que borra o movimento;
   - exposição automática que demora a se ajustar entre sol e sombra;
   - foco automático que hesita;
   - brilho em volta do que é claro;
   - um pouco de aberração cromática (borda colorida), vinheta e granulação maior no escuro.
3. **Movimento herdado de um corpo físico.**
   - A câmera está presa a alguém ou a alguma coisa (gato, robô, operador, drone).
   - A aceleração é limitada, há vibração, tranco em degrau e parada brusca na batida.
4. **Geometria em escala real e com variação.**
   - Medidas em metros; toda aresta chanfrada (*bevel*).
   - Nenhum objeto repetido igual.
   - Detalhe fino onde a câmera chega perto (fibras do tapete a poucos centímetros).
5. **Materiais procedurais:** gerados por fórmula, como veio de madeira, tecido, tinta com textura e folha que deixa a luz passar.
6. **Som nasce da mesma simulação.**
   - A simulação exporta uma linha do tempo de eventos, e cada som sai dessa linha.
   - O som muda com o ambiente (fica abafado embaixo do sofá).
   - O microfone está no corpo que carrega a câmera.
7. **Processo de qualidade:**
   - stills ao longo de todo o caminho, revisados antes do render;
   - visões de depuração (só cor, só normais, só luz direta, só luz indireta) em vez de chute;
   - render em pedaços retomáveis;
   - no fim: folha de contato, ffprobe, detecção de quadro preto ou congelado e medição de volume;
   - relatório honesto, dizendo o que não foi conferido e o que ainda parece falso.

## O que nosso teste no Blender mostrou (2026-11-24, Saigon 15 s)
- **Funcionou:**
  - silhueta contra o sol (o helicóptero no telhado);
  - sombras de grade no chão;
  - céu fotografado de domínio público (Poly Haven, CC0);
  - desfoque de movimento e de foco.
- **Continuou com cara de 3D:**
  - objeto pequeno feito de caixas e cilindros (fuzil, tanque);
  - árvore de partículas;
  - prédio ao fundo sem detalhe.
- **Lição:** com primitivas, a luz sozinha não salva o objeto em primeiro plano. Ou o objeto principal ganha modelagem de verdade (ou um modelo CC0), ou o enquadramento o deixa em silhueta, contra a luz ou desfocado.
- **Custo medido:** 15 s em 1920×1080 com 48 amostras levaram 35 min de render na RTX 3060 Laptop (2,9 s por quadro no telhado, 7,2 s no portão com árvores). O tempo de montagem da cena pelo Claude não foi cronometrado. Os tempos estão em `../ai-youtube-channel-arquivo/lab/blender-saigon/tempos_render.txt`.

## Técnicas de render de cinema (pesquisa de 2026-11-24)
Cada item traz a fonte. O que vem do manual do Blender é oficial; o resto é prática de mercado.

| Técnica | O que fazer | Fonte |
|---|---|---|
| **Cor em espaço linear + AgX** | Renderizar em cor linear e converter com AgX. O Filmic está obsoleto. O AgX guarda 16,5 stops de faixa e tira a saturação do que estoura, como o filme faz. | [Manual do Blender, gestão de cor](https://docs.blender.org/manual/en/4.5/render/color_management.html) |
| **Exposição em stops** | Ajustar o brilho pela exposição (saída = render × 2^exposição), e não mexendo na força das luzes uma a uma. | mesmo manual |
| **Céu físico** | Sky Texture "Multiple Scattering": o modelo mais preciso, com o sol separado (tamanho e intensidade). Vem muito claro, então baixar a exposição. Alternativa: HDRI fotografado CC0. | [Manual, Sky Texture](https://docs.blender.org/manual/en/latest/render/shader_nodes/textures/sky.html) |
| **Névoa de verdade** | Um cubo com Principled Volume envolvendo a cena. O volume no mundo anula o céu e o sol. É mais caro que a névoa por profundidade (passe Mist) que usamos. | [Manual, Principled Volume](https://docs.blender.org/manual/en/latest/render/shader_nodes/shader/volume_principled.html) |
| **Ruído sem pontos brilhantes** | Limitar (clamp) a luz indireta mais que a direta, desligar as cáusticas e usar Filter Glossy. Tudo isso troca um pouco de precisão por menos ruído. Denoiser OIDN com os passes de apoio. | [Manual, Light Paths](https://docs.blender.org/manual/en/latest/render/cycles/render_settings/light_paths.html), [Reducing Noise](https://docs.blender.org/manual/en/latest/render/cycles/optimizations/reducing_noise.html), [Sampling](https://docs.blender.org/manual/en/5.2/render/cycles/render_settings/sampling.html) |
| **Cor de material dentro da faixa real** | Albedo (cor sem luz) de não metal entre cerca de 0,04 (carvão) e 0,8 (tinta branca, neve), em linear. A Unity trata abaixo de 0,2 ou acima de 0,8 como suspeito para superfície pintada. Não metal reflete de 2% a 5% de frente (IOR em torno de 1,5). | [Unity, materiais críveis](https://docs.unity3d.com/2020.2/Documentation/Manual/BestPracticeMakingBelievableVisuals5.html); tabela compilada sem garantia ([CSDN](https://blog.csdn.net/cubesky/article/details/106095521)) |
| **Defeitos de câmera com moderação** | Grão mais forte no escuro do que no claro, aplicado depois do tone mapping. Aberração cromática e lens flare em excesso denunciam CG; bloom forte sugere lente ruim. | [Unity, pós-processamento](https://docs.unity3d.com/ru/2021.1/Manual/BestPracticeMakingBelievableVisuals8.html), [Blender Studio, Tears of Steel](https://mango.blender.org/artwork/make-stuff-more-real/), [Creative Bloq](https://www.creativebloq.com/cinema-4d/core-skills-camera-lens-effects-101413351) |
| **Imperfeição de operador** | Câmera na mão, foco que erra um pouco, sujeira na lente, leve oscilação de quadro (gate weave) e tremulação de brilho. | [RedShark News](https://www.redsharknews.com/post-vfx/item/4784-can-you-create-perfection-with-imperfection?hs_amp=true), [Unreal, efeitos de pós](https://dev.epicgames.com/documentation/unreal-engine/post-process-effects-in-unreal-engine?lang=en-US) |

**O que já aplicamos no teste:** AgX, HDRI CC0, sol mirado, denoiser, desfoque de movimento e de foco, câmera na mão.

**O que ainda não testamos (hipótese, não medido):** volume real em vez da névoa por profundidade; céu Multiple Scattering; conferir o albedo de cada material; grão só nas sombras; aberração cromática mais fraca (a nossa está em 0,012).

## Prompt de estilo (preencher os colchetes)

> Faça um trecho de [DURAÇÃO] para um documentário de história, sobre [TEMA/CENA], que pareça filmagem real e seja feito inteiro com código (Blender + Python, render Cycles na GPU). Narração e tempos de cada batida: [TEXTO E TEMPOS].
>
> **O que torna real (gastar o esforço aqui):**
> - **Luz:** path tracing, sol baixo e mirado em relação à câmera (contraluz ou lateral), céu fotografado CC0, luz rebatida.
> - **Câmera física:** lente com distorção, profundidade de campo, obturador de 180°, foco que hesita. Cor em linear + AgX, brilho ajustado pela exposição em stops.
> - **Defeitos com moderação:** grão mais forte nas sombras, depois do tone mapping; aberração cromática, brilho e flare quase invisíveis (em excesso, denunciam CG).
> - **Atmosfera:** céu físico (Multiple Scattering) ou HDRI fotografado; névoa por volume que envolve a cena quando houver distância.
> - **Materiais com cor real:** albedo de não metal entre 0,04 e 0,8 (linear); nada de branco puro nem preto puro.
> - **Ruído limpo:** limitar a luz indireta, cáusticas desligadas, denoiser com os passes de apoio.
> - **Movimento de um corpo:** operador na mão, drone ou câmera presa num veículo. Aceleração limitada, tremor, tranco no impacto.
> - **Escala real e variação:** bevel em tudo, nada repetido, sujeira e desgaste em toda superfície. Texturas escaneadas CC0 (Poly Haven, ambientCG).
> - **O objeto que enche o quadro** recebe modelagem detalhada (ou modelo CC0). O resto pode ser simples, desde que fique em silhueta, contra a luz, na névoa ou fora de foco.
> - **Som** a partir de uma lista de eventos exportada pela própria cena (pancada, motor, metal), sincronizado com a imagem.
>
> **Regras:**
> - sem pessoas visíveis, rostos ou mãos;
> - época correta;
> - sem violência gráfica;
> - no máximo 6 palavras na tela;
> - só fatos da narração;
>
> **Como trabalhar:**
> - stills de cada tomada em meia resolução, revisados antes do render;
> - consertar o que parece falso e olhar de novo;
> - render em pedaços retomáveis;
> - no fim: folha de contato, `render_check` e um relatório honesto do que ainda parece 3D.

## Onde serve no canal (hipótese, não medido)
- **Bom para:** lugares, máquinas e objetos de época (telhado, portão, armas no chão), em planos curtos.
- **Fraco para:** gente e multidão. Pelas regras do canal, conteúdo realista de evento real pede a marcação de conteúdo sintético no upload (`CLAUDE.md`, regra 7).
