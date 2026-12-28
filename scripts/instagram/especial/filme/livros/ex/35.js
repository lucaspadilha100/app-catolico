// partes: 35-respiros 35-sabado 35-pedido 35-lista 35-ofertas 35-mestres
const RE35 = PARTES["35-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 35.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.0, "passos"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 35", (t, d, x) => RE35[0].d(t, d, x)) },
  ...trecho("35-sabado", 1, 3),
  respiro(3.4, RE35[1].d, { k: 1, tr: "funde", som: [[0.4, "passaros"]] }),
  ...trecho("35-pedido", 4, 9),
  ...trecho("35-lista", 10, 13),
  respiro(3.6, RE35[2].d, { k: 2, tr: "funde", som: [[0.5, "risada"]] }),
  ...trecho("35-lista", 14, 19),
  ...trecho("35-ofertas", 20, 24),
  respiro(3.8, RE35[3].d, { k: 3, tr: "funde", musica: "noite", som: [[0.4, "vento"]] }),
  ...trecho("35-ofertas", 25, 26, { musica: "sereno" }),
  respiro(3.8, RE35[4].d, { k: 4, tr: "funde", som: [[0.3, "passos"], [1.5, "risada"]] }),
  ...trecho("35-ofertas", 27, 29),
  ...trecho("35-mestres", 30, 35, { musica: "sereno" }),
  fimDoCapitulo((t, d) => RE35[5].d(t, d), "Continua no capítulo 36"),
];
