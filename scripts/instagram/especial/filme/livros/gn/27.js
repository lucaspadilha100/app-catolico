// partes: 27-respiros 27-pedido 27-plano 27-engano 27-esau 27-rancor
const R27 = PARTES["27-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 27.", limpo: 1, musica: "sereno", pausa: 1, som: [[0.3, "coro"], [1.4, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 27", (t, d, x) => R27[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("27-pedido", 1, 4, { tr: "luz" }),
  respiro(2.8, R27[1].d, { k: 1, som: [[0.4, "vento"]] }),
  ...trecho("27-plano", 5, 17, { tr: "luz" }),
  respiro(2.8, R27[2].d, { k: 2, som: [[0.4, "vento"]] }),
  ...trecho("27-engano", 18, 29, { tr: "luz" }),
  respiro(2.8, R27[3].d, { k: 3, som: [[0.4, "passaros"]] }),
  ...trecho("27-esau", 30, 40, { tr: "luz" }),
  respiro(3, R27[4].d, { k: 4, som: [[0.4, "vento"]] }),
  ...trecho("27-rancor", 41, 46, { tr: "luz" }),
  fimDoCapitulo((t, d) => R27[5].d(t + 3, d + 3), "Continua no capítulo 28"),
];
