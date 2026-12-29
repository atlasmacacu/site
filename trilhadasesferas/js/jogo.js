/* Trilha das Esferas — Atlas Macacu
 * Jogo de combinar 3 peças pela trilha de Cachoeiras de Macacu.
 * Arquivos: fases.js (regiões e fases), jogo.js (este: tabuleiro, telas, progresso).
 * Cartões: usa os cartões do Palavras do Atlas (../palavras/js/palavras.js e ../palavras/img/).
 */
(() => {
'use strict';
const T = window.TRILHA, P = T.PECAS;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const fmt = n => Math.round(n || 0).toLocaleString('pt-BR');
let RAPIDO = /[?&]sim=1/.test(location.search);  // modo sem animação (testes e cálculo das jogadas)
const IMG = n => `../expedicao/img/${n}_menu.webp`;

/* =========================================================
   PROGRESSO (no aparelho e, com login, na conta)
   ========================================================= */
const CARTOES = (window.PALAVRAS || []).map((c, i) => ({...c, id: i}));
// ordem dos cartões na trilha: alterna temas gerais e localidades
const ORDEM_CARTOES = (() => {
  const g = CARTOES.filter(c => c.tema !== 'Localidades'), l = CARTOES.filter(c => c.tema === 'Localidades'), o = [];
  while (g.length || l.length) { if (g.length) o.push(g.shift().id); if (l.length) o.push(l.shift().id); if (g.length && o.length % 3 === 0) o.push(g.shift().id); }
  return o;
})();
const NOVO = () => ({v: 1, baus: 0, fases: {}, cartoes: [], impulsos: {pa: 3, troca: 2, mochila: 1}, diario: {}, seq: 0, ultimoDia: '', som: true, visto: {}});
let prog = NOVO();
let chave = 'trilha_local';
const jogadorAtual = () => window.AtlasConta?.jogador?.() || null;
function carregaLocal() {
  const j = jogadorAtual(); chave = j ? `trilha_${j.uid}_${j.id}` : 'trilha_local';
  try { const s = JSON.parse(localStorage.getItem(chave)); prog = Object.assign(NOVO(), s || {}); } catch (e) { prog = NOVO(); }
  prog.impulsos = Object.assign({pa: 0, troca: 0, mochila: 0}, prog.impulsos);
}
let tSalva = 0;
function salva() {
  try { localStorage.setItem(chave, JSON.stringify(prog)); } catch (e) {}
  clearTimeout(tSalva); tSalva = setTimeout(salvaNuvem, 2500);
}
// --- nuvem (Firebase, mesma conta do "Quem está jogando?") ---
const FB = {apiKey: "AIzaSyACOSS9vga1Nw6uEbksOYhZMm2_tFE6eNQ", authDomain: "atlasmacacu-d2fd3.firebaseapp.com", projectId: "atlasmacacu-d2fd3",
  storageBucket: "atlasmacacu-d2fd3.firebasestorage.app", messagingSenderId: "998354576277", appId: "1:998354576277:web:8cf3240035277cab888c9c"};
let fbx = null;
async function fire() {
  if (fbx) return fbx;
  const V = '10.12.2';
  const app = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
  const fs = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);
  fbx = {fs, db: fs.getFirestore(app.getApps().length ? app.getApp() : app.initializeApp(FB))};
  return fbx;
}
// Só grava na conta depois de ler o que já está lá (nuvemOk), e sempre juntando com o que está lá:
// assim um aparelho novo, que ainda está zerado, nunca apaga o progresso feito em outro aparelho.
let nuvemOk = '', tentaNuvem = 0, pendente = false;
async function salvaNuvem() {
  const j = jogadorAtual(); if (!j) return;
  if (nuvemOk !== chave) { pendente = true; return; }
  pendente = false;
  try {
    const {fs, db} = await fire(), ref = fs.doc(db, 'contas', j.uid);
    const s = await fs.getDoc(ref), txt = s.exists() && s.data().trilha && s.data().trilha[j.id];
    if (txt) { const antes = JSON.stringify(prog); prog = junta(prog, JSON.parse(txt)); if (JSON.stringify(prog) !== antes) { try { localStorage.setItem(chave, JSON.stringify(prog)); } catch (e) {} desenhaTrilha(); } }
    await fs.setDoc(ref, {trilha: {[j.id]: JSON.stringify(prog)}}, {merge: true});
  } catch (e) { pendente = true; console.warn('progresso não salvo na conta', e); }
}
function junta(a, b) { // junta dois progressos, ficando com o melhor de cada
  const r = Object.assign(NOVO(), a);
  for (const [k, v] of Object.entries(b.fases || {})) { const x = r.fases[k] || {e: 0, p: 0}; r.fases[k] = {e: Math.max(x.e, v.e), p: Math.max(x.p, v.p)}; }
  r.cartoes = [...new Set([...(a.cartoes || []), ...(b.cartoes || [])])];
  for (const k of ['pa', 'troca', 'mochila']) r.impulsos[k] = Math.max(a.impulsos?.[k] || 0, b.impulsos?.[k] || 0);
  r.diario = Object.assign({}, b.diario, a.diario);
  if ((b.ultimoDia || '') > (r.ultimoDia || '')) { r.ultimoDia = b.ultimoDia; r.seq = b.seq; }
  r.visto = Object.assign({}, b.visto, a.visto);
  r.baus = Math.max(a.baus || 0, b.baus || 0);
  return r;
}
async function carregaNuvem() {
  const j = jogadorAtual(); if (!j) return; const k = chave;
  try {
    const {fs, db} = await fire(); const s = await fs.getDoc(fs.doc(db, 'contas', j.uid));
    if (k !== chave) return;   // trocou de jogador no meio do caminho
    const txt = s.exists() && s.data().trilha && s.data().trilha[j.id];
    if (txt) prog = junta(prog, JSON.parse(txt));
    nuvemOk = chave; tentaNuvem = 0; desenhaTrilha(); salva();
  } catch (e) {
    console.warn('progresso da conta indisponível', e);
    // internet lenta ou conta carregando: tenta de novo; enquanto isso, nada é gravado na conta
    if (tentaNuvem < 6) { tentaNuvem++; setTimeout(carregaNuvem, 2500 * tentaNuvem); }
  }
}
addEventListener('atlasjogador', () => { nuvemOk = ''; tentaNuvem = 0; carregaLocal(); desenhaTrilha(); carregaNuvem(); });
addEventListener('online', () => { if (jogadorAtual()) { if (nuvemOk !== chave) carregaNuvem(); else if (pendente) salvaNuvem(); } });
addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') { if (nuvemOk === chave) { clearTimeout(tSalva); salvaNuvem(); } }
  else if (jogadorAtual()) carregaNuvem();   // voltou ao jogo: traz o que foi feito em outro aparelho
});

const estrelasTotal = () => Object.values(prog.fases).reduce((a, f) => a + (f.e || 0), 0);
const faseAtual = () => { let n = 1; while (prog.fases[n] && prog.fases[n].e > 0) n++; return n; };
const pontuacaoTrilha = () => Object.values(prog.fases).reduce((a, f) => a + Math.round((f.p || 0) / 10), 0);
const hoje = () => { const d = new Date(Date.now() - 3 * 3600e3); return d.toISOString().slice(0, 10); }; // horário de Brasília

/* =========================================================
   SOM (sintetizado, sem arquivos)
   ========================================================= */
let AC = null;
function som(tipo, nivel = 0) {
  if (!prog.som || RAPIDO) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain();
    o.connect(g); g.connect(AC.destination);
    const nota = f => 440 * Math.pow(2, (f - 69) / 12);
    if (tipo === 'pop') { o.type = 'triangle'; o.frequency.setValueAtTime(nota(72 + Math.min(nivel, 10) * 2), t); o.frequency.exponentialRampToValueAtTime(nota(84 + nivel * 2), t + .08); g.gain.setValueAtTime(.18, t); g.gain.exponentialRampToValueAtTime(.001, t + .18); o.start(t); o.stop(t + .2); }
    if (tipo === 'troca') { o.type = 'sine'; o.frequency.setValueAtTime(520, t); o.frequency.exponentialRampToValueAtTime(700, t + .06); g.gain.setValueAtTime(.08, t); g.gain.exponentialRampToValueAtTime(.001, t + .1); o.start(t); o.stop(t + .12); }
    if (tipo === 'erro') { o.type = 'square'; o.frequency.setValueAtTime(180, t); g.gain.setValueAtTime(.05, t); g.gain.exponentialRampToValueAtTime(.001, t + .15); o.start(t); o.stop(t + .16); }
    if (tipo === 'especial') { o.type = 'sawtooth'; o.frequency.setValueAtTime(300, t); o.frequency.exponentialRampToValueAtTime(1200, t + .25); g.gain.setValueAtTime(.07, t); g.gain.exponentialRampToValueAtTime(.001, t + .3); o.start(t); o.stop(t + .32); }
    if (tipo === 'boom') { o.type = 'sine'; o.frequency.setValueAtTime(160, t); o.frequency.exponentialRampToValueAtTime(40, t + .35); g.gain.setValueAtTime(.3, t); g.gain.exponentialRampToValueAtTime(.001, t + .4); o.start(t); o.stop(t + .42); }
    if (tipo === 'vitoria' || tipo === 'estrela') {
      const seq = tipo === 'vitoria' ? [72, 76, 79, 84] : [84 + nivel * 3];
      o.disconnect(); seq.forEach((m, i) => { const oo = AC.createOscillator(), gg = AC.createGain(); oo.type = 'triangle'; oo.connect(gg); gg.connect(AC.destination); oo.frequency.value = nota(m); gg.gain.setValueAtTime(.0001, t + i * .12); gg.gain.exponentialRampToValueAtTime(.16, t + i * .12 + .02); gg.gain.exponentialRampToValueAtTime(.001, t + i * .12 + .35); oo.start(t + i * .12); oo.stop(t + i * .12 + .4); });
    }
  } catch (e) {}
}

/* =========================================================
   DESENHO DAS PEÇAS (canvas, guardadas como imagens)
   ========================================================= */
const SPR = {};
let lontraImg = null;
function sprite(chaveS, tam, fn) {
  const k = chaveS + '@' + tam; if (SPR[k]) return SPR[k];
  const c = document.createElement('canvas'); c.width = c.height = tam; const g = c.getContext('2d');
  g.translate(tam / 2, tam / 2); g.scale(tam / 100, tam / 100); fn(g); SPR[k] = c; return c;
}
function grad(g, x0, y0, r, c1, c2) { const gr = g.createRadialGradient(x0, y0, 2, 0, 0, r); gr.addColorStop(0, c1); gr.addColorStop(1, c2); return gr; }
function brilho(g, x, y, rx, ry) { g.save(); g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.ellipse(x, y, rx, ry, -0.6, 0, Math.PI * 2); g.fill(); g.restore(); }
function sombra(g) { g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 6; g.shadowOffsetY = 4; }
const DESENHOS = [
  g => { // gota
    sombra(g); g.fillStyle = grad(g, -12, 4, 46, '#bfe6ff', '#1f6fb8');
    g.beginPath(); g.moveTo(0, -40); g.bezierCurveTo(10, -24, 34, 2, 34, 16); g.arc(0, 16, 34, 0, Math.PI); g.bezierCurveTo(-34, 2, -10, -24, 0, -40); g.fill();
    g.shadowColor = 'transparent'; brilho(g, -13, 10, 7, 12);
  },
  g => { // pedrinha
    sombra(g); g.fillStyle = grad(g, -14, -14, 52, '#f1c48e', '#8a4f22');
    g.beginPath(); const pts = [[-30, -24], [6, -36], [32, -18], [38, 12], [16, 34], [-20, 34], [-38, 8]];
    g.moveTo(...pts[0]); pts.slice(1).forEach(p => g.lineTo(...p)); g.closePath(); g.fill();
    g.shadowColor = 'transparent'; g.fillStyle = 'rgba(90,40,10,.35)';
    [[-8, 6, 4], [14, -6, 3], [6, 20, 3.5], [-18, -8, 2.5], [22, 14, 2]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); });
    g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-26, -20); g.lineTo(4, -31); g.stroke();
  },
  g => { // folha
    sombra(g); g.rotate(-0.6); g.fillStyle = grad(g, -10, -10, 50, '#b8e986', '#2f7a22');
    g.beginPath(); g.moveTo(0, -42); g.bezierCurveTo(34, -24, 34, 24, 0, 42); g.bezierCurveTo(-34, 24, -34, -24, 0, -42); g.fill();
    g.shadowColor = 'transparent'; g.strokeStyle = 'rgba(230,255,200,.85)'; g.lineWidth = 3.5;
    g.beginPath(); g.moveTo(0, -36); g.lineTo(0, 40); g.stroke(); g.lineWidth = 2.2;
    [-20, -6, 8, 22].forEach(y => { g.beginPath(); g.moveTo(0, y); g.lineTo(15, y - 10); g.moveTo(0, y); g.lineTo(-15, y - 10); g.stroke(); });
  },
  g => { // magma (cristal)
    sombra(g); g.fillStyle = grad(g, 0, -6, 50, '#ffe08a', '#d2420f');
    g.beginPath(); g.moveTo(0, -42); g.lineTo(32, -14); g.lineTo(22, 34); g.lineTo(-22, 34); g.lineTo(-32, -14); g.closePath(); g.fill();
    g.shadowColor = 'transparent'; g.fillStyle = 'rgba(255,255,255,.35)';
    g.beginPath(); g.moveTo(0, -42); g.lineTo(0, -2); g.lineTo(-32, -14); g.closePath(); g.fill();
    g.fillStyle = 'rgba(120,20,0,.25)'; g.beginPath(); g.moveTo(0, -2); g.lineTo(22, 34); g.lineTo(-22, 34); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(255,240,200,.7)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -42); g.lineTo(0, -2); g.lineTo(32, -14); g.moveTo(0, -2); g.lineTo(-22, 34); g.moveTo(0, -2); g.lineTo(22, 34); g.stroke();
  },
  g => { // nuvem
    sombra(g); g.fillStyle = grad(g, -10, -14, 52, '#ffffff', '#8d7fc9');
    g.beginPath(); g.arc(-16, 6, 20, 0, 7); g.arc(4, -10, 24, 0, 7); g.arc(22, 8, 18, 0, 7); g.rect(-30, 6, 52, 22); g.fill();
    g.beginPath(); g.ellipse(-4, 24, 30, 9, 0, 0, 7); g.fill();
    g.shadowColor = 'transparent'; brilho(g, -4, -16, 9, 6);
    g.fillStyle = 'rgba(70,55,130,.85)'; g.beginPath(); g.arc(-8, 8, 3, 0, 7); g.arc(10, 8, 3, 0, 7); g.fill();
    g.strokeStyle = 'rgba(70,55,130,.85)'; g.lineWidth = 2.5; g.beginPath(); g.arc(1, 12, 6, 0.3, Math.PI - 0.3); g.stroke();
  },
  g => { // goiaba (cortada)
    sombra(g); g.fillStyle = grad(g, -10, -10, 46, '#c9f27c', '#4e8f1e');
    g.beginPath(); g.arc(0, 4, 36, 0, 7); g.fill(); g.shadowColor = 'transparent';
    g.fillStyle = grad(g, -4, 0, 30, '#ffb3c4', '#e0366a'); g.beginPath(); g.arc(0, 4, 28, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,230,200,.85)'; g.beginPath(); g.arc(0, 4, 12, 0, 7); g.fill();
    g.fillStyle = '#f3d6a0'; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; g.beginPath(); g.ellipse(Math.cos(a) * 18, 4 + Math.sin(a) * 18, 2.6, 1.8, a, 0, 7); g.fill(); }
    g.fillStyle = '#3f7d1c'; g.beginPath(); g.ellipse(14, -34, 12, 5, -0.5, 0, 7); g.fill();
  }
];
function pecaSprite(t, tam) { return sprite('p' + t, tam, DESENHOS[t]); }
function especialSprite(tipo, tam) {
  return sprite('e' + tipo, tam, g => {
    if (tipo === 'h' || tipo === 'v') { // correnteza: listras
      g.save(); if (tipo === 'v') g.rotate(Math.PI / 2);
      g.strokeStyle = 'rgba(255,255,255,.92)'; g.lineWidth = 6; g.lineCap = 'round';
      [-14, 0, 14].forEach(y => { g.beginPath(); g.moveTo(-26, y); g.quadraticCurveTo(-13, y - 6, 0, y); g.quadraticCurveTo(13, y + 6, 26, y); g.stroke(); });
      g.fillStyle = '#fff'; [[-1, 1], [1, -1]].forEach(([s]) => { g.beginPath(); g.moveTo(s * 44, 0); g.lineTo(s * 32, -9); g.lineTo(s * 32, 9); g.fill(); });
      g.restore();
    }
    if (tipo === 'b') { // cachoeira: anel brilhante
      g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 5; g.setLineDash([7, 6]);
      g.beginPath(); g.arc(0, 0, 44, 0, 7); g.stroke(); g.setLineDash([]);
      g.fillStyle = 'rgba(255,255,255,.9)'; [[-30, -30], [30, -30], [30, 30], [-30, 30]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); });
    }
  });
}
function lontrilhaSprite(tam) {
  return sprite('lontra', tam, g => {
    const gr = g.createConicGradient ? g.createConicGradient(0, 0, 0) : null;
    if (gr) { P.forEach((p, i) => gr.addColorStop(i / P.length, p.cor)); gr.addColorStop(1, P[0].cor); }
    g.fillStyle = gr || '#e0782f'; g.beginPath(); g.arc(0, 0, 46, 0, 7); g.fill();
    g.fillStyle = '#fff8e8'; g.beginPath(); g.arc(0, 0, 38, 0, 7); g.fill();
    if (lontraImg && lontraImg.complete && lontraImg.naturalWidth) {
      g.save(); g.beginPath(); g.arc(0, 0, 36, 0, 7); g.clip();
      const r = lontraImg.naturalWidth / lontraImg.naturalHeight, h = 86, w = h * r; g.drawImage(lontraImg, -w / 2, -34, w, h); g.restore();
    } else { g.fillStyle = '#7a5230'; g.font = 'bold 40px Montserrat'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('L', 0, 2); }
  });
}
function mudaSprite(tam) {
  return sprite('muda', tam, g => {
    sombra(g); g.fillStyle = '#b5652e'; g.beginPath(); g.moveTo(-24, 6); g.lineTo(24, 6); g.lineTo(16, 40); g.lineTo(-16, 40); g.closePath(); g.fill();
    g.shadowColor = 'transparent'; g.fillStyle = '#8c4a1d'; g.fillRect(-27, 2, 54, 9);
    g.strokeStyle = '#3d7d1f'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 4); g.lineTo(0, -22); g.stroke();
    g.fillStyle = '#6fbf3a'; g.beginPath(); g.ellipse(-13, -22, 15, 8, -0.5, 0, 7); g.fill(); g.beginPath(); g.ellipse(13, -30, 15, 8, 0.5, 0, 7); g.fill();
    g.fillStyle = '#9be35e'; g.beginPath(); g.ellipse(0, -40, 7, 10, 0, 0, 7); g.fill();
  });
}
function lixoSprite(hp, tam) {
  return sprite('lixo' + hp, tam, g => {
    sombra(g); g.fillStyle = hp > 1 ? '#2b2b2b' : '#4b4b4b';
    g.beginPath(); g.moveTo(-30, -6); g.quadraticCurveTo(-40, 40, 0, 40); g.quadraticCurveTo(40, 40, 30, -6); g.quadraticCurveTo(0, -18, -30, -6); g.fill();
    g.shadowColor = 'transparent'; g.fillStyle = hp > 1 ? '#3b3b3b' : '#5d5d5d';
    g.beginPath(); g.moveTo(-10, -10); g.lineTo(-16, -30); g.lineTo(0, -18); g.lineTo(16, -30); g.lineTo(10, -10); g.fill();
    g.fillStyle = '#e2b21c'; g.fillRect(-12, -14, 24, 6);
    g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-18, 4); g.quadraticCurveTo(-22, 24, -8, 32); g.stroke();
    if (hp > 1) { g.fillStyle = '#e0782f'; g.beginPath(); g.arc(24, 26, 11, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = 'bold 15px Montserrat'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('2', 24, 27); }
  });
}
function rochaSprite(hp, tam) {
  return sprite('rocha' + hp, tam, g => {
    sombra(g); g.fillStyle = grad(g, -16, -18, 60, hp > 1 ? '#a9a39a' : '#c9c2b6', hp > 1 ? '#4e4a44' : '#7a7369');
    g.beginPath(); g.moveTo(-42, 30); g.lineTo(-36, -10); g.lineTo(-14, -38); g.lineTo(14, -34); g.lineTo(40, -6); g.lineTo(44, 30); g.closePath(); g.fill();
    g.shadowColor = 'transparent'; g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(-14, -38); g.lineTo(-4, -6); g.lineTo(-20, 30); g.moveTo(-4, -6); g.lineTo(26, 6); g.stroke();
    if (hp < 2) { g.strokeStyle = 'rgba(30,20,10,.75)'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(10, -30); g.lineTo(4, -12); g.lineTo(16, 0); g.lineTo(8, 20); g.stroke(); }
  });
}
function fogoDesenha(g, x, y, s, t) {
  g.save(); g.translate(x, y); g.scale(s / 100, s / 100);
  const k = Math.sin(t / 120 + x) * 3;
  g.fillStyle = 'rgba(120,30,0,.55)'; g.beginPath(); g.ellipse(0, 34, 38, 10, 0, 0, 7); g.fill();
  const camada = (esc2, c1, c2, dy) => { g.fillStyle = grad(g, 0, 20, 50 * esc2, c1, c2); g.beginPath(); g.moveTo(0, -40 * esc2 + dy + k); g.bezierCurveTo(26 * esc2, -12 * esc2 + dy, 34 * esc2, 18 * esc2 + dy, 0, 36 * esc2 + dy); g.bezierCurveTo(-34 * esc2, 18 * esc2 + dy, -26 * esc2, -12 * esc2 + dy, 0, -40 * esc2 + dy - k); g.fill(); };
  camada(1, '#ffd34d', '#d7350c', 0); camada(.62, '#fff3b0', '#ff8a1c', 10);
  g.restore();
}

/* =========================================================
   TABULEIRO
   ========================================================= */
const cv = $('quadro'), ctx = cv.getContext('2d');
let F = null;           // fase atual (configuração)
let G = null;           // estado: grade, lama, bloqueios...
let tam = 60, ox = 0, oy = 0, dpr = 1;
let ocupado = false, fim = false;
let selec = null, dica = null, tDica = 0, impulsoAtivo = null;
const efeitos = [], textos = [], particulas = [], raios = [];
let tremor = 0;

const dentro = (r, c) => r >= 0 && c >= 0 && r < F.L && c < F.C && F.mask[r][c];
const bloq = (r, c) => G.bl[r][c];                 // {k:'lixo'|'rocha'|'fogo', hp}
const casaLivre = (r, c) => dentro(r, c) && !G.bl[r][c];
const tipoAleat = () => F.tipos[Math.floor(Math.random() * F.tipos.length)];
let uid = 1;
const nova = (t, r, c) => ({id: uid++, t, s: '', r, c, y: r, vy: 0, x: c, esc: 1, muda: false});

function iniciaEstado() {
  G = {g: [], bl: [], lama: [], pontos: 0, jogadas: F.jogadas, coletado: {}, lixo: 0, rochas: 0, mudas: 0, mudasNoTab: 0, mudasCriadas: 0, fogoApagado: false, cascata: 0, usouMochila: false, inicio: Date.now()};
  for (let r = 0; r < F.L; r++) { G.g.push(Array(F.C).fill(null)); G.bl.push(Array(F.C).fill(null)); G.lama.push(Array(F.C).fill(0)); }
  F.lixo.forEach(([r, c, hp]) => { if (dentro(r, c)) G.bl[r][c] = {k: 'lixo', hp}; });
  F.rochas.forEach(([r, c, hp]) => { if (dentro(r, c)) G.bl[r][c] = {k: 'rocha', hp}; });
  F.fogo.forEach(([r, c]) => { if (dentro(r, c)) G.bl[r][c] = {k: 'fogo', hp: 1}; });
  if (F.lama) for (let r = 0; r < F.L; r++) for (let c = 0; c < F.C; c++) if (dentro(r, c)) G.lama[r][c] = F.lama[r][c] || 0;
  G.lamaTotal = contaLama();
  G.lixoTotal = F.lixo.length; G.rochasTotal = F.rochas.length;
  // enche sem combinações prontas
  let tent = 0;
  do {
    for (let r = 0; r < F.L; r++) for (let c = 0; c < F.C; c++) {
      if (!casaLivre(r, c)) { G.g[r][c] = null; continue; }
      let t, k = 0;
      do { t = tipoAleat(); k++; } while (k < 30 && ((c >= 2 && G.g[r][c - 1]?.t === t && G.g[r][c - 2]?.t === t) || (r >= 2 && G.g[r - 1][c]?.t === t && G.g[r - 2][c]?.t === t)));
      const p = nova(t, r, c); p.y = r - F.L - 2 + (F.L - r) * 0.15; G.g[r][c] = p;
    }
  } while (!acharJogada() && ++tent < 50);
  if (F.mudas) for (let k = 0; k < Math.min(2, F.mudas); k++) colocaMuda(true);
}
function contaLama() { let n = 0; for (let r = 0; r < F.L; r++) for (let c = 0; c < F.C; c++) n += G.lama[r][c] || 0; return n; }
function contaFogo() { let n = 0; for (let r = 0; r < F.L; r++) for (let c = 0; c < F.C; c++) if (G.bl[r][c]?.k === 'fogo') n++; return n; }
function colocaMuda(inicio) {
  // põe uma muda numa casa das primeiras linhas
  const op = [];
  for (let r = 1; r < Math.floor(F.L / 2); r++) for (let c = 1; c < F.C - 1; c++) { const p = G.g[r][c]; if (p && !p.s && !p.muda && fundoColuna(c) > r + 2) op.push(p); }
  if (!op.length) return false;
  const p = op[Math.floor(Math.random() * op.length)]; p.muda = true; p.t = -1;
  G.mudasNoTab++; G.mudasCriadas++; return true;
}
function fundoColuna(c) { for (let r = F.L - 1; r >= 0; r--) if (casaLivre(r, c)) return r; return -1; }

/* ---------- combinações ---------- */
const comb = p => p && !p.muda && p.s !== 'L' && p.t >= 0;
function grupos() {
  const L = F.L, C = F.C, marc = [];
  const run = [];
  for (let r = 0; r < L; r++) { let c = 0; while (c < C) { const p = G.g[r][c]; if (!comb(p)) { c++; continue; } let k = c + 1; while (k < C && comb(G.g[r][k]) && G.g[r][k].t === p.t) k++; if (k - c >= 3) run.push({d: 'h', cel: Array.from({length: k - c}, (_, i) => [r, c + i])}); c = k; } }
  for (let c = 0; c < C; c++) { let r = 0; while (r < L) { const p = G.g[r][c]; if (!comb(p)) { r++; continue; } let k = r + 1; while (k < L && comb(G.g[k][c]) && G.g[k][c].t === p.t) k++; if (k - r >= 3) run.push({d: 'v', cel: Array.from({length: k - r}, (_, i) => [r + i, c])}); r = k; } }
  // junta corridas que se cruzam (forma L e T)
  const gs = [];
  run.forEach(rn => {
    const ks = new Set(rn.cel.map(([a, b]) => a * 99 + b));
    const g = gs.find(x => x.t === G.g[rn.cel[0][0]][rn.cel[0][1]].t && rn.cel.some(([a, b]) => x.ks.has(a * 99 + b)));
    if (g) { rn.cel.forEach(([a, b]) => { if (!g.ks.has(a * 99 + b)) { g.ks.add(a * 99 + b); g.cel.push([a, b]); } }); g.runs.push(rn); }
    else gs.push({t: G.g[rn.cel[0][0]][rn.cel[0][1]].t, ks, cel: [...rn.cel], runs: [rn]});
  });
  return gs;
}
function temCombinacaoEm(r, c) {
  const p = G.g[r][c]; if (!comb(p)) return false;
  let h = 1, v = 1;
  for (let k = c - 1; k >= 0 && comb(G.g[r][k]) && G.g[r][k].t === p.t; k--) h++;
  for (let k = c + 1; k < F.C && comb(G.g[r][k]) && G.g[r][k].t === p.t; k++) h++;
  for (let k = r - 1; k >= 0 && comb(G.g[k][c]) && G.g[k][c].t === p.t; k--) v++;
  for (let k = r + 1; k < F.L && comb(G.g[k][c]) && G.g[k][c].t === p.t; k++) v++;
  return h >= 3 || v >= 3;
}
function trocaValida(a, b) {
  const pa = G.g[a[0]][a[1]], pb = G.g[b[0]][b[1]];
  if (!pa || !pb) return false;
  if (pa.s === 'L' || pb.s === 'L') return !(pa.muda && pb.muda);
  if (pa.s && pb.s) return true;
  G.g[a[0]][a[1]] = pb; G.g[b[0]][b[1]] = pa;
  const ok = temCombinacaoEm(a[0], a[1]) || temCombinacaoEm(b[0], b[1]);
  G.g[a[0]][a[1]] = pa; G.g[b[0]][b[1]] = pb;
  return ok;
}
function acharJogada(todas) {
  const lista = [];
  for (let r = 0; r < F.L; r++) for (let c = 0; c < F.C; c++) {
    if (!G.g[r][c]) continue;
    for (const [dr, dc] of [[0, 1], [1, 0]]) {
      const r2 = r + dr, c2 = c + dc; if (!dentro(r2, c2) || !G.g[r2]?.[c2]) continue;
      if (trocaValida([r, c], [r2, c2])) { if (!todas) return [[r, c], [r2, c2]]; lista.push([[r, c], [r2, c2]]); }
    }
  }
  return todas ? lista : null;
}

/* ---------- tempo e animação ---------- */
let esperas = [];
const espera = ms => RAPIDO ? Promise.resolve() : new Promise(res => setTimeout(res, ms));
const assentar = () => RAPIDO ? (assentaTudo(), Promise.resolve()) : new Promise(res => esperas.push(res));
function assentaTudo() { G.g.forEach(l => l.forEach(p => { if (p) { p.y = p.r; p.x = p.c; p.vy = 0; } })); }
function movendo() { for (const l of G.g) for (const p of l) if (p && (Math.abs(p.y - p.r) > 0.001 || Math.abs(p.x - p.c) > 0.001)) return true; return false; }

function anima(a, b) { // troca animada
  if (RAPIDO) return Promise.resolve();
  return new Promise(res => {
    const pa = G.g[a[0]][a[1]], pb = G.g[b[0]][b[1]], t0 = performance.now(), d = 140;
    const ax = pa ? pa.x : 0, ay = pa ? pa.y : 0, bx = pb ? pb.x : 0, by = pb ? pb.y : 0;
    pa && (pa.tw = true); pb && (pb.tw = true);
    const passo = () => {
      const k = Math.min(1, (performance.now() - t0) / d), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      if (pa) { pa.x = ax + (pa.c - ax) * e; pa.y = ay + (pa.r - ay) * e; }
      if (pb) { pb.x = bx + (pb.c - bx) * e; pb.y = by + (pb.r - by) * e; }
      if (k < 1) requestAnimationFrame(passo); else { pa && (pa.tw = false); pb && (pb.tw = false); res(); }
    };
    passo();
  });
}

/* ---------- jogada ---------- */
async function trocar(a, b) {
  if (ocupado || fim) return;
  ocupado = true; limpaDica();
  const pa = G.g[a[0]][a[1]], pb = G.g[b[0]][b[1]];
  if (!pa || !pb) { ocupado = false; return; }
  const valida = trocaValida(a, b) || impulsoAtivo === 'troca';
  // troca na grade
  G.g[a[0]][a[1]] = pb; G.g[b[0]][b[1]] = pa; pb.r = a[0]; pb.c = a[1]; pa.r = b[0]; pa.c = b[1];
  som('troca'); await anima(a, b);
  if (!valida) {
    G.g[a[0]][a[1]] = pa; G.g[b[0]][b[1]] = pb; pa.r = a[0]; pa.c = a[1]; pb.r = b[0]; pb.c = b[1];
    som('erro'); await anima(a, b); ocupado = false; agendaDica(); return;
  }
  if (impulsoAtivo === 'troca') usaImpulso('troca');
  G.jogadas--; G.fogoApagado = false; G.cascata = 0;
  atualizaHud();
  // especiais trocados entre si
  if (pa.s === 'L' || pb.s === 'L' || (pa.s && pb.s)) await combo(pa, pb);
  await resolver([b, a]);
  await depoisDaJogada();
}
let SIM = false;
async function depoisDaJogada() {
  // o fogo se espalha se nenhum foco foi apagado
  if (!G.fogoApagado && contaFogo() > 0 && contaFogo() < F.fogo.length * 2 + 2 && Math.random() < 0.6) espalhaFogo();
  atualizaHud();
  if (SIM) { if (metasCompletas()) G.simFim = true; else if (!acharJogada()) await embaralha(); ocupado = false; return; }
  if (metasCompletas()) { await finaliza(true); return; }
  if (G.jogadas <= 0) { await finaliza(false); return; }
  if (!acharJogada()) await embaralha();
  ocupado = false; agendaDica();
}
function espalhaFogo() {
  const op = [];
  for (let r = 0; r < F.L; r++) for (let c = 0; c < F.C; c++) if (G.bl[r][c]?.k === 'fogo')
    for (const [dr, dc] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) { const r2 = r + dr, c2 = c + dc; const p = dentro(r2, c2) && !G.bl[r2][c2] && G.g[r2][c2]; if (p && !p.s && !p.muda) op.push([r2, c2]); }
  if (!op.length) return;
  const [r, c] = op[Math.floor(Math.random() * op.length)];
  G.g[r][c] = null; G.bl[r][c] = {k: 'fogo', hp: 1, nasce: performance.now()};
  mostraTexto('O fogo se espalhou!', F.C / 2, r, '#ffb366');
}

async function resolver(trocadas) {
  let primeira = true;
  for (;;) {
    const gs = grupos();
    if (!gs.length) {
      // mudas que chegaram embaixo
      if (await colheMudas()) continue;
      break;
    }
    G.cascata++;
    const limpar = new Map(), criar = [];
    for (const g of gs) {
      const tamH = Math.max(...g.runs.filter(x => x.d === 'h').map(x => x.cel.length), 0);
      const tamV = Math.max(...g.runs.filter(x => x.d === 'v').map(x => x.cel.length), 0);
      let esp = '';
      if (tamH >= 5 || tamV >= 5) esp = 'L';
      else if (tamH >= 3 && tamV >= 3) esp = 'b';
      else if (tamH === 4) esp = 'h';
      else if (tamV === 4) esp = 'v';
      // onde nasce a peça especial
      let onde = null;
      if (esp) {
        if (primeira && trocadas) onde = trocadas.find(([r, c]) => g.ks.has(r * 99 + c));
        if (!onde && esp === 'b') { const rh = g.runs.find(x => x.d === 'h'), rv = g.runs.find(x => x.d === 'v'); onde = rh.cel.find(([r, c]) => rv.cel.some(([a, b]) => a === r && b === c)); }
        if (!onde) onde = g.cel[Math.floor(g.cel.length / 2)];
        criar.push({r: onde[0], c: onde[1], s: esp, t: g.t});
      }
      g.cel.forEach(([r, c]) => limpar.set(r * 99 + c, {r, c, porComb: true}));
    }
    await explode(limpar, criar);
    primeira = false;
    await gravidade();
  }
}
// combinação de duas especiais (ou Lontrilha com qualquer peça)
async function combo(pa, pb) {
  const L = new Map(), add = (r, c) => dentro(r, c) && L.set(r * 99 + c, {r, c});
  const [A, B] = pa.s === 'L' ? [pa, pb] : [pb, pa];
  som('especial'); G.cascata = A.s === 'L' && B.s === 'L' ? 4 : 2;
  if (A.s === 'L' && B.s === 'L') {
    for (let r = 0; r < F.L; r++) for (let c = 0; c < F.C; c++) add(r, c);
    tremor = 18; mostraTexto('Super Lontrilha!', B.c, B.r, '#fff');
  } else if (A.s === 'L') {
    const alvo = B.muda ? null : B.t;
    A.usado = true; L.set(A.r * 99 + A.c, {r: A.r, c: A.c});
    if (alvo == null) { await explode(L, []); return; }
    const conv = [];
    for (let r = 0; r < F.L; r++) for (let c = 0; c < F.C; c++) { const p = G.g[r][c]; if (p && p.t === alvo && !p.muda) conv.push(p); }
    if (B.s) { conv.forEach(p => { p.s = B.s === 'b' ? 'b' : (Math.random() < .5 ? 'h' : 'v'); }); await espera(250); }
    conv.forEach(p => { L.set(p.r * 99 + p.c, {r: p.r, c: p.c}); raios.push({x0: A.c, y0: A.r, x1: p.c, y1: p.r, t: performance.now()}); });
    mostraTexto(B.s ? 'Lontrilha + especial!' : 'Lontrilha!', A.c, A.r, '#fff');
  } else {
    const r0 = B.r, c0 = B.c;
    const ss = [A.s, B.s].sort().join('');
    A.usado = B.usado = true;
    if (ss === 'bb') { for (let r = r0 - 2; r <= r0 + 2; r++) for (let c = c0 - 2; c <= c0 + 2; c++) add(r, c); tremor = 14; mostraTexto('Cachoeira dupla!', c0, r0, '#fff'); }
    else if (ss.includes('b')) { for (let k = -1; k <= 1; k++) { for (let c = 0; c < F.C; c++) add(r0 + k, c); for (let r = 0; r < F.L; r++) add(r, c0 + k); } tremor = 12; mostraTexto('Enxurrada!', c0, r0, '#fff'); }
    else { for (let c = 0; c < F.C; c++) add(r0, c); for (let r = 0; r < F.L; r++) add(r, c0); mostraTexto('Encontro das águas!', c0, r0, '#fff'); }
    raios.push({linha: r0, coluna: c0, t: performance.now(), cruz: true});
  }
  await explode(L, []);
  await gravidade();
}

// tira as peças, dispara especiais em cadeia, mexe na lama e nos bloqueios
async function explode(limpar, criar) {
  const fila = [...limpar.values()];
  const vistos = new Set(fila.map(x => x.r * 99 + x.c));
  const atingidos = new Set();
  const nivel = G.cascata;
  let n = 0, especiais = 0;
  const ehCriado = (r, c) => criar.some(x => x.r === r && x.c === c);
  const area = (r, c, cels) => cels.forEach(([a, b]) => { if (!dentro(a, b)) return; const k = a * 99 + b; atingidos.add(k); if (!vistos.has(k)) { vistos.add(k); fila.push({r: a, c: b, area: true}); } });
  while (fila.length) {
    const {r, c, porComb} = fila.shift();
    const p = G.g[r][c];
    // bloqueio atingido diretamente (por especial)
    if (!p && G.bl[r][c]) { batebloq(r, c); continue; }
    if (!p) { lama(r, c); continue; }
    if (p.muda) { continue; }
    // dispara especial
    if (p.s && !p.disparou) {
      p.disparou = true; especiais++;
      if (p.s === 'h') { const cs = []; for (let k = 0; k < F.C; k++) cs.push([r, k]); area(r, c, cs); raios.push({linha: r, t: performance.now()}); }
      if (p.s === 'v') { const cs = []; for (let k = 0; k < F.L; k++) cs.push([k, c]); area(r, c, cs); raios.push({coluna: c, t: performance.now()}); }
      if (p.s === 'b') { const cs = []; for (let a = r - 1; a <= r + 1; a++) for (let b = c - 1; b <= c + 1; b++) cs.push([a, b]); area(r, c, cs); tremor = Math.max(tremor, 8); }
      if (p.s === 'L' && !p.usado) { // explodida por outra: limpa a cor mais comum
        const cont = {}; G.g.forEach(l => l.forEach(q => { if (q && q.t >= 0 && !q.muda) cont[q.t] = (cont[q.t] || 0) + 1; }));
        const t = +Object.entries(cont).sort((x, y) => y[1] - x[1])[0]?.[0];
        const cs = []; G.g.forEach(l => l.forEach(q => { if (q && q.t === t) cs.push([q.r, q.c]); })); area(r, c, cs);
      }
    }
    if (ehCriado(r, c) && !p.s) { /* vira especial: não some */ }
    // conta para as metas
    if (p.t >= 0) G.coletado[p.t] = (G.coletado[p.t] || 0) + 1;
    G.g[r][c] = null; n++;
    efeitos.push({x: c, y: r, spr: p.s === 'L' ? 'L' : p.t, s: p.s, t: performance.now()});
    for (let k = 0; k < 5; k++) particulas.push({x: c + .5, y: r + .5, vx: (Math.random() - .5) * .12, vy: (Math.random() - .8) * .12, cor: p.t >= 0 ? P[p.t].cor : '#fff', t: performance.now()});
    lama(r, c);
    // vizinhos com bloqueio (por combinação)
    if (porComb) for (const [dr, dc] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) { const a = r + dr, b = c + dc; if (dentro(a, b) && G.bl[a][b] && !atingidos.has(a * 99 + b)) { atingidos.add(a * 99 + b); batebloq(a, b); } }
  }
  // cria as especiais
  for (const e of criar) {
    if (G.g[e.r][e.c] || G.bl[e.r][e.c]) continue;
    const p = nova(e.t, e.r, e.c); p.s = e.s; p.esc = 1.6; G.g[e.r][e.c] = p;
    G.pontos += e.s === 'L' ? 200 : e.s === 'b' ? 120 : 60;
    mostraTexto(e.s === 'L' ? 'Lontrilha!' : e.s === 'b' ? 'Cachoeira!' : 'Correnteza!', e.c, e.r, '#fff');
    som('especial');
  }
  const ganho = n * 10 * Math.max(1, nivel);
  G.pontos += ganho;
  if (n) {
    som(especiais ? 'boom' : 'pop', nivel);
    const meio = [...limpar.values()][0];
    if (meio && !RAPIDO) mostraTexto('+' + ganho, meio.c, meio.r, '#fff7c2', true);
    if (nivel >= 3 && !RAPIDO) { const el = ['', '', '', 'Boa!', 'Muito bem!', 'Incrível!', 'Que cascata!', 'Cachoeiras de pontos!']; mostraTexto(el[Math.min(nivel, 7)], F.C / 2 - .5, F.L / 2 - .5, '#ffe082', false, true); }
  }
  atualizaHud();
  await espera(n ? 200 : 0);
}
function lama(r, c) {
  if (G.lama[r][c] > 0) { G.lama[r][c]--; G.pontos += 30; efeitos.push({x: c, y: r, spr: 'lama', t: performance.now()}); }
}
function batebloq(r, c) {
  const b = G.bl[r][c]; if (!b) return;
  b.hp--; b.bate = performance.now(); G.pontos += 50;
  if (b.hp <= 0) {
    if (b.k === 'lixo') G.lixo++;
    if (b.k === 'rocha') G.rochas++;
    if (b.k === 'fogo') G.fogoApagado = true;
    G.bl[r][c] = null;
    efeitos.push({x: c, y: r, spr: b.k, t: performance.now()});
    for (let k = 0; k < 8; k++) particulas.push({x: c + .5, y: r + .5, vx: (Math.random() - .5) * .16, vy: (Math.random() - .9) * .14, cor: b.k === 'fogo' ? '#ff9a3c' : b.k === 'rocha' ? '#9b9387' : '#444', t: performance.now()});
  }
}
async function gravidade() {
  for (let c = 0; c < F.C; c++) {
    const casas = []; for (let r = F.L - 1; r >= 0; r--) if (casaLivre(r, c)) casas.push(r);
    const pecas = casas.map(r => G.g[r][c]).filter(Boolean);
    casas.forEach(r => G.g[r][c] = null);
    pecas.forEach((p, i) => { const r = casas[i]; p.r = r; G.g[r][c] = p; });
    let topo = Math.min(-1, ...pecas.map(p => Math.floor(p.y) - 1));
    for (let i = pecas.length; i < casas.length; i++) {
      const r = casas[i], p = nova(tipoAleat(), r, c);
      p.y = topo--; G.g[r][c] = p;
    }
  }
  // novas mudas, se ainda faltam
  if (F.mudas && G.mudas + G.mudasNoTab < F.mudas && G.mudasNoTab < 2) {
    const op = []; for (let c = 1; c < F.C - 1; c++) { for (let r = 0; r < F.L; r++) { const p = G.g[r][c]; if (p && p.y < 0 && !p.s) { op.push(p); break; } } }
    if (op.length && Math.random() < 0.85) { const p = op[Math.floor(Math.random() * op.length)]; p.muda = true; p.t = -1; G.mudasNoTab++; }
  }
  await assentar();
}
async function colheMudas() {
  let colheu = false;
  for (let c = 0; c < F.C; c++) {
    const r = fundoColuna(c); const p = r >= 0 && G.g[r][c];
    if (p && p.muda) {
      G.g[r][c] = null; G.mudas++; G.mudasNoTab--; G.pontos += 1000; colheu = true;
      efeitos.push({x: c, y: r, spr: 'muda', t: performance.now()});
      mostraTexto('Muda plantada! +1000', c, r, '#c8ff9a');
      som('estrela', 1);
    }
  }
  if (colheu) { atualizaHud(); await espera(300); await gravidade(); }
  return colheu;
}
async function embaralha() {
  mostraTexto('Embaralhando…', F.C / 2 - .5, F.L / 2 - .5, '#fff', false, true);
  await espera(500);
  const normais = []; G.g.forEach(l => l.forEach(p => { if (p && !p.s && !p.muda) normais.push(p); }));
  let k = 0;
  do {
    const ts = normais.map(p => p.t); for (let i = ts.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ts[i], ts[j]] = [ts[j], ts[i]]; }
    normais.forEach((p, i) => p.t = ts[i]);
    if (++k > 40) normais.forEach(p => p.t = tipoAleat());
  } while ((grupos().length || !acharJogada()) && k < 200);
  normais.forEach(p => p.esc = 0.2);
}

/* ---------- metas ---------- */
function metaInfo(m) {
  if (m.tipo === 'pontos') return {feito: Math.min(G.pontos, m.n), total: m.n, ok: G.pontos >= m.n};
  if (m.tipo === 'coletar') { const v = G.coletado[m.peca] || 0; return {feito: Math.min(v, m.n), total: m.n, ok: v >= m.n, resta: Math.max(0, m.n - v)}; }
  if (m.tipo === 'lixo') return {feito: G.lixo, total: G.lixoTotal, ok: G.lixo >= G.lixoTotal, resta: G.lixoTotal - G.lixo};
  if (m.tipo === 'rochas') return {feito: G.rochas, total: G.rochasTotal, ok: G.rochas >= G.rochasTotal, resta: G.rochasTotal - G.rochas};
  if (m.tipo === 'lama') { const l = contaLama(); return {feito: G.lamaTotal - l, total: G.lamaTotal, ok: l === 0, resta: l}; }
  if (m.tipo === 'fogo') { const f = contaFogo(); return {feito: 0, total: 0, ok: f === 0, resta: f}; }
  if (m.tipo === 'mudas') return {feito: G.mudas, total: m.n, ok: G.mudas >= m.n, resta: m.n - G.mudas};
}
const metasCompletas = () => F.metas.every(m => metaInfo(m).ok);
const estrelasDe = p => p >= F.estrelas[2] ? 3 : p >= F.estrelas[1] ? 2 : 1;

/* ---------- fim da fase ---------- */
async function finaliza(venceu) {
  ocupado = true;
  if (venceu) {
    fim = true;
    // Hora da Correnteza: as jogadas que sobraram viram peças especiais
    if (G.jogadas > 0) {
      mostraTexto('Hora da Correnteza!', F.C / 2 - .5, F.L / 2 - .5, '#aee7ff', false, true);
      await espera(700);
      while (G.jogadas > 0) {
        const op = []; G.g.forEach(l => l.forEach(p => { if (p && !p.s && !p.muda) op.push(p); }));
        if (!op.length) break;
        const p = op[Math.floor(Math.random() * op.length)]; p.s = Math.random() < .5 ? 'h' : 'v'; p.esc = 1.6;
        G.jogadas--; G.pontos += 200; atualizaHud(); som('estrela', 0); await espera(110);
      }
      await espera(250);
      let k = 0;
      while (k++ < 30) {
        const esp = []; G.g.forEach(l => l.forEach(p => { if (p && p.s) esp.push(p); }));
        if (!esp.length) break;
        const L = new Map(); esp.slice(0, 4).forEach(p => L.set(p.r * 99 + p.c, {r: p.r, c: p.c}));
        G.cascata = 1; await explode(L, []); await gravidade(); await resolver(null);
      }
    }
    await espera(400);
    telaVitoria();
  } else {
    telaDerrota();
  }
}

/* =========================================================
   DESENHO DO TABULEIRO
   ========================================================= */
function medidas() {
  cv.style.width = cv.style.height = '0px';
  const caixa = $('palco').getBoundingClientRect();
  dpr = Math.min(2, window.devicePixelRatio || 1);
  const larg = caixa.width - 4, alt = Math.max(240, caixa.height - 8);
  tam = Math.floor(Math.min(larg / F.C, alt / F.L, 72));
  cv.style.width = tam * F.C + 'px'; cv.style.height = tam * F.L + 'px';
  cv.width = tam * F.C * dpr; cv.height = tam * F.L * dpr;
  for (const k in SPR) delete SPR[k];
}
function mostraTexto(txt, c, r, cor, pequeno, grande) {
  if (RAPIDO) return;
  textos.push({txt, x: c + .5, y: r + .5, cor, t: performance.now(), pequeno, grande});
}
let ultimo = performance.now();
function quadro(agora) {
  requestAnimationFrame(quadro);
  if (!F || !G || $('tela-jogo').hidden) { ultimo = agora; return; }
  const dt = Math.min(50, agora - ultimo); ultimo = agora;
  // física da queda
  let mexeu = false;
  for (const l of G.g) for (const p of l) {
    if (!p || p.tw) continue;
    if (p.y < p.r) { p.vy = Math.min(p.vy + 0.0009 * dt, 0.03); p.y = Math.min(p.r, p.y + p.vy * dt); if (p.y >= p.r) { p.y = p.r; p.vy = 0; p.esc = 0.86; } mexeu = true; }
    else if (p.y > p.r) { p.y = Math.max(p.r, p.y - 0.02 * dt); mexeu = true; }
    if (Math.abs(p.x - p.c) > 0.001) { p.x += (p.c - p.x) * Math.min(1, dt / 60); mexeu = true; } else p.x = p.c;
    p.esc += (1 - p.esc) * Math.min(1, dt / 90);
  }
  if (!mexeu && esperas.length && !movendo()) { const e = esperas; esperas = []; e.forEach(f => f()); }

  const g = ctx; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, cv.width, cv.height);
  if (tremor > 0) { g.translate((Math.random() - .5) * tremor, (Math.random() - .5) * tremor); tremor *= 0.88; if (tremor < .5) tremor = 0; }
  // casas
  for (let r = 0; r < F.L; r++) for (let c = 0; c < F.C; c++) {
    if (!F.mask[r][c]) continue;
    const x = c * tam, y = r * tam;
    g.fillStyle = (r + c) % 2 ? 'rgba(255,255,255,.13)' : 'rgba(255,255,255,.2)';
    g.beginPath(); g.roundRect ? g.roundRect(x + 1, y + 1, tam - 2, tam - 2, tam * .16) : g.rect(x + 1, y + 1, tam - 2, tam - 2); g.fill();
    const lm = G.lama[r][c];
    if (lm) {
      g.fillStyle = lm > 1 ? 'rgba(84,52,24,.95)' : 'rgba(146,98,52,.88)';
      g.beginPath(); g.roundRect ? g.roundRect(x + 2, y + 2, tam - 4, tam - 4, tam * .18) : g.rect(x + 2, y + 2, tam - 4, tam - 4); g.fill();
      g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.ellipse(x + tam * .3, y + tam * .7, tam * .14, tam * .07, 0, 0, 7); g.ellipse(x + tam * .7, y + tam * .35, tam * .1, tam * .05, 0, 0, 7); g.fill();
    }
  }
  // borda do rio embaixo (onde as mudas são plantadas)
  if (F.mudas) for (let c = 0; c < F.C; c++) { const r = fundoColuna(c); if (r < 0) continue; g.fillStyle = 'rgba(160,240,120,.55)'; g.fillRect(c * tam + tam * .15, (r + 1) * tam - 5, tam * .7, 4); }
  // bloqueios
  for (let r = 0; r < F.L; r++) for (let c = 0; c < F.C; c++) {
    const b = G.bl[r][c]; if (!b) continue;
    const x = c * tam, y = r * tam;
    let s = 1; if (b.bate && agora - b.bate < 200) s = 1 + Math.sin((agora - b.bate) / 200 * Math.PI) * .15;
    if (b.nasce && agora - b.nasce < 300) s = (agora - b.nasce) / 300;
    g.fillStyle = b.k === 'fogo' ? 'rgba(120,30,10,.75)' : b.k === 'lixo' ? 'rgba(235,225,200,.85)' : 'rgba(40,46,56,.85)';
    g.beginPath(); g.roundRect ? g.roundRect(x + 2, y + 2, tam - 4, tam - 4, tam * .18) : g.rect(x + 2, y + 2, tam - 4, tam - 4); g.fill();
    if (b.k === 'fogo') { fogoDesenha(g, x + tam / 2, y + tam / 2, tam * .95 * s, agora); continue; }
    const spr = b.k === 'lixo' ? lixoSprite(b.hp, Math.round(tam * dpr)) : rochaSprite(b.hp, Math.round(tam * dpr));
    const w = tam * 1.0 * s; g.drawImage(spr, x + (tam - w) / 2, y + (tam - w) / 2, w, w);
  }
  // peças
  g.save(); g.beginPath(); g.rect(0, 0, F.C * tam, F.L * tam); g.clip();
  const pulso = 1 + Math.sin(agora / 160) * .06;
  for (const l of G.g) for (const p of l) {
    if (!p || p.y < -1.2) continue;
    let s = p.esc;
    if (selec && selec[0] === p.r && selec[1] === p.c) s *= 1.12;
    if (dica && dica.some(([a, b]) => a === p.r && b === p.c)) s *= pulso;
    desenhaPeca(g, p, p.x * tam + tam / 2, p.y * tam + tam / 2, tam * .84 * s, agora);
  }
  g.restore();
  if (selec) { g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.roundRect ? g.roundRect(selec[1] * tam + 3, selec[0] * tam + 3, tam - 6, tam - 6, tam * .2) : g.rect(selec[1] * tam + 3, selec[0] * tam + 3, tam - 6, tam - 6); g.stroke(); }
  // efeitos
  for (let i = efeitos.length - 1; i >= 0; i--) {
    const e = efeitos[i], k = (agora - e.t) / 260; if (k >= 1) { efeitos.splice(i, 1); continue; }
    const x = e.x * tam + tam / 2, y = e.y * tam + tam / 2;
    g.save(); g.globalAlpha = 1 - k;
    if (typeof e.spr === 'number') { const w = tam * .84 * (1 + k * .6); g.drawImage(pecaSprite(e.spr, Math.round(tam * dpr)), x - w / 2, y - w / 2, w, w); }
    else if (e.spr === 'L') { const w = tam * .84 * (1 + k); g.drawImage(lontrilhaSprite(Math.round(tam * dpr)), x - w / 2, y - w / 2, w, w); }
    else { g.strokeStyle = e.spr === 'lama' ? '#c99a5f' : e.spr === 'muda' ? '#9be35e' : '#fff'; g.lineWidth = 4; g.beginPath(); g.arc(x, y, tam * (.2 + k * .5), 0, 7); g.stroke(); }
    g.restore();
  }
  for (let i = raios.length - 1; i >= 0; i--) {
    const e = raios[i], k = (agora - e.t) / 320; if (k >= 1) { raios.splice(i, 1); continue; }
    g.save(); g.globalAlpha = 1 - k; g.fillStyle = 'rgba(200,240,255,.85)'; g.strokeStyle = 'rgba(255,255,255,.95)';
    const esp = tam * (.5 - k * .35);
    if (e.linha != null) g.fillRect(0, e.linha * tam + tam / 2 - esp / 2, F.C * tam, esp);
    if (e.coluna != null) g.fillRect(e.coluna * tam + tam / 2 - esp / 2, 0, esp, F.L * tam);
    if (e.x0 != null) { g.lineWidth = 3; g.beginPath(); g.moveTo(e.x0 * tam + tam / 2, e.y0 * tam + tam / 2); g.lineTo(e.x1 * tam + tam / 2, e.y1 * tam + tam / 2); g.stroke(); }
    g.restore();
  }
  for (let i = particulas.length - 1; i >= 0; i--) {
    const q = particulas[i], k = (agora - q.t) / 600; if (k >= 1) { particulas.splice(i, 1); continue; }
    q.x += q.vx * dt / 16; q.y += q.vy * dt / 16; q.vy += 0.006 * dt / 16;
    g.globalAlpha = 1 - k; g.fillStyle = q.cor; g.beginPath(); g.arc(q.x * tam, q.y * tam, tam * .07 * (1 - k * .5), 0, 7); g.fill();
  }
  g.globalAlpha = 1;
  for (let i = textos.length - 1; i >= 0; i--) {
    const e = textos[i], dur = e.grande ? 1200 : 900, k = (agora - e.t) / dur; if (k >= 1) { textos.splice(i, 1); continue; }
    const fs = e.grande ? Math.max(20, tam * .62) : e.pequeno ? Math.max(12, tam * .3) : Math.max(15, tam * .38);
    g.save(); g.globalAlpha = k < .7 ? 1 : 1 - (k - .7) / .3;
    g.font = `800 ${fs}px Montserrat, system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    const x = Math.max(fs * 2, Math.min(F.C * tam - fs * 2, e.x * tam)), y = e.y * tam - k * tam * (e.grande ? .4 : .9);
    const sc = e.grande ? Math.min(1, k * 6) * (1 + (1 - Math.min(1, k * 4)) * .3) : 1;
    g.translate(x, y); g.scale(sc, sc);
    g.lineWidth = Math.max(3, fs * .16); g.strokeStyle = 'rgba(20,35,27,.9)'; g.strokeText(e.txt, 0, 0);
    g.fillStyle = e.cor; g.fillText(e.txt, 0, 0); g.restore();
  }
}
function desenhaPeca(g, p, x, y, w, agora) {
  const T2 = Math.round(tam * dpr);
  if (p.muda) { g.drawImage(mudaSprite(T2), x - w / 2, y - w / 2, w, w); return; }
  if (p.s === 'L') { const ww = w * (1 + Math.sin(agora / 200) * .04); g.drawImage(lontrilhaSprite(T2), x - ww / 2, y - ww / 2, ww, ww); return; }
  if (p.s === 'b') { g.save(); g.shadowColor = P[p.t].cor; g.shadowBlur = 14 + Math.sin(agora / 150) * 6; g.drawImage(pecaSprite(p.t, T2), x - w / 2, y - w / 2, w, w); g.restore(); g.drawImage(especialSprite('b', T2), x - w / 2, y - w / 2, w, w); return; }
  g.drawImage(pecaSprite(p.t, T2), x - w / 2, y - w / 2, w, w);
  if (p.s === 'h' || p.s === 'v') g.drawImage(especialSprite(p.s, T2), x - w / 2, y - w / 2, w, w);
}

/* ---------- toque e arraste ---------- */
let toque = null;
function celulaDe(ev) {
  const b = cv.getBoundingClientRect();
  return [Math.floor((ev.clientY - b.top) / tam), Math.floor((ev.clientX - b.left) / tam)];
}
cv.addEventListener('pointerdown', ev => {
  if (ocupado || fim) return;
  ev.preventDefault();
  const [r, c] = celulaDe(ev); if (!dentro(r, c)) return;
  if (impulsoAtivo === 'pa') { if (G.g[r][c] || G.bl[r][c]) usaPa(r, c); return; }
  if (!G.g[r][c]) return;
  if (selec && Math.abs(selec[0] - r) + Math.abs(selec[1] - c) === 1) { const a = selec; selec = null; trocar(a, [r, c]); return; }
  selec = [r, c]; toque = {r, c, x: ev.clientX, y: ev.clientY};
  try { cv.setPointerCapture(ev.pointerId); } catch (e) {}
});
cv.addEventListener('pointermove', ev => {
  if (!toque || ocupado) return;
  const dx = ev.clientX - toque.x, dy = ev.clientY - toque.y;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < tam * .35) return;
  const [dr, dc] = Math.abs(dx) > Math.abs(dy) ? [0, Math.sign(dx)] : [Math.sign(dy), 0];
  const a = [toque.r, toque.c], b = [toque.r + dr, toque.c + dc]; toque = null; selec = null;
  if (dentro(b[0], b[1]) && G.g[b[0]][b[1]]) trocar(a, b);
});
addEventListener('pointerup', () => { toque = null; });

function limpaDica() { dica = null; clearTimeout(tDica); }
function agendaDica() { clearTimeout(tDica); tDica = setTimeout(() => { if (!ocupado && !fim) dica = acharJogada(); }, 6000); }

/* ---------- impulsos ---------- */
const IMPULSOS = {
  pa: {nome: 'Pá', txt: 'Toque numa peça, lixo, rocha ou foco de fogo para tirá-lo.'},
  troca: {nome: 'Mão da Lontrilha', txt: 'Troque duas peças vizinhas quaisquer, mesmo sem formar combinação.'},
  mochila: {nome: 'Mochila', txt: '+5 jogadas. Use quando as jogadas acabarem.'}
};
function usaImpulso(k) { prog.impulsos[k] = Math.max(0, (prog.impulsos[k] || 0) - 1); impulsoAtivo = null; salva(); atualizaImpulsos(); }
async function usaPa(r, c) {
  ocupado = true; usaImpulso('pa');
  const L = new Map([[r * 99 + c, {r, c}]]);
  G.cascata = 1; som('boom'); tremor = 6;
  await explode(L, []); await gravidade(); await resolver(null);
  atualizaHud();
  if (metasCompletas()) { await finaliza(true); return; }
  ocupado = false; agendaDica();
}
function atualizaImpulsos() {
  document.querySelectorAll('[data-impulso]').forEach(b => {
    const k = b.dataset.impulso; b.querySelector('i').textContent = prog.impulsos[k] || 0;
    b.classList.toggle('ativo', impulsoAtivo === k); b.disabled = !(prog.impulsos[k] > 0) || k === 'mochila';
  });
  $('aviso-impulso').textContent = impulsoAtivo ? IMPULSOS[impulsoAtivo].txt : '';
}
document.querySelectorAll('[data-impulso]').forEach(b => b.onclick = () => {
  const k = b.dataset.impulso; if (ocupado || fim || !(prog.impulsos[k] > 0)) return;
  impulsoAtivo = impulsoAtivo === k ? null : k; selec = null; atualizaImpulsos();
});

/* =========================================================
   HUD
   ========================================================= */
function iconeMeta(m) {
  if (m.tipo === 'coletar') return `<canvas class="ic" data-peca="${m.peca}"></canvas>`;
  const em = {pontos: '★', lixo: '<canvas class="ic" data-esp="lixo"></canvas>', rochas: '<canvas class="ic" data-esp="rocha"></canvas>', lama: '<span class="ic-lama"></span>', fogo: '<canvas class="ic" data-esp="fogo"></canvas>', mudas: '<canvas class="ic" data-esp="muda"></canvas>'};
  return em[m.tipo];
}
function desenhaIcones(raiz) {
  raiz.querySelectorAll('canvas.ic').forEach(c => {
    const s = 64; c.width = c.height = s; const g = c.getContext('2d');
    let spr = null;
    if (c.dataset.peca != null) spr = pecaSprite(+c.dataset.peca, s);
    if (c.dataset.esp === 'lixo') spr = lixoSprite(1, s);
    if (c.dataset.esp === 'rocha') spr = rochaSprite(2, s);
    if (c.dataset.esp === 'muda') spr = mudaSprite(s);
    if (spr) g.drawImage(spr, 0, 0, s, s); else if (c.dataset.esp === 'fogo') fogoDesenha(g, s / 2, s / 2, s * .9, 0);
  });
}
const nomeMeta = m => ({pontos: 'Faça pontos', coletar: `Junte ${P[m.peca]?.plural}`, lixo: 'Retire o lixo', rochas: 'Quebre as rochas', lama: 'Limpe a lama', fogo: 'Apague o fogo', mudas: 'Plante as mudas'})[m.tipo];
function montaHud() {
  $('metas').innerHTML = F.metas.map((m, i) => `<div class="meta" data-i="${i}" title="${esc(nomeMeta(m))}">${iconeMeta(m)}<b></b></div>`).join('');
  desenhaIcones($('metas'));
  const e = F.estrelas, max = e[2] * 1.15;
  $('marcas').innerHTML = [e[1], e[2]].map(v => `<i style="left:${v / max * 100}%">★</i>`).join('') + `<i style="left:2%">★</i>`;
  atualizaHud();
}
function atualizaHud() {
  if (!G) return;
  $('jogadas').textContent = G.jogadas;
  $('jogadas').parentNode.classList.toggle('pouco', G.jogadas <= 5);
  $('pontos').textContent = fmt(G.pontos);
  const max = F.estrelas[2] * 1.15;
  $('barra').style.width = Math.min(100, G.pontos / max * 100) + '%';
  F.metas.forEach((m, i) => {
    const el = document.querySelector(`.meta[data-i="${i}"]`); if (!el) return;
    const inf = metaInfo(m);
    el.classList.toggle('ok', inf.ok);
    el.querySelector('b').textContent = inf.ok ? '✓' : m.tipo === 'pontos' ? fmt(m.n - G.pontos) : inf.resta;
  });
}

/* =========================================================
   TELAS
   ========================================================= */
function mostra(id) { ['tela-trilha', 'tela-jogo'].forEach(t => $(t).hidden = t !== id); window.scrollTo(0, 0); }
function modal(html, classe = '') {
  const m = $('modal'); m.className = 'modal ' + classe; m.innerHTML = `<div class="janela">${html}</div>`; m.hidden = false;
  desenhaIcones(m);
  return m;
}
function fechaModal() { $('modal').hidden = true; }
$('modal').addEventListener('click', e => { if (e.target.id === 'modal' && $('modal').dataset.fechavel === '1') fechaModal(); });

function guia(nome, txt) { return `<div class="guia"><img src="${IMG(nome)}" alt=""><p>${txt}</p></div>`; }

const jogadasCalc = {};
async function abreFase(n, desafioDia) {
  const cal = !desafioDia && window.TRILHA_JOGADAS && window.TRILHA_JOGADAS[n];
  const fab = () => desafioDia ? T.desafio(desafioDia) : T.gerar(n, cal && cal.s);
  let jog = cal ? cal.j : jogadasCalc[desafioDia || n];
  if (!jog) { // fase sem fim ou desafio do dia: o robô joga algumas vezes para medir as jogadas
    modal('<div class="jan-corpo centro"><h2>Preparando a fase…</h2></div>');
    await new Promise(r => setTimeout(r, 30));
    const r = await simula(n, 8, 0.7, null, fab);
    jog = jogadasCalc[desafioDia || n] = Math.max(12, Math.min(50, r[Math.floor(r.length * (desafioDia ? .6 : .5))]));
  }
  F = fab(); F.jogadas = jog;
  const reg = T.REGIOES[F.regiao];
  const primeiraDaRegiao = !desafioDia && n <= T.TOTAL && (n - 1) % T.POR_REGIAO === 0;
  const novidade = !desafioDia && !prog.visto['r' + F.regiao] && n <= T.TOTAL;
  const titulo = desafioDia ? 'Desafio do dia' : n > T.TOTAL ? `Expedição sem fim · ${n - T.TOTAL}` : `Fase ${n}`;
  const m = modal(`
    <div class="jan-cab" style="--c:${reg.cor}"><small>${esc(reg.nome)}</small><h2>${titulo}</h2></div>
    <div class="jan-corpo">
      ${(primeiraDaRegiao || novidade) ? guia(reg.guia, esc(reg.intro)) : ''}
      <p class="rot">Objetivos</p>
      <div class="lista-metas">${F.metas.map(m => `<div>${iconeMeta(m)}<span>${esc(nomeMeta(m))}${m.n && m.tipo !== 'pontos' ? ` <b>${m.n}</b>` : m.tipo === 'pontos' ? ` <b>${fmt(m.n)}</b>` : ''}</span></div>`).join('')}</div>
      <p class="rot">Jogadas: <b>${F.jogadas}</b></p>
      ${(primeiraDaRegiao || novidade) ? `<p class="dica">💡 ${esc(reg.dica)}</p>` : ''}
      <div class="acoes"><button class="botao laranja grande" id="b-jogar">Jogar</button><button class="botao secundario" id="b-volta">Voltar</button></div>
    </div>`);
  m.dataset.fechavel = '1';
  $('b-volta').onclick = fechaModal;
  $('b-jogar').onclick = () => { prog.visto['r' + F.regiao] = 1; salva(); fechaModal(); comeca(n, desafioDia); };
}
function comeca(n, desafioDia) {
  F.numero = n; F.desafioDia = desafioDia || null;
  fim = false; ocupado = false; selec = null; impulsoAtivo = null; efeitos.length = textos.length = particulas.length = raios.length = 0;
  const reg = T.REGIOES[F.regiao];
  document.documentElement.style.setProperty('--fundo1', reg.fundo[0]); document.documentElement.style.setProperty('--fundo2', reg.fundo[1]);
  $('nome-fase').textContent = desafioDia ? 'Desafio do dia' : n > T.TOTAL ? `Sem fim · ${n - T.TOTAL}` : `Fase ${n}`;
  $('regiao-fase').textContent = reg.nome;
  mostra('tela-jogo');
  iniciaEstado(); montaHud(); atualizaImpulsos(); medidas(); agendaDica();
  // as metas e os botões já estão na tela: mede de novo no próximo quadro (fontes e emojis podem mudar a altura)
  requestAnimationFrame(() => { if (F && G && !$('tela-jogo').hidden) medidas(); });
  if (RAPIDO) assentaTudo();
}
addEventListener('resize', () => { if (F && G && !$('tela-jogo').hidden) medidas(); });
// o tabuleiro acompanha o espaço que sobra entre as metas e os botões (Pá, Troca livre, +5 jogadas)
if (window.ResizeObserver) { let rq = 0, ult = ''; new ResizeObserver(() => { cancelAnimationFrame(rq); rq = requestAnimationFrame(() => { const r = $('palco').getBoundingClientRect(), k = Math.round(r.width) + 'x' + Math.round(r.height); if (k === ult) return; ult = k; if (F && G && !$('tela-jogo').hidden) medidas(); }); }).observe($('palco')); }
$('b-sair').onclick = () => {
  if (fim) return voltaTrilha();
  const m = modal(`<div class="jan-corpo"><h2>Sair da fase?</h2><p>O progresso desta tentativa será perdido.</p><div class="acoes"><button class="botao laranja" id="b-s1">Sair</button><button class="botao secundario" id="b-s2">Continuar jogando</button></div></div>`);
  m.dataset.fechavel = '1'; $('b-s1').onclick = () => { fechaModal(); voltaTrilha(); }; $('b-s2').onclick = fechaModal;
};
function voltaTrilha() { G = null; mostra('tela-trilha'); desenhaTrilha(true); }

// cada partida vai para o painel da equipe (como nos outros jogos do Atlas)
async function registraPartida(venceu) {
  try {
    const j = jogadorAtual(), n = F.numero, pts = Math.max(0, Math.round(G?.pontos || 0));
    const {fs, db} = await fire();
    const reg = {nome: (j?.apelido || 'Sem nome').slice(0, 30), turma: (j ? (j.turma ? `${j.turma} – ${j.escola}` : j.escola || '') : '').slice(0, 30),
      fase: Math.min(9999, n || 0), pontos: Math.min(500000, pts), estrelas: venceu ? estrelasDe(pts) : 0, venceu, desafio: !!F.desafioDia,
      tempo: Math.max(1, Math.min(35999, Math.round((Date.now() - (G?.inicio || Date.now())) / 1000))), data: fs.serverTimestamp()};
    const r = window.AtlasConta?.registro?.() || {};
    if (r.uid && r.jogador) { reg.uid = r.uid; reg.jogador = r.jogador; }
    await fs.addDoc(fs.collection(db, 'ranking_trilha'), reg);
  } catch (e) { console.warn('partida não registrada', e); }
}
function cartaoProximo() { // próximo cartão que ainda não foi ganho
  return ORDEM_CARTOES.find(id => !prog.cartoes.includes(id));
}
function telaVitoria() {
  const n = F.numero, pts = G.pontos, e = estrelasDe(pts);
  let cartao = null, novoRec = false, ganhou = [];
  registraPartida(true);
  if (F.desafioDia) {
    const d = F.desafioDia, ja = prog.diario[d];
    if (!ja) {
      const ontem = new Date(Date.parse(d) - 864e5).toISOString().slice(0, 10);
      prog.seq = prog.ultimoDia === ontem ? (prog.seq || 0) + 1 : 1; prog.ultimoDia = d;
      prog.impulsos.pa++; prog.impulsos.troca++; ganhou.push('1 Pá', '1 Mão da Lontrilha');
      if (prog.seq % 3 === 0) { prog.impulsos.mochila++; ganhou.push('1 Mochila (3 dias seguidos!)'); }
      const id = cartaoProximo(); if (id != null) { prog.cartoes.push(id); cartao = CARTOES[id]; }
    }
    prog.diario[d] = Math.max(prog.diario[d] || 0, pts);
  } else {
    const ant = prog.fases[n] || {e: 0, p: 0};
    const primeira = !ant.e;
    if (pts > ant.p) novoRec = ant.p > 0;
    prog.fases[n] = {e: Math.max(ant.e, e), p: Math.max(ant.p, pts)};
    if (primeira && n <= T.TOTAL) { const id = ORDEM_CARTOES[n - 1]; if (id != null && !prog.cartoes.includes(id)) { prog.cartoes.push(id); cartao = CARTOES[id]; } }
    if (primeira && n > T.TOTAL && (n - T.TOTAL) % 5 === 0) { const id = cartaoProximo(); if (id != null) { prog.cartoes.push(id); cartao = CARTOES[id]; } }
    if (e === 3 && ant.e < 3) { const k = ['pa', 'troca', 'pa'][n % 3]; prog.impulsos[k]++; ganhou.push(k === 'pa' ? '1 Pá' : '1 Mão da Lontrilha'); }
    if (primeira && n % T.POR_REGIAO === 0) { prog.impulsos.mochila++; ganhou.push('1 Mochila (região completa!)'); }
  }
  // baú de estrelas: a cada 15 estrelas, um impulso
  const baus = Math.floor(estrelasTotal() / 15);
  if (baus > (prog.baus || 0)) { for (let k = prog.baus || 0; k < baus; k++) { const q = ['pa', 'troca', 'mochila'][k % 3]; prog.impulsos[q]++; ganhou.push(`Baú de estrelas: 1 ${IMPULSOS[q].nome}`); } prog.baus = baus; }
  salva();
  // ranking geral
  if (!F.desafioDia && jogadorAtual() && window.AtlasRecordes && prog.fases[n].p === pts) window.AtlasRecordes.salvar('trilha', 'geral', pontuacaoTrilha()).catch(() => {});
  som('vitoria');
  const m = modal(`
    <div class="jan-cab" style="--c:${T.REGIOES[F.regiao].cor}"><small>${F.desafioDia ? 'Desafio do dia' : esc(T.REGIOES[F.regiao].nome)}</small><h2>${F.desafioDia ? 'Desafio vencido!' : 'Fase completa!'}</h2></div>
    <div class="jan-corpo centro">
      <div class="estrelas">${[1, 2, 3].map(i => `<span class="${i <= e ? 'on' : ''}" style="animation-delay:${i * .25}s">★</span>`).join('')}</div>
      <p class="pontos-fim">${fmt(pts)} pontos${novoRec ? ' · <b>novo recorde!</b>' : ''}</p>
      ${F.desafioDia && prog.seq > 1 ? `<p class="seq">🔥 ${prog.seq} dias seguidos</p>` : ''}
      ${ganhou.length ? `<p class="ganhou">Você ganhou: <b>${ganhou.join(' · ')}</b></p>` : ''}
      ${cartao ? `<p class="rot">Novo cartão do Atlas!</p>${htmlCartao(cartao)}` : ''}
      ${!jogadorAtual() && window.AtlasConta ? '<p class="aviso">Entre com seu nome em "Quem está jogando?" para aparecer no ranking.</p>' : ''}
      <div class="acoes">
        ${F.desafioDia ? '' : `<button class="botao laranja grande" id="b-prox">Próxima fase</button>`}
        <button class="botao secundario" id="b-rep">Jogar de novo</button>
        <button class="botao secundario" id="b-tri">Trilha</button>
      </div>
    </div>`, 'vitoria');
  m.dataset.fechavel = '0';
  setTimeout(() => m.querySelectorAll('.estrelas span.on').forEach((s, i) => setTimeout(() => som('estrela', i), i * 250)), 100);
  if ($('b-prox')) $('b-prox').onclick = () => { fechaModal(); voltaTrilha(); abreFase(n + 1); };
  $('b-rep').onclick = () => { fechaModal(); abreFase(n, F.desafioDia); };
  $('b-tri').onclick = () => { fechaModal(); voltaTrilha(); };
}
function telaDerrota() {
  registraPartida(false);
  const falta = F.metas.map(m => ({m, i: metaInfo(m)})).filter(x => !x.i.ok);
  const podeMochila = (prog.impulsos.mochila || 0) > 0 && !G.usouMochila;
  const reg = T.REGIOES[F.regiao];
  const m = modal(`
    <div class="jan-cab perdeu"><small>${esc(reg.nome)}</small><h2>Acabaram as jogadas</h2></div>
    <div class="jan-corpo centro">
      ${guia(reg.guia, 'Faltou pouco! ' + falta.map(x => `${esc(nomeMeta(x.m))}: falta${x.i.resta > 1 ? 'm' : ''} <b>${x.m.tipo === 'pontos' ? fmt(x.m.n - G.pontos) : x.i.resta}</b>`).join('. ') + '.')}
      <div class="acoes">
        ${podeMochila ? `<button class="botao laranja grande" id="b-moc">Usar Mochila: +5 jogadas (${prog.impulsos.mochila})</button>` : ''}
        <button class="botao ${podeMochila ? 'secundario' : 'laranja grande'}" id="b-rep">Tentar de novo</button>
        <button class="botao secundario" id="b-tri">Trilha</button>
      </div>
    </div>`, 'derrota');
  m.dataset.fechavel = '0';
  if ($('b-moc')) $('b-moc').onclick = () => { usaImpulso('mochila'); G.usouMochila = true; G.jogadas += 5; fechaModal(); atualizaHud(); ocupado = false; agendaDica(); };
  $('b-rep').onclick = () => { fechaModal(); abreFase(F.numero, F.desafioDia); };
  $('b-tri').onclick = () => { fechaModal(); voltaTrilha(); };
}

/* ---------- cartões do Atlas ---------- */
function linkPagina(c) { const p = String(c.pagina || '').match(/\d+/); return p ? `../#pagina-${p[0]}` : '../'; }
function htmlCartao(c) {
  return `<div class="cartao-atlas">
    <div class="ca-cab"><span>${esc(c.tema)}</span><small>Atlas Macacu · p. ${esc(c.pagina)}</small></div>
    ${c.imagem ? `<img src="../palavras/${esc(c.imagem)}" alt="" loading="lazy">` : ''}
    <h3>${esc(c.palavra)}</h3><p>${esc(c.cartao)}</p>
    <a class="botao secundario" href="${linkPagina(c)}" target="_blank" rel="noopener">Ler no Atlas</a>
  </div>`;
}
function abreAlbum(filtro = '') {
  const temas = [...new Set(CARTOES.map(c => c.tema))];
  const lista = CARTOES.filter(c => !filtro || c.tema === filtro);
  const m = modal(`
    <div class="jan-cab"><small>${prog.cartoes.length} de ${CARTOES.length} cartões</small><h2>Álbum do Atlas</h2></div>
    <div class="jan-corpo">
      <p class="aviso">Cada fase vencida pela primeira vez dá um cartão com o conteúdo do Atlas Macacu. O Desafio do dia também dá cartões.</p>
      <div class="filtros"><button data-f="" aria-pressed="${!filtro}">Todos</button>${temas.map(t => `<button data-f="${esc(t)}" aria-pressed="${filtro === t}">${esc(t)}</button>`).join('')}</div>
      <div class="album">${lista.map(c => prog.cartoes.includes(c.id)
        ? `<button class="figura" data-c="${c.id}">${c.imagem ? `<img src="../palavras/${esc(c.imagem)}" alt="" loading="lazy">` : `<span class="sem-img">${esc(c.palavra[0])}</span>`}<b>${esc(c.palavra)}</b></button>`
        : `<div class="figura trancada"><span class="sem-img">?</span><b>${esc(c.tema)}</b></div>`).join('')}</div>
      <div class="acoes"><button class="botao laranja" id="b-fecha">Fechar</button></div>
    </div>`, 'larga');
  m.dataset.fechavel = '1';
  m.querySelectorAll('[data-f]').forEach(b => b.onclick = () => abreAlbum(b.dataset.f));
  m.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
    const c = CARTOES[+b.dataset.c];
    const mm = modal(`<div class="jan-corpo">${htmlCartao(c)}<div class="acoes"><button class="botao laranja" id="b-alb">Voltar ao álbum</button></div></div>`);
    mm.dataset.fechavel = '1'; $('b-alb').onclick = () => abreAlbum(filtro);
  });
  $('b-fecha').onclick = fechaModal;
}

/* ---------- trilha (mapa das fases) ---------- */
function desenhaTrilha(rolar) {
  const atual = faseAtual(), mx = Math.max(atual, T.TOTAL);
  $('st-estrelas').textContent = estrelasTotal();
  $('st-cartoes').textContent = `${prog.cartoes.length}/${CARTOES.length}`;
  $('st-seq').textContent = prog.seq && (prog.ultimoDia === hoje() || prog.ultimoDia === new Date(Date.parse(hoje()) - 864e5).toISOString().slice(0, 10)) ? prog.seq : 0;
  $('b-som').textContent = prog.som ? '🔊' : '🔇';
  const et = estrelasTotal(); $('st-bau').textContent = 15 - (et % 15);
  const d = hoje(), feito = prog.diario[d];
  $('b-desafio').innerHTML = feito ? `✔ Desafio do dia vencido <small>volte amanhã</small>` : `⚡ Desafio do dia <small>vale cartão e impulsos</small>`;
  $('b-desafio').classList.toggle('feito', !!feito);
  let html = '';
  const ate = Math.max(T.TOTAL, atual + 5);
  for (let ri = 0; ri < T.REGIOES.length; ri++) {
    const reg = T.REGIOES[ri], ini = ri * T.POR_REGIAO + 1, fimR = ini + T.POR_REGIAO - 1;
    const est = Array.from({length: T.POR_REGIAO}, (_, i) => prog.fases[ini + i]?.e || 0).reduce((a, b) => a + b, 0);
    const aberta = ini <= atual;
    html += `<section class="regiao ${aberta ? '' : 'fechada'}" style="--c:${reg.cor};--f1:${reg.fundo[0]};--f2:${reg.fundo[1]}">
      <header><img src="${IMG(reg.guia)}" alt=""><div><small>Região ${ri + 1} · ${esc(reg.tema)}</small><h3>${esc(reg.nome)}</h3><span>★ ${est} / ${T.POR_REGIAO * 3}</span></div></header>
      <div class="caminho">${Array.from({length: T.POR_REGIAO}, (_, i) => noFase(ini + i, atual, i)).join('')}</div></section>`;
  }
  html += `<section class="regiao ${atual > T.TOTAL ? '' : 'fechada'}" style="--c:#de824c;--f1:#2a3a30;--f2:#0f1913">
    <header><img src="${IMG('lontrilha')}" alt=""><div><small>Depois da fase ${T.TOTAL}</small><h3>Expedição sem fim</h3><span>Fases novas para sempre, cada vez mais difíceis</span></div></header>
    <div class="caminho">${atual > T.TOTAL ? Array.from({length: Math.max(6, atual - T.TOTAL + 3)}, (_, i) => noFase(T.TOTAL + 1 + i, atual, i)).join('') : '<p class="trancado">Complete a fase 120 para abrir.</p>'}</div></section>`;
  $('trilha').innerHTML = html;
  $('trilha').querySelectorAll('[data-n]').forEach(b => b.onclick = () => abreFase(+b.dataset.n));
  if (rolar !== false) { const el = $('trilha').querySelector('.no.atual'); if (el) setTimeout(() => el.scrollIntoView({block: 'center', behavior: rolar === true ? 'smooth' : 'auto'}), 60); }
}
function noFase(n, atual, i) {
  const f = prog.fases[n], aberta = n <= atual, x = 50 + Math.sin(i * 0.9) * 30;
  const e = f?.e || 0;
  return `<div class="passo" style="--x:${x}%"><button class="no ${n === atual ? 'atual' : ''} ${aberta ? '' : 'trancada'} ${e ? 'feita' : ''}" ${aberta ? `data-n="${n}"` : 'disabled'}>
    <b>${n > T.TOTAL ? '∞' + (n - T.TOTAL) : n}</b><span class="est">${aberta ? [1, 2, 3].map(k => `<i class="${k <= e ? 'on' : ''}">★</i>`).join('') : '🔒'}</span></button></div>`;
}

/* ---------- botões da trilha ---------- */
$('b-desafio').onclick = () => { const d = hoje(); if (prog.diario[d]) { modal(`<div class="jan-corpo centro"><h2>Desafio de hoje vencido!</h2><p>Sua pontuação: <b>${fmt(prog.diario[d])}</b>. Você pode jogar de novo para tentar mais pontos, mas o prêmio é só uma vez por dia.</p><p class="seq">🔥 ${prog.seq || 1} dia(s) seguidos</p><div class="acoes"><button class="botao laranja" id="b-dj">Jogar de novo</button><button class="botao secundario" id="b-df">Fechar</button></div></div>`).dataset.fechavel = '1'; $('b-dj').onclick = () => abreFase(0, d); $('b-df').onclick = fechaModal; } else abreFase(0, d); };
$('b-album').onclick = () => abreAlbum();
$('b-som').onclick = () => { prog.som = !prog.som; salva(); $('b-som').textContent = prog.som ? '🔊' : '🔇'; };
$('b-ranking').onclick = () => {
  const m = modal(`<div class="jan-cab"><small>Soma dos recordes de todas as fases</small><h2>Ranking</h2></div><div class="jan-corpo"><div class="caixa ranking-caixa" data-recordes="trilha"></div>
  ${jogadorAtual() ? `<p class="aviso">Sua pontuação na trilha: <b>${fmt(pontuacaoTrilha())}</b></p>` : '<p class="aviso">Para aparecer no ranking, jogue com login em "Quem está jogando?".</p>'}<div class="acoes"><button class="botao laranja" id="b-rf">Fechar</button></div></div>`, 'larga');
  m.dataset.fechavel = '1'; $('b-rf').onclick = fechaModal;
  if (window.AtlasRecordes) window.AtlasRecordes.mostra(); else m.querySelector('.ranking-caixa').innerHTML = '<p class="vazio">Ranking indisponível no momento.</p>';
};
$('b-ajuda').onclick = () => {
  const m = modal(`<div class="jan-cab"><small>Trilha das Esferas</small><h2>Como jogar</h2></div><div class="jan-corpo">
    <ol class="regras">
      <li>Arraste uma peça para a vizinha (ou toque nas duas) para trocar de lugar. Forme linhas de <b>3 peças iguais</b>.</li>
      <li>Cumpra os <b>objetivos</b> da fase antes que as jogadas acabem. Quanto mais pontos, mais estrelas.</li>
      <li>Vença fases para avançar pela trilha de Cachoeiras de Macacu e ganhar <b>cartões do Atlas</b>.</li>
    </ol>
    <p class="rot">Peças especiais</p>
    <div class="esp-lista">
      <div><canvas class="ic" data-peca="0"></canvas><span><b>Correnteza</b> · 4 em linha. Limpa a linha inteira.</span></div>
      <div><canvas class="ic" data-peca="2"></canvas><span><b>Cachoeira</b> · combinação em L ou T. Explode as casas em volta.</span></div>
      <div><img src="${IMG('lontrilha')}" alt=""><span><b>Lontrilha</b> · 5 em linha. Troque com uma peça e todas daquela cor somem.</span></div>
    </div>
    <p class="aviso">Troque duas peças especiais entre si para um efeito ainda maior.</p>
    <p class="rot">Impulsos</p>
    <ul class="regras"><li><b>Pá</b>: tira qualquer peça ou obstáculo.</li><li><b>Mão da Lontrilha</b>: troca duas peças sem precisar formar combinação.</li><li><b>Mochila</b>: +5 jogadas quando elas acabarem.</li></ul>
    <p class="aviso">Ganhe impulsos com 3 estrelas, completando regiões, no Desafio do dia e no Baú de estrelas (a cada 15 estrelas).</p>
    <div class="acoes"><button class="botao laranja" id="b-af">Entendi</button></div></div>`, 'larga');
  m.dataset.fechavel = '1'; $('b-af').onclick = fechaModal;
  // desenha os exemplos de especiais
  m.querySelectorAll('.esp-lista canvas').forEach((c, i) => { const g = c.getContext('2d'); if (i === 0) g.drawImage(especialSprite('h', 64), 0, 0, 64, 64); if (i === 1) g.drawImage(especialSprite('b', 64), 0, 0, 64, 64); });
};

/* ---------- início ---------- */
lontraImg = new Image(); lontraImg.src = IMG('lontrilha'); lontraImg.onload = () => { for (const k in SPR) if (k.startsWith('lontra')) delete SPR[k]; };
carregaLocal();
desenhaTrilha();
requestAnimationFrame(quadro);
if (!prog.visto.ajuda) { prog.visto.ajuda = 1; salva(); setTimeout(() => $('b-ajuda').click(), 400); }

// simulação para calibrar as jogadas: um robô joga com jogadas infinitas e conta quantas usou
function forca(m) { // tamanho da maior linha que a troca forma (heurística do robô)
  const [a, b] = m, pa = G.g[a[0]][a[1]], pb = G.g[b[0]][b[1]];
  if (pa.s === 'L' || pb.s === 'L' || (pa.s && pb.s)) return 9;
  G.g[a[0]][a[1]] = pb; G.g[b[0]][b[1]] = pa;
  let best = 0;
  for (const [r, c] of [a, b]) { const p = G.g[r][c]; if (!comb(p)) continue; let h = 1, v = 1;
    for (let k = c - 1; k >= 0 && comb(G.g[r][k]) && G.g[r][k].t === p.t; k--) h++; for (let k = c + 1; k < F.C && comb(G.g[r][k]) && G.g[r][k].t === p.t; k++) h++;
    for (let k = r - 1; k >= 0 && comb(G.g[k][c]) && G.g[k][c].t === p.t; k--) v++; for (let k = r + 1; k < F.L && comb(G.g[k][c]) && G.g[k][c].t === p.t; k++) v++;
    best = Math.max(best, h >= 3 && v >= 3 ? 7 : Math.max(h, v)); }
  G.g[a[0]][a[1]] = pa; G.g[b[0]][b[1]] = pb;
  // prefere jogar perto das metas (lama, bloqueios, mudas) e mais embaixo
  let alvo = 0; for (const [r, c] of [a, b]) { if (G.lama[r][c]) alvo += 1.5; for (const [dr, dc] of [[0,1],[1,0],[0,-1],[-1,0]]) if (dentro(r + dr, c + dc) && G.bl[r + dr][c + dc]) alvo += 1.2; if (G.g[r][c]?.muda) alvo += 1; for (let k = 0; k < r; k++) if (G.g[k][c]?.muda) alvo += 2.5; }
  return best + alvo + a[0] * 0.05;
}
async function simula(n, vezes = 20, esperto = 0.7, semente, fabrica) {
  SIM = true; const res = [], rapidoAntes = RAPIDO; RAPIDO = true;
  for (let k = 0; k < vezes; k++) {
    F = fabrica ? fabrica() : T.gerar(n, semente); F.numero = n; F.jogadas = 999; fim = false; ocupado = false; iniciaEstado(); assentaTudo();
    let usadas = 0;
    while (!G.simFim && usadas < 200) {
      const ms = acharJogada(true); if (!ms.length) { await embaralha(); continue; }
      let m;
      if (Math.random() < esperto) { let bv = -1; for (const x of ms) { const v = forca(x) + Math.random() * .5; if (v > bv) { bv = v; m = x; } } }
      else m = ms[Math.floor(Math.random() * ms.length)];
      await trocar(m[0], m[1]); usadas++;
    }
    res.push(usadas);
  }
  SIM = false; G = null; RAPIDO = rapidoAntes;
  res.sort((a, b) => a - b);
  return res;
}
// para testes automáticos
window.__trilha = {simula, get F() { return F; }, get G() { return G; }, abreFase, comeca, trocar, acharJogada, metasCompletas, get ocupado() { return ocupado; }, get fim() { return fim; }, prog: () => prog};
})();
