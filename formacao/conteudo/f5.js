/* Formação · Módulo 5 · Aplicar e compartilhar (10 h) */
(function () {
const F = window.FORMACAO, A = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const MODELO = () => (F.modeloRelato && F.modeloRelato.startsWith("http")) ? A(F.modeloRelato, "modelo de relato") : "modelo de relato (a equipe envia o link)";
CURSO.unidades.push({
  id: "f5", num: 5, cor: "vermelho", tipo: "10 horas", carga: "10 h", titulo: "Aplicar e compartilhar",
  medalha: { nome: "Professor(a) do Atlas", sigla: "F5" },
  resumo: "Aplicar o plano com a turma, registrar, avaliar e contar como foi. Entrega: o relato. Encerramento com o banco de práticas.",
  apresentacao: "<p>O plano só ganha vida na sala de aula. Neste módulo, você prepara a aplicação, aplica com a sua turma (4 horas, contando as aulas e o registro), avalia o que aconteceu e escreve o <b>relato</b>, a segunda entrega. A formação termina no encontro de encerramento, quando os relatos viram um banco de práticas para toda a rede.</p>",
  fechamento: {
    pontos: ["Preparar é testar tudo antes: aparelhos, internet, endereços, o Atlas impresso e o plano B.", "Durante a aula, registre: fotos sem rostos identificáveis, falas, produções e dúvidas.", "Avaliar é olhar para a aprendizagem da turma e para o próprio plano.", "O relato conta o que foi planejado, o que aconteceu e o que você mudaria.", "Os relatos formam um banco de práticas para inspirar outros professores da rede."],
    cola: [["Antes", "testar e preparar o plano B"], ["Durante", "registrar evidências"], ["Depois", "avaliar e replanejar"], ["Relato", "planejado, feito, aprendido, mudaria"], ["Imagens", "sem rostos ou com autorização"], ["Compartilhar", F.email + " como Comentador"]]
  },
  licoes: [
  { id: "f5-l1", titulo: "Preparar a aplicação", minutos: 60,
    resumo: "A lista para não ser pego de surpresa no dia.",
    objetivos: ["Revisar o plano com os comentários da equipe", "Testar os recursos na escola", "Organizar o registro"],
    blocos: [
      { t: "txt", x: "<p>Leia os comentários que a equipe deixou no seu plano de aula e faça os ajustes. Depois, prepare o dia.</p>" },
      { t: "tab", cab: ["Item", "Feito?"], linhas: [["Os aparelhos da escola abrem o jogo ou a ferramenta escolhida", "☐"], ["A internet da escola aguenta a turma toda (teste com vários aparelhos)", "☐"], ["Os endereços estão no quadro ou num atalho", "☐"], ["Tenho Atlas impressos para as duplas ou os grupos", "☐"], ["O plano B, sem internet, está pronto", "☐"], ["Sei como vou registrar (fotos, anotações, produções)", "☐"], ["Conferi as regras da escola sobre imagens dos estudantes", "☐"]] },
      { t: "nota", tipo: "atencao", x: "<p>Fotografe as mãos, as telas, os cartazes e os cadernos, não os rostos. Se a escola tiver autorização de uso de imagem, siga o que ela permite.</p>" },
      { t: "conf", id: "conf-f5-prep", x: "Revisei o plano com os comentários e testei os recursos na escola", xp: 15 }
    ] },
  { id: "f5-l2", titulo: "Aplicar com a turma", minutos: 240,
    resumo: "As aulas com a turma e o registro do que acontece.",
    objetivos: ["Aplicar a sequência planejada", "Registrar evidências de aprendizagem", "Adaptar no caminho quando preciso"],
    blocos: [
      { t: "txt", x: "<p>Aplique a sua sequência. Ela pode ocupar uma ou várias aulas: as 4 horas deste módulo contam o tempo com a turma e o tempo de registro.</p>" },
      { t: "tab", cab: ["O que registrar", "Por quê"], linhas: [["Falas e perguntas dos estudantes", "Mostram o que eles já sabiam e o que descobriram"], ["Produções: desenhos, mapas, textos, cartazes", "São a evidência mais forte da aprendizagem"], ["Momentos com o Atlas impresso", "Mostram como a turma lê o livro"], ["O que não saiu como planejado", "Ajuda a melhorar a proposta, e é parte importante do relato"]] },
      { t: "nota", tipo: "dica", x: "<p>Ao fim de cada aula, anote em poucas linhas o que aconteceu. Quem anota no mesmo dia escreve o relato com muito mais facilidade.</p>" },
      { t: "nota", tipo: "curio", x: "<p>Se a internet falhar, aplique o plano B com o Atlas impresso e conte isso no relato: é uma informação valiosa para a equipe e para os outros professores.</p>" },
      { t: "conf", id: "conf-f5-aplic", x: "Apliquei a sequência com a minha turma e registrei", xp: 40 }
    ] },
  { id: "f5-l3", titulo: "Avaliar a aprendizagem e o plano", minutos: 60,
    resumo: "Olhar para o que a turma aprendeu e para o que você mudaria.",
    objetivos: ["Analisar as evidências", "Avaliar o próprio plano", "Preparar o relato"],
    blocos: [
      { t: "txt", x: "<p>Separe as evidências e responda, com sinceridade:</p>" },
      { t: "tab", cab: ["Pergunta", "Para pensar"], linhas: [["A turma alcançou os objetivos?", "Que evidências mostram isso? Quem não alcançou, e por quê?"], ["O que os estudantes aprenderam sobre o município?", "Algo surpreendeu você?"], ["Como o Atlas impresso foi usado?", "A turma encontrou as informações? Teve dificuldade com os mapas?"], ["E o jogo ou a ferramenta?", "Ajudou a aprender ou só a passar o tempo?"], ["O que você mudaria?", "No tempo, nos recursos, nas etapas, na avaliação"]] },
      { t: "quiz", q: "A aula não saiu como planejado. O que fazer no relato?", ops: ["Contar o que aconteceu e o que você mudaria: isso também ensina", "Esconder e descrever só o que estava no plano", "Desistir da entrega"], certa: 0, exp: "Um relato honesto ajuda outros professores a não repetir o problema." }
    ] },
  { id: "f5-l4", titulo: "Entrega 2: o relato de prática", minutos: 150,
    resumo: "Escrever o relato no modelo e enviar para a equipe do Atlas.",
    objetivos: ["Escrever o relato da aplicação", "Selecionar as evidências", "Enviar para a equipe"],
    blocos: [
      { t: "passos", itens: [
        { h: "Fazer uma cópia do modelo", x: "<p>Abra o " + MODELO() + " e use <b>Arquivo › Fazer uma cópia</b>. Dê o nome: <i>Relato · seu nome · escola</i>.</p>" },
        { h: "Escrever", x: "<p>Conte o que foi planejado, o que aconteceu, o que a turma aprendeu e o que você mudaria. Use as suas anotações.</p>" },
        { h: "Juntar evidências", x: "<p>Inclua de 2 a 4 imagens: produções, cartazes, telas, o Atlas em uso. Sem rostos identificáveis, a não ser com autorização.</p>" },
        { h: "Compartilhar", x: "<p>Toque em <b>Compartilhar</b> e adicione " + F.email + " como <b>Comentador</b>. Diga, no fim do relato, se autoriza que ele entre no banco de práticas.</p>" }] },
      { t: "tab", cab: ["Critério", "O que a equipe observa"], linhas: [["Contexto", "Escola, turma, segmento, disciplina e tempo"], ["Planejado e realizado", "Compara o plano com o que aconteceu"], ["Aprendizagem", "Mostra evidências do que a turma aprendeu sobre o município"], ["Atlas", "Conta como o livro e o site foram usados"], ["Reflexão", "Diz o que funcionou, o que não funcionou e o que mudaria"]] },
      { t: "conf", id: "conf-m5-entrega", x: "Compartilhei o meu relato com a equipe do Atlas (" + F.email + ")", xp: 50 }
    ] },
  { id: "f5-l5", titulo: "Encontro de encerramento e banco de práticas", minutos: 90,
    resumo: "Partilhar as experiências e construir juntos um banco de práticas.",
    objetivos: ["Apresentar a sua prática aos colegas", "Conhecer outras propostas", "Avaliar a formação"],
    blocos: [
      { t: "txt", x: "<p>O encontro de encerramento reúne os cursistas para uma roda de partilha: cada professor conta em poucos minutos a sua prática, mostra uma evidência e responde perguntas. Os relatos autorizados entram no <b>banco de práticas</b> do Atlas, que a equipe organiza por segmento e disciplina para inspirar toda a rede.</p>" },
      { t: "tab", cab: ["No encontro", "Tempo"], linhas: [["Abertura e retomada da formação", "10 min"], ["Roda de partilha, em grupos por segmento", "50 min"], ["O que levamos daqui: síntese coletiva", "15 min"], ["Avaliação da formação e orientações do certificado", "15 min"]] },
      { t: "txt", x: "<p><b>Certificado:</b> com os cinco módulos concluídos e as duas entregas recebidas pela equipe, a Secretaria Municipal de Educação e o Atlas Macacu emitem juntos o certificado de 40 horas.</p>" },
      { t: "nota", tipo: "dica", x: "<p>A formação acaba, mas o Atlas continua: novos jogos e ferramentas chegam ao site, e a equipe recebe ideias, fotos de patrimônios e relatos a qualquer momento pelo " + F.email + ".</p>" },
      { t: "conf", id: "conf-f5-encontro", x: "Participei do encontro de encerramento (ou enviei a minha partilha)", xp: 20 }
    ] }
  ]
});
})();
