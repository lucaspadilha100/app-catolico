// partes: 27-respiros 27-porto 27-conselho 27-tempestade 27-anjo 27-noite 27-pao 27-naufragio
const R27 = PARTES["27-respiros"];
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 27.", limpo: 1, musica: "caminho", pausa: 1, som: [[0.3, "agua"], [1.2, "vento"]], d: capaDeAtos(27, (t, d, x) => R27[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("27-porto", 1, 6),
  respiro(2.8, R27[1].d, { k: 1, som: [[0.4, "passos"], [1.3, "risada"]] }),
  ...trecho("27-porto", 7, 8),
  respiro(3, R27[2].d, { k: 2, som: [[0.4, "agua"], [1.6, "agua"]] }),
  ...trecho("27-conselho", 9, 13),
  ...trecho("27-tempestade", 14, 20),
  respiro(3, R27[3].d, { k: 3, som: [[0.4, "vento"]] }),
  ...trecho("27-anjo", 21, 26),
  respiro(2.8, R27[4].d, { k: 4, som: [[0.4, "agua"], [1, "coro"]] }),
  ...trecho("27-noite", 27, 32),
  ...trecho("27-pao", 33, 36),
  respiro(2.8, R27[5].d, { k: 5, som: [[0.5, "passaros"], [1.4, "risada"]] }),
  ...trecho("27-pao", 37, 38),
  ...trecho("27-naufragio", 39, 44),
  fimDoCapitulo((t, d) => R27[6].d(t + 1, d + 2), "Continua no capítulo 28"),
];
