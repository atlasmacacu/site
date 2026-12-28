# Travessia de Macacu (Atlas Macacu)

> As regras de `firestore.rules` desta pasta são uma cópia do arquivo completo `firebase/firestore.rules`, que vale para o site e para todos os jogos. Colar uma versão antiga ou parcial no Firebase apaga as regras dos outros jogos.


Jogo de corrida pelo município de Cachoeiras de Macacu, em 7 fases (mais uma fase extra temática para cada personagem), das lavouras de São José da Boa Morte até o Pico da Caledônia. O jogador escolhe um dos personagens do Atlas (Lontrilha e os super-heróis geológicos), coleta cartas do Atlas, desvia de obstáculos e responde a uma pergunta no posto ao fim de cada fase.

## Arquivos
- `index.html`, `css/style.css`: telas e menus (estilo do Atlas).
- `js/fases.js`: **conteúdo das fases** (textos de apresentação, fotos, cartas e perguntas). Para mudar um texto, edite só este arquivo.
- `js/jogo.js`: o jogo (desenho, controles, pontuação).
- `js/config.js`: tamanho das fases, link do PDF e **Firebase** (ranking online).
- `img/`: fotos do Atlas usadas na apresentação das fases e os personagens.
- `firestore.rules`: regras do Firebase para **os três jogos** (Onde fica?, Palavras do Atlas e Travessia).

## Publicar no GitHub Pages
1. Crie um repositório (por exemplo, `travessia-de-macacu`) e envie todo o conteúdo, com as pastas `css`, `js` e `img`.
2. **Settings → Pages → Branch: main / (root) → Save**.
3. Em `js/config.js`, troque `firebase: null` pelo bloco `firebaseConfig` do seu projeto do Firebase.
4. No Firebase, em **Firestore → Regras**, cole o conteúdo de `firestore.rules` e publique.

## Dicas para o professor
- `.../index.html?fase=3` abre direto na fase 3 (útil para mostrar uma fase em aula). Essas partidas não vão para o ranking.
- Pontos: itens (+10), cartas do Atlas (+150), fase concluída (+500), pergunta certa (+300 e +1 vida), vidas que sobrarem no fim (+200 cada). No nível difícil os pontos valem ×1,5; no normal, ×1,2.


## Personagens animados (dezembro de 2026)
Os personagens agora usam as animações recortadas dos vídeos dos novos personagens do Atlas Macacu:
- `img/p_<personagem>.webp` e `img/p_<personagem>.json`: folha de quadros com as animações `corre`, `pulo`, `parado` e, na Lontrilha, `abaixado`.
- `js/personagens.js` desenha essas animações. Se alguma imagem não carregar, o jogo volta a usar o desenho em vetor.

## Editor (dezembro de 2026)
Endereço: `.../editor.html`. O editor abre o mapa 3D (Expedição) ou os formulários com prévia (Travessia) e salva tudo sozinho.

**Quem pode o quê**
- Donos: joaogaspar1409@gmail.com e atlasmacacu@gmail.com. Os dois editam e gerenciam a equipe (botão 👥 Equipe).
- Só **atlasmacacu@gmail.com aprova e publica**. As outras pessoas com permissão de publicar clicam em “Enviar para aprovação”, e o pedido fica aguardando no 🕘 Histórico.
- Quem não está na lista não consegue ler nem salvar nada. Isso é bloqueado pelas regras do Firebase (`firestore.rules`), não só pela tela.

**Como funciona o salvamento**
- Existe **um único rascunho compartilhado** por jogo, salvo automaticamente cerca de 2 s depois de cada mudança. Há também uma cópia de segurança neste computador, caso a internet caia.
- **Histórico:** até 40 versões. As mais antigas são apagadas sozinhas, mas os pedidos pendentes e a versão publicada nunca são apagados. Uma versão automática é criada a cada 20 min de trabalho.
- **Ctrl+Z / Ctrl+Y** desfazem e refazem. “Restaurar no rascunho” volta a qualquer versão do histórico.
- O jogo baixa **só o que foi publicado**: um pacote pequeno, apenas com as diferenças (normalmente poucos KB). Rascunhos e histórico nunca chegam aos jogadores. Se a internet falhar, o jogo usa a última cópia guardada no aparelho ou roda sem as edições.

**▶ Testar:** abre o jogo com o rascunho numa moldura de celular (em pé ou deitado), tablet ou PC, sem publicar nada e sem ir para o ranking.

**Configuração (uma vez, no console do Firebase, projeto atlasmacacu-d2fd3)**
1. Authentication → Começar → Método de login → **Google** → Ativar → e-mail de suporte atlasmacacu@gmail.com → Salvar.
2. Authentication → Configurações → **Domínios autorizados** → Adicionar `atlasmacacu.com.br` (e `www.atlasmacacu.com.br`).
3. Firestore Database → **Regras** → apague tudo, cole o conteúdo de `firestore.rules` → Publicar. Este arquivo já inclui as regras dos rankings dos quatro jogos.

**Travessia: o que o editor muda**
- Cada fase e fase extra: nome, subtítulo, abertura, imagem e legenda, item coletado, cartas e perguntas (com a alternativa correta e a explicação).
- Personagens: nome e apresentação.
- Dificuldade (vidas, velocidade, espaço entre obstáculos, pontos) e comprimento das fases.
- Obstáculos de cada fase (com troca no meio do caminho) e tamanho de cada obstáculo.
- Cores dos cenários (céu, serras, chão e grama).
- A prévia à direita atualiza sozinha, em celular deitado, celular em pé ou PC.
- Arquivos novos: `editor.html`, `js/editor-travessia.js`, `js/ajustes.js` (valores que antes ficavam dentro do jogo.js), `js/edicao.js`, `js/edicao-nuvem.js`, `css/editor.css`.

## 12/12 · Tela do jogo no editor (📐)
- Seção **📐 Tela do jogo**: na prévia, arraste e redimensione o placar desenhado (vidas, pontos, tempo, cartas, progresso), os botões de som e pausa e, no celular, os botões de pular e abaixar.
- O placar desenhado vale para todos os aparelhos (`AJUSTES.hud`); os botões têm posição própria no celular e no computador (`AJUSTES.telaHTML`). Dá para esconder a faixa escura, mudar sua altura e a largura da barra de progresso.
- A prévia de celular simula toque e nunca abre em tela cheia.
