// partes: ../ss/quinta-prisao ../ss/sexta1-casa ../ss/sexta1-pedro ../ss/sexta1-pilatos 18-horto 18-anas 18-pilatos 18-respiros
const R = PARTES["18-respiros"];
const cena = (parte, frase) => { const p = PARTES[parte].find((q) => q.t === frase); if (!p) throw new Error(`sem a cena "${frase}" em ${parte}`); return p.d; };
for (const n of ["18-horto", "18-anas", "18-pilatos"]) PARTES[n] = PARTES[n].map(({ usa, ...p }) => (usa ? { ...p, d: cena(...usa) } : p));
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São João. Capítulo 18.", limpo: 1, musica: "noite", pausa: 0.9, som: [[0.2, "vento"], [1.2, "coro"]], d: capa("JOÃO", 18, (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 375)) },
  ...trecho("18-horto", 1, 3, { tr: "luz" }),
  respiro(2.6, R[1].d, { k: 1, som: [[0.3, "vento"]] }),
  ...trecho("18-horto", 4, 9, { musica: "tenso" }),
  ...trecho("18-horto", 10, 11),
  respiro(2.6, R[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...trecho("18-anas", 12, 14, { musica: "noite" }),
  respiro(2.6, R[3].d, { k: 3, som: [[0.4, "vento"]] }),
  ...trecho("18-anas", 15, 18),
  respiro(2.6, R[4].d, { k: 4, som: [[0.4, "vento"]] }),
  ...trecho("18-anas", 19, 24, { musica: "sereno" }),
  ...trecho("18-anas", 25, 27, { musica: "noite" }),
  respiro(3.4, R[5].d, { k: 5, som: [[0.5, "vento"]] }),
  ...trecho("18-pilatos", 28, 32, { tr: "luz", musica: "tenso" }),
  ...trecho("18-pilatos", 33, 38, { musica: "sereno" }),
  ...trecho("18-pilatos", 39, 40, { musica: "tenso" }),
  respiro(3, R[6].d, { k: 6, musica: "sereno", som: [[0.4, "vento"]] }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 19"),
];
