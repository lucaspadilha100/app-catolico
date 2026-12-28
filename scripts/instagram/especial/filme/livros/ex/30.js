// partes: 30-respiros 30-incenso 30-resgate 30-bacia 30-oleo 30-perfume
const RE30 = PARTES["30-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 30.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "vento"], [1.0, "coro"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 30", (t, d, x) => RE30[0].d(t, d, x)) },
  ...trecho("30-incenso", 1, 5),
  respiro(3.2, RE30[1].d, { k: 1, tr: "funde", som: [[1.1, "risada"]] }),
  ...trecho("30-incenso", 6, 8),
  respiro(3.2, RE30[2].d, { k: 2, tr: "funde", som: [[0.4, "vento"]] }),
  ...trecho("30-incenso", 9, 10),
  ...trecho("30-resgate", 11, 16),
  respiro(3.4, RE30[3].d, { k: 3, tr: "funde", som: [[0.5, "risada"]] }),
  ...trecho("30-bacia", 17, 21),
  respiro(3.2, RE30[4].d, { k: 4, tr: "desliza", som: [[0.3, "agua"], [1.4, "risada"]] }),
  ...trecho("30-oleo", 22, 33),
  respiro(3.2, RE30[6].d, { k: 6, tr: "funde", som: [[0.4, "vento"]] }),
  ...trecho("30-perfume", 34, 35),
  respiro(3.2, RE30[5].d, { k: 5, tr: "desliza", som: [[1.1, "sombra"], [1.9, "risada"]] }),
  ...trecho("30-perfume", 36, 38),
  fimDoCapitulo((t, d) => RE30[7].d(t, d), "Continua no capítulo 31"),
];
