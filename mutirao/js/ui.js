// ===== MUTIRÃO MACACU · INTERFACE (menus, HUD, mochila, oficinas, baú, feira, caderno, mapa, outros jogadores) =====
import { M, S, NOMES, altitude, rel, solo, uso, localidadeMaisProxima, temRio, aguaMapa, rioAqui, rotaPelasVias } from "./mapa.js";
import { THREE, R, W, chao } from "./motor.js";
import { ITENS, RECEITAS, NOME_ESTACAO, PLANTAS, FEIRA, FAUNA, CAUSOS, ESFERAS } from "./itens.js";
import { MISSOES, CAPS, progresso, atual as missaoAtual } from "./missoes.js";
import * as DES from "./desafios.js?v=2";
import * as NPC from "./npcs.js";
import * as INT from "./interacao.js";
import { abrirAlbum, resumo } from "./album.js";
import { desenharMapa } from "./mapa2d.js";
import { fichaHTML, dicaObra } from "./obra.js";
import { aplicarVolumes } from "./ambiente.js";
import { htmlRanking } from "./nuvem.js";
import { htmlTurma } from "./turma.js";
import { modeloVerdinho } from "./onibus.js?v=2";
let modoMis = "minhas";
import { OPC, avatarPadrao, montarAvatar, animarAvatar, ferramentaNaMao } from "./avatar.js";
import { icone } from "./icones.js";
import { G, $, esc, aviso, som, dar, tirar, tem, peso, CAP, itemSel, salvarEu, salvarPerfil, mundoSet, indicesBacia, toast, tecla } from "./estado.js";
import { T, ESTACOES, pertoInteresse, placas, patrimonios, pontosFeira, fezReceita, amostraDe } from "./vivo.js?v=2";
import { BLOCOS } from "./blocos.js";
const mira = () => H.mira(), trocouItem = () => H.trocouItem();

let H = {};
const telas = ["menu", "perso", "online", "como", "album-tela"];
function mostrar(id) { for (const t of telas) $("#" + t).hidden = t !== id; }

// ---------------- menu ----------------
// logo em blocos: as letras viram blocos de grama, terra e ipê (texturas do próprio jogo)
import { faceImagem } from "./blocos.js";
function desenharLogo() {
  const cv = $("#logo-blocos"); if (!cv) return; const ctx = cv.getContext("2d"); ctx.imageSmoothingEnabled = false;
  const linha = (txt, y0, cel, alt, texTopo, texCorpo, sombra) => {
    const m = document.createElement("canvas"); m.width = 200; m.height = alt; const x = m.getContext("2d"); x.font = `${alt * 0.95}px "Lilita One", sans-serif`; x.textBaseline = "top"; const w = Math.ceil(x.measureText(txt).width); x.fillStyle = "#000"; x.fillText(txt, 1, 0);
    const d = x.getImageData(0, 0, 200, alt).data, on = (i, j) => i >= 0 && j >= 0 && i < 200 && j < alt && d[(j * 200 + i) * 4 + 3] > 110;
    const x0 = Math.round((cv.width - w * cel) / 2), tT = faceImagem(texTopo, 1), tC = faceImagem(texCorpo, 1);
    for (const passo of [0, 1]) for (let j = 0; j < alt; j++) for (let i = 0; i < w + 2; i++) { if (!on(i, j)) continue; const X = x0 + i * cel, Y = y0 + j * cel;
      if (!passo) { ctx.fillStyle = sombra; ctx.fillRect(X + cel * 0.5, Y + cel * 0.6, cel, cel); continue; }
      ctx.drawImage(on(i, j - 1) ? tC : tT, ((i * 5) % 2) * 8, ((j * 3) % 2) * 8, 8, 8, X, Y, cel, cel); ctx.fillStyle = "rgba(0,0,0,.12)"; ctx.fillRect(X, Y + cel - 1, cel, 1); ctx.fillRect(X + cel - 1, Y, 1, cel); }
  };
  const des = () => { ctx.clearRect(0, 0, cv.width, cv.height); linha("Mutirão", 8, 9, 13, "folhas_ipe", "folhas_ipe", "rgba(90,50,10,.55)"); linha("Macacu", 128, 11, 15, "grama", "terra", "rgba(20,40,20,.6)"); };
  (document.fonts && document.fonts.load ? document.fonts.load('40px "Lilita One"') : Promise.resolve()).then(des, des);
}
// guarda do HUD: confere de tempos em tempos se algum aviso ficou por cima de outro elemento e reposiciona
// (cada celular e tela tem um tamanho, então a conta é feita na hora, não só no CSS)
const ret = s => { const e = document.querySelector(s); if (!e || e.hidden) return null; const cs = getComputedStyle(e); if (cs.display === "none" || cs.visibility === "hidden" || +cs.opacity === 0) return null; const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2 ? r : null; };
const bate = (a, b, f = 4) => a && b && Math.min(a.right, b.right) - Math.max(a.left, b.left) > f && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > f;
function arrumarHud() {
  if (!G.jogando) return; const toque = document.body.classList.contains("toque");
  const fala = ret("#fala"), lugar = $("#lugar"), reg = $("#registro"), al = $("#alertas");
  if (!toque) { // computador: o nome do lugar e o registro sobem quando a Lontrilha fala
    const sobe = fala ? Math.round(innerHeight - fala.top + 8) : 0;
    if (lugar) lugar.style.bottom = sobe ? sobe + "px" : ""; if (reg) reg.style.bottom = sobe ? (sobe + (ret("#lugar")?.height || 30) + 10) + "px" : "";
  } else if (reg) { // celular: se o registro bater em alguma coisa, some (o aviso importante já aparece no centro)
    reg.style.visibility = ""; const r = ret("#registro"); if (r && ["#alertas", "#botoes-hud", "#fala", "#toast", "#missao-hud", "#t-correr"].some(o => bate(r, ret(o)))) reg.style.visibility = "hidden";
  }
  if (al) { al.style.marginTop = ""; for (let i = 0; i < 4; i++) { const a = ret("#alertas"); if (!a) break; const ob = ["#botoes-hud", "#minimapa", "#missao-hud", "#registro", "#lugar", "#toast"].map(ret).find(o => bate(a, o)); if (!ob) break; al.style.marginTop = (parseFloat(al.style.marginTop || 0) + (ob.bottom - a.top) + 6) + "px"; } }
}
setInterval(arrumarHud, 300);
export function iniciarUI(handlers) {
  H = handlers;
  try { if (Object.keys(localStorage).some(k => k.startsWith("mm_eu2_") && k.endsWith("SOLO"))) $("#b-solo").textContent = "Continuar meu mundo"; } catch {}
  $("#b-solo").onclick = () => { if (!G.nome) return abrirPerso(true); H.entrarSolo(); };
  $("#b-online").onclick = () => { if (!G.nome) return abrirPerso(false, "online"); abrirOnline(); };
  $("#b-perso").onclick = () => abrirPerso();
  $("#b-como").onclick = () => mostrar("como");
  $("#b-album").onclick = () => { G.flags.abriuAlbum = 1; mostrar("album-tela"); abrirAlbum($("#album-corpo")); };
  if ($("#b-ranking")) $("#b-ranking").onclick = verRanking;
  addEventListener("mm-toast", e => toast(e.detail, 3));
  document.querySelectorAll("[data-volta]").forEach(b => b.onclick = () => mostrar(b.dataset.volta));
  $("#on-entrar").onclick = async () => { const c = $("#on-cod").value.trim().toUpperCase(); if (c.length < 5) return msgOn("Digite o código de 5 letras."); msgOn("Entrando…"); try { await H.entrarOnline(c); lembrarMundo(c); } catch (e) { msgOn(e.message || String(e)); } };
  $("#on-criar").onclick = async () => { msgOn("Criando o servidor…"); try { const c = await H.criarOnline($("#on-nome").value.trim()); lembrarMundo(c, $("#on-nome").value.trim()); } catch (e) { msgOn(e.message || String(e)); } };
  $("#on-cod").addEventListener("input", e => e.target.value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""));
  // HUD
  $("#h-mochila").onclick = () => abrirPainel("mochila");
  $("#h-mapa").onclick = () => abrirPainel("mapa");
  $("#h-missoes").onclick = () => abrirPainel("missoes");
  addEventListener("keydown", e => { if (e.code === "KeyJ" && G.jogando && !aberto()) abrirPainel("missoes"); });
  $("#h-camera").onclick = () => H.trocarCamera && H.trocarCamera();
  $("#h-album").onclick = () => abrirPainel("album");
  $("#missao-hud").onclick = () => abrirPainel("missoes");
  $("#h-menu").onclick = () => abrirPainel("menu");
  $("#bacia-mini").onclick = () => abrirPainel("bacia");
  montarMensagens();
  document.querySelectorAll(".abas button[data-aba]").forEach(b => b.onclick = () => abrirPainel(b.dataset.aba, estacaoAtual));
  document.querySelectorAll("[data-fecha]").forEach(b => b.onclick = () => fecharTudo());
  addEventListener("mm-inv", () => { barra(); if (!$("#painel").hidden && (abaAtual === "mochila" || abaAtual === "fazer" || abaAtual === "bau" || abaAtual === "feira")) desenharAba(); });
  addEventListener("mm-carta", e => abrirCarta(e.detail));
  addEventListener("mm-feira", e => abrirPainel("feira", e.detail));
  addEventListener("mm-esferas", esferasHud);
}
function msgOn(t) { $("#on-msg").textContent = t; }
function lembrarMundo(cod, nome) { try { const l = JSON.parse(localStorage.getItem("mm_mundos") || "[]").filter(m => m.c !== cod); l.unshift({ c: cod, n: nome || (G.info && G.info.nome) || cod }); localStorage.setItem("mm_mundos", JSON.stringify(l.slice(0, 6))); } catch {} }
function abrirOnline() {
  mostrar("online"); msgOn("");
  const conta = window.AtlasConta, j = conta && conta.jogador && conta.jogador();
  if (window.MM_PREVIA) msgOn("Prévia: o mutirão funciona entre abas deste mesmo navegador. Online de verdade, só depois de publicado.");
  else if (!j && !new URLSearchParams(location.search).has("local")) msgOn("Para jogar online, entre com a sua conta em “Quem está jogando?” (no topo do site).");
  let l = []; try { l = JSON.parse(localStorage.getItem("mm_mundos") || "[]"); } catch {}
  $("#on-meus").innerHTML = l.length ? "<h3>Servidores em que você já jogou</h3>" + l.map(m => `<div class="mundo"><span><b>${esc(m.n)}</b><br>código ${esc(m.c)}</span><button class="bt azul" data-c="${esc(m.c)}">Entrar</button></div>`).join("") : "";
  $("#on-meus").querySelectorAll("button").forEach(b => b.onclick = () => { $("#on-cod").value = b.dataset.c; $("#on-entrar").click(); });
}

// ---------------- personagem ----------------
let depoisPerso = null;
function abrirPerso(entrarDepois, destino) {
  depoisPerso = entrarDepois ? "solo" : destino || null;
  mostrar("perso"); $("#p-nome").value = G.nome || ""; montarOpcoes();
  $("#p-sortear").onclick = () => { G.avatar = avatarPadrao(); montarOpcoes(); H.aplicarAvatar(); };
  $("#p-ok").onclick = () => { const n = $("#p-nome").value.trim(); if (!n) { $("#p-nome").focus(); $("#p-nome").placeholder = "Escreva um apelido"; return; } G.nome = n.slice(0, 18); salvarPerfil(); H.aplicarAvatar();
    if (depoisPerso === "solo") H.entrarSolo(); else if (depoisPerso === "online") abrirOnline(); else mostrar("menu"); };
}
function montarOpcoes() {
  const a = G.avatar, cores = (k, lista) => `<div class="opc"><b>${{ pele: "Tom de pele", corCabelo: "Cor do cabelo", camisa: "Camisa", corBaixo: "Cor da roupa de baixo", corChapeu: "Cor do chapéu", corDetalhe: "Cor do detalhe (listras e colete)", corTenis: "Cor do tênis", corMochila: "Cor da mochila" }[k]}</b><div class="cores">${lista.map(c => `<button data-k="${k}" data-v="${c}" class="${a[k] === c ? "sel" : ""}" style="background:${c}"></button>`).join("")}</div></div>`;
  const chips = (k, lista, nomes, tit) => `<div class="opc"><b>${tit}</b><div class="chips">${lista.map(c => `<button data-k="${k}" data-v="${c}" class="${a[k] === c ? "sel" : ""}">${nomes[c]}</button>`).join("")}</div></div>`;
  $("#p-opcoes").innerHTML = cores("pele", OPC.pele) + chips("cabelo", OPC.cabelo, OPC.nomesCabelo, "Cabelo") + cores("corCabelo", OPC.corCabelo) + cores("camisa", OPC.camisa) + chips("baixo", OPC.baixo, OPC.nomesBaixo, "Roupa de baixo") + cores("corBaixo", OPC.corBaixo) + chips("chapeu", OPC.chapeu, OPC.nomesChapeu, "Chapéu") + (a.chapeu !== "nenhum" ? cores("corChapeu", OPC.corChapeu) : "")
    + chips("estilo", OPC.estilo, OPC.nomesEstilo, "Modelo da camisa") + (["listrada", "colete"].includes(a.estilo) ? cores("corDetalhe", OPC.corDetalhe) : "") + chips("estampa", OPC.estampa, OPC.nomesEstampa, "Estampa")
    + chips("oculos", OPC.oculos, OPC.nomesOculos, "Óculos") + cores("corTenis", OPC.corTenis) + chips("mochila", OPC.mochila, OPC.nomesMochila, "Mochila ou bolsa") + (a.mochila && a.mochila !== "nenhuma" ? cores("corMochila", OPC.corMochila) : "");
  $("#p-opcoes").querySelectorAll("button").forEach(b => b.onclick = () => { const pl = $("#perso .painel-lado"), st = pl ? pl.scrollTop : 0; a[b.dataset.k] = b.dataset.v; montarOpcoes(); H.aplicarAvatar(); if (pl) pl.scrollTop = st; });
}

// ---------------- jogo ----------------
export function mostrarJogo() { for (const t of telas) $("#" + t).hidden = true; $("#hud").hidden = false; mostrarMensagens(); document.body.classList.add("jogando"); $("#girar").hidden = false; barra(); esferasHud(); trocouItem(); }
export function barra() {
  const el = $("#barra-itens"); el.innerHTML = "";
  for (let i = 0; i < 9; i++) { const id = G.barra[i], d = document.createElement("div"); d.className = "slot" + (i === G.sel ? " sel" : "");
    d.innerHTML = `<span class="k">${i + 1}</span>`; if (id && G.inv[id]) { d.appendChild(icone(id, 64)); if (G.inv[id] > 1) d.insertAdjacentHTML("beforeend", `<span class="n">${G.inv[id]}</span>`); d.title = ITENS[id].n; }
    d.onclick = () => { G.sel = i; barra(); trocouItem(); aviso(id && G.inv[id] ? ITENS[id].n : "Espaço vazio", "", 1); }; el.appendChild(d); }
  $("#peso").textContent = `Mochila ${peso().toFixed(1).replace(".", ",")} / ${CAP} kg`; $("#peso").style.color = peso() > CAP ? "#ffb0a0" : "";
}
function esferasHud() {
  const el = $("#esferas-hud"); el.innerHTML = "";
  for (const k in ESFERAS) if (G.esferas[k]) { const b = document.createElement("button"); b.title = ESFERAS[k].n + ": " + ESFERAS[k].poder; b.style.setProperty("--c", ESFERAS[k].cor); b.style.background = `radial-gradient(circle, #fff 0 18%, ${ESFERAS[k].cor} 60%)`; if (G.esferaAtiva === k) b.className = "ativa";
    b.onclick = () => { G.esferaAtiva = G.esferaAtiva === k ? "" : k; esferasHud(); aviso(G.esferaAtiva ? `${ESFERAS[k].n} acompanha você. ${ESFERAS[k].poder}` : "Esfera descansando.", "", 4); }; el.appendChild(b); }
}
const DIRS = ["N", "NE", "L", "SE", "S", "SO", "O", "NO"];
const angAlvo = (x, z, yawGraus) => { const a = Math.atan2(x - G.eu.x, -(z - G.eu.z)) * 180 / Math.PI; return ((a - yawGraus + 540) % 360) - 180; };
export function hud() {
  for (const k of ["energia", "agua", "animo"]) { const b = document.querySelector(`.barra-v[data-v=${k}]`); b.querySelector("i").style.width = G.vida[k] + "%"; b.classList.toggle("baixo", G.vida[k] < 25); }
  const h = T.fr * 24, hh = Math.floor(h), mm = Math.floor((h - hh) * 6) * 10;
  $("#rel-hora").textContent = `${hh}:${String(mm).padStart(2, "0")}`; $("#rel-est").textContent = `${ESTACOES[T.est]} · dia ${T.dia}`;
  $("#rel-tempo").textContent = T.tempestade ? "Temporal" : T.chuva > 0.3 ? "Chuva" : W.cheia > 0.5 ? "Rio cheio" : T.est === 3 ? "Tempo seco" : "";
  // bússola com marcas: destino (vermelho), missão (dourado), casa e roça
  const yawGraus = ((-G.eu.yaw * 180 / Math.PI) % 360 + 360) % 360; let fita = "";
  for (let r = -1; r <= 1; r++) for (let i = 0; i < 8; i++) fita += `<span class="${i % 2 ? "" : "c"}">${DIRS[i]}</span>`;
  const fx = $("#bussola-fita"); if (!fx.dataset.ok) { fx.innerHTML = fita; fx.dataset.ok = 1; } fx.style.left = `calc(50% - ${(yawGraus / 45 + 8) * 30 + 15}px)`;
  const marcas = []; if (G.alvoOnibus) marcas.push([...G.alvoOnibus, "missao"]); G.pings = G.pings.filter(p => p.ate > Date.now()); for (const p of G.pings) marcas.push([p.x, p.z, "ping"]); if (G.alvoMapa) marcas.push([...G.alvoMapa, "destino"]); if (G.alvoMissao) marcas.push([...G.alvoMissao, "missao"]); if (G.casa) marcas.push([G.casa[0], G.casa[2], "casa"]); if (G.roca) marcas.push([G.roca[0], G.roca[1], "roca"]);
  $("#bussola-marcas").innerHTML = marcas.map(([x, z, c]) => { const d = angAlvo(x, z, yawGraus), dist = Math.hypot(x - G.eu.x, z - G.eu.z); if (Math.abs(d) > 100 || (c !== "missao" && c !== "destino" && c !== "ping" && dist < 6)) return ""; return `<i class="bm ${c}" style="left:calc(50% + ${d / 45 * 30}px)" title="${Math.round(dist * 4)} m"></i>`; }).join("");
  if (G.alvoMapa && Math.hypot(G.alvoMapa[0] - G.eu.x, G.alvoMapa[1] - G.eu.z) < 12) { G.alvoMapa = null; aviso("Você chegou ao ponto marcado no mapa.", "bom", 2); }
  // lugar e rio
  const loc = localidadeMaisProxima(G.eu.x, G.eu.z), m = Math.round(altitude(G.eu.x, G.eu.z));
  const r = G.rio ? `<em class="rio ${G.rio.tipo}">${esc(G.rio.nome)} · ${G.rio.tipo === "principal" ? "rio principal" : G.rio.tipo === "afluente" ? "afluente do " + esc(G.rio.desagua) : "córrego"}</em>` : "";
  $("#lugar").innerHTML = `<b>${esc(loc.nome)}</b>${m.toLocaleString("pt-BR")} m · ${esc(NOMES.rel[rel(G.eu.x, G.eu.z) - 1] || "")}${r}`;
  baciaMini();
  // o que está na mira ou por perto
  const sel = itemSel(), naAgua = (sel === "balde" || sel === "garrafinha") && H.raioAgua && H.raioAgua();
  const p = G.dirigindo || naAgua ? null : INT.escolher(); let t = p ? p.txt : "";
  if (!t) { const a = mira(); if (a) t = (a.n && dicaObra(a.x + a.n[0], a.y + a.n[1], a.z + a.n[2])) || descAlvo(a); if (!t || !a) { const w = H.raioAgua && H.raioAgua(); if (w) { const q = DES.qualidadeAgua(w.x, w.z, T.ind.agua); DES.viuAgua(w.x, w.z, q); t = `Água <b class="q-${q.rot === "poluída" ? "pol" : q.rot}">${q.rot}</b> · ${esc(q.motivo)}`; } } }
  $("#alvo-txt").innerHTML = tecla(t);
  const n = G.outros.size; $("#sala-info").innerHTML = G.rede && G.rede.tipo !== "local" ? `Servidor <b>${esc(G.info && G.info.nome)}</b> · código <b>${G.cod}</b> · ${n + 1} no mutirão` : "";
  $("#hud").classList.toggle("binoculo", !!G.binoculo);
}
function descAlvo(a) {
  if (a.planta) { const d = PLANTAS[a.planta.c]; return d ? d.n : ""; }
  if (a.obj) return ITENS[a.obj.m] ? ITENS[a.obj.m].n : "";
  const b = BLOCOS[a.nome]; if (!b) return "";
  if (b.fruta) return `${esc(b.n)} · E: colher`;
  if (G.esferaAtiva === "litosfera" || itemSel() === "martelo") { const c = amostraDe(a.nome, a.x, a.z); if (c) return `${esc(b.n)} · ${esc(c.nome)}`; }
  return esc(b.n);
}

// ---------------- painéis ----------------
let abaAtual = "", estacaoAtual = null, selItem = null, bauK = null, bauDados = null, bauSub = null, feiraAtual = null;
export const aberto = () => !$("#painel").hidden || !$("#carta").hidden;
export function fecharTudo() { const tinha = aberto(); $("#painel").hidden = true; $("#carta").hidden = true; estacaoAtual = null; bauK = null; G.pausaUI = false; return tinha; }
export function abrirPainel(aba, extra) {
  if (document.pointerLockElement) document.exitPointerLock();
  if (aba === "mochila") G.flags.abriuMochila = 1;
  abaAtual = aba; if (aba === "fazer") estacaoAtual = typeof extra === "string" ? extra : estacaoPerto(); if (aba === "feira") feiraAtual = extra || feiraAtual;
  $("#painel").hidden = false; document.querySelectorAll(".abas button[data-aba]").forEach(b => b.classList.toggle("ativa", b.dataset.aba === aba));
  desenharAba();
}
export function abrirBau(k) {
  bauK = k; abaAtual = "bau"; if (document.pointerLockElement) document.exitPointerLock(); $("#painel").hidden = false; document.querySelectorAll(".abas button[data-aba]").forEach(b => b.classList.remove("ativa"));
  bauDados = null; $("#aba-corpo").innerHTML = "<p>Abrindo o baú…</p>";
  G.rede.ler(`${G.base}/bau/${k.replace(/,/g, "_")}`).then(v => { bauDados = v || {}; if (abaAtual === "bau") desenharAba(); });
}
function estacaoPerto() { const x = Math.floor(G.eu.x), y = Math.floor(G.eu.y), z = Math.floor(G.eu.z);
  for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) for (let c = -2; c <= 2; c++) { const bl = W.b.get(`${x + a},${y + c},${z + b}`); if (bl && NOME_ESTACAO[bl.m]) return bl.m; } return null; }
function desenharAba() {
  const C = $("#aba-corpo");
  if (abaAtual === "mochila") return abaMochila(C);
  if (abaAtual === "fazer") return abaFazer(C);
  if (abaAtual === "missoes") return abaMissoes(C);
  if (abaAtual === "caderno") return abaCaderno(C);
  if (abaAtual === "bacia") return abaBacia(C);
  if (abaAtual === "mapa") { G.flags.abriuMapa = 1; return abaMapa(C); }
  if (abaAtual === "bau") return abaBau(C);
  if (abaAtual === "feira") return abaFeira(C);
  if (abaAtual === "menu") return abaMenu(C);
  if (abaAtual === "album") { G.flags.abriuAlbum = 1; return abrirAlbum(C); }
}
function grade(ids, qt, aoClicar, sel) {
  const g = document.createElement("div"); g.className = "grade-itens";
  for (const id of ids) { const d = document.createElement("div"); d.className = "item" + (id === sel ? " sel" : ""); d.appendChild(icone(id, 64)); d.insertAdjacentHTML("beforeend", `<span class="q">${qt(id)}</span>${esc(ITENS[id].n)}`); d.onclick = () => aoClicar(id); g.appendChild(d); }
  return g;
}
// ---------- mochila em grade (estilo dos jogos de blocos): arraste para a barra rápida ----------
const CATS_INV = [["tudo", "Tudo"], ["ferr", "Ferramentas"], ["bloco", "Blocos"], ["semente", "Sementes"], ["comida", "Comida"], ["rec", "Materiais"], ["obj", "Objetos"]];
const catDe = t => t === "equip" || t === "cura" ? "ferr" : t;
let filtroInv = "tudo";
function abaMochila(C) {
  const ordem = "ferr equip cura comida semente bloco obj rec";
  const ids = Object.keys(G.inv).filter(id => ITENS[id] && (filtroInv === "tudo" || catDe(ITENS[id].t) === filtroInv)).sort((a, b) => ordem.indexOf(ITENS[a].t) - ordem.indexOf(ITENS[b].t) || ITENS[a].n.localeCompare(ITENS[b].n, "pt"));
  const pz = peso(), pc = Math.min(100, pz / CAP * 100);
  C.innerHTML = `<div class="moch"><div class="moch-topo"><div class="peso-bar ${pz > CAP ? "pesado" : ""}"><i style="width:${pc}%"></i><span>${pz.toFixed(1).replace(".", ",")} de ${CAP} kg</span></div><span class="moedas">${G.moedas} moedas</span><span class="sub">Toque para ver · role a lista · segure e arraste para a barra</span></div>
    <div class="moch-filtros">${CATS_INV.map(([k, n]) => `<button data-f="${k}" class="${filtroInv === k ? "ativa" : ""}">${n}</button>`).join("")}</div>
    <div class="moch-corpo"><div class="moch-grade"></div><div class="moch-det"><p class="sub">Escolha um item para ver o que ele faz e de onde veio.</p></div></div>
    <div class="moch-barra"><b>Barra rápida</b><div class="slots"></div></div></div>`;
  C.querySelectorAll(".moch-filtros button").forEach(b => b.onclick = () => { filtroInv = b.dataset.f; abaMochila(C); });
  const gr = C.querySelector(".moch-grade"), det = C.querySelector(".moch-det"), sl = C.querySelector(".moch-barra .slots");
  const n = Math.max(36, Math.ceil(ids.length / 9) * 9);
  for (let i = 0; i < n; i++) { const id = ids[i], d = document.createElement("div"); d.className = "islot" + (id ? "" : " vazio") + (id && id === selItem ? " sel" : "");
    if (id) { d.appendChild(icone(id, 48)); if (G.inv[id] > 1) d.insertAdjacentHTML("beforeend", `<span class="n">${G.inv[id]}</span>`); d.title = ITENS[id].n; d.dataset.id = id; arrastavel(d, id, () => { selItem = id; abaMochila(C); }); }
    gr.appendChild(d); }
  for (let i = 0; i < 9; i++) { const id = G.barra[i], d = document.createElement("div"); d.className = "islot rapida" + (i === G.sel ? " sel" : ""); d.dataset.barra = i; d.insertAdjacentHTML("beforeend", `<span class="k">${i + 1}</span>`);
    if (id && G.inv[id]) { d.appendChild(icone(id, 48)); if (G.inv[id] > 1) d.insertAdjacentHTML("beforeend", `<span class="n">${G.inv[id]}</span>`); arrastavel(d, id, () => { G.sel = i; barra(); trocouItem(); abaMochila(C); }, i); }
    sl.appendChild(d); }
  if (selItem && G.inv[selItem]) {
    const it = ITENS[selItem], or = G.origem[selItem] || {};
    det.innerHTML = `<div class="det-topo"></div><b class="det-n">${esc(it.n)}</b><small>${G.inv[selItem]} na mochila · ${String(it.p).replace(".", ",")} kg cada</small><p>${esc(it.d || "")}</p>${it.t === "comida" ? `<small>Energia +${it.e}${it.agua ? ` · água +${it.agua}` : ""} · grupo: ${{ raiz: "raízes", grao: "grãos", fruta: "frutas", verdura: "verduras" }[it.g] || it.g}</small>` : ""}
      ${Object.keys(or).length ? `<div class="origens">De onde veio: ${Object.entries(or).map(([o, q]) => `${esc(o)} (${q})`).join(" · ")}</div>` : ""}
      <div class="acoes">${G.barra.includes(selItem) ? `<button class="bt" data-a="tirabarra">Tirar da barra</button>` : `<button class="bt verde" data-a="barra">Pôr na barra</button>`}${it.t === "comida" || it.t === "cura" || selItem === "agua_limpa" ? `<button class="bt" data-a="usar">${it.t === "comida" ? "Comer" : "Usar"}</button>` : ""}<button class="bt" data-a="largar">Largar 1</button></div>`;
    det.querySelector(".det-topo").appendChild(icone(selItem, 64));
    det.querySelectorAll("button").forEach(b => b.onclick = () => { const a = b.dataset.a;
      if (a === "barra") { const livre = [...Array(9).keys()].find(i => !G.barra[i] || !G.inv[G.barra[i]]); G.barra[livre ?? G.sel] = selItem; }
      if (a === "tirabarra") G.barra[G.barra.indexOf(selItem)] = undefined;
      if (a === "usar") { let i = G.barra.indexOf(selItem); if (i < 0) { i = [...Array(9).keys()].find(k => !G.barra[k]) ?? G.sel; G.barra[i] = selItem; } G.sel = i; fecharTudo(); barra(); trocouItem(); H.usar(); return; }
      if (a === "largar") tirar(selItem);
      barra(); trocouItem(); abaMochila(C); });
  }
}
// arrastar com o dedo ou o mouse
function arrastavel(el, id, clique, deBarra = null) {
  // mouse: arrastar na hora. Dedo: arrastar a lista rola a mochila; segurar o item um instante pega ele para arrastar.
  el.onpointerdown = e => { const toque = e.pointerType === "touch"; if (!toque) e.preventDefault(); const x0 = e.clientX, y0 = e.clientY; let fant = null, pode = !toque, cancelou = false;
    const pegar = ev => { fant = icone(id, 48); fant.className = "fantasma pix"; document.body.appendChild(fant); fant.style.left = ev.clientX - 24 + "px"; fant.style.top = ev.clientY - 24 + "px"; if (navigator.vibrate) try { navigator.vibrate(15); } catch {} };
    const tm = toque ? setTimeout(() => { if (!cancelou) { pode = true; pegar({ clientX: x0, clientY: y0 }); } }, 300) : 0;
    const segura = ev => { if (fant) ev.preventDefault(); };
    const mov = ev => { if (!fant && !pode) { if (Math.hypot(ev.clientX - x0, ev.clientY - y0) > 8) { cancelou = true; clearTimeout(tm); } return; }
      if (!fant && Math.hypot(ev.clientX - x0, ev.clientY - y0) > 8) pegar(ev); if (fant) { fant.style.left = ev.clientX - 24 + "px"; fant.style.top = ev.clientY - 24 + "px"; } };
    const fim = () => { clearTimeout(tm); removeEventListener("pointermove", mov); removeEventListener("pointerup", sobe); removeEventListener("pointercancel", cancela); removeEventListener("touchmove", segura); };
    const cancela = () => { fim(); if (fant) fant.remove(); };
    const sobe = ev => { fim();
      if (!fant) { if (!cancelou) clique(); return; } fant.remove(); const alvo = document.elementFromPoint(ev.clientX, ev.clientY)?.closest("[data-barra]");
      if (alvo) { const i = +alvo.dataset.barra, j = G.barra.indexOf(id); if (j >= 0) G.barra[j] = G.barra[i]; G.barra[i] = id; }
      else if (deBarra != null && !document.elementFromPoint(ev.clientX, ev.clientY)?.closest(".moch-barra")) G.barra[deBarra] = undefined;
      barra(); trocouItem(); abaMochila($("#aba-corpo")); };
    addEventListener("pointermove", mov); addEventListener("pointerup", sobe); addEventListener("pointercancel", cancela); addEventListener("touchmove", segura, { passive: false }); };
}
function podeFazer(r) { return Object.entries(r.usa).every(([k, n]) => tem(k, n)); }
function abaFazer(C) {
  const est = estacaoAtual || estacaoPerto();
  C.innerHTML = `<p class="sub">${est ? `Você está perto de: <b>${NOME_ESTACAO[est]}</b>.` : "Sem oficina por perto: dá para fazer só o que se faz nas mãos. Construa uma bancada, um forno ou um fogão e chegue perto dele."}</p>`;
  const grupos = ["mao", est].filter(Boolean);
  for (const g of grupos) { C.insertAdjacentHTML("beforeend", `<div class="grupo-est">${NOME_ESTACAO[g]}</div>`);
    for (const r of RECEITAS.filter(r => r.em === g)) { const d = document.createElement("div"); d.className = "receita"; d.appendChild(icone(r.faz, 64));
      const ok = podeFazer(r), lenha = G.esferaAtiva === "pirosfera" && r.usa.lenha;
      d.insertAdjacentHTML("beforeend", `<div class="r-txt"><b>${r.n > 1 ? r.n + " × " : ""}${esc(ITENS[r.faz].n)}</b><small>${Object.entries(r.usa).map(([k, n]) => `<span class="${tem(k, n) ? "" : "falta"}">${n} ${esc(ITENS[k].n.toLowerCase())}${tem(k) ? ` (${G.inv[k]})` : ""}</span>`).join(" + ")}${lenha ? " · a Pirosfera economiza lenha" : ""}</small></div><button class="bt ${ok ? "verde" : ""}" ${ok ? "" : "disabled"}>Fazer</button>`);
      d.querySelector("button").onclick = () => fazer(r); C.appendChild(d); } }
  const outras = Object.keys(NOME_ESTACAO).filter(e => !grupos.includes(e));
  C.insertAdjacentHTML("beforeend", `<p class="sub" style="margin-top:12px">Outras oficinas: ${outras.map(e => NOME_ESTACAO[e]).join(", ")}. Construa e chegue perto para usar.</p>`);
}
function fazer(r) {
  if (!podeFazer(r)) return;
  for (const [k, n] of Object.entries(r.usa)) { if (k === "lenha" && G.esferaAtiva === "pirosfera" && Math.random() < 0.5) continue; tirar(k, n); }
  for (const [k, n] of Object.entries(r.devolve || {})) dar(k, n);
  dar(r.faz, r.n, "Feito por você"); som("ok"); G.desc.receita[r.faz] = 1; fezReceita(r.faz);
  aviso(`Você fez ${r.n > 1 ? r.n + " " : ""}${ITENS[r.faz].n.toLowerCase()}.`, "bom", 2);
  if (r.faz === "bancada") aviso("Coloque a bancada no chão (escolha na barra e clique) e use E nela.", "", 4);
}
let capAberto = null;
function abaMissoes(C) {
  const abas = `<div class="mis-abas"><button data-m="minhas" class="${modoMis === "minhas" ? "ativa" : ""}">Minhas missões</button><button data-m="turma" class="${modoMis === "turma" ? "ativa" : ""}">Missões da turma</button></div>`;
  if (modoMis === "turma") { C.innerHTML = abas + htmlTurma(); C.querySelectorAll(".mis-abas button").forEach(b => b.onclick = () => { modoMis = b.dataset.m; abaMissoes(C); }); return; }
  const feitas = MISSOES.filter(m => G.missoes[m.id]).length, at = missaoAtual(); if (capAberto === null) capAberto = at ? at.cap : 0;
  C.innerHTML = abas + `<div class="mis-topo"><b>${feitas} de ${MISSOES.length} missões</b><div class="alb-bar"><i style="width:${Math.round(feitas / MISSOES.length * 100)}%"></i></div><span class="sub">Cada missão dá moedas para a feira. A bússola mostra um losango dourado quando a missão tem um lugar.</span></div>` +
    CAPS.map((c, i) => { const ms = MISSOES.filter(m => m.cap === i), f = ms.filter(m => G.missoes[m.id]).length;
      return `<div class="cap ${capAberto === i ? "aberto" : ""} ${f === ms.length ? "completo" : ""}"><button class="cap-tit" data-c="${i}"><span>Capítulo ${i + 1}</span><b>${esc(c.n)}</b><small>${f}/${ms.length}</small></button>${capAberto === i ? `<p class="sub">${esc(c.intro)}</p>` + ms.map(m => { const [a, b] = progresso(m, { T }); const ok = !!G.missoes[m.id];
        return `<div class="missao ${ok ? "feita" : ""} ${at && at.id === m.id ? "atual" : ""}"><b>${ok ? "✓ " : ""}${esc(m.n)}</b>${esc(tecla(m.txt))}${!ok && b > 1 ? `<div class="pr"><i style="width:${Math.round(Math.min(1, a / b) * 100)}%"></i><span>${a.toLocaleString("pt-BR")} / ${b.toLocaleString("pt-BR")}</span></div>` : ""}</div>`; }).join("") : ""}</div>`; }).join("") +
    `<div class="grupo-est">Geoesferas</div>` + Object.entries(ESFERAS).map(([k, e]) => `<div class="missao ${G.esferas[k] ? "feita" : ""}"><b>${e.n}${G.esferas[k] ? " · acordada" : " · dormindo"}</b>${G.esferas[k] ? esc(e.poder) : "Para despertar: " + esc(e.desperta)}</div>`).join("");
  C.querySelectorAll(".cap-tit").forEach(b => b.onclick = () => { capAberto = capAberto === +b.dataset.c ? -1 : +b.dataset.c; abaMissoes(C); });
  C.querySelectorAll(".mis-abas button").forEach(b => b.onclick = () => { modoMis = b.dataset.m; abaMissoes(C); });
  if (G.obra) { const b = document.createElement("button"); b.className = "bt amarelo"; b.textContent = "Ficha da obra (réplica do Casarão)"; b.style.margin = "8px 0"; b.onclick = () => abrirCarta({ tipo: "html", html: fichaHTML() }); C.querySelector(".mis-topo").appendChild(b); }
}
function abaCaderno(C) {
  const sec = (tit, todos, feitos, nome = x => x, clique) => { const n = todos.filter(x => feitos[x.k ?? x]).length;
    return `<div class="cad-sec"><h3>${tit} <small>(${n} de ${todos.length})</small></h3><div class="cad-itens">${todos.map(x => { const k = x.k ?? x; return feitos[k] ? `<span data-c="${clique ? esc(k) : ""}">${esc(nome(x))}</span>` : `<span class="nao">?</span>`; }).join("")}</div></div>`; };
  const locs = M.D.locs.map(l => l.n), pl = placas().map(p => ({ k: p.titulo, n: p.titulo })), am = Object.keys(G.desc.amostra || {});
  const todasAm = [...NOMES.solo.slice(1), ...NOMES.geo].filter(Boolean);
  C.innerHTML = `<p class="sub">Seu caderno de campo: tudo o que você descobriu no município. O álbum (tecla L) mostra os bichos, as árvores e os encantados.</p>` +
    `<div class="cad-sec"><h3>Registro recente</h3><div class="registro-lista">${G.log.slice(-25).reverse().map(l => `<p class="${l.tipo}">${l.txt}</p>`).join("") || "<p class='sub'>Nada ainda.</p>"}</div></div>` +
    sec("Localidades visitadas", locs, G.desc.loc) +
    sec("Placas do Atlas lidas", pl, G.desc.placa, x => x.n, true) +
    sec("Amostras de solos e rochas", todasAm, Object.fromEntries(am.map(a => [a, 1])), x => `${x}${G.desc.amostra[x] && G.desc.amostra[x].onde ? " · " + G.desc.amostra[x].onde : ""}`) +
    sec("Bichos fotografados", Object.keys(FAUNA).map(k => ({ k, n: FAUNA[k].n })), G.desc.fauna, x => x.n, true) +
    sec("Patrimônios visitados", patrimonios().map(p => ({ k: p.id, n: p.nome })), G.desc.pat, x => x.n, true) +
    sec("Rios percorridos", Object.keys(G.desc.rio), G.desc.rio) +
    sec("Causos ouvidos", Object.keys(CAUSOS).map(k => ({ k, n: CAUSOS[k].n })), G.desc.causo, x => x.n, true) +
    `<div class="cad-sec"><h3>Ponto mais alto que você alcançou</h3><p>${G.cont.altMax || 0} m de altitude.</p></div>`;
  C.querySelectorAll("[data-c]").forEach(s => { const k = s.dataset.c; if (!k) return; s.onclick = () => {
    const p = placas().find(p => p.titulo === k); if (p) return abrirCarta({ tipo: "placa", o: p });
    const pt = patrimonios().find(p => p.id === k); if (pt) return abrirCarta({ tipo: "pat", o: pt });
    if (FAUNA[k]) return abrirCarta({ tipo: "texto", tit: FAUNA[k].n, sub: "Bicho fotografado", txt: FAUNA[k].txt });
    if (CAUSOS[k]) return abrirCarta({ tipo: "texto", tit: CAUSOS[k].n, sub: "Causo da tradição oral", txt: CAUSOS[k].txt + " " + CAUSOS[k].regra });
  }; });
}
// selo da bacia: três bolinhas (água, mata, solo) que mudam de cor; quando um índice muda de faixa
// ou anda 5 pontos, o selo pulsa e mostra a mudança por alguns segundos
const NOME_IND = { agua: "Água", mata: "Mata", solo: "Solo" }, ultInd = {}; let t0Ind = 0;
function baciaMini() {
  const el = document.getElementById("bacia-mini"); if (!el) return;
  const faixa = v => v >= 60 ? "bom" : v >= 40 ? "medio" : "ruim";
  for (const k of ["agua", "mata", "solo"]) {
    const v = Math.round(T.ind[k] ?? 0), b = el.querySelector(`[data-b=${k}]`); if (!b) continue;
    b.className = faixa(v); b.title = `${NOME_IND[k]}: ${v}`;
    if (!t0Ind) t0Ind = performance.now();
    const u = ultInd[k];
    if (u == null || performance.now() - t0Ind < 12000) { ultInd[k] = v; continue; }   // no começo os índices ainda estão sendo calculados
    if (faixa(u) !== faixa(v) || Math.abs(v - u) >= 5) {
      ultInd[k] = v; el.classList.remove("pulsa"); void el.offsetWidth; el.classList.add("pulsa");
      const sobe = v > u; toast(`${NOME_IND[k]} da bacia ${sobe ? "melhorou" : "piorou"}: <b>${v}</b> (${sobe ? "+" : ""}${v - u})`);
    }
  }
}
function abaBacia(C) {
  const I = indicesBacia(temRio), cor = v => v >= 60 ? "#5cbf6a" : v >= 40 ? "#f0c23b" : "#e8642a";
  const ind = (k, tit, txt) => `<div class="indice"><b>${tit}: ${I[k]}</b><div class="bar"><i style="width:${I[k]}%;background:${cor(I[k])}"></i></div><small>${txt}</small></div>`;
  C.innerHTML = `<p class="sub">A bacia é de todos: o que cada um faz rio acima chega rio abaixo. Estes índices são calculados com o que o mutirão fez neste mundo.</p>` +
    ind("mata", "Mata", `Mudas nativas plantadas: ${I.mudas}. Árvores nativas cortadas: ${I.cortNat}. Áreas queimadas: ${I.queim}.`) +
    ind("solo", "Solo", `Buracos sem planta por perto (solo pelado): ${I.nus}. Canteiros com plantas: ${I.culturas}. Plantar feijão e cobrir o chão melhora o solo.`) +
    ind("agua", "Água", `Buracos no leito dos rios (areia tirada): ${I.areiaLeito}. A água fica limpa quando a mata e o solo estão bem. Com 60 ou mais, dá para beber do rio sem passar mal.`) +
    `<div class="detalhe"><b>Por que as cheias acontecem?</b><br>No verão chove muito. Na serra, a chuva desce rápido pelas encostas; na baixada, os rios transbordam para as planícies de inundação (Atlas). Quanto menos mata, mais forte a cheia. Construa no alto e use sirenes de alerta.</div>`;
}
function abaMenu(C) {
  const r = resumo();
  C.innerHTML = `<div class="botoes" style="max-width:360px;margin:10px auto">
    <button class="bt verde" data-a="voltar">Voltar ao jogo</button>
    <button class="bt" data-a="pausar">Pausar o jogo (P)</button>
    <button class="bt" data-a="album">Álbum do Macacu (${r.n}/${r.total})</button>
    <button class="bt" data-a="ranking">Ranking: Guardiões do Macacu</button>
    <button class="bt" data-a="perso">Trocar meu personagem</button>
    <button class="bt" data-a="casa">Voltar para casa${G.casa ? " (gasta energia)" : " (sem cama ainda)"}</button>
    <button class="bt" data-a="como">Como jogar</button>
    <button class="bt" data-a="sair">${G.cod && G.cod !== "SOLO" ? "Sair do servidor" : "Sair do mundo"}</button></div>
    <div class="ajustes"><label>Sensibilidade da câmera <input type="range" min="0.4" max="2" step="0.1" value="${G.cfg.sens || 1}" id="aj-sens"></label>
    <label>Música <input type="range" min="0" max="1" step="0.05" value="${G.cfg.musica ?? 0.35}" id="aj-mus"></label>
    <label>Sons do lugar (rio, chuva, bichos) <input type="range" min="0" max="1" step="0.05" value="${G.cfg.amb ?? 0.6}" id="aj-amb"></label>
    <label class="chk"><input type="checkbox" id="aj-mini" ${G.cfg.minimapa ? "checked" : ""}> Minimapa no canto (tecla N)</label></div>
    <p class="sub" style="text-align:center">${G.rede && G.rede.tipo !== "local" ? `Código do servidor: <b>${G.cod}</b>` : "Mundo solo, guardado neste aparelho."}${G.residencia ? ` · Você mora em <b>${esc(G.residencia)}</b>.` : ""}<br>Teclas: W A S D andar · Shift correr · Ctrl agachar · mouse olhar · clique quebrar · clique direito usar · E mexer e conversar · Q girar · C ou F5 câmera · M mapa · L álbum · Tab mochila.</p>`;
  $("#aj-sens").oninput = e => { G.cfg.sens = +e.target.value; salvarPerfil(); };
  $("#aj-mus").oninput = e => { G.cfg.musica = +e.target.value; aplicarVolumes(); salvarPerfil(); };
  $("#aj-amb").oninput = e => { G.cfg.amb = +e.target.value; aplicarVolumes(); salvarPerfil(); };
  $("#aj-mini").onchange = e => { G.cfg.minimapa = e.target.checked; salvarPerfil(); };
  C.querySelectorAll("button").forEach(b => b.onclick = () => { const a = b.dataset.a;
    if (a === "voltar") fecharTudo();
    if (a === "pausar") H.pausar && H.pausar();
    if (a === "album") abrirPainel("album");
    if (a === "ranking") verRanking();
    if (a === "perso") { fecharTudo(); $("#hud").hidden = true; G.pausa = true; abrirPerso(); $("#p-ok").onclick = () => { G.nome = ($("#p-nome").value.trim() || G.nome).slice(0, 18); H.aplicarAvatar(); $("#perso").hidden = true; $("#hud").hidden = false; G.pausa = false; }; }
    if (a === "casa") { if (!G.casa) return aviso("Faça uma cama e use E nela para marcar sua casa.", "", 3); fecharTudo(); G.vida.energia -= 10; G.eu.x = G.casa[0]; G.eu.y = G.casa[1]; G.eu.z = G.casa[2]; G.reposicionar = true; aviso("Você voltou para casa (gastou energia na caminhada).", "", 3); }
    if (a === "como") { fecharTudo(); abrirCarta({ tipo: "html", html: $("#como .menu-caixa").innerHTML.replace(/<button[^>]*>Voltar<\/button>/, "") }); }
    if (a === "sair") H.sair(); });
}

// ---------------- baú (compartilhado) ----------------
function abaBau(C) {
  if (!bauDados) return;
  const caminhoB = `${G.base}/bau/${bauK.replace(/,/g, "_")}`, pesoB = Object.entries(bauDados).reduce((s, [k, n]) => s + (ITENS[k] ? ITENS[k].p * n : 0), 0);
  C.innerHTML = `<div class="grupo-est">Baú (${pesoB.toFixed(0)} de 120 kg) · todos do mutirão podem usar</div><p class="sub">Clique no baú para pegar; clique na mochila para guardar.</p>`;
  const ids = Object.keys(bauDados).filter(k => bauDados[k] > 0 && ITENS[k]);
  C.appendChild(ids.length ? grade(ids, id => bauDados[id], async id => { const v = await G.rede.ler(caminhoB) || {}; if (!v[id]) return; v[id]--; if (!v[id]) delete v[id]; await G.rede.set(caminhoB, Object.keys(v).length ? v : null); bauDados = v; dar(id, 1); som("pegar"); }) : Object.assign(document.createElement("p"), { textContent: "Baú vazio." }));
  C.insertAdjacentHTML("beforeend", `<div class="grupo-est">Sua mochila</div>`);
  C.appendChild(grade(Object.keys(G.inv), id => G.inv[id], async id => { if (pesoB + ITENS[id].p > 120) return aviso("O baú está cheio.", "alerta", 2); const v = await G.rede.ler(caminhoB) || {}; v[id] = (v[id] || 0) + 1; tirar(id); await G.rede.set(caminhoB, v); bauDados = v; som("colocar"); }));
}

// ---------------- feira e horto ----------------
function abaFeira(C) {
  const f = feiraAtual || { nome: "Feira" };
  C.innerHTML = `<div class="grupo-est">${esc(f.nome)}</div><p class="sub">Você tem <b>${G.moedas} moedas</b>. Venda o que colheu e cozinhou; compre ferragem, sementes e mudas. Moedas também vêm das missões.</p><div class="grupo-est">Comprar</div>`;
  const vende = Object.keys(FEIRA.vende).filter(k => ITENS[k] && (f.horto || !k.startsWith("muda_nativa")));
  for (const k of vende) { const p = FEIRA.vende[k], d = document.createElement("div"); d.className = "receita"; d.appendChild(icone(k, 64)); d.insertAdjacentHTML("beforeend", `<div class="r-txt"><b>${esc(ITENS[k].n)}</b><small>${p} moeda${p > 1 ? "s" : ""}</small></div><button class="bt ${G.moedas >= p ? "verde" : ""}" ${G.moedas >= p ? "" : "disabled"}>Comprar</button>`);
    d.querySelector("button").onclick = () => { if (G.moedas < p) return; G.moedas -= p; dar(k, 1, f.nome); som("pegar"); desenharAba(); }; C.appendChild(d); }
  C.insertAdjacentHTML("beforeend", `<div class="grupo-est">Vender</div>`);
  const compra = Object.keys(FEIRA.compra).filter(k => tem(k));
  if (!compra.length) C.insertAdjacentHTML("beforeend", "<p class='sub'>Você não tem nada que a feira compre. Colha a roça, faça farinha, goiabada, tijolos…</p>");
  for (const k of compra) { const p = FEIRA.compra[k], d = document.createElement("div"); d.className = "receita"; d.appendChild(icone(k, 64)); d.insertAdjacentHTML("beforeend", `<div class="r-txt"><b>${esc(ITENS[k].n)}</b> (${G.inv[k]})<small>paga ${p} moeda${p > 1 ? "s" : ""}</small></div><button class="bt">Vender 1</button>`);
    d.querySelector("button").onclick = () => { if (!tirar(k)) return; G.moedas += p; G.cont.vendas = (G.cont.vendas || 0) + 1; som("ok"); desenharAba(); }; C.appendChild(d); }
}

// ---------------- cartas (placas do Atlas, patrimônios) ----------------
function abrirCarta(d) {
  if (document.pointerLockElement) document.exitPointerLock();
  let h = "";
  if (d.tipo === "placa") { const p = d.o; h = `<div class="carta-tipo">Placa do Atlas Macacu · ${esc({ geo: "Geografia física", hist: "História", soc: "Sociedade" }[p.tipo] || p.tipo || "")}</div><div class="carta-tit">${esc(p.titulo)}</div>${p.foto ? `<img class="carta-img" src="../expedicao/${esc(p.foto)}" alt="">${p.legenda ? `<div class="carta-leg">${esc(p.legenda)}</div>` : ""}` : ""}<p>${esc(p.texto)}</p>${p.pagina ? `<span class="carta-pag">Atlas Macacu, p. ${esc(p.pagina)}</span>` : ""}`; }
  else if (d.tipo === "pat") { const p = d.o, foto = p.foto ? (/^https?:/.test(p.foto) ? p.foto : "../patrimonios/" + p.foto) : ""; h = `<div class="carta-tipo">Patrimônio · ${esc(p.localidade || "")}</div><div class="carta-tit">${esc(p.nome)}</div>${foto ? `<img class="carta-img" src="${esc(foto)}" alt="">${p.credito_foto ? `<div class="carta-leg">Foto: ${esc(p.credito_foto)}</div>` : ""}` : ""}<p>${esc(p.descricao)}</p>${p.pagina_atlas ? `<span class="carta-pag">Atlas Macacu, p. ${esc(p.pagina_atlas)}</span>` : ""}<p class="sub" style="margin-top:8px">Conhece este lugar? Mande sua foto na aba <a href="../patrimonios/" target="_blank">Patrimônios</a> do site.</p>`; }
  else if (d.tipo === "texto") h = `<div class="carta-tipo">${esc(d.sub)}</div><div class="carta-tit">${esc(d.tit)}</div><p>${esc(d.txt)}</p>`;
  else h = d.html;
  $("#carta-corpo").innerHTML = h; $("#carta").hidden = false;
}

// ---------------- mapa em blocos ----------------
function marcasMapa(esc2, comNomes = true) {
  const L = [];
  if (comNomes) for (const l of M.D.locs) L.push({ tipo: "texto", x: l.x * S, z: l.y * S, txt: l.n, cor: G.desc.loc[l.n] ? "#fff" : "#d8d8c8", f: esc2 > 0.25 ? 12 : 10 });
  if (esc2 > 0.12) for (const p of placas()) L.push({ x: p.X, z: p.Z, forma: "quadrado", cor: G.desc.placa[p.titulo] ? "#9a8a5a" : "#f0a23b", tam: 5 });
  if (esc2 > 0.12) for (const p of patrimonios()) L.push({ x: p.X, z: p.Z, cor: G.desc.pat[p.id] ? "#a88a7a" : "#de824c", tam: 6 });
  for (const f of pontosFeira()) L.push({ x: f.X, z: f.Z, cor: "#3fbf5a", tam: 8 });
  if (esc2 > 0.05) for (const p of NPC.pontosOnibus()) L.push({ x: p.x, z: p.z, forma: "onibus", cor: "#2f9a48", tam: esc2 > 0.3 ? 7 : 6, txt: comNomes && esc2 > 0.6 ? "ônibus" : "" });
  for (const n of NPC.NPCS) { const p = NPC.posNpc(n.id); if (p && G.cont.conversas && G.cont.conversas[n.id]) L.push({ x: p[0], z: p[1], forma: "estrela", cor: "#b98ae8", tam: 6, txt: comNomes && esc2 > 0.3 ? n.nome : "" }); }
  for (const o of G.outros.values()) if (o.p) L.push({ x: o.p.x, z: o.p.z, cor: "#4aa3ff", tam: 8, txt: comNomes ? o.nome || "" : "" });
  if (G.roca) L.push({ x: G.roca[0], z: G.roca[1], forma: "quadrado", cor: "#8a5a34", tam: 8, txt: comNomes && esc2 > 0.3 ? "minha roça" : "" });
  if (G.casa) L.push({ x: G.casa[0], z: G.casa[2], forma: "casa", cor: "#fbf6ea", tam: 7, txt: comNomes && esc2 > 0.2 ? "casa" : "" });
  if (G.alvoMissao) L.push({ x: G.alvoMissao[0], z: G.alvoMissao[1], forma: "estrela", cor: "#ffd23b", tam: 9, borda: true });
  if (G.alvoMapa) L.push({ x: G.alvoMapa[0], z: G.alvoMapa[1], forma: "x", cor: "#ff4a4a", tam: 7 });
  // focos de queimada acesos (o mesmo para todos da sala): no mapa grande e no minimapa
  { let n = 0; for (const [k, v] of W.f) { if (v !== 1) continue; const [fx, fz] = k.split(",").map(Number); L.push({ x: fx + 1, z: fz + 1, forma: "fogo", tam: esc2 > 0.3 ? 8 : 7 }); if (++n > 60) break; } }
  if (esc2 > 0.3) for (const a of M.D.afluentes) { if (a.nasc) L.push({ x: a.nasc[0] * S, z: a.nasc[1] * S, forma: "circle", cor: "#2b8a5a", tam: 3 }); if (a.foz) L.push({ x: a.foz[0] * S, z: a.foz[1] * S, forma: "circle", cor: "#1f5fae", tam: 3 }); }
  for (const p of G.pings || []) if (p.ate > Date.now()) L.push({ x: p.x, z: p.z, forma: "estrela", cor: "#ff8fd0", tam: 8, txt: comNomes ? `${p.nome}: ${p.m.replace("📍 ", "")}` : "" });
  L.push({ tipo: "eu", x: G.eu.x, z: G.eu.z, rot: -G.eu.yaw });
  return L;
}
function abaMapa(C) {
  C.innerHTML = `<div class="mapa-leg"><span><i class="lg l-eu"></i>você</span><span><i class="lg l-casa"></i>casa</span><span><i class="lg" style="background:#ff6a1a;border-radius:50% 50% 50% 0;transform:rotate(-45deg)"></i>queimada</span><span><i class="lg" style="background:#d9772f;height:4px;border-radius:2px"></i>rodovia</span><span><i class="lg" style="background:#ffd23b;height:4px;border-radius:2px;outline:1px solid #1d2a22"></i>caminho até o destino</span><span><i class="lg l-roca"></i>roça</span><span><i class="lg l-mis"></i>missão atual</span><span><i class="lg" style="background:#2f9a48;border-radius:3px"></i>ponto de ônibus</span><span><i class="lg l-placa"></i>placa do Atlas</span><span><i class="lg" style="background:#2b8a5a;border-radius:50%"></i>nascente</span><span><i class="lg" style="background:#1f5fae;border-radius:50%"></i>foz</span><span><i class="lg l-pat"></i>patrimônio</span><span><i class="lg l-feira"></i>feira</span><span><i class="lg l-npc"></i>morador</span></div><canvas id="mapa2d"></canvas>`;
  const cv = $("#mapa2d"), ctx = cv.getContext("2d"); let cx = G.eu.x, cz = G.eu.z, zoom = 3, info = null;
  const des = () => { if (!document.body.contains(cv)) return; const w = cv.clientWidth, h = cv.clientHeight; cv.width = w * devicePixelRatio; cv.height = h * devicePixelRatio; ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    const e = Math.min(w / M.W, h / M.H) * zoom; info = desenharMapa(ctx, w, h, { cx, cz, esc: e, rota: rotaAtual() }, marcasMapa(e)); };
  requestAnimationFrame(des);
  // arrastar com um dedo, pinça com dois dedos para zoom (e roda do mouse no computador)
  const dedos = new Map(); let arr = null, moveu = false, pinca = 0;
  const zoomEm = (f, px, py) => { if (!info) return; const r = cv.getBoundingClientRect(); const wx = (px - r.left - info.ox) / info.e, wz = (py - r.top - info.oy) / info.e;
    const z0 = zoom; zoom = Math.max(1, Math.min(40, zoom * f)); const k = z0 / zoom; cx = wx + (cx - wx) * k; cz = wz + (cz - wz) * k; des(); };
  cv.onpointerdown = e => { dedos.set(e.pointerId, [e.clientX, e.clientY]); cv.setPointerCapture(e.pointerId); if (dedos.size === 1) { arr = [e.clientX, e.clientY]; moveu = false; } else { moveu = true; const [a, b] = [...dedos.values()]; pinca = Math.hypot(a[0] - b[0], a[1] - b[1]); } };
  cv.onpointermove = e => { if (!dedos.has(e.pointerId) || !info) return; dedos.set(e.pointerId, [e.clientX, e.clientY]);
    if (dedos.size >= 2) { const [a, b] = [...dedos.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinca > 0 && d > 0) zoomEm(d / pinca, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pinca = d; return; }
    if (!arr) return; const dx = e.clientX - arr[0], dy = e.clientY - arr[1]; if (Math.abs(dx) + Math.abs(dy) > 4) moveu = true; if (moveu) { cx -= dx / info.e; cz -= dy / info.e; arr = [e.clientX, e.clientY]; des(); } };
  const solta = e => { dedos.delete(e.pointerId); if (dedos.size) { arr = [...dedos.values()][0]; pinca = 0; return; } arr = null; };
  cv.onpointercancel = solta;
  cv.onpointerup = e => { if (!moveu && info && dedos.size === 1) { const r = cv.getBoundingClientRect(), x = (e.clientX - r.left - info.ox) / info.e, z = (e.clientY - r.top - info.oy) / info.e;
      if (G.alvoMapa && Math.hypot(x - G.alvoMapa[0], z - G.alvoMapa[1]) * info.e < 22) { tirarDestino(); solta(e); return; }
      G.alvoMapa = [x, z]; G.flags.marcouDestino = 1; bx.hidden = false; const l = localidadeMaisProxima(x, z); aviso(`Destino marcado perto de <b>${esc(l.nome)}</b> (${Math.round(Math.hypot(x - G.eu.x, z - G.eu.z) * 4).toLocaleString("pt-BR")} m daqui). A bússola mostra um losango vermelho e a linha amarela no mapa mostra o caminho pelas estradas.`, "", 3); des(); } solta(e); };
  cv.ondblclick = e => zoomEm(1.8, e.clientX, e.clientY);
  const zb = document.createElement("div"); zb.className = "mapa-zoom"; zb.innerHTML = `<button aria-label="Aproximar">+</button><button aria-label="Afastar">−</button><button aria-label="Centralizar em mim" class="eu">◎</button><button aria-label="Tirar destino" class="tira" title="Tirar destino">✕</button>`;
  const [bm, bmenos, beu, bx] = zb.querySelectorAll("button"); bx.hidden = !G.alvoMapa;
  const tirarDestino = () => { G.alvoMapa = null; bx.hidden = true; aviso("Destino desmarcado.", "", 1.5); des(); }; bx.onclick = tirarDestino; const centro = f => { const r = cv.getBoundingClientRect(); zoomEm(f, r.left + r.width / 2, r.top + r.height / 2); };
  bm.onclick = () => centro(1.6); bmenos.onclick = () => centro(1 / 1.6); beu.onclick = () => { cx = G.eu.x; cz = G.eu.z; zoom = Math.max(zoom, 8); des(); };
  const caixa = document.createElement("div"); caixa.className = "mapa-caixa"; cv.replaceWith(caixa); caixa.append(cv, zb);
  cv.onwheel = e => { e.preventDefault(); zoomEm(e.deltaY < 0 ? 1.3 : 1 / 1.3, e.clientX, e.clientY); };
  const bts = document.createElement("div"); bts.className = "linha-bt"; bts.innerHTML = `<span class="sub">Pinça com dois dedos (ou roda do mouse) para zoom · toque para marcar destino · toque no X vermelho (ou no botão ✕) para desmarcar · estrela amarela = missão atual</span>`;
  bts.querySelectorAll("button").forEach(b => b.onclick = () => { const z = +b.dataset.z; if (z > 0) zoom = Math.max(1, Math.min(40, zoom * z)); else if (z === -1) { G.alvoMapa = null; b.remove(); } else { cx = G.eu.x; cz = G.eu.z; zoom = Math.max(zoom, 8); } des(); }); C.appendChild(bts);
}
let tMini = 0;
export function minimapa() {
  const cv = $("#minimapa"); if (!cv) return; const on = G.jogando && G.cfg.minimapa && !aberto(); cv.hidden = !on; document.body.classList.toggle("mini", !!on); if (!on) return;
  const t = performance.now(); if (t - tMini < 200) return; tMini = t;
  const w = cv.clientWidth, h = cv.clientHeight; if (cv.width !== w * 2) { cv.width = w * 2; cv.height = h * 2; } const ctx = cv.getContext("2d"); ctx.setTransform(2, 0, 0, 2, 0, 0);
  atualizarRotaPe(t);
  desenharMapa(ctx, w, h, { cx: G.eu.x, cz: G.eu.z, esc: 0.9, rota: rotaAtual() }, marcasMapa(0.9, false));
}
// caminho pelas estradas até o destino marcado no mapa (a pé) ou até a próxima parada (dirigindo o verdinho)
export const rotaAtual = () => G.dirigindo ? G.rotaBus : G.rotaPe;
let tRota = 0, alvoRota = null;
function atualizarRotaPe(t) {
  const a = G.alvoMapa; if (!a) { G.rotaPe = null; alvoRota = null; return; }
  const mudou = !alvoRota || alvoRota[0] !== a[0] || alvoRota[1] !== a[1];
  let longe = false; if (G.rotaPe && !mudou) { let dm = 1e9; for (const [x, z] of G.rotaPe) dm = Math.min(dm, Math.hypot(x - G.eu.x, z - G.eu.z)); longe = dm > 40; }
  if (Math.hypot(a[0] - G.eu.x, a[1] - G.eu.z) < 12) { G.rotaPe = null; return; }
  if ((mudou || longe || !G.rotaPe) && t - tRota > 1500) { tRota = t; alvoRota = a; G.rotaPe = rotaPelasVias(G.eu.x, G.eu.z, a[0], a[1]); }
}
export function abrirCartaExt(d) { abrirCarta(d); }
async function verRanking() { abrirCarta({ tipo: "html", html: `<div class="carta-tit">Ranking</div><p>Carregando…</p>` }); try { $("#carta-corpo").innerHTML = await htmlRanking(); } catch (e) { $("#carta-corpo").innerHTML = `<p>Não foi possível carregar o ranking agora.</p>`; } }

// ---------------- outros jogadores ----------------
function placaNome(txt) { const c = document.createElement("canvas"); c.width = 256; c.height = 48; const x = c.getContext("2d"); x.font = "bold 26px Nunito, sans-serif"; const w = Math.min(250, x.measureText(txt).width + 24); x.fillStyle = "rgba(29,42,34,.75)"; x.beginPath(); x.roundRect((256 - w) / 2, 4, w, 40, 18); x.fill(); x.fillStyle = "#fff"; x.textAlign = "center"; x.fillText(txt, 128, 33); const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false, transparent: true })); s.scale.set(1.8, 0.34, 1); s.position.y = 2.25; s.renderOrder = 10; return s; }
export function outroMeta(k, v) {
  if (G.rede && k === G.rede.k) return;
  let o = G.outros.get(k);
  if (!v) { if (o) { R.cena.remove(o.g); G.outros.delete(k); aviso(`${esc(o.nome)} saiu do servidor.`, "", 2); } return; }
  let av; try { av = JSON.parse(v.av); } catch { av = avatarPadrao(); }
  if (!o) { o = { nome: v.nome, g: null, p: null, alvo: null, ultI: "" }; G.outros.set(k, o); if (G.jogando) aviso(`<b>${esc(v.nome)}</b> entrou no mutirão!`, "bom", 3); }
  if (o.g) R.cena.remove(o.g); o.nome = v.nome; o.g = montarAvatar(av); o.g.add(placaNome(v.nome)); o.ultI = "";
  const pend = posPendente.get(k); if (pend) { posPendente.delete(k); o.p = { ...pend }; o.alvo = pend; }
  o.g.visible = !!o.p; R.cena.add(o.g);
  // quem fica parado não manda posição nova (o servidor não avisa valor repetido): busca a posição atual uma vez
  if (!o.p && G.rede) G.rede.ler(`${G.base}/pos/${k}`).then(p => p && outroPos(k, p)).catch(() => {});
}
const posPendente = new Map();
export function outroPos(k, v) { if (G.rede && k === G.rede.k) return; if (!v) return; const o = G.outros.get(k);
  if (!o || !o.g) { posPendente.set(k, v); if (!o && G.rede) G.rede.ler(`${G.base}/jog/${k}`).then(m => m && !G.outros.get(k)?.g && outroMeta(k, m)).catch(() => {}); return; }
  if (!o.p) { o.p = { ...v }; o.g.visible = true; } o.alvo = v; }
export function animarOutros(dt, t) {
  for (const o of G.outros.values()) { if (!o.g || !o.alvo || !o.p) continue; const f = Math.min(1, dt * 8); o.p.x += (o.alvo.x - o.p.x) * f; o.p.y += (o.alvo.y - o.p.y) * f; o.p.z += (o.alvo.z - o.p.z) * f;
    // colega dirigindo o verdinho: o ônibus aparece com ele
    if (o.alvo.b && !o.bus) { o.bus = modeloVerdinho("Mutirão"); R.cena.add(o.bus); } else if (!o.alvo.b && o.bus) { R.cena.remove(o.bus); o.bus = null; }
    if (o.bus) { const fx = -Math.sin(o.alvo.br || 0), fz = -Math.cos(o.alvo.br || 0); o.bus.position.set(o.p.x - fx * 2.4, o.p.y - 1, o.p.z - fz * 2.4); o.bus.rotation.y = o.alvo.br || 0; }
    o.g.position.set(o.p.x, o.p.y, o.p.z); let a = o.alvo.r - o.g.rotation.y; a = Math.atan2(Math.sin(a), Math.cos(a)); o.g.rotation.y += a * f;
    if (o.alvo.i !== o.ultI) { o.ultI = o.alvo.i; ferramentaNaMao(o.g, o.alvo.i, H.fabricar); }
    animarAvatar(o.g, t, o.alvo.v || 0, o.alvo.a ? 1 : 0, nivelAguaSimples(o.p)); }
}
function nivelAguaSimples(p) { return false; }
const balaoT = new Map();
export function outroEmote(k, v) {
  const quem = G.rede && k === G.rede.k ? { g: G.boneco, nome: G.nome } : G.outros.get(k); if (!quem || !quem.g || G.rede.agora() - v.t > 8000) return;
  if (v.x != null && k !== G.rede.k) { G.pings = G.pings.filter(p => p.k !== k); G.pings.push({ k, x: v.x, z: v.z, nome: quem.nome || "Colega", m: v.m, ate: Date.now() + 45000 }); }
  const c = document.createElement("canvas"); c.width = 256; c.height = 64; const x = c.getContext("2d"); x.font = "bold 30px Nunito, sans-serif"; const w = x.measureText(v.m).width + 30; x.fillStyle = "#fbf6ea"; x.strokeStyle = "#1d2a22"; x.lineWidth = 4; x.beginPath(); x.roundRect((256 - w) / 2, 6, w, 46, 20); x.fill(); x.stroke(); x.fillStyle = "#1d2a22"; x.textAlign = "center"; x.fillText(v.m, 128, 40);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false, transparent: true })); s.scale.set(2, 0.5, 1); s.position.y = 2.75; s.renderOrder = 11; quem.g.add(s);
  if (balaoT.has(k)) { const [old, tm] = balaoT.get(k); quem.g.remove(old); clearTimeout(tm); }
  balaoT.set(k, [s, setTimeout(() => { quem.g.remove(s); balaoT.delete(k); }, 4000)]);
  if (k !== G.rede.k) aviso(`<b>${esc(quem.nome)}</b>: ${esc(v.m)}`, "", 3);
}
// mensagens rápidas (sem chat livre, para a segurança das crianças). As que têm 📍 marcam o lugar na bússola e no mapa da turma.
const MSGS = [
  ["Conversa", ["Oi!", "Tchau!", "Obrigado!", "Boa!", "Espera aí!", "Vamos juntos?", "Bom trabalho, turma!", "Desculpa!"]],
  ["Chamar", ["📍 Vem cá!", "📍 Me segue!", "📍 Ajuda!", "📍 Achei!"]],
  ["Natureza", ["📍 Aqui tem lixo!", "📍 Achei um bicho!", "📍 Cuidado: cobra!", "📍 Achei frutas!", "📍 Olha a placa do Atlas!", "📍 Água limpa aqui!", "📍 Água poluída aqui!"]],
  ["Perigo", ["📍 Fogo! Tragam água!", "Vem chuva forte!", "Saiam da beira do rio!", "📍 Terra pelada: vamos plantar!"]],
  ["Roça e obra", ["📍 Vamos plantar aqui!", "📍 Vamos construir aqui!", "Preciso de madeira", "Preciso de pedra", "Tenho comida para dividir", "📍 Deixei no baú"]],
  ["Eu", ["Tô com fome", "Tô com sede", "Tô cansado", "Vou pra casa", "Já volto!", "Missão cumprida!"]],
];
function montarMensagens() {
  const box = $("#emotes"); if (!box) return;
  box.innerHTML = `<div class="msg-topo"><b>Mensagens para a turma</b><button class="fechar-msg" aria-label="Fechar">×</button></div>` + MSGS.map(([g, l]) => `<div class="msg-g"><small>${g}</small><div>${l.map(m => `<button data-m="${esc(m)}">${esc(m)}</button>`).join("")}</div></div>`).join("") + `<p class="sub">📍 = marca o lugar onde você está na bússola e no mapa dos colegas.</p>`;
  box.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { emote(b.dataset.m); box.hidden = true; });
  box.querySelector(".fechar-msg").onclick = () => box.hidden = true;
  const bt = $("#h-msg"); if (bt) bt.onclick = () => { box.hidden = !box.hidden; if (document.pointerLockElement) document.exitPointerLock(); };
  addEventListener("keydown", e => { if (e.code === "KeyT" && G.jogando && !aberto() && mundoTurma()) { box.hidden = !box.hidden; if (!box.hidden && document.pointerLockElement) document.exitPointerLock(); } });
}
const mundoTurma = () => !!(G.rede && G.cod && G.cod !== "SOLO");
export function mostrarMensagens() { const b = $("#h-msg"); if (b) b.hidden = !mundoTurma(); }
G.pings = [];
function emote(m) { if (!G.rede) return; const p = m.startsWith("📍") ? { x: Math.round(G.eu.x), z: Math.round(G.eu.z) } : {}; G.rede.set(`${G.base}/e/${G.rede.k}`, { m: m.slice(0, 40), t: G.rede.agora(), ...p }); }
