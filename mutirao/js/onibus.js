// ===== MUTIRÃO MACACU · O VERDINHO =====
// O ônibus verde que liga as localidades do município. No ponto de ônibus, dá para pegar o verdinho como
// passageiro (viagem rápida) ou ser o MOTORISTA: escolher uma linha com 3 paradas, dirigir pelas estradas,
// parar nos pontos, pegar e deixar passageiros e receber pelo trabalho. O verdinho é tarifa zero: passageiro não paga. Na estrada o ônibus anda bem; no pasto,
// devagar; na mata e na água não passa. No mutirão online, os colegas veem o verdinho passando.
import { M, S, classe, rodoviaEm, pontoRodovia, rotaPelasVias, NUCLEOS, alturaNat } from "./mapa.js";
import { THREE, R, chao } from "./motor.js";
import { G, esc, aviso, fala, som, salvarEu } from "./estado.js";
const $ = s => document.querySelector(s);

const lam = c => new THREE.MeshLambertMaterial({ color: c });
const bx = (g, w, h, d, c, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), lam(c)); m.position.set(x, y, z); g.add(m); return m; };
let texLetreiro = null;
function letreiro(txt) {
  const c = document.createElement("canvas"); c.width = 256; c.height = 48; const x = c.getContext("2d");
  x.fillStyle = "#111"; x.fillRect(0, 0, 256, 48); x.fillStyle = "#ffb52e"; x.font = "bold 26px Nunito, sans-serif"; x.textAlign = "center"; x.fillText(txt.toUpperCase().slice(0, 18), 128, 33);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
// pintura do verdinho (como os ônibus de verdade do município): verde em degradê com faixas diagonais claras,
// "Nosso Verdinho", "Bora, Bora!" e "Tarifa Zero". Uma textura para cada lado e outra para a traseira.
const texPint = {};
function pintura(tipo) {
  if (texPint[tipo]) return texPint[tipo];
  const lado = tipo !== "tras", traseiraNaDireita = tipo === "ladoE", c = document.createElement("canvas"); c.width = lado ? 1024 : 384; c.height = lado ? 220 : 300; const x = c.getContext("2d"), W = c.width, H = c.height;
  const gr = x.createLinearGradient(0, 0, W, H); gr.addColorStop(0, "#0f7a2e"); gr.addColorStop(0.5, "#2fa63a"); gr.addColorStop(1, "#8fd13a"); x.fillStyle = gr; x.fillRect(0, 0, W, H);
  // faixas diagonais mais claras
  x.globalAlpha = 0.28; x.fillStyle = "#c8f05a";
  for (const [a, w] of [[0.18, 0.16], [0.46, 0.1], [0.68, 0.22]]) { x.beginPath(); x.moveTo(W * a, H); x.lineTo(W * (a + 0.12), 0); x.lineTo(W * (a + 0.12 + w), 0); x.lineTo(W * (a + w), H); x.fill(); }
  x.globalAlpha = 1; x.textAlign = "center"; x.shadowColor = "rgba(0,40,10,.45)"; x.shadowBlur = 6;
  if (lado) {
    x.fillStyle = "#fff"; x.font = "900 70px Montserrat, Nunito, sans-serif"; x.fillText("Nosso Verdinho", W * 0.47, 92);
    x.fillStyle = "#c8f05a"; x.font = "italic 800 62px Nunito, cursive, sans-serif"; x.fillText("Bora, Bora!", W * 0.5, 165);
    x.fillStyle = "#fff"; x.font = "800 34px Nunito, sans-serif"; x.fillText("Tarifa Zero", W * (traseiraNaDireita ? 0.86 : 0.14), 200);   // perto da traseira, longe da porta
  } else {
    x.fillStyle = "#fff"; x.font = "900 44px Montserrat, Nunito, sans-serif"; x.fillText("Nosso Verdinho", W / 2, 90);
    x.fillStyle = "#c8f05a"; x.font = "italic 800 52px Nunito, cursive, sans-serif"; x.fillText("Bora, Bora!", W / 2, 158);
    x.fillStyle = "#fff"; x.font = "800 34px Nunito, sans-serif"; x.fillText("Tarifa Zero", W / 2, 222);
  }
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; texPint[tipo] = tx; return tx;
}
const plano = (g, w, h, tex, x, y, z, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map: tex })); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); return m; };
// modelo do verdinho (em blocos): carroceria verde, janelas escuras, pintura com o nome, rodas e letreiro na frente
export function modeloVerdinho(destino = "Cachoeiras") {
  const g = new THREE.Group(), L = 7, W = 2.5;
  bx(g, W, 2.2, L, 0x2a9a3c, 0, 1.55, 0);                 // carroceria
  bx(g, W + 0.02, 0.38, L + 0.02, 0xc9cdd0, 0, 0.55, 0);  // saia cinza embaixo (para-choque)
  bx(g, W - 0.1, 0.12, L - 0.2, 0x8fd13a, 0, 2.7, 0);     // teto verde-limão
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) bx(g, 0.04, 0.72, 1.3, 0x2b3a38, s * (W / 2 + 0.01), 2.05, -2.45 + i * 1.6);   // janelas escuras
  bx(g, W - 0.4, 0.95, 0.04, 0x3b5a5a, 0, 1.95, -L / 2 - 0.01);   // para-brisa (frente = -z)
  bx(g, W - 0.6, 0.6, 0.04, 0x2b3a38, 0, 2.3, L / 2 + 0.01);     // vidro de trás
  // pintura: laterais (abaixo das janelas) e traseira
  plano(g, L - 0.6, 1.0, pintura("lado"), W / 2 + 0.03, 1.2, 0.1, Math.PI / 2);
  plano(g, L - 0.6, 1.0, pintura("ladoE"), -W / 2 - 0.03, 1.2, 0.1, -Math.PI / 2);
  plano(g, W - 0.3, 1.15, pintura("tras"), 0, 1.35, L / 2 + 0.03, 0);
  const lt = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.32, 0.05), new THREE.MeshBasicMaterial({ map: letreiro(destino) })); lt.position.set(0, 2.55, -L / 2 - 0.02); lt.name = "letreiro"; g.add(lt);
  for (const s of [-1, 1]) { bx(g, 0.3, 0.2, 0.05, 0xfff2b0, s * 0.85, 0.9, -L / 2 - 0.02); bx(g, 0.3, 0.32, 0.05, 0xd8342a, s * 0.95, 1.0, L / 2 + 0.04); }
  const porta = bx(g, 0.04, 1.6, 0.9, 0x1d1d22, W / 2 + 0.04, 1.3, -2.75); porta.name = "porta";   // porta da frente (lado direito)
  for (const s of [-1, 1]) for (const z of [-2.3, 2.3]) { const r = bx(g, 0.35, 0.8, 0.8, 0x1d1d22, s * (W / 2 - 0.1), 0.4, z); r.name = "roda"; }
  return g;
}

// ---------------- dirigir ----------------
let bus = null;            // { g, x, z, y, yaw, v, paradas: [{loc,x,z}], i, passageiros, ganhos }
export const dirigindo = () => !!bus;
import { posLoc } from "./npcs.js";
const posPonto = n => M.D.locs.some(q => q.n === n) ? (([x, z]) => [x + 4, z + 3])(posLoc(n)) : null;
// localidades perto da RJ-116 ou da RJ-122 têm o ponto do verdinho na beira da rodovia
const PONTOS = new Map();
export function pontoRodoviaDe(n) {
  if (PONTOS.has(n)) return PONTOS.get(n); const p = posPonto(n); let out = null;
  // perto da RJ-116 ou da RJ-122, o ponto fica na rodovia; senão, na rua ou estrada mais perto da localidade
  if (p) { const q = ["RJ-116", "RJ-122"].map(r => pontoRodovia(p[0], p[1], r, 260)).filter(Boolean).sort((a, b) => a.d - b.d)[0] || pontoRodovia(p[0], p[1], null, 800);
    if (q) { const r = q.r, j = Math.min(q.i + 1, r.p.length - 1), i0 = j === q.i ? q.i - 1 : q.i, dx = r.p[j][0] - r.p[i0][0], dz = r.p[j][1] - r.p[i0][1], L = Math.hypot(dx, dz) || 1, nx = -dz / L, nz = dx / L;
      const lado = (p[0] - q.x) * nx + (p[1] - q.z) * nz >= 0 ? 1 : -1;   // do lado da localidade
      out = { rod: r.n, r, lado, i: q.i, x: q.x + nx * lado * (r.hw - 1.3), z: q.z + nz * lado * (r.hw - 1.3), abrigo: [q.x + nx * lado * (r.hw + 2.2), q.z + nz * lado * (r.hw + 2.2)], yaw: Math.atan2(-dx, -dz) }; } }
  PONTOS.set(n, out); return out;
}
const pontoParada = n => { const q = pontoRodoviaDe(n); return q ? [q.x, q.z] : posPonto(n); };
// linha: da localidade atual, 3 paradas seguidas, cada uma a uma distância boa da anterior
// linhas troncais: RJ-116 ligando Sede, Setenta, Japuíba e Papucaia; RJ-122 (Rio-Friburgo) do Setenta a Maraporã
const TRONCO = ["Sede", "Setenta", "Japuíba", "Papucaia"];
export function linhasDe(loc) {
  const a = M.D.locs.find(q => q.n === loc); if (!a) return [];
  const linhas = [], k = TRONCO.indexOf(loc);
  if (k >= 0) { if (k < TRONCO.length - 1) linhas.push(Object.assign(TRONCO.slice(k + 1), { via: "RJ-116" })); if (k > 0) linhas.push(Object.assign(TRONCO.slice(0, k).reverse(), { via: "RJ-116" }));
    const ate = k <= 1 ? TRONCO.slice(k + 1, 2) : TRONCO.slice(1, k).reverse(); linhas.push(Object.assign([...ate, "Maraporã"], { via: "RJ-116 e RJ-122" })); }
  if (loc === "Maraporã") linhas.push(Object.assign(["Setenta", "Sede"], { via: "RJ-122 e RJ-116" }), Object.assign(["Setenta", "Japuíba", "Papucaia"], { via: "RJ-122 e RJ-116" }));
  for (let k = 0; k < 3; k++) {
    let atual = a; const usadas = new Set([a.n]), par = [];
    for (let s = 0; s < 3; s++) {
      const cand = M.D.locs.filter(l => !usadas.has(l.n)).map(l => ({ l, d: Math.hypot(l.x - atual.x, l.y - atual.y) * S })).filter(c => c.d > 120 && c.d < 700).sort((x, y) => x.d - y.d);
      if (!cand.length) break; const esc1 = cand[Math.min(cand.length - 1, k + s % 2)]; usadas.add(esc1.l.n); par.push(esc1.l.n); atual = esc1.l;
    }
    if (par.length >= 2 && !linhas.some(L => L.join() === par.join())) linhas.push(par);
  }
  return linhas.slice(0, 5);
}
let SOL = () => false; export const definirSolido = f => { SOL = f; };
// cabe o ônibus aqui? (largura de 2,4 blocos, altura de 2,6)
function livre(x, z, yaw, y) { for (const l of [-1.1, 0, 1.1]) { const qx = Math.floor(x + Math.cos(yaw) * l), qz = Math.floor(z - Math.sin(yaw) * l); for (const dy of [0.3, 1.3, 2.3]) if (SOL(qx, Math.floor(y + dy), qz)) return false; } return true; }
// estrada mais perto do ponto, com espaço livre, virada para o lado que leva mais perto da próxima parada
function naEstrada(x0, z0, alvo) {
  const est = (x, z) => ESTRADA.has(classe(x, z)); let best = null;
  for (let r = 0; r <= 40; r += 2) { for (let a = 0; a < (r ? 24 : 1); a++) { const x = x0 + Math.cos(a * Math.PI / 12) * r, z = z0 + Math.sin(a * Math.PI / 12) * r; if (!est(x, z)) continue;
      const y0 = chao(x, z) + 1, rumo = Math.atan2(-(alvo[0] - x), -(alvo[1] - z));
      for (let k = 0; k < 16; k++) { const yaw = k * Math.PI / 8, fx = -Math.sin(yaw), fz = -Math.cos(yaw); let n = 0;
        for (let d = -3; d <= 12; d += 1.5) { const px = x + fx * d, pz = z + fz * d; if (est(px, pz) && Math.abs(chao(px, pz) + 1 - y0) < 1.5 && livre(px, pz, yaw, y0)) n++; else if (d >= -3 && d <= 4) { n = -99; break; } }
        const nota = n - (1 - Math.cos(yaw - rumo)) * 2 - r * 0.05; if (n > 4 && (!best || nota > best.nota)) best = { x, z, yaw, nota }; } }
    if (best && r >= 6) break; }
  return best ? [best.x, best.z, best.yaw] : [x0, z0, Math.atan2(-(alvo[0] - x0), -(alvo[1] - z0))];
}
export function comecarDirigir(locAtual, paradas) {
  const p = pontoParada(locAtual); if (!p) return;
  const alvo = pontoParada(paradas[0]), q = pontoRodoviaDe(locAtual);
  // na rodovia, o ônibus já sai na pista, virado para a próxima parada
  let x, z, yaw; if (q) { x = q.x; z = q.z; yaw = q.yaw; const fx = -Math.sin(yaw), fz = -Math.cos(yaw); if (fx * (alvo[0] - x) + fz * (alvo[1] - z) < 0) yaw += Math.PI; } else [x, z, yaw] = naEstrada(p[0], p[1], alvo);
  // vira para o lado em que o caminho pelas estradas começa (não necessariamente o lado da parada em linha reta)
  const rt = rotaPelasVias(x, z, alvo[0], alvo[1]); if (rt && rt.length > 2) { const k = rt.findIndex(pt => Math.hypot(pt[0] - x, pt[1] - z) > 6); if (k > 0) { const ry = Math.atan2(-(rt[k][0] - x), -(rt[k][1] - z)); if (q) { let d = ry - q.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); yaw = Math.abs(d) < Math.PI / 2 ? q.yaw : q.yaw + Math.PI; } else yaw = ry; } }
  bus = { g: modeloVerdinho(paradas[paradas.length - 1]), x, z, y: chao(x, z) + 1, yaw, v: 0, paradas: paradas.map(n => ({ loc: n, xz: pontoParada(n) })), i: 0, passageiros: 2 + Math.floor(Math.random() * 3), ganhos: 0, origem: locAtual, t: 0 };
  R.cena.add(bus.g); G.dirigindo = true; document.body.classList.add("dirigindo"); G.cam3Antes = G.cam3;
  const bt = $("#t-sair"); if (bt) bt.hidden = false;
  fala("Lontrilha", `Você é o motorista do <b>verdinho</b>! Linha ${esc(locAtual)} → ${paradas.map(esc).join(" → ")}. <b>W/S</b> (ou o controle) acelera e freia, <b>A/D</b> vira, <b>Espaço</b> freia forte. Na estrada o ônibus anda melhor. Pare perto de cada ponto para os passageiros subirem e descerem. <b>E</b> sai do ônibus.`, 12);
  som("ok");
}
export function sairDirigir(motivo) {
  if (!bus) return; R.cena.remove(bus.g);
  const e = G.eu; e.x = bus.x + Math.cos(bus.yaw) * 2.2; e.z = bus.z - Math.sin(bus.yaw) * 2.2; e.y = chao(e.x, e.z) + 1.3; e.vy = 0; G.reposicionar = true;
  if (motivo) aviso(motivo, "", 4); bus = null; G.dirigindo = false; G.alvoOnibus = null; G.rotaBus = null; document.body.classList.remove("dirigindo");
  const bt = $("#t-sair"); if (bt) bt.hidden = true; salvarEu();
}
const ESTRADA = new Set([6, 7, 8, 13]);
// chão do ônibus: superfície natural (o ônibus não sobe em telhado nem em árvore)
function chaoBus(x, z, yRef, solido) { for (let y = Math.floor(yRef) + 2; y >= Math.floor(yRef) - 5; y--) if (solido(Math.floor(x), y, Math.floor(z))) return y + 1; return chao(x, z) + 1; }
export function passoOnibus(dt, ctl, solido) {
  if (!bus) return; const b = bus; b.t += dt;
  const c = classe(b.x, b.z), naEstrada = ESTRADA.has(c), rv = naEstrada && rodoviaEm(b.x, b.z), naRodovia = rv && rv.d < rv.r.hw && rv.r.rod, max = naRodovia ? 15 : c === 7 ? 11 : naEstrada ? 8 : c === 2 || c === 3 || c === 4 || c === 10 || c === 12 ? 5 : 3;
  // acelerar, frear e virar
  const acel = ctl.fz > 0.1 ? 5 * ctl.fz : ctl.fz < -0.1 ? (b.v > 0.3 ? 9 : 3) * ctl.fz : 0;
  b.v += acel * dt; if (ctl.freio) b.v *= Math.max(0, 1 - dt * 4); if (!ctl.fz) b.v *= Math.max(0, 1 - dt * 0.7);
  b.v = Math.max(-3, Math.min(max, b.v)); if (b.v > max) b.v -= (b.v - max) * dt * 3;
  b.yaw -= ctl.fx * dt * Math.min(1.4, Math.max(0.45, Math.abs(b.v) * 0.25)) * Math.sign(b.v || 1);   // dá para manobrar devagar mesmo parado
  // GPS do verdinho: caminho pelas estradas até a próxima parada; sem mexer no volante, o ônibus segue esse caminho
  const pa0 = b.paradas[b.i];
  if (pa0 && (!b.rota || b.rotaPara !== b.i || (b.foraRota && b.t - (b.tRota || 0) > 3))) { b.rotaPara = b.i; b.tRota = b.t; b.rota = rotaPelasVias(b.x, b.z, pa0.xz[0], pa0.xz[1]); b.ri = 0; G.rotaBus = b.rota; }
  let guiado = false;
  if (b.rota && b.rota.length > 1) { const rt = b.rota; while (b.ri < rt.length - 1 && Math.hypot(rt[b.ri + 1][0] - b.x, rt[b.ri + 1][1] - b.z) < Math.hypot(rt[b.ri][0] - b.x, rt[b.ri][1] - b.z) + 0.5) b.ri++;
    const dRota = Math.hypot(rt[b.ri][0] - b.x, rt[b.ri][1] - b.z); b.foraRota = dRota > 25;
    if (!b.foraRota && Math.abs(ctl.fx) < 0.1 && Math.abs(b.v) > 0.3) { const olhar = 4 + Math.abs(b.v) * 0.55; let k = b.ri; while (k < rt.length - 1 && Math.hypot(rt[k][0] - b.x, rt[k][1] - b.z) < olhar) k++;
      let ax = rt[k][0], az = rt[k][1]; if (naRodovia && k < rt.length - 1) { const tx = rt[k + 1][0] - rt[k][0], tz = rt[k + 1][1] - rt[k][1], tl = Math.hypot(tx, tz) || 1, f = rv.r.hw * 0.45; ax += tz / tl * f; az -= tx / tl * f; }   // mão direita na rodovia
      let da = Math.atan2(-(ax - b.x), -(az - b.z)) - b.yaw; da = Math.atan2(Math.sin(da), Math.cos(da)); if (b.v < 0) da = 0;
      b.yaw += Math.max(-1, Math.min(1, da * 2.5)) * dt * 2.0; guiado = true;
      // curva fechada pela frente: o ônibus segura a velocidade sozinho
      const lim = Math.abs(da) > 1.2 ? 2 : Math.abs(da) > 0.7 ? 4 : Math.abs(da) > 0.35 ? 7 : 99; if (b.v > lim) b.v -= (b.v - lim) * Math.min(1, dt * 3); } }
  // ajuda na direção: sem mexer no volante, o ônibus acompanha a curva da estrada
  // na rodovia: segue o traçado (mira um ponto da pista mais à frente, na mão direita)
  if (guiado) { }
  else if (naRodovia && Math.abs(ctl.fx) < 0.1 && Math.abs(b.v) > 0.5) { const r = rv.r, fx0 = -Math.sin(b.yaw), fz0 = -Math.cos(b.yaw), i = rv.i, j = Math.min(i + 1, r.p.length - 1);
    const dir = (r.p[j][0] - r.p[i][0]) * fx0 + (r.p[j][1] - r.p[i][1]) * fz0 >= 0 ? 1 : -1, k = Math.max(0, Math.min(r.p.length - 1, i + dir * Math.ceil((5 + Math.abs(b.v) * 0.6) / 2)));
    const k2 = Math.max(0, Math.min(r.p.length - 1, k + dir)), tx = r.p[k2][0] - r.p[k][0], tz = r.p[k2][1] - r.p[k][1], tl = Math.hypot(tx, tz) || 1, faixa = r.hw * 0.45;
    const ax = r.p[k][0] - tz / tl * faixa * dir * -1, az = r.p[k][1] + tx / tl * faixa * dir * -1;   // mão direita da pista
    let da = Math.atan2(-(ax - b.x), -(az - b.z)) - b.yaw; da = Math.atan2(Math.sin(da), Math.cos(da)); if (b.v < 0) da = 0;
    b.yaw += Math.max(-1, Math.min(1, da * 2.5)) * dt * 1.8; }
  else if (naEstrada && Math.abs(ctl.fx) < 0.1 && (b.v > 1 || (b.bloq && ctl.fz > 0))) { let melhor = null;
    for (const da of (b.v > 6 ? [0, -0.25, 0.25, -0.5, 0.5] : [0, -0.25, 0.25, -0.5, 0.5, -0.8, 0.8, -1.2, 1.2, -1.57, 1.57])) { const y = b.yaw + da, d = 3 + b.v * 0.35; const qx = b.x - Math.sin(y) * d, qz = b.z - Math.cos(y) * d; if (ESTRADA.has(classe(qx, qz)) && livre(qx, qz, y, b.y + 0.2)) { melhor = da; break; } }
    if (melhor) b.yaw += Math.max(-1, Math.min(1, melhor * 2)) * dt * 1.6; }
  const fx = -Math.sin(b.yaw), fz = -Math.cos(b.yaw), nx = b.x + fx * b.v * dt, nz = b.z + fz * b.v * dt;
  // o que tem na frente: água funda, mata fechada, casa ou barranco alto param o ônibus
  const fr = Math.sign(b.v || 1) * 3.6, px = nx + fx * fr, pz = nz + fz * fr, cf = classe(px, pz), yf = chaoBus(px, pz, b.y, solido);
  // casa ou muro na altura da carroceria, em três pontos do para-choque
  const parede = !livre(px, pz, b.yaw, Math.max(b.y, yf) + 0.2) && !livre(px, pz, b.yaw, Math.max(b.y, yf) + 1);
  const bloqueio = cf === 5 ? "rio" : yf - b.y > (ESTRADA.has(cf) ? 2.7 : 1.6) ? "barranco" : parede ? "construção na frente" : null;   // na mata o ônibus só vai devagar (ele não derruba árvore: passa raspando)
  b.bloq = bloqueio;
  if (bloqueio && Math.abs(b.v) > 0.1) { b.v = 0; if (!b.avisou || b.t - b.avisou > 3) { b.avisou = b.t; aviso(`O verdinho não passa: ${bloqueio}. Dê ré (S) e procure a estrada.`, "", 2.5); } }
  else { b.x = nx; b.z = nz; }
  const yAlvo = chaoBus(b.x, b.z, b.y, solido); b.y += (yAlvo - b.y) * Math.min(1, dt * 8);
  b.g.position.set(b.x, b.y, b.z); b.g.rotation.y = b.yaw; b.g.rotation.z = Math.max(-0.08, Math.min(0.08, ctl.fx * b.v * 0.006));
  b.g.children.forEach(m => { if (m.name === "roda") m.rotation.x -= b.v * dt * 2.5; });
  // jogador sentado ao volante (o mundo carrega em volta dele)
  const e = G.eu; e.x = b.x + fx * 2.4; e.z = b.z + fz * 2.4; e.y = b.y + 0.2; e.vy = 0; e.yaw = b.yaw; e.velH = Math.abs(b.v); e.noChao = true;
  // parada da vez
  const pa = b.paradas[b.i]; if (!pa) return; G.alvoOnibus = pa.xz;
  const d = Math.hypot(pa.xz[0] - b.x, pa.xz[1] - b.z);
  const hud = $("#bus-hud"); if (hud && (!b.th || b.t - b.th > 0.25)) { b.th = b.t;
    hud.innerHTML = `<b>🚌 ${Math.round(Math.abs(b.v) * 6)} km/h</b> · ${naRodovia ? "na " + rv.r.n : naEstrada ? "na estrada" : "fora da estrada (devagar)"}<br>Próxima parada: <b>${esc(pa.loc)}</b> · a ${Math.round(d)} blocos · ${b.passageiros} passageiro(s)`; }
  if (d < 10 && Math.abs(b.v) < 1.2) {
    const desce = Math.min(b.passageiros, 1 + Math.floor(Math.random() * 2)), sobe = b.i < b.paradas.length - 1 ? 1 + Math.floor(Math.random() * 3) : 0;
    b.passageiros += sobe - desce; const ganho = 2; /* pagamento do motorista por parada (a passagem é de graça) */ b.ganhos += ganho; G.moedas += ganho; G.desc.loc[pa.loc] = 1; som("pegar");
    b.i++;
    if (b.i >= b.paradas.length) { const bonus = 5; G.moedas += bonus; b.ganhos += bonus; G.cont.linhasMotorista = (G.cont.linhasMotorista || 0) + 1;
      fala("Lontrilha", `<b>Fim da linha em ${esc(pa.loc)}!</b> ${desce} passageiro(s) desceram. Você recebeu <b>${b.ganhos} moedas</b> pelo trabalho nesta linha. O verdinho é <b>tarifa zero</b>: ninguém paga passagem. Transporte é um <b>direito social</b>, garantido na Constituição (art. 6º) desde 2015, como a educação e a saúde. Vários municípios do Brasil adotam a tarifa zero para que todo mundo possa ir à escola, ao trabalho, ao posto de saúde e ao lazer, e com mais gente no ônibus há menos carros, menos combustível gasto e menos poluição.`, 9);
      sairDirigir(); return; }
    aviso(`Parada em <b>${esc(pa.loc)}</b>: ${desce} desceram e ${sobe} subiram de graça (+${ganho} moedas pelo trabalho). Próxima parada: <b>${esc(b.paradas[b.i].loc)}</b>.`, "bom", 4);
  }
}
// câmera atrás do ônibus
export function cameraOnibus(cam) {
  if (!bus) return false; const b = bus, fx = -Math.sin(b.yaw), fz = -Math.cos(b.yaw);
  b.cy = b.cy ?? b.yaw; let dy = b.yaw - b.cy; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); b.cy += dy * 0.08;   // a câmera vira com um pouco de atraso
  const cx = -Math.sin(b.cy), cz = -Math.cos(b.cy);
  cam.position.set(b.x - cx * 10, b.y + 8.5, b.z - cz * 10); cam.lookAt(b.x + fx * 8, b.y, b.z + fz * 8); return true;
}
export const posOnibus = () => bus ? { x: bus.x, y: bus.y, z: bus.z, yaw: bus.yaw, v: bus.v, bloq: bus.bloq, cl: classe(bus.x, bus.z) } : null;
export function htmlLinhas(loc) {
  const ls = linhasDe(loc); if (!ls.length) return "";
  return `<h4>Ser o motorista do verdinho</h4><p class="sub">Dirija o ônibus verde por uma linha, pare nos pontos e leve os passageiros de graça (tarifa zero). O motorista recebe moedas pelo trabalho.</p><div class="viagens">${ls.map((l, i) => `<button class="bt amarelo" data-linha="${i}">${l.via ? `<b>Linha ${esc(l.via)}:</b> ` : ""}${esc(loc)} → ${l.map(esc).join(" → ")}</button>`).join("")}</div>`;
}

// ---------------- conversa no ponto: transporte é direito ----------------
// Perguntas que os passageiros fazem no ponto do verdinho. Cada acerto soma na missão da turma
// "Transporte é direito". Errou? A explicação aparece e a pergunta volta numa próxima conversa.
export const PERGUNTAS_TRANSPORTE = [
  { id: "constituicao", q: "Desde 2015, o artigo 6º da Constituição do Brasil diz que o transporte é um direito social, assim como:",
    a: ["a educação e a saúde", "a venda de carros e motos", "o preço da gasolina e do diesel", "o pedágio e o estacionamento"], ex: "A Emenda Constitucional 90, de 2015, colocou o transporte na lista dos direitos sociais do artigo 6º, junto com educação, saúde, alimentação, trabalho, moradia e lazer." },
  { id: "rural", q: "Uma estudante que mora numa localidade rural precisa ir ao posto de saúde na sede do município. Com o ônibus de tarifa zero, ela:",
    a: ["vai sem pagar passagem e sem depender de carona", "paga a volta, porque só a ida é de graça", "só pode ir se tiver carteira de motorista", "precisa esperar o fim de semana para ir"], ex: "Na tarifa zero ninguém paga passagem, na ida nem na volta. Quem mora longe da sede consegue chegar à escola, ao posto de saúde e ao trabalho." },
  { id: "quem_paga", q: "Na tarifa zero, o passageiro não paga a passagem. Quem paga o funcionamento do ônibus?",
    a: ["o poder público, com dinheiro dos impostos", "o motorista, com o próprio salário", "os passageiros, no fim de cada mês", "as fábricas de carros, em troca de propaganda"], ex: "O ônibus continua tendo custo (motorista, combustível, manutenção). Na tarifa zero esse custo é pago pelo poder público, com o dinheiro dos impostos que toda a população paga." },
  { id: "carros", q: "Um ônibus cheio leva umas 40 pessoas. Se cada uma dessas pessoas fosse no seu próprio carro, a cidade teria:",
    a: ["mais carros na rua, mais combustível gasto e mais poluição", "menos carros na rua, menos combustível gasto e menos poluição", "os mesmos carros na rua, o mesmo combustível e a mesma poluição", "mais carros na rua, menos combustível gasto e menos poluição"], ex: "Um ônibus ocupa o espaço de poucos carros e leva dezenas de pessoas. Mais gente no transporte coletivo quer dizer menos engarrafamento, menos combustível e menos poluição." },
  { id: "pendular", q: "Na Geografia, o deslocamento de todo dia de casa para o trabalho ou para a escola, ida e volta, é chamado de:",
    a: ["movimento pendular", "êxodo rural", "migração internacional", "transumância"], ex: "Movimento pendular é ir e voltar todo dia, como um pêndulo. Muita gente faz esse movimento entre as localidades e a sede do município, e o ônibus é o que torna isso possível." },
  { id: "acessivel", q: "Para o transporte ser um direito de todos, o ônibus precisa atender as pessoas com deficiência. Por isso ele deve ter:",
    a: ["elevador ou rampa e espaço para cadeira de rodas", "degraus mais altos e porta só na frente", "bancos mais altos e janelas que não abrem", "televisão e ar-condicionado em todos os bancos"], ex: "Acessibilidade é poder entrar e viajar com segurança: elevador ou rampa, espaço para cadeira de rodas, bancos preferenciais e informação clara." },
  { id: "cidade", q: "Direito à cidade quer dizer que todas as pessoas podem usar e aproveitar o seu município. O transporte gratuito ajuda nisso porque:",
    a: ["deixa todo mundo chegar à escola, ao trabalho, à praça e às festas", "obriga todo mundo a morar perto do centro da cidade", "diminui o número de escolas e de postos de saúde", "substitui as estradas e as pontes do município"], ex: "Sem dinheiro para a passagem, muita gente fica presa no bairro. Com a tarifa zero, o município todo fica ao alcance: escola, trabalho, saúde, lazer e cultura." },
  { id: "estufa", q: "O ônibus a diesel solta gases que aumentam o efeito estufa. Fazendo a conta por passageiro, um ônibus cheio polui:",
    a: ["menos que um carro levando só uma pessoa", "mais que um carro levando só uma pessoa", "o mesmo que um carro levando só uma pessoa", "menos que uma bicicleta levando uma pessoa"], ex: "O ônibus gasta mais combustível que um carro, mas divide esse gasto entre muitas pessoas. Por passageiro, polui bem menos. A bicicleta e a caminhada não poluem nada." },
];
const embaralhar = (a, sem) => a.map((x, i) => [x, Math.sin(sem * 99 + i * 7.3)]).sort((p, q) => p[1] - q[1]).map(p => p[0]);
export const acertosTransporte = () => Object.keys((G.cont && G.cont.transp) || {}).length;
export function conversaNoPonto(voltar) {
  G.cont.transp = G.cont.transp || {};
  const faltam = PERGUNTAS_TRANSPORTE.filter(p => !G.cont.transp[p.id]);
  const corpo = $("#carta-corpo"), cx = $("#carta"); if (!corpo || !cx) return;
  if (!faltam.length) { corpo.innerHTML = `<div class="carta-tipo">Conversa no ponto</div><div class="carta-tit">Transporte é direito</div><p>Você já acertou todas as perguntas dos passageiros. Agora é conversar com a turma: no seu bairro, o ônibus passa perto? Em que horários? Quem fica sem transporte?</p><div class="viagens"><button class="bt verde" data-voltar>Voltar ao ponto</button></div>`;
    corpo.querySelector("[data-voltar]").onclick = () => voltar && voltar(); cx.hidden = false; return; }
  const p = faltam[Math.floor(Math.random() * faltam.length)], ordem = embaralhar(p.a.map((t, i) => ({ t, ok: i === 0 })), Date.now() % 1000);
  const quem = ["Dona Lurdes", "Seu Antônio", "Jéssica", "Seu Zé da feira", "Dona Penha", "Matheus"][Math.floor(Math.random() * 6)];
  corpo.innerHTML = `<div class="carta-tipo">Conversa no ponto · ${acertosTransporte()}/${PERGUNTAS_TRANSPORTE.length}</div><div class="carta-tit">Transporte é direito</div>
    <p class="sub">${esc(quem)}, esperando o verdinho, puxa conversa:</p><p><b>${esc(p.q)}</b></p>
    <div class="alts">${ordem.map((o, i) => `<button class="bt" data-i="${i}">${esc(o.t)}</button>`).join("")}</div><div class="alt-ex"></div>`;
  cx.hidden = false;
  corpo.querySelectorAll(".alts button").forEach(b => b.onclick = () => {
    const o = ordem[+b.dataset.i]; corpo.querySelectorAll(".alts button").forEach((x, i) => { x.disabled = true; if (ordem[i].ok) x.classList.add("certa"); }); if (!o.ok) b.classList.add("errada");
    if (o.ok) { G.cont.transp[p.id] = 1; G.moedas += 1; som("ok"); } else som("erro");
    corpo.querySelector(".alt-ex").innerHTML = `<p><b>${o.ok ? "Isso mesmo! (+1 moeda)" : "Não é bem assim."}</b> ${esc(p.ex)}</p><div class="viagens">${faltam.length > (o.ok ? 1 : 0) ? `<button class="bt amarelo" data-mais>Outra pergunta</button>` : ""}<button class="bt verde" data-voltar>Voltar ao ponto</button></div>`;
    corpo.querySelector("[data-mais]")?.addEventListener("click", () => conversaNoPonto(voltar));
    corpo.querySelector("[data-voltar]").onclick = () => voltar && voltar(); salvarEu();
  });
}

// ---------------- o verdinho que passa no ponto (para todo mundo ver o transporte) ----------------
// De tempos em tempos o verdinho chega ao ponto mais perto do jogador, fica parado uns 30 segundos com a porta
// aberta e segue viagem pela mesma estrada. Cada ponto tem o seu horário (ciclo de 100 s).
const AMB = { g: null, loc: null, t: 0, avisou: new Set() };
const CICLO = 100, CHEGA = 7, PARADO = 30, SAI = 7;
const hashTxt = s => { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) % 9973; return h; };
function posNaVia(r, i0, k, lado, hw) {   // k = índice fracionário ao longo da via
  const n = r.p.length, a = Math.max(0, Math.min(n - 2, Math.floor(k))), f = Math.max(0, Math.min(1, k - a)), A = r.p[a], B = r.p[a + 1];
  const dx = B[0] - A[0], dz = B[1] - A[1], Lg = Math.hypot(dx, dz) || 1, nx = -dz / Lg, nz = dx / Lg;
  return { x: A[0] + dx * f + nx * lado * (hw - 1.3), z: A[1] + dz * f + nz * lado * (hw - 1.3), yaw: Math.atan2(-dx, -dz) };
}
export function verdinhoNoPonto(dt) {
  if (bus || G.viajando) { if (AMB.g) { R.cena.remove(AMB.g); AMB.g = null; } return; }
  AMB.t -= dt;
  if (AMB.t <= 0) { AMB.t = 2;   // procura o ponto mais perto a cada 2 s
    let best = null; for (const l of M.D.locs) { const q = pontoRodoviaDe(l.n); if (!q || !q.r) continue; const d = Math.hypot(q.x - G.eu.x, q.z - G.eu.z); if (d < 160 && (!best || d < best.d)) best = { d, loc: l.n, q }; }
    AMB.loc = best ? best.loc : null; AMB.q = best ? best.q : null; }
  const q = AMB.q; if (!AMB.loc || !q) { if (AMB.g) { R.cena.remove(AMB.g); AMB.g = null; } return; }
  const fase = (performance.now() / 1000 + hashTxt(AMB.loc)) % CICLO;
  if (fase > CHEGA + PARADO + SAI) { if (AMB.g) { R.cena.remove(AMB.g); AMB.g = null; } return; }
  if (!AMB.g || AMB.g.userData.loc !== AMB.loc) { if (AMB.g) R.cena.remove(AMB.g); AMB.g = modeloVerdinho(AMB.loc); AMB.g.userData.loc = AMB.loc; R.cena.add(AMB.g); }
  // anda 20 pontos da via (uns 40 blocos) chegando e saindo, freando perto do ponto
  const PASSO = 20, ease = s => s * s * (3 - 2 * s);
  let k = q.i;
  if (fase < CHEGA) k = q.i - PASSO * (1 - ease(fase / CHEGA));
  else if (fase > CHEGA + PARADO) k = q.i + PASSO * ease((fase - CHEGA - PARADO) / SAI);
  const p = posNaVia(q.r, q.i, k, q.lado, q.r.hw);
  // altura pelo chão de verdade (a pista é nivelada e pode ficar abaixo do relevo natural): o ponto mais alto embaixo das rodas
  // (a pista tem a altura do traçado: alturaNat devolve o bloco da superfície; o ônibus fica em cima dele)
  const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw), sx = Math.cos(p.yaw), sz = -Math.sin(p.yaw);
  let y = -1e9; for (const [f, s] of [[2.3, 1], [2.3, -1], [-2.3, 1], [-2.3, -1], [0, 0]]) { const qx = p.x + fx * f + sx * s, qz = p.z + fz * f + sz * s; y = Math.max(y, alturaNat(Math.floor(qx), Math.floor(qz)) + 1); }
  if (AMB.y == null || Math.abs(AMB.y - y) > 3) AMB.y = y; else AMB.y += (y - AMB.y) * Math.min(1, dt * 8);   // suaviza os degraus
  AMB.g.position.set(p.x, AMB.y, p.z); AMB.g.rotation.y = p.yaw;
  const porta = AMB.g.getObjectByName("porta"); if (porta) porta.visible = !(fase >= CHEGA && fase <= CHEGA + PARADO);   // porta aberta parado
  if (fase >= CHEGA && fase <= CHEGA + PARADO && Math.hypot(p.x - G.eu.x, p.z - G.eu.z) < 14 && !AMB.avisou.has(AMB.loc)) { AMB.avisou.add(AMB.loc);
    aviso(`O <b>verdinho</b> está no ponto de ${esc(AMB.loc)}! Use <b>E</b> no ponto para viajar de graça (tarifa zero) ou ser o motorista.`, "bom", 5); }
}
