// ===== MUTIRÃO MACACU · MISSÕES EM CAPÍTULOS =====
// Das mais fáceis (aprender a jogar) às mais complexas. Todas falam da relação com a natureza, do espaço
// e de Cachoeiras de Macacu. O progresso é medido pelos contadores do jogador (G.cont, G.desc, G.flags).
import { G, esc, som, dar, toast, fala, salvarEu, $, tecla } from "./estado.js";
import { ITENS } from "./itens.js";
import { progressoObra, iniciarObra } from "./obra.js";

export const CAPS = [
  { n: "Primeiros passos", intro: "Oi! Eu sou a Lontrilha. Vou te ensinar o básico: andar, usar as ferramentas, o mapa e a câmera, comer, beber e montar a sua base." },
  { n: "Minha localidade", intro: "Agora vamos conhecer o lugar onde você mora: a placa da localidade, os vizinhos e o rio mais perto." },
  { n: "Água", intro: "Tudo o que acontece na terra chega aos rios. Vamos descobrir de onde vem a água e como deixá-la limpa." },
  { n: "Solo e roça", intro: "O chão de Cachoeiras tem muitos tipos de solo. Cada planta gosta de um. Bora plantar do jeito certo?" },
  { n: "Mata e bichos", intro: "A Mata Atlântica cobre as serras do município. Vamos cuidar dela e conhecer os bichos de perto." },
  { n: "História e patrimônio", intro: "O município tem ruínas, igrejas, casarões, estação de trem e engenhos. Cada um conta uma parte da nossa história." },
  { n: "Riscos e cuidados", intro: "Cheias, queimadas, mosquitos e deslizamentos. Saber se proteger também é cuidar da comunidade." },
  { n: "Mutirão", intro: "O último capítulo é coletivo: despertar as geoesferas, equilibrar a bacia e construir junto." },
];
const n = o => Object.keys(o || {}).length;
const c = k => G.cont[k] || 0;
const f = k => G.flags[k] ? 1 : 0;
export const MISSOES = [
  // 1. primeiros passos
  { id: "andar", cap: 0, n: "Dando os primeiros passos", txt: "Ande um pouco pelo mundo (W A S D ou o controle da esquerda) e olhe em volta.", prog: () => [Math.min(30, Math.floor(c("andou"))), 30] },
  { id: "quebrar", cap: 0, n: "Quebrar blocos", txt: "Segure o clique (ou o botão Quebrar) para quebrar 5 blocos. Com a ferramenta certa é mais rápido: pá na terra, picareta na pedra.", prog: () => [Math.min(5, c("quebrou")), 5] },
  { id: "mochila", cap: 0, n: "Olhar a mochila", txt: "Abra a mochila (tecla Tab ou botão Mochila) e veja o que você ganhou do mutirão. Tudo o que você pega vai para lá; o que estiver na barra de baixo fica à mão.", prog: () => [f("abriuMochila"), 1] },
  { id: "colocar", cap: 0, n: "Colocar blocos", txt: "A terra que você cavou está na mochila: abra, escolha a terra e toque em Pôr na barra. Depois coloque 5 blocos (clique direito ou botão Usar).", prog: () => [Math.min(5, c("blocos")), 5] },
  // aprender as ferramentas e as funções do jogo, uma de cada vez
  { id: "ferramentas", cap: 0, n: "Caixa de ferramentas", txt: "Experimente as ferramentas que vieram na mochila: escolha cada uma na barra de baixo (teclas 1 a 9 ou tocando nela) e use. Pá na terra, picareta na pedra, machado no eucalipto ou no bambu, enxada no chão para fazer canteiro e o balde vazio mirando o rio.", prog: () => [f("usou_pa") + f("usou_picareta") + f("usou_machado") + f("usou_enxada") + f("encheu"), 5], premio: { moedas: 3 } },
  { id: "mapa_tut", cap: 0, n: "Onde eu estou?", txt: "Abra o mapa (tecla M ou o botão Mapa). Você é a seta amarela. Toque num lugar do mapa para marcar um destino: o caminho pelas estradas aparece em amarelo, no mapa e no minimapa.", prog: () => [f("abriuMapa") + f("marcouDestino"), 2] },
  { id: "camera_tut", cap: 0, n: "Primeira foto", txt: "Escolha a câmera (tecla C) e tire uma foto de um bicho, uma árvore ou de um lugar. Depois abra o álbum (tecla L) para ver o que já foi registrado.", prog: () => [Math.min(1, c("fotos") + f("usou_camera")) + f("abriuAlbum"), 2] },
  { id: "comer", cap: 0, n: "Hora do lanche", txt: "Na mochila, escolha uma comida (banana ou aipim) e toque em Comer. Comida enche a energia.", prog: () => [Math.min(1, n(G.cont.comeuIds)), 1] },
  { id: "fruta", cap: 0, n: "Fruta do pé", txt: "Ache uma árvore com frutas (goiabeira, bananeira, pitangueira ou jabuticabeira) e use E nela para colher.", prog: () => [Math.min(1, c("frutas")), 1], premio: { moedas: 3 } },
  { id: "base", cap: 0, n: "Monte sua base", txt: "Faça uma bancada (3 madeiras) e use E na sua cama para marcar a casa. Madeira sai do eucalipto plantado ou de árvore caída.", prog: () => [f("bancada") + f("cama"), 2] },
  // 2. minha localidade
  { id: "placa_loc", cap: 1, n: "Placa de boas-vindas", txt: "Leia a placa de entrada da sua localidade (use E nela). Ela mostra a altitude, o relevo e o solo do lugar.", alvo: x => x.minhaPlaca(), prog: () => [f("leuPlacaLoc"), 1] },
  { id: "vizinhos", cap: 1, n: "Conhecer os vizinhos", txt: "Converse com 2 moradores (use E perto deles). Eles sabem muito sobre o lugar.", alvo: x => x.npcPerto(), prog: () => [Math.min(2, n(G.cont.conversas)), 2] },
  { id: "meu_rio", cap: 1, n: "Qual é o meu rio?", txt: "Vá até o rio mais perto da sua casa. Os rios do município correm para as bacias do rio Macacu e do rio Guapiaçu (Atlas).", alvo: x => x.rioPerto(), prog: () => [Math.min(1, n(G.desc.rio)), 1] },
  { id: "onibus", cap: 1, n: "De ônibus pelo município", txt: "Use um ponto de ônibus (ao lado das placas de entrada) para viajar de graça (tarifa zero) até outra localidade que você já visitou.", prog: () => [Math.min(1, c("viagens")), 1] },
  { id: "verdinho", cap: 1, n: "Motorista do verdinho", txt: "Num ponto de ônibus (E), escolha uma linha em “Ser o motorista do verdinho”, dirija pelas estradas e pare em todos os pontos até o fim da linha.", prog: () => [Math.min(1, c("linhasMotorista")), 1] },
  { id: "explorar", cap: 1, n: "Conhecer o município", txt: "Visite 5 localidades e leia 5 placas do Atlas (as placas amarelas).", alvo: x => x.placaPerto(), prog: () => [Math.min(5, n(G.desc.loc)) + Math.min(5, n(G.desc.placa)), 10] },
  // 3. água
  { id: "balde", cap: 2, n: "Água do rio", txt: "Mire na água de um rio com o balde vazio e use para encher.", prog: () => [f("encheu"), 1] },
  { id: "ferver", cap: 2, n: "Ferver para beber", txt: "Faça uma fogueira (3 pedras e 3 galhos), chegue perto, abra Fazer e ferva a água do balde.", prog: () => [G.desc.receita.agua_limpa ? 1 : 0, 1] },
  { id: "turva", cap: 2, n: "Investigar a água", txt: "Mire na água de vários trechos de rio. Ache um trecho de água turva ou poluída e veja o porquê.", prog: () => [f("viuTurva"), 1] },
  { id: "limpeza", cap: 2, n: "Mutirão de limpeza", txt: "Com o saco de lixo, recolha 10 lixos das margens dos rios (garrafas, sacolas, pneus). Lixo no rio contamina a água e entope tudo na cheia.", alvo: x => x.lixoPerto(), prog: () => [Math.min(10, c("lixo")), 10], premio: { moedas: 8 } },
  { id: "ciliar", cap: 2, n: "Mata ciliar", txt: "Plante 3 mudas nativas a até 12 passos de um rio. A mata da beira segura a margem e protege a água.", alvo: x => x.rioPerto(), prog: () => [Math.min(3, c("mudasRio")), 3] },
  { id: "nascente", cap: 2, n: "Onde nasce o rio", txt: "Encontre uma nascente na serra. As nascentes com mata em volta dão água limpinha.", alvo: x => x.nascentePerto(), prog: () => [f("nascente"), 1] },
  { id: "recuperar", cap: 2, n: "Água que volta a ficar limpa", txt: "Num trecho de rio turvo, recolha lixo e plante mudas nativas até a água ficar limpa de novo.", prog: () => [f("recuperou"), 1], premio: { moedas: 10 } },
  { id: "nascente_placa", cap: 2, n: "Onde nasce a água", txt: "Encontre a placa verde de uma nascente de rio (marca verde no mapa) e leia. Nascente precisa de mata em volta.", alvo: x => x.nascentePlaca && x.nascentePlaca(), prog: () => [Math.min(1, n(G.desc.nasc)), 1], premio: { moedas: 4 } },
  { id: "nascente_foz", cap: 2, n: "Da nascente à foz", txt: "Leia a placa da nascente e a placa da foz do mesmo rio. Assim você descobre para onde a água dele vai.", prog: () => [Object.keys(G.desc.nasc || {}).some(k => (G.desc.foz || {})[k]) ? 1 : 0, 1], premio: { moedas: 8 } },
  { id: "tres_rios", cap: 2, n: "Os três rios principais", txt: "Leia as placas azuis das pontes do Rio Macacu, do Rio Guapiaçu e do Rio São João. Toda a água do município passa por eles.", prog: () => [["Rio Macacu", "Rio Guapiaçu", "Rio São João"].filter(r => (G.desc.ponte || {})[r]).length, 3], premio: { moedas: 12 } },
  // 4. solo e roça
  { id: "camadas", cap: 3, n: "O chão conta histórias", txt: "Cave com a pá até achar duas camadas diferentes. Use o martelo de geólogo para guardar uma amostra.", prog: () => [Math.min(1, n(G.cont.camadas) >= 2 ? 1 : 0) + Math.min(1, n(G.desc.amostra)), 2] },
  { id: "roca", cap: 3, n: "Roça de verdade", txt: "Prepare canteiros com a enxada e plante três culturas diferentes.", prog: () => [Math.min(3, n(G.cont.culturas)), 3] },
  { id: "solo_certo", cap: 3, n: "Planta certa no solo certo", txt: "Plante 3 vezes num solo que a planta prefere (a mensagem avisa). O mapa de solos está no Atlas, p. 71.", prog: () => [Math.min(3, c("soloBom")), 3] },
  { id: "colheita", cap: 3, n: "Colheita farta", txt: "Colha 15 alimentos da sua roça ou das frutíferas.", prog: () => [Math.min(15, c("colheu")), 15] },
  { id: "prato", cap: 3, n: "Prato colorido", txt: "Coma alimentos de três grupos diferentes (raiz, grão, fruta ou verdura).", prog: () => [f("prato"), 1] },
  { id: "olaria", cap: 3, n: "Barro vira tijolo", txt: "Pegue argila numa várzea, faça um forno de olaria e queime 4 tijolos.", prog: () => [G.desc.receita.b_tijolo ? 1 : 0, 1] },
  { id: "farinha", cap: 3, n: "Casa de farinha", txt: "Construa uma casa de farinha e transforme aipim em farinha, como nos engenhos do município.", prog: () => [G.desc.receita.farinha ? 1 : 0, 1] },
  // 5. mata e bichos
  { id: "fotos", cap: 4, n: "Fotógrafo da mata", txt: "Fotografe 5 bichos diferentes com a câmera. Chegue devagar para não espantar.", prog: () => [Math.min(5, n(G.desc.fauna)), 5] },
  { id: "lontra", cap: 4, n: "Sinal de rio saudável", txt: "Fotografe uma lontra. Ela só aparece em rios de água limpa.", prog: () => [G.desc.fauna.lontra ? 1 : 0, 1] },
  { id: "nativas", cap: 4, n: "Muda a muda", txt: "Plante 10 mudas nativas (compre no horto da Feira da Sede ou ache sementes no chão da mata).", prog: () => [Math.min(10, c("mudasNativas")), 10], premio: { moedas: 8 } },
  { id: "serra", cap: 4, n: "Da baixada à serra", txt: "Suba acima de 1.000 m de altitude. A mata e o clima mudam no caminho.", prog: () => [Math.min(1000, c("altMax")), 1000] },
  { id: "armadilhas", cap: 4, n: "Armadilhas desarmadas", txt: "Ache e desarme 3 armadilhas de caça na mata (use E nelas). Caçar bicho silvestre é crime.", alvo: x => x.armadilhaPerto(), prog: () => [Math.min(3, c("armadilhas")), 3], premio: { moedas: 6 } },
  { id: "denuncia", cap: 4, n: "Denúncia", txt: "Fotografe um caçador ou um desmatamento e conte para a guarda-parque Bia, na sede do Parque dos Três Picos.", alvo: x => x.npc("bia"), prog: () => [f("prova") + f("denunciou"), 2], premio: { moedas: 10 } },
  { id: "mico", cap: 4, n: "O mico-leão-dourado", txt: "Fotografe um mico-leão-dourado. Procure na mata baixa perto do Soarinho, onde há trabalho de conservação.", alvo: x => x.loc("Soarinho"), prog: () => [G.desc.fauna.mico ? 1 : 0, 1] },
  // 6. história e patrimônio
  { id: "ruinas", cap: 5, n: "Ruínas que contam história", txt: "Visite as Ruínas da Igreja de São José da Boa Morte e leia a placa (use E perto do totem laranja).", alvo: x => x.patr(/s[aã]o jos[eé] da boa morte/i), prog: () => [f("patr_ruinas"), 1] },
  { id: "estacao", cap: 5, n: "Trilhos de Papucaia", txt: "Visite a Estação Ferroviária de Papucaia. O trem já ligou o município a outras cidades.", alvo: x => x.patr(/esta[cç][aã]o ferrovi/i), prog: () => [f("patr_estacao"), 1] },
  { id: "engenho", cap: 5, n: "Farinha de engenho", txt: "Visite um engenho de farinha (Matumbo ou Faraó) e converse com a Dona Marlene.", alvo: x => x.npc("marlene"), prog: () => [f("patr_engenho") + (G.cont.conversas.marlene ? 1 : 0), 2] },
  { id: "patrimonios", cap: 5, n: "Guardião do patrimônio", txt: "Visite 6 patrimônios diferentes (os totens laranja). Natureza também é patrimônio!", alvo: x => x.patrPerto(), prog: () => [Math.min(6, n(G.desc.pat)), 6], premio: { moedas: 8 } },
  { id: "replica", cap: 5, n: "Réplica do Casarão", txt: "Construa a réplica do Casarão de Japuíba ao lado da sua casa. Os blocos que faltam aparecem transparentes. A ficha da obra (aba Missões) diz de onde vem cada material: rocha, argila, madeira e cal.", alvo: () => G.obra ? [G.obra.x + 3, G.obra.z + 2] : null, prog: () => progressoObra(), premio: { moedas: 20 } },
  { id: "causos", cap: 5, n: "Causos do povo", txt: "Ouça 3 causos: converse com o Seu Bené e encontre os encantados da tradição.", alvo: x => x.npc("bene"), prog: () => [Math.min(3, n(G.desc.causo)), 3] },
  // 7. riscos
  { id: "sirene", cap: 6, n: "Alerta salva vidas", txt: "Faça uma sirene de alerta e coloque perto de um rio. Ela avisa antes da cheia, como faz a Defesa Civil.", prog: () => [f("sirene"), 1] },
  { id: "fogo", cap: 6, n: "Brigada contra o fogo", txt: "Na estação seca, apague 3 focos de queimada com o balde de água.", prog: () => [Math.min(3, c("fogos")), 3], premio: { moedas: 6 } },
  { id: "mosquito", cap: 6, n: "Sem água parada", txt: "Elimine 5 focos de mosquito (pneus e vasos com água parada perto das casas). Use E para esvaziar.", alvo: x => x.mosquitoPerto(), prog: () => [Math.min(5, c("mosquitos")), 5], premio: { moedas: 6 } },
  { id: "casa", cap: 6, n: "Casa segura", txt: "Construa uma casa com pelo menos 20 blocos, telhado e porta, fora da área que alaga.", prog: () => [f("casaSegura"), 1] },
  { id: "tempestade", cap: 6, n: "Passar pelo temporal", txt: "Atravesse um temporal inteiro sem perder nenhuma vida. Fique longe dos rios e das encostas peladas.", prog: () => [f("passouTemporal"), 1] },
  // 8. mutirão
  { id: "esferas", cap: 7, n: "Despertar as geoesferas", txt: "Desperte 3 geoesferas cuidando do solo, da água, da mata e do fogo (veja a aba Missões).", prog: () => [Math.min(3, n(G.esferas)), 3] },
  { id: "bacia", cap: 7, n: "Bacia em equilíbrio", txt: "Deixe os índices de mata, solo e água da bacia em 70 ou mais.", prog: (x) => { const I = x.T.ind; return [[I.mata, I.solo, I.agua].filter(v => v >= 70).length, 3]; } },
  { id: "obra", cap: 7, n: "Obra do mutirão", txt: "Coloque 80 blocos no mundo e uma placa com o nome da obra.", prog: () => [Math.min(80, c("blocos")) + (f("placa") ? 20 : 0), 100] },
  { id: "mutirao", cap: 7, n: "Mutirão", txt: "Com outras pessoas no mesmo mundo online, coloquem juntos 50 blocos.", prog: () => [f("mutirao"), 1] },
];
const IDX = Object.fromEntries(MISSOES.map((m, i) => [m.id, i]));
// as missões de aprender o jogo (entraram depois) não puxam de volta quem já está nos capítulos seguintes
const TUTORIAL = new Set(["ferramentas", "mapa_tut", "camera_tut"]);
const veterano = () => Object.keys(G.missoes || {}).some(id => { const m = MISSOES[IDX[id]]; return m && m.cap >= 1; });
export const atual = () => { const v = veterano(); return MISSOES.find(m => !G.missoes[m.id] && !(v && TUTORIAL.has(m.id))) || null; };
let ultimaCap = -1, tEval = 0;
export function cumprir(id) {
  if (G.missoes[id]) return; const m = MISSOES[IDX[id]]; if (!m) return;
  G.missoes[id] = Date.now(); const pr = m.premio || {}; const moedas = pr.moedas ?? 5; G.moedas += moedas;
  for (const [k, q] of Object.entries(pr.itens || {})) if (ITENS[k]) dar(k, q, "Prêmio de missão");
  som("ok"); toast(`<b>Missão cumprida!</b> ${esc(m.n)} <span>+${moedas} moedas</span>`, 4);
  const p = atual(); if (p && p.cap !== m.cap) { const C = CAPS[p.cap]; setTimeout(() => fala("Lontrilha", `<b>Capítulo ${p.cap + 1}: ${C.n}.</b> ${C.intro}`, 9), 1500); }
  else if (p) setTimeout(() => fala("Lontrilha", `Próxima missão: <b>${esc(p.n)}</b>. ${esc(p.txt)}`, 7), 1500);
  salvarEu();
}
// avalia o progresso (uma vez por segundo) e atualiza o quadro de missão
export function avaliar(dt, ctx) {
  if ((tEval -= dt) > 0) return; tEval = 1;
  for (const m of MISSOES) { if (G.missoes[m.id]) continue; try { const [a, b] = m.prog(ctx); if (a >= b) cumprir(m.id); } catch (e) { } }
  const m = atual(); const el = $("#missao-hud"); if (!el) return;
  if (m && m.id === "replica" && !G.obra) iniciarObra(d => window.dispatchEvent(new CustomEvent("mm-carta", { detail: d })));
  if (!m) { el.innerHTML = `<b>Todas as missões cumpridas!</b><small>Continue cuidando da bacia.</small>`; return; }
  if (m.cap !== ultimaCap) { ultimaCap = m.cap; if (!G.flags["cap" + m.cap]) { G.flags["cap" + m.cap] = 1; setTimeout(() => fala("Lontrilha", `<b>Capítulo ${m.cap + 1}: ${CAPS[m.cap].n}.</b> ${CAPS[m.cap].intro}`, 9), 1200); } }
  let a = 0, b = 1; try { [a, b] = m.prog(ctx); } catch {}
  el.innerHTML = `<span class="mcap">Cap. ${m.cap + 1} · ${esc(CAPS[m.cap].n)}</span><b>${esc(m.n)}</b><small>${esc(tecla(m.txt))}</small>${b > 1 ? `<div class="pr"><i style="width:${Math.round(Math.min(1, a / b) * 100)}%"></i><span>${a.toLocaleString("pt-BR")} / ${b.toLocaleString("pt-BR")}</span></div>` : ""}`;
  G.alvoMissao = m.alvo ? (() => { try { return m.alvo(ctx); } catch { return null; } })() : null;
  if (G.alvoMissao) el.insertAdjacentHTML("beforeend", `<span class="livre alvo">★ Siga a estrela dourada no mapa e na bússola.</span>`);
  else if (!G.alvoMissao) el.insertAdjacentHTML("beforeend", `<span class="livre">Missão livre: dá para fazer em qualquer lugar (sem estrela no mapa).</span>`);
}
// estrelinha no mapa e na bússola também para as missões que acontecem perto de casa, do rio ou da serra
const ALVO_EXTRA = {
  base: x => x.casa(), onibus: x => x.pontoOnibus(), verdinho: x => x.pontoOnibus(), balde: x => x.rioPerto(), ferver: x => x.rioPerto(), turva: x => x.rioPerto(),
  recuperar: x => x.rioPerto(), olaria: x => x.rioPerto(), lontra: x => x.rioPerto(), sirene: x => x.rioPerto(),
  camadas: x => x.roca(), roca: x => x.roca(), solo_certo: x => x.roca(), colheita: x => x.roca(), fruta: x => x.casa(),
  farinha: x => x.casa(), casa: x => x.casa(), nativas: x => x.feiraPerto(), serra: x => x.nascentePerto(), fotos: x => x.mataPerto ? x.mataPerto() : null,
};
for (const m of MISSOES) if (!m.alvo && ALVO_EXTRA[m.id]) m.alvo = ALVO_EXTRA[m.id];
export function progresso(m, ctx) { try { return m.prog(ctx); } catch { return [0, 1]; } }
