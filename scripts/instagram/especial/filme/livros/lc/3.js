// partes: 3-tempo 3-pregacao 3-herodes 3-batismo 3-geracoes 3-respiros ../mc/1-inicio ../../roteiros/mc-1-7-11 ../../roteiros/mc-6-14-29
const R = PARTES["3-respiros"];
// "usa": [parte, frase, quantos planos depois] traz a cena já aprovada de Marcos
const cena = (parte, frase, mais = 0) => { const i = PARTES[parte].findIndex((q) => q.t === frase); if (i < 0) throw new Error(`sem a cena "${frase}" em ${parte}`); return PARTES[parte][i + mais].d; };
for (const n of ["3-pregacao", "3-herodes", "3-batismo"]) PARTES[n] = PARTES[n].map(({ usa, ...p }) => (usa ? { ...p, d: cena(...usa) } : p));
// a lista dos nomes guarda as pausas e a música que a parte marcou
const nomes = PARTES["3-geracoes"].map((p, i, l) => ({ ...p, f: `g${p.f}`, pausa: p.pausa ?? (l[i + 1] && l[i + 1].f === p.f ? undefined : 0.2) }));
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Lucas. Capítulo 3.", limpo: 1, musica: "caminho", pausa: 0.9, som: [[0.2, "vento"], [1.2, "agua"]], d: capa("LUCAS", 3, (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("3-tempo", 1, 2, { tr: "luz" }),
  ...trecho("3-pregacao", 2, 6, { ajustes: { 3: { musica: "sereno" } } }),
  respiro(3, R[1].d, { k: 1, som: [[0.3, "passaros"], [1.2, "passos"]] }),
  ...trecho("3-pregacao", 7, 9, { musica: "tenso" }),
  ...trecho("3-pregacao", 10, 14, { musica: "caminho" }),
  respiro(3, R[2].d, { k: 2, som: [[0.4, "risada"], [1.7, "risada"]] }),
  ...trecho("3-pregacao", 15, 18, { musica: "sereno" }),
  ...trecho("3-herodes", 19, 20, { musica: "tenso" }),
  respiro(3, R[3].d, { k: 3, musica: "noite", som: [[0.6, "passaros"]] }),
  ...trecho("3-batismo", 21, 22, { ajustes: { 3: { musica: "gloria" } } }),
  ...nomes,
  respiro(5, R[4].d, { k: 4, som: [[0.3, "vento"], [3.4, "coro"]] }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2), "Continua no capítulo 4"),
];
