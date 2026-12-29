// ===== MUTIRÃO MACACU · MORADORES, PLACAS DE ENTRADA E PONTOS DE ÔNIBUS =====
// Os moradores são personagens fictícios. O que eles contam vem do Atlas Macacu e de fontes oficiais.
import { M, S, NOMES, altitude, rel, solo, bacia, hash, latlon, localidadeMaisProxima, rioAqui, rioMaisProximo, classe, pontesPerto } from "./mapa.js";
import { THREE, R, chao, idEm } from "./motor.js";
import { ID } from "./blocos.js";
import { lugarLivre } from "./monumentos.js";
import { CAUSOS } from "./itens.js";
import { G, $, esc, aviso, fala, som, dar, tem, salvarEu } from "./estado.js";
import { montarAvatar, animarAvatar } from "./avatar.js";
import { htmlLinhas, linhasDe, comecarDirigir, modeloVerdinho, pontoRodoviaDe, conversaNoPonto, acertosTransporte, PERGUNTAS_TRANSPORTE } from "./onibus.js?v=2";

const P = (pele, cabelo, corCabelo, camisa, baixo, corBaixo, chapeu = "nenhum", corChapeu = "#e04b3c") => ({ pele, cabelo, corCabelo, camisa, baixo, corBaixo, chapeu, corChapeu });
export const NPCS = [
  { id: "cida", nome: "Dona Cida", papel: "agricultora", loc: "Papucaia", av: P("#8d5a36", "coque", "#7a7a7a", "#e84f8a", "saia", "#2e4a7a", "palha"),
    falas: ["Aqui em Papucaia a gente planta muita goiaba. Cachoeiras é o maior produtor de goiaba de mesa do estado!", "Feijão é amigo do solo: as raízes guardam nitrogênio. Depois dele, o milho cresce bonito.", "Não deixe a terra pelada. Chuva forte leva o solo embora e suja o rio."],
    presente: { itens: { muda_goiaba: 2, s_feijao: 4 }, txt: "Leve essas mudas e sementes para a sua roça!" } },
  { id: "rafa", nome: "Rafa", papel: "agente da Defesa Civil", loc: "Sede", dx: 6, av: P("#d29a6c", "curto", "#1d1510", "#f08a2a", "calca", "#2e4a7a", "bone", "#f08a2a"),
    falas: ["No verão chove muito. Na serra a água desce rápido, e na baixada os rios transbordam para as várzeas.", "Sirene de alerta perto do rio salva vidas: quando tocar, saia da beira do rio.", "Em temporal, fique longe das encostas sem mata: a terra pode deslizar."],
    presente: { itens: { curativo: 2 }, txt: "Um kit de curativo sempre ajuda num tombo." } },
  { id: "rosa", nome: "Dona Rosa", papel: "agente de saúde (posto de saúde)", loc: "Sede", dx: -7, dz: 4, av: P("#6b4128", "trancas", "#1d1510", "#f4f1ea", "calca", "#14a3a3"), posto: true,
    falas: ["Água parada em pneu e vaso vira criadouro de mosquito. Toda semana, esvazie!", "Beba água filtrada ou fervida. Água turva do rio pode dar dor de barriga.", "Picada de cobra é caso de posto ou hospital: o soro só é aplicado aqui. Nada de torniquete!"] },
  { id: "bia", nome: "Bia", papel: "guarda-parque", patr: /sede do parque/i, av: P("#b5764a", "rabo", "#3b2414", "#3f9a54", "calca", "#6b4a2f", "bone", "#3f9a54"),
    falas: ["O Parque Estadual dos Três Picos protege as nascentes e a mata da serra.", "Caçar bicho silvestre e desmatar sem licença são crimes ambientais. Se vir, fotografe de longe e me conte.", "Nas trilhas, use perneira e olhe onde pisa: a jararaca se esconde nas folhas."],
    presente: { itens: { perneira: 1 }, txt: "Tome uma perneira. Nas trilhas ela protege das picadas." } },
  { id: "leo", nome: "Léo", papel: "monitor ambiental da reserva", patr: /regua/i, av: P("#e8b896", "cacheado", "#6b4423", "#2f7fc4", "bermuda", "#3b3b44", "palha"),
    falas: ["A anta e a jacutinga tinham sumido do estado e voltaram, reintroduzidas aqui na REGUA.", "A anta espalha sementes pela floresta: é a jardineira da mata.", "Observe os bichos de longe, com calma. Assim eles não fogem."],
    presente: { itens: { binoculo: 1 }, txt: "Com este binóculo você vê os bichos de longe, sem assustar." } },
  { id: "nina", nome: "Nina", papel: "pesquisadora de primatas", loc: "Soarinho", av: P("#f6d7c3", "longo", "#a8743f", "#8e4fb8", "calca", "#2f6a4a", "bone", "#2b2f36"),
    falas: ["O mico-leão-dourado só existe na Mata Atlântica do Rio de Janeiro. Aqui no Soarinho há trabalho de conservação.", "Os micos precisam de corredores de mata para passar de um fragmento a outro.", "O sagui não é daqui: foi trazido de outras regiões e disputa comida com os micos."] },
  { id: "ze", nome: "Seu Zé", papel: "mateiro", loc: "Boca do Mato", av: P("#8d5a36", "raspado", "#7a7a7a", "#f4f1ea", "calca", "#6b4a2f", "palha"),
    falas: ["A Cachoeira Sete Quedas desce pelas rochas mais antigas do município.", "Na mata, ande devagar e olhe o chão. Se vir uma jararaca, dê a volta.", "Fruta do mato a gente colhe sem quebrar o galho: pitanga, jabuticaba, goiaba."] },
  { id: "marlene", nome: "Dona Marlene", papel: "do engenho de farinha", patr: /engenho de farinha do fara/i, av: P("#b5764a", "coque", "#1d1510", "#f0c23b", "saia", "#7a2f3f", "lenco", "#e04b3c"),
    falas: ["No engenho a gente rala, prensa e torra o aipim até virar farinha.", "Feijão com farinha sustenta o dia de trabalho na roça!", "Os engenhos de farinha são patrimônio do município."],
    presente: { itens: { farinha: 2 }, txt: "Leve um pouco da nossa farinha!" } },
  { id: "bene", nome: "Seu Bené", papel: "contador de causos", loc: "São José da Boa Morte", av: P("#4a2c1b", "raspado", "#f4f1ea", "#2f7fc4", "calca", "#3b3b44", "palha"), causos: true,
    falas: ["Senta aqui que eu vou contar um causo..."] },
  { id: "lucia", nome: "Professora Lúcia", papel: "professora de Geografia", loc: "Japuíba", av: P("#d29a6c", "black", "#1d1510", "#e8562f", "saia", "#2e4a7a"),
    falas: ["O relevo do município vai das planícies da baixada aos picos da serra, com mais de 2.000 m.", "Cada solo tem uma cor e uma textura. O mapa de solos está na página 71 do Atlas.", "Leia as placas amarelas do Atlas: cada uma explica um pedaço do município."],
    presente: { itens: { saco_lixo: 2 }, txt: "Para o mutirão de limpeza dos rios!" } },
  { id: "tiao", nome: "Seu Tião", papel: "oleiro", loc: "Areal", av: P("#6b4128", "curto", "#7a7a7a", "#a8743f", "bermuda", "#3b3b44", "bone", "#2f7fc4"),
    falas: ["O barro bom fica nas várzeas, onde o solo é encharcado.", "No forno de olaria o barro vira tijolo e telha.", "Filtro de barro deixa a água limpinha para beber."] },
  // Homenagem: os irmãos Brayan e Raphael deram ideias para o Mutirão Macacu. Moram no bairro Veneza, em Papucaia,
  // com a irmã caçula, Marillya Clara.
  { id: "brayan", nome: "Brayan", papel: "bairro Veneza · Papucaia", loc: "Papucaia", dx: 13, dz: -12, homenagem: true,
    av: { ...P("#f0c8a8", "curto", "#5a3a22", "#2f9a5a", "calca", "#2b2f36"), oculos: true, corOculos: "#c8ccd4" },
    falas: ["Oi! Eu sou o Brayan, moro aqui no bairro Veneza, em Papucaia. Eu e meu irmão Raphael demos ideias para este jogo! Legal você ter vindo até aqui.", "Sabia que algumas coisas que você está vendo no Mutirão Macacu foram ideias nossas? A gente adora pensar em jogos!", "Já conheceu o meu irmão Raphael e a nossa irmãzinha, a Marillya Clara? Eles estão aqui pertinho."],
    presente: { itens: { pitanga: 4 }, txt: "Brayan: “Toma umas pitangas que eu colhi. Valeu por jogar o nosso jogo!”" } },
  { id: "raphael", nome: "Raphael", papel: "bairro Veneza · Papucaia", loc: "Papucaia", dx: 21, dz: -12, homenagem: true,
    av: { ...P("#f2cfb2", "curto", "#3b2618", "#9fd8d0", "calca", "#3b3b44"), listras: "#6f8a96" },
    falas: ["E aí! Eu sou o Raphael, irmão do Brayan. A gente ajudou com ideias para o Mutirão Macacu, e agora a gente mora dentro do jogo!", "Uma dica: explore tudo, converse com todo mundo e cuide dos rios. Quanto mais você descobre, mais o jogo fica divertido.", "Ajudar a criar um jogo sobre a nossa cidade é muito maneiro. Quem sabe você também não manda uma ideia?"],
    presente: { itens: { jabuticaba: 5 }, txt: "Raphael: “Leva essas jabuticabas pra viagem!”" } },
  { id: "marillya", nome: "Marillya Clara", papel: "a caçula · bairro Veneza", loc: "Papucaia", dx: 17.5, dz: -8, homenagem: true,
    av: { ...P("#f4d2b8", "trancas", "#6b4423", "#f08ac8", "saia", "#e84f8a"), escala: 0.66 },
    falas: ["Oi! Eu sou a Marillya Clara e tenho 4 anos! Meus irmãos, o Brayan e o Raphael, ajudaram a fazer este jogo!", "Você viu as borboletas e os passarinhos? Eu gosto muito das flores!", "Brinca comigo? Vamos contar as nuvens: uma, duas, três... muitas!"] },
];
const DICAS = [
  "Já leu as placas amarelas do Atlas? Elas contam a história de cada lugar.", "Plante mudas nativas na beira do rio: a mata ciliar protege a água.", "À noite, leve uma tocha. No escuro dá medo e o ânimo cai.",
  "A feira compra o que você colhe e o lixo reciclável que recolher.", "Os pontos de ônibus levam você para as localidades que já visitou.", "Quanto mais alto, mais frio. Na serra, leve comida e água.",
  "Na estação seca aparecem queimadas. Leve um balde de água!", "Lontra no rio é sinal de água limpa.", "Comer raiz, grão, fruta e verdura no mesmo dia deixa você mais animado.",
];
const MORADORES = ["Dona Lurdes", "Seu Antônio", "Carla", "Juninho", "Dona Fátima", "Seu Jorge", "Bruna", "Seu Valdir", "Dona Neide", "Mateus", "Tainá", "Seu Moacir"];
function posDe(n) {
  if (n.pos) return n.pos;
  if (n.loc) { const l = M.D.locs.find(q => q.n === n.loc); if (l) return (n.pos = [l.x * S + (n.dx || 5), l.y * S + (n.dz || 5)]); }
  if (n.patr) { const p = M.pat.find(q => n.patr.test(q.nome)); if (p) return (n.pos = [p.x + 5, p.z + 3]); }
  return (n.pos = null);
}
export const posNpc = id => { const n = NPCS.find(q => q.id === id); return n ? posDe(n) : null; };
// ---------------- placas de entrada e pontos de ônibus ----------------
function textoPlaca(txt, sub) {
  const c = document.createElement("canvas"); c.width = 256; c.height = 128; const x = c.getContext("2d");
  x.fillStyle = "#2f6b3a"; x.fillRect(0, 0, 256, 128); x.fillStyle = "#f4f1ea"; x.fillRect(6, 6, 244, 116); x.fillStyle = "#2f6b3a"; x.fillRect(10, 10, 236, 108);
  x.fillStyle = "#fff"; x.textAlign = "center"; x.font = "bold 18px Nunito, sans-serif"; x.fillText("Bem-vindo a", 128, 36);
  let f = 40; x.font = `bold ${f}px Nunito, sans-serif`; while (x.measureText(txt).width > 226 && f > 16) { f -= 2; x.font = `bold ${f}px Nunito, sans-serif`; } x.fillText(txt, 128, 80);
  x.font = "bold 15px Nunito, sans-serif"; x.fillStyle = "#cfe8cf"; x.fillText(sub, 128, 108);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; return t;
}
const lam = c => new THREE.MeshLambertMaterial({ color: c });
function caixa(w, h, d, mat, x, y, z) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); return m; }
function modeloPlacaLoc(nome) {
  const g = new THREE.Group(), m = Math.round(altitude(posLoc(nome)[0], posLoc(nome)[1]));
  g.add(caixa(0.18, 2.2, 0.18, lam(0x6e4425), -1.1, 1.1, 0), caixa(0.18, 2.2, 0.18, lam(0x6e4425), 1.1, 1.1, 0));
  const tex = textoPlaca(nome, `${m.toLocaleString("pt-BR")} m de altitude`), mt = new THREE.MeshLambertMaterial({ map: tex });
  const tab = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.3, 0.12), [lam(0x2f6b3a), lam(0x2f6b3a), lam(0x2f6b3a), lam(0x2f6b3a), mt, mt]); tab.position.y = 1.85; g.add(tab); return g;
}
function modeloOnibus() {
  const g = new THREE.Group(); g.add(caixa(0.12, 2.3, 0.12, lam(0x9aa3ab), -1.2, 1.15, -0.5), caixa(0.12, 2.3, 0.12, lam(0x9aa3ab), 1.2, 1.15, -0.5), caixa(2.8, 0.12, 1.5, lam(0x2f7fc4), 0, 2.35, 0), caixa(2.6, 1.8, 0.08, lam(0xbfe3f2), 0, 1.2, -0.7), caixa(2, 0.12, 0.5, lam(0xb07a43), 0, 0.5, -0.4));
  const pl = caixa(0.6, 0.6, 0.06, lam(0xf0c23b), 1.6, 2, 0); g.add(pl, caixa(0.08, 2, 0.08, lam(0x9aa3ab), 1.6, 1, 0)); return g;
}
// placas azuis dos rios: nas pontes ("Rio Macacu"), nas nascentes e nas fozes dos afluentes com nome
function texRio(tit, sub, cor = "#1f5fae") {
  const c = document.createElement("canvas"); c.width = 256; c.height = 128; const x = c.getContext("2d");
  x.fillStyle = cor; x.fillRect(0, 0, 256, 128); x.strokeStyle = "#fff"; x.lineWidth = 5; x.strokeRect(8, 8, 240, 112);
  x.fillStyle = "#fff"; x.textAlign = "center"; let f = 34; x.font = `bold ${f}px Nunito, sans-serif`; while (x.measureText(tit).width > 224 && f > 14) { f -= 2; x.font = `bold ${f}px Nunito, sans-serif`; } x.fillText(tit, 128, sub ? 62 : 76);
  if (sub) { let g = 17; x.font = `bold ${g}px Nunito, sans-serif`; while (x.measureText(sub).width > 226 && g > 10) { g--; x.font = `bold ${g}px Nunito, sans-serif`; } x.fillStyle = "#d6e8ff"; x.fillText(sub, 128, 96); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; return t;
}
function modeloPlacaRio(tit, sub, cor) { const g = new THREE.Group(); g.add(caixa(0.14, 2, 0.14, lam(0x9aa3ab), 0, 1, 0)); const mt = new THREE.MeshLambertMaterial({ map: texRio(tit, sub, cor) });
  const tab = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.1, 0.1), [lam(0x1f5fae), lam(0x1f5fae), lam(0x1f5fae), lam(0x1f5fae), mt, mt]); tab.position.y = 2.2; g.add(tab); return g; }
const AFL = () => M.D.afluentes;
// pontos de ônibus (um por localidade, na beira da estrada): para o mapa, o minimapa e as missões do verdinho
let _pontos = null;
export function pontosOnibus() {
  if (_pontos) return _pontos;
  _pontos = M.D.locs.map(l => { const pr = pontoRodoviaDe(l.n); if (pr) return { loc: l.n, x: pr.abrigo[0], z: pr.abrigo[1] }; const [x, z] = posLoc(l.n); return { loc: l.n, x: x + 4, z }; });
  return _pontos;
}
export function pontoOnibusPerto(px = G.eu.x, pz = G.eu.z) { let m = null, d = 1e18; for (const p of pontosOnibus()) { const q = (p.x - px) ** 2 + (p.z - pz) ** 2; if (q < d) { d = q; m = p; } } return m ? [m.x, m.z] : null; }
export const posLoc = n => { const l = M.D.locs.find(q => q.n === n); if (!l) return [0, 0]; let x = l.x * S + 2.5, z = l.y * S - 4; for (let k = 0; k < 8 && classe(x, z) === 5; k++) { x += 3; } return [x, z]; };
// ---------------- presença no mundo ----------------
const vivos = new Map(); let tAtual = 0;
function moradoresDe(loc) { const l = M.D.locs.find(q => q.n === loc); if (!l) return []; const k = hash(l.x | 0, l.y | 0), n = 1 + (k < 0.5 ? 1 : 0); const out = [];
  for (let i = 0; i < n; i++) { const h = hash(i * 17 + (l.x | 0), (l.y | 0) + i * 5), r = a => a[Math.floor(hash(i * 3 + a.length, h * 1000) * a.length)];
    out.push({ id: "m_" + loc + i, nome: MORADORES[Math.floor(h * MORADORES.length)], papel: "morador(a) de " + loc, pos: [l.x * S - 6 + i * 4, l.y * S + 7 - i * 3], av: P(r(["#f6d7c3", "#e8b896", "#d29a6c", "#b5764a", "#8d5a36", "#6b4128"]), r(["curto", "cacheado", "black", "longo", "trancas", "coque"]), r(["#1d1510", "#3b2414", "#6b4423", "#7a7a7a"]), r(["#e8562f", "#2f7fc4", "#3f9a54", "#f0c23b", "#8e4fb8", "#14a3a3"]), r(["calca", "bermuda", "saia"]), r(["#2e4a7a", "#3b3b44", "#6b4a2f"]), r(["nenhum", "bone", "palha"])), dica: DICAS[Math.floor(h * DICAS.length)], morador: true }); }
  return out; }
function placaNome(txt, sub) { const c = document.createElement("canvas"); c.width = 256; c.height = 64; const x = c.getContext("2d"); x.font = "bold 24px Nunito, sans-serif"; const w = Math.min(250, Math.max(x.measureText(txt).width, sub ? x.measureText(sub).width * 0.7 : 0) + 24); x.fillStyle = "rgba(29,42,34,.78)"; x.beginPath(); x.roundRect((256 - w) / 2, 2, w, 58, 16); x.fill(); x.fillStyle = "#fff"; x.textAlign = "center"; x.fillText(txt, 128, 28); if (sub) { x.font = "bold 15px Nunito, sans-serif"; x.fillStyle = "#f0c23b"; x.fillText(sub, 128, 50); }
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false, transparent: true })); s.scale.set(1.9, 0.48, 1); s.position.y = 2.35; s.renderOrder = 10; return s; }
function atualizar() {
  const px = G.eu.x, pz = G.eu.z, quero = new Set();
  const usar = (k, X, Z, fab, extra) => { if ((X - px) ** 2 + (Z - pz) ** 2 > 110 * 110) return; quero.add(k); if (!vivos.has(k)) { if (!extra || extra.tipo !== "npc" || !extra.n.rota) [X, Z] = lugarLivre(X, Z); const o = fab(); o.position.set(X, chao(X, Z), Z); R.cena.add(o); vivos.set(k, { o, X, Z, x: X, z: Z, dir: hash(X | 0, Z | 0) * 6, t: 0, ...extra }); } };
  for (const l of M.D.locs) { const [x, z] = posLoc(l.n); usar("pl_" + l.n, x, z, () => modeloPlacaLoc(l.n), { tipo: "placaLoc", loc: l.n }); const pr = pontoRodoviaDe(l.n); if (pr) { if (Math.hypot(pr.abrigo[0] - G.eu.x, pr.abrigo[1] - G.eu.z) < 160) usar("onr_" + l.n, pr.abrigo[0], pr.abrigo[1], modeloOnibus, { tipo: "onibus", loc: l.n }); } else usar("on_" + l.n, x + 4, z, modeloOnibus, { tipo: "onibus", loc: l.n });   // um ponto só por localidade: na beira da estrada
    if ((l.x * S - px) ** 2 + (l.y * S - pz) ** 2 < 110 * 110) for (const m of moradoresDe(l.n)) usar(m.id, m.pos[0], m.pos[1], () => { const g = montarAvatar(m.av); g.add(placaNome(m.nome)); return g; }, { tipo: "npc", n: m }); }
  // nascentes e fozes dos afluentes com nome
  AFL().forEach((a, i) => {
    for (const [ponta, p] of [["nasc", a.nasc], ["foz", a.foz]]) { if (!p) continue; let X = p[0] * S + 3, Z = p[1] * S + 3; for (let k = 0; k < 6 && classe(X, Z) === 5; k++) X += 2;
      usar(`rio_${ponta}_${i}`, X, Z, () => modeloPlacaRio(ponta === "nasc" ? "Nascente" : "Foz", a.nome, ponta === "nasc" ? "#2b8a5a" : "#1f5fae"), { tipo: "placaRio", ponta, i }); } });
  // pontes dos rios com nome
  for (const p of pontesPerto(px, pz, 110)) { const X = p.x + p.nx * 4.5, Z = p.z + p.nz * 4.5; usar(`ponte_${Math.round(p.x)}_${Math.round(p.z)}`, X, Z, () => modeloPlacaRio(p.rio.nome, p.rio.tipo === "principal" ? "rio principal" : "afluente · deságua no " + (p.rio.info?.desagua || "")), { tipo: "placaRio", ponta: "ponte", rio: p.rio }); }
  for (const n of NPCS) { const p = posDe(n); if (!p) continue; usar(n.id, p[0], p[1], () => { const g = montarAvatar(n.av); g.add(placaNome(n.nome, n.papel)); return g; }, { tipo: "npc", n }); }
  for (const [k, v] of vivos) if (!quero.has(k)) { R.cena.remove(v.o); vivos.delete(k); }
}
export function passoNpcs(dt, t) {
  if ((tAtual -= dt) < 0) { tAtual = 2; atualizar(); }
  for (const v of vivos.values()) { if (v.tipo !== "npc") { v.o.position.y = chao(v.X, v.Z); continue; }
    const d = Math.hypot(v.x - G.eu.x, v.z - G.eu.z);
    if (d < 4) { const a = Math.atan2(G.eu.x - v.x, G.eu.z - v.z); v.o.rotation.y += (a - v.o.rotation.y + Math.PI * 3) % (Math.PI * 2) - Math.PI > 0 ? 0.05 : -0.05; v.o.rotation.y = a; animarAvatar(v.o, t, 0, 0, false); }
    else { // passeio calculado pelo relógio do mundo: o morador está no mesmo lugar para todos do mutirão
      const tw = (G.rede ? G.rede.agora() : Date.now()) / 1000, sem = v.sem ?? (v.sem = hash(Math.round(v.X * 7), Math.round(v.Z * 3)));
      const pos = tt => { const a = tt * 0.045 + sem * 6.28, p = Math.floor(a / 1.4), f = a / 1.4 - p, e = f < 0.5 ? 0 : (f - 0.5) / 0.5, s = p + e * e * (3 - 2 * e); return [v.X + 4.5 * Math.sin(s * 1.3 + sem * 9), v.Z + 4.5 * Math.cos(s * 0.8 + sem * 4)]; };
      const [nx, nz] = pos(tw), [ox, oz] = pos(tw - 0.3), vel = Math.hypot(nx - ox, nz - oz) / 0.3;
      if (classe(nx, nz) !== 5) { if (Math.hypot(nx - v.x, nz - v.z) > 0.005) v.dir = Math.atan2(nx - v.x, nz - v.z); v.x = nx; v.z = nz; }
      v.o.rotation.y = v.dir || 0; animarAvatar(v.o, t, vel, 0, false); }
    v.o.position.set(v.x, chao(v.x, v.z), v.z); }
}
const rotNPC = v => v.tipo === "npc" ? `E: conversar com ${v.n.nome}` : v.tipo === "placaLoc" ? `E: ler a placa de ${v.loc}` : v.tipo === "onibus" ? "E: ponto de ônibus (viajar ou dirigir o verdinho)" : v.tipo === "placaRio" ? "E: ler a placa do rio" : "";
// todos os que estão ao alcance (para escolher o que a pessoa está olhando)
export function todosPerto() { const l = []; for (const v of vivos.values()) { const txt = rotNPC(v); if (!txt) continue; const d = Math.hypot(v.x - G.eu.x, v.z - G.eu.z); if (d < 3) l.push({ fonte: "npc", tipo: v.tipo, o: v, txt, X: v.x, Z: v.z, d }); } return l; }
export function perto() {
  let best = null, bd = 9;
  for (const v of vivos.values()) { const d = (v.x - G.eu.x) ** 2 + (v.z - G.eu.z) ** 2; if (d < bd) { bd = d; best = v; } }
  if (!best) return null;
  if (best.tipo === "npc") return { tipo: "npc", o: best, txt: `E: conversar com ${best.n.nome}` };
  if (best.tipo === "placaLoc") return { tipo: "placaLoc", o: best, txt: `E: ler a placa de ${best.loc}` };
  if (best.tipo === "onibus") return { tipo: "onibus", o: best, txt: "E: ponto de ônibus (viajar ou dirigir o verdinho)" };
  if (best.tipo === "placaRio") return { tipo: "placaRio", o: best, txt: "E: ler a placa do rio" };
  return null;
}
export const npcMaisPerto = () => { let b = null, bd = 1e18; for (const v of vivos.values()) if (v.tipo === "npc") { const d = (v.x - G.eu.x) ** 2 + (v.z - G.eu.z) ** 2; if (d < bd) { bd = d; b = v; } } return b ? [b.x, b.z] : null; };
export const placaDaLoc = n => posLoc(n);
// ---------------- conversas ----------------
let carta = null;
export function interagir(abrirCarta, pp) {
  carta = abrirCarta; const p = pp || perto(); if (!p) return false;
  if (p.tipo === "npc") conversar(p.o.n);
  if (p.tipo === "placaLoc") lerPlaca(p.o.loc);
  if (p.tipo === "onibus") onibus(p.o.loc);
  if (p.tipo === "placaRio") lerPlacaRio(p.o);
  return true;
}
function retrato(av) { const c = document.createElement("canvas"); c.width = c.height = 16; const x = c.getContext("2d"); x.fillStyle = av.pele; x.fillRect(0, 0, 16, 16); x.fillStyle = av.corCabelo; x.fillRect(0, 0, 16, av.cabelo === "raspado" ? 2 : 4); x.fillStyle = "#fff"; x.fillRect(3, 7, 3, 3); x.fillRect(10, 7, 3, 3); x.fillStyle = "#2b2420"; x.fillRect(4, 7, 2, 3); x.fillRect(11, 7, 2, 3); x.fillStyle = "#8a3a2a"; x.fillRect(6, 11, 4, 1); if (av.chapeu !== "nenhum") { x.fillStyle = av.chapeu === "palha" ? "#ecd07a" : av.corChapeu; x.fillRect(0, 0, 16, 3); } return c.toDataURL(); }
function conversar(n) {
  G.cont.conversas = G.cont.conversas || {}; const nova = !G.cont.conversas[n.id]; G.cont.conversas[n.id] = 1;
  const k = (G.flags["fala_" + n.id] || 0); G.flags["fala_" + n.id] = k + 1;
  let txt = n.morador ? n.dica : n.falas[k % n.falas.length], extra = "", botoes = [];
  if (n.causos) { const nao = Object.keys(CAUSOS).filter(c => !G.desc.causo[c]), id = nao.length ? nao[Math.floor(Math.random() * nao.length)] : Object.keys(CAUSOS)[k % Object.keys(CAUSOS).length]; G.desc.causo[id] = G.desc.causo[id] || 1; txt = `${n.falas[0]} <b>${esc(CAUSOS[id].n)}</b>: ${esc(CAUSOS[id].txt)}`; }
  if (n.posto) { if (G.veneno || G.saude < 10) { G.veneno = 0; G.saude = 10; extra = "<p class='bom'>Você foi atendida(o) no posto: veneno tratado e saúde recuperada.</p>"; som("ok"); } else extra = "<p class='sub'>Você está bem de saúde. Volte se precisar!</p>"; }
  if (n.id === "bia" && G.flags.prova && !G.flags.denunciou) { G.flags.denunciou = 1; extra += "<p class='bom'>Bia: “Obrigada pela denúncia! Vamos fiscalizar a área.”</p>"; }
  if (n.homenagem) extra += `<p class='sub'>Homenagem do Atlas Macacu aos irmãos Brayan, Raphael e Marillya Clara, do bairro Veneza, em Papucaia. Brayan e Raphael ajudaram com ideias para o Mutirão Macacu.</p>`;
  if (n.presente && !G.flags["presente_" + n.id]) { G.flags["presente_" + n.id] = 1; for (const [it, q] of Object.entries(n.presente.itens)) dar(it, q, n.nome); extra += `<p class='bom'>${esc(n.presente.txt)}</p>`; som("pegar"); }
  carta && carta({ tipo: "html", html: `<div class="dialogo"><img class="ret pix" src="${retrato(n.av)}" alt=""><div><div class="carta-tipo">${esc(n.papel)}</div><div class="carta-tit">${esc(n.nome)}</div><p>${txt}</p>${extra}${nova && !n.morador ? "<p class='sub'>Volte outras vezes: cada conversa traz uma informação nova.</p>" : ""}</div></div>` });
  salvarEu();
}
function lerPlacaRio(o) {
  G.desc.nasc = G.desc.nasc || {}; G.desc.foz = G.desc.foz || {}; G.desc.ponte = G.desc.ponte || {};
  if (o.ponta === "ponte") { const r = o.rio, bac = M.D.bacias[bacia(o.x, o.z)] || ""; G.desc.ponte[r.nome] = 1;
    const af = r.info; return carta && carta({ tipo: "html", html: `<div class="carta-tipo">Placa do rio</div><div class="carta-tit">${esc(r.nome)}</div>
      <div class="ficha"><span><b>Tipo</b>${r.tipo === "principal" ? "Rio principal" : "Afluente"}</span>${af ? `<span><b>Extensão</b>${String(af.km).replace(".", ",")} km</span><span><b>Nasce a</b>${af.altNasc.toLocaleString("pt-BR")} m</span><span><b>Deságua no</b>${esc(af.desagua)}</span>` : ""}<span><b>Bacia</b>${esc(bac.replace("Bacia do ", ""))}</span></div>
      <p>${r.tipo === "principal" ? "Os rios Macacu, Guapiaçu e São João recebem a água de dezenas de afluentes que descem da serra. Tudo o que acontece nas margens chega até eles." : `A água deste rio desce até o ${esc(af?.desagua || "rio principal")}. Siga as placas para achar a nascente e a foz.`}</p><p class="sub">Nomes e traçado dos rios: mapa de afluentes do Atlas Macacu.</p>` }); }
  const a = AFL()[o.i]; if (!a) return; (o.ponta === "nasc" ? G.desc.nasc : G.desc.foz)[a.nome] = 1;
  const ambos = G.desc.nasc[a.nome] && G.desc.foz[a.nome];
  carta && carta({ tipo: "html", html: `<div class="carta-tipo">${o.ponta === "nasc" ? "Nascente" : "Foz"}</div><div class="carta-tit">${esc(a.nome)}</div>
    <div class="ficha"><span><b>Extensão</b>${String(a.km).replace(".", ",")} km</span><span><b>Nasce a</b>${a.altNasc.toLocaleString("pt-BR")} m</span><span><b>Chega a</b>${(a.altFoz ?? 0).toLocaleString("pt-BR")} m</span><span><b>Deságua no</b>${esc(a.desagua)}</span></div>
    <p>${o.ponta === "nasc" ? `Aqui nasce o ${esc(a.nome)}. Nascente precisa de mata em volta: sem ela, a água seca. Daqui ele desce ${(a.altNasc - (a.altFoz ?? 0)).toLocaleString("pt-BR")} m até encontrar o ${esc(a.desagua)}.` : `Aqui o ${esc(a.nome)} entrega a água ao ${esc(a.desagua)}. Ele veio de ${a.altNasc.toLocaleString("pt-BR")} m de altitude, ${String(a.km).replace(".", ",")} km rio acima.`}</p>
    ${ambos ? `<p class="bom">Você já conhece a nascente e a foz do ${esc(a.nome)}!</p>` : `<p class="sub">Procure a placa ${o.ponta === "nasc" ? "da foz" : "da nascente"} deste rio no mapa (marcas azuis).</p>`}` });
  salvarEu();
}
function lerPlaca(loc) {
  const [x, z] = posLoc(loc), m = Math.round(altitude(x, z)), r = NOMES.rel[rel(x, z) - 1] || "", sl = NOMES.solo[solo(x, z)] || "", b = M.D.bacias[bacia(x, z)] || "", rio = rioPerto(x, z);
  const pats = M.pat.filter(p => Math.hypot(p.x - x, p.z - z) < 400).map(p => p.nome).slice(0, 5);
  G.desc.loc[loc] = 1; if (loc === G.residencia || !G.residencia) G.flags.leuPlacaLoc = 1; G.flags.leuPlacaLoc = 1;
  carta && carta({ tipo: "html", html: `<div class="carta-tipo">Placa de entrada</div><div class="carta-tit">${esc(loc)}</div>
    <div class="ficha"><span><b>Altitude</b>${m.toLocaleString("pt-BR")} m</span><span><b>Relevo</b>${esc(r)}</span><span><b>Solo</b>${esc(sl)}</span><span><b>Bacia</b>${esc(b.replace("Bacia do ", ""))}</span><span><b>Rio mais perto</b>${esc(rio.nome)}${rio.tipo === "principal" ? " (principal)" : rio.tipo === "afluente" ? " (afluente)" : ""}</span></div>
    ${pats.length ? `<p><b>Patrimônios por perto:</b> ${pats.map(esc).join(", ")}.</p>` : ""}<p class="sub">Relevo, solo e bacia: mapas do Atlas Macacu (p. 64, 71 e mapa das bacias).</p>` });
}
function onibus(locPonto) {
  const lista = Object.keys(G.desc.loc).filter(l => M.D.locs.some(q => q.n === l)).sort((a, b) => a.localeCompare(b, "pt"));
  const casa = G.casa ? `<button class="bt verde" data-v="__casa">Minha casa${G.residencia ? " (" + esc(G.residencia) + ")" : ""}</button>` : "";
  carta && carta({ tipo: "html", html: `<div class="carta-tipo">Ponto de ônibus</div><div class="carta-tit">Para onde?</div><p class="sub">O verdinho é <b>tarifa zero</b>: de graça para toda a população, porque transporte é um direito de todos. Só dá para ir às localidades que você já visitou.</p><div class="viagens">${casa}${lista.map(l => `<button class="bt" data-v="${esc(l)}">${esc(l)}</button>`).join("")}</div>` });
  const corpo = document.querySelector("#carta-corpo");
  if (corpo) { corpo.insertAdjacentHTML("beforeend", `<h4>Conversa no ponto</h4><p class="sub">Quem espera o verdinho gosta de conversar sobre o direito ao transporte. Cada resposta certa conta para a missão da turma.</p><div class="viagens"><button class="bt azul" data-conversa>Conversar com quem espera (${acertosTransporte()}/${PERGUNTAS_TRANSPORTE.length})</button></div>`);
    corpo.querySelector("[data-conversa]").onclick = () => conversaNoPonto(() => onibus(locPonto)); }
  if (locPonto && corpo) { corpo.insertAdjacentHTML("beforeend", htmlLinhas(locPonto)); const ls = linhasDe(locPonto);
    corpo.querySelectorAll("[data-linha]").forEach(b => b.onclick = () => { document.querySelector("#carta").hidden = true; comecarDirigir(locPonto, ls[+b.dataset.linha]); }); }
  document.querySelectorAll(".viagens button[data-v]").forEach(b => b.onclick = () => {
    let x, z; if (b.dataset.v === "__casa") [x, z] = G.casa; else [x, z] = posLoc(b.dataset.v);
    G.cont.viagens = (G.cont.viagens || 0) + 1; G.eu.x = x + 1.5; G.eu.z = z + 1.5; G.eu.y = Math.max(chao(x, z), (b.dataset.v === "__casa" ? G.casa[1] : 0)) + 1; G.eu.vy = 0; G.reposicionar = true;
    document.querySelector("#carta").hidden = true; aviso(`Viagem de ônibus até <b>${esc(b.dataset.v === "__casa" ? "sua casa" : b.dataset.v)}</b>.`, "", 3); som("ok"); });
}

// rio mais perto de um ponto (principal ou afluente), num raio maior que o de rioAqui
export function rioPerto(x, z) { const a = rioAqui(x, z); if (a.tipo !== "corrego") return a; const r = rioMaisProximo(x, z, 450); if (!r) return a; const princ = M.D.rios.some(q => q.n === r.nome); return { nome: r.nome, tipo: princ ? "principal" : "afluente" }; }
