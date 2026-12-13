# Trilha das Esferas (Atlas Macacu)

Jogo de combinar 3 peças iguais, no estilo Candy Crush, pela trilha de Cachoeiras de Macacu.

## Como é o jogo
- **Peças:** gota (Hidrosfera), pedrinha (Litosfera), folha (Mata Atlântica), magma (Pirosfera), nuvem (Atmosfera) e goiaba (lavouras).
- **Especiais:** 4 em linha = **Correnteza** (limpa a linha); L ou T = **Cachoeira** (explode em volta); 5 em linha = **Lontrilha** (some uma cor inteira). Trocar duas especiais entre si faz combinações maiores.
- **120 fases em 8 regiões**, cada uma com um desafio novo: São José da Boa Morte (lavouras), Papucaia (lixo), Japuíba (mudas), Rio Macacu (lama), Guapiaçu (águas), Sede e Boca do Mato (fogo), Serra do Mar (rochas) e Três Picos (tudo junto).
- **Expedição sem fim:** depois da fase 120, fases novas para sempre.
- **Desafio do dia:** uma fase por dia, igual para todo mundo; dá cartão, impulsos e conta os dias seguidos.
- **Álbum do Atlas:** cada fase vencida pela primeira vez dá um cartão (os 124 cartões da Palavra do Atlas, com texto e página do Atlas).
- **Impulsos:** Pá, Mão da Lontrilha (troca livre) e Mochila (+5 jogadas). Ganhos com 3 estrelas, regiões completas, Desafio do dia e Baú de estrelas (a cada 15 estrelas).
- **Progresso:** fica no aparelho; com login ("Quem está jogando?") também fica na conta (campo `trilha` em `contas/{uid}`), então continua em outro tablet com a mesma conta.
- **Ranking geral:** soma dos recordes de todas as fases (pontos ÷ 10), coleção `recordes_trilha`.

## Arquivos
- `index.html`, `css/estilo.css`: página e visual.
- `js/fases.js`: textos das regiões e o gerador das fases. **Para mudar o texto de uma região, edite `REGIOES`.**
- `js/jogadas.js`: número de jogadas de cada fase (calculado por um robô que jogou cada fase várias vezes). **Para deixar uma fase mais fácil, aumente o `j` dela.**
- `js/jogo.js`: tabuleiro, telas, progresso, impulsos, álbum.
- Usa arquivos de outras pastas do site: `palavras/js/palavras.js` e `palavras/img/` (cartões), `expedicao/img/*_menu.webp` (personagens), `assets/js/conta.js` e `assets/js/recordes.js`.

## Publicar (junto com o site)
1. O jogo fica em `trilhadasesferas/` (endereço atlasmacacu.com.br/trilhadasesferas).
2. No Firebase › Firestore › Regras, cole o novo `firebase/firestore.rules` e publique (ele só acrescenta a linha `recordes_trilha`).
3. Para lançar: em `data/apps.json`, troque `"divulgar": "nao"` por `"sim"` no item `trilhadasesferas`. Para aparecer também nos cartões de jogos da página inicial, acrescente o jogo em `data/jogos.json` (capa: `assets/jogos/trilhadasesferas.webp`).

## Testes
- `?sim=1` no endereço liga o modo sem animação, usado para calcular as jogadas.
