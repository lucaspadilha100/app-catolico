// partes: 13-respiros 13-dia 13-azimos 13-filhos 13-caminho
const RE13 = PARTES["13-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 13.", limpo: 1, musica: "sereno", pausa: 1, som: [[0.3, "vento"], [1.4, "coro"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 13", (t, d, x) => RE13[0].d(t, d, x)) },
  ...trecho("13-dia", 1, 2, { tr: "luz" }),
  respiro(3.4, RE13[1].d, { k: 1, tr: "funde", som: [[0.6, "passaros"]] }),
  ...trecho("13-dia", 3, 4, { tr: "luz", musica: "caminho" }),
  ...trecho("13-azimos", 5, 7, { tr: "luz", musica: "gloria" }),
  ...trecho("13-azimos", 8, 10, { tr: "luz", musica: "sereno" }),
  respiro(3.2, RE13[2].d, { k: 2, tr: "funde", som: [[0.3, "vento"], [1.2, "passaros"]] }),
  ...trecho("13-filhos", 11, 13, { tr: "luz", musica: "caminho" }),
  ...trecho("13-filhos", 14, 14, { tr: "luz", musica: "sereno" }),
  ...trecho("13-filhos", 15, 15, { tr: "luz", musica: "noite" }),
  ...trecho("13-filhos", 16, 16, { tr: "luz", musica: "gloria" }),
  respiro(3.6, RE13[3].d, { k: 3, tr: "funde", musica: "noite", som: [[0.4, "vento"]] }),
  ...trecho("13-caminho", 17, 18, { tr: "luz", musica: "caminho" }),
  ...trecho("13-caminho", 19, 19, { tr: "luz", musica: "sereno" }),
  respiro(3.6, RE13[4].d, { k: 4, tr: "funde", som: [[0.4, "passos"], [1.3, "passos"]] }),
  ...trecho("13-caminho", 20, 20, { tr: "luz", musica: "caminho" }),
  ...trecho("13-caminho", 21, 22, { tr: "luz", musica: "gloria" }),
  respiro(3.8, RE13[5].d, { k: 5, tr: "funde", som: [[0.4, "vento"]] }),
  fimDoCapitulo((t, d) => RE13[5].d(t + 3.8, d + 3.8), "Continua no capítulo 14"),
];
