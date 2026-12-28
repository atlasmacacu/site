// ===== Patrimônios e paisagens de Cachoeiras de Macacu para pintar (folhas em pé, para a tela do celular) =====
// Mesma lógica das paisagens: cada parte pintável tem data-r (nome) e data-cor (a cor "de verdade").
// Desenhos feitos a partir das fotos e das informações do Atlas Macacu (aba Patrimônios).
const S = `stroke="#3b2a1e" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;
const R = (n, cor, d) => `<path data-r="${n}" data-cor="${cor}" d="${d}" fill="#fff" ${S}/>`;
const C = (n, cor, cx, cy, r) => `<circle data-r="${n}" data-cor="${cor}" cx="${cx}" cy="${cy}" r="${r}" fill="#fff" ${S}/>`;
const E = (n, cor, cx, cy, rx, ry) => `<ellipse data-r="${n}" data-cor="${cor}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff" ${S}/>`;
const L = d => `<path d="${d}" fill="none" ${S} stroke-width="2.6"/>`;   // linha de enfeite (não pinta)
const nuvem = (n, x, y, s = 1) => R(n, "#ffffff", `M${x} ${y}c${-20 * s} 0 ${-22 * s} ${-24 * s} ${-2 * s} ${-26 * s}c${4 * s} ${-16 * s} ${30 * s} ${-18 * s} ${36 * s} ${-2 * s}c${12 * s} ${-11 * s} ${36 * s} ${-2 * s} ${30 * s} ${16 * s}c${16 * s} ${2 * s} ${14 * s} ${12 * s} ${4 * s} ${12 * s}z`);
const sol = (x, y, r = 22) => C("sol", "#ffc93c", x, y, r) + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return L(`M${(x + Math.cos(a) * (r + 6)).toFixed(1)} ${(y + Math.sin(a) * (r + 6)).toFixed(1)}L${(x + Math.cos(a) * (r + 15)).toFixed(1)} ${(y + Math.sin(a) * (r + 15)).toFixed(1)}`); }).join("");
const passaros = (x, y) => L(`M${x} ${y}q7-7 14 0q7-7 14 0M${x + 34} ${y - 14}q5-5 10 0q5-5 10 0`);
// árvore de copa redonda
const arvore = (n, x, y, s = 1, cor = "#4e9a3c") => R(n + "-tronco", "#8a5a32", `M${x - 5 * s} ${y}l${2 * s} ${-30 * s}h${6 * s}l${2 * s} ${30 * s}z`) +
  R(n + "-copa", cor, `M${x} ${y - 26 * s}c${-28 * s} 4 ${-32 * s} ${-30 * s} ${-13 * s} ${-38 * s}c${-2 * s} ${-20 * s} ${28 * s} ${-24 * s} ${33 * s} ${-5 * s}c${20 * s} ${2 * s} ${18 * s} ${31 * s} ${4 * s} ${40 * s}c${-8 * s} ${5 * s} ${-17 * s} ${5 * s} ${-24 * s} ${3 * s}z`);
// palmeira
const palmeira = (n, x, y, s = 1) => R(n + "-tronco", "#a8774a", `M${x - 4 * s} ${y}c${-2 * s} ${-30 * s} ${0} ${-60 * s} ${6 * s} ${-90 * s}h${6 * s}c${-4 * s} ${30 * s} ${-6 * s} ${60 * s} ${-4 * s} ${90 * s}z`) +
  R(n + "-folhas", "#4e9a3c", `M${x + 5 * s} ${y - 90 * s}c${-14 * s} ${-14 * s} ${-34 * s} ${-12 * s} ${-44 * s} ${4 * s}c${16 * s} ${-6 * s} ${30 * s} ${-4 * s} ${40 * s} ${2 * s}c${-16 * s} ${4 * s} ${-28 * s} ${16 * s} ${-30 * s} ${30 * s}c${10 * s} ${-12 * s} ${24 * s} ${-20 * s} ${34 * s} ${-24 * s}c${2 * s} ${14 * s} ${10 * s} ${26 * s} ${22 * s} ${32 * s}c${-6 * s} ${-12 * s} ${-10 * s} ${-24 * s} ${-12 * s} ${-34 * s}c${12 * s} ${2 * s} ${28 * s} ${10 * s} ${36 * s} ${22 * s}c${-4 * s} ${-16 * s} ${-18 * s} ${-26 * s} ${-34 * s} ${-28 * s}c${10 * s} ${-8 * s} ${26 * s} ${-10 * s} ${38 * s} ${-4 * s}c${-12 * s} ${-12 * s} ${-32 * s} ${-12 * s} ${-42 * s} ${0}z`);
// moita / samambaia
const moita = (n, x, y, s = 1, cor = "#7cc35a") => R(n, cor, `M${x - 20 * s} ${y}c${-6 * s} ${-14 * s} ${4 * s} ${-24 * s} ${14 * s} ${-18 * s}c${2 * s} ${-14 * s} ${22 * s} ${-14 * s} ${24 * s} ${0}c${10 * s} ${-6 * s} ${22 * s} ${4 * s} ${16 * s} ${18 * s}z`);
const flor = (n, x, y, cor = "#ff7aa8") => R(n, cor, `M${x} ${y}c-7-7 0-14 5-9 0-9 11-9 11 0 5-5 12 2 5 9 7 5 0 14-5 9 0 9-11 9-11 0-5 5-12-2-5-9z`);
const pedra = (n, x, y, w = 40, h = 18, cor = "#a7a29a") => R(n, cor, `M${x} ${y}c${w * .05} ${-h} ${w * .45} ${-h * 1.1} ${w * .7} ${-h * .8}c${w * .2} ${h * .1} ${w * .32} ${h * .5} ${w * .3} ${h * .8}z`);
const ondas = (x, y, w) => L(`M${x} ${y}q${w / 8} -6 ${w / 4} 0t${w / 4} 0`);
const svg = corpo => `<svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg">${R("fundo", "#fff7e8", "M2 2h296v396H2z")}${corpo}</svg>`;

export const DESENHOS = [
  { id: "aqueduto", nome: "Ruína do Aqueduto", tipo: "patrimonio", fig: "p-igreja",
    fala: "Esta é a Ruína do Aqueduto, em Santa Fé. Um aqueduto levava água de um lugar para outro. Hoje sobrou o arco de pedra no meio da mata!",
    svg: svg(`${R("ceu", "#bfe6ff", "M2 2h296v170H2z")}${nuvem("nuvem", 70, 60, .9)}${sol(240, 52, 20)}
      ${R("mata-fundo", "#3f8a3a", "M2 180c20-40 50-60 80-40 20-30 60-40 90-10 30-30 80-20 126 20v60H2z")}
      ${R("chao", "#8bc46a", "M2 300c60-14 120-10 180-4s90 6 116 4v98H2z")}
      ${R("arco", "#c9a36b", "M70 330V170c0-50 40-80 80-80s80 30 80 80v160h-34V180c0-30-20-50-46-50s-46 20-46 50v150z")}
      ${R("pedras-topo", "#b08a55", "M60 120h180v-20H60z")}
      ${L("M80 200h14M206 220h14M80 260h14M206 280h14M100 110h20M150 110h24M200 110h20")}
      ${R("cipo", "#5aa04a", "M88 96c-6 30 10 50 2 80s-12 40-4 70")}
      ${R("folhas-cipo", "#7cc35a", "M80 170c-14-6-14-20 0-18 4-12 18-8 14 4 10 4 6 18-4 14z")}
      ${arvore("arvore1", 30, 330, 1.1, "#4e9a3c")}${arvore("arvore2", 270, 340, 1.2, "#6bb04f")}
      ${moita("samambaia1", 120, 360, 1.2)}${moita("samambaia2", 200, 372, 1, "#4e9a3c")}
      ${flor("flor", 160, 380, "#ff9f43")}`) },

  { id: "quizanga", nome: "Cachoeira da Quizanga", tipo: "patrimonio", fig: "p-cachoeira",
    fala: "Esta é a Cachoeira da Quizanga, no vale do Rio Guapiaçu! A água corre em corredeiras por cima das pedras.",
    svg: svg(`${R("ceu", "#8fd3ff", "M2 2h296v150H2z")}${nuvem("nuvem1", 60, 56, .8)}${nuvem("nuvem2", 200, 40, .7)}
      ${R("serra", "#6b9e7a", "M2 150 40 100l30 20 40-44 40 40 30-16 50 34 40-20 26 20v40H2z")}
      ${R("mata", "#4e9a3c", "M2 170c30-24 60-28 90-14 30-22 70-22 100-6 30-18 70-16 106 4v40H2z")}
      ${R("pedra-grande", "#9aa3ad", "M60 240c10-30 60-40 110-34s60 20 60 34z")}
      ${R("agua-cima", "#8fd3ff", "M2 210c50-6 100-6 160-2s100 4 136 2v30H2z")}
      ${R("corredeira", "#ffffff", "M40 244c20-10 40-8 60 0 20-8 40-8 60 0 20-8 40-8 60 0 16-6 30-6 44 0v20H40z")}
      ${R("rio", "#4fa6e0", "M2 260h296v70c-60 10-120 14-180 8S30 330 2 336z")}
      ${R("prainha", "#f2d79a", "M150 320c30-16 90-20 148-12v20c-50 0-100 2-148-8z")}
      ${pedra("pedra1", 40, 300, 50, 20)}${pedra("pedra2", 200, 290, 40, 16, "#8a8f96")}
      ${R("margem", "#8bc46a", "M2 336c40-6 90-4 130 6s100 10 166 4v52H2z")}
      ${ondas(70, 280, 80)}${ondas(180, 300, 70)}
      ${moita("moita1", 40, 380, 1.3)}${arvore("arvore", 260, 392, 1.1)}${flor("flor", 130, 376, "#ffd23f")}`) },

  { id: "saojoaquim", nome: "Cachoeira de São Joaquim", tipo: "patrimonio", fig: "p-cachoeira",
    fala: "Esta é a Cachoeira de São Joaquim! Ela corre sobre as pedras mais antigas do município, com mais de 600 milhões de anos!",
    svg: svg(`${R("ceu", "#bfe6ff", "M2 2h296v60H2z")}
      ${R("rocha-esquerda", "#7d746a", "M2 2h96c10 60 0 120 10 180s-10 120 0 180H2z")}
      ${R("rocha-direita", "#8a8178", "M298 2h-90c-10 70 6 130-4 190s14 110 4 170h90z")}
      ${R("musgo1", "#5aa04a", "M2 70c30 0 50 20 60 50-20-10-40-14-60-10z")}${R("musgo2", "#5aa04a", "M298 120c-30 0-46 20-52 50 16-12 34-16 52-12z")}
      ${R("cachoeira", "#d6f1ff", "M98 2h110c-6 80 4 160-4 240h-98c8-80-14-160-8-240z")}
      ${L("M120 20v200M150 10v230M180 30v200")}
      ${R("espuma", "#ffffff", "M80 250c10-16 30-20 50-10 16-14 40-14 56 0 20-10 40-6 50 10-30 10-120 10-156 0z")}
      ${R("poco", "#4fa6e0", "M2 260c60-10 120-10 180-6s90 6 116 6v90c-80 8-200 8-296 0z")}
      ${ondas(60, 300, 80)}${ondas(170, 320, 80)}
      ${pedra("pedra1", 20, 370, 70, 26)}${pedra("pedra2", 180, 380, 90, 30, "#9aa3ad")}
      ${R("chao", "#c9b38a", "M2 360c60 10 120 16 296 4v34H2z")}
      ${moita("samambaia", 260, 70, 1.1, "#4e9a3c")}${moita("moita", 40, 200, 1.1, "#7cc35a")}`) },

  { id: "messias", nome: "Cachoeira do Messias", tipo: "patrimonio", fig: "p-cachoeira",
    fala: "Esta é a Cachoeira do Messias, na Lagoinha! A água desce fininha entre as pedras e os cipós da mata.",
    svg: svg(`${R("mata-fundo", "#3f8a3a", "M2 2h296v220H2z")}
      ${R("pedra-esq", "#8a8178", "M2 40c40 0 80 20 100 60s10 120 30 170H2z")}
      ${R("pedra-dir", "#7d746a", "M298 20c-50 10-90 40-100 90s10 120-6 160h106z")}
      ${R("cachoeira", "#d6f1ff", "M150 30c-6 60-4 140-10 230h30c-2-90 2-170-6-230z")}
      ${R("cipo", "#8a5a32", "M60 2c-10 40 30 60 10 100s20 70 0 110-10 60 10 90c6 8-6 14-10 6-20-30-10-60 0-90s-20-70 0-110S40 40 50 2z")}
      ${R("folha1", "#7cc35a", "M66 120c-20 0-24-20-6-22 4-14 22-10 18 4 14 4 8 20-12 18z")}
      ${R("folha2", "#7cc35a", "M60 220c-20 0-24-20-6-22 4-14 22-10 18 4 14 4 8 20-12 18z")}
      ${R("poco", "#4fa6e0", "M2 270c80-12 180-12 296 0v70H2z")}
      ${ondas(100, 300, 90)}
      ${pedra("pedra1", 20, 360, 80, 30)}${pedra("pedra2", 120, 372, 70, 24, "#9aa3ad")}${pedra("pedra3", 200, 366, 90, 32, "#8a8f96")}
      ${R("chao", "#c9b38a", "M2 360c80 14 200 14 296 0v38H2z")}
      ${moita("samambaia1", 260, 230, 1.2, "#5aa04a")}${moita("samambaia2", 40, 260, 1, "#5aa04a")}`) },

  { id: "terceiradimensao", nome: "Cachoeira Terceira Dimensão", tipo: "patrimonio", fig: "p-cachoeira",
    fala: "Esta é a Cachoeira Terceira Dimensão, em Santa Fé! Ela cai num poço de água verdinha cercado de mata.",
    svg: svg(`${R("ceu", "#bfe6ff", "M2 2h296v110H2z")}${nuvem("nuvem", 170, 60, .8)}
      ${R("mata-esq", "#3f8a3a", "M2 2h80c20 40 10 80 30 120s0 80 10 110H2z")}
      ${R("mata-dir", "#4e9a3c", "M298 2h-70c-20 50 0 90-20 130s0 80-10 100h100z")}
      ${R("rocha", "#8a8178", "M110 120c20-10 60-10 90 0l10 120H100z")}
      ${R("cachoeira", "#d6f1ff", "M140 110c4 40-4 80 0 130h24c-4-50 4-90 0-130z")}
      ${R("espuma", "#ffffff", "M110 236c14-12 30-12 40-4 12-10 30-10 44 0 10-6 26-2 30 6-40 10-90 10-114-2z")}
      ${R("poco", "#3fa48f", "M2 250c70-16 150-16 296-4v70c-90 10-200 10-296 0z")}
      ${ondas(40, 280, 90)}${ondas(160, 290, 90)}
      ${pedra("pedra-grande", 10, 340, 120, 44, "#a7a29a")}${pedra("pedra2", 190, 330, 80, 28)}
      ${R("chao", "#8bc46a", "M2 340c100 10 200 16 296 4v54H2z")}
      ${arvore("arvore", 250, 396, 1)}${moita("moita", 60, 392, 1.2)}`) },

  { id: "lagoaazul", nome: "Lagoa Azul", tipo: "patrimonio", fig: "p-rio",
    fala: "Esta é a Lagoa Azul, em Santa Fé! A água é tão limpinha que fica azul. Por que será que precisamos cuidar dos rios?",
    svg: svg(`${R("mata-alta", "#3f8a3a", "M2 2h296v170H2z")}
      ${R("luz", "#fff3b0", "M110 2h80l-20 170h-40z")}
      ${arvore("arvore1", 40, 190, 1.3, "#4e9a3c")}${arvore("arvore2", 260, 190, 1.4, "#6bb04f")}${palmeira("palmito", 200, 196, .8)}
      ${R("margem-fundo", "#7d746a", "M2 196c80-10 200-10 296 0v20H2z")}
      ${R("lagoa", "#2f9ad6", "M2 214h296v120c-100 14-200 14-296 0z")}
      ${R("reflexo", "#8fd3ff", "M120 230h60l10 80h-80z")}
      ${R("fundo-claro", "#7fd1c7", "M30 300c40-14 80-14 110 0-30 14-80 14-110 0z")}
      ${R("peixe", "#ff9f43", "M200 300c8-8 22-8 28 0-6 8-20 8-28 0zm28 0 10-7v14z")}
      ${pedra("pedra1", 10, 360, 90, 30)}${pedra("pedra2", 180, 366, 110, 36, "#9aa3ad")}
      ${R("chao", "#c9b38a", "M2 350c100 16 200 16 296 0v48H2z")}${flor("flor", 120, 380, "#ff7aa8")}`) },

  { id: "farao", nome: "Pedra do Faraó", tipo: "patrimonio", fig: "p-picos",
    fala: "Esta é a Pedra do Faraó, com 1.719 metros de altura! É uma das pedras mais antigas do município.",
    svg: svg(`${R("ceu", "#8fd3ff", "M2 2h296v260H2z")}${nuvem("nuvem1", 60, 60, .9)}${nuvem("nuvem2", 220, 90, .8)}${passaros(120, 50)}
      ${R("pedra-farao", "#8a8178", "M40 300c20-60 50-120 90-150 20-16 40-20 60-10 30 16 40 50 40 90l40 70z")}
      ${R("topo-mato", "#4e9a3c", "M118 160c10-14 40-24 64-14-20 4-44 10-64 14z")}
      ${L("M150 200c10 30 0 60 10 90M190 190c6 40-4 70 4 100")}
      ${R("serra", "#4e9a3c", "M2 280c40-20 70-10 100 10 40-20 90-30 140-10 20-8 40-6 56 0v60H2z")}
      ${R("mata", "#6bb04f", "M2 320c50-20 100-16 150 0s100 16 146 0v78H2z")}
      ${arvore("arvore1", 40, 380, 1.1)}${arvore("arvore2", 250, 390, 1.2, "#4e9a3c")}${moita("moita", 150, 390, 1.3)}`) },

  { id: "andre", nome: "Pico do André", tipo: "patrimonio", fig: "p-picos",
    fala: "Este é o Pico do André, na Serra do Subaio! Ao lado fica a Pedra da Lagoinha. Lá do alto nascem rios que vão para o Rio Guapiaçu.",
    svg: svg(`${R("ceu", "#bfe6ff", "M2 2h296v240H2z")}${sol(60, 60, 20)}${nuvem("nuvem", 220, 70, .8)}
      ${R("pedra-lagoinha", "#7d8a8f", "M2 250c20-60 40-110 70-120 20-6 30 30 40 70l20 60z")}
      ${R("pico-andre", "#8a8f96", "M110 260c30-40 70-140 110-150 30-6 50 60 78 130v40z")}
      ${R("mata-pico", "#5aa04a", "M120 250c40-20 90-30 178-20v30H120z")}
      ${R("morros", "#6bb04f", "M2 260c40-20 80-20 120 0 40-24 100-24 176 0v60H2z")}
      ${R("pasto", "#9ccf5a", "M2 310c60-16 120-16 180 0 40-10 80-10 116 0v88H2z")}
      ${R("cerca", "#a8774a", "M20 360h260v6H20z")}${L("M40 340v30M80 340v30M120 340v30M160 340v30M200 340v30M240 340v30")}
      ${R("boi", "#ffffff", "M190 330h40c6 0 8 10 0 14h-40c-8-4-6-14 0-14z")}
      ${arvore("arvore", 60, 330, .9)}`) },

  { id: "caledonia", nome: "Pico da Caledônia", tipo: "patrimonio", fig: "p-picos",
    fala: "Este é o Pico da Caledônia, o ponto mais alto do município, com 2.219 metros! Lá de cima dá para ver as serras e a baixada.",
    svg: svg(`${R("ceu", "#8fd3ff", "M2 2h296v200H2z")}${nuvem("nuvem1", 70, 50, .8)}${nuvem("nuvem2", 230, 70, .7)}
      ${R("pico", "#7d8a8f", "M60 220 120 70l20 20 20-30 70 160z")}
      ${R("antena", "#d8dde3", "M138 60h6v-30h-6z")}${L("M128 40h26M131 50h20")}
      ${R("serra-esq", "#6b9e7a", "M2 230 40 150l40 60z")}${R("serra-dir", "#6b9e7a", "M220 210l40-60 38 40v40z")}
      ${R("serra-azul", "#8fb8c8", "M2 250c50-20 100-30 150-20s100 10 146-10v60H2z")}
      ${R("mata", "#4e9a3c", "M2 280c60-20 120-20 180 0 40-14 80-14 116 0v40H2z")}
      ${R("baixada", "#9ccf5a", "M2 320c80-10 160-10 296 0v78H2z")}
      ${R("rio", "#4fa6e0", "M120 320c20 20-40 40 0 78h30c-30-40 20-60 0-78z")}
      ${arvore("arvore", 250, 380, 1)}${moita("moita", 50, 380, 1.2)}`) },

  { id: "focinho", nome: "Pedra do Focinho de Porco", tipo: "patrimonio", fig: "p-picos",
    fala: "Esta é a Pedra do Focinho de Porco, com 1.763 metros! O formato dela lembra o focinho de um porquinho. Você consegue ver?",
    svg: svg(`${R("ceu", "#bfe6ff", "M2 2h296v250H2z")}${nuvem("nuvem", 230, 60, .8)}${passaros(40, 60)}
      ${R("pedra", "#9a7a62", "M90 230c0-60 20-120 60-140 30-14 60 10 70 50 10 40 0 70 20 90z")}
      ${R("focinho", "#b08a70", "M140 120c10-10 30-10 40 0 6 10-4 20-20 20s-26-10-20-20z")}${C("narina1", "#7d5a46", 152, 126, 4)}${C("narina2", "#7d5a46", 168, 126, 4)}
      ${R("serra", "#4e9a3c", "M2 250c40-30 80-40 100-20 40-20 100-30 150-10 20-6 40-4 46 4v60H2z")}
      ${R("mata", "#6bb04f", "M2 300c50-20 100-16 150 0s100 16 146 0v98H2z")}
      ${arvore("arvore1", 50, 370, 1.1)}${arvore("arvore2", 240, 380, 1.2, "#4e9a3c")}${moita("moita", 150, 388, 1.3)}`) },

  { id: "meninas", nome: "Poço das Meninas", tipo: "patrimonio", fig: "p-rio",
    fala: "Este é o Poço das Meninas, em Santa Fé! A água fica paradinha num poço, com um tronco caído e a mata em volta.",
    svg: svg(`${R("mata", "#3f8a3a", "M2 2h296v190H2z")}
      ${arvore("arvore1", 60, 190, 1.4, "#4e9a3c")}${arvore("arvore2", 230, 180, 1.3, "#6bb04f")}
      ${R("pedras-fundo", "#8a8178", "M2 200c40-16 80-16 110-6l-6 30H2z")}
      ${R("quedinha", "#d6f1ff", "M60 196h40l-4 30H64z")}
      ${R("poco", "#3fa48f", "M2 224h296v110c-100 12-200 12-296 0z")}
      ${R("tronco", "#8a5a32", "M60 300l200-40 8 12-200 42z")}
      ${ondas(40, 260, 80)}${ondas(160, 320, 80)}
      ${pedra("pedra1", 200, 230, 80, 24)}
      ${R("chao", "#c9b38a", "M2 340c100 14 200 14 296 0v58H2z")}${moita("samambaia", 50, 390, 1.3)}${flor("flor", 240, 380, "#ffd23f")}`) },

  { id: "tenebroso", nome: "Cachoeira do Tenebroso", tipo: "patrimonio", fig: "p-cachoeira",
    fala: "Esta é a Cachoeira do Tenebroso, em Santa Fé! O nome parece assustador, mas é um lugar lindo, com água e mata.",
    svg: svg(`${R("ceu", "#bfe6ff", "M2 2h296v80H2z")}
      ${R("mata-esq", "#4e9a3c", "M2 30c40-10 70 10 80 50s0 140 20 180H2z")}
      ${R("mata-dir", "#3f8a3a", "M298 20c-40 0-70 30-80 70s10 120-10 170h90z")}
      ${R("rocha", "#8a8178", "M80 150c20-30 120-40 140 0l10 110H80z")}
      ${R("cachoeira1", "#d6f1ff", "M120 140c6 30-4 70 0 120h26c-6-40 4-80 0-120z")}
      ${R("cachoeira2", "#d6f1ff", "M168 150c4 30-2 70 2 110h20c-4-40 2-80 0-110z")}
      ${R("espuma", "#ffffff", "M90 256c20-14 50-14 70-4 20-10 46-10 66 4-40 12-100 12-136 0z")}
      ${R("poco", "#2f9ad6", "M2 262c80-14 200-14 296 0v80H2z")}${ondas(60, 300, 90)}${ondas(160, 320, 80)}
      ${pedra("pedra1", 10, 370, 90, 32)}${pedra("pedra2", 170, 376, 110, 36, "#9aa3ad")}
      ${R("chao", "#c9b38a", "M2 360c100 14 200 14 296 0v38H2z")}`) },

  { id: "cabana", nome: "Cabana de Pai Antônio", tipo: "patrimonio", fig: "p-casarao",
    fala: "Esta é a Tenda Espírita Nossa Senhora da Piedade, a Cabana de Pai Antônio, na Boca do Mato. É uma casa de culto de matriz afro-brasileira e faz parte da cultura do nosso município.",
    svg: svg(`${R("ceu", "#bfe6ff", "M2 2h296v150H2z")}${nuvem("nuvem", 220, 60, .8)}
      ${R("mata", "#4e9a3c", "M2 160c30-40 70-50 100-30 30-30 80-30 110-6 30-20 70-14 86 6v60H2z")}
      ${R("telhado", "#c9623f", "M30 170 150 120l120 50z")}
      ${R("casa", "#ffffff", "M50 170h200v110H50z")}
      ${R("janela1", "#4fa6e0", "M70 196h40v34H70z")}${R("janela2", "#4fa6e0", "M190 196h40v34h-40z")}
      ${R("porta", "#8a5a32", "M130 210h40v70h-40z")}
      ${R("varanda", "#c9623f", "M110 180h80v12h-80z")}
      ${R("muro", "#d8cbb8", "M2 280h296v40H2z")}
      ${R("portao", "#5a5a5a", "M120 280h60v40h-60z")}${L("M130 280v40M140 280v40M150 280v40M160 280v40M170 280v40")}
      ${R("chao", "#c9b38a", "M2 320h296v78H2z")}
      ${flor("flor1", 40, 300, "#ff7aa8")}${flor("flor2", 250, 300, "#ffd23f")}${arvore("arvore", 270, 270, 1, "#6bb04f")}`) },

  { id: "jequitiba", nome: "Jequitibá", tipo: "patrimonio", fig: "p-roca",
    fala: "Este é o Jequitibá, uma árvore gigante, símbolo da Mata Atlântica! Ele dá nome ao Caminho do Jequitibá, que leva ao Parque Estadual dos Três Picos.",
    svg: svg(`${R("ceu", "#bfe6ff", "M2 2h296v100H2z")}
      ${R("copa", "#4e9a3c", "M20 140c-20-40 10-90 60-90 10-40 80-50 110-10 40-20 100 10 90 60 30 20 10 70-30 70-20 30-80 30-100 10-30 20-90 20-110-10-20 0-30-10-20-30z")}
      ${R("tronco", "#8a5a32", "M120 180c-10 70-20 140-50 200h170c-30-60-40-130-50-200z")}
      ${R("raizes", "#7a4c2a", "M60 380c20-20 40-30 60-30l-10 30zM250 380c-20-20-40-30-60-30l10 30z")}
      ${L("M150 200c-4 50 4 100-6 160M170 220c4 40 0 80 6 120")}
      ${R("chao", "#c9b38a", "M2 370h296v28H2z")}
      ${moita("samambaia1", 40, 372, 1.3, "#5aa04a")}${moita("samambaia2", 270, 372, 1.2, "#5aa04a")}
      ${R("crianca", "#ff9f43", "M224 330h16v40h-16z")}${C("cabeca", "#c68b59", 232, 320, 10)}`) },

  { id: "sapucaieira", nome: "Sapucaieira", tipo: "patrimonio", fig: "p-roca",
    fala: "Esta é a Sapucaieira, perto de Japuíba! A sapucaia é uma árvore da Mata Atlântica que dá um fruto que parece um potinho com tampa.",
    svg: svg(`${R("ceu", "#8fd3ff", "M2 2h296v220H2z")}${sol(250, 50, 20)}
      ${R("copa", "#6bb04f", "M30 170c-10-50 30-90 70-80 20-40 90-40 110 0 40-10 80 30 60 80 20 30-10 60-50 50-30 20-90 20-120 0-40 10-80-20-70-50z")}
      ${R("flores", "#c77dd6", "M80 130c-8-8 0-16 6-10 0-10 12-10 12 0 6-6 14 2 6 10-6 6-18 6-24 0zM200 120c-8-8 0-16 6-10 0-10 12-10 12 0 6-6 14 2 6 10-6 6-18 6-24 0z")}
      ${R("fruto1", "#8a5a32", "M120 200c0-14 24-14 24 0v14h-24z")}${R("tampa1", "#a8774a", "M118 200h28v-6h-28z")}
      ${R("fruto2", "#8a5a32", "M180 196c0-14 24-14 24 0v14h-24z")}
      ${R("tronco", "#8a5a32", "M130 230c-6 50-14 90-30 130h100c-16-40-24-80-30-130z")}
      ${R("chao", "#9ccf5a", "M2 340c100-10 200-10 296 0v58H2z")}
      ${R("rio", "#4fa6e0", "M2 370c60-10 120-10 180 0s90 6 116 0v28H2z")}
      ${moita("moita", 40, 352, 1.1)}${flor("flor", 250, 350, "#ff7aa8")}`) },

  { id: "regua", nome: "REGUA", tipo: "patrimonio", fig: "p-rio",
    fala: "Esta é a REGUA, a Reserva Ecológica de Guapiaçu! Lá cuidam da Mata Atlântica e das lagoas, onde vivem muitas aves como a garça e a jaçanã.",
    svg: svg(`${R("ceu", "#bfe6ff", "M2 2h296v150H2z")}${nuvem("nuvem", 80, 50, .8)}${passaros(190, 50)}
      ${R("serra", "#6b9e7a", "M2 150 50 90l40 30 50-50 50 50 40-20 66 40v30H2z")}
      ${R("mata", "#4e9a3c", "M2 170c40-20 80-20 120 0 40-20 100-20 176 0v30H2z")}
      ${R("lagoa", "#4fa6e0", "M2 200h296v120H2z")}
      ${E("planta1", "#5aa04a", 70, 240, 26, 8)}${E("planta2", "#5aa04a", 210, 290, 30, 9)}${E("planta3", "#5aa04a", 140, 310, 24, 7)}
      ${R("garca", "#ffffff", "M220 200c-6-20 6-34 14-30 4 4-2 10-6 12 6 10 10 22 6 34-6 10-20 10-22 0z")}${L("M222 216v24M230 216v24M234 172l12-2")}
      ${R("jacana", "#8a4a2a", "M60 230c4-10 20-12 26-2 4 8-6 12-14 12-8 0-14-4-12-10z")}${R("bico-jacana", "#ffd23f", "M86 226l10-2-8 6z")}
      ${R("margem", "#8bc46a", "M2 320c80-10 160-10 296 0v78H2z")}
      ${R("taboa", "#a8774a", "M40 330v-50h6v50zM260 340v-60h6v60z")}${E("taboa-ponta1", "#8a5a32", 43, 276, 5, 12)}${E("taboa-ponta2", "#8a5a32", 263, 276, 5, 12)}
      ${moita("moita", 150, 390, 1.4)}`) },

  { id: "gruta", nome: "Gruta dos Cristais", tipo: "patrimonio", fig: "p-picos",
    fala: "Esta é a Gruta dos Cristais, na Boca do Mato! Uma gruta é um buraco grande na rocha. Lá dentro é escurinho!",
    svg: svg(`${R("rocha", "#8a8178", "M2 2h296v396H2z")}
      ${R("entrada", "#3b3f46", "M60 360c0-120 30-220 90-240 60 20 90 120 90 240z")}
      ${R("cristal1", "#c9b6ff", "M90 360l10-60 12 60z")}${R("cristal2", "#9fe0ff", "M110 360l14-90 16 90z")}${R("cristal3", "#ffd6f0", "M160 360l12-70 12 70z")}${R("cristal4", "#c9b6ff", "M190 360l10-50 12 50z")}
      ${R("estalactite1", "#a7a29a", "M110 150l10 40 10-40z")}${R("estalactite2", "#a7a29a", "M170 140l8 50 10-50z")}
      ${R("musgo", "#5aa04a", "M2 60c40-10 70 10 80 40-30-16-60-20-80-14z")}${R("musgo2", "#5aa04a", "M298 90c-40 0-60 20-64 46 20-14 42-18 64-14z")}
      ${moita("samambaia", 40, 380, 1.3)}${moita("samambaia2", 270, 380, 1.2, "#4e9a3c")}
      ${R("lanterna", "#ffd23f", "M140 300h20v24h-20z")}${R("luz", "#fff3b0", "M140 300l-30-40h80l-30 40z")}`) },

  { id: "engenho", nome: "Engenho de Farinha", tipo: "patrimonio", fig: "p-roca",
    fala: "Este é o Engenho de Farinha do Matumbo! Ali a mandioca vira farinha. É uma memória do trabalho na roça e das famílias do município.",
    svg: svg(`${R("ceu", "#bfe6ff", "M2 2h296v150H2z")}${sol(240, 50, 18)}
      ${R("morro", "#6bb04f", "M2 160c50-40 100-50 150-30s100 10 146-10v50H2z")}
      ${R("telhado", "#c9623f", "M20 190 150 130l130 60z")}
      ${R("parede", "#e8d3b0", "M40 190h220v120H40z")}
      ${R("porta", "#8a5a32", "M60 230h50v80H60z")}
      ${R("forno", "#a7a29a", "M140 250h100v60H140z")}${R("tacho", "#5a5a5a", "M150 240h80v14h-80z")}${R("fogo", "#ff9f43", "M170 300c0-14 10-20 10-30 8 10 14 16 10 30z")}
      ${R("chao", "#c9b38a", "M2 310h296v88H2z")}
      ${R("cesto", "#d9a45a", "M200 330h60l-6 40h-48z")}${R("mandioca1", "#c68b59", "M206 330l20-30 8 4-18 30z")}${R("mandioca2", "#c68b59", "M230 330l14-34 8 2-12 34z")}
      ${R("saco", "#f4efe6", "M80 330c0-16 40-16 40 0v40H80z")}${L("M90 350h20")}`) },

  { id: "voolivre", nome: "Rampa de Voo Livre", tipo: "patrimonio", fig: "p-picos",
    fala: "Esta é a rampa de voo livre! Cachoeiras de Macacu é um dos berços do voo livre no estado do Rio. Quem voa, vê o município lá de cima!",
    svg: svg(`${R("ceu", "#8fd3ff", "M2 2h296v300H2z")}${nuvem("nuvem1", 50, 60, .8)}${nuvem("nuvem2", 220, 120, .7)}
      ${R("parapente", "#ff7aa8", "M120 70c20-20 80-20 100 0l-10 10c-20-12-60-12-80 0z")}${L("M130 80l40 50M210 80l-40 50M150 76l20 54M190 76l-20 54")}
      ${R("piloto", "#3b8fd6", "M162 130h16v20h-16z")}${C("capacete", "#ffd23f", 170, 126, 7)}
      ${R("asa-delta", "#ffd23f", "M40 190l60-30 30 30z")}
      ${R("vale", "#9ccf5a", "M2 280c60-20 120-20 180 0s90 10 116 0v118H2z")}
      ${R("rio", "#4fa6e0", "M40 398c20-40 80-60 120-80 30-14 80-20 138-24v12c-60 6-100 12-130 26-40 18-90 40-110 66z")}
      ${R("rampa-morro", "#4e9a3c", "M2 260c40-40 80-60 120-60l20 40H2z")}
      ${R("rampa", "#a8774a", "M70 206h60l10 14H70z")}
      ${R("casinhas", "#ffffff", "M200 330h20v14h-20zM230 340h20v14h-20z")}`) },

  { id: "balneario", nome: "Balneário do Faraó", tipo: "patrimonio", fig: "p-rio",
    fala: "Este é o Balneário de Faraó de Baixo, no Rio Batatal! Um lugar para brincar na água com a família. Sempre perto de um adulto!",
    svg: svg(`${R("ceu", "#bfe6ff", "M2 2h296v120H2z")}${sol(60, 50, 18)}
      ${R("serra", "#6b9e7a", "M2 130 60 70l40 30 50-40 60 50 40-20 46 30v30H2z")}
      ${R("mata", "#4e9a3c", "M2 150c40-20 90-20 130 0 40-20 110-20 166 0v40H2z")}
      ${R("rio", "#4fa6e0", "M2 190h296v140H2z")}
      ${R("boia", "#ff9f43", "M190 250a28 14 0 1 0 0.1 0z")}${E("furo-boia", "#4fa6e0", 218, 250, 12, 6)}
      ${C("cabeca1", "#8a5a32", 120, 236, 12)}${R("braco1", "#8a5a32", "M100 250l-14-12 4-4 16 10z")}
      ${C("cabeca2", "#c68b59", 214, 240, 11)}
      ${ondas(30, 280, 90)}${ondas(160, 300, 90)}
      ${pedra("pedra1", 10, 340, 90, 32)}${pedra("pedra2", 190, 344, 100, 34, "#9aa3ad")}
      ${R("areia", "#f2d79a", "M2 340c100 16 200 16 296 0v58H2z")}
      ${R("toalha", "#ff7aa8", "M40 360h70l-6 20H34z")}${R("balde", "#ffd23f", "M220 360h24l-4 22h-16z")}`) },

  { id: "lagoencantado", nome: "Praça do Lago Encantado", tipo: "patrimonio", fig: "p-rio",
    fala: "Esta é a Praça do Lago Encantado, na Boca do Mato! Um lugar de encontro e de lazer, com lago, árvores e patinhos.",
    svg: svg(`${R("ceu", "#bfe6ff", "M2 2h296v130H2z")}${nuvem("nuvem", 200, 60, .8)}
      ${R("serra", "#6b9e7a", "M2 140 70 80l50 40 60-50 60 50 56-20v40H2z")}
      ${arvore("arvore1", 40, 220, 1.2)}${arvore("arvore2", 260, 220, 1.3, "#6bb04f")}
      ${R("grama", "#9ccf5a", "M2 200h296v198H2z")}
      ${R("lago", "#4fa6e0", "M50 300c0-40 60-70 120-60s90 40 80 70-70 40-120 34-80-14-80-44z")}
      ${R("ponte", "#a8774a", "M110 300c20-30 70-30 90 0l-6 4c-18-22-60-22-78 0z")}
      ${R("pato", "#ffffff", "M200 300c0-10 14-12 18-4 6-6 14 0 10 6-4 10-28 10-28-2z")}${R("bico", "#ff9f43", "M226 296l8 2-8 3z")}
      ${R("banco", "#8a5a32", "M30 360h70v8H30z")}${L("M36 368v14M94 368v14")}
      ${R("caminho", "#e8d3b0", "M150 398c0-30 30-40 60-50s50-20 88-20v14c-40 2-60 14-80 24-30 12-50 20-50 32z")}
      ${flor("flor1", 260, 370, "#ff7aa8")}${flor("flor2", 130, 360, "#ffd23f")}`) },

  { id: "santana", nome: "Igreja de Sant'Anna de Japuíba", tipo: "patrimonio", fig: "p-igreja",
    fala: "Esta é a Igreja de Sant'Anna de Japuíba, cercada de palmeiras! Ela é de 1732. Japuíba já foi a sede do município.",
    svg: svg(`${R("ceu", "#bfe6ff", "M2 2h296v200H2z")}${nuvem("nuvem", 80, 50, .8)}
      ${palmeira("palmeira1", 40, 300, 1.3)}${palmeira("palmeira2", 262, 300, 1.25)}
      ${R("torre", "#ffffff", "M128 100h44v60h-44z")}${R("telhado-torre", "#c9623f", "M124 100l26-30 26 30z")}${R("sino", "#ffd23f", "M142 116c0-10 16-10 16 0v14h-16z")}
      ${R("fachada", "#ffffff", "M80 300V180l70-40 70 40v120z")}
      ${R("frontao", "#ffd38a", "M90 182l60-34 60 34z")}${C("janela-redonda", "#4fa6e0", 150, 170, 9)}
      ${R("porta", "#8a5a32", "M130 230c0-16 40-16 40 0v70h-40z")}
      ${R("janela1", "#4fa6e0", "M96 220h20v30H96z")}${R("janela2", "#4fa6e0", "M184 220h20v30h-20z")}
      ${R("escada", "#d8cbb8", "M110 300h80l10 14H100z")}
      ${R("grama", "#9ccf5a", "M2 300h296v98H2z")}${R("caminho", "#e8d3b0", "M120 314h60l30 84h-120z")}
      ${flor("flor1", 40, 350, "#ff7aa8")}${flor("flor2", 250, 360, "#ffd23f")}`) }
];
