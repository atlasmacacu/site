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
      { t: "nota", tipo: "dica", titulo: "Tarefa (20 min)", x: "<p>No Caderno: lembre de um jogo (de tabuleiro, de rua ou digital) com que você aprendeu algo. O que fez você aprender? Isso acontece nas suas aulas?</p>" },
      { t: "quiz", q: "Numa aula com o Onde fica?, a turma erra muito as localidades da serra. O que faz a mediação?", ops: ["Para o jogo, abre o mapa do Atlas e investiga com a turma por que essas localidades confundem", "Deixa jogar mais vezes até acertarem, sem comentar os erros", "Troca de jogo, porque esse está difícil demais para a turma"], certa: 0, exp: "O erro é um dado: a mediação transforma o erro em pergunta e volta ao livro." },
      { t: "txt", x: "<p class=\"ref-f\"><b>Para aprofundar:</b> KISHIMOTO, Tizuko Morchida (org.). <i>Jogo, brinquedo, brincadeira e a educação</i>. São Paulo: Cortez, 1996.</p>" },
      { t: "conf", id: "conf-f3-jogo", x: "Registrei no Caderno a minha experiência com jogos", xp: 10 }
    ] },
  { id: "f3-l2", titulo: "Jogar como estudante, pensar como professor", estudo: 10, tarefa: 170, tarefaTxt: "jogar todos os jogos com a ficha de análise",
    resumo: "Jogar cada jogo do Atlas e preencher a ficha de análise.",
    objetivos: ["Jogar todos os jogos do Atlas", "Analisar o que cada jogo ensina e o que ele não ensina", "Relacionar cada jogo com as páginas do Atlas"],
    blocos: [
      { t: "txt", x: "<p>Jogue cada jogo por pelo menos 10 minutos (a Expedição e o Conquista pedem mais). Primeiro jogue como estudante, sem pensar na aula. Depois preencha a ficha de análise no Caderno.</p>" },
      { t: "tab", cab: ["Ficha de análise", "Perguntas"], linhas: [["O que o jogo pede", "O que a pessoa precisa saber ou fazer para avançar?"], ["O que ensina", "Que conceitos, informações e habilidades aparecem?"], ["O que não ensina", "O que fica de fora e precisa da aula?"], ["Ligação com o Atlas", "Que páginas do livro ajudam a jogar melhor?"], ["Dificuldades", "Onde a turma vai travar? Leitura, mouse, regras?"], ["Adaptação", "Como usar com uma turma mais nova, ou com um estudante com deficiência?"]] },
      { t: "tab", cab: ["Jogo", "Tempo para conhecer"], linhas: [[A(S + "ondefica/", "Onde fica?"), "10 min"], [A(S + "palavras/", "Palavras do Atlas"), "10 min"], [A(S + "olhares/", "Olhares de Macacu"), "10 min"], [A(S + "trilhadasesferas/", "Trilha das Esferas"), "10 min"], [A(S + "naometoque/", "Não me Toque!"), "10 min"], [A(S + "travessia/", "Travessia de Macacu"), "15 min"], [A(S + "corre/", "Corre, Lontrilha!"), "10 min"], [A(S + "expedicao/", "Expedição Macacu"), "20 min"], [A(S + "conquista/", "Conquista de Macacu"), "15 min, no modo Treinar"], [A(S + "quemestapoluindo/", "Quem está poluindo?"), "10 min, no modo treino"]] },
      { t: "conf", id: "conf-f3-fichas", x: "Joguei todos os jogos e preenchi as fichas de análise no Caderno", xp: 40 }
    ] },
  { id: "f3-l3", titulo: "Jogos em grupo: Conquista e Quem está poluindo?", estudo: 10, tarefa: 45, tarefaTxt: "jogar uma partida em grupo e planejar a mediação",
    resumo: "Organizar equipes, papéis, regras de convivência, o chat e o relatório do professor.",
    objetivos: ["Organizar uma partida em grupo", "Definir papéis e regras de convivência", "Usar o relatório e o Atlas impresso na partida"],
    blocos: [
      { t: "txt", x: "<p><b>Conquista de Macacu:</b> equipes disputam as 61 localidades respondendo a desafios com o Atlas, impresso ou digital, cuidando juntas do equilíbrio do município. No modo <b>Jogar na turma</b>, o projetor mostra o mapa e as equipes entram pelos tablets; no fim, há um relatório para o professor, com os temas que mais erraram.</p><p><b>Quem está poluindo?:</b> jogo de dedução social no mapa 3D do município. Os Guardiões fazem tarefas ambientais em lugares reais e tentam descobrir o Sabotador. Em salas privadas, quem cria decide se o chat livre fica ligado.</p>" },
      { t: "tab", cab: ["Papel na equipe", "O que faz"], linhas: [["Navegador(a)", "Toca no tablet"], ["Consultor(a)", "Procura a resposta no Atlas impresso"], ["Relator(a)", "Anota as respostas e as dúvidas da equipe"], ["Porta-voz", "Fala pela equipe na conversa final"]] },
      { t: "nota", tipo: "atencao", x: "<p>Combine as regras de convivência antes: como falar com as outras equipes, como lidar com a derrota, o que pode e o que não pode no chat. No Quem está poluindo?, converse depois sobre acusar sem provas.</p>" },
      { t: "nota", tipo: "dica", titulo: "Tarefa (45 min)", x: "<p>Jogue uma partida do Conquista com colegas (ou no modo Treinar) e escreva no Caderno como você organizaria a sua turma: quantas equipes, que papéis, onde fica o Atlas, o que fazer com o relatório.</p>" },
      { t: "conf", id: "conf-f3-grupo", x: "Joguei uma partida em grupo e planejei a mediação no Caderno", xp: 20 }
    ] },
  { id: "f3-l4", titulo: "Avaliar com jogos", estudo: 10, tarefa: 25, tarefaTxt: "montar uma ficha de observação",
    resumo: "Observação, evidências, rubricas simples e o uso cuidadoso de rankings.",
    objetivos: ["Observar e registrar evidências durante o jogo", "Montar uma rubrica simples", "Usar rankings sem expor ninguém"],
    blocos: [
      { t: "txt", x: "<p>A avaliação com jogos é, antes de tudo, <b>observação</b>. Durante a partida, a turma mostra o que sabe e o que não sabe: as perguntas que faz, os erros que repete, as estratégias que inventa, o uso que faz do livro. Na perspectiva da avaliação mediadora, defendida por Jussara Hoffmann, esse registro serve para replanejar, não para classificar.</p>" },
      { t: "tab", cab: ["O que observar", "Evidência", "Registro"], linhas: [["Localiza no mapa", "Acerta as localidades no Onde fica? e explica como achou", "Lista de nomes com sinais"], ["Usa o Atlas para resolver", "Consulta o livro durante o Conquista", "Anotação do relator"], ["Explica relações", "Na conversa final, relaciona serra, chuva e rio", "Frases da turma no caderno"], ["Coopera", "Divide tarefas na equipe", "Observação do professor"]] },
      { t: "txt", x: "<p><b>Rankings.</b> Celebre o progresso da turma e compare cada um consigo mesmo. Expor quem ficou por último afasta justamente quem mais precisa.</p>" },
      { t: "nota", tipo: "dica", titulo: "Tarefa (25 min)", x: "<p>Monte no Caderno uma ficha de observação com três critérios para o jogo que você pensa usar.</p>" },
      { t: "txt", x: "<p class=\"ref-f\"><b>Para aprofundar:</b> HOFFMANN, Jussara. <i>Avaliação mediadora: uma prática em construção da pré-escola à universidade</i>. Porto Alegre: Mediação, 1993.</p>" },
      { t: "conf", id: "conf-f3-avaliar", x: "Montei uma ficha de observação para um jogo", xp: 15 }
    ] },
  { id: "f3-l5", titulo: "Escolher e adaptar o jogo da sua turma", estudo: 10, tarefa: 50, tarefaTxt: "escrever a ficha de uso do jogo escolhido",
    resumo: "Usar a página Os jogos na sala de aula para escolher, adaptar e preparar o jogo do seu plano.",
    objetivos: ["Escolher o jogo do seu plano", "Adaptar a atividade para a sua turma", "Escrever a ficha de uso"],
    blocos: [
      { t: "txt", x: "<p>Abra <a href=\"#jogos\">Os jogos na sala de aula</a>. Cada jogo tem atividades que juntam o Atlas impresso, o site e o jogo, com as disciplinas que mobilizam, os segmentos, o tempo e o que a turma produz. Escolha uma atividade e adapte para a sua turma.</p>" },
      { t: "tab", cab: ["Ficha de uso", ""], linhas: [["Turma e tempo", "Para quem e em quantas aulas"], ["Objetivo", "O que a turma vai aprender"], ["Antes", "A pergunta e as páginas do Atlas"], ["Durante", "Como a turma joga: duplas, equipes, papéis"], ["Depois", "A conversa e o registro"], ["Evidência", "O que você vai observar"], ["Plano B", "O que fazer sem internet"]] },
      { t: "conf", id: "conf-f3-escolha", x: "Escrevi no Caderno a ficha de uso do jogo do meu plano", xp: 20 }
    ] }
  ]
});
})();
