import * as THREE from "../mapa/three.module.min.js";
import { salvar, listar, online } from "./ranking.js?v=4";

/* =====================================================================
   EXPEDIÇÃO MACACU 3D – exploração livre pelo relevo de Cachoeiras de Macacu
   Capítulo 1: O giro das águas (Lontrilha + Hidrosfera)
   ===================================================================== */
const CFG = window.JOGO_CONFIG || {};
// capítulo escolhido no menu (?cap=2 ou o último escolhido)
const CAP = (() => { let c = 1; try { c = +(new URLSearchParams(location.search).get("cap") || (window.CARREIRA ? CARREIRA.capInicial() : localStorage.getItem("expedicao_cap")) || 1); } catch {} return c === 5 && window.FASE5 ? 5 : c === 4 && window.FASE4 ? 4 : c === 3 && window.FASE3 ? 3 : c === 2 && window.FASE2 ? 2 : 1; })();
const F = CAP === 5 ? window.FASE5 : CAP === 4 ? window.FASE4 : CAP === 3 ? window.FASE3 : CAP === 2 ? window.FASE2 : window.FASE;
// perfil do aparelho: "celular" (leve) ou "pc" (mais detalhe). Só muda gráficos; regras e colisões são iguais.
function recomendarPerfil() { const toque = matchMedia("(pointer:coarse)").matches, pequeno = Math.min(screen.width, screen.height) < 820, mem = navigator.deviceMemory || 8; return toque || pequeno || mem <= 4 ? "celular" : "pc"; }
const PERFIL = (() => { let p = null; try { p = new URLSearchParams(location.search).get("modo") || localStorage.getItem("expedicao_perfil"); } catch {} return p === "celular" || p === "pc" ? p : recomendarPerfil(); })();
const CEL = PERFIL === "celular";
// campos que só existem num dos capítulos
F.esgoto ??= []; F.lixo ??= []; F.nucleos ??= []; F.fogo ??= []; F.divisor ??= []; F.estacoes ??= []; F.escolas ??= []; F.sirenes ??= [];
F.agro ??= { rio: [], mudas: F.mudas || [], nuvens: [], dir: [] };
F.item ??= { um: "gota", varias: "gotas", Um: "Gota", Varias: "Gotas", dono: "da Hidrosfera" };
F.desafioHeroi ??= "limpo"; F.mudasId = F.mudasId || (F.numero === 2 ? "encostas" : "agro");
F.amostras ??= []; F.trincheiras ??= []; F.geossitios ??= []; F.degraus ??= []; F.escarpa ??= []; F.tempo ??= []; F.sinais ??= []; F.eras ??= [];
const NOMES = { lontrilha: "Lontrilha", hidrosfera: "Hidrosfera", atmosfera: "Atmosfera", litosfera: "Litosfera", pirosfera: "Pirosfera", biosfera: "Biosfera" };
const DES = id => (G && G.desafios[id]) || { feito: true, n: 0, falta: true };   // desafio que não existe neste capítulo
const $ = id => document.getElementById(id);
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const rnd = (a, b) => a + Math.random() * (b - a);
const fmtTempo = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const fmtKm = u => (u * M_POR_UN / 1000).toFixed(1).replace(".", ",") + " km";
const params = new URLSearchParams(location.search);
const TESTE = params.has("teste");
const EDITOR = params.has("editor");
const ED = window.EDICAO_ATUAL || null;   // pacote publicado pelo editor (ou o rascunho, dentro do editor)
let M_POR_UN = 1000 / 24.67;   // 1 unidade do mapa ≈ 40,5 m (escala real, ajustada pelo limite do IBGE)

/* ---------- música de fundo (gerada no próprio navegador, bem baixinha; muda a cada capítulo) ---------- */
const MUS = { on: true, g: null, f: null, tmr: null, prox: 0, passo: 0, cap: 1, vol: 0.05 };
try { MUS.on = localStorage.getItem("expedicao_musica") !== "0"; } catch {}
const NOTA = n => 440 * Math.pow(2, (n - 69) / 12);
const TRILHAS = {
  // capítulo 1 · águas: marimba em ré maior pentatônico, como água correndo, com "gotinhas" agudas
  1: { bpm: 84, acordes: [[50, 57, 62, 66], [47, 54, 59, 62], [43, 50, 55, 59], [45, 52, 57, 61]], escala: [74, 76, 78, 81, 83, 86, 88], filtro: 2600 },
  // capítulo 2 · atmosfera: colchão de ar em lá menor com sinos de vento; a tempestade escurece a música
  2: { bpm: 68, acordes: [[45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59], [40, 47, 52, 55]], escala: [69, 71, 72, 74, 76, 79, 81, 84], filtro: 2000 },
  // capítulo 3 · litosfera: pedra e terra, mi menor grave e lento
  3: { bpm: 62, acordes: [[40, 47, 52, 55], [36, 43, 48, 52], [38, 45, 50, 54], [35, 42, 47, 50]], escala: [64, 67, 69, 71, 74, 76, 79], filtro: 1700 },
  // capítulo 4 · pirosfera: calor e brasa, ré menor com pulsação mais viva
  4: { bpm: 76, acordes: [[38, 45, 50, 53], [34, 41, 46, 50], [36, 43, 48, 52], [33, 40, 45, 49]], escala: [62, 65, 67, 69, 72, 74, 77], filtro: 2200 }
};
function musicaLigar() {
  if (mudo || !MUS.on || MUS.tmr) return;
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume(); } catch { return; }
  MUS.cap = Math.min(4, F.numero); const t = AC.currentTime;
  MUS.f = AC.createBiquadFilter(); MUS.f.type = "lowpass"; MUS.f.frequency.value = TRILHAS[MUS.cap].filtro;
  MUS.g = AC.createGain(); MUS.g.gain.setValueAtTime(0.0001, t); MUS.g.gain.linearRampToValueAtTime(MUS.vol, t + 4);
  MUS.f.connect(MUS.g); mixer(); MUS.g.connect(AMB.mus || AC.destination); MUS.prox = t + 0.3; MUS.passo = 0; MUS.tmr = setInterval(agendarMusica, 120);
}
function musicaDesligar() {
  if (!MUS.tmr) return; clearInterval(MUS.tmr); MUS.tmr = null;
  const g = MUS.g, t = AC.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + 0.8);
  setTimeout(() => { try { g.disconnect(); } catch {} }, 1500);
}
function musicaVolume(v) { if (!MUS.tmr) return; const t = AC.currentTime; MUS.g.gain.cancelScheduledValues(t); MUS.g.gain.setValueAtTime(MUS.g.gain.value, t); MUS.g.gain.linearRampToValueAtTime(v, t + 0.6); }
function voz(freq, t, dur, tipo, vol, ataque = 0.01) {
  const o = AC.createOscillator(), g = AC.createGain(); o.type = tipo; o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + ataque); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(MUS.f); o.start(t); o.stop(t + dur + 0.05);
}
function agendarMusica() {
  const T = TRILHAS[MUS.cap], col = 60 / T.bpm / 2, sorteio = a => a[Math.floor(Math.random() * a.length)];
  const tempo = MUS.cap === 2 && G && G.clima ? TEMPOS[G.clima.i % TEMPOS.length].e : "sol";
  if (MUS.cap === 2) { const alvo = { sol: 2400, nuvens: 1600, chuva: 1100, tempestade: 700 }[tempo]; MUS.f.frequency.setTargetAtTime(alvo, AC.currentTime, 2); }
  while (MUS.prox < AC.currentTime + 0.5) {
    const t = MUS.prox, s = MUS.passo, k = s % 16, ac = T.acordes[Math.floor(s / 16) % 4];
    if (k === 0 || k === 8) voz(NOTA(ac[0] - 12), t, col * 7, "sine", 0.45, 0.06);                 // baixo
    if (MUS.cap === 1) {
      if (k % 2 === 0) voz(NOTA(ac[[0, 2, 1, 3, 2, 1, 3, 2][(k / 2) % 8]] + 12), t, 0.7, "triangle", 0.16);   // marimba ondulando
      if (k % 4 === 3 && Math.random() < 0.35) voz(NOTA(sorteio(T.escala)), t, 0.35, "sine", 0.07);           // gotinhas
    } else {
      if (k === 0) for (const n of ac.slice(1)) voz(NOTA(n), t, col * 16, "sine", 0.09, col * 5);            // colchão de ar
      const chance = { sol: 0.4, nuvens: 0.25, chuva: 0.15, tempestade: 0.06 }[tempo];
      if (k % 2 === 1 && Math.random() < chance) voz(NOTA(sorteio(T.escala) + 12), t, 2.4, "sine", 0.06);    // sinos de vento
      if (tempo === "tempestade" && (k === 0 || k === 6 || k === 10)) voz(55, t, 0.7, "sine", 0.5, 0.005);  // tambor grave da tempestade
    }
    MUS.prox += col; MUS.passo++;
  }
}
/* ---------- ambientação sonora: mata, rios, cidade, chuva, vento e passos (tudo gerado no navegador) ---------- */
const AMB = { ok: false, comp: null, sfx: null, amb: null, mus: null, ruido: null, cam: {}, prox: { ave: 0, carro: 0, grilo: 0, passo: 0 }, ult: {}, nivel: {} };
function mixer() {
  if (AMB.comp || !AC) return;
  AMB.comp = AC.createDynamicsCompressor(); AMB.comp.threshold.value = -18; AMB.comp.ratio.value = 4; AMB.comp.connect(AC.destination);
  for (const k of ["sfx", "amb", "mus"]) { AMB[k] = AC.createGain(); AMB[k].connect(AMB.comp); }
  AMB.sfx.gain.value = 1; AMB.amb.gain.value = 0.7; AMB.mus.gain.value = 1;
  const n = AC.sampleRate * 2, b = AC.createBuffer(1, n, AC.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; AMB.ruido = b;
}
function saidaSfx() { mixer(); return AMB.sfx || AC.destination; }
function camada(nome, tipo, freq, q = 0.7) {   // ruído contínuo filtrado, com volume controlado
  const s = AC.createBufferSource(); s.buffer = AMB.ruido; s.loop = true; s.playbackRate.value = 0.8 + Math.random() * 0.4;
  const f = AC.createBiquadFilter(); f.type = tipo; f.frequency.value = freq; f.Q.value = q; const g = AC.createGain(); g.gain.value = 0;
  s.connect(f); f.connect(g); g.connect(AMB.amb); s.start(); AMB.cam[nome] = { s, f, g };
}
function ambienteLigar() {
  if (mudo || !AC) return; mixer(); if (AMB.ok) { AMB.amb.gain.setTargetAtTime(0.7, AC.currentTime, 0.8); return; }
  AMB.ok = true; camada("vento", "lowpass", 380); camada("rio", "bandpass", 950, 0.5); camada("chuva", "highpass", 2600); camada("cidade", "lowpass", 160); camada("lama", "lowpass", 110);
}
function ambienteDesligar() { if (AMB.ok && AC) AMB.amb.gain.setTargetAtTime(0, AC.currentTime, 0.4); }
function nivelCamada(nome, v) { const c = AMB.cam[nome]; if (c) c.g.gain.setTargetAtTime(v, AC.currentTime, 0.6); }
// sons curtos de ruído (passos, respingos, carros)
function estalo(freq, dur, vol, tipo = "bandpass", q = 1.2, varre = 0) {
  if (mudo || !AC || !AMB.ruido) return;
  const t = AC.currentTime, s = AC.createBufferSource(); s.buffer = AMB.ruido; const f = AC.createBiquadFilter(), g = AC.createGain();
  f.type = tipo; f.frequency.setValueAtTime(freq, t); if (varre) f.frequency.exponentialRampToValueAtTime(Math.max(40, freq * varre), t + dur); f.Q.value = q;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.02, dur / 4)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(AMB.sfx); s.start(t, Math.random() * 1.5); s.stop(t + dur + 0.05);
}
function piado(dest = AMB.amb) {   // passarinho: dois ou três assobios rápidos
  const t0 = AC.currentTime, base = 2400 + Math.random() * 2200, n = 2 + Math.floor(Math.random() * 3);
  for (let i = 0; i < n; i++) { const t = t0 + i * 0.13, o = AC.createOscillator(), g = AC.createGain(); o.type = "sine"; o.frequency.setValueAtTime(base, t); o.frequency.exponentialRampToValueAtTime(base * (1.2 + Math.random() * 0.4), t + 0.08);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.035, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1); o.connect(g); g.connect(dest); o.start(t); o.stop(t + 0.12); }
}
function grilo() {
  const t0 = AC.currentTime; for (let i = 0; i < 6; i++) { const t = t0 + i * 0.05, o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = 4300; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.012, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.035); o.connect(g); g.connect(AMB.amb); o.start(t); o.stop(t + 0.04); }
}
function sirene() {
  if (mudo || !AC) return; mixer(); const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.type = "triangle";
  for (let k = 0; k < 3; k++) { o.frequency.setValueAtTime(600, t + k * 0.9); o.frequency.linearRampToValueAtTime(1150, t + k * 0.9 + 0.45); o.frequency.linearRampToValueAtTime(600, t + k * 0.9 + 0.9); }
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.07, t + 0.1); g.gain.setValueAtTime(0.07, t + 2.5); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.8);
  o.connect(g); g.connect(AMB.sfx); o.start(t); o.stop(t + 2.9);
}
// a cada quadro: escolhe os níveis pelo lugar onde o personagem está
function atualizarAmbiente(dt) {
  if (!AMB.ok || mudo || !G) return;
  AMB.t = (AMB.t || 0) + dt; const p = G.p, a = altEm(p.x, p.z);
  if (AMB.t - (AMB.tl || 0) > 0.3) {
    AMB.tl = AMB.t; let fl = 0, ci = 0, ag = 9;
    for (let k = 0; k < 8; k++) { const x = p.x + Math.cos(k * 0.785) * 7, z = p.z + Math.sin(k * 0.785) * 7, [gx, gz] = celula(x, z); const u = USO(gx, gz); if (u === 1) fl++; if (u === 3) ci++; }
    for (const r of [0, 2, 4, 7, 11]) for (let k = 0; k < 8; k++) if (aguaEm(p.x + Math.cos(k * 0.785) * r, p.z + Math.sin(k * 0.785) * r)) { ag = Math.min(ag, r); break; }
    const chuva = F.numero === 2 && typeof CL !== "undefined" ? CL.int : 0, cachoeira = a > 150 ? 1.6 : 1;
    AMB.nivel = { mata: fl / 8, cidade: ci / 8, rio: ag > 10 ? 0 : (1 - ag / 11) * cachoeira, chuva };
    nivelCamada("rio", 0.16 * AMB.nivel.rio); nivelCamada("cidade", 0.22 * AMB.nivel.cidade); nivelCamada("chuva", 0.28 * chuva);
    nivelCamada("vento", G.voo ? 0.28 : 0.03 + Math.min(0.1, a / 12000) + 0.05 * chuva);
    const lama = AGUAS && AGUAS.ativa ? Math.max(0, 1 - Math.min(...AGUAS.ativa.c.cam.slice(0, Math.max(1, Math.floor(AGUAS.ativa.s))).map(([x, z]) => Math.hypot(x - p.x, z - p.z))) / 40) : 0;
    nivelCamada("lama", 0.5 * lama);
  }
  const N = AMB.nivel, ensolarado = !(F.numero === 2 && G.clima) || ["sol", "nuvens"].includes(TEMPOS[G.clima.i % TEMPOS.length].e);
  if (AMB.t > AMB.prox.ave) { AMB.prox.ave = AMB.t + 1.5 + Math.random() * 5 / Math.max(0.2, N.mata + 0.15); if (ensolarado && N.mata + Math.random() * 0.3 > 0.45) piado(); }
  if (AMB.t > AMB.prox.carro) { AMB.prox.carro = AMB.t + 3 + Math.random() * 7; if (N.cidade > 0.2 && Math.random() < N.cidade + 0.2) estalo(500, 1.6, 0.05 * N.cidade + 0.01, "bandpass", 0.8, 2.2); }
  if (AMB.t > AMB.prox.grilo) { AMB.prox.grilo = AMB.t + 0.9 + Math.random() * 2; if (N.mata > 0.5 && (a > 500 || !ensolarado) && Math.random() < 0.5) grilo(); }
  // passos conforme o chão
  if (p.anda && !G.voo && p.pulo <= 0 && AMB.t > AMB.prox.passo) {
    const corre = tecla["shift"] || (joy.on && Math.hypot(joy.x, joy.y) > 0.96); AMB.prox.passo = AMB.t + (corre ? 0.22 : 0.34);
    const ag = aguaEm(p.x, p.z), [gx, gz] = celula(p.x, p.z), u = USO(gx, gz);
    if (p.id === "atmosfera") return;
    if (ag) estalo(1300 + Math.random() * 500, 0.16, 0.05, "bandpass", 0.7, 0.6);
    else if (u === 3) estalo(2600 + Math.random() * 600, 0.05, 0.035, "highpass", 0.8);
    else if (u === 1) estalo(3200 + Math.random() * 1500, 0.09, 0.03, "bandpass", 1.5);
    else estalo(500 + Math.random() * 200, 0.08, 0.04, "lowpass", 0.8);
  }
}
// clique nos botões dos menus e do jogo
document.addEventListener("pointerdown", e => { if (e.target.closest && e.target.closest("button") && AC && !mudo) { mixer(); estalo(1800, 0.04, 0.03, "highpass", 0.7); } }, true);

/* ---------- som ---------- */
let AC = null, mudo = false;
try { mudo = localStorage.getItem("expedicao_mudo") === "1"; } catch {}
function som(tipo) {
  if (mudo) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain();
    o.connect(g); g.connect(saidaSfx());
    const S = {
      pulo: ["square", 300, 620, 0.12, 0.05], carta: ["sine", 660, 1320, 0.35, 0.12], item: ["triangle", 880, 1320, 0.09, 0.06],
      dano: ["sawtooth", 220, 70, 0.35, 0.1], certo: ["triangle", 520, 1040, 0.4, 0.1], errado: ["sawtooth", 200, 120, 0.4, 0.08],
      agua: ["sine", 300, 180, 0.25, 0.06], fala: ["triangle", 520, 600, 0.06, 0.04], jato: ["sawtooth", 900, 500, 0.15, 0.02],
      desafio: ["triangle", 440, 1760, 0.6, 0.12], trovao: ["sawtooth", 90, 28, 1.3, 0.14]
    }[tipo];
    if (!S) return;
    o.type = S[0]; o.frequency.setValueAtTime(S[1], t); o.frequency.exponentialRampToValueAtTime(S[2], t + S[3]);
    g.gain.setValueAtTime(S[4], t); g.gain.exponentialRampToValueAtTime(0.0001, t + S[3]);
    o.start(t); o.stop(t + S[3] + 0.02);
  } catch {}
}

/* =====================================================================
   SPRITES 2D (menu e retratos)
   ===================================================================== */
const FOLHA = {};
// carregamento com barra de progresso (bytes baixados + etapas de montagem do mapa)
const TAM = { "mapa/dados.json": 1457942, "mapa/textura.jpg": 2126727, "img/lontrilha.webp": 1.2e6, "img/hidrosfera.webp": 0.78e6, "img/atmosfera.webp": CAP >= 2 ? 0.53e6 : 0, "img/litosfera.webp": CAP >= 3 ? 0.6e6 : 0, "img/pirosfera.webp": CAP >= 4 ? 0.79e6 : 0, "img/biosfera.webp": CAP >= 5 ? 2.52e6 : 0, "mapa/lito.png": 0.03e6, "mapa/altitude.png": 231010, "mapa/clima.png": 0.07e6, "mapa/grade.png": 0.04e6, "mapa/agua.png": 21134, "mapa/afl.png": 0.012e6, "mapa/viz.png": 0.004e6, "mapa/detalhe.png": 0.045e6 };
const CARGA = { lido: {}, feitos: 0, etapas: 10, etapa: "baixando o mapa", pct: 0 };
function progressoCarga() {
  let tot = 0, lido = 0; for (const k in TAM) { tot += TAM[k]; lido += Math.min(TAM[k], CARGA.lido[k] || 0); }
  const pct = Math.min(100, Math.round((0.75 * lido / tot + 0.25 * Math.min(1, CARGA.feitos / CARGA.etapas)) * 100));
  if (pct < CARGA.pct) return; CARGA.pct = pct;
  const b1 = $("barra-carga"), b2 = $("barra-carga2"); if (b1) b1.style.width = pct + "%"; if (b2) b2.style.width = pct + "%";
  const t = $("carga-pct"); if (t) t.textContent = `${pct}% · ${CARGA.etapa}`;
  if (pct < 100) $("carga").textContent = `Preparando o mapa 3D do município… ${pct}%`;
}
async function baixar(url) {
  const chave = url.split("?")[0], r = await fetch(url); if (!r.ok) throw new Error(url + " " + r.status);
  if (!r.body || !r.body.getReader) { const b = await r.blob(); CARGA.lido[chave] = TAM[chave] || b.size; progressoCarga(); return b; }
  const rd = r.body.getReader(), partes = []; let n = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; partes.push(value); n += value.length; CARGA.lido[chave] = n; progressoCarga(); }
  CARGA.lido[chave] = TAM[chave] || n; progressoCarga();
  return new Blob(partes, { type: r.headers.get("content-type") || "" });
}
async function etapa(nome) { CARGA.feitos++; CARGA.etapa = nome; progressoCarga(); await new Promise(r => setTimeout(r, 16)); }
async function carregarFolha(id) {
  const meta = JSON.parse(await (await baixar(`img/${id}.json?v=4`)).text());
  const img = new Image(); img.src = URL.createObjectURL(await baixar(`img/${id}.webp?v=4`)); await img.decode().catch(() => {});
  FOLHA[id] = { meta, img };
}
const FPS = { nada: 16, lado: 11, frente: 10, costas: 10, comemora: 12, acena: 12, pulo: 18, poder: 13, dano: 16 };
function desenharSprite(c, id, anim, t, x, y, h) {
  const s = FOLHA[id]; if (!s) return; const a = s.meta.anims[anim]; if (!a) return;
  const [qx, qy, qw, qh] = a.q[Math.floor(t * (a.fps || FPS[anim] || 12)) % a.q.length], k = h / (a.alt || s.meta.altura);
  c.drawImage(s.img, qx, qy, qw, qh, x - a.ax * k, y - a.ay * k, qw * k, qh * k);
}

/* =====================================================================
   MAPA 3D
   ===================================================================== */
let D, GW, GH, P, DW, DH, altBuf, grade, aflGrade, vizGrade, climaGrade;
const eAgua = u => u >= 4 && u <= 7;
let AGF = null, AGW = 0, AGH = 0;   // água em 1 unidade: 4 rio principal ou lago, 5-7 afluente com nome
const aguaEm = (x, z) => { if (!AGF) return 0; const i = Math.round(x), j = Math.round(z); return i < 0 || j < 0 || i >= AGW || j >= AGH ? 0 : AGF[j * AGW + i]; };
const ALT = i => altBuf[i] / 10;
let EXAG = 1.8; const vy = m => m / M_POR_UN * EXAG;
const BAC = (gx, gy) => grade[gy * GW + gx];
const REL = (gx, gy) => grade[GW * GH + gy * GW + gx];
const USO = (gx, gy) => grade[2 * GW * GH + gy * GW + gx];
const CLIMA = (gx, gy) => climaGrade[gy * GW + gx];                       // 1 Tropical semisseco … 5 Subtropical Frio (Atlas, p. 69)
const INUND = (gx, gy) => climaGrade[GW * GH + gy * GW + gx] >> 4;        // suscetibilidade a inundação 0–3 (Atlas, p. 83)
const MASSA = (gx, gy) => climaGrade[GW * GH + gy * GW + gx] & 15;        // movimento de massa 0–3
const HACH = (gx, gy) => climaGrade[2 * GW * GH + gy * GW + gx];          // 1 enxurrada · 2 corrida de massa
const celula = (x, z) => [Math.max(0, Math.min(GW - 1, Math.round(x / P))), Math.max(0, Math.min(GH - 1, Math.round(z / P)))];
function altTerreno(x, z) {
  const fx = Math.max(0, Math.min(GW - 1.001, x / P)), fz = Math.max(0, Math.min(GH - 1.001, z / P));
  const x0 = Math.floor(fx), z0 = Math.floor(fz), tx = fx - x0, tz = fz - z0, i = z0 * GW + x0;
  const a = ALT(i), b = ALT(i + 1), c = ALT(i + GW), d = ALT(i + GW + 1);
  return tx + tz <= 1 ? a + (b - a) * tx + (c - a) * tz : d + (c - d) * (1 - tx) + (b - d) * (1 - tz);
}
// paredões rochosos modelados: somam-se ao relevo. Cada pedra é um grupo de "lóbulos" (blocos) com paredões quase
// verticais e topo arredondado; posições conferidas no MDE e nos shapefiles (atrativos ecoturísticos e topônimos).
const ROCHAS = [], ARV_ROCHA = [];
function formaRocha(o, x, z) {
  const dx = x - o.x, dz = z - o.z; if (Math.abs(dx) > o.rx * 1.3 && Math.abs(dz) > o.rx * 1.3) return 2;
  const c = Math.cos(o.ang), s = Math.sin(o.ang), lx = (dx * c + dz * s) / o.rx, lz = (-dx * s + dz * c) / o.rz, th = Math.atan2(lz, lx);
  formaRocha.th = th; return Math.hypot(lx, lz) / raioRocha(o, th);
}
const raioRocha = (o, th) => 1 + (o.irr ?? 1) * (0.1 * Math.sin(th * 3 + o.x) + 0.05 * Math.sin(th * 7 + o.z) + 0.035 * Math.sin(th * 13 + o.x * 0.7) + 0.02 * Math.sin(th * 23));
// expoente do perfil: maior = paredão mais vertical; "assim" deixa um lado mais íngreme que o outro
const exRocha = (o, th) => (o.ex || 4) * (1 + (o.assim || 0) * Math.cos(th - (o.lado || 0)));
// topo arredondado e paredões quase verticais, com sulcos (caneluras) verticais
const perfilRocha = (o, u, th = formaRocha.th || 0) => u >= 1 ? -1e9 : o.b + (o.T - o.b) * (Math.sqrt(Math.max(0, 1 - Math.pow(u, exRocha(o, th)))) * (1 + 0.035 * Math.sin(th * 9 + u * 6) * u) - 0.02 * Math.max(0, Math.sin(th * 17 + o.z)) * u);
function rochaAlt(x, z) { let m = -1e9; for (const o of ROCHAS) { const u = formaRocha(o, x, z); if (u < 1) m = Math.max(m, perfilRocha(o, u)); } return m; }
function rochaParede(x, z) { for (const o of ROCHAS) { const u = formaRocha(o, x, z); if (u < 1.08 && u > (o.topo || 0.45)) return true; } return false; }
function altEm(x, z) { const a = altTerreno(x, z); return ROCHAS.length ? Math.max(a, rochaAlt(x, z)) : a; }
// g: { nome, x, z, ang, extra, cor: [r,g,b], estrias, lobos: [{ dx, dz, rx, rz, ang, h, ex, assim, lado, topo }], placa }
function defRocha(g) {
  const ca = Math.cos(g.ang), sa = Math.sin(g.ang), L = g.lobos.map(l => ({ ...g, ...l, lobos: null, x: g.x + l.dx * ca - l.dz * sa, z: g.z + l.dx * sa + l.dz * ca, ang: g.ang + (l.ang || 0) }));
  let b = 1e9, t = -1e9;
  for (const o of L) { const c = Math.cos(o.ang), s = Math.sin(o.ang);
    for (let k = 0; k < 48; k++) { const a = k / 48 * Math.PI * 2; for (const r of [0, 0.3, 0.6, 1]) { const lx = Math.cos(a) * o.rx * r, lz = Math.sin(a) * o.rz * r, v = altTerreno(o.x + lx * c - lz * s, o.z + lx * s + lz * c); if (r === 1) b = Math.min(b, v); t = Math.max(t, v); } } }
  const T = t + g.extra;
  for (const o of L) { o.b = b - 15; o.T = o.b + (T - o.b) * (o.h ?? 1); o.grupo = g; ROCHAS.push(o); }
  // mata no topo (como nas fotos): árvores só onde o topo é quase plano
  if (g.mata) { let sem = g.x * 13 + g.z * 7; const rnd = () => (sem = (sem * 9301 + 49297) % 233280) / 233280;
    for (const o of L) { const n = Math.round(o.rx * o.rz * g.mata); for (let k = 0; k < n; k++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * (o.topo || 0.4) * 0.95, lx = Math.cos(a) * o.rx * r, lz = Math.sin(a) * o.rz * r, c = Math.cos(o.ang), s = Math.sin(o.ang); ARV_ROCHA.push([o.x + lx * c - lz * s, o.z + lx * s + lz * c, 0.7 + rnd() * 0.6]); } } }
}
function criarRochas() {
  const ruido = (a, b) => Math.sin(a * 12.9898 + b * 78.233) * 43758.5453 % 1;
  for (const o of ROCHAS) {
    const g = o.grupo, base = g.cor || [0.46, 0.45, 0.42], E = g.estrias ?? 1;
    const NR = 30, NS = 120, pos = [], cor = [], idx = [], c = Math.cos(o.ang), s = Math.sin(o.ang), cr = new THREE.Color();
    for (let i = 0; i <= NR; i++) for (let j = 0; j < NS; j++) {
      const uu = i / NR, u = Math.min(1.03, Math.pow(uu, 0.7) * 1.03), th = j / NS * Math.PI * 2, k = raioRocha(o, th);
      const lx = Math.cos(th) * o.rx * u * k, lz = Math.sin(th) * o.rz * u * k, x = o.x + lx * c - lz * s, z = o.z + lx * s + lz * c;
      const h = u >= 1 ? Math.min(o.b, altTerreno(x, z) - 8) : perfilRocha(o, u, th), rel = (h - o.b) / (o.T - o.b);
      pos.push(x, h / M_POR_UN, z);
      // estrias verticais: escorrimento claro (água e calcário) e faixas escuras de umidade, como no granito real
      const st = Math.sin(th * 29 + o.x) * 0.55 + Math.sin(th * 61 + o.z) * 0.3 + Math.sin(th * 11) * 0.15;
      const st2 = Math.sin(th * 97 + o.x * 3) * 0.5 + Math.sin(th * 43 - o.z) * 0.5;
      const tufo = Math.sin(th * 7 + h * 0.06) + Math.sin(th * 13 - h * 0.04);
      const plano = u < (o.topo || 0.45);
      if ((plano && tufo > -1.4) || rel < 0.1 || u > 0.97) cr.setHex(tufo > 0.6 ? 0x2f5a2a : rel < 0.1 ? 0x2f552a : 0x3f6e34);   // mata no topo e no pé
      else if (tufo > 1.6 && rel < 0.85) cr.setHex(0x4d7a3a);                                                                     // tufos de bromélias e capim na parede
      else {
        let r = base[0], gg = base[1], bb = base[2];
        const v = 1 + st * 0.1 * E + (ruido(i, j) - 0.5) * 0.06;
        r *= v; gg *= v; bb *= v;
        if (st > 0.55 && E > 0) { const m = Math.min(1, (st - 0.55) * 2.5) * 0.7; r += (0.7 - r) * m; gg += (0.69 - gg) * m; bb += (0.66 - bb) * m; }   // listras claras
        if (st2 > 0.72 && E > 0) { r *= 0.62; gg *= 0.6; bb *= 0.58; }                                                                         // listras escuras
        if (rel > 0.75 && tufo > 0.9) { r = r * 0.6 + 0.12; gg = gg * 0.6 + 0.2; bb = bb * 0.6 + 0.1; }                                       // líquen e mato na borda do topo
        cr.setRGB(r, gg, bb);
      }
      cor.push(cr.r, cr.g, cr.b);
    }
    for (let i = 0; i < NR; i++) for (let j = 0; j < NS; j++) { const a = i * NS + j, b = i * NS + (j + 1) % NS, d = a + NS, e = b + NS; idx.push(a, b, d, b, e, d); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("color", new THREE.Float32BufferAttribute(cor, 3)); geo.setIndex(idx); geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })); m.scale.y = EXAG; m.frustumCulled = false; m.castShadow = true; m.receiveShadow = true; cena.add(m); o.mesh = m;
  }
  // placa do Monumento Natural na entrada da Pedra do Colégio (ponto do shapefile de atrativos)
  for (const g of new Set(ROCHAS.map(o => o.grupo))) if (g.placa) criarPlacaRocha(g);
}
function criarPlacaRocha(g) {
  const [px, pz] = g.placa, grupo = new THREE.Group(), ang = Math.atan2(g.x - px, g.z - pz);
  const tex = canvasTex(512, 256, (c, w, h) => { c.fillStyle = "#2a2e2b"; c.fillRect(0, 0, w, h); c.strokeStyle = "#d9d6cc"; c.lineWidth = 8; c.strokeRect(10, 10, w - 20, h - 20); c.fillStyle = "#f2efe6"; c.textAlign = "center";
    c.font = "800 40px Montserrat, sans-serif"; c.fillText("Monumento Natural", w / 2, 80); c.fillText("Municipal", w / 2, 126); c.font = "900 44px Montserrat, sans-serif"; c.fillText(g.nome, w / 2, 182); c.font = "600 22px Montserrat, sans-serif"; c.fillText("Unidade de Conservação · 2010", w / 2, 226); });
  const mPau = new THREE.MeshLambertMaterial({ color: 0x8a8a86 });
  const placa = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.75, 0.05), [mPau, mPau, mPau, mPau, new THREE.MeshLambertMaterial({ map: tex }), mPau]); placa.position.y = 1.15;
  for (const sx of [-0.62, 0.62]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.5, 0.07), mPau); p.position.set(sx, 0.75, 0); grupo.add(p); }
  grupo.add(placa); grupo.rotation.y = ang + Math.PI; grupo.traverse(m => { if (m.isMesh) m.castShadow = true; }); cena.add(grupo); fixar(grupo, px, pz);
}
const chao = (x, z) => vy(altEm(x, z));
async function pixels(url) {
  const bmp = await createImageBitmap(await baixar(url), { colorSpaceConversion: "none", premultiplyAlpha: "none" });
  const cv = document.createElement("canvas"); cv.width = bmp.width; cv.height = bmp.height;
  const cx = cv.getContext("2d", { willReadFrequently: true }); cx.drawImage(bmp, 0, 0); return cx.getImageData(0, 0, bmp.width, bmp.height).data;
}
function canvasTex(w, h, desenho) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; desenho(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

let renderer, cena, cam, geo, pos, terreno, arvores, casas, telhas, eucs;
const MAX_EUC = CEL ? 1200 : 2000;
const fixos = [];   // objetos parados no chão: reposicionados quando o exagero do relevo muda
function fixar(obj, x, z, dy = 0) { fixos.push({ obj, x, z, dy }); obj.position.set(x, chao(x, z) + dy, z); return obj; }
const mtx = new THREE.Matrix4(), qt = new THREE.Quaternion(), sc = new THREE.Vector3(), ps = new THREE.Vector3(), EIXO_Y = new THREE.Vector3(0, 1, 0);
const corArv = [0x2f6a2e, 0x3d7c34, 0x285c2a, 0x4a8a3a, 0x5b9440].map(c => new THREE.Color(c));
const corLaje = new THREE.Color(0xb9b5ab);
const corCasa = [0xf3efe2, 0xf2d7a8, 0xe9c2b0, 0xdfe8f0, 0xf6e7b0].map(c => new THREE.Color(c)), corTelha = [0xb4553a, 0x9a4b2f, 0xc4683f].map(c => new THREE.Color(c));
window.EDICAO?.aplicarCores({ corArv, corCasa, corTelha, corLaje }, ED);
const hexRgb = h => [(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255];
const ESTILO = { asf: [0.055, 0.055, 0.06], terra: [0.24, 0.16, 0.09], aguaA: [0.07, 0.27, 0.42], aguaB: [0.17, 0.44, 0.58], larAsf: 0.17, larTerra: 0.13 };
if (ED && ED.estilo) { const s = ED.estilo; for (const k of ["asf", "terra", "aguaA", "aguaB"]) if (s[k] != null) ESTILO[k] = hexRgb(s[k]); if (s.larAsf) ESTILO.larAsf = s.larAsf; if (s.larTerra) ESTILO.larTerra = s.larTerra; }
const SUBST = { arvore: null, casa: null };   // modelos 3D que substituem árvores/casas (editor)
const corTmp = new THREE.Color(), corBranca = new THREE.Color(1, 1, 1);
const MAX_ARV = CEL ? 7000 : 14000, MAX_C = CEL ? 4000 : 7000, RAIO_POV = CEL ? 150 : 210;
let MAC = [];
// névoa: células de 4 unidades; 0 = não visto, 255 = visto
const NV = { c: 4, W: 0, H: 0, a: null, tex: null, sujo: false, mini: null, miniCx: null };
const visto = (x, z) => { if (!NV.a) return true; const cx = Math.floor(x / NV.c), cz = Math.floor(z / NV.c); if (cx < 0 || cz < 0 || cx >= NV.W || cz >= NV.H) return false; return NV.a[(NV.H - 1 - cz) * NV.W + cx] > 90; };
function revelar(x, z, r) {
  const c = NV.c, r2 = r + c * 2;
  for (let cz = Math.max(0, Math.floor((z - r2) / c)); cz <= Math.min(NV.H - 1, Math.floor((z + r2) / c)); cz++)
    for (let cx = Math.max(0, Math.floor((x - r2) / c)); cx <= Math.min(NV.W - 1, Math.floor((x + r2) / c)); cx++) {
      const d = Math.hypot(cx * c + c / 2 - x, cz * c + c / 2 - z), v = d < r ? 255 : d < r2 ? Math.round(255 * (1 - (d - r) / (r2 - r))) : 0;
      const k = (NV.H - 1 - cz) * NV.W + cx; if (v > NV.a[k]) { NV.a[k] = v; NV.sujo = true; }
    }
}
function desenharMiniNevoa() {
  if (!NV.miniCx) return; const img = NV.miniCx.createImageData(NV.W, NV.H);
  for (let cz = 0; cz < NV.H; cz++) for (let cx = 0; cx < NV.W; cx++) { const v = NV.a[(NV.H - 1 - cz) * NV.W + cx], k = (cz * NV.W + cx) * 4; img.data[k] = 238; img.data[k + 1] = 228; img.data[k + 2] = 200; img.data[k + 3] = 255 - v; }
  NV.miniCx.putImageData(img, 0, 0);
}   // rio Macacu densificado (da nascente para a foz), igual ao usado para posicionar os objetos

// ===== chão em alta resolução perto do jogador (blocos de 64 unidades, 8 px por unidade = 5 m por pixel) =====
// Os blocos ficam numa textura "circular" (cada bloco tem a sua casa, i mod N): ao andar, só o bloco novo é enviado
// para a placa de vídeo (512 × 512), sem redesenhar a janela inteira. Isso evita os engasgos.
const HD = { ok: false, idx: null, U: 64, TS: 512, N: CEL ? 3 : 4, cache: new Map(), tex: null, vazio: null, R: { value: new THREE.Vector4(0, 0, 1, 0) }, ox: -9999, oz: -9999, casa: [], fila: [] };
async function iniciarHD() {
  try {
    const r = await fetch("mapa/hd/indice.json?v=1"); if (!r.ok) throw new Error("sem índice"); const j = await r.json(); HD.idx = new Set(j.blocos); HD.U = j.U; HD.TS = j.TS;
    const L = HD.N * HD.TS;
    HD.tex = new THREE.DataTexture(new Uint8Array(L * L * 4), L, L, THREE.RGBAFormat); HD.tex.colorSpace = THREE.SRGBColorSpace;
    HD.tex.wrapS = HD.tex.wrapT = THREE.RepeatWrapping; HD.tex.magFilter = THREE.LinearFilter; HD.tex.minFilter = THREE.LinearFilter; HD.tex.generateMipmaps = false; HD.tex.needsUpdate = true;
    renderer.initTexture(HD.tex);
    HD.vazio = new THREE.DataTexture(new Uint8Array(HD.TS * HD.TS * 4), HD.TS, HD.TS, THREE.RGBAFormat);
    HD.casa = new Array(HD.N * HD.N).fill(null); HD.ok = true;
  } catch (e) { console.warn("chão em alta resolução indisponível", e); }
}
function blocoHD(k) {
  if (!HD.cache.has(k)) HD.cache.set(k, fetch(`mapa/hd/t_${k}.jpg?v=1`).then(r => r.ok ? r.blob() : null).then(b => b && createImageBitmap(b)).then(bmp => { if (!bmp) return null; const t = new THREE.Texture(bmp); t.flipY = false; return t; }).catch(() => null));
  return HD.cache.get(k);
}
const modN = v => ((v % HD.N) + HD.N) % HD.N;
function colocarHD(i, j, t) {   // envia um bloco (ou o vazio) para a sua casa na textura circular
  const s = modN(i) + modN(j) * HD.N; HD.casa[s] = t ? `${i}_${j}` : null;
  renderer.copyTextureToTexture(t || HD.vazio, HD.tex, null, new THREE.Vector2(modN(i) * HD.TS, modN(j) * HD.TS));
}
function atualizarHD(px, pz) {
  if (!HD.ok) return;
  const ox = Math.round(px / HD.U - HD.N / 2), oz = Math.round(pz / HD.U - HD.N / 2);
  if (ox !== HD.ox || oz !== HD.oz) {
    HD.ox = ox; HD.oz = oz; HD.R.value.set(ox * HD.U, oz * HD.U, HD.N * HD.U, 1);
    for (let j = oz; j < oz + HD.N; j++) for (let i = ox; i < ox + HD.N; i++) {
      const k = `${i}_${j}`, s = modN(i) + modN(j) * HD.N; if (HD.casa[s] === k) continue;
      colocarHD(i, j, null);   // limpa a casa até o bloco chegar
      if (HD.idx.has(k)) blocoHD(k).then(t => { if (t && i >= HD.ox && j >= HD.oz && i < HD.ox + HD.N && j < HD.oz + HD.N) HD.fila.push([i, j, t]); });
    }
    if (HD.cache.size > HD.N * HD.N * 3) for (const k of [...HD.cache.keys()]) { const [i, j] = k.split("_").map(Number); if (i < ox - 2 || j < oz - 2 || i > ox + HD.N + 1 || j > oz + HD.N + 1) { HD.cache.get(k).then(t => t && t.dispose && t.dispose()); HD.cache.delete(k); } }
  }
  // no máximo um bloco enviado por quadro
  const f = HD.fila.shift(); if (f) { const [i, j, t] = f; if (i >= HD.ox && j >= HD.oz && i < HD.ox + HD.N && j < HD.oz + HD.N) colocarHD(i, j, t); }
}

const SOMBRA = { on: (() => { const q = new URLSearchParams(location.search).get("sombras"); if (q === "0") return false; if (q === "1") return true; try { if (localStorage.getItem("expedicao_sombras") === "0") return false; } catch {} return !CEL; })(), tam: 2048, r: 44, sol: null, dir: new THREE.Vector3(-1, 1.4, -0.6).normalize(), q: 0 };
const LUZ = SOMBRA.on ? { hemi: 1.0, sol: 2.6 } : { hemi: 1.25, sol: 2.1 };   // com sombras, um pouco mais de sol para o contraste
function moverSol(x, z) {
  const s = SOMBRA.sol; if (!s || !SOMBRA.on) return; const y = chao(x, z), passo = SOMBRA.r * 2 / SOMBRA.tam;   // arredonda ao texel: sombras não "tremem"
  const qx = Math.round(x / passo) * passo, qz = Math.round(z / passo) * passo;
  s.target.position.set(qx, y, qz); s.position.set(qx + SOMBRA.dir.x * 300, y + SOMBRA.dir.y * 300, qz + SOMBRA.dir.z * 300); s.target.updateMatrixWorld();
  if (++SOMBRA.q % 2 === 0) renderer.shadowMap.needsUpdate = true;
}
let pronto = null;
async function carregarMapa(folhas) {
  D = JSON.parse(await (await baixar("mapa/dados.json?v=16")).text());
  if (EDITOR) window.__dadosOriginais = JSON.parse(JSON.stringify({ casas: D.casas, arv: D.arv, ruas: D.ruas, locs: D.locs }));
  try { window.EDICAO?.aplicarDados(D, ED); } catch (e) { console.warn("edição: dados", e); }
  ({ GW, GH, P, DW, DH } = D); if (D.unkm) M_POR_UN = 1000 / D.unkm;
  const [pa, pg, pf, pv, pc, pw] = await Promise.all([pixels("mapa/altitude.png?v=7"), pixels("mapa/grade.png?v=7"), pixels("mapa/afl.png?v=6"), pixels("mapa/viz.png?v=6"), pixels("mapa/clima.png?v=1"), pixels("mapa/agua.png?v=3")]);
  AGW = Math.floor(DW) + 1; AGH = Math.floor(DH) + 1; AGF = new Uint8Array(AGW * AGH); for (let i = 0; i < AGW * AGH; i++) AGF[i] = pw[i * 4];
  if (EDITOR) window.__aguaOriginal = AGF.slice(); try { window.EDICAO?.aplicarAgua(AGF, ED); } catch (e) { console.warn("edição: água", e); }
  climaGrade = new Uint8Array(GW * GH * 3); for (let i = 0; i < GW * GH; i++) { climaGrade[i] = pc[i * 4]; climaGrade[GW * GH + i] = pc[i * 4 + 1]; climaGrade[2 * GW * GH + i] = pc[i * 4 + 2]; }
  if (CAP >= 3) texturasLito(await pixels("mapa/lito.png?v=1"));
  vizGrade = new Uint8Array(GW * GH); for (let i = 0; i < GW * GH; i++) vizGrade[i] = pv[i * 4];
  aflGrade = new Uint8Array(GW * GH); for (let i = 0; i < GW * GH; i++) aflGrade[i] = pf[i * 4];
  altBuf = new Uint16Array(GW * GH); grade = new Uint8Array(GW * GH * 3);
  for (let i = 0; i < GW * GH; i++) { altBuf[i] = pa[i * 4] * 256 + pa[i * 4 + 1]; grade[i] = pg[i * 4]; grade[GW * GH + i] = pg[i * 4 + 1]; grade[2 * GW * GH + i] = pg[i * 4 + 2]; }
  const m = D.rios.find(r => r.n === "Rio Macacu").p;
  for (let s = 0; s < m.length - 1; s++) { const [ax, ay] = m[s], [bx, by] = m[s + 1], n = Math.max(1, Math.floor(Math.hypot(bx - ax, by - ay) / 0.5)); for (let t = 0; t < n; t++) MAC.push([ax + (bx - ax) * t / n, ay + (by - ay) * t / n]); }
  ROCHAS.length = 0; ARV_ROCHA.length = 0;
  // Pedra do Colégio (cume no MDE, 684 m): bloco maior com paredões verticais e topo de mata, e um domo mais baixo e liso
  // ao lado, separados por uma canaleta com vegetação (foto do autor, a partir da placa do Monumento Natural)
  defRocha({ nome: "Pedra do Colégio", x: 802, z: 412, ang: -0.83, extra: 110, cor: [0.33, 0.285, 0.255], estrias: 1.6, mata: 1.4, placa: [790.7, 399.5],
    lobos: [{ dx: 3, dz: 0, rx: 8.4, rz: 6.4, h: 1, ex: 10, topo: 0.5, assim: 0.25, lado: 3.1 },
            { dx: -6.2, dz: 0.8, rx: 6, rz: 5.2, h: 0.78, ex: 3.6, topo: 0.28, irr: 0.6 }] });
  // Pedra do Faraó: grande domo de granito na divisa com Nova Friburgo (topônimo do IBGE e afloramento rochoso do mapa de uso)
  defRocha({ nome: "Pedra do Faraó", x: 963, z: 310, ang: -0.4, extra: 90, cor: [0.47, 0.45, 0.42], estrias: 1.1, mata: 0.4,
    lobos: [{ dx: 0, dz: 0, rx: 9.5, rz: 7, h: 1, ex: 3.4, topo: 0.38, assim: 0.55, lado: 0.4 }, { dx: 6, dz: -2, rx: 4.8, rz: 4.2, h: 0.82, ex: 2.6, topo: 0.25 }] });
  // Pico Focinho de Porco: pico "bicudo" na Serra dos Órgãos
  defRocha({ nome: "Pedra do Focinho de Porco", x: 568, z: 52, ang: 0.3, extra: 80, cor: [0.44, 0.43, 0.4], estrias: 0.9, mata: 0.25,
    lobos: [{ dx: 0, dz: 0, rx: 5.6, rz: 4.4, h: 1, ex: 2, topo: 0.2, assim: 0.35, lado: 1.2 }, { dx: 3.4, dz: 0.5, rx: 2.4, rz: 2, h: 1.35, ex: 1.4, topo: 0.06 }] });
  // Pico do André: grande afloramento rochoso a oeste (atrativos ecoturísticos e mapa de uso)
  defRocha({ nome: "Pico do André", x: 226, z: 237, ang: 0.5, extra: 70, cor: [0.47, 0.46, 0.43], estrias: 1, mata: 0.5,
    lobos: [{ dx: 0, dz: 0, rx: 8, rz: 5.6, h: 1, ex: 3, topo: 0.38, assim: 0.4, lado: 2.4 }] });

  await etapa("montando o relevo");
  renderer = new THREE.WebGLRenderer({ canvas: $("c3d"), antialias: !CEL, preserveDrawingBuffer: TESTE, powerPreference: "high-performance" });
  QUAL.prMax = CEL ? Math.min(devicePixelRatio, 1.5) : Math.min(devicePixelRatio, 2); QUAL.pr = QUAL.prMax; renderer.setPixelRatio(QUAL.pr); renderer.outputColorSpace = THREE.SRGBColorSpace;
  cena = new THREE.Scene(); cena.background = new THREE.Color(0xcfe6f2); cena.fog = new THREE.Fog(0xcfe6f2, 160, 420);
  cam = new THREE.PerspectiveCamera(38, 1, 0.5, 2000);
  cena.add(new THREE.HemisphereLight(0xffffff, 0x6b7a4a, LUZ.hemi));
  const sol = new THREE.DirectionalLight(0xfff2dd, LUZ.sol); sol.position.set(-1, 1.4, -0.6); cena.add(sol, sol.target); SOMBRA.sol = sol;
  // sombras: seguem o jogador numa área de ±SOMBRA.r unidades (mais leve no celular; ?sombras=0 desliga)
  if (SOMBRA.on) {
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false; sol.castShadow = true;
    const sc_ = sol.shadow; sc_.mapSize.set(SOMBRA.tam, SOMBRA.tam); sc_.camera.left = -SOMBRA.r; sc_.camera.right = SOMBRA.r; sc_.camera.top = SOMBRA.r; sc_.camera.bottom = -SOMBRA.r;
    sc_.camera.near = 1; sc_.camera.far = 900; sc_.bias = -0.0006; sc_.normalBias = 0.04; sc_.camera.updateProjectionMatrix();
  }
  // terreno
  geo = new THREE.BufferGeometry(); pos = new Float32Array(GW * GH * 3); const uv = new Float32Array(GW * GH * 2);
  for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) { const k = j * GW + i; pos[k * 3] = i * P; pos[k * 3 + 2] = j * P; uv[k * 2] = i * P / DW; uv[k * 2 + 1] = 1 - j * P / DH; }
  alturasTerreno();
  const idx = new Uint32Array((GW - 1) * (GH - 1) * 6); let q = 0;
  for (let j = 0; j < GH - 1; j++) for (let i = 0; i < GW - 1; i++) { const a = j * GW + i, b = a + 1, c = a + GW, d = c + 1; idx.set([a, c, b, b, c, d], q); q += 6; }
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); geo.setIndex(new THREE.BufferAttribute(idx, 1)); geo.computeVertexNormals();
  CARGA.etapa = "carregando a textura"; progressoCarga();
  const [tex, det] = await Promise.all([baixar("mapa/textura.jpg?v=7").then(b => new THREE.TextureLoader().loadAsync(URL.createObjectURL(b))), baixar("mapa/detalhe.png").then(b => new THREE.TextureLoader().loadAsync(URL.createObjectURL(b)))]);
  await etapa("pintando o mapa");
  DET = det; tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = renderer.capabilities.getMaxAnisotropy(); det.wrapS = det.wrapT = THREE.RepeatWrapping;
  const matT = new THREE.MeshLambertMaterial({ map: tex });
  NV.W = Math.ceil(DW / NV.c); NV.H = Math.ceil(DH / NV.c); NV.a = new Uint8Array(NV.W * NV.H);
  NV.tex = new THREE.DataTexture(NV.a, NV.W, NV.H, THREE.RedFormat); NV.tex.magFilter = NV.tex.minFilter = THREE.LinearFilter; NV.tex.needsUpdate = true;
  const cvn = document.createElement("canvas"); cvn.width = NV.W; cvn.height = NV.H; cvn.id = "mini-nevoa"; $("mini").appendChild(cvn); NV.miniCx = cvn.getContext("2d");
  await iniciarHD();
  matT.onBeforeCompile = sh => { sh.uniforms.det = { value: det }; sh.uniforms.nevoa = { value: NV.tex }; sh.uniforms.hdTex = { value: HD.tex }; sh.uniforms.hdR = HD.R; sh.uniforms.dimMapa = { value: new THREE.Vector2(DW, DH) };
    sh.fragmentShader = "uniform sampler2D det;\nuniform sampler2D nevoa;\nuniform sampler2D hdTex;\nuniform vec4 hdR;\nuniform vec2 dimMapa;\n" + (L3.lito ? "uniform sampler2D lito;\nuniform sampler2D paleta;\nuniform float litoModo;\nuniform vec4 eraA;\nuniform vec4 eraB;\nuniform float eraRel;\nuniform float eraT;\n" : "") + sh.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\n float wHD = 0.0;\n if (hdR.w > 0.5) { vec2 wpm = vec2(vMapUv.x, 1.0 - vMapUv.y) * dimMapa, hu = (wpm - hdR.xy) / hdR.z; if (hu.x > 0.0 && hu.y > 0.0 && hu.x < 1.0 && hu.y < 1.0) { vec4 h = texture2D(hdTex, fract(wpm / hdR.z)); wHD = h.a * smoothstep(0.0, 0.07, min(min(hu.x, 1.0 - hu.x), min(hu.y, 1.0 - hu.y))); diffuseColor.rgb = mix(diffuseColor.rgb, h.rgb, wHD); } }\n float d1 = texture2D(det, vMapUv * 300.0).r, d2 = texture2D(det, vMapUv * 41.0).r;\n diffuseColor.rgb *= mix(0.78 + 0.3 * d1 + 0.14 * d2, 0.93 + 0.1 * d1 + 0.05 * d2, wHD);" + shaderLito(sh) + "\n float nv = smoothstep(0.05, 0.9, texture2D(nevoa, vMapUv).r);\n diffuseColor.rgb = mix(vec3(0.92, 0.88, 0.76) * (0.9 + 0.1 * d2), diffuseColor.rgb, nv);"); };
  terreno = new THREE.Mesh(geo, matT); terreno.receiveShadow = true; cena.add(terreno);
  // árvores e casas
  const tGeo = (() => {
    // copa de mata atlântica: três volumes irregulares (mais escuros embaixo) e tronco
    const partes = [], cores = [];
    const add = (g, cor) => { const q = g.index ? g.toNonIndexed() : g; partes.push(q); const pa = q.attributes.position; for (let k = 0; k < pa.count; k++) { const y = pa.getY(k), f = cor ? 1 : Math.min(1.12, 0.66 + (y - 0.9) * 0.42); cores.push(...(cor || [f, f, f])); } };
    const copa = (r, x, y, z, sy, rot) => { const g = new THREE.IcosahedronGeometry(r, 0); const p = g.attributes.position; for (let k = 0; k < p.count; k++) { const a = Math.sin(k * 12.9898 + rot) * 0.12; p.setXYZ(k, p.getX(k) * (1 + a), p.getY(k) * sy * (1 - a * 0.5), p.getZ(k) * (1 + a)); } g.rotateY(rot); g.translate(x, y, z); return g; };
    add(copa(0.72, 0.05, 1.48, 0, 1.05, 0.3)); add(copa(0.52, -0.38, 1.16, -0.1, 0.9, 2.2));
    const tronco = new THREE.CylinderGeometry(0.08, 0.14, 1.0, 5); tronco.translate(0, 0.5, 0); add(tronco, [0.42, 0.3, 0.18]);
    let n = 0; for (const q of partes) n += q.attributes.position.count;
    const pa2 = new Float32Array(n * 3); let o = 0; for (const q of partes) { pa2.set(q.attributes.position.array, o); o += q.attributes.position.array.length; }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pa2, 3)); g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(cores), 3)); g.computeVertexNormals(); return g;
  })();
  tGeoArv = tGeo;
  arvores = new THREE.InstancedMesh(tGeo, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), MAX_ARV); arvores.frustumCulled = false; arvores.castShadow = true; arvores.receiveShadow = true; cena.add(arvores);
  const casaGeo = (() => {
    // paredes 1,1 × 0,7 × 0,9; frente (+z) com porta e janela, laterais e fundos com janelas (atlas: metade esquerda = frente)
    const W = 0.55, H = 0.7, Dz = 0.45, P_ = [], N_ = [], U_ = [];
    const face = (a, b, c, d, n, u0, u1) => { P_.push(...a, ...b, ...c, ...a, ...c, ...d); for (let k = 0; k < 6; k++) N_.push(...n); U_.push(u0, 0, u1, 0, u1, 1, u0, 0, u1, 1, u0, 1); };
    face([-W, 0, Dz], [W, 0, Dz], [W, H, Dz], [-W, H, Dz], [0, 0, 1], 0, 0.5);
    face([W, 0, -Dz], [-W, 0, -Dz], [-W, H, -Dz], [W, H, -Dz], [0, 0, -1], 0.5, 1);
    face([W, 0, Dz], [W, 0, -Dz], [W, H, -Dz], [W, H, Dz], [1, 0, 0], 0.5, 1);
    face([-W, 0, -Dz], [-W, 0, Dz], [-W, H, Dz], [-W, H, -Dz], [-1, 0, 0], 0.5, 1);
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P_, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N_, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U_, 2)); return g;
  })();
  const telhaGeo = (() => {
    // telhado de quatro águas com beiral, de 0,68 a 1,2 de altura
    const W = 0.68, Dz = 0.56, y0 = 0.68, y1 = 1.2, r = 0.3, P_ = [];
    const A = [-W, y0, Dz], B = [W, y0, Dz], C = [W, y0, -Dz], Dd = [-W, y0, -Dz], R1 = [-r, y1, 0], R2 = [r, y1, 0];
    P_.push(...A, ...B, ...R2, ...A, ...R2, ...R1, ...C, ...Dd, ...R1, ...C, ...R1, ...R2, ...B, ...C, ...R2, ...Dd, ...A, ...R1, ...A, ...Dd, ...C, ...A, ...C, ...B);
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P_, 3)); g.computeVertexNormals(); return g;
  })();
  const texCasa = canvasTex(256, 128, (c, w, h) => {
    c.fillStyle = "#fff"; c.fillRect(0, 0, w, h); c.fillStyle = "#e9e4da"; c.fillRect(0, h - 10, w, 10);   // rodapé
    const jan = (x, y, jw, jh) => { c.fillStyle = "#f7f4ee"; c.fillRect(x - 3, y - 3, jw + 6, jh + 6); c.fillStyle = "#3d4a55"; c.fillRect(x, y, jw, jh); c.fillStyle = "#6f8496"; c.fillRect(x + 2, y + 2, jw / 2 - 3, jh - 4); c.fillStyle = "#f7f4ee"; c.fillRect(x + jw / 2 - 1, y, 2, jh); };
    c.fillStyle = "#6b4a33"; c.fillRect(24, 50, 28, 70); c.fillStyle = "#58402e"; c.fillRect(28, 54, 20, 62); c.fillStyle = "#d9c27a"; c.fillRect(44, 86, 3, 3);   // porta
    jan(70, 46, 40, 34); jan(150, 46, 34, 32); jan(206, 46, 34, 32);
  });
  texCasa.anisotropy = 4;
  casas = new THREE.InstancedMesh(casaGeo, new THREE.MeshLambertMaterial({ map: texCasa }), MAX_C); telhas = new THREE.InstancedMesh(telhaGeo, new THREE.MeshLambertMaterial({ flatShading: true }), MAX_C);
  casas.frustumCulled = telhas.frustumCulled = false; casas.castShadow = telhas.castShadow = true; casas.receiveShadow = true; cena.add(casas, telhas);
  // eucaliptais (silvicultura no mapa de uso do INEA): árvores altas e finas, em fileiras
  const eGeo = (() => {
    const copa = new THREE.IcosahedronGeometry(0.42, 0); copa.scale(1, 2.3, 1); copa.translate(0, 2.35, 0);
    const tronco = new THREE.CylinderGeometry(0.05, 0.09, 2.2, 5); tronco.translate(0, 1.1, 0);
    const a = copa.toNonIndexed(), b = tronco.toNonIndexed(), n1 = a.attributes.position.count, n2 = b.attributes.position.count;
    const P_ = new Float32Array((n1 + n2) * 3); P_.set(a.attributes.position.array); P_.set(b.attributes.position.array, n1 * 3);
    const C_ = new Float32Array((n1 + n2) * 3); for (let k = 0; k < n1 + n2; k++) C_.set(k < n1 ? [0.22, 0.33, 0.22] : [0.62, 0.58, 0.52], k * 3);
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(P_, 3)); g.setAttribute("color", new THREE.BufferAttribute(C_, 3)); g.computeVertexNormals(); return g;
  })();
  eucs = new THREE.InstancedMesh(eGeo, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), MAX_EUC); eucs.frustumCulled = false; eucs.castShadow = true; eucs.count = 0; cena.add(eucs);
  // rótulos das localidades
  for (const t of D.topo || []) {
    const nome = t.n, fs = 34, cv = document.createElement("canvas"), c0 = cv.getContext("2d"); c0.font = `italic 800 ${fs}px Montserrat, sans-serif`;
    cv.width = Math.ceil(c0.measureText(nome).width) + 24; cv.height = fs + 22; const c = cv.getContext("2d");
    c.font = `italic 800 ${fs}px Montserrat, sans-serif`; c.textBaseline = "middle"; c.lineJoin = "round"; c.lineWidth = 7; c.strokeStyle = "rgba(255,250,236,.95)"; c.strokeText(nome, 12, cv.height / 2); c.fillStyle = "#5a3d22"; c.fillText(nome, 12, cv.height / 2);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, alphaTest: 0.05, depthTest: false })); const k = 0.04;
    sp.scale.set(cv.width * k, cv.height * k, 1); sp.center.set(0.5, 0); sp.visible = false; sp.renderOrder = 6; cena.add(sp); fixar(sp, t.x, t.y, 4);
    PLV.push({ x: t.x, y: t.y, s: sp, topo: true });
  }
  ROT.push(...D.locs.map(l => {
    const nome = l.n.toUpperCase(), fs = 30, pad = 14;
    const cv = document.createElement("canvas"), cx = cv.getContext("2d"); cx.font = `800 ${fs}px Montserrat, sans-serif`;
    const tw = Math.ceil(cx.measureText(nome).width) + pad * 2, th = fs + 16, H = th + 46;
    cv.width = tw + 8; cv.height = H; const c = cv.getContext("2d");
    c.fillStyle = "#6b4a2b"; c.fillRect(cv.width / 2 - 4, th, 8, H - th);                       // poste
    c.fillStyle = "#f6efdc"; c.fillRect(4, 2, tw, th); c.strokeStyle = "#1d1d1b"; c.lineWidth = 4; c.strokeRect(4, 2, tw, th);
    c.fillStyle = "#e0782f"; c.fillRect(4, 2, 8, th);
    c.fillStyle = "#1d1d1b"; c.font = `800 ${fs}px Montserrat, sans-serif`; c.textBaseline = "middle"; c.fillText(nome, 4 + pad, 2 + th / 2 + 1);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, alphaTest: 0.1 })); const k = 0.032;
    s.scale.set(cv.width * k, cv.height * k, 1); s.center.set(0.5, 0); s.visible = false; s.renderOrder = 5; cena.add(s); fixar(s, l.x + 3, l.y - 2.5, 0.6);
    return { ...l, s };
  }));
  await etapa("ruas e estradas"); criarRuas();
  await etapa("rios"); criarAgua(); criarCheia(); criarCorridas();
  await etapa("lavouras e pastos"); criarCampo(); criarParapente();
  await etapa("personagens"); await folhas; await criarPersonagens();
  await etapa("cartas e missões"); criarObjetos();
  await etapa("pronto"); CARGA.feitos = CARGA.etapas; CARGA.etapa = "pronto"; progressoCarga();
  setTimeout(preCarregarFotos, 2500);
  addEventListener("resize", ajustar); ajustar();
  $("carga").textContent = "Mapa 3D pronto.";
}
// ruas das cidades (arruamento do IBGE) como faixas sobre o relevo, escondidas pela névoa como o terreno
let ruasMesh = null;
const TEXRUA = { tex: { value: null }, usa: { value: 0 } };
function criarRuas() {
  if (!D.ruas || !D.ruas.length) return;
  const P3 = [], C3 = [], UV = [], I = []; let n = 0;
  const RV = []; let dist = 0;
  for (const r of D.ruas) {
    if (!r.p || r.p.length < 2) continue;
    const w = (r.larg || (r.pav ? ESTILO.larAsf : ESTILO.larTerra)), cor = r.cor != null ? hexRgb(r.cor) : r.pav ? ESTILO.asf : ESTILO.terra, q = [];
    for (let k = 0; k < r.p.length - 1; k++) { const [ax, az] = r.p[k], [bx, bz] = r.p[k + 1], L = Math.hypot(bx - ax, bz - az), m = Math.max(1, Math.ceil(L / 0.6)); for (let t = 0; t < m; t++) q.push([ax + (bx - ax) * t / m, az + (bz - az) * t / m]); }
    q.push(r.p[r.p.length - 1]);
    for (let k = 0; k < q.length; k++) {
      const a = q[Math.max(0, k - 1)], b = q[Math.min(q.length - 1, k + 1)]; let tx = b[0] - a[0], tz = b[1] - a[1]; const L = Math.hypot(tx, tz) || 1; tx /= L; tz /= L;
      const [x, z] = q[k], y = chao(x, z) + 0.07;
      if (k) dist += Math.hypot(x - q[k - 1][0], z - q[k - 1][1]);
      P3.push(x - tz * w, y, z + tx * w, x + tz * w, y, z - tx * w); C3.push(...cor, ...cor); RV.push(dist / (w * 4), 0, dist / (w * 4), 1);
      UV.push((x - tz * w) / DW, 1 - (z + tx * w) / DH, (x + tz * w) / DW, 1 - (z - tx * w) / DH);
      if (k) { const a0 = n - 2, a1 = n - 1, b0 = n, b1 = n + 1; I.push(a0, b0, a1, a1, b0, b1); }
      n += 2;
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P3, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(C3, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(UV, 2)); g.setAttribute("ruv", new THREE.Float32BufferAttribute(RV, 2)); g.setIndex(I); g.computeVertexNormals();
  const branco = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); branco.needsUpdate = true;
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, map: branco, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide });
  mat.onBeforeCompile = sh => { sh.uniforms.nevoa = { value: NV.tex }; sh.uniforms.texRua = TEXRUA.tex; sh.uniforms.usaTexRua = TEXRUA.usa;
    sh.vertexShader = "attribute vec2 ruv;\nvarying vec2 vRuv;\n" + sh.vertexShader.replace("#include <uv_vertex>", "#include <uv_vertex>\n vRuv = ruv;");
    sh.fragmentShader = "uniform sampler2D nevoa;\nuniform sampler2D texRua;\nuniform float usaTexRua;\nvarying vec2 vRuv;\n" + sh.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\n if (usaTexRua > 0.5) diffuseColor.rgb *= texture2D(texRua, vRuv).rgb * 2.0;\n float nv = smoothstep(0.05, 0.9, texture2D(nevoa, vMapUv).r);\n if (nv < 0.02) discard;\n diffuseColor.rgb = mix(vec3(0.92, 0.88, 0.76), diffuseColor.rgb, nv);"); };
  ruasMesh = new THREE.Mesh(g, mat); ruasMesh.receiveShadow = true; ruasMesh.renderOrder = 1; cena.add(ruasMesh);
}
function refazerRuas() { if (ruasMesh) { cena.remove(ruasMesh); ruasMesh.geometry.dispose(); ruasMesh = null; } criarRuas(); }
// pontes: tabuleiro por cima do rio, onde a estrada cruza a água (o personagem atravessa sem nadar)
const PONTE = new Map(); let pontesMesh = null;
const ponteEm = (x, z) => { const v = PONTE.get(Math.round(z * 2) * 4000 + Math.round(x * 2)); return v === undefined ? NaN : v; };
const altP = (x, z) => { const p = ponteEm(x, z); return isNaN(p) ? altEm(x, z) : Math.max(p, altEm(x, z)); };
const chaoP = (x, z) => vy(altP(x, z));
const aguaP = (x, z) => isNaN(ponteEm(x, z)) ? aguaEm(x, z) : 0;
function criarPontes() {
  PONTE.clear();
  const P3 = [], C3 = [], UV = [], I = []; let n = 0;
  const quad = (a, b, c, d, cor) => { for (const v of [a, b, c, d]) { P3.push(...v); C3.push(...cor); UV.push(v[0] / DW, 1 - v[2] / DH); } I.push(n, n + 2, n + 1, n + 1, n + 2, n + 3); n += 4; };
  for (const pt of D.pontes || []) {
    const q = pt.p, a = q[0], b = q[q.length - 1], h = Math.max(altEm(a[0], a[1]), altEm(b[0], b[1])) + 0.6;
    pt.h = h; const w = pt.w / 2 + 0.12, y = vy(h) + 0.06, cor = pt.pav ? [0.09, 0.09, 0.1] : [0.36, 0.26, 0.16], lado = [0.62, 0.6, 0.56];
    for (let k = 0; k < q.length - 1; k++) {
      const [x0, z0] = q[k], [x1, z1] = q[k + 1], L = Math.hypot(x1 - x0, z1 - z0) || 1, tx = (x1 - x0) / L, tz = (z1 - z0) / L, nx = -tz * w, nz = tx * w;
      quad([x0 + nx, y, z0 + nz], [x0 - nx, y, z0 - nz], [x1 + nx, y, z1 + nz], [x1 - nx, y, z1 - nz], cor);                       // pista
      for (const s of [1, -1]) {                                                                                                  // muretas
        const ex = nx * s, ez = nz * s, ix = ex * 0.86, iz = ez * 0.86;
        quad([x0 + ex, y + 0.32, z0 + ez], [x0 + ex, y - 0.35, z0 + ez], [x1 + ex, y + 0.32, z1 + ez], [x1 + ex, y - 0.35, z1 + ez], lado);
        quad([x0 + ix, y + 0.32, z0 + iz], [x0 + ex, y + 0.32, z0 + ez], [x1 + ix, y + 0.32, z1 + iz], [x1 + ex, y + 0.32, z1 + ez], [0.82, 0.8, 0.76]);
      }
      const passos = Math.max(1, Math.ceil(L / 0.25));
      for (let t = 0; t <= passos; t++) { const cx = x0 + (x1 - x0) * t / passos, cz = z0 + (z1 - z0) * t / passos;
        for (let o = -pt.w / 2; o <= pt.w / 2 + 1e-6; o += 0.25) PONTE.set(Math.round((cz + tx * o) * 2) * 4000 + Math.round((cx - tz * o) * 2), h); }
    }
  }
  if (!n) return;
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P3, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(C3, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(UV, 2)); g.setIndex(I); g.computeVertexNormals();
  const branco = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); branco.needsUpdate = true;
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, map: branco, side: THREE.DoubleSide });
  mat.onBeforeCompile = sh => { sh.uniforms.nevoa = { value: NV.tex };
    sh.fragmentShader = "uniform sampler2D nevoa;\n" + sh.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\n float nv = smoothstep(0.05, 0.9, texture2D(nevoa, vMapUv).r);\n if (nv < 0.02) discard;\n diffuseColor.rgb = mix(vec3(0.92, 0.88, 0.76), diffuseColor.rgb, nv);"); };
  pontesMesh = new THREE.Mesh(g, mat); pontesMesh.renderOrder = 3; cena.add(pontesMesh);
}
function refazerPontes() { if (pontesMesh) { cena.remove(pontesMesh); pontesMesh.geometry.dispose(); pontesMesh = null; } criarPontes(); }
// placas na divisa com os municípios vizinhos (no lugar dos nomes pintados no chão)
const PLV = [];
function criarPlacasVizinhos() {
  for (const v of D.placasViz || []) {
    const s = placaTexto(`LIMITE · ${v.n.toUpperCase()}`, "#8a8a84", 0.03); s.renderOrder = 5; s.visible = false; fixar(s, v.x, v.y, 0.4); cena.add(s); PLV.push({ ...v, s });
  }
}
const fotoEm = (el, src) => window.EDICAO ? window.EDICAO.img(el, src) : (el.src = src);
function preCarregarFotos() {
  const fotos = new Set([...(F.cartas || []).map(c => c.foto)].filter(f => f && !String(f).startsWith("asset:")));
  let atraso = 0; for (const f of fotos) { setTimeout(() => { const i = new Image(); i.decoding = "async"; i.src = f; }, atraso); atraso += 150; }
}
function alturasTerreno() { for (let k = 0; k < GW * GH; k++) pos[k * 3 + 1] = vy(ALT(k)); }
function ajustar() { if (!renderer) return; renderer.setSize(innerWidth, innerHeight); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); }
function povoar(px, pz) {
  const R2 = RAIO_POV * RAIO_POV; let n = 0;
  const FL5L = [], fl5 = F && F.numero === 5 && FLORA5.malhas.ipeAmarelo;
  for (const lista of [D.arv, ARV_ROCHA]) for (const a of lista) { const [x, z, s] = a;
    const dx = x - px, dz = z - pz; if (dx * dx + dz * dz > R2 || !visto(x, z)) continue; if (n >= MAX_ARV) break; if (ROCHAS.length && rochaParede(x, z)) continue;
    if (fl5) { if (PG5.cortadas.size && PG5.cortadas.has(a)) continue; const t5 = especieArv5(x, z); FL5L.push([x, z, s, t5]); if (t5) continue; }
    qt.setFromAxisAngle(EIXO_Y, (x * 13.7 + z) % 6.28); sc.set(s, s, s); ps.set(x, chao(x, z) - 0.05, z);
    arvores.setMatrixAt(n, mtx.compose(ps, qt, sc)); arvores.setColorAt(n, a[3] != null ? corTmp.setHex(a[3]) : SUBST.arvore && !SUBST.arvore.cores ? corBranca : corArv[Math.floor((x * 7 + z * 3) % 5)]); n++;
  }
  if (fl5) povoarFlora5(FL5L);
  arvores.count = n; arvores.instanceMatrix.needsUpdate = true; if (arvores.instanceColor) arvores.instanceColor.needsUpdate = true;
  if (eucs && D.euc) { let e = 0; for (const [x, z, s] of D.euc) { const dx = x - px, dz = z - pz; if (dx * dx + dz * dz > R2 || !visto(x, z)) continue; if (e >= MAX_EUC) break;
      qt.setFromAxisAngle(EIXO_Y, (x * 7.1 + z) % 6.28); sc.set(s, s, s); ps.set(x, chao(x, z) - 0.05, z); eucs.setMatrixAt(e++, mtx.compose(ps, qt, sc)); }
    eucs.count = e; eucs.instanceMatrix.needsUpdate = true; }
  let m = 0;
  for (const c of D.casas) {
    const [x, z, t, rot = ((c[0] + c[1]) % 2) * 0.4, tipo = 0, sx = 0.8, sy = 0.8, sz = 0.8] = c;
    const dx = x - px, dz = z - pz; if (dx * dx + dz * dz > R2 || !visto(x, z)) continue; if (m >= MAX_C) break; if (ROCHAS.length && rochaAlt(x, z) > -1e8) continue;
    qt.setFromAxisAngle(EIXO_Y, rot); sc.set(sx, sy, sz); ps.set(x, chao(x, z) - 0.06, z);
    mtx.compose(ps, qt, sc); casas.setMatrixAt(m, mtx);
    if (tipo === 2) { sc.set(sx * 1.02, sy * 0.12, sz * 1.02); ps.y += 0.7 * sy - 0.95 * sy * 0.12; mtx.compose(ps, qt, sc); }   // comércio: laje
    else if (tipo === 1) { ps.y += 0.7 * sy * 0.45; mtx.compose(ps, qt, sc.set(sx, sy * 0.7, sz)); }
    telhas.setMatrixAt(m, mtx); casas.setColorAt(m, c[8] != null ? corTmp.setHex(c[8]) : SUBST.casa && !SUBST.casa.cores ? corBranca : corCasa[t % 5]); telhas.setColorAt(m, c[9] != null ? corTmp.setHex(c[9]) : tipo === 2 ? corLaje : corTelha[t % 3]); m++;
  }
  casas.count = telhas.count = m; for (const o of [casas, telhas]) { o.instanceMatrix.needsUpdate = true; if (o.instanceColor) o.instanceColor.needsUpdate = true; }
  povoarNascentes(px, pz); povoarCampo(px, pz);
  if (window.__aoPovoar) window.__aoPovoar(px, pz);
}
function mudarExagero() {
  EXAG = EXAG > 2 ? 1 : EXAG > 1.2 ? 3 : 1.8;
  alturasTerreno(); geo.attributes.position.needsUpdate = true; geo.computeVertexNormals();
  for (const f of fixos) f.obj.position.y = chao(f.x, f.z) + f.dy;
  for (const o of ROCHAS) if (o.mesh) o.mesh.scale.y = EXAG;
  for (const f of FAIXAS) f.refazer();
  refazerRuas(); refazerAguas(); refazerCampo();
  povoar(G.p.x, G.p.z); aviso(`Exagero vertical do relevo: ${EXAG}×`);
}

/* =====================================================================
   PERSONAGENS 3D (recortados dos vídeos, sempre de frente para a câmera)
   ===================================================================== */
const PERS = {};
const ALTURA = 2.6;
async function criarPersonagens() {
  for (const id of ["lontrilha", "hidrosfera", "atmosfera", "litosfera", "pirosfera", "biosfera"]) {
    if (!FOLHA[id]) continue; const meta = FOLHA[id].meta;
    const tex = new THREE.Texture(FOLHA[id].img); tex.needsUpdate = true; tex.colorSpace = THREE.SRGBColorSpace;
    const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, alphaTest: 0.08, fog: false, depthTest: false, depthWrite: false }));
    spr.renderOrder = 20; spr.visible = false; cena.add(spr);
    const sombra = new THREE.Mesh(new THREE.CircleGeometry(0.9, 24), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.25, depthWrite: false, depthTest: false }));
    sombra.renderOrder = 19; sombra.visible = false; cena.add(sombra);
    PERS[id] = { meta, tex, spr, sombra, W: tex.image.width, H: tex.image.height };
  }
}
// corte: fração de cima do quadro que fica visível (nadando, o corpo fica meio dentro d'água)
function quadro(id, anim, t, flip, umaVez, corte = 1) {
  const p = PERS[id], a = p.meta.anims[anim] || p.meta.anims.frente; let i = Math.floor(t * (a.fps || FPS[anim] || 12));
  i = umaVez ? Math.min(i, a.q.length - 1) : i % a.q.length;
  const [x, y, w, h0] = a.q[i], k = ALTURA / (a.alt || p.meta.altura), h = corte < 1 ? Math.max(4, (a.ay * corte)) : h0;
  p.tex.repeat.set((flip ? -w : w) / p.W, h / p.H); p.tex.offset.set((flip ? x + w : x) / p.W, 1 - (y + h) / p.H);
  p.spr.center.set(flip ? 1 - a.ax / w : a.ax / w, corte < 1 ? 0 : 1 - a.ay / h); p.spr.scale.set(w * k, h * k, 1);
}
const ONDAS = [];
function ondas(e, y) {
  e.ondaT = (e.ondaT || 0) - 0.016;
  if (e.ondaT <= 0) {
    e.ondaT = e.anda ? 0.35 : 0.9;
    let o = ONDAS.find(o => o.v <= 0);
    if (!o && ONDAS.length < 10) { const m = new THREE.Mesh(new THREE.RingGeometry(0.75, 0.95, 28), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.renderOrder = 18; cena.add(m); o = { m, v: 0 }; ONDAS.push(o); }
    if (o) { o.v = 1; o.m.position.set(e.x, y + 0.05, e.z); }
  }
}
function atualizarOndas(dt) { for (const o of ONDAS) { if (o.v <= 0) { o.m.visible = false; continue; } o.v -= dt * 0.9; o.m.visible = true; o.m.scale.setScalar(1 + (1 - o.v) * 2.2); o.m.material.opacity = 0.55 * o.v; } }
function posicionarPersonagem(e) {
  const p = PERS[e.id], voa = (G.voo || G.para) && e === G.p, hy = voa ? (G.voo ? G.voo.y : G.para.y) : (e === G.p && G.s5 && G.s5.tipo === "copa") ? G.s5.y : chaoP(e.x, e.z), atmo = e.id === "atmosfera";
  let anim = e.face, t = e.t, umaVez = false;
  if (e.pulo > 0) { anim = "pulo"; t = (0.75 - e.pulo); umaVez = true; }
  else if (e.dano > 0) { anim = "dano"; t = 0.8 - e.dano; umaVez = true; }
  else if (e.jato) { anim = "poder"; t = e.tj; }
  else if (e.festa) { anim = "comemora"; t = e.tj; }
  else if (!e.anda) t = 0;
  const nada = !atmo && !voa && aguaP(e.x, e.z) === 4 && e.pulo <= 0;
  if (voa) { anim = "lado"; t = G.t; }
  let corte = nada ? 0.6 : 1;
  if (nada && !e.jato && !e.festa && e.dano <= 0) {
    // nadando de lado: animação de nado própria (cortada na linha d'água); de frente e de costas, meio corpo
    if (e.face === "lado" && PERS[e.id].meta.anims.nada) { anim = "nada"; t = G.t; corte = 0.999; } else { anim = e.face; t = e.t * 0.7; }
  }
  quadro(e.id, anim, t, e.flip, umaVez, corte);
  const salto = e.pulo > 0 ? Math.sin((0.75 - e.pulo) / 0.75 * Math.PI) * 1.5 : 0;
  const boia = nada ? (anim === "nada" ? 0.1 : 0.25) + Math.sin(G.t * 3 + e.x) * 0.12 : atmo && !voa ? 0.5 + Math.sin(G.t * 2.4 + e.x) * 0.25 : 0;
  p.spr.position.set(e.x, hy + salto + boia, e.z); p.spr.visible = e.inv <= 0 || Math.floor(e.inv * 12) % 2 === 0;
  const hc = chaoP(e.x, e.z); p.sombra.position.set(e.x, hc + 0.05, e.z); p.sombra.visible = !nada; p.sombra.scale.setScalar(Math.max(0.3, 1 - salto * 0.2 - (hy - hc) * 0.05));
  if (nada) ondas(e, hy + boia);
  const hx = chao(e.x + 0.6, e.z) - chao(e.x - 0.6, e.z), hz = chao(e.x, e.z + 0.6) - chao(e.x, e.z - 0.6);
  p.sombra.rotation.set(-Math.PI / 2 + Math.atan2(hz, 1.2), 0, -Math.atan2(hx, 1.2));
}

/* =====================================================================
   OBJETOS DA FASE
   ===================================================================== */
const ROT = [];
const FAIXAS = [];   // fitas que acompanham o terreno (esgoto, mancha do rio)
let texFumaca, texCartaA, texCartaB, texCartaP, texGota, texGotaBloq, texGotaFinal, texHeroiMarca, framesFogo = [], texEsgoto, texPluma, texPlumaAlfa, texPlaca;
let setaChao, nascMesh, farol, texGotaChave, texVida, texMuda, texNuvem, tGeoArv;
function iconeCarta(cor, rotulo) {
  return canvasTex(128, 160, (c, w, h) => {
    c.fillStyle = "rgba(0,0,0,.25)"; c.fillRect(14, 14, 108, 140);
    c.fillStyle = "#fff"; c.strokeStyle = "#1d1d1b"; c.lineWidth = 6; c.fillRect(8, 8, 108, 140); c.strokeRect(8, 8, 108, 140);
    c.fillStyle = cor; c.fillRect(11, 11, 102, 34);
    c.fillStyle = "#fff"; c.font = `900 ${rotulo.length > 8 ? 13 : 17}px Montserrat, sans-serif`; c.textAlign = "center"; c.fillText(rotulo, 62, 34);
    c.fillStyle = "#1d1d1b"; c.font = "900 64px Montserrat, sans-serif"; c.fillText(rotulo === "ATLAS" ? "A" : rotulo === "PATRIMÔNIO" ? "P" : "?", 62, 118);
  });
}
function iconeGota(cor, sinal) {
  return canvasTex(128, 160, (c) => {
    c.translate(64, 0);
    c.beginPath(); c.moveTo(0, 8); c.bezierCurveTo(30, 52, 52, 78, 52, 104); c.arc(0, 104, 52, 0, Math.PI); c.bezierCurveTo(-52, 78, -30, 52, 0, 8); c.closePath();
    c.fillStyle = cor; c.fill(); c.lineWidth = 6; c.strokeStyle = "#1d1d1b"; c.stroke();
    c.fillStyle = "rgba(255,255,255,.55)"; c.beginPath(); c.ellipse(-22, 92, 8, 16, 0.4, 0, 7); c.fill();
    c.fillStyle = "#fff"; c.font = "900 58px Montserrat, sans-serif"; c.textAlign = "center"; c.fillText(sinal, 4, 126);
  });
}
function iconeNuvem(cor, sinal) {
  return canvasTex(160, 128, (c) => {
    c.fillStyle = "rgba(0,0,0,.18)"; c.beginPath(); c.ellipse(84, 112, 54, 9, 0, 0, 7); c.fill();
    c.fillStyle = cor; c.strokeStyle = "#1d1d1b"; c.lineWidth = 6; c.beginPath();
    c.arc(48, 72, 30, Math.PI * 0.5, Math.PI * 1.5); c.arc(80, 46, 34, Math.PI * 1.05, Math.PI * 1.95); c.arc(116, 70, 28, Math.PI * 1.4, Math.PI * 0.5); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = "rgba(255,255,255,.6)"; c.beginPath(); c.ellipse(62, 44, 12, 7, -0.4, 0, 7); c.fill();
    if (sinal === "cadeado") { c.fillStyle = "#fff"; c.fillRect(66, 66, 30, 24); c.lineWidth = 6; c.strokeStyle = "#fff"; c.beginPath(); c.arc(81, 66, 10, Math.PI, 0); c.stroke(); c.fillStyle = "#1d1d1b"; c.fillRect(79, 73, 5, 10); return; }
    c.fillStyle = "#1d1d1b"; c.font = "900 46px Montserrat, sans-serif"; c.textAlign = "center"; c.fillText(sinal, 82, 92);
  });
}
// placa com texto (escolas, estações e sirenes)
function placaTexto(txt, cor, k = 0.026) {
  const fs = 28, pad = 12, cv = document.createElement("canvas"), cx = cv.getContext("2d"); cx.font = `800 ${fs}px Montserrat, sans-serif`;
  const tw = Math.ceil(cx.measureText(txt).width) + pad * 2 + 8, th = fs + 14; cv.width = tw + 8; cv.height = th + 6; const c = cv.getContext("2d");
  c.fillStyle = "#fff"; c.fillRect(4, 2, tw, th); c.strokeStyle = "#1d1d1b"; c.lineWidth = 4; c.strokeRect(4, 2, tw, th); c.fillStyle = cor; c.fillRect(4, 2, 8, th);
  c.fillStyle = "#1d1d1b"; c.font = `800 ${fs}px Montserrat, sans-serif`; c.textBaseline = "middle"; c.fillText(txt, 4 + pad + 6, 2 + th / 2 + 1);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, alphaTest: 0.1 })); s.scale.set(cv.width * k, cv.height * k, 1); s.center.set(0.5, 0); return s;
}
function sprite(tex, alt) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, alphaTest: 0.05 })); s.scale.set(alt * 0.8, alt, 1); s.center.set(0.5, 0); return s; }
// fita: geometria em faixa que segue o terreno ao longo de uma polilinha
function fita(pts, larg, mat, dy = 0.25) {
  const n = pts.length, g = new THREE.BufferGeometry(), p = new Float32Array(n * 2 * 3), u = new Float32Array(n * 2 * 2), ix = [];
  let L = 0; const comp = [0]; for (let i = 1; i < n; i++) { L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); comp.push(L); }
  const f = { mesh: null, refazer() {
    for (let i = 0; i < n; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)]; let tx = b[0] - a[0], tz = b[1] - a[1]; const m = Math.hypot(tx, tz) || 1; tx /= m; tz /= m;
      const w = (typeof larg === "function" ? larg(i / (n - 1)) : larg) / 2;
      for (const [k, s] of [[0, -1], [1, 1]]) {
        const x = pts[i][0] - tz * w * s, z = pts[i][1] + tx * w * s;
        const y = typeof dy === "function" ? dy(i / (n - 1)) : Math.max(chao(x, z), chao(pts[i][0], pts[i][1])) + dy;
        p.set([x, y, z], (i * 2 + k) * 3);
      }
    }
    g.attributes.position.needsUpdate = true;
  } };
  for (let i = 0; i < n; i++) { u.set([comp[i] / Math.max(1, L), 0, comp[i] / Math.max(1, L), 1], i * 4); if (i < n - 1) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); }
  g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("uv", new THREE.BufferAttribute(u, 2)); g.setIndex(ix);
  f.mesh = new THREE.Mesh(g, mat); f.mesh.frustumCulled = false; f.mesh.renderOrder = 2; f.refazer(); cena.add(f.mesh); FAIXAS.push(f); f.comp = L; return f;
}
const kMac = (x, z) => { let b = 0, d = 1e9; for (let i = 0; i < MAC.length; i++) { const e = (MAC[i][0] - x) ** 2 + (MAC[i][1] - z) ** 2; if (e < d) { d = e; b = i; } } return b; };

function criarObjetos() {
  texCartaA = iconeCarta("#e0782f", "ATLAS"); texCartaB = iconeCarta("#6da7d3", "CONCEITO"); texCartaP = iconeCarta("#5a8f3a", "PATRIMÔNIO");
  texGota = iconeGota("#3fa9e0", "?"); texGotaBloq = iconeGota("#9aa3a8", "…"); texGotaFinal = iconeGota("#1f6fb2", "!");
  texHeroiMarca = iconeGota("#4fd1ff", "★");
  if (F.numero === 2) { texGota = iconeNuvem("#d9d2f2", "?"); texGotaBloq = iconeNuvem("#a7a7b4", "…"); texGotaFinal = iconeNuvem("#b9a6f0", "!"); texHeroiMarca = iconeNuvem("#c9b8ff", "★"); }
  texGotaChave = canvasTex(128, 160, (c) => {
    c.translate(64, 0); c.beginPath(); c.moveTo(0, 8); c.bezierCurveTo(30, 52, 52, 78, 52, 104); c.arc(0, 104, 52, 0, Math.PI); c.bezierCurveTo(-52, 78, -30, 52, 0, 8); c.closePath();
    c.fillStyle = "#8fb6cf"; c.fill(); c.lineWidth = 6; c.strokeStyle = "#1d1d1b"; c.stroke();
    c.fillStyle = "#fff"; c.fillRect(-20, 96, 40, 32); c.lineWidth = 7; c.strokeStyle = "#fff"; c.beginPath(); c.arc(0, 96, 13, Math.PI, 0); c.stroke();
    c.fillStyle = "#1d1d1b"; c.fillRect(-3, 106, 6, 12);
  });
  if (F.numero === 2) texGotaChave = iconeNuvem("#9aa8bf", "cadeado");
  if (F.numero === 3) { texGota = iconePedra("#c9b79c", "?"); texGotaBloq = iconePedra("#9a948b", "…"); texGotaFinal = iconePedra("#e0a45a", "!"); texHeroiMarca = iconePedra("#b98b5e", "★"); texGotaChave = iconePedra("#8f8a82", "cadeado"); }
  if (F.numero === 5) { texGota = iconePedra("#6cc24a", "?"); texGotaBloq = iconePedra("#8fa88a", "…"); texGotaFinal = iconePedra("#3f9b4f", "!"); texHeroiMarca = iconePedra("#3f9b4f", "★"); texGotaChave = iconePedra("#7f9a7a", "cadeado"); }
  if (F.numero === 4) { texGota = iconePedra("#f08a3a", "?"); texGotaBloq = iconePedra("#a0846c", "…"); texGotaFinal = iconePedra("#ffb02e", "!"); texHeroiMarca = iconePedra("#e2552b", "★"); texGotaChave = iconePedra("#8f7a6a", "cadeado"); }
  texVida = canvasTex(96, 96, (c) => { c.fillStyle = "#e0483f"; c.strokeStyle = "#1d1d1b"; c.lineWidth = 5; c.beginPath(); c.moveTo(48, 84); c.bezierCurveTo(4, 52, 10, 10, 48, 30); c.bezierCurveTo(86, 10, 92, 52, 48, 84); c.fill(); c.stroke(); c.fillStyle = "rgba(255,255,255,.7)"; c.beginPath(); c.ellipse(32, 38, 7, 11, -0.5, 0, 7); c.fill(); });
  texMuda = canvasTex(96, 128, (c) => { c.fillStyle = "#7a5634"; c.beginPath(); c.ellipse(48, 112, 34, 12, 0, 0, 7); c.fill(); c.strokeStyle = "#3d7a2c"; c.lineWidth = 7; c.beginPath(); c.moveTo(48, 110); c.lineTo(48, 52); c.stroke(); c.fillStyle = "#5caa3c"; c.beginPath(); c.ellipse(30, 56, 18, 9, -0.5, 0, 7); c.fill(); c.beginPath(); c.ellipse(66, 46, 18, 9, 0.5, 0, 7); c.fill(); c.fillStyle = "#fff"; c.strokeStyle = "#1d1d1b"; c.lineWidth = 4; c.beginPath(); c.arc(48, 18, 15, 0, 7); c.fill(); c.stroke(); c.fillStyle = "#1d1d1b"; c.font = "900 22px Montserrat, sans-serif"; c.textAlign = "center"; c.fillText("+", 48, 26); });
  texNuvem = canvasTex(128, 96, (c) => { for (let i = 0; i < 16; i++) { const x = 20 + Math.random() * 88, y = 26 + Math.random() * 44, r = 18 + Math.random() * 16, g = c.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, "rgba(206,214,60,.85)"); g.addColorStop(0.6, "rgba(150,170,40,.55)"); g.addColorStop(1, "rgba(120,140,30,0)"); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } });
  for (let f = 0; f < 6; f++) framesFogo.push(canvasTex(96, 128, (c) => {
    for (let i = 0; i < 26; i++) {
      const x = 48 + Math.sin(i * 7.3 + f * 1.1) * 22, y = 120 - (i * 4.2 + f * 3) % 100, r = 22 * (1 - (120 - y) / 120) + 6;
      const g = c.createRadialGradient(x, y, 1, x, y, r); g.addColorStop(0, "rgba(255,236,140,.95)"); g.addColorStop(0.45, "rgba(255,140,40,.8)"); g.addColorStop(1, "rgba(220,40,20,0)");
      c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
    }
  }));
  texEsgoto = canvasTex(64, 64, (c) => { c.fillStyle = "#4a3a22"; c.fillRect(0, 0, 64, 64); for (let i = 0; i < 50; i++) { c.fillStyle = `rgba(${95 + Math.random() * 50},${75 + Math.random() * 35},40,.75)`; c.fillRect(Math.random() * 64, Math.random() * 64, 14, 2); } });
  texEsgoto.wrapS = texEsgoto.wrapT = THREE.RepeatWrapping;
  texPluma = canvasTex(128, 64, (c) => { c.fillStyle = "#6e5a35"; c.fillRect(0, 0, 128, 64); for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(${90 + Math.random() * 70},${80 + Math.random() * 40},40,${0.3 + Math.random() * 0.5})`; c.beginPath(); c.ellipse(Math.random() * 128, Math.random() * 64, 8 + Math.random() * 10, 3 + Math.random() * 4, 0, 0, 7); c.fill(); } });
  texPluma.wrapS = texPluma.wrapT = THREE.RepeatWrapping;
  texPlumaAlfa = canvasTex(128, 16, (c) => { const g = c.createLinearGradient(0, 0, 128, 0); g.addColorStop(0, "#ddd"); g.addColorStop(0.5, "#888"); g.addColorStop(1, "#000"); c.fillStyle = g; c.fillRect(0, 0, 128, 16); });
  texPlaca = canvasTex(160, 80, (c) => { c.fillStyle = "#fff"; c.fillRect(0, 0, 160, 80); c.strokeStyle = "#1d1d1b"; c.lineWidth = 8; c.strokeRect(4, 4, 152, 72); c.fillStyle = "#1d1d1b"; c.font = "900 22px Montserrat, sans-serif"; c.textAlign = "center"; c.fillText("MARGEM", 80, 36); c.fillStyle = "#e0782f"; c.fillText("DIREITA", 80, 64); });

  // cartas
  for (const c of F.cartas) { c.spr = fixar(sprite(c.tipo === "atlas" ? texCartaA : c.tipo === "patrimonio" ? texCartaP : texCartaB, 2.6), c.x, c.y, 0.6); cena.add(c.spr); }
  // gotas de água pura (recuperam uma vida)
  F.vidaObj = F.vidas.map(([x, z]) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texVida, transparent: true, alphaTest: 0.05 })); s.scale.set(1.6, 1.6, 1); s.center.set(0.5, 0); fixar(s, x, z, 0.8); cena.add(s); return { x, z, s, pego: false }; });
  // agrotóxico no Guapiaçu: mudas de mata ciliar e nuvens de veneno
  F.matAgro = new THREE.MeshBasicMaterial({ color: 0xb9c23a, transparent: true, opacity: 0.4, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 });
  F.mudaObj = F.agro.mudas.map(([x, z]) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texMuda, transparent: true, alphaTest: 0.05 })); s.scale.set(1.8, 2.4, 1); s.center.set(0.5, 0); fixar(s, x, z, 0); cena.add(s); return { x, z, s, plantada: false, arv: null }; });
  F.nuvemObj = F.agro.nuvens.map(([x, z], i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texNuvem, transparent: true, depthWrite: false, opacity: 0.9 })); s.scale.set(10, 7, 1); cena.add(s); return { x0: x, z0: z, dx: F.agro.dir[i][0], dz: F.agro.dir[i][1], x, z, s, fase: i * 2.1 }; });
  // gotas
  for (const g of F.gotas) { g.spr = fixar(sprite(g.final ? texGotaFinal : texGota, 2.6), g.x, g.y, 0.8); if (F.numero === 2) g.spr.scale.set(3.6, 2.9, 1); cena.add(g.spr); }
  // marca da Hidrosfera
  F.marcaHeroi = fixar(sprite(texHeroiMarca, 2.2), F.heroiPos[0], F.heroiPos[1], 4.2); F.marcaHeroi.visible = false; cena.add(F.marcaHeroi);
  if (F.numero === 2) { F.marcaHeroi.scale.set(3, 2.4, 1); criarObjetosClima(); }
  if (F.numero === 3) { F.marcaHeroi.scale.set(3, 2.4, 1); for (const g of F.gotas) g.spr.scale.set(3.4, 2.7, 1); criarObjetos3(); }
  if (F.numero === 4) { F.marcaHeroi.scale.set(3, 2.4, 1); for (const g of F.gotas) g.spr.scale.set(3.4, 2.7, 1); criarObjetos4(); }
  if (F.numero === 5) { F.marcaHeroi.scale.set(3, 2.4, 1); for (const g of F.gotas) g.spr.scale.set(3.4, 2.7, 1); criarObjetos5(); }
  criarTemas(); criarSurpresa(); criarEscolas(); criarRochas();
  // nascentes do Atlas (p. 77)
  nascMesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.55, 0.55, 0.3, 14), new THREE.MeshBasicMaterial({ color: 0xffffff }), 400);
  nascMesh.frustumCulled = false; nascMesh.count = 0; cena.add(nascMesh); nascMesh.userData.ids = [];
  criarEsgotos(); criarETEs();
  // trechos sujos dos rios nos três núcleos urbanos (mudam de cor quando ficam limpos)
  // (a faixa marrom semitransparente sobre o rio foi retirada: a sujeira agora é pintada na própria água, a partir de cada cano)
  for (const n of F.nucleos) n.mat = new THREE.MeshBasicMaterial({ color: 0x7c6b3e });
  // lixo
  const geoLixo = [new THREE.CylinderGeometry(0.18, 0.22, 0.75, 8), new THREE.SphereGeometry(0.42, 8, 6), new THREE.CylinderGeometry(0.22, 0.22, 0.5, 10), new THREE.BoxGeometry(0.7, 0.35, 0.5)];
  const corLixo = [0x7fd06a, 0x3c4a3a, 0xd8433b, 0xd9c7a3];
  F.lixoObj = F.lixo.map(([x, z, t, nuc]) => {
    const o = new THREE.Mesh(geoLixo[t], new THREE.MeshLambertMaterial({ color: corLixo[t], emissive: corLixo[t], emissiveIntensity: 0.25 })); o.scale.set(2.3, t === 1 ? 1.4 : 2.3, 2.3); o.rotation.set(t === 0 ? 1.3 : 0, x, t === 1 ? 0.3 : 0);
    fixar(o, x, z, 0.6); cena.add(o);
    const brilho = new THREE.Sprite(new THREE.SpriteMaterial({ color: 0xffffff, transparent: true, opacity: 0.6, depthWrite: false })); brilho.scale.set(0.5, 0.5, 1); fixar(brilho, x, z, 2.2); cena.add(brilho);
    return { x, z, o, brilho, pego: false, n: nuc };
  });
  // queimadas
  texFumaca = canvasTex(128, 128, (c) => { for (let i = 0; i < 14; i++) { const x = 40 + Math.random() * 48, y = 30 + Math.random() * 70, r = 18 + Math.random() * 20, g = c.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, "rgba(110,110,110,.55)"); g.addColorStop(1, "rgba(110,110,110,0)"); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } });
  F.fogoObj = F.fogo.map(([x, z]) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: framesFogo[0], transparent: true, depthWrite: false })); s.center.set(0.5, 0.05); s.scale.set(4.2, 5.6, 1);
    fixar(s, x, z, 0); cena.add(s);
    const fum = new THREE.Sprite(new THREE.SpriteMaterial({ map: texFumaca, transparent: true, opacity: 0.55, depthWrite: false })); fum.scale.set(5, 7, 1); fixar(fum, x, z, 8); cena.add(fum);
    return { x, z, s, fum, vida: 1 };
  });
  // placa da margem certa (aparece quando o desafio é cumprido)
  const placa = new THREE.Group();
  const poste = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.4, 6), new THREE.MeshLambertMaterial({ color: 0x6b4a2b })); poste.position.y = 1.2; placa.add(poste);
  const tabua = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.9), new THREE.MeshBasicMaterial({ map: texPlaca, side: THREE.DoubleSide })); tabua.position.y = 2.3; placa.add(tabua);
  placa.visible = false; cena.add(placa); F.placa = placa;
  // farol do alvo (coluna de luz)
  // (curta, com degradê que some para cima, e um anel no chão: não cruza mais a tela como uma faixa transparente)
  const gradF = canvasTex(4, 64, (c) => { const g = c.createLinearGradient(0, 0, 0, 64); g.addColorStop(0, "#000"); g.addColorStop(0.6, "#555"); g.addColorStop(1, "#fff"); c.fillStyle = g; c.fillRect(0, 0, 4, 64); });
  farol = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.7, 4.5, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0xe0782f, alphaMap: gradF, transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide }));
  farol.geometry.translate(0, 2.25, 0);
  const anel = new THREE.Mesh(new THREE.RingGeometry(0.85, 1.15, 40), new THREE.MeshBasicMaterial({ color: 0xe0782f, transparent: true, opacity: 0.75, depthWrite: false, side: THREE.DoubleSide }));
  anel.rotation.x = -Math.PI / 2; anel.position.y = 0.12; farol.add(anel); cena.add(farol);
  // seta-guia desenhada no chão, perto do personagem, apontando para o objetivo
  const forma = new THREE.Shape(); forma.moveTo(-0.45, -1.4); forma.lineTo(0.45, -1.4); forma.lineTo(0.45, 0.2); forma.lineTo(1.15, 0.2); forma.lineTo(0, 1.6); forma.lineTo(-1.15, 0.2); forma.lineTo(-0.45, 0.2); forma.closePath();
  const gS = new THREE.ShapeGeometry(forma); gS.rotateX(Math.PI / 2);   // deitada no chão, ponta para +z
  setaChao = new THREE.Group();
  const borda = new THREE.Mesh(gS, new THREE.MeshBasicMaterial({ color: 0x1d1d1b, transparent: true, opacity: 0.9, depthTest: false, side: THREE.DoubleSide })); borda.scale.setScalar(1.18); borda.renderOrder = 16;
  const miolo = new THREE.Mesh(gS, new THREE.MeshBasicMaterial({ color: 0xe0782f, transparent: true, opacity: 1, depthTest: false, side: THREE.DoubleSide })); miolo.renderOrder = 17; miolo.position.y = 0.01;
  setaChao.add(borda, miolo); setaChao.scale.setScalar(0.62); cena.add(setaChao);
  // jato da Hidrosfera (partículas)
  JATO.geo = new THREE.BufferGeometry(); JATO.pos = new Float32Array(JATO.N * 3); JATO.geo.setAttribute("position", new THREE.BufferAttribute(JATO.pos, 3));
  JATO.pts = new THREE.Points(JATO.geo, new THREE.PointsMaterial({ color: 0xbfe9ff, size: 0.55, transparent: true, opacity: 0.9, depthWrite: false }));
  JATO.pts.frustumCulled = false; JATO.pts.renderOrder = 21; cena.add(JATO.pts);
  for (let i = 0; i < JATO.N; i++) JATO.p.push({ v: 0, x: 0, y: -999, z: 0, vx: 0, vy: 0, vz: 0 });
}
const JATO = { N: 160, p: [], geo: null, pos: null, pts: null };
function povoarNascentes(px, pz) {
  if (!G) return; let n = 0; const ids = [];
  const c1 = new THREE.Color(0x3fb6ff), c2 = new THREE.Color(0xffffff);
  D.nascentes.forEach(([x, z], i) => {
    if (n >= 400) return; const d = (x - px) ** 2 + (z - pz) ** 2; if (d > 130 * 130 || !visto(x, z)) return;
    ps.set(x, chao(x, z) + 0.1, z); qt.identity(); sc.set(1, 1, 1);
    nascMesh.setMatrixAt(n, mtx.compose(ps, qt, sc)); nascMesh.setColorAt(n, G.nasc.has(i) ? c2 : c1); ids.push(i); n++;
  });
  nascMesh.count = n; nascMesh.userData.ids = ids; nascMesh.instanceMatrix.needsUpdate = true; if (nascMesh.instanceColor) nascMesh.instanceColor.needsUpdate = true;
}

/* =====================================================================
   CAPÍTULO 2 · OS HUMORES DA ATMOSFERA
   tempo que muda (sol, nuvens, chuva, tempestade), estações meteorológicas,
   calor extremo nas escolas, sirenes da Defesa Civil, mudas nas encostas e voo livre.
   Mapas de clima (p. 69) e de suscetibilidade (p. 83) do Atlas, redesenhados no mapa 3D.
   ===================================================================== */
const TEMPOS = [
  { e: "sol", d: 55, n: "Sol", ic: "☀" }, { e: "nuvens", d: 25, n: "Nublado", ic: "☁" }, { e: "chuva", d: 30, n: "Chuva", ic: "☂" },
  { e: "tempestade", d: 28, n: "Tempestade", ic: "⚡" }, { e: "chuva", d: 14, n: "Chuva", ic: "☂" }, { e: "nuvens", d: 18, n: "Nublado", ic: "☁" }
];
const CL = { chuva: null, cpos: null, cvel: null, N: 4500, nuvens: [], flash: null, cor: null, hemi: null, sol: null, tUlt: 0, int: 0, texT: null, texF: null };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const estadoTempo = () => TEMPOS[G.clima.i % TEMPOS.length];
function tempLocal(alt) { const e = estadoTempo().e; return 31 - alt * 0.006 + { sol: 2, nuvens: 0, chuva: -3, tempestade: -4 }[e] + (e === "sol" && alt < 250 ? 4 : 0); }
function umidLocal(alt) { return Math.min(100, Math.round({ sol: 55, nuvens: 72, chuva: 92, tempestade: 97 }[estadoTempo().e] + alt / 120)); }
function chuvaLocal(alt) { const f = clamp((alt - 80) / 900, 0, 1), e = estadoTempo().e; return e === "tempestade" ? 0.65 + 0.35 * f : e === "chuva" ? 0.3 + 0.5 * f : e === "nuvens" && f > 0.55 ? 0.15 + 0.3 * (f - 0.55) / 0.45 : 0; }
function riscoTxt(gx, gz) {
  const NIV = ["", "baixo", "médio", "alto"], i = INUND(gx, gz), m = MASSA(gx, gz), h = HACH(gx, gz), l = [];
  if (h & 2) l.push("corrida de massa"); if (h & 1) l.push("enxurrada");
  if (i) l.push(`inundação (${NIV[i]})`); else if (m) l.push(`deslizamento (${NIV[m]})`);
  return l.join(" · ") || "–";
}
function criarObjetosClima() {
  if (CEL) CL.N = 1800;
  const icone = (cor, desenho) => canvasTex(96, 128, (c) => { c.fillStyle = "#fff"; c.strokeStyle = "#1d1d1b"; c.lineWidth = 5; c.beginPath(); c.arc(48, 48, 40, 0, 7); c.fill(); c.stroke(); c.lineTo(48, 120); c.stroke(); desenho(c, cor); });
  CL.texT = icone("#d8433b", (c, cor) => { c.fillStyle = cor; c.strokeStyle = "#1d1d1b"; c.lineWidth = 4; c.beginPath(); c.roundRect(41, 16, 14, 40, 7); c.fill(); c.stroke(); c.beginPath(); c.arc(48, 62, 13, 0, 7); c.fill(); c.stroke(); });
  CL.texF = icone("#3f8fd6", (c, cor) => { c.strokeStyle = cor; c.lineWidth = 6; c.lineCap = "round"; for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; c.beginPath(); c.moveTo(48 - Math.cos(a) * 26, 48 - Math.sin(a) * 26); c.lineTo(48 + Math.cos(a) * 26, 48 + Math.sin(a) * 26); c.stroke(); } });
  const texEst = icone("#6da7d3", (c) => { c.fillStyle = "#1d1d1b"; c.font = "900 44px Montserrat, sans-serif"; c.textAlign = "center"; c.fillText("°C", 50, 64); });
  const branco = new THREE.MeshLambertMaterial({ color: 0xf6f6f2 }), cinza = new THREE.MeshLambertMaterial({ color: 0x8b8f93 });
  // estações meteorológicas
  for (const e of F.estacoes) {
    const g = new THREE.Group();
    const poste = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.6, 6), cinza); poste.position.y = 1.3; g.add(poste);
    const abrigo = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.8, 0.8), branco); abrigo.position.y = 1.8; g.add(abrigo);
    const pluv = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.14, 0.5, 10), branco); pluv.position.set(0.9, 0.9, 0); g.add(pluv);
    const ane = new THREE.Group(); ane.position.y = 2.75; g.add(ane);
    for (let k = 0; k < 3; k++) { const a = k * 2.094, braco = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.7, 4), cinza); braco.rotation.z = Math.PI / 2; braco.rotation.y = a; braco.position.set(Math.cos(a) * 0.35, 0, -Math.sin(a) * 0.35); ane.add(braco);
      const copo = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), new THREE.MeshLambertMaterial({ color: 0xe0782f })); copo.position.set(Math.cos(a) * 0.7, 0, -Math.sin(a) * 0.7); ane.add(copo); }
    g.scale.setScalar(1.3); fixar(g, e.x, e.y, 0); cena.add(g);
    const rot = placaTexto(`ESTAÇÃO ${e.n}`, "#6da7d3"); fixar(rot, e.x + 1.8, e.y, 2.2); cena.add(rot);
    const marca = sprite(texEst, 2.2); fixar(marca, e.x, e.y, 5); cena.add(marca);
    Object.assign(e, { g, ane, rot, marca });
  }
  // escolas: prédio mais realista (bloco térreo com varanda, barrado colorido e telhado de quatro águas; CIEP de três andares com caixa-d'água)
  for (const s of F.escolas) {
    const g = predioEscola(s);
    const ar = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.12, 0.08), branco); ar.position.set(0.55, s.ciep ? 0.72 : 0.36, 0.2); ar.visible = false; g.add(ar);
    g.rotation.y = s.rot || 0; g.scale.setScalar(0.62); fixar(g, s.x, s.y, 0); cena.add(g);
    const rot = placaTexto(s.nome.toUpperCase(), "#e0782f", 0.014); fixar(rot, s.x, s.y, s.ciep ? 1.5 : 1.2); cena.add(rot);
    const ic = sprite(CL.texT, 1.2); fixar(ic, s.x, s.y, 2.0); cena.add(ic);
    Object.assign(s, { g, ar, rot, ic });
  }
  // sirenes da Defesa Civil
  for (const s of F.sirenes) {
    const g = new THREE.Group();
    const poste = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 4.2, 6), cinza); poste.position.y = 2.1; g.add(poste);
    const corneta = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.9, 12, 1, true), new THREE.MeshLambertMaterial({ color: 0xd9d9d4, side: THREE.DoubleSide })); corneta.rotation.z = Math.PI / 2; corneta.position.set(0.45, 3.9, 0); g.add(corneta);
    const luz = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 8), new THREE.MeshLambertMaterial({ color: 0xc8413b, emissive: 0xc8413b, emissiveIntensity: 0.3 })); luz.position.y = 4.45; g.add(luz);
    fixar(g, s.x, s.y, 0); cena.add(g);
    const rot = placaTexto(`SIRENE · ${s.local.toUpperCase()}`, "#c8413b", 0.02); fixar(rot, s.x, s.y, 4.9); cena.add(rot);
    Object.assign(s, { g, luz, rot });
  }
  // chuva (riscos que caem em volta do personagem)
  const gq = new THREE.BufferGeometry(); CL.cpos = new Float32Array(CL.N * 6); CL.cvel = new Float32Array(CL.N);
  for (let i = 0; i < CL.N; i++) { CL.cvel[i] = 30 + Math.random() * 18; CL.cpos[i * 6 + 1] = -999; CL.cpos[i * 6 + 4] = -999; }
  gq.setAttribute("position", new THREE.BufferAttribute(CL.cpos, 3));
  CL.chuva = new THREE.LineSegments(gq, new THREE.LineBasicMaterial({ color: 0xcfdbe6, transparent: true, opacity: 0.6, depthWrite: false })); CL.chuva.frustumCulled = false; CL.chuva.renderOrder = 22; cena.add(CL.chuva);
  // nuvens no céu
  const texNv = canvasTex(256, 128, (c) => { for (let i = 0; i < 26; i++) { const x = 40 + Math.random() * 176, y = 50 + Math.random() * 44, r = 20 + Math.random() * 26, g = c.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, "rgba(255,255,255,.9)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } });
  for (let i = 0; i < (CEL ? 10 : 22); i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texNv, transparent: true, depthWrite: false, opacity: 0.5, fog: false })); s.scale.set(46, 22, 1); s.renderOrder = 3; cena.add(s); CL.nuvens.push({ s, a: Math.random() * 6.28, r: 40 + Math.random() * 150, h: 26 + Math.random() * 18, v: 0.02 + Math.random() * 0.03 }); }
  CL.hemi = cena.children.find(o => o.isHemisphereLight); CL.sol = cena.children.find(o => o.isDirectionalLight); CL.cor = new THREE.Color(0xcfe6f2);
  CL.flash = document.createElement("div"); CL.flash.style.cssText = "position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:2"; $("tela-jogo").appendChild(CL.flash);
}
function iniciarFase2() {
  document.body.classList.add("cap2");
  G.clima = { i: 0, t: 0, ev: null, evT: 8, raioT: 6, alerta: false };
  const h = { id: "hidrosfera", x: F.inicio[0] + 2, z: F.inicio[1] + 1.5, face: "frente", flip: false, anda: false, t: 0, pulo: 0, dano: 0, inv: 0, jato: false, tj: 0 };
  PERS.hidrosfera.spr.visible = false; $("t-trocar").classList.add("oculto");
  for (const e of F.estacoes) { e.ok = false; e.prog = 0; e.medindo = false; e.marca.visible = true; }
  for (const s of F.escolas) { s.ok = false; s.ar.visible = false; s.ic.material.map = CL.texT; }
  for (const s of F.sirenes) { s.ok = false; }
  CL.int = 0; CL.cor.set(0xcfe6f2);
}
// mapa descoberto no capítulo 1 continua no capítulo 2
function salvarNevoa() { if (!NV.a) return; try { let s = ""; for (let i = 0; i < NV.a.length; i += 8192) s += String.fromCharCode.apply(null, NV.a.subarray(i, i + 8192)); localStorage.setItem("expedicao_mapa1", btoa(s)); } catch {} }
function lerNevoa() { try { const s = atob(localStorage.getItem("expedicao_mapa1") || ""); if (s.length !== NV.a.length) return false; for (let i = 0; i < s.length; i++) NV.a[i] = s.charCodeAt(i); return true; } catch { return false; } }

function podePlanar(p) {
  const a = altEm(p.x, p.z); if (a < 180) return false;
  let mn = a; for (const r of [14, 26]) for (let k = 0; k < 12; k++) mn = Math.min(mn, altEm(p.x + Math.cos(k * 0.5236) * r, p.z + Math.sin(k * 0.5236) * r));
  return a - mn > 70;
}
function predioEscola(s) {
  const g = new THREE.Group(), L = (c) => new THREE.MeshLambertMaterial({ color: c }), cx = (w, h, d, m, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); g.add(o); return o; };
  const est = /^C\.E\.|^CIEP|Estadual|E\.E\.M\./.test(s.nome); s.ciep = /^CIEP/.test(s.nome);
  const parede = L(s.ciep ? 0xeeece6 : 0xf4ecd6), barra = L(est ? 0x4f8f5a : 0x4f7fb5), vidro = L(0x2e4a6b), conc = L(0xb9b4a8), muro = L(0xe2dccb);
  cx(2.5, 0.5, 1.8, conc, 0, -0.2, 0);                                  // base que acompanha o terreno
  cx(2.5, 0.06, 1.8, L(0xcfc6ad), 0, 0.06, 0);                          // pátio
  for (const [w, d, x, z] of [[2.5, 0.05, 0, -0.88], [0.05, 1.8, -1.23, 0], [0.05, 1.8, 1.23, 0], [0.95, 0.05, -0.78, 0.88], [0.95, 0.05, 0.78, 0.88]]) cx(w, 0.2, d, muro, x, 0.16, z);   // muro com portão
  if (s.ciep) {
    cx(2.0, 1.0, 0.62, parede, 0, 0.56, -0.25);                         // bloco de três andares
    cx(2.04, 0.05, 0.66, conc, 0, 1.08, -0.25);                         // laje
    for (let k = 0; k < 8; k++) { const x = -0.84 + k * 0.24; cx(0.14, 0.2, 0.02, vidro, x, 0.2, 0.07); cx(0.18, 0.12, 0.02, vidro, x, 0.55, 0.07); cx(0.18, 0.12, 0.02, vidro, x, 0.85, 0.07); }
    for (let k = 0; k < 8; k++) { const a = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.02, 10, 1, false, 0, Math.PI), vidro); a.rotation.x = Math.PI / 2; a.rotation.z = Math.PI / 2; a.position.set(-0.84 + k * 0.24, 0.3, 0.075); g.add(a); }
    const cx2 = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.5, 14), parede); cx2.position.set(1.0, 1.05, 0.45); g.add(cx2);   // caixa-d'água redonda
    const pe = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.8, 6), conc); pe.position.set(1.0, 0.45, 0.45); g.add(pe);
    cx(0.9, 0.02, 0.5, L(0x5f9a58), -0.65, 0.1, 0.45);                  // quadra
  } else {
    cx(1.9, 0.46, 0.66, parede, 0, 0.32, -0.25);                         // bloco térreo
    cx(1.92, 0.14, 0.68, barra, 0, 0.16, -0.25);                         // barrado pintado
    const tel = new THREE.Mesh(new THREE.ConeGeometry(1, 0.32, 4), L(0xb4553a)); tel.material.flatShading = true; tel.rotation.y = Math.PI / 4; tel.scale.set(2.12 / Math.SQRT2, 1, 0.98 / Math.SQRT2); tel.position.set(0, 0.71, -0.2); g.add(tel);
    cx(1.9, 0.03, 0.3, L(0xb4553a), 0, 0.52, 0.22);                      // varanda coberta
    for (const x of [-0.9, -0.3, 0.3, 0.9]) cx(0.04, 0.42, 0.04, parede, x, 0.31, 0.35);
    for (let k = 0; k < 6; k++) cx(0.16, 0.12, 0.02, vidro, -0.7 + k * 0.28, 0.36, 0.085);
    cx(0.2, 0.3, 0.02, L(0x6b4a2b), 0, 0.24, 0.085);                     // porta
    if (/^C\.E\.|Colégio/.test(s.nome)) cx(0.8, 0.02, 0.45, L(0x5f9a58), 0.7, 0.1, 0.5);   // quadra
  }
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.9, 5), conc); mast.position.set(-1.05, 0.5, 0.72); g.add(mast);
  cx(0.22, 0.14, 0.01, L(0x2f8f3a), -0.93, 0.86, 0.72);                  // bandeira
  return g;
}
function contexto2(p) {
  if (G.voo) return { tipo: "voo", txt: "Parar de planar", rotulo: "Pousar" };
  const perto = (l) => l.filter(s => !s.ok && Math.hypot(s.x - p.x, s.y - p.z) < 6).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.z) - Math.hypot(b.x - p.x, b.y - p.z))[0];
  const estP = F.estacoes.find(e => !e.ok && !e.medindo && Math.hypot(e.x - p.x, e.y - p.z) < 5.5);
  if (estP) return { tipo: "estacao", alvo: estP, txt: `Instalar a estação meteorológica ${estP.n}`, rotulo: "Instalar", dica: true };
  const esc = perto(F.escolas);
  if (esc) return exigeHeroi({ tipo: "escola", alvo: esc, txt: `Instalar ar-condicionado: ${esc.nome}`, rotulo: "Instalar", dica: true }, "Instalar o ar-condicionado");
  const sir = perto(F.sirenes);
  if (sir) return exigeHeroi({ tipo: "sirene", alvo: sir, txt: `Acionar a sirene: ${sir.local}`, rotulo: "Sirene", dica: true }, "Acionar a sirene");
  if (p.id === "atmosfera") return podePlanar(p) ? { tipo: "planar", txt: "Planar do alto do relevo", rotulo: "Planar", dica: true } : { tipo: "sopro", txt: "Sopro: abre a névoa à frente", rotulo: "Sopro" };
  return null;
}
function acao2(c) {
  const p = G.p;
  if (c.tipo === "voo") { if (G.voo && !G.voo.descendo) { G.voo.descendo = true; aviso("Fim do voo: a Atmosfera desce para pousar.", 2); } return true; }
  if (c.tipo === "estacao") { c.alvo.medindo = true; som("item"); aviso(`Estação ${c.alvo.n} instalada! Fique perto dela enquanto ela mede o tempo.`, 3); return true; }
  if (c.tipo === "escola") {
    const s = c.alvo; s.ok = true; s.ar.visible = true; s.ic.material.map = CL.texF; G.pontos += 80; som("item");
    const n = F.escolas.filter(e => e.ok).length; G.desafios.escolas.n = n;
    if (n < F.escolas.length) aviso(`Ar-condicionado instalado: ${s.nome} (${n}/${F.escolas.length}). Perto de uma escola refrescada, o calor diminui.`, 4);
    else concluirDesafio("escolas", "As 11 escolas estão mais frescas! Em ondas de calor extremo, alunos chegaram a ser liberados mais cedo no município. O ar-condicionado ajuda, mas gasta energia: árvores no pátio, telhados claros e boa ventilação também refrescam a escola.");
    return true;
  }
  if (c.tipo === "sirene") {
    const s = c.alvo; s.ok = true; G.pontos += 100; sirene();
    const n = F.sirenes.filter(e => e.ok).length; G.desafios.sirenes.n = n;
    const k = F.cartas.find(x => x.titulo === s.carta) || {};
    mostrarCarta({ tipo: "atlas", tag: "Defesa Civil", titulo: `Sirene acionada: ${s.local}`, texto: `Área com risco de ${s.risco}. ${k.texto || ""} Ao ouvir a sirene, a população sai das áreas de risco e vai para os pontos de apoio.`, pagina: k.pagina, foto: k.foto, legenda: k.legenda });
    if (n === F.sirenes.length) concluirDesafio("sirenes", "As 4 sirenes estão prontas! Conhecer as áreas de risco do Atlas (p. 82 e 83) e lembrar os desastres que já aconteceram ajuda a população a se proteger: inundações na baixada, deslizamentos e corridas de detritos nas encostas.");
    return true;
  }
  if (c.tipo === "planar") {
    G.voo = { y: chao(p.x, p.z) + 3, dist: 0, dx: 0, dz: 0 };
    const c0 = Math.cos(G.yaw), s0 = Math.sin(G.yaw); G.voo.dx = -s0; G.voo.dz = -c0;   // para a frente da câmera
    estalo(700, 1.2, 0.08, "bandpass", 0.6, 2.5); aviso("Planando! Use as direções para guiar o voo. A Atmosfera desce devagar até pousar.", 3); return true;
  }
  if (c.tipo === "sopro") {
    if (G.t - (G.soproT || -9) < 1.2) return true; G.soproT = G.t; som("jato"); p.jato = false;
    let [wx, wz] = dirMundo(p); if (!wx && !wz) { wx = -Math.sin(G.yaw); wz = -Math.cos(G.yaw); }
    for (let k = 1; k <= 4; k++) revelar(p.x + wx * k * 16, p.z + wz * k * 16, 26);
    if (!G.soproAviso) { G.soproAviso = true; aviso("Sopro da Atmosfera: o vento leva a névoa embora e revela o mapa à frente.", 3); }
    return true;
  }
  return false;
}
function atualizarVoo(dt, ix, iz, m) {
  const v = G.voo, p = G.p;
  if (m > 0.15) { const c = Math.cos(G.yaw), s = Math.sin(G.yaw), wx = ix * c + iz * s, wz = -ix * s + iz * c, k = Math.hypot(wx, wz) || 1; v.dx += (wx / k - v.dx) * Math.min(1, dt * 3); v.dz += (wz / k - v.dz) * Math.min(1, dt * 3); }
  const n = Math.hypot(v.dx, v.dz) || 1, vel = 22, nx = p.x + v.dx / n * vel * dt, nz = p.z + v.dz / n * vel * dt, [gx, gz] = celula(nx, nz);
  if (!BAC(gx, gz)) { aviso(`Limite de Cachoeiras de Macacu com ${vizinho(gx, gz) || "outro município"}. A Atmosfera faz a curva!`, 1.5); v.dx = -v.dx; v.dz = -v.dz; }
  else { v.dist += Math.hypot(nx - p.x, nz - p.z); p.x = nx; p.z = nz; }
  p.face = "lado"; p.flip = (v.dx * Math.cos(G.yaw) - v.dz * Math.sin(G.yaw)) < 0; p.t += dt; p.anda = true;
  v.y -= dt * (v.descendo ? 9 : 1.5); const gy = chao(p.x, p.z);
  if (v.y < gy + 0.4) {
    const km = v.dist * M_POR_UN / 1000; G.voo = null; som("item");
    aviso(`Pouso! Você planou ${km.toFixed(1).replace(".", ",")} km.`, 3);
    if (km >= 2) concluirDesafio("voo", `Voo livre de ${km.toFixed(1).replace(".", ",")} km! O ar que sobe as encostas aquecidas pelo Sol (as térmicas) e o vento que bate na serra sustentam asas-deltas e parapentes. Na Serra do Soarinho, perto de Papucaia, e na Cavada há rampas de voo livre (Atlas, p. 85).`);
  }
}
function atualizarFase2(dt, p, gx, gz) {
  const C = G.clima, a = G.voo ? altEm(p.x, p.z) : altEm(p.x, p.z), est = estadoTempo();
  // o tempo muda: sol, nuvens, chuva e tempestade (mais fortes perto das serras)
  C.t += dt; if (C.t > est.d) { C.t = 0; C.i = (C.i + 1) % TEMPOS.length; const e2 = estadoTempo().e;
    if (e2 === "tempestade") { aviso("Alerta de tempestade! Nas serras, a chuva é mais forte. Saia das encostas de risco alto e das várzeas que alagam.", 5); for (const s of F.sirenes) s.piscaT = 30; }
    else if (e2 === "sol") aviso("O sol voltou e a temperatura sobe na baixada. Atenção à onda de calor!", 4);
    else if (e2 === "nuvens") aviso("O céu fechou. Nas serras pode chuviscar: é o ar úmido subindo o relevo.", 4); }
  // estações meteorológicas: medir o tempo
  for (const e of F.estacoes) {
    e.ane.rotation.y += dt * (2 + chuvaLocal(e.alt) * 6); e.marca.position.y = chao(e.x, e.y) + 5 + Math.sin(G.t * 3 + e.x) * 0.3; e.marca.visible = !e.ok && visto(e.x, e.y);
    if (e.ok || Math.hypot(e.x - p.x, e.y - p.z) > 5.5) { e.medindo = false; continue; }
    if (!e.medindo) continue;
    e.prog += dt / 5;
    if (e.prog >= 1) {
      e.ok = true; som("certo"); G.pontos += 150; const n = F.estacoes.filter(x => x.ok).length; G.desafios.estacoes.n = n;
      const T = Math.round(tempLocal(e.alt)), U = umidLocal(e.alt), cl = F.climas[e.clima];
      const fala = [["hidrosfera", `Estação ${e.n} (${e.alt.toLocaleString("pt-BR")} m): ${T} °C, umidade ${U}%, ${est.n.toLowerCase()}. Pelo mapa do Atlas (p. 69), aqui o clima é ${cl}.`],
        ["lontrilha", n === 1 ? "Mas essa é só a medição de hoje: é o TEMPO atmosférico. Para saber o CLIMA, são precisos pelo menos 30 anos de medições. O Atlas usa os dados de 1979 a 2013." : n === 2 ? `Subimos e a temperatura caiu! Quanto mais alto, mais frio: cerca de 6 °C a menos a cada 1.000 m.` : "Três climas num só município: do Tropical na baixada ao Subtropical no alto da serra. Quem manda é o relevo!"]];
      if (n < F.estacoes.length) falar(fala);
      else falar(fala, () => { concluirDesafio("estacoes", "Você mediu o tempo em três climas! Uma medição mostra o TEMPO de hoje; o CLIMA é a média de pelo menos 30 anos. Do Tropical semisseco da baixada ao Subtropical do alto: o relevo da Serra dos Órgãos muda o clima do município (Atlas, p. 68 e 69)."); aoFim = verificarHeroi; });
      return;
    }
  }
  // escolas: ícone de calor ou de frio
  for (const s of F.escolas) { const v = visto(s.x, s.y); s.g.visible = s.rot.visible = s.ic.visible = v; s.ic.position.y = chao(s.x, s.y) + (s.ciep ? 2.4 : 2.0) + Math.sin(G.t * 3 + s.x) * 0.2; }
  // sirenes piscam no alerta de tempestade
  for (const s of F.sirenes) { s.g.visible = s.rot.visible = visto(s.x, s.y); const pisca = (est.e === "tempestade" || s.ok) ? (Math.sin(G.t * 10) > 0 ? 1.4 : 0.1) : 0.3; s.luz.material.emissiveIntensity = pisca; }
  // calor extremo na baixada
  const T = tempLocal(a), u = USO(gx, gz), sombra = u === 1 || aguaEm(p.x, p.z) > 0 || voando(), escFria = F.escolas.some(s => s.ok && Math.hypot(s.x - p.x, s.y - p.z) < 14);
  if (est.e === "sol" && T >= 34 && !sombra && !escFria) {
    G.calor += dt / 24 * (p.id === "lontrilha" ? 1 : 0.5);
    if (G.calor > 0.5 && !G.avisoCalor) { G.avisoCalor = true; aviso(`Calor extremo: ${Math.round(T)} °C! Procure a sombra da floresta, a água dos rios, uma escola com ar-condicionado ou água fresca.`, 5); }
    if (G.calor >= 1) { G.calor = 0.45; machucar("Calor extremo faz mal à saúde (−1 vida). Beba água e procure sombra."); }
  } else { G.calor = Math.max(0, G.calor - dt / (escFria ? 2 : 6)); if (G.calor === 0) G.avisoCalor = false; }
  // chuva na serra (desafio)
  const ch = chuvaLocal(a);
  if (!DES("orografica").feito && a > 700 && ch > 0.3) concluirDesafio("orografica", `Chuva na serra a ${Math.round(a).toLocaleString("pt-BR")} m! O ar úmido que vem do mar sobe a Serra dos Órgãos, esfria e o vapor vira nuvem e chuva: é a chuva orográfica. Por isso os acumulados de chuva passam de 1.750 mm em algumas áreas do município (Atlas, p. 68).`);
  // riscos nas tempestades (Atlas, p. 82 e 83): primeiro o aviso, depois o perigo
  if (est.e === "tempestade" || (est.e === "chuva" && ch > 0.55)) {
    C.evT -= dt;
    if (!C.ev && C.evT <= 0 && !voando()) {
      C.evT = 7;
      const i = INUND(gx, gz), m = MASSA(gx, gz), h = HACH(gx, gz);
      if (h & 1 && p.id !== "hidrosfera") C.ev = { t: 2.6, tipo: "enxurrada", txt: "Enxurrada! A água desce forte pela encosta. Vá para um lugar mais alto.", dano: "Enxurrada (−1 vida). A água das chuvas fortes desce com muita força." };
      else if (est.e === "tempestade" && m >= 3 && a > 150) C.ev = { t: 3, tipo: "deslizamento", txt: "A encosta está encharcada: risco alto de deslizamento! Saia desta encosta.", dano: "Deslizamento (−1 vida). Em temporais, as encostas com risco alto podem deslizar (Atlas, p. 82)." };
      else if (i >= 3 && p.id !== "hidrosfera" && G.cheia > 0.45) C.ev = { t: 3.2, tipo: "inundação", txt: "O rio está transbordando na várzea! Saia da planície baixa.", dano: "Inundação (−1 vida). A água dos rios invade as planícies nas chuvas fortes." };
      else if (est.e === "tempestade" && a > 1300) C.ev = { t: 2.4, tipo: "raio", txt: "Raios no topo da serra! Desça para um lugar mais baixo.", dano: "Um raio caiu perto (−1 vida). Em tempestades, os topos são perigosos." };
      if (C.ev) { aviso(C.ev.txt, C.ev.t + 0.5); som("errado"); C.ev.x = p.x; C.ev.z = p.z; C.ev.cel = [gx, gz]; }
    }
  } else C.ev = null;
  if (C.ev) {
    C.ev.t -= dt;
    if (C.ev.t <= 0) {
      const ev = C.ev; C.ev = null; const i = INUND(gx, gz), m = MASSA(gx, gz), h = HACH(gx, gz);
      const ainda = ev.tipo === "corrida" ? (h & 2) : ev.tipo === "enxurrada" ? (h & 1) : ev.tipo === "deslizamento" ? m >= 3 && Math.hypot(p.x - ev.x, p.z - ev.z) < 10 : ev.tipo === "inundação" ? i >= 3 && G.cheia > 0.45 : altEm(p.x, p.z) > 1300;
      if (ainda && !voando() && p.id !== (ev.tipo === "inundação" || ev.tipo === "enxurrada" ? "hidrosfera" : "")) machucar(ev.dano);
      else aviso("Ufa! Você saiu a tempo da área de risco.", 2.5);
    }
  }
  // raios e trovões
  if (est.e === "tempestade") { C.raioT -= dt; if (C.raioT <= 0) { C.raioT = 3 + Math.random() * 5; CL.flash.style.transition = "none"; CL.flash.style.opacity = 0.55; som("trovao"); setTimeout(() => { CL.flash.style.transition = "opacity .5s"; CL.flash.style.opacity = 0; }, 70); } }
}
function desenharClima() {
  if (!G.clima) return;
  const p = G.p, a = altEm(p.x, p.z), dt = Math.min(0.1, Math.max(0, G.t - CL.tUlt)); CL.tUlt = G.t;
  CL.int += (chuvaLocal(a) - CL.int) * Math.min(1, dt * 0.8);
  const e = estadoTempo().e, escuro = { sol: 0, nuvens: 0.35, chuva: 0.6, tempestade: 0.95 }[e] * (0.6 + 0.4 * clamp(a / 900, 0, 1));
  const alvo = new THREE.Color(0xcfe6f2).lerp(new THREE.Color(0x5f6a73), escuro);
  CL.cor.lerp(alvo, Math.min(1, dt * 0.6)); cena.background.copy(CL.cor); cena.fog.color.copy(CL.cor);
  if (CL.hemi) CL.hemi.intensity = LUZ.hemi * (1 - 0.35 * escuro); if (CL.sol) CL.sol.intensity = LUZ.sol * (1 - 0.65 * escuro);
  cena.fog.far = cena.fog.near + 320 * (1 - 0.55 * CL.int);
  // chuva
  // a área da chuva acompanha o zoom: de longe, chove em toda a tela (gotas mais compridas e mais numerosas)
  const kz = clamp((G.dist || 30) / 30, 1, 7.5), R = 38 * kz, Hc = 34 * kz;
  const n = Math.floor(CL.N * clamp(CL.int, 0, 1) * Math.min(1, 0.42 + 0.14 * kz * kz)), y0 = (G.voo ? G.voo.y : chao(p.x, p.z));
  for (let i = 0; i < CL.N; i++) {
    const k = i * 6;
    if (i >= n) { CL.cpos[k + 1] = CL.cpos[k + 4] = -999; continue; }
    if (CL.cpos[k + 1] < y0 - 6 * kz || CL.cpos[k + 1] < -900 || Math.abs(CL.cpos[k] - p.x) > R || Math.abs(CL.cpos[k + 2] - p.z) > R) { CL.cpos[k] = p.x + rnd(-R, R); CL.cpos[k + 2] = p.z + rnd(-R, R); CL.cpos[k + 1] = y0 + rnd(0, Hc); }
    CL.cpos[k + 1] -= CL.cvel[i] * dt * (0.6 + 0.4 * kz); CL.cpos[k + 3] = CL.cpos[k] + 0.25 * kz; CL.cpos[k + 5] = CL.cpos[k + 2] + 0.1 * kz; CL.cpos[k + 4] = CL.cpos[k + 1] + 1.3 * kz;
  }
  CL.chuva.geometry.attributes.position.needsUpdate = true; CL.chuva.material.opacity = 0.5 + 0.4 * CL.int;
  // nuvens
  const op = { sol: 0.35, nuvens: 0.75, chuva: 0.85, tempestade: 0.95 }[e], cn = new THREE.Color(0xffffff).lerp(new THREE.Color(0x4d555c), escuro);
  for (const c of CL.nuvens) {
    c.a += c.v * dt * (e === "tempestade" ? 3 : 1); const x = p.x + Math.cos(c.a) * c.r, z = p.z + Math.sin(c.a) * c.r;
    c.s.position.set(x, y0 + c.h + (a > 600 ? -6 : 0), z); c.s.material.opacity += (op - c.s.material.opacity) * Math.min(1, dt); c.s.material.color.copy(cn);
  }
}
function hud2(gx, gz, h) {
  const est = estadoTempo(), T = tempLocal(h), ch = chuvaLocal(h);
  const desc = est.e === "sol" && T >= 34 ? "Onda de calor" : est.e === "nuvens" && ch > 0 ? "Chuvisco na serra" : est.n;
  $("t-icone").textContent = est.ic; $("t-desc").textContent = desc; $("t-temp").textContent = `${Math.round(T)} °C`;
  $("t-calor").style.width = `${Math.round(G.calor * 100)}%`; $("tempo-hud").classList.toggle("quente", G.calor > 0.05);
  $("h-clima").textContent = F.climas[CLIMA(gx, gz)] || "–"; $("h-risco").textContent = riscoTxt(gx, gz);
  const e = F.estacoes.find(e => !e.ok && e.medindo && Math.hypot(e.x - G.p.x, e.y - G.p.z) < 5.5), dica = $("dica");
  if (e) { dica.style.display = "block"; dica.textContent = `Medindo o tempo na estação ${e.n}… ${Math.round(e.prog * 100)}%`; }
}
function alvoDesafio2(d, p) {
  const maisPerto = (l) => l.sort((a, b) => Math.hypot(a.x - p.x, a.y - p.z) - Math.hypot(b.x - p.x, b.y - p.z))[0];
  if (d.id === "estacoes") { const e = maisPerto(F.estacoes.filter(e => !e.ok)); return e ? [e.x, e.y] : null; }
  if (d.id === "escolas") { const e = maisPerto(F.escolas.filter(e => !e.ok)); return e ? [e.x, e.y] : null; }
  if (d.id === "sirenes") { const e = maisPerto(F.sirenes.filter(e => !e.ok)); return e ? [e.x, e.y] : null; }
  if (d.id === "encostas") { const m = F.mudaObj.filter(m => !m.plantada).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0]; return m ? [m.x, m.z] : null; }
  if (d.id === "voo") return F.heroiPos;
  if (d.id === "orografica") return [F.estacoes[1].x, F.estacoes[1].y];
  return undefined;
}
function progresso2(d) {
  if (d.id === "estacoes") return ` (${F.estacoes.filter(e => e.ok).length}/${F.estacoes.length})`;
  if (d.id === "escolas") return ` (${F.escolas.filter(e => e.ok).length}/${F.escolas.length})`;
  if (d.id === "sirenes") return ` (${F.sirenes.filter(e => e.ok).length}/${F.sirenes.length})`;
  if (d.id === "encostas") return ` (${F.mudaObj.filter(m => m.plantada).length}/${F.mudaObj.length} mudas)`;
  return "";
}
/* =====================================================================
   CAPÍTULO 3 · A PELE DA TERRA (Litosfera)
   Amostras de rocha (mapa geológico, p. 54), linha do tempo, degraus do relevo (p. 64–66),
   trincheiras de solo (p. 70–73), geopatrimônio (p. 84–85) e a escarpa que recua (p. 60–63).
   ===================================================================== */
const L3 = { lito: null, uni: { modo: { value: 0 }, eraA: { value: new THREE.Vector4(-1, -1, -1, -1) }, eraB: { value: new THREE.Vector4(-1, -1, -1, -1) }, eraRel: { value: 0 }, eraT: { value: 0 } }, modo: 0, marcas: [], tex: {} };
const PALETA3 = [
  [[251, 251, 215], [173, 227, 231], [106, 196, 50], [226, 78, 29], [213, 54, 71], [103, 184, 61], [178, 44, 155], [120, 38, 147], [238, 181, 217], [118, 92, 92], [242, 240, 50], [164, 197, 80], [205, 200, 228], [128, 208, 167]],
  [[115, 205, 176], [144, 101, 184], [164, 161, 203], [90, 170, 114], [158, 86, 84], [241, 93, 173], [192, 225, 90], [143, 211, 89], [230, 161, 101], [219, 227, 186], [159, 156, 158]],
  [[64, 64, 65], [176, 124, 52], [120, 203, 207], [248, 179, 81], [248, 167, 180], [141, 143, 142], [252, 220, 179], [194, 228, 124]]];
const CAMADAS3 = ["", "Mapa geológico (Atlas, p. 54)", "Padrões de relevo (Atlas, p. 64)", "Solos (Atlas, p. 71)"], CURTO3 = ["", "Geologia", "Relevo", "Solos"];
function texturasLito(px) {
  const d = new Uint8Array(GW * GH * 4);
  for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) { const s = (j * GW + i) * 4, t = ((GH - 1 - j) * GW + i) * 4; d[t] = px[s]; d[t + 1] = px[s + 1]; d[t + 2] = px[s + 2]; d[t + 3] = 255; }
  L3.lito = { px, tex: new THREE.DataTexture(d, GW, GH, THREE.RGBAFormat) }; L3.lito.tex.magFilter = L3.lito.tex.minFilter = THREE.NearestFilter; L3.lito.tex.needsUpdate = true;
  const pal = new Uint8Array(16 * 3 * 4);
  PALETA3.forEach((cores, k) => cores.forEach((c, i) => { const o = (k * 16 + i + 1) * 4; pal[o] = c[0]; pal[o + 1] = c[1]; pal[o + 2] = c[2]; pal[o + 3] = 255; }));
  L3.pal = new THREE.DataTexture(pal, 16, 3, THREE.RGBAFormat); L3.pal.magFilter = L3.pal.minFilter = THREE.NearestFilter; L3.pal.needsUpdate = true;
}
// o terreno ganha a "tatuagem" da Litosfera (mapa geológico, de relevo ou de solos) por cima da textura
function shaderLito(sh) {
  if (!L3.lito) return "";
  sh.uniforms.lito = { value: L3.lito.tex }; sh.uniforms.paleta = { value: L3.pal }; sh.uniforms.litoModo = L3.uni.modo; sh.uniforms.eraA = L3.uni.eraA; sh.uniforms.eraB = L3.uni.eraB; sh.uniforms.eraRel = L3.uni.eraRel; sh.uniforms.eraT = L3.uni.eraT;
  return `\n if (litoModo > 0.5) { vec4 lc = texture2D(lito, vMapUv); float cod = (litoModo < 1.5 ? lc.r : litoModo < 2.5 ? lc.g : lc.b) * 255.0;
   if (cod > 0.5) { vec3 pc = texture2D(paleta, vec2((cod + 0.5) / 16.0, (litoModo - 0.5) / 3.0)).rgb; diffuseColor.rgb = mix(diffuseColor.rgb, pc * (0.8 + 0.25 * d2), 0.66); } }
 if (eraT > 0.01) { vec4 le = texture2D(lito, vMapUv); float ce = floor((eraRel > 0.5 ? le.g : le.r) * 255.0 + 0.5);
   if (any(equal(vec4(ce), eraA)) || any(equal(vec4(ce), eraB))) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, 0.42, 0.08), 0.6 * eraT); }`;
}
const LITO = (gx, gy, k) => L3.lito ? L3.lito.px[(gy * GW + gx) * 4 + k] : 0;
function nomeLito(gx, gz, k) { const c = LITO(gx, gz, k); const nomes = F.litoNomes ? F.litoNomes[["geo", "rel", "solo"][k]] : null; return c && nomes ? nomes[c - 1] : "–"; }
function trocarTatuagem() {
  L3.modo = (L3.modo + 1) % 4; L3.uni.modo.value = L3.modo; som("item");
  aviso(L3.modo ? `Camada: ${CAMADAS3[L3.modo]}. Toque em “Onde estou?” para ver a legenda.` : "Camadas desligadas: o mapa volta ao normal.", 3);
  $("btn-mapa3").classList.toggle("ativo", L3.modo > 0); legenda3();
}
function iconeMarca(cor, sinal) {
  return canvasTex(128, 150, (c) => {
    c.fillStyle = "rgba(0,0,0,.2)"; c.beginPath(); c.ellipse(64, 142, 30, 6, 0, 0, 7); c.fill();
    c.fillStyle = "#1d1d1b"; c.fillRect(60, 96, 8, 46);
    c.fillStyle = cor; c.strokeStyle = "#1d1d1b"; c.lineWidth = 6; c.beginPath(); c.arc(64, 54, 44, 0, 7); c.fill(); c.stroke();
    c.fillStyle = "#fff"; c.font = "900 48px Montserrat, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(sinal, 64, 57);
  });
}
function iconePedra(cor, sinal) {
  return canvasTex(160, 128, (c) => {
    c.fillStyle = "rgba(0,0,0,.18)"; c.beginPath(); c.ellipse(82, 114, 52, 9, 0, 0, 7); c.fill();
    c.fillStyle = cor; c.strokeStyle = "#1d1d1b"; c.lineWidth = 6; c.beginPath();
    c.moveTo(30, 96); c.lineTo(22, 62); c.lineTo(48, 28); c.lineTo(96, 18); c.lineTo(132, 44); c.lineTo(140, 86); c.lineTo(112, 108); c.lineTo(54, 110); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.moveTo(52, 36); c.lineTo(92, 26); c.lineTo(76, 46); c.closePath(); c.fill();
    if (sinal === "cadeado") { c.fillStyle = "#fff"; c.fillRect(66, 60, 30, 24); c.lineWidth = 6; c.strokeStyle = "#fff"; c.beginPath(); c.arc(81, 60, 10, Math.PI, 0); c.stroke(); c.fillStyle = "#1d1d1b"; c.fillRect(79, 67, 5, 10); return; }
    c.fillStyle = "#1d1d1b"; c.font = "900 46px Montserrat, sans-serif"; c.textAlign = "center"; c.fillText(sinal, 82, 88);
  });
}
function criarObjetos3() {
  L3.tex = { amostra: iconeMarca("#8a6d4f", "⚒"), solo: iconeMarca("#b07a3a", "▼"), geo: iconeMarca("#e0782f", "★"), deg: iconeMarca("#5b8f4a", "▲"), esc: iconeMarca("#7a7f86", "!") , ok: iconeMarca("#3f8f5a", "✓") };
  const geoRocha = new THREE.DodecahedronGeometry(0.9, 0);
  const marca = (lista, tipo, cor) => lista.forEach(o => {
    o.spr = fixar(sprite(L3.tex[tipo], 3.0), o.x, o.y, 0.2); o.spr.renderOrder = 4; cena.add(o.spr);
    if (tipo === "amostra") { o.rocha = new THREE.Mesh(geoRocha, new THREE.MeshLambertMaterial({ color: cor || 0x8d8a84, flatShading: true })); o.rocha.scale.set(1.3, 0.8, 1.1); fixar(o.rocha, o.x + 1.2, o.y + 0.6, 0.3); cena.add(o.rocha); }
    L3.marcas.push(o);
  });
  const corUn = u => { const i = F.litoNomes.geo.indexOf(u); const c = PALETA3[0][i] || [140, 140, 140]; return new THREE.Color(`rgb(${c[0]},${c[1]},${c[2]})`); };
  F.amostras.forEach(a => marca([a], "amostra", corUn(a.unid)));
  marca(F.trincheiras, "solo"); marca(F.geossitios, "geo"); marca(F.degraus, "deg"); marca(F.escarpa, "esc");
}
function iniciarFase3() {
  document.body.classList.add("cap3");
  const mk = (id, dx, dz) => ({ id, x: F.inicio[0] + dx, z: F.inicio[1] + dz, face: "frente", flip: false, anda: false, t: 0, pulo: 0, dano: 0, inv: 0, jato: false, tj: 0 });
  PERS.hidrosfera.spr.visible = PERS.atmosfera.spr.visible = false; $("t-trocar").classList.add("oculto");
  for (const l of [F.amostras, F.trincheiras, F.geossitios, F.degraus, F.escarpa]) for (const o of l) { o.ok = false; o.spr.material.map = L3.tex[l === F.amostras ? "amostra" : l === F.trincheiras ? "solo" : l === F.geossitios ? "geo" : l === F.degraus ? "deg" : "esc"]; }
  G.tempoOrdem = 0; L3.modo = 0; L3.uni.modo.value = 0; legenda3(); $("btn-mapa3").classList.add("oculto"); $("btn-mapa3").classList.remove("ativo");
}
function contexto3(p) {
  const perto = (l, r) => l.filter(o => !o.ok && Math.hypot(o.x - p.x, o.y - p.z) < r).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.z) - Math.hypot(b.x - p.x, b.y - p.z))[0];
  const a = perto(F.amostras, 4.5); if (a) return exigeHeroi({ tipo: "amostra", alvo: a, txt: `Martelar: amostra de ${a.nome}`, rotulo: "Martelar", dica: true }, "Martelar a rocha");
  const t = perto(F.trincheiras, 4.5); if (t) return exigeHeroi({ tipo: "trincheira", alvo: t, txt: `Cavar a trincheira: ${t.nome}`, rotulo: "Cavar", dica: true }, "Cavar a trincheira");
  const g = perto(F.geossitios, 9); if (g) return { tipo: "geossitio", alvo: g, txt: `Observar: ${g.nome}`, rotulo: "Observar", dica: true };
  const e = perto(F.escarpa, 5); if (e) return { tipo: "escarpa", alvo: e, txt: `Observar: ${e.nome}`, rotulo: "Observar", dica: true };
  const tm = temaPerto(p); if (tm) return tm;
  if (p.id === "litosfera") return { tipo: "tatuagem", txt: "Escolher a camada do mapa: geologia, relevo, solos", rotulo: "Camadas", dica: true };
  return null;
}
function marcaFeita(o) { o.ok = true; o.spr.material.map = L3.tex.ok; }
function acao3(c) {
  const contar = (lista, id) => { const n = lista.filter(o => o.ok).length; G.desafios[id].n = n; return n; };
  if (acaoTema(c)) return true;
  if (c.tipo === "tatuagem") { abrirCamadas(); return true; }
  if (c.tipo === "amostra") {
    const a = c.alvo; marcaFeita(a); G.pontos += 120; som("jato"); G.p.pulo = 0.5;
    const n = contar(F.amostras, "amostras");
    mostrarCarta({ tipo: "atlas", tag: `Amostra de rocha ${n}/${F.amostras.length}`, titulo: a.nome, texto: `Idade: ${a.idade}. ${a.txt}` });
    G.depois.push(verificarHeroi);
    if (n === F.amostras.length) { concluirDesafio("amostras", "Sete rochas do mapa geológico! Agora monte a linha do tempo, da rocha mais antiga para a mais nova."); G.depois.push(() => abrirTempo()); }
    else if (n === (F.heroiN || 4) - 1 && !G.heroiVisivel) aviso("Mais uma amostra e a Litosfera acorda!", 3);
    return true;
  }
  if (c.tipo === "trincheira") {
    const t = c.alvo; marcaFeita(t); G.pontos += 100; som("item");
    const n = contar(F.trincheiras, "solos"), k = F.cartas.find(x => x.titulo === t.carta) || {};
    mostrarCarta({ tipo: "atlas", tag: `Trincheira ${n}/${F.trincheiras.length}`, titulo: t.nome, texto: k.texto || "", pagina: k.pagina, foto: k.foto, legenda: k.legenda });
    if (n === F.trincheiras.length) concluirDesafio("solos", "Seis solos, seis histórias! O tipo de solo muda com o relevo, o clima e a rocha. Nas áreas baixas, os solos servem à agricultura; nas escarpas, à conservação e ao geoturismo (Atlas, p. 70 a 73).");
    return true;
  }
  if (c.tipo === "geossitio") {
    const g = c.alvo; marcaFeita(g); G.pontos += 120; som("item");
    const n = contar(F.geossitios, "geopatrimonio");
    mostrarCarta({ tipo: "atlas", tag: `Geopatrimônio ${n}/${F.geossitios.length}`, titulo: g.nome, texto: g.txt, pagina: g.pagina, foto: g.foto, legenda: g.legenda });
    if (n === F.geossitios.length) concluirDesafio("geopatrimonio", "Você conheceu o geopatrimônio de Cachoeiras de Macacu! Picos, paredões e cachoeiras contam a história das rochas e merecem ser conservados (Atlas, p. 84 e 85).");
    return true;
  }
  if (c.tipo === "escarpa") {
    const e = c.alvo; marcaFeita(e); G.pontos += 100; som("item");
    const n = contar(F.escarpa, "escarpa"), k = F.cartas.find(x => x.titulo === e.carta) || {};
    mostrarCarta({ tipo: "atlas", tag: `A escarpa que recua ${n}/${F.escarpa.length}`, titulo: e.nome, texto: e.txt, pagina: k.pagina, foto: k.foto, legenda: k.legenda });
    if (n === F.escarpa.length) concluirDesafio("escarpa", "A Hidrosfera e a Atmosfera gastam a serra todos os dias: blocos caem, os sedimentos descem as encostas e os rios levam tudo para a baixada. Enquanto a serra recua, a baixada cresce (Atlas, p. 60 e 63).");
    return true;
  }
  return false;
}
function atualizarFase3(dt, p, gx, gz) {
  for (const o of L3.marcas) { const v = visto(o.x, o.y); o.spr.visible = v; if (o.rocha) o.rocha.visible = v; if (!o.ok) o.spr.position.y = chao(o.x, o.y) + 0.2 + Math.sin(G.t * 2.5 + o.x) * 0.25; }
  // degraus do relevo: basta chegar
  for (const d of F.degraus) {
    if (d.ok || Math.hypot(d.x - p.x, d.y - p.z) > 6) continue;
    marcaFeita(d); G.pontos += 120; som("certo"); const n = F.degraus.filter(x => x.ok).length; G.desafios.degraus.n = n;
    mostrarCarta({ tipo: "atlas", tag: `Degrau do relevo ${n}/3`, titulo: `${d.nome} (${d.faixa})`, texto: `Aqui: ${Math.round(altEm(p.x, p.z)).toLocaleString("pt-BR")} m. ${d.txt}`, pagina: "66" });
    if (n === 3) concluirDesafio("degraus", "Os três degraus do relevo: altos platôs no topo da serra, domínio serrano no meio e colinas e morros baixos na baixada. Entre eles, as rampas de sedimentos descem para os vales (Atlas, p. 66).");
    return;
  }
  if (G.heroiNoTime) $("btn-mapa3").classList.remove("oculto");
}
// legenda da camada ativa, no painel "Onde estou?"
function legenda3() {
  const m = L3.modo, box = $("camada3"), c = $("c-camada");
  box.classList.toggle("oculto", !m); c.classList.toggle("oculto", !m); $("painel").classList.toggle("com-camada", !!m); if (!m) return;
  $("camada3-nome").textContent = CAMADAS3[m]; c.textContent = CURTO3[m];
  const nomes = F.litoNomes[["geo", "rel", "solo"][m - 1]];
  $("leg3").innerHTML = nomes.map((n, i) => { const k = PALETA3[m - 1][i]; return `<li data-i="${i + 1}"><i style="background:rgb(${k[0]},${k[1]},${k[2]})"></i>${esc(n)}</li>`; }).join("");
  L3.legAtual = -1;
}
function hud3(gx, gz) {
  $("h-rocha").textContent = nomeLito(gx, gz, 0); $("h-relevo3").textContent = nomeLito(gx, gz, 1); $("h-solo").textContent = nomeLito(gx, gz, 2);
  if (L3.modo) { const c = LITO(gx, gz, L3.modo - 1); if (c !== L3.legAtual) { L3.legAtual = c; $("leg3").querySelectorAll("li").forEach(li => li.classList.toggle("aqui", +li.dataset.i === c)); } }
}
function alvoDesafio3(d, p) {
  const maisPerto = (l) => l.filter(o => !o.ok).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.z) - Math.hypot(b.x - p.x, b.y - p.z))[0];
  const o = d.id === "amostras" ? maisPerto(F.amostras) : d.id === "solos" ? maisPerto(F.trincheiras) : d.id === "geopatrimonio" ? maisPerto(F.geossitios) : d.id === "degraus" ? maisPerto(F.degraus) : d.id === "escarpa" ? maisPerto(F.escarpa) : undefined;
  if (d.id === "tempo") return DES("amostras").feito ? [p.x, p.z] : (maisPerto(F.amostras) ? [maisPerto(F.amostras).x, maisPerto(F.amostras).y] : null);
  return o === undefined ? undefined : o ? [o.x, o.y] : null;
}
function progresso3(d) {
  const c = l => ` (${l.filter(o => o.ok).length}/${l.length})`;
  return d.id === "amostras" ? c(F.amostras) : d.id === "solos" ? c(F.trincheiras) : d.id === "geopatrimonio" ? c(F.geossitios) : d.id === "degraus" ? c(F.degraus) : d.id === "escarpa" ? c(F.escarpa) : d.id === "tempo" ? (DES("tempo").feito ? "" : DES("amostras").feito ? " (pronta para montar)" : " (colete as 7 amostras)") : "";
}
// linha do tempo: tocar nas rochas da mais antiga para a mais nova
function abrirTempo() {
  if (!G || DES("tempo").feito) return;
  modo = "tempo"; const ov = $("ov-tempo"); ov.classList.remove("oculto"); G.tempoOrdem = 0;
  const ord = F.tempo.map((t, i) => ({ ...t, i })).sort(() => Math.random() - 0.5);
  $("tempo-lista").innerHTML = ord.map(t => `<button type="button" data-i="${t.i}"><b>${esc(t.nome)}</b></button>`).join("");
  $("tempo-linha").innerHTML = F.tempo.map((t, i) => `<li data-i="${i}"><span>${i + 1}</span><em>?</em></li>`).join("");
  $("tempo-msg").textContent = "Toque na rocha MAIS ANTIGA primeiro.";
  $("tempo-lista").querySelectorAll("button").forEach(b => b.onclick = () => {
    const i = +b.dataset.i;
    if (i === G.tempoOrdem) {
      som("certo"); b.disabled = true; b.classList.add("ok");
      const li = $("tempo-linha").children[i]; li.classList.add("ok"); li.innerHTML = `<span>${i + 1}</span><em><b>${esc(F.tempo[i].idade)}</b> ${esc(F.tempo[i].nome)}</em>`;
      G.tempoOrdem++;
      $("tempo-msg").textContent = G.tempoOrdem < F.tempo.length ? "Certo! Agora a próxima, da mais antiga para a mais nova." : "Linha do tempo completa!";
      if (G.tempoOrdem === F.tempo.length) setTimeout(() => { ov.classList.add("oculto"); modo = "jogo"; concluirDesafio("tempo", "Do Gondwana ao Quaternário: mais de 600 milhões de anos guardados nas rochas de Cachoeiras de Macacu. As rochas metamórficas são as mais antigas; os sedimentos dos rios, os mais novos (Atlas, p. 55 a 60)."); }, 900);
    } else { som("errado"); b.classList.remove("erro"); void b.offsetWidth; b.classList.add("erro"); $("tempo-msg").textContent = "Ainda não! Procure uma rocha mais antiga. Dica: as rochas metamórficas são as mais antigas; os sedimentos, os mais novos."; }
  });
}

/* =====================================================================
   CAPÍTULO 4 · O CALOR QUE VEM DE DENTRO (Pirosfera)
   Sinais do ponto quente, viagem no tempo geológico (só a Pirosfera desperta o magma),
   fogo sem querer (cada incêndio pede um herói: trocar de personagem) e mudas de Mata Atlântica.
   ===================================================================== */
const P4 = { fogos: [], nuvem: null, chuva: null };
const FOGO_TIPOS = {
  foco: { nome: "foco de queimada", heroi: "hidrosfera", verbo: "Jato d'água (segure)", rot: "Jato", esc: 3.6, dica: "Foco pequeno: a Hidrosfera apaga com o jato d'água." },
  grande: { nome: "incêndio grande na mata", heroi: "atmosfera", verbo: "Chamar a chuva", rot: "Chuva", esc: 6.4, dica: "Incêndio grande na mata: a Atmosfera chama a chuva." },
  encosta: { nome: "fogo subindo a encosta", heroi: "litosfera", verbo: "Fazer um aceiro de pedra", rot: "Aceiro", esc: 4.8, dica: "Fogo subindo a encosta: a Litosfera faz um aceiro de pedra e o fogo não passa." }
};
function trocarPara(id) {
  const m = [G.p, G.seg, G.seg2, G.seg3, G.seg4].filter(Boolean);
  if (!m.some(e => e.id === id)) return false;
  const x = G.p.x, z = G.p.z; let n = 0; while (G.p.id !== id && n++ < 6) trocar();
  G.p.x = x; G.p.z = z; G.rastro = [];      // o herói chamado chega no lugar de quem estava no comando
  return true;
}
function criarObjetos4() {
  L3.tex = { amostra: iconeMarca("#8a6d4f", "⚒"), solo: iconeMarca("#b07a3a", "▼"), geo: iconeMarca("#e0782f", "★"), deg: iconeMarca("#5b8f4a", "▲"), esc: iconeMarca("#7a7f86", "!"), ok: iconeMarca("#3f8f5a", "✓"),
    sinal: iconeMarca("#d9502e", "✹"), era: iconeMarca("#b3261e", "⌛") };
  const marca = (lista, tipo) => lista.forEach(o => { o.tipoMarca = tipo; o.spr = fixar(sprite(L3.tex[tipo], 3.0), o.x, o.y, 0.2); o.spr.renderOrder = 4; cena.add(o.spr); L3.marcas.push(o); });
  marca(F.sinais, "sinal"); marca(F.eras, "era");
  P4.texNuvem = iconeNuvem("#8fa3b8", "");
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(160 * 6), 3));
  P4.chuva = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x9fd0ff, transparent: true, opacity: 0.75 })); P4.chuva.visible = false; P4.chuva.frustumCulled = false; cena.add(P4.chuva);
  P4.nuvem = new THREE.Sprite(new THREE.SpriteMaterial({ map: P4.texNuvem, transparent: true, depthWrite: false })); P4.nuvem.scale.set(9, 7, 1); P4.nuvem.visible = false; cena.add(P4.nuvem);
  P4.geoPedra = new THREE.DodecahedronGeometry(0.55, 0); P4.matPedra = new THREE.MeshLambertMaterial({ color: 0x8e877c, flatShading: true });
  criarRaiox();
}
function iniciarFase4() {
  document.body.classList.add("cap3", "cap4");
  const mk = (id, dx, dz) => ({ id, x: F.inicio[0] + dx, z: F.inicio[1] + dz, face: "frente", flip: false, anda: false, t: 0, pulo: 0, dano: 0, inv: 0, jato: false, tj: 0 });
  for (const id of ["hidrosfera", "atmosfera", "litosfera"]) PERS[id].spr.visible = false;
  $("t-trocar").classList.add("oculto");
  for (const o of [...F.sinais, ...F.eras]) { o.ok = false; o.spr.material.map = L3.tex[o.tipoMarca]; }
  for (const f of P4.fogos) removerFogo(f); P4.fogos = [];
  RX.en = 1; RX.on = false; for (const o of RX.pontos) { o.ok = false; o.spr.material.map = RX.texQ; }
  G.fogoApagado = { foco: 0, grande: 0, encosta: 0, total: 0 }; G.faisca = 45; G.faiscaAviso = false; G.eraT = 0;
  L3.modo = 0; L3.uni.modo.value = 0; legenda3(); $("btn-mapa3").classList.remove("oculto", "ativo");
}
// ---------- fogo ----------
function declEm(x, z) { return Math.hypot(altEm(x + 1, z) - altEm(x - 1, z), altEm(x, z + 1) - altEm(x, z - 1)) / (2 * M_POR_UN); }
function tipoLugar(x, z) {
  const [gx, gz] = celula(x, z); if (!BAC(gx, gz) || aguaEm(x, z)) return null;
  const u = USO(gx, gz); if (u !== 1 && u !== 2) return null;
  if (declEm(x, z) > 0.3) return "encosta"; return u === 1 ? "grande" : "foco";
}
function novoFogo(x, z, tipo) {
  const T = FOGO_TIPOS[tipo], s = new THREE.Sprite(new THREE.SpriteMaterial({ map: framesFogo[0], transparent: true, depthWrite: false })); s.center.set(0.5, 0.05); s.scale.set(T.esc * 0.75, T.esc, 1); fixar(s, x, z, 0); cena.add(s);
  const extra = [];
  if (tipo !== "foco") for (let k = 0; k < (tipo === "grande" ? 4 : 2); k++) { const e = new THREE.Sprite(s.material); e.center.set(0.5, 0.05); const a = k * 2.1 + Math.random(), r = 1.6 + Math.random() * 1.4; e.scale.set(T.esc * 0.5, T.esc * 0.66, 1); fixar(e, x + Math.cos(a) * r, z + Math.sin(a) * r, 0); cena.add(e); extra.push(e); }
  const fum = new THREE.Sprite(new THREE.SpriteMaterial({ map: texFumaca, transparent: true, opacity: 0.55, depthWrite: false })); fum.scale.set(T.esc * 1.2, T.esc * 1.6, 1); fixar(fum, x, z, T.esc * 1.5); cena.add(fum);
  const f = { x, z, tipo, s, extra, fum, vida: 1, t: 0, apagando: 0, pedras: [] }; P4.fogos.push(f); return f;
}
function removerFogo(f) { for (const o of [f.s, f.fum, ...f.extra, ...f.pedras]) cena.remove(o); }
function faisca(p) {
  let melhor = null;
  for (let tent = 0; tent < 60 && !melhor; tent++) { const a = Math.random() * Math.PI * 2, r = 6 + Math.random() * 10, x = p.x + Math.cos(a) * r, z = p.z + Math.sin(a) * r, t = tipoLugar(x, z); if (t) melhor = [x, z, t]; }
  if (!melhor) return false;
  const f = novoFogo(...melhor); som("dano"); G.depois.push(() => perguntarFogo(f)); return true;
}
// o jogador escolhe quem apaga (ou deixa para depois: o fogo se espalha e tira pontos)
function perguntarFogo(f) {
  if (!P4.fogos.includes(f) || f.apagando > 0) return;
  const T = FOGO_TIPOS[f.tipo], prim = !G.faiscaAviso; G.faiscaAviso = true;
  escolher({ tag: "Fogo na vegetação!", titulo: prim ? "Ops! A Pirosfera soltou uma faísca" : T.nome[0].toUpperCase() + T.nome.slice(1),
    texto: (prim ? `Sem querer, a Pirosfera pôs fogo na vegetação: ${T.nome}. ` : "") + "Quem vai apagar? A Hidrosfera é melhor nos focos pequenos, a Atmosfera nos incêndios grandes na mata e a Litosfera no fogo que sobe a encosta. Se deixar para depois, o fogo se espalha e você perde pontos.",
    livre: true, op: [{ t: "Hidrosfera: jato d'água", h: "hidrosfera" }, { t: "Atmosfera: chuva", h: "atmosfera" }, { t: "Litosfera: aceiro de pedras", h: "litosfera" }, { t: "Deixar para depois", h: null }] },
    (o) => { if (o.h) apagarCom(f, o.h); else { f.depois = true; aviso("O fogo continua aceso e vai se espalhar. Volte e escolha quem apaga!", 3.5); } });
}
function apagarCom(f, h) {
  if (G.p.id !== h) aparecerAjudante(h, f.x + 2.6, f.z + 1.6); if (AJUDA.e) AJUDA.e.vida = 5.5;
  const p = AJUDA.e && AJUDA.e.id === h ? AJUDA.e : G.p, dx = p.x - f.x, dz = p.z - f.z, d = Math.hypot(dx, dz) || 1;
  const certo = FOGO_TIPOS[f.tipo].heroi === h; f.heroi = h; f.certo = certo; f.apagando = f.apagando0 = certo ? 2.2 : 4.5; som("jato");
  if (h === "atmosfera") { P4.nuvem.visible = P4.chuva.visible = true; P4.alvoChuva = f; }
  if (h === "hidrosfera") { P4.nuvem.visible = false; P4.chuva.visible = true; P4.alvoChuva = f; P4.jatoDe = p; }
  if (h === "litosfera") { const nx = -(f.z - p.z) / d, nz = (f.x - p.x) / d, cx = (f.x + p.x) / 2, cz = (f.z + p.z) / 2;
    for (let k = -3; k <= 3; k++) { const m = new THREE.Mesh(P4.geoPedra, P4.matPedra); m.scale.set(1 + Math.random() * 0.4, 0.8, 1); fixar(m, cx + nx * k * 0.9, cz + nz * k * 0.9, 0.2); m.rotation.y = Math.random() * 3; cena.add(m); f.pedras.push(m); } }
}
function apagado(f) {
  removerFogo(f); P4.fogos.splice(P4.fogos.indexOf(f), 1); if (P4.alvoChuva === f) { P4.alvoChuva = null; P4.jatoDe = null; P4.nuvem.visible = P4.chuva.visible = false; }
  const pts = f.certo === false ? 80 : 150; G.pontos += pts; som("certo");
  G.fogoApagado.total++; const d = G.desafios.incendios, n = G.fogoApagado.total, meta = F.fogoMeta.total || 4; d.n = Math.min(meta, n);
  const T = FOGO_TIPOS[f.tipo], dica = f.certo === false ? ` Apagou, mas demorou: para ${T.nome}, a ${NOMES[T.heroi]} é a melhor escolha.` : f.certo ? " Escolha certa: apagou rápido!" : "";
  if (!d.feito && n >= meta) concluirDesafio("incendios", "Trabalho em equipe! A água apaga os focos, a chuva segura os incêndios grandes e o aceiro impede o fogo de subir a encosta. Na vida real, ao ver fogo na mata, afaste-se e chame os Bombeiros (193).");
  else aviso(`Fogo apagado (+${pts}).${dica}${!d.feito ? ` Incêndios apagados: ${n}/${meta}.` : ""}`, 4);
}
function fogoPerto(p, r) { return P4.fogos.filter(f => f.apagando <= 0 && Math.hypot(f.x - p.x, f.z - p.z) < r).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0]; }
// ---------- contexto e ação ----------
function contexto4(p) {
  const f = fogoPerto(p, 11);
  if (f) return { tipo: "fogoEscolher", alvo: f, txt: "Apagar o fogo: escolher quem apaga", rotulo: "Apagar", dica: true };
  const era = F.eras.find(e => !e.ok && Math.hypot(e.x - p.x, e.y - p.z) < 5);
  if (era) return p.id === "pirosfera" ? { tipo: "era", alvo: era, txt: `Despertar o magma: ${era.nome} (${era.idade})`, rotulo: "Magma", dica: true }
    : { tipo: "eraErrada", alvo: era, txt: "Só a Pirosfera desperta o magma: chame a Pirosfera", rotulo: "Pirosfera", dica: true };
  const af = RX.pontos.find(o => !o.ok && Math.hypot(o.x - p.x, o.y - p.z) < 4.5);
  if (af) return p.id === "pirosfera" ? { tipo: "afloramento", alvo: af, txt: "Examinar o afloramento: que rocha é esta?", rotulo: "Examinar", dica: true }
    : { tipo: "afloramentoErrado", alvo: af, txt: "Afloramento: só a Pirosfera vê o calor das rochas", rotulo: "Pirosfera", dica: true };
  const t = temaPerto(p); if (t) return t;
  if (p.id === "pirosfera" && G.heroiNoTime && !matchMedia("(pointer:coarse)").matches) return { tipo: "visao", txt: RX.on ? "Desligar a Visão de calor" : "Visão de calor: raio-x das rochas (V)", rotulo: "Calor", dica: true };
  if (p.id === "litosfera") return { tipo: "tatuagem", txt: "Escolher a camada do mapa: geologia, relevo, solos", rotulo: "Camadas", dica: true };
  return null;
}
function acao4(c) {
  if (c.tipo === "fogoEscolher") { perguntarFogo(c.alvo); return true; }
  if (acaoTema(c)) return true;
  if (c.tipo === "fogoErrado") { const T = FOGO_TIPOS[c.alvo.tipo]; if (!trocarPara(T.heroi)) aviso(`A ${NOMES[T.heroi]} ainda não está no time.`, 3); else aviso(`${NOMES[T.heroi]} no comando! ${T.dica}`, 3); return true; }
  if (c.tipo === "eraErrada") { if (G.heroiNoTime) { trocarPara("pirosfera"); aviso("Pirosfera no comando: só ela desperta o magma!", 3); } else aviso("A Pirosfera ainda está adormecida no Soarinho. Primeiro encontre os sinais do ponto quente.", 3.5); return true; }
  if (c.tipo === "visao") { alternarVisao(); return true; }
  if (c.tipo === "afloramentoErrado") { if (G.heroiNoTime) { trocarPara("pirosfera"); aviso("Pirosfera no comando: ligue a Visão de calor (V) e examine a rocha.", 3); } else aviso("Primeiro desperte a Pirosfera na Serra do Soarinho.", 3); return true; }
  if (c.tipo === "afloramento") { const o = c.alvo, OP = F.raiox.opcoes;
    escolher({ tag: `Raio-X da Terra · ${RX.pontos.filter(x => x.ok).length + 1}/${RX.pontos.length}`, titulo: "Que rocha é esta e como ela se formou?", texto: o.dica,
      op: Object.entries(OP).map(([k, t]) => ({ t, ok: k === o.id, ret: k === o.id ? o.ret : "Não é essa. Releia a pista: ela brilha na visão de calor? Tem faixas? Corta outras rochas? É mais jovem que as vizinhas?" })) }, () => achouAfloramento(o));
    return true; }
  if (c.tipo === "tatuagem") { abrirCamadas(); return true; }
  if (c.tipo === "fogo4") {
    const f = c.alvo; f.apagando = f.tipo === "grande" ? 3 : 2; som("jato");
    if (f.tipo === "grande") { P4.nuvem.visible = P4.chuva.visible = true; P4.alvoChuva = f; }
    else { const p = G.p, dx = f.x - p.x, dz = f.z - p.z, d = Math.hypot(dx, dz) || 1, nx = -dz / d, nz = dx / d, cx = (f.x + p.x) / 2 + dx / d * 1.5, cz = (f.z + p.z) / 2 + dz / d * 1.5;
      for (let k = -3; k <= 3; k++) { const m = new THREE.Mesh(P4.geoPedra, P4.matPedra); m.scale.set(1 + Math.random() * 0.4, 0.8, 1); fixar(m, cx + nx * k * 0.9, cz + nz * k * 0.9, 0.2); m.rotation.y = Math.random() * 3; cena.add(m); f.pedras.push(m); } }
    return true;
  }
  if (c.tipo === "era") {
    const e = c.alvo; e.ok = true; e.spr.material.map = L3.tex.ok; G.pontos += 150; som("certo");
    const n = F.eras.filter(x => x.ok).length; G.desafios.eras.n = n;
    // o magma acende, no chão, as rochas (ou os degraus do relevo) daquela era
    const cods = (e.geo.length ? e.geo : e.rel).concat([0, 0, 0, 0, 0, 0, 0, 0]).slice(0, 8);
    L3.uni.eraA.value.set(cods[0] || -1, cods[1] || -1, cods[2] || -1, cods[3] || -1); L3.uni.eraB.value.set(cods[4] || -1, cods[5] || -1, cods[6] || -1, cods[7] || -1);
    L3.uni.eraRel.value = e.rel.length ? 1 : 0; G.eraT = (e.geo.length || e.rel.length) ? 12 : 0;
    const k = F.cartas.find(x => x.titulo === e.carta) || {};
    mostrarCarta({ tipo: "atlas", tag: `Viagem no tempo ${n}/${F.eras.length} · ${e.idade}`, titulo: e.nome, texto: e.txt + ((e.geo.length || e.rel.length) ? " As áreas que acenderam no chão são dessa época." : ""), pagina: k.pagina, foto: k.foto, legenda: k.legenda });
    if (n === F.eras.length) concluirDesafio("eras", "Você viajou mais de 600 milhões de anos com a Pirosfera: oceanos que fecharam, continentes que colidiram, o Atlântico que se abriu, o ponto quente e a serra que subiu. Hoje, as outras esferas desgastam o que ela construiu (Atlas, p. 56 a 63).");
    return true;
  }
  return false;
}
function atualizarFase4(dt, p, gx, gz) {
  atualizarRaiox(dt, p);
  for (const o of L3.marcas) { const v = visto(o.x, o.y); o.spr.visible = v; if (!o.ok) o.spr.position.y = chao(o.x, o.y) + 0.2 + Math.sin(G.t * 2.5 + o.x) * 0.25; }
  if (G.eraT > 0) { G.eraT -= dt; L3.uni.eraT.value = Math.min(1, G.eraT / 2) * (0.75 + 0.25 * Math.sin(G.t * 6)); } else L3.uni.eraT.value = 0;
  // sinais do ponto quente: basta chegar perto
  for (const s of F.sinais) {
    if (s.ok || Math.hypot(s.x - p.x, s.y - p.z) > 4.5) continue;
    s.ok = true; s.spr.material.map = L3.tex.ok; G.pontos += 100; som("certo"); const n = F.sinais.filter(x => x.ok).length; G.desafios.sinais.n = n;
    mostrarCarta({ tipo: "atlas", tag: `Sinal do ponto quente ${n}/${F.sinais.length}`, titulo: s.nome, texto: s.txt, pagina: "59 e 62" });
    if (n === F.sinais.length) concluirDesafio("sinais", "O maciço alcalino do Soarinho guarda o calor de um ponto quente de 85 a 50 milhões de anos. A Pirosfera está acordando!");
    G.depois.push(verificarHeroi); return;
  }
  // faíscas: a Pirosfera andando pela vegetação
  if (G.heroiNoTime && p.id === "pirosfera" && p.anda && !voando() && P4.fogos.length < 3) { G.faisca -= dt; if (G.faisca <= 0) G.faisca = faisca(p) ? 120 + Math.random() * 60 : 4; }
  const fr = Math.floor(G.t * 10) % framesFogo.length;
  for (const f of [...P4.fogos]) {
    const v = visto(f.x, f.z); f.s.visible = f.fum.visible = v; f.s.material.map = framesFogo[fr]; for (const e of f.extra) e.visible = v;
    f.fum.position.y = chao(f.x, f.z) + FOGO_TIPOS[f.tipo].esc * 1.5 + Math.sin(G.t + f.x) * 0.6; f.t += dt;
    const d = Math.hypot(f.x - p.x, f.z - p.z);
    if (p.id === "lontrilha" && d < 2.4) machucar("Fogo! A Lontrilha não pode apagar incêndios (−1 vida). Chegue perto com outro herói e escolha quem apaga.");
    if (f.tipo === "foco" && p.id === "hidrosfera" && p.jato && d < 14) { const [wx, wz] = dirMundo(p); if (((f.x - p.x) * wx + (f.z - p.z) * wz) / d > 0.6 || d < 4) { f.vida -= dt * 0.9; const k = Math.max(0.1, f.vida); f.s.scale.set(FOGO_TIPOS.foco.esc * 0.75 * k, FOGO_TIPOS.foco.esc * k, 1); if (f.vida <= 0) { apagado(f); continue; } } }
    if (f.apagando > 0) {
      f.apagando -= dt; const k = Math.max(0.05, f.apagando / (f.apagando0 || 2)); f.s.scale.set(FOGO_TIPOS[f.tipo].esc * 0.75 * k, FOGO_TIPOS[f.tipo].esc * k, 1); f.fum.material.opacity = 0.55 * k;
      if (f.apagando <= 0) { if (P4.alvoChuva === f) { P4.alvoChuva = null; P4.jatoDe = null; P4.nuvem.visible = P4.chuva.visible = false; } const ped = f.pedras; f.pedras = []; apagado(f); for (const m of ped) cena.add(m); continue; }
    } else if (f.t > 30 && P4.fogos.length < 6) {     // deixado para depois: o fogo se espalha
      f.t = 0; const a = Math.random() * 6.28, x = f.x + Math.cos(a) * 5, z = f.z + Math.sin(a) * 5, t = tipoLugar(x, z);
      if (t) { const nf = novoFogo(x, z, t); nf.depois = true; G.pontos = Math.max(0, G.pontos - 50); aviso("O fogo se espalhou! Quanto mais demora, mais a mata queima (−50 pontos). Chegue perto e escolha quem apaga.", 4); }
    }
  }
  // chuva da Atmosfera sobre o incêndio grande
  if (P4.alvoChuva && P4.jatoDe) {      // jato d'água da Hidrosfera: arco de gotas até o fogo
    const f = P4.alvoChuva, a = P4.jatoDe, pos = P4.chuva.geometry.attributes.position.array, ya = chao(a.x, a.z) + 1.2, yf = chao(f.x, f.z);
    for (let i = 0; i < 160; i++) { const t = ((G.t * 1.6 + i / 160) % 1), x = a.x + (f.x - a.x) * t, z = a.z + (f.z - a.z) * t, y = ya + (yf - ya) * t + Math.sin(t * Math.PI) * 2.2 + Math.sin(i) * 0.15;
      pos.set([x, y, z, x + (f.x - a.x) * 0.02, y - 0.25, z + (f.z - a.z) * 0.02], i * 6); }
    P4.chuva.geometry.attributes.position.needsUpdate = true;
  } else if (P4.alvoChuva) {
    const f = P4.alvoChuva, y0 = chao(f.x, f.z); P4.nuvem.position.set(f.x, y0 + 12, f.z);
    const pos = P4.chuva.geometry.attributes.position.array;
    for (let i = 0; i < 160; i++) { const a = (i * 2.399) % 6.283, r = 4.5 * Math.sqrt(((i * 0.618) % 1)), x = f.x + Math.cos(a) * r, z = f.z + Math.sin(a) * r, y = y0 + 11 - ((G.t * 14 + i * 0.37) % 11);
      pos.set([x, y, z, x - 0.05, y - 0.9, z], i * 6); }
    P4.chuva.geometry.attributes.position.needsUpdate = true;
  }
}
// ---------- Raio-X da Terra: Visão de calor da Pirosfera ----------
const RX = { pontos: [], en: 1, on: false };
function criarRaiox() {
  RX.pontos = []; if (!F.raiox) return;
  RX.texQ = iconeMarca("#d9502e", "?"); RX.texOk = iconeMarca("#3f8f5a", "✓");
  for (const o of F.raiox.pontos) {
    const g = new THREE.Group(), cor = o.id === "dique" ? 0x34332f : o.id === "meta" ? 0x6f6a63 : o.id === "alcalina" ? 0x8d8a84 : 0xc4b7a6;
    for (let k = 0; k < 5; k++) { const m = new THREE.Mesh(P4.geoPedra, new THREE.MeshLambertMaterial({ color: cor, flatShading: true })); m.scale.set(0.8 + k * 0.2, 0.6 + (k % 2) * 0.5, 0.9); m.position.set(Math.cos(k * 2.3) * 0.9, 0.1, Math.sin(k * 2.3) * 0.9); m.rotation.set(k * 0.7, k * 1.9, 0); g.add(m); }
    fixar(g, o.x, o.y, 0); cena.add(g);
    const spr = sprite(RX.texQ, 2.6); spr.renderOrder = 4; spr.material.depthTest = false; fixar(spr, o.x, o.y, 2.4); cena.add(spr);
    RX.pontos.push(Object.assign(o, { g, spr, ok: false }));
  }
}
function visaoLigada(on) {
  RX.on = on; L3.modo = on ? 1 : 0; L3.uni.modo.value = L3.modo; legenda3(); $("btn-mapa3").classList.toggle("ativo", on); $("t-visao").classList.toggle("ativo", on);
  if (on) { L3.uni.eraA.value.set(3, 4, 5, 7); L3.uni.eraB.value.set(8, 9, -1, -1); L3.uni.eraRel.value = 0; }
}
function alternarVisao() {
  if (F.numero !== 4 || !G) return;
  if (G.p.id !== "pirosfera") { aviso(G.heroiNoTime ? "Só a Pirosfera tem a Visão de calor. Troque para ela (T)." : "A Pirosfera ainda está adormecida na Serra do Soarinho.", 3); return; }
  if (!RX.on && RX.en < 0.25) { aviso("A Visão de calor está recarregando…", 2); return; }
  visaoLigada(!RX.on); som("item");
  if (RX.on && !RX.dica) { RX.dica = true; aviso("Visão de calor: as rochas que nasceram do magma brilham em laranja. A legenda está em “Onde estou?”. O termômetro esquenta perto dos afloramentos.", 6); }
}
function achouAfloramento(o) {
  o.ok = true; o.spr.material.map = RX.texOk; G.pontos += 150; som("certo");
  const n = RX.pontos.filter(x => x.ok).length; G.desafios.raiox.n = n;
  if (n === RX.pontos.length) concluirDesafio("raiox", "Raio-X completo! Granitos da colisão, granitos pós-colisionais, diques de diabásio e rochas alcalinas nasceram do magma, cada um numa época. O gnaisse não derreteu: foi transformado pelo calor e pela pressão. Tudo isso é obra do calor interno da Terra (Atlas, p. 55 a 59).");
  else aviso(`Afloramento identificado (+150): ${o.nome}. Faltam ${RX.pontos.length - n}.`, 4);
}
function atualizarRaiox(dt, p) {
  if (!RX.pontos.length || !G) return;
  if (RX.on) { RX.en -= dt / 14; G.eraT = Math.max(G.eraT, 2.2); if (RX.en <= 0 || p.id !== "pirosfera") { RX.en = Math.max(0, RX.en); visaoLigada(false); if (p.id === "pirosfera") aviso("A Visão de calor apagou. Espere recarregar e ligue de novo (V).", 3); } }
  else RX.en = Math.min(1, RX.en + dt / 22);
  for (const o of RX.pontos) { const v = visto(o.x, o.y); o.g.visible = v; o.spr.visible = v && (RX.on || o.ok || Math.hypot(o.x - p.x, o.y - p.z) < 8); if (!o.ok) o.spr.position.y = chao(o.x, o.y) + 2.4 + Math.sin(G.t * 3 + o.x) * 0.25; }
  const ativo = G.heroiNoTime && G.desafios.raiox && !G.desafios.raiox.feito, tb = $("termo"), bc = $("t-visao");
  bc.classList.toggle("oculto", !G.heroiNoTime); bc.style.setProperty("--en", RX.en.toFixed(2)); bc.classList.toggle("espera", !RX.on && RX.en < 0.25);
  tb.classList.toggle("oculto", !ativo); if (!ativo) return;
  const o = RX.pontos.filter(x => !x.ok).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.z) - Math.hypot(b.x - p.x, b.y - p.z))[0]; if (!o) return;
  const d = Math.hypot(o.x - p.x, o.y - p.z), q = Math.max(0, Math.min(1, 1 - d / 140)), nv = d < 6 ? "Fervendo!" : d < 22 ? "Quente" : d < 60 ? "Morno" : "Frio";
  if (tb.dataset.nv !== nv) { tb.dataset.nv = nv; $("termo-txt").textContent = nv; }
  $("termo-bar").style.height = `${Math.round(8 + q * 92)}%`; $("termo-bar").style.background = `hsl(${Math.round(210 - q * 205)},80%,52%)`;
}
function alvoDesafio4(d, p) {
  const perto = l => l.filter(o => !o.ok).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.z) - Math.hypot(b.x - p.x, b.y - p.z))[0];
  if (d.id === "sinais") { const o = perto(F.sinais); return o ? [o.x, o.y] : null; }
  if (d.id === "eras") { const o = perto(F.eras); return o ? [o.x, o.y] : null; }
  if (d.id === "raiox") { const o = perto(RX.pontos); return o && RX.on ? [o.x, o.y] : null; }
  if (d.id === "incendios") { const f = P4.fogos.slice().sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0]; return f ? [f.x, f.z] : null; }
  if (d.id === "recuperar") { const m = F.mudaObj.filter(m => !m.plantada).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0]; return m ? [m.x, m.z] : null; }
  return undefined;
}
function progresso4(d) {
  if (d.id === "sinais") return ` (${F.sinais.filter(o => o.ok).length}/${F.sinais.length})`;
  if (d.id === "eras") return ` (${F.eras.filter(o => o.ok).length}/${F.eras.length})`;
  if (d.id === "raiox") return ` (${RX.pontos.filter(o => o.ok).length}/${RX.pontos.length}${RX.on ? "" : " · ligue a Visão de calor (V)"})`;
  if (d.id === "incendios") { const n = (G.fogoApagado || {}).total || 0, m = F.fogoMeta.total || 4; return ` (${Math.min(m, n)}/${m}${P4.fogos.length ? ` · ${P4.fogos.length} aceso${P4.fogos.length > 1 ? "s" : ""}` : " · ande com a Pirosfera pela mata"})`; }
  if (d.id === "recuperar") return ` (${F.mudaObj.filter(m => m.plantada).length}/${F.mudaObj.length} mudas)`;
  return "";
}
function objetivo4() {
  const p = G.p, f = P4.fogos.slice().sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0];
  if (f && f.apagando <= 0) { const T = FOGO_TIPOS[f.tipo]; return { tit: "Fogo na vegetação!", txt: `${T.nome[0].toUpperCase() + T.nome.slice(1)}. Chegue perto com um herói e escolha quem apaga (Hidrosfera, Atmosfera ou Litosfera). Se demorar, o fogo se espalha.`, alvo: [f.x, f.z] }; }
  if (!G.heroiVisivel) { const o = F.sinais.filter(s => !s.ok).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.z) - Math.hypot(b.x - p.x, b.y - p.z))[0];
    return { tit: "Missão: sinais do ponto quente", txt: `Procure os sinais do calor de dentro da Terra no maciço alcalino da Serra do Soarinho (${F.sinais.filter(s => s.ok).length}/3).`, alvo: o ? [o.x, o.y] : null }; }
  if (!G.heroiNoTime) return { tit: "Pirosfera", txt: "Encontre a Pirosfera no alto da Serra do Soarinho, um maciço que nasceu de um ponto quente.", alvo: F.heroiPos };
  return null;
}

/* =====================================================================
   CAPÍTULO 5: A TEIA DA VIDA (Biosfera, Força da teia, ajudantes e escolta da anta)
   ===================================================================== */
const P5 = { bichos: {}, bicho: null, anta: null, destino: null, texCartaE: null };
function texBicho(cor, nome) {
  // ícone redondo do ajudante (o emoji é só um apoio visual; o nome aparece no aviso)
  const EMO = { tatu: "🐾", beijaflor: "🐦", jatai: "🐝", araponga: "🐦", tucano: "🦜", morcego: "🦇", macaco: "🐒", gamba: "🐾", anta: "🌿" };
  return canvasTex(128, 150, (c) => {
    c.fillStyle = "rgba(0,0,0,.2)"; c.beginPath(); c.ellipse(64, 142, 30, 6, 0, 0, 7); c.fill();
    c.fillStyle = cor; c.strokeStyle = "#1d1d1b"; c.lineWidth = 6; c.beginPath(); c.arc(64, 70, 52, 0, 7); c.fill(); c.stroke();
    c.font = "56px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(EMO[nome] || "🌿", 64, 72);
  });
}
function forca5() {
  if (!G || F.numero !== 5) return 0;
  const nd = F.desafios.filter(d => G.desafios[d.id].feito).length, ng = F.gotas.filter(g => g.feita).length, ne = F.cartas.filter(c => c.tipo === "especie" && c.pego).length;
  const ce = F.cartas.filter(c => c.tipo === "especie").length || 1;
  return Math.max(0, Math.min(100, Math.round(100 * (0.6 * nd / F.desafios.length + 0.15 * ng / F.gotas.length + 0.25 * Math.min(1, ne / ce))) - (G.perda5 || 0)));
}
const ajudanteLivre = id => { const a = (F.ajudantes || []).find(x => x.id === id); return a && forca5() >= a.min; };
function criarObjetos5() {
  P5.texCartaE = iconeCarta("#3f9b4f", "ESPÉCIE");
  for (const c of F.cartas) if (c.tipo === "especie" || c.tipo === "gente") c.spr.material.map = P5.texCartaE;
  criarExtras5();
  const d = F.anta; if (d) { P5.destino = fixar(sprite(iconeMarca("#3f9b4f", "★"), 3), d.destino[0], d.destino[1], 0.2); P5.destino.visible = false; cena.add(P5.destino); }
  document.body.classList.add("cap5");
}
function iniciarFase5() {
  P5.bicho = null; P5.anta = null; for (const id in P5.bichos) P5.bichos[id].visible = false; if (P5.destino) P5.destino.visible = false;
  G.forcaVista = 0; G.viradaFeita = false;
  if (E5.ativo) pararEstrada5(); if (R5.ativo) pararRevoada5(); reiniciarPerigos5();
}
// um ajudante aparece ao lado da personagem por alguns segundos
function aparecerBicho(id, txt) {
  const a = (F.ajudantes || []).find(x => x.id === id); if (!a) return;
  if (!ajudanteLivre(id)) { aviso(`Quando a Força da teia chegar a ${a.min}%, o ajudante ${a.nome} vem ajudar. Por enquanto, a Lontrilha faz sozinha!`, 3.5); return; }
  if (P5.bicho) P5.bichos[P5.bicho.id].visible = false;
  P5.bicho = { id, t: 0, vida: 3.5 }; P5.bichos[id].visible = true; som("item");
  aviso(txt || `${a.nome} veio ajudar: ${a.poder}!`, 3);
}
function iniciarEscolta(it) {
  P5.anta = { x: it.x + 2, z: it.y + 2, it, avisouRua: false };
  P5.bichos.anta.visible = true; P5.destino.visible = true; G.alvoEscolhido = "anta";
  aviso("A anta está seguindo você! Leve-a até a estrela verde, na mata grande. Fuja das estradas.", 5);
}
function atualizarFase5(dt, p) {
  const f = forca5(), el = $("forca-bar"); if (el) { el.style.width = f + "%"; $("forca-txt").textContent = f + "%"; }
  // novos ajudantes liberados
  if (f > (G.forcaVista || 0)) {
    for (const a of F.ajudantes || []) if (a.min > (G.forcaVista || 0) && a.min <= f) aviso(`Força da teia: ${f}%! Novo ajudante: ${a.nome} (${a.poder}).`, 4);
    G.forcaVista = f;
  }
  // a virada da Lontrilha
  if (!G.viradaFeita && G.heroiNoTime && f >= 50 && modo === "jogo") { G.viradaFeita = true; falar(F.falas.virada); }
  // ajudante pulando ao lado
  if (P5.bicho) {
    const b = P5.bicho; b.t += dt; b.vida -= dt; const s = P5.bichos[b.id];
    const x = p.x + 1.8, z = p.z + 1.2, voa = P5.vb[b.id] && P5.vb[b.id].voa; s.position.set(x, chao(x, z) + (voa ? 1.4 + Math.sin(b.t * 3) * 0.3 : 0), z); s.rotation.y = Math.atan2(-(p.z - z), p.x - x);
    if (b.vida <= 0) { s.visible = false; P5.bicho = null; }
  }
  // escolta da anta: ela segue o rastro da personagem
  if (P5.anta) {
    const a = P5.anta, alvo = G.rastro[Math.max(0, G.rastro.length - 28)] || [p.x, p.z], dx = alvo[0] - a.x, dz = alvo[1] - a.z, d = Math.hypot(dx, dz);
    if (d > 80) { a.x = alvo[0]; a.z = alvo[1]; } else if (d > 3) { const v = Math.min(d, 18 * dt) / d; a.x += dx * v; a.z += dz * v; }
    const s = P5.bichos.anta; s.visible = true; s.position.set(a.x, chao(a.x, a.z), a.z); if (d > 0.5) s.rotation.y = Math.atan2(-dz, dx);
    if (P5.destino) P5.destino.position.y = chao(F.anta.destino[0], F.anta.destino[1]) + 0.2 + Math.sin(G.t * 3) * 0.3;
    if (Math.hypot(a.x - F.anta.destino[0], a.z - F.anta.destino[1]) < 7) {
      const it = a.it; P5.anta = null; s.visible = false; P5.destino.visible = false; if (G.alvoEscolhido === "anta") G.alvoEscolhido = null;
      for (let k = 0; k < 4; k++) { const m = new THREE.Mesh(tGeoArv, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })); m.scale.setScalar(0.9); fixar(m, it.x + (F.anta.destino[0] - it.x) * (k + 1) / 5, it.y + (F.anta.destino[1] - it.y) * (k + 1) / 5, -0.05); cena.add(m); }
      feitoTema(it);
    }
  }
}
// cartas de espécie: o Diário de campo
function diario5() {
  if (F.numero !== 5) return; const n = F.cartas.filter(c => c.tipo === "especie" && c.pego).length, d = G.desafios.diario; d.n = n;
  if (!d.feito && n >= (F.diarioMeta || 15)) concluirDesafio("diario", `Você registrou ${n} espécies! Continue a coleção: o GBIF tem registros de cerca de 4.600 espécies em Cachoeiras de Macacu. Fotos do iNaturalist, feitas por cientistas cidadãos.`);
  else if (!d.feito && n % 5 === 0) aviso(`Diário de campo: ${n} espécies registradas. Faltam ${(F.diarioMeta || 15) - n} para concluir o desafio.`, 3);
}
function plantar5(m, r) {
  if (ajudanteLivre("tatu")) aparecerBicho("tatu", "O tatu-galinha cavou a cova! Ao cavar, ele também areja o solo.");
  G.desafios.corredor.n = F.mudaObj.length - r;
  if (r) return aviso(`Muda nativa plantada no corredor! Faltam ${r}. Com o corredor, os bichos passam de um pedaço de mata para o outro.`, 4);
  concluirDesafio("corredor", "O corredor verde ligou os pedaços de mata! Agora bichos e sementes podem circular, e a floresta fica mais forte. É assim que a REGUA e o Projeto Ação Macacu, do Instituto Asa, restauram a mata no município. Nas estradas, o S.O.S Vida Silvestre monitora as travessias de fauna na RJ-116 para que os bichos cruzem sem ser atropelados.");
}
function alvoDesafio5(d, p) {
  if (d.id === "diario") { const c = F.cartas.filter(c => c.tipo === "especie" && !c.pego).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.z) - Math.hypot(b.x - p.x, b.y - p.z))[0]; return c ? [c.x, c.y] : null; }
  if (d.id === "corredor") { const m = F.mudaObj.filter(m => !m.plantada).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0]; return m ? [m.x, m.z] : null; }
  if (d.id === "anta" && P5.anta) return F.anta.destino;
  if (d.id === "caca") { const l = [...PG5.lacos.filter(l => !l.ok), ...PG5.gaiolas.filter(g => !g.ok)].sort((a, b) => Math.hypot(a.o.x - p.x, a.o.y - p.z) - Math.hypot(b.o.x - p.x, b.o.y - p.z))[0]; return l ? [l.o.x, l.o.y] : null; }
  if (d.id === "fiscal") return PG5.desm ? [PG5.desm.o.x, PG5.desm.o.y] : null;
  if (d.id === "queimada") { const f = fogoPerto5(p, 1e9); return f ? [f.x, f.z] : null; }
  if (d.id === "estrada") { if (E5.seguindo) return E5.seguindo.a.para; if (E5.ativo) { const b = E5.bichos.find(b => !b.ok); return b ? [b.x, b.z] : null; } return F.estrada.inicio; }
  if (d.id === "revoada") return R5.ativo ? (R5.aves.find(a => a.est === "pousada") ? [R5.aves.find(a => a.est === "pousada").x, R5.aves.find(a => a.est === "pousada").z] : F.revoada.centro) : [430, 222];
  return undefined;
}
function progresso5(d) {
  const md = G.med5 && G.med5[d.id] ? " " + MED5[G.med5[d.id]] : "";
  if (d.id === "caca") return ` (${PG5.lacos.filter(l => l.ok).length}/${PG5.lacos.length} laços, ${PG5.gaiolas.filter(g => g.ok).length}/${PG5.gaiolas.length} aves)`;
  if (d.id === "fiscal") return ` (${G.fiscais5 || 0}/2${PG5.desm ? ", alerta agora!" : ""})${md}`;
  if (d.id === "queimada") return ` (${G.apagou5 || 0}/2${PG5.fogos.length ? ", fogo agora!" : ""})${md}`;
  if (d.id === "estrada" || d.id === "revoada") { const r = progresso5b(d); return (r || "") + md; }
  return progresso5b(d);
}
function progresso5b(d) {
  if (d.id === "diario") return ` (${F.cartas.filter(c => c.tipo === "especie" && c.pego).length}/${F.diarioMeta || 15} espécies)`;
  if (d.id === "corredor") return ` (${F.mudaObj.filter(m => m.plantada).length}/${F.mudaObj.length} mudas)`;
  if (d.id === "anta" && P5.anta) return " (siga até a estrela verde)";
  if (d.id === "estrada") return ` (${E5.salvos}/${(F.estrada.animais || []).length} animais)`;
  if (d.id === "revoada") return R5.ativo ? ` (${R5.fotos}/${F.revoada.meta} fotos)` : "";
  return "";
}
function objetivo5() {
  const p = G.p;
  if (PG5.desm) return { tit: "🚨 Desmatamento ilegal!", txt: "Uma máquina está derrubando a mata. Chegue perto e chame a fiscalização antes que o tempo acabe.", alvo: [PG5.desm.o.x, PG5.desm.o.y] };
  if (PG5.fogos.length) { const f = fogoPerto5(p, 1e9); return { tit: "🔥 Queimada no corredor!", txt: "Chegue perto e aperte H para chamar a Hidrosfera, a Atmosfera ou a Litosfera. Não encoste no fogo!", alvo: [f.x, f.z] }; }
  if (P5.anta) return { tit: "A jardineira da floresta", txt: "Leve a anta até a estrela verde, na mata grande perto do Parque dos Três Picos. Evite as estradas.", alvo: F.anta.destino };
  if (!G.heroiVisivel) { const o = itensDe("presentes").filter(i => !i.ok).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.z) - Math.hypot(b.x - p.x, b.y - p.z))[0];
    return { tit: "Missão: presentes das esferas", txt: `Receba os presentes da Hidrosfera, da Atmosfera, da Litosfera e da Pirosfera, perto de Japuíba e do Soarinho (${itensDe("presentes").filter(i => i.ok).length}/4).`, alvo: o ? [o.x, o.y] : null }; }
  if (!G.heroiNoTime) return { tit: "Biosfera", txt: "Encontre a Biosfera na REGUA, no vale do Guapiaçu, onde a mata está voltando.", alvo: F.heroiPos };
  return null;
}
function missoes5() {
  const f = forca5();
  let h = medalhasTxt5() ? `<p class="missoes-tit" style="margin-top:14px">Medalhas: ${medalhasTxt5()}</p><p style="font-size:12px;margin:2px 0 6px">Ouro, prata ou bronze nos desafios com tempo e nas surpresas. Dá para tentar de novo e melhorar.</p>` : "";
  h += `<p class="missoes-tit" style="margin-top:14px">Ajudantes da Biosfera · Força da teia ${f}%${G.perda5 ? ` (−${G.perda5}% por mata perdida)` : ""}</p>`;
  for (const a of F.ajudantes || []) h += `<div class="missao${f >= a.min ? " ok" : ""}"><span class="st">${f >= a.min ? "✓" : "🔒"}</span><div><b>${esc(a.nome)}</b><span>${f >= a.min ? esc(a.poder[0].toUpperCase() + a.poder.slice(1)) + "." : `Chega com ${a.min}% de Força da teia.`}</span></div></div>`;
  return h;
}



/* ---------- capítulo 5: bichos, pessoas e plantas em 3D (low-poly, no estilo das árvores do mapa) ---------- */
const M5 = { mats: {}, vivos: [], gente: [], especies: [], fauna: [] };
function m5mat(c) { return M5.mats[c] || (M5.mats[c] = new THREE.MeshLambertMaterial({ color: c, flatShading: true })); }
function m5(g, geo, c, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) { const m = new THREE.Mesh(geo, m5mat(c)); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = true; g.add(m); return m; }
const G5 = { ico: new THREE.IcosahedronGeometry(1, 0), box: new THREE.BoxGeometry(1, 1, 1), cil: new THREE.CylinderGeometry(1, 1, 1, 6), cone: new THREE.ConeGeometry(1, 1, 6), esf: new THREE.IcosahedronGeometry(1, 1) };
// perna: grupo com pivô no quadril, para balançar ao andar
function m5perna(g, c, x, y, z, comp, esp) { const p = new THREE.Group(); p.position.set(x, y, z); m5(p, G5.cil, c, 0, -comp / 2, 0, esp, comp, esp); g.add(p); return p; }
// quadrúpede genérico: corpo, cabeça, quatro pernas e cauda
function m5quad(o) {
  const g = new THREE.Group(), L = o.comp, A = o.alt, Wd = o.larg, pe = o.pernas;
  m5(g, G5.ico, o.cor, 0, pe + A / 2, 0, L / 2, A / 2, Wd / 2);
  const cab = new THREE.Group(); cab.position.set(L / 2 + o.cab * 0.4, pe + A * 0.7, 0); g.add(cab);
  m5(cab, G5.ico, o.corCab || o.cor, 0, 0, 0, o.cab, o.cab * 0.85, o.cab * 0.8);
  if (o.focinho) m5(cab, G5.ico, o.corFoc || o.corCab || o.cor, o.cab * 0.9, -o.cab * 0.15, 0, o.focinho, o.focinho * 0.7, o.focinho * 0.7);
  if (o.orelha) for (const s of [-1, 1]) m5(cab, G5.cone, o.corOrelha || o.corCab || o.cor, -o.cab * 0.2, o.cab * 0.8, s * o.cab * 0.45, o.orelha * 0.5, o.orelha, o.orelha * 0.5);
  m5(cab, G5.ico, 0x151515, o.cab * 0.55, o.cab * 0.3, o.cab * 0.42, 0.07, 0.07, 0.07); m5(cab, G5.ico, 0x151515, o.cab * 0.55, o.cab * 0.3, -o.cab * 0.42, 0.07, 0.07, 0.07);
  const pernas = []; for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) pernas.push(m5perna(g, o.corPerna || o.cor, sx * L * 0.32, pe + 0.05, sz * Wd * 0.32, pe + 0.05, o.espPerna || 0.1));
  let cauda = null; if (o.cauda) { cauda = new THREE.Group(); cauda.position.set(-L / 2, pe + A * 0.65, 0); m5(cauda, G5.cil, o.corCauda || o.cor, -o.cauda / 2, 0, 0, o.espCauda || 0.06, o.cauda, o.espCauda || 0.06).rotation.z = Math.PI / 2 - (o.angCauda || 0.5); g.add(cauda); }
  g.userData = { pernas, cab, cauda, tipo: "quad" }; return g;
}
function m5ave(o) {
  const g = new THREE.Group(), r = o.r;
  const corpo = new THREE.Group(); g.add(corpo);
  m5(corpo, G5.ico, o.cor, 0, 0, 0, r * 1.25, r * 0.9, r * 0.85);
  m5(corpo, G5.ico, o.corCab || o.cor, r * 1.05, r * 0.55, 0, r * 0.6, r * 0.6, r * 0.6);
  if (o.peito) m5(corpo, G5.ico, o.peito, r * 0.75, r * 0.05, 0, r * 0.6, r * 0.62, r * 0.66);
  const bico = m5(corpo, G5.cone, o.corBico || 0x333333, r * 1.05 + r * 0.6 + o.bico / 2, r * 0.5, 0, r * (o.bicoEsp || 0.22), o.bico, r * (o.bicoEsp || 0.22)); bico.rotation.z = -Math.PI / 2;
  for (const s of [-1, 1]) m5(corpo, G5.ico, 0x111111, r * 1.35, r * 0.7, s * r * 0.33, r * 0.1, r * 0.1, r * 0.1);
  m5(corpo, G5.box, o.corCauda || o.corAsa || o.cor, -r * 1.4, r * 0.1, 0, r * 0.9, r * 0.12, r * 0.6);
  const asas = []; for (const s of [-1, 1]) { const a = new THREE.Group(); a.position.set(0, r * 0.35, s * r * 0.5); m5(a, G5.box, o.corAsa || o.cor, 0, 0, s * r * 0.9, r * 1.2, r * 0.1, r * 1.8); corpo.add(a); asas.push({ a, s }); }
  if (o.pernas !== false) for (const s of [-1, 1]) m5(g, G5.cil, o.corPerna || 0x7a5a2a, 0, -r * 0.9, s * r * 0.3, 0.04, r * (o.pernaComp || 0.9), 0.04);
  corpo.position.y = o.pernas === false ? 0 : r * 0.4;
  g.userData = { asas, corpo, tipo: "ave", voa: !!o.voa }; return g;
}
function m5gente(o) {
  const g = new THREE.Group(), pe = 0.95;
  const pernas = [m5perna(g, o.calca, 0, pe, 0.16, pe, 0.11), m5perna(g, o.calca, 0, pe, -0.16, pe, 0.11)];
  m5(g, G5.box, o.camisa, 0, pe + 0.42, 0, 0.36, 0.86, 0.6);
  const bracos = []; for (const s of [-1, 1]) { const b = m5perna(g, o.camisa, 0, pe + 0.8, s * 0.38, 0.78, 0.09); b.children[0].scale.y = 0.78; bracos.push(b); m5(b, G5.ico, o.pele, 0, -0.82, 0, 0.09, 0.09, 0.09); }
  const cab = new THREE.Group(); cab.position.set(0, pe + 1.12, 0); g.add(cab);
  m5(cab, G5.esf, o.pele, 0, 0, 0, 0.26, 0.3, 0.26);
  m5(cab, G5.esf, o.cabelo, -0.04, 0.1, 0, 0.27, 0.25, 0.28);
  for (const s of [-1, 1]) m5(cab, G5.ico, 0x151515, 0.24, 0.02, s * 0.09, 0.035, 0.035, 0.035);
  if (o.chapeu) { m5(cab, G5.cil, o.chapeu, 0, 0.24, 0, 0.46, 0.04, 0.46); m5(cab, G5.cil, o.chapeu, 0, 0.34, 0, 0.24, 0.2, 0.24); }
  if (o.bone) { m5(cab, G5.esf, o.bone, -0.02, 0.18, 0, 0.27, 0.15, 0.27); m5(cab, G5.box, o.bone, 0.26, 0.15, 0, 0.26, 0.04, 0.3); }
  if (o.mochila) m5(g, G5.box, o.mochila, -0.3, pe + 0.5, 0, 0.22, 0.55, 0.45);
  if (o.colete) m5(g, G5.box, o.colete, 0.02, pe + 0.5, 0, 0.38, 0.6, 0.62);
  if (o.cesto) m5(g, G5.cil, 0xb08850, 0.15, pe + 0.18, 0.45, 0.2, 0.25, 0.2);
  if (o.camera) m5(g, G5.box, 0x222222, 0.25, pe + 0.6, 0, 0.12, 0.14, 0.2);
  g.userData = { pernas, bracos, cab, tipo: "gente" }; g.scale.setScalar(o.esc || 1.05); return g;
}
// catálogo de bichos (cores aproximadas das espécies reais)
const BICHOS5 = {
  anta: () => m5quad({ comp: 1.9, alt: 0.95, larg: 0.8, pernas: 0.55, cor: 0x4a3e38, cab: 0.42, focinho: 0.26, orelha: 0.2, cauda: 0.12, espPerna: 0.12 }),
  capivara: () => m5quad({ comp: 1.2, alt: 0.7, larg: 0.62, pernas: 0.3, cor: 0x8a6a45, cab: 0.36, focinho: 0.22, orelha: 0.1, espPerna: 0.1 }),
  onca: () => m5quad({ comp: 1.6, alt: 0.62, larg: 0.5, pernas: 0.55, cor: 0xb8874c, corCab: 0xc08f52, cab: 0.3, focinho: 0.14, corFoc: 0xe8d2b0, orelha: 0.14, cauda: 0.9, angCauda: 0.9, espCauda: 0.07 }),
  tatu: () => { const g = m5quad({ comp: 0.8, alt: 0.42, larg: 0.45, pernas: 0.14, cor: 0x9a8a70, cab: 0.16, focinho: 0.16, orelha: 0.12, cauda: 0.45, espCauda: 0.05, angCauda: 0.2 }); for (let k = -2; k <= 2; k++) m5(g, G5.box, 0x7a6a55, k * 0.13, 0.36, 0, 0.04, 0.3, 0.42); return g; },
  gamba: () => m5quad({ comp: 0.7, alt: 0.36, larg: 0.32, pernas: 0.18, cor: 0x55504a, corCab: 0xe4ddd0, cab: 0.18, focinho: 0.13, corFoc: 0xf0b0a0, orelha: 0.12, corOrelha: 0x222222, cauda: 0.6, corCauda: 0xd8c8b8, angCauda: 0.1 }),
  jacare: () => { const g = m5quad({ comp: 2.0, alt: 0.3, larg: 0.6, pernas: 0.14, cor: 0x5d6b3a, cab: 0.26, focinho: 0.45, cauda: 1.4, espCauda: 0.15, angCauda: 1.5, espPerna: 0.08 }); return g; },
  lontra: () => m5quad({ comp: 1.0, alt: 0.34, larg: 0.32, pernas: 0.14, cor: 0x5a3a22, corCab: 0x6a4a30, cab: 0.2, focinho: 0.12, corFoc: 0xd8c0a0, orelha: 0.06, cauda: 0.7, espCauda: 0.09, angCauda: 1.3 }),
  macaco: () => { const g = m5quad({ comp: 0.6, alt: 0.55, larg: 0.36, pernas: 0.38, cor: 0x6a4a2a, corCab: 0xd8b890, cab: 0.22, focinho: 0.09, cauda: 0.8, angCauda: -0.6, espCauda: 0.05 }); m5(g.userData.cab, G5.esf, 0x2a1a10, -0.04, 0.14, 0, 0.2, 0.12, 0.2); return g; },
  mico: () => { const g = m5quad({ comp: 0.42, alt: 0.36, larg: 0.26, pernas: 0.24, cor: 0xe08a1e, cab: 0.18, focinho: 0.07, corFoc: 0x6a3a20, cauda: 0.7, angCauda: -0.4, espCauda: 0.045 }); m5(g.userData.cab, G5.ico, 0xf0a030, -0.06, 0, 0, 0.27, 0.27, 0.28); g.scale.setScalar(1.5); return g; },
  preguica: () => m5quad({ comp: 0.7, alt: 0.5, larg: 0.42, pernas: 0.3, cor: 0x8a7a60, corCab: 0xc8b898, cab: 0.2, focinho: 0.08, corFoc: 0x3a2a1a, espPerna: 0.08 }),
  tucano: () => m5ave({ r: 0.28, cor: 0x141414, corCab: 0x141414, peito: 0xf0c020, corBico: 0x2a2a2a, bico: 0.6, bicoEsp: 0.34, voa: true }),
  araponga: () => m5ave({ r: 0.22, cor: 0xf4f4f0, corCab: 0x2fa090, corBico: 0x222222, bico: 0.16, voa: true }),
  saira: () => m5ave({ r: 0.16, cor: 0x2fbf6f, corCab: 0x3fb0d0, peito: 0x30b8c8, corAsa: 0x1a1a1a, corBico: 0x111111, bico: 0.1, voa: true }),
  beijaflor: () => { const g = m5ave({ r: 0.12, cor: 0x1f8a5a, corCab: 0x5a3ab0, corBico: 0x111111, bico: 0.32, bicoEsp: 0.12, voa: true, pernas: false }); g.scale.setScalar(1.8); return g; },
  garca: () => m5ave({ r: 0.3, cor: 0xf8f8f8, corBico: 0xe8b820, bico: 0.4, corPerna: 0x222222, pernaComp: 3.2 }),
  martim: () => m5ave({ r: 0.16, cor: 0x3a6a8a, peito: 0xb84a20, corBico: 0x111111, bico: 0.26, voa: true }),
  gaviao: () => m5ave({ r: 0.32, cor: 0x3a3028, corCab: 0x5a4a3a, peito: 0xd8d0c0, corBico: 0x222222, bico: 0.14, voa: true }),
  morcego: () => { const g = m5ave({ r: 0.14, cor: 0x3a2e28, corAsa: 0x2a201c, corBico: 0x3a2e28, bico: 0.05, voa: true, pernas: false }); return g; },
  borboleta: () => { const g = new THREE.Group(); m5(g, G5.cil, 0x1a1a1a, 0, 0, 0, 0.03, 0.3, 0.03).rotation.z = Math.PI / 2; const asas = []; for (const s of [-1, 1]) { const a = new THREE.Group(); m5(a, G5.box, 0x2a7aff, 0, 0, s * 0.22, 0.34, 0.02, 0.42); g.add(a); asas.push({ a, s }); } g.userData = { asas, corpo: g, tipo: "ave", voa: true, borboleta: true }; g.scale.setScalar(1.6); return g; },
  jatai: () => { const g = new THREE.Group(); const asas = []; for (let k = 0; k < 6; k++) { const b = new THREE.Group(); b.position.set(Math.cos(k) * 0.6, Math.sin(k * 2) * 0.3, Math.sin(k) * 0.6); m5(b, G5.ico, 0xd8a020, 0, 0, 0, 0.09, 0.07, 0.07); m5(b, G5.box, 0xddeeff, 0, 0.07, 0, 0.12, 0.01, 0.2); g.add(b); } g.userData = { asas, corpo: g, tipo: "enxame" }; return g; },
  sapo: () => { const g = new THREE.Group(); m5(g, G5.ico, 0x8a6a2a, 0, 0.15, 0, 0.25, 0.15, 0.2); m5(g, G5.ico, 0x8a6a2a, 0.18, 0.22, 0, 0.14, 0.11, 0.16); for (const s of [-1, 1]) m5(g, G5.ico, 0x111111, 0.24, 0.3, s * 0.08, 0.04, 0.04, 0.04); g.userData = { tipo: "sapo" }; g.scale.setScalar(1.6); return g; },
  cobra: () => { const g = new THREE.Group(); for (let k = 0; k < 8; k++) m5(g, G5.ico, k % 2 ? 0x5a4a30 : 0x7a6a48, k * 0.18 - 0.6, 0.08, Math.sin(k * 0.9) * 0.18, 0.11, 0.08, 0.1); g.userData = { tipo: "cobra" }; return g; },
};
// que modelo mostrar ao lado de cada carta de espécie, de cada ajudante e de cada pessoa
const ESP_MODELO5 = { "Lontra": "lontra", "Anta": "anta", "Tatu-galinha": "tatu", "Beija-flor-de-fronte-violeta": "beijaflor", "Abelha jataí": "jatai", "Araponga": "araponga", "Tucano-de-bico-preto": "tucano",
  "Morcego-das-frutas": "morcego", "Bugio": "macaco", "Macaco-prego": "macaco", "Gambá-de-orelha-preta": "gamba", "Onça-parda": "onca", "Bicho-preguiça": "preguica", "Capivara": "capivara",
  "Jacaré-de-papo-amarelo": "jacare", "Jararaca": "cobra", "Saíra-sete-cores": "saira", "Borboleta-azul": "borboleta", "Perereca": "sapo", "Sapinho-de-folhiço": "sapo", "Sagui-de-tufo-branco": "mico" };
const GENTE5 = {
  "Agricultora familiar": { camisa: 0xd8584a, calca: 0x3a4a7a, pele: 0x8a5a3a, cabelo: 0x1a1208, chapeu: 0xd8c080, cesto: true },
  "Pescador do rio Macacu": { camisa: 0x4a8ab8, calca: 0x5a5a5a, pele: 0xc08a60, cabelo: 0x2a1a10, chapeu: 0xe0d0a0 },
  "Viveirista": { camisa: 0x3f9b4f, calca: 0x6a5a3a, pele: 0x6a4028, cabelo: 0x101010, bone: 0x2a6a3a },
  "Guarda-parque": { camisa: 0x5a6a3a, calca: 0x4a4a32, pele: 0xd0a07a, cabelo: 0x3a2a1a, bone: 0x3a4a28 },
  "Jovem monitor do ANTologia": { camisa: 0xf2c230, calca: 0x2a3a5a, pele: 0x7a4a2a, cabelo: 0x101010, mochila: 0x2a6a8a, camera: true, esc: 0.95 },
  "Professora": { camisa: 0x9a4ab0, calca: 0x2a2a3a, pele: 0xe0b090, cabelo: 0x6a3a1a, mochila: 0xe0782f },
  "Biólogo do S.O.S Vida Silvestre": { camisa: 0xf6f6f0, calca: 0x3a5a3a, pele: 0xa06a40, cabelo: 0x1a1208, colete: 0xe06a1e, bone: 0x2a5a2a },
  "Coletora de sementes": { camisa: 0xe0a040, calca: 0x5a3a2a, pele: 0x5a3420, cabelo: 0x0a0a0a, chapeu: 0xc8a870, cesto: true },
  "Morador antigo": { camisa: 0xe8e0d0, calca: 0x5a4a3a, pele: 0xc89068, cabelo: 0xe8e8e8, chapeu: 0x8a6a3a },
  "Estudante": { camisa: 0x3a7ad8, calca: 0x2a2a4a, pele: 0x8a5a38, cabelo: 0x1a1008, mochila: 0xd84a6a, esc: 0.9 },
};
function novoBicho5(tipo) { const f = BICHOS5[tipo]; return f ? f() : null; }
// um ser vivo no mapa: anda, voa ou fica parado, e só é desenhado perto da personagem e fora da névoa
function vivo5(obj, x, z, o = {}) {
  const v = { obj, x, z, x0: x, z0: z, raio: o.raio ?? 0, alt: o.alt ?? 0, vel: o.vel ?? 1.2, t: Math.random() * 10, ang: Math.random() * 6.28, alvo: null, parado: 0, olhar: o.olhar || false, sempre: o.sempre || false, voa: !!(obj.userData && obj.userData.voa && o.voar !== false) };
  obj.position.set(x, chao(x, z) + v.alt, z); obj.visible = false; cena.add(obj); M5.vivos.push(v); return v;
}
function animar5(v, dt, anda) {
  const u = v.obj.userData || {}; v.t += dt;
  if (u.pernas) { const a = anda ? Math.sin(v.t * 9) * 0.6 : 0; u.pernas.forEach((p, i) => p.rotation.z = (i % 2 ? a : -a) * (u.tipo === "gente" ? 1 : (i < 2 ? 1 : -1))); }
  if (u.bracos) u.bracos.forEach((b, i) => b.rotation.z = anda ? (i ? 1 : -1) * Math.sin(v.t * 9) * 0.5 : Math.sin(v.t * 1.5 + i) * 0.05);
  if (u.cauda) u.cauda.rotation.y = Math.sin(v.t * 3) * 0.3;
  if (u.cab && !anda && u.tipo !== "gente") u.cab.rotation.z = Math.sin(v.t * 1.3) * 0.08;
  if (u.asas) { const vo = v.voa || u.borboleta; u.asas.forEach(({ a, s }) => a.rotation.x = vo ? s * Math.sin(v.t * (u.borboleta ? 10 : 16)) * 0.8 : s * 0.15); }
  if (u.tipo === "enxame") v.obj.children.forEach((b, k) => b.position.set(Math.cos(v.t * 3 + k) * 0.6, Math.sin(v.t * 5 + k * 2) * 0.3, Math.sin(v.t * 3 + k) * 0.6));
}
function atualizarVivos5(dt, p) {
  for (const v of M5.vivos) {
    if (v.preso) continue;
    const d = Math.hypot(v.x - p.x, v.z - p.z), ve = v.sempre || (d < 110 && visto(v.x, v.z)); v.obj.visible = ve && !v.oculto; if (!v.obj.visible) continue;
    let anda = false;
    if (v.raio > 0) {
      if (!v.alvo || v.parado > 0) { v.parado -= dt; if (v.parado <= 0 && !v.alvo) { const a = Math.random() * 6.28, r = Math.random() * v.raio; v.alvo = [v.x0 + Math.cos(a) * r, v.z0 + Math.sin(a) * r]; } }
      if (v.alvo && v.parado <= 0) { const dx = v.alvo[0] - v.x, dz = v.alvo[1] - v.z, L = Math.hypot(dx, dz); if (L < 0.3) { v.alvo = null; v.parado = 1 + Math.random() * 4; } else { const s = Math.min(L, v.vel * dt); v.x += dx / L * s; v.z += dz / L * s; v.ang = Math.atan2(-dz, dx); anda = true; } }
    }
    if (v.olhar && d < 14) v.ang = Math.atan2(-(p.z - v.z), p.x - v.x);
    const y = chao(v.x, v.z) + v.alt + (v.voa ? Math.sin(v.t * 2) * 0.4 : 0);
    v.obj.position.set(v.x, y, v.z); v.obj.rotation.y = v.ang; animar5(v, dt, anda);
  }
}
// árvores e plantas de outras espécies (ipês, quaresmeira, embaúba, juçara, helicônia, bromélia) misturadas à mata do capítulo 5
const FLORA5 = { malhas: {}, max: 1400 };
function geoFlora5(tipo) {
  const partes = [], cores = [];
  const add = (geo, cor, tf) => { const q = (geo.index ? geo.toNonIndexed() : geo.clone()); tf(q); partes.push(q); const c = new THREE.Color(cor); for (let k = 0; k < q.attributes.position.count; k++) cores.push(c.r, c.g, c.b); };
  const tronco = (h, r, cor = 0x6a4a2a) => add(new THREE.CylinderGeometry(r * 0.7, r, h, 5), cor, q => q.translate(0, h / 2, 0));
  const copa = (r, y, cor, sy = 1, x = 0, z = 0) => add(new THREE.IcosahedronGeometry(r, 0), cor, q => { q.scale(1, sy, 1); q.translate(x, y, z); });
  if (tipo === "ipeAmarelo" || tipo === "ipeRosa" || tipo === "quaresmeira") { const c = { ipeAmarelo: 0xf6d21e, ipeRosa: 0xf080c0, quaresmeira: 0x8a4ac8 }[tipo]; tronco(1.4, 0.12); copa(0.85, 1.75, c, 0.8); copa(0.6, 1.5, c, 0.8, -0.5, 0.2); copa(0.55, 1.6, c, 0.8, 0.45, -0.3); }
  if (tipo === "embauba") { tronco(2.4, 0.08, 0xd8d0c0); for (let k = 0; k < 6; k++) add(new THREE.ConeGeometry(0.55, 0.12, 5), 0xb8c8b0, q => { q.rotateZ(Math.PI / 2.4); q.rotateY(k * 1.05); q.translate(Math.cos(k * 1.05) * 0.4, 2.3, -Math.sin(k * 1.05) * 0.4); }); }
  if (tipo === "jucara") { tronco(2.6, 0.06, 0x8a8070); for (let k = 0; k < 7; k++) add(new THREE.BoxGeometry(1.1, 0.04, 0.22), 0x3f8a3a, q => { q.translate(0.55, 0, 0); q.rotateZ(-0.5); q.rotateY(k * 0.9); q.translate(0, 2.6, 0); }); add(new THREE.IcosahedronGeometry(0.14, 0), 0x3a1a4a, q => q.translate(0.1, 2.3, 0.1)); }
  if (tipo === "heliconia") { for (let k = 0; k < 4; k++) add(new THREE.BoxGeometry(0.12, 0.7, 0.35), 0x3f9a4a, q => { q.translate(0, 0.35, 0); q.rotateY(k * 1.5); q.rotateZ(0.15); }); for (let k = 0; k < 3; k++) add(new THREE.ConeGeometry(0.08, 0.22, 4), 0xe0402a, q => { q.rotateZ(Math.PI / 2); q.translate(0.12, 0.6 + k * 0.12, 0); q.rotateY(k * 2); }); }
  if (tipo === "bromelia") { for (let k = 0; k < 7; k++) add(new THREE.ConeGeometry(0.07, 0.5, 3), k % 2 ? 0x4a9a4a : 0x7ab040, q => { q.translate(0, 0.25, 0); q.rotateZ(0.7); q.rotateY(k * 0.9); }); add(new THREE.ConeGeometry(0.1, 0.35, 5), 0xe04a6a, q => q.translate(0, 0.3, 0)); }
  let n = 0; for (const q of partes) n += q.attributes.position.count;
  const pa = new Float32Array(n * 3); let o = 0; for (const q of partes) { pa.set(q.attributes.position.array, o); o += q.attributes.position.array.length; }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pa, 3)); g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(cores), 3)); g.computeVertexNormals(); return g;
}
function criarFlora5() {
  for (const t of ["ipeAmarelo", "ipeRosa", "quaresmeira", "embauba", "jucara", "heliconia", "bromelia"]) {
    const m = new THREE.InstancedMesh(geoFlora5(t), new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), FLORA5.max);
    m.count = 0; m.frustumCulled = false; m.castShadow = t !== "bromelia" && t !== "heliconia"; m.receiveShadow = true; cena.add(m); FLORA5.malhas[t] = m;
  }
}
const hash5 = (x, z) => { const s = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453; return s - Math.floor(s); };
// escolhe a espécie de cada árvore do mapa (a maioria continua como mata comum)
function especieArv5(x, z) { const h = hash5(x, z); return h < 0.035 ? "ipeAmarelo" : h < 0.06 ? "ipeRosa" : h < 0.09 ? "quaresmeira" : h < 0.15 ? "embauba" : h < 0.22 ? "jucara" : null; }
function povoarFlora5(lista) {
  const cont = {}; for (const t in FLORA5.malhas) cont[t] = 0;
  const pos = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3(), mx = new THREE.Matrix4(), eixo = new THREE.Vector3(0, 1, 0);
  const por = (t, x, z, e, rot) => { const m = FLORA5.malhas[t]; if (!m || cont[t] >= FLORA5.max) return; q.setFromAxisAngle(eixo, rot); s.set(e, e, e); pos.set(x, chao(x, z) - 0.05, z); m.setMatrixAt(cont[t]++, mx.compose(pos, q, s)); };
  for (const [x, z, e, t] of lista) {
    if (t) por(t, x, z, e * 1.05, (x * 7.3 + z) % 6.28);
    const h2 = hash5(z, x); if (h2 < 0.22) por(h2 < 0.11 ? "heliconia" : "bromelia", x + 1.1, z - 0.8, 0.9 + h2 * 2, h2 * 30);
  }
  for (const t in FLORA5.malhas) { const m = FLORA5.malhas[t]; m.count = cont[t]; m.instanceMatrix.needsUpdate = true; }
}

/* ---------- capítulo 5: fauna e gente em 3D, poder da Biosfera, Travessia segura e Censo das aves ---------- */
const E5 = { ativo: false, carros: [], bichos: [], seguindo: null, salvos: 0, marca: null, estrela: null };
const R5 = { ativo: false, t: 0, fotos: 0, aves: [], marca: null, prox: 0 };
const B5 = { patches: [], arv: null, flor: null, n: 0, nf: 0, cool: 0 };
const FAUNA5 = [
  ["capivara", 352, 512, 5], ["capivara", 356, 506, 5], ["capivara", 346, 516, 5], ["capivara", 440, 178, 4], ["capivara", 444, 172, 4],
  ["garca", 424, 213, 3], ["garca", 418, 222, 3], ["garca", 431, 205, 3], ["jacare", 421, 217, 3], ["jacare", 427, 209, 2],
  ["tucano", 440, 185, 12, 7], ["tucano", 560, 232, 14, 8], ["tucano", 702, 262, 12, 7], ["araponga", 590, 246, 8, 6], ["araponga", 822, 300, 8, 6],
  ["saira", 682, 182, 6, 4], ["saira", 830, 262, 6, 4], ["saira", 622, 302, 6, 4], ["gaviao", 600, 352, 22, 13], ["gaviao", 850, 232, 20, 12],
  ["borboleta", 562, 160, 4, 1.4], ["borboleta", 548, 340, 4, 1.4], ["borboleta", 506, 462, 4, 1.4], ["borboleta", 640, 502, 4, 1.4], ["borboleta", 782, 420, 4, 1.4], ["borboleta", 462, 690, 4, 1.4],
  ["mico", 650, 705, 4], ["mico", 660, 712, 4], ["mico", 642, 720, 4], ["mico", 655, 698, 4], ["macaco", 668, 258, 4], ["macaco", 672, 264, 4], ["macaco", 860, 302, 5], ["macaco", 846, 458, 5],
  ["anta", 470, 170, 7], ["anta", 482, 160, 7], ["onca", 800, 190, 7], ["gamba", 608, 628, 3], ["gamba", 500, 700, 3], ["tatu", 370, 300, 4], ["tatu", 560, 420, 4],
  ["preguica", 768, 286, 0, 3], ["beijaflor", 548, 346, 1.5, 1.3], ["beijaflor", 553, 338, 1.5, 1.3], ["beijaflor", 702, 412, 1.5, 1.3], ["lontra", 642, 502, 3], ["lontra", 630, 540, 3],
  ["martim", 432, 200, 3, 2], ["martim", 646, 506, 3, 2], ["sapo", 344, 220, 1.5], ["sapo", 426, 216, 1.5],
];
function criarExtras5() {
  criarFlora5();
  // ajudantes da Biosfera: modelos 3D no lugar das figurinhas
  P5.vb = {};
  for (const a of F.ajudantes || []) { const o = novoBicho5(a.id) || novoBicho5("tatu"); if (a.id === "anta") o.scale.setScalar(1.1); o.visible = false; cena.add(o); P5.bichos[a.id] = o; P5.vb[a.id] = { obj: o, t: 0, voa: !!(o.userData && o.userData.voa) }; }
  // bichos ao lado das cartas de espécie
  for (const c of F.cartas) if (c.tipo === "especie" && ESP_MODELO5[c.titulo]) { const o = novoBicho5(ESP_MODELO5[c.titulo]); const voa = o.userData && o.userData.voa; vivo5(o, c.x + 2.2, c.y + 1.2, { raio: voa ? 0 : 2, alt: voa ? 1.6 : 0, vel: 0.8 }); }
  // gente da teia: uma pessoa ao lado de cada conversa
  for (const g of F.gente || []) { const o = m5gente(GENTE5[g.titulo] || { camisa: 0x888888, calca: 0x444444, pele: 0xc08a60, cabelo: 0x222222 }); vivo5(o, g.x + 1.7, g.y + 0.9, { olhar: true }); }
  // fauna espalhada pelo mapa
  for (const [t, x, z, raio = 0, alt = 0] of FAUNA5) { const o = novoBicho5(t); if (!o) continue; vivo5(o, x, z, { raio, alt, vel: t === "anta" || t === "capivara" ? 0.9 : t === "tatu" || t === "gamba" ? 1.4 : 2.2 }); }
  // ao longo da descida de canoa
  const cv = surp5("canoa"); if (cv) cv.vistas.forEach((v, k) => { const tipo = ["garca", "martim", "capivara", "jacare", "garca"][k] || "garca", q = cv.traj[Math.min(cv.traj.length - 1, Math.round(v.f * (cv.traj.length - 1)))]; vivo5(novoBicho5(tipo), q[0] + 3, q[1] + 1.5, { raio: 0 }); });
  // Travessia segura e Censo das aves: marcadores de início
  if (F.estrada) { E5.marca = fixar(sprite(iconeMarca("#e0782f", "!"), 3), F.estrada.inicio[0], F.estrada.inicio[1], 0.2); cena.add(E5.marca); }
  if (F.revoada) { R5.marca = fixar(sprite(iconeMarca("#2f6fa3", "!"), 3), 430, 222, 0.2); cena.add(R5.marca); }
  // poder da Biosfera: a mata que brota
  B5.arv = new THREE.InstancedMesh(tGeoArv, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), 900); B5.arv.count = 0; B5.arv.frustumCulled = false; B5.arv.castShadow = true; cena.add(B5.arv);
  B5.flor = new THREE.InstancedMesh(geoFlora5("bromelia"), new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), 600); B5.flor.count = 0; B5.flor.frustumCulled = false; cena.add(B5.flor);
  const t = document.createElement("div"); t.id = "tempo5"; t.className = "oculto"; document.body.appendChild(t);
  criarPerigos5();
  for (const j of F.jequitiba || []) { const g = jequitiba5(); fixar(g, j.arvore[0], j.arvore[1], -0.3); cena.add(g); P5.jequitiba = g; }
}
// o jequitibá-rosa milenar: emergente, bem acima das outras copas (as árvores comuns do mapa têm uns 2 de altura)
function jequitiba5() {
  const g = new THREE.Group(), tronco = 0x8a7462, folha = [0x2f6a2a, 0x3a7a30, 0x46863a, 0x2a5e26];
  m5(g, G5.cil, tronco, 0, 6, 0, 0.75, 12, 0.75); m5(g, G5.cil, tronco, 0, 0.9, 0, 1.25, 1.8, 1.25);
  for (let k = 0; k < 6; k++) { const a = k / 6 * 6.28, r = m5(g, G5.cone, tronco, Math.cos(a) * 1.1, 0.8, Math.sin(a) * 1.1, 0.5, 1.8, 0.25); r.rotation.y = -a; r.rotation.z = Math.cos(a) * 0.5; r.rotation.x = -Math.sin(a) * 0.5; }
  for (const [x, z, ry] of [[1.4, 0.3, 0.6], [-1.2, 0.8, 2.3], [0.2, -1.4, 4.1]]) { const b = m5(g, G5.cil, tronco, x * 0.6, 10.6, z * 0.6, 0.22, 3.2, 0.22); b.rotation.z = x * 0.35; b.rotation.x = -z * 0.35; }
  const copas = [[0, 13.2, 0, 3.6, 1.9], [2.6, 12.4, 1.0, 2.6, 1.5], [-2.4, 12.6, -0.8, 2.7, 1.5], [0.8, 12.2, -2.4, 2.4, 1.4], [-1.0, 12.3, 2.4, 2.4, 1.4], [0.3, 14.6, 0.4, 2.2, 1.3]];
  copas.forEach(([x, y, z, r, sy], i) => m5(g, G5.ico, folha[i % 4], x, y, z, r, sy, r));
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); g.userData.base = 0; return g;
}
/* ----- poder da Biosfera ----- */
function chaoVerde5(x, z, r) {
  const N = 10, P = [], I = [], cor = new THREE.Color(0x4f9a3a);
  for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) { const a = (i / N - 0.5) * 2 * r, b = (j / N - 0.5) * 2 * r; P.push(x + a, chao(x + a, z + b) + 0.08, z + b); }
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const k = i * (N + 1) + j; const c1 = [(i + 0.5) / N - 0.5, (j + 0.5) / N - 0.5]; if (Math.hypot(...c1) > 0.5) continue; I.push(k, k + 1, k + N + 1, k + 1, k + N + 2, k + N + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: cor, transparent: true, opacity: 0, polygonOffset: true, polygonOffsetFactor: -3, depthWrite: false })); m.renderOrder = 2; cena.add(m); return m;
}
function brotar5(x, z, silencio) {
  if (B5.patches.length >= 120) { const v = B5.patches.shift(); cena.remove(v.chao); }
  const arvs = []; for (let k = 0; k < 6; k++) { const a = k / 6 * 6.28 + Math.random(), r = 0.6 + Math.random() * 2.2; if (B5.n < 900) arvs.push({ i: B5.n++, x: x + Math.cos(a) * r, z: z + Math.sin(a) * r, e: 0.7 + Math.random() * 0.5 }); }
  const flores = []; for (let k = 0; k < 4; k++) { const a = Math.random() * 6.28, r = Math.random() * 2.8; if (B5.nf < 600) flores.push({ i: B5.nf++, x: x + Math.cos(a) * r, z: z + Math.sin(a) * r, e: 0.8 + Math.random() * 0.6 }); }
  B5.patches.push({ x, z, t: 0, chao: chaoVerde5(x, z, 3.4), arvs, flores });
  B5.arv.count = B5.n; B5.flor.count = B5.nf; G.pontos += 15; som("item");
  if (!silencio && !G.brotouAviso) { G.brotouAviso = true; aviso("Poder da Biosfera: a mata brota onde você passa! Use nos pontos do corredor verde para ligar os pedaços de mata.", 5); }
}
function atualizarBrotos5(dt) {
  B5.cool = Math.max(0, B5.cool - dt);
  const pos = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3(), mx = new THREE.Matrix4(), eixo = new THREE.Vector3(0, 1, 0); let mudou = false;
  for (const p of B5.patches) { if (p.t >= 1.6) continue; p.t += dt; mudou = true; const k = Math.min(1, p.t / 1.4), e = 1 - Math.pow(1 - k, 3);
    p.chao.material.opacity = 0.75 * k;
    for (const a of p.arvs) { q.setFromAxisAngle(eixo, a.x * 3); s.setScalar(Math.max(0.01, a.e * e)); pos.set(a.x, chao(a.x, a.z) - 0.05, a.z); B5.arv.setMatrixAt(a.i, mx.compose(pos, q, s)); B5.arv.setColorAt(a.i, corTmp.setHex([0x3f8a3a, 0x4f9a40, 0x2f7a32, 0x5aa048][a.i % 4])); }
    for (const f of p.flores) { q.setFromAxisAngle(eixo, f.z * 2); s.setScalar(Math.max(0.01, f.e * e)); pos.set(f.x, chao(f.x, f.z) - 0.02, f.z); B5.flor.setMatrixAt(f.i, mx.compose(pos, q, s)); }
  }
  if (mudou) { B5.arv.instanceMatrix.needsUpdate = true; if (B5.arv.instanceColor) B5.arv.instanceColor.needsUpdate = true; B5.flor.instanceMatrix.needsUpdate = true; }
}
/* ----- Travessia segura (RJ-116) ----- */
function pontoPista5(d) {
  const P = F.estrada.pista; if (!E5.L) { E5.L = [0]; for (let i = 1; i < P.length; i++) E5.L.push(E5.L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); }
  const L = E5.L, tot = L[L.length - 1]; d = ((d % tot) + tot) % tot; let i = 1; while (i < L.length - 1 && L[i] < d) i++;
  const t = (d - L[i - 1]) / Math.max(0.001, L[i] - L[i - 1]), a = P[i - 1], b = P[i], dx = b[0] - a[0], dz = b[1] - a[1], m = Math.hypot(dx, dz) || 1;
  return { x: a[0] + dx * t, z: a[1] + dz * t, tx: dx / m, tz: dz / m, tot };
}
function carro5(cor) {
  const g = new THREE.Group(); m5(g, G5.box, cor, 0, 0.45, 0, 2.2, 0.55, 1.05); m5(g, G5.box, 0x9ab8d0, -0.1, 0.88, 0, 1.2, 0.4, 0.95);
  for (const [x, z] of [[0.7, 0.5], [0.7, -0.5], [-0.7, 0.5], [-0.7, -0.5]]) m5(g, G5.cil, 0x1a1a1a, x, 0.22, z, 0.22, 0.12, 0.22).rotation.x = Math.PI / 2;
  cena.add(g); return g;
}
function iniciarEstrada5() {
  if (E5.ativo) return; E5.ativo = true; E5.seguindo = null;
  if (!E5.carros.length) { const cores = [0xd8402a, 0x2a6ad8, 0xf2c230, 0xf6f6f0, 0x3a3a3a]; for (let k = 0; k < 5; k++) E5.carros.push({ obj: carro5(cores[k]), d: k * 17, dir: k % 2 ? -1 : 1, vel: 10 + (k % 3) * 2.2 }); }
  for (const c of E5.carros) c.obj.visible = true;
  if (!E5.bichos.length) for (const a of F.estrada.animais) { const o = novoBicho5(a.tipo); o.scale.multiplyScalar(1.15); cena.add(o); const est = fixar(sprite(iconeMarca("#3f9b4f", "★"), 2.4), a.para[0], a.para[1], 0.2); cena.add(est); E5.bichos.push({ a, obj: o, x: a.de[0], z: a.de[1], ok: false, t: 0, est }); }
  for (const b of E5.bichos) { b.obj.visible = !b.ok; b.est.visible = !b.ok; }
  aviso("Travessia segura! Chegue perto de um animal, aperte a AÇÃO e guie-o até a estrela verde do outro lado. Cuidado com os carros!", 6);
}
function pararEstrada5(msg) { E5.ativo = false; for (const c of E5.carros) c.obj.visible = false; for (const b of E5.bichos) { if (!b.ok) { b.x = b.a.de[0]; b.z = b.a.de[1]; } b.obj.visible = false; b.est.visible = false; } E5.seguindo = null; if (msg) aviso(msg, 4); }
function atualizarEstrada5(dt, p) {
  if (E5.marca) { E5.marca.visible = !DES("estrada").feito && !E5.ativo; E5.marca.position.y = chao(F.estrada.inicio[0], F.estrada.inicio[1]) + 0.2 + Math.sin(G.t * 3) * 0.3; }
  if (!E5.ativo) return;
  if (Math.hypot(p.x - F.estrada.inicio[0], p.z - F.estrada.inicio[1]) > 75) return pararEstrada5("Você se afastou da RJ-116. Volte ao ponto de exclamação laranja para continuar a Travessia segura.");
  for (const c of E5.carros) {
    c.d += c.vel * dt * c.dir; const q = pontoPista5(c.d), off = 1.4 * c.dir, x = q.x - q.tz * off, z = q.z + q.tx * off;
    c.obj.position.set(x, chao(x, z) + 0.05, z); c.obj.rotation.y = Math.atan2(-q.tz * c.dir, q.tx * c.dir); c.x = x; c.z = z;
    if (Math.hypot(x - p.x, z - p.z) < 1.8 && p.inv <= 0) { E5.batidas = (E5.batidas || 0) + 1; machucar("Cuidado! Os carros passam rápido na RJ-116. Atravesse quando a pista estiver livre."); if (E5.seguindo) { const b = E5.seguindo; b.x = b.a.de[0]; b.z = b.a.de[1]; E5.seguindo = null; aviso(`O ${b.a.nome.toLowerCase()} se assustou e voltou para a mata. Tente de novo!`, 3); } }
    for (const b of E5.bichos) if (b === E5.seguindo && Math.hypot(x - b.x, z - b.z) < 1.5) { b.x = b.a.de[0]; b.z = b.a.de[1]; E5.seguindo = null; aviso(`Ufa! O carro quase pegou o ${b.a.nome.toLowerCase()}. Ele voltou para a mata: tente de novo.`, 3.5); }
  }
  for (const b of E5.bichos) {
    if (b.ok) continue; b.t += dt; let anda = false;
    if (b === E5.seguindo) { const alvo = G.rastro[Math.max(0, G.rastro.length - 10)] || [p.x, p.z], dx = alvo[0] - b.x, dz = alvo[1] - b.z, d = Math.hypot(dx, dz); if (d > 1.2) { const v = Math.min(d, 9 * dt) / d; b.x += dx * v; b.z += dz * v; b.obj.rotation.y = Math.atan2(-dz, dx); anda = true; } }
    b.obj.position.set(b.x, chao(b.x, b.z), b.z); animar5(b, dt, anda); b.est.position.y = chao(b.a.para[0], b.a.para[1]) + 0.2 + Math.sin(G.t * 3) * 0.3;
    if (b === E5.seguindo && Math.hypot(b.x - b.a.para[0], b.z - b.a.para[1]) < 3) {
      b.ok = true; E5.seguindo = null; E5.salvos++; b.est.visible = false; G.pontos += 150; som("desafio");
      const v = vivo5(b.obj, b.x, b.z, { raio: 3 }); v.obj.visible = true; G.desafios.estrada.n = E5.salvos;
      if (E5.salvos >= E5.bichos.length) { pararEstrada5(); concluirDesafio("estrada", F.fim.estrada); const bt = E5.batidas || 0; medalha5("estrada", bt === 0 ? "ouro" : bt === 1 ? "prata" : "bronze", bt === 0 ? "sem nenhum susto" : `${bt} susto${bt > 1 ? "s" : ""} com carros`); }
      else aviso(`${b.a.nome} atravessou em segurança! Faltam ${E5.bichos.length - E5.salvos}.`, 3);
    }
  }
}
/* ----- Censo das aves (alagados da REGUA) ----- */
function iniciarRevoada5() {
  if (R5.ativo) return; R5.ativo = true; R5.t = F.revoada.tempo; R5.fotos = 0; R5.prox = 0.5;
  if (!R5.aves.length) for (const t of F.revoada.aves) { const o = novoBicho5(t); o.scale.multiplyScalar(1.3); o.visible = false; cena.add(o); const anel = sprite(iconeMarca("#2f6fa3", "📷"), 1.8); anel.visible = false; cena.add(anel); R5.aves.push({ tipo: t, obj: o, anel, est: "livre", t: 0 }); }
  for (const a of R5.aves) { a.est = "livre"; a.obj.visible = false; a.anel.visible = false; }
  $("tempo5").classList.remove("oculto"); aviso(`Censo das aves! Fotografe ${F.revoada.meta} aves que pousarem nos alagados antes que elas voem. Chegue perto e aperte a AÇÃO.`, 6);
}
function pararRevoada5(msg) { R5.ativo = false; $("tempo5").classList.add("oculto"); for (const a of R5.aves) { a.obj.visible = false; a.anel.visible = false; a.est = "livre"; } if (msg) aviso(msg, 5); }
const NOME_AVE5 = { garca: "a garça", martim: "o martim-pescador", saira: "a saíra-sete-cores", tucano: "o tucano", araponga: "a araponga", gaviao: "o gavião" };
function atualizarRevoada5(dt, p) {
  if (R5.marca) { R5.marca.visible = !DES("revoada").feito && !R5.ativo; R5.marca.position.y = chao(430, 222) + 0.2 + Math.sin(G.t * 3) * 0.3; }
  if (!R5.ativo) return;
  if (modo === "jogo") R5.t -= dt; $("tempo5").textContent = `📷 ${R5.fotos}/${F.revoada.meta} · ⏱ ${Math.max(0, Math.ceil(R5.t))} s`;
  if (R5.t <= 0) return pararRevoada5(`O tempo acabou: ${R5.fotos} de ${F.revoada.meta} aves. Volte ao ponto azul nos alagados para tentar de novo!`);
  const c = F.revoada.centro; R5.prox -= dt;
  if (R5.prox <= 0 && R5.aves.filter(a => a.est === "pousada").length < 3) { const a = R5.aves.find(a => a.est === "livre"); if (a) { const ang = Math.random() * 6.28, r = 4 + Math.random() * F.revoada.raio; a.x = c[0] + Math.cos(ang) * r; a.z = c[1] + Math.sin(ang) * r; a.est = "chegando"; a.t = 0; a.obj.visible = true; } R5.prox = 2.5 + Math.random() * 2; }
  for (const a of R5.aves) {
    if (a.est === "livre") continue; a.t += dt; const y0 = chao(a.x, a.z);
    if (a.est === "chegando") { const k = Math.min(1, a.t / 1.5); a.obj.position.set(a.x - (1 - k) * 12, y0 + (1 - k) * 10, a.z); a.voa = true; if (k >= 1) { a.est = "pousada"; a.t = 0; a.anel.visible = true; } }
    else if (a.est === "pousada") { a.obj.position.set(a.x, y0, a.z); a.voa = false; a.anel.position.set(a.x, y0 + 2.6 + Math.sin(G.t * 4) * 0.2, a.z); if (a.t > 8) { a.est = "voando"; a.t = 0; a.anel.visible = false; } }
    else if (a.est === "voando") { a.obj.position.set(a.x + a.t * 10, y0 + a.t * 8, a.z); a.voa = true; if (a.t > 1.6) { a.est = "livre"; a.obj.visible = false; } }
    a.obj.rotation.y = a.est === "pousada" ? Math.atan2(-(p.z - a.z), p.x - a.x) : 0; animar5(a, dt, false);
  }
}
/* ----- contexto e ação ----- */
function contexto5(p) {
  if (voando() || emSurpresa()) return null;
  const cp = contextoPerigo5(p); if (cp) return cp;
  if (R5.ativo) { const a = R5.aves.filter(a => a.est === "pousada").sort((u, v) => Math.hypot(u.x - p.x, u.z - p.z) - Math.hypot(v.x - p.x, v.z - p.z))[0]; if (a && Math.hypot(a.x - p.x, a.z - p.z) < 3.5) return { tipo: "foto5", alvo: a, txt: `Fotografar ${NOME_AVE5[a.tipo] || "a ave"}`, rotulo: "Foto" }; }
  else if (F.revoada && !DES("revoada").feito && Math.hypot(430 - p.x, 222 - p.z) < 5) return { tipo: "revoada5", txt: "Começar o Censo das aves", rotulo: "Censo" };
  if (E5.ativo) { if (!E5.seguindo) { const b = E5.bichos.find(b => !b.ok && Math.hypot(b.x - p.x, b.z - p.z) < 2.8); if (b) return { tipo: "guiar5", alvo: b, txt: `Guiar o ${b.a.nome.toLowerCase()} até a estrela`, rotulo: "Guiar" }; } }
  else if (F.estrada && !DES("estrada").feito && Math.hypot(F.estrada.inicio[0] - p.x, F.estrada.inicio[1] - p.z) < 5) return { tipo: "estrada5", txt: "Começar a Travessia segura", rotulo: "Começar" };
  return null;
}
function acao5(c) {
  if (acaoPerigo5(c)) return true;
  if (c.tipo === "estrada5") { iniciarEstrada5(); return true; }
  if (c.tipo === "guiar5") { E5.seguindo = c.alvo; som("item"); aviso(`O ${c.alvo.a.nome.toLowerCase()} está seguindo você. Olhe para os dois lados antes de atravessar!`, 3); return true; }
  if (c.tipo === "revoada5") { iniciarRevoada5(); return true; }
  if (c.tipo === "foto5") { const a = c.alvo; a.est = "voando"; a.t = 0; a.anel.visible = false; R5.fotos++; G.pontos += 60; som("item");
    const fl = $("flash5"); fl.classList.remove("oculto"); fl.style.animation = "none"; void fl.offsetWidth; fl.style.animation = ""; setTimeout(() => fl.classList.add("oculto"), 600);
    G.desafios.revoada.n = R5.fotos;
    if (R5.fotos >= F.revoada.meta) { const sob = Math.ceil(R5.t); pararRevoada5(); concluirDesafio("revoada", F.fim.revoada); medalha5("revoada", sob >= 45 ? "ouro" : sob >= 20 ? "prata" : "bronze", `${sob} s de sobra`); } else aviso(`Foto de ${NOME_AVE5[a.tipo] || "uma ave"}! ${R5.fotos}/${F.revoada.meta}.`, 2); return true; }
  if (c.tipo === "brotar") { if (B5.cool > 0) return true; B5.cool = 0.7; const [wx, wz] = dirMundo(G.p); brotar5(G.p.x + (wx || 0) * 2.5, G.p.z + (wz || 0) * 2.5); G.p.jato = true; setTimeout(() => { if (G && G.p) G.p.jato = false; }, 400); return true; }
  return false;
}
function atualizarExtras5(dt, p) {
  atualizarVivos5(dt, p); atualizarBrotos5(dt); atualizarEstrada5(dt, p); atualizarRevoada5(dt, p); atualizarPerigos5(dt, p); atualizarFuga5(dt);
  for (const id in P5.vb || {}) { const v = P5.vb[id]; if (v.obj.visible) animar5(v, dt, true); }
}

/* ---------- capítulo 5: perigos (caça e tráfico, jararacas, desmatamento ilegal, queimadas) e medalhas ---------- */
const PG5 = { lacos: [], gaiolas: [], cobras: [], desm: null, fogos: [], cortadas: new Set(), tocos: null, nt: 0, proxDesm: 150, proxFogo: 0, eventosFogo: 0, avisoCobra: false };
const MED5 = { ouro: "🥇", prata: "🥈", bronze: "🥉" }, MED5_PTS = { ouro: 300, prata: 150, bronze: 50 }, MED5_NOME = { ouro: "ouro", prata: "prata", bronze: "bronze" };
function medalha5(id, nivel, detalhe) {
  G.med5 = G.med5 || {}; const ordem = ["bronze", "prata", "ouro"];
  if (G.med5[id] && ordem.indexOf(G.med5[id]) >= ordem.indexOf(nivel)) return;
  G.med5[id] = nivel; G.pontos += MED5_PTS[nivel]; som("desafio");
  aviso(`${MED5[nivel]} Medalha de ${MED5_NOME[nivel]}${detalhe ? ` (${detalhe})` : ""}! +${MED5_PTS[nivel]} pontos.`, 4);
}
function medalhasTxt5() { const m = G.med5 || {}, n = k => Object.values(m).filter(v => v === k).length; return Object.keys(m).length ? `${MED5.ouro} ${n("ouro")} · ${MED5.prata} ${n("prata")} · ${MED5.bronze} ${n("bronze")}` : ""; }
function texChama5() { return canvasTex(64, 96, (c) => { const g = c.createLinearGradient(0, 96, 0, 0); g.addColorStop(0, "#d8301a"); g.addColorStop(0.5, "#f08a1a"); g.addColorStop(1, "#f6d23a"); c.fillStyle = g; c.beginPath(); c.moveTo(32, 2); c.bezierCurveTo(62, 40, 58, 94, 32, 94); c.bezierCurveTo(6, 94, 2, 40, 32, 2); c.fill(); c.fillStyle = "rgba(255,245,200,.8)"; c.beginPath(); c.ellipse(32, 70, 10, 18, 0, 0, 7); c.fill(); }); }
function modeloLaco5() { const g = new THREE.Group(); const t = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.05, 5, 12), m5mat(0xb89a6a)); t.rotation.x = Math.PI / 2; t.position.y = 0.06; g.add(t); m5(g, G5.cil, 0x6a4a2a, 0.5, 0.45, 0, 0.05, 0.9, 0.05); const c = m5(g, G5.cil, 0xb89a6a, 0.25, 0.75, 0, 0.02, 0.6, 0.02); c.rotation.z = 1.0; return g; }
function modeloGaiola5(ave) {
  const g = new THREE.Group(); m5(g, G5.box, 0x6a4a2a, 0, 0.05, 0, 0.9, 0.1, 0.9); m5(g, G5.box, 0x6a4a2a, 0, 1.15, 0, 0.9, 0.08, 0.9);
  for (let k = 0; k < 8; k++) { const a = k / 8 * 6.28; m5(g, G5.cil, 0x9a9a9a, Math.cos(a) * 0.42, 0.6, Math.sin(a) * 0.42, 0.02, 1.1, 0.02); }
  const b = novoBicho5(ave); b.scale.multiplyScalar(0.9); b.position.y = 0.15; g.add(b); g.userData.ave = b; return g;
}
function trator5() {
  const g = new THREE.Group(); m5(g, G5.box, 0xe0b020, 0, 0.8, 0, 2.0, 0.8, 1.2); m5(g, G5.box, 0x3a3a3a, -0.4, 1.55, 0, 0.9, 0.75, 1.0);
  for (const [x, r] of [[0.65, 0.42], [-0.65, 0.6]]) for (const z of [0.65, -0.65]) m5(g, G5.cil, 0x1a1a1a, x, r, z, r, 0.3, r).rotation.x = Math.PI / 2;
  m5(g, G5.box, 0x9a9a9a, 1.25, 0.55, 0, 0.3, 0.6, 1.4); return g;
}
function criarPerigos5() {
  const P = F.perigos; if (!P) return;
  for (const o of P.lacos) { const m = modeloLaco5(); fixar(m, o.x, o.y, 0); cena.add(m); PG5.lacos.push({ o, m, ok: false }); }
  for (const o of P.gaiolas) { const m = modeloGaiola5(o.ave); fixar(m, o.x, o.y, 0); cena.add(m); PG5.gaiolas.push({ o, m, ok: false }); }
  for (const o of P.cobras) { const v = vivo5(novoBicho5("cobra"), o.x, o.y, { raio: 2.5, vel: 0.5 }); PG5.cobras.push({ o, v, cool: 0 }); }
  PG5.texFogo = texChama5();
  PG5.tocos = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.12, 0.16, 0.35, 5), m5mat(0x7a5a3a), 400); PG5.tocos.count = 0; PG5.tocos.frustumCulled = false; cena.add(PG5.tocos);
  const a = document.createElement("div"); a.id = "alerta5"; a.className = "oculto"; document.body.appendChild(a);
}
function reiniciarPerigos5() {
  PG5.proxDesm = 150 + Math.random() * 60; PG5.proxFogo = 0; PG5.eventosFogo = 0;
  if (PG5.desm) fimDesm5(false, true); for (const f of PG5.fogos) cena.remove(f.spr); PG5.fogos = [];
  const al = $("alerta5"); if (al) al.classList.add("oculto");
}
/* ----- laços, gaiolas e jararacas ----- */
function checarCaca5() {
  const nl = PG5.lacos.filter(l => l.ok).length, ng = PG5.gaiolas.filter(g => g.ok).length, d = G.desafios.caca; if (!d) return;
  d.n = nl + ng; if (!d.feito && nl >= PG5.lacos.length && ng >= PG5.gaiolas.length) concluirDesafio("caca", F.fim.caca);
}
function atualizarPerigos5(dt, p) {
  const t = G.t;
  for (const l of PG5.lacos) { if (l.ok) continue; const d = Math.hypot(l.o.x - p.x, l.o.y - p.z); l.m.visible = d < 16 && visto(l.o.x, l.o.y);
    if (d < 0.9 && p.pulo <= 0 && !voando()) { l.ok = true; l.m.visible = false; machucar("Você pisou num laço de caça (−1 vida)! Os laços ferem e matam os animais da mata. Olhe o chão e desarme os outros com a AÇÃO."); checarCaca5(); } }
  for (const g of PG5.gaiolas) { if (g.ok) continue; g.m.visible = Math.hypot(g.o.x - p.x, g.o.y - p.z) < 60 && visto(g.o.x, g.o.y); const a = g.m.userData.ave; if (a) a.position.y = 0.15 + Math.abs(Math.sin(t * 4)) * 0.08; }
  for (const c of PG5.cobras) { c.cool = Math.max(0, c.cool - dt); const d = Math.hypot(c.v.x - p.x, c.v.z - p.z);
    if (d < 7 && !PG5.avisoCobra) { PG5.avisoCobra = true; aviso("🐍 Jararaca na trilha! Não mexa com ela: desvie ou pule (Espaço) e mantenha distância.", 4); }
    if (d < 1.0 && p.pulo <= 0 && c.cool <= 0 && !voando()) { c.cool = 3; machucar("Jararaca! Ela se defendeu (−1 vida). Mantenha distância de cobras: o certo é se afastar e avisar os Bombeiros (193) se ela estiver perto das casas."); } }
  atualizarDesm5(dt, p); atualizarFogo5(dt, p);
}
/* ----- desmatamento ilegal ----- */
function arvoresPerto5(x, z, r) { const out = []; for (const a of D.arv) if (Math.abs(a[0] - x) < r && Math.abs(a[1] - z) < r && Math.hypot(a[0] - x, a[1] - z) < r) out.push(a); return out; }
function cortar5(a) { if (PG5.cortadas.has(a)) return; PG5.cortadas.add(a); if (PG5.tocos.count < 400) { const m = new THREE.Matrix4().makeTranslation(a[0], chao(a[0], a[1]) + 0.1, a[1]); PG5.tocos.setMatrixAt(PG5.tocos.count++, m); PG5.tocos.instanceMatrix.needsUpdate = true; } }
function iniciarDesm5() {
  const lugares = F.perigos.desmate, o = lugares[Math.floor(Math.random() * lugares.length)];
  const tr = trator5(); fixar(tr, o.x + 2, o.y, 0); cena.add(tr);
  PG5.desm = { o, tr, t: 45, arv: arvoresPerto5(o.x, o.y, 9).sort((a, b) => Math.hypot(a[0] - o.x, a[1] - o.y) - Math.hypot(b[0] - o.x, b[1] - o.y)), k: 0, corte: 0 };
  revelar(o.x, o.y, 14); som("dano");
  aviso("🚨 Alerta de desmatamento ilegal! Uma máquina está derrubando a mata. Siga a seta e chame a fiscalização antes que o tempo acabe!", 6);
}
function fimDesm5(ok, silencio) {
  const e = PG5.desm; if (!e) return; PG5.desm = null; $("alerta5").classList.add("oculto");
  if (silencio) { cena.remove(e.tr); return; }
  if (ok) {
    const gp = m5gente(GENTE5["Guarda-parque"]); vivo5(gp, e.o.x + 3.5, e.o.y + 1.5, { olhar: true });
    setTimeout(() => cena.remove(e.tr), 2500); G.pontos += 200; G.fiscais5 = (G.fiscais5 || 0) + 1; const d = G.desafios.fiscal; d.n = G.fiscais5;
    medalha5("fiscal", e.t >= 30 ? "ouro" : e.t >= 15 ? "prata" : "bronze", `chegou com ${Math.ceil(e.t)} s de sobra`);
    if (!d.feito && G.fiscais5 >= 2) concluirDesafio("fiscal", F.fim.fiscal); else aviso("A fiscalização chegou e parou a derrubada! A mata ficou de pé.", 4);
  } else {
    for (const a of e.arv) cortar5(a); povoar(G.p.x, G.p.z); cena.remove(e.tr); G.perda5 = Math.min(15, (G.perda5 || 0) + 5);
    aviso("A mata foi derrubada antes da fiscalização chegar (−5% na Força da teia). Faça a mata brotar de novo com a Biosfera e fique atento ao próximo alerta!", 6);
  }
  PG5.proxDesm = 200 + Math.random() * 100;
}
function atualizarDesm5(dt, p) {
  const d = G.desafios.fiscal; if (!d) return;
  if (!PG5.desm) { if (d.feito || !G.heroiNoTime || modo !== "jogo" || emSurpresa()) return; PG5.proxDesm -= dt; if (PG5.proxDesm <= 0) iniciarDesm5(); return; }
  const e = PG5.desm; if (modo === "jogo") e.t -= dt;
  const al = $("alerta5"); al.classList.remove("oculto"); al.textContent = `🚨 Desmatamento ilegal · ${Math.max(0, Math.ceil(e.t))} s · ${Math.round(Math.hypot(e.o.x - p.x, e.o.y - p.z) * 40.5 / 100) / 10} km`;
  e.tr.rotation.y = Math.sin(G.t * 2) * 0.2;
  e.corte += dt; if (e.corte > 45 / Math.max(1, e.arv.length) && e.k < e.arv.length) { e.corte = 0; cortar5(e.arv[e.k++]); if (e.k % 4 === 0) povoar(p.x, p.z); }
  if (e.t <= 0) fimDesm5(false);
}
/* ----- queimadas no corredor ----- */
function novoFogo5(x, z) { const s = sprite(PG5.texFogo, 2.6); s.center.set(0.5, 0); s.position.set(x, chao(x, z), z); cena.add(s); const f = { x, z, spr: s, t: 0, prox: 6 + Math.random() * 3 }; PG5.fogos.push(f); return f; }
function fogoPerto5(p, r) { let b = null, bd = r; for (const f of PG5.fogos) { const d = Math.hypot(f.x - p.x, f.z - p.z); if (d < bd) { bd = d; b = f; } } return b; }
function apagar5(fogo, h) {
  const todos = PG5.fogos.filter(f => Math.hypot(f.x - fogo.x, f.z - fogo.z) < 22), esp = PG5.espalhou || 0;
  for (const f of todos) cena.remove(f.spr); PG5.fogos = PG5.fogos.filter(f => !todos.includes(f));
  aviso(`${NOMES[h]} apagou ${todos.length > 1 ? `os ${todos.length} focos` : "o fogo"}!`, 3);
  if (!PG5.fogos.length) { $("alerta5").classList.add("oculto"); PG5.espalhou = 0; G.pontos += 150; G.apagou5 = (G.apagou5 || 0) + 1; const d = G.desafios.queimada; d.n = G.apagou5;
    medalha5("queimada", esp === 0 ? "ouro" : esp <= 2 ? "prata" : "bronze", esp === 0 ? "sem deixar espalhar" : `o fogo pulou ${esp} vez${esp > 1 ? "es" : ""}`);
    if (!d.feito && G.apagou5 >= 2) concluirDesafio("queimada", F.fim.queimada); PG5.proxFogo = 160 + Math.random() * 100; }
}
function atualizarFogo5(dt, p) {
  const d = G.desafios.queimada; if (!d) return;
  const pronto = B5.patches.length >= 3 || (F.mudaObj || []).filter(m => m.plantada).length >= 3;
  if (!PG5.fogos.length) {
    if (d.feito || !pronto || modo !== "jogo" || emSurpresa() || PG5.desm) return;
    if (!PG5.proxFogo) PG5.proxFogo = 70 + Math.random() * 40;
    PG5.proxFogo -= dt; if (PG5.proxFogo > 0) return;
    const alvos = [...B5.patches.filter(b => b.t >= 1.6 && !b.queimado).map(b => [b.x, b.z]), ...(F.mudaObj || []).filter(m => m.plantada).map(m => [m.x, m.z])];
    if (!alvos.length) return; const [x, z] = alvos[Math.floor(Math.random() * alvos.length)]; PG5.espalhou = 0; novoFogo5(x + 1, z); revelar(x, z, 14); som("dano");
    aviso("🔥 Queimada no corredor verde! Corra até lá e aperte H para chamar a Hidrosfera, a Atmosfera ou a Litosfera. Não encoste no fogo!", 6); return;
  }
  const al = $("alerta5"); if (!PG5.desm) { al.classList.remove("oculto"); const f0 = fogoPerto5(p, 1e9); al.textContent = `🔥 Queimada: ${PG5.fogos.length} foco${PG5.fogos.length > 1 ? "s" : ""} · ${Math.round(Math.hypot(f0.x - p.x, f0.z - p.z) * 40.5 / 100) / 10} km`; }
  for (const f of [...PG5.fogos]) {
    f.t += dt; f.spr.scale.set(3.6 + Math.sin(G.t * 9 + f.x) * 0.35, 4.8 + Math.sin(G.t * 7 + f.z) * 0.6, 1);
    if (Math.hypot(f.x - p.x, f.z - p.z) < 1.8 && !voando()) machucar("Fogo! Não encoste nas chamas (−1 vida). Aperte H e chame um herói para apagar.");
    if (modo === "jogo") f.prox -= dt;
    if (f.prox <= 0 && PG5.fogos.length < 8) { f.prox = 7 + Math.random() * 4; const a = Math.random() * 6.28; novoFogo5(f.x + Math.cos(a) * 3.5, f.z + Math.sin(a) * 3.5); PG5.espalhou = (PG5.espalhou || 0) + 1;
      const b = B5.patches.find(b => !b.queimado && Math.hypot(b.x - f.x, b.z - f.z) < 4); if (b) { b.queimado = true; b.chao.material.color.setHex(0x3a2e22); for (const a2 of b.arvs) { B5.arv.setMatrixAt(a2.i, new THREE.Matrix4().makeScale(0.001, 0.001, 0.001)); } B5.arv.instanceMatrix.needsUpdate = true; G.perda5 = Math.min(15, (G.perda5 || 0) + 2); } }
  }
}
/* ----- contexto e ação ----- */
function contextoPerigo5(p) {
  for (const l of PG5.lacos) if (!l.ok && Math.hypot(l.o.x - p.x, l.o.y - p.z) < 2.6) return { tipo: "laco5", alvo: l, txt: "Desarmar o laço de caça", rotulo: "Desarmar" };
  for (const g of PG5.gaiolas) if (!g.ok && Math.hypot(g.o.x - p.x, g.o.y - p.z) < 2.8) return { tipo: "gaiola5", alvo: g, txt: "Abrir a gaiola e soltar a ave", rotulo: "Soltar" };
  if (PG5.desm && Math.hypot(PG5.desm.o.x - p.x, PG5.desm.o.y - p.z) < 7) return { tipo: "fiscal5", txt: "Chamar a fiscalização", rotulo: "Denunciar" };
  return null;
}
function acaoPerigo5(c) {
  if (c.tipo === "laco5") { c.alvo.ok = true; c.alvo.m.visible = false; G.pontos += 80; som("item"); aviso(`Laço desarmado! (${PG5.lacos.filter(l => l.ok).length}/${PG5.lacos.length})`, 2.5); checarCaca5(); return true; }
  if (c.tipo === "gaiola5") { const g = c.alvo; g.ok = true; G.pontos += 100; som("desafio"); const a = g.m.userData.ave; g.m.remove(a); g.m.visible = false;
    const v = vivo5(a, g.o.x, g.o.y, { alt: 2, sempre: true }); v.voa = true; v.fuga = 0; PG5.fugindo = PG5.fugindo || []; PG5.fugindo.push(v);
    aviso(`Ave solta! (${PG5.gaiolas.filter(x => x.ok).length}/${PG5.gaiolas.length}) Tirar aves da natureza para vender é tráfico de animais, um crime ambiental.`, 4); checarCaca5(); return true; }
  if (c.tipo === "fiscal5") { fimDesm5(true); return true; }
  return false;
}
function atualizarFuga5(dt) { for (const v of PG5.fugindo || []) { v.fuga += dt; v.x += dt * 6; v.alt += dt * 4; if (v.fuga > 4) { v.oculto = true; } } }

/* ---------- capítulo 5: três surpresas da Biosfera (canoa, trilha noturna, copa das árvores) ---------- */
const S5 = { objs: [], frutos: [], cameras: [], canoa: null, flores: [], voadores: [], reuniao: [] };
function texCamera5() {
  return canvasTex(96, 96, (c) => {
    c.fillStyle = "#3d4a2f"; c.strokeStyle = "#1d1d1b"; c.lineWidth = 5; c.beginPath(); c.roundRect(14, 22, 68, 52, 10); c.fill(); c.stroke();
    c.fillStyle = "#1d1d1b"; c.beginPath(); c.arc(48, 48, 15, 0, 7); c.fill(); c.fillStyle = "#7fb0d8"; c.beginPath(); c.arc(48, 48, 8, 0, 7); c.fill();
    c.fillStyle = "#e04030"; c.beginPath(); c.arc(72, 32, 5, 0, 7); c.fill();
  });
}
function texFruto5(cor) { return canvasTex(48, 48, (c) => { c.fillStyle = cor; c.strokeStyle = "#1d1d1b"; c.lineWidth = 3; c.beginPath(); c.arc(24, 26, 15, 0, 7); c.fill(); c.stroke(); c.fillStyle = "rgba(255,255,255,.55)"; c.beginPath(); c.arc(18, 20, 4, 0, 7); c.fill(); }); }
function texFlor5(cor) { return canvasTex(48, 48, (c) => { for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283; c.fillStyle = cor; c.beginPath(); c.arc(24 + Math.cos(a) * 11, 24 + Math.sin(a) * 11, 9, 0, 7); c.fill(); } c.fillStyle = "#f6d23a"; c.beginPath(); c.arc(24, 24, 7, 0, 7); c.fill(); }); }
function surp5(tipo) { return (F.surpresas || []).find(s => s.tipo === tipo); }
function criarSurp5() {
  for (const s of F.surpresas || []) {
    const pl = placaTexto(s.placa, "#e0782f", 0.024); pl.renderOrder = 5; fixar(pl, s.x + 1.5, s.y, 0.6); cena.add(pl); s.pl = pl;
  }
  // canoa parada na margem
  const cv = surp5("canoa");
  if (cv) {
    const g = new THREE.Group(), cor = new THREE.MeshLambertMaterial({ color: 0x8a5a2b });
    const casco = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.45, 0.95), cor); casco.position.y = 0.2; g.add(casco);
    for (const k of [-1, 1]) { const b = new THREE.Mesh(new THREE.ConeGeometry(0.48, 0.9, 4), cor); b.rotation.z = -k * Math.PI / 2; b.rotation.x = Math.PI / 4; b.position.set(k * 2.0, 0.22, 0); b.scale.set(1, 1, 0.7); g.add(b); }
    const remo = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 2.4), new THREE.MeshLambertMaterial({ color: 0xd8b070 })); remo.position.set(0.3, 0.6, 0); remo.rotation.x = 0.5; g.add(remo);
    S5.canoa = g; g.position.set(cv.traj[0][0] + 1.5, chao(cv.traj[0][0], cv.traj[0][1]) + 0.1, cv.traj[0][1]); cena.add(g);
  }
  // plataformas e cabos da copa
  const cp = surp5("copa");
  if (cp) {
    const tronco = new THREE.MeshLambertMaterial({ color: 0x6b4a2b }), tabua = new THREE.MeshLambertMaterial({ color: 0xc89a5a }), lin = [];
    cp.pts = cp.caminho.map(([x, z]) => [x, z, chao(x, z) + cp.alt]);
    for (const [x, z, y] of cp.pts) {
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, cp.alt + 1, 6), tronco); t.position.set(x, y - cp.alt / 2, z); cena.add(t);
      const d = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 0.25, 10), tabua); d.position.set(x, y - 0.1, z); cena.add(d);
    }
    for (let i = 1; i < cp.pts.length; i++) { const a = cp.pts[i - 1], b = cp.pts[i]; lin.push(a[0], a[2] + 2.4, a[1], b[0], b[2] + 2.4, b[1]); }
    const gl = new THREE.BufferGeometry(); gl.setAttribute("position", new THREE.Float32BufferAttribute(lin, 3)); cena.add(new THREE.LineSegments(gl, new THREE.LineBasicMaterial({ color: 0x333333 })));
  }
}
function infoSurp5() {
  const L = F.surpresas || [], n = L.filter(s => s.feito).length;
  return { nome: `Surpresas da Biosfera (${n}/${L.length}): ${L.map(s => s.nome).join(", ")}`, alvos: L.filter(s => !s.feito).length ? L.filter(s => !s.feito) : L };
}
function contextoSurp5(p) {
  if (G.s5 || voando()) return null;
  const s = (F.surpresas || []).find(s => Math.hypot(s.x - p.x, s.y - p.z) < 5);
  if (!s) return null;
  return { tipo: "surpresa5", alvo: s, txt: s.acao, rotulo: s.rotulo, dica: true };
}
function acaoSurp5(c) {
  if (c.tipo !== "surpresa5") return false;
  const s = c.alvo, p = G.p; G.distAntes = G.dist; som("item");
  if (s.tipo === "canoa") {
    const q = s.traj, L = [0]; for (let i = 1; i < q.length; i++) L.push(L[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]));
    G.s5 = { tipo: "canoa", s, d: 0, L, vistos: 0 }; G.dist = Math.max(G.dist, 34);
    aviso("Remando pelo rio Guapiaçu! Fique de olho nas margens.", 4);
  }
  if (s.tipo === "noite") {
    G.s5 = { tipo: "noite", s, t: 0, achados: 0, x0: s.x, z0: s.y };
    $("noite5").classList.remove("oculto");
    S5.cameras = s.cameras.map((k) => { const sp = sprite(texCamera5(), 1.6); sp.position.set(k.x, chao(k.x, k.y) + 0.8, k.y); cena.add(sp); return { sp, k, ok: false }; });
    S5.camB = s.cameras.map(k => ESP_MODELO5[k.especie] ? vivo5(novoBicho5(ESP_MODELO5[k.especie]), k.x + 1.6, k.y + 1, { raio: 1.5, sempre: true }) : null);
    aviso(`Trilha noturna! Ache as ${s.cameras.length} armadilhas fotográficas e veja quem passou por elas de noite.`, 5);
  }
  if (s.tipo === "copa") {
    const q = s.pts, L = [0]; for (let i = 1; i < q.length; i++) L.push(L[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]));
    G.s5 = { tipo: "copa", s, d: 0, L, lat: 0, pegos: 0, y: q[0][2] + 0.2 }; G.dist = Math.max(G.dist, 30);
    S5.frutos = [];
    const tf = [texFruto5("#5b2a6e"), texFruto5("#e0782f"), texFruto5("#c8302a")];
    for (let i = 1; i < q.length; i++) for (const f of [0.3, 0.55, 0.8]) {
      const a = q[i - 1], b = q[i], dx = b[0] - a[0], dz = b[1] - a[1], m = Math.hypot(dx, dz) || 1, lat = [-1.6, 0, 1.6][Math.floor(Math.random() * 3)];
      const x = a[0] + dx * f - dz / m * lat, z = a[1] + dz * f + dx / m * lat, y = a[2] + (b[2] - a[2]) * f + 1.2;
      const sp = sprite(tf[(i + Math.round(f * 10)) % 3], 0.9); sp.position.set(x, y, z); cena.add(sp); S5.frutos.push({ sp, x, z, ok: false });
    }
    aviso("Arvorismo! Use ← e → (ou o joystick) para pegar os frutos no caminho e espalhar as sementes.", 5);
  }
  return true;
}
function fimSurp5(s, carta) {
  s.feito = true; G.s5 = null; G.dist = G.distAntes || G.dist; G.pontos += 250; som("desafio");
  if (s.pl) s.pl.visible = false;
  if ((F.surpresas || []).every(x => x.feito)) G.surpFeita = true;
  mostrarCarta(Object.assign({ tipo: "atlas", tag: "Surpresa da Biosfera" }, carta));
}
function atualizarSurp5(dt, ix) {
  const e = G.s5, p = G.p;
  if (e.tipo === "canoa") {
    const q = e.s.traj, L = e.L; e.d += dt * 7;
    if (e.d >= L[L.length - 1]) { S5.canoa.position.set(q[0][0] + 1.5, chao(q[0][0], q[0][1]) + 0.1, q[0][1]); S5.canoa.rotation.y = 0; return fimSurp5(e.s, e.s.fim); }
    let i = 1; while (i < L.length - 1 && L[i] < e.d) i++;
    const t = (e.d - L[i - 1]) / Math.max(0.001, L[i] - L[i - 1]); p.x = q[i - 1][0] + (q[i][0] - q[i - 1][0]) * t; p.z = q[i - 1][1] + (q[i][1] - q[i - 1][1]) * t;
    p.face = "frente"; p.anda = false; p.t += dt * 0.4;
    S5.canoa.position.set(p.x, chao(p.x, p.z) + 0.05, p.z); S5.canoa.rotation.y = -Math.atan2(q[i][1] - q[i - 1][1], q[i][0] - q[i - 1][0]);
    const frac = e.d / L[L.length - 1], v = e.s.vistas[e.vistos];
    if (v && frac >= v.f) { e.vistos++; aviso(`👀 ${v.txt}`, 4.5); }
    return;
  }
  if (e.tipo === "copa") {
    const q = e.s.pts, L = e.L; e.d += dt * 6;
    if (e.d >= L[L.length - 1]) { const fr = e.pegos / Math.max(1, S5.frutos.length); for (const f of S5.frutos) cena.remove(f.sp); S5.frutos = []; setTimeout(() => medalha5("copa", fr >= 0.85 ? "ouro" : fr >= 0.6 ? "prata" : "bronze", `${e.pegos} frutos`), 200);
      const c = Object.assign({}, e.s.fim); c.texto = `Você pegou ${e.pegos} frutos! ` + c.texto; G.pontos += e.pegos * 20; return fimSurp5(e.s, c); }
    let i = 1; while (i < L.length - 1 && L[i] < e.d) i++;
    const t = (e.d - L[i - 1]) / Math.max(0.001, L[i] - L[i - 1]), a = q[i - 1], b = q[i], dx = b[0] - a[0], dz = b[1] - a[1], m = Math.hypot(dx, dz) || 1;
    e.lat = clamp(e.lat + (ix || 0) * dt * 5, -2, 2);
    p.x = a[0] + dx * t - dz / m * e.lat; p.z = a[1] + dz * t + dx / m * e.lat; e.y = a[2] + (b[2] - a[2]) * t + 0.2 - Math.sin(t * Math.PI) * 0.6;
    p.face = "lado"; p.flip = dx < 0; p.anda = true; p.t += dt;
    for (const f of S5.frutos) if (!f.ok && Math.hypot(f.x - p.x, f.z - p.z) < 1.3) { f.ok = true; f.sp.visible = false; e.pegos++; som("item"); }
    return;
  }
}
// trilha noturna: o jogador anda normalmente, com a tela escura
function atualizarNoite5(dt) {
  const e = G.s5; if (!e || e.tipo !== "noite") return; const p = G.p; e.t += dt;
  for (const c of S5.cameras) {
    c.sp.position.y = chao(c.k.x, c.k.y) + 0.8 + Math.sin(G.t * 3 + c.k.x) * 0.08;
    if (!c.ok && Math.hypot(c.k.x - p.x, c.k.y - p.z) < 2.6) {
      c.ok = true; c.sp.visible = false; e.achados++; G.pontos += 40; som("item");
      const fl = $("flash5"); fl.classList.remove("oculto"); fl.style.animation = "none"; void fl.offsetWidth; fl.style.animation = ""; setTimeout(() => fl.classList.add("oculto"), 700);
      const base = F.cartas.find(x => x.titulo === c.k.especie) || {};
      mostrarCarta({ tipo: "especie", tag: `Flagra da armadilha fotográfica ${e.achados}/${S5.cameras.length}`, titulo: c.k.especie, texto: c.k.txt, foto: base.foto, legenda: base.legenda });
    }
  }
  if (e.achados >= S5.cameras.length) { const tt = e.t; setTimeout(() => medalha5("noite", tt <= 60 ? "ouro" : tt <= 120 ? "prata" : "bronze", `${Math.round(tt)} s`), 200); $("noite5").classList.add("oculto"); for (const c of S5.cameras) cena.remove(c.sp); S5.cameras = []; limparCamB5(); return fimSurp5(e.s, e.s.fim); }
  if (Math.hypot(p.x - e.x0, p.z - e.z0) > 45) {
    $("noite5").classList.add("oculto"); for (const c of S5.cameras) cena.remove(c.sp); S5.cameras = []; limparCamB5(); G.s5 = null;
    aviso("Você saiu da trilha e o dia amanheceu. Volte à estrela laranja para tentar de novo!", 5);
  }
}
function limparCamB5() { for (const v of S5.camB || []) if (v) { cena.remove(v.obj); const i = M5.vivos.indexOf(v); if (i >= 0) M5.vivos.splice(i, 1); } S5.camB = []; }
const emSurp5 = () => !!(G && G.s5 && G.s5.tipo !== "noite");


/* ---------- capítulo 5: a unidade de conservação pisca no mapa e ganha um mapinha na carta ---------- */
const UC5 = { faixas: [], t: 0, dist: null };
function faixaUC5(anel, larg, cor) {
  const q = []; for (let k = 0; k < anel.length - 1; k++) { const [ax, az] = anel[k], [bx, bz] = anel[k + 1], L = Math.hypot(bx - ax, bz - az), m = Math.max(1, Math.ceil(L / 1.5)); for (let t = 0; t < m; t++) q.push([ax + (bx - ax) * t / m, az + (bz - az) * t / m]); }
  q.push(anel[anel.length - 1]);
  const P = [], I = [];
  q.forEach(([x, z], k) => { const a = q[Math.max(0, k - 1)], b = q[Math.min(q.length - 1, k + 1)]; let tx = b[0] - a[0], tz = b[1] - a[1]; const L = Math.hypot(tx, tz) || 1; tx /= L; tz /= L;
    const y = chao(x, z) + 0.4; P.push(x - tz * larg, y, z + tx * larg, x + tz * larg, y, z - tx * larg); if (k) { const n = k * 2; I.push(n - 2, n, n - 1, n - 1, n, n + 1); } });
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: cor, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4 }));
  m.renderOrder = 4; cena.add(m); return m;
}
function piscarUC5(u) {
  if (!u.poli) return;
  const cor = u.grupo === "integral" ? 0x3fd96a : 0xf2c230;
  const ms = u.poli.map(a => faixaUC5(a, 1.1, cor));
  UC5.faixas.push({ ms, t: 0 }); UC5.dist = { antes: G.dist, t: 0 };
  aviso(`${u.titulo}: o limite da unidade está piscando no mapa (${u.grupo === "integral" ? "verde = proteção integral" : "amarelo = uso sustentável"}).`, 5);
}
function atualizarUC5(dt) {
  for (const f of UC5.faixas) { f.t += dt; const op = f.t < 7 ? 0.35 + 0.6 * (0.5 + 0.5 * Math.sin(f.t * 7)) : 0.4; for (const m of f.ms) m.material.opacity = op; }
  if (UC5.dist && modo === "jogo") { UC5.dist.t += dt; const t = UC5.dist.t; G.dist = t < 5 ? Math.max(UC5.dist.antes, Math.min(110, UC5.dist.antes + t * 30)) : UC5.dist.antes; if (t >= 5) UC5.dist = null; }
}
function mapinhaUC5(u) {
  const W = 420, H = 410, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const c = cv.getContext("2d");
  const k = Math.min(W / 1000, H / 978.4), ox = (W - 1000 * k) / 2, oy = (H - 978.4 * k) / 2, P = ([x, y]) => [ox + x * k, oy + y * k];
  const tracar = (anel) => { c.beginPath(); anel.forEach((p, i) => { const [x, y] = P(p); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); };
  c.fillStyle = "#f6efdc"; c.fillRect(0, 0, W, H);
  for (const a of F.municipio || []) { tracar(a); c.fillStyle = "#dfe8c8"; c.fill(); c.strokeStyle = "#1d1d1b"; c.lineWidth = 2; c.stroke(); }
  for (const o of TEMA.itens.filter(i => i.id === "ucs")) if (o.ok && o !== u) for (const a of o.poli || []) { tracar(a); c.fillStyle = o.grupo === "integral" ? "rgba(63,155,79,.35)" : "rgba(224,160,40,.3)"; c.fill(); }
  for (const a of u.poli || []) { tracar(a); c.fillStyle = u.grupo === "integral" ? "#3f9b4f" : "#e0a028"; c.fill(); c.strokeStyle = "#1d1d1b"; c.lineWidth = 1.5; c.stroke(); }
  const [mx, my] = P([u.x, u.y]); c.fillStyle = "#e0782f"; c.strokeStyle = "#fff"; c.lineWidth = 3; c.beginPath(); c.arc(mx, my, 7, 0, 7); c.fill(); c.stroke();
  c.fillStyle = "#1d1d1b"; c.font = "700 15px Montserrat, sans-serif"; c.fillText("Cachoeiras de Macacu", 10, H - 12);
  return cv.toDataURL("image/png");
}
function cartaUC5(u) {
  const grupo = u.grupo === "integral" ? "Proteção integral" : "Uso sustentável";
  return { tipo: "atlas", tag: `Unidade de conservação · ${grupo}`, titulo: u.titulo,
    texto: `No mapinha, a área ${u.grupo === "integral" ? "verde" : "amarela"} mostra a unidade dentro do município; as que você já visitou aparecem mais claras. ${TEMA.itens.filter(i => i.id === "ucs" && i.ok).length + 1} de ${F.ucs.length} unidades conhecidas.`,
    foto: mapinhaUC5(u), legenda: "Mapa: limites das unidades de conservação (Atlas Macacu e shapefiles do município).", pagina: "89 a 91" };
}

/* ---------- capítulo 5: o grande final no Pico da Caledônia ---------- */
function nomeJogador5() { const n = ($("nome") && $("nome").value.trim()) || (window.CARREIRA && CARREIRA.nomeSalvo()) || ""; return n.split(" ")[0] || ""; }
function finalCap5() {
  const p = G.p, ids = ["lontrilha", "hidrosfera", "atmosfera", "litosfera", "pirosfera", "biosfera"].filter(id => PERS[id] && id !== p.id && !(G.seg && G.seg.id === id));
  if (AJUDA.e) { PERS[AJUDA.e.id].spr.visible = false; PERS[AJUDA.e.id].sombra.visible = false; AJUDA.e = null; }
  S5.reuniao = ids.map((id, k) => { const a = k / ids.length * Math.PI * 2 + 0.4; return { id, x: p.x + Math.cos(a) * 3.2, z: p.z + Math.sin(a) * 3.2, face: "frente", flip: false, anda: false, t: 0, pulo: 0, dano: 0, inv: 0, jato: false, tj: 0, festa: true }; });
  for (const e of S5.reuniao) PERS[e.id].spr.visible = true;
  atualizarReuniao5(0);
  G.distAntes = G.dist; G.dist = Math.max(G.dist, 26);
  falar(F.falas.reuniao, () => florescer5());
}
function florescer5() {
  G.s5 = { tipo: "flor", t: 0 }; G.dist = 30; som("desafio");
  const p = G.p, cores = ["#f08ab0", "#f6efdc", "#f6d23a", "#c47ad8", "#e0782f"], tex = cores.map(texFlor5);
  const perto = D.arv.filter(a => Math.hypot(a[0] - p.x, a[1] - p.z) < 160);
  for (let i = 0; i < Math.min(420, perto.length); i++) {
    const a = perto[Math.floor(Math.random() * perto.length)], s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex[i % tex.length], transparent: true, depthWrite: false }));
    const x = a[0] + (Math.random() - 0.5) * 1.5, z = a[1] + (Math.random() - 0.5) * 1.5; s.position.set(x, chao(x, z) + 2.2 + Math.random() * 1.5, z); s.scale.setScalar(0.01); cena.add(s);
    S5.flores.push({ s, d: Math.hypot(a[0] - p.x, a[1] - p.z) / 160 * 5, k: 0.9 + Math.random() * 0.9 });
  }
  S5.voadores = (F.ajudantes || []).map((h, k) => { const s = novoBicho5(h.id) || novoBicho5("tucano"); s.scale.multiplyScalar(1.8); cena.add(s); return { s, a: k / F.ajudantes.length * Math.PI * 2, r: 9 + (k % 3) * 3, h: 6 + (k % 4) * 1.5, v: { obj: s, t: k, voa: true } }; });
  aviso("A mata está florescendo! Os ajudantes da Biosfera vieram comemorar.", 6);
}
function atualizarFlor5(dt) {
  const e = G.s5, p = G.p; e.t += dt;
  for (const f of S5.flores) { const k = clamp((e.t - f.d) / 1.2, 0, 1); f.s.scale.setScalar(k * f.k); }
  for (const v of S5.voadores) { v.a += dt * 0.6; v.s.position.set(p.x + Math.cos(v.a) * v.r, chao(p.x, p.z) + v.h + Math.sin(e.t * 2 + v.a) * 0.8, p.z + Math.sin(v.a) * v.r); v.s.rotation.y = -v.a - Math.PI / 2; animar5(v.v, dt, true); }
  G.dist = Math.min(80, 30 + e.t * 7);
  if (e.t > 8.5 && !e.falou) {
    e.falou = true; const n = nomeJogador5();
    falar(F.falas.voce.map(([q, t]) => { let x = n ? t.replace(/\{nome\}/g, n) : t.replace(/\{nome\}, /g, "").replace(/, \{nome\}/g, ""); return [q, x.charAt(0).toUpperCase() + x.slice(1)]; }), () => { G.s5 = null; G.dist = G.distAntes || G.dist; G.finalVisto = true; finalFase(); });
  }
}
function atualizarReuniao5(dt) { for (const e of S5.reuniao) { e.tj += dt; posicionarPersonagem(e); } }

/* ---------- diploma: só para quem concluiu os 5 capítulos no modo carreira ---------- */
function diplomaLiberado(nome) {
  if (!window.CARREIRA || !nome) return false;
  if (params.has("diploma")) return true;
  if (TESTE || params.has("previa") || CARREIRA.modo() !== "carreira") return false;
  const f = CARREIRA.feitos(nome); return [1, 2, 3, 4, 5].every(n => f[n] && f[n].carreira);
}
async function desenharDiploma(nome) {
  const W = 1754, H = 1240, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const c = cv.getContext("2d");
  const f = (window.CARREIRA && CARREIRA.feitos(nome)) || {}, caps = window.CARREIRA ? CARREIRA.CAPS : [];
  const pts = [1, 2, 3, 4, 5].reduce((s, n) => s + (+(f[n] && f[n].pontos) || 0), 0), cts = [1, 2, 3, 4, 5].reduce((s, n) => s + (+(f[n] && f[n].cartas) || 0), 0);
  try { await document.fonts.ready; } catch {}
  c.fillStyle = "#f6efdc"; c.fillRect(0, 0, W, H);
  c.strokeStyle = "#1d1d1b"; c.lineWidth = 14; c.strokeRect(40, 40, W - 80, H - 80);
  c.strokeStyle = "#3f9b4f"; c.lineWidth = 6; c.strokeRect(70, 70, W - 140, H - 140);
  c.fillStyle = "#1d1d1b"; c.textAlign = "center";
  c.font = "700 34px Montserrat, sans-serif"; c.fillText("ATLAS MACACU · EXPEDIÇÃO MACACU", W / 2, 160);
  c.font = "900 96px Montserrat, sans-serif"; c.fillStyle = "#3f9b4f"; c.fillText("Diploma da Teia da Vida", W / 2, 285);
  c.fillStyle = "#1d1d1b"; c.font = "500 36px Montserrat, sans-serif"; c.fillText("Certificamos que", W / 2, 370);
  c.font = "800 88px Montserrat, sans-serif"; c.fillText(nome, W / 2, 470, W - 300);
  c.font = "500 34px Montserrat, sans-serif";
  const linhas = ["concluiu os cinco capítulos da Expedição Macacu no modo carreira, ao lado da Lontrilha,", "da Hidrosfera, da Atmosfera, da Litosfera, da Pirosfera e da Biosfera, e descobriu que", "também faz parte da teia da vida de Cachoeiras de Macacu."];
  linhas.forEach((l, i) => c.fillText(l, W / 2, 545 + i * 48));
  const ids = ["lontrilha", "hidrosfera", "atmosfera", "litosfera", "pirosfera", "biosfera"];
  const imgs = await Promise.all(ids.map(id => new Promise(r => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = `img/${id}_menu.webp`; })));
  imgs.forEach((im, i) => { if (!im) return; const bw = 180, bh = 200, k = Math.min(bw / im.width, bh / im.height), w = im.width * k, h = im.height * k, cx = W / 2 - 2.5 * 210 + i * 210; c.drawImage(im, cx - w / 2, 905 - h, w, h); });
  c.font = "700 32px Montserrat, sans-serif";
  c.fillText([`${pts.toLocaleString("pt-BR")} pontos`, `${cts} cartas`, ...caps.filter(k => f[k.n]).map(k => k.nome)].join(" · "), W / 2, 965, W - 240);
  c.font = "500 28px Montserrat, sans-serif"; c.fillText(`Concluído em ${new Date().toLocaleDateString("pt-BR")} · atlasmacacu.com.br`, W / 2, 1035);
  c.font = "italic 500 28px Montserrat, sans-serif"; c.fillStyle = "#3f9b4f"; c.fillText("“Você também é Biosfera: cuide da água, do ar, das rochas, do fogo e da vida.”", W / 2, 1110, W - 240);
  return cv;
}
async function abrirDiploma(nome) {
  const ov = $("ov-diploma"), cv = await desenharDiploma(nome), box = $("dip-img");
  box.innerHTML = ""; cv.style.width = "100%"; cv.style.height = "auto"; cv.style.maxHeight = "74vh"; cv.style.objectFit = "contain"; box.appendChild(cv); ov.classList.remove("oculto");
  $("dip-baixar").onclick = () => { const a = document.createElement("a"); a.download = `diploma-expedicao-macacu-${nome.replace(/\s+/g, "-").toLowerCase()}.png`; a.href = cv.toDataURL("image/png"); a.click(); };
  $("dip-fechar").onclick = () => ov.classList.add("oculto");
}

/* =====================================================================
   DESAFIOS TEMÁTICOS (cap. 3 e 4) e SURPRESAS DE CADA CAPÍTULO
   ===================================================================== */
const TEMA = { itens: [], tex: {} };
const TEMA_FIM = {
  areia: "A areia das construções sai dos sedimentos do vale do Guapiaçu. Com licença e recuperação da área, a extração não precisa destruir o rio (Atlas, p. 60).",
  encosta: "Morar em encosta íngreme exige cuidado: vegetação e drenagem seguram o solo, e os sinais de movimento do terreno devem ser avisados à Defesa Civil (199). Quando a sirene toca, o lugar seguro é o ponto de apoio.",
  feira: "Cada solo pede um cuidado diferente. Com o manejo certo, os assentamentos produzem alimentos que podem chegar às feiras da cidade (Atlas, p. 71 a 73).",
  trilha: "Trilha limpa e geopatrimônio protegido! A Pedra do Colégio é Monumento Natural Municipal (Atlas, p. 84 e 85).",
  boato: "Boato derrubado! O Soarinho não é um vulcão: é magma que esfriou embaixo da terra há dezenas de milhões de anos. Antes de compartilhar, cheque.",
  quintal: "Os vizinhos pararam de queimar lixo! Menos fumaça para quem tem asma e menos risco de incêndio na época seca.",
  capoeira: "O produtor vai cuidar melhor do pasto e deixar a capoeira virar mata. É assim que a floresta volta (Atlas, p. 74)."
};
function criarTemas() {
  TEMA.tex = { dec: iconeMarca("#3f8fd6", "?"), casa: iconeMarca("#e0782f", "!"), feira: iconeMarca("#5a8f3a", "$"), lixo: iconeMarca("#6b6b6b", "×"), fumo: iconeMarca("#8a8a8a", "~"), ok: iconeMarca("#3f8f5a", "✓") };
  const add = (id, o, tipo, passos, extra = {}) => { const it = { id, x: o.x ?? o[0], y: o.y ?? o[1], tipo, passos, ok: false, ...extra }; it.tex = extra.tex || (tipo === "lixo" ? "lixo" : "dec"); it.spr = fixar(sprite(TEMA.tex[it.tex], tipo === "lixo" ? 2 : 3), it.x, it.y, 0.2); it.spr.renderOrder = 4; cena.add(it.spr); TEMA.itens.push(it); return it; };
  if (F.areia) add("areia", F.areia, "decisao", F.areia.passos, { txt: "Entender a extração de areia" });
  for (const e of F.encosta || []) add("encosta", e, "decisao", [{ tag: "Casa na encosta", ...e }], { txt: `Conversar com a família: ${e.titulo}`, tex: "casa" });
  if (F.feira) {
    for (const l of F.feira.lavouras) add("feira", l, "decisao", [{ tag: `Solo que alimenta a feira · ${l.loc}`, ...l }], { txt: `Plantar no ${l.solo}`, tex: "feira" });
    add("feiraFim", F.feira.feira, "entrega", [], { txt: "Levar a colheita para a feira", tex: "feira", req: "feira" });
  }
  if (F.trilha) { for (const l of F.trilha.lixo) add("trilha", l, "lixo", []); }
  if (F.boato) add("boato", F.boato.x, "decisao", F.boato.passos, { txt: "Checar o boato do vulcão" });
  for (const q of F.quintal || []) {
    const it = add("quintal", q, "decisao", [{ tag: "Queimar lixo, não!", ...q }], { txt: `Conversar com o vizinho: ${q.titulo}`, tex: "casa" });
    it.fum = new THREE.Sprite(new THREE.SpriteMaterial({ map: texFumaca, transparent: true, opacity: 0.5, depthWrite: false })); it.fum.scale.set(3.5, 5, 1); fixar(it.fum, it.x + 1.5, it.y, 4); cena.add(it.fum);
  }
  if (F.capoeira) add("capoeira", F.capoeira, "decisao", F.capoeira.passos, { txt: "Conversar com o produtor" });
  if (F.numero === 5) {
    Object.assign(TEMA.tex, { presente: iconeMarca("#6da7d3", "★"), flor: iconeMarca("#ef6f9b", "✿"), teia: iconeMarca("#3f9b4f", "?"), uc: iconeMarca("#2e7d3a", "♣"), gente: iconeMarca("#e0782f", "!"), noite: iconeMarca("#3a3a6a", "☾"), boato: iconeMarca("#c8413b", "?"), anta: iconeMarca("#5a4a3a", "!") });
    const grupo = (lista, id, tex, txt) => { for (const o of lista || []) add(id, o, "decisao", o.passos, { tex, txt: txt(o), carta: o.carta, bicho: o.bicho, quem: o.quem, poli: o.poli, grupo: o.grupo, titulo: o.titulo, src: o }); };
    grupo(F.presentes, "presentes", "presente", o => `Receber o presente: ${o.titulo.replace("Presente da ", "")}`);
    grupo(F.flores, "flores", "flor", o => o.titulo);
    if (F.teia) add("teia", F.teia, "decisao", F.teia.passos, { tex: "teia", txt: "Montar a teia alimentar" });
    grupo(F.mico, "mico", "flor", o => o.titulo);
    grupo(F.invasoras, "invasoras", "teia", o => o.titulo);
    grupo(F.ucs, "ucs", "uc", o => `Unidade de conservação: ${o.titulo}`);
    grupo(F.gente, "gente", "gente", o => `Conversar: ${o.titulo}`);
    grupo(F.noite, "noite", "noite", o => o.titulo);
    grupo(F.boatos, "boatos", "boato", o => `Checar: ${o.titulo}`);
    grupo(F.jequitiba, "jequitiba", "uc", o => `Conhecer: ${o.titulo}`);
    if (F.anta) add("anta", F.anta, "decisao", F.anta.passos, { tex: "anta", txt: "Acompanhar a anta da REGUA" });
  }
  for (const pj of F.projetos || []) { const s = placaTexto(`${pj.nome.toUpperCase()} · ${pj.desc.split("·")[0].trim()}`, "#5a8f3a", 0.022); s.renderOrder = 5; fixar(s, pj.x, pj.y, 0.6); cena.add(s); TEMA.itens.push({ id: "placa", x: pj.x, y: pj.y, tipo: "placa", spr: s, ok: true }); }
}
function iniciarTemas() { for (const it of TEMA.itens) if (it.tipo !== "placa") { it.ok = false; it.spr.material.map = TEMA.tex[it.tex]; if (it.fum) it.fum.visible = true; } }
function itensDe(id) { return TEMA.itens.filter(i => i.id === id && i.tipo !== "entrega"); }
function temaPerto(p) {
  const it = TEMA.itens.filter(i => !i.ok && !(i.id === "anta" && P5.anta) && (i.tipo === "decisao" || (i.tipo === "entrega" && itensDe(i.req).every(x => x.ok))) && Math.hypot(i.x - p.x, i.y - p.z) < 5)
    .sort((a, b) => Math.hypot(a.x - p.x, a.y - p.z) - Math.hypot(b.x - p.x, b.y - p.z))[0];
  return it ? { tipo: "tema", alvo: it, txt: it.txt, rotulo: "Ver", dica: true } : null;
}
function feitoTema(it) {
  if (F.numero === 5 && it.id === "gente") aviso(`Nova carta da Gente da teia: ${it.titulo}.`, 3);
  else if (F.numero === 5 && it.id === "ucs") { mostrarCarta(cartaUC5(it)); piscarUC5(it); }
  else if (it.carta) mostrarCarta(it.carta);
  it.ok = true; it.spr.material.map = TEMA.tex.ok; if (it.fum) it.fum.visible = false; G.pontos += 100;
  const id = it.tipo === "entrega" ? it.req : it.id, l = itensDe(id), n = l.filter(x => x.ok).length;
  if (G.desafios[id]) G.desafios[id].n = n;
  if (id === "feira" && it.tipo !== "entrega") return n < l.length ? aviso(`Bom manejo! Faltam ${l.length - n} lavoura(s). Depois, leve a colheita à feira em Papucaia.`, 4) : aviso("Colheita pronta! Leve-a para a feira em Papucaia (siga a seta).", 4);
  if (n < l.length) return aviso(`Muito bem! Faltam ${l.length - n}.`, 3);
  concluirDesafio(id, TEMA_FIM[id] || (F.fim || {})[id] || "");
}
function acaoTema(c) {
  if (c.tipo !== "tema") return false;
  const it = c.alvo;
  if (it.tipo === "entrega") { if (it.ok) return true; it.ok = true; G.depois.push(() => { it.ok = false; feitoTema(it); }); mostrarCarta({ tipo: "atlas", tag: "Solo que alimenta a feira", titulo: "Da roça para a feira", texto: "Aipim, banana, goiaba, inhame e milho dos assentamentos chegam à feira. Comprar de quem planta perto ajuda o agricultor do município e diminui o transporte dos alimentos.", pagina: "31 e 35" }); return true; }
  if (it.id === "anta") { if (P5.anta) return true; escolherSeq(it.passos, () => iniciarEscolta(it)); return true; }
  if (it.quem && PERS[it.quem]) aparecerAjudante(it.quem, it.x + 2, it.y + 1.5);
  if (it.bicho) aparecerBicho(it.bicho);
  escolherSeq(it.passos, () => { feitoTema(it); if (it.id === F.desafioHeroi) verificarHeroi(); }); return true;
}
function atualizarTemas(dt, p) {
  for (const it of TEMA.itens) {
    const v = visto(it.x, it.y) && (it.tipo !== "entrega" || itensDe(it.req).every(x => x.ok)); it.spr.visible = v; if (it.fum) it.fum.visible = v && !it.ok;
    if (!it.ok && it.tipo !== "placa") it.spr.position.y = chao(it.x, it.y) + 0.2 + Math.sin(G.t * 2.5 + it.x) * 0.2;
    if (it.tipo === "lixo" && !it.ok && Math.hypot(it.x - p.x, it.y - p.z) < 2.6) {
      it.ok = true; it.spr.visible = false; G.pontos += 40; som("item"); const l = itensDe("trilha"), n = l.filter(x => x.ok).length; G.desafios.trilha.n = n;
      if (n < l.length) aviso(`Lixo recolhido na trilha (${n}/${l.length}).`, 2);
      else G.depois.push(() => escolher(F.trilha.conduta, () => concluirDesafio("trilha", TEMA_FIM.trilha)));
    }
  }
}
function alvoTema(d, p) {
  const ids = d.id === "feira" ? ["feira"] : [d.id]; if (!TEMA.itens.some(i => ids.includes(i.id))) return undefined;
  let l = TEMA.itens.filter(i => ids.includes(i.id) && !i.ok);
  if (d.id === "feira" && !l.length) l = TEMA.itens.filter(i => i.tipo === "entrega" && !i.ok);
  const o = l.sort((a, b) => Math.hypot(a.x - p.x, a.y - p.z) - Math.hypot(b.x - p.x, b.y - p.z))[0]; return o ? [o.x, o.y] : null;
}
function progressoTema(d) { const l = itensDe(d.id); if (!l.length) return null; return ` (${l.filter(x => x.ok).length}/${l.length})`; }

// ---------- surpresas: boia (cap. 1), parapente (cap. 2), escalada (cap. 3), balão (cap. 4) ----------
const SURP = { placa: null, boia: null, corda: null, balao: null, feita: false };
const NOME_SURP = { boia: "Descida de boia no rio Macacu", escalada: "Escalada da Pedra do Colégio", balao: "Balão de ar quente (com a Pirosfera)" };
function infoSurpresa() {
  if (F.numero === 5) return infoSurp5();
  if (F.numero === 2) return (D.rampas || []).length ? { nome: "Voo de parapente nas rampas do Soarinho e da Cavada", alvos: D.rampas } : null;
  return F.surpresa ? { nome: NOME_SURP[F.surpresa.tipo] || F.surpresa.nome, alvos: [F.surpresa] } : null;
}
function alvoSurpresa(p) { const I = infoSurpresa(); if (!I) return null; const a = I.alvos.slice().sort((a, b) => Math.hypot(a.x - p.x, a.y - p.z) - Math.hypot(b.x - p.x, b.y - p.z))[0]; return [a.x, a.y]; }
function atualizarFarois(p) {
  for (const o of ROCHAS) if (o.mesh) o.mesh.visible = visto(o.x, o.z);
  for (const f of SURP.farois || []) { const d = Math.hypot(f.x - p.x, f.y - p.z); f.f.visible = !G.surpFeita && !(f.a && f.a.feito) && d < 320 && d > 3; f.f.position.y = chao(f.x, f.y) + 5 + Math.sin(G.t * 2 + f.x) * 0.4; }
  const I = infoSurpresa();
  if (I && !G.surpFeita && !G.surpDica && G.t > 80 && modo === "jogo") { G.surpDica = true; aviso(`★ Este capítulo tem uma surpresa: ${I.nome}. Abra a lista de missões (☰ ou Tab) e toque em “Seguir”.`, 7); }
  if (I && !G.surpFeita && !G.surpAvisada && SURP.farois && SURP.farois.some(f => Math.hypot(f.x - p.x, f.y - p.z) < 45)) { G.surpAvisada = true; aviso(`★ Surpresa por perto: ${I.nome}! Siga a estrela laranja.`, 5); }
}
function criarSurpresa() {
  SURP.farois = []; const I = infoSurpresa();
  for (const a of I ? I.alvos : []) { const f = sprite(iconeMarca("#e0782f", "★"), 2.8); f.material.depthTest = false; f.renderOrder = 6; f.position.set(a.x, chao(a.x, a.y) + 5, a.y); cena.add(f); SURP.farois.push({ f, x: a.x, y: a.y, a }); }
  if (F.numero === 5) criarSurp5();
  const S = F.surpresa; if (!S) return;
  const rot = { boia: "BOIA · CORREDEIRAS", escalada: "ESCALADA · PEDRA DO COLÉGIO", balao: "BALÃO DE AR QUENTE" }[S.tipo];
  SURP.placa = placaTexto(rot, "#e0782f", 0.024); SURP.placa.renderOrder = 5; fixar(SURP.placa, S.x + 1.5, S.y, 0.6); cena.add(SURP.placa);
  if (S.tipo === "boia") { SURP.boia = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.28, 8, 16), new THREE.MeshLambertMaterial({ color: 0xf06a2a })); SURP.boia.rotation.x = Math.PI / 2; SURP.boia.visible = false; cena.add(SURP.boia); }
  if (S.tipo === "escalada") { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(6), 3)); SURP.corda = new THREE.Line(g, new THREE.LineBasicMaterial({ color: 0xf2c230 })); SURP.corda.visible = false; SURP.corda.frustumCulled = false; cena.add(SURP.corda); }
  if (S.tipo === "balao") {
    const b = new THREE.Group(), env = new THREE.Mesh(new THREE.SphereGeometry(2.2, 16, 12), new THREE.MeshLambertMaterial({ color: 0xe0782f })); env.scale.set(1, 1.2, 1); env.position.y = 5.2; b.add(env);
    for (let i = 0; i < 6; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(2.22, 16, 12, i * Math.PI / 3, Math.PI / 12), new THREE.MeshLambertMaterial({ color: 0xf6efdc })); f.scale.set(1, 1.2, 1); f.position.y = 5.2; b.add(f); }
    const cesto = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.8, 1.1), new THREE.MeshLambertMaterial({ color: 0x8a5a2b })); cesto.position.y = 0.4; b.add(cesto);
    const lin = []; for (const [x, z] of [[0.5, 0.5], [-0.5, 0.5], [0.5, -0.5], [-0.5, -0.5]]) lin.push(x, 0.8, z, x * 2.2, 3.4, z * 2.2);
    const gl = new THREE.BufferGeometry(); gl.setAttribute("position", new THREE.Float32BufferAttribute(lin, 3)); b.add(new THREE.LineSegments(gl, new THREE.LineBasicMaterial({ color: 0x333333 })));
    const chama = new THREE.Sprite(new THREE.SpriteMaterial({ map: framesFogo[0], transparent: true, depthWrite: false })); chama.scale.set(0.6, 0.9, 1); chama.position.y = 1.6; b.add(chama); SURP.chama = chama;
    b.visible = false; cena.add(b); SURP.balao = b;
    SURP.parado = b.clone(); SURP.parado.visible = true; fixar(SURP.parado, S.x - 2, S.y + 1, 0); cena.add(SURP.parado);
  }
}
const emSurpresa = () => !!(G && (G.boia || G.esc || emSurp5()));
function contextoSurpresa(p) {
  if (F.numero === 5) return contextoSurp5(p);
  const S = F.surpresa; if (!S) return null;
  if (G.para && G.para.balao) return { tipo: "balao", txt: "Queimador: segure para subir, solte para descer e pousar", rotulo: "Subir" };
  if (emSurpresa() || voando()) return null;
  if (Math.hypot(S.x - p.x, S.y - p.z) > 5) return null;
  if (S.tipo === "balao" && p.id !== "pirosfera") return G.heroiNoTime ? { tipo: "chamarHeroi", txt: "Balão de ar quente: só a Pirosfera aquece o ar do queimador", rotulo: "Pirosfera", dica: true } : { tipo: "balaoSem", txt: "Balão de ar quente: encontre a Pirosfera para aquecer o ar", rotulo: "Balão", dica: true };
  const txt = { boia: "Descer as corredeiras de boia", escalada: "Escalar a Pedra do Colégio", balao: "Voar de balão de ar quente" }[S.tipo];
  return { tipo: "surpresa", txt, rotulo: { boia: "Boia", escalada: "Escalar", balao: "Voar" }[S.tipo], dica: true };
}
function acaoSurpresa(c) {
  if (F.numero === 5) return acaoSurp5(c);
  if (c.tipo === "balao") return true;
  if (c.tipo === "balaoSem") { aviso("O balão sobe porque o ar quente é mais leve que o ar frio. Sem a Pirosfera para aquecer o ar, ele não sai do chão!", 4); return true; }
  if (c.tipo !== "surpresa") return false;
  const S = F.surpresa, p = G.p; G.distAntes = G.dist;
  if (S.tipo === "boia") { G.boia = { d: 0 }; G.dist = Math.max(G.dist, 38); SURP.boia.visible = true; som("jato");
    const q = S.traj; let L = [0]; for (let i = 1; i < q.length; i++) L.push(L[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1])); G.boia.L = L; }
  if (S.tipo === "escalada") { G.esc = { t: 0, dur: 9, x0: p.x, z0: p.z }; G.dist = Math.max(G.dist, 30); SURP.corda.visible = true; som("item"); }
  if (S.tipo === "balao") { G.dist = Math.max(G.dist, 60); G.para = { balao: true, y: chao(p.x, p.z) + 0.6, dist: 0, dx: -0.7, dz: 0.7, maxH: 0 }; SURP.parado.visible = false; estalo(300, 1.2, 0.08, "lowpass", 0.6, 2); }
  return true;
}
function atualizarBoia(dt) {
  const b = G.boia, S = F.surpresa, q = S.traj, L = b.L, p = G.p; b.d += dt * 9;
  if (b.d >= L[L.length - 1]) { G.boia = null; SURP.boia.visible = false; G.dist = G.distAntes || G.dist; G.pontos += 200; som("desafio");
    return mostrarCarta({ tipo: "atlas", tag: "Surpresa · capítulo 1", titulo: "Descida de boia no rio Macacu", texto: "Na serra, o rio Macacu desce rápido, entre pedras, corredeiras e cachoeiras; na baixada, fica mais largo e lento. Esportes no rio, como a descida de boia, só com guia, colete salva-vidas e capacete, e nunca depois de chuva forte. +200 pontos!" }); }
  let i = 1; while (i < L.length - 1 && L[i] < b.d) i++;
  const t = (b.d - L[i - 1]) / Math.max(0.001, L[i] - L[i - 1]); p.x = q[i - 1][0] + (q[i][0] - q[i - 1][0]) * t; p.z = q[i - 1][1] + (q[i][1] - q[i - 1][1]) * t;
  const dx = q[i][0] - q[i - 1][0]; p.face = "lado"; p.flip = dx < 0; p.anda = false; p.t += dt * 0.4;
  SURP.boia.position.set(p.x, chao(p.x, p.z) + 0.15, p.z); SURP.boia.rotation.z = G.t;
}
function atualizarEscalada(dt) {
  const e = G.esc, S = F.surpresa, p = G.p; e.t += dt; const k = Math.min(1, e.t / e.dur), s = k * k * (3 - 2 * k);
  p.x = e.x0 + (S.topo[0] - e.x0) * s; p.z = e.z0 + (S.topo[1] - e.z0) * s; p.face = "costas"; p.anda = true; p.t += dt * 0.6;
  const pos = SURP.corda.geometry.attributes.position.array; pos.set([p.x, chao(p.x, p.z) + 1.4, p.z, S.topo[0], chao(S.topo[0], S.topo[1]) + 2.5, S.topo[1]]); SURP.corda.geometry.attributes.position.needsUpdate = true;
  if (k >= 1) { G.esc = null; SURP.corda.visible = false; p.anda = false; G.dist = 90; G.pontos += 200; som("desafio");
    mostrarCarta({ tipo: "atlas", tag: "Surpresa · capítulo 3", titulo: "Do alto da Pedra do Colégio", texto: "A Pedra do Colégio, Monumento Natural Municipal, é feita das rochas mais antigas do município, os gnaisses do Grupo São Fidélis. Lá de cima se vê a baixada e a serra ao fundo. Escalada só com guia, capacete, corda e equipamento certo. +200 pontos!", pagina: "84 e 85" }); }
}


/* =====================================================================
   ESGOTOS (cano de concreto, despejo animado, espuma) · ESTAÇÕES DE TRATAMENTO · ESCOLAS PÚBLICAS
   ===================================================================== */
const ESG = { gotas: null, n: 0, espumas: [], ete: [] };
function texEspuma() {
  return canvasTex(128, 128, (c) => {
    for (let i = 0; i < 70; i++) { const a = Math.random() * 6.28, r = Math.random() * 44, x = 64 + Math.cos(a) * r, y = 64 + Math.sin(a) * r, s = 4 + Math.random() * 10;
      c.fillStyle = `rgba(${200 + Math.random() * 40},${190 + Math.random() * 30},${150 + Math.random() * 30},${0.35 + Math.random() * 0.45})`; c.beginPath(); c.arc(x, y, s, 0, 7); c.fill(); }
  });
}
// cano de esgoto na margem: cabeceira de concreto manchada, jato que cai e escorre pelo barranco até o rio, respingos e espuma
function texConcreto() {
  return canvasTex(128, 128, (c) => {
    c.fillStyle = "#a7a399"; c.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 700; i++) { const v = 130 + Math.random() * 60 | 0; c.fillStyle = `rgba(${v},${v - 3},${v - 10},0.35)`; c.fillRect(Math.random() * 128, Math.random() * 128, 2, 2); }
    for (let i = 0; i < 4; i++) { c.fillStyle = "rgba(0,0,0,0.12)"; c.fillRect(0, 30 * i + 6, 128, 2); }
    const g = c.createLinearGradient(0, 64, 0, 128); g.addColorStop(0, "rgba(58,48,30,0)"); g.addColorStop(1, "rgba(58,48,30,0.75)"); c.fillStyle = g; c.fillRect(0, 64, 128, 64);
    for (let i = 0; i < 9; i++) { const x = 40 + Math.random() * 48, s = c.createLinearGradient(0, 70, 0, 128); s.addColorStop(0, "rgba(70,56,30,0)"); s.addColorStop(1, "rgba(70,56,30,0.6)"); c.fillStyle = s; c.fillRect(x, 70, 3 + Math.random() * 5, 58); }
    for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(${60 + Math.random() * 30 | 0},${100 + Math.random() * 40 | 0},50,0.45)`; c.beginPath(); c.arc(Math.random() * 128, 100 + Math.random() * 28, 2 + Math.random() * 4, 0, 7); c.fill(); }
  });
}
function texBolinha() { return canvasTex(32, 32, (c) => { const g = c.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.5, "rgba(255,255,255,0.7)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, 32, 32); }); }
// tubo de seção elíptica com largura e altura variando ao longo do caminho (q = [x, y, z, largura, altura])
function tuboVar(q, nSeg = 10) {
  const P3 = [], UV = [], I = []; let acc = 0;
  for (let k = 0; k < q.length; k++) {
    const a = q[Math.max(0, k - 1)], b = q[Math.min(q.length - 1, k + 1)];
    const t = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
    const lado = new THREE.Vector3(-t.z, 0, t.x); if (lado.lengthSq() < 1e-6) lado.set(1, 0, 0); lado.normalize();
    const cima = new THREE.Vector3().crossVectors(lado, t).normalize();
    if (k) acc += Math.hypot(q[k][0] - q[k - 1][0], q[k][1] - q[k - 1][1], q[k][2] - q[k - 1][2]);
    for (let s = 0; s <= nSeg; s++) {
      const ang = s / nSeg * Math.PI * 2, cx = Math.cos(ang) * q[k][3], cy = Math.sin(ang) * q[k][4];
      P3.push(q[k][0] + lado.x * cx + cima.x * cy, q[k][1] + lado.y * cx + cima.y * cy, q[k][2] + lado.z * cx + cima.z * cy); UV.push(s / nSeg, acc);
      if (k && s < nSeg) { const r0 = (k - 1) * (nSeg + 1) + s, r1 = k * (nSeg + 1) + s; I.push(r0, r1, r0 + 1, r0 + 1, r1, r1 + 1); }
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P3, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(UV, 2)); g.setIndex(I); g.computeVertexNormals();
  return g;
}
const MAT_JATO_VS = "varying vec2 vUv; varying vec3 vN; void main(){ vUv = uv; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }";
const MAT_JATO_FS = `uniform float tempo, fade; varying vec2 vUv; varying vec3 vN;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float ru(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x), f.y); }
void main(){
  vec2 p = vec2(vUv.x * 6.0, vUv.y * 3.0 - tempo * 4.5);
  float n = ru(p) * 0.6 + ru(p * 2.3 + 3.1) * 0.4;
  vec3 c = mix(vec3(0.22, 0.18, 0.11), vec3(0.47, 0.39, 0.24), n);
  c = mix(c, vec3(0.8, 0.76, 0.64), smoothstep(0.72, 0.9, ru(p * 3.7 - 1.3)) * 0.6);
  float luz = 0.6 + 0.4 * max(0.0, dot(vN, normalize(vec3(0.3, 1.0, 0.4))));
  gl_FragColor = vec4(c * luz, 0.93 * fade);
}`;
function criarEsgotos() {
  const tc = texConcreto(), bol = texBolinha();
  const matConc = new THREE.MeshLambertMaterial({ map: tc }), matTubo = new THREE.MeshLambertMaterial({ color: 0x77736b, side: THREE.DoubleSide });
  const matBoca = new THREE.MeshBasicMaterial({ color: 0x100d09 }), matTampa = new THREE.MeshLambertMaterial({ color: 0x3f8f5a }), espT = texEspuma();
  const matLimo = new THREE.MeshLambertMaterial({ color: 0x4d6a2c });
  const NG = 18 * F.esgoto.length, gp = new Float32Array(NG * 3);
  const gg = new THREE.BufferGeometry(); gg.setAttribute("position", new THREE.BufferAttribute(gp, 3));
  ESG.gotas = new THREE.Points(gg, new THREE.PointsMaterial({ color: 0x6b5634, map: bol, size: 0.16, transparent: true, opacity: 0.95, depthWrite: false, alphaTest: 0.05 })); ESG.gotas.frustumCulled = false; cena.add(ESG.gotas);
  F.esgoto.forEach((e, n) => {
    const tx = e.rx - e.x, tz = e.ry - e.y, m = Math.hypot(tx, tz) || 1, nx = tx / m, nz = tz / m;
    const grp = new THREE.Group(); grp.rotation.y = Math.atan2(nx, nz);
    const muro = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.0, 0.32), matConc); muro.position.set(0, 0.3, 0); grp.add(muro);
    for (const sx of [-1, 1]) { const asa = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.62, 0.8), matConc); asa.position.set(sx * 0.68, 0.12, 0.38); asa.rotation.y = sx * 0.25; grp.add(asa); }
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.08, 0.7), matConc); base.position.set(0, -0.12, 0.45); grp.add(base);
    const tubo = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.7, 20, 1, true), matTubo); tubo.rotation.x = Math.PI / 2; tubo.position.set(0, 0.32, 0.3); grp.add(tubo);
    const borda = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.05, 8, 20), matConc); borda.position.set(0, 0.32, 0.65); grp.add(borda);
    const boca = new THREE.Mesh(new THREE.CircleGeometry(0.25, 20), matBoca); boca.position.set(0, 0.32, 0.62); grp.add(boca);
    for (let k = 0; k < 5; k++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.07 + Math.random() * 0.05, 6, 4), matLimo); l.position.set((Math.random() - 0.5) * 1.2, -0.05 + Math.random() * 0.1, 0.18 + Math.random() * 0.15); l.scale.y = 0.5; grp.add(l); }
    const tampa = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.07, 20), matTampa); tampa.rotation.x = Math.PI / 2; tampa.position.set(0, 0.32, 0.68); tampa.visible = false; grp.add(tampa);
    fixar(grp, e.x, e.y, 0.05); cena.add(grp);
    const yAg = chao(e.rx, e.ry) + 0.17, yb = chao(e.x, e.y) + 0.05 + 0.32, q = [];
    for (let k = 0; k <= 6; k++) { const t = k / 6, d = 0.62 + t * 0.55, x = e.x + nx * d, z = e.y + nz * d, yc = Math.max(chao(x, z) + 0.04, yAg); q.push([x, yb + (yc - yb) * t * t, z, 0.11 + t * 0.05, 0.11 - t * 0.05]); }
    const dRest = Math.max(0.3, m - 1.17), nR = Math.max(2, Math.ceil(dRest / 0.25));
    for (let k = 1; k <= nR; k++) { const t = k / nR, d = 1.17 + t * dRest, x = e.x + nx * d, z = e.y + nz * d; q.push([x, Math.max(chao(x, z) + 0.035, yAg), z, 0.14 + t * 0.12, 0.05 - t * 0.025]); }
    const matJ = new THREE.ShaderMaterial({ uniforms: { tempo: AGUAS.uni.tempo, fade: { value: 1 } }, vertexShader: MAT_JATO_VS, fragmentShader: MAT_JATO_FS, transparent: true, depthWrite: false });
    const jato = new THREE.Mesh(tuboVar(q), matJ); jato.renderOrder = 3; cena.add(jato);
    const esp = new THREE.Mesh(new THREE.CircleGeometry(0.75, 24), new THREE.MeshBasicMaterial({ map: espT, color: 0xd9cfb2, transparent: true, opacity: 0.8, depthWrite: false }));
    esp.rotation.x = -Math.PI / 2; esp.position.set(e.rx, yAg + 0.02, e.ry); esp.renderOrder = 3; cena.add(esp);
    Object.assign(e, { cano: grp, tampa, jato, matJ, esp, aberto: true, fade: 1, nx, nz, m, q, yAg, i0: n * 18, id: n });
  });
}
function atualizarEsgotos(dt, p) {
  const gp = ESG.gotas.geometry.attributes.position.array;
  for (const e of F.esgoto) {
    const vis = visto(e.x, e.y); e.cano.visible = vis; e.jato.visible = vis && e.fade > 0.01; e.esp.visible = vis && e.fade > 0.01;
    if (!e.aberto) {
      if (e.fade > 0) { e.fade = Math.max(0, e.fade - dt * 0.5); e.matJ.uniforms.fade.value = e.fade; e.esp.material.opacity = 0.8 * e.fade; AGUAS.uni.esg.value[e.id] = e.fade; }
      for (let k = 0; k < 18; k++) gp[(e.i0 + k) * 3 + 1] = -999; continue;
    }
    e.esp.rotation.z += dt * 0.5; const s = 1 + Math.sin(G.t * 4 + e.x) * 0.1; e.esp.scale.set(s, s, 1);
    const qi = e.q[6];
    for (let k = 0; k < 18; k++) {
      const t = (G.t * 1.3 + k / 18) % 1, a = k * 2.399, r = 0.15 + t * 0.45, h = Math.sin(t * Math.PI) * 0.35;
      if (vis) gp.set([qi[0] + Math.cos(a) * r, qi[1] + 0.05 + h, qi[2] + Math.sin(a) * r], (e.i0 + k) * 3); else gp[(e.i0 + k) * 3 + 1] = -999;
    }
    if (!p.pulo && Math.hypot(e.x - p.x, e.y - p.z) < 1.2) machucar("Eca! Encostou no esgoto sem tratamento (−1 vida). Feche o cano a distância, com o botão de ação ou tocando nele.");
  }
  ESG.gotas.geometry.attributes.position.needsUpdate = true;
  for (const t of ESG.ete) if (t.cresce < 1) { t.cresce = Math.min(1, t.cresce + dt * 0.6); const k = 1 - (1 - t.cresce) ** 3; t.g.scale.set(k, k, k); }
  for (const t of ESG.ete) if (t.g.visible) for (const r of t.rodas) r.rotation.y += dt * 0.5;
}
// estação de tratamento de esgoto (aparece quando o núcleo fica limpo)
function criarETEs() {
  const conc = new THREE.MeshLambertMaterial({ color: 0xc8c4b8 }), agua = new THREE.MeshLambertMaterial({ color: 0x4f8d74 }), aguaL = new THREE.MeshLambertMaterial({ color: 0x5fa8c8 });
  const cinza = new THREE.MeshLambertMaterial({ color: 0x6f7378 }), parede = new THREE.MeshLambertMaterial({ color: 0xe9e2cf }), tel = new THREE.MeshLambertMaterial({ color: 0x3d6a8f });
  F.nucleos.forEach((n) => {
    if (!n.ete) return;
    const g = new THREE.Group(), rodas = [];
    for (const [x, z, a] of [[-1.6, -0.6, agua], [0.6, -0.6, aguaL]]) {
      const t = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.7, 24), conc); t.position.set(x, 0.35, z); g.add(t);
      const s = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.05, 24), a); s.position.set(x, 0.71, z); g.add(s);
      const br = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.08, 0.12), cinza); br.position.set(x, 0.82, z); const r = new THREE.Group(); r.position.set(x, 0, z); br.position.set(0, 0.82, 0); r.add(br); g.add(r); rodas.push(r);
    }
    const ret = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.6, 1.3), conc); ret.position.set(-0.5, 0.3, 1.3); g.add(ret);
    const ra = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.05, 1.1), aguaL); ra.position.set(-0.5, 0.61, 1.3); g.add(ra);
    const casa = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.9, 1.0), parede); casa.position.set(2.3, 0.45, 0.9); g.add(casa);
    const tc = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.12, 1.15), tel); tc.position.set(2.3, 0.96, 0.9); g.add(tc);
    const cano = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 2.6, 8), cinza); cano.rotation.z = Math.PI / 2; cano.position.set(-0.5, 0.2, -1.95); g.add(cano);
    g.rotation.y = n.eteRot || 0; fixar(g, n.ete[0], n.ete[1], 0.02); g.visible = false; cena.add(g);
    const rot = placaTexto(`ETE ${n.nome.toUpperCase()}`, "#3d6a8f", 0.02); fixar(rot, n.ete[0], n.ete[1], 2.6); rot.visible = false; cena.add(rot);
    ESG.ete.push({ n, g, rot, rodas, cresce: 1 });
  });
}
function mostrarETE(n) {
  const t = ESG.ete.find(t => t.n === n); if (!t) return;
  t.g.visible = t.rot.visible = true; t.cresce = 0; t.g.scale.set(0.01, 0.01, 0.01);
  G.depois.push(() => mostrarCarta({ tipo: "atlas", tag: `Saneamento · ${n.nome}`, titulo: "Estação de tratamento de esgoto", texto: `Com os canos ligados à rede coletora, o esgoto de ${n.nome} vai para uma estação de tratamento (ETE). Lá, tanques separam os sólidos e bactérias decompõem a matéria orgânica; só depois a água volta ao rio. Esgoto sem tratamento é uma das causas da piora da qualidade da água no médio e no baixo curso (Atlas, p. 75).`, pagina: "75" }));
}
function reiniciarEsgotos() {
  for (const e of F.esgoto) { e.aberto = true; e.fade = 1; e.matJ.uniforms.fade.value = 1; e.esp.material.opacity = 0.8; e.tampa.visible = false; AGUAS.uni.esg.value[e.id] = 1; }
  for (const t of ESG.ete) { t.g.visible = t.rot.visible = false; }
}

// ---------- escolas públicas (municipais e estaduais) ----------
const ESC = [];
function fachada(cor, faixa, andares, arcos) {
  return canvasTex(256, 64 * andares, (c, w, h) => {
    c.fillStyle = cor; c.fillRect(0, 0, w, h);
    for (let a = 0; a < andares; a++) {
      const y = a * 64;
      if (arcos) { c.fillStyle = "#e9e6de"; c.fillRect(0, y, w, 64); for (let i = 0; i < 8; i++) { c.fillStyle = "#4b5a66"; c.beginPath(); c.moveTo(i * 32 + 6, y + 58); c.lineTo(i * 32 + 6, y + 26); c.arc(i * 32 + 16, y + 26, 10, Math.PI, 0); c.lineTo(i * 32 + 26, y + 58); c.fill(); } c.fillStyle = "#c9c4b8"; c.fillRect(0, y + 60, w, 4); continue; }
      c.fillStyle = faixa; c.fillRect(0, y + 50, w, 14);
      for (let i = 0; i < 7; i++) { c.fillStyle = "#4b6a86"; c.fillRect(i * 36 + 8, y + 14, 22, 26); c.fillStyle = "rgba(255,255,255,.35)"; c.fillRect(i * 36 + 9, y + 15, 8, 24); }
    }
  });
}
function quadra(g, x, z, rx, coberta) {
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.2), new THREE.MeshLambertMaterial({ map: canvasTex(128, 80, (c) => { c.fillStyle = "#4f8f5e"; c.fillRect(0, 0, 128, 80); c.strokeStyle = "#fff"; c.lineWidth = 3; c.strokeRect(6, 6, 116, 68); c.beginPath(); c.moveTo(64, 6); c.lineTo(64, 74); c.stroke(); c.beginPath(); c.arc(64, 40, 12, 0, 7); c.stroke(); }) }));
  q.rotation.x = -Math.PI / 2; q.rotation.z = rx; q.position.set(x, 0.04, z); g.add(q);
  if (coberta) { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 2.1, 16, 1, true, -Math.PI / 2, Math.PI), new THREE.MeshLambertMaterial({ color: 0xb8bcc2, side: THREE.DoubleSide })); t.rotation.z = Math.PI / 2; t.scale.set(1, 1, 0.75); t.position.set(x, 0.85, z); g.add(t);
    for (const sx of [-0.95, 0.95]) for (const sz of [-0.55, 0.55]) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.85, 0.08), new THREE.MeshLambertMaterial({ color: 0x888888 })); c.position.set(x + sx, 0.42, z + sz); g.add(c); } }
}
function bandeira(g, x, z) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.2, 6), new THREE.MeshLambertMaterial({ color: 0xdddddd })); m.position.set(x, 1.1, z); g.add(m);
  const b = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.4), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, map: canvasTex(60, 40, (c) => { c.fillStyle = "#1f9b4b"; c.fillRect(0, 0, 60, 40); c.fillStyle = "#f2d22e"; c.beginPath(); c.moveTo(30, 5); c.lineTo(55, 20); c.lineTo(30, 35); c.lineTo(5, 20); c.fill(); c.fillStyle = "#24408e"; c.beginPath(); c.arc(30, 20, 8, 0, 7); c.fill(); }) }));
  b.position.set(x + 0.3, 1.95, z); g.add(b); return b;
}
function modeloEscola(e) {
  const g = new THREE.Group(), mun = e.rede === "municipal";
  const telha = new THREE.MeshLambertMaterial({ color: 0xb4553a, flatShading: true }), laje = new THREE.MeshLambertMaterial({ color: 0xbfbab0 }), muroM = new THREE.MeshLambertMaterial({ color: mun ? 0xe9e1c9 : 0xdcdcd4 });
  const bloco = (w, h, d, x, z, fach, cor = 0xf1e7cc) => { const mt = new THREE.MeshLambertMaterial({ map: fach }), lado = new THREE.MeshLambertMaterial({ color: cor });
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [lado, lado, laje, laje, mt, mt]); b.position.set(x, h / 2, z); g.add(b); return b; };
  const muro = (w, d) => { for (const [x, z, a, b] of [[0, -d / 2, w, 0.08], [0, d / 2, w, 0.08], [-w / 2, 0, 0.08, d], [w / 2, 0, 0.08, d]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(a, 0.35, b), muroM); m.position.set(x, 0.17, z); g.add(m); } };
  const chao = (w, d, cor) => { const c = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshLambertMaterial({ color: cor })); c.rotation.x = -Math.PI / 2; c.position.y = 0.02; g.add(c); };
  if (e.t === "ciep") {
    chao(6.4, 4.4, 0xcfc7b2); muro(6.6, 4.6);
    bloco(4.6, 1.9, 1.3, -0.6, -0.9, fachada("#e9e6de", "#c33", 3, true), 0xe9e6de);
    const top = new THREE.Mesh(new THREE.BoxGeometry(4.7, 0.12, 1.4), laje); top.position.set(-0.6, 1.96, -0.9); g.add(top);
    quadra(g, 1.6, 1.1, 0, true);
    const bib = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 1.1, 20), new THREE.MeshLambertMaterial({ color: 0xe9e6de })); bib.position.set(-2.1, 0.55, 1.2); g.add(bib);
    const tb = new THREE.Mesh(new THREE.ConeGeometry(0.85, 0.35, 20), laje); tb.position.set(-2.1, 1.27, 1.2); g.add(tb);
    e.bandeira = bandeira(g, -0.3, 1.6);
  } else if (e.t === "colegio") {
    chao(5.0, 3.8, 0xd8cfb5); muro(5.2, 4.0);
    bloco(3.4, 1.4, 1.2, -0.6, -0.9, fachada("#f1e7cc", mun ? "#2f6fb0" : "#2f8f5a", 2, false));
    const top = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.1, 1.3), laje); top.position.set(-0.6, 1.45, -0.9); g.add(top);
    quadra(g, 1.1, 0.9, 0, !mun);
    e.bandeira = bandeira(g, -1.9, 1.3);
  } else if (e.t === "creche") {
    chao(3.4, 2.8, 0xdccfae); muro(3.6, 3.0);
    bloco(2.2, 0.75, 1.1, -0.4, -0.5, fachada("#f6e3b8", "#e0782f", 1, false), 0xf6e3b8);
    const tl = new THREE.Mesh(new THREE.ConeGeometry(1.6, 0.55, 4), telha); tl.rotation.y = Math.PI / 4; tl.scale.set(1, 1, 0.55); tl.position.set(-0.4, 1.02, -0.5); g.add(tl);
    for (const [x, c] of [[0.6, 0xe0782f], [1.0, 0x6da7d3], [0.8, 0xf2c230]]) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), new THREE.MeshLambertMaterial({ color: c })); b.position.set(x, 0.12, 0.8); g.add(b); }
    const esc = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.35, 0.18), new THREE.MeshLambertMaterial({ color: 0xe0782f })); esc.position.set(-1.0, 0.18, 0.85); esc.rotation.z = 0.5; g.add(esc);
  } else {
    chao(4.2, 3.2, 0xd8cfb5); muro(4.4, 3.4);
    bloco(2.6, 0.9, 1.1, -0.5, -0.7, fachada("#f1e7cc", mun ? "#2f6fb0" : "#2f8f5a", 1, false));
    bloco(1.0, 0.9, 1.5, 1.3, -0.5, fachada("#f1e7cc", mun ? "#2f6fb0" : "#2f8f5a", 1, false));
    const tl = new THREE.Mesh(new THREE.ConeGeometry(1.9, 0.6, 4), telha); tl.rotation.y = Math.PI / 4; tl.scale.set(1, 1, 0.5); tl.position.set(-0.5, 1.2, -0.7); g.add(tl);
    const t2 = new THREE.Mesh(new THREE.ConeGeometry(0.95, 0.5, 4), telha); t2.rotation.y = Math.PI / 4; t2.scale.set(0.8, 1, 1.2); t2.position.set(1.3, 1.15, -0.5); g.add(t2);
    quadra(g, 0.4, 0.85, 0, false);
    e.bandeira = bandeira(g, -1.6, 1.0);
  }
  return g;
}
function criarEscolas() {
  for (const e of D.escolas || []) {
    const g = modeloEscola(e); g.rotation.y = e.rot || 0; g.scale.setScalar(0.6); fixar(g, e.x, e.y, 0); cena.add(g);
    const missao = F.numero === 2 && e.m;
    const rot = missao ? null : placaTexto(e.nome.toUpperCase(), e.rede === "municipal" ? "#2f6fb0" : "#2f8f5a", 0.009);
    if (rot) { fixar(rot, e.x, e.y, e.t === "ciep" ? 2.0 : 1.6); rot.visible = false; cena.add(rot); }
    ESC.push({ ...e, g, rot });
  }
}
function atualizarEscolas(p) {
  for (const e of ESC) {
    const d = Math.hypot(e.x - p.x, e.y - p.z); e.g.visible = d < 140 && visto(e.x, e.y);
    if (e.rot) e.rot.visible = d < 16 && e.g.visible;
    if (e.bandeira && e.g.visible) e.bandeira.rotation.y = Math.sin(G.t * 2 + e.x) * 0.25;
  }
}

// ---------- ajudantes: heróis dos capítulos anteriores aparecem quando chamados ----------
const AJUDA = { cool: 0, e: null };
function ajudantesDoCapitulo() { return ["hidrosfera", "atmosfera", "litosfera", "pirosfera"].slice(0, Math.max(0, F.numero - 1)); }
function chamarAjuda() {
  if (!G || modo !== "jogo" || voando()) return;
  const lista = ajudantesDoCapitulo(); if (!lista.length) return;
  if (AJUDA.cool > 0) return aviso(`Os ajudantes estão descansando. Chame de novo em ${Math.ceil(AJUDA.cool)} s.`, 2.5);
  const p = G.p, fogo = (F.numero === 4 && fogoPerto(p, 12)) || (F.numero === 5 && fogoPerto5(p, 16));
  const PODER = { hidrosfera: fogo ? "apaga o fogo com o jato d'água" : "água fresca: +1 vida", atmosfera: fogo ? "chama a chuva sobre o fogo" : "sopro do alto: abre a névoa em volta", litosfera: fogo ? "faz um aceiro de pedras" : "escudo de pedra: 20 s sem se machucar", pirosfera: "luz e calor para as plantas: +40 pontos" };
  escolher({ tag: "Chamar ajuda", titulo: "Quem vem ajudar?", texto: `Os heróis dos capítulos anteriores ajudam por alguns segundos e voltam. O herói deste capítulo continua sendo a ${NOMES[F.heroi]}.`, livre: true,
    op: [...lista.filter(h => !(fogo && F.numero === 5 && h === "pirosfera")).map(h => ({ t: `${NOMES[h]}: ${PODER[h]}`, h })), { t: "Cancelar", h: null }] }, (o) => { if (o.h) usarAjudante(o.h, fogo); });
}
function aparecerAjudante(id, x, z) {
  if (AJUDA.e) PERS[AJUDA.e.id].spr.visible = false;
  AJUDA.e = { id, x, z, face: "frente", flip: false, anda: false, t: 0, pulo: 0, dano: 0, inv: 0, jato: false, tj: 0, festa: true, vida: 4 };
  PERS[id].spr.visible = true; som("item");
}
function usarAjudante(h, fogo) {
  AJUDA.cool = 40; const p = G.p;
  if (fogo && F.numero === 5) { aparecerAjudante(h, fogo.x + 2.5, fogo.z + 1.5); AJUDA.e.vida = 5; apagar5(fogo, h); return; }
  if (fogo) { aparecerAjudante(h, fogo.x + 2.5, fogo.z + 1.5); AJUDA.e.vida = 5; apagarCom(fogo, h); return; }
  aparecerAjudante(h, p.x + 1.6, p.z + 1.2);
  if (h === "hidrosfera") { if (G.vidas < G.vmax) { G.vidas++; aviso("A Hidrosfera trouxe água fresca: +1 vida!", 3); } else { G.pontos += 30; aviso("Água fresca! As vidas já estavam cheias (+30 pontos).", 3); } }
  if (h === "atmosfera") { revelar(p.x, p.z, 70); aviso("Sopro do alto! A Atmosfera abriu a névoa em volta.", 3); }
  if (h === "litosfera") { p.inv = 20; aviso("Escudo de pedra da Litosfera: 20 s sem se machucar!", 3); }
  if (h === "pirosfera") { G.pontos += 40; aviso("A Pirosfera trouxe luz e calor: as plantas fazem fotossíntese e crescem (+40 pontos).", 3); }
}
function atualizarAjuda(dt) {
  if (AJUDA.cool > 0) AJUDA.cool -= dt;
  if (!G.avisouAjuda && G.t > 10 && ajudantesDoCapitulo().length && modo === "jogo") { G.avisouAjuda = true; aviso(`Precisa de uma força? ${matchMedia("(pointer:coarse)").matches ? "O botão Ajuda" : "A tecla H"} chama os heróis dos capítulos anteriores por alguns segundos.`, 5); }
  const b = $("t-ajuda"); if (b) b.classList.toggle("espera", AJUDA.cool > 0);
  const e = AJUDA.e; if (!e) return;
  e.vida -= dt; e.t += dt;
  if (e.vida <= 0) { PERS[e.id].spr.visible = false; if (PERS[e.id].sombra) PERS[e.id].sombra.visible = false; AJUDA.e = null; return; }
  posicionarPersonagem(e);
}
// herói da fase: depois que ele entra no time, as missões principais são dele
function exigeHeroi(c, verbo) {
  if (!c || !G.heroiNoTime || G.p.id === F.heroi) return c;
  return { tipo: "chamarHeroi", txt: `${verbo}: é missão da ${NOMES[F.heroi]}`, rotulo: NOMES[F.heroi], dica: true };
}

// janela de decisão: cada opção traz uma explicação; nas livres, qualquer escolha fecha
function escolher(pp, fim) {
  modo = "escolha"; const ov = $("ov-escolha"); ov.classList.remove("oculto");
  $("ec-tag").textContent = pp.tag || "Desafio"; $("ec-tit").textContent = pp.titulo; $("ec-txt").textContent = pp.texto; $("ec-ret").textContent = ""; $("ec-seguir").classList.add("oculto");
  const ops = pp.livre ? pp.op : pp.op.slice().sort(() => Math.random() - 0.5); let erros = 0;
  $("ec-opcoes").innerHTML = ops.map((o, i) => `<button type="button" data-i="${i}">${esc(o.t)}</button>`).join("");
  const fechar = (r) => { ov.classList.add("oculto"); modo = "jogo"; if (fim) fim(r); };
  $("ec-opcoes").querySelectorAll("button").forEach(b => b.onclick = () => {
    const o = ops[+b.dataset.i];
    if (pp.livre) { som("item"); return fechar(o); }
    if (o.ok) { som("certo"); b.classList.add("certa"); $("ec-opcoes").querySelectorAll("button").forEach(x => x.disabled = true); if (!erros) G.pontos += 80;
      $("ec-ret").textContent = o.ret; $("ec-seguir").classList.remove("oculto"); $("ec-seguir").onclick = () => fechar(o); $("ec-seguir").focus(); }
    else { som("errado"); erros++; b.classList.add("errada"); b.disabled = true; $("ec-ret").textContent = o.ret + " Tente outra resposta."; }
  });
}
function escolherSeq(passos, fim, i = 0) { if (i >= passos.length) return fim && fim(); escolher(passos[i], () => escolherSeq(passos, fim, i + 1)); }
// seletor das camadas (geologia, relevo, solos) com botão de fechar
function abrirCamadas() {
  const m = $("camadas-menu"); m.classList.toggle("oculto");
  m.querySelectorAll("button[data-m]").forEach(b => b.classList.toggle("ativo", +b.dataset.m === L3.modo));
}
function ligarCamada(n) {
  L3.modo = n; L3.uni.modo.value = n; som("item"); $("btn-mapa3").classList.toggle("ativo", n > 0); legenda3(); $("camadas-menu").classList.add("oculto");
  aviso(n ? `Camada: ${CAMADAS3[n]}. Toque em “Onde estou?” para ver a legenda.` : "Camadas desligadas: o mapa volta ao normal.", 3);
}
// menu: escolha do capítulo
function montarPerfis() {
  const rec = recomendarPerfil();
  document.querySelectorAll("#perfis button[data-p]").forEach(b => {
    b.setAttribute("aria-pressed", b.dataset.p === PERFIL);
    b.onclick = () => { const p = b.dataset.p; try { localStorage.setItem("expedicao_perfil", p); } catch {} if (p !== PERFIL) { const u = new URL(location.href); u.searchParams.set("modo", p); location.href = u.toString(); } };
  });
  $("perfil-dica").textContent = `Recomendado para este aparelho: ${rec === "celular" ? "Celular ou tablet" : "Computador"}.${PERFIL !== rec ? " Você escolheu o outro modo." : ""}`;
}
function irCap(c, escolhido) {
  try { localStorage.setItem("expedicao_cap", c); if (escolhido) sessionStorage.setItem("expedicao_escolha", c); else sessionStorage.removeItem("expedicao_escolha"); } catch {}
  if (c !== CAP) { const u = new URL(location.href); u.searchParams.set("cap", c); location.href = u.toString(); }
}
// capítulo que o cartão do menu oferece: na carreira, o próximo do jogador (a não ser que ele tenha escolhido rejogar um já feito)
function capDoCartao(nome) {
  const C = window.CARREIRA; if (!C || TESTE || C.modo() !== "carreira") return CAP;
  let e = 0; try { e = +sessionStorage.getItem("expedicao_escolha") || 0; } catch {}
  if (e === CAP && C.liberado(nome, CAP)) return CAP;
  return C.proximo(nome) || CAP;
}
function nomeDoMenu() { return $("nome").value.trim() || (window.CARREIRA ? CARREIRA.nomeSalvo() : ""); }
function desenharCarreira() {
  const C = window.CARREIRA; if (!C) return;
  const m = C.modo(), nome = nomeDoMenu(), f = C.feitos(nome), prox = C.proximo(nome), disp = C.disponiveis();
  document.querySelectorAll("#modos button[data-modo]").forEach(b => b.setAttribute("aria-pressed", b.dataset.modo === m));
  const alvo = capDoCartao(nome), c = C.CAPS[alvo - 1] || C.CAPS[0], nf = disp.filter(n => f[n]).length;
  $("cc-num").textContent = `Capítulo ${alvo} de ${C.CAPS.length}`;
  $("cc-tit").textContent = c.nome; $("cc-desc").textContent = c.desc;
  const vistos = new Set(["lontrilha", ...encontrados()]);
  $("cc-img").src = `img/${vistos.has(c.heroi) ? c.heroi : "lontrilha"}_menu.webp?v=3`;
  let prog = "";
  if (m === "carreira") prog = !nome ? "Entre com a sua conta do Atlas para guardar o seu andamento."
    : !prox ? `${nome}, você concluiu todos os ${disp.length} capítulos que estão no ar! O capítulo 5 chega em breve. Enquanto isso, rejogue qualquer um.`
    : nf ? `${nome}: ${nf} de ${disp.length} capítulos concluídos.` : `${nome}, a sua expedição começa aqui.`;
  else if (f[alvo]) prog = `Você já concluiu este capítulo${f[alvo].pontos ? ` (melhor resultado: ${Number(f[alvo].pontos).toLocaleString("pt-BR")} pontos)` : ""}.`;
  $("cc-prog").textContent = prog;
  const btn = $("btn-jogar"); btn.dataset.ir = alvo !== CAP ? String(alvo) : "";
  btn.textContent = alvo !== CAP ? `Ir para o capítulo ${alvo}` : m === "carreira" && f[alvo] ? "Jogar de novo" : m === "carreira" && nf ? "Continuar" : "Jogar";
  $("capitulos").innerHTML = C.CAPS.map(k => {
    const ar = C.noAr(k), feito = !!f[k.n], trav = ar && m === "carreira" && !TESTE && !C.liberado(nome, k.n);
    const est = !ar ? "Em breve" : feito ? "✓ Concluído" : trav ? `Depois do cap. ${k.n - 1}` : m === "carreira" && k.n === prox ? "Próximo" : "Disponível";
    return `<button type="button" data-cap="${k.n}" aria-pressed="${k.n === alvo}"${!ar || trav ? " disabled" : ""} class="${feito ? "feito" : ""}${!ar ? " embreve" : ""}"><b>${k.n}. ${esc(k.nome)}</b><small>${est}</small></button>`;
  }).join("");
  $("capitulos").querySelectorAll("button[data-cap]:not([disabled])").forEach(b => b.onclick = () => { const n = +b.dataset.cap; if (n === CAP) { try { sessionStorage.setItem("expedicao_escolha", n); } catch {} desenharCarreira(); } else irCap(n, true); });
}
function montarCapitulos() {
  montarPerfis();
  document.querySelectorAll("#modos button[data-modo]").forEach(b => b.onclick = () => { CARREIRA.mudarModo(b.dataset.modo); desenharCarreira(); });
  let tNome = 0; $("nome").addEventListener("input", () => { clearTimeout(tNome); tNome = setTimeout(desenharCarreira, 250); });
  CARREIRA.aoMudar(desenharCarreira);
  desenharCarreira();
  $("titulo-missoes").textContent = `Capítulo ${CAP} · ${F.nome}`;
  $("l-gotas").textContent = F.item.Varias;
  if (CAP === 2) document.body.classList.add("cap2");
  if (CAP === 3) document.body.classList.add("cap3");
  if (CAP === 4) document.body.classList.add("cap3", "cap4");
  if (CAP === 5) document.body.classList.add("cap5");
}

/* =====================================================================
   ÁGUAS: rios animados, inundações visíveis e corridas de massa
   ===================================================================== */
let DET = null;
const AGUAS = { mesh: null, cheia: null, uni: { tempo: { value: 0 }, turb: { value: 0 }, nivel: { value: 0 }, esg: { value: new Array(16).fill(1) }, agro: { value: 1 }, aguaA: { value: new THREE.Vector3(...ESTILO.aguaA) }, aguaB: { value: new THREE.Vector3(...ESTILO.aguaB) }, texAgua: { value: null }, usaTexAgua: { value: 0 } }, corridas: [], ativa: null, esfriar: 0 };
// esgoto no rio: a partir de cada saída, a água suja desce o rio pelas células de água (busca em largura), clareando com a distância
let SUJO = null, SUJO_ID = null, AGRO = null;
function calcularAgro() {
  AGRO = null; if (!F.agro || !F.agro.rio || !AGF) return; AGRO = new Float32Array(AGW * AGH); const r = F.agro.rio;
  for (let s = 0; s < r.length - 1; s++) { const [ax, az] = r[s], [bx, bz] = r[s + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 0.5));
    for (let t = 0; t <= n; t++) { const x = ax + (bx - ax) * t / n, z = az + (bz - az) * t / n;
      for (let dj = -4; dj <= 4; dj++) for (let di = -4; di <= 4; di++) { const i = Math.round(x) + di, j = Math.round(z) + dj; if (i < 0 || j < 0 || i >= AGW || j >= AGH || !AGF[j * AGW + i]) continue;
        const v = Math.max(0, 1 - Math.hypot(i - x, j - z) / 4.5); if (v > AGRO[j * AGW + i]) AGRO[j * AGW + i] = v; } } }
}
function calcularSujo() {
  SUJO = null; if (!AGF) return; if (!F.esgoto || !F.esgoto.length) { calcularAgro(); return; }
  SUJO = new Float32Array(AGW * AGH); SUJO_ID = new Uint8Array(AGW * AGH); const L = 46;
  calcularAgro();
  F.esgoto.forEach((e, id) => {
    const i0 = Math.round(e.rx), j0 = Math.round(e.ry); if (!AGF[j0 * AGW + i0]) return;
    const dist = new Map([[j0 * AGW + i0, 0]]), fila = [j0 * AGW + i0];
    for (let h = 0; h < fila.length; h++) {
      const k = fila[h], d = dist.get(k), i = k % AGW, j = (k - i) / AGW, a = altEm(i, j);
      const v = Math.pow(Math.max(0, 1 - d / L), 1.4); if (v > SUJO[k]) { SUJO[k] = v; SUJO_ID[k] = id; }
      if (d >= L) continue;
      for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) {
        const ii = i + di, jj = j + dj, kk = jj * AGW + ii; if (ii < 0 || jj < 0 || ii >= AGW || jj >= AGH || !AGF[kk] || dist.has(kk)) continue;
        const sobe = altEm(ii, jj) - a; if (sobe > 0.8 && d > 2) continue;           // só desce o rio (com folga nas partes planas)
        dist.set(kk, d + (di && dj ? 1.41 : 1) + Math.max(0, sobe) * 2); fila.push(kk);
      }
    }
  });
}
function sombreadorAgua(mat, tipo) {
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, { det: { value: DET }, nevoa: { value: NV.tex }, tempo: AGUAS.uni.tempo, turb: AGUAS.uni.turb, nivel: AGUAS.uni.nivel, dimW: { value: DW }, dimH: { value: DH }, esg: AGUAS.uni.esg, agroK: AGUAS.uni.agro, aguaA: AGUAS.uni.aguaA, aguaB: AGUAS.uni.aguaB, texAgua: AGUAS.uni.texAgua, usaTexAgua: AGUAS.uni.usaTexAgua });
    const rio = tipo !== "cheia";
    sh.vertexShader = "attribute vec2 fluxo;\nattribute float borda;\nvarying vec2 vFluxo;\nvarying float vBorda;\nvarying float vSujo;\nuniform float nivel;\n" + (rio ? "attribute float sujo;\nattribute float esgId;\nattribute float agro;\nuniform float esg[16];\nuniform float agroK;\nvarying float vAgro;\n" : "") + sh.vertexShader
      .replace("#include <begin_vertex>", "#include <begin_vertex>\n vFluxo = fluxo; vBorda = borda;\n" + (rio ? " vSujo = 0.0; for (int q = 0; q < 16; q++) { if (abs(float(q) - esgId) < 0.5) vSujo = sujo * esg[q]; }\n vAgro = agro * agroK;\n" : " vSujo = 0.0;\n") + (tipo === "cheia" ? " transformed.y += nivel * 0.85 - 0.4;\n" : ""));
    sh.fragmentShader = "uniform sampler2D det;\nuniform sampler2D nevoa;\nuniform float tempo, turb, nivel, dimW, dimH;\nuniform vec3 aguaA, aguaB;\nuniform sampler2D texAgua;\nuniform float usaTexAgua;\nvarying vec2 vFluxo;\nvarying float vBorda;\nvarying float vSujo;\n" + (rio ? "varying float vAgro;\n" : "") + sh.fragmentShader
      .replace("#include <map_fragment>", `#include <map_fragment>
 vec2 pm = vec2(vMapUv.x * dimW, (1.0 - vMapUv.y) * dimH);
 float r1 = texture2D(det, pm * 0.23 - vFluxo * tempo * 0.09).r, r2 = texture2D(det, pm * 0.61 - vFluxo * tempo * 0.21 + vec2(tempo * 0.013)).r;
 float onda = r1 * 0.6 + r2 * 0.4;
 vec3 limpa = mix(aguaA, aguaB, onda);
 if (usaTexAgua > 0.5) limpa *= texture2D(texAgua, pm * 0.35 - vFluxo * tempo * 0.12).rgb * 1.8;
 vec3 barrenta = vec3(0.4, 0.3, 0.18);
 diffuseColor.rgb = mix(limpa, barrenta, ${tipo === "cheia" ? "0.88" : "turb * 0.7"});
 float espuma = smoothstep(0.2, 0.55, vBorda) * (1.0 - smoothstep(0.65, 0.95, vBorda)) * (0.25 + onda * 0.6) + smoothstep(0.84, 0.96, r2) * 0.3;
 diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.93, 0.95, 0.94), clamp(espuma, 0.0, 0.8));
 diffuseColor.rgb += vec3(0.9, 0.85, 0.7) * pow(max(0.0, r2 - 0.72) * 3.4, 3.0) * (1.0 - turb) * (1.0 - vSujo);
 ${tipo === "cheia" ? "" : `if (vAgro > 0.01) {
   float a1 = texture2D(det, pm * 0.7 - vFluxo * tempo * 0.25).r;
   vec3 ven = mix(vec3(0.5, 0.56, 0.16), vec3(0.72, 0.76, 0.26), a1);
   diffuseColor.rgb = mix(diffuseColor.rgb, ven, clamp(vAgro * (0.55 + 0.3 * a1), 0.0, 0.75));
 }`}
 if (vSujo > 0.01) {
   float e1 = texture2D(det, pm * 0.5 - vFluxo * tempo * 0.35).r, e2 = texture2D(det, pm * 1.3 - vFluxo * tempo * 0.6 + vec2(0.37)).r;
   vec3 suja = mix(vec3(0.24, 0.21, 0.13), vec3(0.42, 0.36, 0.22), e1);
   suja = mix(suja, vec3(0.74, 0.7, 0.58), smoothstep(0.7, 0.92, e2) * 0.55 * smoothstep(0.25, 0.8, vSujo));
   diffuseColor.rgb = mix(diffuseColor.rgb, suja, clamp(vSujo * (0.8 + 0.3 * e1), 0.0, 0.9));
 }
 float nv = smoothstep(0.05, 0.9, texture2D(nevoa, vMapUv).r);
 if (nv < 0.02) discard;
 diffuseColor.a *= nv * (1.0 - smoothstep(0.35, 1.0, vBorda))${tipo === "cheia" ? " * smoothstep(0.03, 0.35, nivel)" : ""};`);
  };
  return mat;
}
function criarAgua() {
  if (!AGF) return;
  calcularSujo();
  const W1 = AGW + 1, idx = new Int32Array(W1 * (AGH + 1)).fill(-1), P3 = [], UV = [], FL = [], BD = [], I = [], SJ = [], SI = [];
  const AG3 = [], sujoEm = (i, j) => { let ag = 0; if (AGRO) for (const [a, b] of [[i, j], [i - 1, j], [i, j - 1], [i - 1, j - 1]]) if (a >= 0 && b >= 0 && a < AGW && b < AGH) ag = Math.max(ag, AGRO[b * AGW + a]); AG3.push(ag); let m = 0, id = 0; if (SUJO) for (const [a, b] of [[i, j], [i - 1, j], [i, j - 1], [i - 1, j - 1]]) { if (a < 0 || b < 0 || a >= AGW || b >= AGH) continue; const v = SUJO[b * AGW + a]; if (v > m) { m = v; id = SUJO_ID[b * AGW + a]; } } SJ.push(m); SI.push(id); };
  const vert = (i, j) => {
    const k = j * W1 + i; if (idx[k] >= 0) return idx[k];
    const x = i - 0.5, z = j - 0.5; idx[k] = P3.length / 3; sujoEm(i, j);
    P3.push(x, chao(x, z) + 0.16, z); UV.push(x / DW, 1 - z / DH);
    let fx = altEm(x - 1.5, z) - altEm(x + 1.5, z), fz = altEm(x, z - 1.5) - altEm(x, z + 1.5); const L = Math.hypot(fx, fz) || 1; FL.push(fx / L, fz / L);
    let seca = 0; for (let dj = -2; dj <= 1; dj++) for (let di = -2; di <= 1; di++) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= AGW || jj >= AGH || !AGF[jj * AGW + ii]) seca++; }
    BD.push(Math.min(1, seca / 16 * 1.8)); return idx[k];
  };
  for (let j = 0; j < AGH; j++) for (let i = 0; i < AGW; i++) {
    if (!AGF[j * AGW + i] || (CEL && AGF[j * AGW + i] !== 4 && !(SUJO && SUJO[j * AGW + i] > 0) && !(AGRO && AGRO[j * AGW + i] > 0))) continue;   // no celular, só os rios principais (e os trechos com esgoto) ganham a água animada
    const a = vert(i, j), b = vert(i + 1, j), c = vert(i, j + 1), d = vert(i + 1, j + 1); I.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P3, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(UV, 2));
  g.setAttribute("fluxo", new THREE.Float32BufferAttribute(FL, 2)); g.setAttribute("borda", new THREE.Float32BufferAttribute(BD, 1)); g.setIndex(I); g.computeVertexNormals();
  if (SJ) { g.setAttribute("sujo", new THREE.Float32BufferAttribute(SJ, 1)); g.setAttribute("esgId", new THREE.Float32BufferAttribute(SI, 1)); g.setAttribute("agro", new THREE.Float32BufferAttribute(AG3, 1)); }
  const branco = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); branco.needsUpdate = true;
  const mat = sombreadorAgua(new THREE.MeshLambertMaterial({ map: branco, transparent: true, opacity: 0.9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }), "rio");
  AGUAS.mesh = new THREE.Mesh(g, mat); AGUAS.mesh.renderOrder = 2; AGUAS.mesh.frustumCulled = false; cena.add(AGUAS.mesh);
}
// inundação: lâmina d'água que sobe nas várzeas de risco alto (Atlas, p. 83) durante as tempestades
function criarCheia() {
  if (F.numero !== 2) return;
  const W1 = GW + 1, idx = new Int32Array(W1 * (GH + 1)).fill(-1), P3 = [], UV = [], FL = [], BD = [], I = [];
  const dentro = (i, j) => i >= 0 && j >= 0 && i < GW && j < GH && BAC(i, j) && INUND(i, j) >= 3;
  const vert = (i, j) => {
    const k = j * W1 + i; if (idx[k] >= 0) return idx[k];
    const x = (i - 0.5) * P, z = (j - 0.5) * P; idx[k] = P3.length / 3;
    P3.push(x, chao(x, z), z); UV.push(x / DW, 1 - z / DH); FL.push(0.7, 0.7);
    let seca = 0; for (let dj = -2; dj <= 1; dj++) for (let di = -2; di <= 1; di++) if (!dentro(i + di, j + dj)) seca++;
    BD.push(Math.min(1, seca / 16 * 1.8)); return idx[k];
  };
  for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) { if (!dentro(i, j)) continue; const a = vert(i, j), b = vert(i + 1, j), c = vert(i, j + 1), d = vert(i + 1, j + 1); I.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P3, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(UV, 2));
  g.setAttribute("fluxo", new THREE.Float32BufferAttribute(FL, 2)); g.setAttribute("borda", new THREE.Float32BufferAttribute(BD, 1)); g.setIndex(I); g.computeVertexNormals();
  const branco = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); branco.needsUpdate = true;
  const mat = sombreadorAgua(new THREE.MeshLambertMaterial({ map: branco, transparent: true, opacity: 0.85, depthWrite: false }), "cheia");
  AGUAS.cheia = new THREE.Mesh(g, mat); AGUAS.cheia.renderOrder = 3; AGUAS.cheia.frustumCulled = false; AGUAS.cheia.visible = false; cena.add(AGUAS.cheia);
}
// corridas de massa: caminhos pela maior declividade, a partir das áreas do Atlas (p. 83)
function criarCorridas() {
  if (F.numero !== 2) return;
  const cand = [];
  for (let j = 2; j < GH - 2; j += 2) for (let i = 2; i < GW - 2; i += 2) if (BAC(i, j) && (HACH(i, j) & 2)) cand.push([i * P, j * P, altEm(i * P, j * P)]);
  cand.sort((a, b) => b[2] - a[2]);
  const ini = [];
  for (const c of cand) { if (ini.length >= 16) break; if (ini.every(o => Math.hypot(o[0] - c[0], o[1] - c[1]) > 45)) ini.push(c); }
  for (const [x0, z0] of ini) {
    const cam = [[x0, z0]]; let x = x0, z = z0, plano = 0;
    for (let k = 0; k < 160; k++) {
      let best = null, bh = altEm(x, z);
      for (let a = 0; a < 16; a++) { const nx = x + Math.cos(a * 0.3927) * 1.2, nz = z + Math.sin(a * 0.3927) * 1.2, h = altEm(nx, nz); if (h < bh - 0.01) { bh = h; best = [nx, nz]; } }
      if (!best) break; const queda = altEm(x, z) - bh; [x, z] = best; cam.push([x, z]);
      plano = queda < 0.8 ? plano + 1 : 0; if (plano > 12 || aguaEm(x, z) === 4) break;
    }
    if (cam.length < 25) continue;
    const c = { cam, ...malhaCorrida(cam) }; AGUAS.corridas.push(c);
  }
}
function malhaCorrida(cam) {
  const P3 = [], UV = [], I = [], n = cam.length;
  for (let k = 0; k < n; k++) {
    const a = cam[Math.max(0, k - 1)], b = cam[Math.min(n - 1, k + 1)]; let tx = b[0] - a[0], tz = b[1] - a[1]; const L = Math.hypot(tx, tz) || 1; tx /= L; tz /= L;
    const w = 0.5 + 0.9 * Math.min(1, k / 12) * (1 - 0.4 * k / n), [x, z] = cam[k], y = chao(x, z) + 0.1;
    P3.push(x - tz * w, y, z + tx * w, x + tz * w, y, z - tx * w); UV.push((x - tz * w) / DW, 1 - (z + tx * w) / DH, (x + tz * w) / DW, 1 - (z - tx * w) / DH);
    if (k) { const a0 = 2 * k - 2; I.push(a0, a0 + 2, a0 + 1, a0 + 1, a0 + 2, a0 + 3); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P3, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(UV, 2)); g.setIndex(I); g.computeVertexNormals();
  const cicatriz = g.clone(); cicatriz.setDrawRange(0, Math.floor(n * 0.45) * 6);
  const branco = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); branco.needsUpdate = true;
  const mk = (cor, op) => { const m = new THREE.MeshLambertMaterial({ color: cor, map: branco, transparent: true, opacity: op, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    m.onBeforeCompile = sh => { sh.uniforms.nevoa = { value: NV.tex }; sh.fragmentShader = "uniform sampler2D nevoa;\n" + sh.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\n float nv = smoothstep(0.05, 0.9, texture2D(nevoa, vMapUv).r);\n if (nv < 0.02) discard;\n diffuseColor.a *= nv;"); }; return m; };
  const marca = new THREE.Mesh(cicatriz, mk(0x8a6a48, 0.75)); marca.renderOrder = 2; marca.frustumCulled = false; cena.add(marca);
  g.setDrawRange(0, 0); const lama = new THREE.Mesh(g, mk(0x4e3420, 0.95)); lama.renderOrder = 3; lama.frustumCulled = false; cena.add(lama);
  const pedras = []; for (let i = 0; i < 6; i++) { const s = sprite(texPedra(), 1); s.visible = false; cena.add(s); pedras.push(s); }
  return { marca, lama, pedras };
}
let _texPedra = null;
function texPedra() { return _texPedra || (_texPedra = canvasTex(64, 64, c => { c.fillStyle = "#6d5a48"; c.strokeStyle = "#2b2118"; c.lineWidth = 5; c.beginPath(); c.moveTo(10, 40); c.lineTo(20, 14); c.lineTo(46, 10); c.lineTo(58, 34); c.lineTo(40, 56); c.lineTo(16, 54); c.closePath(); c.fill(); c.stroke(); })); }
function refazerAguas() {
  for (const m of [AGUAS.mesh, AGUAS.cheia]) if (m) { cena.remove(m); m.geometry.dispose(); }
  for (const c of AGUAS.corridas) { cena.remove(c.marca, c.lama, ...c.pedras); }
  AGUAS.mesh = AGUAS.cheia = null; AGUAS.corridas = []; criarAgua(); criarCheia(); criarCorridas();
}
function atualizarAguas(dt) {
  AGUAS.uni.tempo.value += dt;
  if (F.numero !== 2 || !G || !G.clima) { AGUAS.uni.turb.value = 0; return; }
  const e = TEMPOS[G.clima.i % TEMPOS.length].e, alvo = e === "tempestade" ? 1 : e === "chuva" ? 0.3 : 0;
  G.cheia = (G.cheia || 0) + (alvo - (G.cheia || 0)) * Math.min(1, dt * (alvo > (G.cheia || 0) ? 0.09 : 0.05));
  AGUAS.uni.nivel.value = G.cheia; AGUAS.uni.turb.value += ((e === "chuva" || e === "tempestade" ? 0.8 : 0.05) - AGUAS.uni.turb.value) * Math.min(1, dt * 0.2);
  if (AGUAS.cheia) AGUAS.cheia.visible = G.cheia > 0.02;
  // corrida de massa: começa perto do jogador durante a tempestade
  const p = G.p; AGUAS.esfriar -= dt;
  if (!AGUAS.ativa && e === "tempestade" && AGUAS.esfriar <= 0 && !voando()) {
    let melhor = null, dm = 70;
    for (const c of AGUAS.corridas) for (let k = 0; k < c.cam.length; k += 4) { const d = Math.hypot(c.cam[k][0] - p.x, c.cam[k][1] - p.z); if (d < dm) { dm = d; melhor = c; } }
    if (melhor) { AGUAS.ativa = { c: melhor, s: -2.5 }; AGUAS.esfriar = 35; aviso("Corrida de massa! Lama, pedras e troncos descem o vale com a chuva forte. Saia do caminho da lama!", 4); som("trovao"); }
  }
  const A = AGUAS.ativa;
  if (A) {
    A.s += dt * 9; const n = A.c.cam.length, k = Math.max(0, Math.min(n - 1, Math.floor(A.s)));
    A.c.lama.geometry.setDrawRange(0, k * 6);
    for (let i = 0; i < A.c.pedras.length; i++) { const kk = Math.max(0, k - i * 2), [x, z] = A.c.cam[kk]; const s = A.c.pedras[i]; s.visible = k > 0 && k < n - 1; s.position.set(x + Math.sin(i * 7 + G.t * 5) * 0.6, chao(x, z) + 0.5 + Math.abs(Math.sin(G.t * 9 + i)) * 0.6, z + Math.cos(i * 5 + G.t * 4) * 0.6); s.scale.setScalar(0.6 + (i % 3) * 0.25); }
    if (k > 0 && !voando()) { for (let i = Math.max(0, k - 30); i <= k; i++) { const [x, z] = A.c.cam[i]; if (Math.hypot(x - p.x, z - p.z) < 1.7) { machucar("A corrida de massa te alcançou (−1 vida). Em temporais, fique longe dos vales e das encostas de risco (Atlas, p. 82 e 83)."); break; } } }
    if (A.s > n + 25) { A.c.lama.geometry.setDrawRange(0, 0); for (const s of A.c.pedras) s.visible = false; A.c.marca.geometry.setDrawRange(0, (n - 1) * 6); AGUAS.ativa = null; }
  }
}

/* =====================================================================
   CAMPO: lavouras (assentamentos de São José da Boa Morte, Quizanga e Marubaí, Atlas p. 31 e 35)
   e bois nos pastos (pecuária extensiva, Atlas p. 80)
   ===================================================================== */
const CAMPO = { tipos: {}, plantas: {}, solo: null, bois: [], boiMesh: null };
function geoJunta(partes) {   // junta geometrias com cor por vértice: [[geo, [r,g,b]], ...]
  const P3 = [], C3 = [];
  for (const [g0, cor] of partes) { const g = g0.index ? g0.toNonIndexed() : g0, a = g.attributes.position.array; for (let i = 0; i < a.length; i += 3) { P3.push(a[i], a[i + 1], a[i + 2]); C3.push(...cor); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P3, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(C3, 3)); g.computeVertexNormals(); return g;
}
function criarCampo() {
  if (!D.lavouras) return;
  const T = (g, x, y, z) => { g.translate(x, y, z); return g; }, branco = [1, 1, 1], tronco = [0.45, 0.32, 0.2];
  const kinds = {
    pomar: geoJunta([[T(new THREE.IcosahedronGeometry(0.42, 0), 0, 0.62, 0), branco], [T(new THREE.CylinderGeometry(0.05, 0.07, 0.4, 5), 0, 0.2, 0), tronco]]),
    coqueiro: geoJunta([[T(new THREE.CylinderGeometry(0.05, 0.08, 1.7, 5), 0, 0.85, 0), tronco], ...[0, 1, 2, 3, 4].map(k => { const f = new THREE.ConeGeometry(0.14, 0.9, 4); f.rotateZ(Math.PI / 2.4); f.rotateY(k * 1.2566); f.translate(Math.cos(k * 1.2566) * 0.38, 1.66, -Math.sin(k * 1.2566) * 0.38); return [f, branco]; })]),
    bananeira: geoJunta([[T(new THREE.CylinderGeometry(0.07, 0.09, 0.7, 6), 0, 0.35, 0), [0.55, 0.62, 0.3]], ...[0, 1, 2, 3].map(k => { const f = new THREE.BoxGeometry(0.75, 0.03, 0.24); f.rotateZ(-0.5); f.translate(0.33, 0.85, 0); f.rotateY(k * 1.57 + 0.4); return [f, branco]; })]),
    roca: geoJunta([[T(new THREE.IcosahedronGeometry(0.17, 0), 0, 0.22, 0), branco], [T(new THREE.CylinderGeometry(0.02, 0.025, 0.2, 4), 0, 0.1, 0), [0.4, 0.3, 0.2]]]),
    milho: geoJunta([[T(new THREE.CylinderGeometry(0.025, 0.035, 0.75, 4), 0, 0.37, 0), branco], ...[0, 1, 2].map(k => { const f = new THREE.BoxGeometry(0.3, 0.02, 0.06); f.rotateZ(-0.6); f.translate(0.13, 0.3 + k * 0.15, 0); f.rotateY(k * 2.1); return [f, branco]; }), [T(new THREE.BoxGeometry(0.06, 0.12, 0.06), 0.05, 0.55, 0), [1.3, 1.1, 0.4]]]),
    eucalipto: geoJunta([[T(new THREE.ConeGeometry(0.3, 1.6, 5), 0, 1.5, 0), branco], [T(new THREE.CylinderGeometry(0.04, 0.06, 0.8, 5), 0, 0.4, 0), [0.75, 0.7, 0.62]]])
  };
  const CULT = { goiaba: ["pomar", 1.3, 1.3, 0x7ba446], limao: ["pomar", 1.15, 1.15, 0x3e7d2c], coco: ["coqueiro", 2, 2, 0x5f9a3a], banana: ["bananeira", 1.05, 1.05, 0x8cbf4a],
    aipim: ["roca", 0.55, 0.45, 0x4f8a36], inhame: ["roca", 0.6, 0.55, 0x2f6e2c], milho: ["milho", 0.5, 0.36, 0x9cbc4a], mista: ["roca", 0.55, 0.5, 0x5c9440], eucalipto: ["eucalipto", 1.1, 1.1, 0x6f9a6a] };
  for (const k in kinds) { CAMPO.plantas[k] = []; const m = new THREE.InstancedMesh(kinds[k], new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), 5000); m.count = 0; m.frustumCulled = false; cena.add(m); CAMPO.tipos[k] = m; }
  const dentroPoly = (x, z, pl) => { let d = false; for (let i = 0, j = pl.length - 1; i < pl.length; j = i++) { const [xi, zi] = pl[i], [xj, zj] = pl[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) d = !d; } return d; };
  const soloP = [], soloC = [], soloUV = [], soloI = [];
  for (const L of D.lavouras) {
    const [kind, sr, sp, cor] = CULT[L.t] || CULT.mista, c = new THREE.Color(cor), ca = Math.cos(L.ang), sa = Math.sin(L.ang);
    const xs = L.poly.map(p => p[0]), zs = L.poly.map(p => p[1]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cz = (Math.min(...zs) + Math.max(...zs)) / 2;
    const R = Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...zs) - Math.min(...zs)) / 2 + 1;
    for (let u = -R; u <= R; u += sr) for (let v = -R; v <= R; v += sp) {
      const x = cx + ca * u - sa * v + (Math.sin(u * 7.1 + v) * 0.06), z = cz + sa * u + ca * v + (Math.cos(v * 5.3 + u) * 0.06);
      if (!dentroPoly(x, z, L.poly) || aguaEm(x, z)) continue;
      const k = L.t === "mista" && (Math.floor(u / sr) % 3 === 0) ? "milho" : kind;
      CAMPO.plantas[k].push([x, z, 0.85 + ((x * 13 + z * 7) % 1 + 1) % 1 * 0.3, c, (x * 3.1 + z) % 6.28]);
    }
    // solo lavrado com fileiras (culturas baixas)
    if (["roca", "milho"].includes(kind)) {
      const n0 = soloP.length / 3;
      const passo = 1.2, nu = Math.ceil(2 * R / passo), nv = nu, dentroV = [];
      for (let a = 0; a <= nu; a++) for (let b = 0; b <= nv; b++) { const u = -R + a * passo, v = -R + b * passo, x = cx + ca * u - sa * v, z = cz + sa * u + ca * v, d = dentroPoly(x, z, L.poly); dentroV.push(d); soloP.push(x, chao(x, z) + 0.06, z); soloUV.push(x / DW, 1 - z / DH); soloC.push(u / sr, d ? 1 : 0, 0); }
      for (let a = 0; a < nu; a++) for (let b = 0; b < nv; b++) { const k0 = a * (nv + 1) + b, k1 = k0 + nv + 1; if (!(dentroV[k0] || dentroV[k0 + 1] || dentroV[k1] || dentroV[k1 + 1])) continue; const i0 = n0 + k0, i1 = n0 + k1; soloI.push(i0, i1, i0 + 1, i0 + 1, i1, i1 + 1); }
    }
  }
  if (soloP.length) {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(soloP, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(soloUV, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(soloC, 3)); g.setIndex(soloI); g.computeVertexNormals();
    const branco = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); branco.needsUpdate = true;
    const mat = new THREE.MeshLambertMaterial({ map: branco, vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
    mat.onBeforeCompile = sh => { sh.uniforms.nevoa = { value: NV.tex };
      sh.fragmentShader = "uniform sampler2D nevoa;\n" + sh.fragmentShader.replace("#include <color_fragment>", "").replace("#include <map_fragment>", `#include <map_fragment>
 float fila = smoothstep(0.25, 0.5, abs(fract(vColor.r) - 0.5) * 2.0);
 diffuseColor.rgb = mix(vec3(0.36, 0.25, 0.15), vec3(0.5, 0.38, 0.24), fila);
 float nv = smoothstep(0.05, 0.9, texture2D(nevoa, vMapUv).r);
 if (vColor.g < 0.5 || nv < 0.02) discard;
 diffuseColor.a = nv * smoothstep(0.5, 0.9, vColor.g);`); };
    CAMPO.solo = new THREE.Mesh(g, mat); CAMPO.solo.renderOrder = 1; CAMPO.solo.frustumCulled = false; cena.add(CAMPO.solo);
  }
  // bois: corpo, corcova (nelore), cabeça, chifres e patas
  const corpo = [1, 1, 1], escuro = [0.25, 0.22, 0.2];
  const gb = geoJunta([[T(new THREE.BoxGeometry(0.95, 0.42, 0.4), 0, 0.62, 0), corpo], [T(new THREE.BoxGeometry(0.22, 0.16, 0.26), 0.25, 0.88, 0), corpo], [T(new THREE.BoxGeometry(0.3, 0.26, 0.24), 0.58, 0.72, 0), corpo],
    [T(new THREE.BoxGeometry(0.05, 0.12, 0.3), 0.6, 0.9, 0), [0.85, 0.8, 0.7]], [T(new THREE.BoxGeometry(0.1, 0.06, 0.2), 0.74, 0.66, 0), escuro],
    ...[[0.32, 0.13], [0.32, -0.13], [-0.32, 0.13], [-0.32, -0.13]].map(([x, z]) => [T(new THREE.BoxGeometry(0.09, 0.42, 0.09), x, 0.21, z), escuro]), [T(new THREE.BoxGeometry(0.04, 0.35, 0.04), -0.5, 0.55, 0), corpo]]);
  const totalBois = (D.bois || []).reduce((a, b) => a + b.n, 0);
  CAMPO.boiMesh = new THREE.InstancedMesh(gb, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), Math.max(1, totalBois)); CAMPO.boiMesh.count = 0; CAMPO.boiMesh.frustumCulled = false; cena.add(CAMPO.boiMesh);
  const cores = [0xf1ede2, 0xe6dccb, 0x8a5a3b].map(c => new THREE.Color(c));
  for (const r of D.bois || []) for (let i = 0; i < r.n; i++) {
    const a = i * 2.4 + r.x, d = 1 + (i % 3) * 1.1; CAMPO.bois.push({ r, x: r.x + Math.cos(a) * d, z: r.y + Math.sin(a) * d, h: a, alvo: null, espera: (i * 1.7) % 5, cor: cores[(r.cor + (i === 2 ? 1 : 0)) % 3], esc: 0.85 + (i % 4) * 0.08 });
  }
}
function povoarCampo(px, pz) {
  const R2 = (CEL ? 120 : 170) ** 2;
  for (const k in CAMPO.tipos) {
    const m = CAMPO.tipos[k]; let n = 0;
    for (const [x, z, s, cor, rot] of CAMPO.plantas[k]) {
      const dx = x - px, dz = z - pz; if (dx * dx + dz * dz > R2 || !visto(x, z)) continue; if (n >= 5000) break;
      qt.setFromAxisAngle(EIXO_Y, rot); sc.set(s, s, s); ps.set(x, chao(x, z) - 0.03, z); m.setMatrixAt(n, mtx.compose(ps, qt, sc)); m.setColorAt(n, cor); n++;
    }
    m.count = n; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }
}
function atualizarBois(dt) {
  if (!CAMPO.boiMesh || !G) return;
  const p = G.p; let n = 0;
  for (const b of CAMPO.bois) {
    const dx = b.x - p.x, dz = b.z - p.z; if (dx * dx + dz * dz > (CEL ? 90 : 150) ** 2 || !visto(b.x, b.z)) continue;
    if (b.espera > 0) b.espera -= dt;
    else if (!b.alvo) { const a = Math.random() * 6.28, d = Math.random() * 4; b.alvo = [b.r.x + Math.cos(a) * d, b.r.y + Math.sin(a) * d]; }
    else { const ax = b.alvo[0] - b.x, az = b.alvo[1] - b.z, L = Math.hypot(ax, az);
      if (L < 0.1) { b.alvo = null; b.espera = 3 + Math.random() * 8; }
      else { const v = Math.min(L, 0.55 * dt); b.x += ax / L * v; b.z += az / L * v; const h = Math.atan2(-az, ax); let dh = h - b.h; while (dh > Math.PI) dh -= 6.283; while (dh < -Math.PI) dh += 6.283; b.h += dh * Math.min(1, dt * 2); } }
    // boi assustado foge do personagem
    const dp = Math.hypot(dx, dz); if (dp < 2.2) { b.alvo = [b.x + dx / dp * 3, b.z + dz / dp * 3]; b.espera = 0; }
    qt.setFromAxisAngle(EIXO_Y, b.h); sc.set(b.esc, b.esc, b.esc); ps.set(b.x, chao(b.x, b.z) - 0.04 + (b.alvo ? Math.abs(Math.sin(G.t * 6 + b.x)) * 0.03 : 0), b.z);
    CAMPO.boiMesh.setMatrixAt(n, mtx.compose(ps, qt, sc)); CAMPO.boiMesh.setColorAt(n, b.cor); n++;
  }
  CAMPO.boiMesh.count = n; CAMPO.boiMesh.instanceMatrix.needsUpdate = true; if (CAMPO.boiMesh.instanceColor) CAMPO.boiMesh.instanceColor.needsUpdate = true;
}
function refazerCampo() {
  for (const k in CAMPO.tipos) cena.remove(CAMPO.tipos[k]); if (CAMPO.solo) cena.remove(CAMPO.solo); if (CAMPO.boiMesh) cena.remove(CAMPO.boiMesh);
  CAMPO.tipos = {}; CAMPO.plantas = {}; CAMPO.solo = null; CAMPO.bois = []; CAMPO.boiMesh = null; criarCampo(); if (G) povoarCampo(G.p.x, G.p.z);
}

/* =====================================================================
   PARAPENTE: voo livre a partir das rampas da Serra do Soarinho e da Cavada (Atlas, p. 7, 59 e 85)
   térmicas (ar quente que sobe) mantêm o voo; dá para sobrevoar o município inteiro
   ===================================================================== */
const PARA = { vela: null, termicas: [], urubus: [], placas: [], primeiro: true };
const voando = () => !!(G && (G.voo || G.para || G.boia || G.esc));
function criarParapente() {
  // vela: células coloridas em arco + linhas até o piloto
  const g = new THREE.Group(), cores = [0xe0782f, 0xf6efdc, 0x3f8fd6, 0xf6efdc, 0xe0782f, 0xf6efdc, 0x3f8fd6];
  for (let i = 0; i < 7; i++) {
    const a = (i - 3) * 0.24, c = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.12, 1.1), new THREE.MeshLambertMaterial({ color: cores[i] }));
    c.position.set(Math.sin(a) * 2.6, Math.cos(a) * 2.6 - 2.6 + 3.4, 0); c.rotation.z = -a; g.add(c);
  }
  const lin = []; for (let i = 0; i < 7; i += 2) { const a = (i - 3) * 0.24; lin.push(0, 0.9, 0, Math.sin(a) * 2.5, Math.cos(a) * 2.5 - 2.6 + 3.35, 0.3, 0, 0.9, 0, Math.sin(a) * 2.5, Math.cos(a) * 2.5 - 2.6 + 3.35, -0.3); }
  const gl = new THREE.BufferGeometry(); gl.setAttribute("position", new THREE.Float32BufferAttribute(lin, 3)); g.add(new THREE.LineSegments(gl, new THREE.LineBasicMaterial({ color: 0x333333 })));
  g.visible = false; cena.add(g); PARA.vela = g;
  for (const r of D.rampas || []) { const s = placaTexto(`${r.n.toUpperCase()} · VOO LIVRE`, "#3f8fd6", 0.024); s.renderOrder = 5; fixar(s, r.x + 2, r.y, 0.6); cena.add(s); PARA.placas.push({ ...r, s }); }
  // térmicas: colunas de ar quente sobre pastos e cidades da baixada (e algumas encostas ensolaradas)
  const cand = [];
  for (let j = 6; j < GH - 6; j += 9) for (let i = 6; i < GW - 6; i += 9) { if (!BAC(i, j)) continue; const u = USO(i, j), x = i * P, z = j * P, a = altEm(x, z); if ((u === 2 || u === 3) && a < 400) cand.push([x, z]); }
  let semente = 7; const rnd2 = () => (semente = (semente * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 400 && PARA.termicas.length < 26; k++) { const c = cand[Math.floor(rnd2() * cand.length)]; if (c && PARA.termicas.every(t => Math.hypot(t.x - c[0], t.z - c[1]) > 55)) PARA.termicas.push({ x: c[0], z: c[1], r: 9 }); }
  const texUrubu = canvasTex(64, 32, c => { c.strokeStyle = "#1d1d1b"; c.lineWidth = 5; c.lineCap = "round"; c.beginPath(); c.moveTo(4, 20); c.quadraticCurveTo(18, 6, 32, 16); c.quadraticCurveTo(46, 6, 60, 20); c.stroke(); });
  for (const t of PARA.termicas) for (let k = 0; k < 2; k++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texUrubu, transparent: true, depthWrite: false })); s.scale.set(1.6, 0.8, 1); s.visible = false; cena.add(s); PARA.urubus.push({ s, t, fase: k * 3.1, h: 14 + k * 6 }); }
}
function contextoParapente(p) {
  if (F.numero !== 2) return null;
  if (G.para) return { tipo: "parapente", txt: "Pousar o parapente", rotulo: "Pousar" };
  if (G.voo || p.id === "atmosfera") return null;   // a Atmosfera plana sozinha; o parapente é para a Lontrilha e a Hidrosfera
  const r = (D.rampas || []).find(r => Math.hypot(r.x - p.x, r.y - p.z) < 5);
  if (!r) return null;
  if (!G.heroiNoTime) return { tipo: "pulo", txt: `${r.n}: encontre ${F.numero === 2 ? "a Atmosfera" : "a Hidrosfera"} para liberar o voo livre`, rotulo: "Pular", dica: true };
  return { tipo: "parapente", alvo: r, txt: `Voar de parapente da ${r.n}`, rotulo: "Voar", dica: true };
}
function acaoParapente(c) {
  if (c.tipo !== "parapente") return false;
  if (G.para) { if (!G.para.descendo) { G.para.descendo = true; aviso("Descendo para pousar…", 2); } return true; }
  const p = G.p; G.distAntes = G.dist; G.dist = Math.max(G.dist, 50);
  G.para = { y: chao(p.x, p.z) + 2.2, dist: 0, dx: -Math.sin(G.yaw), dz: -Math.cos(G.yaw), maxH: 0 };
  PARA.vela.visible = true; estalo(600, 1.4, 0.09, "bandpass", 0.6, 2.5);
  if (PARA.primeiro) { PARA.primeiro = false;
    mostrarCarta({ tipo: "atlas", tag: "Voo livre", titulo: "Voo livre em Cachoeiras de Macacu", texto: "Na Serra do Soarinho, perto de Papucaia, há uma rampa de voo livre com blocos de sienito, uma rocha ígnea alcalina; outra rampa fica na Cavada. Jorge Passarinho é lembrado no Atlas como um dos precursores do voo livre no município. Use as direções para guiar o parapente e procure as térmicas (onde os urubus circulam) para subir.", pagina: "7, 59 e 85" }); }
  return true;
}
function atualizarParapente(dt, ix, iz, m) {
  const v = G.para, p = G.p;
  if (m > 0.15) { const c = Math.cos(G.yaw), s = Math.sin(G.yaw), wx = ix * c + iz * s, wz = -ix * s + iz * c, k = Math.hypot(wx, wz) || 1, r = v.balao ? 0.35 : 1.6; v.dx += (wx / k - v.dx) * Math.min(1, dt * r); v.dz += (wz / k - v.dz) * Math.min(1, dt * r); }
  const n = Math.hypot(v.dx, v.dz) || 1, vel = v.balao ? 6 : 18, nx = p.x + v.dx / n * vel * dt, nz = p.z + v.dz / n * vel * dt, [gx, gz] = celula(nx, nz);
  if (!BAC(gx, gz)) { aviso(`Limite com ${vizinho(gx, gz) || "outro município"}: o parapente faz a curva.`, 1.5); v.dx = -v.dx; v.dz = -v.dz; }
  else { v.dist += Math.hypot(nx - p.x, nz - p.z); p.x = nx; p.z = nz; }
  // térmicas: sobe; fora delas: desce devagar
  let sobe = 0; const ensolarado = !(F.numero === 2 && G.clima) || TEMPOS[G.clima.i % TEMPOS.length].e === "sol";
  for (const t of PARA.termicas) { const d = Math.hypot(t.x - p.x, t.z - p.z); if (d < t.r) sobe = Math.max(sobe, (1 - d / t.r) * (ensolarado ? 3.2 : 1.2)); }
  const gy = chao(p.x, p.z), teto = gy + (v.balao ? 70 : 55);
  if (v.balao) { v.y += (acaoSegura ? 3 : -1.1 + sobe * 0.3) * dt; v.y = Math.max(v.y, gy + 0.3); if (acaoSegura) v.subiu = true; } else v.y += (v.descendo ? -7 : -0.75 + sobe) * dt;
  if (v.y > teto) v.y = teto;
  if (sobe > 0.5 && !v.avisouTermica && !v.balao) { v.avisouTermica = true; aviso("Térmica! O ar aquecido pelo sol sobe e leva o parapente junto.", 3); }
  if (sobe <= 0) v.avisouTermica = false;
  v.maxH = Math.max(v.maxH, altEm(p.x, p.z) + (v.y - gy) * M_POR_UN / EXAG);
  p.face = "lado"; p.flip = (v.dx * Math.cos(G.yaw) - v.dz * Math.sin(G.yaw)) < 0; p.t += dt * 0.3; p.anda = false;
  if (v.balao && v.subiu && v.y < gy + 0.45) {
    const km = v.dist * M_POR_UN / 1000, pts = 150 + Math.round(km * 30); G.para = null; SURP.balao.visible = false; SURP.parado.visible = true; G.dist = G.distAntes || G.dist; G.pontos += pts; som("desafio");
    if (!SURP.feita) { SURP.feita = true; mostrarCarta({ tipo: "atlas", tag: "Surpresa · capítulo 4", titulo: "Balão de ar quente", texto: `O ar aquecido pelo queimador fica mais leve que o ar frio em volta e faz o balão subir: é o calor (a Pirosfera!) levantando voo. Balão tripulado é esporte com piloto e autorização. Já o balão junino, solto sem controle, é crime ambiental: pode cair aceso na mata ou nas casas e começar incêndios. Voo de ${km.toFixed(1).replace(".", ",")} km (+${pts} pontos).` }); }
    else aviso(`Pouso do balão! Voo de ${km.toFixed(1).replace(".", ",")} km (+${pts} pontos).`, 4);
    return;
  }
  if (!v.balao && v.y < gy + 0.45) {
    const km = v.dist * M_POR_UN / 1000; G.para = null; PARA.vela.visible = false; if (km > 0.3) G.surpFeita = true; G.dist = G.distAntes || G.dist; G.pontos += Math.round(km * 40); som("item");
    aviso(`Pouso! Voo de ${km.toFixed(1).replace(".", ",")} km de parapente (+${Math.round(km * 40)} pontos).`, 4);
  }
}
function desenharParapente() {
  const p = G.p;
  if (G.para && G.para.balao && SURP.balao) { SURP.balao.visible = true; SURP.balao.position.set(p.x, G.para.y - 0.2, p.z); SURP.chama.visible = acaoSegura; SURP.chama.material.map = framesFogo[Math.floor(G.t * 10) % framesFogo.length]; }
  else if (G.para && PARA.vela) { PARA.vela.visible = true; PARA.vela.position.set(p.x, G.para.y, p.z); PARA.vela.rotation.set(0, Math.atan2(G.para.dx, G.para.dz) + Math.PI / 2, Math.sin(G.t * 1.3) * 0.05); }
  for (const u of PARA.urubus) {
    const d = Math.hypot(u.t.x - p.x, u.t.z - p.z); u.s.visible = (F.numero === 2 || !!G.balao) && d < 160 && visto(u.t.x, u.t.z); if (!u.s.visible) continue;
    const a = G.t * 0.5 + u.fase; u.s.position.set(u.t.x + Math.cos(a) * 5, chao(u.t.x, u.t.z) + u.h + Math.sin(G.t + u.fase) * 0.8, u.t.z + Math.sin(a) * 5);
  }
  for (const r of PARA.placas) r.s.visible = F.numero === 2 && visto(r.x, r.y) && Math.hypot(r.x - p.x, r.y - p.z) < G.dist * 3.5;
}

/* =====================================================================
   PARTIDA
   ===================================================================== */
let G = null, modo = "menu", nivel = 1;
function novaPartida() {
  const [x, z] = F.inicio;
  G = {
    t: 0, tempo: 0, pontos: 0, vidas: nivel === 2 ? 3 : 5, vmax: nivel === 2 ? 3 : 5, acertos: 0, erros: [], acabou: false, yaw: 0, dist: 42,
    p: { id: "lontrilha", x, z, face: "frente", flip: false, anda: false, t: 0, pulo: 0, dano: 0, inv: 0, jato: false, tj: 0 },
    seg: null, rastro: [], heroiVisivel: false, heroiNoTime: false, nasc: new Set(), desafios: {}, alvoEscolhido: null,
    cartasPegas: 0, avisoT: 0, ultimoPovoar: { x: -999, z: -999 }, naAgua: 0, divisorVisto: false, afluenteVisto: -1, altInicio: altEm(x, z), sujo: 0, ultRev: { x: -999, z: -999 }
  };
  for (const c of F.cartas) { c.pego = false; c.spr.visible = true; }
  if (NV.a) { NV.a.fill(0); if (F.numero >= 2) lerNevoa(); revelar(x, z, 55); NV.tex.needsUpdate = true; desenharMiniNevoa(); }
  F.vidaObj.forEach(v => { v.pego = false; v.s.visible = true; });
  F.mudaObj.forEach(m => { m.plantada = false; m.s.visible = true; if (m.arv) { cena.remove(m.arv); m.arv = null; } });
  F.nuvemObj.forEach(n => { n.s.visible = true; n.s.material.opacity = 0.9; }); F.matAgro.opacity = 0.4; F.agroT = 0; AGUAS.uni.agro.value = 1;
  for (const g of F.gotas) {
    g.feita = false; g.espera = 0; g.tentativas = 0; g.spr.visible = true; g.spr.material.map = g.final ? texGotaFinal : texGota;
    const lista = g.perguntas.filter(q => q.n === nivel); g.lista = lista; g.var = Math.floor(Math.random() * lista.length);
    g.chaves = [...new Set(lista.map(q => q.carta))]; g.liberada = false; g.spr.material.map = texGotaChave;
  }
  F.marcaHeroi.visible = false;
  reiniciarEsgotos();
  for (const n of F.nucleos) { n.mat.color.set(0x7c6b3e); n.mat.opacity = 0.42; n.limpo = false; n.limpoT = 0; }
  G.metasNasc = new Set(); G.vizVisto = "";
  F.lixoObj.forEach(l => { l.pego = false; l.o.visible = true; l.brilho.visible = true; });
  F.fogoObj.forEach(f => { f.vida = 1; f.s.visible = f.fum.visible = true; f.s.scale.set(4.2, 5.6, 1); });
  F.placa.visible = false;
  for (const id in PERS) { PERS[id].spr.visible = id === "lontrilha"; PERS[id].sombra.visible = false; }
  for (const d of F.desafios) G.desafios[d.id] = { feito: false, n: 0 };
  G.seg2 = null; G.seg3 = null; G.seg4 = null; G.voo = null; G.depois = []; G.calor = 0; G.riscoT = 0; G.inundT = 0; G.cheia = 0; AGUAS.ativa = null; AGUAS.esfriar = 20; G.para = null; if (PARA.vela) PARA.vela.visible = false;
  $("t-trocar").classList.add("oculto"); $("t-acao").textContent = "Pular";
  if (F.numero === 2) iniciarFase2();
  if (F.numero === 3) iniciarFase3();
  if (F.numero === 4) iniciarFase4();
  iniciarTemas();
  if (F.numero === 5) iniciarFase5(); G.boia = G.esc = null; AJUDA.cool = 0; if (AJUDA.e) { PERS[AJUDA.e.id].spr.visible = false; AJUDA.e = null; } $("t-ajuda").classList.toggle("oculto", !ajudantesDoCapitulo().length); if (SURP.parado) SURP.parado.visible = true;
  atualizarHud(true);
}
const personagemAtivo = () => G.p;

/* ---------- entrada ---------- */
const tecla = {};
addEventListener("keydown", e => {
  if (modo === "editor") return;
  const k = e.key.toLowerCase();
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " ", "tab"].includes(k) && modo !== "menu" && modo !== "fim") e.preventDefault();
  if (modo === "carta" || modo === "dialogo") { if (!e.repeat) avancar(); return; }
  if (modo === "missoes" && (k === "tab" || k === "escape")) return fecharMissoes();
  if (modo === "jogo" && k === "h" && !e.repeat) return chamarAjuda();
  if (modo === "jogo" && k === "v" && !e.repeat && F.numero === 4) return alternarVisao();
  if (modo === "jogo" && k === "c" && !e.repeat && F.numero >= 3 && G && (G.heroiNoTime || F.numero === 4)) return trocarTatuagem();
  if (modo === "pausa" && (k === "p" || k === "escape")) return alternarPausa();
  if (modo !== "jogo") return;
  tecla[k] = true;
  if (k === "+" || k === "=") G.dist = Math.max(10, G.dist * 0.85);
  if (k === "-") G.dist = Math.min(260, G.dist * 1.18);
  if (k === "r" && !e.repeat) mudarExagero();
  if (k === "t" && !e.repeat) trocar();
  if (k === "p" || k === "escape") alternarPausa();
  if (k === "m") alternarSom();
  if (k === "tab") abrirMissoes();
  if (k === " " && !e.repeat) acao(true);
});
addEventListener("keyup", e => { const k = e.key.toLowerCase(); tecla[k] = false; if (k === " ") acao(false); });
addEventListener("wheel", e => { if (G && modo === "jogo") G.dist = Math.min(260, Math.max(10, G.dist * (e.deltaY > 0 ? 1.1 : 0.9))); }, { passive: true });
// joystick
const joy = { on: false, x: 0, y: 0 }, ej = $("joy"), bj = ej.querySelector("i");
const mj = e => { const r = ej.getBoundingClientRect(); let dx = (e.clientX - r.left - r.width / 2) / (r.width / 2), dy = (e.clientY - r.top - r.height / 2) / (r.height / 2); const m = Math.hypot(dx, dy); if (m > 1) { dx /= m; dy /= m; } joy.x = dx; joy.y = dy; bj.style.transform = `translate(${dx * 44}px,${dy * 44}px)`; };
ej.addEventListener("pointerdown", e => { joy.on = true; try { ej.setPointerCapture(e.pointerId); } catch {} mj(e); });
ej.addEventListener("pointermove", e => joy.on && mj(e));
["pointerup", "pointercancel"].forEach(v => ej.addEventListener(v, () => { joy.on = false; joy.x = joy.y = 0; bj.style.transform = ""; }));
// arrastar a tela gira a câmera (na horizontal) e inclina (na vertical), como no editor; dois dedos (pinça) aproximam
const arr = { id: null, x: 0, y: 0 }, dedos = new Map(); let pinca = 0;
const distDedos = () => { const [a, b] = [...dedos.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
$("c3d").addEventListener("pointerdown", e => { if (modo !== "jogo") return; dedos.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (dedos.size === 2) { pinca = distDedos(); arr.id = null; return; } arr.id = e.pointerId; arr.x = arr.x0 = e.clientX; arr.y = arr.y0 = e.clientY; arr.t0 = performance.now(); try { $("c3d").setPointerCapture(e.pointerId); } catch {} });
$("c3d").addEventListener("pointermove", e => { if (!dedos.has(e.pointerId)) return; dedos.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (dedos.size === 2 && G && pinca) { const d = distDedos(); G.dist = Math.min(260, Math.max(10, G.dist * pinca / Math.max(1, d))); pinca = d; } });
["pointerup", "pointercancel"].forEach(v => $("c3d").addEventListener(v, e => { dedos.delete(e.pointerId); if (dedos.size < 2) pinca = 0; }));
$("c3d").addEventListener("pointerup", e => { if (arr.id === e.pointerId && Math.hypot(e.clientX - arr.x0, e.clientY - arr.y0) < 10 && performance.now() - arr.t0 < 500) tocarCena(e.clientX, e.clientY); });
$("c3d").addEventListener("pointermove", e => { if (arr.id !== e.pointerId || !G || dedos.size > 1) return; G.yaw -= (e.clientX - arr.x) * 0.006; G.pitch = Math.max(0.2, Math.min(1.45, (G.pitch ?? 0.95) + (e.clientY - arr.y) * 0.005)); arr.x = e.clientX; arr.y = e.clientY; });
["pointerup", "pointercancel"].forEach(v => $("c3d").addEventListener(v, () => setTimeout(() => arr.id = null, 0)));
const ba = $("t-acao");
ba.addEventListener("pointerdown", e => { e.preventDefault(); acao(true); });
["pointerup", "pointercancel", "pointerleave"].forEach(v => ba.addEventListener(v, () => acao(false)));
$("t-trocar").addEventListener("pointerdown", e => { e.preventDefault(); trocar(); });
$("btn-som").onclick = alternarSom; $("btn-pausa").onclick = alternarPausa; $("btn-missoes").onclick = () => modo === "missoes" ? fecharMissoes() : abrirMissoes();
$("btn-continuar").onclick = alternarPausa; $("t-visao").onclick = () => { if (modo === "jogo") alternarVisao(); }; $("btn-concluir").onclick = () => { $("ov-pausa").classList.add("oculto"); modo = "jogo"; fimDeJogo(true); }; $("btn-sair").onclick = () => { $("ov-pausa").classList.add("oculto"); salvarNevoa(); musicaDesligar(); ambienteDesligar(); mostrarTela("tela-inicio"); };
$("btn-musica").onclick = alternarMusica; $("btn-musica").textContent = MUS.on ? "Música: ligada" : "Música: desligada";
$("btn-fechar-missoes").onclick = fecharMissoes;
$("painel").addEventListener("click", () => $("painel").classList.toggle("aberto"));
$("toast").addEventListener("click", avancar); $("dialogo").addEventListener("click", avancar);
function alternarSom() { mudo = !mudo; $("btn-som").textContent = mudo ? "🔇" : "🔊"; try { localStorage.setItem("expedicao_mudo", mudo ? "1" : "0"); } catch {} if (mudo) { musicaDesligar(); ambienteDesligar(); } else if (G && !G.acabou) { musicaLigar(); ambienteLigar(); } }
function alternarMusica() { MUS.on = !MUS.on; try { localStorage.setItem("expedicao_musica", MUS.on ? "1" : "0"); } catch {} $("btn-musica").textContent = MUS.on ? "Música: ligada" : "Música: desligada"; if (MUS.on) { musicaLigar(); musicaVolume(0.015); } else musicaDesligar(); }
$("btn-som").textContent = mudo ? "🔇" : "🔊";
function alternarPausa() {
  if (modo === "jogo") { modo = "pausa"; $("pausa-obj").textContent = objetivo().txt; $("ov-pausa").classList.remove("oculto"); musicaVolume(0.015); ambienteDesligar(); }
  else if (modo === "pausa") { modo = "jogo"; $("ov-pausa").classList.add("oculto"); musicaVolume(MUS.vol); ambienteLigar(); }
}
let rioT = null;
function infoRio(html) { const e = $("rio-info"); e.innerHTML = html; e.classList.add("on"); clearTimeout(rioT); rioT = setTimeout(() => e.classList.remove("on"), 4500); }
// instruções: aparecem uma vez (ou de tempos em tempos), para não atrapalhar o jogo
const AVISO_REPETE = [["Paredão muito íngreme", 90], ["Planando!", 1e9], ["Térmica!", 1e9], ["Sopro da Atmosfera", 1e9], ["Chegue mais perto do cano", 1e9], ["Você está dentro do rio", 45], ["Essa é a margem ESQUERDA", 45], ["As nuvenzinhas são", 60], ["As gotas são", 60], ["Calor extremo", 45], ["Limite de Cachoeiras", 12], ["Limite com", 12], ["O céu fechou", 60]];
function aviso(txt, dur = 3) { if (!G) return; G.avisoUlt ??= {};
  const pre = AVISO_REPETE.find(([p]) => txt.startsWith(p)), k = pre ? pre[0] : txt, ult = G.avisoUlt[k];
  if (ult !== undefined && G.t - ult < (pre ? pre[1] : 15)) return; G.avisoUlt[k] = G.t;
  G.avisoT = dur; $("aviso").textContent = txt; $("aviso").classList.remove("oculto"); $("aviso").style.opacity = 0.99; }

/* ---------- ação contextual ---------- */
let acaoSegura = false;
function contexto() {
  const p = G.p;
  const cs = contextoSurpresa(p); if (cs) return cs;
  const cp = contextoParapente(p); if (cp) return cp;
  const cano = F.esgoto.find(e => e.aberto && Math.hypot(e.x - p.x, e.y - p.z) < 6);
  if (cano) return { tipo: "cano", alvo: cano, txt: "Fechar o cano de esgoto" };
  const muda = F.mudaObj.find(m => !m.plantada && Math.hypot(m.x - p.x, m.z - p.z) < 4);
  if (muda) return { tipo: "muda", alvo: muda, txt: F.numero === 5 ? (p.id === "biosfera" ? "Fazer a mata brotar no corredor" : "Plantar a muda nativa do corredor") : F.numero === 4 ? "Plantar a muda de Mata Atlântica" : F.numero === 2 ? "Plantar a muda na encosta" : "Plantar a muda de mata ciliar" };
  if (F.margem && !DES("margem").feito && Math.hypot(F.margem.x - p.x, F.margem.y - p.z) < 16) return { tipo: "placa", txt: "Fincar a placa da margem direita" };
  if (F.numero === 5) { const c5 = contexto5(p); if (c5) return c5; const t5 = temaPerto(p); if (t5) return t5; }
  if (F.numero === 4) { const c4 = contexto4(p); if (c4) return c4; const c2 = contexto2(p); if (c2) return c2; }
  if (F.numero === 3) { const c3 = contexto3(p); if (c3) return c3; const c2 = contexto2(p); if (c2) return c2; }
  if (F.numero === 2) { const c2 = contexto2(p); if (c2) return c2; }
  if (F.numero === 5 && p.id === "biosfera") return { tipo: "brotar", txt: "Fazer a mata brotar" };
  if (p.id === "hidrosfera") return { tipo: "jato", txt: "Jato d'água (segure)" };
  return { tipo: "pulo", txt: "Pular" };
}
function acao(apertou) {
  if (!G || modo !== "jogo") { acaoSegura = false; return; }
  acaoSegura = apertou;
  if (!apertou) { G.p.jato = false; return; }
  const c = contexto(), p = G.p;
  if (c.tipo === "cano") return fecharCano(c.alvo);
  if (c.tipo === "muda") { if (F.numero === 5 && p.id === "biosfera") brotar5(c.alvo.x, c.alvo.z, true); return plantar(c.alvo); }
  if (c.tipo === "placa") return fincarPlaca();
  if (c.tipo === "chamarHeroi") { trocarPara(F.heroi); return aviso(`${NOMES[F.heroi]} no comando: essa missão é dela!`, 2.5); }
  if (acaoSurpresa(c)) return;
  if (acaoParapente(c)) return;
  if (F.numero === 3 && acao3(c)) return;
  if (F.numero === 4 && acao4(c)) return;
  if (F.numero === 5 && acao5(c)) return;
  if (F.numero === 5 && acaoTema(c)) return;
  if (acao2(c)) return;
  if (c.tipo === "pulo" && p.pulo <= 0 && p.dano <= 0) { p.pulo = 0.75; som("pulo"); }
  if (c.tipo === "jato") { p.jato = true; som("jato"); }
}
// metas das nascentes (todos os capítulos): 5 conclui o desafio; depois, níveis com bônus crescentes até todas
const METAS_NASC = [[100, 500], [300, 1000], [500, 1500], [1000, 3000], [1500, 4000], [2000, 5000]];
function proximaMetaNasc() { const n = G.nasc.size; for (const [m] of METAS_NASC) if (n < m) return m; return D.nascentes.length; }
function metasNascentes() {
  const n = G.nasc.size; G.metasNasc = G.metasNasc || new Set();
  for (const [m, b] of METAS_NASC) if (n >= m && !G.metasNasc.has(m)) {
    G.metasNasc.add(m); G.pontos += b; som("desafio");
    aviso(`Nível das nascentes: ${m.toLocaleString("pt-BR")} descobertas! Bônus de ${b.toLocaleString("pt-BR")} pontos. Próxima meta: ${proximaMetaNasc().toLocaleString("pt-BR")}.`, 5);
  }
  if (n >= D.nascentes.length && !G.metasNasc.has("todas")) { G.metasNasc.add("todas"); G.pontos += 10000; som("desafio"); aviso(`Todas as ${D.nascentes.length.toLocaleString("pt-BR")} nascentes! Bônus máximo de 10.000 pontos.`, 6); }
}
function fecharCano(e) {
  e.aberto = false; G.pontos += 60; som("item"); e.tampa.visible = true;
  const rest = F.esgoto.filter(x => x.aberto).length;
  aviso(rest ? `Cano de esgoto fechado! Faltam ${rest}. Esgoto sem tratamento é uma das causas da piora da água no médio e no baixo curso (Atlas, p. 75).` : "Todos os canos de esgoto fechados!");
  checarRioLimpo();
}
function plantar(m) {
  m.plantada = true; m.s.visible = false; G.pontos += 60; som("item");
  m.arv = new THREE.Mesh(tGeoArv, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })); m.arv.scale.setScalar(1.25); fixar(m.arv, m.x, m.z, -0.05); cena.add(m.arv);
  const r = F.mudaObj.filter(x => !x.plantada).length;
  if (F.numero === 5) return plantar5(m, r);
  if (F.numero === 4) {
    G.desafios.recuperar.n = F.mudaObj.length - r;
    const pj = (F.projetos || []).slice().sort((a, b) => Math.hypot(a.x - m.x, a.y - m.z) - Math.hypot(b.x - m.x, b.y - m.z))[0];
    if (r) return aviso(`Muda plantada${pj ? ` no projeto ${pj.nome} (${pj.desc})` : ""}! Faltam ${r}.`, 4);
    return concluirDesafio("recuperar", "A mata está voltando! Mata em pé ameniza o clima, produz água, mantém as chuvas e o solo e conserva a biodiversidade. Projetos como os da CEDAE, do INEA e da REGUA recuperam áreas no município (Atlas, p. 74).");
  }
  if (F.numero === 2) {
    G.desafios.encostas.n = F.mudaObj.length - r;
    if (r) return aviso(`Muda plantada na encosta! Faltam ${r}. As raízes seguram o solo e a árvore retira gás carbônico do ar.`, 4);
    return concluirDesafio("encostas", "As encostas ganharam floresta! A Mata Atlântica segura o solo e diminui os deslizamentos e as enxurradas (Atlas, p. 74 e 82). E as árvores retiram gás carbônico do ar, ajudando a frear o aquecimento global.");
  }
  if (r) aviso(`Muda plantada! Faltam ${r}. A mata ciliar segura a terra e filtra a água da chuva antes que ela chegue ao rio.`);
  else { F.agroT = 4; concluirDesafio("agro", "A nova mata ciliar protege o rio Guapiaçu! Ela filtra a água que escorre das lavouras e diminui o agrotóxico e a terra que chegam ao rio. A qualidade das águas cai com os agrotóxicos (Atlas, p. 75)."); }
}
// toque/clique direto no cano (celular)
const ray = new THREE.Raycaster(), vtoque = new THREE.Vector2();
function tocarCena(cx, cy) {
  if (!G || modo !== "jogo") return;
  vtoque.set(cx / innerWidth * 2 - 1, -(cy / innerHeight) * 2 + 1); ray.setFromCamera(vtoque, cam);
  const alvos = F.esgoto.filter(e => e.aberto).map(e => e.cano);
  const hit = ray.intersectObjects(alvos, true)[0]; if (!hit) return;
  const e = F.esgoto.find(e => e.cano === hit.object.parent || e.cano === hit.object);
  if (!e) return;
  if (Math.hypot(e.x - G.p.x, e.y - G.p.z) < 16) fecharCano(e); else aviso("Chegue mais perto do cano para fechá-lo.");
}
function fincarPlaca() {
  const p = G.p, k = kMac(p.x, p.z), a = MAC[Math.max(0, k - 6)], b = MAC[Math.min(MAC.length - 1, k + 6)];
  const tx = b[0] - a[0], tz = b[1] - a[1], vx = p.x - MAC[k][0], vz = p.z - MAC[k][1];
  if (Math.hypot(vx, vz) < 3.2) return aviso("Você está dentro do rio! Saia para uma das margens para fincar a placa.");
  const direita = vx * (-tz) + vz * tx > 0;
  if (direita) {
    F.placa.visible = true; fixar(F.placa, p.x, p.z, 0); F.placa.rotation.y = Math.atan2(tx, tz) + Math.PI / 2;
    concluirDesafio("margem", "Margem direita! Olhando para a foz (para jusante), ela fica à sua direita. O rio Macacu corre para o sudoeste, rumo à Baía de Guanabara.");
  } else { som("errado"); aviso("Essa é a margem ESQUERDA. Fique de frente para a foz (rio abaixo, para jusante) e procure a margem à sua direita.", 5); }
}
function trocar() {
  if (!G || modo !== "jogo" || !G.seg || voando()) return;
  const m = [G.p, G.seg, G.seg2, G.seg3, G.seg4].filter(Boolean); m.push(m.shift());
  G.p = m[0]; G.seg = m[1]; G.seg2 = m[2] || null; G.seg3 = m[3] || null; G.seg4 = m[4] || null; G.p.anda = false; for (const e of m) e.jato = false; G.rastro = [];
  const txt = { hidrosfera: F.numero === 2 ? "Hidrosfera: nada rápido, não se assusta com as enchentes e aguenta melhor o calor." : "Hidrosfera: nada rápido, sobe as corredeiras e apaga o fogo com o jato (segure a ação).",
    atmosfera: "Atmosfera: no alto de morros e serras, use a ação para PLANAR. Em outros lugares, a ação é o sopro que abre a névoa.",
    litosfera: "Litosfera: escala paredões que ninguém sobe e, com a ação, mostra a tatuagem: mapa geológico, de relevo e de solos.",
    pirosfera: "Pirosfera: com a ação, faz um raio-X das rochas e desperta o magma nos marcos do tempo. Mas, andando pela mata, às vezes solta faíscas!",
    biosfera: "Biosfera: a vida que nasce do encontro das esferas. A cada desafio, a Força da teia sobe e novos ajudantes aparecem.",
    lontrilha: F.numero === 5 ? "Lontrilha: pula, planta as mudas do corredor e conversa com as pessoas. Ela também é parte da teia da vida!" : F.numero === 4 ? "Lontrilha: pula e planta as mudas de Mata Atlântica. Não chegue perto do fogo: troque para o herói certo!" : F.numero === 3 ? "Lontrilha: pula, martela as amostras de rocha, cava as trincheiras e observa o geopatrimônio." : F.numero === 2 ? "Lontrilha: pula, instala os aparelhos nas escolas, aciona as sirenes e planta as mudas." : "Lontrilha: pula e fecha os canos de esgoto." };
  aviso(txt[G.p.id], 4);
}
function machucar(motivo) {
  const p = G.p; if (p.inv > 0 || G.acabou) return;
  G.vidas--; p.dano = 0.8; p.inv = 2; som("dano"); aviso(motivo);
  if (G.vidas <= 0) setTimeout(() => fimDeJogo(false), 700);
}

/* =====================================================================
   ATUALIZAÇÃO
   ===================================================================== */
const USOS = ["–", "Floresta (Mata Atlântica)", "Agropasto", "Área urbana", "Rio", "Afluente", "Afluente", "Afluente", "Área úmida (brejo)", "Afloramento rochoso"];
const USO_CURTO = ["", "Floresta", "Agropasto", "Cidade", "Rio", "Afluente", "Afluente", "Afluente", "Brejo", "Rocha"];
const RIO_BAC = ["", "Rio Macacu", "Rio Guapiaçu", "Rio São João"];
const REL_CURTO = ["Altos Platôs", "Escarpa", "Domínio Serrano", "Morros Altos", "Rampa de Colúvio", "Rampa Alúvio-Colúvio", "Colinas", "Morros Baixos", "Baixada", "Várzea", "Brejo"];
function atualizar(dt) {
  G.t += dt; G.tempo += dt; const p = G.p;
  if (tecla["q"]) G.yaw += dt * 1.4; if (tecla["e"]) G.yaw -= dt * 1.4;
  let ix = (tecla["d"] || tecla["arrowright"] ? 1 : 0) - (tecla["a"] || tecla["arrowleft"] ? 1 : 0), iz = (tecla["s"] || tecla["arrowdown"] ? 1 : 0) - (tecla["w"] || tecla["arrowup"] ? 1 : 0);
  if (joy.on) { ix = joy.x; iz = joy.y; }
  const m = Math.hypot(ix, iz); p.anda = m > 0.15 && p.dano <= 0 && !p.jato;
  const [gx0, gz0] = celula(p.x, p.z), ag0 = aguaP(p.x, p.z), uso0 = ag0 || USO(gx0, gz0), agua = ag0 > 0, rioP = ag0 === 4;
  const hidro = p.id === "hidrosfera", atmo = p.id === "atmosfera";
  if (G.depois.length) { const f = G.depois.shift(); f(); return; }
  if (G.voo) { atualizarVoo(dt, ix, iz, m); }
  else if (G.para) { atualizarParapente(dt, ix, iz, m); }
  else if (G.boia) { atualizarBoia(dt); }
  else if (G.esc) { atualizarEscalada(dt); }
  else if (G.s5 && G.s5.tipo !== "noite") { if (G.s5.tipo === "flor") atualizarFlor5(dt); else atualizarSurp5(dt, ix); }
  else if (p.anda) {
    let forca = Math.min(1, m);
    if (joy.on) forca = Math.min(1, 0.55 + 0.45 * Math.min(1, (m - 0.12) / 0.6));   // joystick: velocidade estável, sem saltos
    ix /= m; iz /= m;
    const c = Math.cos(G.yaw), s = Math.sin(G.yaw), wx = ix * c + iz * s, wz = -ix * s + iz * c;
    p.dx = wx; p.dz = wz;
    let v = (tecla["shift"] || (joy.on && m > 0.96) ? 14 : 7.5) * forca;
    if (hidro) v *= agua ? 1.6 : 0.9;
    else if (atmo) v *= 1.15;
    else if (rioP) v *= 0.45; else if (agua && p.pulo <= 0) v *= 0.7;
    const passo = v * dt, nx = p.x + wx * passo, nz = p.z + wz * passo, [gx, gz] = celula(nx, nz);
    const decliv = (altP(nx, nz) - altP(p.x, p.z)) / (passo * M_POR_UN);
    const limite = hidro && agua ? 9 : p.id === "litosfera" ? 8 : atmo ? 1.6 : p.pulo > 0 ? 1.2 : 0.85;
    if (!BAC(gx, gz)) {
      aviso(`Limite de Cachoeiras de Macacu com ${vizinho(gx, gz) || "outro município"}.`, 1.5); if (G.t - (G.divT || -9) > 5) { G.divT = G.t; som("fala"); }
      for (const [ax, az] of [[nx, p.z], [p.x, nz]]) { const [cx, cz] = celula(ax, az); if (BAC(cx, cz) && (altEm(ax, az) - altEm(p.x, p.z)) / (passo * M_POR_UN) <= limite) { p.x = ax; p.z = az; break; } }
    }
    else if (decliv > limite) aviso(hidro ? "Paredão muito íngreme! Pela água dos rios eu subo qualquer corredeira." : "Paredão muito íngreme! Procure um vale ou siga um rio para subir.", 1.5);
    else { p.x = nx; p.z = nz; }
    if (Math.abs(ix) > Math.abs(iz) * 0.7) { p.face = "lado"; p.flip = ix < 0; } else p.face = iz < 0 ? "costas" : "frente";
    p.t += dt * (v > 11 ? 1.35 : 1);
  }
  if (p.pulo > 0) p.pulo = Math.max(0, p.pulo - dt);
  if (p.dano > 0) p.dano = Math.max(0, p.dano - dt);
  if (p.inv > 0) p.inv -= dt;
  if (p.jato || p.festa) p.tj += dt;
  if (p.jato && !acaoSegura) p.jato = false;
  // água: avisos educativos
  const [gx, gz] = celula(p.x, p.z), agP = aguaP(p.x, p.z), uso = agP || (eAgua(USO(gx, gz)) ? 2 : USO(gx, gz));
  checarLimite(gx, gz);
  const idAfl = aflAqui(gx, gz);
  if (eAgua(uso) && G.naAgua !== uso && uso === 4 && !G.voo) infoRio(`<b>${RIO_BAC[BAC(gx, gz)]}</b><span>${hidro ? "na água eu sou mais rápida" : atmo ? "a Atmosfera flutua sobre o rio" : "nadando: a Lontrilha vai mais devagar"}</span>`);
  if (idAfl && idAfl !== G.aflVisto) infoAfluente(idAfl, gx, gz);
  G.aflVisto = idAfl || G.aflVisto;
  G.naAgua = eAgua(uso) ? uso : 0;
  // seguidor
  G.rastro.push([p.x, p.z]); if (G.rastro.length > 400) G.rastro.shift();
  [G.seg, G.seg2, G.seg3, G.seg4].forEach((s, k) => {
    if (!s) return;
    const alvo = G.rastro[Math.max(0, G.rastro.length - 18 * (k + 1))], dx = alvo[0] - s.x, dz = alvo[1] - s.z, d = Math.hypot(dx, dz);
    s.anda = d > 2.5; if (d > 60) { s.x = alvo[0]; s.z = alvo[1]; }
    else if (s.anda) { const v = Math.min(d, 20 * dt) / d; s.x += dx * v; s.z += dz * v; s.t += dt; if (Math.abs(dx) > Math.abs(dz) * 0.7) { s.face = "lado"; s.flip = dx < 0; } else s.face = dz < 0 ? "costas" : "frente"; }
    if (s.festa) s.tj += dt;
  });
  if (G.patPend) { G.patPend = false; concluirDesafio("patrimonio", "Você encontrou todos os patrimônios naturais! Picos, pedras e cachoeiras contam a história das rochas e das águas do município. Conhecer para conservar: isso é Geoconservação (Atlas, p. 84)."); return; }
  // revela o mapa em volta
  if (Math.hypot(p.x - G.ultRev.x, p.z - G.ultRev.z) > 2) { revelar(p.x, p.z, voando() ? 70 : 42); G.ultRev = { x: p.x, z: p.z }; }
  if (G.t - (G.salvouT || 0) > 15) { G.salvouT = G.t; salvarNevoa(); }
  if (NV.sujo && (G.t - (NV.ultT || 0)) > 0.25) { NV.tex.needsUpdate = true; NV.sujo = false; NV.ultT = G.t; desenharMiniNevoa(); }
  // cartas
  for (const c of F.cartas) {
    if (c.pego) continue; c.spr.visible = visto(c.x, c.y); if (!c.spr.visible) continue;
    c.spr.position.y = chao(c.x, c.y) + 0.6 + Math.sin(G.t * 2.5 + c.x) * 0.25;
    if (Math.hypot(c.x - p.x, c.y - p.z) < 2.8) { c.pego = true; c.spr.visible = false; G.cartasPegas++; G.pontos += 50; som("carta"); if (G.explorando && F.cartas.every(x => x.pego)) G.depois.push(() => falar([["lontrilha", "Encontrei todas as cartas deste capítulo! Agora sim: rumo à próxima aventura."]], () => fimDeJogo(true))); if (c.tipo === "especie") G.depois.push(diario5); return mostrarCarta(c); }
  }
  // gotas (só abrem com as cartas-chave)
  for (const g of F.gotas) {
    if (g.feita) continue; g.spr.visible = visto(g.x, g.y);
    const falta = g.chaves.filter(t => !F.cartas.find(c => c.titulo === t).pego);
    if (g.espera > 0) g.espera -= dt;
    g.spr.material.map = falta.length ? texGotaChave : g.espera > 0 ? texGotaBloq : g.final ? texGotaFinal : texGota;
    g.spr.position.y = chao(g.x, g.y) + 0.8 + Math.sin(G.t * 3 + g.y) * 0.3;
    const perto = Math.hypot(g.x - p.x, g.y - p.z) < 2.8;
    if (!perto) { g.avisou = false; continue; }
    if (falta.length) { if (!g.avisou) { g.avisou = true; aviso(`${F.item.Um} trancada! Para abrir, encontre ${falta.length > 1 ? "as cartas" : "a carta"} ${falta.map(t => `“${t}”`).join(" e ")}. A seta laranja mostra onde.`, 5); } continue; }
    if (!G.heroiNoTime) { if (!g.avisou) { g.avisou = true; aviso(F.numero === 5 ? "As sementes são da Biosfera! Primeiro receba os 4 presentes das esferas, perto de Japuíba e do Soarinho." : F.numero === 4 ? "As brasas são da Pirosfera! Primeiro encontre os 3 sinais do ponto quente na Serra do Soarinho." : F.numero === 3 ? "As pedrinhas são da Litosfera! Primeiro colete 4 amostras de rocha com o martelo para ela acordar." : F.numero === 2 ? "As nuvenzinhas são da Atmosfera! Primeiro meça o tempo nas 3 estações meteorológicas para ela aparecer." : "As gotas são da Hidrosfera! Primeiro limpe os rios de Papucaia, Japuíba e da Sede para ela aparecer.", 4); } continue; }
    if (g.final && pendentes().length) { if (!g.avisou) { g.avisou = true; aviso(`A ${F.item.um} ${F.numero >= 3 ? "do Pico da Caledônia" : F.numero === 2 ? "do alto da serra" : "da nascente"} é a última! Ainda falta: ${pendentes().join("; ")}.`, 6); } continue; }
    if (g.espera <= 0) return abrirPergunta(g);
  }
  // gotas de água pura
  for (const v of F.vidaObj) {
    if (v.pego) continue; v.s.visible = visto(v.x, v.z); v.s.position.y = chao(v.x, v.z) + 0.8 + Math.sin(G.t * 4 + v.x) * 0.25;
    const nv = F.numero === 2 ? "Água fresca: se hidratar é essencial no calor" : "Água pura de nascente";
    if (Math.hypot(v.x - p.x, v.z - p.z) < 2.4) { v.pego = true; v.s.visible = false; som("certo"); if (F.numero === 2) G.calor = 0; if (G.vidas < G.vmax) { G.vidas++; aviso(`${nv}: +1 vida!`); } else { G.pontos += 50; aviso(`${nv}: +50 pontos (vidas cheias).`); } }
  }
  // agrotóxico: nuvens que descem para o rio; mudas
  const agroFeito = DES("agro").feito;
  for (const n of F.nuvemObj) {
    if (agroFeito) { n.s.material.opacity = Math.max(0, n.s.material.opacity - dt * 0.4); n.s.visible = n.s.material.opacity > 0.02; continue; }
    const k = 0.5 + 0.5 * Math.sin(G.t * 0.35 + n.fase); n.x = n.x0 + n.dx * k; n.z = n.z0 + n.dz * k;
    n.s.position.set(n.x, chao(n.x, n.z) + 2.6 + Math.sin(G.t * 1.3 + n.fase) * 0.4, n.z); n.s.visible = visto(n.x, n.z);
    if (Math.hypot(n.x - p.x, n.z - p.z) < 4.2 && p.pulo <= 0) machucar("Nuvem de agrotóxico! Veneno faz mal à saúde (−1 vida). Plante a mata ciliar para proteger o rio.");
  }
  for (const m of F.mudaObj) if (!m.plantada) { m.s.visible = visto(m.x, m.z); m.s.position.y = chao(m.x, m.z) + Math.abs(Math.sin(G.t * 3 + m.x)) * 0.3; }
  if (F.agroT > 0) { F.agroT -= dt; F.matAgro.color.set(0x6fd8ff); F.matAgro.opacity = 0.4 * Math.max(0, F.agroT / 4); AGUAS.uni.agro.value = F.matAgro.opacity / 0.4; }
  // água poluída: ficar no rio sujo tira vida com o tempo
  let sujo = "";
  if (ag0 > 0) {
    const naFita = (lst, r) => lst.some(([x, z]) => (x - p.x) ** 2 + (z - p.z) ** 2 < r * r);
    const nsujo = F.nucleos.find(n => !n.limpo && naFita(n.trecho, n.larg / 2 + 3));
    if (nsujo) sujo = `Água com esgoto (${nsujo.nome})`;
    else if (!agroFeito && naFita(F.agro.rio, 7)) sujo = "Água com agrotóxico";
  }
  if (sujo) {
    G.sujo += dt * (p.id === "hidrosfera" ? 0.6 : 1);
    if (G.sujo > 0.4 && !G.avisoSujo) { G.avisoSujo = true; aviso(`${sujo}! Saia logo do rio: a água poluída faz mal.`, 2.5); }
    if (G.sujo > 3.2) { G.sujo = 0.5; machucar(`${sujo} faz mal à saúde (−1 vida).`); }
  } else { G.sujo = Math.max(0, G.sujo - dt); if (G.sujo === 0) G.avisoSujo = false; }
  // Hidrosfera esperando
  if (G.heroiVisivel && !G.heroiNoTime) {
    F.marcaHeroi.position.y = chao(F.heroiPos[0], F.heroiPos[1]) + 4.2 + Math.sin(G.t * 3) * 0.4;
    if (Math.hypot(F.heroiPos[0] - p.x, F.heroiPos[1] - p.z) < 4) return encontrarHeroi();
  }
  // nascentes
  const ids = nascMesh.userData.ids;
  for (let n = 0; n < ids.length; n++) {
    const i = ids[n]; if (G.nasc.has(i) || voando()) continue; const [x, z] = D.nascentes[i]; if (Math.abs(x - p.x) > 3 || Math.abs(z - p.z) > 3) continue;
    if (Math.hypot(x - p.x, z - p.z) < 2.4) {
      G.nasc.add(i); G.pontos += 40; som("item"); nascMesh.setColorAt(n, new THREE.Color(0xffffff)); nascMesh.instanceColor.needsUpdate = true;
      const d = DES("nascentes"); d.n = Math.min(5, G.nasc.size);
      metasNascentes();
      if (!d.feito && G.nasc.size >= 5) concluirDesafio("nascentes", "Você descobriu 5 nascentes! O Atlas registra 2.531 nascentes no município (p. 77), e o mapa do jogo mostra as 2.529 do levantamento: elas são surgências naturais de águas subterrâneas.");
      else if (!d.feito) aviso(`Nascente descoberta (${G.nasc.size}/5). Altitude: ${Math.round(altEm(x, z)).toLocaleString("pt-BR")} m. A água subterrânea brota aqui e forma um riacho.`);
      else if (d.falta && G.nasc.size <= 20) aviso(`Nascente descoberta! Já são ${G.nasc.size.toLocaleString("pt-BR")}.`, 2);
    }
  }
  // lixo
  for (const l of F.lixoObj) if (!l.pego) { l.o.visible = l.brilho.visible = visto(l.x, l.z); l.o.rotation.y += dt * 0.6; l.brilho.material.opacity = 0.3 + 0.5 * Math.abs(Math.sin(G.t * 3 + l.x)); }
  for (const l of F.lixoObj) if (!l.pego && Math.hypot(l.x - p.x, l.z - p.z) < 2.6) { l.pego = true; l.o.visible = false; l.brilho.visible = false; G.pontos += 20; som("item"); const r = F.lixoObj.filter(o => !o.pego).length; aviso(r ? `Lixo recolhido da margem (faltam ${r}).` : "Todo o lixo recolhido!"); checarRioLimpo(); }
  if (ESG.gotas) atualizarEsgotos(dt, p);
  for (const n of F.nucleos) if (n.limpoT > 0) { n.limpoT -= dt; n.mat.opacity = 0.4 * Math.max(0, n.limpoT / 4); }
  // fogo
  const fr = Math.floor(G.t * 10) % framesFogo.length;
  for (const f of F.fogoObj) {
    if (f.vida <= 0) continue; f.s.visible = f.fum.visible = visto(f.x, f.z); f.s.material.map = framesFogo[fr]; f.fum.position.y = chao(f.x, f.z) + 8 + Math.sin(G.t + f.x) * 0.6;
    const d = Math.hypot(f.x - p.x, f.z - p.z);
    if (p.id === "lontrilha" && d < 2.2) machucar("Fogo na mata! A Lontrilha não pode apagar a queimada (−1 vida). A Hidrosfera pode.");
    if (p.jato && d < 14) {
      const [wx, wz] = dirMundo(p);
      if (((f.x - p.x) * wx + (f.z - p.z) * wz) / d > 0.6 || d < 4) {
        f.vida -= dt * 0.8; const k = Math.max(0.05, f.vida); f.s.scale.set(4.2 * k, 5.6 * k, 1); f.fum.material.opacity = 0.55 * k;
        if (f.vida <= 0) { f.s.visible = f.fum.visible = false; G.pontos += 100; som("certo"); const r = F.fogoObj.filter(o => o.vida > 0).length;
          if (r) aviso(`Queimada apagada! Ainda restam ${r} ${r > 1 ? "focos" : "foco"} na serra.`, 3);
          else concluirDesafio("fogo", "Todas as queimadas apagadas! A floresta da serra guarda a água das nascentes: sem ela, aumentam a erosão, os deslizamentos e as inundações (Atlas, p. 74)."); }
      }
    }
  }
  atualizarJato(dt); atualizarOndas(dt);
  // desafios por lugar
  const dd = G.desafios;
  if (F.numero === 2) atualizarFase2(dt, p, gx, gz);
  if (F.numero === 3) atualizarFase3(dt, p, gx, gz);
  if (F.numero === 4) atualizarFase4(dt, p, gx, gz);
  if (F.numero === 5) { atualizarFase5(dt, p); atualizarNoite5(dt); atualizarReuniao5(dt); atualizarUC5(dt); atualizarExtras5(dt, p); }
  if (TEMA.itens.length) atualizarTemas(dt, p);
  atualizarEscolas(p); atualizarAjuda(dt); atualizarFarois(p);
  if (dd.encontro && !dd.encontro.feito && Math.hypot(F.encontroRios[0][0] - p.x, F.encontroRios[0][1] - p.z) < 26)
    concluirDesafio("encontro", "Encontro das águas! Aqui, no extremo sudoeste, o rio Guapiaçu se junta ao rio Macacu. O Guapiaçu é o maior afluente do Macacu no município.");
  if (dd.divisor && !dd.divisor.feito) {
    const b0 = BAC(gx, gz); let outra = 0;
    for (let a = -2; a <= 2 && !outra; a++) for (let b = -2; b <= 2; b++) { const v = BAC(Math.min(GW - 1, Math.max(0, gx + a)), Math.min(GH - 1, Math.max(0, gz + b))); if (v && v !== b0) { outra = v; break; } }
    if (outra) concluirDesafio("divisor", `Você está sobre o divisor de águas entre a ${D.bacias[b0]} e a ${D.bacias[outra]}! A chuva que cai de um lado vai para o ${RIO_BAC[b0]}; a do outro lado, para o ${RIO_BAC[outra]}. Altitude: ${Math.round(altEm(p.x, p.z)).toLocaleString("pt-BR")} m.`);
  }
  // repovoa ao andar
  if (Math.hypot(p.x - G.ultimoPovoar.x, p.z - G.ultimoPovoar.z) > 25) { povoar(p.x, p.z); G.ultimoPovoar = { x: p.x, z: p.z }; }
  if (G.avisoT > 0) { G.avisoT -= dt; if (G.avisoT <= 0) $("aviso").style.opacity = 0; }
}
// afluente com nome na célula (ou numa vizinha): número da lista D.afluentes + 1
// município vizinho mais perto (células fora do limite guardam o número do vizinho)
function vizinho(gx, gz) { const v = vizGrade[Math.min(GH - 1, Math.max(0, gz)) * GW + Math.min(GW - 1, Math.max(0, gx))]; return v ? D.vizinhos[v - 1] : ""; }
function checarLimite(gx, gz) {
  let nome = "";
  for (let a = -3; a <= 3 && !nome; a++) for (let b = -3; b <= 3; b++) { const x = gx + a, z = gz + b; if (x < 0 || z < 0 || x >= GW || z >= GH) continue; if (!BAC(x, z)) { nome = vizinho(x, z); if (nome) break; } }
  if (nome && nome !== G.vizVisto) infoRio(`<b>Limite com ${esc(nome)}</b><span>aqui Cachoeiras de Macacu faz limite com o município de ${esc(nome)}</span>`);
  G.vizVisto = nome;
}
function aflAqui(gx, gz) {
  for (let r = 0; r <= 1; r++) for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) {
    const x = gx + a, z = gz + b; if (x < 0 || z < 0 || x >= GW || z >= GH) continue; const v = aflGrade[z * GW + x]; if (v) return v;
  }
  return 0;
}
function infoAfluente(id, gx, gz) {
  const a = D.afluentes[id - 1]; if (!a) return;
  const n = G.aflNomes || (G.aflNomes = new Set()); const novo = !n.has(a.nome); n.add(a.nome);
  const destino = a.desagua ? `deságua no ${a.desagua}` : `faz parte da ${D.bacias[BAC(gx, gz)] || "bacia"}`;
  infoRio(`<b>${esc(a.nome)}</b><span>nasce a ${a.altNasc.toLocaleString("pt-BR")} m · ${String(a.km).replace(".", ",")} km · ${esc(destino)}</span>`);
}
function dirMundo(p) {
  if (p.dx !== undefined && (p.dx || p.dz)) return [p.dx, p.dz];
  const dirx = p.face === "lado" ? (p.flip ? -1 : 1) : 0, dirz = p.face === "frente" ? 1 : p.face === "costas" ? -1 : 0, c = Math.cos(G.yaw), s = Math.sin(G.yaw);
  return [dirx * c + dirz * s, -dirx * s + dirz * c];
}
function atualizarJato(dt) {
  const p = G.p; let i0 = 0;
  if (p.jato && p.id === "hidrosfera") {
    const [wx, wz] = dirMundo(p);
    for (let k = 0; k < 6; k++) { const q = JATO.p.find(o => o.v <= 0); if (!q) break; q.v = 0.7; q.x = p.x + wx * 0.8; q.z = p.z + wz * 0.8; q.y = chao(p.x, p.z) + 1.4; q.vx = wx * 18 + rnd(-2, 2); q.vz = wz * 18 + rnd(-2, 2); q.vy = rnd(3, 6); }
  }
  for (let i = 0; i < JATO.N; i++) {
    const q = JATO.p[i];
    if (q.v > 0) { q.v -= dt; q.x += q.vx * dt; q.z += q.vz * dt; q.vy -= 18 * dt; q.y += q.vy * dt; }
    JATO.pos.set(q.v > 0 ? [q.x, q.y, q.z] : [0, -999, 0], i * 3);
  }
  JATO.geo.attributes.position.needsUpdate = true;
}
function checarPatrimonio() {
  const pt = F.cartas.filter(c => c.tipo === "patrimonio"), n = pt.filter(c => c.pego).length; G.desafios.patrimonio.n = n;
  if (n === pt.length && !G.desafios.patrimonio.feito) setTimeout(() => { if (modo === "jogo") concluirDesafio("patrimonio", "Você encontrou todos os patrimônios naturais! Picos, pedras e cachoeiras contam a história das rochas e das águas do município. Conhecer para conservar: isso é Geoconservação (Atlas, p. 84)."); else G.patPend = true; }, 50);
}
function checarRioLimpo() {
  const d = G.desafios.limpo; if (d.feito) return;
  F.nucleos.forEach((n, i) => {
    if (n.limpo) return;
    const ok = F.esgoto.every(e => e.n !== i || !e.aberto) && F.lixoObj.every(l => l.n !== i || l.pego);
    if (ok) { n.limpo = true; n.limpoT = 4; n.mat.color.set(0x6fd8ff); n.mat.opacity = 0.4; som("certo"); mostrarETE(n);
      const f = F.nucleos.filter(x => x.limpo).length; if (f < F.nucleos.length) aviso(`Rio limpo em ${n.nome}! (${f}/${F.nucleos.length} núcleos urbanos). Faltam: ${F.nucleos.filter(x => !x.limpo).map(x => x.nome).join(" e ")}.`, 4); }
  });
  if (F.nucleos.every(n => n.limpo)) {
    concluirDesafio("limpo", "Os rios de Papucaia, Japuíba e da Sede estão limpos! Sem esgoto e sem lixo, a água melhora. A qualidade das águas depende do saneamento e da mata ciliar (Atlas, p. 75).");
    aoFim = verificarHeroi;
  }
}
function concluirDesafio(id, txt) {
  const d = G.desafios[id]; if (!d || d.feito) return; d.feito = true; G.pontos += 300; som("desafio");
  if (G.alvoEscolhido === id) G.alvoEscolhido = null;
  const nome = F.desafios.find(x => x.id === id).nome, quem = F.numero === 5 ? (G.heroiNoTime ? "biosfera" : "lontrilha") : F.numero === 4 ? (G.heroiNoTime ? "pirosfera" : "litosfera") : F.numero === 3 ? (G.heroiNoTime ? "litosfera" : "lontrilha") : F.numero === 2 && G.heroiNoTime ? "atmosfera" : "hidrosfera";
  if (modo !== "jogo") { G.depois.push(() => concluirDesafioAgora(quem, nome, txt)); return; }
  concluirDesafioAgora(quem, nome, txt);
}
function concluirDesafioAgora(quem, nome, txt) {
  modo = "dialogo"; fila = [[quem, `Desafio cumprido: ${nome}! +300 pontos. ${txt}`]]; aoFim = null; proximaFala();
}

/* =====================================================================
   CARTAS, PERGUNTAS, DIÁLOGOS
   ===================================================================== */
let desde = 0, fila = [], aoFim = null;
function mostrarCarta(c) {
  if (G && F.numero !== 5 && (c.tag || "").startsWith("Surpresa")) G.surpFeita = true;
  if (["dialogo", "escolha", "tempo", "carta", "pergunta"].includes(modo)) { G.depois.push(() => mostrarCarta(c)); return; }
  $("toast-tag").textContent = c.tag || (c.tipo === "atlas" ? "Carta do Atlas" : c.tipo === "patrimonio" ? "Patrimônio natural" : c.tipo === "especie" ? "Diário de campo" : c.tipo === "gente" ? "Gente da teia" : "Conceito básico");
  $("toast-tag").style.background = c.tipo === "atlas" ? "" : c.tipo === "patrimonio" || c.tipo === "especie" ? "#3f9b4f" : c.tipo === "gente" ? "#e0782f" : "var(--azul)";
  if (c.tipo === "patrimonio") checarPatrimonio();
  $("toast-tit").textContent = c.titulo; $("toast-txt").textContent = c.texto;
  if (c.cientifico) { const i = document.createElement("i"); i.className = "nome-cient"; i.textContent = c.cientifico; $("toast-txt").append(document.createElement("br"), "Nome científico: ", i); }
  const abre = F.gotas.filter(g => g.chaves.includes(c.titulo) && !g.feita && F.cartas.some(x => x.titulo === c.titulo && x === c));
  const liberou = abre.filter(g => g.chaves.every(t => F.cartas.find(x => x.titulo === t).pego));
  $("toast-pag").textContent = (c.pagina ? `Atlas Macacu, p. ${c.pagina}. ` : "") + (liberou.length ? `${F.item.Um} liberada: ${liberou.map(g => g.tema).join(", ")}!` : abre.length ? `Esta carta é chave da ${F.item.um} “${abre[0].tema}”.` : "");
  const f = $("toast-foto");
  if (c.foto) { fotoEm(f, c.foto); f.alt = c.legenda || ""; f.classList.remove("oculto"); $("toast-leg").textContent = c.legenda || ""; } else { f.classList.add("oculto"); $("toast-leg").textContent = ""; }
  $("toast").classList.remove("oculto"); modo = "carta"; desde = performance.now();
}
function falar(linhas, depois) { fila = [...linhas]; aoFim = depois || null; modo = "dialogo"; proximaFala(); }
function proximaFala() {
  const [quem, txt] = fila.shift();
  $("dialogo").classList.toggle("hidro", quem === "hidrosfera"); $("dialogo").classList.toggle("atmo", quem === "atmosfera");
  $("dl-quem").textContent = NOMES[quem] || "Lontrilha"; $("dl-txt").textContent = txt;
  $("dialogo").dataset.quem = quem; $("dialogo").classList.remove("oculto"); desde = performance.now(); som("fala");
}
function avancar() {
  if (performance.now() - desde < 350) return;
  if (modo === "carta") { $("toast").classList.add("oculto"); modo = "jogo"; return; }
  if (modo === "dialogo") {
    if (fila.length) return proximaFala();
    $("dialogo").classList.add("oculto"); modo = "jogo";
    const f = aoFim; aoFim = null; if (f) f();
  }
}
let gotaAtual = null;
function abrirPergunta(g) {
  gotaAtual = g; modo = "pergunta"; acaoSegura = false; G.p.jato = false;
  const q = g.lista[g.var % g.lista.length]; g.q = q;
  $("pg-tema").textContent = g.tema + (nivel === 2 ? " · Modo difícil" : " · Modo fácil"); $("pg-tag").textContent = `Pergunta ${F.item.dono}`; $("pg-txt").textContent = q.q; $("pg-ret").textContent = ""; $("btn-seguir").classList.add("oculto");
  const box = $("pg-opcoes"); box.innerHTML = "";
  q.a.map((t, i) => ({ t, i })).sort(() => Math.random() - 0.5).forEach(({ t, i }) => {
    const b = document.createElement("button"); b.textContent = t;
    b.onclick = () => {
      box.querySelectorAll("button").forEach(x => x.disabled = true);
      const certo = i === 0; g.tentativas++; b.classList.add(certo ? "certa" : "errada");
      if (certo) {
        const pts = g.tentativas === 1 ? 300 : 150; G.pontos += pts; G.acertos++; g.feita = true; som("certo");
        $("pg-ret").textContent = `Acertou! +${pts} pontos. ${q.ex}`;
      } else {
        G.vidas--; som("errado"); g.espera = 6; g.var++; g.spr.material.map = texGotaBloq;
        G.erros.push({ tema: g.tema, q: q.q, certa: q.a[0], ex: q.ex });
        $("pg-ret").textContent = `Não foi dessa vez (−1 vida). Releia as cartas-chave desta ${F.item.um}: daqui a alguns segundos ela traz outra pergunta sobre o mesmo assunto.`;
      }
      $("btn-seguir").classList.remove("oculto"); $("btn-seguir").focus();
    };
    box.appendChild(b);
  });
  $("ov-pergunta").classList.remove("oculto");
}
$("btn-seguir").onclick = () => {
  $("ov-pergunta").classList.add("oculto"); modo = "jogo";
  const g = gotaAtual; gotaAtual = null;
  if (G.vidas <= 0) return fimDeJogo(false);
  if (g && g.feita) {
    g.spr.visible = false; G.p.festa = true; G.p.tj = 0; setTimeout(() => { if (G) G.p.festa = false; }, 1200);
    if (g.final) { for (const s of [G.seg, G.seg2, G.seg3, G.seg4]) if (s) s.festa = true; const sub = Math.round(altEm(G.p.x, G.p.z) - G.altInicio);
      const ult = F.numero === 2 ? `Desde Papucaia, subimos ${sub.toLocaleString("pt-BR")} metros: a temperatura caiu cerca de ${Math.round(sub * 0.006)} °C!` : `Desde Papucaia, subimos ${sub.toLocaleString("pt-BR")} metros de altitude seguindo o rio!`;
      return falar([...F.falas.final, ["lontrilha", ult]], F.numero === 5 ? finalCap5 : finalFase); }
    verificarHeroi();
  }
};
// tudo o que precisa estar pronto antes da gota final
function pendentes() {
  const l = [];
  const g = F.gotas.filter(g => !g.final && !g.feita).length; if (g) l.push(`${g} ${g > 1 ? F.item.varias : F.item.um}`);
  for (const d of F.desafios) if (!G.desafios[d.id].feito) l.push(`desafio “${d.nome}”`);
  return l;
}
function verificarHeroi() {
  if (G.heroiVisivel) return;
  if (modo !== "jogo") { G.depois.push(verificarHeroi); return; }
  if (G.desafios[F.desafioHeroi].feito || (F.heroiN && G.desafios[F.desafioHeroi].n >= F.heroiN)) {
    G.heroiVisivel = true; F.marcaHeroi.visible = true;
    G.heroi = { id: F.heroi, x: F.heroiPos[0], z: F.heroiPos[1], face: "frente", flip: false, anda: false, t: 0, pulo: 0, dano: 0, inv: 0, jato: false, festa: true, tj: 0 };
    PERS[F.heroi].spr.visible = true; falar(F.falas.apareceu);
  }
}
function encontrarHeroi() {
  G.heroiNoTime = true; F.marcaHeroi.visible = false; G.pontos += 500; som("desafio");
  const h = G.heroi; h.festa = false; if (G.seg3) G.seg4 = h; else if (G.seg2) G.seg3 = h; else if (G.seg) G.seg2 = h; else G.seg = h; G.rastro = [];
  registrarHeroi(F.heroi); $("t-trocar").classList.remove("oculto");
  falar(F.falas.encontro);
}
function objetivo() {
  if (!G) return { txt: "" };
  if (G.explorando) { const c = F.cartas.filter(x => !x.pego).sort((a, b) => Math.hypot(a.x - G.p.x, a.y - G.p.z) - Math.hypot(b.x - G.p.x, b.y - G.p.z))[0];
    return { tit: "Exploração livre", txt: `Cartas: ${G.cartasPegas}/${F.cartas.length}. Abra a pausa para concluir o capítulo quando quiser.`, alvo: c ? [c.x, c.y] : null }; }
  if (F.numero === 4) { const o4 = objetivo4(); if (o4) return o4; }
  if (F.numero === 5) { const o5 = objetivo5(); if (o5) return o5; }
  if (G.alvoEscolhido === "surpresa") { const I = infoSurpresa(); if (I && !G.surpFeita) return { tit: "Surpresa do capítulo", txt: `${I.nome}: siga a estrela laranja (★).`, alvo: alvoSurpresa(G.p) }; G.alvoEscolhido = null; }
  if (G.alvoEscolhido) {
    const d = F.desafios.find(x => x.id === G.alvoEscolhido);
    if (d) return { tit: "Desafio", txt: d.txt, alvo: alvoDesafio(d) };
    const g = F.gotas.find(x => x.id === G.alvoEscolhido); if (g && !g.feita) return alvoGota(g);
    G.alvoEscolhido = null;
  }
  const perto = (lst) => { let b = null, bd = 1e9; for (const o of lst) { const d = Math.hypot(o[0] - G.p.x, o[1] - G.p.z); if (d < bd) { bd = d; b = o; } } return b; };
  if (!G.heroiVisivel && F.numero === 3) {
    const a = F.amostras.filter(a => !a.ok).sort((a, b) => Math.hypot(a.x - G.p.x, a.y - G.p.z) - Math.hypot(b.x - G.p.x, b.y - G.p.z))[0], n = F.amostras.filter(a => a.ok).length;
    return { tit: "Missão: martelo de geólogo", txt: `Colete amostras de rocha com o martelo. Com 4 amostras, a Litosfera acorda (${n}/4).`, alvo: a ? [a.x, a.y] : null };
  }
  if (!G.heroiVisivel && F.numero === 2) {
    const e = F.estacoes.filter(e => !e.ok).sort((a, b) => Math.hypot(a.x - G.p.x, a.y - G.p.z) - Math.hypot(b.x - G.p.x, b.y - G.p.z))[0];
    const st = F.estacoes.map(e => `${e.n} ${e.ok ? "✓" : "○"}`).join(" · ");
    return { tit: "Missão: medir o tempo", txt: `Chegue a cada estação meteorológica e aperte a ação (Espaço) para instalá-la nos três climas. Estações: ${st}`, alvo: e ? [e.x, e.y] : null };
  }
  if (!G.heroiVisivel) {
    const alvos = [...F.esgoto.filter(e => e.aberto).map(e => [e.x, e.y]), ...F.lixoObj.filter(l => !l.pego).map(l => [l.x, l.z])];
    const st = F.nucleos.map(n => `${n.nome} ${n.limpo ? "✓" : "○"}`).join(" · ");
    return { tit: "Missão: rios das cidades", txt: `Feche os canos de esgoto e recolha o lixo. ${st}`, alvo: perto(alvos) };
  }
  if (!G.heroiNoTime && F.numero === 3) return { tit: "Litosfera", txt: "Encontre a Litosfera na Pedra do Colégio, feita das rochas mais antigas do município.", alvo: F.heroiPos };
  if (!G.heroiNoTime) return F.numero === 2 ? { tit: "Atmosfera", txt: "Encontre a Atmosfera na rampa de voo livre da Serra do Soarinho, perto de Papucaia.", alvo: F.heroiPos } : { tit: "Hidrosfera", txt: "Encontre a Hidrosfera às margens do rio Macacu, perto da Sede.", alvo: F.heroiPos };
  const gl = F.gotas.filter(g => !g.final && !g.feita);
  if (gl.length) { const g = gl.sort((a, b) => Math.hypot(a.x - G.p.x, a.y - G.p.z) - Math.hypot(b.x - G.p.x, b.y - G.p.z))[0]; const o = alvoGota(g); o.tit = `${F.item.Varias} ${F.gotas.filter(g => g.feita).length}/${F.gotas.length}`; return o; }
  const dl = F.desafios.filter(d => !G.desafios[d.id].feito);
  if (dl.length) { const d = dl.map(d => [d, alvoDesafio(d)]).filter(x => x[1]).sort((a, b) => Math.hypot(a[1][0] - G.p.x, a[1][1] - G.p.z) - Math.hypot(b[1][0] - G.p.x, b[1][1] - G.p.z))[0]; if (d) return { tit: `Desafios ${F.desafios.length - dl.length}/${F.desafios.length}`, txt: d[0].txt, alvo: d[1] }; }
  const g7 = F.gotas.find(g => g.final), o = alvoGota(g7);
  if (F.numero >= 3) { o.tit = "Rumo ao Pico da Caledônia"; if (!o.carta) o.txt = `Suba até o alto da serra, perto do Pico da Caledônia (2.219 m), o ponto mais alto do município. A última ${F.item.um} está lá. A Litosfera escala os paredões.`; return o; }
  if (F.numero === 2) { o.tit = "Rumo ao alto da serra"; if (!o.carta) o.txt = `Suba até o alto da serra, perto do Pico da Caledônia. A última ${F.item.um} está lá em cima, no clima Subtropical Frio.`; return o; }
  if (o.carta) { o.tit = "Rumo à nascente"; return o; }
  return { tit: "Rumo à nascente", txt: `Suba o rio Macacu até a nascente, a ${F.altNascente.toLocaleString("pt-BR")} m. A Hidrosfera sobe as corredeiras pela água.`, alvo: F.nascente };
}
// a gota só abre com as cartas-chave: a seta aponta primeiro para a carta que falta mais perto
function alvoGota(g) {
  const falta = g.chaves.map(t => F.cartas.find(c => c.titulo === t)).filter(c => !c.pego);
  if (falta.length) { falta.sort((a, b) => Math.hypot(a.x - G.p.x, a.y - G.p.z) - Math.hypot(b.x - G.p.x, b.y - G.p.z)); return { tit: "Carta", txt: `Encontre a carta “${falta[0].titulo}” para abrir a ${F.item.um} ${g.tema}.`, alvo: [falta[0].x, falta[0].y], carta: true }; }
  return { tit: F.item.Um, txt: `${F.item.Um} liberada: ${g.tema}.`, alvo: [g.x, g.y] };
}
function alvoDesafio(d) {
  const p = G.p;
  if (d.id === "nascentes") { let b = null, bd = 1e9; D.nascentes.forEach(([x, z], i) => { if (G.nasc.has(i)) return; const e = (x - p.x) ** 2 + (z - p.z) ** 2; if (e < bd) { bd = e; b = [x, z]; } }); return b; }
  if (d.id === "divisor") { let b = null, bd = 1e9; for (const [x, z] of F.divisor) { const e = (x - p.x) ** 2 + (z - p.z) ** 2; if (e < bd) { bd = e; b = [x, z]; } } return b; }
  if (d.id === "limpo") { const e = F.esgoto.find(e => e.aberto); if (e) return [e.x, e.y]; const l = F.lixoObj.find(l => !l.pego); return l ? [l.x, l.z] : [d.x, d.y]; }
  if (d.id === "encontro") return F.encontroRios[0];
  if (d.id === "patrimonio") { const c = F.cartas.filter(c => c.tipo === "patrimonio" && !c.pego).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.z) - Math.hypot(b.x - p.x, b.y - p.z))[0]; return c ? [c.x, c.y] : [p.x, p.z]; }
  if (d.id === "fogo") { const f = F.fogoObj.filter(f => f.vida > 0).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0]; return f ? [f.x, f.z] : [d.x, d.y]; }
  { const a = alvoTema(d, p); if (a !== undefined) return a; }
  if (F.numero === 5) { const a = alvoDesafio5(d, p); if (a !== undefined) return a; }
  if (F.numero === 4) { const a = alvoDesafio4(d, p); if (a !== undefined) return a; }
  if (F.numero === 3) { const a = alvoDesafio3(d, p); if (a !== undefined) return a; }
  if (F.numero === 2) { const a = alvoDesafio2(d, p); if (a !== undefined) return a; }
  if (d.id === "agro") { const m = F.mudaObj.find(m => !m.plantada); return m ? [m.x, m.z] : [d.x, d.y]; }
  return [d.x, d.y];
}

/* ---------- missões ---------- */
function abrirMissoes() {
  if (!G || modo !== "jogo") return; modo = "missoes";
  const n = F.gotas.filter(g => g.feita).length;
  let h = `<p class="missoes-tit">${F.item.Varias} ${F.item.dono} (${n}/${F.gotas.length})</p>`;
  for (const g of F.gotas) {
    const bloq = g.final && !G.heroiNoTime;
    const ch = g.chaves.map(t => `${F.cartas.find(c => c.titulo === t).pego ? "✓" : "○"} ${t}`).join(" · ");
    h += `<div class="missao${g.feita ? " ok" : ""}"><span class="st">${g.feita ? "✓" : g.final ? "!" : "?"}</span><div><b>${esc(g.tema)}</b><span>${g.feita ? "Respondida" : esc("Cartas-chave: " + ch) + (bloq ? `. Encontre também a ${NOMES[F.heroi]}.` : "")}</span></div>${g.feita ? "" : `<button data-alvo="${g.id}" class="${G.alvoEscolhido === g.id ? "ativo" : ""}">Seguir</button>`}</div>`;
  }
  h += `<p class="missoes-tit" style="margin-top:14px">${F.numero === 5 ? "Desafios da Biosfera" : F.numero === 4 ? "Desafios da Pirosfera" : F.numero === 3 ? "Desafios da Litosfera" : F.numero === 2 ? "Desafios do clima" : "Desafios da bacia"} (${Object.values(G.desafios).filter(d => d.feito).length}/${F.desafios.length})</p>`;
  for (const d of F.desafios) {
    const s = G.desafios[d.id], prog = d.id === "nascentes" ? (G.nasc.size < 5 ? ` (${G.nasc.size}/5)` : ` (${G.nasc.size.toLocaleString("pt-BR")}; próximo nível: ${proximaMetaNasc().toLocaleString("pt-BR")})`) : d.id === "limpo" ? ` (${F.nucleos.map(n => `${n.nome} ${n.limpo ? "✓" : "○"}`).join(", ")}; ${F.esgoto.filter(e => !e.aberto).length}/${F.esgoto.length} canos, ${F.lixoObj.filter(l => l.pego).length}/${F.lixoObj.length} lixos)` : d.id === "fogo" ? ` (${F.fogoObj.filter(f => f.vida <= 0).length}/${F.fogoObj.length} focos)` : d.id === "patrimonio" ? ` (${F.cartas.filter(c => c.tipo === "patrimonio" && c.pego).length}/${F.cartas.filter(c => c.tipo === "patrimonio").length})` : d.id === "agro" ? ` (${F.mudaObj.filter(m => m.plantada).length}/6 mudas)` : progressoTema(d) !== null ? progressoTema(d) : F.numero === 5 ? progresso5(d) : F.numero === 4 ? progresso4(d) : F.numero === 3 ? progresso3(d) : F.numero === 2 ? progresso2(d) : "";
    h += `<div class="missao${s.feito ? " ok" : ""}"><span class="st">${s.feito ? "✓" : ""}</span><div><b>${esc(d.nome)}${prog}</b><span>${esc(d.txt)}</span></div>${s.feito ? "" : `<button data-alvo="${d.id}" class="${G.alvoEscolhido === d.id ? "ativo" : ""}">Seguir</button>`}</div>`;
  }
  if (F.numero === 5) h += missoes5();
  const IS = infoSurpresa();
  if (IS) h += `<p class="missoes-tit" style="margin-top:14px">Surpresa do capítulo</p><div class="missao${G.surpFeita ? " ok" : ""}"><span class="st">${G.surpFeita ? "✓" : "★"}</span><div><b>${esc(IS.nome)}</b><span>${G.surpFeita ? "Feita!" : "Procure a estrela laranja (★) no mapa e aperte a ação perto dela."}</span></div>${G.surpFeita ? "" : `<button data-alvo="surpresa" class="${G.alvoEscolhido === "surpresa" ? "ativo" : ""}">Seguir</button>`}</div>`;
  $("lista-missoes").innerHTML = h;
  $("lista-missoes").querySelectorAll("button[data-alvo]").forEach(b => b.onclick = () => { G.alvoEscolhido = b.dataset.alvo; fecharMissoes(); });
  $("ov-missoes").classList.remove("oculto");
}
function fecharMissoes() { $("ov-missoes").classList.add("oculto"); if (modo === "missoes") modo = "jogo"; }

/* =====================================================================
   DESENHO E HUD
   ===================================================================== */
const vtmp = new THREE.Vector3();
function desenhar() {
  if (G && G.p) { atualizarHD(G.p.x, G.p.z); moverSol(G.p.x, G.p.z); }
  const p = G.p, hy = G.voo ? G.voo.y : G.para ? G.para.y : chao(p.x, p.z), pitch = G.pitch ?? 0.95;
  posicionarPersonagem(p); if (G.seg) posicionarPersonagem(G.seg); if (G.seg2) posicionarPersonagem(G.seg2); if (G.seg3) posicionarPersonagem(G.seg3); if (G.seg4) posicionarPersonagem(G.seg4);
  if (G.heroiVisivel && !G.heroiNoTime && G.heroi) { const h = G.heroi; h.tj += 0.016; posicionarPersonagem(h); }
  cam.position.set(p.x + Math.sin(G.yaw) * Math.cos(pitch) * G.dist, hy + Math.sin(pitch) * G.dist, p.z + Math.cos(G.yaw) * Math.cos(pitch) * G.dist);
  const cc = chao(cam.position.x, cam.position.z) + 6; if (cam.position.y < cc) cam.position.y = cc;
  cam.lookAt(p.x, hy + 1.2, p.z);
  cena.fog.near = G.dist * 2.5; cena.fog.far = G.dist * 2.5 + 320 + (0.95 - Math.min(0.95, pitch)) * 400;
  const ob = objetivo(); G.obj = ob;
  if (ob.alvo) {
    const dx = ob.alvo[0] - p.x, dz = ob.alvo[1] - p.z, d = Math.hypot(dx, dz); ob.dist = d;
    setaChao.visible = d > 5 && modo === "jogo";
    const pul = 3 + Math.sin(G.t * 4) * 0.25, ax = p.x + dx / d * pul, az = p.z + dz / d * pul;
    setaChao.position.set(ax, chao(ax, az) + 0.3, az); setaChao.rotation.y = Math.atan2(dx, dz);
  } else setaChao.visible = false;
  if (ob.alvo) { farol.visible = true; farol.position.set(ob.alvo[0], chao(ob.alvo[0], ob.alvo[1]), ob.alvo[1]); farol.material.opacity = 0.3 + Math.sin(G.t * 3) * 0.08; const k = 1 + ((G.t * 0.8) % 1) * 0.5; farol.children[0].scale.set(k, k, k); farol.children[0].material.opacity = 0.8 * (1 - ((G.t * 0.8) % 1)); } else farol.visible = false;
  for (const l of ROT) l.s.visible = visto(l.x, l.y) && Math.hypot(l.x - p.x, l.y - p.z) < G.dist * 3.5;
  for (const l of PLV) l.s.visible = visto(l.x, l.y) && Math.hypot(l.x - p.x, l.y - p.z) < G.dist * 3;
  if (F.numero === 2) desenharClima();
  desenharParapente();
  renderer.render(cena, cam);
  // rótulos
  for (const l of ROT) l.s.visible = visto(l.x, l.y) && Math.hypot(l.x - p.x, l.y - p.z) < G.dist * 3.5;
  for (const l of PLV) l.s.visible = visto(l.x, l.y) && Math.hypot(l.x - p.x, l.y - p.z) < G.dist * 3;
  $("seta").style.display = "none";
  atualizarHud();
}
let hudT = 0;
function atualizarHud(forcar) {
  if (!G) return; const agora = performance.now(); if (!forcar && agora - hudT < 120) return; hudT = agora;
  const p = G.p, [gx, gz] = celula(p.x, p.z), h = altEm(p.x, p.z), r = REL(gx, gz), u = USO(gx, gz), b = BAC(gx, gz);
  $("h-alt").textContent = Math.round(h).toLocaleString("pt-BR") + " m"; $("h-marca").style.left = Math.min(100, h / 2300 * 100) + "%";
  $("h-rel").textContent = r < D.relevo.length ? D.relevo[r] : "–";
  $("h-bac").textContent = D.bacias[b] || "–";
  const af = aflAqui(gx, gz), nomeAf = af && D.afluentes[af - 1] ? D.afluentes[af - 1].nome : "";
  $("h-uso").textContent = u === 4 ? RIO_BAC[b] : nomeAf ? `${nomeAf} (${USOS[u] === "Afluente" ? "afluente" : USOS[u]})` : (USOS[u] || "–");
  let perto = null, dm = 1e9; for (const l of D.locs) { const d = Math.hypot(l.x - p.x, l.y - p.z); if (d < dm) { dm = d; perto = l; } }
  $("h-loc").textContent = perto ? `${perto.n} (${fmtKm(dm)})` : "–";
  $("c-alt").textContent = $("h-alt").textContent;
  $("c-resto").textContent = [(D.bacias[b] || "").replace("Bacia do rio ", "Bacia "), nomeAf || (eAgua(u) ? USO_CURTO[u] : REL_CURTO[r] || ""), perto ? perto.n : ""].filter(Boolean).join(" · ");
  $("ponto").style.left = (p.x / DW * 100) + "%"; $("ponto").style.top = (p.z / DH * 100) + "%";
  const ob = G.obj || objetivo();
  const chOb = (ob.tit || "") + "|" + ob.txt; if (chOb !== G.obChave) { G.obChave = chOb; G.obAte = G.t + 10; }
  const obCurto = G.t > (G.obAte || 0), elOb = $("objetivo");
  const htmlOb = `<small>${esc(ob.tit || "Objetivo")}${ob.dist ? ` · ${fmtKm(ob.dist)}` : ""}${obCurto ? ' <i class="ob-ver">ver ▸</i>' : ""}</small>${obCurto ? "" : `<span class="ob-txt">${esc(ob.txt)}</span>`}`;
  if (htmlOb !== elOb.dataset.h) { elOb.dataset.h = htmlOb; elOb.innerHTML = htmlOb; elOb.classList.toggle("curto", obCurto); }
  const ma = $("mini-alvo"); if (ob.alvo) { ma.style.display = "block"; ma.style.left = (ob.alvo[0] / DW * 100) + "%"; ma.style.top = (ob.alvo[1] / DH * 100) + "%"; } else ma.style.display = "none";
  $("s-vidas").textContent = "♥".repeat(Math.max(0, G.vidas)) + "♡".repeat(Math.max(0, G.vmax - G.vidas));
  $("s-pontos").textContent = Math.round(G.pontos).toLocaleString("pt-BR"); $("s-tempo").textContent = fmtTempo(G.tempo);
  $("s-nasc").textContent = G.nasc.size.toLocaleString("pt-BR");
  $("s-cartas").textContent = `${G.cartasPegas}/${F.cartas.length}`; $("s-gotas").textContent = `${F.gotas.filter(g => g.feita).length}/${F.gotas.length}`;
  if (F.numero === 2) hud2(gx, gz, h);
  if (F.numero >= 3) hud3(gx, gz);
  const c = modo === "jogo" ? contexto() : null, dica = $("dica");
  // dica do botão de ação: aparece só na primeira vez de cada tipo, por alguns segundos
  const temDica = c && (c.tipo === "cano" || c.tipo === "placa" || c.tipo === "muda" || c.dica);
  G.dicas ??= {}; if (temDica && G.dicas[c.tipo] === undefined) G.dicas[c.tipo] = G.t;
  if (temDica && G.t - G.dicas[c.tipo] < 5) { dica.style.display = "block"; dica.textContent = c.dica && c.tipo === "medir" ? c.txt : `${matchMedia("(pointer:coarse)").matches ? "Botão" : "Espaço"}: ${c.txt}`; } else dica.style.display = "none";
  if (c) $("t-acao").textContent = c.rotulo || (c.tipo === "cano" ? "Fechar" : c.tipo === "placa" ? "Placa" : c.tipo === "muda" ? "Plantar" : c.tipo === "jato" ? "Jato" : "Pular");
}
const rc = $("retrato").getContext("2d");
function retrato(t) {
  if ($("dialogo").classList.contains("oculto")) return;
  rc.clearRect(0, 0, 240, 300); const q = $("dialogo").dataset.quem || "lontrilha";
  if (q === "atmosfera") return desenharSprite(rc, q, "frente", t, 120, 296, 250);
  desenharSprite(rc, q, q === "lontrilha" ? "acena" : "comemora", t, 120, 296, 260);
}

/* =====================================================================
   LAÇO
   ===================================================================== */
let ultimo = performance.now();
const QUAL = { pr: 1, prMax: 1, q: 0, t: 0, lento: 0, lentoS: 0, avisou: false };
function medirQualidade(dt) {
  if (!renderer || modo !== "jogo") return; QUAL.q++; QUAL.t += dt; if (QUAL.t < 2.5) return;
  const fps = QUAL.q / QUAL.t; QUAL.q = 0; QUAL.t = 0;
  if (CEL) {   // celular: ajusta a resolução para manter o jogo fluido
    if (fps < 28 && QUAL.pr > 0.7) { QUAL.pr = Math.max(0.7, QUAL.pr - 0.15); renderer.setPixelRatio(QUAL.pr); ajustar(); }
    else if (fps > 50 && QUAL.pr < QUAL.prMax) { QUAL.pr = Math.min(QUAL.prMax, QUAL.pr + 0.1); renderer.setPixelRatio(QUAL.pr); ajustar(); }
  } else if (fps < 38 && SOMBRA.on && SOMBRA.sol && SOMBRA.sol.castShadow) { if (++QUAL.lentoS >= 2) { SOMBRA.sol.castShadow = false; SOMBRA.on = false; console.info("sombras desligadas: computador lento"); } }
  else if (fps < 22) { if (++QUAL.lento >= 3 && !QUAL.avisou) { QUAL.avisou = true; aviso("O jogo está lento neste aparelho. No menu inicial, escolha “Celular ou tablet” para ficar mais leve.", 6); } } else QUAL.lento = 0;
}
function laco(agora) {
  const dt = Math.max(0, Math.min(0.1, (agora - ultimo) / 1000)); ultimo = agora; if (!TESTE) medirQualidade(dt);
  if (modo === "editor" && renderer) { AGUAS.uni.tempo.value += dt; if (window.__editorQuadro) window.__editorQuadro(dt); renderer.render(cena, cam); requestAnimationFrame(laco); return; }
  if (G && modo === "jogo") atualizar(dt);
  if (G && renderer) { if (modo === "jogo") { atualizarAguas(dt); atualizarBois(dt); atualizarAmbiente(dt); } else AGUAS.uni.tempo.value += dt; }
  if (G && renderer && ["jogo", "dialogo", "carta", "pergunta", "pausa", "missoes", "escolha", "tempo"].includes(modo)) { if (modo !== "jogo") G.t += dt; desenhar(); retrato(agora / 1000); }
  requestAnimationFrame(laco);
}

/* =====================================================================
   TELAS
   ===================================================================== */
// tela cheia ao começar (celular e computador); no celular já trava na horizontal,
// assim o aparelho não precisa girar depois e o aviso do navegador aparece uma vez só
function telaCheia() {
  try {
    const el = document.documentElement, pedir = el.requestFullscreen || el.webkitRequestFullscreen;
    if (!pedir || document.fullscreenElement || document.webkitFullscreenElement) return;
    const travar = () => { try { if (matchMedia("(pointer:coarse)").matches && screen.orientation && screen.orientation.lock) screen.orientation.lock("landscape").catch(() => {}); } catch {} };
    const r = pedir.call(el, { navigationUI: "hide" });
    if (r && r.then) r.then(travar, () => {}); else travar();
  } catch {}
}
function sairTelaCheia() {
  try { if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock(); } catch {}
  try { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); else if (document.webkitFullscreenElement && document.webkitExitFullscreen) document.webkitExitFullscreen(); } catch {}
}
function mostrarTela(id) {
  if (id !== "tela-jogo") sairTelaCheia();
  ["tela-inicio", "tela-jogo", "tela-fim", "tela-ranking"].forEach(t => $(t).classList.toggle("oculto", t !== id));
  if (id === "tela-jogo") ajustar();
  if (id === "tela-inicio" && typeof desenharCarreira === "function") desenharCarreira();
  if (id !== "tela-jogo") modo = id === "tela-inicio" ? "menu" : "fim";
  if (id === "tela-inicio") montarHerois();
  window.scrollTo(0, 0);
}
const HEROIS = [
  { id: "lontrilha", nome: "Lontrilha", txt: "A guia da expedição. Pula, nada e fecha os canos de esgoto.", anim: "acena" },
  { id: "hidrosfera", nome: "Hidrosfera", txt: "Nada rápido, sobe corredeiras e lança jatos d'água.", anim: "comemora", onde: "Encontre no capítulo 1" },
  { id: "atmosfera", nome: "Atmosfera", txt: "Plana do alto das serras e sopra a névoa para longe.", anim: "frente", onde: "Encontre no capítulo 2" },
  { id: "litosfera", nome: "Litosfera", txt: "Escala paredões e mostra a tatuagem: mapas geológico, de relevo e de solos.", anim: "frente", onde: "Encontre no capítulo 3" },
  { id: "pirosfera", nome: "Pirosfera", txt: "Faz raio-X das rochas e desperta o magma. Às vezes solta faíscas!", anim: "frente", onde: "Encontre no capítulo 4" }
];
function encontrados() { try { return JSON.parse(localStorage.getItem("expedicao_herois") || "[]"); } catch { return []; } }
function registrarHeroi(id) { const l = encontrados(); if (!l.includes(id)) { l.push(id); try { localStorage.setItem("expedicao_herois", JSON.stringify(l)); } catch {} } }
function montarHerois() {
  const ok = new Set(["lontrilha", ...encontrados()]);
  $("herois").innerHTML = HEROIS.map(h => {
    const lib = ok.has(h.id);
    return `<div class="heroi${lib ? "" : " bloq"}"><span class="ret"><img src="img/${h.id}_menu.webp?v=3" alt="${lib ? esc(h.nome) : "Personagem ainda não encontrado"}" loading="lazy" decoding="async">${lib ? "" : "<i>?</i>"}</span><b>${lib ? esc(h.nome) : "???"}</b><span>${esc(lib ? h.txt : h.onde)}</span></div>`;
  }).join("");
}
// menu: imagens fixas dos personagens (mais leve que as animações)
document.querySelectorAll("#niveis button").forEach(b => b.onclick = () => { nivel = +b.dataset.n; document.querySelectorAll("#niveis button").forEach(x => x.setAttribute("aria-pressed", x === b)); try { localStorage.setItem("expedicao_nivel", nivel); } catch {} });
try { const n = +localStorage.getItem("expedicao_nivel"); if (n === 2) document.querySelector('#niveis button[data-n="2"]').click(); } catch {}

async function jogar() {
  const nome = $("nome").value.trim();
  const semNome = TESTE || params.has("hudedit") || params.has("previa");
  if (!nome && !semNome) { $("nome").focus(); $("nome").placeholder = "Digite seu nome para jogar"; return; }
  if (!semNome) try { localStorage.setItem("atlasmacacu_jogador", JSON.stringify({ nome, turma: $("turma").value.trim() })); } catch {}
  try { localStorage.setItem("expedicao_cap", CAP); } catch {}
  mostrarTela("tela-jogo"); modo = "carregando"; $("carregando").classList.remove("oculto");
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume(); } catch {}
  telaCheia();
  await pronto; $("carregando").classList.add("oculto"); ajustar();
  novaPartida(); povoar(G.p.x, G.p.z); G.ultimoPovoar = { x: G.p.x, z: G.p.z }; ultimo = performance.now();
  musicaDesligar(); musicaLigar(); ambienteLigar();
  falar(F.falas.inicio);
}
$("btn-jogar").onclick = () => { const ir = +$("btn-jogar").dataset.ir; if (ir && ir !== CAP) { if (!$("nome").value.trim() && !TESTE) { $("nome").focus(); $("nome").placeholder = "Digite seu nome para jogar"; return; } try { localStorage.setItem("atlasmacacu_jogador", JSON.stringify({ nome: $("nome").value.trim(), turma: $("turma").value.trim() })); } catch {} return irCap(ir); } jogar(); };
$("objetivo").onclick = () => { if (G) G.obAte = G.t + 10; };
$("t-ajuda").onclick = chamarAjuda;
$("btn-mapa3").onclick = () => { if (G && modo === "jogo") abrirCamadas(); };
document.querySelectorAll("#camadas-menu button[data-m]").forEach(b => b.onclick = () => ligarCamada(+b.dataset.m));
$("camadas-fechar").onclick = () => $("camadas-menu").classList.add("oculto");
$("camada3").addEventListener("click", ev => { ev.stopPropagation(); if (ev.target.closest("#camada3-off")) { ligarCamada(0); $("painel").classList.remove("aberto"); return; }
  if ($("painel").classList.contains("aberto") && matchMedia("(pointer:coarse), (max-width:820px)").matches) { $("painel").classList.remove("aberto"); return; } $("camada3").classList.toggle("leg-aberta"); }); $("btn-denovo").onclick = jogar;
$("btn-menu").onclick = () => mostrarTela("tela-inicio");
$("btn-ranking").onclick = () => { mostrarTela("tela-ranking"); mostrarRanking("ranking-pagina", null, 30); };
$("btn-rank-voltar").onclick = () => mostrarTela("tela-inicio");
$("link-pdf").href = CFG.pdfAtlas || "https://www.atlasmacacu.com.br/";

// fim do capítulo: continuar explorando (cartas que faltam) ou seguir para a próxima aventura
function finalFase() {
  const faltam = F.cartas.filter(c => !c.pego).length;
  if (!faltam) return fimDeJogo(true);
  escolher({ tag: "Missão cumprida", titulo: "E agora?", texto: `Você cumpriu todos os desafios do capítulo ${F.numero}! Ainda há ${faltam} carta${faltam > 1 ? "s" : ""} pelo mapa. Quer continuar explorando ou está pronto para a próxima aventura?`, livre: true,
    op: [{ t: `Continuar explorando e procurar as ${faltam} carta${faltam > 1 ? "s" : ""} que faltam`, k: "explorar" }, { t: "Estou pronto para a próxima aventura!", k: "fim" }] }, (o) => {
    if (o.k === "fim") return fimDeJogo(true);
    G.explorando = true; G.tempoFim = G.tempo; $("btn-concluir").classList.remove("oculto");
    aviso("Explore à vontade! Quando quiser terminar, abra a pausa e toque em “Concluir o capítulo”.", 7);
  });
}
async function fimDeJogo(venceu) {
  if (G && G.explorando) { venceu = true; G.tempo = G.tempoFim; } $("btn-concluir").classList.add("oculto");
  musicaDesligar(); ambienteDesligar();
  if (G.acabou) return; G.acabou = true;
  ["ov-pergunta", "ov-pausa", "ov-missoes", "toast", "dialogo", "aviso"].forEach(i => $(i).classList.add("oculto"));
  sairTelaCheia();
  const bonus = venceu ? G.vidas * 300 + Math.max(0, Math.round(3000 - G.tempo * 2)) : 0;
  const pontos = Math.round((G.pontos + bonus) * (nivel === 2 ? 1.5 : 1)), nc = G.cartasPegas, nd = Object.values(G.desafios).filter(d => d.feito).length, ng = F.gotas.filter(g => g.feita).length;
  salvarNevoa();
  // carreira: guarda o capítulo concluído no nome de quem jogou e oferece o próximo
  const proxCap = venceu && window.CARREIRA ? CARREIRA.CAPS.find(k => k.n === CAP + 1 && CARREIRA.noAr(k)) : null;
  if (venceu && window.CARREIRA && !TESTE && !params.has("previa") && $("nome").value.trim()) { CARREIRA.concluir($("nome").value.trim(), CAP, { pontos, cartas: nc, carreira: CARREIRA.modo() === "carreira" }); try { sessionStorage.removeItem("expedicao_escolha"); } catch {} }
  $("btn-proximo").classList.toggle("oculto", !proxCap);
  { const nd = (($("nome") && $("nome").value.trim()) || (window.CARREIRA && CARREIRA.nomeSalvo()) || (params.has("diploma") ? "Estudante" : "")), dip = venceu && CAP === 5 && diplomaLiberado(nd); $("btn-diploma").classList.toggle("oculto", !dip); if (dip) { $("btn-diploma").onclick = () => abrirDiploma(nd); setTimeout(() => abrirDiploma(nd), 900); } }
  if (proxCap) { $("btn-proximo").textContent = `Seguir para o capítulo ${proxCap.n}`; $("btn-proximo").onclick = () => irCap(proxCap.n); }
  $("fim-tit").innerHTML = venceu ? `Capítulo ${F.numero} <b>concluído!</b>` : "Fim da <b>expedição</b>";
  $("l-fim-gotas").textContent = F.item.Varias;
  $("fim-sub").textContent = (venceu ? (F.numero === 5 ? `A teia da vida está costurada! A Biosfera chegou ao Pico da Caledônia com a Força da teia em ${forca5()}%.${medalhasTxt5() ? ` Medalhas: ${medalhasTxt5()}.` : ""} Água, ar, rocha, calor e vida: a expedição está completa. Bônus de ${bonus.toLocaleString("pt-BR")} pontos pelas vidas e pelo tempo.` : F.numero === 4 ? `As cinco esferas juntas no Pico da Caledônia! Água, ar, rocha e calor fazem a paisagem do município. Agora a vida vai nascer desse encontro: o capítulo 5 é da Biosfera. Bônus de ${bonus.toLocaleString("pt-BR")} pontos pelas vidas e pelo tempo.` : F.numero === 3 ? `Você, a Hidrosfera, a Atmosfera e a Litosfera completaram todas as pedrinhas e desafios e chegaram ao Pico da Caledônia! Bônus de ${bonus.toLocaleString("pt-BR")} pontos pelas vidas e pelo tempo.` : F.numero === 2 ? `Você, a Hidrosfera e a Atmosfera completaram todas as nuvenzinhas e desafios e chegaram ao alto da serra! Bônus de ${bonus.toLocaleString("pt-BR")} pontos pelas vidas e pelo tempo.` : `Você e a Hidrosfera completaram todas as gotas e desafios e chegaram à nascente do rio Macacu! Bônus de ${bonus.toLocaleString("pt-BR")} pontos pelas vidas e pelo tempo.`) : "As vidas acabaram. Leia as cartas com atenção e tente de novo!") + (nivel === 2 ? " Modo difícil: pontos ×1,5." : "") + ` Nascentes descobertas: ${G.nasc.size.toLocaleString("pt-BR")} de ${D.nascentes.length.toLocaleString("pt-BR")}${G.metasNasc && G.metasNasc.has("todas") ? " (todas: bônus máximo!)" : G.metasNasc && G.metasNasc.size ? ` (nível ${Math.max(...[...G.metasNasc].filter(x => typeof x === "number")).toLocaleString("pt-BR")} alcançado)` : ""}.`;
  $("fim-pontos").textContent = pontos.toLocaleString("pt-BR"); $("fim-tempo").textContent = fmtTempo(G.tempo);
  $("fim-acertos").textContent = `${ng}/${F.gotas.length}`; $("fim-cartas").textContent = `${nc}/${F.cartas.length}`; $("fim-desafios").textContent = `${nd}/${F.desafios.length}`;
  $("revisao").innerHTML = G.erros.length ? `<div class="revisao"><h3>Para revisar</h3><ul>${G.erros.map(e => `<li><b>${esc(e.q)}</b> Resposta: <em>${esc(e.certa)}</em>. ${esc(e.ex)}</li>`).join("")}</ul></div>` : "";
  $("fim-lista").innerHTML = F.cartas.map(c => c.pego
    ? `<div class="carta"><span class="ct-fase ${c.tipo === "atlas" ? "" : c.tipo === "patrimonio" ? "patrimonio" : "basica"}">${c.tipo === "atlas" ? "Atlas" : c.tipo === "patrimonio" ? "Patrimônio" : "Conceito"}</span>${c.foto ? `<img ${String(c.foto).startsWith("asset:") ? `data-asset="${esc(c.foto)}"` : `src="${esc(c.foto)}"`} alt="${esc(c.legenda || "")}" class="ct-foto">` : ""}<b>${esc(c.titulo)}</b>${esc(c.texto)}${c.pagina ? `<small>Atlas Macacu, p. ${esc(c.pagina)}</small>` : ""}</div>`
    : `<div class="carta falta"><span class="ct-fase">${c.tipo === "atlas" ? "Atlas" : c.tipo === "patrimonio" ? "Patrimônio" : "Conceito"}</span><b>Carta não encontrada</b>${c.pagina ? `Leia o Atlas Macacu, p. ${esc(c.pagina)}, para descobrir.` : "Explore mais o mapa para encontrá-la."}</div>`).join("");
  document.querySelectorAll("#fim-lista img[data-asset]").forEach(i => fotoEm(i, i.dataset.asset));
  mostrarTela("tela-fim");
  let meuId = null;
  if (TESTE || params.has("previa")) $("fim-salvo").textContent = params.has("previa") ? "Prévia do editor: não vai para o ranking." : "Partida de teste: não vai para o ranking.";
  else {
    $("fim-salvo").textContent = "Salvando no ranking…";
    try {
      const r = await salvar({ nome: $("nome").value.trim().slice(0, 30), turma: $("turma").value.trim().slice(0, 30), pontos, tempo: Math.round(G.tempo * 10) / 10, capitulo: F.numero, acertos: ng, concluiu: venceu, cartas: nc, nivel });
      window.AtlasRecordes?.salvar('expedicao', 'c' + F.numero, pontos).catch(e => console.warn(e));
      meuId = r.id; $("fim-salvo").textContent = r.online ? "Resultado salvo no ranking." : "Resultado salvo no ranking deste computador.";
    } catch (e) { console.error(e); $("fim-salvo").textContent = "Não foi possível salvar no ranking agora."; }
  }
  mostrarRanking("ranking-fim", meuId, 15);
}
async function mostrarRanking(alvo, meuId, limite) {
  const box = $(alvo); box.innerHTML = '<p class="vazio">Carregando…</p>';
  try {
    const l = await listar(limite, CAP);
    if (!l.length) { box.innerHTML = `<p class="vazio">Ninguém jogou o capítulo ${CAP} ainda. Seja o primeiro!</p>`; return; }
    box.innerHTML = `<table class="ranking"><thead><tr><th>#</th><th>Jogador</th><th class="r">Modo</th><th class="r">Cartas</th><th class="r">${esc(F.item.Varias)}</th><th class="r">Pontos</th><th class="r">Tempo</th></tr></thead><tbody>` +
      l.map((r, i) => `<tr class="${r.id === meuId ? "voce" : ""}"><td class="n">${i + 1}º</td><td>${esc(r.nome)}${r.turma ? `<span class="turma">${esc(r.turma)}</span>` : ""}</td><td class="r">${(r.nivel || 1) === 2 ? "Difícil" : "Fácil"}</td><td class="r">${r.cartas}</td><td class="r">${r.acertos}${r.concluiu ? " ✓" : ""}</td><td class="r"><b>${Number(r.pontos).toLocaleString("pt-BR")}</b></td><td class="r">${fmtTempo(r.tempo)}</td></tr>`).join("") +
      "</tbody></table>" + (online() ? "" : '<p class="aviso">Ranking deste computador. O ranking online aparece quando o Firebase estiver configurado em js/config.js.</p>');
  } catch (e) { console.error(e); box.innerHTML = '<p class="vazio">Não foi possível carregar o ranking.</p>'; }
}

/* ---------- início ---------- */
try { const j = JSON.parse(localStorage.getItem("atlasmacacu_jogador") || "null"); if (j) { $("nome").value = j.nome || ""; $("turma").value = j.turma || ""; } } catch {}
montarHerois();
requestAnimationFrame(laco);
montarCapitulos();
pronto = carregarMapa(Promise.all(["lontrilha", "hidrosfera", "atmosfera", "litosfera", "pirosfera", "biosfera"].slice(0, CAP + 1).map(carregarFolha))).catch(e => { console.error(e); $("carga").textContent = "Não foi possível carregar o mapa 3D. Recarregue a página."; throw e; });
if (TESTE && !EDITOR && !params.has("hudedit")) pronto.then(() => jogar());
// ?hudedit=1: o editor abre o jogo parado, com todos os elementos da tela à mostra, para arrumar posição e tamanho
if (params.has("hudedit")) pronto.then(async () => {
  document.body.classList.add("hud-edit");
  await jogar();
  setTimeout(() => {
    modo = "editor";
    const mostrar = (id, html) => { const el = $(id); if (!el) return; el.classList.remove("oculto"); if (html != null) el.innerHTML = html; return el; };
    mostrar("objetivo", "<b>Missão: exemplo</b> <span class=\"ob-txt\">Texto da missão atual, como aparece durante o jogo.</span>");
    mostrar("aviso", "Exemplo de aviso: aparece por alguns segundos durante o jogo.");
    mostrar("dica", "Exemplo de dica de controle").style.display = "block";
    mostrar("rio-info", "<b>Rio Macacu</b><span>Exemplo de informação do rio</span>").classList.add("on");
    mostrar("termo"); mostrar("tempo-hud").style.display = "flex";
    for (const id of ["t-ajuda", "t-visao", "t-trocar"]) mostrar(id);
    window.__hudPronto = true;
  }, 900);
});
/* ---------- ponte com o editor e com os extras publicados (modelos 3D, texturas) ---------- */
const MOTOR = {
  THREE, CAP, EDITOR, ESTILO, SUBST, TEXRUA, NV, ROT, fixos, corArv, corCasa, corTelha, corLaje, hexRgb, M_POR_UN_: () => M_POR_UN,
  get D() { return D; }, get F() { return F; }, get G() { return G; }, get AGF() { return AGF; }, get AGW() { return AGW; }, get AGH() { return AGH; }, get DW() { return DW; }, get DH() { return DH; },
  get cena() { return cena; }, get cam() { return cam; }, get renderer() { return renderer; }, get terreno() { return terreno; }, get arvores() { return arvores; }, get casas() { return casas; }, get telhas() { return telhas; }, get ruasMesh() { return ruasMesh; }, get AGUAS() { return AGUAS; },
  get modo() { return modo; }, set modo(v) { modo = v; },
  chao, altEm, aguaEm, visto, povoar, refazerRuas, refazerAguas, novaPartida, mostrarTela, ajustar, aviso, fixar, atualizarHD, moverSol
};
window.__motor = MOTOR;
// extras do pacote publicado: carregados depois do mapa, sem atrasar o início do jogo
if (ED && (ED.modelos?.length || ED.subst?.arvore || ED.subst?.casa || (ED.estilo && ED.estilo.tex && Object.values(ED.estilo.tex).some(Boolean))) && !EDITOR)
  pronto.then(() => import("./edicao3d.js?v=1")).then(m => m.aplicarExtras(MOTOR, ED)).catch(e => console.warn("extras da edição", e));
if (EDITOR) pronto.then(() => {
  novaPartida(); mostrarTela("tela-jogo"); modo = "editor"; document.body.classList.add("modo-editor");
  if (NV.a) { NV.a.fill(255); NV.tex.needsUpdate = true; desenharMiniNevoa(); }
  for (const l of ROT) l.s.visible = true;
  ajustar(); window.__motorPronto?.(MOTOR);
});
window.__jogo = { P5, S5, E5, R5, B5, M5, PG5, medalhasTxt5, forca5, finalCap5, abrirDiploma, diplomaLiberado, AGUAS, get farol() { return farol; }, get cena() { return cena; }, get cam() { return cam; }, THREE, contexto, ROCHAS, RX, verificarHeroi, encontrarHeroi, finalFase, infoSurpresa, ESC, ESG, AJUDA, chamarAjuda, usarAjudante, TEMA, SURP, escolher, ligarCamada, P4, trocarPara, tipoLugar, novoFogo, faisca: () => faisca(G.p), L3, abrirTempo, trocarTatuagem, ponteEm: (x, z) => ponteEm(x, z), aguaP: (x, z) => aguaP(x, z), aguaEm: (x, z) => aguaEm(x, z), get D() { return D; }, get cena() { return cena; }, get renderer() { return renderer; }, get cam() { return cam; }, get G() { return G; }, get modo() { return modo; }, F, avancar, trocar, acao, abrirMissoes, fecharMissoes, mudarExagero,
  HD, CAMPO, AMB, PARA, ir: (x, z) => { G.p.x = x; G.p.z = z; povoar(x, z); G.ultimoPovoar = { x, z }; }, nivel: n => nivel = n, AGUAS, tempo: e => { if (G.clima) { G.clima.i = TEMPOS.findIndex(t => t.e === e); G.clima.t = 0; } } };

/* ---------- mesmo andamento no celular e no computador (conta do Atlas) ----------
   heróis encontrados e o mapa já descoberto (névoa) vão para contas/{uid}/jogadores/{id}/progresso/expedicao.
   Os capítulos concluídos já viajam pela carreira. */
(() => {
  const dec = s => { try { const b = atob(s || ""); const a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; } catch { return new Uint8Array(0); } };
  const enc = a => { let s = ""; for (let i = 0; i < a.length; i += 8192) s += String.fromCharCode.apply(null, a.subarray(i, i + 8192)); return btoa(s); };
  const juntaNevoa = (x, y) => {
    if (!x) return y || ""; if (!y) return x; const a = dec(x), b = dec(y);
    if (a.length !== b.length) return a.length >= b.length ? x : y;
    for (let i = 0; i < a.length; i++) if (b[i] > a[i]) a[i] = b[i]; return enc(a);
  };
  import("../../assets/js/progresso.js?v=1").then(({ ligar, junta }) => {
    let prog = null;
    const ler = () => { const d = { herois: encontrados() }; try { const n = localStorage.getItem("expedicao_mapa1"); if (n && n.length < 150000) d.nevoa = n; } catch {} return d; };
    prog = ligar({
      jogo: "expedicao", ler,
      juntar: (l, n) => { const r = { herois: junta.uniao(l.herois, n && n.herois) }; const nv = juntaNevoa(l.nevoa, n && n.nevoa); if (nv && nv.length < 150000) r.nevoa = nv; return r; },
      aplicar: d => {
        try { localStorage.setItem("expedicao_herois", JSON.stringify(d.herois || [])); if (d.nevoa) localStorage.setItem("expedicao_mapa1", d.nevoa); } catch {}
        try { if ($("herois")) montarHerois(); } catch {}
        try { if (d.nevoa && NV.a && modo !== "jogo") { lerNevoa(); NV.tex && (NV.tex.needsUpdate = true); desenharMiniNevoa(); } } catch {}
      }
    });
    // guarda na nuvem quando um herói é encontrado e de tempos em tempos durante o jogo (a névoa já é salva a cada 15 s)
    setInterval(() => { const s = JSON.stringify(ler()); if (s !== prog._ult) { prog._ult = s; prog.salvar(); } }, 20000);
  }).catch(() => {});
})();
