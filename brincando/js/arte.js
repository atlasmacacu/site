// ===== Desenhos do Brincando (SVG): produtos da roça, roupas, tempo, bichos e cestos =====
// Estilo: formas redondas, contorno marrom e carinha fofa.
const C = "#3b2a1e";
const rosto = (x, y, s = 1, boca = true) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-7" cy="0" r="3.2" fill="${C}"/><circle cx="7" cy="0" r="3.2" fill="${C}"/><circle cx="-6" cy="-1.2" r="1" fill="#fff"/><circle cx="8" cy="-1.2" r="1" fill="#fff"/>` +
  `<ellipse cx="-12" cy="6" rx="3.6" ry="2.2" fill="#ff8fa8" opacity=".7"/><ellipse cx="12" cy="6" rx="3.6" ry="2.2" fill="#ff8fa8" opacity=".7"/>` +
  (boca ? `<path d="M-4 5q4 4 8 0" fill="none" stroke="${C}" stroke-width="2.2" stroke-linecap="round"/>` : "") + `</g>`;
const svg = (corpo, vb = "0 0 100 100") => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round">${corpo}</svg>`;
const T = `stroke="${C}" stroke-width="3"`;

/* ---------- produtos da roça de Cachoeiras de Macacu ----------
   Lista do Atlas Macacu (p. 95, produção agrícola acompanhada pela Emater):
   abobrinha, aipim, banana, batata-doce, berinjela, coco verde, feijão, goiaba, inhame,
   jiló, laranja, limão, maracujá, milho verde, pimentão e quiabo. */
export const PRODUTOS = {
  goiaba: { nome: "goiaba", plural: "goiabas", cor: "verde", nasce: "arvore", tipo: "fruta", genero: "a",
    svg: svg(`<path d="M46 12c6-6 14-6 18-2-5 5-11 7-17 6" fill="#6cbf4a" ${T}/><path d="M46 15c18-1 32 12 34 30 2 22-10 42-30 44S14 78 14 56c0-22 14-40 32-41z" fill="#c9df6a" ${T}/><path d="M44 86l3-5 3 5-3 4z" fill="#8a9a3a" stroke="${C}" stroke-width="2"/><ellipse cx="32" cy="38" rx="6" ry="4" fill="#fff" opacity=".45"/>${rosto(46, 56)}<g transform="translate(70 62) rotate(18)"><path d="M0-18a18 18 0 0 1 0 36z" fill="#c9df6a" ${T}/><path d="M0-14a14 14 0 0 1 0 28z" fill="#ff8a9a"/><circle cx="5" cy="-5" r="1.6" fill="#fff3d6"/><circle cx="8" cy="2" r="1.6" fill="#fff3d6"/><circle cx="4" cy="8" r="1.6" fill="#fff3d6"/></g>`) },
  banana: { nome: "banana", plural: "bananas", cor: "amarelo", nasce: "arvore", tipo: "fruta", genero: "a",
    svg: svg(`<path d="M78 14l6-4 4 6-5 3z" fill="#6b4b2a" ${T}/><path d="M80 18c6 30-10 66-50 70-8 1-14-3-14-7 0-3 4-4 8-4 30-2 46-26 46-56z" fill="#ffd84a" ${T}/><path d="M70 24c0 28-14 50-44 56" fill="none" stroke="#e8b52a" stroke-width="3"/>${rosto(56, 58, .85)}`) },
  aipim: { nome: "aipim", plural: "aipins", cor: "marrom", nasce: "terra", tipo: "raiz", genero: "o",
    svg: svg(`<path d="M20 30c10-12 26-12 40-4 14 8 24 24 26 40 1 8-4 12-10 10C62 72 34 56 22 44c-5-5-6-10-2-14z" fill="#a8693c" ${T}/><path d="M20 30c-4 4-3 9 2 14" fill="#f4e6c8" ${T}/><path d="M40 30l4 8M58 40l3 8M72 54l2 7" stroke="#7a4a26" stroke-width="2.5"/>${rosto(50, 52, .85)}`) },
  "batata-doce": { nome: "batata-doce", plural: "batatas-doces", cor: "roxo", nasce: "terra", tipo: "raiz", genero: "a",
    svg: svg(`<path d="M14 54c0-18 18-30 38-30s36 12 36 28-16 26-36 26S14 72 14 54z" fill="#b5527d" ${T}/><path d="M10 58l6-2M88 50l6-3" ${T}/><path d="M30 40l3 4M66 34l-2 4M72 62l-3-3" stroke="#8a3a5e" stroke-width="2.5"/>${rosto(50, 54)}`) },
  inhame: { nome: "inhame", plural: "inhames", cor: "marrom", nasce: "terra", tipo: "raiz", genero: "o",
    svg: svg(`<path d="M30 22c14-8 34-4 42 10 8 16 6 40-6 50-12 10-32 8-40-6-8-16-12-44 4-54z" fill="#8c6a4e" ${T}/><path d="M36 34c3 0 4 3 1 4M60 30c3 1 3 4 0 4M62 64c3 1 3 4 0 4M34 66c3 1 2 4-1 4" stroke="#5e4532" stroke-width="2.5" fill="none"/>${rosto(50, 52)}`) },
  quiabo: { nome: "quiabo", plural: "quiabos", cor: "verde", nasce: "horta", tipo: "legume", genero: "o",
    svg: svg(`<path d="M44 10h12l-1 10H45z" fill="#4e8f2f" ${T}/><path d="M40 20h20c4 22 0 48-10 70-10-22-14-48-10-70z" fill="#6cbf4a" ${T}/><path d="M50 22v56M44 24c-1 18 0 34 6 50M56 24c1 18 0 34-6 50" stroke="#4e8f2f" stroke-width="2"/>${rosto(50, 44, .7)}`) },
  "jiló": { nome: "jiló", plural: "jilós", cor: "verde", nasce: "horta", tipo: "legume", genero: "o",
    svg: svg(`<path d="M38 16c6-4 18-4 24 0l-4 8H42z" fill="#4e8f2f" ${T}/><ellipse cx="50" cy="56" rx="28" ry="32" fill="#8fcf5a" ${T}/><ellipse cx="38" cy="44" rx="5" ry="7" fill="#fff" opacity=".4"/>${rosto(50, 58)}`) },
  milho: { nome: "milho verde", plural: "espigas de milho", cor: "amarelo", nasce: "horta", tipo: "grão", genero: "o",
    svg: svg(`<path d="M50 12c14 0 20 18 20 40s-8 38-20 38-20-16-20-38 6-40 20-40z" fill="#ffd23f" ${T}/><path d="M36 36h28M34 50h32M35 64h30M50 14v70" stroke="#e5a91f" stroke-width="2.2"/><path d="M28 40c-10 16-6 40 18 50-14-14-16-30-12-46zM72 40c10 16 6 40-18 50 14-14 16-30 12-46z" fill="#7cc35a" ${T}/>${rosto(50, 48, .8)}`) },
  abobrinha: { nome: "abobrinha", plural: "abobrinhas", cor: "verde", nasce: "horta", tipo: "legume", genero: "a",
    svg: svg(`<path d="M74 14l8 2-2 8z" fill="#7a5a2a" ${T}/><path d="M76 20c8 12 2 40-20 58-12 10-30 12-36 4-6-8 2-18 14-26 18-12 30-24 42-36z" fill="#5aa84a" ${T}/><path d="M66 32c-8 12-20 24-36 34" stroke="#cde89a" stroke-width="3" fill="none"/>${rosto(46, 60, .8)}`) },
  berinjela: { nome: "berinjela", plural: "berinjelas", cor: "roxo", nasce: "horta", tipo: "legume", genero: "a",
    svg: svg(`<path d="M52 8v10" ${T}/><path d="M36 22c6-6 26-6 32 0l-6 6H42z" fill="#5c9a3a" ${T}/><path d="M42 26h20c16 10 22 34 12 50-8 14-30 16-42 4-12-14-6-44 10-54z" fill="#7b3fa0" ${T}/><ellipse cx="40" cy="48" rx="5" ry="9" fill="#fff" opacity=".35"/>${rosto(52, 60)}`) },
  coco: { nome: "coco verde", plural: "cocos", cor: "verde", nasce: "arvore", tipo: "fruta", genero: "o",
    svg: svg(`<path d="M50 14c22 0 36 18 36 38S72 88 50 88 14 72 14 52s14-38 36-38z" fill="#7cbf3a" ${T}/><path d="M40 18c-4 8-4 14 0 20M60 18c4 8 4 14 0 20" stroke="#5a9a2a" stroke-width="2.5" fill="none"/><circle cx="50" cy="20" r="4" fill="#5a9a2a"/>${rosto(50, 58)}`) },
  laranja: { nome: "laranja", plural: "laranjas", cor: "laranja", nasce: "arvore", tipo: "fruta", genero: "a",
    svg: svg(`<path d="M52 16c6-8 16-8 20-4-6 6-12 8-18 6" fill="#6cbf4a" ${T}/><circle cx="50" cy="54" r="34" fill="#ff9f2e" ${T}/><circle cx="36" cy="40" r="5" fill="#fff" opacity=".4"/><circle cx="60" cy="74" r="1.4" fill="#e07d12"/><circle cx="70" cy="62" r="1.4" fill="#e07d12"/><circle cx="30" cy="66" r="1.4" fill="#e07d12"/>${rosto(50, 56)}`) },
  "limão": { nome: "limão", plural: "limões", cor: "verde", nasce: "arvore", tipo: "fruta", genero: "o",
    svg: svg(`<path d="M50 20c18 0 32 14 32 32s-14 32-32 32-32-14-32-32 14-32 32-32z" fill="#9ad94a" ${T}/><path d="M48 20c0-6 6-10 12-10" ${T} fill="none"/><path d="M14 52l6-2M86 52l-6-2" ${T}/>${rosto(50, 54)}`) },
  "maracujá": { nome: "maracujá", plural: "maracujás", cor: "amarelo", nasce: "arvore", tipo: "fruta", genero: "o",
    svg: svg(`<path d="M50 12c4 0 6 4 4 8" ${T} fill="none"/><ellipse cx="50" cy="54" rx="32" ry="34" fill="#ffd84a" ${T}/><circle cx="36" cy="38" r="2" fill="#d9a82a"/><circle cx="64" cy="40" r="2" fill="#d9a82a"/><circle cx="68" cy="66" r="2" fill="#d9a82a"/><circle cx="30" cy="64" r="2" fill="#d9a82a"/><circle cx="50" cy="80" r="2" fill="#d9a82a"/>${rosto(50, 56)}`) },
  "pimentão": { nome: "pimentão", plural: "pimentões", cor: "vermelho", nasce: "horta", tipo: "legume", genero: "o",
    svg: svg(`<path d="M50 8c0 6 2 10 6 12" ${T} fill="none"/><path d="M44 18c4-4 12-4 16 0l-2 6H46z" fill="#4e8f2f" ${T}/><path d="M30 26c10-6 30-6 40 0 12 8 10 32 6 46-4 14-12 18-18 14-4-3-6-3-8 0-6 4-14 0-18-14-4-14-14-38-2-46z" fill="#ef4b3c" ${T}/><path d="M50 30v40" stroke="#c8352a" stroke-width="2.5"/>${rosto(50, 54)}`) },
  "feijão": { nome: "feijão", plural: "vagens de feijão", cor: "marrom", nasce: "horta", tipo: "grão", genero: "o",
    svg: svg(`<path d="M20 70C30 40 56 20 84 18c2 4 0 8-4 10C56 34 38 52 30 78c-3 6-12 2-10-8z" fill="#9ccf5a" ${T}/><circle cx="40" cy="56" r="7" fill="#8a4b2a" ${T}/><circle cx="55" cy="40" r="7" fill="#8a4b2a" ${T}/><circle cx="70" cy="28" r="6" fill="#8a4b2a" ${T}/>${rosto(36, 76, .6, false)}`) }
};
export const COR_NOME = { verde: "verde", amarelo: "amarelo", roxo: "roxo", laranja: "laranja", vermelho: "vermelho", marrom: "marrom" };
export const COR_HEX = { verde: "#6cbf4a", amarelo: "#ffd84a", roxo: "#8a4bb0", laranja: "#ff9f2e", vermelho: "#ef4b3c", marrom: "#9c6a42" };

/* ---------- cesto de vime (em duas camadas: fundo e frente, para os alimentos aparecerem dentro) ---------- */
const trama = () => { let d = ""; for (let r = 0; r < 5; r++) { const y = 58 + r * 10, off = r % 2 ? 9 : 0; for (let x = 20 + off - 18; x < 150; x += 18) d += `<path d="M${x} ${y}q9 -5 18 0" fill="none" stroke="#9a6430" stroke-width="2.4"/>`; } return d; };
export const CESTO_FUNDO = svg(`<defs><linearGradient id="cfAlca" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f0c27e"/><stop offset="1" stop-color="#c98a45"/></linearGradient></defs>
  <path d="M34 50C34 4 126 4 126 50" fill="none" stroke="${C}" stroke-width="11"/><path d="M34 50C34 4 126 4 126 50" fill="none" stroke="url(#cfAlca)" stroke-width="6"/>
  <path d="M38 46c-4-30 84-30 84 0" fill="none" stroke="#a96f32" stroke-width="1.6" stroke-dasharray="4 5"/>
  <ellipse cx="80" cy="50" rx="66" ry="15" fill="#6e4426" ${T}/><ellipse cx="80" cy="53" rx="58" ry="10" fill="#4e2f19"/>`, "0 0 160 120");
export const CESTO_FRENTE = svg(`<defs><linearGradient id="cfCorpo" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#b9783a"/><stop offset=".35" stop-color="#e3a95e"/><stop offset=".7" stop-color="#d4954c"/><stop offset="1" stop-color="#a8692f"/></linearGradient>
  <linearGradient id="cfBorda" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f4c886"/><stop offset="1" stop-color="#c78640"/></linearGradient></defs>
  <path d="M14 52c4 34 14 56 30 60h72c16-4 26-26 30-60c-20 10-112 10-132 0z" fill="url(#cfCorpo)" ${T}/>
  <clipPath id="cfClip"><path d="M14 52c4 34 14 56 30 60h72c16-4 26-26 30-60c-20 10-112 10-132 0z"/></clipPath>
  <g clip-path="url(#cfClip)">${trama()}<path d="M30 62v44M50 64v48M70 65v48M90 65v48M110 64v48M130 62v44" stroke="#9a6430" stroke-width="2" opacity=".55"/></g>
  <path d="M14 52c4 34 14 56 30 60h72c16-4 26-26 30-60" fill="none" ${T}/>
  <path d="M14 50c20 12 112 12 132 0v8c-20 12-112 12-132 0z" fill="url(#cfBorda)" ${T}/>
  <path d="M40 112c10 4 70 4 80 0" fill="none" stroke="#7a4a20" stroke-width="3"/>
  <ellipse cx="54" cy="80" rx="10" ry="18" fill="#fff" opacity=".12"/>`, "0 0 160 120");
// cesto inteiro (capa e começo do jogo)
export const CESTO = `<div class="cesto-inteiro">${CESTO_FUNDO}${CESTO_FRENTE}</div>`;

/* ---------- barraca da feira (toldo listrado) ---------- */
export const TOLDO = svg(`<defs><linearGradient id="tdSombra" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient></defs>
  ${Array.from({ length: 10 }, (_, i) => `<path d="M${i * 40} 0h40v34c0 12-10 20-20 20s-20-8-20-20z" fill="${i % 2 ? "#fff6e6" : "#ef5a48"}" ${T}/>`).join("")}
  <path d="M0 0h400v34H0z" fill="url(#tdSombra)"/><path d="M0 2h400" stroke="${C}" stroke-width="4"/>`, "0 0 400 58");
export const TOLDO_ESTICA = TOLDO.replace("<svg ", '<svg preserveAspectRatio="none" ');

/* sombreado automático dos alimentos: cada cor chapada vira um degradê com brilho (fica com volume) */
const clareia = (h, k) => { const n = parseInt(h.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255, f = c => Math.round(k > 0 ? c + (255 - c) * k : c * (1 + k)); return "#" + [f(r), f(g), f(b)].map(x => Math.max(0, Math.min(255, x)).toString(16).padStart(2, "0")).join(""); };
export function sombreia(svgTxt, chave) {
  const cores = {}; let n = 0;
  const out = svgTxt.replace(/fill="(#[0-9a-fA-F]{6})"/g, (m, c) => {
    const lc = c.toLowerCase(); if (["#ffffff", "#3b2a1e", "#ff8fa8", "#000000"].includes(lc)) return m;
    if (!cores[lc]) cores[lc] = `sb-${chave}-${n++}`; return `fill="url(#${cores[lc]})"`;
  });
  const defs = Object.entries(cores).map(([c, id]) => `<radialGradient id="${id}" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="${clareia(c, .38)}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${clareia(c, -.22)}"/></radialGradient>`).join("");
  return out.replace(/(<svg[^>]*>)/, `$1<defs>${defs}</defs>`);
}
for (const [k, P] of Object.entries(PRODUTOS)) P.svg = sombreia(P.svg, k.normalize("NFD").replace(/[^a-z]/g, ""));

export const SACOLA = svg(`<path d="M18 34h84l-8 62H26z" fill="#fff3d6" ${T}/><path d="M38 34c0-22 44-22 44 0" fill="none" stroke="${C}" stroke-width="6"/><path d="M38 34c0-22 44-22 44 0" fill="none" stroke="#ff9f43" stroke-width="2.5"/><path d="M30 56h60" stroke="#ff9f43" stroke-width="5"/>`, "0 0 120 100");
export const ARVORE = svg(`<rect x="44" y="56" width="12" height="34" rx="4" fill="#9c6a42" ${T}/><circle cx="50" cy="40" r="30" fill="#6cbf4a" ${T}/><circle cx="36" cy="38" r="5" fill="#b9d95b" ${T}/><circle cx="60" cy="30" r="5" fill="#b9d95b" ${T}/><circle cx="58" cy="52" r="5" fill="#b9d95b" ${T}/><path d="M10 90h80" ${T}/>`);
export const TERRA = svg(`<path d="M6 40h88v52H6z" fill="#a8693c" ${T}/><path d="M6 40c14-6 30 6 44 0s30-6 44 0" fill="#6cbf4a" ${T}/><path d="M40 36c-6-10-2-20 6-24M50 36c2-12 8-18 16-18" fill="none" stroke="#4e8f2f" stroke-width="4"/><path d="M30 58c10 4 22 14 26 26M60 60c-4 8-4 16 0 24" stroke="#f4e6c8" stroke-width="6"/><circle cx="20" cy="74" r="2" fill="#6e4426"/><circle cx="80" cy="56" r="2" fill="#6e4426"/>`);

/* ---------- tempo (ícones grandes) ---------- */
export const CLIMA = {
  sol: { nome: "Sol e calor", svg: svg(`<g stroke="#f7a400" stroke-width="5">${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${50 + Math.cos(a) * 30} ${50 + Math.sin(a) * 30}L${50 + Math.cos(a) * 42} ${50 + Math.sin(a) * 42}"/>`; }).join("")}</g><circle cx="50" cy="50" r="22" fill="#ffc93c" ${T}/>${rosto(50, 50, .8)}`) },
  nublado: { nome: "Nublado", svg: svg(`<circle cx="36" cy="36" r="14" fill="#ffc93c" ${T}/><path d="M22 76c-10 0-14-14-4-20 0-12 16-18 24-10 6-10 26-8 28 6 12 0 16 12 10 20-2 3-6 4-8 4z" fill="#eef3f8" ${T}/>${rosto(48, 64, .7)}`) },
  chuva: { nome: "Chuva", svg: svg(`<path d="M22 60c-10 0-14-14-4-20 0-12 16-18 24-10 6-10 26-8 28 6 12 0 16 12 10 20-2 3-6 4-8 4z" fill="#b8c7d6" ${T}/><g fill="#4fa6e0" ${T}><path d="M30 70l-4 10a4 4 0 0 0 8 0z"/><path d="M50 72l-4 10a4 4 0 0 0 8 0z"/><path d="M70 70l-4 10a4 4 0 0 0 8 0z"/></g>${rosto(48, 48, .7)}`) },
  frio: { nome: "Frio", svg: svg(`<path d="M22 54c-10 0-14-14-4-20 0-12 16-18 24-10 6-10 26-8 28 6 12 0 16 12 10 20-2 3-6 4-8 4z" fill="#e3f1ff" ${T}/><g stroke="#4fa6e0" stroke-width="3.5"><path d="M30 66v20M22 76h16M24 70l12 12M36 70 24 82"/><path d="M66 64v20M58 74h16M60 68l12 12M72 68 60 80"/></g>${rosto(48, 42, .7)}`) },
  vento: { nome: "Vento", svg: svg(`<g fill="none" stroke="#4fa6e0" stroke-width="6"><path d="M10 38h50c10 0 12-14 2-14"/><path d="M10 54h66c12 0 14 16 2 16"/><path d="M10 70h34"/></g><path d="M76 20l14 6-6 14z" fill="#ff7aa8" ${T}/><path d="M84 40c-2 10 4 16-2 24" fill="none" stroke="${C}" stroke-width="2"/>`) }
};

/* ---------- roupas e acessórios para vestir a Lontrilha ----------
   lugar: onde vai no corpo (proporções do quadro quadrado da Lontrilha do Não me Toque!) */
export const ROUPAS = {
  "guarda-chuva": { nome: "guarda-chuva", lugar: { x: .5, y: -.22, w: .62, h: .72 },
    svg: svg(`<path d="M50 50v40c0 6-8 6-8 0" fill="none" stroke="${C}" stroke-width="4"/><path d="M8 50C8 24 28 10 50 10s42 14 42 40c-6-5-12-5-14 0-4-5-10-5-14 0-4-5-10-5-14 0-4-5-10-5-14 0-4-5-10-5-14 0-2-5-8-5-14 0z" fill="#ff7aa8" ${T}/><path d="M50 10c-10 10-14 26-14 40M50 10c10 10 14 26 14 40" fill="none" stroke="${C}" stroke-width="2.5"/>`) },
  capa: { nome: "capa de chuva", lugar: { x: .35, y: .31, w: .44, h: .56 },
    svg: svg(`<path d="M36 6h28l26 86H10z" fill="#ffd23f" fill-opacity=".92" ${T}/><path d="M36 6c4 8 24 8 28 0" fill="none" ${T}/><circle cx="50" cy="30" r="3" fill="${C}"/><circle cx="50" cy="48" r="3" fill="${C}"/><circle cx="50" cy="66" r="3" fill="${C}"/>`) },
  galocha: { nome: "galochas", lugar: { x: .33, y: .78, w: .48, h: .22 },
    svg: svg(`<path d="M8 8h28v52h12v24H8z" fill="#ef4b3c" ${T}/><path d="M60 8h28v76H48V60h12z" fill="#ef4b3c" ${T}/><path d="M8 20h28M60 20h28" stroke="#fff" stroke-width="4"/>`, "0 0 96 90") },
  "óculos": { nome: "óculos de sol", lugar: { x: .44, y: .19, w: .27, h: .07 },
    svg: svg(`<path d="M6 10h36l-4 22c-1 6-26 6-28 0zM58 10h36l-4 22c-1 6-26 6-28 0z" fill="#3b2a1e" stroke="${C}" stroke-width="3"/><path d="M42 14c4-3 12-3 16 0" fill="none" stroke="${C}" stroke-width="4"/><path d="M14 16l8 8M66 16l8 8" stroke="#fff" stroke-width="3" opacity=".6"/>`, "0 0 100 40") },
  protetor: { nome: "protetor solar", lugar: { x: .18, y: .7, w: .16, h: .2 },
    svg: svg(`<rect x="28" y="22" width="44" height="66" rx="12" fill="#4fa6e0" ${T}/><rect x="38" y="8" width="24" height="16" rx="4" fill="#ffc93c" ${T}/><circle cx="50" cy="54" r="12" fill="#ffc93c" ${T}/>`) },
  garrafa: { nome: "garrafinha de água", lugar: { x: .3, y: .53, w: .15, h: .2 },
    svg: svg(`<rect x="32" y="24" width="36" height="66" rx="12" fill="#bfe6ff" ${T}/><rect x="38" y="10" width="24" height="14" rx="4" fill="#5bb36a" ${T}/><path d="M32 52h36" stroke="#4fa6e0" stroke-width="6"/>`) },
  casaco: { nome: "casaco", lugar: { x: .33, y: .32, w: .48, h: .5 },
    svg: svg(`<path d="M34 6h32l22 14-6 30-10-6v46H28V44l-10 6-6-30z" fill="#ff7a59" fill-opacity=".95" ${T}/><path d="M50 10v80" stroke="${C}" stroke-width="3"/><path d="M34 6c4 10 28 10 32 0" fill="none" ${T}/><circle cx="44" cy="40" r="2.5" fill="${C}"/><circle cx="44" cy="58" r="2.5" fill="${C}"/>`) },
  cachecol: { nome: "cachecol", lugar: { x: .39, y: .29, w: .36, h: .18 },
    svg: svg(`<path d="M8 20c20 14 64 14 84 0v16c-20 14-64 14-84 0z" fill="#5bb36a" ${T}/><path d="M60 40l6 46h16l-4-50z" fill="#5bb36a" ${T}/><path d="M64 60h16M66 74h14" stroke="#ffd84a" stroke-width="4"/><path d="M22 28v14M40 32v14" stroke="#ffd84a" stroke-width="4"/>`) },
  gorro: { nome: "gorro", lugar: { x: .33, y: -.01, w: .48, h: .24 },
    svg: svg(`<circle cx="50" cy="12" r="10" fill="#fff" ${T}/><path d="M12 64c0-30 16-46 38-46s38 16 38 46z" fill="#9a6bd6" ${T}/><rect x="8" y="58" width="84" height="18" rx="8" fill="#c9a8f0" ${T}/>`, "0 0 100 80") },
  pipa: { nome: "pipa", lugar: { x: .72, y: -.2, w: .32, h: .4 },
    svg: svg(`<path d="M50 4l30 34-30 40-30-40z" fill="#ffc93c" ${T}/><path d="M50 4v74M20 38h60" stroke="${C}" stroke-width="2.5"/><path d="M50 78c-6 8 6 10 0 18" fill="none" stroke="${C}" stroke-width="2"/><path d="M44 86l6 2-4 4zM50 96l6-2-2 6z" fill="#ff7aa8"/>`) },
  bermuda: { nome: "bermuda", lugar: { x: .37, y: .65, w: .4, h: .18 },
    svg: svg(`<path d="M10 6h80l6 54H58l-8-28-8 28H4z" fill="#4fa6e0" fill-opacity=".95" ${T}/><path d="M10 16h80" stroke="#fff" stroke-width="3"/>`, "0 0 100 64") },
  chinelo: { nome: "chinelo", lugar: { x: .35, y: .9, w: .44, h: .09 },
    svg: svg(`<ellipse cx="24" cy="20" rx="20" ry="12" fill="#ffd23f" ${T}/><ellipse cx="76" cy="20" rx="20" ry="12" fill="#ffd23f" ${T}/><path d="M14 12l10 8 10-8M66 12l10 8 10-8" fill="none" stroke="#ef4b3c" stroke-width="4"/>`, "0 0 100 36") }
};
// o que combina com cada tempo: "precisa" = tem de vestir; "nao" = não combina (a Lontrilha explica)
export const VESTIR = {
  sol: { precisa: ["óculos", "protetor", "garrafa"], nao: ["casaco", "cachecol", "gorro", "galocha", "capa", "guarda-chuva"],
    pede: "Está sol e calor em Cachoeiras de Macacu! Vamos proteger a Lontrilha do sol?",
    porque: { casaco: "Com esse calor, casaco esquenta demais!", cachecol: "Cachecol no calor? Ufa, que quente!", gorro: "Gorro é para o frio!", galocha: "Galocha é para pisar na lama da chuva!", capa: "Não está chovendo! A capa fica guardada.", "guarda-chuva": "Hoje não tem chuva, mas o sol forte... hmm, melhor usar o protetor!" },
    fim: "Isso! Óculos de sol, protetor solar e água para beber. A Lontrilha está pronta para o sol!" },
  nublado: { precisa: ["casaco"], nao: ["óculos", "protetor", "galocha", "gorro"], opcional: ["garrafa", "guarda-chuva", "cachecol", "capa"],
    pede: "O céu está cheio de nuvens. Pode esfriar um pouquinho. O que a Lontrilha leva?",
    porque: { "óculos": "Com o céu nublado, nem precisa de óculos de sol!", protetor: "Hoje o sol está escondido nas nuvens.", galocha: "Ainda não está chovendo!", gorro: "Não está tão frio assim!" },
    fim: "Muito bem! Um casaquinho, porque o céu nublado pode esfriar." },
  chuva: { precisa: ["guarda-chuva", "capa", "galocha"], nao: ["óculos", "protetor", "chinelo", "bermuda", "pipa"],
    pede: "Está chovendo em Cachoeiras de Macacu! Vamos vestir a Lontrilha para a chuva?",
    porque: { "óculos": "Óculos de sol na chuva? Não dá para ver nada!", protetor: "O sol não apareceu hoje!", chinelo: "De chinelo, o pé fica molhado!", bermuda: "Na chuva, melhor se cobrir bem.", pipa: "Pipa na chuva molha toda!" },
    fim: "Isso mesmo! Guarda-chuva, capa e galochas. Pode pular nas poças!" },
  frio: { precisa: ["casaco", "cachecol", "gorro"], nao: ["óculos", "protetor", "chinelo", "bermuda"],
    pede: "Brrr! Está frio hoje. Vamos esquentar a Lontrilha?",
    porque: { "óculos": "Hoje não precisa de óculos de sol!", protetor: "Protetor é para dias de sol forte.", chinelo: "De chinelo o pé congela!", bermuda: "Bermuda no frio? Brrr!" },
    fim: "Que quentinho! Casaco, cachecol e gorro. A Lontrilha não sente mais frio!" },
  vento: { precisa: ["casaco", "pipa"], nao: ["guarda-chuva", "galocha", "protetor"],
    pede: "Está ventando muito! O que a Lontrilha pode usar e levar para brincar?",
    porque: { "guarda-chuva": "Com vento forte, o guarda-chuva vira do avesso!", galocha: "Não tem lama, está só ventando.", protetor: "Hoje o vento é o que mais aparece!" },
    fim: "Isso! Um casaco para o vento e uma pipa para brincar. Olha ela voando!" }
};

/* ---------- bichos que não têm foto no Atlas/Expedição (desenhados) ---------- */
export const BICHOS_DESENHO = {
  "bem-te-vi": svg(`<path d="M70 50l24-6-8 14z" fill="#6b4b2a" ${T}/><ellipse cx="50" cy="56" rx="28" ry="22" fill="#ffd23f" ${T}/><path d="M36 50c6 16 30 20 40 6-4 14-30 20-40 6z" fill="#8a6a3a"/><circle cx="34" cy="36" r="18" fill="#6b4b2a" ${T}/><path d="M18 30h32" stroke="#fff" stroke-width="5"/><circle cx="28" cy="38" r="3.4" fill="${C}"/><path d="M16 40l-12 2 12 4z" fill="#3b2a1e"/><path d="M44 76l-4 12M56 76l2 12" ${T}/>`),
  coruja: svg(`<path d="M22 20l10 12M78 20 68 32" ${T}/><ellipse cx="50" cy="56" rx="32" ry="36" fill="#b0855a" ${T}/><ellipse cx="50" cy="66" rx="20" ry="22" fill="#e8d2b0"/><circle cx="36" cy="42" r="12" fill="#fff" ${T}/><circle cx="64" cy="42" r="12" fill="#fff" ${T}/><circle cx="36" cy="42" r="6" fill="${C}"/><circle cx="64" cy="42" r="6" fill="${C}"/><path d="M46 52l4 8 4-8z" fill="#ffb02e" ${T}/><path d="M40 92l4-6 4 6M52 92l4-6 4 6" stroke="#ffb02e" stroke-width="3" fill="none"/>`),
  grilo: svg(`<path d="M30 40C20 20 10 14 4 12M38 38C34 18 30 10 26 4" fill="none" stroke="${C}" stroke-width="2.5"/><ellipse cx="56" cy="56" rx="34" ry="16" fill="#7cc35a" ${T}/><circle cx="26" cy="50" r="14" fill="#8fd16a" ${T}/><circle cx="22" cy="46" r="3.4" fill="${C}"/><path d="M60 62l20 24M70 60l22 14" ${T}/><path d="M40 68l-6 18M50 70l0 18" ${T}/><path d="M40 46c14-8 34-8 48 2" fill="none" stroke="#4e8f2f" stroke-width="3"/>`)
};
