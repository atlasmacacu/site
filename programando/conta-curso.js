/* Programando com o Atlas — progresso na conta, certificados e acesso de professor
 *
 * - Progresso: contas/{uid}/jogadores/{jogador}/curso/progresso (mesmo jogador dos jogos).
 * - Certificados: certificados/{código}, abertos em certificado.html?c=CÓDIGO.
 * - Professor: professores/{uid}; a equipe aprova no painel (atlasmacacu.com.br/painel).
 *   Professor aprovado vê gabaritos e soluções nos guias das lições.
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
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
let F, A, db, auth;
async function firebase() {
  if (F) return;
  const app = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
  F = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);
  A = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`);
  const a = app.getApps().length ? app.getApp() : app.initializeApp(FB);
  db = F.getFirestore(a); auth = A.getAuth(a);
}
const API = () => window.CURSO_API;
let J = null, prof = null, envio = null;

/* ---------- progresso ---------- */
const refProg = () => F.doc(db, 'contas', J.uid, 'jogadores', J.id, 'curso', 'progresso');
function junta(a, b) {
  const uni = (x = {}, y = {}) => ({...y, ...x});
  const S = {
    apelido: J.apelido,
    licoes: uni(a.licoes, b.licoes), ganhos: uni(a.ganhos, b.ganhos), medalhas: uni(a.medalhas, b.medalhas),
    certificados: uni(a.certificados, b.certificados), codigos: {...(b.codigos || {}), ...(a.codigos || {})},
    viuBoasVindas: !!(a.viuBoasVindas || b.viuBoasVindas)
  };
  S.xp = Object.values(S.ganhos).reduce((s, v) => s + (Number(v) || 0), 0);
  return S;
}
async function carrega() {
  const chave = `pca_progresso_v1_${J.id}`;
  let local = {}; try { local = JSON.parse(localStorage.getItem(chave) || '{}'); } catch (e) {}
  let remoto = {};
  try {
    const s = await F.getDoc(refProg());
    if (s.exists()) { const d = s.data(); remoto = {...d, codigos: d.codigos_json ? JSON.parse(d.codigos_json) : {}}; }
  } catch (e) { console.warn('progresso remoto indisponível', e); }
  API().trocar(chave, junta(local, remoto));
}
function aoSalvar(S) {
  if (!J) return;
  clearTimeout(envio);
  envio = setTimeout(async () => {
    try {
      await F.setDoc(refProg(), {
        xp: S.xp || 0, licoes: S.licoes || {}, ganhos: S.ganhos || {}, medalhas: S.medalhas || {}, certificados: S.certificados || {},
        codigos_json: JSON.stringify(S.codigos || {}).slice(0, 800000), viuBoasVindas: !!S.viuBoasVindas, atualizado: F.serverTimestamp()
      });
    } catch (e) { console.warn('não salvou o progresso na conta', e); }
  }, 1500);
}

/* ---------- certificados ---------- */
const ALF = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const codigo = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), b => ALF[b % ALF.length]).join('');
function janela(html) {
  let d = document.getElementById('ccDlg');
  if (!d) {
    d = document.createElement('dialog'); d.id = 'ccDlg';
    d.style.cssText = 'max-width:520px;width:calc(100vw - 32px);border:3px solid #1d1d1b;padding:22px;font-family:Montserrat,sans-serif';
    document.body.appendChild(d);
  }
  d.innerHTML = html; d.showModal ? d.showModal() : d.setAttribute('open', ''); return d;
}
async function emitir(u) {
  if (!J) return API().toast('Entre com a sua conta', 'Use a tela "Quem está jogando?" para emitir certificados.');
  const S = API().S;
  if (!S.medalhas[u.id]) return API().toast('Conclua todas as lições da unidade');
  const d = janela(`<h2 style="margin:0 0 8px">Certificado da Unidade ${u.num}</h2>
    <p style="margin:0 0 12px">${esc(u.titulo)}</p>
    <label for="ccNome"><b>Nome completo, como deve aparecer no certificado</b></label>
    <input id="ccNome" maxlength="80" autocomplete="name" style="width:100%;min-height:44px;border:2px solid #ccc;padding:8px;margin:6px 0 4px;font-size:16px">
    <p style="font-size:13px;color:#555;margin:0 0 12px">O nome fica só no certificado, que abre com um código de verificação. Ele não aparece em rankings.</p>
    <p id="ccErro" style="color:#b4412b;font-size:14px;min-height:1em"></p>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="bt cor" id="ccOk">Emitir</button><button class="bt sec" id="ccNao">Cancelar</button></div>`);
  d.querySelector('#ccNao').onclick = () => d.close();
  d.querySelector('#ccOk').onclick = async () => {
    const nome = d.querySelector('#ccNome').value.trim().replace(/\s+/g, ' ');
    if (nome.length < 5 || !nome.includes(' ')) return d.querySelector('#ccErro').textContent = 'Escreva o nome e o sobrenome.';
    d.querySelector('#ccOk').disabled = true;
    try {
      aoSalvar(S); clearTimeout(envio);
      await F.setDoc(refProg(), {medalhas: S.medalhas, atualizado: F.serverTimestamp()}, {merge: true});
      const c = codigo();
      const licoes = (u.licoes || []).length;
      await F.setDoc(F.doc(db, 'certificados', c), {
        nome, curso: 'Programando com o Atlas', unidade: u.id, unidade_num: String(u.num), unidade_titulo: u.titulo, medalha: u.medalha?.nome || '',
        licoes, conclusao: new Date(S.medalhas[u.id]).toISOString().slice(0, 10), emitido: F.serverTimestamp(), uid: J.uid, jogador: J.id
      });
      S.certificados = {...(S.certificados || {}), [u.id]: c}; API().salvar(); API().rota();
      d.close(); window.open(`certificado.html?c=${c}`, '_blank');
    } catch (e) { console.error(e); d.querySelector('#ccOk').disabled = false; d.querySelector('#ccErro').textContent = 'Não foi possível emitir agora. Verifique a internet e tente de novo.'; }
  };
}

/* ---------- professor ---------- */
async function lerProf() {
  if (!auth.currentUser) return null;
  try { const s = await F.getDoc(F.doc(db, 'professores', auth.currentUser.uid)); return s.exists() ? s.data() : {status: 'nenhum'}; }
  catch (e) { return null; }
}
function caixaProf() {
  const el = document.getElementById('prof-acesso'); if (!el) return;
  const u = auth?.currentUser;
  const cx = (t, h) => `<div class="cx"><h2>${t}</h2><div class="corpo">${h}</div></div>`;
  if (!u) { el.innerHTML = cx('Acesso de professor', '<p style="margin:0">Os guias estão abertos a todos. Gabaritos e soluções dos desafios aparecem para professores com acesso liberado: entre com a sua conta Google para pedir.</p>'); return; }
  if (prof?.status === 'aprovado') { el.innerHTML = cx('Acesso de professor liberado', `<p style="margin:0">Olá, ${esc(prof.nome)}. Os gabaritos comentados e as soluções dos desafios aparecem no fim de cada guia de lição. Para conferir um certificado, abra o link dele ou o endereço certificado.html?c=CÓDIGO.</p>`); return; }
  if (prof?.status === 'pendente') { el.innerHTML = cx('Pedido enviado', '<p style="margin:0">A equipe do Atlas vai analisar o seu pedido de acesso de professor. Quando for liberado, os gabaritos e as soluções aparecem nos guias.</p>'); return; }
  el.innerHTML = cx('Acesso de professor', `
    <p style="margin:0 0 10px">Os guias estão abertos a todos. Gabaritos e soluções dos desafios ficam só com professores, para não atrapalhar quem está fazendo o curso. Peça acesso com a <b>sua própria conta Google</b> (${esc(u.email)}), não com a de um aparelho compartilhado.</p>
    <div style="display:grid;gap:8px;max-width:520px">
      <input id="pfNome" maxlength="80" placeholder="Seu nome completo" style="min-height:44px;border:2px solid var(--linha);padding:8px;font-size:16px">
      <input id="pfInst" maxlength="80" placeholder="Onde você ensina (escola, curso, projeto)" style="min-height:44px;border:2px solid var(--linha);padding:8px;font-size:16px">
      <input id="pfDisc" maxlength="60" placeholder="Disciplina ou área" style="min-height:44px;border:2px solid var(--linha);padding:8px;font-size:16px">
      <p id="pfErro" style="color:#b4412b;margin:0;font-size:14px"></p>
      <button class="bt cor" id="pfPedir" style="justify-self:start">Pedir acesso de professor</button>
    </div>`);
  el.querySelector('#pfPedir').onclick = async () => {
    const nome = el.querySelector('#pfNome').value.trim(), inst = el.querySelector('#pfInst').value.trim(), disc = el.querySelector('#pfDisc').value.trim();
    if (nome.length < 5 || !inst) return el.querySelector('#pfErro').textContent = 'Preencha o nome completo e onde você ensina.';
    try {
      await F.setDoc(F.doc(db, 'professores', u.uid), {nome, instituicao: inst, disciplina: disc, email: u.email || '', status: 'pendente', pedido: F.serverTimestamp()});
      prof = {status: 'pendente', nome}; caixaProf();
    } catch (e) { el.querySelector('#pfErro').textContent = 'Não foi possível enviar agora. Tente de novo.'; }
  };
}

/* ---------- início ---------- */
(async () => {
  window.CURSO_API = Object.assign(window.CURSO_API || {}, {aoSalvar, emitir});
  try { await firebase(); } catch (e) { console.warn('Firebase indisponível no curso', e); return; }
  addEventListener('curso-rota', caixaProf);
  A.onAuthStateChanged(auth, async u => {
    prof = u ? await lerProf() : null;
    API().professor(prof?.status === 'aprovado');
    caixaProf();
  });
  const pegaJogador = async () => {
    const j = window.AtlasConta?.jogador?.() || null;
    if (!j || (J && J.id === j.id && J.uid === j.uid)) return;
    J = j; window.CURSO_API.temConta = true;
    await carrega();
  };
  addEventListener('atlasjogador', pegaJogador);
  pegaJogador();   // o jogador pode ter sido escolhido antes deste script terminar de carregar
})();
