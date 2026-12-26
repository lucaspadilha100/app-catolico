// partes: 16-aviso 16-espirito 16-pouco 16-alegria 16-pedi 16-venci 16-respiros
const R = PARTES["16-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São João. Capítulo 16.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.2, "coro"]], d: capa("JOÃO", 16, R[0].d) },
  ...trecho("16-aviso", 1, 7, { tr: "luz", musica: "sereno" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.6, "passaros"]] }),
  ...trecho("16-espirito", 8, 15, { tr: "luz" }),
  ...trecho("16-pouco", 16, 19, { tr: "luz" }),
  ...trecho("16-alegria", 20, 22, { tr: "luz" }),
  respiro(2.8, R[2].d, { k: 2, som: [[0.3, "vento"], [1, "passaros"]] }),
  ...trecho("16-pedi", 23, 28, { tr: "luz" }),
  respiro(2.6, R[3].d, { k: 3, som: [[0.2, "agua"]] }),
  ...trecho("16-venci", 29, 33, { tr: "luz" }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 17"),
];
