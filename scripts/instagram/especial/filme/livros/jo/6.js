// partes: 6-respiros 6-paes 6-mar 6-mana 6-pao 6-duro
const R = PARTES["6-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São João. Capítulo 6.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.1, "risada"]], d: capa("JOÃO", 6, R[0].d) },
  ...trecho("6-paes", 1, 15),
  respiro(2.8, R[1].d, { k: 1, som: [[0.6, "risada"]] }),
  ...trecho("6-mar", 16, 25),
  respiro(2.6, R[3].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("6-mana", 26, 40),
  respiro(2.8, R[4].d, { k: 1, som: [[0.4, "vento"]] }),
  ...trecho("6-pao", 41, 59),
  respiro(2.6, R[2].d, { k: 1, som: [[0.3, "agua"]] }),
  ...trecho("6-duro", 60, 71),
  respiro(3, R[5].d, { k: 1, som: [[0.4, "passos"]] }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 7"),
];
