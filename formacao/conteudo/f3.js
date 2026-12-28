/* Formação · Módulo 3 · Jogos e aprendizagem (6 h) */
(function () {
const F = window.FORMACAO, S = F.site, A = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
CURSO.unidades.push({
  id: "f3", num: 3, cor: "azul", tipo: "6 horas", carga: "6 h", titulo: "Jogos e aprendizagem",
  medalha: { nome: "Jogador(a) do Atlas", sigla: "F3" },
  resumo: "O que os jogos ensinam, o papel da mediação, jogar e analisar cada jogo, jogos em grupo, avaliação e a escolha do jogo para a sua turma.",
  apresentacao: "<p>Os jogos do Atlas foram feitos a partir do livro, mas não ensinam sozinhos: quem transforma a partida em aprendizagem é a mediação do professor. Neste módulo você estuda por que e como usar jogos na escola, joga todos os jogos com uma ficha de análise, aprende a conduzir os jogos em grupo, a avaliar com eles e, no fim, escolhe e adapta o jogo do seu plano.</p><p>Consulte sempre a página <a href=\"#jogos\">Os jogos na sala de aula</a>: ela tem, para cada jogo, atividades que juntam o Atlas impresso, o site e o jogo, com as disciplinas que cada uma mobiliza.</p>",
  fechamento: {
    pontos: ["Jogo é linguagem e é experiência: envolve, dá retorno imediato e deixa errar sem medo.", "Sem mediação, o jogo vira passatempo; com mediação, vira investigação.", "Toda aula com jogo tem antes, durante e depois, e o Atlas impresso aparece nos três.", "Jogos em grupo pedem regras de convivência e papéis claros.", "Avaliar com jogos é observar e registrar evidências; o ranking celebra, não classifica."],
    cola: [["Antes", "pergunta com o Atlas aberto"], ["Durante", "observar e anotar"], ["Depois", "voltar ao livro e registrar"], ["Ficha de análise", "o que ensina, Atlas, dificuldades, adaptação"], ["Ficha de uso", "turma, objetivo, tempo, mediação, plano B"]]
  },
  licoes: [
  { id: "f3-l1", titulo: "O que um jogo ensina", estudo: 15, tarefa: 20, tarefaTxt: "registrar a sua experiência com jogos",
    resumo: "Jogo, brincadeira e aprendizagem; o jogo educativo; o papel do professor como mediador.",
    objetivos: ["Compreender o jogo como recurso e como experiência", "Reconhecer os limites do jogo educativo", "Planejar a mediação: antes, durante e depois"],
    blocos: [
      { t: "txt", x: "<p>Os estudos sobre jogo e educação, como os reunidos por Tizuko Kishimoto, mostram que o jogo tem duas faces na escola: a <b>lúdica</b> (o prazer, a liberdade, o envolvimento) e a <b>educativa</b> (o conteúdo que se quer ensinar). Quando só a educativa aparece, o jogo vira exercício disfarçado e perde a graça; quando só a lúdica aparece, vira passatempo. O desafio do professor é manter as duas.</p><p>Os jogos digitais acrescentam três coisas: retorno imediato (a pessoa sabe na hora se acertou), progressão (fases que ficam mais difíceis) e repetição sem constrangimento (errar no jogo não expõe ninguém). Eles também têm limites: o jogo não explica o porquê, não discute, não conecta com a vida. Isso é trabalho da aula.</p>" },
      { t: "tab", cab: ["Momento", "O que o professor faz", "Com o Atlas impresso"], linhas: [["Antes", "Propõe uma pergunta que o jogo ajuda a responder e combina as regras", "Abrir a página do tema e levantar o que a turma já sabe"], ["Durante", "Circula, observa, anota acertos, erros e falas; não dá as respostas", "Deixar o livro na mesa para consulta"], ["Depois", "Conduz a conversa: o que descobrimos? o que erramos? por quê?", "Conferir no livro, comparar, registrar no caderno"]] },
      { t: "tarefa", id: "f3-l1-t", titulo: "A sua experiência com jogos", tempo: "20 min",
        perguntas: [
          { id: "f3-l1-q1", q: "Lembre de um jogo (de tabuleiro, de rua ou digital) com que você aprendeu algo. O que fez você aprender?", linhas: 4 },
          { id: "f3-l1-q2", q: "Isso acontece nas suas aulas? Quando um jogo ou uma brincadeira funcionou com a sua turma, e quando não funcionou?", linhas: 3 }
        ] },
      { t: "quiz", q: "Numa aula com o Onde fica?, a turma erra muito as localidades da serra. O que faz a mediação?", ops: ["Para o jogo, abre o mapa do Atlas e investiga com a turma por que essas localidades confundem", "Deixa jogar mais vezes até acertarem, sem comentar os erros", "Troca de jogo, porque esse está difícil demais para a turma"], certa: 0, exp: "O erro é um dado: a mediação transforma o erro em pergunta e volta ao livro." },
      { t: "txt", x: "<p class=\"ref-f\"><b>Para aprofundar:</b> KISHIMOTO, Tizuko Morchida (org.). <i>Jogo, brinquedo, brincadeira e a educação</i>. São Paulo: Cortez, 1996.</p>" },
      { t: "conf", id: "conf-f3-jogo", x: "Registrei no Caderno a minha experiência com jogos", xp: 10 }
    ] },
  { id: "f3-l2", titulo: "Jogar como estudante, pensar como professor", estudo: 10, tarefa: 170, tarefaTxt: "jogar todos os jogos com a ficha de análise",
    resumo: "Jogar cada jogo do Atlas e preencher a ficha de análise.",
    objetivos: ["Jogar todos os jogos do Atlas", "Analisar o que cada jogo ensina e o que ele não ensina", "Relacionar cada jogo com as páginas do Atlas"],
    blocos: [
      { t: "txt", x: "<p>Jogue cada jogo por pelo menos 10 minutos (a Expedição e o Conquista pedem mais). Primeiro jogue como estudante, sem pensar na aula. Depois responda a ficha de análise no Caderno, com as perguntas da tabela abaixo. Não precisa responder todas para cada jogo: escreva o que mais chamou a sua atenção. Pode fazer em dias diferentes; as respostas ficam salvas.</p>" },
      { t: "tab", cab: ["Ficha de análise", "Perguntas"], linhas: [["O que o jogo pede", "O que a pessoa precisa saber ou fazer para avançar?"], ["O que ensina", "Que conceitos, informações e habilidades aparecem?"], ["O que não ensina", "O que fica de fora e precisa da aula?"], ["Ligação com o Atlas", "Que páginas do livro ajudam a jogar melhor?"], ["Dificuldades", "Onde a turma vai travar? Leitura, mouse, regras?"], ["Adaptação", "Como usar com uma turma mais nova, ou com um estudante com deficiência?"]] },
      { t: "tab", cab: ["Jogo", "Tempo para conhecer"], linhas: [[A(S + "ondefica/", "Onde fica?"), "10 min"], [A(S + "palavras/", "Palavras do Atlas"), "10 min"], [A(S + "olhares/", "Olhares de Macacu"), "10 min"], [A(S + "trilhadasesferas/", "Trilha das Esferas"), "10 min"], [A(S + "naometoque/", "Não me Toque!"), "10 min"], [A(S + "travessia/", "Travessia de Macacu"), "15 min"], [A(S + "corre/", "Corre, Lontrilha!"), "10 min"], [A(S + "expedicao/", "Expedição Macacu"), "20 min"], [A(S + "conquista/", "Conquista de Macacu"), "15 min, no modo Treinar"], [A(S + "quemestapoluindo/", "Quem está poluindo?"), "10 min, no modo treino"]] },
      { t: "nota", tipo: "prof", titulo: "Pensando na inclusão", x: "<p>Na pergunta sobre adaptação, pense nos estudantes da sua turma que têm Plano Educacional Individualizado (PEI) ou atendimento educacional especializado (AEE). Que jogo funciona melhor para cada um? O que pode ser ajustado: tempo, dupla, leitura em voz alta, tamanho da tela, número de opções? Converse com o professor da sala de recursos: os jogos podem entrar no plano dele também.</p>" },
      { t: "tarefa", id: "f3-l2-t", titulo: "Fichas de análise dos jogos", tempo: "170 min, em vários dias",
        voce: ["Marque um horário tranquilo, com o Atlas impresso por perto.", "Jogue um jogo de cada vez e, logo depois, escreva a ficha dele aqui embaixo."],
        perguntas: [["ondefica", "Onde fica?"], ["palavras", "Palavras do Atlas"], ["olhares", "Olhares de Macacu"], ["trilha", "Trilha das Esferas"], ["naometoque", "Não me Toque!"], ["travessia", "Travessia de Macacu"], ["corre", "Corre, Lontrilha!"], ["expedicao", "Expedição Macacu"], ["conquista", "Conquista de Macacu"], ["poluindo", "Quem está poluindo?"]].map(([id, n]) => ({ id: "f3-l2-" + id, q: "<b>" + n + "</b>: o que pede, o que ensina e o que não ensina, que páginas do Atlas ajudam, onde a turma vai travar e como adaptar.", linhas: 4 })) },
      { t: "conf", id: "conf-f3-fichas", x: "Joguei todos os jogos e preenchi as fichas de análise no Caderno", xp: 40 }
    ] },
  { id: "f3-l3", titulo: "Jogos em grupo: Conquista e Quem está poluindo?", estudo: 10, tarefa: 45, tarefaTxt: "jogar uma partida em grupo e planejar a mediação",
    resumo: "Organizar equipes, papéis, regras de convivência, o chat e o relatório do professor.",
    objetivos: ["Organizar uma partida em grupo", "Definir papéis e regras de convivência", "Usar o relatório e o Atlas impresso na partida"],
    blocos: [
      { t: "txt", x: "<p><b>Conquista de Macacu:</b> equipes disputam as 61 localidades respondendo a desafios com o Atlas, impresso ou digital, cuidando juntas do equilíbrio do município. No modo <b>Jogar na turma</b>, o projetor mostra o mapa e as equipes entram pelos tablets; no fim, há um relatório para o professor, com os temas que mais erraram.</p><p><b>Quem está poluindo?:</b> jogo de dedução social no mapa 3D do município. Os Guardiões fazem tarefas ambientais em lugares reais e tentam descobrir o Sabotador. Em salas privadas, quem cria decide se o chat livre fica ligado.</p>" },
      { t: "tab", cab: ["Papel na equipe", "O que faz"], linhas: [["Navegador(a)", "Toca no tablet"], ["Consultor(a)", "Procura a resposta no Atlas impresso"], ["Relator(a)", "Anota as respostas e as dúvidas da equipe"], ["Porta-voz", "Fala pela equipe na conversa final"]] },
      { t: "nota", tipo: "atencao", x: "<p>Combine as regras de convivência antes: como falar com as outras equipes, como lidar com a derrota, o que pode e o que não pode no chat. No Quem está poluindo?, converse depois sobre acusar sem provas.</p>" },
      { t: "tarefa", id: "f3-l3-t", titulo: "Uma partida em grupo", tempo: "45 min",
        voce: ["Jogue uma partida do Conquista com colegas da escola, no modo Jogar na turma, ou sozinho no modo Treinar.", "Se der, jogue também uma partida do Quem está poluindo? numa sala privada com colegas."],
        perguntas: [
          { id: "f3-l3-q1", q: "Como você organizaria a sua turma no Conquista: quantas equipes, que papéis, onde fica o Atlas impresso, o que fazer com o relatório no fim?", linhas: 5 },
          { id: "f3-l3-q2", q: "Que regras de convivência você combinaria antes da partida?", linhas: 3 }
        ],
        turma: ["Na primeira partida com a turma, gaste uns minutos combinando as regras e os papéis antes de projetar o jogo.", "No fim, use o relatório do professor para escolher dois temas que a turma errou e voltar a eles no Atlas na aula seguinte."] },
      { t: "conf", id: "conf-f3-grupo", x: "Joguei uma partida em grupo e planejei a mediação no Caderno", xp: 20 }
    ] },
  { id: "f3-l4", titulo: "Avaliar com jogos", estudo: 10, tarefa: 25, tarefaTxt: "montar uma ficha de observação",
    resumo: "Observação, evidências, rubricas simples e o uso cuidadoso de rankings.",
    objetivos: ["Observar e registrar evidências durante o jogo", "Montar uma rubrica simples", "Usar rankings sem expor ninguém"],
    blocos: [
      { t: "txt", x: "<p>A avaliação com jogos é, antes de tudo, <b>observação</b>. Durante a partida, a turma mostra o que sabe e o que não sabe: as perguntas que faz, os erros que repete, as estratégias que inventa, o uso que faz do livro. Na perspectiva da avaliação mediadora, defendida por Jussara Hoffmann, esse registro serve para replanejar, não para classificar.</p>" },
      { t: "tab", cab: ["O que observar", "Evidência", "Registro"], linhas: [["Localiza no mapa", "Acerta as localidades no Onde fica? e explica como achou", "Lista de nomes com sinais"], ["Usa o Atlas para resolver", "Consulta o livro durante o Conquista", "Anotação do relator"], ["Explica relações", "Na conversa final, relaciona serra, chuva e rio", "Frases da turma no caderno"], ["Coopera", "Divide tarefas na equipe", "Observação do professor"]] },
      { t: "txt", x: "<p><b>Rankings.</b> Celebre o progresso da turma e compare cada um consigo mesmo. Expor quem ficou por último afasta justamente quem mais precisa.</p>" },
      { t: "tarefa", id: "f3-l4-t", titulo: "Uma ficha de observação", tempo: "25 min",
        perguntas: [
          { id: "f3-l4-q1", q: "Para o jogo que você pensa usar, escreva três critérios de observação. Para cada um, diga qual é a evidência (o que a turma faz ou fala) e como você vai registrar.", linhas: 6 }
        ] },
      { t: "txt", x: "<p class=\"ref-f\"><b>Para aprofundar:</b> HOFFMANN, Jussara. <i>Avaliação mediadora: uma prática em construção da pré-escola à universidade</i>. Porto Alegre: Mediação, 1993.</p>" },
      { t: "conf", id: "conf-f3-avaliar", x: "Montei uma ficha de observação para um jogo", xp: 15 }
    ] },
  { id: "f3-l5", titulo: "Escolher e adaptar o jogo da sua turma", estudo: 10, tarefa: 50, tarefaTxt: "escrever a ficha de uso do jogo escolhido",
    resumo: "Usar a página Os jogos na sala de aula para escolher, adaptar e preparar o jogo do seu plano.",
    objetivos: ["Escolher o jogo do seu plano", "Adaptar a atividade para a sua turma", "Escrever a ficha de uso"],
    blocos: [
      { t: "txt", x: "<p>Abra <a href=\"#jogos\">Os jogos na sala de aula</a>. Cada jogo tem atividades que juntam o Atlas impresso, o site e o jogo, com as disciplinas que mobilizam, os segmentos, o tempo e o que a turma produz. Escolha uma atividade e adapte para a sua turma.</p>" },
      { t: "tab", cab: ["Ficha de uso", ""], linhas: [["Turma e tempo", "Para quem e em quantas aulas"], ["Objetivo", "O que a turma vai aprender"], ["Antes", "A pergunta e as páginas do Atlas"], ["Durante", "Como a turma joga: duplas, equipes, papéis"], ["Depois", "A conversa e o registro"], ["Evidência", "O que você vai observar"], ["Plano B", "O que fazer sem internet"]] },
      { t: "tarefa", id: "f3-l5-t", titulo: "A ficha de uso do jogo do seu plano", tempo: "50 min",
        voce: ["Releia as fichas de análise da lição 2 e escolha o jogo que mais combina com a sua turma e com os dois capítulos do Atlas que você escolheu no módulo 1.", "Na página Os jogos na sala de aula, escolha uma atividade desse jogo e adapte."],
        perguntas: [
          { id: "f3-l5-q1", q: "Turma, tempo e objetivo: para quem, em quantas aulas e o que a turma vai aprender?", linhas: 3 },
          { id: "f3-l5-q2", q: "Antes, durante e depois: a pergunta e as páginas do Atlas, como a turma joga e como é a conversa e o registro no fim.", linhas: 6 },
          { id: "f3-l5-q3", q: "Evidência e plano B: o que você vai observar e o que fazer sem internet.", linhas: 3 }
        ] },
      { t: "conf", id: "conf-f3-escolha", x: "Escrevi no Caderno a ficha de uso do jogo do meu plano", xp: 20 }
    ] }
  ]
});
})();
