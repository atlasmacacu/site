// ===== EDITOR DO "CORRE, LONTRILHA!" =====
// Obstáculos (inclusive novos, criados aqui), placas informativas fora do trajeto, placas das localidades, fichas do Atlas,
// palavras do dia, ritmo, paisagens, itens e textos, com prévia ao vivo. Login Google obrigatório; o jogo só muda quando
// atlasmacacu@gmail.com aprova (mesmo sistema dos editores da Expedição, da Travessia e do Quem está poluindo?).
import * as Nuvem from "./edicao-nuvem.js?v=1";
const JOGO = "corre", EDC = window.EDICAO, clone = EDC.clone;
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const quandoTxt = ms => new Date(ms).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
const kb = n => n > 1048576 ? (n / 1048576).toFixed(1).replace(".", ",") + " MB" : Math.max(1, Math.round(n / 1024)) + " KB";
const ORIG = clone({ CORRE: window.CORRE });
let TRAB = null, back = null, papel = null;

const raiz = document.createElement("div"); raiz.id = "ed"; document.body.appendChild(raiz);
raiz.innerHTML = `
<div id="ed-login" class="ed-tela"><div class="ed-cartao"><h2>Editor · Corre, Lontrilha!</h2><p class="fraco">Área restrita à equipe do Atlas Macacu.</p><p id="ed-login-msg">Conectando…</p>
  <button id="ed-entrar" class="pri g" style="display:none"><b>G</b> Entrar com Google</button><p><button id="ed-sair0" style="display:none">Trocar de conta</button></p></div></div>
<div id="ed-app" style="display:none">
  <header id="ed-topo"><span class="marca">Editor <i>·</i> <span>Corre, Lontrilha!</span></span><span id="ed-status">Salvo</span>
    <button id="ed-desfazer" title="Desfazer (Ctrl+Z)">↶</button><button id="ed-refazer" title="Refazer (Ctrl+Y)">↷</button><span class="esp"></span>
    <button id="ed-hist">🕘 Histórico</button><button id="ed-equipe" style="display:none">👥 Equipe</button><button id="ed-publicar" class="pri">Enviar para aprovação</button><span id="ed-usuario"></span></header>
  <div id="ed-trav-corpo"><nav id="ed-secoes"></nav><main id="ed-form"></main>
    <section id="ed-prev"><div class="barra"><select id="pv-fase"><option value="0">Correr desde o início</option><option value="rj">Correr na cidade do Rio</option><option value="brasil">Correr no Brasil</option><option value="menu">Menu</option></select><label class="pv-chk"><input type="checkbox" id="pv-imortal" checked> sem bater</label><select id="pv-disp"><option value="celv">📱 Celular</option><option value="pc">💻 Computador</option></select><span id="pv-teste"></span><button id="pv-atu">↻ Atualizar prévia</button><button id="pv-aba">↗ Aba</button></div><div class="palco"><div class="moldura"><iframe id="pv-if" title="Prévia do jogo"></iframe></div></div></section>
  </div>
  <div id="ed-aviso"></div>
</div>
<div id="ed-modal"><div class="ed-cartao" id="ed-modal-c"></div></div><div id="ed-toast"></div>`;
const $ = s => raiz.querySelector(s);
let toastT = 0;
function toast(t, s = 2.5) { const el = $("#ed-toast"); el.textContent = t; el.classList.add("vis"); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("vis"), s * 1000); }
function modal(html, ao) { $("#ed-modal-c").innerHTML = html; $("#ed-modal").classList.add("vis"); if (ao) ao($("#ed-modal-c")); }
function fecharModal() { $("#ed-modal").classList.remove("vis"); }
$("#ed-modal").addEventListener("pointerdown", e => { if (e.target.id === "ed-modal") fecharModal(); });
function confirmar(txt, sim = "Confirmar") { return new Promise(r => modal(`<div>${txt}</div><div class="acoes"><button data-n>Cancelar</button><button class="pri" data-s>${esc(sim)}</button></div>`, c => { c.querySelector("[data-n]").onclick = () => { fecharModal(); r(false); }; c.querySelector("[data-s]").onclick = () => { fecharModal(); r(true); }; })); }
function perguntar(txt, valor = "", sim = "OK") { return new Promise(r => modal(`<p>${txt}</p><textarea id="ed-perg" rows="3">${esc(valor)}</textarea><div class="acoes"><button data-n>Cancelar</button><button class="pri" data-s>${esc(sim)}</button></div>`, c => { c.querySelector("[data-n]").onclick = () => { fecharModal(); r(null); }; c.querySelector("[data-s]").onclick = () => { const v = c.querySelector("#ed-perg").value; fecharModal(); r(v); }; })); }
function avisar(html, ao) { const a = $("#ed-aviso"); a.innerHTML = html + ` <button id="ed-avx">×</button>`; a.classList.add("vis"); a.querySelector("#ed-avx").onclick = () => a.classList.remove("vis"); if (ao) ao(a); }

/* ---------------------------------------------------------------- login */
let iniciado = false;
(async () => {
  try { back = await Nuvem.iniciar(JOGO); } catch (e) { $("#ed-login-msg").textContent = "Não foi possível conectar: " + e.message; return; }
  $("#ed-entrar").onclick = async () => { try { await back.entrar(); } catch (e) { $("#ed-login-msg").textContent = "Login cancelado ou bloqueado (" + (e.code || e.message) + ")."; } };
  $("#ed-sair0").onclick = () => back.sair();
  back.aoMudarLogin(async u => {
    if (iniciado) { if (!u) location.reload(); return; }
    if (!u) { $("#ed-login-msg").textContent = "Entre com uma conta Google autorizada pela equipe."; $("#ed-entrar").style.display = ""; return; }
    $("#ed-entrar").style.display = "none"; $("#ed-login-msg").textContent = "Verificando permissão…";
    papel = await back.papel();
    if (!papel) { $("#ed-login-msg").innerHTML = `A conta <b>${esc(u.email)}</b> não tem permissão para editar.`; $("#ed-sair0").style.display = ""; return; }
    iniciado = true; iniciar();
  });
})();
const podePublicar = () => papel === "dono" || papel === "publicar";
const aprovador = () => back.aprovador();

/* ---------------------------------------------------------------- abertura e salvamento */
let ultimoTxt = "", ultimoSalvo = 0, versaoT = 0, pendente = false, salvando = false, salvarT = 0;
async function iniciar() {
  let E = null;
  try { const r = await back.lerRascunho(); if (r) { E = r.E; ultimoSalvo = r.quando; } } catch (e) { console.warn(e); }
  if (!E) try { E = await back.lerPublicado(); } catch {}
  let doBackup = false; try { const bk = JSON.parse(localStorage.getItem("atlasmacacu_ed_backup_" + JOGO) || "null"); if (bk && bk.quando > ultimoSalvo + 2000 && !EDC.igual(bk.E, E)) { E = bk.E; doBackup = true; } } catch {}
  TRAB = clone(ORIG); EDC.aplicarOps(TRAB, (E && E.raiz) || []);
  ultimoTxt = doBackup ? "" : JSON.stringify(montarPacote());
  $("#ed-login").style.display = "none"; $("#ed-app").style.display = "";
  const u = back.usuario; $("#ed-usuario").innerHTML = `${u.foto ? `<img src="${esc(u.foto)}" alt="" referrerpolicy="no-referrer">` : ""}<span class="nome">${esc(u.nome)}</span><span class="papel">${aprovador() ? "aprova" : papel === "dono" ? "dono" : papel === "publicar" ? "publica" : "edita"}</span><button id="ed-sair">Sair</button>`;
  $("#ed-sair").onclick = async () => { await salvarAgora(); back.sair(); };
  $("#ed-desfazer").onclick = desfazer; $("#ed-refazer").onclick = refazer; botoesDesfazer();
  $("#ed-hist").onclick = () => abrir("__historico"); if (papel === "dono") { $("#ed-equipe").style.display = ""; $("#ed-equipe").onclick = () => abrir("__equipe"); }
  const pub = $("#ed-publicar"); if (aprovador()) { pub.textContent = "Publicar no jogo"; pub.onclick = publicar; } else if (podePublicar()) pub.onclick = pedir; else pub.style.display = "none";
  montarSecoes(); montarPrevia(); abrir("obstaculos");
  if (doBackup) { agendarSalvar(); toast("Recuperei alterações guardadas neste computador.", 4); }
  back.ouvirRascunho(i => { if (i.sessao !== back.sessao && i.quando > ultimoSalvo + 1500) avisar(`⚠ <b>${esc(i.autor)}</b> salvou o rascunho às ${quandoTxt(i.quando)}. Recarregue para não sobrescrever. <button id="ed-rec">Recarregar</button>`, a => a.querySelector("#ed-rec").onclick = () => location.reload()); });
  if (aprovador()) back.listarVersoes().then(l => { const n = l.filter(v => v.pedido === "pendente").length; if (n) avisar(`Há <b>${n}</b> pedido(s) de publicação aguardando sua aprovação. <button id="ed-vp">Ver</button>`, a => a.querySelector("#ed-vp").onclick = () => { a.classList.remove("vis"); abrir("__historico"); }); }).catch(() => {});
  addEventListener("keydown", e => {
    const k = e.key.toLowerCase(), t = document.activeElement, dig = t && /INPUT|TEXTAREA|SELECT/.test(t.tagName);
    if ((e.ctrlKey || e.metaKey) && k === "s") { e.preventDefault(); salvarAgora(); }
    if (dig) return;
    if ((e.ctrlKey || e.metaKey) && k === "z") { e.preventDefault(); e.shiftKey ? refazer() : desfazer(); }
    if ((e.ctrlKey || e.metaKey) && k === "y") { e.preventDefault(); refazer(); }
  });
}
function montarPacote() { const ops = EDC.diferenca(ORIG, TRAB); return ops.length ? { v: 1, jogo: JOGO, raiz: ops } : { v: 1, jogo: JOGO }; }
function status(t, c = "") { const s = $("#ed-status"); s.textContent = t; s.className = c; }
function alterado(prev = true) { pendente = true; status("Alterado…", "salvando"); agendarSalvar(); if (prev) agendarPrevia(); }
function agendarSalvar(ms = 2200) { clearTimeout(salvarT); salvarT = setTimeout(salvarAgora, ms); }
async function salvarAgora() {
  clearTimeout(salvarT); if (!TRAB) return; if (salvando) return agendarSalvar(800);
  const E = montarPacote(), txt = JSON.stringify(E);
  try { localStorage.setItem("atlasmacacu_ed_backup_" + JOGO, JSON.stringify({ quando: Date.now(), E })); localStorage.setItem("atlasmacacu_previa_" + JOGO, txt); } catch {}
  if (txt === ultimoTxt) { pendente = false; status("Salvo"); return; }
  salvando = true; status("Salvando…", "salvando");
  try { await back.salvarRascunho(E); ultimoTxt = txt; ultimoSalvo = Date.now(); pendente = false; status("Salvo às " + new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }));
    if (Date.now() - versaoT > 20 * 60000) { versaoT = Date.now(); back.salvarVersao(E, "Automático").catch(() => {}); } }
  catch (e) { console.warn(e); status("Sem conexão: guardado neste computador", "erro"); agendarSalvar(15000); }
  finally { salvando = false; }
}
addEventListener("beforeunload", e => { if (pendente || salvando) { salvarAgora(); e.preventDefault(); e.returnValue = ""; } });

/* ---------------------------------------------------------------- desfazer */
const PILHA = [], REFAZ = []; let editando = null;
function acao(fn) { fecharCampo(); const a = clone(TRAB); fn(); PILHA.push([a, clone(TRAB)]); if (PILHA.length > 80) PILHA.shift(); REFAZ.length = 0; botoesDesfazer(); alterado(); }
function campoEditando(chave) { if (editando && editando.k === chave) return; fecharCampo(); editando = { k: chave, antes: clone(TRAB) }; }
function fecharCampo() { if (!editando) return; if (!EDC.igual(editando.antes, TRAB)) { PILHA.push([editando.antes, clone(TRAB)]); REFAZ.length = 0; botoesDesfazer(); } editando = null; }
function desfazer() { fecharCampo(); const e = PILHA.pop(); if (!e) return; TRAB = clone(e[0]); REFAZ.push(e); botoesDesfazer(); alterado(); redesenhar(); toast("Desfeito"); }
function refazer() { const e = REFAZ.pop(); if (!e) return; TRAB = clone(e[1]); PILHA.push(e); botoesDesfazer(); alterado(); redesenhar(); toast("Refeito"); }
function botoesDesfazer() { $("#ed-desfazer").disabled = !PILHA.length; $("#ed-refazer").disabled = !REFAZ.length; }

/* ---------------------------------------------------------------- seções */
let ATUAL = null;
const TEMAS = { macacu: "Cachoeiras de Macacu", rj: "Cidade do Rio", brasil: "Brasil" };
const ACOES = { pular: "Pular por cima", rolar: "Rolar por baixo", desviar: "Desviar (bloqueia a faixa)" };
const FORMAS = {
  pular: { caixas: "Caixas", barreira: "Barreira", cone: "Cones", tronco: "Tronco", pedra: "Pedras", caixa: "Bloco" },
  rolar: { faixa: "Faixa no alto (portal)" },
  desviar: { veiculo: "Veículo (ônibus, caminhão…)", caixa: "Bloco grande", pedra: "Pedra grande" } };
const MODELOS_FIXOS = { cerca: "barreira listrada original", cavalete: "cavalete original", porteira: "porteira original" };
function montarSecoes() {
  const it = (s, t) => `<div class="it" data-s="${s}"><span>${t}</span></div>`;
  $("#ed-secoes").innerHTML = `<h4>Trajeto</h4><div class="ed-lista">${it("obstaculos", "🚧 Obstáculos")}${it("paineis", "🪧 Placas informativas")}${it("fases", "🗺️ Fases do trajeto")}${it("placas", "📍 Placas das localidades")}${it("cenario", "🌳 Cenário")}</div>
    <h4>Conteúdo</h4><div class="ed-lista">${it("perguntas", "❓ Perguntas do Atlas")}${it("fichas", "📖 Fichas do Atlas")}${it("palavras", "🔤 Palavras do dia")}${it("textos", "📝 Textos")}</div>
    <h4>Jogo</h4><div class="ed-lista">${it("ritmo", "⏱️ Ritmo e paisagens")}${it("itens", "⭐ Itens e loja")}</div>
    <h4>Publicação</h4><div class="ed-lista">${it("__historico", "🕘 Histórico e pedidos")}${papel === "dono" ? it("__equipe", "👥 Equipe") : ""}</div>`;
  $("#ed-secoes").onclick = e => { const i = e.target.closest("[data-s]"); if (i) abrir(i.dataset.s); };
  marcarSecao();
}
function marcarSecao() { raiz.querySelectorAll("#ed-secoes .it").forEach(i => i.classList.toggle("sel", i.dataset.s === ATUAL)); }
function abrir(s) { fecharCampo(); ATUAL = s; marcarSecao(); redesenhar(); }
function redesenhar() {
  const el = $("#ed-form"), s = ATUAL || "obstaculos", rolar = el.scrollTop; el.innerHTML = "";
  ({ perguntas: formPerguntas, fases: formFases, obstaculos: formObstaculos, paineis: formPaineis, placas: formPlacas, cenario: formCenario, fichas: formFichas, palavras: formPalavras, textos: formTextos, ritmo: formRitmo, itens: formItens, __historico: formHistorico, __equipe: formEquipe }[s] || formObstaculos)(el);
  el.scrollTop = rolar;
}
const pegar = cam => cam.reduce((a, k) => a == null ? a : a[k], TRAB);
function definir(cam, v) { const pai = pegar(cam.slice(0, -1)); pai[cam[cam.length - 1]] = v; }
function editar(cam, v) { campoEditando(cam.join("/")); definir(cam, v); alterado(); }
const K = () => TRAB.CORRE;
function sel(el, cam, rot, opcoes, aoMudar) {
  const v = pegar(cam); const d = h(`<div class="ed-campo"><label>${esc(rot)}</label><select>${Object.entries(opcoes).map(([k, n]) => `<option value="${esc(k)}"${k === v ? " selected" : ""}>${esc(n)}</option>`).join("")}</select></div>`);
  d.querySelector("select").onchange = e => { acao(() => definir(cam, e.target.value)); if (aoMudar) aoMudar(e.target.value); }; el.appendChild(d); return d;
}
function marca(el, cam, rot) { const d = h(`<label class="ed-chk"><input type="checkbox"${pegar(cam) !== false ? " checked" : ""}> ${esc(rot)}</label>`); d.querySelector("input").onchange = e => acao(() => definir(cam, e.target.checked)); el.appendChild(d); }
function deslizar(el, cam, rot, min, max, passo, sufixo = "") {
  const v = pegar(cam); const d = h(`<div class="ed-campo"><label>${esc(rot)} <em><b>${v}</b>${esc(sufixo)}</em></label><input type="range" min="${min}" max="${max}" step="${passo}"></div>`);
  const i = d.querySelector("input"), b = d.querySelector("b"); i.value = v; i.oninput = () => { b.textContent = i.value; editar(cam, +i.value); }; i.onchange = fecharCampo; el.appendChild(d); return d;
}
function intervalo(el, cam, rot, dica) { const lin = h(`<div class="ed-campo"><label>${esc(rot)}${dica ? ` <em>${esc(dica)}</em>` : ""}</label><div class="ed-linha"></div></div>`), l = lin.querySelector(".ed-linha"); num(l, [...cam, 0], "de (m)", "", 10); num(l, [...cam, 1], "até (m)", "", 10); el.appendChild(lin); }
function lugaresEspecificos() { // fases, bairros e estados (para obstáculos temáticos de um lugar só)
  const C = pegar(["CORRE"]) || {}, slug = t => String(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const L = [];
  for (const f of ((C.macacu || {}).fases || [])) if (f && f.id) L.push([f.id, "Cachoeiras · " + (f.nome || f.id)]);
  for (const b of (((C.placas || {}).rj || {}).lista || [])) if (b && b.n) L.push(["rj-" + slug(b.n), "Rio · " + b.n]);
  for (const e of ((C.brasil || {}).estados || [])) if (e && e.id) L.push(["br-" + e.id, "Brasil · " + (e.nome || e.id)]);
  return L;
}
function temasMarca(el, cam) {
  const box = h(`<div class="ed-campo"><label>Aparece em</label><div class="ed-linha"></div><div class="ed-linha ed-lugares"></div></div>`), l = box.querySelector(".ed-linha"), lg = box.querySelector(".ed-lugares");
  for (const [k, n] of Object.entries(TEMAS)) { const c = h(`<label class="ed-chk"><input type="checkbox"${(pegar(cam) || []).includes(k) ? " checked" : ""}> ${esc(n)}</label>`); c.querySelector("input").onchange = e => acao(() => { const a = pegar(cam) || []; definir(cam, e.target.checked ? [...new Set([...a, k])] : a.filter(x => x !== k)); }); l.appendChild(c); }
  // lugares específicos: o obstáculo aparece só ali (além dos grupos marcados acima)
  const L = lugaresEspecificos(), nomes = Object.fromEntries(L), desenhar = () => {
    lg.innerHTML = ""; const a = (pegar(cam) || []).filter(k => !TEMAS[k]);
    for (const k of a) { const c = h(`<span class="ed-chk">${esc(nomes[k] || k)} <button type="button" title="Tirar">×</button></span>`); c.querySelector("button").onclick = () => { acao(() => definir(cam, (pegar(cam) || []).filter(x => x !== k))); desenhar(); }; lg.appendChild(c); }
    const s = h(`<select><option value="">+ Só num lugar…</option>${L.filter(([k]) => !a.includes(k)).map(([k, n]) => `<option value="${esc(k)}">${esc(n)}</option>`).join("")}</select>`);
    s.onchange = () => { if (!s.value) return; const v = s.value; acao(() => definir(cam, [...new Set([...(pegar(cam) || []), v])])); desenhar(); }; lg.appendChild(s);
  };
  desenhar(); el.appendChild(box);
}
function inicioDoTema(t) {
  const K_ = K(); if (!t || t === "todos" || t === "macacu") return 0; if (t === "rj") return K_.ritmo.distRJ + 20; if (t === "brasil") return K_.ritmo.distBrasil + 20;
  const fs = K_.macacu.fases || [], i = fs.findIndex(f => f.id === t); if (i >= 0) return i ? +fs[i - 1].ate + 20 : 0;
  const bs = K_.placas.rj.lista || [], j = bs.findIndex(b => "rj-" + slugE(b.n) === t); if (j >= 0) return K_.ritmo.distRJ + j * (K_.ritmo.distBrasil - K_.ritmo.distRJ) / bs.length + 20;
  const es = K_.brasil.estados || [], k = es.findIndex(e => "br-" + e.id === t); if (k >= 0) return K_.ritmo.distBrasil + k * K_.brasil.cada + 20; return 0;
}
function opcoesTema() {
  const o = { todos: "Em todo o trajeto", macacu: "Em Cachoeiras de Macacu (todas)" }; for (const f of K().macacu.fases || []) o[f.id] = "· " + f.nome;
  o.rj = "Na cidade do Rio (todos os bairros)"; for (const b of K().placas.rj.lista || []) o["rj-" + slugE(b.n)] = "· " + b.n;
  o.brasil = "Nos estados (todos)"; for (const e of K().brasil.estados || []) o["br-" + e.id] = "· " + e.nome; return o;
}
const slugE = t => String(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
function previaCom(op) { Object.assign(PV, { obst: null, painel: null, inicio: null }, op); recarregarPrevia(); }

/* ---------------------------------------------------------------- formulários */
function formObstaculos(el) {
  el.appendChild(h(`<div><h2>Obstáculos</h2><p class="fraco">Cada fileira do trajeto é sorteada entre os tipos abaixo, pelos pesos. Os obstáculos de cada tipo vêm do catálogo. Use <b>Testar na prévia</b> para correr só com um obstáculo (a prévia fica “sem bater” para você olhar de perto; desmarque para testar se dá para passar).</p></div>`));
  el.appendChild(h(`<h4>Quanto aparece cada tipo de fileira</h4>`));
  const P = { pular: "Obstáculos para pular", rolar: "Obstáculos para rolar", desviar: "Bloqueios para desviar", vagoes: "Vagões parados (com rampa)", trem: "Trem vindo na contramão", misto: "Fileira mista" };
  for (const [k, n] of Object.entries(P)) deslizar(el, ["CORRE", "padroes", k], n, 0, 50, 1, " (peso)");
  el.appendChild(h(`<h4>Catálogo de obstáculos</h4>`));
  lista(el, ["CORRE", "obstaculos"], "Obstáculo", (box, c) => {
    const O = pegar(c), fixo = O.modelo !== "personalizado"; box.querySelector("b").textContent = `${O.nome}${O.ativo === false ? " (desligado)" : ""}`;
    const t = h(`<button title="Correr só com este obstáculo na prévia">▶ Testar na prévia</button>`); t.onclick = () => previaCom({ obst: O.id }); box.querySelector(".ed-linha").insertBefore(t, box.querySelector(".ed-linha b").nextSibling);
    const l1 = h(`<div class="ed-linha"></div>`); txt(l1, [...c, "nome"], "Nome"); marca(l1, [...c, "ativo"], "Ligado"); box.appendChild(l1);
    if (fixo) box.appendChild(h(`<p class="fraco">Modelo do jogo (${esc(MODELOS_FIXOS[O.modelo] || O.modelo)}): ${esc(ACOES[O.acao])}. Dá para ligar, desligar e mudar o peso e as paisagens.</p>`));
    else {
      const l2 = h(`<div class="ed-linha"></div>`);
      sel(l2, [...c, "acao"], "O que a Lontrilha faz", ACOES, v => { acao(() => { const o = pegar(c); o.forma = Object.keys(FORMAS[v])[0]; if (v === "pular") { o.altura = Math.min(o.altura, 1.2); o.profundidade = Math.min(o.profundidade, 1); } if (v === "rolar") o.altura = Math.max(2.2, o.altura); if (v === "desviar") { o.altura = Math.max(2, o.altura); o.profundidade = Math.max(3, o.profundidade); } }); redesenhar(); });
      sel(l2, [...c, "forma"], "Formato", FORMAS[O.acao] || FORMAS.pular); box.appendChild(l2);
      const l3 = h(`<div class="ed-linha" style="align-items:flex-end"></div>`); l3.appendChild(h(`<label style="margin:0">Cores</label>`)); cor(l3, [...c, "cor1"], "Cor principal"); cor(l3, [...c, "cor2"], "Cor de detalhe"); marca(l3, [...c, "listras"], "Listras"); box.appendChild(l3);
      const lim = { pular: [0.4, 1.25, 0.3, 1.2], rolar: [1.9, 3.4, 0.2, 0.5], desviar: [1.4, 3.2, 1, 20] }[O.acao] || [0.4, 1.25, 0.3, 1.2];
      deslizar(box, [...c, "largura"], "Largura", 0.6, 2.3, 0.05, " m (a faixa tem 2,5 m)");
      deslizar(box, [...c, "altura"], O.acao === "rolar" ? "Altura do portal" : "Altura", lim[0], lim[1], 0.05, O.acao === "pular" ? " m (até 1,25 m para dar para pular)" : O.acao === "rolar" ? " m (a passagem por baixo tem 1,35 m)" : " m");
      if (O.acao !== "rolar") deslizar(box, [...c, "profundidade"], O.acao === "desviar" ? "Comprimento" : "Espessura", lim[2], lim[3], 0.1, " m");
      txt(box, [...c, "texto"], "Texto escrito no obstáculo", false, "opcional, até 18 letras");
      foto(box, [...c, "imagem"], "Imagem na frente (opcional; troca o texto)");
      if (O.imagem) { const b = h(`<p><button>Tirar a imagem</button></p>`); b.querySelector("button").onclick = () => { acao(() => definir([...c, "imagem"], "")); redesenhar(); }; box.appendChild(b); }
    }
    const l4 = h(`<div class="ed-linha"></div>`); num(l4, [...c, "peso"], "Peso no sorteio", "mais = aparece mais", 1); box.appendChild(l4);
    temasMarca(box, [...c, "temas"]);
  }, () => ({ id: "o" + Date.now().toString(36), nome: "Novo obstáculo", acao: "pular", modelo: "personalizado", forma: "caixas", cor1: "#1f8fe0", cor2: "#ffffff", largura: 1.8, altura: 0.9, profundidade: 0.8, listras: true, texto: "", imagem: "", ativo: true, peso: 2, temas: ["macacu", "rj", "brasil"] }));
}
function formPaineis(el) {
  el.appendChild(h(`<div><h2>Placas informativas</h2><p class="fraco">Placas grandes fora dos trilhos, como as placas das localidades: uma <b>frase curta</b> em letras grandes (até umas 6 palavras, o jogador passa rápido) e, se quiser, uma <b>imagem</b> em cima da frase.</p></div>`));
  intervalo(el, ["CORRE", "paineis", "cada"], "Distância entre um painel e outro", "metros, sorteado entre os dois valores");
  lista(el, ["CORRE", "paineis", "lista"], "Painel", (box, c) => {
    const P = pegar(c), i = c[c.length - 1]; box.querySelector("b").textContent = `${P.titulo || "(sem título)"}${P.ativo === false ? " (desligado)" : ""}`;
    const t = h(`<button title="Ver este painel na prévia">▶ Ver na prévia</button>`); t.onclick = () => previaCom({ painel: i, inicio: inicioDoTema(P.tema) }); box.querySelector(".ed-linha").insertBefore(t, box.querySelector(".ed-linha b").nextSibling);
    const l1 = h(`<div class="ed-linha"></div>`); txt(l1, [...c, "titulo"], "Frase curta", false, (pegar([...c, "titulo"]) || "").length + " letras; ideal até 40"); marca(l1, [...c, "ativo"], "Ligado"); box.appendChild(l1);
    const l2 = h(`<div class="ed-linha" style="align-items:flex-end"></div>`); txt(l2, [...c, "pagina"], "Página do Atlas (opcional)"); sel(l2, [...c, "tema"], "Aparece em", opcoesTema()); l2.appendChild(h(`<label style="margin:0 0 6px">Cor</label>`)); cor(l2, [...c, "cor"], "Cor da faixa"); box.appendChild(l2);
    foto(box, [...c, "imagem"], "Imagem (opcional; fica em cima da frase)");
    if (P.imagem) { const b = h(`<p><button>Tirar a imagem</button></p>`); b.querySelector("button").onclick = () => { acao(() => definir([...c, "imagem"], "")); redesenhar(); }; box.appendChild(b); }
  }, () => ({ titulo: "Nova placa", texto: "", pagina: "", tema: "macacu", cor: "#1f8fe0", imagem: "", ativo: true }));
}
const MARCOS_RJ = { centro: "Prédios altos (Centro)", arcos: "Arcos da Lapa", bonde: "Bonde e casario (Santa Teresa)", palacio: "Palácio e parque (Quinta da Boa Vista)", estadio: "Estádio (Maracanã)", floresta: "Floresta (Tijuca)", palmeiras: "Palmeiras imperiais (Jardim Botânico)", enseada: "Enseada com o Pão de Açúcar", praia: "Praia com calçadão", praia2: "Praia com o Morro Dois Irmãos", viaduto: "Viaduto e casas (Madureira)" };
function formPlacas(el) {
  el.appendChild(h(`<div><h2>Placas das localidades</h2><p class="fraco">As placas verdes de estrada ao lado dos trilhos. Em Cachoeiras de Macacu, uma de cada localidade, sem repetir até acabar a lista. Na cidade do Rio, cada bairro é um trecho do trajeto (veja em <b>Fases do trajeto</b>). Nos estados, as placas mostram as cidades de cada estado.</p></div>`));
  intervalo(el, ["CORRE", "placas", "cada"], "Distância entre uma placa e outra (Cachoeiras de Macacu)", "metros; nos estados, a metade");
  const box = h(`<div class="ed-pergunta"><b>Cachoeiras de Macacu</b></div>`); txt(box, ["CORRE", "placas", "macacu", "sub"], "Linha de baixo da placa");
  const area = h(`<div class="ed-campo"><label>Localidades <em>uma por linha</em></label><textarea rows="10"></textarea></div>`), ta = area.querySelector("textarea");
  ta.value = (pegar(["CORRE", "placas", "macacu", "lista"]) || []).map(p => p.n).join("\n");
  ta.oninput = () => editar(["CORRE", "placas", "macacu", "lista"], ta.value.split("\n").map(s => s.trim()).filter(Boolean).map(n => ({ n }))); ta.onblur = fecharCampo;
  box.appendChild(area); el.appendChild(box);
}
function formFases(el) {
  el.appendChild(h(`<div><h2>Fases do trajeto</h2><p class="fraco">O trajeto passa por Papucaia, Japuíba e a Sede, depois pelos bairros da cidade do Rio e por estados do Brasil, nesta ordem. Cada fase tem paisagem e elementos próprios. A distância de chegada ao Rio e ao Brasil fica em <b>Ritmo e paisagens</b>.</p></div>`));
  el.appendChild(h(`<h4>Cachoeiras de Macacu</h4>`));
  const nomes = { papucaia: "Papucaia: plantações da Colônia Agrícola, Serra do Soarinho e parapentes", japuiba: "Japuíba: RJ-116 com carros, rio Macacu e igreja", cachoeiras: "Sede: serra perto, cachoeiras, pedras no rio e oficinas da ferrovia" };
  (K().macacu.fases || []).forEach((f, i) => { const b = h(`<div class="ed-pergunta"><b>${esc(nomes[f.id] || f.id)}</b></div>`), l = h(`<div class="ed-linha"></div>`); txt(l, ["CORRE", "macacu", "fases", i, "nome"], "Nome"); if (i < K().macacu.fases.length - 1) num(l, ["CORRE", "macacu", "fases", i, "ate"], "Termina em", "metros", 50); txt(l, ["CORRE", "macacu", "fases", i, "estacao"], "Nome da estação (vazio = sem estação)"); b.appendChild(l); el.appendChild(b); });
  el.appendChild(h(`<h4>Cidade do Rio de Janeiro <em class="fraco">(bairros, na ordem do trajeto)</em></h4>`));
  txt(el, ["CORRE", "placas", "rj", "sub"], "Linha de baixo da placa dos bairros");
  lista(el, ["CORRE", "placas", "rj", "lista"], "Bairro", (box, c) => { box.querySelector("b").textContent = pegar(c).n || "(bairro)"; const l = h(`<div class="ed-linha"></div>`); txt(l, [...c, "n"], "Bairro"); sel(l, [...c, "marco"], "Paisagem", MARCOS_RJ); box.appendChild(l); }, () => ({ n: "Novo bairro", marco: "centro" }));
  el.appendChild(h(`<h4>Estados do Brasil <em class="fraco">(na ordem do trajeto; depois do último, recomeça)</em></h4>`));
  num(el, ["CORRE", "brasil", "cada"], "Tamanho de cada estado no trajeto", "metros", 50);
  const REL = { serra: "Serras", morros: "Morros", colinas: "Colinas", plano: "Plano", chapada: "Chapadas", dunas: "Dunas" };
  const VEG = { mata: "Mata", cerrado: "Cerrado", palmeira: "Coqueiros", cacto: "Cactos (caatinga)", buriti: "Buritis", floresta: "Floresta Amazônica", araucaria: "Araucárias", campo: "Campos (pampa)" };
  const MAR = { "": "Nenhum", igrejaBarroca: "Igreja barroca", congresso: "Congresso Nacional", elevador: "Elevador Lacerda", casario: "Casario colorido", ponte: "Ponte", verOPeso: "Mercado Ver-o-Peso", teatroAmazonas: "Teatro Amazonas", cataratas: "Cataratas" };
  const EXT = { "": "Nenhum", cafezal: "Cafezais", casario: "Casario colorido", ponte: "Pontes", dunas: "Dunas", lencois: "Dunas brancas e lagoas", rio: "Rio largo", soja: "Plantações", pantanal: "Pantanal alagado com tuiuiús", enxaimel: "Casas enxaimel", pampa: "Campos abertos" };
  lista(el, ["CORRE", "brasil", "estados"], "Estado", (box, c) => {
    const E = pegar(c); box.querySelector("b").textContent = E.nome || "(estado)";
    const l1 = h(`<div class="ed-linha"></div>`); txt(l1, [...c, "nome"], "Nome"); box.appendChild(l1);
    const area = h(`<div class="ed-campo"><label>Cidades nas placas <em>uma por linha</em></label><textarea rows="3"></textarea></div>`), ta = area.querySelector("textarea"); ta.value = (E.cidades || []).join("\n"); ta.oninput = () => editar([...c, "cidades"], ta.value.split("\n").map(s => s.trim()).filter(Boolean)); ta.onblur = fecharCampo; box.appendChild(area);
    const l2 = h(`<div class="ed-linha"></div>`); sel(l2, [...c, "relevo"], "Relevo", REL); sel(l2, [...c, "vegetacao"], "Vegetação", VEG); box.appendChild(l2);
    const l3 = h(`<div class="ed-linha"></div>`); sel(l3, [...c, "marco"], "Marco", MAR); sel(l3, [...c, "extra"], "Paisagem", EXT); box.appendChild(l3);
    const l4 = h(`<div class="ed-linha" style="align-items:flex-end"><label style="margin:0">Céu</label></div>`); for (let i = 0; i < 3; i++) cor(l4, [...c, "ceu", i], "Céu " + (i + 1)); l4.appendChild(h(`<label style="margin:0 0 0 10px">Chão</label>`)); cor(l4, [...c, "chao"], "Chão"); l4.appendChild(h(`<label style="margin:0 0 0 10px">Serras</label>`)); cor(l4, [...c, "serra"], "Serras"); box.appendChild(l4);
    const t = h(`<p><button>▶ Correr neste estado na prévia</button></p>`); t.querySelector("button").onclick = () => { const i = c[c.length - 1]; PV.inicio = K().ritmo.distBrasil + i * K().brasil.cada + 20; recarregarPrevia(); }; box.appendChild(t);
  }, () => ({ id: "e" + Date.now().toString(36), nome: "Novo estado", cidades: [], ceu: ["#5aa6e6", "#cde6f7", "#fff4dc"], chao: "#9cbf58", serra: "#7f8f5a", relevo: "morros", vegetacao: "mata", marco: "", extra: "" }));
}
function formCenario(el) {
  el.appendChild(h(`<div><h2>Cenário</h2></div>`));
  deslizar(el, ["CORRE", "cenario", "casas"], "Casas em Cachoeiras de Macacu", 0, 60, 1, " %");
  deslizar(el, ["CORRE", "cenario", "pedras"], "Pedras na beira do rio", 0, 40, 1, " %");
  deslizar(el, ["CORRE", "cenario", "igreja"], "Igrejas", 0, 6, 0.1, " %");
  deslizar(el, ["CORRE", "cenario", "predios"], "Prédios na cidade do Rio", 0, 90, 1, " %");
  intervalo(el, ["CORRE", "cenario", "cachoeiraCada"], "Distância entre cachoeiras", "metros");
  intervalo(el, ["CORRE", "cenario", "estacaoCada"], "Distância entre estações de trem", "metros");
  const area = h(`<div class="ed-campo"><label>Nomes das estações de trem <em>um por linha</em></label><textarea rows="4"></textarea></div>`), ta = area.querySelector("textarea");
  ta.value = (K().cenario.estacoes || []).join("\n"); ta.oninput = () => editar(["CORRE", "cenario", "estacoes"], ta.value.split("\n").map(s => s.trim()).filter(Boolean)); ta.onblur = fecharCampo; el.appendChild(area);
}
function formPerguntas(el) {
  el.appendChild(h(`<div><h2>Perguntas do Atlas</h2><p class="fraco">Depois de usar os 3 “continuar” com goiabas, quando a água alcança a Lontrilha aparece uma pergunta: quem acerta continua a corrida, quem erra termina. Perguntas curtas, com respostas curtas. A <b>primeira alternativa é a certa</b> (no jogo elas aparecem embaralhadas). Cada pergunta aparece no máximo uma vez por corrida.</p></div>`));
  const l = h(`<div class="ed-linha"></div>`); num(l, ["CORRE", "perguntas", "tempo"], "Tempo para responder", "segundos", 1); el.appendChild(l);
  marca(el, ["CORRE", "perguntas", "semGoiabas"], "Também perguntar quando o jogador não tem goiabas para continuar");
  const TEMAS_Q = { "Hidrografia": "Hidrografia", "Relevo": "Relevo", "Clima": "Clima", "Núcleos urbanos": "Núcleos urbanos", "Questões ambientais": "Questões ambientais", "Localização": "Localização", "História": "História" };
  lista(el, ["CORRE", "perguntas", "lista"], "Pergunta", (box, c) => {
    const Q = pegar(c); box.querySelector("b").textContent = Q.p ? Q.p.slice(0, 60) + (Q.p.length > 60 ? "…" : "") : "(nova pergunta)";
    txt(box, [...c, "p"], "Pergunta", true, (Q.p || "").length + " letras; ideal até 70");
    const ops = h(`<div class="ed-campo"><label>Alternativas <em>a 1ª é a certa</em></label></div>`);
    for (let i = 0; i < 3; i++) { if (!Array.isArray(Q.op)) Q.op = ["", "", ""]; const lin = h(`<div class="ed-linha" style="align-items:center"><span style="width:62px;font-weight:800;color:${i ? "#d62d20" : "#2f9b3a"}">${i ? "Errada" : "Certa"}</span></div>`); txt(lin, [...c, "op", i], ""); ops.appendChild(lin); }
    box.appendChild(ops);
    const l2 = h(`<div class="ed-linha"></div>`); txt(l2, [...c, "pag"], "Página do Atlas"); sel(l2, [...c, "tema"], "Tema", TEMAS_Q); box.appendChild(l2);
  }, () => ({ p: "", op: ["", "", ""], pag: "", tema: "Hidrografia" }));
}
function formFichas(el) {
  el.appendChild(h(`<div><h2>Fichas do Atlas</h2><p class="fraco">As fichas aparecem na pista; ao pegar, a informação vai para o álbum. Fatos de Cachoeiras de Macacu devem vir do Atlas, com a página.</p></div>`));
  for (const [t, n] of Object.entries(TEMAS)) {
    const box = h(`<div class="ed-pergunta"><b>${esc(n)}</b></div>`); txt(box, ["CORRE", "fichas", t, "nome"], "Nome desta parte do álbum");
    lista(box, ["CORRE", "fichas", t, "lista"], "Ficha", (b2, c2) => { b2.querySelector("b").textContent = "Ficha " + (c2[c2.length - 1] + 1); txt(b2, [...c2, "t"], "Texto", true); txt(b2, [...c2, "p"], "Página do Atlas (opcional)"); }, () => ({ t: "", p: "" }));
    el.appendChild(box);
  }
}
function formPalavras(el) {
  el.appendChild(h(`<div><h2>Palavras do dia</h2><p class="fraco">Uma por dia (a mesma para todos). As letras aparecem na pista. Use palavras de 3 a 12 letras; acentos são ignorados.</p></div>`));
  const area = h(`<div class="ed-campo"><label>Palavras <em>uma por linha</em></label><textarea rows="14"></textarea></div>`), ta = area.querySelector("textarea");
  ta.value = K().palavras.join("\n"); ta.oninput = () => editar(["CORRE", "palavras"], ta.value.split("\n").map(s => s.trim().toUpperCase()).filter(Boolean)); ta.onblur = fecharCampo; el.appendChild(area);
}
function formTextos(el) {
  el.appendChild(h(`<div><h2>Textos</h2></div>`));
  txt(el, ["CORRE", "textos", "subtitulo"], "Frase do menu (abaixo do nome do jogo)");
  el.appendChild(h(`<h4>Alerta da abertura</h4>`)); txt(el, ["CORRE", "textos", "alertaTitulo"], "Título"); txt(el, ["CORRE", "textos", "alertaTexto"], "Aviso"); txt(el, ["CORRE", "textos", "alertaDetalhe"], "Orientação", true);
  el.appendChild(h(`<h4>Outros</h4>`)); txt(el, ["CORRE", "textos", "dicaInicio"], "Dica na primeira corrida"); txt(el, ["CORRE", "textos", "pego"], "Quando a água alcança");
}
function formRitmo(el) {
  el.appendChild(h(`<div><h2>Ritmo e paisagens</h2></div>`));
  deslizar(el, ["CORRE", "ritmo", "velInicial"], "Velocidade no começo", 6, 20, 0.5, " (padrão 12)");
  deslizar(el, ["CORRE", "ritmo", "velMax"], "Velocidade máxima", 14, 40, 0.5, " (padrão 27)");
  deslizar(el, ["CORRE", "ritmo", "aceleracao"], "Distância para acelerar", 600, 8000, 100, " m (menos = acelera mais rápido)");
  deslizar(el, ["CORRE", "ritmo", "dificuldadeAte"], "Distância até a dificuldade máxima", 1000, 12000, 100, " m");
  el.appendChild(h(`<h4>Quando a paisagem muda</h4>`));
  const l = h(`<div class="ed-linha"></div>`); num(l, ["CORRE", "ritmo", "distRJ"], "Chega à cidade do Rio em", "metros", 100); num(l, ["CORRE", "ritmo", "distBrasil"], "Chega ao Brasil em", "metros", 100); el.appendChild(l);
  for (const [t, n] of Object.entries(TEMAS).filter(([t]) => t !== "brasil")) {
    const box = h(`<div class="ed-pergunta"><b>${esc(n)}</b></div>`); txt(box, ["CORRE", "temas", t, "nome"], "Nome que aparece ao chegar");
    const c = h(`<div class="ed-linha" style="align-items:flex-end"><label style="margin:0">Céu (alto, meio, horizonte)</label></div>`); for (let i = 0; i < 3; i++) cor(c, ["CORRE", "temas", t, "ceu", i], "Céu " + (i + 1)); c.appendChild(h(`<label style="margin:0 0 0 10px">Chão</label>`)); cor(c, ["CORRE", "temas", t, "chao"], "Chão"); c.appendChild(h(`<label style="margin:0 0 0 10px">Serras</label>`)); cor(c, ["CORRE", "temas", t, "serra"], "Serras"); box.appendChild(c);
    el.appendChild(box);
  }
}
function formItens(el) {
  el.appendChild(h(`<div><h2>Itens e loja</h2></div>`));
  el.appendChild(h(`<h4>Duração dos itens especiais (segundos)</h4>`));
  const l = h(`<div class="ed-linha"></div>`); num(l, ["CORRE", "itens", "duracao", "botas"], "Botas", "", 0.5); num(l, ["CORRE", "itens", "duracao", "cesto"], "Cesto", "", 0.5); num(l, ["CORRE", "itens", "duracao", "dobro"], "Estrela", "", 0.5); num(l, ["CORRE", "itens", "duracao", "nuvem"], "Nuvem", "", 0.5); el.appendChild(l);
  num(el, ["CORRE", "itens", "porNivel"], "Segundos a mais por melhoria comprada na loja", "", 0.5);
  el.appendChild(h(`<h4>Na pista</h4>`));
  intervalo(el, ["CORRE", "itens", "poderCada"], "Distância entre itens especiais", "metros"); intervalo(el, ["CORRE", "itens", "fichaCada"], "Distância entre fichas do Atlas", "metros"); intervalo(el, ["CORRE", "itens", "letraCada"], "Distância entre letras da palavra do dia", "metros");
  deslizar(el, ["CORRE", "itens", "chanceBoia"], "Chance de aparecer boia em cada fileira", 0, 15, 0.5, " %");
  el.appendChild(h(`<h4>Preços (goiabas)</h4>`));
  const l2 = h(`<div class="ed-linha"></div>`); num(l2, ["CORRE", "itens", "precoBoia"], "Boia", "", 10); num(l2, ["CORRE", "itens", "continuar"], "Continuar (dobra a cada vez)", "", 10); num(l2, ["CORRE", "itens", "bonusPalavra"], "Prêmio da palavra do dia", "", 10); el.appendChild(l2);
  const l3 = h(`<div class="ed-campo"><label>Melhorias na loja <em>preço de cada nível</em></label><div class="ed-linha"></div></div>`); K().itens.precosLoja.forEach((_, i) => num(l3.querySelector(".ed-linha"), ["CORRE", "itens", "precosLoja", i], `Nível ${i + 1}`, "", 10)); el.appendChild(l3);
}

/* ---------------------------------------------------------------- prévia (celular ou PC) */
let prevT = 0; const PV = { obst: null, painel: null, inicio: null };
function montarPrevia() {
  $("#pv-fase").onchange = () => previaCom({}); $("#pv-disp").onchange = recarregarPrevia; $("#pv-atu").onclick = recarregarPrevia; $("#pv-imortal").onchange = recarregarPrevia;
  $("#pv-aba").onclick = async () => { await salvarAgora(); open(urlPrevia(), "_blank"); };
  addEventListener("resize", ajustarPrevia); recarregarPrevia();
}
function urlPrevia() {
  const v = $("#pv-fase").value, K_ = K(), ini = PV.inicio != null ? PV.inicio : v === "rj" ? K_.ritmo.distRJ + 20 : v === "brasil" ? K_.ritmo.distBrasil + 20 : 0;
  let u = `index.html?previa=1&teste=1${EDC.local() ? "&local=1" : ""}${$("#pv-disp").value !== "pc" ? "&toque=1" : ""}`;
  if (v !== "menu" || PV.obst || PV.painel != null || PV.inicio != null) u += `&auto=1&inicio=${Math.round(ini)}`;
  if ($("#pv-imortal").checked) u += "&imortal=1"; if (PV.obst) u += "&obst=" + encodeURIComponent(PV.obst); if (PV.painel != null) u += "&painel=" + PV.painel;
  return u;
}
function agendarPrevia() { clearTimeout(prevT); prevT = setTimeout(recarregarPrevia, 3000); }
function recarregarPrevia() {
  try { localStorage.setItem("atlasmacacu_previa_" + JOGO, JSON.stringify(montarPacote())); } catch {}
  const tt = $("#pv-teste"); if (PV.obst || PV.painel != null) { const n = PV.obst ? (K().obstaculos.find(o => o.id === PV.obst) || {}).nome : ((K().paineis.lista[PV.painel] || {}).titulo); tt.innerHTML = `<span class="pv-tag">Testando: ${esc(n || "")} <button id="pv-sair">×</button></span>`; tt.querySelector("#pv-sair").onclick = () => previaCom({}); } else tt.innerHTML = "";
  const f = $("#pv-if"); f.src = urlPrevia() + "&t=" + Date.now(); ajustarPrevia();
}
function ajustarPrevia() {
  const [w, h2] = { celv: [390, 844], pc: [1280, 720] }[$("#pv-disp").value], palco = $("#ed-prev .palco"), m = $("#ed-prev .moldura"), f = $("#pv-if");
  const k = Math.min((palco.clientWidth - 30) / (w + 20), (palco.clientHeight - 30) / (h2 + 20), 1);
  f.style.width = w + "px"; f.style.height = h2 + "px"; f.style.transform = `scale(${k})`; m.style.width = w * k + 20 + "px"; m.style.height = h2 * k + 20 + "px"; m.classList.toggle("pc", w > 1000);
}
function resumo(E) {
  const n = (E.raiz || []).length; if (!n) return ["Nenhuma alteração em relação ao jogo original."];
  const NOME = { perguntas: "Perguntas do Atlas", macacu: "Fases de Cachoeiras de Macacu", brasil: "Estados do Brasil", obstaculos: "Obstáculos", padroes: "Tipos de fileira", paineis: "Placas informativas", placas: "Placas das localidades", cenario: "Cenário", fichas: "Fichas do Atlas", palavras: "Palavras do dia", textos: "Textos", ritmo: "Ritmo", temas: "Paisagens", itens: "Itens e loja" };
  const g = {}; for (const [c] of E.raiz) { const k = NOME[c[1]] || c[1]; g[k] = (g[k] || 0) + 1; } return Object.entries(g).map(([k, v]) => `${k} (${v} alteração${v > 1 ? "ões" : ""})`);
}
window.__editorC = { get TRAB() { return TRAB; }, montarPacote, salvarAgora, abrir, desfazer, refazer, previaCom };

/* ---------------------------------------------------------------- campos */
function h(html) { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; }
function txt(el, cam, rot, longo, dica = "") {
  const v = pegar(cam) ?? ""; const d = h(`<div class="ed-campo"><label>${esc(rot)}${dica ? `<em>${esc(dica)}</em>` : ""}</label>${longo ? `<textarea rows="${Math.min(9, 2 + Math.ceil(String(v).length / 60))}"></textarea>` : `<input type="text">`}</div>`);
  const i = d.querySelector("input,textarea"); i.value = v; i.oninput = () => editar(cam, i.value); i.onblur = fecharCampo; el.appendChild(d); return d;
}
function num(el, cam, rot, dica = "", passo = "any") { const v = pegar(cam); const d = h(`<div class="ed-campo"><label>${esc(rot)}${dica ? `<em>${esc(dica)}</em>` : ""}</label><input type="number" step="${passo}"></div>`); const i = d.querySelector("input"); i.value = v ?? ""; i.oninput = () => { if (i.value !== "") editar(cam, +i.value); }; i.onblur = fecharCampo; el.appendChild(d); return d; }
function cor(el, cam, rot) { const d = h(`<span title="${esc(rot)}"><input type="color"></span>`); const i = d.querySelector("input"); i.value = pegar(cam); i.onchange = () => { acao(() => definir(cam, i.value)); }; el.appendChild(d); return d; }
function foto(el, cam, rot) {
  const v = pegar(cam) || ""; const d = h(`<div class="ed-campo"><label>${esc(rot)}</label><div class="ed-foto"><img alt=""><div><button>Trocar imagem</button><br><small>${esc(v.startsWith("asset:") ? "imagem enviada pelo editor" : v)}</small></div></div></div>`);
  EDC.img(d.querySelector("img"), v);
  d.querySelector("button").onclick = () => escolherArquivo("image/*", async f => { const id = await enviarImagem(f, 1600); acao(() => definir(cam, "asset:" + id)); redesenhar(); });
  el.appendChild(d);
}
function lista(el, cam, rotItem, render, novo) {
  const arr = pegar(cam);
  arr.forEach((_, i) => {
    const box = h(`<div class="ed-pergunta"><div class="ed-linha"><b style="flex:1">${esc(rotItem)} ${i + 1}</b><button title="Subir">↑</button><button title="Descer">↓</button><button title="Duplicar">⧉</button><button class="perigo" title="Excluir">×</button></div></div>`);
    const [sb, ds, dp, dl] = box.querySelectorAll("button");
    sb.onclick = () => i > 0 && (acao(() => { const a = pegar(cam); a.splice(i - 1, 0, a.splice(i, 1)[0]); }), redesenhar());
    ds.onclick = () => i < arr.length - 1 && (acao(() => { const a = pegar(cam); a.splice(i + 1, 0, a.splice(i, 1)[0]); }), redesenhar());
    dp.onclick = () => { acao(() => { const a = pegar(cam); a.splice(i + 1, 0, clone(a[i])); }); redesenhar(); };
    dl.onclick = async () => { if (await confirmar(`Excluir ${rotItem.toLowerCase()} ${i + 1}?`, "Excluir")) { acao(() => pegar(cam).splice(i, 1)); redesenhar(); } };
    render(box, [...cam, i]); el.appendChild(box);
  });
  const add = h(`<p><button>+ Adicionar ${esc(rotItem.toLowerCase())}</button></p>`); add.querySelector("button").onclick = () => { acao(() => pegar(cam).push(novo())); redesenhar(); }; el.appendChild(add);
}
async function formHistorico(el) {
  el.innerHTML = `<h2>Histórico e publicação</h2><p class="ed-linha"><button id="h-salvar">💾 Salvar versão agora</button></p><div id="h-pub" class="ed-caixa">Carregando…</div><div id="h-lista"></div><p class="fraco">Até 40 versões ficam guardadas; as mais antigas são apagadas. Pedidos pendentes e a versão publicada nunca são apagados. Rascunhos e versões não vão para o jogo.</p>`;
  el.querySelector("#h-salvar").onclick = async () => { const n = await perguntar("Descreva esta versão (opcional):", "", "Salvar"); if (n == null) return; await salvarAgora(); await back.salvarVersao(montarPacote(), n || "Versão manual"); toast("Versão salva"); redesenhar(); };
  try {
    const [pub, l] = await Promise.all([back.infoPublicado(), back.listarVersoes()]); const ph = el.querySelector("#h-pub"); if (!ph) return;
    ph.innerHTML = pub ? `<b>No jogo agora:</b> versão de ${quandoTxt(pub.quando)} por ${esc(pub.autor)} · ${kb(pub.tam || 0)}${aprovador() ? `<br><button class="perigo" id="h-desp">Tirar edições do jogo (voltar ao original)</button>` : ""}` : "<b>No jogo agora:</b> versão original (nada publicado pelo editor).";
    const dp = ph.querySelector("#h-desp"); if (dp) dp.onclick = async () => { if (await confirmar("O jogo voltará a ficar como nos arquivos originais. Continuar?", "Tirar do jogo")) { await back.despublicar(); redesenhar(); } };
    el.querySelector("#h-lista").innerHTML = l.map(v => `<div class="ed-caixa" data-v="${esc(v.id)}"><div class="ed-linha"><span><b>${quandoTxt(v.quando)}</b> · ${esc(v.autor || "")}</span>${pub && pub.versao === v.id ? `<span class="ed-tag pub">no jogo</span>` : v.pedido === "pendente" ? `<span class="ed-tag pend">aguardando aprovação</span>` : v.pedido === "recusado" ? `<span class="ed-tag rec">recusada</span>` : v.pedido === "aprovado" ? `<span class="ed-tag">já publicada</span>` : ""}</div><small>${esc(v.nota || "")}${v.motivo ? " · motivo: " + esc(v.motivo) : ""}</small>
      <div class="ed-linha" style="margin-top:4px"><button data-a="ver">Resumo</button><button data-a="rest">Restaurar no rascunho</button>${aprovador() && v.pedido === "pendente" ? `<button class="ok" data-a="apr">Aprovar e publicar</button><button class="perigo" data-a="rec">Recusar</button>` : ""}${aprovador() && v.pedido !== "pendente" && !(pub && pub.versao === v.id) ? `<button data-a="apr">Publicar esta</button>` : ""}</div></div>`).join("") || "<small>Nenhuma versão ainda.</small>";
    el.querySelector("#h-lista").onclick = async e => {
      const b = e.target.closest("[data-a]"); if (!b) return; const id = b.closest("[data-v]").dataset.v, a = b.dataset.a;
      if (a === "ver") { const E = await back.lerVersao(id); modal(`<h3>Resumo</h3><ul>${resumo(E || {}).map(x => `<li>${esc(x)}</li>`).join("")}</ul><div class="acoes"><button>Fechar</button></div>`, c => c.querySelector("button").onclick = fecharModal); }
      if (a === "rest") { if (!(await confirmar("Substituir o rascunho atual por esta versão? (o atual fica salvo no histórico antes)", "Restaurar"))) return; await salvarAgora(); await back.salvarVersao(montarPacote(), "Antes de restaurar outra versão"); await back.salvarRascunho(await back.lerVersao(id)); try { localStorage.removeItem("atlasmacacu_ed_backup_" + JOGO); } catch {} pendente = false; location.reload(); }
      if (a === "apr") { const E = await back.lerVersao(id); if (!(await confirmar(`<b>Publicar no jogo?</b> Os jogadores verão:<ul>${resumo(E || {}).map(x => `<li>${esc(x)}</li>`).join("")}</ul>`, "Publicar"))) return; await back.aprovar(id); toast("Publicado no jogo ✓", 4); redesenhar(); }
      if (a === "rec") { const m = await perguntar("Motivo da recusa:", "", "Recusar"); if (m == null) return; await back.recusar(id, m); redesenhar(); }
    };
  } catch (e) { el.querySelector("#h-lista").innerHTML = "<small>Erro: " + esc(e.message) + "</small>"; }
}
async function pedir() {
  await salvarAgora(); const E = montarPacote();
  modal(`<h3>Enviar para aprovação</h3><p>A conta <b>atlasmacacu@gmail.com</b> revisa e, se aprovar, as mudanças entram no jogo.</p><ul>${resumo(E).map(x => `<li>${esc(x)}</li>`).join("")}</ul><label>O que mudou?</label><textarea id="p-nota" rows="3"></textarea><div class="acoes"><button data-n>Cancelar</button><button class="pri" data-s>Enviar pedido</button></div>`, c => {
    c.querySelector("[data-n]").onclick = fecharModal; c.querySelector("[data-s]").onclick = async () => { const n = c.querySelector("#p-nota").value; fecharModal(); try { await back.pedirPublicacao(E, n); toast("Pedido enviado ✓", 4); } catch (e) { toast("Erro: " + e.message, 5); } }; });
}
async function publicar() {
  await salvarAgora(); const E = montarPacote();
  modal(`<h3>Publicar no jogo</h3><p>Os jogadores verão estas mudanças ao abrir o jogo (${kb(JSON.stringify(E).length)}).</p><ul>${resumo(E).map(x => `<li>${esc(x)}</li>`).join("")}</ul><label>Descrição</label><textarea id="p-nota" rows="2"></textarea><div class="acoes"><button data-n>Cancelar</button><button class="pri" data-s>Publicar agora</button></div>`, c => {
    c.querySelector("[data-n]").onclick = fecharModal; c.querySelector("[data-s]").onclick = async () => { const n = c.querySelector("#p-nota").value; fecharModal(); try { await back.publicar(E, n); toast("Publicado no jogo ✓", 4); } catch (e) { toast("Erro: " + e.message, 5); } }; });
}
async function formEquipe(el) {
  el.innerHTML = `<h2>Equipe</h2><p>Donos: <b>joaogaspar1409@gmail.com</b> e <b>atlasmacacu@gmail.com</b>. Só <b>atlasmacacu@gmail.com</b> aprova o que vai para os jogos. A lista vale para todos os editores dos jogos.</p><div id="q-lista">Carregando…</div>
    <h4>Adicionar pessoa</h4><input type="email" id="q-email" placeholder="email@gmail.com"><div class="ed-linha" style="margin-top:6px"><select id="q-papel"><option value="editar">Pode editar</option><option value="publicar">Pode editar e enviar para aprovação</option></select><button class="pri" id="q-add">Adicionar</button></div>`;
  let p = {}; const salvar = () => back.salvarEquipe(p).then(() => toast("Equipe atualizada")).catch(e => toast("Erro: " + e.message, 4));
  const des = () => { el.querySelector("#q-lista").innerHTML = `<div class="ed-lista">${Object.entries(p).map(([e, v]) => `<div class="it"><span>${esc(e)}</span><select data-e="${esc(e)}"><option value="editar"${v === "editar" ? " selected" : ""}>edita</option><option value="publicar"${v === "publicar" ? " selected" : ""}>edita e envia</option></select><button data-x="${esc(e)}">×</button></div>`).join("") || "<small>Ninguém além dos donos.</small>"}</div>`;
    el.querySelectorAll("[data-e]").forEach(s => s.onchange = () => { p[s.dataset.e] = s.value; salvar(); }); el.querySelectorAll("[data-x]").forEach(b => b.onclick = () => { delete p[b.dataset.x]; salvar(); des(); }); };
  try { p = await back.lerEquipe(); des(); } catch (e) { el.querySelector("#q-lista").textContent = "Erro: " + e.message; }
  el.querySelector("#q-add").onclick = () => { const e = el.querySelector("#q-email").value.trim().toLowerCase(); if (!/^[^@\s]+@[^@\s]+\.\w+$/.test(e)) return toast("E-mail inválido"); p[e] = el.querySelector("#q-papel").value; salvar(); des(); };
}

function escolherArquivo(aceita, fn) { const i = document.createElement("input"); i.type = "file"; i.accept = aceita; i.onchange = () => { const f = i.files[0]; if (f) fn(f).catch(e => toast("Erro: " + e.message, 4)); }; i.click(); }
async function enviarImagem(f, max) {
  if (!/^image\//.test(f.type)) throw new Error("escolha uma imagem"); toast("Enviando imagem…", 10);
  const bmp = await createImageBitmap(f), k = Math.min(1, max / Math.max(bmp.width, bmp.height)), cv = document.createElement("canvas");
  cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k); cv.getContext("2d").drawImage(bmp, 0, 0, cv.width, cv.height);
  let b = await new Promise(r => cv.toBlob(r, "image/webp", 0.85)); if (!b || b.type !== "image/webp") b = await new Promise(r => cv.toBlob(r, "image/jpeg", 0.85));
  const id = await back.enviarAsset(b, f.name.replace(/\.\w+$/, "") + (b.type === "image/webp" ? ".webp" : ".jpg")); toast("Imagem enviada"); return id;
}

