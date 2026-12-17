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
// limiteLogica: técnica mais difícil permitida (ver nivelLogica). minimo: exige pelo menos essa técnica (desafio).
export function gerar(N, semente, limiteLogica = 3, minimo = 0) {
  const r = rng(semente * 2654435761 + N * 97);
  for (let t = 0; t < 3000; t++) {
    const p = posicoes(N, r); if (!p) continue;
    const g = regioes(N, p, r), certa = new Set(p.map((c, l) => l * N + c));
    for (let rep = 0; rep < 60 * N; rep++) {
      const sol = []; const n = contar(N, g, 2, sol);
      if (n === 1) {
        const nv = nivelLogica(N, g, limiteLogica);
        if (nv < 0 || nv < minimo) break;   // só com chute (ou fácil demais): tenta outras regiões
        const ordem = embaralha([...Array(N).keys()], r); return { N, regiao: g.map(x => ordem[x]), solucao: p.slice(), semente, logica: nv };
      }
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

// ---------- resolvedor "humano": só aceita desafios que se resolvem com lógica, sem chute ----------
// Técnicas, da mais simples para a mais difícil:
//  0. só sobrou uma casa possível numa linha, coluna ou cor → o personagem vai ali
//  1. todas as casas possíveis de uma cor estão numa mesma linha (ou coluna) → o resto dessa linha sai
//     (e o inverso: as casas possíveis de uma linha estão todas numa só cor → o resto da cor sai)
//  2. colocar alguém numa casa deixaria uma linha, coluna ou cor sem lugar → essa casa sai
//  3. k cores presas em k linhas (ou colunas), e o inverso, com k = 2, 3 ou 4
export function nivelLogica(N, g, limite = 3) {
  const cand = Array(N * N).fill(true), fixo = Array(N * N).fill(false);
  const L = i => (i / N) | 0, C = i => i % N, R = i => g[i];
  const grupos = []; // [tipo, k, casas]
  for (let k = 0; k < N; k++) { const lin = [], col = [], reg = []; for (let i = 0; i < N * N; i++) { if (L(i) === k) lin.push(i); if (C(i) === k) col.push(i); if (R(i) === k) reg.push(i); } grupos.push(lin, col, reg); }
  const vivos = gr => gr.filter(i => cand[i]);
  const feito = gr => gr.some(i => fixo[i]);
  const viz = i => { const v = []; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const l = L(i) + a, c = C(i) + b; if ((a || b) && l >= 0 && c >= 0 && l < N && c < N) v.push(l * N + c); } return v; };
  const coloca = i => { fixo[i] = true; for (let j = 0; j < N * N; j++) if (j !== i && (L(j) === L(i) || C(j) === C(i) || R(j) === R(i))) cand[j] = false; for (const v of viz(i)) cand[v] = false; };
  let maior = 0;
  const comb = (n, k) => { const out = [], cur = []; const go = s => { if (cur.length === k) { out.push(cur.slice()); return; } for (let x = s; x < n; x++) { cur.push(x); go(x + 1); cur.pop(); } }; go(0); return out; };
  for (let volta = 0; volta < 400; volta++) {
    if (fixo.filter(Boolean).length === N) return maior;
    let mudou = false;
    // 0. casa única
    for (const gr of grupos) { if (feito(gr)) continue; const v = vivos(gr); if (v.length === 0) return -1; if (v.length === 1) { coloca(v[0]); mudou = true; break; } }
    if (mudou) continue;
    // 1 e 3. confinamentos (k = 1 é a técnica 1; k ≥ 2 é a técnica 3)
    const tenta = k => {
      const tipos = [[i => R(i), i => L(i)], [i => R(i), i => C(i)], [i => L(i), i => R(i)], [i => C(i), i => R(i)]];
      for (const [A, B] of tipos) {
        const abertos = [...Array(N).keys()].filter(a => !fixo.some((f, i) => f && A(i) === a));
        for (const sub of comb(abertos.length, k)) {
          const as = sub.map(x => abertos[x]), bs = new Set();
          for (let i = 0; i < N * N; i++) if (cand[i] && as.includes(A(i))) bs.add(B(i));
          if (bs.size === k) { let tirou = false; for (let i = 0; i < N * N; i++) if (cand[i] && bs.has(B(i)) && !as.includes(A(i))) { cand[i] = false; tirou = true; } if (tirou) return true; }
        }
      }
      return false;
    };
    if (tenta(1)) { maior = Math.max(maior, 1); continue; }
    if (limite < 2) return -1;
    // 2. olhar um passo à frente
    for (let i = 0; i < N * N && !mudou; i++) {
      if (!cand[i] || fixo[i]) continue;
      const salvo = cand.slice(), sf = fixo.slice(); coloca(i);
      const quebra = grupos.some(gr => !feito(gr) && vivos(gr).length === 0);
      cand.splice(0, N * N, ...salvo); fixo.splice(0, N * N, ...sf);
      if (quebra) { cand[i] = false; mudou = true; }
    }
    if (mudou) { maior = Math.max(maior, 2); continue; }
    if (limite < 3) return -1;
    for (let k = 2; k <= Math.min(4, N - 2) && !mudou; k++) if (tenta(k)) mudou = true;
    if (mudou) { maior = Math.max(maior, 3); continue; }
    return -1;   // precisaria chutar
  }
  return -1;
}
