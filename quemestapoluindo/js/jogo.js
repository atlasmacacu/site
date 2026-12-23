// ===== QUEM ESTÁ POLUINDO? (cliente: menus, mapa, jogadores, tarefas, reuniões e relatório) =====
import * as M from "./motor.js?v=4";
import * as Rede from "./rede.js";
import { Anfitriao, PADRAO, R_VISAO, R_NEBLINA, R_USO, R_ISOLAR, tarefaPorId, locMaisPerto } from "./regras.js?v=2";
import { MINIJOGOS, perguntaAtlas } from "./tarefas.js";
import { salvar, listar } from "./ranking.js?v=2";
import * as Mus from "./musica.js";
const THREE = M.THREE, Q = window.QEP;
const $ = id => document.getElementById(id);
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const prm = new URLSearchParams(location.search);
const CORES = [0xe74c3c, 0x3498db, 0xf1c40f, 0x2ecc71, 0x9b59b6, 0xe67e22, 0x1abc9c, 0xff7eb6, 0x8e5a2b, 0xecf0f1];
const corCss = c => "#" + c.toString(16).padStart(6, "0");
const ESF_ICONE = { hidrosfera: "💧", litosfera: "🪨", atmosfera: "☁️", pirosfera: "🔥" };
const FACE = { frente: 0, lado: 1, costas: 2 }, FACE_N = ["frente", "lado", "costas"];
const LETRAS = "ABCDEFGHJKLMNPQRSTUVWXYZ";
let mapaPronto = false;

/* ================================================================== SOM (curtinho, gerado no navegador) */
let AC = null;
function som(tipo) {
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); } catch { return; }
  const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.connect(g); g.connect(AC.destination);
  const S = { ok: [660, 990, 0.18, "triangle"], erro: [220, 160, 0.2, "square"], alarme: [880, 440, 0.6, "sawtooth"], sino: [1046, 1046, 0.9, "sine"], passo: [200, 180, 0.05, "sine"], iso: [300, 90, 0.5, "sawtooth"] }[tipo] || [440, 440, 0.1, "sine"];
  o.type = S[3]; o.frequency.setValueAtTime(S[0], t); o.frequency.exponentialRampToValueAtTime(S[1], t + S[2]); g.gain.setValueAtTime(0.08, t); g.gain.exponentialRampToValueAtTime(0.0001, t + S[2]); o.start(t); o.stop(t + S[2] + 0.02);
}
function toast(t, s = 2.6) { const e = $("toast"); e.textContent = t; e.classList.add("vis"); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove("vis"), s * 1000); }
function aviso(t, s = 3) { const e = $("aviso"); e.textContent = t; e.classList.add("vis"); clearTimeout(aviso.t); aviso.t = setTimeout(() => e.classList.remove("vis"), s * 1000); }

/* ================================================================== MENU */
const PREF = (() => { try { return JSON.parse(localStorage.getItem("qep_pref") || "{}"); } catch { return {}; } })();
const EU = { nome: "", turma: "", avatar: PREF.avatar || "lontrilha", acess: "nenhum", atlas: PREF.atlas || "impresso" };
function guardarPref() { try { localStorage.setItem("qep_pref", JSON.stringify({ avatar: EU.avatar, acess: EU.acess, atlas: EU.atlas, nome: $("nome").value })); } catch {} }
if (PREF.nome && !$("nome").value) $("nome").value = PREF.nome;
// canvas nítido: a tela interna acompanha o tamanho real na página e a densidade de pixels do aparelho
function nitido(cv, lw, lh) {
  if (!cv.dataset.lw) { cv.dataset.lw = lw || cv.width; cv.dataset.lh = lh || cv.height; }
  const W = +cv.dataset.lw, H = +cv.dataset.lh, css = cv.clientWidth || W;
  const R = Math.min(3, Math.max(1, (devicePixelRatio || 1) * css / W));
  const bw = Math.round(W * R), bh = Math.round(H * R);
  if (cv.width !== bw || cv.height !== bh) { cv.width = bw; cv.height = bh; }
  const c = cv.getContext("2d"); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, bw, bh); c.setTransform(R, 0, 0, R, 0, 0);
  c.imageSmoothingEnabled = true; c.imageSmoothingQuality = "high"; return { c, W, H };
}
function retratoCv(cv, id, acess, t = 0, anim = "frente") {
  acess = null;   // sem acessórios: cada jogador se diferencia pelo anel colorido e pelo nome
  const { c, W: cw, H: chh } = nitido(cv); const h = chh * 0.86;
  M.desenharSprite(c, id, anim, t, cw / 2, chh - 4, h);
  if (acess && acess !== "nenhum" && M.FOLHA[id]) {
    const F = M.FOLHA[id], a = F.meta.anims[anim], q = a.q[0], k = h / F.meta.altura, cab = F.cabeca[anim] && F.cabeca[anim][0];
    const topo = cab ? cab[0] : 4, cx = cab ? cab[1] : q[2] / 2, x = cv.width / 2 + (cx - a.ax) * k, yTopo = cv.height - 4 - (a.ay - topo) * k;
    const tipo = M.ACESSORIOS[acess].tipo; let y = yTopo + 10 * k, esc_ = 0.42 * k;
    if (id === "atmosfera") { y += 22 * k; esc_ = 0.5 * k; }
    if (tipo === "rosto") y += (id === "lontrilha" ? 30 : id === "atmosfera" ? 22 : id === "pirosfera" ? 24 : 16) * k;
    if (tipo === "pescoco") y += (id === "lontrilha" ? 44 : id === "atmosfera" ? 40 : 32) * k;
    if (id === "lontrilha" && tipo === "chapeu") y += 4 * k;
    M.desenharAcessorio(c, acess, x, y, esc_ * (tipo === "chapeu" ? 1 : 0.8));
  }
}
function montarMenu() {
  const pers = $("pers"); pers.innerHTML = "";
  for (const id of Object.keys(M.NOMES)) {
    const b = document.createElement("button"); b.type = "button"; b.dataset.id = id; b.setAttribute("aria-pressed", id === EU.avatar);
    b.innerHTML = `<div class="ret"><canvas width="120" height="150"></canvas></div><b>${M.NOMES[id]}</b>`; pers.appendChild(b);
    b.onclick = () => { EU.avatar = id; pers.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); desenharMenu(); guardarPref(); };
  }
  const ac = $("acess"); ac.innerHTML = "";
  for (const [id, a] of Object.entries(M.ACESSORIOS)) {
    const b = document.createElement("button"); b.type = "button"; b.dataset.id = id; b.setAttribute("aria-pressed", id === EU.acess);
    b.innerHTML = `<canvas width="128" height="96"></canvas><span>${esc(a.nome)}</span>`; ac.appendChild(b);
    const c = b.querySelector("canvas").getContext("2d"); if (id !== "nenhum") M.desenharAcessorio(c, id, 64, 80, 0.95); else { c.font = "40px sans-serif"; c.textAlign = "center"; c.fillText("–", 64, 60); }
    b.onclick = () => { EU.acess = id; ac.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); desenharMenu(); guardarPref(); };
  }
  desenharMenu();
}
function desenharMenu() { $("pers").querySelectorAll("button").forEach(b => retratoCv(b.querySelector("canvas"), b.dataset.id, null)); retratoCv($("qm-pers-cv"), EU.avatar, null); $("qm-pers-nome").textContent = M.NOMES[EU.avatar]; }
function marcarModoAtlas() { document.querySelectorAll("#modo-atlas button").forEach(x => x.setAttribute("aria-pressed", x.dataset.m === EU.atlas)); }
document.querySelectorAll("#modo-atlas button").forEach(b => { b.setAttribute("aria-pressed", b.dataset.m === EU.atlas); b.onclick = () => { EU.atlas = b.dataset.m; document.querySelectorAll("#modo-atlas button").forEach(x => x.setAttribute("aria-pressed", x === b)); guardarPref(); }; });
document.querySelectorAll("#perfis button").forEach(b => { b.setAttribute("aria-pressed", b.dataset.p === M.PERFIL); b.onclick = () => { try { localStorage.setItem("qep_perfil", b.dataset.p); } catch {} if (b.dataset.p !== M.PERFIL) location.reload(); }; });
function lerNome() {
  EU.nome = ($("nome").value || "").trim().slice(0, 20); EU.turma = ($("turma").value || "").trim().slice(0, 30);
  if (!EU.nome) { $("msg-menu").textContent = "Escreva o seu nome (ou escolha quem está jogando) antes de começar."; $("nome").focus(); return false; }
  guardarPref(); return true;
}
function precisaMapa() { if (!mapaPronto) { $("msg-menu").textContent = "Espere o mapa 3D terminar de carregar…"; return true; } return false; }

/* ================================================================== SALA */
const S = { rede: null, cod: null, P: null, k: null, anf: null, info: null, jog: {}, pos: {}, E: null, papel: null, chat: {}, subs: [], local: false, entrou: 0, cfg: { ...PADRAO } };
const ehHost = () => S.info && S.info.host === S.k;
function limparSala() { for (const u of S.subs) try { u(); } catch {} S.subs = []; if (S.anf) S.anf.parar(); S.anf = null; Object.assign(S, { cod: null, P: null, info: null, jog: {}, pos: {}, E: null, papel: null, chat: {} }); }
function mostrar(id) { for (const t of ["tela-menu", "tela-abertas", "tela-lobby", "tela-jogo"]) $(t).classList.toggle("oculto", t !== id); }
function meuRegistro() { return { nome: EU.nome, turma: EU.turma, avatar: EU.avatar, acess: EU.acess, atlas: EU.atlas, t: S.rede.agora() }; }
function novoCodigo() { let c = ""; for (let i = 0; i < 4; i++) c += LETRAS[Math.floor(Math.random() * LETRAS.length)]; return c; }

async function criarSala({ local = false, aberta = false, bots = 0, treino = false } = {}) {
  if (!lerNome() || precisaMapa()) return;
  try { S.rede = local ? Rede.local() : await Rede.online(); } catch (e) { $("msg-menu").textContent = e.message || "Não foi possível conectar ao jogo online."; return; }
  limparSala(); S.local = local || S.rede.tipo === "local"; S.k = S.rede.k;
  let cod = local ? "L" + Math.random().toString(36).slice(2, 6).toUpperCase() : novoCodigo();
  if (!local) for (let i = 0; i < 5 && (await S.rede.ler(`qep/salas/${cod}/info`)); i++) cod = novoCodigo();
  S.cod = cod; S.P = `qep/salas/${cod}`;
  const cfg = { ...PADRAO, treino, chatLivre: false };
  await S.rede.set(`${S.P}/info`, { host: S.k, criada: S.rede.agora(), estado: "lobby", aberta, local: !!local, cfg, t: S.rede.agora() });
  await S.rede.set(`${S.P}/jogadores/${S.k}`, meuRegistro());
  // sala sem quem a criou, antes de começar, não serve para nada: some se a conexão cair
  if (!local) { S.rede.aoSair(S.P); if (aberta) S.rede.aoSair(`qep/abertas/${cod}`); }
  for (let i = 1; i <= bots; i++) await addBot();
  entrarNaSala(); if (treino) setTimeout(comecar, 300);
}
async function entrarComCodigo(cod) {
  if (!lerNome() || precisaMapa()) return;
  cod = (cod || "").trim().toUpperCase(); if (cod.length < 4) { $("msg-menu").textContent = "Digite o código da sala (4 letras)."; return; }
  try { S.rede = await Rede.online(); } catch (e) { $("msg-menu").textContent = e.message; return; }
  limparSala(); S.k = S.rede.k; S.cod = cod; S.P = `qep/salas/${cod}`;
  const info = await S.rede.ler(`${S.P}/info`).catch(() => null);
  if (!info) { $("msg-menu").textContent = `Não achei a sala ${cod}. Confira o código.`; return; }
  const jog = (await S.rede.ler(`${S.P}/jogadores`)) || {};
  if (info.estado !== "lobby" && !jog[S.k]) { $("msg-menu").textContent = "Essa partida já começou. Espere a próxima ou crie outra sala."; return; }
  if (Object.keys(jog).length >= 10 && !jog[S.k]) { $("msg-menu").textContent = "A sala está cheia (10 jogadores)."; return; }
  await S.rede.set(`${S.P}/jogadores/${S.k}`, meuRegistro());
  S.rede.aoSair(`${S.P}/jogadores/${S.k}`); S.rede.aoSair(`${S.P}/pos/${S.k}`);
  entrarNaSala();
}
async function addBot() {
  const jog = (await S.rede.ler(`${S.P}/jogadores`)) || {}; if (Object.keys(jog).length >= 10) return;
  const usados = new Set(Object.keys(jog).filter(k => k.includes("_bot")).map(k => +k.split("_bot")[1]));
  let i = 1; while (usados.has(i)) i++;
  const NOMES_BOT = ["Ipê", "Jequitibá", "Quaresmeira", "Embaúba", "Jacarandá", "Palmito", "Bromélia", "Sabiá", "Tucano"];
  const av = Object.keys(M.NOMES), ac = Object.keys(M.ACESSORIOS).filter(a => a !== "nenhum");
  await S.rede.set(`${S.P}/jogadores/${S.k}_bot${i}`, { nome: `${NOMES_BOT[(i - 1) % NOMES_BOT.length]} (PC)`, turma: "", avatar: av[(i + 2) % av.length], acess: "nenhum", t: S.rede.agora() + i, bot: 1 });
}
async function tirarBot() { const b = Object.keys((await S.rede.ler(`${S.P}/jogadores`)) || {}).filter(k => k.includes("_bot")).sort().pop(); if (b) await S.rede.remove(`${S.P}/jogadores/${b}`); }

function entrarNaSala() {
  S.entrou = Date.now(); mostrar("tela-lobby"); $("lobby-cod").textContent = S.local ? "—" : S.cod;
  S.subs.push(S.rede.sub(`${S.P}/info`, v => { if (!v) { if (S.cod) { sairSala(true); toast("A sala foi fechada."); } return; } S.info = v; S.cfg = { ...PADRAO, ...(v.cfg || {}) }; desenharLobby(); }));
  S.subs.push(S.rede.sub(`${S.P}/jogadores`, v => { S.jog = v || {}; if (S.info && !S.jog[S.k] && Date.now() - S.entrou > 3000 && S.E?.fase !== "fim") { sairSala(true); toast("Você saiu da sala."); return; } desenharLobby(); atualizarAbertas(); }));
  S.subs.push(S.rede.sub(`${S.P}/pos`, v => { const agora = performance.now(); for (const [k, p] of Object.entries(v || {})) { if (k === S.k) continue; const a = S.pos[k]; if (!a || a.t !== p.t) S.pos[k] = { ...p, ant: a ? { x: a.rx ?? a.x, z: a.rz ?? a.z } : { x: p.x, z: p.z }, rec: agora }; } }));
  S.subs.push(S.rede.sub(`${S.P}/estado`, v => { const ant = S.E; S.E = normalizar(v); if (v) aoEstado(ant, S.E); }));
  S.subs.push(S.rede.subFilhos(`${S.P}/msgs/${S.k}`, (id, m) => { toast(m.txt); S.rede.remove(`${S.P}/msgs/${S.k}/${id}`); }));
  S.subs.push(S.rede.sub(`${S.P}/papeis/${S.k}`, v => { S.papel = v; atualizarTarefas(); }));
  S.subs.push(S.rede.sub(`${S.P}/chat`, v => { S.chat = v || {}; desenharChat(); }));
  clearInterval(S.vigia); S.vigia = setInterval(vigiarAnfitriao, 1500);
}
function atualizarAbertas() {
  if (!ehHost() || !S.info || !S.info.aberta) return;
  if (S.info.estado === "lobby") { const host = S.jog[S.k]; S.rede.set(`qep/abertas/${S.cod}`, { n: Object.keys(S.jog).length, max: 10, nome: host ? host.nome : "", atlas: S.cfg.atlas, t: S.rede.agora() }); }
  else S.rede.remove(`qep/abertas/${S.cod}`);
}
// se quem criou a sala sair, o jogador mais antigo assume
let semHost = 0;
async function vigiarAnfitriao() {
  if (!S.info || !S.cod || (S.local && !prm.has("local"))) return;
  if (S.jog[S.info.host]) { semHost = 0; return; }
  if (!semHost) { semHost = Date.now(); return; } if (Date.now() - semHost < 4000) return;
  const humanos = Object.keys(S.jog).filter(k => !S.jog[k].bot).sort((a, b) => (S.jog[a].t || 0) - (S.jog[b].t || 0));
  if (humanos[0] !== S.k) return;
  semHost = 0; await S.rede.update(`${S.P}/info`, { host: S.k });
  // os jogadores do computador do anfitrião anterior também passam para este aparelho
  if (S.E && S.E.fase !== "fim") { S.anf = new Anfitriao(S.rede, S.cod, msgAnf); await S.anf.retomar(); S.anf.ouvir(); toast("Você agora é o anfitrião da sala."); }
}
function msgAnf(k, txt) { if (k === S.k) toast(txt); else S.rede.push(`${S.P}/msgs/${k}`, { txt, t: S.rede.agora() }); }

// no lobby, o Atlas mostrado segue a regra da sala; se cada um escolhe, o próprio jogador troca tocando no seu cartão
function rotuloAtlas(k, j) {
  const fixo = S.cfg && S.cfg.atlas !== "livre", m = fixo ? S.cfg.atlas : j.atlas, txt = m === "digital" ? "💻 Atlas digital" : "📖 Atlas impresso";
  if (j.bot) return `<em>🤖 Jogador do computador</em>`;
  if (k === S.k && !fixo) return `<button type="button" class="troca-atlas" title="Trocar como você vai consultar o Atlas">${txt} ⇄</button>`;
  return `<em>${txt}${fixo ? " (regra da sala)" : ""}</em>`;
}
function desenharLobby() {
  if (!S.info || S.E && S.E.fase !== "lobby") return;
  const ks = Object.keys(S.jog).sort((a, b) => (S.jog[a].t || 0) - (S.jog[b].t || 0)), host = ehHost();
  $("lobby-n").textContent = `(${ks.length}/10)`;
  $("lobby-tipo").textContent = S.local ? "Partida neste aparelho, com jogadores do computador." : S.info.aberta ? "Sala aberta: aparece na lista de salas abertas." : "Sala privada: passe o código para quem vai jogar.";
  const el = $("lobby-jog"); el.innerHTML = "";
  ks.forEach((k, i) => { const j = S.jog[k], d = document.createElement("div"); d.className = "j"; d.innerHTML = `<canvas width="120" height="150"></canvas><span>${esc(j.nome)}${k === S.info.host ? " 👑" : ""}</span>${rotuloAtlas(k, j)}<i class="cor" style="background:${corCss(CORES[i % 10])}"></i>`; el.appendChild(d); retratoCv(d.querySelector("canvas"), j.avatar, j.acess);
    const tb = d.querySelector(".troca-atlas"); if (tb) tb.onclick = () => { EU.atlas = EU.atlas === "digital" ? "impresso" : "digital"; guardarPref(); marcarModoAtlas(); S.rede.update(`${S.P}/jogadores/${S.k}`, { atlas: EU.atlas }); }; });
  $("lobby-bots").classList.toggle("oculto", !host);
  for (const id of ["cfg-sab", "cfg-tar", "cfg-disc", "cfg-rev", "cfg-atlas", "cfg-chat"]) $(id).disabled = !host;
  $("cfg-sab").value = S.cfg.sab; $("cfg-tar").value = S.cfg.ntarefas; $("cfg-disc").value = S.cfg.discussao; $("cfg-rev").value = S.cfg.revelar ? "1" : "0"; $("cfg-atlas").value = S.cfg.atlas; $("cfg-chat").value = S.cfg.chatLivre ? "1" : "0";
  const privada = !S.info.aberta && !S.local; $("cfg-chat").classList.toggle("oculto", !privada); $("lb-chat").classList.toggle("oculto", !privada);
  $("btn-comecar").classList.toggle("oculto", !host); $("btn-comecar").disabled = ks.length < 4;
  $("lobby-msg").textContent = host ? (ks.length < 4 ? `São precisos pelo menos 4 jogadores (use jogadores do computador para completar).` : "Tudo pronto! Quando todos tiverem entrado, comece a partida.") : "Esperando quem criou a sala começar a partida…";
}
function salvarCfg() {
  if (!ehHost()) return;
  const cfg = { ...S.cfg, sab: +$("cfg-sab").value, ntarefas: +$("cfg-tar").value, discussao: +$("cfg-disc").value, revelar: $("cfg-rev").value === "1", atlas: $("cfg-atlas").value, chatLivre: $("cfg-chat").value === "1" && !S.info.aberta && !S.local };
  S.rede.update(`${S.P}/info`, { cfg });
}
for (const id of ["cfg-sab", "cfg-tar", "cfg-disc", "cfg-rev", "cfg-atlas", "cfg-chat"]) $(id).onchange = salvarCfg;
async function comecar() {
  if (!ehHost()) return; const n = Object.keys(S.jog).length;
  if (n < 4 && !S.cfg.treino) return;
  // começou: se quem criou sair, outro jogador assume (a sala não pode mais sumir junto)
  if (!S.info.local) { await S.rede.aoSairCancelar(S.P); S.rede.aoSair(`${S.P}/jogadores/${S.k}`); S.rede.aoSair(`${S.P}/pos/${S.k}`); }
  S.anf = new Anfitriao(S.rede, S.cod, msgAnf); S.anf.jog = { ...S.jog }; S.anf.ouvir();
  await S.anf.iniciar({ ...S.cfg });
  if (S.info.aberta) S.rede.remove(`qep/abertas/${S.cod}`);
}
async function sairSala(silencioso) {
  clearInterval(S.vigia);
  if (S.rede && S.P && S.k) {
    try {
      if (ehHost() && (!S.E || S.E.fase === "lobby" || S.E.fase === "fim" || S.local)) { await S.rede.remove(S.P); if (S.info?.aberta) await S.rede.remove(`qep/abertas/${S.cod}`); }
      else { await S.rede.remove(`${S.P}/jogadores/${S.k}`); await S.rede.remove(`${S.P}/pos/${S.k}`); }
    } catch {}
  }
  limparSala(); limparJogo(); mostrar("tela-menu"); for (const o of document.querySelectorAll(".ov")) o.classList.add("oculto");
}

/* ================================================================== JOGO */
const G = { ativo: false, eu: { x: 0, z: 0, f: "frente", fl: 0, a: 0, t: 0 }, dist: 34, boneco: {}, marc: { tar: {}, sab: {}, iso: {}, at: [] }, base: [], ultEnv: 0, enviado: null, aberto: null, prev: null, crises: {}, vistos: new Set(), feitasLocal: new Set() };
function limparJogo() {
  for (const b of Object.values(G.boneco)) b.remover(); G.boneco = {};
  for (const m of Object.values(G.marc.tar)) M.remover(m); for (const s of Object.values(G.marc.sab)) removerSab(s); for (const m of Object.values(G.marc.iso)) M.remover(m);
  for (const m of G.marc.at) M.remover(m); for (const m of G.base) M.remover(m);
  G.marc = { tar: {}, sab: {}, iso: {}, at: [] }; G.base = []; G.ativo = false; G.feitasLocal.clear(); M.ARV_FORA.clear();
  if (M.cena) { M.cena.fog.color.set(0xcfe6f2); M.cena.background.set(0xcfe6f2); }
}
const minhaCor = k => { const ks = Object.keys(S.jog).sort((a, b) => (S.jog[a].t || 0) - (S.jog[b].t || 0)); return CORES[Math.max(0, ks.indexOf(k)) % 10]; };
const souSab = () => S.papel && S.papel.papel === "sabotador";
const isolado = (k = S.k) => !!(S.E && S.E.iso && S.E.iso[k]);
const fora = (k = S.k) => !!(S.E && S.E.fora && S.E.fora[k]);
const fantasma = (k = S.k) => isolado(k) || fora(k);
const modoAtlas = () => S.cfg.atlas !== "livre" ? S.cfg.atlas : EU.atlas;
function posBase(k) { const ks = Object.keys(S.jog).sort(), i = Math.max(0, ks.indexOf(k)), a = i / Math.max(1, ks.length) * Math.PI * 2, b = Q.base; return { x: b.x + Math.cos(a) * 4, z: b.z + Math.sin(a) * 4 }; }

// o Firebase apaga listas e objetos vazios: completa o estado com os campos que faltam
function normalizar(E) {
  if (!E) return E;
  for (const c of ["sab", "iso", "fora", "emerg", "pontos", "feitas", "papeisFim"]) E[c] = E[c] || {};
  E.marcas = E.marcas || []; E.cfg = { ...PADRAO, ...(E.cfg || {}) };
  if (E.reuniao) E.reuniao.votos = E.reuniao.votos || {};
  for (const o of Object.values(E.sab)) { o.partes = o.partes || {}; o.juntos = o.juntos || {}; }
  return E;
}
function aoEstado(ant, E) {
  if (E.fase !== "lobby" && !G.ativo) iniciarJogo();
  if (!G.ativo) return;
  const f0 = ant ? ant.fase : null;
  if (E.fase === "papeis" && f0 !== "papeis") mostrarPapel();
  if (E.fase === "jogo" && f0 !== "jogo") { $("ov-papel").classList.add("oculto"); $("ov-res").classList.add("oculto"); $("ov-reuniao").classList.add("oculto"); if (f0 === "resultado" || f0 === "papeis") { const p = posBase(S.k); G.eu.x = p.x; G.eu.z = p.z; } }
  if (E.fase === "reuniao" && f0 !== "reuniao") abrirReuniao();
  if (E.fase === "resultado" && f0 !== "resultado") mostrarResultado();
  if (E.fase === "fim" && f0 !== "fim") { mostrarFim(); if (ehHost() && !S.local) { const P = S.P; setTimeout(() => S.rede && S.rede.remove(P).catch(() => {}), 180000); } }
  // eventos
  if (ant && ant.iso && E.iso) for (const k of Object.keys(E.iso)) if (!ant.iso[k]) { if (k === S.k) { som("iso"); fecharTarefa(); mostrarIsolado(); } }
  if (ant && E.sab) for (const [sid, o] of Object.entries(E.sab)) if (!ant.sab || !ant.sab[sid]) { const Sb = Q.sabotagens[o.tipo]; if (Sb.crise) { som("alarme"); aviso(`CRISE: ${Sb.nome} em ${o.lugar}!`, 4); } else if (o.tipo === "neblina") aviso("Neblina e fumaça! A visão diminuiu.", 3); }
  if (ant && ant.sab) for (const sid of Object.keys(ant.sab)) if (!E.sab || !E.sab[sid]) { if (G.aberto && G.aberto.sid === sid) { const el = $("mj-corpo"); if (el._fim) el._fim(true); else fecharTarefa(); } if (Q.sabotagens[ant.sab[sid].tipo].crise) { som("ok"); aviso(`${Q.sabotagens[ant.sab[sid].tipo].nome} resolvida!`); } if (ant.sab[sid].tipo === "desmatamento") M.replantar(ant.sab[sid].x, ant.sab[sid].z, 12); }
  atualizarTarefas();
}
function iniciarJogo() {
  limparJogo(); G.ativo = true; mostrar("tela-jogo"); M.ajustar();
  const p = posBase(S.k); Object.assign(G.eu, { x: p.x, z: p.z, f: "frente", fl: 0, a: 0, t: 0 });
  // base
  G.base.push(M.placa("BASE DA EXPEDIÇÃO", Q.base.x + 2, Q.base.z - 3, "#14231b", "#f6efdc"));
  G.base.push(M.marcador(M.texIcone("🔔", "#f6dcc5"), Q.base.x, Q.base.z, 2.6));
  M.povoar(G.eu.x, G.eu.z, true);
  // sons de passos etc. ficam para depois
  for (const o of document.querySelectorAll(".ov")) o.classList.add("oculto");
}
const TEX = {};
const texTarefa = esf => TEX["t" + esf] || (TEX["t" + esf] = M.texIcone(ESF_ICONE[esf] || "❗", "#ffd23f"));
function atualizarMarcadores() {
  if (!G.ativo || !S.papel || !S.E) return;
  // tarefas pendentes (só as minhas)
  const minhas = new Set(S.papel.tarefas.filter(t => !(S.papel.feitas || {})[t.id] && !G.feitasLocal.has(t.id)).map(t => t.id));
  for (const id of minhas) if (!G.marc.tar[id]) { const T = tarefaPorId(id); if (T) G.marc.tar[id] = M.marcador(texTarefa(T.esfera), T.x, T.z, 2.4); }
  for (const id of Object.keys(G.marc.tar)) if (!minhas.has(id)) { M.remover(G.marc.tar[id]); delete G.marc.tar[id]; }
  // atalhos
  if (!G.marc.at.length) for (const a of Q.atalhos) { if (a.sab && !souSab()) continue; for (const [e, s] of [[a.a, a.b], [a.b, a.a]]) G.marc.at.push(M.placa(`🥾 Trilha → ${s.nome}`, e.x, e.z, a.sab ? "#3a1d1d" : "#e6efd0", a.sab ? "#ffb3a8" : "#1d1d1b")); }
  // sabotagens
  const E = S.E;
  for (const [sid, o] of Object.entries(E.sab || {})) if (!G.marc.sab[sid]) G.marc.sab[sid] = criarSab(sid, o);
  for (const sid of Object.keys(G.marc.sab)) if (!E.sab || !E.sab[sid]) { removerSab(G.marc.sab[sid]); delete G.marc.sab[sid]; }
  // rádios dos Guardiões isolados (até alguém reportar)
  for (const [k, i] of Object.entries(E.iso || {})) { if (!i.rep && !G.marc.iso[k]) G.marc.iso[k] = M.marcador(TEX.radio || (TEX.radio = M.texIcone("📻", "#bfe6ff")), i.x, i.z, 2.2); if (i.rep && G.marc.iso[k]) { M.remover(G.marc.iso[k]); delete G.marc.iso[k]; } }
}
function criarSab(sid, o) {
  const S_ = Q.sabotagens[o.tipo], s = { o, objs: [], fogo: [], fum: [], tipo: o.tipo };
  s.objs.push(M.marcador(TEX["s" + o.tipo] || (TEX["s" + o.tipo] = M.texIcone(S_.icone, "#f6a49c", "#7a1d14")), o.x, o.z, 2.8));
  const rnd = (a) => (Math.random() * 2 - 1) * a;
  if (o.tipo === "lixo") { const tex = ["🧴", "🥫", "📦", "🛍️"].map(e => TEX["l" + e] || (TEX["l" + e] = M.canvasTex(64, 64, c => { c.font = "48px 'Noto Color Emoji',sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(e, 32, 34); }))); for (let i = 0; i < 9; i++) s.objs.push(M.spriteSolto(tex[i % 4], o.x + rnd(5), o.z + rnd(5), 0.9, 0.9, 0.2)); }
  if (o.tipo === "queimada") { const fr = M.framesFogo(); for (let i = 0; i < 6; i++) s.fogo.push(M.spriteSolto(fr[i % fr.length], o.x + rnd(4), o.z + rnd(4), 2.6, 3.4, 0)); for (let i = 0; i < 4; i++) s.fum.push(M.spriteSolto(M.texFumaca(), o.x + rnd(3), o.z + rnd(3), 7, 7, 4)); }
  if (o.tipo === "quintal") for (let i = 0; i < 5; i++) s.fum.push(M.spriteSolto(M.texFumaca(), o.x + rnd(3), o.z + rnd(3), 5, 5, 2));
  if (o.tipo === "assoreamento") { s.agua = M.disco(0x5a7fa0, 0.55, 2, o.x, o.z, 0.3); const T = tarefaPorId(o.sirene); if (T) s.objs.push(M.marcador(TEX.sir || (TEX.sir = M.texIcone("🚨", "#f6a49c", "#7a1d14")), T.x, T.z, 2.8)); const tm = TEX.monte || (TEX.monte = M.canvasTex(64, 48, c => { c.fillStyle = "#a08050"; c.beginPath(); c.ellipse(32, 36, 30, 12, 0, 0, 7); c.fill(); c.fillStyle = "#8a6a3a"; c.beginPath(); c.ellipse(26, 30, 16, 10, 0, 0, 7); c.fill(); })); for (let i = 0; i < 5; i++) s.objs.push(M.spriteSolto(tm, o.x + rnd(3), o.z + rnd(3), 2.2, 1.6, 0)); }
  if (o.tipo === "areia") { s.retro = [M.retroescavadeira(o.x - 2, o.z, 0.4), M.retroescavadeira(o.x + 3, o.z + 2, 2.6)]; s.objs.push(...s.retro); }
  if (o.tipo === "desmatamento") { M.desmatar(o.x, o.z, 12); const tt = TEX.toco || (TEX.toco = M.canvasTex(64, 64, c => { c.font = "48px 'Noto Color Emoji',sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("🪵", 32, 36); })); for (let i = 0; i < 8; i++) s.objs.push(M.spriteSolto(tt, o.x + rnd(9), o.z + rnd(9), 1.1, 1.1, 0)); }
  return s;
}
function removerSab(s) { for (const m of [...s.objs, ...s.fogo, ...s.fum, s.agua]) M.remover(m); }
function animarSab(dt, t) {
  const E = S.E, agora = S.rede.agora();
  for (const s of Object.values(G.marc.sab)) {
    const idade = (agora - s.o.t) / 1000;
    s.fogo.forEach((f, i) => { const fr = M.framesFogo(); f.material.map = fr[Math.floor(t * 10 + i) % fr.length]; const k = Math.min(2.2, 0.8 + idade / 30); f.scale.set(2.6 * k, 3.4 * k, 1); });
    s.fum.forEach((f, i) => { f.position.y += dt * 0.8; f.material.opacity = 0.7 * (1 - ((t * 0.25 + i * 0.2) % 1)); if (((t * 0.25 + i * 0.2) % 1) < 0.02) f.position.y = M.chao(f.position.x, f.position.z) + 2; });
    if (s.agua) { const r = Math.min(26, 2 + idade * 0.45); s.agua.scale.setScalar(r); }
    if (s.retro) s.retro.forEach((r, i) => { r.userData.braco.rotation.z = Math.sin(t * 1.5 + i) * 0.35; });
  }
}

/* ---------- papel ---------- */
function mostrarPapel() {
  const sab = souSab(), ov = $("ov-papel"), c = ov.querySelector(".papel-c"); c.classList.toggle("sab", sab);
  $("papel-t").textContent = S.cfg.treino ? "Modo treino" : sab ? "Sabotador" : "Guardião";
  const parc = sab && S.papel.parceiros && S.papel.parceiros.length ? ` Seu parceiro: ${S.papel.parceiros.map(k => S.jog[k]?.nome).join(", ")}.` : "";
  $("papel-txt").textContent = S.cfg.treino ? "Percorra o mapa e faça as tarefas para conhecer o jogo. Não há Sabotador no treino." : (sab ? Q.textos.sabotador + parc : Q.textos.guardiao);
  retratoCv($("papel-cv"), EU.avatar, EU.acess, 0, "frente"); ov.classList.remove("oculto"); som(sab ? "iso" : "sino");
}
function mostrarIsolado() { const ov = $("ov-papel"); ov.querySelector(".papel-c").classList.remove("sab"); $("papel-t").textContent = "Você foi isolado!"; $("papel-txt").textContent = Q.textos.isolado; retratoCv($("papel-cv"), EU.avatar, EU.acess); ov.classList.remove("oculto"); setTimeout(() => ov.classList.add("oculto"), 4500); }
$("ov-papel").onclick = () => { if (S.E && S.E.fase !== "papeis") $("ov-papel").classList.add("oculto"); };

/* ---------- lista de tarefas ---------- */
function atualizarTarefas() {
  if (!S.papel) return; const el = $("lista-tar"), feitas = S.papel.feitas || {}, sab = souSab();
  const n = S.papel.tarefas.filter(t => feitas[t.id] || G.feitasLocal.has(t.id)).length;
  el.innerHTML = `<h4>${G.listaFechada ? "▸ " : "▾ "}${sab ? "Tarefas de fachada (não contam)" : `Suas tarefas (${n}/${S.papel.tarefas.length})`}</h4><ul>${S.papel.tarefas.map(t => { const T = tarefaPorId(t.id); if (!T) return ""; const ok = feitas[t.id] || G.feitasLocal.has(t.id); return `<li class="${ok ? "ok" : ""}">${ESF_ICONE[T.esfera]} <span>${esc(T.nome)}${t.atlas ? " 📖" : ""} <small>· ${esc(T.lugar)}</small></span></li>`; }).join("")}</ul>`;
  if (G.listaFechada === undefined) G.listaFechada = matchMedia("(max-height:560px), (max-width:560px)").matches;
  el.classList.toggle("fechada", G.listaFechada); el.querySelector("h4").onclick = () => { G.listaFechada = !G.listaFechada; atualizarTarefas(); };
  const tag = $("papel-tag"); tag.className = sab ? "sab" : fantasma() ? "iso" : ""; tag.textContent = S.cfg.treino ? "Treino" : fora() ? "Fora da expedição" : isolado() ? "Isolado (sem rádio)" : sab ? "☠ Sabotador" : "Guardião";
}

/* ---------- entrada ---------- */
const tecla = {};
addEventListener("keydown", e => {
  if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT" || e.target.tagName === "TEXTAREA") return;
  tecla[e.key.toLowerCase()] = true;
  if (!G.ativo || G.aberto || !S.E || S.E.fase !== "jogo") return;
  if (e.key === " ") { e.preventDefault(); $("a-usar").click(); } if (e.key.toLowerCase() === "r") $("a-reportar").click(); if (e.key.toLowerCase() === "q" && souSab()) $("a-isolar").click(); if (e.key.toLowerCase() === "t") $("a-atalho").click();
});
addEventListener("keyup", e => { tecla[e.key.toLowerCase()] = false; });
// joystick flutuante: no celular, tocar em qualquer ponto livre da metade esquerda da tela faz o controle aparecer ali
const joy = { on: false, x: 0, y: 0, id: null, cx: 0, cy: 0 }, ej = $("joy"), bj = ej.querySelector("i"), zj = $("joy-zona");
const raioJoy = () => ej.offsetWidth / 2 || 56;
const mj = e => { const R = raioJoy(); let dx = (e.clientX - joy.cx) / R, dy = (e.clientY - joy.cy) / R; const m = Math.hypot(dx, dy); if (m > 1) { dx /= m; dy /= m; } joy.x = dx; joy.y = dy; bj.style.transform = `translate(${dx * R * 0.62}px,${dy * R * 0.62}px)`; };
function iniciarJoy(e, flutuante) {
  if (joy.on) return; joy.on = true; joy.id = e.pointerId; e.preventDefault();
  if (flutuante) { const R = raioJoy(), r = $("tela-jogo").getBoundingClientRect(); ej.style.left = (e.clientX - r.left - R) + "px"; ej.style.top = (e.clientY - r.top - R) + "px"; ej.style.bottom = "auto"; }
  const b = ej.getBoundingClientRect(); joy.cx = b.left + b.width / 2; joy.cy = b.top + b.height / 2;
  ej.classList.add("ativo"); (flutuante ? zj : ej).setPointerCapture(e.pointerId); mj(e);
}
function soltarJoy(e) { if (!joy.on || (e && e.pointerId !== joy.id)) return; joy.on = false; joy.x = joy.y = 0; bj.style.transform = ""; ej.classList.remove("ativo"); ej.style.left = ej.style.top = ej.style.bottom = ""; }
ej.onpointerdown = e => iniciarJoy(e, false); zj.onpointerdown = e => iniciarJoy(e, true);
for (const el of [ej, zj]) { el.onpointermove = e => { if (joy.on && e.pointerId === joy.id) mj(e); }; el.onpointerup = el.onpointercancel = soltarJoy; }
$("z-mais").onclick = () => G.dist = Math.max(14, G.dist / 1.25); $("z-menos").onclick = () => G.dist = Math.min(70, G.dist * 1.25);
$("c3d").addEventListener("wheel", e => { G.dist = Math.max(14, Math.min(70, G.dist * (e.deltaY > 0 ? 1.1 : 0.9))); }, { passive: true });
$("mini").onclick = () => $("mini").classList.toggle("grande");

/* ---------- movimento ---------- */
function mover(dt) {
  const p = G.eu; let ix = (tecla.d || tecla.arrowright ? 1 : 0) - (tecla.a || tecla.arrowleft ? 1 : 0), iz = (tecla.s || tecla.arrowdown ? 1 : 0) - (tecla.w || tecla.arrowup ? 1 : 0);
  if (joy.on) { ix = joy.x; iz = joy.y; }
  const m = Math.hypot(ix, iz); p.a = m > 0.15 ? 1 : 0; if (!p.a) return;
  ix /= m; iz /= m; const forca = joy.on ? Math.min(1, 0.55 + 0.45 * Math.min(1, (m - 0.12) / 0.6)) : 1;
  let v = 11 * forca * (fantasma() ? 1.15 : 1); if (M.aguaP(p.x, p.z) === 4 && !fantasma()) v *= 0.6;
  const nx = p.x + ix * v * dt, nz = p.z + iz * v * dt;
  const ok = (x, z) => M.dentro(x, z) && (fantasma() || (M.altP(x, z) - M.altP(p.x, p.z)) / (v * dt * M.M_POR_UN) <= 1.4);
  if (ok(nx, nz)) { p.x = nx; p.z = nz; } else if (ok(nx, p.z)) p.x = nx; else if (ok(p.x, nz)) p.z = nz; else if (!M.dentro(nx, nz)) aviso(`Limite de Cachoeiras de Macacu com ${M.vizinho(nx, nz) || "outro município"}.`, 1.5); else aviso("Muito íngreme por aqui! Procure outro caminho ou use uma trilha.", 1.5);
  if (Math.abs(ix) > Math.abs(iz) * 0.7) { p.f = "lado"; p.fl = ix < 0 ? 1 : 0; } else p.f = iz < 0 ? "costas" : "frente";
  p.t += dt;
}
function enviarPos() {
  const agora = performance.now(), p = G.eu; if (agora - G.ultEnv < 170) return;
  const v = { x: Math.round(p.x * 10) / 10, z: Math.round(p.z * 10) / 10, f: p.f, fl: p.fl, a: p.a, t: S.rede.agora() };
  if (G.enviado && G.enviado.x === v.x && G.enviado.z === v.z && G.enviado.a === v.a && G.enviado.f === v.f && agora - G.ultEnv < 1500) return;
  G.ultEnv = agora; G.enviado = v; S.rede.set(`${S.P}/pos/${S.k}`, v); if (S.anf) S.anf.pos[S.k] = v;
}

/* ---------- quem eu vejo ---------- */
function raioVisao() { if (fantasma()) return R_VISAO * 1.3; if (!souSab() && S.E && S.E.neblinaAte && S.rede.agora() < S.E.neblinaAte) return R_NEBLINA; return R_VISAO; }
function posVista(k) {
  const p = S.pos[k]; if (!p) return null; const agora = performance.now(), k_ = Math.min(1, (agora - (p.rec || agora)) / 220);
  p.rx = p.ant.x + (p.x - p.ant.x) * k_; p.rz = p.ant.z + (p.z - p.ant.z) * k_; return { x: p.rx, z: p.rz, f: FACE_N[FACE[p.f] ?? 0] || p.f || "frente", fl: p.fl, a: p.a };
}
function desenharJogadores(t) {
  const R = raioVisao(), eu = G.eu, euFant = fantasma();
  for (const k of Object.keys(S.jog)) {
    if (!G.boneco[k] && S.jog[k]) { const j = S.jog[k], parc = souSab() && S.papel.parceiros && S.papel.parceiros.includes(k); G.boneco[k] = M.criarBoneco(j.avatar || "lontrilha", "nenhum", minhaCor(k), (parc ? "☠ " : "") + j.nome); }
  }
  for (const k of Object.keys(G.boneco)) if (!S.jog[k]) { G.boneco[k].remover(); delete G.boneco[k]; }
  for (const [k, b] of Object.entries(G.boneco)) {
    if (k === S.k) { b.atualizar(eu.x, eu.z, eu.f, !!eu.fl, eu.t, !!eu.a); b.deFantasma(euFant); b.mostrar(true); continue; }
    const p = posVista(k); if (!p) { b.mostrar(false); continue; }
    const fant = fantasma(k), d = Math.hypot(p.x - eu.x, p.z - eu.z);
    let ve = d < R && (!fant || euFant) && S.E.fase === "jogo";
    if (S.cfg.treino) ve = false;
    b.mostrar(ve); if (!ve) continue;
    b.deFantasma(fant); b.atualizar(p.x, p.z, p.f, !!p.fl, t + k.length, !!p.a);
  }
}

/* ---------- ações por perto ---------- */
function contexto() {
  const eu = G.eu, E = S.E, c = { usar: null, reportar: null, emerg: false, atalho: null, isolar: null };
  if (!E || E.fase !== "jogo") return c;
  const perto = (o, r = R_USO) => Math.hypot(o.x - eu.x, o.z - eu.z) < r, livre = !fantasma();
  // resolver sabotagens
  if (!fantasma()) for (const [sid, o] of Object.entries(E.sab || {})) {
    if (o.tipo === "assoreamento") { const T = tarefaPorId(o.sirene); if (T && perto(T) && !(o.partes || {}).sirene) { c.usar = { tipo: "resolver", sid, parte: "sirene", jogo: "sirene", nome: "Acionar a sirene do alagamento", lugar: T.lugar }; break; } if (perto(o) && !(o.partes || {}).desobstruir) { c.usar = { tipo: "resolver", sid, parte: "desobstruir", jogo: "desobstruir", nome: "Desobstruir o afluente", lugar: o.lugar }; break; } continue; }
    if (perto(o, R_USO + 1)) { const Sb = Q.sabotagens[o.tipo]; c.usar = { tipo: "resolver", sid, jogo: Sb.resolve, nome: o.tipo === "queimada" ? "Apagar a queimada" : `Resolver: ${Sb.nome}`, lugar: o.lugar, crise: !!Sb.crise }; break; }
  }
  if (!c.usar && S.papel) for (const t of S.papel.tarefas) { if ((S.papel.feitas || {})[t.id] || G.feitasLocal.has(t.id)) continue; const T = tarefaPorId(t.id); if (T && perto(T)) { c.usar = { tipo: "tarefa", id: t.id, atlas: t.atlas, jogo: T.tipo, nome: T.nome, lugar: T.lugar, T }; break; } }
  if (livre && !S.cfg.treino) {
    for (const [k, i] of Object.entries(E.iso || {})) if (!i.rep && perto(i, R_USO + 3)) { c.reportar = { alvo: k }; break; }
    if (!c.reportar) for (const [sid, o] of Object.entries(E.sab || {})) if (!o.rep && perto(o, R_USO + 4)) { c.reportar = { sid }; break; }
    c.emerg = perto(Q.base, R_USO + 3) && !(E.emerg || {})[S.k];
  }
  for (const a of Q.atalhos) { if (a.sab && !souSab()) continue; if (perto(a.a, 2.8)) c.atalho = a.b; else if (perto(a.b, 2.8)) c.atalho = a.a; }
  if (souSab() && !fora()) {
    let melhor = null, dm = R_ISOLAR;
    for (const k of Object.keys(S.jog)) { if (k === S.k || fantasma(k) || (S.papel.parceiros || []).includes(k)) continue; const p = posVista(k); if (!p) continue; const d = Math.hypot(p.x - eu.x, p.z - eu.z); if (d < dm) { dm = d; melhor = k; } }
    c.isolar = melhor;
  }
  return c;
}
let CTX = {};
function atualizarBotoes() {
  CTX = contexto(); const E = S.E, agora = S.rede.agora();
  $("a-usar").disabled = !CTX.usar; $("a-usar").querySelector("small").textContent = CTX.usar ? (CTX.usar.tipo === "resolver" ? "Resolver" : "Usar") : "Usar";
  $("a-reportar").classList.toggle("oculto", !CTX.reportar); $("a-emerg").classList.toggle("oculto", !CTX.emerg); $("a-atalho").classList.toggle("oculto", !CTX.atalho);
  const sab = souSab() && !fora() && E && E.fase === "jogo";
  $("a-sabotar").classList.toggle("oculto", !sab); $("a-isolar").classList.toggle("oculto", !sab);
  if (sab) {
    const cs = Math.ceil((S.papel.coolSab - agora) / 1000), ci = Math.ceil((S.papel.coolIso - agora) / 1000);
    $("a-sabotar").querySelector("small").textContent = cs > 0 ? `${cs} s` : "Sabotar"; $("a-sabotar").disabled = cs > 0;
    $("a-isolar").querySelector("small").textContent = ci > 0 ? `${ci} s` : "Isolar"; $("a-isolar").disabled = ci > 0 || !CTX.isolar;
  }
}
const acao = a => S.rede.push(`${S.P}/acoes`, { ...a, k: S.k, t: S.rede.agora() });
$("a-usar").onclick = () => { if (CTX.usar) abrirTarefa(CTX.usar); };
$("a-reportar").onclick = () => { if (!CTX.reportar) return; acao({ tipo: "reportar", ...CTX.reportar }); som("sino"); };
$("a-emerg").onclick = () => { if (!CTX.emerg) return; acao({ tipo: "emergencia" }); som("sino"); };
$("a-isolar").onclick = () => { if (!CTX.isolar) return toast("Chegue bem perto de um Guardião que esteja sozinho."); acao({ tipo: "isolar", alvo: CTX.isolar }); };
$("a-atalho").onclick = () => { if (!CTX.atalho) return; const d = CTX.atalho; document.body.style.transition = "filter .25s"; document.body.style.filter = "brightness(0)"; setTimeout(() => { G.eu.x = d.x + 1.5; G.eu.z = d.z + 1.5; M.povoar(G.eu.x, G.eu.z, true); document.body.style.filter = ""; aviso(`Trilha até ${d.nome}.`, 2); }, 280); };
$("a-sabotar").onclick = abrirSabotagens;
$("btn-sair-jogo").onclick = () => { if (confirm("Sair da partida?")) sairSala(); };

/* ---------- sabotagens (menu do Sabotador) ---------- */
function abrirSabotagens() {
  const E = S.E, el = $("sab-lista"); el.innerHTML = "";
  const crise = Object.values(E.sab || {}).some(o => Q.sabotagens[o.tipo].crise || o.tipo === "neblina");
  for (const [s, Sb] of Object.entries(Q.sabotagens)) {
    const remoto = Sb.crise || s === "neblina", ativa = Object.values(E.sab || {}).some(o => o.tipo === s);
    const perto = remoto || Sb.onde.some(o => Math.hypot(o.x - G.eu.x, o.z - G.eu.z) < 60);
    const b = document.createElement("button"); b.innerHTML = `<span class="i">${Sb.icone}</span><span><b>${esc(Sb.nome)}${Sb.crise ? " · CRISE" : ""}</b>${esc(Sb.desc)}${!remoto ? `<br><small>Precisa estar perto de: ${Sb.onde.map(o => esc(o.lugar)).join(", ")}</small>` : ""}</span>`;
    b.disabled = ativa || (remoto && crise) || !perto; el.appendChild(b);
    b.onclick = () => { acao({ tipo: "sabotar", s }); $("ov-sab").classList.add("oculto"); };
  }
  $("sab-msg").textContent = "Cada sabotagem deixa uma marca no mapa e um registro de onde aconteceu. Cuidado com quem está olhando!";
  $("ov-sab").classList.remove("oculto");
}
$("sab-fechar").onclick = () => $("ov-sab").classList.add("oculto");

/* ---------- minijogos ---------- */
async function abrirTarefa(u) {
  if (G.aberto) return; G.aberto = u; G.eu.a = 0;
  $("mj-lugar").textContent = u.lugar || ""; $("mj-nome").textContent = u.nome; const el = $("mj-corpo"); el._fim = null; el._cancelar = null;
  $("ov-tarefa").classList.remove("oculto");
  const sujo = Object.values(S.E.sab || {}).some(o => o.tipo === "lixo" && Math.hypot(o.x - G.eu.x, o.z - G.eu.z) < 35);
  const opts = { sujo: u.tipo === "tarefa" && sujo, crise: u.crise };
  if (u.jogo === "apagar" && u.tipo === "resolver") { let ult = 0; opts.aoApagar = () => { const a = performance.now(); if (a - ult > 900) { ult = a; acao({ tipo: "resolver", sid: u.sid }); } }; opts.crise = true; }
  let ok = await MINIJOGOS[u.jogo](el, opts);
  if (ok && u.tipo === "tarefa" && u.atlas && Q.atlas[u.id] && !souSab()) ok = await perguntaAtlas(el, Q.atlas[u.id], modoAtlas(), abrirPagina);
  $("ov-tarefa").classList.add("oculto"); const aberto = G.aberto; G.aberto = null;
  if (!ok || !aberto) return;
  if (u.tipo === "tarefa") { acao({ tipo: "tarefa", id: u.id }); G.feitasLocal.add(u.id); som("ok"); atualizarTarefas(); if (!souSab()) mostrarSaiba(u.T); }
  else if (u.tipo === "resolver") { if (u.jogo !== "apagar") acao({ tipo: "resolver", sid: u.sid, parte: u.parte }); som("ok"); aviso(u.parte === "sirene" ? "Sirene acionada! Falta desobstruir o afluente (se ainda não foi feito)." : u.parte === "desobstruir" ? "Afluente desobstruído! Falta acionar a sirene (se ainda não foi feito)." : "Feito!", 3); }
}
function fecharTarefa() { if (!G.aberto) return; const el = $("mj-corpo"); if (el._cancelar) el._cancelar(); $("ov-tarefa").classList.add("oculto"); G.aberto = null; }
$("mj-fechar").onclick = fecharTarefa;
function mostrarSaiba(T) {
  if (!T) return; $("sb-tit").textContent = T.nome + " · " + T.lugar; $("sb-txt").textContent = T.saiba;
  const dig = modoAtlas() === "digital"; $("sb-atlas").textContent = `Leia mais no Atlas Macacu, p. ${T.pag}.`; $("sb-abrir").classList.toggle("oculto", !dig); $("sb-abrir").onclick = () => abrirPagina(T.pag);
  $("ov-saiba").classList.remove("oculto");
}
$("sb-ok").onclick = () => $("ov-saiba").classList.add("oculto");
const PAGINAS = [60, 68, 69, 75, 80, 82, 84, 85, 87, 91, 104, 105];
function abrirPagina(p) { p = +String(p).split(" ")[0]; if (!PAGINAS.includes(p)) p = PAGINAS.reduce((a, b) => Math.abs(b - p) < Math.abs(a - p) ? b : a); $("atlas-t").textContent = `Atlas Macacu · página ${p}`; $("atlas-img").src = `atlas/p${p}.jpg`; $("ov-atlas").classList.remove("oculto"); }
$("atlas-fechar").onclick = () => $("ov-atlas").classList.add("oculto");

/* ---------- reuniões ---------- */
let reuIni = 0, meuVoto = null, selVoto = null, ultFrase = 0;
function abrirReuniao() {
  fecharTarefa(); $("ov-sab").classList.add("oculto"); $("ov-saiba").classList.add("oculto"); $("mini").classList.remove("grande");
  const R = S.E.reuniao; reuIni = R.ini; meuVoto = null; selVoto = null; som("sino");
  const quem = S.jog[R.por]?.nome || "Alguém";
  $("reu-motivo").textContent = R.motivo === "emergencia" ? `${quem} apertou o botão de emergência na Base.` : R.motivo === "isolado" ? `${quem} encontrou o rádio de ${S.jog[R.alvo]?.nome || "um Guardião"}, que foi isolado.` : `${quem} reportou uma sabotagem: ${Q.sabotagens[S.E.sab?.[R.alvo]?.tipo]?.nome || "poluição"} em ${S.E.sab?.[R.alvo]?.lugar || ""}.`;
  montarFrases(); desenharVotacao(); desenharChat();
  $("reu-livre").classList.toggle("oculto", !S.cfg.chatLivre); $("ov-reuniao").classList.remove("oculto");
  const pode = !fantasma(); $("reu-pular").disabled = !pode; $("fr-enviar").disabled = !pode;
  $("reu-aviso").textContent = pode ? "Conversem e votem em quem vocês acham que é o Sabotador, ou pulem a votação." : "Sem rádio: você acompanha a reunião, mas não fala nem vota.";
}
function desenharVotacao() {
  const E = S.E; if (!E || !E.reuniao) return; const R = E.reuniao, el = $("reu-jog"); el.innerHTML = "";
  for (const k of Object.keys(S.jog).sort((a, b) => (S.jog[a].t || 0) - (S.jog[b].t || 0))) {
    if (!S.papel) continue; const j = S.jog[k], f = E.fora[k], iso = E.iso[k] && E.iso[k].rep, b = document.createElement("button");
    b.className = (f ? "fora " : iso ? "iso " : "") + (selVoto === k ? "sel" : "");
    b.innerHTML = `<canvas width="120" height="150"></canvas><span>${esc(j.nome)}${k === S.k ? " (você)" : ""}</span><span class="st">${f ? "fora da expedição" : iso ? "sem rádio" : ""}</span>${R.votos[k] ? '<span class="votou">✉️</span>' : ""}<i class="cor" style="background:${corCss(minhaCor(k))}"></i>`;
    el.appendChild(b); retratoCv(b.querySelector("canvas"), j.avatar, j.acess);
    if (!f && !iso && !fantasma() && !meuVoto) b.onclick = () => { selVoto = k; $("reu-votar").disabled = false; $("reu-votar").textContent = `Votar em ${j.nome}`; desenharVotacao(); };
  }
}
$("reu-votar").onclick = () => { if (!selVoto || meuVoto) return; meuVoto = selVoto; acao({ tipo: "voto", alvo: selVoto }); $("reu-votar").disabled = true; $("reu-pular").disabled = true; $("reu-votar").textContent = "Voto enviado"; };
$("reu-pular").onclick = () => { if (meuVoto) return; meuVoto = "pular"; acao({ tipo: "voto", alvo: "pular" }); $("reu-votar").disabled = true; $("reu-pular").disabled = true; $("reu-votar").textContent = "Você pulou"; };
function lugaresFrase() { const l = new Set([Q.base.lugar]); for (const t of Q.tarefas) l.add(t.lugar); for (const s of Object.values(Q.sabotagens)) for (const o of s.onde) l.add(o.lugar); return [...l].sort((a, b) => a.localeCompare(b, "pt")); }
function montarFrases() {
  const m = $("fr-modelo"); m.innerHTML = Q.frases.map((f, i) => `<option value="${i}">${esc(f.replace(/\[(\w+)\]/g, "…"))}</option>`).join("");
  const opts = tipo => tipo === "lugar" ? lugaresFrase() : tipo === "jogador" ? Object.keys(S.jog).filter(k => k !== S.k && !S.E.fora[k]).map(k => S.jog[k].nome) : [...new Set(Q.tarefas.map(t => t.nome))];
  const atualizar = () => { const f = Q.frases[+m.value], vars = [...f.matchAll(/\[(\w+)\]/g)].map(x => x[1]);
    ["fr-a", "fr-b"].forEach((id, i) => { const s = $(id); if (vars[i]) { s.classList.remove("oculto"); s.innerHTML = opts(vars[i]).map(o => `<option>${esc(o)}</option>`).join(""); } else s.classList.add("oculto"); }); };
  m.onchange = atualizar; atualizar();
}
$("fr-enviar").onclick = () => {
  if (fantasma() || performance.now() - ultFrase < 2500) return; ultFrase = performance.now();
  let f = Q.frases[+$("fr-modelo").value], i = 0; f = f.replace(/\[(\w+)\]/g, () => $(i++ === 0 ? "fr-a" : "fr-b").value);
  S.rede.push(`${S.P}/chat`, { k: S.k, txt: f, t: S.rede.agora() });
};
$("fr-livre-env").onclick = () => { const v = $("fr-livre").value.trim().slice(0, 100); if (!v || fantasma() || !S.cfg.chatLivre || performance.now() - ultFrase < 2500) return; ultFrase = performance.now(); $("fr-livre").value = ""; S.rede.push(`${S.P}/chat`, { k: S.k, txt: v, livre: 1, t: S.rede.agora() }); };
function desenharChat() {
  const el = $("reu-msgs"); if (!el || !S.E) return;
  const msgs = Object.values(S.chat || {}).filter(m => S.jog[m.k] && !S.E.fora[m.k] && !S.E.iso[m.k]).sort((a, b) => a.t - b.t);
  el.innerHTML = msgs.map(m => `<div class="m"><b style="color:${corCss(minhaCor(m.k) === 0xecf0f1 ? 0x666666 : minhaCor(m.k))}">${esc(S.jog[m.k].nome)}:</b>${esc(m.txt)}</div>`).join("") || `<p class="fraco">Ninguém falou ainda.</p>`;
  el.scrollTop = el.scrollHeight;
}
function mostrarResultado() {
  $("ov-reuniao").classList.add("oculto"); const r = S.E.resultado; if (!r) return;
  const j = r.sai ? S.jog[r.sai] : null;
  $("res-t").textContent = j ? `${j.nome} saiu da expedição` : "Ninguém saiu";
  $("res-txt").textContent = j ? (r.era ? (r.era === "sabotador" ? `${j.nome} ERA o Sabotador!` : `${j.nome} não era o Sabotador.`) : "O papel não foi revelado.") : "Empate ou votação pulada.";
  const cv = $("res-cv"); if (j) retratoCv(cv, j.avatar, j.acess, 0, "frente"); else nitido(cv);
  $("ov-res").classList.remove("oculto");
}

/* ---------- fim: Relatório Ambiental ---------- */
let salvouFim = false;
function mostrarFim() {
  fecharTarefa(); for (const id of ["ov-reuniao", "ov-res", "ov-sab", "ov-saiba", "ov-papel"]) $(id).classList.add("oculto");
  const E = S.E, euSab = (E.papeisFim || {})[S.k] === "sabotador", venci = (E.vencedor === "sabotador") === euSab;
  $("fim-t").textContent = E.cfg.treino ? "Treino concluído!" : E.vencedor === "guardioes" ? "Os Guardiões venceram!" : "O Sabotador venceu!";
  $("fim-motivo").textContent = `${E.motivo} Tempo de partida: ${Math.floor((E.fimT || 0) / 60000)} min ${Math.round((E.fimT || 0) / 1000) % 60} s.`;
  desenharMapaFim();
  const tipos = [...new Set(E.marcas.filter(m => Q.vidaReal[m.tipo]).map(m => m.tipo))];
  $("fim-cards").innerHTML = (tipos.length ? tipos : ["lixo", "queimada"]).map(t => { const v = Q.vidaReal[t]; return `<div class="vr"><b>${Q.sabotagens[t].icone} ${esc(v.titulo)}</b>${esc(v.txt)} <small>Atlas Macacu, p. ${v.pag}.</small></div>`; }).join("");
  const ks = Object.keys(E.papeisFim || {}).sort((a, b) => (E.pontos[b] || 0) - (E.pontos[a] || 0));
  $("fim-jog").innerHTML = `<table class="tab-jog"><tr><th>Jogador</th><th>Papel</th><th>Tarefas</th><th>Pontos</th></tr>${ks.map(k => `<tr><td>${esc(S.jog[k]?.nome || "(saiu)")}</td><td class="${E.papeisFim[k] === "sabotador" ? "sab" : ""}">${E.papeisFim[k] === "sabotador" ? "☠ Sabotador" : "Guardião"}${E.fora[k] ? " · saiu na votação" : E.iso[k] ? " · isolado" : ""}</td><td>${E.feitas[k] || 0}</td><td>${(E.pontos[k] || 0).toLocaleString("pt-BR")}</td></tr>`).join("")}</table>`;
  $("ov-fim").classList.remove("oculto"); som(venci ? "ok" : "erro");
  if (!salvouFim && !E.cfg.treino && S.jog[S.k]) {
    salvouFim = true; $("fim-salvo").textContent = "Salvando no ranking…";
    salvar({ nome: EU.nome, turma: EU.turma, pontos: E.pontos[S.k] || 0, papel: euSab ? "sabotador" : "guardiao", venceu: venci, modo: modoAtlas(), jogadores: ks.length })
      .then(r => $("fim-salvo").textContent = r.online ? "Resultado salvo no ranking." : "Resultado salvo neste aparelho.").catch(e => { console.warn(e); $("fim-salvo").textContent = "Não foi possível salvar no ranking agora."; });
  }
}
function desenharMapaFim() {
  const cv = $("fim-mapa"), c = cv.getContext("2d"), E = S.E, W = cv.width, H = cv.height, kx = W / M.DW, kz = H / M.DH;
  c.fillStyle = "#eee"; c.fillRect(0, 0, W, H); if (M.TEXTURA_URL.v) c.drawImage(M.TEXTURA_URL.v, 0, 0, W, H);
  const pt = (x, z, e, cor, r = 16) => { c.fillStyle = cor; c.beginPath(); c.arc(x * kx, z * kz, r, 0, 7); c.fill(); c.strokeStyle = "#1d1d1b"; c.lineWidth = 2; c.stroke(); c.font = `${r * 1.2}px 'Noto Color Emoji',sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(e, x * kx, z * kz + 1); };
  for (const T of Q.tarefas) { let feita = false; for (const k in S.anf?.papeis || {}) if (S.anf.papeis[k].feitas[T.id]) feita = true; if (feita || (S.papel && (S.papel.feitas || {})[T.id])) { c.fillStyle = "#4f9a3a"; c.beginPath(); c.arc(T.x * kx, T.z * kz, 6, 0, 7); c.fill(); } }
  pt(Q.base.x, Q.base.z, "🔔", "#f6dcc5", 14);
  for (const m of E.marcas) { if (m.tipo === "voto") continue; if (m.tipo === "iso") pt(m.x, m.z, "📻", "#bfe6ff", 13); else pt(m.x, m.z, Q.sabotagens[m.tipo].icone, m.ok ? "#cfe8c3" : "#f6a49c", 15); }
}
$("fim-menu").onclick = () => { $("ov-fim").classList.add("oculto"); salvouFim = false; sairSala(); };
$("fim-denovo").onclick = async () => {
  $("ov-fim").classList.add("oculto"); salvouFim = false;
  if (S.local || ehHost()) { const bots = Object.keys(S.jog).filter(k => k.includes("_bot")).length, treino = S.cfg.treino, local = S.local; await sairSala(); if (local) criarSala({ local: true, bots, treino }); else criarSala({}); }
  else { const cod = S.cod; await sairSala(); toast(`Peça para quem criou a sala ${cod} abrir uma nova sala.`); }
};

/* ---------- minimapa ---------- */
const miniCv = $("mini-cv"), mc = miniCv.getContext("2d"); let miniFundo = null;
function desenharMini(t) {
  if (!M.TEXTURA_URL.v) return; const W = miniCv.width, H = miniCv.height, kx = W / M.DW, kz = H / M.DH;
  if (!miniFundo) { miniFundo = document.createElement("canvas"); miniFundo.width = W; miniFundo.height = H; miniFundo.getContext("2d").drawImage(M.TEXTURA_URL.v, 0, 0, W, H); }
  mc.drawImage(miniFundo, 0, 0);
  const ic = (x, z, e, s = 15) => { mc.font = `${s}px 'Noto Color Emoji',sans-serif`; mc.textAlign = "center"; mc.textBaseline = "middle"; mc.fillText(e, x * kx, z * kz); };
  ic(Q.base.x, Q.base.z, "🔔", 13);
  for (const a of Q.atalhos) { if (a.sab && !souSab()) continue; mc.strokeStyle = a.sab ? "rgba(200,60,60,.8)" : "rgba(255,255,255,.85)"; mc.setLineDash([4, 4]); mc.lineWidth = 2; mc.beginPath(); mc.moveTo(a.a.x * kx, a.a.z * kz); mc.lineTo(a.b.x * kx, a.b.z * kz); mc.stroke(); mc.setLineDash([]); }
  if (S.papel) for (const tt of S.papel.tarefas) { if ((S.papel.feitas || {})[tt.id] || G.feitasLocal.has(tt.id)) continue; const T = tarefaPorId(tt.id); if (!T) continue; mc.fillStyle = "#ffd23f"; mc.strokeStyle = "#1d1d1b"; mc.lineWidth = 1.5; mc.beginPath(); mc.arc(T.x * kx, T.z * kz, 5, 0, 7); mc.fill(); mc.stroke(); }
  for (const o of Object.values(S.E?.sab || {})) { const crise = Q.sabotagens[o.tipo].crise; ic(o.x, o.z, Q.sabotagens[o.tipo].icone, crise ? 16 + Math.sin(t * 6) * 3 : 14); if (o.tipo === "assoreamento") { const T = tarefaPorId(o.sirene); if (T) ic(T.x, T.z, "🚨", 13); } }
  mc.fillStyle = corCss(minhaCor(S.k)); mc.strokeStyle = "#fff"; mc.lineWidth = 2.5; mc.beginPath(); mc.arc(G.eu.x * kx, G.eu.z * kz, 6, 0, 7); mc.fill(); mc.stroke();
}

/* ---------- HUD ---------- */
let hudT = 0;
function atualizarHud(t) {
  const E = S.E; if (!E) return; const agora = performance.now(); if (agora - hudT < 150) return; hudT = agora;
  $("b-tar").style.width = E.barra + "%"; $("t-tar").textContent = Math.floor(E.barra) + "%";
  $("b-pol").style.width = E.pol + "%"; $("t-pol").textContent = Math.floor(E.pol) + "%";
  document.querySelector(".h-barra.pol").classList.toggle("oculto", !!E.cfg.treino);
  const crise = Object.values(E.sab || {}).find(o => Q.sabotagens[o.tipo].crise), el = $("crise");
  if (crise && E.fase === "jogo") { const s = Math.max(0, Math.ceil((crise.fim - S.rede.agora()) / 1000)), Sb = Q.sabotagens[crise.tipo];
    const falta = crise.tipo === "assoreamento" ? ` · ${crise.partes?.desobstruir ? "✅" : "⬜"} desobstruir ${crise.partes?.sirene ? "✅" : "⬜"} sirene (${tarefaPorId(crise.sirene)?.lugar})` : ` · ${Object.values(crise.juntos || {}).filter(x => S.rede.agora() - x < 4500).length}/2 Guardiões apagando`;
    el.innerHTML = `${Sb.icone} CRISE: ${esc(Sb.nome)} em ${esc(crise.lugar)} · ${s} s<small>${esc(falta)}</small>`; el.classList.remove("oculto"); }
  else el.classList.add("oculto");
  if (E.fase === "reuniao" && E.reuniao) { const s = Math.max(0, Math.ceil((E.reuniao.ate - S.rede.agora()) / 1000)); $("reu-tempo").textContent = s + " s"; if (E.reuniao.ini === reuIni) desenharVotos(); }
  atualizarBotoes(); atualizarMarcadores();
}
let votosDesenhados = "";
function desenharVotos() { const ch = JSON.stringify(S.E.reuniao.votos) + selVoto; if (ch !== votosDesenhados) { votosDesenhados = ch; desenharVotacao(); } }
function vinheta() {
  const v = $("vinheta"), R = raioVisao(); if (!M.cam) return;
  const p = new THREE.Vector3(G.eu.x, M.chao(G.eu.x, G.eu.z) + 1, G.eu.z).project(M.cam), q = new THREE.Vector3(G.eu.x + R, M.chao(G.eu.x, G.eu.z) + 1, G.eu.z).project(M.cam);
  const cx = (p.x + 1) / 2 * innerWidth, cy = (1 - p.y) / 2 * innerHeight, r = Math.max(60, Math.abs((q.x - p.x) / 2 * innerWidth));
  v.style.setProperty("--cx", cx + "px"); v.style.setProperty("--cy", cy + "px"); v.style.setProperty("--r", r + "px");
  v.className = fantasma() ? "fantasma" : R === R_NEBLINA ? "neblina" : "";
}
function neblinaCena() {
  if (!M.cena) return; const neb = !souSab() && S.E && S.E.neblinaAte && S.rede.agora() < S.E.neblinaAte;
  const cor = neb ? 0xb9bdb9 : 0xcfe6f2; M.cena.fog.color.setHex(cor); M.cena.background.setHex(cor);
  if (neb) { M.cena.fog.near = 8; M.cena.fog.far = 60; }
}

/* ================================================================== LAÇO */
let ult = performance.now();
function laco(agora) {
  const dt = Math.max(0, Math.min(0.1, (agora - ult) / 1000)); ult = agora; const t = agora / 1000;
  if (G.ativo && S.E && mapaPronto) {
    if (S.E.fase === "jogo" && !G.aberto && !document.querySelector(".ov:not(.oculto):not(#ov-papel)")) mover(dt); else G.eu.a = 0;
    if (S.E.fase === "jogo" || S.E.fase === "papeis") enviarPos();
    M.povoar(G.eu.x, G.eu.z);
    desenharJogadores(t); animarSab(dt, t);
    M.desenhar(G.eu, G.dist, 0, dt); neblinaCena();
    vinheta(); atualizarHud(t); desenharMini(t);
  } else if (!$("tela-menu").classList.contains("oculto") && mapaPronto) { desenharDesfile(t, dt); if (Math.floor(t * 8) !== Math.floor((t - dt) * 8)) desenharMenuAnim(t); }
  climaMusica();
  requestAnimationFrame(laco);
}
requestAnimationFrame(laco);
function desenharMenuAnim(t) {
  if (!$("ov-pers").classList.contains("oculto")) { $("pers").querySelectorAll("button").forEach(b => retratoCv(b.querySelector("canvas"), b.dataset.id, null, b.dataset.id === EU.avatar ? t : 0)); const { c, W, H } = nitido($("pers-grande")); M.desenharSprite(c, EU.avatar, ["frente", "lado", "costas"][Math.floor(t / 3) % 3], t, W / 2, H - 10, H * 0.8); }
}
// desfile dos personagens no fundo do menu (como os tripulantes flutuando no Among Us)
const DESFILE = Object.keys(M.NOMES).map((id, i) => ({ id, x: i * 0.22, v: 0.035 + (i % 3) * 0.012, s: 0.8 + (i % 2) * 0.35, y: [0.86, 0.93, 0.8, 0.9, 0.84, 0.88][i] }));
function desenharDesfile(t, dt) {
  const cv = $("qm-fundo"), W = innerWidth, H = innerHeight, R = Math.min(2, devicePixelRatio || 1);
  if (cv.width !== Math.round(W * R) || cv.height !== Math.round(H * R)) { cv.width = Math.round(W * R); cv.height = Math.round(H * R); }
  const c = cv.getContext("2d"); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height); c.setTransform(R, 0, 0, R, 0, 0); c.imageSmoothingQuality = "high";
  for (const d of DESFILE) { d.x += d.v * dt; if (d.x > 1.15) d.x = -0.15; const h = Math.min(160, H * 0.18) * d.s, x = d.x * W, y = d.y * H;
    c.globalAlpha = 0.9; c.fillStyle = "rgba(0,0,0,.3)"; c.beginPath(); c.ellipse(x, y, h * 0.25, h * 0.05, 0, 0, 7); c.fill(); c.globalAlpha = 1;
    M.desenharSprite(c, d.id, "lado", t * (0.9 + d.v * 4), x, y, h); }
}

/* ================================================================== MÚSICA */
let fimTocado = false;
function climaMusica() {
  const E = S.E;
  if (!G.ativo || !E) { fimTocado = false; Mus.clima("menu"); if (Mus.MUS.on && !Mus.MUS.tmr && Mus.MUS.ac) Mus.ligar(); return; }
  if (E.fase === "fim") { if (!fimTocado) { fimTocado = true; const euSab = (E.papeisFim || {})[S.k] === "sabotador"; Mus.vinheta((E.vencedor === "sabotador") === euSab); } return; }
  fimTocado = false; if (Mus.MUS.on && !Mus.MUS.tmr && Mus.MUS.ac) Mus.ligar();
  if (E.fase === "reuniao" || E.fase === "resultado") Mus.clima("reuniao");
  else if (Object.values(E.sab || {}).some(o => Q.sabotagens[o.tipo].crise)) Mus.clima("crise");
  else Mus.clima(E.fase === "papeis" ? "menu" : "jogo");
}
function botoesMusica() { for (const id of ["qm-mus", "z-mus"]) $(id).classList.toggle("off", !Mus.MUS.on); $("aj-mus").textContent = `🎵 Música: ${Mus.MUS.on ? "ligada" : "desligada"}`; }
const alternarMusica = () => { Mus.alternar(); botoesMusica(); };
$("qm-mus").onclick = alternarMusica; $("aj-mus").onclick = alternarMusica; $("z-mus").onclick = alternarMusica; botoesMusica();
addEventListener("pointerdown", () => { if (Mus.MUS.on && !Mus.MUS.tmr) Mus.ligar(); }, { once: false, passive: true });

/* ================================================================== MENU NOVO */
// no celular: tela cheia e travar na horizontal ao primeiro toque nos botões do menu (onde o navegador permitir)
function telaCheiaHorizontal() {
  if (!matchMedia("(pointer:coarse)").matches || document.fullscreenElement) return;
  const el = document.documentElement; const p = el.requestFullscreen ? el.requestFullscreen({ navigationUI: "hide" }) : null;
  if (p && p.then) p.then(() => screen.orientation?.lock?.("landscape")).catch(() => {});
}
document.querySelectorAll(".qm-b").forEach(b => b.addEventListener("click", telaCheiaHorizontal));
$("qm-online").onclick = () => { $("qm-principal").classList.add("oculto"); $("qm-sub").classList.remove("oculto"); $("msg-menu").textContent = ""; };
$("qm-voltar").onclick = () => { $("qm-sub").classList.add("oculto"); $("qm-principal").classList.remove("oculto"); $("msg-menu").textContent = ""; };
$("qm-pers").onclick = () => $("ov-pers").classList.remove("oculto"); $("pers-ok").onclick = () => { $("ov-pers").classList.add("oculto"); desenharMenu(); };
$("qm-ajustes").onclick = () => $("ov-ajustes").classList.remove("oculto"); $("aj-ok").onclick = () => $("ov-ajustes").classList.add("oculto");
$("qm-como").onclick = () => $("ov-como").classList.remove("oculto"); $("como-ok").onclick = () => $("ov-como").classList.add("oculto");

/* ================================================================== BOTÕES DO MENU */
$("btn-criar").onclick = () => criarSala({});
$("btn-entrar").onclick = () => entrarComCodigo($("cod").value);
$("cod").addEventListener("keydown", e => { if (e.key === "Enter") entrarComCodigo($("cod").value); });
$("btn-bots").onclick = () => criarSala({ local: true, bots: 5 });
$("btn-treino").onclick = () => criarSala({ local: true, treino: true });
$("btn-add-bot").onclick = addBot; $("btn-tira-bot").onclick = tirarBot;
$("btn-comecar").onclick = comecar; $("btn-sair-sala").onclick = () => sairSala();
$("btn-abertas").onclick = async () => {
  if (!lerNome() || precisaMapa()) return;
  try { S.rede = await Rede.online(); } catch (e) { $("msg-menu").textContent = e.message; return; }
  mostrar("tela-abertas"); $("lista-abertas").innerHTML = `<p class="fraco">Procurando salas…</p>`;
  const un = S.rede.sub("qep/abertas", v => {
    const agora = S.rede.agora(), l = Object.entries(v || {}).filter(([, s]) => agora - (s.t || 0) < 3600e3 && s.n < s.max).sort((a, b) => b[1].t - a[1].t);
    $("lista-abertas").innerHTML = l.length ? l.map(([cod, s]) => `<div class="item"><span>Sala de ${esc(s.nome)} · ${s.n}/${s.max} ${s.atlas === "digital" ? "💻" : s.atlas === "impresso" ? "📖" : ""}</span><button class="botao" data-c="${cod}">Entrar</button></div>`).join("") : `<p class="fraco">Nenhuma sala aberta agora. Crie uma!</p>`;
    $("lista-abertas").querySelectorAll("[data-c]").forEach(b => b.onclick = () => { un(); entrarComCodigo(b.dataset.c); });
  });
  $("btn-abertas-voltar").onclick = () => { un(); mostrar("tela-menu"); };
  $("btn-nova-aberta").onclick = () => { un(); criarSala({ aberta: true }); };
};
$("btn-ranking").onclick = async () => {
  $("ov-ranking").classList.remove("oculto"); $("rank-lista").innerHTML = `<p class="fraco">Carregando…</p>`;
  try { const l = await listar(30); $("rank-lista").innerHTML = l.length ? l.map((r, i) => `<div class="item"><span>${i + 1}. ${r.modo === "digital" ? "💻" : "📖"} ${esc(r.nome)}${r.turma ? ` <small class="fraco">(${esc(r.turma)})</small>` : ""} · ${r.papel === "sabotador" ? "☠ Sabotador" : "Guardião"}${r.venceu ? " 🏆" : ""}</span><b>${(r.pontos || 0).toLocaleString("pt-BR")}</b></div>`).join("") : `<p class="fraco">Ninguém no ranking ainda.</p>`; }
  catch (e) { $("rank-lista").innerHTML = `<p class="fraco">Não foi possível carregar o ranking.</p>`; }
};
$("rank-fechar").onclick = () => $("ov-ranking").classList.add("oculto");
// conta do site preenche nome e grupo (o avatar escolhido na conta vira o personagem)
addEventListener("atlasjogador", () => { const j = window.AtlasConta?.jogador?.(); if (j && j.avatar && M.NOMES[j.avatar] && !PREF.avatar) { EU.avatar = j.avatar; montarMenu(); } });

/* ================================================================== CARREGAR */
(async () => {
  try {
    await M.carregarMapa($("c3d"), (pct, et) => { $("barra-carga").style.width = pct + "%"; $("carga").textContent = pct < 100 ? `Preparando o mapa 3D do município… ${pct}%` : "Mapa 3D pronto."; });
    mapaPronto = true; montarMenu(); $("carga").textContent = "Mapa 3D pronto."; setTimeout(() => document.querySelector(".qm-carga").classList.add("pronta"), 1200);
    window.__qep = { S, G, M, EU };
    if (prm.has("auto")) { $("nome").value = $("nome").value || "Teste"; const a = prm.get("auto"); if (a === "treino") criarSala({ local: true, treino: true }); else criarSala({ local: true, bots: +a || 5 }); }
  } catch (e) { console.error(e); $("carga").textContent = "Não foi possível carregar o mapa 3D: " + e.message; }
})();
