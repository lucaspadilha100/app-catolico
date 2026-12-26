// partes: 17-respiros 17-monte 17-elias 17-menino 17-moeda
// Mateus 17 inteiro: o texto é o da nossa Bíblia, do primeiro ao último versículo
const R = PARTES["17-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 17.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [0.6, "passaros"], [1.1, "coro"]], d: capa("MATEUS", 17, (t, d, x) => R[0].d(t, d, x)) },
  ...trecho("17-monte", 1, 8), respiro(2.8, R[1].d, { k: 1, som: [[0.2, "vento"], [1, "passaros"]] }),
  ...trecho("17-monte", 9, 9), ...trecho("17-elias", 10, 13), respiro(2.8, R[2].d, { k: 1, som: [[0.2, "vento"]] }),
  ...trecho("17-menino", 14, 18), respiro(2.8, R[3].d, { k: 1, som: [[0.4, "vento"]] }),
  ...trecho("17-menino", 19, 21), respiro(2.8, R[4].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("17-moeda", 22, 23), respiro(2.8, R[5].d, { k: 1, som: [[0.2, "agua"], [1, "agua"]] }),
  ...trecho("17-moeda", 24, 27),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 18"),
];
