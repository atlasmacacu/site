// ===== Brincando e Aprendendo em Macacu · peças comuns a todos os jogos =====
// voz (narração), sons, personagens animados, figurinhas, confete e arrastar-e-soltar.
export const $ = s => document.querySelector(s);
export const el = (tag, attrs = {}, html = "") => { const e = document.createElement(tag); for (const k in attrs) (k === "class" ? e.className = attrs[k] : e.setAttribute(k, attrs[k])); if (html) e.innerHTML = html; return e; };
export const sorteia = l => l[Math.floor(Math.random() * l.length)];
export const embaralha = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const espera = ms => new Promise(r => setTimeout(r, ms));
const RAIZ = new URL("../../", import.meta.url).href;   // raiz do site
export const IMG = RAIZ + "expedicao/img/";

/* ---------- ícones (SVG simples, traço grosso) ---------- */
export const ICONE = {
  casa: '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',
  voltar: '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4 7 12l8 8"/></svg>',
  som: '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="#3b2a1e"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>',
  mudo: '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="#3b2a1e"/><path d="m17 9 5 6M22 9l-5 6"/></svg>',
  repetir: '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="#3b2a1e"/><path d="M16 9a4 4 0 0 1 0 6"/></svg>',
  estrela: '<svg viewBox="0 0 24 24"><path d="m12 2 3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6z" fill="#ffc93c" stroke="#d89c12" stroke-width="1.4" stroke-linejoin="round"/></svg>',
  album: '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2.4" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3" fill="#ffe9c2"/><path d="M12 4v16"/><circle cx="7.5" cy="10" r="2.2" fill="#ff7aa8" stroke="none"/><circle cx="16.5" cy="10" r="2.2" fill="#4fa6e0" stroke="none"/><path d="M5.5 15h4M14.5 15h4"/></svg>',
  ouvido: '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 11 3.3c-1 1.5-2.5 2-2.5 4a3 3 0 0 1-5.6 1.5"/><path d="M9.5 9.5a2.5 2.5 0 0 1 5 0c0 1.2-1 1.7-1.5 2.4"/></svg>',
  ok: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7"/></svg>',
  imprimir: '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2.2" stroke-linejoin="round"><path d="M7 8V3h10v5"/><rect x="3" y="8" width="18" height="9" rx="2" fill="#ffe9c2"/><path d="M7 14h10v7H7z" fill="#fff"/></svg>',
  borracha: '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2.2" stroke-linejoin="round"><path d="m14 4 6 6-9 9H6l-3-3z" fill="#ff9fc0"/><path d="M9 9l6 6M6 19h14"/></svg>'
};

/* ---------- narração ---------- */
// Enquanto a narração oficial (gravada) não fica pronta, a fala dos personagens aparece só escrita,
// numa faixa logo abaixo do título, que nunca cobre o jogo. Ela pode ser desligada no menu inicial.
const PREF = "brincando_pref";
export const pref = (() => { try { return JSON.parse(localStorage.getItem(PREF) || "{}"); } catch { return {}; } })();
export const guardaPref = () => { try { localStorage.setItem(PREF, JSON.stringify(pref)); } catch {} };
let ultimaFala = "";
export function fala(texto, { mostrar = true, depois } = {}) {
  ultimaFala = texto;
  if (mostrar) legenda(texto);
  // tempo de leitura (um adulto lê para a criança): curto, para o jogo não ficar parado
  depois && setTimeout(depois, pref.semTexto ? 500 : Math.min(4200, 900 + texto.length * 28));
}
export const repete = () => ultimaFala && legenda(ultimaFala);
export const calaBoca = () => {};
function legenda(texto) {
  const b = $("#faixa"); if (!b) return;
  const sp = b.querySelector(".txt"); sp.textContent = texto;
  b.classList.remove("nova"); void b.offsetWidth; b.classList.add("nova");
}
export function narracaoLigada(on) { pref.semTexto = !on; guardaPref(); document.body.classList.toggle("sem-faixa", !on); }

/* ---------- sons (feitos no próprio aparelho, sem baixar nada) ---------- */
let AC = null, mestre = null;
export function audio() {
  if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); mestre = AC.createGain(); mestre.gain.value = 0.8; mestre.connect(AC.destination); } catch { return null; } }
  if (AC.state === "suspended") AC.resume();
  return AC;
}
export const saida = () => (audio(), mestre);
function tom(freq, ini, dur, { tipo = "sine", vol = 0.25, ate = null, ataque = 0.01 } = {}) {
  const ac = audio(); if (!ac || pref.semSom) return;
  const t = ac.currentTime + ini, o = ac.createOscillator(), g = ac.createGain();
  o.type = tipo; o.frequency.setValueAtTime(freq, t); if (ate) o.frequency.exponentialRampToValueAtTime(ate, t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + ataque); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  o.connect(g).connect(mestre); o.start(t); o.stop(t + dur + 0.05);
}
export const efeito = {
  pega() { tom(520, 0, 0.12, { ate: 780, vol: 0.18 }); },
  acerto() { tom(660, 0, 0.14, { vol: 0.22 }); tom(880, 0.09, 0.2, { vol: 0.22 }); },
  ops() { tom(330, 0, 0.18, { tipo: "triangle", ate: 250, vol: 0.2 }); tom(300, 0.16, 0.22, { tipo: "triangle", ate: 220, vol: 0.18 }); },
  conta(n) { tom(500 + n * 60, 0, 0.16, { tipo: "triangle", vol: 0.22 }); },
  estrela() { [784, 988, 1175, 1568].forEach((f, i) => tom(f, i * 0.08, 0.3, { vol: 0.16 })); },
  festa() { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tom(f, i * 0.11, 0.26, { tipo: "triangle", vol: 0.2 })); },
  pinta() { tom(380 + Math.random() * 200, 0, 0.16, { ate: 900, vol: 0.12 }); }
};

/* ---------- personagens fofos (as mesmas folhas de quadros do Não me Toque!) ---------- */
export const NMT = new URL("../../naometoque/img/", import.meta.url).href;
const TEMA = { lontrilha: "lontra", hidrosfera: "hidro", atmosfera: "atmo", litosfera: "lito", pirosfera: "piro", biosfera: "bio" };
const QUADROS = { parado: 6, festa: 6, erro: 4 }, QLONTRA = QUADROS;
const DUR = { parado: .95, festa: .75, erro: .6 };
export const spriteHTML = (nome, anim = "parado") => { const t = TEMA[nome] || nome, n = (t === "lontra" ? QLONTRA : QUADROS)[anim]; return `<i class="sp" style="--n:${n};--d:${DUR[anim]}s;background-image:url(${NMT}${t}-${anim}.webp?v=2)"></i>`; };
// põe um personagem dentro de "caixa" e devolve { anim("festa" | "erro", vezes) }; volta sozinho para "parado"
export function boneco(caixa, nome, _ = "parado") {
  const t = TEMA[nome] || nome; let tm = 0;
  const poe = (anim, uma) => { caixa.innerHTML = spriteHTML(t, anim); const e = caixa.firstChild; e.style.width = "100%"; e.style.height = "100%"; if (uma) e.classList.add("uma"); };
  poe("parado");
  return {
    anim(a, vezes = 1) { a = a === "comemora" || a === "poder" ? "festa" : a === "dano" ? "erro" : a === "acena" ? "festa" : a; if (!QUADROS[a]) return; clearTimeout(tm); poe(a); tm = setTimeout(() => poe("parado"), DUR[a] * 1000 * Math.max(1, vezes)); },
    fixa(a) { poe(a); }, parar() { clearTimeout(tm); }
  };
}
// carrega antes as folhas, para não piscar
export function preCarrega(nomes) { for (const n of nomes) for (const a of ["parado", "festa", "erro"]) { const i = new Image(); i.src = `${NMT}${TEMA[n] || n}-${a}.webp?v=2`; } }

/* ---------- topo e faixa de narração (montados por todos os jogos) ---------- */
export function montaTela({ titulo = "", voltar = "index.html", aoVoltar } = {}) {
  const topo = el("div", { class: "topo" });
  const bv = el("button", { class: "redondo", type: "button", "aria-label": "Voltar" }, ICONE.voltar);
  bv.onclick = () => { if (aoVoltar && aoVoltar() === false) return; location.href = voltar; };
  const tt = el("div", { class: "titulo" }); tt.textContent = titulo;
  const bs = el("button", { class: "redondo", type: "button", "aria-label": "Ligar ou desligar o som" }, pref.semSom ? ICONE.mudo : ICONE.som);
  bs.onclick = () => { pref.semSom = !pref.semSom; guardaPref(); bs.innerHTML = pref.semSom ? ICONE.mudo : ICONE.som; };
  topo.append(bv, tt, bs); document.body.append(topo);
  const faixa = el("div", { class: "faixa", id: "faixa", "aria-live": "polite" });
  faixa.innerHTML = '<div class="mini" aria-hidden="true"></div><span class="txt"></span>';
  document.body.append(faixa);
  document.body.classList.toggle("sem-faixa", !!pref.semTexto);
  const L = boneco(faixa.querySelector(".mini"), "lontrilha"); preCarrega(["lontrilha"]);
  document.addEventListener("pointerdown", audio, { once: true });
  // tela nova no palco: volta para o topo (sem isso a rolagem da tela anterior continuava)
  const pal = document.getElementById("palco");
  if (pal) new MutationObserver(ms => { if (ms.some(m => [...m.removedNodes].some(n => n.nodeType === 1))) pal.scrollTop = 0; agendaEncaixe(); }).observe(pal, { childList: true, subtree: true });
  if (pal) { addEventListener("resize", agendaEncaixe); agendaEncaixe(); }
  return { titulo: t => (tt.textContent = t), lontrilha: L };
}
// celular deitado (tela baixa): se o jogo não cabe na altura, diminui tudo um pouco para caber sem rolar
let encaixeT = 0, encaixando = false;
function agendaEncaixe() { clearTimeout(encaixeT); encaixeT = setTimeout(encaixa, 80); }
function encaixa() {
  const pal = document.getElementById("palco"); if (!pal || encaixando) return;
  encaixando = true;
  const filhos = [...pal.children];
  filhos.forEach(f => (f.style.zoom = ""));
  const baixa = innerHeight < 520 && innerWidth > innerHeight && !document.body.classList.contains("pintando") && !pal.classList.contains("desenha");
  if (baixa) {
    const cs = getComputedStyle(pal), livre = pal.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    const usado = filhos.reduce((s, f) => { const st = getComputedStyle(f); return s + f.offsetHeight + parseFloat(st.marginTop || 0) * 0 + parseFloat(st.marginBottom || 0) * 0; }, 0) + Math.max(0, filhos.length - 1) * 8;
    if (usado > livre + 4) { const k = Math.max(.72, livre / usado); filhos.forEach(f => (f.style.zoom = k.toFixed(3))); }
  }
  setTimeout(() => (encaixando = false), 0);
}
let falandoCb = null;
function falando(s) { falandoCb && falandoCb(s); }
export const aoFalar = cb => (falandoCb = cb);

/* ---------- figurinhas (guardadas neste aparelho e, com a conta ligada, também na conta) ---------- */
const CHAVE_FIG = "brincando_figurinhas";
export const figurinhas = () => { try { return JSON.parse(localStorage.getItem(CHAVE_FIG) || "[]"); } catch { return []; } };
export const guardaFigurinhas = l => { try { localStorage.setItem(CHAVE_FIG, JSON.stringify(l)); } catch {} };
export function ganhaFigurinha(id) {
  const l = figurinhas(); if (l.includes(id)) return false;
  l.push(id); guardaFigurinhas(l); dispatchEvent(new CustomEvent("brincandofig", { detail: id })); return true;
}
// com a conta ligada neste aparelho (login opcional), as figurinhas também vão para a conta
try { if (localStorage.getItem("brincando_conta") === "1") import("./conta-b.js?v=1").then(m => m.iniciar()).catch(() => {}); } catch {}
// mostra a figurinha ganha com festa; devolve uma promessa que termina quando a criança toca em "continuar"
export function mostraPremio(htmlFig, nome, frase) {
  return new Promise(ok => {
    efeito.festa(); confete();
    const p = el("div", { class: "premio", role: "dialog", "aria-label": "Figurinha nova" });
    p.innerHTML = `<div class="cartao"><div class="fig">${htmlFig}</div><h2>${nome}</h2><p>${frase}</p><button type="button" class="grande-btn">Continuar</button></div>`;
    document.body.append(p);
    fala(frase);
    const b = p.querySelector("button"); b.focus();
    b.onclick = () => { p.remove(); ok(); };
  });
}

/* ---------- confete ---------- */
export function confete(n = 90) {
  const cv = el("canvas", { class: "confete" }); document.body.append(cv);
  const W = cv.width = innerWidth, H = cv.height = innerHeight, cx = cv.getContext("2d");
  const cores = ["#ffc93c", "#ff7aa8", "#4fa6e0", "#5bb36a", "#ff9f43", "#9a6bd6"];
  const ps = Array.from({ length: n }, () => ({ x: W / 2 + (Math.random() - .5) * W * .3, y: H * .45, vx: (Math.random() - .5) * 14, vy: -Math.random() * 16 - 6, r: 6 + Math.random() * 8, c: sorteia(cores), a: Math.random() * 6, va: (Math.random() - .5) * .3 }));
  let f = 0;
  (function quadro() {
    cx.clearRect(0, 0, W, H);
    for (const p of ps) { p.vy += .45; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.fillStyle = p.c; cx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); cx.restore(); }
    if (++f < 150) requestAnimationFrame(quadro); else cv.remove();
  })();
}

/* ---------- arrastar e soltar (com alternativa: tocar no item e depois no lugar) ---------- */
// itens: elementos .peca; alvos: elementos que recebem; solta(item, alvo) devolve true se aceitou
const escalaDe = el => { let k = 1, e = el; while (e && e !== document.body) { const z = parseFloat(e.style.zoom); if (z) k *= z; e = e.parentElement; } return k; };
export function arrasta(itens, alvos, solta, { aoPegar } = {}) {
  let escolhido = null;
  const alvoEm = (x, y) => alvos().find(a => { const r = a.getBoundingClientRect(); return x >= r.left - 10 && x <= r.right + 10 && y >= r.top - 10 && y <= r.bottom + 10; });
  const marca = a => alvos().forEach(b => b.classList.toggle("alvo", b === a));
  const larga = () => { escolhido && escolhido.classList.remove("escolhida"); escolhido = null; marca(null); };
  for (const it of itens) {
    it.setAttribute("role", "button"); if (!it.hasAttribute("tabindex")) it.tabIndex = 0;
    let ini = null, movido = false;
    it.addEventListener("pointerdown", e => {
      if (it.dataset.fora) return; e.preventDefault(); audio();
      ini = { x: e.clientX, y: e.clientY }; movido = false; it.setPointerCapture(e.pointerId);
    });
    it.addEventListener("pointermove", e => {
      if (!ini) return; const dx = e.clientX - ini.x, dy = e.clientY - ini.y;
      if (!movido && Math.hypot(dx, dy) > 10) { movido = true; it.classList.add("arrastando"); efeito.pega(); aoPegar && aoPegar(it); }
      if (movido) { const k = escalaDe(it); it.style.transform = `translate(${dx / k}px,${dy / k}px) scale(1.12)`; marca(alvoEm(e.clientX, e.clientY)); }
    });
    const fim = e => {
      if (!ini) return; const foi = movido; ini = null; it.classList.remove("arrastando");
      if (foi) {
        const a = alvoEm(e.clientX, e.clientY); marca(null); it.style.transform = "";
        if (a) solta(it, a); else efeito.ops();
      } else {
        if (escolhido === it) { larga(); return; }
        larga(); escolhido = it; it.classList.add("escolhida"); efeito.pega(); aoPegar && aoPegar(it);
      }
    };
    it.addEventListener("pointerup", fim); it.addEventListener("pointercancel", () => { ini = null; it.classList.remove("arrastando"); it.style.transform = ""; marca(null); });
    it.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); larga(); escolhido = it; it.classList.add("escolhida"); aoPegar && aoPegar(it); const a = alvos()[0]; a && a.focus(); } });
  }
  for (const a of alvos()) {
    a.addEventListener("click", () => { if (escolhido) { const it = escolhido; larga(); solta(it, a); } });
    a.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && escolhido) { e.preventDefault(); const it = escolhido; larga(); solta(it, a); } });
  }
  return { larga };
}
// voo de um elemento até outro (efeito de "guardar na cesta")
export function voa(de, para, ms = 420) {
  const a = de.getBoundingClientRect(), b = para.getBoundingClientRect();
  const c = de.cloneNode(true); c.classList.remove("escolhida");
  Object.assign(c.style, { position: "fixed", left: a.left + "px", top: a.top + "px", width: a.width + "px", height: a.height + "px", margin: 0, zIndex: 80, transition: `transform ${ms}ms cubic-bezier(.4,-.3,.6,1.2), opacity ${ms}ms`, pointerEvents: "none" });
  document.body.append(c);
  requestAnimationFrame(() => { c.style.transform = `translate(${b.left + b.width / 2 - a.left - a.width / 2}px,${b.top + b.height * .35 - a.top - a.height / 2}px) scale(.45)`; c.style.opacity = ".2"; });
  return espera(ms).then(() => c.remove());
}
