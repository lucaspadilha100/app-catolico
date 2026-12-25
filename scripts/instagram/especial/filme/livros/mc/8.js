// partes: 8-paes 8-sinal 8-cego 8-confissao 8-cruz 8-respiros
const R = PARTES["8-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Marcos. Capítulo 8.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.2, "coro"]], d: capa("MARCOS", 8, R[0].d) },
  ...trecho("8-paes", 1, 10, { tr: "luz" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.3, "agua"], [1.4, "passaros"]] }),
  ...trecho("8-sinal", 11, 21),
  respiro(3, R[2].d, { k: 2, som: [[0.3, "agua"]] }),
  ...trecho("8-cego", 22, 26),
  respiro(2.8, R[3].d, { k: 3, musica: "caminho", som: [[0.2, "passos"], [1.3, "passaros"]] }),
  ...trecho("8-confissao", 27, 33, { ajustes: { 0: { musica: undefined } } }),
  respiro(2.8, R[4].d, { k: 4, musica: "sereno", som: [[0.3, "passaros"]] }),
  ...trecho("8-cruz", 34, 38, { ajustes: { 0: { musica: undefined } } }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 9"),
];
