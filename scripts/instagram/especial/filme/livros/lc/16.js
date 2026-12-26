// partes: 16-respiros 16-administrador 16-fiel 16-lazaro
const R = PARTES["16-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Lucas. Capítulo 16.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [0.6, "passaros"], [1.1, "coro"]], d: capa("LUCAS", 16, R[0].d) },
  ...trecho("16-administrador", 1, 4),
  respiro(2.4, R[1].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("16-administrador", 5, 9),
  respiro(2.6, R[2].d, { k: 2, som: [[0.3, "passaros"]] }),
  ...trecho("16-fiel", 10, 15),
  respiro(2.4, R[3].d, { k: 3, som: [[0.3, "vento"]] }),
  ...trecho("16-fiel", 16, 18),
  respiro(2.8, R[4].d, { k: 4, som: [[0.3, "coro"]] }),
  ...trecho("16-lazaro", 19, 21),
  respiro(2.8, R[5].d, { k: 5, som: [[0.3, "vento"]] }),
  ...trecho("16-lazaro", 22, 26),
  respiro(2.4, R[6].d, { k: 6, som: [[0.3, "passaros"]] }),
  ...trecho("16-lazaro", 27, 31),
  respiro(3.4, R[7].d, { k: 7, som: [[0.3, "passaros"], [1, "risada"]] }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 17"),
];
