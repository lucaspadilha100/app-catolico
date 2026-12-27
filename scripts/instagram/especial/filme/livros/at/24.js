// partes: 24-respiros 24-tertulo 24-defesa 24-felix
const R24 = PARTES["24-respiros"];
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 24.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "vento"], [1.2, "coro"]], d: capaDeAtos(24, (t, d, x) => R24[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("24-tertulo", 1, 1),
  respiro(2.8, R24[1].d, { k: 1, som: [[0.2, "agua"], [1, "passaros"]] }),
  ...trecho("24-tertulo", 2, 9),
  ...trecho("24-defesa", 10, 21),
  ...trecho("24-felix", 22, 22),
  respiro(2.8, R24[2].d, { k: 2, som: [[0.7, "vento"], [1.4, "risada"]] }),
  ...trecho("24-felix", 23, 23),
  respiro(2.8, R24[3].d, { k: 3, musica: "noite", som: [[0.4, "papel"], [1.4, "papel"]] }),
  ...trecho("24-felix", 24, 25),
  respiro(2.8, R24[4].d, { k: 4, som: [[0.3, "agua"], [1.1, "passaros"]] }),
  ...trecho("24-felix", 26, 27),
  fimDoCapitulo((t, d) => R24[4].d(t + 1, d + 2), "Continua no capítulo 25"),
];
