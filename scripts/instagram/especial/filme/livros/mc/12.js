// partes: 12-vinhateiros 12-cesar 12-vivos 12-mandamento 12-escribas 12-viuva 12-respiros
const R = PARTES["12-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Marcos. Capítulo 12.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.2, "coro"]], d: capa("MARCOS", 12, R[0].d) },
  ...trecho("12-vinhateiros", 1, 12, { tr: "luz" }),
  respiro(2.8, R[1].d, { k: 1, musica: "caminho", som: [[1.1, "passaros"], [1.6, "risada"]] }),
  ...trecho("12-cesar", 13, 17),
  respiro(2.8, R[2].d, { k: 2, som: [[0.3, "passos"], [1.2, "passaros"]] }),
  ...trecho("12-vivos", 18, 27),
  respiro(2.8, R[3].d, { k: 3, musica: "caminho", som: [[0.4, "risada"], [1.4, "passos"]] }),
  ...trecho("12-mandamento", 28, 34),
  respiro(2.8, R[4].d, { k: 4, musica: "sereno", som: [[0.3, "passaros"]] }),
  ...trecho("12-escribas", 35, 40),
  respiro(3, R[5].d, { k: 5, musica: "sereno", som: [[0.3, "vento"], [1, "passos"]] }),
  ...trecho("12-viuva", 41, 44),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 13"),
];
