// partes: 23-respiros 23-luto 23-pedido 23-efron 23-campo
const R23 = PARTES["23-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 23.", limpo: 1, musica: "sereno", pausa: 1, som: [[0.3, "coro"], [1.4, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 23", (t, d, x) => R23[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("23-luto", 1, 2, { tr: "luz" }),
  respiro(3, R23[1].d, { k: 1, som: [[0.4, "vento"]] }),
  ...trecho("23-luto", 3, 3, { tr: "luz" }),
  ...trecho("23-pedido", 4, 6, { tr: "luz" }),
  respiro(2.6, R23[2].d, { k: 2, som: [[0.4, "vento"]] }),
  ...trecho("23-pedido", 7, 9, { tr: "luz" }),
  ...trecho("23-efron", 10, 12, { tr: "luz" }),
  respiro(2.4, R23[3].d, { k: 3, som: [[0.5, "passaros"]] }),
  ...trecho("23-efron", 13, 16, { tr: "luz" }),
  ...trecho("23-campo", 17, 20, { tr: "luz" }),
  respiro(3, R23[4].d, { k: 4, musica: "gloria", som: [[0.3, "coro"]] }),
  fimDoCapitulo((t, d) => R23[4].d(t + 3, d + 3), "Continua no capítulo 24"),
];
