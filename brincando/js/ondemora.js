// ===== Onde o bicho mora? =====
// Levar cada bicho para o lugar onde ele vive: no quintal, na mata, nas árvores e no céu, ou na água e no brejo.
import { $, el, sorteia, embaralha, espera, fala, efeito, montaTela, arrasta, voa, confete, ICONE } from "./base.js";
import { proxima } from "./figuras.js";
import { ganhaFigurinha, figurinhas, mostraPremio } from "./base.js";
import { BICHOS } from "./bichos.js";

const T = montaTela({ titulo: "Onde o bicho mora?" });
const palco = $("#palco");
// os bichinhos e répteis vão para o lugar onde é mais fácil encontrar cada um
const ONDE_BICHINHO = { lagartixa: "casa", joaninha: "casa", libelula: "agua", cigarra: "mata", grilo: "mata", abelha: "mata", borboleta: "mata", "borboleta-azul": "mata", teiu: "mata", jiboia: "mata" };
const casaDe = b => b.grupo === "bichinho" ? ONDE_BICHINHO[b.id] || "mata" : b.grupo;
// muitos bichos vivem em mais de um lugar: estes também valem como resposta certa
const TAMBEM = { sagui: ["casa"], gamba: ["casa"], morcego: ["casa", "ceu"], capivara: ["mata"], "bem-te-vi": ["casa"], sabia: ["casa"], sanhaco: ["casa"], rolinha: ["casa"], canario: ["casa"],
  "joao-de-barro": ["casa"], "anu-branco": ["casa"], "anu-preto": ["casa"], "quero-quero": ["casa"], "beija-flor": ["casa"], "coruja-buraqueira": ["casa"], carcara: ["casa"], urubu: ["casa"], gaviao: ["casa"],
  "garca-vaqueira": ["casa"], pombo: ["ceu"], pato: ["agua"], ganso: ["agua"], galinha: [], libelula: ["mata"], borboleta: ["casa"], abelha: ["casa"], joaninha: ["mata"], grilo: ["casa"], cigarra: ["casa"],
  lagartixa: ["mata"], teiu: ["casa"], "sapo-cururu": ["casa"], coelho: [] };
const valeEm = b => new Set([casaDe(b), ...(TAMBEM[b.id] || []), ...(b.grupo === "ceu" ? ["mata"] : [])]);
const LUGARES = {
  casa: { nome: "Quintal e sítio", cor: "#ffe2a8", svg: `<svg viewBox="0 0 120 80"><path d="M0 60h120v20H0z" fill="#9ccf5a"/><path d="M20 60V34l22-16 22 16v26z" fill="#fff" stroke="#3b2a1e" stroke-width="3"/><path d="M14 36 42 14l28 22" fill="none" stroke="#c9623f" stroke-width="7" stroke-linejoin="round"/><path d="M36 60V46h12v14" fill="#8a5a32" stroke="#3b2a1e" stroke-width="3"/><path d="M72 52h44M72 62h44M78 46v20M90 46v20M102 46v20M114 46v20" stroke="#a8774a" stroke-width="3"/></svg>` },
  mata: { nome: "Mata", cor: "#bfe5a8", svg: `<svg viewBox="0 0 120 80"><path d="M0 64h120v16H0z" fill="#5aa04a"/><path d="M24 64V40" stroke="#8a5a32" stroke-width="6"/><circle cx="24" cy="32" r="18" fill="#3f8a3a" stroke="#3b2a1e" stroke-width="3"/><path d="M64 64V34" stroke="#8a5a32" stroke-width="7"/><circle cx="64" cy="26" r="22" fill="#4e9a3c" stroke="#3b2a1e" stroke-width="3"/><path d="M100 64V44" stroke="#8a5a32" stroke-width="5"/><circle cx="100" cy="36" r="15" fill="#6bb04f" stroke="#3b2a1e" stroke-width="3"/></svg>` },
  ceu: { nome: "Árvores e céu", cor: "#c9ecff", svg: `<svg viewBox="0 0 120 80"><circle cx="96" cy="20" r="11" fill="#ffc93c" stroke="#3b2a1e" stroke-width="3"/><path d="M30 34c-12 0-12-14 0-14 2-10 18-10 20 0 10 0 10 14 0 14z" fill="#fff" stroke="#3b2a1e" stroke-width="3"/><path d="M58 50q8-8 16 0q8-8 16 0M20 60q6-6 12 0q6-6 12 0" fill="none" stroke="#3b2a1e" stroke-width="3" stroke-linecap="round"/><path d="M0 74c30-6 90-6 120 0v6H0z" fill="#9ccf5a"/></svg>` },
  agua: { nome: "Água e brejo", cor: "#bde9f5", svg: `<svg viewBox="0 0 120 80"><path d="M0 40c30-8 90-8 120 0v40H0z" fill="#4fa6e0" stroke="#3b2a1e" stroke-width="3"/><path d="M14 56q8-5 16 0t16 0M70 64q8-5 16 0t16 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><ellipse cx="88" cy="48" rx="14" ry="4" fill="#5aa04a" stroke="#3b2a1e" stroke-width="2.5"/><path d="M12 40V18M20 40V24" stroke="#5aa04a" stroke-width="4"/><ellipse cx="12" cy="16" rx="3" ry="7" fill="#8a5a32"/></svg>` }
};
let acertos = 0, fila = [];

function joga() {
  if (!fila.length) fila = embaralha(BICHOS);
  const b = fila.shift(), certos = valeEm(b);
  palco.innerHTML = "";
  const cena = el("div", { class: "mora" });
  const card = el("button", { class: "peca bicho-card", type: "button", "aria-label": b.nome });
  card.innerHTML = `<img src="${b.foto}" alt=""><b>${b.nome}</b>`;
  const lugares = el("div", { class: "lugares" });
  const alvos = Object.entries(LUGARES).map(([k, L]) => { const a = el("button", { class: "lugar-b", type: "button", style: `--c:${L.cor}`, "data-k": k, "aria-label": L.nome }); a.innerHTML = `${L.svg}<b>${L.nome}</b>`; lugares.append(a); return a; });
  cena.append(card, lugares); palco.append(cena);
  fala(`Onde ${b.art === "a" ? "mora a" : "mora o"} ${b.nome.toLowerCase()}? Leve até a casa ${b.art === "a" ? "dela" : "dele"}!`);
  arrasta([card], () => alvos, async (it, a) => {
    if (certos.has(a.dataset.k)) {
      it.dataset.fora = "1"; efeito.acerto(); a.classList.add("certo");
      await voa(it, a); it.style.visibility = "hidden";
      acertos++; fala(b.explica); T.lontrilha.anim("festa", 1);
      if (acertos % 8 === 0) { confete(); efeito.festa(); }
      if (acertos % 5 === 0) { const f = proxima("ondemora", figurinhas()); if (f && ganhaFigurinha(f.id)) await mostraPremio(f.arte(), f.nome, `Você sabe onde os bichos moram! Ganhou a figurinha ${f.nome}!`); }
      await espera(2400); joga();
    } else {
      efeito.ops(); a.classList.add("balanca"); setTimeout(() => a.classList.remove("balanca"), 520);
      fala(`Hmm, é mais fácil encontrar ${b.art === "a" ? "a" : "o"} ${b.nome.toLowerCase()} em outro lugar. Tente de novo!`);
    }
  });
}
joga();
