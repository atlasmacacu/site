/* Unidade 4 · Jogo 3: Travessia de Macacu — canvas, animação, gravidade, obstáculos, colisões e fases */
window.CURSO = window.CURSO || { unidades: [] };
{
/* ---------- peças de código reaproveitadas ---------- */
const CSS_TELA = `body { font-family: Montserrat, Arial, sans-serif; background: #f4f1ea; color: #1d1d1b; margin: 12px; }
h1 { color: #6f9a2e; text-transform: uppercase; margin: 0 0 8px; }
canvas { width: 100%; max-width: 640px; display: block; border: 2px solid #1d1d1b; touch-action: manipulation; }
.mut { color: #6b6b66; font-size: 13px; }`;
const CSS_POSTO = CSS_TELA + `
.palco { position: relative; max-width: 640px; }
#posto { position: absolute; left: 8%; right: 8%; top: 10%; background: #fff; border: 3px solid #1d1d1b; box-shadow: 6px 6px 0 #6f9a2e; padding: 10px 14px; }
#posto h2 { font-size: 18px; margin: 4px 0 10px; }
#p-fase { margin: 6px 0 0; font-size: 12px; font-weight: 800; text-transform: uppercase; }
.selo { background: #1d1d1b; color: #fff; font-size: 11px; font-weight: 800; padding: 3px 8px; text-transform: uppercase; }
#p-opcoes button { display: block; width: 100%; text-align: left; margin: 6px 0; padding: 8px 10px; font: inherit; font-weight: 700; background: #fff; border: 2px solid #1d1d1b; cursor: pointer; }
#p-opcoes button:hover { background: #e7f0d6; }`;

const HTML_TELA = `<canvas id="tela" width="640" height="360"></canvas>`;
const HTML_JOGO = `<canvas id="tela" width="640" height="360"></canvas>
<p class="mut">Clique no jogo e use a barra de espaço (ou toque na tela) para pular.</p>`;
const HTML_POSTO = `<h1>Travessia</h1>
<div class="palco">
  <canvas id="tela" width="640" height="360"></canvas>
  <div id="posto" hidden>
    <span class="selo">Posto de controle</span>
    <p id="p-fase"></p>
    <h2 id="p-texto"></h2>
    <div id="p-opcoes"></div>
  </div>
</div>
<p class="mut">Clique no jogo e use a barra de espaço (ou toque na tela) para pular.</p>`;

const JS_BASE = `const tela = document.querySelector("#tela");
const ctx = tela.getContext("2d");
const W = tela.width, H = tela.height;
const CHAO = 300; // a altura do chão: onde os pés pisam`;

const JS_LACO = `let ultimo = performance.now();
function laco(agora) {
  const dt = Math.max(0, Math.min(0.05, (agora - ultimo) / 1000)); // segundos desde o último quadro
  ultimo = agora;
  atualizar(dt);
  desenhar();
  requestAnimationFrame(laco);
}
requestAnimationFrame(laco);`;

const JS_PERSONAGEM = `// A personagem: x e y são a posição dos pés
const LARG = 34, ALT = 50;
const p = { x: 100, y: CHAO, vy: 0, noChao: true };
function desenharPersonagem() {
  ctx.fillStyle = "#7a4a2a";
  ctx.fillRect(p.x, p.y - ALT, LARG, ALT);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(p.x + 22, p.y - ALT + 10, 6, 6); // o olho
}`;

const JS_FISICA = `const GRAVIDADE = 1800; // quanto a velocidade aumenta para baixo, por segundo
const PULO = 700;       // a força do pulo

function pular() {
  if (!p.noChao) return; // só pula se estiver no chão
  p.vy = -PULO;
  p.noChao = false;
}

function atualizarPersonagem(dt) {
  p.vy += GRAVIDADE * dt;
  p.y += p.vy * dt;
  if (p.y >= CHAO) {
    p.y = CHAO;
    p.vy = 0;
    p.noChao = true;
  }
}

document.addEventListener("keydown", function (e) {
  if (e.key === " " || e.key === "ArrowUp") { e.preventDefault(); pular(); }
});
tela.addEventListener("pointerdown", pular);`;

const JS_OBS_SOL = `function atualizarObstaculos(dt) {
  for (const o of obs) o.x -= vel * dt;          // 1. todos andam para a esquerda
  obs = obs.filter(o => o.x + o.w > 0);          // 2. tira os que já saíram da tela
  distProx -= vel * dt;                          // 3. cria um novo quando chegar a hora
  if (distProx <= 0) {
    obs.push({ x: W, w: sorteio(26, 46), h: sorteio(28, 60) });
    distProx = sorteio(240, 520);
  }
}`;
const JS_OBS_BASE = `// O mundo anda: os obstáculos vêm da direita
let vel = 260;      // velocidade da corrida, em pixels por segundo
let obs = [];       // a lista de obstáculos
let distProx = 0;   // quanto falta para criar o próximo
function sorteio(a, b) { return a + Math.random() * (b - a); }
function desenharObstaculos() {
  ctx.fillStyle = "#c8423a";
  for (const o of obs) ctx.fillRect(o.x, CHAO - o.h, o.w, o.h);
}`;

const JS_COLISAO_SOL = `function bate(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function verificarColisoes() {
  if (inv > 0) return;                              // ainda piscando: não perde vida
  const eu = { x: p.x, y: p.y - ALT, w: LARG, h: ALT };
  for (const o of obs) {
    const caixa = { x: o.x, y: CHAO - o.h, w: o.w, h: o.h };
    if (bate(eu, caixa)) {
      vidas--;
      inv = 1.5;
      if (vidas <= 0) acabou = true;
      return;
    }
  }
}`;

const JS_ITENS_BASE = `// Goiabas para coletar
let pontos = 0;
let itens = [];
let itemProx = 300;
function atualizarItens(dt) {
  for (const it of itens) it.x -= vel * dt;
  itens = itens.filter(it => it.x + it.w > 0);
  itemProx -= vel * dt;
  if (itemProx <= 0) {
    itens.push({ x: W, y: CHAO - sorteio(30, 150), w: 18, h: 18 });
    itemProx = sorteio(120, 300);
  }
}
function desenharItens() {
  for (const it of itens) {
    ctx.fillStyle = "#b5d36a";
    ctx.beginPath(); ctx.arc(it.x + 9, it.y + 9, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#e86f6f";
    ctx.beginPath(); ctx.arc(it.x + 11, it.y + 10, 3.5, 0, Math.PI * 2); ctx.fill();
  }
}`;

const JS_ITENS_SOL = `function coletarItens() {
  const eu = { x: p.x, y: p.y - ALT, w: LARG, h: ALT };
  for (const it of itens) {
    if (bate(eu, it)) { pontos += 10; it.pego = true; }
  }
  itens = itens.filter(it => !it.pego);
}

function desenharHud() {
  ctx.fillStyle = "#1d1d1b";
  ctx.font = "bold 20px Montserrat, Arial";
  ctx.fillText(Math.floor(pontos) + " pts", 16, 30);
  ctx.fillStyle = "#c8423a";
  ctx.fillText("♥ ".repeat(vidas), W - 100, 30);
}`;

/* personagem que pisca quando está invencível */
const JS_PERSONAGEM_PISCA = JS_PERSONAGEM.replace(`function desenharPersonagem() {
`, `function desenharPersonagem() {
  if (inv > 0 && Math.floor(inv * 10) % 2 === 0) return; // pisca
`);

/* ----- jogo com fases (lições 7 e 8) ----- */
const FASES_ATLAS = `// As fases: cada uma tem nome, cores, velocidade e uma pergunta do Atlas
const FASES = [
  { nome: "São José da Boa Morte", ceu: "#8fd0f0", chao: "#a8643a", vel: 240,
    pergunta: { texto: "A produção de qual fruta coloca Cachoeiras de Macacu entre os maiores produtores do Brasil?",
                opcoes: ["Goiaba", "Laranja", "Uva"], certa: 0 } },
  { nome: "Papucaia", ceu: "#f3c98b", chao: "#8a7a6a", vel: 280,
    pergunta: { texto: "Para que foi construída a ferrovia que passava por Cachoeiras de Macacu?",
                opcoes: ["Para levar turistas até a Região dos Lagos", "Para levar o café de Cantagalo até o porto de Niterói", "Para levar areia do rio Macacu até a capital"], certa: 1 } },
  { nome: "A Serra", ceu: "#c9d6e8", chao: "#6b6f58", vel: 320,
    pergunta: { texto: "Qual é o ponto mais alto de Cachoeiras de Macacu?",
                opcoes: ["Pedra do Colégio", "Morro do André", "Pico da Caledônia"], certa: 2 } }
];`;

const JS_FASES_MOTOR = `// O estado do jogo
const LEN = 2500;          // o comprimento de cada fase
let fase = 0, dist = 0;
let modo = "correndo";     // "correndo", "pergunta" ou "fim"
let vidas = 3, inv = 0;
const $ = s => document.querySelector(s);

function iniciarFase() {
  dist = 0; obs = []; itens = []; distProx = 300;
  vel = FASES[fase].vel;
  modo = "correndo";
}

function atualizar(dt) {
  inv = Math.max(0, inv - dt);
  atualizarPersonagem(dt);
  atualizarObstaculos(dt);
  atualizarItens(dt);
  verificarColisoes();
  coletarItens();
  pontos += vel * dt / 25;
  dist += vel * dt;
  if (dist >= LEN && modo === "correndo") concluirFase();
}

function desenhar() {
  const F = FASES[Math.min(fase, FASES.length - 1)];
  ctx.fillStyle = F.ceu; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = F.chao; ctx.fillRect(0, CHAO, W, H - CHAO);
  desenharItens();
  desenharObstaculos();
  desenharPersonagem();
  desenharHud();
  // a barra de quanto falta
  ctx.fillStyle = "rgba(0,0,0,.25)"; ctx.fillRect(200, 16, 240, 10);
  ctx.fillStyle = "#ffffff"; ctx.fillRect(200, 16, 240 * Math.min(1, dist / LEN), 10);
  ctx.fillStyle = "#1d1d1b"; ctx.font = "bold 13px Montserrat, Arial";
  ctx.fillText((Math.min(fase, FASES.length - 1) + 1) + "/" + FASES.length + " · " + F.nome, 200, 44);
  if (modo === "fim") {
    ctx.fillStyle = "rgba(0,0,0,.6)"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#ffffff"; ctx.font = "bold 34px Montserrat, Arial"; ctx.textAlign = "center";
    ctx.fillText(vidas > 0 ? "Travessia completa!" : "Fim de jogo", W / 2, H / 2 - 10);
    ctx.font = "bold 20px Montserrat, Arial";
    ctx.fillText(Math.floor(pontos) + " pontos", W / 2, H / 2 + 24);
    ctx.textAlign = "left";
  }
}

let ultimo = performance.now();
function laco(agora) {
  const dt = Math.max(0, Math.min(0.05, (agora - ultimo) / 1000));
  ultimo = agora;
  if (modo === "correndo") atualizar(dt);
  desenhar();
  requestAnimationFrame(laco);
}`;

const JS_POSTO_SOL = `function concluirFase() {
  modo = "pergunta";
  const q = FASES[fase].pergunta;
  $("#p-fase").textContent = FASES[fase].nome + " concluída!";
  $("#p-texto").textContent = q.texto;
  const caixa = $("#p-opcoes");
  caixa.innerHTML = "";
  q.opcoes.forEach(function (opcao, i) {
    const b = document.createElement("button");
    b.textContent = opcao;
    b.onclick = function () { responder(i); };
    caixa.appendChild(b);
  });
  $("#posto").hidden = false;
}

function responder(i) {
  if (i === FASES[fase].pergunta.certa) pontos += 300;
  $("#posto").hidden = true;
  fase++;
  if (fase >= FASES.length) { modo = "fim"; return; }
  iniciarFase();
}`;

/* verificarColisoes da lição 7 em diante: o fim de jogo vira modo "fim" */
const JS_COLISAO_MODO = JS_COLISAO_SOL.replace("if (vidas <= 0) acabou = true;", "if (vidas <= 0) modo = \"fim\";");

const JS_JOGO_FASES = (fases, posto) => [JS_BASE, fases, JS_PERSONAGEM_PISCA, JS_FISICA, JS_OBS_BASE, JS_OBS_SOL, JS_COLISAO_MODO, JS_ITENS_BASE, JS_ITENS_SOL, JS_FASES_MOTOR, posto, "iniciarFase();\nrequestAnimationFrame(laco);"].join("\n\n") + "\n";

/* projeto: título, cor e imagem da personagem no topo */
const TOPO_PROJETO = `// ===== PERSONALIZE O SEU JOGO =====
const TITULO = "Travessia";
const COR_PERSONAGEM = "#7a4a2a";
const IMAGEM = null; // para usar uma imagem, escreva por exemplo "img/lontrilha.png"`;
const PERSONAGEM_PROJETO = JS_PERSONAGEM_PISCA
  .replace(`  ctx.fillStyle = "#7a4a2a";
  ctx.fillRect(p.x, p.y - ALT, LARG, ALT);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(p.x + 22, p.y - ALT + 10, 6, 6); // o olho`, `  if (IMAGEM && foto.complete && foto.naturalWidth) {
    ctx.drawImage(foto, p.x - 6, p.y - 80, 45, 80);
    return;
  }
  ctx.fillStyle = COR_PERSONAGEM;
  ctx.fillRect(p.x, p.y - ALT, LARG, ALT);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(p.x + 22, p.y - ALT + 10, 6, 6); // o olho`)
  .replace("const LARG = 34, ALT = 50;", "const LARG = 34, ALT = 50;\nconst foto = new Image();\nif (IMAGEM) foto.src = IMAGEM;");
const JOGO_PROJETO = [TOPO_PROJETO, FASES_ATLAS, JS_BASE, "document.querySelector(\"h1\").textContent = TITULO;", PERSONAGEM_PROJETO, JS_FISICA, JS_OBS_BASE, JS_OBS_SOL, JS_COLISAO_MODO, JS_ITENS_BASE, JS_ITENS_SOL, JS_FASES_MOTOR, JS_POSTO_SOL, "iniciarFase();\nrequestAnimationFrame(laco);"].join("\n\n") + "\n";

CURSO.unidades.push({
  id: "u4", num: 4, cor: "lima", tipo: "Jogo 3 · movimento", titulo: "Travessia de Macacu",
  medalha: { nome: "Corredor(a) da serra", sigla: "U4" },
  resumo: { aluno: "Crie um jogo de corrida com pulo, gravidade, obstáculos e perguntas, como a Travessia.", prof: "Canvas, laço de animação, física simples, geração procedural, colisões, estados do jogo e fases." },
  apresentacao: {
    aluno: "<p>Na Travessia de Macacu, a personagem corre pelo município, pula obstáculos, coleta itens e responde a perguntas nos postos. Nesta unidade, você vai construir um jogo de corrida assim, passo a passo: desenhar na tela, fazer as coisas se mexerem, pular com gravidade, criar obstáculos, perceber batidas, contar pontos e organizar as fases.</p>",
    prof: "<p>A unidade acompanha a Travessia de Macacu (atlasmacacu.github.io/travessia). Conceitos: desenho em canvas (modo imediato, em contraste com o SVG da unidade anterior), laço de animação com requestAnimationFrame e passo de tempo (dt), cinemática simples (velocidade e aceleração), geração procedural com números aleatórios, filtragem de listas, detecção de colisão entre retângulos (AABB), invencibilidade temporária, máquina de estados (correndo, pergunta, fim) e dados de fases. As perguntas de exemplo vêm do jogo do Atlas. Duração sugerida: 10 a 12 aulas de 50 minutos.</p>"
  },
  licoes: [

  /* ------------------------------------------------------------------ */
  { id: "u4-l1", titulo: "Pintar na tela: o canvas", minutos: 35,
    resumo: { aluno: "Pinte o cenário de um jogo com retângulos, círculos, formas e textos.", prof: "Canvas 2D: fillStyle, fillRect, arc, caminhos (moveTo, lineTo), fillText e drawImage." },
    objetivos: { aluno: ["Pintar formas no canvas com JavaScript", "Desenhar céu, chão, sol, montanha e personagem", "Escrever textos na tela"],
                 prof: ["Usar o contexto 2D do canvas para desenhar primitivas", "Compreender a ordem de pintura (o que vem depois cobre o que veio antes)", "Comparar o canvas (pintura) com o SVG (objetos)"] },
    blocos: [
      { t: "img", src: "img/trav-menu.jpg", alt: "Tela inicial da Travessia de Macacu, com os cinco personagens do Atlas para escolher", leg: "A Travessia de Macacu: escolha a personagem e atravesse o município." },
      { t: "h", x: "Um quadro para pintar" },
      { t: "txt", x: "<p>No Onde fica?, o mapa era feito de formas que o navegador lembra (o SVG). Num jogo de corrida, tudo se mexe o tempo todo: é mais fácil <b>pintar a tela inteira de novo</b>, várias vezes por segundo, como um desenho animado. Para isso existe o <code>&lt;canvas&gt;</code>, um quadro onde o JavaScript pinta.</p>" },
      { t: "img", src: "img/trav-anotado.jpg", alt: "Cena da Travessia com nove partes destacadas: vidas, pontos, tempo, cartas, barra de quanto falta, personagem pulando, obstáculo, itens e o chão", leg: "Tudo o que aparece no jogo é pintado no canvas. Você vai construir cada uma dessas partes." },
      { t: "cod", lang: "js", x: `const tela = document.querySelector("#tela");
const ctx = tela.getContext("2d"); // o pincel

ctx.fillStyle = "#8fd0f0";         // escolhe a tinta
ctx.fillRect(0, 0, 640, 360);      // pinta um retângulo: x, y, largura, altura

ctx.fillStyle = "#ffd54a";
ctx.beginPath();
ctx.arc(540, 70, 36, 0, Math.PI * 2); // um círculo: centro x, centro y, raio
ctx.fill();` },
      { t: "tab", cab: ["Comando", "O que faz"], linhas: [
        ["<code>ctx.fillStyle = \"#cor\"</code>", "Escolhe a cor da tinta para o que vier depois."],
        ["<code>ctx.fillRect(x, y, largura, altura)</code>", "Pinta um retângulo. As coordenadas funcionam como no SVG: o y cresce para baixo."],
        ["<code>ctx.arc(x, y, raio, 0, Math.PI * 2)</code>", "Desenha um círculo inteiro (precisa de <code>beginPath</code> antes e <code>fill</code> depois)."],
        ["<code>moveTo</code> e <code>lineTo</code>", "Como o M e o L do path: para formas livres, como uma montanha."],
        ["<code>ctx.fillText(\"texto\", x, y)</code>", "Escreve um texto. <code>ctx.font = \"bold 20px Arial\"</code> escolhe a letra."]] },
      { t: "nota", tipo: "atencao", titulo: "A ordem importa", x: "<p>O canvas é como pintar uma parede: o que você pinta depois fica <b>por cima</b>. Pinte primeiro o céu, depois o chão, as montanhas e, por último, a personagem.</p>" },
      { t: "pratica", id: "u4-p1", titulo: "O cenário da fase", xp: 35,
        inst: "<p>O céu já está pintado. Complete o cenário.</p>",
        arqs: { "jogo.js": `const tela = document.querySelector("#tela");
const ctx = tela.getContext("2d");

// o céu
ctx.fillStyle = "#8fd0f0";
ctx.fillRect(0, 0, 640, 360);

// pinte aqui embaixo
`, "index.html": HTML_TELA, "estilo.css": CSS_TELA },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. Um <b>chão</b> de outra cor, de y = 300 até o fim da tela (altura 60).<br>2. Um <b>sol</b> (um círculo).<br>3. Uma <b>montanha</b>, com <code>moveTo</code> e <code>lineTo</code>.<br>4. A <b>personagem</b>: um retângulo em pé no chão.<br>5. O <b>nome da fase</b> escrito na tela com <code>fillText</code>.</p>",
          testes: [
            ["O chão tem outra cor, de ponta a ponta", d => { const c = d.querySelector("#tela").getContext("2d"); const px = x => Array.from(c.getImageData(x, 335, 1, 1).data).join(); const a = px(10), b = px(320), e = px(630); return a === b && b === e && a !== "143,208,240,255"; }],
            ["O chão começa em y = 300", d => { const c = d.querySelector("#tela").getContext("2d"); const px = y => Array.from(c.getImageData(5, y, 1, 1).data).join(); return px(302) === px(350) && px(302) !== "143,208,240,255"; }],
            ["Um círculo (o sol)", (d, s) => /\.arc\(/.test(s.js) && /\.fill\(\s*\)/.test(s.js)],
            ["Uma montanha com moveTo e lineTo", (d, s) => /\.moveTo\(/.test(s.js) && /\.lineTo\(/.test(s.js)],
            ["Pelo menos 3 retângulos (céu, chão e personagem)", (d, s) => (s.js.match(/\.fillRect\(/g) || []).length >= 3],
            ["Um texto na tela", (d, s) => /\.fillText\(\s*["'][^"']+["']/.test(s.js)]
          ], dica: "Para o chão: ctx.fillStyle = \"#a8643a\"; ctx.fillRect(0, 300, 640, 60);" },
        solucao: { "jogo.js": `const tela = document.querySelector("#tela");
const ctx = tela.getContext("2d");

ctx.fillStyle = "#8fd0f0";
ctx.fillRect(0, 0, 640, 360);

ctx.fillStyle = "#ffd54a";
ctx.beginPath();
ctx.arc(540, 70, 36, 0, Math.PI * 2);
ctx.fill();

ctx.fillStyle = "#5f8a8b";
ctx.beginPath();
ctx.moveTo(120, 300);
ctx.lineTo(300, 140);
ctx.lineTo(480, 300);
ctx.fill();

ctx.fillStyle = "#a8643a";
ctx.fillRect(0, 300, 640, 60);

ctx.fillStyle = "#7a4a2a";
ctx.fillRect(100, 250, 34, 50);

ctx.fillStyle = "#1d1d1b";
ctx.font = "bold 20px Arial";
ctx.fillText("São José da Boa Morte", 16, 30);
` } },
      { t: "h", x: "E se a personagem for uma imagem?" },
      { t: "txt", x: "<p>No jogo do Atlas, as personagens são desenhos feitos com muitas formas. Um jeito mais simples é usar uma <b>imagem</b>, com <code>drawImage</code>. A imagem precisa terminar de carregar antes de ser pintada:</p>" },
      { t: "cod", lang: "js", x: `const lontrilha = new Image();
lontrilha.src = "img/lontrilha.png";
lontrilha.onload = function () {
  ctx.drawImage(lontrilha, 100, 220, 45, 80); // imagem, x, y, largura, altura
};` },
      { t: "quiz", q: "Você pintou a personagem e depois o céu, com um retângulo do tamanho da tela. O que aparece?", ops: ["A personagem na frente do céu", "Só o céu: ele cobriu a personagem", "Uma mistura das duas cores"], certa: 1, exp: "No canvas, o que é pintado depois fica por cima. O céu cobriu tudo o que estava antes." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u4-l2", titulo: "Fazer mexer: o laço do jogo", minutos: 40,
    resumo: { aluno: "Faça uma nuvem atravessar o céu, pintando a tela muitas vezes por segundo.", prof: "requestAnimationFrame, passo de tempo (dt), velocidade em pixels por segundo e repetição cíclica." },
    objetivos: { aluno: ["Entender como funciona uma animação", "Mover as coisas com velocidade e tempo", "Fazer a nuvem voltar ao começo quando sai da tela"],
                 prof: ["Implementar um laço de animação com requestAnimationFrame", "Calcular deslocamentos independentes da taxa de quadros (posição += velocidade × dt)", "Separar atualização (lógica) e desenho (apresentação)"] },
    blocos: [
      { t: "h", x: "Um desenho animado" },
      { t: "txt", x: "<p>Um desenho animado é uma sequência de imagens paradas, trocadas muito rápido. O jogo faz o mesmo: cerca de <b>60 vezes por segundo</b>, ele <b>atualiza</b> as posições e <b>desenha</b> tudo de novo. Esse ciclo se chama <b>laço do jogo</b>.</p>" },
      { t: "cod", lang: "js", x: JS_LACO },
      { t: "tab", cab: ["Pedaço", "Em português"], linhas: [
        ["<code>requestAnimationFrame(laco)</code>", "Navegador, chame a função laco quando for desenhar o próximo quadro."],
        ["<code>agora</code>", "A hora exata deste quadro, em milésimos de segundo."],
        ["<code>dt</code>", "Quanto tempo passou desde o quadro anterior, em segundos (mais ou menos 0,016)."],
        ["<code>atualizar(dt)</code> e <code>desenhar()</code>", "Primeiro mexe nas posições, depois pinta a tela."]] },
      { t: "h", x: "Velocidade vezes tempo" },
      { t: "txt", x: "<p>Se a nuvem anda 80 pixels por segundo e passou 0,5 segundo, ela andou <b>80 × 0,5 = 40 pixels</b>. Por isso escrevemos <code>nuvem.x += VEL * dt</code>. Usar o <code>dt</code> faz o jogo ter a mesma velocidade num computador rápido ou lento.</p>" },
      { t: "pratica", id: "u4-p2", titulo: "A nuvem que passa", xp: 40,
        inst: "<p>O cenário e a nuvem já estão desenhados, mas tudo está parado. Escreva as funções <code>atualizar</code> e <code>laco</code>.</p>",
        arqs: { "jogo.js": JS_BASE + `

const nuvem = { x: 0, y: 70 };
const VEL = 80; // pixels por segundo

function desenhar() {
  ctx.fillStyle = "#8fd0f0"; ctx.fillRect(0, 0, W, H);       // o céu
  ctx.fillStyle = "#a8643a"; ctx.fillRect(0, CHAO, W, H - CHAO); // o chão
  ctx.fillStyle = "#ffffff";                                     // a nuvem
  ctx.beginPath();
  ctx.arc(nuvem.x, nuvem.y, 26, 0, Math.PI * 2);
  ctx.arc(nuvem.x + 30, nuvem.y - 8, 30, 0, Math.PI * 2);
  ctx.arc(nuvem.x + 60, nuvem.y, 24, 0, Math.PI * 2);
  ctx.fill();
}

// 1. atualizar(dt): ande VEL * dt para a direita.
//    Quando nuvem.x passar de W, volte para -90 (fora da tela, à esquerda).

// 2. laco(agora): calcule dt em segundos, chame atualizar e desenhar
//    e peça o próximo quadro. Depois, ligue o laço uma primeira vez.
`, "index.html": HTML_TELA, "estilo.css": CSS_TELA },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. <code>atualizar(dt)</code> move a nuvem <code>VEL * dt</code> para a direita.<br>2. Quando <code>nuvem.x</code> passar de <code>W</code>, ela volta para <b>-90</b>.<br>3. <code>laco</code> calcula o <code>dt</code> em segundos, chama <code>atualizar</code> e <code>desenhar</code> e pede o próximo quadro com <code>requestAnimationFrame</code>.</p>",
          testes: [
            ["Em meio segundo, a nuvem anda 40 pixels", () => { nuvem.x = 100; atualizar(0.5); return Math.abs(nuvem.x - 140) < 0.01; }],
            ["Em um décimo de segundo, anda 8 pixels", () => { nuvem.x = 0; atualizar(0.1); return Math.abs(nuvem.x - 8) < 0.01; }],
            ["Saiu pela direita, volta pela esquerda", () => { nuvem.x = W + 5; atualizar(0.01); return nuvem.x <= -80; }],
            ["O laço pede o próximo quadro", (d, s) => (s.js.match(/requestAnimationFrame\(\s*laco\s*\)/g) || []).length >= 2],
            ["O dt é calculado em segundos", (d, s) => /\/\s*1000/.test(s.js)],
            ["A tela está sendo desenhada", d => { const c = d.querySelector("#tela").getContext("2d"); return Array.from(c.getImageData(5, 5, 1, 1).data).join() === "143,208,240,255"; }]
          ], dica: "Copie o laço do exemplo desta lição. Na atualizar, use if (nuvem.x > W) { nuvem.x = -90; }." },
        solucao: { "jogo.js": JS_BASE + `

const nuvem = { x: 0, y: 70 };
const VEL = 80;

function desenhar() {
  ctx.fillStyle = "#8fd0f0"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#a8643a"; ctx.fillRect(0, CHAO, W, H - CHAO);
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(nuvem.x, nuvem.y, 26, 0, Math.PI * 2);
  ctx.arc(nuvem.x + 30, nuvem.y - 8, 30, 0, Math.PI * 2);
  ctx.arc(nuvem.x + 60, nuvem.y, 24, 0, Math.PI * 2);
  ctx.fill();
}

function atualizar(dt) {
  nuvem.x += VEL * dt;
  if (nuvem.x > W) nuvem.x = -90;
}

` + JS_LACO + "\n" } },
      { t: "nota", tipo: "curio", titulo: "O cenário que passa", x: "<p>Na Travessia, as montanhas do fundo andam mais devagar que as árvores da frente. Esse truque, chamado <b>paralaxe</b>, dá a sensação de profundidade: é o que você vê da janela de um ônibus, quando o morro lá longe parece quase parado e os postes passam voando.</p>" },
      { t: "quiz", q: "A personagem anda 200 pixels por segundo. Quantos pixels ela anda em um quarto de segundo (0,25)?", ops: ["25", "50", "200"], certa: 1, exp: "Velocidade vezes tempo: 200 × 0,25 = 50 pixels." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u4-l3", titulo: "Pular: gravidade", minutos: 40,
    resumo: { aluno: "Faça a personagem pular e cair de volta, puxada pela gravidade.", prof: "Velocidade vertical, aceleração constante, colisão com o chão e controles por teclado e toque." },
    objetivos: { aluno: ["Entender por que as coisas sobem e caem", "Fazer a personagem pular com a barra de espaço", "Impedir o pulo no ar"],
                 prof: ["Modelar aceleração constante (velocidade += gravidade × dt; posição += velocidade × dt)", "Tratar o contato com o chão", "Ligar ações a eventos de teclado e de toque"] },
    blocos: [
      { t: "img", src: "img/trav-corre.jpg", alt: "A Lontrilha pulando sobre as lavouras de São José da Boa Morte, com um trator vermelho à frente", leg: "Na Travessia, a Lontrilha pula por cima do trator nas lavouras de São José da Boa Morte." },
      { t: "h", x: "Subir e cair" },
      { t: "txt", x: "<p>Jogue uma bola para cima: ela sobe rápido, vai perdendo velocidade, para um instante lá no alto e volta a cair cada vez mais rápido. Quem faz isso é a <b>gravidade</b>: ela puxa para baixo o tempo todo. No jogo, imitamos isso com duas linhas:</p>" },
      { t: "cod", lang: "js", x: `p.vy += GRAVIDADE * dt; // a gravidade muda a velocidade: puxa para baixo
p.y += p.vy * dt;       // a velocidade muda a posição` },
      { t: "txt", x: "<p><code>vy</code> é a velocidade na vertical. Lembre: no canvas, o y cresce para baixo. Então <code>vy</code> <b>negativo</b> é subir, e <b>positivo</b> é descer. O pulo é só dar um empurrão para cima: <code>p.vy = -PULO</code>. A gravidade faz o resto.</p>" },
      { t: "h", x: "O chão segura" },
      { t: "txt", x: "<p>Sem chão, a personagem cairia para sempre. Por isso, quando ela passa do chão, colocamos ela de volta em cima e zeramos a velocidade. A variável <code>noChao</code> lembra se ela está pisando: só dá para pular de lá.</p>" },
      { t: "pratica", id: "u4-p3", titulo: "Pula, Lontrilha!", xp: 50,
        inst: "<p>A personagem e o laço já estão prontos. Escreva <code>pular</code>, <code>atualizarPersonagem</code> e o controle pelo teclado e pelo toque. Depois, clique no resultado e aperte a barra de espaço.</p>",
        arqs: { "jogo.js": JS_BASE + `

` + JS_PERSONAGEM + `

const GRAVIDADE = 1800; // quanto a velocidade aumenta para baixo, por segundo
const PULO = 700;       // a força do pulo

// 1. Se estiver no chão, empurre para cima (vy = -PULO) e marque que saiu do chão
function pular() {

}

// 2. Aplique a gravidade e mova; se passar do chão, pouse
function atualizarPersonagem(dt) {

}

// 3. Barra de espaço ou seta para cima: pular. Toque ou clique na tela: pular.

function atualizar(dt) { atualizarPersonagem(dt); }
function desenhar() {
  ctx.fillStyle = "#8fd0f0"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#a8643a"; ctx.fillRect(0, CHAO, W, H - CHAO);
  desenharPersonagem();
}
` + JS_LACO + "\n", "index.html": HTML_JOGO, "estilo.css": CSS_TELA },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. <code>pular()</code>: só se <code>p.noChao</code> for verdadeiro; então <code>p.vy = -PULO</code> e <code>p.noChao = false</code>.<br>2. <code>atualizarPersonagem(dt)</code>: some a gravidade na velocidade, some a velocidade na posição e, se <code>p.y</code> passar de <code>CHAO</code>, pouse (y no chão, vy zero, noChao verdadeiro).<br>3. A barra de espaço (<code>\" \"</code>) e a seta para cima fazem pular. Um toque (<code>pointerdown</code>) na tela também.</p>",
          testes: [
            ["No chão, pular empurra para cima", () => { p.y = CHAO; p.vy = 0; p.noChao = true; pular(); return p.vy === -PULO && p.noChao === false; }],
            ["No ar, não pula de novo", () => { p.y = CHAO - 50; p.vy = -100; p.noChao = false; pular(); return p.vy === -100; }],
            ["A gravidade puxa para baixo", () => { p.y = 200; p.vy = 0; p.noChao = false; atualizarPersonagem(0.1); return p.vy > 0 && p.y > 200; }],
            ["Ao chegar no chão, pousa", () => { p.y = CHAO - 5; p.vy = 500; p.noChao = false; atualizarPersonagem(0.1); return p.y === CHAO && p.vy === 0 && p.noChao === true; }],
            ["O pulo sobe pelo menos 100 pixels e volta", () => { p.y = CHAO; p.vy = 0; p.noChao = true; pular(); let alto = CHAO; for (let k = 0; k < 200; k++) { atualizarPersonagem(1 / 60); alto = Math.min(alto, p.y); } return alto < CHAO - 100 && p.y === CHAO; }],
            ["A barra de espaço faz pular", d => { p.y = CHAO; p.vy = 0; p.noChao = true; d.dispatchEvent(new KeyboardEvent("keydown", { key: " ", bubbles: true })); return p.vy < 0; }],
            ["Um toque na tela faz pular", d => { p.y = CHAO; p.vy = 0; p.noChao = true; d.querySelector("#tela").dispatchEvent(new PointerEvent("pointerdown", { bubbles: true })); return p.vy < 0; }]
          ], dica: "Siga as duas linhas do exemplo da lição. Para o teclado: document.addEventListener(\"keydown\", function (e) { if (e.key === \" \") pular(); });" },
        solucao: { "jogo.js": JS_BASE + `

` + JS_PERSONAGEM + `

` + JS_FISICA + `

function atualizar(dt) { atualizarPersonagem(dt); }
function desenhar() {
  ctx.fillStyle = "#8fd0f0"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#a8643a"; ctx.fillRect(0, CHAO, W, H - CHAO);
  desenharPersonagem();
}
` + JS_LACO + "\n" } },
      { t: "nota", tipo: "curio", titulo: "O pulo duplo da Travessia", x: "<p>No jogo do Atlas, dá para pular de novo no ar! O código conta quantos pulos foram dados (<code>p.pulos</code>) e deixa pular uma segunda vez, um pouco mais fraco. Na fase do voo, a gravidade é menor e cada toque dá um pequeno impulso, como um pássaro batendo as asas.</p>" },
      { t: "quiz", q: "No canvas, a personagem está subindo. Como está a velocidade <code>vy</code>?", ops: ["Negativa", "Zero", "Positiva"], certa: 0, exp: "O y cresce para baixo. Para subir, o y diminui, então a velocidade vertical é negativa." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u4-l4", titulo: "Obstáculos no caminho", minutos: 40,
    resumo: { aluno: "Faça obstáculos aparecerem pela direita, com distâncias sorteadas.", prof: "Listas de objetos dinâmicas, geração procedural, filter e o mundo que se move em relação à personagem." },
    objetivos: { aluno: ["Mover vários obstáculos de uma vez", "Criar obstáculos novos em distâncias sorteadas", "Apagar os que já saíram da tela"],
                 prof: ["Simular deslocamento movendo o mundo em vez da personagem", "Gerar conteúdo de forma procedural com distâncias aleatórias", "Gerenciar uma lista dinâmica (push e filter)"] },
    blocos: [
      { t: "h", x: "Quem anda é o mundo" },
      { t: "txt", x: "<p>Um segredo dos jogos de corrida: a personagem <b>quase não sai do lugar</b> na tela! Quem anda é o mundo, que vem da direita para a esquerda. Os obstáculos ficam numa lista, e a cada quadro todos andam um pouquinho para a esquerda.</p>" },
      { t: "h", x: "Três tarefas a cada quadro" },
      { t: "cod", lang: "js", x: JS_OBS_SOL },
      { t: "tab", cab: ["Tarefa", "Como"], linhas: [
        ["1. Mover", "Para cada obstáculo, diminua o x: <code>o.x -= vel * dt</code>."],
        ["2. Apagar os que saíram", "<code>obs.filter(...)</code> cria uma lista nova só com os que ainda estão na tela (a ponta direita, <code>o.x + o.w</code>, maior que 0)."],
        ["3. Criar novos", "<code>distProx</code> conta quanto falta para o próximo. Quando chega a zero, cria um obstáculo na borda direita (<code>x: W</code>) e sorteia a próxima distância."]] },
      { t: "nota", tipo: "dica", titulo: "Por que sortear a distância?", x: "<p>Com distâncias sempre iguais, o jogador decora o ritmo e o jogo fica chato. Com distâncias sorteadas entre um mínimo e um máximo, cada partida é diferente, mas sempre dá para passar. Isso se chama <b>geração procedural</b>: o jogo monta o percurso sozinho, seguindo regras.</p>" },
      { t: "h", x: "Aquecimento" },
      { t: "txt", x: { aluno: "<p>Antes de mexer no jogo, treine a ideia com uma lista pequena: fazer todos andarem e apagar quem saiu da tela.</p>", prof: "<p>O aquecimento isola a ideia nova num exercício de poucas linhas. Quem já domina pode pular direto para o jogo.</p>" } },
      { t: "pratica", id: "u4-a4", titulo: "Uma lista que anda", xp: 20,
        inst: "<p>Complete <code>andar</code> e <code>limpar</code>. Veja o resultado embaixo.</p>",
        arqs: { "aquece.js": `let obs = [{ x: 30, w: 20 }, { x: 120, w: 30 }, { x: 260, w: 25 }];

// 1. Diminua o x de cada obstáculo em d (todos andam para a esquerda)
function andar(lista, d) {

}

// 2. Devolva só os obstáculos que ainda aparecem: x + w maior que 0 (use filter)
function limpar(lista) {

}

andar(obs, 60);
obs = limpar(obs);
document.querySelector("#saida").textContent = JSON.stringify(obs);
`, "index.html": `<p id="saida"></p>`, "estilo.css": "body { font-family: Montserrat, Arial, sans-serif; margin: 12px; }\n#saida { font-weight: 800; font-family: monospace; white-space: pre-wrap; }" },
        edit: ["aquece.js"],
        desafio: { x: "<p>1. <code>andar</code> move todos para a esquerda.<br>2. <code>limpar</code> tira os que saíram da tela.</p>",
          testes: [
            ["Todos andam", () => { const l = [{ x: 10, w: 5 }, { x: 50, w: 5 }]; andar(l, 7); return l[0].x === 3 && l[1].x === 43; }],
            ["Quem saiu é apagado", () => { const l = limpar([{ x: -30, w: 20 }, { x: -10, w: 20 }, { x: -20, w: 20 }]); return l.length === 1 && l[0].x === -10; }],
            ["O resultado aparece", d => d.querySelector('#saida').textContent === JSON.stringify([{ x: 60, w: 30 }, { x: 200, w: 25 }])]
          ], dica: "andar: for (const o of lista) o.x -= d;  limpar: return lista.filter(o => o.x + o.w > 0);" },
        solucao: { "aquece.js": `let obs = [{ x: 30, w: 20 }, { x: 120, w: 30 }, { x: 260, w: 25 }];

// 1. Diminua o x de cada obstáculo em d (todos andam para a esquerda)
function andar(lista, d) {
  for (const o of lista) o.x -= d;
}

// 2. Devolva só os obstáculos que ainda aparecem: x + w maior que 0 (use filter)
function limpar(lista) {
  return lista.filter(o => o.x + o.w > 0);
}

andar(obs, 60);
obs = limpar(obs);
document.querySelector("#saida").textContent = JSON.stringify(obs);
` } },
      { t: "h", x: "Agora no jogo, em etapas" },
      { t: "passos", itens: [{ h: "Andar", x: "<p>Comece só com o laço que diminui <code>o.x</code> em <code>vel * dt</code>. Verifique: os obstáculos se mexem?</p>" }, { h: "Apagar", x: "<p>Depois, a linha do filter, igual ao aquecimento.</p>" }, { h: "Criar", x: "<p>Por último, a contagem de <code>distProx</code> e o sorteio do obstáculo novo. Use <code>Math.random()</code> para a largura, a altura e a próxima distância.</p>" }] },
      { t: "pratica", id: "u4-p4", titulo: "Vem aí um trator", xp: 50,
        inst: "<p>A personagem já pula. Os obstáculos vermelhos já sabem se desenhar, mas não aparecem. Escreva <code>atualizarObstaculos(dt)</code>.</p>",
        arqs: { "jogo.js": [JS_BASE, JS_PERSONAGEM, JS_FISICA, JS_OBS_BASE].join("\n\n") + `

function atualizarObstaculos(dt) {
  // 1. mover todos

  // 2. apagar os que saíram

  // 3. criar novos

}

function atualizar(dt) { atualizarPersonagem(dt); atualizarObstaculos(dt); }
function desenhar() {
  ctx.fillStyle = "#8fd0f0"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#a8643a"; ctx.fillRect(0, CHAO, W, H - CHAO);
  desenharObstaculos();
  desenharPersonagem();
}
` + JS_LACO + "\n", "index.html": HTML_JOGO, "estilo.css": CSS_TELA },
        edit: ["jogo.js"],
        desafio: { x: "<p>Escreva <code>atualizarObstaculos(dt)</code>:<br>1. Todos os obstáculos andam <code>vel * dt</code> para a esquerda.<br>2. Os que saíram da tela (<code>o.x + o.w</code> menor ou igual a 0) são apagados da lista.<br>3. Quando <code>distProx</code> chegar a zero, crie um obstáculo em <code>x: W</code>, com largura entre 26 e 46 e altura entre 28 e 60, e sorteie a próxima distância entre <b>240 e 520</b>.</p>",
          testes: [
            ["Os obstáculos andam para a esquerda", () => { obs = [{ x: 300, w: 40, h: 40 }]; distProx = 9999; atualizarObstaculos(0.1); return Math.abs(obs[0].x - (300 - vel * 0.1)) < 0.01; }],
            ["Os que saíram da tela são apagados", () => { obs = [{ x: -100, w: 40, h: 40 }, { x: 200, w: 40, h: 40 }]; distProx = 9999; atualizarObstaculos(0.01); return obs.length === 1 && obs[0].x > 0; }],
            ["Novos obstáculos aparecem pela direita", () => { obs = []; distProx = 0; atualizarObstaculos(0.01); return obs.length === 1 && obs[0].x >= W - 10; }],
            ["Tamanhos dentro do combinado", () => { obs = []; let ok = true; for (let k = 0; k < 30; k++) { distProx = 0; atualizarObstaculos(0.001); } obs.forEach(o => { if (o.w < 26 || o.w > 46 || o.h < 28 || o.h > 60) ok = false; }); return ok && obs.length >= 30; }],
            ["Distância de pelo menos 240 entre eles", () => { obs = []; distProx = 0; for (let k = 0; k < 600; k++) atualizarObstaculos(1 / 60); const xs = obs.map(o => o.x).sort((a, b) => a - b); return xs.length >= 2 && xs.every((x, k) => k === 0 || x - xs[k - 1] >= 235); }],
            ["A lista não cresce sem parar", () => { obs = []; distProx = 0; for (let k = 0; k < 3000; k++) atualizarObstaculos(1 / 60); return obs.length > 0 && obs.length < 8; }]
          ], dica: "Copie o código da lição e confira o nome de cada variável: vel, obs, distProx e sorteio." },
        solucao: { "jogo.js": [JS_BASE, JS_PERSONAGEM, JS_FISICA, JS_OBS_BASE, JS_OBS_SOL].join("\n\n") + `

function atualizar(dt) { atualizarPersonagem(dt); atualizarObstaculos(dt); }
function desenhar() {
  ctx.fillStyle = "#8fd0f0"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#a8643a"; ctx.fillRect(0, CHAO, W, H - CHAO);
  desenharObstaculos();
  desenharPersonagem();
}
` + JS_LACO + "\n" } },
      { t: "quiz", q: "O que faz <code>obs.filter(o =&gt; o.x + o.w &gt; 0)</code>?", ops: ["Move todos os obstáculos", "Cria uma lista só com os obstáculos que ainda aparecem na tela", "Apaga todos os obstáculos"], certa: 1, exp: "O filter guarda só os itens que passam no teste. Aqui, passam os obstáculos cuja ponta direita ainda está dentro da tela." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u4-l5", titulo: "Bateu! Colisões e vidas", minutos: 40,
    resumo: { aluno: "Descubra quando a personagem bate num obstáculo e tire uma vida.", prof: "Detecção de colisão entre retângulos (AABB), invencibilidade temporária e condição de fim de jogo." },
    objetivos: { aluno: ["Saber quando dois retângulos se encostam", "Tirar uma vida a cada batida", "Dar um tempinho de proteção depois da batida"],
                 prof: ["Implementar o teste de sobreposição de caixas alinhadas aos eixos", "Usar um temporizador de invencibilidade para evitar perdas múltiplas", "Definir a condição de fim de jogo"] },
    blocos: [
      { t: "h", x: "Quando dois retângulos se encostam?" },
      { t: "txt", x: "<p>Os jogos raramente conferem o desenho exato. Eles imaginam uma <b>caixa</b> em volta de cada coisa e conferem se as caixas se sobrepõem. Duas caixas se sobrepõem quando nenhuma está totalmente de um lado da outra. São quatro perguntas:</p>" },
      { t: "tab", cab: ["Pergunta", "Em código"], linhas: [
        ["A começa antes de B terminar (na horizontal)?", "<code>a.x &lt; b.x + b.w</code>"],
        ["A termina depois de B começar (na horizontal)?", "<code>a.x + a.w &gt; b.x</code>"],
        ["A começa antes de B terminar (na vertical)?", "<code>a.y &lt; b.y + b.h</code>"],
        ["A termina depois de B começar (na vertical)?", "<code>a.y + a.h &gt; b.y</code>"]] },
      { t: "txt", x: "<p>Se as quatro respostas forem sim, as caixas se sobrepõem: bateu! Em JavaScript, <code>&amp;&amp;</code> quer dizer <b>e</b>: o resultado só é verdadeiro se tudo for verdadeiro.</p>" },
      { t: "h", x: "Um tempinho de proteção" },
      { t: "txt", x: "<p>Quando a personagem bate, ela continua encostada no obstáculo por vários quadros. Sem cuidado, perderia todas as vidas de uma vez! Por isso, depois de uma batida, ela fica <b>invencível</b> por 1,5 segundo e pisca. A variável <code>inv</code> conta esse tempo, diminuindo a cada quadro.</p>" },
      { t: "h", x: "Aquecimento" },
      { t: "txt", x: { aluno: "<p>Duas caixas se sobrepõem quando se sobrepõem nos dois sentidos: na horizontal <b>e</b> na vertical. Treine primeiro só uma direção, com dois segmentos numa reta.</p>", prof: "<p>O aquecimento isola a ideia nova num exercício de poucas linhas. Quem já domina pode pular direto para o jogo.</p>" } },
      { t: "pratica", id: "u4-a5", titulo: "Segmentos que se encostam", xp: 20,
        inst: "<p>Complete <code>sobrepoe</code>: o segmento A vai de a1 até a2, e o B, de b1 até b2.</p>",
        arqs: { "aquece.js": `// true se os segmentos [a1, a2] e [b1, b2] se sobrepõem. Encostar só na ponta não conta.
// Dica: eles se sobrepõem quando a1 < b2 e b1 < a2.
function sobrepoe(a1, a2, b1, b2) {

}

document.querySelector("#saida").textContent =
  "0–10 e 5–15: " + sobrepoe(0, 10, 5, 15) + "\\n0–10 e 10–20: " + sobrepoe(0, 10, 10, 20) + "\\n0–10 e 30–40: " + sobrepoe(0, 10, 30, 40);
`, "index.html": `<p id="saida"></p>`, "estilo.css": "body { font-family: Montserrat, Arial, sans-serif; margin: 12px; }\n#saida { font-weight: 800; font-family: monospace; white-space: pre-wrap; }" },
        edit: ["aquece.js"],
        desafio: { x: "<p>1. Segmentos sobrepostos: true.<br>2. Longe ou só encostando: false.</p>",
          testes: [
            ["Sobrepostos", () => sobrepoe(0, 10, 5, 15) === true && sobrepoe(5, 15, 0, 10) === true && sobrepoe(0, 20, 5, 6) === true],
            ["Longe", () => sobrepoe(0, 10, 30, 40) === false && sobrepoe(30, 40, 0, 10) === false],
            ["Encostando a ponta não conta", () => sobrepoe(0, 10, 10, 20) === false && sobrepoe(10, 20, 0, 10) === false]
          ], dica: "return a1 < b2 && b1 < a2;" },
        solucao: { "aquece.js": `// true se os segmentos [a1, a2] e [b1, b2] se sobrepõem. Encostar só na ponta não conta.
// Dica: eles se sobrepõem quando a1 < b2 e b1 < a2.
function sobrepoe(a1, a2, b1, b2) {
  return a1 < b2 && b1 < a2;
}

document.querySelector("#saida").textContent =
  "0–10 e 5–15: " + sobrepoe(0, 10, 5, 15) + "\\n0–10 e 10–20: " + sobrepoe(0, 10, 10, 20) + "\\n0–10 e 30–40: " + sobrepoe(0, 10, 30, 40);
` } },
      { t: "h", x: "Agora no jogo, em etapas" },
      { t: "passos", itens: [{ h: "bate(a, b)", x: "<p>Use a mesma ideia duas vezes: na horizontal (<code>a.x</code> até <code>a.x + a.w</code>) e na vertical (<code>a.y</code> até <code>a.y + a.h</code>). As duas precisam ser verdadeiras.</p>" }, { h: "Tirar uma vida", x: "<p>Em <code>verificarColisoes</code>, primeiro o caso fácil: se <code>inv > 0</code>, <code>return</code>. Depois, o laço pelos obstáculos.</p>" }, { h: "Fim de jogo", x: "<p>Por último: vidas em zero, <code>acabou = true</code>.</p>" }] },
      { t: "pratica", id: "u4-p5", titulo: "Três vidas", xp: 55,
        inst: "<p>O jogo já tem obstáculos. Escreva a função <code>bate</code> e a <code>verificarColisoes</code>. A personagem pisca quando está protegida.</p>",
        arqs: { "jogo.js": [JS_BASE, JS_PERSONAGEM_PISCA, JS_FISICA, JS_OBS_BASE, JS_OBS_SOL].join("\n\n") + `

let vidas = 3, inv = 0, acabou = false;

// 1. Verdadeiro se as caixas a e b se sobrepõem
function bate(a, b) {
  return false; // troque por sua conta
}

// 2. Se não estiver protegida, confira cada obstáculo.
//    A caixa da personagem é { x: p.x, y: p.y - ALT, w: LARG, h: ALT }.
//    A de um obstáculo é { x: o.x, y: CHAO - o.h, w: o.w, h: o.h }.
//    Se bater: perde uma vida, fica protegida por 1.5 segundo e, sem vidas, acabou.
function verificarColisoes() {

}

function atualizar(dt) {
  inv = Math.max(0, inv - dt);
  atualizarPersonagem(dt);
  atualizarObstaculos(dt);
  verificarColisoes();
}
function desenhar() {
  ctx.fillStyle = "#8fd0f0"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#a8643a"; ctx.fillRect(0, CHAO, W, H - CHAO);
  desenharObstaculos();
  desenharPersonagem();
  ctx.fillStyle = "#1d1d1b"; ctx.font = "bold 20px Arial";
  ctx.fillText("Vidas: " + vidas, 16, 30);
  if (acabou) { ctx.font = "bold 36px Arial"; ctx.fillText("Fim de jogo", W / 2 - 100, H / 2); }
}
let ultimo = performance.now();
function laco(agora) {
  const dt = Math.max(0, Math.min(0.05, (agora - ultimo) / 1000));
  ultimo = agora;
  if (!acabou) atualizar(dt);
  desenhar();
  requestAnimationFrame(laco);
}
requestAnimationFrame(laco);
`, "index.html": HTML_JOGO, "estilo.css": CSS_TELA },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. <code>bate(a, b)</code> devolve verdadeiro só quando as caixas se sobrepõem (encostar só a borda não conta).<br>2. <code>verificarColisoes()</code>: se <code>inv</code> for maior que zero, não faça nada. Senão, se a personagem bater num obstáculo, tire uma vida e faça <code>inv = 1.5</code>.<br>3. Quando as vidas chegarem a zero, <code>acabou = true</code>.</p>",
          testes: [
            ["bate: caixas sobrepostas", () => bate({ x: 0, y: 0, w: 50, h: 50 }, { x: 30, y: 30, w: 50, h: 50 }) === true],
            ["bate: caixas longe", () => bate({ x: 0, y: 0, w: 50, h: 50 }, { x: 100, y: 0, w: 50, h: 50 }) === false],
            ["bate: só encostando a borda não conta", () => bate({ x: 0, y: 0, w: 50, h: 50 }, { x: 50, y: 0, w: 50, h: 50 }) === false],
            ["bate: uma em cima da outra, separadas", () => bate({ x: 0, y: 0, w: 50, h: 50 }, { x: 10, y: 80, w: 20, h: 20 }) === false],
            ["Bater num obstáculo tira uma vida", () => { acabou = false; vidas = 3; inv = 0; p.y = CHAO; obs = [{ x: p.x + 5, w: 40, h: 40 }]; verificarColisoes(); return vidas === 2 && inv > 0; }],
            ["Protegida, não perde outra vida", () => { verificarColisoes(); verificarColisoes(); return vidas === 2; }],
            ["Pulando por cima, não bate", () => { inv = 0; p.y = CHAO - 120; obs = [{ x: p.x, w: 40, h: 40 }]; verificarColisoes(); return vidas === 2; }],
            ["Sem vidas, o jogo acaba", () => { inv = 0; vidas = 1; p.y = CHAO; obs = [{ x: p.x, w: 40, h: 40 }]; verificarColisoes(); return vidas === 0 && acabou === true; }]
          ], dica: "Para a bate, junte as quatro perguntas da tabela com &&: return a.x < b.x + b.w && ... ;" },
        solucao: { "jogo.js": [JS_BASE, JS_PERSONAGEM_PISCA, JS_FISICA, JS_OBS_BASE, JS_OBS_SOL].join("\n\n") + `

let vidas = 3, inv = 0, acabou = false;

` + JS_COLISAO_SOL + `

function atualizar(dt) {
  inv = Math.max(0, inv - dt);
  atualizarPersonagem(dt);
  atualizarObstaculos(dt);
  verificarColisoes();
}
function desenhar() {
  ctx.fillStyle = "#8fd0f0"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#a8643a"; ctx.fillRect(0, CHAO, W, H - CHAO);
  desenharObstaculos();
  desenharPersonagem();
  ctx.fillStyle = "#1d1d1b"; ctx.font = "bold 20px Arial";
  ctx.fillText("Vidas: " + vidas, 16, 30);
  if (acabou) { ctx.font = "bold 36px Arial"; ctx.fillText("Fim de jogo", W / 2 - 100, H / 2); }
}
let ultimo = performance.now();
function laco(agora) {
  const dt = Math.max(0, Math.min(0.05, (agora - ultimo) / 1000));
  ultimo = agora;
  if (!acabou) atualizar(dt);
  desenhar();
  requestAnimationFrame(laco);
}
requestAnimationFrame(laco);
` } },
      { t: "nota", tipo: "curio", titulo: "Uma caixa um pouco menor", x: "<p>Na Travessia, a caixa da personagem é um pouco <b>menor</b> que o desenho. Assim, quando o jogador passa raspando, o jogo perdoa. Parece um detalhe, mas faz muita diferença para o jogo parecer justo.</p>" },
      { t: "quiz", q: "Por que a personagem fica protegida por um tempo depois de bater?", ops: ["Para o jogo ficar mais fácil no fim", "Para não perder várias vidas na mesma batida", "Para economizar memória do computador"], certa: 1, exp: "Ela continua encostada no obstáculo por vários quadros. Sem a proteção, cada quadro tiraria uma vida." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u4-l6", titulo: "Pontos, itens e placar", minutos: 40,
    resumo: { aluno: "Colete goiabas, ganhe pontos pela distância e mostre o placar na tela.", prof: "Reuso da detecção de colisão para coleta, pontuação contínua e discreta, HUD em canvas." },
    objetivos: { aluno: ["Coletar itens usando a mesma ideia da batida", "Ganhar pontos pela distância percorrida", "Escrever os pontos e as vidas na tela"],
                 prof: ["Reaproveitar uma função (bate) para outra finalidade (coleta)", "Combinar pontuação contínua (distância) e discreta (itens)", "Desenhar a interface (HUD) sobre o jogo"] },
    blocos: [
      { t: "h", x: "Bater pode ser bom" },
      { t: "txt", x: "<p>Coletar uma goiaba é igual a bater num obstáculo: as caixas se sobrepõem. A diferença é o que acontece depois: em vez de perder uma vida, você ganha pontos, e a goiaba some. A mesma função <code>bate</code> serve para as duas coisas!</p>" },
      { t: "cod", lang: "js", x: `for (const it of itens) {
  if (bate(eu, it)) { pontos += 10; it.pego = true; }  // marca para sumir
}
itens = itens.filter(it => !it.pego);                  // tira as que foram pegas` },
      { t: "txt", x: "<p>O sinal <code>!</code> quer dizer <b>não</b>: <code>!it.pego</code> é \"não foi pega\". Os pontos também crescem com a distância: a cada quadro, somamos um pouquinho, proporcional à velocidade.</p>" },
      { t: "h", x: "O placar (HUD)" },
      { t: "txt", x: "<p>As informações que ficam por cima do jogo (pontos, vidas, tempo) se chamam <b>HUD</b>. Elas são pintadas por último, para ficarem na frente de tudo. Para não mostrar números quebrados, use <code>Math.floor(pontos)</code>.</p>" },
      { t: "h", x: "Aquecimento" },
      { t: "txt", x: { aluno: "<p>O placar é texto escrito no canvas, com <code>fillText</code>. Treine escrever os pontos sem casas decimais.</p>", prof: "<p>O aquecimento isola a ideia nova num exercício de poucas linhas. Quem já domina pode pular direto para o jogo.</p>" } },
      { t: "pratica", id: "u4-a6", titulo: "Escrever no canvas", xp: 20,
        inst: "<p>Complete <code>desenharPlacar</code>: escreva <code>Pontos: 12</code> em (10, 24) e <code>Vidas: 3</code> em (10, 48).</p>",
        arqs: { "aquece.js": `const ctx = document.querySelector("#tela").getContext("2d");

// Escreva "Pontos: " + os pontos SEM casas decimais (Math.floor) em (10, 24)
// e "Vidas: " + vidas em (10, 48), com a fonte "bold 18px Montserrat" e a cor "#1d1d1b".
function desenharPlacar(c, pontos, vidas) {

}

desenharPlacar(ctx, 12.7, 3);
`, "index.html": `<canvas id="tela" width="240" height="70" style="border:2px solid #1d1d1b"></canvas>`, "estilo.css": "body { font-family: Montserrat, Arial, sans-serif; margin: 12px; }\n#saida { font-weight: 800; font-family: monospace; white-space: pre-wrap; }" },
        edit: ["aquece.js"],
        desafio: { x: "<p>1. Os pontos aparecem sem casas decimais, no canto.<br>2. As vidas aparecem embaixo.</p>",
          testes: [
            ["Pontos sem casas decimais, no canto", () => { const f = []; desenharPlacar({ fillText: (t, x, y) => f.push([t, x, y]) }, 12.7, 3); return f.some(([t, x, y]) => t === 'Pontos: 12' && x === 10 && y === 24); }],
            ["Vidas embaixo", () => { const f = []; desenharPlacar({ fillText: (t, x, y) => f.push([t, x, y]) }, 99.2, 2); return f.some(([t, x, y]) => t === 'Vidas: 2' && x === 10 && y === 48) && f.some(([t]) => t === 'Pontos: 99'); }]
          ], dica: "c.fillText(\"Pontos: \" + Math.floor(pontos), 10, 24); c.fillText(\"Vidas: \" + vidas, 10, 48);" },
        solucao: { "aquece.js": `const ctx = document.querySelector("#tela").getContext("2d");

// Escreva "Pontos: " + os pontos SEM casas decimais (Math.floor) em (10, 24)
// e "Vidas: " + vidas em (10, 48), com a fonte "bold 18px Montserrat" e a cor "#1d1d1b".
function desenharPlacar(c, pontos, vidas) {
  c.font = "bold 18px Montserrat";
  c.fillStyle = "#1d1d1b";
  c.fillText("Pontos: " + Math.floor(pontos), 10, 24);
  c.fillText("Vidas: " + vidas, 10, 48);
}

desenharPlacar(ctx, 12.7, 3);
` } },
      { t: "h", x: "Agora no jogo, em etapas" },
      { t: "passos", itens: [{ h: "Pegar a goiaba", x: "<p>Em <code>coletarItens</code>, use o <code>bate</code> da lição anterior. Para apagar da lista sem pular ninguém, percorra a lista de trás para a frente, ou use <code>filter</code>.</p>" }, { h: "Pontos pela distância", x: "<p>Uma linha em <code>atualizar</code>: <code>pontos += vel * dt / 25</code>.</p>" }, { h: "O placar", x: "<p>Igual ao aquecimento, com <code>Math.floor</code>.</p>" }] },
      { t: "pratica", id: "u4-p6", titulo: "Goiabas de São José", xp: 55,
        inst: "<p>As goiabas já aparecem, mas a personagem passa por elas sem pegar. Escreva <code>coletarItens</code>, os pontos pela distância e o <code>desenharHud</code>.</p>",
        arqs: { "jogo.js": [JS_BASE, JS_PERSONAGEM_PISCA, JS_FISICA, JS_OBS_BASE, JS_OBS_SOL].join("\n\n") + `

let vidas = 3, inv = 0, acabou = false;
` + JS_COLISAO_SOL + `

` + JS_ITENS_BASE + `

// 1. Para cada item que bater na personagem, some 10 pontos e tire o item da lista
function coletarItens() {

}

// 3. Escreva os pontos (sem casas decimais) e as vidas na tela
function desenharHud() {

}

function atualizar(dt) {
  inv = Math.max(0, inv - dt);
  atualizarPersonagem(dt);
  atualizarObstaculos(dt);
  atualizarItens(dt);
  verificarColisoes();
  coletarItens();
  // 2. some os pontos da distância aqui: vel * dt / 25
}
function desenhar() {
  ctx.fillStyle = "#8fd0f0"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#a8643a"; ctx.fillRect(0, CHAO, W, H - CHAO);
  desenharItens();
  desenharObstaculos();
  desenharPersonagem();
  desenharHud();
  if (acabou) { ctx.fillStyle = "#1d1d1b"; ctx.font = "bold 36px Arial"; ctx.fillText("Fim de jogo", W / 2 - 100, H / 2); }
}
let ultimo = performance.now();
function laco(agora) {
  const dt = Math.max(0, Math.min(0.05, (agora - ultimo) / 1000));
  ultimo = agora;
  if (!acabou) atualizar(dt);
  desenhar();
  requestAnimationFrame(laco);
}
requestAnimationFrame(laco);
`, "index.html": HTML_JOGO, "estilo.css": CSS_TELA },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. <code>coletarItens()</code>: cada item que bater na personagem vale <b>10 pontos</b> e some da lista.<br>2. Em <code>atualizar</code>, some os pontos da distância: <code>pontos += vel * dt / 25</code>.<br>3. <code>desenharHud()</code>: escreva os pontos, sem casas decimais, no canto de cima à esquerda, e as vidas.</p>",
          testes: [
            ["Pegar uma goiaba vale 10 pontos", () => { pontos = 0; p.y = CHAO; itens = [{ x: p.x + 5, y: p.y - 30, w: 18, h: 18 }]; coletarItens(); return pontos === 10; }],
            ["A goiaba pega some", () => itens.length === 0],
            ["Uma goiaba longe continua lá", () => { itens = [{ x: 500, y: 100, w: 18, h: 18 }]; coletarItens(); return itens.length === 1; }],
            ["Pegar duas de uma vez vale 20", () => { pontos = 0; itens = [{ x: p.x, y: p.y - 40, w: 18, h: 18 }, { x: p.x + 10, y: p.y - 20, w: 18, h: 18 }, { x: 400, y: 50, w: 18, h: 18 }]; coletarItens(); return pontos === 20 && itens.length === 1; }],
            ["Correr também dá pontos", () => { acabou = false; inv = 5; obs = []; itens = []; pontos = 0; atualizar(1); return pontos > 9 && pontos < 12; }],
            ["O placar aparece no canto da tela", d => { const c = d.querySelector("#tela").getContext("2d"); c.fillStyle = "#ffffff"; c.fillRect(0, 0, W, H); pontos = 128.7; desenharHud(); const px = c.getImageData(8, 8, 180, 30).data; let n = 0; for (let k = 0; k < px.length; k += 4) if (px[k] < 150) n++; return n > 30; }],
            ["Os pontos aparecem sem casas decimais", (d, s) => /Math\.(floor|round|trunc)\(\s*pontos\s*\)/.test(s.js) || /pontos\.toFixed\(\s*0\s*\)/.test(s.js)]
          ], dica: "A coleta é parecida com a verificarColisoes: monte a caixa eu, percorra os itens com for...of e use bate. No fim, filtre os que foram pegos." },
        solucao: { "jogo.js": [JS_BASE, JS_PERSONAGEM_PISCA, JS_FISICA, JS_OBS_BASE, JS_OBS_SOL].join("\n\n") + `

let vidas = 3, inv = 0, acabou = false;
` + JS_COLISAO_SOL + `

` + JS_ITENS_BASE + `

` + JS_ITENS_SOL + `

function atualizar(dt) {
  inv = Math.max(0, inv - dt);
  atualizarPersonagem(dt);
  atualizarObstaculos(dt);
  atualizarItens(dt);
  verificarColisoes();
  coletarItens();
  pontos += vel * dt / 25;
}
function desenhar() {
  ctx.fillStyle = "#8fd0f0"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#a8643a"; ctx.fillRect(0, CHAO, W, H - CHAO);
  desenharItens();
  desenharObstaculos();
  desenharPersonagem();
  desenharHud();
  if (acabou) { ctx.fillStyle = "#1d1d1b"; ctx.font = "bold 36px Arial"; ctx.fillText("Fim de jogo", W / 2 - 100, H / 2); }
}
let ultimo = performance.now();
function laco(agora) {
  const dt = Math.max(0, Math.min(0.05, (agora - ultimo) / 1000));
  ultimo = agora;
  if (!acabou) atualizar(dt);
  desenhar();
  requestAnimationFrame(laco);
}
requestAnimationFrame(laco);
` } },
      { t: "quiz", q: "Por que o placar é desenhado por último?", ops: ["Para ficar por cima de todo o resto", "Para o jogo ficar mais rápido", "Porque o canvas só escreve textos no fim"], certa: 0, exp: "No canvas, o que é pintado depois fica na frente. O placar precisa estar sempre visível." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u4-l7", titulo: "Fases e postos de controle", minutos: 45,
    resumo: { aluno: "Divida a corrida em fases e faça uma pergunta no fim de cada uma.", prof: "Dados de fases, máquina de estados (correndo, pergunta, fim), interface HTML sobre o canvas." },
    objetivos: { aluno: ["Guardar as fases numa lista", "Parar a corrida e fazer uma pergunta no fim da fase", "Passar para a próxima fase ou terminar a travessia"],
                 prof: ["Organizar o jogo como máquina de estados", "Descrever fases como dados (configuração separada da lógica)", "Combinar canvas e elementos HTML na mesma interface"] },
    blocos: [
      { t: "img", src: "img/trav-posto.jpg", alt: "Posto de controle da Travessia com a pergunta: A produção de qual fruta coloca Cachoeiras de Macacu entre os maiores produtores do Brasil? Opções: goiaba, laranja e uva", leg: "No fim de cada fase da Travessia, um posto de controle faz perguntas sobre o Atlas." },
      { t: "h", x: "Em que modo está o jogo?" },
      { t: "txt", x: "<p>Um jogo passa por momentos diferentes: correndo, respondendo a uma pergunta, terminado. Guardamos isso numa variável, <code>modo</code>. O laço só atualiza a corrida quando <code>modo</code> é <b>\"correndo\"</b>. Essa ideia se chama <b>máquina de estados</b>: o jogo está sempre em um estado e muda de um para outro por regras claras.</p>" },
      { t: "tab", cab: ["Estado", "Muda para", "Quando"], linhas: [
        ["<b>correndo</b>", "pergunta", "a distância chega ao fim da fase"],
        ["<b>correndo</b>", "fim", "as vidas acabam"],
        ["<b>pergunta</b>", "correndo", "respondeu, e ainda há fases"],
        ["<b>pergunta</b>", "fim", "respondeu a pergunta da última fase"]] },
      { t: "h", x: "As fases são dados" },
      { t: "cod", lang: "js", x: FASES_ATLAS },
      { t: "txt", x: "<p>Cada fase é um objeto com nome, cores, velocidade e uma pergunta. Para criar uma fase nova, não é preciso mexer no funcionamento do jogo: basta acrescentar um objeto na lista. As perguntas vêm da Travessia do Atlas.</p>" },
      { t: "nota", tipo: "dica", titulo: "HTML por cima do canvas", x: "<p>A pergunta não é pintada no canvas: é uma caixa de HTML (<code>#posto</code>) posicionada por cima dele com CSS. Assim, os botões funcionam com clique e toque sem nenhum cálculo de posição.</p>" },
      { t: "h", x: "Aquecimento" },
      { t: "txt", x: { aluno: "<p>O posto de controle mostra uma pergunta com um botão para cada opção. Treine criar botões a partir de uma lista.</p>", prof: "<p>O aquecimento isola a ideia nova num exercício de poucas linhas. Quem já domina pode pular direto para o jogo.</p>" } },
      { t: "pratica", id: "u4-a7", titulo: "Botões a partir de uma lista", xp: 20,
        inst: "<p>Complete <code>criarOpcoes</code>: um botão para cada opção, que chama <code>escolher(i)</code>.</p>",
        arqs: { "aquece.js": `const OPCOES = ["Rio Macacu", "Rio Paraíba do Sul", "Rio São Francisco"];

function escolher(i) {
  document.querySelector("#saida").textContent = "Você escolheu: " + OPCOES[i];
}

// Para cada opção (com o número i), crie um <button> em #op com o texto da opção.
// Ao tocar no botão, chame escolher(i).
function criarOpcoes(lista) {

}

criarOpcoes(OPCOES);
`, "index.html": `<div id="op"></div>
<p id="saida"></p>`, "estilo.css": "body { font-family: Montserrat, Arial, sans-serif; margin: 12px; }\n#saida { font-weight: 800; font-family: monospace; white-space: pre-wrap; }" },
        edit: ["aquece.js"],
        desafio: { x: "<p>1. Um botão para cada opção, na ordem.<br>2. Cada botão escolhe a sua opção.</p>",
          testes: [
            ["Três botões, na ordem", d => { const b = d.querySelectorAll('#op button'); return b.length === 3 && b[0].textContent === 'Rio Macacu' && b[2].textContent === 'Rio São Francisco'; }],
            ["Cada botão escolhe a sua opção", d => { d.querySelectorAll('#op button')[1].click(); return d.querySelector('#saida').textContent === 'Você escolheu: Rio Paraíba do Sul'; }]
          ], dica: "lista.forEach((texto, i) => { const b = document.createElement(\"button\"); b.textContent = texto; b.addEventListener(\"click\", () => escolher(i)); op.appendChild(b); });" },
        solucao: { "aquece.js": `const OPCOES = ["Rio Macacu", "Rio Paraíba do Sul", "Rio São Francisco"];

function escolher(i) {
  document.querySelector("#saida").textContent = "Você escolheu: " + OPCOES[i];
}

// Para cada opção (com o número i), crie um <button> em #op com o texto da opção.
// Ao tocar no botão, chame escolher(i).
function criarOpcoes(lista) {
  const op = document.querySelector("#op");
  lista.forEach((texto, i) => {
    const b = document.createElement("button");
    b.textContent = texto;
    b.addEventListener("click", () => escolher(i));
    op.appendChild(b);
  });
}

criarOpcoes(OPCOES);
` } },
      { t: "h", x: "Agora no jogo, em etapas" },
      { t: "passos", itens: [{ h: "Mostrar o posto", x: "<p>Em <code>concluirFase</code>: <code>modo = \"pergunta\"</code>, o nome e o texto da pergunta, e o <code>#posto</code> visível. Verifique antes dos botões.</p>" }, { h: "Os botões", x: "<p>Limpe <code>#p-opcoes</code> e crie os botões como no aquecimento.</p>" }, { h: "Responder", x: "<p>Em <code>responder(i)</code>: pontos se acertou, esconder o posto, próxima fase ou fim.</p>" }] },
      { t: "pratica", id: "u4-p7", titulo: "O posto de controle", xp: 60,
        inst: "<p>O jogo completo está quase pronto: já tem as três fases, o laço com os modos e a função <code>iniciarFase</code>. Falta o posto. Escreva <code>concluirFase</code> e <code>responder</code> no fim do <code>jogo.js</code>.</p>",
        arqs: { "jogo.js": JS_JOGO_FASES(FASES_ATLAS, `// 1. Mude o modo para "pergunta", escreva o nome da fase em #p-fase,
//    a pergunta em #p-texto, crie um botão para cada opção em #p-opcoes e mostre o #posto
function concluirFase() {

}

// 2. Se i for a opção certa, some 300 pontos. Esconda o posto e avance a fase.
//    Se era a última fase, modo = "fim". Senão, chame iniciarFase().
function responder(i) {

}`), "index.html": HTML_POSTO, "estilo.css": CSS_POSTO },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. <code>concluirFase()</code>: <code>modo = \"pergunta\"</code>; mostre o nome da fase em <code>#p-fase</code> e o texto da pergunta em <code>#p-texto</code>; crie um botão para cada opção, na ordem, em <code>#p-opcoes</code>, que chama <code>responder(i)</code>; mostre o <code>#posto</code>.<br>2. <code>responder(i)</code>: resposta certa vale <b>300 pontos</b>. Esconda o posto e some 1 na fase. Se acabaram as fases, <code>modo = \"fim\"</code>; senão, <code>iniciarFase()</code>.</p>",
          testes: [
            ["No fim da fase, o posto aparece", d => { modo = "correndo"; fase = 0; vidas = 3; obs = []; dist = LEN; atualizar(0.01); return modo === "pergunta" && !d.querySelector("#posto").hidden; }],
            ["O posto mostra a pergunta e as opções", d => { const q = FASES[fase].pergunta; return d.querySelector("#p-texto").textContent === q.texto && d.querySelectorAll("#p-opcoes button").length === q.opcoes.length && d.querySelector("#p-fase").textContent.includes(FASES[fase].nome); }],
            ["Resposta certa vale 300 e passa de fase", d => { const q = FASES[fase].pergunta, f = fase, pts = pontos; [...d.querySelectorAll("#p-opcoes button")].find(b => b.textContent === q.opcoes[q.certa]).click(); return pontos === pts + 300 && fase === f + 1 && modo === "correndo" && d.querySelector("#posto").hidden && dist === 0; }],
            ["Resposta errada não dá pontos, mas segue", d => { obs = []; dist = LEN; atualizar(0.01); const q = FASES[fase].pergunta, f = fase, pts = pontos; [...d.querySelectorAll("#p-opcoes button")].find(b => b.textContent !== q.opcoes[q.certa]).click(); return pontos === pts && fase === f + 1; }],
            ["Depois da última fase, a travessia termina", d => { fase = FASES.length - 1; modo = "correndo"; obs = []; dist = LEN; atualizar(0.01); d.querySelector("#p-opcoes button").click(); return modo === "fim" && d.querySelector("#posto").hidden; }]
          ], dica: "Para os botões, use q.opcoes.forEach(function (opcao, i) { ... }); e dentro dele b.onclick = function () { responder(i); };" },
        solucao: { "jogo.js": JS_JOGO_FASES(FASES_ATLAS, JS_POSTO_SOL) } },
      { t: "quiz", q: "Qual é a vantagem de guardar as fases numa lista de objetos?", ops: ["O jogo fica mais bonito", "Dá para criar fases novas sem mexer no funcionamento do jogo", "O computador desenha mais rápido"], certa: 1, exp: "Separar os dados (as fases) da lógica (o jogo) permite criar e mudar fases só escrevendo novos objetos." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u4-l8", titulo: "Projeto: a sua Travessia", minutos: 90,
    resumo: { aluno: "Crie a sua corrida, com fases, cores e perguntas escritas por você.", prof: "Projeto autoral: roteiro de fases, elaboração de perguntas, ajuste de dificuldade e publicação." },
    objetivos: { aluno: ["Criar as suas fases, com nome, cores e velocidade", "Escrever uma pergunta para cada fase", "Personalizar a personagem e publicar o jogo"],
                 prof: ["Planejar uma progressão de dificuldade", "Elaborar itens de múltipla escolha com distratores plausíveis", "Publicar no GitHub Pages"] },
    blocos: [
      { t: "h", x: "Um percurso todo seu" },
      { t: "txt", x: "<p>Que caminho a sua corrida vai fazer? Pode ser o trajeto de casa até a escola, a história de um rio da nascente à foz, as camadas da Terra, as etapas de uma receita ou os períodos da história. Cada etapa vira uma fase, com uma pergunta no posto de controle.</p>" },
      { t: "tab", cab: ["O seu jogo precisa ter", "Onde mexer"], linhas: [
        ["Um nome novo", "<code>TITULO</code>"],
        ["Pelo menos 3 fases criadas por você (troque ou acrescente)", "lista <code>FASES</code>"],
        ["Cada fase com nome, cor do céu, cor do chão, velocidade e pergunta com 3 opções", "lista <code>FASES</code>"],
        ["Velocidade que aumenta de uma fase para a outra", "o campo <code>vel</code> de cada fase"],
        ["Uma cor nova para a personagem (ou uma imagem)", "<code>COR_PERSONAGEM</code> ou <code>IMAGEM</code>"]] },
      { t: "nota", tipo: "dica", titulo: "Uma boa pergunta", x: "<p>As opções erradas precisam parecer possíveis para quem não sabe, mas estar claramente erradas para quem estudou. Evite opções absurdas, que entregam a resposta. E não coloque a resposta certa sempre na mesma posição!</p>" },
      { t: "nota", tipo: "curio", titulo: "Use uma personagem do Atlas", x: "<p>Escreva <code>const IMAGEM = \"img/lontrilha.png\";</code> ou <code>\"img/hidrosfera.png\"</code> e veja a Lontrilha ou a Hidrosfera correndo no seu jogo.</p>" },
      { t: "pratica", id: "u4-p8", titulo: "Projeto: minha Travessia", xp: 80,
        inst: "<p>O jogo completo está aqui, com as três fases de exemplo. Transforme-o no seu jogo.</p>",
        arqs: { "jogo.js": JOGO_PROJETO, "index.html": HTML_POSTO, "estilo.css": CSS_POSTO },
        edit: ["jogo.js", "estilo.css"],
        desafio: { x: "<p>Cumpra todos os itens da tabela acima e clique em <b>Verificar</b>.</p>",
          testes: [
            ["O jogo tem um nome novo", d => TITULO.trim().length > 2 && !/^travessia$/i.test(TITULO.trim()) && d.querySelector("h1").textContent === TITULO],
            ["Pelo menos 3 fases criadas por você", () => FASES.filter(f => !["São José da Boa Morte", "Papucaia", "A Serra"].includes(f.nome)).length >= 3],
            ["Todas as fases têm nome, cores e velocidade", () => FASES.every(f => f.nome && /^#[0-9a-f]{3,6}$/i.test(f.ceu) && /^#[0-9a-f]{3,6}$/i.test(f.chao) && f.vel > 0)],
            ["Cada pergunta tem 3 opções e uma resposta certa válida", () => FASES.every(f => f.pergunta && f.pergunta.texto && f.pergunta.texto.length > 10 && f.pergunta.opcoes.length === 3 && [0, 1, 2].includes(f.pergunta.certa))],
            ["A velocidade aumenta a cada fase", () => FASES.every((f, k) => k === 0 || f.vel > FASES[k - 1].vel)],
            ["As fases têm céus de cores diferentes", () => new Set(FASES.map(f => f.ceu.toLowerCase())).size === FASES.length],
            ["Uma personagem nova", () => (COR_PERSONAGEM.toLowerCase() !== "#7a4a2a") || !!IMAGEM],
            ["O jogo funciona: posto e resposta certa", d => { modo = "correndo"; fase = 0; vidas = 3; obs = []; dist = LEN; atualizar(0.01); const q = FASES[0].pergunta, pts = pontos; [...d.querySelectorAll("#p-opcoes button")].find(b => b.textContent === q.opcoes[q.certa]).click(); return pontos === pts + 300 && fase === 1; }]
          ], dica: "Para criar uma fase, copie uma inteira, da chave { até a chave } e a vírgula, e troque os valores. Confira se cada fase termina com vírgula, menos a última." },
        solucao: { "jogo.js": JOGO_PROJETO
            .replace('const TITULO = "Travessia";', 'const TITULO = "Do rio à serra";')
            .replace('const IMAGEM = null;', 'const IMAGEM = "img/hidrosfera.png";')
            .replace(FASES_ATLAS, `const FASES = [
  { nome: "A foz", ceu: "#9fd3e6", chao: "#5d7f8f", vel: 230,
    pergunta: { texto: "Onde o rio Macacu deságua?", opcoes: ["Na Baía de Guanabara", "Na Lagoa de Araruama", "No rio Paraíba do Sul"], certa: 0 } },
  { nome: "As lavouras", ceu: "#a9d8f2", chao: "#9c6a3c", vel: 270,
    pergunta: { texto: "Qual fruta coloca o município entre os maiores produtores do Brasil?", opcoes: ["Uva", "Goiaba", "Laranja"], certa: 1 } },
  { nome: "As nascentes", ceu: "#d4e0ec", chao: "#5f6b55", vel: 310,
    pergunta: { texto: "O que garante a ótima qualidade das águas do rio Macacu no alto curso?", opcoes: ["As represas das indústrias", "As obras de retificação", "As inúmeras nascentes"], certa: 2 } }
];`) } },
      { t: "h", x: "Publique o seu jogo" },
      { t: "txt", x: "<p>Siga o passo a passo da <a href=\"#u1-l10\">Unidade 1, lição 10</a>, com três arquivos: <code>index.html</code>, <code>estilo.css</code> e <code>jogo.js</code>. No <code>index.html</code> publicado, acrescente no fim do <code>&lt;head&gt;</code> a linha <code>&lt;link rel=\"stylesheet\" href=\"estilo.css\"&gt;</code> e, antes do <code>&lt;/body&gt;</code>, a linha <code>&lt;script src=\"jogo.js\"&gt;&lt;/script&gt;</code>. Se usar uma imagem de personagem, envie também a pasta <b>img</b> com ela.</p>" },
      { t: "meucod", pid: "u4-p8", arqs: { "index.html": HTML_POSTO, "estilo.css": CSS_POSTO, "jogo.js": JOGO_PROJETO } },
      { t: "conf", id: "u4-publicou", x: "Publiquei o meu jogo de corrida", xp: 40 },
      { t: "nota", tipo: "curio", titulo: "O que o jogo do Atlas tem a mais", x: "<p>A Travessia tem oito fases com cenários desenhados à mão em código, obstáculos de vários tipos (no chão, no ar e buracos), abaixar, pulo duplo, uma fase de voo, cartas do Atlas para coletar, níveis de dificuldade, sons feitos pelo próprio navegador e o ranking on-line. Tudo isso usa as ideias desta unidade, só que em maior quantidade.</p>" }
    ] }
  ]
});
}
