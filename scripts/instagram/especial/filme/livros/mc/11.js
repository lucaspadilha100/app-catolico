// partes: 11-ramos 11-figueira 11-templo 11-autoridade 11-respiros
const R = PARTES["11-respiros"];
const MUSICA = { 0: "caminho", 25: "gloria", 39: "noite", 44: "caminho", 54: "tenso", 59: "sereno", 80: "gloria", 91: "noite", 99: "caminho", 107: "sereno", 124: "gloria" };
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Marcos. Capítulo 11.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.2, "coro"]], d: capa("MARCOS", 11, R[0].d) },
  ...trecho("11-ramos", 1, 11, { tr: "luz" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.4, "vento"]] }),
  ...trecho("11-figueira", 12, 14, { tr: "luz" }),
  ...trecho("11-templo", 15, 19, { tr: "luz" }),
  respiro(2.8, R[3].d, { k: 2, som: [[0.3, "passaros"], [1.4, "risada"]] }),
  ...trecho("11-figueira", 20, 26, { tr: "luz" }),
  respiro(3, R[4].d, { k: 3, musica: "caminho", som: [[1.1, "batida"], [1.7, "coro"]] }),
  ...trecho("11-autoridade", 27, 33, { ajustes: { 0: { musica: undefined } } }),
  respiro(2.8, R[2].d, { k: 4, som: [[0.3, "passos"], [0.9, "passaros"]] }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 12"),
].map((p, i) => ({ ...p, musica: MUSICA[i] }));
