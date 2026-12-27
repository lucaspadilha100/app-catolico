// partes: 13-respiros 13-antioquia 13-chipre 13-pisidia 13-israel 13-jesus 13-gentios
const R13 = PARTES["13-respiros"];
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 13.", limpo: 1, musica: "caminho", pausa: 1, som: [[0.3, "agua"], [1.2, "coro"]], d: capaDeAtos(13, (t, d, x) => R13[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("13-antioquia", 1, 4),
  ...trecho("13-chipre", 5, 5),
  respiro(2.6, R13[1].d, { k: 1, som: [[0.2, "agua"], [1, "passaros"]] }),
  ...trecho("13-chipre", 6, 13),
  respiro(2.8, R13[2].d, { k: 2, som: [[0.2, "passos"], [1.4, "passaros"]] }),
  ...trecho("13-pisidia", 14, 16),
  ...trecho("13-israel", 17, 25),
  respiro(2.8, R13[3].d, { k: 3, som: [[1.6, "risada"]] }),
  ...trecho("13-jesus", 26, 41),
  ...trecho("13-gentios", 42, 43),
  respiro(2.6, R13[4].d, { k: 4, som: [[0.4, "vento"]] }),
  ...trecho("13-gentios", 44, 52),
  fimDoCapitulo((t, d) => R13[2].d(t + 1, d + 2), "Continua no capítulo 14"),
];
