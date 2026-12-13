/* Atlas Macacu — ranking geral por jogador (recordes) para Onde fica?, Travessia e Expedição
 *
 * Nestes jogos dá para jogar quantas vezes quiser, então somar todas as partidas premiaria
 * só quem joga mais. O ranking geral guarda o RECORDE de cada jogador em cada parte do jogo
 * e soma os recordes:
 *   - Onde fica?: melhor número de acertos em cada escala (até 4 × 10 = 40).
 *   - Expedição: melhor pontuação em cada capítulo.
 *   - Travessia: melhor pontuação.
 *   - Trilha das Esferas: soma dos recordes de todas as fases (pontos ÷ 10).
 * Precisa do login ("Quem está jogando?"). Coleções: recordes_{jogo}/{uid}_{jogador}.
 *
 * Uso: <div class="caixa ranking-caixa" data-recordes="travessia"></div> na tela de ranking
 *      e window.AtlasRecordes.salvar(jogo, parte, pontos) depois de salvar a partida.
 */
const FB = {
  apiKey: "AIzaSyACOSS9vga1Nw6uEbksOYhZMm2_tFE6eNQ",
  authDomain: "atlasmacacu-d2fd3.firebaseapp.com",
  projectId: "atlasmacacu-d2fd3",
  storageBucket: "atlasmacacu-d2fd3.firebasestorage.app",
  messagingSenderId: "998354576277",
  appId: "1:998354576277:web:8cf3240035277cab888c9c"
};
const V = "10.12.2";
const JOGOS = {
  ondefica: {titulo: 'Ranking geral · Onde fica?', soma: true, regra: 'Todos os acertos somados, de todas as partidas e escalas (Cachoeiras, RJ, Brasil e Mundo). Quanto mais você joga, mais acumula.', unidade: 'acertos',
    partes: {cachoeiras: 'Cachoeiras', rj: 'RJ', brasil: 'Brasil', mundo: 'Mundo'}},
  travessia: {titulo: 'Ranking geral · recordes', regra: 'O melhor resultado de cada jogador, de todas as vezes que jogou.', unidade: 'pontos', partes: {geral: ''}},
  trilha: {titulo: 'Ranking geral · Trilha das Esferas', regra: 'Soma do seu recorde em cada fase (pontos ÷ 10). Vencer mais fases e melhorar recordes faz subir.', unidade: 'pontos', partes: {geral: ''}},
  expedicao: {titulo: 'Ranking geral · recordes', regra: 'Soma do seu recorde em cada capítulo. Jogar todos os capítulos conta mais.', unidade: 'pontos',
    partes: {c1: 'Cap. 1', c2: 'Cap. 2', c3: 'Cap. 3', c4: 'Cap. 4'}}
};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const fmt = n => Number(n || 0).toLocaleString('pt-BR');
let fb = null;
async function firebase() {
  if (fb) return fb;
  const app = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
  const fs = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);
  fb = {fs, db: fs.getFirestore(app.getApps().length ? app.getApp() : app.initializeApp(FB))};
  return fb;
}
const jogador = () => window.AtlasConta?.jogador?.() || null;

async function salvar(jogo, parte, pontos) {
  const j = jogador(); if (!j || !JOGOS[jogo] || !(parte in JOGOS[jogo].partes)) return null;
  pontos = Math.max(0, Math.round(Number(pontos) || 0));
  const {fs, db} = await firebase();
  const ref = fs.doc(db, 'recordes_' + jogo, `${j.uid}_${j.id}`);
  const s = await fs.getDoc(ref), ant = s.exists() ? s.data() : null;
  const partes = {...(ant?.partes || {})};
  const soma = !!JOGOS[jogo].soma;
  if (soma) pontos = Math.min(pontos, 10);   // cada partida do Onde fica? tem 10 perguntas
  const melhorou = soma ? pontos > 0 : pontos > (partes[parte] || 0);
  if (soma) partes[parte] = (partes[parte] || 0) + pontos;
  else if (melhorou) partes[parte] = pontos;
  const total = Object.values(partes).reduce((a, b) => a + b, 0);
  await fs.setDoc(ref, {jogo, uid: j.uid, jogador: j.id, apelido: j.apelido, avatar: j.avatar, escola: j.escola, turma: j.turma,
    partes, pontos: total, partidas: (ant?.partidas || 0) + 1, atualizado: fs.serverTimestamp()});
  document.querySelectorAll(`[data-recordes="${jogo}"]`).forEach(el => mostra(el));
  return {melhorou, total, parte: partes[parte]};
}

async function lista(jogo, {escola = '', turma = ''} = {}, limite = 30) {
  const {fs, db} = await firebase();
  const c = fs.collection(db, 'recordes_' + jogo);
  const q = escola ? fs.query(c, fs.where('escola', '==', escola), fs.limit(1000))
                   : fs.query(c, fs.orderBy('pontos', 'desc'), fs.limit(limite));
  const s = await fs.getDocs(q);
  return s.docs.map(d => d.data()).filter(r => !turma || r.turma === turma).sort((a, b) => b.pontos - a.pontos || a.partidas - b.partidas).slice(0, limite);
}

const recorte = {};
async function mostra(el) {
  const jogo = el.dataset.recordes, J = JOGOS[jogo]; if (!J) return;
  const j = jogador(), r = recorte[jogo] || '';
  const filtros = j && j.escola ? [['', 'Todos'], ['escola', j.escola], ...(j.turma ? [['turma', j.turma]] : [])] : [];
  const cols = Object.entries(J.partes).filter(([, n]) => n);
  el.innerHTML = `<h2>${J.titulo}</h2><div class="corpo">
    <p class="aviso" style="margin:0 0 8px">${J.regra} Conta para quem joga com login.</p>
    ${filtros.length ? `<div class="rec-filtros">${filtros.map(([k, t]) => `<button type="button" data-rec="${k}" aria-pressed="${r === k}">${esc(t)}</button>`).join('')}</div>` : ''}
    <div class="rec-lista"><p class="vazio">Carregando…</p></div></div>`;
  el.querySelectorAll('[data-rec]').forEach(b => b.onclick = () => { recorte[jogo] = b.dataset.rec; mostra(el); });
  const box = el.querySelector('.rec-lista');
  try {
    const l = await lista(jogo, r && j ? {escola: j.escola, turma: r === 'turma' ? j.turma : ''} : {});
    if (!l.length) { box.innerHTML = '<p class="vazio">Ainda ninguém no ranking geral. Jogue com login para aparecer aqui.</p>'; return; }
    box.innerHTML = `<table class="ranking"><thead><tr><th>#</th><th>Jogador</th>${cols.map(([, n]) => `<th class="r">${n}</th>`).join('')}<th class="r">${cols.length ? 'Total' : 'Recorde'}</th><th class="r">Partidas</th></tr></thead><tbody>` +
      l.map((x, i) => `<tr class="${j && x.jogador === j.id ? 'voce' : ''}"><td class="n">${i + 1}º</td><td>${esc(x.apelido)}<span class="turma">${esc([x.turma, x.escola].filter(Boolean).join(' · ') || 'Por conta própria')}</span></td>${cols.map(([k]) => `<td class="r">${x.partes?.[k] != null ? fmt(x.partes[k]) : '–'}</td>`).join('')}<td class="r"><b>${fmt(x.pontos)}</b></td><td class="r">${x.partidas}</td></tr>`).join('') + '</tbody></table>';
  } catch (e) { console.error(e); box.innerHTML = '<p class="vazio">Não foi possível carregar o ranking geral.</p>'; }
}

const st = document.createElement('style');
st.textContent = `.rec-filtros{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}.rec-filtros button{border:1px solid #c9c2b0;background:#fff;border-radius:99px;padding:6px 14px;font:700 13px Montserrat,sans-serif;cursor:pointer}.rec-filtros button[aria-pressed=true]{background:#1d1d1b;color:#fff;border-color:#1d1d1b}`;
document.head.appendChild(st);

window.AtlasRecordes = {salvar, lista, mostra: () => document.querySelectorAll('[data-recordes]').forEach(mostra)};
// mostra quando a tela de ranking aparece
const obs = new MutationObserver(() => document.querySelectorAll('[data-recordes]').forEach(el => { if (el.offsetParent && !el.dataset.visto) { el.dataset.visto = 1; mostra(el); } else if (!el.offsetParent) delete el.dataset.visto; }));
obs.observe(document.body, {attributes: true, subtree: true, attributeFilter: ['class', 'hidden']});
addEventListener('atlasjogador', () => window.AtlasRecordes.mostra());
