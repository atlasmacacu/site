// ===== Quebra-cabeça de Macacu =====
// Montar fotos dos patrimônios (fotos cedidas ao Atlas Macacu, aba Patrimônios) e dos bichos de Cachoeiras de Macacu.
// As peças vão para o quadro; cada peça só encaixa no seu lugar. Começa com 4 peças e vai aumentando.
import { $, el, sorteia, embaralha, espera, fala, efeito, montaTela, arrasta, confete } from "./base.js";
import { proxima } from "./figuras.js";
import { ganhaFigurinha, figurinhas, mostraPremio } from "./base.js";
import { BICHOS } from "./bichos.js";

const T = montaTela({ titulo: "Quebra-cabeça de Macacu", aoVoltar: () => { if (montando) { montando = false; galeria(); return false; } } });
const palco = $("#palco");
const PASTA = new URL("../img/quebra/", import.meta.url).href;
const LUGARES = [
  {"id": "h1", "nome": "Ruína do Aqueduto", "local": "Santa Fé", "cred": "Foto cedida ao Atlas Macacu (Fundação MACATUR, Vinícius Maia e @guiademacacu). Atlas Macacu, p. 48."},
  {"id": "h3", "nome": "Ruínas da Igreja de São José da Boa Morte", "local": "São José da Boa Morte", "cred": "Foto cedida ao Atlas Macacu (Fundação MACATUR, Vinícius Maia e @guiademacacu). Atlas Macacu, p. 48."},
  {"id": "h17", "nome": "Tenda Espírita Nossa Senhora da Piedade / Cabana de Pai Antônio", "local": "Boca do Mato", "cred": "Foto cedida ao Atlas Macacu (Fundação MACATUR, Vinícius Maia e @guiademacacu). Atlas Macacu, p. 48."},
  {"id": "h26", "nome": "Casarão de Japuíba", "local": "Japuíba", "cred": "Foto cedida ao Atlas Macacu (Fundação MACATUR, Vinícius Maia e @guiademacacu). Atlas Macacu, p. 48."},
  {"id": "n8", "nome": "Cachoeira da Quizanga", "local": "Quizanga", "cred": "Foto cedida ao Atlas Macacu (@guiademacacu e Jâmerson Carvalho). Atlas Macacu, p. 50."},
  {"id": "n10", "nome": "Cachoeira de São Joaquim", "local": "São Joaquim", "cred": "André Rodrigues. Atlas Macacu, p. 85."},
  {"id": "n14", "nome": "Cachoeira do Messias", "local": "Lagoinha", "cred": "Foto cedida ao Atlas Macacu (@guiademacacu e Jâmerson Carvalho). Atlas Macacu, p. 50."},
  {"id": "n17", "nome": "Cachoeira Sete Quedas", "local": "Boca do Mato", "cred": "João Carlos (@guiademacacu). Atlas Macacu, p. 85."},
  {"id": "n18", "nome": "Cachoeira Terceira Dimensão", "local": "Santa Fé", "cred": "João Carlos (@guiademacacu). Atlas Macacu, p. 85."},
  {"id": "n22", "nome": "Lagoa Azul", "local": "Santa Fé", "cred": "Foto cedida ao Atlas Macacu (@guiademacacu e Jâmerson Carvalho). Atlas Macacu, p. 50."},
  {"id": "n25", "nome": "Pedra do Colégio", "local": "Sede", "cred": "Foto cedida ao Atlas Macacu (@guiademacacu e Jâmerson Carvalho). Atlas Macacu, p. 50."},
  {"id": "n26", "nome": "Pedra do Faraó", "local": "Santa Fé", "cred": "PitBull Aventura. Atlas Macacu, p. 85."},
  {"id": "n27", "nome": "Pico do André", "local": "Areal", "cred": "Pedra da Lagoinha e Morro do André. wikimapia.org. Atlas Macacu, p. 85."},
  {"id": "n28", "nome": "Pico da Caledônia", "local": "Divisa com Nova Friburgo", "cred": "O Lontrilha e os super-heróis geológicos no alto do Pico da Caledônia. Atlas Macacu, p. 61."},
  {"id": "n29", "nome": "Pedra do Focinho de Porco", "local": "Santo Amaro", "cred": "Friburgo Trekking. Atlas Macacu, p. 85."},
  {"id": "n33", "nome": "Poço das Meninas", "local": "Santa Fé", "cred": "Foto cedida ao Atlas Macacu (@guiademacacu e Jâmerson Carvalho). Atlas Macacu, p. 50."},
  {"id": "n41", "nome": "Poço Samambaia", "local": "Santa Fé", "cred": "Foto cedida ao Atlas Macacu (@guiademacacu e Jâmerson Carvalho). Atlas Macacu, p. 50."},
  {"id": "n42", "nome": "Cachoeira do Tenebroso", "local": "Santa Fé", "cred": "Foto cedida ao Atlas Macacu (@guiademacacu e Jâmerson Carvalho). Atlas Macacu, p. 50."}
].map(p => ({ ...p, foto: PASTA + p.id + ".webp", tipo: "lugar" }));
const BICHOS_Q = ["mico-leao", "tucano", "capivara", "saira", "tie-sangue", "preguica", "jacare", "borboleta-azul", "gato", "cachorro", "galinha", "sapo-ferreiro"].map(id => BICHOS.find(b => b.id === id)).filter(Boolean).map(b => ({ id: b.id, nome: b.nome, foto: b.foto, tipo: "bicho", explica: b.explica }));
const TAM = [[2, 2], [2, 3], [3, 3], [3, 4], [4, 4]];
let aba = "lugar", nivel = 0, montando = false;

function galeria() {
  palco.innerHTML = "";
  const abas = el("div", { class: "abas" });
  for (const [k, nome] of [["lugar", "Lugares"], ["bicho", "Bichos"]]) { const b = el("button", { type: "button", class: k === aba ? "on" : "" }); b.textContent = nome; b.onclick = () => { aba = k; galeria(); }; abas.append(b); }
  const nv = el("div", { class: "abas" });
  TAM.forEach(([l, c], i) => { const b = el("button", { type: "button", class: i === nivel ? "on" : "" }); b.textContent = `${l * c} peças`; b.onclick = () => { nivel = i; nv.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); }; nv.append(b); });
  const g = el("div", { class: "fotos-q" });
  for (const F of aba === "lugar" ? LUGARES : BICHOS_Q) { const b = el("button", { class: "foto-q", type: "button" }); b.innerHTML = `<img src="${F.foto}" alt="" loading="lazy"><b>${F.nome}</b>`; b.onclick = () => monta(F); g.append(b); }
  palco.append(abas, nv, g);
  fala("Escolha uma foto e quantas peças. Depois é só montar!");
}

async function monta(F) {
  montando = true;
  const [L, C] = TAM[nivel];
  palco.innerHTML = "";
  const cena = el("div", { class: "quebra" });
  const quadro = el("div", { class: "quadro-q", style: `--l:${L};--c:${C}` });
  const modelo = el("img", { class: "modelo-q", src: F.foto, alt: "Modelo" });
  const vagas = [], pecas = [];
  for (let i = 0; i < L * C; i++) { const v = el("div", { class: "vaga-q", "data-i": i, role: "button", tabindex: "0" }); quadro.append(v); vagas.push(v); }
  const monte = el("div", { class: "monte-q" });
  const fundo = (i) => `background-image:url(${F.foto});background-size:${C * 100}% ${L * 100}%;background-position:${C > 1 ? (i % C) / (C - 1) * 100 : 0}% ${L > 1 ? Math.floor(i / C) / (L - 1) * 100 : 0}%`;
  for (const i of embaralha([...Array(L * C).keys()])) { const p = el("button", { class: "peca peca-q", type: "button", "data-i": i, style: fundo(i) + `;--c:${C}` , "aria-label": "Peça" }); monte.append(p); pecas.push(p); }
  const topo = el("div", { class: "quebra-topo" }); topo.append(modelo, el("small", {}, F.tipo === "lugar" ? `${F.local}${F.cred ? " · " + F.cred.replace(/^Foto /, "foto ") : ""}` : "Foto: iNaturalist (créditos na página do professor)"));
  cena.append(topo, quadro, monte); palco.append(cena);
  fala(F.tipo === "lugar" ? `${F.nome}! Monte o quebra-cabeça olhando a foto pequena.` : `Vamos montar ${F.nome.toLowerCase()}? Olhe a foto pequena para ajudar.`);
  let feitos = 0;
  arrasta(pecas, () => vagas.filter(v => !v.dataset.cheia), async (it, v) => {
    if (it.dataset.i === v.dataset.i) {
      it.dataset.fora = "1"; efeito.acerto(); it.style.display = "none"; v.dataset.cheia = "1"; v.style.cssText = fundo(+v.dataset.i); v.classList.add("cheia");
      if (++feitos === L * C) {
        quadro.classList.add("pronto"); await espera(400); confete(); efeito.festa(); T.lontrilha.anim("festa", 2);
        fala(F.tipo === "lugar" ? `Você montou: ${F.nome}! Esse lugar fica em ${F.local}, em Cachoeiras de Macacu.` : F.explica);
        await espera(3000); { const f = proxima("quebra", figurinhas()); if (f && ganhaFigurinha(f.id)) await mostraPremio(f.arte(), f.nome, `Que montagem caprichada! Você ganhou a figurinha ${f.nome}!`); } montando = false;
        if (nivel < TAM.length - 1 && Math.random() < .5) nivel++;
        galeria();
      }
    } else { efeito.ops(); it.classList.add("balanca"); setTimeout(() => it.classList.remove("balanca"), 520); }
  });
}
galeria();
