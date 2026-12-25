// ===== MUTIRÃO MACACU · PERSONAGEM PERSONALIZÁVEL =====
// Personagem genérico, para cada criança se montar: tom de pele, cabelo, roupa e chapéu.
import { THREE } from "./motor.js";

export const OPC = {
  pele: ["#f6d7c3", "#e8b896", "#d29a6c", "#b5764a", "#8d5a36", "#6b4128", "#4a2c1b"],
  cabelo: ["curto", "raspado", "cacheado", "black", "longo", "trancas", "coque", "rabo"],
  nomesCabelo: { curto: "Curto", raspado: "Raspado", cacheado: "Cacheado", black: "Black power", longo: "Longo", trancas: "Tranças", coque: "Coque", rabo: "Rabo de cavalo" },
  corCabelo: ["#1d1510", "#3b2414", "#6b4423", "#a8743f", "#d9b26a", "#8a3a2a", "#7a7a7a"],
  camisa: ["#e8562f", "#2f7fc4", "#3f9a54", "#f0c23b", "#8e4fb8", "#e84f8a", "#f4f1ea", "#2b2f36", "#14a3a3"],
  baixo: ["calca", "bermuda", "saia"], nomesBaixo: { calca: "Calça", bermuda: "Bermuda", saia: "Saia" },
  corBaixo: ["#2e4a7a", "#3b3b44", "#6b4a2f", "#8a9aa8", "#7a2f3f", "#2f6a4a", "#d9c08a"],
  chapeu: ["nenhum", "bone", "palha", "lenco"], nomesChapeu: { nenhum: "Nenhum", bone: "Boné", palha: "Chapéu de palha", lenco: "Lenço" },
  corChapeu: ["#e04b3c", "#2f7fc4", "#f0c23b", "#3f9a54", "#f4f1ea", "#2b2f36"],
  // roupas e acessórios extras
  estilo: ["lisa", "listrada", "longa", "regata", "colete"], nomesEstilo: { lisa: "Camiseta", listrada: "Listrada", longa: "Manga longa", regata: "Regata", colete: "Com colete" },
  estampa: ["nenhuma", "folha", "sol", "onda", "estrela", "coracao"], nomesEstampa: { nenhuma: "Nenhuma", folha: "Folha", sol: "Sol", onda: "Onda", estrela: "Estrela", coracao: "Coração" },
  corDetalhe: ["#f4f1ea", "#2b2f36", "#f0c23b", "#e8562f", "#2f7fc4", "#3f9a54", "#e84f8a"],
  oculos: ["nenhum", "grau", "escuros"], nomesOculos: { nenhum: "Sem óculos", grau: "Óculos", escuros: "Óculos escuros" },
  corTenis: ["#ffffff", "#2b2f36", "#e04b3c", "#2f7fc4", "#f0c23b", "#3f9a54", "#e84f8a"],
  mochila: ["nenhuma", "mochila", "bolsa"], nomesMochila: { nenhuma: "Sem mochila", mochila: "Mochila", bolsa: "Bolsa de lado" },
  corMochila: ["#e04b3c", "#2f7fc4", "#f0c23b", "#3f9a54", "#8e4fb8", "#6b4a2f"],
};
export function avatarPadrao() {
  const r = a => a[Math.floor(Math.random() * a.length)];
  return { pele: r(OPC.pele), cabelo: r(OPC.cabelo), corCabelo: r(OPC.corCabelo), camisa: r(OPC.camisa), baixo: r(OPC.baixo), corBaixo: r(OPC.corBaixo), chapeu: "nenhum", corChapeu: OPC.corChapeu[0],
    estilo: Math.random() < 0.6 ? "lisa" : r(OPC.estilo), estampa: Math.random() < 0.5 ? "nenhuma" : r(OPC.estampa), corDetalhe: r(OPC.corDetalhe), oculos: "nenhum", corTenis: r(OPC.corTenis), mochila: "nenhuma", corMochila: r(OPC.corMochila) };
}
const lam = c => new THREE.MeshLambertMaterial({ color: c });
function bx(w, h, d, c, x, y, z) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), Array.isArray(c) ? c : lam(c)); m.position.set(x, y, z); return m; }
// rosto desenhado (olhos grandes, bochechas e sorriso)
function rosto(pele, cabelo, estilo) {
  const c = document.createElement("canvas"); c.width = c.height = 16; const x = c.getContext("2d");
  x.fillStyle = pele; x.fillRect(0, 0, 16, 16);
  x.fillStyle = cabelo; x.fillRect(0, 0, 16, estilo === "raspado" ? 2 : 4); if (estilo !== "raspado") { x.fillRect(0, 4, 2, 2); x.fillRect(14, 4, 2, 2); }
  x.fillStyle = "#ffffff"; x.fillRect(3, 7, 3, 3); x.fillRect(10, 7, 3, 3);
  x.fillStyle = "#2b2420"; x.fillRect(4, 7, 2, 3); x.fillRect(11, 7, 2, 3);
  x.fillStyle = "#ffffff"; x.fillRect(4, 7, 1, 1); x.fillRect(11, 7, 1, 1);
  x.fillStyle = "rgba(255,110,130,.55)"; x.fillRect(2, 11, 2, 1); x.fillRect(12, 11, 2, 1);
  x.fillStyle = "#8a3a2a"; x.fillRect(7, 12, 2, 1); x.fillRect(6, 11, 1, 1); x.fillRect(9, 11, 1, 1);
  const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t;
}
// Altura total ≈ 1,75 bloco: cabeção fofo (estilo blocos), corpo e membros que balançam.
export function montarAvatar(a) {
  const g = new THREE.Group(), P = {}, pele = a.pele, roupa = a.camisa, cc = a.corCabelo;
  const perna = lado => { const p = new THREE.Group(); p.position.set(lado * 0.13, 0.62, 0); const curta = a.baixo !== "calca";
    p.add(bx(0.24, curta ? 0.28 : 0.56, 0.26, a.corBaixo, 0, curta ? -0.14 : -0.28, 0)); if (curta) p.add(bx(0.22, 0.24, 0.24, pele, 0, -0.42, 0));
    p.add(bx(0.25, 0.1, 0.3, a.corTenis || "#ffffff", 0, -0.57, 0.02)); return p; };
  P.pe = perna(-1); P.pd = perna(1); g.add(P.pe, P.pd);
  if (a.baixo === "saia") g.add(bx(0.56, 0.26, 0.36, a.corBaixo, 0, 0.56, 0));
  g.add(bx(0.52, 0.56, 0.3, roupa, 0, 0.9, 0));
  g.add(bx(0.53, 0.08, 0.31, a.baixo === "saia" ? roupa : a.corBaixo, 0, 0.64, 0));
  const est = a.estilo || "lisa";
  const braco = lado => { const b = new THREE.Group(); b.position.set(lado * 0.36, 1.14, 0); b.add(bx(0.2, 0.22, 0.24, est === "regata" ? pele : roupa, 0, -0.1, 0)); b.add(bx(0.18, 0.34, 0.22, est === "longa" ? roupa : pele, 0, -0.38, 0)); if (est === "longa") b.add(bx(0.19, 0.08, 0.23, pele, 0, -0.52, 0)); return b; };
  P.be = braco(-1); P.bd = braco(1); g.add(P.be, P.bd);
  const cab = new THREE.Group(); cab.position.y = 1.2; g.add(cab); P.cab = cab;
  const S = 0.56, mp = lam(pele), mf = new THREE.MeshLambertMaterial({ map: rosto(pele, cc, a.cabelo) });
  cab.add(bx(S, S, S, [mp, mp, mp, mp, mf, mp], 0, S / 2, 0));
  const cap = (w, h, d, x, y, z, c = cc) => cab.add(bx(w, h, d, c, x, y, z));
  const st = a.cabelo;
  if (st !== "raspado") cap(S + 0.04, 0.14, S + 0.04, 0, S - 0.02, 0);
  if (st === "raspado") cap(S + 0.02, 0.06, S + 0.02, 0, S, 0);
  if (st === "curto" || st === "cacheado" || st === "black" || st === "coque" || st === "rabo" || st === "trancas" || st === "longo") cap(S + 0.04, S * 0.55, 0.08, 0, S * 0.7, -S / 2 - 0.02);
  if (st === "cacheado") for (let i = 0; i < 8; i++) cap(0.13, 0.13, 0.13, Math.cos(i / 8 * 6.28) * 0.3, S + 0.05, Math.sin(i / 8 * 6.28) * 0.3);
  if (st === "black") cap(S + 0.22, 0.34, S + 0.2, 0, S + 0.1, -0.03);
  if (st === "longo") { cap(S + 0.06, 0.5, 0.1, 0, 0.12, -S / 2 - 0.04); cap(0.08, 0.36, 0.2, -S / 2 - 0.03, 0.26, -0.12); cap(0.08, 0.36, 0.2, S / 2 + 0.03, 0.26, -0.12); }
  if (st === "trancas") for (const l of [-1, 1]) for (let i = 0; i < 3; i++) cap(0.11, 0.11, 0.11, l * 0.3, 0.2 - i * 0.12, -0.1);
  if (st === "coque") cap(0.2, 0.18, 0.2, 0, S + 0.16, -0.1);
  if (st === "rabo") cap(0.12, 0.36, 0.12, 0, 0.18, -S / 2 - 0.1);
  if (a.chapeu === "bone") { cap(S + 0.06, 0.14, S + 0.06, 0, S + 0.06, 0, a.corChapeu); cap(S * 0.9, 0.04, 0.22, 0, S, S / 2 + 0.1, a.corChapeu); }
  else if (a.chapeu === "palha") { cap(0.96, 0.05, 0.96, 0, S + 0.04, 0, "#ecd07a"); cap(S * 0.8, 0.2, S * 0.8, 0, S + 0.16, 0, "#ecd07a"); cap(S * 0.82, 0.05, S * 0.82, 0, S + 0.09, 0, "#d85a4a"); }
  else if (a.chapeu === "lenco") cap(S + 0.06, 0.16, S + 0.06, 0, S + 0.02, 0, a.corChapeu);
  // óculos (armação fininha na frente do rosto) e camisa listrada, para personagens especiais
  if (a.oculos === "escuros") { const z = S / 2 + 0.015, y = S * 0.48; for (const l of [-1, 1]) cab.add(bx(0.17, 0.12, 0.02, "#1d1d22", l * 0.13, y, z)); cab.add(bx(0.48, 0.03, 0.02, "#1d1d22", 0, y + 0.05, z)); }
  else if (a.oculos && a.oculos !== "nenhum") { const f = a.corOculos || "#3a3a40", z = S / 2 + 0.015, y = S * 0.47; for (const l of [-1, 1]) { const x = l * 0.13; cab.add(bx(0.17, 0.025, 0.02, f, x, y + 0.08, z)); cab.add(bx(0.17, 0.025, 0.02, f, x, y - 0.06, z)); cab.add(bx(0.025, 0.16, 0.02, f, x - 0.08, y + 0.01, z)); cab.add(bx(0.025, 0.16, 0.02, f, x + 0.08, y + 0.01, z)); } cab.add(bx(0.06, 0.02, 0.02, f, 0, y + 0.05, z)); }
  const det = a.corDetalhe || "#f4f1ea";
  if (a.listras || est === "listrada") for (let i = 0; i < 4; i++) g.add(bx(0.535, 0.045, 0.31, a.listras || det, 0, 0.74 + i * 0.12, 0));
  if (est === "colete") { g.add(bx(0.18, 0.5, 0.32, det, -0.17, 0.92, 0)); g.add(bx(0.18, 0.5, 0.32, det, 0.17, 0.92, 0)); g.add(bx(0.54, 0.5, 0.06, det, 0, 0.92, -0.14)); }
  // estampa na frente da camisa (pixel art em blocos pequenos)
  const ES = { folha: [[0, 2], [-1, 1], [0, 1], [1, 1], [-1, 0], [0, 0], [1, 0], [0, -1]], sol: [[0, 0], [-1, 0], [1, 0], [0, 1], [0, -1], [-2, 0], [2, 0], [0, 2], [0, -2]], onda: [[-2, 0], [-1, 1], [0, 0], [1, -1], [2, 0]],
    estrela: [[0, 2], [0, 1], [-1, 0], [0, 0], [1, 0], [-2, 1], [2, 1], [-1, -1], [1, -1]], coracao: [[-1, 1], [1, 1], [-1, 0], [0, 0], [1, 0], [0, -1]] };
  const corEst = { folha: "#3f9a54", sol: "#f0c23b", onda: "#2f7fc4", estrela: "#f0c23b", coracao: "#e84f8a" }[a.estampa];
  if (ES[a.estampa]) { const c = corEst === roupa ? det : corEst; for (const [x, y] of ES[a.estampa]) g.add(bx(0.055, 0.055, 0.02, c, x * 0.055, 0.95 + y * 0.055, 0.16)); }
  if (a.mochila === "mochila") { const m = a.corMochila || "#e04b3c"; g.add(bx(0.4, 0.46, 0.16, m, 0, 0.92, -0.23)); g.add(bx(0.3, 0.16, 0.05, m, 0, 0.82, -0.32)); for (const l of [-1, 1]) g.add(bx(0.06, 0.46, 0.02, m, l * 0.14, 0.95, 0.155)); }
  if (a.mochila === "bolsa") { const m = a.corMochila || "#6b4a2f"; g.add(bx(0.2, 0.2, 0.12, m, 0.3, 0.72, 0.06)); for (let i = 0; i < 6; i++) g.add(bx(0.06, 0.08, 0.02, m, 0.2 - i * 0.08, 0.78 + i * 0.07, 0.155)); }
  P.mao = new THREE.Group(); P.mao.position.set(0, -0.52, 0.08); P.bd.add(P.mao);
  if (a.escala) g.scale.setScalar(a.escala);
  g.userData.P = P; return g;
}
export function animarAvatar(g, t, v, agir = 0, nadando = false) {
  const P = g.userData.P; if (!P) return;
  const fase = t * (5 + v * 0.9), amp = Math.min(1, v / 4) * 0.8;
  P.pe.rotation.x = Math.sin(fase) * amp; P.pd.rotation.x = -Math.sin(fase) * amp;
  P.be.rotation.x = -Math.sin(fase) * amp * 0.8; P.bd.rotation.x = Math.sin(fase) * amp * 0.8;
  if (agir > 0) P.bd.rotation.x = -1.9 + Math.sin(agir * Math.PI) * 1.4;
  if (nadando) { P.be.rotation.x = -2.6 + Math.sin(t * 4) * 0.5; P.bd.rotation.x = -2.6 - Math.sin(t * 4) * 0.5; }
  P.cab.rotation.y = Math.sin(t * 0.7) * 0.05;
}
// item em 3D: o desenho de pixels "engrossado" (como nos jogos de blocos) ou um cubinho com a textura do bloco
const cache3d = new Map();
export function item3D(id, iconeImagem, blocoDoItem, atlasMat, uvFaces) {
  if (!id) return null;
  const k = id; if (cache3d.has(k)) return cache3d.get(k).clone();
  let obj;
  const b = blocoDoItem(id);
  if (b && uvFaces && !["bau", "cama", "bancada", "forno", "fogao", "casa_farinha", "talha", "fogueira", "tocha", "cerca", "porta", "sirene", "placa"].includes(id)) {
    const geo = new THREE.BoxGeometry(0.4, 0.4, 0.4), uv = geo.attributes.uv, f = uvFaces(b);
    // ordem das faces do BoxGeometry: +x, -x, +y, -y, +z, -z
    const qual = [1, 1, 0, 2, 1, 1];
    for (let face = 0; face < 6; face++) { const [u0, v0, u1, v1] = f[qual[face]]; const o = face * 4; uv.setXY(o, u0, v1); uv.setXY(o + 1, u1, v1); uv.setXY(o + 2, u0, v0); uv.setXY(o + 3, u1, v0); }
    obj = new THREE.Mesh(geo, atlasMat);
  } else {
    const img = iconeImagem(id), x = img.getContext("2d").getImageData(0, 0, 16, 16).data, pos = [], col = [], idx = [];
    const px = 0.045, cor = new THREE.Color();
    const caixa = (cx, cy, r, g, bb) => { const x0 = (cx - 8) * px, y0 = (8 - cy) * px, d = px * 0.9; const v = [[x0, y0 - px, -d], [x0 + px, y0 - px, -d], [x0 + px, y0, -d], [x0, y0, -d], [x0, y0 - px, d], [x0 + px, y0 - px, d], [x0 + px, y0, d], [x0, y0, d]];
      const F = [[4, 5, 6, 7, 1], [1, 0, 3, 2, 0.75], [0, 4, 7, 3, 0.85], [5, 1, 2, 6, 0.85], [3, 7, 6, 2, 0.95], [0, 1, 5, 4, 0.7]];
      for (const [a, b2, c, d2, l] of F) { const s = pos.length / 3; for (const q of [a, b2, c, d2]) { pos.push(...v[q]); cor.setRGB(r * l, g * l, bb * l, THREE.SRGBColorSpace); col.push(cor.r, cor.g, cor.b); } idx.push(s, s + 1, s + 2, s, s + 2, s + 3); } };
    for (let y = 0; y < 16; y++) for (let i = 0; i < 16; i++) { const q = (y * 16 + i) * 4; if (x[q + 3] > 100) caixa(i, y, x[q] / 255, x[q + 1] / 255, x[q + 2] / 255); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); geo.setIndex(idx);
    obj = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true }));
  }
  cache3d.set(k, obj); return obj.clone();
}
export function ferramentaNaMao(g, id, fabricar) {
  const P = g.userData.P; if (!P) return; P.mao.clear(); if (!id || !fabricar) return;
  const o = fabricar(id); if (!o) return; o.scale.setScalar(0.9); o.rotation.set(0, Math.PI / 2, -0.6); o.position.set(0, -0.05, 0.2); P.mao.add(o);
}
