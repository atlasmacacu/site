// ===== TRILHA SONORA (gerada no navegador, sem arquivos de áudio) =====
// Um sequenciador simples com baixo, colchão, melodia e percussão. Cada momento do jogo tem o seu clima:
// menu (mistério), jogo (exploração), crise (alarme), reunião (tensão) e fim (vitória ou derrota).
const NOTA = n => 440 * Math.pow(2, (n - 69) / 12);
const sorteia = a => a[Math.floor(Math.random() * a.length)];
const CLIMAS = {
  // sol maior pentatônico, calmo, com pássaros: a mesa do cartógrafo
  menu: { bpm: 70, acordes: [[43, 50, 55, 59], [40, 47, 52, 55], [36, 43, 48, 52], [38, 45, 50, 54]], escala: [74, 76, 79, 81, 83, 86], filtro: 2200, baixo: [0, 10], arpejo: 4, sino: 0.22, bumbo: [], caixa: [], passaros: 0.18 },
  // ré mixolídio com marimba: planejar a conquista
  jogo: { bpm: 92, acordes: [[50, 57, 62, 66], [48, 55, 60, 64], [50, 57, 62, 66], [45, 52, 57, 60]], escala: [74, 76, 78, 81, 83, 86], filtro: 2600, baixo: [0, 6, 8, 14], arpejo: 2, sino: 0.1, bumbo: [0, 8], caixa: [], passaros: 0.06 },
  // lá menor, mais rápido: os desafios e as disputas
  disputa: { bpm: 118, acordes: [[45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59], [40, 47, 52, 56]], escala: [69, 72, 74, 76, 79], filtro: 3000, baixo: [0, 3, 6, 8, 11, 14], arpejo: 2, sino: 0, bumbo: [0, 6, 8, 14], caixa: [4, 12] },
  // mi frígio, alarme: a crise
  crise: { bpm: 132, acordes: [[40, 47, 52, 53], [41, 48, 53, 56], [40, 47, 52, 55], [38, 45, 50, 53]], escala: [76, 77, 79, 83, 84], filtro: 3200, baixo: [0, 2, 4, 6, 8, 10, 12, 14], arpejo: 1, sino: 0, bumbo: [0, 4, 8, 12], caixa: [4, 12], alarme: true },
  reuniao: { bpm: 80, acordes: [[43, 50, 55, 59], [40, 47, 52, 55], [36, 43, 48, 52], [38, 45, 50, 54]], escala: [74, 76, 79, 81], filtro: 1600, baixo: [0, 8], arpejo: 0, sino: 0.08, bumbo: [], caixa: [] },
};
export const MUS = { ac: null, g: null, f: null, tmr: null, prox: 0, passo: 0, clima: "menu", on: true, vol: 0.06 };
try { MUS.on = localStorage.getItem("cq_musica") !== "0"; } catch {}
function voz(freq, t, dur, tipo, vol, ataque = 0.01) {
  const A = MUS.ac, o = A.createOscillator(), g = A.createGain(); o.type = tipo; o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + ataque); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(MUS.f); o.start(t); o.stop(t + dur + 0.05);
}
let ruido = null;
function bater(t, tipo) {
  const A = MUS.ac;
  if (tipo === "bumbo") { const o = A.createOscillator(), g = A.createGain(); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.18); g.gain.setValueAtTime(0.6, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25); o.connect(g); g.connect(MUS.f); o.start(t); o.stop(t + 0.3); return; }
  if (!ruido) { const n = A.sampleRate * 0.3, b = A.createBuffer(1, n, A.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; ruido = b; }
  const s = A.createBufferSource(), f = A.createBiquadFilter(), g = A.createGain(); s.buffer = ruido; f.type = "bandpass"; f.frequency.value = 1800; g.gain.setValueAtTime(0.25, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
  s.connect(f); f.connect(g); g.connect(MUS.f); s.start(t); s.stop(t + 0.2);
}
function passaro(t) {
  const A = MUS.ac, f0 = 2600 + Math.random() * 1600, n = 2 + Math.floor(Math.random() * 3);
  for (let i = 0; i < n; i++) { const o = A.createOscillator(), g = A.createGain(), u = t + i * 0.11; o.type = "sine"; o.frequency.setValueAtTime(f0, u); o.frequency.exponentialRampToValueAtTime(f0 * (1.3 + Math.random() * 0.3), u + 0.06); g.gain.setValueAtTime(0.0001, u); g.gain.exponentialRampToValueAtTime(0.03, u + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, u + 0.08); o.connect(g); g.connect(MUS.f); o.start(u); o.stop(u + 0.1); }
}
function agendar() {
  const A = MUS.ac, T = CLIMAS[MUS.clima] || CLIMAS.menu, col = 60 / T.bpm / 4;
  while (MUS.prox < A.currentTime + 0.4) {
    const t = MUS.prox, s = MUS.passo, k = s % 16, ac = T.acordes[Math.floor(s / 16) % 4];
    if (T.baixo.includes(k)) voz(NOTA(ac[0] - 12), t, col * (T.baixo.length > 4 ? 1.8 : 3.5), MUS.clima === "crise" ? "sawtooth" : "sine", MUS.clima === "crise" ? 0.18 : 0.45, 0.02);
    if (k === 0) for (const n of ac.slice(1)) voz(NOTA(n), t, col * 16, "sine", 0.07, col * 4);                            // colchão
    if (T.arpejo && k % T.arpejo === 0) voz(NOTA(ac[[1, 2, 3, 2][(k / T.arpejo) % 4]] + 12), t, col * 3, "triangle", 0.11);   // arpejo (marimba)
    if (T.sino && k % 2 === 1 && Math.random() < T.sino) voz(NOTA(sorteia(T.escala)), t, 1.6, "sine", 0.05);              // sinos
    if (T.bumbo.includes(k)) bater(t, "bumbo"); if (T.caixa.includes(k)) bater(t, "caixa");
    if (T.alarme && k % 8 === 0) { voz(NOTA(88), t, col * 3, "square", 0.04); voz(NOTA(84), t + col * 4, col * 3, "square", 0.04); }
    if (MUS.clima === "reuniao" && k === 15) voz(NOTA(ac[0] + 24), t, col * 6, "triangle", 0.05);                         // relógio
    if (T.passaros && k % 4 === 2 && Math.random() < T.passaros) passaro(t);
    MUS.prox += col; MUS.passo++;
  }
}
export function ligar() {
  if (!MUS.on || MUS.tmr) return;
  try { MUS.ac = MUS.ac || new (window.AudioContext || window.webkitAudioContext)(); if (MUS.ac.state === "suspended") MUS.ac.resume(); } catch { return; }
  const A = MUS.ac, t = A.currentTime;
  MUS.f = A.createBiquadFilter(); MUS.f.type = "lowpass"; MUS.f.frequency.value = (CLIMAS[MUS.clima] || CLIMAS.menu).filtro;
  MUS.g = A.createGain(); MUS.g.gain.setValueAtTime(0.0001, t); MUS.g.gain.linearRampToValueAtTime(MUS.vol, t + 2.5);
  MUS.f.connect(MUS.g); MUS.g.connect(A.destination); MUS.prox = t + 0.2; MUS.passo = 0; MUS.tmr = setInterval(agendar, 100);
}
export function desligar() {
  if (!MUS.tmr) return; clearInterval(MUS.tmr); MUS.tmr = null; const g = MUS.g, t = MUS.ac.currentTime;
  g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + 0.6); setTimeout(() => { try { g.disconnect(); } catch {} }, 900);
}
// troca de clima no começo do próximo compasso
export function clima(c) {
  if (c === MUS.clima) return; MUS.clima = c;
  if (MUS.tmr && MUS.f) { MUS.f.frequency.setTargetAtTime((CLIMAS[c] || CLIMAS.menu).filtro, MUS.ac.currentTime, 0.4); MUS.passo = Math.ceil(MUS.passo / 16) * 16; }
}
// vinheta de fim de partida
export function vinheta(venceu) {
  if (!MUS.on) return; ligar(); const A = MUS.ac; if (!A) return; desligarMelodia();
  const t = A.currentTime + 0.1, notas = venceu ? [60, 64, 67, 72, 76, 79, 84] : [64, 63, 62, 61, 57];
  notas.forEach((n, i) => voz(NOTA(n), t + i * (venceu ? 0.12 : 0.28), venceu ? 0.6 : 0.9, "triangle", 0.14));
  if (venceu) for (const n of [60, 64, 67]) voz(NOTA(n), t + 0.9, 2.2, "sine", 0.1, 0.05);
}
function desligarMelodia() { if (MUS.tmr) { clearInterval(MUS.tmr); MUS.tmr = null; } }
export function alternar() { MUS.on = !MUS.on; try { localStorage.setItem("cq_musica", MUS.on ? "1" : "0"); } catch {} if (MUS.on) ligar(); else desligar(); return MUS.on; }
