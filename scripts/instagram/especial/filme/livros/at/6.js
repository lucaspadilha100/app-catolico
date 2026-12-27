// partes: 6-respiros 6-sete 6-estevao
const R = PARTES["6-respiros"];
const CAPA6 = (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 330);
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 6.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.2, "passaros"], [1.2, "coro"]], d: capaDeAtos(6, CAPA6) },
  ...trecho("6-sete", 1, 4),
  respiro(2.8, R[2].d, { k: 1, musica: "caminho", som: [[1.5, "passaros"]] }),
  ...trecho("6-sete", 5, 6),
  respiro(2.8, R[1].d, { k: 2, musica: "caminho", som: [[0.4, "risada"]] }),
  ...trecho("6-estevao", 7, 8),
  respiro(2.8, R[3].d, { k: 3, musica: "noite", som: [[0.2, "passos"]] }),
  ...trecho("6-estevao", 9, 15),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2), "Continua no capítulo 7"),
];
