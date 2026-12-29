// Rankings do "Não me toque" (Firestore ranking_naometoque). Sem Firebase, ficam neste navegador.
//  - geral: a pontuação total de cada pessoa (somando os níveis que completou)
//  - do dia: o melhor tempo no desafio do dia (tempo + penalidades por erro e por dica)
const CFG = window.NMT_CONFIG || {};
const CHAVE_LOCAL = "atlasmacacu_ranking_naometoque", VER = "10.12.2";
let fb = null;
async function firebase() {
  if (!CFG.firebase) return null; if (fb) return fb;
  try {
    const app = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-app.js`);
    const fs = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-firestore.js`);
    fb = { fs, db: fs.getFirestore(app.getApps().length ? app.getApp() : app.initializeApp(CFG.firebase)) }; return fb;
  } catch (e) { console.warn("Firebase indisponível, ranking local.", e); return null; }
}
// sem internet na hora do envio, o resultado vai para a fila do site e é reenviado depois (assets/js/progresso.js)
const filaRanking = (col, reg) => { try { const k = "atlas_fila_ranking", l = JSON.parse(localStorage.getItem(k) || "[]"); l.push({ col, reg, q: Date.now() }); localStorage.setItem(k, JSON.stringify(l.slice(-150))); } catch {} };
const lerLocal = () => { try { return JSON.parse(localStorage.getItem(CHAVE_LOCAL) || "[]"); } catch { return []; } };
export async function salvar(r) {
  const reg = {
    nome: String(r.nome).slice(0, 20), turma: String(r.turma || "").slice(0, 30), modo: r.modo === "dia" ? "dia" : "fase",
    fase: Math.max(0, Math.min(100000, r.fase | 0)), dia: String(r.dia || "").slice(0, 10),
    tempo: Math.max(0.1, Math.min(35999, Math.round(r.tempo * 10) / 10)), erros: Math.max(0, Math.min(99, r.erros | 0)),
    pontos: Math.max(0, Math.min(100000000, Math.round(r.pontos || 0)))
  };
  const f = await firebase();
  if (f && reg.modo === "fase") recorde(f, reg).catch(e => console.warn("recorde (Não me Toque!)", e));
  if (f) { try { await f.fs.addDoc(f.fs.collection(f.db, CFG.colecao), { ...reg, ...(window.AtlasConta?.registro?.() || {}), data: f.fs.serverTimestamp() }); return true; } catch (e) { console.warn(e); } }
  if (CFG.firebase) filaRanking(CFG.colecao, { ...reg, ...(window.AtlasConta?.registro?.() || {}) });
  const l = lerLocal(); l.push(reg); try { localStorage.setItem(CHAVE_LOCAL, JSON.stringify(l.slice(-300))); } catch {} return false;
}
// recordes_naometoque/{uid}_{jogador}: um resultado por pessoa (pontuação total e nível mais alto)
const COL_REC = "recordes_naometoque";
async function recorde(f, reg) {
  const j = window.AtlasConta?.jogador?.(); if (!j) return;
  const ref = f.fs.doc(f.db, COL_REC, `${j.uid}_${j.id}`), s = await f.fs.getDoc(ref), a = s.exists() ? s.data() : {};
  await f.fs.setDoc(ref, { jogo: "naometoque", uid: j.uid, jogador: j.id, apelido: String(j.apelido || reg.nome).slice(0, 20), avatar: j.avatar || "", escola: String(j.escola || "").slice(0, 40), turma: String(j.turma || reg.turma || "").slice(0, 30),
    pontos: Math.max(a.pontos || 0, reg.pontos), fase: Math.max(a.fase || 0, reg.fase), partidas: (a.partidas || 0) + 1, atualizado: f.fs.serverTimestamp() });
}
// a mesma pessoa: pelo jogador da conta; resultados antigos sem conta, pelo nome e a turma
const chave = r => r.jogador ? (r.uid || "") + "_" + r.jogador : "|" + r.nome + "|" + r.turma;
// geral: maior pontuação total de cada pessoa
export async function geral() {
  let l = []; const f = await firebase();
  // lista nova (um resultado por pessoa); enquanto a equipe não fizer a passagem dos resultados antigos (painel), lê os antigos também
  let migrado = false;
  if (f) { try { const c = f.fs.collection(f.db, COL_REC);
      const [s, m] = await Promise.all([f.fs.getDocs(f.fs.query(c, f.fs.orderBy("pontos", "desc"), f.fs.limit(1000))), f.fs.getDoc(f.fs.doc(f.db, COL_REC, "_migrado"))]);
      migrado = m.exists();
      l.push(...s.docs.map(d => d.data()).map(r => ({ nome: r.apelido, turma: r.turma, pontos: r.pontos, fase: r.fase, jogador: r.jogador, uid: r.uid, modo: "fase" })));
    } catch (e) { console.warn("recordes (Não me Toque!)", e); } }
  if (f && migrado) return junta(l);
  // cada nível completado grava um resultado com a pontuação acumulada: quem joga muito ocupava todas as 400 primeiras
  // posições e escondia os outros. Agora lê em páginas até o fim (até 8 mil resultados).
  if (f) { try { const c = f.fs.collection(f.db, CFG.colecao); let ult = null;
      for (let pg = 0; pg < 20; pg++) {
        const q = ult ? f.fs.query(c, f.fs.orderBy("pontos", "desc"), f.fs.startAfter(ult), f.fs.limit(400)) : f.fs.query(c, f.fs.orderBy("pontos", "desc"), f.fs.limit(400));
        const s = await f.fs.getDocs(q); l.push(...s.docs.map(d => d.data())); if (s.docs.length < 400) break; ult = s.docs[s.docs.length - 1];
      } } catch (e) { console.warn(e); if (!l.length) l = lerLocal(); } }
  else l = lerLocal();
  return junta(l);
}
function junta(l) {
  const m = {}; for (const r of l.filter(r => r.modo === "fase")) { const k = chave(r); if (!m[k]) m[k] = { ...r }; else { if ((r.pontos || 0) > (m[k].pontos || 0)) m[k] = { ...r, fase: Math.max(r.fase || 0, m[k].fase || 0) }; else m[k].fase = Math.max(r.fase || 0, m[k].fase || 0); } }
  return Object.values(m).sort((a, b) => (b.pontos || 0) - (a.pontos || 0));
}
// do dia: melhor tempo de cada pessoa
export async function doDia(dia) {
  let l = []; const f = await firebase();
  if (f) { try { const c = f.fs.collection(f.db, CFG.colecao); l = (await f.fs.getDocs(f.fs.query(c, f.fs.where("dia", "==", dia), f.fs.limit(500)))).docs.map(d => d.data()); } catch (e) { console.warn(e); l = lerLocal(); } }
  else l = lerLocal();
  const m = {}; for (const r of l.filter(r => r.modo === "dia" && r.dia === dia)) { const k = chave(r); if (!m[k] || m[k].tempo > r.tempo) m[k] = r; }
  return Object.values(m).sort((a, b) => a.tempo - b.tempo);
}
