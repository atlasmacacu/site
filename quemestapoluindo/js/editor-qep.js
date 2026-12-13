// ===== EDITOR DO "QUEM ESTÁ POLUINDO?" =====
// Posições (tarefas, atalhos, sabotagens e Base) num mapa em que se arrasta, textos, Tarefas do Atlas, frases e cards,
// com prévia ao vivo. Login Google obrigatório; o jogo só muda quando atlasmacacu@gmail.com aprova.
import * as Nuvem from "./edicao-nuvem.js?v=1";
const JOGO = "quemestapoluindo", EDC = window.EDICAO, clone = EDC.clone;
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const quandoTxt = ms => new Date(ms).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
const kb = n => n > 1048576 ? (n / 1048576).toFixed(1).replace(".", ",") + " MB" : Math.max(1, Math.round(n / 1024)) + " KB";
const ORIG = clone({ QEP: window.QEP });
let TRAB = null, back = null, papel = null;

const raiz = document.createElement("div"); raiz.id = "ed"; document.body.appendChild(raiz);
raiz.innerHTML = `
<div id="ed-login" class="ed-tela"><div class="ed-cartao"><h2>Editor · Quem está poluindo?</h2><p class="fraco">Área restrita à equipe do Atlas Macacu.</p><p id="ed-login-msg">Conectando…</p>
  <button id="ed-entrar" class="pri g" style="display:none"><b>G</b> Entrar com Google</button><p><button id="ed-sair0" style="display:none">Trocar de conta</button></p></div></div>
<div id="ed-app" style="display:none">
  <header id="ed-topo"><span class="marca">Editor <i>·</i> <span>Quem está poluindo?</span></span><span id="ed-status">Salvo</span>
    <button id="ed-desfazer" title="Desfazer (Ctrl+Z)">↶</button><button id="ed-refazer" title="Refazer (Ctrl+Y)">↷</button><span class="esp"></span>
    <button id="ed-hist">🕘 Histórico</button><button id="ed-equipe" style="display:none">👥 Equipe</button><button id="ed-publicar" class="pri">Enviar para aprovação</button><span id="ed-usuario"></span></header>
  <div id="ed-trav-corpo"><nav id="ed-secoes"></nav><main id="ed-form"></main>
    <section id="ed-prev"><div class="barra"><select id="pv-fase"><option value="treino">Modo treino</option><option value="bots">Com o computador</option><option value="menu">Menu</option></select><select id="pv-disp"><option value="cel">📱 Celular deitado</option><option value="celv">📱 Celular em pé</option><option value="pc">💻 Computador</option></select><button id="pv-atu">↻ Atualizar prévia</button><button id="pv-aba">↗ Aba</button></div><div class="palco"><div class="moldura"><iframe id="pv-if" title="Prévia do jogo"></iframe></div></div></section>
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
  montarSecoes(); montarPrevia(); abrir("mapa");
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
const TIPOS = { frasco: "Medir a água (frasco)", separar: "Separar o lixo", plantar: "Plantar mudas", rochas: "Classificar rochas", encosta: "Conter a erosão", retro: "Conter retroescavadeiras", estacao: "Estação meteorológica", balao: "Balão meteorológico", sirene: "Sirene da Defesa Civil", aceiro: "Fazer aceiro", apagar: "Apagar fogo", conversa: "Conversa sobre queimar lixo", desobstruir: "Desobstruir afluente" };
const ESFERAS = { hidrosfera: "💧 Hidrosfera", litosfera: "🪨 Litosfera", atmosfera: "☁️ Atmosfera", pirosfera: "🔥 Pirosfera" };
function montarSecoes() {
  $("#ed-secoes").innerHTML = `<h4>Mapa</h4><div class="ed-lista"><div class="it" data-s="mapa"><span>🗺️ Posições no mapa</span></div></div>
    <h4>Conteúdo</h4><div class="ed-lista"><div class="it" data-s="tarefas"><span>✋ Tarefas</span></div><div class="it" data-s="atlas"><span>📖 Tarefas do Atlas</span></div><div class="it" data-s="sab"><span>☠️ Sabotagens</span></div>
    <div class="it" data-s="atalhos"><span>🥾 Atalhos (trilhas)</span></div><div class="it" data-s="vida"><span>🌎 Cards “Na vida real”</span></div><div class="it" data-s="frases"><span>💬 Frases das reuniões</span></div><div class="it" data-s="textos"><span>📝 Textos dos papéis e Base</span></div></div>
    <h4>Publicação</h4><div class="ed-lista"><div class="it" data-s="__historico"><span>🕘 Histórico e pedidos</span></div>${papel === "dono" ? `<div class="it" data-s="__equipe"><span>👥 Equipe</span></div>` : ""}</div>`;
  $("#ed-secoes").onclick = e => { const it = e.target.closest("[data-s]"); if (it) abrir(it.dataset.s); };
  marcarSecao();
}
function marcarSecao() { raiz.querySelectorAll("#ed-secoes .it").forEach(i => i.classList.toggle("sel", i.dataset.s === ATUAL)); }
function abrir(s) { fecharCampo(); ATUAL = s; marcarSecao(); redesenhar(); }
function redesenhar() {
  const el = $("#ed-form"), s = ATUAL || "mapa", rolar = el.scrollTop; el.innerHTML = "";
  if (s === "mapa") formMapa(el); else if (s === "tarefas") formTarefas(el); else if (s === "atlas") formAtlas(el); else if (s === "sab") formSab(el);
  else if (s === "atalhos") formAtalhos(el); else if (s === "vida") formVida(el); else if (s === "frases") formFrases(el); else if (s === "textos") formTextos(el);
  else if (s === "__historico") formHistorico(el); else if (s === "__equipe") formEquipe(el);
  el.scrollTop = rolar;
}
const pegar = cam => cam.reduce((a, k) => a == null ? a : a[k], TRAB);
function definir(cam, v) { const pai = pegar(cam.slice(0, -1)); pai[cam[cam.length - 1]] = v; }
function editar(cam, v) { campoEditando(cam.join("/")); definir(cam, v); alterado(); }
const Qt = () => TRAB.QEP;
function sel(el, cam, rot, opcoes) {
  const v = pegar(cam); const d = h(`<div class="ed-campo"><label>${esc(rot)}</label><select>${Object.entries(opcoes).map(([k, n]) => `<option value="${esc(k)}"${k === v ? " selected" : ""}>${esc(n)}</option>`).join("")}</select></div>`);
  d.querySelector("select").onchange = e => acao(() => definir(cam, e.target.value)); el.appendChild(d); return d;
}
function marca(el, cam, rot) { const d = h(`<label class="ed-chk"><input type="checkbox"${pegar(cam) ? " checked" : ""}> ${esc(rot)}</label>`); d.querySelector("input").onchange = e => acao(() => definir(cam, e.target.checked)); el.appendChild(d); }
function posicao(el, cam, rot = "Posição no mapa") {
  const lin = h(`<div class="ed-linha" style="align-items:flex-end"></div>`); num(lin, [...cam, "x"], "x", "", 0.1); num(lin, [...cam, "z"], "z", "", 0.1);
  const b = h(`<button title="Ver e arrastar no mapa">🗺️ No mapa</button>`); b.onclick = () => { MAPA.foco = cam.join("/"); abrir("mapa"); }; lin.appendChild(b);
  const box = h(`<div class="ed-campo"><label>${esc(rot)} <em>unidades do mapa (1 ≈ 40 m)</em></label></div>`); box.appendChild(lin); el.appendChild(box);
}

/* ---------------------------------------------------------------- formulários */
function formTarefas(el) {
  el.appendChild(h(`<div><h2>Tarefas dos Guardiões</h2><p class="fraco">Cada tarefa é um minijogo num lugar real. O “Saiba mais” aparece no fim e deve vir do Atlas, com a página. Cada jogador recebe tarefas de tipos diferentes, sorteadas.</p></div>`));
  lista(el, ["QEP", "tarefas"], "Tarefa", (box, c) => {
    const T = pegar(c); box.querySelector("b").textContent = `${ESFERAS[T.esfera] || ""} ${T.nome} · ${T.lugar}`;
    txt(box, [...c, "nome"], "Nome da tarefa"); txt(box, [...c, "lugar"], "Lugar (aparece na lista e nas reuniões)");
    const lin = h(`<div class="ed-linha"></div>`); sel(lin, [...c, "esfera"], "Geoesfera", ESFERAS); sel(lin, [...c, "tipo"], "Minijogo", TIPOS); box.appendChild(lin);
    posicao(box, c); txt(box, [...c, "saiba"], "Saiba mais", true); num(box, [...c, "pag"], "Página do Atlas", "", 1);
  }, () => ({ id: "t" + Date.now().toString(36), esfera: "hidrosfera", nome: "Nova tarefa", lugar: "Sede", x: Qt().base.x + 10, z: Qt().base.z + 10, tipo: "frasco", saiba: "", pag: 75 }));
}
function formAtlas(el) {
  el.appendChild(h(`<div><h2>Tarefas do Atlas</h2><p class="fraco">Perguntas cuja resposta está no Atlas (impresso: o jogo indica a página; digital: botão “Abrir no Atlas”). Cada jogador recebe uma Tarefa do Atlas, que vale o dobro. Uma pergunta por tarefa.</p></div>`));
  const A = Qt().atlas;
  for (const T of Qt().tarefas) {
    const box = h(`<div class="ed-pergunta"><div class="ed-linha"><b style="flex:1">${esc(T.nome)} · ${esc(T.lugar)}</b></div></div>`), c = ["QEP", "atlas", T.id];
    if (!A[T.id]) { const b = h(`<button>+ Criar pergunta do Atlas</button>`); b.onclick = () => { acao(() => { Qt().atlas[T.id] = { perg: "", op: ["", "", "", ""], ok: 0, pag: T.pag, onde: "" }; }); redesenhar(); }; box.appendChild(b); el.appendChild(box); continue; }
    const x = h(`<button class="perigo" title="Excluir pergunta">×</button>`); x.onclick = async () => { if (await confirmar("Excluir esta pergunta do Atlas?", "Excluir")) { acao(() => { delete Qt().atlas[T.id]; }); redesenhar(); } }; box.querySelector(".ed-linha").appendChild(x);
    txt(box, [...c, "perg"], "Pergunta", true);
    const P = pegar(c), ops = h(`<div class="ed-campo"><label>Alternativas <em>marque a correta</em></label><div></div></div>`), cx = ops.querySelector("div");
    P.op.forEach((o, i) => { const lin = h(`<div class="ed-opcao"><input type="radio" name="a${T.id}"${P.ok === i ? " checked" : ""} title="Correta"><input type="text"></div>`); const [r, t] = [lin.querySelector("[type=radio]"), lin.querySelector("[type=text]")]; t.value = o; t.oninput = () => editar([...c, "op", i], t.value); t.onblur = fecharCampo; r.onchange = () => acao(() => definir([...c, "ok"], i)); cx.appendChild(lin); });
    box.appendChild(ops); const lin = h(`<div class="ed-linha"></div>`); num(lin, [...c, "pag"], "Página do Atlas", "", 1); txt(lin, [...c, "onde"], "Onde procurar na página"); box.appendChild(lin);
    el.appendChild(box);
  }
}
function formSab(el) {
  el.appendChild(h(`<div><h2>Sabotagens</h2><p class="fraco">Ganho = quanto o índice de poluição sobe na hora. Crise = segundos para resolver (se acabar, o Sabotador vence). Os lugares possíveis podem ser arrastados no mapa.</p></div>`));
  for (const [k, S] of Object.entries(Qt().sabotagens)) {
    const box = h(`<div class="ed-pergunta"><b>${esc(S.icone)} ${esc(S.nome)}</b></div>`), c = ["QEP", "sabotagens", k];
    txt(box, [...c, "nome"], "Nome"); txt(box, [...c, "desc"], "Descrição (menu do Sabotador)", true);
    const lin = h(`<div class="ed-linha"></div>`); num(lin, [...c, "ganho"], "Ganho de poluição", "", 1); if (S.crise != null) num(lin, [...c, "crise"], "Crise (s)", "", 1); if (S.porSeg != null) num(lin, [...c, "porSeg"], "Poluição por segundo", "", 0.01); if (S.dura != null) num(lin, [...c, "dura"], "Duração (s)", "", 1); box.appendChild(lin);
    box.appendChild(h(`<h4>Lugares possíveis</h4>`));
    lista(box, [...c, "onde"], "Lugar", (b2, c2) => { txt(b2, [...c2, "lugar"], "Nome do lugar"); posicao(b2, c2); }, () => ({ x: Qt().base.x, z: Qt().base.z, lugar: "Novo lugar" }));
    el.appendChild(box);
  }
}
function formAtalhos(el) {
  el.appendChild(h(`<div><h2>Atalhos (trilhas e passagens)</h2><p class="fraco">Ligam regiões distantes. “Só o Sabotador” = escondido dos Guardiões (eles não veem a placa).</p></div>`));
  lista(el, ["QEP", "atalhos"], "Atalho", (box, c) => {
    const A = pegar(c); box.querySelector("b").textContent = `${A.sab ? "☠ " : ""}${A.a.nome} ↔ ${A.b.nome}`;
    marca(box, [...c, "sab"], "Só o Sabotador conhece");
    txt(box, [...c, "a", "nome"], "Ponta A: nome"); posicao(box, [...c, "a"], "Ponta A"); txt(box, [...c, "b", "nome"], "Ponta B: nome"); posicao(box, [...c, "b"], "Ponta B");
  }, () => ({ id: "a" + Date.now().toString(36), a: { x: Qt().base.x + 5, z: Qt().base.z, nome: "Sede" }, b: { x: Qt().base.x + 60, z: Qt().base.z + 60, nome: "Novo lugar" }, sab: false }));
}
function formVida(el) {
  el.appendChild(h(`<div><h2>Cards “Na vida real”</h2><p class="fraco">Aparecem no Relatório Ambiental do fim da partida, um para cada sabotagem que aconteceu.</p></div>`));
  for (const [k, V] of Object.entries(Qt().vidaReal)) { const box = h(`<div class="ed-pergunta"><b>${esc(Qt().sabotagens[k]?.icone || "")} ${esc(V.titulo)}</b></div>`), c = ["QEP", "vidaReal", k]; txt(box, [...c, "titulo"], "Título"); txt(box, [...c, "txt"], "Texto", true); txt(box, [...c, "pag"], "Página(s) do Atlas"); el.appendChild(box); }
}
function formFrases(el) {
  el.appendChild(h(`<div><h2>Frases prontas das reuniões</h2><p class="fraco">Use [lugar], [jogador] e [tarefa]: viram listas para escolher. As frases prontas deixam a conversa segura e fácil no tablet.</p></div>`));
  Qt().frases.forEach((f, i) => { const d = h(`<div class="ed-linha"></div>`); txt(d, ["QEP", "frases", i], `Frase ${i + 1}`); const x = h(`<button class="perigo">×</button>`); x.onclick = () => { acao(() => Qt().frases.splice(i, 1)); redesenhar(); }; d.appendChild(x); el.appendChild(d); });
  const b = h(`<p><button>+ Adicionar frase</button></p>`); b.querySelector("button").onclick = () => { acao(() => Qt().frases.push("Nova frase sobre [lugar].")); redesenhar(); }; el.appendChild(b);
}
function formTextos(el) {
  el.appendChild(h(`<div><h2>Textos dos papéis e Base</h2></div>`));
  txt(el, ["QEP", "textos", "guardiao"], "Ao sortear: Guardião", true); txt(el, ["QEP", "textos", "sabotador"], "Ao sortear: Sabotador", true); txt(el, ["QEP", "textos", "isolado"], "Quando é isolado", true);
  el.appendChild(h(`<h4>Base da Expedição (início e botão de emergência)</h4>`)); txt(el, ["QEP", "base", "nome"], "Nome"); txt(el, ["QEP", "base", "lugar"], "Lugar (nas frases)"); posicao(el, ["QEP", "base"]);
}

/* ---------------------------------------------------------------- mapa com pinos que se arrastam */
const MAPA = { img: null, zoom: 1, cx: 500, cz: 490, sel: null, foco: null, arr: null, ver: { tar: true, sab: true, at: true } };
function pinos() {
  const p = [], Q = Qt();
  p.push({ cam: ["QEP", "base"], txt: "🔔 " + Q.base.nome, cor: "#f6dcc5", tipo: "base" });
  if (MAPA.ver.tar) Q.tarefas.forEach((t, i) => p.push({ cam: ["QEP", "tarefas", i], txt: `${ESFERAS[t.esfera]?.split(" ")[0] || "✋"} ${t.nome} · ${t.lugar}`, cor: "#ffd23f", tipo: "tar" }));
  if (MAPA.ver.at) Q.atalhos.forEach((a, i) => { for (const e of ["a", "b"]) p.push({ cam: ["QEP", "atalhos", i, e], txt: `🥾 ${a.sab ? "☠ " : ""}${a[e].nome} → ${a[e === "a" ? "b" : "a"].nome}`, cor: a.sab ? "#c8413b" : "#89ac58", tipo: "at", par: ["QEP", "atalhos", i, e === "a" ? "b" : "a"] }); });
  if (MAPA.ver.sab) for (const [k, S] of Object.entries(Q.sabotagens)) S.onde.forEach((o, i) => p.push({ cam: ["QEP", "sabotagens", k, "onde", i], txt: `${S.icone} ${S.nome} · ${o.lugar}`, cor: "#f6a49c", tipo: "sab" }));
  return p;
}
function formMapa(el) {
  el.innerHTML = `<h2>Posições no mapa</h2><p class="fraco">Arraste os pinos. Roda do mouse (ou os botões) aproxima. Clique num pino para ver o nome e editar. Confira na prévia se o lugar é alcançável (dentro do município e sem paredão).</p>
    <div class="ed-linha"><label class="ed-chk"><input type="checkbox" data-v="tar"${MAPA.ver.tar ? " checked" : ""}> Tarefas</label><label class="ed-chk"><input type="checkbox" data-v="sab"${MAPA.ver.sab ? " checked" : ""}> Sabotagens</label><label class="ed-chk"><input type="checkbox" data-v="at"${MAPA.ver.at ? " checked" : ""}> Atalhos</label>
    <span style="flex:1"></span><button id="mp-mais">＋</button><button id="mp-menos">－</button><button id="mp-tudo">Município inteiro</button></div>
    <canvas id="mp-cv" style="width:100%;border:2px solid #1d1d1b;touch-action:none;cursor:grab"></canvas><div id="mp-info" class="ed-caixa"><small>Nenhum pino selecionado.</small></div>`;
  const cv = el.querySelector("#mp-cv"), W = cv.clientWidth || 600; cv.width = W * 2; cv.height = W * 2 * 0.98; cv.style.height = W * 0.98 + "px";
  const c = cv.getContext("2d"), DW = 1000, DH = 978.4;
  if (!MAPA.img) { MAPA.img = new Image(); MAPA.img.src = "../expedicao/mapa/textura.jpg?v=7"; MAPA.img.onload = () => des(); }
  if (MAPA.foco) { const p = pegar(MAPA.foco.split("/").map(x => /^\d+$/.test(x) ? +x : x)); if (p) { MAPA.cx = p.x; MAPA.cz = p.z; MAPA.zoom = 5; MAPA.sel = MAPA.foco; } MAPA.foco = null; }
  const esc_ = () => cv.width / DW * MAPA.zoom, aTela = (x, z) => [(x - MAPA.cx) * esc_() + cv.width / 2, (z - MAPA.cz) * esc_() + cv.height / 2], aMapa = (sx, sy) => [(sx - cv.width / 2) / esc_() + MAPA.cx, (sy - cv.height / 2) / esc_() + MAPA.cz];
  const ponto = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
  function des() {
    c.fillStyle = "#eee"; c.fillRect(0, 0, cv.width, cv.height);
    if (MAPA.img && MAPA.img.complete) { const [x0, y0] = aTela(0, 0), [x1, y1] = aTela(DW, DH); c.drawImage(MAPA.img, x0, y0, x1 - x0, y1 - y0); }
    const P = pinos();
    for (const p of P) if (p.tipo === "at" && p.cam[3] === "a") { const a = pegar(p.cam), b = pegar(p.par), [ax, ay] = aTela(a.x, a.z), [bx, by] = aTela(b.x, b.z); c.strokeStyle = p.cor; c.setLineDash([8, 6]); c.lineWidth = 3; c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by); c.stroke(); c.setLineDash([]); }
    for (const p of P) { const o = pegar(p.cam), [x, y] = aTela(o.x, o.z), s = p.cam.join("/") === MAPA.sel; c.fillStyle = p.cor; c.strokeStyle = s ? "#e0782f" : "#1d1d1b"; c.lineWidth = s ? 6 : 3; c.beginPath(); c.arc(x, y, s ? 14 : 10, 0, 7); c.fill(); c.stroke();
      if (s || MAPA.zoom >= 4) { c.font = "700 22px Montserrat,sans-serif"; c.lineWidth = 5; c.strokeStyle = "#fff"; c.strokeText(p.txt, x + 16, y - 10); c.fillStyle = "#1d1d1b"; c.fillText(p.txt, x + 16, y - 10); } }
  }
  const info = () => { const box = el.querySelector("#mp-info"); if (!MAPA.sel) { box.innerHTML = "<small>Nenhum pino selecionado.</small>"; return; } const cam = MAPA.sel.split("/").map(x => /^\d+$/.test(x) ? +x : x), p = pinos().find(q => q.cam.join("/") === MAPA.sel); box.innerHTML = `<b>${esc(p ? p.txt : "")}</b>`; posicao(box, cam); };
  const achar = (sx, sy) => { let m = null, d = 22; for (const p of pinos()) { const o = pegar(p.cam), [x, y] = aTela(o.x, o.z), e = Math.hypot(x - sx, y - sy); if (e < d) { d = e; m = p; } } return m; };
  cv.onpointerdown = e => { const [sx, sy] = ponto(e), p = achar(sx, sy); cv.setPointerCapture(e.pointerId);
    if (p) { MAPA.sel = p.cam.join("/"); MAPA.arr = { tipo: "pino", cam: p.cam, antes: clone(TRAB) }; } else MAPA.arr = { tipo: "pan", sx, sy, cx: MAPA.cx, cz: MAPA.cz }; des(); info(); };
  cv.onpointermove = e => { if (!MAPA.arr) return; const [sx, sy] = ponto(e);
    if (MAPA.arr.tipo === "pan") { MAPA.cx = MAPA.arr.cx - (sx - MAPA.arr.sx) / esc_(); MAPA.cz = MAPA.arr.cz - (sy - MAPA.arr.sy) / esc_(); }
    else { const [x, z] = aMapa(sx, sy), o = pegar(MAPA.arr.cam); o.x = Math.round(x * 10) / 10; o.z = Math.round(z * 10) / 10; MAPA.arr.mexeu = true; }
    des(); };
  cv.onpointerup = () => { const a = MAPA.arr; MAPA.arr = null; if (a && a.tipo === "pino" && a.mexeu) { PILHA.push([a.antes, clone(TRAB)]); REFAZ.length = 0; botoesDesfazer(); alterado(); info(); } };
  cv.onwheel = e => { e.preventDefault(); MAPA.zoom = Math.max(1, Math.min(16, MAPA.zoom * (e.deltaY < 0 ? 1.25 : 0.8))); des(); };
  el.querySelector("#mp-mais").onclick = () => { MAPA.zoom = Math.min(16, MAPA.zoom * 1.5); des(); }; el.querySelector("#mp-menos").onclick = () => { MAPA.zoom = Math.max(1, MAPA.zoom / 1.5); des(); };
  el.querySelector("#mp-tudo").onclick = () => { MAPA.zoom = 1; MAPA.cx = 500; MAPA.cz = 490; des(); };
  el.querySelectorAll("[data-v]").forEach(i => i.onchange = () => { MAPA.ver[i.dataset.v] = i.checked; des(); });
  des(); info();
}

/* ---------------------------------------------------------------- prévia (celular ou PC) */
let prevT = 0;
function montarPrevia() {
  $("#pv-fase").onchange = recarregarPrevia; $("#pv-disp").onchange = recarregarPrevia; $("#pv-atu").onclick = recarregarPrevia;
  $("#pv-aba").onclick = async () => { await salvarAgora(); open(urlPrevia(), "_blank"); };
  addEventListener("resize", ajustarPrevia); recarregarPrevia();
}
function urlPrevia() { const v = $("#pv-fase").value, loc = (EDC.local() ? "&local=1" : "") + ($("#pv-disp").value !== "pc" ? "&toque=1&modo=celular" : "&modo=pc"); return `index.html?previa=1${v === "treino" ? "&auto=treino" : v === "bots" ? "&auto=5" : ""}${loc}`; }
function agendarPrevia() { clearTimeout(prevT); prevT = setTimeout(recarregarPrevia, 4000); }
function recarregarPrevia() { try { localStorage.setItem("atlasmacacu_previa_" + JOGO, JSON.stringify(montarPacote())); } catch {} const f = $("#pv-if"); f.src = urlPrevia() + "&t=" + Date.now(); ajustarPrevia(); }
function ajustarPrevia() {
  const [w, h2] = { cel: [844, 390], celv: [390, 844], pc: [1280, 720] }[$("#pv-disp").value], palco = $("#ed-prev .palco"), m = $("#ed-prev .moldura"), f = $("#pv-if");
  const k = Math.min((palco.clientWidth - 30) / (w + 20), (palco.clientHeight - 30) / (h2 + 20), 1);
  f.style.width = w + "px"; f.style.height = h2 + "px"; f.style.transform = `scale(${k})`; m.style.width = w * k + 20 + "px"; m.style.height = h2 * k + 20 + "px"; m.classList.toggle("pc", w > 1000);
}
function resumo(E) {
  const n = (E.raiz || []).length; if (!n) return ["Nenhuma alteração em relação ao jogo original."];
  const NOME = { tarefas: "Tarefas", atlas: "Tarefas do Atlas", sabotagens: "Sabotagens", atalhos: "Atalhos", vidaReal: "Cards Na vida real", frases: "Frases das reuniões", textos: "Textos dos papéis", base: "Base da Expedição" };
  const g = {}; for (const [c] of E.raiz) { const k = NOME[c[1]] || c[1]; g[k] = (g[k] || 0) + 1; } return Object.entries(g).map(([k, v]) => `${k} (${v} alteração${v > 1 ? "ões" : ""})`);
}
window.__editorQ = { get TRAB() { return TRAB; }, montarPacote, salvarAgora, abrir, desfazer, refazer };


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
