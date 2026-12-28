// partes: 45-respiros 45-revela 45-missao 45-abraco 45-canaa
const R45 = PARTES["45-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 45.", limpo: 1, musica: "caminho", pausa: 1, som: [[0.3, "coro"], [1.4, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 45", (t, d, x) => R45[0].d(t, d, x)) },
  ...trecho("45-revela", 1, 2, { tr: "luz" }),
  ...trecho("45-revela", 3, 3, { tr: "luz" }).slice(0, 2),
  respiro(3, R45[1].d, { k: 1, tr: "funde", som: [[0.6, "vento"]] }),
  ...trecho("45-revela", 3, 3, { tr: "luz" }).slice(2),
  ...trecho("45-revela", 4, 5, { tr: "funde" }),
  ...trecho("45-missao", 6, 13, { tr: "luz" }),
  ...trecho("45-abraco", 14, 14, { tr: "luz" }),
  respiro(3, R45[2].d, { k: 2, tr: "funde", som: [[0.5, "coro"]] }),
  ...trecho("45-abraco", 15, 20, { tr: "luz" }),
  ...trecho("45-canaa", 21, 24, { tr: "luz" }),
  respiro(2.8, R45[3].d, { k: 3, tr: "luz", som: [[0.3, "passos"], [1.1, "vento"]] }),
  ...trecho("45-canaa", 25, 25, { tr: "luz" }).slice(0, 1),
  respiro(2.6, R45[4].d, { k: 4, tr: "funde", som: [[0.4, "vento"]] }),
  ...trecho("45-canaa", 25, 25, { tr: "luz" }).slice(1),
  ...trecho("45-canaa", 26, 28, { tr: "luz" }),
  respiro(3, R45[5].d, { k: 5, tr: "luz", som: [[0.4, "vento"]] }),
  fimDoCapitulo((t, d) => R45[5].d(t + 3, d + 3), "Continua no capítulo 46"),
];
