// partes: 34-respiros 34-ida 34-pedido 34-resposta 34-noite
const R34 = PARTES["34-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 34.", limpo: 1, musica: "noite", pausa: 1, som: [[0.6, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 34", (t, d, x) => R34[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("34-ida", 1, 2, { tr: "luz" }),
  respiro(2.6, R34[1].d, { k: 1, som: [[0.3, "vento"]] }),
  ...trecho("34-ida", 3, 6, { tr: "luz" }),
  ...trecho("34-pedido", 7, 12, { tr: "luz" }),
  respiro(2.8, R34[2].d, { k: 2, som: [[0.4, "vento"]] }),
  ...trecho("34-resposta", 13, 24, { tr: "luz" }),
  respiro(2.6, R34[3].d, { k: 3, som: [[0.3, "vento"]] }),
  ...trecho("34-noite", 25, 26, { tr: "luz" }),
  respiro(2.8, R34[4].d, { k: 4, som: [[0.4, "vento"]] }),
  ...trecho("34-noite", 27, 31, { tr: "luz" }),
  fimDoCapitulo((t, d) => R34[5].d(t + 3, d + 3), "Continua no capítulo 35"),
];
