// ===== Conta opcional do Brincando e Aprendendo em Macacu =====
// Ninguém precisa entrar para brincar. Um adulto pode entrar uma vez com a conta Google (a mesma dos outros jogos
// do Atlas) e aí ficam guardados na conta, e passam para qualquer aparelho:
//   - as figurinhas do álbum          contas/{uid}/brincando/estado            {fig: [...]}
//   - as pinturas do Pinta Macacu     contas/{uid}/brincando/pinturas/itens/{desenho:versão}  {t, mini, at}
//   - os desenhos do Desenha Macacu   contas/{uid}/brincando/desenhos/itens/{id}  {img, tema, at}
import { figurinhas, guardaFigurinhas } from "./base.js";

const FB = {
  apiKey: "AIzaSyACOSS9vga1Nw6uEbksOYhZMm2_tFE6eNQ",
  authDomain: "atlasmacacu-d2fd3.firebaseapp.com",
  projectId: "atlasmacacu-d2fd3",
  storageBucket: "atlasmacacu-d2fd3.firebasestorage.app",
  messagingSenderId: "998354576277",
  appId: "1:998354576277:web:8cf3240035277cab888c9c"
};
const V = "10.12.2", MARCA = "brincando_conta";
let A, F, auth, db, user = null, pronto = null, iniciado = false;
const ouvintes = new Set();
// avisa quando a conta muda (e já avisa a situação atual, se a conta já carregou)
export const aoMudar = cb => { ouvintes.add(cb); if (iniciado) cb(user); };
export const usuario = () => user;

export function iniciar() {
  if (pronto) return pronto;
  pronto = (async () => {
    try {
      const app = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
      A = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`);
      F = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);
      const a = app.getApps().length ? app.getApp() : app.initializeApp(FB);
      auth = A.getAuth(a); db = F.getFirestore(a);
      try { await A.setPersistence(auth, A.browserLocalPersistence); } catch (e) {}
      await new Promise(ok => { A.onAuthStateChanged(auth, async u => {
        const mudou = (u?.uid || null) !== (user?.uid || null) || !iniciado; user = u;
        try { u ? localStorage.setItem(MARCA, "1") : localStorage.removeItem(MARCA); } catch (e) {}
        if (u && mudou) await juntaFigurinhas().catch(e => console.warn("figurinhas (conta)", e));
        if (!iniciado) { iniciado = true; ok(); }
        if (mudou) ouvintes.forEach(cb => { try { cb(u); } catch (e) {} });
      }); });
    } catch (e) { console.warn("conta do Brincando indisponível", e); }
    return user;
  })();
  return pronto;
}
// entrar precisa vir de um toque (o navegador só abre a janela do Google assim)
export async function entrar() {
  await iniciar(); if (!auth) throw new Error("sem conexão");
  const p = new A.GoogleAuthProvider(); p.setCustomParameters({ prompt: "select_account" });
  await A.signInWithPopup(auth, p); return user;
}
export async function sair() { await iniciar(); if (auth) await A.signOut(auth); }

/* ---------- figurinhas ---------- */
const docEstado = () => F.doc(db, "contas", user.uid, "brincando", "estado");
async function juntaFigurinhas() {
  if (!user) return;
  const s = await F.getDoc(docEstado()), nuvem = s.exists() ? s.data().fig || [] : [], local = figurinhas();
  const todas = [...new Set([...local, ...nuvem])];
  if (todas.length !== local.length) guardaFigurinhas(todas);
  if (todas.length !== nuvem.length) await F.setDoc(docEstado(), { fig: F.arrayUnion(...todas), atualizado: F.serverTimestamp() }, { merge: true });
}
addEventListener("brincandofig", async e => {
  await iniciar(); if (!user) return;
  try { await F.setDoc(docEstado(), { fig: F.arrayUnion(e.detail), atualizado: F.serverTimestamp() }, { merge: true }); } catch (er) { console.warn("figurinha (conta)", er); }
});

/* ---------- pinturas do Pinta Macacu ---------- */
const colPint = () => F.collection(db, "contas", user.uid, "brincando", "pinturas", "itens");
const idDe = chave => chave.replace(/\//g, "_");
const esperando = new Map();   // chave -> {tm, dados}
async function enviaPintura(chave) {
  const e = esperando.get(chave); if (!e || !user) return; clearTimeout(e.tm); esperando.delete(chave);
  const t = JSON.stringify(e.dados.t || []);
  if (t.length > 900000) { console.warn("pintura grande demais para a conta", chave); return; }
  try { await F.setDoc(F.doc(colPint(), idDe(chave)), { chave, t, mini: e.dados.mini || "", at: e.dados.at || Date.now() }); } catch (er) { console.warn("pintura (conta)", er); }
}
export function guardaPintura(chave, dados, ja = false) {
  if (!user) return;
  const e = esperando.get(chave); if (e) clearTimeout(e.tm);
  esperando.set(chave, { dados, tm: setTimeout(() => enviaPintura(chave), ja ? 0 : 2000) });
}
export async function pinturasDaConta() {
  await iniciar(); if (!user) return {};
  const s = await F.getDocs(colPint()), o = {};
  s.forEach(d => { const x = d.data(); try { o[x.chave || d.id] = { t: JSON.parse(x.t || "[]"), mini: x.mini || null, at: x.at || 0 }; } catch (e) {} });
  return o;
}
// guarda as pendentes já (quando a criança sai da tela)
addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") for (const k of [...esperando.keys()]) enviaPintura(k); });

/* ---------- desenhos do Desenha Macacu ---------- */
const colDes = () => F.collection(db, "contas", user.uid, "brincando", "desenhos", "itens");
export async function guardaDesenho({ img, tema = "", paginas = 1, jogo = "desenha" }) {
  await iniciar(); if (!user) throw new Error("sem conta");
  const r = await F.addDoc(colDes(), { img, tema: tema.slice(0, 160), paginas, jogo, at: Date.now() });
  return r.id;
}
export async function meusDesenhos() {
  await iniciar(); if (!user) return [];
  const s = await F.getDocs(colDes());
  return s.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (b.at || 0) - (a.at || 0));
}
export async function apagaDesenho(id) { await iniciar(); if (user) await F.deleteDoc(F.doc(colDes(), id)); }
export async function umDesenho(id) { await iniciar(); if (!user) return null; const s = await F.getDoc(F.doc(colDes(), id)); return s.exists() ? s.data() : null; }
