// partes: 11-respiros 11-cadeia 11-profeta 11-praca 11-ais 11-vinde ../lc/7-joao ../lc/10-setenta ../lc/10-volta
const R = PARTES["11-respiros"];
// a cena que já existe noutro Evangelho entra pela frase exata
const cena = (parte, frase) => { const p = PARTES[parte].find((q) => q.t === frase); if (!p) throw new Error(`sem a cena "${frase}" em ${parte}`); return p.d; };
for (const n of ["11-cadeia", "11-profeta", "11-praca", "11-ais", "11-vinde"]) PARTES[n] = PARTES[n].map(({ usa, ...p }) => (usa ? { ...p, d: cena(...usa) } : p));
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 11.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [0.6, "passaros"], [1.1, "coro"]], d: capa("MATEUS", 11, (t, d, x) => R[0].d(t, d, x)) },
  ...trecho("11-cadeia", 1, 1), respiro(2.8, R[1].d, { k: 1, som: [[0.5, "passaros"]] }),
  ...trecho("11-cadeia", 2, 6), respiro(2.8, R[2].d, { k: 2, som: [[0.2, "agua"], [0.8, "vento"]] }),
  ...trecho("11-profeta", 7, 15), respiro(2.8, R[3].d, { k: 3, som: [[0.4, "passos"]] }),
  ...trecho("11-praca", 16, 19), respiro(2.8, R[4].d, { k: 4, som: [[0.2, "agua"]] }),
  ...trecho("11-ais", 20, 24), respiro(2.8, R[5].d, { k: 5, som: [[0.4, "passaros"]] }),
  ...trecho("11-vinde", 25, 30),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 12"),
];
