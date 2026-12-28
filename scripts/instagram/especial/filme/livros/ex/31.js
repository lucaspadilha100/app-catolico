// partes: 31-respiros 31-artistas 31-obras 31-sabado 31-tabuas
const RE31 = PARTES["31-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 31.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.0, "vento"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 31", (t, d, x) => RE31[0].d(t, d, x)) },
  ...trecho("31-artistas", 1, 2),
  respiro(3.6, RE31[1].d, { k: 1, tr: "funde", som: [[0.4, "batida"], [1.4, "risada"]] }),
  ...trecho("31-artistas", 3, 6),
  respiro(3.6, RE31[2].d, { k: 2, tr: "funde", som: [[0.4, "vento"], [1.6, "risada"]] }),
  ...trecho("31-obras", 7, 11),
  respiro(3.8, RE31[3].d, { k: 3, tr: "funde", musica: "noite", som: [[0.4, "vento"]] }),
  ...trecho("31-sabado", 12, 15),
  respiro(3.6, RE31[4].d, { k: 4, tr: "funde", som: [[0.4, "risada"], [1.4, "passaros"]] }),
  ...trecho("31-sabado", 16, 17),
  ...trecho("31-tabuas", 18, 18),
  fimDoCapitulo((t, d) => RE31[5].d(t, d), "Continua no capítulo 32"),
];
