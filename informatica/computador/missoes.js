/* Missões do Computador do Atlas (módulos 1 a 4 da Informática básica).
   Cada passo tem um texto (t) e uma conferência (ok). "so" limita o passo a um modo (tablet ou pc).
   No tablet, as missões do mouse pedem o mouse virtual (o touchpad da tela). */
(function () {
const V = (a, tipo, f) => a.log().some(l => l.tipo === tipo && (!f || f(l)) && (a.modo !== "tablet" || l.origem === "virtual"));
const L = (a, tipo, f) => a.log().some(l => l.tipo === tipo && (!f || f(l)));
const pasta = (a, nome, pai) => a.FS.find(f => f.tipo === "pasta" && f.nome.toLowerCase() === nome.toLowerCase() && (!pai || f.pai === pai));
const txt = a => a.textoNotas();
const tabletToque = "toque e segure, ou use o botão Direito do mouse virtual";

window.MISSOES = {
  /* ---------- Módulo 1 ---------- */
  "ligar": {
    titulo: "Ligar, entrar e desligar",
    intro: "O computador está desligado. Vamos ligar, entrar com o PIN de treino e depois desligar do jeito certo.",
    preparar: S => S.estadoInicial.desligar(),
    passos: [
      { t: "Aperte o botão de ligar, no meio da tela preta.", ok: a => a.tem("ligou") },
      { t: { pc: "Na tela de bloqueio, clique em qualquer lugar ou aperte uma tecla.", tablet: "Na tela de bloqueio, toque em qualquer lugar." }, ok: a => a.tem("desbloqueou") },
      { t: "Digite o PIN 1234 e entre.", ok: a => a.tem("entrou") },
      { t: "Abra o menu Iniciar: o botão laranja no centro da barra de tarefas.", ok: a => a.tem("entrou") && L(a, "iniciar-abriu") },
      { t: "Toque no botão de ligar e desligar, no canto do menu Iniciar, e escolha Desligar.", ok: a => a.tem("desligou") }
    ]
  },
  "mouse": {
    titulo: "Clique, dois cliques e arrastar",
    intro: { pc: "Use o mouse do computador.", tablet: "No tablet, você vai usar um mouse de mentira: o touchpad que aparece na tela, igual ao de um notebook." },
    preparar: S => { S.novoArq("desk", "Meus desenhos", "pasta"); },
    passos: [
      { so: "tablet", t: "Toque em Mouse, no canto direito da barra de tarefas, para ligar o mouse virtual.", ok: a => a.tem("ligou-mouse") },
      { t: { pc: "Clique uma vez no ícone Lixeira para selecionar.", tablet: "Deslize um dedo no touchpad para levar a setinha até a Lixeira. Depois dê um toque leve no touchpad: é um clique, e o ícone fica selecionado." }, ok: a => V(a, "clique", l => l.alvo === "lixeira") },
      { t: { pc: "Dê dois cliques rápidos no Bloco de notas para abrir.", tablet: "Leve a setinha até o Bloco de notas e dê dois toques rápidos no touchpad: são dois cliques." }, ok: a => V(a, "duplo", l => l.alvo === "notas") },
      { t: "Feche o Bloco de notas clicando no X, no canto de cima da janela.", ok: a => V(a, "fechou", l => l.app === "notas") },
      { t: { pc: "Arraste a foto Serra do Mar.jpg para dentro da pasta Meus desenhos: segure o botão do mouse em cima da foto, leve até a pasta e solte.", tablet: "Arraste a foto Serra do Mar.jpg para a pasta Meus desenhos: leve a setinha até a foto, segure o botão Esquerdo, deslize o outro dedo no touchpad até a pasta e solte o botão." }, ok: a => { const p = pasta(a, "Meus desenhos", "desk"); return p && a.noLugar("Serra do Mar.jpg", p.id) && V(a, "moveu"); } }
    ]
  },
  "direito": {
    titulo: "O botão direito e os menus",
    intro: { pc: "O botão direito do mouse abre um menu com as ações possíveis para aquele lugar.", tablet: "No tablet, tocar e segurar faz o papel do botão direito. Você também pode usar o botão Direito do mouse virtual." },
    passos: [
      { t: { pc: "Clique com o botão direito num espaço vazio da área de trabalho.", tablet: `Num espaço vazio da área de trabalho, ${tabletToque}.` }, ok: a => a.tem("menu-direito") },
      { t: "No menu, escolha Nova pasta.", ok: a => L(a, "criou-pasta", l => l.pai === "desk") },
      { t: "Dê o nome Meus trabalhos para a pasta e confirme com Enter (ou toque fora).", ok: a => !!pasta(a, "Meus trabalhos", "desk") },
      { t: { pc: "Clique com o botão direito na pasta Meus trabalhos e escolha Abrir.", tablet: `Na pasta Meus trabalhos, ${tabletToque}, e escolha Abrir.` }, ok: a => L(a, "abriu-pasta", l => l.nome === "Meus trabalhos") }
    ]
  },

  /* ---------- Módulo 2 ---------- */
  "area": {
    titulo: "Área de trabalho e ícones",
    passos: [
      { t: "Abra a foto Serra do Mar.jpg que está na área de trabalho (dois cliques).", ok: a => L(a, "viu-foto", l => l.nome === "Serra do Mar.jpg") },
      { t: "Feche a foto no X.", ok: a => L(a, "fechou", l => l.app === "fotos") },
      { t: "Abra o atalho Arquivos da área de trabalho.", ok: a => L(a, "abriu", l => l.app === "explorador") },
      { t: { pc: "Feche a janela. Depois clique com o botão direito num espaço vazio da área de trabalho e escolha Personalizar.", tablet: `Feche a janela. Depois, num espaço vazio da área de trabalho, ${tabletToque}, e escolha Personalizar.` }, ok: a => L(a, "menu-direito") && L(a, "fechou", l => l.app === "explorador") },
      { t: "Escolha outro papel de parede.", ok: a => L(a, "trocou-fundo", l => l.fundo !== "") }
    ]
  },
  "iniciar": {
    titulo: "Menu Iniciar e barra de tarefas",
    passos: [
      { t: "Abra o menu Iniciar (botão laranja no centro da barra de tarefas).", ok: a => a.tem("iniciar-abriu") },
      { t: "No menu Iniciar, abra o Bloco de notas.", ok: a => L(a, "iniciar-programa", l => l.app === "notas") },
      { t: "Abra o Iniciar de novo, digite navegador na caixa de pesquisa e abra o resultado.", ok: a => L(a, "pesquisou-iniciar", l => l.app === "navegador") },
      { t: "Repare na barra de tarefas: os dois programas abertos têm um tracinho embaixo. Toque no ícone do Bloco de notas na barra para trazê-lo para a frente.", ok: a => L(a, "barra-clicou", l => l.app === "notas") }
    ]
  },
  "janelas": {
    titulo: "Minimizar, maximizar e fechar",
    preparar: S => { S.abrir("notas"); },
    passos: [
      { t: "Minimize o Bloco de notas: o botão com um traço, em cima à direita.", ok: a => L(a, "minimizou", l => l.app === "notas") },
      { t: "Traga a janela de volta tocando no ícone do Bloco de notas na barra de tarefas.", ok: a => L(a, "restaurou", l => l.app === "notas") },
      { t: "Maximize a janela: o botão com um quadradinho. Ela ocupa a tela toda.", ok: a => L(a, "maximizou", l => l.app === "notas") },
      { t: "Toque no mesmo botão (agora com dois quadradinhos) para a janela voltar ao tamanho de antes.", ok: a => L(a, "voltou-tamanho", l => l.app === "notas") },
      { t: "Feche o Bloco de notas no X.", ok: a => L(a, "fechou", l => l.app === "notas") }
    ]
  },
  "varias": {
    titulo: "Várias janelas ao mesmo tempo",
    passos: [
      { t: "Abra o Explorador de arquivos e o Navegador (pela barra de tarefas ou pelo Iniciar).", ok: a => a.abertoAlgum("explorador") && a.abertoAlgum("navegador") },
      { t: "Arraste uma janela pela barra de cima (onde está o nome) para outro lugar da tela.", ok: a => a.tem("moveu-janela") },
      { t: "Mude o tamanho de uma janela arrastando o canto de baixo, à direita.", ok: a => a.tem("redimensionou") },
      { t: "Troque de janela tocando nos ícones da barra de tarefas: deixe o Explorador na frente.", ok: a => L(a, "barra-clicou", l => l.app === "explorador") && a.janelas().some(j => j.app === "explorador" && j.foco && !j.min) }
    ]
  },

  /* ---------- Módulo 3 ---------- */
  "letras": {
    titulo: "Onde ficam as letras",
    passos: [
      { t: "Abra o Bloco de notas.", ok: a => a.abertoAlgum("notas") },
      { so: "tablet", t: "Toque em Teclado, na barra de tarefas, para abrir o teclado de computador.", ok: a => a.tem("abriu-teclado") },
      { t: "Toque dentro do Bloco de notas e digite: macacu", ok: a => /macacu/i.test(txt(a)) },
      { t: "Aperte a tecla Enter (ela pula uma linha) e digite: cachoeiras", teclas: ["Enter"], ok: a => /macacu\s*\n\s*cachoeiras/i.test(txt(a)) },
      { t: "Aperte a barra de espaço e digite: de", teclas: [" "], ok: a => /cachoeiras de/i.test(txt(a)) }
    ]
  },
  "acentos": {
    titulo: "Maiúsculas, acentos e símbolos",
    intro: "Shift deixa a próxima letra maiúscula. Para o acento, aperte primeiro a tecla do acento e depois a letra.",
    preparar: S => { S.abrir("notas"); },
    passos: [
      { so: "tablet", t: "Abra o Teclado na barra de tarefas.", ok: a => a.tem("abriu-teclado") },
      { t: "Escreva Cachoeiras de Macacu com C e M maiúsculos (use Shift antes da letra).", teclas: ["Shift"], ok: a => /Cachoeiras de Macacu/.test(txt(a)) },
      { t: "Pule uma linha e escreva Japuíba. O í sai apertando ´ e depois i.", teclas: ["´"], ok: a => /Japuíba/.test(txt(a)) },
      { t: "Pule uma linha e escreva São José da Boa Morte. O ã sai com ~ e depois a.", teclas: ["~"], ok: a => /São José da Boa Morte/.test(txt(a)) },
      { t: "Pule uma linha e escreva o e-mail de treino estudante@escola.com (a @ sai com Shift + 2).", teclas: ["2", "Shift"], ok: a => /estudante@escola\.com/.test(txt(a)) }
    ]
  },
  "editar": {
    titulo: "Apagar, Enter e espaço",
    preparar: S => { S.novoArq("desk", "Recado.txt", "txt", { texto: "Bom dai turma!\nAmanhã teremos aula de campo na Cachoeira de São Joaquim.Levem garrafa de água." }); },
    passos: [
      { t: "Abra o arquivo Recado.txt que está na área de trabalho.", ok: a => /Bom da/.test(txt(a)) },
      { t: "Corrija dai para dia: coloque o cursor depois de dai, apague com Backspace (⌫) e escreva de novo.", teclas: ["Backspace"], ok: a => /Bom dia turma/.test(txt(a)) },
      { t: "Coloque o cursor logo antes de Levem e aperte Enter para começar uma linha nova.", teclas: ["Enter"], ok: a => /Joaquim\.\s*\n\s*Levem/.test(txt(a)) },
      { t: "Salve o arquivo: menu Arquivo › Salvar (no computador também dá Ctrl + S).", ok: a => { const f = a.arquivo("Recado.txt"); return f && /Bom dia turma/.test(f.texto) && /Joaquim\.\s*\n\s*Levem/.test(f.texto); } }
    ]
  },
  "atalhos": {
    titulo: "Atalhos: copiar, colar e desfazer",
    intro: "Atalhos são combinações de teclas. Segure Ctrl e aperte a letra.",
    preparar: S => { const j = S.abrir("notas"); j.ta.value = "Eu uso o Atlas Macacu na escola."; j.hist = [j.ta.value]; },
    passos: [
      { so: "tablet", t: "Abra o Teclado na barra de tarefas.", ok: a => a.tem("abriu-teclado") },
      { t: "Selecione todo o texto com Ctrl + A.", teclas: ["Control", "a"], ok: a => a.tem("atalho-a") },
      { t: "Copie com Ctrl + C.", teclas: ["Control", "c"], ok: a => a.tem("atalho-c") },
      { t: "Leve o cursor para o fim do texto, aperte Enter e cole com Ctrl + V. A frase aparece duas vezes.", teclas: ["Control", "v"], ok: a => (txt(a).match(/Atlas Macacu/g) || []).length >= 2 },
      { t: "Desfaça a colagem com Ctrl + Z.", teclas: ["Control", "z"], ok: a => a.tem("atalho-z") }
    ]
  },

  /* ---------- Módulo 4 ---------- */
  "explorar": {
    titulo: "Arquivos e pastas",
    passos: [
      { t: "Abra o Explorador de arquivos (ícone da pasta na barra de tarefas).", ok: a => a.abertoAlgum("explorador") },
      { t: "Entre na pasta Imagens (na lista da esquerda).", ok: a => L(a, "abriu-pasta", l => l.pasta === "imgs") },
      { t: "Abra a foto Pedra do Colégio (dois cliques).", ok: a => L(a, "viu-foto", l => /Pedra do Col/.test(l.nome)) },
      { t: "Feche a foto e vá para a pasta Documentos.", ok: a => L(a, "abriu-pasta", l => l.pasta === "docs") && L(a, "fechou", l => l.app === "fotos") },
      { t: "Abra o arquivo Trabalho de Geografia.txt.", ok: a => /Trabalho de Geografia/.test(txt(a)) }
    ]
  },
  "criar": {
    titulo: "Criar e renomear",
    passos: [
      { t: "No Explorador, entre em Documentos e crie uma pasta chamada Escola (botão Nova pasta).", ok: a => !!pasta(a, "Escola", "docs") },
      { t: "Entre na pasta Escola e crie dentro dela a pasta Geografia.", ok: a => { const e = pasta(a, "Escola", "docs"); return e && !!pasta(a, "Geografia", e.id); } },
      { t: "Volte para Documentos e renomeie Lista de compras.txt para Lista da feira.txt (selecione e toque em Renomear).", ok: a => a.noLugar("Lista da feira.txt", "docs") }
    ]
  },
  "mover": {
    titulo: "Mover, copiar e apagar",
    preparar: S => { S.novoArq("docs", "Escola", "pasta"); S.novoArq("desk", "rascunho velho.txt", "txt", { texto: "rascunho" }); },
    passos: [
      { t: "Leve as 3 fotos da pasta Downloads para a pasta Imagens: arraste até Imagens, na lista da esquerda, ou use Recortar e Colar.", ok: a => ["Cachoeira de São Joaquim.webp", "Lagoa Azul.webp", "Cachoeira Sete Quedas.webp"].every(n => a.noLugar(n, "imgs")) },
      { t: "Copie Trabalho de Geografia.txt para a pasta Escola (Copiar e Colar). O original fica em Documentos.", ok: a => { const e = pasta(a, "Escola", "docs"); return e && a.noLugar("Trabalho de Geografia.txt", e.id) && a.noLugar("Trabalho de Geografia.txt", "docs"); } },
      { t: "Exclua rascunho velho.txt, que está na área de trabalho.", ok: a => a.noLugar("rascunho velho.txt", "lixeira") }
    ]
  },
  "lixeira": {
    titulo: "A Lixeira",
    preparar: S => { const f = S.novoArq("docs", "Trabalho importante.txt", "txt", { texto: "Não pode perder!" }); S.excluir([f.id]); S.novoArq("desk", "foto tremida.webp", "img", { src: "../img/fotos/h3.webp", leg: "Foto tremida" }); },
    passos: [
      { t: "Arraste foto tremida.webp até a Lixeira da área de trabalho.", ok: a => a.noLugar("foto tremida.webp", "lixeira") },
      { t: "Abra a Lixeira (dois cliques).", ok: a => L(a, "abriu-pasta", l => l.pasta === "lixeira") },
      { t: "Trabalho importante.txt foi apagado por engano. Selecione e toque em Restaurar.", ok: a => a.noLugar("Trabalho importante.txt", "docs") },
      { t: "Esvazie a Lixeira. Atenção: depois disso, não dá mais para recuperar.", ok: a => a.tem("esvaziou") && !a.FS.some(f => f.pai === "lixeira") }
    ]
  },
  "pendrive": {
    titulo: "Pen drive e nuvem",
    preparar: S => { const e = S.novoArq("docs", "Escola", "pasta"); S.novoArq(e.id, "Trabalho de Geografia.txt", "txt", { texto: "Trabalho de Geografia" }); },
    passos: [
      { t: "Conecte o pen drive: toque em Pen drive, na barra de tarefas.", ok: a => a.tem("conectou-pen") },
      { t: "Copie a pasta Escola (que está em Documentos) para o PEN DRIVE (E:).", ok: a => a.FS.some(f => f.tipo === "pasta" && f.nome === "Escola" && f.pai === "pen") },
      { t: "Guarde uma cópia da foto Lagoa Azul.webp (em Downloads) na Nuvem do Atlas.", ok: a => a.noLugar("Lagoa Azul.webp", "nuvem") },
      { t: "Antes de tirar o pen drive, ejete: toque em Pen drive na barra e escolha Ejetar.", ok: a => a.tem("ejetou-pen") }
    ]
  }
};
})();

/* ===================== Módulos 5 a 9 ===================== */
(function () {
const L = (a, tipo, f) => a.log().some(l => l.tipo === tipo && (!f || f(l)));
const has = (s, t) => String(s || "").toLowerCase().includes(t);
const abaAtual = a => { const j = a.nav(); return j ? (j.abas[j.atualA] || {}).u || "" : ""; };
const docEl = (a, nome) => a.docEl(a.arquivoTipo("doc", nome));
const plan = (a, nome) => a.arquivoTipo("plan", nome);
const apres = (a, nome) => a.arquivoTipo("apres", nome);
const perto = (x, y) => typeof x === "number" && Math.abs(x - y) < 0.05;
const formula = (a, f, r, fn) => { const raw = a.celRaw(f, r).toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); return raw.startsWith("=") && fn.some(n => raw.includes(n)); };
const CHUVA = [["jan", 177], ["fev", 200], ["mar", 154], ["abr", 120], ["mai", 66], ["jun", 41], ["jul", 43], ["ago", 47], ["set", 68], ["out", 97], ["nov", 150], ["dez", 198]];
const planChuva = (S, ate, extra) => { const cel = { A1: { v: "Mês", b: false }, B1: { v: "Chuva (mm)", b: false } }; CHUVA.forEach(([m, v], k) => { cel["A" + (k + 2)] = { v: m }; if (k < ate) cel["B" + (k + 2)] = { v: String(v) }; }); if (extra) Object.assign(cel, extra); return S.novoArq("nuvem", "Chuvas em Cachoeiras de Macacu", "plan", { cel }); };
const pc = (pc, tablet) => ({ pc, tablet });

Object.assign(window.MISSOES, {
  /* ---------- Módulo 5 · Navegador e internet ---------- */
  "internet": {
    titulo: "Abrir um site",
    intro: "O navegador do Computador do Atlas abre páginas de treino, sem precisar de internet.",
    passos: [
      { t: "Abra o Navegador (o globo verde na barra de tarefas).", ok: a => a.abertoAlgum("navegador") },
      { t: pc("Clique na barra de endereço, lá em cima, digite atlasmacacu.com.br e aperte Enter.", "Toque na barra de endereço, lá em cima, digite atlasmacacu.com.br e toque em Enter."), ok: a => L(a, "digitou-endereco", l => has(l.url, "atlasmacacu.com.br")) && L(a, "visitou", l => l.url === "atlasmacacu.com.br") },
      { t: "Na página do Atlas, abra o link Jogos do Atlas.", ok: a => L(a, "clicou-link", l => l.url === "atlasmacacu.com.br/jogos") },
      { t: "Use a seta ← (Voltar) para voltar à página anterior.", ok: a => L(a, "voltou-pagina") && abaAtual(a) === "atlasmacacu.com.br" },
      { t: "Feche o navegador no X.", ok: a => L(a, "fechou", l => l.app === "navegador") }
    ]
  },
  "abas": {
    titulo: "Abas e favoritos",
    preparar: S => { S.abrirNavegador("atlasmacacu.com.br"); },
    passos: [
      { t: "Abra uma nova aba no + ao lado da aba do Atlas.", ok: a => L(a, "nova-aba") },
      { t: "Na nova aba, digite jornaldaescola.exemplo na barra de endereço e abra.", ok: a => L(a, "visitou", l => l.url === "jornaldaescola.exemplo") },
      { t: "Volte para a aba do Atlas Macacu, tocando nela.", ok: a => L(a, "trocou-aba") && abaAtual(a) === "atlasmacacu.com.br" },
      { t: "Guarde a página do Atlas nos Favoritos: toque na estrela ☆ no fim da barra de endereço.", ok: a => L(a, "favoritou", l => has(l.url, "atlasmacacu")) },
      { t: "Feche a aba do Jornal da Escola no ✕ dela.", ok: a => L(a, "fechou-aba") && a.nav() && a.nav().abas.length === 1 && abaAtual(a).startsWith("atlasmacacu") }
    ]
  },
  "pesquisar": {
    titulo: "Pesquisar bem",
    intro: "Pergunta da missão: quantas pessoas moravam em Cachoeiras de Macacu no último censo?",
    preparar: S => { S.abrirNavegador(); },
    passos: [
      { t: "No Buscador, pesquise com poucas palavras certeiras: população Cachoeiras de Macacu", ok: a => L(a, "pesquisou", l => has(l.q, "popula") && has(l.q, "macacu")) },
      { t: "Nos resultados, não abra o anúncio (Patrocinado). Abra o resultado do IBGE, a fonte oficial dos dados de população.", ok: a => L(a, "visitou", l => has(l.url, "ibge.gov.br")) },
      { t: pc("Selecione o número da população (56.943), copie com Ctrl + C, abra o Bloco de notas e cole com Ctrl + V.", "Abra o Bloco de notas e escreva nele o número da população que aparece na página do IBGE."), ok: a => /56[.\s]?943/.test(a.textoNotas()) },
      { t: "Feche o navegador. Atenção: a missão só conta se você não tiver clicado no anúncio.", ok: a => L(a, "fechou", l => l.app === "navegador") && !L(a, "visitou", l => has(l.url, "premio-tablet")) }
    ]
  },
  "baixar": {
    titulo: "Baixar e encontrar o arquivo",
    preparar: S => { S.abrirNavegador("atlasmacacu.com.br"); },
    passos: [
      { t: "Abra a página de mapas do Atlas (link Mapas).", ok: a => L(a, "visitou", l => l.url === "atlasmacacu.com.br/mapas") },
      { t: "Baixe o mapa do relevo, no botão azul embaixo dele.", ok: a => L(a, "baixou", l => has(l.nome, "relevo")) },
      { t: "Toque no botão ⤓ (Downloads), no alto do navegador, e escolha Mostrar na pasta.", ok: a => L(a, "mostrou-na-pasta") || L(a, "abriu-pasta", l => l.pasta === "down") },
      { t: "Na pasta Downloads, abra o arquivo Mapa do relevo.pdf.", ok: a => L(a, "abriu-pdf", l => has(l.nome, "relevo")) },
      { t: "Mova o PDF para a pasta Documentos, para não perder no meio dos downloads.", ok: a => a.FS.some(f => has(f.nome, "relevo") && f.tipo === "pdf" && f.pai === "docs") }
    ]
  },

  /* ---------- Módulo 6 · Contas, senhas e segurança ---------- */
  "email": {
    titulo: "Ler e responder um e-mail",
    preparar: S => { S.correio({ logado: true, msgs: ["helena", "secretaria", "biblioteca"] }); S.novoArq("docs", "Resumo dos rios.txt", "txt", { texto: "Resumo dos rios\n\nO rio Macacu nasce na serra e desce até a baía de Guanabara." }); S.atalho("correio", "E-mail"); },
    passos: [
      { t: "Abra o E-mail (o envelope na área de trabalho ou no menu Iniciar).", ok: a => a.abertoAlgum("correio") },
      { t: "Abra a mensagem da Profa. Helena.", ok: a => L(a, "leu-email", l => l.id === "helena") },
      { t: "Toque em ↩ Responder.", ok: a => L(a, "respondeu", l => l.id === "helena") },
      { t: "Toque em 📎 Anexar arquivo e escolha Resumo dos rios.txt, na pasta Documentos.", ok: a => L(a, "anexou", l => has(l.nome, "resumo dos rios")) },
      { t: "Escreva uma frase para a professora e toque em Enviar.", ok: a => L(a, "enviou", l => has(l.para, "helena.prof@escola.exemplo") && l.anexos.some(n => has(n, "resumo")) && l.texto.trim().length >= 3) }
    ]
  },
  "senha": {
    titulo: "Criar uma conta com senha forte",
    intro: "Uma dica: uma frase com três ou mais palavras, que só você sabe, é forte e fácil de lembrar. Exemplo do jeito (não use este!): Lontra-pula-no-Rio-Macacu",
    preparar: S => { S.correio({ logado: false }); S.atalho("correio", "E-mail"); },
    passos: [
      { t: "Abra o E-mail.", ok: a => a.abertoAlgum("correio") },
      { t: "Toque em Criar conta.", ok: a => L(a, "abriu-criar-conta") },
      { t: "Escreva seu nome, escolha um endereço e crie uma senha forte: o medidor precisa ficar verde.", ok: a => L(a, "senha-forte") },
      { t: "Marque a verificação em duas etapas.", ok: a => L(a, "duas-etapas") },
      { t: "Toque em Criar conta.", ok: a => L(a, "criou-conta", l => l.forte && l.duas) }
    ]
  },
  "golpes": {
    titulo: "Caça aos golpes",
    intro: "Cinco mensagens chegaram. Algumas são golpes. Leia cada uma com calma.",
    preparar: S => { S.correio({ logado: true, msgs: ["banco", "biblioteca", "premio", "secretaria", "suporte"] }); S.atalho("correio", "E-mail"); },
    passos: [
      { t: "Abra o E-mail.", ok: a => a.abertoAlgum("correio") },
      { t: pc("Abra a mensagem do Banco Seguro. Sem clicar, pare a setinha em cima do link e leia, embaixo da janela, para onde ele leva.", "Abra a mensagem do Banco Seguro. Sem tocar rápido no link, toque e segure em cima dele e leia, embaixo da janela, para onde ele leva."), ok: a => L(a, "viu-link", l => l.msg === "banco") },
      { t: "Classifique as cinco mensagens: em cada uma, escolha Segura ou Golpe. Leia a explicação que aparece.", ok: a => a.correio().msgs.every(m => m.classe && (m.classe === "golpe") === m.golpe) }
    ]
  },
  "sair": {
    titulo: "Sair da conta e bloquear",
    intro: "Você está usando um computador da escola, que outras pessoas também usam.",
    preparar: S => { S.correio({ logado: true }); S.abrir("correio"); },
    passos: [
      { t: "No alto do E-mail, toque no seu nome e endereço e escolha Sair da conta.", ok: a => L(a, "saiu-conta") },
      { t: "Feche o E-mail.", ok: a => L(a, "fechou", l => l.app === "correio") },
      { t: pc("Bloqueie o computador: menu Iniciar, botão de ligar e desligar, Bloquear. (No Windows de verdade: tecla Windows + L.)", "Bloqueie a tela: menu Iniciar, botão de ligar e desligar, Bloquear. No tablet de verdade, é só apertar o botão de energia uma vez."), ok: a => L(a, "bloqueou") }
    ]
  },

  /* ---------- Módulo 7 · Escrever um documento ---------- */
  "doc-formatar": {
    titulo: "Formatar um convite",
    preparar: S => { S.novoArq("nuvem", "Convite da feira", "doc", { html: "<p>Feira de Ciências da escola</p><p>Venha conhecer os trabalhos sobre os rios de Cachoeiras de Macacu.</p><p>Dia: 20 de novembro</p><p>Local: pátio da escola</p><p>Traga a sua família!</p>" }); S.atalho("documento", "Editor de texto"); },
    passos: [
      { t: "Abra o Editor de texto e, nele, o documento Convite da feira.", ok: a => L(a, "abriu-arquivo", l => l.app === "documento" && has(l.nome, "convite")) },
      { t: pc("Clique na primeira linha (Feira de Ciências da escola) e, na caixa Texto normal, escolha Título.", "Toque na primeira linha (Feira de Ciências da escola) e, na caixa Texto normal, escolha Título."), ok: a => has((docEl(a, "convite").querySelector("h1") || {}).textContent, "feira de ci") },
      { t: "Com o cursor no título, toque no botão Centralizar.", ok: a => { const h = docEl(a, "convite").querySelector("h1"); return !!h && (h.style.textAlign === "center" || h.getAttribute("align") === "center"); } },
      { t: pc("Selecione a linha Dia: 20 de novembro (arraste o mouse por cima) e toque em N (negrito). Faça o mesmo com a linha do Local.", "Selecione a linha Dia: 20 de novembro (toque duas vezes e arraste as alças) e toque em N (negrito). Faça o mesmo com a linha do Local."), ok: a => { const d = docEl(a, "convite"), bs = [...d.querySelectorAll("b,strong")].map(x => x.textContent.toLowerCase()).join(" "); return bs.includes("novembro") && bs.includes("pátio"); } },
      { t: "Feche o documento. Não precisa salvar: o editor salva sozinho na nuvem.", ok: a => L(a, "fechou", l => l.app === "documento") }
    ]
  },
  "doc-imagem": {
    titulo: "Imagem e tabela",
    preparar: S => { S.novoArq("nuvem", "Patrimônios de Macacu", "doc", { html: "<h1>Patrimônios de Macacu</h1><p>A Pedra do Colégio, na Sede, é um dos patrimônios do município. Ela aparece nas fotos do acervo do Atlas Macacu.</p><p><br></p>" }); S.atalho("documento", "Editor de texto"); },
    passos: [
      { t: "Abra o documento Patrimônios de Macacu no Editor de texto.", ok: a => L(a, "abriu-arquivo", l => l.app === "documento" && has(l.nome, "patrim")) },
      { t: "Toque na linha vazia, no fim do texto, e insira a foto Pedra do Colégio: botão Imagem, pasta Imagens.", ok: a => !!docEl(a, "patrim").querySelector('img[src*="n25"]') },
      { t: "Depois da foto, insira uma tabela com 3 linhas e 2 colunas (botão Tabela).", ok: a => { const t = docEl(a, "patrim").querySelector("table"); return !!t && t.rows.length >= 3 && t.rows[0].cells.length >= 2; } },
      { t: "Na primeira linha da tabela, escreva Patrimônio numa célula e Onde fica na outra.", ok: a => { const t = docEl(a, "patrim").querySelector("table"); return !!t && has(t.rows[0].textContent, "patrim") && has(t.rows[0].textContent, "onde fica"); } },
      { t: "Na segunda linha, escreva Pedra do Colégio e Sede.", ok: a => { const t = docEl(a, "patrim").querySelector("table"); return !!t && t.rows[1] && has(t.rows[1].textContent, "pedra do col") && has(t.rows[1].textContent, "sede"); } }
    ]
  },
  "doc-compartilhar": {
    titulo: "Nome, compartilhar e PDF",
    preparar: S => { S.novoArq("nuvem", "Documento sem título", "doc", { html: '<h1 style="text-align: center;">Feira de Ciências da escola</h1><p>Venha conhecer os trabalhos sobre os rios de Cachoeiras de Macacu.</p><p><b>Dia: 20 de novembro</b></p><p><b>Local: pátio da escola</b></p>' }); S.atalho("documento", "Editor de texto"); },
    passos: [
      { t: "Abra o Documento sem título no Editor de texto.", ok: a => L(a, "abriu-arquivo", l => l.app === "documento") },
      { t: "Troque o nome lá em cima, ao lado do ícone azul, para Convite da Feira de Ciências, e aperte Enter.", ok: a => !!a.arquivoTipo("doc", "convite da feira de ci") },
      { t: "Toque em Compartilhar e compartilhe com helena.prof@escola.exemplo como Comentador.", ok: a => L(a, "compartilhou", l => l.para === "helena.prof@escola.exemplo" && l.perm === "comentador") },
      { t: "No menu Arquivo, escolha Baixar como PDF.", ok: a => L(a, "baixou", l => l.ext === "pdf" && has(l.de, "convite")) },
      { t: "Abra a pasta Downloads no Explorador e abra o PDF para conferir.", ok: a => L(a, "abriu-pdf", l => has(l.nome, "convite")) }
    ]
  },

  /* ---------- Módulo 8 · Planilhas ---------- */
  "plan-celulas": {
    titulo: "Células, linhas e colunas",
    intro: "Os números são as chuvas médias de cada mês na sede de Cachoeiras de Macacu, em milímetros (Atlas Macacu).",
    preparar: S => { planChuva(S, 9); S.atalho("planilha", "Planilhas"); },
    passos: [
      { t: "Abra Planilhas e, nela, a planilha Chuvas em Cachoeiras de Macacu.", ok: a => L(a, "abriu-arquivo", l => l.app === "planilha") },
      { t: "Toque na célula B3 (coluna B, linha 3). Veja na barra de fórmulas, em cima, o valor dela: é a chuva de fevereiro.", ok: a => L(a, "selecionou", l => l.ref === "B3") },
      { t: "Em B11, a chuva de outubro, digite 97 e aperte Enter.", ok: a => a.cel(plan(a, "chuvas"), "B11") === 97 },
      { t: "Digite 150 em B12 (novembro) e 198 em B13 (dezembro).", ok: a => { const f = plan(a, "chuvas"); return a.cel(f, "B12") === 150 && a.cel(f, "B13") === 198; } },
      { t: "Deixe a linha de títulos em negrito: toque em A1 e no botão N; depois em B1 e no N.", ok: a => { const f = plan(a, "chuvas"); return a.celB(f, "A1") && a.celB(f, "B1"); } }
    ]
  },
  "plan-formulas": {
    titulo: "Soma, média e máximo",
    preparar: S => { planChuva(S, 12, { A1: { v: "Mês", b: true }, B1: { v: "Chuva (mm)", b: true } }); S.atalho("planilha", "Planilhas"); },
    passos: [
      { t: "Abra a planilha Chuvas em Cachoeiras de Macacu.", ok: a => L(a, "abriu-arquivo", l => l.app === "planilha") },
      { t: "Em A15, escreva Total.", ok: a => has(a.celRaw(plan(a, "chuvas"), "A15"), "total") },
      { t: "Em B15, escreva a fórmula =SOMA(B2:B13) e aperte Enter. Ela soma a chuva do ano todo.", ok: a => { const f = plan(a, "chuvas"); return formula(a, f, "B15", ["SOMA", "SUM"]) && perto(a.cel(f, "B15"), 1361); } },
      { t: "Em A16, escreva Média, e em B16 a fórmula =MÉDIA(B2:B13).", ok: a => { const f = plan(a, "chuvas"); return has(a.celRaw(f, "A16"), "dia") && formula(a, f, "B16", ["MEDIA", "AVERAGE"]) && perto(a.cel(f, "B16"), 1361 / 12); } },
      { t: "Em A17, escreva Maior, e em B17 a fórmula =MÁXIMO(B2:B13). Qual é o mês mais chuvoso?", ok: a => { const f = plan(a, "chuvas"); return formula(a, f, "B17", ["MAXIMO", "MAX"]) && a.cel(f, "B17") === 200; } }
    ]
  },
  "plan-grafico": {
    titulo: "Um gráfico das chuvas",
    preparar: S => { planChuva(S, 12, { A1: { v: "Mês", b: true }, B1: { v: "Chuva (mm)", b: true } }); S.atalho("planilha", "Planilhas"); },
    passos: [
      { t: "Abra a planilha Chuvas em Cachoeiras de Macacu.", ok: a => L(a, "abriu-arquivo", l => l.app === "planilha") },
      { t: "Toque no botão 📊 Gráfico.", ok: a => L(a, "abriu-grafico") },
      { t: "Escolha o tipo Colunas, com rótulos A2:A13 (os meses) e valores B2:B13 (as chuvas).", ok: a => L(a, "grafico", l => l.forma === "colunas" && l.rot === "A2:A13" && l.val === "B2:B13") },
      { t: "Dê ao gráfico o título Chuva por mês em Cachoeiras de Macacu (se já inseriu, toque em Editar gráfico).", ok: a => { const f = plan(a, "chuvas"); return !!(f && f.graf && has(f.graf.titulo, "chuva") && has(f.graf.titulo, "macacu")); } }
    ]
  },

  /* ---------- Módulo 9 · Apresentar e imagens ---------- */
  "captura": {
    titulo: "Captura de tela",
    preparar: S => { const f = S.FS().find(x => x.nome === "Lagoa Azul.webp"); if (f) f.pai = "imgs"; },
    passos: [
      { t: "Abra a foto Lagoa Azul, na pasta Imagens (Explorador de arquivos).", ok: a => L(a, "viu-foto", l => has(l.nome, "lagoa azul")) },
      { t: pc("Abra a Ferramenta de Captura: botão Captura, na barra de tarefas (ou Ctrl + Shift + S).", "Abra a Ferramenta de Captura: botão Captura, na barra de tarefas."), ok: a => L(a, "abriu-captura") },
      { t: pc("Arraste o mouse para escolher só a área da foto.", "Arraste o dedo para escolher só a área da foto."), ok: a => L(a, "capturou", l => l.fontes.some(x => has(x, "n22"))) },
      { t: "Abra a captura: no aviso, toque em Abrir (ou procure em Imagens › Capturas de tela).", ok: a => L(a, "viu-foto", l => has(l.nome, "captura de tela")) }
    ]
  },
  "slides": {
    titulo: "Uma apresentação com imagem",
    preparar: S => { S.atalho("apresentacao", "Apresentações"); },
    passos: [
      { t: "Abra Apresentações e toque em Nova apresentação.", ok: a => L(a, "criou-arquivo", l => l.app === "apresentacao") },
      { t: "No primeiro slide, escreva o título Patrimônios de Macacu.", ok: a => { const f = apres(a); return !!f && has(f.slides[0].tit, "patrim") && has(f.slides[0].tit, "macacu"); } },
      { t: "Toque em ＋ Slide para criar o segundo slide.", ok: a => { const f = apres(a); return !!f && f.slides.length >= 2; } },
      { t: "No segundo slide, escreva um título e coloque uma foto: botão Imagem.", ok: a => { const f = apres(a); return !!f && f.slides.slice(1).some(s => s.tit && s.img); } },
      { t: "Troque o tema, se quiser, e toque em ▶ Apresentar. Passe os slides até o fim.", ok: a => L(a, "apresentou-fim") }
    ]
  },
  "mapas": {
    titulo: "Um mapa do Atlas no slide",
    preparar: S => { S.novoArq("nuvem", "Relevo de Macacu", "apres", { slides: [{ tit: "O relevo de Cachoeiras de Macacu", txt: "", img: null }], tema: "serra" }); S.abrirNavegador("atlasmacacu.com.br"); S.atalho("apresentacao", "Apresentações"); },
    passos: [
      { t: "No navegador, abra a página de mapas do Atlas.", ok: a => L(a, "visitou", l => l.url === "atlasmacacu.com.br/mapas") },
      { t: "Faça uma captura só do mapa do relevo (botão Captura).", ok: a => L(a, "capturou", l => l.fontes.some(x => has(x, "relevo"))) },
      { t: "Abra Apresentações e a apresentação Relevo de Macacu.", ok: a => L(a, "abriu-arquivo", l => l.app === "apresentacao" && has(l.nome, "relevo")) },
      { t: "No slide, toque em Imagem e escolha a captura (Imagens › Capturas de tela).", ok: a => L(a, "slide-imagem", l => l.captura) },
      { t: "No texto do slide, escreva uma frase sobre o mapa e a fonte: Atlas Macacu.", ok: a => { const f = apres(a, "relevo"); return !!f && f.slides.some(s => s.txt.length > 15 && has(s.txt, "atlas macacu")); } }
    ]
  }
});
})();

/* ===================== Configurações, acessibilidade, impressão e módulo 10 ===================== */
(function () {
const L = (a, tipo, f) => a.log().some(l => l.tipo === tipo && (!f || f(l)));
const has = (s, t) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(t);
const abaAtual = a => { const j = a.nav(); return j ? (j.abas[j.atualA] || {}).u || "" : ""; };
const cfg = a => a.cfg ? a.cfg() : {};
const pc = (pc, tablet) => ({ pc, tablet });
Object.assign(window.MISSOES, {
  "hardware": {
    titulo: "Hardware e software deste computador",
    intro: "Quanto de memória este computador tem? E quanto espaço para guardar arquivos? Vamos descobrir.",
    preparar: S => { S.atalho("config", "Configurações"); },
    passos: [
      { t: "Abra as Configurações e entre em Sobre, no fim da lista.", ok: a => L(a, "config-secao", l => l.secao === "sobre") },
      { t: "Abra o Bloco de notas (menu Iniciar) e escreva quanto de memória RAM e quanto de armazenamento este computador tem. Por exemplo: RAM 8 GB, armazenamento 128 GB.", ok: a => { const t = a.textoNotas().toLowerCase().replace(/\s/g, ""); return t.includes("8gb") && t.includes("128"); } },
      { t: "Escreva também, no Bloco de notas, o nome do sistema operacional.", ok: a => has(a.textoNotas(), "windows") }
    ]
  },
  "tipos": {
    titulo: "Cada arquivo no seu lugar",
    intro: "A pasta Downloads está bagunçada. Pelo tipo de cada arquivo, leve tudo para o lugar certo.",
    passos: [
      { t: "Abra o Explorador de arquivos e entre em Downloads.", ok: a => L(a, "abriu-pasta", l => l.pasta === "down") },
      { t: "Leve as três fotos (arquivos .webp) para a pasta Imagens.", ok: a => ["Cachoeira de São Joaquim.webp", "Lagoa Azul.webp", "Cachoeira Sete Quedas.webp"].every(n => a.noLugar(n, "imgs")) },
      { t: "Leve o PDF (Mapa das localidades.pdf) para a pasta Documentos.", ok: a => a.noLugar("Mapa das localidades.pdf", "docs") }
    ]
  },
  "config-basico": {
    titulo: "Ajustar o computador",
    intro: "O computador da sala está sem internet, com o som baixo e a tela escura. Vamos arrumar tudo pelas Configurações.",
    preparar: S => { S.atalho("config", "Configurações"); },
    passos: [
      { t: "Abra as Configurações: o ícone da engrenagem na área de trabalho, ou procure no menu Iniciar.", ok: a => L(a, "abriu-config") },
      { t: "Em Rede e internet, ligue o Wi-Fi e conecte na rede Escola-Estudantes. A senha, escrita no quadro da sala, é macacu2026.", ok: a => cfg(a).rede === "Escola-Estudantes" },
      { t: "Em Sistema, deixe o volume entre 40% e 60% e o brilho em 80% ou mais.", ok: a => { const c = cfg(a); return !c.mudo && c.volume >= 40 && c.volume <= 60 && c.brilho >= 80 && L(a, "config", l => l.chave === "volume"); } },
      { t: "Em Windows Update, baixe e instale as atualizações.", ok: a => a.tem("atualizou") },
      { t: "Em Personalização, troque o papel de parede por um de que você goste.", ok: a => L(a, "trocou-fundo") }
    ]
  },
  "acessibilidade": {
    titulo: "Acessibilidade",
    intro: "Uma colega enxerga pouco de longe. Vamos deixar o computador mais fácil de usar para ela, e depois voltar ao normal.",
    preparar: S => { S.atalho("config", "Configurações"); },
    passos: [
      { t: "Abra as Configurações e entre em Acessibilidade.", ok: a => L(a, "config-secao", l => l.secao === "acess") },
      { t: "Mude o tamanho do texto para 150%. Veja como os ícones e as letras crescem.", ok: a => cfg(a).escala === 150 },
      { t: "Ligue a Lupa e passe o ponteiro pela tela. Depois desligue no botão Desligar a lupa, no alto.", ok: a => L(a, "lupa", l => l.on) && L(a, "lupa", l => !l.on) && !cfg(a).lupa },
      { t: "Ligue o Alto contraste, veja como fica e desligue de novo.", ok: a => L(a, "config", l => l.chave === "contraste" && l.valor) && !cfg(a).contraste },
      { t: "Volte o tamanho do texto para 100%.", ok: a => cfg(a).escala === 100 && L(a, "config", l => l.chave === "escala" && l.valor === 100) }
    ]
  },
  "imprimir": {
    titulo: "Imprimir do jeito certo",
    preparar: S => { S.novoArq("nuvem", "Bilhete aos responsáveis", "doc", { html: "<h1>Saída de campo</h1><p>Na próxima sexta-feira, a turma vai visitar a Pedra do Colégio, na Sede. Saída às 8h e retorno às 11h.</p><p>Assinatura do responsável: ______________________</p>" }); S.atalho("documento", "Editor de texto"); },
    passos: [
      { t: "Abra o Editor de texto e, nele, o documento Bilhete aos responsáveis.", ok: a => L(a, "abriu-arquivo", l => l.app === "documento" && has(l.nome, "bilhete")) },
      { t: "No menu Arquivo, escolha Imprimir.", ok: a => L(a, "abriu-imprimir", l => has(l.nome, "bilhete")) },
      { t: "Mande para a Impressora da secretaria, 30 cópias, em preto e branco (gasta menos tinta).", ok: a => L(a, "imprimiu", l => has(l.nome, "bilhete") && has(l.impressora, "secretaria") && l.copias === 30 && l.cor === "pb") }
    ]
  },
  "checar": {
    titulo: "Checar antes de compartilhar",
    intro: "Uma mensagem chegou no grupo da família dizendo que o Pix vai ser taxado. Será verdade?",
    passos: [
      { t: pc("Abra o Navegador e digite na barra de endereço: grupodafamilia.exemplo/urgente", "Abra o Navegador e digite na barra de endereço: grupodafamilia.exemplo/urgente"), ok: a => L(a, "visitou", l => l.url === "grupodafamilia.exemplo/urgente") },
      { t: "Abra uma aba nova e pesquise no Buscador: pix taxado checagem", ok: a => L(a, "visitou", l => /^busca\?q=/.test(l.url) && has(decodeURIComponent(l.url), "pix")) },
      { t: "Nos resultados, abra a checagem da agência Aos Fatos e leia o que ela concluiu.", ok: a => a.tem("leu-checagem") },
      { t: "Volte à aba da mensagem e escolha o que fazer com ela.", ok: a => L(a, "decidiu", l => l.acao === "checar") }
    ]
  },
  "privacidade": {
    titulo: "Permissões dos aplicativos",
    intro: "Um jogo de cobrinha instalado no computador pede localização, câmera e microfone. Um jogo de cobrinha precisa disso?",
    preparar: S => { S.atalho("config", "Configurações"); },
    passos: [
      { t: "Abra as Configurações e entre em Privacidade e segurança.", ok: a => L(a, "config-secao", l => l.secao === "priv") },
      { t: "Desligue a localização, a câmera e o microfone do Jogo Cobrinha Turbo.", ok: a => { const p = (cfg(a).perm || {}).cobrinha || {}; return p.localizacao === false && p.camera === false && p.microfone === false; } },
      { t: "Deixe a câmera ligada para Câmera e Fotos: esse aplicativo precisa dela.", ok: a => ((cfg(a).perm || {}).fotos || {}).camera === true && L(a, "permissao", l => l.app === "cobrinha") }
    ]
  },
  "final": {
    titulo: "Desafio final: o trabalho sobre o clima",
    intro: "Junte tudo o que aprendeu: pesquisar, escrever, calcular e apresentar. O tema é o clima de Cachoeiras de Macacu.",
    preparar: S => { S.atalho("documento", "Editor de texto"); S.atalho("planilha", "Planilhas"); S.atalho("apresentacao", "Apresentações"); },
    passos: [
      { t: "No Navegador, pesquise sobre o clima de Cachoeiras de Macacu e abra a página do Atlas Macacu.", ok: a => L(a, "visitou", l => l.url === "atlasmacacu.com.br/clima") },
      { t: "No Editor de texto, crie um documento e dê o nome Trabalho sobre o clima.", ok: a => !!a.arquivoTipo("doc", "clima") },
      { t: "Escreva um título (estilo Título) e um parágrafo com o mês mais chuvoso e o menos chuvoso, segundo o Atlas.", ok: a => { const d = a.docEl(a.arquivoTipo("doc", "clima")); const t = d.textContent.toLowerCase(); return !!d.querySelector("h1") && t.includes("fevereiro") && t.includes("junho"); } },
      { t: "Numa planilha nova chamada Chuva do verão, escreva dez, jan e fev com as chuvas 198, 177 e 200, e some com a fórmula =SOMA.", ok: a => { const f = a.arquivoTipo("plan", "ver"); if (!f) return false; return Object.keys(f.cel || {}).some(r => String(a.celRaw(f, r)).toUpperCase().replace(/\s/g, "").match(/^=(SOMA|SUM)\(/) && Math.abs(a.cel(f, r) - 575) < 0.01); } },
      { t: "Numa apresentação nova, faça um slide com título, uma imagem e a fonte: Atlas Macacu.", ok: a => { const f = a.arquivoTipo("apres"); return !!f && f.slides.some(x => x.img && has(x.txt + " " + x.tit, "atlas macacu")); } }
    ]
  },
  "creditos": {
    titulo: "Usar uma foto com crédito",
    intro: "Você vai usar uma foto da Lagoa Azul num trabalho. Quem fez a foto?",
    passos: [
      { t: "No Navegador, abra a página atlasmacacu.com.br/patrimonios/lagoa-azul (ou pesquise lagoa azul no Buscador).", ok: a => L(a, "visitou", l => l.url === "atlasmacacu.com.br/patrimonios/lagoa-azul") },
      { t: "Abra o Crédito da foto, embaixo da imagem.", ok: a => a.tem("viu-credito") },
      { t: "Abra o Bloco de notas e escreva a legenda com o crédito. Por exemplo: Lagoa Azul, Santa Fé. Foto: @guiademacacu e Jâmerson Carvalho.", ok: a => { const t = a.textoNotas(); return has(t, "lagoa") && (has(t, "jamerson") || has(t, "guiademacacu")); } }
    ]
  }
});
})();
