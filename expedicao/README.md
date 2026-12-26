# Expedição Macacu 3D (Atlas Macacu)

> As regras de `firestore.rules` desta pasta são uma cópia do arquivo completo `firebase/firestore.rules`, que vale para o site e para todos os jogos. Colar uma versão antiga ou parcial no Firebase apaga as regras dos outros jogos.


Jogo de exploração livre pelo relevo de Cachoeiras de Macacu em 3D, com a Lontrilha e os super-heróis geológicos do Atlas Macacu.
Capítulo 1 (versão de teste): **O giro das águas**, com a Hidrosfera.

## O que tem na fase
- Mapa 3D do município com dados reais: MDE (curvas de nível do IBGE, base RJ25), limite municipal do IBGE, rede hidrográfica completa (5.449 trechos, 2.869,6 km), 56 afluentes com nome, 2.529 nascentes, uso e cobertura do solo 2019 (UERJ/FFP) e as bacias do Macacu, Guapiaçu e São João (Atlas, p. 77).
- Escala: 1 unidade do jogo ≈ 40,5 m (ajustada pelo limite do IBGE).
- 7 gotas com perguntas de nível 1 (6º e 7º ano) e nível 2 (8º e 9º ano e Ensino Médio), sorteadas entre perguntas equivalentes.
- 30 cartas: 16 do Atlas (com página) e 14 de conceitos básicos de bacia hidrográfica.
- 5 desafios no mapa: Encontro das águas, Margem certa, Caça às nascentes, Sobre o divisor e Rio limpo.
- Missão inicial: limpar os rios dos três núcleos urbanos (Papucaia, Japuíba e Sede), fechando os canos de esgoto e recolhendo o lixo. Depois disso a Hidrosfera aparece e as gotas se abrem.
- A fase só termina na nascente do rio Macacu, depois de todas as gotas e de todos os desafios.
- Nascentes: contador no canto da tela; bônus de 5.000 pontos com 1.000 nascentes e bônus em dobro com todas as 2.529.
- Queimadas na Serra do Soarinho (Monumento Natural Municipal) e perto do Valério; RJ-116 e RJ-122 asfaltadas; aviso de limite com os municípios vizinhos.
- Ranking com o nível (coleção `ranking_expedicao`).

## Capítulo 2 · Os humores da Atmosfera

- Escolha o capítulo no menu (ou abra `index.html?cap=2`). O mapa descoberto no capítulo 1 continua no capítulo 2 (fica guardado no navegador).
- Missão inicial: montar 3 estações meteorológicas (Tropical, Tropical Ameno e Subtropical) para a Atmosfera aparecer na rampa de voo livre do Soarinho.
- O tempo muda durante o jogo (sol, nublado, chuva e tempestade), mais forte nas serras. Calor extremo na baixada, inundações, enxurradas, deslizamentos, corridas de massa e raios seguem os mapas do Atlas.
- 37 cartas, 7 nuvenzinhas e 6 desafios: estações, ar-condicionado nas 11 escolas, sirenes da Defesa Civil, mudas nas encostas, voo livre e chuva na serra.
- `mapa/clima.png`: R = unidade climática (p. 69), G = inundação × 16 + movimento de massa (p. 83), B = enxurrada (1) e corrida de massa (2). Redesenhados das figuras do Atlas.
- `js/fase2.js`: conteúdo do capítulo 2 (textos, perguntas e posições).
- Escolas: shapefiles de unidades escolares enviados pelo professor.

## Atualização de 05/12

- **Cidades:** casas alinhadas às ruas do IBGE (arruamento) dentro das áreas urbanas do uso do solo 2019; ruas 3D (asfalto e terra); estradas rurais na textura; rio mais estreito dentro das cidades.
- **Água:** `mapa/agua.png` (1 unidade) define onde é rio de verdade; rios animados (correnteza, brilho, espuma, barrentos na chuva).
- **Capítulo 2:** inundação visível nas várzeas de risco alto (p. 83) durante as tempestades; corridas de massa que descem os vales.
- **Campo:** lavouras ilustrativas nos assentamentos de São José da Boa Morte, Quizanga e Marubaí (p. 31 e 35) e áreas cultivadas do IBGE; bois nos pastos (p. 80).
- **Parapente:** rampas do Soarinho e da Cavada (p. 7, 59 e 85); térmicas com urubus; liberado depois de encontrar o herói do capítulo.
- **Sons:** música por capítulo, ambiente (mata, rios, cidade, chuva, vento) e passos conforme o chão; tudo gerado no navegador.
- **Aparelho:** escolha no menu entre "Celular ou tablet" (mais leve, resolução automática) e "Computador" (mais detalhe). Também por endereço: `?modo=celular` ou `?modo=pc`.
- **Placas de limite** com os municípios vizinhos (no lugar dos nomes pintados no chão).
- Scripts de geração (fora do zip): `build.py`, `urbano.py`, `lavouras.py`.

## Arquivos
- `index.html`, `css/`: telas e menus no estilo do Atlas.
- `js/fase1.js`: conteúdo do capítulo (cartas, perguntas, falas, desafios). A primeira alternativa de cada pergunta é a correta; o jogo embaralha.
- `js/jogo.js`: o jogo (mapa 3D, movimento, poderes, desafios, ranking).
- `js/config.js`, `js/ranking.js`: Firebase (mesmo projeto dos outros jogos).
- `mapa/`: relevo (altitude.png), grade (bacias, relevo e uso do solo), afl.png (afluentes com nome), textura, dados e a biblioteca Three.js.
- `img/`: animações dos personagens e imagens do Atlas usadas nas cartas.
- `firestore.rules`: regras dos 4 jogos, agora aceitando o campo `nivel`.

## Teste
Abra `index.html?teste` para jogar direto, sem ir para o ranking.

## Atualização de 05/12 (noite) · mapa a partir do satélite
- **Imagem de satélite (5 m)** enviada pelo autor, georreferenciada no mapa do jogo: casas só onde há construção (inclusive vilas rurais), mata e pastos das baixadas redesenhados, lavouras dos assentamentos sobre os talhões vistos no satélite.
- **Regras do mapa:** nenhuma casa sobre rio ou estrada (conferido casa por casa); estradas e ruas passam por cima dos rios: nos 1.238 cruzamentos o rio some sob a estrada e o leito é aterrado (sem pontes 3D); sem placas de vizinhos (só a mensagem de limite); esgotos na margem dos rios, longe das casas; nada fora do município.
- **Rios:** largura cresce da nascente para a foz e afina suavemente nas cidades (sem degrau na retificação).
- **Jogo:** dicas do botão de ação aparecem uma vez, pequenas; instruções repetidas não voltam a cada passo; barra de carregamento com porcentagem; Modo fácil (perguntas do 6º/7º ano, 5 vidas) e Modo difícil (8º ano ao EM, 3 vidas, pontos ×1,5); cartas com foto inteira no celular deitado.

- HUD: cartas pegas logo abaixo das vidas. Mensagem do desafio aparece inteira por 10 s e depois só o título (toque para ver de novo).

## Capítulo 3 · A pele da Terra (Litosfera) — 05/12
- Mapas geológico (p. 54), de padrões de relevo (p. 64) e de solos (p. 71) redesenhados do Atlas e alinhados ao limite do município: `mapa/lito.png` (R = rocha, G = relevo, B = solo).
- Litosfera (folha `img/litosfera.webp`) escala paredões; com a ação, mostra a "tatuagem" no chão (geologia → relevo → solos). Tecla C ou botão 🗺 (T continua trocando o personagem). O painel “Onde estou?” mostra a camada ativa e, ao tocar, a legenda com as cores.
- 7 pedrinhas (perguntas nos modos fácil e difícil), 35 cartas do Atlas, desafios: amostras de rocha, linha do tempo, três degraus do relevo, trincheiras de solo, geopatrimônio e a escarpa que recua.
- Rodovias ficam por cima das ruas e dos rios; aviso de nascente só nas 20 primeiras; botões do celular sem cobrir o desafio.

## Capítulo 4 · O calor que vem de dentro (Pirosfera) — 06/12
- Time completo: Lontrilha, Hidrosfera, Atmosfera, Litosfera e, depois dos 3 sinais do ponto quente no Soarinho, a Pirosfera.
- Viagem no tempo: 7 marcos (subducção, colisão, pós-colisão, abertura do Atlântico, ponto quente, degraus da serra, hoje). Só a Pirosfera desperta o magma; as rochas daquela era acendem no chão.
- Fogo sem querer: andando pela vegetação, a Pirosfera solta faíscas. Foco pequeno → Hidrosfera (jato); incêndio grande na mata → Atmosfera (chuva); fogo na encosta → Litosfera (aceiro). Perto do fogo, o botão de ação chama direto o herói certo.
- 7 brasas com perguntas, 25 cartas (Atlas, p. 53–63, 74 e 84) e mudas de Mata Atlântica nas bordas de capoeira.
- Menu com imagens fixas dos personagens; cada capítulo baixa só as animações dos personagens que usa.

## 06/12 · desafios temáticos, fogo com escolha e surpresas
- Litosfera e Pirosfera andam de frente e de costas com os vídeos originais. Personagens mais lentos (andar 7,5; correr 14) e pernas em ritmo mais natural.
- Camadas: botão 🗺 abre um seletor (Normal, Geologia, Relevo, Solos, Fechar); a legenda tem ✕ para desligar e, no celular, tocar nela fecha o painel.
- Cap. 3: 6 cartas básicas novas e 4 desafios temáticos (areia do Guapiaçu, casa na encosta, solo que alimenta a feira, trilha limpa).
- Cap. 4: 3 desafios temáticos (boato do vulcão, queimar lixo não, capoeira ou pasto) e projetos de replantio (CEDAE Taboado, INEA Setenta, REGUA Guapiaçu).
- Fogo: faíscas a cada 2–3 min; o jogador escolhe quem apaga (o herói certo apaga mais rápido e dá mais pontos) ou deixa para depois (o fogo se espalha a cada 30 s e tira 50 pontos).
- Surpresas: boia no rio Macacu (cap. 1), parapente (cap. 2), escalada na Pedra do Colégio (cap. 3), balão de ar quente (cap. 4).

## 06/12 (tarde) · esgotos, ETEs, escolas e protagonismo
- **Esgotos novos:** cabeceira de concreto com cano, jato com gotas, espuma e mancha que se espalha no rio. Ao fechar, aparece uma tampa verde e a mancha some aos poucos.
- **Uma ETE (Estação de Tratamento de Esgoto) por núcleo:** Papucaia, Japuíba e Sede. Quando o rio do núcleo fica limpo, a ETE surge e aparece uma carta explicando o tratamento (Atlas, p. 75).
- Escolas: só as 11 da missão do capítulo 2, nas posições e com o prédio de antes (a versão com as 44 escolas foi retirada).
- **Protagonismo (opção C):** o jogador controla a Lontrilha e o herói da fase. Os heróis das fases anteriores viram ajudantes: botão **Ajuda** (tecla **H**), com espera de 40 s. Hidrosfera devolve 1 vida, Atmosfera revela o mapa em volta, Litosfera dá escudo por alguns segundos. Perto de um incêndio, o ajudante escolhido aparece para apagar.
- As missões principais (ar-condicionado nas escolas, sirenes, amostras, trincheiras) só podem ser feitas pelo herói da fase; com a Lontrilha, o botão chama o herói.

## 06/12 (noite) · ajustes pedidos
- Cartas com foto: imagem inteira (sem corte), ao lado do texto no PC e no celular deitado.
- Patrimônios naturais reposicionados pelo mapa de atrativos do Atlas (p. 64): Sete Quedas (Boca do Mato), Terceira Dimensão, São Joaquim, Pedra do Faraó, Focinho de Porco, Pedra da Lagoinha/Morro do André e Pico da Caledônia. Cartas de rochas e solos dos capítulos 3 e 4 ficam sobre a unidade certa dos mapas do Atlas.
- Capítulo 2: as estações meteorológicas só começam a medir quando o jogador aperta a ação.
- Pedra do Colégio, Pedra do Faraó e Pedra do Focinho de Porco modeladas como paredões rochosos (o relevo do jogo acompanha a forma).
- Fim de cada capítulo: pergunta se o jogador quer continuar explorando (cartas que faltam) ou seguir para a próxima aventura. Na exploração livre, a pausa tem o botão “Concluir o capítulo”.
- Surpresas com estrela laranja (★) no mapa, aviso quando perto e item “Surpresa do capítulo” na lista de missões com “Seguir”. As rampas de voo livre do capítulo 2 voltaram (tinham sumido dos dados).
- Gleissolo (feira) dentro do município; trilha da Pedra do Colégio ao redor da pedra.
- Mensagem da Litosfera que travava ao entregar a colheita na feira: corrigida (cartas esperam o diálogo terminar).
- Capítulo 2: escolas da Sede fora da rodovia, prédios novos e menores (bloco com varanda, barrado e telhado; CIEP de três andares com caixa-d’água).
- Cartas repetidas entre capítulos substituídas por cartas novas do Atlas.
- Balão de ar quente (capítulo 4) só voa com a Pirosfera.
- Escolas do capítulo 2 nas coordenadas dos shapefiles da prefeitura e do Estado (deslocamento máximo de 61 m, só onde o prédio cairia sobre a rodovia); prédios menores.

## 07/12 · Raio-X da Terra (capítulo 4)
- Novo desafio da Pirosfera: Visão de calor (tecla V ou botão Calor no celular). O chão vira o mapa geológico do Atlas e as rochas que nasceram do magma brilham em laranja. A visão dura cerca de 14 s e recarrega em cerca de 22 s.
- Termômetro à esquerda: Frio, Morno, Quente, Fervendo! conforme a distância do afloramento mais próximo. Com a visão ligada, a seta também aponta para ele.
- 5 afloramentos para encontrar e classificar (Atlas, p. 55 a 59): granito da colisão (Suíte Cassorotiba), granito pós-colisional (Nova Friburgo), dique de diabásio, rocha alcalina do Soarinho e gnaisse metamórfico do Grupo São Fidélis (o que não brilha: transformado pelo calor e pela pressão).
- Celular deitado: contadores (vidas, cartas, temperatura, itens) em coluna ao lado do minimapa, sem encostar nos botões; a faixa da missão e os avisos encolhem quando há 3 ou 4 botões na tela. Corrigido o conflito entre o botão Calor e a barra de calor do capítulo 2.

## 07/12 · esgotos refeitos
- Canos reposicionados: na margem do rio, a pelo menos ~220 m do eixo da rodovia, longe das ruas e casas, com a boca virada para a água.
- Gráfico novo: cabeceira de concreto com textura (juntas, mancha úmida, escorridos e limo), cano com borda, jato com sombreador próprio (correnteza animada e espuma suja) que cai e escorre pelo barranco, respingos redondos e espuma no ponto de queda.
- A mancha de esgoto agora é pintada na própria água do rio, descendo a correnteza e clareando com a distância (sem as faixas transparentes por cima do terreno). Ao fechar o cano, a mancha some aos poucos.
- Retiradas as faixas marrons semitransparentes que cobriam os rios dos núcleos (eram elas os "retângulos picotados") e a faixa amarela do agrotóxico no Guapiaçu: as duas sujeiras agora são pintadas na própria água.
- Marcador de missão: em vez da coluna laranja de 70 m que cruzava a tela, um feixe curto com degradê e um anel pulsando no chão.

## Editor (dezembro de 2026)
Endereço: `.../editor.html`. O editor abre o mapa 3D (Expedição) ou os formulários com prévia (Travessia) e salva tudo sozinho.

**Quem pode o quê**
- Donos: joaogaspar1409@gmail.com e atlasmacacu@gmail.com. Os dois editam e gerenciam a equipe (botão 👥 Equipe).
- Só **atlasmacacu@gmail.com aprova e publica**. As outras pessoas com permissão de publicar clicam em “Enviar para aprovação”, e o pedido fica aguardando no 🕘 Histórico.
- Quem não está na lista não consegue ler nem salvar nada. Isso é bloqueado pelas regras do Firebase (`firestore.rules`), não só pela tela.

**Como funciona o salvamento**
- Existe **um único rascunho compartilhado** por jogo, salvo automaticamente cerca de 2 s depois de cada mudança. Há também uma cópia de segurança neste computador, caso a internet caia.
- **Histórico:** até 40 versões. As mais antigas são apagadas sozinhas, mas os pedidos pendentes e a versão publicada nunca são apagados. Uma versão automática é criada a cada 20 min de trabalho.
- **Ctrl+Z / Ctrl+Y** desfazem e refazem. “Restaurar no rascunho” volta a qualquer versão do histórico.
- O jogo baixa **só o que foi publicado**: um pacote pequeno, apenas com as diferenças (normalmente poucos KB). Rascunhos e histórico nunca chegam aos jogadores. Se a internet falhar, o jogo usa a última cópia guardada no aparelho ou roda sem as edições.

**▶ Testar:** abre o jogo com o rascunho numa moldura de celular (em pé ou deitado), tablet ou PC, sem publicar nada e sem ir para o ranking.

**Configuração (uma vez, no console do Firebase, projeto atlasmacacu-d2fd3)**
1. Authentication → Começar → Método de login → **Google** → Ativar → e-mail de suporte atlasmacacu@gmail.com → Salvar.
2. Authentication → Configurações → **Domínios autorizados** → Adicionar `atlasmacacu.com.br` (e `www.atlasmacacu.com.br`).
3. Firestore Database → **Regras** → apague tudo, cole o conteúdo de `firestore.rules` → Publicar. Este arquivo já inclui as regras dos rankings dos quatro jogos.

**Expedição: ferramentas do editor** (Selecionar, Casas, Árvores, Ruas, Rios, Modelos 3D, Textos e missões, Cores e texturas)
- Selecionar: clique em casa, árvore, rua, placa, modelo ou pino (ponto do jogo); arraste para mover; Delete apaga; Ctrl+D duplica.
- Casas: colocar, pincel (constrói um bairro) e apagar. Tem tipo, tamanho, giro (ou alinhado à rua) e cores.
- Árvores: uma a uma, pincel com densidade e apagar. Tem tamanho e cor.
- Ruas: desenhar ponto a ponto (encaixa nas ruas existentes) e editar o traçado. Tem largura, cor e asfalto ou terra.
- Rios: pintar ou apagar água (rio principal/lago ou afluente). O personagem nada onde houver água.
- Modelos 3D: enviar .glb (até 15 MB), colocar no mapa, ajustar altura (1 ≈ uma casa), giro e elevação. Também dá para substituir todas as árvores ou casas por um modelo.
- Textos e missões: todas as cartas, falas, desafios e perguntas de cada capítulo, as placas das localidades e as imagens das cartas.
- Cores e texturas: paredes, telhados, árvores, ruas e água.
- Arquivos novos: `editor.html`, `js/editor.js`, `js/edicao.js` (aplica o pacote publicado), `js/edicao-nuvem.js` (Firebase), `js/edicao3d.js` (modelos e texturas), `css/editor.css`, `mapa/GLTFLoader.js`, `mapa/BufferGeometryUtils.js`.

## 12/12 · Tela do jogo no editor (📐)
- Nova ferramenta **📐 Tela do jogo**. Escolha Celular ou Computador e o tamanho da tela; o jogo abre parado, com todos os elementos à mostra (mini mapa, placar, botões, missão, avisos, dica, informação do rio, termômetro, joystick e botões de ação).
- Arraste cada caixa para mudar o lugar, puxe o quadradinho do canto para mudar o tamanho, ou esconda o elemento só naquele aparelho. Caixas vermelhas indicam sobreposição.
- Celular e computador têm arrumações separadas. A posição é guardada em relação à borda mais próxima, então funciona em telas de tamanhos diferentes.
- O jogo aplica o que for publicado (`hud` no pacote de edição; regras geradas por `EDICAO.aplicarHud`).
- Correção: os botões do topo (missões, som, pausa) desciam 10 px e encostavam no mini mapa e no placar; a informação do rio no celular cobria a dica de controle.
- A prévia de celular no editor agora simula toque (layout e joystick de celular) e nunca abre em tela cheia.
- Arquivo novo: `js/hud-editor.js` (camada de arrastar e redimensionar, usada também pela Travessia).

## 12/12 (noite) · mapa mais fiel e mais bonito
- **Pedras:** reconstruídas como grupos de blocos com paredões, estrias claras e escuras no granito e mata no topo.
  - **Pedra do Colégio:** bloco alto e domo mais baixo, como na foto do autor. Ganhou a placa do Monumento Natural na entrada da trilha (ponto do shapefile de atrativos).
  - **Pedra do Faraó:** corrigida em cerca de 2,5 km. Agora fica no topônimo do IBGE e no afloramento rochoso do mapa de uso; a carta e o geossítio foram junto.
  - **Pico do André:** novo, no afloramento rochoso a oeste.
- **Chão em alta resolução:** perto do jogador o jogo carrega blocos de 64 unidades com 5 m por pixel (`mapa/hd/`, 177 blocos, ~7,6 MB). Eles juntam a textura do jogo e o detalhe real do satélite (copas da mata, talhões, quadras). Longe do jogador continua a textura geral.
- **Sombras** do sol nas árvores, casas, pedras e placas, mais leves no celular. `?sombras=0` desliga.
- **Casas** com telhado de quatro águas, beiral, porta e janelas. **Árvores** com copa em três volumes, mais escura embaixo.
- **Shapefiles novos:**
  - 1.762 unidades (~70 km) de estradas rurais que faltavam (estradas municipais, outras estradas, arruamento do IBGE);
  - eucaliptais em fileiras (silvicultura do INEA, 1.719 árvores);
  - 26 nomes de serras e morros (topônimos), flutuando sobre o relevo.
- Scripts de geração: `/tmp/hd/tiles.py` (blocos) e `/tmp/vet/extras.py` (estradas, eucaliptos, topônimos).
- Chuva: a área acompanha o zoom; de longe, chove na tela inteira (gotas mais longas e numerosas).
- 12/12 (desempenho): blocos do chão enviados um por vez para a placa de vídeo (sem engasgo ao andar); sombras mais leves (atualizadas a cada 2 quadros), desligadas por padrão no modo celular e desligadas sozinhas se o computador ficar abaixo de ~38 quadros/s (`?sombras=1` força ligar; `?sombras=0` desliga); árvores com metade dos triângulos; menos gotas de chuva.
