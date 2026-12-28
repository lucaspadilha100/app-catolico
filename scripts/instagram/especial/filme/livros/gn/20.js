// partes: 20-respiros 20-gerara 20-sonho 20-conversa 20-cura
const R20 = PARTES["20-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 20.", limpo: 1, musica: "sereno", pausa: 1, som: [[0.3, "coro"], [1.4, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 20", (t, d, x) => R20[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("20-gerara", 1, 2, { tr: "luz" }),
  respiro(2.6, R20[1].d, { k: 1, som: [[0.3, "vento"]] }),
  ...trecho("20-sonho", 3, 7, { tr: "luz" }),
  ...trecho("20-conversa", 8, 8, { tr: "luz" }),
  respiro(2.6, R20[2].d, { k: 2, som: [[0.3, "passaros"]] }),
  ...trecho("20-conversa", 9, 13, { tr: "luz" }),
  respiro(2.6, R20[3].d, { k: 3, som: [[0.3, "passos"], [1, "passos"]] }),
  ...trecho("20-cura", 14, 17, { tr: "luz" }),
  respiro(2.6, R20[4].d, { k: 4, som: [[0.3, "risada"]] }),
  ...trecho("20-cura", 18, 18, { tr: "luz" }),
  respiro(2.9, R20[5].d, { k: 5, som: [[0.3, "vento"]] }),
  fimDoCapitulo((t, d) => R20[5].d(t + 2.9, d + 2.9), "Continua no capítulo 21"),
];
