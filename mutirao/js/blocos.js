// ===== MUTIRÃO MACACU · BLOCOS E TEXTURAS (pixel art fofa, desenhada no código) =====
import * as THREE from "../../expedicao/mapa/three.module.min.js";

const TS = 16, COLS = 16, ROWS = 8;               // atlas 256 x 128
export const TEX = {};                            // nome -> índice no atlas
let prox = 0;
const cv = document.createElement("canvas"); cv.width = TS * COLS; cv.height = TS * ROWS;
const cx = cv.getContext("2d");
function rnd(seed) { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
function tile(nome, desenha) {
  const i = prox++, x0 = (i % COLS) * TS, y0 = Math.floor(i / COLS) * TS;
  const img = cx.createImageData(TS, TS), r = rnd(i * 977 + nome.length * 31);
  const px = (x, y, c, a = 255) => { if (x < 0 || y < 0 || x >= TS || y >= TS) return; const k = (y * TS + x) * 4; img.data[k] = c[0]; img.data[k + 1] = c[1]; img.data[k + 2] = c[2]; img.data[k + 3] = a; };
  const get = (x, y) => { const k = (y * TS + x) * 4; return [img.data[k], img.data[k + 1], img.data[k + 2]]; };
  desenha({ px, get, r, base: (c, v = 10) => { const b = hex(c); for (let y = 0; y < TS; y++) for (let x = 0; x < TS; x++) { const d = (r() - 0.5) * v; px(x, y, [b[0] + d, b[1] + d, b[2] + d]); } } });
  cx.putImageData(img, x0, y0); TEX[nome] = i;
}
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
function pontos(T, cor, n, tam = 1) { const c = hex(cor); for (let k = 0; k < n; k++) { const x = Math.floor(T.r() * TS), y = Math.floor(T.r() * TS); for (let a = 0; a < tam; a++) for (let b = 0; b < tam; b++) T.px(x + a, y + b, c); } }

// ---------------- natureza ----------------
tile("grama_topo", T => { T.base("#79cc4f", 14); pontos(T, "#94e062", 22); pontos(T, "#5fb43f", 18); });
tile("grama_lado", T => { T.base("#a5723f", 12); pontos(T, "#8d5d31", 14); pontos(T, "#c08a52", 8); const g = hex("#79cc4f");
  for (let x = 0; x < TS; x++) { const h = 3 + Math.floor(T.r() * 3); for (let y = 0; y < h; y++) T.px(x, y, mix(g, [255, 255, 255], y === 0 ? 0.12 : 0)); } });
tile("terra", T => { T.base("#a5723f", 14); pontos(T, "#8d5d31", 18); pontos(T, "#c08a52", 10); pontos(T, "#7b7068", 3); });
tile("argila", T => { T.base("#d9774a", 10); for (let y = 0; y < TS; y += 5) for (let x = 0; x < TS; x++) T.px(x, y, hex("#e8916a")); pontos(T, "#c0603a", 12); });
tile("pedra", T => { T.base("#a3a9ae", 12); for (let k = 0; k < 7; k++) { const x = Math.floor(T.r() * 14), y = Math.floor(T.r() * 14); for (let a = 0; a < 3; a++) T.px(x + a, y + (a % 2), hex("#868d93")); } pontos(T, "#bfc5c9", 10); });
tile("granito", T => { T.base("#c9b3ad", 10); pontos(T, "#8f7f7b", 16); pontos(T, "#efe2dc", 14); pontos(T, "#a46a62", 6); });
tile("areia", T => { T.base("#f4dea0", 10); pontos(T, "#e6c983", 16); pontos(T, "#fff1c4", 10); });
tile("agua", T => { T.base("#55bdf2", 6); for (let k = 0; k < 6; k++) { const x = Math.floor(T.r() * 12), y = Math.floor(T.r() * 16); for (let a = 0; a < 4; a++) T.px(x + a, y, hex("#9fdcff")); } });
tile("tronco_lado", T => { T.base("#8a5a34", 8); for (let x = 0; x < TS; x += 3) for (let y = 0; y < TS; y++) if (T.r() < 0.75) T.px(x, y, hex("#6e4425")); pontos(T, "#a06c42", 8); });
tile("tronco_topo", T => { T.base("#c99a62", 6); for (let y = 0; y < TS; y++) for (let x = 0; x < TS; x++) { const d = Math.hypot(x - 7.5, y - 7.5); if (d > 7) T.px(x, y, hex("#7a4e2c")); else if (Math.round(d) % 3 === 0) T.px(x, y, hex("#ad8050")); } });
tile("folhas", T => { T.base("#4aac48", 18); pontos(T, "#6fcf5a", 26, 1); pontos(T, "#378d3a", 22, 1); });
tile("folhas_flor", T => { T.base("#4aac48", 18); pontos(T, "#6fcf5a", 20); pontos(T, "#378d3a", 16); pontos(T, "#ff8fc1", 7); pontos(T, "#ffe17a", 3); });
tile("folhas_ipe", T => { T.base("#f2c230", 16); pontos(T, "#ffdf63", 24); pontos(T, "#d79c1c", 16); pontos(T, "#5fae45", 4); });
tile("euc_lado", T => { T.base("#d8c6a6", 8); for (let k = 0; k < 8; k++) { const x = Math.floor(T.r() * 14), y = Math.floor(T.r() * 13); for (let a = 0; a < 3; a++) T.px(x, y + a, hex("#a89a86")); } pontos(T, "#efe3cb", 10); });
tile("folhas_euc", T => { T.base("#6aa58c", 14); pontos(T, "#8cc4a8", 22); pontos(T, "#4f8a73", 18); });
tile("terra_batida", T => { T.base("#d8b07a", 10); pontos(T, "#c29862", 18); pontos(T, "#9e9690", 6); pontos(T, "#ecc994", 8); });
tile("asfalto", T => { T.base("#62666e", 8); pontos(T, "#535760", 22); pontos(T, "#767b84", 12); });
tile("faixa", T => { T.base("#62666e", 8); pontos(T, "#535760", 14); for (let y = 0; y < TS; y++) for (let x = 5; x < 11; x++) T.px(x, y, hex(x === 7 || x === 8 ? "#f3c933" : x === 6 || x === 9 ? "#f3c933" : "#62666e")); });
tile("calcada", T => { T.base("#d9d4ca", 6); for (let k = 0; k < TS; k++) { T.px(k, 7, hex("#b8b2a6")); T.px(k, 15, hex("#b8b2a6")); T.px(7, k, hex("#b8b2a6")); T.px(15, k, hex("#b8b2a6")); } });
tile("canteiro_topo", T => { T.base("#7a4b2a", 8); for (let y = 1; y < TS; y += 4) for (let x = 0; x < TS; x++) { T.px(x, y, hex("#5c3519")); T.px(x, y + 1, hex("#93603a")); } });
tile("queimado", T => { T.base("#4f4540", 12); pontos(T, "#2f2824", 20); pontos(T, "#8c8580", 10); });
tile("brejo_topo", T => { T.base("#69b866", 14); pontos(T, "#4f9c58", 22); pontos(T, "#8bd07c", 12); pontos(T, "#5ab0c8", 5); });
tile("musgo_pedra", T => { T.base("#a3a9ae", 10); pontos(T, "#7fbf5a", 30, 2); pontos(T, "#868d93", 10); });
// ---------------- construção ----------------
tile("tabua", T => { T.base("#dca163", 8); for (let y = 3; y < TS; y += 4) for (let x = 0; x < TS; x++) T.px(x, y, hex("#b07a43")); for (let y = 0; y < TS; y += 4) T.px((y * 5) % 16, y + 1, hex("#b07a43")); });
tile("piso", T => { T.base("#c98d55", 8); for (let x = 3; x < TS; x += 4) for (let y = 0; y < TS; y++) T.px(x, y, hex("#9e6a38")); });
tile("tijolo", T => { T.base("#c8573a", 10); const m = hex("#e9d6c2"); for (let y = 0; y < TS; y += 4) { for (let x = 0; x < TS; x++) T.px(x, y, m); for (let x = (y / 4) % 2 ? 0 : 4; x < TS; x += 8) for (let a = 0; a < 4; a++) T.px(x, y + a, m); } });
tile("telha", T => { T.base("#e2643a", 8); for (let y = 0; y < TS; y += 4) for (let x = 0; x < TS; x++) { const c = ((x + (y / 4) * 2) % 4); if (c === 0) T.px(x, y + 3, hex("#a94322")); if (c === 2) T.px(x, y, hex("#f48a5c")); } });
tile("pedra_bruta", T => { T.base("#9aa0a5", 6); const c = hex("#6f767c"); for (let k = 0; k < 9; k++) { const x = Math.floor(T.r() * 13), y = Math.floor(T.r() * 13); for (let a = 0; a < 4; a++) { T.px(x + a, y, c); T.px(x, y + a, c); } } pontos(T, "#c3c8cc", 12); });
tile("pedra_ap", T => { T.base("#b2b7bb", 6); const c = hex("#80868b"); for (let k = 0; k < TS; k++) { T.px(k, 0, c); T.px(k, 8, c); T.px(0, k, c); T.px(8, k > 7 ? k : 0, c); } T.px(8, 0, c); for (let y = 0; y < 8; y++) T.px(4, y, c); for (let y = 8; y < 16; y++) T.px(12, y, c); });
tile("taipa", T => { T.base("#b79063", 12); for (let y = 2; y < TS; y += 5) for (let x = 0; x < TS; x++) if (T.r() < 0.6) T.px(x, y, hex("#7a8a3a")); pontos(T, "#9c7448", 16); });
tile("vidro", T => { for (let y = 0; y < TS; y++) for (let x = 0; x < TS; x++) T.px(x, y, [200, 236, 255], 70); const f = hex("#f4f1ea"); for (let k = 0; k < TS; k++) { T.px(k, 0, f); T.px(k, 15, f); T.px(0, k, f); T.px(15, k, f); T.px(k, 7, f); T.px(7, k, f); } T.px(3, 3, [255, 255, 255]); T.px(4, 2, [255, 255, 255]); T.px(11, 10, [255, 255, 255]); });
tile("caiado", T => { T.base("#f6f2ea", 6); pontos(T, "#e6e0d4", 10); });
tile("palha", T => { T.base("#e5c266", 10); for (let x = 0; x < TS; x++) for (let y = 0; y < TS; y++) if ((x + y * 3) % 5 === 0) T.px(x, y, hex("#c49a3c")); pontos(T, "#f6dc8c", 10); });
const PAREDES = { amarelo: "#ffd977", rosa: "#ffb3c6", azul: "#a6d8f7", verde: "#b4e3a6", lilas: "#d6c2f5", branco: "#f7f3ea", laranja: "#ffc28f", creme: "#f3e3c3" };
for (const [n, c] of Object.entries(PAREDES)) tile("parede_" + n, T => { T.base(c, 7); for (let x = 0; x < TS; x++) T.px(x, 15, mix(hex(c), [80, 60, 50], 0.25)); });
tile("telha_azul", T => { T.base("#5a8ed8", 8); for (let y = 0; y < TS; y += 4) for (let x = 0; x < TS; x++) { const c = ((x + (y / 4) * 2) % 4); if (c === 0) T.px(x, y + 3, hex("#3a63a8")); if (c === 2) T.px(x, y, hex("#82aef0")); } });
tile("telha_verde", T => { T.base("#4fa86a", 8); for (let y = 0; y < TS; y += 4) for (let x = 0; x < TS; x++) { const c = ((x + (y / 4) * 2) % 4); if (c === 0) T.px(x, y + 3, hex("#2f7a48")); if (c === 2) T.px(x, y, hex("#78c98e")); } });
// ---------------- plantas e enfeites (sprites em X, com transparência) ----------------
function sprite(nome, f) { tile(nome, T => { for (let y = 0; y < TS; y++) for (let x = 0; x < TS; x++) T.px(x, y, [0, 0, 0], 0); f(T); }); }
const caule = (T, x, y0, y1, c = "#4f9e3c") => { for (let y = y0; y <= y1; y++) T.px(x, y, hex(c)); };
const flor = (T, x, y, c) => { const k = hex(c); T.px(x, y, hex("#fff3a0")); T.px(x - 1, y, k); T.px(x + 1, y, k); T.px(x, y - 1, k); T.px(x, y + 1, k); };
sprite("flor_amarela", T => { caule(T, 7, 7, 15); T.px(6, 11, hex("#5fb84a")); T.px(8, 12, hex("#5fb84a")); flor(T, 7, 6, "#ffd23b"); });
sprite("flor_rosa", T => { caule(T, 8, 6, 15); T.px(7, 10, hex("#5fb84a")); flor(T, 8, 5, "#ff7fb0"); caule(T, 4, 10, 15); flor(T, 4, 9, "#ffb0d0"); });
sprite("flor_branca", T => { caule(T, 6, 8, 15); flor(T, 6, 7, "#ffffff"); caule(T, 11, 9, 15); flor(T, 11, 8, "#d8c8ff"); });
sprite("capim", T => { for (let k = 0; k < 9; k++) { const x = 1 + Math.floor(T.r() * 14), h = 5 + Math.floor(T.r() * 8); caule(T, x, 16 - h, 15, T.r() < 0.5 ? "#6cc44c" : "#4fa83c"); } });
sprite("broto", T => { caule(T, 8, 11, 15); T.px(7, 11, hex("#6fcf5a")); T.px(6, 10, hex("#6fcf5a")); T.px(9, 11, hex("#6fcf5a")); T.px(10, 10, hex("#6fcf5a")); });
function planta(nome, corFolha, corFruto, estilo) {
  sprite(nome + "_1", T => { caule(T, 8, 10, 15, corFolha); T.px(7, 10, hex(corFolha)); T.px(9, 11, hex(corFolha)); });
  sprite(nome + "_2", T => { caule(T, 8, 5, 15, corFolha); caule(T, 5, 8, 15, corFolha); caule(T, 11, 7, 15, corFolha); for (const [x, y] of [[7, 7], [9, 9], [4, 9], [12, 9], [6, 12], [10, 12]]) T.px(x, y, hex(corFolha)); });
  sprite(nome + "_3", T => {
    caule(T, 8, 2, 15, corFolha); caule(T, 4, 5, 15, corFolha); caule(T, 12, 4, 15, corFolha);
    for (const [x, y] of [[7, 4], [9, 6], [3, 7], [13, 6], [5, 10], [11, 10], [7, 12], [9, 13]]) T.px(x, y, hex(corFolha));
    const f = hex(corFruto);
    if (estilo === "espiga") { for (const x of [5, 11]) for (let y = 6; y < 10; y++) T.px(x, y, f); }
    else if (estilo === "vagem") { for (const [x, y] of [[6, 7], [10, 9], [6, 11], [10, 5]]) { T.px(x, y, f); T.px(x, y + 1, f); } }
    else if (estilo === "raiz") { for (const [x, y] of [[6, 14], [9, 14], [8, 15], [5, 15], [11, 15]]) T.px(x, y, f); }
    else { for (const [x, y] of [[5, 7], [11, 6], [7, 10], [10, 11], [4, 11]]) { T.px(x, y, f); T.px(x + 1, y, f); T.px(x, y + 1, f); T.px(x + 1, y + 1, f); } }
  });
}
planta("milho", "#7cc23c", "#ffd23b", "espiga"); planta("feijao", "#5fae45", "#8a5a34", "vagem"); planta("aipim", "#4f9a3c", "#d9b77a", "raiz");
planta("jilo", "#5fa845", "#3f8a3a", "fruto"); planta("batata", "#5f9f4a", "#c8576a", "raiz"); planta("inhame", "#4f8f4a", "#9a7a5a", "raiz");
sprite("muda", T => { caule(T, 8, 6, 15, "#7a5234"); for (const [x, y] of [[6, 6], [7, 5], [9, 5], [10, 6], [8, 4], [6, 8], [10, 8], [7, 7], [9, 7]]) T.px(x, y, hex("#4fae4a")); });
sprite("fogo1", T => { for (let y = 4; y < TS; y++) for (let x = 2; x < 14; x++) { const d = Math.abs(x - 8) + (16 - y) * 0.35 + T.r() * 2.5; if (d < 5) T.px(x, y, d < 2.5 ? hex("#fff1a0") : d < 4 ? hex("#ffb23b") : hex("#f2562e")); } });
sprite("fogo2", T => { for (let y = 3; y < TS; y++) for (let x = 2; x < 14; x++) { const d = Math.abs(x - 7) + (16 - y) * 0.33 + T.r() * 2.8; if (d < 5.2) T.px(x, y, d < 2.5 ? hex("#fff1a0") : d < 4 ? hex("#ffb23b") : hex("#f2562e")); } });
for (let s = 0; s < 4; s++) sprite("racha" + s, T => { const c = [40, 30, 25]; let x = 8, y = 8; for (let k = 0; k < 10 + s * 12; k++) { T.px(x, y, c, 200); x += Math.floor(T.r() * 3) - 1; y += Math.floor(T.r() * 3) - 1; if (x < 1 || x > 14 || y < 1 || y > 14) { x = 4 + Math.floor(T.r() * 8); y = 4 + Math.floor(T.r() * 8); } } });

// ---------------- vegetação por altitude, frutíferas e enfeites da mata ----------------
tile("tronco_claro", T => { T.base("#cfcac0", 8); for (let y = 2; y < TS; y += 5) for (let x = 0; x < TS; x++) T.px(x, y, hex("#a9a398")); pontos(T, "#e6e1d8", 10); pontos(T, "#8f8a80", 4); });
tile("folhas_embauba", T => { T.base("#8fb39a", 16); pontos(T, "#c8dccd", 24); pontos(T, "#5f8a6a", 18); });
tile("folhas_goiaba", T => { T.base("#4aa548", 16); pontos(T, "#6fcf5a", 18); pontos(T, "#378d3a", 16); for (let k = 0; k < 6; k++) { const x = 1 + Math.floor(T.r() * 13), y = 1 + Math.floor(T.r() * 13); T.px(x, y, hex("#e7e07a")); T.px(x + 1, y, hex("#f0a0a8")); T.px(x, y + 1, hex("#d6cc5a")); } });
tile("folhas_pitanga", T => { T.base("#3f9a44", 16); pontos(T, "#5fbf52", 18); pontos(T, "#2f7a36", 16); for (let k = 0; k < 7; k++) { const x = 1 + Math.floor(T.r() * 14), y = 1 + Math.floor(T.r() * 14); T.px(x, y, hex("#e8352e")); T.px(x, y + 1, hex("#b8201e")); } });
tile("tronco_jabuticaba", T => { T.base("#8d7d6a", 10); pontos(T, "#a99a86", 14); pontos(T, "#6e604f", 10); for (let k = 0; k < 9; k++) { const x = Math.floor(T.r() * 15), y = Math.floor(T.r() * 15); T.px(x, y, hex("#2a1830")); T.px(x + 1, y, hex("#3f2448")); T.px(x, y + 1, hex("#1c1020")); } });
tile("folhas_banana", T => { T.base("#7cc84a", 12); for (let x = 0; x < TS; x += 4) for (let y = 0; y < TS; y++) T.px(x, y, hex("#5fa838")); pontos(T, "#a6e070", 10); });
tile("folhas_sapucaia", T => { T.base("#4aa548", 14); pontos(T, "#6fcf5a", 14); pontos(T, "#d98ac8", 16); pontos(T, "#f2b8e2", 8); });
tile("pedra_velha", T => { T.base("#a29c90", 8); const c = hex("#7c766b"); for (let k = 0; k < TS; k++) { T.px(k, 0, c); T.px(k, 8, c); } for (let y = 0; y < 8; y++) T.px(5, y, c); for (let y = 8; y < 16; y++) T.px(11, y, c); pontos(T, "#7fae5a", 9, 2); pontos(T, "#c2bcae", 8); });
tile("tabua_escura", T => { T.base("#7a5232", 8); for (let y = 3; y < TS; y += 4) for (let x = 0; x < TS; x++) T.px(x, y, hex("#5a3a20")); pontos(T, "#8e6640", 8); });
tile("trilho", T => { T.base("#8f8a84", 12); pontos(T, "#6f6a64", 16); for (let y = 1; y < TS; y += 4) for (let x = 0; x < TS; x++) { T.px(x, y, hex("#7a4e2c")); T.px(x, y + 1, hex("#5e3a1e")); } for (let y = 0; y < TS; y++) { T.px(3, y, hex("#c8ccd0")); T.px(12, y, hex("#c8ccd0")); T.px(4, y, hex("#868b90")); T.px(13, y, hex("#868b90")); } });
tile("janela_azul", T => { T.base("#f6f2ea", 4); const a = hex("#2f6fb0"); for (let k = 2; k < 14; k++) { T.px(k, 2, a); T.px(k, 13, a); T.px(2, k, a); T.px(13, k, a); T.px(7, k, a); T.px(8, k, a); } for (let y = 3; y < 13; y++) for (let x = 3; x < 13; x++) if (x !== 7 && x !== 8) T.px(x, y, hex("#9fc8e8")); });
tile("lixo_topo", T => { T.base("#7a6a5a", 16); pontos(T, "#e8e2d8", 8, 2); pontos(T, "#4fa0d8", 5, 2); pontos(T, "#d84a3a", 4); });
sprite("samambaia", T => { for (const [x0, d] of [[8, 0], [5, -1], [11, 1], [3, -1], [13, 1]]) { let x = x0; for (let y = 15; y > 4 + Math.abs(x0 - 8); y--) { T.px(Math.round(x), y, hex("#3f8f3a")); if (y % 2) { T.px(Math.round(x) - 1, y, hex("#5fb84a")); T.px(Math.round(x) + 1, y, hex("#5fb84a")); } x += d * 0.18; } } });
sprite("bromelia", T => { const f = (x, y, c) => T.px(x, y, hex(c)); for (let k = 0; k < 6; k++) for (let y = 15; y > 8 + (k % 3); y--) { f(3 + k * 2 - Math.round((15 - y) * (k < 3 ? 0.4 : -0.4)), y, k % 2 ? "#5fa848" : "#7cc05a"); } f(7, 9, "#e84a5a"); f(8, 8, "#ff6a6a"); f(8, 9, "#e84a5a"); f(9, 9, "#ffb03a"); });
sprite("heliconia", T => { caule(T, 7, 4, 15, "#3f8f3a"); caule(T, 10, 7, 15, "#3f8f3a"); for (let y = 5; y < 12; y += 2) { T.px(6, y, hex("#e8442e")); T.px(5, y + 1, hex("#ffb52e")); T.px(8, y + 1, hex("#e8442e")); } for (const [x, y] of [[11, 8], [12, 9], [11, 10], [12, 11]]) T.px(x, y, hex("#5fb84a")); });
sprite("pneu", T => { for (let y = 8; y < 16; y++) for (let x = 2; x < 14; x++) { const d = Math.hypot((x - 7.5) / 6, (y - 12) / 3.6); if (d < 1 && d > 0.45) T.px(x, y, hex(d > 0.8 ? "#2b2b2b" : "#444444")); else if (d <= 0.45) T.px(x, y, hex("#5aa6c8")); } });

// patrimônios mais parecidos com os reais e frutas bem visíveis
tile("pedra_ocre", T => { T.base("#c9a86a", 14); pontos(T, "#a8864e", 18, 2); pontos(T, "#e0c48a", 10); pontos(T, "#8a7a5a", 6); pontos(T, "#6f8a4a", 4); });
tile("barrado_azul", T => { T.base("#2f6fc0", 6); pontos(T, "#3f82d4", 10); for (let x = 0; x < TS; x++) T.px(x, 0, hex("#24589c")); });
tile("janela_madeira", T => { T.base("#f4f1ea", 4); const m = hex("#8a5226"), e = hex("#6a3c18"); for (let y = 1; y < 15; y++) for (let x = 3; x < 13; x++) T.px(x, y, (x === 7 || x === 8) ? e : y % 4 === 0 ? e : m); for (let y = 0; y < 16; y++) { T.px(2, y, hex("#d8d0c0")); T.px(13, y, hex("#d8d0c0")); } });
tile("telha_marrom", T => { T.base("#a8603a", 8); for (let y = 0; y < TS; y += 4) for (let x = 0; x < TS; x++) { const c = ((x + (y / 4) * 2) % 4); if (c === 0) T.px(x, y + 3, hex("#7a3e22")); if (c === 2) T.px(x, y, hex("#c47a50")); } });
tile("frutas_goiaba", T => { T.base("#4aa548", 14); for (let k = 0; k < 5; k++) { const x = 1 + Math.floor(T.r() * 11), y = 1 + Math.floor(T.r() * 11); for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) if (!((a === 0 || a === 3) && (b === 0 || b === 3))) T.px(x + a, y + b, hex(a + b < 3 ? "#f0e88a" : "#c8d050")); T.px(x + 1, y, hex("#e88a90")); } });
tile("frutas_pitanga", T => { T.base("#3f9a44", 14); for (let k = 0; k < 7; k++) { const x = 1 + Math.floor(T.r() * 12), y = 1 + Math.floor(T.r() * 12); for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) if (a * b !== 4) T.px(x + a, y + b, hex(a + b < 2 ? "#ff5a3a" : "#d0201a")); } });
tile("cacho_banana", T => { T.base("#6fb840", 12); for (let y = 0; y < 3; y++) T.px(7, y, hex("#5a7a2a")); for (let r = 0; r < 4; r++) for (let x = 2 + r; x < 14 - r; x++) { const y = 3 + r * 3; T.px(x, y, hex("#f2d43a")); T.px(x, y + 1, hex("#e0b020")); if (x % 3 === 0) T.px(x, y + 2, hex("#c89818")); } });
tile("jabuticabas", T => { T.base("#8d7d6a", 10); for (let k = 0; k < 14; k++) { const x = Math.floor(T.r() * 14), y = Math.floor(T.r() * 14); T.px(x, y, hex("#1c1020")); T.px(x + 1, y, hex("#2a1830")); T.px(x, y + 1, hex("#2a1830")); T.px(x + 1, y + 1, hex("#4a2a58")); } });
// fotos do banco de patrimônios (aba Patrimônios + fotos enviadas pela comunidade, as mesmas do Olhares de Macacu)
tile("letreiro_azul", T => { T.base("#2a52d8", 6); for (let x = 0; x < TS; x++) { T.px(x, 1, hex("#8fb0ff")); T.px(x, 14, hex("#8fb0ff")); } for (let x = 1; x < 15; x += 3) for (let y = 5; y < 11; y++) if ((x + y) % 4) T.px(x, y, hex("#ffffff")); });
tile("luz_amarela", T => { T.base("#e8e4da", 4); for (const x of [4, 11]) for (let y = 0; y < TS; y++) { T.px(x, y, hex("#ffd23a")); T.px(x + 1, y, hex("#ffe98a")); } });
tile("telao", T => { T.base("#1a1a22", 4); for (let y = 2; y < 14; y++) for (let x = 2; x < 14; x++) T.px(x, y, hex(y < 6 ? "#f0f0f4" : y < 10 ? "#d8344a" : "#f6f6f8")); });
tile("trelica", T => { T.base("#26262c", 4); const c = hex("#6a6a74"); for (let k = 0; k < TS; k++) { T.px(k, k, c); T.px(15 - k, k, c); T.px(0, k, c); T.px(15, k, c); T.px(k, 0, c); T.px(k, 15, c); } });
tile("luz_palco", T => { T.base("#16224a", 6); for (let x = 1; x < TS; x += 3) { T.px(x, 6, hex("#5a8aff")); T.px(x, 7, hex("#bcd2ff")); T.px(x + 1, 7, hex("#5a8aff")); } });
tile("tronco_musgo", T => { T.base("#7a6650", 10); for (let x = 2; x < TS; x += 5) for (let y = 0; y < TS; y++) T.px(x, y, hex("#5e4c3a")); pontos(T, "#7fae3a", 34, 2); pontos(T, "#a8c85a", 10); });
tile("ruina_musgo", T => { T.base("#8a8a72", 12); pontos(T, "#5f8a3a", 30, 2); pontos(T, "#6f6a5a", 10); pontos(T, "#a8a890", 6); });

export const atlasCanvas = cv;
export function atlasTextura() {
  const t = new THREE.CanvasTexture(cv); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace; return t;
}
export function uvTile(nome) { const i = TEX[nome], e = 0.02 / TS; const u0 = (i % COLS) / COLS, v1 = 1 - Math.floor(i / COLS) / ROWS; return [u0 + e, v1 - 1 / ROWS + e, u0 + 1 / COLS - e, v1 - e]; }

// ---------------- registro dos blocos ----------------
// t: textura (todas as faces) ou [cima, lado, baixo]; drop: item que vai para a mochila; dur: segundos para quebrar na mão;
// f: ferramenta que acelera; nat: árvore nativa (conta para o índice de mata)
export const BLOCOS = {
  grama: { n: "Grama", t: ["grama_topo", "grama_lado", "terra"], drop: "terra", dur: 0.9, f: "pa" },
  brejo: { n: "Grama de brejo", t: ["brejo_topo", "grama_lado", "terra"], drop: "terra", dur: 0.9, f: "pa" },
  terra: { n: "Terra", t: "terra", drop: "terra", dur: 0.8, f: "pa" },
  argila: { n: "Argila", t: "argila", drop: "argila", dur: 1.0, f: "pa" },
  pedra_nat: { n: "Rocha", t: "pedra", drop: "pedra", dur: 4.5, f: "picareta" },
  granito: { n: "Rocha da serra", t: "granito", drop: "pedra", dur: 5, f: "picareta" },
  musgo: { n: "Rocha com musgo", t: "musgo_pedra", drop: "pedra", dur: 4.5, f: "picareta" },
  areia: { n: "Areia", t: "areia", drop: "areia", dur: 0.7, f: "pa" },
  tronco: { n: "Tronco (mata nativa)", t: ["tronco_topo", "tronco_lado", "tronco_topo"], drop: "madeira", dur: 2.6, f: "machado", nat: 1 },
  tronco_euc: { n: "Tronco de eucalipto", t: ["tronco_topo", "euc_lado", "tronco_topo"], drop: "madeira", dur: 2.2, f: "machado" },
  tronco_plant: { n: "Tora", t: ["tronco_topo", "tronco_lado", "tronco_topo"], drop: "madeira", dur: 2.2, f: "machado" },
  folhas: { n: "Folhas", t: "folhas", drop: "folhas", dur: 0.25, folha: 1, nat: 1 },
  folhas_flor: { n: "Folhas floridas", t: "folhas_flor", drop: "folhas", dur: 0.25, folha: 1, nat: 1 },
  folhas_ipe: { n: "Flores de ipê", t: "folhas_ipe", drop: "folhas", dur: 0.25, folha: 1, nat: 1 },
  folhas_euc: { n: "Folhas de eucalipto", t: "folhas_euc", drop: "folhas", dur: 0.25, folha: 1 },
  terra_batida: { n: "Estrada de terra", t: "terra_batida", drop: "terra", dur: 1.0, f: "pa" },
  asfalto: { n: "Asfalto", t: "asfalto", drop: "pedra", dur: 4, f: "picareta" },
  faixa: { n: "Faixa da rodovia", t: "faixa", drop: "pedra", dur: 4, f: "picareta" },
  calcada: { n: "Rua calçada", t: "calcada", drop: "pedra", dur: 3, f: "picareta" },
  canteiro: { n: "Canteiro", t: ["canteiro_topo", "terra", "terra"], drop: "terra", dur: 0.6, f: "pa" },
  queimado: { n: "Chão queimado", t: ["queimado", "terra", "terra"], drop: "terra", dur: 0.8, f: "pa" },
  pedra_bruta: { n: "Pedra", t: "pedra_bruta", drop: "pedra", dur: 3, f: "picareta" },
  b_tabua: { n: "Parede de tábua", t: "tabua", drop: "b_tabua", dur: 1.6, f: "machado" },
  b_piso: { n: "Piso de tábua", t: "piso", drop: "b_piso", dur: 1.6, f: "machado" },
  b_tijolo: { n: "Tijolo", t: "tijolo", drop: "b_tijolo", dur: 2.5, f: "picareta" },
  b_telha: { n: "Telha", t: "telha", drop: "b_telha", dur: 1.5, f: "picareta" },
  b_pedra: { n: "Pedra aparelhada", t: "pedra_ap", drop: "b_pedra", dur: 3, f: "picareta" },
  b_taipa: { n: "Pau a pique", t: "taipa", drop: "b_taipa", dur: 1.4, f: "pa" },
  b_vidro: { n: "Vidro", t: "vidro", drop: "b_vidro", dur: 0.6, vidro: 1 },
  b_caiado: { n: "Parede caiada", t: "caiado", drop: "b_caiado", dur: 2.5, f: "picareta" },
  b_palha: { n: "Telhado de palha", t: "palha", drop: "b_palha", dur: 0.8 },
  telha_azul: { n: "Telha azul", t: "telha_azul", drop: "b_telha", dur: 1.5, f: "picareta" },
  telha_verde: { n: "Telha verde", t: "telha_verde", drop: "b_telha", dur: 1.5, f: "picareta" },
  agua: { n: "Água", t: "agua", liquido: 1 },
  tronco_embauba: { n: "Embaúba", t: ["tronco_topo", "tronco_claro", "tronco_topo"], drop: "madeira", dur: 2.4, f: "machado", nat: 1 },
  folhas_embauba: { n: "Folhas de embaúba", t: "folhas_embauba", drop: "folhas", dur: 0.25, folha: 1, nat: 1 },
  folhas_goiaba: { n: "Goiabeira com frutas", t: "folhas_goiaba", drop: "folhas", dur: 0.25, folha: 1, fruta: "goiaba" },
  folhas_pitanga: { n: "Pitangueira com frutas", t: "folhas_pitanga", drop: "folhas", dur: 0.25, folha: 1, nat: 1, fruta: "pitanga" },
  tronco_jabuticaba: { n: "Jabuticabeira (frutas no tronco)", t: ["tronco_topo", "tronco_jabuticaba", "tronco_topo"], drop: "madeira", dur: 2.6, f: "machado", nat: 1, fruta: "jabuticaba" },
  folhas_banana: { n: "Bananeira com cacho", t: "folhas_banana", drop: "folhas", dur: 0.2, folha: 1, fruta: "banana" },
  folhas_sapucaia: { n: "Sapucaia florida", t: "folhas_sapucaia", drop: "folhas", dur: 0.25, folha: 1, nat: 1 },
  pedra_velha: { n: "Pedra antiga (ruína)", t: "pedra_velha", drop: "pedra", dur: 6, f: "picareta", patr: 1 },
  tabua_escura: { n: "Madeira antiga", t: "tabua_escura", drop: "tabua", dur: 2, f: "machado" },
  trilho: { n: "Trilho de trem", t: ["trilho", "pedra", "pedra"], drop: "pedra", dur: 6, f: "picareta", patr: 1 },
  janela_azul: { n: "Janela", t: "janela_azul", drop: "b_vidro", dur: 0.8 },
  pedra_ocre: { n: "Parede antiga de pedra e cal", t: "pedra_ocre", drop: "pedra", dur: 6, f: "picareta", patr: 1 },
  barrado_azul: { n: "Barrado azul", t: "barrado_azul", drop: "b_caiado", dur: 2.5, f: "picareta" },
  janela_madeira: { n: "Janela de madeira", t: "janela_madeira", drop: "tabua", dur: 1.2, f: "machado" },
  telha_marrom: { n: "Telha colonial", t: "telha_marrom", drop: "b_telha", dur: 1.5, f: "picareta" },
  frutas_goiaba: { n: "Goiabas maduras", t: "frutas_goiaba", drop: "goiaba", dur: 0.3, folha: 1, fruta: "goiaba" },
  frutas_pitanga: { n: "Pitangas maduras", t: "frutas_pitanga", drop: "pitanga", dur: 0.3, folha: 1, nat: 1, fruta: "pitanga" },
  cacho_banana: { n: "Cacho de banana", t: ["folhas_banana", "cacho_banana", "folhas_banana"], drop: "banana", dur: 0.3, fruta: "banana" },
  jabuticabas: { n: "Jabuticabas no tronco", t: ["tronco_topo", "jabuticabas", "tronco_topo"], drop: "jabuticaba", dur: 0.4, nat: 1, fruta: "jabuticaba" },
  letreiro_azul: { n: "Letreiro iluminado", t: "letreiro_azul", drop: "b_vidro", dur: 1.2 },
  luz_amarela: { n: "Pilar com luzes", t: "luz_amarela", drop: "b_caiado", dur: 2.5, f: "picareta" },
  telao: { n: "Telão", t: "telao", drop: "b_vidro", dur: 1.2 },
  trelica: { n: "Treliça de palco", t: "trelica", drop: "pedra", dur: 3, f: "picareta" },
  luz_palco: { n: "Refletores", t: "luz_palco", drop: "b_vidro", dur: 1 },
  tronco_caido: { n: "Tronco caído", t: ["tronco_topo", "tronco_musgo", "tronco_topo"], drop: "madeira", dur: 2, f: "machado" },
  tronco_musgo: { n: "Tronco com musgo", t: ["tronco_topo", "tronco_musgo", "tronco_topo"], drop: "madeira", dur: 4, f: "machado", nat: 1 },
  ruina_musgo: { n: "Pedra antiga com musgo", t: "ruina_musgo", drop: "pedra", dur: 6, f: "picareta", patr: 1 },
};
for (const n of Object.keys(PAREDES)) BLOCOS["parede_" + n] = { n: "Parede pintada", t: "parede_" + n, drop: "b_caiado", dur: 2.5, f: "picareta" };
export const CORES_PAREDE = Object.keys(PAREDES).map(n => "parede_" + n);
// índices numéricos (para a malha)
export const ID = {}, NOME_ID = [null];
for (const n of Object.keys(BLOCOS)) { ID[n] = NOME_ID.length; NOME_ID.push(n); }
export const FACE_UV = NOME_ID.map(n => { if (!n) return null; const t = BLOCOS[n].t; const [a, b, c] = Array.isArray(t) ? t : [t, t, t]; return [uvTile(a), uvTile(b), uvTile(c)]; });
export const SOLIDO = NOME_ID.map(n => n ? !BLOCOS[n].liquido : false);
export const OPACO = NOME_ID.map(n => n ? !BLOCOS[n].liquido && !BLOCOS[n].vidro && !BLOCOS[n].folha : false);
// cor média de cada bloco (para ícones e partículas)
export function corMedia(nome) { const t = BLOCOS[nome].t, i = TEX[Array.isArray(t) ? t[1] : t]; const d = cx.getImageData((i % COLS) * TS + 4, Math.floor(i / COLS) * TS + 6, 8, 8).data; let r = 0, g = 0, b = 0; for (let k = 0; k < d.length; k += 4) { r += d[k]; g += d[k + 1]; b += d[k + 2]; } const n = d.length / 4; return `rgb(${r / n | 0},${g / n | 0},${b / n | 0})`; }
// desenha a textura de uma face num canvas (ícones isométricos)
export function faceImagem(nome, face = 1) { const t = BLOCOS[nome].t, tn = Array.isArray(t) ? t[face] : t, i = TEX[tn]; const c = document.createElement("canvas"); c.width = c.height = TS; c.getContext("2d").drawImage(cv, (i % COLS) * TS, Math.floor(i / COLS) * TS, TS, TS, 0, 0, TS, TS); return c; }
export function spriteImagem(nome) { const i = TEX[nome]; const c = document.createElement("canvas"); c.width = c.height = TS; c.getContext("2d").drawImage(cv, (i % COLS) * TS, Math.floor(i / COLS) * TS, TS, TS, 0, 0, TS, TS); return c; }
