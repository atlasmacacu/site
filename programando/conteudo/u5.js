/* Unidade 5 · Jogo 4: Expedição Geográfica — mundo maior que a tela, câmera, blocos, itens, conversas, missões e salvamento */
window.CURSO = window.CURSO || { unidades: [] };
{
/* ---------- o mundo: mapa em blocos e itens (arquivo só de leitura nas práticas) ---------- */
const LINHAS_MAPA = ["^^^^^^^^^^^^^^^^^^^^^^^^^^^^^~~^^^^^^^^^", "^^^^^^^^^^^^^^^^^^^^^^^....^~~^^^^^^^^^^", "^^^^^^^^^^...^^^^^^^^.......~~^^^^^^^^^^", "^^^^^^^....................~~.^^^^^.....", "..^^^^....................~~............", ".........................~~...^.........", "........^^...............~~...^^........", ".....#...^..............~~..............", "...#####................~~..............", "...#####...............==.........#.....", "..#######..............~~.......#####...", "...#####..............~~........#####...", "...#####.............~~........#######..", ".....#..=~~~........~~..........#####...", ".....~~~....~~~.....~~#.........#####...", "..~~~..............~~###..........#.....", "...................~~####.....#.........", "..................~~.###....#####.......", "..........#.......~~..#....#######......", "........#####....==........#######......", "........#####...~~........#########.....", ".......#######..~~.........#######......", "........#####..~~..........#######......", "........#####.~~............#####.......", "..........#...~~..............#........."];
const ITENS_LISTA = [{"id": 1, "tipo": "gota", "x": 780, "y": 540}, {"id": 2, "tipo": "gota", "x": 260, "y": 540}, {"id": 3, "tipo": "gota", "x": 420, "y": 580}, {"id": 4, "tipo": "gota", "x": 700, "y": 900}, {"id": 5, "tipo": "gota", "x": 1020, "y": 420}, {"id": 6, "tipo": "gota", "x": 980, "y": 260}, {"id": 7, "tipo": "gota", "x": 700, "y": 740}, {"id": 8, "tipo": "gota", "x": 1180, "y": 140}, {"id": 9, "tipo": "pedrinha", "x": 420, "y": 100}, {"id": 10, "tipo": "pedrinha", "x": 300, "y": 260}, {"id": 11, "tipo": "pedrinha", "x": 660, "y": 140}, {"id": 12, "tipo": "pedrinha", "x": 1460, "y": 140}, {"id": 13, "tipo": "pedrinha", "x": 820, "y": 140}, {"id": 14, "tipo": "pedrinha", "x": 940, "y": 60}, {"id": 15, "tipo": "folha", "x": 1260, "y": 940}, {"id": 16, "tipo": "folha", "x": 300, "y": 860}, {"id": 17, "tipo": "folha", "x": 300, "y": 420}, {"id": 18, "tipo": "folha", "x": 1340, "y": 460}, {"id": 19, "tipo": "folha", "x": 500, "y": 860}, {"id": 20, "tipo": "folha", "x": 1300, "y": 740}];

const mundoJS = linhas => `/* O mundo da expedição: cada letra é um bloco de 40 x 40 pixels.
   .  campo     #  mata     ~  água     ^  serra     =  ponte */
const TAM = 40;
const MAPA = [
${linhas.map(l => '  "' + l + '"').join(",\n")}
];
const MUNDO_W = MAPA[0].length * TAM;
const MUNDO_H = MAPA.length * TAM;
const CORES = { ".": "#cfe3a6", "#": "#6fa055", "~": "#6fb6dd", "^": "#9c8b76", "=": "#b98a55" };

function desenharMundo() {
  for (let l = 0; l < MAPA.length; l++) {
    for (let c = 0; c < MAPA[l].length; c++) {
      ctx.fillStyle = CORES[MAPA[l][c]] || "#000000";
      ctx.fillRect(c * TAM, l * TAM, TAM + 1, TAM + 1);
    }
  }
}`;

const MUNDO_JS = mundoJS(LINHAS_MAPA);
const MUNDO_JS_SOL = mundoJS(LINHAS_MAPA.map((r, i) => i >= LINHAS_MAPA.length - 3 ? r.replace(/\./g, "#") : r));

const ITENS_JS = `
// Os itens espalhados pelo mundo
const ITENS_INICIAIS = [
${ITENS_LISTA.map(i => `  { id: ${i.id}, tipo: "${i.tipo}", x: ${i.x}, y: ${i.y} }`).join(",\n")}
];`;

const PERSONAGENS_JS = `
// Os personagens do Atlas que vivem neste mundo
const PERSONAGENS = [
  { nome: "Hidrosfera", img: "img/hidrosfera.png", x: 1100, y: 340,
    falas: ["Oi! Eu sou a Hidrosfera: as águas da Terra, da chuva aos rios e mares.",
            "O rio Macacu nasce na serra e desce até a Baía de Guanabara.",
            "No alto curso, as muitas nascentes deixam a água do rio limpinha."] },
  { nome: "Litosfera", img: "img/litosfera.png", x: 500, y: 180,
    falas: ["Eu sou a Litosfera: as rochas onde você pisa.",
            "O ponto mais alto do município é o Pico da Caledônia, com 2.219 metros.",
            "O topo dele é de granito, uma rocha formada há uns 480 milhões de anos."] },
  { nome: "Atmosfera", img: "img/atmosfera.png", x: 1380, y: 220,
    falas: ["Eu sou a Atmosfera: o ar que envolve a Terra.",
            "Quando o ar úmido sobe a serra, ele esfria e vira nuvem. Por isso chove tanto nas montanhas!"] }
];`;

const FALAS_ORIGINAIS = new Function(PERSONAGENS_JS + "\nreturn PERSONAGENS.flatMap(n => n.falas);")();

/* ---------- peças de código ---------- */
const CSS_JOGO = `body { font-family: Montserrat, Arial, sans-serif; background: #f4f1ea; color: #1d1d1b; margin: 12px; }
h1 { color: #8a6fb5; text-transform: uppercase; margin: 0 0 8px; }
canvas { width: 100%; max-width: 640px; display: block; border: 2px solid #1d1d1b; }
.mut { color: #6b6b66; font-size: 13px; }
.palco { position: relative; max-width: 640px; }
#dialogo { position: absolute; left: 4%; right: 4%; bottom: 4%; background: #fff; border: 3px solid #1d1d1b; box-shadow: 5px 5px 0 #8a6fb5; padding: 8px 14px; cursor: pointer; }
#d-nome { margin: 0; font-weight: 800; text-transform: uppercase; color: #8a6fb5; font-size: 13px; }
#d-texto { margin: 4px 0; font-size: 16px; }
#dialogo small { color: #6b6b66; }`;

const HTML_TELA = `<canvas id="tela" width="640" height="400"></canvas>
<p class="mut">Clique no jogo e ande com as setas (ou W, A, S, D).</p>`;
const HTML_DIALOGO = `<h1>Expedição</h1>
<div class="palco">
  <canvas id="tela" width="640" height="400"></canvas>
  <div id="dialogo" hidden>
    <p id="d-nome"></p>
    <p id="d-texto"></p>
    <small>Aperte E ou Espaço (ou clique aqui) para continuar</small>
  </div>
</div>
<p class="mut">Clique no jogo e ande com as setas (ou W, A, S, D). Perto de um personagem, aperte E para conversar.</p>`;

const JS_BASE = `const tela = document.querySelector("#tela");
const ctx = tela.getContext("2d");
const W = tela.width, H = tela.height;`;

const JS_LACO = `let ultimo = performance.now();
function laco(agora) {
  const dt = Math.max(0, Math.min(0.05, (agora - ultimo) / 1000));
  ultimo = agora;
  atualizar(dt);
  desenhar();
  requestAnimationFrame(laco);
}
requestAnimationFrame(laco);`;

const JS_TECLAS_SOL = `// Quais teclas estão apertadas agora
const teclas = {};
document.addEventListener("keydown", function (e) {
  teclas[e.key] = true;
  if (e.key.startsWith("Arrow")) e.preventDefault();
});
document.addEventListener("keyup", function (e) {
  teclas[e.key] = false;
});`;

const JS_DIRECAO = `  let dx = 0, dy = 0;
  if (teclas["ArrowLeft"] || teclas["a"]) dx -= 1;
  if (teclas["ArrowRight"] || teclas["d"]) dx += 1;
  if (teclas["ArrowUp"] || teclas["w"]) dy -= 1;
  if (teclas["ArrowDown"] || teclas["s"]) dy += 1;
  if (dx !== 0 && dy !== 0) { dx *= 0.7071; dy *= 0.7071; } // na diagonal, a mesma velocidade`;

const JS_MOVER_TELA_SOL = `function atualizar(dt) {
${JS_DIRECAO}
  p.x += dx * VEL * dt;
  p.y += dy * VEL * dt;
  p.x = Math.max(p.r, Math.min(W - p.r, p.x)); // não sair da tela
  p.y = Math.max(p.r, Math.min(H - p.r, p.y));
}`;

const JS_PERSONAGEM = `// A exploradora: a Lontrilha
const p = { x: 500, y: 420, r: 12 };
const VEL = 180; // pixels por segundo
const foto = new Image();
foto.src = "img/lontrilha.png";
function desenharPersonagem() {
  ctx.fillStyle = "rgba(0,0,0,.25)";
  ctx.beginPath(); ctx.ellipse(p.x, p.y + 10, 14, 6, 0, 0, Math.PI * 2); ctx.fill(); // a sombra
  if (foto.complete && foto.naturalWidth) ctx.drawImage(foto, p.x - 13, p.y - 36, 26, 46);
  else { ctx.fillStyle = "#7a4a2a"; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); }
}`;

const JS_CAMERA_SOL = `function atualizarCamera() {
  cam.x = Math.max(0, Math.min(MUNDO_W - W, p.x - W / 2));
  cam.y = Math.max(0, Math.min(MUNDO_H - H, p.y - H / 2));
}`;

const JS_MOVER_MUNDO = `function atualizar(dt) {
${JS_DIRECAO}
  p.x = Math.max(p.r, Math.min(MUNDO_W - p.r, p.x + dx * VEL * dt));
  p.y = Math.max(p.r, Math.min(MUNDO_H - p.r, p.y + dy * VEL * dt));
  atualizarCamera();
}`;

const JS_DESENHAR_CAMERA = (extrasMundo, extrasTela) => `function desenhar() {
  ctx.save();
  ctx.translate(-Math.round(cam.x), -Math.round(cam.y)); // tudo o que vem depois é desenhado no lugar do mundo
  desenharMundo();${extrasMundo || ""}
  desenharPersonagem();
  ctx.restore();${extrasTela || ""}
}`;

const JS_BLOCOS_SOL = `// Que tipo de bloco existe no ponto (x, y) do mundo?
function tipoEm(x, y) {
  const c = Math.floor(x / TAM);
  const l = Math.floor(y / TAM);
  if (l < 0 || l >= MAPA.length || c < 0 || c >= MAPA[0].length) return "^"; // fora do mundo: parede
  return MAPA[l][c];
}

// Dá para pisar ali? Água e serra, não.
function livre(x, y) {
  const t = tipoEm(x, y);
  return t !== "~" && t !== "^";
}`;

const JS_MOVER_BLOCOS = `function atualizar(dt) {
${JS_DIRECAO}
  const nx = p.x + dx * VEL * dt;
  const ny = p.y + dy * VEL * dt;
  if (livre(nx, p.y)) p.x = nx; // primeiro tenta andar na horizontal
  if (livre(p.x, ny)) p.y = ny; // depois na vertical
  atualizarCamera();
}`;

const JS_ITENS_BASE = `// A mochila e os itens
const mochila = { gota: 0, pedrinha: 0, folha: 0 };
let itens = ITENS_INICIAIS.map(it => ({ ...it })); // uma cópia da lista
const ICONE = { gota: "#3b82c4", pedrinha: "#7d7468", folha: "#3f8a3a" };
function desenharItens() {
  for (const it of itens) {
    ctx.fillStyle = ICONE[it.tipo];
    ctx.beginPath(); ctx.arc(it.x, it.y, 8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2; ctx.stroke();
  }
}`;

const JS_COLETAR_SOL = `function coletar() {
  for (const it of itens) {
    const distancia = Math.hypot(it.x - p.x, it.y - p.y);
    if (distancia < p.r + 10) {
      mochila[it.tipo]++;
      it.pego = true;
    }
  }
  itens = itens.filter(it => !it.pego);
}

function desenharMochila() {
  ctx.fillStyle = "rgba(255,255,255,.85)";
  ctx.fillRect(8, 8, 300, 32);
  ctx.fillStyle = "#1d1d1b";
  ctx.font = "bold 15px Montserrat, Arial";
  ctx.fillText("Gotas: " + mochila.gota + "   Pedrinhas: " + mochila.pedrinha + "   Folhas: " + mochila.folha, 16, 29);
}`;

const JS_NPC_BASE = `// Desenho dos personagens
for (const n of PERSONAGENS) { n.foto = new Image(); n.foto.src = n.img; }
function desenharPersonagens() {
  for (const n of PERSONAGENS) {
    if (n.foto.complete && n.foto.naturalWidth) {
      const h = 56, w = n.foto.naturalWidth / n.foto.naturalHeight * h;
      ctx.drawImage(n.foto, n.x - w / 2, n.y - h + 10, w, h);
    } else { ctx.fillStyle = "#8a6fb5"; ctx.beginPath(); ctx.arc(n.x, n.y, 16, 0, Math.PI * 2); ctx.fill(); }
  }
}
function desenharAviso() {
  const n = perto();
  if (!n || modo !== "explorando") return;
  ctx.fillStyle = "#1d1d1b"; ctx.fillRect(W / 2 - 150, H - 44, 300, 30);
  ctx.fillStyle = "#ffffff"; ctx.font = "bold 14px Montserrat, Arial"; ctx.textAlign = "center";
  ctx.fillText("Aperte E para conversar com " + n.nome, W / 2, H - 24);
  ctx.textAlign = "left";
}
const $ = s => document.querySelector(s);
let modo = "explorando";   // "explorando" ou "conversa"
let conversa = null;       // { quem, falas, i }`;

const JS_CONVERSA_SOL = `// O personagem mais perto, a menos de 60 pixels (ou null)
function perto() {
  let melhor = null, menor = 60;
  for (const n of PERSONAGENS) {
    const d = Math.hypot(n.x - p.x, n.y - p.y);
    if (d < menor) { menor = d; melhor = n; }
  }
  return melhor;
}

function mostrarFala() {
  $("#d-nome").textContent = conversa.quem.nome;
  $("#d-texto").textContent = conversa.falas[conversa.i];
  $("#dialogo").hidden = false;
}

// A tecla E: começa a conversa, passa para a próxima fala ou termina
function acao() {
  if (modo === "conversa") {
    conversa.i++;
    if (conversa.i >= conversa.falas.length) {
      $("#dialogo").hidden = true;
      modo = "explorando";
      conversa = null;
    } else {
      mostrarFala();
    }
    return;
  }
  const n = perto();
  if (!n) return;
  modo = "conversa";
  conversa = { quem: n, falas: falasDe(n), i: 0 };
  mostrarFala();
}`;

const JS_FALAS_SIMPLES = `function falasDe(n) { return n.falas; }`;

const JS_LIGAR_ACAO = `document.addEventListener("keydown", function (e) {
  if ((e.key === "e" || e.key === "E" || e.key === " ") && !e.repeat) { e.preventDefault(); acao(); }
});
$("#dialogo").addEventListener("click", acao);`;

const JS_LACO_MODO = `let ultimo = performance.now();
function laco(agora) {
  const dt = Math.max(0, Math.min(0.05, (agora - ultimo) / 1000));
  ultimo = agora;
  if (modo === "explorando") atualizar(dt);
  desenhar();
  requestAnimationFrame(laco);
}
requestAnimationFrame(laco);`;

const JS_MISSOES_DADOS = `
// As missões: quem pede, o quê e quanto
PERSONAGENS[0].missao = { pede: "gota", quantidade: 5, feita: false,
  pedido: "Os rios precisam de água limpa! Você me traz 5 gotas?",
  agradecimento: "Obrigada! Com essas gotas, as nascentes continuam vivas. Missão cumprida!" };
PERSONAGENS[1].missao = { pede: "pedrinha", quantidade: 4, feita: false,
  pedido: "Quero mostrar as rochas da serra na minha coleção. Traga 4 pedrinhas!",
  agradecimento: "Que pedrinhas lindas! Cada uma conta um pedaço da história da Terra. Missão cumprida!" };
function desenharMissoes() {
  const lista = PERSONAGENS.filter(n => n.missao);
  ctx.fillStyle = "rgba(255,255,255,.85)";
  ctx.fillRect(W - 230, 8, 222, 14 + lista.length * 20);
  ctx.font = "bold 13px Montserrat, Arial";
  lista.forEach(function (n, k) {
    ctx.fillStyle = n.missao.feita ? "#3f8a3a" : "#1d1d1b";
    ctx.fillText((n.missao.feita ? "✓ " : "○ ") + n.nome + ": " + n.missao.quantidade + " " + n.missao.pede + "s", W - 222, 26 + k * 20);
  });
}`;

const JS_FALAS_SOL = `// As falas mudam conforme a missão
function falasDe(n) {
  const m = n.missao;
  if (!m || m.feita) return n.falas;                 // sem missão ou já cumprida: conversa normal
  if (mochila[m.pede] >= m.quantidade) {             // tem o suficiente: entrega
    mochila[m.pede] -= m.quantidade;
    m.feita = true;
    return [m.agradecimento];
  }
  return [m.pedido, "Você tem " + mochila[m.pede] + " na mochila."]; // ainda falta
}`;

const JS_SALVAR_SOL = `// Guardar e continuar a expedição
const CHAVE = "expedicao_salva";
function salvar() {
  const dados = {
    x: p.x, y: p.y,
    mochila: mochila,
    coletados: coletados,
    feitas: PERSONAGENS.filter(n => n.missao && n.missao.feita).map(n => n.nome)
  };
  localStorage.setItem(CHAVE, JSON.stringify(dados));
}

function carregar() {
  const texto = localStorage.getItem(CHAVE);
  if (!texto) return false;
  const dados = JSON.parse(texto);
  p.x = dados.x; p.y = dados.y;
  Object.assign(mochila, dados.mochila);
  coletados = dados.coletados;
  itens = itens.filter(it => !coletados.includes(it.id));
  for (const n of PERSONAGENS) if (n.missao) n.missao.feita = dados.feitas.includes(n.nome);
  return true;
}`;

/* coletar que também anota os ids (lição 7 em diante) */
const JS_COLETAR_IDS = JS_COLETAR_SOL.replace("      it.pego = true;", "      it.pego = true;\n      coletados.push(it.id);");

const DESENHAR_COMPLETO = JS_DESENHAR_CAMERA("\n  desenharItens();\n  desenharPersonagens();", "\n  desenharMochila();\n  desenharMissoes();\n  desenharAviso();");
const ATUALIZAR_COMPLETO = JS_MOVER_BLOCOS.replace("  atualizarCamera();", "  atualizarCamera();\n  coletar();");

const montar = partes => partes.join("\n\n") + "\n";

/* jogo das lições 5, 6 e 7 */
const JOGO_L5_TOPO = [JS_BASE, ITENS_JS, PERSONAGENS_JS, JS_TECLAS_SOL, JS_PERSONAGEM, "const cam = { x: 0, y: 0 };\n" + JS_CAMERA_SOL, JS_BLOCOS_SOL, JS_ITENS_BASE, JS_COLETAR_SOL, JS_NPC_BASE];
const JOGO_L5_FIM = [JS_LIGAR_ACAO, ATUALIZAR_COMPLETO, JS_DESENHAR_CAMERA("\n  desenharItens();\n  desenharPersonagens();", "\n  desenharMochila();\n  desenharAviso();"), JS_LACO_MODO];

const JOGO_L6_TOPO = JOGO_L5_TOPO.concat([JS_MISSOES_DADOS, JS_CONVERSA_SOL]);
const JOGO_L6_FIM = [JS_LIGAR_ACAO, ATUALIZAR_COMPLETO, DESENHAR_COMPLETO, JS_LACO_MODO];

const JOGO_L7_TOPO = [JS_BASE, ITENS_JS, PERSONAGENS_JS, JS_TECLAS_SOL, JS_PERSONAGEM, "const cam = { x: 0, y: 0 };\n" + JS_CAMERA_SOL, JS_BLOCOS_SOL,
  JS_ITENS_BASE + "\nlet coletados = []; // os ids dos itens já pegos", JS_COLETAR_IDS, JS_NPC_BASE, JS_MISSOES_DADOS, JS_CONVERSA_SOL, JS_FALAS_SOL];
const JOGO_L7_FIM = [JS_LIGAR_ACAO, ATUALIZAR_COMPLETO, DESENHAR_COMPLETO, JS_LACO_MODO,
  "carregar();                 // ao abrir, continua de onde parou\nsetInterval(salvar, 5000);  // salva a cada 5 segundos"];

/* projeto: título no topo e tudo junto */
const JOGO_PROJETO = montar([`// ===== PERSONALIZE A SUA EXPEDIÇÃO =====
// O mapa fica no arquivo mundo.js. Os itens, os personagens e as missões ficam aqui embaixo.
const TITULO = "Expedição";`, JS_BASE, 'document.querySelector("h1").textContent = TITULO;'].concat(JOGO_L7_TOPO.slice(1)).concat([JS_SALVAR_SOL]).concat(JOGO_L7_FIM));

CURSO.unidades.push({
  id: "u5", num: 5, cor: "lilas", tipo: "Jogo 4 · exploração", titulo: "Expedição Geográfica",
  medalha: { nome: "Expedicionário(a)", sigla: "U5" },
  resumo: { aluno: "Crie um mundo para explorar, com câmera, itens, personagens do Atlas e missões.", prof: "Mundo maior que a tela, câmera, mapa em blocos, inventário, diálogos, missões e salvamento." },
  apresentacao: {
    aluno: "<p>A Expedição Macacu é o jogo mais aventureiro do Atlas: em 3D, você anda livremente pelo relevo de Cachoeiras de Macacu com a Lontrilha, encontra os heróis geológicos, coleta cartas, responde às gotas e cumpre desafios. Nesta unidade, você constrói um jogo de exploração em duas etapas. Primeiro, visto de cima: andar em todas as direções, um mundo maior que a tela, rios e serras no caminho, mochila, conversas, missões e um jeito de salvar. Depois, em 3D: uma cena com luz, o relevo real do município, a Lontrilha andando pelas serras e as gotas com perguntas.</p>",
    prof: "<p>A unidade acompanha a Expedição Macacu (atlasmacacu.com.br/expedicao), o jogo 3D do Atlas. As lições 1 a 8 constroem um jogo de exploração visto de cima e terminam num projeto autoral; as lições 9 a 12 passam para o 3D com a biblioteca Three.js, usando o relevo real do município (modelo digital de elevação do jogo) e as gotas do capítulo 1. Reúne o que foi visto antes (canvas, laço do jogo, listas, colisões, estados, localStorage) e acrescenta: entrada contínua de teclado com um objeto de estado, normalização do movimento diagonal, sistemas de coordenadas do mundo e da tela (câmera com translate e limites), mapas em blocos (matrizes de caracteres), distância euclidiana (Math.hypot), inventário como objeto, diálogos sequenciais, missões condicionais e serialização do estado do jogo. Na parte 3D: cena, câmera e luz, malhas e materiais, alturas a partir de uma grade de elevação, exagero vertical, câmera em terceira pessoa com seno e cosseno e perguntas com alternativas embaralhadas. Os personagens são os geossistemas do Atlas. Duração sugerida: 14 a 16 aulas de 50 minutos.</p>"
  },
  licoes: [

  /* ------------------------------------------------------------------ */
  { id: "u5-l1", titulo: "Andar para todo lado", minutos: 40,
    resumo: { aluno: "Faça a personagem andar nas quatro direções com as setas, sem sair da tela.", prof: "Estado do teclado com keydown e keyup, vetor de direção, normalização na diagonal e limites com Math.max e Math.min." },
    objetivos: { aluno: ["Saber quais teclas estão apertadas", "Andar nas quatro direções e na diagonal", "Não deixar a personagem sair da tela"],
                 prof: ["Manter o estado de entrada contínua num objeto (teclas)", "Combinar direções num vetor e normalizá-lo na diagonal", "Restringir valores a um intervalo (clamp)"] },
    blocos: [
      { t: "h", x: "Correr ou explorar?" },
      { t: "txt", x: "<p>Na Travessia, a personagem só pulava: quem andava era o mundo. Num jogo de exploração, quem decide o caminho é o jogador, em qualquer direção. Para isso, o jogo precisa saber, a cada quadro, <b>quais teclas estão apertadas</b>.</p>" },
      { t: "cod", lang: "js", x: JS_TECLAS_SOL },
      { t: "txt", x: "<p>O objeto <code>teclas</code> funciona como um painel de luzes: quando uma tecla desce, a luz dela acende (<code>true</code>); quando sobe, apaga (<code>false</code>). O jogo olha o painel a cada quadro.</p>" },
      { t: "h", x: "Para que lado?" },
      { t: "cod", lang: "js", x: `let dx = 0, dy = 0;
if (teclas["ArrowLeft"]) dx -= 1;   // esquerda
if (teclas["ArrowRight"]) dx += 1;  // direita
if (teclas["ArrowUp"]) dy -= 1;     // para cima (y diminui)
if (teclas["ArrowDown"]) dy += 1;   // para baixo
p.x += dx * VEL * dt;
p.y += dy * VEL * dt;` },
      { t: "nota", tipo: "curio", titulo: "O atalho da diagonal", x: "<p>Apertando direita e baixo juntos, <code>dx</code> e <code>dy</code> valem 1. A personagem andaria 1 para o lado e 1 para baixo, e a diagonal de um quadrado de lado 1 mede cerca de 1,41 (é o teorema de Pitágoras!). Ela correria 41% mais rápido na diagonal. Para corrigir, multiplicamos os dois por 0,7071 quando ela anda na diagonal.</p>" },
      { t: "h", x: "Nem um passo para fora" },
      { t: "txt", x: "<p>Para a personagem não sumir da tela, limitamos a posição: <code>Math.max(a, x)</code> devolve o maior entre os dois e <code>Math.min(b, x)</code>, o menor. Juntos, prendem o x entre a e b.</p>" },
      { t: "pratica", id: "u5-p1", titulo: "Livre pelo campo", xp: 40,
        inst: "<p>A Lontrilha já aparece no meio do campo. Faça ela andar. Depois, clique no resultado e use as setas.</p>",
        arqs: { "jogo.js": montar([JS_BASE, JS_PERSONAGEM.replace("{ x: 500, y: 420, r: 12 }", "{ x: 320, y: 200, r: 12 }"), `// 1. Quais teclas estão apertadas: crie o objeto teclas e os eventos keydown e keyup
const teclas = {};


// 2. Ande nas 4 direções (setas ou W, A, S, D), corrija a diagonal e não saia da tela
function atualizar(dt) {

}

function desenhar() {
  ctx.fillStyle = "#cfe3a6"; ctx.fillRect(0, 0, W, H);
  desenharPersonagem();
}`, JS_LACO]), "index.html": HTML_TELA, "estilo.css": CSS_JOGO },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. Os eventos <code>keydown</code> e <code>keyup</code> acendem e apagam as teclas no objeto <code>teclas</code>.<br>2. Com as setas ou com W, A, S, D, a personagem anda <code>VEL</code> pixels por segundo.<br>3. Na diagonal, ela anda na mesma velocidade.<br>4. Ela não sai da tela: o centro fica a pelo menos <code>p.r</code> da borda.</p>",
          testes: [
            ["A seta para a direita anda 180 pixels por segundo", d => { d.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true })); p.x = 100; p.y = 100; atualizar(1); d.dispatchEvent(new KeyboardEvent("keyup", { key: "ArrowRight", bubbles: true })); return Math.abs(p.x - 280) < 0.5 && Math.abs(p.y - 100) < 0.5; }],
            ["Soltou a tecla, parou", () => { p.x = 100; atualizar(1); return Math.abs(p.x - 100) < 0.5; }],
            ["A seta para cima diminui o y", d => { d.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true })); p.x = 100; p.y = 300; atualizar(0.5); d.dispatchEvent(new KeyboardEvent("keyup", { key: "ArrowUp", bubbles: true })); return Math.abs(p.y - 210) < 0.5; }],
            ["W, A, S, D também funcionam", d => { d.dispatchEvent(new KeyboardEvent("keydown", { key: "a", bubbles: true })); p.x = 300; p.y = 200; atualizar(0.5); d.dispatchEvent(new KeyboardEvent("keyup", { key: "a", bubbles: true })); return Math.abs(p.x - 210) < 0.5; }],
            ["Na diagonal, a mesma velocidade", d => { ["ArrowRight", "ArrowDown"].forEach(k => d.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true }))); p.x = 100; p.y = 100; atualizar(0.5); ["ArrowRight", "ArrowDown"].forEach(k => d.dispatchEvent(new KeyboardEvent("keyup", { key: k, bubbles: true }))); const andou = Math.hypot(p.x - 100, p.y - 100); return Math.abs(andou - 90) < 1 && p.x > 100 && p.y > 100; }],
            ["Não sai pela direita nem por baixo", d => { ["ArrowRight", "ArrowDown"].forEach(k => d.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true }))); p.x = W - 20; p.y = H - 20; atualizar(2); ["ArrowRight", "ArrowDown"].forEach(k => d.dispatchEvent(new KeyboardEvent("keyup", { key: k, bubbles: true }))); return Math.abs(p.x - (W - p.r)) < 0.5 && Math.abs(p.y - (H - p.r)) < 0.5; }],
            ["Não sai pela esquerda", d => { d.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true })); p.x = 30; atualizar(2); d.dispatchEvent(new KeyboardEvent("keyup", { key: "ArrowLeft", bubbles: true })); return Math.abs(p.x - p.r) < 0.5; }]
          ], dica: "Copie os eventos de teclado do primeiro exemplo da lição. Na atualizar, use o segundo exemplo e, no fim, limite com p.x = Math.max(p.r, Math.min(W - p.r, p.x));" },
        solucao: { "jogo.js": montar([JS_BASE, JS_PERSONAGEM.replace("{ x: 500, y: 420, r: 12 }", "{ x: 320, y: 200, r: 12 }"), JS_TECLAS_SOL, JS_MOVER_TELA_SOL, `function desenhar() {
  ctx.fillStyle = "#cfe3a6"; ctx.fillRect(0, 0, W, H);
  desenharPersonagem();
}`, JS_LACO]) } },
      { t: "quiz", q: "Por que guardamos as teclas num objeto, em vez de mover a personagem direto no keydown?", ops: ["Para o movimento ser contínuo e suave enquanto a tecla está apertada", "Para economizar teclas", "Porque o keydown não funciona com setas"], certa: 0, exp: "O keydown acontece uma vez (e depois repete aos trancos). Olhando o objeto teclas a cada quadro, a personagem anda suave enquanto a tecla estiver apertada." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u5-l2", titulo: "Um mundo maior que a tela", minutos: 70,
    resumo: { aluno: "Crie uma câmera que acompanha a personagem por um mapa enorme.", prof: "Coordenadas do mundo e da tela, câmera centrada com limites, ctx.translate, save e restore." },
    objetivos: { aluno: ["Entender a diferença entre o lugar no mundo e o lugar na tela", "Fazer a câmera seguir a personagem", "Não mostrar o que fica fora do mapa"],
                 prof: ["Distinguir coordenadas do mundo e da tela", "Implementar uma câmera centrada no jogador com limites", "Usar transformações do contexto (translate, save, restore)"] },
    blocos: [
      { t: "h", x: "A tela é uma janela" },
      { t: "txt", x: "<p>O mapa da expedição tem 1600 por 1000 pixels, mas a tela só mostra 640 por 400. A tela funciona como a <b>janela de um ônibus</b>: o mundo está todo lá fora, e a janela mostra só um pedaço. A <b>câmera</b> é a posição dessa janela no mundo.</p>" },
      { t: "img", src: "img/exp-camera.png", alt: "Esquema de um mapa grande com um retângulo menor, a tela, centrado na personagem", leg: "A câmera (o retângulo) acompanha a personagem pelo mundo." },
      { t: "h", x: "Onde fica a câmera?" },
      { t: "txt", x: "<p>Queremos a personagem no meio da tela. Então o canto da câmera fica meia tela antes dela: <code>cam.x = p.x - W / 2</code>. Mas, perto das bordas do mundo, a câmera mostraria o vazio. Por isso ela é limitada entre 0 e <code>MUNDO_W - W</code>, com o mesmo truque do Math.max e Math.min da lição anterior.</p>" },
      { t: "cod", lang: "js", x: JS_CAMERA_SOL },
      { t: "h", x: "Desenhar no lugar certo" },
      { t: "txt", x: "<p>Em vez de fazer contas em cada desenho, mudamos o próprio pincel. <code>ctx.translate(-cam.x, -cam.y)</code> desloca tudo o que vier depois. <code>save</code> guarda o pincel como estava, e <code>restore</code> devolve. Assim, o mapa e a personagem são desenhados com as coordenadas do mundo, e o placar, depois do restore, fica parado no canto da tela.</p>" },
      { t: "cod", lang: "js", x: JS_DESENHAR_CAMERA("", "\n  // o placar vem aqui, fixo na tela") },
      { t: "h", x: "Aquecimento" },
      { t: "txt", x: { aluno: "<p>A câmera segue a Lontrilha, mas não pode mostrar o que fica fora do mundo. Isso é <b>segurar um número entre dois limites</b>. Treine com uma faixa de letras.</p>", prof: "<p>O aquecimento isola a ideia nova num exercício de poucas linhas. Quem já domina pode pular direto para o jogo.</p>" } },
      { t: "pratica", id: "u5-a2", titulo: "Segurar entre dois limites", xp: 20,
        inst: "<p>Complete <code>limitar</code>. A janela de 10 letras acompanha a posição sem sair da faixa.</p>",
        arqs: { "aquece.js": `const FAIXA = "SERRA~~RIO~~MATA~~CAMPO~~SEDE";   // um mundo de 29 letras

// Devolva v, mas nunca menor que min nem maior que max
function limitar(v, min, max) {

}

function janela(pos) {
  const ini = limitar(pos - 5, 0, FAIXA.length - 10);
  return FAIXA.slice(ini, ini + 10);
}
document.querySelector("#saida").textContent = [0, 14, 28].map(p => p + ": " + janela(p)).join("\\n");
`, "index.html": `<p id="saida"></p>`, "estilo.css": "body { font-family: Montserrat, Arial, sans-serif; margin: 12px; }\n#saida { font-weight: 800; font-family: monospace; white-space: pre-wrap; }" },
        edit: ["aquece.js"],
        desafio: { x: "<p>1. Valores dentro dos limites ficam como estão.<br>2. Abaixo do mínimo vira o mínimo; acima do máximo vira o máximo.</p>",
          testes: [
            ["Dentro fica igual", () => limitar(5, 0, 10) === 5],
            ["Abaixo vira o mínimo", () => limitar(-3, 0, 10) === 0],
            ["Acima vira o máximo", () => limitar(42, 0, 10) === 10 && limitar(19, 0, 19) === 19],
            ["A janela não sai da faixa", d => d.querySelector('#saida').textContent.split('\n')[0] === '0: SERRA~~RIO' && d.querySelector('#saida').textContent.endsWith('~CAMPO~~SEDE'.slice(-10))]
          ], dica: "return Math.max(min, Math.min(max, v));" },
        solucao: { "aquece.js": `const FAIXA = "SERRA~~RIO~~MATA~~CAMPO~~SEDE";   // um mundo de 29 letras

// Devolva v, mas nunca menor que min nem maior que max
function limitar(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function janela(pos) {
  const ini = limitar(pos - 5, 0, FAIXA.length - 10);
  return FAIXA.slice(ini, ini + 10);
}
document.querySelector("#saida").textContent = [0, 14, 28].map(p => p + ": " + janela(p)).join("\\n");
` } },
      { t: "h", x: "Agora no jogo, em etapas" },
      { t: "passos", itens: [{ h: "Centralizar", x: "<p>Primeiro, sem limites: <code>cam.x = p.x - W / 2</code> e o mesmo no y. A Lontrilha fica no meio, mas a câmera sai do mundo nos cantos.</p>" }, { h: "Limitar", x: "<p>Depois, segure cada um com a ideia do aquecimento: entre 0 e <code>MUNDO_W - W</code> (e <code>MUNDO_H - H</code>).</p>" }] },
      { t: "pratica", id: "u5-p2", titulo: "A câmera da expedição", xp: 45,
        inst: "<p>O mundo inteiro já está no arquivo <code>mundo.js</code> (abra e veja o mapa feito de letras!). A Lontrilha anda, mas a câmera está parada: ela some da tela. Escreva <code>atualizarCamera</code>.</p>",
        arqs: { "jogo.js": montar([JS_BASE, JS_TECLAS_SOL, JS_PERSONAGEM, `// A câmera: o canto de cima à esquerda da tela, no mundo
const cam = { x: 0, y: 0 };
function atualizarCamera() {
  // centralize a câmera na personagem, sem passar das bordas do mundo

}`, JS_MOVER_MUNDO, JS_DESENHAR_CAMERA("", "\n  ctx.fillStyle = \"#1d1d1b\"; ctx.font = \"bold 14px Arial\";\n  ctx.fillText(\"Mundo: \" + Math.round(p.x) + \", \" + Math.round(p.y), 10, 20);"), JS_LACO]), "mundo.js": MUNDO_JS, "index.html": HTML_TELA, "estilo.css": CSS_JOGO },
        edit: ["jogo.js"], ordemJS: ["mundo.js", "jogo.js"],
        desafio: { x: "<p>Escreva <code>atualizarCamera()</code>:<br>1. A câmera centraliza a personagem: <code>cam.x = p.x - W / 2</code> e <code>cam.y = p.y - H / 2</code>.<br>2. Mas nunca fica menor que 0, nem maior que <code>MUNDO_W - W</code> (no x) e <code>MUNDO_H - H</code> (no y).</p>",
          testes: [
            ["No meio do mundo, a personagem fica no meio da tela", () => { p.x = 800; p.y = 500; atualizarCamera(); return cam.x === 800 - W / 2 && cam.y === 500 - H / 2; }],
            ["Perto do canto de cima à esquerda, a câmera para em 0", () => { p.x = 50; p.y = 40; atualizarCamera(); return cam.x === 0 && cam.y === 0; }],
            ["Perto do canto de baixo à direita, a câmera para na borda", () => { p.x = MUNDO_W - 10; p.y = MUNDO_H - 10; atualizarCamera(); return cam.x === MUNDO_W - W && cam.y === MUNDO_H - H; }],
            ["Na borda de cima, só o x acompanha", () => { p.x = 700; p.y = 30; atualizarCamera(); return cam.x === 700 - W / 2 && cam.y === 0; }],
            ["A câmera acompanha enquanto anda", d => { p.x = 800; p.y = 500; d.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true })); atualizar(0.5); d.dispatchEvent(new KeyboardEvent("keyup", { key: "ArrowRight", bubbles: true })); return Math.abs(cam.x - (p.x - W / 2)) < 0.5; }]
          ], dica: "Uma linha para cada eixo: cam.x = Math.max(0, Math.min(MUNDO_W - W, p.x - W / 2));" },
        solucao: { "jogo.js": montar([JS_BASE, JS_TECLAS_SOL, JS_PERSONAGEM, "const cam = { x: 0, y: 0 };\n" + JS_CAMERA_SOL, JS_MOVER_MUNDO, JS_DESENHAR_CAMERA("", "\n  ctx.fillStyle = \"#1d1d1b\"; ctx.font = \"bold 14px Arial\";\n  ctx.fillText(\"Mundo: \" + Math.round(p.x) + \", \" + Math.round(p.y), 10, 20);"), JS_LACO]) } },
      { t: "quiz", q: "A personagem está no x = 1000 do mundo e a câmera no x = 680. Em que x da <b>tela</b> ela aparece?", ops: ["1000", "320", "1680"], certa: 1, exp: "Na tela, a posição é a do mundo menos a da câmera: 1000 − 680 = 320, bem no meio de uma tela de 640." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u5-l3", titulo: "Rios e serras: o mapa em blocos", minutos: 70,
    resumo: { aluno: "Descubra em que bloco do mapa a personagem está e impeça que ela atravesse rios e serras.", prof: "Mapas em grade (tilemaps), conversão de coordenadas em linha e coluna, colisão com o cenário por eixo." },
    objetivos: { aluno: ["Ler um mapa escrito com letras", "Descobrir o bloco de um ponto do mundo", "Impedir a passagem pela água e pela serra"],
                 prof: ["Representar o cenário como matriz de caracteres", "Converter coordenadas em índices de linha e coluna com divisão inteira", "Resolver colisões com o cenário separando os eixos"] },
    blocos: [
      { t: "h", x: "Um mapa de letras" },
      { t: "txt", x: "<p>Abra o <code>mundo.js</code>: o mapa é uma lista de textos, e cada letra é um <b>bloco</b> de 40 por 40 pixels. Os jogos antigos de videogame eram todos assim, como um mosaico de azulejos. Mudar o mapa é só trocar letras!</p>" },
      { t: "tab", cab: ["Letra", "Bloco", "Dá para passar?"], linhas: [
        ["<code>.</code>", "campo", "sim"], ["<code>#</code>", "mata", "sim"], ["<code>=</code>", "ponte", "sim"],
        ["<code>~</code>", "água", "não"], ["<code>^</code>", "serra", "não"]] },
      { t: "h", x: "Em que bloco eu estou?" },
      { t: "txt", x: "<p>Se cada bloco tem 40 pixels, o ponto x = 130 fica na coluna <b>3</b> (130 ÷ 40 = 3,25; jogando fora a parte quebrada, 3). Com a linha é igual. Depois, é só ler a letra: <code>MAPA[linha][coluna]</code>.</p>" },
      { t: "cod", lang: "js", x: `const c = Math.floor(x / TAM);  // a coluna
const l = Math.floor(y / TAM);  // a linha
const letra = MAPA[l][c];` },
      { t: "h", x: "Um eixo de cada vez" },
      { t: "txt", x: "<p>Antes de mover, perguntamos se o lugar novo está livre. O truque é testar a horizontal e a vertical <b>separadas</b>: assim, encostada num rio, a personagem ainda escorrega ao longo da margem em vez de travar.</p>" },
      { t: "cod", lang: "js", x: `const nx = p.x + dx * VEL * dt;
const ny = p.y + dy * VEL * dt;
if (livre(nx, p.y)) p.x = nx;
if (livre(p.x, ny)) p.y = ny;` },
      { t: "h", x: "Aquecimento" },
      { t: "txt", x: { aluno: "<p>Para saber em que bloco do mapa está um ponto, dividimos a posição pelo tamanho do bloco e arredondamos para baixo. Treine com um mapa pequeno.</p>", prof: "<p>O aquecimento isola a ideia nova num exercício de poucas linhas. Quem já domina pode pular direto para o jogo.</p>" } },
      { t: "pratica", id: "u5-a3", titulo: "Do pixel para o bloco", xp: 20,
        inst: "<p>Complete <code>letraEm</code>. Cada bloco tem 32 pixels.</p>",
        arqs: { "aquece.js": `const T = 32;
const MAPA = [
  "^^^^",
  "..~.",
  "..=.",
];

// Devolva a letra do bloco onde fica o ponto (x, y), em pixels.
// coluna = Math.floor(x / T), linha = Math.floor(y / T). Fora do mapa: "^".
function letraEm(x, y) {

}

document.querySelector("#saida").textContent = [letraEm(80, 40), letraEm(70, 70), letraEm(10, 10), letraEm(500, 10)].join(" ");
`, "index.html": `<p id="saida"></p>`, "estilo.css": "body { font-family: Montserrat, Arial, sans-serif; margin: 12px; }\n#saida { font-weight: 800; font-family: monospace; white-space: pre-wrap; }" },
        edit: ["aquece.js"],
        desafio: { x: "<p>1. Acha a letra certa a partir dos pixels.<br>2. Fora do mapa, devolve \"^\".</p>",
          testes: [
            ["Acha a água e a ponte", () => letraEm(80, 40) === '~' && letraEm(70, 70) === '='],
            ["Acha o campo", () => letraEm(5, 40) === '.' && letraEm(127, 95) === '.'],
            ["Fora do mapa é parede", () => letraEm(500, 10) === '^' && letraEm(-1, 40) === '^' && letraEm(10, 96) === '^']
          ], dica: "const c = Math.floor(x / T), l = Math.floor(y / T); if (l < 0 || l >= MAPA.length || c < 0 || c >= MAPA[0].length) return \"^\"; return MAPA[l][c];" },
        solucao: { "aquece.js": `const T = 32;
const MAPA = [
  "^^^^",
  "..~.",
  "..=.",
];

// Devolva a letra do bloco onde fica o ponto (x, y), em pixels.
// coluna = Math.floor(x / T), linha = Math.floor(y / T). Fora do mapa: "^".
function letraEm(x, y) {
  const c = Math.floor(x / T), l = Math.floor(y / T);
  if (l < 0 || l >= MAPA.length || c < 0 || c >= MAPA[0].length) return "^";
  return MAPA[l][c];
}

document.querySelector("#saida").textContent = [letraEm(80, 40), letraEm(70, 70), letraEm(10, 10), letraEm(500, 10)].join(" ");
` } },
      { t: "h", x: "Agora no jogo, em etapas" },
      { t: "passos", itens: [{ h: "tipoEm", x: "<p>É o aquecimento, com o mapa de verdade (<code>MAPA</code> e <code>T</code> do mundo.js). Teste no Console: <code>tipoEm(p.x, p.y)</code>.</p>" }, { h: "livre", x: "<p>Uma linha: o tipo não é água nem serra.</p>" }, { h: "Testar no jogo", x: "<p>Ande até o rio: a Lontrilha para na margem. Procure a ponte.</p>" }] },
      { t: "pratica", id: "u5-p3", titulo: "Não dá para nadar", xp: 45,
        inst: "<p>A Lontrilha atravessa tudo, até a serra! Escreva <code>tipoEm</code> e <code>livre</code>. Depois, procure as pontes para cruzar o rio.</p>",
        arqs: { "jogo.js": montar([JS_BASE, JS_TECLAS_SOL, JS_PERSONAGEM, "const cam = { x: 0, y: 0 };\n" + JS_CAMERA_SOL, `// 1. Que letra do mapa existe no ponto (x, y) do mundo? Fora do mapa, devolva "^".
function tipoEm(x, y) {
  return ".";
}

// 2. Dá para pisar ali? Água (~) e serra (^), não.
function livre(x, y) {
  return true;
}`, JS_MOVER_BLOCOS, JS_DESENHAR_CAMERA(), JS_LACO]), "mundo.js": MUNDO_JS, "index.html": HTML_TELA, "estilo.css": CSS_JOGO },
        edit: ["jogo.js"], ordemJS: ["mundo.js", "jogo.js"],
        desafio: { x: "<p>1. <code>tipoEm(x, y)</code> devolve a letra do bloco onde está o ponto. Fora do mapa, devolve <code>\"^\"</code>.<br>2. <code>livre(x, y)</code> devolve falso na água e na serra, e verdadeiro no resto.</p>",
          testes: [
            ["tipoEm acha a água do rio", () => { const l = MAPA.findIndex(r => r.includes("~")); const c = MAPA[l].indexOf("~"); return tipoEm(c * TAM + 5, l * TAM + 30) === "~"; }],
            ["tipoEm acha a mata e a ponte", () => { const l = MAPA.findIndex(r => r.includes("#")); const c = MAPA[l].indexOf("#"); const l2 = MAPA.findIndex(r => r.includes("=")); const c2 = MAPA[l2].indexOf("="); return tipoEm(c * TAM + 39, l * TAM) === "#" && tipoEm(c2 * TAM + 20, l2 * TAM + 20) === "="; }],
            ["Fora do mapa é parede", () => tipoEm(-10, 50) === "^" && tipoEm(MUNDO_W + 5, 50) === "^" && tipoEm(50, MUNDO_H + 1) === "^"],
            ["livre: não na água nem na serra", () => { const l = MAPA.findIndex(r => r.includes("~")); const c = MAPA[l].indexOf("~"); return livre(c * TAM + 20, l * TAM + 20) === false && livre(20, 20) === false; }],
            ["livre: sim no campo, na mata e na ponte", () => { const acha = t => { const l = MAPA.findIndex(r => r.includes(t)); return [MAPA[l].indexOf(t) * TAM + 20, l * TAM + 20]; }; return [".", "#", "="].every(t => livre(...acha(t)) === true); }],
            ["A personagem para na margem do rio", d => { let l = -1, c = -1; MAPA.forEach((r, i) => { const k = r.indexOf(".~"); if (l < 0 && k >= 0) { l = i; c = k; } }); p.x = c * TAM + 20; p.y = l * TAM + 20; d.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true })); for (let k = 0; k < 10; k++) atualizar(0.05); d.dispatchEvent(new KeyboardEvent("keyup", { key: "ArrowRight", bubbles: true })); return p.x < (c + 1) * TAM && p.x > c * TAM + 20; }]
          ], dica: "Siga o código da lição para achar a coluna e a linha. Antes de ler a letra, teste se a linha e a coluna estão dentro do mapa (entre 0 e o tamanho)." },
        solucao: { "jogo.js": montar([JS_BASE, JS_TECLAS_SOL, JS_PERSONAGEM, "const cam = { x: 0, y: 0 };\n" + JS_CAMERA_SOL, JS_BLOCOS_SOL, JS_MOVER_BLOCOS, JS_DESENHAR_CAMERA(), JS_LACO]) } },
      { t: "nota", tipo: "curio", titulo: "O mapa da Expedição do Atlas", x: "<p>A Expedição Macacu também tem camadas invisíveis por baixo do desenho: imagens em que cada pixel diz se ali é rio, qual é a bacia, o tipo de relevo, o uso do solo e até o risco de inundação. É a mesma ideia da sua lista de letras, só que com muito mais detalhe.</p>" },
      { t: "quiz", q: "Com blocos de 40 pixels, em que coluna fica o ponto x = 95?", ops: ["2", "3", "95"], certa: 0, exp: "95 ÷ 40 = 2,375. Jogando fora a parte quebrada com Math.floor, a coluna é 2 (contando a partir de 0)." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u5-l4", titulo: "A mochila: coletar itens", minutos: 65,
    resumo: { aluno: "Espalhe gotas, pedrinhas e folhas pelo mundo e guarde na mochila o que a personagem pegar.", prof: "Distância euclidiana (Math.hypot), colisão entre círculos, inventário como objeto e contagem por tipo." },
    objetivos: { aluno: ["Medir a distância entre dois pontos", "Pegar os itens que estão perto", "Contar os itens por tipo na mochila"],
                 prof: ["Calcular distâncias com o teorema de Pitágoras (Math.hypot)", "Usar distância para colisão entre círculos", "Representar um inventário como objeto com contadores por chave"] },
    blocos: [
      { t: "h", x: "Perto ou longe?" },
      { t: "txt", x: "<p>Na Travessia, usamos caixas para saber se encostou. Aqui, com coisas redondas, é mais fácil medir a <b>distância</b> entre os centros. Se for menor que a soma dos raios, encostou! A distância vem do teorema de Pitágoras, e o JavaScript já faz a conta: <code>Math.hypot(dx, dy)</code>.</p>" },
      { t: "cod", lang: "js", x: `const distancia = Math.hypot(it.x - p.x, it.y - p.y);
if (distancia < p.r + 10) {
  // pegou!
}` },
      { t: "h", x: "Uma mochila com contadores" },
      { t: "txt", x: "<p>A mochila é um objeto com um contador para cada tipo: <code>{ gota: 0, pedrinha: 0, folha: 0 }</code>. Cada item tem um <code>tipo</code>. Para somar 1 no contador certo, usamos o tipo como chave: <code>mochila[it.tipo]++</code>. Se <code>it.tipo</code> for <b>\"gota\"</b>, isso é o mesmo que <code>mochila.gota++</code>.</p>" },
      { t: "h", x: "Aquecimento" },
      { t: "txt", x: { aluno: "<p>Para pegar um item, a Lontrilha precisa estar perto dele. \"Perto\" é uma distância. Treine a conta da distância entre dois pontos.</p>", prof: "<p>O aquecimento isola a ideia nova num exercício de poucas linhas. Quem já domina pode pular direto para o jogo.</p>" } },
      { t: "pratica", id: "u5-a4", titulo: "Distância entre dois pontos", xp: 20,
        inst: "<p>Complete <code>distancia</code> e <code>perto</code>.</p>",
        arqs: { "aquece.js": `// Distância entre os pontos a e b (cada um com x e y). Use Math.hypot(dx, dy).
function distancia(a, b) {

}

// true se a distância for menor que r
function perto(a, b, r) {

}

const lontra = { x: 100, y: 100 }, gota = { x: 130, y: 140 };
document.querySelector("#saida").textContent = "Distância: " + distancia(lontra, gota) + " · Perto (60)? " + perto(lontra, gota, 60);
`, "index.html": `<p id="saida"></p>`, "estilo.css": "body { font-family: Montserrat, Arial, sans-serif; margin: 12px; }\n#saida { font-weight: 800; font-family: monospace; white-space: pre-wrap; }" },
        edit: ["aquece.js"],
        desafio: { x: "<p>1. A distância de (100, 100) a (130, 140) é 50.<br>2. <code>perto</code> compara com o raio.</p>",
          testes: [
            ["Distância certa", () => distancia({ x: 100, y: 100 }, { x: 130, y: 140 }) === 50 && distancia({ x: 0, y: 0 }, { x: 0, y: 7 }) === 7],
            ["Perto e longe", () => perto({ x: 0, y: 0 }, { x: 3, y: 4 }, 6) === true && perto({ x: 0, y: 0 }, { x: 30, y: 40 }, 50) === false]
          ], dica: "distancia: return Math.hypot(b.x - a.x, b.y - a.y); perto: return distancia(a, b) < r;" },
        solucao: { "aquece.js": `// Distância entre os pontos a e b (cada um com x e y). Use Math.hypot(dx, dy).
function distancia(a, b) {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

// true se a distância for menor que r
function perto(a, b, r) {
  return distancia(a, b) < r;
}

const lontra = { x: 100, y: 100 }, gota = { x: 130, y: 140 };
document.querySelector("#saida").textContent = "Distância: " + distancia(lontra, gota) + " · Perto (60)? " + perto(lontra, gota, 60);
` } },
      { t: "h", x: "Agora no jogo, em etapas" },
      { t: "passos", itens: [{ h: "Achar os itens perto", x: "<p>Em <code>coletar</code>, percorra <code>itens</code> de trás para a frente e use a distância do aquecimento com <code>p.r + 10</code>.</p>" }, { h: "Pôr na mochila", x: "<p>Some 1 em <code>mochila[item.tipo]</code> e tire o item da lista com <code>splice</code>.</p>" }, { h: "Mostrar a mochila", x: "<p>Por último, <code>desenharMochila</code> com <code>fillText</code>, como o placar da Travessia.</p>" }] },
      { t: "pratica", id: "u5-p4", titulo: "Gotas, pedrinhas e folhas", xp: 50,
        inst: "<p>Os itens já estão espalhados: gotas azuis perto dos rios, pedrinhas cinzas perto da serra e folhas verdes nas matas. Escreva <code>coletar</code> e o placar da mochila.</p>",
        arqs: { "jogo.js": montar([JS_BASE, ITENS_JS, JS_TECLAS_SOL, JS_PERSONAGEM, "const cam = { x: 0, y: 0 };\n" + JS_CAMERA_SOL, JS_BLOCOS_SOL, JS_ITENS_BASE, `// 1. Pegue os itens a menos de p.r + 10 pixels: some 1 na mochila, no tipo certo, e tire o item da lista
function coletar() {

}

// 2. Escreva na tela quantos itens de cada tipo há na mochila
function desenharMochila() {

}`, ATUALIZAR_COMPLETO, JS_DESENHAR_CAMERA("\n  desenharItens();", "\n  desenharMochila();"), JS_LACO]), "mundo.js": MUNDO_JS, "index.html": HTML_TELA, "estilo.css": CSS_JOGO },
        edit: ["jogo.js"], ordemJS: ["mundo.js", "jogo.js"],
        desafio: { x: "<p>1. <code>coletar()</code>: cada item a menos de <code>p.r + 10</code> pixels da personagem vai para a mochila (some 1 no tipo dele) e sai da lista <code>itens</code>.<br>2. <code>desenharMochila()</code>: escreva na tela os três contadores.</p>",
          testes: [
            ["Pegar uma gota soma 1 em gota", () => { mochila.gota = 0; itens = [{ id: 90, tipo: "gota", x: p.x + 5, y: p.y }]; coletar(); return mochila.gota === 1 && itens.length === 0; }],
            ["Cada tipo vai para o seu contador", () => { mochila.pedrinha = 0; mochila.folha = 0; itens = [{ id: 91, tipo: "pedrinha", x: p.x, y: p.y - 10 }, { id: 92, tipo: "folha", x: p.x - 8, y: p.y + 6 }]; coletar(); return mochila.pedrinha === 1 && mochila.folha === 1; }],
            ["Itens longe continuam no lugar", () => { itens = [{ id: 93, tipo: "gota", x: p.x + 60, y: p.y }, { id: 94, tipo: "gota", x: p.x, y: p.y + 15 }]; const g = mochila.gota; coletar(); return itens.length === 1 && mochila.gota === g + 1; }],
            ["Andar por cima de um item pega ele", d => { mochila.gota = 0; p.x = 500; p.y = 420; itens = [{ id: 95, tipo: "gota", x: 500, y: 420 }]; atualizar(0.01); return mochila.gota === 1; }],
            ["A mochila aparece na tela", d => { const c = d.querySelector("#tela").getContext("2d"); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = "#ffffff"; c.fillRect(0, 0, W, H); mochila.gota = 7; desenharMochila(); const px = c.getImageData(0, 0, W, 60).data; let n = 0; for (let k = 0; k < px.length; k += 4) if (px[k] < 120) n++; return n > 40; }]
          ], dica: "É parecido com a coleta de goiabas da Travessia, trocando a caixa pela distância. Para o placar, um fillText com os três números juntos já basta." },
        solucao: { "jogo.js": montar([JS_BASE, ITENS_JS, JS_TECLAS_SOL, JS_PERSONAGEM, "const cam = { x: 0, y: 0 };\n" + JS_CAMERA_SOL, JS_BLOCOS_SOL, JS_ITENS_BASE, JS_COLETAR_SOL, ATUALIZAR_COMPLETO, JS_DESENHAR_CAMERA("\n  desenharItens();", "\n  desenharMochila();"), JS_LACO]) } },
      { t: "quiz", q: "Um item está 30 pixels à direita e 40 pixels abaixo da personagem. Qual é a distância entre eles?", ops: ["50", "70", "10"], certa: 0, exp: "Pelo teorema de Pitágoras: a raiz de 30² + 40² = raiz de 2500 = 50. É o que Math.hypot(30, 40) devolve." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u5-l5", titulo: "Conversar com os personagens", minutos: 65,
    resumo: { aluno: "Encontre a Hidrosfera, a Litosfera e a Atmosfera e converse com elas.", prof: "Personagens não jogáveis (NPCs), proximidade, diálogos sequenciais e estado de conversa." },
    objetivos: { aluno: ["Saber quando a personagem está perto de alguém", "Mostrar as falas uma de cada vez", "Parar de andar durante a conversa"],
                 prof: ["Selecionar o elemento mais próximo de uma lista", "Percorrer uma sequência de falas com um índice", "Alternar estados do jogo (explorando e conversa)"] },
    blocos: [
      { t: "h", x: "Os personagens do Atlas" },
      { t: "txt", x: "<p>Os geossistemas do Atlas viraram personagens: a Hidrosfera (as águas), a Litosfera (as rochas), a Atmosfera (o ar) e a Pirosfera (o calor do interior da Terra). Na expedição, eles ficam parados em lugares do mapa, esperando uma visita. Cada um tem uma lista de <b>falas</b>.</p>" },
      { t: "h", x: "Quem está perto?" },
      { t: "txt", x: "<p>Para saber com quem conversar, percorremos os personagens e guardamos o mais próximo, desde que esteja a menos de 60 pixels. Se ninguém estiver perto, a resposta é <code>null</code>.</p>" },
      { t: "h", x: "Uma fala de cada vez" },
      { t: "txt", x: "<p>A conversa guarda <b>quem</b> está falando, a lista de <b>falas</b> e o número da fala atual, <code>i</code>. A cada aperto da tecla E, o <code>i</code> aumenta. Quando passa da última fala, a conversa acaba e a exploração continua. Enquanto <code>modo</code> for <b>\"conversa\"</b>, o laço não chama <code>atualizar</code>: a personagem fica parada ouvindo.</p>" },
      { t: "tab", cab: ["Quando aperta E", "O que acontece"], linhas: [
        ["Explorando, ninguém perto", "Nada."],
        ["Explorando, alguém perto", "Começa a conversa: modo = \"conversa\", fala 0 na caixa de diálogo."],
        ["Conversando, ainda há falas", "Mostra a próxima fala."],
        ["Conversando, era a última fala", "Esconde a caixa, modo = \"explorando\"."]] },
      { t: "h", x: "Aquecimento" },
      { t: "txt", x: { aluno: "<p>Uma conversa é uma lista de falas e um número que diz em qual fala estamos. Treine avançar e terminar a conversa.</p>", prof: "<p>O aquecimento isola a ideia nova num exercício de poucas linhas. Quem já domina pode pular direto para o jogo.</p>" } },
      { t: "pratica", id: "u5-a5", titulo: "Uma conversa em passos", xp: 20,
        inst: "<p>Complete <code>proxima</code>: cada toque mostra a fala seguinte; depois da última, a conversa acaba.</p>",
        arqs: { "aquece.js": `const FALAS = ["Oi! Eu sou a Hidrosfera.", "Eu cuido das águas de Macacu.", "Até logo!"];
let i = 0;

// Devolva a fala de número i e avance i. Depois da última fala, devolva null.
function proxima() {

}

document.querySelector("#falar").addEventListener("click", () => {
  const f = proxima();
  document.querySelector("#saida").textContent = f === null ? "(fim da conversa)" : f;
});
`, "index.html": `<button id="falar">Falar</button>
<p id="saida"></p>`, "estilo.css": "body { font-family: Montserrat, Arial, sans-serif; margin: 12px; }\n#saida { font-weight: 800; font-family: monospace; white-space: pre-wrap; }" },
        edit: ["aquece.js"],
        desafio: { x: "<p>1. As falas vêm em ordem.<br>2. Depois da última, vem null.</p>",
          testes: [
            ["As falas em ordem", () => { i = 0; return proxima() === FALAS[0] && proxima() === FALAS[1] && proxima() === FALAS[2]; }],
            ["Depois da última, null", () => { i = 0; proxima(); proxima(); proxima(); return proxima() === null && proxima() === null; }],
            ["O botão mostra a fala", d => { i = 0; d.querySelector('#falar').click(); return d.querySelector('#saida').textContent === FALAS[0]; }]
          ], dica: "if (i >= FALAS.length) return null; const f = FALAS[i]; i++; return f;" },
        solucao: { "aquece.js": `const FALAS = ["Oi! Eu sou a Hidrosfera.", "Eu cuido das águas de Macacu.", "Até logo!"];
let i = 0;

// Devolva a fala de número i e avance i. Depois da última fala, devolva null.
function proxima() {
  if (i >= FALAS.length) return null;
  const f = FALAS[i];
  i++;
  return f;
}

document.querySelector("#falar").addEventListener("click", () => {
  const f = proxima();
  document.querySelector("#saida").textContent = f === null ? "(fim da conversa)" : f;
});
` } },
      { t: "h", x: "Agora no jogo, em etapas" },
      { t: "passos", itens: [{ h: "perto()", x: "<p>Percorra os personagens, guardando o mais próximo a menos de 60 pixels (use a <code>distancia</code> da lição 4).</p>" }, { h: "Começar a conversa", x: "<p>Em <code>acao</code>: sem conversa e com alguém perto, crie <code>conversa</code> com <code>i: 0</code> e mostre a fala.</p>" }, { h: "Avançar e terminar", x: "<p>Com conversa: avance <code>i</code>, como no aquecimento. Passou da última? <code>conversa = null</code>.</p>" }] },
      { t: "pratica", id: "u5-p5", titulo: "Bate-papo com os geossistemas", xp: 55,
        inst: "<p>Os personagens já aparecem no mapa, e a tecla E já chama a função <code>acao</code>. Escreva <code>perto</code> e <code>acao</code>. A Litosfera está perto da serra, ao norte; a Hidrosfera e a Atmosfera, do outro lado do rio.</p>",
        arqs: { "jogo.js": montar(JOGO_L5_TOPO.concat([JS_FALAS_SIMPLES, `function mostrarFala() {
  $("#d-nome").textContent = conversa.quem.nome;
  $("#d-texto").textContent = conversa.falas[conversa.i];
  $("#dialogo").hidden = false;
}

// 1. Devolva o personagem mais perto, a menos de 60 pixels (ou null se ninguém estiver perto)
function perto() {
  return null;
}

// 2. Comece a conversa, passe para a próxima fala ou termine (veja a tabela da lição)
function acao() {

}`]).concat(JOGO_L5_FIM)), "mundo.js": MUNDO_JS, "index.html": HTML_DIALOGO, "estilo.css": CSS_JOGO },
        edit: ["jogo.js"], ordemJS: ["mundo.js", "jogo.js"],
        desafio: { x: "<p>1. <code>perto()</code> devolve o personagem mais próximo a menos de 60 pixels, ou <code>null</code>.<br>2. <code>acao()</code> segue a tabela da lição. Para começar a conversa, use <code>conversa = { quem: n, falas: falasDe(n), i: 0 }</code> e chame <code>mostrarFala()</code>.</p>",
          testes: [
            ["Longe de todos, perto() dá null", () => { p.x = 60; p.y = 900; return perto() === null; }],
            ["Ao lado da Hidrosfera, perto() acha ela", () => { const h = PERSONAGENS[0]; p.x = h.x + 30; p.y = h.y; return perto() === h; }],
            ["Acha o mais perto de dois", () => { const a = PERSONAGENS[0]; const guarda = { x: a.x, y: a.y }; PERSONAGENS[1].x = a.x + 50; PERSONAGENS[1].y = a.y; p.x = a.x + 40; p.y = a.y; const r = perto(); PERSONAGENS[1].x = 500; PERSONAGENS[1].y = 180; return r === PERSONAGENS[1]; }],
            ["E perto de alguém começa a conversa", d => { modo = "explorando"; conversa = null; const h = PERSONAGENS[0]; p.x = h.x + 20; p.y = h.y; acao(); return modo === "conversa" && !d.querySelector("#dialogo").hidden && d.querySelector("#d-nome").textContent === h.nome && d.querySelector("#d-texto").textContent === h.falas[0]; }],
            ["E de novo mostra a próxima fala", d => { acao(); return d.querySelector("#d-texto").textContent === PERSONAGENS[0].falas[1]; }],
            ["Depois da última fala, a conversa acaba", d => { for (let k = 0; k < 10 && modo === "conversa"; k++) acao(); return modo === "explorando" && d.querySelector("#dialogo").hidden; }],
            ["Longe de todos, E não faz nada", d => { p.x = 60; p.y = 900; acao(); return modo === "explorando" && d.querySelector("#dialogo").hidden; }]
          ], dica: "Para perto(), comece com let melhor = null, menor = 60; e percorra PERSONAGENS com for...of, usando Math.hypot." },
        solucao: { "jogo.js": montar(JOGO_L5_TOPO.concat([JS_FALAS_SIMPLES, JS_CONVERSA_SOL]).concat(JOGO_L5_FIM)) } },
      { t: "quiz", q: "Por que a personagem fica parada durante a conversa?", ops: ["Porque o laço só chama atualizar quando o modo é \"explorando\"", "Porque o teclado para de funcionar", "Porque a caixa de diálogo cobre a tela"], certa: 0, exp: "No modo \"conversa\", o laço continua desenhando, mas não chama atualizar. As setas não têm efeito até a conversa acabar." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u5-l6", titulo: "Missões", minutos: 65,
    resumo: { aluno: "Os personagens pedem ajuda: traga itens para cumprir as missões.", prof: "Objetivos condicionais, falas que dependem do estado do jogo e atualização do inventário." },
    objetivos: { aluno: ["Dar uma missão a um personagem", "Mudar a conversa conforme o que há na mochila", "Marcar a missão como cumprida"],
                 prof: ["Modelar objetivos como dados (o quê, quanto, situação)", "Escrever uma função cujo resultado depende do estado do jogo", "Atualizar o inventário ao concluir um objetivo"] },
    blocos: [
      { t: "h", x: "Um motivo para explorar" },
      { t: "txt", x: "<p>Andar por aí é divertido, mas um jogo fica muito melhor com <b>objetivos</b>. Na Expedição do Atlas, cada fase tem cartas, perguntas e desafios ligados a uma esfera. Aqui, a Hidrosfera pede gotas e a Litosfera pede pedrinhas.</p>" },
      { t: "cod", lang: "js", x: `PERSONAGENS[0].missao = { pede: "gota", quantidade: 5, feita: false,
  pedido: "Os rios precisam de água limpa! Você me traz 5 gotas?",
  agradecimento: "Obrigada! ... Missão cumprida!" };` },
      { t: "h", x: "A conversa muda" },
      { t: "txt", x: "<p>Até agora, <code>falasDe(n)</code> devolvia sempre as mesmas falas. Agora ela olha a missão e decide:</p>" },
      { t: "tab", cab: ["Situação", "Falas"], linhas: [
        ["Sem missão, ou missão já cumprida", "As falas normais do personagem."],
        ["Tem itens suficientes na mochila", "Tira os itens da mochila, marca <code>feita = true</code> e devolve só o agradecimento."],
        ["Ainda faltam itens", "O pedido e quantos itens a mochila tem: <b>Você tem 2 na mochila.</b>"]] },
      { t: "h", x: "Aquecimento" },
      { t: "txt", x: { aluno: "<p>Uma missão pede itens. Para cumprir, o jogo confere se a mochila tem o bastante e, se tiver, tira os itens. Treine essas duas partes.</p>", prof: "<p>O aquecimento isola a ideia nova num exercício de poucas linhas. Quem já domina pode pular direto para o jogo.</p>" } },
      { t: "pratica", id: "u5-a6", titulo: "Ter ou não ter", xp: 20,
        inst: "<p>Complete <code>tem</code> e <code>pagar</code>.</p>",
        arqs: { "aquece.js": `const mochila = { gota: 3, pedra: 1, folha: 0 };

// true se a mochila tem pelo menos qtd do tipo
function tem(tipo, qtd) {

}

// Se tiver, tira qtd do tipo e devolve true. Se não, não mexe e devolve false.
function pagar(tipo, qtd) {

}

document.querySelector("#saida").textContent = "Pagar 2 gotas: " + pagar("gota", 2) + " · Pagar 5 pedras: " + pagar("pedra", 5) + "\\n" + JSON.stringify(mochila);
`, "index.html": `<p id="saida"></p>`, "estilo.css": "body { font-family: Montserrat, Arial, sans-serif; margin: 12px; }\n#saida { font-weight: 800; font-family: monospace; white-space: pre-wrap; }" },
        edit: ["aquece.js"],
        desafio: { x: "<p>1. <code>tem</code> confere a quantidade.<br>2. <code>pagar</code> só tira quando tem.</p>",
          testes: [
            ["tem confere", () => { mochila.gota = 4; return tem('gota', 4) === true && tem('gota', 5) === false; }],
            ["pagar tira quando tem", () => { mochila.folha = 6; return pagar('folha', 5) === true && mochila.folha === 1; }],
            ["pagar não tira quando falta", () => { mochila.pedra = 1; return pagar('pedra', 5) === false && mochila.pedra === 1; }]
          ], dica: "tem: return mochila[tipo] >= qtd; pagar: if (!tem(tipo, qtd)) return false; mochila[tipo] -= qtd; return true;" },
        solucao: { "aquece.js": `const mochila = { gota: 3, pedra: 1, folha: 0 };

// true se a mochila tem pelo menos qtd do tipo
function tem(tipo, qtd) {
  return mochila[tipo] >= qtd;
}

// Se tiver, tira qtd do tipo e devolve true. Se não, não mexe e devolve false.
function pagar(tipo, qtd) {
  if (!tem(tipo, qtd)) return false;
  mochila[tipo] -= qtd;
  return true;
}

document.querySelector("#saida").textContent = "Pagar 2 gotas: " + pagar("gota", 2) + " · Pagar 5 pedras: " + pagar("pedra", 5) + "\\n" + JSON.stringify(mochila);
` } },
      { t: "h", x: "Agora no jogo, em etapas" },
      { t: "passos", itens: [{ h: "Sem missão", x: "<p>Primeiro o caso simples: sem missão, ou já feita, devolva <code>n.falas</code>.</p>" }, { h: "Cumprir", x: "<p>Tem o bastante? Use a ideia do aquecimento: tire os itens, marque <code>feita</code> e devolva o agradecimento.</p>" }, { h: "Pedir", x: "<p>Senão, devolva o pedido e quanto a pessoa tem na mochila.</p>" }] },
      { t: "pratica", id: "u5-p6", titulo: "Ajude a Hidrosfera", xp: 55,
        inst: "<p>As missões já aparecem no canto da tela. Escreva a nova <code>falasDe(n)</code>. Depois, colete 5 gotas e volte à Hidrosfera.</p>",
        arqs: { "jogo.js": montar(JOGO_L6_TOPO.concat([`// As falas mudam conforme a missão (veja a tabela da lição)
function falasDe(n) {
  return n.falas;
}`]).concat(JOGO_L6_FIM)), "mundo.js": MUNDO_JS, "index.html": HTML_DIALOGO, "estilo.css": CSS_JOGO },
        edit: ["jogo.js"], ordemJS: ["mundo.js", "jogo.js"],
        desafio: { x: "<p>Escreva <code>falasDe(n)</code>:<br>1. Sem missão, ou com a missão já feita: devolve <code>n.falas</code>.<br>2. Se a mochila tiver itens suficientes: tira a quantidade da mochila, marca <code>feita = true</code> e devolve <code>[m.agradecimento]</code>.<br>3. Senão: devolve o pedido e uma segunda fala com quanto tem, por exemplo <b>Você tem 2 na mochila.</b></p>",
          testes: [
            ["Sem itens, o personagem faz o pedido", () => { const h = PERSONAGENS[0]; h.missao.feita = false; mochila.gota = 2; const f = falasDe(h); return f[0] === h.missao.pedido && f.join(" ").includes("2") && h.missao.feita === false && mochila.gota === 2; }],
            ["Com itens suficientes, a missão é cumprida", () => { const h = PERSONAGENS[0]; mochila.gota = 6; const f = falasDe(h); return h.missao.feita === true && f.length === 1 && f[0] === h.missao.agradecimento; }],
            ["Os itens saem da mochila", () => mochila.gota === 1],
            ["Depois de cumprida, a conversa volta ao normal", () => falasDe(PERSONAGENS[0]) === PERSONAGENS[0].falas || falasDe(PERSONAGENS[0]).join() === PERSONAGENS[0].falas.join()],
            ["Quem não tem missão fala normalmente", () => { const a = PERSONAGENS[2]; return !a.missao && falasDe(a).join() === a.falas.join(); }],
            ["A conversa usa as falas da missão", d => { const l = PERSONAGENS[1]; l.missao.feita = false; mochila.pedrinha = 0; modo = "explorando"; conversa = null; p.x = l.x + 20; p.y = l.y; acao(); const ok = d.querySelector("#d-texto").textContent === l.missao.pedido; for (let k = 0; k < 5 && modo === "conversa"; k++) acao(); return ok; }]
          ], dica: "Comece com const m = n.missao; e use três if, na ordem da tabela. Lembre: return encerra a função." },
        solucao: { "jogo.js": montar(JOGO_L6_TOPO.concat([JS_FALAS_SOL]).concat(JOGO_L6_FIM)) } },
      { t: "quiz", q: "A Hidrosfera pede 5 gotas e você tem 7. Depois de entregar, quantas ficam na mochila?", ops: ["0", "2", "7"], certa: 1, exp: "A missão tira só a quantidade pedida: 7 − 5 = 2 gotas continuam na mochila." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u5-l7", titulo: "Salvar a expedição", minutos: 65,
    resumo: { aluno: "Guarde o jogo para continuar de onde parou, mesmo fechando a página.", prof: "Serialização do estado do jogo com JSON, localStorage, restauração e salvamento automático." },
    objetivos: { aluno: ["Escolher o que precisa ser guardado", "Salvar e carregar o jogo", "Salvar sozinho de tempos em tempos"],
                 prof: ["Identificar o estado mínimo necessário para restaurar um jogo", "Serializar e desserializar objetos com JSON", "Agendar salvamentos com setInterval"] },
    blocos: [
      { t: "h", x: "O que precisa ser lembrado?" },
      { t: "txt", x: "<p>No ranking do Onde fica?, guardamos uma lista de partidas. Agora, vamos guardar uma <b>expedição inteira</b>. Não é preciso guardar tudo: o mapa e os personagens são sempre iguais. Basta guardar o que <b>muda</b> durante o jogo:</p>" },
      { t: "tab", cab: ["O que muda", "Como guardar"], linhas: [
        ["Onde a personagem está", "<code>p.x</code> e <code>p.y</code>"],
        ["O que há na mochila", "o objeto <code>mochila</code>"],
        ["Quais itens já foram pegos", "a lista <code>coletados</code>, com os ids"],
        ["Quais missões já foram cumpridas", "uma lista com os nomes de quem teve a missão cumprida"]] },
      { t: "cod", lang: "js", x: `const dados = { x: p.x, y: p.y, mochila: mochila, coletados: coletados, feitas: [...] };
localStorage.setItem("expedicao_salva", JSON.stringify(dados));` },
      { t: "h", x: "Carregar é o caminho de volta" },
      { t: "txt", x: "<p>Ao carregar, lemos o texto, transformamos de volta em objeto com <code>JSON.parse</code> e colocamos cada informação no lugar: a posição, os contadores da mochila (<code>Object.assign</code> copia os valores de um objeto para outro), os itens que ainda faltam pegar e as missões já cumpridas.</p>" },
      { t: "h", x: "Aquecimento" },
      { t: "txt", x: { aluno: "<p>Salvar o jogo é guardar um objeto no navegador e recuperar depois. Treine com um objeto pequeno.</p>", prof: "<p>O aquecimento isola a ideia nova num exercício de poucas linhas. Quem já domina pode pular direto para o jogo.</p>" } },
      { t: "pratica", id: "u5-a7", titulo: "Guardar um objeto", xp: 20,
        inst: "<p>Complete <code>guardar</code> e <code>recuperar</code>.</p>",
        arqs: { "aquece.js": `const CHAVE = "aquecimento-expedicao";

// Guarde o objeto no localStorage, como texto JSON
function guardar(obj) {

}

// Devolva o objeto guardado, ou null se não houver nada
function recuperar() {

}

guardar({ x: 120, y: 80, mochila: { gota: 2 } });
document.querySelector("#saida").textContent = JSON.stringify(recuperar());
`, "index.html": `<p id="saida"></p>`, "estilo.css": "body { font-family: Montserrat, Arial, sans-serif; margin: 12px; }\n#saida { font-weight: 800; font-family: monospace; white-space: pre-wrap; }" },
        edit: ["aquece.js"],
        desafio: { x: "<p>1. <code>guardar</code> e <code>recuperar</code> devolvem o mesmo objeto.<br>2. Sem nada guardado, <code>recuperar</code> dá null.</p>",
          testes: [
            ["Guarda e recupera", () => { guardar({ a: 1, b: [2, 3] }); const r = recuperar(); return r && r.a === 1 && r.b[1] === 3 && localStorage.getItem(CHAVE) === JSON.stringify({ a: 1, b: [2, 3] }); }],
            ["Sem nada, null", () => { localStorage.removeItem(CHAVE); const r = recuperar(); guardar({ x: 120, y: 80, mochila: { gota: 2 } }); return r === null; }]
          ], dica: "guardar: localStorage.setItem(CHAVE, JSON.stringify(obj)); recuperar: const t = localStorage.getItem(CHAVE); return t ? JSON.parse(t) : null;" },
        solucao: { "aquece.js": `const CHAVE = "aquecimento-expedicao";

// Guarde o objeto no localStorage, como texto JSON
function guardar(obj) {
  localStorage.setItem(CHAVE, JSON.stringify(obj));
}

// Devolva o objeto guardado, ou null se não houver nada
function recuperar() {
  const t = localStorage.getItem(CHAVE);
  return t ? JSON.parse(t) : null;
}

guardar({ x: 120, y: 80, mochila: { gota: 2 } });
document.querySelector("#saida").textContent = JSON.stringify(recuperar());
` } },
      { t: "h", x: "Agora no jogo, em etapas" },
      { t: "passos", itens: [{ h: "salvar()", x: "<p>Monte um objeto com x, y, mochila, coletados e feitas, e guarde como no aquecimento.</p>" }, { h: "carregar(): o começo", x: "<p>Sem nada guardado, devolva false. Com algo, ponha a posição e a mochila.</p>" }, { h: "carregar(): itens e missões", x: "<p>Tire de <code>itens</code> os que estão em coletados (filter) e marque as missões feitas.</p>" }] },
      { t: "pratica", id: "u5-p7", titulo: "Continuar depois", xp: 55,
        inst: "<p>O jogo já chama <code>carregar()</code> ao abrir e <code>salvar()</code> a cada 5 segundos, e a coleta já anota os ids na lista <code>coletados</code>. Escreva as duas funções. Depois, jogue, recarregue o resultado e veja: a Lontrilha continua onde estava!</p>",
        arqs: { "jogo.js": montar(JOGO_L7_TOPO.concat([`const CHAVE = "expedicao_salva";

// 1. Guarde no localStorage: a posição, a mochila, os coletados e os nomes de quem teve a missão cumprida
function salvar() {

}

// 2. Leia o que foi guardado e coloque cada coisa no lugar. Se não houver nada, devolva false.
function carregar() {
  return false;
}`]).concat(JOGO_L7_FIM)), "mundo.js": MUNDO_JS, "index.html": HTML_DIALOGO, "estilo.css": CSS_JOGO },
        edit: ["jogo.js"], ordemJS: ["mundo.js", "jogo.js"],
        desafio: { x: "<p>1. <code>salvar()</code> guarda em <code>CHAVE</code>, com <code>JSON.stringify</code>: <code>x</code>, <code>y</code>, <code>mochila</code>, <code>coletados</code> e <code>feitas</code> (os nomes de quem teve a missão cumprida).<br>2. <code>carregar()</code> devolve <code>false</code> se não houver nada guardado. Senão, coloca a posição, a mochila, os coletados, tira da lista <code>itens</code> os que já foram pegos, marca as missões feitas e devolve <code>true</code>.</p>",
          testes: [
            ["Sem nada guardado, carregar devolve false", () => { localStorage.removeItem(CHAVE); return carregar() === false; }],
            ["salvar guarda a posição e a mochila", () => { p.x = 777; p.y = 333; mochila.gota = 4; salvar(); const d = JSON.parse(localStorage.getItem(CHAVE) || "{}"); return d.x === 777 && d.y === 333 && d.mochila && d.mochila.gota === 4; }],
            ["carregar devolve a posição e a mochila", () => { p.x = 10; p.y = 10; mochila.gota = 0; return carregar() === true && p.x === 777 && p.y === 333 && mochila.gota === 4; }],
            ["Itens pegos não voltam a aparecer", () => { itens = ITENS_INICIAIS.map(it => ({ ...it })); coletados = [1, 2, 3]; salvar(); itens = ITENS_INICIAIS.map(it => ({ ...it })); coletados = []; carregar(); return itens.length === ITENS_INICIAIS.length - 3 && !itens.some(it => [1, 2, 3].includes(it.id)) && coletados.length === 3; }],
            ["As missões cumpridas continuam cumpridas", () => { PERSONAGENS[0].missao.feita = true; PERSONAGENS[1].missao.feita = false; salvar(); PERSONAGENS[0].missao.feita = false; carregar(); return PERSONAGENS[0].missao.feita === true && PERSONAGENS[1].missao.feita === false; }]
          ], dica: "Para a lista de missões feitas: PERSONAGENS.filter(n => n.missao && n.missao.feita).map(n => n.nome). Para tirar os itens pegos: itens = itens.filter(it => !coletados.includes(it.id));" },
        solucao: { "jogo.js": montar(JOGO_L7_TOPO.concat([JS_SALVAR_SOL]).concat(JOGO_L7_FIM)) } },
      { t: "nota", tipo: "atencao", titulo: "Recomeçar do zero", x: "<p>Para começar a expedição de novo, apague o que foi guardado: <code>localStorage.removeItem(\"expedicao_salva\")</code>. Que tal criar um botão \"Nova expedição\" que faz isso e recarrega a página?</p>" },
      { t: "quiz", q: "Por que não precisamos salvar o mapa?", ops: ["Porque ele nunca muda durante o jogo", "Porque o mapa é muito pequeno", "Porque o localStorage não aceita mapas"], certa: 0, exp: "Só é preciso guardar o que muda. O mapa é sempre o mesmo, então ele vem do próprio código toda vez que o jogo abre." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u5-l8", titulo: "Projeto: a sua expedição", minutos: 120,
    resumo: { aluno: "Crie o seu mundo para explorar, com mapa, itens, personagens, conversas e missões.", prof: "Projeto autoral integrador: desenho do mapa, roteiro de personagens e falas, missões e publicação." },
    objetivos: { aluno: ["Desenhar o seu mapa com letras", "Criar personagens com falas e missões", "Publicar a sua expedição"],
                 prof: ["Planejar um mundo jogável (caminhos, barreiras, pontos de interesse)", "Produzir diálogos informativos e objetivos de jogo coerentes", "Integrar todos os conceitos do curso num projeto publicado"] },
    blocos: [
      { t: "h", x: "O seu mundo" },
      { t: "txt", x: "<p>Chegou a hora do projeto mais livre do curso. O mundo pode ser o seu bairro, a escola, uma bacia hidrográfica, uma cidade antiga, uma ilha inventada ou o interior do corpo humano. Os personagens podem ser os geossistemas do Atlas, pessoas da sua comunidade, personagens históricos ou de um livro. Cada conversa ensina alguma coisa, e as missões dão um motivo para explorar.</p>" },
      { t: "tab", cab: ["A sua expedição precisa ter", "Onde mexer"], linhas: [
        ["Um nome novo", "jogo.js, <code>TITULO</code>"],
        ["Um mapa redesenhado por você (mude pelo menos 30 letras), com todas as linhas do mesmo tamanho", "mundo.js, <code>MAPA</code>"],
        ["Pelo menos 3 personagens, cada um com pelo menos 2 falas escritas por você", "jogo.js, <code>PERSONAGENS</code>"],
        ["Pelo menos 2 missões", "jogo.js, as linhas <code>.missao = { ... }</code>"],
        ["Pelo menos 12 itens, todos em lugares onde dá para pisar", "jogo.js, <code>ITENS_INICIAIS</code>"],
        ["Os personagens também em lugares onde dá para pisar", "o x e o y de cada personagem"]] },
      { t: "nota", tipo: "dica", titulo: "Onde fica cada coisa?", x: "<p>Para pôr algo na coluna c e na linha l do mapa, use <code>x = c * 40 + 20</code> e <code>y = l * 40 + 20</code> (o meio do bloco). Conte as colunas e as linhas a partir de 0. Os personagens disponíveis são <code>img/lontrilha.png</code>, <code>img/hidrosfera.png</code>, <code>img/litosfera.png</code>, <code>img/atmosfera.png</code> e <code>img/pirosfera.png</code>.</p>" },
      { t: "nota", tipo: "atencao", titulo: "Jogo salvo atrapalhando?", x: "<p>Se você mudar o mapa e a personagem aparecer presa dentro da água, é o jogo salvo da lição anterior. Escreva <code>localStorage.removeItem(\"expedicao_salva\");</code> no começo do jogo.js, rode uma vez e apague a linha.</p>" },
      { t: "pratica", id: "u5-p8", titulo: "Projeto: minha expedição", xp: 90,
        inst: "<p>A expedição completa está aqui, com o mapa em <code>mundo.js</code> e todo o resto em <code>jogo.js</code>. Transforme-a na sua.</p>",
        arqs: { "jogo.js": JOGO_PROJETO, "mundo.js": MUNDO_JS, "index.html": HTML_DIALOGO, "estilo.css": CSS_JOGO },
        edit: ["jogo.js", "mundo.js", "estilo.css"], ordemJS: ["mundo.js", "jogo.js"],
        desafio: { x: "<p>Cumpra todos os itens da tabela acima e clique em <b>Verificar</b>.</p>",
          testes: [
            ["A expedição tem um nome novo", d => TITULO.trim().length > 2 && !/^expedição$/i.test(TITULO.trim()) && d.querySelector("h1").textContent === TITULO],
            ["Todas as linhas do mapa têm o mesmo tamanho", () => MAPA.length >= 8 && MAPA.every(r => r.length === MAPA[0].length) && MAPA[0].length >= 16],
            ["O mapa foi redesenhado (30 letras ou mais)", new Function("d", "s", "const o = " + JSON.stringify(LINHAS_MAPA) + "; let n = 0; for (let l = 0; l < Math.max(o.length, MAPA.length); l++) for (let c = 0; c < Math.max(o[0].length, (MAPA[0] || '').length); c++) if ((o[l] || '')[c] !== (MAPA[l] || '')[c]) n++; return n >= 30;")],
            ["Pelo menos 3 personagens com 2 falas ou mais", () => PERSONAGENS.length >= 3 && PERSONAGENS.every(n => n.nome && Array.isArray(n.falas) && n.falas.length >= 2 && n.falas.every(f => String(f).length > 10))],
            ["Falas escritas por você", new Function("d", "s", "const o = " + JSON.stringify(FALAS_ORIGINAIS) + "; return PERSONAGENS.flatMap(n => n.falas).filter(f => !o.includes(f)).length >= 6;")],
            ["Pelo menos 2 missões", () => PERSONAGENS.filter(n => n.missao && n.missao.pede && n.missao.quantidade > 0 && n.missao.pedido && n.missao.agradecimento).length >= 2],
            ["Pelo menos 12 itens em lugares onde dá para pisar", () => ITENS_INICIAIS.length >= 12 && ITENS_INICIAIS.every(it => livre(it.x, it.y) && mochila[it.tipo] !== undefined)],
            ["Personagens em lugares onde dá para pisar", () => PERSONAGENS.every(n => livre(n.x, n.y))],
            ["A expedição funciona: coletar e conversar", d => { modo = "explorando"; conversa = null; const n = PERSONAGENS[0]; p.x = n.x + 20; p.y = n.y; acao(); const ok = modo === "conversa" && !d.querySelector("#dialogo").hidden; for (let k = 0; k < 10 && modo === "conversa"; k++) acao(); return ok && modo === "explorando"; }]
          ], dica: "Comece pelo mapa: troque letras com cuidado, mantendo todas as linhas do mesmo tamanho. Depois, ajuste os personagens e os itens para lugares de campo, mata ou ponte." },
        solucao: { "jogo.js": JOGO_PROJETO
            .replace('const TITULO = "Expedição";', 'const TITULO = "Expedição das Águas";')
            .replace(/const PERSONAGENS = \[[\s\S]*?\n\];/, `const PERSONAGENS = [
  { nome: "Hidrosfera", img: "img/hidrosfera.png", x: 1100, y: 340,
    falas: ["Bem-vinda à expedição das águas! Siga o rio comigo.",
            "Toda chuva que cai na serra escorre para algum rio. Essa área é a bacia hidrográfica."] },
  { nome: "Litosfera", img: "img/litosfera.png", x: 500, y: 180,
    falas: ["Aqui em cima, as rochas guardam a água como uma esponja.",
            "É dessas fendas que brotam as nascentes que alimentam os rios."] },
  { nome: "Atmosfera", img: "img/atmosfera.png", x: 1380, y: 220,
    falas: ["Eu levo o vapor do mar até a serra.",
            "Lá em cima, o vapor esfria, vira nuvem e cai como chuva. É o ciclo da água!"] }
];`), "mundo.js": MUNDO_JS_SOL } },
      { t: "h", x: "Publique a sua expedição" },
      { t: "txt", x: "<p>Siga o passo a passo da <a href=\"#u1-l10\">Unidade 1, lição 10</a>, com quatro arquivos: <code>index.html</code>, <code>estilo.css</code>, <code>mundo.js</code> e <code>jogo.js</code>, e a pasta <b>img</b> com as imagens dos personagens que você usou. No <code>index.html</code> publicado, acrescente no fim do <code>&lt;head&gt;</code> a linha <code>&lt;link rel=\"stylesheet\" href=\"estilo.css\"&gt;</code> e, antes do <code>&lt;/body&gt;</code>, as duas linhas abaixo, nesta ordem:</p><pre><code>&lt;script src=\"mundo.js\"&gt;&lt;/script&gt;\n&lt;script src=\"jogo.js\"&gt;&lt;/script&gt;</code></pre>" },
      { t: "meucod", pid: "u5-p8", arqs: { "index.html": HTML_DIALOGO, "estilo.css": CSS_JOGO, "mundo.js": MUNDO_JS, "jogo.js": JOGO_PROJETO } },
      { t: "conf", id: "u5-publicou", x: "Publiquei a minha expedição", xp: 50 },
      { t: "nota", tipo: "curio", titulo: "Próximo nível: 3D", x: "<p>A sua expedição vista de cima está pronta! Nas próximas lições, você entra no 3D, como a Expedição Macacu do Atlas: o relevo real de Cachoeiras de Macacu, com serras e vales, a Lontrilha andando por eles e as gotas com perguntas.</p>" }
    ] }
  ]
});
}
