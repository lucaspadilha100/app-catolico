// partes: 15-pilatos 15-coroa 15-caminho 15-cruz 15-morte 15-sepultura 15-respiros
const R = PARTES["15-respiros"], CENA = (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 330);
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Marcos. Capítulo 15.", limpo: 1, musica: "noite", pausa: 0.9, som: [[0.2, "vento"], [1.1, "coro"]], d: capa("MARCOS", 15, CENA) },
  ...trecho("15-pilatos", 1, 5),
  respiro(2.8, R[1].d, { k: 1, som: [[0.3, "vento"], [1.2, "passaros"]] }),
  ...trecho("15-pilatos", 6, 15),
  respiro(3, R[2].d, { k: 2, musica: "noite", som: [[0.3, "vento"]] }),
  ...trecho("15-coroa", 16, 20),
  ...trecho("15-caminho", 21, 23),
  respiro(2.8, R[3].d, { k: 3, som: [[0.3, "vento"]] }),
  ...trecho("15-cruz", 24, 32),
  ...trecho("15-morte", 33, 37),
  respiro(3.8, R[4].d, { k: 4 }),
  ...trecho("15-morte", 38, 41),
  respiro(2.8, R[5].d, { k: 5, som: [[0.3, "vento"]] }),
  ...trecho("15-sepultura", 42, 47),
  fimDoCapitulo((t, d) => R[6].d(t, d), "Continua no capítulo 16"),
];
