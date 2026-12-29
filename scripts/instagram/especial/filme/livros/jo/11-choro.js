// inclui: 11-pecas.js
const planos = [
  Q11(1, "28", "Depois de dizer isso,", (t, d) => {
    const x = lerp(620, 960, ease(t / d)), c = zum(t, d, 1.04, 1.08, 560, LARGO ? 830 : 800);
    return encontro(c, t, "tarde") + cam(c, J(230, 1240, 2.2, t, { pose: "maos", olhar: 0.7 }) + marta(x, 1255, 2.15, t, { anda: "corre", cara: "feliz", olhar: 0.7 }) + (LARGO ? ap("joao", -40, 1220, 1.9, t, { olhar: 0.7 }) : ""));
  }, { tr: "luz", musica: "caminho", som: [[0.1, "passos"], [0.7, "passos"]] }),
  Q11(1, "28", "Marta foi chamar em segredo sua irmã Maria e lhe disse:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, LARGO ? 830 : 840);
    return luto(c, t) + cam(c, clarao(420, 860, 520, 0.65) + visitas(t, [[0, 960, 1180, 1.75, { dir: 1, cara: "triste", cima: -0.7 }], [5, 1180, 1190, 1.75, { dir: 1, cara: "triste", cima: -0.7 }], [2, 760, 1170, 1.75, { dir: 1, cara: "triste", cima: -0.7 }]]) + ela(270, 1255, 2.2, t, { pose: "maos", cara: "triste", olhar: 0.6 }) + marta(lerp(680, 560, ease(t / 0.8)), 1265, 2.2, t, { dir: -1, pose: "sussurra", cara: "serio", fala: [[0, 0], [1, 1]], olhar: 0.7, inclina: 7 }));
  }, { tr: "funde" }),
  Q11(1, "28", "“O Mestre chegou e está te chamando.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 540, 840);
    return luto([540, 800, 1.35], t) + clarao(480, 800, 700, 0.75) + cam(c, ela(360, 1420, 2.95, t, { pose: [[0, "maos"], [1, "peito"]], cara: [[0, "triste"], [0.8, "surpresa"]], lagrima: 1, olhar: 0.5 }) + marta(790, 1430, 2.85, t, { dir: -1, pose: "sussurra", fala: 1, cara: "feliz", olhar: 0.7 }));
  }),
  Q11(2, "29", "Quando ouviu isso, Maria se levantou depressa", (t, d) => {
    const c = zum(t, d, 1.03, 1.1, 560, LARGO ? 830 : 840), u = ease((t - 0.3) / 0.6), x = lerp(480, 760, ease((t - 0.9) / (d - 0.9)));
    return luto(c, t) + cam(c, clarao(540, 880, 620, 0.7) + marta(180, 1240, 2.05, t, { pose: "aponta", cara: "feliz", olhar: 0.7 }) + (t < 0.4 ? ajoelhada(480, 1255, 2.2, 1, P("mulher", 0, 0, 1, t, { k: 2.7, ajoelha: 1, pose: "ora", cara: "surpresa", lagrima: 1, roupa: MULHER })) : ela(x, 1255, 2.2, t, { ajoelha: 1 - u, anda: t > 0.9 ? "corre" : 0, pose: "peito", cara: "surpresa", lagrima: 1, olhar: 0.7 })));
  }, { som: [[0.4, "passos"], [1, "passos"]] }),
  Q11(2, "29", "e foi até Jesus.", (t, d) => {
    const x = lerp(240, 800, t / d), c = [lerp(470, 620, t / d), LARGO ? 840 : 800, 1.04];
    return aldeia(c, t, "tarde") + cam(c, ela(x, 1245, 2.2, t, { anda: "corre", cara: "triste", lagrima: 1, olhar: 0.7 }));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.6, "passos"]] }),
  Q11(3, "30", "Ele ainda não tinha entrado na aldeia.", (t, d) => {
    const c = chaves(t, [[0, 800, 790, 1.12], [d, 520, 800, 1]]);
    return encontro(c, t, "tarde") + cam(c, J(300, 1235, 2, t, { pose: "maos", cara: "serio", olhar: 0.7 }) + ap("joao", 60, 1215, 1.75, t, { cara: "serio", olhar: 0.7 }) + ap("pedro", -150, 1225, 1.75, t, { cara: "serio", olhar: 0.7 }) + ap("tome", -350, 1215, 1.75, t, { cara: "serio", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.3, "vento"]] }),
  Q11(3, "30", "Estava no mesmo lugar onde Marta o tinha encontrado.", (t, d) => {
    const c = zum(t, d, 1.04, 1.14, 540, LARGO ? 840 : 850);
    return encontro(c, t, "tarde", { oliva: 230 }) + cam(c, clarao(500, 900, 560, 0.75) + g(500, 1240, 2, pedra(0.85)) + J(500, 1170, 2.2, t, { pose: "maos", cara: "triste", olhar: [[0, 0.7], [d * 0.6, 0.2]], cima: -0.2 }) + ap("andre", 850, 1240, 1.95, t, { dir: -1, pose: "peito", cara: "serio", olhar: 0.7 }));
  }),
  Q11(4, "31", "Os judeus estavam em casa com Maria, consolando-a.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, LARGO ? 830 : 840);
    return luto(c, t) + cam(c, clarao(540, 900, 600, 0.65) + visitas(t, [[7, 60, 1200, 1.9, { pose: "queixo" }], [3, 1050, 1200, 1.9, {}], [0, 290, 1250, 2.05, { pose: "maos" }], [5, 800, 1250, 2.05, { pose: "ora" }], [4, 540, 1275, 2.05, { pose: "queixo", olhar: 0.3, cima: 0.2 }]]));
  }, { tr: "funde" }),
  Q11(4, "31", "Quando viram que ela se levantou depressa e saiu,", (t, d) => {
    const x = lerp(720, 1120, ease(t / d)), c = zum(t, d, 1.02, 1.08, 560, LARGO ? 830 : 840);
    return luto(c, t) + cam(c, visitas(t, [[0, 90, 1220, 1.95, { pose: "maos", cara: "surpresa" }], [5, 310, 1250, 2, { pose: "aponta", cara: "surpresa" }], [4, -130, 1230, 1.95, { cara: "surpresa" }]].map(([i, a, b, s, q]) => [i, a, b, s, { ...q, dir: 1 }])) + ela(x, 1255, 2.15, t, { anda: "corre", cara: "triste", lagrima: 1, olhar: 0.7 }));
  }, { som: [[0.1, "passos"], [0.7, "passos"]] }),
  Q11(4, "31", "foram atrás dela, pensando:", (t, d) => {
    const x = lerp(40, 170, t / d), c = [540, LARGO ? 830 : 800, 1.03];
    return aldeia(c, t, "tarde") + cam(c, ela(x + 800, 1225, 1.95, t, { anda: "corre", cara: "triste", olhar: 0.7 }) + [[0, 460, 1.95], [5, 250, 1.95], [2, 40, 1.95], [3, -170, 1.9], [4, -370, 1.9]].map(([i, a, s]) => vis(i, x + a, 1240 + (i % 2) * 18, s, t, { anda: "anda", dir: 1, olhar: 0.7 })).join(""));
  }, { som: [[0.1, "passos"], [0.8, "passos"]] }),
  Q11(4, "31", "“Ela vai ao sepulcro para chorar.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, LARGO ? 840 : 840);
    return aldeia([540, 780, 1.2], t, "tarde") + cam(c, vis(3, 230, 1290, 2.4, t, { dir: 1, pose: "sussurra", fala: 1, olhar: 0.7 }) + vis(4, 700, 1300, 2.4, t, { dir: -1, pose: "peito", olhar: 0.7 }) + vis(0, 1040, 1270, 2.2, t, { dir: -1, pose: "maos", olhar: 0.5 }) + vis(5, -110, 1270, 2.2, t, { olhar: 0.7 }));
  }),
  Q11(5, "32", "Maria chegou aonde Jesus estava.", (t, d) => {
    const u = ease(t / (d * 0.55)), c = zum(t, d, 1.02, 1.1, 540, LARGO ? 830 : 830);
    return encontro(c, t, "tarde") + cam(c, clarao(320, 860, 560, 0.75) + J(320, 1245, 2.4, t, { pose: [[0, "maos"], [d * 0.5, "acolhe"]], cara: "triste", olhar: 0.7 }) + ela(lerp(1180, 800, u), 1255, 2.15, t, { dir: -1, anda: u < 0.97 ? "corre" : 0, pose: "peito", cara: "triste", lagrima: 1, olhar: 0.7, cima: 0.4 }));
  }, { tr: "luz", som: [[0.1, "passos"], [0.7, "passos"]] }),
  Q11(5, "32", "Assim que o viu, lançou-se aos seus pés e lhe disse:", (t, d) => {
    const u = ease((t - 0.2) / 0.6), c = zum(t, d, 1.02, 1.14, 540, LARGO ? 860 : 890);
    return encontro(c, t, "tarde") + cam(c, clarao(400, 900, 560, 0.75) + J(370, 1245, 2.4, t, { pose: "poeOmbro", cara: "triste", olhar: 0.6, cima: -0.6 }) + (u < 0.35 ? ela(790, 1255, 2.15, t, { dir: -1, pose: "ora", cara: "triste", lagrima: 1, inclina: 20 * u }) : ajoelhada(lerp(800, 730, u), 1262, 2.05, -1, P("mulher", 0, 0, 1, t, { k: 2.7, dir: -1, ajoelha: 1, tomba: -10, pose: "ora", cara: "triste", lagrima: 1, fala: t > d * 0.7 ? 1 : 0, olhar: 0.6, cima: 0.6, roupa: MULHER }))));
  }),
  Q11(5, "32", "“Senhor, se tivesses estado aqui,", (t, d) => encontro([540, 760, 1.35], t, "tarde") + clarao(400, 760, 700, 0.6) + ela(540, lerp(1470, 1500, ease(t / d)), 3.15, t, { dir: -1, pose: "ora", fala: 1, cara: "triste", lagrima: 1, olhar: 0.5, cima: 0.6 })),
  Q11(5, "32", "meu irmão não teria morrido.”", (t, d) => {
    const c = zum(t, d, 1.05, 1.15, 540, LARGO ? 840 : 860);
    return lembranca(casaDentro(c, t) + cam(c, clarao(540, 860, 720, 0.85) + lazaro(540, 1240, 2.35, t, { pose: "abraca", cara: "riso", olhar: S(t * 1.5) * 0.5 }) + ela(270, 1260, 2.05, t, { pose: "ampara", cara: "riso", olhar: 0.7 }) + marta(810, 1260, 2.05, t, { dir: -1, pose: "ampara", cara: "riso", olhar: 0.7 })), 0.95);
  }, { tr: "funde" }),
  Q11(6, "33", "Jesus viu que ela chorava,", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 540, LARGO ? 860 : 890);
    return encontro([540, 800, 1.2], t, "tarde") + cam(c, clarao(360, 860, 560, 0.7) + J(340, 1270, 2.5, t, { pose: "poeOmbro", cara: "triste", olhar: 0.6, cima: -0.6 }) + ajoelhada(740, 1285, 2.15, -1, P("mulher", 0, 0, 1, t, { k: 2.7, dir: -1, ajoelha: 1, tomba: -12, pose: "choro", cara: "triste", lagrima: 1, cima: -0.8, roupa: MULHER })));
  }, { tr: "funde", musica: "noite" }),
  Q11(6, "33", "e que choravam também os judeus que tinham vindo com ela.", (t, d) => {
    const c = chaves(t, [[0, 420, LARGO ? 840 : 830, 1.1], [d, 640, LARGO ? 840 : 830, 1.1]]);
    return encontro(c, t, "tarde") + cam(c, visitas(t, [[7, 20, 1210, 1.95, { pose: "queixo" }], [2, 440, 1205, 1.95, { pose: "peito" }], [4, 860, 1210, 1.95, { pose: "maos" }], [3, 230, 1255, 2.05, { pose: "choro", cara: "triste", cima: -0.6, lagrima: 1 }], [0, 660, 1260, 2.05, { pose: "ora", lagrima: 1 }], [5, 1080, 1255, 2.05, { pose: "choro", cara: "triste", cima: -0.6, lagrima: 1 }]]));
  }),
  Q11(6, "33", "Então se afligiu em seu espírito e se perturbou.", (t, d) => encontro([540, 780, lerp(1.35, 1.45, t / d)], t, "tarde") + multiplica("#9a90b8", 0.4) + clarao(540, 820, 700, 0.6) + J(540, lerp(1500, 1530, ease(t / d)), 3.3, t, { pose: [[0, "maos"], [0.8, "peito"]], cara: "triste", olhar: [[0, 0.4], [1, 0]], cima: [[0, 0], [1, -0.5]], tomba: S(t * 1.3) * 1.5 })),
  Q11(7, "34", "E perguntou: “Onde o pusestes?”", (t, d) => {
    const c = zum(t, d, 1.03, 1.12, 540, LARGO ? 840 : 850);
    return encontro(c, t, "tarde") + cam(c, clarao(400, 860, 560, 0.7) + vis(0, 1060, 1230, 1.95, t, { dir: -1, olhar: 0.7 }) + J(400, 1260, 2.5, t, { pose: [[0, "maos"], [0.8, "estende"]], fala: [[0, 0], [0.8, 1]], cara: "triste", olhar: 0.7 }) + marta(800, 1270, 2.15, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7, cima: 0.3 }) + ela(110, 1270, 2.1, t, { pose: "choro", cara: "triste", lagrima: 1 }));
  }, { tr: "funde" }),
  Q11(7, "34", "Responderam: “Senhor, vem ver.”", (t, d) => {
    const c = chaves(t, [[0, 460, LARGO ? 840 : 830, 1.12], [d, 620, LARGO ? 840 : 820, 1.02]]);
    return jardimDoTumulo(c, t, "tarde") + cam(c, sepulcro(1130, 1130, 0.75, 0, t) + g(850, 1130, 1.1, oliveira(t, 2)) + J(290, 1255, 2.3, t, { pose: "maos", cara: "triste", olhar: 0.8 }) + marta(620, 1265, 2.1, t, { pose: [[0, "maos"], [0.7, "estica"]], fala: [[0, 0], [0.8, 1]], cara: "triste", olhar: -0.5 }) + ela(40, 1255, 2, t, { pose: "peito", cara: "triste", lagrima: 1, olhar: 0.7 }));
  }, { som: [[0.3, "vento"]] }),
  // o silêncio: só o rosto, a luz baixa e a lágrima
  Q11(8, "35", "Então Jesus chorou.", (t, d) => {
    const u = ease(t / d), y = lerp(1560, 1620, u), s = lerp(3.6, 3.85, u);
    return jardimDoTumulo([540, 760, lerp(1.3, 1.38, u)], t, "tarde") + multiplica("#8f86b4", 0.45) + clarao(540, 820, 820, 0.7) + J(540, y, s, t, { pose: "peito", cara: "triste", lagrima: 1, olhar: 0, cima: [[0, -0.1], [1.4, -0.8]], tomba: 2 * u });
  }, { tr: "funde", pausa: 2.4 }),
  Q11(9, "36", "Por isso os judeus diziam:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 540, LARGO ? 840 : 840);
    return jardimDoTumulo(c, t, "tarde") + cam(c, g(-120, 1130, 1.3, oliveira(t, 1)) + g(1190, 1130, 1.3, oliveira(t, 3)) + vis(2, 80, 1230, 2.05, t, { pose: "peito", olhar: 0.7 }) + vis(4, 1000, 1230, 2.05, t, { dir: -1, pose: "maos", olhar: 0.7 }) + vis(5, 340, 1265, 2.2, t, { pose: "sussurra", fala: [[0, 0], [0.6, 1]], olhar: 0.7 }) + vis(0, 720, 1265, 2.2, t, { dir: -1, pose: "peito", olhar: 0.7 }));
  }, { tr: "funde" }),
  Q11(9, "36", "“Vede como ele o amava!”", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 840 : 850), u = ease(t / 0.8);
    return jardimDoTumulo(c, t, "tarde") + cam(c, clarao(540, 860, 640, 0.85) + J(540, 1245, 2.4, t, { pose: "abraca", cara: "triste", cima: -0.6, lagrima: 1 }) + ela(lerp(220, 280, u), 1265, 2.05, t, { pose: "ampara", cara: "triste", lagrima: 1, olhar: 0.7 }) + marta(lerp(860, 800, u), 1265, 2.05, t, { dir: -1, pose: "ampara", cara: "triste", lagrima: 1, olhar: 0.7 }));
  }, {  }),
  Q11(10, "37", "Mas alguns deles disseram:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, LARGO ? 840 : 840);
    return jardimDoTumulo([540, 780, 1.15], t, "tarde") + cam(c, g(560, 1120, 1.6, oliveira(t, 1)) + vis(7, 250, 1280, 2.4, t, { pose: "sussurra", cara: "serio", fala: [[0, 0], [0.5, 1]], olhar: 0.7 }) + vis(4, 800, 1280, 2.4, t, { dir: -1, pose: "queixo", olhar: 0.7 }) + vis(2, 1110, 1250, 2.15, t, { dir: -1, cara: "triste", olhar: 0.7 }) + vis(3, -60, 1250, 2.1, t, { cara: "serio", olhar: 0.7 }));
  }),
  Q11(10, "37", "“Ele abriu os olhos do cego de nascença.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 840 : 850), h = d * 0.5;
    return lembranca(colinas(c, t, "ouro") + cam(c, clarao(540, 860, 640, 0.85) + J(320, 1250, 2.35, t, { pose: [[0, "tocaOlhos"], [h, "acolhe"]], cara: "feliz", olhar: 0.7 }) + curado(730, 1255, 2.15, t, { dir: -1, pose: [[0, "maos"], [h, "peito"]], cara: [[0, "dorme"], [h, "surpresa"], [h + 0.5, "riso"]], olhar: 0.6, cima: 0.2 })) + faiscas(730, 800, t, h, 14, 300));
  }, { tr: "funde", som: [[1.3, "coro"]] }),
  Q11(10, "37", "Não podia também ter impedido que Lázaro morresse?”", (t, d) => {
    const c = chaves(t, [[0, 540, LARGO ? 840 : 840, 1.02], [d, 580, LARGO ? 840 : 840, 1.12]]);
    return horto(c, t, "tarde", 0, 0, 700, 1.05) + cam(c, vis(7, 150, 1270, 2.2, t, { pose: "abre11", cara: "triste", fala: [[0, 1], [d - 0.6, 0]], olhar: 0.7 }) + vis(4, -110, 1250, 2.05, t, { olhar: 0.7 }));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
];
