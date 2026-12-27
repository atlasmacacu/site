/* Computador do Atlas — aplicativos dos módulos 7 a 9 (parte 2):
   Editor de texto, Planilhas e Apresentações, parecidos com os editores on-line
   (salvam sozinhos na Nuvem do Atlas). */
window.SIM_EXT = window.SIM_EXT || [];
window.SIM_EXT.push(function (K) {
"use strict";
const { I, APPS, PROGRAMAS, API, EXT, EXT_TIPO, MODO, tela, $, $$, esc, criarJanela, fechar, marca, novoArq, achar, filhos, nomeLivre, redesenhar, aviso, dialogo, mostrarMenu, ajustarEntrada } = K;

Object.assign(I, {
  doc: '<svg viewBox="0 0 48 48"><path d="M11 4h18l10 10v30H11z" fill="#4a86e8"/><path d="M29 4v10h10" fill="#a8c7fa"/><path d="M16 23h17M16 28h17M16 33h11" stroke="#fff" stroke-width="2.4"/></svg>',
  plan: '<svg viewBox="0 0 48 48"><path d="M11 4h18l10 10v30H11z" fill="#1e9e5a"/><path d="M29 4v10h10" fill="#9fdcbb"/><rect x="15" y="21" width="19" height="15" fill="none" stroke="#fff" stroke-width="2"/><path d="M15 28.5h19M24.5 21v15" stroke="#fff" stroke-width="2"/></svg>',
  apres: '<svg viewBox="0 0 48 48"><path d="M11 4h18l10 10v30H11z" fill="#f4b400"/><path d="M29 4v10h10" fill="#fde29a"/><rect x="15" y="22" width="19" height="13" rx="1.5" fill="none" stroke="#fff" stroke-width="2.4"/></svg>'
});
Object.assign(APPS, { documento: { nome: "Editor de texto", ico: "doc" }, planilha: { nome: "Planilhas", ico: "plan" }, apresentacao: { nome: "Apresentações", ico: "apres" } });
PROGRAMAS.splice(4, 0, ["documento", "Editor de texto"], ["planilha", "Planilhas"], ["apresentacao", "Apresentações"]);

const DEF = {
  documento: { tipo: "doc", rot: "documento", novo: "Documento sem título", criar: () => ({ html: "<p><br></p>" }) },
  planilha: { tipo: "plan", rot: "planilha", novo: "Planilha sem título", criar: () => ({ cel: {} }) },
  apresentacao: { tipo: "apres", rot: "apresentação", novo: "Apresentação sem título", criar: () => ({ slides: [{ tit: "", txt: "", img: null }], tema: "mata" }) }
};
/* tela inicial de cada editor: arquivos recentes + novo */
function inicio(app) {
  const D = DEF[app], j = criarJanela(app, APPS[app].nome, 720, 470);
  const lista = K.FS.filter(f => f.tipo === D.tipo && f.pai !== "lixeira");
  j.corpo.innerHTML = `<div class="ini-app"><h2>${APPS[app].nome}</h2><p class="mut">Os arquivos ficam salvos sozinhos na <b>Nuvem do Atlas</b>, como num editor on-line.</p>
    <div class="ini-grade"><button class="ini-novo" data-novo>${I[D.tipo]}<b>${app === "apresentacao" ? "Nova" : "Novo"} ${D.rot}</b><small>em branco</small></button>
    ${lista.map(f => `<button data-id="${f.id}">${I[D.tipo]}<b>${esc(f.nome)}</b><small>${esc(K.caminho(f.pai).join(" › "))}</small></button>`).join("")}</div></div>`;
  j.corpo.querySelector("[data-novo]").onclick = () => { const f = novoArq("nuvem", nomeLivre("nuvem", D.novo), D.tipo, D.criar()); marca("criou-arquivo", { app, nome: f.nome, id: f.id }); redesenhar(); fechar(j, true); EXT_TIPO[D.tipo](f.id); };
  j.corpo.querySelectorAll("[data-id]").forEach(b => b.onclick = () => { fechar(j, true); EXT_TIPO[D.tipo](b.dataset.id); });
  return j;
}
/* cabeçalho comum: nome editável + "salvo" */
function cabecalho(j, f, extra = "") {
  return `<div class="doc-topo"><span class="doc-ic">${I[f.tipo]}</span><input class="doc-nome" aria-label="Nome do arquivo" value="${esc(f.nome)}" spellcheck="false"><span class="doc-salvo">Salvo na Nuvem do Atlas</span>${extra}</div>`;
}
function ligarNome(j, f) {
  const n = j.corpo.querySelector(".doc-nome"); ajustarEntrada(n);
  const ok = () => { const v = n.value.trim(); if (v && v !== f.nome) { f.nome = nomeLivre(f.pai, v, f.id); n.value = f.nome; j.setTitulo(f.nome + " - " + APPS[j.app].nome); marca("renomeou-arquivo", { app: j.app, nome: f.nome }); redesenhar(); } else n.value = f.nome; };
  n.addEventListener("change", ok); n.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); n.blur(); ok(); } });
}
function salvo(j) { const s = j.corpo.querySelector(".doc-salvo"); if (!s) return; s.textContent = "Salvando..."; clearTimeout(j.tS); j.tS = setTimeout(() => { s.textContent = "Salvo na Nuvem do Atlas"; }, 600); }

/* ======================================================================
   EDITOR DE TEXTO
   ====================================================================== */
const SVG_AL = { justifyLeft: "M3 5h14M3 9h9M3 13h14M3 17h9", justifyCenter: "M3 5h14M6 9h8M3 13h14M6 17h8", justifyRight: "M3 5h14M8 9h9M3 13h14M8 17h9" };
const alIco = c => `<svg viewBox="0 0 20 22" width="18" height="18"><path d="${SVG_AL[c]}" stroke="currentColor" stroke-width="2"/></svg>`;
function abrirDocumento(id) {
  const f = achar(id); if (!f) return inicio("documento");
  const j = criarJanela("documento", f.nome + " - Editor de texto", 820, 540); j.arq = f.id;
  j.corpo.innerHTML = cabecalho(j, f, '<button class="doc-comp" data-a="compartilhar">Compartilhar</button>') +
    `<div class="menu-app"><button data-m="arquivo">Arquivo</button><button data-m="inserir">Inserir</button></div>
    <div class="doc-barra" role="toolbar">
      <button data-c="undo" title="Desfazer">↶</button><button data-c="redo" title="Refazer">↷</button><span class="sep"></span>
      <select data-c="estilo" aria-label="Estilo do parágrafo"><option value="p">Texto normal</option><option value="h1">Título</option><option value="h2">Subtítulo</option></select><span class="sep"></span>
      <button data-c="bold" title="Negrito (Ctrl + N)"><b>N</b></button><button data-c="italic" title="Itálico"><i>I</i></button><button data-c="underline" title="Sublinhado"><u>S</u></button>
      <label class="doc-cor" title="Cor do texto">A<input type="color" data-c="cor" value="#c0392b"></label><span class="sep"></span>
      <button data-c="justifyLeft" title="Alinhar à esquerda">${alIco("justifyLeft")}</button><button data-c="justifyCenter" title="Centralizar">${alIco("justifyCenter")}</button><button data-c="justifyRight" title="Alinhar à direita">${alIco("justifyRight")}</button>
      <button data-c="insertUnorderedList" title="Lista com marcadores">• ≡</button><span class="sep"></span>
      <button data-c="img" title="Inserir imagem">🖼 Imagem</button><button data-c="tabela" title="Inserir tabela">▦ Tabela</button>
    </div><div class="doc-area"><div class="doc-pag" contenteditable="true" spellcheck="false"></div></div>`;
  const ed = j.corpo.querySelector(".doc-pag"); ed.innerHTML = f.html || "<p><br></p>"; j.ed = ed; ajustarEntrada(ed);
  try { document.execCommand("defaultParagraphSeparator", false, "p"); document.execCommand("styleWithCSS", false, false); } catch (e) {}
  ligarNome(j, f);
  let rng = null;
  const guardar = () => { const s = getSelection(); if (s.rangeCount && ed.contains(s.anchorNode)) rng = s.getRangeAt(0).cloneRange(); };
  document.addEventListener("selectionchange", guardar);
  const restaurar = () => { ed.focus(); const s = getSelection(); s.removeAllRanges(); if (rng && ed.contains(rng.startContainer)) s.addRange(rng); else { const r = document.createRange(); r.selectNodeContents(ed); r.collapse(false); s.addRange(r); } };
  const mudou = () => { f.html = ed.innerHTML; salvo(j); clearTimeout(j.tM); j.tM = setTimeout(() => marca("editou-doc", { nome: f.nome }), 250); };
  ed.addEventListener("input", mudou);
  ed.addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "n") { e.preventDefault(); cmd("bold"); } if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "i") { e.preventDefault(); cmd("italic"); } if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") { e.preventDefault(); cmd("underline"); } });
  const cmd = (c, v) => {
    restaurar();
    if (c === "estilo") document.execCommand("formatBlock", false, "<" + v + ">");
    else if (c === "cor") document.execCommand("foreColor", false, v);
    else document.execCommand(c, false, v || null);
    guardar(); mudou(); marca("formatou", { c, v: v || "" });
  };
  const barra = j.corpo.querySelector(".doc-barra");
  barra.addEventListener("pointerdown", e => { if (e.target.closest("button")) e.preventDefault(); });
  barra.addEventListener("click", e => {
    const b = e.target.closest("button[data-c]"); if (!b) return; const c = b.dataset.c;
    if (c === "img") return inserirImagem(); if (c === "tabela") return inserirTabela();
    cmd(c);
  });
  barra.querySelector('[data-c="estilo"]').addEventListener("change", e => cmd("estilo", e.target.value));
  barra.querySelector('[data-c="cor"]').addEventListener("input", e => cmd("cor", e.target.value));
  const inserirImagem = () => K.escolherArquivo("Inserir imagem", ["imgs", "nuvem", "down", "desk"], x => x.tipo === "img", im => { restaurar(); document.execCommand("insertHTML", false, `<img src="${im.src}" alt="${esc(im.leg || im.nome)}"><p><br></p>`); mudou(); marca("inseriu-imagem", { app: "documento", nome: im.nome }); });
  const inserirTabela = () => dialogo(`<h3>Inserir tabela</h3><p><label>Linhas <input type="number" data-l value="3" min="1" max="10" style="width:70px"></label> &nbsp; <label>Colunas <input type="number" data-k value="2" min="1" max="6" style="width:70px"></label></p><div class="bts"><button class="pri" data-ok>Inserir</button><button data-x>Cancelar</button></div>`, (d, fe) => {
    d.querySelector("[data-x]").onclick = fe;
    d.querySelector("[data-ok]").onclick = () => { const L = Math.max(1, Math.min(10, +d.querySelector("[data-l]").value || 3)), C = Math.max(1, Math.min(6, +d.querySelector("[data-k]").value || 2)); fe(); restaurar();
      document.execCommand("insertHTML", false, `<table class="doc-tab"><tbody>${Array.from({ length: L }, () => `<tr>${Array.from({ length: C }, () => "<td><br></td>").join("")}</tr>`).join("")}</tbody></table><p><br></p>`); mudou(); marca("inseriu-tabela", { l: L, c: C }); };
  });
  j.corpo.querySelector('[data-a="compartilhar"]').onclick = () => compartilhar(f);
  j.corpo.querySelector(".menu-app").addEventListener("click", e => {
    const b = e.target.closest("[data-m]"); if (!b) return; const r = b.getBoundingClientRect();
    if (b.dataset.m === "inserir") return mostrarMenu(r.left, r.bottom, [["Imagem", inserirImagem], ["Tabela", inserirTabela], ["Linha horizontal", () => { restaurar(); document.execCommand("insertHorizontalRule"); mudou(); }]]);
    mostrarMenu(r.left, r.bottom, [["Novo documento", () => inicio("documento")], ["Compartilhar", () => compartilhar(f)], "-", ["Baixar como PDF (.pdf)", () => baixar(f, "pdf")], ["Baixar como Word (.docx)", () => baixar(f, "docx")], "-", ["Imprimir", () => dialogo(`<h3>Imprimir</h3><p>Impressora da sala de informática · 1 cópia</p><div class="bts"><button class="pri" data-x>Imprimir</button></div>`, (d, fe) => d.querySelector("[data-x]").onclick = () => { fe(); marca("imprimiu", { nome: f.nome }); aviso("Enviado para a impressora (de mentira)."); })]]);
  });
  const fecharOrig = j.antesDeFechar; j.antesDeFechar = () => { document.removeEventListener("selectionchange", guardar); return fecharOrig ? fecharOrig() : true; };
  marca("abriu-arquivo", { app: "documento", nome: f.nome, id: f.id });
  setTimeout(() => { ed.focus(); restaurar(); }, 50);
  return j;
}
function baixar(f, ext) {
  const nome = nomeLivre("down", f.nome + "." + ext);
  const n = novoArq("down", nome, ext === "pdf" ? "pdf" : "txt", ext === "pdf" ? { html: f.html } : { texto: (() => { const d = document.createElement("div"); d.innerHTML = f.html || ""; return d.innerText; })() });
  marca("baixou", { id: n.id, nome: n.nome, de: f.nome, ext }); aviso(`Download concluído: ${n.nome} (pasta Downloads)`); redesenhar();
}
function compartilhar(f) {
  dialogo(`<h3>Compartilhar "${esc(f.nome)}"</h3><p class="mut">Escolha quem pode ver e o que a pessoa pode fazer.</p>
    <p><input data-p placeholder="E-mail da pessoa, por exemplo helena.prof@escola.exemplo" style="width:100%" autocapitalize="off" spellcheck="false"></p>
    <p><label>Permissão: <select data-perm><option value="leitor">Leitor (só vê)</option><option value="comentador">Comentador (vê e comenta)</option><option value="editor">Editor (pode mudar tudo)</option></select></label></p>
    ${(f.compart || []).length ? `<p class="mut">Já compartilhado com: ${f.compart.map(c => esc(c.para) + " (" + c.perm + ")").join(", ")}</p>` : ""}
    <div class="bts"><button class="pri" data-ok>Enviar</button><button data-link>Copiar link</button><button data-x>Fechar</button></div>`, (d, fe) => {
    ajustarEntrada(d.querySelector("[data-p]"));
    d.querySelector("[data-x]").onclick = fe;
    d.querySelector("[data-link]").onclick = () => { marca("copiou-link", { nome: f.nome }); aviso("Link copiado. Quem tiver o link e a permissão consegue abrir."); };
    d.querySelector("[data-ok]").onclick = () => { const para = d.querySelector("[data-p]").value.trim().toLowerCase(), perm = d.querySelector("[data-perm]").value;
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(para)) return aviso("Digite um e-mail completo, com @.");
      f.compart = (f.compart || []).filter(c => c.para !== para).concat([{ para, perm }]); fe(); marca("compartilhou", { nome: f.nome, para, perm }); aviso(`Compartilhado com ${para} como ${perm}.`); };
  });
}
EXT.documento = id => id ? abrirDocumento(id) : inicio("documento");
EXT_TIPO.doc = abrirDocumento;

/* ======================================================================
   PLANILHAS
   ====================================================================== */
const COLS = "ABCDEF", NL = 18;
const sem = s => String(s).toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const FN = {
  SOMA: a => a.reduce((x, y) => x + y, 0), SUM: a => a.reduce((x, y) => x + y, 0),
  MEDIA: a => { if (!a.length) throw "div"; return a.reduce((x, y) => x + y, 0) / a.length; }, AVERAGE: a => FN.MEDIA(a),
  MAXIMO: a => a.length ? Math.max(...a) : 0, MAX: a => FN.MAXIMO(a), MINIMO: a => a.length ? Math.min(...a) : 0, MIN: a => FN.MINIMO(a),
  CONT: a => a.length, CONTNUM: a => a.length, COUNT: a => a.length
};
function celulaNum(f, ref, pilha) { const v = valorCel(f, ref, pilha); return typeof v === "number" ? v : null; }
function intervalo(a, b) { const c1 = COLS.indexOf(a[0]), c2 = COLS.indexOf(b[0]), l1 = +a.slice(1), l2 = +b.slice(1); const out = []; for (let c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) for (let l = Math.min(l1, l2); l <= Math.max(l1, l2); l++) out.push(COLS[c] + l); return out; }
function valorCel(f, ref, pilha = new Set()) {
  const raw = ((f.cel || {})[ref] || {}).v; if (raw === undefined || raw === "") return "";
  const t = String(raw).trim();
  if (t.startsWith("=")) {
    if (pilha.has(ref)) return { erro: "#REF!" }; pilha.add(ref);
    try { const r = formula(f, t.slice(1), pilha); pilha.delete(ref); return r; } catch (e) { pilha.delete(ref); return { erro: "#ERRO!" }; }
  }
  if (/^-?\d{1,3}(\.\d{3})*(,\d+)?$/.test(t) && t.includes(".") && t.includes(",")) return +t.replace(/\./g, "").replace(",", ".");
  if (/^-?\d+([.,]\d+)?$/.test(t)) return +t.replace(",", ".");
  return t;
}
function formula(f, expr, pilha) {
  let e = sem(expr).replace(/\s+/g, "").replace(/CONT\.NUM/g, "CONTNUM");
  const re = /([A-Z]{2,})\(([^()]*)\)/; let g = 0;
  while (re.test(e)) {
    if (g++ > 40) throw "loop";
    e = e.replace(re, (m, fn, args) => {
      const F = FN[fn]; if (!F) throw "fn";
      const partes = args === "" ? [] : args.split(args.includes(";") ? ";" : ",");
      const nums = [];
      partes.forEach(p => {
        const ri = p.match(/^([A-F]\d{1,2}):([A-F]\d{1,2})$/);
        if (ri) intervalo(ri[1], ri[2]).forEach(r => { const v = celulaNum(f, r, pilha); if (v !== null) nums.push(v); });
        else if (/^[A-F]\d{1,2}$/.test(p)) { const v = celulaNum(f, p, pilha); if (v !== null) nums.push(v); }
        else { const v = numExpr(f, p, pilha); nums.push(v); }
      });
      return "(" + F(nums) + ")";
    });
  }
  return numExpr(f, e, pilha);
}
function numExpr(f, e, pilha) {
  e = e.replace(/([A-F])(\d{1,2})/g, (m) => { const v = valorCel(f, m, pilha); if (v === "") return "(0)"; if (typeof v !== "number") throw "txt"; return "(" + v + ")"; });
  e = e.replace(/(\d),(\d)/g, "$1.$2");
  if (!/^[0-9.+\-*/()]+$/.test(e)) throw "sintaxe";
  const r = Function('"use strict";return (' + e + ")")();
  if (typeof r !== "number" || !isFinite(r)) throw "num";
  return r;
}
const fmt = v => v === "" ? "" : typeof v === "number" ? v.toLocaleString("pt-BR", { maximumFractionDigits: 2 }) : v && v.erro ? v.erro : String(v);
K.planilha = { valor: valorCel };

function abrirPlanilha(id) {
  const f = achar(id); if (!f) return inicio("planilha");
  f.cel = f.cel || {};
  const j = criarJanela("planilha", f.nome + " - Planilhas", 820, 560); j.arq = f.id; j.sel = "A1";
  j.corpo.innerHTML = cabecalho(j, f, '<button class="doc-comp" data-a="compartilhar">Compartilhar</button>') +
    `<div class="menu-app"><button data-m="arquivo">Arquivo</button><button data-m="inserir">Inserir</button></div>
    <div class="doc-barra"><button data-c="bold" title="Negrito"><b>N</b></button><button data-c="soma" title="Somar a coluna acima">Σ Soma</button><button data-c="grafico" title="Inserir gráfico">📊 Gráfico</button></div>
    <div class="pl-fx"><span class="pl-end">A1</span><span class="pl-f">fx</span><input class="pl-form" aria-label="Barra de fórmulas" spellcheck="false" autocapitalize="off" autocomplete="off"></div>
    <div class="pl-grade"><table class="pl-tab"><thead><tr><th></th>${[...COLS].map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>
    ${Array.from({ length: NL }, (_, l) => `<tr><th>${l + 1}</th>${[...COLS].map(c => `<td><input data-r="${c}${l + 1}" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Célula ${c}${l + 1}"></td>`).join("")}</tr>`).join("")}
    </tbody></table><div class="pl-graf"></div></div>`;
  ligarNome(j, f);
  const fx = j.corpo.querySelector(".pl-form"), end = j.corpo.querySelector(".pl-end");
  const ins = () => j.corpo.querySelectorAll(".pl-tab input");
  const inp = r => j.corpo.querySelector(`.pl-tab input[data-r="${r}"]`);
  ajustarEntrada(fx); ins().forEach(ajustarEntrada);
  const pintar = () => ins().forEach(i => { const r = i.dataset.r, c = f.cel[r] || {}; i.classList.toggle("b", !!c.b); i.classList.toggle("sel", r === j.sel); if (document.activeElement !== i || j.editando !== r) { const v = valorCel(f, r); i.value = fmt(v); i.classList.toggle("num", typeof v === "number"); } });
  const gravar = (r, v) => { const c = f.cel[r] || (f.cel[r] = {}); if (c.v === v) return; c.v = v; if (!v && !c.b) delete f.cel[r]; salvo(j); marca("editou-celula", { ref: r, v }); pintar(); desenharGrafico(); };
  const selecionar = r => { j.sel = r; end.textContent = r; fx.value = (f.cel[r] || {}).v || ""; marca("selecionou", { ref: r }); pintar(); };
  ins().forEach(i => {
    i.addEventListener("focus", () => { selecionar(i.dataset.r); j.editando = i.dataset.r; i.value = (f.cel[i.dataset.r] || {}).v || ""; i.select(); });
    i.addEventListener("input", () => { fx.value = i.value; });
    i.addEventListener("blur", () => { if (j.editando === i.dataset.r) { j.editando = null; gravar(i.dataset.r, i.value.trim()); } });
    i.addEventListener("keydown", e => {
      const r = i.dataset.r, c = COLS.indexOf(r[0]), l = +r.slice(1);
      const ir = (cc, ll) => { const n = inp(COLS[cc] + ll); if (n) n.focus(); };
      if (e.key === "Enter" || e.key === "ArrowDown") { e.preventDefault(); i.blur(); ir(c, Math.min(NL, l + 1)); }
      else if (e.key === "ArrowUp") { e.preventDefault(); i.blur(); ir(c, Math.max(1, l - 1)); }
      else if (e.key === "Tab") { e.preventDefault(); i.blur(); ir(Math.min(COLS.length - 1, c + 1), l); }
      else if (e.key === "Escape") { i.value = (f.cel[r] || {}).v || ""; i.blur(); }
    });
  });
  fx.addEventListener("input", () => { const i = inp(j.sel); if (i && j.editando === j.sel) i.value = fx.value; });
  fx.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); gravar(j.sel, fx.value.trim()); fx.blur(); } });
  fx.addEventListener("change", () => gravar(j.sel, fx.value.trim()));
  const barra = j.corpo.querySelector(".doc-barra");
  barra.addEventListener("pointerdown", e => { if (e.target.closest("button")) e.preventDefault(); });
  barra.addEventListener("click", e => {
    const b = e.target.closest("[data-c]"); if (!b) return; const c = b.dataset.c;
    if (document.activeElement && document.activeElement.dataset && document.activeElement.dataset.r) document.activeElement.blur();
    if (c === "bold") { const x = f.cel[j.sel] || (f.cel[j.sel] = { v: "" }); x.b = !x.b; salvo(j); marca("negrito-celula", { ref: j.sel, b: x.b }); pintar(); }
    if (c === "soma") { const col = j.sel[0], l = +j.sel.slice(1); let ini = l - 1; while (ini > 1 && typeof valorCel(f, col + (ini - 1)) === "number") ini--; if (l > 1) { gravar(j.sel, `=SOMA(${col}${Math.min(ini, l - 1)}:${col}${l - 1})`); fx.value = f.cel[j.sel].v; } }
    if (c === "grafico") dialogoGrafico();
  });
  const dialogoGrafico = () => {
    marca("abriu-grafico");
    const g = f.graf || { titulo: "", tipo: "colunas", rot: "A2:A13", val: "B2:B13" };
    dialogo(`<h3>Inserir gráfico</h3><p><label>Título <input data-g="titulo" value="${esc(g.titulo)}" placeholder="Escreva o título do gráfico" style="width:100%"></label></p>
      <p><label>Tipo <select data-g="tipo"><option value="colunas" ${g.tipo === "colunas" ? "selected" : ""}>Colunas</option><option value="linhas" ${g.tipo === "linhas" ? "selected" : ""}>Linhas</option></select></label></p>
      <p><label>Rótulos (nomes) <input data-g="rot" value="${esc(g.rot)}" style="width:90px"></label> &nbsp; <label>Valores (números) <input data-g="val" value="${esc(g.val)}" style="width:90px"></label></p>
      <p class="mut">Rótulos e valores são intervalos de células, como A2:A13 (de A2 até A13).</p><div class="bts"><button class="pri" data-ok>Inserir</button><button data-x>Cancelar</button></div>`, (d, fe) => {
      d.querySelectorAll("input").forEach(ajustarEntrada);
      d.querySelector("[data-x]").onclick = fe;
      d.querySelector("[data-ok]").onclick = () => {
        const v = k => d.querySelector(`[data-g="${k}"]`).value.trim(), rot = sem(v("rot")), val = sem(v("val")), ok = s => /^[A-F]\d{1,2}:[A-F]\d{1,2}$/.test(s);
        if (!ok(rot) || !ok(val)) return aviso("Escreva os intervalos assim: A2:A13");
        f.graf = { titulo: v("titulo"), tipo: v("tipo"), rot, val }; fe(); salvo(j); desenharGrafico();
        marca("grafico", { titulo: f.graf.titulo, forma: f.graf.tipo, rot, val, n: intervalo(...val.split(":")).length });
      };
    });
  };
  const desenharGrafico = () => {
    const el = j.corpo.querySelector(".pl-graf"); const g = f.graf; if (!g) { el.innerHTML = ""; return; }
    const R = intervalo(...g.rot.split(":")).map(r => fmt(valorCel(f, r))), V = intervalo(...g.val.split(":")).map(r => { const x = valorCel(f, r); return typeof x === "number" ? x : 0; });
    const n = Math.min(R.length, V.length), max = Math.max(1, ...V.slice(0, n)), W = 560, H = 250, L = 44, B = 34, T = 34, w = (W - L - 10) / Math.max(1, n);
    const passo = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000].find(p => max / p <= 5) || Math.ceil(max / 5), topo = Math.ceil(max / passo) * passo, y = v => H - B - (v / topo) * (H - B - T);
    let s = `<svg viewBox="0 0 ${W} ${H}" class="pl-svg" role="img" aria-label="${esc(g.titulo || "Gráfico")}"><text x="${W / 2}" y="20" text-anchor="middle" font-size="14" font-weight="700">${esc(g.titulo || "Gráfico sem título")}</text>`;
    for (let v = 0; v <= topo; v += passo) s += `<line x1="${L}" x2="${W - 8}" y1="${y(v)}" y2="${y(v)}" stroke="#e3e3e3"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end" font-size="10" fill="#666">${v}</text>`;
    if (g.tipo === "linhas") s += `<polyline fill="none" stroke="#1e7bd1" stroke-width="2.5" points="${V.slice(0, n).map((v, k) => `${L + w * k + w / 2},${y(v)}`).join(" ")}"/>` + V.slice(0, n).map((v, k) => `<circle cx="${L + w * k + w / 2}" cy="${y(v)}" r="3.5" fill="#1e7bd1"/>`).join("");
    else s += V.slice(0, n).map((v, k) => `<rect x="${L + w * k + w * .15}" y="${y(v)}" width="${w * .7}" height="${Math.max(0, H - B - y(v))}" fill="#1e7bd1" rx="2"/><text x="${L + w * k + w / 2}" y="${y(v) - 4}" text-anchor="middle" font-size="9.5" fill="#333">${fmt(v)}</text>`).join("");
    s += R.slice(0, n).map((r, k) => `<text x="${L + w * k + w / 2}" y="${H - B + 15}" text-anchor="middle" font-size="10.5">${esc(String(r).slice(0, 8))}</text>`).join("") + "</svg>";
    el.innerHTML = s + `<div class="pl-graf-bt"><button data-ge>Editar gráfico</button> <button data-gr>Remover</button></div>`;
    el.querySelector("[data-ge]").onclick = dialogoGrafico; el.querySelector("[data-gr]").onclick = () => { delete f.graf; salvo(j); desenharGrafico(); marca("removeu-grafico"); };
  };
  j.corpo.querySelector('[data-a="compartilhar"]').onclick = () => compartilhar(f);
  j.corpo.querySelector(".menu-app").addEventListener("click", e => {
    const b = e.target.closest("[data-m]"); if (!b) return; const r = b.getBoundingClientRect();
    if (b.dataset.m === "inserir") return mostrarMenu(r.left, r.bottom, [["Gráfico", dialogoGrafico]]);
    mostrarMenu(r.left, r.bottom, [["Nova planilha", () => inicio("planilha")], ["Compartilhar", () => compartilhar(f)], "-", ["Baixar como Excel (.xlsx)", () => { const n = novoArq("down", nomeLivre("down", f.nome + ".xlsx"), "txt", { texto: "Planilha baixada" }); marca("baixou", { id: n.id, nome: n.nome }); aviso(`Download concluído: ${n.nome}`); redesenhar(); }]]);
  });
  pintar(); desenharGrafico(); selecionar("A1");
  marca("abriu-arquivo", { app: "planilha", nome: f.nome, id: f.id });
  return j;
}
EXT.planilha = id => id ? abrirPlanilha(id) : inicio("planilha");
EXT_TIPO.plan = abrirPlanilha;

/* ======================================================================
   APRESENTAÇÕES
   ====================================================================== */
const TEMAS = [["mata", "Mata"], ["rio", "Rio"], ["serra", "Serra"], ["claro", "Claro"]];
function abrirApresentacao(id) {
  const f = achar(id); if (!f) return inicio("apresentacao");
  f.slides = f.slides && f.slides.length ? f.slides : [{ tit: "", txt: "", img: null }]; f.tema = f.tema || "mata";
  const j = criarJanela("apresentacao", f.nome + " - Apresentações", 860, 560); j.arq = f.id; j.atual = 0;
  j.corpo.innerHTML = cabecalho(j, f, '<button class="doc-comp ap-play" data-a="apresentar">▶ Apresentar</button>') +
    `<div class="doc-barra"><button data-a="novo">＋ Slide</button><button data-a="img">🖼 Imagem</button><button data-a="semimg">Tirar imagem</button><button data-a="apagar">Excluir slide</button><span class="sep"></span><label>Tema <select data-a="tema">${TEMAS.map(([k, n]) => `<option value="${k}">${n}</option>`).join("")}</select></label></div>
    <div class="ap-meio"><div class="ap-lista"></div><div class="ap-palco"><div class="ap-slide"><div class="ap-tit" contenteditable="true" data-ph="Clique para adicionar um título" spellcheck="false"></div><div class="ap-cont"><div class="ap-txt" contenteditable="true" data-ph="Clique para adicionar texto" spellcheck="false"></div><img class="ap-img" alt="" hidden></div></div></div></div>`;
  ligarNome(j, f);
  const sl = j.corpo.querySelector(".ap-slide"), tit = sl.querySelector(".ap-tit"), txt = sl.querySelector(".ap-txt"), img = sl.querySelector(".ap-img"), tema = j.corpo.querySelector('[data-a="tema"]');
  ajustarEntrada(tit); ajustarEntrada(txt);
  const lista = () => { j.corpo.querySelector(".ap-lista").innerHTML = f.slides.map((s, k) => `<button class="ap-mini tema-${f.tema} ${k === j.atual ? "sel" : ""}" data-k="${k}"><span class="n">${k + 1}</span><b>${esc(s.tit || "")}</b>${s.img ? `<img src="${s.img}" alt="">` : ""}</button>`).join(""); };
  const mostrar = () => { const s = f.slides[j.atual]; sl.className = "ap-slide tema-" + f.tema; tit.innerText = s.tit || ""; txt.innerText = s.txt || ""; img.hidden = !s.img; if (s.img) img.src = s.img; sl.classList.toggle("com-img", !!s.img); tema.value = f.tema; lista(); };
  const guardar = () => { const s = f.slides[j.atual]; s.tit = tit.innerText.trim(); s.txt = txt.innerText.trim(); salvo(j); lista(); clearTimeout(j.tE); j.tE = setTimeout(() => marca("editou-slide", { k: j.atual, tit: s.tit }), 250); };
  tit.addEventListener("input", guardar); txt.addEventListener("input", guardar);
  tit.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); txt.focus(); } });
  j.corpo.querySelector(".ap-lista").addEventListener("click", e => { const b = e.target.closest("[data-k]"); if (b) { j.atual = +b.dataset.k; mostrar(); marca("trocou-slide", { k: j.atual }); } });
  tema.addEventListener("change", () => { f.tema = tema.value; salvo(j); mostrar(); marca("tema", { tema: f.tema }); });
  j.corpo.addEventListener("click", e => {
    const b = e.target.closest("button[data-a]"); if (!b) return; const a = b.dataset.a;
    if (a === "novo") { f.slides.splice(j.atual + 1, 0, { tit: "", txt: "", img: null }); j.atual++; salvo(j); mostrar(); marca("slide-novo", { n: f.slides.length }); setTimeout(() => tit.focus(), 30); }
    if (a === "apagar") { if (f.slides.length === 1) return aviso("A apresentação precisa ter pelo menos um slide."); f.slides.splice(j.atual, 1); j.atual = Math.max(0, j.atual - 1); salvo(j); mostrar(); marca("slide-apagado"); }
    if (a === "img") K.escolherArquivo("Inserir imagem no slide", ["imgs", "nuvem", "down", "desk"], x => x.tipo === "img", im => { f.slides[j.atual].img = im.src; f.slides[j.atual].imgNome = im.nome; salvo(j); mostrar(); marca("slide-imagem", { k: j.atual, nome: im.nome, captura: !!im.captura, fontes: im.fontes || [] }); });
    if (a === "semimg") { f.slides[j.atual].img = null; salvo(j); mostrar(); }
    if (a === "apresentar") apresentar(f);
  });
  mostrar();
  marca("abriu-arquivo", { app: "apresentacao", nome: f.nome, id: f.id });
  return j;
}
function apresentar(f) {
  let k = 0; const ov = document.createElement("div"); ov.className = "ap-show";
  const pintar = () => { const s = f.slides[k]; ov.innerHTML = `<div class="ap-slide grande tema-${f.tema} ${s.img ? "com-img" : ""}"><div class="ap-tit">${esc(s.tit || "")}</div><div class="ap-cont"><div class="ap-txt">${esc(s.txt || "").replace(/\n/g, "<br>")}</div>${s.img ? `<img class="ap-img" src="${s.img}" alt="">` : ""}</div></div><div class="ap-show-ctl"><button data-v="-1" aria-label="Slide anterior">◀</button><span>${k + 1} / ${f.slides.length}</span><button data-v="1" aria-label="Próximo slide">▶</button><button data-sair>Sair (Esc)</button></div>`; if (k === f.slides.length - 1) marca("apresentou-fim", { nome: f.nome }); };
  const ir = d => { k = Math.max(0, Math.min(f.slides.length - 1, k + d)); pintar(); };
  const sair = () => { ov.remove(); K.EXT_TECLA.splice(K.EXT_TECLA.indexOf(tecla), 1); marca("saiu-apresentacao"); };
  const tecla = e => { if (e.key === "Escape") { sair(); return false; } if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") { ir(1); return false; } if (e.key === "ArrowLeft" || e.key === "PageUp") { ir(-1); return false; } };
  K.EXT_TECLA.unshift(tecla);
  ov.addEventListener("click", e => { if (e.target.closest("[data-sair]")) return sair(); const b = e.target.closest("[data-v]"); if (b) return ir(+b.dataset.v); ir(1); });
  tela.appendChild(ov); pintar(); marca("apresentou", { nome: f.nome, n: f.slides.length });
}
EXT.apresentacao = id => id ? abrirApresentacao(id) : inicio("apresentacao");
EXT_TIPO.apres = abrirApresentacao;

/* ajuda para as missões */
K.arquivoTipo = (tipo, nomeParte) => K.FS.find(f => f.tipo === tipo && f.pai !== "lixeira" && (!nomeParte || f.nome.toLowerCase().includes(nomeParte.toLowerCase())));
K.docEl = f => { const d = document.createElement("div"); d.innerHTML = (f && f.html) || ""; return d; };
Object.assign(API, {
  correio: () => K.correio(), arquivoTipo: K.arquivoTipo, docEl: K.docEl,
  cel: (f, r) => valorCel(f, r), celRaw: (f, r) => ((f.cel || {})[r] || {}).v || "", celB: (f, r) => !!((f.cel || {})[r] || {}).b,
  nav: () => K.JAN.find(j => j.app === "navegador"), senha: s => K.avaliarSenha(s)
});
});
