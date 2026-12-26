// inclui: pecas-maio-1.js
const TITULO = "Eis aí a tua mãe";
const monteDaCruz = (c, t) => colinas(c, t, "tarde");
const cena = (t, m = {}, j = {}, x = 540) => multiplica("#7a5a78", 0.25) + clarao(x, 520, 520, 0.85) + g(x, 1170, 1.45, cristoNaCruz(1, t)) + mariaDe(200, 1270, 2.2, t, { cara: "triste", olhar: 0.6, cima: 0.7, pose: "ora", ...m }) + apostolo(3, 880, 1270, 2.2, t, { dir: -1, cara: "triste", olhar: 0.6, cima: 0.7, pose: "peito", ...j });
const planos = [
  { f: 0, t: "Jesus deu a mãe dele a você!", limpo: 1, som: [[0.2, "coro"]], d: abertura("Jesus deu", "a mãe dele a você", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return ceuLuz("ouro", 1000, 900)([c[0], c[1] - 160, c[2]], t) + cam(c, mariaDe(540, 1640, 2.7, t, { cara: "riso", pose: "maos" }) + P("menino2", 180, 1680, 2.3, t, { cara: "riso", olhar: 0.6, cima: 0.5, pose: "peito" }) + P("menina", 900, 1680, 2.3, t, { dir: -1, cara: "riso", olhar: 0.6, cima: 0.5, pose: "peito" }));
  }, MM) },
  K(1, "Foi na cruz, pouco antes de morrer.", monteDaCruz, (t) => multiplica("#7a5a78", 0.3) + clarao(540, 560, 520, 0.85) + g(540, 1190, 1.6, cristoNaCruz(1, t)), { z: [1, 1.14, 540, 700], tr: "funde", som: [[0.2, "vento"]] }),
  K(1, "Ali, de pé, estava Maria,", monteDaCruz, (t) => multiplica("#7a5a78", 0.25) + clarao(480, 860, 460, 0.6) + mariaDe(480, 1260, 2.8, t, { cara: "triste", olhar: 0.5, cima: 0.8, pose: "ora" }), { tr: "desliza" }),
  K(1, "e o discípulo que ele amava.", monteDaCruz, (t) => cena(t), { tr: "funde" }),
  K(2, "Jesus disse a ela:", monteDaCruz, (t) => cena(t, { cima: 0.8 }), { z: [1, 1.1, 540, 800], tr: "funde" }),
  K(2, "“Mulher, eis aí o teu filho.”", monteDaCruz, (t) => multiplica("#7a5a78", 0.2) + clarao(540, 860, 520, 0.8) + mariaDe(320, 1260, 2.6, t, { cara: "feliz", olhar: 0.6, pose: "maos" }) + apostolo(3, 780, 1260, 2.5, t, { dir: -1, cara: "triste", olhar: 0.5, pose: "peito" }), { tr: "luz", som: [[0.1, "coro"]] }),
  K(2, "E a ele: “Eis aí a tua mãe.”", monteDaCruz, (t) => multiplica("#7a5a78", 0.2) + clarao(540, 860, 520, 0.8) + mariaDe(320, 1260, 2.6, t, { cara: "feliz", olhar: 0.6, pose: "maos" }) + apostolo(3, 780, 1260, 2.5, t, { dir: -1, cara: "feliz", olhar: 0.6, pose: "ora" }), { z: [1.02, 1.18, 600, 820], tr: "funde" }),
  K(3, "E ele “a recebeu em sua casa”.", casario("ouro"), (t) => clarao(540, 900, 520, 0.7) + apostolo(3, 760, 1260, 2.4, t, { dir: -1, cara: "feliz", olhar: 0.6, pose: "maos" }) + mariaDe(320, 1260, 2.5, t, { cara: "feliz", olhar: 0.5, anda: "anda", pose: "peito" }), { tr: "desliza", som: [[0.2, "passos"]] }),
  K(4, "Naquele discípulo, estava você também!", ceuLuz("ouro", 700, 900), (t) => clarao(540, 900, 520, 0.8) + povo(t, [["mulher2", 190, 2.1], ["menino", 430, 2.3], ["homem", 670, 2.1], ["menina2", 910, 2.3]], () => ({ cara: "riso", cima: 0.4, pose: "peito" })), { tr: "luz", som: [[0.1, "coro"]] }),
  K(4, "Maria é a mãe de todos nós.", campo("dia"), (t) => mariaDe(540, 1200, 2.6, t, { cara: "riso", pose: "abre" }) + povo(t, [["menino2", 170, 2.2], ["menina", 385, 2.2], ["menino", 700, 2.2], ["menina2", 915, 2.2]], () => ({ cara: "riso", pose: "alegria" }), 1300), { tr: "funde" }),
  K(5, "Você se sente sozinho?", casaDe(1), (t) => P("homem2", 540, 1260, 2.7, t, { cara: "triste", cima: -0.4, pose: "peito" }), { z: [1, 1.14, 540, 820], tr: "funde", som: [[0.2, "vento"]] }),
  K(5, "Você tem mãe no céu, que reza por você.", ceuLuz("ouro", 560, 1000), (t) => rainhaMae(540, 930, 2, t, { cara: "feliz", cima: -0.4, pose: "ora" }) + nuvens(540, 930, 0.9) + P("homem2", 540, 1330, 1.5, t, { cara: "feliz", cima: 0.8, pose: "ora" }), { tr: "luz", som: [[0.1, "coro"]] }),
  K(6, "Hoje, receba Maria em sua casa:", casaDe(0), (t) => clarao(700, 780, 480, 0.9) + g(740, 1230, 1.3, cantinho(0, 0, 1, t, { flor: 0, vela: 0 })) + P("homem2", 270, 1260, 2.4, t, { cara: "riso", olhar: 0.6, pose: "maos", mao: g(-44, 56, 0.72, vezes(3, (i) => g((i - 1) * 26, 0, 1, flor(t, i, ["#e8637a", "#fff", "#f6c95c"][i]), (i - 1) * 14))) }), { tr: "desliza" }),
  K(6, "ponha a imagem dela num lugar bonito", casaDe(0), (t) => clarao(540, 760, 520, 0.9) + cantinho(540, 1230, 1.6, t), { z: [1, 1.16, 540, 850], tr: "funde" }),
  K(6, "e diga: Mãe, a casa é sua!", casaDe(0), (t) => clarao(740, 780, 480, 0.9) + cantinho(750, 1230, 1.3, t) + P("homem2", 270, 1260, 2.5, t, { cara: "riso", olhar: 0.6, cima: 0.3, fala: 1, pose: "peito" }), { tr: "desliza" }),
  { f: 7, ...fecho((t, d) => ceuLuz("ouro", 700, 900)([540, 820, 1.06], t) + mariaDe(540, 1430, 3, t, { cara: "feliz", pose: "abre" }), "O mês de Maria, dia a dia, no app."), t: "Maria, nossa Mãe, ficai na nossa casa!" },
];
