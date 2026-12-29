/* Formação · Módulo 1 · O Atlas na prática: livro, site e jogos (7 h) */
(function () {
const F = window.FORMACAO, S = F.site, A = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
CURSO.unidades.push({
  id: "f1", num: 1, cor: "laranja", tipo: "7 horas", carga: "7 h", titulo: "O Atlas na prática: livro, site e jogos",
  medalha: { nome: "Explorador(a) do Atlas", sigla: "F1" },
  resumo: "Encontro de abertura e mão na massa: conhecer o Atlas impresso por dentro, usar o site e preparar os jogos nos aparelhos da sua escola.",
  apresentacao: "<p>Este módulo é prático. Você vai abrir o Atlas impresso e entender como ele foi organizado, usar cada parte do site e testar os jogos nos computadores, tablets e no projetor da sua escola. No fim, terá tudo pronto para usar o Atlas com a turma, com ou sem internet.</p><p><b>Precisa de ajuda com o computador ou o tablet?</b> Antes de seguir, faça a " + A(F.informatica, "Informática básica") + ", curso gratuito do Atlas. Os módulos 1 a 6 cobrem tudo o que esta formação usa.</p>",
  fechamento: {
    pontos: ["O Atlas impresso é a base: capítulos curtos, que podem ser usados sozinhos, com mapas, fotos, gráficos e textos sobre o município.", "O site amplia o livro: mapas em alta resolução, capítulos em PDF, patrimônios com fotos, os jogos e a busca nos currículos.", "Os jogos funcionam no navegador do computador, do tablet e do celular, com a conta do Atlas.", "Antes de levar para a turma, teste nos aparelhos da escola e tenha um plano sem internet."],
    cola: [["Atlas impresso", "capítulos curtos, mapas, fotos e gráficos"], ["Site", "atlasmacacu.com.br"], ["Currículos", "atlasmacacu.com.br/curriculos"], ["Conta", "tela Quem está jogando?"], ["Jogar na turma", "Conquista de Macacu"], ["Sem internet", "PDFs baixados + Conquista no modo Treinar"]]
  },
  licoes: [
  { id: "f1-l1", titulo: "Encontro de abertura", estudo: 10, tarefa: 180, presencial: true, tarefaTxt: "mini oficina presencial, com a equipe do Atlas",
    resumo: "O percurso da formação, o Caderno digital e a mini oficina presencial: o Atlas impresso, o site e um circuito com os jogos.",
    objetivos: ["Conhecer o percurso, as entregas e o certificado", "Começar o seu Caderno da formação", "Participar da mini oficina de abertura e fazer o diagnóstico digital"],
    blocos: [
      { t: "txt", x: "<p>A formação tem 40 horas, em cinco módulos. O percurso segue quatro movimentos: <b>conhecer</b> o Atlas e o município (módulos 1 e 2), <b>experimentar</b> os jogos como estudante e como professor (módulo 3), <b>planejar</b> uma sequência para a sua turma (módulo 4) e <b>aplicar, avaliar e compartilhar</b> (módulo 5). Cada lição tem um tempo de estudo on-line e um tempo de tarefa: ler o Atlas, jogar, investigar, planejar ou aplicar.</p><p>Você pode começar por qualquer módulo. Dentro de cada módulo, as lições abrem em ordem, porque uma prepara a outra.</p>" },
      { t: "tab", cab: ["Módulo", "O que você produz", "Horas"], linhas: [["1. O Atlas na prática", "O mapa do Atlas para a sua turma e o teste dos jogos na escola", "7 h"], ["2. Cachoeiras de Macacu pelo Atlas", "A investigação dos temas e a ficha da situação geográfica da escola", "9 h"], ["3. Jogos e aprendizagem", "As fichas de análise dos jogos e a ficha de uso do jogo escolhido", "6 h"], ["4. Planejar com o Atlas", "Entrega 1: o plano de aula", "8 h"], ["5. Aplicar, avaliar e compartilhar", "Entrega 2: o relato de prática", "10 h"]] },
      { t: "h3", x: "O seu Caderno da formação" },
      { t: "txt", x: "<p>As tarefas têm sempre três partes: <b>Você primeiro</b> (o que você estuda e prepara sozinho), <b>No seu Caderno</b> (as respostas, escritas aqui mesmo na página) e, quando for o caso, <b>Depois, com a turma</b> (o que fazer numa aula, já com a sua parte pronta). As respostas ficam salvas na sua conta, a equipe do Atlas acompanha o seu percurso e você pode imprimir tudo ou salvar em PDF na página <a href=\"#caderno\">Meu caderno</a>. Ele serve de memória da formação, de base para o plano e o relato e de portfólio das suas ações com o Atlas, como pedem as orientações da rede para os laboratórios de informática e as salas de leitura.</p>" },
      { t: "h3", x: "A mini oficina de abertura (presencial, 3 horas)" },
      { t: "txt", x: "<p>No encontro, a equipe apresenta o Atlas impresso e o site, e você joga em um circuito de estações, com tempo livre e uma partida coletiva do Conquista de Macacu. A roda final, \"O que dá para ensinar com isso?\", junta as ideias do grupo. Leve o celular carregado e, se tiver, um Atlas impresso da sua escola.</p>" },
      { t: "tarefa", id: "f1-l1-t", titulo: "Diagnóstico e primeiras ideias", tempo: "20 min, depois do encontro",
        voce: ["Responda com sinceridade: você consegue, sem ajuda, abrir o navegador e digitar um endereço, baixar um arquivo e encontrá-lo, entrar com uma conta Google e projetar a tela do computador? Se a resposta for não para alguma delas, faça antes os módulos correspondentes da " + A(F.informatica, "Informática básica") + ". Ela não conta para a carga horária desta formação, mas faz toda a diferença.", "Se quiser um retrato mais completo, faça o " + A(F.autodiagnostico, "Autodiagnóstico de Competências Digitais Docentes") + " do MEC, que a rede indica uma vez por ano. Leva cerca de 15 minutos."],
        perguntas: [
          { id: "f1-l1-q1", q: "O que você já sabe fazer bem com o computador e o tablet, e o que ainda pede ajuda?", linhas: 3 },
          { id: "f1-l1-q2", q: "Depois da mini oficina: que ideia de aula com o Atlas você levou para casa? Pode ser de um colega.", linhas: 3 }
        ] },
      { t: "conf", id: "conf-f1-abertura", x: "Participei do encontro de abertura (ou fiz a mini oficina com a equipe da minha escola) e comecei o meu Caderno", xp: 20 }
    ] },
  { id: "f1-l2", titulo: "O Atlas impresso por dentro", estudo: 10, tarefa: 75, tarefaTxt: "folhear o Atlas e montar o mapa do Atlas para a sua turma",
    resumo: "Como o livro foi organizado: capítulos curtos, mapas, fotos, gráficos e os QR Codes.",
    objetivos: ["Reconhecer a organização do Atlas", "Ver os códigos da BNCC das aberturas como ponto de partida, não como roteiro", "Escolher os capítulos e mapas mais úteis para a sua turma"],
    blocos: [
      { t: "txt", x: "<p>O Atlas Macacu foi escrito para a escola. Ele reúne, na escala do município, aspectos históricos, geográficos e socioeconômicos de Cachoeiras de Macacu, com mapas, fotos, gráficos e textos curtos. O livro vai da localização e da organização do território (localidades, distrito único, rural e urbano) à história e aos caminhos, aos patrimônios, à geodiversidade (relevo, rochas, águas, clima), à Mata Atlântica e às unidades de conservação, à população, à economia e aos serviços, como saúde, educação e coleta de resíduos.</p><ul><li><b>Capítulos curtos e independentes</b>: cada um pode ser usado sozinho, numa ou duas aulas, e na ordem que fizer sentido para a turma.</li><li><b>Mapas, fotos e gráficos</b>: são o coração do livro. Muitas aulas começam por um deles, não pelo texto.</li><li><b>Os códigos da BNCC</b> na abertura dos capítulos mostram algumas habilidades com que o tema conversa. São uma pista, não uma lista fechada: o ponto de partida do planejamento é a sua turma e o lugar onde ela vive. Para procurar outras habilidades, inclusive do currículo de Cachoeiras de Macacu, use a página " + A(F.curriculos, "Atlas e os currículos") + ".</li><li><b>Os QR Codes</b> do livro impresso abrem pastas com materiais extras da primeira edição (vídeo de abertura, apresentação, fotos). Os mapas em alta resolução, os capítulos e os jogos estão hoje no site atlasmacacu.com.br.</li></ul>" },
      { t: "img", src: "img/localidades.webp", alta: F.alta.localidades, alt: "Mapa das localidades de Cachoeiras de Macacu, do Atlas Macacu", leg: "Mapa de localidades: um dos mapas mais usados em sala." },
      { t: "tarefa", id: "f1-l2-t", titulo: "O mapa do Atlas para a sua turma", tempo: "75 min",
        voce: ["Pegue o Atlas impresso (ou abra os capítulos em PDF no site) e folheie todos os capítulos, sem pressa. Olhe primeiro os mapas, as fotos e os gráficos; leia os textos que chamarem a sua atenção.", "Para cada capítulo, pergunte: o que aqui serve para a minha turma, neste ano? Pode ser um mapa, uma foto, um gráfico, um trecho de texto.", "No fim, escolha os dois capítulos que você mais quer usar. Eles vão guiar os módulos seguintes."],
        perguntas: [
          { id: "f1-l2-q1", q: "Liste os capítulos que servem para a sua turma e, ao lado de cada um, o que você usaria (mapa, foto, gráfico, texto) e em que momento do ano.", linhas: 6 },
          { id: "f1-l2-q2", q: "Quais são os dois capítulos que você escolheu e por quê? Pense na sua turma e no lugar onde a escola fica.", linhas: 4 }
        ] },
      { t: "quiz", q: "Como usar os códigos da BNCC que aparecem na abertura dos capítulos do Atlas?", ops: ["Como pista de habilidades com que o tema conversa, partindo da turma e do lugar", "Como lista obrigatória de habilidades a cumprir em cada capítulo do livro", "Como substitutos do currículo da rede municipal em todas as etapas"], certa: 0, exp: "Os códigos são um ponto de partida. O planejamento parte da turma e do lugar, e o currículo da rede continua sendo a referência." },
      { t: "conf", id: "conf-f1-mapa-atlas", x: "Fiz o mapa do Atlas para a minha turma e escolhi dois capítulos", xp: 20 }
    ] },
  { id: "f1-l3", titulo: "O site do Atlas", estudo: 10, tarefa: 50, tarefaTxt: "explorar o site, baixar um mapa e um capítulo",
    resumo: "Mapas em alta resolução, capítulos em PDF, Patrimônios no mapa, jogos, Participa, Macacu!, cursos, a busca nos currículos e como instalar os jogos.",
    objetivos: ["Encontrar e baixar mapas e capítulos", "Usar a página Patrimônios no mapa", "Saber o que o site oferece para a aula"],
    blocos: [
      { t: "tab", cab: ["Parte do site", "Para que serve na aula"], linhas: [
        [A(S + "#mapas", "Mapas"), "Projetar um mapa em alta resolução e aproximar detalhes que o impresso não mostra; imprimir para grupos"],
        [A(S + "#atlas", "Capítulos em PDF"), "Ler no tablet ou no celular; imprimir um capítulo para a turma; levar para casa"],
        [A(S + "patrimonios/", "Patrimônios no mapa"), "Ver fotos, histórias e como chegar a cachoeiras, igrejas, ruínas, praças e engenhos; enviar fotos com crédito"],
        [A(S + "#jogos", "Jogos"), "Jogar no navegador de qualquer aparelho ou instalar como aplicativo (veja abaixo)"],
          [A(S + "brincando/", "Brincando e Aprendendo em Macacu"), "Jogos curtos para a Educação Infantil e os Anos Iniciais, com guia para professores, folhas para imprimir e a galeria dos desenhos da turma"],
          [A(F.participa, "Participa, Macacu!"), "Mapa colaborativo: a turma registra com foto o que viu no lugar (problemas, belezas, patrimônios) e o professor organiza o trabalho de campo com um código, revisa e imprime o relatório com mapa e gráficos"],
        [A(F.curriculos, "Atlas e os currículos"), "Procurar habilidades da BNCC, do estado e de Cachoeiras de Macacu por palavra, ano ou capítulo do Atlas"],
        [A(S + "informatica/", "Cursos"), "Informática básica para a turma e Programando com o Atlas para quem quer criar"],
          ["Fale com o Atlas", "A lingueta na borda dos jogos e das páginas: mande um problema, uma ideia, um elogio ou uma dúvida. A equipe responde ali mesmo, em Minhas mensagens"]] },
      { t: "txt", x: "<p><b>Instalar os jogos e o app.</b> Cada jogo e o próprio site podem ser instalados no tablet, no celular ou no computador, como um aplicativo: na tela inicial do jogo aparece o botão <b>Instalar</b>, e a página " + A(F.app, "Jogar") + " reúne todos, com um código QR para cada um. Instalado, o jogo abre com um toque, em tela cheia, e funciona melhor quando a internet da escola é fraca, porque o que já foi aberto uma vez fica guardado no aparelho. Vale instalar antes da aula, nos aparelhos que a turma vai usar.</p>" },
      { t: "img", src: "img/patr-jogo.jpg", alt: "A página Patrimônios no mapa do site do Atlas", leg: "Patrimônios no mapa: fotos enviadas pela comunidade, com crédito." },
      { t: "tarefa", id: "f1-l3-t", titulo: "Montar a sua pasta do Atlas", tempo: "50 min",
        voce: ["Crie uma pasta chamada \"Atlas\" no computador da escola, num pen drive ou no seu Google Drive.", "Na aba Mapas do site, baixe em alta resolução um mapa ligado aos dois capítulos que você escolheu. Baixe também os dois capítulos em PDF. Guarde tudo na pasta.", "Abra a página Patrimônios no mapa e encontre um patrimônio perto da sua escola. Se tiver uma boa foto de um lugar do município, envie pela página, com o seu crédito.", "Instale um jogo do Atlas no aparelho que você vai usar com a turma e abra o Participa, Macacu! para ver os registros perto da sua escola."],
        perguntas: [
          { id: "f1-l3-q1", q: "Que mapa e que capítulos você baixou? Onde guardou?", linhas: 2 },
          { id: "f1-l3-q2", q: "Que patrimônio fica perto da sua escola e o que o site conta sobre ele? O que os seus estudantes provavelmente já sabem desse lugar?", linhas: 4 }
        ] },
      { t: "conf", id: "conf-f1-site", x: "Montei a minha pasta do Atlas e registrei um patrimônio perto da escola", xp: 15 }
    ] },
  { id: "f1-l4", titulo: "Os jogos nos aparelhos da sua escola", estudo: 10, tarefa: 60, tarefaTxt: "testar os jogos no laboratório, nos tablets e no projetor",
    resumo: "A conta do Atlas, os modos de jogo, o Conquista no projetor e o teste nos aparelhos reais.",
    objetivos: ["Entrar com a conta e cadastrar jogadores", "Criar uma sala do Conquista no modo Jogar na turma", "Testar os jogos nos aparelhos da escola"],
    blocos: [
      { t: "txt", x: "<p>Os jogos funcionam no navegador. Com a tela <b>Quem está jogando?</b>, uma conta Google guarda vários jogadores, cada um com um nome e uma senha curta de 4 números. Assim, num tablet compartilhado, cada estudante escolhe o próprio nome e tem os pontos e o progresso guardados. Crianças e adolescentes jogam com a conta de um adulto responsável, como a da escola.</p><p>O <b>Conquista de Macacu</b> tem o modo <b>Jogar na turma</b>: o aparelho que cria a sala vira o telão, no projetor, e as equipes entram pelos tablets com um código. Sem internet, o modo <b>Treinar</b> joga contra equipes do computador.</p>" },
      { t: "img", src: "img/conq-jogo.jpg", alt: "A mesa do Conquista de Macacu", leg: "Conquista de Macacu: o telão mostra o mapa das localidades." },
      { t: "tarefa", id: "f1-l4-t", titulo: "Teste nos aparelhos da escola", tempo: "60 min",
        voce: ["Reserve um horário no laboratório ou com os tablets, de preferência sem a turma.", "Faça os testes da tabela abaixo e marque cada quadradinho quando funcionar. As marcações ficam salvas.", "Se algo não funcionar, anote o modelo do aparelho e como estava a internet. Avise a equipe do Atlas pelo atlasmacacu@gmail.com."] },
      { t: "tab", cab: ["Teste", "Aparelho", "Funcionou?"], linhas: [["Abrir o site e entrar com a conta", "Computador e tablet", "☐"], ["Jogar uma rodada do Onde fica?", "Tablet", "☐"], ["Abrir a Expedição Macacu (3D)", "Computador e tablet", "☐"], ["Criar sala do Conquista no projetor e entrar por dois tablets", "Projetor + tablets", "☐"], ["Abrir um capítulo em PDF", "Tablet", "☐"]] },
      { t: "tarefa", id: "f1-l4-t2", titulo: "Registro do teste",
        perguntas: [
          { id: "f1-l4-q1", q: "O que funcionou e o que não funcionou? Diga o aparelho e como estava a internet.", linhas: 4 },
          { id: "f1-l4-q2", q: "O que você precisa combinar com a direção ou com o responsável pelo laboratório antes da aula com a turma?", linhas: 2, opc: true }
        ] },
      { t: "conf", id: "conf-f1-teste", x: "Testei os jogos nos aparelhos da minha escola e registrei o resultado", xp: 20 }
    ] },
  { id: "f1-l5", titulo: "Organizar a aula: laboratório, tablets e sem internet", estudo: 10, tarefa: 30, tarefaTxt: "escrever o plano B da sua escola",
    resumo: "Rotina, duplas, cuidado com contas e dados dos estudantes e o plano para quando a internet cair.",
    objetivos: ["Planejar a rotina de uma aula com aparelhos", "Cuidar das contas e dos dados dos estudantes", "Ter um plano sem internet"],
    blocos: [
      { t: "tab", cab: ["Momento", "No laboratório", "Com tablets"], linhas: [["Antes", "Ligar e testar as máquinas; endereço no quadro", "Carregar na véspera; conferir o Wi-Fi"], ["Começo", "Combinar a tarefa e o tempo, com o Atlas aberto", "Distribuir por número; telas para baixo enquanto explica"], ["Durante", "Circular, observar, anotar", "Duplas com papéis: quem toca, quem consulta o livro"], ["Fim", "Sair das contas e fechar as abas", "Sair das contas e recolher"]] },
      { t: "txt", x: "<p><b>Tempo.</b> No laboratório de informática da rede, o tempo de aula é de 50 minutos. Conte uns 10 minutos para começar e terminar com calma: a atividade com o jogo cabe em 30 a 35 minutos.</p><p><b>Contas e dados.</b> A Lei Geral de Proteção de Dados (Lei nº 13.709/2018) e o ECA Digital (Lei nº 15.211/2025) pedem cuidado especial com dados de crianças e adolescentes. Todos os jogos do Atlas pedem login com uma conta Google, para guardar o progresso e o ranking. Cada estudante entra com uma conta própria ou com a conta da escola; o Atlas guarda só o apelido, o personagem e, se a pessoa quiser, o nome do grupo.</p><p><b>Aparelho da escola, várias pessoas.</b> No laboratório ou nos tablets, entre uma vez com a conta da escola ou a sua. Na tela <b>Quem está jogando?</b>, cada estudante escolhe ou cria o próprio apelido, e o progresso de cada um fica separado, sem e-mail nem dado pessoal dos estudantes. Teste isso antes da aula: o primeiro login precisa de internet. No fim, troque de jogador ou saia da conta se o aparelho for para outra turma. Fotos e vídeos de estudantes só com a autorização de imagem assinada pelos responsáveis.</p><p><b>Sem internet.</b> Toda aula com o Atlas pode acontecer com o livro: tenha os capítulos em PDF baixados, mapas impressos e, para jogar, o Conquista no modo Treinar ou uma versão do jogo no quadro (o Palavras do Atlas e o Onde fica? funcionam bem assim).</p>" },
      { t: "tarefa", id: "f1-l5-t", titulo: "O plano B da sua escola", tempo: "30 min",
        voce: ["Pense numa aula com os jogos na sua escola: onde ela acontece, quantos aparelhos funcionam, como é a internet.", "Confira se a sua pasta do Atlas (lição 3) tem o que você precisa para continuar a aula sem internet."],
        perguntas: [
          { id: "f1-l5-q1", q: "Se a internet cair no meio da aula com os jogos, o que você faz? Escreva o passo a passo, com o material que vai usar.", linhas: 5 }
        ] },
      { t: "quiz", q: "Num tablet compartilhado, o que garante que cada estudante tenha o próprio progresso sem dar dados pessoais?", ops: ["Os jogadores da tela Quem está jogando?, com nome e senha de 4 números na conta de um adulto", "Uma conta de e-mail criada para cada estudante da turma", "Anotar os pontos de cada estudante numa folha no fim da aula"], certa: 0, exp: "Vários jogadores cabem numa conta da escola, sem dados pessoais dos estudantes." },
      { t: "conf", id: "conf-f1-planob", x: "Escrevi no Caderno o plano B da minha escola", xp: 10 }
    ] }
  ]
});
})();
