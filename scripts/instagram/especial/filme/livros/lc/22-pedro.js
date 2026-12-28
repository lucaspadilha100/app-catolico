// inclui: 22-pecas.js
const grao = (x, y, s, r) => g(x, y, s, `<ellipse rx="7" ry="13" fill="#e0ac3e"/><path d="M0 -9 V9" stroke="#b07f24" stroke-width="2.500"/>`, r);
const dois = (t, a = {}, b = {}, s = 1) => J(330, 1430, 2.9 * s, t, { pose: "maos", olhar: 0.7, ...a }) + ap("pedro", 860, 1430, 2.75 * s, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7, ...b });
const planos = [
  L22(33, 31, "O Senhor disse ainda: “Simão, Simão,", (t, d) => salaPerto(t) + clarao(540, 800, 820, 0.7) + cam(zum(t, d, 1, 1.07), dois(t, { pose: [[0, "maos"], [1, "ombro"]], fala: [[0, 0], [1.2, 1]] }, { cara: [[0, "feliz"], [1.6, "surpresa"]] })), { tr: "funde" }),
  L22(33, 31, "Satanás pediu com insistência", (t, d) => {
    const u = ease(t / d);
    return salaPerto(t, { luz: 0.3 }) + multiplica("#3a3560", 0.5 * u) + fumaca(-40, 1250, 1.2, t, 0.8 * u) + fumaca(1130, 1250, 1.2, t + 3, 0.8 * u) + clarao(540, 820, 620, 0.75) + ap("pedro", 540, 1440, 2.95, t, { pose: [[0, "maos"], [0.8, "abraca"]], cara: "surpresa", olhar: [[0, -0.6], [1.2, 0.6]] });
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  L22(33, 31, "para vos peneirar como se peneira o trigo.", (t, d) => {
    const k = S(t * 7) * 22, c = zum(t, d, 1, 1.08);
    return ret("#d9b27a") + clarao(540, 700, 900, 0.8) + vezes(16, (i) => `<path d="M${-900 + i * 190} 1010 q60 -20 120 0" stroke="#b98f58" stroke-width="6" fill="none"/>`) + cam(c, maozona(200 + k, 720, 0, 1.25, "#5b7f9e", PELE[1]) + maozona(880 + k, 720, 180, 1.25, "#5b7f9e", PELE[1]) + g(540 + k, 700, 1, `<ellipse cy="26" rx="320" ry="104" fill="#7d4f2a"/><ellipse rx="320" ry="104" fill="#a8743f"/><ellipse rx="286" ry="84" fill="#e9cf9a"/>${vezes(15, (i) => `<path d="M${-266 + i * 38} ${n1(-Math.sqrt(Math.max(0, 1 - ((-266 + i * 38) / 286) ** 2)) * 84)} V${n1(Math.sqrt(Math.max(0, 1 - ((-266 + i * 38) / 286) ** 2)) * 84)}" stroke="#b98f58" stroke-width="4"/>`)}${vezes(34, (i) => grao(n1((sem(i) - 0.5) * 440 + S(t * 7 + i) * 14), n1((sem(i + 40) - 0.5) * 110 - Math.abs(S(t * 7 + i * 0.6)) * 18), 1.4, sem(i + 9) * 180))}`) + vezes(18, (i) => { const v = (t * 0.9 + sem(i)) % 1; return op(1 - v * 0.6, grao(540 + k + (sem(i + 3) - 0.5) * 420, 800 + 260 * v * v, 1.2, v * 200 + i * 30)); }) + vezes(16, (i) => { const v = (t * 0.5 + sem(i + 20)) % 1; return `<path d="M${n1(400 + sem(i) * 300 + v * 520)} ${n1(620 - v * 200 + S(t * 3 + i) * 20)} q12 -6 24 0" stroke="#f8ecc9" stroke-width="6" fill="none" stroke-linecap="round" opacity="${(1 - v).toFixed(2)}"/>`; }));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  L22(34, 32, "Mas eu orei por ti,", (t, d) => {
    const u = ease(t / 1), c = chao(t, d, 1.02, 1.1);
    return cenaculo(c, t, { semLampada: 1, luz: 0.35 }) + cam(c, feixe(330, -200, 330, 1240, 110, 420, 0.6 * u) + clarao(330, 960, 520, 0.7) + clarao(830, 900, 560 * u, 0.95) + raios(830, 900, 600 * u, t, 28, 0.4) + rezando(320, 1240, 2.3, t, { cara: [[0, "reza"], [1.1, "feliz"]], fala: [[0, 0], [0.5, 1]], olhar: 0.7, cima: 0.5 }) + ap("pedro", 830, 1225, 2.4, t, { dir: -1, pose: [[0, "maos"], [0.8, "peito"]], cara: [[0, "surpresa"], [1, "feliz"]], olhar: 0.7, cima: -0.2 }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  L22(34, 32, "para que a tua fé não falte.", (t, d) => {
    const v = S(cl((t - 0.4) / 0.9) * PI), k = 1.9 - 0.9 * v;
    return salaPerto(t, { luz: 0.2 }) + multiplica("#3a3560", 0.45) + rajada(t * 0.5, 3) + clarao(540, 820, 760, 0.85) + g(540, 900, 2.6, lamparina(t, 0).replace("<path", "<path")) + g(634, 895, k * 1.6, chama(t, 1)) + maozona(260, 900, -8, 1.45, TM, PM) + maozona(900, 900, 188, 1.45, "#b5332f", PELE[0]);
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L22(34, 32, "E tu, uma vez convertido,", (t, d) => {
    const u = ease(t / d);
    return ret("#c9a58a") + `<rect x="-900" y="-300" width="2900" height="2700" fill="url(#ceu-madrugada)"/>` + clarao(540, 620, 1000 * (0.6 + 0.4 * u), 1) + raios(540, 560, 1300 * u, t, 32, 0.45) + ap("pedro", 540, 1450, lerp(2.95, 3.15, u), t, { pose: "peito", cara: [[0, "triste"], [1, "feliz"]], lagrima: 1, olhar: 0, cima: [[0, -0.6], [0.9, 0.8]] });
  }, { tr: "luz" }),
  L22(34, 32, "fortalece os teus irmãos.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 560, 900, 0.9) + cam(c, monte(1000, 40, 1, "#cda56a"), 0.4) + cam(c, `<path d="M-1200 1100 Q500 1050 2300 1100 V2400 H-1200Z" fill="#dcbb80"/>` + clarao(540, 860, 640, 0.85) + cabo(t, [["andre", 60, 1205, 2, { pose: "peito", cara: "feliz", olhar: 0.7 }], ["tome", 1020, 1205, 2, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7 }], ["mateus", -150, 1190, 1.9, { pose: "ora", olhar: 0.7 }], ["filipe", 1230, 1190, 1.9, { dir: -1, pose: "maos", olhar: 0.7 }], ["joao", 290, 1225, 2.1, { pose: "maos", cara: "riso", olhar: 0.7 }], ["tiago", 790, 1225, 2.1, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }], ["pedro", 540, 1235, 2.35, { pose: "abraco", cara: "feliz", olhar: [[0, -0.6], [1.1, 0.6]] }]]));
  }, { tr: "luz", silencio: 0.7, som: [[0.2, "passaros"]] }),
  L22(35, 33, "Pedro lhe disse: “Senhor,", (t, d) => salaPerto(t) + clarao(540, 800, 820, 0.65) + cam(zum(t, d, 1, 1.07), dois(t, { olhar: 0.7, cara: "sereno" }, { pose: [[0, "peito"], [1.3, "oferece"]], fala: [[0, 0], [1.2, 1]], cara: "feliz", cima: 0.1 })), { tr: "funde" }),
  L22(35, 33, "estou pronto a ir contigo para a prisão", HOR("para a prisão e para a morte.”"), { tr: "funde" }),
  L22(35, 33, "e para a morte.”", (t, d) => salaPerto(t) + clarao(540, 800, 800, 0.65) + ap("pedro", 540, 1450, lerp(3, 3.2, ease(t / d)), t, { pose: "peito", fala: [[0, 1], [d - 0.3, 0]], cara: "serio", olhar: -0.5, cima: 0.3 })),
  L22(36, 34, "Mas Jesus respondeu: “Eu te digo, Pedro:", (t, d) => salaPerto(t) + clarao(400, 800, 820, 0.7) + cam(zum(t, d, 1, 1.07), dois(t, { pose: [[0, "maos"], [0.8, "ombro"]], fala: [[0, 0], [0.9, 1]], cara: "triste" }, { cara: [[0, "feliz"], [1.4, "surpresa"]] })), { tr: "funde", musica: "noite" }),
  L22(36, 34, "hoje, antes que o galo cante,", HOR("hoje, antes que o galo cante,"), { som: [[0.3, "vento"]] }),
  L22(36, 34, "tu negarás três vezes que me conheces.”", (t, d) => salaPerto(t, { luz: 0.4 }) + multiplica("#5a4a78", 0.22) + clarao(700, 820, 760, 0.6) + cam(zum(t, d, 1, 1.08), dois(t, { fala: [[0, 1], [d - 0.5, 0]], cara: "triste", lagrima: 1, pose: "ombro" }, { pose: [[0, "maos"], [1.2, "peito"]], cara: "triste", olhar: [[0, 0.7], [1.8, 0]], cima: [[0, 0], [1.9, -0.6]] })), { silencio: 0.8 }),
  L22(37, 34, "Depois perguntou a todos:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return cenaculo(c, t) + cam(c, clarao(540, 840, 640, 0.7) + cabo(t, [["filipe", -210, 1190, 1.85, { pose: "maos", olhar: 0.7 }], ["andre", 0, 1210, 2, { pose: "peito", olhar: 0.7 }], ["pedro", 210, 1225, 2.05, { pose: "maos", cara: "triste", olhar: 0.7 }], ["joao", 880, 1225, 2.05, { dir: -1, pose: "maos", olhar: 0.7 }], ["tiago", 1090, 1210, 2, { dir: -1, pose: "peito", olhar: 0.7 }], ["tome", 1300, 1190, 1.85, { dir: -1, pose: "queixo", olhar: 0.7 }]]) + J(540, 1225, 2.4, t, { pose: [[0, "maos"], [0.4, "acolhe"]], fala: [[0, 0], [0.4, 1]], olhar: [[0, 0.6], [1, -0.6]] }));
  }, { tr: "funde" }),
  L22(37, 35, "“Quando vos enviei sem bolsa,", (t, d) => {
    const c = chao(t, d, 1, 1.05), x = t * 60;
    return rua(c, t, "dia") + cam(c, clarao(500, 900, 560, 0.6) + cabo(t, [["andre", 700 + x, 1225, 2.05, { anda: "anda", cara: "feliz", olhar: 0.6 }], ["pedro", 460 + x, 1235, 2.15, { anda: "anda", cara: "riso", olhar: 0.7 }]]) + J(190, 1230, 2.25, t, { pose: "bencao", fala: 1, olhar: 0.6 }) + cabo(t, [["tiago", -60, 1200, 1.85, { pose: "maos", olhar: 0.6 }], ["joao", -250, 1195, 1.8, { pose: "ora", olhar: 0.6 }]])) + lembranca(t);
  }, { tr: "luz", som: [[0.3, "passos"]] }),
  L22(37, 35, "sem sacola e sem sandálias,", (t, d) => {
    const c = chao(t, d, 1.02, 1.08), x = t * 46;
    return cam(c, ceu("dia"), 0.08) + cam(c, nuvem(-60 + t * 12, 290, 1) + nuvem(760 + t * 8, 230, 0.9), 0.2) + cam(c, monte(980, 44, 1, "#a9c97f"), 0.4) + cam(c, `<path d="M-1200 1090 Q500 1040 2300 1090 V2400 H-1200Z" fill="#8fbf6a"/><path d="M-1200 1200 Q500 1170 2300 1205 V1330 Q500 1290 -1200 1330Z" fill="#e3c08a"/>` + cabo(t, [["tiago", 250 + x, 1235, 2.1, { anda: "anda", cara: "riso", olhar: 0.6 }], ["joao", 500 + x, 1245, 2.1, { anda: "anda", cara: "feliz", olhar: -0.6 }]]) + gente22(t, [["mulher", 1130, 1220, 1.9, { dir: -1, pose: "acolhe", cara: "riso", olhar: 0.7 }], ["menino", 960, 1245, 1.9, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 }]])) + lembranca(t);
  }, { tr: "funde", som: [[0.3, "passaros"]] }),
  L22(37, 35, "faltou-vos alguma coisa?”", (t, d) => fala22(t, d, { pose: [[0, "maos"], [0.6, "acolhe"]], olhar: [[0, -0.5], [0.9, 0.5]] }), { tr: "funde" }),
  L22(38, 36, "Eles responderam: “Não faltou nada.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return cenaculo([540, 760, 1.2], t) + cam(c, clarao(540, 880, 640, 0.6) + cabo(t, ["filipe", "andre", "pedro", "joao", "tiago", "tome"].map((n, i) => [n, -170 + i * 280, 1300 + (i % 2) * 20, 2.35, { dir: i < 3 ? 1 : -1, pose: i % 2 ? "peito" : "acolhe", cara: i % 2 ? "feliz" : "riso", fala: [[0, 0], [1.1, 1]], olhar: 0.4, cima: 0.2 }])));
  }),
  L22(38, 36, "Então Jesus continuou:", (t, d) => fala22(t, d, { pose: [[0, "maos"], [0.5, "peito"]], fala: [[0, 0], [0.7, 1]], cara: "sereno", olhar: [[0, 0.4], [0.8, -0.3]] })),
  L22(39, 36, "“Mas agora, quem tem bolsa, pegue-a,", (t, d) => { const u = ease((t - 0.8) / 0.8); return salaPerto(t, { luz: 0.4 }) + clarao(540, 860, 640, 0.7) + `<rect x="-900" y="1040" width="2900" height="1400" fill="#8a5530"/><rect x="-900" y="1020" width="2900" height="46" fill="#a56d3f"/>` + g(540, 1000 - 70 * ease((t - 1.6) / 0.6), 2.4, bolsa()) + maozona(lerp(1300, 760, u), 900 - 70 * ease((t - 1.6) / 0.6), 176, 1.45, "#4f7a9a", PELE[1]); }, { tr: "funde", som: [[1.3, "batida"]] }),
  L22(39, 36, "e também a sacola.", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return cenaculo(c, t) + cam(c, clarao(540, 860, 620, 0.6) + ap("tiago", 540, 1240, 2.4, t, { pose: "peito", cara: "serio", olhar: 0.3, cima: -0.3 }) + g(690, 1130, 1.25, alforje(), S(t * 2) * 4) + cabo(t, [["andre", 130, 1220, 2.1, { pose: "queixo", cara: "surpresa", olhar: 0.7 }], ["joao", 1010, 1220, 2.1, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }], ["filipe", -140, 1200, 1.9, { pose: "maos", cara: "surpresa", olhar: 0.7 }], ["tome", 1270, 1200, 1.9, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7 }]]));
  }),
  L22(39, 36, "E quem não tem nada disso, venda a sua túnica", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), u = ease((t - 0.5) / 0.8);
    return rua(c, t, "tarde") + multiplica("#d99a7a", 0.2) + cam(c, clarao(540, 900, 560, 0.5) + P("homem", 300, 1235, 2.2, t, { pose: "oferece", cara: "serio", olhar: 0.7, k: 2 }) + P("homem2", 860, 1230, 2.15, t, { dir: -1, pose: "oferece", cara: "feliz", olhar: 0.7, k: 5 }) + g(lerp(530, 610, u), 985, 1.1, `<path d="M-96 -30 Q-40 -52 0 -42 Q50 -56 98 -28 L88 40 Q0 62 -86 40Z" fill="#8a9a6a"/><path d="M-90 -4 Q0 18 92 -2 M-88 20 Q0 42 90 20" stroke="#6a7a4e" stroke-width="7" fill="none"/>`));
  }, { tr: "funde" }),
  L22(39, 36, "e compre uma espada.", (t, d) => {
    const u = ease(t / d);
    return `<rect x="-900" y="-300" width="2900" height="2700" fill="#6a5140"/>` + vezes(12, (i) => `<path d="M-900 ${180 + i * 150} H2000" stroke="#543f31" stroke-width="8"/>`) + clarao(540, 760, 760, 0.7) + multiplica("#4a3f68", 0.35 * u) + g(700, 830, lerp(2.9, 3.1, u), embainhada(), 118) + poeira(t, 16);
  }, { silencio: 0.5, som: [[0.4, "sombra"]] }),
  L22(40, 37, "Pois eu vos digo:", (t, d) => fala22(t, d, { cara: "sereno", pose: "peito", olhar: [[0, -0.4], [1, 0.4]] }), { tr: "funde" }),
  L22(40, 37, "ainda é preciso que se cumpra em mim esta palavra da Escritura:", (t, d) => escritura(t, d, "rolo22a", `<rect x="-300" y="-250" width="600" height="500" fill="url(#ceu-noite)"/>${vezes(16, (i) => `<circle cx="${n1(-240 + sem(i) * 480)}" cy="${n1(-190 + sem(i + 7) * 180)}" r="3" fill="#fff"/>`)}` + clarao(-30, 60, 240, 0.8) + P("idoso", -20, 200, 1.35, t, { pose: "oferece", cara: "sereno", olhar: 0.5, cima: -0.4, roupa: PROFETA }) + g(112, 88, 0.55, `<path d="M-120 -26 H120 V30 H-120Z" fill="#f8ecc9"/><path d="M-96 -8 H80 M-96 10 H60" stroke="#a5855a" stroke-width="7"/><circle cx="-124" r="20" fill="#c9a062"/><circle cx="124" r="20" fill="#c9a062"/>`)), { tr: "luz" }),
  L22(40, 37, "‘Foi contado entre os malfeitores.’", (t, d) => {
    const c = [540, lerp(800, 760, ease(t / d)), 1.04];
    return cam(c, ceu("tarde"), 0.08) + multiplica("#8a6a9a", 0.35) + clarao(540, 760, 760, 1) + raios(540, 700, 1000, t, 28, 0.35) + cam(c, monte(1000, 40, 1, "#5a4a68"), 0.4) + cam(c, `<path d="M-1200 1200 Q200 1130 540 1000 Q880 1130 2300 1200 V2400 H-1200Z" fill="#3f3450"/>` + g(260, 1090, 1.05, cruz(1, "#4a3a50", "#3a2c40")) + g(820, 1090, 1.05, cruz(1, "#4a3a50", "#3a2c40")) + clarao(540, 760, 320, 0.95) + g(540, 1020, 1.35, cruz(1, "#8a5a3a", "#6b4426")));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L22(40, 37, "Porque o que foi escrito sobre mim", (t, d) => fala22(t, d, { cara: "sereno", pose: [[0, "maos"], [0.6, "peito"]], olhar: 0.3 }), { tr: "funde" }),
  L22(40, 37, "está chegando ao seu cumprimento.”", (t, d) => {
    const u = ease(t / d), c = [540, 800, lerp(1, 1.08, u)];
    return cenaculo(c, t, { semLampada: 1, luz: 0.3 }) + multiplica("#4a3f68", 0.3) + feixe(540, -200, 540, 1240, 100, 520, 0.6 * u) + cam(c, sombraDaCruz(540, 760, 1.25, 0.32 * u) + clarao(540, 880, 560, 0.8) + J(540, 1225, 2.4, t, { pose: "acolhe", fala: [[0, 1], [d - 0.4, 0]], cara: "sereno", olhar: 0, cima: 0.5 }));
  }, { tr: "luz" }),
  L22(41, 38, "Eles disseram: “Senhor,", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return cenaculo(c, t) + cam(c, clarao(540, 860, 620, 0.55) + J(830, 1225, 2.4, t, { dir: -1, pose: "maos", cara: "sereno", olhar: 0.7 }) + cabo(t, [["andre", -160, 1200, 1.95, { pose: "maos", cara: "surpresa", olhar: 0.7 }], ["pedro", 410, 1230, 2.2, { pose: [[0, "maos"], [0.5, "oferece"]], cara: "serio", fala: [[0, 0], [0.8, 1]], olhar: 0.7 }], ["tiago", 130, 1220, 2.05, { pose: "peito", cara: "serio", olhar: 0.7 }], ["joao", 1150, 1210, 1.95, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }]]));
  }, { tr: "funde" }),
  L22(41, 38, "aqui estão duas espadas.”", (t, d) => {
    const u = pop(t, 0.2, 0.4), v = pop(t, 0.7, 0.4);
    return `<rect x="-900" y="-300" width="2900" height="2700" fill="#6a5140"/>` + vezes(12, (i) => `<path d="M-900 ${180 + i * 150} H2000" stroke="#543f31" stroke-width="8"/>`) + clarao(540, 760, 820, 0.7) + g(660, 620, 2.4 * u, embainhada(), 108) + g(420, 960, 2.4 * v, embainhada(), -108);
  }, { som: [[0.3, "batida"], [0.8, "batida"]] }),
  L22(41, 38, "E Jesus lhes disse: “Basta.”", (t, d) => fala22(t, d, { pose: [[0, "maos"], [0.9, "prega"]], fala: [[0, 0], [1, 1], [d - 0.3, 0]], cara: "triste", olhar: [[0, -0.4], [0.9, 0]] }), { tr: "funde", silencio: 0.8 }),
];
