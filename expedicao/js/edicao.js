// ===== EDIÇÃO PUBLICADA (Atlas Macacu) =====
// O editor (editor.html) guarda as mudanças como um "pacote de edição" pequeno, separado dos arquivos do jogo.
// Ao abrir, o jogo baixa só o pacote PUBLICADO (rascunhos e histórico nunca chegam aos jogadores) e aplica
// por cima dos dados originais. Se a internet falhar, usa a última cópia guardada no aparelho ou joga sem edições.
(function () {
  const DEL = { $del: 1 };
  const ehObj = v => v && typeof v === "object" && !Array.isArray(v);
  const clone = v => v === undefined ? undefined : JSON.parse(JSON.stringify(v));
  const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  // ---------- diferença entre dois objetos JSON (lista de [caminho, valor]) ----------
  function diferenca(a, b, caminho = [], out = []) {
    if (igual(a, b)) return out;
    if (ehObj(a) && ehObj(b)) {
      for (const k of Object.keys(a)) if (!(k in b)) out.push([[...caminho, k], DEL]);
      for (const k of Object.keys(b)) diferenca(a[k], b[k], [...caminho, k], out);
      return out;
    }
    if (Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.length && (ehObj(a[0]) || Array.isArray(a[0]))) {
      for (let i = 0; i < b.length; i++) diferenca(a[i], b[i], [...caminho, i], out);
      return out;
    }
    out.push([caminho, clone(b)]); return out;
  }
  function aplicarOps(alvo, ops) {
    for (const [cam, v] of ops || []) {
      if (!cam.length) continue; let o = alvo;
      for (let i = 0; i < cam.length - 1; i++) { if (o[cam[i]] == null || typeof o[cam[i]] !== "object") o[cam[i]] = typeof cam[i + 1] === "number" ? [] : {}; o = o[cam[i]]; }
      const k = cam[cam.length - 1];
      if (v && v.$del) { if (Array.isArray(o)) o.splice(k, 1); else delete o[k]; } else o[k] = clone(v);
    }
    return alvo;
  }

  // ---------- chaves estáveis para casas, árvores e ruas ----------
  const chavePonto = e => `${(+e[0]).toFixed(2)},${(+e[1]).toFixed(2)}`;
  function chaveTexto(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36) + "." + s.length.toString(36); }
  const chaveRua = r => chaveTexto(JSON.stringify(r));
  function difLista(base, atual, chave) {
    const kb = new Map(), ka = new Set(); for (const e of base) { const k = chave(e); kb.set(k, (kb.get(k) || 0) + 1); }
    const restantes = new Map(kb), add = [];
    for (const e of atual) { const k = chave(e); const n = restantes.get(k) || 0; if (n > 0 && base.some(b => chave(b) === k && igual(b, e))) restantes.set(k, n - 1); else add.push(clone(e)); ka.add(k); }
    const rem = [...restantes].filter(([, n]) => n > 0).map(([k]) => k);
    return rem.length || add.length ? { rem, add } : null;
  }
  function difListaRapida(base, atual, chave) {
    // para listas grandes (árvores): compara por chave+conteúdo em mapas
    const mb = new Map(); for (const e of base) { const k = chave(e) + "|" + JSON.stringify(e); mb.set(k, (mb.get(k) || 0) + 1); }
    const add = [];
    for (const e of atual) { const k = chave(e) + "|" + JSON.stringify(e); const n = mb.get(k) || 0; if (n > 0) mb.set(k, n - 1); else add.push(clone(e)); }
    const rem = []; for (const [k, n] of mb) for (let i = 0; i < n; i++) rem.push(k.split("|")[0]);
    return rem.length || add.length ? { rem, add } : null;
  }
  function aplicarLista(lista, d, chave) {
    if (!d) return lista; const rem = new Map(); for (const k of d.rem || []) rem.set(k, (rem.get(k) || 0) + 1);
    const out = []; for (const e of lista) { const k = chave(e), n = rem.get(k) || 0; if (n > 0) rem.set(k, n - 1); else out.push(e); }
    for (const e of d.add || []) out.push(clone(e)); lista.length = 0; lista.push(...out); return lista;
  }

  // ---------- aplicar o pacote ----------
  const FASES = { 1: "FASE", 2: "FASE2", 3: "FASE3", 4: "FASE4", 5: "FASE5" };
  const RAIZES = ["PERSONAGENS", "FASES", "FASES_EXTRAS", "AJUSTES", "QEP", "CORRE"];   // + Corre, Lontrilha!   // Travessia e Quem está poluindo?: o que o editor pode mudar
  function aplicarFases(E, onde = window) {
    if (!E) return;
    if (E.fases) for (const n in E.fases) { const F = onde[FASES[n]]; if (F) aplicarOps(F, E.fases[n]); }
    if (E.raiz) aplicarOps(onde, E.raiz.filter(op => RAIZES.includes(op[0][0]) && op[0].length > 1));
  }
  function aplicarDados(D, E) {
    if (!E) return D;
    if (E.casas) aplicarLista(D.casas, E.casas, chavePonto);
    if (E.arv) aplicarLista(D.arv, E.arv, chavePonto);
    if (E.ruas) aplicarLista(D.ruas, E.ruas, chaveRua);
    if (E.dados) aplicarOps(D, E.dados);
    return D;
  }
  function aplicarAgua(AGF, E) {
    const a = E && E.agua; if (!a) return;
    for (let i = 0; i + 1 < a.length; i += 2) if (a[i] >= 0 && a[i] < AGF.length) AGF[a[i]] = a[i + 1];
  }
  // cores do estilo em objetos THREE.Color (ou qualquer coisa com setHex)
  function aplicarCores(c, E) {
    const s = E && E.estilo; if (!s) return;
    const pp = (lista, hx) => { if (Array.isArray(hx)) hx.forEach((h, i) => lista[i] && h != null && lista[i].setHex(h)); };
    pp(c.corArv, s.arv); pp(c.corCasa, s.casa); pp(c.corTelha, s.telha); if (s.laje != null && c.corLaje) c.corLaje.setHex(s.laje);
  }

  // ---------- compressão ----------
  const temGz = typeof CompressionStream === "function" && typeof DecompressionStream === "function";
  async function gz(texto) { const s = new Blob([texto]).stream().pipeThrough(new CompressionStream("gzip")); return new Uint8Array(await new Response(s).arrayBuffer()); }
  async function ungz(bytes) { const s = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip")); return new Uint8Array(await new Response(s).arrayBuffer()); }
  const b64ParaBytes = b => { const s = atob(b), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; };

  // ---------- leitura pública (sem login) pela API REST do Firestore ----------
  const cfg = () => (window.JOGO_CONFIG || {}).firebase;
  const local = () => /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && new URLSearchParams(location.search).has("local");
  async function restDoc(col, id, ms = 6000) {
    const c = cfg(); if (!c) return null;
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), ms);
    try {
      const r = await fetch(`https://firestore.googleapis.com/v1/projects/${c.projectId}/databases/(default)/documents/${col}/${encodeURIComponent(id)}?key=${c.apiKey}`, { signal: ctl.signal, cache: "no-store" });
      if (r.status === 404) return { naoExiste: true };
      if (!r.ok) throw new Error("HTTP " + r.status);
      const j = await r.json(), f = j.fields || {}, o = {};
      for (const k in f) { const v = f[k]; o[k] = "stringValue" in v ? v.stringValue : "integerValue" in v ? +v.integerValue : "doubleValue" in v ? v.doubleValue : "booleanValue" in v ? v.booleanValue : "bytesValue" in v ? b64ParaBytes(v.bytesValue) : null; }
      return o;
    } finally { clearTimeout(t); }
  }
  // documento "em partes": s = texto puro; ou b = bytes (gzip se z) + n partes em {id}~{k}
  async function lerPartes(col, id, doc, lerParte) {
    if (doc.s != null) return doc.s;
    const partes = [doc.b]; for (let k = 1; k < (doc.n || 1); k++) partes.push((await lerParte(col, `${id}~${k}`)).b);
    let tot = 0; for (const p of partes) tot += p.length; const u = new Uint8Array(tot); let o = 0; for (const p of partes) { u.set(p, o); o += p.length; }
    const bytes = doc.z ? await ungz(u) : u; return doc.tipo ? bytes : new TextDecoder().decode(bytes);
  }

  async function carregarPublicado(jogo, ms = 3500) {
    const CH = "atlasmacacu_edicao_" + jogo;
    if (local()) { try { return JSON.parse(localStorage.getItem("EDLOCAL_pub_" + jogo) || "null"); } catch { return null; } }
    try {
      const d = await restDoc("edicao_publicado", jogo, ms);
      if (!d || d.naoExiste) { try { localStorage.removeItem(CH); } catch {} return null; }
      let guardado = null; try { guardado = JSON.parse(localStorage.getItem(CH) || "null"); } catch {}
      if (guardado && guardado.quando === d.quando) return guardado.E;
      const E = JSON.parse(await lerPartes("edicao_publicado", jogo, d, (c, i) => restDoc(c, i, ms)));
      try { localStorage.setItem(CH, JSON.stringify({ quando: d.quando, E })); } catch {}
      return E;
    } catch (e) {
      console.warn("Edição publicada indisponível; usando a cópia do aparelho.", e);
      try { const g = JSON.parse(localStorage.getItem(CH) || "null"); return g ? g.E : null; } catch { return null; }
    }
  }

  // ---------- arquivos enviados (imagens, texturas e modelos 3D) ----------
  const urls = new Map();
  async function asset(id) {
    const chaveCache = `https://assets.atlasmacacu.local/${id}`;
    let cache = null; try { cache = await caches.open("atlasmacacu-assets"); const r = await cache.match(chaveCache); if (r) return await r.blob(); } catch {}
    let blob;
    if (local()) { const g = JSON.parse(localStorage.getItem("EDLOCAL_asset_" + id) || "null"); if (!g) throw new Error("asset local ausente"); blob = await (await fetch(g.url)).blob(); }
    else if (window.EDICAO_NUVEM_ASSET) blob = await window.EDICAO_NUVEM_ASSET(id);
    else {
      const d = await restDoc("edicao_assets", id, 20000); if (!d || d.naoExiste) throw new Error("arquivo não encontrado: " + id);
      blob = new Blob([await lerPartes("edicao_assets", id, d, (c, i) => restDoc(c, i, 20000))], { type: d.tipo });
    }
    try { if (cache) await cache.put(chaveCache, new Response(blob)); } catch {}
    return blob;
  }
  async function urlAsset(id) { if (!urls.has(id)) urls.set(id, asset(id).then(b => URL.createObjectURL(b))); return urls.get(id); }
  // imagens das cartas: "asset:ID" vira o arquivo enviado pelo editor
  function img(el, src) {
    if (src && String(src).startsWith("asset:")) { el.removeAttribute("src"); urlAsset(String(src).slice(6)).then(u => { el.src = u; }).catch(e => console.warn(e)); }
    else el.src = src;
  }

  // ---------- tela do jogo (posição e tamanho do mini mapa, placar, botões...) ----------
  // hud = { celular: { id: cfg }, pc: { id: cfg } }; cfg = { h: "l"|"r"|"c", x (vw), v: "t"|"b", y (vh), s (escala), w (px), oc (oculto) }
  const CONSULTA_CEL = "(pointer:coarse), (max-width:820px)";
  const simulando = () => new URLSearchParams(location.search).has("toque");
  function regraHud(id, c) {
    if (!c) return "";
    const sel = `html body #${id}`;
    if (c.oc) return `${sel}{display:none!important}`;
    const s = Math.max(0.3, Math.min(3, +c.s || 1)), x = +c.x || 0, y = +c.y || 0;
    let r = "position:fixed!important;margin:0!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;max-width:none!important;max-height:none!important;min-width:0!important;";
    if (c.w) r += `width:${Math.round(c.w)}px!important;`;
    const ov = c.v === "b" ? "bottom" : "top";
    r += `${ov}:${y.toFixed(2)}vh!important;`;
    if (c.h === "c") r += `left:calc(50% + ${x.toFixed(2)}vw)!important;transform:translateX(-50%) scale(${s})!important;transform-origin:center ${ov}!important;`;
    else { const oh = c.h === "r" ? "right" : "left"; r += `${oh}:${x.toFixed(2)}vw!important;transform:scale(${s})!important;transform-origin:${oh} ${ov}!important;`; }
    return `${sel}{${r}}`;
  }
  function cssHud(hud, simCel = simulando()) {
    if (!hud) return "";
    const bloco = p => Object.entries((hud && hud[p]) || {}).map(([id, c]) => regraHud(id, c)).join("\n");
    if (simCel) return bloco("celular");   // prévia de celular no editor: vale o layout do celular
    return `@media ${CONSULTA_CEL}{\n${bloco("celular")}\n}\n@media (pointer:fine) and (min-width:821px){\n${bloco("pc")}\n}`;
  }
  function aplicarHud(hud, doc = document) {
    let st = doc.getElementById("edicao-hud"); if (!st) { st = doc.createElement("style"); st.id = "edicao-hud"; (doc.body || doc.head).appendChild(st); }
    st.textContent = cssHud(hud);
  }
  // ?toque=1: o editor abre a prévia "como celular" num computador (layout e controles de toque)
  function simularToque() {
    const prm = new URLSearchParams(location.search);
    if (prm.has("previa") || prm.has("hudedit")) {   // dentro do editor, a prévia nunca toma a tela inteira
      const nada = function () { return Promise.resolve(); };
      try { Element.prototype.requestFullscreen = nada; if (Element.prototype.webkitRequestFullscreen) Element.prototype.webkitRequestFullscreen = nada; } catch {}
    }
    if (!simulando() || window.__simToque) return; window.__simToque = true;
    const troca = q => String(q).replace(/\(\s*pointer\s*:\s*coarse\s*\)/g, "(min-width:0px)").replace(/\(\s*pointer\s*:\s*fine\s*\)/g, "(max-width:0px)")
      .replace(/\(\s*hover\s*:\s*none\s*\)/g, "(min-width:0px)").replace(/\(\s*hover\s*:\s*hover\s*\)/g, "(max-width:0px)").replace(/\(\s*any-pointer\s*:\s*coarse\s*\)/g, "(min-width:0px)");
    const mm = window.matchMedia.bind(window); window.matchMedia = q => mm(troca(q));
    document.documentElement.classList.add("sim-toque");
    for (const folha of [...document.styleSheets]) {
      let regras; try { regras = folha.cssRules; } catch { continue; }
      const novas = [];
      const visitar = lista => { for (const r of lista) { if (r.media && r.cssRules && /pointer|hover/.test(r.conditionText || r.media.mediaText)) { const nt = troca(r.conditionText || r.media.mediaText); if (nt !== (r.conditionText || r.media.mediaText)) novas.push(`@media ${nt}{${[...r.cssRules].map(x => x.cssText).join("\n")}}`); } } };
      visitar(regras);
      for (const n of novas) try { folha.insertRule(n, folha.cssRules.length); } catch (e) { console.warn("simular toque", e); }
    }
  }

  // ---------- preparar o jogo antes de carregar jogo.js ----------
  async function prepararJogo(jogo) {
    let E = null;
    // ?previa=1: o editor abriu o jogo para testar o rascunho (guardado só neste navegador)
    if (new URLSearchParams(location.search).has("previa")) { try { E = JSON.parse(localStorage.getItem("atlasmacacu_previa_" + jogo) || "null"); } catch {} }
    else try { E = await carregarPublicado(jogo); } catch {}
    window.EDICAO_ATUAL = E; try { aplicarFases(E); } catch (e) { console.warn("Falha ao aplicar edição nas fases", e); }
    try { aplicarHud((E && E.hud) || (window.AJUSTES && window.AJUSTES.telaHTML)); simularToque(); } catch (e) { console.warn("tela do jogo", e); }
    return E;
  }

  window.EDICAO = { DEL, clone, igual, diferenca, aplicarOps, chavePonto, chaveRua, chaveTexto, difLista, difListaRapida, aplicarLista,
    aplicarFases, aplicarDados, aplicarAgua, aplicarCores, gz, ungz, temGz, restDoc, lerPartes, carregarPublicado, prepararJogo, asset, urlAsset, img, local, FASES, RAIZES, cssHud, aplicarHud, simularToque, CONSULTA_CEL };
})();
