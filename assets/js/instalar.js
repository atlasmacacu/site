/* Atlas Macacu — instalar cada jogo como um aplicativo (com ícone próprio)
 *
 * Uso (uma linha no <head> do jogo):
 *   <script src="../assets/js/instalar.js" data-jogo="ondefica" defer></script>
 *
 * O que faz, sem mexer no jogo, no login nem no ranking:
 *  - Mostra um botão discreto "Instalar" na tela inicial do jogo.
 *    Android/Chrome/Edge: instala com um toque. iPhone/iPad: mostra o passo a passo
 *    (Compartilhar › Adicionar à Tela de Início). Dentro do Instagram/Facebook: pede para abrir no navegador.
 *  - No mesmo painel: compartilhar o link do jogo e um convite para conhecer o Atlas Macacu.
 *  - Se faltar no jogo, coloca o manifest, o ícone e o modo app (útil para jogos novos).
 *  - Jogos com "divulgar": "nao" em data/apps.json ficam fora das buscas do Google (noindex).
 *    Para lançar um jogo, basta trocar para "sim" e, se quiser, colocar o card na aba "jogos".
 *
 * O jogo instalado abre o mesmo endereço do site (www.atlasmacacu.com.br/<jogo>/),
 * então usa o mesmo login "Quem está jogando?" e os mesmos rankings online.
 */
(() => {
  const eu = document.currentScript;
  const JOGO = eu?.dataset.jogo || location.pathname.split('/').filter(Boolean).pop() || '';
  const RAIZ = new URL('../../', eu?.src || location.href).href;           // raiz do site
  // data-jogo="app": botão do APP DO ATLAS (site inteiro), instalado a partir de /app/
  const ATLAS = JOGO === 'app';
  const NA_RAIZ = ATLAS && !/\/app\/?$/.test(location.pathname);   // no site comum: o botão leva para /app/
  const URL_JOGO = ATLAS ? RAIZ + 'app/' : new URL('./', location.href).href.split('?')[0];
  const ICONE = ATLAS ? RAIZ + 'assets/app/icone-192.png' : `${RAIZ}assets/app/jogos/${JOGO}-192.png`;
  // Ferramentas que não são jogos (ex.: participa): o painel fala em "app" em vez de "jogo"
  const FERRAMENTA = (eu?.dataset.tipo || '') === 'app';
  const OQUE = ATLAS ? 'o app do Atlas' : FERRAMENTA ? 'o app' : 'o jogo';
  const T = h => !FERRAMENTA ? h : h.replace(/Jogo gratuito do Atlas Macacu/g, 'Ferramenta gratuita do Atlas Macacu').replace(/Este jogo/g, 'Este app').replace(/este jogo/g, 'este app').replace(/O jogo/g, 'O app').replace(/o jogo/g, 'o app').replace(/do jogo/g, 'do app').replace(/no jogo/g, 'no app').replace(/jogando/g, 'usando').replace(/outros jogos/g, 'os jogos');
  const CHAVE_FECHADO = 'atlas_instalar_fechado_' + JOGO;

  // Onde o botão aparece em cada jogo (tela inicial). Jogos novos: aparece no canto inferior esquerdo.
  const TELAS = {
    ondefica: {menu: '#tela-inicio', pos: 'be'},
    palavras: {menu: '', pos: 'be', dentro: '.subtitulo'},
    travessia: {menu: '#tela-inicio', pos: 'be'},
    expedicao: {menu: '#tela-inicio', pos: 'be'},
    quemestapoluindo: {menu: '#tela-menu', pos: 'bd'},
    participa: {menu: '', pos: 'be', dentro: '#instalarAqui'},
    // jogos que ficavam com o botão aparecendo também no meio da partida (só a tela inicial mostra o botão)
    trilhadasesferas: {menu: '#tela-trilha', pos: 'be'},
    conquista: {menu: '#tela-mesa', pos: 'be'},
    corre: {menu: '#tela-menu', pos: 'be'},
    naometoque: {menu: '#menu', pos: 'be'},
    olhares: {menu: '#menu', pos: 'be'},
    mutirao: {menu: '#menu', pos: 'be'},
    app: {menu: '', pos: 'be', so: () => /^#?(inicio)?$/.test(location.hash)}   // site: só na página inicial
  };
  const CONF = TELAS[JOGO] || {menu: '', pos: 'be'};

  const ua = navigator.userAgent;
  const IOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const ANDROID = /Android/.test(ua);
  const MAC_SAFARI = !IOS && /Macintosh/.test(ua) && /Safari/.test(ua) && !/Chrome|Chromium|Edg|Firefox/.test(ua);
  const DENTRO_DE_APP = /Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|Line\/|LinkedInApp|Snapchat/i.test(ua);
  const EM_APP = matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches || navigator.standalone === true;
  // Em modo app, descobre QUAL app abriu: o do próprio jogo ou o app geral do Atlas Macacu.
  // Cada app abre pelo seu endereço inicial com ?origem=app; a janela guarda de onde começou.
  const CHAVE_APP = 'atlas_app_inicio';
  if (EM_APP && new URLSearchParams(location.search).get('origem') === 'app') { try { sessionStorage.setItem(CHAVE_APP, location.pathname); } catch (_) {} }
  let inicioApp = ''; try { inicioApp = sessionStorage.getItem(CHAVE_APP) || ''; } catch (_) {}
  const INSTALADO = ATLAS ? EM_APP : EM_APP && !!JOGO && inicioApp.replace(/\/+$/, '').endsWith('/' + JOGO);   // está no app deste jogo
  const NO_APP_ATLAS = EM_APP && !INSTALADO;                                                     // está dentro do app do Atlas

  let info = {titulo: document.title.split('|')[0].trim(), curto: '', divulgar: 'sim'};
  let pedido = null;
  let jaInstalado = false;   // o celular avisa se o app deste jogo já está instalado (Android/Chrome)   // evento beforeinstallprompt (Android/Chrome/Edge)

  /* ---------- cabeçalho do app (só se o jogo ainda não tiver) ---------- */
  function cabecalho() {
    if (ATLAS) return;
    const h = document.head, add = (tag, attrs) => { const e = document.createElement(tag); Object.assign(e, attrs); h.appendChild(e); };
    const ic = `${RAIZ}assets/app/jogos/${JOGO}`;
    if (!h.querySelector('link[rel=manifest]')) add('link', {rel: 'manifest', href: 'manifest.webmanifest'});
    if (!h.querySelector('link[rel=apple-touch-icon]')) add('link', {rel: 'apple-touch-icon', href: ic + '-apple.png'});
    if (!h.querySelector('link[rel=icon]')) add('link', {rel: 'icon', type: 'image/png', href: ic + '-favicon.png'});
    if (!h.querySelector('meta[name=apple-mobile-web-app-capable]')) { const m = document.createElement('meta'); m.name = 'apple-mobile-web-app-capable'; m.content = 'yes'; h.appendChild(m); }
  }
  function servico() {
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.getRegistration(RAIZ).then(r => { if (!r) navigator.serviceWorker.register(RAIZ + 'sw.js', {scope: RAIZ}).catch(() => {}); }).catch(() => {});
  }

  /* ---------- visual ---------- */
  const CSS = `
.ai-bt{position:fixed;z-index:2147483000;display:none;align-items:center;gap:8px;padding:9px 14px 9px 10px;border:0;border-radius:999px;background:#14231b;color:#fff;font:700 14px/1 Montserrat,system-ui,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.28);cursor:pointer;-webkit-tap-highlight-color:transparent}
.ai-bt.on{display:flex}.ai-bt img{width:28px;height:28px;border-radius:7px}
.ai-bt:focus-visible{outline:3px solid #6da7d3;outline-offset:2px}
.ai-be{left:max(12px,env(safe-area-inset-left));bottom:max(12px,env(safe-area-inset-bottom))}
.ai-bd{right:max(12px,env(safe-area-inset-right));bottom:max(12px,env(safe-area-inset-bottom))}
.ai-te{left:max(12px,env(safe-area-inset-left));top:max(12px,env(safe-area-inset-top))}
.ai-td{right:max(12px,env(safe-area-inset-right));top:max(12px,env(safe-area-inset-top))}
.ai-dentro{position:static;margin:4px 0 14px;box-shadow:none}
.ai-x{margin-left:4px;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.14);font-size:15px;line-height:1}
.ai-fundo{position:fixed;inset:0;z-index:2147483001;background:rgba(10,18,14,.55);display:flex;align-items:flex-end;justify-content:center;padding:12px}
@media (min-width:640px){.ai-fundo{align-items:center}}
.ai-cx{width:min(440px,100%);max-height:calc(100dvh - 24px);overflow:auto;background:#fff;color:#16211b;border-radius:14px;box-shadow:0 20px 50px rgba(0,0,0,.35);font:15px/1.5 "Nunito Sans",system-ui,sans-serif}
.ai-cx header{display:flex;gap:14px;align-items:center;padding:18px 18px 10px}
.ai-cx header img{width:64px;height:64px;border-radius:15px;box-shadow:0 2px 8px rgba(0,0,0,.2)}
.ai-cx h2{margin:0;font:800 19px/1.15 Montserrat,system-ui,sans-serif}.ai-cx header small{color:#4b5a51}
.ai-faixa{height:5px;background:linear-gradient(90deg,#de824c 0 25%,#6da7d3 0 50%,#89ad52 0 75%,#c9b247 0)}
.ai-co{padding:6px 18px 18px}.ai-co p{margin:8px 0}
.ai-passos{margin:8px 0;padding:0;list-style:none;counter-reset:p}.ai-passos[start="2"]{counter-reset:p 1}
.ai-passos li{counter-increment:p;display:flex;gap:10px;align-items:center;margin:8px 0}
.ai-passos li:before{content:counter(p);flex:none;width:26px;height:26px;border-radius:50%;background:#14231b;color:#fff;display:grid;place-items:center;font:800 13px Montserrat,sans-serif}
.ai-passos svg{vertical-align:-5px}
.ai-acoes{display:grid;gap:8px;margin-top:12px}
.ai-acoes button,.ai-acoes a{display:flex;align-items:center;justify-content:center;gap:8px;min-height:46px;border-radius:10px;border:1px solid #d5ddd7;background:#fff;color:#16211b;font:700 15px Montserrat,system-ui,sans-serif;text-decoration:none;cursor:pointer}
.ai-acoes .pri{background:#14231b;color:#fff;border-color:#14231b}
.ai-atlas{display:flex;gap:12px;align-items:center;margin-top:14px;padding:12px;border-radius:10px;background:#eef2ee;color:#16211b;text-decoration:none}
.ai-atlas img{width:74px;height:auto;flex:none}.ai-atlas b{font-family:Montserrat,sans-serif}.ai-atlas span{font-size:13px;color:#4b5a51}
.ai-fechar{display:block;margin:12px auto 0;background:none;border:0;color:#4b5a51;font:600 14px Montserrat,sans-serif;padding:8px 14px;cursor:pointer}
.ai-ok{color:#2f6b3f;font-weight:700}`;
  const ICON_COMP = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2a6fd6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
  const ICON_MAIS = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16211b" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></svg>';
  const ICON_MENU = '<svg width="20" height="20" viewBox="0 0 24 24" fill="#16211b"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>';
  const ICON_BAIXAR = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

  let bt;
  function botao() {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    bt = document.createElement('button');
    bt.type = 'button'; bt.className = 'ai-bt ai-' + CONF.pos;
    bt.setAttribute('aria-label', 'Instalar ' + (FERRAMENTA ? '' : 'o jogo ') + info.titulo + ' como aplicativo');
    bt.innerHTML = `<img src="${ICONE}" alt="">${ATLAS ? 'Instalar o app' : 'Instalar'}<span class="ai-x" role="button" aria-label="Esconder">×</span>`;
    bt.onclick = e => {
      if (e.target.closest('.ai-x')) { e.stopPropagation(); try { localStorage.setItem(CHAVE_FECHADO, Date.now()); } catch (_) {} bt.classList.remove('on'); return; }
      if (NA_RAIZ) { location.href = RAIZ + 'app/?instalar=1'; return; }
      painel();
    };
    const alvo = CONF.dentro && document.querySelector(CONF.dentro);
    if (alvo) { bt.classList.add('ai-dentro'); alvo.after(bt); } else document.body.appendChild(bt);
    setInterval(atualiza, 700); atualiza();
  }
  function fechadoRecente() { try { return Date.now() - Number(localStorage.getItem(CHAVE_FECHADO) || 0) < 7 * 864e5; } catch (_) { return false; } }
  function podeInstalar() { return !!pedido || NA_RAIZ || IOS || ANDROID || MAC_SAFARI || DENTRO_DE_APP || NO_APP_ATLAS; }
  function naTelaInicial() {
    if (CONF.so && !CONF.so()) return false;
    if (!CONF.menu) return true;
    const m = document.querySelector(CONF.menu);
    return !!m && m.getClientRects().length > 0 && getComputedStyle(m).visibility !== 'hidden' && !m.classList.contains('oculto');
  }
  function atualiza() {
    if (!bt) return;
    const ver = !INSTALADO && !jaInstalado && podeInstalar() && !fechadoRecente() && naTelaInicial() && !document.querySelector('.ai-fundo');
    bt.classList.toggle('on', ver);
    if (ver && !bt.classList.contains('ai-dentro')) posicionar();
  }
  // o botão flutuante não pode cobrir botões do jogo: tenta o canto escolhido e depois os outros três;
  // se todos estiverem ocupados, ele fica escondido nessa tela
  const CANTOS = ['be', 'bd', 'te', 'td'];
  const OCUPA = 'button,a,input,select,textarea,label,[role=button],h1,h2,.slot';
  function livreEm(c) {
    const w = bt.offsetWidth || 150, h = bt.offsetHeight || 46, m = 12, f = 4;
    const x0 = c[1] === 'e' ? m : innerWidth - m - w, y0 = c[0] === 'b' ? innerHeight - m - h : m, x1 = x0 + w, y1 = y0 + h;
    for (const el of document.querySelectorAll(OCUPA)) {
      if (el === bt || bt.contains(el) || el.closest('.ai-fundo')) continue;
      const r = el.getBoundingClientRect(); if (r.width < 6 || r.height < 6) continue;
      const ix0 = Math.max(x0 - f, r.left), iy0 = Math.max(y0 - f, r.top), ix1 = Math.min(x1 + f, r.right), iy1 = Math.min(y1 + f, r.bottom);
      if (ix0 >= ix1 || iy0 >= iy1) continue;
      // só conta se o elemento estiver mesmo à vista ali (não escondido atrás de outra tela)
      const topo = document.elementFromPoint((ix0 + ix1) / 2, (iy0 + iy1) / 2);
      if (topo && (topo === el || el.contains(topo) || topo.contains(el))) return false;
    }
    return true;
  }
  function posicionar() {
    const ordem = [CONF.pos, ...CANTOS.filter(c => c !== CONF.pos)];
    const atual = CANTOS.find(c => bt.classList.contains('ai-' + c)) || CONF.pos;
    bt.style.visibility = 'hidden';   // fora do caminho enquanto confere os cantos
    let ok = null; for (const c of ordem) if (livreEm(c)) { ok = c; break; }
    bt.style.visibility = '';
    if (!ok) { bt.classList.remove('on'); return; }
    if (ok !== atual) { bt.classList.remove('ai-' + atual); bt.classList.add('ai-' + ok); }
  }

  /* ---------- painel ---------- */
  function painel() {
    const nome = esc(info.titulo);
    let corpo;
    if (jaInstalado) {
      corpo = `<p class="ai-ok">${ATLAS ? 'O app do Atlas' : 'Este jogo'} já está instalado no seu aparelho.</p>
        <p>Procure o ícone <b>${esc(info.curto || info.titulo)}</b> na tela de aplicativos (onde ficam todos os apps). Se quiser, segure o ícone e arraste para a tela inicial.</p>`;
    } else if (NO_APP_ATLAS) {
      // Dentro do app do Atlas o navegador não deixa instalar outro app. Tocar num link do site também
      // volta para o app do Atlas (o celular "captura" os endereços dele), então o caminho é colar o link no navegador.
      const alvo = new URL(URL_JOGO); alvo.searchParams.set('instalar', '1');
      corpo = `<p>Você está jogando dentro do app do Atlas Macacu, e pode continuar por aqui. Para ter este jogo como um app separado, com ícone próprio, ele precisa ser aberto no navegador:</p>
        ${ANDROID ? `<div class="ai-acoes"><a class="pri" href="intent://${alvo.host}${alvo.pathname}${alvo.search}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(alvo.href)};end">${ICON_BAIXAR} Abrir no Chrome para instalar</a></div>
          <p style="font-size:13px;color:#4b5a51">No Chrome, toque em <b>Instalar</b>. Se voltar para o app do Atlas, use o plano B: copie o link, abra o Chrome e cole na barra de endereço.</p>
          <div class="ai-acoes"><button type="button" data-a="copiar" data-url="${esc(alvo.href)}">Copiar link (plano B)</button></div>`
        : `<div class="ai-acoes"><button class="pri" type="button" data-a="copiar" data-url="${esc(alvo.href)}">1. Copiar o link do jogo</button></div>
        <ol class="ai-passos" start="2">
          <li><span>Abra o ${IOS ? '<b>Safari</b>' : '<b>Chrome</b> ou o <b>Edge</b>'}</span></li>
          <li><span>Toque na barra de endereço, <b>cole o link</b> e abra</span></li>
          <li><span>${IOS ? `Toque em <b>Compartilhar</b> ${ICON_COMP} › <b>Adicionar à Tela de Início</b>` : 'Clique em <b>Instalar</b> no jogo'}</span></li></ol>`}`;
    } else if (DENTRO_DE_APP) {
      corpo = `<p>Você abriu o jogo dentro de outro aplicativo. Para instalar, abra no navegador:</p>
        <ol class="ai-passos"><li><span>Toque nos três pontinhos ${ICON_MENU} ou no ícone de compartilhar</span></li><li><span>Escolha <b>Abrir no navegador</b> (Chrome ou Safari)</span></li><li><span>No navegador, toque em <b>Instalar</b> de novo</span></li></ol>`;
    } else if (pedido) {
      corpo = `<p>${ATLAS ? 'O Atlas fica na área de aplicativos do seu aparelho, com leitura, mapas e jogos num ícone só.' : 'O jogo fica na área de aplicativos do seu aparelho com ícone próprio e abre em tela cheia, como os outros jogos. Seu jogador e o ranking continuam os mesmos.'}</p>
        <div class="ai-acoes"><button class="pri" type="button" data-a="instalar">${ICON_BAIXAR} Instalar ${nome}</button></div>`;
    } else if (IOS) {
      corpo = `<p>No iPhone e no iPad (Safari ou Chrome):</p>
        <ol class="ai-passos"><li><span>Toque em <b>Compartilhar</b> ${ICON_COMP} na barra do navegador</span></li><li><span>Role e toque em <b>Adicionar à Tela de Início</b> ${ICON_MAIS}</span></li><li><span>Toque em <b>Adicionar</b>. O ícone aparece na tela inicial.</span></li></ol>
        <p style="font-size:13px;color:#4b5a51">Na primeira vez que abrir pelo ícone, escolha o jogador de novo. Os pontos continuam no mesmo ranking.</p>`;
    } else if (ANDROID) {
      // Sem o convite automático do Chrome: normalmente é porque o jogo foi aberto por dentro de outro app
      // (app do Atlas, WhatsApp...). O botão abre o jogo no Chrome, onde a instalação aparece.
      const alvo = new URL(URL_JOGO); alvo.searchParams.set('instalar', '1');
      corpo = `<div class="ai-acoes"><a class="pri" href="intent://${alvo.host}${alvo.pathname}${alvo.search}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(alvo.href)};end">${ICON_BAIXAR} Abrir no Chrome para instalar</a></div>
        <p style="font-size:13px;color:#4b5a51">No Chrome, toque em <b>Instalar</b>. Se já estiver no Chrome: menu ${ICON_MENU} › <b>Instalar app</b>.</p>`;
    } else if (MAC_SAFARI) {
      corpo = `<ol class="ai-passos"><li><span>No menu do Safari, clique em <b>Arquivo</b></span></li><li><span>Escolha <b>Adicionar ao Dock</b></span></li></ol>`;
    } else {
      corpo = `<ol class="ai-passos"><li><span>Abra o menu do navegador ${ICON_MENU}</span></li><li><span>Toque em <b>Instalar app</b> ou <b>Adicionar à tela inicial</b></span></li><li><span>Confirme. O ícone do jogo aparece junto dos seus aplicativos.</span></li></ol>`;
    }
    const f = document.createElement('div');
    f.className = 'ai-fundo';
    f.innerHTML = T(`<div class="ai-cx" role="dialog" aria-modal="true" aria-labelledby="ai-t">
      <div class="ai-faixa"></div>
      <header><img src="${ICONE}" alt=""><div><h2 id="ai-t">${nome}</h2><small>${ATLAS ? 'Atlas, mapas e jogos de Cachoeiras de Macacu' : 'Jogo gratuito do Atlas Macacu'}</small></div></header>
      <div class="ai-co">${NO_APP_ATLAS ? '' : `<p style="margin-top:0;font-size:14px;color:#4b5a51">Instalar é opcional: ${OQUE} funciona direto aqui no navegador. Instale só se quiser o ícone na tela.</p>`}${corpo}
        <div class="ai-acoes"><button type="button" data-a="compartilhar">${ATLAS ? 'Compartilhar o Atlas' : 'Compartilhar o jogo'}</button></div>
        ${ATLAS ? '' : `<a class="ai-atlas" href="${RAIZ}?origem=${encodeURIComponent(JOGO)}" target="_blank" rel="noopener">
          <img src="${RAIZ}assets/img/logo-escuro.png" alt="Atlas Macacu">
          <div><b>Conheça o Atlas Macacu</b><br><span>Leia o Atlas, veja os mapas de Cachoeiras de Macacu e outros jogos.</span></div></a>`}
        <button class="ai-fechar" type="button" data-a="fechar">${ATLAS ? 'Continuar no navegador' : NO_APP_ATLAS ? 'Continuar jogando aqui' : 'Continuar jogando no navegador'}</button>
      </div></div>`);
    document.body.appendChild(f);
    atualiza();
    const fecha = () => { f.remove(); atualiza(); };
    f.addEventListener('click', async e => {
      if (e.target === f) return fecha();
      const a = e.target.closest('[data-a]')?.dataset.a;
      if (a === 'fechar') fecha();
      if (a === 'instalar' && pedido) {
        pedido.prompt();
        const r = await pedido.userChoice.catch(() => null);
        pedido = null;
        if (r && r.outcome === 'accepted') { f.querySelector('.ai-co').insertAdjacentHTML('afterbegin', `<p class="ai-ok">Pronto! ${ATLAS ? 'O Atlas' : 'O jogo'} está na área de aplicativos do seu aparelho.</p>`); f.querySelector('[data-a=instalar]')?.remove(); }
      }
      if (a === 'compartilhar') compartilhar(e.target.closest('button'));
      if (a === 'copiar') { const b = e.target.closest('button'); try { await navigator.clipboard.writeText(b.dataset.url); b.textContent = 'Link copiado!'; } catch (_) { prompt('Copie o link:', b.dataset.url); } }
    });
    f.querySelector('button')?.focus();
  }
  async function compartilhar(b) {
    const dados = ATLAS ? {title: 'Atlas Macacu', text: 'Leia o Atlas, veja os mapas e jogue com Cachoeiras de Macacu. ', url: RAIZ} : {title: info.titulo + ' · Atlas Macacu', text: (info.chamada || 'Jogue ' + info.titulo + ', um jogo do Atlas Macacu.') + ' ', url: URL_JOGO};
    try {
      if (navigator.share) { await navigator.share(dados); return; }
      await navigator.clipboard.writeText(URL_JOGO);
      b.textContent = 'Link copiado!';
    } catch (_) { /* cancelado */ }
  }

  /* ---------- início ---------- */
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); pedido = e; atualiza(); });
  addEventListener('appinstalled', () => { pedido = null; bt?.classList.remove('on'); });

  async function inicia() {
    cabecalho(); servico();
    try {
      const l = await (await fetch(RAIZ + 'data/apps.json')).json();
      const a = l.find(x => x.id === JOGO); if (a) info = {...info, ...a};
      if (ATLAS) info = {...info, titulo: 'Atlas Macacu', curto: 'Atlas Macacu', divulgar: 'sim'};
    } catch (_) {}
    if (String(info.divulgar).toLowerCase().startsWith('n') && !document.querySelector('meta[name=robots]')) {
      const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex'; document.head.appendChild(m);
    }
    if (INSTALADO) document.documentElement.classList.add('modo-app');
    try {
      if (navigator.getInstalledRelatedApps) jaInstalado = (await navigator.getInstalledRelatedApps()).some(a => a.platform === 'webapp');
    } catch (_) {}
    botao();
    // vindo do botão "Instalar" da página de jogos (jogar/): abre o painel direto
    if (!INSTALADO && !NA_RAIZ && new URLSearchParams(location.search).get('instalar') === '1') setTimeout(painel, pedido ? 0 : 1200);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inicia); else inicia();
})();
