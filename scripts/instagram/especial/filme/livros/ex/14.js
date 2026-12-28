// partes: 14-respiros 14-mar 14-farao 14-medo 14-ordem 14-coluna 14-passagem 14-rodas 14-margem
const RE14 = PARTES["14-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 14.", limpo: 1, musica: "tenso", pausa: 1, som: [[0.3, "agua"], [1.4, "vento"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 14", (t, d, x) => RE14[0].d(t, d, x)) },
  ...trecho("14-mar", 1, 4, { tr: "luz", musica: "caminho" }),
  respiro(3.4, RE14[1].d, { k: 1, tr: "funde", som: [[0.4, "agua"], [1.6, "passaros"]] }),
  ...trecho("14-farao", 5, 9, { tr: "luz", musica: "tenso" }),
  respiro(3.2, RE14[2].d, { k: 2, tr: "funde", som: [[0.4, "vento"], [1.2, "batida"]] }),
  ...trecho("14-medo", 10, 12, { tr: "luz" }),
  ...trecho("14-medo", 13, 14, { tr: "luz", musica: "sereno" }),
  ...trecho("14-ordem", 15, 18, { tr: "luz", musica: "caminho" }),
  ...trecho("14-coluna", 19, 20, { tr: "luz", musica: "noite" }),
  ...trecho("14-passagem", 21, 22, { tr: "luz", musica: "gloria" }),
  respiro(4.6, RE14[3].d, { k: 3, tr: "funde", som: [[0.4, "agua"], [2, "agua"]] }),
  respiro(4.4, RE14[4].d, { k: 4, tr: "funde", som: [[0.4, "passos"], [1.6, "passos"], [2.6, "agua"]] }),
  ...trecho("14-rodas", 23, 25, { tr: "luz", musica: "tenso" }),
  ...trecho("14-rodas", 26, 28, { tr: "luz", musica: "noite" }),
  ...trecho("14-margem", 29, 29, { tr: "luz", musica: "gloria" }),
  ...trecho("14-margem", 30, 31, { tr: "luz", musica: "sereno" }),
  respiro(4, RE14[5].d, { k: 5, tr: "funde", som: [[0.4, "agua"], [1.6, "passaros"]] }),
  fimDoCapitulo((t, d) => RE14[5].d(t + 4, d + 4), "Continua no capítulo 15"),
];
