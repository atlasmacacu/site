// ===== Do plantio à colheita =====
// Colocar em ordem o que acontece na roça: plantar a semente, ela brota, a planta cresce e dá para colher.
// Plantas das roças de Cachoeiras de Macacu: milho, feijão e goiaba (Atlas Macacu, produção agrícola).
import { $, el, sorteia, embaralha, espera, fala, efeito, montaTela, arrasta, voa, confete } from "./base.js";
import { proxima } from "./figuras.js";
import { ganhaFigurinha, figurinhas, mostraPremio } from "./base.js";

const T = montaTela({ titulo: "Do plantio à colheita" });
const palco = $("#palco");
const K = `stroke="#3b2a1e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const sv = c => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M0 0h100v100H0z" fill="#dff2ff"/><path d="M0 74c20-6 80-6 100 0v26H0z" fill="#a8693c" ${K}/>${c}</svg>`;
const sol = `<circle cx="84" cy="16" r="9" fill="#ffc93c" ${K}/>`;
const gotas = `<path d="M30 20c-4 6-4 10 0 10s4-4 0-10zM44 30c-4 6-4 10 0 10s4-4 0-10zM22 38c-4 6-4 10 0 10s4-4 0-10z" fill="#4fa6e0" ${K}/>`;
const regador = `<path d="M58 34h22v16H58z" fill="#3b8fd6" ${K}/><path d="M58 40 42 30" ${K}/><path d="M80 38c8 0 8 10 0 10" fill="none" ${K}/>`;
const PLANTAS = {
  milho: { nome: "milho", passos: [
    { t: "Plantar a semente", svg: sv(`${sol}<ellipse cx="50" cy="82" rx="7" ry="5" fill="#ffd23f" ${K}/><path d="M30 66l-10-10M70 66l10-10" ${K}/>`) },
    { t: "Regar", svg: sv(`${sol}${regador}${gotas}<ellipse cx="50" cy="82" rx="7" ry="5" fill="#ffd23f" ${K}/>`) },
    { t: "Brotar", svg: sv(`${sol}<path d="M50 76V58" ${K}/><path d="M50 62c-10-4-14-12-12-18 8 2 12 10 12 18zM50 60c8-6 14-8 18-6-2 8-10 8-18 6z" fill="#7cc35a" ${K}/>`) },
    { t: "Crescer", svg: sv(`${sol}<path d="M50 76V20" stroke="#4e8f2f" stroke-width="5"/><path d="M50 60c-16-4-24-14-26-22 12 4 20 12 26 22zM50 48c16-4 24-14 26-22-12 4-20 12-26 22zM50 34c-12-4-18-12-18-18 8 2 14 10 18 18z" fill="#7cc35a" ${K}/>`) },
    { t: "Colher", svg: sv(`${sol}<path d="M40 76V20" stroke="#4e8f2f" stroke-width="5"/><path d="M40 60c-14-4-20-12-22-20 10 4 16 12 22 20zM40 44c12-4 20-12 22-20-10 4-16 12-22 20z" fill="#7cc35a" ${K}/><path d="M70 50c8 0 12 10 12 22s-4 18-12 18-12-6-12-18 4-22 12-22z" fill="#ffd23f" ${K}/><path d="M64 62h12M63 72h14M64 82h12" stroke="#e5a91f" stroke-width="2"/><path d="M58 60c-6 10-4 24 6 30M82 60c6 10 4 24-6 30" fill="#7cc35a" ${K}/>`) }
  ] },
  feijao: { nome: "feijão", passos: [
    { t: "Plantar a semente", svg: sv(`${sol}<ellipse cx="50" cy="82" rx="8" ry="5" fill="#7a3a2a" ${K}/><path d="M30 66l-10-10M70 66l10-10" ${K}/>`) },
    { t: "Regar", svg: sv(`${sol}${regador}${gotas}<ellipse cx="50" cy="82" rx="8" ry="5" fill="#7a3a2a" ${K}/>`) },
    { t: "Brotar", svg: sv(`${sol}<path d="M50 76c0-10 0-14 4-20" fill="none" ${K}/><ellipse cx="46" cy="54" rx="8" ry="5" fill="#9ccf5a" ${K}/><ellipse cx="60" cy="52" rx="8" ry="5" fill="#9ccf5a" ${K}/>`) },
    { t: "Crescer", svg: sv(`${sol}<path d="M50 76V24" stroke="#4e8f2f" stroke-width="4"/><path d="M50 30c-4-10 4-16 10-12M50 46c-12 0-16-8-14-14 8 0 14 6 14 14zM50 58c12 0 16-8 14-14-8 0-14 6-14 14z" fill="#7cc35a" ${K}/><circle cx="38" cy="62" r="4" fill="#fff" ${K}/>`) },
    { t: "Colher", svg: sv(`${sol}<path d="M40 76V24" stroke="#4e8f2f" stroke-width="4"/><path d="M40 46c-12 0-16-8-14-14 8 0 14 6 14 14zM40 58c12 0 16-8 14-14-8 0-14 6-14 14z" fill="#7cc35a" ${K}/><path d="M60 44c8 4 14 14 14 26" fill="none" stroke="#9ccf5a" stroke-width="9"/><path d="M60 44c8 4 14 14 14 26" fill="none" ${K}/><circle cx="66" cy="54" r="2.5" fill="#3b2a1e"/><circle cx="71" cy="62" r="2.5" fill="#3b2a1e"/>`) }
  ] },
  goiaba: { nome: "goiaba", passos: [
    { t: "Plantar a muda", svg: sv(`${sol}<path d="M50 76V58" ${K}/><path d="M50 62c-8-2-12-8-10-14 6 2 10 8 10 14zM50 60c6-6 12-6 14-4-2 6-8 6-14 4z" fill="#7cc35a" ${K}/><path d="M36 76c4-8 24-8 28 0" fill="#7a4a26" ${K}/>`) },
    { t: "Regar", svg: sv(`${sol}${regador}${gotas}<path d="M50 76V60" ${K}/><path d="M50 64c-8-2-12-8-10-14 6 2 10 8 10 14z" fill="#7cc35a" ${K}/>`) },
    { t: "Crescer", svg: sv(`${sol}<path d="M46 76h8l-1-30h-6z" fill="#8a5a32" ${K}/><circle cx="50" cy="36" r="22" fill="#6cbf4a" ${K}/>`) },
    { t: "Florir", svg: sv(`${sol}<path d="M46 76h8l-1-36h-6z" fill="#8a5a32" ${K}/><circle cx="50" cy="32" r="26" fill="#6cbf4a" ${K}/><circle cx="38" cy="26" r="4" fill="#fff" ${K}/><circle cx="60" cy="22" r="4" fill="#fff" ${K}/><circle cx="56" cy="42" r="4" fill="#fff" ${K}/><circle cx="40" cy="44" r="4" fill="#fff" ${K}/>`) },
    { t: "Colher", svg: sv(`${sol}<path d="M46 76h8l-1-36h-6z" fill="#8a5a32" ${K}/><circle cx="50" cy="32" r="26" fill="#6cbf4a" ${K}/><circle cx="38" cy="28" r="6" fill="#c9df6a" ${K}/><circle cx="62" cy="24" r="6" fill="#c9df6a" ${K}/><circle cx="56" cy="44" r="6" fill="#c9df6a" ${K}/><path d="M72 66h18l-3 10H75z" fill="#d79a52" ${K}/><circle cx="78" cy="64" r="5" fill="#c9df6a" ${K}/>`) }
  ] }
};
let rodada = 0;

function joga() {
  const k = Object.keys(PLANTAS)[rodada % 3], P = PLANTAS[k];
  const n = rodada < 3 ? 3 : rodada < 6 ? 4 : 5;
  const passos = n === 3 ? [P.passos[0], P.passos[2 + (k === "goiaba" ? 0 : 1)], P.passos[4]] : n === 4 ? [P.passos[0], P.passos[1], P.passos[3], P.passos[4]] : P.passos;
  palco.innerHTML = "";
  const cena = el("div", { class: "sequencia" });
  const trilha = el("div", { class: "trilha", style: `--n:${n}` });
  const vagas = passos.map((_, i) => { const v = el("button", { class: "vaga", type: "button", "data-i": i, "aria-label": "Lugar " + (i + 1) }); v.innerHTML = `<span class="num">${i + 1}</span>`; trilha.append(v); return v; });
  const monte = el("div", { class: "monte" });
  const cartas = embaralha(passos.map((p, i) => ({ p, i }))).map(({ p, i }) => { const c = el("button", { class: "peca passo", type: "button", "data-i": i, "aria-label": p.t }); c.innerHTML = `${p.svg}<b>${p.t}</b>`; monte.append(c); return c; });
  cena.append(trilha, monte); palco.append(cena);
  fala(`Como a gente planta ${P.nome}? Coloque em ordem: o que vem primeiro, depois e por último.`);
  let feitos = 0;
  arrasta(cartas, () => vagas.filter(v => !v.classList.contains("cheia")), async (it, v) => {
    if (it.dataset.i === v.dataset.i) {
      it.dataset.fora = "1"; efeito.acerto(); await voa(it, v, 300); it.style.display = "none";
      v.classList.add("cheia"); v.innerHTML = `<span class="num">${+v.dataset.i + 1}</span>${passos[+v.dataset.i].svg}<b>${passos[+v.dataset.i].t}</b>`;
      if (++feitos === passos.length) {
        await espera(500); confete(); efeito.festa(); T.lontrilha.anim("festa", 2); rodada++;
        fala(`Muito bem! Primeiro ${passos.map(p => p.t.toLowerCase()).join(", depois ").replace(/, depois ([^,]*)$/, " e, por último, $1")}.`);
        await espera(3000); { const f = proxima("planta", figurinhas()); if (f && ganhaFigurinha(f.id)) await mostraPremio(f.arte(), f.nome, `Que boa colheita! Você ganhou a figurinha ${f.nome}!`); } joga();
      }
    } else {
      efeito.ops(); it.classList.add("balanca"); setTimeout(() => it.classList.remove("balanca"), 520);
      fala(+it.dataset.i > +v.dataset.i ? `"${passos[+it.dataset.i].t}" vem mais para o fim.` : `"${passos[+it.dataset.i].t}" vem antes.`);
    }
  });
}
joga();
