# Conquista de Macacu

Jogo de estratégia por equipes do Atlas Macacu: até 6 equipes (lideradas por Lontrilha, Hidrosfera, Atmosfera, Litosfera, Pirosfera e Biosfera), de 6 a 20 rodadas, conquistam as 61 localidades de Cachoeiras de Macacu
resolvendo desafios tirados do Atlas, cuidando do Equilíbrio do Município e enfrentando crises juntas.

Endereço: atlasmacacu.com.br/conquista/

## Modos
- **Jogar online**: salas com código (Firebase Realtime Database, caminho `cq/`).
- **Jogar na turma**: o aparelho que cria a sala vira o telão (projetor); as equipes entram pelos tablets com o código.
- **Treinar**: neste aparelho, contra equipes do computador (sem internet).

## Arquivos
- `js/localidades.js` – polígonos do mapa de localidades (p. 23) e fichas calculadas a partir dos mapas do Atlas
  usados na Expedição (relevo p. 64, clima p. 69, bacias p. 76, hidrografia p. 77, uso do solo p. 81, riscos p. 83). RASCUNHO para conferência.
- `js/tematicos.js` – perguntas temáticas do Atlas (Expedição + Quem está poluindo? + resíduos e saneamento), usadas nas crises (enchente, deslizamento, queimada, falta d'água e lixo no rio).
- `../palavras/js/palavras.js` – os cartões do Palavras do Atlas viram desafios ("De qual palavra o Atlas está falando?") e curiosidades na tela de espera.
- `js/desafios.js` – gerador de desafios por localidade (limites, bacia, relevo, uso, riscos, rios, dicas, altitude, clima, direção, contagem, toque no mapa).
- `js/regras.js` – regras (o aparelho anfitrião é o juiz): rodadas, ações, recursos, Equilíbrio, crises, acontecimentos, missões secretas, pontos e equipes do computador.
- `js/tabuleiro.js` – maquete 3D (relevo da Expedição) que ganha cor como aquarela; a mesma maquete gira no menu.
- `js/jogo.js` – mesa do cartógrafo (menu), sala, partida, relatório do professor e replay.
- `js/carimbos.js` – carimbos ilustrados do passaporte (um por localidade). `js/passaporte.js` guarda os carimbos (aparelho + conta).
- `js/ranking.js` – ranking e Liga das turmas (Firestore `ranking_conquista`, por temporada/trimestre).
- `database.rules.json` – regras do Realtime Database (qep + cq). `firestore.rules` – regras do Firestore (todas, mescladas).

## Firebase
1. Realtime Database › Regras: cole `database.rules.json` (inclui o Quem está poluindo?).
2. Firestore › Regras: cole `firestore.rules` (o mesmo arquivo das outras pastas: inclui o ranking e o passaporte).

## Teste
`?teste` pula a conta; `?teste&local` faz o "online" funcionar entre abas do mesmo navegador.
