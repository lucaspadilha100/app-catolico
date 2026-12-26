// partes: 5-piscina 5-sabado 5-filho 5-testemunhas 5-respiros
const R = PARTES["5-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São João. Capítulo 5.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "agua"], [1.2, "coro"]], d: capa("JOÃO", 5, R[0].d) },
  ...trecho("5-piscina", 1, 4, { tr: "luz" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.3, "passaros"], [1.5, "agua"]] }),
  ...trecho("5-piscina", 5, 9),
  respiro(2.8, R[2].d, { k: 2, som: [[0.3, "passos"], [0.9, "risada"]] }),
  ...trecho("5-sabado", 10, 18),
  respiro(2.8, R[3].d, { k: 3, som: [[0.4, "vento"]] }),
  ...trecho("5-filho", 19, 24),
  respiro(2.8, R[4].d, { k: 4, som: [[0.4, "passaros"], [1.4, "vento"]] }),
  ...trecho("5-filho", 25, 30),
  ...trecho("5-testemunhas", 31, 35),
  respiro(2.8, R[5].d, { k: 5, som: [[0.4, "agua"], [1.2, "passaros"]] }),
  ...trecho("5-testemunhas", 36, 47),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 6"),
];
