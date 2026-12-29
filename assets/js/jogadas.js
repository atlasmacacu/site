// ===== ATLAS MACACU · CONTAGEM DE JOGADAS (anônima) =====
// Conta quantas vezes cada jogo foi aberto (no máximo 1 vez por sessão do navegador), sem guardar nada
// sobre quem jogou. O site usa esse número só para ordenar a lista de jogos do mais jogado para o menos jogado;
// o número não aparece para quem acessa. Fica no Firestore em estatisticas/jogadas (um campo por jogo).
// Uso no jogo: <script src="../assets/js/jogadas.js" defer></script>
(function () {
  const P = 'atlasmacacu-d2fd3', K = 'AIzaSyACOSS9vga1Nw6uEbksOYhZMm2_tFE6eNQ';
  const q = new URLSearchParams(location.search);
  if (/^(localhost|127\.|192\.168\.)/.test(location.hostname) || q.has('previa') || q.has('teste') || q.has('equipe')) return;
  // visitas ao site: uma por sessão do navegador, por dia, sem guardar nada sobre quem visitou (estatisticas/visitas/dias/AAAA-MM-DD)
  try {
    if (!/\/(painel|equipe|editor)[\/.]|equipe\.html|editor\.html/.test(location.pathname) && !sessionStorage.getItem('atlas_visitou')) {
      sessionStorage.setItem('atlas_visitou', '1');
      const h = new Date(), dia = h.getFullYear() + '-' + String(h.getMonth() + 1).padStart(2, '0') + '-' + String(h.getDate()).padStart(2, '0');
      const dv = `projects/${P}/databases/(default)/documents/estatisticas/visitas/dias/${dia}`;
      setTimeout(() => fetch(`https://firestore.googleapis.com/v1/projects/${P}/databases/(default)/documents:commit?key=${K}`,
        { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ writes: [{ transform: { document: dv, fieldTransforms: [{ fieldPath: 'n', increment: { integerValue: '1' } }] } }] }), keepalive: true }).catch(() => {}), 3000);
    }
  } catch (e) {}
  const partes = location.pathname.split('/').filter(Boolean); if (partes.length && /\.html?$/.test(partes[partes.length - 1])) partes.pop();
  const id = (partes[partes.length - 1] || '').toLowerCase();
  if (!/^[a-z0-9]{2,30}$/.test(id) || id === 'jogar') return;
  const chave = 'atlas_jogou_' + id;
  try { if (sessionStorage.getItem(chave)) return; sessionStorage.setItem(chave, '1'); } catch (e) { return; }
  const doc = `projects/${P}/databases/(default)/documents/estatisticas/jogadas/jogos/${id}`;
  const corpo = { writes: [{ transform: { document: doc, fieldTransforms: [{ fieldPath: 'n', increment: { integerValue: '1' } }] } }] };
  setTimeout(() => {
    fetch(`https://firestore.googleapis.com/v1/projects/${P}/databases/(default)/documents:commit?key=${K}`,
      { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corpo), keepalive: true }).catch(() => {});
  }, 4000);   // só conta quem ficou pelo menos alguns segundos no jogo
})();

// leitura para o site (ordem dos jogos): devolve { id: número } ou {} se não der
window.AtlasJogadas = window.AtlasJogadas || {
  async ler() {
    const P = 'atlasmacacu-d2fd3', K = 'AIzaSyACOSS9vga1Nw6uEbksOYhZMm2_tFE6eNQ';
    try {
      const r = await fetch(`https://firestore.googleapis.com/v1/projects/${P}/databases/(default)/documents/estatisticas/jogadas/jogos?pageSize=100&key=${K}`);
      if (!r.ok) return {};
      const o = {};
      for (const d of (await r.json()).documents || []) { const id = d.name.split('/').pop(), v = (d.fields || {}).n || {}; o[id] = +(v.integerValue ?? v.doubleValue ?? 0) || 0; }
      return o;
    } catch (e) { return {}; }
  }
};
