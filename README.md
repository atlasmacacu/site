# Atlas Macacu — site (versão GitHub Pages)

Site estático, sem banco de dados e sem programação para atualizar o conteúdo do dia a dia.

## O que tem no site

| Página | O que faz |
|---|---|
| Início | Busca em todo o Atlas, atalhos, as cinco partes, mapas em destaque, novidades |
| O Atlas | Leitor página a página (108 págs.), sumário por capítulo, busca no texto, downloads: PDF leve, completo e por capítulo |
| Mapas | 22 mapas em miniatura, filtro por parte e por palavra; ao clicar: ampliação com zoom, download em alta (Drive) e versão para redes/e-mail (JPG 1920 px) e link direto do mapa |
| Jogos | Onde fica?, Palavras do Atlas e Travessia de Macacu |
| Equipe | Projeto PIBIC em andamento (texto + integrantes com foto, bio e Lattes) e quem elaborou o Atlas (foto e Lattes de cada pessoa) |
| Projeto · Eventos · Dúvidas | Conteúdo institucional |
| Páginas extras | Criadas pela aba `paginas` da planilha (ex.: `#p-curso-de-formacao`) |
| Área da equipe | Instruções de atualização |

Links diretos funcionam: `#pagina-54` abre a página 54 no leitor; `#mapa-geologico` abre o mapa geológico ampliado.

## Pastas

```
index.html              textos fixos e estrutura
assets/css/site.css     visual (cores das partes do Atlas, Montserrat + Nunito Sans)
assets/js/site.js       funcionamento
assets/atlas/paginas/   108 páginas do Atlas (WebP 1400 px) para o leitor
assets/atlas/mini/      miniaturas das páginas
assets/mapas/mini/      miniaturas dos mapas (640 px)
assets/mapas/social/    versão para redes e e-mail (JPG 1920 px)
data/*.json             conteúdo: mapas, capítulos, jogos, eventos, notícias, dúvidas, equipe, config
data/busca.json         texto das 108 páginas (índice da busca)
pdf/                    PDF leve (21 MB) e um PDF por capítulo
```

## Publicar

1. Na conta GitHub do projeto (atlasmacacu@gmail.com), crie o repositório **atlas** e envie todo o conteúdo desta pasta (Add file › Upload files; arraste as pastas).
2. Settings › Pages › Branch `main` / root › Save. O site fica em `https://atlasmacacu.github.io/atlas/`.
3. Para usar **atlasmacacu.com.br**: em Settings › Pages › Custom domain, digite `www.atlasmacacu.com.br`; no painel do domínio, troque o registro CNAME de `www` (hoje apontado para o Google Sites) para `atlasmacacu.github.io`. Marque “Enforce HTTPS” quando liberar.

O PDF completo (60 MB) continua no Google Drive; o link está em `data/config.json`.

## Atualizar sem programar (planilha)

1. Suba `Planilha_conteudo_site_Atlas_Macacu.xlsx` no Drive e abra como Planilhas Google.
2. Arquivo › Compartilhar › Publicar na Web › escolha a aba (ex.: `mapas`) › formato CSV › Publicar. Repita para cada aba.
3. Cole cada link em `data/config.json`, no campo correspondente de `"planilha"` (dá para editar direto no site do GitHub, ícone de lápis).

A partir daí a equipe só mexe na planilha: o site lê as abas publicadas a cada visita (o Google leva alguns minutos para atualizar o CSV). Se a planilha falhar, o site usa os arquivos `data/*.json`.

### Abas da planilha
`mapas`, `noticias`, `eventos`, `jogos`, `faq`, `equipe`, `pibic`, `textos` (textos fixos, como a apresentação do PIBIC) e `paginas` (cada linha vira uma página; `menu` = sim/nao). O passo a passo completo está no guia da equipe (Google Docs).

### Mapa novo
Suba o arquivo original na pasta de mapas do Drive (compartilhar: qualquer pessoa com o link pode ver), cole o link em `drive_alta`. Opcional: suba também a versão leve e cole em `drive_redes`. Miniatura e ampliação são geradas pelo Drive.

### Links em alta resolução dos 22 mapas atuais
Preencha `drive_alta` de cada mapa com o link do arquivo original no Drive. Enquanto estiver vazio, o botão abre a pasta de mapas.

## Menu (aba `menu`)
Colunas `id, titulo, link, cor, mostrar, ordem`. `mostrar = nao` esconde o item sem apagar a página (ex.: `programando`, o curso Programando com o Atlas, ainda escondido). Sem a aba, vale `data/menu.json`.

## Patrimônios e fotos do público
- Página `patrimonios/` (detalhes em `patrimonios/README.md`), editável pela aba `patrimonios`.
- Fotos enviadas pelo público ficam pendentes no Firebase. A equipe aprova em `patrimonios/equipe.html` (login Google).
- Regras do Firebase de todos os jogos e das fotos: `firebase/firestore.rules` (colar em Firebase › Firestore › Regras › Publicar).

## Jogos como aplicativo (ícone próprio) e divulgação
- Cada jogo tem o seu `manifest.webmanifest` na própria pasta e ícones em `assets/app/jogos/` (192, 512, apple, favicon, imagem de prévia `-og.jpg` e QR code). Instalado, o jogo abre o mesmo endereço do site: mesmo login, mesmos rankings.
- `assets/js/instalar.js` (uma linha no `<head>` de cada jogo) mostra o botão **Instalar** na tela inicial: Android/Chrome/Edge instalam com um toque; iPhone/iPad recebem o passo a passo; dentro do Instagram/Facebook pede para abrir no navegador. O painel também tem **Compartilhar** e o convite para conhecer o Atlas.
- `data/apps.json`: nome, nome curto (embaixo do ícone), descrição, chamada e `divulgar` (sim/nao) de cada jogo. Com `nao`, o jogo funciona e pode ser instalado por quem tem o link, mas não aparece na página `jogar/` e fica fora das buscas. **Para lançar um jogo:** troque para `sim` (e, se quiser, coloque o card na aba `jogos`).
- `jogar/`: página para divulgar (todos os jogos lançados, com Jogar, Instalar e QR code). `jogar/?equipe=1` mostra também os não divulgados.
- `jogar/divulgar.html` (equipe): textos prontos para WhatsApp e Instagram, downloads (ícone, imagem para redes, QR code) e cartazes A4 para imprimir.
- Jogo novo: crie a pasta, copie o bloco `<!-- App do jogo -->` do `<head>` de outro jogo trocando o nome da pasta, crie o `manifest.webmanifest` e os ícones, e acrescente o jogo em `data/apps.json`. `trilhadasesferas/` e `conquista/` já estão prontas com página provisória: é só trocar o `index.html` pelo do jogo, mantendo o bloco.
- Divulgue sempre o endereço `www.atlasmacacu.com.br/<jogo>` (o `atlasmacacu.github.io/site/...` é outro endereço para o navegador e teria outro login salvo).

## Conta e "Quem está jogando?" (jogos)
- `assets/js/conta.js`, carregado pelos 4 jogos. Login com Google uma vez por aparelho e vários jogadores por conta (apelido, avatar, escola/turma opcional, senha de 4 números opcional).
- Ligar para todos: `data/config.json` › `"conta": {"ativa": true}`. Testar antes: abra um jogo com `?conta=1` no fim do endereço (`?conta=0` desliga o teste).
- Senha esquecida: quem cuida da conta Google toca em "Gerenciar jogadores", confirma a senha do Google e cria outra.
- Os resultados do ranking guardam `uid` e `jogador`. Regras em `firebase/firestore.rules`.

## Ranking geral do Palavras do Atlas e painel
- Palavras do Atlas: abas "Hoje" e "Geral" e filtros por escola e turma. O geral soma os pontos de cada jogador com login (coleção `placar_palavras`), um resultado por dia: 60 pontos na 1ª tentativa, 50 na 2ª … 10 na 6ª, mais 5 por participar.
- Com login, cada jogador tem a própria partida do dia no mesmo aparelho.
- Painel da equipe: `painel/` (login Google da equipe) com contas, jogadores, escolas, partidas por jogo e fotos.
