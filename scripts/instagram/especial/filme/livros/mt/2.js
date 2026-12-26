// partes: 2-respiros 2-trocas 2-nazare ../../roteiros/mt-2-1-12 ../../roteiros/mt-2-13-18
const R = PARTES["2-respiros"], X = PARTES["2-trocas"];
const MAGOS = "mt-2-1-12", FUGA = "mt-2-13-18";
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 2.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.1, "coro"]], d: capa("MATEUS", 2, R[0].d) },
  ...trecho(MAGOS, 1, 2, { ajustes: { 2: { d: X[12].d }, 3: { musica: "caminho" } } }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.2, "passos"], [0.9, "passos"]] }),
  ...trecho(MAGOS, 3, 6, { ajustes: { 9: { musica: "tenso" }, 13: { d: X[0].d, som: [[0.4, "passos"]] }, 17: { musica: "gloria" }, 21: { d: X[1].d } } }),
  respiro(2.6, R[2].d, { k: 1, som: [[0.3, "vento"]] }),
  ...trecho(MAGOS, 7, 9, { ajustes: { 22: { musica: "tenso" }, 33: { musica: "caminho" } } }),
  ...trecho(MAGOS, 10, 11, { ajustes: { 38: { d: X[2].d }, 39: { d: X[3].d, musica: "gloria", som: [[0.1, "porta"], [0.7, "coro"]] }, 40: { d: X[4].d }, 41: { d: X[5].d }, 44: { d: X[6].d } } }),
  respiro(2.8, R[3].d, { k: 1, som: [[0.3, "coro"]] }),
  ...trecho(MAGOS, 12, 12),
  ...trecho(FUGA, 13, 15, { ajustes: { 1: { musica: "noite" }, 8: { d: X[7].d } } }),
  respiro(2.6, R[5].d, { k: 1, som: [[0.4, "passaros"]] }),
  ...trecho(FUGA, 16, 18, { ajustes: { 15: { musica: "tenso" }, 18: { d: X[8].d }, 23: { musica: "noite" }, 27: { d: X[9].d }, 28: { d: X[10].d }, 29: { d: X[11].d } } }),
  respiro(3, R[4].d, { k: 1, musica: "gloria", som: [[0.2, "coro"]] }),
  ...trecho("2-nazare", 19, 23),
  respiro(2.8, R[6].d, { k: 1, som: [[0.4, "passaros"]] }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 3"),
];
