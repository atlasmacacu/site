// ===== MUTIRÃO MACACU · PATRIMÔNIOS CONSTRUÍDOS EM BLOCOS =====
// Os patrimônios do banco do Atlas Macacu (aba Patrimônios do site) que são construções ganham uma versão
// em blocos no lugar certo (coordenadas do banco). São versões inspiradas, não plantas fiéis.
// Patrimônios naturais (cachoeiras, árvores notáveis, grutas) também ganham destaque no terreno.
import { alturaSuave, hash, rioVetor, rodoviaEm, pontoRodovia, tirarCasasEm, casaEm, classe, addTrilha, ROD } from "./mapa.js";
import { ID } from "./blocos.js";

export const ESTR = [];
// letreiros com texto (malhas, não blocos): o do Portal da Cidade
export const LETREIROS = [];
const IDX = new Map(); // grade de 64 em 64
const TIPOS = [
  [/sant[ií]ssima trindade/i, "trindade"], [/tenda esp/i, "tenda"], [/ru[ií]na[s]? da igreja/i, "ruina"], [/igreja matriz/i, "matriz"], [/igreja de santana/i, "igreja"], [/capela/i, "capela"],
  [/casar[aã]o/i, "casarao"], [/esta[cç][aã]o ferrovi/i, "estacao"], [/aqueduto/i, "aqueduto"], [/represa/i, "represa"], [/portal/i, "portal"],
  [/engenho/i, "engenho"], [/antigo f[oó]rum/i, "predio"], [/posto telegr/i, "postinho"], [/^cachoeira/i, "cachoeira"],
  [/^jequitib[aá]$/i, "jequitiba"], [/sapucaieira/i, "sapucaieira"], [/tenda esp|il[eê] ax[eé]/i, "templo"], [/sede do parque|regua/i, "sede"], [/parque de exposi/i, "exposicoes"],
  [/terra santa/i, "terrasanta"], [/gruta|furna/i, "gruta"], [/rampa de voo/i, "rampa"], [/pra[cç]a|fonte do encontro|parque da cidade/i, "praca"],
  // lugares naturais do Atlas que antes ficavam só com o totem
  [/balne[aá]rio/i, "balneario"], [/^po[cç]o|^pocinho|piscinas|prainha|tanque grande/i, "poco"], [/^pedra |focinho de porco/i, "pedra"],
  [/^pico |mirante/i, "marco"], [/lagoa/i, "lagoa"], [/motocross/i, "pista"],
];
const TAM = { ruina: [6, 8, 18], matriz: [9, 12, 15], igreja: [5, 9, 13], capela: [4, 5, 8], casarao: [8, 6, 13], estacao: [16, 6, 7], aqueduto: [12, 4, 10], represa: [9, 9, 6], terrasanta: [9, 8, 9],
  portal: [8, 3, 10], exposicoes: [9, 7, 10], engenho: [9, 6, 7], predio: [6, 5, 9], postinho: [4, 4, 6], cachoeira: [7, 10, 20], jequitiba: [7, 7, 22], sapucaieira: [5, 5, 15], templo: [5, 5, 7], tenda: [6, 7, 8], trindade: [7, 8, 16], sede: [6, 6, 7],
  gruta: [5, 5, 7], rampa: [3, 6, 4], praca: [8, 8, 6], balneario: [7, 7, 5], poco: [5, 5, 4], pedra: [8, 8, 17], marco: [3, 3, 7], lagoa: [9, 7, 3], pista: [11, 7, 3] };
export function carregarMonumentos(pats) {
  ESTR.length = 0; IDX.clear(); LETREIROS.length = 0;
  for (const p of pats) {
    const t = TIPOS.find(([re]) => re.test(p.nome)); if (!t) continue;
    const tipo = t[1], [rx, rz, h] = TAM[tipo]; let x = Math.round(p.x), z = Math.round(p.z);
    // Fica no ponto do banco (convertido com o ajuste afim de mapa.js). Só sai do lugar se cair dentro do leito do rio
    // ou em cima de uma rodovia estadual (o Portal da Cidade é o único que fica sobre a RJ-116), e mesmo assim vai
    // para o chão livre mais perto (até 24 blocos ≈ 190 m). Ruas de bairro não empurram: a construção ocupa o lugar.
    // Patrimônios de água (poços, balneários, prainhas, lagoas, cachoeiras) ficam onde estão, na beira do rio.
    const agua = ["cachoeira", "gruta", "poco", "balneario", "lagoa"].includes(tipo);
    const naPista = (cx, cz) => { if (tipo === "portal") return false; const rv = rodoviaEm(cx, cz); return !!rv && rv.r.rod && rv.d < rv.r.hw + 1.5; };
    const ocupado = (cx, cz) => ESTR.some(e => Math.abs(e.x - cx) < e.rx + rx + 2 && Math.abs(e.z - cz) < e.rz + rz + 2);
    const livre = (cx, cz) => { if (ocupado(cx, cz)) return false;
      for (let a = -rx; a <= rx; a += 2) for (let b = -rz; b <= rz; b += 2) if ((!agua && rioVetor(cx + a, cz + b, 1)) || naPista(cx + a, cz + b)) return false; return true; };
    if (!livre(x, z)) { let ok = null; for (let r = 2; r <= 24 && !ok; r += 2) for (let k = 0; k < 24 && !ok; k++) { const a = k / 24 * Math.PI * 2, cx = Math.round(x + Math.cos(a) * r), cz = Math.round(z + Math.sin(a) * r); if (livre(cx, cz)) ok = [cx, cz]; }
      // sem lugar livre perto: só não pode ficar em cima de outro patrimônio (vai para o lado, até 44 blocos)
      if (!ok) for (let r = 4; r <= 44 && !ok; r += 2) for (let k = 0; k < 24 && !ok; k++) { const a = k / 24 * Math.PI * 2, cx = Math.round(x + Math.cos(a) * r), cz = Math.round(z + Math.sin(a) * r); if (!ocupado(cx, cz)) ok = [cx, cz]; }
      if (ocupado(x, z) && !ok) continue;
      if (ok) { [x, z] = ok; p.x = x; p.z = z; } }
    const e = { id: p.id, nome: p.nome, tipo, x, z, rx, rz, h, base: null, arvore: /s[aã]o jos[eé]/i.test(p.nome) };
    if (tipo === "portal") {
      // o pórtico atravessa a RJ-116 no ponto da pista mais perto do banco, de través (perpendicular à pista)
      const q = pontoRodovia(x, z, "RJ-116", 80);
      if (q) { const P = q.r.p, a = P[Math.max(0, q.i - 3)], b = P[Math.min(P.length - 1, q.i + 3)];
        let ang = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2;   // direção da viga
        const passo = Math.PI / 2, perto = Math.round(ang / passo) * passo; if (Math.abs(ang - perto) < 0.21) ang = perto;   // quase reta no eixo: fica reto
        e.x = x = Math.round(q.x); e.z = z = Math.round(q.z); e.ang = ang; e.rx = e.rz = 8;
        const rv = rodoviaEm(x, z); e.base = rv ? Math.round(rv.h) : null;
        const cb = Math.cos(ang), sb = Math.sin(ang); p.x = x + cb * 9; p.z = z + sb * 9;   // o totem fica na calçada, ao lado do pilar
        // letreiro com o texto dos dois lados (uma caixa com textura, desenhada em vivo.js)
        LETREIROS.push({ texto: "CIDADE DAS ÁGUAS CRISTALINAS", x: x + 0.5, y: baseDe(e) + 7.5, z: z + 0.5, ang, larg: 9.4, alt: 1, prof: 3.1 });
      }
    }
    ESTR.push(e);
    for (let a = Math.floor((x - rx - 2) / 64); a <= Math.floor((x + rx + 2) / 64); a++) for (let b = Math.floor((z - rz - 2) / 64); b <= Math.floor((z + rz + 2) / 64); b++) { const k = a + "," + b; if (!IDX.has(k)) IDX.set(k, []); IDX.get(k).push(e); }
  }
  tirarCasasEm(ESTR.map(e => ({ x0: e.x - e.rx - 3, x1: e.x + e.rx + 3, z0: e.z - e.rz - 3, z1: e.z + e.rz + 3 })));
  return ESTR;
}
const baseDe = e => e.base ?? (e.base = alturaSuave(e.x, e.z));
export function monumentoEm(x, z, margem = 0) {
  for (const e of IDX.get(Math.floor(x / 64) + "," + Math.floor(z / 64)) || []) if (Math.abs(x - e.x) <= e.rx + margem && Math.abs(z - e.z) <= e.rz + margem) return e;
  return null;
}
export function estruturasPerto(x0, z0, x1, z1) {
  const s = new Set(); for (let a = Math.floor(x0 / 64) - 1; a <= Math.floor(x1 / 64) + 1; a++) for (let b = Math.floor(z0 / 64) - 1; b <= Math.floor(z1 / 64) + 1; b++)
    for (const e of IDX.get(a + "," + b) || []) if (e.x + e.rx >= x0 - 1 && e.x - e.rx <= x1 + 1 && e.z + e.rz >= z0 - 1 && e.z - e.rz <= z1 + 1) { baseDe(e); s.add(e); }
  return [...s];
}
export const alturaEstrutura = e => baseDe(e) + e.h + 2;
// clareiras: em volta da placa de entrada e dos moradores de cada localidade e dos pontos de ônibus não nascem
// árvores (antes a placa e o ponto ficavam escondidos no meio da mata). Registradas por jogo.js ao carregar.
const CLAR = new Map();
export function addClareira(x, z, r) { for (let a = Math.floor((x - r) / 32); a <= Math.floor((x + r) / 32); a++) for (let b = Math.floor((z - r) / 32); b <= Math.floor((z + r) / 32); b++) { const k = a + "," + b; if (!CLAR.has(k)) CLAR.set(k, []); CLAR.get(k).push([x, z, r * r]); } }
export function clareiraEm(x, z) { for (const [cx, cz, r2] of CLAR.get(Math.floor(x / 32) + "," + Math.floor(z / 32)) || []) if ((x - cx) ** 2 + (z - cz) ** 2 <= r2) return true; return false; }
// mata mais rala em volta do centro das localidades rurais: no mapa de uso da terra, muitas aparecem cobertas de
// mata, mas ali há casas, pastos e roças. Fator de 0,15 no centro a 1 na borda do raio.
const RALO = new Map();
export function addRalo(x, z, r) { for (let a = Math.floor((x - r) / 64); a <= Math.floor((x + r) / 64); a++) for (let b = Math.floor((z - r) / 64); b <= Math.floor((z + r) / 64); b++) { const k = a + "," + b; if (!RALO.has(k)) RALO.set(k, []); RALO.get(k).push([x, z, r]); } }
export function raloEm(x, z) { let f = 1; for (const [cx, cz, r] of RALO.get(Math.floor(x / 64) + "," + Math.floor(z / 64)) || []) { const d = Math.hypot(x - cx, z - cz) / r; if (d < 1) f = Math.min(f, 0.15 + 0.85 * d * d); } return f; }
// trilhas até os patrimônios naturais (cachoeiras, poços, pedras, picos, grutas, árvores notáveis) que ficam longe
// das estradas: um caminho de terra a partir da via mais perto, com uma placa de madeira na entrada
export const PLACAS_TRILHA = [];
const NATURAIS = ["cachoeira", "poco", "balneario", "gruta", "pedra", "marco", "lagoa", "jequitiba", "sapucaieira", "rampa"];
export function montarTrilhas() {
  PLACAS_TRILHA.length = 0;
  for (const e of ESTR) { if (!NATURAIS.includes(e.tipo)) continue;
    let q = null, bd = 1e9;
    for (const r of ROD.lista) { if (r.n === "trilha") continue; for (let i = 0; i < r.p.length; i += 2) { const d = Math.hypot(r.p[i][0] - e.x, r.p[i][1] - e.z); if (d < bd) { bd = d; q = { x: r.p[i][0], z: r.p[i][1] }; } } }
    const raio = Math.max(e.rx, e.rz) + 2; if (!q || bd < raio + 6 || bd > 140) continue;
    const ux = (e.x - q.x) / bd, uz = (e.z - q.z) / bd, L = bd - raio, pts = [];
    let livre = true; for (let t = 0; t <= L; t += 2) { const x = q.x + ux * t, z = q.z + uz * t; if (casaEm(x, z, 1) || (t > 4 && monumentoEm(x, z, 0) && monumentoEm(x, z, 0) !== e)) { livre = false; break; } pts.push([x, z]); }
    if (livre && pts.length >= 2) addTrilha("Trilha para " + e.nome, pts);
    const nome = e.nome.length > 26 ? e.nome.slice(0, 25) + "…" : e.nome, m = Math.round(bd * 8 / 10) * 10;
    PLACAS_TRILHA.push({ x: q.x + ux * 3 - uz * 2.6, z: q.z + uz * 3 + ux * 2.6, ang: Math.atan2(uz, ux), texto: nome, sub: livre ? `trilha · ${m} m` : `a ${m} m daqui` });
  }
}
// ponto de chão livre mais perto (fora de casas, patrimônios construídos, rio e pista), para placas, pontos de
// ônibus, totens e moradores: antes eles ficavam no telhado das casas, porque o chão é o bloco sólido mais alto
const LIVRE = new Map();
export function lugarLivre(x, z) {
  const k = Math.round(x * 2) + "," + Math.round(z * 2); if (LIVRE.has(k)) return LIVRE.get(k);
  const ok = (cx, cz) => !casaEm(cx, cz, 1) && !monumentoEm(cx, cz, 1) && classe(cx, cz) !== 5 && !rioVetor(cx, cz, 0.6) && !((rv => rv && rv.d < rv.r.hw + 0.6)(rodoviaEm(cx, cz)));
  let out = [x, z];
  if (!ok(x, z)) { let achou = null; for (let r = 1; r <= 24 && !achou; r += 1) for (let i = 0; i < 16 && !achou; i++) { const a = i / 16 * Math.PI * 2, cx = x + Math.cos(a) * r, cz = z + Math.sin(a) * r; if (ok(cx, cz)) achou = [cx, cz]; } if (achou) out = achou; }
  if (LIVRE.size > 20000) LIVRE.clear(); LIVRE.set(k, out); return out;
}

// ---------------- construção ----------------
// Portal da Cidade (foto enviada ao Atlas): pórtico branco sobre a RJ-116, na chegada à Sede, letreiro azul iluminado
// "Cidade das Águas Cristalinas" dos dois lados, pilar com faixa de luz amarela e uma onda branca por cima.
// O modelo é desenhado em coordenadas próprias (u ao longo da viga, v ao longo da pista) e rasterizado em blocos
// no ângulo da rodovia; o letreiro é uma caixa com textura (vivo.js), então a faixa do meio fica vazia.
function construirPortal(put, X, B, Z, ang) {
  const cb = Math.cos(ang), sb = Math.sin(ang);
  const onda = new Map([[-2, [9]], [-1, [9]], [0, [10]], [1, [10]], [2, [11]], [3, [11]], [4, [12]], [5, [12]], [6, [11]], [7, [10, 9]]]);
  const forma = (u, v, y) => {
    const pilar = (u >= 5 && u <= 6) || (u <= -5 && u >= -6);
    if (pilar && Math.abs(v) <= 1 && y >= -4 && y <= 6) return u === 5 && v === 1 && y > 0 ? ID.luz_amarela : ID.b_caiado;
    if (pilar && Math.abs(v) === 2 && y === 0) return ID.calcada;
    if (Math.abs(u) <= 6 && Math.abs(v) <= 1 && (y === 6 || y === 8)) return ID.b_caiado;
    if (Math.abs(u) <= 6 && Math.abs(v) <= 1 && y === 7) return Math.abs(u) <= 4 ? 0 : ID.b_caiado;
    if (v === 0 && onda.has(u) && onda.get(u).includes(y)) return ID.b_caiado;
    return null;
  };
  for (let dx = -10; dx <= 10; dx++) for (let dz = -10; dz <= 10; dz++) {
    const fu = dx * cb + dz * sb, fv = -dx * sb + dz * cb; if (Math.abs(fu) > 7.6 || Math.abs(fv) > 2.6) continue;
    const u = Math.round(fu), v = Math.abs(fv) <= 1.5 ? Math.sign(Math.round(fv)) * (Math.abs(fv) > 0.5 ? 1 : 0) : Math.sign(fv) * 2;
    const rv = rodoviaEm(X + dx, Z + dz), y0 = rv && rv.d < rv.r.hw + 0.6 ? Math.round(rv.h) - B + 1 : 1;   // a pista sobe e desce: não corta o asfalto
    for (let y = Math.max(1, y0); y <= 13; y++) put(X + dx, B + y, Z + dz, 0);
    for (let y = -4; y <= 12; y++) { const id = forma(u, v, y); if (id !== null && !(y < 0 && !(Math.abs(u) >= 5))) put(X + dx, B + y, Z + dz, id); }
  }
}
export function construirEstrutura(put, e) {
  const B = baseDe(e), X = e.x, Z = e.z, nat = e.tipo === "portal" || ["cachoeira", "jequitiba", "sapucaieira", "gruta", "rampa", "poco", "pedra", "marco", "lagoa"].includes(e.tipo);
  // terraplenagem (nas construções) ou só limpeza do topo (nos naturais)
  if (!nat) for (let dx = -e.rx; dx <= e.rx; dx++) for (let dz = -e.rz; dz <= e.rz; dz++) {
    const x = X + dx, z = Z + dz; for (let y = B - 5; y < B; y++) put(x, y, z, ID.terra); put(x, B, z, ID.grama);
    for (let y = B + 1; y <= B + e.h + 4; y++) put(x, y, z, 0);
  }
  if (e.tipo === "portal") { construirPortal(put, X, B, Z, e.ang || 0); return; }
  const F = CONSTR[e.tipo]; if (F) F(put, X, B, Z, e);
}
const caixa = (put, x0, y0, z0, x1, y1, z1, id) => { for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) put(x, y, z, id); };
const paredes = (put, x0, y0, z0, x1, y1, z1, id, buraco) => { for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) if (x === x0 || x === x1 || z === z0 || z === z1) { if (buraco && buraco(x, y, z)) put(x, y, z, 0); else put(x, y, z, id); } };
function telhado(put, x0, x1, z0, z1, y, id, eixoZ = true) {
  for (let k = 0; ; k++) {
    if (eixoZ) { const a = x0 - 1 + k, b = x1 + 1 - k; if (a > b) break; for (let z = z0 - 1; z <= z1 + 1; z++) { put(a, y + k, z, id); put(b, y + k, z, id); } if (a === b || a + 1 === b) { for (let z = z0 - 1; z <= z1 + 1; z++) for (let x = a; x <= b; x++) put(x, y + k, z, id); break; } }
    else { const a = z0 - 1 + k, b = z1 + 1 - k; if (a > b) break; for (let x = x0 - 1; x <= x1 + 1; x++) { put(x, y + k, a, id); put(x, y + k, b, id); } if (a === b || a + 1 === b) { for (let x = x0 - 1; x <= x1 + 1; x++) for (let z = a; z <= b; z++) put(x, y + k, z, id); break; } }
  }
}
function arvoreGrande(put, x, y, z, alt, raio, folha, tronco = ID.tronco, grosso = 1) {
  for (let h = 0; h < alt; h++) for (let a = -grosso + 1; a < grosso; a++) for (let b = -grosso + 1; b < grosso; b++) put(x + a, y + h, z + b, tronco);
  const bola = (cx, cy, cz, r) => { for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) for (let dz = -r; dz <= r; dz++) { const d = dx * dx + dy * dy * 2 + dz * dz; if (d <= r * r && hash(cx + dx * 7 + dy, cz + dz * 3 + dy) > 0.08) put(cx + dx, cy + dy, cz + dz, folha, true); } };
  bola(x, y + alt, z, raio); bola(x + raio - 1, y + alt - 1, z + 1, raio - 2); bola(x - raio + 1, y + alt - 1, z - 1, raio - 2); bola(x + 1, y + alt - 1, z - raio + 1, raio - 2); bola(x - 1, y + alt + 1, z + raio - 2, raio - 2);
}
function igrejaBase(put, X, B, Z, W, L, Hp, torreH, mat, ruina = false) {
  const x0 = X - W, x1 = X + W, z0 = Z - L, z1 = Z + L, frente = z1;
  caixa(put, x0, B, z0, x1, B, z1, ruina ? ID.grama : ID.b_piso);
  paredes(put, x0, B + 1, z0, x1, B + Hp, z1, mat, (x, y, z) => {
    if (z === frente && Math.abs(x - X) <= 1 && y <= B + 3) return true;                       // porta
    if ((x === x0 || x === x1) && (z - z0) % 3 === 1 && y >= B + 2 && y <= B + 4) return !ruina || hash(x, z) < 0.7; // janelas
    if (ruina) { const alto = B + Hp - Math.floor(hash(x * 3, z * 5) * (Hp - 1)); return y > alto || hash(x * 7 + y, z * 11) < 0.12; }
    return false; });
  if (!ruina) {
    for (let z = z0 + 1; z < z1; z += 3) for (const x of [x0, x1]) for (let y = B + 2; y <= B + 4; y++) put(x, y, z, ID.janela_azul);
    telhado(put, x0, x1, z0, z1, B + Hp + 1, ID.b_telha, true);
    const tx0 = X - 1, tx1 = X + 1, tz0 = frente - 1, tz1 = frente + 1;
    paredes(put, tx0, B + 1, tz0, tx1, B + torreH, tz1, mat, (x, y, z) => (y === B + torreH - 2) && (x === X || z === frente));
    caixa(put, tx0, B + torreH + 1, tz0, tx1, B + torreH + 1, tz1, ID.b_telha); put(X, B + torreH + 2, frente, ID.b_telha); put(X, B + torreH + 3, frente, ID.pedra_velha);
    put(X, B + Hp, frente, ID.janela_azul); put(X - 1, B + Hp - 1, frente, ID.janela_azul); put(X + 1, B + Hp - 1, frente, ID.janela_azul);
  } else {
    // frontão quebrado e arco da porta
    for (let x = X - 2; x <= X + 2; x++) put(x, B + 4, frente, mat);
    for (let y = B + Hp + 1; y <= B + Hp + 3; y++) for (let x = X - (B + Hp + 3 - y); x <= X + (B + Hp + 3 - y); x++) if (hash(x, y) > 0.25) put(x, y, frente, mat);
  }
}
// Ruínas da Igreja da Santíssima Trindade (foto enviada ao Atlas): paredões altos de pedra e cal,
// grandes arcos redondos atravessando a nave, topo irregular com capim e musgo.
function ruinaTrindade(put, X, B, Z) {
  const pedra = (x, y, z) => { const h = hash(x * 7 + y, z * 5 + y); return h < 0.22 ? ID.ruina_musgo : h < 0.6 ? ID.pedra_ocre : ID.pedra_velha; };
  const x0 = X - 5, x1 = X + 5, z0 = Z - 7, z1 = Z + 7;
  for (let z = z0; z <= z1; z++) for (const x of [x0, x1]) { const topo = B + 10 + Math.floor(hash(x, z * 3) * 4) - (Math.abs(z - Z) > 5 ? 3 : 0);
    for (let y = B + 1; y <= topo; y++) { const arco = (z - z0) % 5 >= 2 && (z - z0) % 5 <= 3 && y <= B + 6; if (!arco) { put(x, y, z, pedra(x, y, z)); put(x + (x === x0 ? 1 : -1), y, z, pedra(x + 3, y, z)); } }
    if (hash(x, z) < 0.5) put(x, topo + 1, z, ID.grama_alta ?? ID.folhas, true); }
  // arco grande da fachada (paredão da frente, com vão em arco e topo quebrado)
  for (let x = x0; x <= x1; x++) { const topo = B + 12 + Math.floor(hash(x * 3, 9) * 3);
    for (let y = B + 1; y <= topo; y++) { const dx = x - X, vao = (Math.abs(dx) <= 1 && y <= B + 7) || (Math.abs(dx) === 2 && y <= B + 5) || (dx === 0 && y === B + 8);
      if (!vao) { put(x, y, z1, pedra(x, y, z1)); put(x, y, z1 - 1, pedra(x, y + 5, z1)); } } }
  // arco transversal no meio da nave
  for (let x = x0 + 2; x <= x1 - 2; x++) { const dx = Math.abs(x - X); const base = dx <= 1 ? B + 9 : dx === 2 ? B + 8 : B + 1; for (let y = base; y <= B + 10; y++) put(x, y, Z, pedra(x, y, Z)); }
  for (let i = 0; i < 18; i++) put(x0 + 2 + Math.floor(hash(i, 5) * 7), B + 1, z0 + 1 + Math.floor(hash(5, i) * 13), hash(i, i) < 0.5 ? ID.ruina_musgo : ID.folhas, true);
  arvoreGrande(put, x1 + 3, B + 1, z0 + 2, 5, 3, ID.folhas);
}
// Tenda Espírita Nossa Senhora da Piedade (foto do banco do Atlas): casa branca térrea, telhado de quatro águas
// de telha colonial, janelas com grade azul, varandinha coberta na frente e muro baixo de pedra com portão.
function tendaEspirita(put, X, B, Z) {
  const x0 = X - 4, x1 = X + 4, z0 = Z - 4, z1 = Z + 2;
  caixa(put, x0, B, z0, x1, B, z1 + 3, ID.b_piso);
  paredes(put, x0, B + 1, z0, x1, B + 4, z1, ID.b_caiado, (x, y, z) => z === z1 && x === X && y <= B + 3);
  for (const x of [X - 3, X - 2, X + 2, X + 3]) for (const y of [B + 2, B + 3]) put(x, y, z1, ID.janela_azul);
  for (const z of [Z - 2, Z]) for (const x of [x0, x1]) put(x, B + 3, z, ID.janela_azul);
  for (let k = 0; k <= 3; k++) caixa(put, x0 - 1 + k, B + 5 + k, z0 - 1 + k, x1 + 1 - k, B + 5 + k, z1 + 1 - k, ID.telha_marrom);   // quatro águas
  for (let x = X - 2; x <= X + 2; x++) put(x, B + 4, z1 + 2, ID.telha_marrom);   // telhadinho da varanda
  for (const x of [X - 2, X + 2]) for (let y = B + 1; y <= B + 3; y++) put(x, y, z1 + 2, ID.b_caiado);
  for (let x = x0 - 1; x <= x1 + 1; x++) { if (Math.abs(x - X) <= 1) continue; put(x, B + 1, z1 + 4, ID.pedra_velha); put(x, B + 2, z1 + 4, ID.pedra_velha); }
  for (const x of [X - 2, X + 2]) for (let y = B + 1; y <= B + 3; y++) put(x, y, z1 + 4, ID.b_caiado);   // pilares do portão
  for (const [a, b] of [[-6, -5], [5, -6], [0, -7]]) arvoreGrande(put, X + a, B + 1, Z + b, 5, 3, ID.folhas);
}
const CONSTR = {
  ruina: (put, X, B, Z, e) => {
    if (!e.arvore) { igrejaBase(put, X, B, Z, 4, 7, 6, 0, ID.ruina_musgo, true); return; }
    // Ruínas de São José da Boa Morte (foto do banco do Atlas): sobrou a fachada de pedra e cal, cor de ocre,
    // com frontão triangular, porta em arco no meio e três janelas quadradas; uma árvore cresce atrás.
    const F = Z + 6, ocre = (x, y) => hash(x * 5 + y, y * 3) < 0.15 ? ID.ruina_musgo : ID.pedra_ocre;
    for (let x = X - 4; x <= X + 4; x++) for (let y = B + 1; y <= B + 9; y++) {
      const porta = Math.abs(x - X) <= 1 && (y <= B + 4 || (y === B + 5 && x === X));
      const janela = y === B + 7 && (x === X - 2 || x === X || x === X + 2);
      if (porta || janela) { put(x, y, F, 0); continue; }
      put(x, y, F, ocre(x, y)); put(x, y, F - 1, ocre(x + 7, y));
    }
    for (let k = 0; k <= 4; k++) for (let x = X - 4 + k; x <= X + 4 - k; x++) put(x, B + 10 + k, F, ocre(x, B + 10 + k));   // frontão
    put(X, B + 15, F, ID.pedra_ocre);
    for (let x = X - 5; x <= X + 5; x++) put(x, B + 9, F + 1, ID.pedra_ocre);   // cornija
    for (const sx of [-4, 4]) for (let d = 1; d <= 3; d++) { const alto = B + 7 - d * 2; for (let y = B + 1; y <= alto; y++) put(X + sx, y, F - 1 - d, ocre(sx, y + d)); }   // restos das paredes laterais
    for (let i = 0; i < 10; i++) put(X - 3 + Math.floor(hash(i, 3) * 7), B + 1, Z - 2 + Math.floor(hash(3, i) * 7), ID.ruina_musgo, true);
    for (let y = B + 1; y <= B + 11; y++) put(X + 2, y, F - 3, ID.tronco); arvoreGrande(put, X + 2, B + 12, F - 3, 2, 3, ID.folhas);
  },
  igreja: (put, X, B, Z) => igrejaBase(put, X, B, Z, 3, 6, 6, 11, ID.b_caiado),
  matriz: (put, X, B, Z) => { caixa(put, X - 9, B, Z - 12, X + 9, B, Z + 12, ID.calcada); igrejaBase(put, X, B, Z - 2, 4, 7, 7, 13, ID.b_caiado);
    for (const [a, b] of [[-7, 8], [7, 8], [-7, -10], [7, -10]]) arvoreGrande(put, X + a, B + 1, Z + b, 4, 2, ID.folhas);
    for (const a of [-4, 4]) for (let k = -1; k <= 1; k++) put(X + a + k, B + 1, Z + 10, ID.b_piso); },
  capela: (put, X, B, Z) => { const x0 = X - 2, x1 = X + 2, z0 = Z - 3, z1 = Z + 3; caixa(put, x0, B, z0, x1, B, z1, ID.b_piso);
    paredes(put, x0, B + 1, z0, x1, B + 4, z1, ID.b_caiado, (x, y, z) => z === z1 && x === X && y <= B + 3); telhado(put, x0, x1, z0, z1, B + 5, ID.b_telha, true);
    for (let y = B + 5; y <= B + 7; y++) put(X, y, z1 + 1, ID.b_caiado); put(X, B + 8, z1 + 1, ID.pedra_velha); },
  casarao: (put, X, B, Z) => {
    // Casarão de Japuíba (foto do banco do Atlas): paredes brancas, barrado e cunhais azuis, janelas e portas altas
    // de madeira, telhado de telha colonial e escada com guarda-corpo até a varanda.
    const x0 = X - 6, x1 = X + 6, z0 = Z - 4, z1 = Z + 3;
    caixa(put, x0, B + 1, z0, x1, B + 2, z1, ID.barrado_azul);                     // porão / base azul
    for (let x = x0 + 2; x <= x1 - 2; x += 3) put(x, B + 1, z1, 0);                // respiros em arco do porão
    caixa(put, x0, B + 3, z0, x1, B + 3, z1, ID.b_piso);
    paredes(put, x0, B + 4, z0, x1, B + 7, z1, ID.b_caiado);
    for (const [x, z] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) for (let y = B + 1; y <= B + 7; y++) put(x, y, z, ID.barrado_azul);   // cunhais azuis
    for (let x = x0 + 2; x <= x1 - 2; x += 2) for (const z of [z0, z1]) for (const y of [B + 4, B + 5, B + 6]) put(x, y, z, ID.janela_madeira);
    for (let z = z0 + 2; z <= z1 - 2; z += 2) for (const x of [x0, x1]) for (const y of [B + 4, B + 5, B + 6]) put(x, y, z, ID.janela_madeira);
    for (let x = x0; x <= x1; x++) for (const z of [z0, z1]) put(x, B + 7, z, ID.b_caiado);
    telhado(put, x0, x1, z0, z1, B + 8, ID.telha_marrom, false);
    // varanda na frente (apoiada na base azul) e escada lateral com guarda-corpo
    for (let x = X; x <= x1; x++) { put(x, B + 1, z1 + 1, ID.barrado_azul); put(x, B + 2, z1 + 1, ID.barrado_azul); put(x, B + 3, z1 + 1, ID.b_piso); put(x, B + 4, z1 + 2, ID.barrado_azul); }
    for (let k = 0; k < 3; k++) { const x = X - 1 - k; for (let y = B + 1; y <= B + 2 - k; y++) put(x, y, z1 + 1, ID.barrado_azul); put(x, B + 3 - k, z1 + 1, ID.b_piso); put(x, B + 4 - k, z1 + 2, ID.barrado_azul); }
  },
  estacao: (put, X, B, Z) => { const x0 = X - 5, x1 = X + 5, z0 = Z - 3, z1 = Z + 1;
    paredes(put, x0, B + 1, z0, x1, B + 4, z1, ID.b_caiado, (x, y, z) => (z === z1 && (x === X - 2 || x === X + 2) && y <= B + 3) || ((x - x0) % 3 === 1 && y === B + 3 && z === z1));
    for (let x = x0 + 1; x < x1; x += 3) put(x, B + 3, z1, ID.janela_azul);
    telhado(put, x0, x1, z0, z1 + 2, B + 5, ID.b_telha, false);
    caixa(put, X - 15, B + 1, z1 + 1, X + 15, B + 1, z1 + 3, ID.calcada);
    for (let x = x0 - 1; x <= x1 + 1; x += 3) for (let y = B + 2; y <= B + 5; y++) put(x, y, z1 + 3, ID.tronco_plant);   // pilares da cobertura da plataforma
    for (let x = X - 16; x <= X + 16; x++) put(x, B, z1 + 5, ID.trilho); },
  aqueduto: (put, X, B, Z) => {
    // Ruína do Aqueduto (foto do banco do Atlas): arcos de pedra antiga tomados pelo musgo e pela mata
    for (let x = X - 9; x <= X + 9; x++) { const q = (x - X + 9) % 6, pilar = q <= 1, arco = q === 2 || q === 5 ? B + 5 : B + 6;
      for (let y = B + 1; y <= B + 7; y++) { if (!pilar && y < arco) continue; for (let z = Z - 1; z <= Z; z++) put(x, y, z, hash(x + y, z) < 0.45 ? ID.ruina_musgo : ID.pedra_velha); } }
    for (let i = 0; i < 16; i++) put(X - 9 + Math.floor(hash(i, 7) * 19), B + 8, Z - 1 + Math.floor(hash(7, i) * 2), ID.folhas, true);
    for (const x of [X - 10, X + 10]) arvoreGrande(put, x, B + 1, Z + 2, 4, 2, ID.folhas);
  },
  // Represa de Soarinho: o paredão de pedra antigo (já rompido no meio) e o lago que ele ainda segura atrás
  represa: (put, X, B, Z) => { for (let x = X - 9; x <= X + 9; x++) { const alto = Math.abs(x - X) < 2 ? B + 1 : B + 5 - Math.floor(hash(x, 4) * 2); for (let y = B + 1; y <= alto; y++) for (let z = Z - 1; z <= Z + 1; z++) put(x, y, z, hash(x, y + z) < 0.25 ? ID.ruina_musgo : ID.pedra_velha); }
    for (let x = X - 8; x <= X + 8; x++) for (let z = Z - 9; z <= Z - 2; z++) { const d = Math.hypot((x - X) / 8.5, (z - Z + 5) / 4.5); if (d > 1) continue; for (let y = B - 2; y <= B + 2; y++) put(x, y, z, ID.agua); put(x, B - 3, z, ID.areia); }
    for (let z = Z + 2; z <= Z + 9; z++) for (let x = X - 1; x <= X + 1; x++) { put(x, B, z, ID.agua); put(x, B - 1, z, ID.areia); } },
  // Parque Temático Terra Santa: pórtico de entrada, alameda, jardins e um mirante no alto do morro
  terrasanta: (put, X, B, Z) => { for (let z = Z - 7; z <= Z + 8; z++) for (let x = X - 1; x <= X + 1; x++) put(x, B, z, ID.calcada);
    for (const a of [-3, 3]) for (let y = B + 1; y <= B + 6; y++) put(X + a, y, Z + 8, ID.b_pedra); for (let x = X - 3; x <= X + 3; x++) { put(x, B + 7, Z + 8, ID.b_pedra); put(x, B + 8, Z + 8, ID.telha_marrom); }
    for (let x = X - 8; x <= X + 8; x++) for (let z = Z - 7; z <= Z + 7; z++) if (Math.abs(x - X) > 2 && hash(x, z) < 0.18) put(x, B + 1, z, hash(z, x) < 0.5 ? ID.folhas_flor : ID.folhas);
    caixa(put, X - 3, B + 1, Z - 8, X + 3, B + 1, Z - 4, ID.b_piso); paredes(put, X - 3, B + 2, Z - 8, X + 3, B + 3, Z - 4, ID.tabua_escura, (x, y, z) => z === Z - 4 && Math.abs(x - X) <= 1); },
  exposicoes: (put, X, B, Z) => {
    // Parque de Exposições (foto enviada ao Atlas): palco de shows com treliças, telões dos lados,
    // refletores azuis no alto e a plateia na frente, num gramado amplo.
    const z0 = Z - 6, z1 = Z - 1;
    caixa(put, X - 7, B + 1, z0, X + 7, B + 2, z1, ID.tabua_escura);
    for (const x of [X - 7, X + 7]) for (const z of [z0, z1]) for (let y = B + 3; y <= B + 10; y++) put(x, y, z, ID.trelica);
    for (let x = X - 7; x <= X + 7; x++) { put(x, B + 10, z1, ID.luz_palco); put(x, B + 10, z0, ID.trelica); for (let z = z0; z <= z1; z++) put(x, B + 11, z, ID.trelica); }
    for (let x = X - 6; x <= X + 6; x++) for (let y = B + 3; y <= B + 9; y++) put(x, y, z0, y >= B + 8 ? ID.letreiro_azul : ID.trelica);
    for (const sx of [-9, 9]) { for (let y = B + 1; y <= B + 4; y++) put(X + sx, y, z1, ID.trelica); for (let dx = -1; dx <= 1; dx++) for (let y = B + 5; y <= B + 7; y++) put(X + sx + dx, y, z1, ID.telao); }
    for (let x = X - 8; x <= X + 8; x++) for (let z = Z + 1; z <= Z + 7; z++) put(x, B, z, ID.terra_batida);
  },
  engenho: (put, X, B, Z) => { const x0 = X - 4, x1 = X + 3, z0 = Z - 3, z1 = Z + 3;
    caixa(put, x0, B, z0, x1, B, z1, ID.terra_batida);
    for (const [x, z] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1], [x0, Z], [x1, Z]]) for (let y = B + 1; y <= B + 4; y++) put(x, y, z, ID.tabua_escura);
    paredes(put, x0, B + 1, z0, x1, B + 2, z1, ID.tabua_escura, (x, y, z) => z === z1 && Math.abs(x - X) <= 1);
    telhado(put, x0, x1, z0, z1, B + 5, ID.b_palha, false);
    for (let a = 0; a < 24; a++) { const ang = a / 24 * Math.PI * 2; put(x1 + 2, B + 4 + Math.round(Math.sin(ang) * 3), Z + Math.round(Math.cos(ang) * 3), ID.tabua_escura); }
    for (let y = B + 1; y <= B + 4; y++) put(x1 + 2, y, Z, ID.tabua_escura); },
  predio: (put, X, B, Z) => { const x0 = X - 4, x1 = X + 4, z0 = Z - 3, z1 = Z + 3; caixa(put, x0, B, z0, x1, B, z1, ID.b_piso);
    paredes(put, x0, B + 1, z0, x1, B + 7, z1, ID.b_caiado, (x, y, z) => z === z1 && x === X && y <= B + 3);
    for (let x = x0 + 1; x < x1; x += 2) for (const y of [B + 2, B + 3, B + 5, B + 6]) if (!(x === X && y < B + 4)) put(x, y, z1, ID.janela_azul);
    for (let x = x0; x <= x1; x++) put(x, B + 8, z1, ID.b_caiado); telhado(put, x0, x1, z0, z1, B + 8, ID.b_telha, false); },
  postinho: (put, X, B, Z) => { paredes(put, X - 2, B + 1, Z - 2, X + 2, B + 3, Z + 2, ID.b_caiado, (x, y, z) => z === Z + 2 && x === X && y <= B + 2); put(X - 2, B + 2, Z, ID.janela_azul); put(X + 2, B + 2, Z, ID.janela_azul); telhado(put, X - 2, X + 2, Z - 2, Z + 2, B + 4, ID.b_telha, true); },
  trindade: (put, X, B, Z) => ruinaTrindade(put, X, B, Z),
  tenda: (put, X, B, Z) => tendaEspirita(put, X, B, Z),
  templo: (put, X, B, Z) => { paredes(put, X - 3, B + 1, Z - 3, X + 3, B + 4, Z + 3, ID.b_caiado, (x, y, z) => z === Z + 3 && Math.abs(x - X) <= 0 && y <= B + 3); for (const x of [X - 3, X + 3]) put(x, B + 3, Z, ID.janela_azul); telhado(put, X - 3, X + 3, Z - 3, Z + 3, B + 5, ID.b_telha, true); for (const a of [-2, 2]) arvoreGrande(put, X + a * 2, B + 1, Z + 5, 3, 2, ID.folhas_flor); },
  sede: (put, X, B, Z) => { const x0 = X - 4, x1 = X + 4, z0 = Z - 3, z1 = Z + 3; caixa(put, x0, B + 1, z0, x1, B + 1, z1 + 2, ID.b_piso);
    paredes(put, x0, B + 2, z0, x1, B + 4, z1, ID.b_tabua, (x, y, z) => (z === z1 && x === X && y <= B + 3) || ((x === x0 || x === x1) && z === Z && y === B + 3));
    telhado(put, x0, x1, z0, z1 + 2, B + 5, ID.telha_verde, false); for (const x of [x0, x1]) for (let y = B + 2; y <= B + 4; y++) put(x, y, z1 + 2, ID.tronco_plant); },
  praca: (put, X, B, Z) => { for (let dx = -7; dx <= 7; dx++) for (let dz = -7; dz <= 7; dz++) { const d = Math.hypot(dx, dz); if (d <= 7.5) put(X + dx, B, Z + dz, d > 6 ? ID.grama : ID.calcada); }
    for (let a = 0; a < 16; a++) { const ang = a / 16 * Math.PI * 2; put(X + Math.round(Math.cos(ang) * 2), B + 1, Z + Math.round(Math.sin(ang) * 2), ID.b_pedra); }
    put(X, B + 1, Z, ID.agua); put(X + 1, B + 1, Z, ID.agua); put(X, B + 1, Z + 1, ID.agua); put(X - 1, B + 1, Z, ID.agua); put(X, B + 1, Z - 1, ID.agua);
    for (const [a, b] of [[5, 5], [-5, 5], [5, -5], [-5, -5]]) arvoreGrande(put, X + a, B + 1, Z + b, 3, 2, a > 0 ? ID.folhas_ipe : ID.folhas);
    for (const [a, b] of [[0, 5], [0, -5], [5, 0], [-5, 0]]) put(X + a, B + 1, Z + b, ID.b_piso); },
  jequitiba: (put, X, B, Z) => {
    // Jequitibá (foto enviada ao Atlas): tronco enorme e reto, coberto de musgo, com sapopemas na base
    for (const [a, b] of [[2, 0], [-2, 0], [0, 2], [0, -2], [2, 1], [-2, -1]]) for (let y = B + 1; y <= B + 3; y++) put(X + a, y, Z + b, ID.tronco_musgo);
    arvoreGrande(put, X, B + 1, Z, 17, 7, ID.folhas, ID.tronco_musgo, 2); },
  sapucaieira: (put, X, B, Z) => arvoreGrande(put, X, B + 1, Z, 9, 5, ID.folhas_sapucaia, ID.tronco, 1),
  cachoeira: (put, X, B, Z, e) => {
    // queda d'água num paredão de granito com musgo (altura de 10 a 16 blocos, conforme o nome), poço na base com
    // areia, pedras redondas em volta e a água descendo em véu de 3 blocos de largura
    const H = 10 + Math.floor(hash(e.x, e.z) * 7), W = 6;
    for (let dx = -W - 1; dx <= W + 1; dx++) for (let dz = -10; dz <= -3; dz++) {
      const borda = Math.abs(dx) > W - 2 ? (Math.abs(dx) - (W - 2)) * 2 : 0, alto = H - borda - Math.max(0, -dz - 7) * 0 + Math.round(hash(dx, dz) * 1.5);
      for (let y = B - 2; y <= B + alto; y++) put(X + dx, y, Z + dz, hash(dx * 7 + y, dz) < 0.35 ? ID.musgo : ID.granito);
    }
    // o véu: água na face do paredão, do alto até o poço
    for (let dx = -1; dx <= 1; dx++) { for (let y = B; y <= B + H; y++) { put(X + dx, y, Z - 3, ID.agua); put(X + dx, y, Z - 4, ID.agua); } put(X + dx, B + H + 1, Z - 5, ID.agua); }
    // poço na base
    for (let dx = -5; dx <= 5; dx++) for (let dz = -2; dz <= 7; dz++) { const d = Math.hypot(dx / 5, (dz - 2.5) / 4.5) + (hash(dx, dz) - 0.5) * 0.12;
      if (d <= 1) { put(X + dx, B - 2, Z + dz, ID.areia); for (let y = B - 1; y <= B; y++) put(X + dx, y, Z + dz, ID.agua); for (let y = B + 1; y <= B + 4; y++) put(X + dx, y, Z + dz, 0); }
      else if (d <= 1.25 && hash(dx * 3, dz * 5) < 0.5) put(X + dx, B + 1, Z + dz, hash(dz, dx) < 0.4 ? ID.musgo : ID.granito); }
    for (const [a, b] of [[-6, 6], [5, 7], [-4, 9], [3, 9]]) put(X + a, B + 1, Z + b, ID.musgo); },
  gruta: (put, X, B, Z) => { for (let dx = -5; dx <= 5; dx++) for (let dz = -5; dz <= 5; dz++) for (let dy = 0; dy <= 6; dy++) { const d = dx * dx + dz * dz + dy * dy * 1.3; if (d <= 30) put(X + dx, B + dy, Z + dz, hash(dx, dz + dy) < 0.3 ? ID.musgo : ID.pedra_nat); }
    for (let z = Z; z <= Z + 6; z++) for (let y = B + 1; y <= B + 3; y++) for (let x = X - 1; x <= X + 1; x++) put(x, y, z, 0); },
  // poço de rio: água funda e clara, cercada de pedras redondas
  poco: (put, X, B, Z) => { for (let dx = -5; dx <= 5; dx++) for (let dz = -5; dz <= 5; dz++) { const d = Math.hypot(dx, dz * 1.2) + hash(dx, dz) * 0.8;
    if (d <= 3.6) { for (let y = B - 2; y <= B; y++) put(X + dx, y, Z + dz, ID.agua); for (let y = B + 1; y <= B + 4; y++) put(X + dx, y, Z + dz, 0); put(X + dx, B - 3, Z + dz, ID.areia); }
    else if (d <= 5) { const h = hash(dx * 3, dz * 5) < 0.55 ? 1 + (hash(dz, dx) < 0.4 ? 1 : 0) : 0; for (let y = B; y <= B + h; y++) put(X + dx, y, Z + dz, hash(dx + y, dz) < 0.3 ? ID.musgo : ID.granito); } } },
  // balneário: poço maior com prainha de areia, quiosque de sapê e bancos
  balneario: (put, X, B, Z) => { for (let dx = -7; dx <= 7; dx++) for (let dz = -7; dz <= 7; dz++) { const d = Math.hypot(dx, dz) + hash(dx, dz) * 0.7;
      if (d <= 4.2) { for (let y = B - 2; y <= B; y++) put(X + dx, y, Z + dz, ID.agua); for (let y = B + 1; y <= B + 4; y++) put(X + dx, y, Z + dz, 0); }
      else if (d <= 6.2) put(X + dx, B, Z + dz, dz > 0 ? ID.areia : hash(dx, dz) < 0.5 ? ID.granito : ID.areia); }
    for (const [a, b] of [[4, 5], [6, 5], [4, 7], [6, 7]]) for (let y = B + 1; y <= B + 3; y++) put(X + a, y, Z + b, ID.tronco);
    caixa(put, X + 3, B + 4, Z + 4, X + 7, B + 4, Z + 8, ID.b_palha); for (const a of [-5, -3]) { put(X + a, B + 1, Z + 6, ID.b_tabua); put(X + a + 1, B + 1, Z + 6, ID.b_tabua); } },
  // pedras e picos: domo de granito (como a Pedra do Colégio e a do Faraó), com musgo e bromélias no alto
  pedra: (put, X, B, Z) => { for (let dx = -8; dx <= 8; dx++) for (let dz = -8; dz <= 8; dz++) { const d = Math.hypot(dx, dz * 1.1) / 8; if (d > 1) continue;
    const h = Math.round(16 * Math.pow(1 - d * d, 0.6) + (hash(dx, dz) - 0.5) * 1.5); for (let y = B - 1; y <= B + h; y++) put(X + dx, y, Z + dz, y >= B + h - 1 && hash(dx * 7, dz) < 0.35 ? ID.musgo : ID.granito); } },
  // cume e mirante: marco de pedras empilhadas e plataforma de madeira com guarda-corpo
  marco: (put, X, B, Z) => { caixa(put, X - 2, B + 1, Z - 2, X + 2, B + 1, Z + 2, ID.b_tabua);
    for (let x = X - 2; x <= X + 2; x++) for (const z of [Z - 2, Z + 2]) put(x, B + 2, z, ID.tabua_escura); for (let z = Z - 1; z <= Z + 1; z++) for (const x of [X - 2, X + 2]) put(x, B + 2, z, ID.tabua_escura);
    for (let y = B + 2; y <= B + 4; y++) put(X, y, Z, y === B + 4 ? ID.musgo : ID.b_pedra); put(X + 1, B + 2, Z, ID.b_pedra); put(X, B + 2, Z + 1, ID.b_pedra); },
  // lagoa: água azul, funda no meio, com margem de areia e pedras
  lagoa: (put, X, B, Z) => { for (let dx = -9; dx <= 9; dx++) for (let dz = -7; dz <= 7; dz++) { const d = Math.hypot(dx / 9, dz / 7) + (hash(dx, dz) - 0.5) * 0.08;
    if (d <= 0.82) { const f = d < 0.5 ? 3 : 2; for (let y = B - f; y <= B; y++) put(X + dx, y, Z + dz, ID.agua); put(X + dx, B - f - 1, Z + dz, ID.areia); for (let y = B + 1; y <= B + 3; y++) put(X + dx, y, Z + dz, 0); }
    else if (d <= 1) put(X + dx, B, Z + dz, hash(dx, dz) < 0.3 ? ID.granito : ID.areia); } },
  // pista de motocross: circuito de terra com rampas
  pista: (put, X, B, Z) => { for (let dx = -11; dx <= 11; dx++) for (let dz = -7; dz <= 7; dz++) { const d = Math.hypot(dx / 11, dz / 7); if (d > 0.72 && d <= 1) put(X + dx, B, Z + dz, ID.terra_batida); }
    for (const [a, b] of [[-11, 0], [11, 0], [0, -7], [0, 7]]) for (let k = -1; k <= 1; k++) put(X + a + (b ? k : 0), B + 1, Z + b + (b ? 0 : k), ID.terra_batida); },
  rampa: (put, X, B, Z) => { for (let z = Z - 5; z <= Z + 5; z++) { const y = B + 1 + Math.max(0, Math.floor((Z - z + 5) / 4)); for (let x = X - 1; x <= X + 1; x++) put(x, y, z, ID.b_piso); } },
};
