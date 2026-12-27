// partes: 1-respiros 1-prologo 1-ascensao 1-cenaculo 1-pedro 1-matias
const R = PARTES["1-respiros"];
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 1.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.2, "passaros"], [1.2, "coro"]], d: capaDeAtos(1, (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 225)) },
  ...trecho("1-prologo", 1, 5, { tr: "luz" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.2, "passaros"], [1.2, "vento"]] }),
  ...trecho("1-ascensao", 6, 11, { tr: "luz" }),
  respiro(2.8, R[2].d, { k: 2, som: [[0.2, "vento"], [0.8, "passaros"]] }),
  ...trecho("1-cenaculo", 12, 14, { tr: "luz" }),
  respiro(3, R[3].d, { k: 3, som: [[0.3, "vento"]] }),
  ...trecho("1-pedro", 15, 20, { tr: "luz" }),
  respiro(2.7, R[4].d, { k: 4, musica: "caminho", som: [[0.2, "risada"], [0.9, "passaros"]] }),
  ...trecho("1-pedro", 21, 22),
  ...trecho("1-matias", 23, 26),
  respiro(2.8, R[5].d, { k: 5, som: [[0.3, "risada"], [1, "passaros"]] }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2), "Continua no capítulo 2"),
];
