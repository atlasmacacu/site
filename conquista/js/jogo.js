// ===== CONQUISTA DE MACACU · CLIENTE (mesa, sala, partida) =====
import * as TB from "./tabuleiro.js";
import { local, online } from "./rede.js";
import { Anfitriao, LOC, RECURSOS, NOME_REC, LIDERES, NOME_LIDER, COR_EQ, EQUIPES, LIDER_EQ, PADRAO, PAPEIS, NOME_PAPEL, MISSOES, CRISES, acoesPossiveis, projetoDe, territorio, vizinhasDoTerritorio, temRec, aliados } from "./regras.js";
import { icone, estandarte, SIMBOLO_LIDER } from "./simbolos.js";
import { carimbo } from "./carimbos.js";
import * as PP from "./passaporte.js";
import * as RK from "./ranking.js?v=2";
import * as MUS from "./musica.js";

const $ = id => document.getElementById(id);
const PRM = new URLSearchParams(location.search), TESTE = PRM.has("teste");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const L = () => LOC();
const PAG = () => window.CQ_PAG;
const CFG = window.CQ_CONFIG || {};
const PREF = (() => { try { return JSON.parse(localStorage.getItem("cq_pref") || "{}"); } catch { return {}; } })();
const guardarPref = () => { try { localStorage.setItem("cq_pref", JSON.stringify(PREF)); } catch {} };
const PROIBIDAS = ["merda", "porra", "caralho", "puta", "buceta", "viado", "fdp", "bosta", "cu ", "otario", "otário", "idiota", "burro"];
const limpo = t => { let s = String(t || "").replace(/\s+/g, " ").trim().slice(0, 18); const b = s.toLowerCase() + " "; return PROIBIDAS.some(p => b.includes(p)) ? "" : s; };

const S = { rede: null, P: null, cod: null, k: null, info: null, jog: {}, E: null, priv: null, eq: null, host: false, anf: null, subs: [], conq: new Set(), visto: { res: -1, crise: null, fim: false, ev: null }, selec: -1, tela: "mesa", donoAnt: {}, cuidAnt: {} };
let toastT = null;
function toast(t, ms = 2600) { const el = $("toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("on"), ms); }
function msgMesa(t) { const el = $("msg-mesa"); el.textContent = t; el.classList.add("on"); clearTimeout(msgMesa.t); msgMesa.t = setTimeout(() => el.classList.remove("on"), 3500); }
function abrir(id, html) { const o = $(id); o.innerHTML = html; o.hidden = false; o.onclick = e => { if (e.target === o && o.dataset.fixo !== "1") fechar(id); }; o.querySelectorAll("[data-fechar]").forEach(b => b.onclick = () => fechar(id)); return o; }
function fechar(id) { const o = $(id); if (o) { o.hidden = true; o.innerHTML = ""; } }
const botaoFechar = `<button class="fechar" data-fechar type="button" aria-label="Fechar">${icone("fechar")}</button>`;
const nomeEu = () => limpo($("nome").value) || "Jogador";
const turmaEu = () => String($("turma").value || "").trim().slice(0, 30);
const recIcone = (r, n, extra = "") => `<span class="rec ${r} ${extra}" title="${NOME_REC[r]}">${icone(r)}<b>${n}</b></span>`;
const custoTxt = c => Object.entries(c || {}).map(([r, n]) => `${n} ${NOME_REC[r].toLowerCase()}`).join(" + ");
function paginaBtn(p, impresso) {
  if (!p) return `<span class="pag-atlas impresso">${icone("livro")} Conceito básico</span>`;
  return impresso ? `<span class="pag-atlas impresso">${icone("livro")} Procure no Atlas, p. ${p}</span>` : `<button class="pag-atlas" type="button" data-pag="${p}">${icone("livro")} Ver no Atlas, p. ${p}</button>`;
}
function ligarPaginas(raiz) { raiz.querySelectorAll("[data-pag]").forEach(b => b.onclick = e => { e.stopPropagation(); verPagina(+b.dataset.pag); }); }
function verPagina(p) {
  const n = String(p).padStart(3, "0");
  const o = abrir("ov-pagina", `${botaoFechar}<div class="pg-box"><img src="${CFG.paginas || "../assets/atlas/paginas/"}p${n}.webp" alt="Página ${p} do Atlas Macacu"></div>`);
  o.dataset.fixo = "1"; const img = o.querySelector("img"); img.onclick = () => img.classList.toggle("zoom");
}

/* ================================================================= MESA */
function desenharMapaPapel() {
  const svg = $("mapa-papel"); let h = "";
  for (const l of L()) h += `<path d="${l.d}"/>`;
  h += `<path class="lim" d="${window.CQ_LIMITE}"/>`; svg.innerHTML = h;
}
let carregando = null;
function iniciarMaquete() {
  if (carregando) return carregando;
  const barra = $("carga-mesa");
  carregando = TB.iniciar($("mapa"), { modo: "maquete", teste: TESTE }, (p, t) => { barra.style.setProperty("--p", Math.round(p * 100) + "%"); $("carga-txt").textContent = t; })
    .then(() => { $("mapa").classList.add("on"); barra.classList.add("ok"); posicionarLideresMaquete(); TB.T.aoQuadro = quadroJogo; })
    .catch(e => { console.error(e); $("carga-txt").textContent = "Não foi possível montar a maquete 3D neste aparelho."; });
  return carregando;
}
function posicionarLideresMaquete() { const lugares = ["Boca do Mato", "Japuíba", "Santo Amaro", "Papucaia", "Faraó de Cima", "Guapiaçu"]; LIDERES.forEach((id, n) => TB.posicionarLider(id, L().findIndex(l => l.nome === lugares[n]), 3.4)); }
async function prepararMesa() {
  desenharMapaPapel();
  $("nome").value = PREF.nome || ""; $("turma").value = PREF.turma || "";
  for (const id of ["nome", "turma"]) $(id).addEventListener("change", () => { PREF.nome = $("nome").value; PREF.turma = $("turma").value; guardarPref(); });
  $("b-online").onclick = () => mostrarSub("sub-online");
  $("b-treino").onclick = () => mostrarSub("sub-treino");
  $("b-turma").onclick = () => criarSala("turma");
  document.querySelectorAll("[data-voltar]").forEach(b => b.onclick = () => mostrarSub(null));
  $("b-criar").onclick = () => criarSala("online");
  $("b-entrar").onclick = () => entrarSala($("cod").value);
  $("cod").addEventListener("keydown", e => { if (e.key === "Enter") entrarSala($("cod").value); });
  $("treino-n").querySelectorAll("button").forEach(b => b.onclick = () => { $("treino-n").querySelectorAll("button").forEach(x => x.classList.toggle("sel", x === b)); });
  $("b-treinar").onclick = () => criarSala("treino", +($("treino-n").querySelector(".sel")?.dataset.n || 2));
  $("b-caderno").onclick = mostrarCaderno; $("b-passaporte").onclick = () => mostrarPassaporte(); $("b-cortica").onclick = mostrarCortica; $("b-ajustes").onclick = mostrarAjustes;
  const dia = PP.localidadeDoDia(); $("dia-nome").textContent = dia.nome; $("liga-tempo").textContent = RK.temporada().nome;
  const pp = await PP.carregar(); atualizarContPassaporte(pp);
  if (pp.dias?.[PP.hoje()]) $("dia-estado").textContent = "feito hoje";
  document.addEventListener("pointerdown", () => MUS.ligar(), { once: true });
  if (PRM.has("cod")) { $("cod").value = PRM.get("cod"); mostrarSub("sub-online"); }
  iniciarMaquete();
  window.addEventListener("atlasjogador", async () => { atualizarContPassaporte(await PP.carregar()); });
}
function atualizarContPassaporte(pp) { $("pp-cont").textContent = `${Object.keys(pp.selos).length} de ${L().length} carimbos`; }
function mostrarSub(id) { for (const s of ["sub-online", "sub-treino"]) $(s).hidden = s !== id; }
function mostrarCaderno() {
  abrir("ov-caderno", `<div class="janela caderno-j">${botaoFechar}<h2>Caderno de campo</h2>
  <div class="pg">
    <div><h3>${icone("conquistar")} O objetivo</h3><p>Cada equipe começa com uma localidade. Conquiste outras resolvendo desafios tirados do Atlas. O mapa começa em sépia e ganha a cor de quem conquista.</p></div>
    <div><h3>${icone("mapa")} Só se avança pelo limite</h3><p>Você só alcança localidades que <b>fazem limite</b> com o seu território, como no mapa de localidades do Atlas (p. 23).</p></div>
    <div><h3>${icone("pessoa")} Quatro papéis</h3><ul><li><b>Cartógrafo:</b> escolhe para onde a equipe avança.</li><li><b>Pesquisador:</b> responde os desafios com o Atlas.</li><li><b>Guardião:</b> cuida das localidades e dos recursos.</li><li><b>Porta-voz:</b> negocia com as outras equipes.</li></ul><p>Os papéis trocam a cada rodada.</p></div>
    <div><h3>${icone("explorar")} As ações</h3><ul><li><b>Explorar:</b> revela a ficha da vizinha e facilita o desafio.</li><li><b>Conquistar:</b> desafio sobre a localidade. Custa 1 do recurso dela.</li><li><b>Disputar:</b> tomar de outra equipe. As duas respondem.</li><li><b>Cuidar:</b> um projeto contra o risco do lugar. Protege e rende mais.</li><li><b>Extrair:</b> +2 de recurso, mas o Equilíbrio cai.</li></ul></div>
    <div><h3>${icone("vida")} Recursos</h3><p>Água, solo, ar, energia e vida. Cada localidade rende o seu recurso principal a cada rodada; cuidada, rende também o segundo.</p></div>
    <div><h3>${icone("alerta")} O Equilíbrio do Município</h3><p>Extrair e deixar localidades sem cuidado faz a barra cair. Abaixo da metade, estoura uma crise real do Atlas: enchente, deslizamento, queimada, falta d'água ou lixo no rio. Só todas as equipes juntas conseguem conter.</p></div>
    <div><h3>${icone("missao")} Missão secreta e pontos</h3><p>Localidade vale 1 (cuidada, 2). Missão cumprida, 5. Ajudar a conter crise, 1. Se o Equilíbrio terminar em 60 ou mais, todo mundo ganha 3.</p></div>
    <div><h3>${icone("carimbo")} Passaporte</h3><p>Cada localidade que sua equipe conquista ganha um carimbo no seu passaporte. Complete bacias e degraus do relevo para ganhar títulos.</p></div>
  </div></div>`);
}
async function mostrarPassaporte(destacar = []) {
  if (!Array.isArray(destacar)) destacar = [];
  const pp = await PP.carregar(), prog = PP.progresso(pp);
  const tit = prog.map(t => `<span class="titulo ${t.ok ? "ok" : ""}">${esc(t.nome)}<small>${t.feitos} de ${t.total}</small></span>`).join("");
  const selos = [...L()].sort((a, b) => a.nome.localeCompare(b.nome)).map(l => { const s = pp.selos[l.nome]; return s ? `<div class="selo ${destacar.includes(l.nome) ? "novo" : ""}" title="${esc(l.nome)}">${carimbo(l, { data: s.d, dourado: s.dourado, sufixo: "p" })}</div>` : `<div class="selo vazio"><span>${esc(l.nome)}</span></div>`; }).join("");
  abrir("ov-passaporte", `<div class="janela passaporte-j">${botaoFechar}<div class="pp-topo"><h2>Passaporte de Macacu</h2><span class="chip">${Object.keys(pp.selos).length} de ${L().length} carimbos</span><span class="chip">${pp.partidas || 0} partidas · ${pp.vitorias || 0} vitórias</span></div>
  <div class="pp-titulos">${tit}</div><div class="pp-grade">${selos}</div></div>`);
}
async function mostrarCortica() {
  const dia = PP.localidadeDoDia(), pp = await PP.carregar(), feito = pp.dias?.[PP.hoje()];
  const o = abrir("ov-cortica", `<div class="janela">${botaoFechar}<h2>Quadro de avisos</h2><p>${esc(RK.temporada().nome)} · ${esc(RK.temporada().id)}</p>
  <div class="colunas"><div><h3>Liga das turmas</h3><div id="liga-c">Carregando…</div></div>
  <div><h3>Desafio do dia</h3><p><b>${esc(dia.nome)}</b>: três desafios sobre esta localidade. Acerte pelo menos dois para ganhar o carimbo dourado.</p>
  <div class="acoes-j"><button class="bt-tinta" id="b-dia" type="button" ${feito ? "disabled" : ""}>${feito ? "Feito hoje" : "Aceitar o desafio"}</button></div></div></div></div>`);
  $("b-dia").onclick = () => { fechar("ov-cortica"); desafioDoDia(); };
  try {
    const lg = await RK.liga();
    $("liga-c").innerHTML = lg.turmas.length ? `<table class="liga-tab"><tr><th>#</th><th>Turma ou grupo</th><th>Pontos</th><th>Partidas</th></tr>${lg.turmas.map((t, i) => `<tr><td>${i + 1}</td><td>${esc(t.turma)}</td><td>${t.pontos}</td><td>${t.partidas}</td></tr>`).join("")}</table>` : `<p>Nenhuma turma pontuou nesta temporada ainda. Preencha "Turma ou grupo" na ficha antes de jogar.</p>`;
  } catch { $("liga-c").textContent = "Sem conexão com a liga agora."; }
}
function mostrarAjustes() {
  const a = PREF.atlas || "digital";
  const o = abrir("ov-ajustes", `<div class="janela" style="width:min(460px,100%)">${botaoFechar}<h2>Ajustes</h2>
  <h3>Música</h3><div class="sub-escolha"><button type="button" id="aj-mus" class="${MUS.MUS.on ? "sel" : ""}">${MUS.MUS.on ? "Ligada" : "Desligada"}</button></div>
  <h3>Atlas no treino e no desafio do dia</h3><div class="sub-escolha" id="aj-atlas"><button type="button" data-a="impresso" class="${a === "impresso" ? "sel" : ""}">Impresso</button><button type="button" data-a="digital" class="${a === "digital" ? "sel" : ""}">Digital</button></div>
  <h3>Tela</h3><div class="sub-escolha"><button type="button" id="aj-cheia">Tela cheia</button></div></div>`);
  $("aj-mus").onclick = e => { const on = MUS.alternar(); e.target.textContent = on ? "Ligada" : "Desligada"; e.target.classList.toggle("sel", on); };
  o.querySelectorAll("#aj-atlas button").forEach(b => b.onclick = () => { PREF.atlas = b.dataset.a; guardarPref(); o.querySelectorAll("#aj-atlas button").forEach(x => x.classList.toggle("sel", x === b)); });
  $("aj-cheia").onclick = () => telaCheia();
}
function telaCheia() { const el = document.documentElement; if (!document.fullscreenElement && el.requestFullscreen) el.requestFullscreen({ navigationUI: "hide" }).then(() => screen.orientation?.lock?.("landscape")).catch(() => {}); }
// desafio do dia: três perguntas sobre a localidade do dia
async function desafioDoDia() {
  const dia = PP.localidadeDoDia(), seed = [...PP.hoje()].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const ds = [1, 2, 3].map(n => window.CQ_DESAFIOS.gerar(dia.nome, { nivel: n, seed: seed + n * 101, modoAtlas: PREF.atlas || "digital" }));
  let i = 0, certos = 0; const imp = (PREF.atlas || "digital") === "impresso";
  const passo = () => {
    if (i >= ds.length) return finalDia();
    const d = ds[i];
    const o = abrir("ov-dia", `<div class="janela desafio-j" style="--c:#a87510">${botaoFechar}<div class="des-topo"><span class="chip">Desafio do dia · ${i + 1} de 3</span><span class="chip">${esc(dia.nome)}</span></div>
      <p class="des-q">${esc(d.q)}</p><div class="des-ops">${d.ops.map((op, n) => `<button type="button" data-i="${n}">${esc(op)}</button>`).join("")}</div>
      <div class="des-quem">${paginaBtn(d.pag, imp)}${d.campo ? `<span class="chip">${icone("mapa")} Missão de campo</span>` : ""}</div><p id="dia-ex"></p></div>`);
    ligarPaginas(o);
    o.querySelectorAll(".des-ops button").forEach(b => b.onclick = () => {
      const n = +b.dataset.i, ok = n === d.ok; if (ok) certos++;
      o.querySelectorAll(".des-ops button").forEach((x, m) => { x.disabled = true; if (m === d.ok) x.classList.add("certa"); else if (m === n) x.classList.add("errada"); });
      $("dia-ex").innerHTML = `<b>${ok ? "Certo!" : "Não foi dessa vez."}</b> ${esc(d.ex)}<div class="acoes-j"><button class="bt-tinta" type="button" id="dia-prox">${i < 2 ? "Próximo" : "Ver resultado"}</button></div>`;
      $("dia-prox").onclick = () => { i++; passo(); };
    });
  };
  const finalDia = async () => {
    const ganhou = certos >= 2; let novos = [];
    if (ganhou) novos = await PP.carimbar([dia.nome], { dourado: true, dia: PP.hoje() }); else await PP.carimbar([], { dia: PP.hoje() });
    $("dia-estado").textContent = "feito hoje";
    abrir("ov-dia", `<div class="janela" style="width:min(460px,100%);text-align:center">${botaoFechar}<h2>${ganhou ? "Carimbo dourado!" : "Volte amanhã"}</h2><p>Você acertou ${certos} de 3 sobre ${esc(dia.nome)}.</p>
      ${ganhou ? `<div style="width:200px;margin:8px auto" class="selo novo">${carimbo(dia, { dourado: true, sufixo: "dia" })}</div>` : `<p>Amanhã é outra localidade.</p>`}<div class="acoes-j" style="justify-content:center"><button class="bt-tinta" data-fechar type="button">Fechar</button></div></div>`);
    atualizarContPassaporte(await PP.carregar());
  };
  passo();
}

/* ================================================================= SALAS */
const NOVO_COD = () => Array.from({ length: 5 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 32)]).join("");
function meuRegistro(extra = {}) { return { nome: nomeEu(), turma: turmaEu(), avatar: window.AtlasConta?.jogador?.()?.avatar || "lontrilha", t: S.rede.agora(), ...extra }; }
function limparSala() { S.subs.forEach(u => { try { u && u(); } catch {} }); S.subs = []; if (S.anf) S.anf.parar(); S.anf = null; S.E = null; S.priv = null; S.eq = null; S.conq = new Set(); S.visto = { res: -1, crise: null, fim: false, ev: null }; S.donoAnt = {}; S.cuidAnt = {}; }
async function conectar(tipo) {
  if (tipo === "treino") return local();
  try { return await online(); } catch (e) { msgMesa(e.message || "Sem conexão com o jogo online."); throw e; }
}
async function criarSala(tipo, rivais = 2) {
  PREF.nome = $("nome").value; PREF.turma = $("turma").value; guardarPref();
  if (tipo !== "turma" && !limpo($("nome").value)) { msgMesa("Escreva seu nome na ficha antes de jogar."); $("nome").focus(); return; }
  let rede; try { rede = await conectar(tipo); } catch { return; }
  limparSala(); S.rede = rede; S.k = rede.k; S.local = tipo === "treino" || rede.tipo === "local";
  let cod = NOVO_COD();
  if (!S.local) for (let i = 0; i < 5 && (await rede.ler(`cq/salas/${cod}/info`)); i++) cod = NOVO_COD();
  S.cod = cod; S.P = `cq/salas/${cod}`; S.host = true;
  const telao = tipo === "turma";
  const cfg = { ...PADRAO, atlas: PREF.atlas || (telao ? "impresso" : "digital"), telao, tPlano: telao ? 70 : 50, tDesafio: telao ? 50 : 35, modo: tipo };
  const equipes = {}; if (tipo === "treino") EQUIPES.slice(1, 1 + rivais).forEach(e => equipes[e] = { bot: true });
  await rede.set(`${S.P}/info`, { host: S.k, criada: rede.agora(), estado: "lobby", cfg, equipes, local: S.local, t: rede.agora() });
  await rede.set(`${S.P}/jogadores/${S.k}`, meuRegistro({ equipe: tipo === "treino" ? "e1" : null, telao }));
  if (!S.local) rede.aoSair(S.P);
  abrirSala();
}
async function entrarSala(cod) {
  cod = String(cod || "").trim().toUpperCase(); if (cod.length < 4) { msgMesa("Digite o código da sala."); return; }
  if (!limpo($("nome").value)) { msgMesa("Escreva seu nome na ficha antes de entrar."); $("nome").focus(); return; }
  PREF.nome = $("nome").value; PREF.turma = $("turma").value; guardarPref();
  let rede; try { rede = await conectar("online"); } catch { return; }
  limparSala(); S.rede = rede; S.k = rede.k; S.cod = cod; S.P = `cq/salas/${cod}`; S.host = false; S.local = rede.tipo === "local";
  const info = await rede.ler(`${S.P}/info`).catch(() => null);
  if (!info) { msgMesa("Não encontrei essa sala. Confira o código."); return; }
  const jog = (await rede.ler(`${S.P}/jogadores`)) || {};
  if (info.estado !== "lobby" && !jog[S.k]) { msgMesa("Essa partida já começou."); return; }
  if (Object.keys(jog).length >= 24) { msgMesa("A sala está cheia."); return; }
  await rede.set(`${S.P}/jogadores/${S.k}`, meuRegistro({ equipe: jog[S.k]?.equipe || null }));
  if (!S.local) rede.aoSair(`${S.P}/jogadores/${S.k}`);
  abrirSala();
}
function abrirSala() {
  trocarTela("sala");
  S.subs.push(S.rede.sub(`${S.P}/info`, v => { if (!v) { if (S.cod) { voltarMesa(); toast("A sala foi fechada."); } return; } S.info = v; S.host = v.host === S.k; if (v.estado === "jogo" && S.tela !== "jogo") entrarJogo(); desenharSala(); }));
  S.subs.push(S.rede.sub(`${S.P}/jogadores`, v => { S.jog = v || {}; desenharSala(); }));
  S.subs.push(S.rede.sub(`${S.P}/estado`, v => { if (!v) return; const ant = S.E; S.E = v; aoEstado(ant, v); }));
  S.subs.push(S.rede.sub(`${S.P}/privado/${S.k}`, v => { S.priv = v; if (v) S.eq = v.eq || S.eq; }));
  $("sala-sair").innerHTML = icone("voltar"); $("sala-sair").onclick = () => sairSala();
}
async function sairSala() {
  try {
    if (S.host && S.info && (S.info.estado === "lobby" || S.local || (S.E && S.E.fase === "fim"))) await S.rede.remove(S.P);
    else if (S.rede && S.P) await S.rede.remove(`${S.P}/jogadores/${S.k}`);
  } catch {}
  voltarMesa();
}
function voltarMesa() { limparSala(); S.cod = null; S.P = null; S.info = null; trocarTela("mesa"); MUS.clima("menu"); }
function trocarTela(t) {
  S.tela = t; $("tela-mesa").hidden = t !== "mesa"; $("tela-sala").hidden = t !== "sala"; $("tela-jogo").hidden = t !== "jogo";
  const cv = $("mapa");
  if (t === "jogo") { $("tela-jogo").prepend(cv); cv.classList.remove("maquete"); if (TB.T.pronto) TB.definirModo("jogo"); }
  else if (cv.parentElement !== $("atlas")) { $("atlas").insertBefore(cv, $("atlas").querySelector(".fitas")); cv.classList.add("maquete"); if (TB.T.pronto) { TB.definirModo("maquete"); TB.pintarTudo({}, {}); TB.esconderLideres(); posicionarLideresMaquete(); } }
  for (const id of ["ov-desafio", "ov-resultado", "ov-evento", "ov-crise", "ov-neg", "ov-missao", "ov-fim", "ov-relatorio"]) fechar(id);
  $("rotulos").innerHTML = ""; rotulosFeitos = false;
}
function minhaEquipeLobby() { return S.jog[S.k]?.equipe || null; }
function membros(e) { return Object.entries(S.jog).filter(([, j]) => j.equipe === e).sort((a, b) => (a[1].t || 0) - (b[1].t || 0)); }
const NOME_BOT = { e1: "Lontras do Rio", e2: "Gotas da Serra", e3: "Ventos do Norte", e4: "Rochas Firmes", e5: "Chamas da Mata", e6: "Brotos do Vale" };
function nomeEquipe(e) { const m = membros(e)[0]; const inf = S.info?.equipes?.[e]; if (inf?.bot && !membros(e).length) return NOME_BOT[e]; return limpo(m?.[1]?.nomeEq) || NOME_BOT[e]; }
function desenharSala() {
  if (S.tela !== "sala" || !S.info) return;
  const cfg = { ...PADRAO, ...(S.info.cfg || {}) }, eu = minhaEquipeLobby(), telao = cfg.telao && S.host;
  $("sala-cod").textContent = S.local ? "TREINO" : S.cod; $("sala-tipo").textContent = S.local ? "Neste aparelho" : cfg.telao ? "Código da turma" : "Código da sala";
  $("sala-aviso").textContent = telao ? "Este aparelho é o telão. Os alunos entram com o código, em equipes, pelos tablets." : eu ? "Combine o nome da equipe. Quem entrou primeiro escreve." : "Toque em Entrar no estandarte da sua equipe.";
  const ativas = EQUIPES.filter(e => membros(e).length || S.info.equipes?.[e]?.bot);
  $("sala-comecar").hidden = !S.host; $("sala-comecar").disabled = ativas.length < 2;
  $("sala-comecar").onclick = comecarPartida;
  const el = $("estandartes"); const foco = document.activeElement?.dataset?.nomeEq;
  el.innerHTML = EQUIPES.map(e => {
    const ms = membros(e), lider = LIDER_EQ[e], cor = COR_EQ[e], bot = S.info.equipes?.[e]?.bot && !ms.length, primeiro = ms[0]?.[0] === S.k;
    const lista = ms.map(([k, j]) => `<li>${icone("pessoa")}${esc(j.nome)}${k === S.k ? " (você)" : ""}</li>`).join("") || (bot ? `<li>${icone("robo")}Equipe do computador</li>` : `<li style="opacity:.6">Ninguém ainda</li>`);
    const bts = [];
    if (!(cfg.telao && S.host)) { if (eu === e) bts.push(`<button class="bt-est sec" data-sair="${e}" type="button">Sair da equipe</button>`); else if (!bot) bts.push(`<button class="bt-est" data-entrar="${e}" type="button">Entrar</button>`); }
    if (S.host && !ms.length) bts.push(`<button class="bt-est sec" data-bot="${e}" type="button">${bot ? "Tirar o computador" : "Computador joga"}</button>`);
    return `<div class="est ${eu === e ? "minha" : ""} ${!ms.length && !bot ? "vazia" : ""}" style="--c:${cor}">${estandarte(cor, SIMBOLO_LIDER[lider])}<img class="est-lider" src="../expedicao/img/${lider}_menu.webp" alt="">
      <small class="lid">Liderada por ${NOME_LIDER[lider]}</small>
      <input class="est-nome" data-nome-eq="${e}" maxlength="18" value="${esc(nomeEquipe(e))}" ${primeiro ? "" : "readonly"} aria-label="Nome da equipe">
      <ul>${lista}</ul>${bts.join("")}</div>`;
  }).join("");
  el.querySelectorAll("[data-entrar]").forEach(b => b.onclick = () => S.rede.update(`${S.P}/jogadores/${S.k}`, { equipe: b.dataset.entrar }));
  el.querySelectorAll("[data-sair]").forEach(b => b.onclick = () => S.rede.update(`${S.P}/jogadores/${S.k}`, { equipe: null }));
  el.querySelectorAll("[data-bot]").forEach(b => b.onclick = () => { const e = b.dataset.bot, eqs = { ...(S.info.equipes || {}) }; if (eqs[e]?.bot) delete eqs[e]; else eqs[e] = { bot: true }; S.rede.update(`${S.P}/info`, { equipes: eqs }); });
  el.querySelectorAll(".est-nome:not([readonly])").forEach(inp => { inp.onchange = () => { const n = limpo(inp.value); if (!n) { inp.value = nomeEquipe(inp.dataset.nomeEq); toast("Escolha outro nome."); return; } S.rede.update(`${S.P}/jogadores/${S.k}`, { nomeEq: n }); }; if (foco === inp.dataset.nomeEq) inp.focus(); });
  // configuração
  const pode = S.host;
  for (const [id, chave] of [["cfg-rodadas", "rodadas"], ["cfg-tplano", "tPlano"], ["cfg-tdes", "tDesafio"]]) { const s = $(id); s.value = String(cfg[chave]); s.disabled = !pode; s.onchange = () => S.rede.update(`${S.P}/info`, { cfg: { ...cfg, [chave]: +s.value } }); }
  $("cfg-atlas").querySelectorAll("button").forEach(b => { b.setAttribute("aria-pressed", b.dataset.a === cfg.atlas); b.disabled = !pode; b.onclick = () => S.rede.update(`${S.P}/info`, { cfg: { ...cfg, atlas: b.dataset.a } }); });
  $("cfg-nota").textContent = cfg.atlas === "impresso" ? "Os desafios dizem a página; a equipe consulta o Atlas impresso." : "A página do Atlas abre no próprio jogo.";
}
async function comecarPartida() {
  const cfg = { ...PADRAO, ...(S.info.cfg || {}) };
  const equipes = {}; for (const e of EQUIPES) { if (membros(e).length) equipes[e] = { nome: nomeEquipe(e) }; else if (S.info.equipes?.[e]?.bot) equipes[e] = { nome: NOME_BOT[e], bot: true }; }
  if (Object.keys(equipes).length < 2) { toast("São precisas pelo menos duas equipes."); return; }
  const jog = (await S.rede.ler(`${S.P}/jogadores`)) || {};
  S.anf = new Anfitriao(S.rede, S.P, cfg, equipes, jog);
  await S.rede.update(`${S.P}/info`, { estado: "jogo" });
  await S.anf.iniciar();
}

/* ================================================================= PARTIDA */
let rotulosFeitos = false;
function entrarJogo() {
  trocarTela("jogo"); MUS.clima("jogo");
  if (!TB.T.pronto) iniciarMaquete().then(() => TB.definirModo("jogo"));
  TB.T.cbToque = tocouMapa;
  $("b-geral").innerHTML = icone("mapa"); $("b-geral").onclick = () => TB.visaoGeral();
  $("b-neg").innerHTML = icone("negociar"); $("b-neg").onclick = abrirNegociacao;
  $("b-missao").innerHTML = icone("missao"); $("b-missao").onclick = mostrarMissao;
  $("b-som").innerHTML = icone(MUS.MUS.on ? "som" : "semsom"); $("b-som").onclick = () => { const on = MUS.alternar(); $("b-som").innerHTML = icone(on ? "som" : "semsom"); };
  $("b-sair").innerHTML = icone("fechar"); $("b-sair").onclick = () => { if (S.E?.fase === "fim" || confirm("Sair da partida?")) sairSala(); };
  clearInterval(S.relogio); S.relogio = setInterval(relogio, 250);
}
function telao() { return S.info?.cfg?.telao && S.host && !S.eq; }
function minhaEq() { if (S.eq && S.E?.eq?.[S.eq]) return S.eq; const e = Object.entries(S.E?.eq || {}).find(([, q]) => (q.membros || []).includes(S.k)); if (e) S.eq = e[0]; return S.eq; }
function meusPapeis() { const e = minhaEq(); if (!e) return []; const p = S.E.eq[e].papeis || {}; return PAPEIS.filter(r => p[r] === S.k); }
function quemTem(papel) { const e = minhaEq(); const k = S.E?.eq?.[e]?.papeis?.[papel]; return k ? (S.jog[k]?.nome || "alguém") : ""; }
function enviar(a) { return S.rede.push(`${S.P}/acoes`, { k: S.k, t: S.rede.agora(), ...a }); }
function corDe(e) { return COR_EQ[e] || "#888"; }
const FASES = { plano: "Planejar", desafio: "Desafios", resultado: "Resultado", evento: "Acontecimento", crise: "Crise!", crisefim: "Crise", fim: "Fim da partida", inicio: "Começando" };
function relogio() {
  const E = S.E; if (!E || !E.prazo) { $("h-tempo").style.width = "0%"; return; }
  const tot = { plano: E.N && S.info?.cfg?.tPlano || 50, desafio: S.info?.cfg?.tDesafio || 35, crise: 40 }[E.fase] || 8;
  const resta = Math.max(0, (E.prazo - S.rede.agora()) / 1000); $("h-tempo").style.width = Math.min(100, resta / tot * 100) + "%";
  const t = document.querySelector("[data-tempo]"); if (t) t.textContent = Math.ceil(resta) + " s";
}
function aoEstado(ant, E) {
  if (S.tela !== "jogo") return;
  minhaEq();
  if (TB.T.pronto) atualizarMapa(ant, E);
  desenharHud(); desenharPlacar(); desenharPapel(); desenharPlano(); desenharPainel();
  const f = E.fase, f0 = ant?.fase;
  if (f === "plano" && f0 !== "plano") { for (const id of ["ov-desafio", "ov-resultado", "ov-evento", "ov-crise"]) fechar(id); $("aviso-toque").hidden = true; MUS.clima("jogo"); marcarAlcance(); retaFinal(); }
  if (f === "desafio") { mostrarDesafios(); if (f0 !== "desafio") MUS.clima("disputa"); }
  else { $("aviso-toque").hidden = true; if (f0 === "desafio") fechar("ov-desafio"); }
  if (f === "resultado" && S.visto.res !== E.rod) { S.visto.res = E.rod; mostrarResultado(); }
  if (f === "evento" && S.visto.ev !== E.rod) { S.visto.ev = E.rod; fechar("ov-resultado"); mostrarEvento(); }
  if (f === "crise" || f === "crisefim") { fechar("ov-evento"); mostrarCrise(); if (f0 !== "crise" && f === "crise") MUS.clima("crise"); }
  if (f === "fim" && !S.visto.fim) { S.visto.fim = true; mostrarFim(); }
  const neg = Object.values(E.neg || {}).some(n => n.para === minhaEq() && n.estado === "aberta"); $("b-neg").classList.toggle("marca", neg);
  if ($("ov-neg").hidden === false) desenharNegociacao();
}
function atualizarMapa(ant, E) {
  const cores = {}; for (const [e, q] of Object.entries(E.eq)) cores[e] = q.cor; TB.T.cor = cores;
  if (!rotulosFeitos) { criarRotulos(); TB.pintarTudo(E.dono, E.cuid, cores); S.donoAnt = { ...E.dono }; S.cuidAnt = { ...E.cuid }; posLideres(); const e = minhaEq(); if (e && E.eq[e].inicio != null) TB.focar(E.eq[e].inicio, 620); else TB.visaoGeral(); }
  // novas conquistas viram aquarela; perdas voltam ao sépia
  const novo = E.dono || {}, velho = S.donoAnt || {};
  for (const i of new Set([...Object.keys(novo), ...Object.keys(velho)])) {
    if (novo[i] !== velho[i]) {
      if (novo[i]) { TB.aquarela(+i, cores[novo[i]]); if (novo[i] === minhaEq()) S.conq.add(L()[i].nome); }
      else TB.apagar(+i);
    } else if (novo[i] && !!E.cuid?.[i] !== !!S.cuidAnt?.[i]) TB.aquarela(+i, cores[novo[i]]);
  }
  S.donoAnt = { ...novo }; S.cuidAnt = { ...(E.cuid || {}) };
  if (E.crise && (E.fase === "crise" || E.fase === "crisefim")) TB.destacar({ crise: E.crise.area, criseTipo: E.crise.tipo });
  else if (TB.T.crise?.length) TB.destacar({ crise: [] });
  posLideres(); atualizarRotulos();
}
function posLideres() { TB.esconderLideres(); for (const [e, q] of Object.entries(S.E.eq)) { const t = territorio(S.E, e); const i = t.includes(q.inicio) ? q.inicio : t[0]; if (i != null) TB.posicionarLider(q.lider, i, 1); } }
function criarRotulos() {
  const box = $("rotulos"); box.innerHTML = L().map((l, i) => `<div class="rot" data-i="${i}"><span class="band"></span><span>${esc(l.nome)}</span></div>`).join(""); rotulosFeitos = true;
}
let alcance = new Set();
function atualizarRotulos() {
  const E = S.E; if (!E) return;
  document.querySelectorAll("#rotulos .rot").forEach(el => { const i = +el.dataset.i, d = E.dono?.[i]; el.style.setProperty("--c", d ? corDe(d) : "transparent"); el.querySelector(".band").style.display = d ? "" : "none"; el.classList.toggle("cuid", !!E.cuid?.[i]); el.classList.toggle("alc", alcance.has(i)); });
}
function quadroJogo() {
  if (S.tela !== "jogo" || !rotulosFeitos) return;
  const toque = S.E?.fase === "desafio" && (S.E.des?.[minhaEq()] || []).some(d => d.tipo === "toque" && !d.respondeu);
  const perto = TB.T.dist < 430;
  document.querySelectorAll("#rotulos .rot").forEach(el => {
    const l = L()[+el.dataset.i], p = TB.telaDe(l.cx, TB.altura(l.cx, l.cy) + 4, l.cy);
    const mostra = !toque && !p.atras && (perto || S.E?.dono?.[el.dataset.i] || alcance.has(+el.dataset.i) || +el.dataset.i === S.selec);
    el.classList.toggle("fora", !mostra); if (mostra) { el.style.left = p.x + "px"; el.style.top = p.y + "px"; }
  });
}
function marcarAlcance() {
  const E = S.E, e = minhaEq(); alcance = new Set();
  if (e && E.fase === "plano") { const t = territorio(E, e); (t.length ? vizinhasDoTerritorio(E, e) : L().map((l, i) => i).filter(i => !E.dono[i])).forEach(i => alcance.add(i)); }
  TB.destacar({ marcados: alcance }); atualizarRotulos();
}
// reta final: aviso nas duas últimas rodadas e lembrete da missão secreta
function retaFinal() {
  const E = S.E, falta = E.N - E.rod; if (falta > 1 || S.visto.final === E.rod) return; S.visto.final = E.rod;
  const temMissao = !!minhaEq() && !telao();
  toast(falta === 1 ? `Penúltima rodada!${temMissao ? " Confira a sua missão secreta." : ""}` : `Última rodada!${temMissao ? " É a última chance para a missão secreta." : ""}`, 4500);
  if (temMissao) $("b-missao").classList.add("marca");
}
function desenharHud() {
  const E = S.E, e = minhaEq();
  $("h-rod").textContent = E.fase === "fim" ? "Fim" : E.rod === E.N ? `Última rodada · ${E.rod} de ${E.N}` : `Rodada ${E.rod} de ${E.N}`;
  $("h-rod").parentElement.classList.toggle("final", E.fase !== "fim" && E.N - E.rod <= 1); $("h-fase").textContent = FASES[E.fase] || E.fase;
  $("h-equil").style.width = (100 - E.equil) + "%"; $("h-equil-n").textContent = E.equil; $("hud-equil").classList.toggle("baixo", E.equil < 50);
  const h = $("h-eq");
  if (!e) { h.innerHTML = telao() ? `<div class="nome">Telão da turma<small>Código ${esc(S.cod)}</small></div>` : `<div class="nome">Assistindo</div>`; h.style.setProperty("--c", "#9b7a52"); return; }
  const q = E.eq[e]; h.style.setProperty("--c", q.cor);
  const ant = S.recAnt || {}; S.recAnt = { ...q.rec };
  h.innerHTML = `<div class="nome">${esc(q.nome)}<small>${territorio(E, e).length} localidades</small></div><div class="recs">${RECURSOS.map(r => recIcone(r, q.rec[r], ant[r] != null && ant[r] !== q.rec[r] ? "pisca" : "")).join("")}</div>`;
}
function desenharPlacar() {
  const E = S.E, e = minhaEq();
  $("placar").innerHTML = Object.entries(E.eq).map(([k, q]) => `<button type="button" class="${k === e ? "eu" : ""} ${E.fase === "plano" && q.pronto ? "pronta" : ""}" style="--c:${q.cor}" data-eq="${k}" title="${q.bot ? "Equipe do computador" : esc(q.nome)}"><i></i><span>${esc(q.nome)}</span>${q.bot ? icone("robo") : ""}<b>${territorio(E, k).length}</b></button>`).join("");
  $("placar").querySelectorAll("button").forEach(b => b.onclick = () => { const t = territorio(E, b.dataset.eq); if (t.length) TB.focar(t[0], 600); });
}
function desenharPapel() {
  const E = S.E, ps = meusPapeis(), el = $("h-papel");
  if (!minhaEq() || E.fase === "fim") { el.innerHTML = telao() && E.fase === "plano" ? `<b>Planejamento</b> As equipes estão decidindo as jogadas.` : ""; return; }
  if (!ps.length) { el.innerHTML = ""; return; }
  const dicas = { cart: "escolha a ação de avanço", pesq: "responda os desafios", guard: "cuide das localidades", porta: "negocie com as outras equipes" };
  el.innerHTML = ps.length === 4 ? `Você faz <b>todos os papéis</b> da equipe` : `Nesta rodada você é <b>${ps.map(p => NOME_PAPEL[p]).join(" + ")}</b>${ps.length === 1 ? ": " + dicas[ps[0]] : ""}`;
}
function desenharPlano() {
  const E = S.E, e = minhaEq(), el = $("plano");
  if (!e || E.fase !== "plano") { el.innerHTML = telao() && E.fase === "plano" ? Object.values(E.eq).map(q => `<div class="slot ${q.pronto ? "cheio" : ""}" style="border-color:${q.cor}"><b style="color:${q.cor}">${esc(q.nome)}</b><small>${q.pronto ? "pronta" : "planejando"}</small></div>`).join("") : ""; return; }
  const q = E.eq[e], p = q.plano || {}, ps = meusPapeis();
  const slot = (s, papel) => { const a = p[s]; const nome = NOME_PAPEL[papel]; if (!a) return `<div class="slot"><span>${icone(s === "a1" ? "conquistar" : "cuidar")}</span><div><b>${nome}</b><small>${ps.includes(papel) ? "toque numa localidade" : "esperando " + esc(quemTem(papel))}</small></div></div>`;
    const l = L()[a.alvo]; return `<div class="slot cheio">${icone(a.tipo)}<div><b>${nomeAcao(a.tipo)}</b><small>${esc(l.nome)}</small></div>${ps.includes(papel) ? `<button class="x" type="button" data-limpa="${s}" aria-label="Desfazer">${icone("fechar", "", 2.4)}</button>` : ""}</div>`; };
  el.innerHTML = `${slot("a1", "cart")}${slot("a2", "guard")}<button class="bt-pronto ${q.pronto ? "ok" : ""}" type="button" id="b-pronto">${q.pronto ? "Pronta!" : "Pronta"}</button>`;
  el.querySelectorAll("[data-limpa]").forEach(b => b.onclick = () => enviar({ tipo: "plano", [b.dataset.limpa]: null }));
  $("b-pronto").onclick = () => enviar({ tipo: "pronto", v: !q.pronto });
}
const nomeAcao = t => ({ explorar: "Explorar", conquistar: "Conquistar", disputar: "Disputar", cuidar: "Cuidar", extrair: "Extrair" }[t] || t);
function tocouMapa(i, p) {
  const E = S.E; if (!E) return;
  if (E.fase === "desafio") { const d = (E.des?.[minhaEq()] || []).find(x => x.tipo === "toque" && !x.respondeu); if (d && meusPapeis().includes("pesq")) { enviar({ tipo: "resp", id: d.id, x: p.x, z: p.z }); $("aviso-toque").innerHTML = "Resposta enviada!"; } return; }
  S.selec = i; TB.destacar({ selec: i }); desenharPainel();
}
function desenharPainel() {
  const E = S.E, i = S.selec, el = $("painel");
  if (i < 0 || !E || E.fase === "fim") { el.hidden = true; return; }
  const l = L()[i], e = minhaEq(), dono = E.dono?.[i], q = e && E.eq[e];
  const conhecida = telao() || !e || dono === e || E.expl?.[e]?.[i] || E.fase === "fim";
  el.hidden = false; el.style.setProperty("--c", dono ? corDe(dono) : "#9b7a52");
  const riscoTxt = r => ({ alto: "alto", "médio": "médio", baixo: "baixo" }[r]);
  let h = `<button class="fechar" type="button" id="p-fechar" aria-label="Fechar">${icone("fechar")}</button><h3>${esc(l.nome)}</h3><div class="sub">${dono ? "De " + esc(E.eq[dono].nome) : "Sem dono"}${E.cuid?.[i] ? " · cuidada" : ""}</div>`;
  h += `<div class="recs" style="margin:4px 0">${l.recursos.map((r, n) => `<span class="rec ${r}" title="${n ? "Recurso secundário" : "Recurso principal"}">${icone(r)}<b style="font-size:11px">${NOME_REC[r]}${n ? "" : " ★"}</b></span>`).join("")}</div>`;
  if (conhecida) {
    h += `<dl class="ficha-loc"><dt>Bacia</dt><dd>Rio ${esc(l.bacia)}</dd><dt>Relevo</dt><dd>${esc(l.relevo)}</dd><dt>Uso do solo</dt><dd>${esc(l.uso)}</dd><dt>Altitude</dt><dd>${l.alt[0]} a ${l.alt[2].toLocaleString("pt-BR")} m</dd><dt>Inundação</dt><dd>${riscoTxt(l.riscos.inundacao)}</dd><dt>Deslizamento</dt><dd>${riscoTxt(l.riscos.massa)}</dd>${l.municipios.length ? `<dt>Divisa</dt><dd>${esc(l.municipios.join(", "))}</dd>` : ""}<dt>Limites</dt><dd>${l.vizinhas.length} localidades</dd></dl>`;
  } else h += `<div class="oculto-ficha">${icone("explorar")} Ainda não explorada. Explore para ver a ficha do Atlas e deixar o desafio mais fácil.</div>`;
  if (e && E.fase === "plano") {
    const ps = meusPapeis(), poss = acoesPossiveis(E, e, i), p = q.plano || {};
    const meus = poss.filter(a => (a.slot === "a1" && ps.includes("cart")) || (a.slot === "a2" && ps.includes("guard")) || (a.slot === "qualquer" && (ps.includes("cart") || ps.includes("guard"))));
    const desc = { explorar: "revela a ficha e facilita o desafio", conquistar: "desafio sobre esta localidade", disputar: "as duas equipes respondem; cuidada exige que a dona erre", cuidar: projetoDe(l).nome, extrair: `+2 ${NOME_REC[l.recursos[0]].toLowerCase()}, mas o Equilíbrio cai` };
    if (meus.length) h += `<div class="acoes-loc">${meus.map(a => { const slot = a.slot === "qualquer" ? (ps.includes("cart") && !p.a1 ? "a1" : ps.includes("guard") ? "a2" : "a1") : a.slot; const esc_ = p[slot]?.tipo === a.tipo && p[slot]?.alvo === i;
      return `<button class="bt-acao ${esc_ ? "esc" : ""}" type="button" data-acao="${a.tipo}" data-slot="${slot}" ${a.falta ? "disabled" : ""}>${icone(a.tipo)}<span><b>${nomeAcao(a.tipo)}</b><small>${esc(desc[a.tipo])}${a.falta ? " · faltam recursos" : ""}</small></span>${a.custo ? `<span class="custo">${Object.entries(a.custo).map(([r, n]) => recIcone(r, n)).join("")}</span>` : ""}</button>`; }).join("")}</div>`;
    else if (ps.length && !(ps.includes("cart") || ps.includes("guard"))) h += `<p class="nota-papel">Nesta rodada quem escolhe as ações é ${esc(quemTem("cart"))} (Cartógrafo) e ${esc(quemTem("guard"))} (Guardião). Ajude a equipe a decidir!</p>`;
    else if (!poss.length) h += `<p class="nota-papel">${dono === e ? "Esta localidade já é da sua equipe e está cuidada." : "Fora do alcance: só se avança para localidades que fazem limite com o seu território."}</p>`;
    if (!e) {}
    if (l.mata && dono === e) h += `<p class="nota-papel">Área de mata: não pode ser explorada para extração.</p>`;
    if (dono === e && !E.cuid?.[i]) { const pr = projetoDe(l); h += `<p class="nota-papel">Projeto para cuidar: <b>${esc(pr.nome)}</b> (${custoTxt(pr.custo)}). ${esc(pr.txt)} Atlas, p. ${pr.pag}.</p>`; }
  }
  if (conhecida && l.dica) h += `<p class="nota-papel" style="margin-top:8px"><i>${esc(l.dica)}</i></p>`;
  el.innerHTML = h;
  $("p-fechar").onclick = () => { S.selec = -1; TB.destacar({ selec: -1 }); el.hidden = true; };
  el.querySelectorAll("[data-acao]").forEach(b => b.onclick = () => { const s = b.dataset.slot, a = b.dataset.acao; const p = S.E.eq[e].plano || {}; enviar({ tipo: "plano", [s]: p[s]?.tipo === a && p[s]?.alvo === i ? null : { tipo: a, alvo: i } }); });
}

/* ------------------------------------------------ desafios */
// curiosidade do Atlas (cartões do Palavras do Atlas) para a espera; a mesma durante a rodada
function curiosidade() {
  const E = S.E, l = (window.PALAVRAS || []).filter(c => c.cartao && c.tema !== "Localidades"); if (!l.length) return null;
  if (!S.curio || S.curio.rod !== E.rod) { const c = l[Math.floor(Math.random() * l.length)]; S.curio = { rod: E.rod, c: { ...c, titulo: c.palavra.charAt(0) + c.palavra.slice(1).toLowerCase() } }; }
  return S.curio.c;
}
function mostrarDesafios() {
  const E = S.E, e = minhaEq(), imp = S.info?.cfg?.atlas === "impresso";
  if (telao()) {
    const todos = Object.entries(E.des || {}).flatMap(([k, ds]) => ds.map(d => ({ ...d, eq: k })));
    const unicos = [...new Map(todos.map(d => [d.id, d])).values()];
    abrir("ov-desafio", `<div class="janela desafio-j"><div class="des-topo"><h2>Desafios da rodada</h2><span class="des-tempo" data-tempo></span></div>
      <div class="des-lista">${unicos.map(d => `<div class="des-mini" style="--c:${corDe(d.eq)}"><b>${esc(L()[d.alvo].nome)}</b> · ${Object.entries(E.des).filter(([, ds]) => ds.some(x => x.id === d.id)).map(([k]) => esc(E.eq[k].nome)).join(" × ")}<br>${esc(d.q)}${d.ops.length ? "<br><small>" + d.ops.map(esc).join(" · ") + "</small>" : ""}</div>`).join("") || "<p>Nenhuma equipe tentou conquistar nesta rodada.</p>"}</div></div>`).dataset.fixo = "1";
    return;
  }
  const ds = (E.des?.[e] || []), d = ds.find(x => !x.respondeu);
  if (!d) {
    const outros = Object.keys(E.des || {}).length;
    const cu = curiosidade();
    const o = abrir("ov-desafio", `<div class="janela espera-j"><h2>${ds.length ? "Resposta enviada" : "Desafios em andamento"}</h2><p>${ds.length ? "Aguardando as outras equipes." : outros ? "Outras equipes estão respondendo." : "Ninguém tentou conquistar nesta rodada."}</p><p class="des-tempo" data-tempo></p>
      ${cu ? `<div class="curio"><small>Enquanto isso, no Atlas</small><b>${esc(cu.titulo)}</b><p>${esc(cu.cartao)}</p>${paginaBtn(parseInt(cu.pagina) || 0, imp)}</div>` : ""}</div>`);
    o.dataset.fixo = "1"; ligarPaginas(o);
    $("aviso-toque").hidden = true; return;
  }
  const pesq = meusPapeis().includes("pesq"), l = L()[d.alvo];
  if (d.tipo === "toque") {
    fechar("ov-desafio");
    const av = $("aviso-toque"); av.hidden = false; av.innerHTML = `${esc(d.q)}<small>${pesq ? "Você é o Pesquisador: toque no mapa! Quem acertar mais rápido vence." : "Quem toca é o Pesquisador: " + esc(quemTem("pesq"))} · <span data-tempo></span></small>`;
    TB.visaoGeral(); return;
  }
  $("aviso-toque").hidden = true;
  if ($("ov-desafio").dataset.id === d.id) return;
  const o = abrir("ov-desafio", `<div class="janela desafio-j" style="--c:${corDe(e)}"><div class="des-topo"><span class="chip">${d.defesa ? "Defenda" : d.disputa ? "Disputa por" : "Conquista de"} ${esc(l.nome)}</span><span class="chip">${"★".repeat(d.nivel || 1)}</span><span class="des-tempo" data-tempo></span></div>
    <p class="des-q">${esc(d.q)}</p><div class="des-ops">${d.ops.map((op, n) => `<button type="button" data-i="${n}" ${pesq ? "" : "disabled"}>${esc(op)}</button>`).join("")}</div>
    <div class="des-quem">${paginaBtn(d.pag, imp)}${d.campo ? `<span class="chip">${icone("mapa")} Missão de campo</span>` : ""}<span>${pesq ? "Você é o Pesquisador: a resposta é sua (combine com a equipe)." : "Quem responde é o Pesquisador: " + esc(quemTem("pesq")) + ". Ajude com o Atlas!"}</span></div></div>`);
  o.dataset.fixo = "1"; o.dataset.id = d.id; ligarPaginas(o);
  o.querySelectorAll(".des-ops button").forEach(b => b.onclick = () => { o.querySelectorAll(".des-ops button").forEach(x => { x.disabled = true; x.classList.toggle("esc", x === b); }); enviar({ tipo: "resp", id: d.id, i: +b.dataset.i }); });
}
/* ------------------------------------------------ resultado, evento */
const VERBO_RES = { conquistou: "conquistou", tomou: "tomou", falhou: "não conseguiu", defendeu: "defendeu", explorou: "explorou", cuidou: "cuidou de", extraiu: "extraiu recursos de", semrecurso: "ficou sem recursos para" };
function mostrarResultado() {
  const E = S.E, imp = S.info?.cfg?.atlas === "impresso"; fechar("ov-desafio");
  const res = (E.res || []).filter(r => r.tipo !== "explorou" || r.eq === minhaEq() || telao());
  if (!res.length) return;
  const ic = { conquistou: "conquistar", tomou: "disputar", falhou: "alerta", defendeu: "escudo", explorou: "explorar", cuidou: "cuidar", extraiu: "extrair", semrecurso: "alerta" };
  const vistos = new Set();
  const linhas = res.map(r => { const l = L()[r.alvo], q = E.eq[r.eq]; let det = "";
    if (r.q && !vistos.has(r.q + r.alvo)) { vistos.add(r.q + r.alvo); det = `<small>${esc(r.q)} Resposta: <b>${esc(r.certo)}</b>. ${esc(r.ex || "")}</small>${r.pag ? `<div>${paginaBtn(r.pag, imp)}</div>` : ""}`; }
    if (r.tipo === "cuidou") det = `<small>${esc(r.projeto)}</small>`; if (r.tipo === "extraiu") det = `<small>+2 ${NOME_REC[r.rec].toLowerCase()} · Equilíbrio −${r.perda}</small>`;
    return `<div class="res" style="--c:${q.cor}">${icone(ic[r.tipo] || "mapa")}<div><b>${esc(q.nome)} ${VERBO_RES[r.tipo] || r.tipo} ${esc(l.nome)}${r.de ? " de " + esc(E.eq[r.de].nome) : ""}</b>${det ? "<br>" + det : ""}</div></div>`; }).join("");
  const o = abrir("ov-resultado", `<div class="janela resultado-j">${botaoFechar}<h2>Resultado da rodada ${E.rod}</h2><div class="res-lista">${linhas}</div></div>`); ligarPaginas(o);
}
function mostrarEvento() {
  const ev = S.E.ev; if (!ev) return; const imp = S.info?.cfg?.atlas === "impresso";
  const o = abrir("ov-evento", `<div class="janela jornal">${botaoFechar}<div class="cab">Jornal do Município · Rodada ${S.E.rod}</div><h2>${esc(ev.titulo)}</h2><p>${esc(ev.txt)}</p><div>${paginaBtn(ev.pag, imp)}</div></div>`); ligarPaginas(o);
}
/* ------------------------------------------------ crise */
function mostrarCrise() {
  const E = S.E, c = E.crise; if (!c) return; const e = minhaEq(), C = CRISES[c.tipo], imp = S.info?.cfg?.atlas === "impresso";
  const cor = { enchente: "#2b6cb0", deslizamento: "#8b5a2b", fogo: "#d9480f", seca: "#c9a227", lixo: "#6f6a2c" }[c.tipo];
  const foco = L()[c.foco], ps = meusPapeis(), guard = ps.includes("guard"), pesq = ps.includes("pesq");
  if (S.visto.crise !== E.rod) { S.visto.crise = E.rod; TB.focar(c.foco, 520); }
  const fim = E.fase === "crisefim";
  const needs = c.rec.map(r => { const d = c.dado[r] || 0, p = c.precisa[r], meu = c.contrib?.[e]?.[r] || 0; return `<div class="need">${recIcone(r, `${d}/${p}`)}<div class="trilho"><i style="width:${Math.min(100, d / p * 100)}%"></i></div>${e && guard && !fim ? `<button type="button" data-dar="${r}" ${E.eq[e].rec[r] < 1 ? "disabled" : ""} aria-label="Doar ${NOME_REC[r]}">+</button>` : ""}</div>`; }).join("");
  const resp = e ? c.resp?.[e] : null;
  const pergunta = fim ? `<p><b>Resposta:</b> ${esc(c.certo || "")}. ${esc(c.exp || "")}</p>` : `<p class="des-q" style="font-size:15px">${esc(c.q)}</p><div class="des-ops crise-ops">${c.ops.map((op, n) => `<button type="button" data-ci="${n}" ${pesq && resp == null ? "" : "disabled"}>${esc(op)}</button>`).join("")}</div><div class="des-quem">${paginaBtn(c.pag, imp)}<span>${resp != null ? "Resposta da equipe enviada." : pesq ? "Pesquisador: responda pela equipe." : "Quem responde: " + esc(quemTem("pesq"))}</span></div>`;
  const titulo = fim ? (c.resultado === "contida" ? "Crise contida!" : "A crise venceu") : `${C.verbo} ${foco.nome}!`;
  const sub = fim ? (c.resultado === "contida" ? "Todas as equipes juntas protegeram o município. Equilíbrio +12." : `${(c.perdidas || []).map(p => esc(L()[p.alvo].nome)).join(", ") || "Nenhuma localidade"} ${c.perdidas?.length === 1 ? "voltou" : "voltaram"} ao sépia.`) : `${esc(C.txt)} Para conter: todas as equipes doam recursos e pelo menos metade responde certo.`;
  const atual = $("ov-crise"); const rolagem = atual.querySelector(".janela")?.scrollTop || 0;
  const o = abrir("ov-crise", `<div class="janela crise-j" style="--cc:${cor}"><div class="crise-topo">${icone(c.tipo)}<div><h2>${esc(titulo)}</h2><p style="margin:0">${sub}</p></div><span class="des-tempo" data-tempo style="margin-left:auto"></span></div>
    <div class="crise-grade"><div><h3>Recursos para conter</h3>${needs}${e ? `<p class="nota-papel">${guard ? "Guardião: toque em + para doar recursos da equipe." : "Quem doa é o Guardião: " + esc(quemTem("guard"))}</p>` : ""}</div><div><h3>Desafio da crise</h3>${pergunta}</div></div>
    <p class="nota-papel">Área atingida: ${c.area.map(i => esc(L()[i].nome)).join(", ")}.</p></div>`);
  o.dataset.fixo = fim ? "0" : "1"; ligarPaginas(o); o.querySelector(".janela").scrollTop = rolagem;
  o.querySelectorAll("[data-dar]").forEach(b => b.onclick = () => enviar({ tipo: "contrib", rec: { [b.dataset.dar]: 1 } }));
  o.querySelectorAll("[data-ci]").forEach(b => b.onclick = () => { o.querySelectorAll("[data-ci]").forEach(x => x.disabled = true); b.classList.add("esc"); enviar({ tipo: "cresp", i: +b.dataset.ci }); });
}
/* ------------------------------------------------ negociação e missão */
let rascunhoNeg = { para: null, dar: {}, pedir: {}, alianca: false };
function abrirNegociacao() { abrir("ov-neg", ""); desenharNegociacao(); }
function desenharNegociacao() {
  const E = S.E, e = minhaEq(); if (!E || !e) { abrir("ov-neg", `<div class="janela">${botaoFechar}<h2>Negociar</h2><p>Só quem está numa equipe negocia.</p></div>`); return; }
  const porta = meusPapeis().includes("porta"), outros = Object.keys(E.eq).filter(k => k !== e);
  if (!rascunhoNeg.para || !E.eq[rascunhoNeg.para]) rascunhoNeg.para = outros[0];
  const linha = (lado) => RECURSOS.map(r => `<span class="neg-linha">${recIcone(r, rascunhoNeg[lado][r] || 0)}<button class="m" type="button" data-m="${lado}:${r}:-1">−</button><button class="m" type="button" data-m="${lado}:${r}:1">+</button></span>`).join("");
  const recebidas = Object.entries(E.neg || {}).filter(([, n]) => n.para === e && n.estado === "aberta");
  const enviadas = Object.entries(E.neg || {}).filter(([, n]) => n.de === e).slice(-4);
  const fmt = o => Object.entries(o).map(([r, n]) => `${n} ${NOME_REC[r].toLowerCase()}`).join(", ") || "nada";
  const o = abrir("ov-neg", `<div class="janela">${botaoFechar}<h2>Negociar</h2><p>${porta ? "Você é o Porta-voz: proponha trocas de recursos ou uma aliança de duas rodadas (aliados não se disputam)." : "Quem negocia nesta rodada é o Porta-voz: " + esc(quemTem("porta")) + "."}</p>
    ${recebidas.map(([id, n]) => `<div class="neg-prop" style="--c:${corDe(n.de)}"><b>${esc(E.eq[n.de].nome)}</b> oferece ${fmt(n.dar)} e pede ${fmt(n.pedir)}${n.alianca ? " + aliança" : ""}.${porta ? `<button class="bt-tinta" type="button" data-aceita="${id}">Aceitar</button><button class="bt-link" type="button" data-recusa="${id}">Recusar</button>` : ""}</div>`).join("")}
    ${porta ? `<h3>Nova proposta para</h3><div class="sub-escolha">${outros.map(k => `<button type="button" data-para="${k}" class="${rascunhoNeg.para === k ? "sel" : ""}" style="border-color:${E.eq[k].cor}">${esc(E.eq[k].nome)}</button>`).join("")}</div>
    <div class="colunas"><div><h3>Sua equipe dá</h3><div class="neg-grade">${linha("dar")}</div></div><div><h3>Sua equipe pede</h3><div class="neg-grade">${linha("pedir")}</div></div></div>
    <label class="neg-linha"><input type="checkbox" id="neg-al" ${rascunhoNeg.alianca ? "checked" : ""}> Propor aliança por duas rodadas</label>
    <div class="acoes-j"><button class="bt-tinta" type="button" id="neg-env">Enviar proposta</button></div>` : ""}
    ${enviadas.length ? `<h3>Propostas enviadas</h3>${enviadas.map(([, n]) => `<div class="neg-prop" style="--c:${corDe(n.para)}">Para ${esc(E.eq[n.para].nome)}: dar ${fmt(n.dar)}, pedir ${fmt(n.pedir)}${n.alianca ? " + aliança" : ""} · <b>${{ aberta: "aguardando", aceita: "aceita", recusada: "recusada", semrecurso: "sem recursos" }[n.estado]}</b></div>`).join("")}` : ""}</div>`);
  o.querySelectorAll("[data-para]").forEach(b => b.onclick = () => { rascunhoNeg.para = b.dataset.para; desenharNegociacao(); });
  o.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { const [lado, r, d] = b.dataset.m.split(":"); const v = Math.max(0, Math.min(3, (rascunhoNeg[lado][r] || 0) + +d)); rascunhoNeg[lado][r] = v; desenharNegociacao(); });
  o.querySelectorAll("[data-aceita]").forEach(b => b.onclick = () => enviar({ tipo: "negResp", id: b.dataset.aceita, aceita: true }));
  o.querySelectorAll("[data-recusa]").forEach(b => b.onclick = () => enviar({ tipo: "negResp", id: b.dataset.recusa, aceita: false }));
  if ($("neg-al")) $("neg-al").onchange = ev => rascunhoNeg.alianca = ev.target.checked;
  if ($("neg-env")) $("neg-env").onclick = () => { if (!Object.keys(rascunhoNeg.dar).some(r => rascunhoNeg.dar[r]) && !Object.keys(rascunhoNeg.pedir).some(r => rascunhoNeg.pedir[r]) && !rascunhoNeg.alianca) { toast("Monte a proposta primeiro."); return; } enviar({ tipo: "neg", ...rascunhoNeg }); rascunhoNeg = { para: rascunhoNeg.para, dar: {}, pedir: {}, alianca: false }; toast("Proposta enviada."); };
}
function mostrarMissao() {
  $("b-missao").classList.remove("marca");
  const m = S.priv?.missao && MISSOES[S.priv.missao];
  if (!m) { abrir("ov-missao", `<div class="janela missao-j">${botaoFechar}<h2>Missão secreta</h2><p>${telao() ? "As missões são secretas: cada equipe vê a sua no tablet." : "Sua missão aparece quando a partida começa."}</p></div>`); return; }
  abrir("ov-missao", `<div class="janela missao-j">${botaoFechar}<div class="selo-lacre">${icone("missao")}</div><h2>${esc(m.titulo)}</h2><p>${esc(m.txt)}</p><p class="nota-papel">Vale 5 pontos no fim. Só a sua equipe sabe. Atlas, p. ${m.pag}.</p></div>`);
}
/* ------------------------------------------------ fim */
async function mostrarFim() {
  const E = S.E, F = E.fimInfo; if (!F) return; MUS.clima("menu");
  const e = minhaEq(), venceu = e && F.ranking[0]?.eq === e; MUS.vinheta?.(!!venceu);
  const pod = F.ranking.slice(0, 6).map((r, n) => { const q = E.eq[r.eq]; return `<div class="pos" style="--c:${q.cor}">${estandarte(q.cor, SIMBOLO_LIDER[q.lider], 56)}<b>${esc(q.nome)}</b><em>${r.pts}</em><small>${MISSOES[F.missoes[r.eq].id].titulo}: ${F.missoes[r.eq].ok ? "cumprida" : "não cumprida"}</small><div class="degrau" style="height:${[70, 52, 40, 30, 24, 22][n]}px">${n + 1}º</div></div>`; }).join("");
  const tab = `<table class="fim-tab"><tr><th>#</th><th>Equipe</th><th>Localidades</th><th>Cuidadas</th><th>Missão</th><th>Crises</th><th>Equilíbrio</th><th>Total</th></tr>${F.ranking.map((r, n) => `<tr><td>${n + 1}</td><td style="color:${E.eq[r.eq].cor}">${esc(E.eq[r.eq].nome)}</td><td>${r.loc}</td><td>+${r.cuid}</td><td>+${r.missao}</td><td>+${r.brig}</td><td>+${r.bonus}</td><td><b>${r.pts}</b></td></tr>`).join("")}</table>`;
  let novos = [];
  if (e) {
    const nomes = [...S.conq, ...territorio(E, e).map(i => L()[i].nome)]; novos = await PP.carimbar([...new Set(nomes)], { partida: true, venceu });
    if (!S.salvo) { S.salvo = true; const r = F.ranking.find(x => x.eq === e); RK.salvar({ nome: nomeEu(), turma: turmaEu(), equipe: E.eq[e].nome, pontos: r.pts, venceu, modo: S.local ? "treino" : S.info?.cfg?.telao ? "turma" : "online", equipes: F.ranking.length, acertos: E.eq[e].acertos }).catch(() => {}); }
  }
  const selos = novos.length ? `<h3>Novos carimbos no seu passaporte</h3><div class="novos-selos">${novos.map(n => { const l = L().find(x => x.nome === n); return `<div class="selo novo">${carimbo(l, { sufixo: "f" })}</div>`; }).join("")}</div>` : "";
  const o = abrir("ov-fim", `<div class="janela fim-j"><h2>${venceu ? "Sua equipe venceu!" : "Fim da partida"}</h2><p>Equilíbrio final do município: <b>${F.equil}</b>${F.equil >= 60 ? " · todas as equipes ganharam 3 pontos" : ""}.</p>
    <div class="podio">${pod}</div>${tab}${selos}
    <div class="acoes-j"><button class="bt-tinta" type="button" id="f-replay">${icone("replay")} Ver o mapa ganhar cor</button><button class="bt-tinta" type="button" id="f-rel">${icone("relatorio")} Relatório do professor</button><button class="bt-tinta" type="button" id="f-pp">${icone("carimbo")} Passaporte</button><button class="bt-link" type="button" id="f-sair">Voltar à mesa</button></div></div>`);
  o.dataset.fixo = "1";
  $("f-replay").onclick = () => { fechar("ov-fim"); replay(); };
  $("f-rel").onclick = mostrarRelatorio;
  $("f-pp").onclick = () => mostrarPassaporte(novos);
  $("f-sair").onclick = () => sairSala();
}
function replay() {
  const E = S.E, H = E.hist || []; let i = 0; const cores = {}; for (const [e, q] of Object.entries(E.eq)) cores[e] = q.cor;
  TB.visaoGeral(); TB.destacar({ selec: -1, marcados: new Set(), crise: [] });
  const av = $("aviso-toque"); av.hidden = false;
  const passo = () => {
    if (i >= H.length) { av.hidden = true; mostrarFim(); return; }
    const dono = {}; [...H[i]].forEach((c, n) => { if (c !== "0") dono[n] = EQUIPES[+c - 1]; });
    const ant = i ? (() => { const d = {}; [...H[i - 1]].forEach((c, n) => { if (c !== "0") d[n] = EQUIPES[+c - 1]; }); return d; })() : {};
    if (!i) TB.pintarTudo(dono, {}, cores); else for (const n of new Set([...Object.keys(dono), ...Object.keys(ant)])) { if (dono[n] !== ant[n]) dono[n] ? TB.aquarela(+n, cores[dono[n]]) : TB.apagar(+n); }
    av.innerHTML = i ? `Rodada ${i}` : "Início"; i++; setTimeout(passo, 1500);
  };
  S.visto.fim = true; passo();
}
function mostrarRelatorio() {
  const E = S.E, R = E.rel || { tipos: {}, erros: {}, temas: {} };
  const NOMES_T = { limite: "Limites entre localidades", bacia: "Bacias hidrográficas", uso: "Uso e cobertura do solo", relevo: "Padrões de relevo", risco: "Riscos (inundação e movimento de massa)", municipio: "Municípios vizinhos", rio: "Rios e córregos", dica: "Reconhecer a localidade", altitude: "Altitude", clima: "Unidades climáticas", contagem: "Contagem no mapa", direcao: "Direção (pontos cardeais)", toque: "Localizar no mapa" };
  const PG_T = { limite: 23, bacia: 76, uso: 81, relevo: 64, risco: 83, municipio: 23, rio: 77, dica: 23, altitude: 64, clima: 69, contagem: 23, direcao: 23, toque: 23 };
  const linhas = Object.entries(R.tipos).sort((a, b) => (a[1].c / (a[1].c + a[1].e)) - (b[1].c / (b[1].c + b[1].e))).map(([t, v]) => { const tot = v.c + v.e, pc = Math.round(v.c / tot * 100); return `<tr><td>${esc(NOMES_T[t] || t)}</td><td>${v.c} de ${tot}</td><td><span class="barra-rel" style="width:${pc}px"></span>${pc}%</td><td>p. ${PG_T[t] || "-"}</td></tr>`; }).join("");
  const temas = Object.entries(R.temas || {}).map(([t, v]) => `<tr><td>${esc(t)}</td><td>${v.c} de ${v.c + v.e}</td></tr>`).join("");
  const erros = Object.entries(R.erros).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([n, v]) => `<tr><td>${esc(n)}</td><td>${v}</td></tr>`).join("");
  const eqs = Object.values(E.eq).map(q => `<tr><td style="color:${q.cor};font-weight:700">${esc(q.nome)}</td><td>${q.acertos}</td><td>${q.erros}</td><td>${q.acertos + q.erros ? Math.round(q.acertos / (q.acertos + q.erros) * 100) + "%" : "-"}</td></tr>`).join("");
  abrir("ov-relatorio", `<div class="janela rel-j">${botaoFechar}<h2>Relatório da partida</h2><p>${new Date().toLocaleDateString("pt-BR")} · ${Object.keys(E.eq).length} equipes · ${E.N} rodadas · ${R.acertos || 0} acertos em ${R.total || 0} desafios. Os temas aparecem do mais difícil para o mais fácil para a turma.</p>
    <h3>Desafios por tema</h3><table class="rel-tab"><tr><th>Tema</th><th>Acertos</th><th>Aproveitamento</th><th>Atlas</th></tr>${linhas || "<tr><td colspan=4>Sem desafios.</td></tr>"}</table>
    <div class="colunas"><div><h3>Equipes</h3><table class="rel-tab"><tr><th>Equipe</th><th>Acertos</th><th>Erros</th><th>%</th></tr>${eqs}</table>
    ${temas ? `<h3>Crises (perguntas temáticas)</h3><table class="rel-tab"><tr><th>Tema</th><th>Acertos</th></tr>${temas}</table>` : ""}</div>
    <div><h3>Localidades com mais erros</h3><table class="rel-tab"><tr><th>Localidade</th><th>Erros</th></tr>${erros || "<tr><td colspan=2>Nenhum erro!</td></tr>"}</table><p class="nota-papel">Sugestão: retome essas localidades no mapa da p. 23 e nas fichas do Atlas.</p></div></div>
    <div class="acoes-j"><button class="bt-tinta" type="button" onclick="window.print()">Imprimir</button></div></div>`);
}

/* ================================================================= início */
prepararMesa();
window.__cq = { S, TB, criarSala, entrarSala, desafioDoDia, enviar };
