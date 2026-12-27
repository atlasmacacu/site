/* Unidade 9 · Fases feitas de dados (Corre, Lontrilha!) — parte 2: Mais jogos do Atlas */
window.CURSO = window.CURSO || { unidades: [] };
(function () {
const FASE = `const FASE = [
  "...",
  ".G.",
  "X..",
  ".GX",
  "...",
  "G.X",
  "XG.",
  "..G",
  ".X.",
  "G.G",
  "X.X",
  ".G.",
  "..X",
  "GX.",
  "..."
];`;
const CONST = `const LARG = 300, ALT = 420, CEL = 60, Y_LONTRA = 340;`;
const HTML_PISTA = `<div class="jogo">
  <p id="placar">Goiabas: 0</p>
  <canvas id="tela" width="300" height="420"></canvas>
  <div class="bts"><button id="esq">◀</button><button id="dir">▶</button></div>
  <p id="msg"></p>
</div>`;
const CSS_PISTA = `body { font-family: Montserrat, Arial, sans-serif; margin: 10px; background: #fdf3e6; }
.jogo { display: flex; flex-direction: column; align-items: center; gap: 6px; }
#tela { border: 4px solid #1d1d1b; border-radius: 6px; max-width: 100%; }
.bts { display: flex; gap: 12px; }
.bts button { font-size: 22px; width: 70px; height: 48px; border: 3px solid #1d1d1b; background: #fff; border-radius: 8px; }
#placar, #msg { font-weight: 800; margin: 0; min-height: 1.3em; }`;
const DESENHAR = `const tela = document.querySelector("#tela");
const ctx = tela.getContext("2d");
const foto = new Image();
foto.src = "img/lontrilha.png";

function desenhar(dist) {
  ctx.fillStyle = "#c9a26b";                       // chão de terra
  ctx.fillRect(0, 0, LARG, ALT);
  ctx.strokeStyle = "#7a5a32";                     // linhas entre os trilhos
  ctx.lineWidth = 3;
  for (let t = 1; t < 3; t++) {
    ctx.beginPath(); ctx.moveTo(t * 100, 0); ctx.lineTo(t * 100, ALT); ctx.stroke();
  }
  for (let k = 0; k < grade.length; k++) {
    const y = Y_LONTRA - (k * CEL - dist);
    if (y < -CEL || y > ALT + CEL) continue;       // fora da tela: nem desenha
    for (let t = 0; t < 3; t++) {
      const x = t * 100 + 50, s = grade[k][t];
      if (s === "X") { ctx.fillStyle = "#5b3a1e"; ctx.fillRect(x - 35, y - 20, 70, 40); }
      if (s === "G") { ctx.fillStyle = "#9ccc3c"; ctx.beginPath(); ctx.arc(x, y, 14, 0, Math.PI * 2); ctx.fill(); }
    }
  }
  ctx.drawImage(foto, trilho * 100 + 50 - 28, Y_LONTRA - 28, 56, 56);
}`;
const LACO = `let dist = 0, trilho = 1, rodando = true;
const VEL = 2;

function mudar(d) {
  trilho = Math.max(0, Math.min(2, trilho + d));
}
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") mudar(-1);
  if (e.key === "ArrowRight") mudar(1);
});
document.querySelector("#esq").addEventListener("click", () => mudar(-1));
document.querySelector("#dir").addEventListener("click", () => mudar(1));`;
const CONFERIR = `let goiabas = 0, fim = "";

function conferir() {
  const k = Math.floor((dist + CEL / 2) / CEL);    // a linha que está embaixo da Lontrilha
  if (k >= grade.length) { fim = "venceu"; return; }
  const s = grade[k][trilho];
  if (s === "X") fim = "bateu";
  if (s === "G") { goiabas++; grade[k][trilho] = "."; }
}

function quadro() {
  if (rodando && !fim) { dist += VEL; conferir(); }
  desenhar(dist);
  document.querySelector("#placar").textContent = "Goiabas: " + goiabas;
  if (fim === "bateu") document.querySelector("#msg").textContent = "Bateu! A tromba d'água alcançou a Lontrilha.";
  if (fim === "venceu") document.querySelector("#msg").textContent = "Chegou! " + goiabas + " goiabas.";
  requestAnimationFrame(quadro);
}
requestAnimationFrame(quadro);`;
const VALIDA = `const CHAVE = "faseLontrilha";
const PADRAO = ["...", ".G.", "X..", "..G", ".X.", "G.."];

function valida(linhas) {
  if (!Array.isArray(linhas) || linhas.length < 3) return false;
  return linhas.every(l => typeof l === "string" && l.length === 3 && l !== "XXX" && l.split("").every(s => ".XG".includes(s)));
}
function salvar(linhas) {
  if (!valida(linhas)) return false;
  localStorage.setItem(CHAVE, JSON.stringify(linhas));
  return true;
}
function carregar() {
  try {
    const l = JSON.parse(localStorage.getItem(CHAVE));
    return valida(l) ? l : PADRAO;
  } catch (e) {
    return PADRAO;
  }
}`;
const EDITOR_CSS = `body { font-family: Montserrat, Arial, sans-serif; margin: 10px; background: #fdf3e6; }
#editor { display: grid; grid-template-columns: repeat(3, 56px); gap: 3px; width: max-content; border: 4px solid #1d1d1b; padding: 3px; background: #c9a26b; }
.cel { width: 56px; height: 40px; border: 0; border-radius: 4px; font: 800 20px Montserrat, Arial, sans-serif; background: #e8d3ad; }
.cel[data-s="X"] { background: #5b3a1e; color: #fff; }
.cel[data-s="G"] { background: #9ccc3c; }
#saida { font-family: monospace; font-size: 12px; word-break: break-all; background: #fff; padding: 6px; border: 2px solid #1d1d1b; }
button { font-family: inherit; }`;
const EDITOR = `const SIMB = [".", "X", "G"];
const ed = document.querySelector("#editor");

function montar() {
  ed.innerHTML = "";
  for (let k = fase.length - 1; k >= 0; k--) {     // a última linha fica no alto: a pista corre para cima
    for (let t = 0; t < 3; t++) {
      const b = document.createElement("button");
      b.className = "cel";
      b.dataset.k = k; b.dataset.t = t; b.dataset.s = fase[k][t];
      b.textContent = fase[k][t];
      ed.appendChild(b);
    }
  }
  document.querySelector("#saida").textContent = JSON.stringify(fase.map(l => l.join("")));
}
ed.addEventListener("click", (e) => {
  const b = e.target.closest(".cel");
  if (!b) return;
  const k = +b.dataset.k, t = +b.dataset.t;
  fase[k][t] = SIMB[(SIMB.indexOf(fase[k][t]) + 1) % 3];
  montar();
});
document.querySelector("#mais").addEventListener("click", () => {
  fase.push([".", ".", "."]);
  montar();
});`;

CURSO.unidades.push({
  id: "u9", num: 9, cor: "ambar", parte: 2, tipo: "Mais jogos · Dados", titulo: "Fases feitas de dados",
  medalha: { nome: "Construtor(a) de fases", sigla: "U9" },
  resumo: { aluno: "Reconstrua o Corre, Lontrilha! com a pista guardada como texto, crie um editor de fases e salve as suas fases no navegador.", prof: "Dados como texto (lista de strings), renderização a partir de dados, colisão por consulta à grade, editor de dados, serialização com JSON, persistência em localStorage e validação de entrada." },
  apresentacao: {
    aluno: "<p>No <b>Corre, Lontrilha!</b>, a Lontrilha foge da tromba d'água pelos trilhos da antiga Leopoldina, desviando de obstáculos e pegando goiabas. Nesta unidade, você vai descobrir um segredo de muitos jogos: a fase inteira pode ser guardada como <b>texto</b>, uma lista de linhas com símbolos. Com isso, dá para desenhar a pista, saber quando a Lontrilha bate, criar um <b>editor de fases</b> e guardar as fases que você inventar.</p>",
    prof: "<p>Pré-requisitos: Unidade 4 (canvas, laço do jogo, colisões), a lição de grades da Unidade 8 e a de localStorage da Unidade 3. Conceitos novos: separar os dados da fase do código do jogo, ler uma lista de strings como grade, consultar a grade para detectar colisões (em vez de comparar retângulos), editar dados com uma interface, serializar com JSON e validar dados vindos de fora. É a mesma ideia do editor do jogo real, que a equipe usa para mudar obstáculos sem mexer no código. Duração sugerida: 8 aulas.</p>"
  },
  fechamento: {
    pontos: ["Uma fase pode ser uma lista de textos: cada texto é uma linha, cada letra é uma casa.", "O desenho vem dos dados: para cada linha visível, desenhe o que cada letra manda.", "A posição na tela sai de uma conta: y = Y_LONTRA - (k * CEL - dist).", "Para saber se bateu, basta olhar a letra da grade na linha e no trilho da Lontrilha.", "Um editor muda os dados; o jogo só lê os dados.", "JSON.stringify transforma a fase em texto para guardar; JSON.parse faz o caminho de volta.", "Dado que vem de fora (do localStorage, de um colega) precisa ser conferido antes de usar."],
    cola: [["FASE[k][t]", "a letra da linha k, trilho t"], ["l.split(\"\")", "texto em lista de letras"], ["l.join(\"\")", "lista de letras em texto"], ["Math.floor((dist + CEL / 2) / CEL)", "a linha embaixo da Lontrilha"], ["Math.max(0, Math.min(2, t))", "segura o número entre 0 e 2"], ["JSON.stringify(x)", "dado em texto"], ["JSON.parse(texto)", "texto em dado"], ["try { } catch (e) { }", "tenta; se der erro, faz outra coisa"]]
  },
  licoes: [
  /* ------------------------------------------------------------ */
  { id: "u9-l1", titulo: "Jogar e observar: Corre, Lontrilha!", minutos: 25,
    resumo: { aluno: "Jogue a corrida do Atlas e descubra como a pista é montada.", prof: "Análise do jogo de referência; a pista como sequência de fileiras de dados." },
    objetivos: { aluno: ["Jogar o Corre, Lontrilha!", "Descobrir que a pista é feita de fileiras", "Relembrar o que você vai usar"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Abra <b>atlasmacacu.com.br/corre</b> e jogue duas ou três vezes. Repare: a pista tem <b>três trilhos</b>, e os obstáculos e as goiabas vêm em <b>fileiras</b>, uma depois da outra. Cada fileira diz o que tem em cada trilho.</p>", prof: "<p>O jogo real sorteia as fileiras e é em 3D. Aqui, a pista será fixa, em 2D, vista de cima, para focar a ideia central: a fase é um dado. A equipe do Atlas muda os obstáculos do jogo real por um editor, sem tocar no código: é o que a turma vai construir em pequeno.</p>" } },
      { t: "img", src: "img/corre-jogo.jpg", alt: "O Corre, Lontrilha!: a Lontrilha corre nos trilhos, vista de trás, com casas e serras ao fundo", leg: "Corre, Lontrilha!: três trilhos, obstáculos e goiabas. O trilho lembra a antiga Estrada de Ferro de Cantagalo (Atlas Macacu, p. 39)." },
      { t: "h", x: "A pista em forma de texto" },
      { t: "txt", x: { aluno: "<p>Imagine a pista vista de cima, de trás para a frente. Cada linha tem três casas, uma por trilho. Usamos um símbolo para cada coisa: <code>.</code> livre, <code>X</code> obstáculo, <code>G</code> goiaba. A pista inteira vira uma lista de textos:</p>", prof: "<p>Representar um nível como lista de strings é comum em jogos de plataforma e labirintos desde os anos 1980. É legível, fácil de editar à mão e de guardar.</p>" } },
      { t: "cod", lang: "js", x: `const FASE = [
  "...",   // linha 0: a largada, tudo livre
  ".G.",   // linha 1: uma goiaba no trilho do meio
  "X..",   // linha 2: um obstáculo no trilho da esquerda
  ".GX"    // linha 3: goiaba no meio, obstáculo na direita
];` },
      { t: "tab", cab: ["O que você vê", "O que o programa faz", "Lição"], linhas: [
        ["A pista é feita de fileiras", "Uma lista de textos, uma letra por trilho", "2"],
        ["Os obstáculos descem pela tela", "Desenha cada linha numa altura que muda com a distância", "3"],
        ["A Lontrilha corre e troca de trilho", "Laço do jogo e teclas (ou botões)", "4"],
        ["Bateu ou pegou a goiaba", "Olha a letra da grade embaixo da Lontrilha", "5"],
        ["O editor de fases", "Botões que mudam a lista de textos", "6"],
        ["Guardar a fase", "JSON e localStorage, com conferência", "7"],
        ["Tudo junto", "Projeto: a sua fase", "8"]] },
      { t: "nota", tipo: "dica", titulo: "Relembre", x: "<p>Nesta unidade você vai usar: <a href=\"#u4-l1\">o canvas</a>, <a href=\"#u4-l2\">o laço do jogo</a>, <a href=\"#u4-l5\">colisões</a>, <a href=\"#u8-l2\">a grade como lista de listas</a>, <a href=\"#u3-l8\">guardar no navegador com localStorage e JSON</a> e <a href=\"#u2-l4\">eventos</a>. Se alguma dessas palavras parecer estranha, volte na lição antes de seguir.</p>" },
      { t: "quiz", q: "Na fase acima, o que a Lontrilha encontra no trilho da <b>esquerda</b> da linha 2?", ops: ["Um obstáculo (X)", "Uma goiaba (G)", "Nada: está livre"], certa: 0, exp: "A linha 2 é \"X..\": a primeira letra é o trilho da esquerda." },
      { t: "quiz", q: "Por que guardar a fase como texto, e não escrever cada obstáculo no código do jogo?", ops: ["Para mudar a fase sem mexer no código do jogo", "Porque o canvas só entende texto", "Porque texto deixa o jogo mais rápido de baixar"], certa: 0, exp: "Separar dados e código deixa criar fases novas, até com um editor, sem tocar no jogo." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u9-l2", titulo: "A fase é um texto", minutos: 30,
    resumo: { aluno: "Leia a fase letra por letra: conte goiabas e desenhe um mapa da fase.", prof: "Percorrer lista de strings; acesso por índice duplo; criação de elementos a partir de dados." },
    objetivos: { aluno: ["Ler uma letra com FASE[k][t]", "Contar símbolos com dois laços", "Montar um mapa da fase a partir dos dados"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Um texto funciona quase como uma lista: <code>\"X..\"[0]</code> é <code>\"X\"</code>. Então <code>FASE[2][0]</code> é a letra da linha 2, trilho 0. Com dois laços, um para as linhas e outro para os trilhos, passamos por todas as casas, como no tabuleiro da Unidade 8.</p>", prof: "<p>Strings são indexáveis, mas imutáveis: FASE[2][0] = \"G\" não funciona. Por isso, na lição 3 a fase vira uma lista de listas (grade) com split. Vale mostrar o erro silencioso no Console.</p>" } },
      { t: "cod", lang: "js", x: `for (let k = 0; k < FASE.length; k++) {
  for (let t = 0; t < 3; t++) {
    console.log(k, t, FASE[k][t]);
  }
}` },
      { t: "pratica", id: "u9-p1", titulo: "Contar e desenhar o mapa", xp: 40,
        inst: "<p>Complete a função <code>contar</code> e monte o mapa: uma casinha para cada letra da fase.</p>",
        arqs: { "jogo.js": `${FASE}

// 1. Conte quantas vezes o símbolo aparece na fase inteira
function contar(simbolo) {

}

// 2. Para cada linha k e cada trilho t, crie uma <div class="casa"> dentro de #mapa,
//    com o símbolo como texto e data-s com o símbolo (o CSS pinta pela letra).
//    Comece pela ÚLTIMA linha, para a largada ficar embaixo.
const mapa = document.querySelector("#mapa");


document.querySelector("#info").textContent = "Goiabas: " + contar("G") + " · Obstáculos: " + contar("X");
`, "index.html": `<p id="info"></p>
<div id="mapa"></div>`, "estilo.css": `body { font-family: Montserrat, Arial, sans-serif; margin: 10px; }
#mapa { display: grid; grid-template-columns: repeat(3, 34px); gap: 2px; border: 3px solid #1d1d1b; width: max-content; padding: 2px; background: #c9a26b; }
.casa { width: 34px; height: 22px; display: flex; align-items: center; justify-content: center; font: 800 13px monospace; background: #e8d3ad; }
.casa[data-s="X"] { background: #5b3a1e; color: #fff; }
.casa[data-s="G"] { background: #9ccc3c; }` },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. <code>contar(\"G\")</code> e <code>contar(\"X\")</code> dão o número certo.<br>2. O mapa tem uma casa por letra (15 linhas × 3 = 45).<br>3. A casa de cima é a última linha da fase, e cada casa tem <code>data-s</code>.</p>",
          testes: [
            ["contar(\"G\") está certo", () => contar("G") === FASE.join("").split("G").length - 1],
            ["contar(\"X\") está certo", () => contar("X") === FASE.join("").split("X").length - 1],
            ["Uma casa por letra", d => d.querySelectorAll("#mapa .casa").length === FASE.length * 3],
            ["A última linha vem primeiro, com data-s", d => { const c = [...d.querySelectorAll("#mapa .casa")]; const ult = FASE[FASE.length - 1]; return c.length > 3 && c.slice(0, 3).map(x => x.dataset.s).join("") === ult && c.slice(-3).map(x => x.dataset.s).join("") === FASE[0]; }]
          ], dica: "Para contar: um contador começando em 0 e dois laços; se FASE[k][t] === simbolo, some 1. Para o mapa: for (let k = FASE.length - 1; k >= 0; k--) e, dentro, for (let t = 0; t < 3; t++)." },
        solucao: { "jogo.js": `${FASE}

// 1. Conte quantas vezes o símbolo aparece na fase inteira
function contar(simbolo) {
  let n = 0;
  for (let k = 0; k < FASE.length; k++) {
    for (let t = 0; t < 3; t++) {
      if (FASE[k][t] === simbolo) n++;
    }
  }
  return n;
}

// 2. Para cada linha k e cada trilho t, crie uma <div class="casa"> dentro de #mapa,
//    com o símbolo como texto e data-s com o símbolo (o CSS pinta pela letra).
//    Comece pela ÚLTIMA linha, para a largada ficar embaixo.
const mapa = document.querySelector("#mapa");
for (let k = FASE.length - 1; k >= 0; k--) {
  for (let t = 0; t < 3; t++) {
    const casa = document.createElement("div");
    casa.className = "casa";
    casa.dataset.s = FASE[k][t];
    casa.textContent = FASE[k][t];
    mapa.appendChild(casa);
  }
}

document.querySelector("#info").textContent = "Goiabas: " + contar("G") + " · Obstáculos: " + contar("X");
` } },
      { t: "quiz", leitura: true, q: "O que aparece no Console?", cod: `const L = ".GX";
console.log(L[2], L.length);`, ops: ["X 3", "G 3", "X 2"], certa: 0, exp: "As posições começam em 0: L[0] é \".\", L[1] é \"G\" e L[2] é \"X\". O texto tem 3 letras." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u9-l3", titulo: "A pista no canvas", minutos: 30,
    resumo: { aluno: "Desenhe a pista a partir dos dados: cada linha numa altura que depende da distância.", prof: "Renderização orientada a dados; transformação de coordenadas mundo → tela; recorte do que está fora da tela." },
    objetivos: { aluno: ["Transformar a fase numa grade com split", "Calcular a altura de cada linha na tela", "Desenhar só o que aparece"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>A Lontrilha fica parada embaixo da tela, na altura <code>Y_LONTRA</code>. Quem anda é a pista: a variável <code>dist</code> diz quantos pixels já corremos. Cada linha da fase fica a <code>CEL</code> pixels da anterior. Então a linha <code>k</code> aparece na tela na altura:</p>", prof: "<p>É uma câmera que acompanha a personagem: a coordenada do mundo (k * CEL) vira coordenada da tela subtraindo a posição da câmera (dist). Como o canvas cresce para baixo e a pista sobe, o sinal fica invertido.</p>" } },
      { t: "cod", lang: "js", x: `const y = Y_LONTRA - (k * CEL - dist);
// dist = 0:   a linha 0 está na altura da Lontrilha, a linha 1 está 60 px acima...
// dist = 60:  a linha 1 chegou na Lontrilha` },
      { t: "txt", x: { aluno: "<p>Antes de desenhar, a fase vira uma <b>grade</b> (lista de listas), porque texto não deixa trocar letras e, na lição 5, as goiabas pegas vão sumir: <code>const grade = FASE.map(l => l.split(\"\"));</code></p>" } },
      { t: "mapa", arquivo: "jogo.js", partes: [["FASE e as medidas", "os dados e o tamanho de tudo"], ["grade", "a fase em lista de listas"], ["desenhar(dist)", "chão, trilhos, cada linha visível e a Lontrilha", true], ["teste", "desenha com dist = 0"]] },
      { t: "pratica", id: "u9-p2", titulo: "Desenhar a pista", xp: 45,
        inst: "<p>Complete o laço dentro de <code>desenhar</code>. As cores já estão nos comentários.</p>",
        arqs: { "jogo.js": `${FASE}
${CONST}
const grade = FASE.map(l => l.split(""));
let trilho = 1;
const tela = document.querySelector("#tela");
const ctx = tela.getContext("2d");
const foto = new Image();
foto.src = "img/lontrilha.png";

function desenhar(dist) {
  ctx.fillStyle = "#c9a26b";                       // chão de terra
  ctx.fillRect(0, 0, LARG, ALT);
  ctx.strokeStyle = "#7a5a32";
  ctx.lineWidth = 3;
  for (let t = 1; t < 3; t++) {
    ctx.beginPath(); ctx.moveTo(t * 100, 0); ctx.lineTo(t * 100, ALT); ctx.stroke();
  }
  // Para cada linha k da grade:
  //   y = Y_LONTRA - (k * CEL - dist); se y < -CEL ou y > ALT + CEL, pule (continue)
  //   para cada trilho t (0, 1, 2): x = t * 100 + 50
  //     "X": retângulo "#5b3a1e" de 70 x 40, centrado em (x, y)
  //     "G": círculo "#9ccc3c" de raio 14 em (x, y)


  ctx.drawImage(foto, trilho * 100 + 50 - 28, Y_LONTRA - 28, 56, 56);
}

desenhar(0);
foto.onload = () => desenhar(0);
`, "index.html": HTML_PISTA, "estilo.css": CSS_PISTA },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. O obstáculo da linha 2 (trilho da esquerda) aparece marrom.<br>2. A goiaba da linha 1 (meio) aparece verde.<br>3. Com <code>dist = 60</code>, tudo desce 60 pixels.</p>",
          testes: [
            ["Obstáculo da linha 2 no lugar", () => { desenhar(0); const p = ctx.getImageData(50, 220, 1, 1).data; return p[0] === 91 && p[1] === 58 && p[2] === 30; }],
            ["Goiaba da linha 1 no lugar", () => { desenhar(0); const p = ctx.getImageData(150, 280, 1, 1).data; return p[0] === 156 && p[1] === 204 && p[2] === 60; }],
            ["Com dist = 60, a pista desce", () => { desenhar(60); const a = ctx.getImageData(50, 280, 1, 1).data, b = ctx.getImageData(50, 220, 1, 1).data; desenhar(0); return a[0] === 91 && b[0] !== 91; }],
            ["Linhas espaçadas de CEL", () => { desenhar(0); const p = ctx.getImageData(250, 160, 1, 1).data; return p[0] === 91; }]
          ], dica: "for (let k = 0; k < grade.length; k++) { const y = ...; if (y < -CEL || y > ALT + CEL) continue; for (let t = 0; t < 3; t++) { const x = t * 100 + 50, s = grade[k][t]; ... } }" },
        solucao: { "jogo.js": `${FASE}
${CONST}
const grade = FASE.map(l => l.split(""));
let trilho = 1;
${DESENHAR}

desenhar(0);
foto.onload = () => desenhar(0);
` } },
      { t: "nota", tipo: "dica", x: "<p>O <code>continue</code> pula para a próxima volta do laço. Não desenhar o que está fora da tela deixa o jogo leve, mesmo com uma fase de mil linhas.</p>" },
      { t: "quiz", leitura: true, q: "Com <code>Y_LONTRA = 340</code>, <code>CEL = 60</code> e <code>dist = 120</code>, em que altura fica a linha 3?", cod: `const y = Y_LONTRA - (k * CEL - dist);`, ops: ["280", "160", "340"], certa: 0, exp: "3 × 60 = 180; 180 − 120 = 60; 340 − 60 = 280." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u9-l4", titulo: "Correr e trocar de trilho", minutos: 30,
    resumo: { aluno: "Ponha a pista para andar e a Lontrilha para trocar de trilho com as setas ou os botões.", prof: "Laço com requestAnimationFrame; estado discreto (trilho); limites com Math.max/Math.min; entrada por teclado e toque." },
    objetivos: { aluno: ["Fazer a pista andar com o laço do jogo", "Trocar de trilho sem sair da pista", "Aceitar teclado e botões"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>O laço do jogo é o mesmo da Travessia: a cada quadro, aumentamos <code>dist</code> e desenhamos de novo. Para trocar de trilho, <code>trilho</code> sobe ou desce 1, mas não pode passar de 0 nem de 2. Uma conta resolve: <code>Math.max(0, Math.min(2, trilho + d))</code>.</p>", prof: "<p>Math.min corta o que passa de 2; Math.max corta o que fica abaixo de 0. É o padrão clamp, que aparece em quase todo jogo. Os botões na tela atendem os tablets.</p>" } },
      { t: "pratica", id: "u9-p3", titulo: "A Lontrilha corre", xp: 45,
        inst: "<p>Complete <code>mudar</code>, ligue as setas e os botões, e faça o laço aumentar <code>dist</code>.</p>",
        arqs: { "jogo.js": `${FASE}
${CONST}
const grade = FASE.map(l => l.split(""));
let dist = 0, trilho = 1, rodando = true;
const VEL = 2;
${DESENHAR}

// 1. trilho muda d (−1 ou +1), mas fica sempre entre 0 e 2
function mudar(d) {

}

// 2. Seta para a esquerda: mudar(-1). Seta para a direita: mudar(1).
//    Botões #esq e #dir: o mesmo, com clique.


// 3. A cada quadro: se rodando, dist aumenta VEL; depois desenhe e peça o próximo quadro
function quadro() {

}
requestAnimationFrame(quadro);
`, "index.html": HTML_PISTA, "estilo.css": CSS_PISTA },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. As setas e os botões trocam de trilho.<br>2. O trilho nunca passa de 0 nem de 2.<br>3. A pista anda sozinha.</p>",
          testes: [
            ["Seta para a esquerda", () => { trilho = 1; document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true })); return trilho === 0; }],
            ["Não sai pela esquerda", () => { trilho = 0; mudar(-1); return trilho === 0; }],
            ["Botão da direita, duas vezes, para no 2", d => { trilho = 1; d.querySelector("#dir").click(); d.querySelector("#dir").click(); return trilho === 2; }],
            ["Seta para a direita não passa de 2", () => { trilho = 2; document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true })); return trilho === 2; }],
            ["A pista anda", () => { const a = dist; return esperar(() => dist > a + 4, 2000); }]
          ], dica: "mudar: trilho = Math.max(0, Math.min(2, trilho + d)); quadro: if (rodando) dist += VEL; desenhar(dist); requestAnimationFrame(quadro);" },
        solucao: { "jogo.js": `${FASE}
${CONST}
const grade = FASE.map(l => l.split(""));
let dist = 0, trilho = 1, rodando = true;
const VEL = 2;
${DESENHAR}

// 1. trilho muda d (−1 ou +1), mas fica sempre entre 0 e 2
function mudar(d) {
  trilho = Math.max(0, Math.min(2, trilho + d));
}

// 2. Seta para a esquerda: mudar(-1). Seta para a direita: mudar(1).
//    Botões #esq e #dir: o mesmo, com clique.
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") mudar(-1);
  if (e.key === "ArrowRight") mudar(1);
});
document.querySelector("#esq").addEventListener("click", () => mudar(-1));
document.querySelector("#dir").addEventListener("click", () => mudar(1));

// 3. A cada quadro: se rodando, dist aumenta VEL; depois desenhe e peça o próximo quadro
function quadro() {
  if (rodando) dist += VEL;
  desenhar(dist);
  requestAnimationFrame(quadro);
}
requestAnimationFrame(quadro);
` } },
      { t: "quiz", leitura: true, q: "Quanto vale <code>trilho</code> depois desta linha, se ele valia 2?", cod: `trilho = Math.max(0, Math.min(2, trilho + 1));`, ops: ["2", "3", "0"], certa: 0, exp: "2 + 1 = 3; Math.min(2, 3) = 2; Math.max(0, 2) = 2. A Lontrilha não sai da pista." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u9-l5", titulo: "Bateu ou pegou?", minutos: 30,
    resumo: { aluno: "Descubra o que está embaixo da Lontrilha olhando a grade: obstáculo, goiaba ou nada.", prof: "Colisão por consulta à estrutura de dados (tile lookup) em vez de interseção de retângulos; estados de fim de jogo." },
    objetivos: { aluno: ["Descobrir a linha embaixo da Lontrilha", "Tratar obstáculo, goiaba e chegada", "Mostrar o placar e a mensagem de fim"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Na Travessia, para saber se bateu, comparamos retângulos. Aqui é mais simples: a pista é uma grade. Basta descobrir <b>qual linha</b> está embaixo da Lontrilha e olhar a letra no <b>trilho</b> dela.</p>", prof: "<p>Consultar a grade custa sempre o mesmo, não importa quantos obstáculos existam. É a técnica dos jogos de blocos (como o Mutirão Macacu) e de labirintos.</p>" } },
      { t: "cod", lang: "js", x: `const k = Math.floor((dist + CEL / 2) / CEL);   // a linha mais perto da Lontrilha
const s = grade[k][trilho];                      // ".", "X" ou "G"` },
      { t: "nota", tipo: "curio", x: "<p>Por que <code>+ CEL / 2</code>? Sem ele, a linha só contaria quando já estivesse exatamente embaixo. Somando meia casa, ela conta assim que encosta na Lontrilha.</p>" },
      { t: "pratica", id: "u9-p4", titulo: "Bateu ou pegou?", xp: 45,
        inst: "<p>Complete <code>conferir</code>. O laço já chama a função a cada quadro.</p>",
        arqs: { "jogo.js": `${FASE}
${CONST}
const grade = FASE.map(l => l.split(""));
${LACO}
${DESENHAR}
let goiabas = 0, fim = "";

// Descubra a linha k embaixo da Lontrilha.
// Se k passou do fim da grade: fim = "venceu".
// Se a letra no trilho da Lontrilha é "X": fim = "bateu".
// Se é "G": some 1 em goiabas e troque a letra por "." (a goiaba some).
function conferir() {

}

function quadro() {
  if (rodando && !fim) { dist += VEL; conferir(); }
  desenhar(dist);
  document.querySelector("#placar").textContent = "Goiabas: " + goiabas;
  if (fim === "bateu") document.querySelector("#msg").textContent = "Bateu! A tromba d'água alcançou a Lontrilha.";
  if (fim === "venceu") document.querySelector("#msg").textContent = "Chegou! " + goiabas + " goiabas.";
  requestAnimationFrame(quadro);
}
requestAnimationFrame(quadro);
`, "index.html": HTML_PISTA, "estilo.css": CSS_PISTA },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. Num obstáculo, <code>fim</code> vira \"bateu\".<br>2. Numa goiaba, <code>goiabas</code> aumenta e a goiaba some da grade.<br>3. Depois da última linha, <code>fim</code> vira \"venceu\".<br>4. Em casa livre, nada acontece.</p>",
          testes: [
            ["Obstáculo: bateu", () => { rodando = false; fim = ""; dist = 120; trilho = 0; conferir(); return fim === "bateu"; }],
            ["Goiaba: soma e some", () => { rodando = false; fim = ""; const g = goiabas; dist = 60; trilho = 1; grade[1][1] = "G"; conferir(); return goiabas === g + 1 && grade[1][1] === "." && fim === ""; }],
            ["Casa livre: nada", () => { rodando = false; fim = ""; const g = goiabas; dist = 0; trilho = 1; conferir(); return fim === "" && goiabas === g; }],
            ["Encosta antes de chegar ao centro", () => { rodando = false; fim = ""; dist = 95; trilho = 0; conferir(); return fim === "bateu"; }],
            ["Depois da última linha: venceu", () => { rodando = false; fim = ""; dist = grade.length * CEL; trilho = 1; conferir(); const ok = fim === "venceu"; fim = ""; dist = 0; rodando = true; return ok; }]
          ], dica: "const k = Math.floor((dist + CEL / 2) / CEL); if (k >= grade.length) { fim = \"venceu\"; return; } const s = grade[k][trilho]; if (s === \"X\") ...; if (s === \"G\") { goiabas++; grade[k][trilho] = \".\"; }" },
        solucao: { "jogo.js": `${FASE}
${CONST}
const grade = FASE.map(l => l.split(""));
${LACO}
${DESENHAR}
${CONFERIR}
` } },
      { t: "quiz", leitura: true, q: "Com <code>CEL = 60</code> e <code>dist = 100</code>, qual linha está embaixo da Lontrilha?", cod: `const k = Math.floor((dist + CEL / 2) / CEL);`, ops: ["2", "1", "3"], certa: 0, exp: "100 + 30 = 130; 130 / 60 = 2,16...; Math.floor arredonda para baixo: 2." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u9-l6", titulo: "O editor de fases", minutos: 30,
    resumo: { aluno: "Crie botões que mudam a fase: cada toque troca livre, obstáculo e goiaba.", prof: "Interface gerada a partir dos dados; edição de estado e re-renderização; serialização para visualização." },
    objetivos: { aluno: ["Montar os botões a partir da fase", "Trocar o símbolo com um toque", "Mostrar a fase em texto"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Um <b>editor</b> é um programa que muda dados. O nosso mostra a fase como botões: cada toque troca o símbolo (<code>.</code> → <code>X</code> → <code>G</code> → <code>.</code>), como o ciclo do Não me Toque!. Depois de cada mudança, o editor se desenha de novo a partir dos dados.</p>", prof: "<p>O padrão \"mudou o dado → redesenha tudo a partir do dado\" é a base de bibliotecas como React e Vue. Aqui ele aparece puro, em 20 linhas.</p>" } },
      { t: "pratica", id: "u9-p5", titulo: "Editor de fases", xp: 45,
        inst: "<p>Complete <code>montar</code> e o clique nas casas. O botão <b>+ linha</b> já funciona depois disso.</p>",
        arqs: { "editor.js": `let fase = ["...", "...", "..."].map(l => l.split(""));
const SIMB = [".", "X", "G"];
const ed = document.querySelector("#editor");

// 1. Limpe #editor e crie um <button class="cel"> para cada casa,
//    da ÚLTIMA linha para a primeira, com data-k, data-t, data-s e o símbolo como texto.
//    No fim, mostre em #saida: JSON.stringify(fase.map(l => l.join("")))
function montar() {

}

// 2. Ao tocar numa casa: troque fase[k][t] pelo próximo símbolo de SIMB e chame montar()


document.querySelector("#mais").addEventListener("click", () => {
  fase.push([".", ".", "."]);
  montar();
});
montar();
`, "index.html": `<div id="editor"></div>
<p><button id="mais">+ linha</button></p>
<p id="saida"></p>`, "estilo.css": EDITOR_CSS },
        edit: ["editor.js"],
        desafio: { x: "<p>1. Começa com 9 botões.<br>2. Um toque troca . → X → G → .<br>3. <b>+ linha</b> acrescenta 3 botões.<br>4. #saida mostra a fase em texto.</p>",
          testes: [
            ["9 botões no começo", d => d.querySelectorAll("#editor .cel").length === 9],
            ["Toques trocam o símbolo", d => { const b = () => d.querySelector('.cel[data-k="0"][data-t="1"]'); b().click(); const a1 = fase[0][1]; b().click(); const a2 = fase[0][1]; b().click(); return a1 === "X" && a2 === "G" && fase[0][1] === "." && b().dataset.s === "."; }],
            ["A primeira linha fica embaixo", d => { const c = d.querySelectorAll("#editor .cel"); return c[c.length - 1].dataset.k === "0" && c[0].dataset.k === String(fase.length - 1); }],
            ["+ linha acrescenta 3 botões", d => { const n = d.querySelectorAll("#editor .cel").length; d.querySelector("#mais").click(); return d.querySelectorAll("#editor .cel").length === n + 3; }],
            ["#saida mostra a fase em texto", d => { d.querySelector('.cel[data-k="1"][data-t="0"]').click(); return d.querySelector("#saida").textContent === JSON.stringify(fase.map(l => l.join(""))) && d.querySelector("#saida").textContent.includes("X.."); }]
          ], dica: "Em montar: ed.innerHTML = \"\"; for (let k = fase.length - 1; k >= 0; k--) for (let t = 0; t < 3; t++) { cria o botão, dataset, textContent, ed.appendChild }. No clique: e.target.closest(\".cel\"), depois SIMB[(SIMB.indexOf(fase[k][t]) + 1) % 3]." },
        solucao: { "editor.js": `let fase = ["...", "...", "..."].map(l => l.split(""));
${EDITOR}
montar();
` } },
      { t: "quiz", leitura: true, q: "Se <code>fase[0][1]</code> é <code>\"G\"</code>, o que vira depois de um toque?", cod: `fase[k][t] = SIMB[(SIMB.indexOf(fase[k][t]) + 1) % 3];   // SIMB = [".", "X", "G"]`, ops: ["\".\"", "\"X\"", "\"G\""], certa: 0, exp: "\"G\" está na posição 2; 2 + 1 = 3; 3 % 3 = 0; SIMB[0] é \".\"." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u9-l7", titulo: "Salvar, carregar e conferir", minutos: 30,
    resumo: { aluno: "Guarde a fase no navegador e confira se uma fase que veio de fora está certa antes de usar.", prof: "Serialização JSON; localStorage; validação de entrada com every/includes; tratamento de exceção com try/catch; valores padrão." },
    objetivos: { aluno: ["Guardar a fase com JSON e localStorage", "Conferir se uma fase é válida", "Usar try/catch para não quebrar o jogo"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Para guardar a fase, ela vira texto com <code>JSON.stringify</code> e vai para o <code>localStorage</code>, como o ranking do Onde fica?. Para usar de novo, <code>JSON.parse</code> faz o caminho de volta.</p><p>Mas cuidado: o que vem do localStorage, ou de um colega que mandou o código da fase dele, pode estar errado. Antes de usar, <b>confira</b>: é uma lista? Cada linha tem 3 letras? Só tem <code>.</code>, <code>X</code> e <code>G</code>? Nenhuma linha está toda bloqueada (<code>XXX</code>)?</p>", prof: "<p>Validar dados de entrada é uma regra de ouro da programação segura: o programa nunca deve confiar no que vem de fora. JSON.parse lança exceção com texto inválido; o try/catch troca o erro por um valor padrão e o jogo segue.</p>" } },
      { t: "cod", lang: "js", x: `try {
  const l = JSON.parse("isto não é JSON");   // dá erro...
} catch (e) {
  console.log("Não deu, usando a fase padrão");   // ...e o programa continua aqui
}` },
      { t: "pratica", id: "u9-p6", titulo: "Guardar a fase", xp: 45,
        inst: "<p>Complete as três funções. O código de baixo usa elas com o que você colar na caixa.</p>",
        arqs: { "fase.js": `const CHAVE = "faseLontrilha";
const PADRAO = ["...", ".G.", "X..", "..G", ".X.", "G.."];

// 1. true se: é uma lista (Array.isArray), tem 3 linhas ou mais, e cada linha é um texto
//    de 3 letras, só com ".", "X" ou "G", e diferente de "XXX".
function valida(linhas) {

}

// 2. Se a fase for válida, guarde no localStorage (como texto JSON) e devolva true. Se não, false.
function salvar(linhas) {

}

// 3. Leia o localStorage e devolva a fase. Se não existir, estiver estragada ou for inválida: PADRAO.
function carregar() {

}

document.querySelector("#usar").addEventListener("click", () => {
  let l = null;
  try { l = JSON.parse(document.querySelector("#codigo").value); } catch (e) {}
  document.querySelector("#msg").textContent = salvar(l) ? "Fase guardada!" : "Essa fase tem um problema.";
});
document.querySelector("#ver").addEventListener("click", () => {
  document.querySelector("#msg").textContent = JSON.stringify(carregar());
});
`, "index.html": `<p>Cole o código de uma fase:</p>
<textarea id="codigo" rows="3" cols="36">["...", "G.X", ".X.", "..G"]</textarea>
<p><button id="usar">Guardar</button> <button id="ver">Ver a fase guardada</button></p>
<p id="msg"></p>`, "estilo.css": `body { font-family: Montserrat, Arial, sans-serif; margin: 12px; }
textarea { font-family: monospace; }
#msg { font-weight: 800; font-family: monospace; }` },
        edit: ["fase.js"],
        desafio: { x: "<p>1. <code>valida</code> aceita fases certas e recusa as erradas.<br>2. <code>salvar</code> guarda e <code>carregar</code> devolve a mesma fase.<br>3. Com lixo no localStorage, <code>carregar</code> devolve o PADRAO sem dar erro.</p>",
          testes: [
            ["Aceita uma fase certa", () => valida(["...", "G.X", ".X."]) === true],
            ["Recusa o que não é fase", () => valida("...") === false && valida(null) === false && valida(["...", ".."]) === false],
            ["Recusa letras estranhas e XXX", () => valida(["...", "A..", "..."]) === false && valida(["...", "XXX", "..."]) === false && valida(["...", ".G.", 5]) === false],
            ["Guarda e carrega a mesma fase", () => { const f = ["G..", ".X.", "..G", "X.."]; return salvar(f) === true && JSON.stringify(carregar()) === JSON.stringify(f) && localStorage.getItem(CHAVE) === JSON.stringify(f); }],
            ["Não guarda fase inválida", () => { const antes = localStorage.getItem(CHAVE); return salvar(["XXX", "...", "..."]) === false && localStorage.getItem(CHAVE) === antes; }],
            ["Lixo no localStorage: PADRAO", () => { localStorage.setItem(CHAVE, "isto{não[é"); const a = carregar(); localStorage.setItem(CHAVE, JSON.stringify(["ABC"])); const b = carregar(); localStorage.removeItem(CHAVE); const c = carregar(); return a === PADRAO && b === PADRAO && c === PADRAO; }]
          ], dica: "valida: if (!Array.isArray(linhas) || linhas.length < 3) return false; return linhas.every(l => typeof l === \"string\" && l.length === 3 && l !== \"XXX\" && l.split(\"\").every(s => \".XG\".includes(s))); carregar: try { const l = JSON.parse(localStorage.getItem(CHAVE)); return valida(l) ? l : PADRAO; } catch (e) { return PADRAO; }" },
        solucao: { "fase.js": `${VALIDA}

document.querySelector("#usar").addEventListener("click", () => {
  let l = null;
  try { l = JSON.parse(document.querySelector("#codigo").value); } catch (e) {}
  document.querySelector("#msg").textContent = salvar(l) ? "Fase guardada!" : "Essa fase tem um problema.";
});
document.querySelector("#ver").addEventListener("click", () => {
  document.querySelector("#msg").textContent = JSON.stringify(carregar());
});
` } },
      { t: "nota", tipo: "atencao", x: "<p>Repare que <code>JSON.parse(null)</code> devolve <code>null</code>, sem erro. É por isso que a conferência com <code>valida</code> é necessária, além do try/catch.</p>" },
      { t: "quiz", q: "Um colega manda a fase <code>[\"...\", \"XXX\", \"G..\"]</code>. O que a sua <code>valida</code> deve responder?", ops: ["false: a linha XXX não deixa passar", "true: todas as linhas têm 3 letras", "Dá erro e o jogo trava"], certa: 0, exp: "Com XXX, a Lontrilha não tem por onde passar. A fase é recusada, e o jogo segue com a fase padrão." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u9-l8", titulo: "Projeto: a sua fase", minutos: 90,
    resumo: { aluno: "Junte editor e jogo: crie a fase, toque em Jogar e corra por ela. Depois, troque fases com os colegas.", prof: "Projeto integrador com menos andaime: ligar módulos prontos (editor, validação, jogo) por meio de um estado compartilhado." },
    objetivos: { aluno: ["Ligar o editor ao jogo", "Guardar a fase antes de jogar", "Personalizar e trocar fases com colegas"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Todas as peças estão prontas: o editor, a conferência, o jogo. O que falta é <b>ligar</b>. Desta vez, a receita é menor: você decide como escrever a função <code>jogar</code>.</p><p>Quando tocar em <b>Jogar</b>, o programa precisa:</p><ol><li>transformar a fase do editor em textos (<code>fase.map(l => l.join(\"\"))</code>);</li><li>tentar <b>salvar</b>; se a fase for inválida, avisar em #msg e não começar;</li><li>colocar a fase guardada na <code>grade</code> do jogo e zerar <code>dist</code>, <code>trilho</code> (meio), <code>goiabas</code> e <code>fim</code>;</li><li>ligar o jogo (<code>rodando = true</code>).</li></ol>", prof: "<p>Andaime reduzido: os módulos estão prontos e a turma escreve a cola entre eles. Sugira planejar em português antes de programar. Para trocar fases, uma dupla copia o texto de #saida e manda para outra, que cola no código do editor (ou na caixa da lição 7).</p>" } },
      { t: "pratica", id: "u9-p7", titulo: "Editor + jogo", xp: 80,
        inst: "<p>Escreva <code>jogar</code>. Depois, personalize: nome da fase (uma localidade de Macacu?), cores, velocidade, uma linha de chegada.</p>",
        arqs: { "jogo.js": `${CONST}
${VALIDA}

/* ---------- editor ---------- */
let fase = carregar().map(l => l.split(""));
${EDITOR}

/* ---------- jogo ---------- */
let grade = fase.map(l => l.slice());
let dist = 0, trilho = 1, rodando = false;
const VEL = 2;
function mudar(d) { trilho = Math.max(0, Math.min(2, trilho + d)); }
document.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") mudar(-1); if (e.key === "ArrowRight") mudar(1); });
document.querySelector("#esq").addEventListener("click", () => mudar(-1));
document.querySelector("#dir").addEventListener("click", () => mudar(1));
${DESENHAR}
${CONFERIR}

/* ---------- a sua parte ---------- */
function jogar() {
  // 1. linhas = a fase do editor em textos
  // 2. se salvar(linhas) der false: mensagem em #msg e return
  // 3. grade = a fase guardada (carregar()) em lista de listas; zere dist, trilho = 1, goiabas, fim
  // 4. rodando = true e limpe #msg

}
document.querySelector("#jogar").addEventListener("click", jogar);
montar();
`, "index.html": `<h2 id="nome">Minha fase</h2>
<div class="lado">
  <div>
    <div id="editor"></div>
    <p><button id="mais">+ linha</button> <button id="jogar">Jogar ▶</button></p>
    <p id="saida"></p>
  </div>
  ${HTML_PISTA}
</div>`, "estilo.css": `${CSS_PISTA}
${EDITOR_CSS.replace(/^body[^\n]*\n/, "")}
.lado { display: flex; gap: 16px; flex-wrap: wrap; align-items: flex-start; }
#saida { max-width: 200px; }` },
        edit: ["jogo.js", "index.html", "estilo.css"],
        desafio: { x: "<p>1. O editor continua mudando a fase.<br>2. Jogar guarda a fase no localStorage.<br>3. O jogo corre na fase do editor, começando do zero.<br>4. Fase inválida não começa e mostra um aviso.</p>",
          testes: [
            ["O editor muda a fase", d => { const b = d.querySelector('.cel[data-k="1"][data-t="2"]'); const a = fase[1][2]; b.click(); return fase[1][2] !== a; }],
            ["Jogar guarda a fase", d => { fase = [[".", ".", "."], ["G", ".", "."], [".", "X", "."], [".", ".", "G"]]; montar(); d.querySelector("#jogar").click(); return localStorage.getItem(CHAVE) === JSON.stringify(["...", "G..", ".X.", "..G"]); }],
            ["O jogo usa a fase do editor", () => JSON.stringify(grade.map(l => l.join(""))) === JSON.stringify(["...", "G..", ".X.", "..G"]) && rodando === true],
            ["Começa do zero", () => dist < 40 && trilho === 1 && goiabas === 0 && fim === ""],
            ["Fase inválida não começa", d => { rodando = false; fase = [["X", "X", "X"], [".", ".", "."], [".", ".", "."]]; montar(); d.querySelector("#jogar").click(); return rodando === false && d.querySelector("#msg").textContent.trim().length > 0; }]
          ], dica: "const linhas = fase.map(l => l.join(\"\")); if (!salvar(linhas)) { msg...; return; } grade = carregar().map(l => l.split(\"\")); dist = 0; trilho = 1; goiabas = 0; fim = \"\"; rodando = true;" },
        solucao: { "jogo.js": `${CONST}
${VALIDA}

/* ---------- editor ---------- */
let fase = carregar().map(l => l.split(""));
${EDITOR}

/* ---------- jogo ---------- */
let grade = fase.map(l => l.slice());
let dist = 0, trilho = 1, rodando = false;
const VEL = 2;
function mudar(d) { trilho = Math.max(0, Math.min(2, trilho + d)); }
document.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") mudar(-1); if (e.key === "ArrowRight") mudar(1); });
document.querySelector("#esq").addEventListener("click", () => mudar(-1));
document.querySelector("#dir").addEventListener("click", () => mudar(1));
${DESENHAR}
${CONFERIR}

/* ---------- a sua parte ---------- */
function jogar() {
  const linhas = fase.map(l => l.join(""));
  if (!salvar(linhas)) {
    document.querySelector("#msg").textContent = "Essa fase tem uma linha toda bloqueada (XXX) ou é curta demais.";
    return;
  }
  grade = carregar().map(l => l.split(""));
  dist = 0; trilho = 1; goiabas = 0; fim = "";
  rodando = true;
  document.querySelector("#msg").textContent = "";
}
document.querySelector("#jogar").addEventListener("click", jogar);
montar();
` } },
      { t: "nota", tipo: "dica", titulo: "Vá além", x: "<p>Ideias: um terceiro símbolo, como <code>B</code> (boia, que salva de uma batida); a velocidade aumentando aos poucos; um botão que sorteia uma fase aleatória (sem nenhuma XXX!); placas com nomes de localidades de Cachoeiras de Macacu a cada 10 linhas.</p>" },
      { t: "conf", id: "conf-u9-troca", x: "Troquei o código da minha fase com um colega e joguei a fase dele", xp: 20 },
      { t: "h", x: "Desafio aberto: Um editor de fases para a turma" },
      { t: "txt", x: { aluno: "<p>Melhore o editor: um botão para compartilhar a fase como texto, novos tipos de obstáculo com nomes do município, ou um modo em que a fase é sorteada. Aqui não há correção automática: quem confere é você, com a lista abaixo, e alguém que teste o seu jogo.</p>", prof: "<p>Desafio sem testes automáticos, para treinar autonomia. Avalie pela lista de critérios e pela conversa com o estudante sobre as escolhas que ele fez.</p>" } },
      { t: "tab", cab: ["Critério", "Como conferir"], linhas: [["Dá para criar, salvar e carregar uma fase", "Teste e marque se está ok"], ["Tem pelo menos um elemento novo que não estava na lição", "Teste e marque se está ok"], ["O jogo continua funcionando no celular", "Teste e marque se está ok"], ["Você explicou o formato da fase para alguém", "Teste e marque se está ok"]] },
      { t: "conf", id: "conf-u9-aberto", x: "Fiz o desafio aberto e conferi todos os critérios", xp: 40 }
    ] }
  ]
});
})();
