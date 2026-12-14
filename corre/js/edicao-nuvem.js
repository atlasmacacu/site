// ===== Armazenamento do editor (Firebase: login Google + Firestore) =====
// Coleções (as regras de segurança estão em firestore.rules):
//   edicao_acl/equipe            quem pode editar / publicar (só os donos alteram)
//   edicao_rascunho/{jogo}       o rascunho compartilhado (um só por jogo; salvo automaticamente)
//   edicao_versoes/{jogo}~{ms}   histórico (no máximo 40 versões por jogo; as mais antigas são apagadas)
//   edicao_publicado/{jogo}      o que o jogo baixa (leitura pública)
//   edicao_assets/{hash}         imagens, texturas e modelos 3D enviados (leitura pública)
// Documentos grandes são divididos em partes "{id}~1", "{id}~2"... (limite de 1 MB por documento do Firestore).
const VER = "10.12.2";
export const DONOS = ["joaogaspar1409@gmail.com", "atlasmacacu@gmail.com"];
// só esta conta aprova o que vai para o jogo (os demais com permissão de publicar enviam pedidos)
export const APROVADOR = "atlasmacacu@gmail.com";
const MAX_VERSOES = 40, LIM_TEXTO = 700000, LIM_PARTE = 900000;
const E = () => window.EDICAO;
const agora = () => Date.now();
async function sha(bytes) { const h = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)); return [...h.slice(0, 12)].map(b => b.toString(16).padStart(2, "0")).join(""); }

export async function iniciar(jogo) { return E().local() ? local(jogo) : nuvem(jogo); }

/* ---------------------------------------------------------------- Firebase */
async function nuvem(jogo) {
  const cfg = (window.JOGO_CONFIG || {}).firebase; if (!cfg) throw new Error("Firebase não configurado em js/config.js");
  const A = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-app.js`);
  const AU = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-auth.js`);
  const FS = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-firestore.js`);
  const app = A.getApps().find(a => a.name === "editor") || A.initializeApp(cfg, "editor");
  const auth = AU.getAuth(app), db = FS.getFirestore(app);
  try { await AU.setPersistence(auth, AU.browserLocalPersistence); } catch {}
  const ref = (c, id) => FS.doc(db, c, id);
  const sessao = Math.random().toString(36).slice(2);

  async function escrever(col, id, meta, conteudo, binario = false) {
    // conteudo: texto (JSON) ou Uint8Array
    let docs;
    if (!binario && new TextEncoder().encode(conteudo).length < LIM_TEXTO) docs = [{ ...meta, s: conteudo, n: 1 }];
    else {
      let bytes = binario ? conteudo : new TextEncoder().encode(conteudo), z = false;
      if (!binario || meta.comprimir) { const g = await E().gz(bytes); if (g.length < bytes.length) { bytes = g; z = true; } }
      const n = Math.max(1, Math.ceil(bytes.length / LIM_PARTE)); docs = [];
      for (let k = 0; k < n; k++) { const b = FS.Bytes.fromUint8Array(bytes.slice(k * LIM_PARTE, (k + 1) * LIM_PARTE)); docs.push(k ? { b } : { ...meta, b, z, n }); }
      delete docs[0].comprimir;
    }
    let antes = 0; try { const s = await FS.getDoc(ref(col, id)); if (s.exists()) antes = s.data().n || 1; } catch {}
    for (let k = docs.length - 1; k >= 0; k--) await FS.setDoc(ref(col, k ? `${id}~${k}` : id), docs[k]);   // partes antes do principal
    for (let k = docs.length; k < antes; k++) try { await FS.deleteDoc(ref(col, `${id}~${k}`)); } catch {}
  }
  async function ler(col, id) {
    const s = await FS.getDoc(ref(col, id)); if (!s.exists()) return null;
    const d = s.data(), bruto = { ...d }; if (d.b) bruto.b = d.b.toUint8Array();
    const conteudo = await E().lerPartes(col, id, bruto, async (c, i) => { const p = await FS.getDoc(ref(c, i)); return { b: p.data().b.toUint8Array() }; });
    return { meta: d, conteudo };
  }
  async function apagar(col, id) {
    let n = 1; try { const s = await FS.getDoc(ref(col, id)); if (s.exists()) n = s.data().n || 1; } catch {}
    for (let k = 1; k < n; k++) try { await FS.deleteDoc(ref(col, `${id}~${k}`)); } catch {}
    await FS.deleteDoc(ref(col, id));
  }
  const quem = () => auth.currentUser ? (auth.currentUser.displayName || auth.currentUser.email) : "?";

  const b = {
    tipo: "nuvem", sessao,
    get usuario() { const u = auth.currentUser; return u ? { email: (u.email || "").toLowerCase(), nome: u.displayName || u.email, foto: u.photoURL } : null; },
    aoMudarLogin: cb => AU.onAuthStateChanged(auth, () => cb(b.usuario)),
    async entrar() {
      const p = new AU.GoogleAuthProvider(); p.setCustomParameters({ prompt: "select_account" });
      try { await AU.signInWithPopup(auth, p); }
      catch (e) { if (/popup-blocked|operation-not-supported|popup-closed-by-browser/.test(e.code || "")) await AU.signInWithRedirect(auth, p); else throw e; }
    },
    sair: () => AU.signOut(auth),
    async papel() {
      const u = b.usuario; if (!u) return null; if (DONOS.includes(u.email)) return "dono";
      try { const s = await FS.getDoc(ref("edicao_acl", "equipe")); const p = s.exists() ? (s.data().papeis || {})[u.email] : null; return p === "publicar" || p === "editar" ? p : null; }
      catch { return null; }
    },
    async lerEquipe() { const s = await FS.getDoc(ref("edicao_acl", "equipe")); return s.exists() ? (s.data().papeis || {}) : {}; },
    salvarEquipe: papeis => FS.setDoc(ref("edicao_acl", "equipe"), { papeis, quando: agora(), autor: quem() }),

    async lerRascunho() { const r = await ler("edicao_rascunho", jogo); return r ? { E: JSON.parse(r.conteudo), ...r.meta } : null; },
    salvarRascunho: Ed => escrever("edicao_rascunho", jogo, { quando: agora(), autor: quem(), sessao }, JSON.stringify(Ed)),
    ouvirRascunho: cb => FS.onSnapshot(ref("edicao_rascunho", jogo), s => { if (s.exists()) { const d = s.data(); cb({ quando: d.quando, autor: d.autor, sessao: d.sessao }); } }, () => {}),

    async salvarVersao(Ed, nota, publicada = false, pedido = "") {
      const q = agora(), id = `${jogo}~${q}`, txt = JSON.stringify(Ed);
      await escrever("edicao_versoes", id, { jogo, quando: q, autor: quem(), nota: String(nota || "").slice(0, 200), publicada, pedido, tam: txt.length }, txt);
      b.podar().catch(e => console.warn("poda", e)); return id;
    },
    async listarVersoes() {
      const s = await FS.getDocs(FS.query(FS.collection(db, "edicao_versoes"), FS.where("jogo", "==", jogo)));
      return s.docs.map(d => ({ id: d.id, ...d.data(), s: undefined, b: undefined })).sort((a, c) => c.quando - a.quando);
    },
    async lerVersao(id) { const r = await ler("edicao_versoes", id); return r ? JSON.parse(r.conteudo) : null; },
    apagarVersao: id => apagar("edicao_versoes", id),
    async podar() {
      const pub = await b.infoPublicado(), l = await b.listarVersoes(), manter = new Set(pub ? [pub.versao] : []);
      const velhas = l.filter(v => !manter.has(v.id) && v.pedido !== "pendente").slice(MAX_VERSOES);
      for (const v of velhas) await apagar("edicao_versoes", v.id);
      return velhas.length;
    },

    aprovador: () => b.usuario && b.usuario.email === APROVADOR,
    // pedido de publicação: fica no histórico como "pendente" até a conta aprovadora aprovar
    pedirPublicacao: (Ed, nota) => b.salvarVersao(Ed, nota || "Pedido de publicação", false, "pendente"),
    async aprovar(id) {
      if (!b.aprovador()) throw new Error("Só " + APROVADOR + " aprova publicações.");
      const Ed = await b.lerVersao(id); if (!Ed) throw new Error("versão não encontrada"); const txt = JSON.stringify(Ed);
      await escrever("edicao_publicado", jogo, { quando: agora(), autor: quem(), versao: id, tam: txt.length }, txt);
      await FS.updateDoc(ref("edicao_versoes", id), { publicada: true, pedido: "aprovado", aprovadoPor: quem(), aprovadoEm: agora() });
      return id;
    },
    async recusar(id, motivo) { await FS.updateDoc(ref("edicao_versoes", id), { pedido: "recusado", motivo: String(motivo || "").slice(0, 200) }); },
    async publicar(Ed, nota) {   // atalho da conta aprovadora: salva a versão e publica de uma vez
      const id = await b.salvarVersao(Ed, nota || "Publicação", false, "pendente"); return b.aprovar(id);
    },
    async infoPublicado() { const s = await FS.getDoc(ref("edicao_publicado", jogo)); if (!s.exists()) return null; const d = s.data(); return { quando: d.quando, autor: d.autor, versao: d.versao, tam: d.tam }; },
    async lerPublicado() { const r = await ler("edicao_publicado", jogo); return r ? JSON.parse(r.conteudo) : null; },
    despublicar: () => apagar("edicao_publicado", jogo),

    async enviarAsset(blob, nome) {
      const bytes = new Uint8Array(await blob.arrayBuffer()), id = await sha(bytes);
      const s = await FS.getDoc(ref("edicao_assets", id)); if (s.exists()) return id;
      const img = /^image\//.test(blob.type);
      await escrever("edicao_assets", id, { jogo, nome: String(nome).slice(0, 120), tipo: blob.type || "application/octet-stream", tam: bytes.length, quando: agora(), autor: quem(), comprimir: !img }, bytes, true);
      return id;
    },
    async lerAsset(id) { const r = await ler("edicao_assets", id); if (!r) throw new Error("arquivo não encontrado"); return new Blob([r.conteudo], { type: r.meta.tipo }); },
    async listarAssets() { const s = await FS.getDocs(FS.query(FS.collection(db, "edicao_assets"), FS.where("jogo", "==", jogo))); return s.docs.map(d => ({ id: d.id, nome: d.data().nome, tipo: d.data().tipo, tam: d.data().tam, quando: d.data().quando })); },
    apagarAsset: id => apagar("edicao_assets", id)
  };
  window.EDICAO_NUVEM_ASSET = id => b.lerAsset(id);
  return b;
}

/* ---------------------------------------------------------------- modo local (só para testes em localhost?local) */
function local(jogo) {
  const L = k => { try { return JSON.parse(localStorage.getItem("EDLOCAL_" + k) || "null"); } catch { return null; } };
  const S = (k, v) => v == null ? localStorage.removeItem("EDLOCAL_" + k) : localStorage.setItem("EDLOCAL_" + k, JSON.stringify(v));
  const u = { email: "teste@local", nome: "Teste local", foto: "" }; let logado = !!L("logado");
  const ouvintes = [];
  const b = {
    tipo: "local", sessao: "s" + Math.random().toString(36).slice(2),
    get usuario() { return logado ? u : null; },
    aoMudarLogin(cb) { ouvintes.push(cb); setTimeout(() => cb(b.usuario)); },
    async entrar() { logado = true; S("logado", 1); ouvintes.forEach(f => f(u)); },
    async sair() { logado = false; S("logado", null); ouvintes.forEach(f => f(null)); },
    async papel() { return logado ? (L("papel") || "dono") : null; },
    async lerEquipe() { return L("equipe") || {}; },
    async salvarEquipe(p) { S("equipe", p); },
    async lerRascunho() { return L("ras_" + jogo); },
    async salvarRascunho(Ed) { S("ras_" + jogo, { E: Ed, quando: agora(), autor: u.nome, sessao: b.sessao }); },
    ouvirRascunho() { return () => {}; },
    async salvarVersao(Ed, nota, publicada = false, pedido = "") { const l = L("ver_" + jogo) || [], q = agora(), id = `${jogo}~${q}`; l.unshift({ id, quando: q, autor: u.nome, nota, publicada, pedido, tam: JSON.stringify(Ed).length, E: Ed }); S("ver_" + jogo, l.slice(0, MAX_VERSOES)); return id; },
    async listarVersoes() { return (L("ver_" + jogo) || []).map(v => ({ ...v, E: undefined })); },
    async lerVersao(id) { return ((L("ver_" + jogo) || []).find(v => v.id === id) || {}).E || null; },
    async apagarVersao(id) { S("ver_" + jogo, (L("ver_" + jogo) || []).filter(v => v.id !== id)); },
    async podar() { return 0; },
    aprovador: () => logado && (L("aprovador") ?? true),
    pedirPublicacao: (Ed, nota) => b.salvarVersao(Ed, nota || "Pedido de publicação", false, "pendente"),
    async aprovar(id) { const l = L("ver_" + jogo) || [], v = l.find(x => x.id === id); if (!v) throw new Error("versão não encontrada"); v.publicada = true; v.pedido = "aprovado"; S("ver_" + jogo, l); S("pub_" + jogo, v.E); S("pubinfo_" + jogo, { quando: agora(), autor: u.nome, versao: id, tam: JSON.stringify(v.E).length }); return id; },
    async recusar(id, motivo) { const l = L("ver_" + jogo) || [], v = l.find(x => x.id === id); if (v) { v.pedido = "recusado"; v.motivo = motivo; S("ver_" + jogo, l); } },
    async publicar(Ed, nota) { const id = await b.salvarVersao(Ed, nota || "Publicação", false, "pendente"); return b.aprovar(id); },
    async infoPublicado() { return L("pubinfo_" + jogo); },
    async lerPublicado() { return L("pub_" + jogo); },
    async despublicar() { S("pub_" + jogo, null); S("pubinfo_" + jogo, null); },
    async enviarAsset(blob, nome) {
      const bytes = new Uint8Array(await blob.arrayBuffer()), id = await sha(bytes);
      const url = await new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(blob); });
      S("asset_" + id, { url, nome, tipo: blob.type, tam: bytes.length, quando: agora() }); const l = L("assets_" + jogo) || []; if (!l.includes(id)) l.push(id); S("assets_" + jogo, l); return id;
    },
    async lerAsset(id) { const g = L("asset_" + id); return (await fetch(g.url)).blob(); },
    async listarAssets() { return (L("assets_" + jogo) || []).map(id => { const g = L("asset_" + id) || {}; return { id, nome: g.nome, tipo: g.tipo, tam: g.tam, quando: g.quando }; }); },
    async apagarAsset(id) { S("asset_" + id, null); S("assets_" + jogo, (L("assets_" + jogo) || []).filter(x => x !== id)); }
  };
  return b;
}
