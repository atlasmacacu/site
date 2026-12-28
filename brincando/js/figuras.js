// ===== Álbum da Lontrilha: as figurinhas que a criança ganha nos jogos =====
import { IMG, NMT } from "./base.js";
import { PRODUTOS, CLIMA } from "./arte.js";
import { DESENHOS } from "./desenhos.js";
import { DESENHOS2, TROCADOS_PINTA, arqDe } from "./desenhos2.js";

const moldura = (dentro, cor) => `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="56" fill="${cor}" stroke="#3b2a1e" stroke-width="4"/><circle cx="60" cy="60" r="47" fill="#fff"/>${dentro}<path d="M60 4l5 9h10l-8 6 3 10-10-6-10 6 3-10-8-6h10z" fill="#ffc93c" stroke="#3b2a1e" stroke-width="2" transform="translate(32 92) scale(.45)"/></svg>`;
const deSvg = (s, cor) => moldura(`<g transform="translate(22 20) scale(.76)">${s.replace(/^<svg[^>]*>|<\/svg>$/g, "")}</g>`, cor);
const deImg = (src, cor, cobre = false) => moldura(`<clipPath id="c${src.length}${cor.slice(1)}"><circle cx="60" cy="60" r="47"/></clipPath><image href="${src}" x="${cobre ? 13 : 22}" y="${cobre ? 13 : 16}" width="${cobre ? 94 : 76}" height="${cobre ? 94 : 88}" preserveAspectRatio="${cobre ? "xMidYMid slice" : "xMidYMid meet"}" clip-path="url(#c${src.length}${cor.slice(1)})"/>`, cor);
const ESP = IMG + "especies/";
const BICHOS = new URL("../img/bichos/", import.meta.url).href;
const VEST = new URL("../img/vestir/", import.meta.url).href;
// personagem fofo (primeiro quadro da folha do Não me Toque!)
const deSprite = (t, n, cor) => moldura(`<clipPath id="s${t}"><circle cx="60" cy="60" r="47"/></clipPath><g clip-path="url(#s${t})"><svg x="14" y="12" width="92" height="92" viewBox="0 0 128 128"><image href="${NMT}${t}-parado.webp?v=2" width="${128 * n}" height="128"/></svg></g>`, cor);
const P = IMG;
const LIX = c => `<svg viewBox="0 0 100 100"><path d="M18 30h64l-6 62H24z" fill="${c}" stroke="#3b2a1e" stroke-width="3" stroke-linejoin="round"/><path d="M12 20h76v10H12z" fill="${c}" stroke="#3b2a1e" stroke-width="3" stroke-linejoin="round"/><path d="M40 20v-6h20v6" fill="none" stroke="#3b2a1e" stroke-width="3"/><path d="M38 44v38M50 44v38M62 44v38" stroke="#fff" stroke-width="3" opacity=".45"/></svg>`;
const QUEBRA = new URL("../img/quebra/", import.meta.url).href;

export const FIGURINHAS = [
  // Feira da Lontrilha
  { id: "f-goiaba", jogo: "feira", nome: "Goiaba", arte: () => deSvg(PRODUTOS.goiaba.svg, "#b9d95b") },
  { id: "f-aipim", jogo: "feira", nome: "Aipim", arte: () => deSvg(PRODUTOS.aipim.svg, "#d79a52") },
  { id: "f-banana", jogo: "feira", nome: "Banana", arte: () => deSvg(PRODUTOS.banana.svg, "#ffd84a") },
  { id: "f-milho", jogo: "feira", nome: "Milho verde", arte: () => deSvg(PRODUTOS.milho.svg, "#ffe27a") },
  { id: "f-quiabo", jogo: "feira", nome: "Quiabo", arte: () => deSvg(PRODUTOS.quiabo.svg, "#8fd16a") },
  { id: "f-batata", jogo: "feira", nome: "Batata-doce", arte: () => deSvg(PRODUTOS["batata-doce"].svg, "#e08ab0") },
  // Sons do Macacu
  { id: "s-hidrosfera", jogo: "sons", nome: "Hidrosfera", arte: () => deSprite("hidro", 6, "#4fa6e0") },
  { id: "s-atmosfera", jogo: "sons", nome: "Atmosfera", arte: () => deSprite("atmo", 6, "#bfe6ff") },
  { id: "s-biosfera", jogo: "sons", nome: "Biosfera", arte: () => deSprite("bio", 6, "#5bb36a") },
  { id: "s-araponga", jogo: "sons", nome: "Araponga", arte: () => deImg(BICHOS + "araponga.webp", "#e8e8e8", true) },
  { id: "s-bugio", jogo: "sons", nome: "Bugio", arte: () => deImg(BICHOS + "bugio.webp", "#c27a3a", true) },
  { id: "s-tucano", jogo: "sons", nome: "Tucano", arte: () => deImg(BICHOS + "tucano.webp", "#ffc93c", true) },
  { id: "s-mico", jogo: "sons", nome: "Mico-leão-dourado", arte: () => deImg(BICHOS + "mico-leao.webp", "#ff9f2e", true) },
  { id: "s-saira", jogo: "sons", nome: "Saíra-sete-cores", arte: () => deImg(BICHOS + "saira.webp", "#4fa6e0", true) },
  { id: "s-urutau", jogo: "sons", nome: "Urutau", arte: () => deImg(BICHOS + "urutau.webp", "#b89060", true) },
  // Memória dos Bichos (uma a cada jogo completo)
  { id: "m-onca", jogo: "memoria", nome: "Onça-parda", arte: () => deImg(BICHOS + "onca.webp", "#d9a35a", true) },
  { id: "m-capivara", jogo: "memoria", nome: "Capivara", arte: () => deImg(BICHOS + "capivara.webp", "#8fd3ff", true) },
  { id: "m-macuco", jogo: "memoria", nome: "Macuco", arte: () => deImg(BICHOS + "macuco.webp", "#9ccf5a", true) },
  { id: "m-quati", jogo: "memoria", nome: "Quati", arte: () => deImg(BICHOS + "quati.webp", "#c68b59", true) },
  // Onde o bicho mora? (uma a cada 5 acertos)
  { id: "o-anta", jogo: "ondemora", nome: "Anta", arte: () => deImg(BICHOS + "anta.webp", "#5aa04a", true) },
  { id: "o-garca", jogo: "ondemora", nome: "Garça-branca", arte: () => deImg(BICHOS + "garca.webp", "#4fa6e0", true) },
  { id: "o-tie", jogo: "ondemora", nome: "Tiê-sangue", arte: () => deImg(BICHOS + "tie-sangue.webp", "#ef4b3c", true) },
  { id: "o-preguica", jogo: "ondemora", nome: "Preguiça", arte: () => deImg(BICHOS + "preguica.webp", "#b89060", true) },
  // Lixo no lugar certo (uma a cada rodada completa)
  { id: "r-papel", jogo: "reciclagem", nome: "Lixeira do papel", arte: () => deSvg(LIX("#3b8fd6"), "#3b8fd6") },
  { id: "r-plastico", jogo: "reciclagem", nome: "Lixeira do plástico", arte: () => deSvg(LIX("#ef4b3c"), "#ef4b3c") },
  { id: "r-metal", jogo: "reciclagem", nome: "Lixeira do metal", arte: () => deSvg(LIX("#ffc93c"), "#ffc93c") },
  { id: "r-vidro", jogo: "reciclagem", nome: "Lixeira do vidro", arte: () => deSvg(LIX("#4e9a3c"), "#4e9a3c") },
  { id: "r-organico", jogo: "reciclagem", nome: "Lixeira do orgânico", arte: () => deSvg(LIX("#8a5a32"), "#8a5a32") },
  // Do plantio à colheita (uma a cada rodada completa)
  { id: "pl-milho", jogo: "planta", nome: "Roça de milho", arte: () => deSvg(PRODUTOS.milho.svg, "#ffe27a") },
  { id: "pl-feijao", jogo: "planta", nome: "Roça de feijão", arte: () => deSvg(PRODUTOS["feijão"].svg, "#9ccf5a") },
  { id: "pl-goiaba", jogo: "planta", nome: "Pé de goiaba", arte: () => deSvg(PRODUTOS.goiaba.svg, "#b9d95b") },
  // Quebra-cabeça (uma a cada quebra-cabeça montado)
  { id: "q-aqueduto", jogo: "quebra", nome: "Ruína do Aqueduto", arte: () => deImg(QUEBRA + "h1.webp", "#9ccf5a", true) },
  { id: "q-casarao", jogo: "quebra", nome: "Casarão de Japuíba", arte: () => deImg(QUEBRA + "h26.webp", "#ff9f43", true) },
  { id: "q-cachoeira", jogo: "quebra", nome: "Cachoeira Sete Quedas", arte: () => deImg(QUEBRA + "n17.webp", "#4fa6e0", true) },
  // Que tempo faz hoje?
  { id: "t-sol", jogo: "tempo", nome: "Dia de sol", arte: () => deImg(VEST + "lontrilha-sol.webp", "#ffc93c") },
  { id: "t-chuva", jogo: "tempo", nome: "Dia de chuva", arte: () => deImg(VEST + "lontrilha-chuva.webp", "#4fa6e0") },
  { id: "t-frio", jogo: "tempo", nome: "Dia de frio", arte: () => deImg(VEST + "lontrilha-frio.webp", "#bfe6ff") },
  { id: "t-nublado", jogo: "tempo", nome: "Dia nublado", arte: () => deImg(VEST + "lontrilha-nublado.webp", "#d6dde6") },
  { id: "t-vento", jogo: "tempo", nome: "Dia de vento", arte: () => deImg(VEST + "lontrilha-vento.webp", "#ff9fc0") },
  // Pinta Macacu (uma por paisagem; a arte vem da própria paisagem pintada)
  ...DESENHOS2.map(d => ({ id: "p-" + d.id, jogo: "pinta", nome: d.nome, arte: () => `<div class="fig" style="border-radius:50%;overflow:hidden;border:5px solid #ff9f43;background:#fff"><img src="${arqDe(d, "fofinho")}" alt="" style="width:100%;height:100%;object-fit:cover"></div>` })),
  // a especial: completar um pouco de cada jogo
  { id: "lontrilha", jogo: "todos", nome: "Lontrilha amiga", arte: () => deSprite("lontra", 6, "#ff9f43") }
];
export const figura = id => FIGURINHAS.find(f => f.id === id);
// a próxima figurinha ainda não ganha de um jogo
export function proxima(jogo, ganhas) { return FIGURINHAS.find(f => f.jogo === jogo && !ganhas.includes(f.id)); }
