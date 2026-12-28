// inclui: 17-pecas.js
const planos = [
  Q17(1, 6, "Eu manifestei o teu nome", (t, d) => {
    const c = Z(t, d, 1.02, 1.12);
    return campo(c, t, "dia", {}) + coluna(t, 540, 0.55) + cam(c, J(540, 1190, 2.35, t, { pose: [[0, "peito"], [0.5, "reza17"]], fala: 1, cara: "feliz", cima: 0.8 }) + G14(t, [["pedro", 190, 1265, 2, { pose: [[0, "maos"], [0.9, "reza17"]], cara: "feliz", cima: 0.8, dir: 1 }], ["joao", 890, 1265, 2, { pose: [[0, "maos"], [1, "ora"]], cara: "reza", cima: 0.6, dir: -1 }], ["tiago", -60, 1240, 1.95, { pose: "ora", cara: "reza", dir: 1 }], ["andre", 1140, 1240, 1.95, { pose: "reza17", cima: 0.8, cara: "feliz", dir: -1 }]]));
  }, { tr: "luz", som: [[0.2, "passaros"]] }),
  Q17(1, 6, "aos homens que me deste do meio do mundo.", (t, d) => {
    const c = pan(t, d, 440, 620, 1.04);
    return praia(c, t, "ouro") + cam(c, g(930, 1110, 1, barco(t)) + J(260, 1235, 2.25, t, { dir: 1, pose: "chama17", cara: "riso", olhar: 0.8 }) + G14(t, [["pedro", 640, 1255, 2.05, { dir: -1, anda: "anda", pose: "peito", cara: "riso", olhar: 0.8 }], ["andre", 870, 1240, 2, { dir: -1, anda: "anda", cara: "riso", olhar: 0.8 }], ["joao", 1090, 1230, 1.95, { dir: -1, anda: "anda", cara: "riso", olhar: 0.8 }]]) + (LARGO ? g(-290, 1220, 1.2, palmeira(t)) : ""));
  }, { tr: "funde", som: [[0, "agua"]] }),
  Q17(2, 6, "Eles eram teus, e tu os deste a mim,", (t, d) => oracao(t, d, "tarde", { pose: [[0, "acolhe"], [0.9, "peito"]], cima: 0.6, cara: "feliz", olhar: -0.2 }, { lados: ["tiago", "mateus"] }), { tr: "luz" }),
  Q17(2, 6, "e eles guardaram a tua palavra.", (t, d) => {
    const c = Z(t, d, 1.04, 1.18);
    return casaDentro(c, t, { noite: 1 }) + clarao(540, 900, 700, 0.9) + cam(c, G14(t, [["mateus", 540, 1245, 2.35, { pose: "abracaRolo17", mao: g(-4, 6, 0.36, rolo(t, 1, 0.3, 0), 18), cara: "feliz", cima: -0.3 }], ["filipe", 200, 1245, 2.05, { dir: 1, pose: "peito", cara: "feliz", olhar: 0.7 }], ["tadeu", 880, 1245, 2.05, { dir: -1, pose: "ora", cara: "reza" }], ["menor", -60, 1220, 1.95, { cara: "feliz", olhar: 0.7 }], ["simao", 1140, 1220, 1.95, { cara: "feliz", olhar: 0.7 }]]) + [[540, 1245, 2.35], [200, 1245, 2.05], [880, 1245, 2.05]].map(([x, y, s], i) => peitoAceso(x + (i ? 0 : 70), y - (i ? 0 : 60), s, 0.8 * ease((t - 0.3 - i * 0.2) / 0.6))).join(""));
  }, { tr: "funde", pausa: 0.7 }),
  Q17(3, 7, "Agora eles sabem", (t, d) => {
    const c = pan(t, d, 330, 760, 1.18), l = ["tome", "bartolomeu", "andre", "joao", "pedro", "tiago", "filipe"];
    return cenaculo(c, t, { luz: 0.5 }) + cam(c, l.map((n, i) => { const x = -120 + i * 220, u = ease((t - 0.1 - i * 0.18) / 0.4); return clarao(x, 1230 - 218 * 2, 200, 0.75 * u) + ap(n, x, 1225 + (i % 2) * 20, 2, t, { dir: x < 540 ? 1 : -1, pose: i % 2 ? "peito" : "maos", cara: [[0, "surpresa"], [0.2 + i * 0.18, "riso"]], cima: 0.3 }); }).join(""));
  }, { tr: "luz" }),
  Q17(3, 7, "que todas as coisas que me deste vêm de ti.", (t, d) => {
    const c = pan(t, d, 600, 480, 1.03);
    return ceuAberto(t, "dia", 60, 0.45) + bando(240 + t * 70, 420, t, 6, "#fff") + cam(c, colinasLonge16() + aguas16(t, 960, 130) + chao17(1090, "#7cc46a") + g(60, 1190, 1.7, arvore(t, 1)) + g(1030, 1190, 1.6, arvore(t, 2, "#6fb35c", "#4f9a55")) + vezes(16, (i) => g(300 + i * 32, 1230 + (i % 2) * 14, 0.72, `<path d="M0 40 V-150" stroke="#c98f2e" stroke-width="8"/><path d="M0 -240 Q22 -200 0 -140 Q-22 -200 0 -240Z M0 -190 Q30 -180 26 -130 Q4 -140 0 -160 M0 -190 Q-30 -180 -26 -130 Q-4 -140 0 -160" fill="#f0b73f"/>`, S(t * 2 + i * 0.5) * 7)) + g(210, 1275, 1, ovelha(t)) + g(900, 1280, 1, ovelha(t + 1)) + (LARGO ? g(-300, 1230, 1.5, vaca(t)) + g(1330, 1240, 1.3, jumento(t)) : "")) + chuvaDeLuz(t, 26, 0.9);
  }, { tr: "luz", som: [[0.1, "passaros"]] }),
  Q17(4, 8, "Porque eu lhes dei as palavras que tu me deste,", (t, d) => {
    const c = Z(t, d, 1.04, 1.18, 560), u = ease((t - 0.9) / 0.4);
    return terraco16(c, t, { luz: 0.4 }) + feixe(380, -200, 380, 1300, 60, 260, 0.5) + cam(c, J(340, 1240, 2.35, t, { dir: 1, pose: "leva", mao: lampada17(t), cara: "feliz", olhar: 0.8, cima: -0.2 }) + ap("joao", 830, 1250, 2.15, t, { dir: -1, pose: "leva", mao: g(0, 0, 1.05, lamparina(t, u)), cara: [[0, "surpresa"], [1.1, "riso"]], olhar: 0.7 }) + clarao(610, 860, 280 * u + 60, 0.8) + (LARGO ? ap("pedro", 1120, 1225, 1.95, t, { dir: -1, cara: "feliz", olhar: 0.8 }) + ap("andre", 30, 1225, 1.95, t, { dir: 1, cara: "feliz", olhar: 0.8 }) : ""));
  }, { tr: "luz", musica: "sereno" }),
  Q17(4, 8, "e eles as receberam.", (t, d) => {
    const c = Z(t, d, 1.02, 1.1), l = LARGO ? [["andre", -170], ["joao", 170], ["pedro", 510], ["tome", 850], ["filipe", 1190]] : [["joao", 170], ["pedro", 500], ["tome", 830]];
    return terraco16(c, t, { luz: 0.2, lua: 860 }) + cam(c, l.map(([n, x], i) => { const u = pop(t, 0.1 + i * 0.12, 0.35); return clarao(x + 100, 950, 280 * u + 1, 0.8) + ap(n, x, 1245, 2, t, { dir: 1, pose: "lume17", mao: g(0, 6, 0.95 * Math.max(u, 0.01), vela17(t, i)), cara: i % 2 ? "feliz" : "riso", olhar: 0.4, cima: 0.2 }); }).join(""));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  Q17(4, 8, "Eles conheceram de verdade que eu saí de ti", (t, d) => {
    const c = Z(t, d, 1, 1.1);
    return ceuAberto(t, "dia", 420, 0.6) + nuvens(t, 520, 8, "#fff") + clarao(540, 700, 760, 1) + cam(c, monte(1110, 60, 1.4, "#a58f7a") + `<path d="M140 1170 Q340 960 540 950 Q760 960 960 1170 V2400 H140Z" fill="#b8a088"/>` + vivo(540, 985, 1.85, t, { pose: "acolhe", cara: "feliz", cima: 0.4 }) + G14(t, [["pedro", 150, 1215, 1.85, { dir: 1, pose: "ora", cara: "surpresa", cima: 0.9, olhar: 0.8, ajoelha: 1 }], ["tiago", 540, 1270, 1.65, { pose: "peito", cara: "surpresa", cima: 1, ajoelha: 1 }], ["joao", 930, 1215, 1.85, { dir: -1, pose: "ora", cara: "feliz", cima: 0.9, olhar: 0.8, ajoelha: 1 }]]));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q17(4, 8, "e creram que tu me enviaste.", (t, d) => {
    const c = Z(t, d, 1.03, 1.15, 560);
    return praia(c, t, "tarde") + clarao(420, 700, 620, 0.8) + cam(c, J(340, 1235, 2.4, t, { dir: 1, pose: "maoDir", cara: "feliz", olhar: 0.7, cima: -0.3 }) + ap("pedro", 720, 1205, 2.2, t, { dir: -1, pose: [[0, "maos"], [0.4, "peito"]], cara: "feliz", olhar: 0.7, cima: 0.9, ajoelha: [[0, 0], [0.7, 1]] }) + G14(t, [["andre", 1020, 1225, 1.95, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.8 }], ["tome", 40, 1220, 1.9, { dir: 1, pose: "ora", cara: "feliz", olhar: 0.8 }], ["mateus", 1230, 1215, 1.9, { dir: -1, cara: "feliz" }], ["tadeu", -170, 1215, 1.9, { dir: 1, cara: "feliz" }]]));
  }, { tr: "funde", som: [[0, "agua"]], pausa: 0.8 }),
  Q17(5, 9, "Eu rogo por eles.", (t, d) => {
    const c = Z(t, d, 1.02, 1.14);
    return cenaculo(c, t, { semLampada: 1, luz: 0.3 }) + coluna(t, 540, 0.8) + cam(c, G14(t, [["andre", 90, 1165, 1.75, { cara: "reza", pose: "ora" }], ["joao", 270, 1150, 1.75, { cara: "feliz", pose: "peito", cima: 0.4 }], ["pedro", 810, 1150, 1.75, { cara: "reza", pose: "ora" }], ["filipe", 990, 1165, 1.75, { cara: "feliz", pose: "peito", cima: 0.4 }], ["tiago", -110, 1170, 1.75, { cara: "reza", pose: "ora" }], ["tome", 1190, 1170, 1.75, { cara: "reza", pose: "ora" }], ["mateus", -300, 1180, 1.75, { cara: "feliz" }], ["simao", 1380, 1180, 1.75, { cara: "feliz" }]]) + J(540, 1185, 2.5, t, { pose: "ora", fala: 1, cara: "serio", cima: 0.9, ajoelha: 1 }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  Q17(5, 9, "Não rogo pelo mundo,", (t, d) => {
    const c = Z(t, d, 1.06, 1.18, 540);
    return terraco16(c, t, { luz: 0.4, lua: 250 }) + cam(c, clarao(700, 860, 460, 0.6) + J(700, 1235, 2.35, t, { dir: -1, pose: [[0, "maos"], [0.7, "peito"]], fala: 1, cara: "serio", olhar: [[0, 0.8], [1, 0.4]], cima: [[0, -0.3], [1, 0.5]] }) + (LARGO ? ap("joao", 1090, 1225, 2, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.8 }) : ""));
  }, { tr: "funde" }),
  Q17(5, 9, "mas por aqueles que me deste, porque são teus.", (t, d) => {
    const c = Z(t, d, 1.04, 1.16);
    return terraco16(c, t, { luz: 0.6 }) + coluna(t, 540, 0.75) + cam(c, J(540, 1215, 2.45, t, { pose: [[0, "peito"], [0.5, "mao17"]], fala: 1, cara: "feliz", cima: 0.7 }) + G14(t, [["pedro", 230, 1245, 2, { dir: 1, pose: "ora", cara: "reza" }], ["joao", 850, 1245, 2, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.6 }], ["andre", -10, 1225, 1.9, { dir: 1, cara: "feliz", olhar: 0.8, pose: "ora" }], ["tiago", 1090, 1225, 1.9, { dir: -1, cara: "reza", pose: "ora" }]]));
  }, { tr: "luz", pausa: 0.7 }),
  Q17(6, 10, "Tudo o que é meu é teu, e tudo o que é teu é meu.", (t, d) => {
    const c = Z(t, d, 1, 1.1);
    return cam(c, ceu("madrugada"), 0.1) + estrelas(t, 90, 900) + clarao(540, 60, 900, 1) + raios(540, 60, 1300, t, 32, 0.5) + fio16(t, 470, 820, 470, 120, 9, 0.9) + fio16(t + 1, 610, 120, 610, 820, 9, 0.9) + cam(c, monte(1010, 70, 0.6, "#8a6aa8") + chao17(1150, "#5f4a86") + J(540, 1235, 2.35, t, { pose: [[0, "ceu14"], [1.5, "peito"], [2.2, "ceu14"]], cara: "feliz", cima: 1 }) + peitoAceso(540, 1235, 2.35, 0.7) + vezes(8, (i) => g(-380 + i * 265, 1275, 1.1, flor(t, i, ["#ffd9e6", "#fff3c0", "#d8c6ff"][i % 3]))));
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"]] }),
  Q17(6, 10, "E neles eu sou glorificado.", (t, d) => {
    const c = Z(t, d, 1.03, 1.15, 560);
    return templo(c, t) + clarao(540, 300, 800, 0.8) + cam(c, ap("pedro", 330, 1240, 2.25, t, { dir: 1, pose: "leva", cara: "riso", olhar: 0.8 }) + P("homem2", 760, 1240, 2.15, t, { dir: -1, pose: [[0, "maos"], [0.7, "alegria"]], cara: [[0, "surpresa"], [0.7, "riso"]], cima: 0.6, ajoelha: [[0, 1], [0.6, 0]] }) + ap("joao", 60, 1220, 1.95, t, { dir: 1, pose: "ora", cara: "riso", olhar: 0.8 }) + P("mulher", 1040, 1220, 1.95, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.8 }) + (LARGO ? P("idoso", 1250, 1210, 1.9, t, { dir: -1, pose: "alegria", cara: "riso" }) + P("menino", -170, 1235, 1.9, t, { pose: "alegria", cara: "riso" }) : ""));
  }, { tr: "funde", som: [[0.6, "coro"]], pausa: 0.9 }),
];
