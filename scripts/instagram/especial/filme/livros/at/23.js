// partes: 23-respiros 23-conselho 23-discordia 23-cilada 23-sobrinho 23-escolta 23-cesareia
const R23 = PARTES["23-respiros"];
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 23.", limpo: 1, musica: "noite", pausa: 1, som: [[0.3, "vento"], [0.9, "passos"]], d: capaDeAtos(23, (t, d, x) => R23[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("23-conselho", 1, 5),
  respiro(2.8, R23[1].d, { k: 1, som: [[0.5, "passaros"]] }),
  ...trecho("23-conselho", 6, 6),
  ...trecho("23-discordia", 7, 11),
  respiro(3, R23[2].d, { k: 2, som: [[0.5, "vento"]] }),
  ...trecho("23-cilada", 12, 16),
  ...trecho("23-sobrinho", 17, 22),
  respiro(2.8, R23[3].d, { k: 3, som: [[0.3, "passos"], [1.1, "risada"]] }),
  ...trecho("23-escolta", 23, 25),
  respiro(2.8, R23[4].d, { k: 4, som: [[0.4, "vento"]] }),
  ...trecho("23-escolta", 26, 30),
  respiro(2.8, R23[5].d, { k: 5, som: [[0.6, "papel"], [1.4, "risada"]] }),
  ...trecho("23-cesareia", 31, 35),
  fimDoCapitulo((t, d) => R23[6].d(t + 1, d + 2), "Continua no capítulo 24"),
];
