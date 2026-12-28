// inclui: 22-pecas.js
const REIS = ["#7a3f96", "#a8323f", "#2f6a8a"];
const corte = (c, t) => cam(c, `<rect x="-900" y="-500" width="2900" height="1640" fill="#c98a6a"/>${vezes(9, (i) => `<rect x="${-640 + i * 290}" y="-500" width="64" height="1640" fill="#e8c9a0"/><rect x="${-606 + i * 290}" y="-500" width="30" height="1640" fill="#000" opacity=".08"/>`)}${vezes(8, (i) => `<path d="M${-560 + i * 290} 180 h178 v300 l-89 60 l-89 -60Z" fill="${REIS[i % 3]}" opacity=".85"/>`)}`, 0.75) + cam(c, `<rect x="-900" y="1120" width="2900" height="1300" fill="#8f5a44"/><path d="M330 1120 H750 L900 1420 H180Z" fill="#a8323f"/>`);
const planos = [
  L22(25, 24, "Surgiu também entre eles uma discussão", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return cenaculo(c, t) + cam(c, clarao(540, 860, 620, 0.5) + cabo(t, [["andre", -190, 1190, 1.9, { pose: "maos", cara: "surpresa", olhar: 0.7 }], ["filipe", 1280, 1190, 1.9, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7 }], ["mateus", 30, 1210, 2, { pose: "oferece", cara: "serio", fala: [[0, 1], [1.2, 0]], olhar: 0.7 }], ["pedro", 270, 1230, 2.15, { pose: [[0, "maos"], [1, "peito"]], cara: "surpresa", fala: [[0, 0], [1.2, 1]], olhar: [[0, -0.6], [1.2, 0.7]] }], ["tiago", 800, 1230, 2.15, { dir: -1, pose: [[0, "oferece"], [1.4, "maos"]], cara: "serio", fala: [[0, 1], [1.4, 0]], olhar: 0.7 }], ["tome", 1050, 1210, 2, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }]]));
  }, { tr: "funde" }),
  L22(25, 24, "sobre qual deles devia ser considerado o maior.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease((t - 0.5) / 0.6), v = ease((t - 1.5) / 0.6);
    return cenaculo(c, t) + cam(c, clarao(540, 860, 620, 0.5) + J(-150, 1210, 2.15, t, { pose: "maos", cara: "triste", olhar: 0.7 }) + cabo(t, [["joao", 1230, 1200, 1.9, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7, cima: 0.3 }], ["pedro", 330, 1230 - 34 * u, 2.2, { pose: "peito", cara: "serio", olhar: 0.7, cima: 0.4 * u }], ["tiago", 740, 1230 - 34 * v, 2.2, { dir: -1, pose: "peito", cara: "serio", olhar: 0.7, cima: 0.4 * v }]]) + `<rect x="230" y="${n1(1230 - 34 * u)}" width="200" height="${n1(36 * u + 2)}" rx="8" fill="#7d4f2a"/><rect x="640" y="${n1(1230 - 34 * v)}" width="200" height="${n1(36 * v + 2)}" rx="8" fill="#7d4f2a"/>`);
  }),
  L22(26, 25, "Jesus lhes disse:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return cenaculo(c, t) + cam(c, clarao(540, 840, 640, 0.75) + cabo(t, [["andre", -210, 1190, 1.85, { pose: "maos", olhar: 0.7 }], ["pedro", 10, 1210, 2, { pose: "maos", cara: "surpresa", olhar: 0.7 }], ["mateus", 210, 1225, 2.05, { pose: "peito", cara: "surpresa", olhar: 0.7 }], ["tiago", 880, 1225, 2.05, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }], ["joao", 1080, 1210, 2, { dir: -1, pose: "ora", olhar: 0.7 }], ["filipe", 1300, 1190, 1.85, { dir: -1, pose: "maos", olhar: 0.7 }]]) + J(540, 1225, 2.4, t, { pose: [[0, "maos"], [0.3, "acolhe"]], fala: [[0, 0], [0.4, 1]], olhar: [[0, -0.6], [0.9, 0.6]] }));
  }, { tr: "funde" }),
  L22(26, 25, "“Os reis das nações dominam sobre elas,", (t, d) => {
    const c = zum(t, d, 1.1, 1);
    return corte(c, t) + cam(c, g(540, 1100, 1.55, trono) + P("rei", 540, 1120, 2.15, t, { ajoelha: 0.35, pose: "aponta", cara: "serio", olhar: 0.6 }) + gente22(t, [["soldado", 180, 1190, 1.9, { cara: "serio", olhar: 0.4 }], ["soldado", 900, 1190, 1.9, { dir: -1, cara: "serio", olhar: 0.4 }], ["homem", -110, 1250, 1.8, { pose: "maos", cara: "triste", olhar: 0.5, cima: -0.8 }], ["mulher", 1190, 1250, 1.8, { dir: -1, pose: "maos", cara: "triste", olhar: 0.5, cima: -0.8 }], ["idoso", -330, 1250, 1.75, { pose: "maos", cara: "triste", olhar: 0.5, cima: -0.8 }], ["homem2", 1400, 1250, 1.75, { dir: -1, pose: "maos", cara: "triste", olhar: 0.5, cima: -0.8 }]]));
  }, { tr: "funde", som: [[0.3, "batida"]] }),
  L22(26, 25, "e os que exercem autoridade sobre elas", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease(t / d);
    return corte(c, t) + cam(c, gente22(t, [["homem", lerp(20, 230, u), 1200, 1.75, { anda: "anda", pose: "carrega", cara: "triste", olhar: 0.5, cima: -0.3, mao: "" }], ["homem2", lerp(-230, -20, u), 1215, 1.75, { anda: "anda", pose: "carrega", cara: "triste", olhar: 0.5, cima: -0.3 }]]) + [lerp(20, 230, u), lerp(-230, -20, u)].map((x) => g(x + 14, 1040, 1.1, `<rect x="-62" y="-60" width="124" height="96" rx="8" fill="#a56d3f"/><path d="M-62 -14 H62 M0 -60 V36" stroke="#6b4426" stroke-width="8"/>`)).join("") + P("rei", 760, 1225, 2.4, t, { dir: -1, pose: "maos", cara: "serio", olhar: 0.5, roupa: { tunica: "#a8323f", manto: "#5a2436" } }) + gente22(t, [["soldado", 1070, 1200, 2, { dir: -1, cara: "serio", olhar: 0.4 }], ["soldado", 1310, 1190, 1.95, { dir: -1, cara: "serio", olhar: 0.4 }]]));
  }),
  L22(26, 25, "são chamados benfeitores.", (t, d) => {
    const c = zum(t, d, 1, 1.08), u = pop(t, 0.2, 0.5);
    return rua(c, t, "dia") + cam(c, clarao(540, 700, 420, 0.4) + `<rect x="400" y="1010" width="280" height="200" fill="#d9cbb0"/><rect x="376" y="984" width="328" height="36" rx="6" fill="#efe4cc"/><rect x="376" y="1196" width="328" height="34" rx="6" fill="#c4b392"/>` + g(540, 990, u, `<g>${recorte(P("rei", 0, 0, 1.75, t * 0, { pose: "alto" }), "#b8a784")}</g>`) + gente22(t, [["homem2", 110, 1240, 1.95, { pose: "maos", cara: "serio", olhar: 0.7, cima: 0.7 }], ["mulher2", 950, 1240, 1.95, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7, cima: 0.7 }], ["idosa", -120, 1225, 1.85, { pose: "maos", cara: "triste", olhar: 0.7, cima: 0.6 }], ["homem", 1170, 1225, 1.85, { dir: -1, pose: "maos", cara: "serio", olhar: 0.7, cima: 0.6 }]]));
  }, { tr: "funde" }),
  L22(27, 26, "Mas entre vós não deve ser assim.", (t, d) => fala22(t, d, { pose: [[0, "maos"], [0.5, "peito"], [1.6, "acolhe"]], olhar: [[0, 0.4], [0.9, -0.4], [1.7, 0.2]] }), { tr: "funde", musica: "sereno" }),
  L22(27, 26, "Ao contrário, o maior entre vós seja como o menor,", (t, d) => {
    const c = chao(t, d, 1.02, 1.1), u = ease((t - 0.3) / 0.8);
    return rua(c, t, "dia") + cam(c, clarao(560, 960, 560, 0.8) + (u < 0.35 ? ap("pedro", 380, 1230, 2.2, t, { cara: "feliz", pose: "maos", olhar: 0.7, cima: -0.4 }) : apDeJoelhos("pedro", 380, 1240, 2.2, t, { cara: "riso", pose: "escuta22", olhar: 0.7, cima: 0 })) + gente22(t, [["menino", 700, 1245, 2, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7, cima: 0.1 }], ["mulher", 960, 1215, 2, { dir: -1, pose: "peito", olhar: 0.6 }]]) + ap("joao", 40, 1210, 1.95, t, { cara: "feliz", pose: "peito", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.3, "passaros"]] }),
  L22(27, 26, "e quem governa seja como quem serve.", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), u = ease((t - 0.3) / 0.7);
    return casaDentro(c, t) + cam(c, clarao(540, 900, 600, 0.8) + ap("tiago", 350, 1225, 2.2, t, { pose: "oferece", cara: "feliz", olhar: 0.7, cima: -0.1 }) + P("idosa", 800, 1245, 2.05, t, { dir: -1, ajoelha: 0.4, pose: "escuta22", cara: "riso", olhar: 0.7, cima: 0.2, k: 2 }) + P("idoso", 1080, 1235, 1.95, t, { dir: -1, ajoelha: 0.4, pose: "maos", cara: "feliz", olhar: 0.7, k: 4 }) + ap("andre", 30, 1210, 2, t, { pose: "leva", cara: "feliz", olhar: 0.7, mao: g(6, -20, 0.55, cantaro()) }) + g(lerp(560, 620, u), 965, 0.95, ervas(0.8)));
  }, { tr: "funde" }),
  L22(28, 27, "Pois quem é maior,", (t, d) => fala22(t, d, { pose: "acolhe", olhar: [[0, -0.5], [0.7, 0.5]], cima: 0.1 }), { tr: "funde" }),
  L22(28, 27, "o que está sentado à mesa ou o que serve?", (t, d) => {
    const c = zum(t, d, 1.1, 1.02), x = lerp(-120, 170, ease(t / 1.6)), a = t < 1.6;
    return casaDentro(c, t) + cam(c, clarao(560, 860, 640, 0.6) + P("homem2", 640, 1165, 2.05, t, { ajoelha: 0.3, pose: "maos", olhar: -0.6, k: 2, roupa: { tunica: "#7a3f96", manto: "#e8c46a" } }) + P("mulher2", 920, 1165, 1.95, t, { dir: -1, ajoelha: 0.3, pose: "maos", olhar: 0.6, k: 5 }) + `<rect x="430" y="1040" width="1300" height="46" rx="14" fill="#a56d3f"/><path d="M500 1080 V1260 M1120 1080 V1260" stroke="#7d4f2a" stroke-width="34"/>` + [600, 820, 1010, 1240].map((q, i) => g(q, 1034, 0.95, i % 2 ? chato() : prato(0.85))).join("") + P("homem", x, 1235, 2.15, t, { anda: a ? "anda" : 0, pose: "oferece", cara: "feliz", olhar: 0.7, k: 1 }) + g(x + 190, 985, 0.9, ervas(0.85)));
  }),
  L22(28, 27, "Não é o que está sentado à mesa?", (t, d) => fala22(t, d, { pose: [[0, "maos"], [0.8, "oferece"]], olhar: [[0, 0.5], [1, -0.4]] })),
  L22(29, 27, "Pois eu estou no meio de vós", (t, d) => {
    const c = zum(t, d, 1.04, 1.16, 540, 850);
    return ceia22(t, c, { pose: [[0, "peito"], [0.7, "acolhe"]], fala: 1, olhar: [[0, -0.6], [1.1, 0.6]] }, (n, i) => ({ pose: i % 2 ? "peito" : "maos", cara: "feliz" }), { luz: 0.8 });
  }, { tr: "funde" }),
  L22(29, 27, "como aquele que serve.", (t, d) => {
    const c = chao(t, d, 1, 1.08);
    return sala(c, t, { semMesa: 1 }) + cam(c, clarao(520, 1000, 620, 0.85) + sentado("joao", 790, 1215, 2.05, t, { dir: -1, bacia: 1, cara: "feliz", olhar: 0.6, cima: -0.5, pesX: 20 }) + servoDeJoelhos(400, 1240, 2.2, t, { olhar: 0.7, cima: -0.4, tomba: 8 }) + ap("pedro", 1130, 1200, 1.95, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7, cima: -0.3 }) + ap("andre", -40, 1200, 1.9, t, { pose: "ora", cara: "feliz", olhar: 0.7, cima: -0.3 }));
  }, { tr: "luz", som: [[0.3, "agua"]], silencio: 0.8 }),
  L22(30, 28, "Vós sois os que permanecestes comigo", (t, d) => {
    const c = [lerp(480, 600, ease(t / d)), 800, 1.12];
    return cenaculo(c, t) + cam(c, clarao(540, 840, 640, 0.75) + cabo(t, [["filipe", -230, 1195, 1.9, { pose: "maos", olhar: 0.7 }], ["mateus", -20, 1210, 1.95, { pose: "ora", olhar: 0.7 }], ["pedro", 210, 1230, 2.1, { pose: "peito", olhar: 0.7 }], ["joao", 870, 1230, 2.1, { dir: -1, pose: "peito", olhar: 0.7 }], ["tiago", 1090, 1210, 1.95, { dir: -1, pose: "maos", olhar: 0.7 }], ["andre", 1300, 1195, 1.9, { dir: -1, pose: "ora", olhar: 0.7 }]]) + J(540, 1230, 2.4, t, { pose: "abraco", fala: 1, olhar: [[0, -0.6], [1.2, 0.6]] }));
  }, { tr: "funde" }),
  L22(30, 28, "nas minhas provações.", (t, d) => {
    const x = t * 40, c = [540, 800, 1.06];
    return cam(c, ceu("tempestade"), 0.08) + cam(c, nuvem(-300 + t * 40, 330, 2.4, 0.9, "#565e78") + nuvem(500 + t * 30, 260, 2.6, 0.95, "#4a5168"), 0.4) + cam(c, monte(980, 50, 1, "#5a6474"), 0.4) + cam(c, `<path d="M-1200 1130 Q500 1080 2300 1130 V2400 H-1200Z" fill="#6f7468"/>` + clarao(680 + x, 920, 560, 0.75) + cabo(t, [["andre", -170 + x, 1190, 1.8, { anda: "anda", cara: "serio", olhar: 0.6 }], ["tiago", 30 + x, 1205, 1.9, { anda: "anda", cara: "serio", olhar: 0.6 }], ["joao", 230 + x, 1200, 1.9, { anda: "anda", cara: "feliz", olhar: 0.7 }], ["pedro", 430 + x, 1215, 2, { anda: "anda", cara: "serio", olhar: 0.7 }]]) + J(680 + x, 1220, 2.25, t, { anda: "anda", cara: "feliz", olhar: 0.5, cima: 0.2 })) + rajada(t * 0.6, 4) + folhas(t, 12, "#8a9a7a");
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  L22(31, 29, "Por isso eu preparo para vós o Reino,", (t, d) => {
    const u = ease(t / d), c = [540, lerp(840, 780, u), 1.03];
    return gloria22(c, t, 480, u) + cam(c, clarao(540, 700, 560, 0.8) + `<path d="M170 1230 V620 Q540 170 910 620 V1230" fill="none" stroke="${OURO}" stroke-width="46"/><path d="M210 1230 V632 Q540 230 870 632 V1230Z" fill="#fffaf0" opacity="${n1(0.5 + 0.4 * u)}"/>` + nuvens(t, 1130, 9, "#ffe3b0") + J(540, 1200, 2.25, t, { pose: "acolhe", fala: 1, roupa: VESTE, olhar: 0 }) + nuvens(t, 1230));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  L22(31, 29, "como o meu Pai o preparou para mim,", (t, d) => { const u = ease(t / 1); return salaPerto(t, { luz: 0.4 }) + feixe(540, -200, 540, 1400, 140, 660, 0.8 * u) + clarao(540, 100, 1100, 0.95 * u) + raios(540, 60, 1300 * u, t, 30, 0.35) + clarao(540, 820, 760, 0.6) + J(540, 1450, lerp(3, 3.15, t / d), t, { pose: [[0, "maos"], [0.5, "ora"]], fala: [[0, 1], [d - 0.4, 0]], olhar: 0, cima: 1 }); }, { tr: "luz" }),
  L22(32, 30, "para que comais e bebais à minha mesa no meu Reino,", (t, d) => {
    const c = zum(t, d, 1.1, 1, 540, 840);
    return gloria22(c, t, 560, 1) + cam(c, nuvens(t, 1000, 9, "#ffe3b0"), 0.7) + cam(c, onze(t, (n, i) => ({ cara: i % 3 ? "feliz" : "riso", pose: ["ora", "peito", "maos"][i % 3], olhar: 0.8, cima: 0.2 })) + clarao(540, 820, 460, 0.9) + J(540, 1180, 2.1, t, { pose: "acolhe", roupa: VESTE, olhar: 0 }) + `<path d="M-900 1050 H2000 V1210 H-900Z" fill="#fffaf0"/><path d="M-900 1046 H2000 M-900 1180 H2000" stroke="${OURO}" stroke-width="12"/>` + nuvens(t, 1250));
  }, { tr: "funde" }),
  L22(32, 30, "e vos senteis em tronos", (t, d) => {
    const c = [lerp(420, 660, ease(t / d)), 800, 1.06];
    return gloria22(c, t, 420, 1) + cam(c, nuvens(t, 960, 9, "#ffe3b0"), 0.7) + cam(c, ["andre", "tiago", "pedro", "joao", "filipe", "mateus"].map((n, i) => { const x = -210 + i * 300; return g(x, 1170, pop(t, 0.1 + i * 0.1, 0.4), `<g transform="scale(1.15)">${trono.replace(/<circle[^>]*>/, "")}</g>`) + ap(n, x, 1190, 1.7, t, { ajoelha: 0.35, cara: "feliz", pose: i % 2 ? "maos" : "peito", olhar: 0, cima: 0.1 }); }).join("") + nuvens(t, 1230));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  L22(32, 30, "para julgar as doze tribos de Israel.”", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return cam(c, ceu("madrugada"), 0.08) + clarao(540, 470, 1000, 0.9) + vezes(12, (i) => { const a = -PI + (i + 0.5) * PI / 12; return clarao(540 + C(a) * 470, 640 + S(a) * 250, 90, 0.8) + estrelinha(540 + C(a) * 470, 640 + S(a) * 250, 1.25 * pop(t, 0.1 + i * 0.08, 0.35), S(t + i) * 8); }) + cam(c, monte(990, 34, 1, "#b59a7a"), 0.5) + cam(c, `<path d="M-1200 1110 Q500 1060 2300 1110 V2400 H-1200Z" fill="#cfae7a"/>` + gente22(t, [["idosa", -290, 1190, 1.75], ["homem", -120, 1205, 1.8], ["menina", 40, 1235, 1.8], ["mulher", 200, 1210, 1.9], ["idoso", 390, 1220, 1.95], ["menino", 540, 1255, 1.8], ["homem2", 700, 1220, 1.95], ["mulher2", 890, 1210, 1.9], ["menina2", 1040, 1235, 1.8], ["idoso", 1200, 1205, 1.8], ["homem", 1370, 1190, 1.75]].map(([n, x, y, s], i) => [n, x, y, s, { cara: i % 3 === 1 ? "reza" : "feliz", pose: ["ora", "peito", "maos"][i % 3], dir: x < 540 ? 1 : -1, olhar: 0.3, cima: 0.9 }])));
  }, { tr: "funde", silencio: 0.6 }),
];
