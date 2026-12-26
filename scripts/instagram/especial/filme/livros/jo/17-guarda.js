// inclui: 17-pecas.js
const planos = [
  Q17(1, 11, "Eu já não estou no mundo,", (t, d) => {
    const u = ease(t / d), c = Z(t, d, 1, 1.05);
    return campo(c, t, "madrugada", { luz: 1, semArvore: 1 }) + cam(c, viaDeLuz(540, 1080, 1) + clarao(540, 900, 460, 1) + J(540, lerp(1250, 1130, u), lerp(2.2, 1.5, u), t, { anda: "anda", pose: undefined, cara: "feliz", olhar: [[0, -0.6], [1, 0]], cima: [[0, 0], [1, 0.6]] }));
  }, { tr: "luz", som: [[0.1, "passos"]] }),
  Q17(1, 11, "mas eles estão no mundo,", (t, d) => {
    const c = pan(t, d, 460, 620, 1.04), x = t * 70;
    return rua(c, t, "tarde") + cam(c, G14(t, [["andre", 80 + x, 1215, 1.95, { dir: 1, anda: "anda", cara: "feliz", olhar: 0.6 }], ["joao", 320 + x, 1235, 2.05, { dir: 1, anda: "anda", cara: "surpresa", olhar: 0.8 }], ["pedro", 580 + x, 1240, 2.1, { dir: 1, anda: "anda", cara: "feliz", olhar: 0.7 }], ["tiago", -170 + x, 1205, 1.9, { dir: 1, anda: "anda" }]].map(([n, X, y, s, o]) => [n, X, y, s, { pose: undefined, ...o }])) + P("mulher2", 1000, 1225, 1.95, t, { dir: -1, pose: "carrega", mao: g(10, 0, 0.8, cesto(g(-20, -34, 0.8, pao()) + g(30, -34, 0.8, pao()))), cara: "feliz", olhar: 0.6 }) + P("menino", 1230, 1235, 1.85, t, { dir: -1, pose: "acena", cara: "riso" }));
  }, { tr: "desliza", som: [[0, "passos"]] }),
  Q17(1, 11, "e eu vou para ti.", (t, d) => {
    const u = ease(t / d);
    return ceuAberto(t, "ouro", 260, 0.7) + clarao(540, 260, 900, 1) + nuvens(t, 760, 7, "#fff3d8") + cam([540, 740, 1], J(540, lerp(1160, 1010, u), lerp(2.2, 1.8, u), t, { pose: "ceu14", cara: "feliz", cima: 1, olhar: 0.1 })) + nuvens(t + 4, 1140, 10, "#fff");
  }, { tr: "luz", som: [[0.2, "coro"]], pausa: 0.6 }),
  Q17(2, 11, "Pai Santo, guarda em teu nome", (t, d) => oracao(t, d, "noite", { pose: [[0, "peito"], [0.5, "reza17"]], cima: 1 }, { luz: 0.95, lados: ["tome", "andre"] }), { tr: "luz" }),
  Q17(2, 11, "aqueles que me deste,", (t, d) => {
    const c = Z(t, d, 1.08, 1);
    return campo(c, t, "tempestade", { semFlor: 1 }) + chuva(t, 60, 0.4) + rajada(t, 8) + cam(c, cupula(540, 1300, LARGO ? 720 : 480, t) + G14(t, (LARGO ? [["mateus", 20, 1215, 1.75], ["andre", 190, 1240, 1.85], ["joao", 370, 1255, 1.95], ["pedro", 560, 1262, 2], ["tiago", 745, 1255, 1.95], ["filipe", 920, 1240, 1.85], ["tome", 1080, 1215, 1.75]] : [["andre", 200, 1215, 1.7], ["filipe", 880, 1215, 1.7], ["joao", 350, 1245, 1.85], ["tiago", 730, 1245, 1.85], ["pedro", 540, 1258, 1.95]]).map(([n, x, y, s], i) => [n, x, y, s, { dir: x < 540 ? 1 : -1, pose: ["ora", "peito"][i % 2], cara: i % 3 ? "feliz" : "reza", cima: 0.6 }])));
  }, { tr: "funde", som: [[0, "trovao"], [0.5, "vento"]] }),
  Q17(2, 11, "para que sejam um, assim como nós.", (t, d) => {
    const c = Z(t, d, 1.02, 1.12);
    return campo(c, t, "ouro", {}) + clarao(540, 560, 1000, 0.95) + raios(540, 560, 1300, t, 34, 0.45) + cam(c, G14(t, [["mateus", -190, 1210, 1.9], ["andre", 40, 1225, 1.95], ["tiago", 1040, 1225, 1.95], ["simao", 1270, 1210, 1.9], ["joao", 285, 1245, 2.05], ["tome", 795, 1245, 2.05], ["pedro", 540, 1255, 2.15]].map(([n, x, y, s], i) => [n, x, y, s, { pose: "maosDadas", cara: "riso", olhar: [[0, 0.6], [0.8, -0.6]], cima: 0.2 }])) + `<ellipse cx="540" cy="1262" rx="${n1(700 + S(t * 2) * 10)}" ry="60" fill="none" stroke="#fff6c8" stroke-width="12" opacity=".75"/>`);
  }, { tr: "luz", pausa: 0.8 }),
  Q17(3, 12, "Quando eu estava com eles,", (t, d) => {
    const c = Z(t, d, 1.02, 1.14);
    return mar([540, 740, 1], t, { ceu: "noite" }) + lua(800, 330, 70, 0.5) + cam(c, `<path d="M-900 1090 Q300 1050 2100 1090 V2400 H-900Z" fill="#4a4a72"/>` + J(330, 1225, 2.2, t, { dir: 1, fala: 1, pose: "maos", cara: "riso", olhar: 0.8 }) + G14(t, [["pedro", 790, 1225, 2.05, { dir: -1, cara: "riso", olhar: 0.8 }], ["joao", 80, 1215, 1.95, { dir: 1, cara: "riso", olhar: 0.8, pose: "peito" }], ["andre", 1020, 1215, 1.95, { dir: -1, cara: "riso", olhar: 0.8 }], ["filipe", 1250, 1205, 1.9, { dir: -1, cara: "feliz", olhar: 0.8 }], ["tiago", -170, 1205, 1.9, { dir: 1, cara: "feliz", olhar: 0.8 }]]) + caldeira(t, 560, 1262, 1));
  }, { tr: "luz", musica: "noite", som: [[0, "agua"]] }),
  Q17(3, 12, "eu os guardava em teu nome.", (t, d) => {
    const c = Z(t, d, 1.02, 1.14, 500);
    return noJardim(c, t, {}) + cam(c, clarao(420, 900, 560, 0.7) + g(60, 1200, 1.5, oliveira(t, 1, 1)) + G14(t, [["andre", 700, 1195, 1.95, { dir: -1, pose: "ora", cara: "dorme", tomba: -6, cima: -0.6, ajoelha: 1 }], ["joao", 920, 1200, 1.95, { dir: -1, pose: "ora", cara: "dorme", tomba: 7, cima: -0.6, ajoelha: 1 }], ["tiago", 1140, 1185, 1.9, { dir: -1, pose: "ora", cara: "dorme", tomba: 5, cima: -0.6, ajoelha: 1 }]]) + J(330, 1230, 2.35, t, { dir: 1, pose: [[0, "maos"], [0.5, "leva"]], cara: "feliz", olhar: 0.7, cima: [[0, 0.8], [1, -0.2]] }));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  Q17(4, 12, "Conservei os que me deste,", (t, d) => {
    const c = Z(t, d, 1.02, 1.12);
    return colinas(c, t, "tarde") + cam(c, J(540, 1235, 2.4, t, { pose: "carrega", cara: "riso", cima: -0.5, olhar: 0.2, mao: g(6, 8, 0.85, ovelha(t)) }) + [[180, 1250, 1.3], [850, 1255, 1.3], [-90, 1230, 1.2], [1090, 1230, 1.2], [20, 1290, 1.25], [980, 1295, 1.2]].map(([x, y, s], i) => g(x, y, i % 2 ? [-s, s] : s, ovelha(t, i))).join("") + (LARGO ? g(-330, 1260, 1.25, ovelha(t, 7)) + g(1350, 1260, [-1.25, 1.25], ovelha(t, 8)) : ""));
  }, { tr: "luz", som: [[0.1, "passaros"]] }),
  Q17(4, 12, "e nenhum deles se perdeu,", (t, d) => {
    const c = pan(t, d, 420, 660, 1.08), l = ["mateus", "andre", "tiago", "joao", "pedro", "filipe", "tome", "simao"];
    return cenaculo(c, t, { luz: 0.8 }) + cam(c, l.map((_, i) => { const u = pop(t, 0.1 + i * 0.14, 0.3); return u <= 0 ? "" : clarao(-240 + i * 215, 790 + (i % 2) * 22, 150 * u, 0.55); }).join("") + l.map((n, i) => ap(n, -240 + i * 215, 1225 + (i % 2) * 22, 1.95, t, { dir: i < 4 ? 1 : -1, pose: ["peito", "ora", "maos"][i % 3], cara: "feliz", olhar: 0.5, cima: 0.2 })).join(""));
  }, { tr: "funde" }),
  Q17(5, 12, "a não ser o filho da perdição,", (t, d) => {
    const c = Z(t, d, 1, 1.16, LARGO ? 760 : 700, 850), u = ease(t / d);
    return cenaculo(c, t, { luz: 0.25, semLampada: 1 }) + multiplica("#3f4580", 0.4) + cam(c, `<path d="M610 1160 V560 Q780 400 950 560 V1160Z" fill="#0d1638"/>${vezes(9, (i) => `<circle cx="${n1(650 + ((i * 97) % 260))}" cy="${n1(560 + ((i * 61) % 250))}" r="${n1(3 + sem(i + 4) * 4)}" fill="#fff"/>`)}<path d="M610 1160 Q780 1070 950 1160Z" fill="#1d2858"/>` + recorte(P("homem", 780, lerp(1140, 1090, u), lerp(1.3, 0.75, u), t, { dir: 1, anda: "anda", cima: -0.6 }), "#060b22") + `<path d="M610 1160 V560 Q780 400 950 560 V1160" fill="none" stroke="#7d4a35" stroke-width="30"/><path d="M960 1180 V590 L1130 640 V1240Z" fill="#8a5a34"/><path d="M1000 1190 V604 M1050 1206 V618 M1096 1222 V632" stroke="#6b4426" stroke-width="7"/>` + g(260, 1230, 1.5, `<rect x="-130" y="-96" width="260" height="30" rx="12" fill="#a5713f"/><path d="M-104 -70 V6 M104 -70 V6" stroke="#6b4426" stroke-width="22" stroke-linecap="round"/><path d="M-116 -96 Q0 -132 116 -96Z" fill="#b5533f"/>`) + g(330, 1262, 1, lamparina(t, 0)));
  }, { tr: "funde", musica: "tenso", som: [[0.1, "porta"], [0.5, "passos"]] }),
  Q17(5, 12, "para que se cumprisse a Escritura.", (t, d) => {
    const c = Z(t, d, 1.02, 1.14);
    return casaDentro([540, 740, 1.1], t, { noite: 1 }) + clarao(540, 820, 760, 0.85) + cam(c, g(540, 880, lerp(1.35, 1.5, t / d), rolo(t, 1, lerp(0.4, 1.15, ease(t / 1)), 6)) + g(150, 1150, 1.4, vela(t)) + g(930, 1150, 1.4, vela(t + 2)) + `<rect x="-900" y="1140" width="2900" height="60" fill="#7d4f2a"/><rect x="-900" y="1196" width="2900" height="1300" fill="#5a3820"/>`);
  }, { tr: "funde", pausa: 0.8 }),
  Q17(6, 13, "Mas agora vou para ti,", (t, d) => oracao(t, d, "madrugada", { pose: [[0, "maos"], [0.4, "reza17"]], cima: 0.9, cara: "feliz" }, { lados: ["mateus", "tiago"], luz: 0.85 }), { tr: "luz", musica: "sereno" }),
  Q17(6, 13, "e digo estas coisas enquanto ainda estou no mundo,", (t, d) => {
    const c = Z(t, d, 1.03, 1.15);
    return cenaculo(c, t, { luz: 0.7 }) + cam(c, clarao(540, 880, 600, 0.8) + G14(t, [["andre", 30, 1205, 1.9, { cara: "feliz", olhar: 0.8 }], ["simao", 1060, 1205, 1.9, { cara: "feliz", olhar: 0.8 }], ["pedro", 220, 1245, 2.05, { cara: "feliz", olhar: 0.8, pose: "peito" }], ["filipe", 870, 1245, 2.05, { cara: "feliz", olhar: 0.8, pose: "ora" }], ["J", 540, 1230, 2.4, { fala: 1, pose: "maos", cara: "feliz", olhar: [[0, -0.7], [1.1, 0.7]] }]]) + toalha(1180, servida(t, 1180)));
  }, { tr: "funde" }),
  Q17(6, 13, "para que eles tenham em si mesmos", (t, d) => {
    const c = Z(t, d, 1.05, 1.18);
    return terraco16(c, t, { ceu: "madrugada" }) + coluna(t, 540, 0.5) + cam(c, J(540, 1220, 2.4, t, { pose: "mao17", fala: 1, cara: "feliz", olhar: [[0, -0.7], [1, 0.7]] }) + G14(t, [["joao", 210, 1250, 2.05, { dir: 1, pose: "peito", cara: "feliz", olhar: 0.7 }], ["pedro", 870, 1250, 2.05, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }], ["tome", -40, 1225, 1.95, { dir: 1, pose: "ora", cara: "feliz" }], ["tadeu", 1120, 1225, 1.95, { dir: -1, pose: "ora", cara: "feliz" }]]) + [[210, 1250, 2.05], [870, 1250, 2.05]].map(([x, y, s]) => peitoAceso(x, y, s, 0.9 * ease((t - 0.5) / 0.7))).join(""));
  }, { tr: "funde" }),
  Q17(6, 13, "a plenitude da minha alegria.", (t, d) => {
    const c = Z(t, d, 1.02, 1.12), u = ease((t - 0.2) / 1);
    return campo(c, t, "dia", {}) + clarao(540, 260, 900, 0.9) + bando(260 + t * 60, 380, t, 6, "#fff") + cam(c, G14(t, [["andre", 60, 1225, 2, { pose: "ceu14", cara: "riso" }], ["filipe", 1020, 1225, 2, { pose: "ceu14", cara: "riso" }], ["joao", 300, 1245, 2.1, { pose: "peito", cara: "riso", cima: 0.6 }], ["tiago", 780, 1245, 2.1, { pose: "ora", cara: "riso", cima: 0.6 }], ["pedro", 540, 1255, 2.2, { pose: "ora", cara: "riso", cima: 0.8 }], ["mateus", -180, 1210, 1.95, { cara: "riso", pose: "peito" }], ["tome", 1260, 1210, 1.95, { cara: "riso", pose: "peito" }]]) + [[60, 1225, 2], [300, 1245, 2.1], [540, 1255, 2.2], [780, 1245, 2.1], [1020, 1225, 2]].map(([x, y, s]) => peitoAceso(x, y, s, 0.85 * u)).join("") + semear(t, 1.3, 12, 1320));
  }, { tr: "luz", musica: "gloria", som: [[0.1, "passaros"], [0.5, "coro"]], pausa: 0.9 }),
  Q17(7, 14, "Eu lhes dei a tua palavra,", (t, d) => {
    const c = Z(t, d, 1.05, 1.18, 540);
    return colinas(c, t, "dia") + feixe(320, -200, 320, 1300, 60, 280, 0.5) + cam(c, clarao(560, 930, 380, 0.7) + J(330, 1235, 2.35, t, { dir: 1, pose: "leva", cara: "feliz", olhar: 0.8 }) + ap("mateus", 850, 1245, 2.15, t, { dir: -1, pose: "leva", cara: "feliz", olhar: 0.7 }) + ap("joao", 1060, 1225, 1.95, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.8 }) + ap("andre", 50, 1220, 1.95, t, { dir: 1, pose: "peito", cara: "feliz", olhar: 0.8 }) + g(590, 930 + S(t * 2) * 5, 0.62, rolo(t, 1, 0.7, 5)));
  }, { tr: "funde", musica: "caminho" }),
  Q17(7, 14, "e o mundo os odiou,", (t, d) => {
    const c = Z(t, d, 1.02, 1.1), u = ease((t - 0.3) / 0.7);
    return rua(c, t, "tarde") + multiplica("#5f5a8a", 0.4) + cam(c, clarao(540, 940, 460, 0.7) + G14(t, [["tiago", 420, 1250, 2.1, { dir: 1, pose: "peito", cara: "triste", olhar: -0.6 }], ["simao", 670, 1250, 2.1, { dir: -1, pose: "maos", cara: "triste", olhar: -0.6 }]]) + P("homem", 130 - u * 60, 1225, 2, t, { dir: -1, pose: "abraca", cara: "serio", olhar: 0.8 }) + P("fariseu", 960 + u * 60, 1225, 2, t, { dir: 1, pose: "abraca", cara: "serio", olhar: 0.8 }) + (LARGO ? P("mulher", -190 - u * 40, 1215, 1.95, t, { dir: -1, pose: "maos", cara: "serio", olhar: 0.8 }) + P("homem2", 1270 + u * 40, 1215, 1.95, t, { dir: 1, pose: "maos", cara: "serio", olhar: 0.8 }) : ""));
  }, { tr: "funde", musica: "tenso", som: [[0.1, "vento"]] }),
  Q17(7, 14, "porque eles não são do mundo,", (t, d) => {
    const c = Z(t, d, 1, 1.08), x = t * 34;
    return campo(c, t, "madrugada", { semArvore: 1, luz: 1 }) + clarao(900, 520, 900, 0.95) + raios(900, 520, 1200, t, 30, 0.45) + cam(c, monte(1060, 110, 2.6, "#7a64a4") + chao17(1150, "#5f4c88") + J(640 + x, 1215, 2.3, t, { dir: 1, anda: "anda", pose: undefined, cara: "feliz", olhar: [[0, -0.7], [1.2, 0.7]], cima: 0.2 }) + G14(t, [["pedro", 390 + x, 1240, 2.05, { dir: 1, anda: "anda", cara: "feliz", olhar: 0.7 }], ["joao", 160 + x, 1230, 2, { dir: 1, anda: "anda", cara: "riso", olhar: 0.7 }], ["andre", -60 + x, 1215, 1.95, { dir: 1, anda: "anda", cara: "feliz", olhar: 0.7 }], ["filipe", -280 + x, 1205, 1.9, { dir: 1, anda: "anda", cara: "feliz", olhar: 0.7 }]].map(([n, X, y, s, o]) => [n, X, y, s, { pose: undefined, ...o }])));
  }, { tr: "luz", musica: "sereno", som: [[0, "passos"]], pausa: 0.8 }),
  Q17(7, 14, "como também eu não sou do mundo.", (t, d) => {
    const c = Z(t, d, 1.02, 1.12);
    return cam(c, ceu("madrugada"), 0.1) + estrelas(t, 100, 900) + clarao(540, 420, 900, 0.95) + raios(540, 420, 1200, t, 30, 0.45) + nuvens(t, 860, 7, "#e6b8cc") + cam(c, monte(1090, 70, 1.1, "#6d5a9a") + J(540, 1190, 2.3, t, { pose: [[0, "peito"], [0.8, "acolhe"]], cara: "feliz", olhar: [[0, 0.5], [1, 0]], cima: 0.3 }) + vezes(9, (i) => g(-420 + i * 240, 1270, 1.1, flor(t, i, ["#ffd9e6", "#fff3c0", "#d8c6ff"][i % 3]))));
  }, { pausa: 0.8 }),
  Q17(8, 15, "Não peço que os tires do mundo,", (t, d) => {
    const c = pan(t, d, 480, 610, 1.05);
    return rua(c, t, "dia") + cam(c, ap("andre", 360, 1240, 2.15, t, { dir: 1, pose: "leva", mao: g(16, -8, 0.95, pao()), cara: "riso", olhar: 0.8 }) + P("idoso", 720, 1240, 2.05, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7 }) + P("menina", 930, 1265, 2, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.8 }) + ap("tadeu", 90, 1225, 2, t, { dir: 1, pose: "carrega", mao: g(6, 6, 0.8, cesto(g(-22, -34, 0.8, pao()) + g(28, -34, 0.8, pao()))), cara: "feliz", olhar: 0.7 }) + (LARGO ? P("mulher", 1170, 1220, 1.95, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }) + P("menino2", -170, 1240, 1.95, t, { dir: 1, pose: "alegria", cara: "riso" }) : ""));
  }, { tr: "luz", som: [[0.1, "passaros"]] }),
  Q17(8, 15, "mas que os guardes do mal.", (t, d) => {
    const c = Z(t, d, 1.02, 1.12), u = ease((t - 0.4) / 1.2);
    return campo(c, t, "noite", { semFlor: 1, semArvore: 1 }) + cam(c, TREVA(lerp(150, -170, u), 1200, 1.05, t, 0.9) + TREVA(lerp(930, 1250, u), 1200, 1.05, t + 2, 0.9) + cupula(540, 1300, lerp(400, 560, u), t) + feixe(540, -200, 540, 1300, 70, 460, 0.55) + G14(t, [["tiago", 300, 1235, 1.9, { dir: 1, pose: "ora", cara: "reza" }], ["simao", 790, 1235, 1.9, { dir: -1, pose: "ora", cara: "reza" }], ["pedro", 545, 1255, 2.1, { pose: "peito", cara: "feliz", cima: 0.9 }]]));
  }, { tr: "funde", musica: "noite", som: [[0.1, "sombra"], [0.7, "coro"]], pausa: 0.8 }),
  Q17(9, 16, "Eles não são do mundo,", (t, d) => {
    const c = pan(t, d, 480, 610, 1.03), x = t * 40;
    return cam(c, ceu("noite"), 0.1) + estrelas(t, 130, 1000) + clarao(860, 420, 700, 0.95) + raios(860, 420, 900, t, 28, 0.4) + cam(c, monte(980, 120, 1.9, "#3f4a86") + chao17(1140, "#33406f") + [["avo", 640], ["pai", 420], ["menina2", 220], ["mae", 20], ["frade", -200], ["jovem", -420]].sort((a, b) => crianca(a[0]) - crianca(b[0])).map(([n, X], i) => quem(n, X + 200 + x, 1235 + (i % 2) * 20, 1.95, t, { dir: 1, anda: "anda", pose: "lume17", mao: g(0, 6, 0.9, vela17(t, i)), cara: "feliz", olhar: 0.7, cima: 0.5 })).join(""), 1);
  }, { tr: "luz", musica: "sereno", som: [[0, "passos"]] }),
  Q17(9, 16, "como também eu não sou do mundo.", (t, d) => oracao(t, d, "tarde", { pose: [[0, "acolhe"], [0.8, "peito"]], cima: 0.8, cara: "feliz" }, { lados: ["bartolomeu", "menor"], luz: 0.85 }), { tr: "funde", pausa: 0.9 }),
];
