// inclui: lc-2-22-40.js
const TITULO = "Nos braços de Simeão";
const planos = [...planosBase.slice(0, planosBase.findIndex((p) => p.f === 18)), { f: 25, ...fecho((t, d) => interior([540, 680, 1.05], t) + clarao(540, 860, 700, 0.7) + P("maria", 200, 1200, 2, t, { pose: "ora", cara: "riso", olhar: 0.6 }) + P("jose", 880, 1200, 2.05, t, { dir: -1, pose: "acena", cara: "riso", olhar: 0.2, k: 4 }) + P("simeao", 540, 1210, 2.4, t, { pose: "carrega", colo: BEBE, cara: "riso", cima: -0.5, tomba: S(t * 5) * 4 })) }];
