// partes: 28-respiros 28-malta 28-publio 28-viagem 28-judeus 28-isaias 28-reino
const R28 = PARTES["28-respiros"];
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 28.", limpo: 1, musica: "caminho", pausa: 1, som: [[0.3, "passaros"], [1.2, "passos"]], d: capaDeAtos(28, (t, d, x) => R28[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("28-malta", 1, 2),
  respiro(2.8, R28[1].d, { k: 1, som: [[0.4, "papel"], [1.3, "vento"]] }),
  ...trecho("28-malta", 3, 6),
  ...trecho("28-publio", 7, 10),
  ...trecho("28-viagem", 11, 11),
  respiro(3, R28[2].d, { k: 2, som: [[0.4, "agua"], [1.4, "passaros"]] }),
  ...trecho("28-viagem", 12, 14),
  respiro(2.8, R28[3].d, { k: 3, som: [[0.3, "passos"], [1.2, "risada"]] }),
  ...trecho("28-viagem", 15, 16),
  respiro(3, R28[4].d, { k: 4, som: [[0.5, "vento"]] }),
  ...trecho("28-judeus", 17, 24),
  ...trecho("28-isaias", 25, 29),
  ...trecho("28-reino", 30, 31),
  respiro(3.6, R28[5].d, { k: 5, som: [[0.4, "coro"]] }),
  fimDoCapitulo((t, d) => R28[5].d(t + 3.6, d + 3.6), "Fim dos Atos dos Apóstolos"),
];
