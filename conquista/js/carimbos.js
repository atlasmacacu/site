// ===== CONQUISTA DE MACACU · CARIMBOS DO PASSAPORTE =====
// Cada localidade tem um carimbo ilustrado próprio, montado a partir da sua ficha do Atlas:
// formato pelo degrau do relevo, cor da tinta pela bacia e cena pelo que existe lá (serra, mata, lavoura, casas, rios, cachoeiras).
const TINTA = { Macacu: "#1f4e79", "Guapiaçu": "#2b6a3c", "São João": "#7a4a1d" };
const MESES = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];
function rng(seed) { let s = (seed * 2654435761 >>> 0) || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function cena(l, r, cor) {
  const out = [], d = (l.dica || "").toLowerCase(), u = l.usos || {};
  const linha = (p, w = 2.2, extra = "") => out.push(`<path d="${p}" fill="none" stroke="${cor}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`);
  const cheio = (p, op = 1) => out.push(`<path d="${p}" fill="${cor}" fill-opacity="${op}" stroke="none"/>`);
  // céu: sol nos climas mais secos, nuvem nos mais úmidos e frios
  if (/semisseco|subúmido/.test(l.clima)) { out.push(`<circle cx="${138 - r() * 10}" cy="62" r="9" fill="none" stroke="${cor}" stroke-width="2"/>`); for (let a = 0; a < 8; a++) { const t = a / 8 * 6.283, x = 132, y = 62; linha(`M${x + Math.cos(t) * 13} ${y + Math.sin(t) * 13}L${x + Math.cos(t) * 17} ${y + Math.sin(t) * 17}`, 1.6); } }
  else linha("M60 70h26a7 7 0 0 0 0-14 10 10 0 0 0-19-2 8 8 0 0 0-7 16z", 2);
  // relevo de fundo
  const horiz = l.degrau === "alto" ? 112 : l.degrau === "serra" ? 116 : 122;
  if (l.degrau === "alto") { const pk = [[46, 76], [72, 58], [96, 70], [122, 54], [150, 84]]; let p = `M36 ${horiz}`; for (const [x, y] of pk) p += `L${x} ${y + r() * 8}`; p += `L164 ${horiz}`; linha(p, 2.4); linha(`M68 64l4-6 4 5M118 60l4-6 4 6`, 1.6); }
  else if (l.degrau === "serra") linha(`M36 ${horiz}C50 ${86 + r() * 6} 70 ${80 + r() * 8} 86 ${96}S118 ${74 + r() * 6} 136 ${92}S158 ${100} 164 ${horiz - 4}`, 2.4);
  else linha(`M36 ${horiz - 2}C56 ${108 + r() * 4} 76 ${110} 96 ${112}S140 ${104 + r() * 4} 164 ${horiz - 4}`, 2);
  // pedra famosa (topônimo do Atlas)
  if ((l.topo || []).some(t => /pedra|pico/i.test(t))) linha("M120 " + horiz + "c0-22 6-40 16-40s14 18 14 40", 2.6);
  // mata: copas de árvores
  if (u.floresta >= 0.45) for (let i = 0; i < 6; i++) { const x = 46 + i * 18 + r() * 6, y = horiz + 6 + r() * 3, s = 6 + r() * 3; out.push(`<circle cx="${x}" cy="${y}" r="${s}" fill="${cor}" fill-opacity=".85"/><path d="M${x} ${y + s}v6" stroke="${cor}" stroke-width="2"/>`); }
  // lavouras e pastos: sulcos em perspectiva
  if (u.agropasto >= 0.3) for (let i = 0; i < 6; i++) linha(`M${100 + i * 4} ${horiz + 8}L${56 + i * 18} ${150}`, 1.4);
  // casas
  if (u.urbano >= 0.08 || /igreja|capela|estação|praça/.test(d)) { for (let i = 0; i < (u.urbano > 0.2 ? 3 : 2); i++) { const x = 58 + i * 22, y = 136; linha(`M${x} ${y}v-12h14v12M${x - 2} ${y - 11}l9-8 9 8`, 1.8); cheio(`M${x + 5} ${y}v-5h4v5z`); } }
  if (/igreja|capela/.test(d)) linha("M142 138v-20l7-7 7 7v20M149 104v-8M146 99h6", 1.8);
  if (/estação|trem|ferrovi|estrada de ferro/.test(d)) { linha("M40 150h122", 1.4); linha("M120 146v-12h22v12M124 134v-6h8v6M118 146h28", 1.8); out.push(`<circle cx="126" cy="147" r="2.4" fill="${cor}"/><circle cx="138" cy="147" r="2.4" fill="${cor}"/>`); }
  // água: rio que atravessa e cachoeira
  const cach = /cachoeira|queda|piscina|poço|balneário/.test(d);
  if (cach) { linha(`M84 ${horiz - 18}h18v22`, 2.2); linha(`M88 ${horiz - 16}v26M93 ${horiz - 16}v28M98 ${horiz - 16}v26`, 1.4); linha(`M80 ${horiz + 14}c6-3 12-3 18 0s12 3 18 0`, 1.6); }
  else if ((l.rios || []).length || (l.afluentes || []).length) linha(`M36 146c14-6 24 2 36-4s22-10 34-4 28 4 58-6`, 2.6, 'stroke-dasharray="0"');
  return out.join("");
}

export function carimbo(l, op = {}) {
  const r = rng((l.id || 0) + 7), cor = op.dourado ? "#a87510" : (TINTA[l.bacia] || "#1f4e79");
  const data = op.data ? new Date(op.data) : new Date(); const dt = `${String(data.getDate()).padStart(2, "0")} ${MESES[data.getMonth()]} ${data.getFullYear()}`;
  const id = "c" + (l.id ?? 0) + (op.dourado ? "d" : "") + (op.sufixo || "");
  const rot = op.semGiro ? 0 : (r() - 0.5) * 14;
  const nome = esc(l.nome.toUpperCase());
  let moldura, clip, txtCima, txtBaixo;
  if (l.degrau === "baixada") {
    moldura = `<circle cx="100" cy="100" r="92" fill="none" stroke="${cor}" stroke-width="5"/><circle cx="100" cy="100" r="84" fill="none" stroke="${cor}" stroke-width="1.6"/><circle cx="100" cy="100" r="58" fill="none" stroke="${cor}" stroke-width="2"/>`;
    clip = `<circle cx="100" cy="100" r="56"/>`;
    txtCima = `<path id="${id}a" d="M28 100a72 72 0 0 1 144 0" fill="none"/>`; txtBaixo = `<path id="${id}b" d="M24 104a76 76 0 0 0 152 0" fill="none"/>`;
  } else if (l.degrau === "serra") {
    const furos = Array.from({ length: 28 }, (_, i) => { const t = i / 28, lado = Math.floor(t * 4), f = (t * 4) % 1, pts = [[10 + 180 * f, 10], [190, 10 + 180 * f], [190 - 180 * f, 190], [10, 190 - 180 * f]]; const [x, y] = pts[lado]; return `<circle cx="${x}" cy="${y}" r="4.2" fill="#f4ead2"/>`; }).join("");
    moldura = `<rect x="10" y="10" width="180" height="180" rx="18" fill="none" stroke="${cor}" stroke-width="5"/>${furos}<rect x="22" y="22" width="156" height="156" rx="12" fill="none" stroke="${cor}" stroke-width="1.6"/><rect x="40" y="46" width="120" height="108" rx="8" fill="none" stroke="${cor}" stroke-width="2"/>`;
    clip = `<rect x="42" y="48" width="116" height="104" rx="7"/>`;
    txtCima = `<path id="${id}a" d="M30 38h140" fill="none"/>`; txtBaixo = `<path id="${id}b" d="M30 172h140" fill="none"/>`;
  } else {
    const hex = (R) => Array.from({ length: 6 }, (_, i) => { const a = i * Math.PI / 3; return `${100 + R * Math.cos(a)},${100 + R * Math.sin(a)}`; }).join(" ");
    moldura = `<polygon points="${hex(98)}" fill="none" stroke="${cor}" stroke-width="5"/><polygon points="${hex(91)}" fill="none" stroke="${cor}" stroke-width="1.6"/><polygon points="${hex(58)}" fill="none" stroke="${cor}" stroke-width="2"/>`;
    clip = `<polygon points="${hex(56)}"/>`;
    txtCima = `<path id="${id}a" d="M36 100a64 64 0 0 1 128 0" fill="none"/>`; txtBaixo = `<path id="${id}b" d="M33 104a67 67 0 0 0 134 0" fill="none"/>`;
  }
  const tam = (nome.length > 16 ? 12 : nome.length > 11 ? 14 : 16) - (l.degrau === "alto" ? 1.5 : 0);
  return `<svg class="carimbo" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Carimbo de ${esc(l.nome)}">
  <defs><filter id="${id}f" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="${(l.id || 1) * 3}"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.25 1.38"/><feComposite in="SourceGraphic" operator="in"/></filter>
  <clipPath id="${id}c">${clip}</clipPath>${txtCima}${txtBaixo}</defs>
  <g transform="rotate(${rot.toFixed(1)} 100 100)" filter="url(#${id}f)" opacity=".92">
    ${moldura}
    <g clip-path="url(#${id}c)" transform="translate(0 -4)">${cena(l, r, cor)}</g>
    <text font-family="'Barlow Condensed',sans-serif" font-weight="800" font-size="${tam}" letter-spacing="1.5" fill="${cor}" text-anchor="middle"><textPath href="#${id}a" startOffset="50%">${nome}</textPath></text>
    <text font-family="'Barlow Condensed',sans-serif" font-weight="700" font-size="${l.degrau === "alto" ? 9 : 9.5}" letter-spacing="1.1" fill="${cor}" text-anchor="middle"><textPath href="#${id}b" startOffset="50%">${op.dourado ? "DESAFIO DO DIA" : l.degrau === "alto" ? "C. DE MACACU" : "CACHOEIRAS DE MACACU"} · ${dt}</textPath></text>
  </g></svg>`;
}
