/* Módulos 5 a 10: em construção (aparecem na trilha como "Em construção"). */
window.CURSO = window.CURSO || { unidades: [] };
[
  ["m5", 5, "ouro", "Internet", "Navegador e internet", "Abas, endereços, pesquisar bem, baixar e encontrar o que baixou."],
  ["m6", 6, "vermelho", "Segurança", "Contas, senhas e segurança", "E-mail, senha forte, golpes e links falsos, aparelho compartilhado."],
  ["m7", 7, "azul", "Escrever", "Escrever um documento", "Google Documentos: digitar, formatar, imagem, tabela e compartilhar."],
  ["m8", 8, "verde", "Calcular", "Planilhas", "Células, soma, média e gráfico com dados de Cachoeiras de Macacu."],
  ["m9", 9, "lilas", "Apresentar", "Apresentar e imagens", "Captura de tela, recorte, slides e mapas do Atlas."],
  ["m10", 10, "laranja", "Cidadania", "Cidadania digital", "Checar notícias, privacidade, direitos autorais e inteligência artificial."]
].forEach(([id, num, cor, tipo, titulo, resumo]) => CURSO.unidades.push({ id, num, cor, tipo, titulo, resumo, medalha: { nome: titulo, sigla: "M" + num }, licoes: [] }));
