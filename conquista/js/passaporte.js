// ===== CONQUISTA DE MACACU · PASSAPORTE (carimbos, selos e títulos) =====
// Fica neste aparelho e, com a conta do Atlas ligada, também na conta do jogador (aparece em qualquer aparelho).
const VER = "10.12.2", CHAVE = "cq_passaporte_";
const LOC = () => window.CQ_LOC;
function quem() { const j = window.AtlasConta?.jogador?.(); return j ? { uid: j.uid, id: j.id } : null; }
const chave = () => { const q = quem(); return CHAVE + (q ? q.uid + "_" + q.id : "local"); };
const vazio = () => ({ selos: {}, partidas: 0, vitorias: 0, dias: {}, v: 1 });
let cache = null;
async function fs() {
  try { const app = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-app.js`); if (!app.getApps().length) return null; const f = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-firestore.js`); return { f, db: f.getFirestore(app.getApp()) }; } catch { return null; }
}
export async function carregar() {
  let p = null; try { p = JSON.parse(localStorage.getItem(chave()) || "null"); } catch {}
  p = p || vazio();
  const q = quem();
  if (q) { const x = await fs(); if (x) { try { const s = await x.f.getDoc(x.f.doc(x.db, "contas", q.uid, "jogadores", q.id, "conquista", "passaporte")); if (s.exists()) p = juntar(p, s.data()); } catch (e) { console.warn("passaporte", e); } } }
  cache = p; return p;
}
function juntar(a, b) {
  const o = { ...vazio(), ...a }; o.selos = { ...(b.selos || {}), ...(a.selos || {}) };
  for (const [n, s] of Object.entries(b.selos || {})) if (a.selos?.[n]) o.selos[n] = { d: Math.min(a.selos[n].d, s.d), n: Math.max(a.selos[n].n || 1, s.n || 1), dourado: a.selos[n].dourado || s.dourado };
  o.partidas = Math.max(a.partidas || 0, b.partidas || 0); o.vitorias = Math.max(a.vitorias || 0, b.vitorias || 0); o.dias = { ...(b.dias || {}), ...(a.dias || {}) };
  return o;
}
async function guardar(p) {
  cache = p; try { localStorage.setItem(chave(), JSON.stringify(p)); } catch {}
  const q = quem(); if (!q) return; const x = await fs(); if (!x) return;
  // junta com o que já está na conta antes de gravar: um aparelho novo nunca apaga selos de outro
  try {
    const ref = x.f.doc(x.db, "contas", q.uid, "jogadores", q.id, "conquista", "passaporte"), s = await x.f.getDoc(ref);
    if (s.exists()) { p = juntar(p, s.data()); cache = p; try { localStorage.setItem(chave(), JSON.stringify(p)); } catch {} }
    await x.f.setDoc(ref, { selos: p.selos, partidas: p.partidas, vitorias: p.vitorias, dias: p.dias, atualizado: x.f.serverTimestamp() });
  } catch (e) { console.warn("passaporte (nuvem)", e); }
}
// carimba localidades; devolve as que entraram pela primeira vez
export async function carimbar(nomes, op = {}) {
  const p = cache || await carregar(), novos = [], agora = Date.now();
  for (const n of nomes) { const s = p.selos[n]; if (!s) { p.selos[n] = { d: agora, n: 1, ...(op.dourado ? { dourado: true } : {}) }; novos.push(n); } else { s.n = (s.n || 1) + 1; if (op.dourado && !s.dourado) { s.dourado = true; novos.push(n); } } }
  if (op.partida) { p.partidas++; if (op.venceu) p.vitorias++; }
  if (op.dia) p.dias[op.dia] = { loc: nomes[0], ok: true };
  await guardar(p); return novos;
}
// títulos: completar uma bacia, um degrau do relevo ou o município inteiro
export const TITULOS = [
  { id: "macacu", nome: "Cartógrafo do Macacu", txt: "Carimbou todas as localidades da bacia do rio Macacu.", f: l => l.bacia === "Macacu" },
  { id: "guapiacu", nome: "Guardião do Guapiaçu", txt: "Carimbou todas as localidades da bacia do rio Guapiaçu.", f: l => l.bacia === "Guapiaçu" },
  { id: "baixada", nome: "Morador da Baixada", txt: "Carimbou todas as localidades da baixada.", f: l => l.degrau === "baixada" },
  { id: "serra", nome: "Andarilho dos Morros", txt: "Carimbou todas as localidades de morros e serras.", f: l => l.degrau === "serra" },
  { id: "alto", nome: "Explorador da Escarpa", txt: "Carimbou todas as localidades do alto da serra.", f: l => l.degrau === "alto" },
  { id: "divisa", nome: "Sentinela da Divisa", txt: "Carimbou todas as localidades que fazem limite com outros municípios.", f: l => l.municipios.length > 0 },
  { id: "todas", nome: "Cartógrafo de Cachoeiras de Macacu", txt: "Carimbou as 61 localidades do município.", f: () => true }
];
export function progresso(p) {
  const L = LOC(); return TITULOS.map(t => { const alvo = L.filter(t.f), feitos = alvo.filter(l => p.selos[l.nome]).length; return { ...t, feitos, total: alvo.length, ok: feitos >= alvo.length }; });
}
// desafio do dia: uma localidade por dia, igual para todo mundo
export function hoje() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
export function localidadeDoDia(dia = hoje()) { let h = 0; for (const c of dia) h = (h * 31 + c.charCodeAt(0)) >>> 0; return LOC()[h % LOC().length]; }
