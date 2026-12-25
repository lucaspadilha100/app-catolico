// partes: 10-respiros 10-matrimonio 10-criancas 10-rico 10-subida 10-bartimeu
const R = PARTES["10-respiros"];
const CENA = (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 405);
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Marcos. Capítulo 10.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.2, "risada"]], d: capa("MARCOS", 10, CENA) },
  ...trecho("10-matrimonio", 1, 12, { tr: "luz" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.3, "passos"], [1.3, "risada"]] }),
  ...trecho("10-criancas", 13, 16),
  respiro(2.8, R[2].d, { k: 2, som: [[0.2, "passos"], [0.8, "risada"]] }),
  ...trecho("10-rico", 17, 31),
  respiro(2.8, R[3].d, { k: 3, som: [[0.2, "vento"], [1, "passos"]] }),
  ...trecho("10-subida", 32, 34),
  respiro(2.8, R[4].d, { k: 4, som: [[0.3, "vento"]] }),
  ...trecho("10-subida", 35, 45),
  respiro(2.8, R[5].d, { k: 5, som: [[0.2, "passaros"], [1.2, "passos"]] }),
  ...trecho("10-bartimeu", 46, 52),
  fimDoCapitulo((t, d) => CENA(t + 2, d + 2, 540), "Continua no capítulo 11"),
];
