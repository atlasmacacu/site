/* Atlas Macacu — "Fale com o Atlas": relatar um problema, mandar uma ideia, um elogio ou uma dúvida
 * de dentro de qualquer jogo ou página. A equipe lê e responde pelo painel (aba Mensagens); a resposta
 * aparece aqui mesmo, em "Minhas mensagens".
 *
 * Uso: <script type="module" src="../assets/js/fale.js"></script> (os jogos com conta já carregam pelo conta.js)
 * Posição do botão: <html data-fale="aba"> (lingueta na borda esquerda, padrão: não atrapalha os controles dos jogos),
 * "ie" (inferior esquerdo), "id", "se", "sd" ou "nao" (sem botão).
 * Outros scripts podem abrir a janela com window.AtlasFale.abre().
 * Coleção no Firestore: atlas_mensagens/{id} (ver firebase/firestore.rules).
 */
if (!window.AtlasFale) {
const FB = {
  apiKey: "AIzaSyACOSS9vga1Nw6uEbksOYhZMm2_tFE6eNQ",
  authDomain: "atlasmacacu-d2fd3.firebaseapp.com",
  projectId: "atlasmacacu-d2fd3",
  storageBucket: "atlasmacacu-d2fd3.firebasestorage.app",
  messagingSenderId: "998354576277",
  appId: "1:998354576277:web:8cf3240035277cab888c9c"
};
const V = "10.12.2";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const NOMES = {
  ondefica: "Onde fica?", palavras: "Palavras do Atlas", olhares: "Olhares de Macacu", trilhadasesferas: "Trilha das Esferas", naometoque: "Não me Toque!",
  travessia: "Travessia de Macacu", expedicao: "Expedição Macacu", corre: "Corre, Lontrilha!", conquista: "Conquista de Macacu", quemestapoluindo: "Quem está poluindo?",
  mutirao: "Mutirão Macacu", brincando: "Brincando e Aprendendo em Macacu", patrimonios: "Patrimônios no mapa", participa: "Participa, Macacu!", formacao: "Formação O Atlas na sala de aula",
  informatica: "Informática básica", programando: "Programando com o Atlas", curriculos: "Atlas e os currículos", cursos: "Cursos", jogar: "Jogos do Atlas", app: "App do Atlas"
};
const pasta = (location.pathname.split("/").filter(Boolean)[0] || "").toLowerCase();
const ONDE = NOMES[pasta] || (pasta ? pasta : "Site do Atlas");
const TIPOS = [
  ["erro", "Encontrei um problema", "Algo não funcionou, travou ou apareceu errado"],
  ["ideia", "Tenho uma ideia", "Algo novo para o jogo ou para o site"],
  ["elogio", "Quero elogiar", "Conte o que você gostou"],
  ["duvida", "Tenho uma dúvida", "Não entendi como funciona"]
];
const SIT = { nova: "Recebida", vista: "Lida pela equipe", andamento: "Em andamento", resolvida: "Resolvida", respondida: "Respondida", arquivada: "Encerrada" };
const ICO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-8l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/><path d="M8 10h8M8 13h5"/></svg>';
const CSS = `
.af-bt{position:fixed;z-index:9000;width:46px;height:46px;border-radius:50%;border:0;background:#14231b;color:#fff;display:grid;place-items:center;box-shadow:0 3px 10px rgba(0,0,0,.25);cursor:pointer;padding:10px;opacity:.88;transition:opacity .2s,transform .2s}
.af-bt:hover,.af-bt:focus-visible{opacity:1;transform:scale(1.06)}
.af-bt svg{width:100%;height:100%}
.af-bt .af-ponto{position:absolute;top:2px;right:2px;width:13px;height:13px;border-radius:50%;background:#de824c;border:2px solid #fff}
.af-aba{left:0;top:26%;width:34px;height:auto;border-radius:0 14px 14px 0;padding:10px 6px 12px 5px;opacity:1;background:#de824c;display:flex;flex-direction:column;align-items:center;gap:6px;font:800 13px/1 "Nunito Sans",system-ui,sans-serif;letter-spacing:.02em}
.af-aba svg{width:20px;height:20px;flex:none}
.af-aba .af-txt{writing-mode:vertical-rl;transform:rotate(180deg);white-space:nowrap}
.af-aba .af-ponto{background:#c0392b;top:-4px;right:-4px}
.af-aba:hover,.af-aba:focus-visible{transform:none;width:40px}
@media (max-height:480px){.af-aba .af-txt{display:none}}
.af-mini .af-txt{display:none}
.af-mini{width:34px;height:34px;padding:7px;opacity:.72;box-shadow:0 2px 6px rgba(0,0,0,.22)}
.af-mini .af-ponto{width:10px;height:10px;top:0;right:0}
.af-mini:hover,.af-mini:focus-visible{opacity:1}
.af-ie{left:max(10px,env(safe-area-inset-left));bottom:max(10px,env(safe-area-inset-bottom))}
.af-id{right:max(10px,env(safe-area-inset-right));bottom:max(10px,env(safe-area-inset-bottom))}
.af-se{left:max(10px,env(safe-area-inset-left));top:max(10px,env(safe-area-inset-top))}
.af-sd{right:max(10px,env(safe-area-inset-right));top:max(10px,env(safe-area-inset-top))}
.af-fundo{position:fixed;inset:0;z-index:9100;background:rgba(20,35,27,.45);display:grid;place-items:center;padding:12px;font:16px/1.45 "Nunito Sans",system-ui,sans-serif;color:#16211b}
.af-caixa{background:#fff;border-radius:16px;width:min(520px,100%);max-height:min(92dvh,760px);overflow:auto;box-shadow:0 12px 40px rgba(0,0,0,.3)}
.af-topo{display:flex;align-items:center;gap:10px;background:#14231b;color:#fff;padding:12px 14px;position:sticky;top:0;z-index:1}
.af-topo b{flex:1;font:800 18px Montserrat,system-ui,sans-serif}
.af-topo button{background:none;border:0;color:#fff;font-size:22px;cursor:pointer;width:36px;height:36px}
.af-abas{display:flex;gap:4px;padding:10px 14px 0}
.af-abas button{flex:1;border:0;border-bottom:3px solid transparent;background:none;font:700 14px Montserrat,system-ui,sans-serif;padding:8px;cursor:pointer;color:#4b5a51}
.af-abas button.on{border-bottom-color:#c9b247;color:#16211b}
.af-corpo{padding:12px 14px 16px;display:grid;gap:10px}
.af-tipos{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.af-tipos button{text-align:left;border:2px solid #d5ddd7;border-radius:12px;background:#fff;padding:9px 10px;cursor:pointer;font:inherit;color:inherit}
.af-tipos button b{display:block;font:800 14px Montserrat,system-ui,sans-serif}
.af-tipos button small{color:#4b5a51;font-size:12.5px;line-height:1.25;display:block}
.af-tipos button.on{border-color:#14231b;background:#eef2ee}
.af-corpo textarea{width:100%;box-sizing:border-box;min-height:120px;border:2px solid #d5ddd7;border-radius:12px;padding:10px;font:inherit;resize:vertical}
.af-corpo textarea:focus{outline:3px solid #89ad52;border-color:#89ad52}
.af-nota{font-size:13px;color:#4b5a51;margin:0}
.af-ck{display:flex;gap:8px;align-items:flex-start;font-size:14px}
.af-ck input{width:20px;height:20px;flex:none;margin-top:1px}
.af-img{display:grid;gap:6px;margin:8px 0}
.af-anexa{display:flex;align-items:center;gap:8px;border:2px dashed #c9d3cc;border-radius:12px;padding:10px 12px;cursor:pointer;font-weight:700;color:#2b3a31}
.af-anexa svg{width:24px;height:24px;flex:none}
#af-prev{max-width:100%;max-height:180px;object-fit:contain;border-radius:10px;border:1px solid #d5ddd7;justify-self:start}
#af-tira{justify-self:start;border:0;background:none;color:#b4412b;font-weight:700;cursor:pointer;padding:0}
.af-enviar{border:0;border-radius:12px;background:#14231b;color:#fff;font:800 16px Montserrat,system-ui,sans-serif;min-height:48px;cursor:pointer}
.af-enviar:disabled{opacity:.5;cursor:default}
.af-msg{min-height:20px;font-weight:700;font-size:14px;margin:0}
.af-msg.ok{color:#2f6b3f}.af-msg.erro{color:#b4412b}
.af-item{border:2px solid #d5ddd7;border-radius:12px;padding:10px 12px}
.af-item.nova-resp{border-color:#de824c}
.af-item small{color:#4b5a51}
.af-item p{margin:6px 0 0;white-space:pre-wrap}
.af-resp{margin-top:8px;background:#f1f7e8;border-left:4px solid #89ad52;padding:8px 10px;border-radius:0 8px 8px 0}
.af-resp b{font:800 12px Montserrat,system-ui,sans-serif;text-transform:uppercase;letter-spacing:.04em;color:#2f6b3f;display:block}
.af-entrar{border:2px solid #14231b;background:#fff;border-radius:12px;min-height:46px;font:800 15px Montserrat,system-ui,sans-serif;cursor:pointer}
@media print{.af-bt,.af-fundo{display:none!important}}
`;
let A, F, auth, db, pronto = null, visto = {};
try { visto = JSON.parse(localStorage.getItem("atlas_fale_visto") || "{}"); } catch (e) {}
const guardaVisto = () => { try { localStorage.setItem("atlas_fale_visto", JSON.stringify(visto)); } catch (e) {} };
function firebase() {
  return pronto || (pronto = (async () => {
    const app = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
    A = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`);
    F = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);
    const a = app.getApps().length ? app.getApp() : app.initializeApp(FB);
    auth = A.getAuth(a); db = F.getFirestore(a);
    await new Promise(ok => { const off = A.onAuthStateChanged(auth, () => { off(); ok(); }); });
  })());
}
const st = document.createElement("style"); st.textContent = CSS; document.head.append(st);
const pos = (document.documentElement.dataset.fale || "aba").toLowerCase();
let bt = null, AUTO = false;
if (pos !== "nao") {
  bt = document.createElement("button");
  bt.type = "button"; bt.className = "af-bt af-" + (["aba", "ie", "id", "se", "sd"].includes(pos) ? pos : "aba");
  if (pos === "aba" || !["ie", "id", "se", "sd"].includes(pos)) AUTO = true;
  bt.setAttribute("aria-label", "Fale com o Atlas: problemas, ideias e dúvidas"); bt.title = "Fale com o Atlas";
  bt.innerHTML = ICO + (bt.classList.contains("af-aba") ? '<span class="af-txt">Fale com o Atlas</span>' : ""); bt.onclick = e => { e.stopPropagation(); abre(); };
  // o toque no botão não pode chegar ao jogo (vários jogos começam ou pulam com qualquer toque)
  ["pointerdown", "pointerup", "mousedown", "mouseup", "touchstart", "touchend"].forEach(t => bt.addEventListener(t, e => e.stopPropagation()));
  const poe = () => { document.body.append(bt); setTimeout(vigia, 0); };
  document.body ? poe() : addEventListener("DOMContentLoaded", poe);
}
// Nos jogos, a lingueta aparece só na tela de menu (início) e some durante a partida, para não atrapalhar.
// Nas páginas que não são jogo (site, cursos, painel), fica sempre.
function visivel(sel) { const e = document.querySelector(sel); if (!e) return false; const s = getComputedStyle(e); return e.getClientRects().length > 0 && s.visibility !== "hidden" && s.display !== "none" && !e.classList.contains("oculto"); }
const JOGO_BRINCANDO = /\/(feira|sons|tempo|pinta|desenha|memoria|ondemora|reciclagem|planta|quebracabeca|folhas|revisar-sons)\.html$/;
const MENU = {
  ondefica: () => visivel("#tela-inicio"), olhares: () => visivel("#menu"), trilhadasesferas: () => visivel("#tela-trilha"),
  naometoque: () => visivel("#menu"), travessia: () => visivel("#tela-inicio"), expedicao: () => visivel("#tela-inicio"),
  corre: () => visivel("#tela-menu"), quemestapoluindo: () => visivel("#tela-menu"), mutirao: () => visivel("#menu"),
  conquista: () => visivel("#tela-mesa") && !visivel("#tela-jogo"),
  palavras: () => visivel("#cartao") || visivel("#ranking"),   // o jogo já abre na partida: a lingueta aparece no fim, com o resultado
  brincando: () => !JOGO_BRINCANDO.test(location.pathname)
};
// A lingueta grande ("Fale com o Atlas" escrito) só aparece na página inicial do site e na entrada de cada seção.
// No resto, vira um balão pequeno num canto livre (sem cobrir botões, nem o botão Instalar dos jogos).
// Nos jogos, só o balão, e só na tela de menu.
function inicial() {
  if (MENU[pasta]) return false;
  const partes = location.pathname.replace(/index\.html$/, "").split("/").filter(Boolean);
  return partes.length <= 1 && (!location.hash || location.hash === "#" || location.hash === "#inicio");
}
const CANTOS = ["ie", "se", "sd", "id"];
function livre(c) {
  const t = 34, m = 10, f = 4, x0 = c[1] === "e" ? m : innerWidth - m - t, y0 = c[0] === "i" ? innerHeight - m - t : m, x1 = x0 + t, y1 = y0 + t;
  for (const el of document.querySelectorAll("button,a,input,select,textarea,label,[role=button],h1,.ai-bt.on")) {
    if (el === bt || bt.contains(el)) continue;
    const r = el.getBoundingClientRect(); if (r.width < 6 || r.height < 6) continue;
    const ix0 = Math.max(x0 - f, r.left), iy0 = Math.max(y0 - f, r.top), ix1 = Math.min(x1 + f, r.right), iy1 = Math.min(y1 + f, r.bottom);
    if (ix0 >= ix1 || iy0 >= iy1) continue;
    const topo = document.elementFromPoint((ix0 + ix1) / 2, (iy0 + iy1) / 2);
    if (topo && (topo === el || el.contains(topo) || topo.contains(el))) return false;
  }
  return true;
}
let canto = "";
function arruma() {
  if (!AUTO || !bt || bt.style.display === "none") return;
  if (inicial()) { if (canto !== "aba") { CANTOS.forEach(c => bt.classList.remove("af-" + c)); bt.classList.remove("af-mini"); bt.classList.add("af-aba"); canto = "aba"; } return; }
  bt.classList.remove("af-aba"); bt.classList.add("af-mini"); bt.style.visibility = "hidden";
  let ok = CANTOS.find(livre) || null;
  bt.style.visibility = "";
  if (!ok) { bt.style.display = "none"; canto = ""; return; }
  if (ok !== canto) { CANTOS.forEach(c => bt.classList.remove("af-" + c)); bt.classList.add("af-" + ok); canto = ok; }
}
function vigia() {
  const f = MENU[pasta]; if (!bt) return;
  const ve = () => { let sim = true; if (f) { try { sim = !!f(); } catch (e) {} } bt.style.display = sim ? "" : "none"; arruma(); };
  ve(); setInterval(ve, 1200); addEventListener("hashchange", ve); addEventListener("resize", ve);
}
let tipo = "", aba = "nova", fundo = null;
function jogador() { try { return window.AtlasConta?.jogador?.() || null; } catch (e) { return null; } }
function aparelho() {
  const ua = navigator.userAgent;
  const so = /Android/i.test(ua) ? "Android" : /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) ? "iPhone/iPad" : /Windows/i.test(ua) ? "Windows" : /Mac/i.test(ua) ? "Mac" : /Linux|CrOS/i.test(ua) ? "Linux/Chromebook" : "outro";
  const nav = /Edg\//.test(ua) ? "Edge" : /SamsungBrowser/.test(ua) ? "Samsung Internet" : /Chrome\//.test(ua) ? "Chrome" : /Firefox\//.test(ua) ? "Firefox" : /Safari\//.test(ua) ? "Safari" : "outro";
  return `${so} · ${nav} · tela ${innerWidth}×${innerHeight}${navigator.maxTouchPoints > 0 ? " · toque" : ""}${navigator.onLine === false ? " · sem internet" : ""}`;
}
async function abre(t = "") {
  if (t) tipo = t;
  if (!fundo) {
    fundo = document.createElement("div"); fundo.className = "af-fundo"; fundo.setAttribute("role", "dialog"); fundo.setAttribute("aria-label", "Fale com o Atlas");
    fundo.onclick = e => { e.stopPropagation(); if (e.target === fundo) fecha(); };
    // toques e teclas dentro da janela não vão para o jogo (no Palavras do Atlas, por exemplo, as letras iriam para o tabuleiro)
    ["pointerdown", "pointerup", "mousedown", "mouseup", "touchstart", "touchend", "keydown", "keyup", "keypress", "wheel"].forEach(t => fundo.addEventListener(t, e => { e.stopPropagation(); if (t === "keydown" && e.key === "Escape") fecha(); }));
    document.body.append(fundo);
  }
  fundo.hidden = false;
  fundo.innerHTML = `<div class="af-caixa"><div class="af-topo"><b>Fale com o Atlas</b><button type="button" aria-label="Fechar" data-af="fecha">✕</button></div>
    <nav class="af-abas"><button type="button" data-af-aba="nova" class="${aba === "nova" ? "on" : ""}">Nova mensagem</button><button type="button" data-af-aba="minhas" class="${aba === "minhas" ? "on" : ""}">Minhas mensagens</button></nav>
    <div class="af-corpo" id="af-corpo"><p class="af-nota">Carregando…</p></div></div>`;
  fundo.querySelector('[data-af="fecha"]').onclick = fecha;
  fundo.querySelectorAll("[data-af-aba]").forEach(b => b.onclick = () => { aba = b.dataset.afAba; abre(); });
  try { await firebase(); } catch (e) { corpo(`<p class="af-msg erro">Sem conexão agora. Tente de novo quando a internet voltar, ou escreva para atlasmacacu@gmail.com.</p>`); return; }
  const u = auth.currentUser;
  if (!u || u.isAnonymous) {
    corpo(`<p>Para mandar uma mensagem e ver a resposta da equipe, entre com a conta Google (a mesma dos jogos do Atlas).</p><button type="button" class="af-entrar" id="af-entra">Entrar com Google</button><p class="af-msg erro" id="af-erro"></p><p class="af-nota">Se preferir, escreva para <b>atlasmacacu@gmail.com</b>.</p>`);
    fundo.querySelector("#af-entra").onclick = async () => {
      try { const p = new A.GoogleAuthProvider(); p.setCustomParameters({ prompt: "select_account" }); await A.signInWithPopup(auth, p); abre(); }
      catch (e) { fundo.querySelector("#af-erro").textContent = /popup-blocked/.test(e.code || "") ? "O navegador bloqueou a janela de login. Permita janelas para este site." : /popup-closed|cancelled/.test(e.code || "") ? "A janela de login foi fechada." : "Não foi possível entrar agora."; }
    };
    return;
  }
  aba === "nova" ? nova(u) : minhas(u);
}
function corpo(h) { const c = fundo && fundo.querySelector("#af-corpo"); if (c) c.innerHTML = h; }
function fecha() { if (fundo) fundo.hidden = true; }
function nova(u) {
  const j = jogador();
  corpo(`<p class="af-nota">Você está em <b>${esc(ONDE)}</b>. A equipe do Atlas lê todas as mensagens e responde aqui, em Minhas mensagens.</p>
    <div class="af-tipos" role="radiogroup" aria-label="Tipo de mensagem">${TIPOS.map(([k, n, d]) => `<button type="button" role="radio" aria-checked="${tipo === k}" data-tipo="${k}" class="${tipo === k ? "on" : ""}"><b>${n}</b><small>${d}</small></button>`).join("")}</div>
    <label for="af-texto"><b id="af-rot">${rotulo()}</b></label>
    <textarea id="af-texto" maxlength="2000" placeholder="${esc(dica())}"></textarea>
    <div class="af-img"><label class="af-anexa">${ICO_IMG}<span id="af-img-txt">Anexar uma imagem do problema (print ou foto)</span><input type="file" id="af-arq" accept="image/*" hidden></label><img id="af-prev" alt="Imagem anexada" hidden><button type="button" id="af-tira" hidden>Tirar imagem</button></div>
    <label class="af-ck"><input type="checkbox" id="af-email" checked> A equipe pode responder também pelo e-mail ${esc(u.email || "da conta")}.</label>
    <p class="af-nota">Junto com a mensagem vão a imagem (se você anexar), o nome da página, o aparelho e o tamanho da tela${j ? ` e o apelido do jogador (${esc(j.apelido)})` : ""}, para ajudar a entender o problema. Não escreva senhas nem dados pessoais.</p>
    <button type="button" class="af-enviar" id="af-envia" ${tipo ? "" : "disabled"}>Enviar</button><p class="af-msg" id="af-msg" aria-live="polite"></p>`);
  const ta = fundo.querySelector("#af-texto"), env = fundo.querySelector("#af-envia");
  let img = "";
  const arq = fundo.querySelector("#af-arq"), prev = fundo.querySelector("#af-prev"), tira = fundo.querySelector("#af-tira"), itx = fundo.querySelector("#af-img-txt");
  const mostraImg = () => { prev.hidden = tira.hidden = !img; if (img) prev.src = img; itx.textContent = img ? "Trocar a imagem" : "Anexar uma imagem do problema (print ou foto)"; };
  arq.onchange = async () => { const f = arq.files[0]; arq.value = ""; if (!f) return; itx.textContent = "Preparando a imagem…"; try { img = await reduzImagem(f); } catch (e) { img = ""; fundo.querySelector("#af-msg").textContent = "Não deu para abrir esta imagem. Tente outra."; } mostraImg(); };
  tira.onclick = () => { img = ""; mostraImg(); };
  fundo.querySelectorAll("[data-tipo]").forEach(b => b.onclick = () => { tipo = b.dataset.tipo; fundo.querySelectorAll("[data-tipo]").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-checked", x === b); }); fundo.querySelector("#af-rot").textContent = rotulo(); ta.placeholder = dica(); env.disabled = false; ta.focus(); });
  env.onclick = async () => {
    const msg = fundo.querySelector("#af-msg"), texto = ta.value.trim();
    if (!tipo) { msg.className = "af-msg erro"; msg.textContent = "Escolha o tipo de mensagem."; return; }
    if (texto.length < 5) { msg.className = "af-msg erro"; msg.textContent = "Escreva um pouco mais para a equipe entender."; ta.focus(); return; }
    env.disabled = true; msg.className = "af-msg"; msg.textContent = "Enviando…";
    try {
      const jj = jogador(), ref = F.doc(F.collection(db, "atlas_mensagens")), lote = F.writeBatch(db);
      lote.set(ref, {
        uid: u.uid, email: u.email || "", podeEmail: fundo.querySelector("#af-email").checked, apelido: (jj?.apelido || "").slice(0, 40),
        tipo, texto: texto.slice(0, 2000), onde: ONDE.slice(0, 60), pagina: (location.pathname + location.hash).slice(0, 200), aparelho: aparelho().slice(0, 200),
        status: "nova", resposta: "", criado: F.serverTimestamp(), temImg: !!img
      });
      if (img) lote.set(F.doc(db, "atlas_mensagens_img", ref.id), { uid: u.uid, img, criado: F.serverTimestamp() });
      await lote.commit(); img = "";
      msg.className = "af-msg ok"; msg.textContent = "Mensagem enviada. Obrigado! A resposta vai aparecer em Minhas mensagens.";
      ta.value = ""; tipo = "";
      setTimeout(() => { if (!fundo.hidden) { aba = "minhas"; abre(); } }, 1800);
    } catch (e) {
      env.disabled = false; msg.className = "af-msg erro";
      msg.textContent = /permission/i.test(e.code || "") ? "Não foi possível enviar (permissão). Avise a equipe pelo atlasmacacu@gmail.com." : "Não foi possível enviar agora. Confira a internet e tente de novo.";
    }
  };
}
// a imagem vai em JPEG de até 1280 px (cabe no banco e chega rápido)
const ICO_IMG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m4 17 5-4 4 3 3-2 4 3"/></svg>';
function reduzImagem(f) {
  return new Promise((ok, erro) => {
    const u = URL.createObjectURL(f), im = new Image();
    im.onload = () => {
      let L = 1280, q = .8, d = "";
      for (let t = 0; t < 6; t++) {
        const k = Math.min(1, L / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement("canvas");
        c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
        const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
        d = c.toDataURL("image/jpeg", q); if (d.length < 800000) break; q -= .12; if (q < .45) { L = Math.round(L * .75); q = .75; }
      }
      URL.revokeObjectURL(u); ok(d);
    };
    im.onerror = () => { URL.revokeObjectURL(u); erro(new Error("imagem")); };
    im.src = u;
  });
}
const rotulo = () => ({ erro: "O que aconteceu? Conte o que você estava fazendo.", ideia: "Qual é a sua ideia?", elogio: "O que você gostou?", duvida: "Qual é a sua dúvida?" }[tipo] || "Escolha acima o tipo de mensagem.");
const dica = () => ({ erro: "Ex.: na fase 3, a Lontrilha some quando eu pulo no tablet.", ideia: "Ex.: um jogo sobre as festas de Cachoeiras de Macacu.", elogio: "Ex.: meus alunos adoraram o mapa.", duvida: "Ex.: como jogo em grupo na sala?" }[tipo] || "");
async function minhas(u) {
  try {
    const s = await F.getDocs(F.query(F.collection(db, "atlas_mensagens"), F.where("uid", "==", u.uid), F.limit(50)));
    const l = s.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (b.criado?.seconds || 0) - (a.criado?.seconds || 0));
    if (!l.length) { corpo(`<p class="af-nota">Você ainda não mandou nenhuma mensagem.</p>`); return; }
    corpo(l.map(m => { const novo = m.resposta && !visto[m.id]; return `<div class="af-item ${novo ? "nova-resp" : ""}"><small>${esc((TIPOS.find(t => t[0] === m.tipo) || [, "Mensagem"])[1])} · ${esc(m.onde)} · ${m.criado?.seconds ? new Date(m.criado.seconds * 1000).toLocaleDateString("pt-BR") : "agora"} · <b>${esc(SIT[m.status] || m.status)}</b></small><p>${esc(m.texto)}</p>${m.resposta ? `<div class="af-resp"><b>Resposta da equipe${novo ? " · nova" : ""}</b>${esc(m.resposta)}</div>` : ""}</div>`; }).join(""));
    l.forEach(m => { if (m.resposta) visto[m.id] = 1; }); guardaVisto(); ponto(false);
  } catch (e) { corpo(`<p class="af-msg erro">Não foi possível carregar as mensagens agora.</p>`); }
}
function ponto(sim) { if (!bt) return; let p = bt.querySelector(".af-ponto"); if (sim && !p) { p = document.createElement("i"); p.className = "af-ponto"; bt.append(p); bt.title = "Fale com o Atlas: há resposta nova"; } if (!sim && p) { p.remove(); bt.title = "Fale com o Atlas"; } }
// avisa (bolinha laranja) quando a equipe respondeu e a pessoa ainda não viu
setTimeout(async () => {
  try {
    await firebase(); const u = auth.currentUser; if (!u || u.isAnonymous) return;
    const s = await F.getDocs(F.query(F.collection(db, "atlas_mensagens"), F.where("uid", "==", u.uid), F.limit(50)));
    ponto(s.docs.some(d => d.data().resposta && !visto[d.id]));
  } catch (e) {}
}, 4000);
window.AtlasFale = { abre };
}
