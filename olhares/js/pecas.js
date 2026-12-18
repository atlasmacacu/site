// Peças de quebra-cabeça com encaixes (abas redondinhas), desenhadas a partir da foto.
import { rng } from "./util.js?v=1";

// abas: +1 para fora, -1 para dentro; bordas da foto ficam retas
export function cortes(lin, col, semente) {
  const r = rng(semente);
  const h = [...Array(lin - 1)].map(() => [...Array(col)].map(() => (r() < 0.5 ? 1 : -1)));   // entre a linha l e l+1
  const v = [...Array(lin)].map(() => [...Array(col - 1)].map(() => (r() < 0.5 ? 1 : -1)));   // entre a coluna c e c+1
  return { h, v };
}
function lados(k, l, c, lin, col) {
  return {
    cima: l === 0 ? 0 : -k.h[l - 1][c],
    direita: c === col - 1 ? 0 : k.v[l][c],
    baixo: l === lin - 1 ? 0 : k.h[l][c],
    esquerda: c === 0 ? 0 : -k.v[l][c - 1]
  };
}
// caminho da peça (coordenadas locais; a peça começa em (m, m) e mede s × s)
export function caminho(s, m, ld) {
  const p = [];
  const borda = (x0, y0, dx, dy, nx, ny, t) => {
    // vai de (x0,y0) a (x0+dx*s, y0+dy*s); aba para a normal (nx,ny) * t
    const P = (a, b) => `${(x0 + dx * s * a + nx * s * b * t).toFixed(2)} ${(y0 + dy * s * a + ny * s * b * t).toFixed(2)}`;
    if (!t) { p.push(`L ${P(1, 0)}`); return; }
    p.push(`L ${P(0.36, 0)}`, `C ${P(0.40, 0.02)} ${P(0.44, 0.06)} ${P(0.41, 0.12)}`, `C ${P(0.33, 0.27)} ${P(0.67, 0.27)} ${P(0.59, 0.12)}`, `C ${P(0.56, 0.06)} ${P(0.60, 0.02)} ${P(0.64, 0)}`, `L ${P(1, 0)}`);
  };
  p.push(`M ${m} ${m}`);
  borda(m, m, 1, 0, 0, -1, ld.cima);
  borda(m + s, m, 0, 1, 1, 0, ld.direita);
  borda(m + s, m + s, -1, 0, 0, 1, ld.baixo);
  borda(m, m + s, 0, -1, -1, 0, ld.esquerda);
  return p.join(" ") + " Z";
}

// cria as peças: cada uma é um <canvas> recortado no formato da peça
export function criar(img, recorte, lin, col, s, semente) {
  const k = cortes(lin, col, semente), m = Math.round(s * 0.28), dpr = Math.min(2, window.devicePixelRatio || 1);
  // 1) a foto é desenhada uma vez numa "base" do tamanho do quadro, com uma margem em volta.
  //    Assim cada peça só copia pedaços que existem (alguns navegadores, como o Safari, deixam a peça
  //    transparente quando o pedaço pedido passa da beirada da foto).
  const BW = Math.round((col * s + 2 * m) * dpr), BH = Math.round((lin * s + 2 * m) * dpr);
  const base = document.createElement("canvas"); base.width = BW; base.height = BH;
  const bx = base.getContext("2d");
  const ox = Math.round(m * dpr), oy = Math.round(m * dpr), qw = BW - 2 * ox, qh = BH - 2 * oy;
  const sx = Math.max(0, recorte.x), sy = Math.max(0, recorte.y);
  const sw = Math.min(img.naturalWidth - sx, recorte.w), sh = Math.min(img.naturalHeight - sy, recorte.h);
  bx.drawImage(img, sx, sy, sw, sh, ox, oy, qw, qh);
  // margem: repete a beirada da foto (nunca fica vazio atrás de um encaixe)
  bx.drawImage(base, ox, oy, 1, qh, 0, oy, ox, qh); bx.drawImage(base, ox + qw - 1, oy, 1, qh, ox + qw, oy, BW - ox - qw, qh);
  bx.drawImage(base, 0, oy, BW, 1, 0, 0, BW, oy); bx.drawImage(base, 0, oy + qh - 1, BW, 1, 0, oy + qh, BW, BH - oy - qh);
  const pecas = [];
  for (let l = 0; l < lin; l++) for (let c = 0; c < col; c++) {
    const ld = lados(k, l, c, lin, col), d = caminho(s, m, ld), tam = s + 2 * m;
    const cv = document.createElement("canvas"); cv.width = Math.round(tam * dpr); cv.height = Math.round(tam * dpr);
    cv.style.width = cv.style.height = tam + "px"; cv.className = "peca";
    const x = cv.getContext("2d");
    const p2 = new Path2D(d);
    x.save(); x.scale(dpr, dpr); x.clip(p2); x.setTransform(1, 0, 0, 1, 0, 0);
    // 2) a peça copia da base um quadrado que está sempre dentro dela
    const px = Math.min(BW - cv.width, Math.round(c * s * dpr)), py = Math.min(BH - cv.height, Math.round(l * s * dpr));
    x.drawImage(base, px, py, cv.width, cv.height, 0, 0, cv.width, cv.height);
    x.scale(dpr, dpr);
    const gr = x.createLinearGradient(0, 0, tam, tam); gr.addColorStop(0, "rgba(255,255,255,.16)"); gr.addColorStop(.5, "rgba(255,255,255,0)"); gr.addColorStop(1, "rgba(0,0,0,.14)");
    x.fillStyle = gr; x.fillRect(0, 0, tam, tam);
    x.restore();
    x.save(); x.scale(dpr, dpr);
    x.lineWidth = 2; x.strokeStyle = "rgba(20,35,27,.8)"; x.stroke(p2);
    x.lineWidth = 0.8; x.strokeStyle = "rgba(255,255,255,.35)"; x.translate(.7, .7); x.stroke(p2);
    x.restore();
    cv.style.clipPath = `path('${d}')`;
    const borda = l === 0 || c === 0 || l === lin - 1 || c === col - 1;
    pecas.push({ l, c, el: cv, m, tam, borda, rot: 0, ok: false, x: 0, y: 0 });
  }
  return pecas;
}
