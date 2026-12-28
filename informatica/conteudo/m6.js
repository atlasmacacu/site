/* Módulo 6 · Contas, senhas e segurança */
window.CURSO = window.CURSO || { unidades: [] };
(function () {
const T = (aluno, crianca, profTrilha) => ({ aluno, crianca, profTrilha });
CURSO.unidades.push({
  id: "m6", num: 6, cor: "vermelho", tipo: "Segurança", titulo: "Contas, senhas e segurança",
  medalha: { nome: "Guardião(ã) digital", sigla: "M6" },
  resumo: T("E-mail e conta, senha forte, golpes e links falsos, aparelho compartilhado.", "Cuide da sua senha e fuja dos golpes."),
  apresentacao: T("<p>Uma <b>conta</b> é a sua identidade num serviço: e-mail, rede social, plataforma da escola. Ela é protegida por uma <b>senha</b>. Neste módulo, você aprende a usar o e-mail, a criar senhas fortes, a reconhecer golpes e a sair da conta em aparelhos que outras pessoas também usam, como os computadores e tablets da escola.</p>", "<p>Vamos aprender a guardar bem a senha, a desconfiar de mensagens estranhas e a sair da conta quando terminar.</p>"),
  fechamento: {
    pontos: ["Uma conta tem um nome de usuário (muitas vezes, o e-mail) e uma senha. O e-mail tem o formato nome@domínio.", "Senha forte é longa (12 caracteres ou mais), mistura tipos de caractere ou é uma frase de várias palavras, e não é usada em outro lugar.", "A verificação em duas etapas pede um código além da senha: mesmo quem descobrir a senha não entra.", "Golpes usam pressa, prêmios, ameaças e links disfarçados. Ninguém sério pede senha por mensagem.", "Em aparelho compartilhado: saia da conta, não salve a senha no navegador e bloqueie a tela."],
    cola: [["nome@escola.exemplo", "formato de um endereço de e-mail"], ["Anexo (📎)", "arquivo que vai junto com o e-mail"], ["Responder", "responde só para quem mandou"], ["12+ caracteres", "tamanho mínimo de uma senha forte"], ["Duas etapas", "senha + código no celular"], ["Sair da conta", "sempre, em aparelho da escola"], ["Windows + L", "bloquear o computador"], ["Botão de energia", "bloquear o tablet"]]
  },
  licoes: [
  { id: "m6-l1", titulo: "E-mail e conta", minutos: 20,
    resumo: T("O que é uma conta, as partes de um e-mail e como responder com anexo.", "Leia e responda uma mensagem."),
    objetivos: ["Entender o que é uma conta", "Reconhecer as partes de um e-mail", "Responder uma mensagem com um arquivo anexado"],
    blocos: [
      { t: "txt", x: T("<p>Para usar muitos serviços da internet, você precisa de uma <b>conta</b>: um nome de usuário e uma senha. Uma conta de e-mail tem um endereço, como <b>ana.souza@escola.exemplo</b>: antes do @ vem o nome; depois, o <b>domínio</b>, que diz quem oferece a conta.</p><p>Um e-mail tem algumas partes:</p><ul><li><b>Para</b>: o endereço de quem vai receber;</li><li><b>Assunto</b>: em poucas palavras, do que se trata;</li><li><b>Mensagem</b>: o texto, com cumprimento e despedida;</li><li><b>Anexo</b> (📎): um arquivo que vai junto, como um trabalho.</li></ul>", "<p>O e-mail é uma carta pela internet. Ele tem um endereço com @, um assunto e a mensagem. Dá para mandar um arquivo junto: é o anexo.</p>") },
      { t: "sim", id: "sim-email", missao: "email", titulo: "Missão: responder à professora", xp: 25 },
      { t: "nota", tipo: "dica", x: "<p>Escreva o assunto sempre, e use um tom educado: \"Bom dia, professora. Segue o meu resumo. Obrigada, Ana.\" Quem recebe muitos e-mails agradece.</p>" },
      { t: "txt", so: "tablet", x: T("<p>No tablet, o e-mail costuma ficar no aplicativo <b>Gmail</b>. O botão Escrever fica embaixo, à direita, e o clipe 📎 anexa arquivos.</p>", "<p>No tablet, o e-mail fica no aplicativo Gmail.</p>") },
      { t: "nota", tipo: "prof", x: "<p>Antes de pedir que a turma use e-mail de verdade, confira as regras da escola e da rede para contas de estudantes. Com crianças, faça o envio junto com a turma, numa conta da escola, e nunca peça senhas pessoais.</p>" },
      { t: "quiz", q: "Num endereço de e-mail, o que vem depois do @?", ops: ["O domínio, que diz quem oferece a conta", "A senha da pessoa, escondida", "O assunto da mensagem"], certa: 0, exp: "Em ana.souza@escola.exemplo, escola.exemplo é o domínio." }
    ] },
  { id: "m6-l2", titulo: "Senha forte", minutos: 20,
    resumo: T("Como criar uma senha forte e fácil de lembrar, e a verificação em duas etapas.", "Uma senha que ninguém adivinha."),
    objetivos: ["Reconhecer uma senha fraca", "Criar uma senha forte", "Ativar a verificação em duas etapas"],
    blocos: [
      { t: "txt", x: T("<p>Senha fraca é aquela fácil de adivinhar: 123456, o seu nome, a data do seu aniversário, o nome do time. Programas de golpistas testam milhões dessas por segundo. Uma <b>senha forte</b>:</p><ul><li>tem <b>12 caracteres ou mais</b>;</li><li>mistura letras minúsculas, MAIÚSCULAS, números e símbolos, <b>ou</b> é uma <b>frase-senha</b>, com três ou mais palavras que só você junta;</li><li><b>não é usada em outro lugar</b>: se um site vazar, as outras contas ficam seguras.</li></ul>", "<p>Senha forte é comprida e difícil de adivinhar. Nada de 123456 ou do seu nome! Uma frase engraçada, com várias palavras, é uma ótima senha.</p>") },
      { t: "tab", cab: ["Senha", "Por quê"], linhas: [["123456", "Fraca: é a mais usada do mundo"], ["ana2014", "Fraca: nome e ano"], ["Vasco1898", "Fraca: time e ano de fundação, fácil de adivinhar"], ["Lontra-pula-no-Guapiaçu", "Forte: frase longa (não use esta, invente a sua!)"]] },
      { t: "sim", id: "sim-senha", missao: "senha", titulo: "Missão: senha forte", xp: 25 },
      { t: "txt", x: T("<p>A <b>verificação em duas etapas</b> pede, além da senha, um código que chega no celular ou num aplicativo. Mesmo que alguém descubra a senha, não entra sem o código. Ative sempre que o serviço oferecer.</p>", "<p>Algumas contas pedem a senha e mais um código no celular. É como ter duas fechaduras na porta.</p>") },
      { t: "nota", tipo: "atencao", x: "<p>Senha é só sua. Não conte nem para o melhor amigo. A escola, o banco e o suporte <b>nunca</b> pedem a sua senha por mensagem, e-mail ou telefone.</p>" },
      { t: "quiz", q: "Qual destas é a senha mais forte?", ops: ["Arara-azul-come-banana-na-serra", "joao2012", "12345678"], certa: 0, exp: "Uma frase longa, com várias palavras, é forte e fácil de lembrar. As outras são adivinhadas em segundos." },
      { t: "quiz", q: "Por que não usar a mesma senha em todas as contas?", ops: ["Se uma conta vazar, as outras ficam seguras", "Porque os sites não aceitam senhas repetidas", "Porque a senha perde a validade se for repetida"], certa: 0, exp: "Senhas vazam. Com senhas diferentes, o estrago fica numa conta só." }
    ] },
  { id: "m6-l3", titulo: "Golpes e links falsos", minutos: 20,
    resumo: T("Os sinais de um golpe e o que fazer quando desconfiar.", "Descubra as mensagens de golpe."),
    objetivos: ["Reconhecer os sinais de um golpe", "Conferir para onde um link leva", "Saber o que fazer diante de uma mensagem suspeita"],
    blocos: [
      { t: "txt", x: T("<p>Golpistas mandam mensagens por e-mail, SMS, WhatsApp e redes sociais tentando fazer você clicar num link, passar a senha ou pagar alguma coisa. Os sinais mais comuns:</p><ul><li><b>pressa ou ameaça</b>: \"urgente\", \"sua conta será bloqueada hoje\";</li><li><b>prêmio bom demais</b>: \"você ganhou\" um sorteio do qual não participou;</li><li><b>pedido de senha, código ou dinheiro</b>;</li><li><b>endereço estranho</b>: parecido com o verdadeiro, mas com letras trocadas ou finais esquisitos;</li><li><b>link disfarçado</b>: mostra um endereço, mas leva para outro.</li></ul>", "<p>Golpe é uma mensagem que tenta enganar você. Desconfie quando a mensagem tem pressa, promete prêmio ou pede senha ou dinheiro. Na dúvida, não clique e chame um adulto.</p>") },
      { t: "ilus", svg: ILUS.golpe, leg: "Os quatro sinais de alerta numa mensagem de golpe." },
      { t: "sim", id: "sim-golpes", missao: "golpes", titulo: "Missão: caça aos golpes", xp: 30 },
      { t: "txt", x: T("<p><b>Desconfiou? Faça assim:</b> não clique no link e não responda. Se a mensagem diz que é do banco, da escola ou de uma loja, digite você mesmo o endereço do site oficial, ou ligue para o número que você já conhece. Avise um adulto e apague a mensagem. Um golpe muito comum no WhatsApp é alguém dizer que é um parente com número novo e pedir um Pix: ligue para o número antigo da pessoa antes de qualquer coisa.</p>", "<p>Se desconfiar: não clique, não responda e mostre para um adulto.</p>") },
      { t: "nota", tipo: "curio", x: "<p>Esse tipo de golpe tem um nome em inglês: <b>phishing</b>, que soa como \"fishing\", pescar. O golpista joga a isca e espera alguém morder.</p>" },
      { t: "quiz", q: "Chega um SMS: \"Seu CPF será bloqueado hoje. Regularize no link.\" O que fazer?", ops: ["Não clicar e procurar o site oficial digitando o endereço", "Clicar rápido, antes que bloqueie", "Responder com o número do CPF para confirmar"], certa: 0, exp: "Pressa e ameaça são sinais de golpe. Confira só pelo site oficial, digitado por você." },
      { t: "quiz", q: "Como saber para onde um link leva antes de clicar?", ops: ["Parar a setinha em cima dele (no tablet, tocar e segurar) e ler o endereço", "Ver se o link está em azul", "Contar quantas letras o link tem"], certa: 0, exp: "O endereço de verdade aparece embaixo da janela ou num menu. Se for diferente do texto, desconfie." }
    ] },
  { id: "m6-l4", titulo: "Computador e tablet compartilhados", minutos: 20,
    resumo: T("Sair da conta, não salvar senha, bloquear a tela e cuidar das permissões.", "Saia da conta quando terminar."),
    objetivos: ["Sair da conta ao terminar", "Bloquear o computador e o tablet", "Entender as permissões dos aplicativos"],
    blocos: [
      { t: "txt", x: T("<p>Os computadores e tablets da escola são usados por muitas pessoas. Quando terminar:</p><ul><li><b>saia da conta</b> (e-mail, plataforma, rede social): o botão Sair fica, quase sempre, no seu nome ou na sua foto, no alto;</li><li>se o navegador perguntar \"Salvar senha?\", responda <b>Nunca</b>;</li><li>feche os programas e <b>bloqueie</b> a tela se for se afastar.</li></ul><p>A <b>janela anônima</b> do navegador (Ctrl + Shift + N no Chrome) não guarda o que você fez quando é fechada. Mas ela não esconde você da escola nem dos sites, e você ainda precisa sair da conta.</p>", "<p>Quando acabar de usar o computador ou o tablet da escola, saia da sua conta. Assim o próximo colega não entra nas suas coisas.</p>") },
      { t: "sim", id: "sim-sair", missao: "sair", titulo: "Missão: sair e bloquear", xp: 20 },
      { t: "h3", x: "Permissões dos aplicativos", trilha: ["jovens", "prof"] },
      { t: "txt", trilha: ["jovens", "prof"], x: T("<p>Aplicativos pedem <b>permissões</b>: usar a câmera, o microfone, a localização, os contatos. Pergunte-se: esse aplicativo precisa disso? Um jogo de palavras não precisa da sua localização. No tablet, as permissões ficam em <b>Configurações › Aplicativos</b>, escolhendo o aplicativo. Na escola, instale aplicativos só com a autorização do professor e pela loja oficial (Play Store).</p>") },
      { t: "txt", so: "tablet", x: T("<p>No Galaxy Tab da escola, o <b>botão de energia</b> (na lateral) bloqueia a tela com um toque. Em Configurações › Tela de bloqueio dá para definir um PIN. Para sair da conta no Chrome do tablet, abra o site e use o botão Sair dele.</p>", "<p>No tablet, um toque no botão de energia, do lado, bloqueia a tela.</p>") },
      { t: "nota", tipo: "prof", x: "<p>Combine com a turma um ritual de fim de aula: sair da conta, fechar os aplicativos e conferir o aparelho do colega ao lado. Em pouco tempo vira hábito.</p>" },
      { t: "quiz", q: "Você terminou de usar o e-mail no computador da escola. O que faz?", ops: ["Sai da conta e fecha o navegador", "Só fecha a janela, a conta sai sozinha", "Deixa aberto para o próximo usar"], certa: 0, exp: "Fechar a janela nem sempre sai da conta. Use o botão Sair." },
      { t: "quiz", q: "Um aplicativo de lanterna pede acesso aos seus contatos. O que pensar?", ops: ["Lanterna não precisa de contatos: é melhor negar", "Todo aplicativo precisa dos contatos para funcionar", "Se pediu, é porque é seguro"], certa: 0, exp: "Desconfie de permissões que não têm a ver com o que o aplicativo faz." },
      { t: "conf", id: "conf-m6-sair", x: "Saí da minha conta e bloqueei o aparelho da escola ao terminar", xp: 10 }
    ] },
  { id: "m6-virus", titulo: "Vírus e programas maliciosos", minutos: 10,
    resumo: T("O que são vírus e outros programas maliciosos, como chegam e como se proteger.", "Programas do mal e como fugir deles."),
    objetivos: ["Entender o que é um programa malicioso", "Reconhecer como eles chegam", "Proteger o computador e o celular"],
    blocos: [
      { t: "txt", x: T("<p><b>Programas maliciosos</b> (em inglês, <i>malware</i>) são softwares feitos para causar dano: apagar ou sequestrar arquivos, roubar senhas, espionar ou usar o aparelho sem que o dono saiba. O mais conhecido é o <b>vírus</b>, mas há outros: o <b>ransomware</b> tranca os arquivos e pede dinheiro para liberar; o <b>spyware</b> espiona o que você digita; os <b>aplicativos falsos</b> imitam apps conhecidos.</p>", "<p>Existem programas do mal que estragam o computador ou roubam senhas. Eles se escondem em links e arquivos estranhos.</p>") },
      { t: "tab", cab: ["Como chegam", "Como se proteger"], linhas: [["Anexos e links em e-mails e mensagens", "Não abra o que você não esperava, mesmo que pareça vir de um conhecido"], ["Downloads de sites desconhecidos", "Baixe programas e apps só de lojas oficiais e sites dos fabricantes"], ["Pen drives de outras pessoas", "Não abra programas (.exe) de pen drives; use antivírus"], ["Programas \"piratas\" e jogos de graça duvidosos", "Prefira versões gratuitas oficiais"], ["Sistema desatualizado", "Instale as atualizações (Windows Update e atualizações do Android)"]] },
      { t: "txt", x: T("<p>O Windows já vem com um antivírus, a <b>Segurança do Windows</b>, que fica ligado o tempo todo. Mantenha o sistema atualizado e faça <b>cópias de segurança</b> (backup) dos arquivos importantes na nuvem ou num pen drive: se algo der errado, eles não se perdem.</p>", "<p>Mantenha o computador atualizado e só baixe aplicativos da loja oficial.</p>") },
      { t: "nota", tipo: "prof", x: "<p>Ligue esta lição às de golpes e de senha forte: quase todo ataque começa com alguém clicando num link ou abrindo um anexo. Um bom exercício é analisar com a turma mensagens suspeitas reais (sem clicar), apontando os sinais.</p>" },
      { t: "quiz", q: "Um colega mandou um arquivo <i>jogo-gratis.exe</i> por mensagem. O que fazer?", ops: ["Não abrir e perguntar ao colega se foi ele mesmo que mandou", "Abrir logo, porque veio de um colega conhecido", "Abrir só se o computador estiver desligado da internet"], certa: 0, exp: "Arquivos .exe são programas e podem esconder vírus. Contas de conhecidos também podem ser invadidas." },
      { t: "quiz", q: "Qual destas atitudes mais protege os seus arquivos de um ransomware?", ops: ["Ter cópias de segurança na nuvem ou num pen drive", "Deixar o computador sempre ligado na tomada", "Usar a mesma senha em todos os sites"], certa: 0, exp: "Com uma cópia de segurança, mesmo que os arquivos sejam trancados, você não perde o que é importante." }
    ] }
  ]
});
})();
