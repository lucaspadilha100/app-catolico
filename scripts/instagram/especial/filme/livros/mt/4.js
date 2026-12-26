// partes: 4-deserto 4-pescadores 4-respiros ../../roteiros/mt-4-12-17-23-25
const R = PARTES["4-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 4.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.2, "agua"], [1.2, "coro"]], d: capa("MATEUS", 4, (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("4-deserto", 1, 2, { musica: "caminho", tr: "luz" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.4, "passos"], [1.6, "vento"]] }),
  ...trecho("4-deserto", 3, 11),
  respiro(2.8, R[2].d, { k: 2, musica: "sereno", som: [[0.3, "agua"], [1.4, "passaros"]] }),
  ...trecho("mt-4-12-17-23-25", 12, 17, { ajustes: { 14: { musica: "gloria" } } }),
  respiro(2.8, R[3].d, { k: 3, som: [[0.2, "risada"], [1, "agua"]] }),
  ...trecho("4-pescadores", 18, 22, { musica: "caminho" }),
  respiro(2.6, R[4].d, { k: 4, som: [[0.5, "agua"], [1.4, "batida"]] }),
  ...trecho("mt-4-12-17-23-25", 23, 24, { musica: "sereno" }),
  respiro(2.6, R[5].d, { k: 5, musica: "gloria", som: [[0.1, "risada"], [0.7, "coro"]] }),
  ...trecho("mt-4-12-17-23-25", 25, 25),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2), "Continua no capítulo 5"),
];
