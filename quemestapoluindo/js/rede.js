// ===== REDE EM TEMPO REAL =====
// Duas formas de conexão com a mesma interface:
//  • "firebase": Firebase Realtime Database da conta atlasmacacu@gmail.com (jogo online, salas por código)
//  • "local": só neste navegador (modo treino e partidas com jogadores do computador). Abas abertas no mesmo
//    navegador também se enxergam (BroadcastChannel), o que serve para testar o multijogador sem internet.
// Caminhos: "qep/salas/ABCD/jogadores/k". Cada aparelho tem uma chave própria k = "<uid>_<sorteio>".
const VER = "10.12.2";
const partes = c => c.split("/").filter(Boolean);
const clone = v => v === undefined ? undefined : JSON.parse(JSON.stringify(v));

function chaveAparelho(uid) {
  let s = null; try { s = sessionStorage.getItem("qep_aparelho"); } catch {}
  if (!s) { s = Math.random().toString(36).slice(2, 7); try { sessionStorage.setItem("qep_aparelho", s); } catch {} }
  return `${uid}_${s}`;
}

/* ---------------------------------------------------------------- local */
function conectarLocal() {
  const T = {}; const ouvintes = new Set(); const filhos = new Set(); const saida = new Set();
  const bc = "BroadcastChannel" in window ? new BroadcastChannel("qep_local_v1") : null;
  const uid = "local" + Math.random().toString(36).slice(2, 8);
  const ler = (c) => { let n = T; for (const p of partes(c)) { if (n == null || typeof n !== "object") return null; n = n[p]; } return n === undefined ? null : n; };
  function escrever(c, v) {
    const ps = partes(c); let n = T;
    for (let i = 0; i < ps.length - 1; i++) { if (n[ps[i]] == null || typeof n[ps[i]] !== "object") n[ps[i]] = {}; n = n[ps[i]]; }
    const ult = ps[ps.length - 1];
    if (v === null || v === undefined) delete n[ult]; else n[ult] = clone(v);
    // limpa nós vazios
    for (let i = ps.length - 1; i > 0; i--) { const pai = ler(ps.slice(0, i).join("/")); if (pai && typeof pai === "object" && !Object.keys(pai).length) { let m = T; for (let j = 0; j < i - 1; j++) m = m[ps[j]]; delete m[ps[i - 1]]; } else break; }
  }
  function avisar(c) {
    for (const o of ouvintes) if (c.startsWith(o.c + "/") || c === o.c || o.c.startsWith(c + "/")) o.cb(clone(ler(o.c)));
    for (const f of filhos) if (c.startsWith(f.c + "/")) { const k = partes(c.slice(f.c.length))[0], v = ler(f.c + "/" + k); if (v != null && !f.vistos.has(k)) { f.vistos.add(k); f.cb(k, clone(v)); } }
  }
  function aplicar(op, remoto, calado) {
    if (op.t === "set") escrever(op.c, op.v);
    else if (op.t === "upd") for (const k in op.v) escrever(op.c + "/" + k, op.v[k]);
    if (!remoto && bc) bc.postMessage(op);
    if (!calado) avisar(op.c);
  }
  if (bc) bc.onmessage = e => {
    const m = e.data;
    if (m.t === "quero") bc.postMessage({ t: "snap", v: T });
    else if (m.t === "snap") { if (!Object.keys(T).length && m.v) { Object.assign(T, clone(m.v)); for (const o of ouvintes) o.cb(clone(ler(o.c))); } fimEspera(); }
    else aplicar(m, true);
  };
  // espera a cópia das outras abas (se houver) antes da primeira leitura
  let fimEspera; const pronto = new Promise(r => { fimEspera = r; setTimeout(r, bc ? 350 : 0); });
  if (bc) bc.postMessage({ t: "quero" });
  // ao fechar a aba: avisa as outras abas, sem disparar os ouvintes desta (que está fechando)
  addEventListener("pagehide", () => { for (const c of saida) aplicar({ t: "set", c, v: null }, false, true); });
  let seq = 0;
  return {
    tipo: "local", uid, k: chaveAparelho(uid),
    sub(c, cb) { const o = { c, cb }; ouvintes.add(o); setTimeout(() => ouvintes.has(o) && cb(clone(ler(c))), 0); return () => ouvintes.delete(o); },
    subFilhos(c, cb) { const f = { c, cb, vistos: new Set() }; filhos.add(f); setTimeout(() => { const v = ler(c); if (v) for (const k in v) if (!f.vistos.has(k)) { f.vistos.add(k); cb(k, clone(v[k])); } }, 0); return () => filhos.delete(f); },
    async set(c, v) { aplicar({ t: "set", c, v }); },
    async update(c, v) { aplicar({ t: "upd", c, v }); },
    async push(c, v) { const k = Date.now().toString(36) + (seq++).toString(36).padStart(3, "0") + Math.random().toString(36).slice(2, 4); aplicar({ t: "set", c: c + "/" + k, v }); return k; },
    async remove(c) { aplicar({ t: "set", c, v: null }); },
    async ler(c) { await pronto; return clone(ler(c)); },
    aoSair(c) { saida.add(c); },
    aoSairCancelar(c) { for (const s of [...saida]) if (s === c || s.startsWith(c + "/")) saida.delete(s); },
    agora: () => Date.now(),
  };
}

/* ---------------------------------------------------------------- firebase */
async function conectarFirebase(cfg) {
  const app = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-app.js`);
  const AU = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-auth.js`);
  const DB = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-database.js`);
  const a = app.getApps().length ? app.getApp() : app.initializeApp(cfg);
  const auth = AU.getAuth(a), db = DB.getDatabase(a, cfg.databaseURL);
  // usuário: a conta Google do "Quem está jogando?" (site) ou, sem conta ativa, um login anônimo.
  // Espera a conta do site se apresentar (até 5 s) para não criar um login anônimo por engano.
  for (let i = 0; i < 25 && !window.AtlasConta; i++) await new Promise(r => setTimeout(r, 200));
  const u = await new Promise((res, rej) => {
    let feito = false;
    const un = AU.onAuthStateChanged(auth, async us => {
      if (feito) return;
      if (us) { feito = true; un(); return res(us); }
      if (!(window.AtlasConta && window.AtlasConta.ativa)) { try { const r = await AU.signInAnonymously(auth); feito = true; un(); res(r.user); } catch (e) { feito = true; un(); rej(e); } }
    });
  });
  let desvio = 0; DB.onValue(DB.ref(db, ".info/serverTimeOffset"), s => { desvio = s.val() || 0; });
  const R = c => DB.ref(db, c);
  return {
    tipo: "firebase", uid: u.uid, k: chaveAparelho(u.uid), conectado: true,
    sub(c, cb) { return DB.onValue(R(c), s => cb(s.val()), e => console.warn("sub", c, e)); },
    subFilhos(c, cb) { return DB.onChildAdded(R(c), s => cb(s.key, s.val()), e => console.warn("filhos", c, e)); },
    set: (c, v) => DB.set(R(c), v),
    update: (c, v) => DB.update(R(c), v),
    async push(c, v) { const r = DB.push(R(c)); await DB.set(r, v); return r.key; },
    remove: c => DB.remove(R(c)),
    async ler(c) { const s = await DB.get(R(c)); return s.val(); },
    aoSair(c) { DB.onDisconnect(R(c)).remove(); },
    aoSairCancelar(c) { return DB.onDisconnect(R(c)).cancel(); },
    agora: () => Date.now() + desvio,
  };
}

let _local = null;
export function local() { return _local || (_local = conectarLocal()); }
let _fb = null;
export async function online() {
  const cfg = (window.QEP_CONFIG || {}).firebase;
  if (!cfg || !cfg.databaseURL) throw new Error("O jogo online ainda não foi ligado (falta o Realtime Database no Firebase).");
  if (new URLSearchParams(location.search).has("local")) return local();
  return _fb || (_fb = conectarFirebase(cfg).catch(e => { _fb = null; throw e; }));
}
