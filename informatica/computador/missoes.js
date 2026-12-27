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
