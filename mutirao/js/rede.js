// ===== MUTIRÃO MACACU · REDE =====
// "local": um mundo só neste aparelho (guardado no navegador). Abas abertas no mesmo navegador também
//          se enxergam (BroadcastChannel), o que permite testar o mutirão sem internet.
// "firebase": Realtime Database do Atlas Macacu (salas por código). Exige entrar em "Quem está jogando?".
// Caminhos: mm/salas/<COD>/{info, jog/<k>, pos/<k>, b/<bloco>, t/<vértice>, a/<árvore>, p/<planta>, bau/<k>, f/<fogo>, e/<k>}
const VER = "10.12.2";
const partes = c => c.split("/").filter(Boolean);
const clone = v => v == null ? null : JSON.parse(JSON.stringify(v));
function chave(uid) {
  let s = null; try { s = sessionStorage.getItem("mm_aparelho"); } catch {}
  if (!s) { s = Math.random().toString(36).slice(2, 7); try { sessionStorage.setItem("mm_aparelho", s); } catch {} }
  return `${uid}_${s}`;
}

function conectarLocal() {
  let T = {}; try { T = JSON.parse(localStorage.getItem("mm_local_v2") || "{}"); } catch { T = {}; }
  const vals = new Set(), filhos = new Set(), saida = new Set();
  let bc = null; try { bc = new BroadcastChannel("mm_local_v1"); } catch {}
  let u0 = null; try { u0 = localStorage.getItem("mm_uid"); if (!u0) { u0 = Math.random().toString(36).slice(2, 8); localStorage.setItem("mm_uid", u0); } } catch { u0 = Math.random().toString(36).slice(2, 8); }
  const uid = "local" + u0;
  const ler = c => { let n = T; for (const p of partes(c)) { if (n == null || typeof n !== "object") return null; n = n[p]; } return n === undefined ? null : n; };
  let tGuardar = 0;
  function guardar() { if (tGuardar) return; tGuardar = setTimeout(() => { tGuardar = 0; try { const c = clone(T); if (c.mm && c.mm.salas) for (const s in c.mm.salas) { delete c.mm.salas[s].pos; delete c.mm.salas[s].e; } localStorage.setItem("mm_local_v2", JSON.stringify(c)); } catch (e) { console.warn("guardar mundo", e); } }, 1500); }
  function escrever(c, v) {
    const ps = partes(c); let n = T;
    for (let i = 0; i < ps.length - 1; i++) { if (n[ps[i]] == null || typeof n[ps[i]] !== "object") n[ps[i]] = {}; n = n[ps[i]]; }
    const u = ps[ps.length - 1], antes = n[u];
    if (v == null) delete n[u]; else n[u] = clone(v);
    return antes;
  }
  function avisar(c, antes) {
    for (const o of vals) if (c === o.c || c.startsWith(o.c + "/") || o.c.startsWith(c + "/")) o.cb(clone(ler(o.c)));
    for (const f of filhos) {
      if (c.startsWith(f.c + "/")) { const k = partes(c.slice(f.c.length))[0]; f.cb(k, clone(ler(f.c + "/" + k))); }
      else if (f.c === c || f.c.startsWith(c + "/")) { // substituiu o nó inteiro
        const novo = ler(f.c) || {}, velho = (c === f.c ? antes : null) || {};
        for (const k in velho) if (!(k in novo)) f.cb(k, null);
        for (const k in novo) f.cb(k, clone(novo[k]));
      }
    }
  }
  function aplicar(op, remoto) {
    if (op.t === "set") { const a = escrever(op.c, op.v); avisar(op.c, a); }
    else if (op.t === "upd") for (const k in op.v) { const a = escrever(op.c + "/" + k, op.v[k]); avisar(op.c + "/" + k, a); }
    if (!remoto) { bc && bc.postMessage(op); guardar(); }
  }
  if (bc) bc.onmessage = e => { const m = e.data; if (m && m.t) aplicar(m, true); };
  addEventListener("pagehide", () => { for (const c of saida) aplicar({ t: "set", c, v: null }); });
  return {
    tipo: "local", uid, k: chave(uid),
    sub(c, cb) { const o = { c, cb }; vals.add(o); setTimeout(() => vals.has(o) && cb(clone(ler(c))), 0); return () => vals.delete(o); },
    filhos(c, cb) { const f = { c, cb }; filhos.add(f); setTimeout(() => { const v = ler(c); if (v) for (const k in v) cb(k, clone(v[k])); }, 0); return () => filhos.delete(f); },
    async set(c, v) { aplicar({ t: "set", c, v }); },
    async update(c, v) { aplicar({ t: "upd", c, v }); },
    async remove(c) { aplicar({ t: "set", c, v: null }); },
    async ler(c) { return clone(ler(c)); },
    aoSair(c) { saida.add(c); },
    agora: () => Date.now(),
  };
}

async function conectarFirebase(cfg) {
  const app = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-app.js`);
  const AU = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-auth.js`);
  const DB = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-database.js`);
  const a = app.getApps().length ? app.getApp() : app.initializeApp(cfg);
  const auth = AU.getAuth(a), db = DB.getDatabase(a, cfg.databaseURL);
  for (let i = 0; i < 25 && !window.AtlasConta; i++) await new Promise(r => setTimeout(r, 200));
  const u = await new Promise((res, rej) => {
    const un = AU.onAuthStateChanged(auth, us => { un(); us ? res(us) : rej(new Error("Para jogar online, entre com sua conta em “Quem está jogando?”.")); });
  });
  let desvio = 0; DB.onValue(DB.ref(db, ".info/serverTimeOffset"), s => { desvio = s.val() || 0; });
  const R = c => DB.ref(db, c);
  return {
    tipo: "firebase", uid: u.uid, k: chave(u.uid),
    sub(c, cb) { return DB.onValue(R(c), s => cb(s.val()), e => console.warn("sub", c, e)); },
    filhos(c, cb) {
      const r = R(c), a1 = DB.onChildAdded(r, s => cb(s.key, s.val())), a2 = DB.onChildChanged(r, s => cb(s.key, s.val())), a3 = DB.onChildRemoved(r, s => cb(s.key, null));
      return () => { a1(); a2(); a3(); };
    },
    set: (c, v) => DB.set(R(c), v), update: (c, v) => DB.update(R(c), v), remove: c => DB.remove(R(c)),
    async ler(c) { return (await DB.get(R(c))).val(); },
    aoSair(c) { DB.onDisconnect(R(c)).remove(); },
    agora: () => Date.now() + desvio,
  };
}

let _l = null, _f = null;
export const local = () => _l || (_l = conectarLocal());
export async function online() {
  const cfg = (window.MM_CONFIG || {}).firebase;
  if (new URLSearchParams(location.search).has("local") || window.MM_PREVIA) return local();
  if (!cfg || !cfg.databaseURL) throw new Error("O jogo online ainda não está ligado.");
  return _f || (_f = conectarFirebase(cfg).catch(e => { _f = null; throw e; }));
}
