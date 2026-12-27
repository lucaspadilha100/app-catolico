// partes: 17-respiros 17-tessalonica 17-bereia 17-atenas 17-discurso
const R17 = PARTES["17-respiros"];
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 17.", limpo: 1, musica: "caminho", pausa: 1, som: [[0.3, "passaros"], [1.2, "coro"]], d: capaDeAtos(17, (t, d, x) => R17[0].d(t, d, x, DEITADO ? 0 : 330)) },
  respiro(2.8, R17[1].d, { k: 1, som: [[0.3, "passos"], [1, "risada"]] }),
  ...trecho("17-tessalonica", 1, 9),
  ...trecho("17-bereia", 10, 10),
  ...trecho("17-bereia", 11, 12),
  respiro(2.8, R17[2].d, { k: 2, musica: "noite", som: [[0.4, "papel"]] }),
  ...trecho("17-bereia", 13, 14),
  respiro(2.8, R17[3].d, { k: 3, som: [[0.3, "agua"], [1.2, "agua"]] }),
  ...trecho("17-bereia", 15, 15),
  ...trecho("17-atenas", 16, 18),
  ...trecho("17-atenas", 19, 21),
  respiro(2.8, R17[4].d, { k: 4, musica: "noite", som: [[0.3, "vento"]] }),
  ...trecho("17-discurso", 22, 31),
  ...trecho("17-discurso", 32, 34),
  fimDoCapitulo((t, d) => R17[5].d(t + 1, d + 2), "Continua no capítulo 18"),
];
