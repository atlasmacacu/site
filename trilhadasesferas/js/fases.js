/* Trilha das Esferas — regiões e gerador de fases
 *
 * As fases são geradas por uma "semente": a fase 37 é sempre igual para todo mundo.
 * Para mudar textos das regiões, edite REGIOES. Os fatos citados vêm dos cartões
 * do Palavras do Atlas (texto oficial do Atlas Macacu, com a página).
 */
window.TRILHA = (() => {
  // Peças: 0 gota (Hidrosfera) 1 pedrinha (Litosfera) 2 folha (Mata Atlântica)
  //        3 magma (Pirosfera) 4 nuvem (Atmosfera) 5 goiaba (lavouras)
  const PECAS = [
    {nome: 'gota', plural: 'gotas', cor: '#3f8fd2'},
    {nome: 'pedrinha', plural: 'pedrinhas', cor: '#a8743f'},
    {nome: 'folha', plural: 'folhas', cor: '#4f9a3a'},
    {nome: 'magma', plural: 'magmas', cor: '#e0782f'},
    {nome: 'nuvem', plural: 'nuvens', cor: '#a99bd6'},
    {nome: 'goiaba', plural: 'goiabas', cor: '#e2577a'}
  ];

  const POR_REGIAO = 15;
  const REGIOES = [
    {nome: 'São José da Boa Morte', tema: 'Lavouras', cor: '#89ac58', fundo: ['#2e4a22', '#14231b'], guia: 'lontrilha',
     intro: 'Aipim, banana e goiaba estão entre as culturas com mais produtores do município (Atlas, p. 95). Junte 3 peças iguais para colher!',
     dica: 'Junte 4 peças em linha para criar uma Correnteza, que limpa a linha inteira.'},
    {nome: 'Papucaia', tema: 'Lixo', cor: '#cab14a', fundo: ['#4a4322', '#1d1a10'], guia: 'lontrilha',
     intro: 'Por muitos anos, o lixo do município foi para lixões a céu aberto. Só recentemente os resíduos passaram a ir para um aterro sanitário (Atlas, p. 104).',
     dica: 'Os sacos de lixo saem quando você faz combinações bem ao lado deles.'},
    {nome: 'Japuíba', tema: 'Mudas', cor: '#4f9a3a', fundo: ['#1f4a2c', '#0e2014'], guia: 'hidrosfera',
     intro: 'A Mata Atlântica cobria todo o território do município no início da colonização (Atlas, p. 87). Leve as mudas até a margem de baixo para plantá-las.',
     dica: 'Abra caminho por baixo das mudas: elas descem quando as peças embaixo somem.'},
    {nome: 'Rio Macacu', tema: 'Lama', cor: '#6da7d3', fundo: ['#1f3f5a', '#0d1d2a'], guia: 'hidrosfera',
     intro: 'A retirada de areia e de madeira ao longo do rio Macacu contribuiu para que o rio ficasse mais difícil de navegar já no século XIX (Atlas, p. 39). Limpe a lama do leito!',
     dica: 'Faça combinações em cima das casas com lama. Lama escura precisa de duas.'},
    {nome: 'Guapiaçu', tema: 'Águas', cor: '#3f8fd2', fundo: ['#163a52', '#0a1822'], guia: 'hidrosfera',
     intro: 'A bacia do rio Macacu ocupa mais de 90% do território do município (Atlas, p. 16 e 75). O Guapiaçu é um dos seus principais rios.',
     dica: 'Correntezas e Cachoeiras limpam lama e lixo de uma vez só.'},
    {nome: 'Sede e Boca do Mato', tema: 'Fogo', cor: '#e0782f', fundo: ['#4a2718', '#1e0f09'], guia: 'atmosfera',
     intro: 'Fogo na mata se espalha rápido. Apague os focos fazendo combinações ao lado deles, antes que tomem conta do tabuleiro.',
     dica: 'Se você não apagar nenhum foco na jogada, o fogo se espalha para uma casa vizinha.'},
    {nome: 'Serra do Mar', tema: 'Rochas', cor: '#8a7a68', fundo: ['#3a3530', '#161412'], guia: 'litosfera',
     intro: 'A escarpa da Serra do Mar vem recuando há milhões de anos pelo trabalho dos rios, das enxurradas e dos deslizamentos (Atlas, p. 63). A Pedra do Colégio é Monumento Natural Municipal (p. 89).',
     dica: 'Rochas são duras: precisam de duas combinações ao lado, ou de uma peça especial.'},
    {nome: 'Três Picos', tema: 'Grande travessia', cor: '#a99bd6', fundo: ['#2e2a4a', '#12101f'], guia: 'pirosfera',
     intro: 'Quase metade do Parque Estadual dos Três Picos, criado em 2002, fica em Cachoeiras de Macacu (Atlas, p. 89). Aqui todos os desafios se juntam.',
     dica: 'Combine duas peças especiais trocando uma pela outra: o efeito fica enorme.'}
  ];
  const TOTAL = REGIOES.length * POR_REGIAO; // 120 fases da trilha; depois vem a Expedição sem fim

  function rng(seed) {
    let s = (seed >>> 0) || 1;
    return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  }
  const regiaoDe = n => n > TOTAL ? (n - 1) % REGIOES.length : Math.floor((n - 1) / POR_REGIAO);

  // formatos do tabuleiro (1 = casa, 0 = buraco)
  function formato(r, L, C, tipo) {
    const m = Array.from({length: L}, () => Array(C).fill(1));
    const cl = (C - 1) / 2, ll = (L - 1) / 2;
    if (tipo === 'cantos') { [[0, 0], [0, C - 1], [L - 1, 0], [L - 1, C - 1]].forEach(([a, b]) => m[a][b] = 0); }
    if (tipo === 'losango') for (let i = 0; i < L; i++) for (let j = 0; j < C; j++) if (Math.abs(i - ll) + Math.abs(j - cl) > Math.max(ll, cl) + 1.5) m[i][j] = 0;
    if (tipo === 'ilha') { const a = Math.floor(ll), b = Math.floor(cl); m[a][b] = 0; if (L % 2 === 0) m[a + 1][b] = 0; if (C % 2 === 0) m[a][b + 1] = 0; }
    if (tipo === 'colunas') for (let i = 0; i < 2; i++) { m[i][0] = 0; m[i][C - 1] = 0; }
    if (tipo === 'serra') for (let j = 0; j < C; j++) { const h = Math.round(Math.abs(Math.sin((j + 1) * 1.1)) * 1.6); for (let i = 0; i < h; i++) m[i][j] = 0; }
    return m;
  }

  function gerar(n, semente) {
    const R = rng(semente || (n * 7919 + 13)), ri = regiaoDe(n);
    const reg = REGIOES[ri];
    const dentro = n > TOTAL ? POR_REGIAO : ((n - 1) % POR_REGIAO) + 1; // 1..15 dentro da região
    const extra = n > TOTAL ? Math.min(6, Math.floor((n - TOTAL) / 16) + 2) : 0;
    const dif = Math.min(1, (ri * POR_REGIAO + dentro) / TOTAL + extra * 0.05); // 0..1

    const L = n <= 3 ? 7 : n <= 10 ? 8 : 9, C = n <= 3 ? 7 : n <= 10 ? 8 : 9;
    const formatos = ['cheio', 'cheio', 'cantos', 'ilha', 'losango', 'colunas', 'serra'];
    const forma = n <= 5 ? 'cheio' : formatos[Math.floor(R() * formatos.length)];
    const mask = formato(R, L, C, forma);
    const cores = n <= 5 ? 4 : (dentro % 5 === 0 && ri >= 2) || extra > 3 ? 6 : 5;

    // quais peças entram: a peça da região sempre está no tabuleiro
    const tema = [5, 1, 2, 0, 0, 3, 1, 4][ri];
    const resto = [0, 1, 2, 3, 4, 5].filter(x => x !== tema);
    for (let i = resto.length - 1; i > 0; i--) { const k = Math.floor(R() * (i + 1)); [resto[i], resto[k]] = [resto[k], resto[i]]; }
    const tipos = [tema, ...resto].slice(0, cores);
    const f = {n, regiao: ri, L, C, mask, cores, tipos, metas: [], lama: null, lixo: [], rochas: [], fogo: [], mudas: 0};
    const casas = []; for (let i = 0; i < L; i++) for (let j = 0; j < C; j++) if (mask[i][j]) casas.push([i, j]);
    const sorteia = (filtro) => { const ok = casas.filter(filtro); return ok[Math.floor(R() * ok.length)]; };
    const ocupado = new Set();
    const livre = ([i, j]) => !ocupado.has(i * 99 + j);
    const marca = p => { if (p) ocupado.add(p[0] * 99 + p[1]); return p; };

    // qual mecânica aparece? cada região apresenta a sua e mistura as anteriores
    const mec = new Set();
    const nova = ['coletar', 'lixo', 'mudas', 'lama', 'lama', 'fogo', 'rochas', 'tudo'][ri];
    if (n <= 2) mec.add('pontos');
    else if (dentro <= 3 || R() < 0.6) mec.add(nova);
    const antigas = ['coletar', 'lixo', 'mudas', 'lama', 'fogo', 'rochas'].slice(0, Math.min(ri, 6));
    if (ri >= 1 && dentro > 3 && R() < 0.55 + dif * 0.3 && antigas.length) mec.add(antigas[Math.floor(R() * antigas.length)]);
    if (nova === 'tudo' || n > TOTAL) { mec.delete('tudo'); const todas = ['coletar', 'lixo', 'mudas', 'lama', 'fogo', 'rochas']; while (mec.size < 2 + (R() < dif * 0.6 ? 1 : 0)) mec.add(todas[Math.floor(R() * todas.length)]); }
    if (!mec.size) mec.add('coletar');
    if (ri === 4 && !mec.has('coletar') && R() < 0.5) mec.add('coletar');

    let jog = 0;
    const leve = mec.has('fogo') || mec.size > 2 ? 0.55 : 1; // muitos obstáculos juntos ficam pesados
    if (mec.has('pontos')) { f.metas.push({tipo: 'pontos', n: n === 1 ? 1500 : 2500}); jog += 16; }
    if (mec.has('coletar')) {
      const qtas = R() < 0.35 + dif * 0.4 ? 2 : 1, ja = new Set();
      for (let k = 0; k < qtas; k++) {
        let p = k === 0 && R() < 0.6 ? tema : tipos[Math.floor(R() * cores)]; while (ja.has(p)) p = tipos[Math.floor(R() * cores)]; ja.add(p);
        const q = Math.round((24 + dif * 22) / (qtas === 2 ? 1.3 : 1) / 5) * 5;
        f.metas.push({tipo: 'coletar', peca: p, n: q});
        jog += qtas === 2 ? 7 : 10;
      }
    }
    if (mec.has('lixo')) {
      const q = Math.round((8 + dif * 9 + R() * 3) * leve);
      for (let k = 0; k < q; k++) { const p = marca(sorteia(c => livre(c) && c[0] >= 2)); if (p) f.lixo.push([p[0], p[1], R() < dif * 0.7 ? 2 : 1]); }
      f.metas.push({tipo: 'lixo', n: f.lixo.length}); jog += 8 + f.lixo.length * 0.6;
    }
    if (mec.has('rochas')) {
      const q = Math.round((4 + dif * 4 + R() * 2) * leve);
      for (let k = 0; k < q; k++) { const p = marca(sorteia(c => livre(c) && c[0] >= 3)); if (p) f.rochas.push([p[0], p[1], 2]); }
      f.metas.push({tipo: 'rochas', n: f.rochas.length}); jog += 8 + f.rochas.length * 1.1;
    }
    if (mec.has('fogo')) {
      const q = Math.round(2 + dif * 3 + R() * 1.5);
      for (let k = 0; k < q; k++) { const p = marca(sorteia(c => livre(c) && c[0] >= L - 4)); if (p) f.fogo.push([p[0], p[1]]); }
      f.metas.push({tipo: 'fogo'}); jog += 10 + f.fogo.length * 1.2;
    }
    if (mec.has('lama')) {
      f.lama = Array.from({length: L}, () => Array(C).fill(0));
      const padrao = Math.floor(R() * 4);
      let tot = 0;
      for (const [i, j] of casas) {
        if (!livre([i, j])) continue;
        let v = 0;
        if (padrao === 0) v = i >= L - 3 ? 1 : 0;                                   // leito de baixo
        if (padrao === 1) v = Math.abs(j - (C - 1) / 2) <= 1 ? 1 : 0;               // rio no meio
        if (padrao === 2) v = (i + j) % 2 === 0 && i >= L / 2 - 1 ? 1 : 0;                  // xadrez
        if (padrao === 3) v = Math.abs(i - j) <= 1 || Math.abs(i + j - (C - 1)) <= 0 ? 1 : 0; // diagonais
        if (v && R() < dif * 0.3) v = 2;
        f.lama[i][j] = v; tot += v;
      }
      if (!tot) f.lama[L - 1][Math.floor(C / 2)] = 1;
      f.metas.push({tipo: 'lama'}); jog += 10 + tot * 0.28;
    }
    if (mec.has('mudas')) {
      f.mudas = Math.min(3, 1 + Math.floor(dif * 2 + R() * 0.8));
      f.metas.push({tipo: 'mudas', n: f.mudas}); jog += 6 + f.mudas * 4;
    }
    // jogadas: um pouco apertado (é o que dá vontade de tentar de novo), mais folga no início
    const folga = n <= 8 ? 1.35 : 1.12 - dif * 0.12;
    f.jogadas = Math.max(12, Math.min(45, Math.round(jog * folga / Math.max(1, (f.metas.length - 1) * 0.35 + 1))));
    if (n <= 2) f.jogadas = 15;
    // estrelas
    const base = f.jogadas * 95;
    f.estrelas = [0, Math.round(base * 1.9 / 100) * 100, Math.round(base * 3.1 / 100) * 100];
    if (mec.has('pontos')) { const m = f.metas.find(x => x.tipo === 'pontos'); f.estrelas[1] = Math.max(f.estrelas[1], m.n * 1.8); f.estrelas[2] = Math.max(f.estrelas[2], m.n * 2.8); }
    return f;
  }

  // Desafio do dia: uma fase diferente por dia, igual para todo mundo
  function desafio(dataStr) {
    let h = 0; for (const ch of dataStr) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const n = 40 + (h % 80);
    const f = gerar(n, h);
    f.desafio = dataStr; f.jogadas = Math.max(14, f.jogadas - 2);
    return f;
  }

  return {PECAS, REGIOES, POR_REGIAO, TOTAL, gerar, desafio, regiaoDe};
})();
