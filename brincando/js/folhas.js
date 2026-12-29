// ===== Folhas para imprimir e colar no caderno =====
import { spriteHTML, IMG } from "./base.js";
import { PRODUTOS, ARVORE, TERRA, CLIMA, BICHOS_DESENHO, CESTO } from "./arte.js";
import { PAISAGENS, svgMapa } from "./paisagens.js";
import { DESENHOS } from "./desenhos.js";
import { DESENHOS2, arqDe } from "./desenhos2.js";
import { BICHOS } from "./bichos.js";

const q = new URLSearchParams(location.search);
const f = q.get("f") || "feira";
const ESP = IMG + "especies/";
const contorno = s => s.replace(/fill="#(?!fff\b|ffffff\b|3b2a1e\b)[0-9a-fA-F]{3,6}"/g, 'fill="#fff"').replace(/fill-opacity="[^"]*"/g, "");   // desenho para colorir
const cab = (titulo, quem = "lontrilha") => `<div class="cab"><div class="personagem">${spriteHTML(quem)}</div><div><small>Atlas Macacu · Brincando e aprendendo em Macacu</small><h1>${titulo}</h1></div></div>
  <div class="campos"><span>Nome:</span><span>Turma:</span><span>Data:</span></div>`;
const rod = `<div class="rod">atlasmacacu.com.br/brincando</div>`;

async function monta() {
  let h = "";
  if (f === "feira") {
    const arv = ["goiaba", "banana", "laranja"], ter = ["aipim", "batata-doce", "inhame"];
    const esq = [arv[0], ter[0], arv[1], ter[1], ter[2], arv[2]];
    h = cab("Feira da Lontrilha", "lontrilha") + `
      <p class="ordem">1. Ligue cada alimento ao lugar onde ele nasce: no pé ou debaixo da terra.</p>
      <div class="liga">${esq.map((k, i) => `<div class="it">${contorno(PRODUTOS[k].svg)}</div><div></div>${i === 1 ? `<div class="lugar">${ARVORE}<br>NO PÉ</div>` : i === 4 ? `<div class="lugar">${TERRA}<br>DEBAIXO DA TERRA</div>` : "<div></div>"}`).join("")}</div>
      <p class="ordem">2. A freguesa quer 4 goiabas. Pinte 4 goiabas.</p>
      <div class="grade">${Array(8).fill(contorno(PRODUTOS.goiaba.svg)).join("")}</div>
      <p class="ordem">3. Desenhe o alimento da roça que você mais gosta.</p>
      <div class="desenho"></div>` + rod;
  } else if (f === "sons") {
    const bichos = [["Araponga", `<img src="${ESP}696030453.webp" alt="">`], ["Bem-te-vi", contorno(BICHOS_DESENHO["bem-te-vi"])], ["Bugio", `<img src="${ESP}352018930.webp" alt="">`], ["Perereca", `<img src="${ESP}686800691.webp" alt="">`], ["Coruja", contorno(BICHOS_DESENHO.coruja)], ["Grilo", contorno(BICHOS_DESENHO.grilo)]];
    h = cab("Sons do Macacu", "biosfera") + `
      <p class="ordem">1. Circule os bichos que você ouviu no jogo.</p>
      <div class="bichos">${bichos.map(([n, im]) => `<figure>${im}<figcaption>${n}</figcaption></figure>`).join("")}</div>
      <p class="ordem">2. Feche os olhos e escute: que sons você ouve na escola ou na sua casa? Desenhe.</p>
      <div class="desenho"></div>` + rod;
  } else if (f === "tempo") {
    h = cab("Diário do tempo da semana", "atmosfera") + `
      <p class="ordem">Todo dia, olhe pela janela. Recorte a figura do tempo e cole no dia certo.</p>
      <div class="tab-tempo">${["Segunda", "Terça", "Quarta", "Quinta", "Sexta"].map(d => `<div>${d}</div>`).join("")}</div>
      <p class="ordem">Qual tempo apareceu mais vezes nesta semana? Pinte.</p>
      <div class="recorte">${Object.values(CLIMA).map(c => `<div>${contorno(c.svg)}${c.nome}</div>`).join("")}</div>
      <p class="ordem" style="margin-top:4mm">Recorte e cole:</p>
      <div class="recorte">${[...Object.values(CLIMA), ...Object.values(CLIMA)].map(c => `<div>${c.svg}${c.nome}</div>`).join("")}</div>` + rod;
  } else if (f === "memoria") {
    const bs = ["onca", "capivara", "tucano", "mico-leao", "sapo-cururu", "quati"].map(id => BICHOS.find(b => b.id === id));
    h = cab("Memória dos Bichos", "biosfera") + `
      <p class="ordem">Recorte as cartas, vire todas para baixo e jogue com um colega: quem achar mais pares ganha!</p>
      <div class="cartas-m">${[...bs, ...bs].map(b => `<figure><img src="${b.foto}" alt=""><figcaption>${b.nome}</figcaption></figure>`).join("")}</div>` + rod;
  } else if (f === "ondemora") {
    const bs = ["capivara", "tucano", "galinha", "sapo-ferreiro", "preguica", "garca"].map(id => BICHOS.find(b => b.id === id));
    h = cab("Onde o bicho mora?", "biosfera") + `
      <p class="ordem">1. Ligue cada bicho ao lugar onde é mais fácil encontrar ele.</p>
      <div class="liga-b">${bs.map((b, i) => `<figure><img src="${b.foto}" alt=""><figcaption>${b.nome}</figcaption></figure><div></div><div class="lugar">${["QUINTAL E SÍTIO", "MATA", "ÁRVORES E CÉU", "ÁGUA E BREJO", "", ""][i]}</div>`).join("")}</div>
      <p class="ordem">2. Desenhe um bicho que você já viu perto da sua casa ou da escola.</p>
      <div class="desenho"></div>` + rod;
  } else if (f === "reciclagem") {
    const L = [["PAPEL", "azul"], ["PLÁSTICO", "vermelho"], ["METAL", "amarelo"], ["VIDRO", "verde"], ["ORGÂNICO", "marrom"]];
    const lix = `<svg viewBox="0 0 100 100"><path d="M18 30h64l-6 62H24z" fill="#fff" stroke="#3b2a1e" stroke-width="3" stroke-linejoin="round"/><path d="M12 20h76v10H12z" fill="#fff" stroke="#3b2a1e" stroke-width="3" stroke-linejoin="round"/><path d="M40 20v-6h20v6" fill="none" stroke="#3b2a1e" stroke-width="3"/></svg>`;
    h = cab("Lixo no lugar certo", "lontrilha") + `
      <p class="ordem">1. Pinte cada lixeira com a cor certa da coleta seletiva.</p>
      <div class="lixeiras-f">${L.map(([n, c]) => `<figure>${lix}<figcaption>${n}<br><small>(${c})</small></figcaption></figure>`).join("")}</div>
      <p class="ordem">2. Escreva ou desenhe, em cada lixeira, um lixo que vai nela: casca de banana, jornal, garrafa PET, lata, pote de vidro...</p>
      <div class="desenho"></div>` + rod;
  } else if (f === "planta") {
    h = cab("Do plantio à colheita", "lontrilha") + `
      <p class="ordem">Desenhe, em ordem, como a gente planta milho na roça.</p>
      <div class="etapas-f">${["1. Plantar a semente", "2. Regar", "3. Crescer", "4. Colher"].map(t => `<div><b>${t}</b></div>`).join("")}</div>
      <p class="ordem">O que a planta precisa para crescer? Circule: <b>água · sol · terra · escuro · lixo</b></p>` + rod;
  } else if (f === "pinta") {
    const P = [...DESENHOS2, ...PAISAGENS, ...DESENHOS].find(p => p.id === q.get("c")) || DESENHOS2[0];
    const s = P.raster ? `<img src="${arqDe(P, q.get("v") === "realista" ? "realista" : "fofinho")}" alt="${P.nome}" style="width:100%;height:100%;object-fit:contain">` : P.mapa ? (await svgMapa()).replace(/stroke="#c9c2b8"/g, 'stroke="#3b2a1e" stroke-opacity=".55"').replace('stroke-width="14"', 'stroke-width="10"') : P.svg;
    // folha só com o desenho: ele ocupa todo o espaço da página, com o logo do Atlas no alto
    let deitado = false;
    if (P.raster) { const im = new Image(); im.src = arqDe(P, q.get("v") === "realista" ? "realista" : "fofinho"); await im.decode().catch(() => {}); deitado = im.naturalWidth > im.naturalHeight * 1.05; }
    else { const vb = (s.match(/viewBox="([^"]+)"/) || [, "0 0 3 4"])[1].split(/\s+/).map(Number); deitado = vb[2] > vb[3] * 1.05; }
    const desenho = s.replace(/<svg /, '<svg preserveAspectRatio="xMidYMid meet" ');
    h = `<div class="cab-pinta"><img class="logo-atlas" src="../assets/img/logo-escuro.png" alt="Atlas Macacu"><div class="tit"><small>Brincando e Aprendendo em Macacu · Pinta Macacu</small><b>${P.nome}</b></div><div class="campos"><span>Nome:</span><span>Turma:</span><span>Data:</span></div></div>
      <div class="pinta-folha cheia">${desenho}</div><div class="rod">atlasmacacu.com.br/brincando</div>`;
    document.getElementById("folha").innerHTML = `<section class="folha folha-pinta ${deitado ? "deitada" : ""}">${h}</section>`;
    if (deitado) { const st = document.createElement("style"); st.textContent = "@page{size:A4 landscape;margin:0}"; document.head.append(st); }
    return;
  }
  document.getElementById("folha").innerHTML = `<section class="folha">${h}</section>`;
}
monta();
