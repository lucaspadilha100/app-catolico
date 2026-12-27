// partes: 15-respiros 15-judeia 15-pedro 15-tiago 15-carta 15-antioquia
const R15 = PARTES["15-respiros"];
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 15.", limpo: 1, musica: "sereno", pausa: 1, som: [[0.3, "passaros"], [1.2, "coro"]], d: capaDeAtos(15, (t, d, x) => R15[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("15-judeia", 1, 2),
  respiro(2.8, R15[1].d, { k: 1, som: [[0.2, "passos"], [0.9, "passos"]] }),
  ...trecho("15-judeia", 3, 6),
  respiro(2.8, R15[2].d, { k: 2, musica: "noite" }),
  ...trecho("15-pedro", 7, 12),
  ...trecho("15-tiago", 13, 21),
  ...trecho("15-carta", 22, 29),
  respiro(2.8, R15[3].d, { k: 3, musica: "noite", som: [[0.3, "papel"]] }),
  respiro(2.8, R15[4].d, { k: 4, musica: "caminho", som: [[0.2, "passos"], [0.9, "passaros"]] }),
  ...trecho("15-antioquia", 30, 36),
  ...trecho("15-antioquia", 37, 38),
  respiro(2.8, R15[5].d, { k: 5, som: [[0.3, "agua"], [1.1, "agua"]] }),
  ...trecho("15-antioquia", 39, 41),
  fimDoCapitulo((t, d) => R15[4].d(t + 1, d + 2), "Continua no capítulo 16"),
];
