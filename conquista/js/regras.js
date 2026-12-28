// ===== CONQUISTA DE MACACU · REGRAS (o aparelho anfitrião é o juiz da partida) =====
// O anfitrião guarda o estado completo, recebe as jogadas das equipes (fila "acoes") e publica o "estado".
// As respostas certas dos desafios ficam só na memória do anfitrião até o resultado da rodada.
const DES = () => window.CQ_DESAFIOS;
export const LOC = () => window.CQ_LOC;
export const RECURSOS = ["agua", "solo", "ar", "energia", "vida"];
export const NOME_REC = { agua: "Água", solo: "Solo", ar: "Ar", energia: "Energia", vida: "Vida" };
export const LIDERES = ["lontrilha", "hidrosfera", "atmosfera", "litosfera", "pirosfera", "biosfera"];
export const NOME_LIDER = { lontrilha: "Lontrilha", hidrosfera: "Hidrosfera", atmosfera: "Atmosfera", litosfera: "Litosfera", pirosfera: "Pirosfera", biosfera: "Biosfera" };
export const COR_EQ = { e1: "#c0612b", e2: "#2f7fb8", e3: "#8a6bbf", e4: "#5f7d3a", e5: "#d23c3c", e6: "#2a9d74" };
export const EQUIPES = ["e1", "e2", "e3", "e4", "e5", "e6"];
export const LIDER_EQ = { e1: "lontrilha", e2: "hidrosfera", e3: "atmosfera", e4: "litosfera", e5: "pirosfera", e6: "biosfera" };
export const PADRAO = { rodadas: 10, tPlano: 50, tDesafio: 35, tCrise: 40, atlas: "digital", turma: false };
export const PAPEIS = ["cart", "pesq", "guard", "porta"];
export const NOME_PAPEL = { cart: "Cartógrafo", pesq: "Pesquisador", guard: "Guardião", porta: "Porta-voz" };

// projetos de cuidado: cada risco pede um projeto (e o custo em recursos)
export function projetoDe(l) {
  if (l.riscos.inundacao === "alto") return { id: "ciliar", nome: "Recompor a mata ciliar", custo: { vida: 1, agua: 1 }, pag: 75, txt: "A mata ciliar protege as margens e segura as cheias." };
  if (l.riscos.massa === "alto") return { id: "encosta", nome: "Reflorestar a encosta", custo: { vida: 1, solo: 1 }, pag: 82, txt: "Floresta nas encostas diminui deslizamentos." };
  if (l.borda) return { id: "aceiro", nome: "Aceiro contra queimadas", custo: { agua: 1, ar: 1 }, pag: 87, txt: "As queimadas atingem principalmente as capoeiras." };
  if (l.usos.urbano > 0.12) return { id: "coleta", nome: "Coleta seletiva e Ecoponto", custo: { energia: 1, solo: 1 }, pag: 105, txt: "Ecopontos recebem os recicláveis." };
  return { id: "nascentes", nome: "Proteger as nascentes", custo: { agua: 1, vida: 1 }, pag: 78, txt: "As nascentes são surgências de água subterrânea." };
}
// crises: o que pedem e onde atingem
export const CRISES = {
  enchente: { nome: "Enchente", verbo: "Enchente no", rec: ["vida", "energia"], grupo: "enchente", pag: 82, txt: "Os maiores riscos de inundação estão nas planícies da baixada, onde ficam os núcleos urbanos." },
  deslizamento: { nome: "Deslizamento", verbo: "Deslizamento em", rec: ["vida", "solo"], grupo: "deslizamento", pag: 82, txt: "Os movimentos de massa ocorrem nos domínios serranos e nas escarpas." },
  fogo: { nome: "Queimada", verbo: "Queimada em", rec: ["agua", "ar"], grupo: "fogo", pag: 87, txt: "Há muitas queimadas no município, principalmente em áreas de capoeira." },
  lixo: { nome: "Lixo no rio", verbo: "Lixo acumulado em", rec: ["energia", "solo"], grupo: "lixo", pag: 104, txt: "Por muitos anos o lixo foi para lixões a céu aberto. Lixo e esgoto pioram as águas perto das cidades, nos médio e baixo cursos dos rios." },
  seca: { nome: "Falta d'água", verbo: "Falta d'água em", rec: ["agua", "vida"], grupo: "seca", pag: 78, txt: "As nascentes dependem das zonas de recarga das águas subterrâneas." }
};
// acontecimentos do município (com a página do Atlas)
export const EVENTOS = [
  { id: "verao", titulo: "Chuvas de verão", pag: 74, txt: "No verão a Hidrosfera circula muito e chove bastante. Localidades com inundação alta sem cuidado tiram 3 do Equilíbrio cada uma, até 9." },
  { id: "inverno", titulo: "Inverno mais seco", pag: 68, txt: "Chove menos no inverno. Nesta rodada, localidades de água sem cuidado não rendem." },
  { id: "goiaba", titulo: "Colheita de goiaba", pag: 95, txt: "A goiaba é a lavoura com maior produção do município. Localidades de solo rendem +1 solo." },
  { id: "trilhas", titulo: "Montanhismo e ecoturismo", pag: 80, txt: "Trilhas, rapel e montanhismo nas áreas preservadas. Localidades no alto da serra rendem +1 ar." },
  { id: "geoturismo", titulo: "Aula de campo na geodiversidade", pag: 84, txt: "Professores e alunos visitam os sítios de geodiversidade. Quem tem uma pedra, morro ou serra famosa ganha +1 solo e +1 vida." },
  { id: "coleta", titulo: "Ecopontos da coleta seletiva", pag: 105, txt: "A coleta seletiva chegou aos Ecopontos. Todas as equipes ganham +1 energia e o Equilíbrio sobe 3." },
  { id: "queimadas", titulo: "Tempo seco e queimadas", pag: 87, txt: "As queimadas atingem principalmente as capoeiras. O Equilíbrio cai 6." },
  { id: "capoeira", titulo: "A capoeira vira floresta", pag: 87, txt: "Áreas em recuperação voltam a ser mata. Cada localidade cuidada rende +1 vida e o Equilíbrio sobe 4." },
  { id: "rodovia", titulo: "Movimento na RJ-116", pag: 44, txt: "A produção e as pessoas circulam pela rodovia. Localidades com área urbana rendem +1 energia." },
  { id: "nascentes", titulo: "Águas subterrâneas", pag: 78, txt: "As nascentes são surgências de água subterrânea. Localidades com 20 ou mais nascentes rendem +1 água." },
  { id: "apa", titulo: "Fiscalização da APA", pag: 91, txt: "A APA protege as margens dos rios. Na próxima rodada, extrair tira o dobro do Equilíbrio." },
  { id: "chuvaforte", titulo: "Chuva forte na Serra dos Órgãos", pag: 82, txt: "Chuvas concentradas no verão já causaram grandes desastres na serra. Uma crise começa agora." },
  { id: "aguamineral", titulo: "Indústria da água mineral", pag: 94, txt: "Cachoeiras de Macacu é o maior produtor de água mineral do estado. Localidades de água rendem +1 energia." },
  { id: "icms", titulo: "ICMS Ecológico", pag: 94, txt: "O município é o primeiro do estado no ranking do ICMS Ecológico. Cada localidade cuidada rende +1 energia (até 3 por equipe)." },
  { id: "regua", titulo: "Reflorestamento no Guapiaçu", pag: 91, txt: "A REGUA restaura a Mata Atlântica na bacia do rio Guapiaçu. Localidades dessa bacia rendem +1 vida." },
  { id: "ceasa", titulo: "Caminhões rumo à Ceasa", pag: 35, txt: "A produção das lavouras segue para a Ceasa, no Rio de Janeiro. Localidades com mais agropasto rendem +1 energia." },
  { id: "assoreamento", titulo: "Rios assoreados", pag: 80, txt: "Sem mata ciliar, a terra das encostas desce para os rios. Cada localidade com inundação alta sem cuidado tira 2 do Equilíbrio, até 8." },
  { id: "lixorio", titulo: "A chuva leva o lixo para o rio", pag: 75, txt: "Lixo e esgoto pioram as águas perto das cidades, nos médio e baixo cursos dos rios. O Equilíbrio cai 4 e o lixo pode virar crise." },
  { id: "especulacao", titulo: "Desmatamento para lotes", pag: 87, txt: "A especulação imobiliária ainda ameaça a mata. O Equilíbrio cai 4, mas cai só 1 se metade das localidades conquistadas estiver cuidada." }
];
// missões secretas
export const MISSOES = {
  macacu: { titulo: "Pelas margens do Macacu", txt: "Termine com 5 localidades cortadas pelo rio Macacu.", pag: 76 },
  guapiacu: { titulo: "Guardiões do Guapiaçu", txt: "Termine com 4 localidades cortadas pelo rio Guapiaçu.", pag: 76 },
  bacia: { titulo: "Bacia do Guapiaçu", txt: "Termine com 6 localidades da bacia do rio Guapiaçu.", pag: 76 },
  degraus: { titulo: "Os três degraus", txt: "Termine com localidades na baixada, nos morros e serras e no alto da escarpa (2 de cada).", pag: 64 },
  fronteira: { titulo: "Na divisa", txt: "Termine com localidades que fazem limite com 3 municípios vizinhos diferentes.", pag: 14 },
  corredor: { titulo: "Corredor de mata", txt: "Ligue duas localidades de mata que não são vizinhas por um caminho contínuo do seu território.", pag: 81 },
  cuidado: { titulo: "Quem cuida, fica", txt: "Termine com 4 localidades cuidadas.", pag: 80 },
  ilesos: { titulo: "Sem perder para as crises", txt: "Não perca nenhuma localidade em crises e termine com 5 localidades.", pag: 82 }
};

const por = n => LOC().find(l => l.nome === n);
const idDe = n => LOC().findIndex(l => l.nome === n);
export function territorio(E, eq) { return Object.keys(E.dono || {}).filter(i => E.dono[i] === eq).map(Number); }
export function vizinhasDoTerritorio(E, eq) {
  const t = territorio(E, eq), s = new Set();
  for (const i of t) for (const v of LOC()[i].vizinhas) { const j = idDe(v); if (E.dono?.[j] !== eq) s.add(j); }
  return [...s];
}
export function podeAlcancar(E, eq, j) { const t = territorio(E, eq); return !t.length || vizinhasDoTerritorio(E, eq).includes(j); }
export function aliados(E, a, b) { const k = [a, b].sort().join("|"); return (E.alianca?.[k] || 0) >= (E.rod || 0); }
export function temRec(rec, custo) { return Object.entries(custo).every(([r, n]) => (rec[r] || 0) >= n); }
export function custoDe(E, eq, tipo, j) {
  const l = LOC()[j]; if (!l) return {};
  if (tipo === "conquistar") return { [l.recursos[0]]: 1 };
  if (tipo === "disputar") { const c = { energia: 1 }; c[l.recursos[0]] = (c[l.recursos[0]] || 0) + 1; return c; }
  if (tipo === "cuidar") return projetoDe(l).custo;
  return {};
}
// o que uma equipe pode fazer com uma localidade (usado pela tela e pelos bots)
export function acoesPossiveis(E, eq, j) {
  const dono = E.dono?.[j], meu = dono === eq, out = [];
  const alc = podeAlcancar(E, eq, j), rec = E.eq[eq].rec;
  if (!meu && alc && !(E.expl?.[eq]?.[j])) out.push({ tipo: "explorar", slot: "qualquer" });
  if (!dono && alc) out.push({ tipo: "conquistar", slot: "a1", custo: custoDe(E, eq, "conquistar", j) });
  if (dono && !meu && alc && !aliados(E, eq, dono)) out.push({ tipo: "disputar", slot: "a1", custo: custoDe(E, eq, "disputar", j) });
  if (meu && !E.cuid?.[j]) out.push({ tipo: "cuidar", slot: "a2", custo: custoDe(E, eq, "cuidar", j) });
  if (meu && !E.cuid?.[j] && !LOC()[j].mata) out.push({ tipo: "extrair", slot: "a2" });
  return out.map(a => ({ ...a, falta: a.custo && !temRec(rec, a.custo) }));
}

// ---------------------------------------------------------------------------------------------------
export class Anfitriao {
  constructor(rede, P, cfg, equipes, jogadores) {
    this.rede = rede; this.P = P; this.cfg = { ...PADRAO, ...cfg }; this.seed = (Date.now() & 0xfffffff) | 1;
    this.r = DES().rng(this.seed); this.ocultos = {}; this.subs = []; this.bots = {};
    this.E = this.novoEstado(equipes, jogadores);
  }
  novoEstado(equipes, jogadores) {
    const E = { v: 1, fase: "inicio", rod: 0, N: this.cfg.rodadas, equil: 70, dono: {}, cuid: {}, expl: {}, eq: {}, hist: [], log: [], neg: {}, alianca: {}, mod: {}, rel: { tipos: {}, erros: {}, temas: {}, acertos: 0, total: 0 }, perdidasCrise: {} };
    const ativos = EQUIPES.filter(e => equipes[e]);
    for (const e of ativos) {
      const membros = Object.entries(jogadores).filter(([, j]) => j.equipe === e && !j.bot).sort((a, b) => (a[1].t || 0) - (b[1].t || 0)).map(([k]) => k);
      E.eq[e] = { nome: equipes[e].nome, lider: LIDER_EQ[e], cor: COR_EQ[e], bot: !membros.length, membros, rec: { agua: 2, solo: 2, ar: 2, energia: 2, vida: 2 }, pts: 0, acertos: 0, erros: 0, brig: 0, pronto: false };
    }
    // localidades iniciais bem espalhadas
    const L = LOC(), escolhidas = [];
    const cand = L.map((l, i) => i).filter(i => L[i].vizinhas.length >= 3);
    escolhidas.push(cand[Math.floor(this.r() * cand.length)]);
    while (escolhidas.length < ativos.length) {
      let melhor = -1, md = -1;
      for (const i of cand) { if (escolhidas.includes(i)) continue; const d = Math.min(...escolhidas.map(j => Math.hypot(L[i].cx - L[j].cx, L[i].cy - L[j].cy))) + this.r() * 40; if (d > md) { md = d; melhor = i; } }
      escolhidas.push(melhor);
    }
    ativos.forEach((e, n) => { E.dono[escolhidas[n]] = e; E.eq[e].inicio = escolhidas[n]; E.expl[e] = { [escolhidas[n]]: 1 }; });
    // missões secretas (diferentes)
    const ms = DES().embaralha(this.r, Object.keys(MISSOES));
    this.missoes = {}; ativos.forEach((e, n) => this.missoes[e] = ms[n % ms.length]);
    return E;
  }
  // ---------------- laço ----------------
  async iniciar() {
    this.subs.push(this.rede.subFilhos(`${this.P}/acoes`, (id, a) => { this.receber(a); this.rede.remove(`${this.P}/acoes/${id}`); }));
    await this.enviarMissoes();
    this.E.hist.push(this.foto());
    this.novaRodada();
    this.tick = setInterval(() => this.passo(), 400);
  }
  parar() { clearInterval(this.tick); this.subs.forEach(u => u && u()); this.subs = []; }
  async enviarMissoes() {
    for (const [e, m] of Object.entries(this.missoes)) for (const k of this.E.eq[e].membros) await this.rede.set(`${this.P}/privado/${k}`, { missao: m, eq: e });
  }
  agora() { return this.rede.agora(); }
  publicar() { this.E.v++; this.rede.set(`${this.P}/estado`, this.E); }
  foto() { return LOC().map((l, i) => this.E.dono[i] ? EQUIPES.indexOf(this.E.dono[i]) + 1 : 0).join(""); }
  logar(txt) { this.E.log.push({ rod: this.E.rod, txt }); if (this.E.log.length > 60) this.E.log.shift(); }
  papeis() {
    for (const [e, q] of Object.entries(this.E.eq)) {
      const m = q.membros; q.papeis = {};
      if (!m.length) continue;
      PAPEIS.forEach((p, n) => q.papeis[p] = m[(n + this.E.rod - 1) % m.length]);
    }
  }
  novaRodada() {
    const E = this.E; E.rod++; E.fase = "plano"; E.prazo = this.agora() + this.cfg.tPlano * 1000; E.des = {}; E.res = []; E.ev = null;
    if (E.mod.apaAte && E.mod.apaAte < E.rod) delete E.mod.apaAte;
    this.planos = {}; for (const q of Object.values(E.eq)) q.pronto = false;
    this.papeis(); this.planoBots(); this.publicar();
  }
  passo() {
    const E = this.E, t = this.agora();
    if (E.fase === "plano") {
      const todos = Object.entries(E.eq).every(([e, q]) => q.pronto || q.bot);
      if (todos || t > E.prazo) this.abrirDesafios();
    } else if (E.fase === "desafio") {
      this.respostasBots(t);
      const falta = Object.values(this.ocultos).some(d => d.pend.some(p => p.resp == null && !this.E.eq[p.eq].fora));
      if (!falta || t > E.prazo) this.resolver();
    } else if (E.fase === "resultado") {
      if (t > E.prazo) this.acontecimento();
    } else if (E.fase === "evento") {
      if (t > E.prazo) { if (!this.talvezCrise()) this.fecharRodada(); }
    } else if (E.fase === "crise") {
      this.criseBots(t);
      const c = E.crise, todosResp = Object.keys(E.eq).every(e => c.resp[e] != null || E.eq[e].fora);
      if ((todosResp && this.criseCompleta()) || t > E.prazo) this.fecharCrise();
    } else if (E.fase === "crisefim") {
      if (t > E.prazo) this.fecharRodada();
    }
  }
  // ---------------- jogadas recebidas ----------------
  equipeDe(k) { return Object.entries(this.E.eq).find(([, q]) => q.membros.includes(k))?.[0]; }
  receber(a) {
    const E = this.E, eq = this.equipeDe(a.k); if (!eq) return; const q = E.eq[eq];
    if (a.tipo === "plano" && E.fase === "plano") {
      const p = this.planos[eq] || (this.planos[eq] = {});
      for (const s of ["a1", "a2"]) if (a[s] !== undefined) p[s] = this.validar(eq, s, a[s]);
      q.plano = { a1: p.a1 || null, a2: p.a2 || null }; this.publicar();
    } else if (a.tipo === "pronto" && E.fase === "plano") { q.pronto = !!a.v; this.publicar(); }
    else if (a.tipo === "resp" && E.fase === "desafio") {
      const d = this.ocultos[a.id]; if (!d) return; const p = d.pend.find(x => x.eq === eq); if (!p || p.resp != null) return;
      p.resp = d.tipo === "toque" ? (this.toqueCerto(d, a.x, a.z) ? d.ok : -2) : a.i; p.t = this.agora() - d.ini;
      E.des[eq] = (E.des[eq] || []).map(x => x.id === a.id ? { ...x, respondeu: true } : x); this.publicar();
    } else if (a.tipo === "contrib" && E.fase === "crise") {
      const c = E.crise; const dado = c.contrib[eq] || (c.contrib[eq] = {});
      for (const r of c.rec) { const n = Math.max(0, Math.min(3, a.rec?.[r] | 0)); const pode = Math.min(n, q.rec[r]); q.rec[r] -= pode; dado[r] = (dado[r] || 0) + pode; c.dado[r] = (c.dado[r] || 0) + pode; }
      this.publicar();
    } else if (a.tipo === "cresp" && E.fase === "crise") {
      const c = E.crise; if (c.resp[eq] != null) return; c.resp[eq] = a.i === this.criseOk ? 1 : 0; this.contarTema(c.tema, !!c.resp[eq]); this.publicar();
    } else if (a.tipo === "neg") this.negociar(eq, a);
    else if (a.tipo === "negResp") this.responderNeg(eq, a);
  }
  validar(eq, slot, ac) {
    if (!ac || !ac.tipo) return null; const j = ac.alvo | 0; if (!LOC()[j]) return null;
    const ok = acoesPossiveis(this.E, eq, j).find(x => x.tipo === ac.tipo && (x.slot === slot || x.slot === "qualquer"));
    return ok ? { tipo: ac.tipo, alvo: j } : null;
  }
  toqueCerto(d, x, z) { return this.dentro(d.alvoId, x, z); }
  dentro(i, x, z) {
    const l = LOC()[i]; if (!l) return false;
    if (!l._aneis) l._aneis = l.d.split(/M/i).filter(Boolean).map(s => (s.match(/-?\d+\.?\d*,-?\d+\.?\d*/g) || []).map(p => p.split(",").map(Number)));
    let dentro = false;
    for (const an of l._aneis) for (let a = 0, b = an.length - 1; a < an.length; b = a++) { const [xa, ya] = an[a], [xb, yb] = an[b]; if ((ya > z) !== (yb > z) && x < (xb - xa) * (z - ya) / (yb - ya) + xa) dentro = !dentro; }
    return dentro;
  }
  // ---------------- desafios ----------------
  abrirDesafios() {
    const E = this.E; for (const e of Object.keys(E.eq)) { E.eq[e].plano = this.planos[e] || {}; }
    // explorar/cuidar/extrair resolvem direto; conquistar/disputar viram desafios
    const ataques = {};
    for (const [e, p] of Object.entries(this.planos)) { const a = p.a1; if (a && (a.tipo === "conquistar" || a.tipo === "disputar")) (ataques[a.alvo] = ataques[a.alvo] || []).push(e); }
    this.ocultos = {}; E.des = {};
    let n = 0;
    for (const [alvo, eqs] of Object.entries(ataques)) {
      const j = +alvo, dono = E.dono[j], disputa = !!dono;
      const participantes = [...eqs]; if (disputa && !participantes.includes(dono)) participantes.push(dono);
      const toque = disputa && this.r() < 0.35;
      let d;
      if (toque) { const L = LOC(), l = L[j]; const outros = L.map((x, i) => i).filter(i => i !== j && Math.hypot(L[i].cx - l.cx, L[i].cy - l.cy) < 260); const k = outros[Math.floor(this.r() * outros.length)] ?? j; d = DES().gerarToque(L[k].nome); d.alvoId = k; }
      else d = DES().gerar(LOC()[j].nome, { seed: Math.floor(this.r() * 1e9), disputa, cuidada: !!E.cuid[j], explorada: eqs.some(e => E.expl[e]?.[j]), modoAtlas: this.cfg.atlas });
      const id = "d" + E.rod + "_" + (n++);
      this.ocultos[id] = { ...d, id, alvo: j, atacantes: eqs, dono: disputa ? dono : null, ini: this.agora(), pend: participantes.map(e => ({ eq: e, resp: null, t: null })) };
      const publico = { id, tipo: d.tipo, q: d.q, ops: d.ops, pag: d.pag, campo: !!d.campo, nivel: d.nivel, alvo: j, disputa, defesa: false };
      for (const e of participantes) (E.des[e] = E.des[e] || []).push({ ...publico, defesa: disputa && e === dono && !eqs.includes(e) });
    }
    E.prazo = this.agora() + this.cfg.tDesafio * 1000; E.fase = Object.keys(this.ocultos).length ? "desafio" : "desafio";
    if (!Object.keys(this.ocultos).length) E.prazo = this.agora() + 300;
    this.prepararBots(); this.publicar();
  }
  contarTipo(tipo, certo, alvo) { const r = this.E.rel; const t = r.tipos[tipo] || (r.tipos[tipo] = { c: 0, e: 0 }); certo ? t.c++ : t.e++; r.total++; if (certo) r.acertos++; else if (alvo != null) r.erros[LOC()[alvo].nome] = (r.erros[LOC()[alvo].nome] || 0) + 1; }
  contarTema(tema, certo) { const r = this.E.rel; const t = r.temas[tema] || (r.temas[tema] = { c: 0, e: 0 }); certo ? t.c++ : t.e++; }
  resolver() {
    const E = this.E, res = [];
    const pagar = (e, custo) => { const rec = E.eq[e].rec; if (!temRec(rec, custo)) return false; for (const [r, n] of Object.entries(custo)) rec[r] -= n; return true; };
    // 1) explorar, cuidar, extrair
    for (const [e, p] of Object.entries(this.planos)) for (const s of ["a1", "a2"]) {
      const a = p[s]; if (!a) continue; const l = LOC()[a.alvo];
      if (a.tipo === "explorar") { (E.expl[e] = E.expl[e] || {})[a.alvo] = 1; res.push({ eq: e, tipo: "explorou", alvo: a.alvo }); }
      else if (a.tipo === "cuidar" && E.dono[a.alvo] === e) { const pr = projetoDe(l); if (pagar(e, pr.custo)) { E.cuid[a.alvo] = 1; E.equil = Math.min(100, E.equil + 2); res.push({ eq: e, tipo: "cuidou", alvo: a.alvo, projeto: pr.nome }); } else res.push({ eq: e, tipo: "semrecurso", alvo: a.alvo }); }
      else if (a.tipo === "extrair" && E.dono[a.alvo] === e) { const r = l.recursos[0]; E.eq[e].rec[r] = Math.min(9, E.eq[e].rec[r] + 2); const perda = E.mod.apaAte >= E.rod ? 12 : 6; E.equil = Math.max(0, E.equil - perda); res.push({ eq: e, tipo: "extraiu", alvo: a.alvo, rec: r, perda }); }
    }
    // 2) desafios de conquista e disputa
    for (const d of Object.values(this.ocultos)) {
      const certos = d.pend.filter(p => p.resp === d.ok).sort((a, b) => a.t - b.t);
      for (const p of d.pend) { E.eq[p.eq][p.resp === d.ok ? "acertos" : "erros"]++; this.contarTipo(d.tipo, p.resp === d.ok, d.alvo); }
      const atacCertos = certos.filter(p => d.atacantes.includes(p.eq));
      const info = { alvo: d.alvo, q: d.q, certo: d.ops[d.ok] || LOC()[d.alvoId]?.nome, ex: d.ex, pag: d.pag, tipoDes: d.tipo };
      let vencedor = null;
      if (!d.dono) vencedor = atacCertos[0]?.eq || null;
      else {
        const def = d.pend.find(p => p.eq === d.dono), defOk = def && def.resp === d.ok;
        const a = atacCertos[0];
        if (a && (!defOk || (!E.cuid[d.alvo] && a.t < def.t))) vencedor = a.eq;
      }
      for (const e of d.atacantes) {
        const custo = custoDe(E, e, d.dono ? "disputar" : "conquistar", d.alvo);
        if (e === vencedor) {
          if (!pagar(e, custo)) { res.push({ eq: e, tipo: "semrecurso", alvo: d.alvo, ...info }); vencedor = null; continue; }
          const ant = E.dono[d.alvo]; E.dono[d.alvo] = e; delete E.cuid[d.alvo]; (E.expl[e] = E.expl[e] || {})[d.alvo] = 1;
          res.push({ eq: e, tipo: ant ? "tomou" : "conquistou", de: ant || null, ...info });
          this.logar(`${E.eq[e].nome} ${ant ? "tomou" : "conquistou"} ${LOC()[d.alvo].nome}${ant ? " de " + E.eq[ant].nome : ""}.`);
        } else res.push({ eq: e, tipo: "falhou", acertou: d.pend.find(p => p.eq === e)?.resp === d.ok, ...info });
      }
      if (d.dono && vencedor !== d.dono && E.dono[d.alvo] === d.dono) res.push({ eq: d.dono, tipo: "defendeu", ...info });
    }
    // 3) rendimento
    const ev = E.ev; // (evento da rodada anterior não afeta)
    for (const e of Object.keys(E.eq)) for (const i of territorio(E, e)) {
      const l = LOC()[i], q = E.eq[e];
      if (E.mod.inverno === E.rod && l.recursos[0] === "agua" && !E.cuid[i]) continue;
      q.rec[l.recursos[0]] = Math.min(9, q.rec[l.recursos[0]] + 1);
      if (E.cuid[i] && l.recursos[1]) q.rec[l.recursos[1]] = Math.min(9, q.rec[l.recursos[1]] + 1);
    }
    // pressão sobre o município: muitas localidades sem cuidado baixam o Equilíbrio
    const semCuidado = Object.keys(E.dono).filter(i => !E.cuid[i]).length;
    E.equil = Math.max(0, E.equil - 2 - Math.floor(semCuidado / 5));
    E.res = res; E.fase = "resultado"; E.prazo = this.agora() + (res.length ? 9000 : 2500); E.des = {};
    for (const q of Object.values(E.eq)) { q.plano = null; q.pronto = false; }
    this.publicar();
  }
  // ---------------- acontecimentos e crises ----------------
  acontecimento() {
    const E = this.E, usados = new Set(E.evUsados || []);
    let lista = EVENTOS.filter(e => !usados.has(e.id) && (e.id !== "chuvaforte" || E.rod >= 3));
    if (!lista.length) lista = EVENTOS;
    const ev = lista[Math.floor(this.r() * lista.length)]; E.evUsados = [...usados, ev.id];
    const dono = i => E.dono[i]; const ganha = (pred, r, n = 1) => { for (const i of Object.keys(E.dono)) if (pred(LOC()[i], +i)) { const q = E.eq[dono(i)]; q.rec[r] = Math.min(9, q.rec[r] + n); } };
    if (ev.id === "verao") { const n = Object.keys(E.dono).filter(i => LOC()[i].riscos.inundacao === "alto" && !E.cuid[i]).length; E.equil = Math.max(0, E.equil - Math.min(9, 3 * n)); this.proxCrise = "enchente"; }
    else if (ev.id === "inverno") E.mod.inverno = E.rod + 1;
    else if (ev.id === "goiaba") ganha(l => l.recursos[0] === "solo", "solo");
    else if (ev.id === "trilhas") ganha(l => l.degrau === "alto", "ar");
    else if (ev.id === "geoturismo") { ganha(l => l.topo.length > 0, "solo"); ganha(l => l.topo.length > 0, "vida"); }
    else if (ev.id === "coleta") { for (const q of Object.values(E.eq)) q.rec.energia = Math.min(9, q.rec.energia + 1); E.equil = Math.min(100, E.equil + 3); }
    else if (ev.id === "queimadas") { E.equil = Math.max(0, E.equil - 6); this.proxCrise = "fogo"; }
    else if (ev.id === "capoeira") { ganha((l, i) => E.cuid[i], "vida"); E.equil = Math.min(100, E.equil + 4); }
    else if (ev.id === "rodovia") ganha(l => l.usos.urbano > 0.05, "energia");
    else if (ev.id === "nascentes") ganha(l => l.nascentes >= 20, "agua");
    else if (ev.id === "apa") { E.mod.apaAte = E.rod + 1; E.equil = Math.min(100, E.equil + 3); }
    else if (ev.id === "aguamineral") ganha(l => l.recursos[0] === "agua", "energia");
    else if (ev.id === "icms") { const n = {}; for (const i of Object.keys(E.dono)) if (E.cuid[i]) { const e = dono(i); if ((n[e] = (n[e] || 0) + 1) <= 3) E.eq[e].rec.energia = Math.min(9, E.eq[e].rec.energia + 1); } }
    else if (ev.id === "regua") ganha(l => l.bacia === "Guapiaçu", "vida");
    else if (ev.id === "ceasa") ganha(l => l.uso === "Agropasto", "energia");
    else if (ev.id === "assoreamento") { const n = Object.keys(E.dono).filter(i => LOC()[i].riscos.inundacao === "alto" && !E.cuid[i]).length; E.equil = Math.max(0, E.equil - Math.min(8, 2 * n)); }
    else if (ev.id === "lixorio") { E.equil = Math.max(0, E.equil - 4); this.proxCrise = "lixo"; }
    else if (ev.id === "especulacao") { const t = Object.keys(E.dono).length, c = Object.keys(E.cuid).filter(i => E.dono[i]).length; E.equil = Math.max(0, E.equil - (t && c * 2 >= t ? 1 : 4)); }
    else if (ev.id === "chuvaforte") { this.forcarCrise = true; this.proxCrise = this.r() < 0.5 ? "deslizamento" : "enchente"; }
    E.ev = ev; E.fase = "evento"; E.prazo = this.agora() + 7000; this.publicar();
  }
  talvezCrise() {
    const E = this.E; if (E.rod >= E.N && !this.forcarCrise) return false;
    const limite = 50, recente = (E.ultCrise || -9) >= E.rod - 1;
    if (!(this.forcarCrise || (E.equil < limite && !recente))) return false;
    this.forcarCrise = false;
    const donos = Object.keys(E.dono).map(Number); if (!donos.length) return false;
    const peso = { enchente: i => LOC()[i].riscos.inundacao === "alto" ? 3 : LOC()[i].riscos.inundacao === "médio" ? 1 : 0, deslizamento: i => LOC()[i].riscos.massa === "alto" ? 2 : 0, fogo: i => LOC()[i].borda ? 2 : 0, seca: i => LOC()[i].recursos[0] === "agua" ? 1 : 0, lixo: i => LOC()[i].usos.urbano > 0.05 ? 3 : LOC()[i].usos.urbano > 0.01 ? 1 : 0 };
    let tipo = this.proxCrise && donos.some(i => peso[this.proxCrise](i) > 0) ? this.proxCrise : null; this.proxCrise = null;
    if (!tipo) { const tot = {}; for (const t in peso) tot[t] = donos.reduce((s, i) => s + peso[t](i) * (E.cuid[i] ? 0.3 : 1), 0); const soma = Object.values(tot).reduce((a, b) => a + b, 0); let x = this.r() * soma; tipo = "enchente"; for (const t in tot) { x -= tot[t]; if (x <= 0) { tipo = t; break; } } }
    const cand = donos.filter(i => peso[tipo](i) > 0).sort((a, b) => (E.cuid[a] ? 1 : 0) - (E.cuid[b] ? 1 : 0) || peso[tipo](b) - peso[tipo](a));
    const foco = cand.length ? cand[Math.floor(this.r() * Math.min(3, cand.length))] : donos[0];
    const L = LOC(), lf = L[foco];
    let area = lf.vizinhas.map(idDe).filter(j => tipo === "enchente" ? (L[j].riscos.inundacao !== "baixo" && L[j].bacia === lf.bacia) : tipo === "deslizamento" ? L[j].riscos.massa === "alto" : tipo === "fogo" ? (L[j].mata || L[j].borda) : tipo === "lixo" ? (L[j].bacia === lf.bacia && (L[j].usos.urbano > 0 || L[j].riscos.inundacao !== "baixo")) : L[j].recursos[0] === "agua");
    area = [foco, ...DES().embaralha(this.r, area).slice(0, tipo === "enchente" ? 3 : 2)];
    const n = Object.keys(E.eq).length, C = CRISES[tipo];
    const precisa = {}; for (const r of C.rec) precisa[r] = Math.max(2, n);
    const d = DES().gerarTematico(C.grupo, { seed: Math.floor(this.r() * 1e9), evitar: this.temasUsados || [] });
    (this.temasUsados = this.temasUsados || []).push(d.q); this.criseOk = d.ok;
    E.crise = { tipo, foco, area, rec: C.rec, precisa, dado: {}, contrib: {}, resp: {}, q: d.q, ops: d.ops, pag: d.pag, tema: d.tema, resultado: null, exp: d.ex };
    E.ultCrise = E.rod; E.fase = "crise"; E.prazo = this.agora() + this.cfg.tCrise * 1000;
    this.logar(`${C.verbo} ${lf.nome}!`); this.publicar(); return true;
  }
  criseCompleta() { const c = this.E.crise; return c.rec.every(r => (c.dado[r] || 0) >= c.precisa[r]); }
  fecharCrise() {
    const E = this.E, c = E.crise, n = Object.keys(E.eq).length;
    const certos = Object.values(c.resp).filter(Boolean).length, ok = this.criseCompleta() && certos >= Math.ceil(n / 2);
    c.resultado = ok ? "contida" : "perdida"; c.certo = c.ops[this.criseOk];
    if (ok) {
      E.equil = Math.min(100, E.equil + 12);
      for (const [e, d] of Object.entries(c.contrib)) if (Object.values(d).some(v => v > 0)) { E.eq[e].brig++; }
      this.logar(`A crise em ${LOC()[c.foco].nome} foi contida por todas as equipes.`);
    } else {
      c.perdidas = [];
      for (const i of c.area) if (E.dono[i]) { c.perdidas.push({ alvo: i, eq: E.dono[i] }); E.perdidasCrise[E.dono[i]] = (E.perdidasCrise[E.dono[i]] || 0) + 1; delete E.dono[i]; delete E.cuid[i]; }
      E.equil = Math.min(100, E.equil + 6);
      this.logar(`A crise em ${LOC()[c.foco].nome} não foi contida: ${c.perdidas.length} localidade(s) voltaram ao sépia.`);
    }
    E.fase = "crisefim"; E.prazo = this.agora() + 8000; this.publicar();
  }
  fecharRodada() {
    const E = this.E; E.hist.push(this.foto()); E.crise = null;
    // equipes sem território recomeçam por qualquer localidade livre
    for (const q of Object.values(E.eq)) q.fora = false;
    if (E.rod >= E.N) return this.fim();
    this.novaRodada();
  }
  // ---------------- negociação ----------------
  negociar(eq, a) {
    const E = this.E, para = a.para; if (!E.eq[para] || para === eq) return;
    const id = "n" + Date.now().toString(36) + Math.floor(this.r() * 99);
    const lim = o => { const x = {}; for (const r of RECURSOS) { const n = Math.max(0, Math.min(3, (o?.[r]) | 0)); if (n) x[r] = n; } return x; };
    E.neg[id] = { de: eq, para, dar: lim(a.dar), pedir: lim(a.pedir), alianca: !!a.alianca, estado: "aberta", rod: E.rod };
    this.publicar();
    if (E.eq[para].bot) setTimeout(() => this.botNeg(id), 1500 + this.r() * 2000);
  }
  responderNeg(eq, a) {
    const E = this.E, n = E.neg[a.id]; if (!n || n.para !== eq || n.estado !== "aberta") return;
    if (a.aceita) {
      const A = E.eq[n.de].rec, B = E.eq[n.para].rec;
      if (!temRec(A, n.dar) || !temRec(B, n.pedir)) { n.estado = "semrecurso"; this.publicar(); return; }
      for (const [r, v] of Object.entries(n.dar)) { A[r] -= v; B[r] = Math.min(9, B[r] + v); }
      for (const [r, v] of Object.entries(n.pedir)) { B[r] -= v; A[r] = Math.min(9, A[r] + v); }
      if (n.alianca) E.alianca[[n.de, n.para].sort().join("|")] = E.rod + 2;
      n.estado = "aceita"; this.logar(`${E.eq[n.de].nome} e ${E.eq[n.para].nome} fecharam um acordo${n.alianca ? " e uma aliança" : ""}.`);
    } else n.estado = "recusada";
    this.publicar();
  }
  // ---------------- fim ----------------
  fim() {
    const E = this.E, L = LOC(), out = [], miss = {};
    for (const [e, q] of Object.entries(E.eq)) {
      const t = territorio(E, e), cuid = t.filter(i => E.cuid[i]).length;
      const mid = this.missoes[e], ok = this.missaoCumprida(e, mid);
      miss[e] = { id: mid, ok };
      const bonus = E.equil >= 60 ? 3 : 0;
      const pts = t.length + cuid + (ok ? 5 : 0) + q.brig + bonus;
      q.pts = pts; out.push({ eq: e, pts, loc: t.length, cuid, missao: ok ? 5 : 0, brig: q.brig, bonus, acertos: q.acertos });
    }
    out.sort((a, b) => b.pts - a.pts || b.acertos - a.acertos);
    E.fimInfo = { ranking: out, missoes: miss, equil: E.equil };
    E.fase = "fim"; E.prazo = 0; this.publicar(); this.parar();
  }
  missaoCumprida(e, id) {
    const E = this.E, L = LOC(), t = territorio(E, e), ls = t.map(i => L[i]);
    if (id === "macacu") return ls.filter(l => l.rios.includes("Rio Macacu")).length >= 5;
    if (id === "guapiacu") return ls.filter(l => l.rios.includes("Rio Guapiaçu")).length >= 4;
    if (id === "bacia") return ls.filter(l => l.bacia === "Guapiaçu").length >= 6;
    if (id === "degraus") return ["baixada", "serra", "alto"].every(g => ls.filter(l => l.degrau === g).length >= 2);
    if (id === "fronteira") return new Set(ls.flatMap(l => l.municipios)).size >= 3;
    if (id === "cuidado") return t.filter(i => E.cuid[i]).length >= 4;
    if (id === "ilesos") return !E.perdidasCrise[e] && t.length >= 5;
    if (id === "corredor") {
      const set = new Set(t), matas = t.filter(i => L[i].mata);
      for (const a of matas) { const vist = new Set([a]), fila = [a]; while (fila.length) { const x = fila.shift(); for (const v of L[x].vizinhas) { const j = idDe(v); if (set.has(j) && !vist.has(j)) { vist.add(j); fila.push(j); } } }
        for (const b of matas) if (b !== a && vist.has(b) && !L[a].vizinhas.includes(L[b].nome)) return true; }
      return false;
    }
    return false;
  }
  // ---------------- equipes do computador ----------------
  planoBots() {
    const E = this.E;
    for (const [e, q] of Object.entries(E.eq)) {
      if (!q.bot) continue;
      const p = {}; const t = territorio(E, e), rec = q.rec;
      const opcoes = [];
      const alc = t.length ? vizinhasDoTerritorio(E, e) : LOC().map((l, i) => i).filter(i => !E.dono[i]);
      for (const j of alc) for (const a of acoesPossiveis(E, e, j)) if (a.slot !== "a2" && !a.falta) {
        let v = a.tipo === "conquistar" ? 6 : a.tipo === "disputar" ? 3.2 + (E.eq[E.dono[j]].pts > q.pts ? 1 : 0) : 1.5;
        v += this.valorMissao(e, j) * 2 + this.r() * 2; if (a.tipo === "explorar" && E.dono[j]) v -= 1;
        opcoes.push({ v, tipo: a.tipo, alvo: j });
      }
      opcoes.sort((a, b) => b.v - a.v); if (opcoes[0]) p.a1 = { tipo: opcoes[0].tipo, alvo: opcoes[0].alvo };
      const meus = t.map(j => ({ j, l: LOC()[j] }));
      const cuidar = meus.filter(({ j, l }) => !E.cuid[j] && temRec(rec, projetoDe(l).custo)).sort((a, b) => (b.l.riscos.inundacao === "alto" ? 2 : 0) + (b.l.riscos.massa === "alto" ? 1 : 0) - (a.l.riscos.inundacao === "alto" ? 2 : 0) - (a.l.riscos.massa === "alto" ? 1 : 0));
      const pobre = RECURSOS.filter(r => rec[r] === 0).length >= 2;
      const ganancia = this.bots[e]?.ganancia ?? (this.bots[e] = { ganancia: this.r() }).ganancia;
      if (cuidar.length && (E.equil < 60 || this.r() > 0.35)) p.a2 = { tipo: "cuidar", alvo: cuidar[0].j };
      else { const ex = meus.filter(({ j, l }) => !E.cuid[j] && !l.mata); if (ex.length && (pobre || ganancia > 0.6) && E.equil > 40) p.a2 = { tipo: "extrair", alvo: ex[Math.floor(this.r() * ex.length)].j }; }
      this.planos[e] = p; q.pronto = true;
    }
  }
  valorMissao(e, j) {
    const id = this.missoes[e], l = LOC()[j];
    if (id === "macacu") return l.rios.includes("Rio Macacu") ? 1 : 0;
    if (id === "guapiacu") return l.rios.includes("Rio Guapiaçu") ? 1 : 0;
    if (id === "bacia") return l.bacia === "Guapiaçu" ? 1 : 0;
    if (id === "fronteira") return l.municipios.length ? 1 : 0;
    if (id === "corredor") return l.mata ? 1 : 0.4;
    return 0.3;
  }
  prepararBots() {
    this.botResp = [];
    for (const d of Object.values(this.ocultos)) for (const p of d.pend) if (this.E.eq[p.eq].bot) {
      const acerto = { 1: 0.82, 2: 0.66, 3: 0.52 }[d.nivel || 2];
      const certo = this.r() < acerto, n = d.tipo === "toque" ? 0 : d.ops.length;
      const i = certo ? d.ok : (d.tipo === "toque" ? -2 : (d.ok + 1 + Math.floor(this.r() * (n - 1))) % n);
      this.botResp.push({ id: d.id, p, i, quando: this.agora() + 3500 + this.r() * (this.cfg.tDesafio * 600) });
    }
  }
  respostasBots(t) {
    for (const b of this.botResp || []) if (!b.feito && t > b.quando) { b.feito = true; const d = this.ocultos[b.id]; b.p.resp = b.i; b.p.t = t - d.ini; this.E.des[b.p.eq] = (this.E.des[b.p.eq] || []).map(x => x.id === b.id ? { ...x, respondeu: true } : x); this.publicar(); }
  }
  criseBots(t) {
    const E = this.E, c = E.crise; if (!c) return;
    if (!this.criseBot) this.criseBot = {};
    for (const [e, q] of Object.entries(E.eq)) {
      if (!q.bot) continue; const s = this.criseBot[E.rod + e] || (this.criseBot[E.rod + e] = { quando: t + 3000 + this.r() * 9000 });
      if (s.feito || t < s.quando) continue; s.feito = true;
      const rec = {}; for (const r of c.rec) { const falta = c.precisa[r] - (c.dado[r] || 0); rec[r] = Math.min(falta > 0 ? 2 : 0, q.rec[r] > 1 ? q.rec[r] - 1 : 0); }
      this.receber({ k: q.membros[0] || "__bot" + e, tipo: "contrib", rec, _eq: e });
      if (c.resp[e] == null) { c.resp[e] = this.r() < 0.7 ? 1 : 0; this.contarTema(c.tema, !!c.resp[e]); }
      this.publicar();
    }
  }
  botNeg(id) {
    const E = this.E, n = E.neg[id]; if (!n || n.estado !== "aberta") return;
    const darV = Object.values(n.dar).reduce((a, b) => a + b, 0), pedV = Object.values(n.pedir).reduce((a, b) => a + b, 0);
    const aceita = darV >= pedV && (!n.alianca || this.r() < 0.6);
    this.responderNeg(n.para, { id, aceita });
  }
}
// os bots não têm membros: a fila de crise usa _eq
const _rec = Anfitriao.prototype.receber;
Anfitriao.prototype.receber = function (a) {
  if (a._eq) { const q = this.E.eq[a._eq]; if (q && q.bot && a.tipo === "contrib") { const salva = q.membros; q.membros = [a.k]; _rec.call(this, a); q.membros = salva; return; } }
  return _rec.call(this, a);
};
