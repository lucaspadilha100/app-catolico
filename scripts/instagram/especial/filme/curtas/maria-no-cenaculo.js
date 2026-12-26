// inclui: pecas-maio-1.js
const TITULO = "Maria à espera do Espírito";
const planos = [
  { f: 0, t: "Quem rezava com os apóstolos?", limpo: 1, som: [[0.2, "coro"]], d: abertura("Quem rezava", "com os apóstolos?", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return deNoite()([c[0], c[1] - 160, c[2]], t) + cam(c, clarao(540, 1200, 560, 0.9) + fila(t, [1], 170, 170, 1600, 2.1, () => ({ cara: "reza", olhar: 0.4, pose: "ora" })) + fila(t, [0], 910, 910, 1600, 2.1, () => ({ cara: "reza", olhar: -0.4, pose: "ora" })) + mariaDe(540, 1660, 2.7, t, { cara: "feliz", cima: 0.6, pose: "ora" }));
  }, MM) },
  K(1, "Jesus subiu e prometeu o Espírito.", (c, t) => cam(c, ceu("dia"), 0.08) + cam([c[0] - t * 40, c[1], c[2]], nuvem(120, 420, 0.9) + nuvem(800, 700, 0.8), 0.3) + cam(c, monte(1080, 50, 1, "#8fbf6e"), 0.6), (t) => sobeAoCeu(t, 540, 960, 700, 1.7, 3) + fila(t, [1, 0, 3, 2], 150, 930, 1290, 1.7, () => ({ cara: "surpresa", cima: 0.9, pose: "peito" })), { tr: "luz", som: [[0.1, "coro"]] }),
  K(1, "Eles foram para uma sala, lá em cima,", casario("tarde"), (t) => fila(t, [0, 3, 1], 190, 890, 1260, 2.2, () => ({ cara: "feliz", olhar: 0.5, anda: "anda" })), { tr: "desliza", som: [[0.2, "passos"]] }),
  K(1, "e rezavam “com Maria, Mãe de Jesus”.", deNoite(), (t) => clarao(540, 860, 560, 0.9) + reunidos(t, { f: () => ({ cara: "reza", pose: "ora" }) }), { z: [1, 1.12, 540, 900], tr: "luz", som: [[0.1, "coro"]] }),
  K(2, "Ela já conhecia o Espírito Santo!", casaDe(0), (t) => mariaDe(540, 1260, 2.8, t, { cara: "riso", cima: 0.4, pose: "peito" }), { tr: "funde" }),
  K(2, "Em Nazaré, ele desceu sobre ela,", casaDe(0), (t) => raios(540, 400, 700, t, 22, 0.4) + g(540, 390, 1, espirito(t, 1.2)) + maezinha(540, 1280, 2.6, t, { cara: "feliz", cima: 0.8, pose: "peito" }), { tr: "luz", som: [[0.1, "coro"]] }),
  K(2, "e Jesus veio ao mundo.", estabulo, (t) => comBebe(540, 1280, 2.8, t, { cara: "riso" }), { z: [1, 1.14, 540, 880], tr: "funde" }),
  K(3, "Agora, ela pedia o Espírito para a Igreja.", deNoite(), (t) => clarao(540, 820, 520, 0.9) + mariaDe(540, 1260, 2.8, t, { cara: "reza", cima: 0.6, pose: "ora" }), { z: [1, 1.14, 540, 800], tr: "funde" }),
  K(4, "E ele veio, como línguas de fogo!", cenaculo, (t) => clarao(540, 700, 760, 0.8) + reunidos(t, { fogo: 0.2, f: () => ({ cara: "riso", cima: 0.6, pose: "ora" }) }), { tr: "luz", som: [[0.1, "vento"], [0.5, "coro"]] }),
  K(4, "Ela rezou no começo da Igreja,", campo("ouro"), (t) => mariaDe(540, 1200, 2.5, t, { cara: "riso", pose: "ora" }) + fila(t, [1, 0], 170, 910, 1290, 2, (i) => ({ cara: "riso", olhar: i ? -0.5 : 0.5, pose: "ora" })), { tr: "funde" }),
  K(4, "e reza por nós até hoje!", ceuLuz("ouro", 620, 1000), (t) => rainhaMae(540, 930, 2, t, { cara: "feliz", cima: -0.3, pose: "ora" }) + nuvens(540, 930, 0.9) + povo(t, [["menina", 170, 2.1], ["homem", 390, 1.7], ["mulher", 690, 1.7], ["menino2", 920, 2.1]], () => ({ cara: "riso", cima: 0.7, pose: "ora" }), 1290), { tr: "luz", som: [[0.1, "coro"]] }),
  K(5, "Está sem força para rezar?", casaDe(1), (t) => P("homem2", 540, 1260, 2.7, t, { cara: "triste", cima: -0.4, pose: "peito" }), { z: [1, 1.12, 540, 820], tr: "desliza" }),
  K(5, "Faça como eles: reze junto com Maria.", casaDe(1), (t) => clarao(540, 880, 520, 0.9) + mariaDe(330, 1250, 2.6, t, { cara: "reza", olhar: 0.4, pose: "ora" }) + P("homem2", 770, 1260, 2.5, t, { cara: "reza", olhar: -0.3, pose: "ora" }), { tr: "funde" }),
  K(6, "Hoje, com a família, uma Ave-Maria,", casaDe(0), (t) => clarao(540, 880, 520, 0.8) + povo(t, [["homem2", 170, 2.1], ["menina", 400, 2.4], ["mulher2", 660, 2.2], ["menino2", 910, 2.4]], () => ({ cara: "reza", pose: "ora" })), { tr: "desliza" }),
  K(6, "e depois digam assim:", casaDe(0), (t) => clarao(540, 480, 420, 0.9) + g(540, 420, 1, espirito(t, 1.1)) + povo(t, [["homem2", 170, 2.1], ["menina", 400, 2.4], ["mulher2", 660, 2.2], ["menino2", 910, 2.4]], () => ({ cara: "riso", cima: 0.8, pose: "ora" })), { tr: "luz", som: [[0.1, "coro"]] }),
  { f: 7, ...fecho((t, d) => ceuLuz("ouro", 460, 900)([540, 820, 1.06], t) + g(540, 520, 1, espirito(t, 1.2)) + mariaDe(540, 1430, 2.6, t, { cara: "feliz", cima: 0.7, pose: "ora" }), "O mês de Maria, dia a dia, no app."), t: "Vinde, Espírito Santo, com Maria nós pedimos!" },
];
