// inclui: 15-pecas.js
const Y = LARGO ? 850 : 820;
const planos = [
  Q15(1, 26, "Quando vier o Consolador,", (t, d) => {
    const c = zum(t, d, 1, 1.1, 540, LARGO ? 850 : 840), u = ease(t / d);
    return mar(c, t, { ceu: "madrugada", atras: clarao(540, 960, 1000, 1) }) + pombaDeLuz(t, lerp(300, 540, u), lerp(420, 700, u), lerp(0.7, 1.35, u), { r: lerp(130, 180, u) }) + sopro(t, 0.5);
  }, { tr: "luz", musica: "gloria", som: [[0, "vento"], [0.3, "coro"]] }),
  Q15(1, 26, "aquele Espírito de verdade", (t, d) => {
    const u = ease(t / (d * 0.6)), c = zum(t, d, 1.02, 1.12, 540, Y);
    return cenaculo(c, t) + multiplica("#1a2250", 0.6 * (1 - u)) + pombaDeLuz(t, 540, LARGO ? 400 : 480, 0.8 * (0.4 + 0.6 * u)) + cam(c, clarao(540, 960, 700, 0.9 * u) + G14(t, [["andre", 90, 1210, 1.85], ["tome", 1000, 1210, 1.85, { pose: "peito" }], ["pedro", 320, 1240, 2.1, { pose: "ora" }], ["joao", 560, 1250, 2.1, { pose: "peito" }], ["filipe", 800, 1240, 2.1, { pose: "ora" }]].map(([n, x, y, s, o = {}], i) => [n, x, y, s, { ...o, cima: 0.8, olhar: 0.2, cara: [[0, "triste"], [0.35 + i * 0.12, "riso"]] }])));
  }, { tr: "luz", som: [[0, "vento"]] }),
  Q15(1, 26, "que procede do Pai,", (t, d) => {
    const u = ease(t / d);
    return ceu("ouro") + clarao(540, LARGO ? 200 : 230, 1300, 1) + raios(540, LARGO ? 200 : 230, 1900, t, 40, 0.6) + nuvens(t, 1000, 10, "#fff6dc") + nuvens(t + 3, 1120, 10, "#fffdf6") + feixe(540, 200, 540, 1400, 120, 560, 0.7) + pombaDeLuz(t, 540, lerp(420, 800, u), lerp(0.7, 1.4, u));
  }, { tr: "luz", som: [[0, "coro"]] }),
  Q15(1, 26, "e que eu vos enviarei da parte do Pai,", (t, d) => {
    const u = ease(t / (d * 0.8)), c = zum(t, d, 1.02, 1.1, 540, LARGO ? 840 : 820);
    return cam(c, ceu("dia"), 0.08) + clarao(540, 420, 1100, 1) + raios(540, 420, 1600, t, 34, 0.5) + cam(c, J(540, LARGO ? 930 : 860, LARGO ? 1.6 : 1.95, t, { pose: "abre14", cara: "feliz", olhar: 0, cima: -0.5, roupa: VESTE })) + nuvens(t, LARGO ? 970 : 930, 8, "#fff") + pombaDeLuz(t, 540, lerp(900, LARGO ? 1030 : 1010, u), (LARGO ? 0.55 : 0.75) * u + 0.05) + cam(c, `<path d="M-900 1250 Q540 1190 2100 1250 V2400 H-900Z" fill="#7fbf62"/>`);
  }, { tr: "luz" }),
  Q15(1, 26, "ele dará testemunho de mim.", (t, d) => {
    const c = zum(t, d, 1.1, 1, 540, Y), g1 = [["mateus", -130, 1195, 1.8], ["simao", 1210, 1195, 1.8], ["tadeu", 90, 1205, 1.9], ["tome", 990, 1205, 1.9], ["pedro", 310, 1230, 2.05], ["joao", 775, 1230, 2.05]];
    return cenaculo(c, t, { semLampada: 1, janela: "ouro" }) + pombaDeLuz(t, 540, LARGO ? 340 : 400, 0.75) + cam(c, clarao(540, 900, 760, 0.8) + G14(t, g1.map(([n, x, y, s], i) => [n, x, y, s, { cara: "riso", pose: i % 2 ? "ora" : "peito", cima: 0.6 }])) + P("maria", 540, 1240, 2.15, t, { pose: "ora", cara: "feliz", cima: 0.6 }) + [...g1, ["m", 540, 1240, 2.15]].map(([n, x, y, s], i) => { const q = pop(t, 0.3 + i * 0.08, 0.35); return q <= 0 ? "" : lingua(t, x, y - 318 * s, 0.9 * q); }).join("")) + sopro(t, 0.4);
  }, { tr: "luz", som: [[0, "vento"]], pausa: 0.5 }),
  Q15(2, 27, "E também vós", (t, d) => {
    const c = zum(t, d, 1.04, 1.16, 540, LARGO ? 780 : 780);
    return campo(c, t, "ouro", { luz: 1 }) + cam(c, clarao(540, 880, 760, 0.8) + G14(t, [["tiago", 60, 1330, 2.4, { pose: "peito", cara: "feliz" }], ["andre", 1030, 1330, 2.4, { cara: "feliz" }], ["joao", 340, 1400, 2.75, { pose: "ora", cara: "riso", olhar: 0.2 }], ["pedro", 760, 1400, 2.75, { pose: "peito", cara: "riso", olhar: 0.2 }]]));
  }, { tr: "funde" }),
  Q15(2, 27, "dareis testemunho,", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 540, Y), v = t > d * 0.5, u = t - d * 0.5;
    return v ? cam(c, ceu("dia"), 0.08) + cam(c, nuvem(100, 300, 1), 0.2) + cam(c, [[-200, 520, "#d98a6a"], [60, 660, "#8fa8c9"], [760, 620, "#d9b06a"], [1040, 720, "#9a8fc0"], [1320, 560, "#c97a7a"]].map(([x, h, k]) => `<rect x="${x}" y="${1150 - h}" width="230" height="${h}" rx="10" fill="${k}"/>${vezes(12, (i) => `<rect x="${x + 34 + (i % 3) * 60}" y="${1180 - h + Math.floor(i / 3) * 110}" width="38" height="52" rx="6" fill="#fff3c0"/>`)}`).join(""), 0.75) + cam(c, `<path d="M-900 1130 H2100 V2400 H-900Z" fill="#b9b4ae"/><path d="M-900 1130 H2100 V1160 H-900Z" fill="#d8d3cc"/>` + G14(u, [["mae", 90, 1215, 1.95, { cara: "riso" }], ["medico", 310, 1235, 2.1, { pose: "peito", cara: "riso" }], ["avo", 545, 1240, 2.05, { pose: "levaDois", cara: "riso" }], ["jovem", 780, 1235, 2.1, { pose: "peito", cara: "riso" }], ["frade", 1000, 1215, 1.95, { cara: "riso" }], ["menina", 430, 1265, 1.8, { cara: "riso", pose: "ora" }], ["menino2", 665, 1265, 1.8, { cara: "riso" }]])) : jerusalem(c, t, "dia", { semTrilha: 1 }) + cam(c, `<path d="M-900 1160 H2100 V2400 H-900Z" fill="#d9b98a"/>` + clarao(540, 860, 480, 0.8) + g(540, 1190, 1.3, pedra(1)) + ap("pedro", 540, 1085, 1.95, t, { pose: "prega", fala: 1, cara: "riso", olhar: S(t * 3) * 0.6 }) + G14(t, [["mulher", 100, 1235, 1.95, { cara: "riso", cima: 0.6 }], ["homem2", 290, 1255, 1.95, { pose: "ora", cima: 0.6 }], ["mulher2", 800, 1255, 1.95, { cara: "riso", cima: 0.6 }], ["pastor", 990, 1235, 1.95, { pose: "peito", cima: 0.6 }]]));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q15(2, 27, "porque estais comigo", (t, d) => {
    const c = [540 + t * 30, Y, 1.05], x = 640 + t * 40;
    return vinhedo(c, t, "outono", { ceu: "tarde" }) + cam(c, clarao(x, 880, 560, 0.8) + ap("tome", x - 480, 1215, 1.85, t, { anda: "anda", pose: "maos", cara: "riso", olhar: 0.6 }) + ap("pedro", x - 265, 1245, 2.05, t, { anda: "anda", pose: "peito", cara: "riso", olhar: 0.6 }) + ap("joao", x + 285, 1245, 2.05, t, { anda: "anda", pose: "maos", cara: "riso", olhar: -0.5 }) + J(x, 1230, 2.3, t, { anda: "anda", pose: "maos", fala: 1, cara: "feliz", olhar: [[0, -0.6], [0.8, 0.6]] }));
  }, { tr: "funde", musica: "sereno", som: [[0, "passos"]] }),
  Q15(2, 27, "desde o princípio.”", (t, d) => {
    const c = zum(t, d, 1.14, 1, 540, LARGO ? 860 : 850);
    return mar(c, t, { ceu: "madrugada", x: LARGO ? 1100 : 840, barco: 1.05, atras: clarao(400, 980, 1000, 1) + raios(400, 980, 1300, t, 30, 0.4) }) + cam(c, `<path d="M-900 1180 Q200 1140 900 1230 T2100 1260 V2400 H-900Z" fill="#c9a07a"/>` + vezes(8, (i) => `<ellipse cx="${n1(330 - i * 80)}" cy="${1252 + (i % 2) * 22}" rx="18" ry="8" fill="#8a7460" opacity=".5"/>`) + J(330, 1235, 1.95, t, { pose: "estende", cara: "feliz", olhar: 0.7 }) + ap("andre", 600, 1250, 1.75, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7, cima: 0.3 }) + ap("joao", 780, 1262, 1.75, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7, cima: 0.3 })) + bando(240 + t * 90, 430, t, 5, "#fff");
  }, { tr: "luz", som: [[0, "agua"]], pausa: 1 }),
];
