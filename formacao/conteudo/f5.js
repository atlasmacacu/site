/* Formação · Módulo 5 · Aplicar, avaliar e compartilhar (10 h) */
(function () {
const F = window.FORMACAO, A = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const MODELO = () => (F.modeloRelato && F.modeloRelato.startsWith("http")) ? A(F.modeloRelato, "modelo de relato") : "modelo de relato (a equipe envia o link)";
CURSO.unidades.push({
  id: "f5", num: 5, cor: "vermelho", tipo: "10 horas", carga: "10 h", titulo: "Aplicar, avaliar e compartilhar",
  medalha: { nome: "Professor(a) do Atlas", sigla: "F5" },
  resumo: "Preparar e aplicar o plano com a turma, analisar as evidências, escrever o relato (Entrega 2) e partilhar no encontro de encerramento.",
  apresentacao: "<p>O plano só ganha vida na sala de aula. Neste módulo você prepara a aplicação com os comentários da equipe, aplica com a sua turma, analisa as evidências e escreve o <b>relato de prática</b>, a segunda entrega. A formação termina no encontro de encerramento, quando os relatos viram um banco de práticas para a rede.</p>",
  fechamento: {
    pontos: ["Preparar é revisar o plano com os comentários e testar tudo na escola.", "Durante a aplicação, registre: produções, falas, fotos sem rostos identificáveis.", "Analisar evidências é olhar para a aprendizagem e para o próprio plano.", "O relato conta o que foi planejado, o que aconteceu, o que a turma aprendeu e o que você mudaria.", "Os relatos autorizados formam um banco de práticas para a rede, e a prática pode ir para o Seminário de Educação, Práticas e Experiências."],
    cola: [["Antes", "revisar, testar, plano B"], ["Durante", "registrar evidências"], ["Depois", "analisar e replanejar"], ["Relato", "planejado, feito, aprendido, mudaria"], ["Imagens", "sem rostos ou com autorização"]]
  },
  licoes: [
  { id: "f5-l1", titulo: "Preparar a aplicação", estudo: 10, tarefa: 45, tarefaTxt: "revisar o plano e testar os recursos na escola",
    resumo: "Revisar o plano com os comentários da equipe e preparar o dia.",
    objetivos: ["Revisar o plano com os comentários", "Testar os recursos na escola", "Organizar o registro"],
    blocos: [
      { t: "txt", x: "<p>Leia os comentários da equipe no seu plano e faça os ajustes. Depois prepare o dia.</p>" },
      { t: "tab", cab: ["Item", "Feito?"], linhas: [["Os aparelhos da escola abrem o jogo e o site", "☐"], ["A internet aguenta a turma toda", "☐"], ["Os endereços estão no quadro ou em QR Codes", "☐"], ["Há Atlas impressos para as duplas ou os grupos", "☐"], ["O plano B, sem internet, está pronto", "☐"], ["Sei como vou registrar (fotos, anotações, produções, ficha de observação)", "☐"], ["Conferi as regras da escola sobre imagens dos estudantes", "☐"]] },
      { t: "nota", tipo: "atencao", titulo: "Imagens dos estudantes", x: "<p>Fotografe as mãos, as telas, os cartazes e os cadernos, não os rostos. Para usar imagem ou voz de estudantes, é preciso a autorização assinada pelos responsáveis, no modelo da rede, como pedem a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), o Estatuto da Criança e do Adolescente e o ECA Digital (Lei nº 15.211/2025). Se a sequência tiver saída de campo, a escola também precisa das autorizações de visita. Na dúvida, não publique.</p>" },
      { t: "tarefa", id: "f5-l1-t", titulo: "Revisar o plano", tempo: "45 min",
        voce: ["Leia os comentários da equipe no seu plano e faça os ajustes.", "Faça os testes da lista acima na escola e marque cada item quando estiver pronto."],
        perguntas: [
          { id: "f5-l1-q1", q: "O que você mudou no plano depois dos comentários da equipe, e por quê?", linhas: 4 },
          { id: "f5-l1-q2", q: "Quando a sequência vai acontecer, com que turma e em quantas aulas?", linhas: 2 }
        ] },
      { t: "conf", id: "conf-f5-prep", x: "Revisei o plano com os comentários e testei os recursos na escola", xp: 15 }
    ] },
  { id: "f5-l2", titulo: "Aplicar com a turma", estudo: 10, tarefa: 240, tarefaTxt: "aulas com a turma e registro diário",
    resumo: "As aulas da sequência e o registro do que acontece.",
    objetivos: ["Aplicar a sequência planejada", "Registrar evidências de aprendizagem", "Adaptar no caminho quando preciso"],
    blocos: [
      { t: "txt", x: "<p>Aplique a sua sequência. As horas deste módulo contam o tempo com a turma e o registro. Ao fim de cada aula, anote em poucas linhas no Caderno o que aconteceu: quem anota no mesmo dia escreve o relato com muito mais facilidade.</p>" },
      { t: "tab", cab: ["O que registrar", "Por quê"], linhas: [["Falas e perguntas dos estudantes", "Mostram o que já sabiam e o que descobriram"], ["Produções: mapas, textos, esquemas, cartazes", "São a evidência mais forte"], ["Momentos com o Atlas impresso", "Mostram como a turma lê o livro"], ["O que aconteceu no jogo", "Erros, estratégias, cooperação; o relatório do Conquista, se usar"], ["O que não saiu como planejado", "Ajuda a melhorar a proposta e é parte importante do relato"]] },
      { t: "nota", tipo: "dica", titulo: "Saída de campo com o Participa, Macacu!", x: "<p>Se a sua prática tem saída pelo bairro ou pelo entorno da escola, o " + A(F.participa, "Participa, Macacu!") + " vira o caderno de campo da turma: na aba Turma, gere um código de trabalho de campo, e cada grupo registra com foto o que encontrou (um problema, uma beleza, um patrimônio), marca no mapa e diz o que sente sobre o lugar. Você revisa antes de publicar e imprime o relatório com mapa numerado, gráficos e galeria. É uma boa evidência para a Entrega 2.</p>" },
      { t: "tarefa", id: "f5-l2-t", titulo: "Diário das aulas", tempo: "um pouco ao fim de cada aula",
        voce: ["Ao fim de cada aula da sequência, volte aqui e escreva em poucas linhas o que aconteceu. Não precisa ser bonito: pode ser em tópicos.", "Guarde as produções da turma e as fotos numa pasta, para a análise e o relato."],
        perguntas: [1, 2, 3, 4, 5].map(n => ({ id: "f5-l2-aula" + n, q: "Aula " + n + ": o que aconteceu, o que a turma disse e fez, o que saiu diferente do planejado.", linhas: 4, opc: n > 2 })) },
      { t: "conf", id: "conf-f5-aplic", x: "Apliquei a sequência com a minha turma e registrei", xp: 40 }
    ] },
  { id: "f5-l3", titulo: "Analisar as evidências", estudo: 10, tarefa: 40, tarefaTxt: "analisar as produções com os critérios do plano",
    resumo: "Olhar para o que a turma aprendeu e para o que você mudaria.",
    objetivos: ["Analisar as produções com os critérios do plano", "Avaliar o próprio plano", "Preparar o relato"],
    blocos: [
      { t: "txt", x: "<p>Separe as produções da turma e compare com as evidências que você definiu no plano. Não precisa olhar todas: escolha algumas que representem bem a turma (uma que mostra muito avanço, uma típica, uma que mostra dificuldade) e analise o que cada uma revela.</p>" },
      { t: "tab", cab: ["Pergunta", "Para pensar"], linhas: [["A turma alcançou os objetivos?", "Que evidências mostram isso? Quem não alcançou, e por quê?"], ["O que aprenderam sobre o município?", "Algo surpreendeu você?"], ["Como o Atlas impresso foi usado?", "A turma encontrou as informações? Teve dificuldade com os mapas?"], ["E o site e o jogo?", "Ajudaram a aprender ou só a passar o tempo?"], ["O que você mudaria?", "No tempo, nos recursos, nas etapas, na avaliação"]] },
      { t: "tarefa", id: "f5-l3-t", titulo: "Análise das evidências", tempo: "40 min",
        voce: ["Separe três produções: uma que mostra muito avanço, uma típica da turma e uma que mostra dificuldade.", "Releia o seu diário das aulas e as evidências que você definiu no plano."],
        perguntas: [
          { id: "f5-l3-q1", q: "A turma alcançou os objetivos? Que evidências mostram isso? Quem não alcançou, e por quê?", linhas: 5 },
          { id: "f5-l3-q2", q: "O que a turma aprendeu sobre o município? Algo surpreendeu você?", linhas: 4 },
          { id: "f5-l3-q3", q: "Como o Atlas impresso, o site e o jogo foram usados? Ajudaram a aprender ou só a passar o tempo?", linhas: 4 },
          { id: "f5-l3-q4", q: "O que você mudaria no tempo, nos recursos, nas etapas ou na avaliação?", linhas: 4 }
        ] },
      { t: "quiz", q: "A aula não saiu como planejado. O que fazer no relato?", ops: ["Contar o que aconteceu e o que você mudaria: isso também ensina", "Descrever só o que estava no plano, como se tivesse dado certo", "Desistir da entrega e recomeçar com outra turma"], certa: 0, exp: "Um relato honesto ajuda outros professores a não repetir o problema." },
      { t: "conf", id: "conf-f5-analise", x: "Analisei as evidências e respondi as perguntas no Caderno", xp: 15 }
    ] },
  { id: "f5-l4", titulo: "Entrega 2: o relato de prática", estudo: 10, tarefa: 120, tarefaTxt: "escrever o relato no modelo e compartilhar",
    resumo: "Escrever o relato no modelo e enviar para a equipe do Atlas.",
    objetivos: ["Escrever o relato da aplicação", "Selecionar as evidências", "Enviar para a equipe"],
    blocos: [
      { t: "passos", itens: [
        { h: "Fazer uma cópia do modelo", x: "<p>Abra o " + MODELO() + " e use <b>Arquivo › Fazer uma cópia</b>. Dê o nome: <i>Relato · seu nome · escola</i>.</p>" },
        { h: "Escrever", x: "<p>Conte o que foi planejado, o que aconteceu, o que a turma aprendeu e o que você mudaria. Use o diário das aulas e a análise das evidências: na página <a href=\"#caderno\">Meu caderno</a> está tudo junto.</p>" },
        { h: "Juntar evidências", x: "<p>De 2 a 4 imagens: produções, cartazes, telas, o Atlas em uso. Sem rostos identificáveis, a não ser com a autorização de imagem assinada pelos responsáveis.</p>" },
        { h: "Compartilhar", x: "<p>Toque em <b>Compartilhar</b> e adicione " + F.email + " como <b>Comentador</b>. Diga no fim se autoriza o relato no banco de práticas.</p>" }] },
      { t: "tab", cab: ["Critério", "O que a equipe observa"], linhas: [["Contexto", "Escola, turma, segmento, disciplina e tempo"], ["Planejado e realizado", "Compara o plano com o que aconteceu"], ["Aprendizagem", "Mostra evidências do que a turma aprendeu sobre o município"], ["Atlas", "Conta como o livro, o site e o jogo foram usados"], ["Reflexão", "Diz o que funcionou, o que não funcionou e o que mudaria"]] },
      { t: "conf", id: "conf-m5-entrega", x: "Compartilhei o meu relato com a equipe do Atlas (" + F.email + ")", xp: 50 }
    ] },
  { id: "f5-l5", titulo: "Encontro de encerramento e banco de práticas", estudo: 0, tarefa: 90, presencial: true, tarefaTxt: "encontro presencial",
    resumo: "Partilhar as experiências e construir juntos um banco de práticas.",
    objetivos: ["Apresentar a sua prática aos colegas", "Conhecer outras propostas", "Avaliar a formação"],
    blocos: [
      { t: "txt", x: "<p>O encontro reúne os cursistas numa roda de partilha: cada professor conta em poucos minutos a sua prática, mostra uma evidência e responde perguntas. Os relatos autorizados entram no <b>banco de práticas</b> do Atlas, organizado por jogo e por tema, para inspirar a rede.</p>" },
      { t: "tab", cab: ["No encontro", "Tempo"], linhas: [["Abertura e retomada da formação", "10 min"], ["Roda de partilha, em grupos", "50 min"], ["O que levamos daqui: síntese coletiva", "15 min"], ["Avaliação da formação e orientações do certificado", "15 min"]] },
      { t: "txt", x: "<p><b>Certificado:</b> com os cinco módulos concluídos e as duas entregas aceitas pela equipe, a Secretaria Municipal de Educação e o Atlas Macacu emitem juntos o certificado de 40 horas. Veja em <a href=\"#progresso\">Minha certificação</a>.</p>" },
      { t: "nota", tipo: "curio", titulo: "Leve a sua prática adiante", x: "<p>Todo ano, em outubro, a rede realiza o <b>Seminário de Educação, Práticas e Experiências de Cachoeiras de Macacu</b>, para professores apresentarem o que fizeram com as turmas. O relato desta formação já é um ótimo ponto de partida para inscrever um trabalho. Veja datas e inscrições na " + A(F.eventos, "agenda de eventos do Atlas") + ". O Seminário de Educação Ambiental e a Semana das Águas também são boas oportunidades para mostrar o trabalho da turma.</p>" },
      { t: "conf", id: "conf-f5-encontro", x: "Participei do encontro de encerramento (ou enviei a minha partilha por escrito)", xp: 20 }
    ] }
  ]
});
})();
