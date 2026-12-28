/* Formação · Módulo 4 · Planejar com o Atlas (8 h) */
(function () {
const F = window.FORMACAO, S = F.site, A = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const MODELO = () => (F.modeloPlano && F.modeloPlano.startsWith("http")) ? A(F.modeloPlano, "modelo de plano de aula") : "modelo de plano de aula (a equipe envia o link)";
const seq = (titulo, meta, aulas, aval) => ({ t: "html", x: `<div class="recurso" style="--c:var(--lilas)"><h3 style="margin:0 0 6px">${titulo}</h3><p style="margin:0 0 8px">${meta}</p><div class="scroll"><table class="tab"><thead><tr><th>Aula</th><th>O que acontece</th><th>Livro · site · jogo</th></tr></thead><tbody>${aulas.map(a => `<tr><td><b>${a[0]}</b></td><td>${a[1]}</td><td>${a[2]}</td></tr>`).join("")}</tbody></table></div><p style="margin:8px 0 0"><b>Avaliação:</b> ${aval}</p></div>` });
CURSO.unidades.push({
  id: "f4", num: 4, cor: "lilas", tipo: "8 horas", carga: "8 h", titulo: "Planejar com o Atlas",
  medalha: { nome: "Planejador(a) do lugar", sigla: "F4" },
  resumo: "Do lugar ao currículo, a BNCC no Atlas, a sequência didática que integra livro, site e jogo, três sequências comentadas e a Entrega 1: o plano de aula.",
  apresentacao: "<p>Agora é hora de juntar o que você estudou num plano. O módulo mostra como partir do lugar para chegar ao currículo, como usar a tabela da BNCC do Atlas, como montar uma sequência que integra o livro, o site e o jogo, e analisa três sequências completas. Termina com a sua primeira entrega: um <b>plano de aula</b> com o Atlas.</p>",
  fechamento: {
    pontos: ["O lugar dá sentido ao conteúdo e liga o currículo à vida da turma.", "A tabela da BNCC do Atlas é ponto de partida: confira sempre a descrição da habilidade.", "Uma boa sequência alterna livro, site e jogo, e termina com registro.", "Interdisciplinar não é juntar disciplinas por obrigação: é partir de um problema do lugar que pede vários olhares.", "Avaliação, inclusão e plano B entram no planejamento desde o começo."],
    cola: [["Problema do lugar", "a pergunta que move a sequência"], ["Habilidades", "tabela do Atlas + BNCC"], ["Livro → site → jogo → registro", "a espinha da sequência"], ["Evidência", "como saber que aprenderam"], ["Plano B", "sem internet, com o livro"]]
  },
  licoes: [
  { id: "f4-l1", titulo: "Do lugar ao currículo", estudo: 10, tarefa: 30, tarefaTxt: "transformar a ficha da localidade em perguntas de aula",
    resumo: "Como um problema do lugar vira o fio de uma sequência didática.",
    objetivos: ["Transformar observações do lugar em perguntas de investigação", "Ligar essas perguntas ao currículo"],
    blocos: [
      { t: "txt", x: "<p>Uma sequência com o Atlas começa por uma <b>pergunta do lugar</b>, não por uma página do livro. \"Por que o rio perto da escola enche tanto em fevereiro?\" leva ao clima, ao relevo, à bacia, à ocupação das margens, aos gráficos de chuva e à leitura de notícias: Geografia, Ciências, Matemática e Língua Portuguesa juntas, porque o problema pede. É isso que torna o trabalho interdisciplinar: o problema, não a soma de disciplinas.</p>" },
      { t: "tab", cab: ["Observação do lugar", "Pergunta de investigação", "Temas do Atlas"], linhas: [["O rio enche no verão", "Por que o rio enche em fevereiro?", "Clima, relevo, hidrografia (p. 64 a 77)"], ["Há uma ruína perto da escola", "Quem construiu isso, quando e para quê?", "História, caminhos, patrimônios (p. 17 a 50)"], ["Muita gente trabalha fora do município", "Do que vivem as famílias da turma?", "Economia, população (p. 92 a 96)"], ["A escola é rural, mas tem cara de cidade", "Afinal, onde termina o campo e começa a cidade?", "Rural e urbano (p. 30 a 38)"]] },
      { t: "nota", tipo: "dica", titulo: "Tarefa (30 min)", x: "<p>A partir da ficha da localidade (módulo 2), escreva no Caderno três perguntas de investigação para a sua turma e escolha uma para o seu plano.</p>" },
      { t: "conf", id: "conf-f4-perguntas", x: "Escrevi três perguntas de investigação e escolhi uma", xp: 15 }
    ] },
  { id: "f4-l2", titulo: "A BNCC no Atlas", estudo: 10, tarefa: 40, tarefaTxt: "localizar e conferir as habilidades na BNCC",
    resumo: "Ler a tabela de habilidades do Atlas, conferir a descrição na BNCC e escolher as do seu plano.",
    objetivos: ["Ler a tabela de habilidades dos capítulos", "Conferir as habilidades na BNCC", "Escolher habilidades coerentes com a pergunta do plano"],
    blocos: [
      { t: "txt", x: "<p>Cada capítulo do Atlas abre com uma tabela de códigos da BNCC, por segmento e componente. O código diz a etapa (EF ou EM), o ano, o componente e o número: <b>EF06GE11</b> é Ensino Fundamental, 6º ano, Geografia, habilidade 11. A tabela indica com o que o tema dialoga; quem decide o que entra no plano é você, depois de ler a descrição completa da habilidade na BNCC.</p>" },
      { t: "tab", cab: ["Exemplo de código", "Como ler"], linhas: [["EF04GE05", "Ensino Fundamental, 4º ano, Geografia, habilidade 5"], ["EF06MA24", "Ensino Fundamental, 6º ano, Matemática, habilidade 24"], ["EF09CI12", "Ensino Fundamental, 9º ano, Ciências, habilidade 12"], ["EM13CHS201", "Ensino Médio, Ciências Humanas e Sociais Aplicadas, competência 2, habilidade 01"]] },
      { t: "nota", tipo: "atencao", x: "<p>Língua Portuguesa e Arte quase não aparecem nas tabelas do Atlas, mas cabem em quase todos os temas: leitura e produção de textos sobre o lugar, entrevistas, fotografia, releitura de paisagens. Nesses casos, escolha as habilidades direto na BNCC do seu ano.</p>" },
      { t: "nota", tipo: "dica", titulo: "Tarefa (40 min)", x: "<p>Nos dois capítulos que você escolheu no módulo 1, copie os códigos da tabela que servem ao seu ano, leia a descrição de cada um na BNCC e escolha de uma a três habilidades para o plano. Registre no Caderno.</p>" },
      { t: "conf", id: "conf-f4-bncc", x: "Escolhi e conferi na BNCC as habilidades do meu plano", xp: 15 }
    ] },
  { id: "f4-l3", titulo: "A sequência que integra livro, site e jogo", estudo: 15, tarefa: 20, tarefaTxt: "rascunhar a espinha da sua sequência",
    resumo: "A estrutura de uma sequência didática com o Atlas e os papéis do impresso, do digital e do jogo.",
    objetivos: ["Conhecer a estrutura de uma sequência didática", "Distribuir o livro, o site e o jogo ao longo das aulas"],
    blocos: [
      { t: "txt", x: "<p>Antoni Zabala define a sequência didática como um conjunto de atividades ordenadas e articuladas para alcançar objetivos, com começo, meio e fim conhecidos por professor e estudantes. Com o Atlas, uma espinha que funciona bem é:</p><ol><li><b>Problematizar</b>: a pergunta do lugar e o que a turma já sabe.</li><li><b>Investigar no livro</b>: leitura orientada das páginas e dos mapas do Atlas impresso.</li><li><b>Ampliar no site</b>: aproximar o mapa, ver fotos dos patrimônios, baixar dados.</li><li><b>Jogar</b>: usar o que leu, testar, errar e acertar.</li><li><b>Sistematizar</b>: voltar ao livro, discutir, registrar e produzir algo (texto, mapa, gráfico, cartaz).</li></ol>" },
      { t: "tab", cab: ["Recurso", "Faz bem", "Não faz sozinho"], linhas: [["Atlas impresso", "Leitura atenta, comparação de mapas, visão do todo; funciona sem internet", "Mostrar detalhes ampliados; dar retorno imediato"], ["Site", "Ampliar, atualizar, mostrar fotos e dados, baixar", "Organizar o raciocínio da turma"], ["Jogo", "Engajar, testar, repetir sem medo, dar retorno", "Explicar o porquê; discutir; registrar"]] },
      { t: "nota", tipo: "dica", titulo: "Tarefa (20 min)", x: "<p>Rascunhe no Caderno a espinha da sua sequência com as cinco etapas, em quantas aulas couber.</p>" },
      { t: "txt", x: "<p class=\"ref-f\"><b>Para aprofundar:</b> ZABALA, Antoni. <i>A prática educativa: como ensinar</i>. Porto Alegre: Artmed, 1998.</p>" },
      { t: "conf", id: "conf-f4-espinha", x: "Rascunhei a espinha da minha sequência", xp: 10 }
    ] },
  { id: "f4-l4", titulo: "Três sequências comentadas", estudo: 15, tarefa: 45, tarefaTxt: "analisar uma sequência e adaptar para a sua turma",
    resumo: "Sequências completas, aula a aula, para anos iniciais, anos finais e Ensino Médio ou EJA.",
    objetivos: ["Analisar sequências completas com o Atlas", "Identificar como o livro, o site e o jogo se alternam", "Adaptar uma sequência para a sua turma"],
    blocos: [
      seq("Anos iniciais (3º ano): O nome dos lugares", "Pergunta: por que os lugares têm os nomes que têm? · Mobiliza História, Língua Portuguesa e Geografia · Habilidades possíveis, a conferir na BNCC: EF03HI05, EF03HI06 · 3 aulas", [
        ["1", "Roda: o nome da rua, do bairro e da localidade de cada um. Leitura em voz alta das três versões para o nome Macacu.", "Atlas, p. 16; mapa de localidades, p. 23"],
        ["2", "Em duplas, procurar no mapa localidades com nomes de santos, de rios, de fazendas e de origem indígena. Jogo para fixar.", "Site: mapa em alta no projetor · Onde fica?, escala das localidades, com o professor"],
        ["3", "Entrevista com a família sobre o nome de um lugar. Painel \"Nomes que contam histórias\".", "Palavras do Atlas como abertura · registro no caderno"]
      ], "cada criança explica a origem de um nome de lugar, oralmente ou por escrito, e localiza o lugar no mapa."),
      seq("Anos finais (6º ano): A água que sai da serra", "Pergunta: de onde vem a água que chega às torneiras do leste fluminense? · Mobiliza Geografia, Ciências e Matemática · Habilidades possíveis, a conferir na BNCC: EF06GE11, EF06MA24 · 4 aulas", [
        ["1", "Problematizar: de onde vem a água da escola? Levantar hipóteses.", "Atlas, p. 16 (a serra em ferradura)"],
        ["2", "Comparar os mapas de relevo, chuva e hidrografia; desenhar o caminho de uma gota da serra à Baía de Guanabara.", "Atlas, p. 64, 68 e 69, 76 e 77 · site: mapas ampliados"],
        ["3", "Montar e ler o gráfico de chuva mensal da sede; calcular o total e comparar meses.", "Atlas, p. 68 · planilha (curso Informática básica, módulo 8)"],
        ["4", "Explorar o capítulo da Hidrosfera e discutir: o que ameaça essa água?", "Expedição Macacu · Quem está poluindo? como fechamento"]
      ], "esquema do caminho da água com legenda e um parágrafo explicando a relação entre serra, chuva, floresta e abastecimento."),
      seq("Ensino Médio ou EJA: A nossa escola é rural ou urbana?", "Pergunta: onde termina o campo e começa a cidade? · Mobiliza Geografia, Sociologia e Matemática · Habilidades possíveis, a conferir na BNCC: EM13CHS201, EM13CHS204 · 3 aulas", [
        ["1", "Debate inicial: a escola é rural ou urbana? Por quê? Registrar os critérios que a turma usa.", "Atlas, p. 30 a 38"],
        ["2", "Aplicar os critérios do Atlas (lei, densidade, atividades, construções, modo de vida) à localidade da escola; levantar dados de população.", "Atlas, p. 92 · site: IBGE Cidades e patrimônios do entorno"],
        ["3", "Partida do Conquista com o Atlas nas equipes; relatório para retomar os erros; texto argumentativo.", "Conquista de Macacu, modo Jogar na turma"]
      ], "texto argumentativo classificando a localidade com pelo menos três critérios e dados com fonte e ano."),
      { t: "nota", tipo: "dica", titulo: "Tarefa (45 min)", x: "<p>Escolha a sequência mais próxima da sua turma e escreva no Caderno: o que você manteria, o que mudaria e por quê.</p>" },
      { t: "conf", id: "conf-f4-seq", x: "Analisei uma sequência e anotei a adaptação para a minha turma", xp: 15 }
    ] },
  { id: "f4-l5", titulo: "Avaliação, inclusão e plano B", estudo: 10, tarefa: 25, tarefaTxt: "completar o rascunho do plano",
    resumo: "Como saber o que a turma aprendeu, como todos participam e o que fazer sem internet.",
    objetivos: ["Definir evidências de aprendizagem", "Planejar formas de todos participarem", "Garantir a aula sem internet"],
    blocos: [
      { t: "txt", x: "<p><b>Avaliação.</b> Defina antes o que a turma vai produzir e o que você vai observar: um mapa, um texto, um esquema, falas na conversa final, a ficha de observação do jogo. A pergunta é sempre: que evidência mostra que aprenderam o que eu queria?</p><p><b>Inclusão.</b> Ofereça mais de um caminho: o mapa impresso ampliado, a narração e o tamanho do texto nos aparelhos, duplas com papéis complementares, a escolha entre escrever, desenhar ou falar. Pense nos estudantes da sua turma, com nome e necessidade.</p><p><b>Plano B.</b> Toda etapa com o site ou o jogo precisa de uma versão com o livro: PDFs baixados, mapas impressos, o Conquista no modo Treinar ou uma versão do jogo no quadro.</p>" },
      { t: "conf", id: "conf-f4-inclusao", x: "Defini as evidências, a inclusão e o plano B do meu plano", xp: 10 }
    ] },
  { id: "f4-l6", titulo: "Entrega 1: o seu plano de aula", estudo: 10, tarefa: 240, tarefaTxt: "escrever o plano no modelo e compartilhar com a equipe",
    resumo: "Escrever o plano no modelo, com a ficha da localidade anexada, e enviar para a equipe do Atlas.",
    objetivos: ["Escrever um plano de aula com o Atlas", "Conferir o plano com os critérios", "Enviar para a equipe"],
    blocos: [
      { t: "passos", itens: [
        { h: "Fazer uma cópia do modelo", x: "<p>Abra o " + MODELO() + " e use <b>Arquivo › Fazer uma cópia</b>. Dê o nome: <i>Plano de aula · seu nome · escola</i>.</p>" },
        { h: "Escrever", x: "<p>Use o que está no Caderno: a pergunta do lugar, as habilidades conferidas, a espinha da sequência, a ficha de uso do jogo, as evidências e o plano B. Cole no fim, como anexo, a <b>ficha da localidade da escola</b>.</p>" },
        { h: "Conferir", x: "<p>Releia com os critérios abaixo.</p>" },
        { h: "Compartilhar", x: "<p>Toque em <b>Compartilhar</b> e adicione " + F.email + " como <b>Comentador</b>. A equipe lê e deixa comentários no próprio documento em até uma semana.</p>" }] },
      { t: "tab", cab: ["Critério", "O que a equipe observa"], linhas: [["Lugar", "Parte de uma pergunta do lugar e se liga ao conteúdo"], ["Ficha da localidade", "Vem anexada ao plano"], ["Atlas impresso", "Usa páginas e mapas do livro, com a referência"], ["Site e jogo", "Usa o site e um jogo em momentos claros da sequência"], ["Currículo", "Indica habilidades da BNCC conferidas e coerentes"], ["Etapas", "Problematizar, investigar, ampliar, jogar e sistematizar, com tempo realista"], ["Avaliação", "Diz que evidências vai recolher"], ["Inclusão e plano B", "Prevê formas de todos participarem e a versão sem internet"]] },
      { t: "conf", id: "conf-m4-entrega", x: "Compartilhei o meu plano de aula com a equipe do Atlas (" + F.email + ")", xp: 50 }
    ] }
  ]
});
})();
