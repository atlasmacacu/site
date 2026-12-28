// ===== MUTIRÃO MACACU · VIDAS, SAÚDE E DESAFIOS =====
// Corações (saúde) e vidas; perigos que dão ritmo ao jogo e falam do município: jararaca nas trilhas,
// armadilhas e caçadores na mata, focos de mosquito, lixo nos rios, deslizamentos no temporal,
// queda, afogamento, fogo, cheia e água contaminada. A qualidade da água muda de trecho para trecho.
import { M, S, classe, altitude, hash, MUNDO, localidadeMaisProxima } from "./mapa.js";
import { THREE, R, W, chao, idEm, nivelAgua, sujarBloco } from "./motor.js";
import { ID } from "./blocos.js";
import { ITENS, FAUNA } from "./itens.js";
import { G, $, esc, aviso, fala, som, dar, tirar, tem, mundoSet, salvarEu } from "./estado.js";
import { BICHOS_MOD, OBJ_MOD, animarBicho } from "./modelos.js";
import { montarAvatar, animarAvatar } from "./avatar.js";

const MAXS = 10; // meio-corações
// ---------------- saúde e vidas ----------------
let tRegen = 0, tFome = 0, tVeneno = 0, tFogo = 0, tCheia = 0, tAr = 0, imune = 0, perdeuNoTemporal = false;
export function ferir(meio, motivo = "", tipo = "") {
  if (!G.jogando || imune > 0 || meio <= 0) return;
  G.saude = Math.max(0, G.saude - meio); imune = 0.6; som("erro");
  const d = $("#dano"); if (d) { d.classList.remove("on"); void d.offsetWidth; d.classList.add("on"); }
  hudVida();
  if (G.saude <= 0) perderVida(motivo || "ferimentos");
}
export function curar(meio) { G.saude = Math.min(MAXS, G.saude + meio); hudVida(); }
function perderVida(motivo) {
  G.vidas -= 1; perdeuNoTemporal = true;
  const p = G.casa || G.inicio;
  if (G.vidas > 0) {
    aviso(`Você perdeu uma vida (${motivo}). Restam <b>${G.vidas}</b>. O mutirão levou você ${G.casa ? "para casa" : "de volta ao começo"}.`, "alerta", 6);
  } else {
    for (const k of Object.keys(G.inv)) { const it = ITENS[k]; if (!it || it.t === "ferr" || it.t === "equip") continue; const perde = Math.floor(G.inv[k] / 3); if (perde) tirar(k, perde); }
    G.vidas = 3; aviso(`<b>Fim da jornada</b> (${motivo}). Parte da mochila ficou pelo caminho. Você recomeça com 3 vidas.`, "alerta", 8);
    fala("Lontrilha", "Calma, todo mundo erra! Cuide dos corações: coma, beba água limpa e evite os perigos. Bora de novo?", 7);
  }
  G.saude = MAXS; G.veneno = 0; G.vida.energia = Math.max(G.vida.energia, 60); G.vida.agua = Math.max(G.vida.agua, 60); G.vida.animo = Math.max(G.vida.animo, 60);
  if (p) G.renascer = [...p]; G.eu.vy = 0; imune = 3; hudVida(); salvarEu();
}
export function hudVida() {
  const h = $("#coracoes"); if (!h) return; let s = "";
  for (let i = 0; i < MAXS / 2; i++) { const v = G.saude - i * 2; s += `<i class="cor ${v >= 2 ? "cheio" : v === 1 ? "meio" : "vazio"}${G.veneno > 0 ? " ven" : ""}"></i>`; }
  s += `<span class="vidas">${"<i class='vid'></i>".repeat(Math.max(0, G.vidas))}${"<i class='vid off'></i>".repeat(Math.max(0, 3 - G.vidas))}</span>`;
  h.innerHTML = s;
  const b = $("#bolhas"); if (b) { b.hidden = G.oxig >= 10; b.innerHTML = "<i></i>".repeat(Math.max(0, Math.ceil(G.oxig))); }
}
export function caiu(altura) { if (altura > 4.2 && !G.eu.nadando) ferir(Math.floor(altura - 3.2), "uma queda alta"); }
export function dormiu() { if (G.vidas < 3) { G.vidas++; aviso("Você dormiu bem e recuperou uma vida.", "bom", 3); } curar(MAXS); }

// ---------------- qualidade da água por trecho (simulação com o uso da terra do Atlas) ----------------
let nascIdx = null;
function nascentePerto(x, z, r = 45) { if (!nascIdx) return null; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const p of nascIdx.get((Math.floor(x / 64) + a) + "," + (Math.floor(z / 64) + b)) || []) if (Math.hypot(p[0] - x, p[1] - z) < r) return p; return null; }
export function qualidadeAgua(x, z, Tind = 68) {
  let urb = 0, pasto = 0, mata = 0, nn = 0;
  for (const a of [-36, -12, 12, 36]) for (const b of [-36, -12, 12, 36]) { const c = classe(x + a, z + b); if (c === 255 || c === 5) continue; nn++; if (c === 4 || c === 7 || c === 8) urb++; else if (c === 2 || c === 3 || c === 6) pasto++; else if (c === 1 || c === 9 || c === 10) mata++; }
  nn = nn || 1; let q = 70 + mata / nn * 26 - urb / nn * 60 - pasto / nn * 22;
  if (altitude(x, z) > 600) q += 10;
  let mudas = 0; for (const [k, p] of W.p) if (p.c === "nativa") { const [px, , pz] = k.split(",").map(Number); if (Math.abs(px - x) < 28 && Math.abs(pz - z) < 28) mudas++; }
  q += Math.min(26, mudas * 4.5);
  let lixos = 0; for (const l of LIXO) if (!removidos.lx.has(l.id) && Math.abs(l.X - x) < 40 && Math.abs(l.Z - z) < 40) lixos++;
  q -= Math.min(34, lixos * 6); q += (Tind - 68) * 0.35;
  const nasc = nascentePerto(x, z); if (nasc) q = Math.max(q, 92);
  q = Math.max(5, Math.min(100, Math.round(q)));
  const rot = q >= 70 ? "limpa" : q >= 45 ? "turva" : "poluída";
  const motivo = nasc ? "nascente com mata em volta" : q >= 70 ? (mudas ? "mata ciliar protegendo a margem" : "mata e pouca gente por perto") : lixos ? "lixo nas margens" : urb / nn > 0.3 ? "casas e ruas por perto: esgoto e lixo chegam ao rio" : pasto / nn > 0.4 ? "pasto sem mata ciliar: a terra desce com a chuva" : "pouca mata na beira do rio";
  return { q, rot, motivo, lixos, mudas };
}

// ---------------- objetos do mundo (determinísticos: todos veem os mesmos) ----------------
const LIXO = [], FOCOS = [], removidos = { lx: new Set(), ar: new Set(), mq: new Set() };
export function iniciarDesafios() {
  nascIdx = new Map(); for (const [x, y] of M.D.nascentes) { const X = x * S, Z = y * S, k = Math.floor(X / 64) + "," + Math.floor(Z / 64); if (!nascIdx.has(k)) nascIdx.set(k, []); nascIdx.get(k).push([X, Z]); }
  // lixo nas margens: mais perto das áreas com casas
  const casasEm = (x, z) => { let n = 0; for (const c of MUNDO.casas) if (Math.abs(c[0] - x) < 70 && Math.abs(c[1] - z) < 70 && ++n > 3) break; return n; };
  for (const r of M.D.rios) for (let i = 0; i < r.p.length; i += 6) {
    const X = r.p[i][0] * S, Z = r.p[i][1] * S, urb = casasEm(X, Z) > 3, prob = urb ? 0.55 : 0.04;
    if (hash(i * 7 + r.n.length, 913) > prob) continue;
    const j = Math.min(r.p.length - 1, i + 1), dx = r.p[j][0] - r.p[i][0], dz = r.p[j][1] - r.p[i][1], l = Math.hypot(dx, dz) || 1;
    for (let k = 0; k < (urb ? 2 : 1); k++) { const lado = hash(i, k * 3) < 0.5 ? -1 : 1; LIXO.push({ id: `${r.n.slice(4, 8)}${i}_${k}`, X: X + lado * (-dz / l) * 5 + (hash(i, k) - 0.5) * 6, Z: Z + lado * (dx / l) * 5 + (hash(k, i) - 0.5) * 6, tipo: ["sacola", "garrafa", "pneu", "garrafa"][Math.floor(hash(i * 3, k * 5) * 4)], lado, nx: -dz / l, nz: dx / l }); }
  }
  // focos de mosquito: água parada ao lado de algumas casas
  MUNDO.casas.forEach((c, i) => { if (hash(i * 13, 77) < 0.1) FOCOS.push({ id: "q" + i, X: c[0] + c[2] / 2 + 1.5, Z: c[1] + (hash(i, 5) - 0.5) * c[3], tipo: hash(i, 9) < 0.5 ? "pneu" : "vaso" }); });
}
export function removido(tipo, id, v) { if (v) removidos[tipo].add(id); else removidos[tipo].delete(id); const o = cena.get(tipo + id); if (o && v) { R.cena.remove(o); cena.delete(tipo + id); }
  if (tipo === "lx") { const l = LIXO.find(q => q.id === id); if (l) for (const a of [-32, -16, 0, 16, 32]) for (const b of [-32, -16, 0, 16, 32]) sujarBloco(Math.floor(l.X + a), 0, Math.floor(l.Z + b)); } }
// armadilhas: geradas pela grade (na mata)
function armadilhasPerto(x, z, raio) { const l = []; const C = 48; for (let a = Math.floor((x - raio) / C); a <= Math.floor((x + raio) / C); a++) for (let b = Math.floor((z - raio) / C); b <= Math.floor((z + raio) / C); b++) {
  if (hash(a * 31 + 7, b * 17 + 3) > 0.09) continue; const X = a * C + 8 + hash(a, b) * 32, Z = b * C + 8 + hash(b, a) * 32; if (classe(X, Z) !== 1) continue; const m = altitude(X, Z); if (m < 40 || m > 1000) continue;
  l.push({ id: a + "_" + b, X, Z, gaiola: hash(a + 5, b + 9) < 0.35 }); } return l; }

const cena = new Map(); // objetos 3D visíveis
// marcador amarelo "!" em cima do lixo, dos focos e das armadilhas: dá para ver de longe o que precisa de cuidado
let texMarca = null;
function marcador(cor) { if (!texMarca) { const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"); x.fillStyle = "#1d2a22"; x.beginPath(); x.arc(32, 32, 30, 0, 7); x.fill(); x.fillStyle = "#ffd23b"; x.beginPath(); x.arc(32, 32, 25, 0, 7); x.fill(); x.fillStyle = "#1d2a22"; x.font = "900 42px Nunito, sans-serif"; x.textAlign = "center"; x.fillText("!", 32, 47); texMarca = new THREE.CanvasTexture(c); }
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texMarca, depthTest: false, transparent: true })); s.scale.set(0.8, 0.8, 1); s.position.y = 1.7; s.renderOrder = 5; s.name = "marca"; return s; }
function mostrar(chave, X, Z, fab, rot = 0) { if (cena.has(chave)) return cena.get(chave); const o = fab(); o.scale.multiplyScalar(1.5); o.add(marcador()); o.position.set(X, chao(X, Z), Z); o.rotation.y = rot; R.cena.add(o); cena.set(chave, o); return o; }
function margemSeca(l) { // anda da posição até sair da água
  if (l.ok) return; for (let k = 0; k < 12; k++) { if (idEm(Math.floor(l.X), chao(l.X, l.Z) - 1, Math.floor(l.Z)) !== ID.agua && classe(l.X, l.Z) !== 5) { l.ok = true; return; } l.X += l.nx * l.lado; l.Z += l.nz * l.lado; } l.ok = true; }
let tObj = 0;
function atualizarObjetos() {
  const px = G.eu.x, pz = G.eu.z, R2 = 75 * 75, vivos = new Set();
  for (const l of LIXO) { if (removidos.lx.has(l.id) || (l.X - px) ** 2 + (l.Z - pz) ** 2 > R2) continue; margemSeca(l); const k = "lx" + l.id; vivos.add(k); mostrar(k, l.X, l.Z, OBJ_MOD[l.tipo], hash(l.X | 0, 3) * 6); }
  for (const f of FOCOS) { if (removidos.mq.has(f.id) || (f.X - px) ** 2 + (f.Z - pz) ** 2 > R2) continue; const k = "mq" + f.id; vivos.add(k); mostrar(k, f.X, f.Z, OBJ_MOD[f.tipo]); }
  for (const a of armadilhasPerto(px, pz, 75)) { if (removidos.ar.has(a.id)) continue; const k = "ar" + a.id; vivos.add(k); mostrar(k, a.X, a.Z, a.gaiola ? OBJ_MOD.gaiola : OBJ_MOD.armadilha, hash(a.X | 0, 1) * 6); }
  for (const [k, o] of cena) if (!vivos.has(k)) { R.cena.remove(o); cena.delete(k); } else { o.position.y = chao(o.position.x, o.position.z); const m = o.getObjectByName("marca"); if (m) m.position.y = 1.5 + Math.sin(performance.now() / 300 + o.position.x) * 0.12; }
}
// o que está perto para interagir (tecla E)
export function todosPerto() {
  const px = G.eu.x, pz = G.eu.z, l = [], d = (X, Z) => Math.hypot(X - px, Z - pz);
  for (const o of LIXO) if (!removidos.lx.has(o.id) && d(o.X, o.Z) < 2.8) l.push({ fonte: "des", tipo: "lixo", o, X: o.X, Z: o.Z, d: d(o.X, o.Z), txt: tem("saco_lixo") ? "E: recolher o lixo" : "Lixo na margem (precisa de saco de lixo)" });
  for (const o of FOCOS) if (!removidos.mq.has(o.id) && d(o.X, o.Z) < 2.8) l.push({ fonte: "des", tipo: "foco", o, X: o.X, Z: o.Z, d: d(o.X, o.Z), txt: "E: esvaziar a água parada" });
  for (const o of armadilhasPerto(px, pz, 6)) if (!removidos.ar.has(o.id) && d(o.X, o.Z) < 2.8) l.push({ fonte: "des", tipo: "armadilha", o, X: o.X, Z: o.Z, d: d(o.X, o.Z), txt: o.gaiola ? "E: soltar o passarinho da gaiola" : "E: desarmar a armadilha" });
  return l;
}
export function perto() {
  const px = G.eu.x, pz = G.eu.z, d = (X, Z) => Math.hypot(X - px, Z - pz);
  for (const l of LIXO) if (!removidos.lx.has(l.id) && d(l.X, l.Z) < 2.6) return { tipo: "lixo", o: l, txt: tem("saco_lixo") ? "E: recolher o lixo" : "Lixo na margem (precisa de saco de lixo)" };
  for (const f of FOCOS) if (!removidos.mq.has(f.id) && d(f.X, f.Z) < 2.6) return { tipo: "foco", o: f, txt: "E: esvaziar a água parada" };
  for (const a of armadilhasPerto(px, pz, 6)) if (!removidos.ar.has(a.id) && d(a.X, a.Z) < 2.6) return { tipo: "armadilha", o: a, txt: a.gaiola ? "E: soltar o passarinho da gaiola" : "E: desarmar a armadilha" };
  return null;
}
export function interagir(pp) {
  const p = pp || perto(); if (!p) return false;
  if (p.tipo === "lixo") { if (!tem("saco_lixo")) { aviso("Faça um saco de lixo (2 palhas, nas mãos) ou compre na feira.", "", 3); return true; }
    mundoSet(`lx/${p.o.id}`, 1); removido("lx", p.o.id, 1); dar("lixo", 1, localidadeMaisProxima(p.o.X, p.o.Z).nome); G.cont.lixo = (G.cont.lixo || 0) + 1; som("pegar");
    const resta = LIXO.filter(l => !removidos.lx.has(l.id) && Math.abs(l.X - p.o.X) < 40 && Math.abs(l.Z - p.o.Z) < 40).length;
    const q = qualidadeAgua(p.o.X, p.o.Z);
    aviso(resta ? `Lixo recolhido! Ainda há <b>${resta}</b> ${resta > 1 ? "lixos" : "lixo"} neste trecho do rio (procure o <b>!</b> amarelo). Água: <b>${q.rot}</b>.` : `<b>Trecho do rio limpo!</b> A água aqui ficou <b>${q.rot}</b>. Plante mudas nativas na margem (mata ciliar) para melhorar ainda mais. Leve o lixo reciclável para vender na feira.`, "bom", resta ? 3 : 6);
    checarRecuperou(); return true; }
  if (p.tipo === "foco") { mundoSet(`mq/${p.o.id}`, 1); removido("mq", p.o.id, 1); G.cont.mosquitos = (G.cont.mosquitos || 0) + 1; som("agua");
    aviso("Água parada esvaziada! Os mosquitos que transmitem dengue nascem em água parada.", "bom", 4); return true; }
  if (p.tipo === "armadilha") { mundoSet(`ar/${p.o.id}`, 1); removido("ar", p.o.id, 1); G.cont.armadilhas = (G.cont.armadilhas || 0) + 1; som("ok");
    if (p.o.gaiola) { G.vida.animo = Math.min(100, G.vida.animo + 15); aviso("Você soltou o passarinho! Prender aves silvestres em gaiola é crime ambiental.", "bom", 4); }
    else aviso("Armadilha desarmada. Caçar bicho silvestre é crime: denuncie à guarda-parque.", "bom", 4); return true; }
  return false;
}
let celulasTurvas = new Set();
export function viuAgua(x, z, q) { const k = Math.floor(x / 40) + "," + Math.floor(z / 40); if (q.q < 60) { celulasTurvas.add(k); if (!G.flags.viuTurva) explicarLimpeza(q); G.flags.viuTurva = 1; } else if (q.q >= 70 && celulasTurvas.has(k)) { G.flags.recuperou = 1; } }
// passo a passo da limpeza do rio, na primeira vez que a pessoa encontra água turva ou poluída
function explicarLimpeza(q) {
  fala("Lontrilha", `Essa água está <b>${q.rot}</b> (${q.motivo}). Bora limpar o rio? <b>1.</b> O saco de lixo já está na sua mochila. <b>2.</b> Procure o <b>!</b> amarelo nas margens: sacolas, garrafas e pneus. <b>3.</b> Chegue perto e use <b>E</b> (ou o botão Usar). <b>4.</b> Plante mudas nativas na beira do rio (mata ciliar). <b>5.</b> Venda o lixo reciclável na feira. A cor da água vai clareando!`, 14);
}
function checarRecuperou() { const q = qualidadeAgua(G.eu.x, G.eu.z); viuAgua(G.eu.x, G.eu.z, q); }

// ---------------- perigos que andam ----------------
const perigos = []; let tPer = 8, avisouCobra = 0;
function criarPerigo(tipo, x, z) {
  let o;
  if (tipo === "jararaca") o = BICHOS_MOD.jararaca();
  else if (tipo === "cacador") { o = montarAvatar({ pele: "#b5764a", cabelo: "raspado", corCabelo: "#1d1510", camisa: "#4a5a3a", baixo: "calca", corBaixo: "#3b3b44", chapeu: "bone", corChapeu: "#2b2f36" }); }
  else if (tipo === "enxame") { const n = 70, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) p.set([(Math.random() - 0.5) * 3, Math.random() * 2, (Math.random() - 0.5) * 3], i * 3); const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(p, 3)); o = new THREE.Points(g, new THREE.PointsMaterial({ color: 0x222222, size: 0.07 })); }
  else if (tipo === "desmate") { o = new THREE.Group(); for (let i = 0; i < 6; i++) { const t = OBJ_MOD.toco(); t.position.set((hash(i, 2) - 0.5) * 9, 0, (hash(2, i) - 0.5) * 9); o.add(t); } }
  else if (tipo === "boitata") { o = BICHOS_MOD.jararaca(); o.traverse(m => { if (m.isMesh) m.material = new THREE.MeshBasicMaterial({ color: 0xff8a2a }); }); o.scale.setScalar(3); const l = new THREE.PointLight(0xff8a2a, 3, 16); l.position.y = 0.6; o.add(l); }
  else if (tipo === "rocha") { o = new THREE.Group(); for (let i = 0; i < 5; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ color: i % 2 ? 0x8a5a34 : 0x9a9a94 })); b.position.set((Math.random() - 0.5) * 5, 8 + Math.random() * 6, (Math.random() - 0.5) * 5); b.userData.vy = 0; o.add(b); } }
  o.position.set(x, chao(x, z), z); R.cena.add(o);
  const e = { tipo, o, x, z, dir: Math.random() * 6.28, v: 0, t: 0, vida: tipo === "jararaca" ? 120 : tipo === "cacador" ? 90 : tipo === "desmate" ? 200 : tipo === "rocha" ? 8 : 60 };
  perigos.push(e); return e;
}
export function fotografouPerigo(cam, dir) {
  for (const e of perigos) { if (e.tipo !== "cacador" && e.tipo !== "desmate" && e.tipo !== "jararaca") continue; const v = e.o.position.clone().add(new THREE.Vector3(0, 0.8, 0)).sub(cam.position), d = v.length(); if (d > 40 || v.normalize().angleTo(dir) > 0.25) continue;
    if (e.tipo === "jararaca") return "jararaca";
    G.flags.prova = 1; aviso(e.tipo === "cacador" ? "Você fotografou o caçador. Leve a prova para a guarda-parque Bia (sede do Parque Estadual dos Três Picos)." : "Você fotografou o desmatamento ilegal. Leve a prova para a guarda-parque Bia.", "bom", 6); return "prova"; }
  return null;
}
function passoPerigos(dt, t, T) {
  const px = G.eu.x, pz = G.eu.z, c = classe(px, pz), m = altitude(px, pz), noite = T.fr < 0.22 || T.fr > 0.82;
  tPer -= dt;
  if (tPer < 0 && perigos.length < 4) { tPer = 14 + Math.random() * 18; const r = Math.random(), a = Math.random() * 6.28, longe = d => [px + Math.cos(a) * d, pz + Math.sin(a) * d];
    if (r < 0.32 && (c === 1 || c === 10 || c === 6) && !perigos.some(e => e.tipo === "jararaca")) { const [x, z] = longe(10 + Math.random() * 10); criarPerigo("jararaca", x, z); }
    else if (r < 0.48 && c === 1 && m < 1000 && !perigos.some(e => e.tipo === "cacador")) { const [x, z] = longe(30); criarPerigo("cacador", x, z); }
    else if (r < 0.58 && c === 1 && !perigos.some(e => e.tipo === "desmate") && !G.flags.denunciou) { const [x, z] = longe(38); criarPerigo("desmate", x, z); aviso("Barulho de motosserra na mata... Pode ser desmatamento ilegal. Fotografe de longe e avise a guarda-parque.", "alerta", 6); }
    else if (r < 0.75 && noite && [...W.f.values()].includes(1) && !perigos.some(e => e.tipo === "boitata")) { for (const [k, v] of W.f) if (v === 1) { const [x, z] = k.split(",").map(Number); if (Math.hypot(x - px, z - pz) < 60) { criarPerigo("boitata", x + 4, z + 4); window.dispatchEvent(new CustomEvent("mm-causo", { detail: "boitata" })); break; } } }
  }
  // mosquitos nos focos (fim de tarde, noite e chuva; mais no verão)
  const temMosq = (T.chuva > 0.2 || T.fr > 0.7 || T.fr < 0.25 || T.est === 1);
  for (const f of FOCOS) { if (removidos.mq.has(f.id) || !temMosq) continue; const d = Math.hypot(f.X - px, f.Z - pz); if (d < 9 && !perigos.some(e => e.foco === f.id)) { const e = criarPerigo("enxame", f.X, f.Z); e.foco = f.id; } }
  // deslizamento: temporal, encosta íngreme e sem mata
  if (T.tempestade && c !== 1 && c !== 9 && !perigos.some(e => e.tipo === "rocha")) { const inc = Math.abs(altitude(px + 6, pz) - altitude(px - 6, pz)) + Math.abs(altitude(px, pz + 6) - altitude(px, pz - 6));
    if (inc > 55 && Math.random() < dt * 0.05) { aviso("A terra está estalando na encosta! <b>Deslizamento</b>: saia daí!", "alerta", 5); som("alerta"); setTimeout(() => { if (G.jogando) criarPerigo("rocha", G.eu.x + (Math.random() - 0.5) * 4, G.eu.z + (Math.random() - 0.5) * 4); }, 3500); } }
  for (let i = perigos.length - 1; i >= 0; i--) {
    const e = perigos[i], d = Math.hypot(e.x - px, e.z - pz); e.vida -= dt;
    if (e.tipo === "jararaca") {
      e.t -= dt; if (e.t < 0) { e.t = 2 + Math.random() * 4; e.dir += (Math.random() - 0.5) * 2; e.v = Math.random() < 0.5 ? 0 : 0.5; }
      e.x += Math.sin(e.dir) * e.v * dt; e.z += Math.cos(e.dir) * e.v * dt; animarBicho(e.o, t, e.v);
      if (d < 4.5 && Date.now() - avisouCobra > 20000) { avisouCobra = Date.now(); aviso("<b>Jararaca!</b> Afaste-se devagar e não mexa nela.", "alerta", 4); som("alerta"); }
      if (d < 1.3 && !G.veneno) { if (tem("perneira")) { aviso("A jararaca deu o bote, mas a perneira protegeu você!", "bom", 3); e.vida = 0; }
        else { G.veneno = 1; ferir(3, "picada de cobra"); aviso("Você foi picado! Procure o <b>posto de saúde</b> (Dona Rosa, na Sede). O soro só é aplicado lá. Não faça torniquete.", "alerta", 8); e.vida = 0; } }
    }
    if (e.tipo === "cacador") { const foge = d < 11; e.dir = foge ? Math.atan2(e.x - px, e.z - pz) : e.dir + (Math.random() - 0.5) * dt; const v = foge ? 5 : 1.2;
      e.x += Math.sin(e.dir) * v * dt; e.z += Math.cos(e.dir) * v * dt; e.o.rotation.y = e.dir; animarAvatar(e.o, t, v, 0, false); if (d > 90) e.vida = 0; }
    if (e.tipo === "enxame") { const f = FOCOS.find(q => q.id === e.foco); if (!f || removidos.mq.has(f.id) || !temMosq || d > 14) e.vida = 0;
      else { e.x += (px - e.x) * Math.min(1, dt * 0.8); e.z += (pz - e.z) * Math.min(1, dt * 0.8); e.o.rotation.y += dt * 3;
        if (d < 3 && G.repelente <= 0) { e.pic = (e.pic || 0) + dt; G.vida.animo -= dt * 1.5; if (e.pic > 6) { e.pic = 0; ferir(1, "picadas de mosquito"); aviso("Mosquitos! Elimine a água parada (use E no pneu ou no vaso) ou passe repelente.", "alerta", 3); } } } }
    if (e.tipo === "boitata") { e.dir += dt * 1.2; e.x = e.x + Math.sin(e.dir) * dt * 4; e.z = e.z + Math.cos(e.dir) * dt * 4; e.o.rotation.y = e.dir + Math.PI / 2; animarBicho(e.o, t, 1); e.o.position.y = chao(e.x, e.z) + 1.5 + Math.sin(t * 2) * 0.4;
      if (![...W.f.values()].includes(1)) { e.vida = 0; G.vida.animo = Math.min(100, G.vida.animo + 20); aviso("O fogo apagou e o Boitatá sumiu, agradecido.", "causo", 4); } }
    if (e.tipo === "rocha") { for (const b of e.o.children) { b.userData.vy -= 20 * dt; b.position.y = Math.max(0.5, b.position.y + b.userData.vy * dt); b.rotation.x += dt * 3; }
      if (!e.bateu && e.o.children.every(b => b.position.y <= 0.6)) { e.bateu = true; if (d < 3.5) ferir(4, "deslizamento de terra"); } }
    e.o.position.x = e.x; e.o.position.z = e.z; if (e.tipo !== "boitata" && e.tipo !== "rocha") e.o.position.y = chao(e.x, e.z);
    if (e.vida <= 0) { R.cena.remove(e.o); perigos.splice(i, 1); }
  }
}
// ---------------- passo ----------------
let temporalAntes = false;
export function passoDesafios(dt, t, T) {
  if ((tObj -= dt) < 0) { tObj = 1.5; atualizarObjetos(); }
  passoPerigos(dt, t, T);
  imune = Math.max(0, imune - dt); G.repelente = Math.max(0, (G.repelente || 0) - dt);
  const v = G.vida;
  // fome, sede e ânimo zerados machucam aos poucos
  if ((tFome -= dt) < 0) { tFome = 4; if (v.energia <= 0) ferir(1, "fome"); else if (v.agua <= 0) ferir(1, "sede"); else if (v.animo <= 0) ferir(1, "cansaço e medo"); }
  // recupera a saúde com energia e água boas
  if ((tRegen -= dt) < 0) { tRegen = 6; if (v.energia > 55 && v.agua > 55 && !G.veneno && G.saude < MAXS) { curar(1); v.energia -= 1.5; } }
  // veneno de cobra: tira saúde até o tratamento (não mata sozinho)
  if (G.veneno) { G.veneno += dt; if ((tVeneno -= dt) < 0) { tVeneno = 7; if (G.saude > 2) ferir(1, "veneno"); } if (G.veneno > 240) { G.veneno = 0; aviso("O efeito do veneno passou, mas na vida real picada de cobra é sempre caso de hospital.", "", 5); } }
  // fôlego debaixo d'água
  const sub = idEm(Math.floor(G.eu.x), Math.floor(G.eu.y + 1.6), Math.floor(G.eu.z)) === ID.agua;
  if (sub) { G.oxig = Math.max(0, G.oxig - dt * 0.9); if (G.oxig <= 0 && (tAr -= dt) < 0) { tAr = 1.2; ferir(2, "afogamento"); } } else G.oxig = Math.min(10, G.oxig + dt * 4);
  // fogo e cheia
  if ((tFogo -= dt) < 0) { tFogo = 1; const fk = Math.floor(G.eu.x / 2) * 2 + "," + Math.floor(G.eu.z / 2) * 2; if (W.f.get(fk) === 1) { ferir(2, "queimadura"); aviso("Está pegando fogo aqui! Saia e jogue água.", "alerta", 2); } }
  if (G.eu.nadando && W.cheia > 0.7 && (tCheia -= dt) < 0) { tCheia = 2.5; ferir(1, "correnteza da cheia"); }
  // temporal sem perder vida
  if (T.tempestade && !temporalAntes) { perdeuNoTemporal = false; }
  if (!T.tempestade && temporalAntes && !perdeuNoTemporal) { G.flags.passouTemporal = 1; }
  temporalAntes = T.tempestade;
  if ((t * 4 | 0) % 2 === 0) hudVida();
}
export const pertos = { lixo: () => maisPerto(LIXO.filter(l => !removidos.lx.has(l.id))), foco: () => maisPerto(FOCOS.filter(f => !removidos.mq.has(f.id))), armadilha: () => maisPerto(armadilhasPerto(G.eu.x, G.eu.z, 300).filter(a => !removidos.ar.has(a.id))) };
function maisPerto(l) { let b = null, bd = 1e18; for (const p of l) { const d = (p.X - G.eu.x) ** 2 + (p.Z - G.eu.z) ** 2; if (d < bd) { bd = d; b = p; } } return b ? [b.X, b.Z] : null; }
export { nascentePerto };
