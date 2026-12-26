// partes: 11-doente 11-marta 11-choro 11-sepulcro 11-conselho 11-respiros
// capítulo 11 de João: Lázaro
const R = PARTES["11-respiros"];
const CENA = (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 330);
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São João. Capítulo 11.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.2, "coro"]], d: capa("JOÃO", 11, CENA) },
  ...trecho("11-doente", 1, 6, { tr: "luz" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.3, "vento"]] }),
  ...trecho("11-doente", 7, 16, { tr: "luz" }),
  respiro(2.8, R[2].d, { k: 2, som: [[0.3, "passaros"], [1.2, "vento"]] }),
  ...trecho("11-marta", 17, 27, { tr: "luz", musica: "sereno" }),
  ...trecho("11-choro", 28, 37, { tr: "luz" }),
  respiro(2.8, R[3].d, { k: 3, som: [[0.3, "vento"]] }),
  ...trecho("11-sepulcro", 38, 45, { tr: "luz" }),
  respiro(3, R[4].d, { k: 4, som: [[0.4, "passaros"]] }),
  ...trecho("11-conselho", 46, 54, { tr: "funde" }),
  respiro(2.8, R[5].d, { k: 5, som: [[0.3, "vento"]] }),
  ...trecho("11-conselho", 55, 57, { tr: "luz" }),
  fimDoCapitulo((t, d) => R[5].d(t, d), "Continua no capítulo 12"),
];
