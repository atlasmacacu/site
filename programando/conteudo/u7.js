/* Unidade 7 · Arrastar e encaixar (Olhares de Macacu) — parte 2: Mais jogos do Atlas */
window.CURSO = window.CURSO || { unidades: [] };
(function () {
const MESA_CSS = `body { font-family: Montserrat, Arial, sans-serif; background: #eaf3fb; margin: 12px; }
#mesa { position: relative; width: 420px; height: 260px; background: #fff; outline: 3px solid #1d1d1b; }
.peca { position: absolute; width: 80px; height: 80px; background: #de824c; border: 3px solid #1d1d1b; box-sizing: border-box; touch-action: none; cursor: grab; }
#alvo { position: absolute; width: 80px; height: 80px; border: 3px dashed #3aa39a; box-sizing: border-box; }
.certa { background: #3aa39a; cursor: default; }
#msg { font-weight: 700; min-height: 1.4em; }`;
const ARRASTO = `let arrastando = false;
let dx = 0, dy = 0;

function mover(el, x, y) {
  el.style.left = x + "px";
  el.style.top = y + "px";
}

peca.addEventListener("pointerdown", (e) => {
  arrastando = true;
  dx = e.clientX - peca.offsetLeft;
  dy = e.clientY - peca.offsetTop;
});

document.addEventListener("pointermove", (e) => {
  if (arrastando) {
    mover(peca, e.clientX - dx, e.clientY - dy);
  }
});`;
// eventos de ponteiro usados nos testes (cada teste tem a sua cópia, porque roda sozinho dentro da página)
CURSO.unidades.push({
  id: "u7", num: 7, cor: "teal", parte: 2, tipo: "Mais jogos · Arrastar", titulo: "Arrastar e encaixar",
  medalha: { nome: "Olhar de Macacu", sigla: "U7" },
  resumo: { aluno: "Reconstrua o quebra-cabeça Olhares de Macacu: arrastar com o dedo ou o mouse, encaixar no lugar certo e cortar uma foto em peças.", prof: "Eventos de ponteiro (pointerdown, pointermove, pointerup), posicionamento absoluto, distância e tolerância, background-position, embaralhamento de Fisher-Yates." },
  apresentacao: {
    aluno: "<p>Bem-vindo à segunda parte do curso, <b>Mais jogos do Atlas</b>. Aqui cada unidade reconstrói outro jogo do site, usando o que você já sabe e mais duas ou três ideias novas. Nesta, o jogo é o <b>Olhares de Macacu</b>: um quebra-cabeça com fotos dos patrimônios do município. Você vai aprender a arrastar coisas com o dedo e com o mouse, a encaixar uma peça no lugar certo e a cortar uma foto em pedaços. No fim, monta o seu próprio quebra-cabeça.</p>",
    prof: "<p>Primeira unidade da parte 2. Pré-requisitos: Unidades 0 a 2 (variáveis, listas, laços, funções, eventos, DOM) e CSS de caixas da Unidade 1. Conceitos novos: posicionamento absoluto controlado por JavaScript, eventos de ponteiro (que unificam mouse, toque e caneta), cálculo de distância com tolerância, recorte de imagem com background-position e embaralhamento. Funciona muito bem nos tablets, porque o jogo é feito para o dedo. Duração sugerida: 8 aulas de 50 minutos.</p>"
  },
  fechamento: {
    pontos: ["Com position: absolute, left e top dizem onde um elemento fica dentro da caixa que o contém.", "Os eventos pointerdown, pointermove e pointerup funcionam igual com mouse, dedo e caneta.", "Arrastar é guardar a distância entre o dedo e a peça no começo, e manter essa distância enquanto o dedo anda.", "Encaixar é comparar a posição da peça com a do alvo, com uma folga (tolerância).", "background-image com background-position mostra só um pedaço de uma foto: assim se corta a foto em peças.", "Embaralhar é trocar cada item com outro sorteado, do fim para o começo."],
    cola: [["el.style.left = x + \"px\"", "muda a posição na horizontal"], ["el.offsetLeft / el.offsetTop", "lê a posição atual"], ["addEventListener(\"pointerdown\", ...)", "dedo ou botão do mouse desceu"], ["e.clientX, e.clientY", "onde o ponteiro está na tela"], ["Math.abs(a - b) <= TOL", "perto o suficiente"], ["background-position: -120px 0", "mostra outro pedaço da foto"], ["touch-action: none", "no tablet, a página não rola enquanto arrasta"], ["[l[i], l[j]] = [l[j], l[i]]", "troca dois itens de lugar"]]
  },
  licoes: [
  /* ------------------------------------------------------------ */
  { id: "u7-l1", titulo: "Jogar e observar: Olhares de Macacu", minutos: 25,
    resumo: { aluno: "Jogue o quebra-cabeça do Atlas e descubra o que ele faz por dentro.", prof: "Análise do jogo de referência e decomposição em problemas menores." },
    objetivos: { aluno: ["Jogar o Olhares de Macacu", "Dividir o jogo em partes menores", "Relembrar o que você já sabe e vai usar"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Abra <b>atlasmacacu.com.br/olhares</b> e jogue pelo menos um nível. Enquanto joga, repare no que acontece quando você pega uma peça, quando solta longe do lugar e quando solta perto do lugar certo.</p>", prof: "<p>Peça que a turma jogue 5 minutos e anote observações. A conversa sobre o que o jogo faz, antes de qualquer código, é a etapa de decomposição: transformar um jogo inteiro em problemas pequenos.</p>" } },
      { t: "img", src: "img/olh-jogo.jpg", alt: "O jogo Olhares de Macacu: o quadro com a foto clarinha à esquerda e as peças soltas na bandeja à direita", leg: "Olhares de Macacu: o quadro à esquerda e as peças na bandeja. Foto do Casarão de Japuíba (Fundação MACATUR, Vinícius Maia e @guiademacacu)." },
      { t: "h", x: "O jogo em partes" },
      { t: "tab", cab: ["O que você vê", "O que o programa faz", "Lição"], linhas: [
        ["A peça fica num lugar exato da tela", "Muda a posição com left e top", "2"],
        ["O jogo sabe onde está o seu dedo", "Escuta os eventos do ponteiro", "3"],
        ["A peça acompanha o dedo", "Arrasta: mantém a distância entre dedo e peça", "4"],
        ["Perto do lugar certo, a peça se encaixa sozinha", "Compara posições com uma folga", "5"],
        ["Cada peça mostra um pedaço da foto", "Corta a foto com background-position", "6"],
        ["As peças começam bagunçadas", "Embaralha uma lista", "7"],
        ["Tudo junto", "O projeto: o seu quebra-cabeça", "8"]] },
      { t: "nota", tipo: "dica", titulo: "Relembre", x: "<p>Nesta unidade você vai usar: <a href=\"#u1-l6\">caixas no CSS</a>, <a href=\"#u2-l2\">listas</a>, <a href=\"#u2-l3\">repetição com for</a>, <a href=\"#u2-dom\">a página por dentro</a> (querySelector, createElement, classList), <a href=\"#u2-l4\">eventos</a> e <a href=\"#u2-funcoes\">funções</a>. Se alguma dessas palavras parecer estranha, volte na lição antes de seguir.</p>" },
      { t: "quiz", q: "No Olhares de Macacu, o que acontece quando você solta uma peça <b>perto</b> do lugar certo?", ops: ["Ela pula sozinha para a posição exata", "Ela volta para a bandeja", "Nada: precisa soltar no ponto exato"], certa: 0, exp: "O jogo aceita uma folga e completa o movimento. É isso que você vai programar na lição 5." },
      { t: "quiz", q: "Qual destas partes do jogo precisa <b>comparar a posição da peça com a do lugar certo</b>?", ops: ["A peça se encaixar sozinha", "As peças começarem bagunçadas", "Cada peça mostrar um pedaço da foto"], certa: 0, exp: "Para encaixar, o jogo mede a distância entre a peça e o lugar dela. Bagunçar é sortear; mostrar o pedaço é posicionar o fundo da peça." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u7-l2", titulo: "Posição na tela: left e top", minutos: 25,
    resumo: { aluno: "Coloque uma peça exatamente onde você quiser.", prof: "position: relative/absolute, left/top em pixels, style via JavaScript, offsetLeft/offsetTop." },
    objetivos: { aluno: ["Entender position: absolute", "Mudar left e top pelo JavaScript", "Criar a função mover"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Na Unidade 1, os elementos se arrumavam sozinhos na página, um depois do outro. Num quebra-cabeça, cada peça precisa ficar num ponto exato. Para isso, a <b>mesa</b> recebe <code>position: relative</code> e cada peça <code>position: absolute</code>. Aí <code>left</code> diz quantos pixels a peça fica da borda esquerda da mesa, e <code>top</code>, da borda de cima.</p>", prof: "<p>Com o contêiner em position: relative, left e top da peça (absolute) são medidos a partir do contêiner, e não da página. offsetLeft e offsetTop leem a posição atual (como número, sem \"px\").</p>" } },
      { t: "cod", lang: "css", x: `#mesa { position: relative; }
.peca { position: absolute; left: 120px; top: 60px; }` },
      { t: "txt", x: { aluno: "<p>Pelo JavaScript, a posição muda com <code>el.style.left</code> e <code>el.style.top</code>. Atenção: o valor é um texto com <b>px</b> no fim. E para <b>ler</b> onde a peça está, use <code>el.offsetLeft</code> e <code>el.offsetTop</code>, que já vêm como números.</p>" } },
      { t: "cod", lang: "js", x: `peca.style.left = 120 + "px";   // vira "120px"
console.log(peca.offsetLeft);   // 120` },
      { t: "pratica", id: "u7-p1", titulo: "Leve a peça para o lugar", xp: 30,
        inst: "<p>Complete a função <code>mover</code> e use-a para levar a peça até <b>x 200</b> e <b>y 100</b>.</p>",
        arqs: { "jogo.js": `const peca = document.querySelector("#peca");

// 1. Complete a função: ela coloca o elemento em x e y
function mover(el, x, y) {
  // escreva aqui
}

// 2. Use a função para levar a peça até x 200 e y 100
`, "index.html": `<div id="mesa">
  <div id="peca" class="peca"></div>
</div>`, "estilo.css": MESA_CSS },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. <code>mover(el, x, y)</code> muda <code>left</code> e <code>top</code> do elemento, em pixels.<br>2. A peça termina em x 200 e y 100.</p>",
          testes: [
            ["A função mover muda o left", d => { const t = d.createElement("div"); mover(t, 33, 44); return t.style.left === "33px"; }],
            ["A função mover muda o top", d => { const t = d.createElement("div"); mover(t, 33, 44); return t.style.top === "44px"; }],
            ["A peça está em x 200", d => d.querySelector("#peca").offsetLeft === 200],
            ["A peça está em y 100", d => d.querySelector("#peca").offsetTop === 100]
          ], dica: "Dentro da função: el.style.left = x + \"px\"; e o mesmo para top. Depois, chame mover(peca, 200, 100);" },
        solucao: { "jogo.js": `const peca = document.querySelector("#peca");

// 1. Complete a função: ela coloca o elemento em x e y
function mover(el, x, y) {
  el.style.left = x + "px";
  el.style.top = y + "px";
}

// 2. Use a função para levar a peça até x 200 e y 100
mover(peca, 200, 100);
` } },
      { t: "nota", tipo: "atencao", x: "<p>Esquecer o <b>\"px\"</b> é o erro mais comum: <code>peca.style.left = 200</code> não funciona, e a peça não sai do lugar.</p>" },
      { t: "quiz", leitura: true, q: "Depois deste código, onde a peça fica?", cod: `mover(peca, 50, 20);
mover(peca, peca.offsetLeft + 30, peca.offsetTop);`, ops: ["x 80 e y 20", "x 30 e y 20", "x 50 e y 50"], certa: 0, exp: "A segunda linha lê a posição atual (50) e soma 30. O top continua 20." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u7-l3", titulo: "Eventos do ponteiro: dedo, mouse ou caneta", minutos: 25,
    resumo: { aluno: "Descubra onde está o dedo (ou o mouse) e quando ele encosta e sai da tela.", prof: "pointerdown, pointermove, pointerup; coordenadas clientX/clientY e offsetX/offsetY; por que pointer e não mouse/touch." },
    objetivos: { aluno: ["Usar pointerdown, pointermove e pointerup", "Ler a posição do ponteiro", "Contar toques"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Na Unidade 2, você usou o evento <code>click</code>. Para arrastar, precisamos de mais detalhes. Os <b>eventos de ponteiro</b> funcionam igual com mouse, dedo e caneta:</p>", prof: "<p>Pointer Events unificam mouse, toque e caneta. Antes deles, era preciso tratar mousedown/touchstart separadamente. O Olhares de Macacu usa pointer events, e por isso funciona em computador, celular e tablet com o mesmo código.</p>" } },
      { t: "tab", cab: ["Evento", "Acontece quando…"], linhas: [["pointerdown", "o dedo encosta (ou o botão do mouse desce)"], ["pointermove", "o dedo ou o mouse se mexe"], ["pointerup", "o dedo sai da tela (ou o botão sobe)"]] },
      { t: "txt", x: { aluno: "<p>Cada evento traz um objeto, que costumamos chamar de <code>e</code>, com a posição do ponteiro. <code>e.clientX</code> e <code>e.clientY</code> contam a partir do canto da tela. <code>e.offsetX</code> e <code>e.offsetY</code> contam a partir do canto do elemento que recebeu o evento.</p>" } },
      { t: "cod", lang: "js", x: `area.addEventListener("pointermove", (e) => {
  console.log(e.offsetX, e.offsetY);
});` },
      { t: "pratica", id: "u7-p2", titulo: "O placar do dedo", xp: 30,
        inst: "<p>Mexa o mouse (ou o dedo) sobre a área para testar.</p>",
        arqs: { "jogo.js": `const area = document.querySelector("#area");
const pos = document.querySelector("#pos");
const toques = document.querySelector("#toques");
let total = 0;

// 1. Quando o ponteiro se mexer na área, mostre em #pos: x: 30, y: 40 (com os números de verdade)

// 2. Quando o dedo encostar na área, some 1 em total e mostre em #toques: Toques: 1

// 3. Quando o dedo sair, ponha a classe solto na área
`, "index.html": `<div id="area"></div>
<p id="pos">x: ?, y: ?</p>
<p id="toques">Toques: 0</p>`, "estilo.css": `body { font-family: Montserrat, Arial, sans-serif; margin: 12px; }
#area { width: 300px; height: 160px; background: #cfe6f7; outline: 3px solid #1d1d1b; touch-action: none; }
#area.solto { background: #c9ecc5; }
p { font-weight: 700; margin: 8px 0; }` },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. <code>pointermove</code> na área mostra <code>x: …, y: …</code> em <code>#pos</code>.<br>2. <code>pointerdown</code> conta os toques em <code>#toques</code>.<br>3. <code>pointerup</code> põe a classe <code>solto</code> na área.</p>",
          testes: [
            ["pointermove mostra a posição", d => { const w = d.defaultView, a = d.querySelector("#area"), r = a.getBoundingClientRect(); a.dispatchEvent(new w.PointerEvent("pointermove", { bubbles: true, clientX: r.left + 30, clientY: r.top + 40, pointerId: 1 })); return /x:\s*30\b/.test(d.querySelector("#pos").textContent) && /y:\s*40\b/.test(d.querySelector("#pos").textContent); }],
            ["pointerdown conta os toques", d => { const w = d.defaultView, a = d.querySelector("#area"), r = a.getBoundingClientRect(); for (let k = 0; k < 2; k++) a.dispatchEvent(new w.PointerEvent("pointerdown", { bubbles: true, clientX: r.left + 10, clientY: r.top + 10, pointerId: 1 })); return /Toques:\s*2\b/.test(d.querySelector("#toques").textContent); }],
            ["pointerup põe a classe solto", d => { const w = d.defaultView, a = d.querySelector("#area"); a.dispatchEvent(new w.PointerEvent("pointerup", { bubbles: true, pointerId: 1 })); return a.classList.contains("solto"); }]
          ], dica: "area.addEventListener(\"pointermove\", (e) => { pos.textContent = \"x: \" + e.offsetX + \", y: \" + e.offsetY; });" },
        solucao: { "jogo.js": `const area = document.querySelector("#area");
const pos = document.querySelector("#pos");
const toques = document.querySelector("#toques");
let total = 0;

// 1. Quando o ponteiro se mexer na área, mostre em #pos: x: 30, y: 40 (com os números de verdade)
area.addEventListener("pointermove", (e) => {
  pos.textContent = "x: " + e.offsetX + ", y: " + e.offsetY;
});

// 2. Quando o dedo encostar na área, some 1 em total e mostre em #toques: Toques: 1
area.addEventListener("pointerdown", () => {
  total = total + 1;
  toques.textContent = "Toques: " + total;
});

// 3. Quando o dedo sair, ponha a classe solto na área
area.addEventListener("pointerup", () => {
  area.classList.add("solto");
});
` } },
      { t: "nota", tipo: "curio", x: "<p>No CSS da área está <code>touch-action: none</code>. No tablet, isso impede que a página role ou dê zoom enquanto o dedo mexe na área. Sem essa linha, arrastar no tablet vira rolar a página.</p>" },
      { t: "quiz", q: "Qual evento acontece quando o dedo sai da tela?", ops: ["pointerup", "pointerdown", "pointermove"], certa: 0, exp: "up = para cima: o dedo (ou o botão do mouse) subiu." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u7-l4", titulo: "Arrastar uma peça", minutos: 30,
    resumo: { aluno: "Junte posição e eventos: a peça acompanha o dedo.", prof: "Estado de arrasto (flag), deslocamento inicial (dx, dy), escuta no document para movimentos rápidos." },
    objetivos: { aluno: ["Guardar se a peça está sendo arrastada", "Manter a distância entre o dedo e a peça", "Parar de arrastar quando o dedo sai"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Arrastar parece mágica, mas são três passos:</p><ol><li><b>pointerdown</b> na peça: anote que começou a arrastar e guarde a <b>distância</b> entre o dedo e o canto da peça (<code>dx</code> e <code>dy</code>). Assim a peça não pula para debaixo do dedo.</li><li><b>pointermove</b>: se está arrastando, mova a peça para a posição do dedo menos essa distância.</li><li><b>pointerup</b>: pare de arrastar.</li></ol>", prof: "<p>O pointermove é escutado no document, e não na peça: se o dedo andar rápido e sair de cima da peça, o arrasto continua. O jogo real usa setPointerCapture para o mesmo fim.</p>" } },
      { t: "mapa", arquivo: "jogo.js", intro: "Como o arquivo da prática está organizado:", partes: [["const peca", "pega a peça na página"], ["let arrastando, dx, dy", "a memória do arrasto"], ["function mover", "a função da lição anterior"], ["pointerdown na peça", "começa o arrasto e guarda dx e dy", true], ["pointermove no document", "move a peça enquanto arrasta", true], ["pointerup no document", "termina o arrasto", true]] },
      { t: "pratica", id: "u7-p3", titulo: "A peça que acompanha o dedo", xp: 40,
        inst: "<p>Arraste a peça laranja para testar.</p>",
        arqs: { "jogo.js": `const peca = document.querySelector("#peca");
let arrastando = false;
let dx = 0, dy = 0;

function mover(el, x, y) {
  el.style.left = x + "px";
  el.style.top = y + "px";
}

// 1. pointerdown na peça: arrastando vira true; guarde dx e dy
//    dx = e.clientX - peca.offsetLeft   (e o mesmo para dy com clientY e offsetTop)

// 2. pointermove no document: se arrastando, mova a peça para (e.clientX - dx, e.clientY - dy)

// 3. pointerup no document: arrastando vira false
`, "index.html": `<div id="mesa">
  <div id="peca" class="peca" style="left: 20px; top: 20px"></div>
</div>`, "estilo.css": MESA_CSS },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. Ao arrastar, a peça anda junto com o ponteiro.<br>2. Ela não pula para debaixo do dedo.<br>3. Depois de soltar, mexer o ponteiro não mexe a peça.</p>",
          testes: [
            ["A peça anda junto com o ponteiro", d => { const w = d.defaultView, p = d.querySelector("#peca"), r = p.getBoundingClientRect(), x0 = r.left + 10, y0 = r.top + 10, l0 = p.offsetLeft, t0 = p.offsetTop, o = (x, y) => ({ bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 1, pointerType: "mouse", isPrimary: true, buttons: 1 }); p.dispatchEvent(new w.PointerEvent("pointerdown", o(x0, y0))); p.dispatchEvent(new w.PointerEvent("pointermove", o(x0 + 50, y0 + 30))); p.dispatchEvent(new w.PointerEvent("pointerup", o(x0 + 50, y0 + 30))); return p.offsetLeft === l0 + 50 && p.offsetTop === t0 + 30; }],
            ["Funciona mesmo se o ponteiro sair de cima da peça", d => { const w = d.defaultView, p = d.querySelector("#peca"), r = p.getBoundingClientRect(), x0 = r.left + 10, y0 = r.top + 10, l0 = p.offsetLeft, o = (x, y) => ({ bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 1, pointerType: "mouse", isPrimary: true, buttons: 1 }); p.dispatchEvent(new w.PointerEvent("pointerdown", o(x0, y0))); d.dispatchEvent(new w.PointerEvent("pointermove", o(x0 + 150, y0))); d.dispatchEvent(new w.PointerEvent("pointerup", o(x0 + 150, y0))); return p.offsetLeft === l0 + 150; }],
            ["Depois de soltar, a peça para", d => { const w = d.defaultView, p = d.querySelector("#peca"), l0 = p.offsetLeft; d.dispatchEvent(new w.PointerEvent("pointermove", { bubbles: true, clientX: 5, clientY: 5, pointerId: 1 })); return p.offsetLeft === l0; }],
            ["Usa pointerdown, pointermove e pointerup", (d, s) => /pointerdown/.test(s.js) && /pointermove/.test(s.js) && /pointerup/.test(s.js)]
          ], dica: "No pointermove: if (arrastando) { mover(peca, e.clientX - dx, e.clientY - dy); }" },
        solucao: { "jogo.js": `const peca = document.querySelector("#peca");
let arrastando = false;
let dx = 0, dy = 0;

function mover(el, x, y) {
  el.style.left = x + "px";
  el.style.top = y + "px";
}

// 1. pointerdown na peça: arrastando vira true; guarde dx e dy
//    dx = e.clientX - peca.offsetLeft   (e o mesmo para dy com clientY e offsetTop)
peca.addEventListener("pointerdown", (e) => {
  arrastando = true;
  dx = e.clientX - peca.offsetLeft;
  dy = e.clientY - peca.offsetTop;
});

// 2. pointermove no document: se arrastando, mova a peça para (e.clientX - dx, e.clientY - dy)
document.addEventListener("pointermove", (e) => {
  if (arrastando) {
    mover(peca, e.clientX - dx, e.clientY - dy);
  }
});

// 3. pointerup no document: arrastando vira false
document.addEventListener("pointerup", () => {
  arrastando = false;
});
` } },
      { t: "quiz", leitura: true, q: "O dedo encosta na peça em clientX 130, e a peça está em offsetLeft 100. O dedo anda até clientX 200. Onde a peça fica?", cod: `dx = e.clientX - peca.offsetLeft;     // no pointerdown
mover(peca, e.clientX - dx, ...);     // no pointermove`, ops: ["left 170", "left 200", "left 130"], certa: 0, exp: "dx = 130 - 100 = 30. Depois, 200 - 30 = 170. A peça andou os mesmos 70 pixels do dedo." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u7-l5", titulo: "Encaixar no lugar certo", minutos: 30,
    resumo: { aluno: "Quando a peça chega perto do lugar dela, ela se encaixa sozinha.", prof: "Comparação com tolerância usando Math.abs, ajuste para a posição exata, bloqueio da peça encaixada." },
    objetivos: { aluno: ["Medir a distância com Math.abs", "Encaixar com uma folga (tolerância)", "Travar a peça encaixada"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Ninguém consegue soltar a peça no pixel exato. Por isso o jogo aceita uma <b>folga</b>, que chamamos de <b>tolerância</b>. A conta é: a distância na horizontal é menor que a folga? E na vertical também?</p><p><code>Math.abs</code> tira o sinal de um número: <code>Math.abs(-12)</code> é 12. Assim tanto faz se a peça passou um pouco para a esquerda ou para a direita.</p>", prof: "<p>O jogo real usa tolerância de 32% do tamanho da peça. Ao encaixar, a peça é colocada na posição exata do alvo, ganha a classe \"certa\" e deixa de aceitar arrasto.</p>" } },
      { t: "cod", lang: "js", x: `const perto = Math.abs(peca.offsetLeft - ALVO.x) <= TOL &&
              Math.abs(peca.offsetTop - ALVO.y) <= TOL;` },
      { t: "mapa", arquivo: "jogo.js", partes: [["ALVO e TOL", "onde a peça deve ficar e a folga"], ["arrasto", "o código da lição anterior, pronto"], ["function confere", "testa se está perto e encaixa", true], ["pointerup", "solta e chama confere", true]] },
      { t: "pratica", id: "u7-p4", titulo: "Encaixe no tracejado", xp: 40,
        inst: "<p>Arraste a peça até o quadrado tracejado.</p>",
        arqs: { "jogo.js": `const peca = document.querySelector("#peca");
const msg = document.querySelector("#msg");
const ALVO = { x: 260, y: 80 };
const TOL = 20;

${ARRASTO}

// 1. Complete confere(): se a peça estiver perto do ALVO (folga TOL),
//    mova-a para a posição exata, ponha a classe certa e escreva Encaixou! em #msg
function confere() {

}

// 2. No pointerup: se estava arrastando, pare e chame confere()
document.addEventListener("pointerup", () => {
  arrastando = false;
});

// 3. Desafio extra: peça certa não pode mais ser arrastada (dica: no pointerdown)
`, "index.html": `<div id="mesa">
  <div id="alvo" style="left: 260px; top: 80px"></div>
  <div id="peca" class="peca" style="left: 20px; top: 20px"></div>
</div>
<p id="msg"></p>`, "estilo.css": MESA_CSS },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. Solta longe: nada acontece.<br>2. Solta perto: a peça vai para o lugar exato, ganha a classe <code>certa</code> e aparece <b>Encaixou!</b>.<br>3. Depois de encaixada, não sai mais do lugar.</p>",
          testes: [
            ["Soltar longe não encaixa", d => { const w = d.defaultView, p = d.querySelector("#peca"), r = p.getBoundingClientRect(), x0 = r.left + 10, y0 = r.top + 10, o = (x, y) => ({ bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 1, pointerType: "mouse", isPrimary: true, buttons: 1 }); p.dispatchEvent(new w.PointerEvent("pointerdown", o(x0, y0))); p.dispatchEvent(new w.PointerEvent("pointermove", o(x0 + 60, y0 + 40))); p.dispatchEvent(new w.PointerEvent("pointerup", o(x0 + 60, y0 + 40))); return !p.classList.contains("certa") && p.offsetLeft !== 260; }],
            ["Soltar perto encaixa no lugar exato", d => { const w = d.defaultView, p = d.querySelector("#peca"), r = p.getBoundingClientRect(), x0 = r.left + 10, y0 = r.top + 10, ax = 260 + 9 - p.offsetLeft, ay = 80 - 8 - p.offsetTop, o = (x, y) => ({ bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 1, pointerType: "mouse", isPrimary: true, buttons: 1 }); p.dispatchEvent(new w.PointerEvent("pointerdown", o(x0, y0))); p.dispatchEvent(new w.PointerEvent("pointermove", o(x0 + ax, y0 + ay))); p.dispatchEvent(new w.PointerEvent("pointerup", o(x0 + ax, y0 + ay))); return p.offsetLeft === 260 && p.offsetTop === 80; }],
            ["A peça encaixada tem a classe certa", d => d.querySelector("#peca").classList.contains("certa")],
            ["Aparece Encaixou!", d => /Encaixou!/.test(d.querySelector("#msg").textContent)],
            ["A peça encaixada não sai mais", d => { const w = d.defaultView, p = d.querySelector("#peca"), r = p.getBoundingClientRect(), x0 = r.left + 10, y0 = r.top + 10, o = (x, y) => ({ bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 1, pointerType: "mouse", isPrimary: true, buttons: 1 }); p.dispatchEvent(new w.PointerEvent("pointerdown", o(x0, y0))); p.dispatchEvent(new w.PointerEvent("pointermove", o(x0 - 100, y0))); p.dispatchEvent(new w.PointerEvent("pointerup", o(x0 - 100, y0))); return p.offsetLeft === 260; }]
          ], dica: "Em confere: if (Math.abs(peca.offsetLeft - ALVO.x) <= TOL && Math.abs(peca.offsetTop - ALVO.y) <= TOL) { ... }. No pointerdown, comece com: if (peca.classList.contains(\"certa\")) return;" },
        solucao: { "jogo.js": `const peca = document.querySelector("#peca");
const msg = document.querySelector("#msg");
const ALVO = { x: 260, y: 80 };
const TOL = 20;

let arrastando = false;
let dx = 0, dy = 0;

function mover(el, x, y) {
  el.style.left = x + "px";
  el.style.top = y + "px";
}

peca.addEventListener("pointerdown", (e) => {
  if (peca.classList.contains("certa")) return;
  arrastando = true;
  dx = e.clientX - peca.offsetLeft;
  dy = e.clientY - peca.offsetTop;
});

document.addEventListener("pointermove", (e) => {
  if (arrastando) {
    mover(peca, e.clientX - dx, e.clientY - dy);
  }
});

// 1. Complete confere(): se a peça estiver perto do ALVO (folga TOL),
//    mova-a para a posição exata, ponha a classe certa e escreva Encaixou! em #msg
function confere() {
  const perto = Math.abs(peca.offsetLeft - ALVO.x) <= TOL && Math.abs(peca.offsetTop - ALVO.y) <= TOL;
  if (perto) {
    mover(peca, ALVO.x, ALVO.y);
    peca.classList.add("certa");
    msg.textContent = "Encaixou!";
  }
}

// 2. No pointerup: se estava arrastando, pare e chame confere()
document.addEventListener("pointerup", () => {
  if (!arrastando) return;
  arrastando = false;
  confere();
});

// 3. Desafio extra: peça certa não pode mais ser arrastada (dica: no pointerdown)
` } },
      { t: "quiz", leitura: true, q: "Com TOL = 20 e o alvo em x 260, em qual destas posições a peça encaixa na horizontal?", cod: `Math.abs(peca.offsetLeft - 260) <= 20`, ops: ["245", "235", "285"], certa: 0, exp: "|245 - 260| = 15, que é menor que 20. As outras ficam a 25 de distância." },
      { t: "nota", tipo: "dica", x: "<p>Teste mudando o TOL. Com 5, fica difícil; com 80, a peça encaixa de qualquer jeito. Os jogos bons escolhem a folga com cuidado: nem frustrante, nem fácil demais.</p>" }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u7-l6", titulo: "Cortar a foto em peças", minutos: 30,
    resumo: { aluno: "Mostre só um pedaço da foto em cada peça, usando laços dentro de laços.", prof: "background-image, background-size, background-position negativos; laços aninhados para linhas e colunas; dataset." },
    objetivos: { aluno: ["Mostrar um pedaço da foto com background-position", "Criar várias peças com dois laços", "Guardar a linha e a coluna de cada peça"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>O jogo não corta a foto de verdade. Cada peça mostra a <b>foto inteira</b> como fundo, mas empurrada para o lado, e só um pedaço aparece pela \"janelinha\" da peça. Quem empurra é o <code>background-position</code>: para mostrar o pedaço da coluna 2, empurramos a foto 2 peças para a esquerda.</p>", prof: "<p>Técnica clássica de sprites. Com peças de 120 px, a peça (linha l, coluna c) usa background-position: -c·120px -l·120px, e background-size igual ao tamanho do quadro. O jogo real recorta em canvas para desenhar as abas redondas; aqui usamos peças quadradas.</p>" } },
      { t: "img", src: "img/pedra-farao.jpg", alt: "Pedra do Faraó, em Santa Fé, Cachoeiras de Macacu", leg: "A foto do quebra-cabeça: Pedra do Faraó, em Santa Fé (foto: PitBull Aventura, Atlas Macacu, p. 85). Ela tem 480 × 360 pixels: 4 colunas e 3 linhas de 120." },
      { t: "cod", lang: "css", x: `.peca {
  background-image: url(img/pedra-farao.jpg);
  background-size: 480px 360px;
  background-position: -240px -120px;   /* coluna 2, linha 1 */
}` },
      { t: "txt", x: { aluno: "<p>Para criar as 12 peças, usamos um <b>laço dentro de outro</b>: o de fora passa pelas linhas, o de dentro pelas colunas. Cada peça guarda a sua linha e a sua coluna em <code>peca.dataset.l</code> e <code>peca.dataset.c</code>, para o jogo saber onde é o lugar dela.</p>" } },
      { t: "pratica", id: "u7-p5", titulo: "A foto em 12 pedaços", xp: 40,
        inst: "<p>As peças ficam no lugar certo, formando a foto. Depois, na lição 7, elas vão ser espalhadas.</p>",
        arqs: { "jogo.js": `const quadro = document.querySelector("#quadro");
const TAM = 120;

// Complete: crie lin × col peças dentro do quadro
function criarPecas(lin, col) {
  for (let l = 0; l < lin; l++) {
    for (let c = 0; c < col; c++) {
      // 1. crie uma div com a classe peca
      // 2. guarde a linha e a coluna: peca.dataset.l = l; peca.dataset.c = c;
      // 3. posição: left c * TAM, top l * TAM
      // 4. backgroundPosition: (-c * TAM) + "px " + (-l * TAM) + "px"
      // 5. coloque a peça dentro do quadro
    }
  }
}

criarPecas(3, 4);
`, "index.html": `<div id="quadro"></div>`, "estilo.css": `body { font-family: Montserrat, Arial, sans-serif; margin: 12px; background: #eaf3fb; }
#quadro { position: relative; width: 480px; height: 360px; outline: 3px solid #1d1d1b; background: #fff; }
.peca { position: absolute; width: 120px; height: 120px; box-sizing: border-box; border: 1px solid rgba(255,255,255,.7);
  background-image: url(img/pedra-farao.jpg); background-size: 480px 360px; }` },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. O quadro tem 12 peças.<br>2. Cada peça guarda a linha e a coluna.<br>3. Cada peça está no lugar e mostra o pedaço certo da foto.</p>",
          testes: [
            ["12 peças no quadro", d => d.querySelectorAll("#quadro .peca").length === 12],
            ["Cada peça guarda linha e coluna", d => [...d.querySelectorAll("#quadro .peca")].every(p => p.dataset.l !== undefined && p.dataset.c !== undefined)],
            ["Linhas de 0 a 2 e colunas de 0 a 3", d => { const ps = [...d.querySelectorAll("#quadro .peca")]; return new Set(ps.map(p => p.dataset.l + "," + p.dataset.c)).size === 12 && ps.every(p => +p.dataset.l <= 2 && +p.dataset.c <= 3); }],
            ["Cada peça está no lugar dela", d => [...d.querySelectorAll("#quadro .peca")].every(p => p.offsetLeft === p.dataset.c * 120 && p.offsetTop === p.dataset.l * 120)],
            ["Cada peça mostra o pedaço certo", d => [...d.querySelectorAll("#quadro .peca")].every(p => { const w = d.defaultView, bp = w.getComputedStyle(p).backgroundPosition.split(" "); return parseFloat(bp[0]) === -p.dataset.c * 120 && parseFloat(bp[1]) === -p.dataset.l * 120; })]
          ], dica: "Dentro do laço: const peca = document.createElement(\"div\"); peca.className = \"peca\"; ... peca.style.backgroundPosition = (-c * TAM) + \"px \" + (-l * TAM) + \"px\"; quadro.appendChild(peca);" },
        solucao: { "jogo.js": `const quadro = document.querySelector("#quadro");
const TAM = 120;

// Complete: crie lin × col peças dentro do quadro
function criarPecas(lin, col) {
  for (let l = 0; l < lin; l++) {
    for (let c = 0; c < col; c++) {
      const peca = document.createElement("div");
      peca.className = "peca";
      peca.dataset.l = l;
      peca.dataset.c = c;
      peca.style.left = c * TAM + "px";
      peca.style.top = l * TAM + "px";
      peca.style.backgroundPosition = (-c * TAM) + "px " + (-l * TAM) + "px";
      quadro.appendChild(peca);
    }
  }
}

criarPecas(3, 4);
` } },
      { t: "quiz", leitura: true, q: "Com peças de 120 px, qual background-position mostra a peça da <b>linha 2, coluna 1</b>?", cod: `peca.style.backgroundPosition = (-c * TAM) + "px " + (-l * TAM) + "px";`, ops: ["-120px -240px", "-240px -120px", "120px 240px"], certa: 0, exp: "Primeiro vem o horizontal (coluna 1 → -120px), depois o vertical (linha 2 → -240px). Negativo porque a foto é empurrada para a esquerda e para cima." },
      { t: "nota", tipo: "curio", x: "<p>A Pedra do Faraó fica em Santa Fé. No Atlas impresso, os patrimônios aparecem numa página com mapa e fotos. No site, a aba Patrimônios recebe fotos da comunidade, e cada foto aprovada vira automaticamente um quebra-cabeça novo no Olhares de Macacu.</p>" }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u7-l7", titulo: "Embaralhar e espalhar", minutos: 25,
    resumo: { aluno: "Bagunce a ordem das peças de um jeito justo.", prof: "Algoritmo de Fisher-Yates (embaralhamento uniforme), troca por desestruturação, Math.random e Math.floor." },
    objetivos: { aluno: ["Trocar dois itens de lugar numa lista", "Embaralhar uma lista inteira", "Espalhar as peças pela bandeja"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Para bagunçar as peças, o jogo embaralha uma lista. O jeito justo é o de um baralho bem misturado: começando do <b>fim</b> da lista, troque cada item com outro sorteado entre ele e o começo. Na Unidade 3 você sorteou sem repetir; agora o sorteio decide a <b>ordem</b> de todos.</p>", prof: "<p>Fisher-Yates produz todas as permutações com a mesma chance. A alternativa ingênua, lista.sort(() => Math.random() - 0.5), é enviesada e deve ser evitada. A troca [a, b] = [b, a] usa desestruturação de arrays.</p>" } },
      { t: "cod", lang: "js", x: `for (let i = lista.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));   // sorteia de 0 até i
  [lista[i], lista[j]] = [lista[j], lista[i]];      // troca os dois
}` },
      { t: "pratica", id: "u7-p6", titulo: "A ordem bagunçada", xp: 35,
        inst: "<p>A cada vez que a prática roda, a ordem muda.</p>",
        arqs: { "jogo.js": `const fila = document.querySelector("#fila");
const pecas = ["Peça 1", "Peça 2", "Peça 3", "Peça 4", "Peça 5", "Peça 6"];

// 1. Complete: embaralha a lista e devolve a mesma lista bagunçada
function embaralhar(lista) {

  return lista;
}

// 2. Embaralhe as peças e mostre cada uma num <li> dentro de #fila
`, "index.html": `<ol id="fila"></ol>`, "estilo.css": `body { font-family: Montserrat, Arial, sans-serif; margin: 12px; }
li { font-weight: 700; margin: 4px 0; padding: 6px 10px; background: #fde4d3; border: 2px solid #1d1d1b; width: 120px; }` },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. <code>embaralhar</code> devolve os mesmos itens, em outra ordem (quase sempre).<br>2. <code>#fila</code> mostra as 6 peças.</p>",
          testes: [
            ["embaralhar mantém todos os itens", () => { const r = embaralhar([1, 2, 3, 4, 5, 6, 7, 8]); return Array.isArray(r) && r.length === 8 && r.slice().sort((a, b) => a - b).join() === "1,2,3,4,5,6,7,8"; }],
            ["embaralhar muda a ordem", () => { let mudou = 0; for (let k = 0; k < 20; k++) if (embaralhar([1, 2, 3, 4, 5, 6, 7, 8]).join() !== "1,2,3,4,5,6,7,8") mudou++; return mudou >= 15; }],
            ["Todas as posições podem receber qualquer item", () => { const vistos = new Set(); for (let k = 0; k < 200; k++) vistos.add(embaralhar([1, 2, 3, 4])[0]); return vistos.size === 4; }],
            ["#fila mostra as 6 peças", d => { const li = [...d.querySelectorAll("#fila li")].map(x => x.textContent.trim()); return li.length === 6 && li.slice().sort().join() === ["Peça 1", "Peça 2", "Peça 3", "Peça 4", "Peça 5", "Peça 6"].join(); }]
          ], dica: "Use o laço do exemplo dentro da função. Depois: for (const p of embaralhar(pecas)) { const li = document.createElement(\"li\"); li.textContent = p; fila.appendChild(li); }" },
        solucao: { "jogo.js": `const fila = document.querySelector("#fila");
const pecas = ["Peça 1", "Peça 2", "Peça 3", "Peça 4", "Peça 5", "Peça 6"];

// 1. Complete: embaralha a lista e devolve a mesma lista bagunçada
function embaralhar(lista) {
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [lista[i], lista[j]] = [lista[j], lista[i]];
  }
  return lista;
}

// 2. Embaralhe as peças e mostre cada uma num <li> dentro de #fila
for (const p of embaralhar(pecas)) {
  const li = document.createElement("li");
  li.textContent = p;
  fila.appendChild(li);
}
` } },
      { t: "txt", x: { aluno: "<p>No quebra-cabeça, embaralhar decide em que <b>ordem</b> as peças aparecem. Para <b>espalhar</b>, cada peça ganha um <code>left</code> e um <code>top</code> sorteados dentro da bandeja. Você vai fazer isso no projeto.</p>" } },
      { t: "quiz", leitura: true, q: "Na primeira volta do laço, com uma lista de 6 itens, de onde até onde o j pode ser sorteado?", cod: `const j = Math.floor(Math.random() * (i + 1));`, ops: ["De 0 até 5", "De 1 até 6", "De 0 até 6"], certa: 0, exp: "Na primeira volta, i = 5. Math.random() * 6 vai de 0 até quase 6, e Math.floor deixa 0, 1, 2, 3, 4 ou 5." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u7-l8", titulo: "Projeto: o seu quebra-cabeça", minutos: 50,
    resumo: { aluno: "Junte tudo e monte o seu Olhares de Macacu. Desta vez, com menos receita.", prof: "Projeto integrador com andaime reduzido: o estudante organiza o código a partir de um plano, reaproveitando as lições anteriores." },
    objetivos: { aluno: ["Planejar o jogo em etapas", "Reaproveitar o código das lições", "Testar com colegas e personalizar"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Agora é com você. O arquivo começa só com as constantes e o plano. Volte às lições anteriores quando precisar: <b>procurar no que você já fez é parte do trabalho de quem programa</b>. Faça uma etapa de cada vez e veja funcionando antes de passar para a próxima.</p>", prof: "<p>Andaime reduzido de propósito, rumo à autonomia (a Unidade 12 não terá passo a passo). Incentive as duplas a escrever primeiro a sequência de etapas em português e só depois o código. As verificações automáticas conferem o comportamento, não um jeito único de escrever.</p>" } },
      { t: "mapa", arquivo: "jogo.js", intro: "Um jeito de organizar (não é o único):", partes: [["constantes", "foto, linhas, colunas, tamanho e folga"], ["criarPecas", "lição 6: cria as peças com o pedaço da foto", true], ["embaralhar e espalhar", "lição 7: sorteia a posição de cada peça na bandeja", true], ["arrastar", "lição 4: agora com várias peças, guardando qual está sendo arrastada", true], ["confere", "lição 5: o alvo de cada peça vem da linha e da coluna dela", true], ["vitória", "quando todas estiverem certas, a mensagem final", true]] },
      { t: "nota", tipo: "dica", titulo: "Várias peças", x: "<p>Com uma peça só, bastava <code>arrastando = true</code>. Com várias, guarde <b>qual</b> peça está sendo arrastada: <code>let atual = null;</code> No pointerdown, <code>atual = e.target;</code> No pointerup, <code>atual = null;</code></p>" },
      { t: "pratica", id: "u7-p7", titulo: "Olhares de Macacu: a sua versão", xp: 80,
        inst: "<p>Arraste as peças da bandeja (à direita) para o quadro (à esquerda).</p>",
        arqs: { "jogo.js": `const mesa = document.querySelector("#mesa");
const msg = document.querySelector("#msg");
const FOTO = "img/pedra-farao.jpg";   // mostrada em 360 x 270
const LIN = 3, COL = 4, TAM = 90, TOL = 20;
const BANDEJA = { x: 380, y: 0, largura: 200, altura: 270 };

// Plano:
// 1. Crie as LIN x COL peças dentro da #mesa, cada uma com o pedaço certo da FOTO
//    (guarde a linha e a coluna em dataset)
// 2. Espalhe as peças em posições sorteadas dentro da BANDEJA
// 3. Arraste qualquer peça (guarde qual está sendo arrastada)
// 4. Ao soltar perto do lugar certo (left = c * TAM, top = l * TAM), encaixe com a classe certa
// 5. Quando todas estiverem certas, escreva em #msg: Parabéns! Você montou a foto.
`, "index.html": `<div id="mesa">
  <div id="quadro"></div>
</div>
<p id="msg">Monte a foto da Pedra do Faraó.</p>`, "estilo.css": `body { font-family: Montserrat, Arial, sans-serif; margin: 10px; background: #eaf3fb; }
#mesa { position: relative; width: 580px; height: 270px; background: #d9ecf8; }
#quadro { position: absolute; left: 0; top: 0; width: 360px; height: 270px; background: #fff; outline: 3px solid #1d1d1b; }
.peca { position: absolute; width: 90px; height: 90px; box-sizing: border-box; border: 2px solid #1d1d1b; touch-action: none; cursor: grab;
  background-size: 360px 270px; box-shadow: 3px 3px 0 rgba(0,0,0,.25); }
.peca.certa { border-color: transparent; box-shadow: none; cursor: default; }
#msg { font-weight: 800; font-size: 18px; }` },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. A mesa tem 12 peças, cada uma com linha e coluna.<br>2. Elas começam fora do lugar, espalhadas pela bandeja.<br>3. Peça solta longe do lugar não encaixa.<br>4. Peça solta perto do lugar vai para a posição exata e ganha a classe <code>certa</code>.<br>5. Com todas certas, aparece <b>Parabéns</b> em <code>#msg</code>.</p>",
          testes: [
            ["12 peças com linha e coluna", d => { const ps = [...d.querySelectorAll("#mesa .peca")]; return ps.length === 12 && new Set(ps.map(p => p.dataset.l + "," + p.dataset.c)).size === 12; }],
            ["Cada peça mostra o pedaço certo da foto", d => [...d.querySelectorAll("#mesa .peca")].every(p => { const cs = d.defaultView.getComputedStyle(p), bp = cs.backgroundPosition.split(" "); return /pedra-farao/.test(cs.backgroundImage) && parseFloat(bp[0]) === -p.dataset.c * 90 && parseFloat(bp[1]) === -p.dataset.l * 90; })],
            ["As peças começam na bandeja", d => [...d.querySelectorAll("#mesa .peca")].every(p => p.offsetLeft >= 360)],
            ["Soltar longe não encaixa", d => { const w = d.defaultView, p = d.querySelector("#mesa .peca"), r = p.getBoundingClientRect(), x0 = r.left + 20, y0 = r.top + 20, o = (x, y) => ({ bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 1, pointerType: "mouse", isPrimary: true, buttons: 1 }); const tx = p.dataset.c * 90 + 55 - p.offsetLeft, ty = p.dataset.l * 90 + 45 - p.offsetTop; p.dispatchEvent(new w.PointerEvent("pointerdown", o(x0, y0))); p.dispatchEvent(new w.PointerEvent("pointermove", o(x0 + tx, y0 + ty))); p.dispatchEvent(new w.PointerEvent("pointerup", o(x0 + tx, y0 + ty))); return !p.classList.contains("certa"); }],
            ["Soltar perto encaixa no lugar exato", d => { const w = d.defaultView, p = d.querySelector("#mesa .peca"), r = p.getBoundingClientRect(), x0 = r.left + 20, y0 = r.top + 20, o = (x, y) => ({ bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 1, pointerType: "mouse", isPrimary: true, buttons: 1 }); const tx = p.dataset.c * 90 + 10 - p.offsetLeft, ty = p.dataset.l * 90 - 10 - p.offsetTop; p.dispatchEvent(new w.PointerEvent("pointerdown", o(x0, y0))); p.dispatchEvent(new w.PointerEvent("pointermove", o(x0 + tx, y0 + ty))); p.dispatchEvent(new w.PointerEvent("pointerup", o(x0 + tx, y0 + ty))); return p.classList.contains("certa") && p.offsetLeft === p.dataset.c * 90 && p.offsetTop === p.dataset.l * 90; }],
            ["Ainda não é vitória com uma peça só", d => !/Parab[eé]ns/i.test(d.querySelector("#msg").textContent)],
            ["Com todas certas, aparece Parabéns", d => { const w = d.defaultView, o = (x, y) => ({ bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 1, pointerType: "mouse", isPrimary: true, buttons: 1 }); for (const p of [...d.querySelectorAll("#mesa .peca")]) { if (p.classList.contains("certa")) continue; const r = p.getBoundingClientRect(), x0 = r.left + 20, y0 = r.top + 20, tx = p.dataset.c * 90 + 5 - p.offsetLeft, ty = p.dataset.l * 90 + 5 - p.offsetTop; p.dispatchEvent(new w.PointerEvent("pointerdown", o(x0, y0))); p.dispatchEvent(new w.PointerEvent("pointermove", o(x0 + tx, y0 + ty))); p.dispatchEvent(new w.PointerEvent("pointerup", o(x0 + tx, y0 + ty))); } return [...d.querySelectorAll("#mesa .peca")].every(p => p.classList.contains("certa")) && /Parab[eé]ns/i.test(d.querySelector("#msg").textContent); }]
          ], dica: "Siga o plano: comece por criarPecas (copie da lição 6, trocando quadro por mesa e TAM pelo tamanho). Depois espalhe com left = BANDEJA.x + sorteio. Para arrastar várias, use let atual = null e e.target." },
        solucao: { "jogo.js": `const mesa = document.querySelector("#mesa");
const msg = document.querySelector("#msg");
const FOTO = "img/pedra-farao.jpg";   // mostrada em 360 x 270
const LIN = 3, COL = 4, TAM = 90, TOL = 20;
const BANDEJA = { x: 380, y: 0, largura: 200, altura: 270 };

// Plano:
// 1. Crie as LIN x COL peças dentro da #mesa, cada uma com o pedaço certo da FOTO
//    (guarde a linha e a coluna em dataset)
const pecas = [];
for (let l = 0; l < LIN; l++) {
  for (let c = 0; c < COL; c++) {
    const p = document.createElement("div");
    p.className = "peca";
    p.dataset.l = l;
    p.dataset.c = c;
    p.style.backgroundImage = "url(" + FOTO + ")";
    p.style.backgroundPosition = (-c * TAM) + "px " + (-l * TAM) + "px";
    mesa.appendChild(p);
    pecas.push(p);
  }
}

// 2. Espalhe as peças em posições sorteadas dentro da BANDEJA
function mover(el, x, y) {
  el.style.left = x + "px";
  el.style.top = y + "px";
}
function sorteio(max) {
  return Math.floor(Math.random() * max);
}
for (const p of pecas) {
  mover(p, BANDEJA.x + sorteio(BANDEJA.largura - TAM), BANDEJA.y + sorteio(BANDEJA.altura - TAM));
}

// 3. Arraste qualquer peça (guarde qual está sendo arrastada)
let atual = null;
let dx = 0, dy = 0;
mesa.addEventListener("pointerdown", (e) => {
  const p = e.target;
  if (!p.classList.contains("peca") || p.classList.contains("certa")) return;
  atual = p;
  dx = e.clientX - p.offsetLeft;
  dy = e.clientY - p.offsetTop;
  mesa.appendChild(p);
});
document.addEventListener("pointermove", (e) => {
  if (atual) {
    mover(atual, e.clientX - dx, e.clientY - dy);
  }
});

// 4. Ao soltar perto do lugar certo (left = c * TAM, top = l * TAM), encaixe com a classe certa
document.addEventListener("pointerup", () => {
  if (!atual) return;
  const p = atual;
  atual = null;
  const x = p.dataset.c * TAM, y = p.dataset.l * TAM;
  if (Math.abs(p.offsetLeft - x) <= TOL && Math.abs(p.offsetTop - y) <= TOL) {
    mover(p, x, y);
    p.classList.add("certa");
    vitoria();
  }
});

// 5. Quando todas estiverem certas, escreva em #msg: Parabéns! Você montou a foto.
function vitoria() {
  if (pecas.every(p => p.classList.contains("certa"))) {
    msg.textContent = "Parabéns! Você montou a foto.";
  }
}
` } },
      { t: "h", x: "Deixe com a sua cara" },
      { t: "txt", x: { aluno: "<p>Algumas ideias para personalizar (cada uma usa algo que você já aprendeu):</p><ul><li>trocar a foto por <code>img/focinho-porco.jpg</code> (Pedra do Focinho de Porco, foto Friburgo Trekking) e mudar a mensagem;</li><li>contar as jogadas e mostrar no final;</li><li>colocar um cronômetro (Unidade 3);</li><li>mostrar a foto clarinha no fundo do quadro, como no jogo real, com <code>opacity</code>;</li><li>salvar o melhor tempo no navegador (Unidade 3).</li></ul>", prof: "<p>Para a avaliação, peça um curto diário de bordo: o que planejou, que erro apareceu, como resolveu. Para avançados, proponha peças de tamanhos diferentes ou girar a peça com um toque (o jogo real gira nos níveis altos).</p>" } },
      { t: "conf", id: "u7-proj", x: "Testei o meu quebra-cabeça com um colega e fiz pelo menos uma personalização", xp: 30 },
      { t: "h", x: "Desafio aberto: Um quebra-cabeça que você inventa" },
      { t: "txt", x: { aluno: "<p>Faça um quebra-cabeça diferente do que a lição pediu: por exemplo, peças que giram, um mapa do município em vez de foto, ou um modo com tempo. Você decide como. Aqui não há correção automática: quem confere é você, com a lista abaixo, e alguém que teste o seu jogo.</p>", prof: "<p>Desafio sem testes automáticos, para treinar autonomia. Avalie pela lista de critérios e pela conversa com o estudante sobre as escolhas que ele fez.</p>" } },
      { t: "tab", cab: ["Critério", "Como conferir"], linhas: [["As peças podem ser arrastadas com o dedo e com o mouse", "Teste e marque se está ok"], ["O jogo sabe quando terminou", "Teste e marque se está ok"], ["Tem uma imagem ou informação de Cachoeiras de Macacu, com crédito", "Teste e marque se está ok"], ["Outra pessoa jogou sem precisar de explicação", "Teste e marque se está ok"]] },
      { t: "conf", id: "conf-u7-aberto", x: "Fiz o desafio aberto e conferi todos os critérios", xp: 40 }
    ] }
  ]
});
})();
