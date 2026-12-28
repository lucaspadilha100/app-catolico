// partes: 1-respiros 1-chegada 1-obras 1-parteiras
const RE1 = PARTES["1-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 1.", limpo: 1, musica: "caminho", pausa: 1, som: [[0.3, "coro"], [1.2, "vento"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 1", (t, d, x) => RE1[0].d(t, d, x)) },
  ...trecho("1-chegada", 1, 7, { tr: "luz", musica: "sereno" }),
  respiro(3.2, RE1[1].d, { k: 1, tr: "funde", som: [[0.3, "agua"], [1.4, "passaros"]] }),
  ...trecho("1-obras", 8, 14, { tr: "luz", musica: "tenso" }),
  respiro(3.6, RE1[2].d, { k: 2, tr: "funde", musica: "noite" }),
  ...trecho("1-parteiras", 15, 17, { tr: "luz", musica: "tenso", ajustes: { 6: { musica: "sereno" } } }),
  respiro(3, RE1[3].d, { k: 3, tr: "funde" }),
  ...trecho("1-parteiras", 18, 21, { tr: "luz", musica: "caminho", ajustes: { 17: { musica: "gloria" } } }),
  ...trecho("1-parteiras", 22, 22, { tr: "luz", musica: "noite" }),
  respiro(4, RE1[4].d, { k: 4, tr: "funde", som: [[0.4, "vento"]] }),
  fimDoCapitulo((t, d) => RE1[4].d(t + 4, d + 4), "Continua no capítulo 2"),
];
