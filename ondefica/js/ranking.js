// Ranking: usa o Firebase (Firestore) se estiver configurado em js/config.js;
// caso contrário, guarda as partidas só neste navegador (localStorage).
const CFG = window.JOGO_CONFIG || {};
const CHAVE_LOCAL = "atlasmacacu_ranking_localidades";
const VER = "10.12.2";
let fb = null;

async function firebase() {
  if (!CFG.firebase) return null;
  if (fb) return fb;
  try {
    const app = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-app.js`);
    const fs = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-firestore.js`);
    const a = (app.getApps().length ? app.getApp() : app.initializeApp(CFG.firebase));
    fb = { fs, db: fs.getFirestore(a) };
    return fb;
  } catch (e) {
    console.warn("Firebase indisponível, usando ranking local.", e);
    return null;
  }
}

export function online() { return !!CFG.firebase; }

function ordenar(lista) {
  return lista.sort((a, b) => (b.acertos - a.acertos) || (a.tempo - b.tempo));
}

// sem internet na hora do envio, o resultado vai para a fila do site e é reenviado depois (assets/js/progresso.js)
const filaRanking = (col, reg) => { try { const k = "atlas_fila_ranking", l = JSON.parse(localStorage.getItem(k) || "[]"); l.push({ col, reg, q: Date.now() }); localStorage.setItem(k, JSON.stringify(l.slice(-150))); } catch {} };
function lerLocal() {
  try { return JSON.parse(localStorage.getItem(CHAVE_LOCAL) || "[]"); } catch { return []; }
}

export async function salvar(reg) {
  const f = await firebase();
  const doc = { nome: reg.nome, turma: reg.turma, acertos: reg.acertos, total: reg.total, tempo: reg.tempo, escala: reg.escala, ...(window.AtlasConta?.registro?.() || {}) };
  if (f) {
    try { const ref = await f.fs.addDoc(f.fs.collection(f.db, CFG.colecao || "ranking_localidades"), { ...doc, data: f.fs.serverTimestamp() });
    return { id: ref.id, online: true }; } catch (e) { console.warn(e); }
  }
  if (CFG.firebase) filaRanking(CFG.colecao || "ranking_localidades", doc);
  const lista = lerLocal();
  const id = "L" + Date.now();
  lista.push({ ...reg, id, data: Date.now() });
  try { localStorage.setItem(CHAVE_LOCAL, JSON.stringify(ordenar(lista).slice(0, 200))); } catch {}
  return { id, online: false };
}

// Cada escala tem o seu ranking. As partidas antigas (antes das escalas) não têm o
// campo "escala" e contam como Cachoeiras de Macacu.
export async function listar(escala = "cachoeiras", limite = 15) {
  const f = await firebase();
  if (f) {
    const col = f.fs.collection(f.db, CFG.colecao || "ranking_localidades");
    const pedidos = [f.fs.getDocs(f.fs.query(col, f.fs.where("escala", "==", escala), f.fs.limit(1000)))];
    if (escala === "cachoeiras") pedidos.push(f.fs.getDocs(f.fs.query(col, f.fs.orderBy("acertos", "desc"), f.fs.limit(500))));
    const snaps = await Promise.all(pedidos);
    const vistos = new Map();
    snaps.forEach(sn => sn.docs.forEach(d => {
      const r = { id: d.id, ...d.data() };
      if ((r.escala || "cachoeiras") === escala) vistos.set(d.id, r);
    }));
    return ordenar([...vistos.values()]).slice(0, limite);
  }
  return ordenar(lerLocal().filter(r => (r.escala || "cachoeiras") === escala)).slice(0, limite);
}
