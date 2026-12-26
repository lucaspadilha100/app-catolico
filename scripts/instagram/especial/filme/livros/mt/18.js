// partes: 18-respiros 18-crianca 18-escandalo 18-ovelha 18-irmao 18-servo ../mc/9-sal ../lc/15-ovelha ../lc/17-perdao
const R = PARTES["18-respiros"];
const cena = (parte, frase) => { const p = PARTES[parte.split("/").pop()].find((q) => q.t === frase); if (!p) throw new Error(`sem a cena "${frase}" em ${parte}`); return p.d; };
for (const n of ["18-escandalo", "18-ovelha"]) PARTES[n] = PARTES[n].map(({ usa, ...p }) => (usa ? { ...p, d: cena(...usa) } : p));
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 18.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.2, "passaros"], [1.2, "risada"]], d: capa("MATEUS", 18, (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("18-crianca", 1, 5, { musica: "caminho", tr: "luz" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.1, "passos"], [0.8, "risada"]] }),
  ...trecho("18-escandalo", 6, 9),
  ...trecho("18-crianca", 10, 11),
  respiro(2.8, R[2].d, { k: 2, som: [[0.3, "passaros"], [1.2, "passaros"]] }),
  ...trecho("18-ovelha", 12, 13),
  ...trecho("18-crianca", 14, 14),
  respiro(2.8, R[3].d, { k: 3, som: [[0.4, "vento"]] }),
  ...trecho("18-irmao", 15, 20),
  respiro(2.8, R[4].d, { k: 4, som: [[0.1, "passos"], [0.8, "agua"]] }),
  ...trecho("18-servo", 21, 35),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2), "Continua no capítulo 19"),
];
