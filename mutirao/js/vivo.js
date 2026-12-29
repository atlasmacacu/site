// ===== MUTIRÃO MACACU · MUNDO VIVO =====
// Tempo (dia, noite e estações), chuva e cheias, queimadas, vida do jogador, bichos, encantados,
// geoesferas companheiras e exploração (localidades, placas do Atlas, patrimônios, rios e nascentes).
import { M, S, K, NOMES, aguaMapa, uso, solo, geo, rel, altitude, temRio, dentro, hash, localidadeMaisProxima, rioMaisProximo, latlon, rioAqui, classe } from "./mapa.js";
import { THREE, R, W, chao, nivelAgua, luzDoDia, animarChuva, refazerAgua, sujar, blocoEm, idEm } from "./motor.js";
import { BLOCOS, ID, NOME_ID } from "./blocos.js";
const chaveFogo = (x, z) => Math.floor(x / 2) * 2 + "," + Math.floor(z / 2) * 2;
import { ITENS, PLANTAS, FAUNA, CAUSOS, ESFERAS } from "./itens.js";
import { G, $, esc, aviso, fala, som, dar, tirar, tem, mundoSet, indicesBacia, salvarEu } from "./estado.js";
import { BICHOS_MOD, ESFERA_MOD, lontrilhaVoxel, animarBicho, animarPersonagem } from "./modelos.js";
import { ferir, fotografouPerigo } from "./desafios.js?v=2";
import { cumprir } from "./missoes.js";
import { LETREIROS, PLACAS_TRILHA, lugarLivre } from "./monumentos.js";
import { registrar } from "./album.js";

const SOL = new URLSearchParams(location.search).has("sol"); // só para fotos e testes
const DIA = 900; // segundos reais por dia de jogo (15 min)
export const ESTACOES = ["Primavera", "Verão", "Outono", "Inverno"];
// temporais (e cheias) mais raros: no verão, mais ou menos um por dia de jogo; nas outras estações, bem menos
const P_CHUVA = [0.25, 0.42, 0.2, 0.07], P_TEMP = [0.015, 0.07, 0.015, 0.003];
const agora = () => G.rede ? G.rede.agora() : Date.now();
export const T = { fr: 0.3, dia: 1, est: 0, hora: 7, chuva: 0, chuvaAlvo: 0, tempestade: false, cheiaAlvo: 0, proxTemp: null, avisouTemp: -1, ind: { mata: 68, solo: 70, agua: 68 } };

// ---------------- o que cada bloco revela (Atlas p. 54: geologia; p. 71: solos) ----------------
export function amostraDe(nome, x, z) {
  const nomeGeo = NOMES.geo[geo(x, z) - 1] || "rocha", nomeSolo = NOMES.solo[solo(x, z)] || "solo";
  if (["pedra_nat", "granito", "musgo"].includes(nome)) return { nome: nomeGeo, camada: "Rocha do subsolo", rocha: true };
  if (nome === "areia") return { nome: temRio(x, z) ? "Areia do leito do rio" : "Neossolo Flúvico", camada: "Sedimento dos rios" };
  if (nome === "argila") return { nome: nomeSolo, camada: "Horizonte B (subsolo argiloso)" };
  if (["grama", "terra", "brejo", "canteiro"].includes(nome)) return { nome: nomeSolo, camada: "Horizonte A (camada escura, com matéria orgânica)" };
  return null;
}
// ---------------- tempo ----------------
function tempoJogo() { const t0 = (G.info && G.info.t0) || agora(); return (agora() - t0) / 1000 + DIA * 0.3; }
function chuvaNaHora(dia, h) { const est = Math.floor((dia - 1) / 3) % 4; return hash(dia * 31 + h, 4242) < P_CHUVA[est]; }
function temporal(dia, b) { const est = Math.floor((dia - 1) / 3) % 4; return hash(dia * 7 + b, 991) < P_TEMP[est]; }
function multMata() { return Math.max(0.6, Math.min(1.8, 1 + (68 - T.ind.mata) / 68 * 0.9)); }
function calcCheia(tw) {
  const B = DIA / 8; let c = 0, prox = null;
  const d0 = Math.floor(tw / DIA);
  for (let d = d0 - 2; d <= d0 + 1; d++) for (let b = 0; b < 8; b++) {
    if (d < 0 || !temporal(d + 1, b)) continue;
    const s0 = d * DIA + b * B, s1 = s0 + B, F = 1.5 * multMata();
    if (tw >= s0 && tw <= s1) c = Math.max(c, F * (tw - s0) / B);
    else if (tw > s1) c = Math.max(c, F * Math.exp(-(tw - s1) / (DIA * 0.1)));
    else if (!prox || s0 < prox) prox = s0;
  }
  return { c, prox };
}
function atualizarTempo(dt) {
  const tw = tempoJogo(); T.fr = (tw % DIA) / DIA; T.dia = Math.floor(tw / DIA) + 1; T.est = Math.floor((T.dia - 1) / 3) % 4; T.hora = Math.floor(T.fr * 24);
  const { c, prox } = calcCheia(tw); T.cheiaAlvo = c; T.proxTemp = prox;
  const b = Math.floor(T.fr * 8); T.tempestade = temporal(T.dia, b);
  T.chuvaAlvo = T.tempestade ? 1 : chuvaNaHora(T.dia, T.hora) ? 0.55 : 0;
  if (SOL) { T.chuvaAlvo = 0; T.tempestade = false; T.cheiaAlvo = 0; }
  T.chuva += (T.chuvaAlvo - T.chuva) * Math.min(1, dt * 0.3);
  const antes = W.cheia; W.cheia += (T.cheiaAlvo - W.cheia) * Math.min(1, dt * 0.4);
  if (Math.abs(W.cheia - (T.ultAgua ?? -1)) > 0.12) { T.ultAgua = W.cheia; refazerAgua(); }
  // aviso de temporal (a Atmosfera, a Hidrosfera e as sirenes avisam antes)
  if (prox) {
    const falta = prox - tw, antecedencia = (G.esferaAtiva === "atmosfera" || G.esferaAtiva === "hidrosfera" || sirenePerto()) ? DIA / 6 : DIA / 12;
    if (falta > 0 && falta < antecedencia && T.avisouTemp !== prox) { T.avisouTemp = prox; som("alerta");
      aviso(`<b>Alerta da Defesa Civil:</b> chuva forte chegando${sirenePerto() ? " (a sirene tocou!)" : ""}. Saia da beira dos rios e das várzeas, e guarde o que estiver plantado na baixada.`, "alerta", 8); }
  }
  if (T.tempestade && !T.avisouTromba && W.cheia > 0.6) { T.avisouTromba = true; aviso("Tromba d'água! Na serra, os rios sobem muito rápido. Fique longe das margens.", "alerta", 6); }
  if (!T.tempestade) T.avisouTromba = false;
}
let sirenes = new Set();
export function blocoMudou(k, v) { if (v && v.m === "sirene") sirenes.add(k); else sirenes.delete(k); }
function sirenePerto() { for (const k of sirenes) { const [x, , z] = k.split(",").map(Number); if (Math.hypot(x - G.eu.x, z - G.eu.z) < 160) return true; } return false; }
export function multVel() { return 1; }
export function multCresc() { return T.est === 3 ? 1.25 : T.est === 0 ? 0.9 : 1; }
export function correnteza(x, z) {
  if (W.cheia < 0.4 || !G.eu.nadando) return [0, 0];
  const h = 3, gx = altitude(x + h, z) - altitude(x - h, z), gz = altitude(x, z + h) - altitude(x, z - h), l = Math.hypot(gx, gz) || 1, f = Math.min(3, W.cheia * 1.6);
  return [-gx / l * f, -gz / l * f];
}

// ---------------- exploração ----------------
const PLACAS = [], PATS = [], FEIRAS = [];
let nascIdx = null;
export async function carregarExploracao() {
  for (const f of ["fase1", "fase2", "fase3", "fase4"]) {
    try { const txt = await (await fetch(`../expedicao/js/${f}.js?v=1`)).text(); const i = txt.indexOf("window.FASE"), j = txt.indexOf("{", i), fim = txt.lastIndexOf("}");
      const F = JSON.parse(txt.slice(j, fim + 1)); for (const c of F.cartas || []) if (c.x && c.y) PLACAS.push({ ...c, X: c.x * S, Z: c.y * S }); } catch (e) { console.warn("cartas", f, e); }
  }
  for (const p of M.pat) PATS.push({ ...p, X: p.x, Z: p.z });
  const loc = n => M.D.locs.find(l => l.n === n);
  const sede = latlon(-22.4862, -42.6575);
  FEIRAS.push({ nome: "Feira da Sede", X: sede[0], Z: sede[1], horto: true });
  for (const n of ["Papucaia", "Japuíba"]) { const l = loc(n); if (l) FEIRAS.push({ nome: "Feira de " + n, X: l.x * S + 6, Z: l.y * S + 6 }); }
  nascIdx = new Map(); for (const [x, y] of M.D.nascentes) { const X = x * S, Z = y * S, k = Math.floor(X / 64) + "," + Math.floor(Z / 64); if (!nascIdx.has(k)) nascIdx.set(k, []); nascIdx.get(k).push([X, Z]); }
}
export const pontosFeira = () => FEIRAS, placas = () => PLACAS, patrimonios = () => PATS;
const marcas = new Map(); // id -> objeto 3D
function modeloPlaca() {
  const g = new THREE.Group(), m = c => new THREE.MeshLambertMaterial({ color: c });
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.6, 0.14), m(0x7a4f28)); post.position.y = 0.8; g.add(post);
  const tab = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.7, 0.08), m(0xf0c23b)); tab.position.y = 1.5; g.add(tab);
  const a = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.4, 0.09), m(0x1f3a2a)); a.position.y = 1.5; g.add(a);
  g.traverse(o => o.castShadow = true); return g;
}
function modeloPat() {
  const g = new THREE.Group(), m = c => new THREE.MeshLambertMaterial({ color: c });
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 1.2, 6), m(0x8d8b86)); b.position.y = 0.6; g.add(b);
  const q = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.7, 0.1), m(0xde824c)); q.position.y = 1.55; g.add(q);
  const f = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.5, 0.11), m(0x6da7d3)); f.position.y = 1.55; g.add(f);
  g.traverse(o => o.castShadow = true); return g;
}
function modeloFeira(horto) {
  const g = new THREE.Group(), m = c => new THREE.MeshLambertMaterial({ color: c });
  for (const [x, z] of [[-1.4, -1], [1.4, -1], [-1.4, 1], [1.4, 1]]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.4, 0.12), m(0x7a4f28)); p.position.set(x, 1.2, z); g.add(p); }
  const lona = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.12, 2.4), m(horto ? 0x3f9a54 : 0xde824c)); lona.position.y = 2.45; g.add(lona);
  const mesa = new THREE.Mesh(new THREE.BoxGeometry(3, 0.1, 1), m(0xb07a45)); mesa.position.set(0, 0.9, 0.6); g.add(mesa);
  const cores = [0xf0c23b, 0x6fae4a, 0xe0707a, 0xd9b77a, 0xb9d34a];
  for (let i = 0; i < 5; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.3, 0.45), m(0x9a6a38)); c.position.set(-1.1 + i * 0.55, 1.1, 0.6); g.add(c); const f = new THREE.Mesh(new THREE.SphereGeometry(0.17, 6, 5), m(cores[i])); f.position.set(-1.1 + i * 0.55, 1.33, 0.6); g.add(f); }
  if (horto) for (let i = 0; i < 6; i++) { const v = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.7, 5), m(0x2f6f3a)); v.position.set(-1.2 + i * 0.5, 0.35, -1.6); g.add(v); }
  g.traverse(o => o.castShadow = true); return g;
}
function atualizarMarcas() {
  atualizarLetreiros(); atualizarPlacasTrilha();
  const px = G.eu.x, pz = G.eu.z, R2 = 160 * 160, ativos = new Set();
  const usar = (id, X, Z, fab) => { if ((X - px) ** 2 + (Z - pz) ** 2 > R2) return; ativos.add(id); if (!marcas.has(id)) { const o = fab(); o.position.set(X, chao(X, Z) - 0.05, Z); o.rotation.y = hash(X | 0, Z | 0) * 6.28; R.cena.add(o); marcas.set(id, o); } };
  PLACAS.forEach((p, i) => { if (!p.livre && (p.X - px) ** 2 + (p.Z - pz) ** 2 < R2) { [p.X, p.Z] = lugarLivre(p.X, p.Z); p.livre = true; } usar("pl" + i, p.X, p.Z, modeloPlaca); });
  PATS.forEach(p => { if (!p.livre && (p.X - px) ** 2 + (p.Z - pz) ** 2 < R2) { [p.X, p.Z] = lugarLivre(p.X, p.Z); p.livre = true; } usar("pt" + p.id, p.X, p.Z, modeloPat); });   // o totem fica no chão, ao lado da construção
  FEIRAS.forEach((f, i) => usar("fe" + i, f.X, f.Z, () => modeloFeira(f.horto)));
  for (const [id, o] of marcas) if (!ativos.has(id)) { R.cena.remove(o); marcas.delete(id); } else o.position.y = chao(o.position.x, o.position.z) - 0.05;
}
// letreiros com texto dos patrimônios (o do Portal da Cidade), criados quando o jogador chega perto
const letreiros = new Map();
function texLetreiro(txt) {
  const c = document.createElement("canvas"); c.width = 1024; c.height = 100; const x = c.getContext("2d");
  x.fillStyle = "#2a52d8"; x.fillRect(0, 0, 1024, 100); x.fillStyle = "#8fb0ff"; x.fillRect(0, 4, 1024, 5); x.fillRect(0, 91, 1024, 5);
  x.fillStyle = "#ffffff"; x.textAlign = "center"; x.textBaseline = "middle"; let f = 64; x.font = `900 ${f}px Montserrat, Nunito, sans-serif`;
  while (x.measureText(txt).width > 980 && f > 20) { f -= 2; x.font = `900 ${f}px Montserrat, Nunito, sans-serif`; }
  x.shadowColor = "#bcd4ff"; x.shadowBlur = 12; x.fillText(txt, 512, 53);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function texTrilha(txt, sub) {
  const c = document.createElement("canvas"); c.width = 512; c.height = 200; const x = c.getContext("2d");
  x.fillStyle = "#7a4f28"; x.fillRect(0, 0, 512, 200); x.fillStyle = "#93633a"; for (let i = 0; i < 5; i++) x.fillRect(0, i * 40 + 18, 512, 3);
  x.strokeStyle = "#4a2f16"; x.lineWidth = 10; x.strokeRect(5, 5, 502, 190);
  x.fillStyle = "#fff6dc"; x.textAlign = "center"; let f = 46; x.font = `900 ${f}px Montserrat, Nunito, sans-serif`;
  while (x.measureText(txt).width > 470 && f > 20) { f -= 2; x.font = `900 ${f}px Montserrat, Nunito, sans-serif`; }
  x.fillText(txt, 256, 92); x.font = "700 32px Nunito, sans-serif"; x.fillStyle = "#ffd88a"; x.fillText("↑ " + sub, 256, 152);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const placasTr = new Map();
function atualizarPlacasTrilha() {
  const px = G.eu.x, pz = G.eu.z;
  PLACAS_TRILHA.forEach((l, i) => { const perto = (l.x - px) ** 2 + (l.z - pz) ** 2 < 120 * 120;
    if (perto && !placasTr.has(i)) { const g = new THREE.Group(), mad = new THREE.MeshLambertMaterial({ color: 0x5e3c1e }), tx = new THREE.MeshLambertMaterial({ map: texTrilha(l.texto, l.sub) });
      for (const s of [-0.9, 0.9]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.3, 0.16), mad); p.position.set(s, 1.15, -0.14); g.add(p); }   // postes atrás da tábua (não cobrem o texto)
      const b = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.9, 0.1), [mad, mad, mad, mad, tx, tx]); b.position.y = 1.85; g.add(b);
      g.position.set(l.x, chao(l.x, l.z), l.z); g.rotation.y = Math.atan2(-Math.cos(l.ang), -Math.sin(l.ang)); g.traverse(o => o.castShadow = true); R.cena.add(g); placasTr.set(i, g); }
    else if (perto && placasTr.has(i)) placasTr.get(i).position.y = chao(l.x, l.z);
    else if (!perto && placasTr.has(i)) { const g = placasTr.get(i); R.cena.remove(g); g.traverse(o => { if (o.geometry) o.geometry.dispose(); }); placasTr.delete(i); } });
}
function atualizarLetreiros() {
  const px = G.eu.x, pz = G.eu.z;
  LETREIROS.forEach((l, i) => { const perto = (l.x - px) ** 2 + (l.z - pz) ** 2 < 140 * 140;
    if (perto && !letreiros.has(i)) {
      const txt = new THREE.MeshBasicMaterial({ map: texLetreiro(l.texto) }), azul = new THREE.MeshBasicMaterial({ color: 0x2a52d8 });
      const m = new THREE.Mesh(new THREE.BoxGeometry(l.larg, l.alt, l.prof), [azul, azul, azul, azul, txt, txt]);   // texto nas faces ±z (de frente para a pista)
      m.position.set(l.x, l.y, l.z); m.rotation.y = Math.atan2(-Math.sin(l.ang), Math.cos(l.ang)); R.cena.add(m); letreiros.set(i, m); }
    else if (!perto && letreiros.has(i)) { const m = letreiros.get(i); R.cena.remove(m); m.geometry.dispose(); for (const q of m.material) { q.map?.dispose(); q.dispose(); } letreiros.delete(i); } });
}
function maisPerto(lista, raio) { let b = null, bd = raio * raio; for (const p of lista) { const d = (p.X - G.eu.x) ** 2 + (p.Z - G.eu.z) ** 2; if (d < bd) { bd = d; b = p; } } return b; }
export function todosInteresse() {
  const l = [], d = p => Math.hypot(p.X - G.eu.x, p.Z - G.eu.z);
  for (const o of PLACAS) if (d(o) < 3.5) l.push({ fonte: "vivo", tipo: "placa", o, X: o.X, Z: o.Z, d: d(o), txt: "E: ler a placa do Atlas" });
  for (const o of PATS) if (d(o) < 3.5) l.push({ fonte: "vivo", tipo: "pat", o, X: o.X, Z: o.Z, d: d(o), txt: "E: conhecer o patrimônio" });
  for (const o of FEIRAS) if (d(o) < 4.5) l.push({ fonte: "vivo", tipo: "feira", o, X: o.X, Z: o.Z, d: d(o), txt: "E: " + o.nome + (o.horto ? " e horto de mudas" : "") });
  return l;
}
export function pertoInteresse() {
  const pl = maisPerto(PLACAS, 3.5); if (pl) return { tipo: "placa", o: pl, txt: "E: ler a placa do Atlas" };
  const pt = maisPerto(PATS, 3.5); if (pt) return { tipo: "pat", o: pt, txt: "E: conhecer o patrimônio" };
  const fe = maisPerto(FEIRAS, 4.5); if (fe) return { tipo: "feira", o: fe, txt: "E: " + fe.nome + (fe.horto ? " e horto de mudas" : "") };
  return null;
}
let tExpl = 0;
function explorar() {
  const x = G.eu.x, z = G.eu.z, m = altitude(x, z);
  G.cont.altMax = Math.max(G.cont.altMax || 0, Math.round(m));

  const loc = localidadeMaisProxima(x, z);
  if (loc.dist < 90 && G.ultLoc !== loc.nome) { G.ultLoc = loc.nome; const novo = !G.desc.loc[loc.nome]; G.desc.loc[loc.nome] = 1; aviso(`<b>${esc(loc.nome)}</b><span>${Math.round(m).toLocaleString("pt-BR")} m${novo ? " · primeira visita" : ""}</span>`, "titulo", 2.5); checarExplorar(); }
  for (const t of M.D.topo) { const d = Math.hypot(t.x * S - x, t.y * S - z); if (d < 120 && !G.desc.topo[t.n]) { G.desc.topo[t.n] = 1; aviso(`Ali está: <b>${esc(t.n)}</b>.`, "", 3); } }
  let perto = false; for (let a = -6; a <= 6 && !perto; a += 3) for (let b = -6; b <= 6; b += 3) if (temRio(x + a, z + b)) { perto = true; break; }
  G.rio = perto ? rioAqui(x, z) : null;
  if (G.rio && G.ultRio !== G.rio.nome) { G.ultRio = G.rio.nome; const r = G.rio, novo = !G.desc.rio[r.nome]; G.desc.rio[r.nome] = 1;
    const sub = r.tipo === "principal" ? `rio principal · ${esc(r.bacia)}` : r.tipo === "afluente" ? `afluente · deságua no ${esc(r.desagua)}` : "córrego sem nome no mapa";
    aviso(`<b>${esc(r.nome)}</b><span>${sub}</span>`, "titulo", 3);
    if (novo && r.tipo === "afluente") aviso(`<b>${esc(r.nome)}</b>: ${String(r.km).replace(".", ",")} km, nasce a ${r.altNasc.toLocaleString("pt-BR")} m de altitude e deságua no ${esc(r.desagua)}.`, "", 6);
    if (novo && r.tipo === "principal") aviso(`<b>${esc(r.nome)}</b>: um dos rios principais do município, recebe a água de vários afluentes.`, "", 6); }
  // nascentes (Mãe-d'Água)
  const k = Math.floor(x / 64) + "," + Math.floor(z / 64);
  for (const [nx, nz] of (nascIdx && nascIdx.get(k)) || []) if (Math.hypot(nx - x, nz - z) < 9) { if (!G.flags.nascente) { G.flags.nascente = 1; aviso("Você achou uma <b>nascente</b>! É aqui que o rio começa. Com mata em volta, a água sai limpinha.", "bom", 6); } encontroMaeDagua(nx, nz); break; }
}
function checarExplorar() { }
export function leuPlaca(p) { if (!G.desc.placa[p.titulo]) { G.desc.placa[p.titulo] = 1; checarExplorar(); } }
export function viuPat(p) { G.desc.pat[p.id] = 1;
  if (/s[aã]o jos[eé] da boa morte/i.test(p.nome)) G.flags.patr_ruinas = 1; if (/esta[cç][aã]o ferrovi/i.test(p.nome)) G.flags.patr_estacao = 1; if (/engenho/i.test(p.nome)) G.flags.patr_engenho = 1; if (/jequitib/i.test(p.nome) && !/cachoeira/i.test(p.nome)) registrar("a:jequitiba", "Jequitibá"); if (/sapucaieira/i.test(p.nome)) registrar("a:sapucaia", "Sapucaia"); }

// ---------------- vida ----------------
function luzPerto(r = 8) { const x = Math.floor(G.eu.x), y = Math.floor(G.eu.y), z = Math.floor(G.eu.z);
  for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) for (let c = -2; c <= 2; c++) { const bl = blocoEm(x + a, y + c, z + b); if (bl && (bl.m === "fogueira" || bl.m === "tocha")) return true; } return false; }
let tLuz = 0, temLuz = false;
function vida(dt) {
  const v = G.vida, noite = T.fr < 0.23 || T.fr > 0.8, m = altitude(G.eu.x, G.eu.z);
  if ((tLuz -= dt) < 0) { tLuz = 1; temLuz = luzPerto(); }
  const amigos = [...G.outros.values()].some(o => o.p && Math.hypot(o.p.x - G.eu.x, o.p.z - G.eu.z) < 12);
  const esforco = (G.eu.velH || 0) > 7 ? 1.7 : (G.eu.velH || 0) > 1 ? 1.15 : 1;
  v.energia -= dt * 0.1 * esforco * (G.eu.nadando ? 2 : 1) * (noite && m > 1100 && !temLuz ? 1.6 : 1);
  v.agua -= dt * 0.14 * esforco * (T.est === 1 ? 1.25 : 1) * (m > 1100 ? 0.8 : 1);
  // ânimo: cai devagar no escuro e sobe de dia, perto do fogo ou de amigos (antes zerava em duas noites)
  if (noite && !temLuz && !amigos) v.animo -= dt * 0.045; else if (temLuz || amigos) v.animo += dt * 0.35; else if (!noite) v.animo += dt * 0.09;
  if (T.chuva > 0.5 && !temLuz) v.animo -= dt * 0.012;
  for (const k in v) v[k] = Math.max(0, Math.min(100, v[k]));
}
function desmaiar(motivo) {
  const p = G.casa || G.inicio; aviso(`Você desmaiou ${motivo}. O mutirão levou você ${G.casa ? "para casa" : "de volta ao começo"}. Parte da mochila ficou pelo caminho.`, "alerta", 6);
  for (const k of Object.keys(G.inv)) { const it = ITENS[k]; if (it.t === "ferr") continue; const perde = Math.floor(G.inv[k] / 3); if (perde) tirar(k, perde); }
  G.vida = { energia: 60, agua: 60, animo: 60 };
  if (p) { G.eu.x = p[0]; G.eu.y = p[1] + 0.2; G.eu.z = p[2]; } G.eu.vy = 0; salvarEu();
}

// ---------------- queimadas (o anfitrião espalha o fogo) ----------------
const fogoT = new Map(); let tFogo = 0, ultHoraFogo = -1;
function queimadas(dt) {
  if (!G.host) return;
  // a cada 6 s (antes 2,5 s): dá tempo de buscar água no rio
  tFogo += dt; if (tFogo < 6) return; tFogo = 0;
  const seco = T.est === 3 && T.chuva < 0.1;
  const hora = T.dia * 24 + T.hora;
  if (seco && hora !== ultHoraFogo) { ultHoraFogo = hora;
    if (hash(hora, 777) < 0.12) { const jogs = [[G.eu.x, G.eu.z], ...[...G.outros.values()].filter(o => o.p).map(o => [o.p.x, o.p.z])], [px, pz] = jogs[Math.floor(Math.random() * jogs.length)];
      for (let i = 0; i < 20; i++) { const a = Math.random() * 6.28, r = 25 + Math.random() * 30, x = px + Math.cos(a) * r, z = pz + Math.sin(a) * r;
        if (uso(x, z) === 2 && aguaMapa(x, z) < 0.05) { const k = chaveFogo(x, z); if (!W.f.has(k)) { mundoSet(`f/${k}`, 1); fogoT.set(k, performance.now()); aviso("Fumaça! Um foco de queimada começou perto daqui: veja a chama no mapa (tecla M). Encha o balde no rio e apague.", "alerta", 6); } break; } } } }
  // chuva apaga todos os focos
  if (T.chuva > 0.4) { let n = 0; for (const [k, v] of W.f) if (v === 1) { mundoSet(`f/${k}`, 2); fogoT.delete(k); n++; } if (n) aviso("A chuva apagou a queimada.", "bom", 4); return; }
  // no máximo 10 focos queimando ao mesmo tempo: mais do que isso, o fogo para de se espalhar
  let ativos = 0; for (const v of W.f.values()) if (v === 1) ativos++;
  let novos = 0;
  for (const [k, v] of W.f) { if (v !== 1) continue; if (!fogoT.has(k)) fogoT.set(k, performance.now());
    if (performance.now() - fogoT.get(k) > 45000) { mundoSet(`f/${k}`, 2); fogoT.delete(k); continue; }
    if (!seco || ativos + novos >= 10) continue;
    const [x, z] = k.split(",").map(Number);
    for (const [a, b] of [[2, 0], [-2, 0], [0, 2], [0, -2]]) { const nx = x + a, nz = z + b, nk = nx + "," + nz; if (W.f.has(nk)) continue; const u = uso(nx, nz);
      if (ativos + novos < 10 && (u === 2 || u === 1) && aguaMapa(nx, nz) < 0.05 && Math.random() < (u === 1 ? 0.03 : 0.05)) { mundoSet(`f/${nk}`, 1); novos++; } } }
}
export function apagouFogo() { G.cont.fogos = (G.cont.fogos || 0) + 1; }
// cheia leva plantações e paredes de barro da baixada (o anfitrião faz)
let tCheia = 0;
function efeitosCheia(dt) {
  if (!G.host || W.cheia < 0.9) return; tCheia += dt; if (tCheia < 4) return; tCheia = 0;
  let perdeu = 0;
  for (const [k, p] of W.p) { const [x, y, z] = k.split(",").map(Number); if (Math.abs(x - G.eu.x) > 160 || Math.abs(z - G.eu.z) > 160) continue;
    if (idEm(x, y, z) === ID.agua && p.c && !PLANTAS[p.c].arvore && !PLANTAS[p.c].nativa) { mundoSet(`p/${k}`, { c: "", t: agora() }); perdeu++; } }
  for (const [k, b] of W.b) { if (b.m !== "b_taipa") continue; const [x, y, z] = k.split(",").map(Number); if (Math.abs(x - G.eu.x) > 160) continue; if (nivelAgua(x + 0.5, z + 0.5) > y + 0.3) mundoSet(`b/${k}`, { m: "ar" }); }
  if (perdeu) aviso(`A cheia levou ${perdeu} pé${perdeu > 1 ? "s" : ""} de plantação na várzea. Na baixada, as planícies de inundação alagam (Atlas).`, "alerta", 5);
}

// ---------------- bichos (modelos em voxel, cantos reais do banco de sons do Brincando) ----------------
const bichos = []; let tBicho = 0, tSom = 8;
const lam = c => new THREE.MeshLambertMaterial({ color: c });
function caixa(w, h, d, c, x, y, z) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), lam(c)); m.position.set(x, y, z); m.castShadow = true; return m; }
function quadrupede(c, w, h, l, cab, extra) { const g = new THREE.Group(); g.add(caixa(w, h * 0.5, l, c, 0, h * 0.7, 0)); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(caixa(w * 0.22, h * 0.5, w * 0.22, c, a * w * 0.32, h * 0.25, b * l * 0.35)); g.add(caixa(cab[0], cab[1], cab[2], c, 0, h * 0.85, l / 2 + cab[2] * 0.4)); if (extra) extra(g); return g; }
const ARBOREO = new Set(["mico", "sagui", "bugio", "prego"]), VOA = new Set(["tucano", "saira", "tie", "sabia", "bemtevi", "maritaca", "araponga", "picapau", "gaviao", "sanhaco", "coruja", "urutau"]);
const GRUPO = { capivara: 3, boi: 4, anu: 4, sagui: 3, mico: 3, bugio: 2, prego: 2, maritaca: 3, queroquero: 2 };
const soarinho = () => { const l = M.D.locs.find(q => q.n === "Soarinho"); return l ? [l.x * S, l.y * S] : [0, 0]; };
function habitat(x, z) {
  const c = classe(x, z), m = altitude(x, z), noite = T.fr < 0.22 || T.fr > 0.82, op = [];
  let agua = false; for (const [a, b] of [[4, 0], [-4, 0], [0, 4], [0, -4], [0, 0]]) if (classe(x + a, z + b) === 5) agua = true;
  if (agua) { if (T.ind.agua >= 60) op.push("lontra"); op.push("capivara", "garca"); if (noite) op.push("sapo", "perereca"); }
  if (c === 11) op.push("garca", "sapo", "perereca", "capivara");
  if (c === 2 || c === 3) { op.push("boi", "anu", "queroquero", "joaobarro", "gaviao"); if (m < 400) op.push("seriema"); }
  if (c === 4 || c === 6) op.push("sagui", "sabia", "bemtevi", "sanhaco", "maritaca", "joaobarro");
  if (c === 1) { if (noite) op.push("coruja", "urutau", "coruja");
    else { op.push("tucano", "saira", "tie", "picapau", "jacu", "sabia", "bugio", "prego"); if (m > 250) op.push("araponga", "jacutinga"); if (m < 300) { const [sx, sz] = soarinho(); op.push("saira"); if (Math.hypot(x - sx, z - sz) < 900) op.push("mico", "mico", "mico"); else if (hash(x | 0, z | 0) < 0.15) op.push("mico"); }
      if (hash(x | 0, z | 0) < 0.35) op.push("anta"); if (m > 700 && hash(z | 0, x | 0) < 0.1) op.push("onca"); } }
  return op;
}
const audio = new Map();
function cantar(b) { const f = FAUNA[b.tipo], som = f && (f.som || f.foto); if (!som) return; const d = Math.hypot(b.x - G.eu.x, b.z - G.eu.z); if (d > 28) return;
  let a = audio.get(som); if (!a) { a = new Audio(`sons/${som}.mp3`); audio.set(som, a); } try { a.currentTime = 0; a.volume = Math.min(1, Math.max(0.08, Math.min(0.7, 1 - d / 30)) * 0.8 * ((G.cfg && G.cfg.amb != null ? G.cfg.amb : 0.6) / 0.6)); a.play().catch(() => {}); } catch {} }
let bichoId = 0;
// Bichos iguais para todos no mutirão: o mundo é dividido em quadrados de 40 blocos e o relógio do mundo
// (o mesmo para a sala toda) em turnos de 4 minutos. Em cada quadrado e turno, um sorteio fixo (hash) diz se há
// bicho, qual espécie e o caminho que ele faz. Assim cada aparelho calcula o mesmo bicho no mesmo lugar.
// Só a fuga quando alguém chega perto é de cada um (o bicho volta ao caminho depois).
const CEL = 40, TURNO = 240, vivosB = new Map();
const caminho = (sem, t, raio) => { const a = t * 0.05 + sem * 6.28, passo = Math.floor(a / 1.3), f = a / 1.3 - passo, e = f < 0.45 ? 0 : (f - 0.45) / 0.55, s = passo + e * e * (3 - 2 * e);
  return [raio * (0.65 * Math.sin(s * 1.1 + sem * 5) + 0.35 * Math.sin(s * 2.3 + sem * 11)), raio * (0.65 * Math.cos(s * 0.9 + sem * 7) + 0.35 * Math.cos(s * 1.9 + sem * 3))]; };
function bichosPasso(dt, t) {
  const tw = agora() / 1000;
  tBicho += dt;
  if (tBicho > 1.5) { tBicho = 0;
    const ci0 = Math.floor(G.eu.x / CEL), cj0 = Math.floor(G.eu.z / CEL), queremos = new Set();
    for (let ci = ci0 - 2; ci <= ci0 + 2; ci++) for (let cj = cj0 - 2; cj <= cj0 + 2; cj++) {
      const desloc = hash(ci * 13, cj * 7) * TURNO, turno = Math.floor((tw + desloc) / TURNO);
      if (hash(ci * 31 + turno, cj * 17 - turno * 3) > 0.34) continue;
      const cx = (ci + 0.2 + hash(ci + turno, cj * 3) * 0.6) * CEL, cz = (cj + 0.2 + hash(ci * 3, cj + turno) * 0.6) * CEL;
      if (!dentro(cx, cz)) continue; const op = habitat(cx, cz); if (!op.length) continue;
      const tipo = op[Math.floor(hash(ci * 5 + turno * 7, cj * 11) * op.length) % op.length], n = GRUPO[tipo] || 1;
      for (let k = 0; k < n; k++) { const id = `${ci},${cj},${turno},${k}`; queremos.add(id);
        if (!vivosB.has(id)) { const o = BICHOS_MOD[tipo](); o.userData.k = bichoId++; const sem = hash(ci * 7 + k, cj * 13 + turno);
          const b = { id, tipo, cx: cx + k * 1.6, cz: cz + (k % 2) * 1.4, sem, x: cx, z: cz, fx: 0, fz: 0, dir: 0, v: 0, o, alt: ARBOREO.has(tipo) ? 4 + sem * 2 : VOA.has(tipo) ? 4 + sem * 4 : 0, voa: VOA.has(tipo), raio: tipo === "lontra" || tipo === "capivara" || tipo === "garca" ? 3 : VOA.has(tipo) ? 9 : 6 };
          R.cena.add(o); vivosB.set(id, b); bichos.push(b); } } }
    for (let i = bichos.length - 1; i >= 0; i--) { const b = bichos[i]; if (!queremos.has(b.id)) { R.cena.remove(b.o); vivosB.delete(b.id); bichos.splice(i, 1); } } }
  if ((tSom -= dt) < 0) { tSom = 10 + Math.random() * 14; const vivos = bichos.filter(b => FAUNA[b.tipo] && (FAUNA[b.tipo].som || FAUNA[b.tipo].foto)); if (vivos.length) cantar(vivos[Math.floor(Math.random() * vivos.length)]); }
  for (const b of bichos) {
    const [px, pz] = caminho(b.sem, tw, b.raio), [qx, qz] = caminho(b.sem, tw - 0.25, b.raio);
    let nx = b.cx + px + b.fx, nz = b.cz + pz + b.fz; const vel = Math.hypot(px - qx, pz - qz) / 0.25;
    const d = Math.hypot(b.x - G.eu.x, b.z - G.eu.z), medo = b.tipo !== "boi" && d < (G.binoculo ? 2.5 : (G.eu.velH || 0) > 5 ? 9 : 5);
    if (d < 14 && FAUNA[b.tipo]) registrar("b:" + b.tipo, FAUNA[b.tipo].n);
    if (medo) { const a = Math.atan2(b.x - G.eu.x, b.z - G.eu.z), v = b.voa ? 6 : 4; b.fx += Math.sin(a) * v * dt; b.fz += Math.cos(a) * v * dt; if (b.voa) b.alt = Math.min(12, b.alt + dt * 4); }
    else { b.fx *= Math.max(0, 1 - dt * 0.25); b.fz *= Math.max(0, 1 - dt * 0.25); }
    const okAgua = b.tipo === "lontra" ? temRio(nx, nz) : b.voa || ARBOREO.has(b.tipo) || nivelAgua(nx, nz) < chao(nx, nz) + 0.3;
    if (!(okAgua && dentro(nx, nz))) { nx = b.x; nz = b.z; }
    if (Math.hypot(nx - b.x, nz - b.z) > 0.01) b.dir = Math.atan2(nx - b.x, nz - b.z);
    b.v = medo ? (b.voa ? 6 : 4) : vel; b.x = nx; b.z = nz;
    // bichos de árvore (macacos, sagui, bugio...) só ficam no alto se houver copa ali; senão andam no chão
    if (ARBOREO.has(b.tipo)) { const ck = Math.floor(b.x) + "," + Math.floor(b.z); if (b.ck !== ck) { b.ck = ck; const g = chao(b.x, b.z); let topo = 0;
      for (let y = g + 14; y >= g; y--) { const id = idEm(Math.floor(b.x), y, Math.floor(b.z)); const nm = id && NOME_ID[id], bl = nm && BLOCOS[nm]; if (bl && (bl.folha || nm.startsWith("tronco"))) { topo = y + 1 - g; break; } }
      b.alt = topo; } }
    const ch = b.tipo === "lontra" ? Math.max(chao(b.x, b.z), nivelAgua(b.x, b.z) - 0.2) : chao(b.x, b.z), voando = b.voa && b.v > 0.2;
    b.o.position.set(b.x, ch + b.alt + (b.v > 0.1 && !b.voa ? Math.abs(Math.sin(t * 8)) * 0.04 : 0) + (voando ? Math.sin(t * 3 + b.o.userData.k) * 0.3 : 0), b.z); b.o.rotation.y = b.dir;
    animarBicho(b.o, t, b.v, voando);
  }
}
export function fotografar() {
  const cam = R.cam, dir = new THREE.Vector3(); cam.getWorldDirection(dir); let best = null, bs = 0.2;
  for (const b of bichos) { const v = new THREE.Vector3(b.x - cam.position.x, b.o.position.y + 0.4 - cam.position.y, b.z - cam.position.z), d = v.length(); if (d > 34) continue; const ang = v.normalize().angleTo(dir); if (ang < bs) { bs = ang; best = b; } }
  for (const e of encantados) { const v = e.o.position.clone().sub(cam.position), d = v.length(); if (d < 30 && v.normalize().angleTo(dir) < 0.15) aviso("A foto saiu toda borrada... Os encantados não aparecem em fotografia.", "causo", 3); }
  som("ok"); const fl = $("#flash"); if (fl) { fl.classList.remove("on"); void fl.offsetWidth; fl.classList.add("on"); }
  const pr = fotografouPerigo(cam, dir);
  if (pr === "prova") return;
  if (pr === "jararaca") { best = { tipo: "jararaca" }; }
  if (!best) return aviso("Clique! Nenhum bicho na foto. Aponte a mira para um bicho.", "", 2);
  const f = FAUNA[best.tipo]; const novo = !G.desc.fauna[best.tipo]; G.desc.fauna[best.tipo] = 1; G.cont.fotos = (G.cont.fotos || 0) + 1;
  if (best.o) cantar(best);
  window.dispatchEvent(new CustomEvent("mm-carta", { detail: { tipo: "html", html: `<div class="carta-tipo">Foto para o álbum${novo ? " · nova!" : ""}</div><div class="carta-tit">${esc(f.n)}</div>${f.foto || f.fotoM ? `<img class="carta-img" src="img/bichos/${f.fotoM || f.foto}.webp" alt="" onerror="this.remove()"><div class="carta-leg">Foto real: iNaturalist${f.credM ? ", " + esc(f.credM) : " (licença livre)"}</div>` : ""}<p>${esc(f.txt)}</p>` } }));
}

// ---------------- encantados (tempero) ----------------
const encantados = []; let tEnc = 30;
function causo(id) { const novo = !G.desc.causo[id]; G.desc.causo[id] = 1; const c = CAUSOS[id]; if (novo) { fala("Encantado: " + c.n, `${esc(c.txt)} <i>${esc(c.regra)}</i>`, 10, "encantado"); window.dispatchEvent(new CustomEvent("mm-toast", { detail: `<b>Novo no álbum:</b> ${esc(c.n)} (encantado)` })); } else aviso(`<b>${c.n}</b>: <i>${c.regra}</i>`, "causo", 5); }
addEventListener("mm-causo", e => causo(e.detail));
function spriteBrilho(cor, tam) { const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 2, 32, 32, 32); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.3, cor); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); s.scale.setScalar(tam); return s; }
function criarEncantado(tipo, x, z) {
  const g = new THREE.Group();
  if (tipo === "saci") { const n = 160, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const h = Math.random() * 2.4, a = Math.random() * 6.28, r = 0.15 + h * 0.35; p.set([Math.cos(a) * r, h, Math.sin(a) * r], i * 3); }
    const geo2 = new THREE.BufferGeometry(); geo2.setAttribute("position", new THREE.BufferAttribute(p, 3)); const pts = new THREE.Points(geo2, new THREE.PointsMaterial({ color: 0xc9b08a, size: 0.12, transparent: true, opacity: 0.8 })); pts.name = "gira"; g.add(pts);
    const gorro = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.4, 8), lam(0xd83a2a)); gorro.position.y = 2.6; g.add(gorro); }
  if (tipo === "luz") { g.add(spriteBrilho("rgba(255,230,140,.9)", 1.6)); const l = new THREE.PointLight(0xffe08a, 4, 14, 1.5); g.add(l); g.position.y = 1.2; }
  if (tipo === "anhanga") { const corpo = quadrupede(0xf4f4f0, 0.5, 1.4, 1.3, [0.3, 0.35, 0.4], gg => { for (const s of [-1, 1]) { const ch = caixa(0.05, 0.6, 0.05, 0xe8e0d0, s * 0.15, 1.65, 0.75); ch.rotation.z = s * 0.4; gg.add(ch); } for (const s of [-1, 1]) { const o = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 5), new THREE.MeshBasicMaterial({ color: 0xff3a1a })); o.position.set(s * 0.1, 1.28, 0.95); gg.add(o); } }); g.add(corpo); g.add(spriteBrilho("rgba(255,255,255,.5)", 3)); }
  if (tipo === "corposeco") { const m2 = lam(0x5a5048); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 1.4, 6), m2); c.position.y = 0.9; g.add(c); const cab = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 5), m2); cab.position.y = 1.75; g.add(cab); for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.9, 4), m2); b.position.set(s * 0.22, 1.1, 0.1); b.rotation.x = -0.9; g.add(b); } }
  if (tipo === "maedagua") { for (let i = 0; i < 6; i++) { const s = spriteBrilho("rgba(120,200,255,.8)", 0.6); s.position.set(Math.cos(i) * 0.6, 0.6 + i * 0.15, Math.sin(i) * 0.6); g.add(s); } }
  if (tipo === "pegadas") { for (let i = 0; i < 8; i++) { const p = new THREE.Mesh(new THREE.CircleGeometry(0.14, 8), new THREE.MeshBasicMaterial({ color: 0x3a2a1a, transparent: true, opacity: 0.6 })); p.rotation.x = -Math.PI / 2; p.scale.set(1, 1.6, 1); p.position.set((i % 2 ? 0.25 : -0.25), 0.05, i * 0.9); g.add(p); } }
  g.position.set(x, chao(x, z) + (g.position.y || 0), z); R.cena.add(g);
  const e = { tipo, o: g, x, z, vida: tipo === "anhanga" ? 14 : tipo === "pegadas" ? 25 : 60, item: null }; encantados.push(e); return e;
}
const encVistos = new Set();
function encantadosPasso(dt, t) {
  const noite = T.fr < 0.22 || T.fr > 0.82, x = G.eu.x, z = G.eu.z, u = uso(x, z);
  // encantados também iguais para todos: quadrados de 64 blocos e turnos de 3 minutos do relógio do mundo
  tEnc -= dt;
  if (tEnc < 0) { tEnc = 3; const tw = agora() / 1000, ci0 = Math.floor(x / 64), cj0 = Math.floor(z / 64);
    for (let ci = ci0 - 1; ci <= ci0 + 1; ci++) for (let cj = cj0 - 1; cj <= cj0 + 1; cj++) {
      const turno = Math.floor((tw + hash(ci, cj * 5) * 180) / 180), id = `e${ci},${cj},${turno}`; if (encantados.some(e => e.id === id) || encVistos.has(id)) continue;
      const r = hash(ci * 19 + turno, cj * 23 - turno); if (r > 0.13) continue;
      const ex = (ci + 0.3 + hash(ci + turno * 3, cj) * 0.4) * 64, ez = (cj + 0.3 + hash(ci, cj + turno * 3) * 0.4) * 64, ue = uso(ex, ez), k = hash(ci * 3 + turno, cj * 3);
      let tipo = null;
      if (k < 0.3) tipo = "saci"; else if (k < 0.55 && noite && (ue === 2 || ue === 1)) tipo = "luz"; else if (k < 0.75 && noite && ue === 1) tipo = "pegadas"; else if (k < 0.9 && noite && T.ind.solo < 50) tipo = "corposeco";
      if (tipo) { encVistos.add(id); const e = criarEncantado(tipo, ex, ez); e.id = id; e.vida = 170; } } }
  for (let i = encantados.length - 1; i >= 0; i--) {
    const e = encantados[i], d = Math.hypot(e.x - x, e.z - z); e.vida -= dt;
    if (e.tipo === "saci" && d > 18 && !e.item) { e.o.getObjectByName("gira").rotation.y += dt * 9; }
    else if (e.tipo === "saci") { e.o.getObjectByName("gira").rotation.y += dt * 9; const alvoX = e.item ? e.x + (e.x - x) : x, alvoZ = e.item ? e.z + (e.z - z) : z, dir = Math.atan2(alvoX - e.x, alvoZ - e.z), v = e.item ? 5.5 : 3.4;
      e.x += Math.sin(dir) * v * dt; e.z += Math.cos(dir) * v * dt;
      if (!e.item && d < 1.4) { const op = Object.keys(G.inv).filter(k => ITENS[k].t !== "ferr"); if (op.length) { const k = op[Math.floor(Math.random() * op.length)]; tirar(k, 1); e.item = k; som("erro"); causo("saci"); aviso(`O redemoinho levou: <b>${ITENS[k].n}</b>!`, "causo", 3); } else e.vida = 0; } }
    if (e.tipo === "luz") { e.o.position.y = chao(e.x, e.z) + 1.3 + Math.sin(t * 2 + i) * 0.4; if (d < 9) { const dir = Math.atan2(e.x - x, e.z - z); e.x += Math.sin(dir) * 3 * dt; e.z += Math.cos(dir) * 3 * dt; e.seguido = (e.seguido || 0) + dt; }
      if (e.seguido > 6 && !e.pegou) { e.pegou = true; causo("luz"); G.vida.animo -= 15; $("#bussola").classList.add("girando"); setTimeout(() => $("#bussola").classList.remove("girando"), 15000); e.vida = 3; } }
    if (e.remoto && !e.contou && d < 10) { e.contou = true; causo(e.tipo === "anhanga" ? "anhanga" : e.tipo); }
    if (e.tipo === "anhanga") { e.o.lookAt(x, e.o.position.y, z); e.o.children.forEach(c => c.material && (c.material.opacity = Math.min(1, e.vida / 3))); }
    if (e.tipo === "corposeco") { const dir = Math.atan2(x - e.x, z - e.z); if (d > 20) {} else if (d > 1.5) { e.x += Math.sin(dir) * 1.2 * dt; e.z += Math.cos(dir) * 1.2 * dt; } else if (!e.pegou) { e.pegou = true; causo("corposeco"); ferir(2, "o susto do Corpo-Seco"); e.vida = 2; } if (!noite) e.vida = 0; }
    if (e.tipo === "pegadas" && !e.avisou && d < 6) { e.avisou = true; causo("curupira"); $("#bussola").classList.add("girando"); setTimeout(() => $("#bussola").classList.remove("girando"), 8000); }
    e.o.position.x = e.x; e.o.position.z = e.z; if (e.tipo !== "luz") e.o.position.y = chao(e.x, e.z);
    if (e.vida <= 0) { if (e.item) { dar(e.item, 1); aviso("O redemoinho se desfez e o item caiu perto de você.", "", 3); } R.cena.remove(e.o); encantados.splice(i, 1); }
  }
}
// encantados que surgem por causa de alguém (Anhangá, Mãe-d'água) aparecem também para os outros do mutirão
function avisarEncantado(tipo, x, z) { if (G.rede && G.rede.tipo !== "local") G.rede.set(`${G.base}/enc/${G.rede.k}`, { tipo, x: Math.round(x), z: Math.round(z), t: G.rede.agora() }).catch(() => {}); }
export function encantadoRemoto(k, v) { if (!v || !G.rede || k === G.rede.k || G.rede.agora() - v.t > 60000 || encantados.some(e => e.tipo === v.tipo && Math.hypot(e.x - v.x, e.z - v.z) < 10)) return;
  if (Math.hypot(v.x - G.eu.x, v.z - G.eu.z) > 120) return; const e = criarEncantado(v.tipo, v.x, v.z); e.remoto = true; if (v.tipo === "maedagua") e.vida = 30; }
export function cortouNativa(t) { if (G.cont.cortesNativas >= 2 && !encantados.some(e => e.tipo === "anhanga")) { avisarEncantado("anhanga", t.x + 6, t.z + 6); criarEncantado("anhanga", t.x + 6, t.z + 6); causo("anhanga"); G.vida.animo -= 12; } }
function encontroMaeDagua(nx, nz) { if (T.fr < 0.25 || T.fr > 0.8 || encantados.some(e => e.tipo === "maedagua") || T.ind.mata < 55) return; if (G.desc.causo.maedagua && Math.random() > 0.02) return;
  avisarEncantado("maedagua", nx, nz); criarEncantado("maedagua", nx, nz); causo("maedagua"); G.vida.agua = 100; }
export function usarEspecial(id, alv) {
  if (id === "peneira") { const s = encantados.find(e => e.tipo === "saci" && Math.hypot(e.x - G.eu.x, e.z - G.eu.z) < 3.5); if (s) { if (s.item) dar(s.item, 1); s.item = null; s.vida = 0; G.desc.causo.saci = 2; som("mag"); aviso("Você pegou o Saci na peneira! Ele devolveu o que levou e deixou o gorro vermelho de lembrança.", "causo", 5); return true; } aviso("Use a peneira num redemoinho do Saci.", "", 2); return true; }
  return false;
}
export function mexerEspecial(alv, pp) {
  const p = pp || pertoInteresse(); if (!p) return false;
  if (p.tipo === "placa") { leuPlaca(p.o); window.dispatchEvent(new CustomEvent("mm-carta", { detail: { tipo: "placa", o: p.o } })); return true; }
  if (p.tipo === "pat") { viuPat(p.o); window.dispatchEvent(new CustomEvent("mm-carta", { detail: { tipo: "pat", o: p.o } })); return true; }
  if (p.tipo === "feira") { window.dispatchEvent(new CustomEvent("mm-feira", { detail: p.o })); return true; }
  return false;
}

// ---------------- geoesferas e Lontrilha (em blocos) ----------------
const ESF = {}; let lontra = null;
function esferasPasso(dt, t) {
  const am = Object.keys(G.desc.amostra || {}).length;
  const cond = { litosfera: T.ind.solo >= 60 && am >= 3, hidrosfera: T.ind.agua >= 60 && (G.cont.mudasRio || 0) >= 3, atmosfera: T.ind.mata >= 60 && (G.cont.altMax || 0) >= 1000, pirosfera: (G.cont.fogos || 0) >= 3, biosfera: Object.keys(G.desc.fauna).length >= 8 && (G.cont.mudasNativas || 0) >= 10 };
  for (const k in cond) if (cond[k] && !G.esferas[k] && ESFERAS[k]) { G.esferas[k] = 1; som("mag"); fala(ESFERAS[k].n, `Eu despertei e agora acompanho o mutirão! Meu poder: ${esc(ESFERAS[k].poder)}`, 9, k); if (!G.esferaAtiva) G.esferaAtiva = k; window.dispatchEvent(new Event("mm-esferas")); }
  for (const k in ESFERAS) {
    const ativa = G.esferaAtiva === k && G.esferas[k];
    if (ativa && !ESF[k] && ESFERA_MOD[k]) { const g = new THREE.Group(), m = ESFERA_MOD[k](); m.scale.multiplyScalar(0.8); g.add(m); const halo = spriteBrilho(hexA(ESFERAS[k].cor, 0.45), 2); halo.position.y = 0.9; g.add(halo); R.cena.add(g); ESF[k] = { g, m, halo }; }
    if (!ativa && ESF[k]) { R.cena.remove(ESF[k].g); delete ESF[k]; }
    if (ESF[k]) { const e = ESF[k], a = G.eu.yaw - 1.25, px = G.eu.x + Math.sin(a) * -2.2, pz = G.eu.z + Math.cos(a) * -2.2;
      e.g.position.lerp(new THREE.Vector3(px, Math.max(G.eu.y, chao(px, pz)) + 0.6 + Math.sin(t * 2) * 0.15, pz), Math.min(1, dt * 3)); e.g.rotation.y = G.eu.yaw + Math.PI; animarPersonagem(e.m, t, 0); e.halo.material.opacity = 0.45 + Math.sin(t * 3) * 0.15; }
  }
  if (lontra) { lontra.vida -= dt; // a Lontrilha fica parada num lugar, só vira para olhar você
    lontra.g.position.y = chao(lontra.g.position.x, lontra.g.position.z); lontra.g.rotation.y = Math.atan2(G.eu.x - lontra.g.position.x, G.eu.z - lontra.g.position.z); animarPersonagem(lontra.g, t, 0, lontra.vida > lontra.ini - 3 ? 1 : 0);
    if (lontra.vida < 0 || Math.hypot(G.eu.x - lontra.g.position.x, G.eu.z - lontra.g.position.z) > 40) { R.cena.remove(lontra.g); lontra = null; } }
}
const hexA = (h, a) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
export function chamarLontrilha(seg = 25) {
  if (lontra) { lontra.vida = Math.max(lontra.vida, seg); lontra.ini = lontra.vida; return; }
  const a = G.eu.yaw + 0.6, x = G.eu.x - Math.sin(a) * 3.5, z = G.eu.z - Math.cos(a) * 3.5;   // um pouco à frente e à esquerda
  const g = lontrilhaVoxel(); g.position.set(x, chao(x, z), z); R.cena.add(g); lontra = { g, vida: seg, ini: seg }; }
addEventListener("mm-fala", () => chamarLontrilha(14));

// ---------------- marcas para as missões ----------------
export function missao(id) { if (id === "casa") G.flags.casaSegura = 1; if (id === "mutirao") G.flags.mutirao = 1; }
export function cavou(x, y, z, nome) {
  const cam = amostraDe(nome, x, z); if (!cam) return;
  G.cont.camadas = G.cont.camadas || {}; G.cont.camadas[cam.camada] = 1;

  if (nome === "areia" && temRio(x, z) && !G.avisoAreia) { G.avisoAreia = true; aviso("Tirar areia do leito do rio desmorona as margens e turva a água (Atlas p. 68). Cada buraco no leito pesa no índice de água da bacia.", "alerta", 6); }
}
export function amostra(h) {
  const cam = h && amostraDe(h.nome, h.x, h.z);
  if (!cam) return aviso("Bata com o martelo numa rocha ou no chão (terra, argila, areia) para guardar uma amostra.", "", 3);
  const novo = !G.desc.amostra[cam.nome]; G.desc.amostra[cam.nome] = { camada: cam.camada, onde: localidadeMaisProxima(h.x, h.z).nome };
  som(novo ? "ok" : "pegar"); aviso(`Amostra: <b>${esc(cam.nome)}</b> · ${esc(cam.camada)}${novo ? " (nova no caderno de campo!)" : ""}. ${cam.rocha ? "Mapa geológico, Atlas p. 54." : "Mapa de solos, Atlas p. 71."}`, novo ? "bom" : "", 5);

}
const plantadas = new Set();
export function plantou(tipo, x, z) {
  if (tipo === "nativa") { let rio = false; for (let a = -12; a <= 12 && !rio; a += 3) for (let b = -12; b <= 12; b += 3) if (temRio(x + a, z + b)) { rio = true; break; }
    if (rio) { G.cont.mudasRio = (G.cont.mudasRio || 0) + 1; aviso("Muda na beira do rio: é a mata ciliar, que segura a margem e protege a água.", "bom", 3); }
    G.cont.mudasNativas = (G.cont.mudasNativas || 0) + 1;
    const an = encantados.find(e => e.tipo === "anhanga"); if (an && G.cont.mudasNativas % 3 === 0) { an.vida = 2; aviso("O veado branco se acalmou e sumiu na mata.", "causo", 3); }
  } else { G.cont.culturas = G.cont.culturas || {}; G.cont.culturas[tipo] = 1; }
  G.roca = [x, z];
}
export function colocou(id, x, y, z) {
  if (["cama", "bancada"].includes(id) && G.inv && (G.casa || id === "cama")) { if (id === "cama") aviso("Use E na cama para marcar sua casa.", "", 3); }
  // casa: 20 blocos meus por perto + telhado + porta, fora da várzea
  let n = 0, telha = false, porta = false;
  for (let a = -6; a <= 6; a++) for (let b = -6; b <= 6; b++) for (let c = -1; c <= 5; c++) { const bl = W.b.get(`${x + a},${y + c - 2},${z + b}`); if (!bl || bl.m === "ar" || bl.ini) continue; if (ITENS[bl.m]?.t === "bloco" || bl.m.startsWith("parede")) n++; if (bl.m === "b_telha" || bl.m === "b_palha") telha = true; if (bl.m === "porta") porta = true; }
  if (n >= 20 && telha && porta) { if (rel(x, z) >= 9) { if (!G.avisoVarzea) { G.avisoVarzea = true; aviso("Sua casa está numa planície que alaga nas cheias. Que tal construir num lugar mais alto?", "alerta", 5); } } else missao("casa"); }
  // mutirão: blocos de várias pessoas
  const autores = new Set(); let total = 0; for (const b of W.b.values()) if (b.p) { autores.add(b.p); total++; }
  if (autores.size >= 2 && total >= 50) missao("mutirao");
}
export function fezReceita(id) { }

// ---------------- passo ----------------
let tInd = 0, tExp = 0, tMarc = 0;
export function entrou() { G.inicio = G.inicio || [G.eu.x, G.eu.y, G.eu.z]; for (const [k, v] of W.b) blocoMudou(k, v); chamarLontrilha(20); }
export function passo(dt, t) {
  atualizarTempo(dt);
  const dia = luzDoDia(T.fr, G.eu.x, G.eu.z, T.chuva);
  animarChuva(T.chuva, G.eu.x, G.eu.y, G.eu.z, dt);
  if ((tInd -= dt) < 0) { tInd = 2; T.ind = indicesBacia(); G.nus = T.ind.nus; }
  vida(dt); queimadas(dt); efeitosCheia(dt); bichosPasso(dt, t); encantadosPasso(dt, t); esferasPasso(dt, t);
  if ((tExp -= dt) < 0) { tExp = 0.7; explorar(); }
  if ((tMarc -= dt) < 0) { tMarc = 1.5; atualizarMarcas(); }
}
export function passoMenu(dt, t) { luzDoDia(0.36, G.eu.x, G.eu.z, 0); }
export const listaBichos = () => bichos.map(b => [b.id, b.tipo, Math.round(b.x), Math.round(b.z)]);
