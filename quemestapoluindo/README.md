# Quem está poluindo? · jogo multijogador do Atlas Macacu

Endereço: **atlasmacacu.com.br/quemestapoluindo** · editor: **atlasmacacu.com.br/quemestapoluindo/editor.html**

Jogo de dedução social no mapa 3D da Expedição Geográfica. Guardiões fazem tarefas ambientais em lugares reais de Cachoeiras de Macacu. Um Sabotador secreto (dois com 8 ou mais jogadores) polui, provoca crises e isola quem anda sozinho.

## Modos
- **Sala privada**: código de 4 letras. Pode ter chat livre, se quem criou ativar.
- **Sala aberta**: aparece na lista "Salas abertas".
- **Jogar com o computador**: neste aparelho, com jogadores do computador (bots). Não precisa de internet depois que o mapa carrega.
- **Modo treino**: sozinho, sem Sabotador, com 7 tarefas.

## Como funciona por dentro
- **Mapa e personagens**: lidos da pasta `../expedicao/` (nada é copiado).
- **Tempo real**: Firebase Realtime Database (`qep/salas/{código}`).
  - Quem cria a sala é o *anfitrião*: sorteia papéis, confere ações, conta o tempo das crises e move os bots.
  - Se o anfitrião sair, o jogador mais antigo assume.
- **Ranking**: Firestore, coleção `ranking_qep`, com selo 📖 (Atlas impresso) ou 💻 (Atlas digital).
- **Login**: o "Quem está jogando?" do site (conta Google). Sem a conta do site ativa, o jogo usa login anônimo.
- **Atlas digital**: o botão "Abrir no Atlas" mostra as páginas citadas, em `atlas/p{página}.jpg`.
- **Conteúdo**: `js/conteudo.js` (tarefas, sabotagens, atalhos, frases, cards).
  - Tudo vem do Atlas, com a página.
  - O editor muda essas informações sem mexer nos arquivos.

## Configurar no Firebase (uma vez)
1. **Realtime Database**: Firebase → Criação → Realtime Database → Criar banco de dados.
   - Local: Estados Unidos (us-central1).
   - Modo bloqueado.
   - Se escolher outra região, copie o endereço do banco para `databaseURL` em `js/config.js`.
2. **Regras do Realtime Database**: aba Regras → cole `database.rules.json` → Publicar.
3. **Regras do Firestore**: cole o arquivo `firestore.rules`.
   - Ele é o arquivo completo do site: rankings, contas, painel, fotos e editores.
   - Acrescenta só o `ranking_qep` e o editor deste jogo.
4. **(Opcional) Login anônimo**: só é necessário se a conta do site for desligada em `data/config.json`.
   - Authentication → Método de login → Anônimo → Ativar.

## Testar sem internet
- `index.html?local=1` em duas abas do mesmo navegador: uma cria a sala e a outra entra com o código.
- `index.html?auto=5`: abre direto uma sala com 5 jogadores do computador.
- `index.html?auto=treino`: abre direto o modo treino.
