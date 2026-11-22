# Catálogo de estilos

O veredito é sempre do usuário. Amostras em `lab/bakeoff-saigon/out/` (galeria: `python3 lab/bakeoff-saigon/galeria.py`) e `media/`.
Estado: **candidato** (passou de primeira, falta a amostra-âncora num vídeo real), **reprovado** (não usar sem motivo novo), **teto** (funcionou até um ponto e parou).

| Estilo | Técnica | Amostra | Veredito do usuário | Estado |
|---|---|---|---|---|
| Low-Poly | three.js, câmera viajando dentro de cena 3D, objetos sempre animados | `lab/bakeoff-saigon/out/ps_lowpoly_16x9.mp4`; piloto S05 em `media/pt-br-historia/vietna/render_lowpoly/` | Acertou de primeira no lab; foi o que mais prendeu (câmera contínua, tudo animando). No piloto do Vietnã, 15 s pareceram exigir muitas iterações. **Âncora de 60 s** (`media/pt-br-historia/vietna/lowpoly-ancora/ancora.mp4`, gancho do Vietnã): nota 7–8 do usuário (2026-11-22), "me atraiu"; 17 min e ~10 pontos do limite de 5 h. Falta: textura do mar e acabamento; o trecho de 60 s prendeu menos que o hook de 15 s do lab (narrativa, não estilo) | aprovado na âncora (R23) |
| Ink and Toon | three.js com traço de tinta | `lab/bakeoff-saigon/out/ps_inktoon_16x9.mp4` | Acertou de primeira no lab | candidato |
| Colagem (cena à mão) | Flow + recortes + efeitos por cena no Remotion | L1 do Vietnã (S01–S06) | Aprovada depois de 5 ciclos (nota 4,3); no lab ficou "razoável para menos" | teto: lenta demais por lote |
| Colagem (molde do vídeo inteiro) | recortes deslizando sobre foto parada + ambiente sutil | `media/pt-br-historia/vietna/film12b/filme.mp4` | v1 nota 5; v2 "PowerPoint, não mudou nada" | reprovado |
| Diorama | cena em camadas, câmera | `lab/bakeoff-saigon/out/diorama_16x9.mp4` | Com ressalvas | não decidido |
| Código 3D | three.js genérico | `lab/bakeoff-saigon/out/codigo3d_16x9.mp4` | Com ressalvas | não decidido |
| claude-video (risografia, porto, mesa, documento) | HTML + GSAP | `lab/bakeoff-saigon/out/cv_*_16x9.mp4` | Serve a motion graphics (abertura, vinheta), não a cena narrativa | uso pontual |
| Paper Pop-Up, Soft Clay, outros prompt styles | three.js | `lab/bakeoff-saigon/out/ps_*` | Maioria reprovada na 1ª tentativa | reprovado |

## Como usar
- Vídeo novo: escolha um estilo **candidato**, faça a amostra-âncora (ver `README.md`) e só então produza.
- Estilo novo: testa no lab com o mesmo trecho de sempre (Saigon) para comparar com os outros, e entra aqui com o veredito.
