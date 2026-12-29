/* O Atlas Macacu na sala de aula — progresso na conta, inscrição, certificado conjunto e acesso de formador
 *
 * - Progresso: contas/{uid}/jogadores/{jogador}/curso/formacao (mesmo jogador dos jogos).
 * - Inscrição: formacao_inscricoes/{uid}. A equipe marca no painel as entregas, a presença e libera o certificado.
 * - Certificado: certificados/{código} com cdoc "formacao", aberto em certificado.html?c=CÓDIGO.
 * - Formador: e-mail na lista do painel (formacao_acl/formadores) ou professores/{uid} aprovado com formador = true.
 *   O conteúdo da área (roteiro, cronograma, critérios) fica em formacao_restrito/formadores, que só essas contas leem.
 */
const FB = {
  apiKey: "AIzaSyACOSS9vga1Nw6uEbksOYhZMm2_tFE6eNQ",
  authDomain: "atlasmacacu-d2fd3.firebaseapp.com",
  projectId: "atlasmacacu-d2fd3",
  storageBucket: "atlasmacacu-d2fd3.firebasestorage.app",
  messagingSenderId: "998354576277",
  appId: "1:998354576277:web:8cf3240035277cab888c9c"
};
const V = "10.12.2", DOC = "formacao", PREF = "fm_progresso_v1_";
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
let J = null, prof = null, insc = undefined, envio = null, ehFormador = false;

/* ---------- progresso ---------- */
const refProg = () => F.doc(db, 'contas', J.uid, 'jogadores', J.id, 'curso', DOC);
// respostas do Caderno: fica a versão escrita por último
function maisNovo(x = {}, y = {}) {
  const r = {...y};
  for (const [k, v] of Object.entries(x || {})) if (!r[k] || (v && (v.t || 0) >= (r[k].t || 0))) r[k] = v;
  return r;
}
function junta(a, b) {
  const uni = (x = {}, y = {}) => ({...y, ...x});
  const S = { apelido: J.apelido, licoes: uni(a.licoes, b.licoes), ganhos: uni(a.ganhos, b.ganhos), medalhas: uni(a.medalhas, b.medalhas),
    certificados: uni(a.certificados, b.certificados), codigos: {}, caderno: maisNovo(a.caderno, b.caderno), marcas: uni(a.marcas, b.marcas), viuBoasVindas: !!(a.viuBoasVindas || b.viuBoasVindas), trilha: a.trilha || b.trilha || 'prof' };
  S.xp = Object.values(S.ganhos).reduce((s, v) => s + (Number(v) || 0), 0);
  return S;
}
async function carrega() {
  const chave = PREF + J.id;
  let local = {}; try { local = JSON.parse(localStorage.getItem(chave) || '{}'); } catch (e) {}
  let remoto = {};
  try { const s = await F.getDoc(refProg()); if (s.exists()) remoto = s.data(); } catch (e) { console.warn('progresso remoto indisponível', e); }
  API().trocar(chave, junta(local, remoto));
}
function aoSalvar(S) {
  if (!J) return;
  clearTimeout(envio);
  envio = setTimeout(async () => {
    try {
      await F.setDoc(refProg(), { xp: S.xp || 0, licoes: S.licoes || {}, ganhos: S.ganhos || {}, medalhas: S.medalhas || {}, certificados: S.certificados || {},
        caderno: S.caderno || {}, marcas: S.marcas || {}, viuBoasVindas: !!S.viuBoasVindas, atualizado: F.serverTimestamp() });
      // cópia do Caderno para a equipe acompanhar no painel (só de quem entrou com a conta Google)
      const u = auth?.currentUser;
      if (u && u.uid === J.uid && Object.keys(S.caderno || {}).length) {
        const cad = {};
        for (const [k, v] of Object.entries(S.caderno)) if (v && typeof v.r === 'string' && v.r.trim()) cad[k.slice(0, 40)] = { q: String(v.q || '').slice(0, 300), l: String(v.l || '').slice(0, 20), r: v.r.slice(0, 4000) };
        await F.setDoc(F.doc(db, 'formacao_caderno', u.uid), { email: u.email || '', apelido: String(J.apelido || '').slice(0, 40), caderno: cad, atualizado: F.serverTimestamp() });
      }
    } catch (e) { console.warn('não salvou o progresso na conta', e); }
  }, 1500);
}

/* ---------- inscrição e certificado ---------- */
const ALF = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const codigo = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), b => ALF[b % ALF.length]).join('');
async function lerInsc() {
  if (!auth?.currentUser) return null;
  try { const s = await F.getDoc(F.doc(db, 'formacao_inscricoes', auth.currentUser.uid)); return s.exists() ? s.data() : null; } catch (e) { return null; }
}
const campo = (id, ph, v = '', max = 80) => `<input id="${id}" maxlength="${max}" placeholder="${ph}" value="${esc(v)}" style="min-height:44px;border:2px solid var(--linha);padding:8px;font-size:16px;background:var(--bg)">`;
function caixaInsc() {
  const el = document.getElementById('fm-inscricao'); if (!el) return;
  const u = auth?.currentUser;
  if (!u) { el.innerHTML = '<p class="mut" style="margin:0">Entre com a sua conta Google na tela "Quem está jogando?" para se inscrever e receber o certificado.</p>'; return; }
  if (insc === undefined) return;
  if (!insc) {
    el.innerHTML = `<p style="margin:0 0 8px"><b>Inscreva-se na formação</b> com a sua própria conta (${esc(u.email)}). A equipe usa estes dados para acompanhar as entregas e emitir o certificado.</p>
      <div style="display:grid;gap:8px;max-width:520px">${campo('fiNome', 'Nome completo, como deve sair no certificado')}${campo('fiEscola', 'Escola onde você trabalha')}${campo('fiSeg', 'Segmento (ex.: anos iniciais)', '', 60)}${campo('fiDisc', 'Disciplina ou área', '', 60)}
      <p id="fiErro" style="color:#b4412b;margin:0;font-size:14px"></p><button class="bt cor" id="fiOk" style="justify-self:start">Fazer a inscrição</button></div>`;
    el.querySelector('#fiOk').onclick = async () => {
      const v = k => el.querySelector(k).value.trim().replace(/\s+/g, ' ');
      const d = {nome: v('#fiNome'), escola: v('#fiEscola'), segmento: v('#fiSeg'), disciplina: v('#fiDisc'), email: u.email || '', criado: F.serverTimestamp()};
      if (d.nome.length < 5 || !d.nome.includes(' ') || !d.escola) return el.querySelector('#fiErro').textContent = 'Preencha o nome completo e a escola.';
      try { await F.setDoc(F.doc(db, 'formacao_inscricoes', u.uid), d); insc = d; caixaInsc(); }
      catch (e) { el.querySelector('#fiErro').textContent = 'Não foi possível enviar agora. Tente de novo.'; }
    };
    return;
  }
  const S = API().S, U = window.CURSO.unidades.filter(x => x.licoes && x.licoes.length), feitos = U.every(x => S.medalhas[x.id]);
  const ok = s => s ? '<span style="color:#2e7d32;font-weight:700">aceito</span>' : 'aguardando a equipe';
  el.innerHTML = `<p style="margin:0 0 8px">Inscrição de <b>${esc(insc.nome)}</b> · ${esc(insc.escola)}</p>
    <ul style="margin:0 0 10px;padding-left:20px"><li>Plano de aula: ${ok(insc.entrega1)}</li><li>Relato: ${ok(insc.entrega2)}</li><li>Encontro presencial: ${insc.presenca ? 'registrado' : 'ainda não registrado'}</li></ul>
    ${insc.liberado && feitos ? '<button class="bt cor" id="fiCert">Emitir o certificado de 40 horas</button>' : `<p class="mut" style="margin:0">${insc.liberado ? 'A equipe liberou o certificado. Conclua os cinco módulos para emitir.' : 'O botão para emitir aparece quando a equipe liberar o certificado.'}</p>`}
    <p id="fiErro" style="color:#b4412b;margin:6px 0 0;font-size:14px"></p>`;
  const b = el.querySelector('#fiCert'); if (b) b.onclick = () => emitirFormacao(b);
}
async function emitirFormacao(bt) {
  if (!J) return API().toast('Entre com a sua conta', 'Use a tela "Quem está jogando?".');
  const S = API().S; bt.disabled = true;
  try {
    clearTimeout(envio);
    await F.setDoc(refProg(), {medalhas: S.medalhas, atualizado: F.serverTimestamp()}, {merge: true});
    const c = codigo(), U = window.CURSO.unidades.filter(x => x.licoes && x.licoes.length);
    const fim = Math.max(...U.map(x => S.medalhas[x.id] || 0));
    await F.setDoc(F.doc(db, 'certificados', c), {
      nome: insc.nome, curso: 'O Atlas Macacu na sala de aula', cdoc: DOC, unidade: 'formacao', unidade_num: '40', unidade_titulo: 'Formação continuada · 40 horas',
      medalha: 'Professor(a) do Atlas', licoes: U.reduce((s, x) => s + x.licoes.length, 0), conclusao: new Date(fim || Date.now()).toISOString().slice(0, 10),
      emitido: F.serverTimestamp(), uid: J.uid, jogador: J.id
    });
    S.certificados = {...(S.certificados || {}), formacao: c}; API().salvar(); API().rota();
    window.open(`certificado.html?c=${c}`, '_blank');
  } catch (e) { console.error(e); bt.disabled = false; const er = document.getElementById('fiErro'); if (er) er.textContent = 'Não foi possível emitir agora. Verifique a internet e tente de novo.'; }
}
/* a formação não emite certificado por módulo */
function emitir() { API().toast('Certificado da formação', 'Veja em Minha certificação.'); }

/* ---------- formador ---------- */
// tenta ler o conteúdo restrito: as regras do Firebase só deixam as contas autorizadas no painel
async function lerAreaFormadores() {
  if (!auth.currentUser) return false;
  try {
    const s = await F.getDoc(F.doc(db, 'formacao_restrito', 'formadores')); if (!s.exists()) return false;
    const d = JSON.parse(s.data().dados || 'null'); if (!d || !d.professores) return false;
    window.PROFESSORES = d.professores; window.GUIAS = Object.assign(window.GUIAS || {}, d.guias || {});
    return true;
  } catch (e) { return false; }
}
async function lerProf() {
  if (!auth.currentUser) return null;
  try { const s = await F.getDoc(F.doc(db, 'professores', auth.currentUser.uid)); return s.exists() ? s.data() : {status: 'nenhum'}; } catch (e) { return null; }
}
function caixaProf() {
  const el = document.getElementById('prof-acesso'); if (!el) return;
  const u = auth?.currentUser;
  const cx = (t, h) => `<div class="cx"><h2>${t}</h2><div class="corpo">${h}</div></div>`;
  if (!u) { el.innerHTML = cx('Acesso de formador', '<p style="margin:0">Entre com a sua conta Google na tela "Quem está jogando?" para pedir acesso.</p>'); return; }
  if (ehFormador) { el.innerHTML = cx('Acesso de formador liberado', `<p style="margin:0">Olá${prof?.nome ? ', ' + esc(prof.nome) : ''}. As respostas das perguntas aparecem no fim de cada guia de lição.</p>`); return; }
  if (prof?.status === 'aprovado') { el.innerHTML = cx('Acesso de professor liberado', '<p style="margin:0">A sua conta tem acesso de professor. Para conduzir a formação, peça à equipe do Atlas para marcar você como formador no painel.</p>'); return; }
  if (prof?.status === 'pendente') { el.innerHTML = cx('Pedido enviado', '<p style="margin:0">A equipe do Atlas vai analisar o seu pedido. Quando for liberado, esta área abre sozinha.</p>'); return; }
  el.innerHTML = cx('Pedir acesso de formador', `
    <p style="margin:0 0 10px">Use a <b>sua própria conta Google</b> (${esc(u.email)}), não a de um aparelho compartilhado.</p>
    <div style="display:grid;gap:8px;max-width:520px">${campo('pfNome', 'Seu nome completo')}${campo('pfInst', 'Instituição (Secretaria, escola, universidade)')}
      <p id="pfErro" style="color:#b4412b;margin:0;font-size:14px"></p><button class="bt cor" id="pfPedir" style="justify-self:start">Pedir acesso</button></div>`);
  el.querySelector('#pfPedir').onclick = async () => {
    const nome = el.querySelector('#pfNome').value.trim(), inst = el.querySelector('#pfInst').value.trim();
    if (nome.length < 5 || !inst) return el.querySelector('#pfErro').textContent = 'Preencha o nome completo e a instituição.';
    try {
      await F.setDoc(F.doc(db, 'professores', u.uid), {nome, instituicao: inst, disciplina: 'Formador da formação O Atlas Macacu na sala de aula', email: u.email || '', status: 'pendente', pedido: F.serverTimestamp()});
      prof = {status: 'pendente', nome}; caixaProf();
    } catch (e) { el.querySelector('#pfErro').textContent = 'Não foi possível enviar agora. Tente de novo.'; }
  };
}

/* ---------- início ---------- */
(async () => {
  window.CURSO_API = Object.assign(window.CURSO_API || {}, {aoSalvar, emitir});
  try { await firebase(); } catch (e) { console.warn('Firebase indisponível no curso', e); return; }
  addEventListener('curso-rota', () => { caixaProf(); caixaInsc(); });
  A.onAuthStateChanged(auth, async u => {
    prof = u ? await lerProf() : null;
    insc = u ? await lerInsc() : null;
    if (!u) { delete window.PROFESSORES; }
    ehFormador = u ? await lerAreaFormadores() : false;
    API().professor(ehFormador);
    API().formador(ehFormador);
    caixaProf(); caixaInsc();
  });
  const pegaJogador = async () => {
    const j = window.AtlasConta?.jogador?.() || null;
    if (!j || (J && J.id === j.id && J.uid === j.uid)) return;
    J = j; window.CURSO_API.temConta = true;
    await carrega();
  };
  addEventListener('atlasjogador', pegaJogador);
  pegaJogador();
})();
