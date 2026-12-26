// partes: 20-respiros 20-autoridade 20-vinha 20-moeda 20-vivos 20-escribas
const R = PARTES["20-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Lucas. Capítulo 20.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [0.6, "passaros"], [1.1, "coro"]], d: capa("LUCAS", 20, R[0].d) },
  ...trecho("20-autoridade", 1, 8),
  respiro(2.4, R[1].d, { k: 1, som: [[0.3, "agua"]] }),
  ...trecho("20-vinha", 9, 12),
  respiro(2.2, R[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...trecho("20-vinha", 13, 16),
  respiro(2.6, R[3].d, { k: 3, som: [[0.4, "risada"]] }),
  ...trecho("20-vinha", 17, 19),
  respiro(2.8, R[4].d, { k: 4, som: [[0.3, "coro"]] }),
  ...trecho("20-moeda", 20, 26),
  respiro(2.8, R[5].d, { k: 5, som: [[0.4, "risada"]] }),
  ...trecho("20-vivos", 27, 38),
  respiro(3, R[6].d, { k: 6, som: [[0.3, "passaros"]] }),
  ...trecho("20-vivos", 39, 44),
  respiro(2.6, R[7].d, { k: 7, som: [[0.3, "vento"]] }),
  ...trecho("20-escribas", 45, 47),
  respiro(3.2, R[8].d, { k: 8, som: [[0.3, "coro"]] }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 21"),
];
