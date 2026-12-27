/* Formação · Módulo 1 · Informática para a sala de aula (8 h) */
(function () {
const F = window.FORMACAO, A = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
CURSO.unidades.push({
  id: "f1", num: 1, cor: "laranja", tipo: "8 horas", carga: "8 h", titulo: "Informática para a sala de aula",
  medalha: { nome: "Pronto(a) para o laboratório", sigla: "F1" },
  resumo: "O essencial da Informática básica, uma aula no laboratório e com os tablets, e o cuidado com contas e dados dos estudantes.",
  apresentacao: "<p>Ninguém deve ficar de fora da formação por não dominar o computador ou o tablet. Neste módulo, você faz o essencial do curso <b>Informática básica</b>, aprende a organizar uma aula no laboratório e com os tablets da escola e combina com a turma o cuidado com contas e dados. E começa a folhear o <b>Atlas impresso</b> com um olhar de quem vai planejar.</p>",
  fechamento: {
    pontos: ["A Informática básica, na trilha Professor, cobre do mouse à cidadania digital, com o Computador do Atlas para treinar sem medo.", "No laboratório: duplas, roteiro curto no quadro, combinados de início e fim e um plano B sem internet.", "Com os tablets: carregados e com os aplicativos instalados antes da aula, usados deitados, e com saída da conta no fim.", "Dados de estudantes: peça só o necessário, use apelidos e siga as regras da escola para imagens.", "O Atlas impresso traz, na abertura de cada capítulo, os códigos da BNCC e um QR Code com vídeos."],
    cola: [["atlasmacacu.com.br/informatica", "curso Informática básica"], ["Trilha Professor", "dicas de uso em aula"], ["Duplas", "um aparelho para dois"], ["Plano B", "a mesma atividade com o Atlas impresso"], ["Apelido", "em vez do nome completo"], ["Sair da conta", "no fim de toda aula"]]
  },
  licoes: [
  { id: "f1-l1", titulo: "Boas-vindas: o Atlas e a formação", minutos: 60,
    resumo: "O que é o Atlas Macacu, o que tem no site e como a formação está organizada.",
    objetivos: ["Conhecer a proposta da formação", "Reconhecer o Atlas impresso e o site", "Planejar o seu percurso"],
    blocos: [
      { t: "txt", x: "<p>O <b>Atlas Macacu</b> apresenta os aspectos históricos, geográficos e socioeconômicos de Cachoeiras de Macacu na escala do município. Nas palavras da apresentação do próprio livro, é fonte de consulta para os professores desenvolverem os seus planos de aula e para os alunos conhecerem o município onde nasceram e moram. O livro está nas escolas da rede; o site " + A(F.site, "atlasmacacu.com.br") + " reúne os mapas, os capítulos em PDF, os patrimônios, os jogos e os cursos.</p>" },
      { t: "txt", x: "<p>Esta formação tem um objetivo central: que professoras e professores de <b>todos os segmentos e disciplinas</b> usem o Atlas, os jogos e as ferramentas e, principalmente, levem o conhecimento sobre Cachoeiras de Macacu para as suas aulas.</p>" },
      { t: "tab", cab: ["Módulo", "O que você faz", "Horas"], linhas: [["1. Informática para a sala de aula", "Informática básica, laboratório, tablets, dados", "8 h"], ["2. Cachoeiras de Macacu pelo Atlas", "O município pelos capítulos e mapas do livro", "8 h"], ["3. Os jogos e as ferramentas do Atlas", "Jogar como estudante e pensar como professor", "6 h"], ["4. Planejar com o Atlas", "Sequências por segmento e disciplina; entrega do plano de aula", "8 h"], ["5. Aplicar e compartilhar", "Aplicar com a turma; entrega do relato; encontro final", "10 h"]] },
      { t: "nota", tipo: "dica", x: "<p>A formação começa com o <b>encontro presencial de abertura</b>, a mini oficina em que a equipe apresenta o site, os jogos e os cursos. Se você não pôde ir, assista ao que a equipe disponibilizar e siga daqui.</p>" },
      { t: "quiz", q: "Qual é o objetivo central desta formação?", ops: ["Levar Cachoeiras de Macacu para as aulas, com o Atlas, os jogos e as ferramentas", "Ensinar os professores a programar jogos", "Substituir o livro didático pelo Atlas"], certa: 0, exp: "O Atlas complementa o currículo com o lugar onde os estudantes vivem. Programar é o assunto de outro curso, o Programando com o Atlas." },
      { t: "conf", id: "conf-f1-site", x: "Abri o site do Atlas e encontrei os mapas, os capítulos em PDF e os jogos", xp: 10 }
    ] },
  { id: "f1-l2", titulo: "O essencial da Informática básica", minutos: 180,
    resumo: "Os módulos 1 a 6 da Informática básica, na trilha Professor, no seu ritmo.",
    objetivos: ["Fazer os módulos da Informática básica de que você precisa", "Conhecer o Computador do Atlas", "Ver como o curso pode ser usado com a turma"],
    blocos: [
      { t: "txt", x: "<p>Abra o curso " + A(F.informatica, "Informática básica") + " e escolha a trilha <b>Professor na sala de informática</b>: as lições passam a mostrar dicas para usar com a turma. Faça os módulos que você ainda não domina. Se já se sente à vontade, passe rápido pelas missões, só para conhecer o que os estudantes vão ver.</p>" },
      { t: "tab", cab: ["Módulos da Informática básica", "Faça se…"], linhas: [["1 e 2: computador, área de trabalho e janelas", "ainda tem dúvidas com mouse, janelas ou o Windows da escola"], ["3: teclado", "quer ensinar acentos, atalhos ou ajudar quem só usa celular"], ["4: arquivos e pastas", "perde arquivos ou quer organizar fotos e trabalhos da turma"], ["5: navegador e internet", "quer pesquisar melhor e baixar os PDFs e mapas do Atlas"], ["6: contas, senhas e segurança", "vai usar contas, e-mail ou plataformas com a turma (recomendado para todos)"]] },
      { t: "nota", tipo: "dica", x: "<p>O <b>Computador do Atlas</b>, o computador de mentira do curso, também é ótimo para a turma: nas escolas só com tablets, ele ensina como o computador funciona, com mouse e teclado virtuais.</p>" },
      { t: "conf", id: "conf-f1-ib14", x: "Fiz (ou revisei) os módulos 1 a 4 da Informática básica", xp: 20 },
      { t: "conf", id: "conf-f1-ib56", x: "Fiz os módulos 5 e 6 da Informática básica", xp: 20 }
    ] },
  { id: "f1-l3", titulo: "Uma aula no laboratório de informática", minutos: 60,
    resumo: "Como organizar o tempo, as duplas e os combinados no laboratório.",
    objetivos: ["Organizar uma aula no laboratório", "Combinar o início e o fim da aula", "Ter um plano B"],
    blocos: [
      { t: "passos", itens: [
        { h: "Antes", x: "<p>Teste o site no laboratório, com a internet da escola. Deixe os endereços escritos no quadro (ou um atalho na área de trabalho). Tenha o <b>Atlas impresso</b> na sala.</p>" },
        { h: "Começo (5 a 10 min)", x: "<p>Explique o objetivo em uma frase e mostre a tarefa no projetor ou no quadro, em três passos no máximo. Combine as duplas: quem usa o mouse troca na metade do tempo.</p>" },
        { h: "Meio", x: "<p>Circule pela sala. Faça perguntas em vez de pegar o mouse. Peça que uma dupla que terminou ajude outra.</p>" },
        { h: "Fim (10 min)", x: "<p>Volte ao livro e ao quadro: o que aprendemos sobre o município? Peça para salvar, sair das contas e desligar do jeito certo.</p>" }] },
      { t: "nota", tipo: "atencao", x: "<p><b>Plano B:</b> a internet da escola pode falhar. Toda atividade com o site pode ter uma versão com o Atlas impresso: o mesmo mapa, as mesmas perguntas. Alguns jogos funcionam depois de carregados, e o modo treino do Conquista roda sem internet.</p>" },
      { t: "quiz", q: "Uma dupla não consegue fazer a tarefa. Qual é a melhor atitude?", ops: ["Fazer perguntas que ajudem a dupla a achar o caminho", "Pegar o mouse e fazer por ela", "Mandar a dupla esperar a próxima aula"], certa: 0, exp: "Perguntar mantém a dupla no comando e ensina o caminho, não só a resposta." }
    ] },
  { id: "f1-l4", titulo: "Uma aula com os tablets", minutos: 60,
    resumo: "Os Galaxy Tab da rede: preparo, uso em aula e fim de aula.",
    objetivos: ["Preparar os tablets antes da aula", "Usar os tablets com a turma", "Encerrar sem perder dados nem deixar contas abertas"],
    blocos: [
      { t: "txt", x: "<p>Os tablets da rede são <b>Samsung Galaxy Tab A7 Lite</b>, sem teclado físico, guardados na escola e com permissão para instalar aplicativos. Os jogos e os cursos do Atlas abrem no navegador (Chrome) e podem ser adicionados à tela inicial, como um aplicativo.</p>" },
      { t: "tab", cab: ["Quando", "O que fazer"], linhas: [["Na véspera", "Carregar todos; abrir os sites que vai usar; baixar a voz em português, se for usar a narração"], ["No começo", "Tablets deitados; brilho e volume combinados; um tablet por dupla quando não houver para todos"], ["No fim", "Sair das contas; fechar os aplicativos; conferir e guardar carregando"]] },
      { t: "nota", tipo: "dica", x: "<p>O progresso dos cursos fica guardado em cada aparelho. Combine com a turma usar sempre o mesmo tablet (numere os aparelhos) ou entrar com a conta do site, quando houver.</p>" },
      { t: "quiz", q: "O que garante que o próximo grupo não entre na conta de um estudante?", ops: ["Sair da conta e fechar o navegador no fim da aula", "Desligar só a tela do tablet", "Apagar o histórico uma vez por mês"], certa: 0, exp: "Sair da conta é o único jeito seguro. É uma das lições do módulo 6 da Informática básica." },
      { t: "conf", id: "conf-f1-tablet", x: "Abri um jogo do Atlas num tablet da escola e o adicionei à tela inicial", xp: 10 }
    ] },
  { id: "f1-l5", titulo: "Contas e dados dos estudantes", minutos: 60,
    resumo: "Privacidade, apelidos, contas e imagens de estudantes.",
    objetivos: ["Pedir só os dados necessários", "Saber como os jogos do Atlas tratam as contas", "Cuidar das imagens dos estudantes"],
    blocos: [
      { t: "txt", x: "<p>A Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018) dá proteção especial aos dados de crianças e adolescentes. Na prática da sala de aula:</p><ul><li>peça <b>só o necessário</b>: um apelido e a turma bastam para um ranking;</li><li>nada de endereço, telefone ou documentos em atividades on-line;</li><li>fotos de estudantes, só com a autorização dos responsáveis e seguindo as regras da escola; prefira fotos das produções, das mãos, do grupo de costas.</li></ul>" },
      { t: "txt", x: "<p>Nos jogos do Atlas, o login \"Quem está jogando?\" usa uma conta Google para guardar pontos e progresso. Ela guarda só o apelido, o personagem e, se a pessoa quiser, o nome do grupo. <b>Crianças e adolescentes entram com a conta de um adulto responsável.</b> Em aparelho usado por várias pessoas, entra-se com a conta uma vez e, em cada partida, cada pessoa escolhe o próprio nome.</p>" },
      { t: "quiz", q: "Para o ranking de uma atividade, que dados dos estudantes você pede?", ops: ["Apelido e turma", "Nome completo e telefone", "Nome completo e endereço"], certa: 0, exp: "O mínimo necessário. É o que a LGPD pede, e protege a turma." }
    ] },
  { id: "f1-l6", titulo: "Com o Atlas impresso: conhecer o livro", minutos: 60,
    resumo: "Folhear o Atlas como quem vai planejar: eixos, capítulos, códigos da BNCC e QR Codes.",
    objetivos: ["Reconhecer como o Atlas está organizado", "Encontrar os códigos da BNCC e os QR Codes", "Escolher capítulos ligados à sua disciplina"],
    blocos: [
      { t: "txt", x: "<p>Pegue um exemplar do Atlas impresso na sua escola (ou o PDF no site). Repare:</p><ul><li>os capítulos estão em <b>cinco eixos</b>: Apresentação, História, Patrimônios Municipais, Formação Sócio-espacial e Considerações Finais;</li><li>a primeira página de cada unidade tem, no alto à direita, uma tabela com <b>códigos da BNCC</b> das disciplinas que dialogam com o tema;</li><li>há <b>QR Codes</b> com vídeos gravados pelos autores.</li></ul>" },
      { t: "nota", tipo: "dica", titulo: "Atividade com o livro em mãos", x: "<p>Escolha <b>dois capítulos</b> que conversem com a sua disciplina ou com a sua turma. Para cada um, anote: o título, as páginas, os códigos da BNCC indicados e uma pergunta que a sua turma poderia investigar. Guarde: você vai usar no módulo 4.</p>" },
      { t: "conf", id: "conf-f1-atlas", x: "Escolhi dois capítulos do Atlas e anotei páginas, códigos da BNCC e uma pergunta para a turma", xp: 20 }
    ] }
  ]
});
})();
