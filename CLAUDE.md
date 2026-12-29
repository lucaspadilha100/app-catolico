# Minha Igrejinha — instruções para o Claude

App católico **gratuito e completo, sem anúncio**, para o católico brasileiro:
liturgia diária, terço, Bíblia, orações, novenas, santos, missas perto de mim,
exame de consciência e comunidade de oração. Nasce web e vira app iOS e
Android a partir do MESMO código.

- O que o app tem: `docs/definicao.md` (fonte da verdade do produto).
- Em que ordem se faz: `docs/plano.md`.
- O dono do projeto toca sozinho: tudo o que der para fazer com IA, faz-se —
  com cuidado (ver "Fidelidade católica").

## Git
Tudo direto na **`main`** (a Vercel publica cada push). Branch só quando o
dono PEDIR. ⚠️ Este é o ÚNICO repositório do projeto: nunca escrever no
repositório `quadrum---assessoria-financeira`, que é de outro sistema.

## Stack
React 18 + TypeScript + Vite · Tailwind · **Capacitor** (iOS e Android,
configurado desde o início) · **Supabase** plano gratuito (projeto
`dknrrvspimmldxmutzdt`) · **Vercel** (web).

- Páginas públicas pré-renderizadas para o Google: liturgia de cada dia,
  capítulo da Bíblia, santo, paróquia ("liturgia diária hoje" é das buscas
  mais feitas do Brasil — é a divulgação gratuita).
- URL e chave PUBLICÁVEL do Supabase (`sb_publishable_…`, a antiga "anon key")
  ficam no `.env`, VERSIONADO de propósito (são públicas, vão no bundle).
  ⚠️ `service_role` / `sb_secret_…` nunca entram no repo.
- O ambiente cloud do Claude pode não alcançar `*.supabase.co`: teste ao vivo
  só com o host liberado.
- O app abre e reza **sem conta**. Conta (Google ou e-mail) é opcional:
  sincronizar entre aparelhos e comunidade.

## Banco (Supabase)
- Migração nova em `supabase/migrations/` (timestamp sequencial). A
  **integração do Supabase com o GitHub aplica sozinha** o que chega na `main`
  (conferido em 11/11/2026: a 20261111000000 entrou sem ninguém colar SQL).
  ⚠️ Por isso toda migração precisa poder rodar de novo sem erro (`if not
  exists`, `create or replace`, `drop policy if exists`): o teste roda todas
  duas vezes.
- **Toda regra tem teste** em `src/conta/regras.node.test.ts`: Postgres em
  memória (PGlite) com um `auth` falso (`supabase/testes/base.sql`), papéis
  `anon` e `authenticated`. O teste também barra: tabela pública sem RLS,
  função DEFINER sem `search_path`, função executável por `anon` fora da
  lista.
- ⚠️ Nunca `using (true)` nem `auth.uid() is not null` em dado de pessoa:
  `usuario_id = (select auth.uid())`. Toda função nova: `revoke execute ...
  from public, anon` e `grant` explícito.
- Sincronização (`src/conta/sincronizar.ts`): tabela `sincronizacao`, uma
  linha por chave do localStorage (`CHAVES_SINCRONIZADAS`). Chave nova que é
  da pessoa entra na lista e, se der para juntar, em `mesclar`. O cofre já
  sobe embaralhado com o PIN.
- **Administrador** (painel de paróquias): só nasce pelo SQL Editor
  (`insert into public.administradores ...`), nenhuma tela dá esse poder.
  Gestor de paróquia (secretaria) quem dá é o admin, pelo painel
  (`adicionar_gestor`), e isso marca a paróquia como verificada.
- Migração que só traz DADOS leva `_dados_` no nome (ex.: a carga das
  paróquias de Natal, gerada por `scripts/paroquias/importar_planilha.py` a
  partir de `fontes/paroquias/`, com ids fixos e `on conflict do nothing`):
  os testes de regra rodam sem ela; um teste próprio confere a carga.
- O cliente do Supabase só carrega para quem entra na conta (import
  dinâmico). A contagem de uso é um `fetch` solto, sem identificar ninguém.
- **Lembretes** (`supabase/functions/lembretes/`): a função lê
  `lembrete_inscricoes` com a service_role e manda Web Push; o pg_cron a chama
  a cada 5 minutos (migração 20261122000000). Segredos SÓ no painel do Supabase
  (Edge Functions > Secrets): `VAPID_PUBLICA` e `VAPID_PRIVADA`; a pública
  também está em `src/lembretes/lembretes.ts`. A regra de quando avisar mora em
  `regras.ts` (testada em `src/lembretes/regras.test.ts`). Função sem "Verify
  JWT": chamá-la só envia o que já está na hora, uma vez por dia por tipo.
  Publicada e agendada em 11/11/2026 (o painel do Supabase recebe UM arquivo:
  `index.ts` com o `regras.ts` colado dentro; mudou a função, gere esse arquivo
  único de novo para o dono colar). Teto: percorre todas as inscrições a cada chamada, em páginas de 500; com
  dezenas de milhares, dividir por fuso/hora.
- **Paróquia, área e capela** (migração 20261208000000, pedido do dono,
  11/11/2026: "ou é paróquia ou não é; capela pertence a qual paróquia?"):
  cada linha de `paroquias` é uma IGREJA. Matriz = `paroquia`,
  `quase_paroquia`, `area_missionaria`, `area_pastoral`, `catedral`,
  `basilica` ou `santuario` sem matriz (`ehMatriz` em `tipos.ts`); capela e
  comunidade apontam a matriz por `matriz_id`. Nome sem parênteses e sem a
  cidade ("Capela de São Bento", lugar no `bairro`). A página da igreja mostra
  "Pertence à ..." e a lista de capelas; no painel, "Pertence à paróquia".
- **Pontos do OpenStreetMap** (15/11/2026): o ambiente do Claude não baixa o mapa (Overpass e Geofabrik recusam); a tarefa `.github/workflows/igrejas-osm.yml` roda no GitHub quando o próprio arquivo muda e deixa as igrejas católicas do Brasil num artefato (7 dias, lido pela ferramenta do GitHub). O cruzamento (`scripts/paroquias/osm_nossas.py` e `osm_cruzar.py`: nome igual, perto da cidade ou da matriz, candidato único) virou `20261212004500_dados_pontos_openstreetmap.sql`: 1.107 igrejas saíram do centro da cidade ou do ponto da matriz. Refazer quando o mapa crescer.
- **Rodada de horários** (paróquias da pesquisa sem horário): `docs/paroquias/rodada-de-horarios.md`, lista em `fontes/paroquias/sem-horario.json`, migração com `carregar_estado.py --so-horarios`.
- **Horários do Instagram** (15/11/2026, decisão do dono): o dono roda o Claude do navegador dele no Instagram oficial de cada paróquia sem horário e devolve a planilha (uma linha por igreja: Igreja, Endereço, Missas, Confissão, Adoração, Contato, Fonte, Data). `python3 -I scripts/paroquias/importar_instagram.py <planilha.csv> <timestamp>` grava nos JSON da pesquisa e gera uma migração por estado SÓ com os horários novos (o que já está em migração anterior sai). ⚠️ Antes de rodar de novo, apague as migrações de horário geradas e ainda não enviadas (senão os ids delas contam como "já no banco"). Capela que não está no app e nome repetido na mesma cidade ficam de fora, listados em `fontes/paroquias/instagram-relatorio.txt`. Ordem: as paróquias que já têm Instagram anotado, depois as capitais, depois as maiores cidades de cada estado.
- **RN é o case do dono**: pente fino de todas as paróquias e capelas (nome, endereço, horário, ponto no mapa) quando chegar a planilha conferida à mão pelo amigo do dono (contatos na Arquidiocese de Natal): cruzar, relatório de diferenças, o dono decide as dúvidas, migração de correção só do RN.
- **Fila "Para conferir" do painel** (pedido do dono, 13/11/2026: "impossível
  humanamente" conferir as cargas): só o que não tem fonte (`fonte = ''`) nem
  foi conferido. O que veio de pesquisa com fonte anotada entra no app sem
  passar pela fila; o dono confere quando quiser, em "Todas".
- **Pesquisa de horários do RN** (11/11/2026, decisão do dono: horários
  publicados pelas próprias paróquias e dioceses, com a fonte anotada em
  `fonte`): `fontes/paroquias/pesquisa-rn-2026-11/` (páginas baixadas, a
  foto do banco e `saida/*.json`, um item por unidade) →
  `scripts/paroquias/organizar_rn.py gerar` →
  `20261208000100_dados_rn_organizacao_e_horarios.sql`. Fontes: página de
  cada paróquia da Arquidiocese de Natal; página "Horário das Missas" da
  Diocese de Caicó (editada em 2022); Mossoró não publica horários (só bios
  de Instagram vistas pela busca). ⚠️ Paróquia `verificada` ou `conferida_em`
  não é tocada; a carga troca só o TIPO de horário que a fonte traz (missa
  nova não apaga confissão); confiança "baixa" não entra. ⚠️ Instagram não se
  lê por dentro (bloqueio de robôs): só o trecho que a busca mostra. Próximo
  estado: o mesmo molde (`fontes/paroquias/pesquisa-rn-2026-11/FORMATO.md`, um agente por diocese).
- **Igreja viva** (migração 20261123000000): `pedidos_de_gestao` (o admin
  aprova com `revisar_pedido_de_gestao`), `publicacoes_paroquia` (mural, só
  texto e link; `notificada` só a service_role muda) e `paroquias.plano`
  (`gratis` | `pioneira` | `paroquia`, só o admin muda). A mesma função
  `lembretes` avisa quem segue (`lembrete_inscricoes.lembretes.igrejas`) quando
  a paróquia não é `gratis`.
- **Plano para paróquias** (migração 20261124000000): `turmas` (inscrições
  abertas pela equipe, só com plano) e `inscricoes` (o fiel com conta; ele só
  cancela, a equipe só muda a situação, ninguém apaga; vagas, prazo e limite
  no gatilho). `turmas_da_paroquia` dá a contagem a todos. PIX em
  `paroquias.pix_*`: a chave só aparece com `pix_conferido`, que só o admin
  marca, e volta a falso quando a equipe troca a chave. `salvarParoquia` não
  manda os campos do PIX (formulário velho apagaria a chave nova). O código
  PIX (BR Code) sai de `src/paroquias/pix.ts`, testado com o exemplo do Banco
  Central. `numeros_da_paroquia` só para a equipe; `publicacoes_paroquia.alcance`
  quem grava é a função `lembretes`.
- **Apoiadores** (migrações 20261125000000 e 20261212002050): SEM conferência
  (decisão do dono, 13/11/2026: "prefiro confiar que a pessoa apoiou"). "Já
  apoiei" dá o selo na hora por um ano: sem conta, só no aparelho; com conta,
  também `declarar_apoio()` em `apoiadores` (vale sempre a data MAIOR, também
  na sincronização). `apoios_avisados`/`revisar_apoio` ficaram só para o painel
  antigo. `apoio/PedirApoio.tsx` (linha discreta no fim das telas principais,
  só web e só para quem não apoiou) e `AvisoDaVoz` (em `Ouvir.tsx`: a voz é a do
  aparelho; "com o seu apoio, vamos melhorar"). O selo vai
  para `preferencias.apoiadorAte` (`useApoiador`), e a cor escolhida
  (`corDoApp`) só vale com ele em dia: `data-destaque` no `<html>`, que troca o
  `--destaque` mas não o `--dia` (a cor litúrgica). "Apoie" não aparece no
  app nativo. Nenhuma tela mostra quanto foi arrecadado (decisão do dono).

- **Assistir** (migração 20261212004700, pedido do dono em 15/11/2026: "manter a pessoa dentro do app"): homilia, missa e terço do dia de canais do YouTube, tocando no player oficial (`youtube-nocookie`) dentro do app; a visualização vai para o canal. `canais_video` é CADASTRO (canal novo = INSERT com as regras do título, ver `docs/videos/LEIAME.md`); `videos` só a função `video` (endereço publicado) grava (service_role), a cada 30 min pelo pg_cron, lendo o RSS público de cada canal. A regra mora em `supabase/functions/videos/regras.ts` (testada em `src/videos/regras.test.ts`): palavra no título, data do título (ou de publicação em Brasília), e homilia com passagem no título só entra se a passagem for uma leitura do dia (lida da página `/liturgia/<dia>`). `embutivel` falso (o canal proíbe tocar fora do YouTube) abre no YouTube. O administrador esconde vídeo pela tela (`esconder_video`). O painel do Supabase recebe UM arquivo: `docs/videos/index.ts` (regras coladas dentro); mudou a função, gere de novo. ⚠️ O vídeo pode ter anúncio do próprio canal: o app não tem anúncio nosso, e a política de privacidade diz isso.
- **Roteiros de oração** (migração 20261130000000): `roteiros` com `blocos`
  (jsonb, tipos em `src/roteiros/tipos.ts`) e o estado ao vivo (`passo`,
  `conta`, `ao_vivo`). Quem abre pelo link (`/r/<codigo>`) não precisa de conta:
  lê por `roteiro_por_codigo`; a tabela só quem edita lê (dono, admin, quem
  conduz o terço ligado). O ao vivo vai por Realtime broadcast no canal
  `roteiro-<codigo>` (sem tabela no Realtime) e a tela relê o estado a cada
  15 s por segurança. Leitura do bloco usa a numeração da NOSSA Bíblia (como o
  leitor mostra), não a do lecionário.
- **Devocionário** (12/11/2026, pedido do dono: orações "para quantos santos
  forem possíveis"): `src/oracao/devocionario/`, um arquivo por categoria,
  carregado SÓ quando a categoria abre (`import.meta.glob` em `index.ts`; o
  bundle principal não cresce). 603 orações: 457 aos santos (uma por santo do
  acervo, `santo: <id>` liga a oração à página do santo), 33 títulos de Nossa
  Senhora, São José, manhã, noite, ao Senhor, Espírito Santo, Eucaristia,
  diversas, ladainhas, latim e Verdades da fé. Cada oração tem `fonte`
  (`tradicional` = domínio público com tradução NOSSA; `magisterio` = fórmula
  citada por referência; `propria` = texto da equipe) e `origem`, que a tela
  mostra. ⚠️ Oração conhecida de santo recente costuma ter DONO (causa,
  congregação): na dúvida, texto próprio. Venerável e Servo de Deus não levam
  "rogai por nós" (culto público só a partir de beato); aparição só é citada
  como aparição se reconhecida. O que o dono revisa: `docs/oracoes/a-revisar.md`.
  Tela: Orações = Sacramentos + categorias do devocionário (`CATEGORIAS`);
  categoria `grande` abre página própria com busca e A-Z
  (`/rezar/oracoes/categoria/:id`); "Em latim" é calculada (tudo o que tem `la`).

- **Novenas** (`src/devocao/catalogo.ts` + um arquivo por novena em `src/devocao/novenas/`): 63 (18 de partida e 45 de 19/11/2026, pedido do dono: "novenas reais, para o ano todo"). Tradicional em domínio público quando existe (Raccolta, livros antigos), o resto texto próprio; o que o dono pode decidir em `docs/novenas/a-revisar.md`. Festa fixa, móvel (`movel`) ou fixa que no Brasil passa para o domingo (`noBrasil`, mesma conta do calendário litúrgico). Salmo na leitura se cita na numeração HEBRAICA (`PSA 121`): o teste não pega número errado, porque o errado também existe.
- **Rezar: guiado é o padrão** (pedido do dono, 17/11/2026: "a mesma coisa de formas diferentes"). Toda reza em sequência (terço, Misericórdia, São Miguel, Ângelus, Evangelho do dia, oração da noite) abre no passo a passo (`TercoGuiado`, por `components/Reza.tsx`); o botão "Ver tudo" troca para o texto corrido (`RezaCorrida`), onde fica a voz ("Rezar com voz"), e "Passo a passo" volta. "Rezar agora" com terço ou Misericórdia abre a MESMA tela de Rezar > Terço. Passo novo pode ser oração (`oracao`), trecho (`trecho`, de `passosDaOracao`) ou leitura (`leitura`).
- **Instagram** (@minhaigrejinhaapp): publicação AUTOMÁTICA pela API da Meta (decisão do dono, 18/11/2026: "não vou publicar nada manualmente"). Grade, ramo `instagram` das imagens e segredos em `docs/marca/instagram/FILA.md`; os posts do fim da tarde ficam prontos em `docs/marca/instagram/curiosidades/<data>-<tema>/` (até 31/01/2027). ⚠️ O token nunca aparece em chat, arquivo ou código: só nos segredos do GitHub. Dispara pelo relógio (`instagram-relogio.yml`, o principal: pontual) e, de reserva, pelo agendamento do GitHub (atrasa e às vezes pula); o Evangelho das 5h40 sai em Reels narrado (voz neural Antonio da Microsoft pelo `edge-tts`, a ÚNICA voz, com as falas do ano já gravadas em `minha-igrejinha-imagens/vozes/antonio`, ver `FILA.md`; se faltar, o vídeo espera e tenta de novo, nunca troca de voz; trilha própria), e às 18h40 o "Conheça o app" (uma função por dia, gravada no site e narrada; `docs/marca/instagram/conheca/`).

- **YouTube e TikTok automáticos** (ligados em 28/12/2026 com o sim do dono; para pausar, `"ligado": false` em `docs/marca/filmes/youtube.json` ou `tiktok.json`). **A série tem um capítulo por dia, e todo vídeo que vai às três redes termina pedindo para seguir** (dono, 28/12/2026; `docs/marca/filmes/PLANO.md`). **Dois vídeos por dia em cada um** (pedido do dono, 28/12/2026), 12:10 e 18:30, pela regra única de `scripts/redes/grade.mjs`: dia com capítulo da "Bíblia em desenho" = capítulo às 12:10 e Evangelho do dia em desenho às 18:30; dia sem capítulo = Evangelho em desenho às 12:10 e o Reels animado das 17:40 às 18:30. O robô do Instagram avisa os dois assim que publica (os horários próprios deles são reserva); o que atrasa sai na hora, até as 21:00; nada se repete (registro em `refs/youtube/registro` e `refs/tiktok/registro`). No YouTube o capítulo vai deitado e marcado dias antes. O TikTok vai pelo Buffer (plano grátis); capítulo de mais de 10 minutos não vai para lá (`"tiktok": false` na `fila.json`); o segredo `BUFFER_API_KEY` vence em 28/12/2027. Passo a passo em `docs/marca/filmes/YOUTUBE-PASSO-A-PASSO.md`.
- **Os dois desenhos do Instagram têm propósitos diferentes** (decisão do dono, 27/12/2026): a "Bíblia em desenho" (12:10 desde 29/12/2026) é longa e calma, para segurar quem assiste; o **Evangelho do dia em desenho (10:10) é dinâmico**, com roteiro PRÓPRIO em `scripts/instagram/especial/filme/roteiros/`, nunca só um pedaço recortado do capítulo (modelo aprovado em 27/12/2026: `lc-18-9-14.js`; regras no `GUIA.md`). O recorte (`recortes.json`) fica como reserva do robô, para nenhum dia sair sem desenho.
- **Frases em cena de filme** (dono, 27/12/2026, com os prints do @catoliscrito; modelo APROVADO por ele em 27/12/2026: "pode fazer e agendar todas as frases nesse modelo"; plano do ano em `docs/marca/instagram/PLANO-2027-COMPLETO.md`): 2 ou 3 imagens empilhadas, escuras e quentes, a frase continuando de uma para a outra em legenda amarela curta (`scripts/instagram/frases/cenas.mjs` + `cena.html`). ⚠️ Nada de foto com a frase embaixo como manchete (reprovadas 45 artes e as 28 da Semana Santa: "parecem fotos de matéria de jornal"). As imagens vêm da internet, sem baixar vídeo e sem pedir nada ao dono: cenas que o canal oficial publica (`i.ytimg.com/vi/<id>/maxres1.jpg`, `2`, `3`, do Pe. Paulo Ricardo e do Vatican News), Commons e pinturas. Sempre com o crédito do dono da imagem na legenda, sem distorcer a fala, sem vender nada; retira-se se o dono da imagem pedir. A frase só entra com a fonte conferida (`docs/marca/instagram/frases-2027/frases.json`) e sem mudar palavra: a divisão entre as cenas só quebra a linha.
- **Agenda de 2027 pronta com antecedência** (pedido do dono, 27/12/2026: "se eu perder o Claude, tudo seguiria"): frase todo dia às 13:40, Reels curto às 17:40 (`docs/marca/instagram/curiosidades/<data>-<tema>/` + `especial/filme/curtas/<tema>.js`), vídeo de festa às 19:20 (`especiais/<data>/especial.json`), terço das 20:10 só no story. `node scripts/instagram/conferir-agenda.mjs [de] [até]` diz o que falta em cada horário e em cada festa: rode depois de mexer na agenda. `node scripts/instagram/conferir-evangelhos.mjs [de] [até]` faz o mesmo com o Evangelho em desenho das 10:10: monta o texto de cada dia como o robô e compara com o roteiro (em 27/12/2026, completo até 31/12/2027; de 21 a 27/3 usa trechos dos capítulos). ⚠️ `especial.json` que cita vídeo só vai ao ar junto com o `.mp4`.
- **Narração guardada** (27/12/2026): `python scripts/instagram/especial/filme/guardar-vozes.py` narra os roteiros marcados e guarda em `roteiros/voz/` e `curtas/voz/`; o robô usa a voz guardada e não depende do serviço de voz no dia. Mudou uma fala, rode de novo: só ela é narrada, e vai para `<nome>.novas.zip`, ao lado do zip antigo, que não muda (sem isso cada correção pesava centenas de MB no repositório).
- Antes de gravar vídeo novo: `node scripts/instagram/especial/filme/inteiro.cjs` desenha todas as cenas de todos os roteiros e aponta a que quebra (cerca de um minuto; aceita parte do caminho, por exemplo `livros/lc`).

- **Cursos de formação** (`src/devocao/cursos/`, catálogo `CURSOS` em `devocao/catalogo.ts`, 30 em 13/11/2026, pedido do dono: "pelo menos 30"): texto próprio, uma leitura da nossa Bíblia por lição, `revisao: "a revisar pelo dono"`, lista de revisão em `docs/cursos/`. ⚠️ Todo número do Catecismo (CIC) e do Código (cân.) é conferido no texto OFICIAL do vatican.va antes de entrar (pedido do dono); o texto oficial serve só para conferir, nunca para copiar. ⚠️ O PDF do Código no vatican.va é anterior a 2021: Livro VI (penas, cân. 1311-1399) e o cân. 230 §1 mudaram; não citar esses números por ele. Link de curso para a Bíblia usa o CÓDIGO do livro (`/biblia/MRK/1`); o `Blocos` troca pelo nome do livro.

## Santos em escala (decisão do dono, 14/11/2026)
De ~490 para ~10 mil (todo santo, beato e venerável do mundo, mais os servos
de Deus do Brasil), cada um com foto, e as fotos FORA do app.
- **Fonte:** uma ficha por santo em `fontes/santos/fichas/<id>.json` (os
  campos de `Santo` em `src/santos/tipos.ts`, `grupo` = `calendario` ou o
  acervo, `imagem` = `{arquivo, obra, autor, licenca, url, foco?, fonte?,
  data?, artic?}`, `fontes`, `revisao`). Santo novo = ficha nova (o nome do
  arquivo é o id) + `npm run gerar:santos`. Grupo novo entra em
  `NOME_DO_GRUPO` (`santos.ts`).
- **`npm run gerar:santos`** (`scripts/santos/gerar.mjs`, núcleo testado em
  `gerador.mjs`) escreve `public/santos/v1/` e o manifesto
  `src/santos/dados/manifesto.json` (o único pedaço no bundle, ~14 KB): um
  arquivo por DIA (`MMDD.<hash>.json`, fichas inteiras), o ÍNDICE leve (sem
  texto nem crédito: busca, grupos, "Seu santo", escolher pintura), 64
  PARTES por id (`parteDoId` em `comum.ts`: abrir `/santos/<id>` baixa uma
  parte e o dia) e os CRÉDITOS por letra (`/creditos`). Nome com hash: mudou
  uma ficha, só os arquivos dela mudam; cache eterno no CDN e no aparelho
  (service worker em tempo de uso, fora do pré-cache). Nada no app carrega
  todas as fichas; o teste confere que o publicado bate com as fichas.
- **Fotos:** uma função, `fotoDoSanto` = `${VITE_IMAGENS_URL}/<arquivo>`.
  Toda foto, venha de onde vier (Commons, congregação, diocese), é baixada e
  guardada por nós; a origem fica no crédito. Hoje `VITE_IMAGENS_URL` é o site de imagens (ver abaixo), `commons/` para as do Commons. Na tela,
  sempre `<FotoDoSanto>` (lazy, tamanho reservado, `crossOrigin`, e a
  MOLDURA com o símbolo se faltar ou falhar). O service worker guarda cada
  foto aberta (`fotos-dos-santos`, 1.500, um ano).
- **Site de imagens** (15/11/2026): repositório `minha-igrejinha-imagens` (clone ao lado deste, em `../minha-igrejinha-imagens`), publicado pelo Cloudflare Pages da conta minhaigrejinha@gmail.com em `https://minha-igrejinha-imagens.pages.dev` = `VITE_IMAGENS_URL`. Push na `main` de lá publica sozinho. O `_headers` de lá dá `Access-Control-Allow-Origin: *` (sem ele o santinho e o cartaz não desenham a foto) e cache de um ano: foto nova = arquivo com nome novo. Foto nova vai para LÁ (`scripts/santos/imagens.mjs` e o aviso de "foto que falta" do `gerar.mjs` usam essa pasta; `PASTA_DAS_FOTOS` troca), nunca para `public/` deste repositório. Roteiro guarda o caminho `/imagens/santos/...` (`caminhoParaGuardar`), e `fotoGuardada` o leva ao endereço atual.
- Cartaz e santinho carregam a foto com `crossOrigin = "anonymous"`; sem
  foto (offline, sem CORS) saem com a moldura, sem crédito, nunca quebram.
- Lista grande mostra 60 e "Mostrar mais". Busca olha nome, nomes e padroado
  (o resumo não está no índice).

## Acabamento profissional (pedido do dono, 10/11/2026)
- **Sem cara de IA.** Código sem comentários explicativos (só o raro que evita
  um erro real); nomes claros falam por si.
- **Texto do app sem travessão** (— ou –) e sem frase de efeito, emoji ou tom
  de "assistente". Escrita sóbria, como um app de editora católica: vírgula,
  ponto, dois-pontos.
- Sem texto explicando a tela ou o botão; fica o que é conteúdo ou estado.
- **"Rezar", não "orar"** (pedido do dono, 17/11/2026: o católico diz "vou rezar"). Vale para tela, post e legenda; "oração" continua. A Bíblia fica como foi revisada.

## Verificar de verdade
`npm run verificar` = `typecheck` (`tsc -b --force`) + `test` (vitest) +
`build` (o esbuild/Vite não checa tipos). Rode antes de todo commit.
Conferir tela: celular 360 px (também 320), claro e escuro, sem rolar de lado.

## Estrutura
```
src/liturgia/     o motor: datas.ts (dia sem hora, em UTC), calendario.ts
                  (tempos, semanas, ciclos, cor, celebrações móveis), terco.ts
                  — TUDO com teste em *.test.ts (datas conhecidas de vários anos)
src/lib/          preferencias.tsx (tema, letra, modo simples), useDiaLiturgico,
                  supabase.ts
src/components/   Layout (menu lateral no PC, abas embaixo no celular), Cartao
src/pages/        uma tela por arquivo; rota nova entra no App.tsx e no MENU
public/           ícones do PWA gerados de docs/marca/icone-santinho-quadrado.png
android/ ios/     projetos nativos do Capacitor (iOS por SPM, sem CocoaPods)
```
- Depois de mudar a web para o celular: `npm run cap:sync` (`vite build` +
  `cap sync`; as páginas para o Google ficam só no site). Tudo o que é do
  celular passa por `src/lib/nativo.ts` (`ehNativo`, `compartilhar`, `vibrar`)
  e `components/PonteNativa.tsx` (Voltar do Android, toque na notificação,
  barra de status, tela de abertura). Lembretes: no app de loja são agendados
  no aparelho (`@capacitor/local-notifications`, até 60 pendentes, renovados a
  cada abertura); no site instalado, Web Push pelo Supabase.
- Imagens: arte sacra em `public/imagens/arte/`, Evangelho do dia em `public/imagens/evangelho/` (`src/liturgia/dados/arte-evangelho.json`, escolhida pelo trecho em `src/liturgia/arte.ts`), fotos dos santos em `VITE_IMAGENS_URL` (ver "Santos em escala"), orações, novenas e devoções em `public/imagens/devocao/` (`src/devocao/dados/imagens.json`, chave `oracao:<id>`, `novena:<id>`, `rezar:<item>`). Toda imagem nova entra com obra, autor, licença e url, e aparece em `/creditos`.
- Ícones e telas de abertura saem de `assets/` com `npx capacitor-assets
  generate`; o ícone de notificação do Android é `ic_stat_santinho`.
- ⚠️ `appId` = `br.com.minhaigrejinha` é PERMANENTE nas lojas (trocado de
  `br.com.appsantinho` em 10/11/2026, antes de qualquer publicação).
- Datas litúrgicas são "dia sem hora" (UTC à meia-noite): nunca `new Date()`
  solto em conta de calendário, senão o fuso empurra o dia.
- A cor litúrgica do dia vai em `data-cor` no `<html>` e pinta `--destaque`;
  no BRANCO o destaque é dourado com texto escuro (branco não lê).
- Fontes: só o subconjunto latino (`src/fontes.css`, arquivos OFL copiados),
  para o cache offline ficar leve.

## Custo zero — regra de arquitetura
- O que é IGUAL para todos (Bíblia, liturgia, orações, santos, novenas,
  calendário) é **conteúdo estático dentro do app**: funciona offline e não
  gasta servidor. O calendário litúrgico é CALCULADO no aparelho.
- O servidor (Supabase) guarda só o que é de cada pessoa ou da comunidade:
  conta, paróquias, sugestões, intenções, grupos, dados sincronizados.
- IA entra na CONSTRUÇÃO do conteúdo (gerado uma vez, revisado, versionado),
  nunca chamada pelo app no ar — isso custaria todo mês. A liturgia se repete
  em ciclos (domingos A/B/C, semana I/II): conteúdo feito uma vez serve para
  sempre.

## Escala: nascer pronto para crescer (pedido do dono, 10/11/2026)
Nenhuma limitação escondida. Tudo o que tem teto precisa estar escrito aqui,
com o que acontece quando bate e o plano para passar dele.

- **Conteúdo é estático e servido pelo CDN** (Bíblia, liturgia, santos,
  orações): 1 ou 1 milhão de pessoas custa o mesmo e não toca no banco.
  Calendário e terço do dia são CALCULADOS no aparelho.
- **Banco só para o que é de alguém**, sempre com paginação, índice e RLS.
  Nunca baixar uma tabela inteira; lista é página; busca é no banco.
  Lista que cresce com o país (cidades, igrejas, horários, painel) é BUSCA
  ou PÁGINA ("Mostrar mais"), com a contagem feita no banco; nunca uma
  lista com tudo para escolher. Sem digitar, só o que é da pessoa:
  recentes e o que está perto.
- **Dados versionados**: arquivo de conteúdo tem versão no nome
  (cache eterno no CDN e no aparelho; mudou, nome novo).
- **Tempo real só onde precisa** (terço ao vivo), por canal de grupo, sem
  escutar tabela inteira.
- **Nada de serviço pago escondido** (IA, mapas, e-mail): se entrar, entra
  aqui com o custo.

| Serviço (plano grátis) | Teto que importa | Quando bate | Saída |
|---|---|---|---|
| Supabase | 500 MB de banco, 50 mil usuários ativos/mês, 5 GB de saída/mês, 200 conexões de tempo real simultâneas | Comunidade/terço ao vivo crescendo | Plano Pro (US$ 25/mês) |
| Supabase | Projeto grátis PAUSA após 7 dias sem uso | Só antes do lançamento | Uso real impede a pausa |
| Vercel Hobby | 100 GB de banda/mês; uso NÃO comercial | Pedir doação pode contar como comercial | Cloudflare Pages (grátis, permite) ou Vercel Pro |
| Mapas | Só OpenStreetMap/links "como chegar" | Nunca (sem chave paga) | Ver antes de trocar |
| Santos (índice) | Com 490 santos o índice tem 129 KB (22 KB gzip); com 10 mil, ~2,7 MB (~450 KB gzip), baixado só ao buscar, abrir um grupo, "Seu santo" ou escolher pintura | Celular simples demorando na primeira busca | Dividir o índice por grupo e a busca por letra inicial (o manifesto já lista os arquivos; a tela pede só o pedaço) |
| Vercel Hobby | ⚠️ O `ignoreCommand` (`vercel-ignorar.sh`) compara com o último deploy (`VERCEL_GIT_PREVIOUS_SHA`; se o clone raso não tem esse commit, publica: saída diferente de 0 e 1 a Vercel trata como ERRO de build): antes comparava só com o commit anterior, e um push de vários commits terminando em commit só de docs/fontes PULAVA o build (15/11/2026: as fotos ficaram horas sem ir ao ar). Conferir o deploy pelo nome do índice dos santos no site, não por um arquivo qualquer (a rewrite devolve 200 para tudo) | Push com vários commits | Ver o índice publicado |
| Vercel Hobby | 100 deploys por dia, e build pulado pelo `ignoreCommand` CONTA igual (documentação da Vercel) | Aconteceu em 13/11/2026 (180 commits de cache num dia) e em 28/12/2026 (92 envios): "Deployment rate limited", e o deploy recusado não tenta de novo sozinho, só com o próximo push | Trabalho de dados (pesquisas, cache `GEOCACHE`, migrações `SAIDA_MIGRACOES`) fica no scratchpad e entra no repositório num LOTE só, com um push; nada de push a cada passo. Voz de capítulo gravado também espera o lote (29/12/2026: um push por voz segurou a Bíblia nova fora do ar) |

## Direito autoral — o app NÃO pode cair
Nada de licença paga por ora. Então:

| Pode | NÃO pode |
|---|---|
| Bíblia do Pe. Antônio Pereira de Figueiredo (domínio público), revisada por nós | Tradução da CNBB, Ave-Maria, Jerusalém, Pastoral ou qualquer outra com dono |
| Referências das leituras de cada dia (Mt 5,1-12) — são fatos | Texto do Lecionário/Missal da CNBB (leituras, coleta, antífonas, prefácios) |
| Orações tradicionais (PT e latim) | Liturgia das Horas oficial (Vozes/Paulus) |
| Número do parágrafo do Catecismo (CIC 1854) | Texto do Catecismo copiado |
| Texto próprio (reflexões, santos, novenas, guias) | Texto copiado de sites, livros, Wikipedia |
| Pinturas antigas em domínio público (conferir cada uma); imagens do Wikimedia Commons em CC0, CC BY ou CC BY-SA com o crédito na tela Créditos (decisão do dono, 11/11/2026); foto de SANTO de outra fonte (congregação, causa, diocese, Vatican News) quando o Commons não tem retrato, com crédito e `fonte` no JSON, retirada se o dono pedir (decisão do dono, 14/11/2026: "todo mundo precisa ter foto") | Imagem de banco de imagens (Getty, Alamy, Shutterstock, agências de notícia); foto sem licença livre fora do caso dos santos |
| Embed/link de playlist do Spotify | Letra de música |
| Horários informados por paróquias e fiéis; a planilha do Missas.com.br (decisão do dono, 11/11/2026, com crédito na página) | Dados copiados de outros sites sem decisão do dono |
| Fontes e ícones de licença livre | Marca/logo da CNBB ou que sugira app "oficial" da Igreja |

- **Frei Gilson** (dono, 28/12/2026): segundo o dono, o advogado do Frei Gilson liberou o uso das músicas e dos vídeos dele no app, desde que nada seja vendido nem renda dinheiro. Vale só para o que é do Frei Gilson; guardar a autorização por escrito antes de usar a gravação.
- Cópia de segurança da nossa Bíblia: `docs/biblia/copia-de-seguranca.md`.
- ⚠️ **Bíblia: reescrever SEMPRE a partir do texto do Figueiredo, versículo a
  versículo — nunca "de memória".** A memória traz frases da Ave-Maria/CNBB
  e devolve o problema de direitos.

## Fidelidade católica
- **Imagem também é doutrina** (pedido do dono, 26/12/2026): todo desenho, vídeo, pintura e arte passa pela lista de `docs/imagens-conforme-a-igreja.md` antes de sair.
- **Nada inventado.** Exame de consciência, guias e reflexões seguem a
  doutrina da Igreja; cada ponto do exame traz o nº do Catecismo de onde vem.
- Texto escrito com IA é revisado pelo dono antes de ir ao ar, e o app diz com
  honestidade que o texto foi "revisado pela equipe". Prioridade de revisão:
  Evangelhos, Salmos, reflexões de domingo, exame de consciência.
- Nada de IA respondendo dúvidas de fé no app (por ora).
- ⚠️ **DECISÃO FINAL do dono (13/11/2026): o app diz só o que a Igreja Católica ensina e o que está na Bíblia.** "Nada pode ser da minha cabeça nem de um escritor que eu nem conheço"; "nada polêmico"; "nenhuma treta com protestantismo". Fontes que valem: Bíblia, CIC e Código (número conferido no texto oficial), Magistério e normas da CNBB, santos, Doutores e Padres da Igreja. Fora: opinião, dedução, citação de memória, autor que não seja santo/papa/concílio, tema polêmico desnecessário, tom contra outras confissões (ecumênico como o CIC 817-819). O dono é leigo e NÃO aprova doutrina: só decide o raríssimo que nem o CIC resolve. Regras da conferência: `docs/conferencia-doutrinal.md`; respostas dele: `docs/revisao-do-dono.md`.

## Lecionário
- `npm run gerar` refaz `src/liturgia/dados/lecionario.json` a partir de
  `fontes/` (ver `fontes/LEIAME.md`). Não editar o JSON à mão: muda o gerador.
- Referência canônica = código do livro + numeração HEBRAICA (a do lecionário
  brasileiro): `PSA 80:2ac.3b`. A tela mostra `Sl 79(80),2ac.3b`. Só os
  Salmos passam pela tabela hebraico → Vulgata; o resto do AT e o NT já estão
  na numeração do lecionário (Is 9,1-6 é o 9,1-6 do leitor).
- Deuterocanônicos não têm tabela aberta de versificação: a numeração do
  Brasil está em `NUMERACAO_DO_BRASIL` no gerador (Eclo, Tb, Dn 3).
- Memória usa as leituras do dia de semana; usa as PRÓPRIAS só quando são
  obrigatórias (códigos `.001`/`.101` da fonte e memórias de Nossa Senhora).
- O JSON é carregado sob demanda (arquivo próprio no build, cache offline).
- ⚠️ Decisão do dono (15/11/2026): a leitura NÃO ganha introdução ("Naquele tempo, Jesus disse...") e o salmo NÃO ganha refrão; fica o texto da nossa Bíblia como está. O título do salmo ("Cântico gradual", "Ao regente do coro"...) sai na liturgia (`semTituloDoSalmo` em `biblia/texto.ts`), mas continua na leitura da Bíblia.

## Bíblia
- Texto base: Figueiredo, **edição de 1950**, em `fontes/biblia/figueiredo-1950/`
  (numeração da Vulgata). Como foi montado: `scripts/biblia/LEIAME.md`.
  `npm run gerar:biblia` aplica a ortografia atual e gera
  `public/biblia/f1/<LIVRO>.json` (um arquivo por livro, baixado sob demanda,
  guardado offline pelo service worker; NÃO entra no pré-cache).
- ⚠️ A versão está no caminho (`f1`): texto mudou, versão nova, senão o cache
  eterno do aparelho segura o texto velho.
- 16 livros vêm de transcrição limpa; os outros, do OCR dos PDFs, com erros de
  letra. `src/biblia/dados/estado.json` marca cada livro: `transcrito`,
  `em-revisao` (a tela mostra "Texto em revisão") ou `revisado`.
  `fontes/biblia/pendencias.txt`: capítulos cuja contagem de versículos não
  bate com a Vulgata (quase sempre um versículo grudado no vizinho).
- Revisão em **linguagem atual** (pedido do dono, 10/11/2026: a primeira amostra
  "ficou ruim de ler"): falas entre aspas, frases curtas na ordem natural,
  menos "E" no começo, palavras de hoje, "vós" mantido. Guia:
  `docs/biblia/guia-de-revisao.md`. Corrige também o OCR, SEMPRE olhando o PDF de 1950.
- Revisado mora em `fontes/biblia/revisao/<LIVRO>/<cap>.json` (lista de
  versículos); `node scripts/conferir-capitulo.mjs <LIVRO> <cap>` confere. O
  gerador usa o capítulo revisado quando existe; livro inteiro revisado vira
  `revisado`. Os 73 livros revisados e conferidos em 10-11/11/2026.
- ⚠️ **Toda mudança no texto da Bíblia passa pelas três réguas** (pedido do dono:
  "a Bíblia tem que estar perfeita"): `node scripts/biblia/lado-a-lado.mjs <LIVRO> <cap>`
  mostra revisado, Figueiredo, Vulgata, Douay-Rheims e original; decide-se pelas
  regras do guia, e o caso vai para `fontes/biblia/revisao/conferencia/`.
  Texto restaurado inteiro em `restaurados.json`; versículo que a edição não
  imprimiu em `acrescentados.json`; nota de rodapé tirada em `notas-removidas.json`.
- Cada livro sai como `public/biblia/f1/<LIVRO>.<hash>.json` (nome em
  `estado.json`): texto mudou, nome muda, e o aparelho baixa só esse livro.
- ⚠️ Livro revisado segue a ORDEM e a divisão de versículos das Bíblias
  católicas de hoje (Nova Vulgata, `org.vrs`), não a da Vulgata antiga (pedido
  do dono, 10/11/2026: Mt 5,4-5). Salmos ficam na numeração grega. Lista em
  `scripts/biblia/numeracao.mjs`; o mapa hebraico deixa de converter esses livros.
- **AT na numeração hebraica** (18/11/2026, pedido do dono: "Is 9,1, não 9,2"):
  todo livro com texto hebraico, menos os Salmos, e Dn 5-6. Ficam na Vulgata:
  Salmos, Ester, Dn 3, 13 e 14 e os deuterocanônicos (a Nova Vulgata numera
  esses por outro texto; relatório em `conferencia/numeracao-AT.md`). Joel tem
  4 capítulos e Malaquias 3. `src/biblia/dados/numeracao-antiga.json` diz para
  onde foi cada versículo antigo: `fonteNaNumeracaoAtual` refaz o Figueiredo
  na numeração nova (conferir, lado-a-lado, gerador). Gn 49,32, Ex 40,14 e
  Ct 1,1, que a Vulgata antiga não tinha, foram preenchidos em 29/12/2026 (Nova
  Vulgata e hebraico): nenhum versículo desses livros fica vazio.
- ⚠️ O que a pessoa guardou com o número antigo passa UMA vez
  (`src/biblia/numeracao.ts`): grifos/notas (`santinho-marcas`, chave
  `numeracao`), leitura (`santinho-leitura`, campo `numeracao`) e leitura de
  roteiro (bloco sem `numeracao`). A marca mora DENTRO do valor, e a
  sincronização converte o valor antigo que chega de outro aparelho. Mudou a
  numeração de novo: tabela nova e `NUMERACAO_DOS_DADOS` + 1.
- ⚠️ **Leitor da Bíblia** (28/12/2026, o dono: "horrível"): todos os capítulos são a MESMA tela (`ehLeitorDaBiblia` em `biblia/leitor.ts`; o `Falha` do Layout não pode recriar a página quando a rolagem muda o capítulo do endereço). Nada é posto nem tirado ACIMA de quem lê (o celular ignora o ajuste enquanto o dedo rola): só se acrescenta embaixo, e o capítulo anterior abre pelo botão. Mexeu aqui, teste com toque de verdade (gesto, ida e volta, sair e voltar).
- **Avisar erro** (pedido do dono, 10/11/2026): tocar no versículo abre a barra
  com "Avisar erro" (`components/AvisarErro.tsx`). Vai para a tabela
  `avisos_biblia` do Supabase (só INSERT, ninguém lê pela API; o dono lê no
  painel), com o nome do arquivo do livro (sabe-se a versão do texto). Sem
  internet ou sem a tabela, fica no aparelho e reenvia depois (`biblia/avisos.ts`).
  Migração `supabase/migrations/20261110000000_avisos_biblia.sql`: aplicada e
  conferida em 10/11/2026 (RLS ligada, 1 regra).
- `fontes/vulgata/`: latim da Vulgata Clementina (domínio público), régua da
  conferência de fidelidade; não aparece no app.
- **Bíblia inteira comparada com a Ave-Maria, versículo a versículo, em 29/12/2026** (só como régua de leitura, nunca copiada): `docs/biblia/decisoes.md`. Critério do dono para o que encosta na fé: seguir o Catecismo e o sentido comum das Bíblias católicas, nada fora do comum; na dúvida, a Nova Vulgata no vatican.va. Mudou versículo, procurar quem o cita (roteiros e vozes dos desenhos, reflexões, novenas, recortes `inicio`/`fim` do ofício).
- A Ave-Maria só entra no app pela API da YouVersion, DENTRO do app (nunca mandar a pessoa para fora), quando a editora a liberar lá: `scripts/biblia/ave-maria-na-plataforma.cjs` confere toda semana.
- Leitura da liturgia que começa no meio de uma fala ganha as aspas que faltam
  (`equilibrarAspas`).
- ⚠️ **A frase certa e natural vem primeiro** (dono, 29/12/2026): se ela sair igual à da
  Ave-Maria, fica igual; nunca entortar o texto só para ficar diferente (foi daí que
  vieram os erros). Continua proibido copiar outra tradução em bloco ou guardar o texto
  dela no repositório. Conferência: um livro por vez, vários leitores no MESMO texto, até
  uma rodada inteira não achar mais nada (`docs/biblia/guia-de-revisao.md`).
- Quando a Nova Vulgata e a Ave-Maria concordam contra o nosso texto, **corrige-se o
  nosso** (dono, 29/12/2026: "nada fora do comum"; ex.: Mc 1,24 "o Santo de Deus", que
  antes seguia o Figueiredo). Quando as duas discordam, vale a Nova Vulgata.
- ⚠️ Os Salmos seguem a edição de 1950: 113 (1-8) + "113 bis" guardado como
  113,9-26; o 115 começa no versículo 10 e o 147 no 12. A tabela
  hebraico → Vulgata (`src/biblia/dados/mapa-hebraico.json`) já é essa.
- Daniel e os deuterocanônicos não passam pela tabela (o lecionário usa a
  numeração da Vulgata em Dn 3, 13 e 14 e a hebraica em Dn 6, que o leitor já
  tem); a oração de Ester (Est 4,17k-z) vai para Est 14.
- Progresso de leitura (`src/biblia/progresso.ts`): capítulos lidos e "continuar
  lendo" no aparelho (`santinho-leitura`); percentual pesado por versículos.
  Sincroniza com a conta na Leva 10.

## Privacidade (LGPD)
- ⚠️ **Exame de consciência é criptografado no aparelho com um PIN que só a
  pessoa sabe**; o servidor guarda só o conteúdo embaralhado (nem o dono do
  app lê). Esqueceu o PIN, perdeu — o app avisa. "Fui me confessar" apaga os
  pecados marcados e guarda só os propósitos e a data da última confissão.
- Convicção religiosa é dado sensível: mínimo de dados, consentimento claro,
  botão de apagar conta (Apple e Google exigem).
- Métricas: a contagem anônima diária (sem cookie) e, desde 18/11/2026 (decisão do dono), o **Google Analytics 4 só com aceite** (`lib/analise.ts`, `components/AvisoDeCookies.tsx`, interruptor "Cookies de uso" em Mais): só na web, nunca no app de loja; nada antes do "Aceitar"; sem sinais do Google nem anúncio; telas privadas em `PRIVADAS` não mandam nada (exame, diário, conta, intenções, grupos, terços em grupo, escalas, correntes, roteiros, falecidos, painel); endereço sem parâmetros (só `utm_*`); aceite guardado com data e versão (`VERSAO`: mudou a política no que toca ao GA, sobe a versão e o aviso volta). Tela nova com dado pessoal entra em `PRIVADAS`. ID em `VITE_GA_ID` (`.env`); vazio = sem aviso e sem análise. Política em `conta/textos.ts` ("Cookies de uso"). Teto do GA4 grátis: 500 nomes de evento, 25 parâmetros por evento.
- Contato de paróquia é só o INSTITUCIONAL (secretaria, Instagram oficial),
  nunca o celular pessoal do padre.

## Marca
- Nome: **Minha Igrejinha** (decisão do dono, 10/11/2026; antes, provisório,
  "Santinho"). O nome conversa com a logo: o cruzeiro à frente da igrejinha.
  Mora em `src/marca.ts` (`NOME_DO_APP`); é feminino na frase: "o app Minha
  Igrejinha". Domínios pretendidos: `minhaigrejinha.com.br` e
  `minhaigrejinha.org` (livres em 10/11/2026, ainda não registrados). Endereço em uso desde 18/11/2026: `https://minhaigrejinha.vercel.app` (`ENDERECO_DO_SITE` em `src/marca.ts`; no Supabase, Site URL e Redirect URLs `/**` dele e do antigo `app-catolico-five`). Trocar de endereço depois separa o que cada pessoa guardou sem conta (o localStorage é por endereço): não redirecionar o antigo. Instagram:
  @minhaigrejinhaapp (garantido em 12/11/2026). Falta o INPI (classes 9, 41, 45).
- ⚠️ As chaves do aparelho continuam `santinho-*` (localStorage), de propósito:
  trocar apagaria o que cada pessoa guardou.
- Ícone: `docs/marca/icone-santinho.png` (cantos arredondados) e
  `icone-santinho-quadrado.png` (para as lojas, que aplicam a própria máscara):
  silhueta do cruzeiro à frente da capelinha de torre central.
- Cores do ícone: fundo creme `#FBF0DD`, tinta marrom `#341E0D`.
- No app: base sóbria (claro/escuro) e o DESTAQUE segue a **cor litúrgica do
  dia** (roxo, verde, branco/dourado, vermelho, rosa).
- O desenho à mão (estradinha, capim) e a moldura de santinho vivem DENTRO do
  app (abertura, telas vazias, santo do dia, versículo compartilhado).

## Uso de verdade
- **Celular primeiro**; muita gente idosa: letra grande, alto contraste,
  "modo simples", alvos de toque grandes, campo com 16 px (iPhone dá zoom).
- Offline: tudo o que é estático funciona sem internet.
- Celular simples e internet ruim: app leve.
