// ===== Ferramentas comuns do Pinta Macacu e do Desenha Macacu =====
// - grade de cores: a criança escolhe qualquer cor numa grade grande (tons claros, médios e escuros de cada cor)
// - textura: lápis e giz de cera deixam "furinhos" na tinta, como no papel de verdade
// - partilha: baixar a imagem, compartilhar (WhatsApp, e-mail...) e mandar para a galeria do site
import { el, fala, efeito, confete } from "./base.js";
import { mandaDesenho } from "./galeria-fb.js?v=3";

/* ---------- grade de cores ---------- */
const hsl = (h, s, l) => {
  s /= 100; l /= 100; const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = n => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1))));
  return "#" + [f(0), f(8), f(4)].map(x => x.toString(16).padStart(2, "0")).join("");
};
const MATIZES = [0, 18, 32, 45, 58, 80, 110, 145, 175, 200, 220, 255, 285, 320, 340];
const LUZ = [88, 76, 64, 52, 40, 28];
// tons de pele e de terra, que as crianças sempre procuram
const PELES = ["#fde3cf", "#f6c9a4", "#e8b088", "#d39568", "#b8774a", "#97603a", "#764826", "#55331b"];
const CINZAS = ["#ffffff", "#e6e6e6", "#c4c4c4", "#9aa3ad", "#6e7378", "#45494e", "#2b2118", "#000000"];
export const GRADE = [...LUZ.map(l => MATIZES.map(h => hsl(h, l > 80 ? 80 : 75, l))), PELES, CINZAS];
const RECENTES = "brincando_cores_recentes";
export const recentes = () => { try { return JSON.parse(localStorage.getItem(RECENTES) || "[]"); } catch { return []; } };
const lembra = c => { const r = [c, ...recentes().filter(x => x !== c)].slice(0, 8); try { localStorage.setItem(RECENTES, JSON.stringify(r)); } catch {} };
export const ARCO = '<svg viewBox="0 0 24 24"><defs><linearGradient id="arcoG" x1="0" x2="1"><stop offset="0" stop-color="#ef4b3c"/><stop offset=".25" stop-color="#ffd23f"/><stop offset=".5" stop-color="#4e9a3c"/><stop offset=".75" stop-color="#3b8fd6"/><stop offset="1" stop-color="#9a6bd6"/></linearGradient></defs><circle cx="12" cy="12" r="11" fill="url(#arcoG)"/><circle cx="12" cy="12" r="4.5" fill="#fff"/><path d="M12 9.6v4.8M9.6 12h4.8" stroke="#3b2a1e" stroke-width="1.8" stroke-linecap="round"/></svg>';

// abre a grade e devolve a cor escolhida (ou null se fechou)
export function escolheCor(atual) {
  return new Promise(ok => {
    const fundo = el("div", { class: "grade-cores", role: "dialog", "aria-label": "Escolher uma cor" });
    const rec = recentes();
    fundo.innerHTML = `<div class="gc-caixa"><div class="gc-topo"><b>Escolha a sua cor</b><button type="button" class="redondo" data-fecha aria-label="Fechar">✕</button></div>
      <div class="gc-grade">${GRADE.map(l => `<div class="gc-linha" style="--n:${l.length}">${l.map(c => `<button type="button" data-c="${c}" style="background:${c}" aria-label="cor" class="${c === atual ? "on" : ""}"></button>`).join("")}</div>`).join("")}</div>
      <div class="gc-mais">${rec.length ? `<span>Usadas agora:</span>${rec.map(c => `<button type="button" data-c="${c}" style="background:${c}" aria-label="cor usada"></button>`).join("")}` : ""}
      <label class="gc-livre" title="Misturar uma cor">${ARCO}<span>Misturar</span><input type="color" value="${atual && /^#[0-9a-f]{6}$/i.test(atual) ? atual : "#3b8fd6"}"></label></div></div>`;
    const fecha = c => { fundo.remove(); if (c) { lembra(c); efeito.pega(); } ok(c || null); };
    fundo.onclick = e => {
      if (e.target === fundo || e.target.closest("[data-fecha]")) return fecha(null);
      const b = e.target.closest("[data-c]"); if (b) fecha(b.dataset.c);
    };
    fundo.querySelector("input[type=color]").onchange = e => fecha(e.target.value);
    document.body.append(fundo);
    fala("Toque na cor que você quiser!", { mostrar: false });
  });
}

/* ---------- textura do lápis e do giz de cera ---------- */
// número de 0 a 1, sempre igual para o mesmo ponto e a mesma semente (para refazer a pintura igualzinho)
export const grao = (x, y, s = 0) => { let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
// padrão de tinta com furinhos, para o desenho em canvas (Desenha Macacu)
const padroes = new Map();
export function padrao(g, cor, tipo) {
  const k = cor + tipo; if (padroes.has(k)) return padroes.get(k);
  const N = 96, c = el("canvas", { width: N, height: N }), x = c.getContext("2d"), d = x.createImageData(N, N);
  const n = parseInt(cor.slice(1), 16), r = n >> 16 & 255, gg = n >> 8 & 255, b = n & 255;
  for (let yy = 0; yy < N; yy++) for (let xx = 0; xx < N; xx++) {
    const i = (yy * N + xx) * 4, q = grao(xx, yy, tipo === "giz" ? 7 : 3), q2 = grao(xx >> 1, yy * 3 >> 2, 11);
    // lápis: grão fino e meio transparente; giz de cera: falhas maiores, como cera no papel
    const a = tipo === "giz" ? (q2 < .3 ? 0 : q < .15 ? 90 : 235) : (q < .38 ? 0 : 150 + q * 90);
    d.data[i] = r; d.data[i + 1] = gg; d.data[i + 2] = b; d.data[i + 3] = a;
  }
  x.putImageData(d, 0, 0); const p = g.createPattern(c, "repeat"); padroes.set(k, p); return p;
}

/* ---------- ícones das ferramentas ---------- */
export const ICO = {
  lapis: '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="1.8" stroke-linejoin="round"><path d="M5 19 4 20l1-4L16 5l3 3L8 19z" fill="#f2c58a"/><path d="M16 5l3 3 1.2-1.2a1.5 1.5 0 0 0 0-2.1l-.9-.9a1.5 1.5 0 0 0-2.1 0z" fill="#ff7aa8"/><path d="M5 16l3 3" /><path d="M4 20l1.6-.4L4.4 18.4z" fill="#3b2a1e"/></svg>',
  caneta: '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2" stroke-linejoin="round"><path d="M4 20l1-5L16 4l4 4L9 19z" fill="#ffd23f"/><path d="M14 6l4 4"/></svg>',
  pincel: '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M14 4l6 6-8 8-6-6z" fill="#ffd23f"/><path d="M6 12c-2 1-3 3-3 6 3 0 5-1 6-3" fill="#ef4b3c"/></svg>',
  giz: '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="1.8" stroke-linejoin="round"><path d="M6 21 3 18l10-10 3 3z" fill="#3b8fd6"/><path d="M13 8l3-3 3 3-3 3" fill="#8fd3ff"/><path d="M7.5 13.5l3 3M10 11l3 3" stroke="#fff" stroke-width="1.4"/></svg>',
  baixar: '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5"/><path d="M5 19h14"/></svg>',
  partilha: '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5.5" r="2.6" fill="#ffd23f"/><circle cx="6" cy="12" r="2.6" fill="#ffd23f"/><circle cx="18" cy="18.5" r="2.6" fill="#ffd23f"/><path d="m8.3 10.8 7.4-4.1M8.3 13.2l7.4 4.1"/></svg>',
  nuvem: '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M7 18h10.5a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.6 9.2 4.4 4.4 0 0 0 7 18z" fill="#8fd3ff"/><path d="M12 15v-4.5M9.8 12.5 12 10.3l2.2 2.2"/></svg>',
  galeria: '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2.2" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3" fill="#fff"/><path d="m3 17 5-5 4 4 3-3 6 6" /><circle cx="15.5" cy="8.5" r="1.8" fill="#ffd23f"/></svg>'
};

/* ---------- baixar, compartilhar e mandar para a galeria ---------- */
const blobDe = (cv, tipo = "image/png", q) => new Promise(ok => cv.toBlob(ok, tipo, q));
export async function baixa(cv, arq) {
  const b = await blobDe(cv), u = URL.createObjectURL(b);
  const a = el("a", { href: u, download: arq }); document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 4000);
}
export async function podeCompartilhar() {
  if (!navigator.share || !navigator.canShare) return false;
  try { return navigator.canShare({ files: [new File([new Blob(["x"], { type: "image/png" })], "a.png", { type: "image/png" })] }); } catch { return false; }
}

// janela "Mostrar o meu desenho": baixar, compartilhar e (se quiser) mandar para a galeria
// pega(): devolve o canvas final; galeria: false esconde o envio (o Desenha tem o seu próprio botão)
export async function abrePartilha({ pega, arq = "desenho-macacu.png", titulo = "Meu desenho", tema = "", jogo = "pinta", galeria = true, conta = null }) {
  const share = await podeCompartilhar();
  const fundo = el("div", { class: "premio partilha", role: "dialog", "aria-label": "Mostrar o meu desenho" });
  fundo.innerHTML = `<div class="cartao envio">
    <h2>Mostrar o meu desenho</h2>
    <img class="pt-mini" alt="Prévia do desenho">
    <div class="pt-bts">
      <button class="grande-btn claro" type="button" data-baixa>${ICO.baixar}<span>Baixar</span></button>
      ${share ? `<button class="grande-btn claro" type="button" data-share>${ICO.partilha}<span>Compartilhar</span></button>` : ""}
      ${galeria ? `<button class="grande-btn claro" type="button" data-gal>${ICO.galeria}<span>Mandar para a galeria</span></button>` : ""}
      ${conta ? `<button class="grande-btn claro" type="button" data-conta>${ICO.nuvem}<span>Guardar na minha conta</span></button>` : ""}
    </div>
    <form class="pt-form oculto">
      <p>A equipe do Atlas olha cada desenho antes de colocar na <a href="galeria.html" target="_blank" rel="noopener">galeria do site</a>.</p>
      <label>Primeiro nome de quem pintou<input name="nome" maxlength="20" autocomplete="off" required></label>
      <label>Escola ou turma (se quiser)<input name="escola" maxlength="40" autocomplete="off"></label>
      <p class="msg" aria-live="polite"></p>
      <button class="grande-btn" type="submit">Mandar</button>
    </form>
    <p class="msg pt-msg" aria-live="polite"></p>
    <div class="acoes"><button class="grande-btn claro" type="button" data-fecha>Voltar</button></div>
  </div>`;
  document.body.append(fundo);
  const cv = pega();
  fundo.querySelector(".pt-mini").src = cv.toDataURL("image/jpeg", .7);
  const msg = fundo.querySelector(".pt-msg"), fecha = () => fundo.remove();
  fundo.onclick = e => { if (e.target === fundo) fecha(); };
  fundo.querySelector("[data-fecha]").onclick = fecha;
  fundo.querySelector("[data-baixa]").onclick = async () => { await baixa(cv, arq); msg.textContent = "Pronto! A imagem foi para a pasta de downloads."; fala("Pronto! O desenho foi guardado neste aparelho.", { mostrar: false }); };
  const bs = fundo.querySelector("[data-share]");
  if (bs) bs.onclick = async () => {
    try {
      const f = new File([await blobDe(cv)], arq, { type: "image/png" });
      await navigator.share({ files: [f], title: titulo, text: `${titulo}, feito no Brincando e Aprendendo em Macacu (Atlas Macacu): atlasmacacu.com.br/brincando` });
    } catch (e) { if (e?.name !== "AbortError") { await baixa(cv, arq); msg.textContent = "Não deu para compartilhar daqui. A imagem foi baixada."; } }
  };
  const bc = fundo.querySelector("[data-conta]");
  if (bc) bc.onclick = async () => {
    const C = await import("./conta-b.js?v=1"), U = await import("./conta-ui.js?v=1");
    await C.iniciar();
    if (!C.usuario()) { fundo.classList.add("oculto"); const u = await U.janelaConta({ motivo: "Para guardar, um adulto precisa entrar com uma conta Google." }); fundo.classList.remove("oculto"); if (!u) return; }
    bc.disabled = true; msg.textContent = "Guardando...";
    try { msg.textContent = await conta(); efeito.festa(); } catch (e) { msg.textContent = "Não deu para guardar agora. Confira a internet e tente de novo."; }
    bc.disabled = false;
  };
  const form = fundo.querySelector(".pt-form"), bg = fundo.querySelector("[data-gal]");
  if (bg) bg.onclick = () => { form.classList.remove("oculto"); bg.classList.add("oculto"); form.nome.focus(); fala("Escreva o seu primeiro nome. Peça ajuda a um adulto!"); };
  form.onsubmit = async ev => {
    ev.preventDefault(); const m = form.querySelector(".msg"), bt = form.querySelector("[type=submit]");
    const nome = form.nome.value.trim(), escola = form.escola.value.trim();
    if (nome.length < 2) { m.textContent = "Escreva o seu primeiro nome."; return; }
    bt.disabled = true; m.textContent = "Mandando...";
    try {
      await mandaDesenho({ nome, escola, tema, jogo, img: reduz(cv) });
      form.classList.add("oculto"); m.textContent = ""; msg.textContent = "Recebemos o seu desenho! Depois que a equipe olhar, ele aparece na galeria.";
      confete(); efeito.festa(); fala("Recebemos o seu desenho! Depois que a equipe do Atlas olhar, ele vai aparecer na galeria.");
    } catch (e) {
      bt.disabled = false;
      m.textContent = /network|offline|Failed to fetch|unavailable/i.test(String(e)) ? "Sem internet agora. Baixe o desenho e mande depois." : "Não deu para mandar agora. Tente de novo mais tarde.";
    }
  };
}
// JPEG que cabe no banco (até cerca de 850 mil caracteres)
export function reduz(cv) {
  let q = .85, w = Math.min(1600, cv.width), dado = "";
  for (let t = 0; t < 8; t++) {
    const c = w >= cv.width ? cv : (() => { const r = el("canvas", { width: w, height: Math.round(cv.height * w / cv.width) }); r.getContext("2d").drawImage(cv, 0, 0, r.width, r.height); return r; })();
    dado = c.toDataURL("image/jpeg", q); if (dado.length < 850000) break;
    q -= .1; if (q < .55) { w = Math.round(w * .8); q = .8; }
  }
  return dado;
}
