// ===== MUTIRÃO MACACU · SONS DO LUGAR E MÚSICA =====
// Ambiente: gravações reais (as mesmas do Brincando, em sons/) tocando em laço, com volume que muda conforme
// o lugar e o tempo: rio e cachoeira por perto, chuva, vento na serra, passarinhos de dia, grilos à noite.
// Música: composta na hora pelo próprio jogo (Web Audio), calma e baixinha, com pausas longas entre as músicas,
// em escala pentatônica (de dia mais clara, de noite mais grave). Volumes nos ajustes do Menu.
import { G } from "./estado.js";
import { T } from "./vivo.js?v=2";
import { altitude, classe } from "./mapa.js";
import { ESTR } from "./monumentos.js";

let ac = null, mestre = null, gAmb = null, gMus = null;
const LACOS = {}, buf = {};
const ARQ = { rio: "rio", cachoeira: "cachoeira", chuva: "chuva", vento: "vento", dia: "passarinho", noite: "grilo", cigarra: "cigarra" };
export const cfgPadrao = { musica: 0.35, amb: 0.6 };

async function carregar(nome) {
  if (buf[nome] !== undefined) return buf[nome]; buf[nome] = null;
  try { const r = await fetch(`sons/${nome}.mp3`); buf[nome] = await ac.decodeAudioData(await r.arrayBuffer()); } catch (e) { console.warn("som", nome, e); }
  return buf[nome];
}
export function iniciarAmbiente() {
  if (ac) { if (ac.state === "suspended") ac.resume(); return; }
  try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch { return; }
  mestre = ac.createGain(); mestre.gain.value = 1; mestre.connect(ac.destination);
  gAmb = ac.createGain(); gAmb.connect(mestre); gMus = ac.createGain(); gMus.connect(mestre);
  aplicarVolumes();
  for (const [k, f] of Object.entries(ARQ)) carregar(f).then(b => { if (!b) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.loop = true; g.gain.value = 0; s.connect(g); g.connect(gAmb); s.start(0, Math.random() * b.duration); LACOS[k] = g; });
  carregar("trovao");
  const acorda = () => { if (ac && ac.state === "suspended") ac.resume(); };
  addEventListener("pointerdown", acorda); addEventListener("keydown", acorda);
  document.addEventListener("visibilitychange", () => { if (!ac) return; if (document.hidden) ac.suspend(); else ac.resume(); });
}
export function aplicarVolumes() {
  if (!ac) return; const c = { ...cfgPadrao, ...(G.cfg || {}) };
  gAmb.gain.setTargetAtTime(0.5 * c.amb, ac.currentTime, 0.3);
  gMus.gain.setTargetAtTime(0.16 * c.musica, ac.currentTime, 0.3);
}

// ---------- ambiente conforme o lugar ----------
let tCalc = 0, alvo = {}, tTrovao = 8;
function perto(tipo, raio) { let b = 1e9; for (const e of ESTR) if (e.tipo === tipo) { const d = Math.hypot(e.x - G.eu.x, e.z - G.eu.z); if (d < b) b = d; } return Math.max(0, 1 - b / raio); }
function aguaPerto() {
  // amostra o mapa em volta (rios com nome, brejo e várzea)
  let n = 0, t = 0; for (let a = 0; a < 8; a++) for (const r of [4, 10, 18]) { const ang = a / 8 * Math.PI * 2, c = classe(G.eu.x + Math.cos(ang) * r, G.eu.z + Math.sin(ang) * r); t++; if (c === 5) n += r === 4 ? 2 : r === 10 ? 1.3 : 0.8; }
  return Math.min(1, n / t * 2.2);
}
export function passoAmbiente(dt) {
  if (!ac || !G.jogando) return;
  if ((tCalc -= dt) <= 0) {
    tCalc = 0.6;
    const noite = T.fr < 0.22 || T.fr > 0.8, m = altitude(G.eu.x, G.eu.z), c = classe(G.eu.x, G.eu.z), chuva = T.chuva || 0;
    const mata = c === 1 || c === 9 ? 1 : c === 2 || c === 3 ? 0.55 : c === 4 || c === 7 || c === 8 ? 0.25 : 0.6;
    const dentro = G.eu.y < (G.eu.chao ?? G.eu.y) - 3 ? 0.4 : 1;   // em buraco ou caverna, o ambiente abafa
    alvo = {
      rio: aguaPerto() * 0.8,
      cachoeira: perto("cachoeira", 45) * 0.9,
      chuva: Math.min(1, chuva * 1.1),
      vento: Math.min(0.75, Math.max(0, (m - 600) / 900) * 0.7 + (T.tempestade ? 0.5 : 0)),
      dia: noite ? 0 : mata * (1 - chuva * 0.8) * 0.55,
      noite: noite ? (0.35 + mata * 0.35) * (1 - chuva * 0.6) : 0,
      cigarra: !noite && T.est === 1 && T.fr > 0.35 && T.fr < 0.7 && m < 700 ? mata * 0.3 * (1 - chuva) : 0,
    };
    for (const k in alvo) alvo[k] *= dentro;
  }
  for (const [k, g] of Object.entries(LACOS)) g.gain.setTargetAtTime(alvo[k] || 0, ac.currentTime, 1.2);
  // trovões nos temporais
  if (T.tempestade && (tTrovao -= dt) <= 0 && buf.trovao) { tTrovao = 12 + Math.random() * 25; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf.trovao; g.gain.value = 0.5 + Math.random() * 0.4; s.connect(g); g.connect(gAmb); s.start(); }
  try { musica(dt); } catch (e) { console.warn("música", e); mus = null; pausa = 300; }
}

// ---------- música do jogo (composta na hora) ----------
// Uma "música" dura de 1 a 2 minutos: acordes suaves de fundo e uma melodia de notas soltas que passeia
// pela escala; depois vem um silêncio de 2 a 4 minutos, como nos jogos de construir.
const ESC_DIA = [0, 2, 4, 7, 9], ESC_NOITE = [0, 3, 5, 7, 10];
let mus = null, pausa = 8;
const hz = n => 220 * Math.pow(2, n / 12);
function nota(freq, t0, dur, vol, tipo = "sine", destino = gMus) {
  const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter();
  if (!Number.isFinite(freq) || !Number.isFinite(t0) || !Number.isFinite(dur)) return;
  o.type = tipo; o.frequency.value = freq; f.type = "lowpass"; f.frequency.value = tipo === "sine" ? 2400 : 1200;
  g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + Math.min(0.08, dur * 0.2)); g.gain.exponentialRampToValueAtTime(0.0008, t0 + dur);
  o.connect(f); f.connect(g); g.connect(destino); o.start(t0); o.stop(t0 + dur + 0.05);
}
function acorde(raiz, esc, t0, dur) {
  for (const i of [0, 2, 4]) { const n = raiz + esc[i % esc.length] + (i >= esc.length ? 12 : 0); nota(hz(n - 12), t0, dur, 0.05, "triangle"); nota(hz(n - 12) * 1.003, t0, dur, 0.03, "sine"); }
}
function musica(dt) {
  if (!gMus || ({ ...cfgPadrao, ...(G.cfg || {}) }).musica <= 0.01) return;
  if (!mus) { if ((pausa -= dt) > 0) return; const noite = T.fr < 0.22 || T.fr > 0.8; mus = { esc: noite ? ESC_NOITE : ESC_DIA, raiz: noite ? -3 : [0, 5, -5][Math.floor(Math.random() * 3)], fim: ac.currentTime + 60 + Math.random() * 60, prox: ac.currentTime + 0.5, compasso: 0, grau: 2, bpm: noite ? 54 : 66 }; }
  const b = 60 / mus.bpm;
  while (mus.prox < ac.currentTime + 1.5) {
    const t0 = mus.prox, seq = [0, 3, 4, 2], raiz = mus.raiz + [0, 5, 7, -3, 2][seq[mus.compasso % 4]];
    if (mus.prox > mus.fim) { mus = null; pausa = 120 + Math.random() * 120; return; }
    acorde(raiz, mus.esc, t0, b * 4.2);
    // melodia: 2 a 5 notas por compasso, passos curtos pela escala, às vezes uma pausa
    let t = t0; const n = 2 + Math.floor(Math.random() * 4);
    for (let i = 0; i < n; i++) {
      mus.grau = Math.max(0, Math.min(9, mus.grau + [-2, -1, -1, 1, 1, 2, 0][Math.floor(Math.random() * 7)]));
      const g = mus.grau, nn = mus.raiz + mus.esc[g % 5] + 12 * Math.floor(g / 5);
      if (Math.random() > 0.15) nota(hz(nn + 12), t, b * 1.6, 0.06, "sine"), nota(hz(nn + 24), t, b * 0.5, 0.012, "sine");
      t += b * (4 / n);
    }
    mus.prox += b * 4; mus.compasso++;
  }
}
export const estadoSom = () => ({ ctx: ac && ac.state, lacos: Object.keys(LACOS), musica: !!mus, alvo });
