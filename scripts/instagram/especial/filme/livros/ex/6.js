// partes: 6-respiros 6-promessa 6-casas
const RE6 = PARTES["6-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 6.", limpo: 1, musica: "noite", pausa: 1, som: [[0.3, "coro"], [1.2, "vento"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 6", (t, d, x) => RE6[0].d(t, d, x)) },
  ...trecho("6-promessa", 1, 5, { tr: "luz", musica: "gloria" }),
  ...trecho("6-promessa", 6, 8, { tr: "luz", musica: "gloria" }),
  respiro(3.8, RE6[1].d, { k: 1, tr: "funde", musica: "sereno", som: [[0.4, "passaros"], [1.8, "risada"]] }),
  ...trecho("6-promessa", 9, 9, { tr: "luz", musica: "tenso" }),
  respiro(3.6, RE6[2].d, { k: 1, tr: "funde", musica: "noite", som: [[0.5, "vento"]] }),
  ...trecho("6-promessa", 10, 12, { tr: "luz", musica: "noite" }),
  ...trecho("6-promessa", 13, 13, { tr: "luz", musica: "caminho" }),
  respiro(3.4, RE6[3].d, { k: 1, tr: "funde", musica: "sereno", som: [[0.4, "risada"]] }),
  ...trecho("6-casas", 14, 19, { tr: "luz", musica: "sereno" }),
  ...trecho("6-casas", 20, 25, { tr: "luz", musica: "caminho" }),
  ...trecho("6-casas", 26, 28, { tr: "luz", musica: "gloria" }),
  ...trecho("6-casas", 29, 30, { tr: "luz", musica: "noite" }),
  fimDoCapitulo(RE6[4].d, "Continua no capítulo 7"),
];
