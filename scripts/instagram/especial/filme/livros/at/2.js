// partes: 2-respiros 2-vento 2-povos 2-joel 2-jesus 2-davi 2-batismo 2-comunidade
const R = PARTES["2-respiros"];
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 2.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.2, "vento"], [1.2, "coro"]], d: capaDeAtos(2, (t, d, x) => R[0].d(t, d, DEITADO ? 0 : 225, x)) },
  ...trecho("2-vento", 1, 4, { tr: "luz" }),
  respiro(2.7, R[1].d, { k: 1, som: [[0.1, "vento"], [1, "passaros"]] }),
  ...trecho("2-povos", 5, 13, { tr: "luz" }),
  respiro(2.7, R[2].d, { k: 2, som: [[0.2, "passos"], [1, "passaros"]] }),
  ...trecho("2-joel", 14, 21, { tr: "luz" }),
  ...trecho("2-jesus", 22, 28),
  respiro(3, R[3].d, { k: 3, musica: "noite", som: [[0.3, "vento"]] }),
  ...trecho("2-davi", 29, 36, { tr: "luz" }),
  ...trecho("2-batismo", 37, 41),
  respiro(2.8, R[4].d, { k: 4, som: [[0.2, "agua"], [0.9, "risada"]] }),
  ...trecho("2-comunidade", 42, 47, { tr: "luz" }),
  respiro(2.8, R[5].d, { k: 5, musica: "sereno", som: [[0.3, "passaros"]] }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2), "Continua no capítulo 3"),
];
