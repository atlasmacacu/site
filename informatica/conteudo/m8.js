/* Módulo 8 · Planilhas (dados de chuva do Atlas Macacu) */
window.CURSO = window.CURSO || { unidades: [] };
(function () {
const T = (aluno, crianca, profTrilha) => ({ aluno, crianca, profTrilha });
const FONTE = "Fonte dos dados: Atlas Macacu, capítulo sobre o clima (balanço hídrico da sede do município, médias de 1979 a 2013).";
CURSO.unidades.push({
  id: "m8", num: 8, cor: "verde", tipo: "Calcular", titulo: "Planilhas",
  medalha: { nome: "Analista de dados", sigla: "M8" },
  resumo: T("Células, linhas e colunas, soma, média e gráfico, com as chuvas de Cachoeiras de Macacu.", "Organize números numa grade e faça um gráfico."),
  apresentacao: T("<p>Uma <b>planilha</b> é uma grade de quadradinhos, as <b>células</b>, onde se guardam números e textos e se fazem contas automáticas. Neste módulo, você usa os dados de chuva da sede de Cachoeiras de Macacu, do Atlas Macacu, para calcular o total do ano, a média e o mês mais chuvoso, e fazer um gráfico. No tablet e no computador, o Google Planilhas funciona do mesmo jeito; no Computador do Atlas, o aplicativo se chama <b>Planilhas</b>.</p>", "<p>Planilha é uma grade de quadradinhos para guardar números. Vamos descobrir em que mês chove mais em Cachoeiras de Macacu!</p>"),
  fechamento: {
    pontos: ["Cada célula tem um endereço: a letra da coluna e o número da linha (B3 é coluna B, linha 3).", "A barra de fórmulas mostra o que está guardado na célula escolhida.", "Fórmulas começam com =. Um intervalo como B2:B13 quer dizer de B2 até B13.", "=SOMA soma, =MÉDIA tira a média, =MÁXIMO e =MÍNIMO acham o maior e o menor. Se um número mudar, a conta se refaz sozinha.", "Gráfico de colunas compara categorias (os meses); gráfico de linhas mostra mudança ao longo do tempo. Todo gráfico precisa de título e fonte."],
    cola: [["B3", "coluna B, linha 3"], ["=SOMA(B2:B13)", "soma de B2 até B13"], ["=MÉDIA(B2:B13)", "média"], ["=MÁXIMO(B2:B13)", "o maior valor"], ["=MÍNIMO(B2:B13)", "o menor valor"], ["Enter", "confirma e desce uma célula"], ["Inserir › Gráfico", "criar um gráfico"], ["Σ", "soma rápida da coluna"]]
  },
  licoes: [
  { id: "m8-l1", titulo: "Células, linhas e colunas", minutos: 20,
    resumo: T("O endereço das células e como digitar dados.", "Os quadradinhos da planilha."),
    objetivos: ["Reconhecer linhas, colunas e células", "Encontrar uma célula pelo endereço", "Digitar dados e deixar os títulos em negrito"],
    blocos: [
      { t: "ilus", svg: ILUS.planilha, leg: "Colunas têm letras, linhas têm números. A célula B3 fica na coluna B, linha 3." },
      { t: "txt", x: T("<p>As <b>colunas</b> são identificadas por letras (A, B, C...) e as <b>linhas</b> por números (1, 2, 3...). O encontro de uma coluna com uma linha é uma <b>célula</b>, e o endereço dela junta as duas coisas: <b>B3</b>. A <b>barra de fórmulas</b>, em cima, mostra o que está guardado na célula escolhida.</p><p>Para digitar, toque na célula, escreva e aperte <b>Enter</b>: a planilha confirma e desce para a célula de baixo. Números ficam alinhados à direita; textos, à esquerda.</p>", "<p>Cada quadradinho tem um nome: uma letra e um número, como B3, igual ao jogo de batalha naval.</p>") },
      { t: "tab", cab: ["Mês", "jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"], linhas: [["Chuva (mm)", "177", "200", "154", "120", "66", "41", "43", "47", "68", "97", "150", "198"]] },
      { t: "txt", x: `<p><small>${FONTE}</small></p>` },
      { t: "sim", id: "sim-plan-celulas", missao: "plan-celulas", titulo: "Missão: completar a planilha", xp: 25 },
      { t: "txt", so: "tablet", x: T("<p>No tablet, use o aplicativo <b>Planilhas</b>. Toque duas vezes numa célula para escrever; a barra de fórmulas aparece em cima do teclado.</p>", "<p>No tablet, toque duas vezes no quadradinho para escrever.</p>") },
      { t: "nota", tipo: "curio", x: "<p>Um milímetro de chuva quer dizer que, num metro quadrado de chão, caiu 1 litro de água. Os 200 mm de fevereiro são 200 litros em cada metro quadrado!</p>" },
      { t: "quiz", q: "Na planilha das chuvas, a célula A5 fica em que coluna e em que linha?", ops: ["Coluna A, linha 5", "Coluna 5, linha A", "Na quinta célula de cima para baixo da coluna B"], certa: 0, exp: "Primeiro a letra da coluna, depois o número da linha." }
    ] },
  { id: "m8-l2", titulo: "Soma, média e máximo", minutos: 20,
    resumo: T("Fórmulas que calculam sozinhas.", "A planilha faz as contas."),
    objetivos: ["Escrever uma fórmula começando com =", "Usar um intervalo de células", "Calcular soma, média e maior valor"],
    blocos: [
      { t: "txt", x: T("<p>A planilha faz contas com <b>fórmulas</b>. Toda fórmula começa com o sinal de igual, <b>=</b>. Um <b>intervalo</b> diz quais células entram na conta: <b>B2:B13</b> quer dizer \"de B2 até B13\", ou seja, os 12 meses.</p>", "<p>Para a planilha fazer uma conta, comece com o sinal de igual (=). Ela soma tudo sozinha!</p>") },
      { t: "tab", cab: ["Fórmula", "O que faz", "Resultado com as chuvas"], linhas: [["=SOMA(B2:B13)", "Soma tudo", "1.361 mm no ano"], ["=MÉDIA(B2:B13)", "Divide a soma pela quantidade", "cerca de 113 mm por mês"], ["=MÁXIMO(B2:B13)", "Acha o maior valor", "200 mm (fevereiro)"], ["=MÍNIMO(B2:B13)", "Acha o menor valor", "41 mm (junho)"]] },
      { t: "sim", id: "sim-plan-formulas", missao: "plan-formulas", titulo: "Missão: soma, média e máximo", xp: 30, trilha: ["jovens", "prof"] },
      { t: "txt", trilha: ["criancas"], x: T("", "<p>Conversa com a turma: olhando a tabela das chuvas, qual mês tem o maior número? E o menor? A planilha descobre isso sozinha, com uma fórmula. Peça ao professor para mostrar no Computador do Atlas.</p>") },
      { t: "nota", tipo: "dica", x: "<p>A vantagem da fórmula: se você corrigir um número, a soma e a média mudam sozinhas. Por isso, use fórmulas em vez de fazer a conta na calculadora e digitar o resultado.</p>" },
      { t: "nota", tipo: "prof", x: "<p>Liga com Matemática e Geografia: a média de 113 mm não acontece em quase nenhum mês. Discuta com a turma por que a média esconde as diferenças entre o verão chuvoso e o inverno seco. Com o Atlas impresso, compare com o mapa de chuva anual do município, que mostra áreas com mais de 1.750 mm por ano.</p>" },
      { t: "quiz", q: "O que a fórmula =MÉDIA(B2:B13) calcula?", ops: ["A média dos valores de B2 até B13", "A soma só de B2 e B13", "O maior valor entre B2 e B13"], certa: 0, exp: "B2:B13 é o intervalo de B2 até B13, e MÉDIA soma e divide pela quantidade." }
    ] },
  { id: "m8-l3", titulo: "Gráfico", minutos: 25,
    resumo: T("Transformar a tabela num gráfico e interpretar.", "Faça um gráfico das chuvas."),
    objetivos: ["Escolher o tipo de gráfico", "Criar um gráfico com título", "Interpretar o gráfico"],
    blocos: [
      { t: "txt", x: T("<p>Um <b>gráfico</b> mostra os números como desenho e deixa ver de uma vez o que a tabela esconde. Escolha o tipo pelo que você quer mostrar:</p><ul><li><b>colunas</b>: comparar categorias, como os meses;</li><li><b>linhas</b>: mostrar como algo muda ao longo do tempo, como a temperatura ao longo do ano;</li><li><b>pizza</b>: mostrar partes de um todo, como os tipos de uso do solo.</li></ul><p>Todo gráfico precisa de <b>título</b> e da <b>fonte</b> dos dados.</p>", "<p>O gráfico transforma os números em desenho. As colunas mais altas são os meses com mais chuva.</p>") },
      { t: "sim", id: "sim-plan-grafico", missao: "plan-grafico", titulo: "Missão: o gráfico das chuvas", xp: 25 },
      { t: "nota", tipo: "curio", x: "<p>O gráfico mostra o que o Atlas explica no capítulo sobre o clima: em Cachoeiras de Macacu, as chuvas se concentram no verão e diminuem muito no outono e no inverno.</p>" },
      { t: "txt", x: `<p><small>${FONTE}</small></p>` },
      { t: "quiz", q: "Pelo gráfico das chuvas, em que época do ano chove mais em Cachoeiras de Macacu?", ops: ["No verão (dezembro a fevereiro)", "No inverno (junho a agosto)", "A chuva é igual o ano todo"], certa: 0, exp: "As colunas mais altas são dezembro, janeiro e fevereiro; as mais baixas, junho, julho e agosto." },
      { t: "quiz", q: "Qual gráfico combina melhor com \"a temperatura média de cada mês, de janeiro a dezembro\"?", ops: ["Gráfico de linhas", "Gráfico de pizza", "Nenhum: só dá para mostrar em tabela"], certa: 0, exp: "Linhas mostram bem como algo muda ao longo do tempo." },
      { t: "conf", id: "conf-m8-real", x: "Fiz uma planilha com um gráfico no Google Planilhas ou no Excel de verdade", xp: 15 }
    ] }
  ]
});
})();
