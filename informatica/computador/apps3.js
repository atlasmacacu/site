/* Computador do Atlas — Configurações, acessibilidade, impressão e páginas de treino do módulo 10.
   Configurações no estilo do Windows 11: Sistema (tela, som), Rede e internet (Wi-Fi), Personalização,
   Hora e idioma, Acessibilidade (tamanho do texto, lupa, alto contraste, narrador), Privacidade,
   Bluetooth e dispositivos (impressoras) e Windows Update. Tudo de mentira e sem internet. */
window.SIM_EXT = window.SIM_EXT || [];
window.SIM_EXT.push(function (K) {
"use strict";
const { I, APPS, PROGRAMAS, PAGINAS, BUSCA, EXT, EXT_RESET, SIM, tela, $, esc, criarJanela, fechar, marca, aviso, dialogo, ajustarEntrada, abrirNavegador } = K;

Object.assign(I, {
  config: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#5a6b7d"/><path d="M24 12l3 1 2-2 4 3-1 3 2 3 3 1v5l-3 1-1 3 1 3-4 3-2-2-3 1-1 3h-4l-1-3-3-1-2 2-4-3 1-3-1-3-3-1v-5l3-1 1-3-1-3 4-3 2 2 3-1 1-3z" fill="#dfe6ee"/><circle cx="24" cy="24" r="5" fill="#5a6b7d"/></svg>'
});
APPS.config = { nome: "Configurações", ico: "config" };
PROGRAMAS.splice(PROGRAMAS.length - 1, 0, ["config", "Configurações"]);

const REDES = [
  { id: "Escola-Estudantes", senha: "macacu2026", forca: 3, prot: true },
  { id: "Escola-Professores", senha: "prof#2026", forca: 2, prot: true },
  { id: "Wi-Fi Gratis Praca", senha: "", forca: 1, prot: false }
];
const APPS_PRIV = [["navegador", "Navegador"], ["fotos", "Câmera e Fotos"], ["cobrinha", "Jogo Cobrinha Turbo"]];
const novoCfg = () => ({
  wifi: false, rede: null, volume: 30, mudo: false, brilho: 80, escala: 100, contraste: false, lupa: false, narrador: false,
  horaAuto: true, teclado: "pt-BR", atualizado: false,
  perm: { navegador: { localizacao: true, camera: false, microfone: false }, fotos: { localizacao: false, camera: true, microfone: true }, cobrinha: { localizacao: true, camera: true, microfone: true } },
  impressoras: ["Impressora da sala de informática", "Impressora da secretaria"], padrao: "Impressora da sala de informática"
});
let C = novoCfg();
K.CFG = () => C; K.API.cfg = () => C;

/* ---------- efeitos na tela ---------- */
function aplicar() {
  let ov = $("#brilho-ov");
  if (!ov) { ov = document.createElement("div"); ov.id = "brilho-ov"; tela.appendChild(ov); }
  ov.style.opacity = String(Math.max(0, (100 - C.brilho) / 140));
  tela.classList.toggle("esc-125", C.escala === 125); tela.classList.toggle("esc-150", C.escala === 150);
  tela.classList.toggle("alto-contraste", C.contraste);
  lupa(C.lupa);
  const w = $("#b-wifi"); if (w) { const st = C.wifi && C.rede ? 3 : C.wifi ? 1 : 0; w.innerHTML = icoWifi(st); w.title = C.rede ? "Wi-Fi: conectado em " + C.rede : C.wifi ? "Wi-Fi ligado, sem conexão" : "Wi-Fi desligado"; w.setAttribute("aria-label", w.title); }
  const s = $("#b-som"); if (s) { s.innerHTML = icoSom(C.mudo ? 0 : C.volume); s.title = C.mudo || !C.volume ? "Som: sem som" : `Som: volume ${C.volume}%`; s.setAttribute("aria-label", s.title); }
}
const icoWifi = st => `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M2 9a15 15 0 0 1 20 0" fill="none" stroke="${st >= 3 ? "#1d1d1b" : "#aaa"}" stroke-width="2.2" stroke-linecap="round"/><path d="M5.5 12.5a10 10 0 0 1 13 0" fill="none" stroke="${st >= 2 || st === 3 ? "#1d1d1b" : "#aaa"}" stroke-width="2.2" stroke-linecap="round"/><path d="M9 16a5 5 0 0 1 6 0" fill="none" stroke="${st >= 1 ? "#1d1d1b" : "#aaa"}" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="19.5" r="1.6" fill="#1d1d1b"/>${st === 0 ? '<path d="M4 4l16 16" stroke="#c0392b" stroke-width="2.4"/>' : ""}</svg>`;
const icoSom = v => `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z" fill="#1d1d1b"/>${v ? `<path d="M15.5 9a4 4 0 0 1 0 6" fill="none" stroke="#1d1d1b" stroke-width="2"/>${v > 50 ? '<path d="M18 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="#1d1d1b" stroke-width="2"/>' : ""}` : '<path d="M16 9l5 6M21 9l-5 6" stroke="#c0392b" stroke-width="2.2"/>'}</svg>`;
/* lupa: amplia a tela em volta do ponteiro */
let lupaOn = false;
function moveLupa(e) { const r = tela.getBoundingClientRect(); tela.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`; }
function lupa(on) {
  if (on === lupaOn) return; lupaOn = on;
  tela.classList.toggle("com-lupa", on);
  if (on) { tela.style.transform = "scale(1.6)"; document.addEventListener("pointermove", moveLupa); }
  else { tela.style.transform = ""; tela.style.transformOrigin = ""; document.removeEventListener("pointermove", moveLupa); }
  let b = $("#lupa-barra");
  if (on && !b) { b = document.createElement("div"); b.id = "lupa-barra"; b.innerHTML = 'Lupa ligada · <button type="button">Desligar a lupa</button>'; document.body.appendChild(b); b.querySelector("button").onclick = () => { C.lupa = false; aplicar(); marca("lupa", { on: false }); redesenharCfg(); }; }
  if (!on && b) b.remove();
}
/* narrador: lê em voz alta o que é tocado */
tela.addEventListener("click", e => {
  if (!C.narrador || !window.speechSynthesis) return;
  const el = e.target.closest("button,a,input,label,h1,h2,h3,p,li,[title]"); if (!el) return;
  const t = (el.getAttribute("aria-label") || el.getAttribute("title") || el.textContent || "").trim().slice(0, 120); if (!t) return;
  try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = "pt-BR"; u.volume = C.mudo ? 0 : C.volume / 100; speechSynthesis.speak(u); } catch (er) {}
}, true);

/* ---------- janela de Configurações ---------- */
const SECOES = [
  ["sistema", "Sistema", "Tela, som e armazenamento"],
  ["rede", "Rede e internet", "Wi-Fi"],
  ["personalizar", "Personalização", "Papel de parede"],
  ["hora", "Hora e idioma", "Data, hora e teclado"],
  ["acess", "Acessibilidade", "Texto, lupa, contraste, narrador"],
  ["priv", "Privacidade e segurança", "Permissões dos aplicativos"],
  ["disp", "Bluetooth e dispositivos", "Impressoras"],
  ["update", "Windows Update", "Atualizações"],
  ["sobre", "Sobre", "Hardware e sistema deste computador"]
];
let JC = null;
function abrirConfig(sec) {
  if (JC && K.JAN.includes(JC)) { K.focar && K.focar(JC); JC.sec = sec || JC.sec; redesenharCfg(); return JC; }
  const larg = tela.clientWidth < 1150 ? Math.min(640, tela.clientWidth - 40) : 800;
  const j = criarJanela("config", "Configurações", larg, 520); JC = j;
  if (larg < 800 && j.el) j.el.style.left = "6px"; j.sec = sec || "sistema";
  marca("abriu-config");
  j.corpo.innerHTML = `<div class="cfg"><nav class="cfg-menu">${SECOES.map(([id, n]) => `<button data-s="${id}">${n}</button>`).join("")}</nav><div class="cfg-pg"></div></div>`;
  j.corpo.querySelector(".cfg-menu").onclick = e => { const b = e.target.closest("[data-s]"); if (!b) return; j.sec = b.dataset.s; marca("config-secao", { secao: j.sec }); redesenharCfg(); };
  redesenharCfg();
  return j;
}
const tog = (k, on, rot, sub = "") => `<div class="cfg-linha"><div><b>${rot}</b>${sub ? `<small>${sub}</small>` : ""}</div><button class="cfg-tog ${on ? "on" : ""}" data-t="${k}" role="switch" aria-checked="${on}" aria-label="${esc(rot)}"><i></i></button></div>`;
const faixa = (k, v, rot, min = 0, max = 100, step = 1) => `<div class="cfg-linha"><div><b>${rot}</b><small><span data-v="${k}">${v}</span>${k === "volume" || k === "brilho" ? "%" : ""}</small></div><input type="range" min="${min}" max="${max}" step="${step}" value="${v}" data-r="${k}" aria-label="${esc(rot)}"></div>`;
function pagina(sec) {
  const tit = (SECOES.find(s => s[0] === sec) || [])[1];
  if (sec === "sistema") return `<h2>${tit}</h2><h3>Tela</h3>${faixa("brilho", C.brilho, "Brilho", 10, 100)}<h3>Som</h3>${faixa("volume", C.volume, "Volume")}${tog("mudo", C.mudo, "Sem som (mudo)")}<h3>Armazenamento</h3><div class="cfg-linha"><div><b>Disco (C:)</b><small>38 GB usados de 128 GB</small></div><div class="cfg-barra"><i style="width:30%"></i></div></div>`;
  if (sec === "rede") return `<h2>${tit}</h2>${tog("wifi", C.wifi, "Wi-Fi", C.rede ? "Conectado em " + esc(C.rede) : C.wifi ? "Escolha uma rede" : "Desligado")}
    ${C.wifi ? `<div class="cfg-redes">${REDES.map(r => `<div class="cfg-rede ${C.rede === r.id ? "on" : ""}"><span class="sinal s${r.forca}" aria-hidden="true"><i></i><i></i><i></i></span><div><b>${esc(r.id)}</b><small>${C.rede === r.id ? "Conectado" : r.prot ? "Protegida por senha" : "Aberta: qualquer pessoa pode ver o que passa nela"}</small></div>${C.rede === r.id ? '<button data-desc>Desconectar</button>' : `<button data-con="${esc(r.id)}">Conectar</button>`}</div>`).join("")}</div>` : ""}`;
  if (sec === "personalizar") return `<h2>${tit}</h2><div class="cfg-linha"><div><b>Papel de parede</b><small>A imagem que fica atrás dos ícones da área de trabalho</small></div><button data-a="fundo">Escolher</button></div>`;
  if (sec === "hora") return `<h2>${tit}</h2>${tog("horaAuto", C.horaAuto, "Acertar a hora automaticamente", "Fuso horário: Brasília (UTC−03:00)")}
    <div class="cfg-linha"><div><b>Teclado</b><small>O desenho do teclado do computador da escola é o português (Brasil) ABNT2, com a tecla Ç</small></div><select data-sel="teclado" aria-label="Teclado"><option value="pt-BR" ${C.teclado === "pt-BR" ? "selected" : ""}>Português (Brasil) ABNT2</option><option value="en-US" ${C.teclado === "en-US" ? "selected" : ""}>Inglês (Estados Unidos)</option></select></div>`;
  if (sec === "acess") return `<h2>${tit}</h2><p class="cfg-sub">Ajustes para enxergar, ouvir e usar o computador com mais conforto.</p>
    <div class="cfg-linha"><div><b>Tamanho do texto</b><small>Deixa letras e ícones maiores</small></div><select data-sel="escala" aria-label="Tamanho do texto">${[100, 125, 150].map(v => `<option value="${v}" ${C.escala === v ? "selected" : ""}>${v}%</option>`).join("")}</select></div>
    ${tog("lupa", C.lupa, "Lupa", "Amplia a parte da tela onde está o ponteiro")}${tog("contraste", C.contraste, "Alto contraste", "Cores mais fortes, para quem enxerga pouco")}${tog("narrador", C.narrador, "Narrador", "Lê em voz alta o que você toca")}`;
  if (sec === "priv") return `<h2>${tit}</h2><p class="cfg-sub">Cada aplicativo só deve ter as permissões de que precisa.</p>${APPS_PRIV.map(([id, n]) => `<h3>${n}</h3>${[["localizacao", "Localização"], ["camera", "Câmera"], ["microfone", "Microfone"]].map(([p, pn]) => tog(`perm.${id}.${p}`, C.perm[id][p], pn)).join("")}`).join("")}`;
  if (sec === "disp") return `<h2>${tit}</h2><h3>Impressoras</h3>${C.impressoras.map(p => `<div class="cfg-linha"><div><b>${esc(p)}</b><small>${C.padrao === p ? "Padrão" : "Pronta"}</small></div>${C.padrao === p ? "" : `<button data-pad="${esc(p)}">Definir como padrão</button>`}</div>`).join("")}`;
  if (sec === "update") return `<h2>${tit}</h2><div class="cfg-linha"><div><b>${C.atualizado ? "Você está em dia" : "Há atualizações disponíveis"}</b><small>${C.atualizado ? "Última verificação: agora" : "Atualizações de segurança corrigem falhas que golpistas poderiam usar"}</small></div><button data-a="update" ${C.atualizado ? "disabled" : ""}>${C.atualizado ? "Atualizado" : "Baixar e instalar"}</button></div><div class="cfg-barra" id="up-barra" hidden><i></i></div>`;
  if (sec === "sobre") return `<h2>${tit}</h2><p class="cfg-sub">As peças (hardware) e o sistema (software) deste computador.</p>
    <h3>Hardware</h3>
    <div class="cfg-linha"><div><b>Processador</b><small>O \"cérebro\" que faz as contas</small></div><span>4 núcleos, 2,4 GHz</span></div>
    <div class="cfg-linha"><div><b>Memória RAM</b><small>Guarda o que está aberto agora; apaga ao desligar</small></div><span>8 GB</span></div>
    <div class="cfg-linha"><div><b>Armazenamento (SSD)</b><small>Guarda os arquivos mesmo desligado</small></div><span>128 GB (38 GB usados)</span></div>
    <div class="cfg-linha"><div><b>Placa de vídeo</b><small>Desenha as imagens na tela</small></div><span>Integrada ao processador</span></div>
    <h3>Software</h3>
    <div class="cfg-linha"><div><b>Sistema operacional</b><small>O programa principal, que faz o computador funcionar</small></div><span>Windows 11 (de treino)</span></div>
    <div class="cfg-linha"><div><b>Aplicativos instalados</b><small>Programas para tarefas: navegador, editor de texto, planilhas...</small></div><span>12</span></div>`;
  return "";
}
function redesenharCfg() {
  const j = JC; if (!j || !K.JAN.includes(j)) return;
  j.corpo.querySelectorAll(".cfg-menu [data-s]").forEach(b => b.classList.toggle("on", b.dataset.s === j.sec));
  const pg = j.corpo.querySelector(".cfg-pg"); pg.innerHTML = pagina(j.sec); ligarPg(pg);
}
function ligarPg(pg) {
  pg.querySelectorAll("[data-t]").forEach(b => b.onclick = () => {
    const k = b.dataset.t;
    if (k.startsWith("perm.")) { const [, app, p] = k.split("."); C.perm[app][p] = !C.perm[app][p]; marca("permissao", { app, perm: p, valor: C.perm[app][p] }); }
    else { C[k] = !C[k]; if (k === "wifi" && !C.wifi) C.rede = null; marca("config", { chave: k, valor: C[k] }); if (k === "lupa") marca("lupa", { on: C.lupa }); }
    aplicar(); redesenharCfg();
  });
  pg.querySelectorAll("[data-r]").forEach(r => {
    r.oninput = () => { C[r.dataset.r] = +r.value; const v = pg.querySelector(`[data-v="${r.dataset.r}"]`); if (v) v.textContent = r.value; aplicar(); };
    r.onchange = () => marca("config", { chave: r.dataset.r, valor: +r.value });
  });
  pg.querySelectorAll("[data-sel]").forEach(s => s.onchange = () => { const k = s.dataset.sel; C[k] = k === "escala" ? +s.value : s.value; marca("config", { chave: k, valor: C[k] }); aplicar(); if (k === "teclado" && C.teclado !== "pt-BR") aviso("Com o teclado em inglês, o Ç e os acentos mudam de lugar. Na escola, deixe em Português (Brasil) ABNT2."); });
  pg.querySelectorAll("[data-con]").forEach(b => b.onclick = () => conectar(REDES.find(r => r.id === b.dataset.con)));
  const d = pg.querySelector("[data-desc]"); if (d) d.onclick = () => { marca("desconectou", { rede: C.rede }); C.rede = null; aplicar(); redesenharCfg(); };
  pg.querySelectorAll("[data-pad]").forEach(b => b.onclick = () => { C.padrao = b.dataset.pad; marca("impressora-padrao", { nome: C.padrao }); redesenharCfg(); });
  const f = pg.querySelector('[data-a="fundo"]'); if (f) f.onclick = () => SIM.personalizar();
  const u = pg.querySelector('[data-a="update"]'); if (u) u.onclick = () => {
    u.disabled = true; u.textContent = "Baixando..."; const bar = pg.querySelector("#up-barra"); bar.hidden = false; let p = 0;
    const t = setInterval(() => { p += 20; bar.firstElementChild.style.width = p + "%"; if (p >= 100) { clearInterval(t); C.atualizado = true; marca("atualizou"); aviso("Atualizações instaladas. O computador está protegido."); redesenharCfg(); } }, 250);
  };
}
function conectar(r) {
  if (!r.prot) {
    return dialogo(`<h3>Rede aberta</h3><p><b>${esc(r.id)}</b> não tem senha. Numa rede aberta, outras pessoas podem ver o que passa por ela. Não entre em banco nem digite senhas usando esta rede.</p><div class="bts"><button data-f>Cancelar</button><button class="pri" data-x>Conectar mesmo assim</button></div>`, (dl, fe) => { dl.querySelector("[data-f]").onclick = fe; dl.querySelector("[data-x]").onclick = () => { fe(); C.rede = r.id; marca("conectou-wifi", { rede: r.id, aberta: true }); aplicar(); redesenharCfg(); }; });
  }
  dialogo(`<h3>Conectar em ${esc(r.id)}</h3><p>Digite a senha da rede (chave de segurança).</p><input type="password" class="cfg-senha" aria-label="Senha da rede" style="width:100%;min-height:40px;padding:6px 8px;border:1px solid #888;border-radius:4px;font-size:16px"><p class="cfg-erro" style="color:#c0392b;min-height:1em;margin:6px 0 0"></p><div class="bts"><button data-f>Cancelar</button><button class="pri" data-x>Conectar</button></div>`, (dl, fe) => {
    dl.querySelector("[data-f]").onclick = fe; const i = dl.querySelector(".cfg-senha"); ajustarEntrada && ajustarEntrada(i); setTimeout(() => i.focus(), 50);
    const ok = () => { if (i.value === r.senha) { fe(); C.rede = r.id; marca("conectou-wifi", { rede: r.id }); aviso(`Conectado em ${r.id}.`); aplicar(); redesenharCfg(); } else { marca("senha-wifi-errada", { rede: r.id }); dl.querySelector(".cfg-erro").textContent = "Senha incorreta. Confira letras maiúsculas e minúsculas."; } };
    dl.querySelector("[data-x]").onclick = ok; i.addEventListener("keydown", e => { if (e.key === "Enter") ok(); });
  });
}
EXT.config = sec => abrirConfig(sec);
K.abrirConfig = abrirConfig;

/* ---------- configurações rápidas (Wi-Fi e som na barra de tarefas) ---------- */
function rapidas() {
  let p = $("#rapidas"); if (p) { p.remove(); return; }
  p = document.createElement("div"); p.id = "rapidas"; tela.appendChild(p);
  const desenha = () => { p.innerHTML = `<div class="rp-bts"><button data-rt="wifi" class="${C.wifi ? "on" : ""}">Wi-Fi<small>${C.rede ? esc(C.rede) : C.wifi ? "sem conexão" : "desligado"}</small></button><button data-rt="lupa" class="${C.lupa ? "on" : ""}">Lupa</button><button data-rt="contraste" class="${C.contraste ? "on" : ""}">Contraste</button></div>
    <label>Brilho <input type="range" min="10" max="100" value="${C.brilho}" data-rr="brilho"></label><label>Volume <input type="range" min="0" max="100" value="${C.volume}" data-rr="volume"></label>
    <button class="rp-todas" data-todas>Todas as configurações</button>`;
    p.querySelectorAll("[data-rt]").forEach(b => b.onclick = () => { const k = b.dataset.rt; C[k] = !C[k]; if (k === "wifi" && !C.wifi) C.rede = null; marca("config", { chave: k, valor: C[k], rapida: true }); if (k === "lupa") marca("lupa", { on: C.lupa }); aplicar(); redesenharCfg(); desenha(); });
    p.querySelectorAll("[data-rr]").forEach(r => { r.oninput = () => { C[r.dataset.rr] = +r.value; aplicar(); }; r.onchange = () => { marca("config", { chave: r.dataset.rr, valor: +r.value, rapida: true }); redesenharCfg(); }; });
    p.querySelector("[data-todas]").onclick = () => { p.remove(); abrirConfig(C.wifi && !C.rede ? "rede" : "sistema"); };
  };
  desenha(); marca("abriu-rapidas");
}
K.EXT_POS.push(() => {
  const dir = $("#barra .dir"); if (!dir || $("#b-wifi")) return;
  const rel = $("#relogio");
  [["b-wifi", "Wi-Fi"], ["b-som", "Som"]].forEach(([id, t]) => { const b = document.createElement("button"); b.className = "bandeja"; b.id = id; b.textContent = t; b.onclick = rapidas; dir.insertBefore(b, rel); });
  aplicar();
});
EXT_RESET.push(() => { C = novoCfg(); const p = $("#rapidas"); if (p) p.remove(); if (window.speechSynthesis) try { speechSynthesis.cancel(); } catch (e) {} aplicar(); });

/* ---------- impressão ---------- */
K.imprimir = function (f) {
  marca("abriu-imprimir", { nome: f.nome }); dialogo(`<h3>Imprimir · ${esc(f.nome)}</h3>
    <div class="imp-grade">
      <label>Impressora<select data-i="imp">${C.impressoras.map(p => `<option ${p === C.padrao ? "selected" : ""}>${esc(p)}</option>`).join("")}</select></label>
      <label>Cópias<input type="number" min="1" max="50" value="1" data-i="copias"></label>
      <label>Páginas<select data-i="paginas"><option value="todas">Todas</option><option value="atual">Só a página atual</option></select></label>
      <label>Cor<select data-i="cor"><option value="cor">Colorido</option><option value="pb">Preto e branco</option></select></label>
      <label class="imp-fv"><input type="checkbox" data-i="fv"> Frente e verso (economiza papel)</label>
    </div>
    <div class="imp-prev" aria-hidden="true"><div></div></div>
    <div class="bts"><button data-f>Cancelar</button><button class="pri" data-x>Imprimir</button></div>`, (d, fe) => {
    d.querySelector("[data-f]").onclick = fe; const v = k => d.querySelector(`[data-i="${k}"]`);
    const prev = () => d.querySelector(".imp-prev div").style.filter = v("cor").value === "pb" ? "grayscale(1)" : "";
    v("cor").onchange = prev;
    d.querySelector("[data-x]").onclick = () => { const dados = { nome: f.nome, impressora: v("imp").value, copias: +v("copias").value || 1, paginas: v("paginas").value, cor: v("cor").value, fv: v("fv").checked }; fe(); marca("imprimiu", dados); aviso(`Enviado para ${dados.impressora}: ${dados.copias} ${dados.copias === 1 ? "cópia" : "cópias"}, ${dados.cor === "pb" ? "preto e branco" : "colorido"}.`); };
  });
};

/* ---------- páginas de treino do módulo 10 ---------- */
Object.assign(PAGINAS, {
  "grupodafamilia.exemplo/urgente": () => ({ t: "URGENTE!!! Repasse", h: `<div class="pg-msg"><p class="pg-de">Mensagem encaminhada várias vezes</p><h1>URGENTE!!! A partir do mês que vem, todo Pix acima de R$ 5.000 vai ser TAXADO pelo governo!!!</h1><p>Recebi de um amigo que trabalha no banco. Repasse para todos os grupos antes que apaguem!!!</p></div>
    <div class="pg-decide"><p><b>O que você vai fazer com esta mensagem?</b></p><button data-dec="compartilhar">Compartilhar com todos os grupos</button><button data-dec="checar">Não compartilhar e avisar que é falso</button></div>`,
    ligar: el => el.querySelectorAll("[data-dec]").forEach(b => b.onclick = () => { marca("decidiu", { acao: b.dataset.dec }); if (b.dataset.dec === "compartilhar") aviso("Espere! Antes de compartilhar, confira se a notícia é verdadeira numa agência de checagem."); else aviso("Boa decisão. Mande para o grupo o link da checagem."); }) }),
  "aosfatos.org/noticias/falso-pix-acima-de-5000-sera-taxado": () => ({ t: "É falso que Pix acima de R$ 5 mil será taxado · Aos Fatos (treino)", h: `<div class="pg-checa"><span class="selo">FALSO</span><h1>É falso que transferências por Pix acima de R$ 5 mil passarão a ser taxadas</h1><p>A agência de checagem Aos Fatos verificou essa mensagem e concluiu que ela é falsa. Na página de verdade, a agência explica de onde veio o boato e o que dizem as fontes oficiais.</p><p><small>Página de treino. A checagem de verdade está em aosfatos.org.</small></p></div>`, ligar: () => marca("leu-checagem") }),
  "atlasmacacu.com.br/patrimonios/lagoa-azul": () => ({ t: "Lagoa Azul · Patrimônios · Atlas Macacu", h: `<h1>Lagoa Azul</h1><p><i>(Página de treino com dados do Atlas Macacu.)</i></p><img src="../img/fotos/n22.webp" alt="Lagoa Azul, em Santa Fé" style="width:100%;max-width:520px;border-radius:6px"><p>Localidade: Santa Fé. Faz parte do circuito das águas do alto curso da bacia do rio Macacu: cachoeiras, corredeiras e poços esculpidos pelo rio sobre as rochas.</p><details class="pg-cred"><summary>Crédito da foto</summary><p>Foto cedida ao Atlas Macacu (@guiademacacu e Jâmerson Carvalho). Atlas Macacu, p. 50.</p><p>Para usar esta foto num trabalho, escreva o crédito junto dela.</p></details>`,
    ligar: el => { const d = el.querySelector(".pg-cred"); if (d) d.addEventListener("toggle", () => { if (d.open) marca("viu-credito"); }); } })
});
BUSCA.push(
  { u: "aosfatos.org/noticias/falso-pix-acima-de-5000-sera-taxado", min: 1, t: "É falso que Pix acima de R$ 5 mil será taxado | Aos Fatos", d: "Agência de checagem verificou a mensagem que circula nos grupos.", k: "pix taxado taxa 5000 5 mil imposto governo boato falso checagem transferencia" },
  { u: "grupodafamilia.exemplo/urgente", min: 2, t: "URGENTE!!! Pix vai ser taxado!!! Repasse", d: "Mensagem encaminhada várias vezes. Repasse para todos!!!", k: "pix taxado urgente repasse 5000" },
  { u: "atlasmacacu.com.br/patrimonios/lagoa-azul", min: 1, t: "Lagoa Azul · Patrimônios · Atlas Macacu", d: "Foto, localização e informações da Lagoa Azul, em Santa Fé.", k: "lagoa azul santa fe patrimonio foto cachoeira" }
);
});
