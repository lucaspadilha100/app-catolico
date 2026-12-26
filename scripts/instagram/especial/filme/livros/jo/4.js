// partes: 4-poco 4-hora 4-seara 4-oficial 4-respiros
const R = PARTES["4-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São João. Capítulo 4.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.2, "coro"]], d: capa("JOÃO", 4, R[0].d) },
  ...trecho("4-poco", 1, 15, { tr: "luz", musica: "caminho" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.3, "vento"], [1.4, "passaros"]] }),
  ...trecho("4-hora", 16, 30),
  respiro(2.8, R[2].d, { k: 2, som: [[1.5, "agua"], [1.8, "risada"]] }),
  ...trecho("4-seara", 31, 42),
  respiro(2.8, R[3].d, { k: 3, som: [[0.4, "vento"]] }),
  ...trecho("4-oficial", 43, 50),
  respiro(2.8, R[4].d, { k: 4, som: [[0.3, "passos"], [1.2, "passos"]] }),
  ...trecho("4-oficial", 51, 54),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 5"),
];
