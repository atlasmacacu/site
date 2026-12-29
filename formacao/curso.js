/* O Atlas Macacu na sala de aula (formação de professores) — motor do curso, a partir da Informática básica, adaptado do Programando com o Atlas
   O conteúdo fica em conteudo/*.js. Este arquivo só monta as páginas, guarda o progresso e corrige os desafios. */
{
const C = window.CURSO || { unidades: [] };
const $ = (s, el = document) => el.querySelector(s);
const esc = t => String(t ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const app = $("#app");

/* ---------------- progresso (fica só neste navegador) ---------------- */
let CHAVE = "fm_progresso_v1";
let S = { apelido: "", xp: 0, licoes: {}, ganhos: {}, medalhas: {}, codigos: {}, caderno: {}, marcas: {}, viuBoasVindas: false };
try { Object.assign(S, JSON.parse(localStorage.getItem(CHAVE) || "{}")); } catch (e) {}
S.trilha = "prof";   // a formação tem uma trilha só: professores
S.caderno = S.caderno || {}; S.marcas = S.marcas || {};
const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(S)); } catch (e) {} try { window.CURSO_API && window.CURSO_API.aoSalvar && window.CURSO_API.aoSalvar(S); } catch (e) {} };

const NIVEIS = [[0, "Nascente"], [80, "Riacho"], [200, "Rio"], [380, "Cachoeira"], [600, "Serra"], [900, "Pico"]];
function nivel(xp) {
  let i = 0; while (i + 1 < NIVEIS.length && xp >= NIVEIS[i + 1][0]) i++;
  const [ini, nome] = NIVEIS[i], prox = NIVEIS[i + 1];
  return { nome, i, pct: prox ? Math.round(100 * (xp - ini) / (prox[0] - ini)) : 100, falta: prox ? prox[0] - xp : 0, prox: prox && prox[1] };
}
function ganhar(id, pts, titulo) {
  if (S.ganhos[id]) return false;
  const antes = nivel(S.xp).nome;
  S.ganhos[id] = pts; S.xp += pts; salvar();
  toast(`+${pts} pontos`, titulo);
  const depois = nivel(S.xp).nome;
  if (depois !== antes) setTimeout(() => toast(`Novo nível: ${depois}!`, "Continue subindo a trilha."), 700);
  painel(); verificarMedalhas();
  return true;
}
function toast(t, sub) {
  const d = document.createElement("div"); d.className = "toast";
  d.innerHTML = `${esc(t)}${sub ? `<small>${esc(sub)}</small>` : ""}`;
  $("#toasts").appendChild(d); setTimeout(() => d.remove(), 3800);
}
const unidadeDe = id => C.unidades.find(u => id.startsWith(u.id + "-") || u.id === id);
function verificarMedalhas() {
  for (const u of C.unidades) {
    if (!u.licoes || !u.licoes.length || S.medalhas[u.id]) continue;
    if (u.licoes.every(l => S.licoes[l.id])) {
      S.medalhas[u.id] = Date.now(); salvar();
      setTimeout(() => toast(`Medalha: ${u.medalha.nome}`, `Você completou o Módulo ${u.num}.`), 1200);
    }
  }
}

/* ---------------- texto conforme o perfil ---------------- */
const pf = v => (v && typeof v === "object" && !Array.isArray(v)) ? ((S.trilha === "criancas" && v.crianca) || (S.trilha === "prof" && v.profTrilha) || (v.aluno ?? v.prof ?? "")) : (v ?? "");
const pfProf = v => (v && typeof v === "object" && !Array.isArray(v)) ? (v.prof ?? v.aluno ?? "") : (v ?? "");

/* ---------------- painel do topo ---------------- */
function painel() {
  const n = nivel(S.xp);
  $("#painel").innerHTML = `
    <button class="bt-narr" id="bt-narr" aria-pressed="${narracaoLigada()}" title="Ligar ou desligar a narração">Narração: ${narracaoLigada() ? "ligada" : "desligada"}</button>
    <a class="bt-glos" href="#caderno">Meu caderno</a>
    <a class="bt-glos" href="#glossario">Glossário</a>
    <a class="bt-prof" href="#professores">Para formadores</a>
    <button class="xp" id="bt-perfil" title="Seu progresso">
      <span><span class="niv">${esc(S.apelido || "Cursista")} · ${n.nome}</span><br>
      <span class="barra" style="display:block"><i style="width:${n.pct}%"></i></span></span>
      <span class="pts">${S.xp} pts</span>
    </button>`;
  $("#bt-perfil").onclick = () => { location.hash = "progresso"; };
  $("#bt-narr").onclick = () => { definirNarracao(!narracaoLigada()); };
}

/* ---------------- realce simples de código ---------------- */
function realce(src, lang) {
  let s = esc(src);
  if (lang === "html") {
    s = s.replace(/(&lt;!--[\s\S]*?--&gt;)/g, '<span class="tok-c">$1</span>')
         .replace(/(&lt;\/?)([a-zA-Z0-9!]+)/g, '$1<span class="tok-tg">$2</span>')
         .replace(/([a-zA-Z-]+)=(&quot;.*?&quot;)/g, '<span class="tok-at">$1</span>=<span class="tok-s">$2</span>');
  } else if (lang === "css") {
    s = s.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="tok-c">$1</span>')
         .replace(/^([^{}\n]+)\{/gm, '<span class="tok-tg">$1</span>{')
         .replace(/([a-z-]+)(\s*:)(?![^<]*>)/g, '<span class="tok-at">$1</span>$2')
         .replace(/(#[0-9a-fA-F]{3,6})\b/g, '<span class="tok-s">$1</span>');
  } else if (lang === "js") {
    s = s.replace(/(\/\/[^\n]*)/g, '<span class="tok-c">$1</span>')
         .replace(/(&quot;[^&\n]*?&quot;)/g, '<span class="tok-s">$1</span>')
         .replace(/\b(const|let|function|if|else|for|of|return|new)\b/g, '<span class="tok-k">$1</span>')
         .replace(/\b(\d+(\.\d+)?)\b/g, '<span class="tok-n">$1</span>');
  }
  return s;
}

/* ---------------- montar o documento da prática ---------------- */
const BASE_CSS = `body{font-family:Montserrat,Arial,sans-serif;margin:16px;color:#1d1d1b;line-height:1.5}`;
const FONTE = `<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;600;700;800;900&display=swap" rel="stylesheet">`;
const absImg = t => String(t).replace(/(["'(])(img|lib)\/([a-zA-Z0-9._-]+)/g, (m, a, d, f) => a + new URL(d + "/" + f, location.href).href);
function montarDoc(arqs, opc = {}) {
  const html = arqs["index.html"] ?? "";
  const css = Object.keys(arqs).filter(a => a.endsWith(".css")).map(a => arqs[a]).join("\n");
  const jsNomes = opc.ordemJS || Object.keys(arqs).filter(a => a.endsWith(".js"));
  const mapa = [];
  let corpo = html;
  // Se o aluno escreveu uma página completa, usamos o que estiver entre <body> e </body>; o <head> dele vira parte do nosso.
  let headExtra = "";
  const mb = html.match(/<body[^>]*>([\s\S]*?)(<\/body>|$)/i);
  if (/<html|<head|<body/i.test(html)) {
    const mh = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
    headExtra = mh ? mh[1].replace(/<link[^>]*href=["'](?!https?:)[^"']*\.css["'][^>]*>/gi, "") : "";
    corpo = mb ? mb[1] : html.replace(/<!DOCTYPE[^>]*>|<\/?html[^>]*>|<head[\s\S]*?<\/head>/gi, "");
  }
  let doc = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${FONTE}<style>${opc.semBase ? "" : BASE_CSS}\n${opc.cssExtra || ""}</style>${absImg(headExtra)}<style>\n${absImg(css)}\n</style></head><body>\n${absImg(corpo)}\n`;
  doc += `<script>window.onerror=function(m,s,l){parent.postMessage({pcaErro:String(m),linhaDoc:l,pid:${JSON.stringify(opc.pid || "")}},"*");return true};
(function(){var P=${JSON.stringify(opc.pid || "")},n=0;function fmt(v){if(typeof v==="string")return v;try{var j=JSON.stringify(v);return j===undefined?String(v):j}catch(e){return String(v)}}
["log","error"].forEach(function(t){var o=console[t];console[t]=function(){if(n++<300)try{parent.postMessage({pcaLog:P,tipo:t,texto:Array.prototype.map.call(arguments,fmt).join(" ")},"*")}catch(e){}return o.apply(console,arguments)}})})();<\/script>\n`;
  if (opc.tablet) doc += TRES_LEVE;
  for (const a of jsNomes) {
    if (arqs[a] === undefined) continue;
    doc += `<script>\n`;
    mapa.push([a, doc.split("\n").length, String(arqs[a]).split("\n").length]);
    doc += absImg(String(arqs[a])).replace(/<\/script/gi, "<\\/script") + `\n<\/script>\n`;
  }
  if (opc.testes) {
    const lista = opc.testes.map(([d, f]) => `[${JSON.stringify(d)}, ${f.toString()}]`).join(",\n");
    doc += `<script>
      (function(){var T=[${lista}];var SRC=${JSON.stringify({ html: html, css: css, js: jsNomes.map(a => arqs[a] || "").join("\n") }).replace(/<\/script/gi, "<\\/script")};
      function rodar(){var r=T.map(function(t){try{return !!t[1](document,SRC)}catch(e){return false}});parent.postMessage({pcaTeste:${JSON.stringify(opc.pid)},res:r},"*");}
      if(document.readyState==="complete")setTimeout(rodar,250);else window.addEventListener("load",function(){setTimeout(rodar,250)});})();
    <\/script>`;
  }
  if (opc.tablet) doc += controlesTela(opc.teclas);
  doc += `</body></html>`;
  return { doc, mapa };
}
function iframeCom(fr, doc) {
  const url = URL.createObjectURL(new Blob([doc], { type: "text/html" }));
  const novo = document.createElement("iframe"); novo.title = fr.title; novo.src = url; novo.className = fr.className;
  fr.replaceWith(novo); setTimeout(() => URL.revokeObjectURL(url), 8000);
  return novo;
}
const DICAS_ERRO = [
  [/is not defined/, "Um nome foi escrito diferente de como foi criado. Confira maiúsculas, minúsculas e acentos."],
  [/missing \) after argument list/, "Falta fechar um parêntese <code>)</code>."],
  [/Unexpected end of input/, "Falta fechar uma chave <code>}</code> ou um parêntese."],
  [/Invalid or unexpected token/, "Alguma aspa ficou sem par."],
  [/Unexpected (string|identifier)/, "Parece que falta uma vírgula ou um sinal + entre duas coisas."],
  [/Unexpected token/, "Tem um sinal sobrando ou faltando: vírgula, chave ou parêntese."],
  [/Cannot read propert/, "O código tentou usar algo que não existe. Confira o nome do id no HTML."],
  [/Assignment to constant/, "Uma caixa criada com <code>const</code> não pode mudar. Use <code>let</code>."]
];

/* ---------------- computador ou tablet ---------------- */
const temToque = () => { try { return matchMedia("(pointer: coarse)").matches && !matchMedia("(pointer: fine)").matches; } catch (e) { return false; } };
const lerAparelho = () => { try { return localStorage.getItem("pca_aparelho") || ""; } catch (e) { return ""; } };
const modoTablet = () => lerAparelho() ? lerAparelho() === "tablet" : temToque();
function trocarAparelho(a) { try { localStorage.setItem("pca_aparelho", a); } catch (e) {} document.documentElement.classList.toggle("ap-tablet", modoTablet()); rota(); toast(a === "tablet" ? "Modo tablet" : "Modo computador", a === "tablet" ? "Mouse e teclado virtuais no Computador do Atlas" : "Mouse e teclado de verdade"); }
document.documentElement.classList.toggle("ap-tablet", modoTablet());
const seletorAparelho = () => `<div class="aparelho" role="group" aria-label="Aparelho"><span>Estou usando</span><button data-ap="pc" aria-pressed="${!modoTablet()}">Computador</button><button data-ap="tablet" aria-pressed="${modoTablet()}">Tablet</button></div>`;
function ligarAparelho(raiz) { raiz.querySelectorAll("[data-ap]").forEach(x => x.onclick = () => { if ((x.dataset.ap === "tablet") !== modoTablet()) trocarAparelho(x.dataset.ap); }); }

/* teclas que os jogos das práticas usam: viram botões na tela do tablet */
const TECLAS_TELA = [["ArrowLeft", '<svg viewBox="0 0 20 20" width="24" height="24" aria-hidden="true"><polygon points="14,3 14,17 4,10" fill="currentColor"/></svg>'], ["ArrowUp", '<svg viewBox="0 0 20 20" width="24" height="24" aria-hidden="true"><polygon points="3,14 17,14 10,4" fill="currentColor"/></svg>'], ["ArrowDown", '<svg viewBox="0 0 20 20" width="24" height="24" aria-hidden="true"><polygon points="3,6 17,6 10,16" fill="currentColor"/></svg>'], ["ArrowRight", '<svg viewBox="0 0 20 20" width="24" height="24" aria-hidden="true"><polygon points="6,3 6,17 16,10" fill="currentColor"/></svg>'], [" ", "Espaço"], ["e", "E"], ["q", "Q"], ["r", "R"], ["Shift", "Shift"]];
function teclasUsadas(b) {
  const tudo = [...Object.values(b.arqs), ...Object.values(b.solucao || {})].join("\n");
  if (!/keydown|keyup/.test(tudo)) return [];
  const tem = k => k.startsWith("Arrow") ? new RegExp(k, "i").test(tudo)
    : k === " " ? /["'] ["']/.test(tudo)
    : k === "Shift" ? /shift/i.test(tudo)
    : new RegExp(`(key|teclas\\[)\\s*(===?\\s*)?["']${k}["']`, "i").test(tudo) || new RegExp(`\\[["']${k}["']\\]`).test(tudo);
  return TECLAS_TELA.filter(([k]) => tem(k));
}
function controlesTela(teclas) {
  if (!teclas || !teclas.length) return "";
  const setas = teclas.filter(([k]) => k.startsWith("Arrow")), outras = teclas.filter(([k]) => !k.startsWith("Arrow"));
  const bt = ([k, t]) => `<button data-k="${k === " " ? "espaco" : k}" class="${k.startsWith("Arrow") ? "s-" + k.slice(5).toLowerCase() : ""}">${t}</button>`;
  return `<style>#pca-ctl{position:fixed;left:0;right:0;bottom:0;display:flex;justify-content:space-between;align-items:flex-end;padding:8px;pointer-events:none;z-index:99999;font-family:Montserrat,Arial,sans-serif}
#pca-ctl .g{pointer-events:auto;display:grid;gap:6px}#pca-ctl .setas{grid-template-columns:repeat(3,56px);grid-template-rows:repeat(2,56px)}
#pca-ctl .s-up{grid-column:2;grid-row:1}#pca-ctl .s-left{grid-column:1;grid-row:2}#pca-ctl .s-down{grid-column:2;grid-row:2}#pca-ctl .s-right{grid-column:3;grid-row:2}
#pca-ctl .acoes{grid-auto-flow:column;align-items:end}
#pca-ctl button{display:flex;align-items:center;justify-content:center;min-width:56px;height:56px;border:2px solid rgba(255,255,255,.9);background:rgba(29,29,27,.55);color:#fff;font:800 20px Montserrat,Arial,sans-serif;border-radius:12px;touch-action:none;user-select:none;-webkit-user-select:none;padding:0 10px}
#pca-ctl button.on{background:rgba(222,130,76,.9)}</style>
<div id="pca-ctl"><div class="g setas">${setas.map(bt).join("")}</div><div class="g acoes">${outras.map(bt).join("")}</div></div>
<script>(function(){var c=document.getElementById("pca-ctl");if(!c)return;
function ev(t,k){var o={key:k,code:k===" "?"Space":k.length===1?"Key"+k.toUpperCase():k,bubbles:true,cancelable:true};var a=document.activeElement&&document.activeElement!==document.body?document.activeElement:document.body;try{a.dispatchEvent(new KeyboardEvent(t,o))}catch(e){}}
c.querySelectorAll("button").forEach(function(b){var k=b.dataset.k==="espaco"?" ":b.dataset.k,on=false;
function dn(e){e.preventDefault();if(on)return;on=true;b.classList.add("on");ev("keydown",k)}function up(e){if(!on)return;on=false;b.classList.remove("on");ev("keyup",k)}
b.addEventListener("pointerdown",dn);b.addEventListener("pointerup",up);b.addEventListener("pointercancel",up);b.addEventListener("pointerleave",up);b.addEventListener("contextmenu",function(e){e.preventDefault()})})})();<\/script>`;
}
/* 3D mais leve no tablet (antes do código do aluno) */
const TRES_LEVE = `<script>(function(){if(!window.THREE||!THREE.WebGLRenderer)return;try{var R=THREE.WebGLRenderer;var N=function(p){var r=new R(Object.assign({},p,{antialias:false}));var sp=r.setPixelRatio.bind(r);r.setPixelRatio=function(x){sp(Math.min(x||1,1))};sp(1);return r};N.prototype=R.prototype;THREE.WebGLRenderer=N}catch(e){}})();<\/script>\n`;

/* teclado de código: símbolos que ficam escondidos no teclado da tela */
const TECLADO_COD = {
  js: ["( )", "{ }", "[ ]", ";", "=", "\" \"", "+", "-", "<", ">", ".", ",", "!", "&&", "||", "=>", ":", "const ", "let ", "if ( ) {", "} else {", "for (const  of ) {", "function ", "return ", "console.log( )", "document.querySelector(\" \")", "}"],
  css: ["{ }", ":", ";", "#", ".", "px", "%", "( )", "color: ", "background: ", "font-size: ", "margin: ", "padding: ", "border: ", "display: flex;", "}"],
  html: ["<", ">", "/", "=", "\" \"", "<p></p>", "<h1></h1>", "<h2></h2>", "<div></div>", "<span></span>", "<button></button>", "<img src=\"\" alt=\"\">", "<a href=\"\"></a>", "<ul></ul>", "<li></li>", "class=\"\"", "id=\"\""]
};
function inserirToken(ta, tk) {
  const s = ta.selectionStart, e = ta.selectionEnd, sel = ta.value.slice(s, e);
  let txt = tk, cursor;
  const par = { "( )": ["(", ")"], "{ }": ["{", "}"], "[ ]": ["[", "]"], "\" \"": ["\"", "\""] }[tk];
  if (par) { txt = par[0] + sel + par[1]; cursor = s + 1 + sel.length; }
  else if (/\( \)|\(" "\)/.test(tk)) { const i = tk.indexOf(tk.includes("\" \"") ? "\" \"" : "( )"); txt = tk.replace("( )", "()").replace("\" \"", "\"\""); cursor = s + i + 1; }
  else if (tk === "if ( ) {") { txt = "if () {"; cursor = s + 4; }
  else if (tk === "for (const  of ) {") { txt = "for (const  of ) {"; cursor = s + 11; }
  else if (/^<(\w+)[^>]*><\/\1>$/.test(tk)) { cursor = s + tk.indexOf("></") + 1; }
  else if (/=""/.test(tk)) { cursor = s + tk.indexOf('""') + 1; }
  ta.setRangeText(txt, s, e, "end");
  if (cursor !== undefined) ta.setSelectionRange(cursor, cursor);
  ta.dispatchEvent(new Event("input"));
}

/* montar com blocos: as linhas que a pessoa escreveria viram peças para pôr em ordem */
function difLinhas(a, b) {
  const n = a.length, m = b.length, T = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) T[i][j] = a[i] === b[j] ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
  const mant = new Array(m).fill(false); let i = 0, j = 0;
  while (i < n && j < m) { if (a[i] === b[j]) { mant[j] = true; i++; j++; } else if (T[i + 1][j] >= T[i][j + 1]) i++; else j++; }
  return mant;   // mant[j] = a linha j da solução já existia no início
}
const fixaNoMontar = l => !l.trim() || /^\s*(\/\/|\/\*|\*|<!--)/.test(l) || /^\s*[}\])]+[;,)]*\s*$/.test(l);
function distrator(l, tipo) {
  const trocas = tipo === "css" ? [[/:/, " = "], [/(\d+)px/, "$1 px"], [/;\s*$/, ""]]
    : tipo === "html" ? [[/<\/(\w+)>/, (m, t) => `<${t}>`], [/="([^"]*)"/, "=$1"], [/<(\w+)/, (m, t) => `< ${t}`]]
    : [[/===/, "="], [/<=/, ">="], [/>=/, "<="], [/ < /, " > "], [/ > /, " < "], [/\+\+/, "--"], [/\+ 1\b/, "- 1"], [/\btrue\b/, "false"], [/\bfalse\b/, "true"], [/\.push\(/, ".pop("], [/\.length\b/, ".lenght"], [/\bconst (\w+) = /, "const = $1 "], [/\(([^()]*)\)/, "$1"], [/"([^"]+)"/, "$1"]];
  for (const [r, t] of trocas) { if (r.test(l)) { const d = l.replace(r, t); if (d !== l) return d; } }
  return null;
}
function prepararMontar(b) {
  const arqsMontar = [];
  for (const a of b.edit) {
    const sol = b.solucao && b.solucao[a]; if (sol === undefined) continue;
    const ini = String(b.arqs[a] ?? "").split("\n"), fim = String(sol).split("\n");
    const mant = difLinhas(ini, fim);
    const tipo = a.endsWith(".css") ? "css" : a.endsWith(".html") ? "html" : "js";
    const partes = []; let grupo = null;
    fim.forEach((l, k) => {
      const mover = !mant[k] && !fixaNoMontar(l);
      if (mover) { if (!grupo) { grupo = { tipo: "vaga", linhas: [] }; partes.push(grupo); } grupo.linhas.push(l); }
      else { grupo = null; partes.push({ tipo: "fixa", linha: l, nova: !mant[k] }); }
    });
    const vagas = partes.filter(p => p.tipo === "vaga");
    if (!vagas.length) continue;
    vagas.forEach((v, k) => {
      v.id = a + "#" + k; v.lg = tipo;
      v.pecas = v.linhas.map((t, i) => ({ t, certa: true, i }));
      if (v.linhas.length < 8) { const base = v.linhas.find(l => distrator(l, tipo)); const d = base && distrator(base, tipo); if (d && !v.linhas.includes(d)) v.pecas.push({ t: d, certa: false, i: -1 }); }
      for (let i = v.pecas.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [v.pecas[i], v.pecas[j]] = [v.pecas[j], v.pecas[i]]; }
      if (v.pecas.length > 1 && v.pecas.every((p, i) => p.certa && p.i === i)) v.pecas.push(v.pecas.shift());
      v.postas = [];
    });
    arqsMontar.push({ a, partes, vagas });
  }
  return arqsMontar.length ? arqsMontar : null;
}
function montarBlocosHTML(M) {
  return M.map(f => {
    const lg = f.a.endsWith(".css") ? "css" : f.a.endsWith(".html") ? "html" : "js";
    const linhaHTML = (t, cls) => `<div class="mb-l ${cls || ""}"><code>${realce(t, lg) || "&nbsp;"}</code></div>`;
    let out = "", fixas = [];
    const despeja = (fim) => {
      if (!fixas.length) return;
      const mostrar = fixas.length <= 5 ? fixas : [...fixas.slice(0, 2), null, ...fixas.slice(-2)];
      if (fim === "ini" && fixas.length > 3) out += `<div class="mb-gap">⋯ ${fixas.length - 2} linhas já prontas ⋯</div>` + fixas.slice(-2).map(l => linhaHTML(l.linha, "fixa")).join("");
      else if (fim === "fim" && fixas.length > 3) out += fixas.slice(0, 2).map(l => linhaHTML(l.linha, "fixa")).join("") + `<div class="mb-gap">⋯ ${fixas.length - 2} linhas já prontas ⋯</div>`;
      else out += mostrar.map(l => l ? linhaHTML(l.linha, "fixa" + (l.nova ? " nova" : "")) : `<div class="mb-gap">⋯ ${fixas.length - 4} linhas já prontas ⋯</div>`).join("");
      fixas = [];
    };
    let primeira = true;
    for (const p of f.partes) {
      if (p.tipo === "fixa") { fixas.push(p); continue; }
      despeja(primeira ? "ini" : "meio"); primeira = false;
      const n = p.linhas.length;
      out += `<div class="mb-vaga" data-v="${esc(p.id)}"><div class="mb-alvo" aria-label="Espaço para ${n} ${n === 1 ? "linha" : "linhas"}"></div>
        <div class="mb-info">Toque nas peças na ordem certa · <b class="mb-cont">0</b> de ${n} ${n === 1 ? "linha" : "linhas"}${p.pecas.some(x => !x.certa) ? " · uma peça está sobrando" : ""}</div>
        <div class="mb-pecas">${p.pecas.map((x, k) => `<button class="mb-p" data-k="${k}"><code>${realce(x.t, lg)}</code></button>`).join("")}</div></div>`;
    }
    despeja("fim");
    return `<div class="mb-arq"><div class="mb-nome">${esc(f.a)}</div>${out}</div>`;
  }).join("");
}

function adaptarTablet(b, el, st, api) {
  st.tablet = true;
  const grade = el.querySelector(".p-grade"), edCx = grade.firstElementChild, res = grade.querySelector(".res"), ta = api.ta;
  ["autocapitalize", "autocomplete", "autocorrect"].forEach(k => ta.setAttribute(k, "off"));
  ta.setAttribute("enterkeyhint", "enter");
  el.classList.add("modo-tablet");
  const M = !S.ganhos[b.id] || !S.codigos[b.id] ? prepararMontar(b) : null;
  // barra de modos: montar / escrever e abas código / resultado
  const barra = document.createElement("div"); barra.className = "tb-barra";
  barra.innerHTML = `${prepararMontar(b) ? `<div class="seg" role="group" aria-label="Como praticar"><button data-m="montar">Montar com blocos</button><button data-m="escrever">Escrever</button></div>` : ""}
    <div class="seg" role="group" aria-label="Ver"><button data-v="cod">Código</button><button data-v="res">Resultado</button></div>`;
  grade.before(barra);
  const blocos = document.createElement("div"); blocos.className = "mb"; edCx.appendChild(blocos);
  const teclado = document.createElement("div"); teclado.className = "tk"; edCx.querySelector(".ed").after(teclado);
  const tipoArq = a => a.endsWith(".css") ? "css" : a.endsWith(".html") ? "html" : "js";
  const desenhaTeclado = () => {
    teclado.innerHTML = `<button data-t="←" aria-label="Voltar o cursor">←</button><button data-t="→" aria-label="Avançar o cursor">→</button><button data-t="⇥" aria-label="Recuo">⇥</button>` + TECLADO_COD[tipoArq(st.atual)].map(t => `<button data-t="${esc(t)}">${esc(t)}</button>`).join("");
    teclado.hidden = ta.readOnly;
  };
  teclado.addEventListener("pointerdown", e => { if (e.target.closest("button")) e.preventDefault(); });
  teclado.addEventListener("click", e => {
    const x = e.target.closest("button"); if (!x || ta.readOnly) return;
    const t = x.dataset.t, p = ta.selectionStart;
    if (t === "←") ta.setSelectionRange(Math.max(0, p - 1), Math.max(0, p - 1));
    else if (t === "→") ta.setSelectionRange(p + 1, p + 1);
    else if (t === "⇥") { ta.setRangeText("  ", ta.selectionStart, ta.selectionEnd, "end"); ta.dispatchEvent(new Event("input")); }
    else inserirToken(ta, t);
    ta.focus();
  });
  el.querySelectorAll(".arqs button").forEach(x => x.addEventListener("click", desenhaTeclado));
  const ver = (v, semRodar) => { const mudou = st.ver && st.ver !== v; st.ver = v; barra.querySelectorAll("[data-v]").forEach(x => x.setAttribute("aria-pressed", x.dataset.v === v)); edCx.hidden = v !== "cod"; res.hidden = v !== "res";
    if (v === "res" && mudou && !semRodar) api.rodar();   // o resultado começa de novo, já visível (jogos e 3D precisam da tela à mostra)
  };
  const modo = m => {
    st.modoTab = m; barra.querySelectorAll("[data-m]").forEach(x => x.setAttribute("aria-pressed", x.dataset.m === m));
    const mont = m === "montar" && st.M;
    blocos.hidden = !mont; edCx.querySelector(".ed").hidden = !!mont; edCx.querySelector(".arqs").hidden = !!mont; teclado.hidden = !!mont || ta.readOnly;
    if (!mont) { api.abrirArq(st.atual); desenhaTeclado(); }
  };
  barra.querySelectorAll("[data-v]").forEach(x => x.onclick = () => ver(x.dataset.v));
  barra.querySelectorAll("[data-m]").forEach(x => x.onclick = () => { if (x.dataset.m === "montar" && !st.M) st.M = prepararMontar(b), desenhaBlocos(); modo(x.dataset.m); });
  // peças
  const desenhaBlocos = () => {
    if (!st.M) { blocos.innerHTML = ""; return; }
    blocos.innerHTML = `<p class="mb-intro">As linhas cinza já estão prontas. Toque nas peças para colocá-las no espaço, na ordem certa. Tocou errado? Toque na peça de novo para tirar.</p>${montarBlocosHTML(st.M)}<div class="mb-acoes"><button class="bt sec" data-mb="embaralhar">Começar de novo</button></div>`;
    blocos.querySelectorAll(".mb-vaga").forEach(vEl => {
      const v = st.M.flatMap(f => f.vagas).find(x => x.id === vEl.dataset.v);
      const alvo = vEl.querySelector(".mb-alvo"), cont = vEl.querySelector(".mb-cont");
      const atualiza = () => {
        alvo.innerHTML = v.postas.map((k, j) => `<button class="mb-p posta" data-j="${j}"><code>${realce(v.pecas[k].t, v.lg)}</code></button>`).join("") || `<span class="mb-vazio">toque nas peças abaixo</span>`;
        vEl.querySelectorAll(".mb-pecas .mb-p").forEach(x => x.hidden = v.postas.includes(+x.dataset.k));
        cont.textContent = v.postas.length;
        vEl.classList.toggle("cheia", v.postas.length === v.linhas.length);
        alvo.querySelectorAll(".posta").forEach(x => x.onclick = () => { v.postas.splice(+x.dataset.j, 1); atualiza(); });
        conferirCheio();
      };
      vEl.querySelectorAll(".mb-pecas .mb-p").forEach(x => x.onclick = () => { if (v.postas.length < v.linhas.length) { v.postas.push(+x.dataset.k); atualiza(); } });
      v.atualiza = atualiza; atualiza();
    });
    blocos.querySelector('[data-mb="embaralhar"]').onclick = () => { st.M = prepararMontar(b); desenhaBlocos(); };
  };
  const montarArquivos = () => {
    for (const f of st.M) {
      const linhas = [];
      for (const p of f.partes) { if (p.tipo === "fixa") linhas.push(p.linha); else linhas.push(...p.postas.map(k => p.pecas[k].t)); }
      st.arqs[f.a] = linhas.join("\n"); (S.codigos[b.id] = S.codigos[b.id] || {})[f.a] = st.arqs[f.a];
    }
    salvar();
  };
  let conferido = "";
  const conferirCheio = () => {
    if (!st.M) return;
    const vagas = st.M.flatMap(f => f.vagas), cheio = vagas.every(v => v.postas.length === v.linhas.length);
    const chave = vagas.map(v => v.postas.join(",")).join("|");
    if (!cheio) { conferido = ""; return; }
    if (chave === conferido) return; conferido = chave;
    montarArquivos();
    ver("res", true);
    api.mostrar("Testando o que você montou...");
    if (b.desafio) api.rodar(b.desafio.testes); else api.rodar();
  };
  st.M = M; desenhaBlocos(); desenhaTeclado();
  modo(M ? "montar" : "escrever"); ver("cod");
  st.aoVerificar = () => ver("res", true);
  st.aoSolucao = () => { if (barra.querySelector("[data-m]")) modo("escrever"); ver("cod"); };
}

/* ---------------- narração (leitura em voz alta, com opção de desligar) ---------------- */
const lerNarracao = () => { try { return localStorage.getItem("ib_narracao") || ""; } catch (e) { return ""; } };
const narracaoLigada = () => { const v = lerNarracao(); return v ? v === "on" : S.trilha === "criancas"; };
function definirNarracao(on, silencioso) { try { localStorage.setItem("ib_narracao", on ? "on" : "off"); } catch (e) {} pararNarracao(); if (!silencioso) { painel(); rota(); toast(on ? "Narração ligada" : "Narração desligada", on ? "Toque em Ouvir, no alto da lição." : "Você pode ligar de novo quando quiser."); } }
const NARR = { fila: [], k: 0, tocando: false, vel: 1, audio: null };
function vozPt() { try { const vs = speechSynthesis.getVoices().filter(v => /^pt(-|_)BR/i.test(v.lang)); return vs.find(v => /natural|neural|online/i.test(v.name)) || vs.find(v => /google/i.test(v.name)) || vs[0] || null; } catch (e) { return null; } }
function barraNarracao() { return `<div class="narr" id="narr" role="region" aria-label="Narração"><button class="bt cor" data-n="ouvir">▶ Ouvir a lição</button><button class="bt sec" data-n="parar">■ Parar</button><label>Velocidade <select data-n="vel"><option value="0.85">Devagar</option><option value="1" selected>Normal</option><option value="1.2">Rápida</option></select></label><span class="narr-msg"></span></div>`; }
function pararNarracao() { NARR.tocando = false; try { speechSynthesis.cancel(); } catch (e) {} if (NARR.audio) { NARR.audio.pause(); NARR.audio = null; } document.querySelectorAll(".lendo").forEach(e => e.classList.remove("lendo")); const b = document.querySelector('#narr [data-n="ouvir"]'); if (b) b.textContent = "▶ Ouvir a lição"; }
function falar(k) {
  if (!NARR.tocando) return;
  document.querySelectorAll(".lendo").forEach(e => e.classList.remove("lendo"));
  if (k >= NARR.fila.length) return pararNarracao();
  NARR.k = k; const el = NARR.fila[k]; el.classList.add("lendo"); el.scrollIntoView({ block: "center", behavior: "smooth" });
  const prox = () => { if (NARR.tocando) setTimeout(() => falar(k + 1), 250); };
  const aud = el.dataset.audio || (el.closest("[data-audio]") || {}).dataset?.audio;
  if (aud) { NARR.audio = new Audio(aud); NARR.audio.playbackRate = NARR.vel; NARR.audio.onended = prox; NARR.audio.onerror = prox; NARR.audio.play().catch(prox); return; }
  const txt = el.innerText.replace(/\s+/g, " ").trim(); if (!txt) return prox();
  const u = new SpeechSynthesisUtterance(txt); u.lang = "pt-BR"; u.rate = NARR.vel; const v = vozPt(); if (v) u.voice = v;
  u.onend = prox; u.onerror = prox; speechSynthesis.speak(u);
}
function ligarNarracao() {
  const bar = document.getElementById("narr"); if (!bar) return;
  if (!("speechSynthesis" in window)) { bar.querySelector(".narr-msg").textContent = "Este navegador não tem leitura em voz alta."; return; }
  try { speechSynthesis.getVoices(); } catch (e) {}
  const juntar = () => [...document.querySelectorAll("#corpo-lic .leitura > h2, #corpo-lic .leitura > h3, #corpo-lic .leitura > .txt > p, #corpo-lic .leitura > .txt > ul > li, #corpo-lic .leitura > .txt > ol > li, #corpo-lic .leitura > .nota, #corpo-lic .leitura > figure figcaption, #corpo-lic .leitura .quiz .q, #corpo-lic .sim-cab b, #corpo-lic .leitura > ol.passos > li")].filter(e => e.offsetParent);
  bar.querySelector('[data-n="ouvir"]').onclick = e => {
    if (NARR.tocando) { pararNarracao(); return; }
    NARR.fila = juntar(); NARR.tocando = true; e.currentTarget.textContent = "❚❚ Pausar"; falar(NARR.k && NARR.k < NARR.fila.length ? NARR.k : 0);
  };
  bar.querySelector('[data-n="parar"]').onclick = () => { pararNarracao(); NARR.k = 0; };
  bar.querySelector('[data-n="vel"]').onchange = e => { NARR.vel = +e.target.value; };
  NARR.k = 0;
}
addEventListener("hashchange", pararNarracao);

/* ---------------- componentes ---------------- */
const ESTADOS = {};   // estado das práticas abertas na página
const visivel = b => !(b.so && (b.so === "tablet") !== modoTablet()) && !(b.trilha && !b.trilha.includes(S.trilha || "jovens")) && !(b.t === "nota" && b.tipo === "prof" && S.trilha !== "prof");
function blocoHTML(b, lic, i) {
  if (b.perfil === "prof" || !visivel(b)) return "";
  const id = `${lic.id}-b${i}`;
  switch (b.t) {
    case "h": return `<h2>${esc(b.x)}</h2>`;
    case "h3": return `<h3>${esc(b.x)}</h3>`;
    case "txt": return `<div class="txt">${pf(b.x ?? b)}</div>`;
    case "html": return pf(b.x);
    case "nota": {
      const tit = { dica: "Dica", atencao: "Atenção", prof: "Para o professor", curio: "Você sabia?" }[b.tipo] || "";
      return `<div class="nota ${b.tipo}"><b>${esc(b.titulo || tit)}</b>${pf(b.x ?? b)}</div>`;
    }
    case "img": return `<figure>${b.alta ? `<a href="${esc(b.alta)}" target="_blank" rel="noopener" title="Abrir o mapa em alta resolução">` : ""}<img src="${esc(b.src)}" alt="${esc(b.alt || b.leg || "")}" loading="lazy">${b.alta ? "</a>" : ""}${b.leg || b.alta ? `<figcaption>${b.leg ? pf(b.leg) : ""}${b.alta ? ` <a href="${esc(b.alta)}" target="_blank" rel="noopener">Abrir em alta resolução</a>` : ""}</figcaption>` : ""}</figure>`;
    case "cod": return `<div class="cod">${b.rot ? `<span class="rot">${esc(b.rot)}</span>` : ""}<button class="copiar" data-cop="${id}">Copiar</button><pre id="${id}"><code>${realce(b.x, b.lang)}</code></pre></div>`;
    case "tab": return `<div class="scroll"><table class="tab"><thead><tr>${b.cab.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${b.linhas.map((l, r) => `<tr>${l.map((c, k) => c === "☐" ? `<td class="td-marca"><label class="marca"><input type="checkbox" data-marca="${id}-r${r}-c${k}" ${S.marcas[`${id}-r${r}-c${k}`] ? "checked" : ""} aria-label="Marcar: ${esc(String(l[0]).replace(/<[^>]+>/g, ""))}"><span></span></label></td>` : `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    case "tarefa": return tarefaHTML(b, lic);
    case "quiz": return `<div class="quiz${b.leitura ? " leitura" : ""}" id="${id}"><div class="q"><small>${b.leitura ? "Leia o código" : "Pergunta rápida"} · +5 pontos</small>${pf(b.q)}${b.cod ? `<pre class="q-cod"><code>${realce(b.cod, b.lang || "js")}</code></pre>` : ""}</div><div class="ops">${b.ops.map((o, k) => `<button data-k="${k}">${o}</button>`).join("")}</div><div class="exp" hidden></div></div>`;
    case "pratica": return `<div class="pratica" id="${id}"></div>`;
    case "sim": return `<div class="sim-cx" id="${id}"><div class="sim-cab"><b>${esc(b.titulo || "Missão no Computador do Atlas")}</b><span class="sim-pts">${S.ganhos[b.id] ? "✓ Missão cumprida" : `+${b.xp || 20} pontos`}</span><button class="sim-cheia" type="button">Tela cheia</button></div><iframe title="Computador do Atlas" src="computador/index.html?missao=${encodeURIComponent(b.missao)}&modo=${modoTablet() ? "tablet" : "pc"}&embed=1" loading="lazy" allow="fullscreen"></iframe>${b.depois ? `<div class="sim-dep txt">${pf(b.depois)}</div>` : ""}</div>`;
    case "ilus": return `<figure class="ilus">${b.svg}${b.leg ? `<figcaption>${pf(b.leg)}</figcaption>` : ""}</figure>`;
    case "mapa": return `<div class="mapa-cod"><div class="m-cab"><b>Mapa do código</b>${b.arquivo ? `<span>${esc(b.arquivo)}</span>` : ""}</div>${b.intro ? `<p class="m-intro">${b.intro}</p>` : ""}<ol>${b.partes.map(p => `<li class="${p[2] ? "voce" : ""}"><b>${p[0]}</b><span>${p[1]}</span>${p[2] ? `<em>você escreve</em>` : ""}</li>`).join("")}</ol></div>`;
    case "robo": return `<div class="robo" id="${id}"></div>`;
    case "camadas": return `<div class="camadas" id="${id}"></div>`;
    case "passos": return `<ol class="passos">${b.itens.map(p => `<li><div><h4>${esc(p.h)}</h4><div class="txt">${pf(p.x)}</div>${p.mock ? `<div class="mock">${p.mock}</div>` : ""}</div></li>`).join("")}</ol>`;
    case "meucod": {
      const arqs = Object.assign({}, b.arqs, S.codigos[b.pid] || {});
      return Object.keys(arqs).map((a, k) => `<div class="cod"><span class="rot">${esc(a)}</span><button class="copiar" data-cop="${id}-${k}">Copiar</button><pre id="${id}-${k}"><code>${realce(arqs[a], a.endsWith(".css") ? "css" : a.endsWith(".js") ? "js" : "html")}</code></pre></div>`).join("");
    }
    case "conf": return `<label class="conf"><input type="checkbox" id="${id}" ${S.ganhos[b.id] ? "checked disabled" : ""}> ${esc(b.x)} <span class="mut" style="margin-left:auto">+${b.xp || 15} pontos</span></label>`;
    default: return "";
  }
}
/* ---------------- tarefas e Caderno da formação ---------------- */
// { t: "tarefa", id, titulo, tempo, voce: [passos], perguntas: [{ id, q, linhas, opc }], turma: [passos], obs }
const resp = id => (S.caderno[id] && S.caderno[id].r) || "";
function tarefaHTML(b, lic) {
  const qs = b.perguntas || [];
  return `<div class="tarefa" id="tf-${esc(b.id || lic.id)}">
    <div class="tf-cab"><b>${esc(b.titulo || "Tarefa")}</b>${b.tempo ? `<span>${esc(b.tempo)}</span>` : ""}</div>
    ${b.voce && b.voce.length ? `<div class="tf-parte"><h4><span class="tf-n">1</span> Você primeiro <small>estudo e preparação do professor</small></h4><ol>${b.voce.map(x => `<li>${x}</li>`).join("")}</ol></div>` : ""}
    ${qs.length ? `<div class="tf-parte tf-resp"><h4><span class="tf-n">${b.voce && b.voce.length ? 2 : 1}</span> No seu Caderno <small>as respostas ficam salvas na sua conta</small></h4>${qs.map((q, k) => `<label class="tf-q"><span>${k + 1}. ${q.q}${q.opc ? ' <em class="mut">(opcional)</em>' : ""}</span><textarea data-cad="${esc(q.id)}" rows="${q.linhas || 3}" placeholder="Escreva aqui">${esc(resp(q.id))}</textarea><small class="tf-salvo" data-salvo="${esc(q.id)}">${resp(q.id) ? "Salvo" : ""}</small></label>`).join("")}</div>` : ""}
    ${b.turma && b.turma.length ? `<div class="tf-parte tf-turma"><h4><span class="tf-n">${(b.voce && b.voce.length ? 1 : 0) + (qs.length ? 1 : 0) + 1}</span> Depois, com a turma <small>em outra aula, quando você já tiver feito a sua parte</small></h4><ol>${b.turma.map(x => `<li>${x}</li>`).join("")}</ol></div>` : ""}
    ${b.obs ? `<p class="tf-obs">${b.obs}</p>` : ""}
  </div>`;
}
function ligarCaderno(raiz) {
  raiz.querySelectorAll("textarea[data-cad]").forEach(ta => {
    let t = null;
    ta.oninput = () => {
      clearTimeout(t);
      const tag = raiz.querySelector(`[data-salvo="${ta.dataset.cad}"]`); if (tag) tag.textContent = "Salvando…";
      t = setTimeout(() => { S.caderno[ta.dataset.cad] = { r: ta.value.slice(0, 4000), t: Date.now(), q: (ta.previousElementSibling?.textContent || "").replace(/\s+/g, " ").trim().slice(0, 300), l: LIC_ATUAL ? LIC_ATUAL.id : "" }; salvar(); if (tag) tag.textContent = "Salvo"; atualizarConcluir(); }, 700);
    };
  });
  raiz.querySelectorAll("input[data-marca]").forEach(x => x.onchange = () => { if (x.checked) S.marcas[x.dataset.marca] = Date.now(); else delete S.marcas[x.dataset.marca]; salvar(); });
}
// o que falta para concluir a lição: confirmações marcadas e respostas obrigatórias escritas
function pendencias(l) {
  const p = [];
  l.blocos.forEach(b => {
    if (b.perfil === "prof" || !visivel(b)) return;
    if (b.t === "conf" && !S.ganhos[b.id]) p.push("marcar a confirmação no fim da lição");
    if (b.t === "tarefa") (b.perguntas || []).forEach(q => { if (!q.opc && resp(q.id).trim().length < 3) p.push("responder no Caderno: " + q.q.replace(/<[^>]+>/g, "").slice(0, 70)); });
  });
  return p;
}
const liberada = (u, l) => { const k = u.licoes.indexOf(l); return k <= 0 || !!S.licoes[u.licoes[k - 1].id] || !!S.licoes[l.id]; };
function atualizarConcluir() {
  const bt = $("#concluir"), cx = $("#falta"); if (!bt || !LIC_ATUAL) return;
  if (S.licoes[LIC_ATUAL.id]) return;
  const p = pendencias(LIC_ATUAL);
  bt.disabled = p.length > 0;
  if (cx) cx.innerHTML = p.length ? `<b>Para concluir esta lição, falta:</b><ul>${[...new Set(p)].map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
}
let LIC_ATUAL = null;
function paginaCaderno() {
  definirCor("var(--verde)");
  const U = C.unidades.filter(u => u.licoes && u.licoes.length);
  const blocos = U.map(u => {
    const ls = u.licoes.map(l => {
      const ts = l.blocos.filter(b => b.t === "tarefa" && (b.perguntas || []).length);
      if (!ts.length) return "";
      return `<div class="cad-lic"><h3><a href="#${l.id}">${esc(l.titulo)}</a></h3>${ts.map(b => `<p class="cad-tf">${esc(b.titulo || "Tarefa")}</p>${b.perguntas.map(q => `<div class="cad-q"><b>${q.q}</b><div class="cad-r">${resp(q.id) ? esc(resp(q.id)).replace(/\n/g, "<br>") : '<span class="mut">ainda sem resposta</span>'}</div></div>`).join("")}`).join("")}</div>`;
    }).join("");
    return ls ? `<section class="cad-mod"><h2>Módulo ${u.num} · ${esc(u.titulo)}</h2>${ls}</section>` : "";
  }).join("");
  const n = Object.values(S.caderno).filter(x => x && x.r && x.r.trim()).length;
  return `<section class="band cab-un"><div class="miolo leitura">
    <p class="migalha"><a href="#inicio">Início</a> / Meu caderno</p>
    <h1 class="ttl">Meu <b>Caderno da formação</b></h1>
    <div class="txt" style="max-width:70ch;margin-top:10px"><p>Tudo o que você escreve nas tarefas fica aqui, organizado por módulo e lição. As respostas são salvas na sua conta e a equipe do Atlas acompanha o seu percurso. Para ter uma cópia em papel ou em PDF, use o botão abaixo. Ele serve também como portfólio das suas ações com o Atlas.</p></div>
    <p class="nao-imprimir" style="margin-top:12px"><button class="bt cor" id="imprimir-cad">Imprimir ou salvar em PDF</button> <span class="mut">${n} resposta${n === 1 ? "" : "s"} escrita${n === 1 ? "" : "s"}</span></p>
  </div></section>
  <section class="band"><div class="miolo leitura caderno-imp"><div class="cad-cab-imp"><b>Caderno da formação · O Atlas Macacu na sala de aula</b><span>${esc(S.apelido || "")} · impresso em ${new Date().toLocaleDateString("pt-BR")}</span></div>${blocos || '<p class="mut">Você ainda não respondeu nenhuma tarefa.</p>'}</div></section>`;
}
const SIMS = {};
addEventListener("message", e => { const d = e.data && e.data.pcaSim; if (!d || !d.ok || !SIMS[d.missao]) return; const { b, el } = SIMS[d.missao]; if (ganhar(b.id, b.xp || 20, b.titulo || "Missão cumprida")) { const p = el.querySelector(".sim-pts"); if (p) p.textContent = "✓ Missão cumprida"; } });
function ligarSim(b, el) {
  SIMS[b.missao] = { b, el };
  const bt = el.querySelector(".sim-cheia");
  bt.onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen().catch(() => el.classList.toggle("cheia")); else el.classList.toggle("cheia"); };
  document.addEventListener("fullscreenchange", () => { bt.textContent = document.fullscreenElement === el ? "Sair da tela cheia" : "Tela cheia"; });
}
function ligarBlocos(lic) {
  lic.blocos.forEach((b, i) => {
    if (b.perfil === "prof" || !visivel(b)) return;
    const id = `${lic.id}-b${i}`, el = document.getElementById(id);
    if (b.t === "quiz") ligarQuiz(b, el, id);
    if (b.t === "pratica") montarPratica(b, el, lic);
    if (b.t === "robo") montarRobo(b, el);
    if (b.t === "camadas") montarCamadas(b, el);
    if (b.t === "sim") ligarSim(b, el);
    if (b.t === "conf") el.onchange = () => { if (el.checked) { ganhar(b.id, b.xp || 15, b.x); el.disabled = true; } };
  });
  ligarCaderno(app);
  app.querySelectorAll(".copiar").forEach(bt => bt.onclick = async () => {
    try { await navigator.clipboard.writeText(document.getElementById(bt.dataset.cop).innerText); bt.textContent = "Copiado!"; } catch (e) { bt.textContent = "Selecione e copie"; }
    setTimeout(() => bt.textContent = "Copiar", 1600);
  });
}
function ligarQuiz(b, el, id) {
  const exp = el.querySelector(".exp"); let tentou = false;
  el.querySelectorAll(".ops button").forEach(bt => bt.onclick = () => {
    const k = +bt.dataset.k;
    if (k === b.certa) {
      bt.classList.add("certa"); el.querySelectorAll(".ops button").forEach(x => x.disabled = true);
      exp.hidden = false; exp.innerHTML = `<b>Isso!</b> ${pf(b.exp)}`;
      if (!tentou) ganhar("quiz-" + id, 5, "Resposta certa de primeira");
    } else { tentou = true; bt.classList.add("errada"); bt.disabled = true; exp.hidden = false; exp.innerHTML = `<b>Ainda não.</b> ${pf(b.dica || "Releia o trecho acima e tente outra.")}`; }
  });
}

function montarPratica(b, el, lic) {
  const pid = b.id;
  const salvo = S.codigos[pid] || {};
  const st = ESTADOS[pid] = { arqs: Object.fromEntries(Object.keys(b.arqs).map(a => [a, salvo[a] ?? b.arqs[a]])), atual: b.edit[0], mapa: [], tentativas: 0, ja: false, tablet: modoTablet() };
  st.teclas = st.tablet ? teclasUsadas(b) : [];
  const nomes = [...b.edit, ...Object.keys(b.arqs).filter(a => !b.edit.includes(a))];
  const feito = !!S.ganhos[pid];
  el.innerHTML = `
    <div class="p-cab"><b>${esc(b.titulo || "Mão na massa")}</b><span>${feito ? `<span class="selo">✓ Desafio vencido</span>` : `Desafio: +${b.xp || 25} pontos`}</span></div>
    <div class="p-inst txt">${pf(b.inst)}</div>
    ${b.desafio ? `<div class="desafio"><b>Desafio</b><div class="txt">${pf(b.desafio.x)}</div></div>` : ""}
    <div class="p-grade">
      <div><div class="arqs" role="tablist">${nomes.map(a => `<button role="tab" data-a="${a}">${a}${b.edit.includes(a) ? "" : "<small>só ler</small>"}</button>`).join("")}</div>
        <div class="ed"><div class="num">1</div><textarea spellcheck="false" aria-label="Editor de código"></textarea></div></div>
      <div class="res"><div class="bar"><i></i><i></i><i></i><span>Resultado</span></div><iframe title="Resultado"></iframe><div class="console" hidden><div class="c-cab">Console <small>o que o programa mostrou com console.log</small></div><pre></pre></div></div>
    </div>
    <div class="p-acoes">
      ${b.desafio ? `<button class="bt cor" data-a="verificar">Verificar desafio</button>` : ""}
      <button class="bt sec" data-a="desfazer">Voltar ao original</button>
      ${b.solucao ? `<button class="bt sec" data-a="solucao" hidden>Ver uma solução</button>` : ""}
    </div>
    <div class="msg" hidden></div>`;
  const ta = el.querySelector("textarea"), num = el.querySelector(".num"), msg = el.querySelector(".msg");
  const numerar = () => { num.textContent = Array.from({ length: ta.value.split("\n").length }, (_, k) => k + 1).join("\n"); };
  const abrirArq = a => {
    st.atual = a; el.querySelectorAll(".arqs button").forEach(x => x.setAttribute("aria-selected", x.dataset.a === a));
    ta.value = st.arqs[a]; ta.readOnly = !b.edit.includes(a); numerar(); ta.scrollTop = 0; num.scrollTop = 0;
  };
  const mostrar = (h, tipo) => { msg.hidden = !h; msg.className = "msg " + (tipo || ""); msg.innerHTML = h || ""; };
  const cons = el.querySelector(".console"), consPre = cons.querySelector("pre");
  st.aoLog = d => { cons.hidden = false; const lin = document.createElement("div"); lin.className = d.tipo === "error" ? "c-erro" : ""; lin.textContent = "› " + d.texto; consPre.appendChild(lin); consPre.scrollTop = consPre.scrollHeight; };
  const rodar = (testes) => {
    st.ja = false;
    consPre.innerHTML = ""; cons.hidden = true;
    const r = montarDoc(st.arqs, { pid, ordemJS: b.ordemJS, testes, cssExtra: b.cssExtra, semBase: b.semBase, tablet: st.tablet, teclas: st.teclas });
    st.mapa = r.mapa;
    iframeCom(el.querySelector(".res iframe"), r.doc);
  };
  let tmr;
  ta.addEventListener("input", () => {
    numerar(); if (ta.readOnly) return;
    st.arqs[st.atual] = ta.value; (S.codigos[pid] = S.codigos[pid] || {})[st.atual] = ta.value; salvar();
    mostrar(""); clearTimeout(tmr); tmr = setTimeout(() => rodar(), st.tablet ? 1200 : 400);
  });
  ta.addEventListener("scroll", () => num.scrollTop = ta.scrollTop);
  ta.addEventListener("keydown", e => { if (e.key === "Tab" && !ta.readOnly) { e.preventDefault(); ta.setRangeText("  ", ta.selectionStart, ta.selectionEnd, "end"); ta.dispatchEvent(new Event("input")); } });
  el.querySelectorAll(".arqs button").forEach(x => x.onclick = () => abrirArq(x.dataset.a));
  el.querySelectorAll(".p-acoes button").forEach(x => x.onclick = () => {
    const a = x.dataset.a;
    if (a === "desfazer") { st.arqs[st.atual] = b.arqs[st.atual]; if (S.codigos[pid]) delete S.codigos[pid][st.atual]; salvar(); abrirArq(st.atual); mostrar(""); rodar(); }
    if (a === "verificar") { st.aoVerificar && st.aoVerificar(); mostrar("Verificando..."); rodar(b.desafio.testes); }
    if (a === "solucao") { for (const k in b.solucao) st.arqs[k] = b.solucao[k]; abrirArq(st.atual); rodar(); mostrar("Esta é <b>uma</b> solução possível. Existem outras! Compare com a sua.", "ok"); st.aoSolucao && st.aoSolucao(); }
  });
  st.aoErro = d => {
    if (st.ja) return; st.ja = true;
    for (const [a, ini, n] of st.mapa) if (d.linhaDoc >= ini && d.linhaDoc < ini + n) { d.arquivo = a; d.linha = d.linhaDoc - ini + 1; }
    const dica = (DICAS_ERRO.find(([r]) => r.test(d.pcaErro)) || [0, "Leia com calma a linha indicada e a de cima."])[1];
    mostrar(`<b>Erro${d.arquivo ? " no " + esc(d.arquivo) : ""}${d.linha ? ", linha " + d.linha : ""}.</b> ${dica}<br><small>Mensagem do computador: ${esc(d.pcaErro)}</small>`, "erro");
  };
  st.aoTeste = res => {
    const t = b.desafio.testes, ok = res.every(Boolean);
    st.tentativas++;
    const lista = `<ul class="checks">${t.map(([d], k) => `<li class="${res[k] ? "ok" : ""}">${esc(d)}</li>`).join("")}</ul>`;
    if (ok) {
      mostrar(`<b>Desafio vencido!</b>${lista}`, "ok");
      if (ganhar(pid, b.xp || 25, b.titulo || "Desafio")) el.querySelector(".p-cab span").innerHTML = `<span class="selo">✓ Desafio vencido</span>`;
    } else {
      mostrar(`<b>Quase lá.</b> Veja o que ainda falta:${lista}${b.desafio.dica && st.tentativas >= 1 ? `<div style="margin-top:6px"><b>Dica:</b> ${pf(b.desafio.dica)}</div>` : ""}`, "erro");
      if (st.tentativas >= 3) { const s = el.querySelector('[data-a="solucao"]'); if (s) s.hidden = false; }
    }
  };
  abrirArq(st.atual);
  if (st.tablet) adaptarTablet(b, el, st, { ta, rodar, abrirArq, mostrar });
  rodar();
}
window.addEventListener("message", e => {
  const d = e.data || {};
  if (d.pcaErro !== undefined && d.pid && ESTADOS[d.pid]) ESTADOS[d.pid].aoErro(d);
  if (d.pcaTeste && ESTADOS[d.pcaTeste]) ESTADOS[d.pcaTeste].aoTeste(d.res);
  if (d.pcaLog && ESTADOS[d.pcaLog] && ESTADOS[d.pcaLog].aoLog) ESTADOS[d.pcaLog].aoLog(d);
});

function montarCamadas(b, el) {
  el.innerHTML = `<div class="lig"><label><input type="checkbox" checked disabled> HTML</label><label><input type="checkbox" data-c="css" checked> CSS</label><label><input type="checkbox" data-c="js" checked> JavaScript</label></div><iframe title="Exemplo"></iframe>`;
  const draw = () => {
    const css = el.querySelector('[data-c=css]').checked, js = el.querySelector('[data-c=js]').checked;
    const arqs = { "index.html": b.html }; if (css) arqs["estilo.css"] = b.css; if (js) arqs["jogo.js"] = b.js;
    iframeCom(el.querySelector("iframe"), montarDoc(arqs, { semBase: !css }).doc);
  };
  el.querySelectorAll("input[data-c]").forEach(c => c.onchange = draw); draw();
}

function montarRobo(b, el) {
  let fase = 0;
  const desenha = () => {
    const F = b.fases[fase], linhas = F.mapa, alt = linhas.length, larg = linhas[0].length;
    let pos = null; linhas.forEach((l, y) => [...l].forEach((c, x) => { if (c === "S") pos = [x, y]; }));
    const prog = [];
    el.innerHTML = `
      <div class="p-cab" style="background:var(--cor);color:#fff;display:flex;justify-content:space-between;padding:10px 14px;flex-wrap:wrap;gap:8px"><b style="text-transform:uppercase;letter-spacing:.05em;font-size:14px">${esc(b.titulo)} · Fase ${fase + 1} de ${b.fases.length}</b><span style="font-size:13px;font-weight:700">${S.ganhos[b.id + "-" + fase] ? "✓ Vencida" : "+10 pontos"}</span></div>
      <div class="p-inst txt">${pf(F.x)}</div>
      <div class="r-grade">
        <div class="tab-robo" style="grid-template-columns:repeat(${larg},auto)">${linhas.map(l => [...l].map(c => `<div class="${{ A: "agua", M: "mata", F: "meta" }[c] || ""}">${c === "F" ? esc(F.meta || "Escola") : ""}</div>`).join("")).join("")}</div>
        <div class="prog-robo">
          <div class="cmds">${[["N", "↑ Norte"], ["S", "↓ Sul"], ["L", "→ Leste"], ["O", "← Oeste"]].map(([k, t]) => `<button data-k="${k}">${t}</button>`).join("")}</div>
          <ol aria-label="Programa"></ol>
          <div class="cmds"><button data-x="exec" style="background:var(--ink);color:var(--bg)">▶ Executar</button><button data-x="volta">Apagar último</button><button data-x="limpa">Limpar</button></div>
          <div class="msg" hidden style="border:0;padding:8px 10px"></div>
        </div>
      </div>`;
    const celulas = [...el.querySelectorAll(".tab-robo div")], ol = el.querySelector("ol"), msg = el.querySelector(".msg");
    const bicho = document.createElement("span"); bicho.className = "bicho";
    const por = p => celulas[p[1] * larg + p[0]].appendChild(bicho);
    por(pos);
    const lista = () => { ol.innerHTML = prog.map(k => `<li>ANDE PARA O ${({ N: "NORTE", S: "SUL", L: "LESTE", O: "OESTE" })[k]}</li>`).join(""); ol.scrollTop = ol.scrollHeight; };
    const aviso = (t, ok) => { msg.hidden = false; msg.className = "msg " + (ok ? "ok" : "erro"); msg.innerHTML = t; };
    el.querySelectorAll("[data-k]").forEach(x => x.onclick = () => { if (prog.length < 40) { prog.push(x.dataset.k); lista(); } });
    let rodando = false;
    el.querySelectorAll("[data-x]").forEach(x => x.onclick = () => {
      if (rodando) return;
      if (x.dataset.x === "volta") { prog.pop(); lista(); }
      if (x.dataset.x === "limpa") { prog.length = 0; lista(); por(pos); msg.hidden = true; }
      if (x.dataset.x === "exec") {
        if (!prog.length) return aviso("O programa está vazio. Clique nas direções para escrever as instruções.");
        rodando = true; msg.hidden = true; let p = pos.slice(), k = 0; por(p);
        const passo = () => {
          [...ol.children].forEach((li, j) => li.classList.toggle("atual", j === k));
          const d = { N: [0, -1], S: [0, 1], L: [1, 0], O: [-1, 0] }[prog[k]];
          const q = [p[0] + d[0], p[1] + d[1]];
          const c = linhas[q[1]] && linhas[q[1]][q[0]];
          if (!c) { rodando = false; return aviso(`<b>Instrução ${k + 1}:</b> a Lontrilha ia sair do mapa! Ela fez exatamente o que estava escrito. Corrija essa linha.`); }
          if (c === "A" || c === "M") { rodando = false; p = q; por(p); return aviso(`<b>Instrução ${k + 1}:</b> ${c === "A" ? "a Lontrilha entrou no rio" : "a Lontrilha se perdeu na mata"}. O computador não desvia sozinho: ele segue o programa. Corrija a instrução ${k + 1}.`); }
          p = q; por(p); k++;
          if (k < prog.length) return setTimeout(passo, 380);
          rodando = false;
          if (c === "F") {
            aviso(`<b>Chegou!</b> ${prog.length} instruções. ${F.ideal && prog.length > F.ideal ? `Dá para chegar com ${F.ideal}. Consegue?` : ""}`, true);
            if (ganhar(b.id + "-" + fase, 10, `${b.titulo}: fase ${fase + 1}`)) el.querySelector(".p-cab span").textContent = "✓ Vencida";
            if (fase + 1 < b.fases.length) { const nx = document.createElement("button"); nx.className = "bt cor"; nx.style.marginTop = "8px"; nx.textContent = "Próxima fase"; nx.onclick = () => { fase++; desenha(); }; msg.appendChild(document.createElement("br")); msg.appendChild(nx); }
          } else aviso("O programa acabou, mas a Lontrilha ainda não chegou. Faltam instruções!");
        };
        setTimeout(passo, 250);
      }
    });
  };
  desenha();
}


/* ---------------- guia do professor (só no modo Professor) ---------------- */
/* Gabarito e soluções ficam desligados até existir login de professor (por causa dos certificados). */
let MOSTRAR_GABARITO = false;
let FORMADOR = false;   // liga quando a conta é de formador aprovado no painel (conta-curso.js)
let FORMADORES_CARREGADO = false;
// o conteúdo da área dos formadores não fica nos arquivos do site: o conta-curso.js lê do Firebase (só contas autorizadas no painel)
function carregarFormadores(feito) { FORMADORES_CARREGADO = !!window.PROFESSORES; feito(); }   // liga quando a conta é de professor aprovado (conta-curso.js)
function notaTabletProf(l) {
  const N = (window.NOTAS_TABLET || {})[l.id], pr = l.blocos.filter(b => b.t === "pratica");
  const NOME_T = { ArrowLeft: "seta esquerda", ArrowUp: "seta para cima", ArrowDown: "seta para baixo", ArrowRight: "seta direita", " ": "Espaço" };
  const teclas = [...new Set(pr.flatMap(b => teclasUsadas(b).map(t => NOME_T[t[0]] || t[1])))];
  const partes = [];
  if (pr.length) partes.push(`<p>No tablet, ${pr.length === 1 ? "a prática pode" : "as práticas podem"} ser ${pr.length === 1 ? "feita" : "feitas"} de dois jeitos: <b>montar com blocos</b> (as linhas aparecem como peças para pôr em ordem, com uma peça a mais para confundir) ou <b>escrever</b>, com o teclado de código. O desafio, as verificações e os pontos são os mesmos.</p><p>Numa turma com computadores e tablets, dá para formar duplas mistas: quem está no tablet monta e explica a ordem; quem está no computador escreve a mesma solução.</p>`);
  if (teclas.length) partes.push(`<p>O jogo desta lição usa teclado. No tablet, aparecem botões na tela: <b>${teclas.join(", ")}</b>.</p>`);
  if (N && N.prof) partes.push(`<p>${N.prof}</p>`);
  else if (N && N.aluno) partes.push(N.aluno);
  return partes.join("");
}
function guiaProfessor(l) {
  const G = (window.GUIAS || {})[l.id];
  const quizzes = l.blocos.filter(b => b.t === "quiz");
  const desafios = l.blocos.filter(b => b.t === "pratica" && b.desafio);
  const robo = l.blocos.some(b => b.t === "robo");
  if (!G && !quizzes.length && !desafios.length && !(l.objetivos || []).length) return "";
  const sec = (tit, corpo, aberto) => corpo ? `<details ${aberto ? "open" : ""}><summary>${tit}</summary><div class="g-corpo">${corpo}</div></details>` : "";
  const tabela = (cab, linhas) => `<div class="scroll"><table class="tab"><thead><tr>${cab.map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>${linhas.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const total = G && G.plano ? G.plano.reduce((a, p) => a + (parseInt(p[0]) || 0), 0) : 0;
  const gab = [
    ...quizzes.map((q, k) => `<li><b>Pergunta ${k + 1}:</b> ${pf(q.q)}<br>Resposta: <b>${q.ops[q.certa]}</b>. ${pf(q.exp)}</li>`),
    ...desafios.map(d => `<li><b>Desafio "${esc(d.titulo || "")}":</b> a correção é automática (${d.desafio.testes.length} verificações). Na lição, o botão <b>Ver uma solução</b> só aparece depois de três tentativas; a solução completa está logo abaixo, neste guia.</li>`),
    ...(robo ? [`<li><b>Lontrilha no mapa:</b> fase 1 = Leste, Leste, Sul, Sul (4). Fase 2 = 14 instruções (Sul, Sul, Leste, Sul, Leste, Leste, Norte, Norte, Norte, Leste, Leste, Sul, Sul, Sul). Fase 3 = 34 instruções em zigue-zague (7 Leste, 2 Sul, 7 Oeste, 2 Sul, 7 Leste, 2 Sul, 7 Oeste).</li>`] : [])
  ].join("");
  const notas = l.blocos.filter(b => b.perfil === "prof" || b.tipo === "prof").map(b => pf(b.x ?? b)).join("");
  const objs = pfProf(l.objetivos);
  const sols = desafios.filter(d => d.solucao).map(d => `<details class="sol"><summary>Solução: ${esc(d.titulo || "desafio")}</summary><div class="g-corpo"><p class="mut">Uma solução possível. Aceite qualquer código que passe nas ${d.desafio.testes.length} verificações.</p>${Object.keys(d.solucao).map(a => `<div class="cod"><span class="rot">${esc(a)}</span><pre><code>${realce(d.solucao[a], a.endsWith(".css") ? "css" : a.endsWith(".js") ? "js" : "html")}</code></pre></div>`).join("")}</div></details>`).join("");
  return `<div class="guia"><h2>Guia da lição</h2>
    ${G && G.resumo ? `<p class="g-res">${G.resumo}</p>` : ""}
    ${objs && objs.map ? sec("Objetivos de aprendizagem", `<ul>${objs.map(o => `<li>${o}</li>`).join("")}</ul>`, true) : ""}
    ${G ? sec(`Plano da aula${total ? ` · cerca de ${total} min` : ""}`, G.plano ? tabela(["Tempo", "Momento", "O que fazer"], G.plano) : "", true) : ""}
    ${G ? sec("Antes da aula", G.preparo) : ""}
    ${G ? sec("Erros comuns e como ajudar", G.erros ? tabela(["O aluno...", "Como ajudar sem dar a resposta"], G.erros) : "") : ""}
    ${MOSTRAR_GABARITO ? sec("Gabarito comentado", gab ? `<ul>${gab}</ul>` : "") : ""}
    ${MOSTRAR_GABARITO ? sec("Soluções dos desafios", sols ? `<p class="mut">Se você ainda vai fazer a lição como estudante, deixe para abrir depois.</p>${sols}` : "") : ""}
    ${sec("Notas para a aula", notas)}
    ${sec("Computador e tablet", notaTabletProf(l))}
    ${G ? sec("Perguntas para conversar com a turma", G.conversa ? `<ul>${G.conversa.map(c => `<li>${c}</li>`).join("")}</ul>` : "") : ""}
    ${G ? sec("Conexões com outras disciplinas", G.conexoes ? tabela(["Disciplina", "Ideia para explorar"], G.conexoes) : "") : ""}
    ${G ? sec("Adaptação por segmento", G.segmentos ? tabela(["Segmento", "Como adaptar"], G.segmentos) : "") : ""}
  </div>`;
}

/* ---------------- páginas ---------------- */
const corDe = u => `var(--${u.cor})`;
function definirCor(c) { document.documentElement.style.setProperty("--cor", c); }
function progressoUnidade(u) {
  if (!u.licoes || !u.licoes.length) return 0;
  return Math.round(100 * u.licoes.filter(l => S.licoes[l.id]).length / u.licoes.length);
}

const TRILHAS = [
  ["criancas", "Primeiros cliques", "Para crianças dos anos iniciais. Frases curtas, muitas imagens e narração ligada."],
  ["jovens", "Explorador digital", "Para estudantes dos anos finais, do Ensino Médio e da EJA, e para quem está começando."],
  ["prof", "Professor na sala de informática", "Para professores de qualquer disciplina. Traz dicas para usar cada lição com a turma."]
];
function escolherTrilha(t) { S.trilha = t; if (t === "criancas" && lerNarracao() === "") definirNarracao(true, true); salvar(); painel(); rota(); toast("Trilha escolhida", TRILHAS.find(x => x[0] === t)[1]); }
function seletorTrilha() {
  return `<div class="trilhas-esc">${TRILHAS.map(([id, nome, d]) => `<button class="tr-esc ${S.trilha === id ? "on" : ""}" data-trilha="${id}"><b>${nome}</b><span>${d}</span>${S.trilha === id ? '<em>Trilha atual</em>' : ""}</button>`).join("")}</div>`;
}
function paginaInicio() {
  definirCor("var(--laranja)");
  const F = window.FORMACAO || {};
  return `
  <section class="heroi"><img class="fundo" src="img/serra.jpg" alt="">
    <div class="dentro">
      <span class="aba" style="color:#1d1d1b">Formação continuada · 40 horas</span>
      <h1>O Atlas Macacu<b>na sala de aula</b></h1>
      <p>Uma formação para professoras e professores de todos os segmentos e disciplinas da rede: conhecer Cachoeiras de Macacu pelo <b>Atlas impresso</b>, que está na sua escola, usar os <b>jogos e as ferramentas</b> do site com a turma e planejar aulas que partem do lugar onde os estudantes vivem.</p>
      <div class="acoes"><a class="bt cor" href="#${proximaLicao()}">${S.xp ? "Continuar de onde parei" : "Começar a formação"}</a><a class="bt sec" href="#como-funciona">Como funciona</a><a class="bt sec" href="#jogos">Os jogos na sala de aula</a><a class="bt sec" href="#progresso">Minha certificação</a></div>
    </div>
    <p class="cred">Pedra do Focinho de Porco · foto: Jefferson Pereira</p>
  </section>
  <section class="band"><div class="miolo">
    <h2 class="ttl">Os <b>módulos</b></h2>
    <p class="mut">Siga na ordem. A formação começa com o encontro presencial de abertura (a mini oficina) e termina com o encontro de relatos.</p>
    <div class="trilha">${C.unidades.map(u => {
      const pr = progressoUnidade(u), breve = !u.licoes || !u.licoes.length;
      return `<a class="parada ${breve ? "breve" : ""}" href="#${u.id}" style="--c:${corDe(u)}">
        <div class="topo-c"></div><span class="num">${u.num}</span>
        <div class="corpo"><span class="tipo">${esc(u.tipo)}</span><h3>${esc(u.titulo)}</h3><p>${pf(u.resumo)}</p>
        ${breve ? `<span class="estado mut">Em construção</span>` : `<span class="estado">${u.licoes.length} partes · ${pr}% feito</span><div class="prog"><i style="width:${pr}%"></i></div>`}</div></a>`;
    }).join("")}</div>
  </div></section>
  <section class="band"><div class="miolo">
    <div class="dois">
      <div class="cx"><h2>Duas entregas</h2><div class="corpo"><p>No <b>módulo 4</b>, você escreve um <b>plano de aula</b> com o Atlas. No <b>módulo 5</b>, aplica com a turma e escreve um <b>relato</b> com evidências. A equipe do Atlas lê e devolve comentários.</p></div></div>
      <div class="cx"><h2>Certificado</h2><div class="corpo"><p>Emitido em conjunto pela <b>Secretaria Municipal de Educação</b> e pelo <b>Atlas Macacu</b>, com 40 horas, para quem conclui os cinco módulos e tem as duas entregas aprovadas.</p></div></div>
    </div>
  </div></section>`;
}
function proximaLicao() {
  for (const u of C.unidades) for (const l of (u.licoes || [])) if (!S.licoes[l.id]) return l.id;
  return "inicio";
}

function paginaComo() {
  definirCor("var(--laranja)");
  const F = window.FORMACAO || {};
  return `<section class="band"><div class="miolo leitura">
    <p class="migalha"><a href="#inicio">Início</a> / Como funciona</p>
    <h1 class="ttl">Como <b>funciona</b></h1>
    <div class="corpo-lic" style="margin-top:18px">
      <h2>Formato</h2>
      <div class="txt"><p>A formação é <b>híbrida</b>: a maior parte acontece aqui, no seu ritmo, no computador, no tablet ou no celular. Há dois encontros presenciais: a <b>abertura</b> (a mini oficina de apresentação do Atlas, dos jogos e dos cursos) e o <b>encerramento</b>, em que cada pessoa apresenta o relato da aplicação com a turma.</p></div>
      <h2>Carga horária</h2>
      <table class="tab"><thead><tr><th>Módulo</th><th>Horas</th></tr></thead><tbody>${C.unidades.map(u => `<tr><td>${u.num}. ${esc(u.titulo)}</td><td>${esc(u.carga || "")}</td></tr>`).join("")}<tr><td><b>Total</b></td><td><b>40 h</b></td></tr></tbody></table>
      <div class="txt"><p>As horas incluem as leituras e as atividades da plataforma, as atividades com o Atlas impresso, os encontros presenciais, o planejamento e a aplicação com a turma.</p></div>
      <h2>O Atlas impresso em todos os módulos</h2>
      <div class="txt"><p>Cada módulo tem pelo menos uma atividade feita com o livro em mãos. As propostas alternam o impresso e o digital, para que o Atlas seja usado também em escolas sem laboratório ou sem internet.</p></div>
      <h2>Avaliação e certificado</h2>
      <div class="txt"><p>Em cada módulo há perguntas rápidas e atividades curtas, marcadas como feitas por você. As duas entregas (plano de aula e relato) seguem modelos em Google Documentos e são avaliadas pela equipe do Atlas, que devolve comentários. O certificado de 40 horas é emitido em conjunto pela Secretaria Municipal de Educação e pelo Atlas Macacu.</p></div>
      <h2>Narração</h2>
      <div class="txt"><p>O botão <b>Narração</b>, lá em cima, lê os textos em voz alta. Tudo o que é narrado também está escrito.</p></div>
      <div class="nota atencao"><b>Onde fica o seu progresso</b><p>O progresso fica guardado neste navegador. Use sempre o mesmo aparelho, ou anote o que já concluiu. As entregas ficam nos seus Google Documentos, compartilhados com a equipe.</p></div>
    </div></div></section>`;
}
function paginaProgresso() {
  definirCor("var(--laranja)");
  const n = nivel(S.xp);
  return `<section class="band"><div class="miolo leitura">
    <p class="migalha"><a href="#inicio">Início</a> / Meu progresso</p>
    <h1 class="ttl">Meu <b>progresso</b></h1>
    <div class="dois" style="margin-top:18px">
      <div class="cx"><h2>Quem está estudando</h2><div class="corpo">
        <label for="apelido"><b>Apelido</b> <span class="mut">(não use o nome completo)</span></label>
        <div style="display:flex;gap:8px;margin-top:6px"><input id="apelido" value="${esc(S.apelido)}" maxlength="20" style="flex:1;border:2px solid var(--linha);padding:8px;min-height:44px;background:var(--bg)"><button class="bt" id="salvar-ap">Salvar</button></div>
      </div></div>
      <div class="cx"><h2>Nível</h2><div class="corpo"><p style="margin:0;font-size:28px;font-weight:900;text-transform:uppercase">${n.nome}</p><p style="margin:0">${S.xp} pontos${n.prox ? ` · faltam ${n.falta} para ${n.prox}` : ""}</p><div class="prog" style="margin-top:8px;--c:var(--laranja)"><i style="width:${n.pct}%"></i></div></div></div>
    </div>
    <div class="cx" style="margin-top:18px"><h2>Medalhas</h2><div class="corpo"><div class="medalhas">${C.unidades.map(u => `<div class="medalha ${S.medalhas[u.id] ? "ganha" : ""}" style="--mc:${corDe(u)}"><div class="disco">${esc(u.medalha.sigla)}</div>${esc(u.medalha.nome)}</div>`).join("")}</div></div></div>
    <div class="cx" style="margin-top:18px"><h2>Certificado da formação</h2><div class="corpo">
      ${(() => { const U = C.unidades.filter(u => u.licoes && u.licoes.length), feitos = U.filter(u => S.medalhas[u.id]).length, ent = ["conf-m4-entrega", "conf-m5-entrega"].map(k => !!S.ganhos[k]);
        const cert = (S.certificados || {}).formacao;
        return `<ul style="margin:0 0 10px;padding-left:20px"><li>Módulos concluídos: <b>${feitos} de ${U.length}</b></li><li>Plano de aula compartilhado: <b>${ent[0] ? "sim" : "ainda não"}</b></li><li>Relato compartilhado: <b>${ent[1] ? "sim" : "ainda não"}</b></li></ul>
        <p style="margin:0 0 10px">O certificado de 40 horas é emitido em conjunto pela Secretaria Municipal de Educação de Cachoeiras de Macacu e pelo Atlas Macacu, depois que os cinco módulos estiverem concluídos e a equipe aceitar o plano de aula e o relato.</p>
        ${cert ? `<a class="bt" href="certificado.html?c=${esc(cert)}" target="_blank" rel="noopener">Ver o meu certificado</a>` : `<div id="fm-inscricao"><p class="mut" style="margin:0">${window.CURSO_API && window.CURSO_API.temConta ? "Carregando a sua inscrição…" : "Para se inscrever e receber o certificado, entre com a sua conta na tela \"Quem está jogando?\"."}</p></div>`}`; })()}
    </div></div>
    <div style="margin-top:18px;display:flex;gap:10px;flex-wrap:wrap"><button class="bt sec" id="zerar">Apagar meu progresso</button></div>
    <div id="conf-zerar" hidden class="nota atencao" style="margin-top:10px"><b>Tem certeza?</b><p>Isso apaga pontos, medalhas e todos os códigos salvos neste navegador.</p><button class="bt" id="zerar-sim" style="margin-top:8px">Sim, apagar tudo</button></div>
  </div></section>`;
}

function hm(m) { m = Math.round(m || 0); const h = Math.floor(m / 60), r = m % 60; return h ? (r ? `${h} h ${r} min` : `${h} h`) : `${r} min`; }
function tempoLicao(l) { const e = l.estudo || 0, t = l.tarefa || 0; return (e || t) ? e + t : (l.minutos || 20); }
function tempoTxt(l) {
  const e = l.estudo || 0, t = l.tarefa || 0;
  if (!e && !t) return `${l.minutos || 20} min`;
  return [e ? `${hm(e)} de estudo` : "", t ? `${hm(t)} de ${l.presencial ? "encontro presencial" : "tarefa"}` : ""].filter(Boolean).join(" + ");
}
function paginaUnidade(u) {
  definirCor(corDe(u));
  const breve = !u.licoes || !u.licoes.length;
  return `<section class="band cab-un"><div class="miolo">
    <p class="migalha"><a href="#inicio">Início</a> / Módulo ${u.num}</p>
    <span class="aba">${esc(u.tipo)}</span>
    <h1 class="ttl" style="margin-top:12px">Módulo ${u.num} · <b>${esc(u.titulo)}</b></h1>
    <div class="txt" style="max-width:70ch;margin-top:12px">${pf(u.apresentacao || u.resumo)}</div>
  </div></section>
  <section class="band"><div class="miolo leitura">
    ${breve ? `<div class="nota curio"><b>Em construção</b><div class="txt">${pf(u.planejado)}</div></div>` : `
    <h2 style="font-size:20px;text-transform:uppercase">As lições</h2>
    <p class="mut" style="margin:0 0 10px">Você pode começar por qualquer módulo. Dentro do módulo, as lições abrem em ordem: conclua uma para liberar a próxima.</p>
    <ol class="licoes">${u.licoes.map((l, k) => `<li><a href="#${l.id}" class="${S.licoes[l.id] ? "feita" : liberada(u, l) ? "" : "travada"}"><span class="n">${S.licoes[l.id] ? "✓" : liberada(u, l) ? k + 1 : "🔒"}</span><span><b>${esc(l.titulo)}</b><span class="r">${esc(pf(l.resumo))}</span></span><span class="xpl">${hm(tempoLicao(l))}</span></a></li>`).join("")}</ol>
    ${u.fechamento ? `<div class="cx resumo-un" style="margin-top:22px"><h2>Resumo da unidade</h2><div class="corpo"><ul>${u.fechamento.pontos.map(p => `<li>${p}</li>`).join("")}</ul>${u.fechamento.cola ? `<p style="margin:10px 0 0"><a class="bt sec" href="#cola-${u.id}">Abrir a folha de consulta</a></p>` : ""}</div></div>` : ""}
    <div class="cx" style="margin-top:22px"><h2>Medalha da unidade</h2><div class="corpo" style="display:flex;gap:14px;align-items:center"><div class="medalha ${S.medalhas[u.id] ? "ganha" : ""}" style="--mc:${corDe(u)}"><div class="disco">${esc(u.medalha.sigla)}</div></div><p style="margin:0"><b>${esc(u.medalha.nome)}</b><br><span class="mut">Conclua todas as lições desta unidade.</span></p></div></div>`}
  </div></section>`;
}

function paginaLicao(u, l) {
  definirCor(corDe(u));
  const k = u.licoes.indexOf(l), ant = u.licoes[k - 1], prox = u.licoes[k + 1];
  if (!liberada(u, l)) return `<section class="band"><div class="miolo leitura"><p class="migalha"><a href="#inicio">Início</a> / <a href="#${u.id}">Módulo ${u.num}</a></p><h1 class="ttl" style="font-size:32px">${esc(l.titulo)}</h1><div class="nota atencao"><b>Esta lição ainda está fechada</b><div class="txt"><p>Dentro de cada módulo as lições seguem em ordem. Conclua a lição anterior, <a href="#${ant.id}">${esc(ant.titulo)}</a>, para abrir esta.</p></div></div></div></section>`;
  const proxU = !prox && C.unidades[C.unidades.indexOf(u) + 1];
  return `<section class="band lic-cab"><div class="miolo leitura">
    <p class="migalha"><a href="#inicio">Início</a> / <a href="#${u.id}">Módulo ${u.num} · ${esc(u.titulo)}</a> / Lição ${k + 1}</p>
    <h1 class="ttl" style="font-size:clamp(28px,4.4vw,44px)">${esc(l.titulo)}</h1>
    <p class="tempo-l"><b>Tempo:</b> ${tempoTxt(l)}${l.tarefaTxt ? ` · <span>${esc(l.tarefaTxt)}</span>` : ""}</p>
    ${l.blocos.some(b => b.t === "pratica" || b.t === "sim" || b.so) ? seletorAparelho() : ""}
    ${l.objetivos ? `<div class="objetivos"><b>Nesta lição você vai</b><ul>${pf(l.objetivos).map ? pf(l.objetivos).map(o => `<li>${o}</li>`).join("") : ""}</ul></div>` : ""}
  </div></section>
  <section class="band"><div class="miolo" style="max-width:1180px">
    ${narracaoLigada() ? `<div class="leitura">${barraNarracao()}</div>` : ""}<div class="corpo-lic" id="corpo-lic">${l.blocos.map((b, i) => {
      const h = blocoHTML(b, l, i);
      const largo = ["pratica", "robo", "camadas", "sim"].includes(b.t);
      return h ? `<div class="${largo ? "" : "leitura"}">${h}</div>` : "";
    }).join("")}</div>
    <div class="falta leitura" id="falta"></div>
    <div class="fim-lic">
      ${ant ? `<a class="bt sec" href="#${ant.id}">← Anterior</a>` : `<a class="bt sec" href="#${u.id}">← Unidade</a>`}
      <button class="bt cor" id="concluir" ${S.licoes[l.id] ? "disabled" : ""}>${S.licoes[l.id] ? "✓ Lição concluída" : "Concluir lição · +10 pontos"}</button>
      ${prox ? `<a class="bt ${S.licoes[l.id] ? "" : "desab"}" id="bt-prox" href="#${prox.id}">Próxima →</a>` : proxU ? `<a class="bt" href="#${proxU.id}">Próxima unidade →</a>` : `<a class="bt" href="#inicio">Voltar à trilha</a>`}
    </div>
  </div></section>`;
}

/* ---------------- glossário e folhas de consulta ---------------- */
const GLOS = () => (window.GLOSSARIO || []).slice().sort((a, b) => a.termo.localeCompare(b.termo, "pt"));
const slugT = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-");
function paginaGlossario() {
  definirCor("var(--laranja)");
  return `<section class="band"><div class="miolo leitura">
    <p class="migalha"><a href="#inicio">Início</a> / Glossário</p>
    <h1 class="ttl">Glos<b>sário</b></h1>
    <p>As palavras do curso explicadas de um jeito simples. Dentro das lições, as palavras sublinhadas abrem a explicação.</p>
    <input id="busca-glos" class="busca" placeholder="Procure uma palavra" aria-label="Procure uma palavra">
    <dl class="glos">${GLOS().map(g => `<div class="g-item" id="t-${slugT(g.termo)}" data-busca="${esc((g.termo + " " + (g.aliases || []).join(" ") + " " + g.def).toLowerCase())}"><dt>${esc(g.termo)}${g.unidade !== undefined ? `<small>Unidade ${g.unidade}</small>` : ""}</dt><dd>${g.def}${g.ex ? `<pre><code>${realce(g.ex, g.lang || "js")}</code></pre>` : ""}</dd></div>`).join("")}</dl>
  </div></section>`;
}
function ligarGlossario() {
  const i = $("#busca-glos");
  i.oninput = () => { const q = i.value.trim().toLowerCase(); app.querySelectorAll(".g-item").forEach(el => el.hidden = q && !el.dataset.busca.includes(q)); };
}
function paginaCola(u) {
  definirCor(corDe(u));
  const f = u.fechamento;
  return `<section class="band"><div class="miolo leitura cola-pag">
    <p class="migalha"><a href="#inicio">Início</a> / <a href="#${u.id}">Módulo ${u.num}</a> / Folha de consulta</p>
    <h1 class="ttl" style="font-size:clamp(26px,4vw,40px)">Folha de consulta · <b>${esc(u.titulo)}</b></h1>
    <p class="mut">Tudo o que a unidade ensinou, numa página. Imprima e deixe ao lado do computador.</p>
    <p><button class="bt cor" id="imprimir-cola">Imprimir</button></p>
    <div class="scroll"><table class="tab cola"><thead><tr><th>Código</th><th>O que faz</th></tr></thead><tbody>${f.cola.map(([c, d]) => `<tr><td><code>${esc(c)}</code></td><td>${d}</td></tr>`).join("")}</tbody></table></div>
  </div></section>`;
}
// liga a primeira vez que cada termo do glossário aparece nos textos da lição
function ligarTermos(raiz) {
  const lista = (window.GLOSSARIO || []).filter(g => !g.semLink).flatMap(g => [g.termo, ...(g.aliases || [])].map(n => ({ n, g }))).sort((a, b) => b.n.length - a.n.length);
  if (!lista.length) return;
  const usados = new Set();
  const alvo = raiz.querySelectorAll(".txt p, .txt li, .nota p");
  for (const el of alvo) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest("code,a,button,pre,b.termo-x") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const nos = []; while (walker.nextNode()) nos.push(walker.currentNode);
    for (const no of nos) {
      for (const { n, g } of lista) {
        if (usados.has(g.termo)) continue;
        const re = new RegExp("(^|[^\\p{L}])(" + n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?![\\p{L}])", "iu");
        const m = no.nodeValue.match(re);
        if (!m) continue;
        const ini = m.index + m[1].length;
        const depois = no.splitText(ini); depois.splitText(m[2].length);
        const bt = document.createElement("button");
        bt.className = "termo"; bt.type = "button"; bt.textContent = depois.nodeValue; bt.dataset.t = g.termo;
        depois.replaceWith(bt); usados.add(g.termo);
        break;
      }
    }
  }
  raiz.querySelectorAll("button.termo").forEach(bt => bt.onclick = e => {
    e.stopPropagation();
    document.querySelectorAll(".termo-pop").forEach(x => x.remove());
    const g = (window.GLOSSARIO || []).find(x => x.termo === bt.dataset.t);
    const pop = document.createElement("div"); pop.className = "termo-pop"; pop.setAttribute("role", "dialog");
    pop.innerHTML = `<b>${esc(g.termo)}</b><p>${g.def}</p><a href="#glossario" data-ir="t-${slugT(g.termo)}">Ver no glossário</a>`;
    document.body.appendChild(pop);
    const r = bt.getBoundingClientRect();
    pop.style.left = Math.max(8, Math.min(window.innerWidth - pop.offsetWidth - 8, r.left + window.scrollX)) + "px";
    pop.style.top = (r.bottom + window.scrollY + 6) + "px";
  });
}
document.addEventListener("click", e => { if (!e.target.closest(".termo-pop")) document.querySelectorAll(".termo-pop").forEach(x => x.remove()); });
window.addEventListener("hashchange", () => document.querySelectorAll(".termo-pop").forEach(x => x.remove()));

/* ---------------- área do professor ---------------- */
const OCRE = "#8a6d00";
function migalhaProf(extra) { return `<p class="migalha"><a href="#inicio">Início</a> / ${extra ? `<a href="#professores">Para formadores</a> / ${extra}` : "Para formadores"}</p>`; }
function paginaProfessores() {
  definirCor(OCRE);
  const P = window.PROFESSORES || {};
  return `<section class="band cab-un"><div class="miolo">
    ${migalhaProf()}
    <span class="aba">Para quem conduz a formação</span>
    <h1 class="ttl" style="margin-top:12px">Para <b>formadores</b></h1>
    <div class="txt" style="max-width:72ch;margin-top:12px">${P.intro || ""}</div>
    <div id="prof-acesso" style="margin-top:16px"></div>
    <nav class="atalhos-prof"><button data-ir="prof-como">Como conduzir</button><button data-ir="prof-guias">Guias das lições</button><button data-ir="prof-propostas">Outros formatos</button><a href="#jogos">Os jogos na sala de aula</a></nav>
  </div></section>
  <section class="band"><div class="miolo leitura">
    <h2 class="ttl" id="prof-guias" style="font-size:26px">Guias das <b>lições</b></h2>
    <p class="mut">Cada guia traz os objetivos da lição e, para contas de formador aprovadas, as respostas das perguntas rápidas.</p>
    ${C.unidades.map(u => `<div class="un-prof" style="--c:${corDe(u)}"><h3>Módulo ${u.num} · ${esc(u.titulo)}</h3>
      ${u.licoes && u.licoes.length ? `<ol class="licoes">${u.licoes.map((l, k) => `<li><a href="#prof-${l.id}"><span class="n">${k + 1}</span><span><b>${esc(l.titulo)}</b><span class="r">${esc(pfProf(l.resumo))}</span></span><span class="xpl">guia →</span></a></li>`).join("")}</ol>` : `<p class="mut">Em construção. Os guias chegam junto com as lições.</p>`}</div>`).join("")}

    <h2 class="ttl" style="font-size:26px;margin-top:40px">Os jogos na <b>sala de aula</b></h2>
    <p>Cada jogo e ferramenta tem uma ficha com atividades em várias disciplinas, combinando o Atlas impresso, o site e o jogo. <a href="#jogos">Abrir os jogos na sala de aula →</a></p>

    <h2 class="ttl" id="prof-propostas" style="font-size:26px;margin-top:40px">Outros <b>formatos</b></h2>
    <div class="propostas">${(P.propostas || []).map(p => `<div class="cx"><h3>${esc(p.h)}</h3><div class="corpo"><span class="quando">${esc(p.quando)}</span><p>${p.x}</p></div></div>`).join("")}</div>

    <h2 class="ttl" id="prof-como" style="font-size:26px;margin-top:40px">Como <b>conduzir</b> a formação</h2>
    <div class="corpo-lic">${(P.como || []).map(c => `<h3>${esc(c.h)}</h3><div class="txt">${c.x}</div>`).join("")}</div>
  </div></section>`;
}
function paginaRestrita() {
  definirCor(OCRE);
  return `<section class="band cab-un"><div class="miolo">
    <p class="migalha"><a href="#inicio">Início</a> / Para formadores</p>
    <span class="aba">Área restrita</span>
    <h1 class="ttl" style="margin-top:12px">Para <b>formadores</b></h1>
    <div class="txt" style="max-width:72ch;margin-top:12px"><p>Esta área reúne o roteiro dos encontros, os critérios para ler as entregas e as respostas das perguntas das lições. Ela abre só para formadores autorizados pela equipe do Atlas Macacu.</p><p>Se você vai conduzir a formação, entre com a sua conta e peça acesso abaixo. Quando a equipe liberar, esta página abre sozinha.</p></div>
    <div id="prof-acesso" style="margin-top:16px"><p class="mut">Carregando a sua conta…</p></div>
    <p style="margin-top:18px"><a class="bt" href="#jogos">Ver os jogos na sala de aula</a> <a class="bt sec" href="#inicio">Voltar ao início</a></p>
  </div></section>`;
}
function paginaJogos() {
  definirCor("var(--azul)");
  const G = window.JOGOS_GUIA || { jogos: [] };
  return `<section class="band cab-un"><div class="miolo">
    <p class="migalha"><a href="#inicio">Início</a> / Os jogos na sala de aula</p>
    <span class="aba">Atlas impresso · site · jogos</span>
    <h1 class="ttl" style="margin-top:12px">Os jogos na <b>sala de aula</b></h1>
    <div class="txt" style="max-width:72ch;margin-top:12px">${G.intro || ""}</div>
    <ol class="passos-jg">${(G.passos || []).map(p => `<li><b>${esc(p[0])}</b><span>${esc(p[1])}</span></li>`).join("")}</ol>
    <p class="txt" style="max-width:72ch;margin-top:10px">Cada atividade traz os códigos das habilidades da BNCC com que ela conversa. São pistas para o planejamento, não uma lista fechada: clique no código para ler a habilidade e ver como ela aparece no currículo de Cachoeiras de Macacu, na página <a href="../curriculos/" target="_blank" rel="noopener">Atlas e os currículos</a>.</p>
    <nav class="indice-jg">${G.jogos.map(j => `<button data-ir="jg-${j.id}" style="--c:var(--${j.cor})">${esc(j.nome)}</button>`).join("")}</nav>
  </div></section>
  <section class="band"><div class="miolo leitura">
    ${G.jogos.map(j => `<article class="recurso jogo-ficha" id="jg-${j.id}" style="--c:var(--${j.cor})">
      <div class="jf-topo">${j.img ? `<img src="${esc(j.img)}" alt="Tela do ${esc(j.nome)}" loading="lazy">` : ""}<div>
        <h2>${esc(j.nome)}</h2>
        <p>${j.sobre}</p>
        <p class="jf-meta"><span><b>Ensina:</b> ${esc(j.ensina)}</span><span><b>Tempo:</b> ${esc(j.tempo)}</span></p>${j.apoio ? `<p class="jf-meta"><span><b>Para o professor:</b> ${esc(j.apoio)}</span></p>` : ""}
        <p class="jf-meta"><span><b>No Atlas impresso:</b> ${esc(j.atlas)}</span></p>
        <p><a class="bt sec" href="${esc(j.url)}" target="_blank" rel="noopener">Abrir ${esc(j.nome.replace(/ \(ferramenta\)/, ""))} ↗</a></p>
      </div></div>
      <div class="ativs">${j.ativ.map(a => `<div class="ativ">
        <h3>${esc(a.titulo)}</h3>
        <p class="perg">${esc(a.pergunta)}</p>
        <dl>${[["Livro", a.livro], ["Site", a.site], ["Jogo", a.jogo], ["Produto", a.depois]].filter(x => x[1] && x[1] !== "—").map(x => `<dt>${x[0]}</dt><dd>${esc(x[1])}</dd>`).join("")}</dl>
        <p class="tags">${a.comp.map(c => `<span>${esc(c)}</span>`).join("")}</p>
        <p class="ativ-meta">${esc(a.seg)} · ${esc(a.tempo)}</p>
        ${a.cods && a.cods.length ? `<p class="ativ-cods"><span>Conversa com</span>${a.cods.map(c => `<a href="../curriculos/?q=${encodeURIComponent(c)}" target="_blank" rel="noopener" title="Ver a habilidade na página Atlas e os currículos">${esc(c)}</a>`).join("")}</p>` : ""}
      </div>`).join("")}</div>
    </article>`).join("")}
    <div class="nota dica" style="margin-top:26px"><b>Tem uma ideia nova?</b><div class="txt"><p>Conte para a equipe pelo e-mail atlasmacacu@gmail.com. As melhores atividades entram nesta página, com o seu nome.</p></div></div>
  </div></section>`;
}
function paginaProfAtlas() {
  definirCor(OCRE);
  const P = window.PROFESSORES || {};
  return `<section class="band cab-un"><div class="miolo">
    ${migalhaProf("Jogos para os encontros")}
    <h1 class="ttl" style="margin-top:12px">Jogos para os <b>encontros</b></h1>
    <div class="txt" style="max-width:72ch;margin-top:12px"><p>O site e os jogos do Atlas Macacu são gratuitos e funcionam no navegador do computador ou do celular. Abaixo, ideias para usá-los em diferentes disciplinas. Elas são pontos de partida: misture, adapte e invente outras.</p></div>
  </div></section>
  <section class="band"><div class="miolo leitura">
    ${(P.atlas || []).map(r => `<div class="recurso" style="--c:var(--${r.cor})">
      <h2>${esc(r.nome)}</h2>
      <p>${r.sobre}</p>
      ${r.url ? `<p><a class="bt sec" href="${esc(r.url)}" target="_blank" rel="noopener">Abrir ${esc(r.nome)} ↗</a></p>` : `<p class="mut"><b>Em breve.</b></p>`}
      <div class="scroll"><table class="tab"><thead><tr><th>Disciplina</th><th>Ideia para a aula</th></tr></thead><tbody>${r.ideias.map(i => `<tr><td><b>${i[0]}</b></td><td>${i[1]}</td></tr>`).join("")}</tbody></table></div>
    </div>`).join("")}
    <p style="margin-top:24px"><a class="bt" href="#professores">← Voltar à página dos formadores</a></p>
  </div></section>`;
}
function paginaProfGuia(u, l) {
  definirCor(corDe(u));
  const k = u.licoes.indexOf(l), ant = u.licoes[k - 1], prox = u.licoes[k + 1];
  return `<section class="band lic-cab"><div class="miolo leitura">
    ${migalhaProf(`Módulo ${u.num} · lição ${k + 1}`)}
    <span class="aba">Guia do professor</span>
    <h1 class="ttl" style="font-size:clamp(28px,4.4vw,44px);margin-top:12px">${esc(l.titulo)}</h1>
    <p style="margin-top:10px">${esc(pfProf(l.resumo))} <a href="#${l.id}">Abrir a lição →</a></p>
    ${guiaProfessor(l)}
    <div class="fim-lic">
      ${ant ? `<a class="bt sec" href="#prof-${ant.id}">← Guia anterior</a>` : `<a class="bt sec" href="#professores">← Formadores</a>`}
      <a class="bt cor" href="#${l.id}">Abrir a lição</a>
      ${prox ? `<a class="bt" href="#prof-${prox.id}">Próximo guia →</a>` : `<a class="bt" href="#professores">Formadores</a>`}
    </div>
  </div></section>`;
}
function ligarCopiar() {
  app.querySelectorAll("[data-ir]").forEach(bt => bt.onclick = () => document.getElementById(bt.dataset.ir).scrollIntoView({ behavior: "smooth" }));
}

/* ---------------- rotas ---------------- */
function rota() {
  for (const k in ESTADOS) delete ESTADOS[k];
  const h = (location.hash || "#inicio").slice(1);
  let html = "", depois = null;
  const u = C.unidades.find(x => x.id === h);
  const ul = !u && unidadeDe(h), l = ul && (ul.licoes || []).find(x => x.id === h);
  const lp = h.startsWith("prof-") && C.unidades.flatMap(x => (x.licoes || []).map(y => [x, y])).find(([, y]) => "prof-" + y.id === h);
  const uc = h.startsWith("cola-") && C.unidades.find(x => "cola-" + x.id === h);
  LIC_ATUAL = null;
  if (h === "glossario") { html = paginaGlossario(); depois = ligarGlossario; }
  else if (h === "caderno") { html = paginaCaderno(); depois = () => { const b = $("#imprimir-cad"); if (b) b.onclick = () => window.print(); }; }
  else if (uc && uc.fechamento) { html = paginaCola(uc); depois = () => { const b = $("#imprimir-cola"); if (b) b.onclick = () => window.print(); }; }
  else if (h === "jogos" || h === "prof-atlas") html = paginaJogos();
  else if ((h === "professores" || lp) && !(FORMADOR && window.PROFESSORES)) { html = paginaRestrita(); }
  else if (h === "professores") { html = paginaProfessores(); depois = ligarCopiar; }
  else if (lp) html = paginaProfGuia(lp[0], lp[1]);
  else if (h === "como-funciona") html = paginaComo();
  else if (h === "progresso") { html = paginaProgresso(); depois = ligarProgresso; }
  else if (u) html = paginaUnidade(u);
  else if (l) { html = paginaLicao(ul, l); depois = () => ligarLicao(ul, l); }
  else html = paginaInicio();
  app.innerHTML = html;
  ligarAparelho(app);
  app.querySelectorAll("[data-trilha]").forEach(x => x.onclick = () => escolherTrilha(x.dataset.trilha));
  if (depois) depois();
  window.scrollTo(0, 0);
  app.focus({ preventScroll: true });
  document.title = (h === "glossario" ? "Glossário · " : h === "jogos" ? "Os jogos na sala de aula · " : uc ? "Folha de consulta · " : lp ? "Guia: " + lp[1].titulo + " · " : h.startsWith("prof") ? "Formadores · " : l ? l.titulo + " · " : u ? `Módulo ${u.num} · ` : "") + "O Atlas Macacu na sala de aula";
  window.dispatchEvent(new Event("curso-rota"));
}
function ligarLicao(u, l) {
  LIC_ATUAL = l;
  if (!$("#concluir")) return;
  ligarBlocos(l);
  ligarNarracao();
  ligarTermos($("#corpo-lic"));
  const bt = $("#concluir");
  app.querySelectorAll(".conf input").forEach(x => x.addEventListener("change", () => setTimeout(atualizarConcluir, 50)));
  atualizarConcluir();
  bt.onclick = () => {
    if (pendencias(l).length) return atualizarConcluir();
    S.licoes[l.id] = Date.now(); salvar();
    ganhar("licao-" + l.id, 10, `Lição concluída: ${l.titulo}`);
    bt.disabled = true; bt.textContent = "✓ Lição concluída";
    const p = $("#bt-prox"); if (p) p.classList.remove("desab");
    const f = $("#falta"); if (f) f.innerHTML = "";
  };
}
function ligarProgresso() {
  $("#salvar-ap").onclick = () => { S.apelido = $("#apelido").value.trim().slice(0, 20); salvar(); painel(); toast("Apelido salvo"); };
  $("#zerar").onclick = () => { $("#conf-zerar").hidden = false; };
  app.querySelectorAll("[data-cert]").forEach(b => b.onclick = () => window.CURSO_API && window.CURSO_API.emitir && window.CURSO_API.emitir(C.unidades.find(u => u.id === b.dataset.cert)));
  $("#zerar-sim").onclick = () => { try { localStorage.removeItem(CHAVE); } catch (e) {} S = { apelido: S.apelido, xp: 0, licoes: {}, ganhos: {}, medalhas: {}, codigos: {}, certificados: {}, caderno: S.caderno || {}, marcas: {} }; salvar(); painel(); rota(); toast("Progresso apagado"); };
}

/* ---------------- ligação com a conta (conta-curso.js) ---------------- */
window.CURSO_API = Object.assign(window.CURSO_API || {}, {
  unidades: C.unidades,
  trocar(chave, novo) { CHAVE = chave; S = Object.assign({ apelido: "", xp: 0, licoes: {}, ganhos: {}, medalhas: {}, codigos: {}, certificados: {}, caderno: {}, marcas: {} }, novo); S.caderno = S.caderno || {}; S.marcas = S.marcas || {}; try { localStorage.setItem(CHAVE, JSON.stringify(S)); } catch (e) {} verificarMedalhas(); painel(); rota(); },
  professor(sim) { MOSTRAR_GABARITO = !!sim; rota(); },
  formador(sim) { FORMADOR = !!sim; if (FORMADOR) carregarFormadores(rota); else rota(); },
  salvar, toast, rota, painel
});
Object.defineProperty(window.CURSO_API, "S", { get() { return S; }, configurable: true });
window.addEventListener("hashchange", rota);
window.CURSO_API.ESTADOS = ESTADOS; window.CURSO_API.modoTablet = modoTablet;
painel(); rota();
window.dispatchEvent(new Event("curso-pronto"));
}
