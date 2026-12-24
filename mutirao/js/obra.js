// ===== MUTIRÃO MACACU · OBRA: RÉPLICA DO CASARÃO DE JAPUÍBA =====
// Uma maquete em blocos do Casarão no terreno do jogador. Os blocos que faltam aparecem como fantasmas coloridos.
// A ficha da obra diz de onde vem cada material: é uma missão de geodiversidade (rochas, solos e o que vem de fora).
import { THREE, R, W, chao } from "./motor.js";
import { G, $, esc, aviso, toast, mundoSet } from "./estado.js";
import { porBloco } from "./motor.js";

export const MATERIAIS = [
  { ids: ["b_pedra"], n: "Pedra aparelhada (alicerce)", cor: 0x8d8b86, onde: "Rocha do subsolo: gnaisses e granitos, as rochas do município (mapa geológico, Atlas p. 54). Quebre rocha com a picareta nas encostas, nos afloramentos da serra ou cavando fundo; na bancada, 2 pedras viram 1 pedra aparelhada." },
  { ids: ["b_caiado", "parede_branco", "parede_creme"], n: "Parede caiada", cor: 0xf2ede0, onde: "Tijolo + cal. O tijolo é argila das várzeas e baixadas (Gleissolos e Planossolos, Atlas p. 71) queimada no forno de olaria. A cal vem do calcário, rocha que não aparece no mapa geológico do município: compre na feira." },
  { ids: ["janela_madeira", "b_vidro"], n: "Janela de madeira", cor: 0x8a5226, onde: "Madeira de eucalipto plantado, serrada em tábuas na bancada (2 tábuas = 2 janelas). Mata nativa não se corta!" },
  { ids: ["b_telha", "telha_marrom"], n: "Telha de barro", cor: 0xc0613a, onde: "Argila das várzeas queimada no forno de olaria com lenha (galhos secos da mata ou tora de eucalipto)." },
];
// projeto: [dx, dy, dz, material]
const PROJ = [];
(() => { const W = 7, L = 5;
  for (let x = 0; x < W; x++) for (let z = 0; z < L; z++) if (x === 0 || z === 0 || x === W - 1 || z === L - 1) PROJ.push([x, 0, z, 0]);
  for (let y = 1; y <= 2; y++) for (let x = 0; x < W; x++) for (let z = 0; z < L; z++) { if (!(x === 0 || z === 0 || x === W - 1 || z === L - 1)) continue;
    if (z === L - 1 && x === 3) continue;                                             // porta
    const jan = y === 2 && ((z === 0 || z === L - 1) && x % 2 === 1 || (x === 0 || x === W - 1) && z === 2);
    PROJ.push([x, y, z, jan ? 2 : 1]); }
  for (let x = 0; x < W; x++) for (let z = 0; z < L; z++) PROJ.push([x, 3, z, 3]);
  for (let x = 1; x < W - 1; x++) PROJ.push([x, 4, 2, 3]);
})();
export const totalObra = () => PROJ.length;
const k = (o, p) => `${o.x + p[0]},${o.y + p[1]},${o.z + p[2]}`;
const confere = (o, p) => { const b = W.b.get(k(o, p)); return !!b && MATERIAIS[p[3]].ids.includes(b.m); };
export function progressoObra() { const o = G.obra; if (!o) return [0, PROJ.length]; let n = 0; for (const p of PROJ) if (confere(o, p)) n++; return [n, PROJ.length]; }
export function iniciarObra(abrirCarta) {
  if (G.obra) return; const c = G.casa || [G.eu.x, G.eu.y, G.eu.z]; const x = Math.floor(c[0]) + 7, z = Math.floor(c[2]) - 2, y = chao(x + 3, z + 2);
  G.obra = { x, y, z };
  const pl = { m: "placa", r: 0, txt: "Obra: réplica do Casarão de Japuíba" }; porBloco(`${x - 1},${y},${z + 5}`, pl); mundoSet(`b/${x - 1},${y},${z + 5}`, pl);
  toast("<b>Nova obra!</b> Réplica do Casarão de Japuíba ao lado da sua casa", 5);
  if (abrirCarta) abrirCarta({ tipo: "html", html: fichaHTML() });
}
export function fichaHTML() {
  const [a, b] = progressoObra(), falta = {}; if (G.obra) for (const p of PROJ) if (!confere(G.obra, p)) falta[p[3]] = (falta[p[3]] || 0) + 1;
  return `<div class="carta-tipo">Ficha da obra · geodiversidade</div><div class="carta-tit">Réplica do Casarão de Japuíba</div>
    <p>Uma maquete do Casarão (Centro Cultural, com memorial à escravidão) ao lado da sua casa. Os blocos que faltam aparecem transparentes, na cor do material. Progresso: <b>${a} de ${b}</b>.</p>
    ${MATERIAIS.map((m, i) => `<div class="mat"><i style="background:#${m.cor.toString(16).padStart(6, "0")}"></i><div><b>${esc(m.n)}</b>${falta[i] ? ` · faltam ${falta[i]}` : " · pronto"}<small>${esc(m.onde)}</small></div></div>`).join("")}
    <p class="sub">Areia também é material de obra: tire das margens, nunca do leito do rio (Atlas p. 68).</p>`;
}
// fantasmas dos blocos que faltam
let fant = null, tF = 0;
export function passoObra(dt) {
  if (!G.obra) { if (fant) { R.cena.remove(fant); fant = null; } return; }
  if ((tF -= dt) > 0) return; tF = 1;
  const o = G.obra, longe = Math.hypot(o.x - G.eu.x, o.z - G.eu.z) > 70;
  if (fant) { R.cena.remove(fant); fant.geometry.dispose(); fant = null; }
  if (longe) return;
  const faltam = PROJ.filter(p => !confere(o, p)); if (!faltam.length) return;
  const m = new THREE.InstancedMesh(new THREE.BoxGeometry(0.96, 0.96, 0.96), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.35, depthWrite: false }), faltam.length);
  const M = new THREE.Matrix4(), C = new THREE.Color();
  faltam.forEach((p, i) => { M.makeTranslation(o.x + p[0] + 0.5, o.y + p[1] + 0.5, o.z + p[2] + 0.5); m.setMatrixAt(i, M); m.setColorAt(i, C.setHex(MATERIAIS[p[3]].cor)); });
  m.renderOrder = 3; R.cena.add(m); fant = m;
}
export function dicaObra(x, y, z) { const o = G.obra; if (!o) return ""; const p = PROJ.find(q => o.x + q[0] === x && o.y + q[1] === y && o.z + q[2] === z); return p && !confere(o, p) ? `Obra: aqui vai <b>${esc(MATERIAIS[p[3]].n)}</b>` : ""; }
