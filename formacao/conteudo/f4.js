/* Formação · Módulo 4 · Planejar com o Atlas (8 h) */
(function () {
const F = window.FORMACAO, S = F.site, A = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const MODELO = () => (F.modeloPlano && F.modeloPlano.startsWith("http")) ? A(F.modeloPlano, "modelo de plano de aula") : "modelo de plano de aula (a equipe envia o link)";
const seq = (titulo, meta, aulas, aval) => ({ t: "html", x: `<div class="recurso" style="--c:var(--lilas)"><h3 style="margin:0 0 6px">${titulo}</h3><p style="margin:0 0 8px">${meta}</p><div class="scroll"><table class="tab"><thead><tr><th>Aula</th><th>O que acontece</th><th>Livro · site · jogo</th></tr></thead><tbody>${aulas.map(a => `<tr><td><b>${a[0]}</b></td><td>${a[1]}</td><td>${a[2]}</td></tr>`).join("")}</tbody></table></div><p style="margin:8px 0 0"><b>Avaliação:</b> ${aval}</p></div>` });
CURSO.unidades.push({
  id: "f4", num: 4, cor: "lilas", tipo: "8 horas", carga: "8 h", titulo: "Planejar com o Atlas",
  medalha: { nome: "Planejador(a) do lugar", sigla: "F4" },
  resumo: "Do lugar ao currículo, os currículos a serviço do plano, a sequência didática que integra livro, site e jogo, três sequências comentadas e a Entrega 1: o plano de aula.",
  apresentacao: "<p>Agora é hora de juntar o que você estudou num plano. O módulo mostra como partir do lugar para chegar ao currículo, como usar os currículos sem deixar que eles engessem a aula, como montar uma sequência que integra o livro, o site e o jogo, e analisa quatro sequências completas, da Educação Infantil ao Ensino Médio. Termina com a sua primeira entrega: um <b>plano de aula</b> com o Atlas.</p>",
  fechamento: {
    pontos: ["O lugar dá sentido ao conteúdo e liga o currículo à vida da turma.", "Os currículos são referência, não roteiro: o plano parte do lugar e da turma, e as habilidades vêm para dar nome ao que se vai ensinar.", "Uma boa sequência alterna livro, site e jogo, e termina com registro.", "Interdisciplinar não é juntar disciplinas por obrigação: é partir de um problema do lugar que pede vários olhares.", "Avaliação, inclusão e plano B entram no planejamento desde o começo."],
    cola: [["Problema do lugar", "a pergunta que move a sequência"], ["Habilidades", "Atlas e os currículos (BNCC, RJ e Cachoeiras de Macacu)"], ["Livro → site → jogo → registro", "a espinha da sequência"], ["Evidência", "como saber que aprenderam"], ["Plano B", "sem internet, com o livro"]]
  },
  licoes: [
  { id: "f4-l1", titulo: "Do lugar ao currículo", estudo: 10, tarefa: 30, tarefaTxt: "transformar a ficha da situação da escola em perguntas de aula",
    resumo: "Como um problema do lugar vira o fio de uma sequência didática.",
    objetivos: ["Transformar observações do lugar em perguntas de investigação", "Ligar essas perguntas ao currículo"],
    blocos: [
      { t: "txt", x: "<p>Uma sequência com o Atlas começa por uma <b>pergunta do lugar</b>, não por uma página do livro. \"Por que o rio perto da escola enche tanto em fevereiro?\" leva ao clima, ao relevo, à bacia, à ocupação das margens, aos gráficos de chuva e à leitura de notícias: Geografia, Ciências, Matemática e Língua Portuguesa juntas, porque o problema pede. É isso que torna o trabalho interdisciplinar: o problema, não a soma de disciplinas.</p>" },
      { t: "tab", cab: ["Observação do lugar", "Pergunta de investigação", "Temas do Atlas"], linhas: [["O rio enche no verão", "Por que o rio enche em fevereiro?", "Clima, relevo, hidrografia (p. 64 a 77)"], ["Há uma ruína perto da escola", "Quem construiu isso, quando e para quê?", "História, caminhos, patrimônios (p. 17 a 50)"], ["Muita gente trabalha fora do município", "Do que vivem as famílias da turma?", "Economia, população (p. 92 a 96)"], ["A escola é rural, mas tem cara de cidade", "Afinal, onde termina o campo e começa a cidade?", "Rural e urbano (p. 30 a 38)"]] },
      { t: "tarefa", id: "f4-l1-t", titulo: "Perguntas do lugar", tempo: "30 min",
        voce: ["Releia no seu <a href=\"#caderno\">Caderno</a> a ficha da situação da escola (módulo 2, lição 8), principalmente os problemas e as relações com outros lugares.", "Releia também o que a turma disse sobre os lugares de que gosta e de que não gosta (módulo 2, lição 1), se você fez essa conversa."],
        perguntas: [
          { id: "f4-l1-q1", q: "Escreva três perguntas de investigação que nascem do lugar da sua escola.", linhas: 4 },
          { id: "f4-l1-q2", q: "Qual delas você escolhe para o plano, e por quê? Que temas do Atlas ela mobiliza?", linhas: 3 }
        ] },
      { t: "conf", id: "conf-f4-perguntas", x: "Escrevi três perguntas de investigação e escolhi uma", xp: 15 }
    ] },
  { id: "f4-l2", titulo: "Os currículos a serviço do plano", estudo: 15, tarefa: 40, tarefaTxt: "procurar e escolher as habilidades do plano",
    resumo: "BNCC, currículo do estado e currículo de Cachoeiras de Macacu: como ler os códigos, onde procurar e por que o plano não começa por eles.",
    objetivos: ["Ler os códigos da BNCC e do currículo municipal", "Procurar habilidades na página Atlas e os currículos", "Escolher habilidades coerentes com a pergunta do plano, sem deixar que elas limitem a aula"],
    blocos: [
      { t: "txt", x: "<p>A ordem importa. Primeiro vem a pergunta do lugar e o que a turma precisa aprender; depois, os currículos ajudam a dar nome a essas aprendizagens, a conversar com os colegas e a garantir que nada importante fique de fora. Quando o caminho é o inverso (escolher um código e procurar uma aula para ele), a aula tende a ficar presa a uma lista e a perder o lugar e a turma.</p><p>Os currículos também são escolhas: alguém decidiu o que entra e o que fica de fora, e em que ordem. Ler um currículo com atenção é perguntar o que ele valoriza, o que ele esquece e como ele conversa com a vida da sua turma.</p>" },
      { t: "tab", cab: ["Documento", "Para que etapa", "Como aparecem os códigos"], linhas: [
        ["BNCC (MEC, 2018) e Computação (2022)", "Educação Infantil ao Ensino Médio", "EI03ET04 (objetivo da EI), EF06GE11 (habilidade do EF), EM13CHS201 (habilidade do EM)"],
        ["Base Municipal Comum Curricular (anos finais)", "6º ao 9º ano", "o código da BNCC com .RJ (acrescentado pelo estado) ou .CM (acrescentado pelo município), e os bimestres sugeridos"],
        ["Orientação Curricular Municipal (anos iniciais)", "1º ao 5º ano", "o código da BNCC desdobrado em habilidades numeradas, como EF01LP01CM-01"],
        ["Referencial Curricular da Educação Infantil", "Creche e pré-escola", "os objetivos da BNCC com sugestões de experiências da rede"]] },
      { t: "txt", x: "<p>Para não precisar folhear tudo isso, use a página " + A(F.curriculos, "Atlas e os currículos") + ". Ela junta esses documentos numa só busca, por palavra (rio, mapa, patrimônio, lugar de vivência), por ano, por componente ou por capítulo do Atlas. Mostra, em cada habilidade da BNCC, como ela aparece no currículo da rede e com que capítulos e jogos do Atlas ela conversa. Você monta uma seleção e copia para o plano.</p><p>A página mostra também os códigos que o próprio Atlas indica na abertura de cada capítulo, e sugestões encontradas por palavras do texto, que devem ser conferidas. A rede está construindo a sua base municipal; quando ela sair, a página será atualizada.</p>" },
      { t: "nota", tipo: "atencao", x: "<p>Língua Portuguesa, Arte e Educação Física quase não aparecem nas aberturas do Atlas, mas cabem em quase todos os temas: leitura e produção de textos sobre o lugar, entrevistas, fotografia, releitura de paisagens, brincadeiras e jogos da comunidade. Procure por palavras como \"entrevista\", \"paisagem\" ou \"brincadeiras\" na página dos currículos.</p>" },
      { t: "tarefa", id: "f4-l2-t", titulo: "As habilidades do seu plano", tempo: "40 min",
        voce: ["Abra a página " + A(F.curriculos, "Atlas e os currículos") + ". Filtre pelo seu ano e pelo seu componente.", "Busque com duas ou três palavras da sua pergunta do lugar (lição 1). Experimente também o filtro pelos dois capítulos do Atlas que você escolheu no módulo 1.", "Leia a descrição completa das habilidades e veja como elas aparecem no currículo da rede. Junte na sua seleção de uma a três que conversam de verdade com a pergunta, e use o botão Copiar para o plano."],
        perguntas: [
          { id: "f4-l2-q1", q: "Cole aqui as habilidades escolhidas, com código e descrição.", linhas: 5 },
          { id: "f4-l2-q2", q: "Por que estas e não outras? Há algo importante na sua pergunta do lugar que nenhuma habilidade cobre? O que você faz com isso?", linhas: 4 }
        ] },
      { t: "quiz", q: "Uma colega escolheu primeiro o código EF06GE11 e agora procura uma aula para ele. Que conselho ajuda mais?", ops: ["Partir de uma pergunta do lugar e da turma, e depois ver se a habilidade dá nome ao que se quer ensinar", "Copiar a atividade sugerida no livro didático para esse mesmo código da BNCC", "Escolher mais códigos da mesma unidade temática para deixar o plano mais completo"], certa: 0, exp: "O currículo dá nome às aprendizagens; quem dá sentido à aula é a pergunta do lugar e a turma." },
      { t: "conf", id: "conf-f4-bncc", x: "Escolhi e conferi as habilidades do meu plano", xp: 15 }
    ] },
  { id: "f4-l3", titulo: "A sequência que integra livro, site e jogo", estudo: 15, tarefa: 20, tarefaTxt: "rascunhar a espinha da sua sequência",
    resumo: "A estrutura de uma sequência didática com o Atlas e os papéis do impresso, do digital e do jogo.",
    objetivos: ["Conhecer a estrutura de uma sequência didática", "Distribuir o livro, o site e o jogo ao longo das aulas"],
    blocos: [
      { t: "txt", x: "<p>Antoni Zabala define a sequência didática como um conjunto de atividades ordenadas e articuladas para alcançar objetivos, com começo, meio e fim conhecidos por professor e estudantes. Com o Atlas, uma espinha que funciona bem é:</p><ol><li><b>Problematizar</b>: a pergunta do lugar e o que a turma já sabe.</li><li><b>Investigar no livro</b>: leitura orientada das páginas e dos mapas do Atlas impresso.</li><li><b>Ampliar no site</b>: aproximar o mapa, ver fotos dos patrimônios, baixar dados.</li><li><b>Jogar</b>: usar o que leu, testar, errar e acertar.</li><li><b>Sistematizar</b>: voltar ao livro, discutir, registrar e produzir algo (texto, mapa, gráfico, cartaz).</li></ol>" },
      { t: "tab", cab: ["Recurso", "Faz bem", "Não faz sozinho"], linhas: [["Atlas impresso", "Leitura atenta, comparação de mapas, visão do todo; funciona sem internet", "Mostrar detalhes ampliados; dar retorno imediato"], ["Site", "Ampliar, atualizar, mostrar fotos e dados, baixar", "Organizar o raciocínio da turma"], ["Jogo", "Engajar, testar, repetir sem medo, dar retorno", "Explicar o porquê; discutir; registrar"]] },
      { t: "tarefa", id: "f4-l3-t", titulo: "A espinha da sua sequência", tempo: "20 min",
        perguntas: [
          { id: "f4-l3-q1", q: "Rascunhe a sua sequência com as cinco etapas (problematizar, investigar no livro, ampliar no site, jogar, sistematizar), em quantas aulas couber. Diga o que acontece em cada uma.", linhas: 8 }
        ] },
      { t: "txt", x: "<p class=\"ref-f\"><b>Para aprofundar:</b> ZABALA, Antoni. <i>A prática educativa: como ensinar</i>. Porto Alegre: Artmed, 1998.</p>" },
      { t: "conf", id: "conf-f4-espinha", x: "Rascunhei a espinha da minha sequência", xp: 10 }
    ] },
  { id: "f4-l4", titulo: "Três sequências comentadas", estudo: 15, tarefa: 45, tarefaTxt: "analisar uma sequência e adaptar para a sua turma",
    resumo: "Sequências completas, aula a aula, da Educação Infantil ao Ensino Médio ou EJA.",
    objetivos: ["Analisar sequências completas com o Atlas", "Identificar como o livro, o site e o jogo se alternam", "Adaptar uma sequência para a sua turma"],
    blocos: [
      seq("Educação Infantil (4 e 5 anos): O caminho até a escola", "Pergunta: o que a gente vê no caminho de casa até a escola? · Campos de experiências: Espaços, tempos, quantidades, relações e transformações; Traços, sons, cores e formas · Objetivos possíveis, a conferir: EI03ET04, EI03ET06, EI03TS02 · 3 encontros", [
        ["1", "Roda: cada criança conta o que vê no caminho (um rio, uma ponte, uma árvore, um mercado). Desenho do caminho, do jeito de cada uma.", "Fotos do entorno da escola; os desenhos ficam expostos"],
        ["2", "Passeio pelo entorno da escola, com paradas para olhar, ouvir e fotografar (sem fotos de rosto das crianças). Na volta, mostrar no projetor uma foto aérea ou o mapa da localidade e procurar a escola.", "Mapa de localidades em alta resolução, no projetor"],
        ["3", "Montar com a turma um mapa coletivo do entorno, com desenhos e colagens. Brincar de Olhares de Macacu com um patrimônio conhecido.", "Olhares de Macacu, no projetor, com o professor"]
      ], "observar e registrar as falas e os desenhos: o que cada criança reconhece, nomeia e localiza no caminho; o mapa coletivo vai para o portfólio."),
      seq("Anos iniciais (3º ano): O nome dos lugares", "Pergunta: por que os lugares têm os nomes que têm? · Mobiliza História, Língua Portuguesa e Geografia · Habilidades possíveis, a conferir na BNCC: EF03HI05, EF03HI06 · 3 aulas", [
        ["1", "Roda: o nome da rua, do bairro e da localidade de cada um. Leitura em voz alta das três versões para o nome Macacu.", "Atlas, p. 16; mapa de localidades, p. 23"],
        ["2", "Em duplas, procurar no mapa localidades com nomes de santos, de rios, de fazendas e de origem indígena. Jogo para fixar.", "Site: mapa em alta no projetor · Onde fica?, escala das localidades, com o professor"],
        ["3", "Entrevista com a família sobre o nome de um lugar. Painel \"Nomes que contam histórias\".", "Palavras do Atlas como abertura · registro no caderno"]
      ], "cada criança explica a origem de um nome de lugar, oralmente ou por escrito, e localiza o lugar no mapa."),
      seq("Anos finais (6º ano): A água que sai da serra", "Pergunta: de onde vem a água que chega às torneiras do leste fluminense? · Mobiliza Geografia, Ciências e Matemática · Habilidades possíveis, a conferir na BNCC: EF06GE04, EF06GE12, EF06MA33 · 4 aulas", [
        ["1", "Problematizar: de onde vem a água da escola? Levantar hipóteses.", "Atlas, p. 16 (a serra em ferradura)"],
        ["2", "Comparar os mapas de relevo, chuva e hidrografia; desenhar o caminho de uma gota da serra à Baía de Guanabara.", "Atlas, p. 64, 68 e 69, 76 e 77 · site: mapas ampliados"],
        ["3", "Montar e ler o gráfico de chuva mensal da sede; calcular o total e comparar meses.", "Atlas, p. 68 · planilha (curso Informática básica, módulo 8)"],
        ["4", "Explorar o capítulo da Hidrosfera e discutir: o que ameaça essa água?", "Expedição Macacu · Quem está poluindo? como fechamento"]
      ], "esquema do caminho da água com legenda e um parágrafo explicando a relação entre serra, chuva, floresta e abastecimento."),
      seq("Ensino Médio ou EJA: A nossa escola é rural ou urbana?", "Pergunta: onde termina o campo e começa a cidade? · Mobiliza Geografia, Sociologia e Matemática · Habilidades possíveis, a conferir na BNCC: EM13CHS204, EM13CHS206 · 3 aulas", [
        ["1", "Debate inicial: a escola é rural ou urbana? Por quê? Registrar os critérios que a turma usa.", "Atlas, p. 30 a 38"],
        ["2", "Aplicar os critérios do Atlas (lei, densidade, atividades, construções, modo de vida) à localidade da escola; levantar dados de população.", "Atlas, p. 92 · site: IBGE Cidades e patrimônios do entorno"],
        ["3", "Partida do Conquista com o Atlas nas equipes; relatório para retomar os erros; texto argumentativo.", "Conquista de Macacu, modo Jogar na turma"]
      ], "texto argumentativo classificando a localidade com pelo menos três critérios e dados com fonte e ano."),
      { t: "tarefa", id: "f4-l4-t", titulo: "Analisar e adaptar uma sequência", tempo: "45 min",
        perguntas: [
          { id: "f4-l4-q1", q: "Qual sequência é a mais próxima da sua turma? Como o livro, o site e o jogo se alternam nela?", linhas: 3 },
          { id: "f4-l4-q2", q: "O que você manteria, o que mudaria e por quê?", linhas: 5 }
        ] },
      { t: "conf", id: "conf-f4-seq", x: "Analisei uma sequência e anotei a adaptação para a minha turma", xp: 15 }
    ] },
  { id: "f4-l5", titulo: "Avaliação, inclusão e plano B", estudo: 10, tarefa: 25, tarefaTxt: "completar o rascunho do plano",
    resumo: "Como saber o que a turma aprendeu, como todos participam e o que fazer sem internet.",
    objetivos: ["Definir evidências de aprendizagem", "Planejar formas de todos participarem", "Garantir a aula sem internet"],
    blocos: [
      { t: "txt", x: "<p><b>Avaliação.</b> Defina antes o que a turma vai produzir e o que você vai observar: um mapa, um texto, um esquema, falas na conversa final, a ficha de observação do jogo. A pergunta é sempre: que evidência mostra que aprenderam o que eu queria?</p><p><b>Inclusão.</b> Ofereça mais de um caminho: o mapa impresso ampliado, a narração e o tamanho do texto nos aparelhos, duplas com papéis complementares, a escolha entre escrever, desenhar ou falar. Pense nos estudantes da sua turma, com nome e necessidade. Para quem tem Plano Educacional Individualizado (PEI), olhe o que o plano já prevê e converse com o professor do atendimento educacional especializado (AEE): a aula com o Atlas pode entrar nos objetivos do PEI, e o jogo pode ser usado também na sala de recursos. Se a escola conta com profissional de apoio ou mediador, combine antes com ele o papel de cada um na atividade.</p><p><b>Plano B.</b> Toda etapa com o site ou o jogo precisa de uma versão com o livro: PDFs baixados, mapas impressos, o Conquista no modo Treinar ou uma versão do jogo no quadro.</p>" },
      { t: "tarefa", id: "f4-l5-t", titulo: "Evidências, inclusão e plano B", tempo: "25 min",
        perguntas: [
          { id: "f4-l5-q1", q: "Que evidências vão mostrar que a turma aprendeu o que você queria?", linhas: 3 },
          { id: "f4-l5-q2", q: "Como todos vão participar? Pense nos estudantes da sua turma, inclusive os que têm PEI, sem citar nomes aqui.", linhas: 4 },
          { id: "f4-l5-q3", q: "Qual é a versão sem internet de cada etapa com o site ou o jogo?", linhas: 3 }
        ] },
      { t: "conf", id: "conf-f4-inclusao", x: "Defini as evidências, a inclusão e o plano B do meu plano", xp: 10 }
    ] },
  { id: "f4-l6", titulo: "Entrega 1: o seu plano de aula", estudo: 10, tarefa: 240, tarefaTxt: "escrever o plano no modelo e compartilhar com a equipe",
    resumo: "Escrever o plano no modelo, com a ficha da situação da escola anexada, e enviar para a equipe do Atlas.",
    objetivos: ["Escrever um plano de aula com o Atlas", "Conferir o plano com os critérios", "Enviar para a equipe"],
    blocos: [
      { t: "passos", itens: [
        { h: "Fazer uma cópia do modelo", x: "<p>Abra o " + MODELO() + " e use <b>Arquivo › Fazer uma cópia</b>. Dê o nome: <i>Plano de aula · seu nome · escola</i>.</p>" },
        { h: "Escrever", x: "<p>Use o que está no Caderno: a pergunta do lugar, as habilidades conferidas, a espinha da sequência, a ficha de uso do jogo, as evidências e o plano B. Cole no fim, como anexo, a <b>ficha da situação da escola</b>. Na página <a href=\"#caderno\">Meu caderno</a> você encontra tudo junto e pode copiar.</p>" },
        { h: "Conferir", x: "<p>Releia com os critérios abaixo.</p>" },
        { h: "Compartilhar", x: "<p>Toque em <b>Compartilhar</b> e adicione " + F.email + " como <b>Comentador</b>. A equipe lê e deixa comentários no próprio documento em até uma semana.</p>" }] },
      { t: "tab", cab: ["Critério", "O que a equipe observa"], linhas: [["Lugar", "Parte de uma pergunta do lugar e se liga ao conteúdo"], ["Ficha da situação da escola", "Vem anexada ao plano"], ["Atlas impresso", "Usa páginas e mapas do livro, com a referência"], ["Site e jogo", "Usa o site e um jogo em momentos claros da sequência"], ["Currículo", "Indica habilidades conferidas e coerentes com a pergunta, sem que elas tomem o lugar dela"], ["Etapas", "Problematizar, investigar, ampliar, jogar e sistematizar, com tempo realista"], ["Avaliação", "Diz que evidências vai recolher"], ["Inclusão e plano B", "Prevê formas de todos participarem e a versão sem internet"]] },
      { t: "conf", id: "conf-m4-entrega", x: "Compartilhei o meu plano de aula com a equipe do Atlas (" + F.email + ")", xp: 50 }
    ] }
  ]
});
})();
