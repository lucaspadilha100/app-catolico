// partes: 25-respiros 25-virgens 25-talentos 25-juizo ../lc/19-minas ../../roteiros/mt-25-31-46
const cena = (parte, frase) => { const p = PARTES[parte].find((q) => q.t === frase); if (!p) throw new Error(`sem a cena "${frase}" em ${parte}`); return p.d; };
// a cena que vem de outro lugar muda de lado (v), de enquadramento (z, y) e de luz (tom, k)
const varia = (d, { v, z = 1, y = 760, tom, k = 0.3 } = {}) => (t, du) => `<g transform="translate(540 ${y}) scale(${v ? -z : z} ${z}) translate(-540 ${-y})">${d(t, du)}</g>` + (tom ? multiplica(tom, k) : "");
for (const n of ["25-talentos", "25-juizo"]) PARTES[n] = PARTES[n].map(({ usa, ...p }) => (usa ? { ...p, d: varia(cena(usa[0], usa[1]), usa[2]) } : p));
const R = PARTES["25-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 25.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.2, "coro"]], d: capa("MATEUS", 25, (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("25-virgens", 1, 13),
  respiro(3, R[1].d, { k: 1, som: [[0.3, "vento"]] }),
  ...trecho("25-talentos", 14, 18),
  respiro(2.8, R[2].d, { k: 2, som: [[0.3, "passaros"]] }),
  ...trecho("25-talentos", 19, 30),
  ...trecho("25-juizo", 31, 40),
  respiro(3, R[3].d, { k: 3, som: [[0.3, "vento"]] }),
  ...trecho("25-juizo", 41, 46),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540, DEITADO ? 0 : 330), "Continua no capítulo 26"),
];
