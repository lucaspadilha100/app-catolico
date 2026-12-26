// inclui: pecas-maio-1.js
const TITULO = "Cheia de graça";
const avoDela = (x, y, s, t, o = {}) => P("mulher", x, y, s, t, { k: 1.5, cara: "feliz", ...o, roupa: { tunica: "#d9b98a", manto: "#8a6a4a", veu: "#e9dcc0", faixa: "#6b4a2e", aureola: 1, cabelo: "#8a7a6a" } });
const planos = [
  { f: 0, t: "O anjo chamou Maria por outro nome!", limpo: 1, som: [[0.2, "coro"]], d: abertura("O outro nome", "de Maria", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return casaDe(0)([c[0], c[1] - 160, c[2]], t) + cam(c, gabriel(290, 1560, 2.5, t, { olhar: 0.5, pose: "estende", fala: 1 }) + mariaDe(790, 1620, 2.6, t, { dir: -1, cara: "surpresa", olhar: 0.6, cima: 0.2, pose: "peito" }));
  }, MM) },
  K(1, "Ele disse: “cheia de graça”!", casaDe(0), (t) => clarao(540, 840, 620, 0.9) + raios(540, 760, 700, t, 22, 0.45) + mariaDe(540, 1270, 2.9, t, { cara: "surpresa", cima: 0.5, olhar: -0.4, pose: "peito" }), { z: [1, 1.14, 540, 800], tr: "luz", som: [[0.1, "coro"]] }),
  K(2, "Graça é a vida de Deus em nós.", ceuLuz("ouro", 700, 900), (t) => povo(t, [["menino", 200, 2.6], ["mulher", 540, 2.4], ["homem2", 880, 2.2]], () => ({ cara: "feliz", cima: 0.4, pose: "peito" })) + [200, 540, 880].map((x, i) => pontoDeLuz(x, [1010, 960, 970][i], 14, t + i)).join(""), { tr: "funde" }),
  K(2, "E em Maria não faltava nada!", ceuLuz("ouro", 760, 1000), (t) => raios(540, 900, 800, t, 26, 0.6) + mariaDe(540, 1270, 2.9, t, { cara: "riso", cima: 0.3, pose: "abre" }) + faiscas(540, 800, t, 0.2, 22, 460), { tr: "luz", som: [[0.1, "coro"]] }),
  K(3, "Todos nascemos com o pecado original.", (c, t) => colinas(c, t, "tarde"), (t) => multiplica("#6a5a86", 0.4) + [220, 540, 870].map((x, i) => vulto(x, [820, 780, 810][i], 1.7, t + i, 0.5)).join("") + povo(t, [["homem", 220, 2.2], ["mulher2", 540, 2.3], ["idoso", 870, 2.2]], () => ({ cara: "triste", cima: -0.4, pose: "peito" })), { tr: "funde", som: [[0.2, "sombra"]] }),
  K(3, "Maria, não. Deus a guardou", ceuLuz("dia", 760, 900), (t) => clarao(540, 900, 560, 0.9) + `<circle cx="540" cy="940" r="${n1(420 * pop(t, 0.1, 0.6))}" fill="#fff3c9" opacity=".35"/><circle cx="540" cy="940" r="${n1(420 * pop(t, 0.1, 0.6))}" fill="none" stroke="${OURO}" stroke-width="10"/>` + mariaDe(540, 1240, 2.4, t, { cara: "feliz", pose: "ora" }), { tr: "luz", som: [[0.1, "coro"]] }),
  K(3, "desde o primeiro instante da vida dela.", casaDe(0), (t) => avoDela(540, 1280, 2.9, t, { cima: -0.4, pose: "joelhos" }) + pontoDeLuz(540, 1010, 26, t) + raios(540, 1010, 230, t, 20, 0.45), { z: [1, 1.16, 540, 900], tr: "funde" }),
  K(4, "É isso a Imaculada Conceição.", ceuLuz("ouro", 700, 1000), (t) => nuvens(540, 1200, 1.1) + rainhaMae(540, 1230, 2.8, t, { cara: "feliz", cima: 0.4, pose: "ora" }), { z: [1, 1.12, 540, 780], tr: "luz", som: [[0.1, "coro"]] }),
  K(5, "Não foi mérito dela, foi presente!", campo("dia"), (t) => lampadaDoPai(540, 200, t, 0.8) + mariaDe(540, 1260, 2.8, t, { cara: "riso", cima: 0.6, pose: "maos" }) + g(540, lerp(420, 900, ease(t / 1.6)), 0.6, estrelinha(0, 0, 4, t * 30)), { tr: "desliza" }),
  K(5, "Jesus a salvou, e de um jeito mais belo:", (c, t) => colinas(c, t, "ouro"), (t) => clarao(720, 660, 500, 0.9) + raios(738, 560, 620, t, 20, 0.4) + g(730, 1190, 1.4, cristoNaCruz(1, t)) + mariaDe(290, 1260, 2.4, t, { cara: "feliz", olhar: 0.6, cima: 0.7, pose: "ora" }), { tr: "funde", som: [[0.2, "coro"]] }),
  K(5, "guardando do mal a sua mãe.", ceuLuz("ouro", 760, 900), (t) => comBebe(540, 1270, 2.9, t, { cara: "riso" }), { z: [1, 1.14, 540, 860], tr: "luz" }),
  K(6, "A nós, a graça chega no Batismo.", nave(ALVO), (t) => batiza(t), { tr: "desliza", som: [[0.4, "agua"]] }),
  K(6, "Se o pecado a tirou, a Confissão devolve.", nave(ROXO, { semAltar: 0 }), (t) => confessor(320, 1240, 2.4, t, { cara: "feliz", olhar: 0.6, cima: -0.2, pose: "estende" }) + ajoelhado("homem2", 780, 1290, 2.3, t, { dir: -1, cara: "feliz", olhar: 0.5, cima: 0.4, pose: "ora" }), { tr: "funde" }),
  K(7, "Peça a Maria para viver na graça.", casaDe(1), (t) => clarao(720, 780, 480, 0.8) + cantinho(740, 1230, 1.3, t) + P("menina", 270, 1300, 2.9, t, { cara: "reza", olhar: 0.4, pose: "ora" }), { tr: "funde" }),
  { f: 8, ...fecho((t, d) => ceuLuz("ouro", 700, 900)([540, 820, 1.06], t) + rainhaMae(540, 1430, 3, t, { cara: "feliz", pose: "ora" }), "O mês de Maria, dia a dia, no app."), t: "Ó Maria, concebida sem pecado, rogai por nós!" },
];
