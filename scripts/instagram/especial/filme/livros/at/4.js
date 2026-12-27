// partes: 4-respiros 4-conselho 4-ameaca 4-oracao 4-comum
const R = PARTES["4-respiros"];
const CAPA4 = (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 330);
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 4.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.2, "passaros"], [1.2, "coro"]], d: capaDeAtos(4, CAPA4) },
  ...trecho("4-conselho", 1, 3, { musica: "caminho", tr: "luz" }),
  respiro(2.8, R[1].d, { k: 1, musica: "noite", som: [[0.3, "coro"]] }),
  ...trecho("4-conselho", 4, 12),
  ...trecho("4-ameaca", 13, 15),
  respiro(2.8, R[2].d, { k: 2, som: [[0.2, "passos"], [1.6, "risada"]] }),
  ...trecho("4-ameaca", 16, 22),
  respiro(2.8, R[3].d, { k: 3, som: [[0.1, "passos"], [0.9, "risada"]] }),
  ...trecho("4-oracao", 23, 31),
  respiro(2.8, R[4].d, { k: 4, musica: "sereno", som: [[0.6, "risada"]] }),
  ...trecho("4-comum", 32, 37),
  respiro(2.8, R[5].d, { k: 5, musica: "noite", som: [[0.3, "vento"]] }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2), "Continua no capítulo 5"),
];
