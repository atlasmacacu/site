// Ranking do dia: Firebase (Firestore) se configurado; senão, só neste navegador.
const CFG = window.JOGO_CONFIG || {};
const CHAVE_LOCAL = "atlasmacacu_ranking_palavras";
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
const ordenar = l => l.sort((a, b) => (b.acertou - a.acertou) || (a.tentativas - b.tentativas) || (a.tempo - b.tempo));
function lerLocal() { try { return JSON.parse(localStorage.getItem(CHAVE_LOCAL) || "[]"); } catch { return []; } }
export async function salvar(reg) {
  const f = await firebase();
  if (f) {
    const ref = await f.fs.addDoc(f.fs.collection(f.db, CFG.colecao), {
      nome: reg.nome, turma: reg.turma, dia: reg.dia, tentativas: reg.tentativas,
      acertou: reg.acertou, tempo: reg.tempo, data: f.fs.serverTimestamp(), ...(window.AtlasConta?.registro?.() || {})
    });
    return { id: ref.id, online: true };
  }
  const l = lerLocal(); const id = "L" + Date.now();
  l.push({ ...reg, id }); try { localStorage.setItem(CHAVE_LOCAL, JSON.stringify(l.slice(-300))); } catch {}
  return { id, online: false };
}
export async function listar(dia, limite = 20) {
  const f = await firebase();
  if (f) {
    const snap = await f.fs.getDocs(f.fs.query(f.fs.collection(f.db, CFG.colecao), f.fs.where("dia", "==", dia), f.fs.limit(1000)));
    return ordenar(snap.docs.map(d => ({ id: d.id, ...d.data() }))).slice(0, limite);
  }
  return ordenar(lerLocal().filter(r => r.dia === dia)).slice(0, limite);
}
