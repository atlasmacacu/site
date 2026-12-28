// ===== MUTIRÃO MACACU · MOTOR DE BLOCOS =====
// Mundo de blocos (1 bloco ≈ 4 m) gerado a partir dos mapas do Atlas: relevo, uso e cobertura (INEA),
// rios (IBGE), vias (Prefeitura/IBGE/DER) e imagem de satélite (densidade de árvores e telhados).
import * as THREE from "../../expedicao/mapa/three.module.min.js";
import { M, S, K, MUNDO, classe, densidade, alturaNat, alturaSuave, rodoviaEm, casasPerto, casaEm, carregarTile, tileDe, geo, solo, altitude, alagavel, hash, dentro } from "./mapa.js";
import { BLOCOS, ID, NOME_ID, FACE_UV, OPACO, SOLIDO, CORES_PAREDE, atlasTextura, uvTile } from "./blocos.js";
import { ITENS, PLANTAS } from "./itens.js";
import { estruturasPerto, construirEstrutura, alturaEstrutura, monumentoEm, clareiraEm, raloEm } from "./monumentos.js";
export { THREE };

export const CH = 16;
export const R = { renderer: null, cena: null, cam: null, chunks: new Map(), uni: { tempo: { value: 0 }, perto: { value: new THREE.Vector3() }, raio: { value: 60 } }, luz: new THREE.Color(1, 1, 1) };
// mudanças no mundo (compartilhadas): b blocos "x,y,z" -> {m: nome do bloco | "ar" | id de objeto}, p plantas "x,y,z" -> {c, t}, f fogo "x,z" -> 1 queimando | 2 queimado
export const W = { b: new Map(), p: new Map(), f: new Map(), cheia: 0 };
const DIFF = new Map();            // índice dos blocos alterados por pedaço
const ckey = (x, z) => Math.floor(x / CH) + "," + Math.floor(z / CH);
export function porBloco(k, v) {
  const [x, y, z] = k.split(",").map(Number), ck = ckey(x, z);
  if (v) { W.b.set(k, v); if (!DIFF.has(ck)) DIFF.set(ck, new Map()); DIFF.get(ck).set(k, v); }
  else { W.b.delete(k); DIFF.get(ck)?.delete(k); }
  sujarBloco(x, y, z);
}
let RAIO = 5, CEL = false;

// ---------------- materiais ----------------
let atlas;
function matBlocos(op = {}) { return new THREE.MeshBasicMaterial({ map: atlas, vertexColors: true, ...op }); }

// ---------------- natureza: o que existe em cada lugar ----------------
const ROCHA_GRANITO = new Set([3, 4, 5, 8, 9]);
const TOPO = [ID.grama, ID.grama, ID.grama, ID.terra, ID.grama, ID.areia, ID.terra_batida, ID.asfalto, ID.calcada, ID.grama, ID.grama, ID.brejo, ID.areia, ID.terra_batida, ID.grama, ID.grama];
function camadaNat(y, h, x, z, c) {
  if (y === h) {
    if (c === 10) { const m = altitude(x, z); if (m > 1300) return hash(x, z) < 0.55 ? ID.granito : ID.musgo; return hash(x, z) < 0.25 ? ID.musgo : ID.grama; }
    if (solo(x, z) === 0 && c !== 5 && c < 6) return hash(x, z) < 0.6 ? ID.pedra_nat : ID.musgo;
    if (c === 7) { const rv = rodoviaEm(x, z); if (rv && rv.r.rod && rv.d < 0.55 && (rv.s % 8) < 4.5) return ID.faixa; }   // faixa amarela tracejada no meio da rodovia
    return TOPO[c] || ID.grama;
  }
  const d = h - y;
  if (d <= 3) return c === 12 || c === 5 ? ID.areia : ID.terra;
  const s = solo(x, z);
  if (d <= 8 && (s === 3 || s === 4 || s === 2 || s === 7)) return ID.argila;
  if (d <= 5) return ID.terra;
  return ROCHA_GRANITO.has(geo(x, z)) ? ID.granito : ID.pedra_nat;
}
// coluna natural: altura da superfície e da água
function coluna(x, z) {
  const c = classe(x, z); if (c === 255) return null;
  const h = alturaNat(x, z);
  if (c === 5 || c === 13) {
    let fundo = 1; for (const [a, b] of [[3, 0], [-3, 0], [0, 3], [0, -3]]) if (classe(x + a, z + b) === 5) fundo++;
    // na rodovia, a ponte fica na altura da pista e o rio na altura natural
    const hn = c === 13 && rodoviaEm(x, z) ? Math.min(h, alturaSuave(x, z)) : h;
    const leito = hn - 1 - (fundo >= 4 ? 2 : 1);
    return { h: leito, c, agua: hn - 1, ponte: c === 13 ? Math.max(h, hn) : null };
  }
  let agua = null; const ch = Math.floor(W.cheia);
  if (ch > 0 && alagavel(x, z) && c !== 4 && c !== 7 && c !== 8) agua = h + ch;
  return { h, c, agua, ponte: null };
}
// árvores: um candidato por quadradinho de 3x3 blocos
function arvoreEm(i, j) {
  const x = i * 3 + Math.floor(hash(i * 7 + 1, j * 13 + 5) * 3), z = j * 3 + Math.floor(hash(i * 11 + 3, j * 5 + 9) * 3);
  const c = classe(x, z); if (c === 255 || c === 0 || c === 5 || c === 6 || c === 7 || c === 8 || c === 12 || c === 13) return null;
  const d = densidade(x, z), r = hash(x * 3 + 7, z * 5 + 1);
  let p = 0;
  // talhões de eucalipto plantado no meio dos pastos (madeira de reflorestamento, liberada para cortar)
  const talhao = c === 2 && hash(Math.floor(x / 44) * 3 + 1, Math.floor(z / 44) * 7 + 2) < 0.07 && altitude(x, z) < 900;
  if (c === 1) p = 0.5 + d / 15 * 0.4; else if (c === 9 || talhao) p = 0.75; else if (c === 2) p = d >= 9 ? (d - 8) / 7 * 0.55 : 0.012;
  else if (c === 4) p = 0.035; else if (c === 10) p = d / 15 * 0.3; else if (c === 11) p = 0.05; else if (c === 3) p = 0.006;
  const quintal = (c === 2 || c === 3 || c === 4) && casaEm(x, z, 7);
  if (quintal) p = Math.max(p, 0.09);
  if (!talhao && c !== 9) p *= raloEm(x, z);   // mata mais rala no centro das localidades rurais
  if (r >= p) return null;
  if (casaEm(x, z, 2) || monumentoEm(x, z, 5) || clareiraEm(x, z)) return null;   // clareira em volta dos patrimônios: as copas não cobrem a construção
  { const rv = rodoviaEm(x, z); if (rv && rv.d < rv.r.hw + 3) return null; }   // nada de árvore na pista nem no acostamento
  const t = hash(x + 91, z + 17), m = altitude(x, z);
  let tipo = "redonda";
  // vegetação conforme a altitude (mata de baixada, de encosta e de altitude) e frutíferas nos quintais
  if (c === 9 || talhao) tipo = "euc"; else if (c === 11) tipo = "palmeira";
  else if (c === 1 && t > 0.9) tipo = "caido";   // troncos caídos na mata: madeira sem derrubar árvore viva
  else if (quintal && t < 0.75) tipo = t < 0.28 ? "goiabeira" : t < 0.5 ? "bananeira" : t < 0.62 ? "jabuticabeira" : "pitanga";
  else if (c === 2 && t < 0.25) tipo = "palmeira";
  else if (c === 1) {
    if (m < 250) tipo = t < 0.07 ? "palmeira" : t < 0.24 ? "alta" : t < 0.3 ? "ipe" : t < 0.4 ? "flor" : t < 0.47 ? "pitanga" : t < 0.54 ? "embauba" : t < 0.57 ? "jabuticabeira" : "redonda";
    else if (m < 900) tipo = t < 0.1 ? "jucara" : t < 0.34 ? "alta" : t < 0.4 ? "ipe" : t < 0.5 ? "embauba" : t < 0.56 ? "flor" : t < 0.6 ? "pitanga" : "redonda";
    else tipo = t < 0.38 ? "alta" : t < 0.46 ? "embauba" : t < 0.5 ? "jucara" : "redonda";
  }
  return { x, z, tipo, s: m > 1400 ? 0.7 : 1, k: hash(x * 5, z * 7) };
}
function construirArvore(put, a, base) {
  const { x, z, tipo, s, k } = a, y0 = base + 1;
  if (tipo === "caido") { const L = 3 + Math.floor(k * 3), ax = k < 0.5; for (let i = 0; i < L; i++) put(ax ? x + i - 1 : x, y0, ax ? z : z + i - 1, ID.tronco_caido); return; }
  const bola = (cx, cy, cz, r, id) => { for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) for (let dz = -r; dz <= r; dz++) { const d = dx * dx + dy * dy * 1.4 + dz * dz; if (d <= r * r + 0.6 && !(d > r * r - 1 && hash(cx + dx * 3 + dy, cz + dz * 5) < 0.25)) put(cx + dx, cy + dy, cz + dz, id, true); } };
  if (tipo === "euc") { const h = Math.round((8 + k * 4) * s); for (let y = 0; y < h; y++) put(x, y0 + y, z, ID.tronco_euc); for (let y = h - 4; y <= h + 1; y++) { const r = y > h - 1 ? 0 : 1; for (let dx = -r; dx <= r; dx++) for (let dz = -r; dz <= r; dz++) put(x + dx, y0 + y, z + dz, ID.folhas_euc, true); } return; }
  if (tipo === "palmeira") { const h = Math.round((5 + k * 3) * s); for (let y = 0; y < h; y++) put(x, y0 + y, z, ID.tronco); put(x, y0 + h, z, ID.folhas, true);
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { put(x + dx, y0 + h, z + dz, ID.folhas, true); put(x + dx * 2, y0 + h - 1, z + dz * 2, ID.folhas, true); put(x + dx * 3, y0 + h - 2, z + dz * 3, ID.folhas, true); } return; }
  if (tipo === "embauba") { const h = Math.round((7 + k * 3) * s); for (let y = 0; y < h; y++) put(x, y0 + y, z, ID.tronco_embauba); for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) if (Math.abs(dx) + Math.abs(dz) <= 3) put(x + dx, y0 + h, z + dz, ID.folhas_embauba, true); put(x, y0 + h + 1, z, ID.folhas_embauba, true); return; }
  if (tipo === "jucara") { const h = Math.round((8 + k * 3) * s); for (let y = 0; y < h; y++) put(x, y0 + y, z, ID.tronco); put(x, y0 + h, z, ID.folhas, true); for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { put(x + dx, y0 + h, z + dz, ID.folhas, true); put(x + dx * 2, y0 + h - 1, z + dz * 2, ID.folhas, true); } return; }
  if (tipo === "pitanga" || tipo === "goiabeira") { const h = 2 + Math.round(k), fr = tipo === "pitanga" ? ID.frutas_pitanga : ID.frutas_goiaba; for (let y = 0; y < h; y++) put(x, y0 + y, z, ID.tronco); bola(x, y0 + h + 1, z, 2, tipo === "pitanga" ? ID.folhas_pitanga : ID.folhas_goiaba);
    for (const [dx, dy, dz] of [[2, 0, 0], [-2, 0, 0], [0, 0, 2], [0, 0, -2], [1, -1, 1], [-1, -1, -1]]) put(x + dx, y0 + h + 1 + dy, z + dz, fr); return; }   // frutas maduras bem à vista
  if (tipo === "bananeira") { for (let y = 0; y < 3; y++) put(x, y0 + y, z, ID.tronco_plant); put(x, y0 + 3, z, ID.folhas_banana, true); for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { put(x + dx, y0 + 3, z + dz, ID.folhas_banana, true); put(x + dx * 2, y0 + 2, z + dz * 2, ID.folhas_banana, true); }
    put(x + 1, y0 + 2, z, ID.cacho_banana); put(x + 1, y0 + 1, z, ID.cacho_banana); if (k > 0.5) { put(x - 1, y0 + 2, z, ID.cacho_banana); } return; }
  if (tipo === "jabuticabeira") { const h = 3 + Math.round(k); for (let y = 0; y < h; y++) put(x, y0 + y, z, y < h - 1 ? ID.jabuticabas : ID.tronco_jabuticaba); put(x + 1, y0 + h - 1, z, ID.jabuticabas); put(x - 1, y0 + h - 1, z, ID.jabuticabas); bola(x, y0 + h + 1, z, 2, ID.folhas); return; }
  const folha = tipo === "ipe" ? ID.folhas_ipe : tipo === "flor" ? ID.folhas_flor : ID.folhas;
  if (tipo === "alta") { const h = Math.round((7 + k * 3) * s); for (let y = 0; y < h; y++) put(x, y0 + y, z, ID.tronco); bola(x, y0 + h, z, 2, folha); put(x, y0 + h + 2, z, folha, true); return; }
  const h = Math.round((3 + k * 2) * s); for (let y = 0; y < h + 1; y++) put(x, y0 + y, z, ID.tronco); bola(x, y0 + h + 1, z, Math.max(1, Math.round(2 * s)), folha);
}
function construirCasa(put, o) {
  const P = o.piso, alt = o.and === 2 ? 6 : 3, topo = P + alt, parede = ID[CORES_PAREDE[o.cor % CORES_PAREDE.length]], telha = [ID.b_telha, ID.telha_azul, ID.telha_verde][o.teto % 3];
  const fx = o.rot === 1 ? 1 : o.rot === 3 ? -1 : 0, fz = o.rot === 0 ? -1 : o.rot === 2 ? 1 : 0;
  const mx = Math.round((o.x0 + o.x1) / 2), mz = Math.round((o.z0 + o.z1) / 2);
  for (let x = o.x0; x <= o.x1; x++) for (let z = o.z0; z <= o.z1; z++) {
    put(x, P, z, ID.b_piso);
    const borda = x === o.x0 || x === o.x1 || z === o.z0 || z === o.z1, canto = (x === o.x0 || x === o.x1) && (z === o.z0 || z === o.z1);
    for (let y = P + 1; y <= topo; y++) {
      if (!borda) { put(x, y, z, 0); continue; }
      const frente = (fz === -1 && z === o.z0) || (fz === 1 && z === o.z1) || (fx === -1 && x === o.x0) || (fx === 1 && x === o.x1);
      const meio = fz ? x === mx : z === mz;
      if (frente && meio && (y === P + 1 || y === P + 2)) { put(x, y, z, 0); continue; }
      const ly = (y - P - 1) % 3, pos = (z === o.z0 || z === o.z1) ? x - o.x0 : z - o.z0;
      if (!canto && ly === 1 && pos % 2 === 1 && !(frente && Math.abs((fz ? x - mx : z - mz)) < 1)) { put(x, y, z, ID.b_vidro); continue; }
      put(x, y, z, canto ? ID.b_caiado : parede);
    }
  }
  for (let k = 0; ; k++) { const x0 = o.x0 - 1 + k, x1 = o.x1 + 1 - k, z0 = o.z0 - 1 + k, z1 = o.z1 + 1 - k; if (x0 > x1 || z0 > z1) break;
    for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) if (x === x0 || x === x1 || z === z0 || z === z1 || k > 0) put(x, topo + 1 + k, z, telha); if (k > 3) break; }
  // caminho até a porta
  const px = fz ? mx : (fx === 1 ? o.x1 + 1 : o.x0 - 1), pz = fx ? mz : (fz === 1 ? o.z1 + 1 : o.z0 - 1);
  put(px, P, pz, ID.terra_batida, false, true);
}

// ---------------- pedaços (16 x 16 colunas) ----------------
function gerarDados(cx, cz) {
  const X0 = cx * CH - 1, Z0 = cz * CH - 1, N = CH + 2;
  const cols = new Array(N * N);
  let ymin = 1e9, ymax = -1e9;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const c = coluna(X0 + i, Z0 + j); if (!c) return null;
    cols[j * N + i] = c; ymin = Math.min(ymin, c.h - 2); ymax = Math.max(ymax, c.h, c.agua ?? -1e9, c.ponte ?? -1e9);
  }
  const arv = [];
  for (let i = Math.floor((X0 - 4) / 3); i <= Math.floor((X0 + N + 4) / 3); i++) for (let j = Math.floor((Z0 - 4) / 3); j <= Math.floor((Z0 + N + 4) / 3); j++) { const a = arvoreEm(i, j); if (a) { a.base = alturaNat(a.x, a.z); arv.push(a); ymax = Math.max(ymax, a.base + 14); } }
  const estr = estruturasPerto(X0, Z0, X0 + N, Z0 + N);
  for (const e of estr) { ymax = Math.max(ymax, alturaEstrutura(e)); ymin = Math.min(ymin, e.base - 6); }
  const casas = [...casasPerto(X0 - 1, Z0 - 1, X0 + N + 1, Z0 + N + 1)].filter(o => !monumentoEm((o.x0 + o.x1) / 2, (o.z0 + o.z1) / 2, 6));
  for (const o of casas) ymax = Math.max(ymax, o.piso + 12);
  const diffs = []; for (let a = cx - 1; a <= cx + 1; a++) for (let b = cz - 1; b <= cz + 1; b++) for (const [k, v] of DIFF.get(a + "," + b) || []) { const [x, y, z] = k.split(",").map(Number); if (x >= X0 && x < X0 + N && z >= Z0 && z < Z0 + N) { diffs.push([x, y, z, v]); ymin = Math.min(ymin, y - 1); ymax = Math.max(ymax, y + 1); } }
  ymax += 1; const NY = ymax - ymin + 1;
  const vox = new Uint8Array(N * N * NY), I = (x, y, z) => ((y - ymin) * N + (z - Z0)) * N + (x - X0);
  const dentroA = (x, y, z) => x >= X0 && x < X0 + N && z >= Z0 && z < Z0 + N && y >= ymin && y <= ymax;
  const agua = ID.agua;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const c = cols[j * N + i], x = X0 + i, z = Z0 + j;
    for (let y = ymin; y <= c.h; y++) vox[I(x, y, z)] = camadaNat(y, c.h, x, z, c.c === 13 ? 5 : c.c);
    if (c.agua != null) for (let y = c.h + 1; y <= c.agua; y++) vox[I(x, y, z)] = agua;
    if (c.ponte != null) vox[I(x, c.ponte, z)] = ID.b_piso;
    if (W.f.get(Math.floor(x / 2) * 2 + "," + Math.floor(z / 2) * 2) === 2 && vox[I(x, c.h, z)] === ID.grama) vox[I(x, c.h, z)] = ID.queimado;
  }
  const put = (x, y, z, id, soNoAr = false, soChao = false) => { if (!dentroA(x, y, z)) return; const k = I(x, y, z); if (soNoAr && vox[k] && vox[k] !== agua) return; if (soChao && !vox[k]) return; vox[k] = id; };
  for (const a of arv) if (W.f.get(Math.floor(a.x / 2) * 2 + "," + Math.floor(a.z / 2) * 2) !== 2) construirArvore(put, a, a.base);
  for (const o of casas) construirCasa(put, o);
  for (const e of estr) construirEstrutura(put, e);
  const objs = [];
  for (const [x, y, z, v] of diffs) { const k = I(x, y, z); if (v.m === "ar") vox[k] = 0; else if (ID[v.m]) vox[k] = ID[v.m]; else { vox[k] = 0; objs.push([x, y, z, v]); } }
  return { cx, cz, X0, Z0, N, ymin, ymax, NY, vox, cols, objs };
}
// sombreamento das faces (estilo dos jogos de blocos) e oclusão nos cantos
const FACES = [
  { d: [1, 0, 0], c: [[1, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1]], luz: 0.8, uv: 1 },
  { d: [-1, 0, 0], c: [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]], luz: 0.8, uv: 1 },
  { d: [0, 1, 0], c: [[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]], luz: 1, uv: 0 },
  { d: [0, -1, 0], c: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]], luz: 0.55, uv: 2 },
  { d: [0, 0, 1], c: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], luz: 0.68, uv: 1 },
  { d: [0, 0, -1], c: [[1, 0, 0], [0, 0, 0], [0, 1, 0], [1, 1, 0]], luz: 0.68, uv: 1 },
];
const AO = [0.5, 0.68, 0.84, 1];
function malhar(D) {
  const { N, NY, vox, ymin, X0, Z0 } = D, I = (i, y, j) => ((y - ymin) * N + j) * N + i;
  const at = (i, y, j) => (i < 0 || j < 0 || i >= N || j >= N || y < ymin || y > D.ymax) ? 0 : vox[I(i, y, j)];
  const op = (i, y, j) => OPACO[at(i, y, j)] ? 1 : 0;
  const B = { o: [], a: [], v: [] }; // opaco, água, vidro
  const arr = () => ({ p: [], u: [], c: [], i: [] });
  const G = { o: arr(), a: arr(), v: arr() };
  const agua = ID.agua, vidro = ID.b_vidro;
  let tinta = null; const corAgua = () => tinta || (tinta = R.tintaAgua ? R.tintaAgua(X0 + CH / 2, Z0 + CH / 2) : [1, 1, 1]);   // água limpa, turva ou poluída
  for (let y = ymin; y <= D.ymax; y++) for (let j = 1; j <= CH; j++) for (let i = 1; i <= CH; i++) {
    const b = vox[I(i, y, j)]; if (!b) continue;
    const ehAgua = b === agua, g = ehAgua ? G.a : b === vidro ? G.v : G.o;
    for (let f = 0; f < 6; f++) {
      const F = FACES[f], ni = i + F.d[0], ny = y + F.d[1], nj = j + F.d[2], nb = at(ni, ny, nj);
      if (ehAgua) { if (nb === agua || OPACO[nb]) continue; }
      else if (b === vidro) { if (nb === vidro || OPACO[nb]) continue; }
      else if (OPACO[nb]) continue;
      const uv = FACE_UV[b][F.uv], base = g.p.length / 3, aos = [];
      const topoAgua = ehAgua && f !== 3 && at(i, y + 1, j) !== agua;
      for (let q = 0; q < 4; q++) {
        const [a, bb, c] = F.c[q]; let py = y + bb; if (topoAgua && bb === 1) py -= 0.12;
        g.p.push(X0 + i + a, py, Z0 + j + c);
        let ao = 3;
        if (!ehAgua) { // vizinhos do vértice na direção da face
          const ox = a ? 1 : -1, oy = bb ? 1 : -1, oz = c ? 1 : -1, d = F.d;
          let s1, s2, cc;
          if (d[0]) { s1 = op(ni, y + oy, j); s2 = op(ni, y, j + oz); cc = op(ni, y + oy, j + oz); }
          else if (d[1]) { s1 = op(i + ox, ny, j); s2 = op(i, ny, j + oz); cc = op(i + ox, ny, j + oz); }
          else { s1 = op(i + ox, y, nj); s2 = op(i, y + oy, nj); cc = op(i + ox, y + oy, nj); }
          ao = s1 && s2 ? 0 : 3 - (s1 + s2 + cc);
        }
        aos.push(ao); const l = F.luz * AO[ao]; if (ehAgua) { const t = corAgua(); g.c.push(l * t[0], l * t[1], l * t[2]); } else g.c.push(l, l, l);
      }
      g.u.push(uv[0], uv[1], uv[2], uv[1], uv[2], uv[3], uv[0], uv[3]);
      if (aos[0] + aos[2] < aos[1] + aos[3]) g.i.push(base + 1, base + 2, base + 3, base + 1, base + 3, base); else g.i.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }
  }
  const mk = g => { if (!g.i.length) return null; const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(g.p, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(g.u, 2)); geo.setAttribute("color", new THREE.Float32BufferAttribute(g.c, 3)); geo.setIndex(g.i); geo.computeBoundingSphere(); return geo; };
  return { o: mk(G.o), a: mk(G.a), v: mk(G.v) };
}
// enfeites em X: flores, capim, roças e fogo
function malharSprites(D, agora) {
  const { N, vox, ymin, X0, Z0, cols } = D, I = (i, y, j) => ((y - ymin) * N + j) * N + i;
  const p = [], u = [], c = [], idx = [];
  const add = (x, y, z, tile, esc = 1) => { const uv = uvTile(tile), b = p.length / 3, s = 0.45 * esc, h = esc;
    for (const [dx, dz] of [[1, 1], [1, -1]]) { const k = p.length / 3; p.push(x + 0.5 - s * dx, y, z + 0.5 - s * dz, x + 0.5 + s * dx, y, z + 0.5 + s * dz, x + 0.5 + s * dx, y + h, z + 0.5 + s * dz, x + 0.5 - s * dx, y + h, z + 0.5 - s * dz);
      u.push(uv[0], uv[1], uv[2], uv[1], uv[2], uv[3], uv[0], uv[3]); for (let q = 0; q < 4; q++) c.push(1, 1, 1); idx.push(k, k + 1, k + 2, k, k + 2, k + 3); } };
  for (let j = 1; j <= CH; j++) for (let i = 1; i <= CH; i++) {
    const col = cols[j * N + i], x = X0 + i, z = Z0 + j, h = col.h;
    if (col.agua != null || h + 1 > D.ymax) continue;
    const topo = vox[I(i, h, j)], acima = vox[I(i, h + 1, j)];
    if (acima) continue;
    if (col.c === 3 && topo === ID.terra) { // lavoura de agricultor: fileiras de plantas
      if (z % 2) continue; const q = hash(Math.floor(x / 9), Math.floor(z / 9)), tipo = q < 0.35 ? "milho" : q < 0.6 ? "aipim" : q < 0.8 ? "feijao" : "batata";
      add(x, h + 1, z, tipo + (hash(x, z) < 0.2 ? "_2" : "_3")); continue; }
    if (topo !== ID.grama && topo !== ID.brejo && topo !== ID.musgo) continue;
    const r = hash(x * 13 + 1, z * 7 + 3), lim = col.c === 1 ? 0.16 : col.c === 2 ? 0.16 : col.c === 4 ? 0.08 : col.c === 11 ? 0.25 : col.c === 10 ? 0.2 : 0.05;
    if (r < lim) { const t = hash(x, z * 3);
      if (col.c === 1) add(x, h + 1, z, t < 0.4 ? "samambaia" : t < 0.6 ? "capim" : t < 0.75 ? "heliconia" : t < 0.88 ? "bromelia" : "flor_branca", t < 0.4 ? 1.15 : 1);
      else if (col.c === 10) add(x, h + 1, z, t < 0.45 ? "bromelia" : "capim");
      else add(x, h + 1, z, t < 0.62 ? "capim" : t < 0.76 ? "flor_amarela" : t < 0.9 ? "flor_rosa" : "flor_branca"); }
  }
  for (const [k, pl] of W.p) { if (!pl.c) continue; const [x, y, z] = k.split(",").map(Number); if (Math.floor(x / CH) !== D.cx || Math.floor(z / CH) !== D.cz) continue;
    const def = PLANTAS[pl.c]; if (!def) continue; const f = (agora - pl.t) / (def.c * 60000);
    if (def.arvore || def.nativa) { if (f < 1) add(x, y, z, f < 0.4 ? "broto" : "muda"); }
    else add(x, y, z, f < 0.35 ? pl.c + "_1" : f < 1 ? pl.c + "_2" : pl.c + "_3"); }
  if (!idx.length) return null;
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(u, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3)); g.setIndex(idx); g.computeBoundingSphere(); return g;
}
// árvores plantadas pelos jogadores (já crescidas) e objetos
const lam = (c, o = {}) => new THREE.MeshLambertMaterial({ color: c, ...o });
const caixa = (w, h, d, c, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), lam(c)); m.position.set(x, y + h / 2, z); return m; };
function arvorePlantada(p) {
  const g = new THREE.Group(), cores = { banana: [0x7cc84a, 0xffe14a], goiaba: [0x4fae4a, 0xffa0b4], limao: [0x3f9f45, 0xd6ec4a], nativa: [0x45a648, null] }, [cf, fr] = cores[p.c] || cores.nativa;
  g.add(caixa(0.3, 1.6, 0.3, 0x8a5a34)); g.add(caixa(1.5, 1.1, 1.5, cf, 0, 1.4)); g.add(caixa(0.9, 0.6, 0.9, cf, 0, 2.4));
  if (fr) for (let i = 0; i < 6; i++) g.add(caixa(0.18, 0.18, 0.18, fr, Math.cos(i * 1.7) * 0.78, 1.5 + (i % 3) * 0.3, Math.sin(i * 1.7) * 0.78));
  return g;
}
export function modeloObjeto(m, r = 0) {
  const g = new THREE.Group();
  if (m === "bau") { g.add(caixa(0.86, 0.55, 0.7, 0xc0843f)); g.add(caixa(0.9, 0.2, 0.74, 0x9a6230, 0, 0.55)); g.add(caixa(0.16, 0.2, 0.06, 0xffd23b, 0, 0.42, 0.37)); }
  else if (m === "cama") { g.add(caixa(0.95, 0.35, 1.9, 0x9a6230)); g.add(caixa(0.9, 0.15, 1.85, 0xffffff, 0, 0.35)); g.add(caixa(0.92, 0.12, 1.1, 0xff6f8f, 0, 0.48, 0.35)); g.add(caixa(0.6, 0.16, 0.4, 0xfff3d6, 0, 0.5, -0.65)); }
  else if (m === "bancada") { g.add(caixa(0.98, 0.25, 0.98, 0xdca163, 0, 0.75)); g.add(caixa(0.9, 0.75, 0.9, 0x9a6230)); g.add(caixa(0.3, 0.06, 0.2, 0x9aa3ab, 0.22, 1)); g.add(caixa(0.08, 0.06, 0.4, 0xb0703a, -0.2, 1)); }
  else if (m === "forno") { g.add(caixa(1, 0.9, 1, 0xd9774a)); g.add(caixa(0.8, 0.3, 0.8, 0xc8603a, 0, 0.9)); g.add(caixa(0.45, 0.35, 0.06, 0x3a1e12, 0, 0.15, 0.5)); g.add(caixa(0.3, 0.15, 0.08, 0xffa03a, 0, 0.17, 0.52)); }
  else if (m === "fogao") { g.add(caixa(1, 0.85, 0.8, 0xf2e6cc)); g.add(caixa(1.02, 0.1, 0.82, 0x45403c, 0, 0.85)); g.add(caixa(0.3, 0.25, 0.06, 0x3a1e12, -0.25, 0.2, 0.4)); g.add(caixa(0.18, 1, 0.18, 0xb8a894, 0.35, 0.95, -0.25)); }
  else if (m === "casa_farinha") { g.add(caixa(1, 0.6, 1, 0xc8a066)); g.add(caixa(0.94, 0.08, 0.94, 0xf6efdc, 0, 0.6)); g.add(caixa(0.12, 0.8, 0.12, 0x8a5a34, 0, 0.65)); g.add(caixa(0.9, 0.12, 0.12, 0x8a5a34, 0, 1.35)); }
  else if (m === "talha") { g.add(caixa(0.6, 0.75, 0.6, 0xd9774a)); g.add(caixa(0.4, 0.2, 0.4, 0xc0603a, 0, 0.75)); g.add(caixa(0.12, 0.08, 0.12, 0x9aa3ab, 0.32, 0.2)); }
  else if (m === "fogueira") { for (let i = 0; i < 6; i++) g.add(caixa(0.2, 0.16, 0.2, 0x9aa0a5, Math.cos(i) * 0.36, 0, Math.sin(i) * 0.36)); g.add(caixa(0.5, 0.1, 0.12, 0x8a5a34, 0, 0.05)); g.add(caixa(0.12, 0.1, 0.5, 0x8a5a34, 0, 0.1)); const f = caixa(0.32, 0.5, 0.32, 0xffb23b, 0, 0.15); f.material = new THREE.MeshBasicMaterial({ color: 0xffb23b }); f.name = "chama"; g.add(f); const f2 = caixa(0.18, 0.3, 0.18, 0xfff1a0, 0, 0.4); f2.material = new THREE.MeshBasicMaterial({ color: 0xfff1a0 }); f2.name = "chama"; g.add(f2); }
  else if (m === "tocha") { g.add(caixa(0.12, 0.8, 0.12, 0x8a5a34)); const f = caixa(0.18, 0.22, 0.18, 0xffc04a, 0, 0.8); f.material = new THREE.MeshBasicMaterial({ color: 0xffc04a }); f.name = "chama"; g.add(f); }
  else if (m === "cerca") { g.add(caixa(0.2, 1, 0.2, 0xb07a43)); g.add(caixa(1, 0.12, 0.1, 0xc99060, 0, 0.7)); g.add(caixa(1, 0.12, 0.1, 0xc99060, 0, 0.35)); }
  else if (m === "porta") { g.add(caixa(0.9, 1.9, 0.14, 0xb0703a)); g.add(caixa(0.7, 0.6, 0.16, 0x9a6230, 0, 1.05)); g.add(caixa(0.1, 0.1, 0.2, 0xffd23b, 0.3, 0.9)); }
  else if (m === "sirene") { g.add(caixa(0.14, 2.4, 0.14, 0xb8bec4)); g.add(caixa(0.5, 0.4, 0.5, 0xff4f4f, 0, 2.3)); g.add(caixa(0.3, 0.2, 0.3, 0xffd23b, 0, 2.7)); }
  else if (m === "placa") { g.add(caixa(0.12, 1, 0.12, 0x8a5a34)); g.add(caixa(0.9, 0.55, 0.1, 0xdca163, 0, 0.85)); }
  g.rotation.y = r * Math.PI / 2; g.traverse(o => { if (o.isMesh) o.castShadow = false; }); return g;
}
function montarChunk(cx, cz, agora) {
  const D = gerarDados(cx, cz); if (!D) return false;
  let c = R.chunks.get(cx + "," + cz);
  if (c) limparChunk(c); else c = { cx, cz };
  c.D = D; const M3 = malhar(D);
  c.malhas = [];
  if (M3.o) c.malhas.push(new THREE.Mesh(M3.o, R.matO));
  if (M3.v) c.malhas.push(new THREE.Mesh(M3.v, R.matV));
  if (M3.a) { const a = new THREE.Mesh(M3.a, R.matA); a.renderOrder = 2; c.malhas.push(a); }
  const sp = malharSprites(D, agora); if (sp) c.malhas.push(new THREE.Mesh(sp, R.matS));
  const obj = new THREE.Group(); c.chamas = [];
  for (const [x, y, z, v] of D.objs) { const it = ITENS[v.m]; if (!it) continue; const o = modeloObjeto(v.m, v.r || 0); o.position.set(x + 0.5, y, z + 0.5); obj.add(o); o.traverse(q => q.name === "chama" && c.chamas.push(q)); }
  for (const [k, pl] of W.p) { const def = PLANTAS[pl.c]; if (!def || !(def.arvore || def.nativa)) continue; const [x, y, z] = k.split(",").map(Number); if (Math.floor(x / CH) !== cx || Math.floor(z / CH) !== cz) continue;
    if ((agora - pl.t) / (def.c * 60000) >= 1) { const o = arvorePlantada(pl); o.position.set(x + 0.5, y, z + 0.5); obj.add(o); } }
  for (const [k, f] of W.f) { if (f !== 1) continue; const [x0, z0] = k.split(",").map(Number); if (Math.floor(x0 / CH) !== cx || Math.floor(z0 / CH) !== cz) continue;
    for (const [a, b] of [[0, 0], [1, 1], [1, 0]]) { const x = x0 + a, z = z0 + b, h = chao(x, z); const fo = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.9, 0.7), new THREE.MeshBasicMaterial({ color: a ? 0xffb23b : 0xff6a2a, transparent: true, opacity: 0.9 })); fo.position.set(x + 0.5, h + 0.45, z + 0.5); fo.name = "chama"; obj.add(fo); c.chamas.push(fo); } }
  c.obj = obj; for (const m of c.malhas) R.cena.add(m); R.cena.add(obj); c.sujo = false;
  R.chunks.set(cx + "," + cz, c); return true;
}
function limparChunk(c) { for (const m of c.malhas || []) { R.cena.remove(m); m.geometry.dispose(); } if (c.obj) { R.cena.remove(c.obj); c.obj.traverse(o => { if (o.geometry) o.geometry.dispose(); }); } }
export function sujarBloco(x, y, z) { const cx = Math.floor(x / CH), cz = Math.floor(z / CH), lx = x - cx * CH, lz = z - cz * CH;
  const marcar = (a, b) => { const c = R.chunks.get(a + "," + b); if (c) c.sujo = true; };
  marcar(cx, cz); if (lx === 0) marcar(cx - 1, cz); if (lx === CH - 1) marcar(cx + 1, cz); if (lz === 0) marcar(cx, cz - 1); if (lz === CH - 1) marcar(cx, cz + 1);
  if (lx === 0 && lz === 0) marcar(cx - 1, cz - 1); if (lx === CH - 1 && lz === CH - 1) marcar(cx + 1, cz + 1); if (lx === 0 && lz === CH - 1) marcar(cx - 1, cz + 1); if (lx === CH - 1 && lz === 0) marcar(cx + 1, cz - 1); }
export const sujar = (x, z) => sujarBloco(Math.floor(x), 0, Math.floor(z));
export function sujarTudo() { for (const c of R.chunks.values()) c.sujo = true; }
export const refazerAgua = sujarTudo;

// ---------------- consultas ----------------
// bloco em (x,y,z): id numérico (0 = ar). Objetos e plantas vêm à parte.
export function idEm(x, y, z) {
  const d = W.b.get(x + "," + y + "," + z); if (d) return d.m === "ar" ? 0 : (ID[d.m] || 0);
  const c = R.chunks.get(Math.floor(x / CH) + "," + Math.floor(z / CH));
  if (c && c.D) { const D = c.D; if (y < D.ymin) return ID.pedra_nat; if (y > D.ymax) return 0; return D.vox[((y - D.ymin) * D.N + (z - D.Z0)) * D.N + (x - D.X0)]; }
  const col = coluna(x, z); if (!col) return ID.pedra_nat;
  if (y <= col.h) return camadaNat(y, col.h, x, z, col.c); if (col.agua != null && y <= col.agua) return ID.agua; return 0;
}
export const nomeEm = (x, y, z) => NOME_ID[idEm(x, y, z)] || null;
export function objetoEm(x, y, z) { const d = W.b.get(x + "," + y + "," + z); return d && !ID[d.m] && d.m !== "ar" ? d : null; }
export const blocoEm = (x, y, z) => objetoEm(x, y, z);     // compatibilidade
export function solidoEm(x, y, z) { const id = idEm(x, y, z); return SOLIDO[id]; }
// altura do chão (primeiro bloco firme de cima para baixo, sem contar copas)
export function chao(x, z) {
  x = Math.floor(x); z = Math.floor(z);
  const c = R.chunks.get(Math.floor(x / CH) + "," + Math.floor(z / CH));
  let y = c && c.D ? c.D.ymax : alturaNat(x, z) + 2;
  const minY = (c && c.D ? c.D.ymin : y - 40);
  for (; y >= minY; y--) { const id = idEm(x, y, z); if (id && SOLIDO[id] && !BLOCOS[NOME_ID[id]].folha && id !== ID.tronco && id !== ID.tronco_euc) return y + 1; }
  return alturaNat(x, z) + 1;
}
export function nivelAgua(x, z) { x = Math.floor(x); z = Math.floor(z); const h = chao(x, z); let y = h; while (idEm(x, y, z) === ID.agua) y++; return y > h ? y : -1e9; }
// raio da mira (algoritmo de passos por bloco)
export function raio(o, d, max = 5.5, comAgua = false) {
  let x = Math.floor(o.x), y = Math.floor(o.y), z = Math.floor(o.z);
  const sx = Math.sign(d.x), sy = Math.sign(d.y), sz = Math.sign(d.z);
  const tdx = Math.abs(1 / d.x), tdy = Math.abs(1 / d.y), tdz = Math.abs(1 / d.z);
  let tx = (sx > 0 ? x + 1 - o.x : o.x - x) * tdx, ty = (sy > 0 ? y + 1 - o.y : o.y - y) * tdy, tz = (sz > 0 ? z + 1 - o.z : o.z - z) * tdz;
  let n = [0, 0, 0], t = 0;
  for (let k = 0; k < 64 && t <= max; k++) {
    const id = idEm(x, y, z), ob = objetoEm(x, y, z), pl = W.p.get(x + "," + y + "," + z);
    if ((id && (id !== ID.agua || comAgua)) || ob || (pl && pl.c)) return { x, y, z, n, id, nome: NOME_ID[id], obj: ob, planta: pl && pl.c ? pl : null, t };
    if (tx < ty && tx < tz) { x += sx; t = tx; tx += tdx; n = [-sx, 0, 0]; } else if (ty < tz) { y += sy; t = ty; ty += tdy; n = [0, -sy, 0]; } else { z += sz; t = tz; tz += tdz; n = [0, 0, -sz]; }
  }
  return null;
}

// ---------------- céu, nuvens, relevo ao longe ----------------
function criarCeu() {
  const g = new THREE.SphereGeometry(4000, 24, 16);
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { topo: { value: new THREE.Color(0x4fb0ff) }, meio: { value: new THREE.Color(0xc9ecff) } },
    vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: "uniform vec3 topo, meio; varying vec3 vP; void main(){ float h = clamp(vP.y,0.,1.); gl_FragColor = vec4(mix(meio, topo, pow(h,.6)),1.); }" });
  R.ceu = new THREE.Mesh(g, m); R.ceu.renderOrder = -2; R.cena.add(R.ceu);
  // sol e lua quadradinhos
  const q = (c, s) => { const mm = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ color: c, fog: false, depthWrite: false })); mm.renderOrder = -1; R.cena.add(mm); return mm; };
  R.sol = q(0xfff3a0, 260); R.lua = q(0xeef2ff, 160);
  // nuvens de blocos
  const tc = document.createElement("canvas"); tc.width = tc.height = 64; const x = tc.getContext("2d");
  let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 20; k++) { const cx = Math.floor(r() * 64), cy = Math.floor(r() * 64), w = 3 + Math.floor(r() * 7), h = 2 + Math.floor(r() * 4); x.fillStyle = "#fff"; for (const [ox, oy] of [[0, 0], [64, 0], [0, 64], [-64, 0], [0, -64]]) x.fillRect(cx + ox, cy + oy, w, h); }
  const tex = new THREE.CanvasTexture(tc); tex.magFilter = THREE.NearestFilter; tex.minFilter = THREE.NearestFilter; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(12, 12);
  R.nuvens = new THREE.Mesh(new THREE.PlaneGeometry(4800, 4800), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.92, depthWrite: false, fog: false, side: THREE.DoubleSide }));
  R.nuvens.rotation.x = -Math.PI / 2; R.cena.add(R.nuvens);
}
function criarLonge() {
  const P = 24, nx = Math.ceil(M.W / P) + 1, nz = Math.ceil(M.H / P) + 1, pos = new Float32Array(nx * nz * 3), cor = new Float32Array(nx * nz * 3), idx = [];
  const C = MUNDO.cores;
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const x = Math.min(M.W, i * P), z = Math.min(M.H, j * P), k = j * nx + i;
    pos[k * 3] = x; pos[k * 3 + 1] = altitude(x, z) * K - 1.5; pos[k * 3 + 2] = z;
    const px = Math.min(C.w - 1, Math.floor(x / 10)), pz = Math.min(C.h - 1, Math.floor(z / 10)), q = (pz * C.w + px) * 4;
    cor[k * 3] = (C.px[q] / 255) ** 2.2; cor[k * 3 + 1] = (C.px[q + 1] / 255) ** 2.2; cor[k * 3 + 2] = (C.px[q + 2] / 255) ** 2.2;
  }
  for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i; idx.push(a, a + nx, a + 1, a + 1, a + nx, a + nx + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(cor, 3)); g.setIndex(idx); g.computeVertexNormals();
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  mat.onBeforeCompile = sh => { sh.uniforms.perto = R.uni.perto; sh.uniforms.raio = R.uni.raio;
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vW;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvW = (modelMatrix*vec4(transformed,1.)).xyz;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nuniform vec3 perto; uniform float raio; varying vec3 vW;").replace("void main() {", "void main() {\n if (max(abs(vW.x-perto.x), abs(vW.z-perto.z)) < raio) discard;"); };
  R.longe = new THREE.Mesh(g, mat); R.cena.add(R.longe);
}

// ---------------- início ----------------
export function iniciarMotor(canvas, opt = {}) {
  RAIO = opt.raio || 5; CEL = !!opt.cel;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !CEL, powerPreference: "high-performance", preserveDrawingBuffer: !!opt.teste });
  renderer.setPixelRatio(Math.min(devicePixelRatio, CEL ? 1.25 : 1.75)); renderer.outputColorSpace = THREE.SRGBColorSpace;
  const cena = new THREE.Scene(); cena.fog = new THREE.Fog(0xc9ecff, RAIO * CH * 0.6, RAIO * CH * 2.4);
  const cam = new THREE.PerspectiveCamera(70, 1, 0.05, 5000);
  R.hemi = new THREE.HemisphereLight(0xffffff, 0x8a9a70, 1.6); cena.add(R.hemi);
  R.dir = new THREE.DirectionalLight(0xffffff, 1.2); R.dir.position.set(0.5, 1, 0.3); cena.add(R.dir);
  Object.assign(R, { renderer, cena, cam });
  atlas = atlasTextura();
  R.matO = matBlocos(); R.matV = matBlocos({ transparent: true, depthWrite: false }); R.matS = matBlocos({ alphaTest: 0.5, side: THREE.DoubleSide });
  R.matA = matBlocos({ transparent: true, opacity: 0.78, depthWrite: false });
  for (const m of [R.matO, R.matV, R.matS, R.matA]) m.color = R.luz;
  criarCeu(); criarLonge(); criarChuva();
  R.uni.raio.value = RAIO * CH - 6;
  addEventListener("resize", ajustar); ajustar();
  return R;
}
export function ajustar() { if (!R.renderer) return; const el = R.renderer.domElement; const w = el.clientWidth || innerWidth, h = el.clientHeight || innerHeight; R.renderer.setSize(w, h, false); R.cam.aspect = w / h; R.cam.updateProjectionMatrix(); }

// mantém os pedaços em volta do jogador
let ultimo = "", fila = [];
export function atualizarChunks(px, pz, agora, orcamento = 2) {
  const cx = Math.floor(px / CH), cz = Math.floor(pz / CH), k = cx + "," + cz;
  R.uni.perto.value.set(cx * CH + CH / 2, 0, cz * CH + CH / 2);
  // pede os pedaços do mapa detalhado em volta
  const [ti, tj] = tileDe(px, pz); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const x = px + a * RAIO * CH * 1.2, z = pz + b * RAIO * CH * 1.2; const [i, j] = tileDe(x, z); carregarTile(i, j); }
  if (k !== ultimo) {
    ultimo = k; const quero = new Set(); fila = [];
    for (let b = -RAIO; b <= RAIO; b++) for (let a = -RAIO; a <= RAIO; a++) { const kk = (cx + a) + "," + (cz + b); quero.add(kk); if (!R.chunks.has(kk)) fila.push([cx + a, cz + b, a * a + b * b]); }
    fila.sort((p, q) => q[2] - p[2]);
    for (const [kk, c] of R.chunks) if (!quero.has(kk) && Math.max(Math.abs(c.cx - cx), Math.abs(c.cz - cz)) > RAIO + 1) { limparChunk(c); R.chunks.delete(kk); }
  }
  let feitos = 0;
  for (let i = fila.length - 1; i >= 0 && feitos < orcamento; i--) { const [a, b] = fila[i]; if (montarChunk(a, b, agora)) { fila.splice(i, 1); feitos++; } }
  for (const c of R.chunks.values()) if (c.sujo && feitos < orcamento + 2) { montarChunk(c.cx, c.cz, agora); feitos++; }
  return fila.length;
}
export function prontoEm(x, z) { return R.chunks.has(Math.floor(x / CH) + "," + Math.floor(z / CH)); }

// ---------------- dia, noite e tempo ----------------
const C = h => new THREE.Color(h);
const PAL = { dia: { ceu: C(0x4fb0ff), meio: C(0xc9ecff) }, tarde: { ceu: C(0x7a8fe0), meio: C(0xffc49a) }, noite: { ceu: C(0x14204a), meio: C(0x2d3d6e) } };
export function luzDoDia(fracao, px, pz, chuva = 0, py = 0) {
  const ang = (fracao - 0.25) * Math.PI * 2, alt = Math.sin(ang);
  const dia = THREE.MathUtils.smoothstep(alt, -0.15, 0.2), tarde = Math.max(0, 1 - Math.abs(alt) / 0.3) * (alt > -0.15 ? 1 : 0);
  const ceu = PAL.noite.ceu.clone().lerp(PAL.dia.ceu, dia).lerp(PAL.tarde.ceu, tarde * 0.5), meio = PAL.noite.meio.clone().lerp(PAL.dia.meio, dia).lerp(PAL.tarde.meio, tarde * 0.6);
  const cinza = C(0x9aa6b2); ceu.lerp(cinza.clone().multiplyScalar(0.4 + dia * 0.6), chuva * 0.7); meio.lerp(cinza.clone().multiplyScalar(0.45 + dia * 0.55), chuva * 0.75);
  R.ceu.material.uniforms.topo.value.copy(ceu); R.ceu.material.uniforms.meio.value.copy(meio);
  R.cena.fog.color.copy(meio);
  const l = 0.38 + dia * 0.62 - chuva * 0.15; R.luz.setRGB(l, l, l * (1 + (1 - dia) * 0.12));
  R.hemi.intensity = 0.6 + dia * 1.1; R.dir.intensity = dia * 1.1;
  const cam = R.cam.position, d = new THREE.Vector3(Math.cos(ang), Math.sin(ang), 0.25).normalize();
  R.sol.position.copy(cam).addScaledVector(d, 3000); R.sol.lookAt(cam); R.lua.position.copy(cam).addScaledVector(d, -3000); R.lua.lookAt(cam);
  R.nuvens.position.set(cam.x, Math.max(cam.y + 90, 720), cam.z); R.nuvens.material.map.offset.x = (performance.now() / 1000) * 0.0015 - cam.x / 4800 * 12 % 1;
  R.nuvens.material.map.offset.y = -cam.z / 4800 * 12 % 1; R.nuvens.material.color.setScalar(0.4 + dia * 0.6 - chuva * 0.2);
  return dia;
}
function criarChuva() {
  const n = 2400, g = new THREE.BufferGeometry(), p = new Float32Array(n * 6);
  for (let i = 0; i < n; i++) { const x = (Math.random() - 0.5) * 50, y = Math.random() * 30, z = (Math.random() - 0.5) * 50; p.set([x, y, z, x, y - 0.6, z], i * 6); }
  g.setAttribute("position", new THREE.BufferAttribute(p, 3));
  R.chuva = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x9ccaf0, transparent: true, opacity: 0.55 })); R.chuva.visible = false; R.chuva.frustumCulled = false; R.cena.add(R.chuva);
}
export function animarChuva(intens, px, py, pz, dt) {
  R.chuva.visible = intens > 0.05; if (!R.chuva.visible) return;
  R.chuva.material.opacity = 0.25 + intens * 0.4; const p = R.chuva.geometry.attributes.position.array;
  for (let i = 0; i < p.length; i += 6) { p[i + 1] -= dt * 30; p[i + 4] -= dt * 30; if (p[i + 4] < -6) { p[i + 1] += 34; p[i + 4] += 34; } }
  R.chuva.geometry.attributes.position.needsUpdate = true; R.chuva.position.set(px, py - 4, pz);
}
export function animarChamas(t) { for (const c of R.chunks.values()) for (const f of c.chamas || []) { f.scale.y = 0.8 + Math.sin(t * 10 + f.position.x * 3) * 0.25; } }
export { dentro };
