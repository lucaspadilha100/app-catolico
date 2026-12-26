// partes: 6-respiros 6-sabado 6-doze 6-bem 6-amor 6-trave
const R = PARTES["6-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Lucas. Capítulo 6.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [0.6, "passaros"], [1.1, "coro"]], d: capa("LUCAS", 6, R[0].d) },
  ...trecho("6-sabado", 1, 11),
  respiro(2.8, R[1].d, { k: 1, som: [[0.3, "vento"]] }),
  ...trecho("6-doze", 12, 19),
  respiro(2.6, R[2].d, { k: 2, som: [[0.3, "passaros"]] }),
  ...trecho("6-bem", 20, 26),
  respiro(2.6, R[3].d, { k: 3, som: [[0.4, "vento"]] }),
  ...trecho("6-amor", 27, 38),
  respiro(2.6, R[4].d, { k: 4, som: [[0.3, "vento"], [0.9, "passaros"]] }),
  ...trecho("6-trave", 39, 49),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 7"),
];
