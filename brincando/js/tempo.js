// ===== Que tempo faz hoje? =====
// A Atmosfera mostra o tempo de hoje em Cachoeiras de Macacu (previsão aberta Open-Meteo, quando há internet),
// a criança confere pela janela e veste a Lontrilha de acordo. Depois marca no diário do tempo da semana.
import { $, el, sorteia, espera, fala, efeito, montaTela, boneco, spriteHTML, arrasta, voa, confete, ganhaFigurinha, mostraPremio, ICONE } from "./base.js";
import { CLIMA, ROUPAS, VESTIR } from "./arte.js";
import { figura } from "./figuras.js";

const T = montaTela({ titulo: "Que tempo faz hoje?" });
const palco = $("#palco");
const DIARIO = "brincando_diario";
const hojeISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const diario = () => { try { return JSON.parse(localStorage.getItem(DIARIO) || "{}"); } catch { return {}; } };
// arte opcional, feita pela equipe (ex.: no Gemini) e colocada em brincando/img/vestir/:
//   <roupa>.webp ............... a Lontrilha usando só aquela peça (aparece no armário)
//   lontrilha-<tempo>-parado.webp e lontrilha-<tempo>-festa.webp ... a Lontrilha toda vestida para o tempo,
//   folhas de 6 quadros de 128 x 128 px, no mesmo estilo do Não me Toque! (aparece na transformação final)
const VESTIR_DIR = new URL("../img/vestir/", import.meta.url).href;
// a lista dos arquivos que já existem fica em img/vestir/lista.json (ex.: ["guarda-chuva.webp", "lontrilha-sol-parado.webp", ...])
let lista = null;
const temArte = async nome => { lista ??= fetch(VESTIR_DIR + "lista.json").then(r => r.ok ? r.json() : []).catch(() => []); return (await lista).includes(nome); };
const DIZ = { sol: "sol e calor", nublado: "céu nublado, cheio de nuvens", chuva: "chuva", frio: "frio", vento: "muito vento" };

// janela com a paisagem da serra e o tempo do dia
function janela(c) {
  const ceu = { sol: "#8fd3ff", nublado: "#c9d6e2", chuva: "#9fb0c2", frio: "#cfe3f2", vento: "#a9dcff" }[c];
  const extra = {
    sol: `<circle cx="300" cy="70" r="40" fill="#ffc93c" stroke="#f7a400" stroke-width="6"/>`,
    nublado: `<circle cx="300" cy="70" r="30" fill="#ffc93c"/><path d="M60 110c-30 0-30-40 0-40 6-30 60-30 70 0 30-6 40 40 0 40z" fill="#fff"/><path d="M220 90c-30 0-30-40 0-40 6-30 60-30 70 0 30-6 40 40 0 40z" fill="#f2f5f8"/>`,
    chuva: `<path d="M60 90c-30 0-30-40 0-40 6-30 60-30 70 0 30-6 40 40 0 40z" fill="#8796a8"/><path d="M220 80c-30 0-30-40 0-40 6-30 60-30 70 0 30-6 40 40 0 40z" fill="#7d8c9e"/>${Array.from({ length: 30 }, (_, i) => `<path d="M${(i * 37) % 400} ${100 + (i * 53) % 130}l-8 18" stroke="#4fa6e0" stroke-width="4" stroke-linecap="round"><animateTransform attributeName="transform" type="translate" from="0 -40" to="-10 60" dur="${.7 + (i % 5) * .1}s" repeatCount="indefinite"/></path>`).join("")}`,
    frio: `<circle cx="300" cy="70" r="26" fill="#fff3b0"/><path d="M80 100c-30 0-30-40 0-40 6-30 60-30 70 0 30-6 40 40 0 40z" fill="#fff"/><g transform="translate(330 150)"><rect x="-10" y="-60" width="20" height="80" rx="10" fill="#fff" stroke="#3b2a1e" stroke-width="4"/><circle cy="30" r="18" fill="#4fa6e0" stroke="#3b2a1e" stroke-width="4"/><rect x="-4" y="-20" width="8" height="40" fill="#4fa6e0"/></g>`,
    vento: `<g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M20 60h160c30 0 30-36 4-36"><animateTransform attributeName="transform" type="translate" values="-20 0;20 0;-20 0" dur="2s" repeatCount="indefinite"/></path><path d="M60 110h200c34 0 34 40 4 40"><animateTransform attributeName="transform" type="translate" values="20 0;-20 0;20 0" dur="2.4s" repeatCount="indefinite"/></path></g>`
  }[c];
  const inclina = c === "vento" ? `<animateTransform attributeName="transform" type="rotate" values="-8 60 260;8 60 260;-8 60 260" dur="1.6s" repeatCount="indefinite"/>` : "";
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="${ceu}"/>${extra}
    <path d="M0 230 70 150l30 30 40-80 40 70 30-40 50 60 40-40 40 40 60-20v130H0z" fill="#5b8f6a"/><path d="M120 100l20 40-30-10zM180 170l20-20 10 30z" fill="#7fb08a"/>
    <path d="M0 250c80-20 160 10 240-6s120-10 160 0v56H0z" fill="#7cc35a"/>
    <g>${inclina}<rect x="54" y="200" width="12" height="60" fill="#8a5a32"/><circle cx="60" cy="190" r="34" fill="#4e9a3c"/></g>
    <path d="M200 300c10-30 40-40 60-60" stroke="#4fa6e0" stroke-width="16" fill="none" stroke-linecap="round"/></svg>`;
}

async function tempoReal() {
  try {
    const u = "https://api.open-meteo.com/v1/forecast?latitude=-22.4658&longitude=-42.6528&current=temperature_2m,weather_code,wind_speed_10m&timezone=America%2FSao_Paulo";
    const ctl = new AbortController(); setTimeout(() => ctl.abort(), 5000);
    const j = await (await fetch(u, { signal: ctl.signal })).json(); const c = j.current;
    const cod = c.weather_code, t = Math.round(c.temperature_2m), v = c.wind_speed_10m;
    let k = "sol";
    if (cod >= 51) k = "chuva"; else if (v >= 28) k = "vento"; else if (t <= 17) k = "frio"; else if ([2, 3, 45, 48].includes(cod)) k = "nublado";
    return { k, t };
  } catch { return null; }
}

// ---------- 1. olhar o tempo ----------
async function inicio() {
  palco.innerHTML = `<div style="display:flex;align-items:center;gap:20px;flex-wrap:wrap;justify-content:center"><div id="atm" style="width:min(34vh,260px);aspect-ratio:1"></div><div class="janela" id="jan">${janela("nublado")}</div></div><div id="perg" style="margin-top:18px;text-align:center"></div>`;
  const A = boneco($("#atm"), "atmosfera");
  const CLIMA_DIR = new URL("../img/clima/", import.meta.url).href;
  fala("Oi! Eu sou a Atmosfera. Eu cuido do ar, do vento e das nuvens. Vamos ver que tempo faz hoje em Cachoeiras de Macacu?");
  const r = await tempoReal();
  await espera(2500);
  if (r) {
    $("#jan").innerHTML = janela(r.k);
    $("#atm").innerHTML = `<img src="${CLIMA_DIR}atmosfera-${r.k}.webp" alt="Atmosfera vestida para o tempo de hoje" style="width:100%;height:100%;object-fit:contain" class="pula">`;
    fala(`Hoje em Cachoeiras de Macacu está fazendo ${DIZ[r.k]}. Estão uns ${r.t} graus. Olhe pela janela da sua sala: é isso mesmo?`);
    $("#perg").innerHTML = `<div class="acoes"><button class="grande-btn" id="sim">É isso mesmo!</button><button class="grande-btn claro" id="nao">Está diferente</button></div>`;
    $("#sim").onclick = () => vestir(r.k);
    $("#nao").onclick = () => escolhe("Então me conte! Como está o tempo aí?");
  } else escolhe("Olhe pela janela da sua sala! Como está o tempo hoje?");
}
function escolhe(frase, livre = false) {
  palco.innerHTML = `<div class="climas"></div>`;
  for (const k of Object.keys(CLIMA)) {
    const b = el("button", { class: "clima", type: "button", "aria-label": CLIMA[k].nome }); b.innerHTML = CLIMA[k].svg + `<b>${CLIMA[k].nome}</b>`;
    b.onclick = () => vestir(k, livre); $(".climas").append(b);
  }
  fala(frase);
}

// ---------- 2. vestir a Lontrilha ----------
async function vestir(k, livre = false) {
  const R = VESTIR[k];
  palco.innerHTML = `<div class="cena"><div><div class="janela" style="width:min(240px,34vw);margin:0 auto 10px">${janela(k)}</div><div class="manequim" id="man">${spriteHTML("lontrilha")}</div></div><div class="armario" id="arm"></div></div>`;
  const man = $("#man");   // a Lontrilha parada (primeiro quadro), para a roupa encaixar certinho
  const arm = $("#arm"); const pecas = [];
  for (const id of Object.keys(ROUPAS)) {
    const b = el("button", { class: "peca", type: "button", "data-r": id, "aria-label": ROUPAS[id].nome }); b.innerHTML = ROUPAS[id].svg; arm.append(b); pecas.push(b);
    temArte(id + ".webp").then(ok => { if (ok) b.innerHTML = `<img src="${VESTIR_DIR}${id}.webp" alt="" style="width:100%;height:100%;object-fit:contain">`; });
  }
  fala(R.pede);
  const vestidas = new Set();
  await new Promise(fim => {
    arrasta(pecas, () => [man], (it, alvo) => {
      const id = it.dataset.r;
      if (R.nao.includes(id)) { efeito.ops(); man.classList.add("balanca"); setTimeout(() => man.classList.remove("balanca"), 520); fala(R.porque[id] || "Hmm, acho que hoje não precisa disso!"); return; }
      if (vestidas.has(id)) return;
      vestidas.add(id); it.dataset.fora = "1"; efeito.pega();
      const L = ROUPAS[id].lugar, o = el("div", { class: "roupa" });
      Object.assign(o.style, { left: L.x * 100 + "%", top: L.y * 100 + "%", width: L.w * 100 + "%", height: L.h * 100 + "%", visibility: "hidden" });
      o.innerHTML = ROUPAS[id].svg.replace("<svg ", '<svg preserveAspectRatio="xMidYMid meet" '); man.append(o);
      // a peça voa do armário até o lugar certo no corpo, aparece com um "puf" de brilho e a Lontrilha dá um pulinho
      voa(it, o, 380).then(() => {
        it.classList.add("usada"); o.style.visibility = ""; o.classList.add("veste"); efeito.acerto();
        const brilho = el("div", { class: "brilho-roupa" }); Object.assign(brilho.style, { left: (L.x + L.w / 2) * 100 + "%", top: (L.y + L.h / 2) * 100 + "%" }); man.append(brilho); setTimeout(() => brilho.remove(), 700);
        man.classList.remove("pula"); void man.offsetWidth; man.classList.add("pula");
      });
      const falta = R.precisa.filter(x => !vestidas.has(x));
      if (!falta.length) fim();
      else fala(R.precisa.includes(id) ? sorteia(["Isso! ", "Boa! ", "Muito bem! "]) + (falta.length === 1 ? "Falta só uma coisa!" : `Faltam ${falta.length === 2 ? "duas" : "três"} coisas.`) : `Pode usar ${ROUPAS[id].nome}, sim! E o que mais?`);
    });
  });
  // pronto! transformação: a Lontrilha gira, aparece toda vestida (com a arte nova, se houver) e comemora
  await espera(700);
  // a Lontrilha aparece toda vestida para o tempo (arte da equipe em img/vestir/lontrilha-<tempo>.webp)
  man.classList.add("gira-sai"); await espera(380);
  man.querySelectorAll(".roupa").forEach(r => r.remove());
  man.innerHTML = `<img class="vestida" src="${VESTIR_DIR}lontrilha-${k}.webp" alt="Lontrilha vestida para o tempo">`;
  man.classList.remove("gira-sai"); man.classList.add("gira-entra");
  confete(); efeito.festa();
  setTimeout(() => man.classList.remove("gira-entra"), 1600);
  await new Promise(ok => fala(R.fim, { depois: ok }));
  if (!livre) { const d = diario(); d[hojeISO()] = k; try { localStorage.setItem(DIARIO, JSON.stringify(d)); } catch {} }
  const f = figura("t-" + k);
  if (f && ganhaFigurinha(f.id)) await mostraPremio(f.arte(), f.nome, `Você ganhou a figurinha ${f.nome}!`);
  semana(k, livre);
}

// ---------- 3. diário do tempo da semana ----------
function semana(k, livre) {
  const d = diario(), hoje = new Date(); const seg = new Date(hoje); seg.setDate(hoje.getDate() - ((hoje.getDay() + 6) % 7));
  const dias = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"];
  const cel = dias.map((n, i) => { const x = new Date(seg); x.setDate(seg.getDate() + i); const iso = `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; const c = d[iso]; return `<div class="${iso === hojeISO() ? "hoje" : ""}"><b>${n}</b>${c ? CLIMA[c].svg : '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="26" fill="none" stroke="#d8cbb8" stroke-width="4" stroke-dasharray="6 8"/></svg>'}</div>`; }).join("");
  palco.innerHTML = `<h2 style="margin:0 0 12px;font-size:30px">Diário do tempo da semana</h2><div class="semana">${cel}</div>
    <div class="acoes" style="margin-top:20px"><button class="grande-btn" id="outro">Brincar com outro tempo</button><a class="grande-btn claro" href="folhas.html?f=tempo" style="text-decoration:none;display:inline-flex;align-items:center;gap:8px"><span style="width:34px;display:inline-block">${ICONE.imprimir}</span>Folha do diário</a></div>`;
  fala(livre ? "Que divertido! Quer vestir a Lontrilha para outro tempo?" : `Marquei no diário: hoje é dia de ${DIZ[k]}. Amanhã a gente olha de novo!`);
  $("#outro").onclick = () => escolhe("Escolha um tempo para vestir a Lontrilha!", true);
}
inicio();
