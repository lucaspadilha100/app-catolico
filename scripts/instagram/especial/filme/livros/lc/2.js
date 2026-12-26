// partes: 2-respiros 2-natal 2-pastores 2-trocas 2-doze ../../roteiros/lc-2-16-21 ../../roteiros/lc-2-22-40
const R = PARTES["2-respiros"], X = PARTES["2-trocas"];
const NATAL = "lc-2-16-21", TEMPLO = "lc-2-22-40";
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Lucas. Capítulo 2.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.1, "coro"]], d: capa("LUCAS", 2, R[0].d) },
  ...trecho("2-natal", 1, 7),
  respiro(2.8, R[1].d, { k: 1, musica: "noite", som: [[0.4, "risada"]] }),
  ...trecho("2-pastores", 8, 15),
  ...trecho(NATAL, 16, 21, { ajustes: { 3: { d: X[9].d }, 7: { d: X[2].d }, 9: { d: X[3].d }, 10: { musica: "sereno" }, 18: { d: X[0].d }, 19: { d: X[1].d }, 20: { d: X[4].d } } }),
  respiro(2.6, R[2].d, { k: 1, som: [[0.4, "passaros"]] }),
  ...trecho(TEMPLO, 22, 35, { ajustes: { 20: { d: X[5].d }, 21: { musica: "gloria" }, 27: { d: X[6].d }, 33: { d: X[7].d }, 35: { d: X[8].d } } }),
  respiro(2.6, R[5].d, { k: 1, som: [[0.4, "vento"]] }),
  ...trecho(TEMPLO, 36, 40, { ajustes: { 40: { musica: "sereno" } } }),
  respiro(2.6, R[4].d, { k: 1, som: [[0.3, "risada"]] }),
  ...trecho("2-doze", 41, 52),
  respiro(2.8, R[3].d, { k: 2, som: [[0.4, "passaros"]] }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 3"),
];
