// ===== MUTIRÃO MACACU · MODELOS DE VOXEL (bichos, personagens e objetos no estilo de blocos) =====
// Cada parte é uma grade de "pixels" de 1/16 de bloco preenchida com caixas coloridas. As faces escondidas
// são removidas, cada voxel ganha uma leve variação de cor (textura) e as faces recebem o mesmo sombreamento
// dos blocos do mundo. Partes separadas (pernas, cabeça, cauda, braços) podem ser animadas.
import { THREE } from "./motor.js";

const PX = 1 / 16;
const SOMBRA = [0.8, 0.8, 1, 0.55, 0.68, 0.68];
const FACES = [
  [1, 0, 0, [[1, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1]]], [-1, 0, 0, [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]]],
  [0, 1, 0, [[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]]], [0, -1, 0, [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]]],
  [0, 0, 1, [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]]], [0, 0, -1, [[1, 0, 0], [0, 0, 0], [0, 1, 0], [1, 1, 0]]],
];
const corRGB = c => { const n = typeof c === "number" ? c : parseInt(String(c).replace("#", ""), 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };
function hash3(x, y, z, s) { let n = x * 374761393 + y * 668265263 + z * 2147483647 + s * 1274126177; n = (n ^ (n >>> 13)) * 1274126177; return ((n ^ (n >>> 16)) >>> 0) / 4294967296; }

// caixas: [x0, y0, z0, x1, y1, z1, cor | (x,y,z) => cor | null]  (coordenadas em pixels, x1 exclusivo)
export function malhaVoxel(caixas, op = {}) {
  const vox = new Map(); let mnx = 1e9, mny = 1e9, mnz = 1e9, mxx = -1e9, mxy = -1e9, mxz = -1e9;
  for (const [x0, y0, z0, x1, y1, z1, cor] of caixas) for (let x = x0; x < x1; x++) for (let y = y0; y < y1; y++) for (let z = z0; z < z1; z++) {
    let c = cor; for (let q = 0; q < 4 && typeof c === "function"; q++) c = c(x, y, z, x - x0, y - y0, z - z0);
    const k = x + "," + y + "," + z; if (c == null) { vox.delete(k); continue; } vox.set(k, c);
    mnx = Math.min(mnx, x); mny = Math.min(mny, y); mnz = Math.min(mnz, z); mxx = Math.max(mxx, x); mxy = Math.max(mxy, y); mxz = Math.max(mxz, z);
  }
  const pos = [], col = [], idx = [], ruido = op.ruido ?? 0.07, s = op.px ?? PX, sem = op.semente ?? 7, cache = new Map();
  for (const [k, c] of vox) {
    const [x, y, z] = k.split(",").map(Number);
    let rgb = cache.get(c); if (!rgb) { rgb = corRGB(c); cache.set(c, rgb); }
    const v = 1 + (hash3(x, y, z, sem) - 0.5) * 2 * ruido;
    for (let f = 0; f < 6; f++) {
      const [dx, dy, dz, cs] = FACES[f]; if (vox.has((x + dx) + "," + (y + dy) + "," + (z + dz))) continue;
      const b = pos.length / 3, l = SOMBRA[f] * v;
      for (const [a, bb, cc] of cs) { pos.push((x + a) * s, (y + bb) * s, (z + cc) * s); col.push(Math.min(1, rgb[0] * l) ** 2.2, Math.min(1, rgb[1] * l) ** 2.2, Math.min(1, rgb[2] * l) ** 2.2); }
      idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx);
  g.computeVertexNormals(); g.computeBoundingSphere();
  return g;
}
const MAT = { normal: null, brilho: null };
export function materialVoxel(brilho = false) {
  if (brilho) return MAT.brilho || (MAT.brilho = new THREE.MeshBasicMaterial({ vertexColors: true }));
  return MAT.normal || (MAT.normal = new THREE.MeshLambertMaterial({ vertexColors: true }));
}
// uma parte do modelo: caixas em pixels, com o pivô (em pixels) onde ela gira
export function parte(caixas, pivo = [0, 0, 0], op = {}) {
  const geo = malhaVoxel(caixas, op); geo.translate(-pivo[0] * PX, -pivo[1] * PX, -pivo[2] * PX);
  const m = new THREE.Mesh(geo, op.mat || materialVoxel(op.brilho)); m.position.set(pivo[0] * PX, pivo[1] * PX, pivo[2] * PX);
  if (op.nome) m.name = op.nome; return m;
}
// modelo com várias partes; centraliza no eixo x/z pelo tamanho informado (em pixels)
export function modelo(partes, larg = 0, comp = 0, escala = 1) {
  const g = new THREE.Group(), dentro = new THREE.Group(); dentro.position.set(-larg / 2 * PX, 0, -comp / 2 * PX);
  for (const [nome, p] of Object.entries(partes)) { if (!p) continue; p.name = p.name || nome; dentro.add(p); }
  g.add(dentro); g.scale.setScalar(escala); g.userData.P = Object.fromEntries(dentro.children.map(c => [c.name, c])); return g;
}
// padrões de cor úteis
export const pad = {
  manchas: (base, mancha, prob = 0.22, sem = 3) => (x, y, z) => hash3(x >> 1, y >> 1, z >> 1, sem) < prob ? mancha : base,
  listras: (a, b, passo = 2) => (x, y) => Math.floor(y / passo) % 2 ? a : b,
  barriga: (base, barriga, ate = 2) => (x, y, z, lx, ly) => ly < ate ? barriga : base,
  ruido: (a, b, prob = 0.5, sem = 5) => (x, y, z) => hash3(x, y, z, sem) < prob ? a : b,
};
export { PX };
