// partes: 26-respiros 26-betania 26-ceia 26-horto 26-prisao 26-conselho 26-pedro ../ss/quarta-moedas ../ss/quarta-preparo ../ss/quarta-ceia ../ss/quinta-ceia ../ss/quinta-horto ../ss/quinta-prisao ../ss/sexta1-casa ../mc/14-betania ../mc/14-ceia ../mc/14-getsemani ../mc/14-prisao ../mc/14-sinedrio ../mc/14-pedro ../mc/14-respiros
const cena = (parte, frase) => { const p = PARTES[parte].find((q) => q.t === frase); if (!p) throw new Error(`sem a cena "${frase}" em ${parte}`); return p.d; };
const pausado = (p) => (p.silencio ? { ...p, pausa: p.silencio } : p);
for (const n of ["26-betania", "26-ceia", "26-horto", "26-prisao", "26-conselho", "26-pedro"]) PARTES[n] = PARTES[n].map(({ usa, ...p }) => (usa ? { ...p, d: cena(...usa) } : p));
// da Semana Santa entram só as falas de Mateus
for (const n of ["quarta-moedas", "quarta-preparo", "quarta-ceia", "quinta-horto", "quinta-prisao", "sexta1-casa"]) PARTES[n] = PARTES[n].filter((p) => p.ref?.startsWith("Mt 26,")).map((p) => (p.t.endsWith("será entregue!”") ? { ...p, t: p.t.slice(0, -1) } : p));
const parte = (...a) => trecho(...a).map(pausado);
const R = PARTES["26-respiros"], N = PARTES["14-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 26.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.2, "coro"]], d: capa("MATEUS", 26, (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...parte("quarta-moedas", 1, 5, { tr: "luz", musica: "caminho" }),
  respiro(2.8, R[1].d, { k: 1, musica: "sereno", som: [[0.2, "passaros"], [0.9, "passos"]] }),
  ...parte("26-betania", 6, 13, { tr: "luz" }),
  respiro(2.8, N[1].d, { k: 2, som: [[0.2, "passaros"]] }),
  ...parte("quarta-moedas", 14, 16, { musica: "tenso" }),
  ...parte("quarta-preparo", 17, 19, { tr: "luz", musica: "caminho" }),
  ...parte("quarta-ceia", 20, 24, { musica: "noite" }),
  ...parte("26-ceia", 24, 24),
  ...parte("quarta-ceia", 25, 25),
  ...parte("26-ceia", 26, 29, { musica: "sereno" }),
  respiro(3, N[3].d, { k: 3, som: [[0.3, "vento"]] }),
  ...parte("quinta-horto", 30, 32, { musica: "noite" }),
  ...parte("26-horto", 33, 35),
  respiro(2.8, N[4].d, { k: 4, som: [[0.2, "vento"]] }),
  ...parte("quinta-horto", 36, 42),
  ...parte("26-horto", 43, 44),
  ...parte("quinta-prisao", 45, 46),
  ...parte("26-prisao", 47, 48, { musica: "tenso" }),
  ...parte("quinta-prisao", 49, 49),
  ...parte("26-prisao", 50, 50),
  ...parte("quinta-prisao", 50, 50),
  ...parte("26-prisao", 51, 56),
  ...parte("quinta-prisao", 56, 56),
  respiro(3, N[5].d, { k: 5, som: [[0.2, "vento"]] }),
  ...parte("26-conselho", 57, 64, { musica: "tenso" }),
  ...parte("sexta1-casa", 65, 66),
  ...parte("26-conselho", 67, 68),
  ...parte("26-pedro", 69, 75),
  respiro(3, N[6].d, { k: 6, som: [[0.2, "passaros"], [1.2, "coro"]] }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540, DEITADO ? 0 : 330), "Continua no capítulo 27"),
];
