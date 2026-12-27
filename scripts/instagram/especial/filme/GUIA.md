# Evangelho em desenho: como escrever o roteiro de um dia

Padrão aprovado pelo dono em 25/12/2026. O que ele pediu: nada estático. Cada frase tem a sua cena, e a cena MOSTRA o que a frase diz, com ação, humor leve e emoção. Exemplos aprovados: `roteiros/jo-1-1-18.js` e `roteiros/mt-10-17-22.js`. Leia os dois antes de escrever.

## Arquivo
`roteiros/<ref>.js`, com o nome da referência do lecionário (`Mc 4,35-41` → `mc-4-35-41.js`). O robô acha pelo nome. Contém `const TITULO = "..."` e `const planos = [...]`.

- Primeiro plano: `{ f: 0, t: "Evangelho de Jesus Cristo segundo São Marcos.", limpo: 1, som: [...], d: abertura("Linha 1", "Linha 2", (t, d) => cena) }`. Título de 2 a 6 palavras, nas duas linhas (até uns 16 letras cada). A cena da abertura já é da história e chama a atenção; rosto abaixo de y = 620, para o título não cobrir.
- Planos do meio: `{ f, ref: "Mc 4,35", t: "pedaço do texto", d: (t, d) => svg, som, tr }`. `t` = segundos desde o começo do plano, `d` = duração.
- Último: `{ f: N, ...fecho((t, d) => cena, "linha opcional", "Link no perfil") }` (só 1,4 s de cena, depois a marca).
- `f` agrupa planos narrados de um fôlego só: um número por versículo (versículo longo: um por frase). Os planos juntos, na ordem, separados por espaço, têm de dar EXATAMENTE o texto da Bíblia, com aspas e pontuação.
- Corte em pedaços de 1 a 3 segundos (15 a 45 letras), onde a voz respira ou a ideia muda. Texto longo vira dois ou três planos. Nunca acima de 3,6 s.
- `// inclui: outro.js` na 1ª linha reaproveita as peças de outro roteiro (os planos dele viram `planosBase`).

## Cena
- Tela 1080 x 1920. A legenda ocupa y de 1262 a 1620: ação e rostos entre y = 230 e y = 1230. Chão perto de y = 1130 a 1200. O Instagram corta uns 55 px de cada lado e põe botões à direita embaixo.
- Varie o enquadramento de um plano para o outro: geral (personagem em escala 1,6 a 2), médio (2,2 a 2,6), rosto (3,6 a 4,2, com os pés em y ≈ 1450 a 1600). A cabeça fica em y ≈ pés − 218 × escala. Personagem principal sempre visível: ninguém passa na frente do rosto dele.
- Em todo plano algo ACONTECE e muda: entra andando ou correndo, vira o rosto, muda de expressão ou de pose no meio, pega, entrega, cai, levanta, pula, abre porta, a câmera chega perto ou acompanha. Só respirar e piscar não conta. O conferidor acusa plano parado.
- Conte com imagem o que o texto diz, também o que é só falado: parábola, lembrança, comparação e profecia viram cena própria (balão, sonho, corte para o que está sendo contado), não alguém parado falando.
- Mude o cenário e a luz ao longo do vídeo. Bichos e crianças ajudam. Repita uma piada visual pequena se couber (a ovelha curiosa, a criança que imita).
- Transição `tr`: "luz" (milagre, revelação), "funde", "desliza", "sobe"; a maioria é corte seco.

## Peças (tudo em `filme.js`; não mude esse arquivo ao escrever roteiro: peça nova fica dentro do roteiro)
- Tempo: `ease, sai, pop(t, ini, dur), salto(t, ini, altura, dur), lerp, cl, chaves(t, [[t0, a, b], [t1, a, b]])`.
- Câmera: `cam([x, y, zoom], conteudo, paralaxe)`; cenários recebem a câmera: `colinas, jordao, deserto, belem, estabulo, mercado, palacio, sinagoga, templo (fora), praia, mar(c, t, { barco, gente, x, tempestade, ceu, atras, frente }), casaDentro(c, t, { noite })`. O cenário já aplica `cam`; os personagens vão num `cam(c, ...)` seu, com a mesma câmera.
- Gente: `P(tipo, x, yDosPés, escala, t, { pose, anda: "anda" | "corre", cara, olhar: -1..1, cima: -1..1, fala: 1 | 2, dir: 1 | -1, k, balanca, tomba, inclina, ajoelha, colo: { santo, acordado }, mao: svg, roupa: { ... }, voa })`. `pose, cara, fala, olhar, cima, ajoelha` aceitam `[[t, valor], ...]`. `k` diferente para cada um (senão piscam juntos). Tipos em `TIPOS`, poses em `POSES`, caras: feliz, riso, surpresa, triste, serio, bravo, dorme, reza. Personagem novo: `roupa` por cima de um tipo. Também `boneChega, multidao, nenem, deitado`.
- Bichos e coisas: `ovelha, jumento, vaca, elefante, girafa, leao, baleia, ave, bando, borboleta, peixe, pao, cesto, rolo, mesa, cama, cocho, barco, pedra, trono, casa, arvore, palmeira, flor, coracao, lamparina, chama, palma, balao, cartela, letreiro`.
- Luz: `clarao, raios, luzViva, feixe, faiscas, poeira, multiplica(cor, força)` (escurece ou tinge), `chuva, rajada`.
- Sons (`som: [[quando, nome]]`): vento, estouro, explosao, batida, porta, agua, trovao, passaros, coro, passos, sombra, risada, papel. Só estes existem: a conferência recusa outro nome. Suaves e com motivo, no máximo uns dois por plano. ⚠️ Nada de sino, "plim" ou brilho agudo: o dono mandou tirar.

## Fé e respeito
- Jesus sempre com `tipo: "jesus"` (ou `jesusMenino`, `nenem({ santo: 1 })`); Maria e José com auréola. Vestir só Jesus de túnica branca com manto vermelho.
- Deus Pai NUNCA vira figura humana: luz, voz, raios, mão de luz não. O Espírito Santo é pomba, fogo ou vento, como na Escritura.
- Nada de violência à mostra, sangue, morte em cena, demônio com cara de monstro engraçado ou terror: sugira (sombra, porta que fecha, vento, pedra que cai, choro). É para crianças.
- Fariseus e escribas são personagens daquela história, nunca caricatura de um povo. Pessoas de todas as cores entre o povo. Doente e pobre com dignidade.
- Não invente fato nem fala: nada escrito em cena que não esteja no texto, fora o título, nomes próprios e onomatopeia. Nada de alegoria polêmica; a imagem segue o sentido que a Igreja dá ao trecho.

## Conferir
`PYTHON_VOZ=<python com edge-tts> python3 conferir.py <ref> <evangelhos.json> <pasta>` narra, compara o texto, acusa plano longo ou parado e monta a folha com dois quadros por plano: OLHE a folha inteira e corrija rosto cortado ou coberto, personagem escondido, objeto flutuando, cena que não diz o que a frase diz. `--ids 3,7` refaz só alguns. `evangelhos.mjs` gera a lista. Vídeo inteiro: `filme.py <roteiro.js> <pasta>`.

## Capítulo inteiro e versão deitada
A mesma cena sai em pé e deitada (`FORMATO=deitado`: a janela vai de x = -484 a 1564 e de y = 168 a 1320, com a legenda a partir de y = 1090). Ao escrever, deixe rostos, nomes e balões abaixo de y = 230, cenário sem buraco dos lados, e ninguém parado "fora da tela" em x entre -400 e 0 ou 1080 e 1500: deitado, ele aparece. Capítulos: `docs/marca/filmes/PLANO.md`.

## Evangelho do dia dinâmico (padrão aprovado pelo dono em 27/12/2026)
O das 10:10 não é um pedaço do capítulo: "um queremos fisgar o público com vídeos mais longos e calmos; o Evangelho do dia é mais dinâmico". Modelo: `roteiros/lc-18-9-14.js`. Todo dia de 1/3/2027 em diante tem roteiro próprio, feito assim:
- **Gancho no lugar do anúncio:** o primeiro plano narra uma ou duas frases curtas que dão vontade de saber o resto ("Dois homens rezaram. Só um voltou perdoado. Qual?"), com a pergunta na tela em letra grande. Só o que está no texto daquele dia: nada de suspense falso, de medo nem de julgar pessoa ou povo. `TITULO` é curto e honesto.
- **Ritmo:** primeiro plano com `ritmo: "+6%", respiro: 0.12, dia: 1`. Planos de 0,8 a 2,2 s, raramente 2,8. Cada corte muda enquadramento, lado ou lugar.
- **Movimento forte de câmera** (chega de repente, acompanha, vira), gesto que se vê no celular pequeno, comparação visual que explica a frase num segundo. Humor leve quando o trecho aceita; em Paixão, Eucaristia, pecado e doença, não.
- **Cena nova:** personagens e cenários podem vir de `livros/<livro>/<cap>-pecas.js` (`// inclui:`), mas as cenas e enquadramentos são outros. Quem viu o capítulo não pode achar que é o mesmo vídeo.
- **Discurso** (João 5, 6, 14 a 17): cada frase vira imagem (o caminho que se abre, a videira, a casa acesa). Jesus falando parado, no máximo um plano em cada quatro.
- O texto do Evangelho continua inteiro e sem mudar uma letra, e o fim é o `fecho` de sempre.
