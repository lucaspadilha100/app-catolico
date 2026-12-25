// partes: 7-respiros ../../roteiros/mc-7-1-13 7-coracao 7-efata
const R = PARTES["7-respiros"], CENA = (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 1);
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Marcos. Capítulo 7.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.1, "risada"]], d: capa("MARCOS", 7, CENA) },
  ...trecho("mc-7-1-13", 1, 13, { tr: "luz", musica: "caminho", ajustes: { 31: { larga: [540, 650, 0.9] }, 37: { larga: [540, 650, 0.88] } } }),
  respiro(2.8, R[1].d, { k: 1, musica: "sereno", som: [[0.4, "agua"], [1.4, "passaros"]] }),
  ...trecho("7-coracao", 14, 23),
  respiro(2.8, R[2].d, { k: 2, som: [[0.2, "agua"]] }),
  ...trecho("7-efata", 24, 30),
  respiro(2.8, R[3].d, { k: 3, som: [[0.2, "risada"], [1.4, "agua"]] }),
  ...trecho("7-efata", 31, 31),
  respiro(2.8, R[4].d, { k: 4, som: [[0.2, "vento"]] }),
  ...trecho("7-efata", 32, 35),
  respiro(3, R[5].d, { k: 5, som: [[0.2, "passaros"], [1.4, "passaros"]] }),
  ...trecho("7-efata", 36, 37),
  fimDoCapitulo((t, d) => CENA(t + 2, d + 2, 540), "Continua no capítulo 8"),
];
