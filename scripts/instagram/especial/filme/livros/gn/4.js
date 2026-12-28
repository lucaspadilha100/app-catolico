// partes: 4-respiros 4-irmaos 4-porta 4-voz 4-sinal 4-cidade 4-set
const R4 = PARTES["4-respiros"], I4 = trecho("4-irmaos", 1, 5, { tr: "luz", musica: "sereno" });
const VZ4 = trecho("4-voz", 9, 12, { tr: "luz" }), P4 = trecho("4-porta", 6, 8, { tr: "luz" });
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 4.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.4, "passaros"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 4", (t, d, x) => R4[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...I4.slice(0, 5),
  respiro(2.8, R4[1].d, { k: 1, som: [[0.2, "risada"], [0.9, "passos"], [1.7, "risada"]] }),
  ...I4.slice(5),
  ...P4,
  respiro(3.4, R4[2].d, { k: 2, som: [[0.4, "vento"]] }),
  ...VZ4.slice(0, 2),
  respiro(2.8, R4[3].d, { k: 3, som: [[0.5, "vento"]] }),
  ...VZ4.slice(2),
  ...trecho("4-sinal", 13, 16, { tr: "luz" }),
  ...trecho("4-cidade", 17, 19, { tr: "luz" }),
  respiro(2.7, R4[4].d, { k: 4, som: [[0.3, "passaros"], [1.2, "passos"]] }),
  ...trecho("4-cidade", 20, 24, { tr: "luz" }),
  ...trecho("4-set", 25, 26, { tr: "luz", musica: "sereno" }),
  respiro(2.8, R4[5].d, { k: 5, som: [[0.4, "coro"]] }),
  fimDoCapitulo((t, d) => R4[5].d(t + 2.8, d + 2.8), "Continua no capítulo 5"),
];
planos.find((p) => p.t.startsWith("“Onde está teu")).pausa = 1.5;
planos.find((p) => p.t === "e o matou.").pausa = 0.9;
