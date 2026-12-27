// partes: 9-respiros 9-estrada 9-ananias 9-cesto 9-jerusalem 9-eneias 9-tabita
const R9 = PARTES["9-respiros"];
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 9.", limpo: 1, musica: "tenso", pausa: 1, som: [[0.3, "vento"], [1.2, "coro"]], d: capaDeAtos(9, (t, d, x) => R9[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("9-estrada", 1, 9),
  respiro(2.8, R9[1].d, { k: 1, som: [[0.3, "vento"]] }),
  ...trecho("9-ananias", 10, 19),
  ...trecho("9-cesto", 20, 25),
  respiro(2.8, R9[2].d, { k: 2, som: [[0.2, "passaros"], [0.6, "passos"]] }),
  ...trecho("9-jerusalem", 26, 31),
  respiro(2.8, R9[3].d, { k: 3, musica: "caminho", som: [[0.2, "passos"], [0.8, "risada"]] }),
  ...trecho("9-eneias", 32, 35),
  respiro(2.8, R9[4].d, { k: 4, som: [[0.2, "agua"], [1.1, "passaros"]] }),
  ...trecho("9-tabita", 36, 43),
  fimDoCapitulo((t, d) => R9[4].d(t + 2, d + 2), "Continua no capítulo 10"),
];
