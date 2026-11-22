# Ampulheta: "SEGUNDA GUERRA MUNDIAL: do primeiro tiro ao último dia"

- **Vídeo:** canal Ampulheta, ~1,6 mi de views, 49 min. https://www.youtube.com/watch?v=mTVdsVL8Y0U
- **Análise:** `media/reference/ref-codigo/`, 2026-11-22. É a régua de qualidade já citada pelo usuário.

## Números (medidos)
- Só 63 "cortes" em 49 min (1,3/min); o detector quase não acha corte porque **a câmera viaja sem cortar**: blocos de 50 a 70 s seguidos.
- O gancho é a exceção: 14 cortes/min, montagem rápida.

## O que acontece na tela
- **Ilustração vetorial plana feita em código**, com camadas (céu, horizonte, floresta, chão) e paleta de poucas cores por cena (noite azul, pôr do sol laranja, neve branca).
- **O mundo é mais largo que a tela.** Cada bloco é um panorama longo, e a câmera viaja por ele acompanhando a narração: navio → floresta → tanques na estrada → aviões → Paris → Londres em chamas. As transições são a própria viagem, sem corte.
- **Tudo anima pouco, mas sempre:** tanque rodando, avião cruzando, fumaça, fogo tremendo, holofotes varrendo o céu, neve caindo, trem com janelas acesas.
- **Personagens simples** (vetor, sem rosto detalhado) em salas, mesas e tribunas; líderes reconhecíveis pela silhueta.
- **Mapas** do mesmo estilo, com setas e frentes, em cenas próprias; relógio e data no canto ("11 de novembro de 1918"); citação em papel ("Nem um passo atrás!").

## Gancho (0–60 s)
Montagem de 6 s pela história inteira (dinossauros → pirâmides → Roma → castelo → navio → fábrica → foguete), depois o logo, depois começa a viagem pela 1ª Guerra com câmera andando pelo panorama. Aos 49 s, título "Segunda Guerra Mundial" sobre o mapa.

## Técnicas reaproveitáveis (com o que temos, custo zero)
- **Panorama contínuo + câmera viajando** (Remotion/SVG ou three.js ortográfico). É o que faltou na colagem: o movimento é a viagem pelo mundo, não o recorte passando sobre uma foto.
- Paleta por bloco (noite, dia, neve, fogo) para marcar mudança de lugar e tempo.
- Animação pequena e contínua em todo objeto (roda, hélice, chama, luz).
- Data e local pequenos, com relógio.

## O que não dá
- Nada exige crédito. O custo é construir a biblioteca de objetos vetoriais (navio, tanque, avião, prédio, soldado) uma vez; depois ela se reaproveita.
