// partes: 5-respiros 5-farao 5-ordem 5-peso
const RE5 = PARTES["5-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 5.", limpo: 1, musica: "caminho", pausa: 1, som: [[0.3, "coro"], [1.2, "vento"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 5", (t, d, x) => RE5[0].d(t, d, x)) },
  ...trecho("5-farao", 1, 5, { tr: "luz", musica: "caminho", ajustes: { 4: { musica: "tenso" } } }),
  ...trecho("5-ordem", 6, 12, { tr: "luz", musica: "tenso" }),
  respiro(3.6, RE5[1].d, { k: 1, tr: "funde", musica: "caminho", som: [[0.4, "passaros"], [1.6, "risada"]] }),
  ...trecho("5-peso", 13, 14, { tr: "luz", musica: "tenso" }),
  respiro(4, RE5[2].d, { k: 1, tr: "funde", musica: "noite", som: [[0.8, "agua"]] }),
  ...trecho("5-peso", 15, 21, { tr: "luz", musica: "tenso" }),
  ...trecho("5-peso", 22, 23, { tr: "luz", musica: "noite" }),
  respiro(3.8, RE5[3].d, { k: 1, tr: "funde", musica: "sereno", som: [[0.4, "vento"]] }),
  fimDoCapitulo((t, d) => RE5[3].d(t + 3.8, d + 3.8), "Continua no capítulo 6"),
];
