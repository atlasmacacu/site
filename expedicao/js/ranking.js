// Ranking: Firebase (Firestore) se configurado; senão, só neste navegador.
const CFG = window.JOGO_CONFIG || {};
const CHAVE_LOCAL = "atlasmacacu_ranking_expedicao";
const VER = "10.12.2";
let fb = null;
async function firebase() {
  if (!CFG.firebase) return null;
  if (fb) return fb;
  try {
    const app = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-app.js`);
    const fs = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-firestore.js`);
    fb = { fs, db: fs.getFirestore((app.getApps().length ? app.getApp() : app.initializeApp(CFG.firebase))) };
    return fb;
  } catch (e) { console.warn("Firebase indisponível, usando ranking local.", e); return null; }
}
export function online() { return !!CFG.firebase; }
const ordenar = l => l.sort((a, b) => (b.pontos - a.pontos) || (a.tempo - b.tempo));
// sem internet na hora do envio, o resultado vai para a fila do site e é reenviado depois (assets/js/progresso.js)
const filaRanking = (col, reg) => { try { const k = "atlas_fila_ranking", l = JSON.parse(localStorage.getItem(k) || "[]"); l.push({ col, reg, q: Date.now() }); localStorage.setItem(k, JSON.stringify(l.slice(-150))); } catch {} };
function lerLocal() { try { return JSON.parse(localStorage.getItem(CHAVE_LOCAL) || "[]"); } catch { return []; } }
export async function salvar(r) {
  const f = await firebase();
  const reg = { nome: r.nome, turma: r.turma, pontos: r.pontos, tempo: r.tempo, capitulo: r.capitulo, acertos: r.acertos, concluiu: r.concluiu,
    cartas: r.cartas, nivel: r.nivel || 1 };
  if (f) {
    try { const ref = await f.fs.addDoc(f.fs.collection(f.db, CFG.colecao), { ...reg, ...(window.AtlasConta?.registro?.() || {}), data: f.fs.serverTimestamp() });
    return { id: ref.id, online: true }; } catch (e) { console.warn(e); }
  }
  if (CFG.firebase) filaRanking(CFG.colecao, { ...reg, ...(window.AtlasConta?.registro?.() || {}) });
  const l = lerLocal(); const id = "L" + Date.now();
  l.push({ ...reg, id }); try { localStorage.setItem(CHAVE_LOCAL, JSON.stringify(ordenar(l).slice(0, 200))); } catch {}
  return { id, online: false };
}
export async function listar(limite = 20, cap = 0) {
  const doCap = l => cap ? l.filter(r => (r.capitulo || 1) === cap) : l;
  const f = await firebase();
  if (f) {
    const q = f.fs.query(f.fs.collection(f.db, CFG.colecao), f.fs.orderBy("pontos", "desc"), f.fs.limit(1000));
    const snap = await f.fs.getDocs(q);
    return ordenar(doCap(snap.docs.map(d => ({ id: d.id, ...d.data() })))).slice(0, limite);
  }
  return ordenar(doCap(lerLocal())).slice(0, limite);
}
