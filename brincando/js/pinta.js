// ===== Pinta Macacu =====
// Pintar patrimônios e paisagens de Cachoeiras de Macacu tocando nas partes do desenho. Sem certo ou errado:
// a criança pinta como quiser; a lâmpada mostra as cores de verdade, uma parte por vez.
// O desenho ocupa a tela inteira; as tintas ficam embaixo (celular em pé) ou ao lado (celular deitado).
import { $, el, sorteia, fala, efeito, montaTela, ganhaFigurinha, mostraPremio, ICONE, confete } from "./base.js";
import { PAISAGENS, svgMapa } from "./paisagens.js";
import { DESENHOS } from "./desenhos.js";
import { DESENHOS2, TROCADOS_PINTA, VERSOES, arqDe } from "./desenhos2.js";
import { figura } from "./figuras.js";
import { escolheCor, ARCO, ICO, grao, abrePartilha } from "./partilha.js?v=3";
import { iniciar, aoMudar, usuario, guardaPintura, pinturasDaConta } from "./conta-b.js?v=1";
import * as Gv from "./guarda.js?v=1";

let atual = null;
let antesDeSair = null;   // na pintura: pergunta se quer guardar o que mudou desde o último ✓
const T = montaTela({ titulo: "Pinta Macacu", aoVoltar: () => { if (atual) { if (antesDeSair) antesDeSair().then(ok => ok && sair()); else sair(); return false; } } });
const palco = $("#palco");
const CORES = [
  ["vermelho", "#ef4b3c"], ["laranja", "#ff9f43"], ["amarelo", "#ffd23f"], ["bege", "#f2c58a"], ["verde-claro", "#9ccf5a"], ["verde", "#4e9a3c"], ["verde-escuro", "#2f6b34"],
  ["azul-claro", "#8fd3ff"], ["azul", "#3b8fd6"], ["azul-escuro", "#1f4f8a"], ["roxo", "#9a6bd6"], ["rosa", "#ff7aa8"], ["marrom", "#8a5a32"], ["marrom-claro", "#c68b59"],
  ["cinza", "#9aa3ad"], ["preto", "#3b3f46"], ["branco", "#ffffff"]
];
const REPETIDAS = new Set(["colegio", "setequedas", "casarao"]);   // já estão entre os desenhos da equipe
const TODOS = DESENHOS2.map(d => ({ ...d, fig: "p-" + d.id }));   // só os desenhos da equipe (as primeiras versões em SVG saíram)
const PV = "brincando_pinta_versao";
let versao = (() => { try { return localStorage.getItem(PV) || "fofinho"; } catch { return "fofinho"; } })();
const chave = P => P.id + ":" + versao;
const GUARDA = "brincando_pinturas";
// no localStorage fica só o índice leve (miniatura e data); a lista de toques de cada pintura fica na gaveta grande (guarda.js)
const pinturas = () => { try { return JSON.parse(localStorage.getItem(GUARDA) || "{}"); } catch { return {}; } };
const gravaIndice = p => { try { localStorage.setItem(GUARDA, JSON.stringify(p)); return true; } catch { return false; } };
// pinturas antigas guardavam os toques no localStorage: passam para a gaveta grande (e liberam espaço)
(async () => { const p = pinturas(); let mudou = false; for (const [k, d] of Object.entries(p)) if (d && Array.isArray(d.t)) { if (await Gv.poe("p:" + k, { t: d.t, at: d.at || Date.now() })) { delete d.t; mudou = true; } } if (mudou) gravaIndice(p); })();
const guarda = (id, mapa) => { const p = pinturas(); p[id] = mapa; try { localStorage.setItem(GUARDA, JSON.stringify(p)); } catch {} };
const svgDe = async P => P.mapa ? await svgMapa() : P.svg;

function aplica(svgEl, mapa, verdade = false) {
  svgEl.querySelectorAll("[data-r]").forEach(p => { const c = verdade ? p.dataset.cor : mapa[p.dataset.r]; if (!c) return; if (p.dataset.traco) p.setAttribute("stroke", c); else p.setAttribute("fill", c); });
}

// ---------- tintas: as cores prontas, a borracha e a grade com todas as cores ----------
function montaPaleta(pal, usa) {
  const marca = b => pal.querySelectorAll("button:not(.ferr)").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-checked", x === b); });
  const botao = (nome, hex) => {
    const b = el("button", { type: "button", role: "radio", "aria-label": nome, style: `background:${hex}` });
    b.onclick = () => { usa(hex); marca(b); efeito.pega(); };
    return b;
  };
  CORES.forEach(([nome, hex], i) => { const b = botao(nome.replace("-", " "), hex); if (i === 2) b.classList.add("on"); pal.append(b); });
  // a cor que a criança escolheu na grade aparece aqui, logo antes do arco-íris
  let livre = null;
  const arco = el("button", { type: "button", class: "cor-livre", "aria-label": "Mais cores", title: "Mais cores" }, ARCO);
  arco.onclick = async () => {
    const c = await escolheCor(livre?.dataset.c); if (!c) return;
    if (!livre) { livre = botao("cor escolhida", c); livre.classList.add("escolhida"); arco.before(livre); }
    livre.style.background = c; livre.dataset.c = c; livre.onclick = () => { usa(c); marca(livre); efeito.pega(); };
    usa(c); marca(livre);
  };
  const bor = el("button", { type: "button", class: "borracha", role: "radio", "aria-label": "borracha" }, ICONE.borracha);
  bor.onclick = () => { usa(null); marca(bor); };
  pal.append(arco, bor);
}

// ---------- escolher o desenho ----------
async function galeria() {
  palco.innerHTML = "";
  const g = el("div", { class: "cenas" });
  // duas versões dos desenhos da equipe: Fofinho (traço grosso) e Realista (mais detalhes)
  const vs = el("div", { class: "versoes", role: "radiogroup", "aria-label": "Tipo de desenho" });
  for (const [k, V] of Object.entries(VERSOES)) {
    const b = el("button", { type: "button", role: "radio", class: k === versao ? "on" : "", "aria-checked": k === versao });
    b.innerHTML = `<b>${V.nome}</b><small>${V.dica}</small>`;
    b.onclick = () => { versao = k; try { localStorage.setItem(PV, k); } catch {} galeria(); };
    vs.append(b);
  }
  palco.append(vs);
  palco.append(g);
  const pp = pinturas();
  for (const P of TODOS) {
    const b = el("button", { class: "cena-btn" + (P.tipo === "patrimonio" ? " em-pe" : ""), type: "button", "aria-label": P.nome });
    if (P.raster) {
      const mini = pp[chave(P)]?.mini;
      b.innerHTML = `<img src="${mini || arqDe(P, versao)}" alt="" loading="lazy" class="mini-raster"><b>${P.nome}</b>`;
      b.onclick = () => pintaRaster(P);
      g.append(b); continue;
    }
    b.innerHTML = (await svgDe(P)) + `<b>${P.nome}</b>`;
    const s = b.querySelector("svg");
    if (pp[P.id]) aplica(s, pp[P.id]);
    b.onclick = () => pinta(P);
    g.append(b);
  }
  fala("Escolha um patrimônio de Cachoeiras de Macacu para pintar!");
}

// ---------- pintar (tela cheia) ----------
let girado = null;
function sair() { atual = null; antesDeSair = null; onbeforeunload = null; document.body.classList.remove("pintando"); T.titulo("Pinta Macacu"); $("#acoes-topo")?.remove(); galeria(); }
async function pinta(P) {
  atual = P; T.titulo(P.nome); document.body.classList.add("pintando"); girado = null;
  palco.innerHTML = `<div class="pinta-tela"><div class="tela-pintura" id="tela"><div class="gira" id="gira"></div></div><div class="paleta" id="paleta" role="radiogroup" aria-label="Cores"></div></div>`;
  // botões do topo: lâmpada (cores de verdade), girar, imprimir e pronto
  $("#acoes-topo")?.remove();
  const ac = el("div", { class: "acoes-topo", id: "acoes-topo" });
  ac.innerHTML = `<button class="redondo" id="dica" type="button" aria-label="Mostrar uma cor de verdade">${LAMPADA}</button>
    <button class="redondo" id="girar" type="button" aria-label="Girar o desenho">${GIRAR}</button>
    <a class="redondo" id="imprimir" href="folhas.html?f=pinta&c=${P.id}" aria-label="Imprimir">${ICONE.imprimir}</a>
    <button class="redondo verde" id="pronto" type="button" aria-label="Pronto">${ICONE.ok}</button>`;
  document.querySelector(".topo").insertBefore(ac, document.querySelector(".topo .redondo:last-child"));
  const gira = $("#gira"); gira.innerHTML = await svgDe(P);
  const svgEl = gira.querySelector("svg"); svgEl.setAttribute("role", "img"); svgEl.setAttribute("aria-label", "Desenho para pintar: " + P.nome);
  svgEl.setAttribute("preserveAspectRatio", "xMidYMid meet");
  const mapa = pinturas()[P.id] || {}; aplica(svgEl, mapa);
  ajusta(); new ResizeObserver(ajusta).observe($("#tela"));
  let cor = CORES[2][1];
  const pal = $("#paleta");
  montaPaleta(pal, c => (cor = c));
  const partes = [...svgEl.querySelectorAll("[data-r]")].filter(p => p.dataset.r !== "fundo");
  const pinta1 = (p, c) => {
    if (p.dataset.traco) p.setAttribute("stroke", c || "#c9c2b8"); else p.setAttribute("fill", c || "#fff");
    if (c) mapa[p.dataset.r] = c; else delete mapa[p.dataset.r];
    guarda(P.id, mapa);
  };
  svgEl.addEventListener("click", e => {
    const p = e.target.closest("[data-r]"); if (!p) return;
    pinta1(p, cor); efeito.pinta();
    if (p.dataset.r !== "fundo" && cor && Object.keys(mapa).filter(k => k !== "fundo").length === Math.ceil(partes.length * .5)) fala(sorteia(["Que lindo está ficando!", "Que cores bonitas!", "Continue, está ficando lindo!"]));
  });
  $("#dica").onclick = () => {
    const vazia = partes.find(p => !mapa[p.dataset.r]);
    if (!vazia) { fala("Você já pintou tudo!"); return; }
    pinta1(vazia, vazia.dataset.cor); efeito.pinta(); vazia.classList.add("brilha"); setTimeout(() => vazia.classList.remove("brilha"), 1200);
    T.lontrilha.anim("festa", 1);
  };
  $("#girar").onclick = () => { girado = !estaGirado(); ajusta(); };
  $("#pronto").onclick = async () => {
    const feitas = partes.filter(p => mapa[p.dataset.r]).length;
    if (feitas < partes.length * .6) { fala("Ainda tem partes brancas! Quer pintar mais um pouquinho?"); avisoRapido("Ainda tem partes brancas!"); return; }
    confete(); efeito.festa(); T.lontrilha.anim("festa", 2);
    const f = figura(P.fig);
    if (f && ganhaFigurinha(f.id)) { f.arte = () => moldura(svgEl.outerHTML); await mostraPremio(f.arte(), f.nome, `Que pintura linda! Você ganhou a figurinha ${f.nome}!`); }
    else { fala("Que pintura linda! Vamos pintar outro desenho?"); await new Promise(ok => setTimeout(ok, 1400)); }
    sair();
  };
  fala(P.fala);
}
// o desenho ocupa o máximo da tela sem girar; o botão de girar vira 90° quando a criança quiser
function estaGirado() {
  const t = $("#tela"), s = $("#gira svg"), g = $("#gira"); if (!t || (!s && !g?.dataset.w)) return false;
  const vb = s ? s.viewBox.baseVal : { width: +g.dataset.w, height: +g.dataset.h }, deitado = vb.width > vb.height, telaDeitada = t.clientWidth > t.clientHeight;
  // o desenho abre sempre na posição dele (em pé fica em pé); só gira se a criança tocar no botão de girar
  return girado === null ? false : girado;
}
function ajusta() {
  const t = $("#tela"), g = $("#gira"); if (!t || !g) return;
  const W = t.clientWidth, H = t.clientHeight, rot = estaGirado();
  g.style.width = (rot ? H : W) + "px"; g.style.height = (rot ? W : H) + "px";
  g.style.transform = `translate(-50%,-50%)${rot ? " rotate(90deg)" : ""}`;
}
function avisoRapido(txt) { document.querySelectorAll(".aviso-rapido").forEach(x => x.remove()); const a = el("div", { class: "aviso-rapido" }); a.textContent = txt; document.body.append(a); setTimeout(() => a.remove(), 1800); }
const LAMPADA = '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" fill="#ffd23f"/></svg>';
const GIRAR = '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4v5h-5"/></svg>';
const moldura = s => `<div style="width:100%;height:100%;border-radius:50%;overflow:hidden;border:6px solid #ff9f43;background:#fff;display:grid;place-items:center">${s.replace("<svg ", '<svg style="width:140%;height:140%" preserveAspectRatio="xMidYMid slice" ')}</div>`;

// ---------- pintar os desenhos em imagem (Fofinho e Realista): balde de tinta ----------
// A imagem tem só linhas pretas. Ao tocar, a área fechada em volta do dedo é pintada (como o balde dos programas de
// desenho). As linhas ficam sempre por cima. Guardamos só a lista de toques, e refazemos a pintura ao abrir de novo.
async function pintaRaster(P) {
  atual = P; T.titulo(P.nome); document.body.classList.add("pintando"); girado = null;
  palco.innerHTML = `<div class="pinta-tela"><div class="tela-pintura" id="tela"><div class="gira" id="gira"></div></div><div class="paleta" id="paleta" role="radiogroup" aria-label="Cores"></div></div>`;
  $("#acoes-topo")?.remove();
  const ac = el("div", { class: "acoes-topo", id: "acoes-topo" });
  ac.innerHTML = `<button class="redondo" id="zmais" type="button" aria-label="Aproximar">${LUPA(true)}</button>
    <button class="redondo" id="zmenos" type="button" aria-label="Afastar">${LUPA(false)}</button>
    <button class="redondo" id="desfaz" type="button" aria-label="Desfazer">${DESFAZ}</button>
    <button class="redondo" id="refaz" type="button" aria-label="Refazer" disabled>${REFAZ}</button>
    <button class="redondo" id="girar" type="button" aria-label="Girar o desenho">${GIRAR}</button>
    <a class="redondo" id="imprimir" href="folhas.html?f=pinta&c=${P.id}&v=${versao}" aria-label="Imprimir">${ICONE.imprimir}</a>
    <button class="redondo" id="mostra" type="button" aria-label="Baixar, compartilhar ou mandar para a galeria">${ICO.partilha}</button>
    <button class="redondo verde" id="pronto" type="button" aria-label="Pronto">${ICONE.ok}</button>`;
  document.querySelector(".topo").insertBefore(ac, document.querySelector(".topo .redondo:last-child"));
  const img = new Image(); img.src = arqDe(P, versao);
  await new Promise((ok, erro) => { img.onload = ok; img.onerror = erro; }).catch(() => {});
  const W = img.naturalWidth || 720, H = img.naturalHeight || 960, N = W * H;
  const cv = el("canvas", { class: "tela-raster", width: W, height: H, role: "img", "aria-label": "Desenho para pintar: " + P.nome });
  const gira = $("#gira"); gira.append(cv); gira.dataset.w = W; gira.dataset.h = H;
  const ctx = cv.getContext("2d", { willReadFrequently: true });
  // máscara das linhas (1 = linha) e barreira (linha engrossada 1 px, para a tinta não vazar por frestas)
  const tmp = el("canvas", { width: W, height: H }), tc = tmp.getContext("2d"); tc.drawImage(img, 0, 0);
  const px = tc.getImageData(0, 0, W, H).data, linha = new Uint8Array(N), lum = new Uint8Array(N);
  for (let i = 0; i < N; i++) { lum[i] = px[i * 4]; linha[i] = px[i * 4] < 128 ? 1 : 0; }
  // barreiras: a linha de verdade (bar0) e a linha engrossada (barD), que fecha as frestas por onde a tinta vazaria
  const engrossa = (m, k) => { let b = m; for (let n = 0; n < k; n++) { const b2 = b.slice(); for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; if (b[i]) { b2[i - 1] = b2[i + 1] = b2[i - W] = b2[i + W] = 1; } } b = b2; } return b; };
  const bar0 = linha, bar1 = engrossa(linha, 1), bar3 = engrossa(bar1, versao === "realista" ? 2 : 1), bar5 = engrossa(bar3, versao === "realista" ? 2 : 1);
  const cor32 = new Uint32Array(N).fill(0xffffffff);
  const imgData = ctx.createImageData(W, H);
  const hex32 = h => { const n = parseInt(h.slice(1), 16); return (0xff << 24 | (n & 255) << 16 | (n >> 8 & 255) << 8 | n >> 16) >>> 0; };
  const pilha = new Int32Array(N), visto = new Uint8Array(N), regiao = new Int32Array(N);
  // preenche a partir de i0 sem atravessar a barreira; devolve quantos pixels
  function enche(i0, bar) {
    visto.fill(0); let n = 0, topo = 0; pilha[topo++] = i0; visto[i0] = 1;
    while (topo) {
      const i = pilha[--topo]; regiao[n++] = i; const x = i % W;
      if (x > 0 && !visto[i - 1] && !bar[i - 1]) { visto[i - 1] = 1; pilha[topo++] = i - 1; }
      if (x < W - 1 && !visto[i + 1] && !bar[i + 1]) { visto[i + 1] = 1; pilha[topo++] = i + 1; }
      if (i >= W && !visto[i - W] && !bar[i - W]) { visto[i - W] = 1; pilha[topo++] = i - W; }
      if (i < N - W && !visto[i + W] && !bar[i + W]) { visto[i + W] = 1; pilha[topo++] = i + W; }
    }
    return n;
  }
  // balde de tinta exatamente onde tocou: a área fechada que contém o ponto
  function balde(x0, y0, c32) {
    let i0 = y0 * W + x0;
    if (bar0[i0]) {   // tocou bem em cima do traço: usa o espaço livre mais perto (no máximo 3 pixels)
      let achou = -1, melhor = 99;
      for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) { const x = x0 + dx, y = y0 + dy; if (x < 0 || y < 0 || x >= W || y >= H) continue; const j = y * W + x, d = dx * dx + dy * dy; if (!bar0[j] && d < melhor) { melhor = d; achou = j; } }
      if (achou < 0) return 0; i0 = achou;
    }
    let n, bar;
    if (bar1[i0]) { n = enche(i0, bar0); bar = bar0; }                       // espaço estreitinho: segue o traço de verdade
    else {
      n = enche(i0, bar1); bar = bar1;
      // vazou por uma fresta? tenta de novo com o traço mais grosso e fica com a área menor
      // (tenta duas vezes, cada vez com o traço mais grosso)
      for (const bx of [bar3, bar5]) {
        // antes só conferia áreas grandes (6% do desenho): vazamentos por frestas pequenas passavam
        if (n <= N * .004 || bx[i0]) break;
        const nA = n, copia = regiao.slice(0, n), nB = enche(i0, bx);
        if (nB < nA * .5) { bar = bx; n = nB; } else { regiao.set(copia); n = nA; visto.fill(0); for (let k = 0; k < n; k++) visto[regiao[k]] = 1; break; }
      }
    }
    for (let k = 0; k < n; k++) cor32[regiao[k]] = c32;
    // a tinta chega até o traço (sem deixar contorno branco por causa do traço engrossado)
    if (bar !== bar0) for (let k = 0, passos = bar === bar5 ? 6 : bar === bar3 ? 4 : 2; k < passos; k++) {
      const marca = [];
      for (let i = 0; i < N; i++) if (bar[i] && !visto[i]) { const x = i % W; if ((x > 0 && visto[i - 1]) || (x < W - 1 && visto[i + 1]) || (i >= W && visto[i - W]) || (i < N - W && visto[i + W])) marca.push(i); }
      for (const i of marca) { visto[i] = 1; if (!bar0[i] || lum[i] > 40) cor32[i] = c32; }
    }
    return n;
  }
  // pincel: pinta um traço redondo por onde o dedo passa
  // lápis e giz de cera: alguns pontinhos ficam sem tinta (grão do papel); passar de novo vai cobrindo
  function pincel(pts, r, c32, k = "pincel", s = 0) {
    const r2 = r * r, falha = k === "lapis" ? .4 : k === "giz" ? .32 : 0, gr = k === "giz" ? 2 : 1;
    const carimbo = (cx, cy) => { for (let y = Math.max(0, Math.floor(cy - r)); y <= Math.min(H - 1, Math.ceil(cy + r)); y++) for (let x = Math.max(0, Math.floor(cx - r)); x <= Math.min(W - 1, Math.ceil(cx + r)); x++) { const dx = x - cx, dy = y - cy; if (dx * dx + dy * dy <= r2 && (!falha || grao(x / gr | 0, y / gr | 0, s) > falha)) cor32[y * W + x] = c32; } };
    for (let k = 0; k < pts.length; k += 2) {
      if (k >= 2) { const x0 = pts[k - 2], y0 = pts[k - 1], x1 = pts[k], y1 = pts[k + 1], d = Math.hypot(x1 - x0, y1 - y0), passos = Math.max(1, Math.ceil(d / (r * .5))); for (let t = 1; t <= passos; t++) carimbo(x0 + (x1 - x0) * t / passos, y0 + (y1 - y0) * t / passos); }
      else carimbo(pts[0], pts[1]);
    }
  }
  // o desenho aparece exatamente como foi feito: a tinta fica "embaixo" do traço (multiplicação)
  const desenha = () => { const o = imgData.data; for (let i = 0, j = 0; i < N; i++, j += 4) { const c = cor32[i], l = lum[i]; o[j] = (c & 255) * l / 255; o[j + 1] = (c >> 8 & 255) * l / 255; o[j + 2] = (c >> 16 & 255) * l / 255; o[j + 3] = 255; } ctx.putImageData(imgData, 0, 0); };
  const salvo = pinturas()[chave(P)] || {}, gv = await Gv.pega("p:" + chave(P));
  const toques = (gv && Array.isArray(gv.t) ? gv.t : salvo.t) || [];
  const refeitos = [];   // o que foi desfeito e ainda pode voltar (botão refazer)
  // fotos do meio do caminho: desfazer não precisa repintar tudo desde o começo
  const fotos = [];
  const aplica1 = t => { if (Array.isArray(t)) balde(t[0], t[1], hex32(t[2])); else pincel(t.p, t.r, hex32(t.h), t.k, t.s); };
  const refaz = () => {
    while (fotos.length && fotos[fotos.length - 1].n > toques.length) fotos.pop();
    const f = fotos[fotos.length - 1]; let i = 0;
    if (f) { cor32.set(f.c); i = f.n; } else cor32.fill(0xffffffff);
    for (; i < toques.length; i++) { aplica1(toques[i]); if ((i + 1) % 50 === 0 && !fotos.some(x => x.n === i + 1)) { fotos.push({ n: i + 1, c: cor32.slice() }); if (fotos.length > 6) fotos.splice(0, 1); } }
    desenha();
  };
  refaz();
  const botoes = () => { $("#desfaz").disabled = !toques.length; $("#refaz").disabled = !refeitos.length; };
  const guardaTudo = (ja = false) => {
    const m = el("canvas", { width: 200, height: Math.round(200 * H / W) }); m.getContext("2d").drawImage(cv, 0, 0, m.width, m.height);
    const at = Date.now(), mini = toques.length ? m.toDataURL("image/jpeg", .7) : null;
    Gv.poe("p:" + chave(P), { t: toques, at });
    const p = pinturas(); p[chave(P)] = { mini, at, n: toques.length };
    if (!gravaIndice(p)) { p[chave(P)].mini = null; gravaIndice(p); }
    if (usuario()) guardaPintura(chave(P), { t: toques, mini, at }, ja);   // conta ligada: a pintura continua em outro aparelho
    alterado = false; onbeforeunload = null; botoes();
  };
  // A pintura só fica guardada quando a criança toca no ✓ verde. Assim, se ela não gostar do que fez depois,
  // é só sair sem guardar: volta a última versão confirmada.
  let alterado = false;
  const marca = () => { alterado = true; botoes(); onbeforeunload = e => { e.preventDefault(); e.returnValue = ""; }; };
  antesDeSair = () => !alterado ? Promise.resolve(true) : new Promise(ok => {
    const f = el("div", { class: "premio", role: "dialog", "aria-label": "Guardar a pintura?" });
    f.innerHTML = `<div class="cartao"><h2>Guardar a pintura?</h2><p>O que você pintou depois do último ✓ ainda não foi guardado.</p>
      <div style="display:grid;gap:10px;justify-items:center"><button class="grande-btn" type="button" data-g>Guardar</button><button class="grande-btn claro" type="button" data-s>Sair sem guardar</button><button class="grande-btn claro" type="button" data-c>Continuar pintando</button></div></div>`;
    document.body.append(f); fala("Quer guardar a sua pintura?", { mostrar: false });
    f.querySelector("[data-g]").onclick = () => { f.remove(); guardaTudo(); ok(true); };
    f.querySelector("[data-s]").onclick = () => { f.remove(); ok(true); };
    f.querySelector("[data-c]").onclick = () => { f.remove(); ok(false); };
  });
  const novoToque = t => { toques.push(t); refeitos.length = 0; if (toques.length > 5000) { toques.shift(); fotos.length = 0; } marca(); };
  ajusta(); new ResizeObserver(ajusta).observe($("#tela"));
  let cor = CORES[2][1];
  const pal = $("#paleta");
  montaPaleta(pal, c => (cor = c));
  // posição do toque na imagem (também com o desenho girado 90°)
  // ferramentas: balde (pinta a área toda) ou pincel (pinta por onde o dedo passa, para os detalhes)
  let ferramenta = "balde";
  const fer = el("div", { class: "ferr-p" });
  // grossura do pincel, do lápis e do giz (em pixels da tela, para ficar igual com ou sem zoom)
  const TAMS = [["fino", 3], ["médio", 7], ["grosso", 14], ["bem grosso", 26]];
  let tamTela = 7;
  const tams = el("div", { class: "ferr-p tams oculto" });
  for (const [nome, v] of TAMS) {
    const b = el("button", { type: "button", class: "ferr tam" + (v === tamTela ? " on" : ""), "aria-label": "traço " + nome, title: "Traço " + nome }, `<i style="width:${Math.max(5, v * 1.3)}px;height:${Math.max(5, v * 1.3)}px"></i>`);
    b.onclick = () => { tamTela = v; tams.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); efeito.pega(); };
    tams.append(b);
  }
  const DICA = { balde: "Balde: toque numa área", pincel: "Pincel: passe o dedo. Para mover, use dois dedos.", lapis: "Lápis: passe o dedo, como no papel", giz: "Giz de cera: passe o dedo, como no papel" };
  for (const [k, nome, ic] of [["balde", "Balde: pinta a área toda", BALDE], ["pincel", "Pincel: pinta por onde o dedo passa", PINCEL], ["lapis", "Lápis de cor", ICO.lapis], ["giz", "Giz de cera", ICO.giz]]) {
    const b = el("button", { type: "button", class: "ferr" + (k === ferramenta ? " on" : ""), "aria-label": nome, title: nome }); b.innerHTML = ic;
    b.onclick = () => {
      ferramenta = k; fer.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); tams.classList.toggle("oculto", k === "balde");
      if (k === "lapis" && tamTela > 7) tams.children[0].click(); else efeito.pega();
      avisoRapido(DICA[k]);
    };
    fer.append(b);
  }
  pal.prepend(fer, tams);
  // posição exata do toque no desenho: desconta as faixas brancas em volta (o desenho é encaixado sem cortar),
  // o zoom e o giro de 90°
  const escalaTela = () => { const r = cv.getBoundingClientRect(), rot = estaGirado(), Lw = rot ? r.height : r.width, Lh = rot ? r.width : r.height; return Math.min(Lw / W, Lh / H); };
  const ponto = e => {
    const r = cv.getBoundingClientRect(), rot = estaGirado();
    const Lw = rot ? r.height : r.width, Lh = rot ? r.width : r.height;
    const lx = rot ? e.clientY - r.top : e.clientX - r.left, ly = rot ? r.right - e.clientX : e.clientY - r.top;
    const k = Math.min(Lw / W, Lh / H), ox = (Lw - W * k) / 2, oy = (Lh - H * k) / 2;
    const x = (lx - ox) / k, y = (ly - oy) / k;
    return [Math.max(0, Math.min(W - 1, Math.floor(x))), Math.max(0, Math.min(H - 1, Math.floor(y))), x >= 0 && y >= 0 && x < W && y < H];
  };
  // zoom: pinça com dois dedos, botões de lupa ou roda do mouse; arrastar com um dedo move o desenho aproximado
  let z = 1, tx = 0, ty = 0;
  const aplicaZoom = () => {
    const rot = estaGirado(), gw = gira.clientWidth, gh = gira.clientHeight;
    const mx = gw * (z - 1) / 2, my = gh * (z - 1) / 2; tx = Math.max(-mx, Math.min(mx, tx)); ty = Math.max(-my, Math.min(my, ty));
    cv.style.transform = `translate(${tx}px,${ty}px) scale(${z})`; gira.classList.toggle("com-zoom", z > 1.01);
  };
  const zoomA = (nz) => { z = Math.max(1, Math.min(10, nz)); if (z === 1) { tx = ty = 0; } aplicaZoom(); };
  // movimento na tela -> movimento no desenho (que pode estar girado 90°)
  const move = (dx, dy) => { if (estaGirado()) { tx += dy; ty -= dx; } else { tx += dx; ty += dy; } aplicaZoom(); };
  const dedos = new Map(); let arrastou = false, dist0 = 0, z0 = 1, meio0 = null;
  let traco = null;   // traço do pincel em andamento
  const comecaTraco = e => { const [x, y, dentro] = ponto(e); if (!dentro) return; const h = cor || "#ffffff"; traco = { p: [x, y], r: Math.max(1, tamTela / escalaTela()), h }; if (ferramenta !== "pincel") { traco.k = ferramenta; traco.s = Math.random() * 1e6 | 0; } pincel(traco.p, traco.r, hex32(h), traco.k, traco.s); desenha(); };
  const fimTraco = () => { if (!traco) return; if (traco.p.length) { novoToque(traco); efeito.pinta(); } traco = null; };
  cv.addEventListener("pointerdown", e => { cv.setPointerCapture(e.pointerId); dedos.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY }); arrastou = dedos.size > 1;
    if (ferramenta !== "balde") { if (dedos.size === 1) comecaTraco(e); else if (traco) { /* virou pinça: desfaz o pedacinho pintado */ traco = null; refaz(); } }
    if (dedos.size === 2) { const [a, b] = [...dedos.values()]; dist0 = Math.hypot(a.x - b.x, a.y - b.y); z0 = z; meio0 = [(a.x + b.x) / 2, (a.y + b.y) / 2]; } });
  cv.addEventListener("pointermove", e => {
    const d = dedos.get(e.pointerId); if (!d) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y; d.x = e.clientX; d.y = e.clientY;
    if (dedos.size === 2) { const [a, b] = [...dedos.values()]; zoomA(z0 * Math.hypot(a.x - b.x, a.y - b.y) / (dist0 || 1)); const m = [(a.x + b.x) / 2, (a.y + b.y) / 2]; move(m[0] - meio0[0], m[1] - meio0[1]); meio0 = m; }
    else if (ferramenta !== "balde" && traco) { const [x, y] = ponto(e); const p = traco.p, n = p.length; pincel([p[n - 2], p[n - 1], x, y], traco.r, hex32(traco.h), traco.k, traco.s); p.push(x, y); desenha(); arrastou = true; }
    else if (Math.hypot(e.clientX - d.x0, e.clientY - d.y0) > 10) { arrastou = true; if (z > 1) move(dx, dy); }
  });
  const solta = e => { const d = dedos.get(e.pointerId); dedos.delete(e.pointerId); if (!d) return;
    if (ferramenta !== "balde") { if (!dedos.size) { fimTraco(); arrastou = false; } return; }
    if (e.type === "pointercancel") return; if (!arrastou && !dedos.size) pintaAqui(e); if (!dedos.size) arrastou = false; };
  cv.addEventListener("pointerup", solta); cv.addEventListener("pointercancel", solta);
  cv.addEventListener("wheel", e => { e.preventDefault(); zoomA(z * (e.deltaY < 0 ? 1.2 : 1 / 1.2)); }, { passive: false });
  $("#zmais").onclick = () => zoomA(z * 1.5); $("#zmenos").onclick = () => zoomA(z / 1.5);
  function pintaAqui(e) {
    const [x, y, dentro] = ponto(e), h = cor || "#ffffff"; if (!dentro) return;
    marcaToque(e);
    if (!balde(x, y, hex32(h))) return;
    novoToque([x, y, h]);
    desenha(); efeito.pinta();
    if (toques.length === 12) fala(sorteia(["Que lindo está ficando!", "Que cores bonitas!", "Continue, está ficando lindo!"]));
  }
  // um anelzinho mostra exatamente onde o dedo tocou
  const marcaToque = e => { const a = el("div", { class: "anel-toque" }); a.style.left = e.clientX + "px"; a.style.top = e.clientY + "px"; document.body.append(a); setTimeout(() => a.remove(), 450); };
  $("#desfaz").onclick = () => { if (!toques.length) return; refeitos.push(toques.pop()); refaz(); marca(); efeito.pega(); };
  $("#refaz").onclick = () => { if (!refeitos.length) return; const t = refeitos.pop(); toques.push(t); aplica1(t); desenha(); marca(); efeito.pega(); };
  botoes();
  $("#girar").onclick = () => { girado = !estaGirado(); ajusta(); };
  $("#mostra").onclick = () => abrePartilha({ pega: () => cv, arq: `pinta-macacu-${P.arq || P.id}.png`, titulo: `Minha pintura: ${P.nome}`, tema: `Pinta Macacu: ${P.nome}`, jogo: "pinta",
    conta: async () => { guardaTudo(true); return "Guardada na conta! Em outro aparelho, a pintura continua de onde parou."; } });
  $("#pronto").onclick = async () => {
    guardaTudo(true);   // o ✓ guarda a pintura (é a versão que volta quando abrir de novo)
    let pint = 0, livre = 0; for (let i = 0; i < N; i++) if (!linha[i]) { livre++; if (cor32[i] !== 0xffffffff) pint++; }
    if (pint < livre * .3) { fala("Guardei a sua pintura! Ainda tem bastante parte branca. Quer pintar mais um pouquinho?"); avisoRapido("Pintura guardada!"); return; }
    confete(); efeito.festa(); T.lontrilha.anim("festa", 2);
    const f = figura(P.fig);
    if (f && ganhaFigurinha(f.id)) { const url = cv.toDataURL("image/jpeg", .8); await mostraPremio(`<div style="width:100%;height:100%;border-radius:50%;overflow:hidden;border:6px solid #ff9f43;background:#fff"><img src="${url}" alt="" style="width:100%;height:100%;object-fit:cover"></div>`, f.nome, `Que pintura linda! Você ganhou a figurinha ${f.nome}!`); }
    else { fala("Que pintura linda! Vamos pintar outro desenho?"); await new Promise(ok => setTimeout(ok, 1400)); }
    sair();
  };
  if (versao === "realista") avisoRapido("Dica: use a lupa ou dois dedos para aproximar!");
  fala(P.fala + (P.foto ? ` Este desenho foi feito a partir de uma foto de ${P.foto}.` : ""));
}
const BALDE = '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M5 11 12 4l7 7-7 7z" fill="#fff"/><path d="M5 11h14"/><path d="M20 14c1 1.6 1.5 2.6 1.5 3.3a1.5 1.5 0 0 1-3 0c0-.7.5-1.7 1.5-3.3z" fill="#3b8fd6"/></svg>';
const PINCEL = '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M14 4l6 6-8 8-6-6z" fill="#ffd23f"/><path d="M6 12c-2 1-3 3-3 6 3 0 5-1 6-3" fill="#ef4b3c"/></svg>';
const LUPA = mais => `<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5" fill="#fff"/><path d="M15.5 15.5 21 21M7.5 10.5h6${mais ? "M10.5 7.5v6" : ""}"/></svg>`;
const REFAZ = '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/></svg>';
const DESFAZ = '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg>';
// ---------- conta opcional: junta as pinturas deste aparelho com as da conta ----------
async function sincroniza() {
  let nuvem = {}; try { nuvem = await pinturasDaConta(); } catch (e) { console.warn("pinturas (conta)", e); return; }
  const local = pinturas(); let mudou = false;
  for (const [k, d] of Object.entries(nuvem)) if (!local[k] || (d.at || 0) > (local[k].at || 0)) { await Gv.poe("p:" + k, { t: d.t, at: d.at }); local[k] = { mini: d.mini, at: d.at, n: d.t.length }; mudou = true; }
  for (const [k, d] of Object.entries(local)) if (d && (!nuvem[k] || (d.at || 0) > (nuvem[k].at || 0))) { const g = await Gv.pega("p:" + k); if (g?.t?.length) guardaPintura(k, { t: g.t, mini: d.mini, at: d.at || Date.now() }, true); }
  if (mudou) { gravaIndice(local); if (!atual) galeria(); }
}
aoMudar(u => { if (u) sincroniza(); });
iniciar();
// pinta.html?c=d-quizanga&v=fofinho abre direto no desenho (usado na página Meus desenhos)
const pedido = new URLSearchParams(location.search);
if (pedido.get("v") && VERSOES[pedido.get("v")]) { versao = pedido.get("v"); try { localStorage.setItem(PV, versao); } catch {} }
const P0 = TODOS.find(d => d.id === pedido.get("c"));
if (P0) pintaRaster(P0); else galeria();
