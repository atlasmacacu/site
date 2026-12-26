// ===== MUTIRÃO MACACU · O VERDINHO =====
// O ônibus verde que liga as localidades do município. No ponto de ônibus, dá para pegar o verdinho como
// passageiro (viagem rápida) ou ser o MOTORISTA: escolher uma linha com 3 paradas, dirigir pelas estradas,
// parar nos pontos, pegar e deixar passageiros e receber pelo trabalho. O verdinho é tarifa zero: passageiro não paga. Na estrada o ônibus anda bem; no pasto,
// devagar; na mata e na água não passa. No mutirão online, os colegas veem o verdinho passando.
import { M, S, classe } from "./mapa.js";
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
// modelo do verdinho (em blocos): carroceria verde com faixa branca, janelas, rodas e letreiro na frente
export function modeloVerdinho(destino = "Cachoeiras") {
  const g = new THREE.Group(), L = 7, W = 2.5;
  bx(g, W, 2.2, L, 0x2f9a4a, 0, 1.55, 0);                 // carroceria
  bx(g, W + 0.02, 0.28, L + 0.02, 0xf4f1ea, 0, 1.05, 0);  // faixa branca
  bx(g, W - 0.1, 0.12, L - 0.2, 0x26804a, 0, 2.7, 0);     // teto
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) bx(g, 0.04, 0.75, 1.2, 0x9fd3ea, s * (W / 2 + 0.01), 1.95, -2.4 + i * 1.55);   // janelas
  bx(g, W - 0.4, 0.9, 0.04, 0x9fd3ea, 0, 1.95, -L / 2 - 0.01);   // para-brisa (frente = -z)
  const lt = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.32, 0.05), new THREE.MeshBasicMaterial({ map: letreiro(destino) })); lt.position.set(0, 2.55, -L / 2 - 0.02); lt.name = "letreiro"; g.add(lt);
  for (const s of [-1, 1]) { bx(g, 0.3, 0.2, 0.05, 0xfff2b0, s * 0.85, 0.9, -L / 2 - 0.02); bx(g, 0.3, 0.2, 0.05, 0xd8342a, s * 0.85, 0.9, L / 2 + 0.02); }
  bx(g, 0.04, 1.6, 0.9, 0x1d1d22, W / 2 + 0.01, 1.3, -2.6);   // porta
  for (const s of [-1, 1]) for (const z of [-2.3, 2.3]) { const r = bx(g, 0.35, 0.8, 0.8, 0x1d1d22, s * (W / 2 - 0.1), 0.4, z); r.name = "roda"; }
  return g;
}

// ---------------- dirigir ----------------
let bus = null;            // { g, x, z, y, yaw, v, paradas: [{loc,x,z}], i, passageiros, ganhos }
export const dirigindo = () => !!bus;
import { posLoc } from "./npcs.js";
const posPonto = n => M.D.locs.some(q => q.n === n) ? (([x, z]) => [x + 4, z + 3])(posLoc(n)) : null;
// linha: da localidade atual, 3 paradas seguidas, cada uma a uma distância boa da anterior
export function linhasDe(loc) {
  const a = M.D.locs.find(q => q.n === loc); if (!a) return [];
  const linhas = [];
  for (let k = 0; k < 3; k++) {
    let atual = a; const usadas = new Set([a.n]), par = [];
    for (let s = 0; s < 3; s++) {
      const cand = M.D.locs.filter(l => !usadas.has(l.n)).map(l => ({ l, d: Math.hypot(l.x - atual.x, l.y - atual.y) * S })).filter(c => c.d > 120 && c.d < 700).sort((x, y) => x.d - y.d);
      if (!cand.length) break; const esc1 = cand[Math.min(cand.length - 1, k + s % 2)]; usadas.add(esc1.l.n); par.push(esc1.l.n); atual = esc1.l;
    }
    if (par.length >= 2 && !linhas.some(L => L.join() === par.join())) linhas.push(par);
  }
  return linhas;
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
  const p = posPonto(locAtual); if (!p) return;
  const alvo = posPonto(paradas[0]), [x, z, yaw] = naEstrada(p[0], p[1], alvo);
  bus = { g: modeloVerdinho(paradas[paradas.length - 1]), x, z, y: chao(x, z) + 1, yaw, v: 0, paradas: paradas.map(n => ({ loc: n, xz: posPonto(n) })), i: 0, passageiros: 2 + Math.floor(Math.random() * 3), ganhos: 0, origem: locAtual, t: 0 };
  R.cena.add(bus.g); G.dirigindo = true; document.body.classList.add("dirigindo"); G.cam3Antes = G.cam3;
  const bt = $("#t-sair"); if (bt) bt.hidden = false;
  fala("Lontrilha", `Você é o motorista do <b>verdinho</b>! Linha ${esc(locAtual)} → ${paradas.map(esc).join(" → ")}. <b>W/S</b> (ou o controle) acelera e freia, <b>A/D</b> vira, <b>Espaço</b> freia forte. Na estrada o ônibus anda melhor. Pare perto de cada ponto para os passageiros subirem e descerem. <b>E</b> sai do ônibus.`, 12);
  som("ok");
}
export function sairDirigir(motivo) {
  if (!bus) return; R.cena.remove(bus.g);
  const e = G.eu; e.x = bus.x + Math.cos(bus.yaw) * 2.2; e.z = bus.z - Math.sin(bus.yaw) * 2.2; e.y = chao(e.x, e.z) + 1.3; e.vy = 0; G.reposicionar = true;
  if (motivo) aviso(motivo, "", 4); bus = null; G.dirigindo = false; G.alvoOnibus = null; document.body.classList.remove("dirigindo");
  const bt = $("#t-sair"); if (bt) bt.hidden = true; salvarEu();
}
const ESTRADA = new Set([6, 7, 8, 13]);
// chão do ônibus: superfície natural (o ônibus não sobe em telhado nem em árvore)
function chaoBus(x, z, yRef, solido) { for (let y = Math.floor(yRef) + 2; y >= Math.floor(yRef) - 5; y--) if (solido(Math.floor(x), y, Math.floor(z))) return y + 1; return chao(x, z) + 1; }
export function passoOnibus(dt, ctl, solido) {
  if (!bus) return; const b = bus; b.t += dt;
  const c = classe(b.x, b.z), naEstrada = ESTRADA.has(c), max = naEstrada ? 11 : c === 2 || c === 3 || c === 4 || c === 10 || c === 12 ? 5 : 3;
  // acelerar, frear e virar
  const acel = ctl.fz > 0.1 ? 5 * ctl.fz : ctl.fz < -0.1 ? (b.v > 0.3 ? 9 : 3) * ctl.fz : 0;
  b.v += acel * dt; if (ctl.freio) b.v *= Math.max(0, 1 - dt * 4); if (!ctl.fz) b.v *= Math.max(0, 1 - dt * 0.7);
  b.v = Math.max(-3, Math.min(max, b.v)); if (b.v > max) b.v -= (b.v - max) * dt * 3;
  b.yaw -= ctl.fx * dt * Math.min(1.4, Math.max(0.45, Math.abs(b.v) * 0.25)) * Math.sign(b.v || 1);   // dá para manobrar devagar mesmo parado
  // ajuda na direção: sem mexer no volante, o ônibus acompanha a curva da estrada
  if (naEstrada && Math.abs(ctl.fx) < 0.1 && (b.v > 1 || (b.bloq && ctl.fz > 0))) { let melhor = null;
    for (const da of [0, -0.25, 0.25, -0.5, 0.5, -0.8, 0.8, -1.2, 1.2, -1.57, 1.57]) { const y = b.yaw + da, d = 3 + b.v * 0.35; const qx = b.x - Math.sin(y) * d, qz = b.z - Math.cos(y) * d; if (ESTRADA.has(classe(qx, qz)) && livre(qx, qz, y, b.y + 0.2)) { melhor = da; break; } }
    if (melhor) b.yaw += Math.max(-1, Math.min(1, melhor * 2)) * dt * 1.6; }
  const fx = -Math.sin(b.yaw), fz = -Math.cos(b.yaw), nx = b.x + fx * b.v * dt, nz = b.z + fz * b.v * dt;
  // o que tem na frente: água funda, mata fechada, casa ou barranco alto param o ônibus
  const fr = Math.sign(b.v || 1) * 3.6, px = nx + fx * fr, pz = nz + fz * fr, cf = classe(px, pz), yf = chaoBus(px, pz, b.y, solido);
  // casa ou muro na altura da carroceria, em três pontos do para-choque
  const parede = !livre(px, pz, b.yaw, Math.max(b.y, yf) + 0.2) && !livre(px, pz, b.yaw, Math.max(b.y, yf) + 1);
  const bloqueio = cf === 5 ? "rio" : yf - b.y > 1.6 ? "barranco" : parede ? "construção na frente" : (cf === 1 && b.v > 0 && !naEstrada) ? "mata fechada" : null;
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
    hud.innerHTML = `<b>🚌 ${Math.round(Math.abs(b.v) * 6)} km/h</b> · ${naEstrada ? "na estrada" : "fora da estrada (devagar)"}<br>Próxima parada: <b>${esc(pa.loc)}</b> · a ${Math.round(d)} blocos · ${b.passageiros} passageiro(s)`; }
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
  return `<h4>Ser o motorista do verdinho</h4><p class="sub">Dirija o ônibus verde por uma linha, pare nos pontos e leve os passageiros de graça (tarifa zero). O motorista recebe moedas pelo trabalho.</p><div class="viagens">${ls.map((l, i) => `<button class="bt amarelo" data-linha="${i}">${esc(loc)} → ${l.map(esc).join(" → ")}</button>`).join("")}</div>`;
}
