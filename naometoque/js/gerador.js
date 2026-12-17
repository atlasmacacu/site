// Gerador de desafios: N×N, N regiões; um personagem por linha, coluna e região, sem encostar (nem na diagonal).
// Cada desafio tem solução única. Mesmo número de semente => mesmo desafio (todo mundo joga a mesma fase N).

export function rng(semente) {
  let a = semente >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const embaralha = (l, r) => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };

// posição das peças: p[linha] = coluna, colunas distintas e sem encostar na diagonal
function posicoes(N, r) {
  const p = [], usada = Array(N).fill(false);
  const vai = l => {
    if (l === N) return true;
    for (const c of embaralha([...Array(N).keys()], r)) {
      if (usada[c] || (l && Math.abs(p[l - 1] - c) < 2)) continue;
      usada[c] = true; p[l] = c; if (vai(l + 1)) return true; usada[c] = false;
    }
    return false;
  };
  return vai(0) ? p : null;
}

// regiões crescendo a partir de cada peça, com formas variadas
function regioes(N, p, r) {
  const g = Array(N * N).fill(-1), front = [];
  const viz = i => { const l = (i / N) | 0, c = i % N, v = []; if (l) v.push(i - N); if (l < N - 1) v.push(i + N); if (c) v.push(i - 1); if (c < N - 1) v.push(i + 1); return v; };
  const peso = [...Array(N)].map(() => 0.5 + r() * 1.3), tam = Array(N).fill(1);
  p.forEach((c, l) => { g[l * N + c] = l; });
  let livres = N * N - N;
  while (livres) {
    // escolhe uma região (regiões pequenas têm mais chance) e cresce para uma casa livre vizinha
    const borda = [...Array(N)].map(() => []);
    for (let i = 0; i < N * N; i++) if (g[i] < 0) for (const v of viz(i)) if (g[v] >= 0) borda[g[v]].push(i);
    const w = borda.map((b, k) => b.length ? peso[k] / Math.pow(tam[k], 0.7) : 0);
    let tot = w.reduce((x, y) => x + y, 0), x = r() * tot, k = 0;
    for (; k < N; k++) { x -= w[k]; if (x <= 0 && w[k]) break; }
    if (k >= N) k = w.findIndex(v => v > 0);
    const b = borda[k], i = b[Math.floor(r() * b.length)];
    g[i] = k; tam[k]++; livres--;
  }
  return g;
}

// conta soluções (para em "limite"); guarda as encontradas em "achadas"
export function contar(N, g, limite = 2, achadas = null) {
  let n = 0; const col = Array(N).fill(false), reg = Array(N).fill(false), p = [];
  const vai = l => {
    if (l === N) { n++; if (achadas) achadas.push(p.slice()); return n >= limite; }
    for (let c = 0; c < N; c++) {
      const k = g[l * N + c];
      if (col[c] || reg[k] || (l && Math.abs(p[l - 1] - c) < 2)) continue;
      col[c] = reg[k] = true; p[l] = c;
      if (vai(l + 1)) return true;
      col[c] = reg[k] = false;
    }
    return false;
  };
  vai(0); return n;
}

const conexa = (N, g, k, sem) => {   // a região k continua inteira sem a casa "sem"?
  const casas = []; for (let i = 0; i < N * N; i++) if (g[i] === k && i !== sem) casas.push(i);
  if (!casas.length) return false;
  const vis = new Set([casas[0]]), pilha = [casas[0]];
  while (pilha.length) { const i = pilha.pop(), l = (i / N) | 0, c = i % N;
    for (const v of [l ? i - N : -1, l < N - 1 ? i + N : -1, c ? i - 1 : -1, c < N - 1 ? i + 1 : -1]) if (v >= 0 && v !== sem && g[v] === k && !vis.has(v)) { vis.add(v); pilha.push(v); } }
  return vis.size === casas.length;
};

// gera um desafio único: cresce as regiões e depois "conserta" as soluções extras,
// passando casas das soluções erradas para uma região vizinha
export function gerar(N, semente) {
  const r = rng(semente * 2654435761 + N * 97);
  for (let t = 0; t < 400; t++) {
    const p = posicoes(N, r); if (!p) continue;
    const g = regioes(N, p, r), certa = new Set(p.map((c, l) => l * N + c));
    for (let rep = 0; rep < 60 * N; rep++) {
      const sol = []; const n = contar(N, g, 2, sol);
      if (n === 1) { const ordem = embaralha([...Array(N).keys()], r); return { N, regiao: g.map(x => ordem[x]), solucao: p.slice(), semente }; }
      const outra = sol.find(s => s.some((c, l) => c !== p[l]));
      const casas = embaralha(outra.map((c, l) => l * N + c).filter(i => !certa.has(i)), r);
      let mudou = false;
      for (const i of casas) {
        const l = (i / N) | 0, c = i % N;
        const vz = embaralha([l ? i - N : -1, l < N - 1 ? i + N : -1, c ? i - 1 : -1, c < N - 1 ? i + 1 : -1].filter(v => v >= 0 && g[v] !== g[i]), r);
        if (!vz.length || !conexa(N, g, g[i], i)) continue;
        g[i] = g[vz[0]]; mudou = true; break;
      }
      if (!mudou) break;
    }
  }
  throw new Error("não foi possível gerar");
}
