// partes: ../mc/12-viuva ../mc/13-templo ../mc/13-dores ../mc/13-prova ../mc/13-gloria ../mc/13-porteiro 21-respiros 21-viuva 21-fim 21-cerco 21-gloria 21-vigiai
const cena = (parte, frase) => { const p = PARTES[parte].find((q) => q.t === frase); if (!p) throw new Error(`sem a cena "${frase}" em ${parte}`); return p; };
for (const n of ["21-viuva", "21-fim", "21-cerco", "21-gloria", "21-vigiai"]) PARTES[n] = PARTES[n].map(({ usa, ...p }) => { if (!usa) return p; const { d, larga, lados } = cena(...usa); return { ...(larga ? { larga } : {}), ...(lados ? { lados } : {}), ...p, d }; });
const R = PARTES["21-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Lucas. Capítulo 21.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [0.6, "passaros"], [1.1, "coro"]], d: capa("LUCAS", 21, R[0].d) },
  ...trecho("21-viuva", 1, 4),
  respiro(2.4, R[1].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("21-fim", 5, 11),
  respiro(2.6, R[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...trecho("21-fim", 12, 19),
  respiro(2.6, R[3].d, { k: 3, som: [[0.3, "passaros"]] }),
  ...trecho("21-cerco", 20, 24),
  ...trecho("21-gloria", 25, 28),
  respiro(3, R[4].d, { k: 4, som: [[0.3, "coro"]] }),
  ...trecho("21-gloria", 29, 33),
  respiro(2.4, R[5].d, { k: 5, som: [[0.3, "passaros"]] }),
  ...trecho("21-vigiai", 34, 36),
  respiro(2.4, R[6].d, { k: 6, som: [[0.3, "vento"]] }),
  ...trecho("21-vigiai", 37, 38),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 22"),
];
