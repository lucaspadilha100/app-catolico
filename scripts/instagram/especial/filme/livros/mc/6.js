// partes: 6-respiros ../../roteiros/mc-6-1-6 ../../roteiros/mc-6-7-13 ../../roteiros/mc-6-14-29 ../../roteiros/mc-6-30-34 ../../roteiros/mc-6-34-44 ../../roteiros/mc-6-45-52 ../../roteiros/mc-6-53-56
const R = PARTES["6-respiros"], CENA = (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 1);
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Marcos. Capítulo 6.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.1, "risada"]], d: capa("MARCOS", 6, CENA) },
  ...trecho("mc-6-1-6", 1, 6, { tr: "luz", musica: "sereno" }),
  respiro(2.8, R[1].d, { k: 1, musica: "caminho", som: [[0.2, "passos"], [0.8, "passaros"]] }),
  ...trecho("mc-6-7-13", 7, 13),
  respiro(2.8, R[2].d, { k: 2, musica: "tenso", som: [[0.2, "vento"]] }),
  ...trecho("mc-6-14-29", 14, 29, { ajustes: { 5: { larga: [540, 650, 0.88] }, 7: { larga: [540, 650, 0.88] }, 47: { larga: [540, 650, 0.88] }, 58: { larga: [540, 740, 1.12] } } }),
  respiro(3, R[3].d, { k: 3, musica: "sereno", som: [[0.1, "agua"]] }),
  ...trecho("mc-6-30-34", 30, 33, { ajustes: { 2: { larga: [540, 650, 0.88] } } }),
  ...trecho("mc-6-34-44", 34, 44, { musica: "caminho", ajustes: { 42: { larga: [540, 660, 0.92] } } }),
  respiro(2.8, R[4].d, { k: 4, musica: "gloria", som: [[0.4, "risada"]] }),
  ...trecho("mc-6-45-52", 45, 52, { musica: "noite", ajustes: { 3: { lados: [["#ead6a6", 0, 1900]], larga: [540, 700, 0.95] } } }),
  respiro(2.8, R[5].d, { k: 5, musica: "caminho", som: [[0.1, "agua"], [0.5, "passaros"]] }),
  ...trecho("mc-6-53-56", 53, 56),
  fimDoCapitulo((t, d) => CENA(t + 2, d + 2, 540), "Continua no capítulo 7"),
];
