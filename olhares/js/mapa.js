// Mapa estilizado do município com o alfinete do patrimônio (SVG desenhado a partir da base do Atlas).
import { esc } from "./util.js?v=1";
let base = null;
export async function carregarMapa() { if (!base) base = await (await fetch("dados/mapa.json")).json(); return base; }

export function desenhar(lugar, cor = "#d06a33") {
  if (!base) return "";
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (const anel of base.limite) for (const [x, y] of anel) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const k = Math.cos((y0 + y1) / 2 * Math.PI / 180), W = 400, esc_ = W / ((x1 - x0) * k), H = (y1 - y0) * esc_, pad = 14;
  const P = ([x, y]) => `${((x - x0) * k * esc_ + pad).toFixed(1)},${((y1 - y) * esc_ + pad).toFixed(1)}`;
  const linha = cs => "M" + cs.map(P).join("L");
  const loc = base.localidades.map(l => `<path d="${linha(l.c)}Z" class="m-loc${l.nome && lugar.localidade && l.nome.toLowerCase() === String(lugar.localidade).toLowerCase() ? " m-aqui" : ""}"/>`).join("");
  const lim = base.limite.map(a => `<path d="${linha(a)}Z" class="m-lim"/>`).join("");
  const rios = base.rios.map(r => `<path d="${linha(r.c)}" class="m-rio"/>`).join("");
  const [px, py] = P([lugar.lon, lugar.lat]).split(",").map(Number);
  return `<svg class="mapa" viewBox="0 0 ${W + 2 * pad} ${(H + 2 * pad).toFixed(0)}" role="img" aria-label="Mapa de Cachoeiras de Macacu com a localização de ${esc(lugar.nome)}">
    <defs><filter id="m-sombra" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="4" stdDeviation="3" flood-opacity=".25"/></filter></defs>
    <g filter="url(#m-sombra)">${lim}</g>${loc}${rios}
    <circle cx="${px}" cy="${py}" r="16" class="m-onda" style="--c:${cor}"/>
    <g transform="translate(${px} ${py})" class="m-pino"><path d="M0 0c-8-11-14-17-14-25a14 14 0 0 1 28 0c0 8-6 14-14 25z" fill="${cor}" stroke="#14231b" stroke-width="2.5"/><circle cy="-25" r="5.5" fill="#fff"/></g>
  </svg>`;
}
