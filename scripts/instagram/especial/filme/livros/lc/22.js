// partes: ../mc/14-betania ../mc/14-ceia ../mc/14-getsemani ../mc/14-prisao ../mc/14-sinedrio ../ss/quarta-moedas ../ss/quinta-ceia ../ss/quinta-horto ../ss/quinta-prisao ../ss/sexta1-casa ../ss/sexta1-pedro ../ss/sexta1-judas 22-respiros 22-judas 22-preparo 22-ceia 22-servir 22-pedro 22-horto 22-prisao 22-conselho
const cena = (parte, frase) => { const p = PARTES[parte].find((q) => q.t === frase); if (!p) throw new Error(`sem a cena "${frase}" em ${parte}`); return p; };
for (const n of ["22-judas", "22-preparo", "22-ceia", "22-servir", "22-pedro", "22-horto", "22-prisao", "22-conselho"]) PARTES[n] = PARTES[n].map(({ usa, ...p }) => { if (!usa) return p; const { d, larga, lados } = cena(...usa); return { ...(larga ? { larga } : {}), ...(lados ? { lados } : {}), ...p, d }; });
const calado = (l) => l.map(({ silencio, ...p }) => (silencio ? { ...p, pausa: silencio } : p));
const R = PARTES["22-respiros"];
const planos = calado([
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Lucas. Capítulo 22.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.1, "coro"]], d: capa("LUCAS", 22, R[0].d) },
  ...trecho("22-judas", 1, 6),
  respiro(2.6, R[1].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("22-preparo", 7, 13),
  respiro(2.4, R[2].d, { k: 2 }),
  ...trecho("22-ceia", 14, 23),
  respiro(2.6, R[3].d, { k: 3, som: [[0.3, "vento"]] }),
  ...trecho("22-servir", 24, 30),
  ...trecho("22-pedro", 31, 38),
  respiro(2.8, R[4].d, { k: 4, som: [[0.3, "vento"]] }),
  ...trecho("22-horto", 39, 46),
  respiro(2.4, R[5].d, { k: 5, som: [[0.3, "vento"], [0.6, "passos"]] }),
  ...trecho("22-prisao", 47, 54),
  ...trecho("sexta1-pedro", 55, 62).map(({ musica, ...p }) => (musica === "noite" ? { ...p, musica } : p)),
  ...trecho("22-conselho", 63, 65),
  respiro(2.6, R[6].d, { k: 6, som: [[0.3, "passaros"]] }),
  ...trecho("22-conselho", 66, 71),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 23"),
]);
