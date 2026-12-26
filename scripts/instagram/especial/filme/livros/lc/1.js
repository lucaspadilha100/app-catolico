// partes: 1-respiros 1-prologo 1-templo 1-anunciacao 1-visitacao 1-magnificat 1-joao 1-benedictus
const R = PARTES["1-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Lucas. Capítulo 1.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.1, "coro"]], d: capa("LUCAS", 1, R[0].d) },
  ...trecho("1-prologo", 1, 4),
  respiro(2.6, R[1].d, { k: 1, som: [[0.4, "vento"]] }),
  ...trecho("1-templo", 5, 25),
  respiro(2.8, R[2].d, { k: 1, som: [[0.4, "passaros"]] }),
  ...trecho("1-anunciacao", 26, 38),
  respiro(2.6, R[3].d, { k: 1, som: [[0.3, "risada"]] }),
  ...trecho("1-visitacao", 39, 45),
  ...trecho("1-magnificat", 46, 56),
  respiro(2.6, R[4].d, { k: 1, som: [[0.9, "passaros"]] }),
  ...trecho("1-joao", 57, 66),
  respiro(2.8, R[6].d, { k: 1, som: [[0.3, "vento"]] }),
  ...trecho("1-benedictus", 67, 80),
  respiro(2.8, R[5].d, { k: 2, som: [[0.4, "vento"]] }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 2"),
];
