// partes: 27-respiros 27-judas 27-pilatos 27-coroa 27-cruz 27-morte 27-sepultura ../ss/sexta1-judas ../ss/sexta1-pilatos ../ss/sexta1-povo ../ss/sexta1-homem ../mc/15-pilatos ../mc/15-coroa ../ss/sexta2-caminho ../ss/sexta2-cruz ../ss/sexta2-morte ../ss/sabado-sepultura ../ss/sabado-guarda ../mc/15-caminho ../mc/15-cruz ../mc/15-morte ../mc/15-sepultura
const cena = (parte, frase) => { const p = PARTES[parte].find((q) => q.t === frase); if (!p) throw new Error(`sem a cena "${frase}" em ${parte}`); return p.d; };
// a cena que vem de outro capítulo muda de lado (v), de enquadramento (z, y) e de luz (tom, k)
const varia = (d, { v, z = 1, y = 760, tom, k = 0.3 } = {}) => (t, du) => `<g transform="translate(540 ${y}) scale(${v ? -z : z} ${z}) translate(-540 ${-y})">${d(t, du)}</g>` + (tom ? multiplica(tom, k) : "");
const pausado = (p) => (p.silencio ? { ...p, pausa: p.silencio } : p);
for (const n of ["27-judas", "27-pilatos", "27-coroa", "27-cruz", "27-morte", "27-sepultura"]) PARTES[n] = PARTES[n].map(({ usa, ...p }) => (usa ? { ...p, d: varia(cena(usa[0], usa[1]), usa[2]) } : p));
const parte = (...a) => trecho(...a).map(pausado);
const R = PARTES["27-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 27.", limpo: 1, musica: "noite", pausa: 0.9, som: [[0.2, "vento"], [1.2, "coro"]], d: capa("MATEUS", 27, (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...parte("27-judas", 1, 5, { tr: "funde", musica: "tenso" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.3, "vento"]] }),
  ...parte("27-judas", 6, 10),
  ...parte("27-pilatos", 11, 26),
  ...parte("27-coroa", 27, 31),
  respiro(2.8, R[2].d, { k: 2, som: [[0.2, "vento"], [1, "trovao"]] }),
  ...parte("27-cruz", 32, 44),
  ...parte("27-morte", 45, 56),
  respiro(2.8, R[3].d, { k: 3, som: [[0.3, "vento"]] }),
  ...parte("27-sepultura", 57, 66),
  respiro(3, R[4].d, { k: 4, som: [[0.3, "vento"], [1.2, "coro"]] }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540, DEITADO ? 0 : 330), "Continua no capítulo 28"),
];
