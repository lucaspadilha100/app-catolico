// partes: 1-respiros 1-patriarcas 1-reis 1-casas 1-jose
const R = PARTES["1-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 1.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.1, "coro"]], d: capa("MATEUS", 1, R[0].d) },
  ...trecho("1-patriarcas", 1, 1),
  respiro(2.8, R[1].d, { k: 1, som: [[0.4, "vento"]] }),
  ...trecho("1-patriarcas", 2, 5),
  respiro(2.6, R[2].d, { k: 1, som: [[0.3, "coro"]] }),
  ...trecho("1-reis", 6, 12),
  respiro(2.8, R[3].d, { k: 1, som: [[0.1, "passos"], [0.8, "passaros"]] }),
  ...trecho("1-casas", 13, 17),
  respiro(2.8, R[5].d, { k: 1, som: [[0.3, "batida"], [1, "batida"]] }),
  ...trecho("1-jose", 18, 19),
  respiro(2.8, R[4].d, { k: 1, som: [[0.4, "vento"]] }),
  ...trecho("1-jose", 20, 23),
  respiro(2.6, R[6].d, { k: 1, som: [[0.9, "passaros"]] }),
  ...trecho("1-jose", 24, 25),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 2"),
];
