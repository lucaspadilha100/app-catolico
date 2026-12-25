// partes: 2-respiros 2-trigal ../../roteiros/mc-2-1-12 ../../roteiros/mc-2-13-17 ../../roteiros/mc-2-18-22 ../../roteiros/mc-2-23-28
const R = PARTES["2-respiros"], CENA = (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 1);
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Marcos. Capítulo 2.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.1, "risada"]], d: capa("MARCOS", 2, CENA) },
  ...trecho("mc-2-1-12", 1, 12, { tr: "luz", musica: "caminho", ajustes: { 15: { lados: [["#8a5a34", 100, 1400]] }, 30: { larga: [540, 660, 0.88] }, 34: { lados: [["#8a5a34", 100, 690]] }, 18: { musica: "tenso" }, 24: { musica: "sereno" }, 35: { musica: "gloria" } } }),
  respiro(3, R[1].d, { k: 1, musica: "caminho", som: [[0.2, "passaros"], [1.2, "risada"]] }),
  ...trecho("mc-2-13-17", 13, 17, { ajustes: { 12: { lados: [["#d9b27c", 100, 1400]] }, 15: { larga: [540, 660, 0.88] }, 17: { musica: "sereno" } } }),
  respiro(2.8, R[2].d, { k: 2, musica: "noite" }),
  ...trecho("mc-2-18-22", 18, 22, { ajustes: { 8: { musica: "caminho" } } }),
  respiro(2.8, PARTES["2-trigal"][0].d, { k: 3, som: [[0.1, "vento"], [0.6, "passaros"]] }),
  ...trecho("mc-2-23-28", 23, 28, { ajustes: { 9: { musica: "sereno" }, 13: { larga: [540, 700, 0.92] }, 17: { musica: "gloria" } } }),
  fimDoCapitulo((t, d) => CENA(t + 2, d + 2, 540), "Continua no capítulo 3"),
];
