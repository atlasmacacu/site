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
// sem internet na hora do envio, o resultado vai para a fila do site e é reenviado depois (assets/js/progresso.js)
const filaRanking = (col, reg) => { try { const k = "atlas_fila_ranking", l = JSON.parse(localStorage.getItem(k) || "[]"); l.push({ col, reg, q: Date.now() }); localStorage.setItem(k, JSON.stringify(l.slice(-150))); } catch {} };
function lerLocal() { try { return JSON.parse(localStorage.getItem(CHAVE_LOCAL) || "[]"); } catch { return []; } }
export async function salvar(reg) {
  const f = await firebase();
  const doc = { nome: reg.nome, turma: reg.turma, dia: reg.dia, tentativas: reg.tentativas, acertou: reg.acertou, tempo: reg.tempo, ...(window.AtlasConta?.registro?.() || {}) };
  if (f) {
    try { const ref = await f.fs.addDoc(f.fs.collection(f.db, CFG.colecao), { ...doc, data: f.fs.serverTimestamp() });
    return { id: ref.id, online: true }; } catch (e) { console.warn(e); }
  }
  if (CFG.firebase) filaRanking(CFG.colecao, doc);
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

/* ---------- ranking geral (soma de pontos de todos os dias, por jogador com login) ----------
 * Pontos por dia: acertou na 1ª tentativa = 60, 2ª = 50 … 6ª = 10; não acertou = 0.
 * Mais 5 pontos por participar. Cada jogador soma uma vez por dia (o Firebase confere). */
export const pontosDoDia = (acertou, tentativas, maxt = 6) => (acertou ? (maxt + 1 - tentativas) * 10 : 0) + 5;
const PLACAR = "placar_palavras";
export async function placarMeu(j) {
  const f = await firebase(); if (!f || !j) return null;
  try { const s = await f.fs.getDoc(f.fs.doc(f.db, PLACAR, `${j.uid}_${j.id}`)); return s.exists() ? s.data() : null; } catch { return null; }
}
export async function placarSoma(j, dia, acertou, tentativas, maxt) {
  const f = await firebase(); if (!f || !j) return null;
  const ref = f.fs.doc(f.db, PLACAR, `${j.uid}_${j.id}`);
  const ant = await placarMeu(j);
  if (ant && ant.ultimo_dia === dia) return ant;            // já somou hoje
  const pts = pontosDoDia(acertou, tentativas, maxt);
  const novo = {
    uid: j.uid, jogador: j.id, apelido: j.apelido, avatar: j.avatar, escola: j.escola, turma: j.turma,
    pontos: (ant?.pontos || 0) + pts, partidas: (ant?.partidas || 0) + 1, acertos: (ant?.acertos || 0) + (acertou ? 1 : 0),
    ultimo_dia: dia, atualizado: f.fs.serverTimestamp()
  };
  await f.fs.setDoc(ref, novo);
  return { ...novo, ganhou: pts };
}
export async function placarLista({ escola = "", turma = "" } = {}, limite = 50) {
  const f = await firebase(); if (!f) return [];
  const c = f.fs.collection(f.db, PLACAR);
  const q = escola ? f.fs.query(c, f.fs.where("escola", "==", escola), f.fs.limit(1000))
                   : f.fs.query(c, f.fs.orderBy("pontos", "desc"), f.fs.limit(limite));
  const s = await f.fs.getDocs(q);
  return s.docs.map(d => d.data()).filter(r => !turma || r.turma === turma)
    .sort((a, b) => (b.pontos - a.pontos) || (b.acertos - a.acertos) || (a.partidas - b.partidas)).slice(0, limite);
}
