// ===== MUTIRÃO MACACU · JOGO =====
import { M, S, K, ESCALA_MUNDO, NUCLEOS, carregarMapa, latlon, uso, solo, geo, rel, altitude, temRio, dentro, localidadeMaisProxima, NOMES, hash, classe, carregarTile, tileDe, alturaNat, casaEm } from "./mapa.js";
import { THREE, R, W, iniciarMotor, atualizarChunks, chao, idEm, nomeEm, objetoEm, raio, porBloco, sujarBloco, sujarTudo, luzDoDia, animarChamas, ajustar, CH, prontoEm, modeloObjeto } from "./motor.js";
import { BLOCOS, ID, NOME_ID, FACE_UV, SOLIDO, atlasTextura, uvTile, corMedia } from "./blocos.js";
import { ITENS, PLANTAS } from "./itens.js";
import { montarAvatar, animarAvatar, ferramentaNaMao, avatarPadrao, item3D } from "./avatar.js";
import { iconeImagem, blocoDoItem } from "./icones.js";
import { G, $, esc, Q, aviso, som, dar, tirar, tem, peso, CAP, itemSel, salvarEu, carregarEu, salvarPerfil, carregarPerfil, mundoSet } from "./estado.js";
import * as rede from "./rede.js";
import * as UI from "./ui.js";
import * as VIVO from "./vivo.js?v=2";
import * as DES from "./desafios.js?v=2";
import * as NPC from "./npcs.js";
import * as MIS from "./missoes.js";
import * as INT from "./interacao.js";
import { escolherResidencia, construirCasaInicial } from "./residencia.js";
import { carregarMonumentos, monumentoEm, addClareira, addRalo, montarTrilhas, ESTR } from "./monumentos.js";
import { registrar } from "./album.js";
import { passoObra } from "./obra.js";
import { iniciarAmbiente, passoAmbiente } from "./ambiente.js";
import "./arquivos.js";   // lista para o modo sem internet (o service worker baixa tudo)
import { ligarNuvem, salvarNuvem, enviarRankingTalvez } from "./nuvem.js";
import { ligarTurma, passoTurma } from "./turma.js";
import { dirigindo, passoOnibus, sairDirigir, cameraOnibus, posOnibus, definirSolido, pontoRodoviaDe, verdinhoNoPonto } from "./onibus.js?v=2";
ligarNuvem();
addEventListener("mm-salvou", () => salvarNuvem());
addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") enviarRankingTalvez(true); });
// trocou o jogador em "Quem está jogando?" no meio do jogo: guarda e recomeça com o progresso do novo jogador
let jogIni = null; addEventListener("atlasjogador", e => { const k = (e.detail && e.detail.jogador) || ""; if (jogIni === null) { jogIni = k; return; } if (k !== jogIni && G.jogando) { salvarEu(); location.reload(); } jogIni = k; });

const CEL = matchMedia("(pointer: coarse)").matches || Q.has("toque");
if (CEL) document.body.classList.add("toque");
const TESTE = Q.has("teste");
const agora = () => G.rede ? G.rede.agora() : Date.now();
G.cam3 = false;

// ---------------- item na mão (primeira pessoa) ----------------
let matAtlas = null;
const fabricar = id => item3D(id, iconeImagem, blocoDoItem, matAtlas, b => FACE_UV[ID[b]]);
const MAO = { cena: new THREE.Scene(), cam: new THREE.PerspectiveCamera(60, 1, 0.01, 10), g: new THREE.Group(), braco: null, item: null, golpe: 0, bob: 0 };
MAO.cena.add(new THREE.HemisphereLight(0xffffff, 0x99aa88, 2.2)); MAO.cena.add(MAO.g);
function montarMao() {
  MAO.g.clear();
  const pele = (G.avatar && G.avatar.pele) || "#d29a6c", roupa = (G.avatar && G.avatar.camisa) || "#2f7fc4";
  MAO.braco = new THREE.Group();
  const b = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.6), new THREE.MeshLambertMaterial({ color: pele })); b.position.z = -0.1; MAO.braco.add(b);
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.25), new THREE.MeshLambertMaterial({ color: roupa })); m.position.z = 0.25; MAO.braco.add(m);
  MAO.braco.position.set(0.42, -0.42, -0.55); MAO.braco.rotation.set(0.25, -0.15, 0); MAO.g.add(MAO.braco);
  trocouItem();
}
export function trocouItem() {
  const id = itemSel();
  if (MAO.item) { MAO.g.remove(MAO.item); MAO.item = null; }
  if (id && matAtlas) { const o = fabricar(id); if (o) { MAO.item = o; const bl = blocoDoItem(id) && ITENS[id]?.t !== "obj";
    if (bl) { o.scale.setScalar(0.32); o.position.set(0.36, -0.32, -0.62); o.rotation.set(0.2, 0.75, 0); } else { o.scale.setScalar(0.36); o.position.set(0.36, -0.3, -0.62); o.rotation.set(0.2, -1.3, 0.25); }
    MAO.g.add(o); } }
  if (MAO.braco) MAO.braco.visible = !MAO.item;
  if (G.boneco && matAtlas) ferramentaNaMao(G.boneco, id, fabricar);
}

// ---------------- início ----------------
async function iniciar() {
  const prog = (t, f) => { $("#carga-txt").textContent = t + "…"; $("#carga-barra").style.width = Math.round(f * 100) + "%"; };
  await carregarMapa(prog);
  carregarMonumentos(M.pat); montarTrilhas(); DES.iniciarDesafios();
  // o rótulo da Sede no mapa do Expedição fica no meio do polígono da localidade, a ~1,2 km do centro da cidade, num morro:
  // a placa, o ponto do verdinho, os moradores e a casa de quem escolhe morar na Sede passam para perto da praça da Matriz
  { const mt = ESTR.find(e => e.tipo === "matriz"), sd = M.D.locs.find(l => l.n === "Sede"); if (mt && sd) { sd.x = mt.x / S; sd.y = (mt.z + mt.rz + 14) / S; } }
  for (const l of M.D.locs) { const [x, z] = NPC.posLoc(l.n); addClareira(x + 1, z + 2, 10); if (!NUCLEOS.includes(l.n)) addRalo(l.x * S, l.y * S, 42); const q = pontoRodoviaDe(l.n); if (q) addClareira(q.abrigo[0], q.abrigo[1], 5); }
  // cor da água de cada trecho: limpa (azul), turva (barrenta) ou poluída (verde-escura)
  R.tintaAgua = (x, z) => { const q = DES.qualidadeAgua(x, z, VIVO.T.ind.agua).q; return q >= 70 ? [1, 1, 1] : q >= 45 ? [1.08, 0.86, 0.52] : [0.6, 0.68, 0.36]; };
  prog("montando o mundo de blocos", 0.5);
  iniciarMotor($("#c3d"), { raio: CEL ? 4 : 6, cel: CEL, teste: TESTE });
  matAtlas = new THREE.MeshBasicMaterial({ map: atlasTextura() });
  criarMira();
  prog("placas do Atlas", 0.6);
  await VIVO.carregarExploracao();
  const per = carregarPerfil(); G.nome = per?.nome || ""; G.avatar = per?.avatar || avatarPadrao(); if (per?.cfg) Object.assign(G.cfg, per.cfg);
  G.boneco = montarAvatar(G.avatar); G.boneco.visible = false; R.cena.add(G.boneco); montarMao();
  const [x0, z0] = pontoInicial(); G.eu.x = x0; G.eu.z = z0;
  prog("carregando o terreno", 0.7);
  const [ti, tj] = tileDe(x0, z0);
  for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) await carregarTile(ti + a, tj + b);
  for (let i = 0; i < 80 && atualizarChunks(x0, z0, Date.now(), 8) > 0; i++) prog("carregando o terreno", 0.7 + i / 300);
  G.eu.y = chao(x0, z0);
  prog("pronto", 1);
  UI.iniciarUI({ entrarSolo, entrarOnline, criarOnline, aplicarAvatar, sair, mira, trocouItem, usar, telaCheia, fabricar, raioAgua, trocarCamera, pausar: () => pausar(true) });
  $("#carregando").hidden = true; $("#menu").hidden = false;
  requestAnimationFrame(quadro);
  if (Q.has("jogar")) entrarSolo();
  window.__mm = { G, W, R, chao, usar: () => usar(), raioAgua: () => raioAgua(), quebrarJa, mira: () => mira(), dar, idEm, DES, MIS, NPC, VIVO };
}
function pontoInicial() { const [px, pz] = latlon(-22.4836, -42.6648); return [Math.floor(px) + 0.5, Math.floor(pz) + 0.5]; }
async function telaCheia() {
  if (!CEL) return;
  try { if (!document.fullscreenElement && document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen({ navigationUI: "hide" }); } catch {}
  try { await screen.orientation.lock("landscape"); } catch {}
  setTimeout(ajustar, 300);
}

// ---------------- entrar nos mundos ----------------
async function entrarSolo() { telaCheia(); await conectar(rede.local(), "SOLO", { nome: "Meu mundo" }); }
async function criarOnline(nome) {
  telaCheia();
  const r = await rede.online(); const cod = Array.from({ length: 5 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 32)]).join("");
  const info = { host: r.k, nome: (nome || "Servidor do mutirão").slice(0, 30), t0: r.agora(), t: r.agora(), dono: (G.nome || "").slice(0, 18), esc: ESCALA_MUNDO };
  await r.set(`mm/salas/${cod}/info`, info); await conectar(r, cod, info); return cod;
}
async function entrarOnline(cod) {
  telaCheia();
  const r = await rede.online(); const info = await r.ler(`mm/salas/${cod}/info`);
  if (!info) throw new Error("Não achei um servidor com esse código.");
  if ((info.esc || 1) !== ESCALA_MUNDO) throw new Error("Esse servidor é de uma versão antiga do mapa. Crie um servidor novo.");
  await conectar(r, cod, info);
}
async function conectar(r, cod, infoNova) {
  G.rede = r; G.cod = cod; G.base = `mm/salas/${cod}`;
  let info = await r.ler(G.base + "/info");
  if (!info) { info = { host: r.k, nome: infoNova.nome, t0: r.agora(), t: r.agora() }; await r.set(G.base + "/info", info); }
  G.info = info; G.host = r.tipo === "local" || info.host === r.k;
  for (const k of [...W.b.keys()]) porBloco(k, null); W.p.clear(); W.f.clear();
  const sujaPl = k => { const [x, y, z] = k.split(",").map(Number); sujarBloco(x, y, z); };
  r.filhos(G.base + "/b", (k, v) => { porBloco(k, v); VIVO.blocoMudou(k, v); });
  r.filhos(G.base + "/p", (k, v) => { if (v) W.p.set(k, v); else W.p.delete(k); sujaPl(k); });
  r.filhos(G.base + "/f", (k, v) => { if (v) W.f.set(k, v); else W.f.delete(k); const [x, z] = k.split(",").map(Number); sujarBloco(x, 0, z); sujarBloco(x + 1, 0, z + 1); });
  r.filhos(G.base + "/jog", (k, v) => UI.outroMeta(k, v));
  r.filhos(G.base + "/pos", (k, v) => UI.outroPos(k, v));
  r.filhos(G.base + "/e", (k, v) => v && UI.outroEmote(k, v));
  r.filhos(G.base + "/enc", (k, v) => v && VIVO.encantadoRemoto(k, v));
  ligarTurma(r);
  for (const t of ["lx", "ar", "mq"]) r.filhos(G.base + "/" + t, (k, v) => DES.removido(t, k, v));
  r.sub(G.base + "/info", v => { if (v) { G.info = v; G.host = r.tipo === "local" || v.host === r.k; } });
  publicarJog(r); r.aoSair(`${G.base}/jog/${r.k}`); r.aoSair(`${G.base}/pos/${r.k}`);
  const salvo = carregarEu();
  if (salvo && salvo.v === 2) Object.assign(G, { inv: salvo.inv || {}, origem: salvo.origem || {}, moedas: salvo.moedas ?? 6, barra: salvo.barra || [], desc: Object.assign(G.desc, salvo.desc || {}), missoes: salvo.missoes || {}, cont: Object.assign(G.cont, salvo.cont || {}), esferas: salvo.esferas || {}, esferaAtiva: salvo.esferaAtiva || "", casa: salvo.casa || null, vida: salvo.vida || G.vida,
    saude: salvo.saude ?? 10, vidas: salvo.vidas ?? 3, veneno: salvo.veneno || 0, flags: salvo.flags || {}, residencia: salvo.residencia || "", roca: salvo.roca || null, obra: salvo.obra || null, frutas: salvo.frutas || {}, log: salvo.log || [] });
  G.desc.visto = G.desc.visto || {}; G.cont.conversas = G.cont.conversas || {}; G.cont.comeuIds = G.cont.comeuIds || {};
  if (salvo && salvo.v === 2 && salvo.x) { G.eu.x = salvo.x; G.eu.z = salvo.z; G.eu.y = salvo.y + 0.5; G.eu.yaw = salvo.yaw || 0; }
  else {
    $("#carregando").hidden = true; for (const t of ["menu", "online", "perso", "como"]) $("#" + t).hidden = true;
    const loc = await escolherResidencia(); $("#carga-txt").textContent = "Construindo a sua casa…"; kitInicial();
    const p = await construirCasaInicial(loc, agora()); G.eu.x = p[0]; G.eu.y = p[1]; G.eu.z = p[2]; G.eu.yaw = Math.PI; G.inicio = [...p];
  }
  G.reposicionar = true;
  if (r.tipo !== "local" && !G.host) setTimeout(async () => { const i = await r.ler(G.base + "/info"); if (i && !(await r.ler(`${G.base}/jog/${i.host}`))) r.set(G.base + "/info", { ...i, host: r.k }).catch(() => {}); }, 5000);
  sujarTudo(); G.jogando = true; G.pausa = false; G.eu.vy = 0; iniciarAmbiente();
  UI.mostrarJogo(); VIVO.entrou(); montarMao();
  aviso(r.tipo === "local" ? "Bem-vindo ao <b>Mutirão Macacu</b>! Segure para quebrar blocos e toque para colocar." : `Servidor <b>${esc(info.nome)}</b> · código <b>${cod}</b>. Passe o código para a turma!`, "bom", 7);
}
function kitInicial() {
  G.inv = {}; G.origem = {}; G.barra = [];
  for (const [id, n] of [["pa", 1], ["picareta", 1], ["machado", 1], ["enxada", 1], ["s_milho", 6], ["maniva", 4], ["muda_nativa", 4], ["martelo", 1], ["balde", 1], ["s_feijao", 6], ["camera", 1], ["aipim", 3], ["banana", 3], ["saco_lixo", 1], ["terra", 6], ["garrafinha_cheia", 1]]) dar(id, n, "Presente do mutirão");
  G.moedas = 6; G.vida = { energia: 100, agua: 100, animo: 100 }; G.sel = 0; G.saude = 10; G.vidas = 3; G.flags = {};
}
function sair() { salvarEu(); G.jogando = false; G.pausa = true; if (G.rede) { G.rede.remove(`${G.base}/jog/${G.rede.k}`); G.rede.remove(`${G.base}/pos/${G.rede.k}`); } location.reload(); }
function aplicarAvatar() { const vis = G.boneco ? G.boneco.visible : false; if (G.boneco) R.cena.remove(G.boneco); G.boneco = montarAvatar(G.avatar); G.boneco.visible = vis; R.cena.add(G.boneco); salvarPerfil(); montarMao();
  if (G.rede && G.jogando) publicarJog(G.rede); }
// entra na lista de jogadores do servidor; se a regra do servidor ainda for a antiga (personagem com no máximo
// 300 letras), manda o personagem resumido para ninguém ficar invisível
function publicarJog(r) {
  const nome = (G.nome || "Sem nome").slice(0, 18), cheio = JSON.stringify(G.avatar);
  const a = G.avatar || {}, curto = JSON.stringify({ pele: a.pele, cabelo: a.cabelo, corCabelo: a.corCabelo, camisa: a.camisa, baixo: a.baixo, corBaixo: a.corBaixo, chapeu: a.chapeu, corChapeu: a.corChapeu });
  r.set(`${G.base}/jog/${r.k}`, { nome, av: cheio.slice(0, 600), t: r.agora() }).catch(() => r.set(`${G.base}/jog/${r.k}`, { nome, av: curto.slice(0, 300), t: r.agora() }).catch(e => console.warn("jog", e)));
}

// ---------------- entrada ----------------
const tecla = {}; let joy = { x: 0, y: 0 }, quebrando = false, agachado = false, correrLig = false, ultW = 0;
addEventListener("keydown", e => {
  if (e.target.tagName === "INPUT") return;
  if (e.code === "KeyW" && !e.repeat) { const t = performance.now(); if (t - ultW < 300) correrLig = true; ultW = t; }   // dois toques no W: corre
  tecla[e.code] = true;
  if (!G.jogando) return;
  if (e.code === "Tab") { e.preventDefault(); UI.abrirPainel("mochila"); }
  if (e.code === "F5") { e.preventDefault(); trocarCamera(); }
  if (e.code === "KeyM") UI.abrirPainel("mapa");
  if (e.code === "KeyL") UI.abrirPainel("album");
  if (e.code === "KeyN") { G.cfg.minimapa = !G.cfg.minimapa; salvarPerfil(); }
  if (e.code === "Escape") { if (UI.fecharTudo()) return; }
  if (UI.aberto()) return;
  if (/^Digit[1-9]$/.test(e.code)) { G.sel = +e.code.slice(5) - 1; UI.barra(); trocouItem(); }
  if ((e.code === "KeyE" || e.code === "KeyF") && dirigindo()) { sairDirigir("Você desceu do verdinho."); return; }
  if (e.code === "KeyE" || e.code === "KeyF") usar(true);
  if (e.code === "KeyQ" || e.code === "KeyR") { G.rot = (G.rot + 1) % 4; aviso("Peça girada.", "", 1); }
  if (e.code === "KeyC") trocarCamera();
  if (e.code === "Space") pular();
});
addEventListener("keyup", e => { tecla[e.code] = false; if (e.code === "KeyW" && !CEL) correrLig = false; });
function trocarCamera() { G.camModo = ((G.camModo || 0) + 1) % 3; G.cam3 = G.camModo > 0; aviso(["Câmera nos olhos (1ª pessoa).", "Câmera atrás do personagem.", "Câmera de frente para o personagem."][G.camModo], "", 1.5); }
const cv = $("#c3d");
// ---------------- pausa ----------------
// P (ou Menu › Pausar) pausa; mochila, mapa, menu e cartas abertos também pausam, e trocar de aba ou minimizar.
// Sozinho, o relógio do mundo para junto (o dia, as estações e as cheias esperam). No online o mundo é de todos:
// só o seu personagem para (barras, fome, sede e perigos), o dia continua para a turma.
let pausadoMao = false, pausaDesde = 0;
const mundoSolo = () => !G.rede || G.rede.tipo === "local";
const emPausa = () => G.jogando && (pausadoMao || UI.aberto() || document.hidden);
function pausar(sim) {
  if (!G.jogando) return; pausadoMao = sim; if (sim) { UI.fecharTudo(); quebrando = false; try { document.exitPointerLock?.(); } catch {} }
  $("#pausa").hidden = !sim; $("#pausa-txt").textContent = mundoSolo() ? "O tempo parou: as barras, o dia e o clima esperam você voltar." : "Seu personagem parou e as barras esperam. No online, o dia continua para a turma."; som("pegar");
}
function passoPausa() {
  const p = emPausa(), agora = G.rede ? G.rede.agora() : Date.now();
  if (p && !pausaDesde) pausaDesde = agora;
  else if (!p && pausaDesde) { const d = agora - pausaDesde; pausaDesde = 0;
    if (mundoSolo() && G.info && d > 300) { G.info.t0 = (G.info.t0 || agora) + d; try { G.rede?.set(G.base + "/info", G.info); } catch {} } }
  document.body.classList.toggle("pausado", pausadoMao);
}
$("#pausa-voltar")?.addEventListener("click", () => pausar(false));
addEventListener("keydown", e => { if (e.code !== "KeyP" || !G.jogando || /INPUT|TEXTAREA/.test(document.activeElement?.tagName || "")) return; if (pausadoMao) pausar(false); else if (!UI.aberto()) pausar(true); });
addEventListener("keydown", e => { if (pausadoMao && e.code === "Escape") pausar(false); });
document.addEventListener("visibilitychange", () => { if (document.hidden && G.jogando) salvarEu(); });
// computador: lista de teclas no canto (H mostra e esconde) e aviso para clicar e olhar com o mouse
function hudTeclas() {
  if (CEL) return; const mostra = G.jogando && !UI.aberto() && !G.pausa, tc = G.cfg.teclas !== false;
  $("#teclas").hidden = !(mostra && tc); $("#tc-abrir").hidden = !(mostra && !tc);
  $("#dica-mouse").hidden = !(mostra && !pausadoMao && document.pointerLockElement !== cv && !dirigindo());
}
const trocaTeclas = () => { G.cfg.teclas = G.cfg.teclas === false; salvarPerfil(); hudTeclas(); };
$("#tc-fechar")?.addEventListener("click", trocaTeclas); $("#tc-abrir")?.addEventListener("click", trocaTeclas);
addEventListener("keydown", e => { if (e.code === "KeyH" && G.jogando && !UI.aberto() && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName || "")) trocaTeclas(); });
document.addEventListener("pointerlockchange", hudTeclas); setInterval(hudTeclas, 300);
// clicar em qualquer lugar vazio da tela (não só no 3D) também prende o mouse
addEventListener("mousedown", e => { if (CEL || !G.jogando || UI.aberto() || pausadoMao || document.pointerLockElement === cv) return; if (e.target.closest("button, a, input, select, textarea, .menu-caixa, #painel, #carta, #teclas, #tc-abrir")) return; if (e.target !== cv) { try { cv.requestPointerLock?.()?.catch?.(() => {}); } catch {} } });
cv.addEventListener("mousedown", e => {
  if (!G.jogando || UI.aberto() || CEL || pausadoMao) return;
  if (document.pointerLockElement !== cv) { try { const p = cv.requestPointerLock?.(); p?.catch?.(() => {}); } catch {} return; }
  if (e.button === 0) quebrando = true; else if (e.button === 2) usar();
});
addEventListener("mouseup", e => { if (e.button === 0) quebrando = false; });
cv.addEventListener("contextmenu", e => e.preventDefault());
addEventListener("mousemove", e => { if (document.pointerLockElement === cv) { const s = (G.cfg.sens || 1) * (G.binoculo ? 0.35 : 1); G.eu.yaw -= e.movementX * 0.0024 * s; G.eu.pitch = Math.max(-1.5, Math.min(1.5, G.eu.pitch - e.movementY * 0.0022 * s)); } });
addEventListener("wheel", e => { if (!G.jogando || UI.aberto()) return; G.sel = (G.sel + (e.deltaY > 0 ? 1 : 8)) % 9; UI.barra(); trocouItem(); }, { passive: true });
// toque: controle à esquerda, arrastar à direita para olhar, tocar rápido = usar, segurar parado = quebrar
function iniciarToque() {
  const jb = $("#joy"), bt = $("#joy-b"); let jid = null, cx = 0, cy = 0;
  jb.addEventListener("touchstart", e => { const t = e.changedTouches[0]; jid = t.identifier; const r = jb.getBoundingClientRect(); cx = r.left + r.width / 2; cy = r.top + r.height / 2; e.preventDefault(); }, { passive: false });
  addEventListener("touchmove", e => { for (const t of e.changedTouches) if (t.identifier === jid) { let dx = (t.clientX - cx) / 50, dy = (t.clientY - cy) / 50; const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; } joy = { x: dx, y: dy }; bt.style.transform = `translate(${dx * 40}px,${dy * 40}px)`; } }, { passive: true });
  addEventListener("touchend", e => { for (const t of e.changedTouches) if (t.identifier === jid) { jid = null; joy = { x: 0, y: 0 }; bt.style.transform = ""; } });
  const ol = $("#olhar"); let oid = null, ox = 0, oy = 0, t0 = 0, moveu = 0, segurar = null;
  ol.addEventListener("touchstart", e => { const t = e.changedTouches[0]; oid = t.identifier; ox = t.clientX; oy = t.clientY; t0 = performance.now(); moveu = 0;
    clearTimeout(segurar); segurar = setTimeout(() => { if (moveu < 10) quebrando = true; }, 280); }, { passive: true });
  ol.addEventListener("touchmove", e => { for (const t of e.changedTouches) if (t.identifier === oid) { const dx = t.clientX - ox, dy = t.clientY - oy; moveu += Math.abs(dx) + Math.abs(dy);
    const s = (G.cfg.sens || 1) * (G.binoculo ? 0.35 : 1); G.eu.yaw -= dx * 0.006 * s; G.eu.pitch = Math.max(-1.5, Math.min(1.5, G.eu.pitch - dy * 0.005 * s)); ox = t.clientX; oy = t.clientY; } }, { passive: true });
  ol.addEventListener("touchend", e => { for (const t of e.changedTouches) if (t.identifier === oid) { clearTimeout(segurar); if (!quebrando && moveu < 12 && performance.now() - t0 < 280) usar(); quebrando = false; oid = null; } });
  const seg = (el, f, solta) => { if (!el) return; el.addEventListener("touchstart", e => { e.preventDefault(); e.stopPropagation(); f(); }, { passive: false }); if (solta) el.addEventListener("touchend", e => { e.preventDefault(); solta(); }, { passive: false }); };
  seg($("#t-quebrar"), () => { quebrando = true; }, () => { quebrando = false; });
  seg($("#t-usar"), () => usar()); seg($("#t-pular"), pular); seg($("#t-girar"), () => { G.rot = (G.rot + 1) % 4; aviso("Peça girada.", "", 1); });
  seg($("#t-cam"), trocarCamera); seg($("#t-agachar"), () => { agachado = !agachado; $("#t-agachar").classList.toggle("on", agachado); });
  seg($("#t-sair"), () => sairDirigir("Você desceu do verdinho.")); $("#t-sair")?.addEventListener("click", () => sairDirigir("Você desceu do verdinho."));
  seg($("#t-correr"), () => { correrLig = !correrLig; $("#t-correr").classList.toggle("on", correrLig); });
}
iniciarToque();

// ---------------- física (caixa do jogador entre blocos) ----------------
const RJ = 0.3, AJ = 1.75, OLHO = 1.6;
const SOLIDO_OBJ = { bau: 0.8, bancada: 1, forno: 1, fogao: 1, casa_farinha: 1, talha: 0.95, cerca: 1.4, cama: 0.55, porta: 2, sirene: 0 };
// para o verdinho: folhas, troncos, plantas e lixo não seguram o ônibus (ele passa raspando); casas, pedras e objetos sim
const PASSA_ONIBUS = /folha|tronco|grama|flor|capim|planta|muda|lixo|neve|cogumelo/;
function solidoOnibus(x, y, z) { const id = idEm(x, y, z); if (id && SOLIDO[id]) return !PASSA_ONIBUS.test(NOME_ID[id] || ""); const o = objetoEm(x, y, z); return !!(o && SOLIDO_OBJ[o.m]); }
setTimeout(() => definirSolido(solidoOnibus));
function altCelula(x, y, z) {
  const id = idEm(x, y, z); if (id && SOLIDO[id]) return 1;
  const o = objetoEm(x, y, z); if (o) { if (o.m === "porta" && o.aberta) return 0; return SOLIDO_OBJ[o.m] || 0; }
  return 0;
}
function colide(x, y, z) {
  for (let bx = Math.floor(x - RJ); bx <= Math.floor(x + RJ); bx++) for (let bz = Math.floor(z - RJ); bz <= Math.floor(z + RJ); bz++)
    for (let by = Math.floor(y); by <= Math.floor(y + AJ - 0.01); by++) { const h = altCelula(bx, by, bz); if (h && y < by + h && y + AJ > by) return true; }
  return !dentro(x, z);
}
function naAgua(x, y, z) { return idEm(Math.floor(x), Math.floor(y), Math.floor(z)) === ID.agua; }
function pular() { if (dirigindo()) return; const e = G.eu; if (e.noChao) { e.vy = 7.6; e.noChao = false; } else if (e.nadando) e.vy = 4.5; }
function mover(dt) {
  const e = G.eu; let fx = 0, fz = 0;
  if (!UI.aberto()) { if (tecla.KeyW || tecla.ArrowUp) fz += 1; if (tecla.KeyS || tecla.ArrowDown) fz -= 1; if (tecla.KeyA || tecla.ArrowLeft) fx -= 1; if (tecla.KeyD || tecla.ArrowRight) fx += 1; fx += joy.x; fz -= joy.y; }
  const l = Math.hypot(fx, fz); if (l > 1) { fx /= l; fz /= l; }
  const agacha = agachado || tecla.ControlLeft || tecla.ControlRight;
  const correr = !agacha && (tecla.ShiftLeft || tecla.ShiftRight || correrLig || false); e.correndo = correr && l > 0.1;
  const fraco = G.vida.energia < 15 || G.vida.agua < 10 || G.veneno ? 0.65 : 1, carga = peso() > CAP ? 0.55 : 1;
  const vel = (e.nadando ? 2.6 : agacha ? 1.7 : correr ? 6.8 : CEL && l > 0.95 ? 5.4 : 4.3) * fraco * carga;
  const sn = Math.sin(e.yaw), cs = Math.cos(e.yaw);
  const vx = (-sn * fz + cs * fx) * vel, vz = (-cs * fz - sn * fx) * vel;
  e.velH = Math.hypot(vx, vz);
  const corr = VIVO.correnteza(e.x, e.z);
  const dx = (vx + corr[0]) * dt, dz = (vz + corr[1]) * dt;
  let bateu = false; const x0 = e.x, z0 = e.z;
  const beira = (x, z) => agacha && e.noChao && !colide(x, e.y - 1.05, z);   // agachado não cai da beirada
  if (!colide(e.x + dx, e.y, e.z) && !beira(e.x + dx, e.z)) e.x += dx; else bateu = true;
  if (!colide(e.x, e.y, e.z + dz) && !beira(e.x, e.z + dz)) e.z += dz; else bateu = true;
  G.cont.andou = (G.cont.andou || 0) + Math.hypot(e.x - x0, e.z - z0);
  if (bateu && e.noChao && l > 0.2 && !colide(e.x + dx * 4, e.y + 1.05, e.z + dz * 4)) e.vy = 7.2;   // pulo automático de degrau
  e.nadando = naAgua(e.x, e.y + 0.6, e.z);
  e.vy -= (e.nadando ? 9 : 24) * dt; if (e.nadando) { e.vy = Math.max(e.vy, -2.5); if (naAgua(e.x, e.y + 1.4, e.z) && (tecla.Space || joy.y < -0.6)) e.vy = 3; }
  const ny = e.y + e.vy * dt;
  if (colide(e.x, ny, e.z)) { if (e.vy < 0) { const caindo = !e.noChao; e.noChao = true; e.y = Math.floor(ny) + (altCelula(Math.floor(e.x), Math.floor(ny), Math.floor(e.z)) || 1); if (colide(e.x, e.y, e.z)) e.y = Math.ceil(ny); if (caindo && e.pico != null) { DES.caiu(e.pico - e.y); } e.pico = null; } e.vy = 0; }
  else { e.y = ny; e.noChao = false; e.pico = e.nadando ? null : Math.max(e.pico ?? e.y, e.y); }
  if (e.y < -50) e.y = chao(e.x, e.z) + 1;
  if (fx || fz) e.dirAnda = Math.atan2(vx, vz);
}

// ---------------- mira, quebrar e colocar ----------------
let alvo = null, prog = 0, progK = "", contorno, racha, ultUso = 0;
function criarMira() {
  const g = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.004, 1.004, 1.004));
  contorno = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x1d1d1d, transparent: true, opacity: 0.55 })); contorno.visible = false; R.cena.add(contorno);
  racha = new THREE.Mesh(new THREE.BoxGeometry(1.01, 1.01, 1.01), new THREE.MeshBasicMaterial({ map: matAtlas.map, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); racha.visible = false; R.cena.add(racha);
}
function rachaEstagio(s) { const uv = racha.geometry.attributes.uv, [u0, v0, u1, v1] = uvTile("racha" + s); for (let f = 0; f < 6; f++) { const o = f * 4; uv.setXY(o, u0, v1); uv.setXY(o + 1, u1, v1); uv.setXY(o + 2, u0, v0); uv.setXY(o + 3, u1, v0); } uv.needsUpdate = true; }
export function mira() {
  const o = R.cam.position.clone(), d = new THREE.Vector3(); R.cam.getWorldDirection(d);
  if (G.cam3) { const olho = new THREE.Vector3(G.eu.x, G.eu.y + OLHO, G.eu.z); const t = o.clone().sub(olho).dot(d); o.addScaledVector(d, Math.max(0, -t)); }
  return raio(o, d, 5.5);
}
function tempoQuebra(nome, item) {
  const b = BLOCOS[nome]; if (!b) return 0.4;
  let t = b.dur || 1; if (b.f && item === b.f) t *= 0.28; else if (b.f === "picareta" && item === "pa") t *= 0.8;
  if (G.vida.energia < 15) t *= 1.4; return t;
}
function dropDe(nome) {
  const b = BLOCOS[nome]; if (!b) return null;
  if (b.folha) { const r = Math.random(); if (b.fruta && r < 0.3) return b.fruta; return r < 0.35 ? "galhos" : r < 0.47 && b.nat ? "semente_nativa" : r < 0.55 ? "palha" : null; }
  return b.drop;
}
function onde(x, z) { return localidadeMaisProxima(x, z).nome; }
export function quebrarJa(h) {
  h = h || alvo; if (!h) return;
  const k = `${h.x},${h.y},${h.z}`;
  if (h.planta) { mundoSet(`p/${k}`, null); W.p.delete(k); sujarBloco(h.x, h.y, h.z); aviso("Você arrancou a planta.", "", 1.5); return; }
  if (h.obj) { if (h.obj.m === "bau") return aviso("Esvazie o baú antes de desmontar (use E ou toque nele).", "", 2.5); const v = { m: "ar" }; porBloco(k, v); mundoSet(`b/${k}`, v); voar(h.obj.m, h); som("cavar"); return; }
  const nome = h.nome; if (!nome || nome === "agua") return;
  const b = BLOCOS[nome];
  const mon = monumentoEm(h.x, h.z); if (mon && h.y >= (mon.base ?? 0) && !W.b.has(k)) { prog = 0; return aviso(`<b>${esc(mon.nome)}</b> é patrimônio do município: não dá para quebrar.`, "alerta", 3); }
  G.cont.quebrou = (G.cont.quebrou || 0) + 1;
  { const fe = itemSel(); if (fe && ITENS[fe] && ITENS[fe].t === "ferr") G.flags["usou_" + fe] = 1; }   // missão Caixa de ferramentas
  if (nome === "tronco_caido" && !G.flags.avisoCaido) { G.flags.avisoCaido = 1; aviso("<b>Tronco caído</b>: madeira boa sem derrubar árvore viva! Procure também os <b>talhões de eucalipto</b> plantados nos pastos.", "bom", 5); }
  if (nome === "tronco_euc" && !G.flags.avisoEuc) { G.flags.avisoEuc = 1; aviso("Eucalipto plantado: é <b>madeira de reflorestamento</b>, pode cortar. Depois, replante para ter madeira de novo.", "bom", 5); }
  if (b.nat && !b.folha && !G.avisoNativa) { G.avisoNativa = true; aviso("Esta é uma árvore da <b>Mata Atlântica</b>. Cortar mata nativa piora a água e o solo da bacia. Prefira eucalipto plantado. (Quebre de novo se quiser mesmo cortar.)", "alerta", 6); prog = 0; return; }
  const v = { m: "ar" };
  if (b.nat && !b.folha) { v.n = 1; G.cont.cortesNativas = (G.cont.cortesNativas || 0) + 1; VIVO.cortouNativa({ x: h.x, z: h.z }); }
  const c = classe(h.x, h.z);
  if ((nome === "grama" || nome === "terra" || nome === "brejo") && c !== 5) v.s = 1;
  if (c === 5 && (nome === "areia" || nome === "terra")) v.a = 1;
  const kc = `${h.x},${h.y + 1},${h.z}`; if (W.p.has(kc)) { mundoSet(`p/${kc}`, null); W.p.delete(kc); }
  porBloco(k, v); mundoSet(`b/${k}`, v);
  const d = dropDe(nome); if (d) voar(d, h, onde(h.x, h.z));
  som("cavar"); G.vida.energia -= 0.2;
  VIVO.cavou(h.x, h.y, h.z, nome);
}
// itens que saltam do bloco e voam para a mochila
const voando = [];
function voar(id, h, origem) {
  const o = fabricar(id) || new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.3), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  o.scale.multiplyScalar(blocoDoItem(id) ? 0.6 : 0.8); o.position.set(h.x + 0.5, h.y + 0.5, h.z + 0.5); R.cena.add(o);
  voando.push({ o, id, origem, t: 0, vy: 3 });
}
function animarVoo(dt) {
  for (let i = voando.length - 1; i >= 0; i--) { const v = voando[i]; v.t += dt; v.o.rotation.y += dt * 4;
    if (v.t < 0.35) { v.vy -= 14 * dt; v.o.position.y += v.vy * dt; }
    else { const alvoP = new THREE.Vector3(G.eu.x, G.eu.y + 1.1, G.eu.z); v.o.position.lerp(alvoP, Math.min(1, dt * 9)); if (v.o.position.distanceTo(alvoP) < 0.5 || v.t > 1.5) {
      R.cena.remove(v.o); voando.splice(i, 1);
      if (peso() + (ITENS[v.id]?.p || 0) > CAP + 10) aviso("A mochila está pesada demais. Guarde coisas num baú.", "alerta", 2); else { dar(v.id, 1, v.origem); som("pegar"); } } } }
}
function podeColocar(x, y, z) {
  const id = idEm(x, y, z); if (id && id !== ID.agua) return false; if (objetoEm(x, y, z)) return false;
  const e = G.eu; if (x + 1 > e.x - RJ && x < e.x + RJ && z + 1 > e.z - RJ && z < e.z + RJ && y + 1 > e.y && y < e.y + AJ) return false;
  for (const o of G.outros.values()) if (o.p && x + 1 > o.p.x - RJ && x < o.p.x + RJ && z + 1 > o.p.z - RJ && z < o.p.z + RJ && y + 1 > o.p.y && y < o.p.y + AJ) return false;
  return true;
}
const INTERATIVOS = new Set(["bancada", "forno", "fogao", "casa_farinha", "bau", "cama", "porta", "talha", "placa", "sirene", "fogueira"]);
// colher fruta do pé (cada árvore dá frutas de novo depois de alguns minutos)
function colherFruta(h) {
  const b = BLOCOS[h.nome], k = Math.floor(h.x / 3) + "," + Math.floor(h.z / 3), t = G.frutas[k] || 0;
  if (Date.now() - t < 240000) return aviso(`Este pé já foi colhido. Volte daqui a pouco: as frutas amadurecem de novo.`, "", 2.5);
  G.frutas[k] = Date.now(); const n = b.fruta === "banana" ? 3 : b.fruta === "jabuticaba" ? 5 : 3;
  for (let i = 0; i < Math.min(n, 4); i++) setTimeout(() => voar(b.fruta, h, onde(h.x, h.z)), i * 90); if (n > 4) dar(b.fruta, n - 4, onde(h.x, h.z));
  G.cont.frutas = (G.cont.frutas || 0) + 1; G.cont.colheu = (G.cont.colheu || 0) + n; som("pegar");
  aviso(`Você colheu ${n} ${ITENS[b.fruta].n.toLowerCase()}${n > 1 ? "s" : ""}. ${ITENS[b.fruta].d || ""}`, "bom", 3); return true;
}
export function fogoPerto(h) {
  const chave = (x, z) => Math.floor(x / 2) * 2 + "," + Math.floor(z / 2) * 2, ok = k => W.f.get(k) === 1;
  if (h && ok(chave(h.x, h.z))) return chave(h.x, h.z);
  const pontos = []; if (h) pontos.push([h.x, h.z]); pontos.push([G.eu.x, G.eu.z]);
  let melhor = null, dm = 1e9;
  for (const [px, pz] of pontos) for (let a = -4; a <= 4; a += 2) for (let b = -4; b <= 4; b += 2) {
    const k = chave(px + a, pz + b); if (!ok(k)) continue;
    const [fx, fz] = k.split(",").map(Number), d = Math.hypot(fx + 1 - G.eu.x, fz + 1 - G.eu.z);
    if (d < dm && d < 7) { dm = d; melhor = k; }
  }
  return melhor;
}
function usar(soInteragir = false) {
  if (dirigindo()) return;
  if (G.pausa || UI.aberto() || performance.now() - ultUso < 180) return; ultUso = performance.now();
  const id = itemSel(), it = id ? ITENS[id] : null, h = mira();
  MAO.golpe = 1; G.eu.agir = 1;
  if (id && it && it.t === "ferr" && (h || id === "camera")) G.flags["usou_" + id] = 1;   // missão Caixa de ferramentas
  // com balde ou garrafinha mirando a água, a ferramenta manda (as placas e o lixo da margem não atrapalham)
  const naAgua = (id === "balde" || id === "garrafinha") && raioAgua();
  if (!naAgua && INT.executar(INT.escolher(), d => UI.abrirCartaExt(d))) return;
  if (h && h.nome && BLOCOS[h.nome] && BLOCOS[h.nome].fruta && (soInteragir || !it || it.t !== "comida")) return colherFruta(h);
  if (id !== "binoculo" && G.binoculo) G.binoculo = false;
  if (h && h.obj && INTERATIVOS.has(h.obj.m)) return interagir(h);
  if (h && h.planta && PLANTAS[h.planta.c] && agora() - h.planta.t >= PLANTAS[h.planta.c].c * 60000 * VIVO.multCresc()) return colher(h);
  if (soInteragir) { if (h && h.planta) { const def = PLANTAS[h.planta.c], f = Math.min(1, (agora() - h.planta.t) / (def.c * 60000 * VIVO.multCresc())); return aviso(`${def.n}: ${Math.round(f * 100)}% crescida.`, "", 2); } if (!it || it.t !== "comida") return; }
  if (it && it.t === "comida") return comer(id);
  if (id === "curativo") { if (G.saude >= 10) return aviso("Você não está machucado.", "", 2); tirar(id); DES.curar(4); som("comer"); trocouItem(); return aviso("Curativo feito: +2 corações.", "bom", 2); }
  if (id === "repelente") { tirar(id); G.repelente = 240; som("agua"); trocouItem(); return aviso("Repelente passado: os mosquitos ficam longe por um tempo.", "bom", 3); }
  if (id === "perneira") return aviso("A perneira já protege você enquanto estiver na mochila.", "", 2.5);
  if (id === "binoculo") { G.binoculo = !G.binoculo; return; }
  if (id === "saco_lixo") return aviso("Chegue perto do lixo na margem do rio e use E para recolher.", "", 2.5);
  // garrafinha: beber na viagem e encher de novo (rio limpo ou balde de água fervida)
  if (id === "garrafinha_cheia") { if (G.vida.agua > 97) return aviso("Você não está com sede.", "", 1.5); tirar(id); dar("garrafinha"); G.vida.agua = Math.min(100, G.vida.agua + 40); som("agua"); trocouItem(); return aviso("Água da garrafinha. Que delícia!", "bom", 2); }
  if (id === "garrafinha") {
    if (tem("agua_limpa")) { const n = Math.min(3, G.inv.garrafinha || 0); tirar("agua_limpa"); dar("balde"); for (let i = 0; i < n; i++) { tirar("garrafinha"); dar("garrafinha_cheia"); } som("agua"); trocouItem(); return aviso(`Você encheu ${n} garrafinha${n > 1 ? "s" : ""} com a água fervida do balde.`, "bom", 3); }
    const ha = raioAgua(); if (!ha) return aviso("Mire num rio de água limpa ou ferva água no balde para encher a garrafinha.", "", 3);
    const q = DES.qualidadeAgua(ha.x, ha.z, VIVO.T.ind.agua); DES.viuAgua(ha.x, ha.z, q);
    if (q.q < 70 && G.esferaAtiva !== "hidrosfera") return aviso(`Água <b>${q.rot}</b> aqui (${q.motivo}). Não encha a garrafinha: ferva a água do balde na fogueira primeiro.`, "alerta", 4);
    tirar("garrafinha"); dar("garrafinha_cheia"); som("agua"); trocouItem(); return aviso("Garrafinha cheia de água limpa. Boa viagem!", "bom", 2);
  }
  if (id === "agua_limpa") { tirar("agua_limpa"); dar("balde"); trocouItem(); G.vida.agua = Math.min(100, G.vida.agua + 60); som("agua"); return aviso("Água limpinha. Que delícia!", "bom", 2); }
  if (VIVO.usarEspecial(id, h)) return;
  if (id === "balde") { const ha = raioAgua(); if (ha) { const q = DES.qualidadeAgua(ha.x, ha.z, VIVO.T.ind.agua); G.baldeQ = q.q; DES.viuAgua(ha.x, ha.z, q); tirar("balde"); dar("agua", 1, onde(ha.x, ha.z)); som("agua"); trocouItem(); G.flags.encheu = 1; return aviso(`Balde cheio. Água <b>${q.rot}</b> (${q.motivo}). Para beber, ferva na fogueira ou filtre.`, q.q >= 70 ? "bom" : "", 4); } return aviso("Mire na água de um rio para encher o balde.", "", 2); }
  // apagar fogo: vale mirar no fogo, perto dele (até 4 blocos) ou estar ao lado do fogo
  if (id === "agua") { const fk = fogoPerto(h); if (fk) {
      // um balde molha o foco e os vizinhos em volta
      const [fx, fz] = fk.split(",").map(Number); let n = 0;
      for (const [a, b] of [[0, 0], [2, 0], [-2, 0], [0, 2], [0, -2]]) { const k = (fx + a) + "," + (fz + b); if (W.f.get(k) === 1) { mundoSet(`f/${k}`, 2); W.f.set(k, 2); VIVO.apagouFogo(); n++; } }
      tirar("agua"); dar("balde"); som("agua"); trocouItem(); return aviso(n > 1 ? `Fogo apagado! O balde apagou ${n} focos.` : "Fogo apagado!", "bom", 2); }
    if (h) { if (h.planta) { const k = `${h.x},${h.y},${h.z}`, p = { ...h.planta, t: h.planta.t - 40000 }; mundoSet(`p/${k}`, p); W.p.set(k, p); tirar("agua"); dar("balde"); som("agua"); trocouItem(); return aviso("Você regou a planta: ela cresce mais rápido.", "", 2); } }
    return beber(false); }
  if (id === "camera") return VIVO.fotografar();
  if (id === "martelo") return VIVO.amostra(h);
  if (!id) { const ha = raioAgua(); if (ha && (!h || ha.t <= h.t)) return beber(true, false, ha); }
  if (!h) { if (!id) aviso("Escolha um item na barra de baixo.", "", 1.5); return; }
  if (id === "enxada") { if (h.n[1] === 1 && ["grama", "terra", "brejo"].includes(h.nome)) { const k = `${h.x},${h.y},${h.z}`, v = { m: "canteiro" }; porBloco(k, v); mundoSet(`b/${k}`, v); som("cavar"); G.vida.energia -= 0.2; return; } return aviso("Use a enxada em cima da grama ou da terra para fazer um canteiro.", "", 2); }
  if (it && it.t === "semente") return plantar(id, h);
  const bl = blocoDoItem(id);
  if (bl || (it && it.t === "obj")) return colocar(id, h);
  if (it) aviso(`${it.n}: ${it.d}`, "", 3);
}
// mira na água: com a câmera atrás do personagem, o raio sai dos olhos dele (antes saía da câmera, longe demais, e falhava)
function raioAgua() { const o = R.cam.position.clone(), d = new THREE.Vector3(); R.cam.getWorldDirection(d);
  if (G.cam3) { const olho = new THREE.Vector3(G.eu.x, G.eu.y + OLHO, G.eu.z); const t = o.clone().sub(olho).dot(d); o.addScaledVector(d, Math.max(0, -t)); }
  const h = raio(o, d, 6.5, true); if (h && h.nome === "agua") return h;
  // olhando para a margem: procura água logo à frente, um pouco abaixo da mira
  const d2 = d.clone(); d2.y -= 0.35; d2.normalize(); const h2 = raio(o, d2, 6.5, true); return h2 && h2.nome === "agua" ? h2 : null; }
function interagir(h) {
  const b = h.obj, m = b.m, k = `${h.x},${h.y},${h.z}`;
  if (m === "bancada") G.flags.bancada = 1;
  if (["bancada", "forno", "fogao", "casa_farinha", "fogueira"].includes(m)) return UI.abrirPainel("fazer", m);
  if (m === "bau") return UI.abrirBau(k);
  if (m === "cama") { G.casa = [h.x + 0.5, h.y + 0.6, h.z + 0.5]; G.flags.cama = 1; G.vida.animo = Math.min(100, G.vida.animo + 15);
    const noite = VIVO.T.fr < 0.23 || VIVO.T.fr > 0.8; if (noite && G.ultSono !== VIVO.T.dia) { G.ultSono = VIVO.T.dia; DES.dormiu(); } salvarEu();
    return aviso(noite ? "Boa noite! Dormir recupera os corações e uma vida (uma vez por noite)." : "Esta é a sua casa: se perder uma vida, você volta para cá. À noite, durma aqui para recuperar uma vida.", "bom", 4); }
  if (m === "porta") { const v = { ...b, aberta: !b.aberta, r: ((b.r || 0) + (b.aberta ? 3 : 1)) % 4 }; porBloco(k, v); mundoSet(`b/${k}`, v); return; }
  if (m === "talha") { if (tem("agua")) { tirar("agua"); dar("agua_limpa", 1, "Filtro de barro"); som("agua"); trocouItem(); return aviso("A água passou pelo filtro de barro e ficou limpa para beber.", "bom", 3); } return aviso("Traga um balde com água do rio para filtrar.", "", 2); }
  if (m === "placa") return aviso(`Placa: <b>${esc(b.txt || "Obra do mutirão")}</b>`, "", 3);
  if (m === "sirene") return aviso("Sirene de alerta: ela toca quando o rio vai subir.", "", 3);
}
function colocar(id, h) {
  const [nx, ny, nz] = h.n; let x = h.x + nx, y = h.y + ny, z = h.z + nz;
  if (h.planta || (h.obj && !INTERATIVOS.has(h.obj.m))) { x = h.x; y = h.y + 1; z = h.z; }
  if (!podeColocar(x, y, z)) return;
  const it = ITENS[id], bl = blocoDoItem(id);
  const v = bl && it?.t !== "obj" ? { m: bl } : { m: id, r: (Math.round(-G.eu.yaw / (Math.PI / 2)) % 4 + 4 + G.rot) % 4 };
  v.p = G.rede.k.slice(-8);
  if (id === "placa") { let txt = null; try { txt = prompt("O que vai escrito na placa?", "Obra do mutirão"); } catch {} v.txt = String(txt || "Obra do mutirão").slice(0, 40); }
  porBloco(`${x},${y},${z}`, v); mundoSet(`b/${x},${y},${z}`, v); tirar(id); som("colocar");
  if (id === "placa") G.flags.placa = 1;
  if (id === "sirene") { let rio = false; for (let a = -12; a <= 12 && !rio; a += 3) for (let b = -12; b <= 12; b += 3) if (temRio(x + a, z + b)) { rio = true; break; } if (rio) G.flags.sirene = 1; else aviso("A sirene funciona melhor perto de um rio.", "", 3); }
  G.cont.blocos++; VIVO.colocou(id, x, y, z); trocouItem();
}
function plantar(id, h) {
  const it = ITENS[id], def = PLANTAS[it.planta]; if (!def) return;
  if (h.n[1] !== 1) return aviso("Mire em cima do chão para plantar.", "", 2);
  const x = h.x, y = h.y + 1, z = h.z, k = `${x},${y},${z}`;
  if (idEm(x, y, z) || W.p.get(k)?.c) return aviso("Já tem algo aqui.", "", 2);
  const arvore = def.arvore || def.nativa;
  if (!arvore && h.nome !== "canteiro") return aviso("Prepare o canteiro com a enxada antes de plantar.", "", 2.5);
  if (arvore && !["grama", "terra", "canteiro", "brejo", "argila"].includes(h.nome)) return aviso("Mudas precisam de terra.", "", 2);
  const s = solo(x, z), bom = def.gosta.includes(s);
  const bio = def.nativa && G.esferaAtiva === "biosfera" ? def.c * 30000 : 0;
  const v = { c: it.planta, t: agora() + (bom ? 0 : def.c * 30000) - bio }; W.p.set(k, v); mundoSet(`p/${k}`, v); sujarBloco(x, y, z); tirar(id); som("colocar");
  if (bom) G.cont.soloBom = (G.cont.soloBom || 0) + 1;
  aviso(`${def.n} plantado em ${NOMES.solo[s] || "solo"}. ${bom ? "Esse solo é bom para ela!" : "Esse solo não é o preferido: vai demorar mais."}${def.dica ? " " + def.dica : ""}`, bom ? "bom" : "", 3.5);
  VIVO.plantou(it.planta, x, z); trocouItem();
}
function colher(h) {
  const def = PLANTAS[h.planta.c], k = `${h.x},${h.y},${h.z}`;
  if (def.nativa) return aviso("Árvore nativa: deixe crescer e proteger a bacia.", "bom", 2);
  const ind = VIVO.T.ind, mult = ind.solo >= 60 ? 1 : ind.solo >= 40 ? 0.75 : 0.5;
  const [item, n] = def.colhe, qt = Math.max(1, Math.round(n * mult));
  for (let i = 0; i < Math.min(qt, 5); i++) setTimeout(() => voar(item, h, onde(h.x, h.z)), i * 90);
  if (qt > 5) dar(item, qt - 5, onde(h.x, h.z)); G.cont.colheu = (G.cont.colheu || 0) + qt;
  if (def.extra && Math.random() < 0.7) dar(def.extra[0], def.extra[1]);
  if (def.arvore) { const v = { ...h.planta, t: agora() - def.c * 30000 }; W.p.set(k, v); mundoSet(`p/${k}`, v); } else { W.p.delete(k); mundoSet(`p/${k}`, null); }
  sujarBloco(h.x, h.y, h.z); som("pegar"); aviso(`Colheu ${qt} ${ITENS[item].n.toLowerCase()}${mult < 1 ? " (o solo cansado rendeu menos)" : ""}.`, "bom", 2);
}
function comer(id) {
  const it = ITENS[id]; if (G.vida.energia > 97 && !it.agua) return aviso("Você está satisfeito.", "", 2);
  tirar(id); G.vida.energia = Math.min(100, G.vida.energia + it.e); if (it.agua) G.vida.agua = Math.min(100, G.vida.agua + it.agua); som("comer"); G.cont.comeuIds = G.cont.comeuIds || {}; G.cont.comeuIds[id] = 1;
  G.cont.comeu = [...(G.cont.comeu || []).slice(-5), it.g]; const grupos = new Set(G.cont.comeu.slice(-4));
  if (grupos.size >= 3) { G.vida.animo = Math.min(100, G.vida.animo + 12); aviso(`Prato colorido! Você comeu ${grupos.size} grupos diferentes e o ânimo subiu.`, "bom", 3); G.flags.prato = 1; }
  else aviso(`Você comeu ${it.n.toLowerCase()}.`, "", 1.5); trocouItem();
}
// a água muda de trecho para trecho (simulação com o uso da terra do Atlas): limpa, turva ou poluída
function beber(doRio, filtrada = false, ha = null) {
  let q;
  if (doRio) { const h = ha || raioAgua(); q = h ? DES.qualidadeAgua(h.x, h.z, VIVO.T.ind.agua) : { q: 50, rot: "turva", motivo: "" }; if (h) DES.viuAgua(h.x, h.z, q); }
  else { tirar("agua"); dar("balde"); trocouItem(); q = { q: G.baldeQ ?? 50, rot: (G.baldeQ ?? 50) >= 70 ? "limpa" : (G.baldeQ ?? 50) >= 45 ? "turva" : "poluída", motivo: "água do balde, sem ferver" }; }
  if (filtrada || q.q >= 70 || G.esferaAtiva === "hidrosfera") { G.vida.agua = Math.min(100, G.vida.agua + 35); som("agua"); return aviso(G.esferaAtiva === "hidrosfera" && q.q < 70 ? "A Hidrosfera limpou a água para você. Que delícia!" : "Água limpa. Que delícia!", "bom", 2); }
  if (q.q >= 45) { G.vida.agua = Math.min(100, G.vida.agua + 25); G.vida.energia -= 6; DES.ferir(2, "água turva"); return aviso(`Água <b>turva</b> (${q.motivo}): a barriga doeu. Ferva na fogueira ou use o filtro de barro.`, "alerta", 5); }
  G.vida.agua = Math.min(100, G.vida.agua + 20); G.vida.energia -= 12; DES.ferir(4, "água poluída"); aviso(`Água <b>poluída</b> (${q.motivo}). Nunca beba sem tratar! Recolha o lixo e plante mata ciliar para recuperar o rio.`, "alerta", 6);
}
export function beberDoRio() { beber(true); }

// ---------------- câmera ----------------
let distCam = 4;
addEventListener("keydown", e => { if (e.code === "Equal" || e.code === "NumpadAdd") distCam = Math.max(2, distCam - 0.6); if (e.code === "Minus" || e.code === "NumpadSubtract") distCam = Math.min(9, distCam + 0.6); });
// câmera da tela do personagem: arrastar gira e sobe/desce, roda do mouse ou pinça aproxima
G.persoCam = { ang: 0, dist: 3.3, alt: 0.55 };
{ const toques = new Map(); let pin = 0; const ativo = () => !$("#perso").hidden;
  const zoom = f => { G.persoCam.dist = Math.max(1.4, Math.min(6.5, G.persoCam.dist * f)); };
  cv.addEventListener("pointerdown", e => { if (!ativo()) return; toques.set(e.pointerId, [e.clientX, e.clientY]); if (toques.size === 2) { const [a, b] = [...toques.values()]; pin = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
  addEventListener("pointermove", e => { if (!ativo() || !toques.has(e.pointerId)) return; const [x0, y0] = toques.get(e.pointerId); toques.set(e.pointerId, [e.clientX, e.clientY]);
    if (toques.size >= 2) { const [a, b] = [...toques.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pin) zoom(pin / d); pin = d; return; }
    G.persoCam.ang -= (e.clientX - x0) * 0.012; G.persoCam.alt = Math.max(-0.6, Math.min(2.2, G.persoCam.alt + (e.clientY - y0) * 0.008)); });
  const solta = e => { toques.delete(e.pointerId); pin = 0; }; addEventListener("pointerup", solta); addEventListener("pointercancel", solta);
  cv.addEventListener("wheel", e => { if (!ativo()) return; e.preventDefault(); zoom(e.deltaY > 0 ? 1.12 : 1 / 1.12); }, { passive: false });
  const bt = (id, f) => { const b = $(id); if (b) b.onclick = f; };
  bt("#p-esq", () => G.persoCam.ang -= 0.6); bt("#p-dir", () => G.persoCam.ang += 0.6); bt("#p-mais", () => zoom(1 / 1.25)); bt("#p-menos", () => zoom(1.25)); }
function camera() {
  const e = G.eu, olho = new THREE.Vector3(e.x, e.y + OLHO, e.z);
  if (G.jogando && cameraOnibus(R.cam)) { G.boneco.visible = false; return; }
  if (!$("#perso").hidden) { const PC = G.persoCam, r = G.boneco.rotation.y + PC.ang, fx = Math.sin(r), fz = Math.cos(r), rx = Math.cos(r), rz = -Math.sin(r), lado = PC.dist * 0.33;
    R.cam.position.set(e.x + fx * PC.dist + rx * lado, e.y + 0.95 + PC.alt, e.z + fz * PC.dist + rz * lado); R.cam.lookAt(e.x + rx * lado, e.y + 0.95, e.z + rz * lado); G.boneco.visible = true; return; }
  if (!G.jogando) { const t = performance.now() / 1000 * 0.05; R.cam.position.set(e.x + Math.cos(t) * 14, e.y + 7, e.z + Math.sin(t) * 14); R.cam.lookAt(e.x, e.y + 1, e.z); G.boneco.visible = true; return; }
  const dir = new THREE.Vector3(-Math.sin(e.yaw) * Math.cos(e.pitch), Math.sin(e.pitch), -Math.cos(e.yaw) * Math.cos(e.pitch));
  // campo de visão como nos jogos de blocos: abre um pouco ao correr, fecha no binóculo
  const fov = G.binoculo ? 24 : e.correndo ? 78 : 70; if (Math.abs(R.cam.fov - fov) > 0.1) { R.cam.fov += (fov - R.cam.fov) * 0.2; R.cam.updateProjectionMatrix(); }
  const agacha = agachado || tecla.ControlLeft || tecla.ControlRight; if (agacha) olho.y -= 0.25;
  if (!G.cam3) { const b = e.noChao ? MAO.bob : 0, v = Math.min(1, (e.velH || 0) / 4); olho.y += -Math.abs(Math.cos(b)) * 0.06 * v; olho.x += Math.cos(e.yaw) * Math.sin(b) * 0.04 * v; olho.z -= Math.sin(e.yaw) * Math.sin(b) * 0.04 * v;
    R.cam.position.copy(olho); R.cam.lookAt(olho.clone().add(dir)); G.boneco.visible = false; return; }
  G.boneco.visible = true;
  const sinal = G.camModo === 2 ? -1 : 1;
  let d = distCam; for (let s = 0.4; s <= distCam; s += 0.2) { const p = olho.clone().addScaledVector(dir, -s * sinal); if (altCelula(Math.floor(p.x), Math.floor(p.y), Math.floor(p.z))) { d = s - 0.25; break; } }
  R.cam.position.copy(olho).addScaledVector(dir, -d * sinal); R.cam.lookAt(sinal > 0 ? olho.clone().addScaledVector(dir, 4) : olho);
}

// ---------------- quadro ----------------
let tAnt = performance.now(), tPos = 0, tSalva = 0, tUI = 0, tArv = 0;
const ARV_BLOCO = { frutas_goiaba: ["goiabeira", "Goiabeira"], frutas_pitanga: ["pitanga", "Pitangueira"], cacho_banana: ["bananeira", "Bananeira"], jabuticabas: ["jabuticaba", "Jabuticabeira"], folhas_ipe: ["ipe", "Ipê-amarelo"], tronco_embauba: ["embauba", "Embaúba"], folhas_embauba: ["embauba", "Embaúba"], folhas_pitanga: ["pitanga", "Pitangueira"], tronco_jabuticaba: ["jabuticaba", "Jabuticabeira"], folhas_goiaba: ["goiabeira", "Goiabeira"], folhas_banana: ["bananeira", "Bananeira"], folhas_sapucaia: ["sapucaia", "Sapucaia"], tronco_euc: ["eucalipto", "Eucalipto"], folhas_euc: ["eucalipto", "Eucalipto"] };
// alvos das missões (a bússola aponta para eles)
const maisPertoDe = l => { let b = null, bd = 1e18; for (const [x, z] of l) { const d = (x - G.eu.x) ** 2 + (z - G.eu.z) ** 2; if (d < bd) { bd = d; b = [x, z]; } } return b; };
const ctxMissoes = {
  get T() { return VIVO.T; },
  minhaPlaca: () => G.residencia ? NPC.placaDaLoc(G.residencia) : null,
  npcPerto: () => NPC.npcMaisPerto(), npc: id => NPC.posNpc(id),
  pontoOnibus: () => NPC.pontoOnibusPerto(),
  loc: n => { const l = M.D.locs.find(q => q.n === n); return l ? [l.x * S, l.y * S] : null; },
  patr: re => { const p = M.pat.find(q => re.test(q.nome)); return p ? [p.x, p.z] : null; },
  patrPerto: () => maisPertoDe(M.pat.filter(p => !G.desc.pat[p.id]).map(p => [p.x, p.z])),
  placaPerto: () => maisPertoDe(VIVO.placas().filter(p => !G.desc.placa[p.titulo]).map(p => [p.X, p.Z])),
  rioPerto: () => { const l = []; for (const r of M.D.rios) for (let i = 0; i < r.p.length; i += 8) l.push([r.p[i][0] * S, r.p[i][1] * S]); for (const a of M.D.afluentes) l.push([a.foz[0] * S, a.foz[1] * S]); return maisPertoDe(l); },
  nascentePerto: () => maisPertoDe(M.D.nascentes.map(([x, y]) => [x * S, y * S])),
  nascentePlaca: () => maisPertoDe(M.D.afluentes.filter(a => a.nasc).map(a => [a.nasc[0] * S + 3, a.nasc[1] * S + 3])),
  casa: () => G.casa ? [G.casa[0], G.casa[2]] : null, roca: () => G.roca ? [G.roca[0], G.roca[1]] : (G.casa ? [G.casa[0] + 4, G.casa[2] + 3] : null),
  feiraPerto: () => maisPertoDe(VIVO.pontosFeira().map(f => [f.X, f.Z])),
  lixoPerto: () => DES.pertos.lixo(), armadilhaPerto: () => DES.pertos.armadilha(), mosquitoPerto: () => DES.pertos.foco(),
};
const errosVistos = {}; const seguro = (n, f) => { try { f(); } catch (e) { if (!errosVistos[n]) { errosVistos[n] = 1; console.warn("erro em " + n, e); } } };
function quadro(t) {
  requestAnimationFrame(quadro);
  const dt = Math.min(0.05, (t - tAnt) / 1000); tAnt = t; R.uni.tempo.value = t / 1000;
  const e = G.eu;
  // renascer em casa: procura um lugar livre ao lado da cama ou dentro de casa (nunca em cima do telhado)
  if (G.jogando && G.renascer) { const [px, py, pz] = G.renascer; G.renascer = null; let achou = null;
    busca: for (let r = 0; r <= 4; r++) for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) { if (Math.max(Math.abs(a), Math.abs(b)) !== r) continue;
      for (let dy = -1; dy <= 2; dy++) { const x = px + a, z = pz + b, y = Math.floor(py) + dy; if (!colide(x, y, z) && colide(x, y - 0.2, z)) { achou = [x, y, z]; break busca; } } }
    if (achou) { e.x = achou[0]; e.y = achou[1]; e.z = achou[2]; e.vy = 0; e.pico = null; }
    else if (G.inicio) { e.x = G.inicio[0]; e.z = G.inicio[2]; G.reposicionar = true; } }
  if (G.jogando && G.reposicionar) { e.pico = null; e.vy = 0; if (prontoEm(e.x, e.z)) { G.reposicionar = false; let y = chao(e.x, e.z), k = 0; while (colide(e.x, y, e.z) && k++ < 60) y++; e.y = y; } }
  passoPausa();
  if (G.jogando && !G.pausa && !emPausa() && prontoEm(e.x, e.z)) {
    if (dirigindo()) { let fx = 0, fz = 0; if (!UI.aberto()) { if (tecla.KeyW || tecla.ArrowUp) fz += 1; if (tecla.KeyS || tecla.ArrowDown) fz -= 1; if (tecla.KeyA || tecla.ArrowLeft) fx -= 1; if (tecla.KeyD || tecla.ArrowRight) fx += 1; fx += joy.x; fz -= joy.y; }
      passoOnibus(dt, { fx: Math.max(-1, Math.min(1, fx)), fz: Math.max(-1, Math.min(1, fz)), freio: !!tecla.Space }, solidoOnibus); }
    else mover(dt);
    try { verdinhoNoPonto(dt); } catch (er) { }
    alvo = UI.aberto() ? null : mira();
    if (alvo) { contorno.visible = true; contorno.position.set(alvo.x + 0.5, alvo.y + 0.5, alvo.z + 0.5); } else contorno.visible = false;
    if (quebrando && alvo && !UI.aberto()) {
      const k = `${alvo.x},${alvo.y},${alvo.z}`; if (k !== progK) { progK = k; prog = 0; }
      const tq = alvo.obj || alvo.planta ? 0.35 : tempoQuebra(alvo.nome, itemSel());
      prog += dt / tq; MAO.golpe = Math.max(MAO.golpe, 0.6); G.eu.agir = Math.max(G.eu.agir, 0.6);
      racha.visible = !alvo.obj && !alvo.planta; racha.position.copy(contorno.position); rachaEstagio(Math.min(3, Math.floor(prog * 4)));
      if (prog >= 1) { quebrarJa(alvo); prog = 0; progK = ""; }
    } else { prog = 0; progK = ""; racha.visible = false; }
    // cada parte do jogo roda protegida: um erro numa delas não pode congelar a tela
    seguro("vivo", () => VIVO.passo(dt, t / 1000)); seguro("desafios", () => DES.passoDesafios(dt, t / 1000, VIVO.T)); seguro("npcs", () => NPC.passoNpcs(dt, t / 1000));
    seguro("missoes", () => MIS.avaliar(dt, ctxMissoes)); seguro("obra", () => passoObra(dt)); seguro("som", () => passoAmbiente(dt)); seguro("turma", () => passoTurma(dt));
    if (alvo && alvo.nome && t - tArv > 400) { tArv = t; const a = ARV_BLOCO[alvo.nome]; if (a) registrar("a:" + a[0], a[1]); }
    if (t - tPos > 160 && G.rede) { tPos = t; G.rede.set(`${G.base}/pos/${G.rede.k}`, { x: Math.round(e.x * 100) / 100, y: Math.round(e.y * 100) / 100, z: Math.round(e.z * 100) / 100, r: Math.round(((e.yaw + Math.PI) % 6.283) * 100) / 100, v: Math.round((e.velH || 0) * 10) / 10, i: itemSel() || "", a: e.agir > 0.3 ? 1 : 0, ...(dirigindo() ? { b: 1, br: Math.round(posOnibus().yaw * 100) / 100 } : {}) }); }
    if (t - tSalva > 10000) { tSalva = t; salvarEu(); }
    if (t - tUI > 250) { tUI = t; UI.hud(); }
  } else if (!G.jogando) VIVO.passoMenu(dt, t / 1000);
  animarVoo(dt);
  e.agir = Math.max(0, e.agir - dt * 3.5);
  G.boneco.position.set(e.x, e.y, e.z); G.boneco.rotation.y = e.yaw + Math.PI;
  animarAvatar(G.boneco, t / 1000, e.velH || 0, e.agir, e.nadando);
  UI.animarOutros(dt, t / 1000);
  atualizarChunks(e.x, e.z, agora(), G.jogando ? 2 : 4);
  camera();
  R.ceu.position.copy(R.cam.position);
  animarChamas(t / 1000);
  R.renderer.autoClear = true; R.renderer.render(R.cena, R.cam);
  UI.minimapa();
  if (G.jogando && !G.cam3 && !G.binoculo && !dirigindo()) {   // mão e item em primeira pessoa
    MAO.golpe = Math.max(0, MAO.golpe - dt * 4); MAO.bob += dt * (e.velH || 0) * 1.6;
    const s = Math.sin(MAO.golpe * Math.PI);
    MAO.g.position.set(Math.sin(MAO.bob) * 0.025, -Math.abs(Math.cos(MAO.bob)) * 0.025 - s * 0.12, 0); MAO.g.rotation.set(-s * 0.9, s * 0.3, 0);
    MAO.cam.aspect = R.cam.aspect; MAO.cam.updateProjectionMatrix();
    MAO.cena.children[0].intensity = 0.9 + R.luz.r * 1.4;
    R.renderer.autoClear = false; R.renderer.clearDepth(); R.renderer.render(MAO.cena, MAO.cam);
  }
}
addEventListener("pagehide", salvarEu);
addEventListener("visibilitychange", () => { if (document.hidden) salvarEu(); });
iniciar().catch(err => { console.error(err); $("#carga-txt").textContent = "Não foi possível abrir o jogo: " + err.message; });
export { agora, CEL };
