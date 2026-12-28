// partes: 7-respiros 7-julgar 7-porta 7-casa ../../roteiros/mt-7-7-12 ../lc/6-trave ../lc/6-amor ../lc/11-amigo ../lc/13-porta
const R = PARTES["7-respiros"];
const cena = (parte, frase) => { const p = PARTES[parte].find((q) => q.t === frase); if (!p) throw new Error(`sem a cena "${frase}" em ${parte}`); return p.d; };
for (const n of ["7-julgar", "7-porta", "7-casa"]) PARTES[n] = PARTES[n].map(({ usa, ...p }) => (usa ? { ...p, d: cena(...usa) } : p));
// o Evangelho do dia abria e fechava aspas; no capítulo a fala continua
const PEDI = "mt-7-7-12";
const semAspas = (extra = {}) => Object.fromEntries(PARTES[PEDI].map((p, i) => [i, { ...(p.ref ? { t: p.t.replace(/[“”]/g, "") } : {}), ...(extra[i] ?? {}) }]));
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 7.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [0.6, "passaros"], [1.1, "coro"]], d: capa("MATEUS", 7, (t, d, x) => R[0].d(t, d, x)) },
  ...trecho("7-julgar", 1, 6),
  respiro(2.8, R[1].d, { k: 1, som: [[0.3, "agua"]] }),
  ...trecho(PEDI, 7, 12, { ajustes: semAspas({ 1: { tr: "luz", d: cena("11-amigo", "Por isso eu vos digo: pedi, e vos será dado;") }, 4: { d: cena("11-amigo", "Pois todo aquele que pede recebe,") }, 15: { d: R[5].d }, 8: { d: cena("11-amigo", "será que o pai lhe dará uma pedra?"), som: [[0.5, "batida"]] }, 10: { d: cena("11-amigo", "lhe dará uma serpente em lugar do peixe?") }, 13: { musica: "gloria" } }) }),
  respiro(2.8, R[2].d, { k: 1, som: [[0.6, "porta"]] }),
  ...trecho("7-porta", 13, 20),
  respiro(2.8, R[3].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("7-casa", 21, 23),
  respiro(2.8, R[4].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("7-casa", 24, 29),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 8"),
];
