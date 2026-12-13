// ===== REGRAS DA PARTIDA (rodam no aparelho de quem criou a sala: o "anfitrião") =====
// O anfitrião sorteia os papéis, confere as ações (tarefas, sabotagens, isolamentos, votos), conta o tempo das crises,
// move os jogadores do computador e decide quem venceu. Os outros aparelhos só mostram o estado e enviam ações.
import * as M from "./motor.js?v=3";
const Q = () => window.QEP;
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const sorteia = l => l[Math.floor(Math.random() * l.length)];
const embaralha = l => { const r = l.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
export const R_VISAO = 22, R_NEBLINA = 9, R_USO = 6, R_ISOLAR = 3.2;
export const tarefaPorId = id => Q().tarefas.find(t => t.id === id);
export function locMaisPerto(x, z) { let m = null, d = 1e9; for (const l of M.D.locs) { const e = Math.hypot(l.x - x, l.y - z); if (e < d) { d = e; m = l; } } return m ? m.n : ""; }
export const PADRAO = { sab: 0, ntarefas: 5, discussao: 75, revelar: true, chatLivre: false, atlas: "livre", coolSab: 30, coolIso: 35, treino: false };

// sorteia uma lista de tarefas em lugares diferentes (uma de cada tipo, no máximo), com uma Tarefa do Atlas
export function sortearTarefas(n) {
  const porTipo = {}; for (const t of embaralha(Q().tarefas)) if (!porTipo[t.tipo]) porTipo[t.tipo] = t;
  let l = embaralha(Object.values(porTipo));
  // garante as quatro geoesferas
  const esf = ["hidrosfera", "litosfera", "atmosfera", "pirosfera"], esc = [];
  for (const e of esf) { const t = l.find(x => x.esfera === e && !esc.includes(x)); if (t) esc.push(t); }
  for (const t of l) if (esc.length < n && !esc.includes(t)) esc.push(t);
  const lista = esc.slice(0, n).map(t => ({ id: t.id, atlas: false }));
  const comAtlas = lista.filter(t => Q().atlas[t.id]); if (comAtlas.length) sorteia(comAtlas).atlas = true;
  return lista;
}

export class Anfitriao {
  constructor(rede, cod, aoMsg) {
    this.r = rede; this.cod = cod; this.P = `qep/salas/${cod}`; this.aoMsg = aoMsg || (() => {});
    this.jog = {}; this.pos = {}; this.papeis = {}; this.E = null; this.bots = new Map(); this.chat = [];
    this.sujo = false; this.ultEnvio = 0; this.ultPos = 0; this.subs = [];
  }
  agora() { return this.r.agora(); }
  ouvir() {
    this.subs.push(this.r.sub(`${this.P}/jogadores`, v => { this.jog = v || {}; }));
    this.subs.push(this.r.sub(`${this.P}/pos`, v => { const p = v || {}; for (const k in p) if (!this.bots.has(k)) this.pos[k] = p[k]; }));
    this.subs.push(this.r.sub(`${this.P}/chat`, v => { this.chat = Object.values(v || {}); }));
    this.subs.push(this.r.subFilhos(`${this.P}/acoes`, (id, a) => { this.r.remove(`${this.P}/acoes/${id}`); try { this.acao(a.k, a); } catch (e) { console.warn("ação", a, e); } }));
    this.tmr = setInterval(() => this.tick(), 200);
  }
  parar() { clearInterval(this.tmr); for (const u of this.subs) try { u(); } catch {} this.subs = []; }
  enviar(forcar) { const t = this.agora(); if (!forcar && (!this.sujo || t - this.ultEnvio < 250)) return; this.sujo = false; this.ultEnvio = t; this.r.set(`${this.P}/estado`, this.E); }
  marcar() { this.sujo = true; }
  ativos() { return Object.keys(this.papeis).filter(k => this.jog[k] && !this.E.fora[k]); }
  ehSab(k) { return this.papeis[k] && this.papeis[k].papel === "sabotador"; }
  livre(k) { return !this.E.fora[k] && !this.E.iso[k]; }   // pode falar, votar e ser isolado
  posDe(k) { const b = this.bots.get(k); return b ? b : this.pos[k] || Q().base; }
  pontos(k, n) { this.E.pontos[k] = (this.E.pontos[k] || 0) + n; }

  /* ------------------------------------------------------------ início */
  async iniciar(cfg) {
    const ks = Object.keys(this.jog).sort((a, b) => (this.jog[a].t || 0) - (this.jog[b].t || 0));
    const nSab = cfg.treino ? 0 : cfg.sab || (ks.length >= 8 ? 2 : 1);
    const sabs = new Set(embaralha(ks).slice(0, nSab));
    this.papeis = {};
    for (const k of ks) this.papeis[k] = { papel: sabs.has(k) ? "sabotador" : "guardiao", tarefas: sortearTarefas(cfg.treino ? 7 : cfg.ntarefas), feitas: {}, parceiros: sabs.has(k) ? [...sabs].filter(x => x !== k) : [], coolSab: this.agora() + 6000 + 15000, coolIso: this.agora() + 6000 + 25000 };
    const agora = this.agora();
    let peso = 0; for (const k of ks) if (!sabs.has(k)) for (const t of this.papeis[k].tarefas) peso += t.atlas ? 2 : 1;
    this.E = { fase: "papeis", inicio: agora, cfg, barra: 0, pol: 0, peso, feito: 0, dano: 0, sab: {}, marcas: [], iso: {}, fora: {}, emerg: {}, reuniao: null, resultado: null, neblinaAte: 0, pontos: {}, feitas: {}, ate: agora + 6000, nSab };
    for (const k of ks) if (k.includes("_bot")) this.bots.set(k, new Bot(this, k));
    const up = {}; for (const k of ks) up[k] = this.papeis[k];
    await this.r.set(`${this.P}/papeis`, up);
    await this.r.remove(`${this.P}/chat`);
    await this.r.update(`${this.P}/info`, { estado: "jogo" });
    this.enviar(true);
  }
  // outro aparelho assume a partida (quem criou a sala saiu)
  async retomar() {
    this.E = await this.r.ler(`${this.P}/estado`); this.papeis = (await this.r.ler(`${this.P}/papeis`)) || {};
    const E = this.E; for (const c of ["sab", "iso", "fora", "emerg", "pontos", "feitas"]) E[c] = E[c] || {}; E.marcas = E.marcas || []; if (E.reuniao) E.reuniao.votos = E.reuniao.votos || {};
    for (const o of Object.values(E.sab)) { o.partes = o.partes || {}; o.juntos = o.juntos || {}; }
    for (const pp of Object.values(this.papeis)) { pp.feitas = pp.feitas || {}; pp.parceiros = pp.parceiros || []; pp.tarefas = pp.tarefas || []; }
    this.jog = (await this.r.ler(`${this.P}/jogadores`)) || {}; const p = (await this.r.ler(`${this.P}/pos`)) || {};
    for (const k in this.jog) if (k.includes("_bot")) { const b = new Bot(this, k); if (p[k]) { b.x = p[k].x; b.z = p[k].z; } this.bots.set(k, b); }
    for (const k in p) if (!this.bots.has(k)) this.pos[k] = p[k];
  }

  /* ------------------------------------------------------------ ações */
  acao(k, a) {
    const E = this.E; if (!E || E.fase === "fim") return; const pp = this.papeis[k], agora = this.agora();
    if (a.tipo === "voto") return this.votar(k, a.alvo);
    if (E.fase !== "jogo" || !pp || (E.fora[k] && a.tipo !== "tarefa")) return;
    const p = this.posDe(k);
    if (a.tipo === "tarefa") {
      if (pp.papel !== "guardiao") return;
      const t = pp.tarefas.find(x => x.id === a.id), T = tarefaPorId(a.id); if (!t || pp.feitas[a.id] || !T) return;
      if (dist(p, T) > R_USO + 3) return;
      pp.feitas[a.id] = true; E.feito += t.atlas ? 2 : 1; E.feitas[k] = (E.feitas[k] || 0) + 1;
      this.pontos(k, t.atlas ? 200 : 100);
      this.r.update(`${this.P}/papeis/${k}/feitas`, { [a.id]: true }); this.barra(); this.marcar();
    } else if (a.tipo === "sabotar") this.sabotar(k, a.s);
    else if (a.tipo === "resolver") this.resolver(k, a.sid, a.parte);
    else if (a.tipo === "isolar") this.isolar(k, a.alvo);
    else if (a.tipo === "reportar") { if (!this.livre(k)) return; this.reportar(k, a); }
    else if (a.tipo === "emergencia") {
      if (!this.livre(k) || E.emerg[k] || dist(p, Q().base) > R_USO + 4 || agora - (E.voltou || 0) < 15000) return;
      E.emerg[k] = 1; this.reuniao(k, "emergencia");
    }
  }
  barra() { const E = this.E; E.barra = Math.max(0, Math.min(100, E.peso ? (E.feito / E.peso * 100) - E.dano : 0)); }
  sabotar(k, s) {
    const E = this.E, pp = this.papeis[k], S = Q().sabotagens[s], agora = this.agora(); if (!S || !pp || pp.papel !== "sabotador" || agora < pp.coolSab) return;
    const ativas = Object.values(E.sab);
    if ((S.crise || s === "neblina") && ativas.some(x => Q().sabotagens[x.tipo].crise || x.tipo === "neblina")) return this.aoMsg(k, "Já há uma crise acontecendo.");
    if (ativas.some(x => x.tipo === s)) return this.aoMsg(k, "Essa sabotagem já está ativa.");
    const p = this.posDe(k); let lugar;
    if (S.crise || s === "neblina") lugar = sorteia(S.onde);
    else { const perto = S.onde.map(o => [o, dist(o, p)]).sort((a, b) => a[1] - b[1])[0]; if (!perto || perto[1] > 60) return this.aoMsg(k, "Chegue mais perto de um lugar dessa sabotagem."); lugar = perto[0]; }
    const sid = s + "_" + Math.round(agora / 1000).toString(36);
    const o = { tipo: s, x: lugar.x, z: lugar.z, lugar: lugar.lugar, t: agora, partes: {}, juntos: {} };
    if (S.crise) o.fim = agora + S.crise * 1000;
    if (s === "neblina") { o.fim = agora + S.dura * 1000; E.neblinaAte = o.fim; }
    if (s === "assoreamento") o.sirene = lugar.sirene;
    if (s === "desmatamento") { E.dano += S.tiraBarra; this.barra(); }
    E.sab[sid] = o; E.pol = Math.min(100, E.pol + S.ganho);
    E.marcas.push({ tipo: s, x: o.x, z: o.z, lugar: o.lugar, t: agora - E.inicio });
    pp.coolSab = agora + E.cfg.coolSab * 1000; this.r.update(`${this.P}/papeis/${k}`, { coolSab: pp.coolSab });
    this.pontos(k, 60); this.marcar();
    for (const b of this.bots.values()) b.soube(o, sid);
  }
  resolver(k, sid, parte) {
    const E = this.E, o = E.sab[sid]; if (!o) return; const S = Q().sabotagens[o.tipo], p = this.posDe(k), agora = this.agora();
    if (o.tipo === "assoreamento") {
      if (parte === "sirene") { const T = tarefaPorId(o.sirene); if (!T || dist(p, T) > R_USO + 3) return; o.partes.sirene = k; }
      else { if (dist(p, o) > R_USO + 3) return; o.partes.desobstruir = k; }
      this.marcar(); if (!(o.partes.sirene && o.partes.desobstruir)) return;
    } else if (o.tipo === "queimada") {
      if (dist(p, o) > R_USO + 3) return;
      o.juntos[k] = agora; const juntos = Object.entries(o.juntos).filter(([, t]) => agora - t < 4500);
      this.marcar(); if (juntos.length < (S.juntos || 2)) return;
    } else if (o.tipo === "neblina") { if (dist(p, o) > R_USO + 3) return; E.neblinaAte = 0; }
    else if (dist(p, o) > R_USO + 3) return;
    // resolvida
    const quem = o.tipo === "queimada" ? Object.keys(o.juntos) : o.tipo === "assoreamento" ? [o.partes.sirene, o.partes.desobstruir] : [k];
    for (const q of new Set(quem)) if (q && !this.ehSab(q)) this.pontos(q, S.crise ? 150 : 80);
    if (o.tipo === "desmatamento") { E.dano = Math.max(0, E.dano - S.tiraBarra); this.barra(); }
    E.pol = Math.max(0, E.pol - S.ganho / 2);
    const m = E.marcas.slice().reverse().find(x => x.tipo === o.tipo && x.x === o.x && x.z === o.z && !x.ok); if (m) m.ok = agora - E.inicio;
    delete E.sab[sid]; this.marcar();
  }
  isolar(k, alvo) {
    const E = this.E, pp = this.papeis[k], agora = this.agora();
    if (!pp || pp.papel !== "sabotador" || agora < pp.coolIso || !this.papeis[alvo] || this.ehSab(alvo) || !this.livre(alvo)) return;
    const pa = this.posDe(alvo), pk = this.posDe(k); if (dist(pa, pk) > R_ISOLAR + 1) return;
    if (!this.sozinho(alvo, k)) return this.aoMsg(k, "Tem alguém por perto: não dá para isolar agora.");
    E.iso[alvo] = { x: pa.x, z: pa.z, t: agora - E.inicio, lugar: locMaisPerto(pa.x, pa.z) };
    E.marcas.push({ tipo: "iso", x: pa.x, z: pa.z, lugar: E.iso[alvo].lugar, t: agora - E.inicio, k: alvo });
    pp.coolIso = agora + E.cfg.coolIso * 1000; this.r.update(`${this.P}/papeis/${k}`, { coolIso: pp.coolIso });
    this.pontos(k, 100); this.marcar();
    for (const b of this.bots.values()) b.viuIsolamento(alvo, k, pa);
  }
  sozinho(alvo, sab) {
    const pa = this.posDe(alvo);
    for (const q of this.ativos()) { if (q === alvo || q === sab || this.E.iso[q]) continue; if (dist(this.posDe(q), pa) < R_VISAO) return false; }
    return true;
  }
  reportar(k, a) {
    const E = this.E, p = this.posDe(k);
    if (a.alvo && E.iso[a.alvo] && !E.iso[a.alvo].rep && dist(p, E.iso[a.alvo]) < R_USO + 4) { E.iso[a.alvo].rep = 1; return this.reuniao(k, "isolado", a.alvo); }
    if (a.sid && E.sab[a.sid] && dist(p, E.sab[a.sid]) < R_USO + 6) { E.sab[a.sid].rep = 1; return this.reuniao(k, "sabotagem", a.sid); }
  }
  reuniao(k, motivo, alvo = null) {
    const E = this.E, agora = this.agora();
    E.fase = "reuniao"; E.reuniao = { por: k, motivo, alvo, ini: agora, ate: agora + E.cfg.discussao * 1000, votos: {} };
    this.r.remove(`${this.P}/chat`); this.marcar(); this.enviar(true);
    for (const b of this.bots.values()) b.naReuniao();
  }
  votar(k, alvo) {
    const E = this.E; if (E.fase !== "reuniao" || !this.livre(k) || !this.papeis[k] || E.reuniao.votos[k]) return;
    if (alvo !== "pular" && (!this.papeis[alvo] || E.fora[alvo])) return;
    E.reuniao.votos[k] = alvo; this.marcar();
  }
  fecharReuniao() {
    const E = this.E, R = E.reuniao, agora = this.agora(), cont = {};
    for (const v of Object.values(R.votos)) cont[v] = (cont[v] || 0) + 1;
    const ord = Object.entries(cont).sort((a, b) => b[1] - a[1]);
    let sai = null; if (ord.length && ord[0][0] !== "pular" && (ord.length === 1 || ord[0][1] > ord[1][1])) sai = ord[0][0];
    const era = sai ? this.papeis[sai].papel : null;
    if (sai) { E.fora[sai] = 1; E.marcas.push({ tipo: "voto", k: sai, t: agora - E.inicio }); }
    for (const [q, v] of Object.entries(R.votos)) if (v !== "pular" && this.ehSab(v) && !this.ehSab(q)) this.pontos(q, 150);
    for (const q of Object.keys(this.papeis)) if (this.ehSab(q) && !E.fora[q]) this.pontos(q, 50);
    E.resultado = { sai, era: E.cfg.revelar ? era : null, votos: cont, ate: agora + 7000 };
    // a reunião pausa o jogo: crises e esperas andam para frente
    const pausa = agora - R.ini;
    for (const o of Object.values(E.sab)) if (o.fim) o.fim += pausa + 7000;
    if (E.neblinaAte) E.neblinaAte += pausa + 7000;
    for (const k of Object.keys(this.papeis)) { const pp = this.papeis[k]; if (pp.papel === "sabotador") { pp.coolSab = Math.max(pp.coolSab + pausa, agora + 15000); pp.coolIso = Math.max(pp.coolIso + pausa, agora + 22000); this.r.update(`${this.P}/papeis/${k}`, { coolSab: pp.coolSab, coolIso: pp.coolIso }); } }
    E.fase = "resultado"; E.reuniao = null; this.marcar(); this.enviar(true);
  }

  /* ------------------------------------------------------------ relógio */
  tick() {
    const E = this.E; if (!E || E.fase === "fim") return; const agora = this.agora(), dt = 0.2;
    if (E.fase === "papeis" && agora >= E.ate) { E.fase = "jogo"; E.voltou = agora; this.marcar(); }
    if (E.fase === "resultado" && agora >= E.resultado.ate) { E.fase = "jogo"; E.voltou = agora; E.resultado = null; this.marcar(); for (const b of this.bots.values()) b.voltar(); this.vitoria(); }
    if (E.fase === "reuniao") {
      const R = E.reuniao, votantes = this.ativos().filter(k => this.livre(k));
      if (agora >= R.ate || (votantes.every(k => R.votos[k]) && agora - R.ini > 8000)) this.fecharReuniao();
    }
    if (E.fase === "jogo") {
      for (const [sid, o] of Object.entries(E.sab)) {
        const S = Q().sabotagens[o.tipo];
        if (S.porSeg) { E.pol = Math.min(100, E.pol + S.porSeg * dt * (o.tipo === "areia" ? 1 + (agora - o.t) / 60000 : 1)); this.sujo = true; }
        if (o.tipo === "neblina" && agora >= o.fim) { delete E.sab[sid]; E.neblinaAte = 0; this.marcar(); }
        if (o.tipo === "quintal" && !o.virou && agora - o.t > S.viraCrise * 1000 && !Object.values(E.sab).some(x => Q().sabotagens[x.tipo].crise)) {
          o.virou = 1; const Sq = Q().sabotagens.queimada, onde = Sq.onde.map(w => [w, dist(w, o)]).sort((a, b) => a[1] - b[1])[0][0];
          const nid = "queimada_" + Math.round(agora / 1000).toString(36);
          E.sab[nid] = { tipo: "queimada", x: onde.x, z: onde.z, lugar: onde.lugar, t: agora, fim: agora + Sq.crise * 1000, partes: {}, juntos: {}, deQuintal: 1 };
          E.marcas.push({ tipo: "queimada", x: onde.x, z: onde.z, lugar: onde.lugar, t: agora - E.inicio }); E.pol = Math.min(100, E.pol + Sq.ganho); this.marcar();
          for (const b of this.bots.values()) b.soube(E.sab[nid], nid);
        }
      }
      for (const b of this.bots.values()) b.passo(dt);
      this.vitoria();
    }
    // posições dos jogadores do computador
    if (this.bots.size && agora - this.ultPos > 220) { this.ultPos = agora; const up = {}; for (const [k, b] of this.bots) up[k] = b.posicao(); this.r.update(`${this.P}/pos`, up); }
    this.enviar();
  }
  vitoria() {
    const E = this.E; if (E.fase !== "jogo") return; const agora = this.agora();
    const ks = this.ativos(), sabs = ks.filter(k => this.ehSab(k)), guard = ks.filter(k => !this.ehSab(k) && !E.iso[k]);
    let v = null, motivo = "";
    if (E.barra >= 99.99) { v = "guardioes"; motivo = "As tarefas ambientais foram concluídas."; }
    else if (!E.cfg.treino && E.nSab && !sabs.length) { v = "guardioes"; motivo = "O Sabotador foi descoberto na votação."; }
    else if (E.pol >= 100) { v = "sabotador"; motivo = "O índice de poluição chegou a 100%."; }
    else { const c = Object.values(E.sab).find(o => o.fim && Q().sabotagens[o.tipo].crise && agora >= o.fim); if (c) { v = "sabotador"; motivo = c.tipo === "queimada" ? `A queimada em ${c.lugar} não foi apagada a tempo.` : `O alagamento em ${c.lugar} não foi contido a tempo.`; } }
    if (!v && !E.cfg.treino && E.nSab && sabs.length && guard.length <= sabs.length) { v = "sabotador"; motivo = "Restaram poucos Guardiões ativos."; }
    if (!v) return;
    E.fase = "fim"; E.vencedor = v; E.motivo = motivo; E.fimT = agora - E.inicio;
    for (const k of Object.keys(this.papeis)) { const sab = this.ehSab(k); if ((v === "sabotador") === sab) this.pontos(k, sab ? 400 : 300); }
    E.papeisFim = {}; for (const k in this.papeis) E.papeisFim[k] = this.papeis[k].papel;
    this.r.update(`${this.P}/info`, { estado: "fim" }); this.marcar(); this.enviar(true);
  }
}

/* ================================================================== JOGADORES DO COMPUTADOR */
class Bot {
  constructor(H, k) {
    this.H = H; this.k = k; const b = Q().base, i = parseInt(k.split("_bot")[1]) || 0;
    this.x = b.x + Math.cos(i * 1.3) * 3; this.z = b.z + Math.sin(i * 1.3) * 3; this.f = "frente"; this.fl = 0; this.anda = 0;
    this.alvo = null; this.espera = 0; this.suspeita = {}; this.falou = 0; this.vel = 9 + Math.random() * 1.5; this.missao = null; this.memoria = [];
  }
  get pp() { return this.H.papeis[this.k]; }
  posicao() { return { x: Math.round(this.x * 10) / 10, z: Math.round(this.z * 10) / 10, f: this.f, fl: this.fl, a: this.anda, t: this.H.agora() }; }
  voltar() { const b = Q().base, i = parseInt(this.k.split("_bot")[1]) || 0; this.x = b.x + Math.cos(i * 1.3) * 3; this.z = b.z + Math.sin(i * 1.3) * 3; this.alvo = null; this.missao = null; this.espera = 1 + Math.random() * 2; }
  ir(x, z) { this.alvo = { x, z }; }
  // anda em linha reta; atalhos para distâncias grandes
  andar(dt) {
    if (!this.alvo) { this.anda = 0; return true; }
    const dx = this.alvo.x - this.x, dz = this.alvo.z - this.z, d = Math.hypot(dx, dz);
    if (d < 1.5) { this.anda = 0; this.alvo = null; return true; }
    if (d > 140 && !this.viaAtalho) {
      const sab = this.pp && this.pp.papel === "sabotador";
      let melhor = null, ganho = d * 0.7;
      for (const a of Q().atalhos) { if (a.sab && !sab) continue; for (const [e, s] of [[a.a, a.b], [a.b, a.a]]) { const c = Math.hypot(e.x - this.x, e.z - this.z) + Math.hypot(this.alvo.x - s.x, this.alvo.z - s.z); if (c < ganho) { ganho = c; melhor = [e, s]; } } }
      if (melhor) { this.viaAtalho = { e: melhor[0], s: melhor[1], fim: this.alvo }; this.alvo = { x: melhor[0].x, z: melhor[0].z }; return false; }
    }
    const v = Math.min(d, this.vel * dt), nx = this.x + dx / d * v, nz = this.z + dz / d * v;
    if (M.dentro(nx, nz)) { this.x = nx; this.z = nz; } else if (M.dentro(nx, this.z)) this.x = nx; else if (M.dentro(this.x, nz)) this.z = nz; else { this.x = nx; this.z = nz; }
    this.anda = 1; if (Math.abs(dx) > Math.abs(dz) * 0.7) { this.f = "lado"; this.fl = dx < 0 ? 1 : 0; } else this.f = dz < 0 ? "costas" : "frente";
    if (this.viaAtalho && Math.hypot(this.viaAtalho.e.x - this.x, this.viaAtalho.e.z - this.z) < 1.6) { this.x = this.viaAtalho.s.x; this.z = this.viaAtalho.s.z; this.alvo = this.viaAtalho.fim; this.viaAtalho = null; }
    return false;
  }
  soube(o, sid) {
    // quem estava perto da sabotagem nos últimos segundos fica suspeito
    for (const q of Object.keys(this.H.papeis)) { if (q === this.k) continue; const p = this.H.posDe(q); if (Math.hypot(p.x - o.x, p.z - o.z) < 40 && Math.hypot(p.x - this.x, p.z - this.z) < R_VISAO) this.suspeita[q] = (this.suspeita[q] || 0) + 1; }
  }
  viuIsolamento(alvo, quem, p) {
    if (alvo === this.k || this.H.E.iso[this.k]) return;
    if (Math.hypot(p.x - this.x, p.z - this.z) < R_VISAO * 1.2) this.suspeita[quem] = (this.suspeita[quem] || 0) + 5;
  }
  passo(dt) {
    const H = this.H, E = H.E, pp = this.pp; if (!pp || E.fora[this.k]) { this.anda = 0; return; }
    const agora = H.agora(), sab = pp.papel === "sabotador";
    if (this.espera > 0) { this.espera -= dt; this.anda = 0; if (this.espera <= 0 && this.aoTerminar) { const f = this.aoTerminar; this.aoTerminar = null; f(); } return; }
    // reportar rádio de Guardião isolado
    if (!sab && H.livre(this.k)) for (const [q, i] of Object.entries(E.iso)) if (!i.rep && Math.hypot(i.x - this.x, i.z - this.z) < 8) { H.acao(this.k, { tipo: "reportar", alvo: q }); return; }
    if (sab) return this.passoSabotador(dt, agora);
    // crises: corre para ajudar
    const crise = Object.entries(E.sab).find(([, o]) => Q().sabotagens[o.tipo].crise);
    if (crise && (!this.missao || this.missao.sid !== crise[0])) {
      const [sid, o] = crise; let x = o.x, z = o.z, parte = null;
      if (o.tipo === "assoreamento") { const outros = [...H.bots.values()].filter(b => b.missao && b.missao.sid === sid && b.missao.parte === "desobstruir").length; if (outros) { const T = tarefaPorId(o.sirene); x = T.x; z = T.z; parte = "sirene"; } else parte = "desobstruir"; }
      if (Math.hypot(x - this.x, z - this.z) < 320 || Math.random() < 0.5) { this.missao = { sid, parte }; this.ir(x + Math.random() * 2 - 1, z + Math.random() * 2 - 1); }
    }
    if (this.missao) {
      const o = E.sab[this.missao.sid]; if (!o) { this.missao = null; return; }
      if (this.andar(dt)) {
        if (o.tipo === "queimada") { H.acao(this.k, { tipo: "resolver", sid: this.missao.sid }); this.espera = 1.2; }
        else { this.espera = 4 + Math.random() * 4; const m = this.missao; this.aoTerminar = () => { H.acao(this.k, { tipo: "resolver", sid: m.sid, parte: m.parte }); this.missao = null; }; }
      }
      return;
    }
    // sabotagens simples por perto
    const perto = Object.entries(E.sab).find(([, o]) => !Q().sabotagens[o.tipo].crise && o.tipo !== "neblina" && Math.hypot(o.x - this.x, o.z - this.z) < 45);
    if (perto) { this.missao = { sid: perto[0] }; this.ir(perto[1].x, perto[1].z); return; }
    // tarefas: a mais perta ainda não feita
    if (!this.alvo) {
      const falta = pp.tarefas.filter(t => !pp.feitas[t.id]).map(t => tarefaPorId(t.id)).filter(Boolean);
      if (!falta.length) { const b = Q().base; this.ir(b.x + Math.random() * 30 - 15, b.z + Math.random() * 30 - 15); return; }
      falta.sort((a, b) => Math.hypot(a.x - this.x, a.z - this.z) - Math.hypot(b.x - this.x, b.z - this.z));
      this.tarefa = falta[0]; this.ir(this.tarefa.x + Math.random() * 2 - 1, this.tarefa.z + Math.random() * 2 - 1);
    }
    if (this.andar(dt) && this.tarefa) { const t = this.tarefa; this.tarefa = null; this.espera = 6 + Math.random() * 8; this.aoTerminar = () => H.acao(this.k, { tipo: "tarefa", id: t.id }); }
  }
  passoSabotador(dt, agora) {
    const H = this.H, E = H.E, pp = this.pp;
    // isolar: alguém sozinho bem perto
    if (agora >= pp.coolIso && !E.iso[this.k]) {
      const vit = Object.keys(H.papeis).filter(q => !H.ehSab(q) && H.livre(q) && H.sozinho(q, this.k)).map(q => [q, H.posDe(q)]).sort((a, b) => Math.hypot(a[1].x - this.x, a[1].z - this.z) - Math.hypot(b[1].x - this.x, b[1].z - this.z))[0];
      if (vit) { const d = Math.hypot(vit[1].x - this.x, vit[1].z - this.z); if (d < R_ISOLAR) { H.acao(this.k, { tipo: "isolar", alvo: vit[0] }); this.alvo = null; this.espera = 0.5; return; } if (d < 70) { this.ir(vit[1].x, vit[1].z); this.andar(dt); return; } }
    }
    // sabotar de vez em quando
    if (agora >= pp.coolSab && Math.random() < 0.015) {
      const tipos = Object.keys(Q().sabotagens).filter(s => !Object.values(E.sab).some(o => o.tipo === s));
      const perto = tipos.filter(s => { const S = Q().sabotagens[s]; return S.crise || s === "neblina" ? Math.random() < 0.35 : S.onde.some(o => Math.hypot(o.x - this.x, o.z - this.z) < 60); });
      if (perto.length) H.acao(this.k, { tipo: "sabotar", s: sorteia(perto) });
    }
    // finge tarefas
    if (!this.alvo) { const t = tarefaPorId(sorteia(pp.tarefas).id); this.ir(t.x + Math.random() * 6 - 3, t.z + Math.random() * 6 - 3); }
    if (this.andar(dt)) this.espera = 4 + Math.random() * 6;
  }
  naReuniao() {
    const H = this.H, E = H.E; if (!H.livre(this.k)) return;
    const meu = locMaisPerto(this.x, this.z), nomes = q => (H.jog[q] || {}).nome || "alguém";
    const falas = [`Onde eu estava: ${meu}.`];
    const sab = H.ehSab(this.k);
    const top = Object.entries(this.suspeita).filter(([q]) => H.papeis[q] && !E.fora[q] && q !== this.k).sort((a, b) => b[1] - a[1])[0];
    if (!sab && top && top[1] >= 3) falas.push(`Desconfio de ${nomes(top[0])}.`);
    else if (!sab && top && top[1] >= 1) falas.push(`Vi ${nomes(top[0])} neste lugar: ${locMaisPerto(H.posDe(top[0]).x, H.posDe(top[0]).z)}.`);
    else if (sab && Math.random() < 0.5) { const g = Object.keys(H.papeis).filter(q => !H.ehSab(q) && H.livre(q)); if (g.length) falas.push(`Desconfio de ${nomes(sorteia(g))}.`); }
    else falas.push("Não vi ninguém.");
    falas.forEach((f, i) => setTimeout(() => H.r.push(`${H.P}/chat`, { k: this.k, txt: f, t: H.agora() }), 2500 + i * 3500 + Math.random() * 3000));
    setTimeout(() => {
      if (!H.E || H.E.fase !== "reuniao") return;
      let voto = "pular";
      if (!sab && top && top[1] >= 3) voto = top[0];
      else {
        // segue as acusações do chat
        const ac = {}; for (const m of H.chat) { const mm = /Desconfio de (.+)\.$/.exec(m.txt || ""); if (mm) { const q = Object.keys(H.jog).find(x => H.jog[x].nome === mm[1]); if (q && q !== this.k) ac[q] = (ac[q] || 0) + 1; } }
        const s = Object.entries(ac).sort((a, b) => b[1] - a[1])[0];
        if (s && s[1] >= 2 && !(sab && H.ehSab(s[0]))) voto = s[0];
      }
      H.votar(this.k, voto);
    }, Math.min(H.E.cfg.discussao * 1000 - 3000, 14000 + Math.random() * 20000));
  }
}
