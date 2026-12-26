// inclui: pecas-maio-1.js
const TITULO = "Agora e na hora da nossa morte";
const planos = [
  { f: 0, t: "Você já reparou no fim da Ave-Maria?", limpo: 1, som: [[0.2, "coro"]], d: abertura("O fim da", "Ave-Maria", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return casaDe(1)([c[0], c[1] - 160, c[2]], t) + cam(c, clarao(540, 1200, 560, 0.9) + comTerco("mulher2", 540, 1660, 2.9, t, { cima: 0.3 }));
  }, MM) },
  K(1, "Rogar é pedir a Deus por alguém.", ceuLuz("ouro", 480, 900), (t) => lampadaDoPai(540, 220, t, 0.9) + mariaDe(540, 1250, 2.7, t, { cara: "feliz", cima: 0.7, fala: 1, pose: "ora" }), { tr: "luz", som: [[0.1, "coro"]] }),
  K(1, "A gente pede que ela reze conosco.", casaDe(1), (t) => clarao(540, 880, 520, 0.8) + mariaDe(330, 1250, 2.6, t, { cara: "reza", olhar: 0.4, pose: "ora" }) + P("homem", 760, 1260, 2.5, t, { cara: "reza", olhar: -0.3, pose: "ora" }), { tr: "funde" }),
  K(2, "“Pecadores”: é a gente ser sincero.", nave(ROXO), (t) => P("homem", 480, 1260, 2.8, t, { cara: "reza", cima: -0.5, pose: "noPeito" }), { tr: "desliza" }),
  K(2, "Eu erro, e preciso de ajuda!", nave(ROXO), (t) => clarao(480, 860, 520, 0.8) + P("homem", 480, 1260, 2.8, t, { cara: "feliz", cima: 0.6, olhar: 0.4, pose: "peito" }), { z: [1, 1.12, 480, 800], tr: "funde" }),
  K(3, "“Agora” é hoje:", ceuLuz("dia", 700, 900), (t) => g(540, 780, 1.9 * pop(t, 0, 0.45), folhinha("hoje", "maio", "#3e72bd")), { z: [1, 1.14, 540, 780], tr: "luz" }),
  K(3, "a conta, a prova, o filho doente.", casaDe(1), (t) => clarao(540, 860, 480, 0.7) + g(720, 1180, 1.15, cama() + criancaDeitada("menino", t, { cara: "triste" })) + P("mulher2", 280, 1260, 2.5, t, { cara: "triste", olhar: 0.6, cima: -0.4, pose: "maos" }), { tr: "funde", som: [[0.2, "vento"]] }),
  K(3, "Maria está perto, e reza por nós.", casaDe(1), (t) => clarao(440, 820, 520, 0.9) + mariaDe(520, 1200, 2.5, t, { cara: "feliz", olhar: 0.3, cima: -0.3, pose: "ora" }) + g(800, 1240, 0.95, cama() + criancaDeitada("menino", t, { cara: "feliz" })) + P("mulher2", 200, 1280, 2.2, t, { cara: "feliz", olhar: 0.6, cima: 0.3, pose: "ora" }), { tr: "luz", som: [[0.1, "coro"]] }),
  K(4, "“E na hora da nossa morte.”", campo("tarde"), (t) => P("idoso", 540, 1250, 2.7, t, { cara: "feliz", cima: 0.7, pose: "peito" }), { z: [1, 1.16, 540, 820], tr: "funde" }),
  K(4, "Ela esteve junto da cruz do Filho.", (c, t) => colinas(c, t, "tarde"), (t) => multiplica("#7a5a78", 0.3) + clarao(690, 620, 420, 0.8) + g(700, 1180, 1.35, cristoNaCruz(1, t)) + mariaDe(300, 1260, 2.5, t, { cara: "triste", olhar: 0.6, cima: 0.7, pose: "ora" }), { tr: "funde", som: [[0.2, "vento"]] }),
  K(4, "E nós pedimos: ficai também conosco,", casaDe(1), (t) => clarao(330, 820, 520, 0.9) + mariaDe(260, 1230, 2.4, t, { cara: "feliz", olhar: 0.6, cima: -0.4, pose: "maos" }) + g(710, 1220, 1.15, cama() + deitado("idoso", t, { cara: "feliz", manta: "#c98a5a" })), { tr: "desliza" }),
  K(4, "e levai-nos a Jesus, no céu!", ceuLuz("ouro", 660, 1000), (t) => vivo(760, 1230, 2.6, t, { dir: -1, olhar: 0.6, cara: "riso", pose: "maos" }) + mariaDe(230, 1240, 2.2, t, { cara: "riso", olhar: 0.6, pose: "maos" }) + P("idoso", 490, 1270, 2, t, { cara: "riso", olhar: 0.6, cima: 0.4, pose: "ora" }) + nuvens(490, 1290, 1.3), { tr: "luz", som: [[0.1, "coro"]] }),
  K(5, "Hoje, quando você disser “agora”,", casaDe(1), (t) => clarao(740, 780, 480, 0.9) + cantinho(750, 1230, 1.3, t) + P("mulher2", 280, 1270, 2.5, t, { cara: "feliz", olhar: 0.5, fala: 1, pose: "ora" }), { tr: "desliza" }),
  K(5, "pense no que você mais precisa.", casaDe(1), (t) => clarao(480, 860, 480, 0.8) + P("mulher2", 480, 1260, 2.9, t, { cara: "reza", cima: 0.2, pose: "peito" }), { z: [1, 1.16, 480, 820], tr: "funde" }),
  { f: 6, ...fecho((t, d) => ceuLuz("ouro", 700, 900)([540, 820, 1.06], t) + mariaDe(540, 1430, 3, t, { cara: "feliz", pose: "ora" }), "O terço, passo a passo, no app."), t: "Mãe de Deus, rogai por nós, hoje e sempre!" },
];
