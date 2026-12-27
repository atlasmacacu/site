/* Formação · Módulo 3 · Os jogos e as ferramentas do Atlas (6 h) */
(function () {
const F = window.FORMACAO, A = (u, t) => `<a href="${F.site}${u}" target="_blank" rel="noopener">${t}</a>`;
CURSO.unidades.push({
  id: "f3", num: 3, cor: "azul", tipo: "6 horas", carga: "6 h", titulo: "Os jogos e as ferramentas do Atlas",
  medalha: { nome: "Jogador(a) do Atlas", sigla: "F3" },
  resumo: "Jogar cada jogo como estudante, descobrir o que ele ensina e como acompanhar a turma.",
  apresentacao: "<p>Os jogos do Atlas foram feitos para a escola: cada um parte do conteúdo do livro. Neste módulo, você joga como estudante e pensa como professor: o que o jogo ensina, para que turma serve, quanto tempo leva e como ligá-lo ao <b>Atlas impresso</b>.</p>",
  fechamento: {
    pontos: ["Jogo é ponto de partida: a aprendizagem acontece na conversa antes, durante e depois.", "Cada jogo tem um foco: localizar, ler o relevo, ligar causas e consequências, raciocinar, cooperar.", "O Conquista de Macacu pode ser jogado com o Atlas impresso ou digital, on-line, na turma com projetor ou no treino, sem internet.", "O login \"Quem está jogando?\" guarda pontos e rankings; crianças e adolescentes entram com a conta de um adulto responsável.", "O site também tem ferramentas: patrimônios no mapa, mapas, capítulos em PDF e os cursos."],
    cola: [["Antes", "pergunta disparadora com o Atlas"], ["Durante", "observar e anotar"], ["Depois", "voltar ao livro e registrar"], ["Conquista › Jogar na turma", "telão + tablets"], ["Conquista › Treinar", "sem internet"], ["Quem está poluindo? › Modo treino", "sozinho, sem sabotador"]]
  },
  licoes: [
  { id: "f3-l1", titulo: "Por que jogar na escola?", minutos: 45,
    resumo: "O jogo como ponto de partida e o papel do professor.",
    objetivos: ["Entender o jogo como recurso pedagógico", "Planejar o antes, o durante e o depois", "Evitar o jogo pelo jogo"],
    blocos: [
      { t: "txt", x: "<p>Um jogo prende a atenção, dá retorno imediato e deixa errar sem medo. Mas, sozinho, ele não garante aprendizagem: quem transforma a partida em conhecimento é a mediação do professor.</p>" },
      { t: "tab", cab: ["Momento", "O que fazer", "Exemplo com o Onde fica?"], linhas: [["Antes", "Uma pergunta que o jogo ajuda a responder, com o Atlas aberto", "Quais localidades ficam na serra?"], ["Durante", "Observar, anotar dúvidas e acertos, deixar a turma conversar", "Quais lugares a turma mais erra?"], ["Depois", "Voltar ao livro, discutir, registrar", "Conferir no mapa de localidades e no de relevo"]] },
      { t: "nota", tipo: "dica", titulo: "Para consultar sempre", x: "<p>A página <a href=\"#jogos\">Os jogos na sala de aula</a> tem uma ficha de cada jogo e ferramenta do Atlas, com atividades para várias disciplinas que juntam o Atlas impresso, o site e o jogo. Use durante todo o módulo e no seu planejamento.</p>" },
      { t: "quiz", q: "Qual é o papel do professor numa aula com jogo?", ops: ["Mediar: propor a pergunta, observar e conduzir a conversa depois", "Só ligar os aparelhos e deixar jogar", "Proibir que os estudantes conversem durante a partida"], certa: 0, exp: "A conversa antes e depois é o que liga o jogo ao conteúdo." }
    ] },
  { id: "f3-l2", titulo: "Jogos para localizar e conhecer", minutos: 75,
    resumo: "Onde fica?, Palavras do Atlas, Olhares de Macacu, Trilha das Esferas e Não me Toque!",
    objetivos: ["Jogar os jogos curtos do Atlas", "Identificar o que cada um ensina", "Escolher um para a sua turma"],
    blocos: [
      { t: "tab", cab: ["Jogo", "O que se faz", "O que ensina", "Ligação com o Atlas impresso"], linhas: [
        [A("ondefica/", "Onde fica?"), "Encontrar no mapa um lugar a partir do nome e de uma dica; 10 rodadas, em quatro escalas", "Localização e escalas: localidades, municípios do RJ, estados, países", "Mapa de localidades (p. 23) e de localização (p. 14)"],
        [A("palavras/", "Palavras do Atlas"), "Descobrir a palavra secreta do dia", "Vocabulário do município: localidades, rios, rochas, patrimônios", "Cada palavra tem um cartão com a página para ler"],
        [A("olhares/", "Olhares de Macacu"), "Montar quebra-cabeças com fotos dos patrimônios", "Patrimônio e paisagem; localizar no mapa", "Patrimônios municipais (p. 46 a 50)"],
        [A("trilhadasesferas/", "Trilha das Esferas"), "Combinar peças iguais e avançar da baixada aos Três Picos", "Esferas da Terra (água, rochas, vida...) com cartões do Atlas", "Geodiversidade (p. 51 a 86)"],
        [A("naometoque/", "Não me Toque!"), "Quebra-cabeça de lógica, com desafio do dia", "Raciocínio lógico e dedução", "Bom para Matemática; os personagens são as esferas do Atlas"]] },
      { t: "nota", tipo: "dica", x: "<p>Esses jogos cabem em 10 a 20 minutos: servem para abrir uma aula, revisar ou como atividade para quem termina antes.</p>" },
      { t: "conf", id: "conf-f3-curtos", x: "Joguei pelo menos três destes jogos e anotei qual combina com a minha turma", xp: 20 }
    ] },
  { id: "f3-l3", titulo: "Jogos de exploração e de corrida", minutos: 60,
    resumo: "Travessia de Macacu, Expedição Macacu e Corre, Lontrilha!",
    objetivos: ["Conhecer os jogos mais longos", "Relacionar fases e capítulos do Atlas", "Pensar no tempo de aula"],
    blocos: [
      { t: "tab", cab: ["Jogo", "O que se faz", "O que ensina"], linhas: [
        [A("travessia/", "Travessia de Macacu"), "Atravessar o município fase a fase, da baixada à serra, respondendo às perguntas dos postos", "Leitura do Atlas para responder; o perfil do relevo"],
        [A("expedicao/", "Expedição Macacu"), "Explorar o relevo em 3D com a Lontrilha e cumprir desafios da Hidrosfera, da Atmosfera, da Litosfera e da Pirosfera", "Relevo, águas, clima e fogo; relações entre as esferas"],
        [A("corre/", "Corre, Lontrilha!"), "Fugir da tromba d'água pelos trilhos da antiga Leopoldina, pegando goiabas e fichas do Atlas", "História dos caminhos e da ferrovia; fichas com informações do Atlas"]] },
      { t: "img", src: "img/corre-jogo.jpg", alt: "O Corre, Lontrilha!: a Lontrilha corre nos trilhos", leg: "Corre, Lontrilha!: o trilho lembra a antiga Estrada de Ferro de Cantagalo (Atlas, Os caminhos de Macacu, p. 39 a 45)." },
      { t: "nota", tipo: "dica", x: "<p>A Expedição é em 3D e pede aparelhos com mais memória: teste antes nos computadores e tablets da sua escola.</p>" },
      { t: "conf", id: "conf-f3-longos", x: "Joguei a Travessia ou a Expedição até o fim de uma fase", xp: 15 }
    ] },
  { id: "f3-l4", titulo: "Jogos em grupo", minutos: 60,
    resumo: "Conquista de Macacu e Quem está poluindo?",
    objetivos: ["Conhecer os modos de jogo em grupo", "Organizar uma partida com a turma", "Usar o Atlas impresso dentro do jogo"],
    blocos: [
      { t: "img", src: "img/conq-jogo.jpg", alt: "A mesa do Conquista de Macacu", leg: "Conquista de Macacu: jogar on-line, na turma ou treinar." },
      { t: "txt", x: "<p><b>" + A("conquista/", "Conquista de Macacu") + ":</b> equipes disputam as 61 localidades respondendo a desafios com o Atlas, <b>impresso ou digital</b>, cuidando juntas do equilíbrio do município. Modos: <b>Jogar on-line</b> (salas com código), <b>Jogar na turma</b> (o aparelho que cria a sala vira o telão, no projetor, e as equipes entram pelos tablets) e <b>Treinar</b> (contra equipes do computador, sem internet). Ao fim, há um relatório para o professor.</p><p><b>" + A("quemestapoluindo/", "Quem está poluindo?") + ":</b> jogo de dedução social no mapa 3D do município. Os Guardiões fazem tarefas ambientais em lugares reais e tentam descobrir o Sabotador, que polui e provoca crises. Salas privadas com código (o chat livre só existe se quem criou ativar), jogo com o computador e modo treino.</p>" },
      { t: "nota", tipo: "atencao", x: "<p>Em jogos com chat, combine as regras de convivência antes. No Quem está poluindo?, você decide se o chat livre fica ligado na sua sala.</p>" },
      { t: "nota", tipo: "dica", titulo: "Com o livro em mãos", x: "<p>No Conquista, dê um Atlas impresso a cada equipe: os desafios ficam mais ricos quando a turma procura a resposta no livro.</p>" },
      { t: "conf", id: "conf-f3-grupo", x: "Joguei uma partida do Conquista (on-line, na turma ou no treino)", xp: 20 }
    ] },
  { id: "f3-l5", titulo: "As ferramentas do site", minutos: 60,
    resumo: "Patrimônios no mapa, mapas, capítulos em PDF e os cursos.",
    objetivos: ["Conhecer as ferramentas do site", "Saber onde baixar mapas e capítulos", "Conhecer os cursos para estudantes"],
    blocos: [
      { t: "tab", cab: ["Ferramenta", "Para que serve"], linhas: [
        [A("patrimonios/", "Patrimônios no mapa"), "Cachoeiras, picos, igrejas, ruínas, praças e engenhos, com foto, história e como chegar; dá para enviar fotos"],
        [A("#mapas", "Mapas do Atlas"), "Os mapas do livro em alta resolução, para projetar ou imprimir"],
        [A("", "Capítulos em PDF"), "Cada capítulo do Atlas em PDF, para ler no aparelho ou imprimir"],
        [A("informatica/", "Informática básica"), "Curso para estudantes e professores, com o Computador do Atlas"],
        [A("programando/", "Programando com o Atlas"), "Curso para quem quer aprender a programar ferramentas como as do Atlas"]] },
      { t: "img", src: "img/patr-jogo.jpg", alt: "Patrimônios no mapa", leg: "Patrimônios no mapa: botões por tipo, busca e pontos no mapa do município." },
      { t: "conf", id: "conf-f3-ferr", x: "Baixei um mapa ou um capítulo do Atlas para usar com a turma", xp: 10 }
    ] },
  { id: "f3-l6", titulo: "Acompanhar a turma", minutos: 60,
    resumo: "Contas, rankings, relatórios e o que observar.",
    objetivos: ["Usar o login e os rankings com cuidado", "Registrar o que a turma aprende jogando", "Escolher o jogo do seu plano de aula"],
    blocos: [
      { t: "txt", x: "<p>Com o login \"Quem está jogando?\", os pontos vão para os rankings e o progresso fica guardado. O Conquista tem a Liga das turmas e um relatório para o professor. Use os rankings para celebrar, não para expor: compare a turma com ela mesma.</p><p>Mais do que os pontos, observe: que perguntas a turma faz? Onde erra? Que lugares reconhece? Essas anotações viram evidências para o relato do módulo 5.</p>" },
      { t: "nota", tipo: "dica", x: "<p>Escolha agora o jogo ou a ferramenta que vai entrar no seu plano de aula. Anote o nome, o tempo previsto e como ele se liga ao Atlas impresso. As fichas de <a href=\"#jogos\">Os jogos na sala de aula</a> trazem atividades prontas por disciplina.</p>" },
      { t: "quiz", q: "Qual é o melhor uso do ranking com a turma?", ops: ["Celebrar o progresso da turma, sem expor quem foi mal", "Dar nota pela posição no ranking", "Mostrar no telão quem ficou em último"], certa: 0, exp: "O ranking motiva quando celebra. Expor quem foi mal afasta justamente quem mais precisa." },
      { t: "conf", id: "conf-f3-escolha", x: "Escolhi o jogo ou a ferramenta do meu plano de aula", xp: 10 }
    ] }
  ]
});
})();
