// partes: 44-respiros 44-taca 44-estrada 44-juda 44-oferta
const R44 = PARTES["44-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 44.", limpo: 1, musica: "caminho", pausa: 1, som: [[0.3, "coro"], [1.4, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 44", (t, d, x) => R44[0].d(t, d, x)) },
  ...trecho("44-taca", 1, 2, { tr: "luz" }),
  respiro(2.6, R44[1].d, { k: 1, tr: "funde", som: [[0.5, "vento"]] }),
  ...trecho("44-taca", 3, 6, { tr: "luz" }),
  ...trecho("44-estrada", 7, 12, { tr: "luz" }),
  respiro(2.6, R44[2].d, { k: 2, tr: "funde", som: [[0.4, "vento"]] }),
  ...trecho("44-estrada", 13, 13, { tr: "luz" }),
  respiro(2.8, R44[3].d, { k: 3, tr: "funde", som: [[0.3, "passos"], [1, "vento"]] }),
  ...trecho("44-estrada", 14, 17, { tr: "luz" }),
  ...trecho("44-juda", 18, 26, { tr: "luz" }),
  ...trecho("44-oferta", 27, 31, { tr: "luz" }),
  respiro(3, R44[4].d, { k: 4, tr: "funde", som: [[0.9, "vento"]] }),
  ...trecho("44-oferta", 32, 34, { tr: "luz" }),
  respiro(3, R44[5].d, { k: 5, tr: "luz", som: [[0.5, "vento"]] }),
  respiro(2.6, R44[6].d, { k: 6, tr: "luz", som: [[0.4, "vento"]] }),
  fimDoCapitulo((t, d) => R44[6].d(t + 2.6, d + 2.6), "Continua no capítulo 45"),
];
