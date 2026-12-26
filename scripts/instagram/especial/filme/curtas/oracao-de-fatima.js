// inclui: pecas-maio-1.js
const TITULO = "Ó meu Jesus";
const longe = (t, o = {}) => P("estevao", 540, 1250, 2.5, t, { cara: "triste", cima: -0.4, pose: "peito", ...o });
const planos = [
  { f: 0, t: "Quem ensinou esta oração do terço?", limpo: 1, som: [[0.2, "coro"]], d: abertura("“Ó meu Jesus”,", "de onde veio?", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return casaDe(1)([c[0], c[1] - 160, c[2]], t) + cam(c, clarao(540, 1200, 560, 0.9) + comTerco("idosa", 330, 1640, 2.6, t, { olhar: 0.4, cara: "feliz" }) + P("menino2", 790, 1670, 2.7, t, { dir: -1, cara: "surpresa", olhar: 0.6, cima: 0.3, pose: "peito" }));
  }, MM) },
  K(1, "Foi Nossa Senhora, em Fátima!", campo("dia"), (t) => clarao(540, 700, 520, 1) + mariaDe(540, 960, 1.9, t, { cara: "feliz", cima: -0.3, pose: "ora" }) + nuvens(540, 960, 0.8) + deJoelhos(t, [200, 540, 880], 2, (i) => ({ cima: 0.7, olhar: [0.4, 0, -0.4][i], pose: "ora" })), { tr: "luz", som: [[0.1, "coro"]] }),
  K(1, "Ela a ensinou a três crianças.", campo("ouro"), (t) => pastorinhos(t, [220, 540, 860], 2.5, () => ({ cara: "feliz", cima: 0.3, pose: "ora" })), { tr: "funde", som: [[0.2, "passaros"]] }),
  K(2, "É curta, e tem quatro pedidos.", casaDe(1), (t) => clarao(540, 820, 520, 0.8) + g(540, 830, 3.4 * pop(t, 0, 0.45), terco(1, S(t * 1.6) * 6)), { z: [1, 1.14, 540, 830], tr: "desliza" }),
  K(2, "“Perdoai-nos”: a gente pede perdão.", nave(ROXO), (t) => naParede(780, 560, 1.1, t) + ajoelhado("homem", 420, 1290, 2.7, t, { cara: "reza", olhar: 0.5, cima: 0.4 }), { tr: "funde" }),
  K(3, "“Livrai-nos do fogo do inferno.”", campo("tarde"), (t) => multiplica("#4a4a78", 0.5) + longe(t), { z: [1, 1.14, 540, 850], tr: "funde", som: [[0.2, "vento"]] }),
  K(3, "É ficar longe de Deus para sempre,", campo("tarde"), (t) => multiplica("#4a4a78", 0.5) + clarao(930, 420, 300, 0.9) + P("estevao", 330, 1250, 2.3, t, { dir: -1, cara: "triste", olhar: 0.5, cima: -0.5, pose: "peito" }), { tr: "funde" }),
  K(3, "por escolha da própria pessoa.", campo("tarde"), (t) => multiplica("#4a4a78", 0.45) + clarao(850, 700, 460, 0.95) + P("jesus", 820, 1230, 2.4, t, { dir: -1, cara: "triste", olhar: 0.6, pose: "maos" }) + P("estevao", 250, 1260, 2.2, t, { dir: -1, cara: "triste", olhar: 0.5, cima: -0.4 }), { tr: "desliza" }),
  K(3, "Mas Deus quer que todos se salvem!", ceuLuz("ouro", 620, 900), (t) => P("jesus", 780, 1240, 2.6, t, { dir: -1, cara: "riso", olhar: 0.6, pose: "maos" }) + P("estevao", 330, 1260, 2.4, t, { cara: "feliz", olhar: 0.6, cima: 0.3, pose: "peito" }) + faiscas(560, 700, t, 0.2, 18, 420), { tr: "luz", som: [[0.1, "coro"]] }),
  K(4, "“Levai as almas todas para o céu”:", ceuLuz("ouro", 460, 1000), (t) => lampadaDoPai(540, 220, t, 0.9) + povo(t, [["mulher", 160, 2], ["menino2", 400, 2.2], ["idoso", 670, 1.9], ["menina", 910, 2.2]], () => ({ cara: "riso", cima: 0.8, pose: "ergue" })), { tr: "luz", som: [[0.1, "coro"]] }),
  K(4, "a gente reza por todo mundo.", campo("dia"), (t) => clarao(540, 900, 560, 0.8) + comTerco("mulher2", 540, 1260, 2.8, t, { cima: 0.4 }), { tr: "funde" }),
  K(5, "E “as que mais precisarem”?", campo("tarde"), (t) => P("menina", 540, 1290, 2.9, t, { cara: "surpresa", cima: 0.4, olhar: S(t * 2.4) * 0.5, pose: "peito" }), { tr: "desliza" }),
  K(5, "Quem está longe, quem ninguém lembra.", casario("noite"), (t) => clarao(540, 880, 440, 0.7) + P("idoso", 540, 1260, 2.6, t, { cara: "triste", cima: 0.3, pose: "peito" }), { z: [1, 1.14, 540, 820], tr: "funde", som: [[0.2, "vento"]] }),
  K(6, "Hoje, pense no nome de uma pessoa", casaDe(1), (t) => clarao(480, 860, 480, 0.8) + P("mulher2", 420, 1260, 2.7, t, { cara: "feliz", olhar: 0.5, cima: 0.5, pose: "peito" }) + g(800, 560, pop(t, 0.3, 0.4) * 1.3, balao(0, 0, 1, g(0, 60, 0.62, P("estevao", 0, 0, 1.1, t, { cara: "feliz", pose: "peito" })))), { tr: "desliza" }),
  K(6, "e reze esta oração por ela.", casaDe(1), (t) => clarao(740, 780, 480, 0.9) + cantinho(750, 1230, 1.3, t) + comTerco("mulher2", 280, 1270, 2.5, t, { cara: "reza", olhar: 0.5 }), { tr: "funde" }),
  { f: 7, ...fecho((t, d) => ceuLuz("ouro", 700, 900)([540, 820, 1.06], t) + mariaDe(540, 1430, 3, t, { cara: "feliz", pose: "ora" }), "O terço, passo a passo, no app."), t: "Jesus, levai-nos todos para o céu!" },
];
