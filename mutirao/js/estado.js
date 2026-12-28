// ===== MUTIRÃO MACACU · ESTADO DO JOGADOR, MOCHILA, AVISOS E GRAVAÇÃO =====
import { ITENS } from "./itens.js";
import { W } from "./motor.js";

export const $ = s => document.querySelector(s);
export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const Q = new URLSearchParams(location.search);

export const G = {
  rede: null, cod: "", base: "", host: false, info: null,
  eu: { x: 0, y: 0, z: 0, vy: 0, yaw: 0, pitch: -0.15, noChao: false, nadando: false, agir: 0 },
  vida: { energia: 100, agua: 100, animo: 100 },
  inv: {}, origem: {}, moedas: 6, barra: [], sel: 0, rot: 0,
  desc: { loc: {}, topo: {}, placa: {}, pat: {}, amostra: {}, fauna: {}, causo: {}, rio: {}, receita: {} },
  missoes: {}, cont: { blocos: 0, mudasRio: 0, fogos: 0, cortesNativas: 0, comeu: [], altMax: 0, camadas: {}, andou: 0, quebrou: 0, colheu: 0, frutas: 0, lixo: 0, armadilhas: 0, mosquitos: 0, conversas: {}, soloBom: 0, fotos: 0, viagens: 0, nativas: 0 },
  esferas: {}, esferaAtiva: "", casa: null, nome: "", avatar: null, cam3: false, camModo: 0, correr: false,
  saude: 10, vidas: 3, oxig: 10, veneno: 0, repelente: 0, flags: {}, residencia: "", roca: null, frutas: {}, log: [],
  cfg: { sens: 1, minimapa: true, musica: 0.35, amb: 0.6 },
  outros: new Map(), pausa: true, jogando: false, carta: null,
};

// ---------- mochila ----------
export const CAP = 80;
export function peso() { let p = 0; for (const k in G.inv) p += (ITENS[k] ? ITENS[k].p : 0) * G.inv[k]; return p; }
export const tem = (id, n = 1) => (G.inv[id] || 0) >= n;
export function dar(id, n = 1, origem) {
  if (!ITENS[id] || n <= 0) return false;
  G.inv[id] = (G.inv[id] || 0) + n;
  if (origem) { G.origem[id] = G.origem[id] || {}; G.origem[id][origem] = (G.origem[id][origem] || 0) + n; }
  if (!G.barra.includes(id) && G.barra.length < 9 && (["ferr", "bloco", "obj", "semente", "comida"].includes(ITENS[id].t) || ["terra", "areia", "argila", "pedra", "madeira"].includes(id))) G.barra.push(id);
  window.dispatchEvent(new Event("mm-inv")); return true;
}
export function tirar(id, n = 1) {
  if (!tem(id, n)) return false; G.inv[id] -= n;
  if (G.inv[id] <= 0) { delete G.inv[id]; delete G.origem[id]; const i = G.barra.indexOf(id); if (i >= 0 && !["pa", "enxada", "machado", "picareta", "martelo", "balde", "camera", "peneira"].includes(id)) G.barra.splice(i, 1); }
  window.dispatchEvent(new Event("mm-inv")); return true;
}
export const itemSel = () => G.barra[G.sel] && tem(G.barra[G.sel]) ? G.barra[G.sel] : null;

// ---------- avisos ----------
// Três lugares, para não atrapalhar o jogo: título discreto no alto (chegada a um lugar), alertas curtos abaixo da
// bússola (o que pede ação) e o registro no canto (informações), que fica guardado no caderno.
const sumir = (d, seg) => setTimeout(() => { d.classList.add("some"); setTimeout(() => d.remove(), 600); }, seg * 1000);
// no celular não existe tecla E: as dicas falam do botão Usar
export function tecla(t) {
  if (!t || typeof document === "undefined" || !document.body.classList.contains("toque")) return t;
  return String(t).replace(/(^|[\s>(·])E: /g, "$1Usar: ").replace(/\b([Uu]se|[Uu]sar|[Aa]perte) E\b/g, (m, v) => `${/^[Uu]sar/.test(v) ? v[0] + "sar" : v[0] + "se"} o botão Usar`).replace(/\bE mexer e conversar/g, "botão Usar mexe e conversa");
}
export function aviso(txt, tipo = "", seg = 4) {
  txt = tecla(txt);
  if (tipo !== "titulo" && txt) { G.log.push({ t: Date.now(), txt, tipo }); if (G.log.length > 80) G.log.shift(); }
  if (tipo === "titulo") { const el = $("#titulo"); if (!el) return; el.innerHTML = txt; el.classList.remove("some"); el.hidden = false; clearTimeout(el._t); el._t = setTimeout(() => el.classList.add("some"), seg * 1000); return; }
  if (tipo === "alerta") { const box = $("#alertas"); if (!box) return; const d = document.createElement("div"); d.className = "alerta"; d.innerHTML = txt; box.prepend(d); while (box.children.length > 2) box.lastChild.remove(); sumir(d, Math.min(seg, 6)); return; }
  const box = $("#registro"); if (!box) return;
  const d = document.createElement("div"); d.className = "reg " + tipo; d.innerHTML = txt; box.appendChild(d);
  while (box.children.length > 5) box.firstChild.remove(); sumir(d, Math.max(3, seg));
}
// falas da Lontrilha e dos moradores: um balão no canto, com o rosto de quem fala
let filaFala = [], falando = false;
export function fala(quem, txt, seg = 6, retrato = "lontrilha") {
  G.log.push({ t: Date.now(), txt: `<b>${quem}:</b> ${txt}`, tipo: "fala" }); if (G.log.length > 80) G.log.shift();
  txt = tecla(txt);
  // avisos de missão envelhecem: um "Próxima missão" ou "Capítulo" novo tira da fila os anteriores que ainda não apareceram
  // (quando várias missões se cumprem de uma vez, a Lontrilha não fica repetindo missões que já passaram)
  const prox = /Próxima missão:/, cap = /<b>Capítulo \d/, novo = prox.test(txt) ? prox : cap.test(txt) ? cap : null;
  if (novo) for (let i = filaFala.length - 1; i >= 0; i--) if (prox.test(filaFala[i].txt) || (novo === cap && cap.test(filaFala[i].txt))) filaFala.splice(i, 1);
  filaFala.push({ quem, txt, seg, retrato }); if (!falando) proxFala();
}
function proxFala() {
  const el = $("#fala"), f = filaFala.shift(); if (!el || !f) { falando = false; if (el) el.hidden = true; return; }
  falando = true; el.hidden = false; el.className = "fala r-" + f.retrato;
  el.innerHTML = `<div class="ret"></div><div class="tx"><b>${f.quem}</b>${f.txt}</div><button class="ok" aria-label="Fechar">›</button>`;
  el.querySelector(".ok").onclick = () => { clearTimeout(el._t); proxFala(); };
  clearTimeout(el._t); el._t = setTimeout(proxFala, f.seg * 1000);
}
export function toast(txt, seg = 4) { const el = $("#toast"); if (!el) return; el.innerHTML = txt; el.hidden = false; el.classList.remove("some"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.add("some"), seg * 1000); }
// ---------- sons simples (sintetizados) ----------
let ac = null;
export function som(tipo) {
  try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); } catch { return; }
  const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.connect(g); g.connect(ac.destination);
  const S = { cavar: [140, 70, "triangle", 0.12], colocar: [320, 260, "square", 0.06], pegar: [520, 880, "sine", 0.09], ok: [660, 990, "sine", 0.12], erro: [220, 160, "sawtooth", 0.08], comer: [300, 420, "triangle", 0.1], agua: [600, 300, "sine", 0.1], alerta: [880, 660, "square", 0.25], corte: [200, 120, "sawtooth", 0.07], mag: [440, 1320, "sine", 0.3] }[tipo] || [440, 440, "sine", 0.05];
  o.type = S[2]; o.frequency.setValueAtTime(S[0], t); o.frequency.exponentialRampToValueAtTime(S[1], t + S[3]);
  g.gain.setValueAtTime(0.08, t); g.gain.exponentialRampToValueAtTime(0.001, t + S[3] + 0.05); o.start(t); o.stop(t + S[3] + 0.06);
}

// ---------- gravar progresso pessoal (por mundo) ----------
// cada jogador de "Quem está jogando?" tem o próprio progresso neste aparelho (tablets da escola)
const prefJog = () => { try { const j = window.AtlasConta?.jogador?.(); return j && j.id ? j.id + "_" : ""; } catch { return ""; } };
const chaveEu = () => "mm_eu2_" + prefJog() + (G.cod || "SOLO");
export function salvarEu() {
  if (!G.jogando) return;
  const fr = Object.fromEntries(Object.entries(G.frutas).filter(([, t]) => Date.now() - t < 600000).slice(-200));
  try { localStorage.setItem(chaveEu(), JSON.stringify({ v: 2, x: G.eu.x, y: G.eu.y, z: G.eu.z, yaw: G.eu.yaw, vida: G.vida, inv: G.inv, origem: G.origem, moedas: G.moedas, barra: G.barra, desc: G.desc, missoes: G.missoes, cont: G.cont, esferas: G.esferas, esferaAtiva: G.esferaAtiva, casa: G.casa,
    saude: G.saude, vidas: G.vidas, veneno: G.veneno, flags: G.flags, residencia: G.residencia, roca: G.roca, frutas: fr, log: G.log.slice(-30), obra: G.obra, t: Date.now() })); } catch (e) { console.warn("salvar", e); }
  try { window.dispatchEvent(new Event("mm-salvou")); } catch {}
}
export function carregarEu() { try { return JSON.parse(localStorage.getItem(chaveEu()) || "null"); } catch { return null; } }
export function salvarPerfil() { try { localStorage.setItem("mm_perfil", JSON.stringify({ nome: G.nome, avatar: G.avatar, cfg: G.cfg })); } catch {} }
export function carregarPerfil() { try { return JSON.parse(localStorage.getItem("mm_perfil") || "null"); } catch { return null; } }

// ---------- escrever no mundo compartilhado ----------
export const caminho = c => G.base + "/" + c;
export function mundoSet(c, v) { if (!G.rede) return; G.rede.set(caminho(c), v == null ? null : v).catch(e => { console.warn(e); aviso("Não foi possível salvar no mundo online. Confira a internet.", "alerta"); }); }

// ---------- índices da bacia (calculados do mundo compartilhado) ----------
export function indicesBacia() {
  let cortNat = 0, mudas = 0, mudasGrandes = 0, culturas = 0, feijao = 0, nus = 0, queim = 0, areiaLeito = 0;
  const agora = G.rede ? G.rede.agora() : Date.now();
  const cobertas = new Set();
  for (const [k, p] of W.p) { if (!p.c) continue; const [x, , z] = k.split(",").map(Number); cobertas.add(Math.floor(x / 3) + "," + Math.floor(z / 3));
    if (p.c === "nativa") { mudas++; if (agora - p.t > 8 * 60000) mudasGrandes++; } else culturas++; if (p.c === "feijao") feijao++; }
  for (const [k, v] of W.b) { if (v.n) cortNat++; if (v.a) areiaLeito++; if (v.s) { const [x, , z] = k.split(",").map(Number); if (!cobertas.has(Math.floor(x / 3) + "," + Math.floor(z / 3))) nus++; } }
  for (const v of W.f.values()) if (v === 2) queim++;
  const cl = v => Math.max(0, Math.min(100, Math.round(v)));
  const mata = cl(68 + mudas * 1.2 + mudasGrandes * 1.3 - cortNat * 0.6 - queim * 0.35);
  const solo = cl(70 - nus * 0.12 + culturas * 0.6 + feijao * 0.6 + mudas * 0.5 - queim * 0.25);
  const agua = cl(68 + (mata - 68) * 0.45 + (solo - 70) * 0.35 - areiaLeito * 0.4);
  return { mata, solo, agua, cortNat, mudas, nus, queim, areiaLeito, culturas };
}
