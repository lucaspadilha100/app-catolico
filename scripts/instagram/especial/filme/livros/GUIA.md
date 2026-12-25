# Como se faz um capítulo

O dono aprovou o Marcos 1 em 25/12/2026 ("excelente demais, fiquei bem entretido"). Ele é o padrão: leia `mc/1.js`, `mc/1-inicio.js` e `mc/1-respiros.js`, e assista às folhas dele. Leia antes o `../GUIA.md` inteiro (regras de fé, respeito, movimento e som); tudo o que está lá vale aqui.

## Arquivos de um capítulo
- `mc/N-<nome>.js`: só as cenas dos versículos que ainda não existem em `../roteiros/`. Um arquivo por história, até umas 50 cenas. Formato igual ao de um roteiro (`// inclui: ../../roteiros/<um>.js` na 1ª linha, um nível só; `const planos = [...]`), sem título, sem "Palavra da Salvação" e sem fecho.
- `mc/N-respiros.js`: cenas sem fala, `{ d }`, de 2,6 a 3 s, entre uma história e outra. Quatro a seis por capítulo: a estrada, o mar, a aldeia, os bichos, os discípulos rindo. Só o que cabe entre as duas histórias, sem inventar acontecimento.
- `mc/N.js`: junta tudo (`// partes: ...` na 1ª linha, com o caminho relativo sem `.js`), com `capa("MARCOS", N, cena)`, os trechos na ordem, os respiros e `fimDoCapitulo(cena, "Continua no capítulo N+1")`.
- `mc/N.txt`: a legenda do Instagram, no molde do `mc/1.txt`: três ou quatro frases sóbrias, sem travessão, sem emoji.

## Regras do capítulo
- **O texto é o da Bíblia do app, do primeiro ao último versículo, sem mudar uma letra.** O conferidor compara e para. Cada plano traz `ref: "Mc 3,22"`.
- Um plano por frase curta, de 1,2 a 3,8 s. Todo plano tem algo que se mexe e que conta a história: gesto, câmera, bicho, objeto. Nada de personagem parado falando duas cenas seguidas.
- `f` igual em planos que são uma frase só, para a voz não picotar.
- O humor é leve e vem de gente e de bicho em volta, nunca de Jesus, nunca do sofrimento de alguém, nunca de coisa que a Igreja tem por sagrada.
- Roteiro existente entra por `trecho("mc-3-1-6")`, que já tira o título e o fecho. Se dois roteiros repetem um versículo, use um só.
- **Roteiro de `../roteiros/` não se altera**: é usado pelo robô todo dia. Precisou mudar uma cena, use `ajustes`, ou refaça a cena no arquivo do capítulo.
- `musica` só onde o clima da história muda: `sereno`, `caminho`, `gloria`, `tenso`, `noite`. Oito a doze trocas por capítulo, no máximo, nunca duas em menos de 8 s.
- Efeitos sonoros suaves. **Nunca sino, plim ou brilho agudo.**
- Capa: uma cena alegre e clara da história mais conhecida do capítulo, com Jesus em destaque e sem nada cobrindo rosto nem letras. Em pé, o título ocupa até y = 690, e os personagens ficam abaixo (veja `PE` em `mc/1.js`). Deitado, o título fica à esquerda, e a cena usa o `x` que recebe. O quadro da capa é o de 62% do primeiro plano: tudo já no lugar nessa hora.

## Os dois formatos
A cena é uma só para em pé (x de 0 a 1080, y de 0 a 1920) e deitado (x de -484 a 1564, y de 168 a 1320, legenda a partir de y = 1090).
- Rostos, nomes e balões entre y = 230 e y = 1050. Se um balão corta em cima no deitado, `larga: [x, y, zoom]` com zoom de 0,88 a 0,92.
- Cenário sem buraco dos lados. Ninguém "escondido" entre x = -484 e 0 ou 1080 e 1564: deitado, ele aparece.
- Fundo de tela cheia com `<rect width="1080" height="1920"` o motor já alarga.

## Conferir
`/tmp/claude-0/s/557698442951/scratchpad/cap.sh mc/3` compara o texto, narra e faz duas folhas com um quadro por cena, `capitulos/mc-3.jpg` (em pé) e `capitulos/mc-3-deitado.jpg`. `--ids 3,7` refaz só alguns. Olhe todas as cenas nas duas folhas, corte a folha em pedaços para enxergar, corrija e confira de novo.
