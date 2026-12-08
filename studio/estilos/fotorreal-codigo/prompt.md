# Fotorreal em código — three.js na GPU (referência de estilo)

Adaptado em 2026-12-04 do prompt completo `studio/estilos/fotorreal/prompt.md` (analisado em 2026-11-24; material bruto em `../ai-youtube-channel-arquivo/lab/ref-fotorreal/`) para renderização fotorrealista em código com **three.js na GPU** (`Chrome --use-angle=vulkan` + `h264_nvenc`). Aprovado pelo usuário em 2026-12-04 (*"vamos seguir nesse estilo inteiro ... pra mim tá bom ... prossigamos com ela, incluindo o aprimoramento das técnicas, qualidade total no fluxo"*), com a diretriz anterior sobre pelagem (*"não precisa ser tão fotorrealista, por exemplo, a questão de pelo"* — sem pelo fio a fio).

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
- **A tese:** quem faz parecer real é a luz. Ela é calculada por transporte físico de luz (iluminação global / luz rebatida por GPU em three.js — `SSGI` em espaço de tela, `LightProbe` / `PMREM` HDRI e acumulação multi-amostra de sombras de área, oclusão de domo e profundidade de campo óptica), como num filme de animação.
- **Limite, segundo o próprio vídeo:** funciona com objetos, lugares, animais em modelo 3D e câmera; é fraco com rosto humano, gente em close e cena muito agitada (humanos entram em silhueta desfocada ou fora de foco). Tem a vantagem de ser editável, rápido na GPU e consistente, coisa que o vídeo de IA não tem.

## O que ensina (princípios gerais)
1. **Luz antes de detalhe.**
   - O público decide se é "real" pela luz e pelo jeito da câmera, muito antes de olhar o objeto. A frase está no `PROMPT.md` do aspirador.
   - Sol baixo, sombra de borda macia (`K.sun` / `K.spot` com `soft` > 0 acumulados na GPU), luz do céu (`PMREM` HDRI + `K.skyLight` com oclusão física de domo) e luz rebatida do chão e das paredes (`LightProbe` / `SSGI` em GPU). A luz rebatida é o que deixa o lugar com cara de fotografado.
2. **A câmera é um aparelho, não um ponto de vista.** O que entra:
   - distorção óptica sutil de lente e profundidade de campo óptica real por abertura de lente (`K.focus` com deslocamento estratificado na abertura em `stage.js`, gerando bokeh limpo sem degraus);
   - obturador de 180° (`shutter: 0.5`), que borra o movimento na acumulação temporal;
   - exposição controlada que acompanha a transição entre luz e sombra;
   - foco que acompanha o assunto ou muda de plano com hesitação natural;
   - brilho (*bloom* HDR multi-nível com limiar alto) em volta do que é claro;
   - um pouco de aberração cromática (borda colorida mínima), vinheta e granulação maior no escuro (aplicada depois do tone mapping).
3. **Câmera viajando contínua (prevalece a régua das referências do usuário).**
   - A câmera está presa a um corpo físico (operador em movimento, grua/trilho contínuo, drone/travelling) e **viaja continuamente** através da cena — entrando, descendo, contornando ou atravessando o espaço para contar cada ideia, sem frear a velocidade a zero nas pontas de cada plano nem cair em deslocamento tímido (ref: `knowledge/referencias/externas/ampulheta-segunda-guerra.md:12,21`; `knowledge/referencias/externas/deconstructed-coliseu.md:11,20`; medição em `knowledge/referencias/medicoes/auditoria-tecnicas-2026-12-04.md` §2: câmera lenta deu 1,69 %/s; usuário, 2026-12-05: *"A animação tá muito lerda. Não traz uma animação boa ... de produção de vídeo ... você só fez o vídeo em cima da narrativa, sem aplicar técnica nenhuma"*).
   - O fluxo de câmera e cena precisa bater a régua medida das referências (`pipeline/validate/movimento_check.py`: fluxo total ≥ 9,04 %/s da Ampulheta / rumo aos 12,28 %/s do Coliseu, piso por plano ≥ 3,10 %/s, zero plano parado), somado a respiração/vibração de operador e tranco em impacto (ref: `knowledge/referencias/externas/fotorreal-por-codigo.md:31,75`; `estilo/SKILL.md:29,45`; usuário, 2026-11-22, 2026-12-05).
4. **Geometria em escala real e com variação.**
   - Medidas em metros; toda aresta chanfrada (`K.roundedBox` / *bevel*).
   - Nenhum objeto repetido igual.
   - Detalhe fino onde a câmera chega perto (fibras do tapete, micro-normal procedural de pelo curto, córnea úmida e focinho úmido no close do cão).
5. **Materiais procedurais e PBR escaneados:** gerados por fórmula em shader (`onBeforeCompile` / `K.canvasTex`) ou texturas PBR escaneadas (Poly Haven): veio de madeira, tecido com `sheen`, reboco com normal/roughness/AO, pelagem curta com variação de manchas e micro-normal procedural (sem pelo fio a fio), pele/orelha com translucidez aproximada (*wrap/backlit SSS*) e córnea refrativa (`MeshPhysicalMaterial` com `clearcoat` e `ior`).
6. **Som nasce da mesma simulação.**
   - A cena exporta uma linha do tempo de eventos (`events.json` + `lib/sound.js`, trocando timbre com Earshot quando aplicável), e cada som sai dessa linha.
   - O som muda com o ambiente (sala fechada, corredor, proximidade).
   - O microfone acompanha a perspectiva da câmera e da ação.
7. **Processo de qualidade:**
   - stills ao longo de todo o caminho (`--stills`), revisados no olho antes do render final;
   - inspeção dirigida dos elementos críticos (luz direta, luz rebatida/GI, contato de sombra, bokeh nos pontos claros, expressão do protagonista) em vez de chute;
   - render na GPU em pedaços retomáveis (`--from` / `--to`) com `Chrome --use-angle=vulkan` + `h264_nvenc`;
   - no fim: folha de contato, `ffprobe`, `render_check.py`, `fx_check.py`, detecção de quadro preto ou congelado e medição de volume;
   - relatório honesto, dizendo o que não foi conferido e o que ainda parece falso.

## O que nossos testes mostraram (Blender 2026-11-24 e three.js 2026-12-04)
- **Funcionou no teste Blender (Saigon 15 s) e foi trazido para o three.js:**
  - silhueta contra a luz (contraluz quente / halo âmbar);
  - sombras macias recortadas no chão;
  - iluminação por HDRI fotografado (Poly Haven);
  - desfoque de movimento e profundidade de campo óptica.
- **Continuou com cara de 3D (evitar):**
  - objeto principal feito só de primitivas simples (caixas e cilindros);
  - pelagem uniforme com aparência de estátua/argila sem variação de cor, micro-normal ou translucidez;
  - bokeh com degraus visíveis em fontes claras por amostragem insuficiente na lente;
  - fundo vazio sem detalhe ou preto chapado.
- **Lição:** com primitivas, a luz sozinha não salva o objeto em primeiro plano. Ou o objeto principal recebe modelo 3D detalhado (ex.: Poly Haven, BlenderKit) + shaders PBR físicos em código, ou o enquadramento o deixa em silhueta, contra a luz ou desfocado.
- **Custo medido:** no Blender Cycles (RTX 3060), 15 s levaram 35 min (2,9–7,2 s/quadro). No three.js em código (RTX 3060, Vulkan + NVENC), o teste inicial de 8 s levou 78,5 s (0,327 s/quadro), permitindo aprimorar GI, bokeh e materiais mantendo render ≤ ~2 s/quadro.

## Técnicas de render de cinema em three.js (pesquisa de 2026-11-24, adaptadas para GPU em código)
Cada item traz a fonte original e o equivalente exato em three.js (`lib/stage.js` + `scene.js`).

| Técnica | O que fazer em three.js (GPU) | Fonte |
|---|---|---|
| **Cor em espaço linear + AgX** | Renderizar em render target `HalfFloatType` linear (`THREE.NoToneMapping` no renderer) e aplicar `tmAgx` no shader final (`tone: 'agx'` em `stage.js`). O AgX guarda 16,5 stops de faixa e tira a saturação do que estoura, como o filme faz. | [Manual do Blender, gestão de cor](https://docs.blender.org/manual/en/4.5/render/color_management.html) |
| **Exposição em stops** | Ajustar o brilho pela exposição (`exposure` em `render` de `scene.js`, multiplicador linear equivalente a 2^EV), e não quebrando o balanço físico das luzes uma a uma. | mesmo manual |
| **Céu físico / IBL HDRI** | HDRI fotografado (Poly Haven, carregado com `HDRLoader` + `PMREMGenerator`) como `scene.environment`, ou domo físico procedural (`K.env`) + sol direcional separado (`K.sun` com `soft` > 0). | [Manual, Sky Texture](https://docs.blender.org/manual/en/latest/render/shader_nodes/textures/sky.html) |
| **Iluminação global e luz rebatida** | Combinar iluminação indireta em GPU (`SSGI` em espaço de tela no pass HDR de `stage.js` e/ou `LightProbe` / `CubeCamera` assados da sala + `K.skyLight` hemisférico de oclusão física), mantendo ≤ ~2 s/quadro na RTX 3060. | [Manual, Light Paths](https://docs.blender.org/manual/en/latest/render/cycles/render_settings/light_paths.html) |
| **Névoa e atmosfera** | `THREE.FogExp2` calibrada à paleta da sala/cena + partículas sutis em feixe de luz ou planos aditivos suaves para profundidade atmosférica sem custo de volume pesado. | [Manual, Principled Volume](https://docs.blender.org/manual/en/latest/render/shader_nodes/shader/volume_principled.html) |
| **Ruído e bokeh limpos** | Limitar (*clamp*) picos de energia HDR na acumulação (`min(..., vec3(64.0))`), usar disco de abertura estratificado com rotação áurea (Vogel/R2/Halton bem distribuído) e amostras suficientes (64–96 spp conforme a abertura) para eliminar degraus/anéis no bokeh de luzes claras. | [Manual, Reducing Noise](https://docs.blender.org/manual/en/latest/render/cycles/optimizations/reducing_noise.html), [Sampling](https://docs.blender.org/manual/en/5.2/render/cycles/render_settings/sampling.html) |
| **Cor de material dentro da faixa real** | Albedo (cor sem luz) de não metal entre cerca de 0,04 (carvão) e 0,8 (tinta branca, neve), em linear (`MeshPhysicalMaterial`). Não metal reflete de 2% a 5% de frente (`ior` em torno de 1,45–1,5). Para pelagem curta e pele: `sheen`, `sheenRoughness`, variação de manchas por textura/shader, micro-normal procedural de pelo curto (sem fio a fio) e SSS aproximado nas bordas/orelhas; olhos com córnea refrativa (`clearcoat: 1.0`, `ior: 1.42`) e focinho úmido. | [Unity, materiais críveis](https://docs.unity3d.com/2020.2/Documentation/Manual/BestPracticeMakingBelievableVisuals5.html); tabela compilada sem garantia ([CSDN](https://blog.csdn.net/cubesky/article/details/106095521)) |
| **Defeitos de câmera com moderação** | Grão mais forte no escuro do que no claro (`mFin` em `stage.js`), aplicado depois do tone mapping. Aberração cromática mínima (`ca` ≤ 0,002) e bloom contido (`bloomThreshold` ≥ 0,92); excesso denuncia CG. | [Unity, pós-processamento](https://docs.unity3d.com/ru/2021.1/Manual/BestPracticeMakingBelievableVisuals8.html), [Blender Studio, Tears of Steel](https://mango.blender.org/artwork/make-stuff-more-real/), [Creative Bloq](https://www.creativebloq.com/cinema-4d/core-skills-camera-lens-effects-101413351) |
| **Imperfeição de operador** | Câmera na mão (oscilação orgânica multi-frequência + roll mínimo), foco dinâmico que acompanha o olhar ou troca de plano, vinheta suave e movimento contínuo sem congelamento. | [RedShark News](https://www.redsharknews.com/post-vfx/item/4784-can-you-create-perfection-with-imperfection?hs_amp=true), [Unreal, efeitos de pós](https://dev.epicgames.com/documentation/unreal-engine/post-process-effects-in-unreal-engine?lang=en-US) |

**O que já aplicamos na base three.js:** AgX em espaço linear, HDRI fotografado via PMREM, sol e spots com área macia (`K.sun`/`K.spot`), oclusão hemisférica física (`K.skyLight`), GTAO, iluminação indireta (SSGI / light probe assado na GPU), bokeh estratificado limpo, desfoque de movimento (obturador 180°), profundidade de campo óptica, câmera na mão, grão mais forte nas sombras, aberração cromática mínima (~0,0016), materiais físicos orgânicos (sheen, SSS aproximado, micro-normal procedural de pelo curto, córnea refrativa, focinho úmido).

## Prompt de estilo (preencher os colchetes)

> Faça um trecho de [DURAÇÃO] para um documentário, sobre [TEMA/CENA], que pareça filmagem real e seja feito inteiro com código (**three.js na GPU**, `Chrome --use-angle=vulkan` + `h264_nvenc`, partindo de `studio/estilos/fotorreal-codigo/base/`). Narração e tempos de cada batida: [TEXTO E TEMPOS].
>
> **O que torna real (gastar o esforço aqui):**
> - **Luz e GI:** iluminação global / luz rebatida por GPU (SSGI + light probe / PMREM HDRI), sol baixo e mirado em relação à câmera (contraluz ou lateral), sombras macias de área (`K.sun` / `K.spot` com `soft`), oclusão de domo (`K.skyLight`).
> - **Câmera física:** profundidade de campo óptica com bokeh limpo (disco estratificado sem degraus), obturador de 180°, foco que acompanha o protagonista e faz rack focus suave. Cor em linear (`HalfFloatType`) + AgX, brilho ajustado pela exposição.
> - **Defeitos com moderação:** grão mais forte nas sombras, depois do tone mapping; aberração cromática (`ca` ≤ 0,002), vinheta fraca (`vignette` ≤ 0,20 — usuário, `feedback-collage-fx-quality.md:10`), bloom e flare contidos (em excesso, denunciam CG).
> - **Atmosfera:** HDRI fotografado + névoa calibrada (`FogExp2`) e partículas sutis quando houver feixe de luz ou respiração/odor no ar.
> - **Materiais com cor real e orgânicos:** albedo de não metal entre 0,04 e 0,8 (linear); nada de branco puro nem preto puro. Em animais/orgânicos (sem pelo fio a fio): variação de cor da pelagem por textura/máscara, micro-normal procedural de pelo curto, `MeshPhysicalMaterial` com `sheen` + `sheenRoughness` + translucidez/SSS aproximado, olhos com córnea refrativa e focinho úmido, expressão legível em close (sobrancelha/orelhas/pálpebras animadas).
> - **Ruído e bokeh limpos:** limitar picos de energia HDR na acumulação, amostras suficientes para bokeh cremoso mantendo ≤ ~2 s/quadro na RTX 3060.
> - **Câmera viajando contínua + corpo físico:** travelling, arco, mergulho ou avanço contínuo (`K.path` / velocidade sustentada sem frear a zero em cada plano) no nível das referências do usuário (≥ 9,04 %/s total, ≥ 3,10 %/s por plano em `movimento_check.py`), com respiração orgânica de operador, cena inteira viva (ator e ambiente agindo, não efeito sutil) e evento visual a cada ≤ 2 s na intro (ref: `ampulheta-segunda-guerra.md:12,21`; `deconstructed-coliseu.md:11,20`; usuário, 2026-12-05: *"A animação tá muito lerda... sem aplicar técnica nenhuma"*).
> - **Escala real e variação:** medidas em metros, bevel em tudo (`K.roundedBox`), nada repetido, sujeira e variação em toda superfície. Texturas e móveis escaneados (Poly Haven) ou modelos 3D detalhados.
> - **O objeto que enche o quadro** recebe modelo 3D detalhado e shaders físicos refinados. Humanos e elementos secundários ficam em silhueta (sem rosto), contra a luz, na névoa ou fora de foco.
> - **Som** a partir de uma lista de eventos (`events.json`) exportada pela própria cena (`lib/sound.js` + Earshot), sincronizado com a narração (`words.json`) e com a imagem.
>
> **Regras:**
> - sem rostos humanos identificáveis ou mãos em close (humanos só em silhueta desfocada);
> - fidelidade factual absoluta ao roteiro e `sources.md`;
> - só fatos da narração;
> - render exclusivamente na GPU (`--use-angle=vulkan`, confirmar no log que não é SwiftShader + `h264_nvenc`, nunca `libx264`).
>
> **Como trabalhar:**
> - stills de cada batida/tomada (`--stills`) revisados no olho antes do render;
> - consertar o que parece falso/estátua/degrau de bokeh e olhar de novo;
> - render na GPU em pedaços retomáveis se necessário (`--from`/`--to`);
> - no fim: conferência visual de quadros, `render_check.py`, `fx_check.py` e relatório honesto do que ainda parece 3D.

## Onde serve no canal
- **Bom para:** cenas íntimas de comportamento animal, interiores domésticos, lugares, objetos, laboratórios e reconstruções atmosféricas com silhuetas humanas desfocadas e macro sensorial (calor, partículas no ar, focinho, olhar).
- **Fraco para:** rostos humanos em close e multidões realistas.
