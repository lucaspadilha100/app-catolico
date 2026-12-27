// partes: 25-respiros 25-tribunal 25-agripa 25-audiencia
const R25 = PARTES["25-respiros"];
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 25.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "vento"], [1.2, "coro"]], d: capaDeAtos(25, (t, d, x) => R25[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("25-tribunal", 1, 3),
  respiro(2.8, R25[1].d, { k: 1, som: [[0.3, "agua"], [1.2, "vento"]] }),
  ...trecho("25-tribunal", 4, 12),
  respiro(2.8, R25[2].d, { k: 2, som: [[0.2, "agua"], [1, "passaros"]] }),
  ...trecho("25-agripa", 13, 22),
  respiro(3, R25[3].d, { k: 3, musica: "caminho", som: [[0.4, "risada"], [1.3, "vento"]] }),
  ...trecho("25-audiencia", 23, 23),
  ...trecho("25-audiencia", 24, 27),
  respiro(2.8, R25[4].d, { k: 4, som: [[0.4, "vento"]] }),
  fimDoCapitulo((t, d) => R25[4].d(t + 1, d + 2), "Continua no capítulo 26"),
];
