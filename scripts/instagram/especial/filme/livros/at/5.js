// partes: 5-respiros 5-ananias 5-sombra 5-anjo 5-gamaliel
const R = PARTES["5-respiros"];
const CAPA5 = (t, d, x) => R[0].d(t, d, DEITADO ? x + 40 : x - 40, DEITADO ? 0 : 330);
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 5.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.2, "porta"], [1.2, "coro"]], d: capaDeAtos(5, CAPA5) },
  ...trecho("5-ananias", 1, 2, { musica: "caminho", tr: "luz" }),
  ...trecho("5-ananias", 3, 11),
  respiro(2.8, R[1].d, { k: 1, musica: "sereno", som: [[0.2, "vento"], [1, "passaros"]] }),
  ...trecho("5-sombra", 12, 16),
  respiro(2.8, R[2].d, { k: 2, musica: "caminho", som: [[0.1, "passos"], [0.9, "risada"]] }),
  ...trecho("5-anjo", 17, 20),
  respiro(2.8, R[3].d, { k: 3, som: [[1.6, "passaros"]] }),
  ...trecho("5-anjo", 21, 26),
  ...trecho("5-gamaliel", 27, 39),
  respiro(2.8, R[4].d, { k: 4, som: [[0.3, "vento"]] }),
  ...trecho("5-gamaliel", 40, 42),
  respiro(2.8, R[5].d, { k: 5, musica: "noite", som: [[1, "risada"]] }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2), "Continua no capítulo 6"),
];
