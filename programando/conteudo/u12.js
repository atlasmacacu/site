/* Unidade 12 · Seu projeto: sem passo a passo, do problema à ferramenta publicada */
window.CURSO = window.CURSO || { unidades: [] };
CURSO.unidades.push({
  id: "u12", num: 12, cor: "vinho", tipo: "Projeto final", titulo: "Seu projeto",
  medalha: { nome: "Criador(a) de ferramentas", sigla: "U12" },
  resumo: { aluno: "Escolha um problema da escola ou do município e crie uma ferramenta do zero: planeje, construa, teste com pessoas e publique.", prof: "Projeto final autoral, sem roteiro de código: definição do problema, planejamento, construção incremental com versões no GitHub, teste com usuários, publicação e apresentação." },
  apresentacao: {
    aluno: "<p>Chegou a hora de fazer algo que ainda não existe. Nesta unidade não tem código pronto nem correção automática: você escolhe um problema, decide como resolver e constrói a sua ferramenta, usando tudo o que aprendeu. O <a href=\"#ideias\">Banco de ideias</a> tem dezenas de sugestões para começar.</p>",
    prof: "<p>A Unidade 12 é a prova de autonomia do curso. O papel do professor é de orientador: ajudar a recortar o problema (o erro mais comum é querer fazer grande demais), cobrar o plano antes do código e marcar os testes com usuários. O projeto pode ser individual ou em dupla. Duração sugerida: 6 a 10 aulas, com uma apresentação final para a turma ou para a equipe do Atlas Macacu.</p>"
  },
  fechamento: {
    pontos: ["Um bom projeto começa por um problema real e pequeno, de pessoas que você conhece.", "O plano vem antes do código: quem usa, o que faz, que dados precisa, como vai ser a tela.", "Construa em versões pequenas que funcionam, e guarde cada uma no GitHub.", "Teste com pessoas de verdade e mude o que atrapalha.", "Publique, escreva um texto curto sobre o projeto e apresente."],
    cola: [["Problema", "quem tem, onde, por quê"], ["Versão 1", "o mínimo que já ajuda"], ["Commit", "uma mudança pequena, com mensagem clara"], ["Teste com pessoas", "observe sem explicar"], ["README", "o que é, como usar, créditos e fontes"]]
  },
  licoes: [
  { id: "u12-l1", titulo: "Escolher um problema", minutos: 50,
    resumo: { aluno: "Encontre um problema real, pequeno e possível de resolver com o que você sabe.", prof: "Definição do problema e do público; recorte de escopo." },
    blocos: [
      { t: "txt", x: { aluno: "<p>Toda ferramenta boa resolve um problema de alguém. Olhe em volta: na escola, na sua localidade, num jogo do Atlas que poderia ser diferente. Anote três problemas e escolha um que seja <b>real</b> (alguém tem esse problema), <b>pequeno</b> (dá para fazer em poucas semanas) e <b>possível</b> (com HTML, CSS e JavaScript).</p>", prof: "<p>Peça três ideias por estudante e converse sobre cada uma. Problemas bons costumam caber numa frase: \"A turma esquece a data das provas\", \"Ninguém sabe que ônibus vai para a Lagoa Azul\".</p>" } },
      { t: "tab", cab: ["Ideia grande demais", "Recorte possível"], linhas: [["Um aplicativo para toda a cidade", "Um mapa com as paradas de ônibus perto da escola"], ["Um jogo com o Brasil inteiro", "Um quiz com as 61 localidades de Cachoeiras de Macacu"], ["Uma rede social da escola", "Um mural de recados da turma, sem contas"]] },
      { t: "nota", tipo: "dica", x: "<p>Sem ideia? Abra o <a href=\"#ideias\">Banco de ideias</a> e escolha uma por disciplina. Você pode mudar o que quiser.</p>" },
      { t: "conf", id: "conf-u12-problema", x: "Escrevi o meu problema numa frase e disse quem vai usar a ferramenta", xp: 20 }
    ] },
  { id: "u12-l2", titulo: "Planejar antes de programar", minutos: 50,
    resumo: { aluno: "Desenhe a tela, liste o que a ferramenta faz e de que dados precisa.", prof: "Planejamento: esboço de tela, lista de funcionalidades priorizadas, dados e fontes, mapa do código." },
    blocos: [
      { t: "passos", itens: [
        { h: "Desenhe a tela no papel", x: "<p>Onde fica o título, os botões, o mapa, a lista. Desenhe também a tela do celular.</p>" },
        { h: "Liste o que a ferramenta faz", x: "<p>Escreva tudo e marque o que é <b>indispensável</b> para a versão 1. O resto fica para depois.</p>" },
        { h: "Veja de que dados precisa", x: "<p>Lugares, números, fotos, textos. De onde eles vêm? Fontes confiáveis, como o Atlas Macacu e o IBGE, e fotos com crédito.</p>" },
        { h: "Faça o mapa do código", x: "<p>Que arquivos vão existir e o que cada um faz, como nos mapas do código das unidades anteriores.</p>" }
      ] },
      { t: "nota", tipo: "prof", x: "<p>Só libere o computador depois de ver o plano. Ele vira o critério da apresentação: o que foi planejado, o que foi feito, o que mudou.</p>" },
      { t: "conf", id: "conf-u12-plano", x: "Fiz o esboço da tela, a lista do que é indispensável e o mapa do código", xp: 20 }
    ] },
  { id: "u12-l3", titulo: "Construir em versões", minutos: 120,
    resumo: { aluno: "Faça a versão 1 funcionar, guarde no GitHub e vá melhorando aos poucos.", prof: "Desenvolvimento incremental com commits frequentes; depuração autônoma com Console e MDN." },
    blocos: [
      { t: "txt", x: { aluno: "<p>Não tente fazer tudo de uma vez. Faça a menor versão que já funciona, guarde no GitHub com uma mensagem clara (\"mapa com as paradas\") e só então acrescente a próxima coisa. Quando travar: leia o Console, pesquise na MDN, volte às lições do curso e, se usar inteligência artificial, entenda cada linha antes de colar.</p>", prof: "<p>Acompanhe pelos commits: eles mostram o caminho de cada estudante. Commits grandes e raros indicam que o estudante está tentando fazer tudo de uma vez.</p>" } },
      { t: "tab", cab: ["Travou em...", "Volte a..."], linhas: [["Páginas e estilos", "Unidade 1"], ["Listas, laços, eventos e funções", "Unidade 2"], ["Mapas em SVG e cliques", "Unidade 3"], ["Animação, canvas e colisão", "Unidades 4, 5 e 9"], ["Arrastar e grades", "Unidades 7 e 8"], ["Dados de planilha e gráficos", "Unidade 10"], ["Jogo on-line", "Unidade 11"], ["Erros e ferramentas do navegador", "Unidade 6, lições 7 e 8"]] },
      { t: "conf", id: "conf-u12-v1", x: "A versão 1 da minha ferramenta funciona e está guardada no GitHub", xp: 30 },
      { t: "conf", id: "conf-u12-v2", x: "Acrescentei pelo menos mais uma função, em outra versão guardada", xp: 20 }
    ] },
  { id: "u12-l4", titulo: "Testar com pessoas", minutos: 50,
    resumo: { aluno: "Peça para pessoas usarem a ferramenta, observe sem explicar e melhore o que atrapalhou.", prof: "Teste de usabilidade simples: observação, registro de dificuldades, priorização de correções." },
    blocos: [
      { t: "passos", itens: [
        { h: "Chame duas ou três pessoas", x: "<p>De preferência, quem vai usar de verdade: colegas, professores, a família.</p>" },
        { h: "Observe sem explicar", x: "<p>Dê só o objetivo (\"descubra que ônibus vai para a Lagoa Azul\") e anote onde a pessoa trava.</p>" },
        { h: "Teste no celular e no computador", x: "<p>Os botões cabem? O texto dá para ler?</p>" },
        { h: "Corrija o mais importante", x: "<p>Escolha as duas ou três mudanças que mais ajudam e faça.</p>" }
      ] },
      { t: "conf", id: "conf-u12-teste", x: "Testei com pelo menos duas pessoas e corrigi o que mais atrapalhou", xp: 25 }
    ] },
  { id: "u12-l5", titulo: "Publicar e apresentar", minutos: 60,
    resumo: { aluno: "Publique no GitHub Pages, escreva o README e apresente o projeto.", prof: "Publicação, documentação (README com créditos e fontes) e apresentação oral." },
    blocos: [
      { t: "txt", x: { aluno: "<p>Publique a ferramenta no GitHub Pages e escreva um arquivo <b>README.md</b> com: o que é, para quem é, como usar, de onde vêm os dados e as fotos (com crédito) e quem fez. Depois apresente em até 5 minutos: o problema, a ferramenta funcionando, o que você aprendeu e o que faria na próxima versão.</p>", prof: "<p>Sugestão de critérios para a apresentação: o problema é real e está claro; a ferramenta funciona no celular e no computador; os dados têm fonte; houve teste com pessoas; o estudante explica o próprio código. Os melhores projetos podem ser enviados à equipe do Atlas Macacu (atlasmacacu@gmail.com) para entrar no site.</p>" } },
      { t: "nota", tipo: "curio", x: "<p>Ferramentas feitas por estudantes podem entrar no site do Atlas Macacu, com o nome de quem fez. Mande o link para atlasmacacu@gmail.com.</p>" },
      { t: "conf", id: "conf-u12-publicou", x: "Publiquei a ferramenta e escrevi o README com créditos e fontes", xp: 30 },
      { t: "conf", id: "conf-u12-apresentou", x: "Apresentei o projeto para a turma ou para a equipe do Atlas", xp: 30 }
    ] }
  ]
});
