// inclui: 15-pecas.js
const Y = LARGO ? 850 : 820;
const planos = [
  Q15(1, 14, "Vós sois meus amigos,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, Y);
    return mar(c, t, { ceu: "noite", barco: 0.8, x: LARGO ? 1250 : 930 }) + cam(c, `<path d="M-900 1130 Q300 1100 2100 1140 V2400 H-900Z" fill="#5a5278"/>` + clarao(540, 1000, 700, 0.9) + G14(t, [["tiago", 60, 1190, 1.8, { cara: "riso" }], ["andre", 1020, 1190, 1.8, { cara: "riso" }]]) + J(540, 1170, 2.2, t, { pose: "acolhe", fala: 1, cara: "riso", olhar: [[0, -0.6], [0.7, 0.6]] }) + G14(t, [["joao", 280, 1215, 2, { pose: "peito", cara: "riso" }], ["pedro", 805, 1215, 2, { cara: "riso" }]]) + g(540, 1245, 0.95, fogueira(t)));
  }, { tr: "luz", musica: "sereno", som: [[0, "risada"], [0.2, "agua"]] }),
  Q15(1, 14, "se fizerdes o que eu vos mando.", (t, d) => {
    const c = zum(t, d, 1.04, 1.16, 540, Y), q = 0.9;
    return rua(c, t, "dia") + cam(c, clarao(560, 920, 500, 0.7) + quem("jovem", 330, 1240, 2.2, t, { pose: "oferece", cara: "feliz", olhar: 0.7, mao: g(6, 8, 0.8, copo()) }) + g(110, 1225, 1.3, cantaro()) + quem("idoso", 760, 1240, 2.1, t, { dir: -1, pose: "maos", cara: [[0, "triste"], [q, "riso"]], olhar: 0.7, roupa: { tunica: "#b7a994", manto: "#8f8274" } }));
  }, { tr: "luz" }),
  Q15(2, 15, "Já não vos chamarei servos,", (t, d) => {
    const u = ease((t - 0.5) / 0.9), c = zum(t, d, 1.04, 1.14, 540, Y);
    return campo(c, t, "madrugada", { luz: 0.8 }) + cam(c, clarao(540, 900, 640, 0.8) + (u < 0.35 ? apDeJoelhos("pedro", 730, 1240, 2.05, t, { dir: -1, pose: "ora", cara: "triste" }) : ap("pedro", 730, lerp(1330, 1240, u), 2.1, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7, cima: 0.2 })) + J(400, 1240, 2.35, t, { pose: [[0, "leva"], [0.6, "ombro15"]], fala: 1, cara: "feliz", olhar: 0.7, cima: [[0, -0.5], [0.8, 0]] }));
  }, { tr: "funde" }),
  Q15(2, 15, "porque o servo não sabe", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, Y), x = lerp(250, 520, t / d);
    return palacio(c, t) + cam(c, P("homem2", x, 1240, 2.2, t, { anda: "anda", pose: "levaDois", cara: "surpresa", olhar: 0.7, roupa: { tunica: "#c9b089", manto: "#a88c62", faixa: "#6b4a2a" } }) + g(x + 6, 975, 0.8, `<ellipse cy="10" rx="130" ry="20" fill="#d9a94a"/>` + g(-50, -20, 0.8, jarro()) + g(50, -14, 0.9, copo())));
  }, { tr: "funde", som: [[0, "passos"]] }),
  Q15(2, 15, "o que faz o seu senhor.", (t, d) => {
    const c = zum(t, d, 1.04, 1.14, 540, Y);
    return palacio(c, t) + cam(c, clarao(300, 940, 420, 0.7) + P("homem", 270, 1185, 2.1, t, { pose: "escreve", cara: "serio", cima: -0.8, olhar: 0.4, roupa: { tunica: "#7a3f8a", manto: "#d9a94a", faixa: OURO, cabelo: "#8d8478" } }) + g(290, 1130, 1, mesa(230)) + g(320, 1092, 0.5, rolo(t, 1, 1, 4)) + `<path d="M560 200 Q590 700 556 1240 H730 Q700 700 740 200Z" fill="#a8352c"/><path d="M610 200 Q632 700 606 1240 M676 200 Q660 700 672 1240" stroke="#7d211b" stroke-width="10" fill="none"/>` + P("homem2", 860, 1240, 2.15, t, { dir: -1, pose: "queixo14", cara: "surpresa", olhar: S(t * 3) * 0.6, cima: 0.5, roupa: { tunica: "#c9b089", manto: "#a88c62", faixa: "#6b4a2a" } }));
  }, {}),
  Q15(2, 15, "Mas eu vos chamei amigos,", (t, d) => {
    const c = [540 + t * 26, Y, 1.08], x = 540 + t * 26;
    return praia(c, t, "dia") + cam(c, clarao(x, 880, 600, 0.7) + J(x, 1225, 2.3, t, { anda: "anda", pose: "acolhe", cara: "riso", fala: 1, olhar: [[0, -0.6], [0.8, 0.6]] }) + ap("joao", x - 262, 1245, 2.05, t, { anda: "anda", pose: "peito", cara: "riso", olhar: 0.7 }) + ap("pedro", x + 268, 1245, 2.05, t, { anda: "anda", pose: "maos", cara: "riso", olhar: 0.2 }) + ap("andre", x - 480, 1215, 1.8, t, { anda: "anda", pose: "maos", cara: "riso", olhar: 0.7 }) + ap("filipe", x + 480, 1215, 1.8, t, { anda: "anda", pose: "peito", cara: "riso" }));
  }, { tr: "luz", musica: "caminho", som: [[0, "passos"], [0.1, "agua"]] }),
  Q15(2, 15, "porque vos dei a conhecer", (t, d) => {
    const c = zum(t, d, 1.04, 1.14, 540, Y);
    return campo(c, t, "ouro", { luz: 0.6 }) + cam(c, clarao(540, 960, 600, 0.9) + G14(t, [["tome", 100, 1210, 1.85, { cara: "surpresa" }], ["tadeu", 985, 1210, 1.85, { cara: "surpresa" }], ["mateus", 300, 1235, 2, { pose: "peito", cara: "riso" }], ["filipe", 785, 1235, 2, { pose: "ora", cara: "riso" }]]) + J(540, 1215, 2.3, t, { pose: "levaDois", fala: 1, cara: "feliz", olhar: [[0, -0.6], [0.9, 0.6]] }) + clarao(540, 1110, 300, 0.9) + g(540, 1110, 0.62, rolo(t, 1, ease(t / 0.7), 6))) + faiscas(540, 940, t, 14);
  }, { tr: "funde" }),
  Q15(2, 15, "tudo o que ouvi de meu Pai.", (t, d) => {
    const c = zum(t, d, 1, 1.12, 540, LARGO ? 850 : 840);
    return campo(c, t, "noite", { semArvore: 1 }) + estrelas(t, 90, 900) + feixe(540, -300, 540, 1330, 120, 660, 0.9) + clarao(540, 60, 800, 1) + cam(c, clarao(540, 960, 460, 0.8) + rezando(540, 1200, 2.3, t, { cima: 0.8, cara: "feliz" }));
  }, { tr: "luz", som: [[0.2, "coro"]], pausa: 0.6 }),
  Q15(3, 16, "Não fostes vós que me escolhestes;", (t, d) => {
    const c = chaves(t, [[0, 640, Y, 1.14], [d, 480, Y, 1.04]]);
    return mar(c, t, { ceu: "madrugada", atras: clarao(300, 960, 700, 0.8) + g(700, 1130 + S(t * 1.8) * 10, 1.5, barco(t, ap("pedro", -90, -20, 1.2, t, { pose: "puxa15", cara: "serio", cima: -0.8, olhar: 0.4 }) + ap("andre", 90, -20, 1.15, t, { pose: "puxa15", cara: "feliz", cima: -0.8, olhar: -0.4 }), { semVela: 1 })) }) + cam(c, `<path d="M-900 1240 Q100 1200 420 1300 Q640 1440 900 2400 H-900Z" fill="#c9a07a"/>` + J(LARGO ? 90 : 170, 1275, 1.7, t, { anda: "anda", pose: "leva", cara: "feliz", olhar: 0.7 }));
  }, { tr: "luz", som: [[0, "agua"]] }),
  Q15(3, 16, "fui eu que vos escolhi", (t, d) => {
    const c = zum(t, d, 1.03, 1.14, 540, Y);
    return praia(c, t, "ouro") + cam(c, clarao(380, 860, 600, 0.9) + G14(t, [["tiago", 1040, 1205, 1.8, { cara: "surpresa" }], ["andre", 870, 1225, 1.95, { pose: "peito", cara: "riso" }], ["pedro", 690, 1245, 2.1, { pose: "peito", cara: [[0, "surpresa"], [0.7, "riso"]] }]]) + J(330, 1240, 2.4, t, { pose: "estende", fala: 1, cara: "feliz", olhar: 0.7 }));
  }, { som: [[0, "agua"]] }),
  Q15(3, 16, "e vos designei", (t, d) => {
    const c = zum(t, d, 1.05, 1.18, 540, Y);
    return cenaculo(c, t) + cam(c, clarao(560, 900, 620, 1) + raios(700, 760, 520, t, 22, 0.35) + G14(t, [["tadeu", 1010, 1200, 1.85, { pose: "ora" }], ["simao", 120, 1195, 1.8, { pose: "ora" }]]) + apDeJoelhos("joao", 700, 1240, 2.15, t, { dir: -1, pose: "ora", cara: "reza" }) + J(420, 1235, 2.4, t, { pose: "cabeca15", cara: "feliz", olhar: 0.7, cima: -0.4 }));
  }, { tr: "luz" }),
  Q15(3, 16, "para que vades", (t, d) => {
    const c = zum(t, d, 1.12, 1, 540, LARGO ? 860 : 860), u = t / d;
    return jerusalem(c, t, "dia") + cam(c, G14(t, [["tome", 410 - 60 * u, 1150, 1.2], ["filipe", 680 + 60 * u, 1150, 1.2, {}], ["mateus", lerp(300, 190, u), 1200, 1.6], ["pedro", lerp(780, 890, u), 1200, 1.6], ["joao", lerp(470, 400, u), 1255, 1.95], ["tiago", lerp(640, 710, u), 1255, 1.95]].map(([n, x, y, s], i) => [n, x, y, s, { anda: "anda", dir: i % 2 ? 1 : -1, pose: i % 3 ? "leva" : "peito", cara: "riso", olhar: 0.6, mao: i % 3 ? g(4, 30, 0.7, `<path d="M0 130 V-150" stroke="#6b4426" stroke-width="15" stroke-linecap="round"/>`) : "" }])));
  }, { tr: "funde", som: [[0, "passos"]] }),
  Q15(3, 16, "e deis fruto,", (t, d) => {
    const c = zum(t, d, 1.03, 1.14, 540, Y);
    return jordao(c, t) + cam(c, clarao(560, 860, 520, 0.8) + ap("filipe", 330, 1225, 2.2, t, { pose: "sobre14", cara: "riso", olhar: 0.7 }) + quem("mae", 700, 1230, 2.05, t, { dir: -1, pose: "ora", cara: "reza", roupa: alva }) + quem("menino2", 930, 1230, 2.05, t, { dir: -1, pose: "ora", cara: "riso", roupa: alva }) + vezes(7, (i) => { const u = (t * 0.9 + i / 7) % 1; return `<path d="M${n1(640 + sem(i) * 120)} ${n1(760 + u * 260)} q-10 16 0 24 q10 -8 0 -24Z" fill="#bfeaff" opacity="${n1(1 - u)}"/>`; })) + clarao(640, 300, 600, 0.6);
  }, { tr: "luz", som: [[0, "agua"]] }),
  Q15(3, 16, "e o vosso fruto permaneça,", (t, d) => {
    const c = zum(t, d, 1.14, 1, 540, LARGO ? 850 : 830), u = ease(t / (d * 0.55));
    return campo(c, t, "dia", { semArvore: 1 }) + cam(c, g(540, 1190, lerp(0.8, 3, u), arvore(t, 1, "#5fae52", "#458f43")) + vezes(9, (i) => { const q = pop(t, d * 0.42 + i * 0.07, 0.3); return q <= 0 ? "" : g(540 + (sem(i) - 0.5) * 400, 560 + sem(i + 6) * 230, q, `<circle r="24" fill="#e8574a"/><circle cx="-8" cy="-8" r="7" fill="#fff" opacity=".6"/>`); }) + G14(t, [["avo", 160, 1230, 1.95, { cara: "riso" }], ["menina2", 340, 1255, 1.9, { cara: "riso", cima: 0.8 }], ["frade", 920, 1230, 1.95, { cara: "riso" }], ["menino2", 740, 1255, 1.9, { cara: "riso", cima: 0.8, pose: "peito" }]]));
  }, { tr: "luz", som: [[0, "passaros"]] }),
  Q15(3, 16, "para que tudo o que pedirdes a meu Pai", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 860 : 850);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(500, 940, 480, 0.75) + g(870, 1180, 0.85, cama(`<rect x="-300" y="-100" width="150" height="60" rx="26" fill="#fff"/><path d="M-120 -66 H310 V10 H-120Z" fill="#7fa8d9"/>`)) + quem("pai", 170, 1225, 2.05, t, { pose: "ora", cara: "reza" }) + quem("menina", 440, 1255, 2.4, t, { pose: "ora", fala: 1, cara: "feliz", cima: 0.9, olhar: 0.4 }));
  }, { tr: "funde", musica: "sereno" }),
  Q15(3, 16, "em meu nome, ele vos conceda.", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1.02, 1.12, 540, LARGO ? 860 : 840);
    return casaDentro(c, t) + feixe(780, 300, 420, 1330, 100, 640, 0.4 + 0.6 * u) + cam(c, g(330, 640, 0.42, cruz(1, "#8a5a34", "#6b4426")) + clarao(330, 540, 220, 0.9) + clarao(540, 940, 640, 0.8 * u) + G14(t, [["avo", 110, 1225, 1.95, { pose: "ora", cima: 0.6 }], ["pai", 340, 1240, 2.1, { pose: "peito", cara: "riso", cima: 0.6 }], ["mae", 790, 1240, 2.05, { pose: "ora", cara: "reza" }], ["menina", 570, 1258, 2.1, { pose: "ora", cara: "riso", cima: 0.8 }], ["menino", 975, 1250, 1.95, { cara: "riso", cima: 0.7 }]]));
  }, { tr: "luz", som: [[0.1, "passaros"]], pausa: 0.6 }),
  Q15(4, 17, "Isto é o que eu vos mando:", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, Y);
    return ceia11(t, c, { pose: "acolhe", fala: 1, cara: "feliz", olhar: [[0, -0.5], [0.9, 0.5]] });
  }, { tr: "funde" }),
  Q15(4, 17, "que vos ameis uns aos outros.", (t, d) => {
    const c = zum(t, d, 1.04, 1.14, 540, Y);
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 90, 700), 0.1) + vila(c, t, "noite", 0.8) + cam(c, `<path d="M-900 1130 H2100 V2400 H-900Z" fill="#d8deee"/>` + clarao(540, 980, 620, 0.9) + quem("irma", 270, 1230, 2.15, t, { pose: "oferece", cara: "feliz", olhar: 0.7, mao: g(8, 8, 0.75, prato(0.8)) }) + quem("jovem", 70, 1215, 1.9, t, { pose: "levaDois", cara: "riso", olhar: 0.7 }) + g(78, 1010, 0.55, `<rect x="-120" y="-46" width="240" height="92" rx="20" fill="#d9664a"/><path d="M-120 -8 H120 M-120 20 H120" stroke="#fff" stroke-opacity=".5" stroke-width="8"/>`) + quem("idoso", 640, 1235, 2.05, t, { dir: -1, pose: "ora", cara: [[0, "triste"], [0.7, "riso"]], olhar: 0.7, roupa: { tunica: "#a99b8a", manto: "#7f7468" } }) + quem("mulher", 850, 1230, 1.95, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }) + quem("menino2", 1010, 1240, 1.95, t, { dir: -1, cara: "riso", olhar: 0.7 }) + g(450, 1250, 0.55, fogueira(t))) + vezes(40, (i) => { const u = (t * (0.12 + sem(i) * 0.1) + sem(i + 3)) % 1; return `<circle cx="${n1(-460 + sem(i + 1) * 2000 + S(t + i) * 26)}" cy="${n1(120 + 1100 * u)}" r="${n1(5 + sem(i) * 5)}" fill="#fff" opacity=".8"/>`; });
  }, { tr: "luz", som: [[0, "vento"]], pausa: 0.6 }),
];
