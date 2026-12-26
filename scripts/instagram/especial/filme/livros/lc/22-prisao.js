// inclui: 22-pecas.js
const planos = [
  L22(51, 47, "Ele ainda estava falando,", PRI("Jesus ainda estava falando"), { tr: "funde", musica: "tenso" }),
  L22(51, 47, "quando chegou uma multidão.", QPR("e chegou ali com lanternas, tochas e armas."), { som: [[0.1, "passos"], [0.8, "passos"]] }),
  L22(52, 47, "À frente dela vinha um dos doze, chamado Judas,", (t, d) => {
    const x = t * 45, c = chao(t, d, 1.02, 1.1);
    return getsemani(c, t, { lua: [780, 360, 66], semArvore: 1 }) + luar(0.3) + clarao(200, 760, 760, 0.5) + cam(c, tropa2(t, [[-420 + x, "p"], [-220 + x, "l"], [-20 + x, "t"], [160 + x, "e"]], 1205, 1.8, () => ({ anda: "anda", olhar: 0.6 })) + clarao(520 + x, 900, 420, 0.5) + ap("judas", 500 + x, 1240, 2.3, t, { anda: "anda", cara: "triste", olhar: 0.5, cima: -0.5 }));
  }, { tr: "funde", som: [[0.2, "passos"], [1, "passos"]] }),
  L22(52, 47, "que se aproximou de Jesus para beijá-lo.", (t, d) => {
    const c = zum(t, d, 1, 1.08), u = ease((t - 0.2) / 1);
    return jardimPerto(t, 640) + luar(0.32) + clarao(640, 780, 760, 0.7) + cam(c, J(740, 1410, 2.8, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.5, cima: -0.2 }) + ap("judas", lerp(120, 392, u), 1425, 2.55, t, { pose: "maos", cara: [[0, "triste"], [1, "reza"]], olhar: 0.7, cima: 0.3, tomba: 6 * u })) + folhas(t, 8, "#6f8a90");
  }, { tr: "funde", silencio: 0.6, som: [[0.6, "vento"]] }),
  L22(53, 48, "Jesus lhe disse: “Judas,", QPR("Jesus lhe disse: “Judas,"), { tr: "funde" }),
  L22(53, 48, "é com um beijo que entregas o Filho do Homem?”", QPR("é com um beijo que entregas o Filho do Homem?”"), { silencio: 0.8 }),
  L22(54, 49, "Os que estavam com Jesus,", (t, d) => {
    const c = [lerp(480, 600, ease(t / d)), 800, 1.14];
    return noJardim(c, t, { luar: 0.3 }) + clarao(1300, 760, 620, 0.5) + cam(c, clarao(540, 880, 560, 0.5) + cabo(t, ["filipe", "andre", "joao", "pedro", "tiago", "tome"].map((n, i) => [n, -160 + i * 255, 1215 + (i % 2) * 20, 2.1, { pose: ["maos", "abraca", "ora", "peito", "maos", "cobre"][i], cara: "surpresa", olhar: 0.7 }])));
  }, { tr: "funde" }),
  L22(54, 49, "vendo o que ia acontecer, disseram:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), x = 40 * ease(t / d);
    return noJardim(c, t, { luar: 0.32 }) + clarao(1200, 760, 760, 0.55) + cam(c, tropa2(t, [[880 - x, "l"], [1080 - x, "p"], [1280 - x, "t"], [1460 - x, "e"]], 1205, 1.85, () => ({ dir: -1, olhar: 0.7 })) + halo(500, 1225, 2.3, 0.85) + cabo(t, [["joao", -170, 1205, 1.95, { pose: "abraca", cara: "triste", olhar: 0.7 }], ["tiago", 30, 1220, 2, { pose: "cobre", cara: "surpresa", olhar: 0.7 }], ["pedro", 240, 1230, 2.1, { pose: "maos", cara: "surpresa", fala: [[0, 0], [1.1, 1]], olhar: 0.7 }]]) + J(520, 1225, 2.35, t, { pose: "maos", cara: "sereno", olhar: 0.7 }));
  }),
  L22(54, 49, "“Senhor, vamos feri-los com a espada?”", (t, d) => jardimPerto(t, 640) + luar(0.3) + clarao(900, 780, 760, 0.6) + cam(zum(t, d, 1, 1.07), J(880, 1430, 2.8, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7 }) + ap("pedro", 350, 1440, 2.75, t, { pose: [[0, "oferece"], [1.3, "maos"]], fala: [[0, 1], [d - 0.3, 0]], cara: "serio", olhar: 0.7 }) + g(560, 1180, 1.3, embainhada(), 14)), { som: [[0.6, "batida"]] }),
  L22(55, 50, "E um deles feriu um servo do sumo sacerdote", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return noJardim(c, t, { luar: 0.4, lua: [540, 520, 170] }) + cam(c, clarao(540, 940, 560, 0.7) + tropa2(t, [[-180, "t"], [1270, "l"]], 1200, 1.75, () => ({ cara: "surpresa", olhar: 0.6 })) + ap("tiago", 930, 1215, 1.95, t, { dir: -1, pose: "cobre", cara: "surpresa", olhar: 0.7 }) + ap("pedro", 480, 1245, 2.3, t, { pose: [[0, "peito"], [0.4, "alto"]], cara: "serio", olhar: 0.6, mao: g(0, 0, 0.9, espada(1.2)) }));
  }, { tr: "funde", som: [[0.6, "vento"], [1.6, "batida"]] }),
  L22(55, 50, "e lhe cortou a orelha direita.", QPR("cortando-lhe a orelha direita."), { silencio: 0.4 }),
  L22(56, 51, "Mas Jesus disse: “Deixai-os, basta.”", (t, d) => jardimPerto(t, 640) + luar(0.26) + clarao(540, 780, 820, 0.75) + J(540, 1450, lerp(3, 3.2, ease(t / d)), t, { pose: [[0, "maos"], [0.7, "prega"]], fala: [[0, 0], [0.8, 1], [d - 0.3, 0]], cara: "sereno", olhar: [[0, -0.5], [1.4, 0.3]] }), { tr: "funde", musica: "sereno" }),
  L22(56, 51, "E, tocando-lhe a orelha, o curou.", QPR("E, tocando-lhe a orelha, o curou."), { tr: "funde", silencio: 0.8, som: [[0.9, "coro"]] }),
  L22(57, 52, "Depois, voltando-se para os chefes dos sacerdotes,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), v = t > 0.7;
    return noJardim(c, t, { luar: 0.3 }) + clarao(1200, 760, 700, 0.55) + cam(c, chefe(0, 860, 1225, 2.15, t, { dir: -1, pose: "maos", olhar: 0.7 }) + chefe(2, 1090, 1210, 2, t, { dir: -1, pose: "queixo", cara: "triste", olhar: 0.7 }) + chefe(3, 1310, 1200, 1.95, t, { dir: -1, pose: "maos", olhar: 0.7 }) + halo(400, 1230, 2.4, 0.9) + J(400, 1230, 2.4, t, { dir: v ? 1 : -1, pose: "maos", cara: "sereno", olhar: 0.7 }) + ap("joao", 130, 1215, 1.95, t, { pose: "ora", cara: "triste", olhar: 0.7 }) + ap("tiago", -90, 1200, 1.9, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "funde" }),
  L22(57, 52, "os oficiais do templo e os anciãos", (t, d) => {
    const c = [lerp(440, 640, ease(t / d)), 800, 1.14];
    return noJardim(c, t, { luar: 0.3 }) + clarao(540, 760, 900, 0.5) + cam(c, tropa2(t, [[-240, "t"], [40, "l"]], 1210, 2, () => ({ olhar: -0.4 })) + chefe(1, 330, 1235, 2.15, t, { pose: "maos", olhar: -0.5 }) + chefe(4, 600, 1235, 2.15, t, { pose: "peito", cara: "triste", olhar: -0.4, cima: -0.4 }) + chefe(5, 860, 1235, 2.15, t, { dir: -1, pose: "maos", olhar: 0.6 }) + tropa2(t, [[1170, "p"], [1410, "t"]], 1210, 2, () => ({ dir: -1, olhar: 0.6 })));
  }),
  L22(57, 52, "que tinham vindo contra ele, disse:", (t, d) => jardimPerto(t, 640) + luar(0.3) + clarao(540, 800, 780, 0.7) + clarao(1300, 760, 620, 0.5) + J(540, 1450, lerp(3, 3.15, ease(t / d)), t, { pose: "maos", fala: [[0, 0], [d - 0.6, 1]], cara: "sereno", olhar: 0.5 })),
  L22(57, 52, "“Viestes armados de espadas e paus,", PRI("“Viestes prender-me com espadas e paus,")),
  L22(57, 52, "como contra um ladrão?", PRI("como se eu fosse um ladrão?")),
  L22(58, 53, "Estando eu todos os dias convosco no templo,", QPR("“Estando eu todos os dias convosco no templo,"), { tr: "luz" }),
  L22(58, 53, "nunca estendestes as mãos contra mim.", QPR("nunca estendestes as mãos contra mim.")),
  L22(58, 53, "Mas esta é a vossa hora e o poder das trevas.”", QPR("Mas esta é a vossa hora e o poder das trevas.”"), { tr: "funde", silencio: 0.8 }),
  L22(59, 54, "Então prenderam Jesus", CAS("Então prenderam Jesus"), { tr: "funde", som: [[0.3, "passos"]] }),
  L22(59, 54, "e o levaram à casa do sumo sacerdote.", CAS("e o levaram à casa do sumo sacerdote."), { som: [[0.2, "passos"], [0.9, "passos"]] }),
  L22(59, 54, "Pedro o seguia de longe.", CAS("Pedro o seguia de longe.")),
];
