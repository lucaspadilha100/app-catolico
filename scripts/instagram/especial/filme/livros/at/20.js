// partes: 20-respiros 20-caminho 20-noite 20-mar 20-mileto 20-rebanho 20-adeus
const R20 = PARTES["20-respiros"];
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 20.", limpo: 1, musica: "caminho", pausa: 1, som: [[0.3, "agua"], [1.2, "coro"]], d: capaDeAtos(20, (t, d, x) => R20[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("20-caminho", 1, 6),
  respiro(2.8, R20[1].d, { k: 1, som: [[0.5, "risada"]] }),
  ...trecho("20-noite", 7, 12),
  respiro(2.8, R20[2].d, { k: 2, musica: "caminho", som: [[0.3, "batida"], [1.4, "risada"]] }),
  ...trecho("20-mar", 13, 17),
  respiro(2.8, R20[3].d, { k: 3, som: [[0.2, "passos"], [1.1, "passaros"]] }),
  ...trecho("20-mileto", 18, 27),
  respiro(2.6, R20[4].d, { k: 4, som: [[0.3, "agua"], [1, "passaros"]] }),
  ...trecho("20-rebanho", 28, 35),
  ...trecho("20-adeus", 36, 38),
  fimDoCapitulo((t, d) => R20[5].d(t + 1, d + 2), "Continua no capítulo 21"),
];
