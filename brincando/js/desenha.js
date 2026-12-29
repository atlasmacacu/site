// ===== Desenha Macacu =====
// Desenho livre sobre um tema de Cachoeiras de Macacu. Para contar histórias: cenários do município,
// figurinhas que se movem (personagens, bichos, natureza, lugares, roça, coisas), balões de fala e até 4 páginas.
// O desenho pode ser guardado no aparelho ou mandado para a galeria (fica pendente até a equipe aprovar).
import { $, el, sorteia, fala, efeito, montaTela, NMT, ICONE, confete } from "./base.js";
import { mandaDesenho } from "./galeria-fb.js?v=3";
import { escolheCor, ARCO, ICO, padrao, abrePartilha, reduz } from "./partilha.js?v=3";
import { iniciar, guardaDesenho, umDesenho } from "./conta-b.js?v=1";
import * as Gv from "./guarda.js?v=1";
import { BICHOS, GRUPOS } from "./bichos.js";
import { PRODUTOS, CLIMA, ARVORE, TERRA, SACOLA } from "./arte.js";
import { LUGAR } from "./lugar.js";
import { ITENS } from "./lixo.js";
import { PAISAGENS } from "./paisagens.js";

const T = montaTela({ titulo: "Desenha Macacu" });
document.body.classList.add("desenhando");
const TEMAS = [
  "Desenhe o seu lugar preferido de Cachoeiras de Macacu!",
  "Desenhe a sua casa e o que tem perto dela!",
  "Desenhe o caminho da sua casa até a escola!",
  "Desenhe um bicho da Mata Atlântica!",
  "Desenhe uma cachoeira bem bonita!",
  "Desenhe a feira com as frutas da roça!",
  "Desenhe a Lontrilha passeando pelo rio!",
  "Desenhe o tempo de hoje: tem sol, chuva ou vento?",
  "Conte uma história em três páginas: começo, meio e fim!",
  "Invente uma aventura da Lontrilha com um bicho da mata!",
  "Conte o que aconteceu num dia de chuva forte!",
  "Conte uma história na feira da roça!"
];
let tema = sorteia(TEMAS);
$("#tema").innerHTML = `<span>${tema}</span><button type="button" class="redondo" id="outro-tema" aria-label="Outro tema">${ICONE.repetir}</button>`;
$("#outro-tema").onclick = () => { tema = sorteia(TEMAS.filter(t => t !== tema)); $("#tema span").textContent = tema; fala(tema); };

/* ---------- figurinhas ---------- */
const K = `stroke="#3b2a1e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const sv = (c, vb = "0 0 100 100") => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${c}</svg>`;
// desenhos novos, no mesmo estilo dos outros jogos (formas redondas e contorno marrom)
const NOVOS = {
  casa: sv(`<path d="M18 48 50 20l32 28v40H18z" fill="#f7e3c4" ${K}/><path d="M12 50 50 16l38 34" fill="none" ${K} stroke-width="5"/><path d="M14 50 50 18l36 32z" fill="#e0703f" ${K}/><path d="M42 88V64h16v24" fill="#9c6a42" ${K}/><path d="M24 58h12v10H24zM64 58h12v10H64z" fill="#8fd3ff" ${K}/>`),
  escola: sv(`<path d="M10 44h80v44H10z" fill="#fff1c9" ${K}/><path d="M6 46 50 22l44 24z" fill="#3b8fd6" ${K}/><path d="M50 22V8l14 5-14 5" fill="#ef4b3c" ${K}/><path d="M42 88V68h16v20" fill="#9c6a42" ${K}/><path d="M18 54h14v10H18zM68 54h14v10H68z" fill="#8fd3ff" ${K}/><circle cx="50" cy="44" r="6" fill="#fff" ${K}/>`),
  ponte: sv(`<path d="M4 60c14-24 78-24 92 0" fill="none" stroke="#9c6a42" stroke-width="7" stroke-linecap="round"/><path d="M4 60h92v8H4z" fill="#c08a52" ${K}/><path d="M18 68v22M50 68v22M82 68v22" ${K} stroke-width="5"/><path d="M4 86c14-6 26 6 46 0s32 6 46 0" fill="none" stroke="#4fa6e0" stroke-width="4"/>`),
  carro: sv(`<path d="M12 62h76v14H12z" fill="#ef4b3c" ${K}/><path d="M24 62l8-18h34l10 18" fill="#ef4b3c" ${K}/><path d="M35 48h12v12H31zM53 48h12l6 12H53z" fill="#8fd3ff" ${K}/><circle cx="30" cy="78" r="9" fill="#3b2a1e"/><circle cx="70" cy="78" r="9" fill="#3b2a1e"/><circle cx="30" cy="78" r="3" fill="#c0c7cf"/><circle cx="70" cy="78" r="3" fill="#c0c7cf"/>`),
  onibus: sv(`<path d="M8 34h80c3 0 4 3 4 6v32H8z" fill="#ffd23f" ${K}/><path d="M14 42h14v12H14zM34 42h14v12H34zM54 42h14v12H54zM74 42h12v12H74z" fill="#8fd3ff" ${K}/><path d="M8 62h84" ${K}/><circle cx="26" cy="76" r="8" fill="#3b2a1e"/><circle cx="74" cy="76" r="8" fill="#3b2a1e"/>`),
  bicicleta: sv(`<circle cx="26" cy="66" r="16" fill="none" ${K}/><circle cx="76" cy="66" r="16" fill="none" ${K}/><path d="M26 66l16-26h26l8 26M42 40l14 26h-30M56 30h12M40 34h8" fill="none" stroke="#3b8fd6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`),
  barco: sv(`<path d="M10 62h80l-12 18H22z" fill="#c08a52" ${K}/><path d="M50 18v44" ${K}/><path d="M52 20c18 10 24 24 26 38H52z" fill="#fff" ${K}/><path d="M48 28c-12 8-18 18-20 30h20z" fill="#ffd23f" ${K}/><path d="M4 86c14-6 26 6 46 0s32 6 46 0" fill="none" stroke="#4fa6e0" stroke-width="4"/>`),
  flor: sv(`<path d="M50 56v36" stroke="#4e9a3c" stroke-width="5"/><path d="M50 78c-10-10-22-8-24 0 8 4 18 4 24 0zM50 72c10-10 22-8 24 0-8 4-18 4-24 0z" fill="#6cbf4a" ${K}/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="50" cy="26" rx="10" ry="15" fill="#ff7aa8" ${K} transform="rotate(${a} 50 40)"/>`).join("")}<circle cx="50" cy="40" r="9" fill="#ffd23f" ${K}/>`),
  montanha: sv(`<path d="M4 88 36 30l18 26 12-16 30 48z" fill="#6b9e7a" ${K}/><path d="M36 30l-9 16 9-4 9 6z" fill="#fff" ${K}/>`),
  nuvem: sv(`<path d="M24 70c-14 0-18-18-6-24 0-14 18-20 28-10 6-14 30-12 32 6 14 0 18 16 8 24-2 3-6 4-10 4z" fill="#fff" ${K}/>`),
  pedra: sv(`<path d="M14 80c-4-18 8-34 26-38 12-14 34-10 42 6 10 10 8 26 4 32z" fill="#a7a29a" ${K}/><path d="M40 52c6 4 8 10 6 16M66 50c-4 8-2 16 4 20" fill="none" ${K}/>`),
  coracao: sv(`<path d="M50 84C20 64 10 46 18 30c8-14 26-14 32 2 6-16 24-16 32-2 8 16-2 34-32 54z" fill="#ef4b3c" ${K}/>`),
  estrela: sv(`<path d="m50 8 11 26 28 2-21 18 7 28-25-15-25 15 7-28-21-18 28-2z" fill="#ffd23f" ${K}/>`),
  arcoiris: sv(`<g fill="none" stroke-width="7" stroke-linecap="round"><path d="M10 80a40 40 0 0 1 80 0" stroke="#ef4b3c"/><path d="M18 80a32 32 0 0 1 64 0" stroke="#ffd23f"/><path d="M26 80a24 24 0 0 1 48 0" stroke="#6cbf4a"/><path d="M34 80a16 16 0 0 1 32 0" stroke="#3b8fd6"/></g>`)
};
const PERS = [["lontra", "Lontrilha"], ["hidro", "Hidrosfera"], ["atmo", "Atmosfera"], ["lito", "Litosfera"], ["piro", "Pirosfera"], ["bio", "Biosfera"]];
const POSES = [["parado", 0, 6, "parada"], ["festa", 2, 6, "feliz"], ["erro", 1, 4, "assustada"]];
const VEST = new URL("../img/vestir/", import.meta.url).href, CLI = new URL("../img/clima/", import.meta.url).href;
const ROUPA = { sol: "de sol", chuva: "de chuva", frio: "de frio", vento: "de vento", nublado: "de dia nublado" };
const nomeLugar = { sino: "igreja", trem: "trem", galo: "galo", fogos: "fogos", risada: "criança rindo", palmas: "palmas", passos: "pegadas", motosserra: "motosserra" };
const svgItem = (id, nome, svg) => ({ id, nome, tipo: "svg", svg });
const CATS = [
  { id: "pers", nome: "Personagens", itens: [
    ...PERS.flatMap(([t, n]) => POSES.map(([a, q, nq, pose]) => ({ id: `${t}-${a}`, nome: `${n} ${pose}`, tipo: "sprite", src: `${NMT}${t}-${a}.webp?v=2`, q, nq }))),
    ...Object.keys(ROUPA).map(k => ({ id: "vest-" + k, nome: "Lontrilha com roupa " + ROUPA[k], tipo: "img", src: `${VEST}lontrilha-${k}.webp` })),
    ...["sol", "chuva", "frio", "vento", "nublado"].map(k => ({ id: "atmo-" + k, nome: "Atmosfera " + ROUPA[k], tipo: "img", src: `${CLI}atmosfera-${k}.webp` }))
  ] },
  { id: "bichos", nome: "Bichos", grupos: GRUPOS, itens: BICHOS.map(b => ({ id: b.id, nome: b.nome, tipo: "foto", src: b.foto, grupo: b.grupo })) },
  { id: "natureza", nome: "Natureza e tempo", itens: [
    ...Object.entries(CLIMA).map(([k, c]) => svgItem("clima-" + k, c.nome, c.svg)),
    svgItem("arvore", "Árvore", ARVORE), svgItem("terra", "Terra", TERRA),
    ...["flor", "montanha", "nuvem", "pedra", "arcoiris"].map(k => svgItem(k, k, NOVOS[k]))
  ] },
  { id: "lugares", nome: "Lugares e caminhos", itens: [
    ...["casa", "escola", "ponte", "carro", "onibus", "bicicleta", "barco"].map(k => svgItem(k, k, NOVOS[k])),
    ...LUGAR.filter(l => nomeLugar[l.id] && !["motosserra", "palmas"].includes(l.id)).map(l => svgItem("lugar-" + l.id, nomeLugar[l.id], l.arte))
  ] },
  { id: "roca", nome: "Roça e feira", itens: [...Object.entries(PRODUTOS).map(([k, p]) => svgItem("prod-" + k, p.nome, p.svg)), svgItem("sacola", "sacola", SACOLA)] },
  { id: "coisas", nome: "Coisas", itens: [...ITENS.map(i => svgItem("lixo-" + i.id, i.nome, i.svg)), svgItem("coracao", "coração", NOVOS.coracao), svgItem("estrela", "estrela", NOVOS.estrela)] },
  { id: "baloes", nome: "Balões de fala", itens: [["fala", "Balão de fala"], ["pensa", "Balão de pensamento"], ["grito", "Balão de grito"], ["placa", "Placa com texto"]].map(([k, n]) => ({ id: "balao-" + k, nome: n, tipo: "balao", forma: k })) },
  { id: "cenarios", nome: "Cenários", itens: PAISAGENS.filter(p => p.svg).map(p => ({ id: "cen-" + p.id, nome: p.nome, tipo: "cenario", svg: pinta(p.svg) })) }
];
// o cenário vem colorido com as cores "de verdade" das paisagens do Pinta Macacu
function pinta(s) {
  return s.replace(/data-cor="(#[0-9a-fA-F]{3,8})"([^>]*?)fill="#fff"/g, (m, c, meio) => /data-traco="1"/.test(m) ? m : `data-cor="${c}"${meio}fill="${c}"`)
    .replace(/<path([^>]*?)data-traco="1"([^>]*?)data-cor="(#[0-9a-fA-F]{3,8})"/g, (m, a, b, c) => m)
    .replace(/(<[^>]*data-traco="1"[^>]*?)stroke="#[0-9a-fA-F]{3,8}"/g, (m, a) => { const c = (m.match(/data-cor="(#[0-9a-fA-F]+)"/) || [])[1]; return c ? `${a}stroke="${c}"` : m; });
}
// uma imagem para cada figurinha (os SVG viram imagem uma vez só)
const imgs = new Map();
function imagem(it) {
  if (imgs.has(it.id)) return imgs.get(it.id);
  const im = new Image();
  if (it.tipo === "svg" || it.tipo === "cenario") {
    let s = it.svg; if (!/\swidth=/.test(s.slice(0, 200))) { const vb = (s.match(/viewBox="([^"]+)"/) || [, "0 0 100 100"])[1].split(/\s+/).map(Number); const k = it.tipo === "cenario" ? 1600 / Math.max(vb[2], vb[3]) : 400 / Math.max(vb[2], vb[3]); s = s.replace("<svg ", `<svg width="${Math.round(vb[2] * k)}" height="${Math.round(vb[3] * k)}" `); }
    // passa pelo leitor de HTML (tolerante) e volta como XML válido: atributos repetidos quebram a imagem
    const svgEl = new DOMParser().parseFromString(s, "text/html").querySelector("svg");
    if (svgEl) { svgEl.setAttribute("xmlns", "http://www.w3.org/2000/svg"); s = new XMLSerializer().serializeToString(svgEl); }
    im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s);
  } else if (it.src) im.src = it.src;
  imgs.set(it.id, im); return im;
}
const miniatura = it => {
  if (it.tipo === "sprite") return `<i class="sp" style="--n:${it.nq};background-image:url(${it.src});background-position:${it.nq > 1 ? (it.q / (it.nq - 1)) * 100 : 0}% 0;animation:none"></i>`;
  if (it.tipo === "svg" || it.tipo === "cenario") return it.svg;
  if (it.tipo === "balao") return BALAO_ICO[it.forma];
  return `<img src="${it.src}" alt="" loading="lazy">`;
};
const BALAO_ICO = {
  fala: sv(`<path d="M14 18h72a8 8 0 0 1 8 8v34a8 8 0 0 1-8 8H44l-18 16 4-16H14a8 8 0 0 1-8-8V26a8 8 0 0 1 8-8z" fill="#fff" ${K}/><path d="M24 36h52M24 50h36" ${K}/>`),
  pensa: sv(`<path d="M30 66c-16 0-22-18-10-26-4-16 14-26 26-18 6-12 28-12 32 4 14 0 18 18 8 26 4 12-12 20-22 14-8 8-26 8-34 0z" fill="#fff" ${K}/><circle cx="24" cy="80" r="6" fill="#fff" ${K}/><circle cx="14" cy="92" r="4" fill="#fff" ${K}/>`),
  grito: sv(`<path d="m50 6 8 14 16-8-2 18 18 2-12 14 12 12-18 4 4 18-16-8-10 16-8-16-16 8 2-18-18-2 12-14-12-12 18-4-2-18 16 8z" fill="#ffd23f" ${K}/>`),
  placa: sv(`<path d="M46 60h8v34h-8z" fill="#9c6a42" ${K}/><path d="M10 20h80v42H10z" fill="#f2c58a" ${K}/><path d="M22 36h56M22 48h40" ${K}/>`)
};

/* ---------- a folha: páginas, camada de desenho e figurinhas ---------- */
const cv = $("#tela"), cx = cv.getContext("2d");
const CORES = ["#2b2118", "#ef4b3c", "#ff9f43", "#ffd23f", "#9ccf5a", "#3f8f3a", "#8fd3ff", "#2f7fd0", "#9a6bd6", "#ff7aa8", "#8a5a32", "#f2c58a", "#9aa3ad", "#ffffff"];
const TAM = [3, 7, 14, 28, 54];
const MAXPAG = 4;
const emPe = () => innerHeight > innerWidth * 1.15;
let W = 1200, H = 900;
const novaPag = () => { const b = document.createElement("canvas"); b.width = W; b.height = H; const g = b.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, W, H); return { base: b, bx: g, objs: [], hist: [], redo: [] }; };
let pags = [], atual = 0, sel = null;
const P = () => pags[atual];
function comecaHistoria() { const p = emPe(); W = p ? 900 : 1200; H = p ? 1200 : 900; cv.width = W; cv.height = H; pags = [novaPag()]; atual = 0; sel = null; desenhaPaginas(); render(); encaixaFolha(); }
let cor = CORES[0], tam = TAM[2], modo = "caneta";
// desfazer e refazer: cada página guarda as últimas 30 versões (antes de cada traço, figurinha ou mudança)
const foto = p => ({ img: p.bx.getImageData(0, 0, W, H), objs: JSON.stringify(p.objs.map(o => ({ ...o, im: undefined }))) });
const volta = (p, h) => { p.bx.putImageData(h.img, 0, 0); p.objs = JSON.parse(h.objs); sel = null; render(); };
const guarda = () => { const p = P(); p.hist.push(foto(p)); if (p.hist.length > 30) p.hist.shift(); p.redo = []; };
// o desenho em andamento fica guardado no aparelho: sair da página, recarregar ou fechar o navegador não apaga mais
let podeSalvar = false, tSalva = 0;
function agendaSalvar() { if (!podeSalvar) return; clearTimeout(tSalva); tSalva = setTimeout(salvaAgora, 1500); }
function salvaAgora() {
  if (!podeSalvar) return; clearTimeout(tSalva);
  try { Gv.poe("desenha:atual", { W, H, tema, atual, at: Date.now(), pags: pags.map(p => ({ base: p.base.toDataURL("image/png"), objs: JSON.stringify(p.objs.map(o => ({ ...o, im: undefined }))) })) }); } catch (e) {}
}
addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") salvaAgora(); });
addEventListener("pagehide", salvaAgora);
const itemPorId = id => { for (const c of CATS) { const i = c.itens.find(x => x.id === id); if (i) return i; } return null; };
function desenhaObj(g, o) {
  const it = itemPorId(o.id); if (!it) return;
  g.save(); g.translate(o.x, o.y); g.rotate(o.rot || 0); if (o.flip) g.scale(-1, 1);
  const s = o.s;
  if (it.tipo === "balao") { if (o.flip) g.scale(-1, 1); balao(g, it.forma, o); g.restore(); return; }
  const im = imagem(it);
  if (!im.complete || !im.naturalWidth) { g.restore(); im.onload = render; return; }
  if (it.tipo === "sprite") { const fh = im.naturalHeight; g.drawImage(im, it.q * fh, 0, fh, fh, -s / 2, -s / 2, s, s); }
  else if (it.tipo === "foto") {
    const r = s / 2.4, q = Math.min(im.naturalWidth, im.naturalHeight);
    g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.save(); g.clip(); g.drawImage(im, (im.naturalWidth - q) / 2, (im.naturalHeight - q) / 2, q, q, -r, -r, r * 2, r * 2); g.restore();
    g.lineWidth = Math.max(4, s / 40); g.strokeStyle = "#fff"; g.stroke();
  } else { const k = Math.min(s / im.naturalWidth, s / im.naturalHeight); const w = im.naturalWidth * k, h = im.naturalHeight * k; g.drawImage(im, -w / 2, -h / 2, w, h); }
  g.restore();
}
// medidas da figurinha (para tocar, mover e mostrar a moldura)
function caixaObj(o) {
  const it = itemPorId(o.id);
  if (it && it.tipo === "balao") return { w: o.s * 1.5, h: o.s * (o.forma === "placa" ? 1.05 : .95) };
  if (it && (it.tipo === "svg" || it.tipo === "img")) { const im = imagem(it); if (im.naturalWidth) { const k = Math.min(o.s / im.naturalWidth, o.s / im.naturalHeight); return { w: im.naturalWidth * k, h: im.naturalHeight * k }; } }
  if (it && it.tipo === "foto") return { w: o.s / 1.2, h: o.s / 1.2 };
  return { w: o.s, h: o.s };
}
function linhas(g, txt, larg) { const ps = String(txt || "").split(/\s+/).filter(Boolean), ls = []; let l = ""; for (const p of ps) { const t = l ? l + " " + p : p; if (g.measureText(t).width > larg && l) { ls.push(l); l = p; } else l = t; } if (l) ls.push(l); return ls; }
function balao(g, forma, o) {
  const w = o.s * 1.5, h = o.s * .95, x = -w / 2, y = -h / 2;
  g.lineWidth = Math.max(4, o.s / 45); g.strokeStyle = "#3b2a1e"; g.lineJoin = "round";
  g.fillStyle = forma === "grito" ? "#ffe680" : forma === "placa" ? "#f2c58a" : "#fff";
  g.beginPath();
  if (forma === "fala") { const r = h * .2; g.roundRect(x, y, w, h * .8, r); g.moveTo(x + w * .26, y + h * .8); g.lineTo(x + w * .14 * (o.flip ? -1 : 1) + (o.flip ? w * .9 : 0), y + h); g.lineTo(x + w * .42, y + h * .8); }
  else if (forma === "pensa") { g.ellipse(0, -h * .08, w / 2, h * .42, 0, 0, Math.PI * 2); }
  else if (forma === "grito") { const n = 14; for (let i = 0; i <= n * 2; i++) { const a = i / (n * 2) * Math.PI * 2, rr = i % 2 ? .78 : 1; g.lineTo(Math.cos(a) * w / 2 * rr, Math.sin(a) * h / 2 * rr * .9); } g.closePath(); }
  else { g.rect(x, y, w, h * .72); }
  g.fill(); g.stroke();
  if (forma === "fala") { g.save(); g.beginPath(); g.fillStyle = "#fff"; g.rect(x + w * .25, y + h * .8 - g.lineWidth, w * .18, g.lineWidth * 1.6); g.fill(); g.restore(); }
  if (forma === "pensa") { for (const [cx2, cy2, r] of [[-w * .3, h * .42, h * .07], [-w * .4, h * .55, h * .045]]) { g.beginPath(); g.arc(cx2, cy2, r, 0, Math.PI * 2); g.fill(); g.stroke(); } }
  if (forma === "placa") { g.fillStyle = "#9c6a42"; g.fillRect(-w * .04, y + h * .72, w * .08, h * .28); g.strokeRect(-w * .04, y + h * .72, w * .08, h * .28); }
  const area = forma === "grito" ? w * .55 : w * .84, topo = forma === "placa" ? y + h * .36 : forma === "fala" ? y + h * .4 : -h * .08;
  let fs = Math.round(o.s / 5.2); g.font = `600 ${fs}px Fredoka, sans-serif`; let ls = linhas(g, o.txt, area);
  while (ls.length > 3 && fs > 14) { fs -= 2; g.font = `600 ${fs}px Fredoka, sans-serif`; ls = linhas(g, o.txt, area); }
  g.fillStyle = "#2b2118"; g.textAlign = "center"; g.textBaseline = "middle";
  ls.slice(0, 4).forEach((l, i) => g.fillText(l, 0, topo + (i - (Math.min(ls.length, 4) - 1) / 2) * fs * 1.12));
}
function compoe(g, p, comSel) {
  g.drawImage(p.base, 0, 0);
  for (const o of p.objs) desenhaObj(g, o);
  if (comSel && sel) { const b = caixaObj(sel); g.save(); g.translate(sel.x, sel.y); g.setLineDash([16, 10]); g.lineWidth = 5; g.strokeStyle = "#2f7fd0"; g.strokeRect(-b.w / 2 - 10, -b.h / 2 - 10, b.w + 20, b.h + 20); g.restore(); }
}
function render() { cx.clearRect(0, 0, W, H); compoe(cx, P(), true); posicionaMenu(); agendaSalvar(); }

/* ---------- ferramentas ---------- */
const F = $("#ferr");
const grupo = (rot, cls = "") => { const g = el("div", { class: "grupo " + cls, role: "radiogroup", "aria-label": rot }); F.append(g); return g; };
const gc = grupo("Cores");
const riscando = () => ["lapis", "caneta", "pincel", "giz", "balde"].includes(modo);
const usaCor = (c, b) => { cor = c; if (!riscando()) escolheModo(ultimoRisco); marca(gc, b); };
for (const c of CORES) { const b = el("button", { type: "button", class: "cor", "aria-label": "cor", style: `background:${c}` }); b.onclick = () => usaCor(c, b); gc.append(b); }
// mais cores: a grade com todas as cores; a escolhida fica num botão antes do arco-íris
let corLivre = null;
const bArco = el("button", { type: "button", class: "cor cor-livre", "aria-label": "Mais cores", title: "Mais cores" }, ARCO);
bArco.onclick = async () => {
  const c = await escolheCor(corLivre?.dataset.c); if (!c) return;
  if (!corLivre) { corLivre = el("button", { type: "button", class: "cor escolhida", "aria-label": "cor escolhida" }); bArco.before(corLivre); }
  corLivre.style.background = c; corLivre.dataset.c = c; corLivre.onclick = () => usaCor(c, corLivre); usaCor(c, corLivre);
};
gc.append(bArco);
const gt = grupo("Grossura");
for (const t of TAM) { const b = el("button", { type: "button", class: "tam", "aria-label": `pincel ${t}` }, `<i style="width:${Math.min(40, t)}px;height:${Math.min(40, t)}px"></i>`); b.onclick = () => { tam = t; marca(gt, b); if (!riscando() && modo !== "borracha") escolheModo(ultimoRisco); }; gt.append(b); }
const gm = grupo("Ferramenta");
const bLapis = el("button", { type: "button", class: "modo-b", "aria-label": "lápis de cor", title: "Lápis de cor" }, ICO.lapis);
const bCaneta = el("button", { type: "button", class: "modo-b", "aria-label": "canetinha", title: "Canetinha" }, ICO.caneta);
const bPincel = el("button", { type: "button", class: "modo-b", "aria-label": "pincel", title: "Pincel" }, ICO.pincel);
const bGiz = el("button", { type: "button", class: "modo-b", "aria-label": "giz de cera", title: "Giz de cera" }, ICO.giz);
const bBalde = el("button", { type: "button", class: "modo-b", "aria-label": "balde de tinta" }, '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2.2" stroke-linejoin="round"><path d="M4 11l7-7 8 8-7 7z" fill="#8fd3ff"/><path d="M19 15c0 2 1 3 1 4a1.5 1.5 0 0 1-3 0c0-1 1-2 2-4z" fill="#2f7fd0"/></svg>');
const bBorr = el("button", { type: "button", class: "modo-b", "aria-label": "borracha" }, ICONE.borracha);
const bMao = el("button", { type: "button", class: "modo-b", "aria-label": "mover figurinhas" }, '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11V4a1.5 1.5 0 0 1 3 0v7M14 11V5.5a1.5 1.5 0 0 1 3 0V12M17 10a1.5 1.5 0 0 1 3 0v4c0 4-3 7-7 7h-1c-3 0-4.5-1.5-6-4l-2.5-4a1.6 1.6 0 0 1 2.6-1.8L8 13" fill="#ffe2c4"/></svg>');
bLapis.onclick = () => escolheModo("lapis"); bCaneta.onclick = () => escolheModo("caneta"); bPincel.onclick = () => escolheModo("pincel"); bGiz.onclick = () => escolheModo("giz"); bBalde.onclick = () => escolheModo("balde"); bBorr.onclick = () => escolheModo("borracha"); bMao.onclick = () => escolheModo("mover");
gm.append(bLapis, bCaneta, bPincel, bGiz, bBalde, bBorr, bMao);
// figurinhas: um botão por gaveta
const gk = grupo("Figurinhas", "cats");
const ICO_CAT = { pers: CATS[0].itens[0], bichos: CATS[1].itens.find(i => i.id === "mico-leao") || CATS[1].itens[0], natureza: CATS[2].itens.find(i => i.id === "arvore"), lugares: CATS[3].itens[0], roca: CATS[4].itens[0], coisas: CATS[5].itens.find(i => i.id === "estrela"), baloes: CATS[6].itens[0], cenarios: CATS[7].itens[0] };
for (const c of CATS) { const b = el("button", { type: "button", class: "carimbo cat-b", "aria-label": c.nome, title: c.nome }, miniatura(ICO_CAT[c.id])); b.onclick = () => abreGaveta(c); gk.append(b); }
function marca(g, b) { g.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); }
let ultimoRisco = "caneta";
function escolheModo(m) {
  modo = m; if (["lapis", "caneta", "pincel", "giz"].includes(m)) ultimoRisco = m;
  const B = { lapis: bLapis, caneta: bCaneta, pincel: bPincel, giz: bGiz, balde: bBalde, borracha: bBorr, mover: bMao };
  Object.values(B).forEach(x => x.classList.remove("on")); B[m]?.classList.add("on");
  if (m !== "mover" && sel) { sel = null; render(); }
  cv.style.cursor = m === "mover" ? "grab" : "crosshair";
}
marca(gc, gc.children[0]); marca(gt, gt.children[2]); escolheModo("caneta");

/* ---------- gaveta de figurinhas ---------- */
const gav = el("div", { class: "gaveta oculto", role: "dialog", "aria-label": "Figurinhas" });
document.body.append(gav);
function abreGaveta(c, grupoSel = "") {
  const itens = c.grupos && grupoSel ? c.itens.filter(i => i.grupo === grupoSel) : c.itens;
  gav.innerHTML = `<div class="gav-caixa"><div class="gav-topo"><b>${c.nome}</b><button type="button" class="redondo" id="gav-fecha" aria-label="Fechar">✕</button></div>
    <nav class="gav-abas">${CATS.map(x => `<button type="button" data-cat="${x.id}" class="${x === c ? "on" : ""}">${x.nome}</button>`).join("")}</nav>
    ${c.grupos ? `<nav class="gav-abas sub"><button type="button" data-g="" class="${!grupoSel ? "on" : ""}">Todos</button>${Object.entries(c.grupos).map(([k, g]) => `<button type="button" data-g="${k}" class="${grupoSel === k ? "on" : ""}">${g.curto}</button>`).join("")}</nav>` : ""}
    ${c.id === "cenarios" ? `<p class="gav-dica">O cenário vai para o fundo da página. As figurinhas e o desenho ficam por cima.</p>` : c.id === "baloes" ? `<p class="gav-dica">Escolha o balão e escreva o que o personagem diz ou pensa. Pode pedir ajuda a um adulto.</p>` : ""}
    <div class="gav-grade ${c.id === "cenarios" ? "largo" : ""}">${itens.map(i => `<button type="button" class="gav-it t-${i.tipo}" data-it="${i.id}" aria-label="${i.nome}" title="${i.nome}">${miniatura(i)}</button>`).join("")}</div></div>`;
  gav.classList.remove("oculto");
  gav.querySelector("#gav-fecha").onclick = () => gav.classList.add("oculto");
  gav.onclick = e => { if (e.target === gav) gav.classList.add("oculto"); };
  gav.querySelectorAll("[data-cat]").forEach(b => b.onclick = () => abreGaveta(CATS.find(x => x.id === b.dataset.cat)));
  gav.querySelectorAll("[data-g]").forEach(b => b.onclick = () => abreGaveta(c, b.dataset.g));
  gav.querySelectorAll("[data-it]").forEach(b => b.onclick = () => { gav.classList.add("oculto"); usa(itemPorId(b.dataset.it)); });
}
function usa(it) {
  if (it.tipo === "cenario") {
    const im = imagem(it), vai = () => { guarda(); const p = P(), k = Math.max(W / im.naturalWidth, H / im.naturalHeight), w = im.naturalWidth * k, h = im.naturalHeight * k; p.bx.fillStyle = "#fff"; p.bx.fillRect(0, 0, W, H); p.bx.drawImage(im, (W - w) / 2, (H - h) / 2, w, h); render(); efeito.pinta(); fala("Que cenário bonito! Agora coloque os personagens e conte a sua história."); };
    if (im.complete && im.naturalWidth) vai(); else im.onload = vai; return;
  }
  if (it.tipo === "balao") { pedeTexto("", txt => poe(it, { txt, s: 300 })); return; }
  imagem(it); poe(it, { s: it.tipo === "foto" ? 260 : it.tipo === "sprite" || it.tipo === "img" ? 300 : 260 });
}
function poe(it, extra) {
  guarda();
  const n = P().objs.length, o = { id: it.id, x: W / 2 + ((n % 5) - 2) * 40, y: H / 2 + ((n % 3) - 1) * 40, rot: 0, flip: false, ...extra };
  if (it.tipo === "balao") o.forma = it.forma;
  P().objs.push(o); sel = o; escolheModo("mover"); sel = o; render(); efeito.pega();
  fala("Arraste a figurinha para onde quiser. Use os botões para aumentar, diminuir ou virar.", { mostrar: false });
}
// texto dos balões
const dlg = el("div", { class: "premio oculto", role: "dialog", "aria-label": "Texto do balão" });
dlg.innerHTML = `<form class="cartao envio"><h2>O que está escrito?</h2><label>Texto do balão<input id="b-txt" maxlength="80" autocomplete="off" placeholder="Ex.: Olha a cachoeira!"></label><p class="msg">Pode deixar vazio e escrever depois com o lápis.</p><div class="acoes"><button class="grande-btn claro" type="button" id="b-volta">Voltar</button><button class="grande-btn" type="submit">Pronto</button></div></form>`;
document.body.append(dlg);
let aoTexto = null;
function pedeTexto(ini, cb) { aoTexto = cb; dlg.querySelector("#b-txt").value = ini || ""; dlg.classList.remove("oculto"); setTimeout(() => dlg.querySelector("#b-txt").focus(), 50); }
dlg.querySelector("form").onsubmit = e => { e.preventDefault(); dlg.classList.add("oculto"); aoTexto && aoTexto(dlg.querySelector("#b-txt").value.trim()); aoTexto = null; };
dlg.querySelector("#b-volta").onclick = () => { dlg.classList.add("oculto"); aoTexto = null; };

/* ---------- botões da figurinha escolhida ---------- */
const menu = el("div", { class: "fig-menu oculto", role: "toolbar", "aria-label": "Figurinha escolhida" });
const MB = [["menor", "Diminuir", "−"], ["maior", "Aumentar", "+"], ["virar", "Virar", "⇄"], ["texto", "Mudar o texto", "Aa"], ["frente", "Trazer para a frente", "▲"], ["apaga", "Tirar", "✕"]];
menu.innerHTML = MB.map(([k, n, t]) => `<button type="button" data-m="${k}" aria-label="${n}" title="${n}">${t}</button>`).join("");
document.querySelector(".tela-desenho").append(menu);
menu.onpointerdown = e => e.stopPropagation();
menu.onclick = e => {
  const k = e.target.closest("[data-m]")?.dataset.m; if (!k || !sel) return;
  const p = P(); guarda();
  if (k === "menor") sel.s = Math.max(70, sel.s / 1.2);
  if (k === "maior") sel.s = Math.min(Math.max(W, H) * 1.2, sel.s * 1.2);
  if (k === "virar") sel.flip = !sel.flip;
  if (k === "frente") { p.objs.splice(p.objs.indexOf(sel), 1); p.objs.push(sel); }
  if (k === "apaga") { p.objs.splice(p.objs.indexOf(sel), 1); sel = null; }
  if (k === "texto") { const o = sel; p.hist.pop(); pedeTexto(o.txt, t => { guarda(); o.txt = t; render(); }); return; }
  efeito.pega(); render();
};
function posicionaMenu() {
  if (!sel) { menu.classList.add("oculto"); return; }
  const r = cv.getBoundingClientRect(), c = cv.parentElement.getBoundingClientRect(), k = r.width / W, b = caixaObj(sel);
  menu.classList.remove("oculto");
  menu.querySelector('[data-m="texto"]').hidden = itemPorId(sel.id)?.tipo !== "balao";
  const mw = menu.offsetWidth, mh = menu.offsetHeight;
  let x = r.left - c.left + sel.x * k - mw / 2, y = r.top - c.top + (sel.y - b.h / 2 - 14) * k - mh - 6;
  if (y < r.top - c.top + 4) y = r.top - c.top + (sel.y + b.h / 2 + 14) * k + 6;
  x = Math.max(r.left - c.left + 4, Math.min(x, r.right - c.left - mw - 4)); y = Math.max(r.top - c.top + 4, Math.min(y, r.bottom - c.top - mh - 4));
  menu.style.left = x + "px"; menu.style.top = y + "px";
}

/* ---------- desenhar e mover ---------- */
const ponto = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
const naFig = (x, y) => { const os = P().objs; for (let i = os.length - 1; i >= 0; i--) { const o = os[i], b = caixaObj(o); if (Math.abs(x - o.x) <= b.w / 2 + 10 && Math.abs(y - o.y) <= b.h / 2 + 10) return o; } return null; };
let ult = null, arr = null;
const dedos = new Map();
cv.addEventListener("pointerdown", e => {
  e.preventDefault(); cv.setPointerCapture(e.pointerId); const [x, y] = ponto(e);
  dedos.set(e.pointerId, [x, y]);
  if (modo === "mover") {
    if (dedos.size === 2 && sel) { const [a, b] = [...dedos.values()]; arr = { pinça: true, d0: Math.hypot(a[0] - b[0], a[1] - b[1]), s0: sel.s }; return; }
    const o = naFig(x, y); sel = o;
    if (o) { guarda(); arr = { dx: x - o.x, dy: y - o.y }; cv.style.cursor = "grabbing"; }
    render(); return;
  }
  // tocou numa figurinha com outra ferramenta: escolhe a figurinha para mover
  const o = naFig(x, y);
  if (o && modo === "caneta" && e.pointerType !== "mouse" && false) { escolheModo("mover"); sel = o; render(); return; }
  guarda();
  if (modo === "balde") { balde(x | 0, y | 0, cor); efeito.pinta(); render(); return; }
  ult = [x, y]; traco(x, y, x + 0.1, y + 0.1); render();
});
cv.addEventListener("pointermove", e => {
  if (dedos.has(e.pointerId)) dedos.set(e.pointerId, ponto(e));
  if (modo === "mover" && arr && sel) {
    if (arr.pinça && dedos.size >= 2) { const [a, b] = [...dedos.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); sel.s = Math.max(70, Math.min(Math.max(W, H) * 1.2, arr.s0 * d / (arr.d0 || 1))); render(); return; }
    if (!arr.pinça) { const [x, y] = ponto(e); sel.x = Math.max(0, Math.min(W, x - arr.dx)); sel.y = Math.max(0, Math.min(H, y - arr.dy)); render(); }
    return;
  }
  if (!ult) return;
  for (const ev of (e.getCoalescedEvents?.() || [e])) { const [x, y] = ponto(ev); traco(ult[0], ult[1], x, y); ult = [x, y]; }
  render();
});
const fim = e => { dedos.delete(e.pointerId); ult = null; if (dedos.size === 0) { arr = null; if (modo === "mover") cv.style.cursor = "grab"; } };
cv.addEventListener("pointerup", fim); cv.addEventListener("pointercancel", fim);
// canetinha: traço liso; lápis e giz de cera: com o grão do papel; pincel: borda macia
function traco(x0, y0, x1, y1) {
  const g = P().bx; g.save();
  g.lineCap = "round"; g.lineJoin = "round";
  if (modo === "borracha") { g.strokeStyle = "#fff"; g.lineWidth = tam * 1.6; }
  else if (modo === "lapis") { g.strokeStyle = padrao(g, cor, "lapis"); g.lineWidth = Math.max(2, tam * .7); }
  else if (modo === "giz") { g.strokeStyle = padrao(g, cor, "giz"); g.lineWidth = tam * 1.2; }
  else if (modo === "pincel") { g.strokeStyle = cor; g.lineWidth = tam; g.shadowColor = cor; g.shadowBlur = Math.max(2, tam * .3); g.globalAlpha = .9; }
  else { g.strokeStyle = cor; g.lineWidth = tam; }
  g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.restore();
}
// balde de tinta (preenche a área fechada da camada de desenho)
function balde(x, y, hex) {
  const g = P().bx, img = g.getImageData(0, 0, W, H), d = img.data;
  const i0 = (y * W + x) * 4, alvo = [d[i0], d[i0 + 1], d[i0 + 2]];
  const n = parseInt(hex.slice(1), 16), cr = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  if (Math.abs(alvo[0] - cr[0]) + Math.abs(alvo[1] - cr[1]) + Math.abs(alvo[2] - cr[2]) < 8) return;
  const parecido = i => Math.abs(d[i] - alvo[0]) + Math.abs(d[i + 1] - alvo[1]) + Math.abs(d[i + 2] - alvo[2]) < 90;
  const pilha = [x, y], visto = new Uint8Array(W * H);
  while (pilha.length) {
    const py = pilha.pop(), px = pilha.pop(); let xx = px;
    while (xx >= 0 && !visto[py * W + xx] && parecido((py * W + xx) * 4)) xx--;
    xx++; let cimaOk = false, baixoOk = false;
    while (xx < W && !visto[py * W + xx] && parecido((py * W + xx) * 4)) {
      const p = py * W + xx, i = p * 4; visto[p] = 1; d[i] = cr[0]; d[i + 1] = cr[1]; d[i + 2] = cr[2]; d[i + 3] = 255;
      if (py > 0) { const q = (py - 1) * W + xx; if (!visto[q] && parecido(q * 4)) { if (!cimaOk) { pilha.push(xx, py - 1); cimaOk = true; } } else cimaOk = false; }
      if (py < H - 1) { const q = (py + 1) * W + xx; if (!visto[q] && parecido(q * 4)) { if (!baixoOk) { pilha.push(xx, py + 1); baixoOk = true; } } else baixoOk = false; }
      xx++;
    }
  }
  g.putImageData(img, 0, 0);
}

/* ---------- páginas da história ---------- */
const barra = el("div", { class: "paginas", role: "tablist", "aria-label": "Páginas da história" });
document.querySelector(".tela-desenho").prepend(barra);
function desenhaPaginas() {
  barra.innerHTML = pags.map((_, i) => `<button type="button" role="tab" data-p="${i}" class="${i === atual ? "on" : ""}" aria-label="Página ${i + 1}">${i + 1}</button>`).join("") +
    (pags.length < MAXPAG ? `<button type="button" class="mais" data-p="novo" aria-label="Nova página">+ página</button>` : "") +
    (pags.length > 1 ? `<button type="button" class="tira" data-p="tira" aria-label="Tirar esta página">✕</button>` : "");
  barra.querySelectorAll("[data-p]").forEach(b => b.onclick = () => {
    const v = b.dataset.p; sel = null;
    if (v === "novo") { pags.push(novaPag()); atual = pags.length - 1; fala(`Página ${atual + 1}! O que acontece agora na história?`); }
    else if (v === "tira") { if (!confirmaTira()) return; pags.splice(atual, 1); atual = Math.max(0, atual - 1); }
    else atual = +v;
    desenhaPaginas(); render();
  });
}
let tiraT = 0;
function confirmaTira() { const b = barra.querySelector(".tira"); if (Date.now() - tiraT < 2500) { tiraT = 0; return true; } tiraT = Date.now(); b.textContent = "Tirar?"; fala("Toque de novo para tirar esta página.", { mostrar: false }); setTimeout(() => { if (b.isConnected) b.textContent = "✕"; }, 2500); return false; }

// a história inteira numa imagem só (páginas lado a lado, com o número de cada uma)
function imagemFinal(larg) {
  const n = pags.length, col = n === 4 ? 2 : n, lin = n === 4 ? 2 : 1, m = 24;
  const c = document.createElement("canvas"); c.width = col * W + (col + 1) * m; c.height = lin * H + (lin + 1) * m;
  const g = c.getContext("2d"); g.fillStyle = n > 1 ? "#fff7e8" : "#fff"; g.fillRect(0, 0, c.width, c.height);
  pags.forEach((p, i) => {
    const x = m + (i % col) * (W + m), y = m + Math.floor(i / col) * (H + m);
    g.save(); g.translate(x, y); compoe(g, p, false); g.restore();
    if (n > 1) { g.fillStyle = "#3b2a1e"; g.beginPath(); g.arc(x + 46, y + 46, 30, 0, Math.PI * 2); g.fill(); g.fillStyle = "#fff"; g.font = "700 36px Fredoka, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(i + 1), x + 46, y + 48); }
  });
  if (n === 1) { const g2 = document.createElement("canvas"); g2.width = W; g2.height = H; g2.getContext("2d").drawImage(c, -m, -m); return g2; }
  if (!larg || c.width <= larg) return c;
  const r = document.createElement("canvas"); r.width = larg; r.height = Math.round(c.height * larg / c.width); r.getContext("2d").drawImage(c, 0, 0, r.width, r.height); return r;
}

/* ---------- botões ---------- */
$("#desfaz").onclick = () => { const p = P(), h = p.hist.pop(); if (!h) { fala("Não tem mais nada para desfazer.", { mostrar: false }); return; } p.redo.push(foto(p)); volta(p, h); efeito.pega(); };
$("#refaz").onclick = () => { const p = P(), r = p.redo.pop(); if (!r) { fala("Não tem nada para refazer.", { mostrar: false }); return; } p.hist.push(foto(p)); volta(p, r); efeito.pega(); };
$("#limpa").onclick = () => {
  if (pags.length > 1 || P().objs.length) { if (Date.now() - limpaT > 2500) { limpaT = Date.now(); const b = $("#limpa"), t = b.textContent; b.textContent = "Toque de novo"; fala("Toque de novo para começar uma folha nova. A história atual vai sumir.", { mostrar: false }); setTimeout(() => (b.textContent = t), 2500); return; } }
  limpaT = 0; Gv.tira("desenha:atual"); comecaHistoria(); fala("Folha nova! Pode começar.");
};
let limpaT = 0;
$("#salva").onclick = () => {
  sel = null; render();
  const hist = pags.length > 1;
  abrePartilha({ pega: () => imagemFinal(), arq: hist ? "historia-macacu.png" : "desenho-macacu.png", titulo: hist ? "Minha história de Cachoeiras de Macacu" : "Meu desenho de Cachoeiras de Macacu", galeria: false,
    conta: async () => { await guardaDesenho({ img: reduz(imagemFinal(1600)), tema, paginas: pags.length }); return "Guardado em Meus desenhos! Dá para ver e continuar em qualquer aparelho com a mesma conta."; } });
};
const form = $("#form-envio");
$("#envia").onclick = () => { sel = null; render(); form.classList.remove("oculto"); $("#e-nome").focus(); fala("Escreva o seu primeiro nome. Peça ajuda a um adulto!"); };
$("#e-cancela").onclick = () => form.classList.add("oculto");
$("#f-envio").onsubmit = async ev => {
  ev.preventDefault(); const msg = $("#e-msg"), bt = $("#e-manda");
  const nome = $("#e-nome").value.trim(), escola = $("#e-escola").value.trim();
  if (nome.length < 2) { msg.textContent = "Escreva o seu primeiro nome."; return; }
  bt.disabled = true; msg.textContent = "Mandando...";
  try {
    // reduz para caber no banco (JPEG até cerca de 900 mil caracteres)
    let q = 0.85, w = 1600, dado = "";
    for (let t = 0; t < 8; t++) { dado = imagemFinal(w).toDataURL("image/jpeg", q); if (dado.length < 850000) break; q -= 0.1; if (q < 0.55) { w = Math.round(w * 0.8); q = 0.8; } }
    await mandaDesenho({ nome, escola, tema: pags.length > 1 ? `${tema} (história em ${pags.length} páginas)` : tema, img: dado });
    form.classList.add("oculto"); bt.disabled = false; msg.textContent = "";
    confete(); efeito.festa(); T.lontrilha.anim("festa", 2);
    fala("Recebemos o seu desenho! Depois que a equipe do Atlas olhar, ele vai aparecer na galeria.");
  } catch (e) {
    bt.disabled = false;
    msg.textContent = /network|offline|Failed to fetch|unavailable/i.test(String(e)) ? "Sem internet agora. Guarde o desenho e mande depois." : "Não deu para mandar agora. Tente de novo mais tarde.";
  }
};

/* ---------- a folha ocupa todo o espaço livre (e tela cheia, onde o aparelho deixa) ---------- */
const caixa = document.querySelector(".tela-desenho"), acoes = document.querySelector(".palco > .acoes");
const lado = el("div", { class: "lado" }); caixa.after(lado); lado.append(F);
function arruma() {
  const deitado = innerWidth > innerHeight;
  document.body.classList.toggle("deitado", deitado);
  if (deitado && acoes.parentElement !== lado) lado.append(acoes);
  if (!deitado && acoes.parentElement !== $("#palco")) $("#palco").append(acoes);
}
function encaixaFolha() {
  const w = caixa.clientWidth, h = caixa.clientHeight - barra.offsetHeight - 6; if (!w || h <= 0) return;
  const r = W / H, lw = Math.floor(Math.min(w, h * r));
  cv.style.width = lw + "px"; cv.style.height = Math.floor(lw / r) + "px"; posicionaMenu();
}
arruma();
addEventListener("resize", arruma);
new ResizeObserver(encaixaFolha).observe(caixa);
addEventListener("resize", encaixaFolha); addEventListener("orientationchange", () => setTimeout(encaixaFolha, 200));
comecaHistoria();
iniciar();
// desenha.html?abrir=ID: continua um desenho guardado na conta (página Meus desenhos)
const abrir = new URLSearchParams(location.search).get("abrir");
// sem ?abrir, volta o desenho que estava em andamento neste aparelho
if (!abrir) Gv.pega("desenha:atual").then(async s => {
  if (s && Array.isArray(s.pags) && s.pags.length) {
    const carrega = src => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
    W = s.W || W; H = s.H || H; cv.width = W; cv.height = H;
    const novas = [];
    for (const q of s.pags.slice(0, MAXPAG)) { const p = novaPag(), im = await carrega(q.base); if (im) p.bx.drawImage(im, 0, 0); try { p.objs = JSON.parse(q.objs || "[]"); } catch (e) {} novas.push(p); }
    pags = novas; atual = Math.min(s.atual || 0, pags.length - 1); sel = null;
    if (s.tema) { tema = s.tema; $("#tema span").textContent = tema; }
    desenhaPaginas(); render(); encaixaFolha();
    fala("O seu desenho continua aqui! Para começar outro, toque em Folha nova.");
  }
  podeSalvar = true;
}).catch(() => { podeSalvar = true; });
else setTimeout(() => (podeSalvar = true), 1500);
if (abrir) umDesenho(abrir).then(d => {
  if (!d || !/^data:image\/(jpeg|png);base64,/.test(d.img || "")) return;
  const im = new Image(); im.onload = () => {
    if (im.naturalWidth > im.naturalHeight * 1.05 !== W > H) { W = im.naturalWidth > im.naturalHeight ? 1200 : 900; H = W === 1200 ? 900 : 1200; cv.width = W; cv.height = H; pags = [novaPag()]; atual = 0; desenhaPaginas(); encaixaFolha(); }
    const p = P(), k = Math.min(W / im.naturalWidth, H / im.naturalHeight), w = im.naturalWidth * k, h = im.naturalHeight * k;
    p.bx.fillStyle = "#fff"; p.bx.fillRect(0, 0, W, H); p.bx.drawImage(im, (W - w) / 2, (H - h) / 2, w, h); render();
    if (d.tema) { tema = d.tema; $("#tema span").textContent = tema; }
    fala("Aqui está o seu desenho! Pode continuar.");
  }; im.src = d.img;
}).catch(() => {});
const de = document.documentElement;
const podeCheia = !!(de.requestFullscreen || de.webkitRequestFullscreen);
const emCheia = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
if (podeCheia) {
  const ICO_A = '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>';
  const ICO_F = '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/></svg>';
  const bc = el("button", { type: "button", class: "redondo cheia", "aria-label": "Tela cheia" }, ICO_A);
  const topo = document.querySelector(".topo"); topo.insertBefore(bc, topo.lastElementChild);
  const troca = () => { bc.innerHTML = emCheia() ? ICO_F : ICO_A; bc.setAttribute("aria-label", emCheia() ? "Sair da tela cheia" : "Tela cheia"); setTimeout(encaixaFolha, 120); };
  bc.onclick = async () => {
    try {
      if (emCheia()) await (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else await (de.requestFullscreen || de.webkitRequestFullscreen).call(de, { navigationUI: "hide" });
    } catch (e) {}
  };
  document.addEventListener("fullscreenchange", troca); document.addEventListener("webkitfullscreenchange", troca);
}
fala(tema);
