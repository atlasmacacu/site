# Corre, Lontrilha!

Corrida sem fim do Atlas Macacu, no estilo dos jogos de "fugir correndo": a Lontrilha foge de uma tromba d'água
pelos trilhos da antiga Leopoldina (Estrada de Ferro de Cantagalo, primeiro trecho Porto das Caixas–Cachoeiras, 1860; Atlas p. 39).
Jogado com o celular em pé (no computador, aparece numa coluna em pé no centro da tela).

Endereço: atlasmacacu.com.br/corre/

## Como joga
- Deslize para os lados (trocar de trilho), para cima (pular) e para baixo (rolar). No computador: setas ou W A S D.
- Toque duas vezes ou no botão "Usar boia" para usar a boia salva-vidas (protege de uma batida).
- Paisagens: Cachoeiras de Macacu → cidade do Rio de Janeiro (a partir de 2.500 m) → Brasil (a partir de 6.000 m).
- Goiabas (moedas), itens especiais (botas de trilha, cesto de goiabas, estrela do Atlas, nuvem voadora),
  missões em grupos de 3 (sobem o multiplicador), loja, palavra do dia e álbum de fichas do Atlas.

## Arquivos
- `js/jogo.js` – estados, controles, física, colisões, missões, loja, álbum, telas.
- `js/mundo.js` – trilhos, obstáculos, cenário e itens em 3D (Three.js da Expedição). Formas e texturas reaproveitadas (sem vazar memória no celular).
- `js/dados.js` – fichas do Atlas (Cachoeiras de Macacu com página do Atlas, estado do Rio e Brasil) e localidades das placas.
- `js/som.js` – música e efeitos sintetizados (sem arquivos de áudio).
- `js/ranking.js` – ranking geral e semanal (Firestore `ranking_corre`).
- `img/lontrilha_*.webp/.json` – quadros da Lontrilha (correr, pular, rolar, desviar, susto, alcançada, comemorar).

## Firebase
Firestore › Regras: cole o arquivo `firebase/firestore.rules` (já inclui `ranking_corre`).

## Teste
`?teste` abre sem a conta do site.
