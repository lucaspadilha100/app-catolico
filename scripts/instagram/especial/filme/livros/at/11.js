// partes: 11-respiros 11-pedro 11-espirito 11-antioquia 11-cristaos
const R11 = PARTES["11-respiros"];
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 11.", limpo: 1, musica: "caminho", pausa: 1, som: [[0.3, "passaros"], [1.2, "coro"]], d: capaDeAtos(11, (t, d, x) => R11[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("11-pedro", 1, 3),
  respiro(2.8, R11[1].d, { k: 1, som: [[0.3, "vento"]] }),
  ...trecho("11-pedro", 4, 10),
  ...trecho("11-espirito", 11, 18),
  ...trecho("11-antioquia", 19, 21),
  respiro(2.8, R11[2].d, { k: 2, som: [[0.2, "passos"], [0.8, "risada"]] }),
  ...trecho("11-antioquia", 22, 24),
  respiro(2.8, R11[4].d, { k: 3, musica: "sereno", som: [[0.4, "passaros"]] }),
  ...trecho("11-cristaos", 25, 25),
  respiro(2.8, R11[3].d, { k: 4, som: [[1.3, "risada"]] }),
  ...trecho("11-cristaos", 26, 30),
  fimDoCapitulo((t, d) => R11[2].d(t + 1, d + 2), "Continua no capítulo 12"),
];
