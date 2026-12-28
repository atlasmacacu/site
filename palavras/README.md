# Palavras do Atlas (Atlas Macacu)

> As regras de `firestore.rules` desta pasta são uma cópia do arquivo completo `firebase/firestore.rules`, que vale para o site e para todos os jogos. Colar uma versão antiga ou parcial no Firebase apaga as regras dos outros jogos.


Jogo de palavras no estilo Letroso/Termo: uma palavra por dia sobre Cachoeiras de Macacu, com 6 tentativas. No fim, aparece um cartão com o conteúdo do Atlas Macacu (texto, imagem ou mapa da localidade, página do Atlas) e botões para o site e para o PDF do Atlas.

## Arquivos
- `index.html`, `css/style.css`: página e visual.
- `js/palavras.js`: a lista de palavras e cartões, na ordem dos dias. **Para mudar uma palavra ou um cartão, edite só este arquivo.**
- `js/config.js`: nome do jogo, número de tentativas, dia em que a palavra nº 1 começa e o Firebase.
- `js/mapa-loc.js`: mapinha das 61 localidades, usado nos cartões das localidades.
- `img/`: imagens do Atlas usadas nos cartões.
- `firestore.rules`: regras do Firebase para **os dois jogos** (Onde fica? e Palavras do Atlas).

## Publicar
1. Crie um repositório novo no GitHub (por exemplo, `palavra-do-atlas`) e envie todos os arquivos, com as pastas `css`, `js` e `img`.
2. **Settings → Pages → Branch: main / (root) → Save**.
3. No Firebase (projeto macacu), em **Firestore → Regras**, cole o conteúdo de `firestore.rules` e publique. Ele já inclui as regras do "Onde fica?".

## Como funciona
- A palavra muda à meia-noite (horário de Brasília). A palavra nº 1 é a do dia marcado em `inicio` (config.js); depois da última, a lista recomeça.
- Acento e Ç não contam na digitação. Palavras compostas mostram os espaços no tabuleiro.
- O ranking é do dia: vence quem acerta em menos tentativas; no empate, quem foi mais rápido.
