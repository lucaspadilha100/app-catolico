// partes: 3-respiros 3-nicodemos 3-alturas ../../roteiros/jo-3-22-30 3-alto
const R = PARTES["3-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São João. Capítulo 3.", limpo: 1, musica: "sereno", pausa: 0.9, som: [[0.3, "vento"], [1.4, "coro"]], d: capa("JOÃO", 3, R[0].d) },
  ...trecho("3-nicodemos", 1, 8, { tr: "luz" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0, "vento"], [1.2, "vento"]] }),
  ...trecho("3-nicodemos", 9, 12),
  ...trecho("3-alturas", 13, 21),
  respiro(3, R[2].d, { k: 2, som: [[0.3, "passos"], [1.2, "passaros"]] }),
  ...trecho("jo-3-22-30", 22, 30, { ajustes: {
    1: { musica: "caminho" },
    8: { musica: "tenso" },
    13: { larga: [540, 930, 0.82] },
    16: { musica: "sereno" },
    20: { larga: [540, 830, 0.9] },
    22: { musica: "gloria" },
    25: { larga: [540, 660, 0.92] },
    29: { t: "e que eu diminua." },
  } }),
  respiro(2.8, R[3].d, { k: 3, som: [[0.2, "agua"], [1.1, "passaros"]] }),
  ...trecho("3-alto", 31, 36),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 4"),
];
