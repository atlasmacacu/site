// ===== MUTIRÃO MACACU · DADOS DO TERRITÓRIO =====
// O relevo, os rios, o uso da terra, a geologia e os solos vêm dos mapas do Atlas Macacu
// já preparados para o Expedição Macacu (../expedicao/mapa). Aqui eles viram um mundo em escala de jogo.
//  • 1 unidade do mapa do Expedição ≈ 40,5 m. No Mutirão, 1 unidade do mapa = S unidades de jogo (≈ 8 m cada).
//    (Antes eram 10 unidades, ≈ 4 m: o município ficava grande demais para percorrer. Com 5, dá para circular por
//    todas as regiões mantendo a diversidade de relevo, rios, usos e patrimônios.)
//  • Altura: metros × K (com um leve exagero vertical para a serra impressionar).
export const S = 5;
const S0 = 10, R0 = S0 / S;   // os mapas detalhados (mundo/c_i_j.png e casas.json) foram feitos na escala antiga
export const ESCALA_MUNDO = 2; // versão da escala (salvamentos e servidores antigos não servem na escala nova)
export let K = 0.16;   // blocos por metro de altitude (1 bloco ≈ 8 m na horizontal; exagero vertical ≈ 1,3×)
export const BASE = "../expedicao/mapa/";
export const NOMES = {
  usos: ["–", "Floresta (Mata Atlântica)", "Pasto e lavoura", "Área urbana", "Rio", "Afluente", "Afluente", "Afluente", "Área úmida (brejo)", "Afloramento rochoso"],
  // Atlas Macacu: mapa geológico (p. 54), padrões de relevo (p. 64) e solos (p. 71)
  geo: ["Depósito sedimentar aluvionar (Quaternário)", "Depósito de tálus", "Rochas plutônicas alcalinas (Soarinho)", "Granito Caju", "Granito Nova Friburgo",
    "Metagabro (Gleba Ribeira)", "Gnaisses da Suíte Cordeiro", "Granitoides da Suíte Cassorotiba", "Granitoides da Suíte Imbé", "Gnaisses do Complexo Rio Negro",
    "Quartzito (Grupo São Fidélis)", "Anfibolito (Grupo São Fidélis)", "Biotita gnaisse (Grupo São Fidélis)", "Granada gnaisse (Grupo São Fidélis)"],
  rel: ["Altos platôs", "Escarpas da Serra dos Órgãos", "Domínio serrano", "Morros altos", "Rampas de colúvio com tálus", "Rampas de alúvio-colúvio", "Colinas", "Morros baixos",
    "Baixadas alúvio-coluvionares", "Planícies de inundação (várzeas)", "Planícies fluviomarinhas"],
  solo: ["Afloramento rochoso", "Cambissolo Háplico", "Gleissolo", "Latossolo Vermelho-Amarelo", "Argissolo Vermelho-Amarelo", "Neossolo Litólico", "Neossolo Flúvico", "Planossolo"],
};

export const M = { D: null, GW: 0, GH: 0, P: 2, DW: 1000, DH: 978.4, alt: null, grade: null, lito: null, agua: null, AGW: 0, AGH: 0, mPorUn: 40.54, W: 0, H: 0, pat: [] };

async function pixels(url) {
  const img = new Image(); img.crossOrigin = "anonymous"; img.src = url; await img.decode();
  const c = document.createElement("canvas"); c.width = img.width; c.height = img.height;
  const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(img, 0, 0);
  return { px: x.getImageData(0, 0, img.width, img.height).data, w: img.width, h: img.height };
}

export async function carregarMapa(progresso = () => {}) {
  progresso("lendo o mapa do Atlas", 0.05);
  const D = await (await fetch(BASE + "dados.json?v=16")).json();
  M.D = D; M.GW = D.GW; M.GH = D.GH; M.P = D.P; M.DW = D.DW; M.DH = D.DH; if (D.unkm) M.mPorUn = 1000 / D.unkm;
  progresso("relevo, rios e solos", 0.3);
  const [pa, pg, pl, pf] = await Promise.all([pixels(BASE + "altitude.png?v=7"), pixels(BASE + "grade.png?v=7"), pixels(BASE + "lito.png?v=1"), pixels(BASE + "afl.png?v=6")]);
  MUNDO.meta = await (await fetch("mundo/meta.json")).json(); for (const [i, j] of MUNDO.meta.tiles) MUNDO.existe.add(i + "," + j);
  MUNDO.casas = await (await fetch("mundo/casas.json")).json(); indexarCasas();
  MUNDO.cores = await pixels("mundo/cores.png");
  const n = M.GW * M.GH;
  M.afl = new Uint8Array(n); for (let i = 0; i < n; i++) M.afl[i] = pf.px[i * 4];
  M.alt = new Float32Array(n); M.grade = new Uint8Array(n * 3); M.lito = new Uint8Array(n * 3);
  for (let i = 0; i < n; i++) {
    M.alt[i] = (pa.px[i * 4] * 256 + pa.px[i * 4 + 1]) / 10;
    M.grade[i * 3] = pg.px[i * 4]; M.grade[i * 3 + 1] = pg.px[i * 4 + 1]; M.grade[i * 3 + 2] = pg.px[i * 4 + 2];
    M.lito[i * 3] = pl.px[i * 4]; M.lito[i * 3 + 1] = pl.px[i * 4 + 1]; M.lito[i * 3 + 2] = pl.px[i * 4 + 2];
  }
  M.W = M.DW * S; M.H = M.DH * S; montarRiosNomeados(); montarRodovias();
  progresso("patrimônios", 0.45);
  try {
    const P = await (await fetch("../patrimonios/dados/patrimonios.json")).json();
    M.pat = P.itens.filter(p => p.lat && p.lon).map(p => { const [x, z] = latlon(p.lat, p.lon); return { ...p, x, z }; }).filter(p => p.x > 0 && p.z > 0 && p.x < M.W && p.z < M.H);
  } catch (e) { console.warn("patrimônios", e); }
  return M;
}

// lat/lon (graus) → coordenadas de jogo. Ajuste afim com os rios e as rodovias da base do Atlas Macacu
// (patrimonios/dados/base.json) contra o mapa do Expedição: erro mediano de 0,1 unidade (≈ 4 m). A conversão
// antiga, por uma projeção aproximada, deslocava os patrimônios em até 7 unidades (≈ 35 blocos) em relação
// às rodovias, aos rios e às ruas do jogo.
export function latlon(lat, lon) {
  return [(2530.167648 * lon + 0.327067 * lat + 108640.344558) * S, (0.511665 * lon - 2741.405114 * lat - 61229.514351) * S];
}

// ---------- amostragem (coordenadas de jogo) ----------
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
function bil(arr, w, h, fx, fz, stride = 1, off = 0) {
  fx = clamp(fx, 0, w - 1.001); fz = clamp(fz, 0, h - 1.001);
  const i = fx | 0, j = fz | 0, tx = fx - i, tz = fz - j, k = j * w + i;
  const a = arr[k * stride + off], b = arr[(k + 1) * stride + off], c = arr[(k + w) * stride + off], d = arr[(k + w + 1) * stride + off];
  return (a * (1 - tx) + b * tx) * (1 - tz) + (c * (1 - tx) + d * tx) * tz;
}
export function celula(x, z) { const gx = clamp(Math.round(x / S / M.P), 0, M.GW - 1), gz = clamp(Math.round(z / S / M.P), 0, M.GH - 1); return gz * M.GW + gx; }
export const altitude = (x, z) => bil(M.alt, M.GW, M.GH, x / S / M.P, z / S / M.P);       // metros
// uso antigo (para bichos, queimadas e textos): 1 mata, 2 pasto, 3 urbano, 8 brejo, 9 rocha, 0 água
const USO_DE = [2, 1, 2, 2, 3, 0, 3, 3, 3, 1, 9, 8, 2, 3, 2, 2];
export const uso = (x, z) => { const c = classe(x, z); return c === 255 ? 2 : USO_DE[c]; };
export const relevo = (x, z) => M.grade[celula(x, z) * 3 + 1];
export const bacia = (x, z) => M.grade[celula(x, z) * 3];
export const geo = (x, z) => M.lito[celula(x, z) * 3];
export const rel = (x, z) => M.lito[celula(x, z) * 3 + 1];
export const solo = (x, z) => M.lito[celula(x, z) * 3 + 2];
export const aguaMapa = (x, z) => classe(x, z) === 5 ? 1 : 0;

// ruído suave determinístico
function h2(i, j) { let n = i * 374761393 + j * 668265263; n = (n ^ (n >>> 13)) * 1274126177; return ((n ^ (n >>> 16)) >>> 0) / 4294967296; }
export const hash = h2;
export function ruido(x, z) {
  const i = Math.floor(x), j = Math.floor(z), tx = x - i, tz = z - j, sx = tx * tx * (3 - 2 * tx), sz = tz * tz * (3 - 2 * tz);
  const a = h2(i, j), b = h2(i + 1, j), c = h2(i, j + 1), d = h2(i + 1, j + 1);
  return (a + (b - a) * sx) * (1 - sz) + (c + (d - c) * sx) * sz - 0.5;
}
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// altura natural (inteira, em blocos) da superfície: relevo do Atlas + um pouco de ondulação nos morros
export function alturaNat(x, z) {
  const c = casaEm(x, z); if (c) return c.piso;
  const rv = rodoviaEm(x, z); if (rv && rv.d < rv.r.hw + 0.6) return Math.round(rv.h);
  const q = casaEm(x, z, 1); if (q) { const c = classe(x, z); if (c !== 5 && c !== 13) return q.piso; }   // quintalzinho de 1 bloco em volta da casa, no nível do piso
  return alturaBase(x, z);
}
// altura do terreno sem as casas (relevo + aterro e corte das rodovias)
export function alturaBase(x, z) {
  const rv = rodoviaEm(x, z); if (rv) { const hr = Math.round(rv.h); if (rv.d < rv.r.hw + 0.6) return hr;
    const t = Math.min(1, (rv.d - rv.r.hw - 0.6) / 6); return Math.round(hr * (1 - t) + alturaSuave(x, z) * t); }   // aterro e corte suaves na beira da pista
  return alturaSuave(x, z);
}
// piso da casa: no nível do chão em frente à porta (antes era o meio do terreno, e em encosta ou na beira de
// rodovia a porta ficava enterrada). A porta dá para o quintal, que fica no mesmo nível.
export function pisoDe(o) {
  const fx = o.rot === 1 ? 1 : o.rot === 3 ? -1 : 0, fz = o.rot === 0 ? -1 : o.rot === 2 ? 1 : 0;
  const mx = Math.round((o.x0 + o.x1) / 2), mz = Math.round((o.z0 + o.z1) / 2);
  const px = fz ? mx : (fx === 1 ? o.x1 + 2 : o.x0 - 2), pz = fx ? mz : (fz === 1 ? o.z1 + 2 : o.z0 - 2);
  let h = alturaBase(px, pz);
  if (temRio(px, pz)) h = Math.max(h, alturaSuave(o.x, o.z));   // porta virada para a água: usa o meio do terreno
  // em encosta forte, a casa sobe 1 bloco (um degrau na porta, que o personagem sobe sozinho) para não ficar num buraco
  let topo = -1e9; for (const x of [o.x0 - 2, mx, o.x1 + 2]) for (const z of [o.z0 - 2, mz, o.z1 + 2]) if (x !== mx || z !== mz) topo = Math.max(topo, alturaBase(x, z));
  if (topo - h >= 4) h += 1;
  return h;
}
export function alturaSuave(x, z) {
  const m = altitude(x, z), r = rel(x, z);
  const amp = r >= 1 && r <= 3 ? 3 : r <= 5 && r >= 4 ? 1.8 : r === 7 || r === 8 ? 1.2 : 0.35;
  return Math.round(m * K + ruido(x * 0.03, z * 0.03) * amp + ruido(x * 0.11, z * 0.11) * amp * 0.25);
}
export const temRio = (x, z) => classe(x, z) === 5;
// planícies que alagam nas cheias
export function alagavel(x, z) { const r = rel(x, z); return r === 10 || r === 11; }   // só as várzeas e planícies fluviomarinhas (não toda a baixada)
export const dentro = (x, z) => x > 2 && z > 2 && x < M.W - 2 && z < M.H - 2;

// ---------- mundo detalhado (mapas do Atlas: uso INEA, rios IBGE, vias e imagem de satélite) ----------
// classes: 0 fora · 1 mata · 2 pasto · 3 solo exposto/lavoura · 4 urbano · 5 água · 6 estrada de terra · 7 asfalto · 8 rua
//          9 eucalipto · 10 campo de altitude/rocha · 11 brejo · 12 areia · 13 ponte. Bits altos: densidade de árvores (satélite).
export const MUNDO = { meta: null, existe: new Set(), tiles: new Map(), pend: new Map(), casas: [], cores: null };
export function tileDe(x, z) { const T = 1024; return [Math.floor(x * R0 / T), Math.floor(z * R0 / T)]; }
export function carregarTile(i, j) {
  const k = i + "," + j; if (MUNDO.tiles.has(k)) return Promise.resolve(MUNDO.tiles.get(k));
  if (!MUNDO.existe.has(k)) { MUNDO.tiles.set(k, null); return Promise.resolve(null); }
  if (MUNDO.pend.has(k)) return MUNDO.pend.get(k);
  const p = pixels(`mundo/c_${i}_${j}.png`).then(d => { const a = new Uint8Array(512 * 512); for (let q = 0; q < a.length; q++) a[q] = d.px[q * 4]; MUNDO.tiles.set(k, a); MUNDO.pend.delete(k); return a; })
    .catch(e => { console.warn("tile", k, e); MUNDO.tiles.set(k, null); MUNDO.pend.delete(k); return null; });
  MUNDO.pend.set(k, p); return p;
}
export function tilePronto(x, z) { const [i, j] = tileDe(x, z); return MUNDO.tiles.has(i + "," + j); }
function byteEm(x, z) {
  x *= R0; z *= R0;
  const i = Math.floor(x / 1024), j = Math.floor(z / 1024), t = MUNDO.tiles.get(i + "," + j);
  if (t === undefined) return 255; if (t === null) return 0;
  return t[(Math.floor(z / 2) - j * 512) * 512 + (Math.floor(x / 2) - i * 512)];
}
// Só ficam no mundo os rios com nome (os principais e os afluentes nomeados no mapa do Expedição).
// Os córregos sem nome viram terra firme, para o jogo ficar mais fácil de percorrer.
let NOMEADO = null;
// RIOS COM NOME, DESENHADOS PELO TRAÇADO (vetor): os rios principais (Macacu, Guapiaçu, São João) pelas linhas do
// Expedição e os afluentes com nome pela grade do mapa de afluentes do Atlas. Assim os rios ficam contínuos, da
// nascente à foz, com a largura certa, e cada trecho sabe o próprio nome (antes vinham só da imagem e ficavam
// picotados na escala menor).
const SEG = new Map(), BK = 32; let segN = 0;
function addSeg(x1, z1, x2, z2, w, rio) {
  const dx = x2 - x1, dz = z2 - z1, L2 = dx * dx + dz * dz || 1, sg = { x1, z1, dx, dz, L2, w, rio };
  for (let a = Math.floor((Math.min(x1, x2) - w - 2) / BK); a <= Math.floor((Math.max(x1, x2) + w + 2) / BK); a++)
    for (let b = Math.floor((Math.min(z1, z2) - w - 2) / BK); b <= Math.floor((Math.max(z1, z2) + w + 2) / BK); b++) { const k = a * 100003 + b; let l = SEG.get(k); if (!l) SEG.set(k, l = []); l.push(sg); }
  segN++;
}
export function montarRiosNomeados() {
  const G = M.GW, H = M.GH, n = new Uint8Array(G * H), marca = (gx, gz, r) => { for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) { const x = gx + a, z = gz + b; if (x >= 0 && z >= 0 && x < G && z < H) n[z * G + x] = 1; } };
  for (let i = 0; i < G * H; i++) if (M.afl[i]) marca(i % G, Math.floor(i / G), 1);
  for (const r of M.D.rios) for (const p of r.p) marca(Math.round(p[0] / M.P), Math.round(p[1] / M.P), 2);
  NOMEADO = n;
  // traçado dos principais
  SEG.clear(); segN = 0;
  for (const r of M.D.rios) { const w = /Macacu|Guapia/.test(r.n) ? 2.8 : 2.2, rio = { nome: r.n, tipo: "principal" };
    for (let i = 1; i < r.p.length; i++) addSeg(r.p[i - 1][0] * S, r.p[i - 1][1] * S, r.p[i][0] * S, r.p[i][1] * S, w, rio); }
  // afluentes: liga as células vizinhas da grade que têm o mesmo afluente
  const AF = M.D.afluentes.map((a, i) => ({ nome: a.nome, tipo: "afluente", km: a.km, info: a, i })), U = M.P * S;
  for (let gz = 0; gz < H; gz++) for (let gx = 0; gx < G; gx++) { const v = M.afl[gz * G + gx]; if (!v || !AF[v - 1]) continue;
    const w = (AF[v - 1].km || 0) > 12 ? 1.5 : 1.1;
    for (const [a, b] of [[1, 0], [0, 1], [1, 1], [1, -1]]) { const x = gx + a, z = gz + b; if (x < 0 || z < 0 || x >= G || z >= H) continue; const u = M.afl[z * G + x];
      if (u === v || (u && Math.abs(a) + Math.abs(b) === 1)) addSeg(gx * U, gz * U, x * U, z * U, w, AF[(u === v ? v : Math.min(u, v)) - 1] || AF[v - 1]); } }
}
// trecho de rio com nome mais perto (até w + folga); devolve { rio, d, w } ou null
export function rioVetor(x, z, folga = 0) {
  const l = SEG.get(Math.floor(x / BK) * 100003 + Math.floor(z / BK)); if (!l) return null; let best = null, bd = 1e9;
  for (const s of l) { let t = ((x - s.x1) * s.dx + (z - s.z1) * s.dz) / s.L2; t = t < 0 ? 0 : t > 1 ? 1 : t; const ex = s.x1 + s.dx * t - x, ez = s.z1 + s.dz * t - z, d = Math.sqrt(ex * ex + ez * ez) - s.w;
    if (d < bd) { bd = d; best = s; } }
  return best && bd <= folga ? { rio: best.rio, d: bd + best.w, w: best.w } : null;
}
// pontes (estrada cruzando rio com nome) perto de um ponto: para as placas azuis com o nome do rio
const pontesCache = new Map();
export function pontesPerto(x, z, raio = 110) {
  const out = [];
  for (let a = Math.floor((x - raio) / BK); a <= Math.floor((x + raio) / BK); a++) for (let b = Math.floor((z - raio) / BK); b <= Math.floor((z + raio) / BK); b++) {
    const k = a * 100003 + b; if (!pontesCache.has(k)) { const l = SEG.get(k); if (!l) { pontesCache.set(k, []); continue; } let pronto = true; const achadas = [];
      for (const s of l) { const L = Math.sqrt(s.L2); for (let t = 0; t <= L; t += 2) { const px = s.x1 + s.dx * t / L, pz = s.z1 + s.dz * t / L; if (Math.floor(px / BK) !== a || Math.floor(pz / BK) !== b) continue;
        const by = byteEm(px, pz); if (by === 255) { pronto = false; continue; } const c = by & 15; if (c === 6 || c === 7 || c === 8 || c === 13) achadas.push({ x: px, z: pz, rio: s.rio, nx: -s.dz / L, nz: s.dx / L }); } }
      if (!pronto) { for (const p of achadas) out.push(p); continue; } pontesCache.set(k, achadas); }
    for (const p of pontesCache.get(k)) out.push(p); }
  const fica = []; for (const p of out) if (!fica.some(q => q.rio.nome === p.rio.nome && Math.hypot(q.x - p.x, q.z - p.z) < 40)) fica.push(p); return fica;
}
export const rioNomeado = (x, z) => !NOMEADO || NOMEADO[Math.min(M.GH - 1, Math.max(0, Math.round(z / S / M.P))) * M.GW + Math.min(M.GW - 1, Math.max(0, Math.round(x / S / M.P)))] === 1;
const terraVizinha = (x, z) => { for (const [a, d] of [[5, 0], [-5, 0], [0, 5], [0, -5], [9, 9], [-9, -9]]) { const q = byteEm(x + a, z + d); if (q !== 255 && (q & 15) !== 5 && (q & 15) !== 13) return (q & 15) === 6 || (q & 15) === 7 || (q & 15) === 8 ? 2 : q & 15; } return 2; };
export const classe = (x, z) => { const b = byteEm(x, z); if (b === 255) return 255; const c = b & 15;
  // rodovias (RJ-116, RJ-122...) e as avenidas de acesso aos núcleos urbanos: pista larga, ponte sobre os rios
  const rv = rodoviaEm(x, z); if (rv && rv.d < rv.r.hw) return rioVetor(x, z, 0.8) || (c === 5 && rioNomeado(x, z)) ? 13 : rv.r.cl;
  // margem um pouco irregular para o rio não parecer um cano
  const v = rioVetor(x, z, 0.6 * (hash(Math.floor(x / 3), Math.floor(z / 3)) - 0.4));
  if (v) return 5;   // ponte só onde passa uma via do traçado (tratado acima)
  if (c === 5 || c === 13) { if (rioNomeado(x, z) && rioVetor(x, z, 4)) return 5;   // trechos largos do rio (perto do traçado) continuam
    return terraVizinha(x, z); }
  // estradas e ruas vêm só do traçado (vias.js e rodovias.js): as que estavam pintadas na imagem de satélite não batiam
  // com o traçado e deixavam pedaços soltos e pistas paralelas. Onde só a imagem tinha estrada, volta a ser chão.
  if (c === 6 || c === 7) return 2;
  if (c === 8) return 4;
  return c; };
export const densidade = (x, z) => { const b = byteEm(x, z); return b === 255 ? 0 : b >> 4; };
// casas (geradas ao longo das ruas, onde a imagem de satélite mostra telhados)
const CASAS_IDX = new Map();
function indexarCasas() {
  // casas.json está na escala antiga: as posições encolhem e as casas que ficariam encavaladas saem
  const ocup = new Set(), livre = (x0, z0, x1, z1) => { for (let a = Math.floor(x0 / 2); a <= Math.floor(x1 / 2); a++) for (let b = Math.floor(z0 / 2); b <= Math.floor(z1 / 2); b++) if (ocup.has(a + "," + b)) return false; return true; };
  // (casas grandes encolhem um pouco, para caber mais gente nos bairros sem encavalar)
  MUNDO.casas = MUNDO.casas.map(c => [c[0] / R0, c[1] / R0, Math.min(c[2], 6), Math.min(c[3], 6), ...c.slice(4)]).filter(c => { const x0 = Math.round(c[0] - c[2] / 2) - 1, z0 = Math.round(c[1] - c[3] / 2) - 1, x1 = x0 + c[2] + 1, z1 = z0 + c[3] + 1;
    if (!livre(x0, z0, x1, z1)) return false; for (let a = Math.floor(x0 / 2); a <= Math.floor(x1 / 2); a++) for (let b = Math.floor(z0 / 2); b <= Math.floor(z1 / 2); b++) ocup.add(a + "," + b); return true; });
  for (const c of MUNDO.casas) { const [x, z, w, l] = c; const o = { x, z, w, l, rot: c[4], cor: c[5], teto: c[6], and: c[7], x0: Math.round(x - w / 2), z0: Math.round(z - l / 2) }; o.x1 = o.x0 + w - 1; o.z1 = o.z0 + l - 1; o.piso = null;
    for (let a = Math.floor(o.x0 / 64); a <= Math.floor(o.x1 / 64); a++) for (let b = Math.floor(o.z0 / 64); b <= Math.floor(o.z1 / 64); b++) { const k = a + "," + b; if (!CASAS_IDX.has(k)) CASAS_IDX.set(k, []); CASAS_IDX.get(k).push(o); } }
}
// tira as casas que ficariam em cima de um patrimônio (o patrimônio tem prioridade)
export function tirarCasasEm(areas) {
  const bate = o => areas.some(a => o.x1 >= a.x0 && o.x0 <= a.x1 && o.z1 >= a.z0 && o.z0 <= a.z1);
  for (const [k, l] of CASAS_IDX) CASAS_IDX.set(k, l.filter(o => !bate(o)));
  MUNDO.casas = MUNDO.casas.filter(c => { const x0 = Math.round(c[0] - c[2] / 2), z0 = Math.round(c[1] - c[3] / 2); return !bate({ x0, z0, x1: x0 + c[2] - 1, z1: z0 + c[3] - 1 }); });
}
export function casaEm(x, z, margem = 0) {
  const l = CASAS_IDX.get(Math.floor(x / 64) + "," + Math.floor(z / 64)); if (!l) return null;
  for (const o of l) if (x >= o.x0 - margem && x <= o.x1 + margem && z >= o.z0 - margem && z <= o.z1 + margem) { if (o.piso === null) o.piso = pisoDe(o); return o; }
  return null;
}
export function casasPerto(x0, z0, x1, z1) { const s = new Set(); for (let a = Math.floor(x0 / 64); a <= Math.floor(x1 / 64); a++) for (let b = Math.floor(z0 / 64); b <= Math.floor(z1 / 64); b++) for (const o of CASAS_IDX.get(a + "," + b) || []) { if (o.piso === null) o.piso = pisoDe(o); s.add(o); } return [...s]; }

// ---------- nomes de lugar ----------
export function localidadeMaisProxima(x, z) {
  let best = null, bd = 1e18;
  for (const l of M.D.locs) { const dx = l.x * S - x, dz = l.y * S - z, d = dx * dx + dz * dz; if (d < bd) { bd = d; best = l; } }
  return best ? { nome: best.n, dist: Math.sqrt(bd) } : { nome: "Cachoeiras de Macacu", dist: 0 };
}
export function rioMaisProximo(x, z, raio = 60) {
  { const v = rioVetor(x, z, Math.min(raio, 30)); if (v) return { nome: v.rio.nome, info: v.rio.info }; }
  let best = null, bd = raio * raio;
  for (const r of M.D.rios) for (let i = 0; i < r.p.length; i += 2) { const dx = r.p[i][0] * S - x, dz = r.p[i][1] * S - z, d = dx * dx + dz * dz; if (d < bd) { bd = d; best = { nome: r.n }; } }
  if (!best) for (const a of M.D.afluentes) for (const p of [a.nasc, a.foz]) { const dx = p[0] * S - x, dz = p[1] * S - z, d = dx * dx + dz * dz; if (d < bd) { bd = d; best = { nome: a.nome, info: a }; } }
  return best;
}


// em qual rio a pessoa está: principal (Macacu, Guapiaçu, São João) ou afluente com nome (mapa do Atlas)
export function rioAqui(x, z) {
  { const v = rioVetor(x, z, 14); if (v) { const bac = M.D.bacias[bacia(x, z)] || ""; return v.rio.tipo === "principal" ? { nome: v.rio.nome, tipo: "principal", bacia: bac } : { nome: v.rio.nome, tipo: "afluente", km: v.rio.km, altNasc: v.rio.info.altNasc, desagua: v.rio.info.desagua, bacia: bac, info: v.rio.info }; } }
  const gx = Math.round(x / S / M.P), gz = Math.round(z / S / M.P);
  let best = null, bd = 28 * 28;
  for (const r of M.D.rios) for (let i = 0; i < r.p.length; i += 2) { const dx = r.p[i][0] * S - x, dz = r.p[i][1] * S - z, d = dx * dx + dz * dz; if (d < bd) { bd = d; best = r; } }
  const bac = M.D.bacias[bacia(x, z)] || "";
  if (best) return { nome: best.n, tipo: "principal", bacia: bac };
  for (let r = 0; r <= 1; r++) for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) { const ix = gx + a, iz = gz + b; if (ix < 0 || iz < 0 || ix >= M.GW || iz >= M.GH) continue; const v = M.afl[iz * M.GW + ix]; if (v && M.D.afluentes[v - 1]) { const af = M.D.afluentes[v - 1]; return { nome: af.nome, tipo: "afluente", km: af.km, altNasc: af.altNasc, desagua: af.desagua, bacia: bac }; } }
  return { nome: "Córrego sem nome", tipo: "corrego", bacia: bac };
}

// ---------------- rodovias ----------------
// A pista é desenhada por cima do mapa: cada rodovia vira uma faixa de pontos a cada 2 unidades, com a altura do
// relevo suavizada (sem degraus, rampa máxima de 1 bloco a cada 3) para o verdinho e os jogadores passarem.
// Os núcleos urbanos (Sede, Papucaia e Japuíba) ganham uma avenida asfaltada até a RJ-116.
import { RODOVIAS } from "./rodovias.js";
import { VIAS } from "./vias.js";
export const ROD = { lista: [], buckets: new Map() };
const RBK = 32;
export const NUCLEOS = ["Sede", "Japuíba", "Papucaia"];
// altura do relevo "alisada" (média num raio de 6 unidades): a mesma para todas as vias, então os cruzamentos se encontram na mesma altura
const HS = new Map();
function hSuave(x, z) { const gx = Math.round(x / 2), gz = Math.round(z / 2), k = gx * 100000 + gz; let v = HS.get(k);
  if (v === undefined) { let sm = 0, c = 0; for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) { const m = altitude(gx * 2 + a * 3, gz * 2 + b * 3); if (m > -1e3) { sm += m; c++; } } v = c ? sm / c * K : 0; HS.set(k, v); }
  return v; }
// pav: 1 = asfalto (classe 7), 0 = terra (classe 6), 2 = rua calçada (classe 8); rod = rodovia estadual (faixa no meio, ônibus mais rápido)
function addRodovia(nome, nomePop, pav, hw, pts, rod = false) {
  const r = { n: nome, nome: nomePop, pav, cl: pav === 1 ? 7 : pav === 2 ? 8 : 6, rod, hw, p: [], h: [], q: pts };
  for (let i = 0; i < pts.length - 1; i++) { const [ax, az] = pts[i], [bx, bz] = pts[i + 1], L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.ceil(L / 2));
    for (let k = 0; k < n; k++) r.p.push([ax + (bx - ax) * k / n, az + (bz - az) * k / n]); }
  r.p.push(pts[pts.length - 1]);
  let h = r.p.map(([x, z]) => hSuave(x, z));
  if (rod) for (let pass = 0; pass < 3; pass++) h = h.map((_, i) => { let sm = 0, c = 0; for (let j = Math.max(0, i - 8); j <= Math.min(h.length - 1, i + 8); j++) { sm += h[j]; c++; } return sm / c; });
  const rampa = rod ? 0.45 : nome === "trilha" ? 1.2 : 0.8;   // rodovia mais suave (degraus mais longos); trilha pode ser íngreme
  for (let i = 1; i < h.length; i++) h[i] = Math.max(Math.min(h[i], h[i - 1] + rampa), h[i - 1] - rampa);   // 2 unidades por ponto: até 1 bloco a cada 3
  for (let i = h.length - 2; i >= 0; i--) h[i] = Math.max(Math.min(h[i], h[i + 1] + rampa), h[i + 1] - rampa);
  r.h = h; const id = ROD.lista.push(r) - 1;
  for (let i = 0; i < r.p.length - 1; i++) { const [ax, az] = r.p[i], [bx, bz] = r.p[i + 1], m = hw + 7;
    for (let a = Math.floor((Math.min(ax, bx) - m) / RBK); a <= Math.floor((Math.max(ax, bx) + m) / RBK); a++) for (let b = Math.floor((Math.min(az, bz) - m) / RBK); b <= Math.floor((Math.max(az, bz) + m) / RBK); b++) {
      const k = a + "," + b; if (!ROD.buckets.has(k)) ROD.buckets.set(k, []); ROD.buckets.get(k).push([id, i]); } }
  return r;
}
// ponto mais perto numa rodovia (por nome, ou qualquer uma)
export function pontoRodovia(x, z, nome, raio = 1e9) {
  let best = null;
  for (const r of ROD.lista) { if (nome && r.n !== nome) continue; for (let i = 0; i < r.p.length; i++) { const d = Math.hypot(r.p[i][0] - x, r.p[i][1] - z); if (d < raio && (!best || d < best.d)) best = { x: r.p[i][0], z: r.p[i][1], d, r, i }; } }
  return best;
}
// trilha de terra (patrimônios naturais longe das estradas): entra na malha de vias, então vira chão de terra batida,
// aparece no GPS e no mapa. Chamada depois de montarRodovias, antes de o mundo começar a ser montado.
export function addTrilha(nome, pts) { const r = addRodovia("trilha", nome, 0, 1.1, pts); rodCache.clear(); return r; }
export function montarRodovias() {
  ROD.lista.length = 0; ROD.buckets.clear();
  for (const r of RODOVIAS) addRodovia(r.n, r.nome, r.pav, r.pav ? 3.6 : 2.6, r.p.map(([x, y]) => [x * S, y * S]), true);
  for (const v of VIAS) addRodovia("via", v.n, v.t === "pav" ? 1 : v.t === "rua" ? 2 : 0, v.t === "rua" ? 1.8 : 2.1, v.p.map(([x, y]) => [x * S, y * S]));
  for (const n of NUCLEOS) { const l = M.D.locs.find(q => q.n === n); if (!l) continue; const x = l.x * S + 6.5, z = l.y * S - 1, alvo = pontoRodovia(x, z, "RJ-116");
    if (alvo && alvo.d > 6) addRodovia("acesso", "Avenida de acesso à RJ-116 (" + n + ")", 1, 2.4, [[x, z], [alvo.x, alvo.z]]); }
  arrumarCasasNasVias();

}
// via mais perto de um ponto (sem cache), com a direção para fora da pista
function viaPerto(x, z) {
  const lst = ROD.buckets.get(Math.floor(x / RBK) + "," + Math.floor(z / RBK)); let best = null;
  if (lst) for (const [id, i] of lst) { const r = ROD.lista[id], [ax, az] = r.p[i], [bx, bz] = r.p[i + 1], dx = bx - ax, dz = bz - az, L = dx * dx + dz * dz || 1;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L)), px = ax + dx * t, pz = az + dz * t, d = Math.hypot(px - x, pz - z), folga = d - r.hw;
    if (!best || folga < best.folga) best = { d, folga, r, nx: d > 0.01 ? (x - px) / d : -dz / Math.sqrt(L), nz: d > 0.01 ? (z - pz) / d : dx / Math.sqrt(L) }; }
  return best;
}
// as casas vêm de outra base (o desenho das casas do mapa): onde uma rua passa por cima, a casa é empurrada para a beira da rua;
// só sai se não houver lugar livre por perto
const ESPIRAL = []; for (let a = -9; a <= 9; a++) for (let b = -9; b <= 9; b++) if (a || b) ESPIRAL.push([a, b]); ESPIRAL.sort((p, q) => Math.hypot(...p) - Math.hypot(...q));
function arrumarCasasNasVias() {
  const ocup = new Set(), cel = (x0, z0, x1, z1, f) => { for (let a = Math.floor(x0 / 2); a <= Math.floor(x1 / 2); a++) for (let b = Math.floor(z0 / 2); b <= Math.floor(z1 / 2); b++) if (f(a + "," + b) === false) return false; return true; };
  const caixa = (x, z, w, l) => { const x0 = Math.round(x - w / 2), z0 = Math.round(z - l / 2); return [x0, z0, x0 + w - 1, z0 + l - 1]; };
  const naPista = (x, z, w, l) => { const [x0, z0, x1, z1] = caixa(x, z, w, l); for (const [px, pz] of [[x0, z0], [x1 + 1, z0], [x0, z1 + 1], [x1 + 1, z1 + 1], [x, z], [x, z0], [x, z1 + 1], [x0, z], [x1 + 1, z]]) { const v = viaPerto(px, pz); if (v && v.folga < 0.6) return v; } return null; };
  const fica = [];
  for (const c of MUNDO.casas) { let [x, z, w, l] = c, ok = false;
    if (!naPista(x, z, w, l)) ok = true;
    else for (const [dx, dz] of ESPIRAL) { if (naPista(c[0] + dx, c[1] + dz, w, l)) continue; const [a0, b0, a1, b1] = caixa(c[0] + dx, c[1] + dz, w, l); if (!cel(a0, b0, a1, b1, k => !ocup.has(k))) continue; x = c[0] + dx; z = c[1] + dz; ok = true; break; }
    if (!ok) { ROD.semLugar = (ROD.semLugar || 0) + 1; continue; } const [x0, z0, x1, z1] = caixa(x, z, w, l);
    if (!cel(x0, z0, x1, z1, k => !ocup.has(k))) { ROD.encavalada = (ROD.encavalada || 0) + 1; continue; } cel(x0, z0, x1, z1, k => { ocup.add(k); });
    fica.push([x, z, ...c.slice(2)]); }
  MUNDO.casas = fica; CASAS_IDX.clear();
  for (const c of MUNDO.casas) { const [x, z, w, l] = c; const o = { x, z, w, l, rot: c[4], cor: c[5], teto: c[6], and: c[7], x0: Math.round(x - w / 2), z0: Math.round(z - l / 2) }; o.x1 = o.x0 + w - 1; o.z1 = o.z0 + l - 1; o.piso = null;
    for (let a = Math.floor(o.x0 / 64); a <= Math.floor(o.x1 / 64); a++) for (let b = Math.floor(o.z0 / 64); b <= Math.floor(o.z1 / 64); b++) { const k = a + "," + b; if (!CASAS_IDX.has(k)) CASAS_IDX.set(k, []); CASAS_IDX.get(k).push(o); } }
}
// a rodovia que passa aqui (até a beira do aterro): distância ao eixo, altura da pista e o lado (para a faixa do meio)
const rodCache = new Map();
export function rodoviaEm(x, z) {
  const ck = Math.floor(x * 2) + "," + Math.floor(z * 2); if (rodCache.has(ck)) return rodCache.get(ck);
  const lst = ROD.buckets.get(Math.floor(x / RBK) + "," + Math.floor(z / RBK)); let best = null;
  if (lst) for (const [id, i] of lst) { const r = ROD.lista[id], [ax, az] = r.p[i], [bx, bz] = r.p[i + 1], dx = bx - ax, dz = bz - az, L = dx * dx + dz * dz || 1;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L)), d = Math.hypot(ax + dx * t - x, az + dz * t - z);
    if (d < r.hw + 6.6 && (!best || d < best.d - 0.01 || (Math.abs(d - best.d) < 0.01 && r.rod && !best.r.rod))) best = { d, r, h: r.h[i] + (r.h[i + 1] - r.h[i]) * t, s: i * 2 + t * Math.sqrt(L), i }; }
  if (rodCache.size > 400000) rodCache.clear(); rodCache.set(ck, best); return best;
}

// ---------------- caminho pelas estradas (GPS) ----------------
// Grafo com os pontos de todas as vias (um a cada 2 unidades) ligados em sequência e nos cruzamentos.
// rotaPelasVias() devolve a lista de pontos do caminho mais curto (preferindo rodovia e asfalto).
let GRAFO = null;
function montarGrafo() {
  const base = [], xs = [], zs = [], viz = [];
  let n = 0; for (const r of ROD.lista) { base.push(n); for (const [x, z] of r.p) { xs.push(x); zs.push(z); viz.push([]); n++; } }
  const custo = r => r.rod ? 0.75 : r.cl === 7 ? 0.9 : r.cl === 8 ? 1 : 1.15;
  ROD.lista.forEach((r, k) => { const c = custo(r), b = base[k]; for (let i = 0; i < r.p.length - 1; i++) { const d = Math.hypot(xs[b + i + 1] - xs[b + i], zs[b + i + 1] - zs[b + i]) * c; viz[b + i].push(b + i + 1, d); viz[b + i + 1].push(b + i, d); } });
  // cruzamentos: pontos de vias diferentes a menos de 3,5 unidades
  const grade = new Map(), cel = (x, z) => Math.floor(x / 4) + "," + Math.floor(z / 4), dona = new Int32Array(n);
  ROD.lista.forEach((r, k) => { for (let i = 0; i < r.p.length; i++) dona[base[k] + i] = k; });
  for (let i = 0; i < n; i++) { const k = cel(xs[i], zs[i]); if (!grade.has(k)) grade.set(k, []); grade.get(k).push(i); }
  for (let i = 0; i < n; i++) { const cx = Math.floor(xs[i] / 4), cz = Math.floor(zs[i] / 4), melhor = new Map();
    for (let a = cx - 1; a <= cx + 1; a++) for (let b = cz - 1; b <= cz + 1; b++) for (const j of grade.get(a + "," + b) || []) { if (dona[j] === dona[i]) continue; const d = Math.hypot(xs[j] - xs[i], zs[j] - zs[i]); if (d < 3.5 && (!melhor.has(dona[j]) || d < melhor.get(dona[j])[1])) melhor.set(dona[j], [j, d]); }
    for (const [j, d] of melhor.values()) { viz[i].push(j, d + 0.5); viz[j].push(i, d + 0.5); } }
  GRAFO = { n, xs, zs, viz, grade };
}
function noPerto(x, z, raio = 60) {
  const G2 = GRAFO, cx = Math.floor(x / 4), cz = Math.floor(z / 4); let best = -1, bd = 1e9;
  for (let r = 0; r <= Math.ceil(raio / 4); r++) { for (let a = cx - r; a <= cx + r; a++) for (let b = cz - r; b <= cz + r; b++) { if (Math.max(Math.abs(a - cx), Math.abs(b - cz)) !== r) continue; for (const j of G2.grade.get(a + "," + b) || []) { const d = Math.hypot(G2.xs[j] - x, G2.zs[j] - z); if (d < bd) { bd = d; best = j; } } }
    if (best >= 0 && bd < r * 4) break; }
  return best;
}
export function rotaPelasVias(x0, z0, x1, z1) {
  if (!ROD.lista.length) return null; if (!GRAFO) montarGrafo();
  const G2 = GRAFO, s = noPerto(x0, z0, 200), t = noPerto(x1, z1, 400); if (s < 0 || t < 0) return null;
  const dist = new Float64Array(G2.n).fill(Infinity), de = new Int32Array(G2.n).fill(-1), heap = [], h = i => Math.hypot(G2.xs[i] - G2.xs[t], G2.zs[i] - G2.zs[t]) * 0.75;
  const push = (i, f) => { heap.push([f, i]); let k = heap.length - 1; while (k) { const p = (k - 1) >> 1; if (heap[p][0] <= heap[k][0]) break; [heap[p], heap[k]] = [heap[k], heap[p]]; k = p; } };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let k = 0; for (;;) { const a = 2 * k + 1, b = a + 1; let m = k; if (a < heap.length && heap[a][0] < heap[m][0]) m = a; if (b < heap.length && heap[b][0] < heap[m][0]) m = b; if (m === k) break; [heap[m], heap[k]] = [heap[k], heap[m]]; k = m; } } return top; };
  dist[s] = 0; push(s, h(s)); let visto = 0;
  while (heap.length) { const [f, i] = pop(); if (i === t) break; if (f - h(i) > dist[i] + 1e-6) continue; if (++visto > 400000) return null;
    const v = G2.viz[i]; for (let k = 0; k < v.length; k += 2) { const j = v[k], nd = dist[i] + v[k + 1]; if (nd < dist[j]) { dist[j] = nd; de[j] = i; push(j, nd + h(j)); } } }
  if (!isFinite(dist[t])) return null;
  const out = []; for (let i = t; i >= 0; i = de[i]) out.push([G2.xs[i], G2.zs[i]]); out.reverse();
  // tira pontos muito juntos (fica mais leve para desenhar e seguir)
  const leve = [out[0]]; for (const p of out) { const q = leve[leve.length - 1]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) >= 3) leve.push(p); } if (leve[leve.length - 1] !== out[out.length - 1]) leve.push(out[out.length - 1]);
  return leve;
}
