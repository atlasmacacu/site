// ===== Lixo no lugar certo =====
// Separar o lixo nas lixeiras da coleta seletiva (cores usadas no Brasil): papel (azul), plástico (vermelho),
// metal (amarelo), vidro (verde) e orgânico (marrom). Começa com duas lixeiras e vai aumentando.
import { $, el, sorteia, embaralha, espera, fala, efeito, montaTela, arrasta, voa, confete, ICONE } from "./base.js";
import { proxima } from "./figuras.js";
import { ITENS } from "./lixo.js";
import { ganhaFigurinha, figurinhas, mostraPremio } from "./base.js";

const T = montaTela({ titulo: "Lixo no lugar certo" });
const palco = $("#palco");
const K = `stroke="#3b2a1e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const sv = c => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${c}</svg>`;
export const LIXEIRAS = {
  papel: { nome: "Papel", cor: "#3b8fd6" }, plastico: { nome: "Plástico", cor: "#ef4b3c" }, metal: { nome: "Metal", cor: "#ffd23f" },
  vidro: { nome: "Vidro", cor: "#4caf50" }, organico: { nome: "Orgânico", cor: "#8a5a32" }
};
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
