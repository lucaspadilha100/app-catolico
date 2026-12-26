// partes: 3-deserto 3-frutos 3-depois 3-batismo 3-respiros ../lc/3-pregacao
const R = PARTES["3-respiros"];
const cena = (parte, frase) => { const p = PARTES[parte.split("/").pop()].find((q) => q.t === frase); if (!p) throw new Error(`sem a cena "${frase}" em ${parte}`); return p.d; };
for (const n of ["3-frutos", "3-depois"]) PARTES[n] = PARTES[n].map(({ usa, ...p }) => (usa ? { ...p, d: cena(...usa) } : p));
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 3.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.2, "agua"], [1.2, "coro"]], d: capa("MATEUS", 3, (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("3-deserto", 1, 4, { musica: "sereno", tr: "luz" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.4, "risada"]] }),
  ...trecho("3-deserto", 5, 6),
  respiro(2.8, R[2].d, { k: 2, som: [[0.3, "agua"], [1.2, "risada"]] }),
  ...trecho("3-frutos", 7, 10),
  ...trecho("3-depois", 11, 12),
  respiro(2.8, R[3].d, { k: 3, som: [[0.2, "passos"], [1.2, "passaros"]] }),
  ...trecho("3-batismo", 13, 15),
  respiro(3, R[4].d, { k: 4, som: [[0.5, "agua"], [1.6, "agua"]] }),
  ...trecho("3-batismo", 16, 17),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2), "Continua no capítulo 4"),
];
