// partes: 39-respiros 39-casa 39-porta 39-queixa 39-prisao
const R39 = PARTES["39-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 39.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.4, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 39", (t, d, x) => R39[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("39-casa", 1, 2, { tr: "luz", musica: "caminho" }),
  respiro(2.8, R39[1].d, { k: 1, som: [[0.3, "agua"], [1.2, "passaros"]] }),
  ...trecho("39-casa", 3, 6, { tr: "luz" }),
  respiro(2.6, R39[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...trecho("39-porta", 7, 10, { tr: "luz", musica: "tenso" }),
  respiro(2.8, R39[3].d, { k: 3, som: [[0.4, "vento"]] }),
  ...trecho("39-porta", 11, 12, { tr: "luz" }),
  respiro(2.8, R39[4].d, { k: 4, som: [[0.4, "coro"]] }),
  ...trecho("39-queixa", 13, 20, { tr: "luz", musica: "tenso" }),
  respiro(3, R39[5].d, { k: 5, som: [[0.4, "vento"]] }),
  ...trecho("39-prisao", 21, 23, { tr: "luz", musica: "gloria" }),
  respiro(3, R39[6].d, { k: 6, tr: "luz", som: [[0.4, "coro"]] }),
  fimDoCapitulo((t, d) => R39[6].d(t + 3, d + 3), "Continua no capítulo 40"),
];
