// Ranking semanal do "Corre, Lontrilha!" (Firestore ranking_corre). Sem Firebase, fica neste navegador.
const CFG = window.CR_CONFIG || {};
const CHAVE_LOCAL = "atlasmacacu_ranking_corre", VER = "10.12.2";
let fb = null;
async function firebase() {
  if (!CFG.firebase) return null; if (fb) return fb;
  try {
    const app = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-app.js`);
    const fs = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-firestore.js`);
    fb = { fs, db: fs.getFirestore(app.getApps().length ? app.getApp() : app.initializeApp(CFG.firebase)) }; return fb;
  } catch (e) { console.warn("Firebase indisponível, ranking local.", e); return null; }
}
// semana no formato ISO (2026-S50): o ranking zera toda segunda-feira, como no original
export function semana(d = new Date()) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const dia = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - dia);
  const ini = new Date(Date.UTC(t.getUTCFullYear(), 0, 1)); return `${t.getUTCFullYear()}-S${String(Math.ceil(((t - ini) / 864e5 + 1) / 7)).padStart(2, "0")}`;
}
// sem internet na hora do envio, o resultado vai para a fila do site e é reenviado depois (assets/js/progresso.js)
const filaRanking = (col, reg) => { try { const k = "atlas_fila_ranking", l = JSON.parse(localStorage.getItem(k) || "[]"); l.push({ col, reg, q: Date.now() }); localStorage.setItem(k, JSON.stringify(l.slice(-150))); } catch {} };
const lerLocal = () => { try { return JSON.parse(localStorage.getItem(CHAVE_LOCAL) || "[]"); } catch { return []; } };
export async function salvar(r) {
  const reg = { nome: String(r.nome).slice(0, 20), turma: String(r.turma || "").slice(0, 30), pontos: Math.max(0, Math.min(10000000, Math.round(r.pontos))), distancia: Math.max(0, Math.min(1000000, Math.round(r.distancia || 0))), goiabas: Math.max(0, Math.min(100000, Math.round(r.goiabas || 0))), semana: semana() };
  const f = await firebase();
  if (f) { try { await f.fs.addDoc(f.fs.collection(f.db, CFG.colecao), { ...reg, ...(window.AtlasConta?.registro?.() || {}), data: f.fs.serverTimestamp() }); return true; } catch (e) { console.warn(e); } }
  if (CFG.firebase) filaRanking(CFG.colecao, { ...reg, ...(window.AtlasConta?.registro?.() || {}) });
  const l = lerLocal(); l.push(reg); try { localStorage.setItem(CHAVE_LOCAL, JSON.stringify(l.slice(-200))); } catch {} return false;
}
// melhor pontuação de cada pessoa na semana
// soSemana: só os pontos desta semana; senão, o ranking geral (todos os tempos)
export async function listar(soSemana) {
  let l = []; const f = await firebase();
  if (f) { try { const c = f.fs.collection(f.db, CFG.colecao); const q = soSemana ? f.fs.query(c, f.fs.where("semana", "==", semana()), f.fs.limit(500)) : f.fs.query(c, f.fs.orderBy("pontos", "desc"), f.fs.limit(1000)); l = (await f.fs.getDocs(q)).docs.map(d => d.data()); } catch (e) { console.warn(e); l = lerLocal(); } }
  else l = lerLocal();
  if (soSemana) l = l.filter(r => r.semana === semana());
  const melhor = {}; for (const r of l) { const k = (r.jogador || r.uid || "") + "|" + r.nome + "|" + r.turma; if (!melhor[k] || melhor[k].pontos < r.pontos) melhor[k] = r; }
  return Object.values(melhor).sort((a, b) => b.pontos - a.pontos);
}
