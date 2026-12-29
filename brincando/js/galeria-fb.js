// ===== Galeria do Desenha Macacu (Firebase / Firestore) =====
// Quem desenha (Desenha Macacu) ou pinta (Pinta Macacu) manda para "desenhos_enviados" (pendente). A equipe aprova em brincando/equipe.html (link no painel)
// e o desenho passa para "desenhos_publicados", que a galeria lê.
const FB = {
  apiKey: "AIzaSyACOSS9vga1Nw6uEbksOYhZMm2_tFE6eNQ",
  authDomain: "atlasmacacu-d2fd3.firebaseapp.com",
  projectId: "atlasmacacu-d2fd3",
  storageBucket: "atlasmacacu-d2fd3.firebasestorage.app",
  messagingSenderId: "998354576277",
  appId: "1:998354576277:web:8cf3240035277cab888c9c"
};
const V = "10.12.2";
let fb = null;
export async function firebase() {
  if (fb) return fb;
  const app = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
  const fs = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);
  fb = { fs, app: app.getApps().length ? app.getApp() : app.initializeApp(FB) };
  fb.db = fs.getFirestore(fb.app);
  return fb;
}
export async function mandaDesenho({ nome, escola, tema, img, jogo = "desenha" }) {
  const { fs, db } = await firebase();
  await fs.addDoc(fs.collection(db, "desenhos_enviados"), {
    nome: nome.slice(0, 20), escola: (escola || "").slice(0, 40), tema: (tema || "").slice(0, 120), jogo: jogo === "pinta" ? "pinta" : "desenha",
    img, autorizo: true, status: "pendente", data: fs.serverTimestamp()
  });
}
// índice dos publicados: { id: {nome, escola, tema, t} }
export async function indice() {
  const { fs, db } = await firebase();
  const s = await fs.getDoc(fs.doc(db, "desenhos_publicados", "indice"));
  return s.exists() ? (s.data().itens || {}) : {};
}
export async function desenho(id) {
  const { fs, db } = await firebase();
  const s = await fs.getDoc(fs.doc(db, "desenhos_publicados", id));
  return s.exists() ? s.data() : null;
}
