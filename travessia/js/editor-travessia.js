// ===== EDITOR DA TRAVESSIA DE MACACU =====
// Textos, perguntas, personagens, dificuldades, obstáculos e cores, com prévia ao vivo (celular ou PC).
// Login Google obrigatório; rascunho salvo automaticamente; o jogo só muda quando atlasmacacu@gmail.com aprova.
import * as Nuvem from "./edicao-nuvem.js?v=1";
const JOGO = "travessia", EDC = window.EDICAO, clone = EDC.clone;
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const quandoTxt = ms => new Date(ms).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
const kb = n => n > 1048576 ? (n / 1048576).toFixed(1).replace(".", ",") + " MB" : Math.max(1, Math.round(n / 1024)) + " KB";
const ORIG = clone({ PERSONAGENS: window.PERSONAGENS, FASES: window.FASES, FASES_EXTRAS: window.FASES_EXTRAS, AJUSTES: window.AJUSTES });
let TRAB = null, back = null, papel = null;

/* ---------------------------------------------------------------- interface */
const raiz = document.createElement("div"); raiz.id = "ed"; document.body.appendChild(raiz);
raiz.innerHTML = `
<div id="ed-login" class="ed-tela"><div class="ed-cartao"><h2>Editor da Travessia de Macacu</h2><p class="fraco">Área restrita à equipe do Atlas Macacu.</p><p id="ed-login-msg">Conectando…</p>
  <button id="ed-entrar" class="pri g" style="display:none"><b>G</b> Entrar com Google</button><p><button id="ed-sair0" style="display:none">Trocar de conta</button></p></div></div>
<div id="ed-app" style="display:none">
  <header id="ed-topo"><span class="marca">Editor <i>·</i> <span>Travessia de Macacu</span></span><span id="ed-status">Salvo</span>
    <button id="ed-desfazer" title="Desfazer (Ctrl+Z)">↶</button><button id="ed-refazer" title="Refazer (Ctrl+Y)">↷</button><span class="esp"></span>
    <button id="ed-hist">🕘 Histórico</button><button id="ed-equipe" style="display:none">👥 Equipe</button><button id="ed-publicar" class="pri">Enviar para aprovação</button><span id="ed-usuario"></span></header>
  <div id="ed-trav-corpo"><nav id="ed-secoes"></nav><main id="ed-form"></main>
    <section id="ed-prev"><div class="barra"><select id="pv-fase"></select><select id="pv-disp"><option value="cel">📱 Celular deitado</option><option value="celv">📱 Celular em pé</option><option value="pc">💻 Computador</option></select><button id="pv-atu">↻ Atualizar prévia</button><button id="pv-aba">↗ Aba</button></div><div class="palco"><div class="moldura"><iframe id="pv-if" title="Prévia do jogo"></iframe></div></div></section>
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
  montarSecoes(); montarPrevia(); abrir("fase:0");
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
function alterado(prev = true) { pendente = true; status("Alterado…", "salvando"); agendarSalvar(); if (prev && ATUAL !== "tela") agendarPrevia(); }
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
function desfazer() { fecharCampo(); const e = PILHA.pop(); if (!e) return; TRAB = clone(e[0]); REFAZ.push(e); botoesDesfazer(); alterado(); redesenhar(); if (ATUAL === "tela") { telaAntes = clone(TRAB); sincronizar(); } toast("Desfeito"); }
function refazer() { const e = REFAZ.pop(); if (!e) return; TRAB = clone(e[1]); PILHA.push(e); botoesDesfazer(); alterado(); redesenhar(); if (ATUAL === "tela") { telaAntes = clone(TRAB); sincronizar(); } toast("Refeito"); }
function botoesDesfazer() { $("#ed-desfazer").disabled = !PILHA.length; $("#ed-refazer").disabled = !REFAZ.length; }

/* ---------------------------------------------------------------- seções */
let ATUAL = null;
function montarSecoes() {
  const f = TRAB.FASES.map((F, i) => `<div class="it" data-s="fase:${i}"><span>${i + 1}. ${esc(F.nome)}</span></div>`).join("");
  const x = Object.entries(TRAB.FASES_EXTRAS).map(([k, F]) => `<div class="it" data-s="extra:${k}"><span>★ ${esc(F.nome)}</span></div>`).join("");
  $("#ed-secoes").innerHTML = `<h4>Fases do percurso</h4><div class="ed-lista">${f}</div><h4>Fases extras (uma por personagem)</h4><div class="ed-lista">${x}</div>
    <h4>Jogo</h4><div class="ed-lista"><div class="it" data-s="pers"><span>🦦 Personagens</span></div><div class="it" data-s="dif"><span>⚙️ Dificuldade e tamanho das fases</span></div>
    <div class="it" data-s="obsfase"><span>🚧 Obstáculos de cada fase</span></div><div class="it" data-s="obs"><span>📏 Tamanho dos obstáculos</span></div><div class="it" data-s="cores"><span>🎨 Cores dos cenários</span></div><div class="it" data-s="tela"><span>📐 Tela do jogo (placar e botões)</span></div></div>
    <h4>Publicação</h4><div class="ed-lista"><div class="it" data-s="__historico"><span>🕘 Histórico e pedidos</span></div>${papel === "dono" ? `<div class="it" data-s="__equipe"><span>👥 Equipe</span></div>` : ""}</div>`;
  $("#ed-secoes").onclick = e => { const it = e.target.closest("[data-s]"); if (it) abrir(it.dataset.s); };
  marcarSecao();
}
function marcarSecao() { raiz.querySelectorAll("#ed-secoes .it").forEach(i => i.classList.toggle("sel", i.dataset.s === ATUAL)); }
function abrir(s) { fecharCampo(); const era = ATUAL; ATUAL = s; marcarSecao(); redesenhar(); if (s === "tela" || era === "tela") recarregarPrevia(); const m = /^fase:(\d+)$/.exec(s), x = /^extra:(\w+)$/.exec(s); if (m) escolherPrevia(`f${+m[1] + 1}`); if (x) escolherPrevia(`x_${x[1]}`); }
function redesenhar() {
  const el = $("#ed-form"), s = ATUAL || "fase:0", rolar = el.scrollTop; el.innerHTML = "";
  let m;
  if ((m = /^fase:(\d+)$/.exec(s))) formFase(el, ["FASES", +m[1]]);
  else if ((m = /^extra:(\w+)$/.exec(s))) formFase(el, ["FASES_EXTRAS", m[1]]);
  else if (s === "pers") formPers(el); else if (s === "dif") formDif(el); else if (s === "obsfase") formObsFase(el); else if (s === "obs") formObs(el); else if (s === "cores") formCores(el); else if (s === "tela") formTela(el);
  else if (s === "__historico") formHistorico(el); else if (s === "__equipe") formEquipe(el);
  el.scrollTop = rolar; montarSecoesNomes();
}
function montarSecoesNomes() { TRAB.FASES.forEach((F, i) => { const it = raiz.querySelector(`#ed-secoes [data-s="fase:${i}"] span`); if (it) it.textContent = `${i + 1}. ${F.nome}`; }); }
const pegar = cam => cam.reduce((a, k) => a == null ? a : a[k], TRAB);
function definir(cam, v) { const pai = pegar(cam.slice(0, -1)); pai[cam[cam.length - 1]] = v; }
function editar(cam, v) { campoEditando(cam.join("/")); definir(cam, v); alterado(); }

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

/* ---------------------------------------------------------------- formulários */
const NOMES_ITEM = ["goiaba", "bilhete", "sino", "gota", "folha", "cristal", "engrenagem", "moeda"];
function formFase(el, cam) {
  const F = pegar(cam), ex = cam[0] === "FASES_EXTRAS";
  el.appendChild(h(`<div><h2>${esc(F.nome)}</h2><p class="fraco">${ex ? "Fase extra: aparece depois das 7 fases, só para quem joga com este personagem." : `Fase ${cam[1] + 1} do percurso.`} As cartas e perguntas devem vir do Atlas Macacu, com a página.</p></div>`));
  txt(el, [...cam, "nome"], "Nome da fase"); txt(el, [...cam, "subtitulo"], "Subtítulo"); txt(el, [...cam, "intro"], "Texto de abertura", true);
  foto(el, [...cam, "foto"], "Imagem de abertura"); txt(el, [...cam, "legenda"], "Legenda da imagem (com a fonte)", true);
  const it = h(`<div class="ed-campo"><label>Item que se coleta pelo caminho</label><select>${[...new Set([...NOMES_ITEM, F.item])].map(n => `<option${n === F.item ? " selected" : ""}>${esc(n)}</option>`).join("")}</select></div>`);
  it.querySelector("select").onchange = e => acao(() => definir([...cam, "item"], e.target.value)); el.appendChild(it);
  el.appendChild(h(`<h4>Cartas (3 por fase)</h4>`));
  lista(el, [...cam, "cartas"], "Carta", (box, c) => { txt(box, [...c, "titulo"], "Título"); txt(box, [...c, "texto"], "Texto", true); txt(box, [...c, "pagina"], "Página do Atlas"); }, () => ({ titulo: "Nova carta", texto: "", pagina: "" }));
  el.appendChild(h(`<h4>Perguntas do posto</h4>`));
  lista(el, [...cam, "perguntas"], "Pergunta", (box, c) => {
    txt(box, [...c, "enunciado"], "Enunciado", true);
    const P = pegar(c), ops = h(`<div class="ed-campo"><label>Alternativas <em>marque a correta (o jogo embaralha)</em></label><div></div></div>`), cx = ops.querySelector("div");
    P.opcoes.forEach((o, i) => { const lin = h(`<div class="ed-opcao"><input type="radio" name="c${c.join("_")}"${P.certa === i ? " checked" : ""} title="Correta"><input type="text"><button title="Remover">×</button></div>`);
      const [r, t, x] = [lin.querySelector("[type=radio]"), lin.querySelector("[type=text]"), lin.querySelector("button")];
      t.value = o; t.oninput = () => editar([...c, "opcoes", i], t.value); t.onblur = fecharCampo; r.onchange = () => acao(() => definir([...c, "certa"], i));
      x.onclick = () => { if (P.opcoes.length <= 2) return toast("A pergunta precisa de pelo menos 2 alternativas"); acao(() => { const p = pegar(c); p.opcoes.splice(i, 1); if (p.certa >= p.opcoes.length || p.certa === i) p.certa = 0; else if (p.certa > i) p.certa--; }); redesenhar(); };
      cx.appendChild(lin); });
    const ad = h(`<button>+ alternativa</button>`); ad.onclick = () => { acao(() => pegar(c).opcoes.push("")); redesenhar(); }; cx.appendChild(ad);
    box.appendChild(ops); txt(box, [...c, "explicacao"], "Explicação (aparece depois de responder)", true);
  }, () => ({ enunciado: "", opcoes: ["", "", ""], certa: 0, explicacao: "" }));
  if (!ex) { el.appendChild(h(`<h4>Ver também</h4>`)); const b = h(`<p class="ed-linha"><button>🚧 Obstáculos desta fase</button><button>🎨 Cores deste cenário</button></p>`); const [o, c] = b.querySelectorAll("button"); o.onclick = () => abrir("obsfase"); c.onclick = () => abrir("cores"); el.appendChild(b); }
}
function formPers(el) {
  el.appendChild(h(`<div><h2>Personagens</h2><p class="fraco">Nome e apresentação de cada personagem no menu. Os desenhos animados continuam os mesmos.</p></div>`));
  TRAB.PERSONAGENS.forEach((p, i) => { const box = h(`<div class="ed-pergunta"><b>${esc(p.id)}</b></div>`); txt(box, ["PERSONAGENS", i, "nome"], "Nome"); txt(box, ["PERSONAGENS", i, "texto"], "Apresentação", true); el.appendChild(box); });
}
function formDif(el) {
  el.appendChild(h(`<div><h2>Dificuldade e tamanho das fases</h2></div>`));
  num(el, ["AJUSTES", "comprimentoFase"], "Comprimento de cada fase", "14000 é o padrão; maior = fase mais longa", 500);
  for (const [k, D] of Object.entries(TRAB.AJUSTES.dificuldades)) {
    const box = h(`<div class="ed-pergunta"><b>${esc(D.nome || k)}</b></div>`);
    txt(box, ["AJUSTES", "dificuldades", k, "nome"], "Nome no menu"); num(box, ["AJUSTES", "dificuldades", k, "vidas"], "Vidas", "", 1);
    num(box, ["AJUSTES", "dificuldades", k, "vel"], "Velocidade", "1 = normal; 1,15 = 15% mais rápido", 0.01); num(box, ["AJUSTES", "dificuldades", k, "gap"], "Espaço entre obstáculos", "maior = mais fácil", 0.01);
    num(box, ["AJUSTES", "dificuldades", k, "mult"], "Multiplicador de pontos", "", 0.1); el.appendChild(box);
  }
}
const NOME_FASE = id => { const F = TRAB.FASES.find(f => f.id === id) || Object.values(TRAB.FASES_EXTRAS).find(f => f.id === id); return F ? F.nome : id; };
function formObsFase(el) {
  el.appendChild(h(`<div><h2>Obstáculos de cada fase</h2><p class="fraco">O jogo sorteia os obstáculos desta lista. Repetir um nome faz ele aparecer mais vezes. Algumas fases trocam a lista no meio do caminho (ex.: dos trilhos para a rua).</p></div>`));
  const nomes = Object.keys(TRAB.AJUSTES.obstaculos);
  for (const [id, O] of Object.entries(TRAB.AJUSTES.obstaculosPorFase)) {
    const box = h(`<div class="ed-pergunta"><b>${esc(NOME_FASE(id))}</b></div>`), base = ["AJUSTES", "obstaculosPorFase", id];
    const chips = (parte, rot) => { const arr = O[parte] || []; const d = h(`<div class="ed-campo"><label>${rot}</label><div class="ed-linha" style="justify-content:flex-start"></div></div>`), w = d.querySelector("div");
      arr.forEach((n, i) => { const c = h(`<span class="ed-tag" style="font-size:12px;padding:3px 6px">${esc(n)} <a href="#" title="Tirar" style="color:#b3261e;text-decoration:none">×</a></span>`); c.querySelector("a").onclick = e => { e.preventDefault(); if (arr.length <= 1) return toast("A lista precisa de pelo menos 1 obstáculo"); acao(() => pegar([...base, parte]).splice(i, 1)); redesenhar(); }; w.appendChild(c); });
      const s = h(`<select style="width:auto"><option value="">+ adicionar…</option>${nomes.map(n => `<option>${esc(n)}</option>`).join("")}</select>`); s.onchange = () => { if (!s.value) return; acao(() => { const o = pegar(base); (o[parte] = o[parte] || []).push(s.value); }); redesenhar(); }; w.appendChild(s); box.appendChild(d); };
    chips("inicio", O.fim ? "Primeira parte da fase" : "Obstáculos");
    if (O.fim) { chips("fim", "Segunda parte da fase"); num(box, [...base, "troca"], "Onde troca", "0,5 = na metade", 0.05); }
    else { const b = h(`<p><button>Dividir a fase em duas partes</button></p>`); b.querySelector("button").onclick = () => { acao(() => { const o = pegar(base); o.fim = o.inicio.slice(); o.troca = 0.5; }); redesenhar(); }; box.appendChild(b); }
    el.appendChild(box);
  }
}
const TIPO_OBS = { chao: "no chão (pular)", ar: "no alto (abaixar)", buraco: "buraco (pular)" };
function formObs(el) {
  el.appendChild(h(`<div><h2>Tamanho dos obstáculos</h2><p class="fraco">Medidas em pixels do jogo (a tela tem 960 × 540). O personagem tem 52 de largura e 96 de altura.</p></div>`));
  for (const [n, T] of Object.entries(TRAB.AJUSTES.obstaculos)) {
    const box = h(`<div class="ed-pergunta"><b>${esc(n)}</b> <small>${TIPO_OBS[T.tipo] || T.tipo}</small><div class="ed-linha"></div></div>`), lin = box.querySelector(".ed-linha"), b = ["AJUSTES", "obstaculos", n];
    num(lin, [...b, "w"], "Largura", "", 1); if (T.h != null) num(lin, [...b, "h"], "Altura", "", 1); if (T.vx != null) num(lin, [...b, "vx"], "Velocidade própria", "", 1); if (T.alt != null) num(lin, [...b, "alt"], "Altura no ar", "", 1);
    el.appendChild(box);
  }
}
function formCores(el) {
  el.appendChild(h(`<div><h2>Cores dos cenários</h2><p class="fraco">Céu (3 tons, de cima para baixo), serras (fundo e frente), chão e grama. Use “Atualizar prévia” para ver.</p></div>`));
  for (const [id, T] of Object.entries(TRAB.AJUSTES.cores)) {
    const box = h(`<div class="ed-pergunta"><b>${esc(NOME_FASE(id))}</b><div class="ed-linha" style="justify-content:flex-start;margin-top:6px"></div></div>`), lin = box.querySelector(".ed-linha"), b = ["AJUSTES", "cores", id];
    lin.appendChild(h(`<small>Céu</small>`)); T.ceu.forEach((_, i) => cor(lin, [...b, "ceu", i], "Céu " + (i + 1)));
    lin.appendChild(h(`<small>Serras</small>`)); T.serra.forEach((_, i) => cor(lin, [...b, "serra", i], "Serra " + (i + 1)));
    lin.appendChild(h(`<small>Chão</small>`)); cor(lin, [...b, "chao"], "Chão"); lin.appendChild(h(`<small>Grama</small>`)); cor(lin, [...b, "grama"], "Grama");
    el.appendChild(box);
  }
  const r = h(`<p><button class="perigo">Voltar todas as cores ao padrão</button></p>`); r.querySelector("button").onclick = async () => { if (await confirmar("Voltar todas as cores ao padrão?", "Voltar")) { acao(() => TRAB.AJUSTES.cores = clone(ORIG.AJUSTES.cores)); redesenhar(); } }; el.appendChild(r);
}

/* ---------------------------------------------------------------- imagens */
function escolherArquivo(aceita, fn) { const i = document.createElement("input"); i.type = "file"; i.accept = aceita; i.onchange = () => { const f = i.files[0]; if (f) fn(f).catch(e => toast("Erro: " + e.message, 4)); }; i.click(); }
async function enviarImagem(f, max) {
  if (!/^image\//.test(f.type)) throw new Error("escolha uma imagem"); toast("Enviando imagem…", 10);
  const bmp = await createImageBitmap(f), k = Math.min(1, max / Math.max(bmp.width, bmp.height)), cv = document.createElement("canvas");
  cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k); cv.getContext("2d").drawImage(bmp, 0, 0, cv.width, cv.height);
  let b = await new Promise(r => cv.toBlob(r, "image/webp", 0.85)); if (!b || b.type !== "image/webp") b = await new Promise(r => cv.toBlob(r, "image/jpeg", 0.85));
  const id = await back.enviarAsset(b, f.name.replace(/\.\w+$/, "") + (b.type === "image/webp" ? ".webp" : ".jpg")); toast("Imagem enviada"); return id;
}

/* ---------------------------------------------------------------- prévia (celular ou PC) */
let prevT = 0, prevAlvo = "f1";
function montarPrevia() {
  const s = $("#pv-fase"); s.innerHTML = `<option value="menu">Menu inicial</option>` + TRAB.FASES.map((F, i) => `<option value="f${i + 1}">Fase ${i + 1}</option>`).join("") + Object.keys(TRAB.FASES_EXTRAS).map(k => `<option value="x_${k}">Extra: ${k}</option>`).join("");
  s.onchange = () => { prevAlvo = s.value; recarregarPrevia(); }; $("#pv-disp").onchange = recarregarPrevia; $("#pv-atu").onclick = recarregarPrevia;
  $("#pv-aba").onclick = async () => { await salvarAgora(); open(urlPrevia(), "_blank"); };
  addEventListener("resize", ajustarPrevia); recarregarPrevia();
}
function escolherPrevia(v) { if (prevAlvo === v) return; prevAlvo = v; $("#pv-fase").value = v; recarregarPrevia(); }
function urlPrevia() { const loc = (EDC.local() ? "&local=1" : "") + ($("#pv-disp").value !== "pc" ? "&toque=1" : "") + (ATUAL === "tela" ? "&hudedit=1" : "");
  if (ATUAL === "tela" && (prevAlvo === "menu" || !prevAlvo)) return `index.html?previa=1&fase=1${loc}`; if (prevAlvo === "menu") return `index.html?previa=1${loc}`; if (prevAlvo.startsWith("x_")) return `index.html?previa=1&pers=${prevAlvo.slice(2)}&fase=${TRAB.FASES.length + 1}${loc}`; return `index.html?previa=1&fase=${prevAlvo.slice(1)}${loc}`; }
function agendarPrevia() { clearTimeout(prevT); prevT = setTimeout(recarregarPrevia, 2500); }
function recarregarPrevia() {
  try { localStorage.setItem("atlasmacacu_previa_" + JOGO, JSON.stringify(montarPacote())); } catch {}
  const f = $("#pv-if"); f.src = urlPrevia() + "&t=" + Date.now(); ajustarPrevia(); ligarCamadaTela(); if (ATUAL === "tela") redesenhar();
}
function ajustarPrevia() {
  const [w, h2] = { cel: [844, 390], celv: [390, 844], pc: [1280, 720] }[$("#pv-disp").value], palco = $("#ed-prev .palco"), m = $("#ed-prev .moldura"), f = $("#pv-if");
  const k = Math.min((palco.clientWidth - 30) / (w + 20), (palco.clientHeight - 30) / (h2 + 20), 1);
  f.style.width = w + "px"; f.style.height = h2 + "px"; f.style.transform = `scale(${k})`; m.style.width = w * k + 20 + "px"; m.style.height = h2 * k + 20 + "px"; m.classList.toggle("pc", w > 1000);
}

/* ---------------------------------------------------------------- histórico, aprovação, equipe */
function resumo(E) { const n = (E.raiz || []).length; if (!n) return ["Nenhuma alteração em relação ao jogo original."]; const g = {}; for (const [c] of E.raiz) { const k = c[0] === "FASES" ? `Fase ${c[1] + 1}: ${(ORIG.FASES[c[1]] || {}).nome || ""}` : c[0] === "FASES_EXTRAS" ? `Fase extra: ${c[1]}` : c[0] === "PERSONAGENS" ? "Personagens" : `Ajustes: ${c[1]}`; g[k] = (g[k] || 0) + 1; } return Object.entries(g).map(([k, v]) => `${k} (${v} alteração${v > 1 ? "ões" : ""})`); }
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
  el.innerHTML = `<h2>Equipe</h2><p>Donos: <b>joaogaspar1409@gmail.com</b> e <b>atlasmacacu@gmail.com</b>. Só <b>atlasmacacu@gmail.com</b> aprova o que vai para os jogos. A lista vale para os dois editores (Travessia e Expedição).</p><div id="q-lista">Carregando…</div>
    <h4>Adicionar pessoa</h4><input type="email" id="q-email" placeholder="email@gmail.com"><div class="ed-linha" style="margin-top:6px"><select id="q-papel"><option value="editar">Pode editar</option><option value="publicar">Pode editar e enviar para aprovação</option></select><button class="pri" id="q-add">Adicionar</button></div>`;
  let p = {}; const salvar = () => back.salvarEquipe(p).then(() => toast("Equipe atualizada")).catch(e => toast("Erro: " + e.message, 4));
  const des = () => { el.querySelector("#q-lista").innerHTML = `<div class="ed-lista">${Object.entries(p).map(([e, v]) => `<div class="it"><span>${esc(e)}</span><select data-e="${esc(e)}"><option value="editar"${v === "editar" ? " selected" : ""}>edita</option><option value="publicar"${v === "publicar" ? " selected" : ""}>edita e envia</option></select><button data-x="${esc(e)}">×</button></div>`).join("") || "<small>Ninguém além dos donos.</small>"}</div>`;
    el.querySelectorAll("[data-e]").forEach(s => s.onchange = () => { p[s.dataset.e] = s.value; salvar(); }); el.querySelectorAll("[data-x]").forEach(b => b.onclick = () => { delete p[b.dataset.x]; salvar(); des(); }); };
  try { p = await back.lerEquipe(); des(); } catch (e) { el.querySelector("#q-lista").textContent = "Erro: " + e.message; }
  el.querySelector("#q-add").onclick = () => { const e = el.querySelector("#q-email").value.trim().toLowerCase(); if (!/^[^@\s]+@[^@\s]+\.\w+$/.test(e)) return toast("E-mail inválido"); p[e] = el.querySelector("#q-papel").value; salvar(); des(); };
}
/* ---------------------------------------------------------------- tela do jogo (placar e botões) */
const mvJ = w => (w.__travessia && w.__travessia.G && w.__travessia.G.maxVidas) || 5;
const cfgC = k => (TRAB.AJUSTES.hud || {})[k] || {};
const ancoraPontos = (w, c) => { const v = cfgC("vidas"), s = v.s || 1; return [c.x ?? ((v.x ?? 22) + mvJ(w) * 26 * s - 12 * s + 22), c.y ?? 22]; };
const ITENS_TELA = [
  { id: "vidas", nome: "Vidas (corações)", canvas: { seletor: "#tela", tamCanvas: [960, 540], ancora: (w, c) => [c.x ?? 22, c.y ?? 22], ret: (w, c) => { const s = c.s || 1, x = c.x ?? 22, y = c.y ?? 22; return { x: x - 12 * s, y: y - 12 * s, w: mvJ(w) * 26 * s, h: 24 * s }; } } },
  { id: "pontos", nome: "Pontos", canvas: { seletor: "#tela", tamCanvas: [960, 540], ancora: ancoraPontos, ret: (w, c) => { const s = c.s || 1, [x, y] = ancoraPontos(w, c); return { x, y: y - 11 * s, w: 100 * s, h: 22 * s }; } } },
  { id: "tempo", nome: "Tempo", canvas: { seletor: "#tela", tamCanvas: [960, 540], ancora: (w, c) => [c.x ?? 360, c.y ?? 22], ret: (w, c) => { const s = c.s || 1; return { x: c.x ?? 360, y: (c.y ?? 22) - 10 * s, w: 80 * s, h: 20 * s }; } } },
  { id: "cartas", nome: "Cartas da fase", canvas: { seletor: "#tela", tamCanvas: [960, 540], ancora: (w, c) => [c.x ?? 470, c.y ?? 11], ret: (w, c) => { const s = c.s || 1; return { x: c.x ?? 470, y: c.y ?? 11, w: 56 * s, h: 22 * s }; } } },
  { id: "progresso", nome: "Nome da fase e progresso", canvas: { seletor: "#tela", tamCanvas: [960, 540], ancora: (w, c) => [c.x ?? 548, c.y ?? 15], ret: (w, c) => { const s = c.s || 1; return { x: c.x ?? 548, y: (c.y ?? 15) - 8 * s, w: ((c.larg || 290) + 8) * s, h: 30 * s }; } } },
  { id: "hud-botoes", nome: "Botões (som e pausa)" }, { id: "t-cima", nome: "Botão pular (toque)" }, { id: "t-baixo", nome: "Botão abaixar (toque)" }
];
const nomeTela = id => (ITENS_TELA.find(i => i.id === id) || {}).nome || id;
let CAMADA = null, telaSel = null, telaAntes = null;
const perfilPrev = () => $("#pv-disp").value === "pc" ? "pc" : "celular";
function formTela(el) {
  TRAB.AJUSTES.telaHTML = TRAB.AJUSTES.telaHTML || { celular: {}, pc: {} };
  const perfil = perfilPrev(), html = TRAB.AJUSTES.telaHTML[perfil] || {};
  el.innerHTML = `<h2>Tela do jogo</h2><p class="fraco">Arraste os elementos na prévia à direita; puxe o quadradinho do canto para mudar o tamanho. O placar desenhado (vidas, pontos, tempo, cartas, progresso) vale para todos os aparelhos; os botões têm posição própria no celular e no computador.</p>
    <div class="ed-caixa"><b>Aparelho da prévia:</b> ${perfil === "celular" ? "📱 Celular" : "💻 Computador"} <small>(troque no seletor acima da prévia)</small></div>
    <div id="tl-sel"></div><h4>Elementos</h4><div class="ed-lista" id="tl-lista"></div><div id="tl-sob"></div>
    <h4>Faixa escura do placar</h4><label><input type="checkbox" id="tl-fx"${cfgC("faixa").oc ? " checked" : ""}> Esconder a faixa</label>
    <div class="ed-campo"><label>Altura da faixa <em>pixels do jogo</em></label><input type="number" id="tl-fa" min="20" max="140" step="1" value="${cfgC("faixa").alt || 44}"></div>
    <div class="ed-campo"><label>Largura da barra de progresso</label><input type="number" id="tl-pl" min="80" max="600" step="5" value="${cfgC("progresso").larg || 290}"></div>
    <p class="ed-linha"><button class="perigo" id="tl-r1">Placar desenhado: voltar ao padrão</button><button class="perigo" id="tl-r2">Botões no ${perfil === "celular" ? "celular" : "computador"}: voltar ao padrão</button></p>`;
  const lista = () => { el.querySelector("#tl-lista").innerHTML = ITENS_TELA.map(i => { const c = i.canvas ? cfgC(i.id) : html[i.id]; const mud = i.canvas ? !EDC.igual(cfgC(i.id), (ORIG.AJUSTES.hud || {})[i.id] || {}) : !!c; return `<div class="it${i.id === telaSel ? " sel" : ""}" data-i="${i.id}"><span>${esc(i.nome)}</span><small>${c && c.oc ? "escondido" : mud ? "movido" : ""}</small></div>`; }).join(""); };
  const selPainel = () => {
    const box = el.querySelector("#tl-sel"); if (!telaSel || !CAMADA) { box.innerHTML = `<div class="ed-caixa"><small>${CAMADA ? "Clique numa caixa laranja da prévia (ou na lista)." : "Abrindo a prévia…"}</small></div>`; return; }
    const s = CAMADA.escala(telaSel), oc = CAMADA.oculto(telaSel);
    box.innerHTML = `<div class="ed-caixa"><b>${esc(nomeTela(telaSel))}</b><div class="ed-campo"><label>Tamanho <em id="tl-sv">${Math.round(s * 100)}%</em></label><input type="range" id="tl-s" min="30" max="300" step="5" value="${Math.round(s * 100)}"></div>
      <label><input type="checkbox" id="tl-oc"${oc ? " checked" : ""}> Esconder</label><p><button id="tl-rs">Voltar ao lugar padrão</button></p></div>`;
    const r = box.querySelector("#tl-s"); r.oninput = () => { box.querySelector("#tl-sv").textContent = r.value + "%"; CAMADA.definirEscala(telaSel, r.value / 100); sincronizar(); }; r.onchange = () => confirmarTela();
    box.querySelector("#tl-oc").onchange = e => { CAMADA.ocultar(telaSel, e.target.checked); sincronizar(); confirmarTela(); };
    box.querySelector("#tl-rs").onclick = () => { CAMADA.resetar(telaSel); sincronizar(); confirmarTela(); };
  };
  window.__telaRedesenhar = () => { lista(); selPainel(); };
  lista(); selPainel();
  el.querySelector("#tl-lista").onclick = e => { const it = e.target.closest("[data-i]"); if (it && CAMADA) CAMADA.selecionar(it.dataset.i); };
  const mudaHud = (k, campo, v) => { acao(() => { TRAB.AJUSTES.hud[k] = { ...cfgC(k), [campo]: v }; }); sincronizar(); };
  el.querySelector("#tl-fx").onchange = e => mudaHud("faixa", "oc", e.target.checked);
  el.querySelector("#tl-fa").onchange = e => mudaHud("faixa", "alt", +e.target.value);
  el.querySelector("#tl-pl").onchange = e => mudaHud("progresso", "larg", +e.target.value);
  el.querySelector("#tl-r1").onclick = () => { acao(() => { TRAB.AJUSTES.hud = clone(ORIG.AJUSTES.hud); }); sincronizar(); redesenhar(); };
  el.querySelector("#tl-r2").onclick = () => { acao(() => { TRAB.AJUSTES.telaHTML[perfil] = {}; }); sincronizar(); redesenhar(); };
  clearInterval(window.__telaSobT);
  window.__telaSobT = setInterval(() => { const b = el.querySelector("#tl-sob"); if (!b || !b.isConnected) return clearInterval(window.__telaSobT); if (!CAMADA) return; const s = CAMADA.sobrepostos(); b.innerHTML = s.length ? `<div class="ed-caixa" style="border-color:#e53935"><b style="color:#b3261e">Sobrepostos:</b><br><small>${s.map(([a, c]) => esc(nomeTela(a)) + " × " + esc(nomeTela(c))).join("<br>")}</small></div>` : `<p class="fraco">✓ Nenhum elemento sobreposto.</p>`; }, 500);
}
function sincronizar() {
  const f = $("#pv-if"); try { const w = f.contentWindow; if (w.AJUSTES) w.AJUSTES.hud = clone(TRAB.AJUSTES.hud); if (w.EDICAO) w.EDICAO.aplicarHud(TRAB.AJUSTES.telaHTML, w.document); } catch {}
  alterado(false);
}
function confirmarTela() {
  const depois = clone(TRAB), a = telaAntes; telaAntes = clone(depois); if (!a || EDC.igual(a, depois)) return;
  PILHA.push([a, depois]); REFAZ.length = 0; botoesDesfazer(); window.__telaRedesenhar && window.__telaRedesenhar();
}
async function ligarCamadaTela() {
  if (CAMADA) { try { CAMADA.destruir(); } catch {} CAMADA = null; }
  if (ATUAL !== "tela") return;
  const f = $("#pv-if"), alvo = f.src;
  for (let i = 0; i < 200; i++) { await new Promise(r => setTimeout(r, 250)); if (ATUAL !== "tela" || f.src !== alvo) return; try { if (f.contentWindow.__hudPronto && f.contentDocument.getElementById("tela")) break; } catch {} }
  await new Promise(r => setTimeout(r, 400));
  const { criarCamada } = await import("./hud-editor.js?v=1");
  telaAntes = clone(TRAB);
  CAMADA = criarCamada(f, {
    itens: ITENS_TELA.filter(i => perfilPrev() === "celular" || !/^t-/.test(i.id)),
    hudPerfil: () => { const p = perfilPrev(); TRAB.AJUSTES.telaHTML[p] = TRAB.AJUSTES.telaHTML[p] || {}; return TRAB.AJUSTES.telaHTML[p]; },
    hudTodo: () => TRAB.AJUSTES.telaHTML, canvasHud: () => (TRAB.AJUSTES.hud = TRAB.AJUSTES.hud || {}), padraoCanvas: {},
    aoMudar: (id, fim) => { sincronizar(); if (fim) confirmarTela(); },
    aoSelecionar: id => { telaSel = id; window.__telaRedesenhar && window.__telaRedesenhar(); }
  });
  window.__telaRedesenhar && window.__telaRedesenhar();
}

window.__editorT = { get CAMADA() { return CAMADA; }, get TRAB() { return TRAB; }, montarPacote, salvarAgora, abrir, desfazer, refazer };
