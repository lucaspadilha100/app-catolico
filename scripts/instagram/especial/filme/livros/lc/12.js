// partes: 12-respiros 12-medo 12-rico 12-lirios 12-vigia 12-fogo
const R = PARTES["12-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Lucas. Capítulo 12.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [0.6, "passaros"], [1.1, "coro"]], d: capa("LUCAS", 12, R[0].d) },
  ...trecho("12-medo", 1, 12),
  respiro(2.6, R[1].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("12-rico", 13, 21),
  respiro(2.6, R[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...trecho("12-lirios", 22, 34),
  respiro(2.6, R[3].d, { k: 3, som: [[0.3, "vento"]] }),
  ...trecho("12-vigia", 35, 48),
  respiro(2.6, R[4].d, { k: 4, som: [[0.3, "vento"]] }),
  ...trecho("12-fogo", 49, 53),
  respiro(2.6, R[5].d, { k: 5, som: [[0.3, "agua"]] }),
  ...trecho("12-fogo", 54, 59),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 13"),
];
