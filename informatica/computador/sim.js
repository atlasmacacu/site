/* Computador do Atlas — simulador de computador (estilo Windows 11, sem marcas da Microsoft).
   Funciona sozinho ou dentro das lições do curso Informática básica (?missao=ID&modo=tablet|pc&embed=1). */
(function () {
"use strict";
const P = new URLSearchParams(location.search);
const toque = (() => { try { return matchMedia("(pointer: coarse)").matches && !matchMedia("(pointer: fine)").matches; } catch (e) { return false; } })();
const MODO = P.get("modo") || (toque ? "tablet" : "pc");
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const tela = $("#tela");

/* ---------------- ícones ---------------- */
const I = {
  pasta: '<svg viewBox="0 0 48 48"><path d="M4 12a3 3 0 0 1 3-3h12l4 4h18a3 3 0 0 1 3 3v3H4z" fill="#e8a91f"/><path d="M4 17h40v21a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill="#ffc83d"/></svg>',
  txt: '<svg viewBox="0 0 48 48"><path d="M11 4h18l10 10v30H11z" fill="#fff" stroke="#8a8a8a" stroke-width="2"/><path d="M29 4v10h10" fill="#e6e6e6" stroke="#8a8a8a" stroke-width="2"/><path d="M16 22h17M16 27h17M16 32h12" stroke="#5a8fd8" stroke-width="2.4"/></svg>',
  pdf: '<svg viewBox="0 0 48 48"><path d="M11 4h18l10 10v30H11z" fill="#fff" stroke="#8a8a8a" stroke-width="2"/><rect x="8" y="24" width="26" height="12" rx="2" fill="#d13438"/><text x="21" y="33.5" font-size="8.5" font-weight="700" fill="#fff" text-anchor="middle" font-family="Arial">PDF</text></svg>',
  img: '<svg viewBox="0 0 48 48"><rect x="5" y="9" width="38" height="30" rx="3" fill="#fff" stroke="#8a8a8a" stroke-width="2"/><path d="M8 35l10-12 8 9 5-5 9 8z" fill="#3a9b5c"/><circle cx="33" cy="17" r="4" fill="#f5b400"/></svg>',
  lixeira: '<svg viewBox="0 0 48 48"><path d="M12 14h24l-2.5 28h-19z" fill="#e8eef5" stroke="#6b7a8c" stroke-width="2"/><path d="M9 11h30" stroke="#6b7a8c" stroke-width="3" stroke-linecap="round"/><path d="M19 8h10" stroke="#6b7a8c" stroke-width="3" stroke-linecap="round"/><path d="M19 19l1 18M24 19v18M29 19l-1 18" stroke="#a8b4c2" stroke-width="2"/></svg>',
  lixeiraCheia: '<svg viewBox="0 0 48 48"><path d="M12 14h24l-2.5 28h-19z" fill="#e8eef5" stroke="#6b7a8c" stroke-width="2"/><path d="M14 14c2-6 8-7 10-3 3-5 9-3 10 3z" fill="#fff" stroke="#8a8a8a"/><path d="M9 14h30" stroke="#6b7a8c" stroke-width="3" stroke-linecap="round"/><path d="M19 19l1 18M24 19v18M29 19l-1 18" stroke="#a8b4c2" stroke-width="2"/></svg>',
  explorador: '<svg viewBox="0 0 48 48"><path d="M4 12a3 3 0 0 1 3-3h12l4 4h18a3 3 0 0 1 3 3v3H4z" fill="#e8a91f"/><path d="M4 17h40v21a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill="#ffc83d"/><rect x="10" y="23" width="28" height="4" rx="2" fill="#1a73c8"/></svg>',
  notas: '<svg viewBox="0 0 48 48"><rect x="9" y="6" width="30" height="37" rx="3" fill="#fff" stroke="#3b78c4" stroke-width="2.4"/><rect x="9" y="6" width="30" height="7" rx="3" fill="#3b78c4"/><path d="M15 20h18M15 26h18M15 32h12" stroke="#8aa9d6" stroke-width="2.4"/></svg>',
  navegador: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="18" fill="#1f8a70"/><path d="M6 24h36M24 6c-7 8-7 28 0 36M24 6c7 8 7 28 0 36" stroke="#d8f3ea" stroke-width="2.2" fill="none"/><circle cx="24" cy="24" r="18" fill="none" stroke="#156b56" stroke-width="2"/></svg>',
  fotos: '<svg viewBox="0 0 48 48"><rect x="5" y="9" width="38" height="30" rx="4" fill="#2f7fd1"/><path d="M8 35l10-12 8 9 5-5 9 8z" fill="#bfe1ff"/><circle cx="33" cy="17" r="4" fill="#ffd24d"/></svg>',
  iniciar: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#de824c"/><path d="M8 33l10-13 6 7 5-6 11 12z" fill="#fff"/><circle cx="31" cy="16" r="3.5" fill="#fff"/></svg>',
  busca: '<svg viewBox="0 0 48 48"><circle cx="21" cy="21" r="11" fill="none" stroke="#333" stroke-width="4"/><path d="M29 29l10 10" stroke="#333" stroke-width="4" stroke-linecap="round"/></svg>',
  pc: '<svg viewBox="0 0 48 48"><rect x="5" y="8" width="38" height="25" rx="2" fill="#2b6cb0"/><rect x="8" y="11" width="32" height="19" fill="#9fd0ff"/><path d="M18 40h12M24 33v7" stroke="#555" stroke-width="3"/></svg>',
  pendrive: '<svg viewBox="0 0 48 48"><rect x="16" y="4" width="16" height="10" fill="#bbb" stroke="#777"/><rect x="12" y="14" width="24" height="30" rx="4" fill="#3d7bd9"/><rect x="18" y="20" width="12" height="4" fill="#fff" opacity=".6"/></svg>',
  nuvem: '<svg viewBox="0 0 48 48"><path d="M14 36a9 9 0 0 1 0-18 12 12 0 0 1 22-2 9 9 0 0 1 2 20z" fill="#3b8fd8"/></svg>',
  docs: '<svg viewBox="0 0 48 48"><path d="M11 4h18l10 10v30H11z" fill="#fff" stroke="#3b78c4" stroke-width="2"/><path d="M16 22h17M16 27h17M16 32h12" stroke="#3b78c4" stroke-width="2.4"/></svg>',
  desk: '<svg viewBox="0 0 48 48"><rect x="5" y="9" width="38" height="26" rx="2" fill="#4a90d9"/><path d="M18 41h12M24 35v6" stroke="#555" stroke-width="3"/></svg>',
  down: '<svg viewBox="0 0 48 48"><path d="M24 6v24M14 21l10 10 10-10" stroke="#2b7bd0" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M8 38h32" stroke="#2b7bd0" stroke-width="5" stroke-linecap="round"/></svg>',
  imgs: '<svg viewBox="0 0 48 48"><rect x="5" y="9" width="38" height="30" rx="3" fill="#7ab55c"/><path d="M8 35l10-12 8 9 5-5 9 8z" fill="#e5f5da"/></svg>',
  min: '<svg viewBox="0 0 12 12"><path d="M1 6h10" stroke="currentColor" stroke-width="1.2"/></svg>',
  max: '<svg viewBox="0 0 12 12"><rect x="1.5" y="1.5" width="9" height="9" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',
  rest: '<svg viewBox="0 0 12 12"><rect x="1.5" y="3.5" width="7" height="7" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M3.5 3.5v-2h7v7h-2" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',
  x: '<svg viewBox="0 0 12 12"><path d="M1.5 1.5l9 9M10.5 1.5l-9 9" stroke="currentColor" stroke-width="1.2"/></svg>',
  power: '<svg viewBox="0 0 24 24"><path d="M12 3v9" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M6.3 6.8a8 8 0 1 0 11.4 0" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>',
  seta: '<svg viewBox="0 0 22 22"><path d="M3 2l14 9.5-6.5 1.2 3.8 7-2.6 1.3-3.7-7L3 18z" fill="#fff" stroke="#000" stroke-width="1.3" stroke-linejoin="round"/></svg>'
};
const icoArq = f => f.tipo === "pasta" ? I.pasta : f.tipo === "img" ? `<img src="${f.src}" alt="">` : I[f.tipo] || I.txt;

/* ---------------- arquivos ---------------- */
let FS = [], seq = 1;
const RAIZ = { desk: "Área de trabalho", docs: "Documentos", imgs: "Imagens", down: "Downloads", nuvem: "Nuvem do Atlas", pen: "PEN DRIVE (E:)" };
const novoArq = (pai, nome, tipo, extra = {}) => { const f = Object.assign({ id: "f" + (seq++), pai, nome, tipo, criado: Date.now() }, extra); FS.push(f); return f; };
function fsInicial() {
  FS = []; seq = 1;
  const F = "../img/fotos/";
  novoArq("docs", "Trabalho de Geografia.txt", "txt", { texto: "Trabalho de Geografia\n\nOs rios de Cachoeiras de Macacu nascem na serra e descem para a baixada.\n" });
  novoArq("docs", "Lista de compras.txt", "txt", { texto: "arroz\nfeijão\nbanana\naipim\n" });
  novoArq("imgs", "Pedra do Colégio.webp", "img", { src: F + "n25.webp", leg: "Pedra do Colégio, Sede" });
  novoArq("imgs", "Casarão de Japuíba.webp", "img", { src: F + "h26.webp", leg: "Casarão de Japuíba" });
  novoArq("down", "Cachoeira de São Joaquim.webp", "img", { src: F + "n10.webp", leg: "Cachoeira de São Joaquim" });
  novoArq("down", "Lagoa Azul.webp", "img", { src: F + "n22.webp", leg: "Lagoa Azul, Santa Fé" });
  novoArq("down", "Cachoeira Sete Quedas.webp", "img", { src: F + "n17.webp", leg: "Cachoeira Sete Quedas, Boca do Mato" });
  novoArq("down", "Mapa das localidades.pdf", "pdf");
  novoArq("desk", "Serra do Mar.jpg", "img", { src: "../img/serra.jpg", leg: "A serra vista de Cachoeiras de Macacu" });
}
const achar = id => FS.find(f => f.id === id);
const filhos = pai => FS.filter(f => f.pai === pai).sort((a, b) => (a.tipo === "pasta") === (b.tipo === "pasta") ? a.nome.localeCompare(b.nome, "pt") : a.tipo === "pasta" ? -1 : 1);
const nomePasta = id => RAIZ[id] || (achar(id) || {}).nome || "?";
const caminho = id => { const p = []; let x = id; while (x && !RAIZ[x] && x !== "lixeira") { const f = achar(x); if (!f) break; p.unshift(f.nome); x = f.pai; } if (x === "lixeira") p.unshift("Lixeira"); else if (RAIZ[x]) p.unshift(RAIZ[x]); return p; };
const descende = (id, de) => { let x = achar(id); while (x) { if (x.id === de) return true; x = achar(x.pai); } return false; };
function nomeLivre(pai, nome, exceto) {
  const usado = n => FS.some(f => f.pai === pai && f.id !== exceto && f.nome.toLowerCase() === n.toLowerCase());
  if (!usado(nome)) return nome;
  const m = nome.match(/^(.*?)(\.[^.]+)?$/); let k = 2;
  while (usado(`${m[1]} (${k})${m[2] || ""}`)) k++;
  return `${m[1]} (${k})${m[2] || ""}`;
}
function copiarArq(f, pai) {
  const extra = JSON.parse(JSON.stringify(f)); ["id", "pai", "nome", "tipo", "criado"].forEach(k => delete extra[k]);
  const c = novoArq(pai, nomeLivre(pai, f.nome), f.tipo, extra);
  if (f.tipo === "pasta") filhos(f.id).forEach(x => copiarArq(x, c.id));
  return c;
}
const contarTudo = (pai) => filhos(pai).reduce((n, f) => n + 1 + (f.tipo === "pasta" ? contarTudo(f.id) : 0), 0);

/* ---------------- registro do que a pessoa fez ---------------- */
let feito = new Set(), log = [], virtual = false;
function marca(tipo, dados = {}) { log.push(Object.assign({ tipo, origem: virtual ? "virtual" : (dados.origem || "direto"), t: Date.now() }, dados)); feito.add(tipo); if (virtual) feito.add(tipo + ":virtual"); setTimeout(conferir, 0); }

/* ---------------- avisos e diálogos ---------------- */
let avisoT;
function aviso(t) { const a = $("#aviso"); a.textContent = t; a.classList.add("on"); clearTimeout(avisoT); avisoT = setTimeout(() => a.classList.remove("on"), 2600); }
function dialogo(html, aoMontar) {
  const d = document.createElement("div"); d.className = "dialogo"; d.innerHTML = `<div class="cx">${html}</div>`; tela.appendChild(d);
  const fechar = () => d.remove(); aoMontar && aoMontar(d, fechar); const i = d.querySelector("input"); if (i) setTimeout(() => i.focus(), 30); return fechar;
}

/* ---------------- janelas ---------------- */
let JAN = [], zTopo = 100, idJ = 1;
const EXT = {}, EXT_TIPO = {}, EXT_RESET = [], EXT_TECLA = [];
const APPS = {
  explorador: { nome: "Explorador de arquivos", ico: "explorador" },
  notas: { nome: "Bloco de notas", ico: "notas" },
  navegador: { nome: "Navegador", ico: "navegador" },
  fotos: { nome: "Fotos", ico: "fotos" }
};
function criarJanela(app, titulo, w, h) {
  const n = JAN.length, W = tela.clientWidth, H = tela.clientHeight - 48;
  w = Math.min(w, W - 20); h = Math.min(h, H - 20);
  const el = document.createElement("div"); el.className = "jan";
  el.style.cssText = `left:${Math.max(6, Math.min(W - w - 6, 40 + n * 28 + (W - w) / 4))}px;top:${Math.max(6, Math.min(H - h - 6, 24 + n * 26))}px;width:${w}px;height:${h}px`;
  el.innerHTML = `<div class="tit">${I[APPS[app].ico]}<span class="nome"></span><button class="b-min" aria-label="Minimizar" title="Minimizar">${I.min}</button><button class="b-max" aria-label="Maximizar" title="Maximizar">${I.max}</button><button class="fechar" aria-label="Fechar" title="Fechar">${I.x}</button></div><div class="corpo"></div><div class="canto" aria-hidden="true"></div>`;
  tela.appendChild(el);
  const j = { id: idJ++, app, el, corpo: el.querySelector(".corpo"), titulo: "", min: false, max: false };
  j.setTitulo = t => { j.titulo = t; el.querySelector(".nome").textContent = t; barra(); };
  j.setTitulo(titulo);
  el.addEventListener("pointerdown", () => focar(j), true);
  el.querySelector(".b-min").onclick = e => { e.stopPropagation(); minimizar(j); };
  el.querySelector(".b-max").onclick = e => { e.stopPropagation(); maximizar(j); };
  el.querySelector(".fechar").onclick = e => { e.stopPropagation(); fechar(j); };
  el.querySelector(".tit").addEventListener("dblclick", () => maximizar(j));
  arrastavel(j, el.querySelector(".tit"), "mover"); arrastavel(j, el.querySelector(".canto"), "tamanho");
  JAN.push(j); focar(j); marca("abriu", { app });
  return j;
}
function arrastavel(j, alca, tipo) {
  alca.addEventListener("pointerdown", e => {
    if (e.target.closest("button")) return;
    if (tipo === "mover" && j.max) return;
    e.preventDefault();
    const r = j.el.getBoundingClientRect(), t = tela.getBoundingClientRect(), x0 = e.clientX, y0 = e.clientY, pid = e.pointerId;
    let mexeu = false;
    const mv = ev => { if (ev.pointerId !== pid) return;
      const dx = ev.clientX - x0, dy = ev.clientY - y0; if (Math.abs(dx) + Math.abs(dy) > 4) mexeu = true;
      if (tipo === "mover") { j.el.style.left = Math.max(-r.width + 80, Math.min(t.width - 80, r.left - t.left + dx)) + "px"; j.el.style.top = Math.max(0, Math.min(t.height - 90, r.top - t.top + dy)) + "px"; }
      else { j.el.style.width = Math.max(260, r.width + dx) + "px"; j.el.style.height = Math.max(170, r.height + dy) + "px"; }
    };
    const up = u => { if (u.pointerId !== pid) return; document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); if (mexeu) marca(tipo === "mover" ? "moveu-janela" : "redimensionou", { app: j.app }); };
    document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up);
  });
}
function focar(j) { if (!j) return; JAN.forEach(x => x.el.classList.toggle("foco", x === j)); j.el.style.zIndex = ++zTopo; j.foco = true; JAN.forEach(x => { if (x !== j) x.foco = false; }); barra(); }
function minimizar(j) { j.min = true; j.el.classList.add("min"); j.foco = false; const outra = [...JAN].reverse().find(x => !x.min && x !== j); if (outra) focar(outra); barra(); marca("minimizou", { app: j.app }); }
function restaurar(j) { const era = j.min; j.min = false; j.el.classList.remove("min"); focar(j); if (era) marca("restaurou", { app: j.app }); }
function maximizar(j) { j.max = !j.max; j.el.classList.toggle("max", j.max); j.el.querySelector(".b-max").innerHTML = j.max ? I.rest : I.max; marca(j.max ? "maximizou" : "voltou-tamanho", { app: j.app }); }
function fechar(j, forcar) {
  if (!forcar && j.antesDeFechar && j.antesDeFechar() === false) return;
  j.el.remove(); JAN = JAN.filter(x => x !== j); const outra = [...JAN].reverse().find(x => !x.min); if (outra) focar(outra); barra(); marca("fechou", { app: j.app });
}

/* ---------------- barra de tarefas ---------------- */
const FIXOS = ["explorador", "navegador", "notas"];
function barra() {
  const c = $("#barra .centro"); if (!c) return;
  const abertos = [...new Set(JAN.map(j => j.app))].filter(a => !FIXOS.includes(a));
  c.innerHTML = `<button class="tb" id="b-iniciar" aria-label="Iniciar" title="Iniciar">${I.iniciar}</button><button class="tb" id="b-busca" aria-label="Pesquisar" title="Pesquisar">${I.busca}</button>` +
    [...FIXOS, ...abertos].map(a => { const js = JAN.filter(j => j.app === a); return `<button class="tb ${js.length ? "ativo" : ""} ${js.some(j => j.foco && !j.min) ? "foco" : ""}" data-app="${a}" aria-label="${APPS[a].nome}" title="${APPS[a].nome}">${I[APPS[a].ico]}${js.length ? '<span class="marca"></span>' : ""}</button>`; }).join("");
  $("#b-iniciar").onclick = () => alternarIniciar(); $("#b-busca").onclick = () => alternarIniciar(true);
  $$("#barra .centro [data-app]").forEach(b => b.onclick = () => {
    const a = b.dataset.app, js = JAN.filter(j => j.app === a); fecharIniciar();
    marca("barra-clicou", { app: a });
    if (!js.length) return abrir(a);
    const f = js.find(j => j.foco && !j.min);
    if (js.length === 1) { if (f) minimizar(f); else restaurar(js[0]); return; }
    const k = f ? (js.indexOf(f) + 1) % js.length : 0; restaurar(js[k]);
  });
}
setInterval(() => { const h = $("#relogio"); if (h) { const d = new Date(); h.innerHTML = `${d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}<br>${d.toLocaleDateString("pt-BR")}`; } const bh = $("#bloq .hora"); if (bh) { const d = new Date(); bh.textContent = d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }); $("#bloq .data").textContent = d.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" }); } }, 1000);

/* ---------------- menu Iniciar ---------------- */
const PROGRAMAS = [["explorador", "Explorador de arquivos"], ["navegador", "Navegador"], ["notas", "Bloco de notas"], ["fotos", "Fotos"], ["lixeira", "Lixeira"]];
function alternarIniciar(focarBusca) { const m = $("#iniciar"); if (m.classList.contains("aberto") && !focarBusca) return fecharIniciar(); m.classList.add("aberto"); $("#b-iniciar") && $("#b-iniciar").classList.add("ativo"); listarIniciar(""); $("#ini-busca").value = ""; if (focarBusca || MODO === "pc") setTimeout(() => $("#ini-busca").focus(), 50); marca("iniciar-abriu"); }
function fecharIniciar() { $("#iniciar").classList.remove("aberto"); }
function listarIniciar(q) {
  const n = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const lista = PROGRAMAS.filter(([, nome]) => !q || n(nome).includes(n(q)) || (q.length > 2 && n("internet pagina site").includes(n(q)) && nome === "Navegador") || (n(q).includes("pasta") || n(q).includes("arquivo")) && nome.startsWith("Explorador"));
  $("#ini-fixos").innerHTML = lista.length ? lista.map(([a, nome]) => `<button data-p="${a}">${I[a === "lixeira" ? "lixeira" : APPS[a].ico]}<span>${nome}</span></button>`).join("") : `<div class="vazio-busca">Nada encontrado para "${esc(q)}".</div>`;
  $("#ini-titulo").textContent = q ? "Resultado da pesquisa" : "Fixados";
  $$("#ini-fixos [data-p]").forEach(b => b.onclick = () => { fecharIniciar(); marca(q ? "pesquisou-iniciar" : "iniciar-programa", { app: b.dataset.p, q }); if (b.dataset.p === "lixeira") abrirExplorador("lixeira"); else abrir(b.dataset.p); });
}

/* ---------------- área de trabalho ---------------- */
const ATALHOS = [["lixeira", "Lixeira"], ["explorador", "Arquivos"], ["navegador", "Navegador"], ["notas", "Bloco de notas"]];
function desenharDesk() {
  const d = $("#desk"), naLix = FS.some(f => f.pai === "lixeira");
  d.innerHTML = ATALHOS.map(([a, n]) => `<button class="ico" data-atalho="${a}" ${a === "lixeira" ? 'data-drop="lixeira"' : ""}><span class="im">${a === "lixeira" ? (naLix ? I.lixeiraCheia : I.lixeira) : I[APPS[a].ico]}</span><span>${n}</span></button>`).join("") +
    filhos("desk").map(f => `<button class="ico" data-id="${f.id}" ${f.tipo === "pasta" ? `data-drop="${f.id}"` : ""}><span class="im">${icoArq(f)}</span><span>${esc(f.nome)}</span></button>`).join("");
  ligarIcones(d, "desk");
}
function redesenhar() { desenharDesk(); JAN.forEach(j => j.atualizar && j.atualizar()); conferir(); }

/* seleção, dois cliques, arrastar e soltar, toque longo */
let selecao = { pai: null, ids: [] }, ultimoClique = { id: null, t: 0 }, arrasto = null, ultimoMenu = 0;
function selecionar(pai, ids) { selecao = { pai, ids }; $$(".ico").forEach(e => e.classList.toggle("sel", ids.includes(e.dataset.id || e.dataset.atalho))); }
function ligarIcones(raiz, pai) {
  raiz.querySelectorAll(".ico").forEach(e => {
    const id = e.dataset.id || e.dataset.atalho, ehArq = !!e.dataset.id;
    e.addEventListener("pointerdown", ev => {
      if (ev.button === 2) return;
      ev.preventDefault(); ev.stopPropagation(); fecharMenus();
      const x0 = ev.clientX, y0 = ev.clientY, pid = ev.pointerId; let arrastando = false;
      const longo = setTimeout(() => { if (!arrastando) { abrirMenuItem(id, ehArq, pai, x0, y0); } }, MODO === "tablet" && ev.pointerType !== "mouse" ? 650 : 99999);
      const mv = m => {
        if (m.pointerId !== pid || !ehArq) return;
        if (!arrastando && Math.hypot(m.clientX - x0, m.clientY - y0) > 9) { arrastando = true; clearTimeout(longo); if (!selecao.ids.includes(id)) selecionar(pai, [id]); iniciarArrasto(selecao.ids.slice(), pai, e); }
        if (arrastando) moverArrasto(m.clientX, m.clientY);
      };
      const up = u => {
        if (u.pointerId !== pid) return;
        clearTimeout(longo); document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up);
        if (arrastando) return soltarArrasto(u.clientX, u.clientY);
        if (Date.now() - ultimoMenu < 400) return;
        const agora = Date.now();
        if (ultimoClique.id === id && agora - ultimoClique.t < 500) { ultimoClique = { id: null, t: 0 }; marca("duplo", { alvo: id }); abrirItem(id, ehArq); }
        else { ultimoClique = { id, t: agora }; selecionar(pai, [id]); marca("clique", { alvo: id }); }
      };
      document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up);
    });
    e.addEventListener("contextmenu", ev => { ev.preventDefault(); ev.stopPropagation(); abrirMenuItem(id, ehArq, pai, ev.clientX, ev.clientY); });
  });
}
function abrirItem(id, ehArq) {
  if (!ehArq) { if (id === "lixeira") return abrirExplorador("lixeira"); return abrir(id); }
  const f = achar(id); if (!f) return;
  if (f.pai === "lixeira") return aviso("Para abrir, primeiro restaure o arquivo da Lixeira.");
  if (f.tipo === "pasta") { const j = JAN.find(x => x.app === "explorador" && x.foco && !x.min); if (j && j.ir) return j.ir(f.id); return abrirExplorador(f.id); }
  if (f.tipo === "txt") return abrirNotas(f.id);
  if (f.tipo === "img") return abrirFotos(f.id);
  if (EXT_TIPO[f.tipo]) return EXT_TIPO[f.tipo](f.id);
  if (f.tipo === "pdf") return aviso("Este é um arquivo PDF de treino. No computador da escola, ele abriria no leitor de PDF.");
}
function iniciarArrasto(ids, pai) {
  arrasto = { ids, pai }; const g = $("#fantasma"), f = achar(ids[0]);
  g.innerHTML = `<div class="ico sel" style="color:#fff"><span class="im">${icoArq(f)}</span><span>${esc(f.nome)}${ids.length > 1 ? ` +${ids.length - 1}` : ""}</span></div>`; g.style.display = "block";
}
function alvoDrop(x, y) { $("#fantasma").style.display = "none"; const el = document.elementFromPoint(x, y); $("#fantasma").style.display = "block"; return el && el.closest("[data-drop]"); }
function moverArrasto(x, y) {
  const t = tela.getBoundingClientRect(), g = $("#fantasma"); g.style.left = (x - t.left - 40) + "px"; g.style.top = (y - t.top - 30) + "px";
  $$(".drop").forEach(e => e.classList.remove("drop")); const a = alvoDrop(x, y); if (a && !arrasto.ids.includes(a.dataset.drop)) a.classList.add("drop");
}
function soltarArrasto(x, y) {
  const a = alvoDrop(x, y); $("#fantasma").style.display = "none"; $$(".drop").forEach(e => e.classList.remove("drop"));
  const ids = arrasto.ids; arrasto = null; if (!a) return;
  const dest = a.dataset.drop; if (ids.includes(dest)) return;
  if (dest === "lixeira") { excluir(ids); marca("arrastou-lixeira", { ids }); return; }
  moverPara(ids, dest, true);
}
function moverPara(ids, dest, porArrasto) {
  const copia = (dest === "pen" || dest === "nuvem" || descende(dest, "pen") || descende(dest, "nuvem")) && !ids.every(id => { const f = achar(id); return f && (f.pai === dest); });
  let n = 0;
  for (const id of ids) {
    const f = achar(id); if (!f || f.pai === dest || f.id === dest || descende(dest, f.id)) continue;
    if (copia && !(descende(f.id, "pen") || f.pai === "pen")) { copiarArq(f, dest); marca("copiou", { id, nome: f.nome, dest }); }
    else { f.nome = nomeLivre(dest, f.nome, f.id); f.pai = dest; marca("moveu", { id, nome: f.nome, dest }); }
    n++;
  }
  if (n) { if (porArrasto) marca("arrastou", { dest }); aviso(`${n} ${n === 1 ? "item" : "itens"} ${copia ? "copiado" + (n > 1 ? "s" : "") : "movido" + (n > 1 ? "s" : "")} para ${nomePasta(dest)}`); }
  redesenhar();
}
function excluir(ids) {
  ids.forEach(id => { const f = achar(id); if (!f || f.pai === "lixeira") return; f.origem = f.pai; f.pai = "lixeira"; marca("excluiu", { id, nome: f.nome }); });
  selecionar(null, []); redesenhar();
}
function restaurarLix(ids) { ids.forEach(id => { const f = achar(id); if (!f) return; f.pai = f.origem && (RAIZ[f.origem] || achar(f.origem)) ? f.origem : "desk"; f.nome = nomeLivre(f.pai, f.nome, f.id); marca("restaurou-arquivo", { id, nome: f.nome }); }); redesenhar(); }
function esvaziar() { const tirar = new Set(); const marcar = id => { tirar.add(id); filhos(id).forEach(f => marcar(f.id)); }; FS.filter(f => f.pai === "lixeira").forEach(f => marcar(f.id)); FS = FS.filter(f => !tirar.has(f.id)); marca("esvaziou"); redesenhar(); }

/* área de transferência dos arquivos */
let clip = null;
function copiarSel(modo) { if (!selecao.ids.length || selecao.ids.some(i => !achar(i))) return aviso("Selecione um arquivo ou uma pasta primeiro."); clip = { modo, ids: selecao.ids.slice() }; marca(modo === "copiar" ? "copiou-clip" : "recortou"); aviso(modo === "copiar" ? "Copiado. Agora vá até a pasta e escolha Colar." : "Recortado. Agora vá até a pasta e escolha Colar."); redesenhar(); }
function colarEm(pai) {
  if (!clip) return aviso("Não há nada para colar. Copie ou recorte antes.");
  if (pai === "lixeira") return aviso("Não dá para colar na Lixeira.");
  if (clip.modo === "copiar") { clip.ids.forEach(id => { const f = achar(id); if (f && !descende(pai, f.id)) { copiarArq(f, pai); marca("copiou", { id, nome: f.nome, dest: pai }); } }); aviso("Colado em " + nomePasta(pai)); redesenhar(); }
  else { const ids = clip.ids; clip = null; moverPara(ids, pai); }
  marca("colou", { dest: pai });
}
function renomear(id) {
  const f = achar(id); if (!f) return;
  const e = $$(`.ico[data-id="${id}"]`).find(x => x.offsetParent); if (!e) return;
  const sp = e.querySelector("span:last-child"), inp = document.createElement("input"); inp.className = "renomear"; inp.value = f.nome; sp.replaceWith(inp);
  ajustarEntrada(inp); inp.focus(); const ponto = f.tipo === "pasta" ? f.nome.length : f.nome.lastIndexOf("."); inp.setSelectionRange(0, ponto > 0 ? ponto : f.nome.length);
  let ok = false; const fim = salvar => { if (ok) return; ok = true; const v = inp.value.trim(); if (salvar && v && v !== f.nome) { if (/[\\/:*?"<>|]/.test(v)) aviso('Um nome não pode ter estes sinais: \\ / : * ? " < > |'); else { const antes = f.nome; f.nome = nomeLivre(f.pai, v, f.id); marca("renomeou", { id, antes, nome: f.nome }); } } redesenhar(); };
  inp.addEventListener("keydown", k => { if (k.key === "Enter") fim(true); if (k.key === "Escape") fim(false); k.stopPropagation(); });
  inp.addEventListener("blur", () => fim(true)); inp.addEventListener("pointerdown", k => k.stopPropagation());
}
function novaPasta(pai, renomearDepois = true) { const f = novoArq(pai, nomeLivre(pai, "Nova pasta"), "pasta"); marca("criou-pasta", { id: f.id, pai }); redesenhar(); if (renomearDepois) setTimeout(() => { selecionar(pai, [f.id]); renomear(f.id); }, 30); return f; }
function novoTexto(pai) { const f = novoArq(pai, nomeLivre(pai, "Novo documento de texto.txt"), "txt", { texto: "" }); marca("criou-texto", { id: f.id, pai }); redesenhar(); setTimeout(() => { selecionar(pai, [f.id]); renomear(f.id); }, 30); }

/* menus do botão direito */
function fecharMenus() { $("#ctx").style.display = "none"; }
function mostrarMenu(x, y, itens) {
  const m = $("#ctx"), t = tela.getBoundingClientRect();
  m.innerHTML = itens.map((it, k) => it === "-" ? "<hr>" : `<button data-k="${k}" ${it[2] === false ? "disabled" : ""}>${it[0]}</button>`).join("");
  m.style.display = "block"; m.style.left = Math.min(x - t.left, t.width - m.offsetWidth - 6) + "px"; m.style.top = Math.min(y - t.top, t.height - m.offsetHeight - 54) + "px";
  m.querySelectorAll("[data-k]").forEach(b => b.onclick = e => { e.stopPropagation(); fecharMenus(); itens[+b.dataset.k][1](); });
  ultimoMenu = Date.now(); marca("menu-direito");
}
function abrirMenuItem(id, ehArq, pai, x, y) {
  if (!ehArq) {
    if (id === "lixeira") return mostrarMenu(x, y, [["Abrir", () => abrirExplorador("lixeira")], ["Esvaziar Lixeira", esvaziar, FS.some(f => f.pai === "lixeira")]]);
    return mostrarMenu(x, y, [["Abrir", () => abrir(id)]]);
  }
  if (!selecao.ids.includes(id)) selecionar(pai, [id]);
  const f = achar(id);
  if (pai === "lixeira") return mostrarMenu(x, y, [["Restaurar", () => restaurarLix(selecao.ids)], ["Excluir para sempre", () => { FS = FS.filter(z => !selecao.ids.includes(z.id)); marca("apagou-sempre"); redesenhar(); }]]);
  mostrarMenu(x, y, [["Abrir", () => abrirItem(id, true)], "-", ["Recortar", () => copiarSel("recortar")], ["Copiar", () => copiarSel("copiar")], ["Colar", () => colarEm(f.tipo === "pasta" ? f.id : pai), !!clip], "-", ["Renomear", () => renomear(id)], ["Excluir", () => excluir(selecao.ids)]]);
}
function menuFundo(pai, x, y) {
  const itens = [["Nova pasta", () => novaPasta(pai)], ["Novo documento de texto", () => novoTexto(pai)], ["Colar", () => colarEm(pai), !!clip]];
  if (pai === "desk") itens.push("-", ["Personalizar (papel de parede)", personalizar]);
  if (pai === "lixeira") return mostrarMenu(x, y, [["Esvaziar Lixeira", esvaziar, FS.some(f => f.pai === "lixeira")]]);
  mostrarMenu(x, y, itens);
}
function personalizar() {
  const op = [["", "Serra (padrão)"], ["fundo-macuco", "Macuco"], ["fundo-bacia", "Bacia do rio"], ["fundo-azul", "Azul"]];
  dialogo(`<h3>Papel de parede</h3><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${op.map(([c, n]) => `<button data-c="${c}" style="height:70px;border:2px solid #ccc;border-radius:6px;background:${c === "fundo-azul" ? "linear-gradient(135deg,#0a4a8a,#3b8fd8)" : `url(../img/${c === "fundo-macuco" ? "macuco" : c === "fundo-bacia" ? "bacia" : "serra"}.jpg) center/cover`};color:#fff;font-weight:700;text-shadow:0 1px 3px #000">${n}</button>`).join("")}</div><div class="bts"><button data-f>Fechar</button></div>`, (d, f) => {
    d.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { tela.classList.remove("fundo-macuco","fundo-bacia","fundo-azul"); if (b.dataset.c) tela.classList.add(b.dataset.c); marca("trocou-fundo", { fundo: b.dataset.c }); f(); });
    d.querySelector("[data-f]").onclick = f;
  });
}

/* ---------------- Explorador de arquivos ---------------- */
function abrirExplorador(pasta = "docs") {
  const j = criarJanela("explorador", "", 760, 470);
  j.hist = [pasta]; j.pos = 0;
  j.corpo.innerHTML = `<div class="exp-barra"><button data-a="nova">${I.pasta}Nova pasta</button><button data-a="recortar">Recortar</button><button data-a="copiar">Copiar</button><button data-a="colar">Colar</button><button data-a="renomear">Renomear</button><button data-a="excluir">${I.lixeira}Excluir</button><button data-a="restaurar" hidden>Restaurar</button><button data-a="esvaziar" hidden>Esvaziar Lixeira</button></div>
    <div class="exp-cam"><button data-a="voltar" aria-label="Voltar">←</button><button data-a="avancar" aria-label="Avançar">→</button><button data-a="acima" aria-label="Subir uma pasta">↑</button><div class="end"></div></div>
    <div class="exp-meio"><nav class="exp-nav"></nav><div class="lista" data-fundo></div></div><div class="exp-status"></div>`;
  j.ir = (p, semHist) => { if (!semHist) { j.hist = j.hist.slice(0, j.pos + 1); j.hist.push(p); j.pos = j.hist.length - 1; } j.atual = p; selecionar(p, []); j.atualizar(); marca("abriu-pasta", { pasta: p, nome: nomePasta(p) }); };
  j.atualizar = () => {
    if (!RAIZ[j.atual] && j.atual !== "lixeira" && !achar(j.atual)) j.atual = "docs";
    if (j.atual === "pen" && !penConectado) j.atual = "docs";
    const p = j.atual, lix = p === "lixeira";
    j.setTitulo(lix ? "Lixeira" : nomePasta(p));
    j.corpo.querySelector(".end").textContent = (lix ? ["Lixeira"] : caminho(p)).join("  ›  ");
    const nav = [["desk", "Área de trabalho", I.desk], ["docs", "Documentos", I.docs], ["imgs", "Imagens", I.imgs], ["down", "Downloads", I.down], "-", ["nuvem", "Nuvem do Atlas", I.nuvem]];
    if (penConectado) nav.push(["pen", "PEN DRIVE (E:)", I.pendrive]);
    nav.push("-", ["lixeira", "Lixeira", I.lixeira]);
    j.corpo.querySelector(".exp-nav").innerHTML = nav.map(n => n === "-" ? "<hr>" : `<button data-ir="${n[0]}" data-drop="${n[0]}" class="${n[0] === p ? "atual" : ""}">${n[2]}<span>${n[1]}</span></button>`).join("");
    const l = j.corpo.querySelector(".lista"), fs = filhos(p);
    l.dataset.drop = lix ? "lixeira" : p;
    l.innerHTML = fs.length ? fs.map(f => `<button class="ico ${clip && clip.modo === "recortar" && clip.ids.includes(f.id) ? "cortado" : ""} ${selecao.ids.includes(f.id) ? "sel" : ""}" data-id="${f.id}" ${f.tipo === "pasta" && !lix ? `data-drop="${f.id}"` : ""}><span class="im">${icoArq(f)}</span><span>${esc(f.nome)}</span></button>`).join("") : `<div style="color:#888;padding:20px;width:100%;text-align:center">${lix ? "A Lixeira está vazia." : "Esta pasta está vazia."}</div>`;
    ligarIcones(l, p);
    j.corpo.querySelector(".exp-status").textContent = `${fs.length} ${fs.length === 1 ? "item" : "itens"}`;
    const B = a => j.corpo.querySelector(`[data-a="${a}"]`);
    ["nova", "recortar", "copiar", "colar", "renomear", "excluir"].forEach(a => B(a).hidden = lix);
    B("restaurar").hidden = B("esvaziar").hidden = !lix;
    B("voltar").disabled = j.pos <= 0; B("avancar").disabled = j.pos >= j.hist.length - 1; B("acima").disabled = !!RAIZ[p] || lix;
    j.corpo.querySelectorAll(".exp-nav [data-ir]").forEach(b => b.onclick = () => j.ir(b.dataset.ir));
  };
  j.corpo.querySelector(".exp-barra").addEventListener("click", e => {
    const b = e.target.closest("[data-a]"); if (!b) return; const a = b.dataset.a, p = j.atual;
    if (a === "nova") novaPasta(p); if (a === "recortar") copiarSel("recortar"); if (a === "copiar") copiarSel("copiar"); if (a === "colar") colarEm(p);
    if (a === "renomear") { if (selecao.ids.length === 1 && achar(selecao.ids[0])) renomear(selecao.ids[0]); else aviso("Selecione um item para renomear."); }
    if (a === "excluir") { if (selecao.ids.filter(achar).length) excluir(selecao.ids.filter(achar)); else aviso("Selecione o que quer excluir."); }
    if (a === "restaurar") { if (selecao.ids.length) restaurarLix(selecao.ids); else aviso("Selecione o que quer restaurar."); }
    if (a === "esvaziar") esvaziar();
  });
  j.corpo.querySelector(".exp-cam").addEventListener("click", e => {
    const b = e.target.closest("[data-a]"); if (!b || b.disabled) return;
    if (b.dataset.a === "voltar") { j.pos--; j.ir(j.hist[j.pos], true); }
    if (b.dataset.a === "avancar") { j.pos++; j.ir(j.hist[j.pos], true); }
    if (b.dataset.a === "acima") { const f = achar(j.atual); if (f) j.ir(f.pai); }
  });
  const l = j.corpo.querySelector(".lista");
  l.addEventListener("pointerdown", e => { if (!e.target.closest(".ico")) { selecionar(j.atual, []); fecharMenus(); } });
  l.addEventListener("contextmenu", e => { if (e.target.closest(".ico")) return; e.preventDefault(); menuFundo(j.atual, e.clientX, e.clientY); });
  fundoLongo(l, (x, y) => menuFundo(j.atual, x, y));
  j.ir(pasta); return j;
}
function fundoLongo(alvo, fn) {
  alvo.addEventListener("pointerdown", e => {
    if (e.target.closest(".ico") || e.pointerType === "mouse" || e.target !== alvo) return;
    const x = e.clientX, y = e.clientY, pid = e.pointerId; let mexeu = false;
    const t = setTimeout(() => { if (!mexeu) fn(x, y); }, 650);
    const mv = m => { if (m.pointerId !== pid) return; if (Math.hypot(m.clientX - x, m.clientY - y) > 9) { mexeu = true; clearTimeout(t); } };
    const up = u => { if (u.pointerId !== pid) return; clearTimeout(t); alvo.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); };
    alvo.addEventListener("pointermove", mv); document.addEventListener("pointerup", up);
  });
}

/* ---------------- Bloco de notas ---------------- */
function abrirNotas(id) {
  const f = id ? achar(id) : null;
  const j = criarJanela("notas", "", 620, 420);
  j.arq = f ? f.id : null; j.salvo = true;
  j.corpo.innerHTML = `<div class="menu-app"><button data-m="arquivo">Arquivo</button><button data-m="editar">Editar</button></div><textarea class="notas" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Texto"></textarea><div class="status-app"><span class="pos">Linha 1, coluna 1</span><span>Texto simples · UTF-8</span></div>`;
  const ta = j.corpo.querySelector("textarea"); ta.value = f ? f.texto || "" : ""; j.ta = ta; ajustarEntrada(ta);
  const nome = () => j.arq && achar(j.arq) ? achar(j.arq).nome : "Sem título";
  j.titular = () => j.setTitulo(`${j.salvo ? "" : "*"}${nome()} - Bloco de notas`); j.titular();
  j.hist = [ta.value]; let tH;
  ta.addEventListener("input", () => { j.salvo = false; j.titular(); clearTimeout(tH); tH = setTimeout(() => { if (j.hist[j.hist.length - 1] !== ta.value) j.hist.push(ta.value); }, 400); marca("digitou", { app: "notas" }); posicao(); });
  const posicao = () => { const a = ta.value.slice(0, ta.selectionStart).split("\n"); j.corpo.querySelector(".pos").textContent = `Linha ${a.length}, coluna ${a[a.length - 1].length + 1}`; };
  ta.addEventListener("keyup", posicao); ta.addEventListener("click", posicao);
  ta.addEventListener("keydown", e => { if (e.ctrlKey || e.metaKey) { const k = e.key.toLowerCase(); if ("acvxz".includes(k)) marca("atalho-" + k, { origem: "teclado" }); if (k === "s") { e.preventDefault(); salvarNotas(j); } } });
  j.salvar = como => salvarNotas(j, como);
  j.antesDeFechar = () => {
    if (j.salvo || !ta.value.trim()) return true;
    dialogo(`<h3>Bloco de notas</h3><p>Deseja salvar as alterações em ${esc(nome())}?</p><div class="bts"><button class="pri" data-s>Salvar</button><button data-n>Não salvar</button><button data-c>Cancelar</button></div>`, (d, fe) => {
      d.querySelector("[data-s]").onclick = () => { fe(); salvarNotas(j, false, () => fechar(j, true)); };
      d.querySelector("[data-n]").onclick = () => { fe(); marca("fechou-sem-salvar"); fechar(j, true); };
      d.querySelector("[data-c]").onclick = fe;
    });
    return false;
  };
  j.corpo.querySelector(".menu-app").addEventListener("click", e => {
    const b = e.target.closest("[data-m]"); if (!b) return; const r = b.getBoundingClientRect();
    if (b.dataset.m === "arquivo") mostrarMenu(r.left, r.bottom, [["Novo", () => abrirNotas()], ["Abrir...", () => dialogoAbrir()], ["Salvar", () => salvarNotas(j)], ["Salvar como...", () => salvarNotas(j, true)], "-", ["Sair", () => fechar(j)]]);
    else mostrarMenu(r.left, r.bottom, [["Desfazer", () => atalhoTexto(ta, "z")], "-", ["Recortar", () => atalhoTexto(ta, "x")], ["Copiar", () => atalhoTexto(ta, "c")], ["Colar", () => atalhoTexto(ta, "v")], "-", ["Selecionar tudo", () => atalhoTexto(ta, "a")]]);
  });
  setTimeout(() => { if (MODO === "pc") ta.focus(); }, 60);
  return j;
}
let clipTexto = "";
function atalhoTexto(ta, k, porTeclado) {
  const j = JAN.find(x => x.ta === ta);
  ta.focus();
  if (k === "a") ta.select();
  if (k === "c" || k === "x") { clipTexto = ta.value.slice(ta.selectionStart, ta.selectionEnd); if (!clipTexto) aviso("Selecione um pedaço do texto antes."); if (k === "x" && clipTexto) { ta.setRangeText("", ta.selectionStart, ta.selectionEnd, "end"); ta.dispatchEvent(new Event("input")); } }
  if (k === "v") { if (!clipTexto) aviso("Não há texto copiado."); else { ta.setRangeText(clipTexto, ta.selectionStart, ta.selectionEnd, "end"); ta.dispatchEvent(new Event("input")); } }
  if (k === "z" && j) { if (j.hist[j.hist.length - 1] === ta.value && j.hist.length > 1) j.hist.pop(); const v = j.hist.length ? j.hist[j.hist.length - 1] : ""; ta.value = v; j.salvo = false; j.titular(); }
  marca("atalho-" + k, { origem: porTeclado ? "teclado" : "menu" });
}
function opcoesPastas(sel) { const ps = [["desk", "Área de trabalho"], ["docs", "Documentos"], ["imgs", "Imagens"], ["down", "Downloads"], ["nuvem", "Nuvem do Atlas"]]; if (penConectado) ps.push(["pen", "PEN DRIVE (E:)"]); FS.filter(f => f.tipo === "pasta" && f.pai !== "lixeira").forEach(f => ps.push([f.id, caminho(f.id).join(" › ")])); return ps.map(([v, n]) => `<option value="${v}" ${v === sel ? "selected" : ""}>${esc(n)}</option>`).join(""); }
function salvarNotas(j, como, depois) {
  const f = j.arq && achar(j.arq);
  if (f && !como && f.pai !== "lixeira") { f.texto = j.ta.value; j.salvo = true; j.titular(); marca("salvou", { id: f.id, nome: f.nome, pai: f.pai }); redesenhar(); depois && depois(); return; }
  dialogo(`<h3>Salvar como</h3><label>Pasta</label><select>${opcoesPastas(f ? f.pai : "docs")}</select><label>Nome do arquivo</label><input value="${esc(f ? f.nome : "")}" placeholder="Por exemplo: minha anotação"><div class="bts"><button class="pri" data-s>Salvar</button><button data-c>Cancelar</button></div>`, (d, fe) => {
    const inp = d.querySelector("input"); ajustarEntrada(inp);
    const ok = () => {
      let n = inp.value.trim(); if (!n) return aviso("Escreva um nome para o arquivo.");
      if (/[\\/:*?"<>|]/.test(n)) return aviso('Um nome não pode ter estes sinais: \\ / : * ? " < > |');
      if (!/\.txt$/i.test(n)) n += ".txt";
      const pai = d.querySelector("select").value; const existe = FS.find(x => x.pai === pai && x.nome.toLowerCase() === n.toLowerCase());
      const alvo = existe || novoArq(pai, n, "txt"); alvo.texto = j.ta.value; j.arq = alvo.id; j.salvo = true; j.titular(); fe();
      marca("salvou", { id: alvo.id, nome: alvo.nome, pai }); aviso(`Salvo em ${nomePasta(pai)}`); redesenhar(); depois && depois();
    };
    d.querySelector("[data-s]").onclick = ok; d.querySelector("[data-c]").onclick = fe; inp.addEventListener("keydown", e => { if (e.key === "Enter") ok(); });
  });
}
function dialogoAbrir() {
  const txts = FS.filter(f => f.tipo === "txt" && f.pai !== "lixeira");
  dialogo(`<h3>Abrir</h3>${txts.length ? `<select size="6" style="height:auto">${txts.map(f => `<option value="${f.id}">${esc(caminho(f.pai).join(" › "))} › ${esc(f.nome)}</option>`).join("")}</select>` : "<p>Não há arquivos de texto.</p>"}<div class="bts"><button class="pri" data-s>Abrir</button><button data-c>Cancelar</button></div>`, (d, fe) => {
    d.querySelector("[data-c]").onclick = fe; d.querySelector("[data-s]").onclick = () => { const s = d.querySelector("select"); if (s && s.value) { fe(); abrirNotas(s.value); marca("abriu-arquivo", { id: s.value }); } };
  });
}

/* ---------------- Fotos ---------------- */
function abrirFotos(id) {
  const j = criarJanela("fotos", "", 560, 460);
  j.corpo.innerHTML = `<div class="foto-v"><img alt=""></div><div class="foto-leg"></div><div class="menu-app" style="justify-content:center"><button data-d="-1">← Anterior</button><button data-d="1">Próxima →</button></div>`;
  j.mostrar = fid => { const f = achar(fid); if (!f) return; j.fid = fid; j.corpo.querySelector("img").src = f.src; j.corpo.querySelector("img").alt = f.leg || f.nome; j.corpo.querySelector(".foto-leg").textContent = `${f.nome}${f.leg ? " · " + f.leg : ""} · Foto do acervo do Atlas Macacu`; j.setTitulo(f.nome + " - Fotos"); marca("viu-foto", { id: fid, nome: f.nome }); };
  j.corpo.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { const f = achar(j.fid); const irm = filhos(f.pai).filter(x => x.tipo === "img"); const k = irm.findIndex(x => x.id === f.id); j.mostrar(irm[(k + +b.dataset.d + irm.length) % irm.length].id); });
  j.mostrar(id); return j;
}

/* ---------------- Navegador (páginas de treino, sem internet) ---------------- */
const PAGINAS = {
  "inicio": () => ({ t: "Nova aba", h: `<h1>Buscador</h1><p>Pesquise qualquer coisa ou digite um endereço na barra lá em cima.</p><form class="busca" data-busca><input name="q" placeholder="Pesquisar" aria-label="Pesquisar"><button>Pesquisar</button></form><p>Atalhos: <a data-ir="atlasmacacu.com.br">Atlas Macacu</a> · <a data-ir="jornaldaescola.exemplo">Jornal da Escola</a></p>` }),
  "atlasmacacu.com.br": () => ({ t: "Atlas Macacu", h: `<h1>Atlas Macacu</h1><p>Mapas, imagens, jogos e informações sobre o município de Cachoeiras de Macacu, para usar nas escolas. <i>(Esta é uma página de treino. O site de verdade fica em atlasmacacu.com.br.)</i></p><p><a data-ir="atlasmacacu.com.br/jogos">Jogos do Atlas</a> · <a data-ir="atlasmacacu.com.br/mapas">Mapas</a></p><button class="baixar" data-baixar="Mapa das localidades (cópia).pdf">Baixar o mapa das localidades (PDF)</button>` }),
  "atlasmacacu.com.br/jogos": () => ({ t: "Jogos · Atlas Macacu", h: `<h1>Jogos do Atlas</h1><p>Onde fica?, Travessia de Macacu, Expedição Macacu, Olhares de Macacu, Não me Toque! e outros. No site de verdade, todos abrem no navegador e podem ser instalados no tablet.</p><p><a data-ir="atlasmacacu.com.br">Voltar para o início do Atlas</a></p>` }),
  "atlasmacacu.com.br/mapas": () => ({ t: "Mapas · Atlas Macacu", h: `<h1>Mapas</h1><p>Localidades, relevo, rios, clima, uso do solo e muito mais. No Atlas impresso, que está na sua escola, cada mapa tem uma página com legenda.</p><button class="baixar" data-baixar="Mapa do relevo.pdf">Baixar o mapa do relevo (PDF)</button><p><a data-ir="atlasmacacu.com.br">Voltar</a></p>` }),
  "jornaldaescola.exemplo": () => ({ t: "Jornal da Escola", h: `<h1>Jornal da Escola</h1><p><i>Site de treino, inventado para o curso.</i></p><p><b>Turma visita a Cachoeira de São Joaquim.</b> Os estudantes fotografaram a cachoeira e organizaram as fotos em pastas no computador da escola.</p><p><b>Feira de ciências.</b> Os trabalhos sobre os rios do município vão ficar expostos no pátio.</p>` })
};
const BUSCA = [
  { u: "atlasmacacu.com.br", t: "Atlas Macacu · mapas e jogos de Cachoeiras de Macacu", d: "Mapas, imagens, jogos e informações sobre o município, para usar nas escolas.", k: "atlas macacu mapa mapas cachoeiras jogos jogo municipio" },
  { u: "atlasmacacu.com.br/jogos", t: "Jogos do Atlas Macacu", d: "Onde fica?, Travessia de Macacu, Expedição Macacu e outros jogos educativos.", k: "jogos jogo onde fica travessia expedicao" },
  { u: "atlasmacacu.com.br/mapas", t: "Mapas do Atlas Macacu", d: "Localidades, relevo, rios, clima e uso do solo de Cachoeiras de Macacu.", k: "mapa mapas relevo rios clima localidades" },
  { u: "jornaldaescola.exemplo", t: "Jornal da Escola (site de treino)", d: "Notícias inventadas para o curso: visita à cachoeira e feira de ciências.", k: "jornal escola noticias noticia cachoeira feira" }
];
let FAVS = [], DOWNS = [];
function painelDownloads(j, b) {
  marca("abriu-downloads-nav");
  const r = b.getBoundingClientRect(), lista = DOWNS.map(achar).filter(f => f && f.pai !== "lixeira");
  const itens = lista.length ? lista.flatMap(f => [[`Abrir ${f.nome}`, () => abrirItem(f.id, true)], [`Mostrar na pasta`, () => { marca("mostrou-na-pasta", { nome: f.nome }); abrirExplorador(f.pai); selecionar(f.pai, [f.id]); }]]) : [["Nenhum download nesta sessão", () => {}]];
  mostrarMenu(Math.max(4, r.right - 250), r.bottom, itens);
}
function abrirNavegador(url) {
  const j = criarJanela("navegador", "", 820, 520);
  j.abas = []; j.atualA = 0;
  j.corpo.innerHTML = `<div class="nav-abas"></div><div class="nav-ctl"><button data-n="voltar" aria-label="Voltar">←</button><button data-n="avancar" aria-label="Avançar">→</button><button data-n="recarregar" aria-label="Recarregar">⟳</button><input aria-label="Endereço" autocapitalize="off" autocomplete="off" spellcheck="false"><button data-n="fav" aria-label="Favoritar esta página" title="Favoritar">☆</button><button data-n="downs" aria-label="Downloads" title="Downloads">⤓</button></div><div class="nav-favs"></div><div class="nav-pag"></div>`;
  const ender = j.corpo.querySelector("input"); ajustarEntrada(ender);
  const aba = () => j.abas[j.atualA];
  const norm = u => u.trim().replace(/^https?:\/\//i, "").replace(/^www\./i, "").replace(/\/$/, "").toLowerCase();
  j.ir = (u, semHist) => {
    const a = aba(); u = u || "inicio"; let html, t, ligarPg = null;
    const n = norm(u);
    if (n.startsWith("busca?q=") || (!PAGINAS[n] && !n.includes(".") && n !== "inicio")) {
      const q = n.startsWith("busca?q=") ? decodeURIComponent(n.slice(8)) : u.trim();
      const s = q.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/\s+/).filter(Boolean);
      const r = BUSCA.map(x => ({ x, p: s.filter(w => x.k.includes(w) || x.t.toLowerCase().includes(w)).length })).filter(o => o.p >= (o.x.min || 1)).sort((a, b) => (b.x.ad ? 99 : b.p) - (a.x.ad ? 99 : a.p));
      t = `${q} - Pesquisa`; html = `<h1 style="font-size:18px">Resultados para "${esc(q)}"</h1>${r.length ? r.map(o => `<div class="res${o.x.ad ? " ad" : ""}">${o.x.ad ? '<span class="patro">Patrocinado</span>' : ""}<a data-ir="${o.x.u}">${esc(o.x.t)}</a><small>${o.x.u}</small>${esc(o.x.d)}</div>`).join("") : "<p>Nenhum resultado nas páginas de treino. Tente: atlas, mapas, jogos, jornal.</p>"}`;
      marca("pesquisou", { q }); u = "busca?q=" + encodeURIComponent(q);
    } else if (PAGINAS[n]) { const p = PAGINAS[n](j); t = p.t; html = p.h; u = n === "inicio" ? "inicio" : n; ligarPg = p.ligar; }
    else { t = "Página não encontrada"; html = `<h1>Não foi possível abrir esta página</h1><p>O navegador do Computador do Atlas só abre algumas páginas de treino. Confira se o endereço está escrito certinho, ou use o Buscador.</p>`; }
    if (!semHist) { a.hist = a.hist.slice(0, a.pos + 1); a.hist.push(u); a.pos = a.hist.length - 1; }
    a.u = u; a.t = t; const pgEl = j.corpo.querySelector(".nav-pag"); pgEl.innerHTML = `<div class="pg">${html}</div>`; pgEl.scrollTop = 0; ender.value = u === "inicio" ? "" : u.startsWith("busca?q=") ? "" : u;
    j.setTitulo(t + " - Navegador"); desenharAbas(); marca("visitou", { url: u }); if (ligarPg) ligarPg(pgEl.firstElementChild, j);
  };
  const desenharAbas = () => {
    j.corpo.querySelector(".nav-abas").innerHTML = j.abas.map((a, k) => `<button class="nav-aba ${k === j.atualA ? "atual" : ""}" data-a="${k}"><span>${esc(a.t || "Nova aba")}</span><i data-x="${k}" aria-label="Fechar aba">✕</i></button>`).join("") + `<button class="nav-mais" aria-label="Nova aba">+</button>`;
    const B = j.corpo.querySelector.bind(j.corpo); B('[data-n="voltar"]').disabled = aba().pos <= 0; B('[data-n="avancar"]').disabled = aba().pos >= aba().hist.length - 1;
    const fav = B('[data-n="fav"]'), uu = aba().u; fav.textContent = FAVS.some(f => f.u === uu) ? "★" : "☆"; fav.disabled = !uu || uu === "inicio" || uu.startsWith("busca?q=");
    B(".nav-favs").innerHTML = FAVS.length ? FAVS.map(f => `<button data-fav="${esc(f.u)}">★ ${esc(f.t)}</button>`).join("") : '<span>Favoritos: toque na estrela ☆ para guardar uma página aqui.</span>';
  };
  j.novaAba = u => { j.abas.push({ hist: [], pos: -1 }); j.atualA = j.abas.length - 1; j.ir(u || "inicio"); marca("nova-aba"); };
  j.corpo.querySelector(".nav-abas").addEventListener("click", e => {
    const x = e.target.closest("[data-x]"); if (x) { e.stopPropagation(); const k = +x.dataset.x; j.abas.splice(k, 1); marca("fechou-aba"); if (!j.abas.length) return fechar(j); j.atualA = Math.min(j.atualA, j.abas.length - 1); return j.ir(aba().hist[aba().pos], true); }
    if (e.target.closest(".nav-mais")) return j.novaAba();
    const a = e.target.closest("[data-a]"); if (a) { j.atualA = +a.dataset.a; j.ir(aba().hist[aba().pos], true); marca("trocou-aba"); }
  });
  j.corpo.querySelector(".nav-ctl").addEventListener("click", e => {
    const b = e.target.closest("[data-n]"); if (!b || b.disabled) return; const a = aba();
    if (b.dataset.n === "voltar") { a.pos--; j.ir(a.hist[a.pos], true); marca("voltou-pagina"); }
    if (b.dataset.n === "avancar") { a.pos++; j.ir(a.hist[a.pos], true); }
    if (b.dataset.n === "recarregar") j.ir(a.hist[a.pos], true);
    if (b.dataset.n === "fav") { const k = FAVS.findIndex(f => f.u === a.u); if (k >= 0) { FAVS.splice(k, 1); marca("desfavoritou"); } else { FAVS.push({ u: a.u, t: a.t }); marca("favoritou", { url: a.u }); aviso("Página guardada nos Favoritos"); } desenharAbas(); }
    if (b.dataset.n === "downs") painelDownloads(j, b);
  });
  ender.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); marca("digitou-endereco", { url: ender.value }); j.ir(ender.value); ender.blur(); } });
  j.corpo.querySelector(".nav-pag").addEventListener("click", e => {
    const a = e.target.closest("[data-ir]"); if (a) { e.preventDefault(); marca("clicou-link", { url: a.dataset.ir }); return j.ir(a.dataset.ir); }
    const d = e.target.closest("[data-baixar]"); if (d) { const f = novoArq("down", nomeLivre("down", d.dataset.baixar), "pdf", d.dataset.capa ? { capa: d.dataset.capa } : {}); DOWNS.unshift(f.id); marca("baixou", { id: f.id, nome: f.nome }); aviso(`Download concluído: ${f.nome} (pasta Downloads)`); redesenhar(); }
  });
  j.corpo.querySelector(".nav-favs").addEventListener("click", e => { const b = e.target.closest("[data-fav]"); if (b) { marca("abriu-favorito", { url: b.dataset.fav }); j.ir(b.dataset.fav); } });
  j.corpo.querySelector(".nav-pag").addEventListener("submit", e => { if (!e.target.matches("[data-busca]")) return; e.preventDefault(); const q = e.target.q.value.trim(); if (q) j.ir("busca?q=" + encodeURIComponent(q)); });
  j.novaAba(url); return j;
}

function abrir(app, arg) { fecharIniciar(); if (EXT[app]) return EXT[app](arg); if (app === "explorador") return abrirExplorador(arg); if (app === "notas") return abrirNotas(arg); if (app === "navegador") return abrirNavegador(arg); if (app === "fotos") { const f = arg || (filhos("imgs").find(x => x.tipo === "img") || {}).id; if (f) return abrirFotos(f); return aviso("Não há fotos na pasta Imagens."); } }

/* ---------------- pen drive ---------------- */
let penConectado = false;
function penDrive() {
  const b = $("#b-pen");
  if (!penConectado) {
    penConectado = true; b.classList.add("on"); marca("conectou-pen");
    const a = $("#pendrive-aviso"); a.innerHTML = `<b>PEN DRIVE (E:)</b><p style="margin:6px 0 10px">Pen drive conectado. O que você quer fazer?</p><button class="bt-pen-abrir" style="border:1px solid #0067c0;background:#0067c0;color:#fff;padding:7px 12px;border-radius:5px">Abrir pasta</button> <button class="bt-pen-ok" style="border:1px solid #bbb;background:#fff;padding:7px 12px;border-radius:5px">Agora não</button>`; a.classList.add("on");
    a.querySelector(".bt-pen-abrir").onclick = () => { a.classList.remove("on"); abrirExplorador("pen"); }; a.querySelector(".bt-pen-ok").onclick = () => a.classList.remove("on");
  } else {
    const r = b.getBoundingClientRect();
    mostrarMenu(r.left - 120, r.top - 96, [["Ejetar PEN DRIVE (E:)", () => { penConectado = false; b.classList.remove("on"); marca("ejetou-pen"); aviso("Pode retirar o pen drive com segurança."); redesenhar(); }], ["Abrir pasta", () => abrirExplorador("pen")]]);
  }
  redesenhar();
}

/* ---------------- ligar, bloquear, desligar ---------------- */
const PIN = "1234";
function desligar() { fecharIniciar(); JAN.slice().forEach(j => fechar(j, true)); const o = $("#off"); o.querySelector("p").textContent = "Desligando..."; o.querySelector("button").hidden = true; o.classList.add("on"); marca("desligou"); setTimeout(() => { o.querySelector("p").textContent = "O computador está desligado. Aperte o botão para ligar."; o.querySelector("button").hidden = false; }, 1400); }
function ligar() { $("#off").classList.remove("on"); const b = $("#bloq"); b.classList.add("on"); b.classList.remove("login"); marca("ligou"); }
function bloquear() { fecharIniciar(); const b = $("#bloq"); b.classList.add("on"); b.classList.remove("login"); marca("bloqueou"); }
function telaLogin() { const b = $("#bloq"); if (b.classList.contains("login")) return; b.classList.add("login"); marca("desbloqueou"); const i = b.querySelector("input"); i.value = ""; ajustarEntrada(i); setTimeout(() => i.focus(), 80); }
function entrar() { const b = $("#bloq"), i = b.querySelector("input"); if (i.value !== PIN) { b.querySelector(".erro").textContent = "PIN incorreto. Tente de novo."; marca("errou-pin"); i.value = ""; return; } b.querySelector(".erro").textContent = ""; b.classList.remove("on", "login"); marca("entrou"); }

/* ---------------- mouse virtual (touchpad na tela) ---------------- */
let cur = { x: 300, y: 200 }, botaoPreso = null, alvoBaixo = null;
function moverCursor(dx, dy) { const t = tela.getBoundingClientRect(); cur.x = Math.max(0, Math.min(t.width - 4, cur.x + dx)); cur.y = Math.max(0, Math.min(t.height - 4, cur.y + dy)); const c = $("#cursor"); c.style.transform = `translate(${cur.x}px,${cur.y}px)`; }
function pontoTela() { const t = tela.getBoundingClientRect(); return { x: t.left + cur.x + 1, y: t.top + cur.y + 1 }; }
function elNoCursor() { const p = pontoTela(); const els = ["#touchpad", "#cursor"].map(s => $(s)); els.forEach(e => e.style.visibility = "hidden"); const el = document.elementFromPoint(p.x, p.y); els.forEach(e => e.style.visibility = ""); return el; }
function evento(el, tipo, extra = {}) {
  const p = pontoTela(), o = Object.assign({ bubbles: true, cancelable: true, clientX: p.x, clientY: p.y, button: 0, buttons: tipo === "pointerup" ? 0 : 1, pointerType: "mouse", pointerId: 99, isPrimary: true }, extra);
  virtual = true; try { el.dispatchEvent(tipo.startsWith("pointer") ? new PointerEvent(tipo, o) : new MouseEvent(tipo, o)); } finally { virtual = false; }
}
function virtualBaixo() { const el = elNoCursor(); if (!el) return; alvoBaixo = el; evento(el, "pointerdown"); evento(el, "mousedown"); if (el.matches("input,textarea,select")) el.focus(); }
function virtualMove() { if (!alvoBaixo) return; evento(document.elementFromPoint(pontoTela().x, pontoTela().y) || document, "pointermove"); }
function virtualCima() { if (!alvoBaixo) return; const el = elNoCursor() || alvoBaixo; evento(el, "pointerup"); evento(el, "mouseup"); if (el === alvoBaixo || alvoBaixo.contains(el) || el.contains(alvoBaixo)) evento(el, "click"); alvoBaixo = null; }
function virtualClique() { virtualBaixo(); virtualCima(); marca("clique-virtual"); }
function virtualDireito() { const el = elNoCursor(); if (!el) return; evento(el, "contextmenu", { button: 2 }); marca("direito-virtual"); }
function montarTouchpad() {
  const tp = $("#touchpad"), pad = tp.querySelector(".pad"); let ult = null, ini = null, mov = 0;
  let padId = null;
  pad.addEventListener("pointerdown", e => { e.preventDefault(); try { pad.setPointerCapture(e.pointerId); } catch (x) {} padId = e.pointerId; ult = { x: e.clientX, y: e.clientY }; ini = { t: Date.now() }; mov = 0; });
  pad.addEventListener("pointermove", e => { if (!ult || e.pointerId !== padId) return; const dx = e.clientX - ult.x, dy = e.clientY - ult.y; ult = { x: e.clientX, y: e.clientY }; mov += Math.abs(dx) + Math.abs(dy); const ac = Math.abs(dx) + Math.abs(dy) > 8 ? 2.4 : 1.6; moverCursor(dx * ac, dy * ac); if (botaoPreso === "esq") virtualMove(); });
  pad.addEventListener("pointerup", e => { if (e.pointerId !== padId) return; if (ini && mov < 8 && Date.now() - ini.t < 300 && !botaoPreso) virtualClique(); ult = null; });
  pad.addEventListener("pointercancel", () => { ult = null; });
  const be = tp.querySelector('[data-b="esq"]'), bd = tp.querySelector('[data-b="dir"]');
  be.addEventListener("pointerdown", e => { e.preventDefault(); botaoPreso = "esq"; be.classList.add("on"); virtualBaixo(); });
  const solta = () => { if (botaoPreso !== "esq") return; botaoPreso = null; be.classList.remove("on"); virtualCima(); marca("clique-virtual"); };
  be.addEventListener("pointerup", solta); be.addEventListener("pointercancel", solta); be.addEventListener("pointerleave", () => { if (botaoPreso === "esq" && !ult) solta(); });
  bd.addEventListener("pointerdown", e => { e.preventDefault(); bd.classList.add("on"); virtualDireito(); });
  bd.addEventListener("pointerup", () => bd.classList.remove("on"));
  // mover o touchpad pela alça
  const pega = tp.querySelector(".pega");
  pega.addEventListener("pointerdown", e => { e.preventDefault(); const r = tp.getBoundingClientRect(), t = tela.getBoundingClientRect(), x0 = e.clientX, y0 = e.clientY;
    const mv = m => { tp.style.left = Math.max(0, Math.min(t.width - r.width, r.left - t.left + m.clientX - x0)) + "px"; tp.style.top = Math.max(0, Math.min(t.height - r.height - 48, r.top - t.top + m.clientY - y0)) + "px"; tp.style.right = "auto"; tp.style.bottom = "auto"; };
    const up = () => { document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); }; document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up); });
}
function alternarMouse(on) { const v = on === undefined ? !$("#touchpad").classList.contains("on") : on; $("#touchpad").classList.toggle("on", v); $("#cursor").classList.toggle("on", v); $("#b-mouse").classList.toggle("on", v); if (v) { moverCursor(0, 0); marca("ligou-mouse"); } }

/* ---------------- teclado virtual ABNT2 ---------------- */
const LINHAS = [
  [["'", '"'], ["1", "!"], ["2", "@"], ["3", "#"], ["4", "$"], ["5", "%"], ["6", "¨"], ["7", "&"], ["8", "*"], ["9", "("], ["0", ")"], ["-", "_"], ["=", "+"], ["Backspace", "", "w2", "⌫ Apagar"]],
  [["Tab", "", "w15", "Tab"], ["q"], ["w"], ["e"], ["r"], ["t"], ["y"], ["u"], ["i"], ["o"], ["p"], ["´", "`"], ["[", "{"], ["Enter", "", "w15", "Enter ↵"]],
  [["CapsLock", "", "w2", "Caps Lock"], ["a"], ["s"], ["d"], ["f"], ["g"], ["h"], ["j"], ["k"], ["l"], ["ç"], ["~", "^"], ["]", "}"]],
  [["Shift", "", "w2", "⇧ Shift"], ["\\", "|"], ["z"], ["x"], ["c"], ["v"], ["b"], ["n"], ["m"], [",", "<"], [".", ">"], [";", ":"], ["/", "?"], ["ArrowUp", "", "", "↑"]],
  [["Control", "", "w15", "Ctrl"], ["Alt", "", "w15", "Alt"], [" ", "", "w6", "Espaço"], ["Delete", "", "w15", "Delete"], ["ArrowLeft", "", "", "←"], ["ArrowDown", "", "", "↓"], ["ArrowRight", "", "", "→"], ["Fechar", "", "w15", "Fechar"]]
];
const MORTAS = { "´": { a: "á", e: "é", i: "í", o: "ó", u: "ú", A: "Á", E: "É", I: "Í", O: "Ó", U: "Ú" }, "`": { a: "à", A: "À" }, "~": { a: "ã", o: "õ", n: "ñ", A: "Ã", O: "Õ" }, "^": { a: "â", e: "ê", o: "ô", A: "Â", E: "Ê", O: "Ô" } };
let tk = { shift: false, caps: false, ctrl: false, morta: null }, focoTexto = null;
document.addEventListener("focusin", e => { if (e.target.matches("input,textarea,[contenteditable=true]")) { focoTexto = e.target; ajustarEntrada(e.target); if (tecladoAberto()) setTimeout(() => { try { e.target.scrollIntoView({ block: "nearest" }); } catch (x) {} }, 60); } });
function tecladoAberto() { return $("#teclado").classList.contains("on"); }
function ajustarEntrada(el) { if (!el) return; if (tecladoAberto() && MODO === "tablet") el.setAttribute("inputmode", "none"); else el.removeAttribute("inputmode"); }
function montarTeclado() {
  const t = $("#teclado");
  t.innerHTML = LINHAS.map(l => `<div class="lin">${l.map(([k, s, w, rot]) => `<button data-k="${esc(k)}" class="${w || ""} ${rot ? "esp" : ""}">${rot ? esc(rot) : (s ? `<small>${esc(s)}</small>` : "") + esc(k === k.toLowerCase() && k.length === 1 && /[a-zç]/.test(k) ? k.toUpperCase() : k)}</button>`).join("")}</div>`).join("");
  t.addEventListener("pointerdown", e => { const b = e.target.closest("[data-k]"); if (!b) return; e.preventDefault(); teclaVirtual(b.dataset.k); });
}
function alvoTexto() { const a = document.activeElement; if (a && a.matches("input,textarea,[contenteditable=true]") && tela.contains(a)) return a; if (focoTexto && document.body.contains(focoTexto) && focoTexto.offsetParent) return focoTexto; return null; }
function teclaVirtual(k) {
  if (k === "Fechar") return alternarTeclado(false);
  if (k === "Shift") { tk.shift = !tk.shift; return pintarTeclado(); }
  if (k === "CapsLock") { tk.caps = !tk.caps; marca("caps"); return pintarTeclado(); }
  if (k === "Control") { tk.ctrl = !tk.ctrl; return pintarTeclado(); }
  if (k === "Alt") return;
  const alvo = alvoTexto();
  marca("tecla", { k, virtualTeclado: true });
  if (tk.ctrl && k.length === 1) {
    const l = k.toLowerCase(); tk.ctrl = false; pintarTeclado();
    if (alvo && alvo.tagName === "TEXTAREA" && "acvxz".includes(l)) return atalhoTexto(alvo, l, true);
    return document.dispatchEvent(new KeyboardEvent("keydown", { key: l, ctrlKey: true, bubbles: true }));
  }
  if (!alvo) { document.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true })); return; }
  if (k === "Enter" && alvo.tagName === "INPUT") { alvo.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true })); return; }
  if (alvo.isContentEditable) {
    const cmd = (c, v) => document.execCommand(c, false, v);
    if (k === "Backspace") cmd("delete"); else if (k === "Delete") cmd("forwardDelete"); else if (k === "Enter") cmd("insertParagraph"); else if (k === "Tab") cmd("insertText", "    ");
    else if (k.startsWith("Arrow")) return;
    else { const def = LINHAS.flat().find(x => x[0] === k); let ch = k;
      if (k.length === 1 && /[a-zç]/.test(k)) ch = (tk.shift !== tk.caps) ? k.toUpperCase() : k; else if (tk.shift && def && def[1]) ch = def[1];
      if (ch === "´" || ch === "`" || ch === "~" || ch === "^") { tk.morta = ch; tk.shift = false; return pintarTeclado(); }
      if (tk.morta) { const c = MORTAS[tk.morta][ch]; ch = c ? c : (ch === " " ? tk.morta : tk.morta + ch); tk.morta = null; }
      cmd("insertText", ch); tk.shift = false; }
    alvo.dispatchEvent(new Event("input", { bubbles: true })); return pintarTeclado();
  }
  const s = alvo.selectionStart, e2 = alvo.selectionEnd;
  if (k === "Backspace") { if (s === e2 && s > 0) alvo.setRangeText("", s - 1, s, "end"); else alvo.setRangeText("", s, e2, "end"); }
  else if (k === "Delete") { if (s === e2) alvo.setRangeText("", s, s + 1, "end"); else alvo.setRangeText("", s, e2, "end"); }
  else if (k === "ArrowLeft") { const p = Math.max(0, s - 1); alvo.setSelectionRange(p, p); return; }
  else if (k === "ArrowRight") { const p = Math.min(alvo.value.length, e2 + 1); alvo.setSelectionRange(p, p); return; }
  else if (k === "ArrowUp" || k === "ArrowDown") { const v = alvo.value, ini = v.lastIndexOf("\n", s - 1) + 1, col = s - ini; let p; if (k === "ArrowUp") { if (ini === 0) return; const iniA = v.lastIndexOf("\n", ini - 2) + 1; p = Math.min(iniA + col, ini - 1); } else { const fim = v.indexOf("\n", s); if (fim < 0) return; const fimB = v.indexOf("\n", fim + 1); p = Math.min(fim + 1 + col, fimB < 0 ? v.length : fimB); } alvo.setSelectionRange(p, p); return; }
  else if (k === "Tab") alvo.setRangeText("    ", s, e2, "end");
  else if (k === "Enter") alvo.setRangeText("\n", s, e2, "end");
  else {
    const def = LINHAS.flat().find(x => x[0] === k); let ch = k;
    if (k.length === 1 && /[a-zç]/.test(k)) ch = (tk.shift !== tk.caps) ? k.toUpperCase() : k;
    else if (tk.shift && def && def[1]) ch = def[1];
    if (ch === "´" || ch === "`" || ch === "~" || ch === "^") { tk.morta = ch; tk.shift = false; return pintarTeclado(); }
    if (tk.morta) { const c = MORTAS[tk.morta][ch]; ch = c ? c : (ch === " " ? tk.morta : tk.morta + ch); tk.morta = null; }
    alvo.setRangeText(ch, s, e2, "end"); tk.shift = false;
  }
  alvo.dispatchEvent(new Event("input", { bubbles: true })); pintarTeclado();
}
function pintarTeclado() { $$("#teclado [data-k]").forEach(b => { const k = b.dataset.k; b.classList.toggle("on", (k === "Shift" && tk.shift) || (k === "CapsLock" && tk.caps) || (k === "Control" && tk.ctrl) || (tk.morta && k === (tk.morta === "`" ? "´" : tk.morta === "^" ? "~" : tk.morta))); b.classList.toggle("alvo", teclasAlvo.includes(k)); }); }
let teclasAlvo = [];
function destacarTeclas(ks) { teclasAlvo = ks || []; pintarTeclado(); }
function alternarTeclado(on) { const v = on === undefined ? !tecladoAberto() : on; $("#teclado").classList.toggle("on", v); $("#b-teclado").classList.toggle("on", v); tela.classList.toggle("com-teclado", v); tela.style.setProperty("--kb", v ? $("#teclado").offsetHeight + "px" : "0px"); $$("input,textarea,[contenteditable=true]", tela).forEach(ajustarEntrada); if (v) { marca("abriu-teclado"); const a = alvoTexto(); if (a) { a.blur(); setTimeout(() => a.focus(), 30); } } }

/* teclado de verdade (computador) */
document.addEventListener("keydown", e => {
  if (e.isTrusted) marca("tecla", { k: e.key, origem: "teclado" });
  const emTexto = e.target.matches && (e.target.matches("input,textarea") || e.target.isContentEditable);
  if (EXT_TECLA.some(f => f(e) === false)) return;
  if ($("#bloq").classList.contains("on") && !$("#bloq").classList.contains("login")) { telaLogin(); return; }
  if (emTexto) return;
  const k = (e.key || "").toLowerCase(), j = JAN.find(x => x.foco && !x.min);
  if (e.ctrlKey && j && j.app === "explorador") { if (k === "c") copiarSel("copiar"); if (k === "x") copiarSel("recortar"); if (k === "v") colarEm(j.atual); if (k === "a") selecionar(j.atual, filhos(j.atual).map(f => f.id)); }
  if (k === "delete" && selecao.ids.filter(achar).length) excluir(selecao.ids.filter(achar));
  if (k === "f2" && selecao.ids.length === 1 && achar(selecao.ids[0])) { e.preventDefault(); renomear(selecao.ids[0]); }
  if (k === "enter" && selecao.ids.length === 1) { const id = selecao.ids[0]; abrirItem(id, !!achar(id)); }
});

/* ---------------- missões ---------------- */
let M = null, passo = 0, concluida = false;
const API = {
  get FS() { return FS; }, achar, filhos, caminho, feito: () => feito, log: () => log, janelas: () => JAN, modo: MODO,
  tem: t => feito.has(t), temVirtual: t => feito.has(t + ":virtual"),
  arquivo: (nome, pai) => FS.find(f => f.nome.toLowerCase() === nome.toLowerCase() && (!pai || f.pai === pai)),
  noLugar: (nome, pai) => FS.some(f => f.nome.toLowerCase() === nome.toLowerCase() && f.pai === pai),
  textoNotas: () => JAN.filter(j => j.app === "notas").map(j => j.ta.value).join("\n"),
  aberto: app => JAN.some(j => j.app === app && !j.min), abertoAlgum: app => JAN.some(j => j.app === app),
  conta: t => log.filter(l => l.tipo === t).length, fundo: () => ["fundo-macuco","fundo-bacia","fundo-azul"].find(c => tela.classList.contains(c)) || "",
  penConectado: () => penConectado
};
function iniciarMissao(id) {
  const D = (window.MISSOES || {})[id]; if (!D) return;
  M = Object.assign({}, D, { passos: D.passos.filter(p => !p.so || p.so === MODO).map(p => Object.assign({}, p, { t: typeof p.t === "object" ? p.t[MODO] || p.t.pc : p.t })) }); passo = 0; concluida = false; feito = new Set(); log = [];
  fsInicial(); JAN.slice().forEach(j => fechar(j, true)); FAVS = []; DOWNS = []; EXT_RESET.forEach(f => f()); feito = new Set(); log = []; tela.classList.remove("fundo-macuco","fundo-bacia","fundo-azul"); penConectado = false; $("#b-pen") && $("#b-pen").classList.remove("on");
  $("#off").classList.remove("on"); $("#bloq").classList.remove("on", "login"); alternarMouse(false); alternarTeclado(false); destacarTeclas([]);
  concluida = true; if (D.preparar) D.preparar(SIM); concluida = false;
  feito = new Set(); log = [];
  redesenhar();
  const m = $("#missao"); m.classList.add("on"); m.classList.remove("ok");
  m.innerHTML = `<div class="m-cab"><span>Missão</span><button data-m="mini">Esconder</button></div><div class="m-corpo"><h5>${esc(D.titulo)}</h5>${(typeof D.intro === "object" ? D.intro[MODO] : D.intro) ? `<p style="margin:0 0 8px;font-size:12.5px">${typeof D.intro === "object" ? D.intro[MODO] : D.intro}</p>` : ""}<ol>${M.passos.map((p, k) => `<li data-p="${k}"><span class="ck"></span><span>${p.t}</span></li>`).join("")}</ol><div class="fim">Missão cumprida!</div><div class="m-acoes"><button data-m="reset">Recomeçar</button></div></div>`;
  m.querySelector('[data-m="mini"]').onclick = () => { m.classList.toggle("mini"); m.querySelector('[data-m="mini"]').textContent = m.classList.contains("mini") ? "Mostrar" : "Esconder"; };
  m.querySelector('[data-m="reset"]').onclick = () => iniciarMissao(id);
  const cab = m.querySelector(".m-cab");
  cab.addEventListener("pointerdown", e => { if (e.target.closest("button")) return; e.preventDefault(); const r = m.getBoundingClientRect(), t = tela.getBoundingClientRect(), x0 = e.clientX, y0 = e.clientY;
    const mv = ev => { m.style.left = Math.max(0, Math.min(t.width - r.width, r.left - t.left + ev.clientX - x0)) + "px"; m.style.top = Math.max(0, Math.min(t.height - 60, r.top - t.top + ev.clientY - y0)) + "px"; m.style.bottom = "auto"; };
    const up = () => { document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); }; document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up); });
  pintarMissao();
}
function pintarMissao() {
  if (!M) return;
  $$("#missao li").forEach((li, k) => { li.classList.toggle("feito", k < passo || concluida); li.classList.toggle("agora", k === passo && !concluida); li.querySelector(".ck").textContent = k < passo || concluida ? "✓" : ""; });
  const atual = M.passos[passo]; destacarTeclas(!concluida && atual && atual.teclas ? atual.teclas : []);
}
function conferir() {
  if (!M || concluida) return;
  let mudou = false;
  while (passo < M.passos.length) { let ok = false; try { ok = M.passos[passo].ok(API); } catch (e) { ok = false; } if (!ok) break; passo++; mudou = true; }
  if (passo >= M.passos.length) { concluida = true; $("#missao").classList.add("ok"); $("#missao").classList.remove("mini"); try { parent.postMessage({ pcaSim: { missao: P.get("missao"), ok: true } }, "*"); } catch (e) {} aviso("Missão cumprida!"); }
  if (mudou || concluida) pintarMissao();
}

/* ---------------- montagem ---------------- */
function montar() {
  tela.innerHTML = `<div id="desk" data-drop="desk" data-fundo></div>
  <div id="barra"><div class="esq"></div><div class="centro"></div><div class="dir"><button class="bandeja" id="b-mouse" title="Mouse virtual">Mouse</button><button class="bandeja" id="b-teclado" title="Teclado virtual">Teclado</button><button class="bandeja" id="b-pen" title="Pen drive">Pen drive</button><button class="bandeja" id="relogio"></button></div></div>
  <div id="iniciar" role="dialog" aria-label="Menu Iniciar"><input id="ini-busca" placeholder="Digite aqui para pesquisar" autocomplete="off" autocapitalize="off" spellcheck="false"><h4 id="ini-titulo">Fixados</h4><div class="fixos" id="ini-fixos"></div><div class="ini-rodape"><div class="usu"><span class="av"></span><b>Estudante</b></div><button id="ini-power" aria-label="Ligar/Desligar" title="Ligar/Desligar">${I.power}</button></div></div>
  <div id="ctx" role="menu"></div><div id="fantasma"></div><div id="aviso" role="status"></div><div id="pendrive-aviso"></div>
  <div id="missao"></div>
  <div id="off"><p>O computador está desligado. Aperte o botão para ligar.</p><button aria-label="Ligar o computador">${I.power}</button></div>
  <div id="bloq"><div class="hora"></div><div class="data"></div><div class="dica">Toque ou clique na tela, ou aperte uma tecla, para entrar</div><div class="entrar"><div class="av"></div><b style="font-size:22px">Estudante</b><input type="password" inputmode="numeric" placeholder="PIN" aria-label="PIN" maxlength="8"><div class="erro"></div><button>Entrar</button><small>PIN de treino: 1234</small></div></div>
  <div id="teclado"></div>
  <div id="touchpad"><div class="pega" aria-label="Arrastar o touchpad"></div><div class="pad">Deslize o dedo aqui para mover a setinha · toque = clique</div><div class="bts"><button data-b="esq">Esquerdo</button><button data-b="dir">Direito</button></div></div>
  <div id="cursor">${I.seta}</div>`;
  $("#ini-busca").addEventListener("input", e => listarIniciar(e.target.value.trim()));
  $("#ini-busca").addEventListener("keydown", e => { if (e.key === "Enter") { const b = $("#ini-fixos [data-p]"); if (b) b.click(); } });
  $("#ini-power").onclick = e => { const r = e.currentTarget.getBoundingClientRect(); mostrarMenu(r.left - 80, r.top - 130, [["Bloquear", bloquear], ["Desligar", desligar], ["Reiniciar", () => { desligar(); setTimeout(ligar, 1800); }]]); };
  $("#off button").onclick = ligar;
  $("#bloq").addEventListener("click", e => { if (!$("#bloq").classList.contains("login")) telaLogin(); });
  $("#bloq .entrar button").onclick = entrar;
  $("#bloq input").addEventListener("keydown", e => { if (e.key === "Enter") entrar(); e.stopPropagation(); });
  $("#b-mouse").onclick = () => alternarMouse(); $("#b-teclado").onclick = () => alternarTeclado(); $("#b-pen").onclick = penDrive;
  if (MODO !== "tablet") $("#b-mouse").hidden = true;
  const desk = $("#desk");
  desk.addEventListener("pointerdown", e => { if (e.target === desk) { selecionar("desk", []); fecharMenus(); fecharIniciar(); } });
  desk.addEventListener("contextmenu", e => { if (e.target.closest(".ico")) return; e.preventDefault(); menuFundo("desk", e.clientX, e.clientY); });
  fundoLongo(desk, (x, y) => menuFundo("desk", x, y));
  tela.addEventListener("pointerdown", e => { if (!e.target.closest("#ctx")) fecharMenus(); if (!e.target.closest("#iniciar,#b-iniciar,#b-busca")) fecharIniciar(); });
  tela.addEventListener("contextmenu", e => e.preventDefault());
  montarTouchpad(); montarTeclado();
  fsInicial(); barra(); redesenhar();
  const mid = P.get("missao"); if (mid) iniciarMissao(mid);
}

const SIM = {
  API, FS: () => FS, novoArq, achar, filhos, abrir, abrirExplorador, abrirNotas, abrirNavegador, desligar, ligar, bloquear, alternarMouse, alternarTeclado,
  iniciarMissao, excluir, esvaziar, personalizar, set desligado(v) { if (v) { $("#off").classList.add("on"); } },
  estadoInicial: { desligar: () => { $("#off").classList.add("on"); } }
};
window.SIM = SIM;
const KIT = { I, APPS, PROGRAMAS, ATALHOS, FIXOS, PAGINAS, BUSCA, API, SIM, EXT, EXT_TIPO, EXT_RESET, EXT_TECLA, MODO, tela, $, $$, esc,
  criarJanela, fechar, focar, marca, novoArq, achar, filhos, caminho, nomeLivre, redesenhar, aviso, dialogo, mostrarMenu, abrirExplorador, abrirNavegador, abrirItem, ajustarEntrada, alternarTeclado,
  get FS() { return FS; }, get JAN() { return JAN; }, get log() { return log; } };
const EXT_POS = []; KIT.EXT_POS = EXT_POS;
if (window.SIM_EXT) window.SIM_EXT.forEach(f => f(KIT));
montar(); EXT_POS.forEach(f => f());
})();
