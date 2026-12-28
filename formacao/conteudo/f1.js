/* Formação · Módulo 1 · O Atlas na prática: livro, site e jogos (7 h) */
(function () {
const F = window.FORMACAO, S = F.site, A = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
CURSO.unidades.push({
  id: "f1", num: 1, cor: "laranja", tipo: "7 horas", carga: "7 h", titulo: "O Atlas na prática: livro, site e jogos",
  medalha: { nome: "Explorador(a) do Atlas", sigla: "F1" },
  resumo: "Encontro de abertura e mão na massa: conhecer o Atlas impresso por dentro, usar o site e preparar os jogos nos aparelhos da sua escola.",
  apresentacao: "<p>Este módulo é prático. Você vai abrir o Atlas impresso e entender como ele foi organizado, usar cada parte do site e testar os jogos nos computadores, tablets e no projetor da sua escola. No fim, terá tudo pronto para usar o Atlas com a turma, com ou sem internet.</p><p><b>Precisa de ajuda com o computador ou o tablet?</b> Antes de seguir, faça a " + A(F.informatica, "Informática básica") + ", curso gratuito do Atlas. Os módulos 1 a 6 cobrem tudo o que esta formação usa.</p>",
  fechamento: {
    pontos: ["O Atlas impresso é a base: cada capítulo abre com os temas, os mapas e as habilidades da BNCC que dialogam com ele.", "O site amplia o livro: mapas em alta resolução, capítulos em PDF, patrimônios com fotos e os jogos.", "Os jogos funcionam no navegador do computador, do tablet e do celular, com a conta do Atlas.", "Antes de levar para a turma, teste nos aparelhos da escola e tenha um plano sem internet."],
    cola: [["Atlas impresso", "capítulos, mapas, tabela da BNCC, QR Codes"], ["Site", "atlasmacacu.com.br"], ["Conta", "tela Quem está jogando?"], ["Jogar na turma", "Conquista de Macacu"], ["Sem internet", "PDFs baixados + Conquista no modo Treinar"]]
  },
  licoes: [
  { id: "f1-l1", titulo: "Encontro de abertura", estudo: 10, tarefa: 180, presencial: true, tarefaTxt: "mini oficina presencial, com a equipe do Atlas",
    resumo: "O percurso da formação e a mini oficina presencial: o Atlas impresso, o site e um circuito com os jogos.",
    objetivos: ["Conhecer o percurso, as entregas e o certificado", "Participar da mini oficina de abertura", "Fazer o diagnóstico do seu uso do computador e do tablet"],
    blocos: [
      { t: "txt", x: "<p>A formação tem 40 horas, em cinco módulos. O percurso segue quatro movimentos: <b>conhecer</b> o Atlas e o município (módulos 1 e 2), <b>experimentar</b> os jogos como estudante e como professor (módulo 3), <b>planejar</b> uma sequência para a sua turma (módulo 4) e <b>aplicar, avaliar e compartilhar</b> (módulo 5). Cada lição tem um tempo de estudo on-line e um tempo de tarefa: ler o Atlas, jogar, investigar, planejar ou aplicar.</p>" },
      { t: "tab", cab: ["Módulo", "O que você produz", "Horas"], linhas: [["1. O Atlas na prática", "O mapa do Atlas para a sua turma e o teste dos jogos na escola", "7 h"], ["2. Cachoeiras de Macacu pelo Atlas", "O caderno de investigação dos temas e a ficha da localidade da escola", "9 h"], ["3. Jogos e aprendizagem", "As fichas de análise dos jogos e a ficha de uso do jogo escolhido", "6 h"], ["4. Planejar com o Atlas", "Entrega 1: o plano de aula", "8 h"], ["5. Aplicar, avaliar e compartilhar", "Entrega 2: o relato de prática", "10 h"]] },
      { t: "txt", x: "<p><b>O Caderno da formação.</b> Todas as tarefas são registradas num único documento seu, o " + (F.modeloCaderno && F.modeloCaderno.startsWith("http") ? A(F.modeloCaderno, "Caderno da formação") : "Caderno da formação") + ". Faça uma cópia agora (Arquivo › Fazer uma cópia). Ele vira a memória do seu percurso e a base do plano e do relato.</p>" },
      { t: "h3", x: "A mini oficina de abertura (presencial, 3 horas)" },
      { t: "txt", x: "<p>No encontro, a equipe apresenta o Atlas impresso e o site, e você joga em um circuito de estações, com tempo livre e uma partida coletiva do Conquista de Macacu. A roda final, \"O que dá para ensinar com isso?\", junta as ideias do grupo. Leve o celular carregado e, se tiver, um Atlas impresso da sua escola.</p>" },
      { t: "nota", tipo: "atencao", titulo: "Diagnóstico digital", x: "<p>Você consegue, sem ajuda: abrir o navegador e digitar um endereço; baixar um arquivo e encontrá-lo; entrar com uma conta Google; projetar a tela do computador? Se respondeu não a alguma, faça antes os módulos correspondentes da " + A(F.informatica, "Informática básica") + ". Não conta para a carga horária desta formação, mas faz toda a diferença.</p>" },
      { t: "conf", id: "conf-f1-abertura", x: "Participei do encontro de abertura (ou fiz a mini oficina com a equipe da minha escola) e fiz a cópia do Caderno da formação", xp: 20 }
    ] },
  { id: "f1-l2", titulo: "O Atlas impresso por dentro", estudo: 10, tarefa: 75, tarefaTxt: "folhear o Atlas e montar o mapa do Atlas para a sua turma",
    resumo: "Como o livro foi organizado: eixos, capítulos, mapas, a tabela da BNCC e os QR Codes.",
    objetivos: ["Reconhecer a organização do Atlas", "Ler a tabela de habilidades da BNCC na abertura dos capítulos", "Escolher os capítulos e mapas mais úteis para a sua turma"],
    blocos: [
      { t: "txt", x: "<p>O Atlas Macacu foi escrito para a escola. Ele reúne, na escala do município, aspectos históricos, geográficos e socioeconômicos de Cachoeiras de Macacu, com mapas, fotos, gráficos e textos curtos. Três características ajudam muito o professor:</p><ul><li><b>Capítulos curtos e independentes</b>: cada um pode ser usado sozinho, numa ou duas aulas.</li><li><b>A tabela da BNCC</b>: no alto da primeira página de cada capítulo estão os códigos das habilidades com que o tema dialoga, por segmento e componente. É um ponto de partida para o planejamento, não uma lista fechada.</li><li><b>Os QR Codes</b>: levam do livro para o site, onde há mapas em alta resolução e materiais extras.</li></ul>" },
      { t: "txt", x: "<p>O livro vai da localização e da organização do território (localidades, distrito único, rural e urbano) à história e aos caminhos, aos patrimônios, à geodiversidade (relevo, rochas, águas, clima), à Mata Atlântica e às unidades de conservação, à população, à economia e aos serviços, como educação e saneamento.</p>" },
      { t: "img", src: "img/localidades.webp", alt: "Mapa das localidades de Cachoeiras de Macacu, do Atlas Macacu", leg: "Mapa de localidades (Atlas Macacu, p. 23): um dos mapas mais usados em sala." },
      { t: "nota", tipo: "dica", titulo: "Tarefa: o mapa do Atlas para a sua turma (75 min)", x: "<p>Com o livro em mãos, folheie todos os capítulos e preencha no Caderno uma tabela com três colunas: <b>capítulo</b>, <b>o que serve para a minha turma</b> (um mapa, um gráfico, uma foto, um texto) e <b>em que momento do ano eu usaria</b>. Marque os dois capítulos que você mais quer usar: eles vão guiar os módulos seguintes.</p>" },
      { t: "quiz", q: "Onde o Atlas indica as habilidades da BNCC com que cada tema dialoga?", ops: ["No alto da primeira página de cada capítulo", "Num anexo separado, no fim do livro", "Só no site, nunca no livro impresso"], certa: 0, exp: "Cada capítulo abre com a tabela de códigos, por segmento e componente." },
      { t: "conf", id: "conf-f1-mapa-atlas", x: "Preenchi no Caderno o mapa do Atlas para a minha turma e escolhi dois capítulos", xp: 20 }
    ] },
  { id: "f1-l3", titulo: "O site do Atlas", estudo: 10, tarefa: 50, tarefaTxt: "explorar o site, baixar um mapa e um capítulo",
    resumo: "Mapas em alta resolução, capítulos em PDF, Patrimônios no mapa, jogos e cursos.",
    objetivos: ["Encontrar e baixar mapas e capítulos", "Usar a página Patrimônios no mapa", "Saber o que o site oferece para a aula"],
    blocos: [
      { t: "tab", cab: ["Parte do site", "Para que serve na aula"], linhas: [
        [A(S + "#mapas", "Mapas"), "Projetar um mapa em alta resolução e aproximar detalhes que o impresso não mostra; imprimir para grupos"],
        [A(S, "Capítulos em PDF"), "Ler no tablet ou no celular; imprimir um capítulo para a turma; levar para casa"],
        [A(S + "patrimonios/", "Patrimônios no mapa"), "Ver fotos, histórias e como chegar a cachoeiras, igrejas, ruínas, praças e engenhos; enviar fotos com crédito"],
        [A(S + "#jogos", "Jogos"), "Jogar no navegador, sem instalar nada, em qualquer aparelho"],
        [A(S + "informatica/", "Cursos"), "Informática básica para a turma e Programando com o Atlas para quem quer criar"]] },
      { t: "img", src: "img/patr-jogo.jpg", alt: "A página Patrimônios no mapa do site do Atlas", leg: "Patrimônios no mapa: fotos enviadas pela comunidade, com crédito." },
      { t: "nota", tipo: "dica", titulo: "Tarefa (50 min)", x: "<p>1. Baixe um mapa e um capítulo dos dois que você escolheu na lição anterior e guarde numa pasta \"Atlas\" no computador da escola ou no Drive. 2. Na página Patrimônios, encontre um patrimônio perto da sua escola e anote no Caderno o que o site informa. 3. Se tiver uma boa foto de um lugar do município, envie pela página.</p>" },
      { t: "conf", id: "conf-f1-site", x: "Baixei um mapa e um capítulo e registrei um patrimônio perto da escola", xp: 15 }
    ] },
  { id: "f1-l4", titulo: "Os jogos nos aparelhos da sua escola", estudo: 10, tarefa: 60, tarefaTxt: "testar os jogos no laboratório, nos tablets e no projetor",
    resumo: "A conta do Atlas, os modos de jogo, o Conquista no projetor e o teste nos aparelhos reais.",
    objetivos: ["Entrar com a conta e cadastrar jogadores", "Criar uma sala do Conquista no modo Jogar na turma", "Testar os jogos nos aparelhos da escola"],
    blocos: [
      { t: "txt", x: "<p>Os jogos funcionam no navegador. Com a tela <b>Quem está jogando?</b>, uma conta Google guarda vários jogadores, cada um com um nome e uma senha curta de 4 números. Assim, num tablet compartilhado, cada estudante escolhe o próprio nome e tem os pontos e o progresso guardados. Crianças e adolescentes jogam com a conta de um adulto responsável, como a da escola.</p><p>O <b>Conquista de Macacu</b> tem o modo <b>Jogar na turma</b>: o aparelho que cria a sala vira o telão, no projetor, e as equipes entram pelos tablets com um código. Sem internet, o modo <b>Treinar</b> joga contra equipes do computador.</p>" },
      { t: "img", src: "img/conq-jogo.jpg", alt: "A mesa do Conquista de Macacu", leg: "Conquista de Macacu: o telão mostra o mapa das 61 localidades." },
      { t: "tab", cab: ["Teste", "Aparelho", "Funcionou?"], linhas: [["Abrir o site e entrar com a conta", "Computador e tablet", "☐"], ["Jogar uma rodada do Onde fica?", "Tablet", "☐"], ["Abrir a Expedição Macacu (3D)", "Computador e tablet", "☐"], ["Criar sala do Conquista no projetor e entrar por dois tablets", "Projetor + tablets", "☐"], ["Abrir um capítulo em PDF", "Tablet", "☐"]] },
      { t: "nota", tipo: "dica", titulo: "Tarefa (60 min)", x: "<p>Faça os testes da tabela na sua escola e anote no Caderno o que funcionou e o que não funcionou (modelo do aparelho, internet). Avise a equipe do Atlas sobre os problemas pelo atlasmacacu@gmail.com.</p>" },
      { t: "conf", id: "conf-f1-teste", x: "Testei os jogos nos aparelhos da minha escola e registrei o resultado", xp: 20 }
    ] },
  { id: "f1-l5", titulo: "Organizar a aula: laboratório, tablets e sem internet", estudo: 10, tarefa: 30, tarefaTxt: "escrever o plano B da sua escola",
    resumo: "Rotina, duplas, cuidado com contas e dados dos estudantes e o plano para quando a internet cair.",
    objetivos: ["Planejar a rotina de uma aula com aparelhos", "Cuidar das contas e dos dados dos estudantes", "Ter um plano sem internet"],
    blocos: [
      { t: "tab", cab: ["Momento", "No laboratório", "Com tablets"], linhas: [["Antes", "Ligar e testar as máquinas; endereço no quadro", "Carregar na véspera; conferir o Wi-Fi"], ["Começo", "Combinar a tarefa e o tempo, com o Atlas aberto", "Distribuir por número; telas para baixo enquanto explica"], ["Durante", "Circular, observar, anotar", "Duplas com papéis: quem toca, quem consulta o livro"], ["Fim", "Sair das contas e fechar as abas", "Sair das contas e recolher"]] },
      { t: "txt", x: "<p><b>Contas e dados.</b> A Lei Geral de Proteção de Dados (Lei nº 13.709/2018) pede cuidado especial com dados de crianças e adolescentes. Nos jogos do Atlas, os estudantes usam só um nome de jogador; quem entra com a conta Google é um adulto responsável. Em aparelhos compartilhados, sempre sair da conta no fim.</p><p><b>Sem internet.</b> Toda aula com o Atlas pode acontecer com o livro: tenha os capítulos em PDF baixados, mapas impressos e, para jogar, o Conquista no modo Treinar ou uma versão do jogo no quadro (o Palavras do Atlas e o Onde fica? funcionam bem assim).</p>" },
      { t: "nota", tipo: "dica", titulo: "Tarefa (30 min)", x: "<p>Escreva no Caderno o plano B da sua escola: o que você faz se a internet cair no meio da aula com os jogos.</p>" },
      { t: "quiz", q: "Num tablet compartilhado, o que garante que cada estudante tenha o próprio progresso sem dar dados pessoais?", ops: ["Os jogadores da tela Quem está jogando?, com nome e senha de 4 números na conta de um adulto", "Uma conta de e-mail criada para cada estudante da turma", "Anotar os pontos de cada estudante numa folha no fim da aula"], certa: 0, exp: "Vários jogadores cabem numa conta da escola, sem dados pessoais dos estudantes." },
      { t: "conf", id: "conf-f1-planob", x: "Escrevi no Caderno o plano B da minha escola", xp: 10 }
    ] }
  ]
});
})();
