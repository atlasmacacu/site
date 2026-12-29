/* Atlas Macacu — conta e "Quem está jogando?"
 *
 * Uma conta Google por aparelho (na escola, a conta do tablet; em casa, a da pessoa ou da família)
 * e vários jogadores dentro dela. Cada jogador tem apelido, avatar, grupo opcional (escola e turma)
 * e senha de 4 números opcional. Os jogadores ficam no Firebase, então aparecem em qualquer
 * aparelho que entre com a mesma conta.
 *
 * Ligar/desligar: data/config.json › "conta": {"ativa": true}. Para testar sem ligar para todos,
 * abra qualquer jogo com ?conta=1 no fim do endereço.
 *
 * Uso nos jogos: <script type="module" src="../assets/js/conta.js"></script>
 * O script preenche os campos #nome e #turma do jogo e oferece window.AtlasConta.registro()
 * para o ranking guardar de qual jogador é cada resultado.
 */
const RAIZ = new URL('../../', import.meta.url).href;
const FB = {
  apiKey: "AIzaSyACOSS9vga1Nw6uEbksOYhZMm2_tFE6eNQ",
  authDomain: "atlasmacacu-d2fd3.firebaseapp.com",
  projectId: "atlasmacacu-d2fd3",
  storageBucket: "atlasmacacu-d2fd3.firebasestorage.app",
  messagingSenderId: "998354576277",
  appId: "1:998354576277:web:8cf3240035277cab888c9c"
};
const V = "10.12.2";
const AVATARES = {
  lontrilha: 'Lontrilha', hidrosfera: 'Hidrosfera', atmosfera: 'Atmosfera', litosfera: 'Litosfera', pirosfera: 'Pirosfera'
};
const imgAvatar = a => `${RAIZ}expedicao/img/${AVATARES[a] ? a : 'lontrilha'}_menu.webp`;
const SESSAO = 'atlas_jogador';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

let A, F, auth, db, usuario = null, jogadores = [], atual = null;

/* ---------- ligar? ---------- */
async function ativa() {
  // O login é obrigatório em todos os jogos. Só data/config.json › "conta": {"ativa": false} desliga para todos.
  try {
    const c = await (await fetch(RAIZ + 'data/config.json', {cache: 'no-store'})).json(), sim = !(c.conta && c.conta.ativa === false);
    try { localStorage.setItem('atlas_conta_ativa', sim ? '1' : '0'); } catch (e) {}
    return sim;
  } catch (e) { try { return localStorage.getItem('atlas_conta_ativa') !== '0'; } catch (e2) { return true; } }
}

/* ---------- Firebase (mesmo app dos rankings) ---------- */
async function firebase() {
  const app = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
  A = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`);
  F = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);
  const a = app.getApps().length ? app.getApp() : app.initializeApp(FB);
  auth = A.getAuth(a); db = F.getFirestore(a);
  try { await A.setPersistence(auth, A.browserLocalPersistence); } catch (e) {}
}
// Só janela (popup). O modo "redirecionar" não funciona em atlasmacacu.com.br nos navegadores atuais
// (o login volta sem conta e a pessoa fica presa na tela de entrar).
async function entrar() {
  const p = new A.GoogleAuthProvider(); p.setCustomParameters({prompt: 'select_account'});
  await A.signInWithPopup(auth, p);
}
const msgErro = e => {
  const c = (e && e.code) || '';
  if (c === 'auth/popup-closed-by-user' || c === 'auth/cancelled-popup-request') return '';
  if (c === 'auth/popup-blocked') return 'O navegador bloqueou a janela de login. Permita janelas (pop-ups) para atlasmacacu.com.br e toque em Entrar de novo.';
  if (c === 'auth/network-request-failed') return 'Sem internet no momento. Verifique a conexão e tente de novo.';
  if (c === 'auth/unauthorized-domain') return 'Este endereço ainda não está autorizado no login do Atlas. Avise a equipe.';
  return `Não foi possível entrar agora (${c || 'erro desconhecido'}). Recarregue a página e tente de novo.`;
};
// confirma que é o dono da conta (pede de novo a senha do Google)
async function confirmaDono() {
  const p = new A.GoogleAuthProvider(); p.setCustomParameters({login_hint: usuario.email, prompt: 'login'});
  await A.reauthenticateWithPopup(usuario, p);
}

/* ---------- dados ---------- */
const colJog = () => F.collection(db, 'contas', usuario.uid, 'jogadores');
// a lista de jogadores fica guardada no aparelho para o "Quem está jogando?" funcionar sem internet
const CACHE_JOG = 'atlas_conta_jogadores';
let semRede = false;
const limpo = j => ({id: j.id, apelido: j.apelido || '', avatar: j.avatar || '', escola: j.escola || '', turma: j.turma || '', pin: j.pin || ''});
function guardaLista() { try { localStorage.setItem(CACHE_JOG, JSON.stringify({uid: usuario.uid, lista: jogadores.map(limpo)})); } catch (e) {} }
function listaGuardada() { try { const c = JSON.parse(localStorage.getItem(CACHE_JOG) || 'null'); return c && c.uid === usuario.uid && Array.isArray(c.lista) ? c.lista : null; } catch (e) { return null; } }
const comPrazo = (p, ms) => Promise.race([p, new Promise((_, n) => setTimeout(() => n(Object.assign(new Error('sem resposta'), {code: 'unavailable'})), ms))]);
async function carregaJogadores() {
  const s = await comPrazo(F.getDocs(colJog()), 8000);
  jogadores = s.docs.map(d => ({id: d.id, ...d.data()})).sort((a, b) => a.apelido.localeCompare(b.apelido, 'pt'));
  semRede = false; guardaLista();
}
const precisaRede = () => { if (!semRede && navigator.onLine !== false) return false; alert('Sem internet agora. Para criar, mudar ou apagar jogadores, conecte o aparelho à internet. Dá para jogar com os jogadores que já existem.'); return true; };
async function hash(jid, pin) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${usuario.uid}:${jid}:${pin}`));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
const grupoDe = j => [j.escola, j.turma].filter(Boolean).join(' · ');

/* ---------- interface ---------- */
const CSS = `
.ac-fundo[hidden],.ac-fundo [hidden],#acFicha[hidden]{display:none!important}
.ac-fundo{position:fixed;inset:0;z-index:99999;background:rgba(10,20,14,.92);display:grid;place-items:center;padding:16px;overflow:auto;font:16px/1.5 "Nunito Sans",system-ui,sans-serif;color:#16211b}
.ac-caixa{width:min(680px,100%);background:#fff;border-radius:14px;box-shadow:0 20px 60px rgba(0,0,0,.5);overflow:hidden}
.ac-topo{background:#14231b;color:#fff;padding:18px 22px;display:flex;align-items:center;gap:14px}
.ac-topo img{height:34px;width:auto}
.ac-topo h2{margin:0;font:800 22px/1.15 Montserrat,system-ui,sans-serif}
.ac-corpo{padding:20px 22px 22px;display:grid;gap:14px}
.ac-corpo p{margin:0}
.ac-nota{font-size:14px;color:#4b5a51}
.ac-bt{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:48px;border:0;border-radius:8px;background:#14231b;color:#fff;font:700 16px Montserrat,sans-serif;padding:10px 20px;cursor:pointer}
.ac-bt.sec{background:#eef2ee;color:#16211b}
.ac-bt.link{background:none;color:#2f6b3f;min-height:36px;padding:4px 6px;text-decoration:underline}
.ac-bt:disabled{opacity:.6}
.ac-grade{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:12px;max-height:52vh;overflow:auto;padding:2px}
.ac-jog{all:unset;box-sizing:border-box;cursor:pointer;display:grid;justify-items:center;gap:4px;text-align:center;padding:12px 8px;border-radius:12px;background:#eef2ee;border:2px solid transparent}
.ac-jog:hover,.ac-jog:focus-visible{border-color:#89ad52}
.ac-jog img{width:72px;height:72px;object-fit:contain;border-radius:50%;background:#fff}
.ac-jog b{font:700 15px/1.2 Montserrat,sans-serif;word-break:break-word}
.ac-jog small{font-size:12px;color:#4b5a51;line-height:1.25}
.ac-jog .cad{font-size:12px}
.ac-novo{border:2px dashed #89ad52;background:#fff}
.ac-novo span{font-size:42px;line-height:1;color:#2f6b3f}
.ac-filtro{display:flex;flex-wrap:wrap;gap:6px}
.ac-filtro button{border:1px solid #d5ddd7;background:#fff;border-radius:99px;padding:6px 12px;font:600 13px Montserrat,sans-serif;cursor:pointer}
.ac-filtro button[aria-pressed=true]{background:#14231b;color:#fff;border-color:#14231b}
.ac-campo{display:grid;gap:4px}
.ac-campo label,.ac-rot{font:700 14px Montserrat,sans-serif}
.ac-campo input{min-height:46px;border:1px solid #c9d3cc;border-radius:8px;padding:8px 12px;font-size:16px}
.ac-av{display:flex;flex-wrap:wrap;gap:8px}
.ac-av button{all:unset;cursor:pointer;border-radius:50%;border:3px solid transparent;padding:2px}
.ac-av button[aria-pressed=true]{border-color:#89ad52}
.ac-av img{width:58px;height:58px;object-fit:contain;border-radius:50%;background:#eef2ee;display:block}
.ac-op{display:grid;gap:8px}
.ac-op label{display:flex;gap:10px;align-items:flex-start;background:#eef2ee;border-radius:8px;padding:10px 12px;cursor:pointer;font-size:15px}
.ac-op input{width:20px;height:20px;margin-top:2px;flex:none}
.ac-linha{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.ac-pin{display:flex;gap:10px;justify-content:center}
.ac-pin span{width:46px;height:56px;border-radius:10px;background:#eef2ee;display:grid;place-items:center;font:800 28px Montserrat,sans-serif}
.ac-tecl{display:grid;grid-template-columns:repeat(3,72px);gap:10px;justify-content:center}
.ac-tecl button{height:60px;border:0;border-radius:12px;background:#eef2ee;font:700 24px Montserrat,sans-serif;cursor:pointer}
.ac-erro{color:#b4412b;font-size:14px;min-height:1.2em}
.ac-ficha{display:flex;align-items:center;gap:12px;background:#eef2ee;border-radius:10px;padding:10px 12px;margin:0 0 10px}
.ac-ficha img{width:54px;height:54px;object-fit:contain;border-radius:50%;background:#fff;flex:none}
.ac-ficha div{display:grid;line-height:1.25;flex:1}
.ac-ficha b{font:700 16px Montserrat,sans-serif}
.ac-ficha small{font-size:13px;color:#4b5a51}
.ac-ficha button{border:1px solid #c9d3cc;background:#fff;border-radius:8px;padding:8px 12px;font:600 14px Montserrat,sans-serif;cursor:pointer}
@media (max-width:480px){.ac-grade{grid-template-columns:repeat(2,minmax(0,1fr))}.ac-tecl{grid-template-columns:repeat(3,64px)}}
`;
let fundo;
function tela(titulo, html) {
  if (!fundo) {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    fundo = document.createElement('div'); fundo.className = 'ac-fundo'; fundo.setAttribute('role', 'dialog'); fundo.setAttribute('aria-modal', 'true');
    document.body.appendChild(fundo);
  }
  fundo.hidden = false;
  fundo.innerHTML = `<div class="ac-caixa"><div class="ac-topo"><img src="${RAIZ}assets/img/logo-branco.png" alt="Atlas Macacu"><h2>${titulo}</h2></div><div class="ac-corpo">${html}</div></div>`;
  return fundo;
}
const fecha = () => { if (fundo) fundo.hidden = true; };
const q = s => fundo.querySelector(s);

/* 1. entrar */
function telaEntrar(erro = '') {
  const dt = document.documentElement.dataset;   // páginas que não são jogos podem trocar o título e o texto
  tela(dt.contaTitulo || 'Entre para jogar', `
    <p>${esc(dt.contaTexto || 'Com a conta Google, seus pontos vão para o ranking e o seu progresso fica guardado.')}</p>
    <p class="ac-nota"><b>Aparelho usado por várias pessoas?</b> Entre com a conta dele uma vez. Na próxima tela, cada pessoa escolhe o próprio nome.</p>
    <button class="ac-bt" id="acEntrar" type="button">Entrar com Google</button>
    <p class="ac-erro">${esc(erro)}</p>
    <p class="ac-nota">Guardamos só o apelido, o personagem e, se a pessoa quiser, o nome do grupo. Crianças e adolescentes entram com a conta de um adulto responsável.</p>
    <p><a class="ac-bt link" href="${RAIZ}">Voltar ao site do Atlas</a></p>`);
  q('#acEntrar').onclick = async () => {
    q('#acEntrar').disabled = true;
    try { await entrar(); } catch (e) { console.warn(e); telaEntrar(msgErro(e)); }
  };
}

/* 2. quem está jogando? */
let filtro = '';
function telaQuem() {
  const grupos = [...new Set(jogadores.map(j => j.escola ? j.escola : 'Por conta própria'))].sort((a, b) => a.localeCompare(b, 'pt'));
  const lista = jogadores.filter(j => !filtro || (j.escola || 'Por conta própria') === filtro);
  tela('Quem está jogando?', `
    ${grupos.length > 1 && jogadores.length > 8 ? `<div class="ac-filtro"><button type="button" data-f="" aria-pressed="${!filtro}">Todos</button>${grupos.map(g => `<button type="button" data-f="${esc(g)}" aria-pressed="${filtro === g}">${esc(g)}</button>`).join('')}</div>` : ''}
    <div class="ac-grade">
      ${lista.map(j => `<button class="ac-jog" type="button" data-j="${esc(j.id)}"><img src="${imgAvatar(j.avatar)}" alt=""><b>${esc(j.apelido)}</b><small>${esc(j.turma || j.escola || 'Por conta própria')}</small>${j.pin ? '<span class="cad" aria-label="com senha">🔒</span>' : ''}</button>`).join('')}
      <button class="ac-jog ac-novo" type="button" id="acNovo"><span>+</span><b>Novo jogador</b><small>primeira vez aqui</small></button>
    </div>
    ${semRede ? '<p class="ac-nota">Sem internet: o progresso fica guardado neste aparelho e vai para a conta quando a internet voltar.</p>' : ''}
    <div class="ac-linha"><button class="ac-bt link" type="button" id="acGerenciar">Gerenciar jogadores</button><button class="ac-bt link" type="button" id="acSair">Sair da conta (${esc(usuario.email)})</button></div>`);
  fundo.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { filtro = b.dataset.f; telaQuem(); });
  fundo.querySelectorAll('[data-j]').forEach(b => b.onclick = () => escolhe(jogadores.find(j => j.id === b.dataset.j)));
  q('#acNovo').onclick = () => { if (!precisaRede()) telaNovo(); };
  q('#acSair').onclick = async () => { if (semRede && !confirm('Sem internet, não será possível entrar de novo até a conexão voltar. Sair mesmo assim?')) return; await A.signOut(auth); };
  q('#acGerenciar').onclick = () => { if (!precisaRede()) telaGerenciar(); };
}

/* 3. novo jogador (ou edição) */
function telaNovo(j = null, voltar = telaQuem) {
  let av = j?.avatar || 'lontrilha';
  const escolas = [...new Set(jogadores.map(x => x.escola).filter(Boolean))];
  tela(j ? 'Editar jogador' : 'Novo jogador', `
    <div class="ac-campo"><label for="acApelido">Nome ou apelido (aparece no ranking)</label>
      <input id="acApelido" maxlength="20" autocomplete="off" value="${esc(j?.apelido || '')}" placeholder="Ex.: Ana C."></div>
    <p class="ac-nota" style="margin-top:-8px">Use só o primeiro nome ou um apelido, sem sobrenome.</p>
    <div><span class="ac-rot">Escolha seu personagem</span>
      <div class="ac-av" id="acAv">${Object.entries(AVATARES).map(([k, n]) => `<button type="button" data-a="${k}" aria-pressed="${k === av}" title="${n}"><img src="${imgAvatar(k)}" alt="${n}"></button>`).join('')}</div></div>
    <div><span class="ac-rot">Como você joga?</span>
      <div class="ac-op">
        <label><input type="radio" name="acTipo" value="livre" ${!j || !j.escola ? 'checked' : ''}> <span>Por conta própria</span></label>
        <label><input type="radio" name="acTipo" value="escola" ${j?.escola ? 'checked' : ''}> <span>Com um grupo (escola, curso, família, amigos…) para ter um ranking só do grupo</span></label>
      </div></div>
    <div id="acEscolaBox" hidden style="display:grid;gap:10px">
      <div class="ac-campo"><label for="acEscola">Nome do grupo</label><input id="acEscola" maxlength="40" list="acEscolas" value="${esc(j?.escola || '')}" placeholder="Ex.: Família Souza, Trilheiros, nome da escola"><datalist id="acEscolas">${escolas.map(e => `<option value="${esc(e)}">`).join('')}</datalist></div>
      <div class="ac-campo"><label for="acTurma">Equipe ou turma (opcional)</label><input id="acTurma" maxlength="20" value="${esc(j?.turma || '')}" placeholder="Ex.: Equipe azul"></div>
    </div>
    ${j ? '' : `<div class="ac-op"><label><input type="checkbox" id="acComPin"> <span><b>Proteger com senha de 4 números</b> (recomendado quando várias pessoas usam a mesma conta)</span></label></div>
    <div class="ac-campo" id="acPinBox" hidden><label for="acPin">Senha de 4 números</label><input id="acPin" inputmode="numeric" maxlength="4" pattern="[0-9]*" autocomplete="off">
      <span class="ac-nota">Esqueceu? Quem cuida desta conta Google cria uma nova em "Gerenciar jogadores".</span></div>`}
    <p class="ac-erro" id="acErro"></p>
    <div class="ac-linha"><button class="ac-bt" type="button" id="acSalvar">${j ? 'Salvar' : 'Criar e jogar'}</button><button class="ac-bt sec" type="button" id="acVoltar">Voltar</button></div>`);
  const mostraEscola = () => { q('#acEscolaBox').hidden = fundo.querySelector('input[name=acTipo]:checked')?.value !== 'escola'; };
  fundo.querySelectorAll('input[name=acTipo]').forEach(r => r.onchange = mostraEscola); mostraEscola();
  fundo.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { av = b.dataset.a; fundo.querySelectorAll('[data-a]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
  if (!j) q('#acComPin').onchange = e => { q('#acPinBox').hidden = !e.target.checked; };
  q('#acVoltar').onclick = () => voltar();
  q('#acSalvar').onclick = async () => {
    const ap = q('#acApelido').value.trim(), tipo = fundo.querySelector('input[name=acTipo]:checked')?.value;
    const escola = tipo === 'escola' ? q('#acEscola').value.trim() : '', turma = tipo === 'escola' ? q('#acTurma').value.trim() : '';
    const erro = t => q('#acErro').textContent = t;
    if (ap.length < 2) return erro('Escreva um nome ou apelido com pelo menos 2 letras.');
    if (!tipo) return erro('Escolha como você joga.');
    if (tipo === 'escola' && !escola) return erro('Escreva o nome do grupo.');
    if (!j && jogadores.some(x => x.apelido.toLowerCase() === ap.toLowerCase() && (x.escola || '') === escola && (x.turma || '') === turma))
      return erro('Já existe um jogador com esse nome. Toque em Voltar e escolha o seu nome, ou use outro apelido.');
    const comPin = !j && q('#acComPin').checked, pin = comPin ? q('#acPin').value : '';
    if (comPin && !/^\d{4}$/.test(pin)) return erro('A senha precisa ter 4 números.');
    q('#acSalvar').disabled = true;
    try {
      if (j) {
        await F.updateDoc(F.doc(colJog(), j.id), {apelido: ap, avatar: av, escola, turma});
        await carregaJogadores(); voltar();
      } else {
        const ref = F.doc(colJog());
        await F.setDoc(ref, {apelido: ap, avatar: av, escola, turma, pin: comPin ? await hash(ref.id, pin) : '', criado: F.serverTimestamp()});
        await carregaJogadores(); define(jogadores.find(x => x.id === ref.id));
      }
    } catch (e) { console.error(e); q('#acSalvar').disabled = false; erro('Não foi possível salvar agora. Verifique a internet e tente de novo.'); }
  };
}

/* 4. senha */
function telaPin(j) {
  let d = '';
  tela(`Olá, ${esc(j.apelido)}!`, `
    <p style="text-align:center">Digite sua senha de 4 números.</p>
    <div class="ac-pin" id="acPinV">${'<span></span>'.repeat(4)}</div>
    <div class="ac-tecl">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(n => n === '' ? '<span></span>' : `<button type="button" data-n="${n}">${n}</button>`).join('')}</div>
    <p class="ac-erro" id="acErro" style="text-align:center"></p>
    <div class="ac-linha" style="justify-content:center"><button class="ac-bt sec" type="button" id="acVoltar">Não sou eu</button><button class="ac-bt link" type="button" id="acEsqueci">Esqueci a senha</button></div>`);
  const pinta = () => fundo.querySelectorAll('#acPinV span').forEach((s, i) => s.textContent = i < d.length ? '•' : '');
  const tenta = async () => {
    if (await hash(j.id, d) === j.pin) return define(j);
    d = ''; pinta(); q('#acErro').textContent = 'Senha errada. Tente de novo.';
  };
  const tecla = n => { if (n === '⌫') d = d.slice(0, -1); else if (d.length < 4) d += n; pinta(); if (d.length === 4) tenta(); };
  fundo.querySelectorAll('[data-n]').forEach(b => b.onclick = () => tecla(b.dataset.n));
  fundo.onkeydown = e => { if (/^\d$/.test(e.key)) tecla(e.key); if (e.key === 'Backspace') tecla('⌫'); };
  q('#acVoltar').onclick = () => telaQuem();
  q('#acEsqueci').onclick = () => tela('Esqueci a senha', `
    <p>Peça ajuda a quem cuida desta conta Google (quem sabe a senha dela).</p>
    <p>Essa pessoa toca em <b>Gerenciar jogadores</b>, confirma a senha do Google e cria uma senha nova para você. O seu progresso não se perde.</p>
    <button class="ac-bt" type="button" id="acOk">Entendi</button>`) && (q('#acOk').onclick = () => telaPin(j));
}

/* 5. gerenciar (só quem sabe a senha da conta Google) */
async function telaGerenciar(jaConfirmado = false) {
  if (!jaConfirmado) {
    tela('Gerenciar jogadores', `
      <p>Para mudar nomes, apagar jogadores ou criar uma senha nova, confirme a senha da conta Google <b>${esc(usuario.email)}</b>.</p>
      <p class="ac-erro" id="acErro"></p>
      <div class="ac-linha"><button class="ac-bt" type="button" id="acConf">Confirmar com Google</button><button class="ac-bt sec" type="button" id="acVoltar">Voltar</button></div>`);
    q('#acVoltar').onclick = () => telaQuem();
    q('#acConf').onclick = async () => { try { await confirmaDono(); telaGerenciar(true); } catch (e) { q('#acErro').textContent = 'Não foi possível confirmar. Tente de novo.'; } };
    return;
  }
  tela('Gerenciar jogadores', `
    <div style="display:grid;gap:8px;max-height:55vh;overflow:auto">${jogadores.map(j => `<div class="ac-ficha" data-j="${esc(j.id)}"><img src="${imgAvatar(j.avatar)}" alt=""><div><b>${esc(j.apelido)}</b><small>${esc(grupoDe(j) || 'Por conta própria')}${j.pin ? ' · com senha' : ''}</small></div>
      <button type="button" data-ed>Editar</button><button type="button" data-pin>${j.pin ? 'Nova senha' : 'Pôr senha'}</button><button type="button" data-del>Apagar</button></div>`).join('') || '<p class="ac-nota">Nenhum jogador ainda.</p>'}</div>
    <p class="ac-erro" id="acErro"></p>
    <button class="ac-bt sec" type="button" id="acVoltar">Pronto</button>`);
  q('#acVoltar').onclick = () => telaQuem();
  fundo.querySelectorAll('.ac-ficha').forEach(f => {
    const j = jogadores.find(x => x.id === f.dataset.j);
    f.querySelector('[data-ed]').onclick = () => telaNovo(j, () => telaGerenciar(true));
    f.querySelector('[data-del]').onclick = async () => {
      if (!confirm(`Apagar o jogador "${j.apelido}"? Os resultados que já estão no ranking continuam lá.`)) return;
      await F.deleteDoc(F.doc(colJog(), j.id)); await carregaJogadores(); telaGerenciar(true);
    };
    f.querySelector('[data-pin]').onclick = async () => {
      const p = prompt(`Nova senha de 4 números para ${j.apelido} (deixe vazio para tirar a senha):`, '');
      if (p === null) return;
      if (p && !/^\d{4}$/.test(p)) return alert('A senha precisa ter 4 números.');
      await F.updateDoc(F.doc(colJog(), j.id), {pin: p ? await hash(j.id, p) : ''}); await carregaJogadores(); telaGerenciar(true);
    };
  });
}

/* ---------- jogador escolhido ---------- */
function escolhe(j) { if (j.pin) telaPin(j); else define(j); }
function define(j) {
  atual = j;
  try { sessionStorage.setItem(SESSAO, JSON.stringify({uid: usuario.uid, id: j.id})); } catch (e) {}
  fecha(); preencheJogo();
  window.dispatchEvent(new CustomEvent('atlasjogador', {detail: registro()}));
}
// troca os campos "Seu nome" e "Turma" do jogo pela ficha do jogador
function preencheJogo() {
  const nome = document.getElementById('nome'), turma = document.getElementById('turma');
  if (!nome || !atual) return;
  nome.value = atual.apelido; nome.readOnly = true;
  if (turma) { turma.value = (atual.turma ? `${atual.turma} – ${atual.escola}` : atual.escola || '').slice(0, 30); turma.readOnly = true; }
  [nome, turma].forEach(el => { if (!el) return; el.style.display = 'none'; const l = document.querySelector(`label[for="${el.id}"]`); if (l) l.style.display = 'none'; });
  let ficha = document.getElementById('acFicha');
  if (!ficha) {
    if (!document.getElementById('acCss')) { const st = document.createElement('style'); st.id = 'acCss'; st.textContent = CSS.split('\n').filter(l => l.startsWith('.ac-ficha')).join('\n'); document.head.appendChild(st); }
    ficha = document.createElement('div'); ficha.id = 'acFicha'; ficha.className = 'ac-ficha';
    nome.parentNode.insertBefore(ficha, document.querySelector(`label[for="nome"]`) || nome);
  }
  ficha.innerHTML = `<img src="${imgAvatar(atual.avatar)}" alt=""><div><b>${esc(atual.apelido)}</b><small>${esc(grupoDe(atual) || 'Por conta própria')}</small></div><button type="button">Trocar</button>`;
  ficha.querySelector('button').onclick = () => { try { sessionStorage.removeItem(SESSAO); } catch (e) {} atual = null; telaQuem(); };
}
export function registro() { return atual && usuario ? {uid: usuario.uid, jogador: atual.id} : {}; }
export function jogador() { return atual && usuario ? {uid: usuario.uid, id: atual.id, apelido: atual.apelido, avatar: atual.avatar || 'lontrilha', escola: atual.escola || '', turma: atual.turma || ''} : null; }

/* ---------- início ---------- */
import('./fale.js?v=2').catch(() => {});   // botão Fale com o Atlas (problemas, ideias e dúvidas)
(async () => {
  if (!(await ativa())) return;
  window.AtlasConta = {registro, jogador, ativa: true, avatar: imgAvatar};
  try { await firebase(); } catch (e) {
    console.warn('Conta indisponível', e);
    tela('Sem conexão', `<p>Não foi possível conectar à conta do Atlas agora. Para jogar, é preciso entrar com a conta Google.</p><p class="ac-nota">Confira a internet e tente de novo.</p><div class="ac-linha"><button class="ac-bt" type="button" id="acDenovo">Tentar de novo</button></div><p><a class="ac-bt link" href="${RAIZ}">Voltar ao site do Atlas</a></p>`);
    q('#acDenovo').onclick = () => location.reload();
    return;
  }
  import('./progresso.js?v=3').catch(() => {});   // reenvia resultados de ranking que ficaram na fila sem internet
  // limpa um login por redirecionamento que tenha ficado pela metade (versão anterior)
  A.getRedirectResult(auth).catch(() => {});
  A.onAuthStateChanged(auth, async u => {
    usuario = u; atual = null;
    if (!u) return telaEntrar();
    // sem internet a escrita fica na fila do Firebase: não espera por ela
    F.setDoc(F.doc(db, 'contas', u.uid), {email: u.email || '', visto: F.serverTimestamp()}, {merge: true}).catch(() => {});
    const guardada = listaGuardada();
    try {
      if (navigator.onLine === false && guardada) { jogadores = guardada; semRede = true; }
      else await carregaJogadores();
    } catch (e) {
      if (guardada) { jogadores = guardada; semRede = true; }
      else {
        console.error(e);
        const off = navigator.onLine === false || /unavailable|offline|network/i.test(String(e.code || e.message || ''));
        tela('Conta', off
          ? `<p>Sem internet agora. Na primeira vez em cada aparelho, a lista de jogadores precisa ser carregada com internet; depois disso dá para jogar sem conexão.</p><p class="ac-nota">Conectado como ${esc(u.email)}.</p><div class="ac-linha"><button class="ac-bt" type="button" id="acDenovo">Tentar de novo</button></div>`
          : `<p>Não foi possível carregar os jogadores desta conta (${esc(e.code || e.message || '')}).</p><p class="ac-nota">Conectado como ${esc(u.email)}.</p><div class="ac-linha"><button class="ac-bt" type="button" id="acDenovo">Tentar de novo</button><button class="ac-bt sec" type="button" id="acSair2">Sair e entrar com outra conta</button></div>`);
        q('#acDenovo').onclick = () => location.reload();
        if (q('#acSair2')) q('#acSair2').onclick = () => A.signOut(auth);
        if (q('#acFechar')) q('#acFechar').onclick = fecha;
        return;
      }
    }
    // a internet voltou com a página aberta: atualiza a lista guardada
    if (semRede) addEventListener('online', () => carregaJogadores().catch(() => {}), {once: true});
    let s = null; try { s = JSON.parse(sessionStorage.getItem(SESSAO) || 'null'); } catch (e) {}
    const j = s && s.uid === u.uid && jogadores.find(x => x.id === s.id);
    // conta com um só jogador e sem senha: entra direto nele (não pergunta de novo a cada visita)
    const unico = jogadores.length === 1 && !jogadores[0].pin ? jogadores[0] : null;
    if (j) define(j); else if (unico) define(unico); else telaQuem();
  });
})();
