// ===== Desenha Macacu =====
// Desenho livre sobre um tema de Cachoeiras de Macacu, com carimbos dos personagens e dos bichos.
// O desenho pode ser guardado no aparelho ou mandado para a galeria (fica pendente até a equipe aprovar).
import { $, el, sorteia, fala, efeito, montaTela, spriteHTML, NMT, ICONE, confete } from "./base.js";
import { mandaDesenho } from "./galeria-fb.js";

const T = montaTela({ titulo: "Desenha Macacu" });
const TEMAS = [
  "Desenhe o seu lugar preferido de Cachoeiras de Macacu!",
  "Desenhe a sua casa e o que tem perto dela!",
  "Desenhe o caminho da sua casa até a escola!",
  "Desenhe um bicho da Mata Atlântica!",
  "Desenhe uma cachoeira bem bonita!",
  "Desenhe a feira com as frutas da roça!",
  "Desenhe a Lontrilha passeando pelo rio!",
  "Desenhe o tempo de hoje: tem sol, chuva ou vento?"
];
let tema = sorteia(TEMAS);
$("#tema").innerHTML = `<span>${tema}</span><button type="button" class="redondo" id="outro-tema" aria-label="Outro tema">${ICONE.repetir}</button>`;
$("#outro-tema").onclick = () => { tema = sorteia(TEMAS.filter(t => t !== tema)); $("#tema span").textContent = tema; fala(tema); };

const cv = $("#tela"), cx = cv.getContext("2d");
const CORES = ["#2b2118", "#ef4b3c", "#ff9f43", "#ffd23f", "#9ccf5a", "#3f8f3a", "#8fd3ff", "#2f7fd0", "#9a6bd6", "#ff7aa8", "#8a5a32", "#f2c58a", "#9aa3ad", "#ffffff"];
const TAM = [6, 14, 28, 54];
const CARIMBOS = [
  ...["lontra", "hidro", "atmo", "lito", "piro", "bio"].map(t => ({ tipo: "sprite", src: `${NMT}${t}-parado.webp?v=2`, n: 6 })),
  ...["mico-leao", "tucano", "saira", "bugio", "sapo-ferreiro", "joao-de-barro"].map(b => ({ tipo: "foto", src: new URL(`../img/bichos/${b}.webp`, import.meta.url).href }))
];
let cor = CORES[0], tam = TAM[1], modo = "lapis", carimbo = null, hist = [];
const fundo = () => { cx.fillStyle = "#fff"; cx.fillRect(0, 0, cv.width, cv.height); };
fundo();
const guarda = () => { hist.push(cx.getImageData(0, 0, cv.width, cv.height)); if (hist.length > 25) hist.shift(); };

// ---------- ferramentas ----------
const F = $("#ferr");
const grupo = (rot) => { const g = el("div", { class: "grupo", role: "radiogroup", "aria-label": rot }); F.append(g); return g; };
const gc = grupo("Cores");
for (const c of CORES) { const b = el("button", { type: "button", class: "cor", "aria-label": "cor", style: `background:${c}` }); b.onclick = () => { cor = c; if (modo === "borracha" || modo === "carimbo") escolheModo("lapis"); marca(gc, b); efeito.pega(); }; gc.append(b); }
const gt = grupo("Grossura");
for (const t of TAM) { const b = el("button", { type: "button", class: "tam", "aria-label": `pincel ${t}` }, `<i style="width:${Math.min(40, t)}px;height:${Math.min(40, t)}px"></i>`); b.onclick = () => { tam = t; marca(gt, b); }; gt.append(b); }
const gm = grupo("Ferramenta");
const bLapis = el("button", { type: "button", class: "modo-b", "aria-label": "lápis" }, '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2.2" stroke-linejoin="round"><path d="M4 20l1-5L16 4l4 4L9 19z" fill="#ffd23f"/><path d="M14 6l4 4"/></svg>');
const bBalde = el("button", { type: "button", class: "modo-b", "aria-label": "balde de tinta" }, '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2.2" stroke-linejoin="round"><path d="M4 11l7-7 8 8-7 7z" fill="#8fd3ff"/><path d="M19 15c0 2 1 3 1 4a1.5 1.5 0 0 1-3 0c0-1 1-2 2-4z" fill="#2f7fd0"/></svg>');
const bBorr = el("button", { type: "button", class: "modo-b", "aria-label": "borracha" }, ICONE.borracha);
bLapis.onclick = () => escolheModo("lapis"); bBalde.onclick = () => escolheModo("balde"); bBorr.onclick = () => escolheModo("borracha");
gm.append(bLapis, bBalde, bBorr);
const gk = grupo("Carimbos");
for (const k of CARIMBOS) {
  const b = el("button", { type: "button", class: "carimbo", "aria-label": "carimbo" });
  b.innerHTML = k.tipo === "sprite" ? `<i class="sp" style="--n:6;background-image:url(${k.src});animation:none"></i>` : `<img src="${k.src}" alt="">`;
  const im = new Image(); im.src = k.src; k.img = im;
  b.onclick = () => { carimbo = k; escolheModo("carimbo"); marca(gk, b); fala("Toque na folha para carimbar!", { mostrar: false }); };
  gk.append(b);
}
function marca(g, b) { g.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); }
function escolheModo(m) { modo = m; [bLapis, bBalde, bBorr].forEach(x => x.classList.remove("on")); ({ lapis: bLapis, balde: bBalde, borracha: bBorr })[m]?.classList.add("on"); if (m !== "carimbo") gk.querySelectorAll("button").forEach(x => x.classList.remove("on")); }
marca(gc, gc.children[0]); marca(gt, gt.children[1]); escolheModo("lapis");

// ---------- desenhar ----------
const ponto = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
let ult = null;
cv.addEventListener("pointerdown", e => {
  e.preventDefault(); cv.setPointerCapture(e.pointerId); const [x, y] = ponto(e); guarda();
  if (modo === "balde") { balde(x | 0, y | 0, cor); efeito.pinta(); return; }
  if (modo === "carimbo" && carimbo) { carimba(x, y); efeito.pega(); return; }
  ult = [x, y]; traco(x, y, x + 0.1, y + 0.1);
});
cv.addEventListener("pointermove", e => { if (!ult) return; for (const ev of (e.getCoalescedEvents?.() || [e])) { const [x, y] = ponto(ev); traco(ult[0], ult[1], x, y); ult = [x, y]; } });
const fim = () => { ult = null; }; cv.addEventListener("pointerup", fim); cv.addEventListener("pointercancel", fim);
function traco(x0, y0, x1, y1) {
  cx.strokeStyle = modo === "borracha" ? "#fff" : cor; cx.lineWidth = modo === "borracha" ? tam * 1.6 : tam; cx.lineCap = "round"; cx.lineJoin = "round";
  cx.beginPath(); cx.moveTo(x0, y0); cx.lineTo(x1, y1); cx.stroke();
}
function carimba(x, y) {
  const k = carimbo, im = k.img; if (!im.complete) return; const S = 220;
  if (k.tipo === "sprite") { const w = im.width / 6; cx.drawImage(im, 0, 0, w, im.height, x - S / 2, y - S / 2, S, S); }
  else { cx.save(); cx.beginPath(); cx.arc(x, y, S / 2.4, 0, Math.PI * 2); cx.clip(); const s = Math.min(im.width, im.height); cx.drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, x - S / 2.4, y - S / 2.4, S / 1.2, S / 1.2); cx.restore(); cx.lineWidth = 6; cx.strokeStyle = "#fff"; cx.beginPath(); cx.arc(x, y, S / 2.4, 0, Math.PI * 2); cx.stroke(); }
}
// balde de tinta (preenche a área fechada)
function balde(x, y, hex) {
  const W = cv.width, H = cv.height, img = cx.getImageData(0, 0, W, H), d = img.data;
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
  cx.putImageData(img, 0, 0);
}

// ---------- botões ----------
$("#desfaz").onclick = () => { const h = hist.pop(); if (h) cx.putImageData(h, 0, 0); };
$("#limpa").onclick = () => { guarda(); fundo(); fala("Folha nova! Pode começar."); };
$("#salva").onclick = () => {
  const a = document.createElement("a"); a.download = "desenho-macacu.png"; a.href = cv.toDataURL("image/png"); a.click();
  fala("Pronto! O desenho foi guardado neste aparelho.");
};
const form = $("#form-envio");
$("#envia").onclick = () => { form.classList.remove("oculto"); $("#e-nome").focus(); fala("Escreva o seu primeiro nome. Peça ajuda a um adulto!"); };
$("#e-cancela").onclick = () => form.classList.add("oculto");
$("#f-envio").onsubmit = async ev => {
  ev.preventDefault(); const msg = $("#e-msg"), bt = $("#e-manda");
  const nome = $("#e-nome").value.trim(), escola = $("#e-escola").value.trim();
  if (nome.length < 2 || !$("#e-ok").checked) { msg.textContent = "Escreva o primeiro nome e marque a autorização."; return; }
  bt.disabled = true; msg.textContent = "Mandando...";
  try {
    // reduz para caber no banco (JPEG ~ até 900 mil caracteres)
    let q = 0.85, w = 1200, dado = "";
    for (let t = 0; t < 6; t++) {
      const c = document.createElement("canvas"); c.width = w; c.height = Math.round(w * 0.75); c.getContext("2d").drawImage(cv, 0, 0, c.width, c.height);
      dado = c.toDataURL("image/jpeg", q); if (dado.length < 850000) break; q -= 0.1; if (q < 0.55) { w = Math.round(w * 0.8); q = 0.8; }
    }
    await mandaDesenho({ nome, escola, tema, img: dado });
    form.classList.add("oculto"); bt.disabled = false; msg.textContent = "";
    confete(); efeito.festa(); T.lontrilha.anim("festa", 2);
    fala("Recebemos o seu desenho! Depois que a equipe do Atlas olhar, ele vai aparecer na galeria.");
  } catch (e) {
    bt.disabled = false;
    msg.textContent = /network|offline|Failed to fetch|unavailable/i.test(String(e)) ? "Sem internet agora. Guarde o desenho e mande depois." : "Não deu para mandar agora. Tente de novo mais tarde.";
  }
};
fala(tema);
