// partes: 20-respiros 20-manha 20-maria 20-cenaculo 20-tome ../ss/pascoa-corrida ../ss/pascoa-madalena ../ss/pascoa-cenaculo
const R = PARTES["20-respiros"], CONFISSAO = PARTES["20-cenaculo"].at(-1);
// a voz para depois de "Maria!", "Mestre" e "Meu Senhor e meu Deus!"
const comPausa = (l, ...ps) => l.map((p) => { const q = ps.find(([txt]) => p.t.includes(txt)); return q ? { ...p, pausa: q[1] } : p; });
const MADALENA = { 4: { t: "Depois de dizer isso, olhou para trás e viu Jesus de pé," }, 14: { t: "Mas vai aos meus irmãos e dize-lhes" }, 11: { musica: "gloria" } };
const noCenaculo = PARTES["pascoa-cenaculo"].findIndex((p) => p.t === "os pecados lhes serão perdoados;");
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São João. Capítulo 20.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "passaros"], [1.1, "coro"]], d: capa("JOÃO", 20, R[0].d) },
  ...trecho("20-manha", 1, 3),
  ...trecho("pascoa-corrida", 3, 4).slice(1),
  ...trecho("20-manha", 5, 5),
  ...trecho("pascoa-corrida", 6, 6),
  ...trecho("20-manha", 7, 7),
  ...trecho("pascoa-corrida", 8, 8),
  ...trecho("20-manha", 9, 10),
  respiro(2.6, R[1].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("pascoa-madalena", 11, 11, { musica: "sereno" }),
  ...trecho("20-maria", 11, 13),
  ...comPausa(trecho("pascoa-madalena", 14, 16, { ajustes: MADALENA }), ["“Maria!”", 1.1], ["Rabôni", 0.7]),
  ...trecho("20-maria", 17, 17),
  ...trecho("pascoa-madalena", 17, 18, { ajustes: MADALENA }),
  respiro(2.6, R[2].d, { k: 2, som: [[0.3, "risada"]] }),
  ...trecho("20-cenaculo", 19, 20),
  ...trecho("pascoa-cenaculo", 20, 23, { ajustes: { [noCenaculo]: { d: CONFISSAO.d } } }),
  respiro(2.8, R[3].d, { k: 3, som: [[0.4, "vento"]] }),
  ...comPausa(trecho("20-tome", 24, 25), ["não vou crer", 0.8]),
  respiro(2.4, R[4].d, { k: 4, som: [[0.3, "passaros"]] }),
  ...comPausa(trecho("20-tome", 26, 31), ["meu Deus", 1.2]),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 21"),
];
