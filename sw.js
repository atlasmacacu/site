/* Atlas Macacu — service worker (modo app e uso sem internet)
 *
 * Como funciona:
 * - Páginas, textos, códigos e dados: busca sempre a versão mais nova na internet;
 *   se a internet falhar ou demorar, usa a última cópia guardada no aparelho.
 *   Por isso as atualizações do site e da planilha aparecem no app sem nada a fazer.
 * - Imagens e mapas: guardados no aparelho na primeira vez que são vistos.
 * - Jogos instalados (cada pasta tem o próprio manifest): usam este mesmo service worker.
 * - PDFs, ranking (Firebase) e estatísticas: sempre direto da internet.
 *
 * - Jogos usados no aparelho: com internet (no máximo a cada 30 min), o service worker confere
 *   TODOS os arquivos dos jogos já abertos naquele aparelho, segue os arquivos que cada um chama
 *   (scripts, dados, imagens, modelos) e guarda a versão mais nova. Assim, sem internet, o jogo
 *   abre na versão atual, e não na da última vez em que aquela tela foi aberta.
 *   A conferência usa o ETag do GitHub Pages: arquivo que não mudou não é baixado de novo.
 *
 * Só é preciso mudar a VERSAO abaixo se quiser forçar todos a apagar as cópias antigas.
 */
const VERSAO = 'atlas-v1';
const BASE = new URL('./', self.location).pathname; // "/" no domínio, "/site/" no github.io
const FIXOS = 'fixos-' + VERSAO;
const IMAGENS = 'imagens-' + VERSAO;
const LIMITE_IMAGENS = 400;
const ESPERA_REDE_MS = 4000;
const PACOTE_IMG = 'jogos-img-' + VERSAO;   // imagens e modelos dos jogos usados (sem limite de quantidade)
const INTERVALO_PACOTE_MS = 30 * 60 * 1000;
const EXT_IMG = /\.(webp|jpe?g|png|gif|svg|ico|glb|gltf|bin|ktx2|woff2?|mp3|ogg|wav)$/i;
// endereço sem "?v=..." : a cópia mais nova de cada arquivo fica também guardada por ele
const semVersao = u => { const x = new URL(typeof u === 'string' ? u : u.url, self.location); return x.origin + x.pathname; };

const ESSENCIAIS = [
  '', 'index.html', 'app/', 'offline.html', 'manifest.webmanifest',
  'assets/css/site.css', 'assets/js/site.js',
  'assets/img/logo-escuro.png', 'assets/img/logo-branco.png',
  'assets/app/icone-192.png', 'assets/app/favicon.png',
  'data/atalhos.json', 'data/busca.json', 'data/capitulos.json', 'data/config.json',
  'data/equipe.json', 'data/eventos.json', 'data/faq.json', 'data/jogos.json',
  'data/mapas.json', 'data/noticias.json', 'data/paginas.json', 'data/pibic.json',
  'data/textos.json', 'data/menu.json'
].map(p => BASE + p);

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(FIXOS)
      .then(c => Promise.all(ESSENCIAIS.map(u => c.add(u).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => !k.endsWith(VERSAO)).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function tempoEsgotado(ms) {
  return new Promise((_, rej) => setTimeout(() => rej(new Error('tempo')), ms));
}

// Internet primeiro; cópia guardada se falhar ou demorar.
async function redePrimeiro(req, cacheNome) {
  const cache = await caches.open(cacheNome);
  const mesmo = new URL(req.url).origin === self.location.origin;
  const daRede = fetch(req).then(r => {
    if (r && (r.ok || r.type === 'opaque')) {
      cache.put(req, r.clone());
      if (mesmo && r.ok && new URL(req.url).search) cache.put(semVersao(req), r.clone());
    }
    return r;
  });
  try {
    return await Promise.race([daRede, tempoEsgotado(ESPERA_REDE_MS)]);
  } catch (_) {
    // sem internet: primeiro a cópia mais nova do arquivo (endereço sem ?v=), depois a do endereço exato
    const guardada = (mesmo && await cache.match(semVersao(req))) || await cache.match(req) ||
      (req.mode === 'navigate' ? await cache.match(req, { ignoreSearch: true }) : null);
    if (guardada) return guardada;
    try { return await daRede; } catch (_) { /* segue */ }
    if (req.mode === 'navigate') return caches.match(BASE + 'offline.html');
    return Response.error();
  }
}

// Cópia guardada primeiro; busca na internet só se ainda não tiver.
async function guardadoPrimeiro(req) {
  const cache = await caches.open(IMAGENS);
  const pacote = await caches.open(PACOTE_IMG);
  const guardada = await cache.match(req) || await pacote.match(req);
  if (guardada) return guardada;
  try {
    const r = await fetch(req);
    if (r && r.ok) {
      cache.put(req, r.clone());
      cache.keys().then(ks => { if (ks.length > LIMITE_IMAGENS) cache.delete(ks[0]); });
    }
    return r;
  } catch (_) {
    // sem internet: aceita outra versão guardada da mesma imagem (melhor que um buraco no jogo)
    return (await pacote.match(req, { ignoreSearch: true })) || (await cache.match(req, { ignoreSearch: true })) || Response.error();
  }
}

/* ---------- atualização dos jogos usados no aparelho ---------- */
let atualizando = null;
async function atualizarPacote(forcar) {
  if (atualizando) return atualizando;
  atualizando = (async () => {
    const fixos = await caches.open(FIXOS), img = await caches.open(PACOTE_IMG);
    const marca = BASE + '__pacote';
    const ult = await fixos.match(marca);
    if (!forcar && ult && Date.now() - (+(await ult.text()) || 0) < INTERVALO_PACOTE_MS) return;
    await fixos.put(marca, new Response(String(Date.now())));
    const raiz = self.location.origin + BASE;
    const dentro = u => u.startsWith(raiz) && !/\.pdf$/i.test(u) && !u.includes('/__pacote');
    // ponto de partida: tudo o que o aparelho já guardou (só o que é código, página ou dado)
    const fila = [], visto = new Set(), imagens = new Set();
    const pastaDoJogo = u => { const r = u.slice(raiz.length); const i = r.indexOf('/'); return raiz + (i > 0 ? r.slice(0, i + 1) : ''); };
    const REF = /["'`]((?:\.\.?\/)*[\w\-][\w\-\/\.]*\.(?:m?js|css|json|html|webmanifest|webp|jpe?g|png|gif|svg|glb|gltf|bin|ktx2|woff2?|mp3|ogg|wav))(\?[^"'`\s$]*)?["'`]/gi;
    const mFaltam = BASE + '__pacote_faltam', vf = await fixos.match(mFaltam);
    const faltam = new Set(forcar || !vf ? [] : await vf.json().catch(() => []));
    for (const u of faltam) visto.add(u);
    for (const k of await fixos.keys()) { const u = semVersao(k); if (faltam.has(u)) continue; if (dentro(u) && !EXT_IMG.test(u) && !visto.has(u)) { visto.add(u); fila.push(u); } }
    let feitos = 0;
    while (fila.length && feitos < 800) {
      const u = fila.shift(); feitos++;
      let r; try { r = await fetch(u, { cache: 'no-cache' }); } catch (_) { fila.length = 0; imagens.clear(); break; }   // caiu a internet: para e tenta depois
      if (!r || !r.ok) { if (r && r.status === 404) faltam.add(u); continue; }
      const tipo = r.headers.get('content-type') || '';
      const tam = +(r.headers.get('content-length') || 0);
      const ler = /html|javascript|css/.test(tipo) || (/json/.test(tipo) && (!tam || tam < 400000));
      const texto = ler ? await r.clone().text() : '';
      await fixos.put(u, r);
      if (!texto) continue;
      const bases = [u, pastaDoJogo(u)];   // import(...) é relativo ao arquivo; fetch(...) e <img> à página do jogo
      for (const m of texto.matchAll(REF)) {
        const ref = m[1]; if (/^(https?:|data:|\/\/)/.test(ref)) continue;
        // em HTML, relativo à página; em script, "./x" pode ser do arquivo ou da página, "x" é da página do jogo
        for (const b of (/html/.test(tipo) ? [u] : ref.startsWith('.') ? bases : [bases[1]])) {
          let alvo; try { alvo = new URL(ref, b).href; } catch (_) { continue; }
          if (!dentro(alvo)) continue;
          if (EXT_IMG.test(alvo)) imagens.add(alvo + (m[2] || ''));   // a imagem fica guardada com o mesmo ?v= que o jogo pede
          else if (!visto.has(alvo)) { visto.add(alvo); fila.push(alvo); }
        }
      }
    }
    // imagens e modelos: só baixa o que ainda não está no aparelho (mudança de imagem já vem com ?v= novo)
    const imgs = await caches.open(IMAGENS);
    for (const u of imagens) {
      if (faltam.has(u) || await img.match(u) || await imgs.match(u)) continue;
      try { const r = await fetch(u); if (r.ok) await img.put(u, r); else if (r.status === 404) faltam.add(u); } catch (_) { break; }
    }
    await fixos.put(mFaltam, new Response(JSON.stringify([...faltam].slice(-2000)), { headers: { 'content-type': 'application/json' } }));
  })().catch(() => {}).finally(() => { atualizando = null; });
  return atualizando;
}
self.addEventListener('message', e => { if (e.data === 'atualizar-pacote') e.waitUntil(atualizarPacote(true)); });

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // abriu uma página com internet: confere os jogos guardados (no máximo a cada 30 min)
  if (req.mode === 'navigate' && url.origin === self.location.origin) e.waitUntil(new Promise(r => setTimeout(r, 8000)).then(() => atualizarPacote(false)));

  // Planilha da equipe (Google Planilhas): sempre a mais nova, com cópia para usar sem internet.
  if (url.hostname === 'docs.google.com' && url.pathname.includes('/gviz/')) {
    e.respondWith(redePrimeiro(req, FIXOS));
    return;
  }
  // Fontes do Google: guardadas no aparelho.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(guardadoPrimeiro(req));
    return;
  }
  // Bibliotecas do Firebase (endereço com número da versão, nunca mudam): guardadas no aparelho,
  // para os jogos instalados abrirem mesmo sem internet. O ranking em si continua sempre online.
  if (url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/')) {
    e.respondWith(guardadoPrimeiro(req));
    return;
  }
  // Qualquer outro endereço externo (Firebase, Drive, estatísticas): não mexe.
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;

  // PDFs são grandes: sempre da internet, sem guardar.
  if (/\.pdf$/i.test(url.pathname)) return;

  if (/\.(webp|jpe?g|png|gif|svg|ico|glb|gltf|bin|ktx2|woff2?)$/i.test(url.pathname)) {
    e.respondWith(guardadoPrimeiro(req));
    return;
  }
  e.respondWith(redePrimeiro(req, FIXOS));
});
