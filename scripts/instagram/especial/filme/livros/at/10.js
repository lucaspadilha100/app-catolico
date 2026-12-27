// partes: 10-respiros 10-visao 10-terraco 10-encontro 10-discurso 10-batismo
const R10 = PARTES["10-respiros"];
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 10.", limpo: 1, musica: "sereno", pausa: 1, som: [[0.3, "agua"], [1.2, "coro"]], d: capaDeAtos(10, (t, d, x) => R10[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("10-visao", 1, 8),
  respiro(2.8, R10[1].d, { k: 1, som: [[0.2, "agua"], [1, "passaros"]] }),
  ...trecho("10-terraco", 9, 16),
  ...trecho("10-encontro", 17, 22),
  respiro(2.8, R10[2].d, { k: 2, musica: "noite", som: [[0.2, "agua"]] }),
  ...trecho("10-encontro", 23, 23),
  respiro(2.8, R10[3].d, { k: 3, som: [[0.4, "vento"]] }),
  ...trecho("10-encontro", 24, 29),
  ...trecho("10-discurso", 30, 43),
  ...trecho("10-batismo", 44, 47),
  ...trecho("10-batismo", 48, 48),
  respiro(2.8, R10[4].d, { k: 4, som: [[0.2, "passos"], [0.8, "risada"]] }),
  fimDoCapitulo((t, d) => R10[1].d(t + 2, d + 2), "Continua no capítulo 11"),
];
