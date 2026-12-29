// inclui: 16-pecas.js
const quartoNoite = (c, t, o = {}) => casaDentro(c, t, { noite: 1 }) + clarao(540, 940, 700, o.luz ?? 0.8);
const cortina16 = (t, u = 0) => `<rect x="150" y="430" width="780" height="26" rx="12" fill="#7d4f2a"/>` + [-1, 1].map((l) => `<path d="M${540 + l * 380} 446 H${540 + l * 380 * u} Q${n1(540 + l * (380 * u + 20 + S(t * 2) * 6))} 800 ${540 + l * 380 * u} 1180 H${540 + l * 380}Z" fill="#c98a6a"/>${vezes(5, (i) => `<path d="M${n1(540 + l * lerp(380 * u, 380, (i + 0.6) / 5))} 456 Q${n1(540 + l * lerp(380 * u, 380, (i + 0.6) / 5) + S(t * 2 + i) * 8)} 800 ${n1(540 + l * lerp(380 * u, 380, (i + 0.6) / 5))} 1176" stroke="#a86a4e" stroke-width="8" fill="none"/>`)}`).join("");
const familia16 = (t, x, y, s, l) => fileira(t, l, l.map((_, i) => x + (i - (l.length - 1) / 2) * 190 * s / 1.9), y, s, (i, X) => ({ pose: "ora", cara: i % 2 ? "reza" : "feliz", cima: i % 2 ? -0.4 : 0.6, dir: X < 540 ? 1 : -1 }));
const planos = [
  Q16(1, 20, "Em verdade, em verdade vos digo:", (t, d) => {
    const c = Z(t, d, 1.3, 1.45, 540, 800);
    return terraco16(c, t, { luz: 0.8 }) + cam(c, clarao(540, 820, 520, 0.6) + G14(t, [["J", 540, 1290, 2.6, { fala: 1, cara: "serio", olhar: [[0, 0.5], [0.9, -0.4]], pose: [[0, "peito"], [0.8, "acolhe"]] }], ["joao", 70, 1290, 2.2, { dir: 1, cara: "surpresa", olhar: 0.8 }], ["pedro", 1020, 1290, 2.2, { dir: -1, cara: "surpresa", olhar: 0.8 }]]));
  }, { tr: "luz", musica: "noite" }),
  Q16(1, 20, "vós ides chorar e gemer,", (t, d) => {
    const c = Z(t, d, 1.04, 1.14, 540);
    return cenaculo(c, t, { semLampada: 1, luz: 0.2 }) + multiplica("#4f5590", 0.45) + cam(c, clarao(540, 1100, 380, 0.5) + MARIA16(540, 1235, 2.2, t, { cara: "triste", cima: -0.4 }) + G14(t, [["joao", 270, 1255, 2.15, { dir: 1, pose: "peito", cara: "triste", lagrima: 1, olhar: 0.6, cima: -0.5, balanca: 1 }], ["pedro", 820, 1255, 2.15, { dir: -1, pose: "abraca", cara: "triste", lagrima: 1, cima: -0.8, balanca: 1 }], ["andre", 10, 1220, 1.95, { cara: "triste", cima: -0.7 }], ["filipe", 1080, 1220, 1.95, { cara: "triste", cima: -0.7 }], ["tadeu", -200, 1210, 1.9, { cara: "triste", cima: -0.7 }], ["menor", 1290, 1210, 1.9, { cara: "triste", cima: -0.7 }]]));
  }, { tr: "funde", som: [[0.1, "vento"]] }),
  Q16(1, 20, "e o mundo vai se alegrar.", (t, d) => {
    const c = pan(t, d, 500, 600, 1.05);
    return rua(c, t, "tarde") + cam(c, vezes(9, (i) => `<path d="M${-460 + i * 230} ${420 + (i % 2) * 20} q115 70 230 0" stroke="#7d4f2a" stroke-width="6" fill="none"/>` + g(-345 + i * 230, 470, 1, `<path d="M-26 0 H26 L0 58Z" fill="${["#e8604c", "#f6c95c", "#5aa9d6", "#7cc46a"][i % 4]}"/>`, S(t * 4 + i) * 8)) + G14(t, [["homem", 150, 1235, 2, { pose: "alegria", cara: "riso", pula: 1 }], ["mulher2", 390, 1250, 2, { pose: "acena", cara: "riso" }], ["homem2", 660, 1250, 2, { pose: "alegria", cara: "riso" }], ["fariseu", 910, 1235, 2, { pose: "maos", cara: "riso" }], ["mulher", -110, 1225, 1.95, { pose: "alegria", cara: "riso" }], ["idoso", 1160, 1225, 1.95, { pose: "acena", cara: "riso" }]].map((l, i) => { l[2] += -Math.abs(S(t * 6 + i * 1.3)) * 26; return l; })));
  }, { tr: "desliza", som: [[0.1, "risada"]] }),
  Q16(1, 20, "Vós ficareis tristes,", (t, d) => {
    const c = Z(t, d, 1.1, 1.02, 560);
    return campo(c, t, "tempestade", { semFlor: 1 }) + cam(c, g(80, 1220, 1.5, oliveira(t, 1, 1)) + g(1040, 1210, 1.4, oliveira(t, 2, 1)) + ap("pedro", 560, 1250, 2.4, t, { pose: [[0, "peito"], [1, "abraca"]], cara: "triste", cima: -0.9, lagrima: 1, balanca: 1 }) + (LARGO ? ap("simao", -170, 1230, 2, t, { cara: "triste", cima: -0.7 }) + ap("tiago", 1290, 1230, 2, t, { dir: -1, cara: "triste", cima: -0.7 }) : "")) + chuva(t, 60, 0.45);
  }, { tr: "funde", som: [[0, "agua"]] }),
  Q16(1, 20, "mas a vossa tristeza vai se transformar em alegria.", (t, d) => {
    const c = Z(t, d, 1.02, 1.1, 560), u = ease((t - 0.5) / 1);
    return campo(c, t, "tempestade", { semFlor: 1 }) + op(1 - u, chuva(t, 50, 0.4)) + op(u, campo(c, t, "dia", {}) + clarao(540, 260, 900, 0.8) + `<g fill="none" stroke-width="30" opacity=".55">${["#ff7f7f", "#ffc46a", "#fff08a", "#8fdc8f", "#7fc4ff", "#b59aff"].map((k, i) => `<path d="M${-420 + i * 30} 1130 A${960 - i * 30} ${960 - i * 30} 0 0 1 ${1500 - i * 30} 1130" stroke="${k}"/>`).join("")}</g>`) + cam(c, semear(t, u * 1.2, 18, 1280) + G14(t, [["pedro", 540, 1250, 2.4, { pose: [[0, "abraca"], [1, "alegria"]], cara: [[0, "triste"], [0.9, "surpresa"], [1.4, "riso"]], cima: [[0, -0.8], [1, 0.5]] }], ["joao", 150, 1230, 2.05, { pose: [[0, "peito"], [1.2, "alegria"]], cara: [[0, "triste"], [1.2, "riso"]] }], ["andre", 940, 1230, 2.05, { pose: [[0, "maos"], [1.3, "acena"]], cara: [[0, "triste"], [1.3, "riso"]] }], ["simao", -140, 1215, 1.95, { cara: [[0, "triste"], [1.3, "riso"]] }], ["tiago", 1230, 1215, 1.95, { cara: [[0, "triste"], [1.4, "riso"]] }]]));
  }, { tr: "funde", musica: "gloria", som: [[0.7, "coro"]], pausa: 0.9 }),
  Q16(2, 21, "Quando a mulher está para dar à luz, fica triste,", (t, d) => {
    const c = Z(t, d, 1.02, 1.12, 540);
    return quartoNoite(c, t) + cam(c, `<path d="M-60 1215 H1140" stroke="#000" stroke-opacity=".08" stroke-width="30"/>` + espera(500, 1245, 2.35, t, { dir: 1, cara: [[0, "feliz"], [1.1, "triste"]], cima: -0.3, olhar: 0.5 }) + papai(850, 1240, 2.25, t, { dir: -1, pose: "maos", cara: [[0, "feliz"], [1.2, "surpresa"]], olhar: 0.7 }) + quem("idosa", 160, 1240, 2.05, t, { dir: 1, pose: "ombro16", cara: "feliz", olhar: 0.7 }) + (LARGO ? g(-250, 1215, 1.2, `<path d="M-130 -10 Q-140 -100 0 -106 Q140 -100 130 -10 Q90 40 0 40 Q-90 40 -130 -10Z" fill="#a5713f"/><path d="M-116 -30 Q0 -80 116 -30 Q90 -90 0 -94 Q-90 -90 -116 -30Z" fill="#fffaf0"/>`) + g(1230, 1210, 1.2, jarro16()) : ""));
  }, { tr: "luz", musica: "noite", som: [[0.1, "vento"]] }),
  Q16(2, 21, "porque chegou a sua hora.", (t, d) => {
    const c = pan(t, d, 480, 600, 1.06), x = 540 + S(t * 2.2) * 170;
    return quartoNoite(c, t, { luz: 0.6 }) + cam(c, cortina16(t) + clarao(540, 800, 300, 0.35) + papai(x, 1255, 2.2, t, { dir: C(t * 2.2) > 0 ? 1 : -1, anda: "anda", pose: undefined, cara: "surpresa", olhar: 0.6 }) + (LARGO ? quem("idoso", -190, 1225, 2, t, { dir: 1, pose: "ora", cara: "reza" }) + quem("menino", 1210, 1250, 1.95, t, { dir: -1, pose: "maos", cara: "surpresa" }) : ""));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  Q16(2, 21, "Mas, depois que a criança nasce,", (t, d) => {
    const c = Z(t, d, 1.04, 1.16, 540);
    return casaDentro(c, t) + clarao(540, 820, 900, 0.95) + raios(540, 820, 1000, t, 26, 0.3) + cam(c, leito(t, 540, 1290, 1.9, mamae(540, 1270, 2.15, t, { ...comBebe, cara: "riso", cima: -0.5, olhar: -0.4 })) + papai(150, 1280, 2.25, t, { dir: 1, pose: "peito", cara: [[0, "surpresa"], [0.7, "riso"]], olhar: 0.8 }) + quem("idosa", 950, 1280, 2.1, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }));
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"]] }),
  Q16(2, 21, "ela já não se lembra da dor,", (t, d) => casaDentro([540, 740, 1.3], t) + clarao(540, 820, 820, 0.95) + mamae(LARGO ? 540 : 520, LARGO ? 1310 : 1420, lerp(3, 3.2, ease(t / d)) * (LARGO ? 0.86 : 1), t, { ...comBebe, cara: "riso", cima: -0.6, olhar: -0.5, balanca: 1 }) + (LARGO ? papai(980, 1320, 2.4, t, { dir: -1, cara: "riso", olhar: 0.8, pose: "peito" }) + quem("idosa", 90, 1320, 2.3, t, { dir: 1, cara: "riso", olhar: 0.8, pose: "ora" }) : "") + vezes(6, (i) => { const u = (t * 0.45 + i / 6) % 1; return op(S(u * PI), g(300 + sem(i) * 520, 720 - u * 420, 0.42 + sem(i + 2) * 0.3, coracao16)); }), { tr: "funde", som: [[0.5, "risada"]] }),
  Q16(2, 21, "de tanta alegria por ter nascido um homem no mundo.", (t, d) => {
    const c = Z(t, d, 1.1, 1);
    return campo(c, t, "dia", {}) + clarao(540, 300, 800, 0.8) + cam(c, papai(540, 1240, 2.1, t, { pose: "levanta16", cara: "riso", cima: 0.8 }) + g(LARGO ? 530 : 530, 520 + S(t * 4) * 12, 1.7, nenem(t, { acordado: 1, pele: PELE[1], cabelo: "#3a2413" })) + mamae(260, 1250, 2.1, t, { pose: "ora", cara: "riso", olhar: 0.7, cima: 0.6 }) + fileira(t, ["menino", "avo", "mulher", "menina2"], LARGO ? [840, 1060, -20, 1290] : [830, 1030, 40], 1240, 1.95, (i, x, n) => ({ dir: x < 540 ? 1 : -1, pose: ["alegria", "acena", "ora", "alegria"][i], cara: "riso", cima: 0.6 })));
  }, { tr: "luz", som: [[0.1, "passaros"], [0.7, "risada"]], pausa: 0.9 }),
  Q16(3, 22, "Assim também vós agora estais tristes.", (t, d) => {
    const c = Z(t, d, 1.06, 1.2, 540);
    return noTerraco(t, c, [["J", 540, 1235, 2.35, { pose: [[0, "acolhe"], [0.6, "sobre14"]], fala: 1, cara: "feliz", olhar: [[0, -0.7], [0.9, 0.7]], cima: -0.2 }], ["joao", 220, 1255, 2.1, { dir: 1, cara: "triste", olhar: 0.7, cima: 0.2 }], ["andre", 870, 1255, 2.1, { dir: -1, cara: "triste", olhar: 0.7, cima: 0.2 }], ["pedro", -60, 1230, 2, { dir: 1, cara: "triste", olhar: 0.7 }], ["bartolomeu", 1140, 1230, 2, { dir: -1, cara: "triste", olhar: 0.7 }]], { luz: 0.7 });
  }, { tr: "funde", musica: "sereno" }),
  Q16(3, 22, "Mas eu vos verei de novo,", (t, d) => {
    const c = Z(t, d, 1.02, 1.12, 540);
    return praia(c, t, "madrugada") + clarao(330, 760, 760, 0.9) + cam(c, vivo(300, 1235, 2.35, t, { dir: 1, pose: "acena", cara: "riso", olhar: 0.8, luz: 0.7 }) + g(lerp(960, 860, ease(t / d)), 1090 + S(t * 2) * 6, 1.05, barco(t, G14(t, [["pedro", 90, -26, 1, { dir: -1, pose: "alegria", cara: "riso" }], ["joao", -90, -26, 0.98, { dir: -1, pose: "aponta", cara: "riso" }]]))) + g(80, 1290, 0.8, `<path d="M-60 0 L60 -20 M-60 -20 L60 0" stroke="#5a3a1f" stroke-width="18" stroke-linecap="round"/>`) + g(80, 1268, 0.8, chama(t)) + (LARGO ? g(-300, 1220, 1.2, palmeira(t)) : ""));
  }, { tr: "luz", musica: "gloria", som: [[0, "agua"], [0.6, "coro"]] }),
  Q16(3, 22, "e o vosso coração ficará cheio de alegria,", (t, d) => {
    const c = Z(t, d, 1.02, 1.12), u = ease((t - 0.3) / 1);
    return cenaculo(c, t, { semLampada: 1, janela: "ouro", luz: 0.9 }) + cam(c, vivo(540, 1200, 2.3, t, { pose: "acolhe", cara: "riso", olhar: [[0, -0.6], [1.2, 0.6]], luz: 0.8 }) + G14(t, [["tome", 240, 1255, 2.1, { dir: 1, cara: "riso", pose: "ora", olhar: 0.7 }], ["filipe", 850, 1255, 2.1, { dir: -1, cara: "riso", pose: "peito", olhar: 0.7 }], ["tiago", -30, 1225, 2, { cara: "riso", pose: "alegria" }], ["tadeu", 1120, 1225, 2, { cara: "riso", pose: "alegria" }]]) + [[240, 1255, 2.1], [850, 1255, 2.1], [-30, 1225, 2], [1120, 1225, 2]].map(([x, y, s]) => peitoAceso(x, y, s, 0.9 * u)).join(""));
  }, { tr: "funde", som: [[0.5, "risada"]] }),
  Q16(3, 22, "e ninguém vai tirar de vós essa alegria.", (t, d) => {
    const c = Z(t, d, 1.1, 1.02);
    return campo(c, t, "tempestade", { semFlor: 1 }) + rajada(t, 12) + cam(c, clarao(540, 960, 760, 0.95) + `<circle cx="540" cy="1000" r="${n1(500 + S(t * 2) * 12)}" fill="#ffe9a8" opacity=".28"/>` + G14(t, [["andre", 60, 1220, 1.95, { cara: "riso", dir: 1 }], ["simao", 1020, 1220, 1.95, { cara: "riso", dir: -1 }], ["joao", 290, 1245, 2.1, { cara: "riso", dir: 1, pose: "sobre14" }], ["mateus", 790, 1245, 2.1, { cara: "riso", dir: -1, pose: "sobre14" }], ["pedro", 540, 1255, 2.25, { cara: "riso", pose: "alegria" }]]) + semear(t, 1.2, 10, 1300)) + vezes(3, (i) => nuvem(-200 + i * 700, 250 + (i % 2) * -30, 1.9, 0.9, "#4d5a6b"));
  }, { tr: "funde", som: [[0, "vento"]], pausa: 0.9 }),
];
