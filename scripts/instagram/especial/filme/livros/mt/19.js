// partes: 19-respiros 19-casal 19-criancas 19-jovem 19-tronos
// Mateus 19 inteiro: o texto é o da nossa Bíblia, do primeiro ao último versículo
const R = PARTES["19-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 19.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "passaros"], [0.7, "risada"], [1.1, "coro"]], d: capa("MATEUS", 19, (t, d, x) => R[0].d(t, d, x)) },
  ...trecho("19-casal", 1, 2), respiro(2.8, R[1].d, { k: 1, som: [[0.2, "agua"], [1.1, "agua"]] }),
  ...trecho("19-casal", 3, 12), respiro(2.8, R[2].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("19-criancas", 13, 15), respiro(2.8, R[3].d, { k: 1, som: [[0.2, "agua"], [0.9, "passaros"]] }),
  ...trecho("19-jovem", 16, 22), respiro(2.8, R[4].d, { k: 1, som: [[0.2, "vento"], [0.8, "passos"]] }),
  ...trecho("19-tronos", 23, 26), respiro(2.8, R[5].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("19-tronos", 27, 30),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 20"),
];
