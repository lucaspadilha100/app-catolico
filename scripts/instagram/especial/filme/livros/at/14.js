// partes: 14-respiros 14-iconio 14-listra 14-testemunho 14-volta
const R14 = PARTES["14-respiros"];
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 14.", limpo: 1, musica: "caminho", pausa: 1, som: [[0.3, "passos"], [1.2, "coro"]], d: capaDeAtos(14, (t, d, x) => R14[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("14-iconio", 1, 3),
  respiro(2.8, R14[1].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("14-iconio", 4, 7),
  ...trecho("14-listra", 8, 15),
  ...trecho("14-testemunho", 16, 18),
  respiro(2.8, R14[2].d, { k: 2, som: [[1, "risada"]] }),
  ...trecho("14-testemunho", 19, 20),
  respiro(2.8, R14[3].d, { k: 3, som: [[0.4, "vento"]] }),
  ...trecho("14-volta", 21, 25),
  respiro(2.6, R14[4].d, { k: 4, som: [[0.2, "agua"], [1, "passaros"]] }),
  ...trecho("14-volta", 26, 28),
  fimDoCapitulo((t, d) => R14[4].d(t + 1, d + 2), "Continua no capítulo 15"),
];
