// partes: ../ss/sexta1-povo ../ss/sexta1-homem ../ss/sexta2-caminho ../ss/sexta2-cruz ../ss/sexta2-morte ../ss/sabado-sepultura 19-eis 19-cruz 19-consumado 19-jardim 19-respiros
const R = PARTES["19-respiros"];
// "usa": [parte, frase, quantos planos depois] traz a cena já aprovada da Semana Santa
const cena = (parte, frase, mais = 0) => { const i = PARTES[parte].findIndex((q) => q.t === frase); if (i < 0) throw new Error(`sem a cena "${frase}" em ${parte}`); return PARTES[parte][i + mais].d; };
for (const n of ["19-eis", "19-cruz", "19-consumado", "19-jardim"]) PARTES[n] = PARTES[n].map(({ usa, ...p }) => (usa ? { ...p, d: cena(...usa) } : p));
// a morte de Jesus guarda as pausas que a parte marcou
const calmo = (n, de, ate, o = {}) => PARTES[n].filter((p) => { const v = +p.ref.match(/,(\d+)/)[1]; return v >= de && v <= ate; }).map((p, i, l) => ({ ...p, ...(i ? {} : o), pausa: p.pausa ?? (l[i + 1] && l[i + 1].f === p.f ? undefined : 0.6) }));
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São João. Capítulo 19.", limpo: 1, musica: "noite", pausa: 1, som: [[0.2, "vento"], [1.2, "coro"]], d: capa("JOÃO", 19, (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 375)) },
  ...trecho("19-eis", 1, 3, { tr: "luz" }),
  ...trecho("19-eis", 4, 8, { musica: "tenso" }),
  ...trecho("19-eis", 9, 11, { musica: "sereno" }),
  ...trecho("19-eis", 12, 16, { musica: "tenso" }),
  respiro(3, R[1].d, { k: 1, som: [[0.4, "vento"]] }),
  ...trecho("19-cruz", 17, 18, { musica: "caminho" }),
  ...trecho("19-cruz", 19, 24),
  ...calmo("19-cruz", 25, 27, { musica: "sereno" }),
  respiro(2.8, R[2].d, { k: 2, som: [[0.4, "vento"]] }),
  ...calmo("19-consumado", 28, 30, { musica: "noite" }),
  respiro(3.6, R[3].d, { k: 3, som: [[0.6, "vento"]] }),
  ...calmo("19-consumado", 31, 34),
  respiro(3.4, R[4].d, { k: 4, musica: "gloria", som: [[0.3, "agua"]] }),
  ...calmo("19-consumado", 35, 37),
  ...calmo("19-jardim", 38, 42, { musica: "sereno" }),
  respiro(4, R[5].d, { k: 5, musica: "noite", som: [[0.6, "vento"]] }),
  fimDoCapitulo((t, d) => R[5].d(t + 2, d + 2), "Continua no capítulo 20"),
];
