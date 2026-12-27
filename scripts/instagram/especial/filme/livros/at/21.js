// partes: 21-respiros 21-viagem 21-cesareia 21-jerusalem 21-tumulto 21-escada
const R21 = PARTES["21-respiros"];
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 21.", limpo: 1, musica: "caminho", pausa: 1, som: [[0.3, "vento"], [1.2, "coro"]], d: capaDeAtos(21, (t, d, x) => R21[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("21-viagem", 1, 6),
  respiro(2.8, R21[1].d, { k: 1, som: [[0.3, "agua"], [1.3, "passaros"]] }),
  ...trecho("21-cesareia", 7, 9),
  respiro(2.8, R21[2].d, { k: 2, som: [[0.4, "passaros"], [1.2, "risada"]] }),
  ...trecho("21-cesareia", 10, 14),
  ...trecho("21-jerusalem", 15, 17),
  respiro(2.8, R21[3].d, { k: 3, som: [[0.4, "vento"]] }),
  ...trecho("21-jerusalem", 18, 26),
  respiro(2.8, R21[4].d, { k: 4, som: [[0.4, "passaros"]] }),
  ...trecho("21-tumulto", 27, 32),
  ...trecho("21-escada", 33, 36),
  respiro(2.8, R21[5].d, { k: 5, som: [[0.4, "vento"]] }),
  ...trecho("21-escada", 37, 40),
  fimDoCapitulo((t, d) => R21[6].d(t + 1, d + 2), "Continua no capítulo 22"),
];
