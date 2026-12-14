// ===== CORRE, LONTRILHA! · SOM (tudo sintetizado: trilha no ritmo do tamborzão, efeitos e sirene) =====
let A = null, mestre = null, musGain = null, sfxGain = null, seq = null;
export const SOM = { musica: true, efeitos: true };
try { const s = JSON.parse(localStorage.getItem("corre_som") || "{}"); Object.assign(SOM, s); } catch {}
const salvar = () => { try { localStorage.setItem("corre_som", JSON.stringify(SOM)); } catch {} };
export function ligar() {
  if (A) { if (A.state === "suspended") A.resume(); return; }
  try { A = new (window.AudioContext || window.webkitAudioContext)(); } catch { return; }
  mestre = A.createGain(); mestre.gain.value = 0.9; mestre.connect(A.destination);
  const comp = A.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; comp.connect(mestre);
  musGain = A.createGain(); musGain.gain.value = SOM.musica ? 0.42 : 0; musGain.connect(comp);
  sfxGain = A.createGain(); sfxGain.gain.value = SOM.efeitos ? 0.8 : 0; sfxGain.connect(comp);
}
export function alternarMusica() { SOM.musica = !SOM.musica; salvar(); if (musGain) musGain.gain.value = SOM.musica ? 0.42 : 0; return SOM.musica; }
export function alternarEfeitos() { SOM.efeitos = !SOM.efeitos; salvar(); if (sfxGain) sfxGain.gain.value = SOM.efeitos ? 0.8 : 0; return SOM.efeitos; }
const ruido = (() => { let b = null; return () => { if (b) return b; b = A.createBuffer(1, A.sampleRate, A.sampleRate); const d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; }; })();
function tom(f, t, dur, tipo = "sine", vol = 0.3, destino = sfxGain, f2 = null) {
  const o = A.createOscillator(), g = A.createGain(); o.type = tipo; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(destino); o.start(t); o.stop(t + dur + 0.02);
}
function chiado(t, dur, vol, passa = 6000, destino = sfxGain, tipo = "highpass") {
  const s = A.createBufferSource(); s.buffer = ruido(); const f = A.createBiquadFilter(); f.type = tipo; f.frequency.value = passa; const g = A.createGain();
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(f); f.connect(g); g.connect(destino); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.02);
}
// ---------- efeitos ----------
let combo = 0, ultGoiaba = 0;
export const fx = {
  goiaba() { if (!A) return; const t = A.currentTime; combo = t - ultGoiaba < 0.35 ? Math.min(combo + 1, 12) : 0; ultGoiaba = t; const f = 880 * Math.pow(2, (combo % 8) / 12); tom(f, t, 0.09, "triangle", 0.22); tom(f * 2, t + 0.02, 0.07, "sine", 0.08); },
  pulo() { if (!A) return; const t = A.currentTime; tom(300, t, 0.18, "sine", 0.25, sfxGain, 700); chiado(t, 0.12, 0.06, 3000); },
  rolar() { if (!A) return; const t = A.currentTime; chiado(t, 0.3, 0.16, 900, sfxGain, "lowpass"); tom(160, t, 0.2, "sine", 0.2, sfxGain, 90); },
  lado() { if (!A) return; const t = A.currentTime; chiado(t, 0.12, 0.08, 2400); },
  tropeco() { if (!A) return; const t = A.currentTime; tom(220, t, 0.25, "square", 0.12, sfxGain, 110); chiado(t, 0.2, 0.12, 600, sfxGain, "lowpass"); },
  batida() { if (!A) return; const t = A.currentTime; tom(120, t, 0.5, "sawtooth", 0.3, sfxGain, 40); chiado(t, 0.6, 0.35, 400, sfxGain, "lowpass"); tom(90, t + 0.05, 0.4, "square", 0.15, sfxGain, 50); },
  poder() { if (!A) return; const t = A.currentTime; [523, 659, 784, 1047].forEach((f, i) => tom(f, t + i * 0.06, 0.18, "triangle", 0.2)); },
  ficha() { if (!A) return; const t = A.currentTime; [784, 988, 1175, 1568].forEach((f, i) => tom(f, t + i * 0.08, 0.3, "sine", 0.18)); },
  letra() { if (!A) return; const t = A.currentTime; tom(1046, t, 0.12, "square", 0.08); tom(1568, t + 0.08, 0.2, "triangle", 0.16); },
  boia() { if (!A) return; const t = A.currentTime; tom(400, t, 0.3, "sine", 0.25, sfxGain, 900); chiado(t, 0.3, 0.1, 1500); },
  missao() { if (!A) return; const t = A.currentTime; [659, 784, 988, 1319].forEach((f, i) => tom(f, t + i * 0.1, 0.35, "triangle", 0.2)); },
  clique() { if (!A) return; tom(660, A.currentTime, 0.05, "square", 0.06); },
  alerta() { // toque dos alertas de emergência no celular
    if (!A) return; const t = A.currentTime;
    for (let i = 0; i < 3; i++) { tom(853, t + i * 0.9, 0.7, "square", 0.08); tom(960, t + i * 0.9, 0.7, "square", 0.06); }
  },
  sirene(dur = 4) { // sirene da Defesa Civil: sobe e desce
    if (!A) return; const t = A.currentTime, o = A.createOscillator(), o2 = A.createOscillator(), g = A.createGain(), f = A.createBiquadFilter();
    o.type = "sawtooth"; o2.type = "square"; f.type = "lowpass"; f.frequency.value = 2400;
    for (let k = 0; k < dur; k += 2) { o.frequency.setValueAtTime(480, t + k); o.frequency.linearRampToValueAtTime(1150, t + k + 1.2); o.frequency.linearRampToValueAtTime(480, t + k + 2); }
    o2.frequency.setValueAtTime(3, t); const lfo = A.createGain(); lfo.gain.value = 18; o2.connect(lfo); lfo.connect(o.frequency);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.3); g.gain.setValueAtTime(0.16, t + dur - 0.5); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f); f.connect(g); g.connect(sfxGain); o.start(t); o2.start(t); o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
  },
  agua() { if (!A) return; const t = A.currentTime; chiado(t, 2.5, 0.25, 700, sfxGain, "lowpass"); chiado(t + 0.3, 2.2, 0.12, 2500, sfxGain, "bandpass"); }
};
// ---------- trilha: tamborzão + baixo + gancho ----------
const BPM = 128;
const PADROES = {
  menu: { kick: [0, 10], caixa: [4, 12], perc: [3, 7, 11, 14], baixo: [[0, 38], [6, 38], [10, 41], [14, 43]], gancho: [[0, 74], [3, 76], [6, 79], [10, 76], [12, 74]], vol: 0.7 },
  corrida: { kick: [0, 3, 6, 10, 13], caixa: [4, 12], perc: [2, 5, 7, 9, 11, 14, 15], baixo: [[0, 38], [3, 38], [6, 41], [10, 38], [13, 43]], gancho: [[0, 74], [2, 77], [4, 79], [7, 77], [8, 74], [10, 72], [12, 74], [14, 77]], vol: 1 }
};
let padrao = null, passo = 0, prox = 0, timer = null, acordes = 0;
export function musica(nome) {
  if (!A) return; padrao = nome ? PADROES[nome] : null;
  if (!padrao) { clearInterval(timer); timer = null; return; }
  if (!timer) { prox = A.currentTime + 0.05; passo = 0; timer = setInterval(agendar, 40); }
}
function agendar() {
  if (!padrao) return; const dt = 60 / BPM / 4;
  while (prox < A.currentTime + 0.15) {
    const k = passo % 16, P = padrao, t = prox, compasso = Math.floor(passo / 16) % 4;
    const tr = [0, 0, -2, 3][compasso];
    if (P.kick.includes(k)) { const o = A.createOscillator(), g = A.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12); g.gain.setValueAtTime(0.9 * P.vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22); o.connect(g); g.connect(musGain); o.start(t); o.stop(t + 0.25); }
    if (P.caixa.includes(k)) { chiado(t, 0.16, 0.45 * P.vol, 1800, musGain); tom(220, t, 0.08, "triangle", 0.18 * P.vol, musGain); }
    if (P.perc.includes(k)) { tom(k % 2 ? 330 : 247, t, 0.07, "sine", 0.14 * P.vol, musGain); chiado(t, 0.03, 0.08 * P.vol, 8000, musGain); }
    chiado(t, 0.02, (k % 2 ? 0.03 : 0.06) * P.vol, 9000, musGain);
    for (const [s, n] of P.baixo) if (s === k) tom(440 * Math.pow(2, (n + tr - 69) / 12), t, dt * 2.6, "sawtooth", 0.16 * P.vol, musGain);
    if (compasso % 2 === 1) for (const [s, n] of P.gancho) if (s === k) { const f = 440 * Math.pow(2, (n + tr - 69) / 12); tom(f, t, dt * 1.8, "square", 0.05 * P.vol, musGain); tom(f * 2, t, dt * 1.2, "triangle", 0.04 * P.vol, musGain); }
    prox += dt; passo++;
  }
}
