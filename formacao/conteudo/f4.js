/* Formação · Módulo 4 · Planejar com o Atlas (8 h) */
(function () {
const F = window.FORMACAO, A = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const MODELO = () => (F.modeloPlano && F.modeloPlano.startsWith("http")) ? A(F.modeloPlano, "modelo de plano de aula") : "modelo de plano de aula (a equipe envia o link)";
CURSO.unidades.push({
  id: "f4", num: 4, cor: "lilas", tipo: "8 horas", carga: "8 h", titulo: "Planejar com o Atlas",
  medalha: { nome: "Planejador(a) do lugar", sigla: "F4" },
  resumo: "Sequências didáticas por segmento e disciplina, ligadas à BNCC, combinando o Atlas impresso, os jogos e as ferramentas. Entrega: o plano de aula.",
  apresentacao: "<p>Agora é hora de juntar tudo num plano. Este módulo mostra como partir do lugar onde os estudantes vivem para chegar ao conteúdo do currículo, traz exemplos para cada segmento e disciplina e termina com a sua primeira entrega: um <b>plano de aula</b> com o Atlas.</p>",
  fechamento: {
    pontos: ["Partir do lugar: o município dá sentido ao conteúdo e valoriza o que os estudantes já sabem.", "Uma sequência tem objetivo, habilidades da BNCC, recursos, etapas, avaliação e tempo.", "O próprio Atlas indica, na abertura de cada capítulo, habilidades da BNCC que dialogam com o tema.", "Combine o impresso e o digital: a mesma proposta deve funcionar sem internet.", "Pense na inclusão desde o começo: diferentes formas de participar e de mostrar o que aprendeu."],
    cola: [["Objetivo", "o que a turma vai aprender"], ["Habilidades", "códigos da BNCC (veja a abertura do capítulo)"], ["Recursos", "Atlas impresso + jogo ou ferramenta"], ["Etapas", "antes, durante, depois"], ["Avaliação", "como você vai saber que aprenderam"], ["Plano B", "sem internet, com o livro"]]
  },
  licoes: [
  { id: "f4-l1", titulo: "Partir do lugar", minutos: 60,
    resumo: "Por que começar por Cachoeiras de Macacu, em qualquer disciplina.",
    objetivos: ["Justificar o uso do lugar no ensino", "Relacionar o local com outras escalas", "Reconhecer o que os estudantes já sabem"],
    blocos: [
      { t: "txt", x: "<p>Estudar o lugar onde se vive não é estudar \"só o local\". É partir de algo que os estudantes conhecem para chegar ao que eles ainda não conhecem, e voltar, entendendo melhor o próprio lugar. O Atlas faz isso o tempo todo: a história do município aparece ligada à capitania, a Portugal e à formação do Brasil; as águas de Macacu abastecem a região metropolitana; a Mata Atlântica local faz parte de um dos biomas mais ameaçados do planeta.</p><p>E isso vale para <b>todas as disciplinas</b>: a Matemática dos dados de chuva e de população, a Língua Portuguesa das palavras e dos nomes de lugares do Atlas, a Arte das fotos dos patrimônios, as Ciências da floresta e das águas.</p>" },
      { t: "nota", tipo: "dica", x: "<p>A ficha da localidade da sua escola, feita no módulo 2, é o melhor ponto de partida: o que existe perto da escola que conversa com o que você ensina? Para escolher o jogo, veja as atividades por disciplina em <a href=\"#jogos\">Os jogos na sala de aula</a>.</p>" },
      { t: "quiz", q: "O que quer dizer \"partir do lugar\" no planejamento?", ops: ["Começar pelo que a turma conhece do município para chegar ao conteúdo e a outras escalas", "Ensinar só sobre Cachoeiras de Macacu e deixar o resto do currículo", "Fazer todas as aulas fora da escola"], certa: 0, exp: "O lugar é ponto de partida e de chegada, não um limite." }
    ] },
  { id: "f4-l2", titulo: "Como montar uma sequência didática", minutos: 60,
    resumo: "Os elementos de um bom plano com o Atlas.",
    objetivos: ["Conhecer as partes de um plano", "Encontrar as habilidades da BNCC no Atlas", "Planejar o impresso e o digital juntos"],
    blocos: [
      { t: "tab", cab: ["Parte do plano", "Pergunta que ela responde"], linhas: [["Turma e duração", "Para quem e em quantas aulas?"], ["Objetivos", "O que a turma vai aprender?"], ["Habilidades da BNCC", "Com que habilidades do currículo a proposta conversa?"], ["Capítulos e mapas do Atlas", "Que páginas do livro serão usadas?"], ["Jogo ou ferramenta", "O que do site entra, e em que momento?"], ["Etapas", "O que acontece antes, durante e depois?"], ["Avaliação", "Como saber o que a turma aprendeu?"], ["Inclusão e plano B", "Como todos participam? E sem internet?"]] },
      { t: "txt", x: "<p>A primeira página de cada capítulo do Atlas tem, no alto à direita, os códigos das habilidades da BNCC que dialogam com o tema, por segmento e disciplina. Use como ponto de partida e confira a descrição completa na BNCC do seu ano.</p>" },
      { t: "nota", tipo: "atencao", x: "<p>Toda proposta com o site precisa de uma versão com o Atlas impresso. Assim, a aula acontece mesmo se a internet falhar, e a escola sem laboratório também participa.</p>" },
      { t: "quiz", q: "Onde o Atlas indica as habilidades da BNCC de cada tema?", ops: ["Na primeira página de cada capítulo, no alto à direita", "Só no sumário, no começo do livro", "Em nenhum lugar: é preciso adivinhar"], certa: 0, exp: "A tabela com os códigos abre cada capítulo. A apresentação do Atlas explica como ler." }
    ] },
  { id: "f4-l3", titulo: "Exemplos: Educação Infantil e anos iniciais", minutos: 60,
    resumo: "Três propostas prontas para adaptar.",
    objetivos: ["Analisar exemplos de sequências", "Adaptar uma proposta para a sua turma"],
    blocos: [
      { t: "h3", x: "Educação Infantil · As águas de Macacu" },
      { t: "txt", x: "<p><b>Campos de experiência:</b> Espaços, tempos, quantidades, relações e transformações; Traços, sons, cores e formas. <b>Atlas:</b> fotos de cachoeiras e rios (o nome, p. 16, e a geodiversidade, p. 51 a 86). <b>Site:</b> Olhares de Macacu no projetor, montando a foto de uma cachoeira com a turma. <b>Etapas:</b> roda de conversa (quem já foi a uma cachoeira?), sons de água, montagem coletiva da foto, desenho do caminho da água da serra até o rio. <b>Avaliação:</b> registro dos desenhos e das falas.</p>" },
      { t: "h3", x: "4º ano · Do bairro ao município" },
      { t: "txt", x: "<p><b>Habilidades indicadas pelo Atlas:</b> EF04GE05. <b>Atlas:</b> as peças de localização (p. 14 e 15) e o mapa de localidades (p. 23). <b>Site:</b> Onde fica?, escala das localidades. <b>Etapas:</b> cada estudante diz onde mora; a turma monta no quadro rua, bairro, localidade, município; encontra a localidade no Atlas; joga o Onde fica? e confere os erros no mapa. <b>Avaliação:</b> um mapa mental do próprio endereço, da casa ao município.</p>" },
      { t: "h3", x: "3º ano · História: por que Macacu?" },
      { t: "txt", x: "<p><b>Habilidades indicadas pelo Atlas:</b> EF03HI05 e EF03HI06. <b>Atlas:</b> as três versões para o nome (p. 16). <b>Site:</b> Palavras do Atlas. <b>Etapas:</b> leitura das versões, entrevista com familiares sobre nomes de lugares do bairro, painel \"nomes que contam histórias\". <b>Avaliação:</b> cada estudante explica a origem de um nome de lugar.</p>" },
      { t: "conf", id: "conf-f4-ex1", x: "Li os exemplos e anotei um que posso adaptar", xp: 10 }
    ] },
  { id: "f4-l4", titulo: "Exemplos: anos finais, por disciplina", minutos: 90,
    resumo: "Propostas para Geografia, Ciências, Matemática, Língua Portuguesa, História e Arte.",
    objetivos: ["Ver o Atlas em várias disciplinas", "Escolher a proposta mais próxima da sua"],
    blocos: [
      { t: "tab", cab: ["Disciplina", "Proposta", "Atlas e site", "Habilidades indicadas pelo Atlas"], linhas: [
        ["Geografia", "A gota que desce a serra: relevo, chuva, nascentes e abastecimento", "Relevo (p. 64), hidrografia (p. 77), clima (p. 68); Expedição Macacu", "EF06GE11"],
        ["Ciências", "Para que servem as unidades de conservação?", "UCs (p. 89 a 91), Mata Atlântica (p. 87 e 88); Quem está poluindo?", "EF09CI12, EF07GE12"],
        ["Matemática", "Ler e fazer gráficos com os dados do município", "Clima (p. 68), população (p. 92); planilha da Informática básica (módulo 8)", "EF05MA24, EF06MA24"],
        ["História", "Os caminhos de Macacu: do rio à ferrovia", "Caminhos (p. 39 a 45); Corre, Lontrilha!", "EF06GE01, EF07GE07"],
        ["Língua Portuguesa", "Poemas do lugar: leitura e escrita", "O prefácio (p. 7 e 8) e as versões para o nome (p. 16); Palavras do Atlas", "Escolha na BNCC do seu ano (o Atlas não indica)"],
        ["Arte", "Olhares sobre o patrimônio: fotografia e releitura", "Patrimônios (p. 46 a 50); Olhares de Macacu", "Escolha na BNCC do seu ano (o Atlas não indica)"]] },
      { t: "nota", tipo: "atencao", x: "<p>Os códigos da tabela são os que o próprio Atlas indica na abertura de cada capítulo. Antes de usar no seu plano, leia a descrição completa da habilidade na BNCC e confira se combina com o que você vai fazer.</p>" },
      { t: "nota", tipo: "dica", titulo: "Com o livro em mãos", x: "<p>Abra o capítulo escolhido e confira a tabela de códigos. Há outras habilidades indicadas, de outras disciplinas? Uma proposta em parceria com um colega pode nascer daí.</p>" },
      { t: "conf", id: "conf-f4-ex2", x: "Escolhi a proposta (ou o tema) do meu plano de aula", xp: 10 }
    ] },
  { id: "f4-l5", titulo: "Exemplos: Ensino Médio e EJA", minutos: 60,
    resumo: "O rural e o urbano, a conservação e a memória do trabalho.",
    objetivos: ["Ver propostas para jovens e adultos", "Valorizar a experiência dos estudantes"],
    blocos: [
      { t: "tab", cab: ["Segmento", "Proposta", "Atlas e site", "Habilidades indicadas pelo Atlas"], linhas: [
        ["Ensino Médio", "Minha escola é rural ou urbana? Critérios e políticas públicas", "Rural e urbano (p. 30 a 38), educação (p. 100 a 103); Patrimônios no mapa", "EM13CHS201, EM13CHS204"],
        ["Ensino Médio", "Conservar para abastecer: as águas e as unidades de conservação", "UCs (p. 89 a 91), nome (p. 16); Conquista de Macacu", "EM13CNT206, EM13MAT407"],
        ["EJA", "Do que vivemos: trabalho e economia no município", "Atividades econômicas (p. 94 a 96), caminhos (p. 39 a 45)", "EM13CHS402"]] },
      { t: "txt", x: "<p>Na EJA, a experiência de vida da turma é a primeira fonte: muitos estudantes trabalham ou trabalharam na lavoura, no comércio, nas indústrias de água e de bebidas. Comparar as histórias deles com o que o Atlas mostra dá sentido aos dois.</p>" },
      { t: "conf", id: "conf-f4-ex3", x: "Li os exemplos de Ensino Médio e EJA", xp: 10 }
    ] },
  { id: "f4-l6", titulo: "Entrega 1: o seu plano de aula", minutos: 150,
    resumo: "Escrever o plano no modelo e enviar para a equipe do Atlas.",
    objetivos: ["Escrever um plano de aula com o Atlas", "Conferir o plano com os critérios", "Enviar para a equipe"],
    blocos: [
      { t: "passos", itens: [
        { h: "Fazer uma cópia do modelo", x: "<p>Abra o " + MODELO() + " e use <b>Arquivo › Fazer uma cópia</b>. Dê o nome: <i>Plano de aula · seu nome · escola</i>.</p>" },
        { h: "Escrever", x: "<p>Preencha cada parte. Use os capítulos escolhidos (módulo 1), o jogo escolhido (módulo 3) e cole no fim, como anexo, a <b>ficha da localidade da escola</b> feita no módulo 2.</p>" },
        { h: "Conferir", x: "<p>Releia com os critérios abaixo.</p>" },
        { h: "Compartilhar", x: "<p>Toque em <b>Compartilhar</b> e adicione " + F.email + " como <b>Comentador</b>. A equipe lê e deixa comentários no próprio documento.</p>" }] },
      { t: "tab", cab: ["Critério", "O que a equipe observa"], linhas: [["Lugar", "O plano parte de Cachoeiras de Macacu e se liga ao conteúdo da disciplina"], ["Ficha da localidade", "Vem anexada ao plano"], ["Atlas impresso", "Usa páginas e mapas do livro, com a referência"], ["Digital", "Usa um jogo ou ferramenta do site, num momento claro"], ["Currículo", "Indica habilidades da BNCC coerentes com a proposta"], ["Etapas", "Tem antes, durante e depois, com tempo realista"], ["Avaliação", "Diz como saber o que a turma aprendeu"], ["Inclusão e plano B", "Prevê formas de todos participarem e a versão sem internet"]] },
      { t: "conf", id: "conf-m4-entrega", x: "Compartilhei o meu plano de aula com a equipe do Atlas (" + F.email + ")", xp: 50 }
    ] }
  ]
});
})();
