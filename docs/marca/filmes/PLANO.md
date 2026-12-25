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

### Calendário proposto (falta o dono confirmar)
2027 é o ano de Marcos na liturgia. A Paixão e a Ressurreição caem nos dias certos.

| Dia | Capítulo |
|---|---|
| Domingos de 10/1 a 14/2 | 1 a 6 |
| Quarta 17/2, domingo 21/2, quarta 24/2, domingo 28/2 | 7, 8, 9, 10 |
| Quarta 3/3, domingo 7/3, quarta 10/3 | 11, 12, 13 |
| Domingo de Ramos, 21/3 | 14 |
| Sexta-feira Santa, 26/3 | 15 |
| Domingo de Páscoa, 28/3 | 16 e, no YouTube, o filme completo |

## Depois de Marcos
Ordem sugerida: João, Lucas, Mateus, Atos, Gênesis, Êxodo, e o resto livro a livro.

## A resolver antes de publicar
- **YouTube:** criar o canal. Vídeo enviado por programa que o Google ainda não auditou fica privado, então no começo o dono sobe o arquivo; título, descrição e capa vão prontos.
- **Instagram:** o capítulo passa dos 20 MB do endereço de hoje. Achar outro lugar para o arquivo e testar o envio antes do dia 10/1.
- **Voz:** a atual vem de um acesso não oficial. Trocar por uma voz com licença antes de pedir monetização.
- **Público do YouTube:** marcar "para crianças" desliga comentários e parte da renda. Decidir com a regra do YouTube na mão.
