// partes: 28-respiros 28-chamado 28-efode 28-peitoral 28-tunica 28-lamina
const RE28 = PARTES["28-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 28.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "vento"], [1.0, "coro"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 28", (t, d, x) => RE28[0].d(t, d, x)) },
  ...trecho("28-chamado", 1, 5),
  respiro(3.4, RE28[1].d, { k: 1, tr: "funde", som: [[0.3, "agua"], [1.4, "risada"]] }),
  ...trecho("28-efode", 6, 8),
  respiro(3.4, RE28[2].d, { k: 2, tr: "desliza", som: [[0.2, "passos"], [1.6, "risada"]] }),
  ...trecho("28-efode", 9, 14),
  respiro(3.4, RE28[3].d, { k: 3, tr: "funde", som: [[0.3, "vento"]] }),
  ...trecho("28-peitoral", 15, 21),
  respiro(3.4, RE28[4].d, { k: 4, tr: "desliza", som: [[0.4, "passaros"]] }),
  ...trecho("28-peitoral", 22, 28),
  respiro(3.4, RE28[5].d, { k: 5, tr: "funde", som: [[0.4, "vento"], [1.4, "passaros"]] }),
  ...trecho("28-peitoral", 29, 30),
  ...trecho("28-tunica", 31, 35),
  respiro(3.4, RE28[6].d, { k: 6, tr: "funde", som: [[0.4, "passos"], [1.1, "passos"], [1.8, "passos"]] }),
  ...trecho("28-lamina", 36, 38),
  respiro(3.2, RE28[7].d, { k: 7, tr: "funde", som: [[0.3, "vento"]] }),
  ...trecho("28-lamina", 39, 40),
  respiro(3.2, RE28[8].d, { k: 8, tr: "desliza", som: [[0.5, "risada"]] }),
  ...trecho("28-lamina", 41, 43),
  fimDoCapitulo((t, d) => RE28[9].d(t, d), "Continua no capítulo 29"),
];
