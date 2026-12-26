// inclui: pecas-maio-1.js
const TITULO = "Entendendo a Salve-Rainha";
const planos = [
  { f: 0, t: "Você entende a Salve-Rainha?", limpo: 1, som: [[0.2, "coro"]], d: abertura("Entendendo", "a Salve-Rainha", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return ceuLuz("ouro", 1000, 900)([c[0], c[1] - 160, c[2]], t) + cam(c, rainhaMae(540, 1680, 2.35, t, { cara: "feliz", pose: "maos" }) + P("menina2", 170, 1690, 2.2, t, { cara: "surpresa", olhar: 0.6, cima: 0.6, pose: "peito" }) + P("menino", 910, 1690, 2.2, t, { dir: -1, cara: "riso", olhar: 0.6, cima: 0.6, pose: "ora" }));
  }, MM) },
  K(1, "“Salve” é uma saudação de alegria!", campo("dia"), (t) => povo(t, [["homem2", 220, 2.2], ["menina", 540, 2.6], ["mulher", 860, 2.2]], () => ({ cara: "riso", cima: 0.6, pose: "acena" })), { tr: "desliza", som: [[0.2, "passaros"]] }),
  K(1, "“Mãe de misericórdia”:", ceuLuz("ouro", 760, 900), (t) => comBebe(540, 1270, 2.9, t, { cara: "feliz" }), { z: [1, 1.14, 540, 860], tr: "luz", som: [[0.1, "coro"]] }),
  K(1, "ela acolhe quem pecou e quer voltar.", campo("ouro"), (t) => clarao(400, 860, 480, 0.8) + mariaDe(330, 1250, 2.6, t, { cara: "feliz", olhar: 0.6, cima: -0.2, pose: "maos" }) + P("homem", 780, 1270, 2.4, t, { dir: -1, cara: "feliz", olhar: 0.5, cima: 0.3, pose: "peito" }), { tr: "funde" }),
  K(2, "“Degredados” são os longe de casa.", (c, t) => colinas(c, t, "tarde"), (t) => P("estevao", 500, 1260, 2.5, t, { cara: "triste", olhar: 0.4, cima: 0.4, anda: "anda", pose: "leva", mao: "" }), { tr: "desliza", som: [[0.2, "vento"]] }),
  K(2, "A nossa casa de verdade é o céu.", (c, t) => ceuLuz("ouro", 520, 1000)(c, t), (t) => clarao(540, 560, 560, 1) + vivo(540, 960, 2, t, { pose: "abre" }) + nuvens(540, 960, 0.9) + povo(t, [["estevao", 190, 1.8], ["menina", 900, 2.1]], () => ({ cara: "riso", olhar: 0.4, cima: 0.8, pose: "ergue" }), 1290), { tr: "luz", som: [[0.1, "coro"]] }),
  K(3, "“Vale de lágrimas” é a vida que dói,", campo("tarde"), (t) => multiplica("#5a5a86", 0.3) + nuvem(300 + t * 10, 420, 2.2, 1, "#8a8398") + P("mulher2", 540, 1260, 2.7, t, { cara: "triste", cima: -0.4, pose: "peito" }), { tr: "funde", som: [[0.2, "vento"]] }),
  K(3, "mas a gente não chora sozinho.", campo("ouro"), (t) => clarao(500, 860, 520, 0.9) + mariaDe(320, 1250, 2.6, t, { cara: "feliz", olhar: 0.6, pose: "maos" }) + P("mulher2", 760, 1260, 2.5, t, { dir: -1, cara: "feliz", olhar: 0.5, cima: 0.2, pose: "ora" }), { tr: "luz" }),
  K(4, "“Advogada nossa”: ela pede por nós", ceuLuz("ouro", 700, 900), (t) => vivo(760, 1240, 2.6, t, { dir: -1, cara: "feliz", olhar: 0.6, pose: "maos" }) + mariaDe(300, 1250, 2.4, t, { cara: "feliz", olhar: 0.6, cima: 0.3, fala: 1, pose: "ora" }), { tr: "desliza", som: [[0.1, "coro"]] }),
  K(4, "ao Filho, o nosso único Salvador.", ceuLuz("ouro", 700, 900), (t) => vivo(540, 1245, 2.8, t, { pose: "abre" }), { z: [1, 1.14, 540, 800], tr: "funde" }),
  K(5, "E, no fim, a gente pede a ela:", casaDe(1), (t) => clarao(540, 880, 480, 0.8) + comTerco("mulher2", 540, 1260, 2.8, t, { cima: 0.5 }), { tr: "desliza" }),
  K(5, "“mostrai-nos Jesus”!", ceuLuz("ouro", 760, 900), (t) => raios(540, 900, 900, t, 26, 0.5) + comBebe(540, 1270, 2.9, t, { cara: "riso" }) + faiscas(540, 760, t, 0.2, 22, 460), { z: [1, 1.18, 540, 900], tr: "luz", som: [[0.1, "coro"]] }),
  K(6, "Reze hoje, antes de dormir,", casaDe(1), (t) => clarao(740, 780, 480, 0.9) + cantinho(750, 1230, 1.3, t) + P("menino2", 280, 1300, 2.8, t, { cara: "reza", olhar: 0.5, pose: "ora" }), { tr: "funde" }),
  K(6, "bem devagar, pensando em cada frase.", casaDe(1), (t) => clarao(540, 880, 520, 0.8) + P("mulher2", 330, 1250, 2.5, t, { cara: "reza", olhar: 0.4, fala: 1, pose: "ora" }) + P("menino2", 760, 1290, 2.7, t, { dir: -1, cara: "reza", olhar: 0.4, fala: 1, pose: "ora" }), { tr: "funde" }),
  { f: 7, ...fecho((t, d) => ceuLuz("ouro", 700, 900)([540, 820, 1.06], t) + rainhaMae(540, 1430, 2.9, t, { cara: "feliz", pose: "ora" }), "A Salve-Rainha está no app."), t: "Ó clemente, ó piedosa, ó doce sempre Virgem Maria!" },
];
