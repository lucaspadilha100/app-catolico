// partes: 4-respiros 4-vara 4-mao 4-boca 4-volta 4-noite 4-irmaos
const RE4 = PARTES["4-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 4.", limpo: 1, musica: "noite", pausa: 1, som: [[0.3, "coro"], [1.2, "vento"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 4", (t, d, x) => RE4[0].d(t, d, x)) },
  ...trecho("4-vara", 1, 5, { tr: "luz", musica: "noite" }),
  ...trecho("4-mao", 6, 9, { tr: "luz", musica: "sereno", ajustes: { 10: { musica: "tenso" } } }),
  ...trecho("4-boca", 10, 17, { tr: "luz", musica: "sereno", ajustes: { 4: { musica: "gloria" }, 12: { musica: "caminho" } } }),
  ...trecho("4-volta", 18, 18, { tr: "luz", musica: "caminho" }),
  respiro(3.4, RE4[1].d, { k: 1, tr: "funde", som: [[0.4, "vento"]] }),
  ...trecho("4-volta", 19, 20, { tr: "luz", musica: "caminho" }),
  respiro(3.6, RE4[2].d, { k: 1, tr: "funde", som: [[0.3, "passos"], [1.2, "passos"], [2.1, "passos"]] }),
  ...trecho("4-volta", 21, 23, { tr: "luz", musica: "tenso" }),
  ...trecho("4-noite", 24, 26, { tr: "luz", musica: "noite" }),
  ...trecho("4-irmaos", 27, 27, { tr: "luz", musica: "caminho" }),
  respiro(3.8, RE4[3].d, { k: 1, tr: "funde", som: [[0.4, "risada"], [1.6, "passaros"]] }),
  ...trecho("4-irmaos", 28, 31, { tr: "luz", musica: "caminho", ajustes: { 11: { musica: "gloria" } } }),
  fimDoCapitulo(RE4[4].d, "Continua no capítulo 5"),
];
