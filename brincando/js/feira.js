// ===== Feira da Lontrilha =====
// Separar, contar, juntar por cor, descobrir onde cada alimento nasce e atender a freguesa.
// Os alimentos são os que as roças de Cachoeiras de Macacu produzem (Atlas Macacu, p. 35 e 95).
import { $, el, sorteia, embaralha, espera, fala, efeito, montaTela, arrasta, voa, ganhaFigurinha, figurinhas, mostraPremio, ICONE } from "./base.js";
import { PRODUTOS, CESTO, CESTO_FUNDO, CESTO_FRENTE, TOLDO_ESTICA, SACOLA, ARVORE, TERRA, COR_HEX, COR_NOME } from "./arte.js";
import { proxima } from "./figuras.js";

const T = montaTela({ titulo: "Feira da Lontrilha" });
const palco = $("#palco");
const NUM = ["zero", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez"];
const NUMF = ["zero", "uma", "duas", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez"];
const num = (n, p) => (p.genero === "a" ? NUMF : NUM)[n] || String(n);
const nomeQ = (n, p) => n === 1 ? p.nome : p.plural;
const FATOS = [
  "Sabia que Cachoeiras de Macacu planta muita goiaba? É uma das maiores plantações de goiaba do Brasil!",
  "Nas roças do nosso município também se planta muito aipim e batata-doce.",
  "Banana, milho verde, quiabo e jiló também crescem nas roças de Cachoeiras de Macacu.",
  "Muitas famílias plantam juntas nos seus sítios. O que elas colhem vai para a feira e até para a cidade do Rio de Janeiro!"
];
let rodada = 0, estrelas = 0;
try { estrelas = +(sessionStorage.getItem("feira_estrelas") || 0); } catch {}
const placar = el("div", { class: "estrelas", "aria-label": "Estrelas" }); placar.innerHTML = ICONE.estrela + `<span>${estrelas}</span>`;
document.querySelector(".topo").insertBefore(placar, document.querySelector(".topo .redondo:last-child"));

const ids = Object.keys(PRODUTOS);
const peca = id => { const b = el("button", { class: "peca", type: "button", "data-p": id, "aria-label": PRODUTOS[id].nome }); b.innerHTML = PRODUTOS[id].svg; return b; };
function cesta(rotulo, aria) {
  const c = el("button", { class: "cesta", type: "button", "aria-label": aria });
  c.innerHTML = `<div class="c-fundo">${CESTO_FUNDO}</div><div class="dentro"></div><div class="c-frente">${CESTO_FRENTE}</div><div class="rotulo">${rotulo}</div>`; return c;
}
function sacola(aria) { const c = el("button", { class: "cesta", type: "button", "aria-label": aria }); c.innerHTML = SACOLA + `<div class="dentro" style="top:40%"></div>`; return c; }

// ---------- tipos de rodada ----------
function rSeparar(n) {
  const tipos = embaralha(ids).slice(0, n);
  const itens = embaralha(tipos.flatMap(t => Array(n === 2 ? 3 : 2).fill(t)));
  return {
    pedido: "Cada alimento na sua cesta!",
    fala: `Vamos arrumar a barraca? Coloque cada alimento na cesta com o desenho igual.`,
    alvos: tipos.map(t => ({ el: cesta(PRODUTOS[t].svg, "Cesta de " + PRODUTOS[t].plural), aceita: p => p === t, dica: p => `${PRODUTOS[p].genero === "a" ? "Essa é uma" : "Esse é um"} ${PRODUTOS[p].nome}! Onde ficam ${PRODUTOS[p].genero === "a" ? "as" : "os"} ${PRODUTOS[p].plural}?` })),
    itens
  };
}
function rContar() {
  const t = sorteia(["goiaba", "laranja", "banana", "limão", "maracujá", "jiló", "milho", "aipim"]), p = PRODUTOS[t];
  const n = 2 + Math.floor(Math.random() * (rodada > 6 ? 5 : 3));   // 2 a 4, depois até 6
  const s = sacola("Sacola"); let dentro = 0;
  return {
    pedido: `<span class="mini">${p.svg}</span> Coloque <b>${n}</b> na sacola`,
    fala: `A freguesa quer ${num(n, p)} ${nomeQ(n, p)}. Vamos contar juntos? Coloque ${num(n, p)} ${nomeQ(n, p)} na sacola.`,
    contador: true,
    alvos: [{ el: s, aceita: () => dentro < n, conta: () => ++dentro, dica: () => `Já tem ${num(n, p)}! Está certinho.` }],
    itens: Array(n + 2).fill(t), alvoTotal: n
  };
}
function rCores() {
  const porCor = {}; for (const id of ids) (porCor[PRODUTOS[id].cor] ||= []).push(id);
  const cores = embaralha(Object.keys(porCor).filter(c => porCor[c].length >= 2 && c !== "marrom")).slice(0, rodada > 4 ? 3 : 2);
  const itens = embaralha(cores.flatMap(c => embaralha(porCor[c]).slice(0, 3)));
  return {
    pedido: "Junte os alimentos da mesma cor!",
    fala: `Agora vamos separar pelas cores: ${cores.map(c => COR_NOME[c]).join(", ").replace(/, ([^,]*)$/, " e $1")}.`,
    alvos: cores.map(c => ({ el: cesta(`<div class="cor-rotulo" style="background:${COR_HEX[c]}"></div>`, "Cesta da cor " + COR_NOME[c]), aceita: p => PRODUTOS[p].cor === c,
      dica: p => `${PRODUTOS[p].nome[0].toUpperCase() + PRODUTOS[p].nome.slice(1)} é ${PRODUTOS[p].cor === "amarelo" && PRODUTOS[p].genero === "a" ? "amarela" : PRODUTOS[p].cor === "vermelho" && PRODUTOS[p].genero === "a" ? "vermelha" : PRODUTOS[p].cor === "roxo" && PRODUTOS[p].genero === "a" ? "roxa" : COR_NOME[PRODUTOS[p].cor]}!` })),
    itens
  };
}
function rNasce() {
  const arv = embaralha(ids.filter(i => PRODUTOS[i].nasce === "arvore")).slice(0, 3), ter = embaralha(ids.filter(i => PRODUTOS[i].nasce === "terra")).slice(0, 3);
  return {
    pedido: "Onde nasce? No pé ou debaixo da terra?",
    fala: "Uns alimentos nascem no pé, outros crescem escondidinhos debaixo da terra! Coloque cada um no lugar certo.",
    alvos: [
      { el: cesta(ARVORE, "Nasce no pé, na árvore"), aceita: p => PRODUTOS[p].nasce === "arvore", dica: p => `${PRODUTOS[p].nome[0].toUpperCase() + PRODUTOS[p].nome.slice(1)} cresce debaixo da terra! A gente arranca da terra para colher.` },
      { el: cesta(TERRA, "Cresce debaixo da terra"), aceita: p => PRODUTOS[p].nasce === "terra", dica: p => `${PRODUTOS[p].nome[0].toUpperCase() + PRODUTOS[p].nome.slice(1)} nasce no pé! A gente colhe lá em cima.` }
    ],
    itens: embaralha([...arv, ...ter])
  };
}
function rFreguesa() {
  const [a, b] = embaralha(["goiaba", "banana", "laranja", "limão", "maracujá", "coco", "pimentão", "berinjela", "abobrinha", "milho"]);
  const na = 1 + Math.floor(Math.random() * 3), nb = 1 + Math.floor(Math.random() * 2);
  const quer = { [a]: na, [b]: nb }, tem = { [a]: 0, [b]: 0 };
  const s = sacola("Sacola da freguesa");
  const outros = embaralha(ids.filter(i => i !== a && i !== b)).slice(0, 2);
  const lista = () => [a, b].map(t => `<span class="mini">${PRODUTOS[t].svg}</span><b>${tem[t]}/${quer[t]}</b>`).join(" &nbsp; ");
  return {
    pedido: lista(), atualiza: lista,
    fala: `Oi, Lontrilha! Eu quero ${num(na, PRODUTOS[a])} ${nomeQ(na, PRODUTOS[a])} e ${num(nb, PRODUTOS[b])} ${nomeQ(nb, PRODUTOS[b])}, por favor!`,
    alvos: [{ el: s, aceita: p => p in quer && tem[p] < quer[p], conta: p => ++tem[p], dica: p => p in quer ? `De ${PRODUTOS[p].plural} já tem o bastante!` : `Hmm, a freguesa não pediu ${PRODUTOS[p].nome}. Ela quer ${PRODUTOS[a].plural} e ${PRODUTOS[b].plural}.` }],
    itens: embaralha([...Array(na + 1).fill(a), ...Array(nb + 1).fill(b), ...outros]),
    feito: () => tem[a] === na && tem[b] === nb
  };
}
const ORDEM = [() => rSeparar(2), rContar, rCores, rNasce, () => rSeparar(3), rFreguesa, rContar, rCores, rNasce, rFreguesa];

// ---------- jogar uma rodada ----------
async function joga() {
  const R = ORDEM[rodada % ORDEM.length]();
  palco.innerHTML = "";
  const banc = el("div", { class: "bancada" });
  const ped = el("div", { class: "pedido" }); ped.innerHTML = R.pedido;
  const cont = el("div", { class: "contador", "aria-live": "polite" });
  const cestas = el("div", { class: "cestas" }); R.alvos.forEach(a => cestas.append(a.el));
  const mesa = el("div", { class: "mesa" }); const pecas = R.itens.map(peca); pecas.forEach(p => mesa.append(p));
  const toldo = el("div", { class: "toldo" }); toldo.innerHTML = TOLDO_ESTICA;
  const balcao = el("div", { class: "balcao" }); balcao.append(mesa);
  banc.append(toldo, ped); if (R.contador) banc.append(cont); banc.append(cestas, balcao); palco.append(banc);
  fala(R.fala);
  let guardados = 0; const precisa = R.alvoTotal ?? (R.feito ? Infinity : pecas.length);
  await new Promise(fim => {
    arrasta(pecas, () => R.alvos.map(a => a.el), async (it, alvoEl) => {
      const A = R.alvos.find(a => a.el === alvoEl), p = it.dataset.p;
      if (A.aceita(p)) {
        it.dataset.fora = "1"; efeito.acerto();
        const n = A.conta ? A.conta(p) : 0;
        await voa(it, alvoEl); it.style.visibility = "hidden";
        const mini = el("span"); mini.innerHTML = PRODUTOS[p].svg; alvoEl.querySelector(".dentro").append(mini.firstChild);
        alvoEl.classList.add("pula"); setTimeout(() => alvoEl.classList.remove("pula"), 600);
        if (R.contador) { cont.textContent = n; efeito.conta(n); fala(NUM[n] ? (PRODUTOS[p].genero === "a" ? NUMF : NUM)[n] : String(n), { mostrar: false }); }
        else if (R.atualiza) { ped.innerHTML = R.atualiza(); fala(PRODUTOS[p].nome, { mostrar: false }); }
        else fala(PRODUTOS[p].nome, { mostrar: false });
        guardados++;
        if (guardados >= precisa || (R.feito && R.feito())) fim();
      } else {
        efeito.ops(); it.classList.add("balanca"); setTimeout(() => it.classList.remove("balanca"), 520);
        fala(A.dica(p)); T.lontrilha.anim("acena", 1);
      }
    }, { aoPegar: it => fala(PRODUTOS[it.dataset.p].nome, { mostrar: false }) });
  });
  // rodada completa
  await espera(500);
  estrelas++; try { sessionStorage.setItem("feira_estrelas", estrelas); } catch {} placar.querySelector("span").textContent = estrelas;
  efeito.estrela(); T.lontrilha.anim("comemora", 2);
  rodada++;
  const elogio = sorteia(["Muito bem!", "Que barraca caprichada!", "Parabéns, que feira caprichada!", "Isso aí!", "Arrasou!"]);
  if (rodada % 2 === 0) {
    const f = proxima("feira", figurinhas());
    if (f && ganhaFigurinha(f.id)) { await mostraPremio(f.arte(), f.nome, `${elogio} Você ganhou a figurinha ${f.nome}!`); }
    else { fala(`${elogio} ${FATOS[(rodada / 2 - 1) % FATOS.length]}`); await espera(4200); }
  } else { fala(elogio); await espera(1600); }
  if (rodada === 6 || rodada === 12) { fala(FATOS[(rodada / 6) % FATOS.length]); await espera(5000); }
  verificaEspecial();
  joga();
}
function verificaEspecial() {
  const g = figurinhas(); const jogos = ["feira", "sons", "tempo", "pinta"];
  if (!g.includes("lontrilha") && jogos.every(j => g.some(id => id[0] === j[0] && id !== "lontrilha"))) {
    import("./figuras.js").then(({ figura }) => { const f = figura("lontrilha"); if (ganhaFigurinha("lontrilha")) mostraPremio(f.arte(), f.nome, "Você brincou em todos os jogos! Ganhou a figurinha especial da Lontrilha!"); });
  }
}
// começa
palco.innerHTML = `<div class="cartao" style="text-align:center;max-width:520px"><div style="width:180px;margin:0 auto">${CESTO}</div><h2 style="margin:.3em 0">Feira da Lontrilha</h2><p>Vamos arrumar a barraca com os alimentos das roças de Cachoeiras de Macacu?</p><button class="grande-btn" id="comecar">Vamos lá!</button></div>`;
fala("Oba! Você chegou na Feira da Lontrilha! Vamos arrumar a barraca com as coisas gostosas das roças de Cachoeiras de Macacu?");
$("#comecar").onclick = () => joga();
