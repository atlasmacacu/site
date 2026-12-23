// ===== MOTOR DO MAPA 3D (Quem está poluindo?) =====
// Reaproveita o mapa da Expedição Geográfica: relevo, textura, chão em alta resolução, rios, ruas, pontes,
// árvores, casas, eucaliptais, pedras e rótulos. Os arquivos são lidos da pasta ../expedicao/ (não são copiados).
import * as THREE from "../../expedicao/mapa/three.module.min.js";
export { THREE };

const BASE = new URL("../../expedicao/", import.meta.url).href;
const BASE_QEP = new URL("../", import.meta.url).href;
const prm = new URLSearchParams(location.search);
export const TESTE = prm.has("teste");

// perfil do aparelho: "celular" (tablets e celulares, mais leve) ou "pc"
function recomendarPerfil() { const toque = matchMedia("(pointer:coarse)").matches, pequeno = Math.min(screen.width, screen.height) < 820, mem = navigator.deviceMemory || 8; return toque || pequeno || mem <= 4 ? "celular" : "pc"; }
export const PERFIL = (() => { let p = prm.get("modo"); try { p = p || localStorage.getItem("qep_perfil"); } catch {} return p === "celular" || p === "pc" ? p : recomendarPerfil(); })();
const CEL = PERFIL === "celular";

export let M_POR_UN = 1000 / 24.67;
let EXAG = 1.8; const vy = m => m / M_POR_UN * EXAG;
export let D, GW, GH, P, DW, DH;
let altBuf, grade, vizGrade, AGF = null, AGW = 0, AGH = 0;
const ALT = i => altBuf[i] / 10;
export const BAC = (gx, gy) => grade[gy * GW + gx];
export const USO = (gx, gy) => grade[2 * GW * GH + gy * GW + gx];
export const celula = (x, z) => [Math.max(0, Math.min(GW - 1, Math.round(x / P))), Math.max(0, Math.min(GH - 1, Math.round(z / P)))];
export const aguaEm = (x, z) => { if (!AGF) return 0; const i = Math.round(x), j = Math.round(z); return i < 0 || j < 0 || i >= AGW || j >= AGH ? 0 : AGF[j * AGW + i]; };
export function dentro(x, z) { if (x < 0 || z < 0 || x > DW || z > DH) return false; const [gx, gz] = celula(x, z); return !!BAC(gx, gz); }
export function vizinho(x, z) { const [gx, gz] = celula(x, z), v = vizGrade[gz * GW + gx]; return v ? D.vizinhos[v - 1] : ""; }

/* ---------- carregamento com progresso ---------- */
const CARGA = { tam: {}, lido: {}, feitos: 0, etapas: 8, cb: null, pct: 0 };
function progresso(etapa) {
  let tot = 0, lido = 0; for (const k in CARGA.tam) { tot += CARGA.tam[k]; lido += Math.min(CARGA.tam[k], CARGA.lido[k] || 0); }
  const pct = Math.min(100, Math.round(((tot ? 0.7 * lido / tot : 0) + 0.3 * Math.min(1, CARGA.feitos / CARGA.etapas)) * 100));
  if (pct >= CARGA.pct) CARGA.pct = pct; if (CARGA.cb) CARGA.cb(CARGA.pct, etapa);
}
async function baixar(rel, tam, base = BASE) {
  const url = base + rel, chave = rel.split("?")[0]; CARGA.tam[chave] = tam || 1e5;
  const r = await fetch(url); if (!r.ok) throw new Error(rel + " " + r.status);
  if (!r.body || !r.body.getReader) { const b = await r.blob(); CARGA.lido[chave] = CARGA.tam[chave]; progresso(); return b; }
  const rd = r.body.getReader(), partes = []; let n = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; partes.push(value); n += value.length; CARGA.lido[chave] = n; progresso(); }
  CARGA.lido[chave] = CARGA.tam[chave]; progresso();
  return new Blob(partes, { type: r.headers.get("content-type") || "" });
}
async function etapa(nome) { CARGA.feitos++; progresso(nome); await new Promise(r => setTimeout(r, 16)); }
async function pixels(rel, tam) {
  const bmp = await createImageBitmap(await baixar(rel, tam), { colorSpaceConversion: "none", premultiplyAlpha: "none" });
  const cv = document.createElement("canvas"); cv.width = bmp.width; cv.height = bmp.height;
  const cx = cv.getContext("2d", { willReadFrequently: true }); cx.drawImage(bmp, 0, 0); return cx.getImageData(0, 0, bmp.width, bmp.height).data;
}
export function canvasTex(w, h, desenho) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; desenho(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/* ---------- relevo e pedras ---------- */
function altTerreno(x, z) {
  const fx = Math.max(0, Math.min(GW - 1.001, x / P)), fz = Math.max(0, Math.min(GH - 1.001, z / P));
  const x0 = Math.floor(fx), z0 = Math.floor(fz), tx = fx - x0, tz = fz - z0, i = z0 * GW + x0;
  const a = ALT(i), b = ALT(i + 1), c = ALT(i + GW), d = ALT(i + GW + 1);
  return tx + tz <= 1 ? a + (b - a) * tx + (c - a) * tz : d + (c - d) * (1 - tx) + (b - d) * (1 - tz);
}
const ROCHAS = [], ARV_ROCHA = [];
function formaRocha(o, x, z) {
  const dx = x - o.x, dz = z - o.z; if (Math.abs(dx) > o.rx * 1.3 && Math.abs(dz) > o.rx * 1.3) return 2;
  const c = Math.cos(o.ang), s = Math.sin(o.ang), lx = (dx * c + dz * s) / o.rx, lz = (-dx * s + dz * c) / o.rz, th = Math.atan2(lz, lx);
  formaRocha.th = th; return Math.hypot(lx, lz) / raioRocha(o, th);
}
const raioRocha = (o, th) => 1 + (o.irr ?? 1) * (0.1 * Math.sin(th * 3 + o.x) + 0.05 * Math.sin(th * 7 + o.z) + 0.035 * Math.sin(th * 13 + o.x * 0.7) + 0.02 * Math.sin(th * 23));
const exRocha = (o, th) => (o.ex || 4) * (1 + (o.assim || 0) * Math.cos(th - (o.lado || 0)));
const perfilRocha = (o, u, th = formaRocha.th || 0) => u >= 1 ? -1e9 : o.b + (o.T - o.b) * (Math.sqrt(Math.max(0, 1 - Math.pow(u, exRocha(o, th)))) * (1 + 0.035 * Math.sin(th * 9 + u * 6) * u) - 0.02 * Math.max(0, Math.sin(th * 17 + o.z)) * u);
function rochaAlt(x, z) { let m = -1e9; for (const o of ROCHAS) { const u = formaRocha(o, x, z); if (u < 1) m = Math.max(m, perfilRocha(o, u)); } return m; }
function rochaParede(x, z) { for (const o of ROCHAS) { const u = formaRocha(o, x, z); if (u < 1.08 && u > (o.topo || 0.45)) return true; } return false; }
export function altEm(x, z) { const a = altTerreno(x, z); return ROCHAS.length ? Math.max(a, rochaAlt(x, z)) : a; }
function defRocha(g) {
  const ca = Math.cos(g.ang), sa = Math.sin(g.ang), L = g.lobos.map(l => ({ ...g, ...l, lobos: null, x: g.x + l.dx * ca - l.dz * sa, z: g.z + l.dx * sa + l.dz * ca, ang: g.ang + (l.ang || 0) }));
  let b = 1e9, t = -1e9;
  for (const o of L) { const c = Math.cos(o.ang), s = Math.sin(o.ang);
    for (let k = 0; k < 48; k++) { const a = k / 48 * Math.PI * 2; for (const r of [0, 0.3, 0.6, 1]) { const lx = Math.cos(a) * o.rx * r, lz = Math.sin(a) * o.rz * r, v = altTerreno(o.x + lx * c - lz * s, o.z + lx * s + lz * c); if (r === 1) b = Math.min(b, v); t = Math.max(t, v); } } }
  const T = t + g.extra;
  for (const o of L) { o.b = b - 15; o.T = o.b + (T - o.b) * (o.h ?? 1); o.grupo = g; ROCHAS.push(o); }
  if (g.mata) { let sem = g.x * 13 + g.z * 7; const rnd = () => (sem = (sem * 9301 + 49297) % 233280) / 233280;
    for (const o of L) { const n = Math.round(o.rx * o.rz * g.mata); for (let k = 0; k < n; k++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * (o.topo || 0.4) * 0.95, lx = Math.cos(a) * o.rx * r, lz = Math.sin(a) * o.rz * r, c = Math.cos(o.ang), s = Math.sin(o.ang); ARV_ROCHA.push([o.x + lx * c - lz * s, o.z + lx * s + lz * c, 0.7 + rnd() * 0.6]); } } }
}
function criarRochas() {
  const ruido = (a, b) => Math.sin(a * 12.9898 + b * 78.233) * 43758.5453 % 1;
  for (const o of ROCHAS) {
    const g = o.grupo, base = g.cor || [0.46, 0.45, 0.42], E = g.estrias ?? 1;
    const NR = CEL ? 18 : 26, NS = CEL ? 64 : 100, pos = [], cor = [], idx = [], c = Math.cos(o.ang), s = Math.sin(o.ang), cr = new THREE.Color();
    for (let i = 0; i <= NR; i++) for (let j = 0; j < NS; j++) {
      const uu = i / NR, u = Math.min(1.03, Math.pow(uu, 0.7) * 1.03), th = j / NS * Math.PI * 2, k = raioRocha(o, th);
      const lx = Math.cos(th) * o.rx * u * k, lz = Math.sin(th) * o.rz * u * k, x = o.x + lx * c - lz * s, z = o.z + lx * s + lz * c;
      const h = u >= 1 ? Math.min(o.b, altTerreno(x, z) - 8) : perfilRocha(o, u, th), rel = (h - o.b) / (o.T - o.b);
      pos.push(x, h / M_POR_UN, z);
      const st = Math.sin(th * 29 + o.x) * 0.55 + Math.sin(th * 61 + o.z) * 0.3 + Math.sin(th * 11) * 0.15, st2 = Math.sin(th * 97 + o.x * 3) * 0.5 + Math.sin(th * 43 - o.z) * 0.5, tufo = Math.sin(th * 7 + h * 0.06) + Math.sin(th * 13 - h * 0.04);
      if ((u < (o.topo || 0.45) && tufo > -1.4) || rel < 0.1 || u > 0.97) cr.setHex(tufo > 0.6 ? 0x2f5a2a : rel < 0.1 ? 0x2f552a : 0x3f6e34);
      else if (tufo > 1.6 && rel < 0.85) cr.setHex(0x4d7a3a);
      else { let r = base[0], gg = base[1], bb = base[2]; const v = 1 + st * 0.1 * E + (ruido(i, j) - 0.5) * 0.06; r *= v; gg *= v; bb *= v;
        if (st > 0.55 && E > 0) { const m = Math.min(1, (st - 0.55) * 2.5) * 0.7; r += (0.7 - r) * m; gg += (0.69 - gg) * m; bb += (0.66 - bb) * m; }
        if (st2 > 0.72 && E > 0) { r *= 0.62; gg *= 0.6; bb *= 0.58; }
        cr.setRGB(r, gg, bb); }
      cor.push(cr.r, cr.g, cr.b);
    }
    for (let i = 0; i < NR; i++) for (let j = 0; j < NS; j++) { const a = i * NS + j, b = i * NS + (j + 1) % NS, d = a + NS, e = b + NS; idx.push(a, b, d, b, e, d); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("color", new THREE.Float32BufferAttribute(cor, 3)); geo.setIndex(idx); geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })); m.scale.y = EXAG; m.frustumCulled = false; m.castShadow = true; m.receiveShadow = true; cena.add(m);
  }
}
export const chao = (x, z) => vy(altEm(x, z));

/* ---------- cena ---------- */
export let renderer, cena, cam;
let geo, pos, arvores, casas, telhas, eucs, DET = null;
const mtx = new THREE.Matrix4(), qt = new THREE.Quaternion(), sc = new THREE.Vector3(), ps = new THREE.Vector3(), EIXO_Y = new THREE.Vector3(0, 1, 0);
const corArv = [0x2f6a2e, 0x3d7c34, 0x285c2a, 0x4a8a3a, 0x5b9440].map(c => new THREE.Color(c));
const corLaje = new THREE.Color(0xb9b5ab), corTmp = new THREE.Color();
const corCasa = [0xf3efe2, 0xf2d7a8, 0xe9c2b0, 0xdfe8f0, 0xf6e7b0].map(c => new THREE.Color(c)), corTelha = [0xb4553a, 0x9a4b2f, 0xc4683f].map(c => new THREE.Color(c));
const MAX_ARV = CEL ? 6000 : 12000, MAX_C = CEL ? 3000 : 6000, MAX_EUC = CEL ? 800 : 1600, RAIO_POV = CEL ? 120 : 180;
export const ROT = [];   // rótulos (placas das localidades e topônimos)

/* chão em alta resolução perto do jogador (blocos de 64 unidades numa textura circular) */
const HD = { ok: false, idx: null, U: 64, TS: 512, N: CEL ? 3 : 4, cache: new Map(), tex: null, vazio: null, R: { value: new THREE.Vector4(0, 0, 1, 0) }, ox: -9999, oz: -9999, casa: [], fila: [] };
async function iniciarHD() {
  try {
    const r = await fetch(BASE + "mapa/hd/indice.json?v=1"); if (!r.ok) throw new Error("sem índice"); const j = await r.json(); HD.idx = new Set(j.blocos); HD.U = j.U; HD.TS = j.TS;
    const L = HD.N * HD.TS;
    HD.tex = new THREE.DataTexture(new Uint8Array(L * L * 4), L, L, THREE.RGBAFormat); HD.tex.colorSpace = THREE.SRGBColorSpace;
    HD.tex.wrapS = HD.tex.wrapT = THREE.RepeatWrapping; HD.tex.magFilter = THREE.LinearFilter; HD.tex.minFilter = THREE.LinearFilter; HD.tex.generateMipmaps = false; HD.tex.needsUpdate = true;
    renderer.initTexture(HD.tex);
    HD.vazio = new THREE.DataTexture(new Uint8Array(HD.TS * HD.TS * 4), HD.TS, HD.TS, THREE.RGBAFormat);
    HD.casa = new Array(HD.N * HD.N).fill(null); HD.ok = true;
  } catch (e) { console.warn("chão em alta resolução indisponível", e); HD.tex = new THREE.DataTexture(new Uint8Array(4), 1, 1); HD.tex.needsUpdate = true; }
}
function blocoHD(k) {
  if (!HD.cache.has(k)) HD.cache.set(k, fetch(`${BASE}mapa/hd/t_${k}.jpg?v=1`).then(r => r.ok ? r.blob() : null).then(b => b && createImageBitmap(b)).then(bmp => { if (!bmp) return null; const t = new THREE.Texture(bmp); t.flipY = false; return t; }).catch(() => null));
  return HD.cache.get(k);
}
const modN = v => ((v % HD.N) + HD.N) % HD.N;
function colocarHD(i, j, t) { const s = modN(i) + modN(j) * HD.N; HD.casa[s] = t ? `${i}_${j}` : null; renderer.copyTextureToTexture(t || HD.vazio, HD.tex, null, new THREE.Vector2(modN(i) * HD.TS, modN(j) * HD.TS)); }
function atualizarHD(px, pz) {
  if (!HD.ok) return;
  const ox = Math.round(px / HD.U - HD.N / 2), oz = Math.round(pz / HD.U - HD.N / 2);
  if (ox !== HD.ox || oz !== HD.oz) {
    HD.ox = ox; HD.oz = oz; HD.R.value.set(ox * HD.U, oz * HD.U, HD.N * HD.U, 1);
    for (let j = oz; j < oz + HD.N; j++) for (let i = ox; i < ox + HD.N; i++) {
      const k = `${i}_${j}`, s = modN(i) + modN(j) * HD.N; if (HD.casa[s] === k) continue;
      colocarHD(i, j, null);
      if (HD.idx.has(k)) blocoHD(k).then(t => { if (t && i >= HD.ox && j >= HD.oz && i < HD.ox + HD.N && j < HD.oz + HD.N) HD.fila.push([i, j, t]); });
    }
    if (HD.cache.size > HD.N * HD.N * 3) for (const k of [...HD.cache.keys()]) { const [i, j] = k.split("_").map(Number); if (i < ox - 2 || j < oz - 2 || i > ox + HD.N + 1 || j > oz + HD.N + 1) { HD.cache.get(k).then(t => t && t.dispose && t.dispose()); HD.cache.delete(k); } }
  }
  const f = HD.fila.shift(); if (f) { const [i, j, t] = f; if (i >= HD.ox && j >= HD.oz && i < HD.ox + HD.N && j < HD.oz + HD.N) colocarHD(i, j, t); }
}

/* sombras (computador): seguem o jogador */
const SOMBRA = { on: (() => { const q = prm.get("sombras"); if (q === "0") return false; if (q === "1") return true; return !CEL; })(), tam: 2048, r: 40, sol: null, dir: new THREE.Vector3(-1, 1.4, -0.6).normalize(), q: 0 };
function moverSol(x, z) {
  const s = SOMBRA.sol; if (!s || !SOMBRA.on) return; const y = chao(x, z), passo = SOMBRA.r * 2 / SOMBRA.tam;
  const qx = Math.round(x / passo) * passo, qz = Math.round(z / passo) * passo;
  s.target.position.set(qx, y, qz); s.position.set(qx + SOMBRA.dir.x * 300, y + SOMBRA.dir.y * 300, qz + SOMBRA.dir.z * 300); s.target.updateMatrixWorld();
  if (++SOMBRA.q % 2 === 0) renderer.shadowMap.needsUpdate = true;
}

/* ---------- carregar o mapa ---------- */
export async function carregarMapa(canvas, aoProgresso) {
  CARGA.cb = aoProgresso;
  D = JSON.parse(await (await baixar("mapa/dados.json?v=16", 1457942)).text());
  ({ GW, GH, P, DW, DH } = D); if (D.unkm) M_POR_UN = 1000 / D.unkm;
  const [pa, pg, pv, pw] = await Promise.all([pixels("mapa/altitude.png?v=7", 231010), pixels("mapa/grade.png?v=7", 4e4), pixels("mapa/viz.png?v=6", 4e3), pixels("mapa/agua.png?v=3", 21134)]);
  AGW = Math.floor(DW) + 1; AGH = Math.floor(DH) + 1; AGF = new Uint8Array(AGW * AGH); for (let i = 0; i < AGW * AGH; i++) AGF[i] = pw[i * 4];
  vizGrade = new Uint8Array(GW * GH); for (let i = 0; i < GW * GH; i++) vizGrade[i] = pv[i * 4];
  altBuf = new Uint16Array(GW * GH); grade = new Uint8Array(GW * GH * 3);
  for (let i = 0; i < GW * GH; i++) { altBuf[i] = pa[i * 4] * 256 + pa[i * 4 + 1]; grade[i] = pg[i * 4]; grade[GW * GH + i] = pg[i * 4 + 1]; grade[2 * GW * GH + i] = pg[i * 4 + 2]; }
  ROCHAS.length = 0; ARV_ROCHA.length = 0;
  defRocha({ nome: "Pedra do Colégio", x: 802, z: 412, ang: -0.83, extra: 110, cor: [0.33, 0.285, 0.255], estrias: 1.6, mata: 1.4,
    lobos: [{ dx: 3, dz: 0, rx: 8.4, rz: 6.4, h: 1, ex: 10, topo: 0.5, assim: 0.25, lado: 3.1 }, { dx: -6.2, dz: 0.8, rx: 6, rz: 5.2, h: 0.78, ex: 3.6, topo: 0.28, irr: 0.6 }] });
  defRocha({ nome: "Pedra do Faraó", x: 963, z: 310, ang: -0.4, extra: 90, cor: [0.47, 0.45, 0.42], estrias: 1.1, mata: 0.4,
    lobos: [{ dx: 0, dz: 0, rx: 9.5, rz: 7, h: 1, ex: 3.4, topo: 0.38, assim: 0.55, lado: 0.4 }, { dx: 6, dz: -2, rx: 4.8, rz: 4.2, h: 0.82, ex: 2.6, topo: 0.25 }] });
  defRocha({ nome: "Pedra do Focinho de Porco", x: 568, z: 52, ang: 0.3, extra: 80, cor: [0.44, 0.43, 0.4], estrias: 0.9, mata: 0.25,
    lobos: [{ dx: 0, dz: 0, rx: 5.6, rz: 4.4, h: 1, ex: 2, topo: 0.2, assim: 0.35, lado: 1.2 }, { dx: 3.4, dz: 0.5, rx: 2.4, rz: 2, h: 1.35, ex: 1.4, topo: 0.06 }] });
  defRocha({ nome: "Pico do André", x: 226, z: 237, ang: 0.5, extra: 70, cor: [0.47, 0.46, 0.43], estrias: 1, mata: 0.5, lobos: [{ dx: 0, dz: 0, rx: 8, rz: 5.6, h: 1, ex: 3, topo: 0.38, assim: 0.4, lado: 2.4 }] });

  await etapa("montando o relevo");
  renderer = new THREE.WebGLRenderer({ canvas, antialias: !CEL, preserveDrawingBuffer: TESTE, powerPreference: "high-performance" });
  renderer.setPixelRatio(CEL ? Math.min(devicePixelRatio, 1.5) : Math.min(devicePixelRatio, 2)); renderer.outputColorSpace = THREE.SRGBColorSpace;
  cena = new THREE.Scene(); cena.background = new THREE.Color(0xcfe6f2); cena.fog = new THREE.Fog(0xcfe6f2, 160, 420);
  cam = new THREE.PerspectiveCamera(40, 1, 0.5, 2000);
  const LUZ = SOMBRA.on ? { hemi: 1.0, sol: 2.6 } : { hemi: 1.25, sol: 2.1 };
  const hemi = new THREE.HemisphereLight(0xffffff, 0x6b7a4a, LUZ.hemi); cena.add(hemi); LUZES.hemi = hemi;
  const sol = new THREE.DirectionalLight(0xfff2dd, LUZ.sol); sol.position.set(-1, 1.4, -0.6); cena.add(sol, sol.target); SOMBRA.sol = sol; LUZES.sol = sol; LUZES.base = LUZ;
  if (SOMBRA.on) {
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false; sol.castShadow = true;
    const sc_ = sol.shadow; sc_.mapSize.set(SOMBRA.tam, SOMBRA.tam); Object.assign(sc_.camera, { left: -SOMBRA.r, right: SOMBRA.r, top: SOMBRA.r, bottom: -SOMBRA.r, near: 1, far: 900 }); sc_.bias = -0.0006; sc_.normalBias = 0.04; sc_.camera.updateProjectionMatrix();
  }
  // terreno
  geo = new THREE.BufferGeometry(); pos = new Float32Array(GW * GH * 3); const uv = new Float32Array(GW * GH * 2);
  for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) { const k = j * GW + i; pos[k * 3] = i * P; pos[k * 3 + 1] = vy(ALT(k)); pos[k * 3 + 2] = j * P; uv[k * 2] = i * P / DW; uv[k * 2 + 1] = 1 - j * P / DH; }
  const idx = new Uint32Array((GW - 1) * (GH - 1) * 6); let q = 0;
  for (let j = 0; j < GH - 1; j++) for (let i = 0; i < GW - 1; i++) { const a = j * GW + i, b = a + 1, c = a + GW, d = c + 1; idx.set([a, c, b, b, c, d], q); q += 6; }
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); geo.setIndex(new THREE.BufferAttribute(idx, 1)); geo.computeVertexNormals();
  const [tex, det] = await Promise.all([baixar("mapa/textura.jpg?v=7", 2126727).then(b => new THREE.TextureLoader().loadAsync(URL.createObjectURL(b))), baixar("mapa/detalhe.png", 45000).then(b => new THREE.TextureLoader().loadAsync(URL.createObjectURL(b)))]);
  TEXTURA_URL.v = tex.image;
  await etapa("pintando o mapa");
  DET = det; tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = renderer.capabilities.getMaxAnisotropy(); det.wrapS = det.wrapT = THREE.RepeatWrapping;
  const matT = new THREE.MeshLambertMaterial({ map: tex });
  await iniciarHD();
  matT.onBeforeCompile = sh => { sh.uniforms.det = { value: det }; sh.uniforms.hdTex = { value: HD.tex }; sh.uniforms.hdR = HD.R; sh.uniforms.dimMapa = { value: new THREE.Vector2(DW, DH) };
    sh.fragmentShader = "uniform sampler2D det;\nuniform sampler2D hdTex;\nuniform vec4 hdR;\nuniform vec2 dimMapa;\n" + sh.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\n float wHD = 0.0;\n if (hdR.w > 0.5) { vec2 wpm = vec2(vMapUv.x, 1.0 - vMapUv.y) * dimMapa, hu = (wpm - hdR.xy) / hdR.z; if (hu.x > 0.0 && hu.y > 0.0 && hu.x < 1.0 && hu.y < 1.0) { vec4 h = texture2D(hdTex, fract(wpm / hdR.z)); wHD = h.a * smoothstep(0.0, 0.07, min(min(hu.x, 1.0 - hu.x), min(hu.y, 1.0 - hu.y))); diffuseColor.rgb = mix(diffuseColor.rgb, h.rgb, wHD); } }\n float d1 = texture2D(det, vMapUv * 300.0).r, d2 = texture2D(det, vMapUv * 41.0).r;\n diffuseColor.rgb *= mix(0.78 + 0.3 * d1 + 0.14 * d2, 0.93 + 0.1 * d1 + 0.05 * d2, wHD);"); };
  const terreno = new THREE.Mesh(geo, matT); terreno.receiveShadow = true; cena.add(terreno);
  await etapa("árvores e casas");
  criarVegetacaoECasas();
  criarRochas();
  criarRotulos();
  await etapa("ruas e estradas"); criarRuas(); criarPontes();
  await etapa("rios"); criarAgua();
  await etapa("personagens"); await carregarFolhas();
  await etapa("pronto"); CARGA.feitos = CARGA.etapas; progresso("pronto");
  addEventListener("resize", ajustar); ajustar();
}
export const LUZES = { hemi: null, sol: null, base: null };
export const TEXTURA_URL = { v: null };
export function ajustar() { if (!renderer) return; renderer.setSize(innerWidth, innerHeight); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); }

function criarVegetacaoECasas() {
  const tGeo = (() => {
    const partes = [], cores = [];
    const add = (g, cor) => { const q = g.index ? g.toNonIndexed() : g; partes.push(q); const pa = q.attributes.position; for (let k = 0; k < pa.count; k++) { const y = pa.getY(k), f = cor ? 1 : Math.min(1.12, 0.66 + (y - 0.9) * 0.42); cores.push(...(cor || [f, f, f])); } };
    const copa = (r, x, y, z, sy, rot) => { const g = new THREE.IcosahedronGeometry(r, 0); const p = g.attributes.position; for (let k = 0; k < p.count; k++) { const a = Math.sin(k * 12.9898 + rot) * 0.12; p.setXYZ(k, p.getX(k) * (1 + a), p.getY(k) * sy * (1 - a * 0.5), p.getZ(k) * (1 + a)); } g.rotateY(rot); g.translate(x, y, z); return g; };
    add(copa(0.72, 0.05, 1.48, 0, 1.05, 0.3)); add(copa(0.52, -0.38, 1.16, -0.1, 0.9, 2.2));
    const tronco = new THREE.CylinderGeometry(0.08, 0.14, 1.0, 5); tronco.translate(0, 0.5, 0); add(tronco, [0.42, 0.3, 0.18]);
    let n = 0; for (const q of partes) n += q.attributes.position.count;
    const pa2 = new Float32Array(n * 3); let o = 0; for (const q of partes) { pa2.set(q.attributes.position.array, o); o += q.attributes.position.array.length; }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pa2, 3)); g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(cores), 3)); g.computeVertexNormals(); return g;
  })();
  arvores = new THREE.InstancedMesh(tGeo, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), MAX_ARV); arvores.frustumCulled = false; arvores.castShadow = true; arvores.receiveShadow = true; cena.add(arvores);
  const casaGeo = (() => {
    const W = 0.55, H = 0.7, Dz = 0.45, P_ = [], N_ = [], U_ = [];
    const face = (a, b, c, d, n, u0, u1) => { P_.push(...a, ...b, ...c, ...a, ...c, ...d); for (let k = 0; k < 6; k++) N_.push(...n); U_.push(u0, 0, u1, 0, u1, 1, u0, 0, u1, 1, u0, 1); };
    face([-W, 0, Dz], [W, 0, Dz], [W, H, Dz], [-W, H, Dz], [0, 0, 1], 0, 0.5); face([W, 0, -Dz], [-W, 0, -Dz], [-W, H, -Dz], [W, H, -Dz], [0, 0, -1], 0.5, 1);
    face([W, 0, Dz], [W, 0, -Dz], [W, H, -Dz], [W, H, Dz], [1, 0, 0], 0.5, 1); face([-W, 0, -Dz], [-W, 0, Dz], [-W, H, Dz], [-W, H, -Dz], [-1, 0, 0], 0.5, 1);
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P_, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N_, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U_, 2)); return g;
  })();
  const telhaGeo = (() => {
    const W = 0.68, Dz = 0.56, y0 = 0.68, y1 = 1.2, r = 0.3, P_ = [];
    const A = [-W, y0, Dz], B = [W, y0, Dz], C = [W, y0, -Dz], Dd = [-W, y0, -Dz], R1 = [-r, y1, 0], R2 = [r, y1, 0];
    P_.push(...A, ...B, ...R2, ...A, ...R2, ...R1, ...C, ...Dd, ...R1, ...C, ...R1, ...R2, ...B, ...C, ...R2, ...Dd, ...A, ...R1, ...A, ...Dd, ...C, ...A, ...C, ...B);
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P_, 3)); g.computeVertexNormals(); return g;
  })();
  const texCasa = canvasTex(256, 128, (c, w, h) => {
    c.fillStyle = "#fff"; c.fillRect(0, 0, w, h); c.fillStyle = "#e9e4da"; c.fillRect(0, h - 10, w, 10);
    const jan = (x, y, jw, jh) => { c.fillStyle = "#f7f4ee"; c.fillRect(x - 3, y - 3, jw + 6, jh + 6); c.fillStyle = "#3d4a55"; c.fillRect(x, y, jw, jh); c.fillStyle = "#6f8496"; c.fillRect(x + 2, y + 2, jw / 2 - 3, jh - 4); c.fillStyle = "#f7f4ee"; c.fillRect(x + jw / 2 - 1, y, 2, jh); };
    c.fillStyle = "#6b4a33"; c.fillRect(24, 50, 28, 70); c.fillStyle = "#58402e"; c.fillRect(28, 54, 20, 62); jan(70, 46, 40, 34); jan(150, 46, 34, 32); jan(206, 46, 34, 32);
  });
  casas = new THREE.InstancedMesh(casaGeo, new THREE.MeshLambertMaterial({ map: texCasa }), MAX_C); telhas = new THREE.InstancedMesh(telhaGeo, new THREE.MeshLambertMaterial({ flatShading: true }), MAX_C);
  casas.frustumCulled = telhas.frustumCulled = false; casas.castShadow = telhas.castShadow = true; casas.receiveShadow = true; cena.add(casas, telhas);
  const eGeo = (() => {
    const copa = new THREE.IcosahedronGeometry(0.42, 0); copa.scale(1, 2.3, 1); copa.translate(0, 2.35, 0);
    const tronco = new THREE.CylinderGeometry(0.05, 0.09, 2.2, 5); tronco.translate(0, 1.1, 0);
    const a = copa.toNonIndexed(), b = tronco.toNonIndexed(), n1 = a.attributes.position.count, n2 = b.attributes.position.count;
    const P_ = new Float32Array((n1 + n2) * 3); P_.set(a.attributes.position.array); P_.set(b.attributes.position.array, n1 * 3);
    const C_ = new Float32Array((n1 + n2) * 3); for (let k = 0; k < n1 + n2; k++) C_.set(k < n1 ? [0.22, 0.33, 0.22] : [0.62, 0.58, 0.52], k * 3);
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(P_, 3)); g.setAttribute("color", new THREE.BufferAttribute(C_, 3)); g.computeVertexNormals(); return g;
  })();
  eucs = new THREE.InstancedMesh(eGeo, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), MAX_EUC); eucs.frustumCulled = false; eucs.castShadow = true; eucs.count = 0; cena.add(eucs);
}
// árvores e casas só perto do jogador (repovoar ao andar)
const ultPov = { x: -1e9, z: -1e9 };
export function povoar(px, pz, forcar) {
  if (!forcar && Math.hypot(px - ultPov.x, pz - ultPov.z) < 25) return; ultPov.x = px; ultPov.z = pz;
  const R2 = RAIO_POV * RAIO_POV; let n = 0;
  for (const lista of [D.arv, ARV_ROCHA]) for (const a of lista) { const [x, z, s] = a;
    const dx = x - px, dz = z - pz; if (dx * dx + dz * dz > R2) continue; if (n >= MAX_ARV) break; if (ROCHAS.length && rochaParede(x, z)) continue;
    if (ARV_FORA.size && ARV_FORA.has(Math.round(x) * 2000 + Math.round(z))) continue;
    qt.setFromAxisAngle(EIXO_Y, (x * 13.7 + z) % 6.28); sc.set(s, s, s); ps.set(x, chao(x, z) - 0.05, z);
    arvores.setMatrixAt(n, mtx.compose(ps, qt, sc)); arvores.setColorAt(n, a[3] != null ? corTmp.setHex(a[3]) : corArv[Math.floor((x * 7 + z * 3) % 5)]); n++;
  }
  arvores.count = n; arvores.instanceMatrix.needsUpdate = true; if (arvores.instanceColor) arvores.instanceColor.needsUpdate = true;
  if (D.euc) { let e = 0; for (const [x, z, s] of D.euc) { const dx = x - px, dz = z - pz; if (dx * dx + dz * dz > R2) continue; if (e >= MAX_EUC) break;
      qt.setFromAxisAngle(EIXO_Y, (x * 7.1 + z) % 6.28); sc.set(s, s, s); ps.set(x, chao(x, z) - 0.05, z); eucs.setMatrixAt(e++, mtx.compose(ps, qt, sc)); }
    eucs.count = e; eucs.instanceMatrix.needsUpdate = true; }
  let m = 0;
  for (const c of D.casas) {
    const [x, z, t, rot = ((c[0] + c[1]) % 2) * 0.4, tipo = 0, sx = 0.8, sy = 0.8, sz = 0.8] = c;
    const dx = x - px, dz = z - pz; if (dx * dx + dz * dz > R2) continue; if (m >= MAX_C) break; if (ROCHAS.length && rochaAlt(x, z) > -1e8) continue;
    qt.setFromAxisAngle(EIXO_Y, rot); sc.set(sx, sy, sz); ps.set(x, chao(x, z) - 0.06, z); mtx.compose(ps, qt, sc); casas.setMatrixAt(m, mtx);
    if (tipo === 2) { sc.set(sx * 1.02, sy * 0.12, sz * 1.02); ps.y += 0.7 * sy - 0.95 * sy * 0.12; mtx.compose(ps, qt, sc); }
    else if (tipo === 1) { ps.y += 0.7 * sy * 0.45; mtx.compose(ps, qt, sc.set(sx, sy * 0.7, sz)); }
    telhas.setMatrixAt(m, mtx); casas.setColorAt(m, c[8] != null ? corTmp.setHex(c[8]) : corCasa[t % 5]); telhas.setColorAt(m, c[9] != null ? corTmp.setHex(c[9]) : tipo === 2 ? corLaje : corTelha[t % 3]); m++;
  }
  casas.count = telhas.count = m; for (const o of [casas, telhas]) { o.instanceMatrix.needsUpdate = true; if (o.instanceColor) o.instanceColor.needsUpdate = true; }
}
// árvores escondidas (desmatamento): chave x*2000+z arredondada
export const ARV_FORA = new Set();
export function desmatar(x, z, r) { let n = 0; for (const [ax, az] of D.arv) if (Math.hypot(ax - x, az - z) < r) { ARV_FORA.add(Math.round(ax) * 2000 + Math.round(az)); n++; } povoar(ultPov.x, ultPov.z, true); return n; }
export function replantar(x, z, r) { for (const [ax, az] of D.arv) if (Math.hypot(ax - x, az - z) < r) ARV_FORA.delete(Math.round(ax) * 2000 + Math.round(az)); povoar(ultPov.x, ultPov.z, true); }

function criarRotulos() {
  for (const t of D.topo || []) {
    const nome = t.n, fs = 34, cv = document.createElement("canvas"), c0 = cv.getContext("2d"); c0.font = `italic 800 ${fs}px Montserrat, sans-serif`;
    cv.width = Math.ceil(c0.measureText(nome).width) + 24; cv.height = fs + 22; const c = cv.getContext("2d");
    c.font = `italic 800 ${fs}px Montserrat, sans-serif`; c.textBaseline = "middle"; c.lineJoin = "round"; c.lineWidth = 7; c.strokeStyle = "rgba(255,250,236,.95)"; c.strokeText(nome, 12, cv.height / 2); c.fillStyle = "#5a3d22"; c.fillText(nome, 12, cv.height / 2);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, alphaTest: 0.05, depthTest: false })); const k = 0.04;
    sp.scale.set(cv.width * k, cv.height * k, 1); sp.center.set(0.5, 0); sp.visible = false; sp.renderOrder = 6; cena.add(sp); sp.position.set(t.x, chao(t.x, t.y) + 4, t.y);
    ROT.push({ x: t.x, y: t.y, s: sp });
  }
  for (const l of D.locs) {
    const nome = l.n.toUpperCase(), fs = 30, pad = 14;
    const cv = document.createElement("canvas"), cx = cv.getContext("2d"); cx.font = `800 ${fs}px Montserrat, sans-serif`;
    const tw = Math.ceil(cx.measureText(nome).width) + pad * 2, th = fs + 16, H = th + 46;
    cv.width = tw + 8; cv.height = H; const c = cv.getContext("2d");
    c.fillStyle = "#6b4a2b"; c.fillRect(cv.width / 2 - 4, th, 8, H - th);
    c.fillStyle = "#f6efdc"; c.fillRect(4, 2, tw, th); c.strokeStyle = "#1d1d1b"; c.lineWidth = 4; c.strokeRect(4, 2, tw, th);
    c.fillStyle = "#e0782f"; c.fillRect(4, 2, 8, th);
    c.fillStyle = "#1d1d1b"; c.font = `800 ${fs}px Montserrat, sans-serif`; c.textBaseline = "middle"; c.fillText(nome, 4 + pad, 2 + th / 2 + 1);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, alphaTest: 0.1 })); const k = 0.032;
    s.scale.set(cv.width * k, cv.height * k, 1); s.center.set(0.5, 0); s.visible = false; s.renderOrder = 5; cena.add(s); s.position.set(l.x + 3, chao(l.x + 3, l.y - 2.5) + 0.6, l.y - 2.5);
    ROT.push({ x: l.x, y: l.y, s });
  }
}

/* ruas e pontes */
const hexRgb = h => [(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255];
const ESTILO = { asf: [0.055, 0.055, 0.06], terra: [0.24, 0.16, 0.09], larAsf: 0.17, larTerra: 0.13 };
function criarRuas() {
  if (!D.ruas || !D.ruas.length) return;
  const P3 = [], C3 = [], UV = [], I = []; let n = 0;
  for (const r of D.ruas) {
    if (!r.p || r.p.length < 2) continue;
    const w = (r.larg || (r.pav ? ESTILO.larAsf : ESTILO.larTerra)), cor = r.cor != null ? hexRgb(r.cor) : r.pav ? ESTILO.asf : ESTILO.terra, q = [];
    for (let k = 0; k < r.p.length - 1; k++) { const [ax, az] = r.p[k], [bx, bz] = r.p[k + 1], L = Math.hypot(bx - ax, bz - az), m = Math.max(1, Math.ceil(L / 0.6)); for (let t = 0; t < m; t++) q.push([ax + (bx - ax) * t / m, az + (bz - az) * t / m]); }
    q.push(r.p[r.p.length - 1]);
    for (let k = 0; k < q.length; k++) {
      const a = q[Math.max(0, k - 1)], b = q[Math.min(q.length - 1, k + 1)]; let tx = b[0] - a[0], tz = b[1] - a[1]; const L = Math.hypot(tx, tz) || 1; tx /= L; tz /= L;
      const [x, z] = q[k], y = chao(x, z) + 0.07;
      P3.push(x - tz * w, y, z + tx * w, x + tz * w, y, z - tx * w); C3.push(...cor, ...cor);
      UV.push((x - tz * w) / DW, 1 - (z + tx * w) / DH, (x + tz * w) / DW, 1 - (z - tx * w) / DH);
      if (k) { const a0 = n - 2, a1 = n - 1, b0 = n, b1 = n + 1; I.push(a0, b0, a1, a1, b0, b1); }
      n += 2;
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P3, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(C3, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(UV, 2)); g.setIndex(I); g.computeVertexNormals();
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide });
  const m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.renderOrder = 1; cena.add(m);
}
const PONTE = new Map();
const ponteEm = (x, z) => { const v = PONTE.get(Math.round(z * 2) * 4000 + Math.round(x * 2)); return v === undefined ? NaN : v; };
export const altP = (x, z) => { const p = ponteEm(x, z); return isNaN(p) ? altEm(x, z) : Math.max(p, altEm(x, z)); };
export const chaoP = (x, z) => vy(altP(x, z));
export const aguaP = (x, z) => isNaN(ponteEm(x, z)) ? aguaEm(x, z) : 0;
function criarPontes() {
  const P3 = [], C3 = [], I = []; let n = 0;
  const quad = (a, b, c, d, cor) => { for (const v of [a, b, c, d]) { P3.push(...v); C3.push(...cor); } I.push(n, n + 2, n + 1, n + 1, n + 2, n + 3); n += 4; };
  for (const pt of D.pontes || []) {
    const q = pt.p, a = q[0], b = q[q.length - 1], h = Math.max(altEm(a[0], a[1]), altEm(b[0], b[1])) + 0.6;
    const w = pt.w / 2 + 0.12, y = vy(h) + 0.06, cor = pt.pav ? [0.09, 0.09, 0.1] : [0.36, 0.26, 0.16], lado = [0.62, 0.6, 0.56];
    for (let k = 0; k < q.length - 1; k++) {
      const [x0, z0] = q[k], [x1, z1] = q[k + 1], L = Math.hypot(x1 - x0, z1 - z0) || 1, tx = (x1 - x0) / L, tz = (z1 - z0) / L, nx = -tz * w, nz = tx * w;
      quad([x0 + nx, y, z0 + nz], [x0 - nx, y, z0 - nz], [x1 + nx, y, z1 + nz], [x1 - nx, y, z1 - nz], cor);
      for (const s of [1, -1]) { const ex = nx * s, ez = nz * s; quad([x0 + ex, y + 0.32, z0 + ez], [x0 + ex, y - 0.35, z0 + ez], [x1 + ex, y + 0.32, z1 + ez], [x1 + ex, y - 0.35, z1 + ez], lado); }
      const passos = Math.max(1, Math.ceil(L / 0.25));
      for (let t = 0; t <= passos; t++) { const cx = x0 + (x1 - x0) * t / passos, cz = z0 + (z1 - z0) * t / passos;
        for (let o = -pt.w / 2; o <= pt.w / 2 + 1e-6; o += 0.25) PONTE.set(Math.round((cz + tx * o) * 2) * 4000 + Math.round((cx - tz * o) * 2), h); }
    }
  }
  if (!n) return;
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P3, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(C3, 3)); g.setIndex(I); g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })); m.renderOrder = 3; cena.add(m);
}

/* rios: água animada */
export const AGUAS = { tempo: { value: 0 }, turb: { value: 0 } };
function criarAgua() {
  const W1 = AGW + 1, idx = new Int32Array(W1 * (AGH + 1)).fill(-1), P3 = [], UV = [], FL = [], BD = [], I = [];
  const vert = (i, j) => {
    const k = j * W1 + i; if (idx[k] >= 0) return idx[k];
    const x = i - 0.5, z = j - 0.5; idx[k] = P3.length / 3;
    P3.push(x, chao(x, z) + 0.16, z); UV.push(x / DW, 1 - z / DH);
    const fx = altEm(x - 1.5, z) - altEm(x + 1.5, z), fz = altEm(x, z - 1.5) - altEm(x, z + 1.5); const L = Math.hypot(fx, fz) || 1; FL.push(fx / L, fz / L);
    let seca = 0; for (let dj = -2; dj <= 1; dj++) for (let di = -2; di <= 1; di++) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= AGW || jj >= AGH || !AGF[jj * AGW + ii]) seca++; }
    BD.push(Math.min(1, seca / 16 * 1.8)); return idx[k];
  };
  for (let j = 0; j < AGH; j++) for (let i = 0; i < AGW; i++) {
    if (!AGF[j * AGW + i] || (CEL && AGF[j * AGW + i] !== 4)) continue;
    const a = vert(i, j), b = vert(i + 1, j), c = vert(i, j + 1), d = vert(i + 1, j + 1); I.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P3, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(UV, 2));
  g.setAttribute("fluxo", new THREE.Float32BufferAttribute(FL, 2)); g.setAttribute("borda", new THREE.Float32BufferAttribute(BD, 1)); g.setIndex(I); g.computeVertexNormals();
  const branco = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); branco.needsUpdate = true;
  const mat = new THREE.MeshLambertMaterial({ map: branco, transparent: true, opacity: 0.9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, { det: { value: DET }, tempo: AGUAS.tempo, turb: AGUAS.turb, dimW: { value: DW }, dimH: { value: DH } });
    sh.vertexShader = "attribute vec2 fluxo;\nattribute float borda;\nvarying vec2 vFluxo;\nvarying float vBorda;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vFluxo = fluxo; vBorda = borda;");
    sh.fragmentShader = "uniform sampler2D det;\nuniform float tempo, turb, dimW, dimH;\nvarying vec2 vFluxo;\nvarying float vBorda;\n" + sh.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
 vec2 pm = vec2(vMapUv.x * dimW, (1.0 - vMapUv.y) * dimH);
 float r1 = texture2D(det, pm * 0.23 - vFluxo * tempo * 0.09).r, r2 = texture2D(det, pm * 0.61 - vFluxo * tempo * 0.21 + vec2(tempo * 0.013)).r;
 float onda = r1 * 0.6 + r2 * 0.4;
 vec3 limpa = mix(vec3(0.07, 0.27, 0.42), vec3(0.17, 0.44, 0.58), onda);
 diffuseColor.rgb = mix(limpa, vec3(0.4, 0.3, 0.18), turb * 0.7);
 float espuma = smoothstep(0.2, 0.55, vBorda) * (1.0 - smoothstep(0.65, 0.95, vBorda)) * (0.25 + onda * 0.6) + smoothstep(0.84, 0.96, r2) * 0.3;
 diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.93, 0.95, 0.94), clamp(espuma, 0.0, 0.8));
 diffuseColor.rgb += vec3(0.9, 0.85, 0.7) * pow(max(0.0, r2 - 0.72) * 3.4, 3.0) * (1.0 - turb);
 diffuseColor.a *= (1.0 - smoothstep(0.35, 1.0, vBorda));`);
  };
  const m = new THREE.Mesh(g, mat); m.renderOrder = 2; m.frustumCulled = false; cena.add(m);
}

/* ---------- personagens (folhas de sprites da Expedição) com acessórios ---------- */
export const NOMES = { lontrilha: "Lontrilha", hidrosfera: "Hidrosfera", atmosfera: "Atmosfera", litosfera: "Litosfera", pirosfera: "Pirosfera", biosfera: "Biosfera" };
export const FOLHA = {};
const FPS = { lado: 11, frente: 10, costas: 10, comemora: 12, acena: 12, pulo: 18, poder: 13, dano: 16 };
export const ALTURA = 2.6;
async function carregarFolhas() {
  await Promise.all(Object.keys(NOMES).map(async id => {
    // folhas em alta resolução (256 px de altura) próprias deste jogo
    const meta = JSON.parse(await (await baixar(`img/${id}.json?v=6`, 3e4, BASE_QEP)).text());
    const img = new Image(); img.src = URL.createObjectURL(await baixar(`img/${id}.webp?v=6`, 8e5, BASE_QEP)); await img.decode().catch(() => {});
    FOLHA[id] = { meta, img, cabeca: medirCabecas(meta, img) };
  }));
}
// topo e centro da cabeça em cada quadro (para colocar chapéu e óculos no lugar certo)
function medirCabecas(meta, img) {
  const cv = document.createElement("canvas"); cv.width = img.width; cv.height = img.height; const c = cv.getContext("2d", { willReadFrequently: true }); c.drawImage(img, 0, 0);
  const out = {};
  for (const an of ["frente", "lado", "costas"]) {
    const a = meta.anims[an]; if (!a) continue; out[an] = [];
    for (const [x, y, w, h] of a.q) {
      const d = c.getImageData(x, y, w, h).data; let topo = -1;
      for (let j = 0; j < h && topo < 0; j++) for (let i = 0; i < w; i++) if (d[(j * w + i) * 4 + 3] > 120) { topo = j; break; }
      if (topo < 0) topo = 0;
      let sx = 0, n = 0; const faixa = Math.min(h, topo + Math.round(h * 0.12));
      for (let j = topo; j < faixa; j++) for (let i = 0; i < w; i++) if (d[(j * w + i) * 4 + 3] > 120) { sx += i; n++; }
      out[an].push([topo, n ? sx / n : w / 2]);
    }
  }
  return out;
}
export function desenharSprite(c, id, anim, t, x, y, h) {
  const s = FOLHA[id]; if (!s) return; const a = s.meta.anims[anim]; if (!a) return;
  const [qx, qy, qw, qh] = a.q[Math.floor(t * (a.fps || FPS[anim] || 12)) % a.q.length], k = h / s.meta.altura;
  c.drawImage(s.img, qx, qy, qw, qh, x - a.ax * k, y - a.ay * k, qw * k, qh * k);
}

// acessórios desenhados no navegador, no estilo dos personagens
export const ACESSORIOS = {
  nenhum: { nome: "Nenhum" },
  explorador: { nome: "Chapéu de explorador", tipo: "chapeu" },
  bone: { nome: "Boné", tipo: "chapeu" },
  palha: { nome: "Chapéu de palha", tipo: "chapeu" },
  capacete: { nome: "Capacete de brigadista", tipo: "chapeu" },
  flores: { nome: "Coroa de flores", tipo: "chapeu" },
  oculos: { nome: "Óculos", tipo: "rosto" },
  lenco: { nome: "Lenço no pescoço", tipo: "pescoco" },
  binoculo: { nome: "Binóculo", tipo: "pescoco" },
};
const TEX_AC = {};
export function texAcessorio(id) {
  if (TEX_AC[id]) return TEX_AC[id];
  const t = canvasTex(128, 96, (c, w, h) => desenharAcessorio(c, id, w / 2, h - 8, 1));
  return TEX_AC[id] = t;
}
// desenha o acessório com a base em (x, y); k = escala
export function desenharAcessorio(c, id, x, y, k) {
  c.save(); c.translate(x, y); c.scale(k, k); c.lineJoin = "round"; c.lineCap = "round";
  const sombra = (cor, esc) => { const g = c.createLinearGradient(0, -60, 0, 0); g.addColorStop(0, cor); g.addColorStop(1, esc); return g; };
  if (id === "explorador") {
    c.fillStyle = sombra("#c9a46a", "#8a6a3c"); c.beginPath(); c.ellipse(0, -6, 52, 12, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = sombra("#d8b77d", "#9c7845"); c.beginPath(); c.moveTo(-30, -8); c.bezierCurveTo(-30, -48, 30, -48, 30, -8); c.fill();
    c.fillStyle = "#5b3b1f"; c.fillRect(-30, -16, 60, 8);
  } else if (id === "bone") {
    c.fillStyle = sombra("#e0573a", "#9c2f1c"); c.beginPath(); c.moveTo(-30, -6); c.bezierCurveTo(-30, -46, 30, -46, 30, -6); c.fill();
    c.fillStyle = "#b83a24"; c.beginPath(); c.ellipse(26, -6, 30, 8, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#fff"; c.beginPath(); c.arc(0, -40, 4, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#ffe36e"; c.font = "bold 18px Montserrat, sans-serif"; c.textAlign = "center"; c.fillText("A", -4, -16);
  } else if (id === "palha") {
    c.fillStyle = sombra("#f2d47a", "#c9a23e"); c.beginPath(); c.ellipse(0, -6, 56, 13, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "rgba(140,100,30,.55)"; c.lineWidth = 1.5; for (let r = 20; r < 56; r += 8) { c.beginPath(); c.ellipse(0, -6, r, r * 0.23, 0, 0, Math.PI * 2); c.stroke(); }
    c.fillStyle = sombra("#f5dc8c", "#c9a23e"); c.beginPath(); c.moveTo(-26, -8); c.bezierCurveTo(-24, -44, 24, -44, 26, -8); c.fill();
    c.fillStyle = "#b8412c"; c.fillRect(-26, -16, 52, 7);
  } else if (id === "capacete") {
    c.fillStyle = sombra("#ffd23f", "#d99a00"); c.beginPath(); c.moveTo(-34, -6); c.bezierCurveTo(-34, -52, 34, -52, 34, -6); c.closePath(); c.fill();
    c.fillStyle = "#e0a800"; c.beginPath(); c.ellipse(0, -5, 40, 7, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "#c98f00"; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -44); c.lineTo(0, -8); c.stroke();
    c.fillStyle = "#c0392b"; c.beginPath(); c.arc(-16, -24, 7, 0, Math.PI * 2); c.fill(); c.fillStyle = "#fff"; c.fillRect(-18, -29, 4, 10); c.fillRect(-21, -26, 10, 4);
  } else if (id === "flores") {
    c.strokeStyle = "#3f7d34"; c.lineWidth = 6; c.beginPath(); c.ellipse(0, -8, 30, 8, 0, Math.PI, 0); c.stroke();
    const cores = ["#ff7eb6", "#ffd23f", "#ffffff", "#ff9f43", "#c77dff"];
    for (let i = 0; i < 7; i++) { const a = Math.PI + i / 6 * Math.PI, fx = Math.cos(a) * 30, fy = -8 + Math.sin(a) * 8; c.fillStyle = cores[i % 5];
      for (let p = 0; p < 5; p++) { const b = p / 5 * Math.PI * 2; c.beginPath(); c.arc(fx + Math.cos(b) * 5, fy + Math.sin(b) * 5, 4.5, 0, Math.PI * 2); c.fill(); }
      c.fillStyle = "#8a5a00"; c.beginPath(); c.arc(fx, fy, 3, 0, Math.PI * 2); c.fill(); }
  } else if (id === "oculos") {
    c.strokeStyle = "#1d1d1b"; c.lineWidth = 5; c.fillStyle = "rgba(120,200,255,.45)";
    for (const sx of [-14, 14]) { c.beginPath(); c.arc(sx, -10, 11, 0, Math.PI * 2); c.fill(); c.stroke(); }
    c.beginPath(); c.moveTo(-3, -12); c.quadraticCurveTo(0, -16, 3, -12); c.stroke();
  } else if (id === "lenco") {
    c.fillStyle = sombra("#e74c3c", "#a5281b"); c.beginPath(); c.moveTo(-24, -20); c.quadraticCurveTo(0, -8, 24, -20); c.lineTo(20, -12); c.lineTo(0, 10); c.lineTo(-20, -12); c.closePath(); c.fill();
    c.fillStyle = "rgba(255,255,255,.8)"; for (const [px, py] of [[-10, -12], [8, -10], [0, -2], [-4, -16], [12, -17]]) { c.beginPath(); c.arc(px, py, 2, 0, Math.PI * 2); c.fill(); }
  } else if (id === "binoculo") {
    c.strokeStyle = "#5b3b1f"; c.lineWidth = 3; c.beginPath(); c.moveTo(-18, -34); c.lineTo(-8, -10); c.moveTo(18, -34); c.lineTo(8, -10); c.stroke();
    c.fillStyle = "#2b2b2b"; for (const sx of [-9, 9]) { c.fillRect(sx - 7, -14, 14, 20); c.fillStyle = "#555"; c.fillRect(sx - 7, 2, 14, 5); c.fillStyle = "#2b2b2b"; }
    c.fillStyle = "#777"; c.fillRect(-3, -10, 6, 6);
  }
  c.restore();
}

// boneco de um jogador: sprite do personagem + acessório + anel colorido + nome
export function criarBoneco(id, acess, cor, nome) {
  const F = FOLHA[id] || FOLHA.lontrilha; const meta = F.meta;
  const tex = new THREE.Texture(F.img); tex.needsUpdate = true; tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, alphaTest: 0.08, fog: false, depthTest: false, depthWrite: false });
  const spr = new THREE.Sprite(mat); spr.renderOrder = 20; cena.add(spr);
  const ac = ACESSORIOS[acess] && acess !== "nenhum" ? new THREE.Sprite(new THREE.SpriteMaterial({ map: texAcessorio(acess), transparent: true, depthTest: false, depthWrite: false, fog: false })) : null;
  if (ac) { ac.renderOrder = 21; ac.center.set(0.5, 8 / 96); cena.add(ac); }
  const anel = new THREE.Mesh(new THREE.RingGeometry(0.75, 1.05, 32), new THREE.MeshBasicMaterial({ color: cor, transparent: true, opacity: 0.85, depthWrite: false, depthTest: false }));
  anel.rotation.x = -Math.PI / 2; anel.renderOrder = 19; cena.add(anel);
  const cvn = document.createElement("canvas"), c0 = cvn.getContext("2d"); c0.font = "800 30px Montserrat, sans-serif";
  cvn.width = Math.ceil(c0.measureText(nome).width) + 28; cvn.height = 44; const c = cvn.getContext("2d");
  c.font = "800 30px Montserrat, sans-serif"; c.textBaseline = "middle"; c.textAlign = "center"; c.lineJoin = "round"; c.lineWidth = 8; c.strokeStyle = "rgba(0,0,0,.65)"; c.strokeText(nome, cvn.width / 2, 23); c.fillStyle = "#fff"; c.fillText(nome, cvn.width / 2, 23);
  c.fillStyle = "#" + new THREE.Color(cor).getHexString(); c.fillRect(6, 38, cvn.width - 12, 5);
  const tNome = new THREE.CanvasTexture(cvn); tNome.colorSpace = THREE.SRGBColorSpace;
  const rot = new THREE.Sprite(new THREE.SpriteMaterial({ map: tNome, transparent: true, depthTest: false, depthWrite: false, fog: false })); rot.renderOrder = 22; rot.center.set(0.5, 0); rot.scale.set(cvn.width * 0.022, cvn.height * 0.022, 1); cena.add(rot);
  const W = tex.image.width, H = tex.image.height, k = ALTURA / meta.altura;
  const b = {
    id, x: 0, z: 0, visivel: true, fantasma: false,
    atualizar(x, z, face = "frente", flip = false, t = 0, anda = false, extra = {}) {
      const an = meta.anims[extra.anim || face] ? (extra.anim || face) : "frente", a = meta.anims[an];
      let i = Math.floor((anda || extra.anim ? t : 0) * (a.fps || FPS[an] || 12)) % a.q.length;
      const [qx, qy, w, h] = a.q[i];
      tex.repeat.set((flip ? -w : w) / W, h / H); tex.offset.set((flip ? qx + w : qx) / W, 1 - (qy + h) / H);
      spr.center.set(flip ? 1 - a.ax / w : a.ax / w, 1 - a.ay / h); spr.scale.set(w * k, h * k, 1);
      const nada = id !== "atmosfera" && aguaP(x, z) === 4, y = chaoP(x, z) + (id === "atmosfera" ? 0.45 + Math.sin(t * 2.4 + x) * 0.2 : 0) - (nada ? 0.7 : 0);
      spr.position.set(x, y, z); this.x = x; this.z = z;
      anel.position.set(x, chaoP(x, z) + 0.08, z);
      // nome acima da cabeça, medido no plano da tela (o sprite é um painel virado para a câmera)
      rot.position.set(x, y, z); rot.center.set(0.5, -(h * k * (id === "atmosfera" ? 0.9 : 1) + 0.12) / rot.scale.y);
      if (ac) {
        const tipo = ACESSORIOS[acess].tipo, cab = F.cabeca[an] && F.cabeca[an][i % F.cabeca[an].length];
        const topo = cab ? cab[0] : 4, cx = cab ? cab[1] : w / 2;
        // em coordenadas do mundo: a câmera olha de frente (eixo x da tela = eixo x do mundo)
        const dx = ((flip ? w - cx : cx) - (flip ? w - a.ax : a.ax)) * k;
        let dy = (a.ay - topo) * k, larg = 1.25;
        if (id === "atmosfera") { dy -= 0.55; larg = 1.6; }
        if (tipo === "rosto") { dy -= (id === "atmosfera" ? 0.35 : id === "lontrilha" ? 0.62 : id === "litosfera" ? 0.32 : id === "pirosfera" ? 0.5 : 0.3); larg = id === "atmosfera" ? 0.9 : 0.62; }
        if (tipo === "pescoco") { dy -= (id === "atmosfera" ? 0.9 : id === "lontrilha" ? 0.95 : 0.62); larg = 0.75; }
        if (tipo === "chapeu" && id === "lontrilha") dy -= 0.12;
        const mostra = this.visivel && !(tipo === "rosto" && an !== "frente") && !(tipo === "pescoco" && an === "costas");
        ac.visible = mostra; ac.scale.set(larg, larg * 0.75, 1); ac.position.set(x + dx, y + dy - (tipo === "chapeu" ? 0.18 : 0), z + 0.01);
      }
    },
    mostrar(v) { this.visivel = v; spr.visible = anel.visible = rot.visible = v; if (ac) ac.visible = v; },
    deFantasma(v) {
      this.fantasma = v; mat.opacity = v ? 0.38 : 1; mat.color.set(v ? 0xbfe6ff : 0xffffff); mat.alphaTest = v ? 0.02 : 0.08; mat.needsUpdate = true;
      if (ac) ac.material.opacity = v ? 0.35 : 1; anel.material.opacity = v ? 0.25 : 0.85; rot.material.opacity = v ? 0.55 : 1;
    },
    remover() { for (const o of [spr, anel, rot, ac]) if (o) { cena.remove(o); o.material.map && o.material.map !== TEX_AC[acess] && o.material.map.dispose(); o.material.dispose(); } }
  };
  return b;
}

/* ---------- marcadores (pontos de tarefa, atalhos, sabotagens) ---------- */
export function texIcone(emoji, cor, borda = "#1d1d1b") {
  return canvasTex(128, 160, (c, w) => {
    c.fillStyle = "rgba(0,0,0,.25)"; c.beginPath(); c.ellipse(w / 2, 150, 22, 7, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = cor; c.strokeStyle = borda; c.lineWidth = 6;
    c.beginPath(); c.moveTo(w / 2, 146); c.bezierCurveTo(w / 2 - 14, 110, 8, 98, 8, 62); c.arc(w / 2, 62, 56, Math.PI, 0); c.bezierCurveTo(w - 8, 98, w / 2 + 14, 110, w / 2, 146); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = "#fff"; c.beginPath(); c.arc(w / 2, 62, 42, 0, Math.PI * 2); c.fill();
    c.font = "52px 'Noto Color Emoji','Apple Color Emoji','Segoe UI Emoji',sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(emoji, w / 2, 66);
  });
}
export function marcador(tex, x, z, alt = 2.4) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, fog: false }));
  s.center.set(0.5, 0); s.scale.set(alt * 0.8, alt, 1); s.renderOrder = 15; s.position.set(x, chao(x, z) + 0.2, z); cena.add(s); return s;
}
export function texPlaca(txt, fundo = "#f6efdc", tinta = "#1d1d1b") {
  const fs = 28, c0 = document.createElement("canvas").getContext("2d"); c0.font = `800 ${fs}px Montserrat, sans-serif`;
  const w = Math.ceil(c0.measureText(txt).width) + 36;
  const t = canvasTex(w, 96, (c) => {
    c.fillStyle = "#6b4a2b"; c.fillRect(w / 2 - 4, 44, 8, 52);
    c.fillStyle = fundo; c.fillRect(4, 4, w - 8, 44); c.strokeStyle = tinta; c.lineWidth = 4; c.strokeRect(4, 4, w - 8, 44);
    c.fillStyle = tinta; c.font = `800 ${fs}px Montserrat, sans-serif`; c.textBaseline = "middle"; c.textAlign = "center"; c.fillText(txt, w / 2, 27);
  }); t.userData = { w }; return t;
}
export function placa(txt, x, z, fundo, tinta) {
  const t = texPlaca(txt, fundo, tinta), s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, alphaTest: 0.1 }));
  s.center.set(0.5, 0); s.scale.set(t.userData.w * 0.012, 96 * 0.012, 1); s.renderOrder = 5; s.position.set(x, chao(x, z) + 0.2, z); cena.add(s); return s;
}
// disco no chão (alagamento, fumaça, área queimada)
export function disco(cor, opac, r, x, z, dy = 0.25) {
  const m = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshBasicMaterial({ color: cor, transparent: true, opacity: opac, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.scale.setScalar(r); m.renderOrder = 4; m.position.set(x, chao(x, z) + dy, z); cena.add(m); return m;
}
// retroescavadeira simples (caixas)
export function retroescavadeira(x, z, ang = 0) {
  const g = new THREE.Group(), am = new THREE.MeshLambertMaterial({ color: 0xf2b705 }), pr = new THREE.MeshLambertMaterial({ color: 0x2b2b2b }), vd = new THREE.MeshLambertMaterial({ color: 0x9fd3ef });
  const caixa = (w, h, d, m, x0, y0, z0) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x0, y0, z0); b.castShadow = true; g.add(b); return b; };
  caixa(2.2, 0.7, 1.2, am, 0, 0.75, 0); caixa(0.9, 0.9, 1.0, am, -0.4, 1.55, 0); caixa(0.7, 0.6, 0.9, vd, -0.4, 1.6, 0.06);
  for (const [wx, wz, r] of [[-0.7, 0.62, 0.42], [0.75, 0.62, 0.32], [-0.7, -0.62, 0.42], [0.75, -0.62, 0.32]]) { const rd = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.3, 14), pr); rd.rotation.x = Math.PI / 2; rd.position.set(wx, r, wz); g.add(rd); }
  const braco = new THREE.Group(); braco.position.set(1.0, 1.1, 0); g.add(braco);
  const b1 = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.22, 0.22), am); b1.position.set(0.8, 0.35, 0); b1.rotation.z = 0.45; braco.add(b1);
  const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.2, 0.22), am); b2.position.set(1.55, 0.1, 0); braco.add(b2);
  const pa = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.35, 0.7), pr); pa.position.set(1.65, -0.5, 0); braco.add(pa);
  g.userData.braco = braco; g.rotation.y = ang; g.scale.setScalar(1.1); g.position.set(x, chao(x, z), z); cena.add(g); return g;
}
// quadros de fogo animado
let _fogo = null;
export function framesFogo() {
  if (_fogo) return _fogo; _fogo = [];
  for (let f = 0; f < 6; f++) _fogo.push(canvasTex(96, 128, (c, w, h) => {
    for (let k = 0; k < 3; k++) {
      const g = c.createRadialGradient(w / 2, h - 18, 4, w / 2, h - 40, 60); g.addColorStop(0, k === 2 ? "#fff6b0" : "#ffd23f"); g.addColorStop(0.45, k === 0 ? "#ff7a1a" : "#ffb020"); g.addColorStop(1, "rgba(220,40,0,0)");
      c.fillStyle = g; c.beginPath(); const s = 1 - k * 0.28, o = Math.sin(f * 1.1 + k * 2) * 6;
      c.moveTo(w / 2 - 34 * s, h - 6); c.bezierCurveTo(w / 2 - 40 * s, h - 60 * s, w / 2 - 6 + o, h - 70 * s, w / 2 + o, h - 118 * s + Math.cos(f + k) * 6); c.bezierCurveTo(w / 2 + 10 + o, h - 70 * s, w / 2 + 40 * s, h - 60 * s, w / 2 + 34 * s, h - 6); c.closePath(); c.fill();
    }
  }));
  return _fogo;
}
let _fumaca = null;
export function texFumaca() { return _fumaca || (_fumaca = canvasTex(128, 128, (c) => { const g = c.createRadialGradient(64, 64, 4, 64, 64, 62); g.addColorStop(0, "rgba(110,110,110,.75)"); g.addColorStop(0.6, "rgba(140,140,140,.4)"); g.addColorStop(1, "rgba(160,160,160,0)"); c.fillStyle = g; c.fillRect(0, 0, 128, 128); })); }
export function spriteSolto(tex, x, z, w, h, dy = 0) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false })); s.center.set(0.5, 0); s.scale.set(w, h, 1); s.renderOrder = 14; s.position.set(x, chao(x, z) + dy, z); cena.add(s); return s;
}
export function remover(o) { if (!o) return; cena.remove(o); o.traverse?.(m => { if (m.geometry) m.geometry.dispose(); }); }

/* ---------- câmera e desenho ---------- */
const vis = { raio: 22 };
export function desenhar(foco, dist, yaw, dt) {
  atualizarHD(foco.x, foco.z); moverSol(foco.x, foco.z); AGUAS.tempo.value += dt;
  const pitch = 0.98, hy = chao(foco.x, foco.z);
  cam.position.set(foco.x + Math.sin(yaw) * Math.cos(pitch) * dist, hy + Math.sin(pitch) * dist, foco.z + Math.cos(yaw) * Math.cos(pitch) * dist);
  const cc = chao(cam.position.x, cam.position.z) + 6; if (cam.position.y < cc) cam.position.y = cc;
  cam.lookAt(foco.x, hy + 1.2, foco.z);
  cena.fog.near = dist * 2.5; cena.fog.far = dist * 2.5 + 320;
  for (const l of ROT) l.s.visible = Math.hypot(l.x - foco.x, l.y - foco.z) < dist * 3.2;
  renderer.render(cena, cam);
}
export { vis };
