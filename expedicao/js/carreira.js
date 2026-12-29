/* Expedição Macacu — modo carreira
 *
 * Guarda os capítulos que cada jogador já concluiu, para ele voltar outro dia e seguir de onde parou.
 *  - Com a conta do Atlas (login): fica na conta do jogador (contas/{uid}/jogadores/{id}/expedicao/carreira)
 *    e aparece em qualquer aparelho. Também fica uma cópia neste aparelho.
 *  - Sem login: fica neste aparelho, no nome digitado no menu.
 *
 * Modos do menu:
 *   "carreira" — o jogo abre no próximo capítulo do jogador; os seguintes ficam travados até ele concluir.
 *   "livre"    — escolher qualquer capítulo que já está no ar.
 *
 * Um capítulo novo: crie js/faseN.js (window.FASEN), carregue-o no index.html antes deste arquivo e acrescente-o em CAPS.
 */
(function () {
  const CHAVE = "expedicao_carreira", MODO = "expedicao_modo", VER = "10.12.2";
  const CAPS = [
    { n: 1, nome: "O giro das águas", heroi: "hidrosfera", desc: "Hidrosfera: bacias hidrográficas, afluentes, nascentes e águas subterrâneas." },
    { n: 2, nome: "Os humores da Atmosfera", heroi: "atmosfera", desc: "Tempo e clima, chuvas, riscos e mudanças globais. Continua o mapa do capítulo 1." },
    { n: 3, nome: "A pele da Terra", heroi: "litosfera", desc: "Litosfera: rochas, tempo geológico, relevo, solos e geopatrimônio." },
    { n: 4, nome: "O calor que vem de dentro", heroi: "pirosfera", desc: "Pirosfera: magma, tempo geológico, queimadas e Mata Atlântica." },
    { n: 5, nome: "A teia da vida", heroi: "biosfera", desc: "Biosfera: biodiversidade, teia alimentar, unidades de conservação e a gente que vive com a mata." }
  ];
  const noAr = c => !c.embreve && !!window[c.n === 1 ? "FASE" : "FASE" + c.n];
  const limpa = nome => String(nome || "").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ");
  // jogador da conta do Atlas: o que está escolhido agora ou, logo ao abrir a página, o da sessão
  function contaAtual() {
    try { const j = window.AtlasConta && window.AtlasConta.jogador && window.AtlasConta.jogador(); if (j && j.uid && j.id) return { uid: j.uid, id: j.id }; } catch {}
    try { const s = JSON.parse(sessionStorage.getItem("atlas_jogador") || "null"); if (s && s.uid && s.id) return { uid: s.uid, id: s.id }; } catch {}
    return null;
  }
  const chaveDe = nome => { const c = contaAtual(); return c ? "conta:" + c.uid + ":" + c.id : limpa(nome); };
  function ler() { try { const d = JSON.parse(localStorage.getItem(CHAVE) || "{}"); return d && typeof d === "object" && d.jogadores ? d : { jogadores: {} }; } catch { return { jogadores: {} }; } }
  function gravar(d) { try { localStorage.setItem(CHAVE, JSON.stringify(d)); } catch {} }
  function nomeSalvo() { try { const j = JSON.parse(localStorage.getItem("atlasmacacu_jogador") || "null"); return (j && j.nome) || ""; } catch { return ""; } }
  function feitos(nome) { const k = chaveDe(nome); const j = k && ler().jogadores[k]; return (j && j.feitos) || {}; }
  function disponiveis() { return CAPS.filter(noAr).map(c => c.n); }
  function proximo(nome) { const f = feitos(nome); return disponiveis().find(n => !f[n]) || null; }
  function liberado(nome, n) { if (!disponiveis().includes(n)) return false; return !!feitos(nome)[n] || n === proximo(nome); }
  function juntar(a, b) {   // junta dois registros de capítulos feitos, ficando com o melhor de cada
    const o = Object.assign({}, b || {}, a || {});
    for (const n of Object.keys(b || {})) if (a && a[n]) o[n] = Object.assign({}, b[n], a[n], { pontos: Math.max(+a[n].pontos || 0, +b[n].pontos || 0), cartas: Math.max(+a[n].cartas || 0, +b[n].cartas || 0), carreira: !!(a[n].carreira || b[n].carreira) });
    return o;
  }

  /* ---------- nuvem (conta do Atlas) ---------- */
  async function fs() {
    try { const app = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-app.js`); if (!app.getApps().length) return null; const f = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-firestore.js`); return { f, db: f.getFirestore(app.getApp()) }; } catch { return null; }
  }
  const docRef = (x, c) => x.f.doc(x.db, "contas", c.uid, "jogadores", c.id, "expedicao", "carreira");
  async function baixar() {   // traz o andamento da conta e junta com o deste aparelho
    const c = contaAtual(); if (!c) return false; const x = await fs(); if (!x) return false;
    try {
      const s = await x.f.getDoc(docRef(x, c)); if (!s.exists()) return false;
      const d = ler(), k = "conta:" + c.uid + ":" + c.id, j = d.jogadores[k] || (d.jogadores[k] = { feitos: {} });
      j.feitos = juntar(j.feitos, s.data().feitos || {}); gravar(d); return true;
    } catch (e) { console.warn("carreira (nuvem)", e); return false; }
  }
  async function subir(feitosAgora) {
    const c = contaAtual(); if (!c) return; const x = await fs(); if (!x) return;
    // junta com o que já está na conta antes de gravar: um aparelho novo nunca apaga capítulos feitos em outro
    try {
      const s = await x.f.getDoc(docRef(x, c)), feitos = s.exists() ? juntar(feitosAgora, s.data().feitos || {}) : feitosAgora;
      await x.f.setDoc(docRef(x, c), { feitos, atualizado: x.f.serverTimestamp() });
    } catch (e) { console.warn("carreira (nuvem)", e); }
  }
  let aviso = null;   // o menu passa uma função para redesenhar quando o andamento da conta chega
  function aoMudar(fn) { aviso = fn; }
  async function sincronizar() { if (await baixar()) { try { aviso && aviso(); } catch {} } }
  window.addEventListener("atlasjogador", () => { try { aviso && aviso(); } catch {} sincronizar(); });

  function concluir(nome, n, info) {
    const k = chaveDe(nome); if (!k) return;
    const d = ler(); const j = d.jogadores[k] || (d.jogadores[k] = { feitos: {} });
    const antes = j.feitos[n] || {}, agora = Object.assign({ data: new Date().toISOString().slice(0, 10) }, info || {});
    agora.pontos = Math.max(+antes.pontos || 0, +agora.pontos || 0); agora.carreira = !!(antes.carreira || agora.carreira); agora.cartas = Math.max(+antes.cartas || 0, +agora.cartas || 0);
    j.feitos[n] = Object.assign({}, antes, agora); if (!contaAtual()) j.nome = String(nome).trim();
    gravar(d); subir(j.feitos);
  }
  function modo() { try { return localStorage.getItem(MODO) === "livre" ? "livre" : "carreira"; } catch { return "carreira"; } }
  function mudarModo(m) { try { localStorage.setItem(MODO, m === "livre" ? "livre" : "carreira"); } catch {} }
  // capítulo que a página abre quando o endereço não diz qual
  function capInicial() {
    if (modo() === "carreira") { const p = proximo(nomeSalvo()); if (p) return p; }
    let c = 1; try { c = +localStorage.getItem("expedicao_cap") || 1; } catch {}
    return c;
  }
  const comConta = () => !!contaAtual();
  window.CARREIRA = { CAPS, noAr, feitos, proximo, liberado, concluir, modo, mudarModo, capInicial, disponiveis, nomeSalvo, aoMudar, sincronizar, comConta };
  sincronizar();
})();
