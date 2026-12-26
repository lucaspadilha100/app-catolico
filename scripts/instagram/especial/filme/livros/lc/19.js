// partes: 19-respiros 19-zaqueu 19-minas 19-ramos 19-templo
const R = PARTES["19-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Lucas. Capítulo 19.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [0.6, "passaros"], [1.1, "coro"]], d: capa("LUCAS", 19, R[0].d) },
  ...trecho("19-zaqueu", 1, 7),
  respiro(2.2, R[1].d, { k: 1, som: [[0.3, "vento"]] }),
  ...trecho("19-zaqueu", 8, 10),
  respiro(2.8, R[2].d, { k: 2, som: [[0.3, "coro"]] }),
  ...trecho("19-minas", 11, 14),
  respiro(2.4, R[3].d, { k: 3, som: [[0.3, "passos"], [0.9, "passos"]] }),
  ...trecho("19-minas", 15, 19),
  respiro(2.6, R[4].d, { k: 4, som: [[0.3, "passaros"]] }),
  ...trecho("19-minas", 20, 27),
  respiro(2.8, R[5].d, { k: 5, som: [[0.3, "passaros"]] }),
  ...trecho("19-ramos", 28, 34),
  respiro(2.6, R[6].d, { k: 6, som: [[0.4, "risada"]] }),
  ...trecho("19-ramos", 35, 44),
  respiro(3, R[7].d, { k: 7, som: [[0.3, "vento"]] }),
  ...trecho("19-templo", 45, 48),
  respiro(3.4, R[8].d, { k: 8, som: [[0.3, "coro"]] }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 20"),
];
