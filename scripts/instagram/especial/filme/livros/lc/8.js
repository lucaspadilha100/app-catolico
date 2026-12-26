// partes: 8-caminho 8-semeador 8-lampada 8-tempestade 8-legiao 8-jairo 8-respiros
const R = PARTES["8-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Lucas. Capítulo 8.", limpo: 1, musica: "caminho", pausa: 0.9, som: [[0.2, "agua"], [1.2, "coro"]], d: capa("LUCAS", 8, (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("8-caminho", 1, 3, { tr: "luz" }),
  ...trecho("8-semeador", 4, 15),
  respiro(3, R[1].d, { k: 1, som: [[0.2, "agua"], [0.9, "passaros"], [1.5, "risada"]] }),
  ...trecho("8-lampada", 16, 21),
  respiro(2.8, R[2].d, { k: 2, som: [[0.3, "estouro"], [0.7, "estouro"], [1.1, "estouro"], [1.6, "risada"]] }),
  ...trecho("8-tempestade", 22, 25),
  respiro(2.8, R[3].d, { k: 3, som: [[0.1, "agua"], [0.8, "estouro"], [1.8, "agua"], [2, "risada"]] }),
  ...trecho("8-legiao", 26, 39),
  respiro(2.8, R[4].d, { k: 4, som: [[0.2, "passaros"], [1.2, "risada"]] }),
  ...trecho("8-jairo", 40, 48),
  respiro(2.8, R[5].d, { k: 5, som: [[0.2, "risada"], [0.8, "passaros"]] }),
  ...trecho("8-jairo", 49, 56),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2), "Continua no capítulo 9"),
];
