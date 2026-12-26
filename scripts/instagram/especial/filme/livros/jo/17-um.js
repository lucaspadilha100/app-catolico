// inclui: 17-pecas.js
const roda = (t, l, xs, y, s, o = {}) => fileira(t, l, xs, y, s, (i, x, n) => ({ pose: "maosDadas", cara: "riso", olhar: S(t * 1.6 + i) * 0.6, cima: 0.2, ...o }));
const planos = [
  Q17(1, 21, "para que também eles sejam um em nós,", (t, d) => {
    const c = Z(t, d, 1.1, 1);
    return campo(c, t, "dia", {}) + coluna(t, 540, 0.65, 1.2) + cam(c, roda(t, ["pastor", "irma", "escriba", "mulher2", "frade", "mae", "jovem", "avo"], LARGO ? [-360, -150, 60, 270, 810, 1020, 1230, 1440] : [40, 270, 810, 1040], 1230, 1.95) + quem("menina2", 450, 1290, 1.95, t, { pose: "maosDadas", cara: "riso", cima: 0.5 }) + quem("menino", 640, 1290, 1.95, t, { pose: "maosDadas", cara: "riso", cima: 0.5 }) + `<ellipse cx="540" cy="1270" rx="860" ry="66" fill="none" stroke="#fff6c8" stroke-width="12" opacity=".7"/>`);
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  Q17(1, 21, "e o mundo creia que tu me enviaste.", (t, d) => {
    const c = Z(t, d, 1, 1.1), u = ease((t + 0.4) / 2);
    return cam([540, 740, 1], ceu("noite"), 1) + estrelas(t, 150, 1900) + coluna(t, 540, 0.45) + cam(c, terraAcesa(540, LARGO ? 720 : 760, LARGO ? 1.25 : 1.55, t, u));
  }, { tr: "luz", pausa: 0.8 }),
  Q17(2, 22, "Eu lhes dei a glória que tu me havias dado,", (t, d) => {
    const c = Z(t, d, 1.02, 1.12), u = ease((t - 0.4) / 1.2);
    return cenaculo(c, t, { semLampada: 1, janela: "ouro", luz: 0.8 }) + cam(c, vivo(540, 1195, 2.35, t, { pose: [[0, "maos"], [0.4, "mao17"]], cara: "feliz", olhar: [[0, -0.6], [1.2, 0.6]], luz: 0.85 }) + fio16(t, 440, 930, 220, 900, 5, u) + fio16(t, 640, 930, 860, 900, 5, u) + G14(t, [["joao", 180, 1250, 2.05, { dir: 1, pose: "oferece", cara: "riso", olhar: 0.7 }], ["pedro", 900, 1250, 2.05, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7 }], ["andre", -70, 1225, 1.95, { dir: 1, pose: "ora", cara: "feliz", olhar: 0.8 }], ["filipe", 1150, 1225, 1.95, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.8 }]]) + [[180, 1250, 2.05], [900, 1250, 2.05], [-70, 1225, 1.95], [1150, 1225, 1.95]].map(([x, y, s]) => peitoAceso(x, y, s, 0.85 * u)).join(""));
  }, { tr: "funde" }),
  Q17(2, 22, "para que sejam um, como também nós somos um.", (t, d) => {
    const c = Z(t, d, 1.02, 1.12), k = ease((t - 0.8) / 1);
    return cam(c, ceu("noite"), 0.1) + estrelas(t, 110, 1000) + cam(c, chao17(1130, "#2f3a6a") + clarao(540, 940, 500 + 300 * k, 0.9) + [["avo", 60], ["pai", 250], ["irma", 830], ["jovem", 1020], ["frade", -150], ["mulher", 1230], ["escriba", -340], ["mae", 1420]].filter(([, x]) => LARGO || (x > -10 && x < 1100)).map(([n, x], i) => comVela(n, x, 1230 + (i % 2) * 16, 1.95, t, { dir: x < 540 ? 1 : -1, cara: "feliz", olhar: 0.8 })).join("") + g(540, 1240, 1, `<rect x="-46" y="-330" width="92" height="330" rx="10" fill="#fffaf0"/><path d="M0 -270 V-130 M-30 -226 H30" stroke="#b5332f" stroke-width="13" stroke-linecap="round"/><path d="M-90 0 H90 L70 -34 H-70Z" fill="${OURO}"/>`) + g(540, 905, lerp(1.2, 2.3, k), chama(t))) + clarao(540, 860, 520 * k + 1, 0.6);
  }, { tr: "luz", som: [[0.7, "coro"]], pausa: 0.8 }),
  Q17(3, 23, "Eu estou neles, e tu estás em mim,", (t, d) => {
    const c = Z(t, d, 1.02, 1.14);
    return campo(c, t, "tarde", {}) + coluna(t, 540, 0.8) + cam(c, J(540, 1200, 2.45, t, { pose: "envolve16", cara: "feliz", olhar: 0, cima: [[0, -0.2], [1.4, 0.8]], roupa: VESTE }) + peitoAceso(540, 1200, 2.45, 0.8) + G14(t, [["mulher2", 200, 1235, 2, { dir: 1, pose: "ora", cara: "feliz", olhar: 0.6 }], ["pai", 890, 1235, 2, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.6 }], ["idosa", -40, 1220, 1.95, { dir: 1, pose: "ora", cara: "reza" }], ["escriba", 1130, 1220, 1.95, { dir: -1, pose: "ora", cara: "reza" }]]) + quem("menino", 380, 1290, 1.95, t, { dir: 1, pose: "ora", cara: "riso", cima: 0.5 }) + quem("menina", 710, 1290, 1.95, t, { dir: -1, pose: "ora", cara: "riso", cima: 0.5 }) + [[200, 1235, 2], [890, 1235, 2], [-40, 1220, 1.95], [1130, 1220, 1.95]].map(([x, y, s]) => peitoAceso(x, y, s, 0.7)).join(""));
  }, { tr: "luz", musica: "sereno" }),
  Q17(3, 23, "para que sejam consumados na unidade,", (t, d) => {
    const c = pan(t, d, 480, 600, 1.03);
    return igreja16(c, t) + cam(c, clarao(540, 700, 620, 0.9) + P("padre", 540, 1080, 1.8, t, { pose: "eleva", cara: "feliz", cima: 0.8 }) + altar16(t) + paoSanto(t, 540, 478, 0.55) + fileira(t, ["mae", "homem", "menina2", "irma", "avo", "jovem", "menino", "escriba"], LARGO ? [-330, -90, 130, 330, 760, 980, 1200, 1420] : [50, 270, 810, 1030], 1255, 1.75, (i) => ({ pose: "ora", cara: i % 2 ? "reza" : "feliz", cima: 0.6, olhar: 0.7 })));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  Q17(3, 23, "e para que o mundo conheça que tu me enviaste", (t, d) => {
    const c = Z(t, d, 1.02, 1.12);
    return praia(c, t, "madrugada") + clarao(400, 620, 700, 0.8) + cam(c, g(120, 1110, 1.05, barco(t)) + quem("frade", 420, 1240, 2.2, t, { dir: 1, fala: 1, pose: "leva", mao: g(10, -20, 0.44, cruz()), cara: "riso", olhar: 0.8 }) + quem("mulher2", 790, 1240, 2.05, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7 }) + quem("menino2", 1000, 1265, 1.95, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 }) + (LARGO ? quem("homem2", 1210, 1225, 1.95, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7 }) + quem("irma", -200, 1225, 1.95, t, { dir: 1, pose: "ora", cara: "feliz", olhar: 0.7 }) + g(1440, 1220, 1.3, palmeira(t)) : ""));
  }, { tr: "funde", som: [[0, "agua"]] }),
  Q17(3, 23, "e que os amaste, como também me amaste.", (t, d) => {
    const c = Z(t, d, 1.02, 1.12);
    return ceuAberto(t, "ouro", 100, 0.65) + chuvaDeLuz(t, 26, 0.9) + cam(c, chao17(1110, "#8fc76f") + J(540, 1200, 2.4, t, { pose: "abre14", cara: "riso", cima: 0.4, olhar: 0 }) + quem("mae", 180, 1245, 2.05, t, { dir: 1, ...comBebe, cara: "riso", olhar: 0.6 }) + quem("idosa", 900, 1245, 2.05, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7, cima: 0.3 }) + (LARGO ? quem("pai", -70, 1225, 2, t, { dir: 1, cara: "riso", olhar: 0.7 }) + quem("medico", 1150, 1225, 2, t, { dir: -1, cara: "riso", olhar: 0.7 }) + quem("menina", -290, 1255, 1.95, t, { dir: 1, cara: "riso", pose: "alegria" }) + quem("menino2", 1370, 1255, 1.95, t, { dir: -1, cara: "riso", pose: "alegria" }) : "") + semear(t, 1.3, 12, 1320));
  }, { tr: "luz", pausa: 0.9 }),
  Q17(4, 24, "Pai, a minha vontade é que,", (t, d) => oracao(t, d, "madrugada", { pose: [[0, "acolhe"], [0.6, "reza17"]], cima: 1, cara: "feliz" }, { lados: ["joao", "simao"], luz: 0.9 }), { tr: "luz", musica: "noite" }),
  Q17(4, 24, "onde eu estou,", (t, d) => {
    const u = ease(t / d);
    return casaDoPai([540, 740, lerp(1, 1.08, u)], t, { ini: 0 }) + cam(Z(t, d, 1, 1.08), chaoDeNuvem(t, 1170) + vivo(540, 1220, 2.3, t, { pose: [[0, "maos"], [0.4, "acolhe"]], cara: "feliz", olhar: 0, luz: 0.7 }));
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"]] }),
  Q17(4, 24, "estejam também comigo aqueles que me deste,", (t, d) => {
    const c = Z(t, d, 1, 1.1), B = { tunica: "#ffffff", manto: "#fff3d6" };
    return casaDoPai([540, 740, 1], t, {}) + cam(c, chaoDeNuvem(t, 1170) + [["pedro", 160, 1240, 1.95], ["joao", 920, 1240, 1.95], ["avo", -40, 1225, 1.95], ["homem2", 1120, 1225, 1.95], ["irma", -270, 1215, 1.9], ["mae", 1350, 1215, 1.9]].map(([n, x, y, s], i) => quem(n, x, y, s, t, { dir: x < 540 ? 1 : -1, pose: ["ora", "peito"][i % 2], cara: "riso", olhar: 0.8, cima: 0.2, roupa: { ...(FUTURO[n]?.[1] ?? {}), ...B } })).join("") + J(540, 1205, 2.4, t, { pose: "mao17", cara: "riso", olhar: [[0, -0.6], [1.2, 0.6]], roupa: VESTE }) + quem("menina2", 400, 1300, 1.85, t, { cara: "riso", pose: "alegria", roupa: B }) + quem("menino", 690, 1300, 1.85, t, { cara: "riso", pose: "ora", roupa: B }));
  }, { tr: "funde" }),
  Q17(4, 24, "para que vejam a minha glória, que tu me deste,", (t, d) => {
    const c = Z(t, d, 1, 1.1);
    return ceuAberto(t, "ouro", 560, 0.75) + clarao(540, 600, 1000, 1) + cam(c, vivo(540, 1080, 2.35, t, { pose: "acolhe", cara: "feliz", luz: 1.2 }) + chaoDeNuvem(t, 1140) + G14(t, [["andre", 90, 1235, 1.85, { dir: 1, pose: "ora", cara: "feliz", olhar: 0.8, cima: 0.9 }], ["maria", 290, 1265, 1.85, { dir: 1, pose: "ora", cara: "feliz", olhar: 0.8, cima: 0.9 }], ["tiago", 800, 1265, 1.85, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.8, cima: 0.9 }], ["freira", 1000, 1235, 1.85, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.8, cima: 0.9 }], ["idoso", -90, 1215, 1.8, { dir: 1, pose: "ora", cara: "reza" }], ["jovem", 1170, 1215, 1.8, { dir: -1, pose: "ora", cara: "reza" }]].filter(([, x]) => LARGO || (x > 0 && x < 1100))));
  }, { tr: "funde" }),
  Q17(4, 24, "porque me amaste antes da criação do mundo.", (t, d) => {
    const u = ease(t / d), q = ease((t - d * 0.55) / 0.9);
    return ret("#070a22") + estrelas(t, 160, 1920) + clarao(540, 420, 900 + 200 * u, 1) + raios(540, 420, 900 + 500 * u, t, 34, 0.5) + vezes(4, (i) => { const a = t * 0.5 + i * PI / 2; return clarao(540 + C(a) * 330, 420 + S(a) * 140, 120, 0.5); }) + clarao(540, 420, 300, 1) + op(q, g(540, 960, 0.9 * q + 0.1, mundo(1, 0)) + clarao(540, 960, 260, 0.35)) + feixe(540, 420, 540, 960, 40, 160, 0.4 * q);
  }, { tr: "luz", pausa: 0.9 }),
  Q17(5, 25, "Pai justo, o mundo não te conheceu;", (t, d) => {
    const c = pan(t, d, 460, 620, 1.04);
    return cam(c, ceu("noite"), 0.08) + estrelas(t, 40, 500) + clarao(640, 180, 800, 0.9) + raios(640, 180, 900, t, 26, 0.35) + vezes(9, (i) => nuvem(-460 + i * 250 + t * 12, 440 + (i % 2) * 70, 2, 0.94, "#39427a")) + cam(c, vezes(11, (i) => g(-620 + i * 230, 1130, 1, casa(210, 240 + ((i * 7) % 4) * 60, ["#39427a", "#424c88", "#323a6c"][i % 3], { luz: 0 }))) + `<path d="M-900 1126 H2100 V2400 H-900Z" fill="#272f5c"/>` + [["homem", 230, 1], ["mulher", 560, -1], ["idoso", 880, 1], ["fariseu", -120, 1], ["homem2", 1200, -1]].map(([n, x, k], i) => P(n, x + k * t * 26, 1245, 1.9, t, { dir: k, anda: "anda", cara: "triste", cima: -0.8, olhar: 0.3, k: i })).join(""));
  }, { tr: "funde", musica: "noite", som: [[0.1, "passos"]] }),
  Q17(5, 25, "mas eu te conheci,", (t, d) => oracao(t, d, "noite", { pose: [[0, "peito"], [0.7, "reza17"]], cima: 1, cara: "feliz" }, { lados: ["andre", "filipe"], luz: 1 }), { tr: "luz" }),
  Q17(5, 25, "e estes conheceram que tu me enviaste.", (t, d) => {
    const c = Z(t, d, 1.02, 1.14);
    return ceia11(t, c, { pose: "abre14", fala: 1, cara: "feliz", olhar: [[0, -0.7], [1.1, 0.7]], cima: 0.2 }, (n, i) => ({ cara: i % 3 ? "feliz" : "riso", olhar: 0.8, cima: 0.2, pose: ["peito", "ora", "maos"][i % 3] }), { luz: 1 });
  }, { tr: "funde", musica: "sereno", pausa: 0.8 }),
  Q17(6, 26, "Eu lhes dei a conhecer o teu nome,", (t, d) => {
    const c = Z(t, d, 1.03, 1.15);
    return campo(c, t, "tarde", {}) + coluna(t, 540, 0.5) + cam(c, J(540, 1185, 2.35, t, { fala: 1, pose: "umDedo", cara: "riso", cima: 0.6, olhar: [[0, -0.5], [1, 0.5]] }) + G14(t, [["pedro", 170, 1240, 2, { dir: 1, pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.8 }], ["joao", 910, 1240, 2, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.8 }], ["mateus", -70, 1220, 1.9, { dir: 1, pose: "peito", cara: "feliz", cima: 0.8 }], ["tadeu", 1150, 1220, 1.9, { dir: -1, pose: "peito", cara: "feliz", cima: 0.8 }]]) + quem("menina", 340, 1295, 1.85, t, { dir: 1, pose: "ora", cara: "riso", cima: 0.8 }) + quem("menino2", 740, 1295, 1.85, t, { dir: -1, pose: "ora", cara: "riso", cima: 0.8 }));
  }, { tr: "luz" }),
  Q17(6, 26, "e ainda o darei a conhecer,", (t, d) => {
    const c = Z(t, d, 1.03, 1.15);
    return igreja16(c, t) + pombaDeLuz(t, 540, LARGO ? 300 : 280, 0.5) + cam(c, clarao(540, 860, 560, 0.8) + quem("mae", 540, 1215, 2.2, t, { fala: 1, pose: "ora", cara: "feliz", cima: 0.6 }) + quem("menino", 270, 1270, 2.05, t, { dir: 1, pose: "ora", cara: "feliz", olhar: 0.6, cima: 0.6 }) + quem("menina2", 810, 1270, 2.05, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.6, cima: 0.6 }) + quem("menina", 60, 1245, 1.95, t, { dir: 1, pose: "ora", cara: "reza" }) + quem("menino2", 1020, 1245, 1.95, t, { dir: -1, pose: "ora", cara: "reza" }) + (LARGO ? quem("jovem", -170, 1220, 1.95, t, { dir: 1, pose: "ora", cara: "feliz" }) + quem("avo", 1240, 1220, 1.95, t, { dir: -1, pose: "ora", cara: "feliz" }) : ""));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  Q17(6, 26, "para que o amor com que me amaste esteja neles,", (t, d) => {
    const c = Z(t, d, 1.02, 1.12), u = ease((t - 0.4) / 1.2), l = LARGO ? [-300, -60, 180, 420, 660, 900, 1140, 1380] : [80, 310, 540, 770, 1000];
    return cam(c, ceu("madrugada"), 0.1) + estrelas(t, 70, 800) + coluna(t, 540, 0.9, 1.4) + cam(c, chao17(1130, "#6a5490") + fileira(t, ["pastor", "mulher", "homem2", "irma", "frade", "mulher2", "avo", "jovem"], l, 1235, 1.95, (i) => ({ pose: "peito", cara: "feliz", cima: 0.9, olhar: 0.2 })) + l.map((x, i) => fio16(t + i * 0.3, 540, 160, x, 1000, 5, u * 0.9) + peitoAceso(x, 1235 + (i % 2) * 20, 1.95, u)).join(""));
  }, { tr: "luz", musica: "gloria", som: [[0.3, "coro"]] }),
  Q17(6, 26, "e eu neles.”", (t, d) => {
    const c = Z(t, d, 1.12, 1);
    return campo(c, t, "ouro", {}) + clarao(540, 620, 1200, 1) + raios(540, 620, 1500, t, 38, 0.5) + cam(c, vivo(540, 1200, 2.45, t, { pose: "acolhe", cara: "riso", olhar: [[0, -0.5], [1, 0.5]], cima: -0.2 }) + [["pedro", 210, 1240, 2], ["maria", 870, 1240, 2], ["frade", -20, 1225, 1.95], ["mae", 1100, 1225, 1.95], ["escriba", -250, 1215, 1.9], ["irma", 1330, 1215, 1.9], ["menino2", 370, 1300, 1.9], ["menina", 710, 1300, 1.9]].map(([n, x, y, s], i) => quem(n, x, y, s, t, { dir: x < 540 ? 1 : -1, pose: ["ora", "ora", "peito", "peito", "maos", "maos", "alegria", "ora"][i], cara: "riso", olhar: 0.7, cima: 0.3 })).join("") + semear(t, 1.3, 14, 1340)) + bando(240 + t * 50, 330, t, 5, "#fff");
  }, { tr: "luz", som: [[0.1, "coro"]], pausa: 1.5 }),
];
