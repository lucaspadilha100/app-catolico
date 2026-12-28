> Plano de fevereiro a junho de 2027, aprovado pelo dono: `PLANO-ATE-JUNHO-2027.md`.

# Fila de posts do feed (aprovada pelo dono em 13/11/2026)

O dono pede um por vez, na hora de postar. Cada pasta tem as lâminas (01.png...) e a `legenda.txt`.

Posts 1 a 5 são sobre o app (pedido do dono, 14/11/2026). Post 1 (apresentação) publicado em 13/11; Bíblia publicado em 14/11; Missas (refeito, 9 lâminas) em 15/11; Terço em 16/11; Orações em 17/11; Títulos dos santos em 18/11.

Ordem combinada com o dono em 15/11/2026: primeiro a apresentação do app, em sequência no feed (quem chega ao perfil vê um recurso por post), depois as campanhas.

1. Apresentação (13/11) · publicado
2. `post-biblia/` (14/11) · publicado
3. `post-missas/` (15/11) · publicado
4. `post-terco/` (16/11) · publicado
5. `post-oracoes/` (17/11, revisado: capa sem "da tradição", santos beatos e veneráveis, Ladainha de Nossa Senhora) · publicado
6. `post-titulos-dos-santos/` (18/11, revisado: "nunca antes de cinco anos", "em regra" no segundo milagre, Lindalva mártir, títulos dos brasileiros conferidos) · publicado
7. Novembro: rezar por quem partiu (`plano-lancamento.md`, post 5) · a fazer
8. Como pôr o app na tela do celular (`plano-lancamento.md`, post 8) · a fazer
9. O Advento começa amanhã (`plano-lancamento.md`, post 9; sáb 28/11) · a fazer
## Rotina diária (decisão do dono, 18/11/2026): tudo automático
O dono não publica à mão. A grade de cada dia está em "Publicação automática", abaixo.

## Reels das 17h40 gravados pelo robô (julho de 2027 em diante)
Até junho o vídeo está pronto na pasta (`reel.mp4`). Depois disso o repositório guarda só o roteiro (`scripts/instagram/especial/filme/curtas/<tema>.js`), a `legenda.txt` e o `fontes.md`, e o GitHub grava o vídeo no próprio dia (`scripts/instagram/gravar-reels.sh`, que chama `reels-do-dia.py`), a partir das 12h40: se uma tentativa falha, a execução seguinte tenta de novo, e às 17h40 grava na hora se ainda faltar. O vídeo fica em `<data>/reel-curiosidade.mp4` no ramo `instagram`. Sem vídeo, nada é publicado nem marcado como publicado: as execuções seguintes do dia tentam outra vez. O nome da pasta depois da data tem de ser igual ao nome do roteiro.

## Posts do fim da tarde até 31/01/2027: `curiosidades/<AAAA-MM-DD>-<tema>/`
Um post por noite, de 19/11 a 31/12 (43), cada um com as lâminas em JPG (01.jpg...), `legenda.txt` e `fontes.md`, escritos e revisados por especialistas (doutrina e texto) com fonte conferida. Plano e temas: `curiosidades-plano.md` (até dezembro) e `curiosidades-plano-janeiro.md` (janeiro de 2027, aprovado pelo dono em 18/11/2026, com o especial de São Mateus Moreira em 29/1). Todos passaram por revisão doutrinal independente (quatro revisores, Catecismo e documentos conferidos no vatican.va) em 18/11/2026. Na pasta `curiosidades/reserva/` fica pronto "O que quer dizer Amém" ("De onde vem a Ave-Maria" saiu em 18/11) (saíram de 21/11 e 26/11 para Nossa Senhora da Apresentação, padroeira de Natal, e a árvore de Natal).
Gerador das lâminas (marca no topo de toda lâmina): `scratchpad/posts/script/compor.cjs` (fora do repositório); padrão: capa com pintura, lâminas de texto e uma tela real do app, fecho.

## Publicação automática (desde 18/11/2026; grade de 18/11): `.github/workflows/instagram.yml`
O dono não publica nada à mão. Horário de Brasília (o GitHub costuma atrasar de 5 a 20 minutos, por isso cada horário está um pouco antes):

| Horário | Feed | Stories |
|---|---|---|
| 05:40 | Evangelho do dia em **Reels narrado** (imagem se o vídeo falhar) | Evangelho |
| 07:10 | Data grande (Advento, Imaculada, Natal...), só no dia | a mesma |
| 08:40 | Santos do dia (`src/divulgacao/santosDoDia.ts`): todo título de Nossa Senhora do dia, os santos com novena no app e os do calendário; sem nenhum deles, até 3 lembrados com foto, por ordem (santo, beato, venerável, servo de Deus) | um por santo |
| 10:10 | Novena que começa hoje, só no dia | a mesma |
| 10:55 | Reflexão do Evangelho, só aos domingos com reflexão | a mesma |
| 11:10 | | Ângelus |
| 12:10 | **Capítulo da Bíblia em desenho**, dia sim, dia não, pela `docs/marca/filmes/fila.json` (`scripts/instagram/capitulo.mjs`; plano em `docs/marca/filmes/PLANO.md`) | |
| 18:40 | **Conheça o app** em Reels narrado (o vídeo do dia desta pasta `conheca/`, pela data no nome); dia sem vídeo na pasta (desde 14/12): **Reels do santo do dia** | |
| 14:50 | | Hora da Misericórdia |
| 17:40 | O post do dia desta pasta `curiosidades/` (pela data no nome); de julho de 2027 em diante a pasta só tem o texto e o robô grava o Reels no dia | |
| 20:10 | não sai no feed (decisão do dono, 27/12/2026: imagem parada quase sem reação) | Terço, com os 5 mistérios |
| 21:40 | | Oração da noite |

- **Reels do Evangelho** (pedido do dono, 18/11/2026: "pra conseguir seguidores tem que postar reels"): telas desenhadas por `gerar-do-dia.mjs` (abertura com a pintura, até 5 telas do texto, fecho), narração na voz neural **Antonio** da Microsoft (`pt-BR-AntonioNeural`, ritmo -6%, pelo `edge-tts`, sem conta nem chave; escolhida pelo dono em 19/11/2026: "ficou mt boa e natural"). É o "ler em voz alta" do Edge usado fora do navegador: grátis, mas sem garantia, e pode parar. Se falhar, `falar.py` passa sozinho para a voz livre Piper `pt_BR-faber-medium` (dados CC0, frase por frase, pausas de 0,52 s e 0,3 s), e a trilha de órgão composta por nós (`scripts/instagram/reel/trilha.py` gera `trilha.m4a`; sem direito de terceiros). Montagem: `scripts/instagram/reel/montar.py` (ffmpeg, sem zoom: o zoom tremia). Abre com "Evangelho de Jesus Cristo segundo São ..." e fecha com "Palavra da Salvação" (ou "Continue a leitura no app" quando o texto não coube).
- **Conheça o app** (pedido do dono, 19/11/2026: "1 por dia em um horario que nao ta tendo nada"; modelo 1, o Exame de consciência, aprovado no mesmo dia, às 12h40): uma função do app por dia, gravada no site de verdade (celular 390x844 em resolução dupla, pelo screencast do Chromium com `--force-device-scale-factor=2`) e narrada com a mesma voz e trilha do Evangelho. Cada vídeo é uma pasta `conheca/<AAAA-MM-DD>-<tema>/` com `reel.mp4` e `legenda.txt`, feita pelo kit `scripts/instagram/conheca/` (`fazer.sh <pasta> "<Título>"`, a pasta com `falas.json` e `roteiro.cjs`, um passo da tela por fala). Prontos de 20/11 a 13/12/2026 (24). Sem conta, sem enviar nada ao servidor, sem rosto de terceiros (por isso o Assistir ficou fora). Tela que só tem conteúdo com conta (pedidos, roteiro, corrente) é gravada com respostas simuladas no próprio roteiro e leva "Dados de exemplo" sob o título (arquivo `exemplo` na pasta). Se o Reels falhar, não há imagem no lugar: o horário seguinte tenta de novo (até 4 h).
- **Reels do santo do dia** (regra aprovada pelo dono em 19/11/2026; às 12h40 dos dias sem vídeo em `conheca/`): primeiro um título de Nossa Senhora ou um santo com novena no app; senão o santo do calendário; senão o primeiro lembrado do dia, por ordem de importância, com foto e história de 300+ letras (19/11/2026, ajustado em 29/11: em 27/11 Nossa Senhora das Graças ficou de fora do post, porque a escolha dos lembrados era ao acaso); sem nenhum, nada. Gerado por `gerar-do-dia.mjs` (foto, até 4 telas da história de ~170 letras, fecho) e montado por `montar.py` como o do Evangelho; fala final "Rogai por nós" só para santo, beato e Nossa Senhora (venerável e servo de Deus não levam). Legenda curta: o resumo e "a história completa está no app".
- **Dois disparadores** (18/11/2026): o **relógio**, o principal porque é pontual (`instagram-relogio.yml`: espera o próximo horário com `scripts/instagram/proximo.mjs`, dispara `instagram.yml` por `workflow_dispatch` e se dispara de novo; até 5h30 por volta), e o agendamento do GitHub (`cron` em `instagram.yml`), a reserva, que atrasa de 5 a 30 minutos e às vezes pula. O que chegar primeiro publica; o outro vê no `publicados.json` e não repete. Se o relógio parar (falha do GitHub), um push em `instagram-relogio.yml` ou "Run workflow" na aba Actions dá corda de novo.
- ⚠️ O GitHub só rodou o agendamento depois que a linha dos `cron` foi gravada pela conta do dono (commit de 18/11 pela integração do GitHub, autor ticarbovapt). Commit só com autor "Claude" mexendo nos `cron` pode deixar o agendamento parado: mudou os horários, conferir no dia seguinte se rodou com `event: schedule`.
- A grade mora em `scripts/instagram/horarios.mjs` (e os `cron` repetidos no workflow). Horário que não saiu (o GitHub às vezes pula) é recuperado pelo seguinte, até 4 horas depois, menos Ângelus, Misericórdia e noite, que só valem na hora.
- As imagens saem do código do app (`scripts/instagram/gerar-do-dia.mjs`, peças em `src/divulgacao/conteudo.ts` e `instagram.ts`), geradas no primeiro horário do dia e guardadas no ramo `instagram` (os últimos 7 dias, para dar tempo de republicar o que falhou; o mais antigo sai quando o dia novo entra, e o ramo é refeito do zero, sem histórico; a Vercel não publica esse ramo, `vercel.json`), com o registro do que saiu em `<data>/publicados.json` lá. A `main` não recebe commit da automação.
- Segredos no GitHub: `IG_TOKEN`, `IG_USER_ID` (token de usuário do sistema da Meta, não vence; `instagram-token.yml` só age com token do Instagram e `GH_PAT`). Configuração: `../prompt-instagram-api.md`.
- **Dia especial** (exceção, só quando o dono pede; o primeiro foi Nossa Senhora da Apresentação, padroeira de Natal, em 21/11/2026): `especiais/<AAAA-MM-DD>/especial.json`, uma lista de itens `{slot, nome, feed[], stories[], video?, legenda}` com os arquivos na mesma pasta; cada item sai junto com o horário (`slot`) daquele dia, de preferência num horário vazio (data 07:10, novena 10:10, reflexão 11:10). Story pode ser vídeo (`.mp4`, até 60 s). Item com `"substitui": true` tira o conteúdo normal daquele horário (em 24/12, o Reels do santo das 12:40 dá lugar ao do Natal). Natal de 2026: 24/12 e 25/12, um post de bom dia e vídeos narrados ao longo do dia (pinturas e créditos no `especial.json` de cada dia). Desenho animado 2D: `scripts/instagram/especial/desenho/` (`cena.js` desenha cada cena em SVG; `python desenho.py <roteiro.json> <pasta>` narra, desenha 25 quadros por segundo e monta `desenho.mp4`); o primeiro foi o Evangelho do dia de Natal (Jo 1,1-18).
- **Evangelho em desenho, todo dia às 10:10** (pedido do dono, 25/12/2026; o Evangelho normal, inteiro e narrado, continua às 05:40). **Padrão aprovado pelo dono (uma cena por frase, personagens que atuam, legenda palavra por palavra, efeitos sonoros suaves, nunca sino ou "plim"):** `scripts/instagram/especial/filme/`, um roteiro por Evangelho em `roteiros/<referência>.js` (serve em qualquer dia em que o Evangelho se repita), guia em `GUIA.md`, conferência com `conferir.py`. Escritos à mão para os Evangelhos de 26/12/2026 em diante; todos os dias de 26/12/2026 a 28/02/2027 têm roteiro, com o texto conferido. Sem roteiro para a referência, ou se ele falhar, entra o desenho simples descrito a seguir. Na rodada das 05:40, depois de publicar, o GitHub roda `scripts/instagram/especial/desenho/do-dia.py`: usa o roteiro `docs/marca/instagram/desenhos/<AAAA-MM-DD>.json` se existir (cenas escritas à mão, com o texto exato do dia, em `historia.js`: personagens, cenários, objetos e ações) e, sem ele, monta o desenho sozinho a partir do texto (cenário e personagens pelas palavras: barco e mar, monte, templo, casa, doentes, multidão...). O Reels entra no `dia.json` no horário `novena`; se a rodada da manhã falhar, a das 10:10 tenta de novo. Dia especial que já traz um vídeo com "desenho" no nome não ganha outro. ⚠️ O jsDelivr, que entrega o vídeo ao Instagram, recusa arquivo acima de 20 MB (403, "Arquivo fora do ar"): o desenho de 25/12 tinha 27,7 MB e não saiu às 08:40. Todo vídeo gerado (`montar.py` e `desenho.py`, função `compressao`) mira 17 MB: limita a taxa pela duração e, em vídeo muito longo (a Paixão), desce para 720x1280. Vídeo feito à mão para dia especial: conferir o tamanho antes de enviar. Quadros dos vídeos: `scripts/instagram/especial/quadros.cjs <roteiro.json> <pasta das imagens com creditos.json> <saída>` (capa, texto com a pintura em cartão, fecho; `posts` saem em 1080x1350), depois `montar.py <saída>` narra e monta cada `<nome>.json`.
- **Simular um dia antes de mexer na publicação** (19/11/2026: uma trava nova barrou a oração da noite, só story): `scripts/instagram/simular/dia.sh AAAA-MM-DD` gera o dia como o GitHub e publica cada horário numa API do Instagram de mentira (`reel-falha` como 2º argumento: o Reels é recusado). Todo horário tem de sair "Publicado" ou "nada para publicar".
- Horário perdido é recuperado por qualquer disparo automático do mesmo dia (relógio ou agendamento), até 4 horas depois.
- **O robô baixa só o dia** (27/12/2026): o repositório tem 3 GB, e baixar tudo levava 3 minutos por post (em 27/12 travou e atrasou o das 17:40). Agora vêm os textos, os roteiros e as vozes, e as imagens e vídeos só da pasta do dia (`curiosidades`, `especiais`, `conheca`, `frases-2027`, `frases-semana-santa`). Pasta nova com imagem ou vídeo de post: acrescentar nas duas listas de `instagram.yml`, e a pasta do dia começa sempre pela data. Se o primeiro passo travar, ele desiste em 5 minutos e baixa de novo inteiro.
- Rodar à mão ou testar: mudar `automatico/pedido.json` (`slot`, `data`, `teste`) e enviar à `main`, ou Actions > Instagram > Run workflow.

Fora da fila: `post2-novena-apresentacao/` (o dono achou fora de hora).

Depois: os posts 5, 8 e 9 de `plano-lancamento.md` (falecidos, instalar o app, Advento) e o Reels, que espera o motivo do dono.
Padrão: capa com pintura do acervo + telas reais do app (Playwright, 390 px, modo claro) + lâmina de fechamento.

## Horários extras (`extra1` 09:25, `extra2` 13:40, `extra3` 16:10, `extra4` 19:20)
Só existem no dia em que `docs/marca/instagram/especiais/<data>/especial.json` tem um item com esse `slot`; nos outros dias o relógio nem passa por eles. Servem para posts ALÉM da grade (frases da Semana Santa, vídeos das datas grandes) sem tirar nada do ar. Atrasou, recupera em até 4 horas.

O `extra2` (13:40) leva a **frase do dia**, todos os dias de 2027 (pedido do dono, 27/12/2026): textos e fontes em `frases-2027/diaria-*.json`, artes em `frases-2027/<data>/`; `node scripts/instagram/frases/programar-2027.mjs --ver diaria-1` confere um lote.

`node scripts/instagram/conferir-agenda.mjs` aponta todo horário sem post até o fim de 2027 e toda festa sem o que ela pede. `scripts/instagram/numeros.mjs` lê os resultados toda semana (guardados cifrados).
