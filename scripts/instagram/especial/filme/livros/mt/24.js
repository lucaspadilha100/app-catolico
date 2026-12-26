// partes: ../mc/13-templo ../mc/13-dores ../mc/13-prova ../mc/13-gloria ../mc/13-porteiro ../lc/21-fim ../lc/17-reino ../lc/17-dias ../lc/12-vigia ../lc/13-porta 24-respiros 24-dores 24-vinda 24-vigiai
const cena = (parte, frase) => { const p = PARTES[parte].find((q) => q.t === frase); if (!p) throw new Error(`sem a cena "${frase}" em ${parte}`); return p; };
for (const n of ["24-dores", "24-vinda", "24-vigiai"]) PARTES[n] = PARTES[n].map(({ usa, g: _, ...p }) => { if (!usa) return p; const { d, larga, lados } = cena(...usa); return { ...(larga ? { larga } : {}), ...(lados ? { lados } : {}), ...p, d }; });
const R = PARTES["24-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 24.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.2, "passaros"], [1.2, "coro"]], d: capa("MATEUS", 24, (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 130)) },
  ...trecho("24-dores", 1, 8, { musica: "caminho" }),
  respiro(3, R[1].d, { k: 1 }),
  ...trecho("24-dores", 9, 14, {}),
  respiro(3.2, R[2].d, { k: 2, som: [[0.3, "coro"]] }),
  ...trecho("24-vinda", 15, 31, {}),
  ...trecho("24-vigiai", 32, 36, {}),
  respiro(3, R[3].d, { k: 3, som: [[0.4, "passaros"]] }),
  ...trecho("24-vigiai", 37, 51, {}),
  respiro(3.4, R[4].d, { k: 4, musica: "gloria", som: [[0.2, "passos"], [0.8, "coro"]] }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2), "Continua no capítulo 25"),
];
