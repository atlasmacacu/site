// "Não me toque": um personagem por linha, por coluna e por região (cor), sem encostar nem na diagonal.
import { gerar } from "./gerador.js?v=3";
import * as RK from "./ranking.js?v=5";
import { ligar, junta, maiorNoRanking } from "../../assets/js/progresso.js?v=3";

const $ = id => document.getElementById(id);
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// com login ("Quem está jogando?"), cada jogador tem o seu progresso (tablets compartilhados)
const SESS = (() => { try { return JSON.parse(sessionStorage.getItem("atlas_jogador") || "null"); } catch { return null; } })();
const SAVE = "atlasmacacu_naometoque" + (SESS ? "_" + SESS.id : "");

/* ---------- personagens ---------- */
const TEMAS = {
  lontra: { nome: "Lontrilha", q: { parado: 6, festa: 6, erro: 4 } },
  lito: { nome: "Litosfera", q: { parado: 6, festa: 6, erro: 4 } },
  hidro: { nome: "Hidrosfera", q: { parado: 6, festa: 6, erro: 4 } },
  atmo: { nome: "Atmosfera", q: { parado: 6, festa: 6, erro: 4 } },
  piro: { nome: "Pirosfera", q: { parado: 6, festa: 6, erro: 4 } },
  bio: { nome: "Biosfera", q: { parado: 6, festa: 6, erro: 4 } },
  patri: { nome: "Patrimônios" }
};
const CICLO = ["lito", "hidro", "atmo", "piro", "bio", "patri", "lontra"];
const temaDaFase = f => f <= 10 ? "lontra" : CICLO[Math.floor((f - 11) / 10) % CICLO.length];
const tamDaFase = f => f <= 2 ? 4 : f <= 5 ? 5 : f <= 10 ? 6 : f <= 20 ? 7 : f <= 40 ? 8 : f <= 70 ? 9 : 10;
// começo mais fácil, como no Meowdoku: nas 10 primeiras fases já vem um personagem descoberto
const descobertos = f => f <= 10 ? 1 : 0;
// lógica exigida (ver nivelLogica em gerador.js): [técnica mais difícil permitida, mínima exigida]
const logicaDaFase = f => f <= 5 ? [1, 0] : f <= 10 ? [1, 1] : f <= 40 ? [2, 1] : [3, 2];
const CORES = ["#ffb8c6", "#ffd59a", "#fff09a", "#c6ec9f", "#9fe3cf", "#a9d8ff", "#c9c4ff", "#f2b8f0", "#ffc9a8", "#d9e6b0"];

// patrimônios desenhados (com carinha), um por fase
const olhos = `<circle cx="25" cy="40" r="2.6" fill="#24323c"/><circle cx="39" cy="40" r="2.6" fill="#24323c"/><path d="M28 45q4 3.5 8 0" stroke="#24323c" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="21" cy="45" r="2.6" fill="#ff8fa3" opacity=".7"/><circle cx="43" cy="45" r="2.6" fill="#ff8fa3" opacity=".7"/>`;
const ICONES = [
  `<svg viewBox="0 0 64 64"><path d="M8 58V22q4-12 14-10 8-8 20 0 10-2 14 10v36z" fill="#8a8f96" stroke="#24323c" stroke-width="3"/><path d="M20 14h24v44H20z" fill="#5fc0f0" stroke="#24323c" stroke-width="3"/><path d="M26 20v30M32 18v34M38 20v30" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/><path d="M6 24q8-16 26-14 18-2 26 14" fill="#6abf4b" stroke="#24323c" stroke-width="3"/><path d="M14 58q18-8 36 0" fill="#bfe9ff" stroke="#24323c" stroke-width="3"/>${olhos}</svg>`,
  `<svg viewBox="0 0 64 64"><path d="M4 58 26 12q4-6 8 0l26 46z" fill="#7fa36a" stroke="#24323c" stroke-width="3" stroke-linejoin="round"/><path d="M22 20q8 6 18 0l-6-8q-4-5-8 0z" fill="#c7d1d8" stroke="#24323c" stroke-width="3" stroke-linejoin="round"/>${olhos}</svg>`,
  `<svg viewBox="0 0 64 64"><path d="M12 58V30l20-14 20 14v28z" fill="#fff" stroke="#24323c" stroke-width="3" stroke-linejoin="round"/><path d="M26 22V8h12v14" fill="#ffe7a8" stroke="#24323c" stroke-width="3"/><path d="M32 2v6M29 5h6" stroke="#24323c" stroke-width="2.6" stroke-linecap="round"/><path d="M27 58V50a5 5 0 0 1 10 0v8" fill="#6d7fe0" stroke="#24323c" stroke-width="3"/>${olhos}</svg>`,
  `<svg viewBox="0 0 64 64"><path d="M6 30 32 12l26 18z" fill="#e8734f" stroke="#24323c" stroke-width="3" stroke-linejoin="round"/><path d="M10 30h44v28H10z" fill="#ffd66b" stroke="#24323c" stroke-width="3"/><path d="M14 33h8v8h-8zM42 33h8v8h-8z" fill="#7cc6ff" stroke="#24323c" stroke-width="2.4"/><path d="M28 58V49h8v9" fill="#a8683c" stroke="#24323c" stroke-width="2.6"/>${olhos.replace(/cy="40"/g, 'cy="44"').replace("M28 45", "M28 49").replace(/cy="45"/g, 'cy="48"')}</svg>`
];

function sprite(tema, anim, uma = false, k = 0) {
  if (tema === "patri") return `<div class="icone">${ICONES[k % ICONES.length]}</div>`;
  const n = TEMAS[tema].q[anim], d = anim === "parado" ? 0.95 : anim === "festa" ? 0.75 : 0.6;
  return `<div class="sp${uma ? " uma" : ""}" style="--n:${n};--d:${d}s;background-image:url(img/${tema}-${anim}.webp?v=2)"></div>`;
}

/* ---------- som (curtinho, gerado na hora) ---------- */
let AC = null;
function bip(notas, tipo = "triangle", dur = 0.12, vol = 0.18) {
  if (SV.mudo) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    let t = AC.currentTime;
    for (const f of notas) {
      const o = AC.createOscillator(), g = AC.createGain(); o.type = tipo; o.frequency.value = f;
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g).connect(AC.destination); o.start(t); o.stop(t + dur); t += dur * 0.7;
    }
  } catch {}
}
const SOM = { x: () => bip([660], "sine", 0.05, 0.08), certo: () => bip([523, 659, 784], "triangle", 0.11), erro: () => bip([220, 165], "square", 0.16, 0.08), vitoria: () => bip([523, 659, 784, 1047, 784, 1047], "triangle", 0.14), dica: () => bip([880, 1175], "sine", 0.1) };

/* ---------- dados salvos ---------- */
let SV = { fase: 1, nome: "", turma: "", mudo: false, recorde: 0, pontos: 0, dia: null, atual: null, tutorial: false };
try { SV = { ...SV, ...JSON.parse(localStorage.getItem(SAVE) || "{}") }; } catch {}
let PROG = null;   // progresso na conta do Atlas (o mesmo em qualquer aparelho)
const guardar = () => { SV._t = Date.now(); try { localStorage.setItem(SAVE, JSON.stringify(SV)); } catch {} PROG && PROG.salvar(); };
// jogador conectado: nome e turma vêm da conta, e o ranking guarda de qual jogador é cada resultado
const conta = () => window.AtlasConta?.jogador?.() || null;
function lerConta() { const j = conta(); if (j && j.apelido) { SV.nome = String(j.apelido).slice(0, 20); SV.turma = (j.turma ? `${j.turma} – ${j.escola}` : j.escola || "").slice(0, 30); guardar(); } }
addEventListener("atlasjogador", e => { if ((SESS?.id || "") !== (e.detail?.jogador || "")) { if (J && !J.fim) salvarAtual(); location.reload(); } else lerConta(); });

function hojeSP() { const p = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()); return p; }
const numDia = d => Math.round((Date.parse(d + "T12:00:00Z") - Date.parse("2026-01-01T12:00:00Z")) / 864e5);
const fmt = s => { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

/* ---------- dicas de lógica (nos primeiros níveis, uma por nível) ---------- */
const ESTRATEGIAS = [
  "comece pela cor com menos casas.",
  "marque × em volta de cada personagem: ninguém pode encostar nele.",
  "se uma cor cabe inteira numa só linha, o resto dessa linha não pode ter ninguém.",
  "linha, coluna ou cor com uma só casa livre: o personagem vai ali.",
  "se uma linha só tem casas livres de uma cor, o resto dessa cor sai.",
  "antes de colocar, pense: se eu puser aqui, alguma cor fica sem lugar? Se ficar, é ×.",
  "duas cores presas nas mesmas duas linhas ocupam essas linhas: marque × no resto delas."
];

/* ---------- partida ---------- */
let J = null;   // { modo: fase|dia|tutorial, fase, P, N, tema, marcas, vidas, dicas, erros, dicasUsadas, tempo, pontos }
const PEN_ERRO = 20, PEN_DICA = 30;
const TUT_REG = [0, 1, 2, 1, 0, 1, 1, 1, 0, 0, 3, 1, 0, 3, 3, 1], TUT_CORES = [CORES[0], CORES[5], CORES[3], CORES[2]];
const cor = k => (J && J.modo === "tutorial" ? TUT_CORES : CORES)[k % CORES.length];

function novaPartida(modo) {
  const hoje = hojeSP();
  let P, tema = "lontra", fase = SV.fase, chave;
  if (modo === "tutorial") P = { N: 4, regiao: TUT_REG, solucao: [2, 0, 3, 1] }, chave = "tutorial";
  else if (modo === "dia") { const n = numDia(hoje); tema = CICLO[(n % CICLO.length + CICLO.length) % CICLO.length]; P = gerar(8, 900000 + n, 3, 2); chave = "dia2:" + hoje; }
  else { tema = temaDaFase(fase); P = gerar(tamDaFase(fase), fase, ...logicaDaFase(fase)); chave = "fase2:" + fase; }
  const N = P.N;
  J = { modo, fase, dia: hoje, P, N, tema, chave, marcas: Array(N * N).fill(0), vidas: 3, dicas: N >= 8 ? 3 : 2, erros: 0, dicasUsadas: 0, tempo: 0, pontos: 0, ultimoAcerto: 0, hist: [], fim: false, passo: 0, meio: false };
  if (modo === "fase") {
    const r = (n => () => (n = (n * 16807) % 2147483647) / 2147483647)(fase * 7919 + 13), linhas = [...Array(N).keys()];
    for (let k = 0; k < descobertos(fase); k++) { const l = linhas.splice(Math.floor(r() * linhas.length), 1)[0]; J.marcas[l * N + P.solucao[l]] = 2; }
  }
  if (modo !== "tutorial" && SV.atual && SV.atual.chave === chave) Object.assign(J, { marcas: SV.atual.marcas, vidas: SV.atual.vidas, dicas: SV.atual.dicas, erros: SV.atual.erros, dicasUsadas: SV.atual.dicasUsadas, tempo: SV.atual.tempo, pontos: SV.atual.pontos || 0, ultimoAcerto: SV.atual.tempo });
  mostrarJogo();
  if (modo === "tutorial") tutorial(0);
}
function salvarAtual() {
  if (!J || J.fim || J.modo === "tutorial") return;
  SV.atual = { chave: J.chave, marcas: J.marcas, vidas: J.vidas, dicas: J.dicas, erros: J.erros, dicasUsadas: J.dicasUsadas, tempo: J.tempo, pontos: J.pontos }; guardar();
}

/* ---------- desenho ---------- */
function placar(sobe = false) {
  const tut = J.modo === "tutorial", dia = J.modo === "dia";
  $("t-rot-nivel").textContent = tut ? "Tutorial" : dia ? "Desafio" : "Nível";
  $("t-fase").textContent = tut ? "1/1" : dia ? "do dia" : J.fase;
  $("t-pontos").textContent = (dia || tut ? J.pontos : SV.pontos + J.pontos).toLocaleString("pt-BR");
  if (sobe) { const b = $("t-pontos"); b.classList.remove("sobe"); void b.offsetWidth; b.classList.add("sobe"); }
}
function mostrarJogo() {
  $("menu").hidden = true; $("jogo").hidden = false;
  const tut = J.modo === "tutorial";
  $("t-tema").innerHTML = tut ? "" : esc(`${TEMAS[J.tema].nome} · ${J.N} × ${J.N}` + (J.modo === "dia" ? " · " + new Date(J.dia + "T12:00:00").toLocaleDateString("pt-BR") : "")) +
    (J.modo === "fase" && J.fase <= 20 ? `<br><b>Dica de lógica:</b> ${ESTRATEGIAS[(J.fase - 1) % ESTRATEGIAS.length]}` : "");
  const tab = $("tab"); tab.style.setProperty("--N", J.N); tab.classList.remove("venceu"); tab.classList.toggle("tut", tut);
  const { N, P } = J, g = P.regiao;
  tab.innerHTML = "";
  for (let i = 0; i < N * N; i++) {
    const l = (i / N) | 0, c = i % N, d = document.createElement("div");
    d.className = "casa" + (l === 0 || g[i - N] !== g[i] ? " bt" : "") + (c === 0 || g[i - 1] !== g[i] ? " bl" : "") + (l === N - 1 ? " bb" : "") + (c === N - 1 ? " br" : "");
    d.style.setProperty("--c", cor(g[i])); d.style.setProperty("--k", l + c); d.dataset.i = i;
    tab.appendChild(d);
  }
  for (let i = 0; i < N * N; i++) pintar(i);
  $("vidas").style.visibility = tut ? "hidden" : "visible";
  vidas(); ferramentas(); regioesCheias(); placar(); relogio();
}
function pintar(i, efeito = "") {
  const d = $("tab").children[i], m = J.marcas[i];
  if (m === 0) d.innerHTML = "";
  else if (m === 1) d.innerHTML = `<i class="x"></i>`;
  else if (m === 3) d.innerHTML = `<i class="x erro"></i>`;
  else if (m === 2) {
    d.innerHTML = `<div class="peca${efeito ? " entra" : ""}">${sprite(J.tema, efeito === "festa" ? "festa" : "parado", efeito === "festa", (J.fase + J.P.regiao[i]))}</div>`;
    if (efeito === "festa" && J.tema !== "patri") setTimeout(() => { if (J.marcas[i] === 2 && !J.fim) { const pc = d.querySelector(".peca"); if (pc) pc.innerHTML = sprite(J.tema, "parado"); } }, 800);
  }
}
function vidas(perdeu = false) {
  $("vidas").innerHTML = [0, 1, 2].map(k => `<i class="coracao${k >= J.vidas ? " vazio" : ""}${perdeu && k === J.vidas ? " perde" : ""}"></i>`).join("");
}
function ferramentas() {
  $("n-dica").textContent = J.dicas; $("b-dica").disabled = !J.dicas || J.fim || (J.modo === "tutorial" && J.passo < 4);
  $("b-desfaz").disabled = !J.hist.length || J.fim; $("b-limpa").disabled = J.fim || J.modo === "tutorial";
}
function regioesCheias() {
  const { N, P } = J, tem = new Set();
  for (let i = 0; i < N * N; i++) if (J.marcas[i] === 2) tem.add(P.regiao[i]);
  [...$("tab").children].forEach((d, i) => d.classList.toggle("cheia-regiao", tem.has(P.regiao[i])));
  $("progresso").innerHTML = [...Array(N).keys()].map(k => `<span class="${tem.has(k) ? "ok" : ""}" style="--c:${cor(k)}"></span>`).join("");
}
function aviso(txt) { const a = $("aviso"); a.hidden = false; a.textContent = txt; a.style.animation = "none"; void a.offsetWidth; a.style.animation = ""; clearTimeout(aviso.t); aviso.t = setTimeout(() => a.hidden = true, 1400); }
function maisPontos(i, n) {
  const d = $("tab").children[i], r = d.getBoundingClientRect(), cx = $("tab").parentElement.getBoundingClientRect();
  const m = document.createElement("div"); m.className = "mais"; m.textContent = "+" + n;
  m.style.left = (r.left - cx.left + r.width / 2) + "px"; m.style.top = (r.top - cx.top + r.height / 2) + "px";
  $("tab").parentElement.appendChild(m); setTimeout(() => m.remove(), 1000);
}

/* ---------- relógio ---------- */
let tique = null, ultimo = 0;
function relogio() {
  clearInterval(tique); ultimo = performance.now();
  const mostra = () => { $("relogio").textContent = fmt(J.tempo + (J.modo === "dia" ? J.erros * PEN_ERRO + J.dicasUsadas * PEN_DICA : 0)); };
  mostra();
  tique = setInterval(() => {
    const agora = performance.now();
    if (!J.fim && !document.hidden && !$("jogo").hidden && $("janela").hidden) J.tempo += (agora - ultimo) / 1000;
    ultimo = agora; mostra();
  }, 250);
}
setInterval(() => { if (J && !J.fim) salvarAtual(); }, 3000);
addEventListener("pagehide", () => J && salvarAtual());

/* ---------- jogadas ---------- */
const ELOGIOS = ["Boa!", "Isso!", "Muito bem!", "Arrasou!", "Show!", "Uau!"];
function marcarX(i) { if (J.marcas[i] !== 0 || !podeTocar(i)) return false; J.marcas[i] = 1; pintar(i); return true; }
function colocar(i, porDica = false) {
  const { N, P } = J, l = (i / N) | 0, c = i % N, d = $("tab").children[i];
  if (P.solucao[l] === c) {
    J.marcas[i] = 2; pintar(i, "festa"); SOM.certo(); d.classList.remove("brilha"); void d.offsetWidth; d.classList.add("brilha");
    if (!porDica && J.modo !== "tutorial") {
      const s = J.tempo - J.ultimoAcerto, pts = 30 * N + Math.max(0, Math.round(250 - 5 * s));
      J.pontos += pts; maisPontos(i, pts); placar(true);
    }
    J.ultimoAcerto = J.tempo;
    regioesCheias();
    const feitos = J.marcas.filter(m => m === 2).length;
    if (feitos === N) { if (J.modo === "tutorial") tutorialFim(); else vitoria(); }
    else if (!J.meio && feitos >= N / 2) { J.meio = true; aviso("Metade feita!"); }
    else if (!porDica && Math.random() < 0.45) aviso(ELOGIOS[Math.floor(Math.random() * ELOGIOS.length)]);
  } else {
    SOM.erro(); if (navigator.vibrate) navigator.vibrate(80);
    if (J.modo === "tutorial") {
      J.marcas[i] = 1; d.innerHTML = `<div class="peca">${sprite(J.tema, "erro", true)}</div>`; d.classList.remove("treme"); void d.offsetWidth; d.classList.add("treme");
      aviso(colunaOuLinhaOcupada(i) ? "Aí não: já tem alguém na linha, coluna ou cor!" : "Aí não! Procure outra casa."); setTimeout(() => pintar(i), 750);
    } else {
      J.vidas--; J.erros++; vidas(true); J.marcas[i] = 3;
      d.innerHTML = `<div class="peca">${sprite(J.tema, "erro", true, J.fase)}</div>`; d.classList.remove("treme"); void d.offsetWidth; d.classList.add("treme");
      setTimeout(() => { if (J.marcas[i] === 3) pintar(i); }, 750);
      if (J.vidas <= 0) setTimeout(derrota, 800);
    }
  }
  salvarAtual(); ferramentas(); if (J.modo === "tutorial") tutorialConfere();
}
function colunaOuLinhaOcupada(i) {
  const { N, P } = J, l = (i / N) | 0, c = i % N;
  return J.marcas.some((m, k) => m === 2 && (((k / N) | 0) === l || k % N === c || P.regiao[k] === P.regiao[i] || viz8(N, i).includes(k)));
}
const viz8 = (N, i) => { const l = (i / N) | 0, c = i % N, v = []; for (let dl = -1; dl <= 1; dl++) for (let dc = -1; dc <= 1; dc++) { if (!dl && !dc) continue; const a = l + dl, b = c + dc; if (a >= 0 && b >= 0 && a < N && b < N) v.push(a * N + b); } return v; };

// toque: vazio → ×, × → vazio (para corrigir); toque duplo → personagem.
// Arrastar a partir de uma casa vazia marca × nas vazias; a partir de um ×, apaga os × por onde passar.
let arrasto = null, ultimoToque = { i: -1, t: 0 };
const DUPLO = 450;
const casaDoPonto = (x, y) => { const el = document.elementFromPoint(x, y); const c = el && el.closest && el.closest(".casa"); return c ? +c.dataset.i : -1; };
function tirarX(i) { if (J.marcas[i] !== 1 || !podeTocar(i)) return false; J.marcas[i] = 0; pintar(i); return true; }
$("tab").addEventListener("pointerdown", e => {
  if (!J || J.fim) return; const i = casaDoPonto(e.clientX, e.clientY); if (i < 0) return;
  e.preventDefault(); $("tab").setPointerCapture?.(e.pointerId);
  const m = J.marcas[i], agora = performance.now();
  arrasto = null;
  if (!podeTocar(i)) return;
  const duplo = ultimoToque.i === i && agora - ultimoToque.t < DUPLO;
  if (duplo && (m === 0 || m === 1) && podeColocar(i)) {
    ultimoToque = { i: -1, t: 0 };
    J.hist = J.hist.filter(h => !h.lote.includes(i)); J.marcas[i] = 0; colocar(i); return;
  }
  ultimoToque = { i, t: agora };
  if (m === 0) { marcarX(i); SOM.x(); arrasto = { lote: [i], tipo: "x" }; }
  else if (m === 1) { tirarX(i); SOM.x(); arrasto = { lote: [i], tipo: "tira" }; }
  if (J.modo === "tutorial") tutorialConfere();
});
$("tab").addEventListener("pointermove", e => {
  if (!arrasto) return; const i = casaDoPonto(e.clientX, e.clientY);
  if (i < 0 || arrasto.lote.includes(i)) return;
  if (arrasto.tipo === "x" ? marcarX(i) : tirarX(i)) { arrasto.lote.push(i); SOM.x(); ultimoToque = { i: -1, t: 0 }; if (J.modo === "tutorial") tutorialConfere(); }
});
const soltar = () => { if (arrasto) { J.hist.push({ lote: arrasto.lote, tipo: arrasto.tipo }); arrasto = null; salvarAtual(); ferramentas(); } };
$("tab").addEventListener("pointerup", soltar); $("tab").addEventListener("pointercancel", soltar);

$("b-desfaz").onclick = () => {
  const h = J.hist.pop(); if (!h) return;
  if (h.tipo === "x") h.lote.forEach(i => { if (J.marcas[i] === 1) { J.marcas[i] = 0; pintar(i); } });
  else if (h.tipo === "tira") h.lote.forEach(i => { if (J.marcas[i] === 0) { J.marcas[i] = 1; pintar(i); } });
  ferramentas(); salvarAtual(); if (J.modo === "tutorial") tutorialConfere();
};
$("b-limpa").onclick = () => {
  if (J.fim) return;
  J.marcas.forEach((m, i) => { if (m === 1) { J.marcas[i] = 0; pintar(i); } });
  J.hist = []; ferramentas(); salvarAtual();
};
$("b-dica").onclick = () => {
  if (!J.dicas || J.fim) return;
  const { N, P } = J, livres = [];
  for (let l = 0; l < N; l++) { const i = l * N + P.solucao[l]; if (J.marcas[i] !== 2) livres.push(i); }
  if (!livres.length) return;
  J.dicas--; J.dicasUsadas++; SOM.dica();
  const i = livres[Math.floor(Math.random() * livres.length)]; J.marcas[i] = 0; colocar(i, true);
};

/* ---------- tutorial guiado (como no Meowdoku) ---------- */
const TUT = [
  { alvo: [2], msg: "Toque <b>duas vezes</b>, rapidinho, nesta casa para colocar a Lontrilha.", feito: () => J.marcas[2] === 2 },
  { alvo: [0, 1, 3, 6, 10, 14], msg: "Ótimo! Na mesma <b>linha</b> e na mesma <b>coluna</b> não pode ter outro personagem. Toque nas casas destacadas para marcar <b>×</b>. Marcou errado? Toque no × de novo para apagar.", feito: () => [0, 1, 3, 6, 10, 14].every(i => J.marcas[i] === 1) },
  { alvo: [5, 7], arrasta: [5, 7], msg: "Eles também <b>não podem se tocar</b>, nem na diagonal. <b>Arraste o dedo</b> pelas casas destacadas para marcar várias de uma vez.", feito: () => J.marcas[5] === 1 && J.marcas[7] === 1 },
  { alvo: [4], msg: "Na 2ª linha só sobrou <b>esta casa</b>. Toque duas vezes para colocar a Lontrilha.", feito: () => J.marcas[4] === 2 },
  { alvo: null, msg: "Agora é com você! Cada <b>cor</b> também só tem um personagem. Marque <b>×</b> onde não pode ter ninguém e encontre os dois últimos. Travou? Use a <b>Dica</b>." }
];
const podeTocar = i => J.modo !== "tutorial" || J.passo >= 4 || TUT[J.passo].alvo.includes(i);
const podeColocar = i => J.modo !== "tutorial" || J.passo >= 4 || J.passo === 0 || J.passo === 3;
function tutorial(n) {
  J.passo = n; const p = TUT[n], tab = $("tab");
  [...tab.children].forEach((d, i) => { const alvo = p.alvo ? p.alvo.includes(i) && J.marcas[i] === 0 : true; d.classList.toggle("alvo", alvo); d.classList.toggle("pisca", !!p.alvo && alvo); });
  if (!p.alvo) tab.classList.remove("tut");
  const b = $("tut-balao"); b.hidden = false; b.innerHTML = p.msg;
  const r = tab.getBoundingClientRect(); b.style.top = (r.bottom + 14) + "px";
  const mao = $("tut-mao");
  if (p.alvo) {
    const i0 = (p.arrasta || p.alvo).find(i => J.marcas[i] === 0) ?? p.alvo[0], c = tab.children[i0].getBoundingClientRect();
    mao.hidden = false; mao.style.left = (c.left + c.width * 0.45) + "px"; mao.style.top = (c.top + c.height * 0.45) + "px";
    mao.classList.toggle("arrasta", !!p.arrasta);
    if (p.arrasta) { const c2 = tab.children[p.arrasta[1]].getBoundingClientRect(); mao.style.setProperty("--dx", (c2.left - c.left) + "px"); mao.style.setProperty("--dy", "0px"); }
  } else mao.hidden = true;
  ferramentas();
}
function tutorialConfere() {
  if (J.modo !== "tutorial" || J.passo >= 4) return;
  const p = TUT[J.passo];
  if (p.feito()) setTimeout(() => tutorial(J.passo + 1), 350);
  else tutorial(J.passo);   // atualiza destaques e a mãozinha
}
function tutorialFim() {
  J.fim = true; $("tut-mao").hidden = true; SOM.vitoria(); confete(); $("tab").classList.add("venceu");
  [...$("tab").children].forEach((d, i) => { if (J.marcas[i] === 2) d.querySelector(".peca").innerHTML = sprite(J.tema, "festa"); });
  SV.tutorial = true; guardar();
  const b = $("tut-balao"); b.innerHTML = `<b>Excelente!</b> Você já sabe as regras.<button type="button" class="btn grande" id="tut-ok">Começar a jogar</button>`;
  b.querySelector("#tut-ok").onclick = () => { fecharTutorial(); novaPartida("fase"); };
}
function fecharTutorial() { $("tut-balao").hidden = true; $("tut-mao").hidden = true; $("tab").classList.remove("tut"); }
addEventListener("resize", () => { if (J && J.modo === "tutorial" && !J.fim) tutorial(J.passo); });

/* ---------- fim de partida ---------- */
function confete() {
  const c = document.createElement("div"); c.className = "confete";
  const cores = ["#ff6f91", "#ffd166", "#4caf50", "#5fc0f0", "#c9c4ff", "#ff8a3d"];
  c.innerHTML = [...Array(46)].map(() => `<i style="left:${Math.random() * 100}%;background:${cores[Math.floor(Math.random() * cores.length)]};--t:${1.6 + Math.random() * 1.6}s;--x:${(Math.random() - .5) * 160}px;--r:${Math.random() * 720}deg;animation-delay:${Math.random() * .5}s"></i>`).join("");
  document.body.appendChild(c); setTimeout(() => c.remove(), 3800);
}
function janela(html) { $("jan-corpo").innerHTML = html; $("janela").hidden = false; return $("jan-corpo"); }
const fechar = () => { $("janela").hidden = true; };
$("janela").addEventListener("click", e => { if (e.target.id === "janela" && !J?.fim) fechar(); });

async function vitoria() {
  J.fim = true; SOM.vitoria(); confete(); ferramentas();
  const tab = $("tab"); tab.classList.add("venceu");
  [...tab.children].forEach((d, i) => { if (J.marcas[i] === 2) d.querySelector(".peca").innerHTML = sprite(J.tema, "festa", false, J.fase + J.P.regiao[i]); });
  const bonus = 50 * J.N + 40 * J.vidas; J.pontos += bonus; placar(true);
  const tempo = J.tempo + (J.modo === "dia" ? J.erros * PEN_ERRO + J.dicasUsadas * PEN_DICA : 0);
  SV.atual = null;
  let titulo, extra = "";
  if (J.modo === "dia") {
    const primeiro = !(SV.dia && SV.dia.dia === J.dia && SV.dia.feito);
    if (primeiro) SV.dia = { dia: J.dia, feito: true, tempo, erros: J.erros };
    titulo = "Desafio do dia completo!";
    extra = primeiro ? `<p>Seu tempo entra no ranking de hoje (cada erro soma ${PEN_ERRO}s e cada dica, ${PEN_DICA}s).</p>` : `<p>Você já tinha feito o desafio de hoje. Vale o primeiro tempo: <b>${fmt(SV.dia.tempo)}</b>.</p>`;
    if (primeiro) J.envio = { modo: "dia", dia: J.dia, tempo, erros: J.erros, pontos: J.pontos };
  } else {
    titulo = `Nível ${J.fase} completo!`;
    SV.pontos = (SV.pontos || 0) + J.pontos; SV.recorde = Math.max(SV.recorde || 0, J.fase); SV.fase = J.fase + 1;
    J.envio = { modo: "fase", fase: J.fase, tempo: J.tempo, erros: J.erros, pontos: SV.pontos };
    const prox = temaDaFase(SV.fase); if (prox !== J.tema) extra = `<p>No próximo nível chega ${prox === "patri" ? "a turma dos <b>Patrimônios</b>" : `a <b>${TEMAS[prox].nome}</b>`}!</p>`;
    if (tamDaFase(SV.fase) > J.N) extra += `<p>O tabuleiro cresce: <b>${tamDaFase(SV.fase)} × ${tamDaFase(SV.fase)}</b>.</p>`;
  }
  guardar();
  lerConta(); const enviou = SV.nome ? await enviar() : false;
  setTimeout(() => {
    const t = J.tema === "patri" ? "lontra" : J.tema;
    const o = janela(`<div class="festa">${sprite(t, "festa")}${sprite(t === "lontra" ? "hidro" : "lontra", "festa")}</div><h2>${titulo}</h2>
      <div class="placar"><div><b>+${J.pontos.toLocaleString("pt-BR")}</b><small>pontos</small></div><div><b>${fmt(tempo)}</b><small>tempo</small></div><div><b>${J.erros}</b><small>erros</small></div></div>
      <p><small>Bônus do nível: +${bonus} (${J.vidas} ${J.vidas === 1 ? "coração sobrando" : "corações sobrando"})</small></p>${extra}
      ${J.envio ? (SV.nome ? `<p><small>${enviou ? "Resultado enviado para o ranking." : "Resultado guardado neste aparelho."}</small></p>` : `<p><small>Coloque seu nome para entrar no ranking:</small></p><div class="ident"><input id="v-nome" maxlength="20" placeholder="Seu nome"><input id="v-turma" maxlength="30" placeholder="Turma (opcional)"><button type="button" id="v-ok">Enviar</button></div>`) : ""}
      ${J.modo === "fase" ? `<button type="button" class="btn grande" id="v-prox">Próximo nível</button>` : `<button type="button" class="btn dia" id="v-rank">Ver ranking de hoje</button>`}
      <button type="button" class="fecha" id="v-menu">Voltar ao menu</button>`);
    o.querySelector("#v-ok")?.addEventListener("click", async () => {
      const n = o.querySelector("#v-nome").value.trim(); if (!n) return o.querySelector("#v-nome").focus();
      SV.nome = n; SV.turma = o.querySelector("#v-turma").value.trim(); guardar();
      const ok = await enviar(); o.querySelector(".ident").outerHTML = `<p><small>${ok ? "Resultado enviado para o ranking." : "Resultado guardado neste aparelho."}</small></p>`;
    });
    o.querySelector("#v-prox")?.addEventListener("click", () => { fechar(); novaPartida("fase"); });
    o.querySelector("#v-rank")?.addEventListener("click", () => ranking("dia"));
    o.querySelector("#v-menu").addEventListener("click", () => { fechar(); menu(); });
  }, 1100);
}
async function enviar() {
  lerConta();
  if (!J.envio || !SV.nome) return false;
  const r = { ...J.envio, nome: SV.nome, turma: SV.turma }; J.envio = null;
  try { return await RK.salvar(r); } catch { return false; }
}
function derrota() {
  J.fim = true; SV.atual = null; guardar(); ferramentas();
  const t = J.tema === "patri" ? "lontra" : J.tema;
  const o = janela(`<div class="festa">${sprite(t, "erro")}</div><h2>Ah, não!</h2><p>Acabaram os corações e os pontos deste nível não contam. Cada personagem tem um só lugar certo: use o × para ir descartando casas antes de arriscar.</p>
    ${J.modo === "dia" ? `<p><small>No desafio do dia, o tempo e os erros continuam contando.</small></p>` : ""}
    <button type="button" class="btn grande" id="d-de-novo">Tentar de novo</button><button type="button" class="fecha" id="d-menu">Voltar ao menu</button>`);
  o.querySelector("#d-de-novo").onclick = () => {
    fechar();
    if (J.modo === "dia") { const e = J.erros, tp = J.tempo, du = J.dicasUsadas; novaPartida("dia"); Object.assign(J, { erros: e, tempo: tp, dicasUsadas: du }); relogio(); }
    else novaPartida("fase");
  };
  o.querySelector("#d-menu").onclick = () => { fechar(); menu(); };
}

/* ---------- ranking ---------- */
async function ranking(aba = "geral") {
  const o = janela(`<h2>Ranking</h2><div class="abas"><button type="button" data-aba="geral">Geral</button><button type="button" data-aba="dia">Hoje</button></div>
    <p id="r-exp"><small></small></p><div id="r-lista">Carregando…</div>
    ${conta() ? `<p><small>Jogando como <b>${esc(conta().apelido)}</b>${SV.turma ? " · " + esc(SV.turma) : ""}</small></p>` : `<div class="ident"><input id="r-nome" maxlength="20" placeholder="Seu nome" value="${esc(SV.nome)}"><input id="r-turma" maxlength="30" placeholder="Turma (opcional)" value="${esc(SV.turma)}"><button type="button" id="r-ok">Salvar</button></div>`}
    <button type="button" class="fecha" id="r-fecha">Fechar</button>`);
  o.querySelector("#r-fecha").onclick = () => { fechar(); if (J?.fim && !$("jogo").hidden) menu(); };
  if (o.querySelector("#r-ok")) o.querySelector("#r-ok").onclick = () => { SV.nome = o.querySelector("#r-nome").value.trim(); SV.turma = o.querySelector("#r-turma").value.trim(); guardar(); mostra(aba); };
  const mostra = async a => {
    aba = a; o.querySelectorAll("[data-aba]").forEach(b => b.classList.toggle("sel", b.dataset.aba === a));
    o.querySelector("#r-exp small").textContent = a === "geral" ? "Pontuação total de cada pessoa (somando todos os níveis)." : "Melhor tempo no desafio de hoje (com as penalidades).";
    const lista = o.querySelector("#r-lista"); lista.textContent = "Carregando…";
    let l = []; try { l = a === "geral" ? await RK.geral() : await RK.doDia(hojeSP()); } catch {}
    const eu = r => conta() ? r.jogador === conta().id : r.nome === SV.nome && r.turma === SV.turma;
    lista.innerHTML = l.length ? `<ol class="rank">${l.slice(0, 50).map((r, i) => `<li class="${eu(r) ? "eu" : ""}"><b>${i + 1}</b><span>${esc(r.nome)}<small>${r.turma ? esc(r.turma) + " · " : ""}${a === "geral" ? "nível " + r.fase : (r.erros || 0) + " erro(s)"}</small></span><em>${a === "geral" ? (r.pontos || 0).toLocaleString("pt-BR") : fmt(r.tempo)}</em></li>`).join("")}</ol>`
      : `<p>Ninguém ${a === "geral" ? "pontuou" : "fez o desafio de hoje"} ainda. Seja o primeiro!</p>`;
  };
  o.querySelectorAll("[data-aba]").forEach(b => b.onclick = () => mostra(b.dataset.aba));
  mostra(aba);
}

/* ---------- menu ---------- */
function menu() {
  if (J && !J.fim) salvarAtual();
  lerConta();
  fecharTutorial();
  clearInterval(tique); $("jogo").hidden = true; $("menu").hidden = false;
  $("b-fase").textContent = "nível " + SV.fase;
  const feito = SV.dia && SV.dia.dia === hojeSP() && SV.dia.feito;
  $("b-dia-st").textContent = feito ? "feito · " + fmt(SV.dia.tempo) : "8 × 8";
  $("desfile").innerHTML = ["lito", "hidro", "atmo", "lontra", "piro", "bio"].map(t => sprite(t, "parado")).join("");
  $("b-som").classList.toggle("mudo", !!SV.mudo);
}
$("b-jogar").onclick = () => novaPartida(SV.tutorial ? "fase" : "tutorial");
$("b-dia").onclick = () => novaPartida(SV.tutorial ? "dia" : "tutorial");
$("b-rank").onclick = () => ranking("geral");
$("b-como").onclick = () => novaPartida("tutorial");
$("b-voltar").onclick = menu;
$("b-som").onclick = () => { SV.mudo = !SV.mudo; guardar(); $("b-som").classList.toggle("mudo", SV.mudo); };
menu();
// junta o "desafio do dia" dos dois aparelhos: o mesmo dia fica com o resultado feito (e o menor tempo); dias diferentes, o mais novo
const juntaDia = (a, b) => { if (!a) return b || null; if (!b) return a; if (a.dia !== b.dia) return a.dia > b.dia ? a : b; if (!!a.feito !== !!b.feito && ("feito" in a || "feito" in b)) return a.feito ? a : b; return (+a.tempo || 1e9) <= (+b.tempo || 1e9) ? a : b; };
PROG = ligar({ jogo: "naometoque",
  ler: () => { const { nome, turma, mudo, ...r } = SV; return r; },
  juntar: (a, b) => { const [n, o] = junta.recente(a, b), r = { ...o, ...n };
    r.fase = junta.max(a.fase, b.fase); r.recorde = junta.max(a.recorde, b.recorde); r.pontos = junta.max(a.pontos, b.pontos); r.tutorial = junta.ou(a.tutorial, b.tutorial);
    r.dia = juntaDia(a.dia, b.dia); r.atual = n.fase === r.fase ? n.atual : o.fase === r.fase ? o.atual : null; r._t = junta.max(a._t, b._t); return r; },
  aplicar: e => { SV = { ...SV, ...e }; try { localStorage.setItem(SAVE, JSON.stringify(SV)); } catch {} if ((!J || J.fim) && !$("menu").hidden) menu(); } });
// rede de segurança: o nível nunca fica abaixo do maior nível já registrado no ranking por este jogador
(async () => {
  for (let k = 0; k < 60 && !conta(); k++) await new Promise(r => setTimeout(r, 500));
  const j = conta(); if (!j || j.id !== SESS?.id) return;
  const m = await maiorNoRanking("ranking_naometoque", "fase");
  if (m && m + 1 > (+SV.fase || 1)) {
    SV.fase = m + 1; SV.recorde = Math.max(+SV.recorde || 0, m); SV.atual = null; guardar();
    if ((!J || J.fim) && !$("menu").hidden) menu();
  }
})();
