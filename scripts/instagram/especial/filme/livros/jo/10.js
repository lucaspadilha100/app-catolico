// partes: 10-redil 10-pastor 10-divisao 10-dedicacao 10-pedras 10-jordao 10-respiros
const R = PARTES["10-respiros"];
const CENA = (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 330);
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São João. Capítulo 10.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.2, "coro"]], d: capa("JOÃO", 10, CENA) },
  ...trecho("10-redil", 1, 6, { tr: "luz" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.3, "agua"], [1.4, "passaros"]] }),
  ...trecho("10-pastor", 7, 18),
  respiro(2.8, R[2].d, { k: 2, musica: "noite", som: [[0.4, "vento"]] }),
  ...trecho("10-divisao", 19, 21),
  respiro(3, R[3].d, { k: 3, som: [[0.2, "vento"], [1.2, "passos"]] }),
  ...trecho("10-dedicacao", 22, 30),
  ...trecho("10-pedras", 31, 38),
  ...trecho("10-jordao", 39, 39),
  respiro(2.6, R[4].d, { k: 4, som: [[0.3, "passos"], [0.8, "vento"]] }),
  ...trecho("10-jordao", 40, 42),
  fimDoCapitulo((t, d) => R[1].d(t, d), "Continua no capítulo 11"),
];
