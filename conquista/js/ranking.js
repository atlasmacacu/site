// Ranking e Liga das turmas do "Conquista de Macacu" (Firestore). Sem Firebase, fica neste navegador.
const CFG = window.CQ_CONFIG || {};
const CHAVE_LOCAL = "atlasmacacu_ranking_conquista", VER = "10.12.2";
let fb = null;
async function firebase() {
  if (!CFG.firebase) return null; if (fb) return fb;
  try {
    const app = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-app.js`);
    const fs = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-firestore.js`);
    fb = { fs, db: fs.getFirestore(app.getApps().length ? app.getApp() : app.initializeApp(CFG.firebase)) }; return fb;
  } catch (e) { console.warn("Firebase indisponível, ranking local.", e); return null; }
}
// temporadas: uma por trimestre, com tema
const TEMAS = ["Temporada das Águas", "Temporada do Relevo", "Temporada da Mata", "Temporada do Clima"];
export function temporada(d = new Date()) { const t = Math.floor(d.getMonth() / 3); return { id: `${d.getFullYear()}-T${t + 1}`, nome: TEMAS[t] }; }
// sem internet na hora do envio, o resultado vai para a fila do site e é reenviado depois (assets/js/progresso.js)
const filaRanking = (col, reg) => { try { const k = "atlas_fila_ranking", l = JSON.parse(localStorage.getItem(k) || "[]"); l.push({ col, reg, q: Date.now() }); localStorage.setItem(k, JSON.stringify(l.slice(-150))); } catch {} };
const lerLocal = () => { try { return JSON.parse(localStorage.getItem(CHAVE_LOCAL) || "[]"); } catch { return []; } };
export async function salvar(r) {
  const reg = { nome: String(r.nome).slice(0, 30), turma: String(r.turma || "").slice(0, 30), equipe: String(r.equipe || "").slice(0, 24), pontos: Math.max(0, Math.min(200, Math.round(r.pontos))), venceu: !!r.venceu, modo: String(r.modo || "").slice(0, 10), equipes: Math.max(1, Math.min(5, r.equipes | 0)), acertos: Math.max(0, Math.min(99, r.acertos | 0)), temporada: temporada().id };
  const f = await firebase();
  if (f) { try { const ref = await f.fs.addDoc(f.fs.collection(f.db, CFG.colecao), { ...reg, ...(window.AtlasConta?.registro?.() || {}), data: f.fs.serverTimestamp() }); return { id: ref.id, online: true }; } catch (e) { console.warn(e); } }
  if (CFG.firebase) filaRanking(CFG.colecao, { ...reg, ...(window.AtlasConta?.registro?.() || {}) });
  const l = lerLocal(); l.push({ ...reg, id: "L" + Date.now() }); try { localStorage.setItem(CHAVE_LOCAL, JSON.stringify(l.slice(-300))); } catch {} return { online: false };
}
export async function listar(limite = 30) {
  const f = await firebase();
  if (f) { try { const q = f.fs.query(f.fs.collection(f.db, CFG.colecao), f.fs.where("temporada", "==", temporada().id), f.fs.limit(400)); const s = await f.fs.getDocs(q); return s.docs.map(d => ({ id: d.id, ...d.data() })); } catch (e) { console.warn(e); } }
  return lerLocal().filter(r => r.temporada === temporada().id);
}
// Liga: soma dos pontos por turma na temporada (cada jogador conta a sua melhor partida do dia)
export async function liga() {
  const l = await listar(), turmas = {}, jog = [];
  for (const r of l) { const t = (r.turma || "").trim(); if (t) { const x = turmas[t] || (turmas[t] = { turma: t, pontos: 0, partidas: 0, vitorias: 0 }); x.pontos += r.pontos; x.partidas++; if (r.venceu) x.vitorias++; } jog.push(r); }
  return { turmas: Object.values(turmas).sort((a, b) => b.pontos - a.pontos).slice(0, 20), jogadores: jog.sort((a, b) => b.pontos - a.pontos).slice(0, 20) };
}
