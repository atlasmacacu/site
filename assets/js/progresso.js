// ===== ATLAS MACACU · PROGRESSO DOS JOGOS NA CONTA =====
// O progresso fica neste aparelho e, com a conta do Atlas ligada ("Quem está jogando?"),
// também em contas/{uid}/jogadores/{jogador}/progresso/{jogo}. Assim o mesmo jogador
// continua de onde parou no celular, no computador ou no tablet da escola.
//
// Uso no jogo:
//   const P = AtlasProgresso.ligar({ jogo: "naometoque", ler: () => SV, juntar: (local, nuvem) => {...}, aplicar: estado => {...} });
//   ...e, sempre que salvar no aparelho, P.salvar();
const VER = "10.12.2";
let fsp = null;
function fs() {
  if (!fsp) fsp = (async () => {
    try {
      const app = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-app.js`);
      if (!app.getApps().length) return null;
      const f = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-firestore.js`);
      return { f, db: f.getFirestore(app.getApp()) };
    } catch { return null; }
  })();
  return fsp.then(x => { if (!x) fsp = null; return x; });
}
const quem = () => { try { const j = window.AtlasConta?.jogador?.(); return j && j.uid && j.id ? { uid: j.uid, id: j.id } : null; } catch { return null; } };
const esperar = ms => new Promise(r => setTimeout(r, ms));
// regras de junção reaproveitáveis pelos jogos
export const junta = {
  max: (a, b) => Math.max(+a || 0, +b || 0),
  ou: (a, b) => !!(a || b),
  uniao: (a, b) => [...new Set([...(a || []), ...(b || [])])],
  objMax: (a, b) => { const o = { ...(b || {}), ...(a || {}) }; for (const k of Object.keys(b || {})) if (a && k in a && typeof a[k] === "number" && typeof b[k] === "number") o[k] = Math.max(a[k], b[k]); return o; },
  // o estado mais recente (campo _t) serve de base; os campos de avanço levam o maior valor
  recente: (a, b) => ((+(b && b._t) || 0) > (+(a && a._t) || 0) ? [b, a] : [a, b]),
};
export function ligar(op) {
  const { jogo, ler, juntar, aplicar } = op;
  let tm = 0, pronto = false, conta = null, tentativas = 0;
  const ref = (x, q) => x.f.doc(x.db, "contas", q.uid, "jogadores", q.id, "progresso", jogo);
  async function enviar() {
    const q = quem(); if (!q || !pronto) return; const x = await fs(); if (!x) return;
    try {
      // junta com o que já está na conta antes de gravar (outro aparelho pode ter jogado enquanto este estava aberto)
      const s = await x.f.getDoc(ref(x, q)); let estado = ler();
      if (s.exists()) { let nuvem = null; try { nuvem = JSON.parse(s.data().dados || "null"); } catch {} if (nuvem && typeof nuvem === "object") { const antes = JSON.stringify(estado), junto = juntar(estado, nuvem); if (JSON.stringify(junto) !== antes) { aplicar(junto); estado = ler(); } } }
      await x.f.setDoc(ref(x, q), { dados: JSON.stringify(estado), atualizado: x.f.serverTimestamp() });
    }
    catch (e) { console.warn(`progresso ${jogo} (nuvem)`, e); }
  }
  async function puxar() {
    const q = quem(); if (!q) return false; const x = await fs(); if (!x) return false;
    try {
      const s = await x.f.getDoc(ref(x, q));
      if (s.exists()) {
        let nuvem = null; try { nuvem = JSON.parse(s.data().dados || "null"); } catch {}
        if (nuvem && typeof nuvem === "object") { const antes = JSON.stringify(ler()), junto = juntar(ler(), nuvem); if (JSON.stringify(junto) !== antes) aplicar(junto); }
      }
      pronto = true; conta = q.uid + "/" + q.id; enviar(); return true;
    } catch (e) {
      console.warn(`progresso ${jogo} (nuvem)`, e);
      // falhou (internet lenta, conta ainda carregando): tenta de novo, sem nunca enviar o progresso do aparelho por cima
      if (tentativas < 5) { tentativas++; setTimeout(puxar, 3000 * tentativas); }
      return false;
    }
  }
  // espera a conta aparecer (o conta.js carrega depois do jogo) e sincroniza; repete quando o jogador muda
  (async () => { for (let k = 0; k < 40 && !quem(); k++) await esperar(500); if (quem()) puxar(); })();
  addEventListener("atlasjogador", () => { const q = quem(); if (q && q.uid + "/" + q.id !== conta) { pronto = false; puxar(); } });
  // sem internet o progresso fica no aparelho (na chave do jogador); quando a conexão volta, junta com a conta
  addEventListener("online", () => { if (quem()) setTimeout(puxar, 1500); });
  addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && quem()) puxar(); else if (document.visibilityState === "hidden") { clearTimeout(tm); enviar(); } });
  return {
    salvar() { clearTimeout(tm); tm = setTimeout(enviar, 2500); },
    agora: enviar,
    puxar,
  };
}
// maior valor de um campo nas partidas do jogador conectado (ex.: o nível mais alto no ranking).
// Serve de rede de segurança quando o progresso guardado na conta falta ou ficou para trás.
export async function maiorNoRanking(col, campo) {
  const q = quem(); if (!q) return 0; const x = await fs(); if (!x) return 0;
  try {
    const s = await x.f.getDocs(x.f.query(x.f.collection(x.db, col), x.f.where("jogador", "==", q.id), x.f.where("uid", "==", q.uid)));
    let m = 0; s.forEach(d => { const v = +d.data()[campo]; if (v > m) m = v; }); return m;
  } catch (e) { console.warn(`ranking ${col}`, e); return 0; }
}
/* ---------- fila dos rankings ----------
   Quando a internet falha na hora de enviar um resultado (tablet da escola, celular sem sinal),
   o ranking.js de cada jogo põe o resultado em "atlas_fila_ranking". Esta parte reenvia a fila
   assim que houver conexão, em qualquer página do site que carregue a conta. */
const FILA = "atlas_fila_ranking";
const lerFila = () => { try { return JSON.parse(localStorage.getItem(FILA) || "[]"); } catch { return []; } };
export function enfileirar(col, reg) { try { const l = lerFila(); l.push({ col, reg, q: Date.now() }); localStorage.setItem(FILA, JSON.stringify(l.slice(-150))); } catch {} }
let esvaziando = false;
export async function esvaziarFila() {
  if (esvaziando || !lerFila().length) return; esvaziando = true;
  try {
    const x = await fs(); if (!x) return;
    const fila = lerFila(), ficam = [], eu = quem();
    for (const it of fila) {
      // resultado de outra conta só sai quando aquela conta estiver conectada neste aparelho
      if (it.reg && it.reg.uid && (!eu || it.reg.uid !== eu.uid)) { if (Date.now() - it.q < 30 * 864e5) ficam.push(it); continue; }
      try { await x.f.addDoc(x.f.collection(x.db, it.col), { ...it.reg, data: x.f.serverTimestamp() }); }
      catch (e) { const c = String((e && (e.code || e.message)) || ""); if (!/permission|invalid|failed-precondition/i.test(c)) ficam.push(it); }
    }
    try { localStorage.setItem(FILA, JSON.stringify(ficam)); } catch {}
  } finally { esvaziando = false; }
}
if (typeof window !== "undefined") {
  (async () => { for (let k = 0; k < 40 && !quem(); k++) await esperar(500); esvaziarFila(); })();
  addEventListener("online", () => esvaziarFila());
  addEventListener("atlasjogador", () => setTimeout(esvaziarFila, 1500));
}
if (typeof window !== "undefined") window.AtlasProgresso = { ligar, junta, enfileirar, esvaziarFila, maiorNoRanking };
