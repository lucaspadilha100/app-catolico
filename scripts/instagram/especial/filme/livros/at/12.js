// partes: 12-respiros 12-prisao 12-anjo 12-casa 12-herodes
const R12 = PARTES["12-respiros"];
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 12.", limpo: 1, musica: "noite", pausa: 1, som: [[0.3, "passos"], [1.2, "coro"]], d: capaDeAtos(12, (t, d, x) => R12[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("12-prisao", 1, 4),
  respiro(2.8, R12[1].d, { k: 1, som: [[0.4, "vento"]] }),
  ...trecho("12-prisao", 5, 6),
  ...trecho("12-anjo", 7, 11),
  respiro(2.8, R12[2].d, { k: 2, som: [[0.3, "passos"]] }),
  ...trecho("12-casa", 12, 17),
  respiro(2.8, R12[3].d, { k: 3, musica: "sereno", som: [[0.4, "batida"], [1.7, "risada"]] }),
  ...trecho("12-herodes", 18, 19),
  respiro(2.8, R12[4].d, { k: 4, som: [[0.2, "agua"], [1.1, "passaros"]] }),
  ...trecho("12-herodes", 20, 25),
  fimDoCapitulo((t, d) => R12[4].d(t + 1, d + 2), "Continua no capítulo 13"),
];
