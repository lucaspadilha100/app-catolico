# Como se faz um capítulo

**Antes de gravar:** passar a lista de `docs/imagens-conforme-a-igreja.md` cena por cena.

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
- Efeitos sonoros suaves. **Nunca sino, plim ou brilho agudo.** Só os nomes de `SONS` em `../sons.py` existem; a conferência recusa outro.
- Capa: uma cena alegre e clara da história mais conhecida do capítulo, com Jesus em destaque e sem nada cobrindo rosto nem letras. Em pé, o título ocupa até y = 690, e os personagens ficam abaixo (veja `PE` em `mc/1.js`). Deitado, o título fica à esquerda, e a cena usa o `x` que recebe. O quadro da capa é o de 62% do primeiro plano: tudo já no lugar nessa hora.

## Os dois formatos
A cena é uma só para em pé (x de 0 a 1080, y de 0 a 1920) e deitado (x de -484 a 1564, y de 168 a 1320, legenda a partir de y = 1090).
- Rostos, nomes e balões entre y = 230 e y = 1050. Se um balão corta em cima no deitado, `larga: [x, y, zoom]` com zoom de 0,88 a 0,92.
- Cenário sem buraco dos lados. Ninguém "escondido" entre x = -484 e 0 ou 1080 e 1564: deitado, ele aparece.
- Fundo de tela cheia com `<rect width="1080" height="1920"` o motor já alarga.

## Conferir
`/tmp/claude-0/s/557698442951/scratchpad/cap.sh mc/3` compara o texto, narra e faz duas folhas com um quadro por cena, `capitulos/mc-3.jpg` (em pé) e `capitulos/mc-3-deitado.jpg`. `--ids 3,7` refaz só alguns. Olhe todas as cenas nas duas folhas, corte a folha em pedaços para enxergar, corrija e confira de novo.

## Semana Santa (`ss/`)
Oito vídeos, um por dia, com o texto fechado em `ss/textos.json` (não se muda: `partes` é a narração, na ordem; `clima` é a música). O roteiro para o dono é `docs/marca/filmes/semana-santa-roteiros.md`; o plano, a seção "A série da Semana Santa" de `docs/marca/filmes/PLANO.md`.
- `ss/<dia>.js` junta tudo (`ramos`, `segunda`, `terca`, `quarta`, `quinta`, `sexta`, `sabado`, `pascoa`), com `ss/<dia>-<nome>.js` por história e `ss/<dia>-respiros.js`. As partes podem vir de `../mc/` (`// partes: ramos-respiros ../mc/11-ramos`).
- Cada parte de `textos.json` vira um plano, ou dois se a frase for longa; duas partes curtas podem virar um plano só. A referência na tela é a do trecho (`ref: "Is 53,4"`).
- Texto igual ao de Marcos já desenhado: aproveite a cena pronta (`trecho`, ou o `d` de `PARTES["14-ceia"][i]`). Texto diferente da mesma hora: reaproveite cenário, personagens e peças de `mc/11-pecas`, `mc/14-pecas`, `mc/15-pecas` e `mc/16-pecas`, com enquadramento e gesto novos. A série tem de parecer um filme só.
- Profecia, salmo e carta têm uma cara própria que se reconhece: o rolo antigo que se abre, o profeta ou o rei Davi na noite de estrelas, a luz que liga a palavra antiga ao que acontece agora.
- Capa: `cartaz("SEMANA SANTA", "SEXTA", "A Paixão do Senhor", CENA)`, narrada "Semana Santa. Sexta-feira Santa. A Paixão do Senhor.". Fim: `fimDoCapitulo(cena, "Amanhã: ...")`.
- De quarta a sábado não há piada. O humor leve só cabe em Ramos e na alegria da Páscoa.
- Conferir: `cap.sh ss/ramos`.

## João (`jo/`)
Mesmas regras de Marcos. Capa `capa("JOÃO", N, CENA)`, narrada "Evangelho de Jesus Cristo segundo São João. Capítulo N."; `ref: "Jo 4,7"`; legenda `jo/N.txt` no molde de `mc/8.txt`. O capítulo 21 termina com "Fim do Evangelho de João".
- **Aproveite o que existe**, sem alterar os arquivos de lá: `../roteiros/jo-*.js`; `ss/` (Jo 11,43-44 e 12 em `segunda-*` e `ramos-*`; 13 em `terca-*` e `quinta-*`; 17 e 18 em `quinta-*`; 18 e 19 em `sexta1-*` e `sexta2-*`; 20 em `pascoa-*`); peças de `mc/*-pecas.js`. `grep -n 'Jo 13,' ss/*.js` acha as cenas. Numa cena aproveitada, varie enquadramento e gesto quando ela se repetir muito perto; os personagens (Pedro, João, Maria Madalena, Marta, Lázaro, Judas, Pilatos) têm o mesmo rosto e a mesma roupa em tudo.
- **João tem muito discurso.** Jesus falando dois minutos parado cansa: mostre o que ele diz. "Eu sou o pão da vida", o vento que sopra, a fonte de água viva, o grão de trigo, a videira e os ramos, a mulher que dá à luz, a casa de muitas moradas viram cena própria (visão, parábola, lembrança do Antigo Testamento), voltando sempre ao rosto dele e ao de quem escuta. A imagem segue o sentido que a Igreja dá ao trecho; na dúvida, mostre só o que o texto diz.
- **"Os judeus" em João** quase sempre quer dizer as autoridades de Jerusalém daquela hora. Jesus, Maria e os apóstolos também são judeus. Ninguém é desenhado como caricatura nem como vilão de nascença: opositores têm rosto humano, dúvida, pressa, medo; em toda discussão há gente do mesmo povo que escuta e crê (Concílio Vaticano II, Nostra Aetate 4; CIC 597). Pedras aparecem na mão ou no chão, nunca atiradas em alguém. O diabo de Jo 8,44 é só sombra ou escuridão.
- **Mistério com reverência:** o Pai nunca é figura humana (luz, voz); o Espírito Santo é pomba, vento, fogo, água viva. Eucaristia (Jo 6), Cruz e chagas (Jo 19 e 20) sem piada nenhuma. A mulher de Jo 8,1-11 e a samaritana com toda a dignidade, nada insinuado.
- Nome dos arquivos sempre com o número do capítulo (`jo/6-pecas.js`, `jo/6-pao.js`): vários capítulos são feitos ao mesmo tempo.

## Atos dos Apóstolos (`at/`)
Mesmas regras. Capa `capaDeAtos(N, CENA)`, narrada "Atos dos Apóstolos. Capítulo N."; `ref: "At 4,7"`; legenda `at/N.txt` no molde de `mt/28.txt` ("Atos dos Apóstolos, Capítulo N, inteiro e em desenho."; marcas #atosdosapostolos no lugar das do Evangelho). O capítulo 28 termina com "Fim dos Atos dos Apóstolos".
- **Elenco fixo em `at/elenco.js`** (não se altera ao escrever um capítulo): `at("barnabe", x, y, escala, t, {...})`, `paulo(...)`, `pedroAt(...)`, `OS_DOZE`. Todo `at/N-pecas.js` começa com `// inclui: elenco.js`, que já traz as peças da Páscoa (`ss/pascoa-pecas.js` e `mt/28-pecas.js`). Personagem que o texto nomeia e não está lá fica em `at/N-pecas.js` e vai citado no relatório, com as cores.
- Saulo e Paulo são a mesma pessoa, com o mesmo rosto e a mesma roupa do começo ao fim (o texto troca o nome em At 13,9; o letreiro também). Antes de Damasco: sério, nunca monstro. Estêvão é diácono: digno, sem piada.
- **Auréola** só em Jesus, em Nossa Senhora e nos anjos, como nos Evangelhos. Maria aparece em At 1,14, no meio dos que rezam, e pode aparecer em Pentecostes (At 2,1-4), recolhida e em oração.
- **Jesus** em cena só quando o texto o mostra ou lembra: a Ascensão (At 1), a visão de Estêvão (At 7,55-56, em pé na luz), o caminho de Damasco (luz e voz; o texto não o descreve ali, então nada de rosto), as visões de Paulo. O Pai é só luz.
- **Pentecostes:** vento, línguas de fogo sobre cada um, com alegria e respeito; ninguém parece bêbado de verdade em At 2,13-15.
- **Martírio e castigo sem mostrar:** o apedrejamento de Estêvão, a morte de Tiago, Ananias e Safira, os açoites, a morte de Herodes: sombra, porta, manto no chão, rosto de quem vê, a luz que chega. Pedra nunca voa em alguém. Anjo da morte não se inventa.
- **"Os judeus"** é um grupo daquela hora; Paulo, Pedro e os primeiros cristãos também são judeus. Em toda oposição há gente do mesmo povo que escuta e crê (Nostra Aetate 4). Pagãos, romanos e ilhéus de Malta também sem caricatura.
- **Ídolos** (Listra, Atenas, Éfeso): estátua antiga simples, coberta, sem fascínio nem piada de mau gosto. Magos (Simão, Elimas) e a moça de At 16: nada de feitiço de verdade; o demônio é só sombra que vai embora.
- **Batismo** com água (rio, tanque, água derramada na cabeça), **imposição das mãos** e **fração do pão** com reverência, sem piada. Pedro tem o primeiro lugar entre os apóstolos quando o texto o mostra falando ou decidindo.
- **Discursos longos** (Pedro em At 2, Estêvão em At 7, Paulo em At 13, 17, 20, 22, 26): mostrar o que se conta. Abraão, José, Moisés e Davi já têm rosto em `mt/1-*`, `jo/8-*`, `ss/*-antigo.js` e nos roteiros: procurar com `grep` e reaproveitar.
- Viagens: o mapa antigo com o barquinho ou os passos na linha serve de respiro entre uma cidade e outra, sem escrever nome que o texto não diz.

## Gênesis (`gn/`)
Mesmas regras. Capa `cartaz("LIVRO DO", "GÊNESIS", "Capítulo N", CENA)`, narrada "Livro do Gênesis. Capítulo N."; `ref: "Gn 3,15"`; legenda `gn/N.txt` no molde de `gn/2.txt`.
- **Elenco e cenário em `gn/elenco.js`** (bichos em `gn/bichos.js`): `adaoG`, `evaG`, a serpente, `querubimG`, `edenG` (paraíso), `ermoG` (fora dele), `mataG`, `vozG`. Todo `gn/N-pecas.js` começa com `// inclui: elenco.js`. Nome de peça nova termina em `G`, para não bater com o motor.
- **Deus nunca tem corpo, rosto, mão nem sombra de gente:** é luz e voz (`vozG`). O Espírito é vento e pomba de luz sobre as águas.
- **Adão e Eva sempre com pudor e dignidade.** Antes da queda, do peito para cima, atrás de `folhagemG(t, peitoG(y, s), ...)`; depois, folhas; de Gn 3,21 em diante, túnicas de pele. Eva não usa véu, e o manto azul é só de Nossa Senhora. Para tristeza, `cara: "triste"`; a cara `serio` parece raiva.
- **Criação é linguagem de imagem** (CIC 337, 362, 390): sem dinossauro, explosão, conta de anos nem nada que tome partido. Os animais comem erva (Gn 1,30). Sem arco-íris antes de Noé.
- **O fruto não é maçã:** dourado e roxo, sem nome. **A serpente** é bicho que fala, com sombra grande e estranha; sem chifre, sem tridente, sem graça.
- **Gn 3,15** é o centro do capítulo: Nossa Senhora com o Menino na luz da promessa, a cabeça da serpente debaixo do pé (CIC 410-411). Gn 3,16 é consequência do pecado: distância e tristeza, nunca violência. Gn 3,21 é ternura; a saída do paraíso é triste, não cruel.
- Humor só de bicho e de gente, nunca no pecado, na dor nem no que é sagrado.
