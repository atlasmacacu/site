/* Atlas e os currículos: busca nas habilidades da BNCC, do RJ e de Cachoeiras de Macacu, ligadas aos capítulos e jogos do Atlas.
   Os dados ficam em dados/curriculos.json (gerado a partir dos documentos oficiais). */
(() => {
const $ = s => document.querySelector(s);
const esc = t => String(t ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const sem = t => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const COR = { "Linguagens": "var(--a-ling)", "Matemática": "var(--a-mat)", "Ciências da Natureza": "var(--a-cn)", "Ciências Humanas": "var(--a-ch)", "Ensino Religioso": "var(--a-er)", "Computação": "var(--a-co)", "Campos de experiências": "var(--a-ei)" };
const ORD = Object.keys(COR);
const POR_PAG = 40;
let D = null, M = null, ultimo = [], mostrados = 0, area = "", SEL = [];
try { SEL = JSON.parse(localStorage.getItem("cur_sel") || "[]"); } catch (e) {}
const salvarSel = () => { try { localStorage.setItem("cur_sel", JSON.stringify(SEL)); } catch (e) {} desenharSel(); };
function toast(t) { const el = $("#toast"); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => el.hidden = true, 2200); }

const anosTxt = x => x.e === "EI" ? (x.g || "") : x.e === "EM" ? "Ensino Médio" : x.a.length > 1 ? `${x.a[0]}º ao ${x.a[x.a.length - 1]}º ano` : `${x.a[0]}º ano`;
const etapaDe = x => x.e === "EF" ? (Math.min(...x.a) <= 5 ? "EF1" : "EF2") : x.e;
const capPorId = id => M.caps.find(c => c.id === id);
// por que um jogo ou ferramenta conversa com a habilidade: atividade da formação, capítulo do Atlas ou guia do jogo
const temCod = (j, x) => (j.cods || []).includes(x.c) || (x.base && (j.cods || []).includes(x.base));
function porque(j, x) {
  const at = (j.ativ || {})[x.c] || (x.base && (j.ativ || {})[x.base]) || [];
  const caps = [...(x.ind || []), ...(x.sug || [])].filter(k => (j.caps || []).includes(k)).map(capPorId).filter(Boolean);
  const r = [];
  if (at.length) r.push(`Atividade${at.length > 1 ? "s" : ""} da formação: ${at.map(a => `«${esc(a[0])}» (${esc(a[1])})`).join("; ")}`);
  if (caps.length) r.push(`O ${esc(j.nome)} ${esc(j.porque || "")} A ligação é pelo capítulo ${caps.map(k => `«${esc(k.titulo)}»`).join(" e ")} do Atlas, que o jogo também trabalha: confira se faz sentido para a sua aula.`);
  if (!at.length && !caps.length && temCod(j, x)) r.push(`O ${esc(j.nome)} ${esc(j.porque || "")} A habilidade está no guia do professor do jogo.`);
  return r;
}
const ID = x => x.id || x.c;
const fonte = p => String(p || "").replace(/^.*BNCC[^,]*\.pdf, página PDF (\d+).*$/i, "BNCC (MEC, 2018), p. $1 do PDF");

function montarFiltros() {
  $("#areas").innerHTML = ORD.filter(a => D.some(x => x.area === a)).map(a => `<button type="button" class="area" style="--c:${COR[a]}" data-area="${esc(a)}" aria-pressed="false">${esc(a)}</button>`).join("");
  $("#areas").onclick = e => { const b = e.target.closest("[data-area]"); if (!b) return; area = area === b.dataset.area ? "" : b.dataset.area; document.querySelectorAll(".area").forEach(x => x.setAttribute("aria-pressed", x.dataset.area === area)); atualizarComps(); buscar(); };
  $("#f-cap").innerHTML += M.caps.map(c => `<option value="${c.id}">${esc(c.titulo)} (p. ${c.inicio}${c.fim > c.inicio ? "–" + c.fim : ""})</option>`).join("");
  $("#f-jogo").innerHTML += M.jogos.map(j => `<option value="${j.id}">${esc(j.nome)}</option>`).join("");
  atualizarAnos(); atualizarComps();
}
function atualizarAnos() {
  const e = $("#f-etapa").value, v = $("#f-ano").value;
  const ops = [];
  if (!e || e === "EI") ops.push(["g1", "Bebês"], ["g2", "Crianças bem pequenas"], ["g3", "Crianças pequenas (4 e 5 anos)"]);
  if (!e || e === "EF1") for (let i = 1; i <= 5; i++) ops.push([String(i), i + "º ano"]);
  if (!e || e === "EF2") for (let i = 6; i <= 9; i++) ops.push([String(i), i + "º ano"]);
  if (!e || e === "EM") ops.push(["em", "Ensino Médio"]);
  $("#f-ano").innerHTML = `<option value="">Todos</option>` + ops.map(o => `<option value="${o[0]}" ${o[0] === v ? "selected" : ""}>${o[1]}</option>`).join("");
}
function atualizarComps() {
  const v = $("#f-comp").value, e = $("#f-etapa").value;
  const cs = [...new Set(D.filter(x => (!area || x.area === area) && (!e || etapaDe(x) === e)).map(x => x.comp))].sort((a, b) => a.localeCompare(b, "pt"));
  $("#f-comp").innerHTML = `<option value="">Todos</option>` + cs.map(c => `<option ${c === v ? "selected" : ""}>${esc(c)}</option>`).join("");
}

function filtrar() {
  const q = sem($("#q").value).trim(), e = $("#f-etapa").value, ano = $("#f-ano").value, cp = $("#f-comp").value, doc = $("#f-doc").value, cap = $("#f-cap").value, jogo = $("#f-jogo").value, soAtlas = $("#f-atlas").checked;
  const termos = q.split(/\s+/).filter(Boolean);
  const jogoSel = jogo ? M.jogos.find(j => j.id === jogo) || {} : null, capsJogo = jogoSel ? jogoSel.caps || [] : null, codsJogo = jogoSel ? jogoSel.cods || [] : [];
  const out = [];
  for (const x of D) {
    if (area && x.area !== area) continue;
    if (e && etapaDe(x) !== e) continue;
    if (ano) { if (ano[0] === "g") { if (x.e !== "EI" || x.a[0] !== +ano[1]) continue; } else if (ano === "em") { if (x.e !== "EM") continue; } else if (x.e !== "EF" || !x.a.includes(+ano) && !(x.bmcc || []).some(b => (b.a || []).includes(+ano))) continue; }
    if (cp && x.comp !== cp) continue;
    if (doc === "rede") { if (!x.rede) continue; } else if (doc === "CM") { if (x.doc !== "CM" && !x.cm) continue; } else if (doc && x.doc !== doc) continue;
    const liga = [...(x.ind || []), ...(x.sug || [])];
    if (soAtlas && !liga.length && !M.jogos.some(j => temCod(j, x))) continue;
    if (cap && !liga.includes(cap)) continue;
    if (capsJogo && !liga.some(c => capsJogo.includes(c)) && !temCod(jogoSel, x)) continue;
    let pts = 0;
    if (termos.length) {
      const h = x._h || (x._h = sem([x.c, x.base, x.t, x.comp, x.ut, x.obj, ...(x.bmcc || []).map(b => b.t), ...(x.rede || []).map(r => r.s)].join(" ")));
      if (!termos.every(t => h.includes(t))) continue;
      pts = termos.reduce((s, t) => s + (sem(x.c).startsWith(t) ? 50 : 0) + (sem(x.t).includes(t) ? 5 : 1), 0);
    }
    pts += (x.ind || []).length ? 3 : 0; pts += x.doc === "CM" ? 2 : 0;
    out.push([pts, x]);
  }
  if (termos.length || cap || jogo) out.sort((a, b) => b[0] - a[0]);
  return out.map(o => o[1]);
}
function realcar(t) {
  const termos = sem($("#q").value).trim().split(/\s+/).filter(w => w.length > 2);
  let h = esc(t); if (!termos.length) return h;
  const base = sem(h);
  const marcas = [];
  termos.forEach(w => { let i = base.indexOf(w); while (i >= 0) { marcas.push([i, i + w.length]); i = base.indexOf(w, i + w.length); } });
  marcas.sort((a, b) => b[0] - a[0]);
  for (const [a, b] of marcas) h = h.slice(0, a) + "<mark>" + h.slice(a, b) + "</mark>" + h.slice(b);
  return h;
}
function cartao(x) {
  const c = COR[x.area] || "var(--ink2)";
  const naSel = SEL.includes(ID(x));
  const ind = (x.ind || []).map(id => { const k = capPorId(id); return k ? `<a class="ind" href="${esc(k.url)}" target="_blank" rel="noopener" title="Indicada pelo Atlas na abertura do capítulo">Atlas indica · ${esc(k.titulo)} <small>p. ${k.inicio}</small></a>` : ""; }).join("");
  const sug = (x.sug || []).filter(id => !(x.ind || []).includes(id)).map(id => { const k = capPorId(id); return k ? `<span title="Sugestão encontrada por palavras do texto: confira">Pode conversar com · ${esc(k.titulo)} <small>p. ${k.inicio}</small></span>` : ""; }).join("");
  const caps = [...(x.ind || []), ...(x.sug || [])];
  const lj = M.jogos.filter(j => j.caps.some(k => caps.includes(k)) || temCod(j, x));
  const jogos = lj.map(j => `<a class="jogo" href="${esc(j.url)}" target="_blank" rel="noopener" title="${esc(porque(j, x).join(" ").replace(/<[^>]+>/g, ""))}">${esc(j.nome)}</a>`).join("");
  const jsel = $("#f-jogo").value, jf = jsel && lj.find(j => j.id === jsel);
  const pq = jf ? `<div class="hab-sub porque"><b>Por que o ${esc(jf.nome)} conversa com esta habilidade</b>${porque(jf, x).map(t => `<p>${t}</p>`).join("")}</div>` : "";
  const bm = (x.bmcc || []).filter(b => b.t).map(b => `<div class="hab-sub"><b>Como está na BMCC de Cachoeiras de Macacu</b>${realcar(b.t)}${b.bim && b.bim.length ? ` <span class="mut">· ${b.bim.map(n => n + "º bim.").join(", ")}</span>` : ""}</div>`).join("");
  const bimB = (x.bmcc || []).find(b => b.bim && b.bim.length && !b.t);
  const cm = (x.cm || []).map(c2 => { const y = D.find(z => ID(z) === c2); return y ? `<div class="hab-sub"><b>Desdobramento no currículo do município · ${esc(y.c)}</b>${realcar(y.t)}</div>` : ""; }).join("");
  const rede = x.rede ? `<details class="rede hab-sub"><summary>Sugestões de experiências da rede municipal (${x.rede.length})</summary>${x.rede.map(r => `<p>${realcar(r.s)} <span class="mut">(${esc(r.pg)})</span></p>`).join("")}</details>` : "";
  return `<article class="hab" style="--c:${c}">
    <div class="hab-cab"><button class="cod" data-copia="${esc(x.c)}" title="Copiar o código">${esc(x.c)}</button><span class="doc d-${x.doc}">${x.doc === "CM" ? "Cachoeiras de Macacu" : x.doc === "RJ" ? "Rio de Janeiro" : "BNCC"}</span><span class="chip ar">${esc(x.area)}</span><span class="chip">${esc(x.comp)}</span><span class="chip">${esc(anosTxt(x))}</span></div>
    <p class="hab-t">${realcar(x.t)}</p>
    ${x.ut || x.obj ? `<p class="hab-meta">${x.ut ? esc(x.ut) : ""}${x.ut && x.obj ? " · " : ""}${x.obj ? esc(x.obj) : ""}</p>` : ""}
    ${x.base ? `<p class="hab-meta">Desdobra a habilidade ${esc(x.base)} da BNCC.</p>` : ""}
    ${x.mun ? `<p class="hab-meta">Também consta na Orientação Curricular Municipal dos anos iniciais (p. ${x.mun.map(m => m.p).join(", ")}).</p>` : ""}
    ${x.ocr ? `<p class="hab-meta">Texto lido automaticamente da versão digitalizada do documento: confira no original antes de copiar para documentos oficiais.</p>` : ""}
    ${bm}${bimB ? `<p class="hab-meta">Na BMCC: ${bimB.bim.map(n => n + "º bimestre").join(", ")}.</p>` : ""}${cm}${rede}
    ${pq}
    ${ind || sug || jogos ? `<div class="liga">${ind}${sug}${jogos}</div>` : ""}
    <div class="hab-bts"><button type="button" class="bt-sec ${naSel ? "na-sel" : ""}" data-sel="${esc(ID(x))}">${naSel ? "✓ Na seleção" : "+ Minha seleção"}</button><span class="mut" style="align-self:center">${esc(fonte(x.pg))}</span></div>
  </article>`;
}
function desenhar(reset) {
  if (reset) { mostrados = 0; $("#lista").innerHTML = ""; }
  const parte = ultimo.slice(mostrados, mostrados + POR_PAG);
  $("#lista").insertAdjacentHTML("beforeend", parte.map(cartao).join(""));
  mostrados += parte.length;
  $("#mais").hidden = mostrados >= ultimo.length;
  if (!ultimo.length) $("#lista").innerHTML = `<div class="vazio">Nada encontrado. Tente outra palavra (sem se preocupar com acentos) ou limpe os filtros.</div>`;
}
function buscar() {
  ultimo = filtrar();
  const n = ultimo.length;
  $("#contagem").textContent = `${n.toLocaleString("pt-BR")} ${n === 1 ? "resultado" : "resultados"}`;
  desenhar(true);
  const p = new URLSearchParams(); const q = $("#q").value.trim(); if (q) p.set("q", q);
  for (const k of ["etapa", "ano", "comp", "doc", "cap", "jogo"]) { const v = $("#f-" + k).value; if (v) p.set(k, v); }
  if (area) p.set("area", area); if ($("#f-atlas").checked) p.set("atlas", "1");
  history.replaceState(null, "", p.toString() ? "?" + p : location.pathname);
}
function desenharSel() {
  $("#sel-n").textContent = SEL.length;
  $("#sel-lista").innerHTML = SEL.map(c => { const x = D && D.find(y => ID(y) === c); return `<li><b>${esc(c)}</b> ${x ? esc(x.t) : ""} <button type="button" data-tira="${esc(c)}" aria-label="Tirar">×</button></li>`; }).join("");
}
function textoSel() { return SEL.map(c => { const x = D.find(y => ID(y) === c); return x ? `(${x.c}) ${x.t} [${x.doc === "CM" ? "Currículo de Cachoeiras de Macacu" : x.doc === "RJ" ? "Currículo do RJ" : "BNCC"}; ${x.comp}; ${anosTxt(x)}]` : c; }).join("\n"); }

document.addEventListener("click", async e => {
  const cp = e.target.closest("[data-copia]");
  if (cp) { try { await navigator.clipboard.writeText(cp.dataset.copia); toast("Código copiado: " + cp.dataset.copia); } catch (er) { toast(cp.dataset.copia); } return; }
  const s = e.target.closest("[data-sel]");
  if (s) { const c = s.dataset.sel; if (SEL.includes(c)) SEL = SEL.filter(y => y !== c); else SEL.push(c); salvarSel(); s.classList.toggle("na-sel", SEL.includes(c)); s.textContent = SEL.includes(c) ? "✓ Na seleção" : "+ Minha seleção"; return; }
  const t = e.target.closest("[data-tira]");
  if (t) { SEL = SEL.filter(y => y !== t.dataset.tira); salvarSel(); document.querySelectorAll(`[data-sel="${CSS.escape(t.dataset.tira)}"]`).forEach(b => { b.classList.remove("na-sel"); b.textContent = "+ Minha seleção"; }); }
});
$("#sel-abrir").onclick = () => { const c = $("#sel-corpo"); c.hidden = !c.hidden; $("#sel-abrir").textContent = c.hidden ? "Ver" : "Fechar"; };
$("#sel-copiar").onclick = async () => { if (!SEL.length) return toast("A seleção está vazia"); try { await navigator.clipboard.writeText(textoSel()); toast("Seleção copiada. Cole no seu plano."); } catch (e) { toast("Não foi possível copiar"); } };
$("#sel-imprimir").onclick = () => { $("#sel-corpo").hidden = false; window.print(); };
$("#sel-zerar").onclick = () => { SEL = []; salvarSel(); buscar(); };
$("#mais").onclick = () => desenhar(false);
let tq = null;
$("#q").oninput = () => { clearTimeout(tq); tq = setTimeout(buscar, 220); };
$("#f-etapa").onchange = () => { atualizarAnos(); atualizarComps(); buscar(); };
for (const k of ["ano", "comp", "doc", "cap", "jogo", "atlas"]) $("#f-" + k).onchange = buscar;
$("#limpar").onclick = () => { $("#q").value = ""; for (const k of ["etapa", "ano", "comp", "doc", "cap", "jogo"]) $("#f-" + k).value = ""; $("#f-atlas").checked = false; area = ""; document.querySelectorAll(".area").forEach(x => x.setAttribute("aria-pressed", "false")); atualizarAnos(); atualizarComps(); buscar(); };

fetch("dados/curriculos.json?v=3").then(r => r.json()).then(j => {
  D = j.itens; M = j.meta;
  montarFiltros();
  const p = new URLSearchParams(location.search);
  if (p.get("q")) $("#q").value = p.get("q");
  if (p.get("etapa")) { $("#f-etapa").value = p.get("etapa"); atualizarAnos(); }
  if (p.get("area")) { area = p.get("area"); document.querySelectorAll(".area").forEach(x => x.setAttribute("aria-pressed", x.dataset.area === area)); }
  atualizarComps();
  for (const k of ["ano", "comp", "doc", "cap", "jogo"]) if (p.get(k)) $("#f-" + k).value = p.get(k);
  if (p.get("atlas")) $("#f-atlas").checked = true;
  desenharSel(); buscar();
}).catch(() => { $("#contagem").textContent = "Não foi possível carregar os currículos. Verifique a internet e recarregue a página."; });
})();
