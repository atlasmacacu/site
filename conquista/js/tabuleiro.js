// ===== CONQUISTA DE MACACU · TABULEIRO 3D =====
// O relevo da Expedição vira tabuleiro: localidades em sépia que ganham a cor da equipe como aquarela.
import * as THREE from "../../expedicao/mapa/three.module.min.js";
export { THREE };
const BASE = new URL("../../expedicao/", import.meta.url).href;
const DW = 1000, DH = 978.4, M_UN = 1000 / 24.6679, EXAGERO = 1.7;
const TC = 1024, TH = Math.round(TC * DH / DW);   // tamanho das camadas pintadas
const k = TC / DW;
const LOC = () => window.CQ_LOC;

export const T = { renderer: null, cena: null, cam: null, terreno: null, alvo: new THREE.Vector3(500, 0, 520), dist: 900, giro: 0, inc: 0.95, modo: "jogo", rotulos: true, pronto: false, cbToque: null, lideres: {}, cor: {}, anim: [], pulso: { value: 0 }, selec: -1, marcados: new Set(), crise: [], criseTipo: null, aoQuadro: null };
let altG = null, GW = 501, GH = 490;
const cvCor = document.createElement("canvas"), cvLin = document.createElement("canvas"), cvFx = document.createElement("canvas"), cvMask = document.createElement("canvas");
for (const c of [cvCor, cvLin, cvFx, cvMask]) { c.width = TC; c.height = TH; }
const cxCor = cvCor.getContext("2d"), cxLin = cvLin.getContext("2d"), cxFx = cvFx.getContext("2d");
let texCor, texLin, texFx, texMask;
const caminhos = [];   // Path2D de cada localidade na escala das camadas

function pixels(img) { const c = document.createElement("canvas"); c.width = img.width; c.height = img.height; const x = c.getContext("2d"); x.drawImage(img, 0, 0); return x.getImageData(0, 0, img.width, img.height).data; }
function carregarImg(src) { return new Promise((ok, erro) => { const i = new Image(); i.crossOrigin = "anonymous"; i.onload = () => ok(i); i.onerror = erro; i.src = src; }); }
export function altura(x, z) {
  if (!altG) return 0; const gx = Math.max(0, Math.min(GW - 1.001, x / 2)), gz = Math.max(0, Math.min(GH - 1.001, z / 2));
  const i = Math.floor(gx), j = Math.floor(gz), fx = gx - i, fz = gz - j, a = altG[j * GW + i], b = altG[j * GW + i + 1], c = altG[(j + 1) * GW + i], d = altG[(j + 1) * GW + i + 1];
  return ((a * (1 - fx) + b * fx) * (1 - fz) + (c * (1 - fx) + d * fx) * fz) / M_UN * EXAGERO;
}
function pathDe(d, esc) {
  const p = new Path2D();
  for (const anel of d.split(/M/i).filter(Boolean)) { const pts = anel.match(/-?\d+\.?\d*,-?\d+\.?\d*/g) || []; pts.forEach((s, n) => { const [x, y] = s.split(",").map(Number); n ? p.lineTo(x * esc, y * esc) : p.moveTo(x * esc, y * esc); }); p.closePath(); }
  return p;
}

export async function iniciar(canvas, opcoes = {}, progresso = () => {}) {
  T.modo = opcoes.modo || "jogo";
  const cel = matchMedia("(pointer:coarse)").matches;
  T.renderer = new THREE.WebGLRenderer({ canvas, antialias: !cel, alpha: true, preserveDrawingBuffer: !!opcoes.teste, powerPreference: "high-performance" });
  T.renderer.setPixelRatio(Math.min(devicePixelRatio, cel ? 1.5 : 2)); T.renderer.outputColorSpace = THREE.SRGBColorSpace;
  T.cena = new THREE.Scene();
  T.cam = new THREE.PerspectiveCamera(36, 1, 1, 5000);
  T.cena.add(new THREE.HemisphereLight(0xfff8ec, 0x6b5a3e, 1.35));
  const sol = new THREE.DirectionalLight(0xfff0d8, 2.0); sol.position.set(-0.8, 1.2, -0.5); T.cena.add(sol);
  progresso(0.1, "lendo o relevo");
  const alt = await carregarImg(BASE + "mapa/altitude.png?v=7"); const pa = pixels(alt); GW = alt.width; GH = alt.height;
  altG = new Float32Array(GW * GH); for (let i = 0; i < GW * GH; i++) altG[i] = (pa[i * 4] * 256 + pa[i * 4 + 1]) / 10;
  progresso(0.35, "montando a maquete");
  const passo = 2, nx = Math.floor((GW - 1) / passo) + 1, nz = Math.floor((GH - 1) / passo) + 1;
  const pos = new Float32Array(nx * nz * 3), uv = new Float32Array(nx * nz * 2);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const q = j * nx + i, x = i * passo * 2, z = j * passo * 2; pos[q * 3] = x; pos[q * 3 + 1] = altura(x, z); pos[q * 3 + 2] = z; uv[q * 2] = x / DW; uv[q * 2 + 1] = 1 - z / DH; }
  const idx = new Uint32Array((nx - 1) * (nz - 1) * 6); let n = 0;
  for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1; idx.set([a, c, b, b, c, d], n); n += 6; }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); geo.setIndex(new THREE.BufferAttribute(idx, 1)); geo.computeVertexNormals();
  progresso(0.5, "pintando o papel");
  const [img, det] = await Promise.all([carregarImg(BASE + "mapa/textura.jpg?v=8"), carregarImg(BASE + "mapa/detalhe.png")]);
  const tex = new THREE.Texture(img); tex.needsUpdate = true; tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const tdet = new THREE.Texture(det); tdet.needsUpdate = true; tdet.wrapS = tdet.wrapT = THREE.RepeatWrapping;
  T.limite = pathDe(window.CQ_LIMITE, k);
  const cm = cvMask.getContext("2d"); cm.fillStyle = "#fff"; cm.fill(T.limite); cm.lineWidth = 3; cm.strokeStyle = "#fff"; cm.stroke(T.limite);
  texCor = new THREE.CanvasTexture(cvCor); texLin = new THREE.CanvasTexture(cvLin); texFx = new THREE.CanvasTexture(cvFx); texMask = new THREE.CanvasTexture(cvMask);
  for (const t of [texCor, texLin, texFx]) { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; }
  const mat = new THREE.MeshLambertMaterial({ map: tex });
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, { tCor: { value: texCor }, tLin: { value: texLin }, tFx: { value: texFx }, tDet: { value: tdet }, tMask: { value: texMask }, pulso: T.pulso });
    sh.fragmentShader = "uniform sampler2D tMask;\nuniform sampler2D tCor;\nuniform sampler2D tLin;\nuniform sampler2D tFx;\nuniform sampler2D tDet;\nuniform float pulso;\n" + sh.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
      if (texture2D(tMask, vMapUv).r < 0.5) discard;
      vec3 base = diffuseColor.rgb; float lum = dot(base, vec3(0.30, 0.59, 0.11));
      float grao = texture2D(tDet, vMapUv * 90.0).r * 0.10 + texture2D(tDet, vMapUv * 13.0).r * 0.08;
      vec3 sep = vec3(0.30 + lum * 0.95, 0.25 + lum * 0.82, 0.16 + lum * 0.60) * (0.92 + grao);
      vec4 ov = texture2D(tCor, vMapUv);
      vec3 colorido = mix(base * 1.08, ov.rgb, 0.40) * (0.96 + grao * 0.5);
      diffuseColor.rgb = mix(sep, colorido, ov.a);
      vec4 li = texture2D(tLin, vMapUv); diffuseColor.rgb = mix(diffuseColor.rgb, li.rgb, li.a);
      vec4 fx = texture2D(tFx, vMapUv); diffuseColor.rgb = mix(diffuseColor.rgb, fx.rgb, fx.a * (0.55 + 0.45 * pulso));`);
  };
  T.terreno = new THREE.Mesh(geo, mat); T.cena.add(T.terreno);
  // base de papel sob a maquete (bordas)
  T.base = new THREE.Mesh(new THREE.PlaneGeometry(DW, DH), new THREE.MeshBasicMaterial({ color: 0x2a1708, alphaMap: texMask, transparent: true, opacity: 0.38, depthWrite: false }));
  T.base.rotation.x = -Math.PI / 2; T.base.position.set(DW / 2 + 14, -30, DH / 2 + 22); T.cena.add(T.base);
  progresso(0.75, "desenhando as localidades");
  LOC().forEach((l, i) => caminhos[i] = pathDe(l.d, k));
  desenharLinhas(); pintarTudo({}, {});
  // líderes (personagens) em miniatura
  progresso(0.9, "chamando os personagens");
  await Promise.all(["lontrilha", "hidrosfera", "atmosfera", "litosfera", "pirosfera", "biosfera"].map(async id => {
    try { const im = await carregarImg(BASE + `img/${id}_menu.webp`); const t = new THREE.Texture(im); t.needsUpdate = true; t.colorSpace = THREE.SRGBColorSpace; T.lideres[id] = { tex: t, asp: im.width / im.height, sprite: null }; } catch (e) {}
  }));
  ajustar(); addEventListener("resize", ajustar);
  controles(canvas); definirModo(T.modo);
  T.pronto = true; progresso(1, "pronto");
  requestAnimationFrame(quadro);
}
// a mesma maquete serve ao menu (girando sobre o Atlas) e à partida (tabuleiro em tela cheia)
export function definirModo(m) {
  T.modo = m;
  if (m === "maquete") { T.cena.background = null; T.cena.fog = null; T.dist = 1500; T.selec = -1; destacar({ selec: -1, marcados: new Set(), crise: [] }); }
  else { T.cena.background = new THREE.Color(0xe6dbc1); T.cena.fog = new THREE.Fog(0xe6dbc1, 1600, 3200); T.giro = 0; T.dist = 950; T.alvo.set(500, 0, 520); }
  ajustar();
}
export function ajustar() {
  if (!T.renderer) return; const c = T.renderer.domElement, w = c.clientWidth || innerWidth, h = c.clientHeight || innerHeight;
  T.renderer.setSize(w, h, false); T.cam.aspect = w / h; T.cam.updateProjectionMatrix();
}
// ---------------- camadas ----------------
function desenharLinhas() {
  cxLin.clearRect(0, 0, TC, TH);
  cxLin.lineJoin = "round"; cxLin.lineCap = "round";
  // costura entre as localidades
  cxLin.strokeStyle = "rgba(70,45,25,0.55)"; cxLin.lineWidth = 1.6; cxLin.setLineDash([4, 3]);
  for (const p of caminhos) cxLin.stroke(p);
  cxLin.setLineDash([]); cxLin.strokeStyle = "rgba(45,28,15,0.85)"; cxLin.lineWidth = 3.2; cxLin.stroke(T.limite);
  texLin && (texLin.needsUpdate = true);
}
function corRGB(hex) { const n = parseInt(hex.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function escurecer(hex, f) { const [r, g, b] = corRGB(hex); return `rgb(${r * f | 0},${g * f | 0},${b * f | 0})`; }
// pinta uma localidade inteira (final da aquarela)
function pintar(i, hex, cuidada) {
  const p = caminhos[i]; cxCor.save(); cxCor.clip(p);
  const l = LOC()[i], cx = l.cx * k, cy = l.cy * k;
  const g = cxCor.createRadialGradient(cx, cy, 2, cx, cy, 90);
  g.addColorStop(0, hex + "f0"); g.addColorStop(1, hex + "d8");
  cxCor.fillStyle = g; cxCor.fillRect(0, 0, TC, TH);
  // borda mais escura, como pigmento que se acumula na aquarela
  cxCor.strokeStyle = escurecer(hex, 0.7); cxCor.globalAlpha = 0.9; cxCor.lineWidth = 5; cxCor.stroke(p);
  if (cuidada) { cxCor.globalAlpha = 0.35; cxCor.strokeStyle = "#fffbe8"; cxCor.lineWidth = 2; cxCor.setLineDash([2, 5]); cxCor.stroke(p); cxCor.setLineDash([]); }
  cxCor.restore();
}
export function pintarTudo(dono, cuid, cores = T.cor) {
  cxCor.clearRect(0, 0, TC, TH);
  for (const [i, e] of Object.entries(dono || {})) if (cores[e]) pintar(+i, cores[e], cuid && cuid[i]);
  texCor && (texCor.needsUpdate = true);
}
// animação: a cor escorre do centro para as bordas
export function aquarela(i, hex, aoFim) {
  const l = LOC()[i]; const blobs = Array.from({ length: 22 }, (_, n) => ({ a: n / 22 * Math.PI * 2 + Math.random() * 0.3, f: 0.65 + Math.random() * 0.6 }));
  T.anim.push({ i, hex, t0: performance.now(), dur: 1500, blobs, aoFim, cx: l.cx * k, cy: l.cy * k, R: Math.sqrt(l.area) * 26 * k + 60 });
}
export function apagar(i, aoFim) { T.anim.push({ i, apagar: true, t0: performance.now(), dur: 1100, aoFim }); }
function animar(agora) {
  if (!T.anim.length) return;
  for (const a of [...T.anim]) {
    const t = Math.min(1, (agora - a.t0) / a.dur), p = caminhos[a.i];
    cxCor.save(); cxCor.clip(p);
    if (a.apagar) { cxCor.globalCompositeOperation = "destination-out"; cxCor.globalAlpha = 0.18; cxCor.fillStyle = "#000"; cxCor.fillRect(0, 0, TC, TH); }
    else {
      const r = a.R * (0.15 + 0.95 * t * t * (3 - 2 * t));
      for (const b of a.blobs) {
        const x = a.cx + Math.cos(b.a) * r * 0.55 * b.f, y = a.cy + Math.sin(b.a) * r * 0.55 * b.f, rr = r * 0.6 * b.f;
        const g = cxCor.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, a.hex + "40"); g.addColorStop(0.75, a.hex + "26"); g.addColorStop(1, a.hex + "00");
        cxCor.fillStyle = g; cxCor.beginPath(); cxCor.arc(x, y, rr, 0, Math.PI * 2); cxCor.fill();
      }
    }
    cxCor.restore();
    if (t >= 1) { T.anim.splice(T.anim.indexOf(a), 1); if (a.apagar) { cxCor.save(); cxCor.clip(p); cxCor.clearRect(0, 0, TC, TH); cxCor.restore(); } else pintar(a.i, a.hex); a.aoFim && a.aoFim(); }
  }
  texCor.needsUpdate = true;
}
// destaques: seleção, alcançáveis e área de crise
export function destacar({ selec = T.selec, marcados = T.marcados, crise = T.crise, criseTipo = T.criseTipo, alvoToque = null } = {}) {
  T.selec = selec; T.marcados = marcados; T.crise = crise; T.criseTipo = criseTipo;
  cxFx.clearRect(0, 0, TC, TH);
  if (crise && crise.length) {
    const cor = { enchente: "#2b6cb0", deslizamento: "#8b5a2b", fogo: "#d9480f", seca: "#c9a227", lixo: "#6f6a2c" }[criseTipo] || "#c0392b";
    for (const i of crise) { cxFx.save(); cxFx.clip(caminhos[i]); cxFx.fillStyle = cor + "a0"; cxFx.fillRect(0, 0, TC, TH); cxFx.restore(); cxFx.strokeStyle = cor; cxFx.lineWidth = 4; cxFx.stroke(caminhos[i]); }
  }
  cxFx.setLineDash([7, 5]); cxFx.lineWidth = 3; cxFx.strokeStyle = "rgba(255,250,235,0.95)";
  for (const i of marcados || []) cxFx.stroke(caminhos[i]);
  cxFx.setLineDash([]);
  if (selec >= 0 && caminhos[selec]) { cxFx.save(); cxFx.clip(caminhos[selec]); cxFx.fillStyle = "rgba(255,248,220,0.35)"; cxFx.fillRect(0, 0, TC, TH); cxFx.restore(); cxFx.lineWidth = 5; cxFx.strokeStyle = "#fffaf0"; cxFx.stroke(caminhos[selec]); cxFx.lineWidth = 2; cxFx.strokeStyle = "#2a1c10"; cxFx.stroke(caminhos[selec]); }
  texFx && (texFx.needsUpdate = true);
}
// ---------------- líderes ----------------
export function posicionarLider(id, i, escala = 1) {
  const L = T.lideres[id]; if (!L) return; const l = LOC()[i]; if (!l) { if (L.sprite) L.sprite.visible = false; return; }
  if (!L.sprite) { L.sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: L.tex, depthTest: true, transparent: true })); L.sprite.center.set(0.5, 0.02); T.cena.add(L.sprite); }
  const h = 46 * escala; L.sprite.scale.set(h * L.asp, h, 1); L.sprite.position.set(l.cx, altura(l.cx, l.cy) + 1, l.cy); L.sprite.visible = true;
}
export function esconderLideres() { for (const L of Object.values(T.lideres)) if (L.sprite) L.sprite.visible = false; }
// ---------------- câmera e controles ----------------
export function focar(i, dist) { const l = LOC()[i]; if (!l) return; T.voo = { de: T.alvo.clone(), para: new THREE.Vector3(l.cx, altura(l.cx, l.cy), l.cy), d0: T.dist, d1: dist || T.dist, t0: performance.now(), dur: 900 }; }
export function visaoGeral() { T.voo = { de: T.alvo.clone(), para: new THREE.Vector3(500, 0, 470), d0: T.dist, d1: 1350, t0: performance.now(), dur: 900 }; }
function controles(cv) {
  const toques = new Map(); let arrasto = null, pinca = null, moveu = 0;
  cv.style.touchAction = "none";
  cv.addEventListener("pointerdown", e => { if (T.modo === "maquete") return; cv.setPointerCapture(e.pointerId); toques.set(e.pointerId, { x: e.clientX, y: e.clientY }); moveu = 0; T.voo = null;
    if (toques.size === 1) arrasto = { x: e.clientX, y: e.clientY, alvo: T.alvo.clone() };
    else if (toques.size === 2) { const [a, b] = [...toques.values()]; pinca = { d: Math.hypot(a.x - b.x, a.y - b.y), dist: T.dist, ang: Math.atan2(b.y - a.y, b.x - a.x), giro: T.giro }; arrasto = null; } });
  cv.addEventListener("pointermove", e => { if (!toques.has(e.pointerId)) return; toques.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinca && toques.size === 2) { const [a, b] = [...toques.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); T.dist = Math.max(180, Math.min(1700, pinca.dist * pinca.d / d)); T.giro = pinca.giro - (Math.atan2(b.y - a.y, b.x - a.x) - pinca.ang); moveu += 10; }
    else if (arrasto) { const dx = e.clientX - arrasto.x, dy = e.clientY - arrasto.y; moveu = Math.max(moveu, Math.hypot(dx, dy)); const f = T.dist / (cv.clientHeight || 600) * 1.25; const c = Math.cos(T.giro), s = Math.sin(T.giro);
      T.alvo.x = Math.max(0, Math.min(DW, arrasto.alvo.x - (dx * c + dy * s) * f)); T.alvo.z = Math.max(0, Math.min(DH, arrasto.alvo.z - (-dx * s + dy * c) * f)); } });
  const fim = e => { const era = toques.size; toques.delete(e.pointerId); if (toques.size < 2) pinca = null; if (!toques.size) { if (era === 1 && moveu < 8 && arrasto) tocar(e); arrasto = null; } };
  cv.addEventListener("pointerup", fim); cv.addEventListener("pointercancel", fim);
  cv.addEventListener("wheel", e => { if (T.modo === "maquete") return; e.preventDefault(); T.voo = null; T.dist = Math.max(180, Math.min(1700, T.dist * (1 + Math.sign(e.deltaY) * 0.12))); }, { passive: false });
}
const ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
export function pontoNaTela(cx, cy) {
  const r = T.renderer.domElement.getBoundingClientRect(); v2.set((cx - r.left) / r.width * 2 - 1, -(cy - r.top) / r.height * 2 + 1);
  ray.setFromCamera(v2, T.cam); const h = ray.intersectObject(T.terreno)[0]; return h ? { x: h.point.x, z: h.point.z } : null;
}
export function localidadeEm(x, z) { for (let i = 0; i < caminhos.length; i++) if (cxLin.isPointInPath(caminhos[i], x * k, z * k)) return i; return -1; }
function tocar(e) { const p = pontoNaTela(e.clientX, e.clientY); if (!p) return; const i = localidadeEm(p.x, p.z); T.cbToque && T.cbToque(i, p); }
// ---------------- rótulos ----------------
const vp = new THREE.Vector3();
export function telaDe(x, y, z) { vp.set(x, y, z).project(T.cam); const c = T.renderer.domElement; return { x: (vp.x + 1) / 2 * c.clientWidth, y: (1 - vp.y) / 2 * c.clientHeight, atras: vp.z > 1 }; }
// ---------------- quadro ----------------
let ult = performance.now();
function quadro(agora) {
  requestAnimationFrame(quadro); const dt = Math.min(0.05, (agora - ult) / 1000); ult = agora;
  T.pulso.value = Math.sin(agora / 260);
  if (T.voo) { const t = Math.min(1, (agora - T.voo.t0) / T.voo.dur), s = t * t * (3 - 2 * t); T.alvo.lerpVectors(T.voo.de, T.voo.para, s); T.dist = T.voo.d0 + (T.voo.d1 - T.voo.d0) * s; if (t >= 1) T.voo = null; }
  if (T.modo === "maquete") { T.giro += dt * 0.12; T.alvo.set(500, 0, 490); T.dist = 1650; }
  const y = altura(T.alvo.x, T.alvo.z) * 0.6, inc = T.modo === "maquete" ? 0.78 : T.inc;
  T.cam.position.set(T.alvo.x + Math.sin(T.giro) * Math.cos(inc) * T.dist, y + Math.sin(inc) * T.dist, T.alvo.z + Math.cos(T.giro) * Math.cos(inc) * T.dist);
  T.cam.lookAt(T.alvo.x, y, T.alvo.z);
  animar(agora);
  T.renderer.render(T.cena, T.cam);
  T.aoQuadro && T.aoQuadro(dt);
}
export function quadroUnico() { T.renderer.render(T.cena, T.cam); }
