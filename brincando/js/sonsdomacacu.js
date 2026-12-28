// ===== Sons da natureza e dos bichos de Cachoeiras de Macacu =====
// Cada som é feito no próprio aparelho (Web Audio), sem baixar nada.
// Para trocar por uma gravação de verdade, coloque o arquivo em brincando/sons/<id>.mp3
// (por exemplo, sons gravados pelos alunos numa saída de campo): o jogo passa a usar a gravação.
import { audio, saida, pref } from "./base.js";

let ruidoBuf = null;
function ruido(ac) {
  if (!ruidoBuf) { const n = ac.sampleRate * 3; ruidoBuf = ac.createBuffer(1, n, ac.sampleRate); const d = ruidoBuf.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; }
  const s = ac.createBufferSource(); s.buffer = ruidoBuf; s.loop = true; return s;
}
// ruído marrom (mais grave, bom para rio e trovão)
let marromBuf = null;
function marrom(ac) {
  if (!marromBuf) { const n = ac.sampleRate * 3; marromBuf = ac.createBuffer(1, n, ac.sampleRate); const d = marromBuf.getChannelData(0); let u = 0; for (let i = 0; i < n; i++) { u = (u + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = u * 3.5; } }
  const s = ac.createBufferSource(); s.buffer = marromBuf; s.loop = true; return s;
}
const env = (g, t, pts) => { g.gain.setValueAtTime(pts[0][1], t + pts[0][0]); for (const [dt, v] of pts.slice(1)) g.gain.linearRampToValueAtTime(v, t + dt); };
function filtro(ac, tipo, f, q = 1) { const b = ac.createBiquadFilter(); b.type = tipo; b.frequency.value = f; b.Q.value = q; return b; }
function osc(ac, tipo, f) { const o = ac.createOscillator(); o.type = tipo; o.frequency.value = f; return o; }
function nota(ac, out, t, f, dur, { tipo = "sine", vol = .3, ate, ataque = .01, vib = 0, vibF = 30 } = {}) {
  const o = osc(ac, tipo, f), g = ac.createGain();
  if (ate) o.frequency.exponentialRampToValueAtTime(ate, t + dur);
  if (vib) { const l = osc(ac, "sine", vibF), lg = ac.createGain(); lg.gain.value = vib; l.connect(lg).connect(o.frequency); l.start(t); l.stop(t + dur + .05); }
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + ataque); g.gain.exponentialRampToValueAtTime(.0008, t + dur);
  o.connect(g).connect(out); o.start(t); o.stop(t + dur + .05);
}

const SINTESE = {
  // ---------- natureza ----------
  chuva(ac, out, t) {
    const n = ruido(ac), f = filtro(ac, "highpass", 900), g = ac.createGain(); n.connect(f).connect(g).connect(out);
    env(g, t, [[0, 0], [.6, .22], [3.4, .22], [4, 0]]); n.start(t); n.stop(t + 4.1);
    for (let i = 0; i < 70; i++) { const tt = t + .2 + Math.random() * 3.6; nota(ac, out, tt, 1800 + Math.random() * 2600, .05, { vol: .06 + Math.random() * .06, ate: 900 }); }
    return 4;
  },
  rio(ac, out, t) {
    const n = marrom(ac), f = filtro(ac, "lowpass", 700), g = ac.createGain(); n.connect(f).connect(g).connect(out);
    const lfo = osc(ac, "sine", .35), lg = ac.createGain(); lg.gain.value = 260; lfo.connect(lg).connect(f.frequency); lfo.start(t); lfo.stop(t + 4.2);
    env(g, t, [[0, 0], [.5, .5], [3.5, .5], [4.1, 0]]); n.start(t); n.stop(t + 4.2);
    for (let i = 0; i < 26; i++) { const tt = t + .3 + Math.random() * 3.4, f0 = 300 + Math.random() * 500; nota(ac, out, tt, f0, .12, { vol: .07, ate: f0 * 2.2 }); }
    return 4;
  },
  cachoeira(ac, out, t) {
    const n = ruido(ac), f = filtro(ac, "lowpass", 2200), g = ac.createGain(); n.connect(f).connect(g).connect(out);
    const n2 = marrom(ac), g2 = ac.createGain(); n2.connect(g2).connect(out);
    env(g, t, [[0, 0], [.8, .3], [3.4, .3], [4.2, 0]]); env(g2, t, [[0, 0], [.8, .55], [3.4, .55], [4.2, 0]]);
    n.start(t); n.stop(t + 4.3); n2.start(t); n2.stop(t + 4.3); return 4.2;
  },
  trovao(ac, out, t) {
    const n = ruido(ac), f = filtro(ac, "lowpass", 3000), g = ac.createGain(); n.connect(f).connect(g).connect(out);
    env(g, t, [[0, 0], [.02, .7], [.25, .15], [.3, 0]]); n.start(t); n.stop(t + .4);
    const m = marrom(ac), fm = filtro(ac, "lowpass", 220), gm = ac.createGain(); m.connect(fm).connect(gm).connect(out);
    gm.gain.setValueAtTime(0, t + .15); gm.gain.linearRampToValueAtTime(1.4, t + .4); gm.gain.linearRampToValueAtTime(.9, t + 1.2); gm.gain.linearRampToValueAtTime(1.2, t + 1.6); gm.gain.exponentialRampToValueAtTime(.001, t + 4);
    fm.frequency.setValueAtTime(320, t + .2); fm.frequency.exponentialRampToValueAtTime(90, t + 4);
    m.start(t + .1); m.stop(t + 4.1); return 4;
  },
  vento(ac, out, t) {
    const n = ruido(ac), f = filtro(ac, "bandpass", 500, 6), g = ac.createGain(); n.connect(f).connect(g).connect(out);
    f.frequency.setValueAtTime(350, t); f.frequency.linearRampToValueAtTime(900, t + 1.4); f.frequency.linearRampToValueAtTime(420, t + 2.6); f.frequency.linearRampToValueAtTime(1100, t + 3.6); f.frequency.linearRampToValueAtTime(500, t + 4.4);
    env(g, t, [[0, 0], [1, .9], [2, .5], [3.4, 1], [4.4, 0]]); n.start(t); n.stop(t + 4.5); return 4.4;
  },
  passarinho(ac, out, t) {
    for (let k = 0; k < 4; k++) { const b = t + k * .8 + Math.random() * .2; for (let i = 0; i < 3; i++) nota(ac, out, b + i * .11, 3200 + Math.random() * 600, .09, { vol: .18, ate: 4600 + Math.random() * 800 }); }
    return 3.4;
  },
  pedras(ac, out, t) {
    for (let i = 0; i < 26; i++) {
      const tt = t + Math.pow(Math.random(), .8) * 3, n = ruido(ac), f = filtro(ac, "bandpass", 300 + Math.random() * 900, 4), g = ac.createGain();
      n.connect(f).connect(g).connect(out); env(g, tt, [[0, 0], [.005, .9], [.08, 0]]); n.start(tt); n.stop(tt + .1);
      nota(ac, out, tt, 180 + Math.random() * 120, .12, { vol: .25, tipo: "triangle", ate: 90 });
    }
    return 3.3;
  },
  fogueira(ac, out, t) {
    const n = marrom(ac), f = filtro(ac, "lowpass", 400), g = ac.createGain(); n.connect(f).connect(g).connect(out);
    env(g, t, [[0, 0], [.5, .35], [3.4, .35], [4, 0]]); n.start(t); n.stop(t + 4.1);
    for (let i = 0; i < 60; i++) { const tt = t + Math.random() * 3.8, s = ruido(ac), fs = filtro(ac, "highpass", 1500 + Math.random() * 3000), gs = ac.createGain(); s.connect(fs).connect(gs).connect(out); env(gs, tt, [[0, 0], [.002, .5 * Math.random() + .1], [.03, 0]]); s.start(tt); s.stop(tt + .04); }
    return 4;
  },
  // ---------- bichos ----------
  araponga(ac, out, t) {   // "pém!" metálico, como martelo na bigorna
    for (let k = 0; k < 4; k++) { const b = t + k * .9; [1, 2.76, 5.4, 8.9].forEach((r, i) => nota(ac, out, b, 1250 * r, .5 - i * .08, { vol: .22 / (i + 1), ataque: .003 })); }
    return 3.6;
  },
  "bem-te-vi"(ac, out, t) {   // "bem-te-vi!"
    for (let k = 0; k < 2; k++) { const b = t + k * 1.3; nota(ac, out, b, 2000, .16, { vol: .25, ate: 2300, vib: 60, vibF: 60 }); nota(ac, out, b + .22, 2900, .12, { vol: .22, vib: 50, vibF: 60 }); nota(ac, out, b + .4, 3400, .34, { vol: .26, ate: 2500, vib: 80, vibF: 55 }); }
    return 2.6;
  },
  tucano(ac, out, t) {   // coaxado rouco "grék-grék"
    for (let k = 0; k < 5; k++) {
      const b = t + k * .55, o = osc(ac, "sawtooth", 260), f = filtro(ac, "bandpass", 900, 3), g = ac.createGain(), am = osc(ac, "square", 38), ag = ac.createGain();
      ag.gain.value = .5; am.connect(ag).connect(g.gain); o.connect(f).connect(g).connect(out);
      g.gain.setValueAtTime(0, b); g.gain.linearRampToValueAtTime(.5, b + .03); g.gain.linearRampToValueAtTime(0, b + .3);
      o.frequency.setValueAtTime(300, b); o.frequency.linearRampToValueAtTime(220, b + .3);
      o.start(b); o.stop(b + .32); am.start(b); am.stop(b + .32);
    }
    return 3;
  },
  bugio(ac, out, t) {   // ronco forte e grave que ecoa na mata
    const o = osc(ac, "sawtooth", 95), n = ruido(ac), mix = ac.createGain(), f1 = filtro(ac, "bandpass", 450, 4), f2 = filtro(ac, "bandpass", 900, 5), g = ac.createGain(), gn = ac.createGain();
    gn.gain.value = .25; o.connect(mix); n.connect(gn).connect(mix); mix.connect(f1).connect(g); mix.connect(f2).connect(g); g.connect(out);
    const am = osc(ac, "sine", 2.2), ag = ac.createGain(); ag.gain.value = .25; am.connect(ag).connect(g.gain);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.7, t + .8); g.gain.linearRampToValueAtTime(.9, t + 2.4); g.gain.linearRampToValueAtTime(0, t + 3.6);
    o.frequency.setValueAtTime(80, t); o.frequency.linearRampToValueAtTime(115, t + 1.6); o.frequency.linearRampToValueAtTime(90, t + 3.6);
    o.start(t); o.stop(t + 3.7); n.start(t); n.stop(t + 3.7); am.start(t); am.stop(t + 3.7); return 3.7;
  },
  perereca(ac, out, t) {   // trinado rápido
    for (let k = 0; k < 3; k++) { const b = t + k * 1.1; for (let i = 0; i < 14; i++) nota(ac, out, b + i * .042, 1650, .03, { vol: .22, tipo: "triangle", ataque: .004 }); }
    return 3.3;
  },
  grilo(ac, out, t) {   // cri-cri-cri
    for (let k = 0; k < 6; k++) { const b = t + k * .55; for (let i = 0; i < 3; i++) nota(ac, out, b + i * .07, 4600, .05, { vol: .14, ataque: .004 }); }
    return 3.4;
  },
  coruja(ac, out, t) {   // "uu... uu-uu"
    [[0, .5], [.9, .25], [1.25, .6], [2.3, .5]].forEach(([d, dur]) => nota(ac, out, t + d, 420, dur, { vol: .35, ataque: .06, ate: 380, vib: 6, vibF: 7 }));
    return 3;
  },
  abelha(ac, out, t) {   // zumbido
    const o = osc(ac, "sawtooth", 230), f = filtro(ac, "lowpass", 1400), g = ac.createGain(), v = osc(ac, "sine", 6), vg = ac.createGain();
    vg.gain.value = 18; v.connect(vg).connect(o.frequency); o.connect(f).connect(g).connect(out);
    env(g, t, [[0, 0], [.4, .16], [1.4, .24], [2.2, .12], [3, .22], [3.4, 0]]);
    o.start(t); o.stop(t + 3.5); v.start(t); v.stop(t + 3.5); return 3.4;
  },
  sagui(ac, out, t) {   // assobios finos e agudos
    for (let k = 0; k < 6; k++) { const b = t + k * .5 + Math.random() * .1; nota(ac, out, b, 7200, .16, { vol: .14, ate: 8400 }); nota(ac, out, b + .18, 8000, .12, { vol: .1, ate: 6600 }); }
    return 3.2;
  },
  "beija-flor"(ac, out, t) {   // zumbido das asas + "tsip"
    const o = osc(ac, "triangle", 52), g = ac.createGain(); o.connect(g).connect(out); env(g, t, [[0, 0], [.3, .35], [2.6, .35], [3, 0]]); o.start(t); o.stop(t + 3.1);
    for (let k = 0; k < 6; k++) nota(ac, out, t + .3 + k * .45, 6800, .06, { vol: .12, ate: 5200 });
    return 3;
  }
};

// gravações reais já incluídas em brincando/sons/ (créditos em sons/CREDITOS.txt)
import { COM_SOM } from "./bichos.js";
import { LUGAR } from "./lugar.js";
export const REAIS = ["chuva", "trovao", "vento", "fogueira", "passarinho", "rio", "cachoeira", ...LUGAR.map(s => s.id), ...COM_SOM.map(b => b.id)];
const gravacao = {};
function temGravacao(id) {
  if (!(id in gravacao)) gravacao[id] = fetch(new URL(`../sons/${id}.mp3`, import.meta.url), { method: "HEAD" }).then(r => r.ok && /audio|mpeg|octet/.test(r.headers.get("content-type") || "")).catch(() => false);
  return gravacao[id];
}
let tocando = null;
// toca um som; devolve a duração em segundos (aproximada)
export async function tocaSom(id) {
  const ac = audio(); if (!ac || pref.semSom) return 1;
  para();
  // só gravações reais (sons/<id>.mp3); a síntese ficou guardada abaixo apenas como referência
  if (await temGravacao(id) || REAIS.includes(id)) {
    const a = new Audio(new URL(`../sons/${id}.mp3`, import.meta.url)); tocando = a; a.play().catch(() => {});
    return await new Promise(ok => { a.onloadedmetadata = () => ok(Math.min(a.duration || 4, 8)); setTimeout(() => ok(4), 1500); });
  }
  return 1;
}
export function para() {
  if (!tocando) return;
  try { if (tocando instanceof Audio) tocando.pause(); else { const ac = audio(); tocando.gain.setTargetAtTime(0, ac.currentTime, .05); const g = tocando; setTimeout(() => g.disconnect(), 400); } } catch {}
  tocando = null;
}
