// partes: 4-respiros ../../roteiros/mc-4-1-20 ../../roteiros/mc-4-21-25 ../../roteiros/mc-4-26-34 ../../roteiros/mc-4-35-41
const R = PARTES["4-respiros"], CENA = (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 1);
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Marcos. Capítulo 4.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "agua"], [1.1, "risada"]], d: capa("MARCOS", 4, CENA) },
  ...trecho("mc-4-1-20", 1, 9, { tr: "luz", musica: "caminho" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.2, "passos"], [0.8, "passaros"]] }),
  ...trecho("mc-4-1-20", 10, 20, { musica: "noite" }),
  respiro(2.8, R[2].d, { k: 2 }),
  ...trecho("mc-4-21-25", 21, 25, { musica: "sereno" }),
  respiro(2.8, R[3].d, { k: 3, musica: "caminho", som: [[0.2, "passaros"]] }),
  ...trecho("mc-4-26-34", 26, 34),
  respiro(2.8, R[4].d, { k: 4, musica: "sereno", som: [[0.1, "agua"]] }),
  ...trecho("mc-4-35-41", 35, 41, { ajustes: { 3: { larga: [420, 740, 1.2] } } }),
  fimDoCapitulo((t, d) => CENA(t + 2, d + 2, 540), "Continua no capítulo 5"),
];
