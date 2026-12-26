// partes: 7-respiros 7-segredo 7-ensina 7-guardas 7-agua 7-divisao
const R = PARTES["7-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São João. Capítulo 7.", limpo: 1, musica: "caminho", pausa: 0.9, som: [[0.2, "vento"], [1.1, "agua"]], d: capa("JOÃO", 7, R[0].d) },
  ...trecho("7-segredo", 1, 13),
  respiro(2.6, R[1].d, { k: 1, som: [[0.5, "risada"]] }),
  ...trecho("7-ensina", 14, 24),
  respiro(2.8, R[2].d, { k: 1, som: [[0.4, "vento"]] }),
  ...trecho("7-guardas", 25, 36),
  respiro(2.8, R[3].d, { k: 1, som: [[0.4, "agua"]] }),
  ...trecho("7-agua", 37, 39),
  respiro(2.8, R[4].d, { k: 1, som: [[0.3, "agua"], [1, "passaros"]] }),
  ...trecho("7-divisao", 40, 44),
  respiro(2.4, R[5].d, { k: 1, som: [[0.4, "vento"]] }),
  ...trecho("7-divisao", 45, 53),
  respiro(2.8, R[6].d, { k: 2, som: [[0.4, "passos"]] }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 8"),
];
