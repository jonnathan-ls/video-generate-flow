# Revisão técnica da 1ª parte (parte1.mp4, 65,0 s, 1920x1080 h264 + AAC)
Gates rodados em 2026-12-05.

| Item | Resultado | Número |
|---|---|---|
| render_check: volume | PASS | -15,8 LUFS (alvo -14 ±2) |
| render_check: pico real | PASS | -1,3 dBTP (máx. -1,0) |
| render_check: tela preta / congelado / silêncio | PASS | nenhum trecho |
| fx_check (mix.wav) | PASS | 0 erros, 0 avisos; 45 eventos (42/min); voz/resto mediana 22,1 dB (mín. 10) |
| movimento: fluxo total | PASS | 10,59 %/s (mín. 9,04 Ampulheta; Coliseu 12,28) |
| movimento: câmera | PASS | 9,26 %/s (mín. 9,09) |
| movimento: próprio | PASS | 11,33 %/s, 81,5% px (mín. 33,8) |
| movimento: quadros quase parados | PASS | 0,0% (máx. 13,4) |
| movimento: planos parados | FAIL (arte) | P37 39,27-41,07 s: 2,93 %/s < piso 3,10 |
| tédio intro (≤2 s) | PASS | 0 trechos > 2,0 s (0-60 s) |
| tédio corpo (≤5 s) | PASS | 0 trechos > 5,0 s |
| 0-5 s = thumb T21 | PASS | cão claro à esquerda encarando silhueta do dono sem rosto com halo âmbar, como em packaging.md (texto e seta são camada da thumbnail) |
| GPU | PASS | RTX 3060 via Vulkan, h264_nvenc; sem SwiftShader/libx264 |

Notas:
- O true peak falhou na 1ª montagem (-1,0 após AAC; mix.wav estava em -1,3). Corrigido na montagem: -0,2 dB + limitador a -1,2 dBFS, AAC 320k. Nada de arte/som mudou.
- FAIL de arte (só relato): P37 (1,8 s, câmera 2,26 %/s, 30% px) fica 0,17 %/s abaixo do piso do plano. Corte de 0,57 s em P24-P36 (rajada) é intencional.
- Duração dos blocos: 968 + 982 quadros = 65,0 s; áudio 65,0 s.
