// ===== EDITOR DA EXPEDIÇÃO MACACU =====
// Abre em editor.html (ou index.html?editor=1). Só entra quem fizer login com uma conta Google autorizada.
// Tudo o que se altera aqui vai para um RASCUNHO salvo automaticamente. O jogo só muda quando um pedido de
// publicação é aprovado pela conta atlasmacacu@gmail.com.
import * as Nuvem from "./edicao-nuvem.js?v=1";
const JOGO = "expedicao", EDC = window.EDICAO, clone = EDC.clone;
const params = new URLSearchParams(location.search);
const CAP = (() => { const c = +(params.get("cap") || localStorage.getItem("expedicao_cap") || 1); return c >= 1 && c <= 5 ? c : 1; })();
try { localStorage.setItem("expedicao_cap", CAP); } catch {}
const NOMES_CAP = { 1: "1 · Águas (Hidrosfera)", 2: "2 · Atmosfera", 3: "3 · Litosfera", 4: "4 · Pirosfera", 5: "5 · Biosfera" };

/* ================================================================ interface básica */
document.head.insertAdjacentHTML("beforeend", `<link rel="stylesheet" href="css/editor.css?v=1"><meta name="robots" content="noindex,nofollow">`);
document.title = "Editor · Expedição Macacu";
const raiz = document.createElement("div"); raiz.id = "ed"; document.body.appendChild(raiz);
raiz.innerHTML = `
<div id="ed-login" class="ed-tela"><div class="ed-cartao"><h2>Editor da Expedição Macacu</h2>
  <p class="fraco">Área restrita à equipe do Atlas Macacu.</p><p id="ed-login-msg">Conectando…</p>
  <button id="ed-entrar" class="pri g" style="display:none"><b>G</b> Entrar com Google</button>
  <p><button id="ed-sair0" style="display:none">Trocar de conta</button></p></div></div>
<div id="ed-carga" class="ed-tela" style="display:none"><div class="ed-cartao"><h2>Abrindo o mapa…</h2><p id="ed-carga-txt">Carregando o rascunho</p></div></div>
<div id="ed-app" style="display:none">
  <header id="ed-topo">
    <span class="marca">Editor <i>·</i> <span>Expedição Macacu</span></span>
    <select id="ed-cap" title="Capítulo em edição">${[1, 2, 3, 4, 5].map(n => `<option value="${n}"${n === CAP ? " selected" : ""}>Capítulo ${NOMES_CAP[n]}</option>`).join("")}</select>
    <span id="ed-status">Salvo</span>
    <button id="ed-desfazer" title="Desfazer (Ctrl+Z)">↶</button><button id="ed-refazer" title="Refazer (Ctrl+Y)">↷</button>
    <span class="esp"></span>
    <button id="ed-testar" title="Jogar com o rascunho (não afeta o jogo publicado)">▶ Testar</button>
    <button id="ed-publicar" class="pri">Enviar para aprovação</button>
    <span id="ed-usuario"></span>
  </header>
  <nav id="ed-ferr"></nav>
  <aside id="ed-painel"><div id="ed-ph"><b id="ed-pt">Ferramenta</b><button id="ed-pmin" title="Recolher">–</button></div><div id="ed-pc"></div></aside>
  <div id="ed-dica"><span id="ed-coord"></span><span id="ed-dica-txt"></span></div>
  <div id="ed-aviso"></div><div id="ed-tip"></div><div id="ed-pincel"></div>
</div>
<div id="ed-modal"><div class="ed-cartao" id="ed-modal-c"></div></div><div id="ed-toast"></div>`;
const $ = s => raiz.querySelector(s);
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const hex = n => "#" + (n >>> 0).toString(16).padStart(6, "0").slice(-6);
const deHex = s => parseInt(String(s).replace("#", ""), 16);
const quandoTxt = ms => new Date(ms).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
const kb = n => n > 1048576 ? (n / 1048576).toFixed(1).replace(".", ",") + " MB" : Math.max(1, Math.round(n / 1024)) + " KB";
let toastT = 0;
function toast(t, s = 2.5) { const el = $("#ed-toast"); el.textContent = t; el.classList.add("vis"); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("vis"), s * 1000); }
function modal(html, ao) { $("#ed-modal-c").innerHTML = html; $("#ed-modal").classList.add("vis"); if (ao) ao($("#ed-modal-c")); }
function fecharModal() { $("#ed-modal").classList.remove("vis"); $("#ed-modal-c").innerHTML = ""; }
$("#ed-modal").addEventListener("pointerdown", e => { if (e.target.id === "ed-modal") fecharModal(); });
function confirmar(txt, sim = "Confirmar") { return new Promise(r => modal(`<p>${txt}</p><div class="acoes"><button data-n>Cancelar</button><button class="pri" data-s>${esc(sim)}</button></div>`, c => { c.querySelector("[data-n]").onclick = () => { fecharModal(); r(false); }; c.querySelector("[data-s]").onclick = () => { fecharModal(); r(true); }; })); }
function perguntar(txt, valor = "", sim = "OK") { return new Promise(r => modal(`<p>${txt}</p><textarea id="ed-perg" rows="3">${esc(valor)}</textarea><div class="acoes"><button data-n>Cancelar</button><button class="pri" data-s>${esc(sim)}</button></div>`, c => { c.querySelector("[data-n]").onclick = () => { fecharModal(); r(null); }; c.querySelector("[data-s]").onclick = () => { const v = c.querySelector("#ed-perg").value; fecharModal(); r(v); }; setTimeout(() => c.querySelector("#ed-perg").focus(), 30); })); }

/* ================================================================ login e permissões */
let back = null, papel = null, M = null, X3 = null;   // M = motor do jogo; X3 = extras 3D (modelos/texturas)
const ORIG = { fases: {} }, TRAB = { fases: {} };       // fases originais (dos arquivos) e de trabalho (com as edições)
for (const n of [1, 2, 3, 4, 5]) { const F = window[EDC.FASES[n]]; if (F) ORIG.fases[n] = clone(F); }
const EST = { estilo: {}, modelos: [], subst: {}, hud: {} };
let iniciado = false;
(async () => {
  try { back = await Nuvem.iniciar(JOGO); }
  catch (e) { $("#ed-login-msg").textContent = "Não foi possível conectar ao Firebase: " + e.message; return; }
  $("#ed-entrar").onclick = async () => { $("#ed-login-msg").textContent = "Abrindo a janela do Google…"; try { await back.entrar(); } catch (e) { $("#ed-login-msg").textContent = "Login cancelado ou bloqueado (" + (e.code || e.message) + "). Tente de novo."; } };
  $("#ed-sair0").onclick = () => back.sair();
  back.aoMudarLogin(async u => {
    if (iniciado) { if (!u) location.reload(); return; }
    if (!u) { $("#ed-login-msg").textContent = "Entre com uma conta Google autorizada pela equipe."; $("#ed-entrar").style.display = ""; $("#ed-sair0").style.display = "none"; return; }
    $("#ed-entrar").style.display = "none"; $("#ed-login-msg").textContent = "Verificando permissão de " + u.email + "…";
    papel = await back.papel();
    if (!papel) { $("#ed-login-msg").innerHTML = `A conta <b>${esc(u.email)}</b> não tem permissão para editar.<br><small>Peça a um responsável pelo Atlas para incluir seu e-mail na equipe.</small>`; $("#ed-sair0").style.display = ""; return; }
    iniciado = true; iniciar().catch(e => { console.error(e); $("#ed-carga-txt").textContent = "Erro ao abrir o editor: " + e.message; });
  });
})();

const podePublicar = () => papel === "dono" || papel === "publicar";
const aprovador = () => back && back.aprovador();

/* ================================================================ abertura */
let ultimoTxt = "", ultimoSalvo = 0, versaoT = 0;
async function iniciar() {
  $("#ed-login").style.display = "none"; $("#ed-carga").style.display = "";
  let E = null, origem = "vazio";
  try { const r = await back.lerRascunho(); if (r) { E = r.E; ultimoSalvo = r.quando || 0; origem = "rascunho"; } } catch (e) { console.warn(e); }
  if (!E) { try { E = await back.lerPublicado(); if (E) origem = "publicado"; } catch {} }
  // cópia de segurança deste computador (se a internet caiu antes de salvar)
  try { const bk = JSON.parse(localStorage.getItem("atlasmacacu_ed_backup_" + JOGO) || "null"); if (bk && bk.quando > ultimoSalvo + 2000 && !EDC.igual(bk.E, E)) { E = bk.E; origem = "backup"; } } catch {}
  E = E || {};
  for (const n of [1, 2, 3, 4, 5]) { TRAB.fases[n] = clone(ORIG.fases[n] || {}); EDC.aplicarOps(TRAB.fases[n], (E.fases || {})[n]); }
  EDC.aplicarFases(E);
  EST.estilo = clone(E.estilo || {}); EST.modelos = clone(E.modelos || []); EST.subst = clone(E.subst || {}); EST.hud = clone(E.hud || {});
  window.EDICAO_ATUAL = E;
  $("#ed-carga-txt").textContent = "Montando o mapa 3D (pode levar alguns segundos)…";
  const pronto = new Promise(r => window.__motorPronto = r);
  await import("./jogo.js?v=43");
  M = await pronto;
  X3 = await import("./edicao3d.js?v=1");
  ultimoTxt = JSON.stringify(montarPacote());
  if (origem === "backup") { ultimoTxt = ""; agendarSalvar(); }
  await X3.aplicarTexturas(M, EST.estilo.tex || {}).catch(e => console.warn(e));
  await X3.aplicarSubst(M, EST.subst).catch(e => console.warn(e));
  await X3.aplicarModelos(M, EST.modelos).catch(e => console.warn(e));
  $("#ed-carga").style.display = "none"; $("#ed-app").style.display = "";
  montarInterface();
  const ini = TRAB.fases[CAP].inicio || [500, 500]; CAM.x = ini[0]; CAM.z = ini[1];
  M.povoar(CAM.x, CAM.z); CAM.ultPov = { x: CAM.x, z: CAM.z };
  window.__editorQuadro = quadro;
  criarPinos();
  if (origem === "backup") toast("Recuperei alterações guardadas neste computador.", 4);
  back.ouvirRascunho(info => { if (info.sessao !== back.sessao && info.quando > ultimoSalvo + 1500) avisar(`⚠ <b>${esc(info.autor)}</b> salvou mudanças no rascunho às ${quandoTxt(info.quando)}. Para não sobrescrever, recarregue antes de continuar. <button id="ed-rec">Recarregar</button>`, a => a.querySelector("#ed-rec").onclick = () => location.reload()); });
  if (aprovador()) back.listarVersoes().then(l => { const p = l.filter(v => v.pedido === "pendente").length; if (p) avisar(`Há <b>${p}</b> pedido(s) de publicação aguardando sua aprovação. <button id="ed-verped">Ver</button>`, a => a.querySelector("#ed-verped").onclick = () => { fecharAviso(); escolherFerramenta("historico"); }); }).catch(() => {});
}
function avisar(html, ao) { const a = $("#ed-aviso"); a.innerHTML = html + ` <button id="ed-avx" title="Fechar">×</button>`; a.classList.add("vis"); a.querySelector("#ed-avx").onclick = fecharAviso; if (ao) ao(a); }
function fecharAviso() { $("#ed-aviso").classList.remove("vis"); }

/* ================================================================ pacote de edição (diferença em relação aos arquivos) */
function montarPacote() {
  const E = { v: 1, jogo: JOGO };
  const fases = {}; for (const n of [1, 2, 3, 4, 5]) { if (!ORIG.fases[n]) continue; const ops = EDC.diferenca(ORIG.fases[n], TRAB.fases[n]); if (ops.length) fases[n] = ops; }
  if (Object.keys(fases).length) E.fases = fases;
  if (M) {
    const DO = window.__dadosOriginais, D = M.D;
    const c = EDC.difListaRapida(DO.casas, D.casas, EDC.chavePonto); if (c) E.casas = c;
    const a = EDC.difListaRapida(DO.arv, D.arv, EDC.chavePonto); if (a) E.arv = a;
    const r = EDC.difListaRapida(DO.ruas, D.ruas, EDC.chaveRua); if (r) E.ruas = r;
    const l = EDC.diferenca(DO.locs, D.locs, ["locs"]); if (l.length) E.dados = l;
    const A0 = window.__aguaOriginal, A = M.AGF, ag = []; for (let i = 0; i < A.length; i++) if (A[i] !== A0[i]) ag.push(i, A[i]); if (ag.length) E.agua = ag;
  } else { const E0 = window.EDICAO_ATUAL || {}; for (const k of ["casas", "arv", "ruas", "dados", "agua"]) if (E0[k]) E[k] = E0[k]; }
  const est = limparVazios(clone(EST.estilo)); if (est && Object.keys(est).length) E.estilo = est;
  if (EST.modelos.length) E.modelos = clone(EST.modelos);
  if (EST.subst.arvore || EST.subst.casa) E.subst = clone(EST.subst);
  const hud = limparVazios(clone(EST.hud)); if (hud && Object.keys(hud).length) E.hud = hud;
  return E;
}
function limparVazios(o) { if (o && typeof o === "object" && !Array.isArray(o)) { for (const k of Object.keys(o)) { o[k] = limparVazios(o[k]); if (o[k] == null || (typeof o[k] === "object" && !Array.isArray(o[k]) && !Object.keys(o[k]).length)) delete o[k]; } } return o; }
function resumo(E) {
  const l = [];
  for (const n in E.fases || {}) l.push(`Capítulo ${n}: ${E.fases[n].length} alteração(ões) em textos/pontos`);
  const ls = (d, nome) => d && l.push(`${nome}: +${d.add.length} / −${d.rem.length}`);
  ls(E.casas, "Casas"); ls(E.arv, "Árvores"); ls(E.ruas, "Ruas");
  if (E.dados) l.push(`Placas de localidades: ${E.dados.length} alteração(ões)`);
  if (E.agua) l.push(`Rios: ${E.agua.length / 2} célula(s) de água alteradas`);
  if (E.hud) l.push("Tela do jogo: " + ["celular", "pc"].filter(p => E.hud[p] && Object.keys(E.hud[p]).length).map(p => `${Object.keys(E.hud[p]).length} elemento(s) no ${p === "pc" ? "computador" : "celular"}`).join(" e "));
  if (E.estilo) l.push("Cores e texturas personalizadas"); if (E.modelos) l.push(`Modelos 3D colocados: ${E.modelos.length}`);
  if (E.subst) l.push("Modelo 3D substituindo " + [E.subst.arvore && "árvores", E.subst.casa && "casas"].filter(Boolean).join(" e "));
  return l.length ? l : ["Nenhuma alteração em relação ao jogo original."];
}

/* ================================================================ salvamento automático */
let salvarT = 0, salvando = false, pendente = false;
function status(txt, cls = "") { const s = $("#ed-status"); s.textContent = txt; s.className = cls; }
function alterado() { pendente = true; status("Alterado…", "salvando"); agendarSalvar(); }
function agendarSalvar(ms = 2200) { clearTimeout(salvarT); salvarT = setTimeout(salvarAgora, ms); }
async function salvarAgora() {
  clearTimeout(salvarT); if (salvando) { agendarSalvar(800); return; }
  const E = montarPacote(), txt = JSON.stringify(E);
  try { localStorage.setItem("atlasmacacu_ed_backup_" + JOGO, JSON.stringify({ quando: Date.now(), E })); } catch {}
  if (txt === ultimoTxt) { pendente = false; status("Salvo"); return; }
  salvando = true; status("Salvando…", "salvando");
  try {
    await back.salvarRascunho(E); ultimoTxt = txt; ultimoSalvo = Date.now(); pendente = false;
    status("Salvo às " + new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }));
    if (Date.now() - versaoT > 20 * 60000) { versaoT = Date.now(); back.salvarVersao(E, "Automático").catch(() => {}); }
  } catch (e) { console.warn(e); status("Sem conexão: guardado neste computador", "erro"); agendarSalvar(15000); }
  finally { salvando = false; }
}
addEventListener("beforeunload", e => { if (pendente || salvando) { salvarAgora(); e.preventDefault(); e.returnValue = ""; } });
setInterval(() => { if (pendente) salvarAgora(); }, 30000);

/* ================================================================ desfazer / refazer */
const PILHA = [], REFAZ = [];
const DOM = {
  casas: { snap: () => M.D.casas.slice(), rest: s => { trocar(M.D.casas, s); repovoar(); } },
  arv: { snap: () => M.D.arv.slice(), rest: s => { trocar(M.D.arv, s); repovoar(); } },
  ruas: { snap: () => M.D.ruas.slice(), rest: s => { trocar(M.D.ruas, s); M.refazerRuas(); GRADE_RUAS = null; atualizarSelecaoVisual(); } },
  locs: { snap: () => clone(M.D.locs), rest: s => { trocar(M.D.locs, s); moverPlacas(); } },
  fase: { snap: () => clone(TRAB.fases[CAP]), rest: s => { TRAB.fases[CAP] = s; espelharFase(); criarPinos(); redesenharPainel(); } },
  estilo: { snap: () => clone(EST.estilo), rest: s => { EST.estilo = s; aplicarEstiloVivo(true); redesenharPainel(); } },
  modelos: { snap: () => clone(EST.modelos), rest: s => { EST.modelos = s; recriarModelos(); redesenharPainel(); } },
  hud: { snap: () => clone(EST.hud), rest: s => { EST.hud = s; if (ESTUDIO) ESTUDIO.atualizar(); else redesenharPainel(); } },
  subst: { snap: () => clone(EST.subst), rest: s => { EST.subst = s; X3.aplicarSubst(M, EST.subst).then(repovoar); redesenharPainel(); } }
};
function trocar(arr, novo) { arr.length = 0; for (let i = 0; i < novo.length; i++) arr.push(novo[i]); }
function iniciarAcao(doms) { const antes = doms.map(d => [d, DOM[d].snap()]); return () => { const depois = doms.map(d => [d, DOM[d].snap()]); empilhar({ desfazer: () => antes.forEach(([d, s]) => DOM[d].rest(typeof s === "object" ? clone2(s) : s)), refazer: () => depois.forEach(([d, s]) => DOM[d].rest(clone2(s))) }); }; }
const clone2 = s => Array.isArray(s) ? s.slice() : clone(s);   // listas de casas/árvores: cópia rasa (os itens nunca são alterados no lugar)
function acao(doms, fn) { const fim = iniciarAcao(doms); fn(); fim(); }
function empilhar(e) { PILHA.push(e); if (PILHA.length > 60) PILHA.shift(); REFAZ.length = 0; alterado(); atualizarBotoesDesfazer(); }
function desfazer() { const e = PILHA.pop(); if (!e) return; e.desfazer(); REFAZ.push(e); alterado(); atualizarBotoesDesfazer(); toast("Desfeito"); }
function refazer() { const e = REFAZ.pop(); if (!e) return; e.refazer(); PILHA.push(e); alterado(); atualizarBotoesDesfazer(); toast("Refeito"); }
function atualizarBotoesDesfazer() { $("#ed-desfazer").disabled = !PILHA.length; $("#ed-refazer").disabled = !REFAZ.length; }

/* ================================================================ câmera livre */
const CAM = { x: 500, z: 500, d: 110, yaw: 0, pitch: 0.95, ultPov: { x: -999, z: -999 } };
const teclas = {};
function posicionarCam() {
  const c = M.cam, y0 = M.chao(CAM.x, CAM.z);
  c.position.set(CAM.x + Math.sin(CAM.yaw) * Math.cos(CAM.pitch) * CAM.d, y0 + Math.sin(CAM.pitch) * CAM.d, CAM.z + Math.cos(CAM.yaw) * Math.cos(CAM.pitch) * CAM.d);
  const cc = M.chao(c.position.x, c.position.z) + 3; if (c.position.y < cc) c.position.y = cc;
  c.lookAt(CAM.x, y0, CAM.z); c.updateMatrixWorld();
  M.cena.fog.near = CAM.d * 2.2; M.cena.fog.far = CAM.d * 2.2 + 500;
}
function repovoar() { M.povoar(CAM.x, CAM.z); CAM.ultPov = { x: CAM.x, z: CAM.z }; }
function quadro(dt) {
  if (document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) for (const k in teclas) teclas[k] = false;
  const v = CAM.d * 0.9 * dt, s = Math.sin(CAM.yaw), c = Math.cos(CAM.yaw); let dx = 0, dz = 0;
  if (teclas.w || teclas.arrowup) dz -= 1; if (teclas.s || teclas.arrowdown) dz += 1; if (teclas.a || teclas.arrowleft) dx -= 1; if (teclas.d || teclas.arrowright) dx += 1;
  if (dx || dz) { CAM.x += (dx * c + dz * s) * v; CAM.z += (-dx * s + dz * c) * v; }
  if (teclas.q) CAM.yaw += dt * 1.4; if (teclas.e) CAM.yaw -= dt * 1.4;
  CAM.x = Math.max(0, Math.min(M.DW, CAM.x)); CAM.z = Math.max(0, Math.min(M.DH, CAM.z));
  posicionarCam();
  if (Math.hypot(CAM.x - CAM.ultPov.x, CAM.z - CAM.ultPov.z) > Math.max(30, CAM.d * 0.4)) repovoar();
  if (M.atualizarHD) M.atualizarHD(CAM.x, CAM.z); if (M.moverSol) M.moverSol(CAM.x, CAM.z);
  for (const l of M.ROT) l.s.visible = Math.hypot(l.x - CAM.x, l.y - CAM.z) < CAM.d * 4;
  atualizarPinos(); atualizarMarcador(dt);
}
function irPara(x, z, d) { CAM.x = x; CAM.z = z; if (d) CAM.d = d; repovoar(); }

/* ---------- ponto do terreno sob o cursor (marcha no raio, sem custo de malha) ---------- */
const ray = () => new M.THREE.Raycaster();
let RC = null;
function raioTela(cx, cy) { const r = M.renderer.domElement.getBoundingClientRect(); RC = RC || ray(); RC.setFromCamera(new M.THREE.Vector2(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1), M.cam); return RC.ray; }
function pontoTerreno(cx, cy) {
  const R = raioTela(cx, cy), o = R.origin, d = R.direction; let t = 0, ant = 0;
  const abaixo = t => { const x = o.x + d.x * t, z = o.z + d.z * t; return o.y + d.y * t <= M.chao(x, z); };
  while (t < 4000) { const p = Math.max(0.4, t * 0.012); ant = t; t += p; if (abaixo(t)) { let a = ant, b = t; for (let i = 0; i < 18; i++) { const m = (a + b) / 2; if (abaixo(m)) b = m; else a = m; } t = b; const x = o.x + d.x * t, z = o.z + d.z * t; return dentro(x, z) ? { x, z, y: M.chao(x, z) } : null; } }
  return null;
}
const dentro = (x, z) => x >= 0 && z >= 0 && x <= M.DW && z <= M.DH;
function pontoPlano(cx, cy, y) { const R = raioTela(cx, cy); if (Math.abs(R.direction.y) < 1e-4) return null; const t = (y - R.origin.y) / R.direction.y; if (t < 0) return null; return { x: R.origin.x + R.direction.x * t, z: R.origin.z + R.direction.z * t }; }
function telaDe(x, y, z) { const v = new M.THREE.Vector3(x, y, z).project(M.cam), r = M.renderer.domElement.getBoundingClientRect(); return v.z > 1 ? null : { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height }; }
const unPorPx = () => 2 * CAM.d * Math.tan(19 * Math.PI / 180) / M.renderer.domElement.clientHeight;

/* ================================================================ pinos: tudo que tem posição nas fases */
const ROTULOS = { cartas: "Cartas", gotas: "Itens principais", falas: "Falas", desafios: "Desafios e perguntas", esgoto: "Esgotos", lixo: "Lixo", nucleos: "Núcleos urbanos", fogo: "Queimadas", divisor: "Divisor de águas", agro: "Agrotóxico", vidas: "Vidas extras", estacoes: "Estações meteorológicas", escolas: "Escolas", sirenes: "Sirenes", mudas: "Mudas", climas: "Climas", amostras: "Amostras", tempo: "Tempo", degraus: "Degraus", trincheiras: "Trincheiras", geossitios: "Geossítios", escarpa: "Escarpa", eras: "Eras", sinais: "Sinais", projetos: "Projetos", quintal: "Quintal", raiox: "Raio-X", surpresa: "Surpresa", inicio: "Início do jogador", heroiPos: "Onde está o herói", nascente: "Nascente", topo: "Topo", margem: "Margem", encontroRios: "Encontro dos rios", item: "Nome do item", litoNomes: "Nomes das rochas", feira: "Feira", trilha: "Trilha", areia: "Areia", encosta: "Encosta", boato: "Boato", capoeira: "Capoeira", fogoMeta: "Meta das queimadas", surpresas: "Surpresas", ajudantes: "Ajudantes", presentes: "Presentes das esferas", flores: "Flor, fruto, semente", teia: "Teia alimentar", mico: "Mico-leão-dourado", invasoras: "Espécies invasoras", ucs: "Unidades de conservação", gente: "Gente da teia", noite: "Noite na mata", boatos: "Caça-boatos", anta: "Escolta da anta", fim: "Textos de conclusão", diarioMeta: "Meta do diário de campo", mudasId: "Desafio das mudas", heroi: "Herói", desafioHeroi: "Desafio que chama o herói", heroiN: "Itens para o herói aparecer", estrada: "Travessia segura", revoada: "Censo das aves", municipio: "Contorno do município", surpresas5: "Surpresas" };
const CORES_PINO = ["#e0782f", "#2f6fa3", "#3c7d3a", "#8e44ad", "#c0392b", "#16a085", "#d4a017", "#5d4037", "#e91e63", "#455a64"];
const rotulo = k => ROTULOS[k] || k;
function tituloDe(o, alt = "") { if (o == null) return alt; if (typeof o !== "object") return String(o).slice(0, 50); const t = o.titulo || o.nome || o.n || o.local || o.pergunta || o.q || o.id || o.txt || o.texto; return t ? String(t).slice(0, 60) : alt; }
const ehPar = v => Array.isArray(v) && v.length >= 2 && v.length <= 4 && typeof v[0] === "number" && typeof v[1] === "number" && v[0] >= 0 && v[0] <= 1010 && v[1] >= 0 && v[1] <= 990;
function coletarPontos(F) {
  const out = [];
  const visitar = (o, cam) => {
    if (Array.isArray(o)) {
      if (ehPar(o) && cam.length) { out.push({ cam, par: true }); return; }
      if (o.length > 10 && o.every(ehPar)) return;   // linhas (trechos de rio, divisor de águas): edite pelo texto
      o.forEach((v, i) => visitar(v, [...cam, i])); return;
    }
    if (!o || typeof o !== "object") return;
    for (const [kx, ky] of [["x", "y"], ["rx", "ry"]]) if (typeof o[kx] === "number" && typeof o[ky] === "number" && o[kx] >= -5 && o[kx] <= 1010) out.push({ cam, kx, ky });
    for (const k of Object.keys(o)) if (!["x", "y", "rx", "ry", "poli", "municipio"].includes(k)) visitar(o[k], [...cam, k]);
  };
  visitar(F, []); return out;
}
const pegarCam = (o, cam) => cam.reduce((a, k) => a == null ? a : a[k], o);
function xyPino(p) { const o = pegarCam(TRAB.fases[CAP], p.cam); if (!o) return null; return p.par ? [o[0], o[1]] : [o[p.kx], o[p.ky]]; }
function tituloPino(p) {
  let t = ""; for (let i = p.cam.length; i >= 0 && !t; i--) { const o = pegarCam(TRAB.fases[CAP], p.cam.slice(0, i)); if (o && typeof o === "object" && !Array.isArray(o)) t = tituloDe(o, ""); }
  const sec = rotulo(p.cam[0]), extra = p.kx === "rx" ? " (ponto de saída)" : "";
  return (t ? `${sec}: ${t}` : `${sec} ${p.cam.slice(1).map(k => typeof k === "number" ? "#" + (k + 1) : k).join(" › ")}`) + extra;
}
let PINOS = [], texPinos = {};
function texPino(cor, sel) {
  const k = cor + (sel ? "s" : ""); if (texPinos[k]) return texPinos[k];
  const cv = document.createElement("canvas"); cv.width = cv.height = 64; const c = cv.getContext("2d");
  c.beginPath(); c.arc(32, 26, sel ? 20 : 15, 0, 7); c.fillStyle = cor; c.fill(); c.lineWidth = 5; c.strokeStyle = sel ? "#fff" : "#1d1d1b"; c.stroke();
  c.beginPath(); c.moveTo(32, 62); c.lineTo(24, 40); c.lineTo(40, 40); c.closePath(); c.fillStyle = "#1d1d1b"; c.fill();
  const t = new M.THREE.CanvasTexture(cv); t.colorSpace = M.THREE.SRGBColorSpace; return texPinos[k] = t;
}
let pinosVisiveis = true;
function criarPinos() {
  for (const p of PINOS) M.cena.remove(p.s); PINOS = [];
  const secs = [...new Set(coletarPontos(TRAB.fases[CAP]).map(p => p.cam[0]))];
  for (const p of coletarPontos(TRAB.fases[CAP])) {
    const cor = CORES_PINO[secs.indexOf(p.cam[0]) % CORES_PINO.length];
    const s = new M.THREE.Sprite(new M.THREE.SpriteMaterial({ map: texPino(cor), depthTest: false, transparent: true, sizeAttenuation: false }));
    s.center.set(0.5, 0.05); s.scale.set(0.036, 0.036, 1); s.renderOrder = 20; M.cena.add(s);
    PINOS.push({ ...p, s, cor });
  }
  atualizarPinos();
}
function atualizarPinos() {
  const vis = pinosVisiveis && ["selecionar", "textos"].includes(FERR);
  for (const p of PINOS) {
    const xy = xyPino(p); if (!xy) { p.s.visible = false; continue; }
    p.s.visible = vis; p.s.position.set(xy[0], M.chao(xy[0], xy[1]) + 0.6, xy[1]);
    const sel = SEL && SEL.tipo === "pino" && SEL.p === p; p.s.material.map = texPino(p.cor, sel); p.s.scale.setScalar(sel ? 0.05 : 0.036);
  }
}
// move também os objetos do jogo que estão no lugar antigo (prévia ao vivo)
function moverFixos(x0, z0, x1, z1) {
  for (const f of M.fixos) if (Math.abs(f.x - x0) < 2.6 && Math.abs(f.z - z0) < 2.6) { f.x += x1 - x0; f.z += z1 - z0; f.obj.position.set(f.x, M.chao(f.x, f.z) + f.dy, f.z); }
}
function definirPino(p, x, z) {
  const o = pegarCam(TRAB.fases[CAP], p.cam); x = Math.round(x * 10) / 10; z = Math.round(z * 10) / 10;
  if (p.par) { o[0] = x; o[1] = z; } else { o[p.kx] = x; o[p.ky] = z; }
  const of = pegarCam(M.F, p.cam); if (of) { if (p.par) { of[0] = x; of[1] = z; } else { of[p.kx] = x; of[p.ky] = z; } }
}
// copia os valores editados para o objeto vivo do jogo, sem apagar o que o jogo criou (sprites etc.)
function mesclarEm(dest, fonte) {
  for (const k of Object.keys(fonte)) {
    const a = dest[k], b = fonte[k];
    if (a && b && typeof a === "object" && typeof b === "object" && Array.isArray(a) === Array.isArray(b) && (!Array.isArray(a) || a.length === b.length)) mesclarEm(a, b);
    else dest[k] = clone(b);
  }
}
let precisaRecarregar = false;
function espelharFase(estrutura) { mesclarEm(M.F, TRAB.fases[CAP]); if (estrutura && !precisaRecarregar) { precisaRecarregar = true; avisar(`Algumas mudanças (itens novos ou excluídos, placas) aparecem por completo depois de <b>atualizar a prévia</b>. <button id="ed-atu">Atualizar prévia</button>`, a => a.querySelector("#ed-atu").onclick = atualizarPrevia); } }
async function atualizarPrevia() { status("Salvando…", "salvando"); await salvarAgora(); location.reload(); }
function moverPlacas() { M.D.locs.forEach((l, i) => { const r = M.ROT[i]; if (!r) return; const dx = l.x - r.x, dz = l.y - r.y; if (dx || dz) { moverFixos(r.x + 3, r.y - 2.5, l.x + 3, l.y - 2.5); r.x = l.x; r.y = l.y; } }); }

/* ================================================================ seleção e marcador */
let SEL = null, marcador = null, linhaSel = null, alcas = [];
function criarMarcador() {
  const cv = document.createElement("canvas"); cv.width = cv.height = 64; const c = cv.getContext("2d");
  c.lineWidth = 6; c.strokeStyle = "#fff"; c.beginPath(); c.arc(32, 32, 26, 0, 7); c.stroke(); c.lineWidth = 3; c.strokeStyle = "#e0782f"; c.beginPath(); c.arc(32, 32, 26, 0, 7); c.stroke();
  const t = new M.THREE.CanvasTexture(cv);
  marcador = new M.THREE.Sprite(new M.THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true, sizeAttenuation: false })); marcador.scale.set(0.05, 0.05, 1); marcador.renderOrder = 19; marcador.visible = false; M.cena.add(marcador);
}
function posSel() {
  if (!SEL) return null;
  if (SEL.tipo === "casa" || SEL.tipo === "arvore") return [SEL.ref[0], SEL.ref[1]];
  if (SEL.tipo === "pino") return xyPino(SEL.p);
  if (SEL.tipo === "modelo") return [SEL.ref.x, SEL.ref.z];
  if (SEL.tipo === "loc") return [SEL.ref.x, SEL.ref.y];
  return null;
}
let marcT = 0;
function atualizarMarcador(dt) {
  marcT += dt; const p = posSel();
  if (p) { marcador.visible = true; marcador.position.set(p[0], M.chao(p[0], p[1]) + 0.4, p[1]); const k = 0.045 + Math.sin(marcT * 5) * 0.006; marcador.scale.set(k, k, 1); } else marcador.visible = false;
}
function selecionar(s) { SEL = s; atualizarSelecaoVisual(); redesenharPainel(); }
function atualizarSelecaoVisual() {
  if (linhaSel) { M.cena.remove(linhaSel); linhaSel.geometry.dispose(); linhaSel = null; }
  for (const a of alcas) M.cena.remove(a); alcas = [];
  if (SEL && SEL.tipo === "rua") {
    if (!M.D.ruas.includes(SEL.ref)) { SEL = null; return; }
    const pts = SEL.ref.p.map(([x, z]) => new M.THREE.Vector3(x, M.chao(x, z) + 0.25, z));
    linhaSel = new M.THREE.Line(new M.THREE.BufferGeometry().setFromPoints(pts), new M.THREE.LineBasicMaterial({ color: 0xff7a1a, depthTest: false })); linhaSel.renderOrder = 18; M.cena.add(linhaSel);
    if (SEL.ref.p.length <= 400) SEL.ref.p.forEach(([x, z], i) => { const s = new M.THREE.Sprite(new M.THREE.SpriteMaterial({ map: texPino("#ffffff"), depthTest: false, sizeAttenuation: false })); s.scale.set(0.022, 0.022, 1); s.center.set(0.5, 0.4); s.position.set(x, M.chao(x, z) + 0.25, z); s.renderOrder = 21; s.userData.i = i; M.cena.add(s); alcas.push(s); });
  }
  if (SEL && SEL.tipo === "modelo" && SEL.obj) { const b = new M.THREE.BoxHelper(SEL.obj, 0xff7a1a); b.material.depthTest = false; b.renderOrder = 18; linhaSel = b; M.cena.add(b); }
}

/* ---------- o que está sob o cursor ---------- */
function pegar(cx, cy, p, filtro = null) {
  const lim = 16, d2 = (sx, sy) => (sx - cx) ** 2 + (sy - cy) ** 2; let melhor = null, md = lim * lim;
  const testar = (x, y, z, alvo) => { const s = telaDe(x, y, z); if (!s) return; const d = d2(s.x, s.y); if (d < md) { md = d; melhor = alvo; } };
  const ok = t => !filtro || filtro.includes(t);
  if (ok("alca")) for (const a of alcas) testar(a.position.x, a.position.y, a.position.z, { tipo: "alca", i: a.userData.i });
  if (melhor) return melhor;
  if (ok("pino") && pinosVisiveis && ["selecionar", "textos"].includes(FERR)) for (const pn of PINOS) if (pn.s.visible) testar(pn.s.position.x, pn.s.position.y + 0.6, pn.s.position.z, { tipo: "pino", p: pn });
  if (melhor) return melhor;
  if (ok("modelo")) for (const o of X3.modelos()) testar(o.position.x, o.position.y + 1, o.position.z, { tipo: "modelo", ref: o.userData.modelo, obj: o });
  if (ok("loc")) M.D.locs.forEach(l => testar(l.x + 3, M.chao(l.x + 3, l.y - 2.5) + 2, l.y - 2.5, { tipo: "loc", ref: l }));
  if (melhor || !p) return melhor;
  const R = Math.max(2, unPorPx() * lim * 1.5);
  if (ok("casa")) for (const c of M.D.casas) if (Math.abs(c[0] - p.x) < R && Math.abs(c[1] - p.z) < R) testar(c[0], M.chao(c[0], c[1]) + 0.4, c[1], { tipo: "casa", ref: c });
  if (melhor) return melhor;
  if (ok("arvore")) for (const a of M.D.arv) if (Math.abs(a[0] - p.x) < R && Math.abs(a[1] - p.z) < R) testar(a[0], M.chao(a[0], a[1]) + 1, a[1], { tipo: "arvore", ref: a });
  if (melhor) return melhor;
  if (ok("rua")) { const r = ruaPerto(p.x, p.z, Math.max(0.5, unPorPx() * 10)); if (r) return { tipo: "rua", ref: r.rua }; }
  return null;
}
let GRADE_RUAS = null;
function gradeRuas() {
  if (GRADE_RUAS) return GRADE_RUAS; const G = new Map(), C = 4;
  for (const r of M.D.ruas) for (let k = 0; k < r.p.length - 1; k++) { const [ax, az] = r.p[k], [bx, bz] = r.p[k + 1];
    for (let gx = Math.floor(Math.min(ax, bx) / C); gx <= Math.floor(Math.max(ax, bx) / C); gx++) for (let gz = Math.floor(Math.min(az, bz) / C); gz <= Math.floor(Math.max(az, bz) / C); gz++) { const key = gx * 1000 + gz; if (!G.has(key)) G.set(key, []); G.get(key).push([r, k]); } }
  return GRADE_RUAS = G;
}
function ruaPerto(x, z, lim) {
  const G = gradeRuas(), C = 4; let melhor = null, md = lim;
  for (let gx = Math.floor((x - lim) / C); gx <= Math.floor((x + lim) / C); gx++) for (let gz = Math.floor((z - lim) / C); gz <= Math.floor((z + lim) / C); gz++)
    for (const [r, k] of G.get(gx * 1000 + gz) || []) { const [ax, az] = r.p[k], [bx, bz] = r.p[k + 1], vx = bx - ax, vz = bz - az, L2 = vx * vx + vz * vz || 1, t = Math.max(0, Math.min(1, ((x - ax) * vx + (z - az) * vz) / L2)), d = Math.hypot(ax + vx * t - x, az + vz * t - z); if (d < md) { md = d; melhor = { rua: r, k, t, ang: Math.atan2(vz, vx) }; } }
  return melhor;
}

/* ================================================================ ferramentas */
let FERR = "selecionar";
const OPC = {
  casa: { modo: "colocar", tipo: 0, larg: 0.5, alt: 0.6, prof: 0.5, rot: 0, auto: true, cor: null, corTelha: null, esp: 1.6, raio: 4 },
  arv: { modo: "plantar", tam: 1, varia: 0.3, cor: null, dens: 0.5, raio: 5 },
  rua: { modo: "desenhar", pav: 1, larg: null, cor: null },
  agua: { modo: "pintar", raio: 1.5, classe: 4 },
  modelo: { asset: null, alt: 2 }
};
const FERRAMENTAS = [
  { id: "selecionar", ic: "✋", nome: "Selecionar", tecla: "v" },
  { id: "casas", ic: "🏠", nome: "Casas", tecla: "c" },
  { id: "arvores", ic: "🌳", nome: "Árvores", tecla: "a" },
  { id: "ruas", ic: "🛣️", nome: "Ruas", tecla: "r" },
  { id: "rios", ic: "💧", nome: "Rios", tecla: "h" },
  { id: "modelos", ic: "📦", nome: "Modelos 3D", tecla: "m" },
  { id: "textos", ic: "📝", nome: "Textos e missões", tecla: "t" },
  { id: "estilo", ic: "🎨", nome: "Cores e texturas", tecla: "k" },
  { id: "tela", ic: "📐", nome: "Tela do jogo", tecla: null },
  { id: "historico", ic: "🕘", nome: "Histórico", tecla: null },
  { id: "equipe", ic: "👥", nome: "Equipe", tecla: null, so: () => papel === "dono" }
];
const DICAS = {
  selecionar: "Clique em qualquer coisa (casa, árvore, rua, placa, pino, modelo) para editar · arraste para mover · Delete apaga · Ctrl+D duplica · arraste o mapa para andar, botão direito gira, rodinha aproxima",
  casas: "Clique no mapa para colocar uma casa · no modo Pincel, arraste para construir um bairro · no modo Apagar, arraste sobre as casas",
  arvores: "Clique para plantar uma árvore · arraste para plantar várias · no modo Apagar, arraste sobre as árvores",
  ruas: "Desenhar: clique ponto a ponto e dê duplo clique (ou Enter) para terminar; Esc cancela · Editar: clique numa rua e arraste os pontos brancos; duplo clique na rua cria um ponto",
  rios: "Arraste para pintar água (rio, lago ou afluente) ou para apagar; o personagem passa a nadar onde houver água",
  modelos: "Envie um modelo .glb, escolha-o na lista e clique no mapa para colocar · depois ajuste altura e giro no painel",
  textos: "Escolha uma seção e edite os textos; os pinos no mapa mostram onde cada coisa fica (arraste para mudar de lugar)",
  tela: "Arrume o mini mapa, o placar, os botões e os outros elementos da tela, separadamente para celular e computador",
  estilo: "Mude as cores e texturas de casas, telhados, árvores, ruas e água; o efeito aparece na hora",
  historico: "Versões salvas e pedidos de publicação. Restaurar uma versão substitui o rascunho atual (dá para desfazer restaurando outra)",
  equipe: "Quem pode editar e quem pode enviar para aprovação. Só atlasmacacu@gmail.com aprova o que vai para o jogo"
};
function montarInterface() {
  criarMarcador();
  $("#ed-ferr").innerHTML = FERRAMENTAS.filter(f => !f.so || f.so()).map(f => `<button data-f="${f.id}" title="${esc(f.nome)}${f.tecla ? " (" + f.tecla.toUpperCase() + ")" : ""}"><b>${f.ic}</b>${esc(f.nome)}</button>`).join("");
  $("#ed-ferr").onclick = e => { const b = e.target.closest("button[data-f]"); if (b) escolherFerramenta(b.dataset.f); };
  const u = back.usuario, nomePapel = aprovador() ? "aprova" : papel === "dono" ? "dono" : papel === "publicar" ? "publica" : "edita";
  $("#ed-usuario").innerHTML = `${u.foto ? `<img src="${esc(u.foto)}" alt="" referrerpolicy="no-referrer">` : ""}<span class="nome">${esc(u.nome)}</span><span class="papel" title="Sua permissão">${nomePapel}</span><button id="ed-sair">Sair</button>`;
  $("#ed-sair").onclick = async () => { await salvarAgora(); await back.sair(); };
  $("#ed-desfazer").onclick = desfazer; $("#ed-refazer").onclick = refazer; atualizarBotoesDesfazer();
  $("#ed-cap").onchange = async e => { await salvarAgora(); location.href = `index.html?editor=1&cap=${e.target.value}${EDC.local() ? "&local=1" : ""}`; };
  $("#ed-testar").onclick = abrirTeste;
  const pub = $("#ed-publicar");
  if (aprovador()) { pub.textContent = "Publicar no jogo"; pub.onclick = () => publicar(); }
  else if (podePublicar()) pub.onclick = () => pedirPublicacao();
  else pub.style.display = "none";
  $("#ed-pmin").onclick = () => { $("#ed-painel").classList.toggle("min"); $("#ed-pmin").textContent = $("#ed-painel").classList.contains("min") ? "+" : "–"; };
  ligarEntrada(); escolherFerramenta("selecionar");
}
function escolherFerramenta(f) {
  if (FERR === "ruas" && RASCUNHO_RUA.length) cancelarRua();
  FERR = f; raiz.querySelectorAll("#ed-ferr button").forEach(b => b.classList.toggle("sel", b.dataset.f === f));
  if (!["selecionar", "textos"].includes(f) && SEL && SEL.tipo === "pino") SEL = null;
  $("#ed-dica-txt").textContent = DICAS[f] || ""; $("#ed-pincel").style.display = "none";
  atualizarSelecaoVisual(); redesenharPainel(); atualizarPinos();
}

/* ================================================================ entrada (mouse, toque, teclado) */
const toques = new Map(); let arrasto = null, gesto = null, ultimoClique = 0;
function ligarEntrada() {
  const cv = M.renderer.domElement;
  cv.addEventListener("contextmenu", e => e.preventDefault());
  cv.addEventListener("pointerdown", e => {
    try { cv.setPointerCapture(e.pointerId); } catch {}
    toques.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (toques.size === 2) { if (arrasto && arrasto.fim) arrasto.fim(); arrasto = null; const [a, b] = [...toques.values()]; gesto = { d: Math.hypot(a.x - b.x, a.y - b.y), cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2, ang: Math.atan2(b.y - a.y, b.x - a.x) }; return; }
    if (toques.size > 2) return;
    if (e.button === 2 || e.button === 1 || (e.button === 0 && e.altKey && FERR !== "ruas")) { arrasto = { tipo: "girar", x: e.clientX, y: e.clientY }; cv.className = "ed-arrastando"; return; }
    const p = pontoTerreno(e.clientX, e.clientY), duplo = performance.now() - ultimoClique < 320; ultimoClique = performance.now();
    const usado = FERR_ACOES[FERR] && FERR_ACOES[FERR].down(e, p, duplo);
    if (!usado) { arrasto = { tipo: "pan", x0: e.clientX, y0: e.clientY, p0: p, mexeu: false, limparSel: FERR === "selecionar" }; cv.className = "ed-arrastando"; }
  });
  cv.addEventListener("pointermove", e => {
    if (toques.has(e.pointerId)) toques.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (gesto && toques.size === 2) {
      const [a, b] = [...toques.values()], d = Math.hypot(a.x - b.x, a.y - b.y), cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2, ang = Math.atan2(b.y - a.y, b.x - a.x);
      CAM.d = Math.max(6, Math.min(700, CAM.d * gesto.d / Math.max(1, d))); CAM.yaw += ang - gesto.ang;
      const k = unPorPx(), s = Math.sin(CAM.yaw), c = Math.cos(CAM.yaw), dx = -(cx - gesto.cx) * k, dz = -(cy - gesto.cy) * k * 1.3; CAM.x += dx * c + dz * s; CAM.z += -dx * s + dz * c;
      Object.assign(gesto, { d, cx, cy, ang }); return;
    }
    const p = pontoTerreno(e.clientX, e.clientY);
    $("#ed-coord").textContent = p ? `x ${p.x.toFixed(1)} · y ${p.z.toFixed(1)} · ${Math.round((M.altEm(p.x, p.z)))} m` : "";
    if (arrasto && arrasto.tipo === "girar") { CAM.yaw -= (e.clientX - arrasto.x) * 0.006; CAM.pitch = Math.max(0.18, Math.min(1.5, CAM.pitch + (e.clientY - arrasto.y) * 0.005)); arrasto.x = e.clientX; arrasto.y = e.clientY; return; }
    if (arrasto && arrasto.tipo === "pan") {
      if (Math.hypot(e.clientX - arrasto.x0, e.clientY - arrasto.y0) > 4) arrasto.mexeu = true;
      if (arrasto.p0) { posicionarCam(); const q = pontoPlano(e.clientX, e.clientY, arrasto.p0.y); if (q) { CAM.x += arrasto.p0.x - q.x; CAM.z += arrasto.p0.z - q.z; posicionarCam(); } }
      return;
    }
    if (arrasto && arrasto.move) { arrasto.move(e, p); return; }
    if (FERR_ACOES[FERR] && FERR_ACOES[FERR].hover) FERR_ACOES[FERR].hover(e, p);
    mostrarDicaHover(e, p);
  });
  const soltar = e => {
    toques.delete(e.pointerId); if (toques.size < 2) gesto = null;
    if (arrasto) { const a = arrasto; arrasto = null; if (a.tipo === "pan" && !a.mexeu && a.limparSel) selecionar(null); if (a.fim) a.fim(e); }
    M.renderer.domElement.className = CURSOR[FERR] || "ed-mao";
  };
  cv.addEventListener("pointerup", soltar); cv.addEventListener("pointercancel", soltar);
  cv.addEventListener("pointerleave", () => { $("#ed-tip").style.display = "none"; $("#ed-pincel").style.display = "none"; });
  cv.addEventListener("wheel", e => { e.preventDefault(); CAM.d = Math.max(6, Math.min(700, CAM.d * (e.deltaY > 0 ? 1.12 : 0.89))); }, { passive: false });
  cv.addEventListener("dblclick", e => FERR_ACOES[FERR] && FERR_ACOES[FERR].dbl && FERR_ACOES[FERR].dbl(e, pontoTerreno(e.clientX, e.clientY)));
  addEventListener("keydown", e => {
    const t = document.activeElement, digitando = t && /INPUT|TEXTAREA|SELECT/.test(t.tagName) && t.type !== "range" && t.type !== "checkbox" && t.type !== "color";
    const k = e.key.toLowerCase();
    if ((e.ctrlKey || e.metaKey) && k === "z") { if (digitando) return; e.preventDefault(); e.shiftKey ? refazer() : desfazer(); return; }
    if ((e.ctrlKey || e.metaKey) && k === "y") { if (digitando) return; e.preventDefault(); refazer(); return; }
    if ((e.ctrlKey || e.metaKey) && k === "s") { e.preventDefault(); salvarAgora(); return; }
    if (digitando) return;
    if ((e.ctrlKey || e.metaKey) && k === "d") { e.preventDefault(); duplicarSel(); return; }
    if (k === "delete" || (k === "backspace" && FERR !== "ruas")) { apagarSel(); return; }
    if (FERR === "ruas" && FERR_ACOES.ruas.tecla(k, e)) return;
    if (k === "escape") { selecionar(null); return; }
    if (["w", "a", "s", "d", "q", "e", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(k) && !e.ctrlKey && !e.metaKey) { teclas[k] = true; if (k.startsWith("arrow")) e.preventDefault(); if (!e.shiftKey) return; }
    if (e.shiftKey) { const f = FERRAMENTAS.find(f => f.tecla === k && (!f.so || f.so())); if (f) escolherFerramenta(f.id); }
  });
  addEventListener("keyup", e => { teclas[e.key.toLowerCase()] = false; });
  addEventListener("blur", () => { for (const k in teclas) teclas[k] = false; });
  M.renderer.domElement.className = "ed-mao";
}
const CURSOR = { selecionar: "ed-mao", casas: "ed-mira", arvores: "ed-mira", ruas: "ed-mira", rios: "ed-mira", modelos: "ed-mira", textos: "ed-mao" };
const NOME_TIPO = { casa: "Casa", arvore: "Árvore", rua: "Rua", loc: "Placa de localidade", modelo: "Modelo 3D", alca: "Ponto da rua" };
let hoverT = 0;
function mostrarDicaHover(e, p) {
  const tip = $("#ed-tip"); if (FERR !== "selecionar" && FERR !== "textos") { tip.style.display = "none"; return; }
  if (performance.now() - hoverT < 60) return; hoverT = performance.now();
  const h = pegar(e.clientX, e.clientY, p, FERR === "textos" ? ["pino"] : null);
  if (!h) { tip.style.display = "none"; M.renderer.domElement.className = "ed-mao"; return; }
  tip.textContent = h.tipo === "pino" ? tituloPino(h.p) : h.tipo === "loc" ? "Placa: " + h.ref.n : h.tipo === "modelo" ? "Modelo: " + (h.ref.nome || "") : NOME_TIPO[h.tipo];
  tip.style.display = "block"; tip.style.left = e.clientX + 14 + "px"; tip.style.top = e.clientY + 12 + "px"; M.renderer.domElement.className = "ed-mover";
}
function pincel(e, raioMundo, apaga) {
  const pc = $("#ed-pincel"); if (!e) { pc.style.display = "none"; return; }
  const r = Math.max(4, raioMundo / unPorPx()); pc.style.display = "block"; pc.style.width = pc.style.height = r * 2 + "px"; pc.style.left = e.clientX - r + "px"; pc.style.top = e.clientY - r + "px"; pc.classList.toggle("apaga", !!apaga);
}

/* ---------- arrastar o que foi selecionado ---------- */
function comecarArrasto(h, p) {
  if (!p) return false;
  if (h.tipo === "pino") {
    const xy = xyPino(h.p), fim = iniciarAcao(["fase"]); let ult = xy.slice(), mexeu = false;
    arrasto = { move: (e, q) => { if (!q) return; mexeu = true; const x = xy[0] + q.x - p.x, z = xy[1] + q.z - p.z; moverFixos(ult[0], ult[1], x, z); definirPino(h.p, x, z); ult = [x, z]; }, fim: () => { if (mexeu) { fim(); redesenharPainel(); } } };
    return true;
  }
  if (h.tipo === "casa" || h.tipo === "arvore") {
    const lista = h.tipo === "casa" ? M.D.casas : M.D.arv, i = lista.indexOf(h.ref), fim = iniciarAcao([h.tipo === "casa" ? "casas" : "arv"]);
    const novo = h.ref.slice(); lista[i] = novo; SEL = { tipo: h.tipo, ref: novo }; const x0 = novo[0], z0 = novo[1]; let mexeu = false, t = 0;
    arrasto = { move: (e, q) => { if (!q) return; mexeu = true; novo[0] = +(x0 + q.x - p.x).toFixed(2); novo[1] = +(z0 + q.z - p.z).toFixed(2); if (performance.now() - t > 50) { t = performance.now(); repovoar(); } },
      fim: () => { repovoar(); if (mexeu) fim(); else lista[i] = h.ref, SEL = { tipo: h.tipo, ref: h.ref }; redesenharPainel(); } };
    return true;
  }
  if (h.tipo === "modelo") {
    const fim = iniciarAcao(["modelos"]), m = h.ref, x0 = m.x, z0 = m.z; let mexeu = false;
    arrasto = { move: (e, q) => { if (!q) return; mexeu = true; m.x = +(x0 + q.x - p.x).toFixed(2); m.z = +(z0 + q.z - p.z).toFixed(2); X3.posicionarModelo(M, h.obj, m); if (linhaSel && linhaSel.update) linhaSel.update(); }, fim: () => { if (mexeu) fim(); redesenharPainel(); } };
    return true;
  }
  if (h.tipo === "loc") {
    const fim = iniciarAcao(["locs"]), i = M.D.locs.indexOf(h.ref), l = { ...h.ref }; M.D.locs[i] = l; SEL = { tipo: "loc", ref: l }; const x0 = l.x, z0 = l.y; let mexeu = false;
    arrasto = { move: (e, q) => { if (!q) return; mexeu = true; l.x = +(x0 + q.x - p.x).toFixed(1); l.y = +(z0 + q.z - p.z).toFixed(1); moverPlacas(); }, fim: () => { if (mexeu) fim(); redesenharPainel(); } };
    return true;
  }
  if (h.tipo === "alca" && SEL && SEL.tipo === "rua") {
    const fim = iniciarAcao(["ruas"]), i = M.D.ruas.indexOf(SEL.ref), nova = { ...SEL.ref, p: SEL.ref.p.map(q => q.slice()) }; M.D.ruas[i] = nova; SEL = { tipo: "rua", ref: nova };
    const v = nova.p[h.i]; let mexeu = false;
    if (h.alt) { nova.p.splice(h.i, 1); if (nova.p.length < 2) M.D.ruas.splice(i, 1); M.refazerRuas(); GRADE_RUAS = null; fim(); atualizarSelecaoVisual(); return true; }
    arrasto = { move: (e, q) => { if (!q) return; mexeu = true; v[0] = +q.x.toFixed(2); v[1] = +q.z.toFixed(2); const a = alcas[h.i]; if (a) a.position.set(q.x, M.chao(q.x, q.z) + 0.25, q.z); if (linhaSel) { linhaSel.geometry.setFromPoints(nova.p.map(([x, z]) => new M.THREE.Vector3(x, M.chao(x, z) + 0.25, z))); } },
      fim: () => { if (mexeu) { M.refazerRuas(); GRADE_RUAS = null; fim(); } atualizarSelecaoVisual(); } };
    return true;
  }
  return false;
}
function clicarSelecao(e, p, filtro) {
  const h = pegar(e.clientX, e.clientY, p, filtro); if (!h) return false;
  if (h.tipo === "alca") { h.alt = e.altKey; return comecarArrasto(h, p); }
  selecionar(h); comecarArrasto(h, p); return true;
}

/* ---------- ações de cada ferramenta ---------- */
function rotAuto(x, z) { const r = ruaPerto(x, z, 4); return r ? -r.ang : Math.random() * 6.28; }
function novaCasa(x, z) {
  const o = OPC.casa, rot = o.auto ? rotAuto(x, z) : o.rot * Math.PI / 180, t = Math.floor(Math.random() * 15), j = 0.9 + Math.random() * 0.2;
  const c = [+x.toFixed(2), +z.toFixed(2), t, +rot.toFixed(3), o.tipo, +(o.larg * j).toFixed(2), +(o.alt * (0.9 + Math.random() * 0.2)).toFixed(2), +(o.prof * j).toFixed(2)];
  if (o.cor != null || o.corTelha != null) { c[8] = o.cor ?? null; c[9] = o.corTelha ?? null; }
  return c;
}
function novaArvore(x, z) { const o = OPC.arv, a = [+x.toFixed(2), +z.toFixed(2), +(o.tam * (1 - o.varia + Math.random() * o.varia * 2)).toFixed(2)]; if (o.cor != null) a[3] = o.cor; return a; }
function apagarRaio(lista, x, z, r) { const r2 = r * r; let n = 0; for (let i = lista.length - 1; i >= 0; i--) { const e = lista[i]; if ((e[0] - x) ** 2 + (e[1] - z) ** 2 < r2) { lista.splice(i, 1); n++; } } return n; }
const RASCUNHO_RUA = []; let linhaRua = null;
function desenharRascunhoRua(extra) {
  if (linhaRua) { M.cena.remove(linhaRua); linhaRua.geometry.dispose(); linhaRua = null; }
  const pts = [...RASCUNHO_RUA, ...(extra ? [extra] : [])]; if (pts.length < 1) return;
  linhaRua = new M.THREE.Line(new M.THREE.BufferGeometry().setFromPoints(pts.map(([x, z]) => new M.THREE.Vector3(x, M.chao(x, z) + 0.3, z))), new M.THREE.LineBasicMaterial({ color: 0xffd21a, depthTest: false }));
  linhaRua.renderOrder = 22; M.cena.add(linhaRua);
}
function encaixar(x, z) { const r = ruaPerto(x, z, Math.max(0.6, unPorPx() * 10)); if (!r) return [x, z]; for (const q of [r.rua.p[r.k], r.rua.p[r.k + 1]]) if (Math.hypot(q[0] - x, q[1] - z) < Math.max(0.8, unPorPx() * 12)) return q.slice(); return [x, z]; }
function terminarRua() {
  if (RASCUNHO_RUA.length >= 2) { const o = OPC.rua, r = { p: RASCUNHO_RUA.map(([x, z]) => [+x.toFixed(2), +z.toFixed(2)]), pav: o.pav }; if (o.larg) r.larg = o.larg; if (o.cor != null) r.cor = o.cor;
    acao(["ruas"], () => M.D.ruas.push(r)); M.refazerRuas(); GRADE_RUAS = null; toast("Rua criada"); }
  cancelarRua();
}
function cancelarRua() { RASCUNHO_RUA.length = 0; desenharRascunhoRua(); }
function celulasAgua(x, z, r, fn) { const A = M.AGW; for (let j = Math.floor(z - r); j <= Math.ceil(z + r); j++) for (let i = Math.floor(x - r); i <= Math.ceil(x + r); i++) { if (i < 0 || j < 0 || i >= M.AGW || j >= M.AGH) continue; if ((i - x) ** 2 + (j - z) ** 2 <= r * r) fn(j * A + i); } }

const FERR_ACOES = {
  selecionar: { down: (e, p) => clicarSelecao(e, p) },
  textos: { down: (e, p) => clicarSelecao(e, p, ["pino"]) },
  casas: {
    down(e, p) {
      if (!p) return false; const o = OPC.casa;
      if (o.modo === "colocar") { const h = pegar(e.clientX, e.clientY, p, ["casa"]); if (h) { selecionar(h); return comecarArrasto(h, p); } const c = novaCasa(p.x, p.z); acao(["casas"], () => M.D.casas.push(c)); repovoar(); selecionar({ tipo: "casa", ref: c }); return true; }
      const fim = iniciarAcao(["casas"]); let ult = null, t = 0;
      const passo = (q) => { if (!q) return; if (o.modo === "apagar") { apagarRaio(M.D.casas, q.x, q.z, o.raio); } else { if (ult && Math.hypot(q.x - ult.x, q.z - ult.z) < o.esp) return; if (M.D.casas.some(c => Math.abs(c[0] - q.x) < o.esp * 0.8 && Math.abs(c[1] - q.z) < o.esp * 0.8)) return; M.D.casas.push(novaCasa(q.x, q.z)); ult = q; } if (performance.now() - t > 60) { t = performance.now(); repovoar(); } };
      passo(p); arrasto = { move: (ev, q) => { pincel(ev, o.modo === "apagar" ? o.raio : o.esp / 2, o.modo === "apagar"); passo(q); }, fim: () => { repovoar(); fim(); } }; return true;
    },
    hover(e) { const o = OPC.casa; if (o.modo === "colocar") pincel(null); else pincel(e, o.modo === "apagar" ? o.raio : o.esp / 2, o.modo === "apagar"); }
  },
  arvores: {
    down(e, p) {
      if (!p) return false; const o = OPC.arv;
      const fim = iniciarAcao(["arv"]); let t = 0, acum = 0, ult = p;
      const passo = (q) => { if (!q) return;
        if (o.modo === "apagar") apagarRaio(M.D.arv, q.x, q.z, o.raio);
        else if (o.modo === "plantar") { if (!ult || Math.hypot(q.x - ult.x, q.z - ult.z) > 1.2 || !acum) { M.D.arv.push(novaArvore(q.x, q.z)); ult = q; acum++; } }
        else { const n = Math.max(1, Math.round(o.dens * o.raio * 0.6)); for (let k = 0; k < n; k++) { const a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * o.raio, x = q.x + Math.cos(a) * r, z = q.z + Math.sin(a) * r; if (M.aguaEm(x, z)) continue; if (M.D.arv.some(v => Math.abs(v[0] - x) < 0.9 && Math.abs(v[1] - z) < 0.9)) continue; M.D.arv.push(novaArvore(x, z)); } }
        if (performance.now() - t > 60) { t = performance.now(); repovoar(); } };
      passo(p); arrasto = { move: (ev, q) => { pincel(ev, o.modo === "plantar" ? 0.6 : o.raio, o.modo === "apagar"); passo(q); }, fim: () => { repovoar(); fim(); } }; return true;
    },
    hover(e) { const o = OPC.arv; pincel(e, o.modo === "plantar" ? 0.6 : o.raio, o.modo === "apagar"); }
  },
  ruas: {
    down(e, p, duplo) {
      const o = OPC.rua;
      if (o.modo === "editar") {
        const h = pegar(e.clientX, e.clientY, p, ["alca", "rua"]); if (!h) return false;
        if (h.tipo === "alca") { h.alt = e.altKey; return comecarArrasto(h, p); }
        selecionar(h); return true;
      }
      if (!p) return false; if (duplo && RASCUNHO_RUA.length >= 2) { terminarRua(); return true; }
      RASCUNHO_RUA.push(encaixar(p.x, p.z)); desenharRascunhoRua(); return true;
    },
    hover(e, p) { if (OPC.rua.modo === "desenhar" && RASCUNHO_RUA.length && p) desenharRascunhoRua(encaixar(p.x, p.z)); },
    dbl(e, p) {
      if (OPC.rua.modo !== "editar" || !SEL || SEL.tipo !== "rua" || !p) return; const r = ruaPerto(p.x, p.z, Math.max(0.6, unPorPx() * 10)); if (!r || r.rua !== SEL.ref) return;
      acao(["ruas"], () => { const i = M.D.ruas.indexOf(SEL.ref), nova = { ...SEL.ref, p: SEL.ref.p.map(q => q.slice()) }; nova.p.splice(r.k + 1, 0, [+p.x.toFixed(2), +p.z.toFixed(2)]); M.D.ruas[i] = nova; SEL = { tipo: "rua", ref: nova }; });
      M.refazerRuas(); GRADE_RUAS = null; atualizarSelecaoVisual();
    },
    tecla(k) {
      if (OPC.rua.modo !== "desenhar") { if (k === "backspace") { apagarSel(); return true; } return false; }
      if (k === "enter") { terminarRua(); return true; } if (k === "escape") { cancelarRua(); return true; }
      if (k === "backspace") { RASCUNHO_RUA.pop(); desenharRascunhoRua(); return true; } return false;
    }
  },
  rios: {
    down(e, p) {
      if (!p) return false; const o = OPC.agua, mud = new Map(), A = M.AGF; let t = 0;
      const passo = q => { if (!q) return; const v = o.modo === "apagar" ? 0 : o.classe; celulasAgua(q.x, q.z, o.raio, k => { if (A[k] !== v) { if (!mud.has(k)) mud.set(k, A[k]); A[k] = v; } }); if (performance.now() - t > 450) { t = performance.now(); M.refazerAguas(); } };
      passo(p); arrasto = { move: (ev, q) => { pincel(ev, o.raio, o.modo === "apagar"); passo(q); }, fim: () => {
        M.refazerAguas(); if (!mud.size) return; const ks = [...mud.keys()], antes = ks.map(k => mud.get(k)), depois = ks.map(k => A[k]);
        empilhar({ desfazer: () => { ks.forEach((k, i) => A[k] = antes[i]); M.refazerAguas(); }, refazer: () => { ks.forEach((k, i) => A[k] = depois[i]); M.refazerAguas(); } }); } };
      return true;
    },
    hover(e) { pincel(e, OPC.agua.raio, OPC.agua.modo === "apagar"); }
  },
  modelos: {
    down(e, p) {
      const h = pegar(e.clientX, e.clientY, p, ["modelo"]); if (h) { selecionar(h); return comecarArrasto(h, p); }
      if (!p || !OPC.modelo.asset) { if (!OPC.modelo.asset) toast("Escolha um modelo na lista do painel primeiro"); return false; }
      const a = OPC.modelo.asset, m = { id: "m" + Date.now().toString(36), asset: a.id, nome: a.nome.replace(/\.glb$/i, ""), x: +p.x.toFixed(2), z: +p.z.toFixed(2), rot: 0, alt: OPC.modelo.alt, dy: 0 };
      acao(["modelos"], () => EST.modelos.push(m));
      X3.criarModelo(M, m).then(o => { selecionar({ tipo: "modelo", ref: m, obj: o }); }).catch(err => toast("Erro no modelo: " + err.message, 4));
      return true;
    }
  }
};
function apagarSel() {
  if (!SEL) return;
  const s = SEL;
  if (s.tipo === "casa") acao(["casas"], () => M.D.casas.splice(M.D.casas.indexOf(s.ref), 1)), repovoar();
  else if (s.tipo === "arvore") acao(["arv"], () => M.D.arv.splice(M.D.arv.indexOf(s.ref), 1)), repovoar();
  else if (s.tipo === "rua") { acao(["ruas"], () => M.D.ruas.splice(M.D.ruas.indexOf(s.ref), 1)); M.refazerRuas(); GRADE_RUAS = null; }
  else if (s.tipo === "modelo") { acao(["modelos"], () => EST.modelos.splice(EST.modelos.indexOf(s.ref), 1)); recriarModelos(); }
  else if (s.tipo === "loc") { if (!confirm("Apagar a placa “" + s.ref.n + "”?")) return; acao(["locs"], () => M.D.locs.splice(M.D.locs.indexOf(s.ref), 1)); espelharFase(true); }
  else if (s.tipo === "pino") return apagarItemPino(s.p);
  else return;
  selecionar(null); toast("Apagado (Ctrl+Z desfaz)");
}
function duplicarSel() {
  if (!SEL) return; const s = SEL;
  if (s.tipo === "casa" || s.tipo === "arvore") { const n = s.ref.slice(); n[0] = +(n[0] + 1.6).toFixed(2); n[1] = +(n[1] + 0.8).toFixed(2); const l = s.tipo === "casa" ? M.D.casas : M.D.arv; acao([s.tipo === "casa" ? "casas" : "arv"], () => l.push(n)); repovoar(); selecionar({ tipo: s.tipo, ref: n }); }
  else if (s.tipo === "modelo") { const m = { ...clone(s.ref), id: "m" + Date.now().toString(36), x: s.ref.x + 3 }; acao(["modelos"], () => EST.modelos.push(m)); X3.criarModelo(M, m).then(o => selecionar({ tipo: "modelo", ref: m, obj: o })); }
  else if (s.tipo === "pino") duplicarItemPino(s.p);
  else return;
  toast("Duplicado");
}
function recriarModelos() { X3.aplicarModelos(M, EST.modelos).then(() => { if (SEL && SEL.tipo === "modelo") { SEL.obj = X3.modelos().find(o => o.userData.modelo === SEL.ref); if (!SEL.obj) SEL = null; atualizarSelecaoVisual(); } }); }

/* ================================================================ painel lateral */
function redesenharPainel() {
  if (!M) return; const pc = $("#ed-pc"), f = FERR; let tit = FERRAMENTAS.find(x => x.id === f)?.nome || "";
  const sel = SEL;
  if (sel && ["selecionar", "casas", "arvores", "ruas", "modelos", "textos"].includes(f)) {
    const t = { casa: "Casa selecionada", arvore: "Árvore selecionada", rua: "Rua selecionada", modelo: "Modelo 3D selecionado", loc: "Placa de localidade", pino: "Ponto do jogo" }[sel.tipo];
    if (sel.tipo !== "pino" || f !== "textos") { $("#ed-pt").textContent = t; pc.innerHTML = ""; PAINEL_SEL[sel.tipo](pc, sel); if (f !== "selecionar") pc.insertAdjacentHTML("beforeend", `<p><button id="ed-voltar-f">← Voltar às opções de ${esc(tit)}</button></p>`), pc.querySelector("#ed-voltar-f").onclick = () => selecionar(null); return; }
  }
  $("#ed-pt").textContent = tit; pc.innerHTML = ""; (PAINEIS[f] || (() => {}))(pc);
}
// pequenos construtores de campos
function campo(rot, html, extra = "") { return `<div class="ed-campo"><label>${rot}${extra ? `<em>${extra}</em>` : ""}</label>${html}</div>`; }
function seg(nome, opcoes, atual) { return `<div class="ed-seg" data-seg="${nome}">${opcoes.map(([v, t]) => `<button data-v="${v}" class="${String(v) === String(atual) ? "sel" : ""}">${t}</button>`).join("")}</div>`; }
function ligarSeg(pc, nome, fn) { const s = pc.querySelector(`[data-seg="${nome}"]`); if (s) s.onclick = e => { const b = e.target.closest("button"); if (!b) return; s.querySelectorAll("button").forEach(x => x.classList.toggle("sel", x === b)); fn(b.dataset.v); }; }
function deslizador(id, min, max, passo, v, fmt = x => x) { return `<input type="range" id="${id}" min="${min}" max="${max}" step="${passo}" value="${v}"><small id="${id}-v">${fmt(v)}</small>`; }
function ligarDesl(pc, id, fn, fmt = x => x) { const el = pc.querySelector("#" + id); if (!el) return; el.oninput = () => { pc.querySelector("#" + id + "-v").textContent = fmt(+el.value); fn(+el.value, false); }; el.onchange = () => fn(+el.value, true); }
function corOuAuto(id, v, rotAuto = "variada") { return `<div class="ed-linha"><label style="margin:0;flex:0 0 auto;font-weight:400"><input type="checkbox" id="${id}-a"${v == null ? " checked" : ""}> ${rotAuto}</label><input type="color" id="${id}" value="${hex(v ?? 0xcccccc)}"${v == null ? " disabled" : ""}></div>`; }
function ligarCor(pc, id, fn) { const a = pc.querySelector("#" + id + "-a"), c = pc.querySelector("#" + id); a.onchange = () => { c.disabled = a.checked; fn(a.checked ? null : deHex(c.value)); }; c.onchange = () => fn(deHex(c.value)); }
const fmtGrau = v => Math.round(v) + "°";

const TIPOS_CASA = [[0, "Casa"], [1, "Casa baixa"], [2, "Comércio (laje)"]];
const PAINEIS = {
  selecionar(pc) {
    pc.innerHTML = `<p>Clique em algo no mapa para editar. Os <b>pinos coloridos</b> são pontos do jogo (cartas, missões, esgotos…).</p>
      <label><input type="checkbox" id="ed-vpinos"${pinosVisiveis ? " checked" : ""}> Mostrar pinos dos pontos do jogo</label>
      <h4>Ir para</h4><select id="ed-ir"><option value="">Escolha uma localidade…</option>${M.D.locs.map((l, i) => `<option value="${i}">${esc(l.n)}</option>`).join("")}</select>
      <h4>Navegação</h4><small>Arrastar: andar pelo mapa · Botão direito (ou Alt+arrastar): girar · Rodinha: aproximar · W A S D / setas também andam, Q e E giram · No celular: dois dedos movem e aproximam.</small>
      <h4>Atalhos</h4><small>Shift+V selecionar · Shift+C casas · Shift+A árvores · Shift+R ruas · Shift+H rios · Shift+M modelos · Shift+T textos · Ctrl+Z desfaz · Ctrl+S salva agora</small>`;
    pc.querySelector("#ed-vpinos").onchange = e => { pinosVisiveis = e.target.checked; atualizarPinos(); };
    pc.querySelector("#ed-ir").onchange = e => { const l = M.D.locs[+e.target.value]; if (l) irPara(l.x, l.y, 60); };
  },
  casas(pc) {
    const o = OPC.casa;
    pc.innerHTML = seg("modo", [["colocar", "Colocar"], ["pincel", "Pincel"], ["apagar", "Apagar"]], o.modo) +
      (o.modo === "apagar" ? campo("Tamanho do apagador", deslizador("c-raio", 1, 20, 0.5, o.raio)) :
      campo("Tipo", `<select id="c-tipo">${TIPOS_CASA.map(([v, t]) => `<option value="${v}"${v === o.tipo ? " selected" : ""}>${t}</option>`).join("")}</select>`) +
      campo("Largura", deslizador("c-larg", 0.2, 2.5, 0.05, o.larg)) + campo("Altura", deslizador("c-alt", 0.2, 3, 0.05, o.alt)) + campo("Profundidade", deslizador("c-prof", 0.2, 2.5, 0.05, o.prof)) +
      `<label><input type="checkbox" id="c-auto"${o.auto ? " checked" : ""}> Virar para a rua mais próxima</label>` + (o.auto ? "" : campo("Giro", deslizador("c-rot", 0, 359, 1, o.rot, fmtGrau))) +
      campo("Cor das paredes", corOuAuto("c-cor", o.cor)) + campo("Cor do telhado", corOuAuto("c-ct", o.corTelha)) +
      (o.modo === "pincel" ? campo("Distância entre casas", deslizador("c-esp", 1, 6, 0.1, o.esp)) : "")) +
      `<p class="fraco">Há ${M.D.casas.length.toLocaleString("pt-BR")} casas no mapa. Para mudar uma casa que já existe, clique nela.</p>`;
    ligarSeg(pc, "modo", v => { o.modo = v; redesenharPainel(); });
    ligarDesl(pc, "c-raio", v => o.raio = v); ligarDesl(pc, "c-larg", v => o.larg = v); ligarDesl(pc, "c-alt", v => o.alt = v); ligarDesl(pc, "c-prof", v => o.prof = v); ligarDesl(pc, "c-rot", v => o.rot = v, fmtGrau); ligarDesl(pc, "c-esp", v => o.esp = v);
    const ti = pc.querySelector("#c-tipo"); if (ti) ti.onchange = () => o.tipo = +ti.value;
    const au = pc.querySelector("#c-auto"); if (au) au.onchange = () => { o.auto = au.checked; redesenharPainel(); };
    if (pc.querySelector("#c-cor")) { ligarCor(pc, "c-cor", v => o.cor = v); ligarCor(pc, "c-ct", v => o.corTelha = v); }
  },
  arvores(pc) {
    const o = OPC.arv;
    pc.innerHTML = seg("modo", [["plantar", "Uma a uma"], ["pincel", "Pincel"], ["apagar", "Apagar"]], o.modo) +
      (o.modo !== "plantar" ? campo(o.modo === "apagar" ? "Tamanho do apagador" : "Tamanho do pincel", deslizador("a-raio", 1, 30, 0.5, o.raio)) : "") +
      (o.modo === "pincel" ? campo("Densidade", deslizador("a-dens", 0.1, 2, 0.05, o.dens)) : "") +
      (o.modo !== "apagar" ? campo("Tamanho das árvores", deslizador("a-tam", 0.3, 4, 0.05, o.tam)) + campo("Variação de tamanho", deslizador("a-var", 0, 0.8, 0.05, o.varia)) + campo("Cor da copa", corOuAuto("a-cor", o.cor)) : "") +
      `<p class="fraco">Há ${M.D.arv.length.toLocaleString("pt-BR")} árvores no mapa. O pincel não planta dentro da água.</p>`;
    ligarSeg(pc, "modo", v => { o.modo = v; redesenharPainel(); });
    ligarDesl(pc, "a-raio", v => o.raio = v); ligarDesl(pc, "a-dens", v => o.dens = v); ligarDesl(pc, "a-tam", v => o.tam = v); ligarDesl(pc, "a-var", v => o.varia = v);
    if (pc.querySelector("#a-cor")) ligarCor(pc, "a-cor", v => o.cor = v);
  },
  ruas(pc) {
    const o = OPC.rua;
    pc.innerHTML = seg("modo", [["desenhar", "Desenhar nova"], ["editar", "Editar existente"]], o.modo) +
      (o.modo === "desenhar" ? `<label><input type="checkbox" id="r-pav"${o.pav ? " checked" : ""}> Pavimentada (asfalto)</label>` +
      campo("Largura", `<div class="ed-linha"><label style="margin:0;flex:0 0 auto;font-weight:400"><input type="checkbox" id="r-la"${o.larg == null ? " checked" : ""}> padrão</label>${deslizador("r-larg", 0.05, 1.5, 0.01, o.larg ?? 0.17)}</div>`) +
      campo("Cor", corOuAuto("r-cor", o.cor, "padrão")) +
      `<div class="ed-caixa"><small>Pontos: <b>${RASCUNHO_RUA.length}</b> · Enter ou duplo clique termina · Backspace desfaz o último ponto · Esc cancela. As pontas grudam nas ruas existentes.</small>${RASCUNHO_RUA.length >= 2 ? `<p><button class="pri" id="r-fim">Terminar rua</button></p>` : ""}</div>`
      : `<p>Clique numa rua para selecioná-la. Arraste os pontos brancos para mudar o traçado; duplo clique na rua cria um ponto; Alt+clique num ponto o remove.</p>`) +
      `<p class="fraco">${M.D.ruas.length.toLocaleString("pt-BR")} ruas no mapa.</p>`;
    ligarSeg(pc, "modo", v => { o.modo = v; cancelarRua(); selecionar(null); });
    const pv = pc.querySelector("#r-pav"); if (pv) pv.onchange = () => o.pav = pv.checked ? 1 : 0;
    const la = pc.querySelector("#r-la"); if (la) { la.onchange = () => { o.larg = la.checked ? null : +pc.querySelector("#r-larg").value; }; ligarDesl(pc, "r-larg", v => { o.larg = v; la.checked = false; }); ligarCor(pc, "r-cor", v => o.cor = v); }
    const fm = pc.querySelector("#r-fim"); if (fm) fm.onclick = terminarRua;
  },
  rios(pc) {
    const o = OPC.agua;
    pc.innerHTML = seg("modo", [["pintar", "Pintar água"], ["apagar", "Apagar água"]], o.modo) + campo("Largura do pincel", deslizador("w-raio", 0.5, 10, 0.25, o.raio)) +
      (o.modo === "pintar" ? campo("Tipo de água", `<select id="w-cl"><option value="4"${o.classe === 4 ? " selected" : ""}>Rio principal ou lago</option><option value="5"${o.classe === 5 ? " selected" : ""}>Afluente</option></select>`) : "") +
      `<p class="fraco">A água desenhada vale para o jogo inteiro: o personagem nada nela e os esgotos poluem rio abaixo. Use Ctrl+Z se errar.</p>`;
    ligarSeg(pc, "modo", v => { o.modo = v; redesenharPainel(); }); ligarDesl(pc, "w-raio", v => o.raio = v);
    const cl = pc.querySelector("#w-cl"); if (cl) cl.onchange = () => o.classe = +cl.value;
  },
  modelos(pc) {
    pc.innerHTML = `<p><button class="pri" id="m-env">⬆ Enviar modelo 3D (.glb)</button></p><small>Formato GLB (até 15 MB). Modelos leves (menos de 50 mil triângulos) rodam melhor no celular. Sites como Sketchfab e Poly Pizza exportam GLB.</small>
      ${campo("Altura ao colocar", deslizador("m-alt", 0.2, 40, 0.1, OPC.modelo.alt), "1 ≈ uma casa")}
      <h4>Biblioteca</h4><div class="ed-lista" id="m-lista"><small>Carregando…</small></div>
      <h4>Substituir em todo o mapa</h4><div id="m-subst"></div>
      <h4>Colocados (${EST.modelos.length})</h4><div class="ed-lista">${EST.modelos.map((m, i) => `<div class="it" data-mi="${i}"><span>📦 ${esc(m.nome)}</span><button data-ir="${i}">ver</button></div>`).join("") || "<small>Nenhum ainda.</small>"}</div>`;
    pc.querySelector("#m-env").onclick = enviarModelo; ligarDesl(pc, "m-alt", v => OPC.modelo.alt = v);
    pc.querySelectorAll("[data-ir]").forEach(b => b.onclick = e => { e.stopPropagation(); const m = EST.modelos[+b.dataset.ir]; irPara(m.x, m.z, 40); selecionar({ tipo: "modelo", ref: m, obj: X3.modelos().find(o => o.userData.modelo === m) }); });
    painelSubst(pc.querySelector("#m-subst"));
    back.listarAssets().then(l => {
      const glb = l.filter(a => /gltf|glb|octet/.test(a.tipo || "") || /\.glb$/i.test(a.nome || "")).sort((a, b) => (b.quando || 0) - (a.quando || 0));
      const el = pc.querySelector("#m-lista"); if (!el) return;
      el.innerHTML = glb.map(a => `<div class="it${OPC.modelo.asset && OPC.modelo.asset.id === a.id ? " sel" : ""}" data-a="${a.id}"><span>${esc(a.nome)}</span><small>${kb(a.tam || 0)}</small></div>`).join("") || "<small>Nenhum modelo enviado ainda.</small>";
      el.onclick = e => { const it = e.target.closest("[data-a]"); if (!it) return; OPC.modelo.asset = glb.find(a => a.id === it.dataset.a); el.querySelectorAll(".it").forEach(x => x.classList.toggle("sel", x === it)); toast("Clique no mapa para colocar “" + OPC.modelo.asset.nome + "”"); };
      PAINEL_MODELOS_ASSETS = glb;
    }).catch(e => { const el = pc.querySelector("#m-lista"); if (el) el.innerHTML = "<small>Erro ao listar: " + esc(e.message) + "</small>"; });
  },
  textos(pc) { painelTextos(pc); },
  estilo(pc) { painelEstilo(pc); },
  historico(pc) { painelHistorico(pc); },
  tela(pc) { painelTela(pc); },
  equipe(pc) { painelEquipe(pc); }
};
let PAINEL_MODELOS_ASSETS = [];

/* ---------- painéis do objeto selecionado ---------- */
function trocarItem(lista, ref, novo, dom) { acao([dom], () => { const i = lista.indexOf(ref); if (i >= 0) lista[i] = novo; }); return novo; }
const PAINEL_SEL = {
  casa(pc, s) {
    const c = s.ref, [x, z, t, rot = 0, tipo = 0, sx = 0.8, sy = 0.8, sz = 0.8] = c;
    pc.innerHTML = campo("Tipo", `<select id="s-tipo">${TIPOS_CASA.map(([v, tt]) => `<option value="${v}"${v === tipo ? " selected" : ""}>${tt}</option>`).join("")}</select>`) +
      campo("Largura", deslizador("s-sx", 0.2, 2.5, 0.01, sx)) + campo("Altura", deslizador("s-sy", 0.2, 3, 0.01, sy)) + campo("Profundidade", deslizador("s-sz", 0.2, 2.5, 0.01, sz)) +
      campo("Giro", deslizador("s-rot", 0, 359, 1, Math.round(((rot * 180 / Math.PI) % 360 + 360) % 360), fmtGrau)) +
      campo("Cor das paredes", corOuAuto("s-cor", c[8] ?? null, "padrão")) + campo("Cor do telhado", corOuAuto("s-ct", c[9] ?? null, "padrão")) +
      `<p class="fraco">Posição: ${x.toFixed(1)}, ${z.toFixed(1)} · arraste a casa no mapa para mover.</p><div class="ed-linha"><button id="s-dup">Duplicar</button><button class="perigo" id="s-del">Excluir</button></div>`;
    const mudar = (i, v) => { const n = SEL.ref.slice(); while (n.length < 8) n.push([0, 0, 0, 0, 0, 0.8, 0.8, 0.8][n.length]); n[i] = v; if (n[8] == null && n[9] == null) n.length = 8; SEL.ref = trocarItem(M.D.casas, SEL.ref, n, "casas"); repovoar(); };
    pc.querySelector("#s-tipo").onchange = e => mudar(4, +e.target.value);
    for (const [id, i] of [["s-sx", 5], ["s-sy", 6], ["s-sz", 7]]) ligarDesl(pc, id, (v, fim) => { if (fim) mudar(i, v); });
    ligarDesl(pc, "s-rot", (v, fim) => { if (fim) mudar(3, +(v * Math.PI / 180).toFixed(3)); }, fmtGrau);
    ligarCor(pc, "s-cor", v => mudar(8, v)); ligarCor(pc, "s-ct", v => mudar(9, v));
    pc.querySelector("#s-dup").onclick = duplicarSel; pc.querySelector("#s-del").onclick = apagarSel;
  },
  arvore(pc, s) {
    const a = s.ref;
    pc.innerHTML = campo("Tamanho", deslizador("s-tam", 0.2, 5, 0.05, a[2])) + campo("Cor da copa", corOuAuto("s-cor", a[3] ?? null, "padrão")) +
      `<div class="ed-linha"><button id="s-dup">Duplicar</button><button class="perigo" id="s-del">Excluir</button></div>`;
    const mudar = (i, v) => { const n = SEL.ref.slice(); n[i] = v; if (n[3] == null) n.length = 3; SEL.ref = trocarItem(M.D.arv, SEL.ref, n, "arv"); repovoar(); };
    ligarDesl(pc, "s-tam", (v, fim) => { if (fim) mudar(2, v); }); ligarCor(pc, "s-cor", v => mudar(3, v));
    pc.querySelector("#s-dup").onclick = duplicarSel; pc.querySelector("#s-del").onclick = apagarSel;
  },
  rua(pc, s) {
    const r = s.ref;
    pc.innerHTML = `<label><input type="checkbox" id="s-pav"${r.pav ? " checked" : ""}> Pavimentada (asfalto)</label>` +
      campo("Largura", `<div class="ed-linha"><label style="margin:0;flex:0 0 auto;font-weight:400"><input type="checkbox" id="s-la"${r.larg == null ? " checked" : ""}> padrão</label>${deslizador("s-larg", 0.05, 1.5, 0.01, r.larg ?? (r.pav ? 0.17 : 0.13))}</div>`) +
      campo("Cor", corOuAuto("s-cor", r.cor ?? null, "padrão")) +
      `<p class="fraco">${r.p.length} pontos. Arraste os pontos brancos (ferramenta Ruas › Editar existente) para mudar o traçado.</p><div class="ed-linha"><button id="s-edt">Editar traçado</button><button class="perigo" id="s-del">Excluir rua</button></div>`;
    const mudar = fn => { const n = { ...SEL.ref, p: SEL.ref.p }; fn(n); SEL.ref = trocarItem(M.D.ruas, SEL.ref, n, "ruas"); M.refazerRuas(); GRADE_RUAS = null; atualizarSelecaoVisual(); };
    pc.querySelector("#s-pav").onchange = e => mudar(n => n.pav = e.target.checked ? 1 : 0);
    pc.querySelector("#s-la").onchange = e => mudar(n => { if (e.target.checked) delete n.larg; else n.larg = +pc.querySelector("#s-larg").value; });
    ligarDesl(pc, "s-larg", (v, fim) => { if (fim) { pc.querySelector("#s-la").checked = false; mudar(n => n.larg = v); } });
    ligarCor(pc, "s-cor", v => mudar(n => { if (v == null) delete n.cor; else n.cor = v; }));
    pc.querySelector("#s-edt").onclick = () => { OPC.rua.modo = "editar"; const r2 = SEL; escolherFerramenta("ruas"); selecionar(r2); };
    pc.querySelector("#s-del").onclick = apagarSel;
  },
  modelo(pc, s) {
    const m = s.ref;
    pc.innerHTML = campo("Nome", `<input type="text" id="s-nome" value="${esc(m.nome)}">`) + campo("Altura", deslizador("s-alt", 0.1, 60, 0.05, m.alt || 2), "1 ≈ uma casa") +
      campo("Giro", deslizador("s-rot", 0, 359, 1, Math.round(((m.rot || 0) * 180 / Math.PI % 360 + 360) % 360), fmtGrau)) + campo("Elevação (afunda ou levanta)", deslizador("s-dy", -5, 10, 0.05, m.dy || 0)) +
      `<div class="ed-linha"><button id="s-dup">Duplicar</button><button class="perigo" id="s-del">Excluir</button></div>`;
    let fimA = null;
    const aplicar = (k, v, fim) => { if (!fimA) fimA = iniciarAcao(["modelos"]); m[k] = v; if (s.obj) { X3.posicionarModelo(M, s.obj, m); if (linhaSel && linhaSel.update) linhaSel.update(); } if (fim) { fimA(); fimA = null; } };
    ligarDesl(pc, "s-alt", (v, f) => aplicar("alt", v, f)); ligarDesl(pc, "s-rot", (v, f) => aplicar("rot", +(v * Math.PI / 180).toFixed(3), f), fmtGrau); ligarDesl(pc, "s-dy", (v, f) => aplicar("dy", v, f));
    pc.querySelector("#s-nome").onchange = e => aplicar("nome", e.target.value.slice(0, 80), true);
    pc.querySelector("#s-dup").onclick = duplicarSel; pc.querySelector("#s-del").onclick = apagarSel;
  },
  loc(pc, s) {
    const l = s.ref;
    pc.innerHTML = campo("Nome na placa", `<input type="text" id="s-n" value="${esc(l.n)}">`) + `<p class="fraco">Arraste a placa no mapa para mudar de lugar. A mudança de nome aparece depois de atualizar a prévia.</p><button class="perigo" id="s-del">Excluir placa</button>`;
    pc.querySelector("#s-n").onchange = e => { acao(["locs"], () => { l.n = e.target.value.trim() || l.n; }); espelharFase(true); };
    pc.querySelector("#s-del").onclick = apagarSel;
  },
  pino(pc, s) {
    const p = s.p, { item, camItem } = itemDoPino(p);
    pc.innerHTML = `<p><span class="ed-tag" style="background:${p.cor};color:#fff">${esc(rotulo(p.cam[0]))}</span></p><div id="s-form"></div>`;
    formulario(pc.querySelector("#s-form"), camItem);
    if (Array.isArray(pegarCam(TRAB.fases[CAP], camItem.slice(0, -1))) && typeof camItem[camItem.length - 1] === "number") {
      pc.insertAdjacentHTML("beforeend", `<div class="ed-linha" style="margin-top:10px"><button id="s-dup">Duplicar</button><button class="perigo" id="s-del">Excluir</button></div>`);
      pc.querySelector("#s-dup").onclick = () => duplicarItemPino(p); pc.querySelector("#s-del").onclick = () => apagarItemPino(p);
    }
  }
};
function itemDoPino(p) {
  // sobe até o item de uma lista (ex.: cartas[3]) ou o objeto que contém o ponto
  let cam = p.par ? p.cam.slice(0, -1) : p.cam.slice();
  if (p.par && typeof p.cam[p.cam.length - 1] === "number" && cam.length && Array.isArray(pegarCam(TRAB.fases[CAP], cam))) cam = p.cam.slice();
  if (!cam.length) cam = p.cam.slice();
  return { item: pegarCam(TRAB.fases[CAP], cam), camItem: cam };
}
function apagarItemPino(p) {
  const { camItem } = itemDoPino(p), pai = pegarCam(TRAB.fases[CAP], camItem.slice(0, -1)), i = camItem[camItem.length - 1];
  if (!Array.isArray(pai) || typeof i !== "number") return toast("Este ponto é fixo do capítulo: arraste para mudar de lugar.");
  acao(["fase"], () => pai.splice(i, 1)); selecionar(null); espelharFaseEstrutura(camItem.slice(0, -1)); criarPinos(); toast("Item excluído (Ctrl+Z desfaz)");
}
function duplicarItemPino(p) {
  const { camItem } = itemDoPino(p), pai = pegarCam(TRAB.fases[CAP], camItem.slice(0, -1)), i = camItem[camItem.length - 1];
  if (!Array.isArray(pai) || typeof i !== "number") return;
  const n = clone(pai[i]); if (n && typeof n === "object" && !Array.isArray(n) && typeof n.x === "number") { n.x += 3; n.y += 2; } else if (ehPar(n)) { n[0] += 3; n[1] += 2; }
  acao(["fase"], () => pai.splice(i + 1, 0, n)); espelharFaseEstrutura(camItem.slice(0, -1)); criarPinos();
  const novo = PINOS.find(q => q.cam.length >= camItem.length && q.cam[camItem.length - 1] === i + 1 && EDC.igual(q.cam.slice(0, camItem.length - 1), camItem.slice(0, -1)));
  if (novo) selecionar({ tipo: "pino", p: novo });
}
// lista mudou de tamanho: substitui no objeto do jogo e pede atualizar a prévia
function espelharFaseEstrutura(camLista) { const v = pegarCam(TRAB.fases[CAP], camLista), pai = pegarCam(M.F, camLista.slice(0, -1)); if (pai) pai[camLista[camLista.length - 1]] = clone(v); espelharFase(true); }

/* ================================================================ formulário genérico (textos das fases) */
const ROT_CAMPOS = { titulo: "Título", texto: "Texto", txt: "Texto", nome: "Nome", n: "Nome", pagina: "Página do Atlas", foto: "Imagem", legenda: "Legenda da imagem", tipo: "Tipo", tag: "Etiqueta", x: "Posição x", y: "Posição y", rx: "Saída x", ry: "Saída y", q: "Pergunta", pergunta: "Pergunta", opcoes: "Alternativas (a 1ª é a correta)", ex: "Explicação", explicacao: "Explicação", local: "Local", risco: "Risco", fala: "Fala", quem: "Quem fala" };
function formulario(el, cam) {
  const F = TRAB.fases[CAP], obj = pegarCam(F, cam);
  el.innerHTML = ""; if (obj == null) { el.innerHTML = "<small>Item não encontrado.</small>"; return; }
  const ehItemPos = obj && typeof obj === "object" && !Array.isArray(obj) && typeof obj.x === "number";
  if (ehItemPos || ehPar(obj)) { const xy = ehPar(obj) ? obj : [obj.x, obj.y]; el.insertAdjacentHTML("beforeend", `<p class="ed-linha"><button id="f-ver">📍 Ver no mapa</button><button id="f-aqui" title="Coloca este item no centro da tela">⊕ Trazer para o centro da tela</button></p>`);
    el.querySelector("#f-ver").onclick = () => irPara(xy[0], xy[1], 45);
    el.querySelector("#f-aqui").onclick = () => { acao(["fase"], () => { const o = pegarCam(TRAB.fases[CAP], cam); if (ehPar(o)) { moverFixos(o[0], o[1], CAM.x, CAM.z); o[0] = +CAM.x.toFixed(1); o[1] = +CAM.z.toFixed(1); } else { moverFixos(o.x, o.y, CAM.x, CAM.z); o.x = +CAM.x.toFixed(1); o.y = +CAM.z.toFixed(1); } }); espelharFase(); criarPinos(); formulario(el, cam); }; }
  const corpo = document.createElement("div"); el.appendChild(corpo); renderValor(corpo, cam, 0);
  const js = document.createElement("details"); js.className = "ed-sub"; js.innerHTML = `<summary>Avançado: editar como código (JSON)</summary><textarea rows="10" style="font-family:monospace;font-size:12px"></textarea><p class="ed-linha"><button>Aplicar</button><small></small></p>`;
  js.querySelector("textarea").value = JSON.stringify(obj, null, 1);
  js.querySelector("button").onclick = () => { try { const v = JSON.parse(js.querySelector("textarea").value); acao(["fase"], () => definir(cam, v)); espelharFaseEstrutura(cam); criarPinos(); formulario(el, cam); toast("Aplicado"); } catch (e) { js.querySelector("small").textContent = "Erro no JSON: " + e.message; } };
  el.appendChild(js);
}
function definir(cam, v) { if (!cam.length) { TRAB.fases[CAP] = v; return; } const pai = pegarCam(TRAB.fases[CAP], cam.slice(0, -1)); pai[cam[cam.length - 1]] = v; }
let editandoCampo = null;   // agrupa a digitação de um campo numa única ação de desfazer
function aoEditar(cam, v, numero) {
  if (!editandoCampo || editandoCampo.k !== cam.join("/")) { if (editandoCampo) editandoCampo.fim(); editandoCampo = { k: cam.join("/"), fim: iniciarAcao(["fase"]) }; }
  definir(cam, numero ? (v === "" ? 0 : +v) : v);
  const pai = pegarCam(M.F, cam.slice(0, -1)); if (pai && typeof pai === "object") pai[cam[cam.length - 1]] = numero ? +v : v;
  alterado(); if (["x", "y", "rx", "ry"].includes(cam[cam.length - 1])) atualizarPinos();
}
function fecharEdicaoCampo() { if (editandoCampo) { editandoCampo.fim(); editandoCampo = null; } }
function renderValor(el, cam, nivel) {
  const v = pegarCam(TRAB.fases[CAP], cam), k = cam[cam.length - 1], rot = typeof k === "number" ? "#" + (k + 1) : (ROT_CAMPOS[k] || k);
  if (typeof v === "string") {
    if (k === "foto" || /\.(jpe?g|png|webp|gif)$/i.test(v) || v.startsWith("asset:")) {
      const d = document.createElement("div"); d.className = "ed-campo"; d.innerHTML = `<label>${esc(rot)}</label><div class="ed-foto"><img alt=""><div><button>Trocar imagem</button><br><small>${esc(v.startsWith("asset:") ? "imagem enviada" : v)}</small></div></div>`;
      EDC.img(d.querySelector("img"), v); d.querySelector("button").onclick = () => escolherArquivo("image/*", async f => { const id = await enviarImagem(f, 1600); fecharEdicaoCampo(); aoEditar(cam, "asset:" + id); fecharEdicaoCampo(); renderPainelDeNovo(); });
      el.appendChild(d); return;
    }
    // valores que se repetem entre itens irmãos (ex.: tipo da carta): lista de escolha
    const item = pegarCam(TRAB.fases[CAP], cam.slice(0, -1)), lista = pegarCam(TRAB.fases[CAP], cam.slice(0, -2));
    if (typeof k === "string" && item && !Array.isArray(item) && Array.isArray(lista) && lista.length >= 3) {
      const vals = [...new Set(lista.map(o => o && o[k]).filter(x => typeof x === "string"))];
      if (vals.length >= 2 && vals.length <= 6 && vals.every(x => x.length <= 24)) {
        const NOMES_V = { basica: "Conceito", atlas: "Atlas", patrimonio: "Patrimônio" };
        const d = document.createElement("div"); d.className = "ed-campo"; d.innerHTML = `<label>${esc(rot)}</label><select>${vals.map(x => `<option value="${esc(x)}"${x === v ? " selected" : ""}>${esc(NOMES_V[x] || x)}</option>`).join("")}<option value="__outro">Outro…</option></select>`;
        const sel = d.querySelector("select"); sel.onchange = async () => { let nv = sel.value; if (nv === "__outro") { nv = await perguntar("Novo valor:", v); if (nv == null) { sel.value = v; return; } } aoEditar(cam, nv); fecharEdicaoCampo(); };
        el.appendChild(d); return;
      }
    }
    const longo = v.length > 50 || v.includes("\n") || ["texto", "txt", "fala", "ex", "explicacao", "legenda"].includes(k);
    const d = document.createElement("div"); d.className = "ed-campo"; d.innerHTML = `<label>${esc(rot)}</label>${longo ? `<textarea rows="${Math.min(8, 2 + Math.ceil(v.length / 45))}"></textarea>` : `<input type="text">`}`;
    const inp = d.querySelector("textarea,input"); inp.value = v; inp.oninput = () => aoEditar(cam, inp.value); inp.onblur = fecharEdicaoCampo; el.appendChild(d); return;
  }
  if (typeof v === "number") { const d = document.createElement("div"); d.className = "ed-campo"; d.innerHTML = `<label>${esc(rot)}</label><input type="number" step="any">`; const inp = d.querySelector("input"); inp.value = v; inp.oninput = () => aoEditar(cam, inp.value, true); inp.onblur = fecharEdicaoCampo; el.appendChild(d); return; }
  if (typeof v === "boolean") { const d = document.createElement("label"); d.innerHTML = `<input type="checkbox"${v ? " checked" : ""}> ${esc(rot)}`; d.querySelector("input").onchange = e => { aoEditar(cam, e.target.checked); fecharEdicaoCampo(); }; el.appendChild(d); return; }
  if (v == null) { const d = document.createElement("div"); d.className = "ed-campo"; d.innerHTML = `<label>${esc(rot)}</label><small>(vazio)</small>`; el.appendChild(d); return; }
  if (Array.isArray(v) && ehPar(v)) { const d = document.createElement("div"); d.className = "ed-campo"; d.innerHTML = `<label>${esc(rot)} <em>posição no mapa (arraste o pino)</em></label><div class="ed-linha"><input type="number" step="any" value="${v[0]}"><input type="number" step="any" value="${v[1]}"></div>`;
    d.querySelectorAll("input").forEach((inp, i) => { inp.oninput = () => aoEditar([...cam, i], inp.value, true); inp.onblur = fecharEdicaoCampo; }); el.appendChild(d); return; }
  // listas e objetos: subformulário recolhível
  const ehLista = Array.isArray(v), alvo = nivel === 0 ? el : (() => { const det = document.createElement("details"); det.className = "ed-sub"; if (nivel < 2 && (!ehLista || v.length <= 6)) det.open = true;
    det.innerHTML = `<summary>${esc(rot)}${ehLista ? ` (${v.length})` : ""}${!ehLista && tituloDe(v, "") ? " · " + esc(tituloDe(v, "")) : ""}</summary>`; el.appendChild(det); return det; })();
  if (ehLista) {
    v.forEach((_, i) => { const linha = document.createElement("div"); alvo.appendChild(linha); renderValor(linha, [...cam, i], nivel + 1);
      const b = document.createElement("div"); b.className = "ed-linha"; b.style.margin = "-2px 0 6px"; b.innerHTML = `<small style="flex:1"></small><button title="Subir">↑</button><button title="Descer">↓</button><button title="Duplicar">⧉</button><button title="Excluir" class="perigo">×</button>`;
      const [sob, desc, dup, del] = b.querySelectorAll("button");
      const mexer = fn => { acao(["fase"], () => fn(pegarCam(TRAB.fases[CAP], cam))); espelharFaseEstrutura(cam); criarPinos(); renderPainelDeNovo(); };
      sob.onclick = () => i > 0 && mexer(l => l.splice(i - 1, 0, l.splice(i, 1)[0])); desc.onclick = () => i < v.length - 1 && mexer(l => l.splice(i + 1, 0, l.splice(i, 1)[0]));
      dup.onclick = () => mexer(l => l.splice(i + 1, 0, clone(l[i]))); del.onclick = () => mexer(l => l.splice(i, 1));
      alvo.appendChild(b); });
    const add = document.createElement("button"); add.textContent = "+ Adicionar"; add.onclick = () => { acao(["fase"], () => { const l = pegarCam(TRAB.fases[CAP], cam); const modelo = l.length ? esvaziar(clone(l[l.length - 1])) : ""; if (modelo && typeof modelo === "object" && typeof modelo.x === "number") { modelo.x = +CAM.x.toFixed(1); modelo.y = +CAM.z.toFixed(1); } l.push(modelo); }); espelharFaseEstrutura(cam); criarPinos(); renderPainelDeNovo(); toast("Item adicionado no fim da lista (posição: centro da tela)"); };
    alvo.appendChild(add);
  } else for (const kk of Object.keys(v)) renderValor(alvo, [...cam, kk], nivel + 1);
}
function esvaziar(o) { if (typeof o === "string") return ""; if (Array.isArray(o)) return o.map(esvaziar); if (o && typeof o === "object") { for (const k in o) if (!["x", "y", "rx", "ry", "tipo", "pagina"].includes(k)) o[k] = esvaziar(o[k]); } return o; }
let renderPainelDeNovo = () => redesenharPainel();
let SECAO = null;
function painelTextos(pc) {
  const F = TRAB.fases[CAP], secs = Object.keys(F).filter(k => !["numero"].includes(k));
  if (!SECAO) {
    pc.innerHTML = `<p>Capítulo ${CAP}: <b>${esc(F.nome || "")}</b>. Escolha o que editar:</p><div class="ed-lista">${secs.map(k => { const v = F[k]; return `<div class="it" data-s="${esc(k)}"><span>${esc(rotulo(k))}</span><small>${Array.isArray(v) ? v.length : typeof v === "object" ? "…" : ""}</small></div>`; }).join("")}
      <div class="it" data-s="__locs"><span>Placas das localidades (todos os capítulos)</span><small>${M.D.locs.length}</small></div></div>
      <p class="fraco">Os pontos de cada seção aparecem como pinos no mapa: clique num pino para abrir o item.</p>`;
    pc.querySelector(".ed-lista").onclick = e => { const it = e.target.closest("[data-s]"); if (it) { SECAO = it.dataset.s; redesenharPainel(); } };
    return;
  }
  pc.innerHTML = `<p><button id="t-volta">← Seções</button> <b>${esc(SECAO === "__locs" ? "Placas das localidades" : rotulo(SECAO))}</b></p><div id="t-corpo"></div>`;
  pc.querySelector("#t-volta").onclick = () => { SECAO = null; redesenharPainel(); };
  const corpo = pc.querySelector("#t-corpo");
  if (SECAO === "__locs") {
    corpo.innerHTML = `<div class="ed-lista">${M.D.locs.map((l, i) => `<div class="it" data-l="${i}"><span>${esc(l.n)}</span><button>ver</button></div>`).join("")}</div><p><button id="t-novaloc">+ Nova placa no centro da tela</button></p>`;
    corpo.querySelector(".ed-lista").onclick = e => { const it = e.target.closest("[data-l]"); if (!it) return; const l = M.D.locs[+it.dataset.l]; irPara(l.x, l.y, 50); selecionar({ tipo: "loc", ref: l }); };
    corpo.querySelector("#t-novaloc").onclick = async () => { const n = await perguntar("Nome da localidade:", "", "Criar"); if (!n) return; acao(["locs"], () => M.D.locs.push({ n: n.trim(), x: +CAM.x.toFixed(1), y: +CAM.z.toFixed(1) })); espelharFase(true); redesenharPainel(); };
    return;
  }
  const v = F[SECAO];
  if (Array.isArray(v) && v.length && v.every(x => x && typeof x === "object" && !Array.isArray(x))) {
    corpo.innerHTML = `<div class="ed-lista">${v.map((o, i) => `<div class="it" data-i="${i}"><span>${i + 1}. ${esc(tituloDe(o, "item"))}</span>${typeof o.x === "number" ? "<button>📍</button>" : ""}</div>`).join("")}</div><div id="t-item"></div>`;
    corpo.querySelector(".ed-lista").onclick = e => { const it = e.target.closest("[data-i]"); if (!it) return; const i = +it.dataset.i; corpo.querySelectorAll(".it").forEach(x => x.classList.toggle("sel", x === it)); if (e.target.tagName === "BUTTON") irPara(v[i].x, v[i].y, 45);
      const alvo = corpo.querySelector("#t-item"); alvo.innerHTML = `<h4>Item ${i + 1}</h4>`; const f = document.createElement("div"); alvo.appendChild(f); formulario(f, [SECAO, i]);
      const b = document.createElement("div"); b.className = "ed-linha"; b.innerHTML = `<button>Duplicar</button><button class="perigo">Excluir</button>`; alvo.appendChild(b);
      const [dup, del] = b.querySelectorAll("button");
      dup.onclick = () => { acao(["fase"], () => { const n = clone(v[i]); if (typeof n.x === "number") { n.x += 3; n.y += 2; } TRAB.fases[CAP][SECAO].splice(i + 1, 0, n); }); espelharFaseEstrutura([SECAO]); criarPinos(); redesenharPainel(); };
      del.onclick = async () => { if (!(await confirmar("Excluir este item?", "Excluir"))) return; acao(["fase"], () => TRAB.fases[CAP][SECAO].splice(i, 1)); espelharFaseEstrutura([SECAO]); criarPinos(); redesenharPainel(); };
      renderPainelDeNovo = () => { redesenharPainel(); const it2 = $("#ed-pc").querySelector(`[data-i="${i}"]`); if (it2) it2.click(); };
      alvo.scrollIntoView({ behavior: "smooth", block: "start" }); };
    corpo.insertAdjacentHTML("beforeend", `<p><button id="t-add">+ Novo item (no centro da tela)</button></p>`);
    corpo.querySelector("#t-add").onclick = () => { acao(["fase"], () => { const n = esvaziar(clone(v[v.length - 1])); if (typeof n.x === "number") { n.x = +CAM.x.toFixed(1); n.y = +CAM.z.toFixed(1); } TRAB.fases[CAP][SECAO].push(n); }); espelharFaseEstrutura([SECAO]); criarPinos(); redesenharPainel(); const its = $("#ed-pc").querySelectorAll("[data-i]"); its[its.length - 1]?.click(); };
  } else { renderPainelDeNovo = () => redesenharPainel(); formulario(corpo, [SECAO]); }
}

/* ================================================================ estilo: cores e texturas */
function corPadrao() { return { casa: [0xf3efe2, 0xf2d7a8, 0xe9c2b0, 0xdfe8f0, 0xf6e7b0], telha: [0xb4553a, 0x9a4b2f, 0xc4683f], laje: 0xb9b5ab, arv: [0x2f6a2e, 0x3d7c34, 0x285c2a, 0x4a8a3a, 0x5b9440], asf: 0x0e0e0f, terra: 0x3d2917, aguaA: 0x12456b, aguaB: 0x2b7094, larAsf: 0.17, larTerra: 0.13 }; }
function aplicarEstiloVivo(tudo) {
  const P = corPadrao(), s = EST.estilo;
  const lista = (cores, chave) => cores.forEach((c, i) => c.setHex((s[chave] && s[chave][i] != null) ? s[chave][i] : P[chave][i]));
  lista(M.corCasa, "casa"); lista(M.corTelha, "telha"); lista(M.corArv, "arv"); M.corLaje.setHex(s.laje ?? P.laje);
  const rgb = h => M.hexRgb(h);
  M.ESTILO.asf = s.asf != null ? rgb(s.asf) : [0.055, 0.055, 0.06]; M.ESTILO.terra = s.terra != null ? rgb(s.terra) : [0.24, 0.16, 0.09];
  M.ESTILO.larAsf = s.larAsf || 0.17; M.ESTILO.larTerra = s.larTerra || 0.13;
  M.AGUAS.uni.aguaA.value.set(...(s.aguaA != null ? rgb(s.aguaA) : [0.07, 0.27, 0.42])); M.AGUAS.uni.aguaB.value.set(...(s.aguaB != null ? rgb(s.aguaB) : [0.17, 0.44, 0.58]));
  repovoar(); M.refazerRuas();
  if (tudo) X3.aplicarTexturas(M, s.tex || {}).catch(e => console.warn(e));
}
function painelEstilo(pc) {
  const P = corPadrao(), s = EST.estilo;
  const grupo = (chave, nome) => `<div class="ed-campo"><label>${nome}</label><div class="ed-cores">${P[chave].map((c, i) => `<input type="color" data-k="${chave}" data-i="${i}" value="${hex((s[chave] && s[chave][i] != null) ? s[chave][i] : c)}">`).join("")}</div></div>`;
  const um = (chave, nome) => `<div class="ed-campo"><label>${nome}</label><input type="color" data-k="${chave}" value="${hex(s[chave] ?? P[chave])}"></div>`;
  const tex = (chave, nome) => `<div class="ed-linha ed-campo"><span>${nome}</span><img data-tv="${chave}" style="width:38px;height:38px;object-fit:cover;border:1.5px solid #9b927d;border-radius:6px;${s.tex && s.tex[chave] ? "" : "display:none"}"><button data-t="${chave}">${s.tex && s.tex[chave] ? "Trocar" : "Enviar imagem"}</button>${s.tex && s.tex[chave] ? `<button data-tx="${chave}" title="Voltar ao padrão">×</button>` : ""}</div>`;
  pc.innerHTML = `<h4>Casas</h4>${grupo("casa", "Paredes (as casas sorteiam entre estas cores)")}${grupo("telha", "Telhados")}${um("laje", "Lajes do comércio")}
    <h4>Vegetação</h4>${grupo("arv", "Copas das árvores")}
    <h4>Ruas</h4>${um("asf", "Asfalto")}${um("terra", "Estrada de terra")}
    ${campo("Largura das ruas asfaltadas", deslizador("e-la", 0.05, 0.8, 0.01, s.larAsf || 0.17))}${campo("Largura das estradas de terra", deslizador("e-lt", 0.05, 0.8, 0.01, s.larTerra || 0.13))}
    <h4>Água</h4>${um("aguaA", "Água funda")}${um("aguaB", "Água clara / reflexo")}
    <h4>Texturas (imagens que se repetem)</h4><small>Use fotos quadradas de superfícies (tijolo, telha, folhagem, asfalto, água). Elas são reduzidas para no máximo 1024 px.</small>
    ${tex("casa", "Paredes")}${tex("telha", "Telhados")}${tex("arv", "Árvores")}${tex("rua", "Ruas")}${tex("agua", "Água")}
    <p><button class="perigo" id="e-reset">Voltar todas as cores e texturas ao padrão</button></p>`;
  pc.querySelectorAll("[data-tv]").forEach(im => { const id = s.tex && s.tex[im.dataset.tv]; if (id) EDC.img(im, "asset:" + id); });
  pc.querySelectorAll('input[type=color][data-k]').forEach(inp => inp.onchange = () => {
    acao(["estilo"], () => { const k = inp.dataset.k; if (inp.dataset.i != null) { s[k] = s[k] || P[k].slice(); s[k][+inp.dataset.i] = deHex(inp.value); } else s[k] = deHex(inp.value); }); aplicarEstiloVivo();
  });
  ligarDesl(pc, "e-la", (v, fim) => { if (fim) { acao(["estilo"], () => s.larAsf = v); aplicarEstiloVivo(); } }); ligarDesl(pc, "e-lt", (v, fim) => { if (fim) { acao(["estilo"], () => s.larTerra = v); aplicarEstiloVivo(); } });
  pc.querySelectorAll("[data-t]").forEach(b => b.onclick = () => escolherArquivo("image/*", async f => { const id = await enviarImagem(f, 1024, true); acao(["estilo"], () => { s.tex = s.tex || {}; s.tex[b.dataset.t] = id; }); aplicarEstiloVivo(true); redesenharPainel(); }));
  pc.querySelectorAll("[data-tx]").forEach(b => b.onclick = () => { acao(["estilo"], () => { delete s.tex[b.dataset.tx]; }); aplicarEstiloVivo(true); redesenharPainel(); });
  pc.querySelector("#e-reset").onclick = async () => { if (!(await confirmar("Voltar todas as cores e texturas ao padrão do jogo?", "Voltar ao padrão"))) return; acao(["estilo"], () => { EST.estilo = {}; }); aplicarEstiloVivo(true); redesenharPainel(); };
}

/* ================================================================ arquivos: imagens e modelos */
function escolherArquivo(aceita, fn) { const i = document.createElement("input"); i.type = "file"; i.accept = aceita; i.onchange = () => { const f = i.files[0]; if (f) fn(f).catch?.(e => toast("Erro: " + e.message, 4)); }; i.click(); }
async function enviarImagem(f, max, quadrada) {
  if (!/^image\//.test(f.type)) throw new Error("escolha uma imagem");
  toast("Enviando imagem…", 10);
  const bmp = await createImageBitmap(f), k = Math.min(1, max / Math.max(bmp.width, bmp.height));
  let w = Math.round(bmp.width * k), h = Math.round(bmp.height * k);
  if (quadrada) { const p = 2 ** Math.round(Math.log2(Math.min(w, h))); w = h = Math.min(max, p); }   // texturas: potência de 2 se repetem melhor
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h; cv.getContext("2d").drawImage(bmp, 0, 0, w, h);
  let blob = await new Promise(r => cv.toBlob(r, "image/webp", 0.85)); if (!blob || blob.type !== "image/webp") blob = await new Promise(r => cv.toBlob(r, "image/jpeg", 0.85));
  const id = await back.enviarAsset(blob, f.name.replace(/\.\w+$/, "") + (blob.type === "image/webp" ? ".webp" : ".jpg")); toast("Imagem enviada"); return id;
}
async function enviarModelo() {
  escolherArquivo(".glb,model/gltf-binary", async f => {
    if (!/\.glb$/i.test(f.name)) throw new Error("use um arquivo .glb (GLTF binário)");
    if (f.size > 15 * 1048576) throw new Error("o modelo tem " + kb(f.size) + "; o limite é 15 MB");
    toast("Conferindo o modelo…", 20);
    const { GLTFLoader } = await import("../mapa/GLTFLoader.js"), buf = await f.arrayBuffer();
    const g = await new Promise((ok, erro) => new GLTFLoader().parse(buf.slice(0), "", ok, erro)); let tri = 0;
    g.scene.traverse(o => { if (o.isMesh && o.geometry) tri += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; });
    if (tri > 200000 && !(await confirmar(`Este modelo tem ${Math.round(tri / 1000)} mil triângulos e pode deixar o jogo lento no celular. Enviar mesmo assim?`, "Enviar"))) return;
    toast("Enviando " + f.name + "…", 30);
    const id = await back.enviarAsset(new Blob([buf], { type: "model/gltf-binary" }), f.name);
    OPC.modelo.asset = { id, nome: f.name, tam: f.size }; toast("Modelo enviado! Clique no mapa para colocar.", 4); redesenharPainel();
  });
}
function painelSubst(el) {
  const s = EST.subst, item = (k, nome, padrao) => { const c = s[k]; const a = c && (PAINEL_MODELOS_ASSETS.find(x => x.id === c.asset) || { nome: "modelo enviado" });
    return `<div class="ed-caixa"><b>${nome}</b><br>${c ? `<small>Usando: ${esc(a.nome)}</small>${campo("Altura", deslizador("u-" + k, 0.2, 8, 0.05, c.alt || padrao))}<label><input type="checkbox" id="u-c-${k}"${c.cores ? " checked" : ""}> Manter as cores variadas do jogo</label><button data-ux="${k}">Voltar ao padrão</button>` : `<small>Padrão do jogo.</small><br><button data-u="${k}"${OPC.modelo.asset ? "" : " disabled"}>Usar o modelo escolhido${OPC.modelo.asset ? " (" + esc(OPC.modelo.asset.nome) + ")" : ""}</button>`}</div>`; };
  el.innerHTML = item("arvore", "Todas as árvores", 2.3) + item("casa", "Todas as casas", 1.25) + `<small>Para milhares de cópias, use modelos bem leves (até ~2 mil triângulos).</small>`;
  const aplicar = () => X3.aplicarSubst(M, EST.subst).then(repovoar).catch(e => toast("Erro: " + e.message, 4));
  el.querySelectorAll("[data-u]").forEach(b => b.onclick = () => { const k = b.dataset.u; acao(["subst"], () => s[k] = { asset: OPC.modelo.asset.id, alt: k === "casa" ? 1.25 : 2.3, cores: true }); aplicar(); redesenharPainel(); });
  el.querySelectorAll("[data-ux]").forEach(b => b.onclick = () => { acao(["subst"], () => delete s[b.dataset.ux]); aplicar(); redesenharPainel(); });
  for (const k of ["arvore", "casa"]) { if (!s[k]) continue; ligarDesl(el, "u-" + k, (v, fim) => { if (fim) { acao(["subst"], () => s[k].alt = v); aplicar(); } }); el.querySelector("#u-c-" + k).onchange = e => { acao(["subst"], () => s[k].cores = e.target.checked); aplicar(); }; }
}

/* ================================================================ histórico, aprovação e publicação */
async function painelHistorico(pc) {
  pc.innerHTML = `<p class="ed-linha"><button id="h-salvar">💾 Salvar versão agora</button></p><div id="h-pub" class="ed-caixa"><small>Carregando…</small></div><h4>Versões</h4><div class="ed-lista" id="h-lista"><small>Carregando…</small></div>
    <p class="fraco">O histórico guarda até 40 versões (as mais antigas são apagadas automaticamente). Pedidos pendentes e a versão publicada nunca são apagados. Rascunhos e versões não vão para o jogo.</p>`;
  pc.querySelector("#h-salvar").onclick = async () => { const n = await perguntar("Descreva esta versão (opcional):", "", "Salvar versão"); if (n == null) return; await salvarAgora(); await back.salvarVersao(montarPacote(), n || "Versão manual"); toast("Versão salva"); redesenharPainel(); };
  try {
    const [pub, l] = await Promise.all([back.infoPublicado(), back.listarVersoes()]);
    const ph = pc.querySelector("#h-pub"); if (!ph) return;
    ph.innerHTML = pub ? `<b>No jogo agora:</b> versão de ${quandoTxt(pub.quando)} por ${esc(pub.autor)} · ${kb(pub.tam || 0)}${aprovador() ? ` <br><button class="perigo" id="h-desp">Tirar edições do jogo (voltar ao original)</button>` : ""}` : "<b>No jogo agora:</b> versão original (nenhuma edição publicada).";
    const dp = ph.querySelector("#h-desp"); if (dp) dp.onclick = async () => { if (!(await confirmar("O jogo voltará a ficar exatamente como nos arquivos originais. O histórico e o rascunho continuam guardados. Continuar?", "Tirar do jogo"))) return; await back.despublicar(); toast("Edições retiradas do jogo"); redesenharPainel(); };
    const lista = pc.querySelector("#h-lista");
    lista.innerHTML = l.map(v => {
      const tag = pub && pub.versao === v.id ? `<span class="ed-tag pub">no jogo</span>` : v.pedido === "pendente" ? `<span class="ed-tag pend">aguardando aprovação</span>` : v.pedido === "aprovado" ? `<span class="ed-tag">já publicada</span>` : v.pedido === "recusado" ? `<span class="ed-tag rec" title="${esc(v.motivo || "")}">recusada</span>` : "";
      return `<div class="ed-caixa" data-v="${esc(v.id)}"><div class="ed-linha"><span><b>${quandoTxt(v.quando)}</b> · ${esc(v.autor || "")}</span>${tag}</div><small>${esc(v.nota || "")}${v.pedido === "recusado" && v.motivo ? " · motivo: " + esc(v.motivo) : ""}</small>
        <div class="ed-linha" style="margin-top:4px"><button data-acao="ver">Resumo</button><button data-acao="rest">Restaurar no rascunho</button>${aprovador() && v.pedido === "pendente" ? `<button class="ok" data-acao="aprovar">Aprovar e publicar</button><button class="perigo" data-acao="recusar">Recusar</button>` : ""}${aprovador() && v.pedido !== "pendente" && !(pub && pub.versao === v.id) ? `<button data-acao="publ">Publicar esta</button>` : ""}</div></div>`;
    }).join("") || "<small>Nenhuma versão ainda.</small>";
    lista.onclick = async e => {
      const b = e.target.closest("[data-acao]"); if (!b) return; const id = b.closest("[data-v]").dataset.v, a = b.dataset.acao;
      if (a === "ver") { const E = await back.lerVersao(id); modal(`<h3>Resumo da versão</h3><ul>${resumo(E || {}).map(x => `<li>${esc(x)}</li>`).join("")}</ul><div class="acoes"><button>Fechar</button></div>`, c => c.querySelector("button").onclick = fecharModal); }
      if (a === "rest") { if (!(await confirmar("O rascunho atual será substituído por esta versão (ele fica salvo no histórico antes, por segurança). Continuar?", "Restaurar"))) return; await salvarAgora(); await back.salvarVersao(montarPacote(), "Antes de restaurar outra versão"); const E = await back.lerVersao(id); await back.salvarRascunho(E); try { localStorage.removeItem("atlasmacacu_ed_backup_" + JOGO); } catch {} pendente = false; location.reload(); }
      if (a === "aprovar" || a === "publ") { const E = await back.lerVersao(id); if (!(await confirmar(`<b>Publicar no jogo?</b> Todos os jogadores verão estas mudanças ao abrir o jogo:<ul>${resumo(E || {}).map(x => `<li>${esc(x)}</li>`).join("")}</ul>`, "Publicar"))) return; await back.aprovar(id); toast("Publicado no jogo! ✓", 4); redesenharPainel(); }
      if (a === "recusar") { const m = await perguntar("Motivo da recusa (aparece para a equipe):", "", "Recusar"); if (m == null) return; await back.recusar(id, m); redesenharPainel(); }
    };
  } catch (e) { const el = pc.querySelector("#h-lista"); if (el) el.innerHTML = "<small>Erro: " + esc(e.message) + "</small>"; }
}
async function pedirPublicacao() {
  await salvarAgora(); const E = montarPacote();
  modal(`<h3>Enviar para aprovação</h3><p>A conta <b>atlasmacacu@gmail.com</b> vai revisar e, se aprovar, as mudanças entram no jogo.</p><ul>${resumo(E).map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    <label>O que mudou? (ajuda quem vai aprovar)</label><textarea id="p-nota" rows="3"></textarea><div class="acoes"><button data-n>Cancelar</button><button class="pri" data-s>Enviar pedido</button></div>`, c => {
    c.querySelector("[data-n]").onclick = fecharModal;
    c.querySelector("[data-s]").onclick = async () => { const nota = c.querySelector("#p-nota").value; fecharModal(); try { await back.pedirPublicacao(E, nota); toast("Pedido enviado para aprovação ✓", 4); } catch (e) { toast("Erro ao enviar: " + e.message, 5); } };
  });
}
async function publicar() {
  await salvarAgora(); const E = montarPacote(), tam = JSON.stringify(E).length;
  modal(`<h3>Publicar no jogo</h3><p>Todos os jogadores verão estas mudanças na próxima vez que abrirem o jogo (o pacote tem ${kb(tam)}).</p><ul>${resumo(E).map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    <label>Descrição da publicação</label><textarea id="p-nota" rows="2"></textarea><div class="acoes"><button data-n>Cancelar</button><button class="pri" data-s>Publicar agora</button></div>`, c => {
    c.querySelector("[data-n]").onclick = fecharModal;
    c.querySelector("[data-s]").onclick = async () => { const nota = c.querySelector("#p-nota").value; fecharModal(); try { await back.publicar(E, nota); toast("Publicado no jogo! ✓", 4); } catch (e) { toast("Erro ao publicar: " + e.message, 5); } };
  });
}

/* ================================================================ equipe */
async function painelEquipe(pc) {
  pc.innerHTML = `<p>Donos (sempre podem tudo, exceto aprovar): <b>joaogaspar1409@gmail.com</b>, <b>atlasmacacu@gmail.com</b>.<br>Só <b>atlasmacacu@gmail.com</b> aprova o que vai para o jogo.</p><div id="q-lista"><small>Carregando…</small></div>
    <h4>Adicionar pessoa</h4><input type="email" id="q-email" placeholder="email@gmail.com"><div class="ed-linha" style="margin-top:6px"><select id="q-papel"><option value="editar">Pode editar</option><option value="publicar">Pode editar e enviar para aprovação</option></select><button class="pri" id="q-add">Adicionar</button></div>
    <p class="fraco">A pessoa entra em editor.html com a conta Google desse e-mail. Sem estar na lista, ela não consegue ler nem salvar nada (as regras do Firebase bloqueiam).</p>`;
  let papeis = {};
  const desenhar = () => { pc.querySelector("#q-lista").innerHTML = `<div class="ed-lista">${Object.entries(papeis).map(([e, p]) => `<div class="it"><span>${esc(e)}</span><select data-e="${esc(e)}"><option value="editar"${p === "editar" ? " selected" : ""}>edita</option><option value="publicar"${p === "publicar" ? " selected" : ""}>edita e envia</option></select><button data-x="${esc(e)}">×</button></div>`).join("") || "<small>Ninguém além dos donos.</small>"}</div>`;
    pc.querySelectorAll("[data-e]").forEach(s => s.onchange = () => { papeis[s.dataset.e] = s.value; salvar(); }); pc.querySelectorAll("[data-x]").forEach(b => b.onclick = () => { delete papeis[b.dataset.x]; salvar(); desenhar(); }); };
  const salvar = () => back.salvarEquipe(papeis).then(() => toast("Equipe atualizada")).catch(e => toast("Erro: " + e.message, 4));
  try { papeis = await back.lerEquipe(); desenhar(); } catch (e) { pc.querySelector("#q-lista").innerHTML = "<small>Erro: " + esc(e.message) + "</small>"; }
  pc.querySelector("#q-add").onclick = () => { const e = pc.querySelector("#q-email").value.trim().toLowerCase(); if (!/^[^@\s]+@[^@\s]+\.\w+$/.test(e)) return toast("E-mail inválido"); papeis[e] = pc.querySelector("#q-papel").value; salvar(); desenhar(); pc.querySelector("#q-email").value = ""; };
}

/* ================================================================ testar como jogador (celular ou PC) */
function abrirTeste() {
  modal(`<h3>Testar o rascunho</h3><p class="fraco">O jogo abre com as suas edições, sem publicar nada e sem ir para o ranking.</p>
    <div class="ed-lista">
      <div class="it" data-t="cel"><span>📱 Celular em pé (390 × 844)</span></div>
      <div class="it" data-t="celd"><span>📱 Celular deitado (844 × 390)</span></div>
      <div class="it" data-t="tab"><span>📲 Tablet (820 × 1180)</span></div>
      <div class="it" data-t="pc"><span>💻 Computador (1366 × 768)</span></div>
      <div class="it" data-t="aba"><span>↗ Abrir em outra aba (tela inteira deste computador)</span></div>
    </div><div class="acoes"><button data-n>Fechar</button></div>`, c => {
    c.querySelector("[data-n]").onclick = fecharModal;
    c.querySelector(".ed-lista").onclick = async e => { const it = e.target.closest("[data-t]"); if (!it) return; await salvarAgora();
      try { localStorage.setItem("atlasmacacu_previa_" + JOGO, JSON.stringify(montarPacote())); } catch (err) { toast("Rascunho grande demais para a prévia local: " + err.message, 5); return; }
      const t = it.dataset.t, perfil = t === "pc" || t === "aba" ? "pc" : "celular", url = `index.html?previa=1&cap=${CAP}&modo=${perfil}${perfil === "celular" ? "&toque=1" : ""}${EDC.local() ? "&local=1" : ""}`;
      if (t === "aba") { open(url, "_blank"); fecharModal(); return; }
      const [w, h] = { cel: [390, 844], celd: [844, 390], tab: [820, 1180], pc: [1366, 768] }[t];
      fecharModal(); moldura(url, w, h, it.textContent.trim());
    };
  });
}
function moldura(url, w, h, nome) {
  const caixa = document.createElement("div"); caixa.style.cssText = "position:fixed;inset:0;z-index:90;background:#2b2a27;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px";
  const esc0 = () => Math.min((innerWidth - 40) / (w + 24), (innerHeight - 90) / (h + 24), 1);
  caixa.innerHTML = `<div style="color:#fff;font:700 14px Montserrat,sans-serif;display:flex;gap:10px;align-items:center">${esc(nome)} <button id="mf-girar" style="padding:4px 10px">↻ Girar</button><button id="mf-rec" style="padding:4px 10px">Recarregar</button><button id="mf-x" style="padding:4px 10px">✕ Fechar</button></div>
    <div id="mf-q" style="border:12px solid #111;border-radius:${w < 900 ? 34 : 12}px;background:#000;box-shadow:0 10px 40px rgba(0,0,0,.5);overflow:hidden"><iframe id="mf-if" src="${url}" style="border:0;display:block;background:#fff" allow="fullscreen; autoplay"></iframe></div>`;
  document.body.appendChild(caixa);
  const ajustar = () => { const k = esc0(), q = caixa.querySelector("#mf-q"), f = caixa.querySelector("#mf-if"); f.style.width = w + "px"; f.style.height = h + "px"; q.style.width = w * k + 24 + "px"; q.style.height = h * k + 24 + "px"; f.style.transform = `scale(${k})`; f.style.transformOrigin = "0 0"; };
  ajustar(); addEventListener("resize", ajustar);
  caixa.querySelector("#mf-x").onclick = () => { removeEventListener("resize", ajustar); caixa.remove(); };
  caixa.querySelector("#mf-rec").onclick = () => caixa.querySelector("#mf-if").contentWindow.location.reload();
  caixa.querySelector("#mf-girar").onclick = () => { [w, h] = [h, w]; ajustar(); };
}

/* ================================================================ tela do jogo (HUD): posição e tamanho por aparelho */
const ITENS_HUD = [["painel", "Onde estou?"], ["objetivo", "Missão"], ["hud-botoes", "Botões (missões, som, pausa)"], ["mini", "Mini mapa"], ["hud-status", "Placar (vidas, cartas, pontos)"],
  ["tempo-hud", "Tempo e temperatura (cap. 2)"], ["hud-nasc", "Nascentes"], ["dica", "Dica de controle"], ["rio-info", "Informação do rio"], ["aviso", "Avisos"], ["termo", "Termômetro (cap. 4)"],
  ["joy", "Joystick (toque)"], ["hud-acoes", "Botões de ação (pular, trocar…)"]].map(([id, nome]) => ({ id, nome }));
const APARELHOS = { celular: [["844x390", "Celular comum (844 × 390)"], ["740x360", "Celular pequeno (740 × 360)"], ["932x430", "Celular grande (932 × 430)"], ["1180x820", "Tablet deitado (1180 × 820)"]],
  pc: [["1366x768", "Notebook (1366 × 768)"], ["1280x720", "Tela pequena (1280 × 720)"], ["1920x1080", "Monitor Full HD (1920 × 1080)"]] };
const TELA = { perfil: "celular", tam: "844x390" };
const nomeItem = id => (ITENS_HUD.find(i => i.id === id) || {}).nome || id;
function painelTela(pc) {
  const hud = EST.hud[TELA.perfil] || {}, n = Object.keys(hud).length;
  pc.innerHTML = `<p>Arraste o mini mapa, o placar, os botões e os outros elementos da tela do jogo. Celular e computador têm arrumações separadas.</p>
    ${seg("perfil", [["celular", "📱 Celular"], ["pc", "💻 Computador"]], TELA.perfil)}
    ${campo("Tamanho da tela para testar", `<select id="tl-tam">${APARELHOS[TELA.perfil].map(([v, t]) => `<option value="${v}"${v === TELA.tam ? " selected" : ""}>${t}</option>`).join("")}</select>`)}
    <p><button class="pri" id="tl-abrir">📐 Abrir a tela do jogo para arrumar</button></p>
    <div class="ed-caixa"><b>${TELA.perfil === "celular" ? "Celular" : "Computador"}:</b> ${n ? `${n} elemento(s) com posição própria` : "arrumação padrão do jogo"}.
      ${n ? `<div class="ed-lista" style="margin-top:6px">${Object.entries(hud).map(([id, c]) => `<div class="it"><span>${esc(nomeItem(id))}${c.oc ? " (escondido)" : ""}</span><button data-tr="${id}" title="Voltar ao padrão">↺</button></div>`).join("")}</div><p><button class="perigo" id="tl-reset">Voltar tudo ao padrão neste aparelho</button></p>` : ""}</div>
    <p class="fraco">A arrumação do celular vale para celulares e tablets (telas de toque); a do computador, para telas com mouse. O jogo aplica o que for publicado.</p>`;
  ligarSeg(pc, "perfil", v => { TELA.perfil = v; TELA.tam = APARELHOS[v][0][0]; redesenharPainel(); });
  pc.querySelector("#tl-tam").onchange = e => TELA.tam = e.target.value;
  pc.querySelector("#tl-abrir").onclick = abrirEstudioTela;
  pc.querySelectorAll("[data-tr]").forEach(b => b.onclick = () => { acao(["hud"], () => { delete EST.hud[TELA.perfil][b.dataset.tr]; }); redesenharPainel(); });
  const rs = pc.querySelector("#tl-reset"); if (rs) rs.onclick = async () => { if (await confirmar("Voltar todos os elementos ao lugar padrão neste aparelho?", "Voltar ao padrão")) { acao(["hud"], () => { EST.hud[TELA.perfil] = {}; }); redesenharPainel(); } };
}
let ESTUDIO = null;
async function abrirEstudioTela() {
  await salvarAgora();
  try { localStorage.setItem("atlasmacacu_previa_" + JOGO, JSON.stringify(montarPacote())); } catch (e) { toast("Não consegui preparar a prévia: " + e.message, 5); return; }
  const perfil = TELA.perfil, [w, h] = TELA.tam.split("x").map(Number);
  EST.hud[perfil] = EST.hud[perfil] || {};
  const url = `index.html?previa=1&hudedit=1&cap=${CAP}&modo=${perfil}${perfil === "celular" ? "&toque=1" : ""}${EDC.local() ? "&local=1" : ""}`;
  const caixa = document.createElement("div"); caixa.id = "ed-estudio";
  caixa.style.cssText = "position:fixed;inset:0;z-index:85;background:#2b2a27;display:grid;grid-template-columns:1fr 300px";
  caixa.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-width:0;overflow:hidden">
      <div style="color:#fff;font:700 13px Montserrat,sans-serif">${esc(APARELHOS[perfil].find(a => a[0] === TELA.tam)[1])} · arraste as caixas; puxe o quadradinho do canto para mudar o tamanho</div>
      <div id="es-q" style="border:10px solid #111;border-radius:${perfil === "celular" ? 28 : 8}px;background:#000;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.5)"><iframe id="es-if" src="${url}" style="border:0;display:block;background:#fff;transform-origin:0 0"></iframe></div></div>
    <aside style="background:#fffdf7;border-left:2px solid #1d1d1b;padding:12px;overflow:auto;font:14px Montserrat,system-ui,sans-serif">
      <h3 style="margin:0 0 4px">Tela do jogo · ${perfil === "celular" ? "Celular" : "Computador"}</h3><p id="es-st" class="fraco" style="margin:0 0 8px">Abrindo o jogo…</p>
      <div id="es-sel"></div><h4>Elementos</h4><div class="ed-lista" id="es-lista"></div><div id="es-sob"></div>
      <p class="ed-linha" style="margin-top:12px"><button id="es-desf">↶ Desfazer</button><button class="pri" id="es-ok">Concluir</button></p></aside>`;
  raiz.appendChild(caixa);
  const fr = caixa.querySelector("#es-if");
  const ajustar = () => { const area = caixa.firstElementChild, k = Math.min((area.clientWidth - 40) / (w + 20), (area.clientHeight - 70) / (h + 20), 1); fr.style.width = w + "px"; fr.style.height = h + "px"; fr.style.transform = `scale(${k})`; const q = caixa.querySelector("#es-q"); q.style.width = w * k + 20 + "px"; q.style.height = h * k + 20 + "px"; };
  ajustar(); addEventListener("resize", ajustar);
  let camada = null, selId = null, antes = clone(EST.hud);
  const fechar = () => { removeEventListener("resize", ajustar); clearInterval(sobT); if (camada) camada.destruir(); caixa.remove(); ESTUDIO = null; redesenharPainel(); };
  caixa.querySelector("#es-ok").onclick = fechar;
  caixa.querySelector("#es-desf").onclick = () => { desfazer(); if (camada) camada.aplicar(); desenharLista(); desenharSel(); };
  const confirmarMudanca = () => { const depois = clone(EST.hud), a = antes; antes = depois; if (EDC.igual(a, depois)) return; empilhar({ desfazer: () => DOM.hud.rest(clone(a)), refazer: () => DOM.hud.rest(clone(depois)) }); };
  function desenharLista() {
    const hud = EST.hud[perfil] || {};
    caixa.querySelector("#es-lista").innerHTML = ITENS_HUD.map(i => `<div class="it${i.id === selId ? " sel" : ""}" data-i="${i.id}"><span>${esc(i.nome)}</span><small>${hud[i.id] ? (hud[i.id].oc ? "escondido" : "movido") : ""}</small></div>`).join("");
  }
  function desenharSel() {
    const el = caixa.querySelector("#es-sel"); if (!selId || !camada) { el.innerHTML = `<div class="ed-caixa"><small>Clique numa caixa laranja (ou na lista) para escolher um elemento.</small></div>`; return; }
    const s = camada.escala(selId), oc = camada.oculto(selId);
    el.innerHTML = `<div class="ed-caixa"><b>${esc(nomeItem(selId))}</b>${campo("Tamanho", deslizador("es-s", 30, 300, 5, Math.round(s * 100), v => v + "%"))}
      <label><input type="checkbox" id="es-oc"${oc ? " checked" : ""}> Esconder neste aparelho</label><p><button id="es-rs">Voltar ao lugar padrão</button></p></div>`;
    ligarDesl(el, "es-s", (v, fim) => { camada.definirEscala(selId, v / 100); alterado(); if (fim) { confirmarMudanca(); desenharLista(); } }, v => v + "%");
    el.querySelector("#es-oc").onchange = e => { camada.ocultar(selId, e.target.checked); alterado(); confirmarMudanca(); desenharLista(); };
    el.querySelector("#es-rs").onclick = () => { camada.resetar(selId); alterado(); confirmarMudanca(); desenharLista(); desenharSel(); };
  }
  caixa.querySelector("#es-lista").onclick = e => { const it = e.target.closest("[data-i]"); if (it && camada) camada.selecionar(it.dataset.i); };
  const sobT = setInterval(() => { if (!camada) return; const s = camada.sobrepostos(); caixa.querySelector("#es-sob").innerHTML = s.length ? `<div class="ed-caixa" style="border-color:#e53935"><b style="color:#b3261e">Sobrepostos:</b><br><small>${s.map(([a, b]) => esc(nomeItem(a)) + " × " + esc(nomeItem(b))).join("<br>")}</small></div>` : `<p class="fraco">✓ Nenhum elemento sobreposto.</p>`; }, 500);
  desenharLista(); desenharSel();
  // espera o jogo abrir dentro da moldura
  for (let i = 0; i < 400 && caixa.isConnected; i++) { await new Promise(r => setTimeout(r, 300)); try { if (fr.contentWindow.__hudPronto) break; } catch {} }
  if (!caixa.isConnected) return;
  const { criarCamada } = await import("./hud-editor.js?v=1");
  camada = criarCamada(fr, {
    itens: ITENS_HUD, hudPerfil: () => (EST.hud[perfil] = EST.hud[perfil] || {}), hudTodo: () => EST.hud, canvasHud: () => ({}), padraoCanvas: {},
    aoMudar: (id, fim) => { alterado(); if (fim) { confirmarMudanca(); desenharLista(); desenharSel(); } },
    aoSelecionar: id => { selId = id; desenharLista(); desenharSel(); }
  });
  ESTUDIO = { camada, atualizar: () => { camada.aplicar(); desenharLista(); desenharSel(); } };
  caixa.querySelector("#es-st").textContent = "Pronto. Elementos que aparecem só em alguns capítulos (como o termômetro) também estão à mostra aqui.";
}

window.__editor = { EST_: EST, abrirEstudioTela, TELA, CAM, TRAB, EST, montarPacote, salvarAgora, get M() { return M; }, get SEL() { return SEL; }, selecionar, escolherFerramenta, desfazer, refazer, OPC, PINOS: () => PINOS, pontoTerreno, telaDe, irPara };
