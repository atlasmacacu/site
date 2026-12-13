// ===== MINIJOGOS DAS TAREFAS (20 a 40 segundos cada) =====
// Cada minijogo recebe a caixa onde desenhar e devolve uma promessa: true = concluído, false = fechou antes.
const IMG = "../expedicao/img/";
const sorteia = l => l[Math.floor(Math.random() * l.length)];
const embaralha = l => { const r = l.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const espera = ms => new Promise(r => setTimeout(r, ms));

// pergunta de escolha (usada em vários minijogos): fica até acertar
function escolha(el, titulo, texto, op, aoErrar) {
  return new Promise(res => {
    const ops = embaralha(op.map((o, i) => ({ ...o, i })));
    el.innerHTML = `<h4>${esc(titulo)}</h4><p>${esc(texto)}</p><div class="mj-ops">${ops.map(o => `<button data-i="${o.i}">${esc(o.t)}</button>`).join("")}</div><p class="mj-ret"></p>`;
    el.querySelectorAll("[data-i]").forEach(b => b.onclick = () => {
      const o = op[+b.dataset.i]; el.querySelector(".mj-ret").textContent = o.ret || ""; el.querySelector(".mj-ret").className = "mj-ret " + (o.ok ? "ok" : "erro");
      if (o.ok) { el.querySelectorAll("[data-i]").forEach(x => x.disabled = true); b.classList.add("ok"); setTimeout(() => res(true), 1400); }
      else { b.classList.add("erro"); b.disabled = true; aoErrar && aoErrar(); }
    });
  });
}
// canvas que acompanha o tamanho da caixa
function tela(el, alt = 300) {
  el.innerHTML = `<canvas class="mj-cv"></canvas><p class="mj-dica"></p>`;
  const cv = el.querySelector("canvas"), w = Math.min(520, el.clientWidth || 520); cv.width = w * 2; cv.height = alt * 2; cv.style.width = w + "px"; cv.style.height = alt + "px";
  const c = cv.getContext("2d"); c.scale(2, 2);
  const ponto = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * w / r.width, (e.clientY - r.top) * alt / r.height]; };
  return { cv, c, w, h: alt, ponto, dica: t => el.querySelector(".mj-dica").textContent = t };
}
const emoji = (c, e, x, y, s) => { c.font = `${s}px 'Noto Color Emoji','Apple Color Emoji','Segoe UI Emoji',sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(e, x, y); };

export const MINIJOGOS = {
  // medir a qualidade da água: encher o frasco até a marca, pingar o reagente e ler a cor na legenda
  async frasco(el, o) {
    const T = tela(el, 280), { c, w, h } = T; let nivel = 0, segurando = false, fase = 0, gotas = 0, raf;
    const ruim = o.sujo, alvoCor = ruim ? "#7a5a2a" : "#3b8fd9";
    el.insertAdjacentHTML("beforeend", `<div class="mj-ops linha"><button class="mj-grande" id="mj-b">Segure para encher</button></div>`);
    const b = el.querySelector("#mj-b");
    const desenhar = () => {
      c.clearRect(0, 0, w, h); c.fillStyle = "#e8f2ea"; c.fillRect(0, 0, w, h);
      const fx = w / 2 - 50, fy = 40, fw = 100, fh = 200;
      c.fillStyle = "rgba(255,255,255,.7)"; c.strokeStyle = "#1d1d1b"; c.lineWidth = 3; c.beginPath(); c.roundRect(fx, fy, fw, fh, 14); c.fill(); c.stroke();
      const cor = fase >= 2 ? (gotas >= 3 ? alvoCor : "#9fc9e8") : "#9fc9e8";
      c.fillStyle = cor; c.fillRect(fx + 4, fy + fh - 4 - nivel * (fh - 8), fw - 8, nivel * (fh - 8));
      c.strokeStyle = "#e0782f"; c.setLineDash([6, 4]); c.beginPath(); c.moveTo(fx - 10, fy + fh * 0.22); c.lineTo(fx + fw + 10, fy + fh * 0.22); c.moveTo(fx - 10, fy + fh * 0.36); c.lineTo(fx + fw + 10, fy + fh * 0.36); c.stroke(); c.setLineDash([]);
      c.fillStyle = "#1d1d1b"; c.font = "700 13px Montserrat,sans-serif"; c.textAlign = "left"; c.fillText("marca", fx + fw + 14, fy + fh * 0.3);
      // legenda
      if (fase >= 2) { const L = [["Boa", "#3b8fd9"], ["Regular", "#d9c23b"], ["Ruim", "#7a5a2a"]]; L.forEach(([n, k], i) => { c.fillStyle = k; c.fillRect(20, 60 + i * 44, 34, 30); c.fillStyle = "#1d1d1b"; c.fillText(n, 60, 80 + i * 44); }); }
    };
    const laco = () => { if (fase === 0 && segurando) nivel = Math.min(1, nivel + 0.012); desenhar(); raf = requestAnimationFrame(laco); };
    laco(); T.dica("Encha o frasco com a água do rio até ficar entre as marcas laranjas.");
    return new Promise(res => {
      const solta = () => {
        segurando = false; if (fase !== 0) return;
        if (nivel >= 0.64 && nivel <= 0.78) { fase = 1; b.textContent = "Pingar reagente"; T.dica("Agora pingue 3 gotas do reagente."); }
        else if (nivel > 0.78) { nivel = 0; T.dica("Passou da marca! Esvazie e encha de novo, com calma."); }
      };
      b.onpointerdown = () => { if (fase === 0) segurando = true; else if (fase === 1) { gotas++; if (gotas >= 3) { fase = 2; b.style.display = "none"; mostrarLeitura(); } } };
      b.onpointerup = b.onpointerleave = solta;
      const mostrarLeitura = () => {
        T.dica("Compare a cor da água com a legenda. Como está a água?");
        el.insertAdjacentHTML("beforeend", `<div class="mj-ops linha"><button data-q="boa">Boa</button><button data-q="regular">Regular</button><button data-q="ruim">Ruim</button></div>`);
        el.querySelectorAll("[data-q]").forEach(x => x.onclick = () => { const certo = (x.dataset.q === "ruim") === !!ruim && (x.dataset.q !== "regular"); if (certo) { cancelAnimationFrame(raf); x.classList.add("ok"); T.dica(ruim ? "Água suja: tem lixo neste rio! Avise os outros Guardiões." : "Água de boa qualidade. Registro feito!"); setTimeout(() => res(true), 1200); } else { x.classList.add("erro"); x.disabled = true; } });
      };
      el._cancelar = () => { cancelAnimationFrame(raf); res(false); };
    });
  },

  // separar o lixo: toque no item e depois na lixeira certa
  async separar(el, o) {
    const ITENS = [["🍾", "Garrafa de vidro", "rec"], ["🥫", "Lata", "rec"], ["📦", "Caixa de papelão", "rec"], ["🧴", "Garrafa PET", "rec"], ["📰", "Jornal", "rec"], ["🍌", "Casca de banana", "org"], ["🍎", "Resto de maçã", "org"], ["🥚", "Casca de ovo", "org"], ["🧻", "Papel higiênico usado", "rej"], ["🩹", "Curativo usado", "rej"]];
    const n = o.sujo ? 8 : 6, itens = embaralha(ITENS).slice(0, n);
    el.innerHTML = `<p class="mj-dica">Recolha o lixo do rio e separe para a coleta seletiva: toque num item e depois na lixeira certa.</p>
      <div class="mj-itens">${itens.map((it, i) => `<button class="mj-item" data-i="${i}" title="${esc(it[1])}"><span>${it[0]}</span><small>${esc(it[1])}</small></button>`).join("")}</div>
      <div class="mj-lixeiras"><button data-l="rec" class="lx rec">♻️ Recicláveis</button><button data-l="org" class="lx org">🍂 Orgânico</button><button data-l="rej" class="lx rej">🗑️ Rejeito</button></div>`;
    let sel = null, feitos = 0;
    return new Promise(res => {
      el.querySelectorAll(".mj-item").forEach(b => b.onclick = () => { el.querySelectorAll(".mj-item").forEach(x => x.classList.remove("sel")); sel = b; b.classList.add("sel"); });
      el.querySelectorAll("[data-l]").forEach(l => l.onclick = () => {
        if (!sel) return; const it = itens[+sel.dataset.i];
        if (it[2] === l.dataset.l) { sel.classList.add("feito"); sel.disabled = true; sel = null; feitos++; l.classList.add("pulsa"); setTimeout(() => l.classList.remove("pulsa"), 300);
          if (feitos >= n) { el.querySelector(".mj-dica").textContent = "Tudo separado! O reciclável vai para a triagem da coleta seletiva."; setTimeout(() => res(true), 1100); } }
        else { sel.classList.add("treme"); setTimeout(() => sel && sel.classList.remove("treme"), 400); el.querySelector(".mj-dica").textContent = `${it[1]} não vai nessa lixeira.`; }
      });
      el._cancelar = () => res(false);
    });
  },

  // plantar mudas na faixa de mata ciliar: toque dentro da faixa, perto do rio
  async plantar(el, o) {
    const T = tela(el, 300), { c, w, h, cv } = T, mudas = [], N = 4, rx = w / 2;
    const des = () => {
      c.fillStyle = "#cfe0a8"; c.fillRect(0, 0, w, h);
      c.fillStyle = "rgba(60,140,60,.28)"; c.fillRect(rx - 120, 0, 240, h);
      c.fillStyle = "#3f7fbf"; c.beginPath(); c.moveTo(rx - 26, 0); for (let y = 0; y <= h; y += 10) c.lineTo(rx - 26 + Math.sin(y / 30) * 8, y); for (let y = h; y >= 0; y -= 10) c.lineTo(rx + 26 + Math.sin(y / 30) * 8, y); c.fill();
      c.strokeStyle = "#2f6b3f"; c.setLineDash([8, 6]); c.lineWidth = 2; c.strokeRect(rx - 120, 2, 240, h - 4); c.setLineDash([]);
      c.fillStyle = "#1d1d1b"; c.font = "700 12px Montserrat,sans-serif"; c.textAlign = "center"; c.fillText("APP", rx - 75, 16); c.fillText("APP", rx + 75, 16);
      for (const [x, y] of mudas) emoji(c, "🌱", x, y, 28);
      emoji(c, "🐄", 30, h - 40, 30); emoji(c, "🏠", w - 30, 40, 30);
    };
    des(); T.dica(`Plante ${N} mudas nas margens, dentro da faixa protegida (${mudas.length}/${N}).`);
    return new Promise(res => {
      cv.onpointerdown = e => {
        const [x, y] = T.ponto(e), d = Math.abs(x - rx);
        if (d < 32) return T.dica("Aí é o rio! Plante na margem.");
        if (d > 120) return T.dica("Longe demais: a mata ciliar fica na beira do rio, dentro da faixa.");
        if (mudas.some(([a, b]) => Math.hypot(a - x, b - y) < 30)) return T.dica("Deixe espaço entre as mudas.");
        mudas.push([x, y]); des(); T.dica(`Plante ${N} mudas nas margens, dentro da faixa protegida (${mudas.length}/${N}).`);
        if (mudas.length >= N) { T.dica("Mudas plantadas! As raízes vão segurar a margem do rio."); setTimeout(() => res(true), 1100); }
      };
      el._cancelar = () => res(false);
    });
  },

  // registrar as rochas: classificar as amostras
  async rochas(el) {
    const A = embaralha([["c3_gnaisse.jpg", "Gnaisse com faixas claras e escuras", "met"], ["c3_granito.jpg", "Granito com cristais", "ign"], ["c3_sienito.jpg", "Sienito do Soarinho", "ign"], ["c3_areia.jpg", "Areia do vale do rio", "sed"]]);
    el.innerHTML = `<p class="mj-dica">Toque numa amostra e depois no tipo de rocha.</p><div class="mj-itens rochas">${A.map((a, i) => `<button class="mj-item foto" data-i="${i}"><img src="${IMG}${a[0]}" alt=""><small>${esc(a[1])}</small></button>`).join("")}</div>
      <div class="mj-lixeiras"><button data-l="met" class="lx">Metamórfica</button><button data-l="ign" class="lx">Ígnea</button><button data-l="sed" class="lx">Sedimento</button></div>`;
    let sel = null, feitos = 0;
    return new Promise(res => {
      el.querySelectorAll(".mj-item").forEach(b => b.onclick = () => { el.querySelectorAll(".mj-item").forEach(x => x.classList.remove("sel")); sel = b; b.classList.add("sel"); });
      el.querySelectorAll("[data-l]").forEach(l => l.onclick = () => {
        if (!sel) return; const a = A[+sel.dataset.i];
        if (a[2] === l.dataset.l) { sel.classList.add("feito"); sel.disabled = true; sel = null; if (++feitos >= A.length) { el.querySelector(".mj-dica").textContent = "Registro completo! O gnaisse da Pedra do Colégio é a rocha mais antiga do município."; setTimeout(() => res(true), 1300); } }
        else { el.querySelector(".mj-dica").textContent = a[2] === "met" ? "Dica: o gnaisse mudou com calor e pressão, sem derreter." : a[2] === "sed" ? "Dica: a areia são fragmentos levados pela erosão." : "Dica: o granito e o sienito vieram do magma."; sel.classList.add("treme"); setTimeout(() => sel && sel.classList.remove("treme"), 400); }
      });
      el._cancelar = () => res(false);
    });
  },

  // conter a erosão: escolher o que colocar em cada sulco da encosta
  async encosta(el) {
    const T = tela(el, 240), { c, w, h, cv } = T, sulcos = [[w * 0.25, 110], [w * 0.5, 150], [w * 0.75, 120]], feito = [null, null, null];
    el.insertAdjacentHTML("beforeend", `<div class="mj-ops linha"><button data-f="veg">🌿 Vegetação</button><button data-f="can">🪨 Canaleta</button><button data-f="ent">🧱 Entulho</button></div>`);
    let ferr = null;
    const des = () => {
      c.fillStyle = "#cfe6f2"; c.fillRect(0, 0, w, h); c.fillStyle = "#a9763f"; c.beginPath(); c.moveTo(0, h); c.lineTo(0, 60); c.lineTo(w, 200); c.lineTo(w, h); c.fill();
      emoji(c, "🏠", w - 40, 190, 34);
      sulcos.forEach(([x, y], i) => { c.strokeStyle = "#5b3b1f"; c.lineWidth = 6; c.beginPath(); c.moveTo(x - 6, y - 30); c.lineTo(x + 6, y + 30); c.stroke(); if (feito[i]) emoji(c, feito[i] === "veg" ? "🌿" : "🪨", x, y, 32); else { c.strokeStyle = "#e0782f"; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 24, 0, 7); c.stroke(); } });
    };
    des(); T.dica("Escolha uma ferramenta e toque num sulco da encosta.");
    return new Promise(res => {
      el.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { el.querySelectorAll("[data-f]").forEach(x => x.classList.remove("sel")); b.classList.add("sel"); ferr = b.dataset.f; });
      cv.onpointerdown = e => {
        const [x, y] = T.ponto(e), i = sulcos.findIndex(([a, b]) => Math.hypot(a - x, b - y) < 34); if (i < 0) return; if (!ferr) return T.dica("Primeiro escolha uma ferramenta.");
        if (ferr === "ent") return T.dica("Entulho acumula água e pesa no barranco: aumenta o risco de deslizamento!");
        feito[i] = ferr; des();
        if (feito.every(Boolean)) { T.dica("Encosta mais segura: raízes seguram o solo e a água da chuva escoa pelas canaletas."); setTimeout(() => res(true), 1300); }
      };
      el._cancelar = () => res(false);
    });
  },

  // conter as retroescavadeiras: parar as máquinas e escolher a regra certa
  async retro(el, o) {
    const T = tela(el, 240), { c, w, h, cv } = T; let raf;
    const maq = [0, 1, 2].map(i => ({ x: 60 + i * 150, y: 80 + (i % 2) * 70, v: 30 + i * 12, dir: i % 2 ? -1 : 1, toques: 0 }));
    const laco = () => {
      c.fillStyle = "#d9c28f"; c.fillRect(0, 0, w, h); c.fillStyle = "#5d8fbf"; c.fillRect(0, 95, w, 70);
      for (const m of maq) { if (m.toques < 3) { m.x += m.v * m.dir / 60; if (m.x < 30 || m.x > w - 30) m.dir *= -1; } emoji(c, m.toques >= 3 ? "🚫" : "🚜", m.x, m.y, 40); if (m.toques >= 3) { c.fillStyle = "#c0392b"; c.font = "800 12px Montserrat"; c.textAlign = "center"; c.fillText("EMBARGADA", m.x, m.y + 30); } }
      raf = requestAnimationFrame(laco);
    };
    laco(); T.dica("Toque 3 vezes em cada retroescavadeira para embargar a extração irregular.");
    return new Promise(res => {
      cv.onpointerdown = e => { const [x, y] = T.ponto(e), m = maq.find(m => m.toques < 3 && Math.hypot(m.x - x, m.y - y) < 32); if (!m) return; m.toques++;
        if (maq.every(m => m.toques >= 3)) { cancelAnimationFrame(raf); setTimeout(async () => { const ok = await escolha(el, "Extração de areia", "A areia das construções sai, em parte, dos sedimentos do vale do rio Guapiaçu. Para tirar areia dentro da lei, a empresa precisa:", [
          { t: "De licença ambiental e de um plano para recuperar a área depois", ok: true, ret: "Isso! A extração precisa de licença do órgão ambiental e da obrigação de recuperar a área." },
          { t: "Só de máquinas e caminhões", ok: false, ret: "Não basta: sem licença, a extração é ilegal e pode destruir o rio e as matas." },
          { t: "De tirar a areia do leito do rio, onde é mais fácil", ok: false, ret: "Tirar areia do leito muda o rio e aumenta a erosão das margens." }]); res(ok); }, 500); } };
      el._cancelar = () => { cancelAnimationFrame(raf); res(false); };
    });
  },

  // ler a estação meteorológica: ligar cada instrumento ao que ele mede
  async estacao(el) {
    const I = embaralha([["🌡️", "Termômetro", "Temperatura do ar"], ["🌧️", "Pluviômetro", "Chuva (mm)"], ["🎐", "Biruta", "Direção do vento"], ["💧", "Higrômetro", "Umidade do ar"]]);
    const medidas = embaralha(I.map(i => i[2]));
    el.innerHTML = `<p class="mj-dica">Anote a leitura: toque num instrumento e depois no que ele mede.</p><div class="mj-pares"><div>${I.map((i, k) => `<button class="mj-item" data-i="${k}"><span>${i[0]}</span><small>${i[1]}</small></button>`).join("")}</div><div>${medidas.map(m => `<button class="lx" data-m="${esc(m)}">${esc(m)}</button>`).join("")}</div></div>`;
    let sel = null, feitos = 0;
    return new Promise(res => {
      el.querySelectorAll(".mj-item").forEach(b => b.onclick = () => { el.querySelectorAll(".mj-item").forEach(x => x.classList.remove("sel")); sel = b; b.classList.add("sel"); });
      el.querySelectorAll("[data-m]").forEach(m => m.onclick = () => { if (!sel) return; const i = I[+sel.dataset.i];
        if (i[2] === m.dataset.m) { sel.classList.add("feito"); sel.disabled = true; m.classList.add("ok"); m.disabled = true; sel = null; if (++feitos >= I.length) { el.querySelector(".mj-dica").textContent = "Leitura anotada! As medições de muitos anos definem o clima de um lugar."; setTimeout(() => res(true), 1200); } }
        else { sel.classList.add("treme"); setTimeout(() => sel && sel.classList.remove("treme"), 400); } });
      el._cancelar = () => res(false);
    });
  },

  // soltar o balão: encher até a faixa verde e acompanhar a temperatura caindo com a altitude
  async balao(el) {
    const T = tela(el, 280), { c, w, h } = T; let v = 0, seg = false, solto = false, alt = 0, raf;
    el.insertAdjacentHTML("beforeend", `<div class="mj-ops linha"><button class="mj-grande" id="mj-b">Segure para encher</button></div>`);
    const b = el.querySelector("#mj-b");
    const laco = () => {
      if (seg && !solto) v = Math.min(1.15, v + 0.01);
      if (solto) alt = Math.min(1, alt + 0.006);
      c.fillStyle = `rgb(${200 - alt * 80},${225 - alt * 60},${242})`; c.fillRect(0, 0, w, h);
      const r = 18 + v * 40, y = h - 60 - r - alt * (h - 2 * r - 30);
      c.fillStyle = "#f2f2f2"; c.strokeStyle = "#999"; c.lineWidth = 2; c.beginPath(); c.arc(w / 2, y, r, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(w / 2, y + r); c.lineTo(w / 2, y + r + 26); c.stroke(); c.fillStyle = "#e0782f"; c.fillRect(w / 2 - 6, y + r + 26, 12, 9);
      // medidor
      c.fillStyle = "#ddd"; c.fillRect(20, 40, 18, 200); c.fillStyle = "#89ad52"; c.fillRect(20, 40 + 200 * (1 - 0.92), 18, 200 * 0.14); c.fillStyle = "#1d1d1b"; c.fillRect(16, 40 + 200 * (1 - Math.min(1, v / 1.1)), 26, 3);
      const tAlt = Math.round(alt * 2000), temp = (27 - tAlt * 0.006).toFixed(1).replace(".", ",");
      if (solto) { c.fillStyle = "#1d1d1b"; c.font = "800 16px Montserrat"; c.textAlign = "right"; c.fillText(`${tAlt.toLocaleString("pt-BR")} m · ${temp} °C`, w - 14, 30); }
      raf = requestAnimationFrame(laco);
      if (solto && alt >= 1) { cancelAnimationFrame(raf); T.dica("Subindo 2.000 m, a temperatura caiu cerca de 12 °C: quanto mais alto, mais frio!"); setTimeout(() => el._fim(true), 1600); }
    };
    laco(); T.dica("Encha o balão até a faixa verde e solte.");
    return new Promise(res => {
      el._fim = res;
      b.onpointerdown = () => { if (!solto) seg = true; };
      b.onpointerup = b.onpointerleave = () => { if (!seg) return; seg = false; const k = v / 1.1; if (k >= 0.92 && k <= 1.06) { solto = true; b.style.display = "none"; T.dica("Balão solto! Veja a temperatura medida pela sonda."); } else if (k > 1.06) { v = 0; T.dica("Estourou de tão cheio! Tente de novo."); } else T.dica("Ainda vazio demais. Continue enchendo."); };
      el._cancelar = () => { cancelAnimationFrame(raf); res(false); };
    });
  },

  // acionar a sirene da Defesa Civil
  async sirene(el) {
    el.innerHTML = `<p class="mj-dica">Chove forte há horas. Ligue a sirene e oriente a população.</p><div class="mj-ops linha"><button class="mj-grande" id="mj-s">🚨 Ligar a sirene</button></div>`;
    return new Promise(res => {
      el.querySelector("#mj-s").onclick = async () => {
        el.querySelector("#mj-s").textContent = "🚨 Sirene tocando…"; await espera(900);
        const ok = await escolha(el, "Aviso da Defesa Civil", "A sirene tocou no bairro. O que a família deve fazer?", [
          { t: "Sair de casa e ir para o ponto de apoio indicado", ok: true, ret: "Isso! A sirene avisa que o risco é alto: o lugar seguro é o ponto de apoio." },
          { t: "Ficar em casa até a chuva passar", ok: false, ret: "Ficar numa área de risco durante a chuva forte é muito perigoso." },
          { t: "Subir a encosta para ver se a terra está descendo", ok: false, ret: "Nunca vá ver de perto: a corrida de massa desce muito rápido." }]);
        res(ok);
      };
      el._cancelar = () => res(false);
    });
  },

  // fazer o aceiro: arraste o dedo na faixa entre o fogo e a mata para limpar a vegetação
  async aceiro(el) {
    const T = tela(el, 260), { c, w, h, cv } = T, NX = 6, NY = 10, cel = new Array(NX * NY).fill(1), x0 = w / 2 - 60, cw = 120 / NX, ch = h / NY;
    const des = () => {
      c.fillStyle = "#6f9a4a"; c.fillRect(0, 0, w, h); for (let i = 0; i < 9; i++) emoji(c, "🔥", 20 + (i % 3) * 30, 30 + Math.floor(i / 3) * 80, 26); for (let i = 0; i < 9; i++) emoji(c, "🌳", w - 30 - (i % 3) * 32, 30 + Math.floor(i / 3) * 80, 28);
      for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { c.fillStyle = cel[j * NX + i] ? "#7fae55" : "#b48a5a"; c.fillRect(x0 + i * cw, j * ch, cw + 0.5, ch + 0.5); if (cel[j * NX + i]) emoji(c, "🌾", x0 + i * cw + cw / 2, j * ch + ch / 2, 14); }
      c.strokeStyle = "#e0782f"; c.setLineDash([6, 4]); c.lineWidth = 2; c.strokeRect(x0, 1, 120, h - 2); c.setLineDash([]);
    };
    des(); T.dica("Arraste o dedo pela faixa tracejada para tirar a vegetação seca e fazer o aceiro.");
    return new Promise(res => {
      let arr = false; const limpa = e => { const [x, y] = T.ponto(e), i = Math.floor((x - x0) / cw), j = Math.floor(y / ch); for (const [a, b] of [[i, j], [i + 1, j], [i, j + 1]]) if (a >= 0 && a < NX && b >= 0 && b < NY) cel[b * NX + a] = 0; des();
        const resto = cel.filter(Boolean).length; if (resto <= NX * NY * 0.12) { arr = false; cv.onpointermove = null; T.dica("Aceiro pronto! Sem vegetação para queimar, o fogo não passa."); setTimeout(() => res(true), 1200); } };
      cv.onpointerdown = e => { arr = true; cv.setPointerCapture(e.pointerId); limpa(e); }; cv.onpointermove = e => { if (arr) limpa(e); }; cv.onpointerup = () => arr = false;
      el._cancelar = () => res(false);
    });
  },

  // apagar o fogo: toque nas chamas (na crise, precisa de mais um Guardião no local)
  async apagar(el, o) {
    const T = tela(el, 260), { c, w, h, cv } = T; let raf, apagadas = 0; const meta = o.crise ? 999 : 10;
    const ch = Array.from({ length: 7 }, () => ({ x: 30 + Math.random() * (w - 60), y: 40 + Math.random() * (h - 80), v: 1, s: 0.6 + Math.random() * 0.5 }));
    const laco = () => {
      c.fillStyle = "#4f6f3a"; c.fillRect(0, 0, w, h); for (let i = 0; i < 12; i++) emoji(c, "🌳", (i * 47) % w + 20, (i * 71) % h + 20, 26);
      for (const f of ch) { if (f.v < 1) f.v = Math.min(1, f.v + 0.004); emoji(c, "🔥", f.x, f.y, 20 + 30 * f.v * f.s); }
      raf = requestAnimationFrame(laco);
    };
    laco(); T.dica(o.crise ? "Apague as chamas! Na queimada, é preciso de 2 Guardiões juntos aqui." : "Toque nas chamas para jogar água.");
    return new Promise(res => {
      cv.onpointerdown = e => { const [x, y] = T.ponto(e), f = ch.find(f => f.v > 0.3 && Math.hypot(f.x - x, f.y - y) < 30); if (!f) return; f.v = 0; f.x = 30 + Math.random() * (w - 60); f.y = 40 + Math.random() * (h - 80); apagadas++; if (o.aoApagar) o.aoApagar();
        if (apagadas >= meta) { cancelAnimationFrame(raf); T.dica("Fogo apagado!"); setTimeout(() => res(true), 900); } };
      el._fim = v => { cancelAnimationFrame(raf); res(v); };
      el._cancelar = () => { cancelAnimationFrame(raf); res(false); };
    });
  },

  // conversar com os moradores sobre queimar lixo
  async conversa(el) {
    const P = [
      { t: "Fumaça no quintal", q: "O vizinho está queimando lixo no quintal. Qual argumento você usa?", op: [{ t: "A fumaça faz mal à respiração, principalmente de crianças e idosos", ok: true, ret: "Isso! A fumaça do lixo queimado tem gases e partículas que fazem mal à saúde." }, { t: "Queimar lixo é a melhor forma de acabar com ele", ok: false, ret: "Queimar não faz o lixo sumir: vira fumaça poluente e cinzas." }, { t: "A fumaça ajuda a chamar a chuva", ok: false, ret: "Fumaça não chama chuva; e no tempo seco o fogo pode escapar." }] },
      { t: "Tempo seco", q: "Outro vizinho diz: “é só um foguinho, não tem perigo”. Você responde:", op: [{ t: "No tempo seco, o fogo do quintal pode escapar e virar incêndio na mata", ok: true, ret: "Certo! Muitas queimadas acontecem em áreas de capoeira, perto das casas e dos pastos." }, { t: "Fogo pequeno nunca se espalha", ok: false, ret: "Com vento e vegetação seca, um fogo pequeno se espalha muito rápido." }, { t: "Se pegar fogo na mata, a chuva apaga sozinha", ok: false, ret: "No tempo seco pode não chover por semanas." }] },
      { t: "O que fazer com o lixo?", q: "A família pergunta o que fazer com o lixo, então. O melhor é:", op: [{ t: "Separar o lixo e deixar para a coleta ou a reciclagem", ok: true, ret: "Isso! Separar ajuda a reciclagem e evita a queima." }, { t: "Enterrar o lixo no fundo do quintal", ok: false, ret: "Enterrado, o lixo pode contaminar o solo e a água subterrânea." }, { t: "Jogar no rio, que leva embora", ok: false, ret: "O lixo no rio polui a água e entope a drenagem." }] },
    ];
    let cancel = false; el._cancelar = () => { cancel = true; el._res && el._res(false); };
    for (const p of embaralha(P).slice(0, 2)) { const ok = await Promise.race([escolha(el, p.t, p.q, p.op), new Promise(r => el._res = r)]); if (!ok || cancel) return false; }
    return true;
  },

  // desobstruir o afluente: tirar os montes de sedimento do canal
  async desobstruir(el) {
    const T = tela(el, 240), { c, w, h, cv } = T, montes = Array.from({ length: 7 }, (_, i) => ({ x: 50 + i * ((w - 100) / 6), y: 120 + Math.sin(i) * 20, n: 2 })); let raf, t = 0;
    const laco = () => {
      t += 0.05; c.fillStyle = "#cfe0a8"; c.fillRect(0, 0, w, h); const limpo = montes.filter(m => m.n <= 0).length / montes.length;
      c.fillStyle = limpo > 0.99 ? "#3f7fbf" : "#8a7a5a"; c.fillRect(0, 95, w, 50);
      for (const m of montes) if (m.n > 0) { c.fillStyle = "#a08050"; c.beginPath(); c.ellipse(m.x, m.y, 26, 12 + m.n * 5, 0, 0, 7); c.fill(); emoji(c, "🪨", m.x, m.y - 4, 18); }
      raf = requestAnimationFrame(laco);
    };
    laco(); T.dica("Toque nos montes de areia e terra para desobstruir o afluente.");
    return new Promise(res => {
      cv.onpointerdown = e => { const [x, y] = T.ponto(e), m = montes.find(m => m.n > 0 && Math.hypot(m.x - x, m.y - y) < 32); if (!m) return; m.n--;
        if (montes.every(m => m.n <= 0)) { T.dica("O afluente voltou a correr! Sem mata ciliar, a erosão traz sedimentos de novo."); setTimeout(() => { cancelAnimationFrame(raf); res(true); }, 1300); } };
      el._cancelar = () => { cancelAnimationFrame(raf); res(false); };
    });
  },
};

// Tarefa do Atlas: pergunta cuja resposta está no Atlas (impresso: página; digital: botão que abre a página)
export function perguntaAtlas(el, A, modo, abrirPagina) {
  return new Promise(res => {
    const ops = A.op.map((t, i) => ({ t, i }));
    el.innerHTML = `<div class="mj-atlas"><b>📖 Tarefa do Atlas</b><p>${esc(A.perg)}</p>
      <p class="fraco">${modo === "digital" ? "" : `Procure no Atlas impresso, p. ${A.pag} (${esc(A.onde)}).`}</p>
      ${modo === "digital" ? `<button class="mj-abrir">💻 Abrir no Atlas (p. ${A.pag})</button>` : ""}</div>
      <div class="mj-ops">${ops.map(o => `<button data-i="${o.i}">${esc(o.t)}</button>`).join("")}</div><p class="mj-ret"></p>`;
    const ab = el.querySelector(".mj-abrir"); if (ab) ab.onclick = () => abrirPagina(A.pag);
    el.querySelectorAll("[data-i]").forEach(b => b.onclick = () => {
      if (+b.dataset.i === A.ok) { b.classList.add("ok"); el.querySelector(".mj-ret").textContent = "Resposta certa! Tarefa do Atlas concluída."; el.querySelector(".mj-ret").className = "mj-ret ok"; setTimeout(() => res(true), 1000); }
      else { b.classList.add("erro"); b.disabled = true; el.querySelector(".mj-ret").textContent = `Não é essa. Confira no Atlas, p. ${A.pag}.`; el.querySelector(".mj-ret").className = "mj-ret erro"; }
    });
    el._cancelar = () => res(false);
  });
}
