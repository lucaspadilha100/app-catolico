// partes: 12-respiros 12-chamado 12-canaa 12-egito 12-farao
const R12 = PARTES["12-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 12.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.4, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 12", (t, d, x) => R12[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("12-chamado", 1, 3, { tr: "luz" }),
  ...trecho("12-chamado", 4, 5, { tr: "luz" }),
  respiro(2.8, R12[1].d, { k: 1, som: [[0.2, "vento"], [0.8, "passos"]] }),
  ...trecho("12-canaa", 6, 6, { tr: "luz" }),
  respiro(2.7, R12[2].d, { k: 2, som: [[0.3, "passaros"], [1.1, "risada"]] }),
  ...trecho("12-canaa", 7, 9, { tr: "luz" }),
  ...trecho("12-egito", 10, 10, { tr: "luz" }),
  respiro(2.7, R12[3].d, { k: 3, som: [[0.3, "agua"], [1.2, "passaros"]] }),
  ...trecho("12-egito", 11, 15, { tr: "luz" }),
  respiro(2.8, R12[4].d, { k: 4, som: [[0.3, "vento"]] }),
  ...trecho("12-egito", 16, 16, { tr: "luz" }),
  ...trecho("12-farao", 17, 20, { tr: "luz" }),
  respiro(2.8, R12[5].d, { k: 5, som: [[0.3, "passos"], [1, "coro"]] }),
  fimDoCapitulo((t, d) => R12[5].d(t + 2.8, d + 2.8), "Continua no capítulo 13"),
];
