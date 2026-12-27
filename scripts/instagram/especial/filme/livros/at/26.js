// partes: 26-respiros 26-juventude 26-damasco 26-pregacao 26-reis
const R26 = PARTES["26-respiros"];
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 26.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "vento"], [1.2, "coro"]], d: capaDeAtos(26, (t, d, x) => R26[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("26-juventude", 1, 5),
  respiro(2.8, R26[1].d, { k: 1, som: [[0.4, "passaros"], [1.3, "risada"]] }),
  ...trecho("26-juventude", 6, 12),
  ...trecho("26-damasco", 13, 18),
  respiro(2.8, R26[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...trecho("26-pregacao", 19, 23),
  respiro(2.8, R26[3].d, { k: 3, som: [[0.4, "vento"]] }),
  ...trecho("26-reis", 24, 32),
  respiro(3, R26[4].d, { k: 4, som: [[0.4, "agua"]] }),
  fimDoCapitulo((t, d) => R26[4].d(t + 1, d + 2), "Continua no capítulo 27"),
];
