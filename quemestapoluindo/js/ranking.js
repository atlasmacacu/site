// Ranking do "Quem está poluindo?" (Firestore da conta atlasmacacu@gmail.com). Sem Firebase, fica neste navegador.
const CFG = window.QEP_CONFIG || {};
const CHAVE_LOCAL = "atlasmacacu_ranking_qep", VER = "10.12.2";
let fb = null;
async function firebase() {
  if (!CFG.firebase) return null; if (fb) return fb;
  try {
    const app = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-app.js`);
    const fs = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-firestore.js`);
    fb = { fs, db: fs.getFirestore(app.getApps().length ? app.getApp() : app.initializeApp(CFG.firebase)) }; return fb;
  } catch (e) { console.warn("Firebase indisponível, ranking local.", e); return null; }
}
const ordenar = l => l.sort((a, b) => b.pontos - a.pontos);
const lerLocal = () => { try { return JSON.parse(localStorage.getItem(CHAVE_LOCAL) || "[]"); } catch { return []; } };
export async function salvar(r) {
  const reg = { nome: String(r.nome).slice(0, 30), turma: String(r.turma || "").slice(0, 30), pontos: Math.max(0, Math.min(20000, Math.round(r.pontos))), papel: r.papel, venceu: !!r.venceu, modo: r.modo, jogadores: r.jogadores };
  const f = await firebase();
  if (f) { const ref = await f.fs.addDoc(f.fs.collection(f.db, CFG.colecao), { ...reg, ...(window.AtlasConta?.registro?.() || {}), data: f.fs.serverTimestamp() }); return { id: ref.id, online: true }; }
  const l = lerLocal(), id = "L" + Date.now(); l.push({ ...reg, id }); try { localStorage.setItem(CHAVE_LOCAL, JSON.stringify(ordenar(l).slice(0, 200))); } catch {} return { id, online: false };
}
export async function listar(limite = 30) {
  const f = await firebase();
  if (f) { const q = f.fs.query(f.fs.collection(f.db, CFG.colecao), f.fs.orderBy("pontos", "desc"), f.fs.limit(limite)); const s = await f.fs.getDocs(q); return s.docs.map(d => ({ id: d.id, ...d.data() })); }
  return ordenar(lerLocal()).slice(0, limite);
}
