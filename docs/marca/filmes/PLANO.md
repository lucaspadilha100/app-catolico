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
Cerca de 1h40 no total. Cenas que faltam, contando os Evangelhos do dia já desenhados:

| Capítulo | Duração | Falta desenhar | Estado |
|---|---|---|---|
| 1 | 6 min | nada | piloto, esperando o dono assistir |
| 2 | 4,5 min | só montar | |
| 3 | 4,5 min | 43 cenas (22 a 35) | |
| 4 | 6 min | só montar | |
| 5 | 6 min | 81 (21 a 43) | |
| 6 | 8,5 min | só montar | |
| 7 | 5,5 min | 85 (14 a 37) | |
| 8 | 5,5 min | 131 | |
| 9 | 7,5 min | 155 (1 e 11 a 50) | |
| 10 | 7,5 min | 188 | |
| 11 | 5 min | 115 | |
| 12 | 7 min | 172 | |
| 13 | 5 min | 123 | |
| 14 | 10,5 min | 254 | |
| 15 | 6 min | 143 | |
| 16 | 3 min | 57 | |

## Calendário (dono, 25/12/2026: um capítulo dia sim, dia não)
O primeiro dia depende de o dono aprovar o Marcos 1. Começando em 10/1:

| Livro | Capítulos | De | Até |
|---|---|---|---|
| Marcos | 16 | 10/1 | 9/2 |
| João | 21 | 11/2 | 23/3 (terça-feira santa) |
| **Filme da Paixão** | 1 | 26/3 (Sexta-feira Santa) | |
| Lucas | 24 | 30/3 | 15/5 |
| Mateus | 28 | 17/5 | 10/7 |

Marcos inteiro antes da Páscoa é o compromisso. João antes da Páscoa cabe no calendário, mas são cerca de 3.100 cenas em 40 dias: só entra se Marcos estiver pronto com folga. Se atrasar, continua depois da Páscoa. A ordem dos livros depois de Marcos é sugestão.

No fim de cada livro, o filme completo no YouTube. Por ora, só os Evangelhos; os outros livros da Bíblia vêm depois.

## O filme da Paixão (Páscoa de 2027)
Pedido do dono: só a Paixão de Cristo, bem detalhada, juntando o que a Bíblia inteira traz.
- **Texto:** só versículos da nossa Bíblia, com a referência na tela em cada cena. Nada de emenda nossa entre um e outro.
- **Base:** Mt 26-28, Mc 14-16, Lc 22-24 e Jo 13 e 18-21, em ordem, com o que só um deles conta no lugar certo (o suor de sangue em Lucas, a túnica e o lado aberto em João, o sonho da mulher de Pilatos em Mateus, o bom ladrão em Lucas).
- **O que foi anunciado antes e o que se disse depois:** Is 50 e 52-53, Sl 21(22), 30(31) e 68(69), Zc 9, 11, 12 e 13, Sb 2, Ex 12, At 2, 1Cor 11 e 15, Fl 2, Hb 5, 1Pd 2. Conferir cada um antes de escrever.
- **Quando os Evangelhos contam de modo diferente** (a hora, a ordem das negações), não se força um acordo: fica a versão de um deles, com a referência.
- **Cuidado:** o povo judeu não é culpado pela morte de Jesus (Concílio Vaticano II, Nostra Aetate 4; CIC 597-598). Sofrimento mostrado com respeito, sem sangue explícito, porque criança assiste.
- Termina na Ressurreição.
- Roteiro inteiro para o dono ler antes de desenhar. Meta: roteiro até o fim de fevereiro, filme até 20/3.

## Tudo pronto e guardado antes (dono, 25/12/2026)
Os vídeos são gravados com antecedência e ficam guardados com a data marcada. No dia, o robô do GitHub só envia o arquivo: não desenha, não narra e não depende do Claude.
- **Onde ficam:** GitHub Releases do repositório, um por livro, em rascunho (o público não vê antes da hora). Sem limite de total nem de banda; cada arquivo até 2 GiB, 1.000 por release (documentação do GitHub, conferida em 25/12/2026). Uma cópia fica com o dono, no computador ou no Drive.
- **O que acompanha cada capítulo:** vídeo em pé, vídeo deitado, as duas capas, a legenda do Instagram, título e descrição do YouTube, a data.
- **Só entra na fila o que o dono assistiu e aprovou.**
- **Instagram:** o robô manda os bytes (`upload_type=resumable`, `rupload.facebook.com`), sem precisar de endereço público. Limites: 15 minutos e 300 MB. A capa vai por `cover_url`, que precisa ser pública: o robô a põe no ramo `instagram` na hora. O envio por bytes exige aplicativo com login do Facebook para empresas: testar com o nosso token antes de contar com isso.
- **YouTube:** o dono sobe vários de uma vez e deixa agendados no YouTube Studio.
- **O que pode parar o robô:** o GitHub desliga tarefa agendada de repositório público depois de 60 dias sem atividade. Os registros diários no ramo `instagram` são atividade, mas falta confirmar que contam. O relógio (`instagram-relogio.yml`) se religa sozinho. O token da Meta é de usuário do sistema e não vence.
- **O que acaba se ninguém fizer mais:** desenho do Evangelho do dia em 28/2 e curiosidades em 31/1. Evangelho narrado, santos, terço e stories são gerados sem data para acabar.

## A resolver antes de publicar
- **Voz:** a atual vem de um acesso não oficial. A mesma voz (`pt-BR-AntonioNeural`) existe no serviço oficial da Microsoft (Azure Speech), com 500 mil caracteres por mês grátis; os quatro Evangelhos somam 404 mil. Falta o dono criar a conta, e conferir os termos de uso. A gravação final sai com ela; os desenhos não mudam, só se grava de novo.
- **Envio ao Instagram:** montar a fila dos capítulos e testar antes de 10/1.
- **YouTube:** o dono cria o canal. "Para crianças" desliga comentários e parte da renda: decidir com a regra do YouTube na mão.
- **Facebook:** o dono cria a página.
