# A Bíblia em desenho, capítulo a capítulo

Ideia do dono (25/12/2026): cada livro da Bíblia inteiro em desenho 2D, um vídeo por capítulo, com o texto da nossa Bíblia como narração e nada inventado. Instagram e YouTube recebem capítulo a capítulo; no fim do livro, o YouTube recebe também o filme completo. O dono assiste e aprova cada capítulo antes de ir ao ar.

## Regras
- A narração é o texto do capítulo, palavra por palavra, sem resumo e sem comentário. O conferidor compara com o arquivo do app e para se houver uma letra diferente.
- A capa diz o livro e o número do capítulo, bem grandes ("Evangelho de Marcos, Capítulo 3"), para quem cair no meio achar o começo pela grade.
- O fim diz qual é o próximo capítulo.
- Fé e respeito: as mesmas regras do `scripts/instagram/especial/filme/GUIA.md`.
- Cada capítulo sai em dois formatos com as mesmas cenas: em pé (1080 x 1920, Instagram e Facebook) e deitado (1920 x 1080, YouTube e o filme completo).

## Como se faz um capítulo
Tudo em `scripts/instagram/especial/filme/livros/`.
1. `<livro>/<cap>.js` monta o capítulo: abertura com a capa, os trechos na ordem, os respiros sem fala entre as histórias, o clima da música e o fim.
2. O que já existe nos roteiros do Evangelho do dia entra por `trecho("mc-1-14-20", 14, 20)`. Só se escreve o versículo que falta, em `<livro>/<cap>-<nome>.js`.
3. `python livros/conferir.py mc/1 <pasta>` compara o texto e faz as duas folhas com um quadro por cena. Olhar tudo.
4. `python filme.py livros/mc/1.js <pasta>` grava em pé; com `FORMATO=deitado`, deitado.
5. O dono assiste. Só depois se publica.

Ajustes por cena em `trecho(..., { ajustes: { 24: { larga: [x, y, zoom] } } })`: `larga` muda o enquadramento só na versão deitada (balão ou nome cortado no topo). `musica` troca o clima: `sereno`, `caminho`, `gloria`, `tenso`, `noite`.

## Marcos: o primeiro livro
Os 16 capítulos estão desenhados, com 1h37 no total, e o dono aprovou todos (25/12/2026). Saem de 28/12/2026 a 12/01/2027. A série da Semana Santa também está desenhada e aprovada (26/12/2026); a Paixão sai às 15h da Sexta-feira. O plano geral até junho está em `../instagram/PLANO-ATE-JUNHO-2027.md`.

## Calendário (dono, 28/12/2026: um capítulo por dia, todo dia)
A lista de datas está em `fila.json`. O capítulo só sai com `"aprovado": true`, que se marca depois de o dono assistir; `"data": "sem data"` espera a aprovação. Horário: 12:10 (o robô começa a montar às 11:20 e espera a hora); `"hora"` troca a de um dia, `"tiktok": false` marca o capítulo de mais de 10 minutos, que não vai ao TikTok. `"refazer": "<id do vídeo>"` tira da agenda do YouTube o que já foi enviado com aquele id e manda de novo com o texto e a voz de agora.

| O quê | Vídeos | De | Até |
|---|---|---|---|
| Marcos | 16 | 28/12 | 12/1 |
| João | 21 | 13/1 | 2/2 |
| Lucas | 24 | 3/2 | 26/2 |
| Mateus 1 a 22 | 22 | 27/2 | 20/3 |
| **Série da Semana Santa** | 8 | 21/3 | 28/3 |
| Mateus 23 a 28 | 6 | 29/3 | 3/4 |
| Atos dos Apóstolos | 28 | 4/4 | 1/5 |
| Gênesis (sem o 34 e o 38, que esperam o dono) | 48 | 2/5 | 18/6 |
| Êxodo 1 a 7 | 7 | 19/6 | 25/6 |

Depois de 25/6 não há capítulo aprovado: Êxodo 8 em diante está pausado pelo dono. Nunca se pula capítulo. Na Semana Santa não sai capítulo.

## O pedido para seguir, no fim (dono, 28/12/2026)
`scripts/instagram/especial/filme/pedido.js`: a mãozinha toca em "Seguir" (no YouTube, "Inscrever-se"), com a voz do Antonio guardada em `pedido.zip`. Entra no fim dos capítulos, do Evangelho em desenho e do Reels das 17:40 pela variável `PEDIDO` (`serie`, `canal`, `canal-dia`, `dia`), que os robôs passam ao `filme.py`. De Quinta-feira Santa a Sábado Santo não entra (`sem-pedido.json` e `scripts/redes/pedido.mjs`).

## A série da Semana Santa (21 a 28 de março de 2027)
Pedido do dono: a semana inteira dedicada, um Reels por dia, como uma série. Cada dia segue o que a Igreja lê naquele dia. Capa própria: "Semana Santa" e o nome do dia.

| Dia | Vídeo | Base |
|---|---|---|
| Domingo de Ramos, 21/3 | A entrada em Jerusalém | Mc 11, Mt 21, Lc 19, Jo 12, Zc 9 |
| Segunda, 22/3 | A unção em Betânia | Jo 12, Is 42 |
| Terça, 23/3 | "Um de vós me vai entregar" | Jo 13, Is 49 |
| Quarta, 24/3 | As trinta moedas | Mt 26, Zc 11, Is 50 |
| Quinta-feira Santa, 25/3 | A Ceia, o lava-pés, o Getsêmani e a prisão | Jo 13, Lc 22, Mt 26, Mc 14, 1Cor 11, Ex 12 |
| **Sexta-feira Santa, 26/3** | **A Paixão, completa e detalhada** | os quatro Evangelhos, Is 52-53, Sl 21(22) e as passagens abaixo |
| Sábado Santo, 27/3 | O silêncio do sepulcro | Mt 27,57-66, Lc 23,50-56, 1Pd 3 |
| Domingo de Páscoa, 28/3 | A Ressurreição | Mt 28, Mc 16, Lc 24, Jo 20, 1Cor 15 |

### Como se escreve, e o filme da Sexta-feira
Pedido do dono: a Paixão de Cristo bem detalhada, juntando o que a Bíblia inteira traz.
- **Texto:** só versículos da nossa Bíblia, com a referência na tela em cada cena. Nada de emenda nossa entre um e outro.
- **Base:** Mt 26-28, Mc 14-16, Lc 22-24 e Jo 13 e 18-21, em ordem, com o que só um deles conta no lugar certo (o suor de sangue em Lucas, a túnica e o lado aberto em João, o sonho da mulher de Pilatos em Mateus, o bom ladrão em Lucas).
- **O que foi anunciado antes e o que se disse depois:** Is 50 e 52-53, Sl 21(22), 30(31) e 68(69), Zc 9, 11, 12 e 13, Sb 2, Ex 12, At 2, 1Cor 11 e 15, Fl 2, Hb 5, 1Pd 2. Conferir cada um antes de escrever.
- **Quando os Evangelhos contam de modo diferente** (a hora, a ordem das negações), não se força um acordo: fica a versão de um deles, com a referência.
- **Cuidado:** o povo judeu não é culpado pela morte de Jesus (Concílio Vaticano II, Nostra Aetate 4; CIC 597-598). Sofrimento mostrado com respeito, sem sangue explícito, porque criança assiste.
- Limite do Instagram: 15 minutos por vídeo. Se a Sexta-feira passar disso, sai em partes, ao longo do dia.
- Os oito juntos viram um filme só no YouTube.
- Roteiros para o dono ler antes de desenhar. Meta: roteiros até meados de fevereiro, vídeos até 10/3.

## Tudo pronto e guardado antes (dono, 25/12/2026)
Os vídeos são gravados com antecedência e ficam guardados com a data marcada. No dia, o robô do GitHub monta e envia sozinho, sem depender do Claude.
- **O que fica guardado:** roteiro, cenas, música e a voz já gravada (`livros/<livro>/voz/<cap>.zip`, uns 3 MB por capítulo; `python livros/voz.py mc/1 <pasta>`). O robô monta o vídeo com isso, sem narrar de novo: só precisa do GitHub e do Instagram. O vídeo pronto, em Full HD, fica também com o dono, no computador ou no Drive.
- **O que acompanha cada capítulo:** vídeo em pé, vídeo deitado, as duas capas, a legenda do Instagram, título e descrição do YouTube, a data.
- **Só entra na fila o que o dono assistiu e aprovou.**
- **Instagram:** o capítulo vai pelo endereço (`video_url`), como os Reels diários. O robô faz uma cópia de até 90 MB (o GitHub recusa arquivo de 100 MB), guarda na referência `refs/capitulos/atual`, que cada capítulo substitui, e entrega o endereço ao Instagram. Limites deles: 15 minutos e 300 MB. A capa vai por `cover_url`, no ramo `instagram`. O envio direto do arquivo (`upload_type=resumable`) foi testado em 25/12/2026 e falha com qualquer tamanho, até com um Reels já publicado: não usar.
- **YouTube:** o robô `.github/workflows/youtube.yml` (`scripts/youtube/`) grava o capítulo deitado até 4 dias antes, envia como privado e marca a estreia para as 12:10 do dia (`publishAt`). O que já foi fica em `refs/youtube/registro`. Precisa dos segredos `YT_CLIENT_ID`, `YT_CLIENT_SECRET` e `YT_REFRESH_TOKEN` no GitHub; sem eles, não faz nada. O aplicativo do Google tem de estar "em produção": em teste, a chave vence em 7 dias. Canal com telefone verificado, para a capa própria e para o filme com mais de 15 minutos. Teste com vídeo privado: mudar `youtube-pedido.json`.
- **O que pode parar o robô:** o GitHub desliga tarefa agendada de repositório público depois de 60 dias sem atividade. Os registros diários no ramo `instagram` são atividade, mas falta confirmar que contam. O relógio (`instagram-relogio.yml`) se religa sozinho. O token da Meta é de usuário do sistema e não vence.
- **O que acaba se ninguém fizer mais:** curiosidades em 31/1. O desenho do Evangelho do dia tem roteiro caprichado até 28/2; depois, onde não houver roteiro, sai o desenho simples automático. Evangelho narrado, santos, terço e stories são gerados sem data para acabar.

## A resolver antes de publicar
- **Voz:** a atual vem de um acesso não oficial. A mesma voz (`pt-BR-AntonioNeural`) existe no serviço oficial da Microsoft (Azure Speech), com 500 mil caracteres por mês grátis; os quatro Evangelhos somam 404 mil. Falta o dono criar a conta, e conferir os termos de uso. A gravação final sai com ela; os desenhos não mudam, só se grava de novo.
- **YouTube:** o dono cria o canal, liga a API e decide "feito para crianças" (`paraCriancas` em `youtube.json`). Recomendação: público geral. Título e descrição não dizem "infantil" nem "para crianças".
- **Facebook:** o dono cria a página.
