// partes: 16-respiros 16-chamado 16-visao 16-lidia 16-moca 16-prisao 16-carcereiro 16-partida
const R16 = PARTES["16-respiros"];
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 16.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "vento"], [1.2, "coro"]], d: capaDeAtos(16, (t, d, x) => R16[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("16-chamado", 1, 5),
  ...trecho("16-visao", 6, 8),
  respiro(2.8, R16[1].d, { k: 1, musica: "noite", som: [[0.3, "agua"], [1.1, "agua"]] }),
  ...trecho("16-visao", 9, 12),
  ...trecho("16-lidia", 13, 15),
  respiro(2.8, R16[2].d, { k: 2, som: [[0.3, "vento"], [1, "risada"]] }),
  ...trecho("16-moca", 16, 18),
  ...trecho("16-prisao", 19, 25),
  ...trecho("16-carcereiro", 26, 34),
  respiro(2.8, R16[4].d, { k: 4, som: [[0.4, "coro"]] }),
  respiro(2.8, R16[3].d, { k: 3, musica: "caminho", som: [[0.3, "passaros"]] }),
  ...trecho("16-partida", 35, 40),
  fimDoCapitulo((t, d) => R16[5].d(t + 1, d + 2), "Continua no capítulo 17"),
];
