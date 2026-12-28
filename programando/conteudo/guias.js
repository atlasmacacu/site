/* Guias do professor: aparecem só no modo Professor, no início de cada lição.
   O gabarito das perguntas e dos desafios é montado automaticamente a partir da própria lição. */
window.GUIAS = {

/* ============================ UNIDADE 0 ============================ */
"u0-l1": {
  resumo: "Primeiro contato com a ideia de programa. A lição funciona muito bem começando sem computador: a experiência de dar e seguir instruções ao pé da letra prepara tudo o que vem depois.",
  plano: [
    ["10 min", "Abertura sem computador", "Um voluntário é o \"robô\". A turma dita instruções para ele ir da porta até a mesa do professor. Ele obedece literalmente (se ninguém disser \"vire\", ele não vira)."],
    ["5 min", "Conversa", "Por que o robô errou? Quem errou: o robô ou quem escreveu as instruções? Introduza as palavras programa, instrução e algoritmo."],
    ["20 min", "Lontrilha no mapa", "Em duplas, resolvem as três fases. Peça que planejem a fase 2 no papel antes de clicar."],
    ["10 min", "Fechamento", "Compare os programas da fase 3: todos ficaram longos. Pergunte se existe um jeito de escrever menos e anuncie que isso se chama repetição."]
  ],
  preparo: "<ul><li>Fita crepe para marcar um caminho no chão, se quiser uma versão maior da atividade.</li><li>Uma folha quadriculada por dupla para planejar os caminhos.</li><li>Nenhuma instalação: a lição roda no navegador.</li></ul>",
  erros: [
    ["confunde Leste e Oeste", "Mostre a rosa dos ventos e peça que apontem com o braço antes de clicar. No mapa, o Norte fica para cima."],
    ["clica sem planejar e se perde", "Peça que escrevam o caminho no papel e contem as casas antes."],
    ["acha que o computador \"errou sozinho\"", "Leia junto a mensagem: ela diz o número da instrução. Peça que achem essa linha no programa."],
    ["desiste na fase 3", "Sugira dividir o caminho em pedaços: primeiro até o fim da primeira linha, depois a descida."]
  ],
  conversa: [
    "Que outras \"receitas\" usamos no dia a dia? (receitas de cozinha, regras de jogos, manuais, itinerários de ônibus)",
    "O que aconteceria se uma receita de bolo pulasse um passo?",
    "Na fase 3, várias instruções se repetiam. Como você diria isso em menos palavras para um colega?"
  ],
  conexoes: [
    ["Matemática", "Plano cartesiano e deslocamentos; contar casas e comparar caminhos (qual é o menor?)."],
    ["Geografia", "Pontos cardeais, orientação e leitura de mapas."],
    ["Língua Portuguesa", "Gênero textual instrucional: clareza, ordem e verbos no imperativo."],
    ["Educação Física", "Versão no pátio: um aluno guia o outro, de olhos vendados, só com instruções."],
    ["Ciências", "Procedimentos experimentais também são algoritmos: a ordem dos passos muda o resultado."]
  ],
  segmentos: [
    ["Anos iniciais", "Faça só a versão no chão e a fase 1. Use setas desenhadas em cartões, em vez de palavras."],
    ["Anos finais", "Todas as fases. Desafio extra: achar o caminho com menos instruções."],
    ["Ensino Médio e EJA", "Discuta a ideia de algoritmo em situações reais: rotas de aplicativos de mapa, filas de atendimento."],
    ["Formação de professores", "Use a atividade para discutir pensamento computacional e as competências de computação da BNCC."]
  ]
},

"u0-l2": {
  resumo: "Desfaz a ideia de que um site é algo misterioso: é uma pasta de arquivos de texto. Ver o código real do site do Atlas costuma causar impacto e curiosidade.",
  plano: [
    ["5 min", "Abertura", "Pergunte: onde fica um site? Anote as respostas no quadro (na nuvem, no Google, no celular...)."],
    ["15 min", "Leitura guiada", "Leia com a turma o caminho pasta, endereço e navegador. Compare com uma biblioteca: o livro fica na estante (servidor) e você pega uma cópia emprestada (navegador)."],
    ["15 min", "Ver o código", "No computador do professor, projetado, abra o site do Atlas e aperte Ctrl + U. Procure juntos a palavra Jogos."],
    ["5 min", "Fechamento", "Pergunta rápida da lição. Retome as respostas da abertura: quais estavam certas?"]
  ],
  preparo: "<ul><li>Um computador com projetor e internet para mostrar o Ctrl + U (não funciona no celular).</li><li>Abra antes o endereço atlasmacacu.github.io/site para garantir que carrega.</li></ul>",
  erros: [
    ["acha que o site fica \"dentro\" do celular", "Explique que o celular recebe uma cópia. Desligue o Wi-Fi e recarregue: a página não vem."],
    ["se assusta com o código-fonte", "Mostre só três linhas e leia em voz alta. Diga que em poucas aulas eles vão entender tudo aquilo."],
    ["confunde navegador com site de busca", "Navegador é o programa (Chrome); o Google é um site que se abre dentro dele."]
  ],
  conversa: [
    "Se o computador que guarda o site desligar, o que acontece com quem tenta abrir?",
    "Por que o Atlas deixa qualquer pessoa ler o seu código? Quais as vantagens de um projeto aberto?",
    "Quem você acha que paga para um site ficar no ar?"
  ],
  conexoes: [
    ["História", "A história da internet e da web: da troca de arquivos entre universidades aos sites de hoje."],
    ["Sociologia e Filosofia", "Conhecimento aberto e compartilhado; acesso desigual à internet (inclusão e exclusão digital)."],
    ["Língua Portuguesa", "Hipertexto: textos ligados por links, e como isso muda a leitura."],
    ["Física", "Como a informação viaja: cabos, ondas de rádio e fibra óptica."]
  ],
  segmentos: [
    ["Anos iniciais", "Use só a comparação com a biblioteca e mostre o Ctrl + U como uma \"curiosidade secreta\"."],
    ["Anos finais", "Lição completa. Peça que descubram o código de outro site que usam."],
    ["Ensino Médio e EJA", "Aprofunde: servidor, domínio, hospedagem gratuita e paga, privacidade dos dados."],
    ["Formação de professores", "Discuta o uso de projetos abertos como material didático em qualquer disciplina."]
  ]
},

"u0-l3": {
  resumo: "A distinção entre estrutura (HTML), aparência (CSS) e comportamento (JavaScript) organiza todo o resto do curso. A atividade de ligar e desligar camadas torna isso visível.",
  plano: [
    ["5 min", "Abertura", "Desenhe uma casa no quadro: paredes, pintura, interruptores. Pergunte o que acontece se tirar cada parte."],
    ["15 min", "Ligue e desligue", "Os alunos desmarcam CSS e depois JavaScript e descrevem o que mudou. Registre no quadro."],
    ["10 min", "Tabela das linguagens", "Leiam a tabela e relacionem com os arquivos dos jogos do Atlas."],
    ["10 min", "Perguntas rápidas", "Resolvam as duas perguntas. Crie outras oralmente: \"quero que o botão fique redondo\" é qual linguagem?"]
  ],
  preparo: "<p>Prepare uma lista de pedidos para a turma classificar (exemplos: mudar a cor, acrescentar um parágrafo, tocar um som ao acertar, aumentar a letra, contar pontos).</p>",
  erros: [
    ["acha que, sem CSS, o site \"quebrou\"", "Mostre que todo o conteúdo continua ali: só a aparência sumiu."],
    ["confunde CSS com JavaScript em mudanças visuais", "Pergunte: a mudança acontece sozinha, sempre, ou depende de uma ação do usuário? Se depende, envolve JavaScript."],
    ["pensa que HTML é \"programação\" de verdade", "Explique que HTML é uma linguagem de marcação: descreve, não decide. Quem decide é o JavaScript."]
  ],
  conversa: [
    "Um jornal impresso tem estrutura, aparência e comportamento? E um jornal na internet?",
    "Por que separar as três coisas em arquivos diferentes ajuda quem trabalha em equipe?"
  ],
  conexoes: [
    ["Arte", "Forma e conteúdo; identidade visual (as cores das partes do Atlas)."],
    ["Língua Portuguesa", "Estrutura de um texto (títulos, parágrafos) separada da sua diagramação."],
    ["Biologia", "Analogia com o corpo: esqueleto (estrutura), aparência e sistema nervoso (reações)."],
    ["Língua Inglesa", "HTML, CSS e JavaScript usam palavras em inglês: um bom pretexto para vocabulário."]
  ],
  segmentos: [
    ["Anos iniciais", "Use só a analogia da casa e a atividade de ligar e desligar."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Apresente os nomes completos das siglas e discuta acessibilidade: a estrutura em HTML é o que leitores de tela leem."],
    ["Formação de professores", "Relacione com a produção de materiais digitais: conteúdo bem estruturado é mais acessível e reaproveitável."]
  ]
},

"u0-l4": {
  resumo: "A primeira edição de código. O objetivo é perder o medo: mudar só o texto entre as etiquetas, ver o resultado na hora e vencer o primeiro desafio.",
  plano: [
    ["5 min", "Abertura", "Mostre no projetor como funciona a área de prática: código à esquerda, resultado à direita."],
    ["5 min", "Demonstração", "Mude uma palavra do cartão na frente da turma. Depois apague o sinal &gt; de uma etiqueta e mostre o que acontece."],
    ["25 min", "Prática em duplas", "Cada dupla escreve sobre um lugar que conhece. Quem terminar, acrescenta um segundo parágrafo."],
    ["5 min", "Fechamento", "Duas ou três duplas mostram o cartão. Comente o que funcionou."]
  ],
  preparo: "<p>Explique que o progresso fica salvo no navegador: em laboratório, cada dupla deve usar sempre o mesmo computador. Combine o uso de apelidos, não nomes completos.</p>",
  erros: [
    ["apaga sem querer um sinal &lt; ou &gt;", "Mostre o botão Voltar ao original. Depois, peça que comparem a linha com a original."],
    ["escreve fora das etiquetas", "Aponte onde a etiqueta abre e onde fecha; o texto vai no meio."],
    ["a frase tem menos de 6 palavras", "Leia a lista do desafio junto: o que ainda está com ✗?"]
  ],
  conversa: [
    "Que informação sobre o seu lugar uma pessoa de fora gostaria de saber?",
    "O que foi mais estranho na primeira vez que você mexeu em código?"
  ],
  conexoes: [
    ["Língua Portuguesa", "Escrita de um texto curto e informativo, com limite de palavras."],
    ["História", "O cartão pode trazer um fato histórico do lugar."],
    ["Ciências", "O cartão pode descrever um animal ou uma planta da região."],
    ["Língua Inglesa", "Escrevam o cartão em inglês."]
  ],
  segmentos: [
    ["Anos iniciais", "O professor digita o que a turma dita, no projetor."],
    ["Anos finais", "Lição completa, em duplas."],
    ["Ensino Médio e EJA", "Peça cartões com mais de um parágrafo e com fonte da informação."],
    ["Formação de professores", "Cada professor faz o cartão de um conteúdo da sua disciplina."]
  ]
},

"u0-l5": {
  resumo: "Uma das lições mais importantes do curso: tratar o erro como parte normal do trabalho e ensinar uma estratégia para encontrá-lo.",
  plano: [
    ["5 min", "Abertura", "Conte um erro seu (de qualquer tipo) e como descobriu a causa. Pergunte: o que fazemos quando algo não funciona?"],
    ["10 min", "O roteiro do detetive", "Leiam juntos os quatro passos e a tabela de mensagens."],
    ["20 min", "Detetive de código", "As duplas consertam os dois erros. Peça que anotem a mensagem de cada um e o que mudaram."],
    ["5 min", "Fechamento", "Compartilhem: qual erro foi mais difícil? Por quê?"]
  ],
  preparo: "<p>Faça você mesmo o desafio antes, para viver a experiência de ver o segundo erro aparecer só depois de consertar o primeiro.</p>",
  erros: [
    ["tenta consertar tudo de uma vez", "Lembre o passo 4: uma mudança por vez, e teste."],
    ["não lê a mensagem e muda linhas ao acaso", "Peça que leiam a mensagem em voz alta: qual arquivo, qual linha?"],
    ["acha que acabou quando o primeiro erro some", "Mostre que surgiu uma mensagem nova. É normal: erros escondem outros."],
    ["procura o erro só na linha indicada", "A aspa que falta pode ter sido aberta antes. Olhe a linha de cima também."]
  ],
  conversa: [
    "Onde mais na vida a gente procura a causa de um problema por partes? (mecânico, médico, eletricista)",
    "Por que é bom o computador avisar a linha do erro?"
  ],
  conexoes: [
    ["Matemática", "Conferir uma conta passo a passo para achar onde errou."],
    ["Ciências", "Método científico: hipótese, teste, observação, nova hipótese."],
    ["Língua Portuguesa", "Revisão de texto: pontuação e concordância também \"quebram\" uma frase."],
    ["Projeto de vida", "Lidar com o erro e a frustração; persistência."]
  ],
  segmentos: [
    ["Anos iniciais", "Faça o detetive no quadro, com o professor digitando o que a turma sugere."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Mostre o Console real (F12) e uma mensagem em inglês ao vivo."],
    ["Formação de professores", "Discuta como avaliar o processo (registro dos erros e soluções) e não só o resultado."]
  ]
},

/* ============================ UNIDADE 1 ============================ */
"u1-l1": {
  resumo: "Apresenta a estrutura completa de um documento HTML. A ideia de caixas dentro de caixas (aninhamento) será usada até o fim do curso.",
  plano: [
    ["5 min", "Abertura", "Mostre o Ctrl + U do site do Atlas e encontre as linhas do esqueleto: DOCTYPE, head, body."],
    ["10 min", "Leitura da tabela", "Uma parte por vez. Compare head e body com a capa e o miolo de um caderno."],
    ["20 min", "Prática", "Preencher o esqueleto vazio. Quem terminar acrescenta outros parágrafos."],
    ["5 min", "Fechamento", "Peça que olhem a aba do navegador do resultado: aparece o title?"]
  ],
  preparo: "<p>Leve caixas de tamanhos diferentes (ou desenhe no quadro) para mostrar o aninhamento: uma dentro da outra.</p>",
  erros: [
    ["escreve o h1 dentro do head", "Pergunte: o head aparece na tela? Onde fica o que aparece?"],
    ["fecha as etiquetas na ordem errada", "Use a indentação: a etiqueta mais para dentro fecha primeiro."],
    ["deixa o title vazio", "Olhe a aba do navegador: o title é o que aparece ali."]
  ],
  conversa: ["Que informações sobre um livro não estão nas páginas, mas na capa e na ficha catalográfica? (é o que vai no head)"],
  conexoes: [
    ["Língua Portuguesa", "Estrutura de documentos: cabeçalho, corpo e rodapé de uma carta ou ofício."],
    ["Biblioteconomia e Pesquisa", "Metadados: autor, título e data de uma obra."],
    ["Matemática", "Parênteses dentro de parênteses: a ordem de fechar importa, como nas etiquetas."]
  ],
  segmentos: [
    ["Anos iniciais", "Pule a tabela e trabalhe só com head (escondido) e body (visível)."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Explique o meta charset e por que acentos aparecem estranhos sem ele."],
    ["Formação de professores", "Relacione os metadados com a organização de materiais digitais da escola."]
  ]
},

"u1-l2": {
  resumo: "Hierarquia de títulos e ênfase. Vale reforçar que a estrutura do texto vem das etiquetas, não da aparência, e que isso tem efeito na acessibilidade.",
  plano: [
    ["5 min", "Abertura", "Mostre o sumário de um livro didático: título, capítulos, seções. É a mesma hierarquia de h1, h2 e h3."],
    ["10 min", "Exemplos", "Leiam o código de exemplo e comparem com o resultado."],
    ["20 min", "Prática", "Organizar o texto da Serra do Mar como um capítulo."],
    ["5 min", "Fechamento", "Mostre a curiosidade dos espaços: vários Enter no código não pulam linha na página."]
  ],
  preparo: "<p>Um livro didático de qualquer disciplina para mostrar a hierarquia de títulos.</p>",
  erros: [
    ["usa h1 em vários lugares para deixar a letra grande", "Explique que o tamanho se ajusta com CSS; o h1 diz o que é mais importante."],
    ["esquece de fechar o strong e o resto do texto fica em negrito", "Mostre onde o negrito começa a \"vazar\" e procurem a etiqueta sem fechamento."],
    ["coloca o strong fora do parágrafo", "Pode funcionar, mas o certo é dentro: o destaque é parte da frase."]
  ],
  conversa: ["Como uma pessoa cega \"pula\" de um capítulo para outro num site? (pelos títulos, com o leitor de tela)"],
  conexoes: [
    ["Língua Portuguesa", "Hierarquia textual, títulos e subtítulos, uso de destaque com sentido."],
    ["Qualquer disciplina", "Transformar um resumo da matéria em uma página com títulos e subtítulos."],
    ["Educação inclusiva", "Como leitores de tela usam os títulos para navegar."]
  ],
  segmentos: [
    ["Anos iniciais", "Use só h1, h2 e p."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Peça que estruturem um resumo de outra disciplina."],
    ["Formação de professores", "Discuta a estrutura de materiais digitais acessíveis para estudantes com deficiência visual."]
  ]
},

"u1-l3": {
  resumo: "Links e imagens introduzem os atributos e os caminhos de arquivo. O texto alternativo (alt) é uma boa porta para falar de acessibilidade e de autoria das imagens.",
  plano: [
    ["5 min", "Abertura", "Mostre o site do Atlas com um leitor de tela (no celular, ative o TalkBack ou o VoiceOver) lendo a foto de abertura."],
    ["10 min", "Atributos", "Leiam os exemplos de link e de imagem. Destaque os três tipos de link."],
    ["20 min", "Prática", "O cartão do macuco: imagem com alt e link."],
    ["5 min", "Fechamento", "Leiam em voz alta os alts escritos pelas duplas. Qual descreve melhor a imagem?"]
  ],
  preparo: "<p>Se possível, ative o leitor de tela de um celular antes da aula para a demonstração. Explique que toda imagem tem autor e que é preciso citar a fonte.</p>",
  erros: [
    ["esquece as aspas no src ou no href", "Compare letra por letra com o exemplo."],
    ["escreve só \"imagem\" no alt", "Pergunte: se você ouvisse só essa palavra, saberia o que tem na foto?"],
    ["o link não abre", "Confira se começa com https:// e se não há espaço no endereço."],
    ["a imagem não aparece", "O caminho precisa ser exatamente img/macuco.jpg, com a pasta."]
  ],
  conversa: [
    "Quem tirou as fotos que aparecem no Atlas? Por que é importante dizer?",
    "Como seria usar a internet sem enxergar?"
  ],
  conexoes: [
    ["Ciências e Biologia", "Descrever seres vivos com precisão, como num alt."],
    ["Arte", "Leitura de imagem: descrever cor, forma, composição; direitos autorais."],
    ["Língua Portuguesa", "Descrição objetiva; hipertexto."],
    ["Educação inclusiva", "Audiodescrição e acessibilidade digital."]
  ],
  segmentos: [
    ["Anos iniciais", "Trabalhe o alt oralmente: um aluno descreve a foto, a turma adivinha."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Discuta direitos autorais e licenças de uso de imagens."],
    ["Formação de professores", "Produza alts para as imagens dos seus próprios materiais."]
  ]
},

"u1-l4": {
  resumo: "Os elementos de seção dão forma ao site e preparam o CSS. O menu do site do Atlas serve de modelo real.",
  plano: [
    ["5 min", "Abertura", "Projete a página inicial do site do Atlas e peça que a turma divida a tela em partes (em cima, meio, embaixo)."],
    ["10 min", "Listas e partes", "Relacionem cada parte com a etiqueta correspondente na tabela."],
    ["20 min", "Prática", "Montar cabeçalho, menu, seção com lista e rodapé."],
    ["5 min", "Fechamento", "Peça que cliquem nos links do menu: eles levam às partes da página?"]
  ],
  preparo: "<p>Escolha dois ou três sites conhecidos pela turma e identifique antes o cabeçalho, o menu e o rodapé de cada um.</p>",
  erros: [
    ["coloca o nav fora do header", "Funciona, mas o desafio pede o menu dentro do cabeçalho, como no Atlas."],
    ["esquece o li e escreve o texto direto no ul", "Cada item da lista precisa de um li."],
    ["os links do menu não levam a lugar nenhum", "O href=\"#lugares\" procura um elemento com id=\"lugares\". Confira os nomes."]
  ],
  conversa: ["Por que quase todo site tem menu em cima e rodapé embaixo? Você já viu um diferente?"],
  conexoes: [
    ["Língua Portuguesa", "Gêneros com estrutura fixa: notícia, carta, relatório."],
    ["Matemática", "Listas ordenadas e não ordenadas; classificação."],
    ["Qualquer disciplina", "Montar a página de uma unidade do livro, com uma seção por tema."]
  ],
  segmentos: [
    ["Anos iniciais", "Monte só a lista e o título, com o professor digitando."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Acrescente o atributo id nas seções e explique a diferença entre id e class."],
    ["Formação de professores", "Planeje a estrutura de um site para a sua turma ou projeto."]
  ]
},

"u1-l5": {
  resumo: "Primeiro contato com CSS: a sintaxe das regras e os seletores. O ponto e vírgula esquecido é o erro número um.",
  plano: [
    ["5 min", "Abertura", "Mostre a mesma página com e sem CSS (lição 3 da Unidade 0)."],
    ["15 min", "Regras e seletores", "Leia a anatomia de uma regra. Pratique oralmente: \"todos os parágrafos azuis\" vira qual regra?"],
    ["20 min", "Prática", "Pintar a página com as cores do Atlas."],
    ["5 min", "Fechamento", "Comparem as escolhas de cor das duplas."]
  ],
  preparo: "<p>Abra um seletor de cores (pesquise \"seletor de cores\" no Google) para mostrar como obter códigos hexadecimais.</p>",
  erros: [
    ["esquece o ponto antes da classe", "<code>tema</code> procura uma etiqueta chamada tema, que não existe. Com ponto, procura a classe."],
    ["esquece o ponto e vírgula", "A linha seguinte é ignorada. Peça que confiram o fim de cada linha."],
    ["esquece de fechar a chave", "Todas as regras depois dela param de funcionar. Contem as chaves."],
    ["escreve a cor sem o #", "O código hexadecimal sempre começa com #."]
  ],
  conversa: ["Por que o Atlas usa uma cor para cada parte do livro? Como isso ajuda o leitor?"],
  conexoes: [
    ["Arte", "Teoria das cores, contraste, paletas, tipografia."],
    ["Matemática", "Sistema hexadecimal: base 16, com letras de A a F."],
    ["Física", "Cores por luz (RGB) e por pigmento: por que a tela usa vermelho, verde e azul."],
    ["Educação inclusiva", "Contraste suficiente entre texto e fundo para quem tem baixa visão."]
  ],
  segmentos: [
    ["Anos iniciais", "Use nomes de cores em inglês (red, blue) em vez de códigos."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Explore o hexadecimal com a Matemática e teste contraste com ferramentas on-line."],
    ["Formação de professores", "Crie uma paleta de cores para os materiais da sua disciplina."]
  ]
},

"u1-l6": {
  resumo: "O modelo de caixa explica quase todas as dúvidas de espaçamento. Os cartões da página inicial do Atlas servem de modelo.",
  plano: [
    ["5 min", "Abertura", "Use um porta-retrato ou uma caixa com embalagem: o conteúdo, o espaço até a moldura, a moldura e o espaço até a parede."],
    ["10 min", "O modelo", "Leiam o desenho das quatro camadas e a regra dos atalhos do Atlas."],
    ["20 min", "Prática", "Transformar os atalhos em cartões."],
    ["5 min", "Fechamento", "No navegador, F12 mostra o modelo de caixa de qualquer elemento: demonstre."]
  ],
  preparo: "<p>Um objeto com moldura (porta-retrato, quadro) para a analogia.</p>",
  erros: [
    ["confunde padding e margin", "Padding é dentro da borda (o recheio); margin é fora (o espaço até o vizinho)."],
    ["a borda não aparece", "A borda precisa de três coisas: grossura, tipo (solid) e cor."],
    ["usa width em vez de max-width", "Funciona, mas max-width deixa a caixa diminuir no celular."]
  ],
  conversa: ["Onde mais usamos margens e espaçamento? (caderno, cartaz, slides)"],
  conexoes: [
    ["Matemática", "Medidas, perímetro e área de retângulos; unidades (pixel)."],
    ["Arte", "Composição, espaço em branco e equilíbrio visual."],
    ["Língua Portuguesa", "Diagramação de textos e margens em trabalhos escritos."]
  ],
  segmentos: [
    ["Anos iniciais", "Faça só a borda e o padding."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Calcule a largura total de uma caixa: conteúdo + padding + borda."],
    ["Formação de professores", "Aplique o modelo para melhorar a legibilidade dos seus materiais."]
  ]
},

"u1-l7": {
  resumo: "Flexbox e grid organizam a página. É a lição em que o site começa a parecer \"de verdade\". O site do Atlas usa os dois.",
  plano: [
    ["5 min", "Abertura", "Mostre a página Jogos do site do Atlas no computador e no celular: o que mudou?"],
    ["15 min", "Flex e grid", "Leiam os exemplos. Teste ao vivo os valores de justify-content."],
    ["20 min", "Prática", "Menu em linha e cartões em colunas."],
    ["5 min", "Fechamento", "Reduzam a janela do navegador e vejam a grade se reorganizar."]
  ],
  preparo: "<p>Abra o site do Atlas num celular para comparar com o computador.</p>",
  erros: [
    ["aplica display: flex nos links, e não no nav", "O flex vai no elemento de fora (o pai), para organizar os de dentro (os filhos)."],
    ["a grade fica com uma coluna só", "Confira a escrita de repeat(auto-fill, minmax(150px, 1fr)): parênteses e vírgulas."],
    ["não vê o efeito do gap", "O gap só funciona junto com display flex ou grid."]
  ],
  conversa: ["Por que a mesma página precisa ficar diferente no celular e no computador?"],
  conexoes: [
    ["Matemática", "Divisão do espaço em frações (1fr); proporção."],
    ["Arte e Design", "Grades de diagramação em jornais e revistas."],
    ["Geografia e Sociologia", "Quem acessa a internet pelo celular? Dados sobre acesso digital no Brasil."]
  ],
  segmentos: [
    ["Anos iniciais", "Mostre apenas o efeito, sem pedir que escrevam o código."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Explore outras propriedades: flex-direction, align-items, grid-template-areas."],
    ["Formação de professores", "Discuta a importância de materiais que funcionem bem no celular dos estudantes."]
  ]
},

"u1-l8": {
  resumo: "Variáveis de CSS e consultas de mídia: organização do código e adaptação para celular. É também a primeira vez que a ideia de variável aparece; ela volta na Unidade 2.",
  plano: [
    ["5 min", "Abertura", "Pergunte: se o Atlas decidisse trocar o laranja, quantas linhas teria que mudar?"],
    ["15 min", "Variáveis e @media", "Leiam o trecho real do site.css e o exemplo de @media."],
    ["20 min", "Prática", "Reorganizar o CSS com variáveis e acrescentar o @media."],
    ["5 min", "Fechamento", "Mude a variável para verde e mostre tudo mudar de uma vez."]
  ],
  preparo: "<p>Abra as ferramentas do desenvolvedor (F12) e localize o ícone de celular, para simular telas pequenas na demonstração.</p>",
  erros: [
    ["esquece os dois tracinhos", "O nome da variável sempre começa com --."],
    ["escreve var(principal)", "Dentro do var, o nome também leva os tracinhos: var(--principal)."],
    ["o @media não tem efeito", "Reduza a janela para menos de 600 pixels, ou use o simulador de celular (F12)."]
  ],
  conversa: ["Em que outras situações vale dar nome a uma coisa que se repete muito? (fórmulas, abreviações, siglas)"],
  conexoes: [
    ["Matemática", "Variáveis em expressões algébricas: trocar o valor de x muda todo o resultado."],
    ["Língua Portuguesa", "Siglas e abreviações definidas uma vez no texto."],
    ["Qualquer disciplina", "Uma paleta de cores por unidade do conteúdo, como no Atlas."]
  ],
  segmentos: [
    ["Anos iniciais", "Pule esta lição ou só demonstre a troca de cor."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Ligue com variáveis na Matemática e na programação."],
    ["Formação de professores", "Use variáveis para padronizar a identidade visual de materiais da escola."]
  ]
},

"u1-l9": {
  resumo: "Projeto integrador da unidade. Pode ser feito em mais de uma aula e adaptado a qualquer disciplina: a página pode ser sobre uma localidade, um bioma, um período histórico, um autor, uma obra, um experimento.",
  plano: [
    ["50 min", "Aula 1: pesquisa e rascunho", "Escolha do tema, pesquisa nas fontes indicadas e rascunho no papel: o que vai em cada seção."],
    ["50 min", "Aula 2: construção", "Escrever o HTML e o CSS, verificando a lista com frequência."],
    ["30 min", "Aula 3: revisão e apresentação", "Troca entre duplas: cada uma lê a página da outra e sugere uma melhoria. Apresentação rápida."]
  ],
  preparo: "<ul><li>Defina o tema e as fontes de pesquisa conforme a sua disciplina.</li><li>Prepare um modelo de rascunho em papel com espaço para cada seção.</li><li>Combine critérios de avaliação: correção do conteúdo, fontes, clareza do texto e a lista automática.</li></ul>",
  erros: [
    ["copia textos inteiros da internet", "Peça que escrevam com as próprias palavras e indiquem a fonte no rodapé."],
    ["os links do menu não funcionam", "Os ids das seções precisam ser iguais aos href, sem o #."],
    ["a imagem não aparece", "Use uma das imagens disponíveis com o caminho img/... ou confira o nome."],
    ["fica preso num item da lista", "Mostre a coluna Lição da tabela: volte à lição correspondente."]
  ],
  conversa: ["O que torna uma página informativa confiável? (fonte, autoria, data, clareza)"],
  conexoes: [
    ["Qualquer disciplina", "O tema da página pode ser um conteúdo da sua matéria."],
    ["Língua Portuguesa", "Produção de texto expositivo e citação de fontes."],
    ["História e Geografia", "Pesquisa sobre o lugar onde os estudantes vivem."],
    ["Arte", "Escolha da paleta e da composição visual."]
  ],
  segmentos: [
    ["Anos iniciais", "Página coletiva da turma, construída pelo professor com as ideias de todos."],
    ["Anos finais", "Projeto em duplas, com tema orientado pelo professor."],
    ["Ensino Médio e EJA", "Projeto individual ou em dupla, com tema livre dentro da disciplina e mais seções."],
    ["Formação de professores", "Cada professor cria a página de uma unidade da sua disciplina para usar com a turma."]
  ]
},

"u1-l10": {
  resumo: "A publicação mostra aos estudantes que o que produziram pode ser visto por qualquer pessoa. Exige cuidado com idade mínima (13 anos no GitHub) e privacidade.",
  plano: [
    ["10 min", "Abertura", "Mostre que o site do Atlas foi publicado exatamente assim. Leia o aviso de privacidade com a turma."],
    ["30 min", "Passo a passo", "Siga os passos com a turma, projetando a sua tela. Espere todos concluírem cada passo antes do próximo."],
    ["10 min", "Celebração", "Abram os links dos colegas no celular."]
  ],
  preparo: "<ul><li>Teste o processo antes, com uma conta sua.</li><li>Para menores de 13 anos, crie uma conta da escola ou do projeto e publique as páginas como pastas dela.</li><li>Verifique se o laboratório permite acessar o github.com.</li><li>Peça que não usem nome completo no usuário e não publiquem dados pessoais.</li></ul>",
  erros: [
    ["aparece erro 404", "Espere alguns minutos e confira se o arquivo se chama exatamente index.html."],
    ["a página aparece sem cores", "O nome no link do CSS precisa ser igual ao nome do arquivo, inclusive maiúsculas."],
    ["não acha o botão Pages", "Fica em Settings, no menu da esquerda, mais para baixo."],
    ["não recebe o e-mail de confirmação do GitHub", "Confira a caixa de spam; alguns e-mails escolares bloqueiam."]
  ],
  conversa: [
    "Agora qualquer pessoa pode ver a sua página. O que você pode e o que não deve publicar?",
    "Como você confere se uma informação de um site é confiável?"
  ],
  conexoes: [
    ["Sociologia e Filosofia", "Autoria, privacidade, pegada digital e LGPD."],
    ["Língua Portuguesa", "Escrita para um público real: revisão antes de publicar."],
    ["Qualquer disciplina", "Publicar um material produzido pela turma para a comunidade escolar."]
  ],
  segmentos: [
    ["Anos iniciais", "O professor publica a página coletiva na conta da escola e mostra o link para as famílias."],
    ["Anos finais", "Publicação na conta da escola (menores de 13) ou com acompanhamento."],
    ["Ensino Médio e EJA", "Cada estudante cria a própria conta e publica."],
    ["Formação de professores", "Cada professor publica um site da sua disciplina."]
  ]
},

/* ============================ UNIDADE 2 ============================ */
"u2-l1": {
  resumo: "Começa a programação propriamente dita. Variáveis e concatenação parecem simples, mas o espaço dentro das aspas e a diferença entre texto e número merecem atenção.",
  plano: [
    ["5 min", "Abertura", "Jogue o Palavras do Atlas com a turma e pergunte: o que o jogo precisa lembrar enquanto a gente joga?"],
    ["10 min", "Variáveis", "Use caixas de verdade com etiquetas (secreta, tentativas, linha) e papéis dentro."],
    ["20 min", "Prática", "Criar variáveis e escrever frases."],
    ["5 min", "Fechamento", "Pergunta rápida: o que é const e o que é let?"]
  ],
  preparo: "<p>Duas ou três caixas de sapato com etiquetas para a analogia. Abra o Palavras do Atlas no projetor.</p>",
  erros: [
    ["as palavras ficam grudadas (Você tem6tentativas)", "O espaço precisa estar dentro das aspas: \"Você tem \" + ..."],
    ["coloca o número entre aspas", "Funciona na frase, mas deixa de ser número. Mostre que \"6\" + 1 dá 61."],
    ["usa o nome da variável entre aspas", "\"tentativas\" com aspas é a palavra; sem aspas é o valor guardado."],
    ["escreve a variável com outra grafia", "Tentativas e tentativas são nomes diferentes para o computador."]
  ],
  conversa: ["Que informações um jogo de celular que você conhece precisa guardar?"],
  conexoes: [
    ["Matemática", "Variáveis e incógnitas; tipos de números."],
    ["Língua Portuguesa", "Concatenação como formação de frases; pontuação e espaços."],
    ["Física e Química", "Grandezas com nome e valor (massa = 10, temperatura = 25)."]
  ],
  segmentos: [
    ["Anos iniciais", "Use só a atividade das caixas, sem computador."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Apresente os tipos (string, number, boolean) e o typeof no Console."],
    ["Formação de professores", "Relacione a ideia de variável com outras áreas do conhecimento."]
  ]
},

"u2-l2": {
  resumo: "Listas e índice a partir de zero. O sorteio com Math.random costuma empolgar e serve para conversar sobre probabilidade.",
  plano: [
    ["5 min", "Abertura", "Escreva 5 palavras numeradas no quadro, começando do 0. Pergunte: qual é a número 2?"],
    ["15 min", "Listas e sorteio", "Leiam os exemplos. Simule o Math.random com um dado ou sorteio de papéis."],
    ["20 min", "Prática", "Montar o banco de palavras."],
    ["5 min", "Fechamento", "Recarreguem várias vezes: a palavra sorteada muda?"]
  ],
  preparo: "<p>Papéis numerados de 0 a 4 numa caixa para a analogia do sorteio.</p>",
  erros: [
    ["acha que a primeira posição é 1", "Peça que escrevam as posições embaixo de cada palavra, começando do 0."],
    ["esquece as vírgulas entre as palavras", "Leia a mensagem de erro: Unexpected string quer dizer que falta vírgula."],
    ["usa PALAVRAS[5] para a última", "A última é PALAVRAS[PALAVRAS.length - 1]. Conte as posições."],
    ["palavras com acento ou minúsculas", "O desafio pede maiúsculas sem acento; o jogo final compara letra por letra."]
  ],
  conversa: ["Se há 5 palavras, qual a chance de sair cada uma? E se uma aparecer duas vezes na lista?"],
  conexoes: [
    ["Matemática", "Probabilidade, sorteios, números aleatórios; arredondamento (Math.floor)."],
    ["Língua Portuguesa e Inglesa", "Listas de vocabulário de um tema."],
    ["Qualquer disciplina", "Banco de termos da sua matéria para o jogo."]
  ],
  segmentos: [
    ["Anos iniciais", "Sorteio com papéis e lista no quadro, sem código."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Discuta números pseudoaleatórios: o computador não sorteia \"de verdade\"."],
    ["Formação de professores", "Monte o banco de termos de uma unidade da sua disciplina."]
  ]
},

"u2-l3": {
  resumo: "O laço for resolve o problema da repetição que apareceu na Lontrilha. É uma boa oportunidade de retomar a Unidade 0.",
  plano: [
    ["5 min", "Abertura", "Mostre de novo a fase 3 da Lontrilha: 34 instruções. Pergunte se dá para escrever menos."],
    ["15 min", "O laço", "Leia o for como uma frase. Faça a turma \"executar\" um for: contem juntos de 0 a 4."],
    ["20 min", "Prática", "Montar as 30 casinhas do tabuleiro."],
    ["5 min", "Fechamento", "Mudem TENTATIVAS para 8 e vejam o tabuleiro crescer."]
  ],
  preparo: "<p>Prepare no quadro uma tabela com as colunas i, condição e o que acontece, para executar o laço à mão.</p>",
  erros: [
    ["o laço nunca termina (página trava)", "Confira o i++ e a condição. Se travar, feche a aba e abra de novo."],
    ["cria só um quadrado", "O createElement precisa estar dentro do laço, entre as chaves."],
    ["escreve 30 em vez da conta", "Funciona, mas se mudar o número de tentativas, o tabuleiro fica errado. Use as variáveis."],
    ["esquece o appendChild", "O quadrado é criado, mas não é colocado na página."]
  ],
  conversa: ["Que tarefas repetitivas da vida real você gostaria que fossem automáticas?"],
  conexoes: [
    ["Matemática", "Multiplicação como soma repetida; sequências e contagem."],
    ["Música", "Repetições e refrões: \"repita 4 vezes\" numa partitura."],
    ["Educação Física", "Séries de exercícios: um laço com contador."],
    ["Arte", "Padrões e mosaicos feitos de repetição."]
  ],
  segmentos: [
    ["Anos iniciais", "Atividade de padrões com repetição (desenhar ou montar), sem código."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Introduza o laço dentro de laço (linhas e colunas), como faz o jogo do Atlas."],
    ["Formação de professores", "Discuta o conceito de abstração: escrever uma vez, repetir muitas."]
  ]
},

"u2-l4": {
  resumo: "Eventos e condicionais tornam o programa interativo. O if/else é o primeiro momento em que o programa toma decisões.",
  plano: [
    ["5 min", "Abertura", "Jogo do \"se... então\": se eu levantar a mão direita, vocês batem palma; senão, ficam quietos."],
    ["15 min", "Eventos e if", "Leiam a tabela do código pedaço por pedaço."],
    ["20 min", "Prática", "Ler o palpite e responder."],
    ["5 min", "Fechamento", "Pergunta sobre = e ===."]
  ],
  preparo: "<p>Prepare três ou quatro regras do tipo \"se... então... senão\" para o jogo de abertura.</p>",
  erros: [
    ["a página pisca e a mensagem some", "Faltou evento.preventDefault(): o formulário recarrega a página."],
    ["usa = para comparar", "Um = guarda; três === comparam."],
    ["o else não tem chaves", "Funciona com uma linha, mas use sempre as chaves para evitar confusão."],
    ["a mensagem não aparece", "Confira o id: querySelector(\"#mensagem\") precisa do # e do nome igual ao do HTML."]
  ],
  conversa: ["Que decisões do tipo se/senão você toma todo dia? (se chover, levo guarda-chuva)"],
  conexoes: [
    ["Matemática", "Lógica: condições, verdadeiro e falso; desigualdades."],
    ["Filosofia", "Proposições lógicas e condicionais."],
    ["Língua Portuguesa", "Orações condicionais e conjunções (se, caso, senão)."],
    ["Ciências", "Fluxogramas de decisão em classificação de seres vivos."]
  ],
  segmentos: [
    ["Anos iniciais", "Jogo do se/senão com o corpo e fluxograma desenhado."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Apresente && (e), || (ou) e else if."],
    ["Formação de professores", "Use fluxogramas de decisão para planejar atividades interativas."]
  ]
},

"u2-l5": {
  resumo: "A lição mais desafiadora da unidade. A função avaliar exige pensar em casos-limite (letras repetidas). Vale muito fazer a versão em papel antes.",
  plano: [
    ["10 min", "Abertura no papel", "Com cartões de letras, faça a turma avaliar CACAUS contra MACACU sem computador. Surge a dúvida: qual C fica amarelo?"],
    ["10 min", "As duas olhadas", "Apresente o algoritmo com o diagrama da lição."],
    ["25 min", "Prática", "Escrever a 2ª olhada. Os casos de teste no resultado mostram na hora se está certo."],
    ["5 min", "Fechamento", "Peça que expliquem com as próprias palavras por que são duas olhadas."]
  ],
  preparo: "<p>Cartões com as letras de MACACU e CACAUS (ou escreva no quadro) e lápis de cor verde e amarelo.</p>",
  erros: [
    ["pinta de amarelo letras que já foram usadas", "Faltou tirar a letra das sobras com splice."],
    ["avalia de novo as letras verdes", "A condição precisa ter cores[i] === \"errado\" &&."],
    ["escreve o 2º laço fora da função", "Ele precisa estar antes do return, dentro da função."],
    ["fica perdido no código", "Volte ao papel: execute à mão, letra por letra."]
  ],
  conversa: ["Por que é importante testar um programa com casos difíceis, e não só com os fáceis?"],
  conexoes: [
    ["Matemática", "Algoritmos de comparação; contagem e conjuntos."],
    ["Língua Portuguesa", "Anagramas e ortografia; jogos de palavras."],
    ["Química", "Contagem de átomos ao balancear equações: cada átomo só pode ser usado uma vez."]
  ],
  segmentos: [
    ["Anos iniciais", "Só a atividade com cartões, sem código."],
    ["Anos finais", "Faça a 1ª olhada juntos e a 2ª em duplas, com bastante apoio."],
    ["Ensino Médio e EJA", "Lição completa. Desafio extra: reescrever com um objeto de contagem, como o jogo do Atlas."],
    ["Formação de professores", "Discuta a decomposição de problemas complexos em etapas."]
  ]
},

"u2-l6": {
  resumo: "Integração das partes. O cálculo da posição no tabuleiro (linha × tamanho + coluna) é o conceito novo e merece uma simulação no quadro.",
  plano: [
    ["10 min", "Abertura no quadro", "Desenhe o tabuleiro com as casas numeradas de 0 a 29. Pergunte em qual casa vai a 3ª letra do 2º palpite."],
    ["30 min", "Prática", "Completar o miolo do jogo."],
    ["10 min", "Jogar", "Quem terminou joga sem olhar a palavra; quem não terminou recebe ajuda dos colegas."]
  ],
  preparo: "<p>Tabuleiro desenhado no quadro com as casas numeradas.</p>",
  erros: [
    ["todas as letras vão para a primeira linha", "Faltou somar 1 na variável linha depois de pintar."],
    ["a linha fica com letras mas sem cor", "Faltou classList.add(cores[i])."],
    ["o jogo continua depois de acertar", "Faltou chamar terminar(), que muda acabou para verdadeiro."],
    ["erro de quadrado indefinido", "O cálculo da posição passou do tamanho: confira linha * secreta.length + i."]
  ],
  conversa: ["Onde mais usamos uma posição calculada por linha e coluna? (cinema, planilha, tabuleiro de xadrez, mapa com quadrículas)"],
  conexoes: [
    ["Matemática", "Matrizes, coordenadas e a fórmula linha × colunas + coluna."],
    ["Geografia", "Localização por quadrículas em mapas e guias."],
    ["Informática / Letramento digital", "Endereços de células em planilhas (A1, B3)."]
  ],
  segmentos: [
    ["Anos iniciais", "Jogue o jogo pronto e numere as casas no quadro."],
    ["Anos finais", "Lição completa com apoio; use a solução como estudo de exemplo para quem travar."],
    ["Ensino Médio e EJA", "Lição completa e desafio: mostrar quantas tentativas faltam."],
    ["Formação de professores", "Use o jogo pronto com conteúdos da sua disciplina."]
  ]
},

"u2-l7": {
  resumo: "Datas e o operador resto. A conta da palavra do dia é uma ótima ponte com a Matemática (divisão com resto, ciclos).",
  plano: [
    ["10 min", "Abertura", "Pergunte: hoje é que dia da semana? E daqui a 10 dias? Como você fez a conta? (resto da divisão por 7)"],
    ["10 min", "Datas e resto", "Leiam os exemplos e a tabela de dias."],
    ["20 min", "Prática", "Escrever a função palavraDoDia."],
    ["5 min", "Fechamento", "Pergunta rápida sobre o resto."]
  ],
  preparo: "<p>Um calendário do mês para a atividade de abertura.</p>",
  erros: [
    ["usa new Date(2026, 12, 1) para dezembro", "Os meses começam em 0: dezembro é 11."],
    ["a conta dá número quebrado", "Faltou Math.floor para cortar a parte decimal."],
    ["esquece o return", "Sem return, a função não devolve nada e aparece undefined."],
    ["no dia 6 aparece undefined", "Faltou o resto da divisão (%): a posição 5 não existe."]
  ],
  conversa: ["Que coisas do dia a dia funcionam em ciclo? (dias da semana, estações, rodízio de carros, escala de trabalho)"],
  conexoes: [
    ["Matemática", "Divisão com resto, aritmética modular, ciclos."],
    ["Geografia e Ciências", "Fusos horários, rotação da Terra, calendários."],
    ["História", "Calendários de diferentes povos e a contagem do tempo."],
    ["Física", "Unidades de tempo e conversão de milissegundos em dias."]
  ],
  segmentos: [
    ["Anos iniciais", "Atividade do calendário com dias da semana."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Explore o fuso horário: por que o jogo do Atlas usa o horário de Brasília?"],
    ["Formação de professores", "Discuta como sistemas escolares calculam datas (frequência, calendários letivos)."]
  ]
},

"u2-l8": {
  resumo: "Objetos fecham o jogo: cada palavra vira uma ficha com conteúdo. É o momento de mostrar que o jogo serve a qualquer conteúdo, de qualquer disciplina.",
  plano: [
    ["5 min", "Abertura", "Mostre uma ficha de biblioteca ou uma ficha cadastral: campos com nome e valor."],
    ["10 min", "Objetos", "Leiam o exemplo de objeto e comparem com as fichas do jogo."],
    ["25 min", "Prática", "Mostrar o cartão no fim da partida."],
    ["5 min", "Fechamento", "Joguem a versão completa e comemorem: o jogo está pronto!"]
  ],
  preparo: "<p>Um exemplo de ficha impressa (catálogo de biblioteca, ficha de inscrição) para a analogia.</p>",
  erros: [
    ["escreve ficha.Palavra com P maiúsculo", "O nome do campo precisa ser igual ao da ficha, letra por letra."],
    ["o cartão não aparece", "Faltou cartao.hidden = false."],
    ["a imagem não aparece em fichas sem imagem", "Correto: quando imagem é null, o if pula essa parte."],
    ["usa innerHTML com o texto da ficha", "Funciona, mas textContent é mais seguro. Veja o quadro de atenção."]
  ],
  conversa: ["Que outros conteúdos caberiam em fichas assim? (fórmulas, verbos, personagens, elementos químicos)"],
  conexoes: [
    ["Qualquer disciplina", "Fichas de conteúdo: palavra-chave, tema, página do livro e explicação."],
    ["Língua Inglesa", "Palavra em inglês e cartão com a tradução e um exemplo de uso."],
    ["Ciências", "Fichas de seres vivos ou elementos químicos."],
    ["Banco de dados", "Registros e campos, a base de qualquer cadastro."]
  ],
  segmentos: [
    ["Anos iniciais", "As crianças escrevem as fichas no papel e o professor coloca no jogo."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Acrescente campos novos (dica, curiosidade) e mostre-os no cartão."],
    ["Formação de professores", "Crie as fichas de uma unidade da sua disciplina."]
  ]
},

"u2-l9": {
  resumo: "Projeto final da unidade: cada estudante ou dupla cria o seu jogo de palavras. Funciona com conteúdo de qualquer disciplina e pode ser publicado com o passo a passo da Unidade 1.",
  plano: [
    ["50 min", "Aula 1: tema e fichas", "Escolha do tema e escrita das fichas no papel: palavra, tema, página do livro e cartão de até duas frases."],
    ["50 min", "Aula 2: construção", "Passar as fichas para o código, personalizar nome e cores e verificar a lista."],
    ["40 min", "Aula 3: publicação e troca", "Publicar e jogar os jogos dos colegas."]
  ],
  preparo: "<ul><li>Defina o tema conforme a disciplina (vocabulário, conceitos, personagens, lugares).</li><li>Indique o livro ou as fontes para o campo página.</li><li>Prepare a conta da escola no GitHub para quem tiver menos de 13 anos.</li></ul>",
  erros: [
    ["palavras com acento ou espaço", "O desafio pede só letras sem acento. Desafio extra: retirar acentos com normalize, como faz o jogo do Atlas."],
    ["fichas sem vírgula entre elas", "Leia a mensagem de erro; a linha indicada é a ficha seguinte."],
    ["palavras de tamanhos diferentes desalinham o tabuleiro", "Faça o desafio extra da dica (gridTemplateColumns)."],
    ["cartões copiados sem fonte", "Peça a página do livro ou a fonte em cada ficha."]
  ],
  conversa: ["Que jogo você faria para ensinar a sua matéria preferida? Quem jogaria?"],
  conexoes: [
    ["Língua Portuguesa", "Ortografia, vocabulário, figuras de linguagem."],
    ["Língua Inglesa e Espanhola", "Vocabulário com tradução e exemplo."],
    ["Ciências, Biologia, Química, Física", "Termos técnicos e conceitos."],
    ["História e Geografia", "Personagens, lugares, períodos e conceitos."],
    ["Matemática", "Nomes de figuras, operações e conceitos."],
    ["Arte", "Artistas, movimentos e técnicas."]
  ],
  segmentos: [
    ["Anos iniciais", "Um jogo da turma inteira, com palavras do vocabulário do ano, montado pelo professor."],
    ["Anos finais", "Jogo em duplas, com tema escolhido pelo professor."],
    ["Ensino Médio e EJA", "Jogo individual, com tema livre dentro de uma disciplina, publicado."],
    ["Formação de professores", "Cada professor cria um jogo da sua disciplina para usar como revisão com as turmas."]
  ]
},

/* ============================ UNIDADE 3 ============================ */
"u3-l1": {
  resumo: "Apresenta o desenho vetorial. A grande surpresa para a turma é que o mapa do jogo é feito de números. O y crescendo para baixo costuma confundir e merece uma atividade no papel.",
  plano: [
    ["5 min", "Abertura", "Projete o Onde fica? e dê bastante zoom. Compare com uma foto ampliada (que fica quadriculada). Pergunte por que o mapa continua nítido."],
    ["10 min", "Coordenadas no papel", "Em papel quadriculado, cada dupla marca a origem no canto de cima, à esquerda, e desenha um retângulo e um círculo a partir de números ditados pelo professor."],
    ["20 min", "Prática", "Meu primeiro mapa. Quem terminar experimenta mudar o viewBox para dar zoom."],
    ["5 min", "Fechamento", "Pergunta rápida sobre o y. Relacione o viewBox com os botões + e − do jogo."]
  ],
  preparo: "<ul><li>Folhas quadriculadas (uma por dupla).</li><li>Abra o Onde fica? no projetor antes da aula.</li></ul>",
  erros: [
    ["desenha fora da janela e a forma some", "Peça que confira se x fica entre 0 e 400 e y entre 0 e 300."],
    ["a linha não aparece", "Linhas não têm \"dentro\": precisam de stroke (a cor do contorno)."],
    ["esquece de fechar a etiqueta com />", "Mostre o exemplo: as formas do SVG terminam com /&gt;."],
    ["coloca o y pensando na Matemática", "Volte ao papel quadriculado: o y conta as linhas de cima para baixo."]
  ],
  conversa: [
    "Que outras imagens do dia a dia são feitas de formas e números? (logotipos, ícones, fontes de letras)",
    "Por que um mapa da internet precisa funcionar bem com zoom?"
  ],
  conexoes: [
    ["Matemática", "Plano cartesiano, pares ordenados, figuras planas (raio, largura, altura) e escala."],
    ["Geografia", "Escala cartográfica e zoom; diferença entre mapa vetorial e imagem de satélite."],
    ["Arte", "Desenho geométrico, composição com formas simples, cor de preenchimento e de contorno."],
    ["Física", "Ampliação de imagens: por que uma foto perde nitidez e um desenho vetorial não."]
  ],
  segmentos: [
    ["Anos iniciais", "Só a atividade no papel quadriculado, com o professor fazendo o SVG no projetor."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Compare com o plano cartesiano e discuta a inversão do eixo y. Mostre o atributo transform."],
    ["Formação de professores", "Discuta o uso de SVG para produzir mapas e esquemas simples para as aulas."]
  ]
},

"u3-l2": {
  resumo: "O path permite qualquer forma. A atividade de \"ligar os pontos\" e a exigência de as duas localidades dividirem um limite levam à ideia de vizinhança, que é central na leitura de mapas.",
  plano: [
    ["10 min", "Ligue os pontos", "No quadro, a turma dita M, L e Z com coordenadas e o professor desenha. Depois, uma dupla dita para a outra desenhar no papel sem mostrar."],
    ["5 min", "O path de verdade", "Mostre o trecho da Agrobrasil e conte quantos pontos uma localidade real tem."],
    ["25 min", "Prática", "Duas localidades vizinhas."],
    ["5 min", "Fechamento", "Conversa: o que significa dividir um limite? Quais localidades fazem limite com a sua?"]
  ],
  preparo: "<p>Papel quadriculado. Se possível, o mapa de localidades do Atlas impresso ou projetado.</p>",
  erros: [
    ["esquece o Z e a forma fica aberta", "Peça que compare com o exemplo: a última letra é o Z."],
    ["os pontos ficam fora de ordem e a forma \"cruza\"", "Peça que desenhe no papel primeiro, numerando os pontos em volta da forma."],
    ["a cor não muda", "Confira se o nome da classe no CSS (com ponto) é igual ao do HTML (sem ponto)."],
    ["as duas formas não se encostam", "Os dois pontos do limite precisam ter exatamente os mesmos números nas duas formas."]
  ],
  conversa: [
    "Por que localidades vizinhas dividem exatamente a mesma linha de limite?",
    "Quem decide onde passa o limite entre duas localidades?"
  ],
  conexoes: [
    ["Matemática", "Polígonos, vértices e lados; perímetro a partir de coordenadas."],
    ["Geografia", "Limites, divisas e fronteiras; vizinhança entre unidades territoriais."],
    ["História", "Como os limites mudam com o tempo (emancipação de municípios, leis de bairros)."],
    ["Arte", "Desenho por contorno e mapas desenhados à mão."]
  ],
  segmentos: [
    ["Anos iniciais", "Ligue os pontos no papel e pinte as duas \"vizinhas\"."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Discuta como os mapas oficiais são produzidos (bases de dados geográficos e projeções)."],
    ["Formação de professores", "Desenhe a planta da escola com paths para usar em outras atividades."]
  ]
},

"u3-l3": {
  resumo: "A lição em que o mapa real aparece na tela. Ela liga a ideia de dados (a lista de localidades) à representação visual, e o momento costuma empolgar a turma.",
  plano: [
    ["5 min", "Abertura", "Abra o arquivo mapa.js e mostre que é só texto e números. Pergunte: como isso vira um mapa?"],
    ["10 min", "Leitura guiada", "Leiam juntos o laço de exemplo, linha por linha, com a tabela."],
    ["25 min", "Prática", "As 61 localidades. Quem terminar procura a própria localidade passando o mouse."],
    ["5 min", "Fechamento", "Pergunta rápida sobre o data-id."]
  ],
  preparo: "<p>Revise com a turma a lição de objetos da Unidade 2 (as fichas). A ideia é a mesma: uma lista de objetos com campos.</p>",
  erros: [
    ["usa createElement em vez de createElementNS", "A forma é criada, mas não aparece. Mostre a diferença e o endereço NS."],
    ["os rios ficam por baixo das localidades", "O que é colocado por último fica por cima: desenhe os rios depois."],
    ["os rios ficam pintados por dentro", "Use a classe rio, que já tem fill: none no CSS."],
    ["escreve MAPA.localidade (sem o s)", "Leia a mensagem de erro e compare o nome com o arquivo mapa.js."]
  ],
  conversa: [
    "Quantas localidades você já visitou? Quais nunca ouviu falar?",
    "Que outros dados poderiam virar mapa? (população, escolas, postos de saúde)"
  ],
  conexoes: [
    ["Geografia", "Divisão territorial do município (Lei nº 2.428/2019); rios Macacu, Guapiaçu e São João."],
    ["História", "Origem dos nomes das localidades; ferrovia, colônias agrícolas e assentamentos."],
    ["Matemática", "Leitura de dados estruturados; contagem e verificação (são mesmo 61?)."],
    ["Ciências", "Bacias hidrográficas: o caminho dos rios pelo município."]
  ],
  segmentos: [
    ["Anos iniciais", "Mostre o mapa pronto e faça uma caça às localidades com o balão do mouse."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Discuta formatos de dados geográficos (shapefile, GeoJSON) e como são convertidos para a web."],
    ["Formação de professores", "Reflita sobre dados abertos do município e do IBGE para atividades com mapas."]
  ]
},

"u3-l4": {
  resumo: "O mapa passa a responder ao clique. A delegação de eventos (um ouvinte no mapa inteiro) é um conceito novo e muito usado em jogos.",
  plano: [
    ["5 min", "Abertura", "Pergunte: precisamos de 61 ouvintes, um para cada localidade? Apresente a ideia do evento que \"sobe\" até o mapa."],
    ["10 min", "Leitura", "Tabela do código e a nota sobre texto e número."],
    ["25 min", "Prática", "Que lugar é este?"],
    ["5 min", "Fechamento", "Brincadeira: o professor fala um nome e quem clicar primeiro mostra a tela."]
  ],
  preparo: "<p>Prepare uma lista de localidades para a brincadeira final.</p>",
  erros: [
    ["o nome aparece como undefined", "O find não achou: confira o String(l.id) === id."],
    ["várias localidades ficam marcadas", "Faltou tirar a classe da anterior antes de marcar a nova."],
    ["erro ao clicar no fundo do mapa", "Faltou o if (!p) return; logo depois do closest."],
    ["o hover não funciona", "A regra precisa ser .loc:hover, sem espaço antes dos dois-pontos."]
  ],
  conversa: ["Em que outros lugares da internet você clica num mapa? O que acontece?"],
  conexoes: [
    ["Geografia", "Mapas interativos: consulta de informações por localidade."],
    ["Língua Portuguesa", "Produção de fichas curtas sobre cada localidade para aparecer ao clicar."],
    ["Matemática", "Busca em listas: comparar um a um até encontrar."],
    ["Educação inclusiva", "Reflexão: como tornar um mapa clicável acessível a quem não usa mouse?"]
  ],
  segmentos: [
    ["Anos iniciais", "Use o mapa pronto (a solução) para a brincadeira de achar as localidades."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Mostre outros eventos (mouseover, pointerdown) e como o jogo do Atlas diferencia clique de arrasto."],
    ["Formação de professores", "Crie um mapa clicável com informações de um conteúdo da sua disciplina."]
  ]
},

"u3-l5": {
  resumo: "O embaralhamento de Fisher-Yates é um algoritmo clássico e fácil de encenar com cartas. É uma boa ponte com probabilidade.",
  plano: [
    ["10 min", "Abertura com cartas", "Com 5 cartas numeradas, faça a turma executar o algoritmo: sortear uma posição entre as que sobram e trocar com a última."],
    ["10 min", "Leitura", "Relacione cada linha do código com o que fizeram com as cartas. Apresente map e slice."],
    ["20 min", "Prática", "O baralho de localidades."],
    ["5 min", "Fechamento", "Pergunta rápida sobre slice."]
  ],
  preparo: "<p>Um baralho comum ou cartões numerados de 1 a 5 (um jogo por grupo).</p>",
  erros: [
    ["o laço vai do começo para o fim", "Funciona se feito com cuidado, mas confunde: siga o molde, de trás para a frente."],
    ["usa Math.random() * copia.length", "Assim nem toda ordem tem a mesma chance. O sorteio é entre 0 e i."],
    ["muda a lista original", "Faltou a cópia: const copia = [...lista];"],
    ["a lista aparece com objetos [object Object]", "Use o map para pegar só o nome de cada localidade."]
  ],
  conversa: ["Como você garante que um sorteio na sala de aula é justo?"],
  conexoes: [
    ["Matemática", "Probabilidade, permutações (quantas ordens possíveis para 5 cartas?) e fatorial."],
    ["Educação Física", "Sorteio de times e ordem de apresentações."],
    ["História", "Sorteios na história: loterias, alistamento militar, sorteio de jurados."],
    ["Sociologia", "Sorteio como forma de escolha justa (democracia ateniense)."]
  ],
  segmentos: [
    ["Anos iniciais", "Só a atividade com cartas."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Calcule quantas ordens possíveis existem para 61 localidades e discuta por que o algoritmo é justo."],
    ["Formação de professores", "Use o código para sortear ordens de apresentação ou grupos da turma."]
  ]
},

"u3-l6": {
  resumo: "É a lição em que o jogo nasce. A ideia de estado (fila, rodada, acertos, bloqueado) merece uma simulação no quadro antes do código.",
  plano: [
    ["10 min", "Simulação no quadro", "Escreva as variáveis no quadro e jogue uma partida de 3 rodadas com a turma, atualizando os valores a cada clique."],
    ["5 min", "Leitura", "O molde da função responder e o setTimeout."],
    ["25 min", "Prática", "Responder à rodada."],
    ["5 min", "Fechamento", "Joguem! Conversem sobre as dicas que mais ajudaram."]
  ],
  preparo: "<p>Mapa de localidades projetado e uma tabela no quadro com as colunas rodada, alvo, clique e acertos.</p>",
  erros: [
    ["acertos sobem duas vezes num clique duplo", "Faltou o if (bloqueado) return; e o bloqueado = true no começo."],
    ["compara id com nome", "id é um número em texto (\"12\"); compare com fila[rodada], que também é id."],
    ["a rodada não avança", "Faltou rodada++ antes do setTimeout."],
    ["escreve setTimeout(proxima(), 1500)", "Com parênteses, a função roda na hora. Passe só o nome: setTimeout(proxima, 1500)."]
  ],
  conversa: [
    "Por que o jogo mostra o lugar certo quando você erra?",
    "Uma dica pode ajudar demais? Como deve ser uma boa dica?"
  ],
  conexoes: [
    ["Geografia", "Localização e orientação com pontos de referência (as dicas)."],
    ["Língua Portuguesa", "Gênero adivinha e textos em primeira pessoa (as dicas falam como se fossem a localidade)."],
    ["Matemática", "Contagem, razão entre acertos e rodadas, porcentagem."],
    ["História", "As dicas trazem fatos históricos de cada localidade."]
  ],
  segmentos: [
    ["Anos iniciais", "Jogo pronto (solução) em duplas, com leitura das dicas em voz alta."],
    ["Anos finais", "Lição completa, com a simulação no quadro."],
    ["Ensino Médio e EJA", "Desafio extra: mostrar a porcentagem de acertos ao fim."],
    ["Formação de professores", "Discuta como transformar uma lista de perguntas da disciplina em jogo com rodadas."]
  ]
},

"u3-l7": {
  resumo: "Temporizadores e telas. A formatação do tempo com o resto da divisão é uma ótima ponte com a Matemática (a mesma ideia da palavra do dia).",
  plano: [
    ["10 min", "Abertura", "Cronometre a turma fazendo uma tarefa rápida. Pergunte como transformar 135 segundos em minutos e segundos."],
    ["10 min", "Leitura", "Date.now, setInterval e clearInterval, a conta com % e o hidden das telas."],
    ["25 min", "Prática", "Contra o relógio."],
    ["5 min", "Fechamento", "Pergunta rápida sobre o resto."]
  ],
  preparo: "<p>Um cronômetro (o do celular serve) para a abertura.</p>",
  erros: [
    ["o tempo aparece com vírgula (0:5.333)", "Faltou Math.floor nos segundos."],
    ["aparece 1:5 em vez de 1:05", "Faltou String(s).padStart(2, \"0\")."],
    ["o relógio continua depois do fim", "Faltou clearInterval(relogio) no terminar."],
    ["o relógio acelera a cada partida", "Faltou clearInterval antes de ligar um relógio novo no comecar."]
  ],
  conversa: ["O tempo deveria contar no ranking? Que vantagens e desvantagens isso traz?"],
  conexoes: [
    ["Matemática", "Divisão inteira e resto; conversão de unidades de tempo."],
    ["Física", "Medida de intervalos de tempo e precisão (milissegundos)."],
    ["Educação Física", "Cronometragem e registro de marcas."],
    ["História", "Instrumentos de medir o tempo: relógios de sol, de areia e atômicos."]
  ],
  segmentos: [
    ["Anos iniciais", "Atividade de cronometrar e converter tempos com a turma."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Discuta por que o jogo do Atlas usa performance.now em vez de Date.now."],
    ["Formação de professores", "Use temporizadores em atividades digitais (tempo de leitura, desafios rápidos)."]
  ]
},

"u3-l8": {
  resumo: "Persistência de dados e ordenação com dois critérios. Abre a conversa sobre bancos de dados on-line e cuidados com dados de outras pessoas.",
  plano: [
    ["5 min", "Abertura", "Recarregue a página do jogo: o resultado sumiu. Como guardar?"],
    ["10 min", "Ordenar à mão", "Escreva 5 resultados no quadro e peça que a turma ordene: mais acertos primeiro, empate pelo tempo."],
    ["25 min", "Prática", "Pódio de Cachoeiras."],
    ["5 min", "Fechamento", "Conversa sobre o ranking on-line e a segurança dos dados."]
  ],
  preparo: "<p>Cinco resultados fictícios para a atividade de ordenar, com pelo menos um empate de acertos.</p>",
  erros: [
    ["guarda a lista sem JSON.stringify", "O navegador guarda [object Object]. Mostre a diferença."],
    ["a ordem fica ao contrário", "Troque b - a por a - b (ou o contrário) e teste de novo."],
    ["o ranking mostra todas as partidas", "Faltou slice(0, 5)."],
    ["o ranking repete as linhas", "Faltou limpar a lista antes de preencher: ol.innerHTML = \"\"."]
  ],
  conversa: [
    "O que pode dar errado num ranking aberto a qualquer pessoa da internet?",
    "Que dados seus ficam guardados nos sites e aplicativos que você usa?"
  ],
  conexoes: [
    ["Matemática", "Ordenação, critérios de desempate e comparação de números."],
    ["Sociologia e Filosofia", "Privacidade, dados pessoais e a LGPD; competição e cooperação."],
    ["Educação Física", "Critérios de classificação em campeonatos (saldo de gols, tempo)."],
    ["Língua Portuguesa", "Regras de convivência e de moderação em espaços on-line."]
  ],
  segmentos: [
    ["Anos iniciais", "Ranking em cartaz na sala, ordenado pela turma."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Apresente o Firebase e as regras de segurança como pesquisa extra."],
    ["Formação de professores", "Discuta o uso de rankings na escola: quando motivam e quando expõem."]
  ]
},

"u3-l9": {
  resumo: "Projeto final da unidade. O coração do trabalho é a escrita das dicas, que podem vir de qualquer área do conhecimento. Com o desafio extra, o mapa também pode ser trocado.",
  plano: [
    ["50 min", "Aula 1: pesquisa e dicas", "Cada dupla escolhe pelo menos 8 localidades e escreve as dicas no papel, consultando o Atlas e conversando com familiares."],
    ["50 min", "Aula 2: construção", "Passar as dicas para o código, escolher título, cores e rodadas e verificar a lista."],
    ["40 min", "Aula 3: publicação e troca", "Publicar e jogar os jogos dos colegas, comentando as melhores dicas."]
  ],
  preparo: "<ul><li>Atlas Macacu (impresso ou on-line) para a pesquisa.</li><li>Defina um foco para as dicas conforme a disciplina (história, natureza, economia, localização).</li><li>Conta da escola no GitHub para quem tiver menos de 13 anos.</li></ul>",
  erros: [
    ["a dica não aparece e o lugar não entra no jogo", "O nome precisa ser igual ao do mapa.js, com acentos e maiúsculas."],
    ["erro de vírgula no objeto DICAS", "Cada linha termina com vírgula, menos a última."],
    ["mais rodadas do que dicas", "Diminua RODADAS ou escreva mais dicas."],
    ["dicas que entregam a resposta (\"Eu sou Papucaia\")", "Peça dicas que exijam pensar: vizinhos, rios, história, o que existe ali."]
  ],
  conversa: ["Que lugar do município você mais gostaria que as pessoas conhecessem? Por quê?"],
  conexoes: [
    ["Geografia", "Pistas de localização: vizinhança, rios, rodovias, relevo."],
    ["História", "Dicas com fatos históricos de cada localidade, pesquisados com a família."],
    ["Ciências", "Dicas sobre natureza: cachoeiras, rios, matas e unidades de conservação."],
    ["Língua Portuguesa", "Escrita de adivinhas em primeira pessoa, com revisão entre colegas."],
    ["Arte", "Com o desafio extra, a planta da escola ou um mapa inventado desenhado em SVG."]
  ],
  segmentos: [
    ["Anos iniciais", "Dicas escritas pela turma no papel; o professor monta e publica o jogo."],
    ["Anos finais", "Projeto em duplas, com foco de dicas definido pelo professor."],
    ["Ensino Médio e EJA", "Projeto individual, com o desafio extra de trocar o mapa."],
    ["Formação de professores", "Cada professor cria um jogo de mapa da sua disciplina (por exemplo, um mapa histórico ou o corpo humano)."]
  ]
},

/* ============================ UNIDADE 4 ============================ */
"u4-l1": {
  resumo: "Apresenta o canvas, em contraste com o SVG da unidade anterior. A ideia de que o canvas é uma pintura (o que vem depois cobre o que veio antes) é a chave da lição.",
  plano: [
    ["5 min", "Abertura", "Jogue um minuto da Travessia no projetor. Pergunte: o que se mexe na tela? O que fica parado?"],
    ["10 min", "Pintura em camadas", "Com folhas de papel colorido, monte o cenário na mesa: céu, montanha, chão, personagem. Mostre que a ordem importa."],
    ["25 min", "Prática", "O cenário da fase."],
    ["5 min", "Fechamento", "Compare os cenários das duplas. Pergunta rápida sobre a ordem."]
  ],
  preparo: "<ul><li>Folhas de papel colorido para a atividade das camadas.</li><li>Abra a Travessia no projetor antes da aula.</li></ul>",
  erros: [
    ["o círculo não aparece", "Faltou ctx.beginPath() antes e ctx.fill() depois do arc."],
    ["a personagem sumiu", "Ela foi pintada antes do chão ou do céu. Mude a ordem das linhas."],
    ["todas as formas ficaram da mesma cor", "O fillStyle vale até ser trocado: escolha a cor antes de cada forma."],
    ["o texto não aparece", "Confira a cor (não pode ser igual ao fundo) e se o y não está no topo (o y do texto é a base das letras)."]
  ],
  conversa: [
    "Que diferenças você percebe entre o mapa do Onde fica? e a tela da Travessia?",
    "Em que ordem um pintor pinta uma paisagem?"
  ],
  conexoes: [
    ["Arte", "Planos da paisagem (fundo, meio e primeiro plano), sobreposição e cor."],
    ["Matemática", "Coordenadas, retângulos e círculos; o número π no comando arc."],
    ["Geografia", "Paisagem: elementos naturais e humanizados de cada fase."],
    ["História", "Do desenho animado feito à mão às animações digitais."]
  ],
  segmentos: [
    ["Anos iniciais", "Atividade das camadas com papel e o professor programando o cenário ditado pela turma."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Explore gradientes (createLinearGradient) para o céu e discuta a diferença entre gráficos vetoriais e de varredura."],
    ["Formação de professores", "Use o canvas para gerar imagens simples para atividades (gráficos, esquemas)."]
  ]
},

"u4-l2": {
  resumo: "O laço do jogo é a ideia central de qualquer jogo em movimento. A fórmula posição += velocidade × tempo liga a programação à Física e à Matemática.",
  plano: [
    ["10 min", "Folioscópio", "Mostre (ou faça) um bloquinho com desenhos que parecem se mexer quando folheado. Explique os quadros por segundo."],
    ["5 min", "Velocidade vezes tempo", "Resolva no quadro: 80 pixels por segundo, durante meio segundo."],
    ["25 min", "Prática", "A nuvem que passa."],
    ["5 min", "Fechamento", "Peça que mudem a VEL e observem."]
  ],
  preparo: "<p>Um bloquinho de papel para fazer um folioscópio, ou um vídeo curto mostrando um.</p>",
  erros: [
    ["a nuvem some e não volta", "Faltou o if que leva a nuvem de volta para -90."],
    ["a nuvem não anda", "Faltou chamar requestAnimationFrame(laco) dentro do laço e uma vez fora dele."],
    ["a nuvem deixa um rastro", "O céu precisa ser pintado de novo a cada quadro, antes da nuvem."],
    ["a nuvem anda rápido demais", "O dt precisa estar em segundos: divida por 1000."]
  ],
  conversa: ["Por que um jogo precisa funcionar igual num computador rápido e num lento?"],
  conexoes: [
    ["Física", "Movimento uniforme: velocidade, deslocamento e tempo (s = v × t)."],
    ["Matemática", "Multiplicação por decimais e proporcionalidade."],
    ["Arte", "Animação quadro a quadro e folioscópio."],
    ["Geografia", "Paralaxe: por que a paisagem distante parece se mover mais devagar."]
  ],
  segmentos: [
    ["Anos iniciais", "Faça o folioscópio com a turma e mostre a nuvem pronta (solução)."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Acrescente uma segunda camada de nuvens mais lenta (paralaxe)."],
    ["Formação de professores", "Use animações simples para ilustrar fenômenos da sua disciplina (movimento de astros, fluxos)."]
  ]
},

"u4-l3": {
  resumo: "Gravidade e pulo: a lição em que o jogo ganha vida. É uma das melhores pontes com a Física do curso.",
  plano: [
    ["5 min", "Abertura", "Jogue uma bola para cima. Pergunte: em que momento ela está mais lenta? Para onde a gravidade puxa?"],
    ["10 min", "As duas linhas", "Simule no quadro: comece com vy = -700 e aplique a gravidade a cada décimo de segundo, anotando vy e y."],
    ["25 min", "Prática", "Pula, Lontrilha!"],
    ["5 min", "Fechamento", "Mude GRAVIDADE e PULO: como seria pular na Lua?"]
  ],
  preparo: "<p>Uma bola leve. Uma tabela no quadro com as colunas tempo, vy e y.</p>",
  erros: [
    ["a personagem atravessa o chão", "Faltou o if que pousa quando p.y passa de CHAO."],
    ["pula infinitamente no ar", "Faltou testar p.noChao no começo de pular()."],
    ["a personagem cai para cima", "O sinal está trocado: para subir, vy é negativo."],
    ["a tecla não funciona", "Clique antes no resultado, para ele receber o teclado. Confira e.key === \" \" (com espaço entre as aspas)."]
  ],
  conversa: [
    "Como seria o pulo num lugar com menos gravidade, como a Lua?",
    "Por que o pulo parece mais natural do que se a personagem subisse em linha reta?"
  ],
  conexoes: [
    ["Física", "Movimento uniformemente variado, aceleração da gravidade, lançamento vertical."],
    ["Matemática", "Trajetória em forma de parábola; tabela de valores."],
    ["Educação Física", "Salto vertical: medir a altura dos pulos da turma e comparar."],
    ["Ciências", "Gravidade em outros planetas e satélites."]
  ],
  segmentos: [
    ["Anos iniciais", "Brincadeira com bola e mostrar o pulo pronto, mudando a gravidade."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Calcule a altura máxima do pulo (v² / 2g) e confira no jogo."],
    ["Formação de professores", "Use simulações simples para tornar visíveis conceitos de Física e Matemática."]
  ]
},

"u4-l4": {
  resumo: "Geração procedural e listas dinâmicas. A surpresa da lição é perceber que quem anda é o mundo, não a personagem.",
  plano: [
    ["5 min", "Abertura", "Mostre a Travessia e pergunte: a personagem anda para a direita na tela?"],
    ["10 min", "As três tarefas", "Encene com cartões: cada aluno é um obstáculo; a cada \"quadro\" todos dão um passo; quem sai da sala volta para a fila."],
    ["25 min", "Prática", "Vem aí um trator."],
    ["5 min", "Fechamento", "Ajuste as distâncias mínimas e máximas: o jogo fica mais fácil ou mais difícil?"]
  ],
  preparo: "<p>Espaço na sala para a encenação com cartões.</p>",
  erros: [
    ["os obstáculos andam para a direita", "O sinal deve ser menos: o.x -= vel * dt."],
    ["aparece um obstáculo por quadro", "Faltou sortear de novo o distProx depois de criar um obstáculo."],
    ["erro de const", "A lista obs foi criada com let porque o filter cria uma lista nova."],
    ["os obstáculos flutuam", "O desenho usa CHAO - o.h para o topo: confira a altura."]
  ],
  conversa: ["Que jogos que você conhece montam o percurso sozinhos a cada partida?"],
  conexoes: [
    ["Matemática", "Números aleatórios em intervalos; frequência e média de distâncias."],
    ["Física", "Movimento relativo: quem se move depende do referencial."],
    ["Geografia", "Obstáculos de cada paisagem (tratores no campo, carros na cidade)."],
    ["Arte", "Ritmo e repetição com variação."]
  ],
  segmentos: [
    ["Anos iniciais", "Encenação com cartões e o jogo pronto."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Crie dois tipos de obstáculo (no chão e no ar), como na Travessia."],
    ["Formação de professores", "Discuta o referencial em movimento como estratégia de ensino de Física."]
  ]
},

"u4-l5": {
  resumo: "A detecção de colisão entre retângulos é um algoritmo clássico e muito visual. Vale desenhar as caixas no quadro e testar as quatro perguntas.",
  plano: [
    ["10 min", "Caixas no quadro", "Desenhe pares de retângulos (sobrepostos, encostados, afastados, um em cima do outro) e responda às quatro perguntas para cada par."],
    ["5 min", "Invencibilidade", "Pergunte: o que aconteceria sem a proteção?"],
    ["25 min", "Prática", "Três vidas."],
    ["5 min", "Fechamento", "Joguem e comparem quantos obstáculos cada um passou."]
  ],
  preparo: "<p>Retângulos de papel ou desenhados no quadro para testar as quatro perguntas.</p>",
  erros: [
    ["bate sempre dá verdadeiro", "Confira cada uma das quatro comparações e use && (e), não || (ou)."],
    ["perde todas as vidas de uma vez", "Faltou o if (inv > 0) return; e o inv = 1.5 depois da batida."],
    ["bate mesmo pulando por cima", "A caixa da personagem começa em p.y - ALT, não em p.y."],
    ["nunca acaba", "Faltou acabou = true quando as vidas chegam a zero."]
  ],
  conversa: ["Um jogo pode ser difícil e justo ao mesmo tempo? O que torna um jogo injusto?"],
  conexoes: [
    ["Matemática", "Intervalos e desigualdades; sobreposição de intervalos na reta."],
    ["Filosofia", "Lógica: conjunção (e) de proposições."],
    ["Física", "Colisões e contato entre corpos."],
    ["Educação Física", "Regras de contato nos esportes."]
  ],
  segmentos: [
    ["Anos iniciais", "Brincadeira das caixas de papel: encostou ou não encostou?"],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Discuta colisão entre círculos (distância entre centros) como extensão."],
    ["Formação de professores", "Use o algoritmo para discutir lógica e desigualdades de modo concreto."]
  ]
},

"u4-l6": {
  resumo: "Reaproveitamento de código (a mesma função bate serve para coletar) e interface do jogo (HUD).",
  plano: [
    ["5 min", "Abertura", "Pergunte: qual a diferença entre pegar uma goiaba e bater num trator, para o computador?"],
    ["10 min", "Leitura", "O código da coleta e o placar."],
    ["25 min", "Prática", "Goiabas de São José."],
    ["5 min", "Fechamento", "Discuta: quanto deveria valer cada item? E a distância?"]
  ],
  preparo: "<p>Nenhum material especial.</p>",
  erros: [
    ["o item pego não some", "Faltou o filter no fim: itens = itens.filter(it => !it.pego)."],
    ["os pontos aparecem com muitas casas decimais", "Use Math.floor(pontos) no fillText."],
    ["o placar não aparece", "Confira a cor do texto e se desenharHud é chamada por último."],
    ["os pontos não sobem com a corrida", "Faltou pontos += vel * dt / 25 dentro de atualizar."]
  ],
  conversa: ["Como os pontos influenciam o jeito de jogar? Se a goiaba valesse 100, o que mudaria?"],
  conexoes: [
    ["Matemática", "Proporcionalidade (pontos pela distância), arredondamento."],
    ["Geografia", "Produção agrícola de São José da Boa Morte (goiaba, aipim, banana)."],
    ["Arte", "Design de interfaces: onde colocar as informações na tela."],
    ["Língua Portuguesa", "Escrever as regras de pontuação do jogo para outra pessoa."]
  ],
  segmentos: [
    ["Anos iniciais", "Joguem a versão pronta e discutam quanto deve valer cada coisa."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Crie itens raros que valem mais, como as cartas do Atlas."],
    ["Formação de professores", "Discuta pontuação e recompensas na gamificação de atividades escolares."]
  ]
},

"u4-l7": {
  resumo: "Máquina de estados e dados de fases. Ao final, o jogo está completo. As perguntas vêm da Travessia do Atlas e podem ser trocadas por qualquer conteúdo.",
  plano: [
    ["10 min", "Diagrama de estados", "Desenhe no quadro os estados (correndo, pergunta, fim) e as setas entre eles. Peça exemplos de outras máquinas de estados (semáforo, máquina de lavar)."],
    ["5 min", "As fases são dados", "Leiam a lista FASES e imaginem uma quarta fase."],
    ["25 min", "Prática", "O posto de controle."],
    ["5 min", "Fechamento", "Joguem a travessia completa."]
  ],
  preparo: "<p>Diagrama de estados preparado para o quadro.</p>",
  erros: [
    ["o posto aparece, mas sem opções", "Confira o forEach e o appendChild de cada botão."],
    ["todas as opções contam como certas", "O responder precisa comparar i com FASES[fase].pergunta.certa."],
    ["o jogo continua correndo atrás do posto", "Faltou modo = \"pergunta\" no começo de concluirFase."],
    ["erro depois da última fase", "Antes de chamar iniciarFase, teste se fase passou do tamanho da lista."]
  ],
  conversa: [
    "Que outras máquinas do dia a dia funcionam por estados?",
    "As perguntas no meio do jogo ajudam ou atrapalham? Como fazer boas perguntas?"
  ],
  conexoes: [
    ["Matemática", "Diagramas de estados e grafos."],
    ["Geografia e História", "As perguntas da Travessia: produção agrícola, ferrovia, relevo."],
    ["Língua Portuguesa", "Elaboração de perguntas de múltipla escolha."],
    ["Qualquer disciplina", "Trocar as perguntas por questões de revisão da sua matéria."]
  ],
  segmentos: [
    ["Anos iniciais", "O professor troca as perguntas por questões da turma e joga com todos."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Mostre a explicação depois de cada resposta, como na Travessia do Atlas."],
    ["Formação de professores", "Use o jogo como revisão, com perguntas da sua disciplina."]
  ]
},

"u4-l8": {
  resumo: "Projeto final da unidade: um percurso com fases e perguntas criadas pela turma. Serve a qualquer conteúdo que tenha etapas ou sequência.",
  plano: [
    ["50 min", "Aula 1: roteiro", "Escolha do percurso (etapas de um processo, períodos, lugares), escrita das fases e das perguntas no papel."],
    ["50 min", "Aula 2: construção", "Passar as fases para o código, testar a dificuldade e personalizar."],
    ["40 min", "Aula 3: publicação e troca", "Publicar e jogar os jogos dos colegas, respondendo às perguntas."]
  ],
  preparo: "<ul><li>Sugira percursos ligados ao conteúdo: o ciclo da água, as etapas de uma revolução, as partes de uma história lida pela turma, o caminho de um alimento.</li><li>Conta da escola no GitHub para quem tiver menos de 13 anos.</li></ul>",
  erros: [
    ["erro de sintaxe na lista de fases", "Confira vírgulas entre as fases e as chaves de cada uma."],
    ["a cor não muda", "As cores precisam estar entre aspas e começar com #."],
    ["a resposta certa sempre na primeira posição", "Varie o campo certa (0, 1 ou 2)."],
    ["o jogo fica difícil demais", "Diminua a velocidade das primeiras fases e aumente aos poucos."]
  ],
  conversa: ["Que percurso da sua vida ou da sua disciplina daria um bom jogo de corrida?"],
  conexoes: [
    ["Ciências", "Ciclos e processos em etapas (ciclo da água, digestão, fotossíntese)."],
    ["História", "Linha do tempo: cada fase um período."],
    ["Geografia", "Trajetos reais: de casa à escola, da nascente à foz."],
    ["Língua Portuguesa", "Fases como capítulos de uma narrativa."],
    ["Arte", "Escolha de paletas de cores para cada fase."]
  ],
  segmentos: [
    ["Anos iniciais", "Fases e perguntas criadas pela turma; o professor monta e publica."],
    ["Anos finais", "Projeto em duplas com tema orientado."],
    ["Ensino Médio e EJA", "Projeto individual, com desafio extra: obstáculos diferentes em cada fase."],
    ["Formação de professores", "Cada professor cria uma corrida de revisão da sua disciplina."]
  ]
},

/* ============================ UNIDADE 5 ============================ */
"u5-l1": {
  resumo: "Primeira lição do jogo de exploração. O movimento livre e a correção da diagonal (teorema de Pitágoras) costumam render boas conversas com a Matemática.",
  plano: [
    ["5 min", "Abertura", "Conte que a Expedição Geográfica do Atlas é um jogo de andar livremente pelo mapa do município. Pergunte: que diferença isso faz para quem programa?"],
    ["10 min", "Painel de luzes", "Quatro estudantes seguram cartões (setas). Quando o professor fala uma direção, o cartão sobe. A turma diz para onde a personagem anda, inclusive com dois cartões erguidos."],
    ["25 min", "Prática", "Livre pelo campo."],
    ["5 min", "Fechamento", "Pergunta rápida sobre o objeto teclas."]
  ],
  preparo: "<p>Quatro cartões com setas para a atividade do painel de luzes.</p>",
  erros: [
    ["anda só um passo por tecla", "O movimento foi colocado no keydown. Guarde a tecla no objeto e mova na atualizar."],
    ["a personagem não para ao soltar", "Faltou o keyup que apaga a tecla."],
    ["sai da tela", "Faltou limitar com Math.max e Math.min depois de mover."],
    ["anda para o lado errado", "Lembre: para cima, o y diminui."]
  ],
  conversa: ["Como você explicaria o caminho da sua casa até a escola usando só as quatro direções?"],
  conexoes: [
    ["Matemática", "Teorema de Pitágoras (a diagonal do quadrado), vetores e intervalos."],
    ["Geografia", "Pontos cardeais e colaterais: as oito direções do movimento."],
    ["Educação Física", "Deslocamentos em quadra em diferentes direções."],
    ["Física", "Velocidade como vetor: direção e intensidade."]
  ],
  segmentos: [
    ["Anos iniciais", "Atividade dos cartões e o jogo pronto (solução) para explorar."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Calcule por que o fator é 0,7071 (1 dividido pela raiz de 2)."],
    ["Formação de professores", "Use o movimento em grade para trabalhar orientação espacial com a turma."]
  ]
},

"u5-l2": {
  resumo: "A câmera introduz a diferença entre coordenadas do mundo e da tela, uma ideia que também aparece na leitura de mapas (escala e recorte).",
  plano: [
    ["10 min", "Janela de papel", "Corte um retângulo no meio de uma folha e passe-o sobre um mapa grande: só uma parte aparece. Peça que alguém \"siga\" um ponto com a janela."],
    ["5 min", "A conta da câmera", "Resolva no quadro: personagem em 1000, tela de 640. Onde fica a câmera?"],
    ["25 min", "Prática", "A câmera da expedição."],
    ["5 min", "Fechamento", "Pergunta rápida: posição na tela = posição no mundo menos câmera."]
  ],
  preparo: "<p>Um mapa grande impresso (o mapa do Atlas serve) e uma folha com um recorte retangular.</p>",
  erros: [
    ["a personagem fica na borda e não no meio", "Faltou subtrair W / 2 e H / 2."],
    ["aparece um espaço preto nas bordas do mundo", "Faltou limitar a câmera entre 0 e MUNDO_W - W."],
    ["o placar anda junto com o mapa", "Ele deve ser desenhado depois do ctx.restore()."],
    ["tudo treme", "Use Math.round na câmera no translate."]
  ],
  conversa: ["Quando você usa o mapa no celular, o que acontece quando você anda? Quem se move: você ou o mapa?"],
  conexoes: [
    ["Geografia", "Recorte espacial e escala: ver o todo ou uma parte do mapa."],
    ["Matemática", "Sistemas de referência e mudança de coordenadas (translação)."],
    ["Arte", "Enquadramento no cinema e na fotografia: a câmera que segue a personagem."],
    ["Física", "Referenciais: posição relativa."]
  ],
  segmentos: [
    ["Anos iniciais", "Brincadeira da janela de papel sobre o mapa."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Implemente um zoom (ctx.scale) como desafio extra."],
    ["Formação de professores", "Relacione a câmera com o trabalho de escala e recorte em mapas."]
  ]
},

"u5-l3": {
  resumo: "O mapa em blocos mostra que um cenário inteiro pode ser descrito por letras. A conversão de pixels em linha e coluna é divisão inteira, uma ótima aplicação de Matemática.",
  plano: [
    ["10 min", "Mapa de letras", "Em papel quadriculado, cada dupla desenha um pequeno mapa (rio, serra, campo, ponte) e depois o transforma em letras. Troquem os papéis e redesenhem o mapa do colega."],
    ["5 min", "Em que bloco estou?", "Calcule no quadro a coluna e a linha de alguns pontos."],
    ["25 min", "Prática", "Não dá para nadar."],
    ["5 min", "Fechamento", "Encontrem as pontes no mapa e atravessem o rio."]
  ],
  preparo: "<p>Papel quadriculado e lápis de cor.</p>",
  erros: [
    ["tudo vira parede", "A linha vem do y e a coluna do x: MAPA[linha][coluna]."],
    ["erro ao sair do mapa", "Teste se linha e coluna estão dentro dos limites antes de ler a letra."],
    ["a personagem atravessa a serra", "O livre precisa recusar ^ além de ~."],
    ["a personagem gruda na margem", "Teste a horizontal e a vertical separadas, como no código da lição."]
  ],
  conversa: ["O que funciona como barreira e o que funciona como caminho no seu bairro?"],
  conexoes: [
    ["Geografia", "Representação do espaço em grade (como as imagens de satélite em pixels); rios e relevo como barreiras e as pontes como conexões."],
    ["Matemática", "Divisão inteira, matrizes e coordenadas."],
    ["Arte", "Mosaico, pixel art e azulejaria."],
    ["História", "As pontes e os caminhos na ocupação do território."]
  ],
  segmentos: [
    ["Anos iniciais", "Mapa de letras no papel quadriculado."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Discuta a diferença entre dados vetoriais (Unidade 3) e matriciais (esta lição)."],
    ["Formação de professores", "Use mapas de grade para atividades de localização e de representação."]
  ]
},

"u5-l4": {
  resumo: "Distância euclidiana e inventário. A aplicação direta do teorema de Pitágoras costuma surpreender a turma.",
  plano: [
    ["10 min", "Pitágoras no chão", "Marque dois pontos no chão da sala e meça a distância com trena. Depois meça os catetos e confira com a conta."],
    ["5 min", "A mochila", "Mostre o objeto mochila e o uso do tipo como chave."],
    ["25 min", "Prática", "Gotas, pedrinhas e folhas."],
    ["5 min", "Fechamento", "Quem consegue pegar todos os itens? Por que as gotas estão perto dos rios?"]
  ],
  preparo: "<p>Trena ou barbante e fita crepe para marcar pontos no chão.</p>",
  erros: [
    ["pega itens de longe", "Confira a conta: a distância deve ser menor que p.r + 10."],
    ["soma sempre na gota", "Use o tipo como chave: mochila[it.tipo]++."],
    ["o item pego não some", "Faltou filtrar a lista no fim."],
    ["o placar anda com o mapa", "desenharMochila precisa vir depois do restore."]
  ],
  conversa: ["Por que, no jogo, as gotas ficam perto dos rios, as pedrinhas perto da serra e as folhas nas matas?"],
  conexoes: [
    ["Matemática", "Teorema de Pitágoras e distância entre pontos no plano."],
    ["Ciências", "Recursos de cada ambiente: água, rochas e vegetação."],
    ["Geografia", "Distribuição espacial dos recursos naturais."],
    ["Educação Física", "Medir distâncias e deslocamentos na quadra."]
  ],
  segmentos: [
    ["Anos iniciais", "Caça ao tesouro na sala com itens de papel, contando por tipo."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Compare a distância euclidiana com a de \"quarteirões\" (só andando em linhas e colunas)."],
    ["Formação de professores", "Use a coleta de itens para trabalhar classificação e contagem."]
  ]
},

"u5-l5": {
  resumo: "Os personagens do Atlas entram no jogo. A conversa é uma sequência controlada por um índice, uma ideia simples e poderosa.",
  plano: [
    ["5 min", "Abertura", "Apresente os geossistemas do Atlas (Hidrosfera, Litosfera, Atmosfera, Pirosfera) e o que cada um representa."],
    ["10 min", "Teatro de falas", "Três estudantes leem falas em cartões, uma por vez, quando o professor diz \"E\". Mostre o papel do índice i."],
    ["25 min", "Prática", "Bate-papo com os geossistemas."],
    ["5 min", "Fechamento", "Que outra fala cada personagem poderia ter?"]
  ],
  preparo: "<p>Cartões com as falas dos personagens para o teatro.</p>",
  erros: [
    ["a conversa nunca termina", "Faltou testar se o i passou do tamanho da lista de falas."],
    ["a conversa começa longe do personagem", "Confira o limite de 60 pixels em perto()."],
    ["a personagem anda durante a conversa", "Faltou modo = \"conversa\" ao começar."],
    ["a caixa não aparece", "Use mostrarFala(), que tira o hidden da caixa."]
  ],
  conversa: [
    "O que cada geossistema faria se pudesse conversar com você?",
    "Como a água, as rochas e o ar se relacionam na paisagem do município?"
  ],
  conexoes: [
    ["Geografia e Ciências", "Geossistemas: hidrosfera, litosfera, atmosfera e as relações entre elas."],
    ["Língua Portuguesa", "Diálogos, personificação e discurso direto."],
    ["Arte", "Criação de personagens e expressões."],
    ["Teatro", "Encenação das falas dos personagens."]
  ],
  segmentos: [
    ["Anos iniciais", "Teatro com os personagens e o jogo pronto."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Crie conversas que mudam conforme o que o jogador já viu."],
    ["Formação de professores", "Use personagens para apresentar conteúdos de forma narrativa."]
  ]
},

"u5-l6": {
  resumo: "Missões dão propósito à exploração. A função que decide as falas é um bom exemplo de decisão baseada no estado do jogo.",
  plano: [
    ["10 min", "Abertura", "Pergunte que missões existem nos jogos que conhecem. Escreva no quadro: quem pede, o quê, quanto, e o que acontece ao cumprir."],
    ["5 min", "A tabela das falas", "Leiam a tabela das três situações."],
    ["25 min", "Prática", "Ajude a Hidrosfera."],
    ["5 min", "Fechamento", "Cumpram as duas missões e comparem os caminhos escolhidos."]
  ],
  preparo: "<p>Nenhum material especial.</p>",
  erros: [
    ["a missão é cumprida sem itens suficientes", "Confira a comparação: mochila[m.pede] >= m.quantidade."],
    ["os itens não saem da mochila", "Faltou subtrair a quantidade."],
    ["o agradecimento aparece toda vez", "Faltou testar m.feita no começo."],
    ["erro com personagens sem missão", "Teste se n.missao existe antes de usar."]
  ],
  conversa: ["Que missão um personagem da sua comunidade poderia propor para cuidar do lugar onde vocês vivem?"],
  conexoes: [
    ["Ciências e Geografia", "Conservação: nascentes, matas e rios."],
    ["Matemática", "Comparação e subtração de quantidades."],
    ["Língua Portuguesa", "Textos de pedido e agradecimento."],
    ["Projeto de vida e cidadania", "Ações coletivas de cuidado com o ambiente."]
  ],
  segmentos: [
    ["Anos iniciais", "Missões vividas na sala (juntar objetos e entregar a um colega)."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Crie missões em cadeia (uma libera a outra)."],
    ["Formação de professores", "Discuta missões como estratégia de gamificação de projetos."]
  ]
},

"u5-l7": {
  resumo: "Salvamento do jogo: identificar o estado mínimo e serializá-lo. Retoma o localStorage do Onde fica? num contexto maior.",
  plano: [
    ["10 min", "O que guardar?", "Pergunte: se a luz acabar no meio da expedição, o que precisamos anotar num papel para continuar depois? Monte a lista no quadro."],
    ["5 min", "Leitura", "O código do salvar e do carregar."],
    ["25 min", "Prática", "Continuar depois."],
    ["5 min", "Fechamento", "Recarreguem a página e vejam a expedição continuar."]
  ],
  preparo: "<p>Nenhum material especial.</p>",
  erros: [
    ["carregar dá erro sem jogo salvo", "Teste se o texto existe antes do JSON.parse e devolva false."],
    ["os itens pegos reaparecem", "Faltou filtrar os itens pelos ids em coletados."],
    ["a mochila não volta", "Use Object.assign(mochila, dados.mochila), porque mochila é const."],
    ["as missões não voltam", "Guarde os nomes das missões feitas e marque feita ao carregar."]
  ],
  conversa: ["Que informações seus aplicativos guardam para você continuar de onde parou? Isso é bom ou ruim?"],
  conexoes: [
    ["Informática / Letramento digital", "Armazenamento local e na nuvem; formatos de dados (JSON)."],
    ["Sociologia", "Dados pessoais e privacidade."],
    ["História", "Registro e memória: diários de viagem e de expedições científicas."],
    ["Matemática", "Representação de dados e listas."]
  ],
  segmentos: [
    ["Anos iniciais", "Diário de bordo em papel: anotar onde parou."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Crie o botão \"Nova expedição\" e vários espaços de salvamento."],
    ["Formação de professores", "Discuta o registro do progresso dos estudantes em atividades digitais."]
  ]
},

"u5-l8": {
  resumo: "Projeto da parte 2D da unidade: um mundo explorável com personagens, conversas e missões. Integra todo o percurso e pode representar conteúdos de qualquer disciplina. Depois dele, as lições 9 a 12 levam ao 3D.",
  plano: [
    ["50 min", "Aula 1: planejamento", "Escolha do tema, desenho do mapa no papel quadriculado, lista de personagens, falas e missões."],
    ["50 min", "Aula 2: construção do mundo", "Passar o mapa para letras, posicionar itens e personagens."],
    ["50 min", "Aula 3: conversas e missões", "Escrever as falas e as missões, testar e ajustar."],
    ["40 min", "Aula 4: publicação e mostra", "Publicar e fazer uma mostra de expedições para outras turmas."]
  ],
  preparo: "<ul><li>Papel quadriculado para o planejamento do mapa.</li><li>Sugira temas ligados ao conteúdo: uma bacia hidrográfica, uma cidade histórica, um bioma, o interior de uma célula, o cenário de um livro.</li><li>Conta da escola no GitHub para quem tiver menos de 13 anos.</li></ul>",
  erros: [
    ["linhas do mapa com tamanhos diferentes", "Conte as letras ou copie uma linha inteira antes de mudar."],
    ["personagem dentro da água", "Calcule x = c * 40 + 20 e y = l * 40 + 20 para um bloco de campo."],
    ["jogo salvo de outra lição atrapalha", "Apague com localStorage.removeItem(\"expedicao_salva\")."],
    ["falas longas demais na caixa", "Divida em duas falas mais curtas."]
  ],
  conversa: ["O que você aprendeu programando que mudou o jeito como você vê os jogos e os sites?"],
  conexoes: [
    ["Geografia", "Mapa de uma bacia, de um bairro ou de um bioma com seus elementos."],
    ["História", "Expedição a uma cidade histórica com personagens da época."],
    ["Ciências e Biologia", "Exploração de um ecossistema ou do corpo humano."],
    ["Língua Portuguesa e Literatura", "O mundo de um livro lido pela turma, com seus personagens."],
    ["Arte", "Design do mapa e escolha das imagens."]
  ],
  segmentos: [
    ["Anos iniciais", "Mapa e personagens criados pela turma; o professor monta e publica."],
    ["Anos finais", "Projeto em grupos de três, com papéis (mapa, falas, testes)."],
    ["Ensino Médio e EJA", "Projeto individual ou em dupla, com novas mecânicas (portas, chaves, novos tipos de bloco)."],
    ["Formação de professores", "Cada professor cria uma expedição da sua disciplina para usar com as turmas."]
  ]
},

"u5-l9": {
  resumo: "Primeiro contato com o 3D. A comparação com um teatro (palco, plateia, atores e refletores) ajuda a organizar as peças da Three.js. Vale mostrar a Expedição Macacu antes.",
  plano: [
    ["10 min", "Abertura", "Jogue alguns minutos da Expedição Macacu no projetor. Pergunte: o que muda do mapa visto de cima para o 3D?"],
    ["5 min", "O teatro", "Monte a tabela das peças no quadro com a analogia do teatro."],
    ["25 min", "Prática", "Minha primeira cena 3D."],
    ["5 min", "Fechamento", "Tire a luz da cena e veja tudo ficar preto. Pergunta rápida."]
  ],
  preparo: "<ul><li>Teste a Expedição Macacu no computador do laboratório antes (ela pede uma placa de vídeo razoável; use o modo celular nos computadores mais simples).</li><li>Confira se o navegador mostra o 3D: se a prática ficar toda branca, o computador pode não ter suporte a WebGL.</li></ul>",
  erros: [
    ["tudo aparece preto", "Falta luz na cena."],
    ["o chão aparece em pé, como uma parede", "Faltou chao.rotation.x = -Math.PI / 2."],
    ["nada aparece", "A câmera está olhando para o lado errado, ou falta renderer.render no laço."],
    ["a gota não gira", "O giro precisa estar dentro do laço, antes do render."]
  ],
  conversa: ["Onde você vê imagens em 3D no dia a dia? (jogos, filmes, mapas, arquitetura, medicina)"],
  conexoes: [
    ["Matemática", "Geometria espacial: sólidos, eixos x, y e z e ângulos em radianos."],
    ["Arte", "Luz e sombra, perspectiva e composição de cena."],
    ["Física", "Óptica: como a luz e o ponto de vista formam a imagem."],
    ["Geografia", "Representações do relevo em 3D (blocos-diagrama, maquetes)."]
  ],
  segmentos: [
    ["Anos iniciais", "Mostre o jogo e a cena pronta; deixe as crianças trocarem cores e posições."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Explore outras geometrias (cilindro, cone) e materiais."],
    ["Formação de professores", "Discuta o uso de cenas 3D para explicar conteúdos espaciais."]
  ]
},

"u5-l10": {
  resumo: "O relevo real do município aparece a partir de uma lista de altitudes. É uma ótima ponte com cartografia (modelo digital de elevação, curvas de nível, escala e exagero vertical).",
  plano: [
    ["10 min", "Maquete de papel", "Mostre um mapa com curvas de nível e pergunte como transformar aquilo em uma maquete. Apresente a imagem de altitudes em tons de cinza."],
    ["5 min", "Leitura", "O laço que levanta os vértices e a conta do exagero."],
    ["25 min", "Prática", "Levantar a serra."],
    ["5 min", "Fechamento", "Compare o relevo com exagero 2 e 5. Qual é mais fiel? Qual ajuda a ver?"]
  ],
  preparo: "<p>O mapa hipsométrico ou de relevo do Atlas (impresso ou projetado) para comparar com o 3D.</p>",
  erros: [
    ["o terreno continua plano", "Confira se metrosParaUnidades está devolvendo a conta, e não 0."],
    ["o relevo aparece, mas sem sombras", "Faltou geo.computeVertexNormals() depois de mudar as alturas."],
    ["a tecla R não muda nada", "Depois de trocar o EXAGERO, chame aplicarAlturas() de novo."],
    ["o relevo fica todo espetado", "O EXAGERO está alto demais, ou a divisão por M_POR_UN foi esquecida."]
  ],
  conversa: ["Por que mapas e maquetes exageram o relevo? Isso é enganar ou ajudar quem olha?"],
  conexoes: [
    ["Geografia", "Modelo digital de elevação, curvas de nível, perfil topográfico e exagero vertical; serra, escarpa e baixada do município."],
    ["Matemática", "Escala, proporção e conversão de unidades (metros e unidades do jogo)."],
    ["Arte", "Relevo e textura; maquetes."],
    ["História", "Como o relevo influenciou caminhos, ferrovias e a ocupação do município."]
  ],
  segmentos: [
    ["Anos iniciais", "Mostre o relevo pronto e procure, com a turma, a serra e a baixada."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Calcule o exagero real necessário para que a serra apareça como na prática."],
    ["Formação de professores", "Use o modelo 3D do município em aulas de relevo e de bacias hidrográficas."]
  ]
},

"u5-l11": {
  resumo: "A Lontrilha anda pelo relevo real. A câmera em órbita com seno e cosseno é uma aplicação concreta e visual da trigonometria.",
  plano: [
    ["10 min", "Câmera humana", "Um estudante é a personagem; outro, a câmera, sempre a três passos dela. A turma diz em que ângulo a câmera deve ficar. Relacione com seno e cosseno."],
    ["5 min", "Leitura", "A função chao e a função da câmera."],
    ["25 min", "Prática", "Lontrilha na serra."],
    ["5 min", "Fechamento", "Quem chega mais alto? Conferindo a altitude no painel, compare com o Atlas."]
  ],
  preparo: "<p>Espaço na sala para a atividade da câmera humana.</p>",
  erros: [
    ["a Lontrilha afunda ou flutua", "Confira a conta da coluna e da linha (x + 62.5 e z + 61) e a conversão para unidades."],
    ["erro ao sair do mapa", "Prenda a coluna e a linha com Math.max e Math.min."],
    ["a câmera fica parada", "Falta a chamada de atualizarCamera, ou o cam.position.set."],
    ["a câmera olha para o lado errado", "Faltou cam.lookAt com a posição da personagem."]
  ],
  conversa: ["Que caminhos são mais fáceis no relevo do município? Por onde passam as estradas?"],
  conexoes: [
    ["Matemática", "Seno, cosseno e círculo trigonométrico; coordenadas no espaço."],
    ["Geografia", "Altitude, declividade, divisores de água e caminhos no relevo."],
    ["Educação Física", "Trilhas e montanhismo: o esforço de subir uma serra."],
    ["Física", "Referenciais e pontos de vista."]
  ],
  segmentos: [
    ["Anos iniciais", "Explorem o mapa pronto procurando lugares conhecidos."],
    ["Anos finais", "Lição completa, com apoio na parte da câmera."],
    ["Ensino Médio e EJA", "Implemente a interpolação entre os pontos vizinhos, como no jogo do Atlas."],
    ["Formação de professores", "Use o passeio virtual pelo município em aulas de campo antes da saída."]
  ]
},

"u5-l12": {
  resumo: "Última lição do curso: as gotas do jogo do Atlas, com as perguntas reais do modo fácil. Fecha a trilha retomando ideias de todas as unidades.",
  plano: [
    ["5 min", "Abertura", "Mostre uma gota na Expedição Macacu. Explique o truque da primeira alternativa correta."],
    ["30 min", "Prática", "As sete gotas."],
    ["10 min", "Fechamento da trilha", "Roda de conversa: o que cada um aprendeu e que jogo gostaria de criar agora."]
  ],
  preparo: "<p>Se possível, prepare a entrega dos certificados ou uma pequena mostra dos jogos produzidos ao longo do curso.</p>",
  erros: [
    ["a pergunta abre várias vezes", "Teste o modo (só explorando) e se a gota já foi pega."],
    ["a resposta certa nunca conta", "Compare o texto clicado com g.a[0], e não com a posição do botão."],
    ["a gota não some", "Use cena.remove(g.mesh)."],
    ["a personagem anda com a pergunta aberta", "O laço só chama atualizar quando o modo é \"explorando\"."]
  ],
  conversa: [
    "Que perguntas você colocaria nas gotas sobre o lugar onde mora?",
    "O que mudou no seu jeito de ver os jogos e sites depois do curso?"
  ],
  conexoes: [
    ["Geografia e Ciências", "Bacia hidrográfica, nascentes, mata ciliar, águas subterrâneas e ciclo da água (as perguntas das gotas)."],
    ["Língua Portuguesa", "Elaboração de perguntas e alternativas plausíveis."],
    ["Matemática", "Probabilidade: chance de acertar chutando e efeito do embaralhamento."],
    ["Qualquer disciplina", "Trocar as perguntas e as posições das gotas por conteúdos da sua matéria."]
  ],
  segmentos: [
    ["Anos iniciais", "Joguem a versão pronta lendo as perguntas em voz alta."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Acrescente as perguntas do modo difícil e a escolha de nível."],
    ["Formação de professores", "Crie gotas com perguntas da sua disciplina espalhadas pelo relevo do município."]
  ]
},

"u2-tipos": {
  resumo: "Tipos de dados explicados lado a lado. O erro \"6\" + 1 = 61 aparece em todos os jogos que leem o que o jogador digita, e vale a pena viver esse erro em aula.",
  plano: [
    ["10 min", "Caixas de tipos", "Escreva no quadro cinco caixas (texto, número, verdadeiro ou falso, lista, objeto) e peça exemplos da turma para cada uma, com coisas do município."],
    ["5 min", "A armadilha", "Pergunte quanto dá \"6\" + 1. Mostre o resultado e explique."],
    ["20 min", "Prática", "A ficha de Papucaia."],
    ["5 min", "Fechamento", "Leitura de código: o que aparece na página?"]
  ],
  preparo: "<p>Cartões com valores misturados (\"30\", 30, true, [\"A\",\"B\"]) para a turma classificar.</p>",
  erros: [
    ["coloca aspas no número", "Com aspas vira texto: typeof mostra string."],
    ["escreve True ou TRUE", "Em JavaScript é true, tudo em minúsculas."],
    ["usa vírgula no decimal (2,5)", "No código, o decimal usa ponto: 2.5."],
    ["muda a linha const extras = \"6\"", "O desafio pede para consertar a conta, não o valor: use Number(extras)."]
  ],
  conversa: ["Em que situações do dia a dia um número vira texto? (telefone, CEP, número da casa)"],
  conexoes: [
    ["Matemática", "Números inteiros e decimais; operações e a diferença entre o sinal de mais na soma e na junção."],
    ["Língua Portuguesa", "Classes de palavras: tipos diferentes têm usos diferentes."],
    ["Ciências", "Tipos de dados numa pesquisa: medidas (números) e categorias (textos)."]
  ],
  segmentos: [
    ["Anos iniciais", "Só a classificação com cartões."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Apresente também undefined e null e o operador ===."],
    ["Formação de professores", "Relacione com planilhas: célula de texto e célula de número."]
  ]
},

"u2-dom": {
  resumo: "Explica de uma vez a ideia que sustenta todos os jogos: o JavaScript encontra e muda as partes da página. Vem antes do laço que monta o tabuleiro.",
  plano: [
    ["10 min", "Árvore humana", "Monte a árvore da página com a turma: um estudante é o body, outros são seções, títulos e parágrafos, de mãos dadas com o \"pai\"."],
    ["10 min", "Achar, mudar, criar", "Leia o código por partes. Peça que a turma diga qual estudante da árvore seria encontrado por cada seletor."],
    ["20 min", "Prática", "O cartão de Areal."],
    ["5 min", "Fechamento", "Leitura de código: classe ou id?"]
  ],
  preparo: "<p>Etiquetas com nomes de elementos (body, section, h1, p, ul, li) para a árvore humana.</p>",
  erros: [
    ["querySelector(\"nome\") sem o #", "Sem # ele procura uma etiqueta chamada nome. Com #, o id."],
    ["o li não aparece", "Faltou o appendChild: o elemento foi criado, mas não colocado na página."],
    ["erro Cannot read properties of null", "O querySelector não achou o elemento: confira o seletor."],
    ["muda o HTML em vez do JavaScript", "O HTML está só para ler: tudo deve ser feito pelo jogo.js."]
  ],
  conversa: ["Que partes de um site que você usa mudam sem a página recarregar? (curtidas, notificações, carrinho)"],
  conexoes: [
    ["Biologia", "Árvores genealógicas e classificação dos seres vivos: pais e filhos."],
    ["Língua Portuguesa", "Estrutura de um texto: capítulo, parágrafo, frase."],
    ["Matemática", "Estruturas em árvore e diagramas."]
  ],
  segmentos: [
    ["Anos iniciais", "Só a árvore humana e a mudança de texto feita pelo professor."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Mostre a aba Elementos (F12) de um site real e mude um texto ao vivo."],
    ["Formação de professores", "Use a árvore para discutir a organização de documentos digitais e a acessibilidade."]
  ]
},

"u2-console": {
  resumo: "Ensina a depurar: o erro que não aparece na tela. A faixa de Console das práticas mostra os recados do console.log, e a lição apresenta o F12 de verdade.",
  plano: [
    ["5 min", "Abertura", "Mostre o jogo dizendo \"Errou\" para a palavra certa. Peça hipóteses."],
    ["10 min", "Espiar valores", "Mostre console.log com e sem colchetes; abra o F12 num site qualquer."],
    ["20 min", "Prática", "O palpite que não acertava."],
    ["5 min", "Fechamento", "Monte com a turma o roteiro para caçar erros."]
  ],
  preparo: "<p>Abra um site com o F12 antes da aula para mostrar a aba Console.</p>",
  erros: [
    ["não acha a diferença entre serra e serra com espaço", "Peça para mostrar entre colchetes: o espaço aparece antes do colchete final."],
    ["muda o palpite em vez de limpar", "O desafio pede para não mudar o que o jogador digitou: crie outra variável."],
    ["escreve toUppercase", "O nome certo é toUpperCase, com C maiúsculo."],
    ["procura o console.log na tela do jogo", "Ele aparece na faixa preta embaixo do resultado."]
  ],
  conversa: ["Por que é melhor investigar o erro do que trocar o código ao acaso?"],
  conexoes: [
    ["Ciências", "Método científico: hipótese, observação e teste."],
    ["Matemática", "Conferência de contas passo a passo."],
    ["Língua Portuguesa", "Revisão de texto: espaços e maiúsculas também mudam o sentido."]
  ],
  segmentos: [
    ["Anos iniciais", "Brincadeira do detetive: achar a diferença entre duas palavras quase iguais."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Use o F12 para ver os erros de um site de verdade e discuta as mensagens em inglês."],
    ["Formação de professores", "Discuta o erro como parte da aprendizagem e o registro do processo."]
  ]
},

"u2-funcoes": {
  resumo: "Funções com calma, antes da função avaliar do jogo. A diferença entre devolver (return) e mostrar é a principal dificuldade e merece exemplos.",
  plano: [
    ["10 min", "Máquina de função", "Um estudante é a máquina \"dobro\": recebe um número num papel e devolve outro papel com a resposta. A turma decide o que fazer com a resposta."],
    ["10 min", "Leitura", "Os três pedaços de uma função e a diferença entre devolver e mostrar."],
    ["20 min", "Prática", "Minhas primeiras funções."],
    ["5 min", "Fechamento", "Leitura de código: quanto dá metade(10) + metade(4)?"]
  ],
  preparo: "<p>Papéis pequenos para a máquina de função.</p>",
  erros: [
    ["usa escreva dentro da função em vez de return", "A função precisa devolver: troque escreva por return."],
    ["esquece o return", "Sem return, o resultado é undefined."],
    ["escreve o return antes do laço terminar", "O return encerra a função: coloque depois do laço."],
    ["compara a letra minúscula com AEIOU", "As palavras do jogo estão em maiúsculas; a função espera letras maiúsculas."]
  ],
  conversa: ["Que tarefas do dia a dia são \"funções\" que recebem algo e devolvem um resultado? (caixa eletrônico, calculadora, máquina de café)"],
  conexoes: [
    ["Matemática", "Funções: entrada, regra e saída; f(x) = 2x."],
    ["Língua Portuguesa", "Verbos de comando e textos instrucionais com nome (receitas)."],
    ["Física", "Fórmulas como funções: velocidade a partir de distância e tempo."]
  ],
  segmentos: [
    ["Anos iniciais", "Só a máquina de função com papéis."],
    ["Anos finais", "Lição completa."],
    ["Ensino Médio e EJA", "Relacione com funções da Matemática e escreva funções com mais de um parâmetro."],
    ["Formação de professores", "Discuta a decomposição de problemas em partes como estratégia de ensino."]
  ]
}
,
"u6-l1": {
  resumo: "Abrir a estrutura de pastas de um jogo real e reconhecer o que cada arquivo faz. Mostra que um projeto grande é feito das mesmas peças das práticas.",
  plano: [["10 min", "Explorar", "Em duplas, abrir o jogo Onde fica? e, com Ctrl+U, ver o código da página; listar os arquivos que aparecem nos links."], ["15 min", "Leitura", "A árvore de pastas e a tabela de arquivos."], ["15 min", "Caça ao arquivo", "O professor descreve uma mudança (cor, número de rodadas, uma dica) e as duplas dizem qual arquivo abririam."], ["5 min", "Fechamento", "Por que todo projeto precisa de um README?"]],
  preparo: "<p>Computadores com o site do Atlas aberto. Se possível, mostre o repositório no GitHub projetado.</p>",
  erros: [["acha que tudo fica num arquivo só", "Volte às três caixinhas das práticas: o projeto real só tem mais arquivos de cada tipo."], ["confunde config.js com style.css", "Visual é CSS; números do funcionamento ficam no config."]],
  conversa: ["Como vocês organizam os arquivos de um trabalho escolar? Que nomes de pasta ajudariam um colega a achar tudo?"],
  conexoes: [["Língua Portuguesa", "O README como gênero textual instrucional."], ["Qualquer disciplina", "Organização de arquivos de projetos e trabalhos em grupo."]],
  segmentos: [["Anos iniciais", "Arrumar uma pasta física com divisórias como analogia."], ["Anos finais", "Lição completa."], ["Ensino Médio e EJA", "Escrever um README para um projeto da própria turma."], ["Formação de professores", "Organização da pasta da disciplina no Drive com a mesma lógica."]]
},
"u6-l2": {
  resumo: "Relacionar dados geográficos reais (shapefile, MDE) com o que aparece nos jogos. É a lição que mais conversa com Geografia, Matemática e Ciências.",
  plano: [["10 min", "Comparar", "Projetar a página do Atlas com o mapa de localidades e o jogo Onde fica? lado a lado."], ["15 min", "Leitura", "Vetor e matriz; do shapefile ao caminho SVG."], ["15 min", "Relevo", "Na Expedição, observar onde a Lontrilha sobe e comparar com o mapa hipsométrico do Atlas."], ["5 min", "Fechamento", "Quiz."]],
  preparo: "<p>Atlas impresso ou em PDF aberto nas páginas de localidades e relevo. Expedição Macacu aberta (modo celular se os computadores forem fracos).</p>",
  erros: [["acha que o mapa foi desenhado à mão", "Mostre o começo do caminho da localidade Agrobrasil: são números calculados a partir de coordenadas."], ["confunde vetor e imagem", "Pergunte: guarda contorno ou guarda um valor em cada quadradinho?"]],
  conversa: ["O que se perde quando um mapa é simplificado? Isso pode mudar a resposta do jogo?"],
  conexoes: [["Geografia", "Cartografia: escala, projeção, generalização, dados vetoriais e matriciais."], ["Matemática", "Coordenadas, proporção e escala."], ["Ciências", "Relevo e bacias hidrográficas."], ["Arte", "Simplificação de formas."]],
  segmentos: [["Anos iniciais", "Comparar uma foto aérea com um desenho simplificado do mesmo lugar."], ["Anos finais", "Lição completa."], ["Ensino Médio e EJA", "Apresentar o QGIS e abrir um shapefile do município."], ["Formação de professores", "Uso dos mapas do Atlas como fonte de dados para projetos."]]
},
"u6-l3": {
  resumo: "Diferenciar o armazenamento local do armazenamento na internet e entender por que as regras de segurança ficam no servidor.",
  plano: [["10 min", "Dramatização", "Um estudante é o porteiro do ranking com uma lista de regras; os colegas entregam papéis com partidas, algumas impossíveis."], ["15 min", "Leitura", "localStorage x banco on-line; as regras do Onde fica?."], ["15 min", "Ler regras", "Em duplas, inventar partidas e decidir se o porteiro aceita."], ["5 min", "Fechamento", "Quiz de leitura."]],
  preparo: "<p>Papéis com partidas válidas e impossíveis para a dramatização.</p>",
  erros: [["acha que esconder o botão protege o ranking", "Tudo no navegador pode ser mudado; só o servidor protege."], ["acha que o Firebase vê tudo do computador", "Ele só recebe o que o jogo envia: nome, turma, acertos, tempo."]],
  conversa: ["Que dados um jogo escolar precisa guardar? Quais não deveria guardar nunca?"],
  conexoes: [["Educação digital", "Privacidade e dados pessoais (LGPD)."], ["Matemática", "Desigualdades e condições lógicas (e, ou)."], ["Sociologia e Filosofia", "Regras, confiança e trapaça em comunidades."]],
  segmentos: [["Anos iniciais", "Só a dramatização do porteiro."], ["Anos finais", "Lição completa."], ["Ensino Médio e EJA", "Ler o arquivo firestore.rules completo de um jogo."], ["Formação de professores", "Cuidados com dados de estudantes em ferramentas on-line."]]
},
"u6-l4": {
  resumo: "Mostrar a separação entre conteúdo e código usando a planilha que atualiza o site do Atlas.",
  plano: [["10 min", "Observar", "Mostrar uma notícia do site e a linha correspondente na planilha (projetada)."], ["15 min", "Leitura", "Planilha, CSV, site.js e reserva em JSON."], ["15 min", "Projeto no papel", "Em grupos, planejar um quiz da escola cujas perguntas viriam de uma planilha: que colunas ela teria?"], ["5 min", "Fechamento", "Quiz."]],
  preparo: "<p>Se não for possível mostrar a planilha real, use uma planilha de exemplo com as mesmas colunas.</p>",
  erros: [["acha que a planilha é o site", "A planilha só guarda o texto; quem monta a página é o código."], ["não entende para que serve o CSV", "Mostre a mesma tabela como texto com vírgulas."]],
  conversa: ["Que partes do site da escola poderiam ser atualizadas por uma planilha?"],
  conexoes: [["Matemática", "Tabelas, linhas e colunas."], ["Tecnologia", "Google Planilhas: publicar na web."], ["Qualquer disciplina", "Bancos de questões em planilha."]],
  segmentos: [["Anos iniciais", "Montar uma tabela de figurinhas e ver que cada linha vira um cartão."], ["Anos finais", "Lição completa."], ["Ensino Médio e EJA", "Publicar uma planilha como CSV e abrir o link no navegador."], ["Formação de professores", "Planilhas compartilhadas como banco de atividades da rede."]]
},
"u6-l5": {
  resumo: "Apresentar o versionamento (commits e histórico) e o caminho do repositório até o celular de quem joga.",
  plano: [["10 min", "Linha do tempo", "Mostrar o histórico de commits do site do Atlas; a turma escolhe um e adivinha o que mudou."], ["15 min", "Leitura", "Commit, GitHub Pages, domínio e aplicativo instalável."], ["15 min", "Mensagens", "Em duplas, reescrever mensagens de commit ruins para que digam o que muda para quem usa."], ["5 min", "Fechamento", "Instalar um jogo do Atlas no celular (se permitido)."]],
  preparo: "<p>Repositório do site aberto no GitHub. Lista de mensagens ruins (\"ajustes\", \"teste\", \"agora vai\").</p>",
  erros: [["acha que o commit apaga a versão antiga", "O histórico guarda todas as versões."], ["confunde domínio com hospedagem", "Domínio é o nome; o GitHub Pages é onde os arquivos ficam."]],
  conversa: ["Vocês já perderam um trabalho por salvar por cima? Como um histórico teria ajudado?"],
  conexoes: [["História", "Fontes e registros: o histórico como documento."], ["Língua Portuguesa", "Escrita concisa e objetiva."], ["Tecnologia", "Histórico de versões do Google Documentos."]],
  segmentos: [["Anos iniciais", "Comparar com um diário de bordo da turma."], ["Anos finais", "Lição completa."], ["Ensino Médio e EJA", "Criar um repositório e fazer commits de uma página simples."], ["Formação de professores", "Histórico de versões nos documentos compartilhados da escola."]]
},
"u6-l6": {
  resumo: "Discutir o uso responsável de IA na programação: o que ela faz bem, onde erra e qual é o papel de quem pede.",
  plano: [["10 min", "Provocação", "Mostrar um trecho de jogo do Atlas e contar que foi feito com IA. Pergunta: então para que aprender?"], ["15 min", "Leitura", "Tabela do que a IA faz e do que a pessoa precisa fazer; um bom pedido."], ["15 min", "Reescrever pedidos", "Em grupos, transformar pedidos vagos em pedidos com objetivo, contexto, limites e forma de conferir."], ["5 min", "Fechamento", "Roda de conversa sobre autoria e dados pessoais."]],
  preparo: "<p>Não é obrigatório usar uma IA na aula. Se usar, siga as regras da escola e da rede, e não cole dados pessoais de estudantes.</p>",
  erros: [["acha que a IA sempre acerta", "Mostre que perguntar de novo à mesma IA não é conferir: compare com o Atlas ou com o IBGE."], ["acha que usar IA é trapaça em qualquer caso", "Discuta transparência: dizer como foi usada e conferir o resultado."]],
  conversa: ["Quem é o autor de um jogo feito com ajuda de IA?", "Que informações nunca devemos colar numa conversa com IA?"],
  conexoes: [["Filosofia e Sociologia", "Autoria, ética e trabalho."], ["Língua Portuguesa", "Clareza e precisão em textos instrucionais."], ["Qualquer disciplina", "Checagem de fontes, como na educação midiática."]],
  segmentos: [["Anos iniciais", "Só a conversa sobre conferir informações."], ["Anos finais", "Lição completa."], ["Ensino Médio e EJA", "Comparar a resposta da IA com uma fonte oficial em um tema da disciplina."], ["Formação de professores", "Combinados da escola sobre IA nas atividades e avaliações."]]
},
"u7-l1": { resumo: "Jogar o Olhares de Macacu e decompor o jogo em problemas menores, que serão as lições da unidade.", plano: [["10 min", "Jogar", "Em duplas, um nível do Olhares de Macacu (atlasmacacu.com.br/olhares)."], ["15 min", "Decompor", "Listar no quadro o que o jogo faz e ligar cada item a uma ideia de programação (tabela da lição)."], ["10 min", "Relembrar", "Revisar rapidamente listas, laços, funções e eventos."], ["5 min", "Fechamento", "Quiz."]], preparo: "<p>Laboratório ou tablets com o Olhares de Macacu aberto. Atlas impresso na página dos patrimônios, se possível.</p>", erros: [["quer começar a programar logo", "Mostre que planejar é parte do trabalho: a tabela vira o roteiro da unidade."]], conversa: ["Que patrimônio da foto vocês conhecem? Onde fica no mapa do Atlas?"], conexoes: [["Geografia e História", "Patrimônios do município como ponto de partida."], ["Arte", "Fotografia e enquadramento."]], segmentos: [["Anos iniciais", "Só jogar e conversar sobre as fotos."], ["Anos finais", "Lição completa."], ["Ensino Médio e EJA", "Comparar com outros quebra-cabeças digitais."], ["Formação de professores", "Usar o jogo com o Atlas impresso numa aula sobre patrimônio."]] },
"u7-l2": { resumo: "Posicionamento absoluto controlado por JavaScript.", plano: [["10 min", "Demonstração", "Mudar left e top no inspetor do navegador ou no editor da lição."], ["25 min", "Prática", "A função mover."], ["10 min", "Leitura", "Quiz de leitura de código."]], preparo: "<p>Nada especial.</p>", erros: [["esqueceu o px", "style.left precisa de texto com unidade: x + \"px\"."], ["a peça vai para o canto da página", "Falta position: relative na mesa."]], conversa: ["Onde mais vocês veem coisas posicionadas por coordenadas? (Mapas, gráficos, o plano cartesiano.)"], conexoes: [["Matemática", "Coordenadas e plano cartesiano (o eixo y cresce para baixo na tela)."], ["Geografia", "Coordenadas geográficas e de tela."]], segmentos: [["Anos iniciais", "Brincar de mover a peça mudando os números."], ["Anos finais", "Lição completa."], ["Ensino Médio e EJA", "Discutir por que o y cresce para baixo."], ["Formação de professores", "Ligar com a leitura de coordenadas no Atlas."]] },
"u7-l3": { resumo: "Eventos de ponteiro, que unificam mouse, toque e caneta.", plano: [["10 min", "Explorar", "Mexer o mouse ou o dedo sobre a área e observar os números."], ["25 min", "Prática", "O placar do dedo."], ["10 min", "Conversa", "Por que o mesmo código funciona no tablet e no computador."]], preparo: "<p>Se houver tablets, teste nos dois aparelhos.</p>", erros: [["usou click em vez de pointerdown", "click só acontece depois de soltar; pointerdown é no momento em que encosta."], ["no tablet a página rola", "touch-action: none no CSS da área."]], conversa: ["Que jogos de celular vocês conhecem que usam arrastar?"], conexoes: [["Educação física", "Coordenação motora fina: precisão do gesto."]], segmentos: [["Anos iniciais", "Contar toques."], ["Anos finais", "Lição completa."], ["Ensino Médio e EJA", "Comparar clientX e offsetX."], ["Formação de professores", "Acessibilidade: alvos grandes para o toque."]] },
"u7-l4": { resumo: "O algoritmo de arrastar: estado, deslocamento inicial e movimento.", plano: [["10 min", "Desplugado", "Um estudante arrasta um papel na mesa; a turma descreve os passos."], ["25 min", "Prática", "A peça que acompanha o dedo."], ["10 min", "Leitura", "Quiz com a conta do dx."]], preparo: "<p>Uma folha recortada como peça para a atividade desplugada.</p>", erros: [["a peça pula para debaixo do dedo", "Falta usar dx e dy."], ["a peça para quando o dedo sai dela", "O pointermove precisa estar no document."], ["a peça continua seguindo depois de soltar", "Falta arrastando = false no pointerup."]], conversa: ["Por que guardar a distância entre o dedo e a peça?"], conexoes: [["Matemática", "Diferença entre posições e deslocamento."]], segmentos: [["Anos iniciais", "Só a atividade desplugada."], ["Anos finais", "Lição completa."], ["Ensino Médio e EJA", "Versão com várias peças."], ["Formação de professores", "Arrastar como interação em atividades de qualquer disciplina."]] },
"u7-l5": { resumo: "Encaixe com tolerância usando Math.abs.", plano: [["10 min", "Conversa", "Por que o jogo aceita uma folga?"], ["25 min", "Prática", "Encaixe no tracejado."], ["10 min", "Experimento", "Mudar TOL e discutir a dificuldade."]], preparo: "<p>Nada especial.</p>", erros: [["só testa a horizontal", "As duas distâncias precisam estar dentro da folga (&&)."], ["a peça encaixa mas continua solta", "Após encaixar, mover para o alvo exato e bloquear o pointerdown."]], conversa: ["Qual a folga ideal para crianças pequenas? E para um desafio difícil?"], conexoes: [["Matemática", "Valor absoluto e margem de erro."], ["Ciências", "Tolerância em medições."]], segmentos: [["Anos iniciais", "Mudar o TOL e jogar."], ["Anos finais", "Lição completa."], ["Ensino Médio e EJA", "Distância euclidiana com Math.hypot."], ["Formação de professores", "Ajuste de dificuldade em jogos educativos."]] },
"u7-l6": { resumo: "Recorte de imagem com background-position e laços aninhados.", plano: [["10 min", "Desplugado", "Uma moldura de papel sobre uma foto impressa: mover a foto, não a moldura."], ["25 min", "Prática", "A foto em 12 pedaços."], ["10 min", "Leitura", "Quiz de background-position."]], preparo: "<p>Uma foto impressa e uma moldura de papel. Atlas impresso na página de patrimônios.</p>", erros: [["a foto aparece inteira e pequena", "Falta background-size igual ao tamanho do quadro."], ["pedaços trocados", "Horizontal primeiro (coluna), depois vertical (linha), e com sinal negativo."]], conversa: ["Onde fica a Pedra do Faraó? Que outros patrimônios dariam bons quebra-cabeças?"], conexoes: [["Matemática", "Linhas e colunas, multiplicação (3 × 4 = 12)."], ["Arte", "Recorte e composição de imagens."]], segmentos: [["Anos iniciais", "Atividade desplugada com a moldura."], ["Anos finais", "Lição completa."], ["Ensino Médio e EJA", "Calcular TAM a partir do tamanho da foto."], ["Formação de professores", "Fotos da própria escola em quebra-cabeças."]] },
"u7-l7": { resumo: "Embaralhamento justo (Fisher-Yates).", plano: [["10 min", "Desplugado", "Embaralhar cartas numeradas trocando do fim para o começo."], ["20 min", "Prática", "A ordem bagunçada."], ["10 min", "Conversa", "O que é um sorteio justo?"]], preparo: "<p>Cartas numeradas de 1 a 6.</p>", erros: [["devolve a lista sem embaralhar", "O laço precisa ir do fim (lista.length - 1) até 1."], ["sorteia fora da lista", "Math.floor(Math.random() * (i + 1)) vai de 0 até i."]], conversa: ["Por que embaralhar do fim para o começo?"], conexoes: [["Matemática", "Probabilidade e permutações."]], segmentos: [["Anos iniciais", "Só a atividade com cartas."], ["Anos finais", "Lição completa."], ["Ensino Médio e EJA", "Comparar com sort(() => Math.random() - 0.5) e discutir o viés."], ["Formação de professores", "Sorteios justos de grupos e questões."]] },
"u7-l8": { resumo: "Projeto integrador com andaime reduzido: o quebra-cabeça completo.", plano: [["10 min", "Planejar", "As duplas escrevem o plano em português, etapa por etapa."], ["60 min", "Construir", "Uma etapa por vez, testando sempre."], ["20 min", "Testar", "Trocar de computador com outra dupla e jogar."], ["10 min", "Diário de bordo", "O que travou e como resolveram."]], preparo: "<p>Duas aulas. Deixe as lições anteriores abertas para consulta.</p>", erros: [["tenta escrever tudo de uma vez", "Volte ao plano: uma etapa por vez."], ["várias peças se mexem juntas", "Guardar qual peça está sendo arrastada (atual = e.target)."], ["a mensagem aparece cedo", "Conferir se todas as peças têm a classe certa."]], conversa: ["Que foto do município vocês usariam? Quem tirou a foto e como dar o crédito?"], conexoes: [["História e Geografia", "Pesquisar o patrimônio da foto escolhida."], ["Língua Portuguesa", "Diário de bordo e créditos de imagem."]], segmentos: [["Anos iniciais", "Jogar o projeto pronto dos colegas."], ["Anos finais", "Projeto completo em duplas."], ["Ensino Médio e EJA", "Personalizações avançadas: cronômetro, recorde, peças que giram."], ["Formação de professores", "Um quebra-cabeça com fotos da própria escola."]] },
"u8-l1": { resumo: "Jogar o Não me Toque! e traduzir as regras para condições.", plano: [["10 min", "Jogar", "Tutorial e primeiro nível."], ["15 min", "Regras", "Cada dupla escreve as regras com as próprias palavras."], ["15 min", "Decompor", "Ligar cada regra a uma lição (tabela)."], ["5 min", "Fechamento", "Quizzes."]], preparo: "<p>Laboratório ou tablets com o jogo aberto.</p>", erros: [["acha que a diagonal pode", "Releia a regra: não podem se tocar, nem na diagonal."]], conversa: ["Qual foi a estratégia de vocês para começar?"], conexoes: [["Matemática", "Raciocínio lógico e dedução."], ["Língua Portuguesa", "Escrever regras claras e sem ambiguidade."]], segmentos: [["Anos iniciais", "Jogar o tutorial em dupla."], ["Anos finais", "Lição completa."], ["Ensino Médio e EJA", "Explicar as técnicas de raciocínio usadas."], ["Formação de professores", "Jogos de lógica para aquecer aulas."]] },
"u8-l2": { resumo: "Matrizes como listas de listas e desenho com laços aninhados.", plano: [["10 min", "Desplugado", "Tabuleiro em papel quadriculado com números de região."], ["25 min", "Prática", "Desenhe o tabuleiro."], ["10 min", "Leitura", "Quiz REG[2][0]."]], preparo: "<p>Papel quadriculado e lápis de cor.</p>", erros: [["confunde linha e coluna", "Primeiro colchete é a linha (de cima para baixo), segundo é a coluna."], ["casas fora de ordem", "O laço de fora é o das linhas."]], conversa: ["Onde mais aparecem tabelas de linhas e colunas? (Planilhas, mapas em grade, bancos de dados.)"], conexoes: [["Matemática", "Matrizes e tabelas de dupla entrada."], ["Geografia", "Mapas em grade (como a Unidade 5)."]], segmentos: [["Anos iniciais", "Pintar o tabuleiro em papel."], ["Anos finais", "Lição completa."], ["Ensino Médio e EJA", "Ligar com matrizes da Matemática."], ["Formação de professores", "Tabelas de dupla entrada em atividades."]] },
"u8-l3": { resumo: "Estado separado do desenho; ciclo com o operador resto.", plano: [["10 min", "Explorar", "Clicar no jogo real e observar o ciclo."], ["25 min", "Prática", "Toque, toque, Lontrilha."], ["10 min", "Leitura", "Quiz do resto."]], preparo: "<p>Nada especial.</p>", erros: [["muda o desenho mas não a grade", "A grade marcas é a memória do jogo; o desenho só mostra o que está nela."], ["ciclo não volta para vazio", "Use (m + 1) % 3."], ["clique conta duas vezes", "Ponha o evento num lugar só: nas casas ou no #tab."]], conversa: ["Onde mais um número dá a volta? (Relógio, dias da semana.)"], conexoes: [["Matemática", "Resto da divisão e aritmética do relógio."]], segmentos: [["Anos iniciais", "Brincar com o ciclo."], ["Anos finais", "Lição completa."], ["Ensino Médio e EJA", "Generalizar para k estados."], ["Formação de professores", "Separar dados e apresentação em planilhas."]] },
"u8-l4": { resumo: "Funções de contagem por linha, coluna e região.", plano: [["10 min", "Desplugado", "Contar fichas numa linha, coluna e cor do tabuleiro de papel."], ["25 min", "Prática", "Os contadores."], ["10 min", "Leitura", "Quiz com REG e teste."]], preparo: "<p>Tabuleiro de papel com fichas.</p>", erros: [["conta os × também", "Compare com === 2."], ["contarRegiao com um laço só", "A região espalha pelo tabuleiro: precisa dos dois laços."]], conversa: ["Por que testar funções com tabuleiros inventados?"], conexoes: [["Matemática", "Contagem condicionada."]], segmentos: [["Anos iniciais", "Contagem com fichas."], ["Anos finais", "Lição completa."], ["Ensino Médio e EJA", "Escrever uma função genérica contar(marcas, condição)."], ["Formação de professores", "Contar com filtros em planilhas (CONT.SE)."]] },
"u8-l5": { resumo: "Vizinhança de 8 casas com tratamento de bordas.", plano: [["10 min", "Desplugado", "Uma moeda no tabuleiro: quais casas encostam?"], ["25 min", "Prática", "Alguém encostando?"], ["10 min", "Leitura", "Quiz do canto."]], preparo: "<p>Tabuleiro de papel e uma moeda.</p>", erros: [["erro ao olhar fora do tabuleiro", "Pule l2 ou c2 fora de 0 até N - 1 antes de ler a grade."], ["acusa a própria casa", "Pule dl = 0 e dc = 0."]], conversa: ["Quantas vizinhas tem uma casa do meio? E da borda? E do canto?"], conexoes: [["Matemática", "Vizinhança e combinações de deslocamentos."], ["Ciências", "Autômatos celulares (jogo da vida) como curiosidade."]], segmentos: [["Anos iniciais", "Contar vizinhas no papel."], ["Anos finais", "Lição completa."], ["Ensino Médio e EJA", "Vizinhança de 4 contra 8."], ["Formação de professores", "Raciocínio espacial em mapas."]] },
"u8-l6": { resumo: "Composição de funções para validar a solução completa.", plano: [["10 min", "Planejar", "Listar todos os motivos para dizer não."], ["25 min", "Prática", "Venceu?"], ["10 min", "Conversa", "Quiz sobre dedução."]], preparo: "<p>Nada especial.</p>", erros: [["devolve true cedo demais", "Só devolva true depois de testar tudo; o false pode sair no meio."], ["esquece as regiões", "Teste linha, coluna e região no mesmo laço."]], conversa: ["Como o jogo sabe que uma fase tem uma solução só?"], conexoes: [["Matemática", "Lógica: e, ou, não; contraexemplos."], ["Filosofia", "Argumentação: um contraexemplo derruba uma afirmação."]], segmentos: [["Anos iniciais", "Conferir tabuleiros prontos no papel."], ["Anos finais", "Lição completa."], ["Ensino Médio e EJA", "Contar soluções com força bruta."], ["Formação de professores", "Critérios claros de avaliação, como regras verificáveis."]] },
"u8-l7": { resumo: "Recursão com retrocesso (backtracking), lição de desafio extra.", plano: [["15 min", "Desplugado", "Árvore de tentativas no quadro com N = 4."], ["20 min", "Prática", "Complete o gerador."], ["10 min", "Conversa", "Semente e fases iguais para todos."]], preparo: "<p>Quadro para desenhar a árvore. Opcional: pode ficar para os mais adiantados.</p>", erros: [["acha que a função não para", "O caso l === N encerra a recursão."], ["esquece de desfazer", "usada[c] = false ao voltar atrás."]], conversa: ["Labirintos, sudoku e roteiros de viagem: onde mais se tenta e volta atrás?"], conexoes: [["Matemática", "Problema das N rainhas, combinatória."]], segmentos: [["Anos iniciais", "Não recomendado."], ["Anos finais", "Opcional para quem terminou antes."], ["Ensino Médio e EJA", "Lição completa e problema das 8 rainhas."], ["Formação de professores", "Pensamento computacional: tentativa e erro organizada."]] },
"u8-l8": { resumo: "Projeto integrador com andaime reduzido: o desafio 5 × 5 completo.", plano: [["10 min", "Planejar", "Plano em português."], ["60 min", "Construir", "Reaproveitar as lições 2 a 6."], ["20 min", "Testar", "Trocar de computador e resolver o desafio do colega."], ["10 min", "Diário de bordo", "Registro do processo."]], preparo: "<p>Duas aulas. Lições anteriores abertas.</p>", erros: [["não vence com a solução", "Teste resolvido com o Console e confira cada regra separadamente."], ["vence com posições erradas", "Faltou alguma regra em resolvido."]], conversa: ["Que temas do município dariam um tabuleiro? (Distritos, bacias, unidades de conservação.)"], conexoes: [["Geografia", "Regiões como recortes do território."], ["Matemática", "Lógica e dedução."]], segmentos: [["Anos iniciais", "Resolver o desafio dos colegas."], ["Anos finais", "Projeto completo."], ["Ensino Médio e EJA", "Lista de fases e destaque de erros."], ["Formação de professores", "Criar desafios lógicos com conteúdos da disciplina."]] },
"u9-l1": {"resumo": "Análise do jogo de referência: a pista como sequência de fileiras de dados.", "plano": [["10 min", "Jogar", "Corre, Lontrilha! no celular ou tablet."], ["15 min", "Desplugado", "Desenhar uma fase em papel quadriculado com . X G e trocar com a dupla."], ["10 min", "Quiz", "Ler a fase em texto."]], "preparo": "<p>Papel quadriculado. O jogo roda bem em celulares; no laboratório, abra em janela estreita.</p>", "erros": [["acha que o jogo real é igual", "O real sorteia fileiras e é 3D; o nosso é uma versão didática, em 2D e com fase fixa."]], "conversa": ["Que outros jogos guardam fases como texto ou desenho? (Labirintos, jogos de plataforma.)"], "conexoes": [["Geografia", "A Estrada de Ferro de Cantagalo e a história do município (Atlas, p. 39)."], ["Matemática", "Coordenadas em grade."]], "segmentos": [["Anos iniciais", "Jogar e conversar; partes guiadas pelo professor."], ["Anos finais", "Prática completa."], ["Ensino Médio e EJA", "Prática completa e o Vá além."], ["Formação de professores", "Adaptar a ideia para a própria disciplina."]]},
"u9-l2": {"resumo": "Percorrer lista de strings com índice duplo; gerar elementos a partir dos dados.", "plano": [["10 min", "Exposição", "FASE[k][t] no Console."], ["25 min", "Prática", "Contar e desenhar o mapa."], ["10 min", "Leitura", "Quiz do índice."]], "preparo": "<p>Nada especial.</p>", "erros": [["conta a mais ou a menos", "Confira os limites: k vai até FASE.length - 1 e t até 2."], ["mapa de cabeça para baixo", "O laço do mapa começa na última linha: k = FASE.length - 1; k >= 0; k--."]], "conversa": ["Por que a largada fica embaixo no mapa?"], "conexoes": [["Matemática", "Contagem com dois laços (produto cartesiano)."]], "segmentos": [["Anos iniciais", "Jogar e conversar; partes guiadas pelo professor."], ["Anos finais", "Prática completa."], ["Ensino Médio e EJA", "Prática completa e o Vá além."], ["Formação de professores", "Adaptar a ideia para a própria disciplina."]]},
"u9-l3": {"resumo": "Renderização a partir dos dados; transformação de coordenadas do mundo para a tela.", "plano": [["10 min", "Desplugado", "Uma tira de papel com a fase passando por baixo de uma janela recortada."], ["25 min", "Prática", "Desenhar a pista."], ["10 min", "Leitura", "Quiz da altura."]], "preparo": "<p>Uma tira de papel com a fase e um cartão com uma janela recortada ajudam muito a entender o dist.</p>", "erros": [["tudo desenhado na mesma altura", "Faltou usar k no cálculo de y."], ["a pista anda para o lado errado", "Confira o sinal: y = Y_LONTRA - (k * CEL - dist)."]], "conversa": ["Por que não desenhar o que está fora da tela?"], "conexoes": [["Matemática", "Translação e referencial."], ["Física", "Movimento relativo: quem anda, a Lontrilha ou a pista?"]], "segmentos": [["Anos iniciais", "Jogar e conversar; partes guiadas pelo professor."], ["Anos finais", "Prática completa."], ["Ensino Médio e EJA", "Prática completa e o Vá além."], ["Formação de professores", "Adaptar a ideia para a própria disciplina."]]},
"u9-l4": {"resumo": "Laço do jogo, estado discreto do trilho, limites com Math.max e Math.min, entrada por teclado e toque.", "plano": [["10 min", "Revisão", "O laço da Travessia (Unidade 4)."], ["25 min", "Prática", "A Lontrilha corre."], ["10 min", "Leitura", "Quiz do clamp."]], "preparo": "<p>No tablet, os botões ◀ ▶ substituem as setas.</p>", "erros": [["a Lontrilha some da pista", "Faltou limitar o trilho entre 0 e 2."], ["a pista não anda", "Confira se quadro chama requestAnimationFrame(quadro) no fim."]], "conversa": ["Que outros números do jogo precisam de limites?"], "conexoes": [["Matemática", "Intervalos e valores mínimo e máximo."]], "segmentos": [["Anos iniciais", "Jogar e conversar; partes guiadas pelo professor."], ["Anos finais", "Prática completa."], ["Ensino Médio e EJA", "Prática completa e o Vá além."], ["Formação de professores", "Adaptar a ideia para a própria disciplina."]]},
"u9-l5": {"resumo": "Colisão por consulta à grade; estados de fim de jogo.", "plano": [["10 min", "Desplugado", "Com a tira de papel: que casa está embaixo da Lontrilha agora?"], ["25 min", "Prática", "Bateu ou pegou?"], ["10 min", "Leitura", "Quiz da linha."]], "preparo": "<p>Nada especial.</p>", "erros": [["a goiaba conta várias vezes", "Troque a letra por \".\" logo depois de contar."], ["bate tarde demais", "Faltou somar CEL / 2 antes de dividir."]], "conversa": ["Por que consultar a grade é mais simples que comparar retângulos?"], "conexoes": [["Matemática", "Divisão inteira e arredondamento."]], "segmentos": [["Anos iniciais", "Jogar e conversar; partes guiadas pelo professor."], ["Anos finais", "Prática completa."], ["Ensino Médio e EJA", "Prática completa e o Vá além."], ["Formação de professores", "Adaptar a ideia para a própria disciplina."]]},
"u9-l6": {"resumo": "Interface gerada a partir dos dados; editar o estado e redesenhar.", "plano": [["10 min", "Exposição", "Mostrar o editor do jogo real (painel da equipe), se possível."], ["25 min", "Prática", "Editor de fases."], ["10 min", "Conversa", "Quem mais usa editores? (Mapas, jogos, sites.)"]], "preparo": "<p>Nada especial.</p>", "erros": [["o botão muda mas a fase não", "Mude fase[k][t] e depois chame montar(); o botão é só o desenho."], ["as linhas aparecem invertidas", "Monte da última linha para a primeira."]], "conversa": ["Qual a vantagem de redesenhar tudo a partir dos dados?"], "conexoes": [["Arte", "Desenho de fases como composição."]], "segmentos": [["Anos iniciais", "Jogar e conversar; partes guiadas pelo professor."], ["Anos finais", "Prática completa."], ["Ensino Médio e EJA", "Prática completa e o Vá além."], ["Formação de professores", "Adaptar a ideia para a própria disciplina."]]},
"u9-l7": {"resumo": "Serialização JSON, localStorage, validação de entrada e try/catch.", "plano": [["10 min", "Exposição", "JSON.stringify e JSON.parse no Console; provocar um erro de parse."], ["25 min", "Prática", "Guardar a fase."], ["10 min", "Conversa", "Por que nunca confiar em dados de fora?"]], "preparo": "<p>Nada especial.</p>", "erros": [["carregar quebra com texto estragado", "Coloque o JSON.parse dentro de try/catch."], ["aceita qualquer lista", "Confira cada linha com every: tamanho 3, só . X G e diferente de XXX."]], "conversa": ["Onde mais um programa recebe dados que podem estar errados? (Formulários, arquivos, internet.)"], "conexoes": [["Cidadania digital", "Segurança: validar o que vem de fora."]], "segmentos": [["Anos iniciais", "Jogar e conversar; partes guiadas pelo professor."], ["Anos finais", "Prática completa."], ["Ensino Médio e EJA", "Prática completa e o Vá além."], ["Formação de professores", "Adaptar a ideia para a própria disciplina."]]},
"u9-l8": {"resumo": "Projeto integrador com andaime reduzido: ligar editor, validação e jogo.", "plano": [["10 min", "Planejar", "Escrever jogar em português, passo a passo."], ["50 min", "Construir", "Ligar as peças e personalizar."], ["20 min", "Trocar fases", "Duplas trocam o texto de #saida e jogam a fase do colega."], ["10 min", "Diário de bordo", "Registro do processo."]], "preparo": "<p>Duas aulas.</p>", "erros": [["o jogo usa a fase antiga", "Depois de salvar, carregue de novo para a grade."], ["o jogo começa no meio", "Zere dist, trilho, goiabas e fim."]], "conversa": ["Que outros jogos do Atlas poderiam ter editor de fases?"], "conexoes": [["Geografia", "Fases com nomes de localidades e placas sobre o município."]], "segmentos": [["Anos iniciais", "Jogar e conversar; partes guiadas pelo professor."], ["Anos finais", "Prática completa."], ["Ensino Médio e EJA", "Prática completa e o Vá além."], ["Formação de professores", "Adaptar a ideia para a própria disciplina."]]},
"u10-l1": {"resumo": "Análise da ferramenta de referência: dados, filtros, cartões e mapa.", "plano": [["15 min", "Explorar", "Patrimônios no mapa e Participa, Macacu!"], ["15 min", "Conversa", "O mesmo dado aparece como lista, cartão e ponto."], ["10 min", "Quiz", "De onde vêm os dados."]], "preparo": "<p>Internet para abrir o site. Atlas impresso: capítulo de patrimônios.</p>", "erros": [["acha que os pontos são desenhados à mão", "Cada ponto vem de uma linha da planilha, com latitude e longitude."]], "conversa": ["Que lugares da sua localidade poderiam estar no mapa?"], "conexoes": [["Geografia", "Patrimônio material e natural do município."], ["História", "Ruínas, igrejas e engenhos como fontes."]], "segmentos": [["Anos iniciais", "Jogar e conversar; partes guiadas pelo professor."], ["Anos finais", "Prática completa."], ["Ensino Médio e EJA", "Prática completa e o Vá além."], ["Formação de professores", "Adaptar a ideia para a própria disciplina."]]},
"u10-l2": {"resumo": "Formato CSV; split em linhas e colunas; cabeçalho como chaves de objetos.", "plano": [["10 min", "Exposição", "Abrir um CSV no bloco de notas e na planilha."], ["25 min", "Prática", "Ler o CSV."], ["10 min", "Leitura", "Quiz do texto."]], "preparo": "<p>Opcional: uma planilha Google exportada como CSV.</p>", "erros": [["o cabeçalho vira um item", "Comece do índice 1: linhas.slice(1)."], ["números com aspas", "Tudo do CSV é texto; converta com Number quando precisar fazer conta."]], "conversa": ["E se um nome tiver vírgula?"], "conexoes": [["Matemática", "Tabelas e organização de dados."]], "segmentos": [["Anos iniciais", "Jogar e conversar; partes guiadas pelo professor."], ["Anos finais", "Prática completa."], ["Ensino Médio e EJA", "Prática completa e o Vá além."], ["Formação de professores", "Adaptar a ideia para a própria disciplina."]]},
"u10-l3": {"resumo": "fetch, Promise, async/await, resp.ok e try/catch.", "plano": [["10 min", "Exposição", "A ordem A, B, C do quiz, no Console."], ["25 min", "Prática", "Carregar os patrimônios."], ["10 min", "Conversa", "O que fazer quando a internet da escola cai?"]], "preparo": "<p>Funciona sem internet: o arquivo vem do próprio curso.</p>", "erros": [["lista vazia sem aviso", "Confira resp.ok e o catch."], ["esqueceu o await", "Sem await, você recebe uma promessa, não o texto."]], "conversa": ["Por que a página não trava enquanto o arquivo chega?"], "conexoes": [["Cidadania digital", "Acesso à internet nas escolas."]], "segmentos": [["Anos iniciais", "Jogar e conversar; partes guiadas pelo professor."], ["Anos finais", "Prática completa."], ["Ensino Médio e EJA", "Prática completa e o Vá além."], ["Formação de professores", "Adaptar a ideia para a própria disciplina."]]},
"u10-l4": {"resumo": "Array.filter com condições combinadas; normalização de texto; interface gerada a partir de objeto.", "plano": [["10 min", "Exposição", "sem(\"Japuíba\") no Console."], ["25 min", "Prática", "Tipos e busca."], ["10 min", "Leitura", "Quiz do filter."]], "preparo": "<p>Nada especial.</p>", "erros": [["a busca não acha com acento", "Compare sem(texto) com sem(busca)."], ["o botão Todos some", "Crie os botões depois do que já existe, com appendChild."]], "conversa": ["Que outros filtros seriam úteis? (Localidade, com foto, acessível.)"], "conexoes": [["Língua Portuguesa", "Acentuação e comparação de palavras."]], "segmentos": [["Anos iniciais", "Jogar e conversar; partes guiadas pelo professor."], ["Anos finais", "Prática completa."], ["Ensino Médio e EJA", "Prática completa e o Vá além."], ["Formação de professores", "Adaptar a ideia para a própria disciplina."]]},
"u10-l5": {"resumo": "Template strings com condicionais; map + join; crédito de imagens.", "plano": [["10 min", "Exposição", "Montar um cartão no Console."], ["25 min", "Prática", "Os cartões."], ["10 min", "Conversa", "Por que dar crédito às fotos?"]], "preparo": "<p>As fotos vêm do site do Atlas: sem internet, os cartões aparecem sem imagem.</p>", "erros": [["aparece \"undefined\"", "Confira o nome da coluna (foto, credito) e use ? : quando pode faltar."]], "conversa": ["innerHTML com dados de qualquer pessoa é seguro?"], "conexoes": [["Cidadania digital", "Direitos autorais e crédito."], ["Arte", "Composição de cartões."]], "segmentos": [["Anos iniciais", "Jogar e conversar; partes guiadas pelo professor."], ["Anos finais", "Prática completa."], ["Ensino Médio e EJA", "Prática completa e o Vá além."], ["Formação de professores", "Adaptar a ideia para a própria disciplina."]]},
"u10-l6": {"resumo": "Agregação com objeto contador; máximo; barras proporcionais.", "plano": [["10 min", "Desplugado", "Contar tipos de patrimônio com tracinhos no quadro."], ["25 min", "Prática", "O gráfico dos tipos."], ["10 min", "Conversa", "Por que há tantas cachoeiras?"]], "preparo": "<p>Atlas impresso: mapas de relevo e hidrografia.</p>", "erros": [["NaN na contagem", "Use (cont[k] || 0) + 1."], ["barras todas iguais", "A largura é valor / maior × 100, com %."]], "conversa": ["Que história os números contam sobre o município?"], "conexoes": [["Geografia", "Relevo, rios e lazer."], ["Matemática", "Proporção e porcentagem."]], "segmentos": [["Anos iniciais", "Jogar e conversar; partes guiadas pelo professor."], ["Anos finais", "Prática completa."], ["Ensino Médio e EJA", "Prática completa e o Vá além."], ["Formação de professores", "Adaptar a ideia para a própria disciplina."]]},
"u10-l7": {"resumo": "Projeção linear de latitude e longitude; círculos SVG; delegação de eventos.", "plano": [["10 min", "Exposição", "Latitude e longitude num globo ou no Atlas."], ["30 min", "Prática", "O mapa dos patrimônios."], ["10 min", "Comparar", "Mapa da turma × mapa de atrativos do Atlas."]], "preparo": "<p>Atlas impresso: mapa de atrativos.</p>", "erros": [["todos os pontos no mesmo lugar", "Converta com Number antes da conta."], ["mapa espelhado", "Na latitude, o y cresce para o sul: (NORTE - lat)."]], "conversa": ["Por que a regra de três funciona para um município, mas não para o mundo todo?"], "conexoes": [["Geografia", "Coordenadas geográficas e projeções."], ["Matemática", "Proporção e funções lineares."]], "segmentos": [["Anos iniciais", "Jogar e conversar; partes guiadas pelo professor."], ["Anos finais", "Prática completa."], ["Ensino Médio e EJA", "Prática completa e o Vá além."], ["Formação de professores", "Adaptar a ideia para a própria disciplina."]]},
"u10-l8": {"resumo": "Projeto integrador com dados produzidos pela turma.", "plano": [["30 min", "Coletar", "Saída de campo ou Google Maps."], ["50 min", "Construir", "Guia com filtro, cartões e mapa."], ["10 min", "Apresentar", "Cada grupo mostra o seu guia."]], "preparo": "<p>Duas ou três aulas. Combine o tema e cuide da privacidade (nada de casas de estudantes).</p>", "erros": [["ponto fora do mapa", "Latitude e longitude trocadas, ou sem o sinal de menos."]], "conversa": ["Os dados da turma poderiam ir para o Participa, Macacu!?"], "conexoes": [["Geografia", "Trabalho de campo e cartografia participativa."]], "segmentos": [["Anos iniciais", "Jogar e conversar; partes guiadas pelo professor."], ["Anos finais", "Prática completa."], ["Ensino Médio e EJA", "Prática completa e o Vá além."], ["Formação de professores", "Adaptar a ideia para a própria disciplina."]]},
"u11-l1": {"resumo": "Análise dos jogos de referência: estado compartilhado, salas, anfitrião e regras.", "plano": [["20 min", "Jogar", "Conquista de Macacu em equipes (ou modo local)."], ["10 min", "Conversa", "O que viaja entre os tablets?"], ["10 min", "Quiz", "Como os tablets ficam sabendo."]], "preparo": "<p>Sem internet: ?teste&local no Conquista, em duas abas.</p>", "erros": [["acha que os tablets se falam direto", "Todos falam com o banco, que avisa os outros."]], "conversa": ["Que jogos de tabuleiro poderiam virar jogos on-line?"], "conexoes": [["Geografia", "As 61 localidades e o Equilíbrio do Município."]], "segmentos": [["Anos iniciais", "Jogar e conversar; partes guiadas pelo professor."], ["Anos finais", "Prática completa."], ["Ensino Médio e EJA", "Prática completa e o Vá além."], ["Formação de professores", "Adaptar a ideia para a própria disciplina."]]},
"u11-l2": {"resumo": "Árvore JSON com caminhos; set; onValue; latência.", "plano": [["10 min", "Desplugado", "Um quadro de avisos: quem escreve e quem lê."], ["25 min", "Prática", "Recado de um tablet para o outro."], ["10 min", "Duas abas", "Abrir a lição em duas abas e ver as abas conversando."]], "preparo": "<p>Nada especial. A Sala de treino funciona sem internet.</p>", "erros": [["o recado só aparece num tablet", "Os dois precisam do onValue (a função ligar é chamada para os dois)."]], "conversa": ["O que acontece se a internet demorar mais?"], "conexoes": [["Física", "Tempo de transmissão de sinais."]], "segmentos": [["Anos iniciais", "Jogar e conversar; partes guiadas pelo professor."], ["Anos finais", "Prática completa."], ["Ensino Médio e EJA", "Prática completa e o Vá além."], ["Formação de professores", "Adaptar a ideia para a própria disciplina."]]},
"u11-l3": {"resumo": "push com chaves ordenadas por tempo; forEach; validação no cliente.", "plano": [["10 min", "Exposição", "set × push no quadro."], ["25 min", "Prática", "Chat da turma."], ["10 min", "Conversa", "Combinados para um chat de turma."]], "preparo": "<p>Nada especial.</p>", "erros": [["cada mensagem apaga a anterior", "Use push, não set."], ["mensagens repetidas na lista", "Limpe a lista (innerHTML = \"\") antes de desenhar de novo."]], "conversa": ["Por que textContent e não innerHTML num chat?"], "conexoes": [["Cidadania digital", "Convivência e segurança em chats."]], "segmentos": [["Anos iniciais", "Jogar e conversar; partes guiadas pelo professor."], ["Anos finais", "Prática completa."], ["Ensino Médio e EJA", "Prática completa e o Vá além."], ["Formação de professores", "Adaptar a ideia para a própria disciplina."]]},
"u11-l4": {"resumo": "Geração de códigos; leitura única com get; verificação de existência.", "plano": [["10 min", "Desplugado", "Quantos códigos de 4 letras existem? (24 × 24 × 24 × 24.)"], ["25 min", "Prática", "Criar e entrar."], ["10 min", "Leitura", "Quiz da chave calculada."]], "preparo": "<p>Nada especial.</p>", "erros": [["entra em sala que não existe", "Confira snap.exists() antes de gravar."], ["código com I ou O", "Use só as letras de LETRAS."]], "conversa": ["E se dois grupos sortearem o mesmo código?"], "conexoes": [["Matemática", "Princípio multiplicativo e probabilidade."]], "segmentos": [["Anos iniciais", "Jogar e conversar; partes guiadas pelo professor."], ["Anos finais", "Prática completa."], ["Ensino Médio e EJA", "Prática completa e o Vá além."], ["Formação de professores", "Adaptar a ideia para a própria disciplina."]]},
"u11-l5": {"resumo": "Estado compartilhado; validação local; update atômico; turnos.", "plano": [["10 min", "Desplugado", "Jogo da velha com uma ficha de \"vez\" que passa de mão em mão."], ["30 min", "Prática", "Conquista relâmpago."], ["10 min", "Conversa", "E se alguém trapacear?"]], "preparo": "<p>Nada especial.</p>", "erros": [["joga duas vezes seguidas", "Confira e.vez antes de gravar."], ["a vez não passa", "Grave a casa e a vez juntas, no mesmo update."]], "conversa": ["Quem deveria ser o juiz da partida?"], "conexoes": [["Geografia", "Localidades do município."], ["Matemática", "Estratégia em jogos de turnos."]], "segmentos": [["Anos iniciais", "Jogar e conversar; partes guiadas pelo professor."], ["Anos finais", "Prática completa."], ["Ensino Médio e EJA", "Prática completa e o Vá além."], ["Formação de professores", "Adaptar a ideia para a própria disciplina."]]},
"u11-l6": {"resumo": "Presença com onDisconnect; eleição determinística do anfitrião.", "plano": [["10 min", "Desplugado", "Fila do mais antigo: quem assume quando o líder sai?"], ["25 min", "Prática", "Quem assume?"], ["10 min", "Conversa", "Por que todos chegam à mesma resposta?"]], "preparo": "<p>Nada especial.</p>", "erros": [["ninguém assume", "Confira se cada tablet compara escolherAnfitriao com o próprio nome."], ["o jogador não some", "Faltou o onDisconnect ao entrar."]], "conversa": ["E se dois jogadores entrarem no mesmo milissegundo?"], "conexoes": [["Matemática", "Critérios de desempate."]], "segmentos": [["Anos iniciais", "Jogar e conversar; partes guiadas pelo professor."], ["Anos finais", "Prática completa."], ["Ensino Médio e EJA", "Prática completa e o Vá além."], ["Formação de professores", "Adaptar a ideia para a própria disciplina."]]},
"u11-l7": {"resumo": "Validação no servidor; regras por caminho; comparação com o Firebase.", "plano": [["10 min", "Exposição", "Abrir database.rules.json do Conquista no GitHub."], ["25 min", "Prática", "A regra do chat."], ["10 min", "Conversa", "Cliente × servidor: em quem confiar?"]], "preparo": "<p>Internet opcional para abrir o GitHub do Atlas.</p>", "erros": [["a regra deixa tudo", "Confira cada condição; o false pode sair no meio."], ["a regra não deixa nada", "Ao criar mensagem, antigo é null; compare autor com quem."]], "conversa": ["Que regras o chat da turma deveria ter?"], "conexoes": [["Cidadania digital", "Segurança, privacidade e responsabilidade."]], "segmentos": [["Anos iniciais", "Jogar e conversar; partes guiadas pelo professor."], ["Anos finais", "Prática completa."], ["Ensino Médio e EJA", "Prática completa e o Vá além."], ["Formação de professores", "Adaptar a ideia para a própria disciplina."]]},
"u11-l8": {"resumo": "Projeto integrador com andaime mínimo e migração para o Firebase.", "plano": [["15 min", "Planejar", "Escolher o jogo e escrever as regras em português."], ["60 min", "Construir", "Estado, jogada, desenho e regra."], ["30 min", "Firebase", "Com o professor, criar o projeto e trocar a Sala pelo Firebase."], ["15 min", "Jogar", "Testar com colegas em outros aparelhos."]], "preparo": "<p>Duas ou três aulas. Um projeto Firebase da escola, criado pelo professor (conta de maior de idade). Regras publicadas antes de compartilhar o endereço.</p>", "erros": [["funciona no treino e não no Firebase", "Confira o firebaseConfig, o login anônimo e as regras publicadas."], ["\"permission denied\" em tudo", "O banco começa bloqueado: escreva as regras para os caminhos do jogo."]], "conversa": ["Que cuidados tomar ao pôr um jogo da turma na internet?"], "conexoes": [["Cidadania digital", "Responsabilidade ao publicar."], ["Todas as disciplinas", "Quizzes e jogos com conteúdos da matéria."]], "segmentos": [["Anos iniciais", "Jogar e conversar; partes guiadas pelo professor."], ["Anos finais", "Prática completa."], ["Ensino Médio e EJA", "Prática completa e o Vá além."], ["Formação de professores", "Adaptar a ideia para a própria disciplina."]]}
};
