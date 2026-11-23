# Erros: princípios aprendidos

Cada linha é uma regra geral, que vale para qualquer vídeo. O caso que originou cada uma está em `_historico/mistakes-ate-2026-11-22.md` (só consultar se precisar do detalhe).
Para registrar um erro novo: escreva o **princípio** (o que fazer na próxima vez), não a cena. Se o erro não gera regra reutilizável, ele não entra aqui.

## Produção visual
1. Nada parado na tela por mais de ~3 s: a câmera anda sempre, e algo entra ou se move na palavra que o nomeia.
2. Texto e mapa servem de legenda sobre uma cena. Não são tomadas próprias. A coluna "visual" do roteiro é uma ideia; traduza para uma cena ilustrada.
3. O movimento vem de camadas reais (fundo + recortes) e da câmera, nunca de deformar a imagem inteira.
4. Física óbvia: o nariz do veículo aponta para onde ele anda, quem não voa não desce do ar, barco fica na água, carro na rua. Animação difícil (passada de perna) é evitada: use objetos que deslizam (veículo, barco, avião, tropa na água ou de longe).
5. Moldes que valem para o vídeo inteiro vêm antes de cena feita à mão. Cena à mão, com revisão por cena, não cabe no prazo de um vídeo por dia.
6. Prompt de imagem de época sempre pede "sem texto, sem monumento moderno" e cita ano, uniforme e veículo.

7a. Toda tomada tem movimento próprio além da câmera: pelo menos 2 elementos vivos (recorte em movimento ou efeito de ambiente: água, fumaça, fogo, luz, bandeira, chuva). Fundo só com pan parece slide de apresentação. O compilador reprova tomada abaixo do mínimo (2026-11-22, prévia nota 5).
7b. Transição não pode chamar mais atenção que a cena: nada de deslizamento com borrão a cada corte (deu sensação de vertigem). Corte seco ou dissolução curta, com a câmera seguindo o mesmo sentido.
7c. A tomada mostra o que a frase diz naquele instante. Cada tomada passa por checagem "imagem × frase" antes do render do todo, nunca só depois.
7d. Documentário respira: pausa maior entre blocos, títulos de capítulo, e texto grande na tela só para o número que importa.

7e. Recorte deslizando sobre foto parada tem teto de qualidade baixo: o usuário vê "apresentação de PowerPoint", mesmo com névoa, pássaros e brilho (sutis demais para contar como movimento). Duas versões seguidas (v1 nota 5, v2 "não mudou nada") provaram o teto. Não iterar mais nessa abordagem (R8); movimento tem que vir da cena inteira (3D, vídeo) ou de animação própria do objeto (máquina que treme e escreve).
7f. Gate que conta elementos não prova que o olho vê movimento. Só afirme "X coisas se mexendo" depois de ver em vídeo ou em quadros sequenciais.
7g. Um molde não pode tirar o que já funcionava: animações próprias de objeto (máquina de escrever digitando, calendário, dominó) valem mais que dez recortes passando.

## Som
7. Som só com motivo na tela (R16): começa quando o movimento começa e reforça a chegada. Fundo baixo e voz sempre clara.
8. Uma palavra repetida no trecho exige cue com a ocorrência certa (`palavra#N`), senão o efeito cai no lugar errado.

## Processo e ferramentas
9. Nenhum script trata falha de coleta como "zero": abaixo de 70% lido, o resultado é "falhou".
10. Uma decisão (tema, nicho) exige medida que convirja em várias consultas. Triagem rápida não é decisão.
11. O executor grava o resultado (JSON) logo depois dos validadores, antes de qualquer etapa opcional que gaste cota.
12. Espera em segundo plano olha arquivo de saída, nunca `pgrep -f` com texto do próprio comando.
13. Depois de recompilar uma ferramenta, encerre os processos antigos antes de testar.
14. Estimativa usa tempo medido (`orchestra/tempos.md`), nunca proporção chutada.
15. Reflexão do usuário não é ordem de executar: plano curto e "ok" antes (R22). Pedido aprovado vai até o fim sem paradas (R19).
16a. Render em lote confere se todas as cenas saíram e avisa o que falta antes de juntar o filme; falha de memória do Chrome se resolve baixando a concorrência, não repetindo igual.
16. Ferramenta externa que falha 2 vezes do mesmo jeito: mude a abordagem (lote menor, outro caminho), não repita igual (R8).

## Texto
17. Texto público passa por `slop_check.py` e espelha canais reais. Fala do assunto e do público, nunca do processo.
18. Roteiro só chega ao usuário depois do fact-check linha a linha. Na 1ª menção de um nome que soa parecido com outro, a tela mostra um rótulo explicativo.

## Produção a partir da referência (2026-11-22)
19. A produção parte do **código e do caminho da referência aprovada**, não de um motor antigo parecido. O Vietnã Low-Poly foi para o motor `studio/lowpoly/` (da época da colagem) em vez do código do vídeo de 15 s aprovado (`lab/bakeoff-saigon/ps-lowpoly/`): saiu sem entorno (névoa no fundo), mar pobre, sem som casado e câmera menos fluida. O usuário só pegou porque acompanhava a página de produção ao vivo (`media/catalogo/producao.html`). Regra: antes do 1º bloco, a amostra é comparada lado a lado com a referência na página de produção, e o gancho de referência aparece ali desde o começo.
