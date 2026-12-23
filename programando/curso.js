/* Programando com o Atlas — motor do curso
   O conteúdo fica em conteudo/*.js. Este arquivo só monta as páginas, guarda o progresso e corrige os desafios. */
{
const C = window.CURSO || { unidades: [] };
const $ = (s, el = document) => el.querySelector(s);
const esc = t => String(t ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const app = $("#app");

/* ---------------- progresso (fica só neste navegador) ---------------- */
let CHAVE = "pca_progresso_v1";
let S = { apelido: "", xp: 0, licoes: {}, ganhos: {}, medalhas: {}, codigos: {}, viuBoasVindas: false };
try { Object.assign(S, JSON.parse(localStorage.getItem(CHAVE) || "{}")); } catch (e) {}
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
      setTimeout(() => toast(`Medalha: ${u.medalha.nome}`, `Você completou a Unidade ${u.num}.`), 1200);
    }
  }
}

/* ---------------- texto conforme o perfil ---------------- */
const pf = v => (v && typeof v === "object" && !Array.isArray(v)) ? (v.aluno ?? v.prof ?? "") : (v ?? "");
const pfProf = v => (v && typeof v === "object" && !Array.isArray(v)) ? (v.prof ?? v.aluno ?? "") : (v ?? "");

/* ---------------- painel do topo ---------------- */
function painel() {
  const n = nivel(S.xp);
  $("#painel").innerHTML = `
    <a class="bt-glos" href="#glossario">Glossário</a>
    <a class="bt-prof" href="#professores">Área do professor</a>
    <button class="xp" id="bt-perfil" title="Seu progresso">
      <span><span class="niv">${esc(S.apelido || "Explorador(a)")} · ${n.nome}</span><br>
      <span class="barra" style="display:block"><i style="width:${n.pct}%"></i></span></span>
      <span class="pts">${S.xp} pts</span>
    </button>`;
  $("#bt-perfil").onclick = () => { location.hash = "progresso"; };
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

/* ---------------- componentes ---------------- */
const ESTADOS = {};   // estado das práticas abertas na página
function blocoHTML(b, lic, i) {
  if (b.perfil === "prof") return "";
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
    case "img": return `<figure><img src="${esc(b.src)}" alt="${esc(b.alt || b.leg || "")}" loading="lazy">${b.leg ? `<figcaption>${pf(b.leg)}</figcaption>` : ""}</figure>`;
    case "cod": return `<div class="cod">${b.rot ? `<span class="rot">${esc(b.rot)}</span>` : ""}<button class="copiar" data-cop="${id}">Copiar</button><pre id="${id}"><code>${realce(b.x, b.lang)}</code></pre></div>`;
    case "tab": return `<div class="scroll"><table class="tab"><thead><tr>${b.cab.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${b.linhas.map(l => `<tr>${l.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    case "quiz": return `<div class="quiz${b.leitura ? " leitura" : ""}" id="${id}"><div class="q"><small>${b.leitura ? "Leia o código" : "Pergunta rápida"} · +5 pontos</small>${pf(b.q)}${b.cod ? `<pre class="q-cod"><code>${realce(b.cod, b.lang || "js")}</code></pre>` : ""}</div><div class="ops">${b.ops.map((o, k) => `<button data-k="${k}">${o}</button>`).join("")}</div><div class="exp" hidden></div></div>`;
    case "pratica": return `<div class="pratica" id="${id}"></div>`;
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
function ligarBlocos(lic) {
  lic.blocos.forEach((b, i) => {
    if (b.perfil === "prof") return;
    const id = `${lic.id}-b${i}`, el = document.getElementById(id);
    if (b.t === "quiz") ligarQuiz(b, el, id);
    if (b.t === "pratica") montarPratica(b, el, lic);
    if (b.t === "robo") montarRobo(b, el);
    if (b.t === "camadas") montarCamadas(b, el);
    if (b.t === "conf") el.onchange = () => { if (el.checked) { ganhar(b.id, b.xp || 15, b.x); el.disabled = true; } };
  });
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
  const st = ESTADOS[pid] = { arqs: Object.fromEntries(Object.keys(b.arqs).map(a => [a, salvo[a] ?? b.arqs[a]])), atual: b.edit[0], mapa: [], tentativas: 0, ja: false };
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
    const r = montarDoc(st.arqs, { pid, ordemJS: b.ordemJS, testes, cssExtra: b.cssExtra, semBase: b.semBase });
    st.mapa = r.mapa;
    iframeCom(el.querySelector(".res iframe"), r.doc);
  };
  let tmr;
  ta.addEventListener("input", () => {
    numerar(); if (ta.readOnly) return;
    st.arqs[st.atual] = ta.value; (S.codigos[pid] = S.codigos[pid] || {})[st.atual] = ta.value; salvar();
    mostrar(""); clearTimeout(tmr); tmr = setTimeout(() => rodar(), 400);
  });
  ta.addEventListener("scroll", () => num.scrollTop = ta.scrollTop);
  ta.addEventListener("keydown", e => { if (e.key === "Tab" && !ta.readOnly) { e.preventDefault(); ta.setRangeText("  ", ta.selectionStart, ta.selectionEnd, "end"); ta.dispatchEvent(new Event("input")); } });
  el.querySelectorAll(".arqs button").forEach(x => x.onclick = () => abrirArq(x.dataset.a));
  el.querySelectorAll(".p-acoes button").forEach(x => x.onclick = () => {
    const a = x.dataset.a;
    if (a === "desfazer") { st.arqs[st.atual] = b.arqs[st.atual]; if (S.codigos[pid]) delete S.codigos[pid][st.atual]; salvar(); abrirArq(st.atual); mostrar(""); rodar(); }
    if (a === "verificar") { mostrar("Verificando..."); rodar(b.desafio.testes); }
    if (a === "solucao") { for (const k in b.solucao) st.arqs[k] = b.solucao[k]; abrirArq(st.atual); rodar(); mostrar("Esta é <b>uma</b> solução possível. Existem outras! Compare com a sua.", "ok"); }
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
  abrirArq(st.atual); rodar();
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
let MOSTRAR_GABARITO = false;   // liga quando a conta é de professor aprovado (conta-curso.js)
function guiaProfessor(l) {
  const G = (window.GUIAS || {})[l.id];
  const quizzes = l.blocos.filter(b => b.t === "quiz");
  const desafios = l.blocos.filter(b => b.t === "pratica" && b.desafio);
  const robo = l.blocos.some(b => b.t === "robo");
  if (!G && !quizzes.length && !desafios.length) return "";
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

function paginaInicio() {
  definirCor("var(--laranja)");
  const intro = `<p>Os jogos e o site do Atlas Macacu foram feitos com programação. Aqui você aprende, passo a passo, a fazer coisas parecidas, mesmo que nunca tenha programado. Leia, experimente o código, vença os desafios e ganhe pontos e medalhas. Serve para qualquer idade e não precisa instalar nada.</p>`;
  return `
  <section class="heroi"><img class="fundo" src="img/serra.jpg" alt="">
    <div class="dentro">
      <span class="aba" style="color:#1d1d1b">Curso livre · Atlas Macacu</span>
      <h1>Programando<b>com o Atlas</b></h1>
      ${intro}
      <div class="acoes"><a class="bt cor" href="#${proximaLicao()}">${S.xp ? "Continuar de onde parei" : "Começar agora"}</a><a class="bt sec" href="#como-funciona">Como funciona</a></div>
    </div>
    <p class="cred">Pedra do Focinho de Porco · foto: Jefferson Pereira</p>
  </section>
  <section class="band"><div class="miolo">
    <h2 class="ttl">A <b>trilha</b></h2>
    <p class="mut">Siga na ordem: cada parada usa o que você aprendeu na anterior.</p>
    <div class="trilha">${C.unidades.map(u => {
      const pr = progressoUnidade(u), breve = !u.licoes || !u.licoes.length;
      return `<a class="parada ${breve ? "breve" : ""}" href="#${u.id}" style="--c:${corDe(u)}">
        <div class="topo-c"></div><span class="num">${u.num}</span>
        <div class="corpo"><span class="tipo">${esc(u.tipo)}</span><h3>${esc(u.titulo)}</h3><p>${pf(u.resumo)}</p>
        ${breve ? `<span class="estado mut">Em construção</span>` : `<span class="estado">${u.licoes.length} lições · ${pr}% feito</span><div class="prog"><i style="width:${pr}%"></i></div>`}</div></a>`;
    }).join("")}</div>
  </div></section>
  <section class="band"><div class="miolo"><a class="chamada-prof" href="#professores">
    <span class="aba">Para professores</span>
    <h2>Vai ensinar com o curso?</h2>
    <p>Na Área do professor há guias de aula para cada lição e ideias para usar o site e os jogos do Atlas em qualquer disciplina, dos anos iniciais à formação de professores.</p>
    <span class="bt">Abrir a Área do professor →</span></a></div></section>`;
}
function proximaLicao() {
  for (const u of C.unidades) for (const l of (u.licoes || [])) if (!S.licoes[l.id]) return l.id;
  return "inicio";
}

function paginaComo() {
  definirCor("var(--laranja)");
  const n = NIVEIS.map(([p, nm]) => `<tr><td><b>${nm}</b></td><td>${p} pontos</td></tr>`).join("");
  return `<section class="band"><div class="miolo leitura">
    <p class="migalha"><a href="#inicio">Início</a> / Como funciona</p>
    <h1 class="ttl">Como <b>funciona</b></h1>
    <div class="corpo-lic" style="margin-top:18px">
      <h2>As unidades</h2>
      <div class="txt"><p>O curso é uma trilha. Cada <b>unidade</b> é uma parada e tem várias <b>lições</b>. Cada lição tem um texto curto, exemplos de código e uma área de <b>prática</b>, onde você escreve código e vê o resultado na hora.</p></div>
      <h2>Desafios e soluções</h2>
      <div class="txt"><p>Cada desafio tem uma lista de verificações que o computador confere sozinho. Se você tentar três vezes e não conseguir, aparece o botão <b>Ver uma solução</b>. Mas tente antes: a graça está em descobrir!</p></div>
      <h2>Para professores</h2>
      <div class="txt"><p>O curso é o mesmo para estudantes e professores. Quem vai ensinar encontra na <a href="#professores">Área do professor</a> um guia de aula para cada lição e ideias para usar o site e os jogos do Atlas em aulas de qualquer disciplina.</p></div>
      <h2>Pontos e níveis</h2>
      <div class="txt"><p>Você ganha pontos ao concluir lições (10), acertar perguntas de primeira (5), completar as fases do robô (10) e vencer desafios (25 ou mais). Os pontos fazem você subir de nível, como quem sobe da nascente até o pico:</p></div>
      <table class="tab"><thead><tr><th>Nível</th><th>A partir de</th></tr></thead><tbody>${n}</tbody></table>
      <div class="txt"><p>Ao terminar todas as lições de uma unidade, você ganha a <b>medalha</b> daquela unidade.</p></div>
      <div class="nota atencao"><b>Onde fica o seu progresso</b><p>Com login (tela "Quem está jogando?"), os pontos, as medalhas, os certificados e os códigos que você escreveu ficam guardados na sua conta e aparecem em qualquer aparelho. Sem login, ficam só neste navegador.</p></div>
      <h2>Precisa instalar alguma coisa?</h2>
      <div class="txt"><p>Não. Tudo funciona no navegador (Chrome, Edge ou Firefox). Só na unidade sobre publicar um site será preciso criar uma conta gratuita no GitHub.</p></div>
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
    <div class="cx" style="margin-top:18px"><h2>Certificados</h2><div class="corpo">
      ${C.unidades.filter(u => u.licoes && u.licoes.length).map(u => S.medalhas[u.id]
        ? `<p style="margin:0 0 10px"><b>Unidade ${u.num} · ${esc(u.titulo)}</b><br>${(S.certificados || {})[u.id] ? `<a class="bt" href="certificado.html?c=${esc(S.certificados[u.id])}" target="_blank" rel="noopener">Ver certificado</a>` : `<button class="bt cor" data-cert="${esc(u.id)}">Emitir certificado</button>`}</p>`
        : `<p class="mut" style="margin:0 0 10px">Unidade ${u.num} · ${esc(u.titulo)}: conclua todas as lições para emitir o certificado.</p>`).join("")}
      ${window.CURSO_API && window.CURSO_API.temConta ? "" : `<p class="mut" style="margin:0">Para emitir certificados, entre com a sua conta na tela "Quem está jogando?".</p>`}
    </div></div>
    <div style="margin-top:18px;display:flex;gap:10px;flex-wrap:wrap"><button class="bt sec" id="zerar">Apagar meu progresso</button></div>
    <div id="conf-zerar" hidden class="nota atencao" style="margin-top:10px"><b>Tem certeza?</b><p>Isso apaga pontos, medalhas e todos os códigos salvos neste navegador.</p><button class="bt" id="zerar-sim" style="margin-top:8px">Sim, apagar tudo</button></div>
  </div></section>`;
}

function paginaUnidade(u) {
  definirCor(corDe(u));
  const breve = !u.licoes || !u.licoes.length;
  return `<section class="band cab-un"><div class="miolo">
    <p class="migalha"><a href="#inicio">Início</a> / Unidade ${u.num}</p>
    <span class="aba">${esc(u.tipo)}</span>
    <h1 class="ttl" style="margin-top:12px">Unidade ${u.num} · <b>${esc(u.titulo)}</b></h1>
    <div class="txt" style="max-width:70ch;margin-top:12px">${pf(u.apresentacao || u.resumo)}</div>
  </div></section>
  <section class="band"><div class="miolo leitura">
    ${breve ? `<div class="nota curio"><b>Em construção</b><div class="txt">${pf(u.planejado)}</div></div>` : `
    <h2 style="font-size:20px;text-transform:uppercase">As lições</h2>
    <ol class="licoes">${u.licoes.map((l, k) => `<li><a href="#${l.id}" class="${S.licoes[l.id] ? "feita" : ""}"><span class="n">${S.licoes[l.id] ? "✓" : k + 1}</span><span><b>${esc(l.titulo)}</b><span class="r">${esc(pf(l.resumo))}</span></span><span class="xpl">${l.minutos || 20} min</span></a></li>`).join("")}</ol>
    ${u.fechamento ? `<div class="cx resumo-un" style="margin-top:22px"><h2>Resumo da unidade</h2><div class="corpo"><ul>${u.fechamento.pontos.map(p => `<li>${p}</li>`).join("")}</ul>${u.fechamento.cola ? `<p style="margin:10px 0 0"><a class="bt sec" href="#cola-${u.id}">Abrir a folha de consulta</a></p>` : ""}</div></div>` : ""}
    <div class="cx" style="margin-top:22px"><h2>Medalha da unidade</h2><div class="corpo" style="display:flex;gap:14px;align-items:center"><div class="medalha ${S.medalhas[u.id] ? "ganha" : ""}" style="--mc:${corDe(u)}"><div class="disco">${esc(u.medalha.sigla)}</div></div><p style="margin:0"><b>${esc(u.medalha.nome)}</b><br><span class="mut">Conclua todas as lições desta unidade.</span></p></div></div>`}
  </div></section>`;
}

function paginaLicao(u, l) {
  definirCor(corDe(u));
  const k = u.licoes.indexOf(l), ant = u.licoes[k - 1], prox = u.licoes[k + 1];
  const proxU = !prox && C.unidades[C.unidades.indexOf(u) + 1];
  return `<section class="band lic-cab"><div class="miolo leitura">
    <p class="migalha"><a href="#inicio">Início</a> / <a href="#${u.id}">Unidade ${u.num} · ${esc(u.titulo)}</a> / Lição ${k + 1}</p>
    <h1 class="ttl" style="font-size:clamp(28px,4.4vw,44px)">${esc(l.titulo)}</h1>
    ${l.objetivos ? `<div class="objetivos"><b>Nesta lição você vai</b><ul>${pf(l.objetivos).map ? pf(l.objetivos).map(o => `<li>${o}</li>`).join("") : ""}</ul></div>` : ""}
  </div></section>
  <section class="band"><div class="miolo" style="max-width:1180px">
    <div class="corpo-lic" id="corpo-lic">${l.blocos.map((b, i) => {
      const h = blocoHTML(b, l, i);
      const largo = ["pratica", "robo", "camadas"].includes(b.t);
      return h ? `<div class="${largo ? "" : "leitura"}">${h}</div>` : "";
    }).join("")}</div>
    <div class="fim-lic">
      ${ant ? `<a class="bt sec" href="#${ant.id}">← Anterior</a>` : `<a class="bt sec" href="#${u.id}">← Unidade</a>`}
      <button class="bt cor" id="concluir" ${S.licoes[l.id] ? "disabled" : ""}>${S.licoes[l.id] ? "✓ Lição concluída" : "Concluir lição · +10 pontos"}</button>
      ${prox ? `<a class="bt" href="#${prox.id}">Próxima →</a>` : proxU ? `<a class="bt" href="#${proxU.id}">Próxima unidade →</a>` : `<a class="bt" href="#inicio">Voltar à trilha</a>`}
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
    <p class="migalha"><a href="#inicio">Início</a> / <a href="#${u.id}">Unidade ${u.num}</a> / Folha de consulta</p>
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
function migalhaProf(extra) { return `<p class="migalha"><a href="#inicio">Início</a> / ${extra ? `<a href="#professores">Área do professor</a> / ${extra}` : "Área do professor"}</p>`; }
function paginaProfessores() {
  definirCor(OCRE);
  const P = window.PROFESSORES || {};
  return `<section class="band cab-un"><div class="miolo">
    ${migalhaProf()}
    <span class="aba">Para quem vai ensinar</span>
    <h1 class="ttl" style="margin-top:12px">Área do <b>professor</b></h1>
    <div class="txt" style="max-width:72ch;margin-top:12px">${P.intro || ""}</div>
    <div id="prof-acesso" style="margin-top:16px"></div>
    <nav class="atalhos-prof"><button data-ir="prof-guias">Guias das lições</button><a href="#prof-atlas">O Atlas nas suas aulas</a><button data-ir="prof-propostas">Outras propostas</button><button data-ir="prof-como">Como usar na escola</button></nav>
  </div></section>
  <section class="band"><div class="miolo leitura">
    <h2 class="ttl" id="prof-guias" style="font-size:26px">Guias das <b>lições</b></h2>
    <p class="mut">Cada guia tem plano de aula, preparação, erros comuns, perguntas para a turma, conexões com outras disciplinas e adaptação por segmento.</p>
    ${C.unidades.map(u => `<div class="un-prof" style="--c:${corDe(u)}"><h3>Unidade ${u.num} · ${esc(u.titulo)}</h3>
      ${u.licoes && u.licoes.length ? `<ol class="licoes">${u.licoes.map((l, k) => `<li><a href="#prof-${l.id}"><span class="n">${k + 1}</span><span><b>${esc(l.titulo)}</b><span class="r">${esc(pfProf(l.resumo))}</span></span><span class="xpl">guia →</span></a></li>`).join("")}</ol>` : `<p class="mut">Em construção. Os guias chegam junto com as lições.</p>`}</div>`).join("")}

    <h2 class="ttl" style="font-size:26px;margin-top:40px">O Atlas nas <b>suas aulas</b></h2>
    <p>O site e os jogos do Atlas podem ser usados como estão, sem programar nada, em aulas de várias disciplinas. <a href="#prof-atlas">Veja ideias para cada jogo →</a></p>

    <h2 class="ttl" id="prof-propostas" style="font-size:26px;margin-top:40px">Outras <b>propostas</b></h2>
    <div class="propostas">${(P.propostas || []).map(p => `<div class="cx"><h3>${esc(p.h)}</h3><div class="corpo"><span class="quando">${esc(p.quando)}</span><p>${p.x}</p></div></div>`).join("")}</div>

    <h2 class="ttl" id="prof-como" style="font-size:26px;margin-top:40px">Como usar <b>na escola</b></h2>
    <div class="corpo-lic">${(P.como || []).map(c => `<h3>${esc(c.h)}</h3><div class="txt">${c.x}</div>`).join("")}</div>
  </div></section>`;
}
function paginaProfAtlas() {
  definirCor(OCRE);
  const P = window.PROFESSORES || {};
  return `<section class="band cab-un"><div class="miolo">
    ${migalhaProf("O Atlas nas suas aulas")}
    <h1 class="ttl" style="margin-top:12px">O Atlas nas <b>suas aulas</b></h1>
    <div class="txt" style="max-width:72ch;margin-top:12px"><p>O site e os jogos do Atlas Macacu são gratuitos e funcionam no navegador do computador ou do celular. Abaixo, ideias para usá-los em diferentes disciplinas. Elas são pontos de partida: misture, adapte e invente outras.</p></div>
  </div></section>
  <section class="band"><div class="miolo leitura">
    ${(P.atlas || []).map(r => `<div class="recurso" style="--c:var(--${r.cor})">
      <h2>${esc(r.nome)}</h2>
      <p>${r.sobre}</p>
      ${r.url ? `<p><a class="bt sec" href="${esc(r.url)}" target="_blank" rel="noopener">Abrir ${esc(r.nome)} ↗</a></p>` : `<p class="mut"><b>Em breve.</b></p>`}
      <div class="scroll"><table class="tab"><thead><tr><th>Disciplina</th><th>Ideia para a aula</th></tr></thead><tbody>${r.ideias.map(i => `<tr><td><b>${i[0]}</b></td><td>${i[1]}</td></tr>`).join("")}</tbody></table></div>
    </div>`).join("")}
    <p style="margin-top:24px"><a class="bt" href="#professores">← Voltar à Área do professor</a></p>
  </div></section>`;
}
function paginaProfGuia(u, l) {
  definirCor(corDe(u));
  const k = u.licoes.indexOf(l), ant = u.licoes[k - 1], prox = u.licoes[k + 1];
  return `<section class="band lic-cab"><div class="miolo leitura">
    ${migalhaProf(`Unidade ${u.num} · lição ${k + 1}`)}
    <span class="aba">Guia do professor</span>
    <h1 class="ttl" style="font-size:clamp(28px,4.4vw,44px);margin-top:12px">${esc(l.titulo)}</h1>
    <p style="margin-top:10px">${esc(pfProf(l.resumo))} <a href="#${l.id}">Abrir a lição →</a></p>
    ${guiaProfessor(l)}
    <div class="fim-lic">
      ${ant ? `<a class="bt sec" href="#prof-${ant.id}">← Guia anterior</a>` : `<a class="bt sec" href="#professores">← Área do professor</a>`}
      <a class="bt cor" href="#${l.id}">Abrir a lição</a>
      ${prox ? `<a class="bt" href="#prof-${prox.id}">Próximo guia →</a>` : `<a class="bt" href="#professores">Área do professor</a>`}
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
  if (h === "glossario") { html = paginaGlossario(); depois = ligarGlossario; }
  else if (uc && uc.fechamento) { html = paginaCola(uc); depois = () => { const b = $("#imprimir-cola"); if (b) b.onclick = () => window.print(); }; }
  else if (h === "professores") { html = paginaProfessores(); depois = ligarCopiar; }
  else if (h === "prof-atlas") html = paginaProfAtlas();
  else if (lp) html = paginaProfGuia(lp[0], lp[1]);
  else if (h === "como-funciona") html = paginaComo();
  else if (h === "progresso") { html = paginaProgresso(); depois = ligarProgresso; }
  else if (u) html = paginaUnidade(u);
  else if (l) { html = paginaLicao(ul, l); depois = () => ligarLicao(ul, l); }
  else html = paginaInicio();
  app.innerHTML = html;
  if (depois) depois();
  window.scrollTo(0, 0);
  app.focus({ preventScroll: true });
  document.title = (h === "glossario" ? "Glossário · " : uc ? "Folha de consulta · " : lp ? "Guia: " + lp[1].titulo + " · " : h.startsWith("prof") ? "Área do professor · " : l ? l.titulo + " · " : u ? `Unidade ${u.num} · ` : "") + "Programando com o Atlas";
  window.dispatchEvent(new Event("curso-rota"));
}
function ligarLicao(u, l) {
  ligarBlocos(l);
  ligarTermos($("#corpo-lic"));
  const bt = $("#concluir");
  bt.onclick = () => {
    S.licoes[l.id] = Date.now(); salvar();
    ganhar("licao-" + l.id, 10, `Lição concluída: ${l.titulo}`);
    bt.disabled = true; bt.textContent = "✓ Lição concluída";
  };
}
function ligarProgresso() {
  $("#salvar-ap").onclick = () => { S.apelido = $("#apelido").value.trim().slice(0, 20); salvar(); painel(); toast("Apelido salvo"); };
  $("#zerar").onclick = () => { $("#conf-zerar").hidden = false; };
  app.querySelectorAll("[data-cert]").forEach(b => b.onclick = () => window.CURSO_API && window.CURSO_API.emitir && window.CURSO_API.emitir(C.unidades.find(u => u.id === b.dataset.cert)));
  $("#zerar-sim").onclick = () => { try { localStorage.removeItem(CHAVE); } catch (e) {} S = { apelido: S.apelido, xp: 0, licoes: {}, ganhos: {}, medalhas: {}, codigos: {}, certificados: {} }; salvar(); painel(); rota(); toast("Progresso apagado"); };
}

/* ---------------- ligação com a conta (conta-curso.js) ---------------- */
window.CURSO_API = Object.assign(window.CURSO_API || {}, {
  unidades: C.unidades,
  trocar(chave, novo) { CHAVE = chave; S = Object.assign({ apelido: "", xp: 0, licoes: {}, ganhos: {}, medalhas: {}, codigos: {}, certificados: {} }, novo); try { localStorage.setItem(CHAVE, JSON.stringify(S)); } catch (e) {} verificarMedalhas(); painel(); rota(); },
  professor(sim) { MOSTRAR_GABARITO = !!sim; rota(); },
  salvar, toast, rota, painel
});
Object.defineProperty(window.CURSO_API, "S", { get() { return S; }, configurable: true });
window.addEventListener("hashchange", rota);
painel(); rota();
window.dispatchEvent(new Event("curso-pronto"));
}
