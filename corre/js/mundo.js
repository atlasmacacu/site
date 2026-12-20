// ===== CORRE, LONTRILHA! · MUNDO 3D (pista nos trilhos da antiga Leopoldina, cenários e objetos) =====
import * as THREE from "../../expedicao/mapa/three.module.min.js";
export { THREE };
export const FAIXA = 2.5;            // distância entre as faixas
export const FAIXAS = [-FAIXA, 0, FAIXA];
const mats = {};
export function mat(cor, op = {}) { const k = cor + JSON.stringify(op); if (!mats[k]) mats[k] = new THREE.MeshLambertMaterial({ color: cor, flatShading: true, ...op }); return mats[k]; }
const _bx = {};
const _caixa = new THREE.BoxGeometry(1, 1, 1);
const caixa = (w, h, d, cor, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(_caixa, typeof cor === "number" ? mat(cor) : cor); m.scale.set(w, h, d); m.position.set(x, y, z); return m; };
const _geo = {};
function GC(tipo, ...a) { const k = tipo + JSON.stringify(a); return _geo[k] || (_geo[k] = new THREE[tipo](...a)); }
const _tex = {};
function texM(k, w, h, f) { return _tex[k] || (_tex[k] = texCanvas(w, h, f)); }
const _mb = {};
function matB(k, op) { return _mb[k] || (_mb[k] = new THREE.MeshBasicMaterial(op)); }
// junta várias caixas numa geometria só (dormentes)
function mesclar(lista) {
  const pos = [], nor = [];
  for (const [g, x, y, z] of lista) { const n = g.index ? g.toNonIndexed() : g; const p = n.attributes.position.array, q = n.attributes.normal.array; for (let i = 0; i < p.length; i += 3) { pos.push(p[i] + x, p[i + 1] + y, p[i + 2] + z); nor.push(q[i], q[i + 1], q[i + 2]); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); return g;
}
let _dorm = null;
function texCanvas(w, h, f) { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }

// ---------------- céu e luz ----------------
export const TEMAS = {
  macacu: { nome: "Cachoeiras de Macacu", ceu: ["#6fb7e6", "#cfeaf5", "#fff3d6"], nevoa: 0xcfe6ee, chao: 0x7fae4e, chao2: 0x6a9a3f, leito: 0x9b8466, rio: true, serra: 0x5f8a6a },
  rj: { nome: "Cidade do Rio de Janeiro", ceu: ["#4aa3df", "#bfe3f5", "#ffe9c9"], nevoa: 0xc9e4f2, chao: 0x8cb85a, chao2: 0xd8c9a3, leito: 0x8f7d68, rio: false, serra: 0x5c7f72 },
  brasil: { nome: "Brasil", ceu: ["#f0a35e", "#f7d39b", "#fff0d2"], nevoa: 0xf3dcb3, chao: 0xb9a35a, chao2: 0xa38c4a, leito: 0x8a6e52, rio: false, serra: 0xa66f4c }
};
export function ceuTex(cores) { return texM("ceu" + cores.join(), 16, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, cores[0]); g.addColorStop(0.55, cores[1]); g.addColorStop(1, cores[2]); x.fillStyle = g; x.fillRect(0, 0, w, h); }); }

// ---------------- pista (trilhos) ----------------
export function blocoPista(tema) {
  const g = new THREE.Group(), L = 20, T = TEMAS[tema];
  const leito = new THREE.Mesh(GC("BoxGeometry", FAIXA * 3 + 1.4, 0.3, L), mat(T.leito)); leito.position.set(0, -0.15, -L / 2); g.add(leito);
  if (!_dorm) { const b = GC("BoxGeometry", 1.9, 0.12, 0.38), l = []; for (const x of FAIXAS) for (let i = 0; i < 10; i++) l.push([b, x, 0.04, -i * 2 - 1]); _dorm = mesclar(l); }
  g.add(new THREE.Mesh(_dorm, mat(0x5d3f26)));
  for (const x of FAIXAS) for (const s of [-0.62, 0.62]) { const r = caixa(0.12, 0.14, L, 0x8d969c, x + s, 0.14, -L / 2); g.add(r); }
  // chão dos lados
  for (const s of [-1, 1]) { const c = new THREE.Mesh(GC("BoxGeometry", 40, 0.2, L), mat(s < 0 && T.rio ? T.chao2 : T.chao)); c.position.set(s * (FAIXA * 1.5 + 0.7 + 20), -0.25, -L / 2); g.add(c); }
  if (T.rio) { const rio = new THREE.Mesh(GC("BoxGeometry", 9, 0.1, L), aguaMat()); rio.position.set(-13, -0.18, -L / 2); g.add(rio); }
  if (tema === "rj") { const cal = new THREE.Mesh(GC("PlaneGeometry", 6, L), calcadaoMat()); cal.rotation.x = -Math.PI / 2; cal.position.set(7.8, -0.13, -L / 2); g.add(cal); }
  return g;
}
let _agua = null;
export function aguaMat() {
  if (_agua) return _agua;
  const t = texCanvas(128, 128, (x, w, h) => { x.fillStyle = "#3f8fc0"; x.fillRect(0, 0, w, h); x.strokeStyle = "rgba(255,255,255,.35)"; x.lineWidth = 3; for (let i = 0; i < 9; i++) { const y = Math.random() * h; x.beginPath(); x.moveTo(Math.random() * w, y); x.lineTo(Math.random() * w, y + 2); x.stroke(); } });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 4);
  _agua = new THREE.MeshLambertMaterial({ map: t, color: 0xb9e3ff }); return _agua;
}
let _cal = null;
function calcadaoMat() {
  if (_cal) return _cal;
  const t = texCanvas(128, 128, (x, w, h) => { x.fillStyle = "#f4efe4"; x.fillRect(0, 0, w, h); x.fillStyle = "#1d1d1d"; x.beginPath(); for (let y = 0; y <= h; y++) { const xx = w / 2 + Math.sin(y / h * Math.PI * 2) * w * 0.28; y ? x.lineTo(xx, y) : x.moveTo(xx, y); } x.lineTo(w, h); x.lineTo(w, 0); x.fill(); });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 8); _cal = new THREE.MeshLambertMaterial({ map: t }); return _cal;
}

// ---------------- obstáculos ----------------
// cada obstáculo: { mesh, tipo, faixa, z0, z1, h, base, movel }
export function cerca(tema, qual) { // pular por cima
  const g = new THREE.Group();
  if (qual === "cerca" || (qual !== "cavalete" && Math.random() < 0.5)) { for (const x of [-0.85, 0.85]) g.add(caixa(0.16, 1.0, 0.16, 0xffffff, x, 0.5, 0)); for (let i = 0; i < 6; i++) { g.add(caixa(0.34, 0.3, 0.14, i % 2 ? 0xffffff : 0xe8302a, -0.85 + i * 0.34, 0.8, 0)); g.add(caixa(0.34, 0.22, 0.14, i % 2 ? 0xe8302a : 0xffffff, -0.85 + i * 0.34, 0.4, 0)); } }
  else { for (const x of [-0.8, 0.8]) { g.add(caixa(0.12, 1.0, 0.5, 0xff8a1f, x, 0.5, 0)); } for (let i = 0; i < 5; i++) g.add(caixa(0.4, 0.34, 0.12, i % 2 ? 0x1d2b36 : 0xffd23f, -0.8 + i * 0.4, 0.82, 0.06)); }
  return { mesh: g, tipo: "baixo", h: 1.0, comp: 0.5 };
}
export function porteira() { // rolar por baixo
  const g = new THREE.Group();
  for (const x of [-1.05, 1.05]) for (let i = 0; i < 6; i++) g.add(caixa(0.22, 0.44, 0.22, i % 2 ? 0xffffff : 0xe8302a, x, 0.22 + i * 0.44, 0));
  const placa = caixa(2.3, 0.7, 0.16, 0xf2c230, 0, 1.95, 0); g.add(placa);
  for (let i = 0; i < 5; i++) g.add(caixa(0.24, 0.72, 0.17, 0x2a2a2a, -0.9 + i * 0.46, 1.95, 0.01));
  g.add(caixa(2.3, 0.12, 0.14, 0xffffff, 0, 1.52, 0));
  return { mesh: g, tipo: "alto", hBaixo: 1.35, comp: 0.4 };
}
const CORES_VAGAO = [0xc8302c, 0x2f9e57, 0x2f6fd0, 0x1f9e8f, 0x7a4fc2, 0xe0a414];
export function vagao(len, movel) { // trocar de faixa ou subir pela rampa
  const g = new THREE.Group(), cor = CORES_VAGAO[Math.floor(Math.random() * CORES_VAGAO.length)], H = 2.9;
  g.add(caixa(2.1, H - 0.5, len, cor, 0, 0.5 + (H - 0.5) / 2, -len / 2));
  g.add(caixa(2.2, 0.16, len + 0.1, 0xd9dee2, 0, H + 0.03, -len / 2)); g.add(caixa(2.14, 0.12, len - 0.2, 0xf4f4f4, 0, 0.62, -len / 2));
  for (let z = 1.2; z < len - 1; z += 1.8) for (const s of [-1, 1]) g.add(caixa(0.04, 0.7, 1.1, 0xf6e7b8, s * 1.06, 2.0, -z));
  g.add(caixa(1.6, 0.35, 0.3, 0x222222, 0, 0.35, -0.2)); g.add(caixa(1.6, 0.35, 0.3, 0x222222, 0, 0.35, -len + 0.2));
  for (const zz of [0.9, len - 0.9]) for (const s of [-0.62, 0.62]) { const r = new THREE.Mesh(GC("CylinderGeometry", 0.36, 0.36, 0.2, 10), mat(0x333333)); r.rotation.z = Math.PI / 2; r.position.set(s, 0.36, -zz); g.add(r); }
  if (movel) { // locomotiva com farol vindo na direção do jogador
    g.add(caixa(1.4, 0.6, 0.2, 0xfff3b0, 0, 2.0, 0.02)); const farol = new THREE.Mesh(GC("CircleGeometry", 0.28, 12), new THREE.MeshBasicMaterial({ color: 0xfffbe0 })); farol.position.set(0, 1.25, 0.03); g.add(farol);
    g.add(caixa(2.1, 0.5, 0.3, 0x222222, 0, 0.3, 0.2));
  }
  return { mesh: g, tipo: "vagao", h: H, len, movel: !!movel };
}
export function rampa(len = 5) {
  const H = 2.9, w = 1.05; const geo = _geo["rampa" + len] || (_geo["rampa" + len] = (() => { const geo = new THREE.BufferGeometry();
  const v = [-w, 0, 0, w, 0, 0, -w, H, -len, w, H, -len, -w, 0, -len, w, 0, -len];
  geo.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); geo.setIndex([0, 1, 2, 1, 3, 2, 0, 2, 4, 1, 5, 3, 4, 2, 3, 4, 3, 5]); geo.computeVertexNormals(); return geo; })());
  const g = new THREE.Group(); g.add(new THREE.Mesh(geo, mat(0xffc93c, { side: THREE.DoubleSide })));
  for (let i = 1; i < 6; i++) { const t = i / 6; g.add(caixa(2.12, 0.06, 0.2, 0x1d2b36, 0, H * t + 0.03, -len * t)); }
  return { mesh: g, tipo: "rampa", h: H, len };
}

// ---------------- coletáveis ----------------
export function goiabaGeo() {
  if (_geo.goiaba) return _geo.goiaba; const g = new THREE.IcosahedronGeometry(0.34, 1); _geo.goiaba = g; g.scale(1, 1.12, 1);
  const pos = g.attributes.position, cores = []; const c1 = new THREE.Color(0x9bcf4a), c2 = new THREE.Color(0xd6e86a);
  for (let i = 0; i < pos.count; i++) { const t = (pos.getY(i) + 0.38) / 0.76; const c = c1.clone().lerp(c2, t * 0.7 + Math.random() * 0.15); cores.push(c.r, c.g, c.b); }
  g.setAttribute("color", new THREE.Float32BufferAttribute(cores, 3)); return g;
}
export function goiabaMat() { return new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, emissive: 0x2a3a08 }); }
export function folhaGeo() { if (_geo.folha) return _geo.folha; const g = new THREE.ConeGeometry(0.1, 0.32, 4); _geo.folha = g; g.rotateZ(-0.9); g.translate(0.1, 0.44, 0); return g; }
export function iconePoder(tipo) {
  const g = new THREE.Group();
  const halo = new THREE.Mesh(GC("TorusGeometry", 0.62, 0.06, 6, 24), matB("halo", { color: 0xfff3a0 })); g.add(halo);
  if (tipo === "botas") { for (const s of [-0.18, 0.18]) { g.add(caixa(0.22, 0.42, 0.24, 0xd6452f, s, 0.05, 0)); g.add(caixa(0.24, 0.14, 0.42, 0xffffff, s, -0.18, 0.08)); } }
  else if (tipo === "cesto") { const c = new THREE.Mesh(GC("CylinderGeometry", 0.38, 0.28, 0.4, 10, 1, true), mat(0xb98b4a, { side: THREE.DoubleSide })); g.add(c); for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(goiabaGeo(), goiabaMat()); b.scale.setScalar(0.5); b.position.set(Math.cos(i * 1.6) * 0.15, 0.22, Math.sin(i * 1.6) * 0.15); g.add(b); } }
  else if (tipo === "dobro") { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.2 : 0.46, a = i / 10 * Math.PI * 2 - Math.PI / 2; i ? s.lineTo(Math.cos(a) * r, -Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, -Math.sin(a) * r); } g.add(new THREE.Mesh(_geo.estrela || (_geo.estrela = new THREE.ExtrudeGeometry(s, { depth: 0.14, bevelEnabled: false })), mat(0xffc93c, { emissive: 0x553300 }))); }
  else if (tipo === "nuvem") { for (const [x, y, r] of [[0, 0, 0.3], [-0.28, -0.05, 0.22], [0.28, -0.05, 0.22], [0.12, 0.16, 0.2]]) { const b = new THREE.Mesh(GC("IcosahedronGeometry", r, 1), mat(0xffffff, { emissive: 0x44556a })); b.position.set(x, y, 0); g.add(b); } }
  else if (tipo === "boia") { const t = new THREE.Mesh(GC("TorusGeometry", 0.34, 0.12, 8, 18), mat(0xe8452f)); g.add(t); for (let i = 0; i < 4; i++) { const f = new THREE.Mesh(GC("TorusGeometry", 0.34, 0.125, 8, 3, 0.4), mat(0xffffff)); f.rotation.z = i * Math.PI / 2; g.add(f); } }
  return g;
}
export function fichaMesh() {
  const t = texM("ficha", 128, 160, (x, w, h) => { x.fillStyle = "#fffaf0"; x.fillRect(0, 0, w, h); x.strokeStyle = "#2f7fb8"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10); x.fillStyle = "#2f7fb8"; x.font = "900 92px sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("A", w / 2, h / 2 + 4); x.font = "800 16px sans-serif"; x.fillText("ATLAS", w / 2, h - 22); });
  const g = new THREE.Group(); g.add(new THREE.Mesh(GC("PlaneGeometry", 1.2, 1.5), matB("ficha", { map: t, side: THREE.DoubleSide })));
  const h = new THREE.Mesh(GC("PlaneGeometry", 1.55, 1.85), matB("fichahalo", { color: 0xfff3a0, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false })); h.position.z = -0.02; g.add(h); return g;
}
export function letraMesh(l) {
  const t = texM("letra" + l, 128, 128, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#ffd64d"); g.addColorStop(1, "#f29a1e"); x.fillStyle = g; x.beginPath(); x.roundRect(4, 4, w - 8, h - 8, 22); x.fill(); x.strokeStyle = "#7a3b00"; x.lineWidth = 6; x.stroke(); x.fillStyle = "#5a2a00"; x.font = "900 84px sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(l, w / 2, h / 2 + 4); });
  return new THREE.Mesh(GC("PlaneGeometry", 0.9, 0.9), matB("letra" + l, { map: t, side: THREE.DoubleSide, transparent: true }));
}
// placa de localidade (verde, de estrada)
export function placa(nome, sub) {
  const t = texM("placa" + nome + "|" + sub, 512, 200, (x, w, h) => { x.fillStyle = "#1e6b3a"; x.beginPath(); x.roundRect(4, 4, w - 8, h - 8, 18); x.fill(); x.strokeStyle = "#fff"; x.lineWidth = 6; x.beginPath(); x.roundRect(14, 14, w - 28, h - 28, 12); x.stroke(); x.fillStyle = "#fff"; x.textAlign = "center"; x.font = "700 30px sans-serif"; x.fillText(sub, w / 2, 64); let tam = 72; x.font = `900 ${tam}px sans-serif`; while (x.measureText(nome.toUpperCase()).width > w - 60) { tam -= 4; x.font = `900 ${tam}px sans-serif`; } x.fillText(nome.toUpperCase(), w / 2, 142); });
  const g = new THREE.Group(); const p = new THREE.Mesh(GC("PlaneGeometry", 4.6, 1.8), matB("placa" + nome + "|" + sub, { map: t })); p.position.y = 4.4; g.add(p);
  for (const x of [-1.8, 1.8]) g.add(caixa(0.14, 3.6, 0.14, 0x9aa0a6, x, 1.8, -0.05));
  return g;
}

// ---------------- cenário (fora da pista) ----------------
const geos = {};
const G = (k, f) => geos[k] || (geos[k] = f());
export function arvore(tipo = "mata") {
  const g = new THREE.Group(), s = 0.8 + Math.random() * 0.8;
  if (tipo === "palmeira") { const tr = new THREE.Mesh(G("tronco-p", () => GC("CylinderGeometry", 0.12, 0.2, 5, 6)), mat(0x8a6a44)); tr.position.y = 2.5; tr.rotation.z = (Math.random() - 0.5) * 0.2; g.add(tr); for (let i = 0; i < 7; i++) { const f = new THREE.Mesh(G("folha-p", () => { const c = GC("ConeGeometry", 0.35, 2.4, 3); c.rotateX(Math.PI / 2); c.translate(0, 0, 1.2); return c; }), mat(0x3f8a3a)); f.position.y = 5; f.rotation.set(-0.5, i / 7 * Math.PI * 2, 0); g.add(f); } }
  else if (tipo === "ipe") { const tr = new THREE.Mesh(G("tronco", () => GC("CylinderGeometry", 0.16, 0.24, 2.4, 6)), mat(0x6b4a2a)); tr.position.y = 1.2; g.add(tr); const cor = Math.random() < 0.6 ? 0xf6c419 : 0xe86fa8; for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(G("copa", () => GC("IcosahedronGeometry", 1, 0)), mat(cor)); b.scale.setScalar(0.9 + Math.random() * 0.4); b.position.set((Math.random() - 0.5) * 1.6, 2.8 + Math.random() * 0.8, (Math.random() - 0.5) * 1.4); g.add(b); } }
  else if (tipo === "cacto") { const c = caixa(0.5, 2.4, 0.5, 0x5f8f3e, 0, 1.2, 0); g.add(c); g.add(caixa(0.36, 1.0, 0.36, 0x5f8f3e, 0.55, 1.4, 0)); g.add(caixa(0.4, 0.3, 0.36, 0x5f8f3e, 0.33, 1.0, 0)); }
  else if (tipo === "bananeira") { const tr = new THREE.Mesh(G("tronco-b", () => GC("CylinderGeometry", 0.2, 0.26, 2.4, 6)), mat(0x7f9a4a)); tr.position.y = 1.2; g.add(tr); for (let i = 0; i < 6; i++) { const f = new THREE.Mesh(G("folha-b", () => { const c = GC("BoxGeometry", 0.7, 0.05, 2.2); c.translate(0, 0, 1.1); return c; }), mat(0x5aa83f)); f.position.y = 2.4; f.rotation.set(-0.6, i / 6 * Math.PI * 2, 0); g.add(f); } }
  else if (tipo === "goiabeira") { const tr = new THREE.Mesh(G("tronco", () => GC("CylinderGeometry", 0.16, 0.24, 2.4, 6)), mat(0x8a6040)); tr.position.y = 1.0; g.add(tr); const c = new THREE.Mesh(G("copa", () => GC("IcosahedronGeometry", 1, 0)), mat(0x4f8f36)); c.scale.set(1.5, 1.1, 1.5); c.position.y = 2.4; g.add(c); for (let i = 0; i < 6; i++) { const b = new THREE.Mesh(G("fruta", () => GC("IcosahedronGeometry", 0.16, 0)), mat(0xb8dc58)); const a = Math.random() * 6.28; b.position.set(Math.cos(a) * 1.3, 2.0 + Math.random() * 0.8, Math.sin(a) * 1.3); g.add(b); } }
  else { const tr = new THREE.Mesh(G("tronco", () => GC("CylinderGeometry", 0.16, 0.24, 2.4, 6)), mat(0x6b4a2a)); tr.position.y = 1.2; g.add(tr); const cores = [0x3f7f3a, 0x2f6b34, 0x4f9142, 0x376f2e]; for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(G("copa", () => GC("IcosahedronGeometry", 1, 0)), mat(cores[Math.floor(Math.random() * 4)])); b.scale.setScalar(1 + Math.random() * 0.5); b.position.set((Math.random() - 0.5) * 1.2, 2.6 + i * 0.7, (Math.random() - 0.5) * 1.2); g.add(b); } }
  g.scale.setScalar(s); g.rotation.y = Math.random() * 6.28; return g;
}
const CORES_CASA = [0xf2d16b, 0xe8896b, 0x8fc3d9, 0xf4f0e6, 0xb5d68a, 0xf2a7c3];
export function casa() {
  const g = new THREE.Group(), w = 3 + Math.random() * 2, d = 3 + Math.random() * 2, h = 2.4 + Math.random() * 0.8;
  g.add(caixa(w, h, d, CORES_CASA[Math.floor(Math.random() * CORES_CASA.length)], 0, h / 2, 0));
  const tel = new THREE.Mesh(GC("ConeGeometry", 0.78, 1.5, 4), mat(0xb5532e)); tel.rotation.y = Math.PI / 4; tel.position.y = h + 0.75; tel.scale.set(w, 1, d); g.add(tel);
  g.add(caixa(0.8, 1.5, 0.05, 0x6b4a2a, 0, 0.75, d / 2 + 0.01)); g.add(caixa(0.7, 0.6, 0.05, 0x9fd3f0, w * 0.28, 1.5, d / 2 + 0.01));
  return g;
}
export function igreja() {
  const g = new THREE.Group(); g.add(caixa(4.4, 4, 7, 0xf7f3e8, 0, 2, 0)); const tel = new THREE.Mesh(GC("ConeGeometry", 3.6, 2, 4), mat(0xb5532e)); tel.rotation.y = Math.PI / 4; tel.scale.set(0.9, 1, 1.4); tel.position.y = 5; g.add(tel);
  g.add(caixa(2, 7, 2, 0xf7f3e8, 0, 3.5, 3.6)); const top = new THREE.Mesh(GC("ConeGeometry", 1.4, 2, 4), mat(0x5a6f86)); top.rotation.y = Math.PI / 4; top.position.set(0, 8, 3.6); g.add(top);
  g.add(caixa(0.12, 1, 0.12, 0xf2c230, 0, 9.4, 3.6)); g.add(caixa(0.6, 0.12, 0.12, 0xf2c230, 0, 9.6, 3.6)); g.add(caixa(1.2, 2, 0.05, 0x7a4a2a, 0, 1, 4.62)); return g;
}
export function estacao(nome) { // estação de trem antiga, ao lado dos trilhos
  const g = new THREE.Group(); g.add(caixa(3.2, 0.9, 16, 0xb9a98a, 0, 0.45, 0)); g.add(caixa(4.6, 3.2, 9, 0xe7c98f, 2.6, 2.1, 0));
  g.add(caixa(5.6, 0.25, 15, 0x9c3b2e, 1.6, 4.0, 0)); for (let z = -6; z <= 6; z += 3) g.add(caixa(0.16, 3, 0.16, 0x6b4a2a, -0.9, 2.4, z));
  for (let z = -3; z <= 3; z += 2) g.add(caixa(0.05, 1.3, 0.9, 0x6aa7c9, 0.29, 2.2, z));
  const t = texM("est" + nome, 512, 96, (x, w, h) => { x.fillStyle = "#f7efd9"; x.fillRect(0, 0, w, h); x.fillStyle = "#3a2616"; x.font = "900 54px serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(nome.toUpperCase(), w / 2, h / 2 + 3); });
  const p = new THREE.Mesh(GC("PlaneGeometry", 4.4, 0.8), matB("est" + nome, { map: t })); p.position.set(0.25, 3.35, 0); p.rotation.y = -Math.PI / 2; g.add(p); return g;
}
export function predio() { const h = 6 + Math.random() * 14, w = 3 + Math.random() * 3, cor = [0xe9e2d0, 0xcfd8dc, 0xf0c987, 0xa8c3d6, 0xe6b8a2][Math.floor(Math.random() * 5)]; return caixa(w, h, w, matPredio(cor), 0, h / 2, 0); }
const _mp = {};
function matPredio(cor) { // uma textura de janelas para todos os prédios (um desenho só por prédio)
  if (_mp[cor]) return _mp[cor];
  const t = texM("janelas", 64, 128, (x, w, h) => { x.fillStyle = "#fff"; x.fillRect(0, 0, w, h); x.fillStyle = "#6a8fab"; for (let y = 10; y < h; y += 22) x.fillRect(0, y, w, 9); });
  t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 4);
  return _mp[cor] = new THREE.MeshLambertMaterial({ color: cor, map: t });
}
export function pedra() { const g = new THREE.Mesh(G("pedra", () => GC("DodecahedronGeometry", 1, 0)), mat(0x9a948a)); g.scale.set(1 + Math.random(), 0.6 + Math.random() * 0.7, 1 + Math.random()); g.position.y = 0.3; g.rotation.y = Math.random() * 6; return g; }
export function cachoeira() { // paredão com queda d'água, ao fundo
  const g = new THREE.Group(); const pa = new THREE.Mesh(GC("BoxGeometry", 14, 12, 4), mat(0x7d7466)); pa.position.y = 6; g.add(pa);
  const t = texM("cach", 64, 256, (x, w, h) => { for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(255,255,255,${0.4 + Math.random() * 0.5})`; x.fillRect(Math.random() * w, 0, 2 + Math.random() * 5, h); } });
  t.wrapT = THREE.RepeatWrapping; const agua = new THREE.Mesh(GC("PlaneGeometry", 3.4, 11.6), matB("cach", { map: t, transparent: true, color: 0xdff4ff })); agua.position.set(0, 5.9, 2.05); agua.userData.cachoeira = t; g.add(agua);
  const poco = new THREE.Mesh(GC("CylinderGeometry", 3, 3, 0.2, 14), aguaMat()); poco.position.set(0, 0.05, 4); g.add(poco);
  for (let i = 0; i < 5; i++) { const a = arvore(); a.position.set(-6 + i * 3, 12, 0); g.add(a); }
  return g;
}
// serra ao fundo (acompanha a câmera)
export function serra(cor, tema) {
  const g = new THREE.Group(); const c = new THREE.Color(cor);
  for (let k = 0; k < 2; k++) {
    const pts = [], n = 26, R = 260 + k * 60, alt = tema === "rj" ? 40 : 60;
    for (let i = 0; i <= n; i++) pts.push(new THREE.Vector2(-R + i * (2 * R / n), Math.max(4, alt * (0.35 + Math.random() * 0.65) * (1 - k * 0.3))));
    const s = new THREE.Shape(); s.moveTo(-R, -10); for (const p of pts) s.lineTo(p.x, p.y); s.lineTo(R, -10);
    const m = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshBasicMaterial({ color: c.clone().lerp(new THREE.Color(0xdfeef2), 0.25 + k * 0.3), fog: false }));
    m.position.set(0, -2, -300 - k * 40); g.add(m);
  }
  if (tema === "rj") { // Pão de Açúcar e Corcovado
    const pa = new THREE.Mesh(GC("SphereGeometry", 30, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x4d6e62, fog: false })); pa.scale.set(0.8, 1.8, 0.6); pa.position.set(90, -2, -290); g.add(pa);
    const co = new THREE.Mesh(GC("ConeGeometry", 34, 80, 7), new THREE.MeshBasicMaterial({ color: 0x557a6a, fog: false })); co.position.set(-60, 30, -295); g.add(co);
    const cr = new THREE.Group(); cr.add(caixa(1.6, 9, 1.4, 0xf2f2f2, 0, 0, 0)); cr.add(caixa(9, 1.4, 1.2, 0xf2f2f2, 0, 2.4, 0)); cr.children.forEach(m => m.material = new THREE.MeshBasicMaterial({ color: 0xf2f2f2, fog: false })); cr.position.set(-60, 74, -294); g.add(cr);
  }
  return g;
}

// ---------------- obstáculos criados no editor ----------------
// def: { acao: "pular" | "rolar" | "desviar", forma, cor1, cor2, largura, altura, profundidade, listras, texto, imagem }
const cl = (v, a, b) => Math.max(a, Math.min(b, +v || a));
const corN = c => typeof c === "number" ? c : parseInt(String(c || "#888888").replace("#", ""), 16);
function texto3d(txt, w, h, fundo, frente) { // plaquinha com texto
  const t = texM("tx" + txt + fundo + frente, 256, 96, (x, W, H) => { x.fillStyle = fundo; x.fillRect(0, 0, W, H); x.fillStyle = frente; let f = 64; x.font = `900 ${f}px Nunito, sans-serif`; while (x.measureText(txt).width > W - 20 && f > 20) { f -= 4; x.font = `900 ${f}px Nunito, sans-serif`; } x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, W / 2, H / 2 + 2); });
  return new THREE.Mesh(GC("PlaneGeometry", w, h), matB("tx" + txt + fundo + frente, { map: t }));
}
const _imgs = {};
function imagemPlano(src, w, h) { // imagem enviada pelo editor ("asset:ID") ou endereço
  const mt = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true });
  const carregar = url => new THREE.TextureLoader().load(url, t => { t.colorSpace = THREE.SRGBColorSpace; mt.map = t; mt.needsUpdate = true; });
  if (_imgs[src]) { mt.map = _imgs[src]; } else if (String(src).startsWith("asset:") && window.EDICAO) window.EDICAO.urlAsset(String(src).slice(6)).then(u => { const t = carregar(u); _imgs[src] = t; }).catch(() => {}); else _imgs[src] = carregar(src);
  return new THREE.Mesh(GC("PlaneGeometry", w, h), mt);
}
export function obstaculoEditor(d) {
  const g = new THREE.Group(), c1 = corN(d.cor1), c2 = corN(d.cor2), W = cl(d.largura, 0.6, 2.3), acao = d.acao || "pular";
  const forma = d.forma || "caixa", listras = !!d.listras;
  if (acao === "rolar") { // portal: só passa rolando por baixo
    const H = cl(d.altura, 1.9, 3.4), alto = H - 1.45;
    for (const x of [-W / 2, W / 2]) g.add(caixa(0.18, H, 0.18, listras ? 0xffffff : c2, x, H / 2, 0));
    if (listras) { const n = Math.max(3, Math.round(W / 0.4)); for (let i = 0; i < n; i++) g.add(caixa(W / n, alto, 0.14, i % 2 ? c2 : c1, -W / 2 + W / n * (i + 0.5), 1.45 + alto / 2, 0)); }
    else g.add(caixa(W, alto, 0.14, c1, 0, 1.45 + alto / 2, 0));
    if (d.imagem) { const p = imagemPlano(d.imagem, W * 0.9, alto * 0.86); p.position.set(0, 1.45 + alto / 2, 0.08); g.add(p); }
    else if (d.texto) { const p = texto3d(String(d.texto).slice(0, 18), Math.min(W * 0.85, 1.9), Math.min(alto * 0.7, 0.6), "#ffffff", "#1d2b36"); p.position.set(0, 1.45 + alto / 2, 0.08); g.add(p); }
    return { mesh: g, tipo: "alto", hBaixo: 1.35, comp: 0.4 };
  }
  if (acao === "desviar") { // bloqueia a faixa (dá para subir em cima, se pular alto)
    const H = cl(d.altura, 1.4, 3.2), L = cl(d.profundidade, 1, 20);
    if (forma === "veiculo") {
      g.add(caixa(W, H - 0.45, L, c1, 0, 0.45 + (H - 0.45) / 2, -L / 2)); g.add(caixa(W + 0.04, 0.3, L, c2, 0, 1.15, -L / 2));
      for (let z = 1; z < L - 0.8; z += 1.6) for (const s of [-1, 1]) g.add(caixa(0.04, 0.6, 1.2, 0x2f4a5e, s * (W / 2 + 0.01), H - 0.7, -z));
      g.add(caixa(W * 0.86, 0.7, 0.05, 0x2f4a5e, 0, H - 0.75, 0.01));
      for (const zz of [0.9, L - 0.9]) for (const s of [-0.62, 0.62]) { const r = new THREE.Mesh(GC("CylinderGeometry", 0.38, 0.38, 0.22, 10), mat(0x222222)); r.rotation.z = Math.PI / 2; r.position.set(s, 0.38, -zz); g.add(r); }
    } else if (forma === "pedra") { for (let i = 0; i < 3; i++) { const p = new THREE.Mesh(GC("DodecahedronGeometry", 1, 0), mat(c1)); p.scale.set(W / 2, H / 2 * (1 - i * 0.2), Math.min(L, 2.5) / 2); p.position.set((i - 1) * 0.25, H / 2 * (1 - i * 0.2), -L / 2 - (i - 1) * L / 4); g.add(p); } }
    else g.add(caixa(W, H, L, c1, 0, H / 2, -L / 2));
    if (listras && forma !== "veiculo") for (let i = 0; i < 4; i++) g.add(caixa(W * 1.01, H * 0.1, 0.04, c2, 0, H * (0.2 + i * 0.2), 0.01));
    if (d.imagem) { const p = imagemPlano(d.imagem, W * 0.9, Math.min(H * 0.6, 1.4)); p.position.set(0, H * 0.55, 0.04); g.add(p); }
    else if (d.texto) { const p = texto3d(String(d.texto).slice(0, 18), Math.min(W * 0.85, 1.8), 0.5, forma === "veiculo" ? "#1d2b36" : "#ffffff", forma === "veiculo" ? "#ffd23f" : "#1d2b36"); p.position.set(0, forma === "veiculo" ? H - 0.2 : H * 0.6, 0.04); g.add(p); }
    return { mesh: g, tipo: "vagao", h: H, len: L, movel: false };
  }
  // pular
  const H = cl(d.altura, 0.4, 1.25), P = cl(d.profundidade, 0.3, 1.2);
  if (forma === "caixas") { const n = Math.max(2, Math.round(W / 0.62)); for (let i = 0; i < n; i++) { const w = W / n - 0.06; g.add(caixa(w, H, P, i % 2 && listras ? c2 : c1, -W / 2 + W / n * (i + 0.5), H / 2, 0)); g.add(caixa(w + 0.02, 0.08, P + 0.02, c2, -W / 2 + W / n * (i + 0.5), H - 0.08, 0)); } }
  else if (forma === "cone") { const n = Math.max(2, Math.round(W / 0.6)); for (let i = 0; i < n; i++) { const x = -W / 2 + W / n * (i + 0.5); const k = new THREE.Mesh(GC("ConeGeometry", 0.26, H, 10), mat(c1)); k.position.set(x, H / 2, 0); g.add(k); const f = new THREE.Mesh(GC("CylinderGeometry", 0.12, 0.17, 0.12, 10), mat(c2)); f.position.set(x, H * 0.55, 0); g.add(f); } }
  else if (forma === "tronco") { const t = new THREE.Mesh(GC("CylinderGeometry", 1, 1, 1, 12), mat(c1)); t.scale.set(H / 2, W, H / 2); t.rotation.z = Math.PI / 2; t.position.y = H / 2; g.add(t); for (const s of [-1, 1]) { const e = new THREE.Mesh(GC("CircleGeometry", 1, 12), mat(c2)); e.scale.setScalar(H / 2 * 0.85); e.rotation.y = s * Math.PI / 2; e.position.set(s * (W / 2 + 0.01), H / 2, 0); g.add(e); } }
  else if (forma === "pedra") { for (let i = 0; i < 3; i++) { const p = new THREE.Mesh(GC("DodecahedronGeometry", 1, 0), mat(c1)); p.scale.set(W / 4, H / 2 * (1 - i * 0.15), P / 2); p.position.set((i - 1) * W / 3, H / 2 * (1 - i * 0.15), 0); g.add(p); } }
  else if (forma === "barreira") { for (const x of [-W / 2 + 0.1, W / 2 - 0.1]) g.add(caixa(0.14, H, 0.14, 0xffffff, x, H / 2, 0)); const n = listras ? Math.max(3, Math.round(W / 0.34)) : 1; for (let i = 0; i < n; i++) g.add(caixa(W / n, H * 0.35, 0.14, i % 2 ? c2 : c1, -W / 2 + W / n * (i + 0.5), H * 0.78, 0)); }
  else { g.add(caixa(W, H, P, c1, 0, H / 2, 0)); if (listras) for (let i = 0; i < 3; i++) g.add(caixa(W * 1.01, H * 0.12, P * 1.01, c2, 0, H * (0.25 + i * 0.28), 0)); }
  if (d.imagem) { const p = imagemPlano(d.imagem, W * 0.9, H * 0.8); p.position.set(0, H / 2, P / 2 + 0.03); g.add(p); }
  else if (d.texto) { const p = texto3d(String(d.texto).slice(0, 18), Math.min(W * 0.8, 1.6), Math.min(H * 0.45, 0.42), "#ffffff", "#1d2b36"); p.position.set(0, H * 0.5, Math.max(P / 2, 0.2) + 0.04); g.add(p); }
  return { mesh: g, tipo: "baixo", h: H, comp: Math.max(0.5, P) };
}

// ---------------- painel informativo fora dos trilhos ----------------
function quebrar(x, txt, larg) { const out = []; for (const par of String(txt || "").split("\n")) { let l = ""; for (const p of par.split(/\s+/)) { const t = l ? l + " " + p : p; if (x.measureText(t).width > larg && l) { out.push(l); l = p; } else l = t; } out.push(l); } return out; }
function retArred(x, X, Y, W, H, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + W, Y, X + W, Y + H, r); x.arcTo(X + W, Y + H, X, Y + H, r); x.arcTo(X, Y + H, X, Y, r); x.arcTo(X, Y, X + W, Y, r); x.closePath(); }
const FONTE_T = '"Lilita One", "Nunito", sans-serif';
export function painel(d) { // placa informativa: frase curta em letras grandes e, se houver, uma imagem
  const temImg = !!d.imagem, W = 1024, H = temImg ? 940 : 600, cor = d.cor || "#1f8fe0", chave = "painel3" + JSON.stringify([d.titulo, d.pagina, cor, d.imagem]);
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d");
  const escura = (() => { const c = new THREE.Color(cor); c.multiplyScalar(0.62); return "#" + c.getHexString(); })();
  let imagem = null;
  const desenhar = () => {
    x.clearRect(0, 0, W, H);
    // moldura: borda escura, faixa colorida e fundo claro com cantos arredondados
    x.fillStyle = "#1d2b36"; retArred(x, 0, 0, W, H, 54); x.fill();
    x.fillStyle = cor; retArred(x, 14, 14, W - 28, H - 28, 44); x.fill();
    const faixa = 92; x.fillStyle = escura; x.fillRect(14, 14 + faixa - 8, W - 28, 8);
    x.fillStyle = "#fff"; x.font = "900 40px Nunito, sans-serif"; x.textAlign = "left"; x.textBaseline = "middle";
    x.save(); x.translate(56, 14 + faixa / 2); x.fillStyle = "#ffd23f"; x.beginPath(); x.arc(0, 0, 17, 0, Math.PI * 2); x.fill(); x.fillStyle = "#1d2b36"; x.beginPath(); x.arc(0, 0, 7, 0, Math.PI * 2); x.fill(); x.restore();
    x.fillStyle = "#fff"; x.fillText("A T L A S   M A C A C U", 92, 14 + faixa / 2 + 2);
    const ix = 40, iy = 14 + faixa + 12, iw = W - 80; let topo = iy;
    if (temImg) { const ih = 470; x.save(); retArred(x, ix, iy, iw, ih, 26); x.clip(); x.fillStyle = "#dfe6ea"; x.fillRect(ix, iy, iw, ih);
      if (imagem) { const r = Math.max(iw / imagem.width, ih / imagem.height), w2 = imagem.width * r, h2 = imagem.height * r; x.drawImage(imagem, ix + (iw - w2) / 2, iy + (ih - h2) / 2, w2, h2); } x.restore(); topo = iy + ih + 12; }
    const baixo = H - 40, alturaCartao = baixo - topo;
    x.fillStyle = "rgba(0,0,0,.18)"; retArred(x, ix + 6, topo + 10, iw, alturaCartao, 30); x.fill();
    x.fillStyle = "#fffdf4"; retArred(x, ix, topo, iw, alturaCartao, 30); x.fill();
    const pe = d.pagina ? 70 : 0, area = alturaCartao - pe, larg = iw - 80;
    x.textAlign = "center"; let f = 132, linhas;
    do { x.font = `${f}px ${FONTE_T}`; linhas = quebrar(x, d.titulo || "", larg); f -= 4; } while ((linhas.length * f * 1.08 > area - 50 || linhas.length > 3) && f > 44);
    f += 4; x.font = `${f}px ${FONTE_T}`; x.textBaseline = "middle"; x.lineJoin = "round";
    const y0 = topo + area / 2 - (linhas.length - 1) * f * 1.08 / 2 + 6;
    linhas.forEach((l, i) => { const y = y0 + i * f * 1.08; x.fillStyle = "rgba(29,43,54,.18)"; x.fillText(l, W / 2 + 4, y + 6); x.fillStyle = "#1d2b36"; x.fillText(l, W / 2, y); });
    if (d.pagina) { const txt = `Atlas Macacu · p. ${d.pagina}`; x.font = "900 32px Nunito, sans-serif"; const tw = x.measureText(txt).width + 44, px = W / 2 - tw / 2, py = baixo - pe + 6;
      x.fillStyle = cor; retArred(x, px, py, tw, 48, 24); x.fill(); x.fillStyle = "#fff"; x.fillText(txt, W / 2, py + 25); }
    t.needsUpdate = true;
  };
  const t = _tex[chave] || (_tex[chave] = new THREE.CanvasTexture(cv)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (!t.userData.pronto) { t.userData.pronto = true; t.image = cv; desenhar();
    if (document.fonts && document.fonts.load) Promise.all([document.fonts.load(`80px ${FONTE_T}`), document.fonts.load("900 40px Nunito")]).then(desenhar).catch(() => {}); // redesenha quando a fonte do jogo chegar
    if (temImg) { const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => { imagem = im; desenhar(); };
      if (String(d.imagem).startsWith("asset:") && window.EDICAO) window.EDICAO.urlAsset(String(d.imagem).slice(6)).then(u => im.src = u).catch(() => {}); else im.src = d.imagem; } }
  const g = new THREE.Group(), PW = 6.4, PH = PW * H / W, base = temImg ? 1.0 : 1.6;
  for (const s of [-1, 1]) g.add(caixa(0.18, base + PH * 0.6, 0.18, 0x4b5a63, s * (PW / 2 - 0.5), (base + PH * 0.6) / 2, -0.14));
  const p = new THREE.Mesh(GC("PlaneGeometry", PW, PH), matB(chave, { map: t, transparent: true })); p.position.set(0, base + PH / 2, 0); g.add(p);
  return g;
}

// =====================================================================
// FASES DO TRAJETO: elementos de cada lugar (Papucaia, Japuíba, sede, bairros do Rio e estados do Brasil)
// =====================================================================
const MB = cor => new THREE.MeshBasicMaterial({ color: cor, fog: false });
const cyl = (rt, rb, h, seg, cor) => new THREE.Mesh(GC("CylinderGeometry", rt, rb, h, seg), mat(cor));
// plantação em fileiras (Colônia Agrícola de Papucaia, cafezal de Minas, soja do Mato Grosso)
const _pl = {};
export function plantacao(cor = 0x4f9a3a, solo = 0x8a6a44) {
  const k = cor + "|" + solo; if (!_pl[k]) { const b = GC("BoxGeometry", 0.7, 0.6, 0.7), l = []; for (let r = 0; r < 6; r++) for (let i = 0; i < 9; i++) l.push([b, r * 1.5 - 3.75, 0.3, i * 1.2 - 4.8]); _pl[k] = mesclar(l); }
  const g = new THREE.Group(); g.add(caixa(9.5, 0.1, 11.5, solo, 0, 0.02, 0)); g.add(new THREE.Mesh(_pl[k], mat(cor))); return g;
}
export function parapente() { // voo livre na Serra do Soarinho
  const g = new THREE.Group(), cor = [0xe8302a, 0xffd23f, 0x1f8fe0, 0x3fae49, 0xff8a1f][Math.floor(Math.random() * 5)];
  const asa = new THREE.Mesh(GC("CylinderGeometry", 3, 3, 1.4, 12, 1, true, -1.1, 2.2), mat(cor, { side: THREE.DoubleSide })); asa.rotation.set(0, 0, Math.PI / 2); asa.rotation.y = Math.PI / 2; asa.scale.set(1, 1, 0.5); asa.position.y = 3; g.add(asa);
  g.add(caixa(0.3, 0.6, 0.3, 0x1d2b36, 0, 0, 0)); g.userData.voa = { x0: 0, fase: Math.random() * 6 }; return g;
}
export function galpao(nome = "OFICINAS") { // oficinas da ferrovia, na sede
  const g = new THREE.Group(); g.add(caixa(9, 4.4, 16, 0xb5533a, 0, 2.2, 0));
  const tel = new THREE.Mesh(GC("ConeGeometry", 0.78, 1.5, 4), mat(0x5a5a5a)); tel.rotation.y = Math.PI / 4; tel.position.y = 5.2; tel.scale.set(9.4, 1.4, 16.4); g.add(tel);
  for (let z = -6; z <= 6; z += 3) g.add(caixa(0.05, 2, 1.4, 0x9fd3f0, -4.52, 2.5, z));
  g.add(caixa(0.05, 3, 3.4, 0x3a2616, -4.52, 1.5, -0.2 + 7.5 * 0));
  const t = texM("gal" + nome, 512, 96, (x, w, h) => { x.fillStyle = "#f7efd9"; x.fillRect(0, 0, w, h); x.fillStyle = "#3a2616"; x.font = "900 50px serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(nome, w / 2, h / 2 + 3); });
  const p = new THREE.Mesh(GC("PlaneGeometry", 6, 1.1), matB("gal" + nome, { map: t })); p.position.set(-4.56, 4.0, 0); p.rotation.y = -Math.PI / 2; g.add(p); return g;
}
const CORES_CARRO = [0xe8302a, 0x1f8fe0, 0xf4f4f4, 0x2b2b2b, 0xffd23f, 0x3fae49, 0x9aa3ab];
export function carro() {
  const g = new THREE.Group(), cor = CORES_CARRO[Math.floor(Math.random() * CORES_CARRO.length)];
  if (Math.random() < 0.15) { g.add(caixa(2.3, 2.6, 9, 0x1f8fe0, 0, 1.6, 0)); g.add(caixa(2.32, 0.7, 8.4, 0x2f4a5e, 0, 2.2, 0)); }
  else { g.add(caixa(1.7, 0.7, 3.8, cor, 0, 0.65, 0)); g.add(caixa(1.5, 0.6, 2, cor, 0, 1.25, 0.2)); g.add(caixa(1.52, 0.42, 1.9, 0x2f4a5e, 0, 1.25, 0.2)); }
  for (const z of [-1.2, 1.2]) for (const s of [-0.85, 0.85]) { const r = cyl(0.34, 0.34, 0.2, 10, 0x222222); r.rotation.z = Math.PI / 2; r.position.set(s, 0.34, z); g.add(r); }
  return g;
}
export function arcos() { // Arcos da Lapa (antigo aqueduto)
  const g = new THREE.Group(), L = 60, branco = 0xf4f0e6;
  g.add(caixa(3, 1.2, L, branco, 0, 17.4, 0)); g.add(caixa(3, 0.6, L, branco, 0, 9.4, 0));
  for (let z = -L / 2 + 2; z <= L / 2 - 2; z += 4) { g.add(caixa(3, 9, 1.4, branco, 0, 4.5, z)); g.add(caixa(3, 7.4, 1.1, branco, 0, 13.4, z)); }
  return g;
}
export function bonde() { // bondinho de Santa Teresa
  const g = new THREE.Group(); g.add(caixa(2.2, 0.5, 6, 0x6b4a2a, 0, 0.6, 0)); g.add(caixa(2.3, 1.6, 6.2, 0xf2c230, 0, 1.7, 0)); g.add(caixa(2.32, 0.7, 5.6, 0x2f4a5e, 0, 2.0, 0)); g.add(caixa(2.4, 0.2, 6.4, 0xd9a21f, 0, 2.6, 0));
  g.add(caixa(0.06, 1.2, 0.06, 0x333333, 0, 3.3, 0)); return g;
}
export function estadio() { // Maracanã
  const g = new THREE.Group(), anel = new THREE.Mesh(GC("CylinderGeometry", 22, 20, 9, 32, 1, true), mat(0xf4f4f4, { side: THREE.DoubleSide })); anel.scale.z = 0.75; anel.position.y = 4.5; g.add(anel);
  const cob = new THREE.Mesh(GC("TorusGeometry", 21, 2, 4, 32), mat(0xd9dee2)); cob.rotation.x = Math.PI / 2; cob.scale.y = 0.75; cob.position.y = 9.2; g.add(cob);
  const cam = new THREE.Mesh(GC("CircleGeometry", 18, 24), mat(0x3fae49)); cam.rotation.x = -Math.PI / 2; cam.scale.y = 0.72; cam.position.y = 0.2; g.add(cam); return g;
}
export function palacio() { // Quinta da Boa Vista
  const g = new THREE.Group(); g.add(caixa(8, 7, 34, 0xf2e3c4, 0, 3.5, 0)); g.add(caixa(9, 10, 8, 0xf2e3c4, 0, 5, 0)); g.add(caixa(9.2, 0.6, 34.2, 0xffffff, 0, 7.2, 0));
  for (let z = -15; z <= 15; z += 2.5) g.add(caixa(0.06, 1.8, 1.1, 0x5f7f96, -4.04, 4.2, z)); return g;
}
export function palmeiraImperial() {
  const g = new THREE.Group(); { const _m = cyl(0.22, 0.32, 13, 7, 0xb9b2a4); _m.position.y = 6.5; g.add(_m); }
  for (let i = 0; i < 8; i++) { const f = new THREE.Mesh(G("folha-pi", () => { const c = GC("ConeGeometry", 0.3, 3, 3); c.rotateX(Math.PI / 2); c.translate(0, 0, 1.5); return c; }), mat(0x3f7f3a)); f.position.y = 13; f.rotation.set(0.5, i / 8 * 6.28, 0); g.add(f); }
  return g;
}
export function guardaSol() { const g = new THREE.Group(), c = [0xe8302a, 0xffd23f, 0x1f8fe0, 0xff8a1f, 0x3fae49][Math.floor(Math.random() * 5)]; { const _m = cyl(0.05, 0.05, 2.4, 5, 0xffffff); _m.position.y = 1.2; g.add(_m); } const t = new THREE.Mesh(GC("ConeGeometry", 1.4, 0.6, 8), mat(c)); t.position.y = 2.5; g.add(t); return g; }
export function viaduto() { // viaduto passando por cima dos trilhos (Madureira)
  const g = new THREE.Group(); g.add(caixa(60, 0.8, 7, 0xb9b2a4, 0, 7.2, 0)); g.add(caixa(60, 0.5, 0.3, 0xe0d9cc, 0, 7.9, 3.4)); g.add(caixa(60, 0.5, 0.3, 0xe0d9cc, 0, 7.9, -3.4));
  for (const x of [-22, -8.5, 8.5, 22]) g.add(caixa(1.4, 7, 4, 0xa9a294, x, 3.5, 0)); return g;
}
export function casario(n = 5) { // casas coloridas geminadas (Santa Teresa, Pelourinho, Olinda)
  const g = new THREE.Group(), cores = [0xf2c230, 0x1f8fe0, 0xe8302a, 0x3fae49, 0xf2a7c3, 0xff8a1f, 0x8a6bbf, 0xf4f0e6];
  for (let i = 0; i < n; i++) { const h = 5 + Math.random() * 2.5, c = cores[Math.floor(Math.random() * cores.length)]; g.add(caixa(4, h, 3.2, c, 0, h / 2, i * 3.3)); g.add(caixa(4.1, 0.3, 3.3, 0xffffff, 0, h, i * 3.3)); for (const y of [1.6, 3.8]) for (const z of [-0.8, 0.8]) g.add(caixa(0.05, 1.1, 0.7, 0x2f4a5e, -2.03, y, i * 3.3 + z)); }
  return g;
}
export function igrejaBarroca() { // Minas Gerais (Ouro Preto) e igrejas coloniais
  const g = new THREE.Group(), b = 0xf7f3e8, o = 0xd9a21f; g.add(caixa(7, 7, 9, b, 0, 3.5, 0)); g.add(caixa(7.2, 0.5, 9.2, o, 0, 7.1, 0));
  const fr = caixa(4, 3, 0.4, b, 0, 8.4, 4.4); g.add(fr);
  for (const x of [-3.1, 3.1]) { g.add(caixa(2, 12, 2, b, x, 6, 4.2)); g.add(caixa(2.1, 0.4, 2.1, o, x, 12, 4.2)); const d = new THREE.Mesh(GC("SphereGeometry", 1, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x5a6f86)); d.position.set(x, 12.2, 4.2); g.add(d); }
  g.add(caixa(1.6, 2.6, 0.06, 0x6b4a2a, 0, 1.3, 4.53)); return g;
}
export function congresso() { // Brasília: Congresso Nacional
  const g = new THREE.Group(), b = 0xf4f4f4; g.add(caixa(40, 2.2, 14, b, 0, 1.1, 0));
  for (const x of [-1.6, 1.6]) g.add(caixa(2.4, 26, 4, b, x, 13, -4)); g.add(caixa(5.6, 1.2, 4, b, 0, 18, -4));
  const cuia = new THREE.Mesh(GC("SphereGeometry", 7, 16, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat(b, { side: THREE.DoubleSide })); cuia.position.set(-11, 6.8, 2); g.add(cuia);
  const cup = new THREE.Mesh(GC("SphereGeometry", 5, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(b)); cup.position.set(11, 2.2, 2); g.add(cup); return g;
}
export function elevador() { // Salvador: Elevador Lacerda
  const g = new THREE.Group(), b = 0xf2ead6; g.add(caixa(5, 30, 5, b, 0, 15, 0)); g.add(caixa(5.4, 6, 5.4, b, 0, 33, 0)); g.add(caixa(14, 3, 4, b, 9, 31, 0)); g.add(caixa(10, 34, 12, 0x7f9a5a, 20, 17, 0));
  for (let y = 4; y < 28; y += 4) g.add(caixa(5.05, 1.2, 0.8, 0x5f7f96, 0, y, 2.51)); return g;
}
export function ponte() { // ponte pênsil (Florianópolis) / pontes do Recife
  const g = new THREE.Group(), cor = 0xc9cfd4; g.add(caixa(3, 1, 90, cor, 0, 9, 0));
  for (const z of [-25, 25]) for (const s of [-1.3, 1.3]) g.add(caixa(0.8, 30, 0.8, cor, s, 15, z));
  for (const s of [-1.3, 1.3]) { for (let i = 0; i <= 18; i++) { const z = -45 + i * 5, y = 10 + Math.pow((Math.abs(z) - 25) / 20, 2) * 19 * (Math.abs(z) > 25 ? 0.9 : 1); if (Math.abs(z) <= 25) { const yy = 10 + Math.pow(z / 25, 2) * 19; g.add(caixa(0.12, 0.12, 5.1, 0x9aa3ab, s, yy, z)); g.add(caixa(0.05, yy - 9.5, 0.05, 0x9aa3ab, s, 9.5 + (yy - 9.5) / 2, z)); } } }
  return g;
}
export function duna(cor = 0xf2e2b8) { const d = new THREE.Mesh(GC("SphereGeometry", 1, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat(cor)); d.scale.set(8 + Math.random() * 10, 2 + Math.random() * 4, 6 + Math.random() * 8); return d; }
export function lagoa() { const l = new THREE.Mesh(GC("CircleGeometry", 1, 16), mat(0x3fb7e0)); l.rotation.x = -Math.PI / 2; l.position.y = 0.08; l.scale.set(4 + Math.random() * 4, 3 + Math.random() * 3, 1); return l; }
export function verOPeso() { // Belém: mercado Ver-o-Peso
  const g = new THREE.Group(); g.add(caixa(10, 6, 22, 0x6f8fa6, 0, 3, 0)); g.add(caixa(10.4, 0.5, 22.4, 0xdfe6ea, 0, 6.2, 0));
  for (const x of [-4.4, 4.4]) for (const z of [-10, 10]) { g.add(caixa(1.6, 4, 1.6, 0x6f8fa6, x, 8, z)); const t = new THREE.Mesh(GC("ConeGeometry", 1.3, 2.4, 4), mat(0x4a5a63)); t.rotation.y = Math.PI / 4; t.position.set(x, 11.2, z); g.add(t); }
  return g;
}
export function teatroAmazonas() { // Manaus
  const g = new THREE.Group(); g.add(caixa(12, 8, 18, 0xf2b8b0, 0, 4, 0)); g.add(caixa(12.4, 0.6, 18.4, 0xffffff, 0, 8.1, 0));
  const d = new THREE.Mesh(GC("SphereGeometry", 4.6, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x2f9e57)); d.position.set(0, 8.4, 3); g.add(d);
  const f = new THREE.Mesh(GC("TorusGeometry", 4.1, 0.35, 6, 20), mat(0xf2c230)); f.rotation.x = Math.PI / 2; f.position.set(0, 9.6, 3); g.add(f);
  const f2 = new THREE.Mesh(GC("TorusGeometry", 2.8, 0.35, 6, 20), mat(0x1f6fd0)); f2.rotation.x = Math.PI / 2; f2.position.set(0, 11.6, 3); g.add(f2); return g;
}
export function tuiuiu() { // ave símbolo do Pantanal
  const g = new THREE.Group(); const corpo = new THREE.Mesh(GC("SphereGeometry", 0.5, 8, 6), mat(0xf4f4f4)); corpo.scale.set(0.8, 0.8, 1.3); corpo.position.y = 1.4; g.add(corpo);
  g.add(caixa(0.16, 0.8, 0.16, 0x1d1d1d, 0, 2.0, 0.45)); g.add(caixa(0.2, 0.2, 0.2, 0xd6302a, 0, 1.75, 0.45)); g.add(caixa(0.3, 0.3, 0.3, 0x1d1d1d, 0, 2.45, 0.5)); g.add(caixa(0.1, 0.1, 0.8, 0x1d1d1d, 0, 2.4, 0.95));
  for (const s of [-0.15, 0.15]) g.add(caixa(0.06, 1.1, 0.06, 0x2b2b2b, s, 0.55, 0)); g.scale.setScalar(1.6); return g;
}
export function cataratas() { // Foz do Iguaçu: várias quedas lado a lado
  const g = new THREE.Group(); for (let i = 0; i < 4; i++) { const c = cachoeira(); c.position.set(i * 13.5 - 20, 0, (i % 2) * 3); c.scale.set(1, 1.2, 1); g.add(c); } return g;
}
export function arvoreFase(tipo) {
  const g = new THREE.Group(), s = 0.8 + Math.random() * 0.7;
  if (tipo === "araucaria") { { const _m = cyl(0.18, 0.3, 9, 6, 0x6b4a2a); _m.position.y = 4.5; g.add(_m); } for (let i = 0; i < 2; i++) { const c = new THREE.Mesh(G("arau", () => GC("CylinderGeometry", 3.2, 2.4, 0.7, 8)), mat(0x2f5f34)); c.position.y = 9 - i * 1.1; c.scale.setScalar(1 - i * 0.25 + 0.25 * i * 0); g.add(c); } }
  else if (tipo === "cerrado") { const t = cyl(0.14, 0.2, 2.6, 5, 0x5a3e26); t.rotation.z = 0.35; t.position.set(0.3, 1.2, 0); g.add(t); const c = new THREE.Mesh(G("copa", () => GC("IcosahedronGeometry", 1, 0)), mat(Math.random() < 0.25 ? 0xf6c419 : 0x7f9a4a)); c.scale.set(1.6, 0.7, 1.3); c.position.set(0.7, 2.6, 0); g.add(c); }
  else if (tipo === "buriti") { { const _m = cyl(0.25, 0.3, 7, 6, 0x7a6a55); _m.position.y = 3.5; g.add(_m); } for (let i = 0; i < 9; i++) { const f = new THREE.Mesh(G("folha-bu", () => { const c = GC("ConeGeometry", 0.8, 2.4, 3); c.rotateX(Math.PI / 2); c.translate(0, 0, 1.2); return c; }), mat(0x5a8f3a)); f.position.y = 7; f.rotation.set(-0.1 + Math.random() * 0.4, i / 9 * 6.28, 0); g.add(f); } }
  else if (tipo === "floresta") { { const _m = cyl(0.3, 0.45, 8, 6, 0x5a3e26); _m.position.y = 4; g.add(_m); } for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(G("copa", () => GC("IcosahedronGeometry", 1, 0)), mat([0x1f5f2a, 0x2f6b34, 0x245a2a][i % 3])); b.scale.setScalar(2.2 + Math.random()); b.position.set((Math.random() - 0.5) * 3, 8 + Math.random() * 1.5, (Math.random() - 0.5) * 3); g.add(b); } }
  else if (tipo === "campo") { const c = new THREE.Mesh(G("copa", () => GC("IcosahedronGeometry", 1, 0)), mat(0x7fae4e)); c.scale.set(1.2, 0.5, 1.2); c.position.y = 0.3; g.add(c); }
  else return arvore(tipo);
  g.scale.setScalar(s); g.rotation.y = Math.random() * 6.28; return g;
}
export function enxaimel() { // Santa Catarina (Blumenau)
  const g = casa(); g.children[0].material = mat(0xf7f3e8); for (let i = -1; i <= 1; i++) g.add(caixa(0.12, 2.8, 0.05, 0x5a3e26, i * 1.1, 1.4, 1.62)); g.add(caixa(3.6, 0.12, 0.05, 0x5a3e26, 0, 1.6, 1.62)); return g;
}
// marcos de cada fase (sem colisão; ao lado dos trilhos)

// ---------------- elementos locais de Cachoeiras de Macacu ----------------
export function barracaGoiaba() { // barraquinha de beira de estrada vendendo goiaba (Papucaia)
  const g = new THREE.Group();
  for (const [x, z] of [[-1.1, -0.7], [1.1, -0.7], [-1.1, 0.7], [1.1, 0.7]]) g.add(caixa(0.12, 2.2, 0.12, 0x8a5a34, x, 1.1, z));
  const lona = new THREE.Mesh(GC("ConeGeometry", 1.75, 0.6, 4), mat(0x3fae49)); lona.rotation.y = Math.PI / 4; lona.position.y = 2.45; lona.scale.set(1.15, 1, 0.85); g.add(lona);
  g.add(caixa(2.3, 0.12, 1.2, 0xc8935a, 0, 0.95, 0));
  for (let i = 0; i < 4; i++) { g.add(caixa(0.48, 0.3, 0.42, 0xb07a43, -0.8 + i * 0.53, 1.16, 0.1)); for (let k = 0; k < 3; k++) { const f = new THREE.Mesh(GC("IcosahedronGeometry", 0.11, 0), mat(k % 2 ? 0x9fcf3a : 0x7fbf2a)); f.position.set(-0.92 + i * 0.53 + k * 0.12, 1.36, 0.1); g.add(f); } }
  const p = texto3d("GOIABA", 1.8, 0.45, "#ffd23f", "#3a2616"); p.position.set(0, 1.85, 0.72); g.add(p);
  return g;
}
export function festaGoiaba() { // portal da Festa da Goiaba (Papucaia), ao lado dos trilhos
  const g = new THREE.Group();
  for (const x of [-3, 3]) { g.add(caixa(0.5, 5, 0.5, 0x3fae49, x, 2.5, 0)); const b = new THREE.Mesh(GC("IcosahedronGeometry", 0.55, 0), mat(0x9fcf3a)); b.position.set(x, 5.4, 0); g.add(b); }
  g.add(caixa(7, 1.4, 0.3, 0xff8a1f, 0, 4.4, 0));
  const p = texto3d("FESTA DA GOIABA", 6.4, 1.1, "#ff8a1f", "#ffffff"); p.position.set(0, 4.4, 0.17); g.add(p);
  for (let i = 0; i < 9; i++) { const f = caixa(0.5, 0.4, 0.04, [0xe8302a, 0xffd23f, 0x1f8fe0, 0x3fae49][i % 4], -3 + i * 0.75, 3.45, 0.1); f.rotation.z = Math.PI / 4; g.add(f); }
  return g;
}
export function coreto() { // coreto de praça (sede)
  const g = new THREE.Group(); const base = new THREE.Mesh(GC("CylinderGeometry", 2.6, 2.8, 0.6, 8), mat(0xe9e2d0)); base.position.y = 0.3; g.add(base);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; g.add(caixa(0.16, 2.4, 0.16, 0xffffff, Math.cos(a) * 2.2, 1.8, Math.sin(a) * 2.2)); }
  const t = new THREE.Mesh(GC("ConeGeometry", 3, 1.6, 8), mat(0x2f8f6a)); t.position.y = 3.8; g.add(t);
  return g;
}
export const MARCOS = { festaGoiaba, coreto,  arcos, bonde, estadio, palacio, viaduto, casario, igrejaBarroca, congresso, elevador, ponte, verOPeso, teatroAmazonas, cataratas, galpao, igreja: () => igreja(), estacao: n => estacao(n) };
// serra de fundo por tipo de relevo
export function serraFase(cor, relevo = "serra", extras = []) {
  const g = new THREE.Group(), c = new THREE.Color(cor);
  const alt = { serra: 60, proxima: 95, morros: 34, plano: 10, chapada: 40, dunas: 18, colinas: 16 }[relevo] ?? 60;
  for (let k = 0; k < 2; k++) {
    const pts = [], n = relevo === "chapada" ? 10 : 26, R = 260 + k * 60;
    for (let i = 0; i <= n; i++) { let y = alt * (0.35 + Math.random() * 0.65) * (1 - k * 0.3); if (relevo === "chapada") y = alt * (Math.random() < 0.6 ? 1 : 0.25) * (1 - k * 0.3); if (relevo === "dunas" || relevo === "colinas") y = alt * (0.5 + 0.5 * Math.sin(i * 1.3 + k)) + 3; pts.push(new THREE.Vector2(-R + i * (2 * R / n), Math.max(3, y))); }
    const s = new THREE.Shape(); s.moveTo(-R, -10); if (relevo === "chapada") { for (let i = 0; i < pts.length; i++) { s.lineTo(pts[i].x, pts[i].y); if (i < pts.length - 1) s.lineTo(pts[i + 1].x - 4, pts[i].y); } } else for (const p of pts) s.lineTo(p.x, p.y); s.lineTo(R, -10);
    const m = new THREE.Mesh(new THREE.ShapeGeometry(s), MB(c.clone().lerp(new THREE.Color(0xdfeef2), 0.25 + k * 0.3)));
    m.position.set(0, -2, (relevo === "proxima" ? -220 : -300) - k * 40); g.add(m);
  }
  const sm = (geo, cor, x, y, z, sx = 1, sy = 1, sz = 1) => { const m = new THREE.Mesh(geo, MB(cor)); m.position.set(x, y, z); m.scale.set(sx, sy, sz); g.add(m); return m; };
  if (extras.includes("rio")) { // Pão de Açúcar e Corcovado com o Cristo
    sm(GC("SphereGeometry", 30, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0x4d6e62, 90, -2, -290, 0.8, 1.8, 0.6);
    sm(GC("ConeGeometry", 34, 80, 7), 0x557a6a, -60, 30, -295);
    const cr = new THREE.Group(); cr.add(caixa(1.6, 9, 1.4, 0xf2f2f2, 0, 0, 0)); cr.add(caixa(9, 1.4, 1.2, 0xf2f2f2, 0, 2.4, 0)); cr.children.forEach(m => m.material = MB(0xf2f2f2)); cr.position.set(-60, 74, -294); g.add(cr);
  }
  if (extras.includes("doisIrmaos")) { sm(GC("SphereGeometry", 24, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0x4f7466, -120, -2, -270, 0.7, 2.2, 0.6); sm(GC("SphereGeometry", 20, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0x557a6a, -80, -2, -275, 0.7, 2.0, 0.6); }
  if (extras.includes("paoPerto")) { sm(GC("SphereGeometry", 30, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), 0x4d6e62, -70, -2, -160, 0.7, 2.4, 0.6); sm(GC("SphereGeometry", 22, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0x557a6a, -30, -2, -175, 0.7, 1.4, 0.6); }
  if (extras.includes("soarinho")) { sm(GC("SphereGeometry", 40, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0x587f62, 120, -2, -270, 1.5, 1.05, 0.6); sm(GC("SphereGeometry", 26, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0x4f7660, 165, -2, -262, 1.2, 1.25, 0.6); }
  return g;
}
// pedaço da pista com variações de cada fase
export function blocoFase(T) {
  const g = new THREE.Group(), L = 20;
  const leito = new THREE.Mesh(GC("BoxGeometry", FAIXA * 3 + 1.4, 0.3, L), mat(T.leito)); leito.position.set(0, -0.15, -L / 2); g.add(leito);
  if (!_dorm) { const b = GC("BoxGeometry", 1.9, 0.12, 0.38), l = []; for (const x of FAIXAS) for (let i = 0; i < 10; i++) l.push([b, x, 0.04, -i * 2 - 1]); _dorm = mesclar(l); }
  g.add(new THREE.Mesh(_dorm, mat(T.dormente || 0x5d3f26)));
  for (const x of FAIXAS) for (const s of [-0.62, 0.62]) g.add(caixa(0.12, 0.14, L, 0x8d969c, x + s, 0.14, -L / 2));
  const lado = s => s < 0 ? (T.esq || (T.rio ? T.chao2 : T.chao)) : (T.dir || T.chao);
  for (const s of [-1, 1]) { const c = new THREE.Mesh(GC("BoxGeometry", 40, 0.2, L), mat(lado(s))); c.position.set(s * (FAIXA * 1.5 + 0.7 + 20), -0.25, -L / 2); g.add(c); }
  if (T.rio) { const rio = new THREE.Mesh(GC("BoxGeometry", 9, 0.1, L), aguaMat()); rio.position.set(-13, -0.18, -L / 2); g.add(rio); }
  if (T.mar) { const mar = new THREE.Mesh(GC("BoxGeometry", 60, 0.1, L), aguaMat()); mar.position.set(-46, -0.16, -L / 2); g.add(mar); const ar = new THREE.Mesh(GC("BoxGeometry", 10, 0.12, L), mat(0xf2e2b8)); ar.position.set(-11, -0.14, -L / 2); g.add(ar); }
  if (T.alagado) for (const s of [-1, 1]) { const a = new THREE.Mesh(GC("BoxGeometry", 30, 0.1, L), aguaMat()); a.position.set(s * 21, -0.14, -L / 2); g.add(a); }
  if (T.calcadao) { const cal = new THREE.Mesh(GC("PlaneGeometry", 6, L), calcadaoMat()); cal.rotation.x = -Math.PI / 2; cal.position.set(T.mar ? -8.2 : 7.8, -0.07, -L / 2); g.add(cal); }
  if (T.estrada) { g.add(caixa(9, 0.1, L, 0x3d4247, 10.5, -0.1, -L / 2)); for (let z = 2; z < L; z += 5) g.add(caixa(0.2, 0.02, 2.4, 0xf2f2f2, 10.5, -0.03, -z)); g.add(caixa(0.3, 0.3, L, 0xd9dee2, 5.9, 0.0, -L / 2)); }
  return g;
}
