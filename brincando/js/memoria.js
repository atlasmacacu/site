// ===== Jogo da Memória dos Bichos =====
// Virar as cartas e achar os pares. As fotos são de bichos de Cachoeiras de Macacu (do quintal à mata).
import { $, el, sorteia, embaralha, espera, fala, efeito, montaTela, confete, ICONE } from "./base.js";
import { proxima } from "./figuras.js";
import { ganhaFigurinha, figurinhas, mostraPremio } from "./base.js";
import { BICHOS } from "./bichos.js";

// Antes as cartas podiam ser filtradas por "onde vivem", mas os grupos eram muito desiguais (37 aves contra 10 bichinhos)
// e misturavam lugar com tipo de bicho. Agora há só duas escolhas que fazem sentido para a criança, Bichos de casa
// (domésticos) e Bichos do mato (silvestres), além de Todos. E cada partida sorteia de forma equilibrada entre
// bichos de pelo, de pena, de pele (sapos, pererecas e répteis) e insetos, para não vir quase tudo passarinho.
const PELO = new Set(["cachorro", "gato", "porco", "boi", "cavalo", "burro", "cabra", "ovelha", "coelho", "sagui", "mico-leao", "macaco-prego", "bugio", "muriqui", "capivara", "anta", "preguica", "gamba", "caxingue", "ourico", "tatu", "tamandua", "onca", "cachorro-do-mato", "cutia", "morcego", "lontra", "quati"]);
const PELE = new Set(["sapo-cururu", "sapo-ferreiro", "pererequinha", "ra-manteiga", "dormideira", "jacare", "cagado", "teiu", "lagartixa", "jiboia"]);
const INSETO = new Set(["cigarra", "grilo", "abelha", "borboleta", "borboleta-azul", "libelula", "joaninha"]);
const tipo = b => PELO.has(b.id) ? "pelo" : PELE.has(b.id) ? "pele" : INSETO.has(b.id) ? "inseto" : "pena";
const CONJ = { todos: { nome: "Todos", f: () => true }, casa: { nome: "Bichos de casa", f: b => b.grupo === "casa" }, mato: { nome: "Bichos do mato", f: b => b.grupo !== "casa" } };
// sorteio equilibrado: vai pegando um de cada tipo, em ordem embaralhada, até completar
function sorteiaBichos(lista, n) {
  const pilhas = {}; for (const b of embaralha(lista)) (pilhas[tipo(b)] ||= []).push(b);
  const out = []; let tipos = embaralha(Object.keys(pilhas));
  while (out.length < n && tipos.length) { for (const t of tipos) { if (out.length >= n) break; const b = pilhas[t].pop(); if (b) out.push(b); } tipos = embaralha(tipos.filter(t => pilhas[t].length)); }
  return out;
}

const T = montaTela({ titulo: "Memória dos Bichos", aoVoltar: () => { if (jogando) { jogando = false; inicio(); return false; } } });
const palco = $("#palco");
const NIVEIS = [{ pares: 2, nome: "2 pares", col: 2 }, { pares: 3, nome: "3 pares", col: 3 }, { pares: 4, nome: "4 pares", col: 4 }, { pares: 6, nome: "6 pares", col: 4 }, { pares: 8, nome: "8 pares", col: 4 }, { pares: 10, nome: "10 pares", col: 5, mini: true }, { pares: 12, nome: "12 pares", col: 6, mini: true }];
let jogando = false, nivel = 0, grupo = "todos";
const VERSO = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="30" fill="#fff" opacity=".35"/><path d="M38 44c0-8 6-12 12-12s12 4 12 12c0 6-6 8-8 12v4h-8v-6c0-6 6-8 6-12 0-2-1-4-2-4s-3 2-3 4z" fill="#fff"/><circle cx="50" cy="70" r="5" fill="#fff"/></svg>`;

function inicio() {
  palco.innerHTML = "";
  const c = el("div", { class: "escolha" });
  c.innerHTML = `<h2>Quantas cartas?</h2>`;
  const nv = el("div", { class: "niveis" });
  NIVEIS.forEach((N, i) => { const b = el("button", { class: "nivel-b", type: "button" }); b.innerHTML = `<span class="cartinhas">${"<i></i>".repeat(Math.min(N.pares * 2, 16))}</span><b>${N.nome}</b>`; b.onclick = () => { nivel = i; joga(); }; nv.append(b); });
  const gr = el("div", { class: "abas" });
  for (const [k, nome] of Object.entries(CONJ).map(([k, c]) => [k, `${c.nome} (${BICHOS.filter(c.f).length})`])) {
    const b = el("button", { type: "button", class: k === grupo ? "on" : "" }); b.textContent = nome; b.onclick = () => { grupo = k; gr.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); }; gr.append(b);
  }
  c.append(el("p", { class: "sub" }, "Quais bichos?"), gr, nv);
  palco.append(c);
  fala("Jogo da memória! Vire duas cartas e encontre os bichos iguais. Escolha quantas cartas.");
}

async function joga() {
  jogando = true;
  const N = NIVEIS[nivel], lista = BICHOS.filter(CONJ[grupo].f);
  const escolhidos = sorteiaBichos(lista, N.pares);
  const cartas = embaralha([...escolhidos, ...escolhidos]);
  palco.innerHTML = "";
  // muitas cartas: no celular em pé, 4 colunas e cartas quadradas para caber tudo na tela
  const col = N.mini && innerWidth < innerHeight ? 4 : N.col;
  const g = el("div", { class: "memoria-grade" + (N.mini ? " mini" : ""), style: `--col:${col}` });
  let aberta = null, travado = false, achados = 0, tentativas = 0;
  for (const b of cartas) {
    const c = el("button", { class: "carta-m", type: "button", "aria-label": "Carta virada" });
    c.innerHTML = `<div class="face verso">${VERSO}</div><div class="face frente"><img src="${b.foto}" alt="${b.nome}"><b>${b.nome}</b></div>`;
    c.onclick = async () => {
      if (travado || c.classList.contains("virada") || !jogando) return;
      c.classList.add("virada"); c.setAttribute("aria-label", b.nome); efeito.pega();
      if (!aberta) { aberta = { c, b }; return; }
      tentativas++;
      if (aberta.b.id === b.id) {
        const a = aberta.c; aberta = null; efeito.acerto(); achados++;
        a.classList.add("par"); c.classList.add("par");
        fala(b.explica);
        if (achados === N.pares) {
          await espera(900); confete(); efeito.festa(); T.lontrilha.anim("festa", 2);
          fala(sorteia(["Você achou todos os pares!", "Que memória boa!", "Muito bem, achou todos!"]));
          await espera(1600); { const f = proxima("memoria", figurinhas()); if (f && ganhaFigurinha(f.id)) await mostraPremio(f.arte(), f.nome, `Que memória boa! Você ganhou a figurinha ${f.nome}!`); } fim();
        }
      } else {
        travado = true; const a = aberta.c; aberta = null;
        await espera(1000); a.classList.remove("virada"); c.classList.remove("virada"); a.setAttribute("aria-label", "Carta virada"); c.setAttribute("aria-label", "Carta virada"); travado = false;
      }
    };
    g.append(c);
  }
  palco.append(g);
  fala("Vire duas cartas. Onde estão os bichos iguais?");
  function fim() {
    palco.innerHTML = "";
    const c = el("div", { class: "cartao fim-jogo" });
    c.innerHTML = `<div class="estrelas-fim">${ICONE.estrela.repeat(tentativas <= N.pares + 2 ? 3 : tentativas <= N.pares * 2 ? 2 : 1)}</div><h2>Parabéns!</h2><div class="pares-fim">${escolhidos.map(b => `<figure><img src="${b.foto}" alt=""><figcaption>${b.nome}</figcaption></figure>`).join("")}</div>
      <div class="acoes"><button class="grande-btn claro" id="mesmo" type="button">De novo</button>${nivel < NIVEIS.length - 1 ? `<button class="grande-btn" id="mais" type="button">Mais cartas!</button>` : ""}</div>`;
    palco.append(c);
    $("#mesmo").onclick = joga; const m = $("#mais"); if (m) m.onclick = () => { nivel++; joga(); };
  }
}
inicio();
