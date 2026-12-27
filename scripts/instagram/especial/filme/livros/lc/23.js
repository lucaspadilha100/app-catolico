// partes: ../mc/15-pilatos ../mc/15-cruz ../mc/15-morte ../mc/15-sepultura ../mc/15-respiros ../ss/sexta1-judas ../ss/sexta1-pilatos ../ss/sexta1-herodes ../ss/sexta1-povo ../ss/sexta1-homem ../ss/sexta2-respiros ../ss/sexta2-caminho ../ss/sexta2-cruz ../ss/sexta2-morte ../ss/sabado-sepultura ../jo/19-cruz 23-respiros 23-pilatos 23-herodes 23-sentenca 23-caminho 23-cruz 23-ladrao 23-morte 23-sepultura
const cena = (parte, frase, mais = 0) => { const i = PARTES[parte].findIndex((q) => q.t === frase); if (i < 0) throw new Error(`sem a cena "${frase}" em ${parte}`); return PARTES[parte][i + mais]; };
// manto azul só em Nossa Senhora: as mulheres do povo trocam o azul acinzentado por terra e verde
const semAzul = (c) => c.replaceAll("#7088ac", "#b5714f").replaceAll("#5f7a9a", "#6f8a6a").replaceAll("#40566f", "#4a6048");
for (const n of ["23-pilatos", "23-herodes", "23-sentenca", "23-caminho", "23-cruz", "23-ladrao", "23-morte", "23-sepultura"]) PARTES[n] = PARTES[n].map(({ usa, ...p }) => { if (!usa) return p; const { d, larga, lados } = cena(...usa); return { ...(larga ? { larga } : {}), ...(lados ? { lados } : {}), ...p, d: (...a) => semAzul(d(...a)) }; });
// a Paixão guarda as pausas marcadas em cada parte e respira entre os versículos
const calmo = (n, de, ate, o = {}) => PARTES[n].filter((p) => { const v = +p.ref.match(/,(\d+)/)[1]; return v >= de && v <= ate; }).map((p, i, l) => ({ ...p, ...(i ? {} : o), ...(p.mudo ? {} : { pausa: p.pausa ?? (l[i + 1] && l[i + 1].f === p.f ? undefined : 0.45) }) }));
const R = PARTES["23-respiros"], S2 = PARTES["sexta2-respiros"], M15 = PARTES["15-respiros"];
const SEPULCRO_FECHADO = (t, d) => {
  const c = [560, 790, lerp(1.02, 1.08, t / d)];
  return jardim(c, t, "madrugada", { tumulo: [560, 1160, 1.4, 0, 0], semCruz: 1, flor: 0.8 }) + multiplica("#4a4f96", 0.45) + cam(c, clarao(560, 980, 480, 0.35 + 0.08 * S(t * 1.6)) + clarao(860, 350, 240, 0.9) + estrelinha(860, 350, 2.2 + 0.2 * S(t * 3), t * 6));
};
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Lucas. Capítulo 23.", limpo: 1, musica: "noite", pausa: 1, som: [[0.2, "vento"], [1.2, "coro"]], d: capa("LUCAS", 23, R[0].d) },
  ...trecho("23-pilatos", 1, 6),
  respiro(2.6, R[1].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("23-herodes", 7, 12),
  respiro(2.4, R[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...trecho("23-sentenca", 13, 25),
  respiro(2.8, S2[0].d, { k: 3, som: [[0.3, "vento"]] }),
  ...calmo("23-caminho", 26, 32),
  respiro(2.6, R[3].d, { k: 4, som: [[0.3, "vento"]] }),
  ...calmo("23-cruz", 33, 38),
  ...calmo("23-ladrao", 39, 43),
  respiro(3, S2[2].d, { k: 5, som: [[0.4, "vento"]] }),
  ...calmo("23-morte", 44, 49),
  respiro(3, M15[5].d, { k: 6, som: [[0.4, "vento"]] }),
  ...calmo("23-sepultura", 50, 53),
  respiro(3.2, M15[6].d, { k: 7, som: [[0.4, "vento"]] }),
  ...calmo("23-sepultura", 54, 56),
  fimDoCapitulo(SEPULCRO_FECHADO, "Continua no capítulo 24"),
];
