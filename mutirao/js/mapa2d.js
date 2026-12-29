// ===== MUTIRÃO MACACU · MAPA EM BLOCOS (mapa do jogo, minimapa e escolha da casa) =====
// Desenhado a partir dos próprios dados do jogo (uso da terra, relevo e rios do Atlas), em pixels grandes.
import { M, S, MUNDO, ROD, altitude, bacia, rioNomeado } from "./mapa.js";

let base = null; const PXU = S * 2; // unidades de jogo por pixel do mapa
export function baseMapa() {
  if (base) return base;
  const C = MUNDO.cores, w = Math.ceil(M.W / PXU), h = Math.ceil(M.H / PXU), c = document.createElement("canvas"); c.width = w; c.height = h;
  const x = c.getContext("2d"), img = x.createImageData(w, h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const gx = i * PXU + PXU / 2, gz = j * PXU + PXU / 2, cx = Math.min(C.w - 1, Math.floor(gx / S)), cz = Math.min(C.h - 1, Math.floor(gz / S)), q = (cz * C.w + cx) * 4, k = (j * w + i) * 4;
    let r = C.px[q], g = C.px[q + 1], b = C.px[q + 2];
    if (b > 140 && b > r + 35 && b > g + 5 && !rioNomeado(gx, gz)) { const q2 = (cz * C.w + Math.min(C.w - 1, cx + 2)) * 4; r = C.px[q2] > 150 && C.px[q2 + 2] > 140 ? 120 : C.px[q2]; g = C.px[q2] > 150 && C.px[q2 + 2] > 140 ? 185 : C.px[q2 + 1]; b = C.px[q2] > 150 && C.px[q2 + 2] > 140 ? 90 : C.px[q2 + 2]; }
    // estradas pintadas na imagem (asfalto cinza e terra marrom-escura): o mapa desenha as vias pelo traçado, então aqui vira chão
    if ((r === 120 && g === 120 && b === 130) || (r === 150 && g === 120 && b === 90)) { const viz = [[1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0], [0, 2], [0, -2]];
      let ok = false; for (const [a, bb] of viz) { const xx = Math.min(C.w - 1, Math.max(0, cx + a)), zz = Math.min(C.h - 1, Math.max(0, cz + bb)), q3 = (zz * C.w + xx) * 4, R3 = C.px[q3], G3 = C.px[q3 + 1], B3 = C.px[q3 + 2];
        if (!((R3 === 120 && G3 === 120 && B3 === 130) || (R3 === 150 && G3 === 120 && B3 === 90))) { r = R3; g = G3; b = B3; ok = true; break; } }
      if (!ok) { r = 150; g = 190; b = 110; } }
    const fora = !bacia(gx, gz);
    const a0 = altitude(gx, gz), sh = Math.max(-1, Math.min(1, (altitude(gx - PXU, gz - PXU) - a0) / 60));
    const f = fora ? 0.55 : 1 + sh * 0.18 + Math.min(0.12, a0 / 15000);
    if (fora) { const m = (r + g + b) / 3; r = r * 0.4 + m * 0.6; g = g * 0.4 + m * 0.6; b = b * 0.4 + m * 0.6; }
    img.data[k] = Math.min(255, r * f); img.data[k + 1] = Math.min(255, g * f); img.data[k + 2] = Math.min(255, b * f); img.data[k + 3] = 255;
  }
  x.putImageData(img, 0, 0);
  // rios principais mais grossos
  x.strokeStyle = "#3f9ae0"; x.lineWidth = 1.6; x.lineJoin = "round";
  for (const r of M.D.rios) { x.beginPath(); r.p.forEach((p, i) => { const X = p[0] * S / PXU, Z = p[1] * S / PXU; i ? x.lineTo(X, Z) : x.moveTo(X, Z); }); x.stroke(); }
  base = c; return c;
}
// desenha o mapa numa tela: vista = { cx, cz, esc (pixels de tela por unidade de jogo) }
export function desenharMapa(ctx, w, h, vista, marcas = []) {
  const b = baseMapa(), e = vista.esc, ox = w / 2 - vista.cx * e, oy = h / 2 - vista.cz * e;
  ctx.imageSmoothingEnabled = false; ctx.fillStyle = "#4a6a3a"; ctx.fillRect(0, 0, w, h);
  ctx.drawImage(b, ox, oy, M.W * e, M.H * e);
  const P = (x, z) => [ox + x * e, oy + z * e];
  // rodovias por cima do mapa (RJ-116 e RJ-122 asfaltadas; RJ-120 e RJ-126 de terra) e as avenidas de acesso
  ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
  // primeiro as ruas e estradas, depois as rodovias por cima
  for (const camada of [0, 1]) for (const r of ROD.lista) { if (!!r.rod !== !!camada) continue;
    let fora = true; for (const [x, z] of r.q) { const [a, b2] = P(x, z); if (a > -20 && b2 > -20 && a < w + 20 && b2 < h + 20) { fora = false; break; } } if (fora) continue;
    ctx.beginPath(); r.q.forEach(([x, z], i) => { const [a, b2] = P(x, z); i ? ctx.lineTo(a, b2) : ctx.moveTo(a, b2); });
    if (r.rod) { ctx.lineWidth = Math.max(r.pav ? 2.5 : 1.8, r.hw * 2 * e); ctx.strokeStyle = r.pav ? "#d9772f" : "#b9935e"; ctx.setLineDash(r.pav ? [] : [6, 4]); }
    else { ctx.lineWidth = Math.max(1, r.hw * 2 * e); ctx.strokeStyle = r.cl === 6 ? "#c9a66b" : "#e8e4da"; ctx.setLineDash([]); }
    ctx.stroke(); }
  ctx.setLineDash([]);
  if (e > 0.12 && w > 260) { ctx.font = "900 11px Nunito, sans-serif"; ctx.textAlign = "center"; const vistos = new Set();
    for (const r of ROD.lista) { if (!r.rod) continue; for (let i = 60; i < r.p.length; i += Math.max(60, Math.round(260 / e / 2))) { const [x, y] = P(...r.p[i]); if (x < 0 || y < 0 || x > w || y > h) continue; const k = r.n + Math.round(x / 120) + "," + Math.round(y / 120); if (vistos.has(k)) continue; vistos.add(k);
      const tw = ctx.measureText(r.n).width + 8; ctx.fillStyle = "#fff"; ctx.strokeStyle = "#1d2a22"; ctx.lineWidth = 1.5; ctx.fillRect(x - tw / 2, y - 8, tw, 15); ctx.strokeRect(x - tw / 2, y - 8, tw, 15); ctx.fillStyle = "#1d2a22"; ctx.fillText(r.n, x, y + 4); } } }
  // caminho pelas estradas até o destino (GPS)
  if (vista.rota && vista.rota.length > 1) { ctx.beginPath(); vista.rota.forEach(([x, z], i) => { const [a, b2] = P(x, z); i ? ctx.lineTo(a, b2) : ctx.moveTo(a, b2); });
    ctx.setLineDash([]); ctx.lineWidth = 6; ctx.strokeStyle = "rgba(29,42,34,.75)"; ctx.stroke(); ctx.lineWidth = 3.2; ctx.strokeStyle = "#ffd23b"; ctx.stroke(); }
  ctx.restore();
  for (const m of marcas) { let [x, y] = P(m.x, m.z);
    // a estrela da missão não some: fora da tela, fica presa na borda, na direção certa
    if (m.borda && (x < 10 || y < 10 || x > w - 10 || y > h - 10)) { const cx = w / 2, cy = h / 2, dx = x - cx, dy = y - cy, k = Math.min((w / 2 - 12) / Math.max(1e-6, Math.abs(dx)), (h / 2 - 12) / Math.max(1e-6, Math.abs(dy))); x = cx + dx * k; y = cy + dy * k; desenharMarca(ctx, x, y, { ...m, tam: (m.tam || 6) * 0.85 }); continue; }
    if (x < -40 || y < -40 || x > w + 40 || y > h + 40) continue; desenharMarca(ctx, x, y, m); }
  return { ox, oy, e, P };
}
function desenharMarca(ctx, x, y, m) {
  const s = m.tam || 6;
  if (m.tipo === "eu") { ctx.save(); ctx.translate(x, y); ctx.rotate(m.rot || 0); ctx.fillStyle = "#ffd23b"; ctx.strokeStyle = "#1d2a22"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(7, 7); ctx.lineTo(0, 3); ctx.lineTo(-7, 7); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); return; }
  if (m.tipo === "texto") { ctx.font = `900 ${m.f || 11}px Nunito, sans-serif`; ctx.textAlign = "center"; ctx.lineWidth = 3; ctx.strokeStyle = "rgba(20,30,24,.8)"; ctx.strokeText(m.txt, x, y); ctx.fillStyle = m.cor || "#fff"; ctx.fillText(m.txt, x, y); return; }
  ctx.fillStyle = m.cor || "#fff"; ctx.strokeStyle = "#1d2a22"; ctx.lineWidth = 2;
  if (m.forma === "casa") { ctx.beginPath(); ctx.moveTo(x, y - s - 3); ctx.lineTo(x + s + 2, y - 1); ctx.lineTo(x + s, y - 1); ctx.lineTo(x + s, y + s); ctx.lineTo(x - s, y + s); ctx.lineTo(x - s, y - 1); ctx.lineTo(x - s - 2, y - 1); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  else if (m.forma === "quadrado") { ctx.fillRect(x - s / 2, y - s / 2, s, s); ctx.strokeRect(x - s / 2, y - s / 2, s, s); }
  else if (m.forma === "x") { ctx.strokeStyle = m.cor; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - s, y - s); ctx.lineTo(x + s, y + s); ctx.moveTo(x + s, y - s); ctx.lineTo(x - s, y + s); ctx.stroke(); }
  else if (m.forma === "onibus") { ctx.beginPath(); ctx.roundRect(x - s, y - s * 0.75, s * 2, s * 1.5, 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#fff"; ctx.fillRect(x - s * 0.65, y - s * 0.45, s * 1.3, s * 0.45); ctx.fillStyle = "#1d2a22"; ctx.fillRect(x - s * 0.6, y + s * 0.5, s * 0.35, s * 0.3); ctx.fillRect(x + s * 0.25, y + s * 0.5, s * 0.35, s * 0.3); }
  else if (m.forma === "fogo") { // chama: laranja por fora, amarela por dentro, com borda escura para aparecer em cima da mata
    const ch = (k, cor) => { ctx.beginPath(); ctx.moveTo(x, y - s * 1.5 * k); ctx.bezierCurveTo(x + s * 0.9 * k, y - s * 0.5 * k, x + s * 0.8 * k, y + s * 0.8 * k, x, y + s * 0.8 * k); ctx.bezierCurveTo(x - s * 0.8 * k, y + s * 0.8 * k, x - s * 0.9 * k, y - s * 0.5 * k, x, y - s * 1.5 * k); ctx.fillStyle = cor; ctx.fill(); };
    ctx.lineWidth = 2; ch(1, "#ff5a1a"); ctx.strokeStyle = "#3a1a0a"; ctx.stroke(); ch(0.55, "#ffd23b"); }
  else if (m.forma === "estrela") { ctx.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? s * 0.45 : s * 1.1, a = i / 10 * Math.PI * 2 - Math.PI / 2; i ? ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r) : ctx.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.stroke(); }
  else { ctx.beginPath(); ctx.arc(x, y, s / 2 + 1, 0, 7); ctx.fill(); ctx.stroke(); }
  if (m.txt) { ctx.font = "900 11px Nunito, sans-serif"; ctx.textAlign = "center"; ctx.lineWidth = 3; ctx.strokeStyle = "rgba(20,30,24,.85)"; ctx.strokeText(m.txt, x, y - s - 4); ctx.fillStyle = "#fff"; ctx.fillText(m.txt, x, y - s - 4); }
}
