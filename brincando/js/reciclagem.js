// ===== Lixo no lugar certo =====
// Separar o lixo nas lixeiras da coleta seletiva (cores usadas no Brasil): papel (azul), plástico (vermelho),
// metal (amarelo), vidro (verde) e orgânico (marrom). Começa com duas lixeiras e vai aumentando.
import { $, el, sorteia, embaralha, espera, fala, efeito, montaTela, arrasta, voa, confete, ICONE } from "./base.js";
import { proxima } from "./figuras.js";
import { ganhaFigurinha, figurinhas, mostraPremio } from "./base.js";

const T = montaTela({ titulo: "Lixo no lugar certo" });
const palco = $("#palco");
const K = `stroke="#3b2a1e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const sv = c => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${c}</svg>`;
export const LIXEIRAS = {
  papel: { nome: "Papel", cor: "#3b8fd6" }, plastico: { nome: "Plástico", cor: "#ef4b3c" }, metal: { nome: "Metal", cor: "#ffd23f" },
  vidro: { nome: "Vidro", cor: "#4caf50" }, organico: { nome: "Orgânico", cor: "#8a5a32" }
};
const ITENS = [
  { id: "jornal", nome: "jornal", tipo: "papel", svg: sv(`<path d="M18 22h56l8 8v50H18z" fill="#f4f1ea" ${K}/><path d="M26 32h30M26 40h46M26 48h46M26 56h30M26 64h46M26 72h40" stroke="#9aa3ad" stroke-width="3"/><path d="M60 32h12v14H60z" fill="#c9d3dd" ${K}/>`) },
  { id: "caixa", nome: "caixa de papelão", tipo: "papel", svg: sv(`<path d="M16 40l34-14 34 14v40L50 92 16 80z" fill="#d9a45a" ${K}/><path d="M16 40l34 14 34-14M50 54v38" fill="none" ${K}/><path d="M16 40l-6 12 34 14 6-12z" fill="#e8b876" ${K}/>`) },
  { id: "folha", nome: "folha de caderno", tipo: "papel", svg: sv(`<path d="M24 14h52v72H24z" fill="#fff" ${K}/><path d="M24 30h52M24 42h52M24 54h52M24 66h52M24 78h52" stroke="#8fd3ff" stroke-width="2"/><path d="M36 14v72" stroke="#ff7aa8" stroke-width="2"/><path d="M30 36c6-4 10 4 16 0s10 4 16 0" fill="none" stroke="#3b2a1e" stroke-width="2"/>`) },
  { id: "pet", nome: "garrafa PET", tipo: "plastico", svg: sv(`<path d="M42 10h16v8H42z" fill="#3b8fd6" ${K}/><path d="M42 18h16c0 8 12 10 12 22v44c0 6-4 8-10 8H40c-6 0-10-2-10-8V40c0-12 12-14 12-22z" fill="#cfeeff" ${K}/><path d="M30 50h40v18H30z" fill="#ef4b3c" ${K}/>`) },
  { id: "sacola", nome: "sacola plástica", tipo: "plastico", svg: sv(`<path d="M24 34h52l-6 54H30z" fill="#f4f1ea" ${K}/><path d="M34 34c0-20 10-22 12-10M66 34c0-20-10-22-12-10" fill="none" ${K}/><path d="M36 54h28" stroke="#ef4b3c" stroke-width="4"/>`) },
  { id: "copo", nome: "copo plástico", tipo: "plastico", svg: sv(`<path d="M26 18h48l-8 70H34z" fill="#fff" ${K}/><path d="M28 32h44" stroke="#9aa3ad" stroke-width="3"/><path d="M60 14l10-6" ${K}/>`) },
  { id: "iogurte", nome: "pote de iogurte", tipo: "plastico", svg: sv(`<path d="M24 30h52l-6 56H30z" fill="#ffd6e7" ${K}/><path d="M20 22h60v8H20z" fill="#d8dde3" ${K}/><circle cx="50" cy="58" r="10" fill="#ff7aa8" ${K}/>`) },
  { id: "lata", nome: "lata de refrigerante", tipo: "metal", svg: sv(`<path d="M30 18h40l4 8v52l-4 8H30l-4-8V26z" fill="#ef4b3c" ${K}/><path d="M26 26h48M26 78h48" ${K}/><path d="M34 44c10 8 22-8 32 0" fill="none" stroke="#fff" stroke-width="4"/><ellipse cx="50" cy="18" rx="20" ry="4" fill="#d8dde3" ${K}/>`) },
  { id: "enlatado", nome: "lata de milho", tipo: "metal", svg: sv(`<path d="M24 26h52v56H24z" fill="#d8dde3" ${K}/><path d="M24 40h52v28H24z" fill="#ffd23f" ${K}/><ellipse cx="50" cy="26" rx="26" ry="6" fill="#c0c7cf" ${K}/><circle cx="50" cy="54" r="7" fill="#7cc35a" ${K}/>`) },
  { id: "tampinha", nome: "tampinha de metal", tipo: "metal", svg: sv(`<circle cx="50" cy="52" r="26" fill="#c0c7cf" ${K}/><circle cx="50" cy="52" r="16" fill="#e3e7ec" ${K}/><path d="M24 52l-6 4M76 52l6 4M50 26l2-6M50 78l2 6" ${K}/>`) },
  { id: "garrafa", nome: "garrafa de vidro", tipo: "vidro", svg: sv(`<path d="M44 10h12v20c0 6 14 10 14 24v34c0 4-4 6-8 6H38c-4 0-8-2-8-6V54c0-14 14-18 14-24z" fill="#7cc35a" fill-opacity=".85" ${K}/><path d="M36 56v26" stroke="#fff" stroke-width="4" opacity=".7"/>`) },
  { id: "pote", nome: "pote de vidro", tipo: "vidro", svg: sv(`<path d="M28 30h44v8c6 4 6 10 6 16v26c0 6-4 10-10 10H32c-6 0-10-4-10-10V54c0-6 0-12 6-16z" fill="#cfeeff" ${K}/><path d="M26 20h48v10H26z" fill="#ffd23f" ${K}/><path d="M34 52v22" stroke="#fff" stroke-width="4"/>`) },
  { id: "banana", nome: "casca de banana", tipo: "organico", svg: sv(`<path d="M50 30c-4 20-20 34-36 40 18 2 30-6 36-18 6 12 18 20 36 18-16-6-32-20-36-40z" fill="#ffd84a" ${K}/><path d="M50 30c0 20-2 34 0 52" fill="none" ${K}/><path d="M46 22h8v10h-8z" fill="#8a5a32" ${K}/><path d="M30 64l6 2M68 64l-6 2" stroke="#8a5a32" stroke-width="3"/>`) },
  { id: "maca", nome: "resto de maçã", tipo: "organico", svg: sv(`<path d="M50 24c-12-6-26 2-26 20 0 20 10 40 26 40s26-20 26-40c0-18-14-26-26-20z" fill="#ef4b3c" ${K}/><path d="M50 24v-10" ${K}/><path d="M52 18c6-8 14-6 16-4-6 4-10 6-16 4z" fill="#7cc35a" ${K}/><path d="M62 30c-8 10-8 30 0 44 8-8 10-30 0-44z" fill="#fff3c4" ${K}/>`) },
  { id: "ovo", nome: "casca de ovo", tipo: "organico", svg: sv(`<path d="M24 56c0-20 12-34 26-34s26 14 26 34l-8-6-8 8-8-8-8 8-8-8z" fill="#fff3e0" ${K}/><path d="M24 64l8 6 8-6 8 6 8-6 8 6 8-6c0 14-10 24-26 24S24 78 24 64z" fill="#fff3e0" ${K}/>`) },
  { id: "folhas", nome: "folhas secas", tipo: "organico", svg: sv(`<path d="M20 70c0-30 20-46 46-46-2 26-18 46-46 46z" fill="#d98a3a" ${K}/><path d="M20 70 58 32" ${K}/><path d="M50 84c4-20 18-30 34-30-4 18-16 30-34 30z" fill="#b5662a" ${K}/>`) }
];
const lixeira = (k) => { const L = LIXEIRAS[k]; return sv(`<path d="M18 30h64l-6 62H24z" fill="${L.cor}" ${K}/><path d="M12 20h76v10H12z" fill="${L.cor}" ${K}/><path d="M40 20v-6h20v6" fill="none" ${K}/><path d="M38 44v38M50 44v38M62 44v38" stroke="#fff" stroke-width="3" opacity=".45"/>`); };
const NIVEIS = [["plastico", "organico"], ["papel", "plastico", "organico"], ["papel", "plastico", "metal", "organico"], ["papel", "plastico", "metal", "vidro", "organico"]];
let nivel = 0, rodadas = 0;

function joga() {
  const tipos = NIVEIS[Math.min(nivel, NIVEIS.length - 1)];
  const itens = embaralha(ITENS.filter(i => tipos.includes(i.tipo))).slice(0, Math.min(6, tipos.length * 2));
  palco.innerHTML = "";
  const cena = el("div", { class: "recicla" });
  const bins = el("div", { class: "lixeiras" });
  const alvos = tipos.map(k => { const b = el("button", { class: "lixeira", type: "button", "data-k": k, "aria-label": "Lixeira de " + LIXEIRAS[k].nome, style: `--c:${LIXEIRAS[k].cor}` }); b.innerHTML = `${lixeira(k)}<b>${LIXEIRAS[k].nome}</b>`; bins.append(b); return b; });
  const chao = el("div", { class: "chao-lixo" });
  const pecas = itens.map(i => { const p = el("button", { class: "peca", type: "button", "data-id": i.id, "aria-label": i.nome }); p.innerHTML = i.svg; chao.append(p); return p; });
  cena.append(bins, chao); palco.append(cena);
  fala(nivel === 0 ? "Vamos ajudar a cuidar do município? Coloque cada lixo na lixeira certa: plástico na vermelha e resto de comida na marrom!" : "Coloque cada lixo na lixeira da cor certa!");
  let feitos = 0;
  arrasta(pecas, () => alvos, async (it, a) => {
    const I = ITENS.find(i => i.id === it.dataset.id);
    if (I.tipo === a.dataset.k) {
      it.dataset.fora = "1"; efeito.acerto(); await voa(it, a); it.style.visibility = "hidden"; a.classList.add("pula"); setTimeout(() => a.classList.remove("pula"), 500);
      fala(`Isso! ${I.nome[0].toUpperCase() + I.nome.slice(1)} vai no ${LIXEIRAS[I.tipo].nome.toLowerCase()}.`);
      if (++feitos === pecas.length) {
        await espera(700); confete(); efeito.festa(); T.lontrilha.anim("festa", 2); rodadas++;
        fala(sorteia(["Muito bem! Separando o lixo, ele pode virar coisa nova.", "Parabéns! O resto de comida pode virar adubo para a horta.", "Isso aí! Lixo no lugar certo deixa os rios limpos."]));
        await espera(1800); { const f = proxima("reciclagem", figurinhas()); if (f && ganhaFigurinha(f.id)) await mostraPremio(f.arte(), f.nome, `Lixo no lugar certo! Você ganhou a figurinha ${f.nome}!`); }
        if (rodadas % 2 === 0 && nivel < NIVEIS.length - 1) nivel++;
        await espera(3000); joga();
      }
    } else {
      efeito.ops(); it.classList.add("balanca"); setTimeout(() => it.classList.remove("balanca"), 520);
      fala(`Hmm, ${I.nome} vai na lixeira ${I.tipo === "organico" ? "marrom, do orgânico" : I.tipo === "papel" ? "azul, do papel" : I.tipo === "plastico" ? "vermelha, do plástico" : I.tipo === "metal" ? "amarela, do metal" : "verde, do vidro"}.`);
    }
  });
}
joga();
