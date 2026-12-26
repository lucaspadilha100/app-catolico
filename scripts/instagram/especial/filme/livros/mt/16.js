// partes: ../mc/8-sinal ../lc/12-fogo ../../roteiros/lc-11-29-32 ../mc/8-confissao ../mc/10-subida ../mc/8-cruz ../lc/9-cruz ../../roteiros/mt-16-13-19 16-respiros 16-sinal 16-fermento 16-pedro 16-cruz
const cena = (parte, frase) => { const p = PARTES[parte].find((q) => q.t === frase); if (!p) throw new Error(`sem a cena "${frase}" em ${parte}`); return p; };
for (const n of ["16-sinal", "16-fermento", "16-pedro", "16-cruz"]) PARTES[n] = PARTES[n].map(({ usa, g: _, ...p }) => { if (!usa) return p; const { d, larga, lados } = cena(...usa); return { ...(larga ? { larga } : {}), ...(lados ? { lados } : {}), ...p, d }; });
const R = PARTES["16-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 16.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.2, "passaros"], [1.2, "coro"]], d: capa("MATEUS", 16, (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 130)) },
  ...trecho("16-sinal", 1, 4, { musica: "caminho" }),
  respiro(3, R[1].d, { k: 1, som: [[0.7, "coro"]] }),
  ...trecho("16-fermento", 5, 12, { musica: "caminho" }),
  respiro(2.6, R[2].d, { k: 2, som: [[0.1, "agua"]] }),
  ...trecho("mt-16-13-19", 13, 19, { musica: "sereno" }).map((p) => (p.t === "Jesus lhe disse: “Bem-aventurado és tu," ? { ...p, d: R[5].d } : p)),
  respiro(3.8, R[3].d, { k: 3, musica: "gloria", som: [[0.2, "coro"]] }),
  ...trecho("16-pedro", 20, 23, {}),
  respiro(2.8, R[4].d, { k: 4, som: [[0.1, "passos"], [0.8, "passos"]] }),
  ...trecho("16-cruz", 24, 28, { musica: "caminho" }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2), "Continua no capítulo 17"),
];
const MUSICA = { "“Tu és o Cristo,": "gloria", "Também eu te digo: tu és Pedro,": "caminho", "e as portas do inferno": "tenso", "Eu te darei as chaves do Reino dos Céus.": "gloria" };
for (const p of planos) if (MUSICA[p.t]) p.musica = MUSICA[p.t];
