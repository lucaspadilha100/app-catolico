// partes: 38-respiros 38-casa 38-caminho 38-penhor 38-gemeos
const R38 = PARTES["38-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 38.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.4, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 38", (t, d, x) => R38[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("38-casa", 1, 11, { tr: "luz", musica: "caminho" }),
  respiro(3, R38[1].d, { k: 1, som: [[0.3, "vento"]] }),
  ...trecho("38-caminho", 12, 12, { tr: "luz" }),
  respiro(2.6, R38[2].d, { k: 2, som: [[0.3, "passaros"]] }),
  ...trecho("38-caminho", 13, 19, { tr: "luz" }),
  respiro(2.7, R38[3].d, { k: 3, som: [[0.4, "vento"]] }),
  ...trecho("38-penhor", 20, 26, { tr: "luz" }),
  respiro(2.8, R38[4].d, { k: 4, som: [[0.4, "coro"]] }),
  ...trecho("38-gemeos", 27, 30, { tr: "luz" }),
  respiro(3, R38[5].d, { k: 5, tr: "luz", som: [[0.4, "coro"]] }),
  fimDoCapitulo((t, d) => R38[5].d(t + 3, d + 3), "Continua no capítulo 39"),
];
