// partes: 16-respiros 16-tendas 16-fonte 16-poco
const R16 = PARTES["16-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 16.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.4, "agua"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 16", (t, d, x) => R16[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("16-tendas", 1, 3, { tr: "luz" }),
  respiro(2.6, R16[1].d, { k: 1, som: [[0.3, "vento"]] }),
  ...trecho("16-tendas", 4, 6, { tr: "luz" }),
  respiro(3, R16[2].d, { k: 2, musica: "noite", som: [[0.3, "passos"], [1.2, "vento"]] }),
  ...trecho("16-fonte", 7, 8, { tr: "luz" }),
  respiro(2.6, R16[3].d, { k: 3, som: [[0.2, "agua"], [1, "passaros"]] }),
  ...trecho("16-fonte", 9, 12, { tr: "luz" }),
  respiro(2.7, R16[4].d, { k: 4, som: [[0.3, "vento"]] }),
  ...trecho("16-poco", 13, 14, { tr: "luz" }),
  respiro(2.9, R16[5].d, { k: 5, musica: "caminho", som: [[0.2, "passos"], [1, "passaros"]] }),
  ...trecho("16-poco", 15, 16, { tr: "luz" }),
  respiro(2.9, R16[6].d, { k: 6, musica: "gloria", som: [[0.3, "coro"]] }),
  fimDoCapitulo((t, d) => R16[6].d(t + 2.9, d + 2.9), "Continua no capítulo 17"),
];
