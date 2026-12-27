// partes: 3-respiros 3-porta 3-povo 3-negastes 3-moises
const R = PARTES["3-respiros"];
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 3.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.2, "passaros"], [1.2, "risada"]], d: capaDeAtos(3, (t, d, x) => R[0].d(t, d, DEITADO ? 0 : 225, x)) },
  ...trecho("3-porta", 1, 2, { tr: "luz" }),
  respiro(2.7, R[1].d, { k: 1, som: [[0.2, "passaros"], [1.2, "passos"]] }),
  ...trecho("3-porta", 3, 8, { tr: "luz" }),
  respiro(2.7, R[2].d, { k: 2, som: [[0.3, "passaros"]] }),
  ...trecho("3-povo", 9, 12, { tr: "luz" }),
  ...trecho("3-negastes", 13, 16),
  respiro(2.7, R[3].d, { k: 3, som: [[0.2, "risada"], [0.7, "batida"]] }),
  ...trecho("3-negastes", 17, 18),
  ...trecho("3-moises", 19, 24),
  respiro(2.8, R[4].d, { k: 4, musica: "noite", som: [[0.3, "vento"]] }),
  ...trecho("3-moises", 25, 26, { tr: "luz" }),
  respiro(2.8, R[5].d, { k: 5, som: [[0.2, "passos"], [1, "risada"]] }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2), "Continua no capítulo 4"),
];
