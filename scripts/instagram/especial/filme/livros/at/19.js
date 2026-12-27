// partes: 19-respiros 19-espirito 19-exorcistas 19-ourives 19-teatro
const R19 = PARTES["19-respiros"];
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 19.", limpo: 1, musica: "caminho", pausa: 1, som: [[0.3, "passaros"], [1.2, "coro"]], d: capaDeAtos(19, (t, d, x) => R19[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("19-espirito", 1, 7),
  respiro(2.8, R19[1].d, { k: 1, som: [[0.6, "risada"]] }),
  ...trecho("19-espirito", 8, 10),
  ...trecho("19-exorcistas", 11, 19),
  respiro(2.8, R19[2].d, { k: 2, musica: "sereno", som: [[0.3, "vento"], [1.4, "vento"]] }),
  ...trecho("19-exorcistas", 20, 20),
  ...trecho("19-ourives", 21, 22),
  respiro(2.8, R19[3].d, { k: 3, som: [[0.3, "agua"], [1.1, "passaros"]] }),
  ...trecho("19-ourives", 23, 28),
  ...trecho("19-teatro", 29, 32),
  respiro(2.6, R19[4].d, { k: 4, som: [[1.2, "risada"]] }),
  ...trecho("19-teatro", 33, 40),
  fimDoCapitulo((t, d) => R19[5].d(t + 1, d + 2), "Continua no capítulo 20"),
];
