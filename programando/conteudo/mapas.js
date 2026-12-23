/* Mapas do código e perguntas de leitura de código.
   Cada mapa entra logo antes da prática da lição; cada pergunta de leitura, logo depois. */
(function () {
const P = {
  // Unidade 2
  tabuleiro: ["O tabuleiro", "Encontra o #tabuleiro e cria uma casinha (div com a classe letra) para cada letra de cada tentativa. Depois guarda todas em quadrados."],
  avaliar: ["avaliar(palpite)", "Compara o palpite com a secreta em duas olhadas: primeiro as letras no lugar certo (verde), depois as que existem em outro lugar (amarelo). Devolve a lista de cores."],
  estado2: ["campo, mensagem, linha e acabou", "O campo onde o jogador digita, o parágrafo das mensagens, a linha atual do tabuleiro e se o jogo já acabou."],
  terminar2: ["terminar()", "Marca que o jogo acabou e desliga o campo."],
  envio2: ["O envio do palpite", "Quando o formulário é enviado: impede a página de recarregar, lê e limpa o palpite, confere o tamanho e chama avaliar."],
  fichas: ["As fichas (PALAVRAS)", "A lista de objetos com a palavra, o tema, a página do Atlas, o texto do cartão e a imagem."],
  dia: ["INICIO e palavraDoDia(hoje)", "Conta quantos dias passaram desde 1º de dezembro de 2026 e usa o resto da divisão para escolher a ficha do dia."],
  jogar2: ["O envio do palpite (completo)", "Lê o palpite, pinta a linha com as cores de avaliar, passa de linha e, se acertou ou acabaram as tentativas, chama terminar."],
  cartao: ["terminar() com o cartão", "Mostra o cartão do Atlas no fim: tema, palavra, texto e imagem da ficha."],
  // Unidade 3
  desenhar: ["Desenhar o mapa", "Cria um path para cada localidade, com a classe loc e o data-id, e um path para cada rio (lição Dos dados ao mapa)."],
  ajudantes: ["porId, nomeDe e pintar", "porId é um objeto para achar uma localidade pelo id. nomeDe devolve o nome dela. pintar acrescenta uma classe, que o CSS transforma em cor."],
  embaralhar: ["embaralhar(lista)", "Devolve uma cópia da lista em ordem aleatória (lição Sortear sem repetir)."],
  estado3: ["O estado do jogo", "RODADAS, a fila de ids sorteados, a rodada, os acertos e bloqueado. Depois, os elementos da página que o jogo vai mudar: pergunta, dica, retorno e placar."],
  proxima: ["proxima()", "Prepara a rodada: tira o vermelho do erro anterior, termina se acabaram as rodadas e mostra o nome e a dica da próxima localidade."],
  clique3: ["O clique no mapa", "Um só ouvinte no mapa inteiro descobre a localidade clicada (closest e data-id) e chama responder."],
  responder3: ["responder(id)", "Confere o clique: soma o acerto ou pinta o erro e o lugar certo, avança a rodada e chama proxima 1,5 segundo depois."],
  telas: ["$, as telas e limparMapa", "$ é um atalho para document.querySelector. As três telas (início, jogo e fim) aparecem uma de cada vez. limparMapa tira todas as cores do mapa."],
  botoes3: ["Os botões Jogar e Jogar de novo", "Os dois chamam comecar."],
  tempo3: ["fmt e comecar()", "fmt transforma segundos em minutos:segundos. comecar troca de tela, sorteia a fila, zera o placar e liga o relógio."],
  terminar3: ["terminar()", "Para o relógio, mostra a tela do fim com os acertos e o tempo, salva a partida e mostra o ranking."],
  ranking: ["lerRanking, ordenar, salvarPartida e mostrarRanking", "Leem e guardam as partidas no localStorage e mostram as 5 melhores (lição O ranking)."],
  dicas3: ["DICAS, TITULO e RODADAS", "O que você personaliza. Só as localidades que têm dica entram no sorteio (a lista sorteaveis)."],
  // Unidade 4
  base4: ["tela, ctx, W, H e CHAO", "O canvas, o pincel, a largura e a altura da tela e a altura do chão."],
  personagem4: ["p e desenharPersonagem()", "p guarda a posição dos pés, a velocidade vertical e se está no chão. A função pinta um retângulo com um olho (e faz piscar quando está protegida)."],
  fisica4: ["pular, atualizarPersonagem e os controles", "O pulo e a gravidade (lição Pular), ligados à barra de espaço, à seta para cima e ao toque na tela."],
  obsBase: ["vel, obs, distProx, sorteio e desenharObstaculos", "A velocidade do mundo, a lista de obstáculos, quanto falta para criar o próximo, um sorteio entre dois números e o desenho dos obstáculos."],
  obsSol: ["atualizarObstaculos(dt)", "Move os obstáculos, apaga os que saíram da tela e cria novos em distâncias sorteadas (lição Obstáculos)."],
  colisao4: ["bate e verificarColisoes", "bate confere se duas caixas se sobrepõem. verificarColisoes tira uma vida quando a personagem bate, com 1,5 segundo de proteção."],
  itensBase: ["pontos, itens, atualizarItens e desenharItens", "As goiabas: criadas pela direita em alturas sorteadas, movidas com o mundo e pintadas como círculos."],
  itensSol: ["coletarItens e desenharHud", "Pega as goiabas que encostam na personagem (+10 pontos) e escreve os pontos e as vidas na tela."],
  laco4: ["atualizar, desenhar e laco", "atualizar mexe em tudo, desenhar pinta tudo e o laço repete os dois cerca de 60 vezes por segundo."],
  fases4: ["FASES", "A lista de fases: nome, cor do céu, cor do chão, velocidade e a pergunta do posto."],
  motor4: ["O estado, iniciarFase, atualizar, desenhar e laco", "LEN é o tamanho de cada fase e modo diz se está correndo, na pergunta ou no fim. iniciarFase zera a fase. atualizar chama todas as partes e, no fim da fase, concluirFase. desenhar pinta tudo e a barra de quanto falta."],
  posto4: ["concluirFase e responder", "Mostram o posto de controle com a pergunta e passam para a próxima fase (lição Fases)."],
  topo4: ["TITULO, COR_PERSONAGEM e IMAGEM", "O que você personaliza no topo do jogo."],
  // Unidade 5
  base5: ["tela, ctx, W e H", "O canvas, o pincel e o tamanho da tela."],
  teclas5: ["teclas e os eventos de teclado", "O painel de luzes: cada tecla apertada acende (true) e, ao soltar, apaga (false)."],
  personagem5: ["p, VEL e desenharPersonagem()", "A posição e a velocidade da Lontrilha; a função desenha a sombra e a imagem dela."],
  camera5: ["cam e atualizarCamera()", "A posição da janela no mundo, sempre com a Lontrilha no meio, sem passar das bordas (lição Um mundo maior que a tela)."],
  mover5: ["atualizar(dt)", "Lê as teclas, corrige a diagonal, move a Lontrilha só para onde é livre e atualiza a câmera."],
  desenhar5: ["desenhar()", "Desloca o pincel para o lugar da câmera (translate), desenha o mundo e a personagem e, depois do restore, o que fica fixo na tela."],
  mundo5: ["mundo.js: TAM, MAPA, CORES e desenharMundo", "O mapa em letras, o tamanho dos blocos, a cor de cada letra e a função que pinta todos os blocos."],
  blocos5: ["tipoEm e livre", "Descobrem a letra do bloco num ponto do mundo e se dá para pisar ali (lição Rios e serras)."],
  itens5: ["ITENS_INICIAIS, mochila, itens e desenharItens", "Onde estão as gotas, pedrinhas e folhas, a mochila com um contador por tipo e o desenho dos itens."],
  coletar5: ["coletar e desenharMochila", "Pega os itens a menos de p.r + 10 pixels e mostra os contadores da mochila."],
  npc5: ["PERSONAGENS, desenharPersonagens, desenharAviso, modo e conversa", "Os personagens do Atlas com as falas, o desenho deles, o aviso \"Aperte E\", o modo do jogo e a conversa atual."],
  conversa5: ["perto, mostrarFala e acao", "Acham o personagem mais próximo e conduzem a conversa, uma fala por vez (lição Conversar)."],
  ligar5: ["As teclas E e Espaço e o clique na caixa", "Chamam acao para começar, continuar ou terminar a conversa."],
  missoes5: ["As missões e desenharMissoes", "O que cada personagem pede, quanto, as falas de pedido e de agradecimento e a lista de missões no canto da tela."],
  falas5: ["falasDe(n)", "Escolhe as falas conforme a missão: pedido, agradecimento ou conversa normal (lição Missões)."],
  salvar5: ["salvar, carregar e o salvamento automático", "Guardam e recuperam a posição, a mochila, os itens pegos e as missões; o jogo salva a cada 5 segundos (lição Salvar)."],
  cena5: ["renderer, cena, cam e as luzes", "As peças da Three.js: quem desenha, o palco, o ponto de vista e as luzes (lição Entrar no 3D)."],
  terreno5: ["metrosParaUnidades, o terreno e aplicarAlturas", "Transformam o RELEVO em montanhas e vales, com a textura do mapa; a tecla R exagera o relevo (lição O relevo de verdade)."],
  boneco5: ["teclas, boneco, p, yaw, DIST e ALTURA_CAM", "As teclas apertadas, a Lontrilha como imagem em pé no 3D, a posição dela e o ângulo e a distância da câmera."],
  mover3d: ["atualizar(dt)", "Gira a câmera com Q e E, move a Lontrilha para longe ou para perto da câmera, coloca os pés no chão e mostra a altitude."],
  chaocam: ["chao e atualizarCamera", "A altura do chão em qualquer ponto e a câmera atrás da personagem (lição Andar sobre o relevo)."],
  gotas5: ["pontos, modo, as gotas e embaralhar", "O placar, o modo do jogo, uma esfera azul para cada gota (que flutua) e a função de embaralhar."],
  laco3d: ["laco", "Repete: atualiza (só explorando), anima as gotas e desenha a cena."]
};
const V = (p) => [p[0], p[1], true]; // parte que você escreve

const MAPAS = {
  "u2-l6": { arquivo: "jogo.js", partes: [P.tabuleiro, P.avaliar, P.estado2, P.terminar2, P.envio2, V(["O miolo do envio", "Pintar a linha, passar para a próxima e terminar quando for o caso."])] },
  "u2-l8": { arquivo: "jogo.js", intro: "O jogo completo está dividido em seis partes, numeradas no próprio código.", partes: [P.fichas, P.dia, P.tabuleiro, P.avaliar, P.jogar2, V(P.cartao)] },
  "u2-l9": { arquivo: "jogo.js", intro: "É o mesmo jogo da lição anterior. O que você mais muda são as fichas, no começo.", partes: [V(P.fichas), P.dia, P.tabuleiro, P.avaliar, P.jogar2, P.cartao] },
  "u3-l6": { arquivo: "jogo.js", partes: [P.desenhar, P.ajudantes, P.embaralhar, P.estado3, P.proxima, P.clique3, V(P.responder3)] },
  "u3-l7": { arquivo: "jogo.js", partes: [P.desenhar, P.ajudantes, P.embaralhar, P.estado3, P.telas, P.proxima, P.responder3, P.clique3, P.botoes3, V(P.tempo3), V(["terminar()", "Para o relógio e mostra a tela do fim com os acertos e o tempo."])] },
  "u3-l8": { arquivo: "jogo.js", partes: [P.desenhar, P.ajudantes, P.embaralhar, P.estado3, P.telas, P.proxima, P.responder3, P.clique3, P.botoes3, P.tempo3, P.terminar3, V(P.ranking)] },
  "u3-l9": { arquivo: "jogo.js", intro: "O jogo completo, com tudo o que você fez nesta unidade.", partes: [V(P.dicas3), P.desenhar, P.ajudantes, P.embaralhar, P.estado3, P.telas, P.proxima, P.responder3, P.clique3, P.botoes3, P.tempo3, P.ranking, P.terminar3] },
  "u4-l3": { arquivo: "jogo.js", partes: [P.base4, P.personagem4, V(P.fisica4), P.laco4] },
  "u4-l4": { arquivo: "jogo.js", partes: [P.base4, P.personagem4, P.fisica4, P.obsBase, V(P.obsSol), P.laco4] },
  "u4-l5": { arquivo: "jogo.js", partes: [P.base4, P.personagem4, P.fisica4, P.obsBase, P.obsSol, V(P.colisao4), P.laco4] },
  "u4-l6": { arquivo: "jogo.js", partes: [P.base4, P.personagem4, P.fisica4, P.obsBase, P.obsSol, P.colisao4, P.itensBase, V(P.itensSol), P.laco4] },
  "u4-l7": { arquivo: "jogo.js", partes: [P.base4, P.fases4, P.personagem4, P.fisica4, P.obsBase, P.obsSol, P.colisao4, P.itensBase, P.itensSol, P.motor4, V(P.posto4)] },
  "u4-l8": { arquivo: "jogo.js", intro: "O jogo completo. O que você personaliza fica no topo: o título, a personagem e a lista de fases.", partes: [V(P.topo4), V(P.fases4), P.base4, P.personagem4, P.fisica4, P.obsBase, P.obsSol, P.colisao4, P.itensBase, P.itensSol, P.motor4, P.posto4] },
  "u5-l2": { arquivo: "jogo.js", partes: [P.base5, P.teclas5, P.personagem5, V(P.camera5), P.mover5, P.desenhar5, ["laco", "Repete atualizar e desenhar, como na Travessia."]] },
  "u5-l3": { arquivo: "jogo.js", partes: [P.mundo5, P.base5, P.teclas5, P.personagem5, P.camera5, V(P.blocos5), P.mover5, P.desenhar5] },
  "u5-l4": { arquivo: "jogo.js", partes: [P.mundo5, P.itens5, P.teclas5, P.personagem5, P.camera5, P.blocos5, V(P.coletar5), P.mover5, P.desenhar5] },
  "u5-l5": { arquivo: "jogo.js", partes: [P.mundo5, P.itens5, P.teclas5, P.personagem5, P.camera5, P.blocos5, P.coletar5, P.npc5, V(P.conversa5), P.ligar5, P.mover5, P.desenhar5] },
  "u5-l6": { arquivo: "jogo.js", partes: [P.mundo5, P.itens5, P.teclas5, P.personagem5, P.camera5, P.blocos5, P.coletar5, P.npc5, P.missoes5, P.conversa5, V(P.falas5), P.ligar5, P.mover5, P.desenhar5] },
  "u5-l7": { arquivo: "jogo.js", partes: [P.mundo5, P.itens5, P.teclas5, P.personagem5, P.camera5, P.blocos5, P.coletar5, P.npc5, P.missoes5, P.conversa5, P.falas5, V(P.salvar5), P.ligar5, P.mover5, P.desenhar5] },
  "u5-l8": { arquivo: "jogo.js e mundo.js", intro: "A expedição completa. O mapa fica em mundo.js; itens, personagens e missões, no jogo.js.", partes: [V(P.mundo5), V(["TITULO", "O nome da sua expedição."]), V(P.itens5), V(P.npc5), V(P.missoes5), P.teclas5, P.personagem5, P.camera5, P.blocos5, P.coletar5, P.conversa5, P.falas5, P.salvar5, P.mover5, P.desenhar5] },
  "u5-l11": { arquivo: "jogo.js", partes: [P.cena5, P.terreno5, P.boneco5, V(P.chaocam), P.mover3d, ["laco", "Repete atualizar e desenhar a cena."]] },
  "u5-l12": { arquivo: "jogo.js", partes: [P.cena5, P.terreno5, P.boneco5, P.chaocam, P.mover3d, P.gotas5, V(["verificarGotas, abrirPergunta e responder", "Percebem a gota por perto, mostram a pergunta embaralhada e conferem a resposta."]), P.laco3d] }
};

const LEITURA = {
  "u2-l6": { q: "As palavras têm 5 letras. Em que posição da lista quadrados fica a 3ª letra (i = 2) da 2ª tentativa (linha = 1)?", cod: "quadrados[linha * secreta.length + i]", ops: ["7", "3", "12"], certa: 0, exp: "1 × 5 + 2 = 7. A primeira linha ocupa as posições 0 a 4; a segunda começa na 5." },
  "u3-l6": { q: "O que acontece nesta linha?", cod: "setTimeout(proxima, 1500);", ops: ["A função proxima é chamada uma vez, daqui a 1,5 segundo", "A função proxima é chamada a cada 1,5 segundo", "A função proxima é chamada 1500 vezes"], certa: 0, exp: "setTimeout chama a função uma vez, depois do tempo indicado em milésimos de segundo. Quem repete é o setInterval." },
  "u3-l8": { q: "Depois de ordenar, quem fica em primeiro?", cod: `ordenar([
  { nome: "Ana", acertos: 7, tempo: 20 },
  { nome: "Bia", acertos: 9, tempo: 60 }
]);`, ops: ["Ana, porque foi mais rápida", "Bia, porque acertou mais", "Tanto faz: empatou"], certa: 1, exp: "O primeiro critério são os acertos. O tempo só desempata quando os acertos são iguais." },
  "u4-l4": { q: "Este obstáculo continua na lista depois do filter?", cod: `// o.x = -50 e o.w = 40
obs = obs.filter(o => o.x + o.w > 0);`, ops: ["Sim", "Não"], certa: 1, exp: "-50 + 40 = -10, que não é maior que 0: a ponta direita já saiu da tela, então ele é apagado." },
  "u4-l5": { q: "Estas duas caixas batem?", cod: `bate({ x: 0, y: 0, w: 10, h: 10 },
     { x: 5, y: 20, w: 10, h: 10 })`, ops: ["Sim, porque se cruzam na horizontal", "Não, porque estão separadas na vertical"], certa: 1, exp: "Na horizontal elas se cruzam, mas a primeira vai de y 0 a 10 e a segunda começa em 20. Para bater, precisam se sobrepor nos dois eixos." },
  "u4-l7": { q: "Se modo for \"pergunta\", o que acontece na tela?", cod: `if (modo === "correndo") atualizar(dt);
desenhar();`, ops: ["A tela continua desenhada, mas nada se mexe", "A tela fica preta", "O jogo continua correndo atrás da pergunta"], certa: 0, exp: "desenhar é chamada sempre, mas atualizar só quando o modo é \"correndo\". Por isso tudo fica parado enquanto o posto está aberto." },
  "u5-l3": { q: "Com blocos de 40 pixels, que letra do mapa este código lê?", cod: "tipoEm(130, 50)   // coluna = Math.floor(130 / 40), linha = Math.floor(50 / 40)", ops: ["MAPA[1][3]", "MAPA[3][1]", "MAPA[130][50]"], certa: 0, exp: "A coluna é 3 e a linha é 1. O mapa é lido primeiro pela linha: MAPA[linha][coluna]." },
  "u5-l5": { q: "A Hidrosfera está a 45 pixels e a Litosfera a 30 pixels. O que perto() devolve?", cod: `let melhor = null, menor = 60;
for (const n of PERSONAGENS) {
  const d = Math.hypot(n.x - p.x, n.y - p.y);
  if (d < menor) { menor = d; melhor = n; }
}`, ops: ["A Hidrosfera", "A Litosfera", "null"], certa: 1, exp: "As duas estão a menos de 60, mas a Litosfera está mais perto: 30 é menor que 45." },
  "u5-l7": { q: "Por que o jogo usa Object.assign em vez de mochila = dados.mochila?", cod: "Object.assign(mochila, dados.mochila);", ops: ["Porque mochila foi criada com const e não pode receber outro objeto", "Porque é mais rápido", "Porque o localStorage exige"], certa: 0, exp: "Uma caixa const não pode trocar de objeto, mas o objeto dentro dela pode mudar. Object.assign copia os valores para a mochila que já existe." }
};

for (const u of (window.CURSO || { unidades: [] }).unidades) for (const l of u.licoes || []) {
  const k = l.blocos.findIndex(b => b.t === "pratica");
  if (k < 0) continue;
  if (LEITURA[l.id] && !l.blocos.some(b => b.leitura)) l.blocos.splice(k + 1, 0, Object.assign({ t: "quiz", leitura: true }, LEITURA[l.id]));
  if (MAPAS[l.id] && !l.blocos.some(b => b.t === "mapa")) l.blocos.splice(k, 0, Object.assign({ t: "mapa" }, MAPAS[l.id]));
}
})();
