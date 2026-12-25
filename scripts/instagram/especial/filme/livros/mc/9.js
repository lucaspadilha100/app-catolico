// partes: 9-respiros 9-elias 9-menino 9-maior 9-sal ../../roteiros/mc-9-2-10
const R = PARTES["9-respiros"];
const CENA = (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 330);
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Marcos. Capítulo 9.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.2, "risada"]], d: capa("MARCOS", 9, CENA) },
  ...trecho("9-elias", 1, 1, { tr: "luz" }),
  ...trecho("mc-9-2-10", 2, 10, { musica: "sereno" }),
  ...trecho("9-elias", 11, 13),
  respiro(2.8, R[1].d, { k: 1, som: [[0.2, "vento"], [1.2, "passos"]] }),
  ...trecho("9-menino", 14, 27),
  respiro(2.8, R[2].d, { k: 2, som: [[0.2, "passos"], [1.1, "risada"]] }),
  ...trecho("9-menino", 28, 29),
  respiro(2.6, R[3].d, { k: 3 }),
  ...trecho("9-maior", 30, 32),
  respiro(2.6, R[4].d, { k: 4, som: [[0.2, "agua"], [1.2, "passaros"]] }),
  ...trecho("9-maior", 33, 41),
  respiro(2.8, R[5].d, { k: 5, som: [[0.3, "risada"]] }),
  ...trecho("9-sal", 42, 50),
  fimDoCapitulo((t, d) => CENA(t + 2, d + 2, 540), "Continua no capítulo 10"),
];
