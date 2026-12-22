// ===== CORRE, LONTRILHA! · JOGO =====
import * as M from "./mundo.js";
import * as SOM from "./som.js";
import * as RK from "./ranking.js?v=2";
const { THREE, FAIXAS } = M;
const $ = id => document.getElementById(id);
const PRM = new URLSearchParams(location.search), TESTE = PRM.has("teste");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rnd = (a, b) => a + Math.random() * (b - a), pega = a => a[Math.floor(Math.random() * a.length)];

/* ================================================================= SALVO */
const PADRAO_SAVE = { goiabas: 0, recorde: 0, mult: 1, conjunto: 0, prog: {}, boias: 1, nivel: { botas: 0, cesto: 0, dobro: 0, nuvem: 0 }, fichas: [], palavra: { dia: "", letras: 0, feita: false }, nome: "", turma: "", partidas: 0, introVista: false, melhorSemana: { semana: "", pontos: 0 } };
// com login ("Quem está jogando?"), cada jogador tem o seu progresso; o primeiro jogador do aparelho herda o que já estava salvo
const SESS = (() => { try { return JSON.parse(sessionStorage.getItem("atlas_jogador") || "null"); } catch { return null; } })();
const SAVE = "corre_save" + (SESS ? "_" + SESS.id : "");
let SV = (() => { try { return { ...PADRAO_SAVE, ...JSON.parse(localStorage.getItem(SAVE) || localStorage.getItem("corre_save") || "{}") }; } catch { return { ...PADRAO_SAVE }; } })();
SV.nivel = { ...PADRAO_SAVE.nivel, ...SV.nivel };
let PROG = null;   // progresso na conta do Atlas (o mesmo em qualquer aparelho)
const salvar = () => { SV._t = Date.now(); try { localStorage.setItem(SAVE, JSON.stringify(SV)); } catch {} PROG && PROG.salvar(); };

/* ================================================================= CONTEÚDO */
const C = window.CORRE, TEMAS_ID = ["macacu", "rj", "brasil"];
const corHex = (c, p) => { const n = parseInt(String(c || "").replace("#", ""), 16); return isNaN(n) ? p : n; };
for (const t of TEMAS_ID) { const T = M.TEMAS[t], E = (C.temas || {})[t] || {}; if (E.nome) T.nome = E.nome; if (Array.isArray(E.ceu) && E.ceu.length === 3) T.ceu = E.ceu; T.chao = corHex(E.chao, T.chao); T.serra = corHex(E.serra, T.serra); }
const LETRA = { m: "macacu", r: "rj", b: "brasil" };
const FATOS = Object.entries(LETRA).flatMap(([l, t]) => ((C.fichas[t] || {}).lista || []).filter(f => f && f.t).map((f, i) => ({ id: l + i, t: f.t, p: f.p || "", g: C.fichas[t].nome || M.TEMAS[t].nome })));
const GRUPOS = TEMAS_ID.map(t => (C.fichas[t] || {}).nome || M.TEMAS[t].nome);
const PALAVRAS = (C.palavras || []).map(p => String(p).toUpperCase().normalize("NFD").replace(/[^A-Z]/g, "")).filter(p => p.length >= 3 && p.length <= 12);
if (!PALAVRAS.length) PALAVRAS.push("MACACU");
const hoje = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const palavraDia = () => { let h = 0; for (const c of hoje()) h = (h * 31 + c.charCodeAt(0)) >>> 0; return PALAVRAS[h % PALAVRAS.length]; };
if (SV.palavra.dia !== hoje() || SV.palavra.letras > palavraDia().length) { SV.palavra = { dia: hoje(), letras: 0, feita: false }; salvar(); }
const IT = C.itens, RT = C.ritmo, faixa2 = (a, p) => Array.isArray(a) && a.length === 2 ? rnd(+a[0], +a[1]) : p;
const listaPlacas = t => ((C.placas[t] || {}).lista || []).map(p => p.n).filter(Boolean);
// ---------- FASES: Papucaia → Japuíba → Sede → bairros do Rio → estados do Brasil ----------
const slug = t => String(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const ZONAS = [], ITENS_FASE = {};
(() => {
  const base = M.TEMAS.macacu, rj = M.TEMAS.rj, num = (c, p) => corHex(c, p);
  const MAC = { papucaia: { chao: 0x8cbf55, relevo: "serra", extras: ["soarinho"], itens: { plantacao: 30, goiabeira: 22, mata: 22, casa: 8, barraca: 4 }, parapente: true, marco: "festaGoiaba" },
    japuiba: { chao: 0x7fae4e, estrada: true, relevo: "serra", extras: [], itens: { casa: 45, mata: 22, bananeira: 8 }, carros: true, marco: "igreja" },
    cachoeiras: { chao: 0x6a9a3f, chao2: 0x5f8f3a, relevo: "proxima", extras: [], itens: { mata: 42, casa: 26, bananeira: 10, coreto: 1.5 }, carros: true, marco: "galpao" },
    bocadomato: { chao: 0x5f8f3a, chao2: 0x557f34, relevo: "proxima", extras: [], itens: { floresta: 55, mata: 25, bananeira: 6 }, cachoeiras: true, pedras: 3 } };
  let ini = 0; const fases = ((C.macacu || {}).fases || []).filter(f => f && f.id);
  fases.forEach((f, i) => { const fim = i === fases.length - 1 ? RT.distRJ : Math.min(+f.ate || 0, RT.distRJ); if (fim <= ini) return; const X = MAC[f.id] || MAC.cachoeiras;
    M.TEMAS[f.id] = { ...base, ...X, chao: X.chao, chao2: X.chao2 || base.chao2, rio: true, grupo: "macacu", nome: f.nome || f.id, estacao: f.estacao };
    ZONAS.push({ id: f.id, ini, fim, grupo: "macacu", nome: f.nome || f.id }); ini = fim; });
  if (!ZONAS.length) { M.TEMAS.macacu.grupo = "macacu"; ZONAS.push({ id: "macacu", ini: 0, fim: RT.distRJ, grupo: "macacu", nome: base.nome }); }
  const TIPOS_RJ = { centro: { itens: { predio: 70, palmeira: 15 }, alto: true }, arcos: { itens: { casario: 25, predio: 30, palmeira: 15 }, marco: "arcos" }, bonde: { itens: { casario: 40, mata: 30 }, marco: "bonde", relevo: "morros" },
    palacio: { itens: { mata: 45, palmeira: 20 }, marco: "palacio" }, estadio: { itens: { predio: 35, palmeira: 20 }, marco: "estadio" }, floresta: { itens: { floresta: 70 }, relevo: "serra" },
    palmeiras: { itens: { palmeiraImperial: 60, mata: 20 } }, enseada: { itens: { predio: 45, palmeira: 20 }, mar: true, extras: ["rio", "paoPerto"] },
    praia: { itens: { predio: 60, palmeira: 15 }, mar: true, calcadao: true, guardaSol: true }, praia2: { itens: { predio: 55, palmeira: 15 }, mar: true, calcadao: true, guardaSol: true, extras: ["rio", "doisIrmaos"] },
    viaduto: { itens: { casa: 40, casario: 20, palmeira: 10 }, marco: "viaduto" } };
  const bairros = ((C.placas.rj || {}).lista || []).filter(b => b && b.n), tamRJ = (RT.distBrasil - RT.distRJ) / Math.max(1, bairros.length);
  if (!bairros.length) { M.TEMAS.rj.grupo = "rj"; ZONAS.push({ id: "rj", ini: RT.distRJ, fim: RT.distBrasil, grupo: "rj", nome: rj.nome }); }
  bairros.forEach((b, i) => { const id = "rj-" + slug(b.n), X = TIPOS_RJ[b.marco] || TIPOS_RJ.centro;
    M.TEMAS[id] = { ...rj, calcadao: !X.mar, ...X, extras: X.extras || ["rio"], relevo: X.relevo || "morros", grupo: "rj", nome: b.n, sub: (C.placas.rj || {}).sub || rj.nome };
    ZONAS.push({ id, ini: RT.distRJ + i * tamRJ, fim: RT.distRJ + (i + 1) * tamRJ, grupo: "rj", nome: b.n }); });
  const VEG = { mata: { mata: 50 }, cerrado: { cerrado: 55 }, palmeira: { palmeira: 45, mata: 10 }, cacto: { cacto: 35, palmeira: 10 }, buriti: { buriti: 35, cerrado: 10 }, floresta: { floresta: 70 }, araucaria: { araucaria: 45, mata: 15 }, campo: { campo: 35, mata: 4 } };
  const EXTRA = { cafezal: { plantacao: 30, corPlant: 0x2f6b34 }, casario: { casario: 25 }, ponte: { casario: 12 }, dunas: { duna: 30 }, lencois: { duna: 30, lagoa: 25, branco: true }, rio: { mar: true }, soja: { plantacao: 35, corPlant: 0x9cbf3a }, pantanal: { alagado: true, tuiuiu: 12 }, enxaimel: { enxaimel: 20 }, pampa: {}, cidade: { predio: 45 } };
  const est = ((C.brasil || {}).estados || []).filter(e => e && e.id), cada = Math.max(200, +(C.brasil || {}).cada || 650);
  est.forEach((e, i) => { const id = "br-" + e.id, X = EXTRA[e.extra] || {}, itens = { ...(VEG[e.vegetacao] || VEG.mata) };
    for (const k of ["plantacao", "casario", "duna", "lagoa", "tuiuiu", "enxaimel", "predio"]) if (X[k]) itens[k] = X[k];
    M.TEMAS[id] = { ...M.TEMAS.brasil, ceu: Array.isArray(e.ceu) && e.ceu.length === 3 ? e.ceu : M.TEMAS.brasil.ceu, chao: num(e.chao, 0x9cbf58), chao2: num(e.chao, 0x9cbf58), serra: num(e.serra, 0x7f8f5a), nevoa: new THREE.Color(Array.isArray(e.ceu) ? e.ceu[2] : "#f3dcb3").getHex(),
      leito: X.branco ? 0xd9cfb8 : 0x8a6e52, relevo: e.relevo || "serra", extras: [], itens, corPlant: X.corPlant, mar: !!X.mar, alagado: !!X.alagado, marco: e.marco || (e.extra === "ponte" ? "ponte" : ""), grupo: "brasil", nome: e.nome, cidades: e.cidades || [] };
    ZONAS.push({ id, ini: RT.distBrasil + i * cada, fim: RT.distBrasil + (i + 1) * cada, grupo: "brasil", nome: e.nome }); });
  if (!est.length) { M.TEMAS.brasil.grupo = "brasil"; ZONAS.push({ id: "brasil", ini: RT.distBrasil, fim: RT.distBrasil + 1e9, grupo: "brasil", nome: M.TEMAS.brasil.nome }); }
})();
const grupo = t => (M.TEMAS[t] || {}).grupo || t;
function zonaDa(d) {
  const ultimo = ZONAS[ZONAS.length - 1], br = ZONAS.filter(z => z.grupo === "brasil");
  if (d >= ultimo.fim && br.length) { const ini = br[0].ini, tot = ultimo.fim - ini; d = ini + ((d - ini) % tot); }
  for (const z of ZONAS) if (d < z.fim) return z; return ultimo;
}
// missões em conjuntos de 3: completar o conjunto aumenta o multiplicador
const TIPOS_M = {
  goiabas: { t: n => `Pegue ${n} goiabas`, base: 60 }, goiabasC: { t: n => `Pegue ${n} goiabas numa corrida`, base: 80, corrida: true },
  pulos: { t: n => `Pule ${n} vezes`, base: 10 }, rolos: { t: n => `Role ${n} vezes`, base: 10 }, desvios: { t: n => `Mude de faixa ${n} vezes`, base: 30 },
  dist: { t: n => `Corra ${n} m numa corrida`, base: 600, corrida: true }, pontos: { t: n => `Faça ${n} pontos numa corrida`, base: 2500, corrida: true },
  placas: { t: n => `Passe por ${n} localidades`, base: 3 }, vagoes: { t: n => `Corra em cima de ${n} vagões`, base: 4 }, poderes: { t: n => `Pegue ${n} itens especiais`, base: 2 },
  fichas: { t: n => `Pegue ${n} fichas do Atlas`, base: 1 }, voo: { t: n => `Voe ${n} vez${n > 1 ? "es" : ""} na nuvem`, base: 1 }
};
const ORDEM_M = [["goiabas", "pulos", "rolos"], ["dist", "poderes", "placas"], ["goiabasC", "vagoes", "desvios"], ["fichas", "pontos", "voo"], ["goiabas", "placas", "rolos"], ["dist", "vagoes", "pulos"], ["pontos", "poderes", "fichas"], ["goiabasC", "desvios", "voo"]];
function missoesAtuais() { const c = SV.conjunto, lista = ORDEM_M[c % ORDEM_M.length], f = 1 + Math.floor(c / ORDEM_M.length) * 0.8 + (c % ORDEM_M.length) * 0.25; return lista.map(k => ({ k, n: Math.round(TIPOS_M[k].base * f / (TIPOS_M[k].base >= 100 ? 10 : 1)) * (TIPOS_M[k].base >= 100 ? 10 : 1), corrida: !!TIPOS_M[k].corrida })); }
const PODERES = { botas: { nome: "Botas de trilha", txt: "Pulos bem mais altos", cor: "#d6452f" }, cesto: { nome: "Cesto de goiabas", txt: "Puxa as goiabas para você", cor: "#b98b4a" }, dobro: { nome: "Estrela do Atlas", txt: "Pontos em dobro", cor: "#e7a90f" }, nuvem: { nome: "Nuvem voadora", txt: "Uma nuvem te leva pelos ares", cor: "#5aa9e6" } };
const duracao = p => (+IT.duracao[p] || 8) + SV.nivel[p] * (+IT.porNivel || 0);

/* ================================================================= CENA */
const canvas = $("cena");
const cel = matchMedia("(pointer:coarse)").matches;
const R = new THREE.WebGLRenderer({ canvas, antialias: !cel, powerPreference: "high-performance", preserveDrawingBuffer: TESTE });
R.setPixelRatio(Math.min(devicePixelRatio, cel ? 1.6 : 2)); R.outputColorSpace = THREE.SRGBColorSpace;
const cena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(60, 1, 0.1, 700);
const hemi = new THREE.HemisphereLight(0xfff6e6, 0x6b8a4e, 1.25); cena.add(hemi);
const sol = new THREE.DirectionalLight(0xfff0d0, 1.9); sol.position.set(-6, 12, 4); cena.add(sol);
let tema = "macacu", ceuAtual = null; const serras = {};
function aplicarTema(t) {
  tema = t; const T = M.TEMAS[t]; cena.background = M.ceuTex(T.ceu); cena.fog = cena.fog || new THREE.Fog(T.nevoa, 50, 150); cena.fog.color.set(T.nevoa);
  if (ceuAtual) cena.remove(ceuAtual); ceuAtual = serras[t] || (serras[t] = M.serraFase(T.serra, T.relevo || (t === "rj" ? "morros" : "serra"), T.extras || (t === "rj" ? ["rio"] : []))); cena.add(ceuAtual);
}
function ajustar() {
  const h = innerHeight, w = Math.min(innerWidth, Math.round(h * 0.5625)); document.documentElement.style.setProperty("--larg", w + "px");
  R.setSize(w, h, false); cam.aspect = w / h; cam.fov = 68; cam.updateProjectionMatrix();
  const deitado = cel && innerWidth > innerHeight; $("girar").hidden = !deitado; if (deitado && estado === "correndo") pausar();
}
addEventListener("resize", ajustar);
canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); if (estado === "correndo") pausar(); });
canvas.addEventListener("webglcontextrestored", () => { ajustar(); });

/* ================================================================= LONTRILHA (sprites) */
const ANIMS = ["correr", "pular", "rolar", "desviar", "susto", "alcancada", "comemorar"];
const SPR = { meta: {}, tex: {}, mesh: null, sombra: null, anim: "susto", t: 0, espelho: false };
const ALTURA = 1.85; // altura da Lontrilha em pé (unidades do mundo)
async function carregarSprites(prog) {
  const ld = new THREE.TextureLoader(); let n = 0;
  await Promise.all(ANIMS.map(async a => {
    const meta = await (await fetch(`img/lontrilha_${a}.json?v=1`)).json();
    const tex = await ld.loadAsync(`img/lontrilha_${a}.webp?v=1`); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    SPR.meta[a] = meta; SPR.tex[a] = tex; prog(++n / ANIMS.length);
  }));
  SPR.mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.35, depthWrite: true }));
  SPR.mesh.renderOrder = 5; cena.add(SPR.mesh);
  SPR.sombra = new THREE.Mesh(new THREE.CircleGeometry(0.55, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.28, depthWrite: false }));
  SPR.sombra.rotation.x = -Math.PI / 2; cena.add(SPR.sombra);
}
function quadroSprite(anim, f, x, y, z) {
  const meta = SPR.meta[anim]; if (!meta) return; const q = meta.q, i = Math.max(0, Math.min(q.length - 1, Math.floor(f))), [qx, qy, qw, qh] = q[i];
  const tex = SPR.tex[anim], W = tex.image.width, H = tex.image.height, m = SPR.mesh;
  if (m.material.map !== tex) { m.material.map = tex; m.material.needsUpdate = true; }
  tex.repeat.set(qw / W, qh / H); tex.offset.set(qx / W, 1 - (qy + qh) / H);
  const k = ALTURA / meta.altura, esp = SPR.espelho ? -1 : 1;
  m.scale.set(qw * k * esp, qh * k, 1);
  m.position.set(x + (qw / 2 - meta.ax) * k * esp, y + qh * k / 2 - 0.02, z);
}

/* ================================================================= PISTA E OBJETOS */
const blocos = [], obst = [], cenario = [], coletas = [], cachoeiras = [];
let zBloco = 20, zGerado = -30, zCenario = 0, proxPoder = 380, proxFicha = 700, proxLetra = 300, proxPlaca = 250, proxCachoeira = 120, proxEstacao = 900;
const goiabaGeo = M.goiabaGeo(), folhaGeo = M.folhaGeo(), goiabaMat = M.goiabaMat(), folhaMat = M.mat(0x3f8a3a);
const MAXG = 420, gInst = new THREE.InstancedMesh(goiabaGeo, goiabaMat, MAXG), fInst = new THREE.InstancedMesh(folhaGeo, folhaMat, MAXG);
gInst.frustumCulled = fInst.frustumCulled = false; cena.add(gInst, fInst);
const goiabas = []; // {x,y,z,viva,voando}
let D0 = 0; // distância de partida (a prévia do editor pode começar no Rio ou no Brasil)
function limparMundo() {
  for (const arr of [blocos, obst, cenario, coletas, cachoeiras]) { for (const o of arr) cena.remove(o.mesh || o); arr.length = 0; }
  goiabas.length = 0; trensZona.length = 0; trilhosTrem.length = 0; fimLinha = Infinity; zBloco = 120 - D0; zGerado = -40 - D0; zCenario = 110 - D0; proxPoder = D0 + 380; proxFicha = D0 + 650; proxLetra = D0 + 260; proxPlaca = D0 + 220; proxCachoeira = D0 + 60; proxEstacao = D0 + 700;
  proxPainel = D0 + (PRV.painel != null ? 70 : 150); painelIdx = 0; zonaCen = null; usadosPainel.clear(); animados.length = 0; ocup.length = 0;
  aplicarTema(temaDaDistancia(D0)); P.locIdx = 0; filaLoc = listaPlacas("macacu").sort(() => Math.random() - 0.5);
}
let proxPainel = 150, painelIdx = 0, livre = null; const trensZona = [];
// opções da prévia do editor: ?previa=1&auto=1&inicio=2600&obst=ID&painel=N&imortal=1
const PRV = { on: PRM.has("previa"), auto: PRM.has("auto"), inicio: +PRM.get("inicio") || 0, obst: PRM.get("obst"), painel: PRM.has("painel") ? +PRM.get("painel") : null, imortal: PRM.has("imortal") };
let filaLoc = [];
function temaDaDistancia(d) { return zonaDa(d).id; }
function gerarBlocos(zAte) {
  while (zBloco > zAte) { const t = temaDaDistancia(-zBloco); const b = M.blocoFase(M.TEMAS[t]); b.position.z = zBloco; cena.add(b); blocos.push({ mesh: b, z: zBloco }); zBloco -= 20; }
}
// a faixa por onde passa um trem fica livre (nada parado no caminho dele), e as fileiras não se encostam
const trilhosTrem = []; let fimLinha = Infinity;
const extensao = o => o.len || o.comp || 0.5;
function noCaminhoDoTrem(faixa, z, comp) { return trilhosTrem.some(t => t.f === faixa && z + 1 >= t.b && z - comp - 1 <= t.a); }
// bloqueios que não dá para pular nem passar por baixo: só desviando (ônibus, vagão sem rampa)
const duro = o => !o.v && o.tipo !== "rampa" && (o.acao === "desviar" || o.tipo === "vagao") && !o.temRampa;
// faixas sem bloqueio entre z=b e z=a (com folga), contando também o encontro com trens vindo na contramão
function faixasLivres(a, b, ignorar, folga = 4) {
  return [0, 1, 2].filter(f => !obst.some(q => q !== ignorar && q.faixa === f && duro(q) && q.z + folga >= b && q.z - extensao(q) - folga <= a)
    && !trensZona.some(t => t.f === f && t.a + folga >= b && t.b - folga <= a));
}
function addObst(o, faixa, z, movel) {
  Object.assign(o, { faixa, z });
  if (!movel && noCaminhoDoTrem(faixa, z, extensao(o))) return o; // não entra no jogo
  // nunca fecha as três faixas ao mesmo tempo: sempre sobra um caminho
  if (!movel && duro(o) && !faixasLivres(z, z - extensao(o)).some(f => f !== faixa)) return o;
  o.mesh.position.set(FAIXAS[faixa], 0, z); cena.add(o.mesh); obst.push(o);
  if (!movel) fimLinha = Math.min(fimLinha, z - extensao(o));
  return o;
}
// velocidade que a Lontrilha terá ao chegar em cada distância, e o espaço mínimo entre duas fileiras:
// tempo de um pulo (0,6 s) + tempo para reagir de novo (0,4 s), mais uma folga
const velEm = d => RT.velInicial + (RT.velMax - RT.velInicial) * (1 - Math.exp(-d / Math.max(300, RT.aceleracao)));
// a folga diminui aos poucos com a distância: de 1,15 s no começo até 0,78 s (perto do limite humano: 0,6 s de pulo + reação)
const difEm = d => Math.max(0, Math.min(1, d / Math.max(1000, RT.dificuldadeAte)));
const espacoMin = d => Math.max(velEm(d), P.v || 0) * (1.15 - 0.37 * difEm(d)) + 2;
function linhaGoiabas(faixa, z0, n, alturaFn) { for (let i = 0; i < n; i++) { if (goiabas.length >= MAXG) return; const z = z0 - i * 1.6; goiabas.push({ x: FAIXAS[faixa], y: 0.75 + (alturaFn ? alturaFn(i, n) : 0), z, viva: true }); } }
function addColeta(tipo, faixa, z, extra = {}) {
  let mesh; if (tipo === "poder") mesh = M.iconePoder(extra.poder); else if (tipo === "ficha") mesh = M.fichaMesh(); else if (tipo === "letra") mesh = M.letraMesh(extra.letra); else if (tipo === "boia") mesh = M.iconePoder("boia");
  mesh.position.set(FAIXAS[faixa], 1.1 + (extra.y || 0), z); cena.add(mesh); coletas.push({ mesh, tipo, faixa, z, ...extra });
}
// padrões de obstáculos (cada fileira deixa pelo menos uma passagem)
const OBS = (C.obstaculos || []).filter(o => o && o.ativo !== false);
function catalogo(acao, t) { if (PRV.obst) return (C.obstaculos || []).filter(o => o && o.id === PRV.obst && o.acao === acao); return OBS.filter(o => o.acao === acao && (!o.temas || !o.temas.length || o.temas.includes(grupo(t)) || o.temas.includes(t)) && (+o.peso || 0) > 0); }
function sorteiaObs(l) { let tot = l.reduce((a, o) => a + (+o.peso || 1), 0), r = Math.random() * tot; for (const o of l) { r -= (+o.peso || 1); if (r <= 0) return o; } return l[l.length - 1]; }
function criaObs(def) { const o = !def ? M.cerca(tema) : def.modelo === "cerca" || def.modelo === "cavalete" ? M.cerca(tema, def.modelo) : def.modelo === "porteira" ? M.porteira() : M.obstaculoEditor(def); o.acao = def ? def.acao : "pular"; return o; }
function escolhePadrao(t, d) {
  const ok = { pular: catalogo("pular", t).length > 0, rolar: catalogo("rolar", t).length > 0, desviar: catalogo("desviar", t).length > 0, vagoes: true, trem: d > 250, misto: catalogo("pular", t).length > 0 && catalogo("rolar", t).length > 0 };
  if (PRV.obst) { const o = OBS.find(x => x.id === PRV.obst); if (o) return o.acao; }
  const dif = difEm(d), MULT = { pular: 1 - dif * 0.3, rolar: 1 - dif * 0.3, vagoes: 1, trem: 0.6 + dif * 1.2, misto: 0.7 + dif * 1.3, desviar: 0.8 + dif * 0.8 };
  const P_ = Object.entries(C.padroes || {}).filter(([k, w]) => ok[k] && +w > 0).map(([k, w]) => [k, +w * (MULT[k] || 1)]); if (!P_.length) return "vagoes";
  let r = Math.random() * P_.reduce((a, [, w]) => a + w, 0); for (const [k, w] of P_) { r -= w; if (r <= 0) return k; } return P_[0][0];
}
function gerarPadroes(zAte) {
  while (zGerado > zAte) {
    const esp = espacoMin(-zGerado); if (zGerado > fimLinha - esp) zGerado = fimLinha - esp; // começa depois do fim da fileira anterior, com espaço para pousar e reagir
    const d = -zGerado, dif = difEm(d), z = zGerado, t = temaDaDistancia(d);
    let usado = 22 - dif * 12;
    if (d < D0 + 60) { linhaGoiabas(1, z, 10); zGerado -= 24; continue; }
    const pad = escolhePadrao(t, d);
    if (pad === "pular") { // obstáculos para pular
      const fx = [0, 1, 2].filter(() => Math.random() < 0.55 + dif * 0.25); if (!fx.length) fx.push(Math.floor(Math.random() * 3)); if (fx.length === 3 && Math.random() < 0.3) fx.pop();
      for (const f of fx) { const o = addObst(criaObs(sorteiaObs(catalogo("pular", t))), f, z); linhaGoiabas(f, z + 3.2, 5, (i, n) => Math.sin(i / (n - 1) * Math.PI) * 2.0); }
      const livre = [0, 1, 2].find(f => !fx.includes(f)); if (livre != null) linhaGoiabas(livre, z + 4, 6);
    } else if (pad === "rolar") { // obstáculos para rolar por baixo
      const fx = [0, 1, 2].filter(() => Math.random() < 0.5 + dif * 0.3); if (!fx.length) fx.push(1);
      for (const f of fx) addObst(criaObs(sorteiaObs(catalogo("rolar", t))), f, z);
      linhaGoiabas(fx[0], z + 5, 4);
    } else if (pad === "desviar") { // bloqueios: trocar de faixa (ou subir, se der)
      const fs = [0, 1, 2].sort(() => Math.random() - 0.5), n = Math.random() < 0.3 + dif * 0.4 ? 2 : 1; let maior = 2;
      for (let i = 0; i < n; i++) { const o = addObst(criaObs(sorteiaObs(catalogo("desviar", t))), fs[i], z - (i ? rnd(0, 4) : 0)); maior = Math.max(maior, o.len || 2); }
      linhaGoiabas(fs[2], z + 2, 7); usado = Math.max(usado, maior + 12 - dif * 4);
    } else if (pad === "vagoes") { // vagões parados, um com rampa
      const len = Math.round(rnd(10, 18)), fs = [0, 1, 2].sort(() => Math.random() - 0.5), n = Math.random() < 0.35 + dif * 0.3 ? 2 : 1;
      for (let i = 0; i < n; i++) { const f = fs[i], zz = z - (i ? rnd(0, 6) : 0), comRampa = i === 0 && Math.random() < 0.6, vg = M.vagao(len, false); vg.temRampa = comRampa;
        const ok = addObst(vg, f, zz); if (!obst.includes(ok)) continue;
        if (comRampa) { const rp = addObst(M.rampa(5), f, zz + 5); rp.liga = true; linhaGoiabas(f, zz - 1, Math.floor(len / 1.6), () => 2.9); } }
      linhaGoiabas(fs[2], z + 2, 8);
      usado = len + 14 - dif * 4;
    } else if (pad === "trem") { // trem vindo na contramão
      // onde o trem encontra a Lontrilha: ali tem de sobrar uma faixa livre de bloqueios
      const v = 9 + dif * 8, len = Math.round(rnd(12, 20)), V = Math.max(RT.velInicial, P.v || RT.velInicial), z0 = z - 40, zm = z0 + v * Math.max(0, P.z - z0) / (V + v);
      const outro = trensZona.find(tz => tz.a <= zm + 12 && tz.b >= zm - len - 12);
      const f = outro ? outro.f : Math.floor(Math.random() * 3), livreF = [0, 1, 2].filter(x => x !== f)[Math.floor(Math.random() * 2)];
      const o = addObst(M.vagao(len, true), f, z0, true); o.v = v; trensZona.push({ a: zm + 14, b: zm - len - 24, f });
      const caminho = { f, a: zm + 25, b: z0 - len - 3 }; trilhosTrem.push(caminho);
      for (let k = obst.length - 1; k >= 0; k--) { const q = obst[k]; if (q === o || q.v || q.faixa !== f) continue; if (q.z + 1 >= caminho.b && q.z - extensao(q) - 1 <= caminho.a) { cena.remove(q.mesh); obst.splice(k, 1); } }
      // na faixa de fuga não fica nada no trecho do encontro (a estimativa varia com a velocidade, então a folga é grande)
      for (let k = obst.length - 1; k >= 0; k--) { const q = obst[k]; if (q === o || q.faixa !== livreF) continue; const qa = q.z + 2, qb = q.z - extensao(q) - 2;
        if (qa >= zm - len - 24 && qb <= zm + 18) { cena.remove(q.mesh); obst.splice(k, 1); } }
      linhaGoiabas(livreF, z + 2, 10);
      usado = 26;
    } else { // misto: pular + rolar + bloqueio
      const fs = [0, 1, 2].sort(() => Math.random() - 0.5);
      addObst(criaObs(sorteiaObs(catalogo("pular", t))), fs[0], z); addObst(criaObs(sorteiaObs(catalogo("rolar", t))), fs[1], z - 0.5);
      if (Math.random() < 0.5 + dif * 0.3) { const bl = catalogo("desviar", t); addObst(bl.length && Math.random() < 0.5 ? criaObs(sorteiaObs(bl)) : M.vagao(10, false), fs[2], z + 2); } else linhaGoiabas(fs[2], z + 4, 7);
    }
    // itens
    if (d > proxPoder) { proxPoder = d + faixa2(IT.poderCada, 560); const pd = pega(["botas", "cesto", "dobro", "nuvem", "botas", "cesto", "dobro"]); addColeta("poder", Math.floor(Math.random() * 3), z + 10, { poder: pd, y: 0.2 }); }
    if (FATOS.length && d > proxFicha) { proxFicha = d + faixa2(IT.fichaCada, 900); addColeta("ficha", Math.floor(Math.random() * 3), z + 12, { y: 0.4 }); }
    if (!SV.palavra.feita && !PRV.on && d > proxLetra) { proxLetra = d + faixa2(IT.letraCada, 490); const pal = palavraDia(); addColeta("letra", Math.floor(Math.random() * 3), z + 8, { letra: pal[SV.palavra.letras], y: 0.5 }); }
    if (d > 1200 && Math.random() < (+IT.chanceBoia || 0) / 100) addColeta("boia", Math.floor(Math.random() * 3), z + 9, { y: 0.2 });
    zGerado -= usado;
  }
}
function sorteioPeso(itens) { let tot = 0; for (const k in itens) tot += +itens[k] || 0; let r = Math.random() * Math.max(100, tot); for (const k in itens) { r -= +itens[k] || 0; if (r <= 0) return k; } return null; }
function itemCenario(k, T) {
  switch (k) {
    case "casa": return M.casa(); case "predio": return M.predio(); case "casario": return M.casario(3 + Math.floor(Math.random() * 3)); case "plantacao": return M.plantacao(T.corPlant || 0x4f9a3a);
    case "duna": return M.duna(T.leito === 0xd9cfb8 ? 0xfbf6ea : 0xf2e2b8); case "lagoa": return M.lagoa(); case "tuiuiu": return M.tuiuiu(); case "enxaimel": return M.enxaimel();
    case "palmeiraImperial": return M.palmeiraImperial(); case "barraca": return M.barracaGoiaba(); case "coreto": return M.coreto(); default: return M.arvoreFase(k);
  }
}
const animados = []; // parapentes e carros
function addCen(o, x, z, ry) { o.position.set(x, o.position.y || 0, z); if (ry != null) o.rotation.y = ry; cena.add(o); cenario.push({ mesh: o, z }); return o; }
// cada elemento do cenário ocupa o seu espaço: nada fica em cima de outra coisa
const ocup = [], caixa3 = new THREE.Box3();
function pegada(o) { o.updateMatrixWorld(true); caixa3.setFromObject(o); return { x0: caixa3.min.x - 0.4, x1: caixa3.max.x + 0.4, z0: caixa3.min.z - 0.4, z1: caixa3.max.z + 0.4 }; }
const cruza = (a, b) => a.x0 < b.x1 && a.x1 > b.x0 && a.z0 < b.z1 && a.z1 > b.z0;
function ocupar(o) { const p = pegada(o); ocup.push(p); return p; }
function limiteLado(T, s) { return s > 0 ? (T.calcadao && !T.mar ? 11 : T.estrada ? 15.2 : 6.4) : (T.mar ? 17 : T.rio ? 17.8 : 6.4); }
function colocar(o, x, z, ry, s, T) {
  o.position.set(x, o.position.y || 0, z); if (ry != null) o.rotation.y = ry;
  let p = pegada(o); const lim = limiteLado(T, s);
  if (s > 0 && p.x0 < lim) { o.position.x += lim - p.x0; p = pegada(o); } if (s < 0 && p.x1 > -lim) { o.position.x -= p.x1 + lim; p = pegada(o); }
  for (let tent = 0; tent < 2; tent++) { const outro = ocup.find(q => cruza(p, q)); if (!outro) { ocup.push(p); cena.add(o); cenario.push({ mesh: o, z }); return o; }
    o.position.x += s > 0 ? outro.x1 - p.x0 + 0.2 : outro.x0 - p.x1 - 0.2; p = pegada(o); if (Math.abs(o.position.x) > 34) break; }
  return null; // sem espaço: fica de fora
}
let zonaCen = null;
function gerarCenario(zAte) {
  while (zCenario > zAte) {
    const d = -zCenario, Z = zonaDa(d), t = Z.id, T = M.TEMAS[t], g = T.grupo, CE = C.cenario || {};
    if (zonaCen !== Z) { // começo de uma fase: placa grande, estação, marco
      const ant = zonaCen; zonaCen = Z;
      if (ant || D0 > 0 || d > 30) { const sub = g === "macacu" ? "Cachoeiras de Macacu" : g === "rj" ? T.sub || "Rio de Janeiro" : "Brasil"; placaLocal(zCenario - 10, T.nome, sub); }
      if (T.estacao) ocupar(addCen(M.estacao(T.estacao), 6.8, zCenario - 40));
      if (T.marco) { const mk = M.MARCOS[T.marco]; if (mk) { const o = mk(); const P_ = { arcos: [17, 0], estadio: [34, 0], viaduto: [0, 0], congresso: [34, Math.PI / 2], elevador: [16, 0], ponte: [34, 0], cataratas: [40, -Math.PI / 2], galpao: [12, 0], festaGoiaba: [9, 0], coreto: [14, 0], igreja: [16, -Math.PI / 2], igrejaBarroca: [16, -Math.PI / 2], palacio: [16, 0], bonde: [9.5, 0], casario: [12, 0], verOPeso: [16, 0], teatroAmazonas: [20, -Math.PI / 2] }[T.marco] || [18, 0];
        const zm = zCenario - 90; for (let k = cenario.length - 1; k >= 0; k--) { const c = cenario[k]; if (Math.abs(c.z - zm) < 30 && c.mesh.position.x > 4 && T.marco !== "viaduto") { cena.remove(c.mesh); cenario.splice(k, 1); } }
        const om = addCen(o, P_[0], zm, P_[1]); if (T.marco !== "viaduto") { const pm = ocupar(om); for (let k = cenario.length - 1; k >= 0; k--) { const c = cenario[k]; if (c.mesh !== om && Math.abs(c.z - zm) < 60 && cruza(pegada(c.mesh), pm)) { cena.remove(c.mesh); cenario.splice(k, 1); } } } livre = { lado: 1, ate: zm - 35 }; } }
    }
    for (const s of [-1, 1]) {
      if (livre && s === livre.lado && zCenario > livre.ate) continue; // espaço livre em volta do painel ou do marco
      if (s < 0 && T.mar) continue; // do lado do mar, só areia e guarda-sóis
      if (s < 0 && T.rio && Math.random() < 0.55) continue; // margem do rio
      let k = sorteioPeso(T.itens || { mata: 40 });
      if (g === "macacu" && k === "casa" && Math.random() > ((+CE.casas || 18) / 18)) k = "mata";
      if (g === "rj" && k === "predio" && Math.random() > ((+CE.predios || 45) / 45)) k = "palmeira";
      if (!k) continue; const o = itemCenario(k, T);
      let x = s * rnd(6.5, 24);
      if (s < 0 && T.rio) x = -rnd(18.5, 30); if (s < 0 && T.mar) x = -rnd(56, 80);
      if (s > 0 && T.estrada) x = rnd(16, 26); if (s > 0 && T.calcadao) x = rnd(11.5, 24);
      if (k === "plantacao" || k === "duna") x = s * rnd(14, 26); if (k === "lagoa") x = s * rnd(8, 20); if (k === "tuiuiu") x = s * rnd(7, 16);
      if (k === "casario") x = s * rnd(12, 16); if (k === "predio" && T.alto) { o.scale.y *= 1.6; o.position.y *= 1.6; } // prédios mais altos no Centro (sem achatar)
      if (Math.abs(x) < 6.5) x = s * 7; colocar(o, x, zCenario, k === "casario" ? 0 : null, s, T);
    }
    if (T.guardaSol && Math.random() < 0.5) colocar(M.guardaSol(), -rnd(7.5, 14.5), zCenario, null, -1, { ...T, mar: false, rio: false });
    if (T.pedras || g === "macacu") if (Math.random() < (+CE.pedras || 0) / 100 * (T.pedras || 1)) colocar(M.pedra(), -rnd(8.5, 9.5), zCenario, null, -1, { ...T, rio: false, mar: false });
    if (T.parapente && Math.random() < 0.06) { const p = M.parapente(); p.position.y = rnd(18, 32); addCen(p, rnd(-40, 40), zCenario - 40); animados.push({ mesh: p, tipo: "voa", x0: p.position.x, f: Math.random() * 6 }); }
    if (T.carros && Math.random() < 0.3) { const c = M.carro(), m = Math.random() < 0.5; addCen(c, m ? 8.6 : 12.4, zCenario, m ? 0 : Math.PI); animados.push({ mesh: c, tipo: "carro", v: m ? -rnd(9, 15) : rnd(10, 16) }); }
    if ((T.cachoeiras || (g === "macacu" && !ZONAS.some(z => z.grupo === "macacu" && M.TEMAS[z.id].cachoeiras))) && d > proxCachoeira) { proxCachoeira = d + faixa2(CE.cachoeiraCada, 340) * (T.cachoeiras ? 0.6 : 1); const c = colocar(M.cachoeira(), rnd(26, 34), zCenario, -Math.PI / 2 + 0.3, 1, T); if (c) cachoeiras.push(c); }
    if (g === "macacu" && Math.random() < (+CE.igreja || 0) / 100) colocar(M.igreja(), rnd(14, 20), zCenario, -Math.PI / 2, 1, T);
    // painéis informativos fora dos trilhos
    if (d > proxPainel) { const PN = (C.paineis || {}).lista || [], ok = PN.map((p, i) => [p, i]).filter(([p]) => p && p.ativo !== false && (p.tema === "todos" || p.tema === t || p.tema === g));
      const especificos = ok.filter(([p]) => p.tema === t), fila = especificos.length && !usadosPainel.has(t) ? especificos : ok;
      const escolha = PRV.painel != null ? [PN[PRV.painel], PRV.painel] : fila.length ? fila[painelIdx++ % fila.length] : null;
      if (especificos.length && fila === especificos) usadosPainel.add(t);
      proxPainel = d + (PRV.painel != null ? 90 : faixa2((C.paineis || {}).cada, 420));
      if (escolha && escolha[0]) { const lado = T.rio || T.mar || painelIdx % 2 ? 1 : -1, pn = M.painel(escolha[0]); pn.position.set(lado * 7.4, 0, zCenario); pn.rotation.y = -lado * 0.6;
        for (let k = cenario.length - 1; k >= 0; k--) { const o = cenario[k]; if (Math.abs(o.z - zCenario) < 9 && Math.sign(o.mesh.position.x) === lado && Math.abs(o.mesh.position.x) < 16) { cena.remove(o.mesh); cenario.splice(k, 1); } }
        livre = { lado, ate: zCenario - 9 }; cena.add(pn); cenario.push({ mesh: pn, z: zCenario }); const pp = ocupar(pn);
        for (let k = cenario.length - 1; k >= 0; k--) { const c = cenario[k]; if (c.mesh !== pn && Math.abs(c.z - zCenario) < 14 && cruza(pegada(c.mesh), pp)) { cena.remove(c.mesh); cenario.splice(k, 1); } } } }
    zCenario -= rnd(5, 8);
  }
}
const usadosPainel = new Set();
function placaLocal(z, nomeFixo, subFixo) {
  const d = -z, t = temaDaDistancia(d), T = M.TEMAS[t], g = T.grupo; let nome = nomeFixo, sub = subFixo;
  if (!nome) {
    if (g === "macacu") { if (!filaLoc.length) return; nome = filaLoc[P.locIdx++ % filaLoc.length]; sub = (C.placas.macacu || {}).sub || "Cachoeiras de Macacu"; }
    else if (g === "brasil") { if (!(T.cidades || []).length) return; nome = pega(T.cidades); sub = T.nome; }
    else return; // no Rio, uma placa por bairro (no começo de cada bairro)
  }
  const p = M.placa(nome, sub); p.position.set(5.6, 0, z); p.rotation.y = -0.25; cena.add(p); cenario.push({ mesh: p, z }); const pp = ocupar(p);
  for (let k = cenario.length - 1; k >= 0; k--) { const c = cenario[k]; if (c.mesh !== p && Math.abs(c.z - z) < 12 && cruza(pegada(c.mesh), pp)) { cena.remove(c.mesh); cenario.splice(k, 1); } }
  coletas.push({ mesh: new THREE.Object3D(), tipo: "placa", z, faixa: -1, fato: null });
}

/* ================================================================= ÁGUA (perseguidora) */
const onda = new THREE.Group();
(() => {
  const geo = new THREE.PlaneGeometry(26, 7, 40, 8), m = new THREE.MeshLambertMaterial({ color: 0xa98457, transparent: true, opacity: 0.95, side: THREE.DoubleSide, flatShading: true });
  const w = new THREE.Mesh(geo, m); w.position.y = 3.2; w.rotation.x = -0.35; onda.add(w); onda.userData.geo = geo; onda.userData.base = geo.attributes.position.array.slice();
  const esp = new THREE.Mesh(new THREE.PlaneGeometry(26, 1.6, 30, 2), new THREE.MeshLambertMaterial({ color: 0xf3efe2, transparent: true, opacity: 0.9, side: THREE.DoubleSide })); esp.position.set(0, 6.4, -2.6); esp.rotation.x = -0.35; onda.add(esp);
  const gotas = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.25, 0), M.mat(0xe9f4ff), 60); onda.add(gotas); onda.userData.gotas = gotas;
  cena.add(onda);
})();
function animarOnda(t) {
  const geo = onda.userData.geo, p = geo.attributes.position, b = onda.userData.base;
  for (let i = 0; i < p.count; i++) { const x = b[i * 3], y = b[i * 3 + 1]; p.setZ(i, Math.sin(x * 0.7 + t * 5) * 0.5 + Math.sin(y * 1.3 + t * 7 + x) * 0.35 - (y + 3.5) * 0.25); }
  p.needsUpdate = true;
  const g = onda.userData.gotas, m4 = new THREE.Matrix4();
  for (let i = 0; i < 60; i++) { const f = (t * 1.4 + i * 0.137) % 1; m4.makeTranslation(((i * 7.31) % 26) - 13, 6 + f * 3 - f * f * 4, -1 - f * 3); g.setMatrixAt(i, m4); } g.instanceMatrix.needsUpdate = true;
}

/* ================================================================= ESTADO */
const P = { faixa: 1, x: 0, y: 0, vy: 0, z: 0, rolando: 0, noAr: false, chao: 0, tropeco: -99, invencivel: 0, dist: 0, pontos: 0, goiabas: 0, v: 12, poder: {}, boia: 0, cont: {}, locIdx: 0, sobreVagao: false, continuou: 0, tAnim: 0, animAcao: null };
let estado = "carregando", tJogo = 0, tIntro = 0, ondaDist = 30;
function novaCorrida() {
  limparMundo();
  Object.assign(P, { avisouTurbo: false, fichasNovas: 0, perguntasFeitas: [], acertos: 0, faixa: 1, x: 0, y: 0, vy: 0, z: -D0, rolando: 0, noAr: false, chao: 0, tropeco: -99, invencivel: 0, dist: D0, pontos: 0, goiabas: 0, v: RT.velInicial, poder: {}, boia: 0, cont: { goiabasC: 0, dist: 0, pontos: 0 }, sobreVagao: false, continuou: 0, animAcao: null });
  gerarBlocos(-200 - D0); gerarCenario(-180 - D0); gerarPadroes(-180 - D0);
  ondaDist = 60; onda.scale.y = 0.26; onda.visible = false; aguaNivel = 0; SPR.espelho = false; if (nuvemSpr) nuvemSpr.visible = false;
}
function iniciarCorrida(curta) {
  SOM.ligar(); novaCorrida(); estado = "intro"; SPR.anim = "susto"; tIntro = curta ? 3.7 : 0; ondaDist = 30; SPR.anim = "susto"; SPR.t = 0;
  mostrar("hud"); esconder("tela-menu"); esconder("tela-fim");
  $("alerta").classList.remove("on"); $("pular-intro").hidden = curta;
  if (!curta) { setTimeout(() => { if (estado === "intro") { $("alerta").classList.add("on"); SOM.fx.alerta(); } }, 500); }
  SOM.musica(null);
}
function comecarFuga() {
  estado = "correndo"; $("alerta").classList.remove("on"); $("pular-intro").hidden = true; SOM.musica("corrida"); SPR.anim = "correr"; ondaDist = 32; // a água aparece atrás e vai ficando para trás
  if (!SV.introVista) { SV.introVista = true; salvar(); dica(C.textos.dicaInicio, 3200); }
}

/* ================================================================= ENTRADA */
let tx0 = 0, ty0 = 0, tt0 = 0, tocou = false, ultToque = 0;
canvas.addEventListener("pointerdown", e => { tx0 = e.clientX; ty0 = e.clientY; tt0 = performance.now(); tocou = true; });
addEventListener("pointermove", e => { if (!tocou) return; const dx = e.clientX - tx0, dy = e.clientY - ty0, lim = Math.min(innerWidth, innerHeight) * 0.06; if (Math.hypot(dx, dy) > lim) { tocou = false; gesto(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "dir" : "esq") : (dy > 0 ? "baixo" : "cima")); } });
addEventListener("pointerup", () => { if (tocou && performance.now() - tt0 < 250) { const agora = performance.now(); if (agora - ultToque < 320) gesto("duplo"); ultToque = agora; } tocou = false; });
addEventListener("keydown", e => {
  const k = e.key.toLowerCase(); const mapa = { arrowleft: "esq", a: "esq", arrowright: "dir", d: "dir", arrowup: "cima", w: "cima", " ": "cima", arrowdown: "baixo", s: "baixo", b: "duplo" };
  if (mapa[k]) { e.preventDefault(); gesto(mapa[k]); } else if (k === "escape" || k === "p") pausar();
  else if (k === "enter" && estado === "menu") iniciarCorrida(SV.introVista);
});
function gesto(g) {
  if (estado === "intro" && tIntro > 4.2) { comecarFuga(); }
  if (estado !== "correndo") return;
  if (g === "esq" || g === "dir") { const nf = Math.max(0, Math.min(2, P.faixa + (g === "esq" ? -1 : 1))); if (nf !== P.faixa) { P.faixaAnt = P.faixa; P.faixa = nf; SOM.fx.lado(); conta("desvios"); if (!P.noAr && !P.rolando) { P.animAcao = "desviar"; P.tAnim = 0; SPR.espelho = g === "dir"; } } }
  else if (g === "cima") { if (!P.noAr && !P.poder.nuvem) { P.vy = P.poder.botas ? 24 : 17.5; P.noAr = true; P.rolando = 0; P.animAcao = "pular"; P.tAnim = 0; SOM.fx.pulo(); conta("pulos"); } }
  else if (g === "baixo") { if (P.poder.nuvem) return; P.rolando = 0.62; if (P.noAr) P.vy = -30; P.animAcao = "rolar"; P.tAnim = 0; SOM.fx.rolar(); conta("rolos"); }
  else if (g === "duplo") usarBoia();
}
function usarBoia() { if (P.boia > 0 || SV.boias <= 0 || estado !== "correndo") return; SV.boias--; salvar(); P.boia = 30; SOM.fx.boia(); dica("Boia salva-vidas: protege de uma batida", 2200); atualizarHud(); }

/* ================================================================= FÍSICA E COLISÕES */
const LARG = 0.42;
function superficie(x, z) { // altura do chão onde a Lontrilha está (vagões e rampas)
  let h = 0, vag = false;
  for (const o of obst) {
    if (Math.abs(FAIXAS[o.faixa] - x) > 1.05 + LARG) continue;
    if (o.tipo === "vagao" && z <= o.z + 0.1 && z >= o.z - o.len - 0.1) { if (P.y >= o.h - 0.35) { h = Math.max(h, o.h); vag = true; } }
    if (o.tipo === "rampa" && z <= o.z && z >= o.z - o.len) { const s = o.h * (o.z - z) / o.len; if (P.y >= s - 0.6) h = Math.max(h, s); }
  }
  return { h, vag };
}
function colisoes(xAnt) {
  if (P.invencivel > 0 || PRV.imortal) return;
  for (const o of obst) {
    const ox = FAIXAS[o.faixa], dx = Math.abs(ox - P.x); if (dx > 1.0 + LARG) continue;
    const z0 = o.z + (o.tipo === "vagao" ? 0.2 : 0.35), z1 = o.z - (o.len || o.comp || 0.4) - 0.2; if (P.z > z0 || P.z < z1) continue;
    let bate = false;
    if (o.tipo === "baixo") bate = P.y < o.h - 0.15;
    else if (o.tipo === "alto") { const hp = P.rolando > 0 ? 0.8 : 1.7; bate = P.y < 2.6 && P.y + hp > o.hBaixo; }
    else if (o.tipo === "vagao") bate = P.y < o.h - 0.4;
    if (!bate) continue;
    const lateral = Math.abs(ox - xAnt) > 1.0 + LARG && o.tipo !== "baixo";
    if (lateral) { tropecar(); P.faixa = P.faixaAnt ?? P.faixa; return; }
    return bater(o);
  }
}
function tropecar() {
  SOM.fx.tropeco(); if (navigator.vibrate) navigator.vibrate(60);
  if (tJogo - P.tropeco < 8) return bater(null);
  P.tropeco = tJogo; dica("Cuidado! A água está chegando!", 1600);
}
function bater(o) {
  if (P.boia > 0) { P.boia = 0; P.invencivel = 2; SOM.fx.boia(); dica("A boia te salvou!", 1500); if (o) { cena.remove(o.mesh); obst.splice(obst.indexOf(o), 1); } return; }
  SOM.fx.batida(); if (navigator.vibrate) navigator.vibrate([80, 40, 120]);
  estado = "pego"; tJogo0 = tJogo; SPR.anim = "alcancada"; SPR.t = 0; SPR.espelho = false; SOM.musica(null); SOM.fx.agua(); ondaDist = 3;
  setTimeout(() => { if (estado === "pego") oferecerContinuar(); }, 1800);
}
let tJogo0 = 0;

/* ================================================================= COLETA, MISSÕES, PONTOS */
function conta(k, n = 1) {
  for (const m of missoesAtuais()) if (m.k === k || (k === "goiabas" && m.k === "goiabasC")) {
    if (m.corrida) continue; SV.prog[m.k] = (SV.prog[m.k] || 0) + n;
  }
  P.cont[k] = (P.cont[k] || 0) + n; verificarMissoes();
}
function verificarMissoes() {
  const ms = missoesAtuais(); let mudou = false;
  for (const m of ms) {
    const feito = m.corrida ? (SV.prog[m.k + "_ok"] || 0) : (SV.prog[m.k] || 0);
    if (m.corrida && !SV.prog[m.k + "_ok"]) { const v = m.k === "goiabasC" ? P.goiabas : m.k === "dist" ? P.dist : m.k === "pontos" ? P.pontos : 0; if (v >= m.n) { SV.prog[m.k + "_ok"] = m.n; mudou = true; dica(`Missão cumprida: ${TIPOS_M[m.k].t(m.n)}`, 2200); SOM.fx.missao(); } }
    else if (!m.corrida && feito >= m.n && !SV.prog[m.k + "_aviso"]) { SV.prog[m.k + "_aviso"] = 1; mudou = true; dica(`Missão cumprida: ${TIPOS_M[m.k].t(m.n)}`, 2200); SOM.fx.missao(); }
  }
  const tudo = ms.every(m => m.corrida ? SV.prog[m.k + "_ok"] : (SV.prog[m.k] || 0) >= m.n);
  if (tudo) { SV.conjunto++; SV.mult = Math.min(30, SV.mult + 1); SV.prog = {}; setTimeout(() => dica(`Novas missões! Multiplicador x${SV.mult}`, 2600), 2300); salvar(); }
  else if (mudou) salvar();
}
let fatoT = null;
function mostrarFato(f, ms = 4600) {
  const el = $("fato"); el.innerHTML = `<b>${esc(f.titulo)}</b><span>${esc(f.txt)}</span>${f.p ? `<small>Atlas Macacu, p. ${f.p}</small>` : f.fonte ? `<small>${esc(f.fonte)}</small>` : ""}`;
  el.classList.add("on"); clearTimeout(fatoT); fatoT = setTimeout(() => el.classList.remove("on"), ms);
}
function coletar(c) {
  if (c.tipo === "poder") { P.poder[c.poder] = duracao(c.poder); SOM.fx.poder(); dica(PODERES[c.poder].nome + "!", 1400); conta("poderes"); if (c.poder === "nuvem") { conta("voo"); P.vy = 0; nuvemTrilha(); } }
  else if (c.tipo === "ficha") { SOM.fx.ficha(); conta("fichas"); const novas = FATOS.filter(f => !SV.fichas.includes(f.id)); const f = novas.length ? pega(novas) : pega(FATOS); const nova = !SV.fichas.includes(f.id); if (nova) { SV.fichas.push(f.id); P.fichasNovas = (P.fichasNovas || 0) + 1; } salvar(); dica(nova ? "Ficha nova no álbum!" : "+1 ficha do Atlas", 1100); }
  else if (c.tipo === "letra") { SOM.fx.letra(); SV.palavra.letras++; const pal = palavraDia(); if (SV.palavra.letras >= pal.length) { SV.palavra.feita = true; SV.goiabas += +IT.bonusPalavra || 0; dica(`Palavra do dia completa: ${pal}! +${fmt(+IT.bonusPalavra || 0)} goiabas`, 3000); } else dica(`${pal.slice(0, SV.palavra.letras)}${"_".repeat(pal.length - SV.palavra.letras)}`, 1400); salvar(); }
  else if (c.tipo === "boia") { SV.boias = Math.min(9, SV.boias + 1); salvar(); SOM.fx.boia(); dica("+1 boia salva-vidas (toque duas vezes para usar)", 2000); }
  else if (c.tipo === "placa") { conta("placas"); }
}
function nuvemTrilha() { const z = P.z - 8; for (let i = 0; i < 40; i++) goiabas.length < MAXG && goiabas.push({ x: FAIXAS[Math.floor(i / 10) % 3], y: 7.2, z: z - i * 2.2, viva: true }); }

/* ================================================================= LAÇO */
let ult = performance.now(), mediaDt = 1 / 60, ultAjuste = 0;
function quadro(agora) {
  requestAnimationFrame(quadro);
  const dt = Math.min(0.05, (agora - ult) / 1000); ult = agora; tJogo += dt;
  if (estado === "correndo") { mediaDt = mediaDt * 0.97 + dt * 0.03; if (mediaDt > 1 / 38 && R.getPixelRatio() > 1 && tJogo - ultAjuste > 3) { R.setPixelRatio(Math.max(1, R.getPixelRatio() - 0.3)); ajustar(); ultAjuste = tJogo; } }
  if (estado === "carregando") return;
  if (estado === "correndo") atualizarCorrida(dt);
  else if (estado === "intro") atualizarIntro(dt);
  else if (estado === "pego") { SPR.t += dt * 12; ondaDist += (1.2 - ondaDist) * dt * 2; }
  else if (estado === "fim" && SPR.anim === "comemorar") { SPR.t = (SPR.t + dt * 12) % SPR.meta.comemorar.q.length; }
  else if (estado === "menu") { SPR.t = (SPR.t + dt * 12) % SPR.meta.comemorar.q.length; }
  desenhar(dt);
}
function atualizarIntro(dt) {
  tIntro += dt;
  if (tIntro >= 1.9 && tIntro - dt < 1.9) { SOM.fx.sirene(5); SOM.fx.agua(); }
  SPR.t = tIntro < 3.7 ? 0 : Math.min(SPR.meta.susto.q.length - 1, (tIntro - 3.7) * 12);
  ondaDist = tIntro < 1.9 ? 60 : Math.max(20, 60 - (tIntro - 1.9) * 18);
  if (tIntro > 3.7 + SPR.meta.susto.q.length / 12 + 0.1) comecarFuga();
}
function atualizarCorrida(dt) {
  const v0 = RT.velInicial + (RT.velMax - RT.velInicial) * (1 - Math.exp(-P.dist / Math.max(300, RT.aceleracao))); P.v = v0;
  // depois de 500 mil pontos, a corrida acelera ainda mais (até +15)
  if (P.pontos > 500000) { P.v = v0 + Math.min(15, (P.pontos - 500000) / 100000 * 2); if (!P.avisouTurbo) { P.avisouTurbo = true; dica("500 mil pontos! Agora fica mais rápido!", 2200); } }
  const dz = P.v * dt; P.z -= dz; P.dist += dz;
  const mult = SV.mult * (P.poder.dobro ? 2 : 1); P.pontos += dz * mult;
  // faixa
  const xAnt = P.x, alvo = FAIXAS[P.faixa]; P.x += Math.sign(alvo - P.x) * Math.min(Math.abs(alvo - P.x), dt * 16);
  // vertical
  if (P.poder.nuvem) { P.y += (7 - P.y) * dt * 3; P.vy = 0; P.noAr = true; }
  else {
    const s = superficie(P.x, P.z); P.vy -= 58 * dt; P.y += P.vy * dt;
    if (P.y <= s.h) { if (P.noAr && P.vy < -5 && P.animAcao === "pular") P.animAcao = null; P.y = s.h; P.vy = 0; P.noAr = false; }
    else if (P.y > s.h + 0.05) P.noAr = true;
    if (s.vag && !P.sobreVagao) conta("vagoes"); P.sobreVagao = s.vag;
  }
  if (P.rolando > 0) { P.rolando -= dt; if (P.rolando <= 0 && P.animAcao === "rolar") P.animAcao = null; }
  for (const k of Object.keys(P.poder)) { P.poder[k] -= dt; if (P.poder[k] <= 0) { delete P.poder[k]; if (k === "nuvem") { P.noAr = true; P.invencivel = Math.max(P.invencivel, 1.2); } } }
  if (P.boia > 0) P.boia -= dt; if (P.invencivel > 0) P.invencivel -= dt;
  // trens se movendo
  for (const o of obst) if (o.v) { o.z += o.v * dt; o.mesh.position.z = o.z; }
  for (let k = animados.length - 1; k >= 0; k--) { const a = animados[k]; if (!a.mesh.parent) { animados.splice(k, 1); continue; } if (a.tipo === "carro") a.mesh.position.z += a.v * dt; else { a.f += dt * 0.5; a.mesh.position.x = a.x0 + Math.sin(a.f) * 6; a.mesh.rotation.y = Math.cos(a.f) * 0.6; } }
  colisoes(xAnt);
  if (estado !== "correndo") return;
  // coletas
  const ima = P.poder.cesto ? 6 : 0;
  for (const g of goiabas) {
    if (!g.viva) continue; const dzg = g.z - P.z;
    if (dzg > 2 || dzg < -60) continue;
    if (ima && Math.abs(dzg) < 12 && g.y < 4) { g.x += (P.x - g.x) * Math.min(1, dt * 8); g.y += (P.y + 0.8 - g.y) * Math.min(1, dt * 8); g.z += (P.z - g.z) * Math.min(1, dt * 6); }
    if (Math.abs(g.x - P.x) < 0.8 && Math.abs(g.z - P.z) < 0.9 && Math.abs(g.y - (P.y + 0.8)) < 1.2) { g.viva = false; P.goiabas++; P.cont.goiabasC = P.goiabas; conta("goiabas"); SOM.fx.goiaba(); }
  }
  for (const c of [...coletas]) {
    if (c.tipo === "placa") { if (P.z < c.z) { coletas.splice(coletas.indexOf(c), 1); coletar(c); } continue; }
    if (Math.abs(c.z - P.z) < 1.1 && Math.abs(FAIXAS[c.faixa] - P.x) < 1.0 && P.y < 4.5) { cena.remove(c.mesh); coletas.splice(coletas.indexOf(c), 1); coletar(c); }
  }
  if (-P.z > proxPlaca) { proxPlaca = -P.z + faixa2((C.placas || {}).cada, 450) * (grupo(tema) === "brasil" ? 0.5 : 1); placaLocal(P.z - 70); }
  // tema
  const t = temaDaDistancia(P.dist + 60); if (t !== tema) { const gAnt = grupo(tema); aplicarTema(t); if (grupo(t) !== "rj" || gAnt !== "rj") dica(M.TEMAS[t].nome, 1500); }
  // geração e limpeza
  gerarBlocos(P.z - 170); gerarCenario(P.z - 150); gerarPadroes(P.z - 160);
  const lim = P.z + 30;
  for (const arr of [blocos, obst, cenario, coletas]) for (let i = arr.length - 1; i >= 0; i--) if ((arr[i].z ?? 0) - (arr[i].len || 0) > lim + 20 || (arr[i].z > lim && arr !== obst) || (arr === obst && arr[i].z - arr[i].len > lim)) { cena.remove(arr[i].mesh); arr.splice(i, 1); }
  for (let i = trensZona.length - 1; i >= 0; i--) if (trensZona[i].b > lim) trensZona.splice(i, 1);
  for (let i = trilhosTrem.length - 1; i >= 0; i--) if (trilhosTrem[i].b > lim) trilhosTrem.splice(i, 1);
  for (let i = ocup.length - 1; i >= 0; i--) if (ocup[i].z0 > lim) ocup.splice(i, 1);
  for (let i = goiabas.length - 1; i >= 0; i--) if (goiabas[i].z > lim || !goiabas[i].viva && goiabas[i].z > P.z) goiabas.splice(i, 1);
  // onda
  const alvoOnda = tJogo - P.tropeco < 8 ? 5 : 32; ondaDist += (alvoOnda - ondaDist) * dt * (alvoOnda > ondaDist ? 0.35 : 1.5);
  // animação
  P.tAnim += dt;
  if (P.animAcao === "pular") SPR.anim = "pular", SPR.t = Math.min(SPR.meta.pular.q.length - 1, P.tAnim / (P.poder.botas ? 0.85 : 0.6) * SPR.meta.pular.q.length);
  else if (P.animAcao === "rolar") SPR.anim = "rolar", SPR.t = Math.min(SPR.meta.rolar.q.length - 1, P.tAnim / 0.62 * SPR.meta.rolar.q.length);
  else if (P.animAcao === "desviar") { SPR.anim = "desviar"; SPR.t = P.tAnim / 0.38 * SPR.meta.desviar.q.length; if (SPR.t >= SPR.meta.desviar.q.length) { P.animAcao = null; SPR.espelho = false; } }
  else { SPR.anim = "correr"; SPR.t = (SPR.t + dt * (20 + P.v * 0.9)) % SPR.meta.correr.q.length; SPR.espelho = false; }
  if (P.poder.nuvem) { SPR.anim = "susto"; SPR.t = 0; }
  verificarMissoes(); atualizarHud();
}
const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), e4 = new THREE.Euler(), s4 = new THREE.Vector3(1, 1, 1), p4 = new THREE.Vector3();
let nuvemSpr = null, aguaNivel = 0; const aguaEl = $("agua");
function criarNuvem() { // nuvem fofa e branca embaixo da Lontrilha
  const g = new THREE.Group(), geo = new THREE.IcosahedronGeometry(1, 2), m = new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x5b6f80 });
  for (const [x, y, z, r] of [[0, 0, 0, 0.75], [-0.7, -0.08, 0.1, 0.55], [0.7, -0.08, 0.1, 0.55], [-0.35, 0.18, -0.3, 0.5], [0.4, 0.15, -0.35, 0.5], [0, -0.15, 0.45, 0.5], [-1.1, -0.2, -0.1, 0.38], [1.1, -0.2, -0.1, 0.38]]) { const b = new THREE.Mesh(geo, m); b.position.set(x, y, z); b.scale.set(r * 1.2, r * 0.6, r * 0.8); g.add(b); }
  g.scale.setScalar(0.85); return g;
}
function desenhar(dt) {
  // câmera
  const intro = estado === "intro", pego = estado === "pego", menu = estado === "menu";
  let cx = P.x * 0.55, cy = 4.4 + Math.max(0, P.y - 0.5) * 0.6, cz = P.z + 7.4, lx = P.x * 0.45, ly = 1.5 + P.y * 0.5, lz = P.z - 8;
  if (menu) { cy = 2.2; cz = P.z + 4.6; ly = 1.4; lz = P.z - 4; cx = 0.4; lx = 0; }
  if (intro) { // olha para trás (a tromba d'água chegando) entre 1,9 s e 3,7 s
    const tras = tIntro > 1.9 && tIntro < 3.7 ? Math.min(1, (tIntro - 1.9) * 2.5, (3.7 - tIntro) * 3) : 0, sv = tras * tras * (3 - 2 * tras);
    cx = 0.3; cy = 2.6 + sv * 1.2; cz = P.z + 4.8 - sv * 3; lx = 0; ly = 1.6 + sv * 2.6; lz = P.z - 6 + sv * 40;
  }
  if (pego) { cy = 3.4; cz = P.z + 6.5; ly = 1.2; }
  cam.position.lerp(p4.set(cx, cy, cz), menu || intro ? 1 : Math.min(1, dt * 8)); cam.lookAt(lx, ly, lz);
  if (ceuAtual) ceuAtual.position.set(cam.position.x * 0.9, 0, cam.position.z);
  sol.position.set(P.x - 6, 12, P.z + 4); sol.target.position.set(P.x, 0, P.z - 6); sol.target.updateMatrixWorld();
  // Lontrilha
  if (SPR.mesh) { quadroSprite(SPR.anim, SPR.t, P.x, P.y, P.z); SPR.mesh.material.opacity = P.invencivel > 0 ? (Math.sin(tJogo * 30) > 0 ? 0.4 : 1) : 1; const s = superficie(P.x, P.z).h; SPR.sombra.position.set(P.x, s + 0.02, P.z - 0.1); SPR.sombra.scale.setScalar(Math.max(0.4, 1 - (P.y - s) * 0.12)); }
  if (P.poder.nuvem) { if (!nuvemSpr) { nuvemSpr = criarNuvem(); cena.add(nuvemSpr); } nuvemSpr.visible = true; nuvemSpr.position.set(P.x, P.y - 0.2 + Math.sin(tJogo * 4) * 0.08, P.z - 0.35); nuvemSpr.rotation.y = Math.sin(tJogo * 1.5) * 0.08; } else if (nuvemSpr) nuvemSpr.visible = false;
  // goiabas
  let n = 0; const rot = tJogo * 3;
  for (const g of goiabas) { if (!g.viva || g.z < P.z - 120 || g.z > P.z + 0.8) continue; if (n >= MAXG) break; e4.set(0, rot + g.z, 0); q4.setFromEuler(e4); m4.compose(p4.set(g.x, g.y + Math.sin(tJogo * 4 + g.z) * 0.08, g.z), q4, s4); gInst.setMatrixAt(n, m4); fInst.setMatrixAt(n, m4); n++; }
  gInst.count = fInst.count = n; gInst.instanceMatrix.needsUpdate = fInst.instanceMatrix.needsUpdate = true;
  for (const c of coletas) if (c.mesh.rotation) { c.mesh.rotation.y += dt * 2.4; c.mesh.position.y = (c.tipo === "letra" ? 1.6 : 1.3) + Math.sin(tJogo * 3) * 0.15; }
  for (const c of cachoeiras) { const t = c.children.find(x => x.userData.cachoeira)?.userData.cachoeira; if (t) t.offset.y -= dt * 1.6; }
  const ag = M.aguaMat(); if (ag.map) ag.map.offset.y += dt * 0.6;
  // onda
  onda.position.set(P.x * 0.3, 0, P.z + ondaDist); onda.scale.y += ((intro || estado === "pego" && ondaDist < 2 ? (intro ? 1.25 : 0.3) : 0.26) - onda.scale.y) * Math.min(1, dt * 3); onda.visible = intro;
  // água subindo pela borda da tela: perto quando ela tropeça, cobre tudo quando alcança
  const perigo = estado === "pego" ? 0.42 : estado === "correndo" && tJogo - P.tropeco < 8 && ondaDist < 12 ? 0.2 : 0; aguaNivel += (perigo - aguaNivel) * Math.min(1, dt * (perigo > aguaNivel ? 2.2 : 1.2)); aguaEl.style.transform = `translateY(calc(${(1 - aguaNivel) * 100}% + ${(1 - Math.min(1, aguaNivel * 5)) * 60}px))`; if (onda.visible) animarOnda(tJogo);
  R.render(cena, cam);
}

/* ================================================================= INTERFACE */
const mostrar = id => $(id).hidden = false, esconder = id => $(id).hidden = true;
let dicaT = null;
function dica(t, ms = 1800) { const el = $("dica"); el.textContent = t; el.classList.remove("on"); void el.offsetWidth; el.classList.add("on"); clearTimeout(dicaT); dicaT = setTimeout(() => el.classList.remove("on"), ms); }
const fmt = n => Math.floor(n).toLocaleString("pt-BR");
function atualizarHud() {
  $("h-pontos").textContent = fmt(P.pontos); $("h-goiabas").textContent = fmt(P.goiabas); $("h-mult").textContent = "x" + (SV.mult * (P.poder.dobro ? 2 : 1));
  const pw = Object.entries(P.poder).map(([k, t]) => `<div class="pw" style="--c:${PODERES[k].cor}"><b>${esc(PODERES[k].nome)}</b><span><i style="width:${Math.max(0, t / duracao(k) * 100).toFixed(1)}%"></i></span></div>`).join("") + (P.boia > 0 ? `<div class="pw" style="--c:#e8452f"><b>Boia salva-vidas</b><span><i style="width:${(P.boia / 30 * 100).toFixed(1)}%"></i></span></div>` : "");
  if ($("h-poderes").innerHTML !== pw) $("h-poderes").innerHTML = pw;
  $("h-boias").textContent = SV.boias; $("b-boia-hud").classList.toggle("vazia", SV.boias <= 0 || P.boia > 0);
}
function pausar() {
  if (estado === "correndo") { estado = "pausa"; SOM.musica(null); mostrar("tela-pausa"); }
  else if (estado === "pausa") { esconder("tela-pausa"); let n = 3; $("contagem").hidden = false; $("contagem").textContent = n; const iv = setInterval(() => { n--; if (n <= 0) { clearInterval(iv); $("contagem").hidden = true; estado = "correndo"; SOM.musica("corrida"); } else $("contagem").textContent = n; }, 600); }
}
// volta a correr depois de pagar ou de acertar a pergunta do Atlas
function retomar() {
  for (const o of [...obst]) if (o.z > P.z - 25 && o.z - (o.len || 1) < P.z + 2) { cena.remove(o.mesh); obst.splice(obst.indexOf(o), 1); }
  estado = "correndo"; P.invencivel = 2.5; P.tropeco = -99; aguaNivel = 0; P.y = Math.max(P.y, 0); P.animAcao = null; ondaDist = 6; SOM.musica("corrida");
}
// pergunta do Atlas: depois de usar os 3 "continuar" pagos (e, se ligado no editor, quando faltam goiabas)
const PERG = C.perguntas || {};
const listaPerguntas = () => (PERG.lista || []).filter(q => q && q.p && Array.isArray(q.op) && q.op.filter(Boolean).length >= 2);
function perguntar() {
  const LIM = Math.max(1, +PERG.porPartida || 5); if ((P.perguntasFeitas || []).length >= LIM) return fimCorrida(); // no máximo 5 perguntas por corrida
  // "baralho" guardado no aparelho: só repete depois de mostrar todas; nunca repete na mesma corrida
  const todas = listaPerguntas(), usadas = P.perguntasFeitas || (P.perguntasFeitas = []);
  const vistas = Array.isArray(SV.perguntasVistas) ? SV.perguntasVistas : (SV.perguntasVistas = []);
  let livres = todas.filter(q => !usadas.includes(q.p) && !vistas.includes(q.p));
  if (!livres.length) { SV.perguntasVistas = vistas.filter(p => usadas.includes(p)); livres = todas.filter(q => !usadas.includes(q.p)); } // acabou o baralho: embaralha de novo
  if (!livres.length) return fimCorrida();
  const q = pega(livres); usadas.push(q.p); SV.perguntasVistas.push(q.p); salvar();
  const ops = q.op.filter(Boolean).map((t, i) => ({ t, certa: i === 0 })).sort(() => Math.random() - 0.5);
  const el = $("tela-pergunta"); el.querySelector(".pg-tema").textContent = q.tema ? `Pergunta do Atlas · ${q.tema}` : "Pergunta do Atlas";
  el.querySelector(".pg-texto").textContent = q.p; el.querySelector(".pg-fonte").textContent = q.pag ? `Atlas Macacu, p. ${q.pag}` : "";
  const box = el.querySelector(".pg-ops"); box.innerHTML = ops.map((o, i) => `<button type="button" data-i="${i}">${esc(o.t)}</button>`).join("");
  const barra = el.querySelector(".pg-tempo i"), tempo = Math.max(5, +PERG.tempo || 12); let fim = performance.now() + tempo * 1000, acabou = false;
  mostrar("tela-pergunta"); SOM.fx.alerta();
  const tic = () => { if (acabou) return; const r = Math.max(0, (fim - performance.now()) / (tempo * 1000)); barra.style.width = r * 100 + "%"; if (r <= 0) responder(-1); else requestAnimationFrame(tic); }; requestAnimationFrame(tic);
  const responder = i => { if (acabou) return; acabou = true; const certa = ops.findIndex(o => o.certa);
    box.querySelectorAll("button").forEach((b, k) => { b.disabled = true; b.classList.toggle("certa", k === certa); b.classList.toggle("errada", k === i && i !== certa); });
    const ok = i === certa; el.querySelector(".pg-res").textContent = ok ? "Acertou! Pode continuar." : i < 0 ? "O tempo acabou." : "Não foi dessa vez.";
    el.querySelector(".pg-res").className = "pg-res " + (ok ? "ok" : "erro"); ok ? SOM.fx.missao() : SOM.fx.batida();
    if (ok) { P.acertos = (P.acertos || 0) + 1; }
    setTimeout(() => { esconder("tela-pergunta"); el.querySelector(".pg-res").textContent = ""; ok ? retomar() : fimCorrida(); }, ok ? 1100 : 2000); };
  box.onclick = e => { const b = e.target.closest("button[data-i]"); if (b) responder(+b.dataset.i); };
}
function oferecerContinuar() {
  const custo = (+IT.continuar || 300) * Math.pow(2, P.continuou);
  if (P.continuou >= 3 || (SV.goiabas + P.goiabas < custo && PERG.semGoiabas)) return listaPerguntas().length ? perguntar() : fimCorrida();
  if (SV.goiabas + P.goiabas < custo) return fimCorrida();
  $("cont-custo").textContent = fmt(custo); mostrar("tela-continuar");
  let t = 5; $("cont-tempo").textContent = t; clearInterval(oferecerContinuar.iv);
  oferecerContinuar.iv = setInterval(() => { t--; $("cont-tempo").textContent = t; if (t <= 0) { clearInterval(oferecerContinuar.iv); esconder("tela-continuar"); fimCorrida(); } }, 1000);
  $("cont-sim").onclick = () => { clearInterval(oferecerContinuar.iv); esconder("tela-continuar");
    let falta = custo; const daCorrida = Math.min(P.goiabas, falta); P.goiabas -= daCorrida; falta -= daCorrida; SV.goiabas -= falta; salvar(); P.continuou++;
    retomar(); };
  $("cont-nao").onclick = () => { clearInterval(oferecerContinuar.iv); esconder("tela-continuar"); fimCorrida(); };
}
async function fimCorrida() {
  estado = "fim"; SOM.musica("menu");
  SV.goiabas += P.goiabas; SV.partidas++; const recorde = P.pontos > SV.recorde; if (recorde) SV.recorde = Math.floor(P.pontos);
  for (const m of missoesAtuais()) if (m.corrida) {} salvar();
  esconder("hud");
  $("fim-pontos").textContent = fmt(P.pontos); $("fim-goiabas").textContent = fmt(P.goiabas); $("fim-dist").textContent = fmt(P.dist) + " m";
  $("fim-recorde").textContent = recorde ? "Novo recorde!" : `Recorde: ${fmt(SV.recorde)}`; $("fim-recorde").classList.toggle("novo", recorde);
  $("fim-missoes").innerHTML = htmlMissoes();
  $("fim-acertos").hidden = !P.acertos; $("fim-acertos").textContent = `${P.acertos} pergunta${P.acertos > 1 ? "s" : ""} do Atlas certa${P.acertos > 1 ? "s" : ""} nesta corrida`;
  $("fim-fichas").hidden = !P.fichasNovas; $("fim-fichas").innerHTML = `<b>${P.fichasNovas}</b> ficha${P.fichasNovas > 1 ? "s" : ""} nova${P.fichasNovas > 1 ? "s" : ""} no álbum do Atlas`;
  mostrar("tela-fim");
  if (recorde) { SPR.anim = "comemorar"; }
  // ranking da semana
  const sem = RK.semana(); if (SV.melhorSemana.semana !== sem) SV.melhorSemana = { semana: sem, pontos: 0 };
  if ((P.pontos > SV.melhorSemana.pontos || recorde) && P.pontos > 100) { SV.melhorSemana.pontos = Math.floor(P.pontos); salvar(); if (SV.nome) RK.salvar({ nome: SV.nome, turma: SV.turma, pontos: P.pontos, distancia: P.dist, goiabas: P.goiabas }).catch(() => {}); else $("fim-nome").hidden = false; }
}
function htmlMissoes() {
  return missoesAtuais().map(m => { const v = m.corrida ? (SV.prog[m.k + "_ok"] ? m.n : 0) : Math.min(m.n, SV.prog[m.k] || 0); const ok = v >= m.n; return `<li class="${ok ? "ok" : ""}"><span>${esc(TIPOS_M[m.k].t(m.n))}</span><i><b style="width:${v / m.n * 100}%"></b></i></li>`; }).join("") + `<p class="mult-nota">Complete as três para o multiplicador subir para x${SV.mult + 1}.</p>`;
}
function voltarMenu() {
  novaCorrida(); estado = "menu"; SPR.anim = "comemorar"; SPR.t = 0; esconder("tela-continuar"); esconder("jan"); clearInterval(oferecerContinuar.iv);
  esconder("tela-fim"); esconder("hud"); esconder("tela-pausa"); mostrar("tela-menu"); atualizarMenu(); SOM.musica("menu");
}
function atualizarMenu() {
  $("m-goiabas").textContent = fmt(SV.goiabas); $("m-recorde").textContent = fmt(SV.recorde); $("m-mult").textContent = "x" + SV.mult; $("m-boias").textContent = SV.boias;
  const pal = palavraDia(); $("m-palavra").innerHTML = [...pal].map((l, i) => `<span class="${i < SV.palavra.letras ? "ok" : ""}">${i < SV.palavra.letras ? l : ""}</span>`).join("");
}
function janela(id, html) { const o = $(id); o.innerHTML = `<div class="jan">${html}<button class="fechar" type="button" data-f>Fechar</button></div>`; o.hidden = false; o.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { o.hidden = true; atualizarMenu(); }); o.onclick = e => { if (e.target === o) { o.hidden = true; atualizarMenu(); } }; return o; }
function telaMissoes() { janela("jan", `<h2>Missões</h2><p>Conjunto ${SV.conjunto + 1} · multiplicador atual <b>x${SV.mult}</b></p><ul class="missoes">${htmlMissoes()}</ul>`); }
function telaLoja() {
  const custo = n => (IT.precosLoja || [])[n] ?? null;
  const linhas = Object.entries(PODERES).map(([k, p]) => { const n = SV.nivel[k], c = custo(n); return `<div class="loja-item" style="--c:${p.cor}"><div><b>${esc(p.nome)}</b><small>${esc(p.txt)} · ${duracao(k)} s</small><span class="niveis">${(IT.precosLoja || []).map((_, i) => `<i class="${i < n ? "ok" : ""}"></i>`).join("")}</span></div><button type="button" data-up="${k}" ${c == null || SV.goiabas < c ? "disabled" : ""}>${c == null ? "Máximo" : fmt(c)}</button></div>`; }).join("");
  const o = janela("jan", `<h2>Loja</h2><p class="saldo"><span class="ic-goiaba"></span> ${fmt(SV.goiabas)} goiabas</p>
    <div class="loja-item" style="--c:#e8452f"><div><b>Boia salva-vidas</b><small>Toque duas vezes na tela para usar: protege de uma batida. Você tem ${SV.boias}.</small></div><button type="button" id="b-boia" ${SV.goiabas < +IT.precoBoia || SV.boias >= 9 ? "disabled" : ""}>${fmt(+IT.precoBoia)}</button></div>
    ${linhas}
    <h3>Personagens</h3><div class="pers"><div class="p ok"><img src="../expedicao/img/lontrilha_menu.webp" alt=""><b>Lontrilha</b></div>${["hidrosfera", "atmosfera", "litosfera", "pirosfera"].map(p => `<div class="p"><img src="../expedicao/img/${p}_menu.webp" alt=""><b>Em breve</b></div>`).join("")}</div>`);
  o.querySelectorAll("[data-up]").forEach(b => b.onclick = () => { const k = b.dataset.up, c = custo(SV.nivel[k]); if (c != null && SV.goiabas >= c) { SV.goiabas -= c; SV.nivel[k]++; salvar(); SOM.fx.poder(); telaLoja(); } });
  $("b-boia").onclick = () => { if (SV.goiabas >= +IT.precoBoia && SV.boias < 9) { SV.goiabas -= +IT.precoBoia; SV.boias++; salvar(); SOM.fx.boia(); telaLoja(); } };
}
function telaAlbum() {
  const grupos = GRUPOS;
  janela("jan", `<h2>Álbum de fichas</h2><p>${SV.fichas.length} de ${FATOS.length} fichas. Pegue as fichas do Atlas durante a corrida.</p>${grupos.map(g => { const fs = FATOS.filter(f => f.g === g), ok = fs.filter(f => SV.fichas.includes(f.id)); return `<h3>${g} <small class="cont-album">${ok.length}/${fs.length}</small></h3><div class="album">${ok.map(f => `<div class="ficha ok"><span>${esc(f.t)}</span>${f.p ? `<small>Atlas Macacu, p. ${f.p}</small>` : ""}</div>`).join("")}</div><div class="fechadas">${fs.filter(f => !SV.fichas.includes(f.id)).map(() => `<i>?</i>`).join("")}</div>`; }).join("")}`);
}
async function telaRanking() {
  const o = janela("jan", `<h2>Ranking</h2><div class="ident"><input id="r-nome" maxlength="20" placeholder="Seu nome" value="${esc(SV.nome)}"><input id="r-turma" maxlength="30" placeholder="Turma (opcional)" value="${esc(SV.turma)}"><button type="button" id="r-ok">Salvar</button></div><div class="abas"><button type="button" class="sel" data-aba="geral">Geral</button><button type="button" data-aba="semana">Desta semana</button><button type="button" data-aba="turma">Minha turma</button></div><div id="r-lista">Carregando…</div>`);
  $("r-ok").onclick = () => { SV.nome = $("r-nome").value.trim().slice(0, 20); SV.turma = $("r-turma").value.trim().slice(0, 30); salvar(); dica("Nome salvo"); if (SV.melhorSemana.pontos && SV.nome) RK.salvar({ nome: SV.nome, turma: SV.turma, pontos: SV.melhorSemana.pontos, distancia: 0, goiabas: 0 }).catch(() => {}); };
  let geral = [], semana = []; const pinta = aba => { const l = aba === "semana" ? semana : aba === "turma" ? geral.filter(r => SV.turma && r.turma === SV.turma) : geral; $("r-lista").innerHTML = l.length ? `<ol class="rank">${l.slice(0, 50).map((r, i) => `<li class="${r.nome === SV.nome ? "eu" : ""}"><b>${i + 1}</b><span>${esc(r.nome)}${r.turma ? `<small>${esc(r.turma)}</small>` : ""}</span><em>${fmt(r.pontos)}</em></li>`).join("")}</ol>` : `<p>Ninguém pontuou ainda${aba === "semana" ? " nesta semana" : aba === "turma" ? " na sua turma" : ""}. Seja o primeiro!</p>`; };
  o.querySelectorAll("[data-aba]").forEach(b => b.onclick = () => { o.querySelectorAll("[data-aba]").forEach(x => x.classList.toggle("sel", x === b)); pinta(b.dataset.aba); });
  try { [geral, semana] = await Promise.all([RK.listar(false), RK.listar(true)]); } catch {} pinta(o.querySelector("[data-aba].sel")?.dataset.aba || "geral");
}
function telaAjustes() {
  const o = janela("jan", `<h2>Ajustes</h2><div class="aj"><button type="button" id="aj-m">Música: ${SOM.SOM.musica ? "ligada" : "desligada"}</button><button type="button" id="aj-e">Efeitos: ${SOM.SOM.efeitos ? "ligados" : "desligados"}</button><button type="button" id="aj-i" class="aj-chave${SV.introVista ? "" : " on"}">Abertura na próxima corrida: <b>${SV.introVista ? "não" : "sim"}</b></button></div>
  <h3>Como jogar</h3><p>Deslize para a esquerda e para a direita para trocar de trilho, para cima para pular e para baixo para rolar. No computador, use as setas. Toque duas vezes para usar a boia salva-vidas.</p><p>Fuja da tromba d'água, pegue goiabas e fichas do Atlas, e conheça Papucaia, Japuíba e a Sede de Cachoeiras de Macacu, bairros da cidade do Rio e estados do Brasil.</p>`);
  $("aj-m").onclick = e => { const v = SOM.alternarMusica(); e.target.textContent = `Música: ${v ? "ligada" : "desligada"}`; };
  $("aj-e").onclick = e => { const v = SOM.alternarEfeitos(); e.target.textContent = `Efeitos: ${v ? "ligados" : "desligados"}`; };
  $("aj-i").onclick = e => { SV.introVista = !SV.introVista; salvar(); const b = e.currentTarget; b.classList.toggle("on", !SV.introVista); b.querySelector("b").textContent = SV.introVista ? "não" : "sim"; };
}

/* ================================================================= CONTA DO SITE */
function lerConta() { const j = window.AtlasConta?.jogador?.(); if (j && j.apelido) { SV.nome = String(j.apelido).slice(0, 20); SV.turma = (j.turma ? `${j.turma} – ${j.escola}` : j.escola || "").slice(0, 30); salvar(); } }
addEventListener("atlasjogador", e => { if ((SESS?.id || "") !== (e.detail?.jogador || "") && $("tela-menu") && !$("tela-menu").hidden) return location.reload(); lerConta(); });
import("../../assets/js/progresso.js?v=1").then(({ ligar, junta }) => { PROG = ligar({ jogo: "corre",
  ler: () => { const { nome, turma, ...r } = SV; return r; },
  juntar: (a, b) => { const [n, o] = junta.recente(a, b), r = { ...o, ...n };
    r.recorde = junta.max(a.recorde, b.recorde); r.partidas = junta.max(a.partidas, b.partidas); r.introVista = junta.ou(a.introVista, b.introVista);
    r.fichas = junta.uniao(a.fichas, b.fichas); r.nivel = junta.objMax(a.nivel, b.nivel);
    if (junta.max(a.conjunto, b.conjunto) > (+n.conjunto || 0)) { r.conjunto = o.conjunto; r.mult = o.mult; r.prog = o.prog; }
    const sa = a.melhorSemana || {}, sb = b.melhorSemana || {}; r.melhorSemana = sa.semana === sb.semana ? ((+sa.pontos || 0) >= (+sb.pontos || 0) ? sa : sb) : ((sa.semana || "") > (sb.semana || "") ? sa : sb);
    const pa = a.palavra || {}, pb = b.palavra || {}; r.palavra = pa.dia === pb.dia ? (pa.feita ? pa : pb.feita ? pb : ((+pa.letras || 0) >= (+pb.letras || 0) ? pa : pb)) : ((pa.dia || "") > (pb.dia || "") ? pa : pb);
    const mais = (+a.partidas || 0) !== (+b.partidas || 0) ? ((+a.partidas || 0) > (+b.partidas || 0) ? a : b) : n; r.goiabas = +mais.goiabas || 0; r.boias = "boias" in mais ? +mais.boias || 0 : (+n.boias || PADRAO_SAVE.boias);
    r._t = junta.max(a._t, b._t); return r; },
  aplicar: e => { Object.assign(SV, e); SV.nivel = { ...PADRAO_SAVE.nivel, ...SV.nivel }; try { localStorage.setItem(SAVE, JSON.stringify(SV)); } catch {} if ($("tela-menu") && !$("tela-menu").hidden) { try { atualizarMenu(); } catch {} } } }); }).catch(() => {});

/* ================================================================= INÍCIO */
function aplicarTextos() {
  const T = C.textos || {}, q = s => document.querySelector(s);
  if (T.subtitulo) q(".logo p").textContent = T.subtitulo;
  if (T.alertaTitulo) q(".al-topo").lastChild.textContent = " " + T.alertaTitulo;
  if (T.alertaTexto) q("#alerta b").textContent = T.alertaTexto;
  if (T.alertaDetalhe) q("#alerta p").textContent = T.alertaDetalhe;
  if (T.pego) q("#tela-continuar h2").textContent = T.pego;
}
async function iniciar() {
  try { aplicarTextos(); } catch (e) { console.warn(e); }
  ajustar(); aplicarTema(temaDaDistancia(0));
  const barra = $("carga-barra");
  try { await carregarSprites(p => barra.style.width = Math.round(p * 100) + "%"); }
  catch (e) { console.error(e); $("carga-txt").textContent = "Não foi possível carregar a Lontrilha."; return; }
  lerConta(); novaCorrida(); estado = "menu"; SPR.anim = "comemorar"; esconder("carga"); mostrar("tela-menu"); atualizarMenu();
  $("b-correr").onclick = () => { SOM.ligar(); SOM.fx.clique(); iniciarCorrida(SV.introVista); };
  $("b-missoes").onclick = telaMissoes; $("b-loja").onclick = telaLoja; $("b-album").onclick = telaAlbum; $("b-ranking").onclick = telaRanking; $("b-ajustes").onclick = telaAjustes;
  $("b-pausa").onclick = pausar; $("p-voltar").onclick = pausar; $("p-sair").onclick = () => { esconder("tela-pausa"); fimCorrida(); };
  $("fim-fichas").onclick = () => telaAlbum(); $("f-de-novo").onclick = () => { SOM.fx.clique(); iniciarCorrida(true); }; $("f-menu").onclick = voltarMenu;
  $("f-nome-ok").onclick = () => { SV.nome = $("f-nome-in").value.trim().slice(0, 20); SV.turma = $("f-turma-in").value.trim().slice(0, 30); salvar(); $("fim-nome").hidden = true; if (SV.nome) RK.salvar({ nome: SV.nome, turma: SV.turma, pontos: SV.melhorSemana.pontos, distancia: P.dist, goiabas: P.goiabas }).catch(() => {}); };
  $("pular-intro").onclick = () => { if (estado === "intro") comecarFuga(); };
  $("b-boia-hud").onclick = usarBoia;
  document.addEventListener("pointerdown", () => { SOM.ligar(); if (estado === "menu") SOM.musica("menu"); }, { once: true });
  requestAnimationFrame(quadro);
  if (PRV.auto) { D0 = Math.max(0, PRV.inicio); SV.introVista = true; iniciarCorrida(true); }
}
iniciar();
window.__corre = { perguntar, R, passo(n) { for (let i = 0; i < n && estado === "correndo"; i++) atualizarCorrida(1 / 60); }, P, SV, get estado() { return estado; }, iniciarCorrida, gesto, M, cena, obst, coletas, goiabas };
