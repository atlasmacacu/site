/* Sala de treino · Programando com o Atlas
   Um banco de dados em tempo real "de mentira", para aprender sem internet e sem conta.
   Usa os mesmos nomes do Firebase Realtime Database (ref, set, push, update, remove, get, onValue, onDisconnect),
   para que trocar pelo Firebase de verdade, no fim da Unidade 11, seja fácil.
   Funciona entre vários "clientes" na mesma página e entre abas do mesmo navegador.
   Os dados ficam guardados neste navegador; a "internet" tem um atraso de mentira de 120 ms. */
(function () {
  "use strict";
  const ATRASO = 120;
  const lojas = {}, dbs = [], regrasDe = {};
  let canal = null; try { canal = new BroadcastChannel("sala-treino-atlas"); } catch (e) {}
  const chave = n => "sala-treino:" + n;
  const partes = c => String(c || "").split("/").filter(Boolean);
  const copia = v => v == null ? null : JSON.parse(JSON.stringify(v));
  function ler(n) { if (!(n in lojas)) { try { lojas[n] = JSON.parse(localStorage.getItem(chave(n)) || "null"); } catch (e) { lojas[n] = null; } } return lojas[n]; }
  function guardar(n, arv) { lojas[n] = arv; try { if (arv == null) localStorage.removeItem(chave(n)); else localStorage.setItem(chave(n), JSON.stringify(arv)); } catch (e) {} }
  function pegar(arv, c) { let x = arv; for (const p of partes(c)) { if (x == null || typeof x !== "object") return null; x = x[p]; } return x === undefined ? null : x; }
  function vazio(o) { return o && typeof o === "object" && !Array.isArray(o) && Object.keys(o).length === 0; }
  function colocar(arv, c, v) {
    const ps = partes(c); v = copia(v);
    if (!ps.length) return vazio(v) ? null : v;
    const raiz = (arv && typeof arv === "object") ? copia(arv) : {};
    const trilha = [raiz]; let x = raiz;
    for (let i = 0; i < ps.length - 1; i++) { if (x[ps[i]] == null || typeof x[ps[i]] !== "object") x[ps[i]] = {}; x = x[ps[i]]; trilha.push(x); }
    if (v == null || vazio(v)) delete x[ps[ps.length - 1]]; else x[ps[ps.length - 1]] = v;
    for (let i = trilha.length - 1; i > 0; i--) if (vazio(trilha[i])) delete trilha[i - 1][ps[i - 1]];
    return vazio(raiz) ? null : raiz;
  }
  function foto(caminho, v) {
    const ps = partes(caminho);
    return {
      key: ps.length ? ps[ps.length - 1] : null,
      val: () => copia(v),
      exists: () => v != null,
      forEach: cb => { if (v && typeof v === "object") Object.keys(v).sort().forEach(k => cb(foto(caminho + "/" + k, v[k]))); },
      child: sub => foto(caminho + "/" + sub, pegar(v, sub))
    };
  }
  function avisar(n) {
    setTimeout(() => {
      const arv = ler(n);
      dbs.filter(d => d.sala === n && !d.fora).forEach(d => d.subs.slice().forEach(s => {
        const v = pegar(arv, s.caminho), j = JSON.stringify(v);
        if (j !== s.ult) { s.ult = j; try { s.cb(foto(s.caminho, v)); } catch (e) { setTimeout(() => { throw e; }); } }
      }));
    }, ATRASO);
  }
  function casa(padrao, caminho) {
    const a = partes(padrao), b = partes(caminho); if (a.length !== b.length) return null;
    const p = {}; for (let i = 0; i < a.length; i++) { if (a[i].startsWith("$")) p[a[i].slice(1)] = b[i]; else if (a[i] !== b[i]) return null; } return p;
  }
  function conferir(db, caminho, novo) {
    const R = regrasDe[db.sala]; if (!R) return;
    const arv = ler(db.sala);
    for (const padrao of Object.keys(R)) {
      const p = casa(padrao, caminho);
      if (p && !R[padrao](copia(novo), copia(pegar(arv, caminho)), db.quem, p)) throw new Error("PERMISSION_DENIED: a regra de " + padrao + " não deixou gravar.");
    }
  }
  function escrever(db, mudancas) { // mudancas: [[caminho, valor]]
    if (db.fora) return Promise.reject(new Error("Este cliente saiu da sala."));
    try { mudancas.forEach(([c, v]) => conferir(db, c, v)); } catch (e) { return Promise.reject(e); }
    let arv = ler(db.sala); mudancas.forEach(([c, v]) => { arv = colocar(arv, c, v); });
    guardar(db.sala, arv);
    if (canal) try { canal.postMessage({ sala: db.sala, arv }); } catch (e) {}
    avisar(db.sala);
    return new Promise(r => setTimeout(r, ATRASO));
  }
  if (canal) canal.onmessage = e => { const m = e.data || {}; if (!m.sala) return; lojas[m.sala] = m.arv; avisar(m.sala); };
  let seq = 0;
  const novaChave = () => "k" + Date.now().toString(36) + (seq++).toString(36).padStart(3, "0");

  const Sala = {
    banco(nomeSala = "treino", opc = {}) {
      const db = { sala: String(nomeSala), quem: opc.quem || ("cliente" + (dbs.length + 1)), subs: [], aoSair: [], fora: false };
      dbs.push(db); return db;
    },
    ref(db, caminho = "") { const ps = partes(caminho); return { db, caminho: ps.join("/"), key: ps.length ? ps[ps.length - 1] : null }; },
    child(r, sub) { return Sala.ref(r.db, r.caminho + "/" + sub); },
    set(r, valor) { return escrever(r.db, [[r.caminho, valor]]); },
    push(r, valor) { const nova = Sala.child(r, novaChave()); const p = valor === undefined ? Promise.resolve() : Sala.set(nova, valor); nova.then = (a, b) => p.then(a, b); nova.catch = b => p.catch(b); return nova; },
    update(r, obj) { return escrever(r.db, Object.keys(obj || {}).map(k => [r.caminho + "/" + k, obj[k]])); },
    remove(r) { return Sala.set(r, null); },
    get(r) { return new Promise(ok => setTimeout(() => ok(foto(r.caminho, pegar(ler(r.db.sala), r.caminho))), ATRASO)); },
    onValue(r, cb) {
      const s = { caminho: r.caminho, cb, ult: undefined }; r.db.subs.push(s);
      setTimeout(() => { if (!r.db.subs.includes(s)) return; const v = pegar(ler(r.db.sala), r.caminho); s.ult = JSON.stringify(v); cb(foto(r.caminho, v)); }, ATRASO);
      return () => { const k = r.db.subs.indexOf(s); if (k >= 0) r.db.subs.splice(k, 1); };
    },
    onDisconnect(r) { return { remove: () => { r.db.aoSair.push([r.caminho, null]); return Promise.resolve(); }, set: v => { r.db.aoSair.push([r.caminho, v]); return Promise.resolve(); } }; },
    sair(db) { if (db.fora) return Promise.resolve(); const m = db.aoSair.slice(); db.aoSair = []; const p = m.length ? escrever(db, m) : Promise.resolve(); db.fora = true; db.subs = []; return p; },
    regras(nomeSala, mapa) { regrasDe[String(nomeSala)] = mapa || null; },
    limpar(nomeSala = "treino") { guardar(String(nomeSala), null); if (canal) try { canal.postMessage({ sala: String(nomeSala), arv: null }); } catch (e) {} avisar(String(nomeSala)); },
    agora: () => Date.now(),
    ATRASO
  };
  addEventListener("pagehide", () => dbs.forEach(d => { if (d.aoSair.length && !d.fora) { let arv = ler(d.sala); d.aoSair.forEach(([c, v]) => { arv = colocar(arv, c, v); }); guardar(d.sala, arv); if (canal) try { canal.postMessage({ sala: d.sala, arv }); } catch (e) {} } }));
  window.Sala = Sala;
  /* atalhos com os mesmos nomes do Firebase */
  Object.assign(window, { ref: Sala.ref, child: Sala.child, set: Sala.set, push: Sala.push, update: Sala.update, remove: Sala.remove, get: Sala.get, onValue: Sala.onValue, onDisconnect: Sala.onDisconnect });
})();
