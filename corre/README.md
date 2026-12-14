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

## Editor
Endereço: atlasmacacu.com.br/corre/editor.html (também no painel da equipe). Mesmo sistema dos editores da Expedição,
da Travessia e do Quem está poluindo?: login Google, rascunho salvo sozinho, histórico, e o jogo só muda quando
atlasmacacu@gmail.com aprova. O que dá para mudar:
- **Obstáculos**: peso de cada tipo de fileira (pular, rolar, desviar, vagões, trem, mista) e um catálogo onde se criam
  obstáculos novos (formato, cores, listras, tamanho, texto ou imagem, peso e em quais paisagens aparecem), com teste na prévia.
- **Placas informativas**: painéis grandes fora dos trilhos (título, texto, página do Atlas, cor, imagem e paisagem).
- **Placas das localidades**, **cenário**, **fichas do Atlas**, **palavras do dia**, **textos**, **ritmo e paisagens** (velocidade,
  distâncias, cores do céu, chão e serras) e **itens e loja** (durações, distâncias e preços).
Prévia: `index.html?previa=1&auto=1&inicio=METROS&obst=ID&painel=N&imortal=1` (usa o rascunho guardado no navegador).

## Arquivos
- `js/conteudo.js` – tudo o que o editor pode mudar (`window.CORRE`). O jogo aplica por cima o que foi publicado.
- `editor.html`, `js/editor-corre.js`, `js/edicao-nuvem.js`, `css/editor.css` – o editor.
- `js/jogo.js` – estados, controles, física, colisões, missões, loja, álbum, telas.
- `js/mundo.js` – trilhos, obstáculos, cenário e itens em 3D (Three.js da Expedição). Formas e texturas reaproveitadas (sem vazar memória no celular).
- `js/som.js` – música e efeitos sintetizados (sem arquivos de áudio).
- `js/ranking.js` – ranking geral e semanal (Firestore `ranking_corre`).
- `img/lontrilha_*.webp/.json` – quadros da Lontrilha (correr, pular, rolar, desviar, susto, alcançada, comemorar).

## Firebase
Firestore › Regras: cole o arquivo `firebase/firestore.rules` (já inclui `ranking_corre` e o `corre` na lista de jogos do editor).

## Teste
`?teste` abre sem a conta do site.
