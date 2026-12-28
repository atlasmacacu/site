// Conquista de Macacu · gerador de desafios
// Cada desafio vem das fichas das localidades (mapas do Atlas) ou do banco temático (Expedição e Quem está poluindo?).
// Formato: { tipo, nivel, q, ops: [4 textos], ok: índice certo, ex: explicação, pag: página do Atlas, campo: missão de campo }
// Desafio "toque": o Pesquisador toca no mapa (ops vazio, alvo = nome da localidade certa).
(function () {
  const L = () => window.CQ_LOC, PG = () => window.CQ_PAG;
  const por = n => L().find(l => l.nome === n);
  // gerador pseudoaleatório com semente (o anfitrião e os testes repetem o mesmo sorteio)
  function rng(seed) { let s = ((seed >>> 0) * 2654435761 >>> 0) || 1; const f = () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; for (let i = 0; i < 8; i++) f(); return f; }
  const pega = (r, a) => a[Math.floor(r() * a.length)];
  const embaralha = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const dist = (a, b) => Math.hypot(a.cx - b.cx, a.cy - b.cy);
  const perto = (alvo, filtro, n) => L().filter(l => l.nome !== alvo.nome && filtro(l)).sort((a, b) => dist(a, alvo) - dist(b, alvo)).slice(0, n);
  function montar(r, certo, erradas, extra) {
    const ops = embaralha(r, [certo, ...erradas.slice(0, 3)]);
    return Object.assign({ ops, ok: ops.indexOf(certo) }, extra);
  }
  const RELEVO_CURTO = { "Planícies de Inundação (várzeas)": "Planícies de inundação (várzeas)", "Planícies Fluviomarinhas (brejos)": "Planícies fluviomarinhas (brejos)", "Baixadas Alúvio-Coluvionares": "Baixadas alúvio-coluvionares", "Rampas de Alúvio-Colúvio": "Rampas de alúvio-colúvio", "Rampas de Colúvio com depósito de Tálus": "Rampas de colúvio com tálus", "Escarpas da Serra dos Órgãos": "Escarpas da Serra dos Órgãos", "Domínio Serrano": "Domínio serrano", "Morros Altos": "Morros altos", "Morros Baixos": "Morros baixos", "Colinas": "Colinas", "Altos Platôs": "Altos platôs" };
  const USO_CURTO = { "Floresta (Mata Atlântica)": "Floresta (Mata Atlântica)", "Agropasto": "Agropasto (lavouras e pastos)", "Área urbana": "Área urbana", "Área úmida (brejo)": "Área úmida (brejo)", "Afloramento rochoso": "Afloramento rochoso" };
  const MUNIS = ["Teresópolis", "Nova Friburgo", "Silva Jardim", "Rio Bonito", "Tanguá", "Itaboraí", "Guapimirim"];
  const semNome = (t, nome) => t.replace(new RegExp(nome.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), "esta localidade");
  const direcao = (a, b) => { const dx = b.cx - a.cx, dy = b.cy - a.cy, ang = Math.atan2(-dy, dx) * 180 / Math.PI; const d = ["leste", "nordeste", "norte", "noroeste", "oeste", "sudoeste", "sul", "sudeste"]; return d[Math.round(((ang + 360) % 360) / 45) % 8]; };

  // ---- tipos de desafio sobre uma localidade ----
  const TIPOS = {
    limite: { nivel: 1, fator: 0.45, ok: a => a.vizinhas.length > 0, f(r, a) {
      const certo = pega(r, a.vizinhas), errs = perto(a, l => !a.vizinhas.includes(l.nome), 8).map(l => l.nome);
      return montar(r, certo, embaralha(r, errs), { q: `Qual destas localidades faz limite com ${a.nome}?`, ex: `${certo} faz limite com ${a.nome} no mapa de localidades.`, pag: PG().localidades, campo: true });
    } },
    bacia: { nivel: 1, ok: a => !!a.bacia, f(r, a) {
      const ops = ["Rio Macacu", "Rio Guapiaçu", "Rio São João"], certo = "Rio " + a.bacia;
      const e = ops.filter(o => o !== certo); e.push("Rio Paraíba do Sul");
      return montar(r, certo, e, { q: `A maior parte de ${a.nome} fica na bacia de qual rio?`, ex: `${a.nome} fica principalmente na bacia do rio ${a.bacia}.`, pag: PG().bacias });
    } },
    uso: { nivel: 1, ok: a => !!a.uso, f(r, a) {
      const certo = USO_CURTO[a.uso] || a.uso, e = Object.values(USO_CURTO).filter(o => o !== certo);
      const pc = Math.round(Math.max(...Object.values(a.usos)) * 100);
      return montar(r, certo, embaralha(r, e), { q: `No mapa de uso e cobertura do solo, o que ocupa a maior parte de ${a.nome}?`, ex: `${certo}: cerca de ${pc}% da área de ${a.nome}.`, pag: PG().uso });
    } },
    relevo: { nivel: 2, ok: a => !!RELEVO_CURTO[a.relevo], f(r, a) {
      const certo = RELEVO_CURTO[a.relevo], e = Object.values(RELEVO_CURTO).filter(o => o !== certo && !Object.keys(a.relevos).some(k => RELEVO_CURTO[k] === o));
      return montar(r, certo, embaralha(r, e), { q: `Qual padrão de relevo ocupa a maior parte de ${a.nome}?`, ex: `Em ${a.nome} predominam ${certo.toLowerCase()}.`, pag: PG().relevo });
    } },
    risco: { nivel: 2, ok: () => true, f(r, a) {
      const i = a.riscos.inundacao, m = a.riscos.massa;
      const alto = i === "alto" && m === "alto" ? "Inundação e movimento de massa" : i === "alto" ? "Inundação" : m === "alto" ? "Movimento de massa (deslizamento)" : "Nenhum dos dois em grau alto";
      const ops = ["Inundação", "Movimento de massa (deslizamento)", "Inundação e movimento de massa", "Nenhum dos dois em grau alto"];
      return montar(r, alto, ops.filter(o => o !== alto), { q: `No mapa de suscetibilidade a riscos, qual risco aparece em grau alto em boa parte de ${a.nome}?`, ex: `${a.nome}: inundação ${i}, movimento de massa ${m}. As inundações atingem as planícies; os deslizamentos, as encostas da serra.`, pag: PG().riscos });
    } },
    municipio: { nivel: 2, ok: a => a.municipios.length > 0, f(r, a) {
      const certo = pega(r, a.municipios), e = embaralha(r, MUNIS.filter(m => !a.municipios.includes(m)));
      return montar(r, certo, e, { q: `${a.nome} faz limite com qual município vizinho?`, ex: `${a.nome} faz limite com ${a.municipios.join(", ")}.`, pag: PG().localidades, campo: true });
    } },
    rio: { nivel: 2, ok: a => a.afluentes.length + a.rios.length > 0, f(r, a) {
      const meus = [...a.rios, ...a.afluentes], certo = pega(r, meus);
      const outros = [...new Set(L().filter(l => dist(l, a) > 120).flatMap(l => [...l.rios, ...l.afluentes]))].filter(x => !meus.includes(x));
      return montar(r, certo, embaralha(r, outros), { q: `Qual destes rios ou córregos passa por ${a.nome}?`, ex: `${certo} passa por ${a.nome}, no mapa de hidrografia.`, pag: PG().hidrografia, campo: true });
    } },
    dica: { nivel: 2, fator: 0.8, ok: a => a.dica && a.dica.length > 20, f(r, a) {
      const e = perto(a, () => true, 6).map(l => l.nome);
      return montar(r, a.nome, embaralha(r, e), { q: `Que localidade sou eu? "${semNome(a.dica, a.nome)}"`, ex: a.dica, pag: PG().localidades });
    } },
    altitude: { nivel: 3, ok: a => a.alt[2] > 0, f(r, a) {
      const faixa = h => h < 250 ? "Abaixo de 250 m" : h < 600 ? "Entre 250 e 600 m" : h < 1000 ? "Entre 600 e 1.000 m" : "Acima de 1.000 m";
      const certo = faixa(a.alt[2]), ops = ["Abaixo de 250 m", "Entre 250 e 600 m", "Entre 600 e 1.000 m", "Acima de 1.000 m"];
      return montar(r, certo, ops.filter(o => o !== certo), { q: `Até que altitude chega o ponto mais alto de ${a.nome}?`, ex: `O ponto mais alto de ${a.nome} chega a cerca de ${a.alt[2].toLocaleString("pt-BR")} m. Os degraus do relevo vão da baixada (50 a 250 m) ao alto da serra (acima de 1.000 m).`, pag: PG().relevo });
    } },
    clima: { nivel: 3, ok: a => a.climas && a.climas.length > 0, f(r, a) {
      const C = ["Tropical semisseco", "Tropical subúmido", "Tropical úmido", "Subtropical úmido", "Subtropical frio"], certo = a.clima;
      return montar(r, certo, embaralha(r, C.filter(c => c !== certo)), { q: `Qual é a unidade climática mais fria que aparece em ${a.nome}?`, ex: `Em ${a.nome} aparecem: ${a.climas.join(", ")}. Quanto mais alto, mais frio.`, pag: PG().clima });
    } },
    contagem: { nivel: 3, ok: a => a.vizinhas.length >= 2, f(r, a) {
      const n = a.vizinhas.length, ops = [n, n + 1, n - 1, n + 2].map(String);
      return montar(r, String(n), ops.slice(1), { q: `No mapa de localidades, com quantas localidades ${a.nome} faz limite?`, ex: `${a.nome} faz limite com ${n}: ${a.vizinhas.join(", ")}.`, pag: PG().localidades, campo: true });
    } },
    atlas: { nivel: 2, fator: 0.9, ok: () => cartoes().length > 20, f(r, a) {
      // cartões do Palavras do Atlas: prefere os que falam da localidade; esconde a palavra no texto
      const todos = cartoes(), daqui = todos.filter(c => semAc(c.cartao).includes(semAc(a.nome)));
      let c, txt;
      for (let k = 0; k < 8; k++) {   // evita cartões em que a palavra aparece de outro jeito (lixão/lixões)
        c = pega(r, daqui.length && r() < 0.7 ? daqui : todos); txt = esconder(c.cartao, c.palavra);
        const p1 = semAc(c.palavra).split(" ")[0], raiz = p1.slice(0, p1.length >= 6 ? 4 : 3);
        if (raiz.length < 3 || !new RegExp("\\b" + raiz).test(semAc(txt))) break;
      }
      const certo = titulo(c.palavra);
      const parecidas = todos.filter(x => x !== c && !semAc(c.cartao).includes(semAc(x.palavra)));
      const mesmoTema = embaralha(r, parecidas.filter(x => x.tema === c.tema)), outras = embaralha(r, parecidas.filter(x => x.tema !== c.tema));
      const errs = [...mesmoTema, ...outras].map(x => titulo(x.palavra)).filter(x => x !== certo);
      return montar(r, certo, [...new Set(errs)], { q: `O Atlas diz: "${txt}" De qual palavra o Atlas está falando?`, ex: `${certo}: ${c.cartao}`, pag: parseInt(c.pagina) || PG().localidades });
    } },
    direcao: { nivel: 3, ok: a => a.vizinhas.length >= 3, f(r, a) {
      const v = por(pega(r, a.vizinhas)), d = direcao(a, v);
      const outras = a.vizinhas.map(por).filter(x => direcao(a, x) !== d).map(x => x.nome);
      if (outras.length < 2) return null;
      const longe = perto(a, l => !a.vizinhas.includes(l.nome), 4).map(l => l.nome);
      return montar(r, v.nome, embaralha(r, [...outras, ...longe]), { q: `Olhando o mapa de localidades, qual vizinha de ${a.nome} fica a ${d} dela?`, ex: `${v.nome} fica a ${d} de ${a.nome}.`, pag: PG().localidades, campo: true });
    } }
  };
  // cartões do Palavras do Atlas (../palavras/js/palavras.js), sem os de localidade
  const semAc = t => String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const cartoes = () => (window.PALAVRAS || []).filter(c => c.tema !== "Localidades" && c.cartao && c.palavra);
  const SIGLAS = ["REGUA", "CIEP", "CEASA", "ICMS"];
  const titulo = w => w.toLowerCase().replace(/(^|\s)(\S)/g, (m, e, l) => e + l.toUpperCase()).replace(/\b(Da|De|Do|Das|Dos|E)\b/g, m => m.toLowerCase()).replace(/\S+/g, p => SIGLAS.includes(semAc(p).toUpperCase()) ? p.toUpperCase() : p);
  function esconder(txt, palavra) {
    const alvo = semAc(palavra).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), base = semAc(txt);
    const re = new RegExp(alvo + "(s|es)?", "gi"); let out = "", i = 0, m;
    while ((m = re.exec(base))) { out += txt.slice(i, m.index) + "____"; i = m.index + m[0].length; }
    return out + txt.slice(i);
  }
  const PESO = { 1: { 1: 4, 2: 2, 3: 0 }, 2: { 1: 2, 2: 4, 3: 1 }, 3: { 1: 1, 2: 3, 3: 3 } };

  // nível do desafio: sobe com a disputa e com a localidade protegida; explorar antes facilita
  function nivelDe(a, op) { let n = 1 + (op.disputa ? 1 : 0) + (op.cuidada ? 1 : 0) + (a.mata ? 0.5 : 0) - (op.explorada ? 1 : 0); return Math.max(1, Math.min(3, Math.round(n))); }

  function gerar(alvoNome, op = {}) {
    const r = rng(op.seed || (Date.now() & 0xffffff)), a = por(alvoNome); if (!a) return null;
    const nivel = op.nivel || nivelDe(a, op);
    const usados = op.evitar || [];
    let lista = Object.entries(TIPOS).filter(([k, t]) => t.ok(a) && PESO[nivel][t.nivel] > 0 && !usados.includes(k));
    if (op.modoAtlas !== "impresso") lista = lista.filter(([k, t]) => !(k === "contagem" && r() < 0.5));
    const w = t => PESO[nivel][t.nivel] * (t.fator || 1);
    const tot = lista.reduce((s, [, t]) => s + w(t), 0);
    for (let tent = 0; tent < 6; tent++) {
      let x = r() * tot, esc = lista[0];
      for (const it of lista) { x -= w(it[1]); if (x <= 0) { esc = it; break; } }
      const d = esc[1].f(r, a);
      if (d && d.ops.length === 4 && new Set(d.ops).size === 4) return Object.assign(d, { tipo: esc[0], nivel, alvo: a.nome });
    }
    return Object.assign(TIPOS.bacia.f(r, a), { tipo: "bacia", nivel, alvo: a.nome });
  }
  // desafio de toque no mapa (disputas rápidas): "Toque em X"
  function gerarToque(alvoNome, op = {}) {
    const a = por(alvoNome); if (!a) return null;
    return { tipo: "toque", nivel: 2, alvo: a.nome, q: `Toque no mapa: onde fica ${a.nome}?`, ops: [], ok: -1, ex: `${a.nome} está destacada no mapa de localidades.`, pag: PG().localidades, campo: true };
  }
  // desafio temático (crises, desafio do dia)
  function gerarTematico(grupo, op = {}) {
    const r = rng(op.seed || (Date.now() & 0xffffff)), G = window.CQ_GRUPOS[grupo];
    const base = window.CQ_TEM.filter(t => (!G || G.includes(t.tema) || (grupo && t.tema === "Atlas")) && t.a && t.a.length >= 3 && !(op.evitar || []).includes(t.q));
    const t = pega(r, base.length ? base : window.CQ_TEM);
    const ops = embaralha(r, t.a);
    return { tipo: "tematico", nivel: 2, q: t.q, ops, ok: ops.indexOf(t.a[0]), ex: t.ex, pag: t.pag || 0, tema: t.tema };
  }
  window.CQ_DESAFIOS = { gerar, gerarToque, gerarTematico, rng, TIPOS, embaralha, pega };
})();
