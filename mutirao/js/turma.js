// ===== MUTIRÃO MACACU · MISSÕES DA TURMA =====
// Metas coletivas do mutirão online: cada jogador publica a própria contribuição em
// mm/salas/<COD>/turma/<jogador> (só ele escreve ali) e o jogo soma a turma toda.
// Contadores somam (lixo, mudas, colheita...); listas juntam sem repetir (espécies fotografadas,
// patrimônios, localidades, culturas plantadas). No mundo solo, as mesmas metas valem para quem joga sozinho,
// com metas menores.
import { G, $, esc, aviso, som, fala } from "./estado.js";

const n = o => Object.keys(o || {}).length;
// minha contribuição (no mundo atual)
function minha() {
  const c = G.cont || {}, d = G.desc || {};
  return {
    lixo: c.lixo || 0, mudasRio: c.mudasRio || 0, mudas: c.mudasNativas || 0, mosquitos: c.mosquitos || 0, armadilhas: c.armadilhas || 0,
    colheu: c.colheu || 0, vendas: c.vendas || 0, fogos: c.fogos || 0, blocos: c.blocos || 0, soloBom: c.soloBom || 0, amostras: n(c.camadas),
    fauna: Object.keys(d.fauna || {}).slice(0, 60), pat: Object.keys(d.pat || {}).slice(0, 120), loc: Object.keys(d.loc || {}).slice(0, 80),
    culturas: Object.keys(c.culturas || {}).slice(0, 30), transporte: n(c.transp), causos: Object.keys(d.causo || {}).slice(0, 20),
  };
}
// metas: soma = contadores somados; uniao = itens diferentes de toda a turma
export const MISSOES_TURMA = [
  { id: "rio_limpo", n: "Rio limpo", tema: "Educação ambiental", campo: "lixo", tipo: "soma", meta: 30, txt: "Recolham juntos 30 lixos das margens dos rios. Lixo no rio contamina a água, entope bueiros e piora as cheias." },
  { id: "mata_ciliar", n: "Mata ciliar da turma", tema: "Educação ambiental", campo: "mudasRio", tipo: "soma", meta: 25, txt: "Plantem 25 mudas nativas na beira dos rios. A mata ciliar segura a margem, filtra a água e dá sombra para os peixes." },
  { id: "dengue", n: "Comunidade sem dengue", tema: "Saúde e ambiente", campo: "mosquitos", tipo: "soma", meta: 15, txt: "Eliminem 15 focos de água parada (pneus e vasos) perto das casas. É assim que se combate o mosquito da dengue." },
  { id: "fauna_livre", n: "Fauna livre", tema: "Educação ambiental", campo: "armadilhas", tipo: "soma", meta: 8, txt: "Desarmem 8 armadilhas e soltem os passarinhos das gaiolas. Caçar e prender bicho silvestre é crime." },
  { id: "biodiversidade", n: "Inventário da biodiversidade", tema: "Ciências", campo: "fauna", tipo: "uniao", meta: 15, txt: "Fotografem juntos 15 espécies diferentes de bichos. Cada foto nova entra no inventário da turma, como fazem os pesquisadores." },
  { id: "reflorestar", n: "Reflorestar a encosta", tema: "Educação ambiental", campo: "mudas", tipo: "soma", meta: 40, txt: "Plantem 40 mudas nativas onde a terra está pelada. A mata protege o solo da erosão e as nascentes." },
  { id: "diversidade_roca", n: "Roça diversa", tema: "Agroecologia", campo: "culturas", tipo: "uniao", meta: 6, txt: "Plantem 6 culturas diferentes entre todos. Roça com muitas culturas tem menos pragas e o solo fica mais forte (agroecologia)." },
  { id: "solo_certo", n: "Cada planta no seu solo", tema: "Agroecologia", campo: "soloBom", tipo: "soma", meta: 20, txt: "Plantem 20 vezes no solo que a planta prefere (a mensagem avisa). Conhecer o solo é o começo da agroecologia (Atlas p. 71)." },
  { id: "colheita", n: "Colheita do mutirão", tema: "Agroecologia", campo: "colheu", tipo: "soma", meta: 60, txt: "Colham juntos 60 alimentos da roça e das frutíferas. Comida de verdade, plantada sem veneno, perto de casa." },
  { id: "feira", n: "Feira da agricultura familiar", tema: "Agroecologia", campo: "vendas", tipo: "soma", meta: 30, txt: "Vendam 30 produtos na feira: alimentos, farinha, goiabada e o lixo reciclável. A feira gira a renda da agricultura familiar do município." },
  { id: "brigada", n: "Brigada contra o fogo", tema: "Educação ambiental", campo: "fogos", tipo: "soma", meta: 8, txt: "Apaguem 8 focos de queimada com o balde de água. Na estação seca, o fogo se espalha rápido pelo pasto." },
  { id: "geologos", n: "Geólogos do Macacu", tema: "Geografia", campo: "amostras", tipo: "soma", meta: 12, txt: "Coletem 12 amostras de camadas do solo e das rochas com o martelo de geólogo. O chão conta a história de milhões de anos (Atlas p. 54)." },
  { id: "patrimonio", n: "Guardiões do patrimônio", tema: "História", campo: "pat", tipo: "uniao", meta: 12, txt: "Visitem juntos 12 patrimônios diferentes do município (os totens laranja). Natureza também é patrimônio!" },
  { id: "municipio", n: "Conhecer o município", tema: "Geografia", campo: "loc", tipo: "uniao", meta: 25, txt: "Visitem juntos 25 localidades diferentes, da baixada à serra. Cada um pode ir para um lado e somar no mapa da turma." },
  { id: "causos", n: "Roda de causos", tema: "Cultura popular", campo: "causos", tipo: "uniao", meta: 5, txt: "Encontrem juntos 5 encantados diferentes e ouçam os causos do Seu Bené. Os causos são parte da cultura do povo do município." },
  { id: "transporte", n: "Transporte é direito", tema: "Cidadania e Geografia", campo: "transporte", tipo: "soma", meta: 24, txt: "Acertem juntos 24 perguntas na conversa com quem espera o verdinho nos pontos de ônibus. Desde 2015 a Constituição diz que transporte é direito social, como educação e saúde; a tarifa zero deixa todo mundo circular pelo município." },
  { id: "construcao", n: "Mutirão de construção", tema: "Trabalho coletivo", campo: "blocos", tipo: "soma", meta: 400, txt: "Coloquem juntos 400 blocos no mundo: casas, pontes, cercas, a réplica do Casarão. Mutirão é isso: todo mundo junto." },
];
const SOLO = 0.35;   // sozinho, as metas ficam menores
const online = () => !!(G.rede && G.cod && G.cod !== "SOLO");   // mundo com código (online ou mutirão local de teste)
let contrib = {}, ultimoEnvio = "", tEnvio = 0, prontas = null;
export function ligarTurma(r) {
  if (!r) return;
  r.filhos(G.base + "/turma", (k, v) => { if (v) contrib[k] = v; else delete contrib[k]; });
}
export function metaDe(m) { return online() ? m.meta : Math.max(2, Math.round(m.meta * SOLO)); }
export function progressoTurma(m) {
  const todos = online() ? { ...contrib, [G.rede.k]: minha() } : { eu: minha() };
  if (m.tipo === "soma") return Object.values(todos).reduce((s, c) => s + (+c[m.campo] || 0), 0);
  const u = new Set(); for (const c of Object.values(todos)) for (const x of c[m.campo] || []) u.add(x); return u.size;
}
export const quantosNaTurma = () => online() ? Math.max(1, Object.keys({ ...contrib, [G.rede.k]: 1 }).length) : 1;
// publicar a minha parte (a cada 8 s, se mudou) e avisar quando a turma cumpre uma meta
export function passoTurma(dt) {
  if (!G.jogando) return;
  if ((tEnvio -= dt) > 0) return; tEnvio = 8;
  if (online()) { const m = minha(), s = JSON.stringify(m); if (s !== ultimoEnvio) { ultimoEnvio = s; G.rede.set(`${G.base}/turma/${G.rede.k}`, m).catch(() => {}); } }
  G.flags = G.flags || {}; if (!prontas) prontas = new Set(MISSOES_TURMA.filter(m => G.flags["turma_" + m.id]).map(m => m.id));
  for (const m of MISSOES_TURMA) if (!prontas.has(m.id) && progressoTurma(m) >= metaDe(m)) {
    prontas.add(m.id); G.flags["turma_" + m.id] = 1; G.moedas += online() ? 10 : 5; som("ok");
    fala("Lontrilha", `<b>${online() ? "A turma" : "Você"} cumpriu: ${esc(m.n)}!</b> ${online() ? "Mutirão é isso: cada um fez a sua parte." : ""} (+${online() ? 10 : 5} moedas)`, 7);
  }
}
export function htmlTurma() {
  const on = online(), feitas = MISSOES_TURMA.filter(m => progressoTurma(m) >= metaDe(m)).length;
  return `<div class="turma"><p class="sub">${on ? `Metas de toda a turma neste servidor (${quantosNaTurma()} ${quantosNaTurma() > 1 ? "jogadores" : "jogador"}). Tudo o que cada um faz soma para todos.` : "Num servidor do mutirão online, estas metas são da turma toda e cada um soma a sua parte. Jogando sozinho, as metas são menores."} <b>${feitas}/${MISSOES_TURMA.length}</b> cumpridas.</p>
  ${MISSOES_TURMA.map(m => { const a = progressoTurma(m), b = metaDe(m), ok = a >= b; return `<div class="missao turma-m ${ok ? "feita" : ""}"><span class="tema">${esc(m.tema)}</span><b>${ok ? "✓ " : ""}${esc(m.n)}</b>${esc(m.txt)}<div class="pr"><i style="width:${Math.round(Math.min(1, a / b) * 100)}%"></i><span>${Math.min(a, b).toLocaleString("pt-BR")} / ${b.toLocaleString("pt-BR")}</span></div></div>`; }).join("")}</div>`;
}
