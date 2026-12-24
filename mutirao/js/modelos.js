// ===== MUTIRÃO MACACU · BICHOS, PERSONAGENS E OBJETOS EM VOXEL =====
// Bichos da Mata Atlântica de Cachoeiras de Macacu, a Lontrilha e as geoesferas no estilo de blocos.
import { THREE } from "./motor.js";
import { parte, modelo, pad, PX } from "./voxel.js";

// ---------------- quadrúpedes ----------------
// L comprimento, W largura, H altura do corpo, P altura da perna (pixels)
function quadrupede(o) {
  const { L, W, H, P, cor, barriga = cor, cab = [8, 8, 9], corCab = cor, focinho = null, cauda = 2, corCauda = cor, chifre = null, orelha = 0, corPerna = cor, corpoCor } = o;
  const corpo = parte([[0, P, 0, W, P + H, L, corpoCor || ((x, y, z, lx, ly) => ly < 2 ? barriga : cor)], ...(o.corcova ? [[2, P + H, Math.floor(L * 0.6), W - 2, P + H + 3, Math.floor(L * 0.8), cor]] : [])], [0, 0, 0], { nome: "corpo" });
  const [cw, ch, cl] = cab, cy = P + H - Math.floor(ch * 0.6), cx = Math.floor((W - cw) / 2);
  const cabC = [[cx, cy, L - 2, cx + cw, cy + ch, L - 2 + cl, corCab]];
  if (focinho) cabC.push([cx + 1, cy, L - 2 + cl, cx + cw - 1, cy + Math.ceil(ch / 2), L - 2 + cl + focinho[0], focinho[1]]);
  cabC.push([cx + 1, cy + ch - 3, L - 2 + cl, cx + 2, cy + ch - 2, L - 1 + cl, "#141414"], [cx + cw - 2, cy + ch - 3, L - 2 + cl, cx + cw - 1, cy + ch - 2, L - 1 + cl, "#141414"]);
  if (orelha) cabC.push([cx, cy + ch, L - 1, cx + 2, cy + ch + orelha, L + 1, corCab], [cx + cw - 2, cy + ch, L - 1, cx + cw, cy + ch + orelha, L + 1, corCab]);
  if (chifre) cabC.push([cx - 2, cy + ch, L, cx, cy + ch + 2, L + 2, chifre], [cx + cw, cy + ch, L, cx + cw + 2, cy + ch + 2, L + 2, chifre]);
  const cabeca = parte(cabC, [W / 2, cy + ch / 2, L - 2], { nome: "cabeca" });
  const lw = Math.max(2, Math.round(W * 0.3)), perna = (x, z, n) => parte([[x, 0, z, x + lw, P + 1, z + lw, corPerna]], [x + lw / 2, P, z + lw / 2], { nome: n });
  const P4 = { pe1: perna(0, 1, "pe1"), pe2: perna(W - lw, 1, "pe2"), pe3: perna(0, L - lw - 1, "pe3"), pe4: perna(W - lw, L - lw - 1, "pe4") };
  const caudaM = cauda ? parte([[Math.floor(W / 2) - 1, P + H - 3, -cauda, Math.floor(W / 2) + 1, P + H - 1, 0, corCauda]], [W / 2, P + H - 2, 0], { nome: "cauda" }) : null;
  return modelo({ corpo, cabeca, ...P4, cauda: caudaM }, W, L, o.esc || 1);
}
// ---------------- aves ----------------
function ave(o) {
  const { T = 7, corpo: cc, barriga = cc, cabeca: chc = cc, asa = cc, bico = "#2b2420", bicoL = 2, perna = "#6a5a40", pernaAlt = 2, cauda = 3, corCauda = asa, crista = null, garganta = null, pescoco = 0, olho = "#141414" } = o;
  const W = Math.max(3, Math.round(T * 0.6)), L = T, H = Math.max(3, Math.round(T * 0.65)), y0 = pernaAlt;
  const corpo = parte([[0, y0, 0, W, y0 + H, L, (x, y, z, lx, ly) => ly < Math.ceil(H / 2) ? barriga : cc]], [0, 0, 0], { nome: "corpo" });
  const cw = Math.max(3, W - 1), cx = Math.floor((W - cw) / 2), cy = y0 + H - 1 + pescoco, cz = L - 2;
  const cab = [[cx, cy, cz, cx + cw, cy + cw, cz + cw, chc], [cx + 1, cy + 1, cz + cw, cx + cw - 1, cy + 2, cz + cw + bicoL, bico],
    [cx, cy + cw - 2, cz + cw - 2, cx + 1, cy + cw - 1, cz + cw - 1, olho], [cx + cw - 1, cy + cw - 2, cz + cw - 2, cx + cw, cy + cw - 1, cz + cw - 1, olho]];
  if (o.bicoGrande) cab.push([cx, cy, cz + cw, cx + cw, cy + 3, cz + cw + o.bicoGrande, bico], [cx, cy + 2, cz + cw, cx + cw, cy + 3, cz + cw + Math.floor(o.bicoGrande * 0.7), o.bicoListra || bico]);
  if (crista) cab.push([cx + 1, cy + cw, cz, cx + cw - 1, cy + cw + 2, cz + 2, crista]);
  if (garganta) cab.push([cx + 1, cy - 1, cz + cw - 1, cx + cw - 1, cy + 1, cz + cw, garganta]);
  if (pescoco) cab.push([cx + 1, y0 + H - 1, cz, cx + cw - 1, cy, cz + 2, o.corPescoco || chc]);
  const cabeca = parte(cab, [W / 2, cy, cz + cw / 2], { nome: "cabeca" });
  const asaE = parte([[-1, y0 + 1, 1, 0, y0 + H - 1, L - 1, asa]], [0, y0 + H - 1, L / 2], { nome: "asaE" });
  const asaD = parte([[W, y0 + 1, 1, W + 1, y0 + H - 1, L - 1, asa]], [W, y0 + H - 1, L / 2], { nome: "asaD" });
  const caudaM = parte([[1, y0 + 1, -cauda, W - 1, y0 + 2, 0, corCauda]], [W / 2, y0 + 1, 0], { nome: "cauda" });
  const pe1 = parte([[1, 0, Math.floor(L / 2), 2, y0, Math.floor(L / 2) + 1, perna]], [1.5, y0, L / 2], { nome: "pe1" });
  const pe2 = parte([[W - 2, 0, Math.floor(L / 2), W - 1, y0, Math.floor(L / 2) + 1, perna]], [W - 1.5, y0, L / 2], { nome: "pe2" });
  return modelo({ corpo, cabeca, asaE, asaD, cauda: caudaM, pe1, pe2 }, W, L, o.esc || 1);
}
// ---------------- primatas ----------------
function primata(o) {
  const { T = 6, cor, rosto = "#3a2a1e", juba = null, caudaCor = cor, cauda = 12, bracoCor = cor, tufo = null, gorro = null } = o;
  const W = T, H = Math.round(T * 1.1), P = Math.round(T * 0.8);
  const corpo = parte([[0, P, 0, W, P + H, Math.round(T * 0.8), cor]], [0, 0, 0], { nome: "corpo" });
  const cs = Math.round(T * 0.85), cx = Math.floor((W - cs) / 2), cy = P + H - 1;
  const cab = [[cx, cy, 0, cx + cs, cy + cs, cs, cor], [cx + 1, cy + 1, cs, cx + cs - 1, cy + cs - 1, cs + 1, rosto], [cx + 1, cy + cs - 3, cs + 1, cx + 2, cy + cs - 2, cs + 2, "#101010"], [cx + cs - 2, cy + cs - 3, cs + 1, cx + cs - 1, cy + cs - 2, cs + 2, "#101010"]];
  if (juba) cab.push([cx - 1, cy - 1, -1, cx + cs + 1, cy + cs + 1, cs - 1, juba]);
  if (tufo) cab.push([cx - 2, cy + cs - 3, cs - 2, cx, cy + cs, cs, tufo], [cx + cs, cy + cs - 3, cs - 2, cx + cs + 2, cy + cs, cs, tufo]);
  if (gorro) cab.push([cx, cy + cs, 0, cx + cs, cy + cs + 1, cs, gorro]);
  const cabeca = parte(cab, [W / 2, cy, cs / 2], { nome: "cabeca" });
  const braco = (x, n) => parte([[x, P - 1, 2, x + 2, P + H, 4, bracoCor]], [x + 1, P + H - 1, 3], { nome: n });
  const perna = (x, n) => parte([[x, 0, 1, x + 2, P + 1, 3, bracoCor]], [x + 1, P, 2], { nome: n });
  const caudaM = parte([[Math.floor(W / 2) - 1, P, -cauda, Math.floor(W / 2) + 1, P + 2, 0, typeof caudaCor === "function" ? caudaCor : caudaCor]], [W / 2, P + 1, 0], { nome: "cauda" });
  return modelo({ corpo, cabeca, be: braco(-2, "be"), bd: braco(W, "bd"), pe1: perna(0, "pe1"), pe2: perna(W - 2, "pe2"), cauda: caudaM }, W, 4, o.esc || 1);
}
// ---------------- répteis e anfíbios ----------------
function cobra(o) {
  const g = new THREE.Group(), segs = [];
  for (let i = 0; i < o.n; i++) { const w = i === 0 ? 3 : i > o.n - 4 ? 1 + Math.max(0, o.n - 1 - i) * 0.5 : 2; const c = i === 0 ? o.cabeca : ((i % 3) === 1 ? o.mancha : o.cor);
    const s = parte([[0, 0, 0, Math.ceil(w), 2, 3, c], ...(i === 0 ? [[0, 1, 2, 1, 2, 3, "#101010"], [2, 1, 2, 3, 2, 3, "#101010"]] : [])], [Math.ceil(w) / 2, 0, 1.5], { nome: "s" + i }); s.position.set(0, 0, -i * 2.6 * PX); g.add(s); segs.push(s); }
  g.userData.segs = segs; g.userData.P = {}; return g;
}
function sapo(o) {
  const W = o.T, L = o.T + 1;
  const corpo = parte([[0, 1, 0, W, 1 + Math.ceil(W * 0.6), L, o.cor], [0, 0, 0, 2, 2, 3, o.cor], [W - 2, 0, 0, W, 2, 3, o.cor], [1, 1 + Math.ceil(W * 0.6), L - 2, 2, 2 + Math.ceil(W * 0.6), L - 1, "#101010"], [W - 2, 1 + Math.ceil(W * 0.6), L - 2, W - 1, 2 + Math.ceil(W * 0.6), L - 1, "#101010"], [1, 1, L, W - 1, 2, L + 1, o.barriga || o.cor]], [W / 2, 0, L / 2], { nome: "corpo" });
  return modelo({ corpo }, W, L, 1);
}

// ---------------- catálogo dos bichos ----------------
export const BICHOS_MOD = {
  anta: () => quadrupede({ L: 30, W: 12, H: 12, P: 9, cor: "#3b3330", barriga: "#4a403a", cab: [9, 9, 9], focinho: [4, "#2a2420"], orelha: 2, cauda: 1, corPerna: "#2e2724" }),
  capivara: () => quadrupede({ L: 18, W: 11, H: 10, P: 4, cor: "#8a6a48", corpoCor: pad.manchas("#8a6a48", "#74583a", 0.25), cab: [8, 9, 9], focinho: [2, "#5a4430"], orelha: 1, cauda: 0 }),
  boi: () => quadrupede({ L: 28, W: 13, H: 13, P: 10, cor: "#eeeae0", barriga: "#e2ddd0", cab: [8, 9, 10], focinho: [2, "#cfc8b8"], chifre: "#d8d0b8", orelha: 1, corcova: true, cauda: 6, corPerna: "#e2ddd0" }),
  onca: () => quadrupede({ L: 24, W: 8, H: 9, P: 8, cor: "#b5865a", barriga: "#e8d2b4", cab: [7, 7, 7], focinho: [2, "#d8b892"], orelha: 2, cauda: 14 }),
  lontra: () => quadrupede({ L: 20, W: 6, H: 5, P: 2, cor: "#6b4a2f", barriga: "#d8c0a0", cab: [5, 5, 5], focinho: [1, "#d8c0a0"], cauda: 10, esc: 1 }),
  mico: () => primata({ T: 5, cor: "#e8901c", juba: "#f2a52a", rosto: "#3a2416", caudaCor: "#d07818", cauda: 11 }),
  sagui: () => primata({ T: 5, cor: "#8a7f70", rosto: "#d8d0c0", tufo: "#f4f2ee", caudaCor: (x, y, z) => Math.floor(z / 2) % 2 ? "#4a4038" : "#c8beb0", cauda: 11 }),
  bugio: () => primata({ T: 8, cor: "#8a3a1a", rosto: "#2a1a12", juba: "#9a4a22", cauda: 14 }),
  prego: () => primata({ T: 7, cor: "#6b4a30", rosto: "#e8d2b4", gorro: "#2a1e14", cauda: 12 }),
  tucano: () => ave({ T: 9, corpo: "#1a1a1e", barriga: "#1a1a1e", garganta: "#f2c230", asa: "#141418", bico: "#1d1d22", bicoGrande: 7, bicoListra: "#f2c230", corCauda: "#141418", cauda: 5, perna: "#3a5a8a" }),
  saira: () => ave({ T: 5, corpo: "#2a8a5a", barriga: "#3fbf8a", cabeca: "#4ad8b0", asa: "#1d1d22", corCauda: "#f08a2a", cauda: 2 }),
  tie: () => ave({ T: 6, corpo: "#d8202a", barriga: "#e8303a", cabeca: "#d8202a", asa: "#1d1d22", corCauda: "#1d1d22", bico: "#c8c8c8" }),
  sabia: () => ave({ T: 7, corpo: "#8a7a62", barriga: "#e07a2a", cabeca: "#8a7a62", asa: "#7a6a52", bico: "#c8a83a" }),
  bemtevi: () => ave({ T: 7, corpo: "#7a5a30", barriga: "#f2d03a", cabeca: (x, y) => y % 3 === 0 ? "#f4f4f0" : "#1d1d22", asa: "#6a4a28", bico: "#1d1d22" }),
  maritaca: () => ave({ T: 8, corpo: "#3f9f3a", barriga: "#5fbf4a", cabeca: "#3f9f3a", garganta: "#e84a3a", asa: "#2f8a2f", bico: "#e8d8b8", cauda: 4 }),
  araponga: () => ave({ T: 8, corpo: "#f4f4f0", barriga: "#ffffff", cabeca: "#f4f4f0", garganta: "#6aa8a0", asa: "#e8e8e4", bico: "#1d1d22" }),
  picapau: () => ave({ T: 8, corpo: "#1d1d22", barriga: (x, y) => y % 2 ? "#f4f0e0" : "#1d1d22", cabeca: "#1d1d22", crista: "#e8202a", asa: "#2a2a2e", bico: "#5a5a5a", bicoL: 3 }),
  gaviao: () => ave({ T: 11, corpo: "#7a6a5a", barriga: (x, y) => y % 2 ? "#e8dcc8" : "#a8886a", cabeca: "#8a7a6a", asa: "#6a5a4a", bico: "#f2c23a", perna: "#f2c23a", pernaAlt: 3, cauda: 5 }),
  anu: () => ave({ T: 9, corpo: "#d8c8a8", barriga: "#e8dcc4", cabeca: "#c8a878", crista: "#c08a4a", asa: "#a87a4a", bico: "#e8b84a", cauda: 7 }),
  joaobarro: () => ave({ T: 7, corpo: "#b0703a", barriga: "#e8cca8", cabeca: "#b0703a", asa: "#a0602a", bico: "#5a4a3a", pernaAlt: 3 }),
  queroquero: () => ave({ T: 9, corpo: "#a8a8a0", barriga: "#f4f4f0", garganta: "#1d1d22", cabeca: "#a8a8a0", crista: "#1d1d22", asa: "#8a8a80", bico: "#e8706a", perna: "#e8706a", pernaAlt: 6 }),
  seriema: () => ave({ T: 11, corpo: "#a8987a", barriga: "#d8ccb4", cabeca: "#a8987a", crista: "#8a7a5a", asa: "#9a8a6a", bico: "#e8402a", bicoL: 3, perna: "#e8402a", pernaAlt: 12, pescoco: 5, cauda: 6 }),
  jacu: () => ave({ T: 12, corpo: "#3a2e28", barriga: "#4a3a30", cabeca: "#3a2e28", garganta: "#e83a2a", asa: "#2e241e", bico: "#5a5a5a", perna: "#e85a4a", pernaAlt: 4, cauda: 7, pescoco: 2 }),
  jacutinga: () => ave({ T: 12, corpo: "#1d1d22", barriga: "#1d1d22", cabeca: "#1d1d22", crista: "#f4f4f4", garganta: "#d83a3a", asa: (x, y) => y % 3 ? "#1d1d22" : "#f4f4f4", bico: "#5a8ad8", perna: "#d85a5a", pernaAlt: 4, cauda: 7, pescoco: 2 }),
  garca: () => ave({ T: 11, corpo: "#ffffff", barriga: "#ffffff", cabeca: "#ffffff", asa: "#f4f4f4", bico: "#f2c23b", bicoL: 5, perna: "#2a2a2a", pernaAlt: 13, pescoco: 9, cauda: 3 }),
  coruja: () => ave({ T: 7, corpo: "#7a5a3a", barriga: (x, y) => y % 2 ? "#c8a878" : "#8a6a4a", cabeca: "#7a5a3a", asa: "#6a4a2a", bico: "#c8c8b8", olho: "#f2c23a", bicoL: 1 }),
  urutau: () => ave({ T: 9, corpo: (x, y, z) => (x + y + z) % 3 ? "#8a7a68" : "#5a4a3a", barriga: "#9a8a78", cabeca: "#8a7a68", asa: "#7a6a58", bico: "#5a4a3a", olho: "#f2c23a", bicoL: 1, cauda: 6 }),
  gralha: () => ave({ T: 9, corpo: "#2f5fa8", barriga: "#f2f2f0", cabeca: "#1d1d22", crista: "#1d1d22", asa: "#2a4f90", bico: "#1d1d22", cauda: 6 }),
  sanhaco: () => ave({ T: 7, corpo: "#7aa0c0", barriga: "#9ab8d0", cabeca: "#8ab0c8", asa: "#5a88b0", bico: "#4a4a4a" }),
  sapo: () => sapo({ T: 6, cor: "#8a9a70", barriga: "#d8d0b0" }),
  perereca: () => sapo({ T: 4, cor: "#7ac85a", barriga: "#e8f0c0" }),
  jararaca: () => cobra({ n: 10, cor: "#9a7a52", mancha: "#4a3420", cabeca: "#7a5a3a" }),
};
// anima os bichos (pernas, asas, cauda, segmentos da cobra)
export function animarBicho(o, t, v, voando = false) {
  const P = o.userData.P || {}, f = t * (6 + v * 2), a = Math.min(1, v) * 0.7;
  if (P.pe1) P.pe1.rotation.x = Math.sin(f) * a; if (P.pe2) P.pe2.rotation.x = -Math.sin(f) * a;
  if (P.pe3) P.pe3.rotation.x = -Math.sin(f) * a; if (P.pe4) P.pe4.rotation.x = Math.sin(f) * a;
  if (P.be) P.be.rotation.x = -Math.sin(f) * a; if (P.bd) P.bd.rotation.x = Math.sin(f) * a;
  if (P.cauda) P.cauda.rotation.y = Math.sin(t * 3) * 0.25;
  if (P.asaE) { const b = voando ? Math.sin(t * 22) * 0.9 : 0; P.asaE.rotation.z = -b; P.asaD.rotation.z = b; }
  if (P.cabeca && !voando) P.cabeca.rotation.y = Math.sin(t * 0.9 + (o.userData.k || 0)) * 0.25;
  if (o.userData.segs) o.userData.segs.forEach((s, i) => { s.position.x = Math.sin(t * 5 - i * 0.7) * 0.06 * Math.min(1, v + 0.2); });
}

// ---------------- Lontrilha e geoesferas ----------------
export function lontrilhaVoxel() {
  const marrom = "#8a5a34", creme = "#e8cca0", camu = pad.ruido("#4a5a3a", pad.ruido("#2f3a26", "#6a7a4a", 0.5, 9), 0.4, 4);
  const pe = (x, n) => parte([[x, 0, 2, x + 3, 6, 6, marrom], [x, 0, 6, x + 3, 1, 8, "#6a4426"]], [x + 1.5, 6, 4], { nome: n });
  const corpo = parte([[1, 6, 1, 10, 19, 8, (x, y, z, lx, ly, lz) => lz > 4 && lx > 1 && lx < 7 ? creme : marrom], [0, 10, 0, 11, 11, 9, "#5a6a3a"], [8, 9, 7, 10, 12, 9, "#5ab0d8"]], [0, 0, 0], { nome: "corpo" });
  const cabeca = parte([[1, 19, 1, 10, 27, 9, marrom], [3, 19, 9, 8, 23, 11, creme], [4, 22, 11, 7, 23, 12, "#2a1a10"], [1, 24, 8, 10, 26, 10, "#141418"], [0, 27, 0, 11, 29, 10, camu], [-2, 26, -2, 13, 27, 12, camu], [0, 26, -1, 2, 28, 1, marrom], [9, 26, -1, 11, 28, 1, marrom]], [5.5, 19, 5], { nome: "cabeca" });
  const be = parte([[-2, 10, 3, 1, 18, 6, marrom]], [-0.5, 18, 4.5], { nome: "be" });
  const bd = parte([[10, 10, 3, 13, 18, 6, marrom], [11, 0, 6, 12, 26, 7, (x, y) => y % 6 === 0 ? "#2f5a2a" : "#4a7a3a"]], [11.5, 18, 4.5], { nome: "bd" });
  const cauda = parte([[4, 4, -12, 7, 7, 1, marrom]], [5.5, 6, 1], { nome: "cauda" });
  return modelo({ pe1: pe(2, "pe1"), pe2: pe(6, "pe2"), corpo, cabeca, be, bd, cauda }, 11, 9, 1);
}
export const ESFERA_MOD = {
  hidrosfera: () => { const a = "#3f8fe8", b = "#2a6ac0", cl = "#bfe0ff";
    const saia = parte([[-2, 3, -2, 13, 8, 11, pad.ruido(cl, "#9fd0ff", 0.5, 3)]], [5.5, 3, 4.5], { nome: "saia" });
    const corpo = parte([[1, 8, 1, 10, 18, 8, a], [3, 0, 3, 5, 4, 5, b], [6, 0, 3, 8, 4, 5, b]], [0, 0, 0], { nome: "corpo" });
    const cabeca = parte([[1, 18, 1, 10, 27, 9, a], [0, 19, -1, 11, 28, 2, b], [0, 13, -1, 2, 27, 4, b], [9, 13, -1, 11, 27, 4, b], [3, 22, 9, 4, 24, 10, "#ffffff"], [7, 22, 9, 8, 24, 10, "#ffffff"], [4, 20, 9, 7, 21, 10, "#1d2a60"], [8, 27, 1, 11, 29, 4, "#ff8fbf"]], [5.5, 18, 5], { nome: "cabeca" });
    return modelo({ saia, corpo, cabeca, be: parte([[-2, 10, 3, 1, 17, 5, b]], [-0.5, 17, 4], { nome: "be" }), bd: parte([[10, 10, 3, 13, 17, 5, b]], [11.5, 17, 4], { nome: "bd" }) }, 11, 9, 0.95); },
  atmosfera: () => { const n = pad.ruido("#f4f2ff", "#d8d2f4", 0.6, 5);
    const corpo = parte([[2, 6, 2, 9, 16, 8, n], [3, 2, 3, 8, 6, 7, n], [4, 0, 4, 6, 2, 6, "#d8d2f4"]], [0, 0, 0], { nome: "corpo" });
    const cabeca = parte([[0, 16, 0, 11, 25, 9, n], [3, 25, 2, 8, 28, 7, n], [6, 28, 3, 9, 30, 6, "#d8d2f4"], [3, 20, 9, 4, 22, 10, "#3a3a8a"], [7, 20, 9, 8, 22, 10, "#3a3a8a"]], [5.5, 16, 4.5], { nome: "cabeca" });
    return modelo({ corpo, cabeca, be: parte([[-1, 11, 3, 2, 14, 5, "#7a5ad0"]], [0.5, 14, 4], { nome: "be" }), bd: parte([[9, 11, 3, 12, 14, 5, "#7a5ad0"]], [10.5, 14, 4], { nome: "bd" }) }, 11, 9, 0.95); },
  litosfera: () => { const pele = pad.manchas("#6a4a32", "#4a3222", 0.25, 6), musgo = pad.ruido("#5fae45", "#3f8a35", 0.5, 2), sh = pad.ruido("#2a3a6a", "#e8e8f0", 0.88, 8);
    const pe = (x, n) => parte([[x, 0, 2, x + 4, 9, 6, sh]], [x + 2, 9, 4], { nome: n });
    const corpo = parte([[0, 9, 1, 12, 21, 8, pele]], [0, 0, 0], { nome: "corpo" });
    const cabeca = parte([[1, 21, 1, 11, 30, 9, pele], [1, 21, 8, 11, 25, 10, musgo], [3, 26, 9, 4, 27, 10, "#141414"], [7, 26, 9, 8, 27, 10, "#141414"]], [6, 21, 5], { nome: "cabeca" });
    return modelo({ pe1: pe(1, "pe1"), pe2: pe(7, "pe2"), corpo, cabeca, be: parte([[-3, 11, 3, 0, 20, 6, pele], [-3, 10, 3, 0, 12, 6, musgo]], [-1.5, 20, 4.5], { nome: "be" }), bd: parte([[12, 11, 3, 15, 20, 6, pele], [12, 10, 3, 15, 12, 6, musgo]], [13.5, 20, 4.5], { nome: "bd" }) }, 12, 9, 1); },
  pirosfera: () => { const lava = (x, y, z) => (x * 3 + y * 5 + z) % 7 === 0 ? "#ff8a1a" : "#2a1a16";
    const pe = (x, n) => parte([[x, 0, 2, x + 3, 7, 5, lava]], [x + 1.5, 7, 3.5], { nome: n });
    const corpo = parte([[1, 7, 1, 10, 18, 7, lava]], [0, 0, 0], { nome: "corpo" });
    const fogo = (x, y) => y > 27 ? "#ffe04a" : y > 23 ? "#ffa01a" : "#f2562e";
    const cabeca = parte([[0, 18, 0, 11, 26, 9, fogo], [1, 26, 1, 10, 30, 8, fogo], [3, 30, 2, 8, 33, 6, fogo], [5, 33, 3, 7, 35, 5, "#fff3a0"], [3, 21, 9, 4, 23, 10, "#2a1a10"], [7, 21, 9, 8, 23, 10, "#2a1a10"]], [5.5, 18, 4.5], { nome: "cabeca", brilho: true });
    return modelo({ pe1: pe(2, "pe1"), pe2: pe(6, "pe2"), corpo, cabeca, be: parte([[-2, 9, 2, 1, 17, 5, lava]], [-0.5, 17, 3.5], { nome: "be" }), bd: parte([[10, 9, 2, 13, 17, 5, lava]], [11.5, 17, 3.5], { nome: "bd" }) }, 11, 8, 1); },
  biosfera: () => { const pele = "#a8704a", folha = pad.ruido("#5fae45", "#3f8a35", 0.5, 4), cab = pad.ruido("#f4f4f4", "#d8dcec", 0.6, 7);
    const pe = (x, n) => parte([[x, 0, 2, x + 3, 7, 5, pad.ruido("#5a7a3a", "#3a5a2a", 0.5, 3)]], [x + 1.5, 7, 3.5], { nome: n });
    const corpo = parte([[1, 7, 1, 10, 18, 7, (x, y) => y < 11 ? folha(x, y, 0) : pele]], [0, 0, 0], { nome: "corpo" });
    const cabeca = parte([[1, 18, 1, 10, 26, 8, pele], [-1, 23, -1, 12, 30, 7, cab], [3, 21, 8, 4, 23, 9, "#2a1a10"], [7, 21, 8, 8, 23, 9, "#2a1a10"]], [5.5, 18, 4.5], { nome: "cabeca" });
    return modelo({ pe1: pe(2, "pe1"), pe2: pe(6, "pe2"), corpo, cabeca, be: parte([[-2, 9, 2, 1, 17, 5, "#7ac0f0"]], [-0.5, 17, 3.5], { nome: "be" }), bd: parte([[10, 9, 2, 13, 17, 5, "#7ac0f0"]], [11.5, 17, 3.5], { nome: "bd" }) }, 11, 8, 1); },
};
export function animarPersonagem(o, t, v = 0, acena = 0) {
  const P = o.userData.P || {}, f = t * 7, a = Math.min(1, v / 3) * 0.7;
  if (P.pe1) P.pe1.rotation.x = Math.sin(f) * a; if (P.pe2) P.pe2.rotation.x = -Math.sin(f) * a;
  if (P.be) P.be.rotation.x = -Math.sin(f) * a; if (P.bd) P.bd.rotation.x = acena ? -2.4 + Math.sin(t * 8) * 0.4 : Math.sin(f) * a;
  if (P.cabeca) P.cabeca.rotation.y = Math.sin(t * 0.8) * 0.15;
  if (P.cauda) P.cauda.rotation.y = Math.sin(t * 2.5) * 0.35;
  if (P.saia) P.saia.rotation.y = Math.sin(t * 1.5) * 0.1;
}

// ---------------- objetos do mundo ----------------
export const OBJ_MOD = {
  sacola: () => modelo({ a: parte([[0, 0, 0, 5, 4, 4, "#f2f0ea"], [1, 4, 1, 2, 6, 2, "#f2f0ea"], [3, 4, 1, 4, 6, 2, "#f2f0ea"]]) }, 5, 4),
  garrafa: () => { const m = modelo({ a: parte([[0, 0, 0, 3, 3, 8, "#6ab8e8"], [1, 1, 8, 2, 2, 10, "#2f7fc4"]]) }, 3, 10); m.rotation.y = 0.7; return m; },
  pneu: () => modelo({ a: parte([[0, 0, 0, 10, 3, 10, (x, y, z) => { const d = Math.hypot(x - 4.5, z - 4.5); return d > 4.8 ? null : d < 2.4 ? (y < 2 ? "#5aa6c8" : null) : "#2b2b2b"; }]]) }, 10, 10),
  vaso: () => modelo({ a: parte([[0, 0, 0, 6, 5, 6, (x, y, z, lx, ly, lz) => ly > 0 && lx > 0 && lx < 5 && lz > 0 && lz < 5 ? (ly === 4 ? "#5aa6c8" : null) : "#c0603a"]]) }, 6, 6),
  armadilha: () => modelo({ a: parte([[0, 0, 0, 1, 7, 1, "#7a5232"], [8, 0, 0, 9, 7, 1, "#7a5232"], [0, 6, 0, 9, 7, 1, "#c8b080"], [4, 0, 0, 5, 6, 1, "#c8b080"], [2, 0, 1, 7, 1, 6, (x, z) => "#c8b080"]]) }, 9, 6),
  gaiola: () => modelo({ a: parte([[0, 0, 0, 7, 8, 7, (x, y, z, lx, ly, lz) => (lx % 3 === 0 || lz % 3 === 0 || ly === 0 || ly === 7) && (lx === 0 || lx === 6 || lz === 0 || lz === 6 || ly === 0 || ly === 7) ? "#c8a060" : null], [2, 1, 2, 5, 4, 5, "#d8202a"]]) }, 7, 7),
  toco: () => modelo({ a: parte([[0, 0, 0, 8, 5, 8, (x, y, z, lx, ly, lz) => ly === 4 ? "#d8b07a" : "#7a5232"]]) }, 8, 8),
};
