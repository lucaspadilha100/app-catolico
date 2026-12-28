// inclui: 16-pecas.js
const incenso16 = (t, x, y, o = 0.8) => vezes(9, (i) => { const u = (t * 0.32 + i / 9) % 1; return op(o * S(u * PI), clarao(x + S(u * 5 + i) * 40, y - u * 760, 60 + u * 50, 0.8) + `<circle cx="${n1(x + S(u * 5 + i) * 40)}" cy="${n1(y - u * 760)}" r="${n1(9 - u * 3)}" fill="#fff6c8"/>`); });
const pao16 = (x, y, s) => g(x, y, s, pao());
const semeador16 = (t, x, y, s, o = {}) => P("homem", x, y, s, t, { dir: 1, anda: "anda", pose: "prega", ...o }) + vezes(14, (i) => { const u = (t * 1.1 + sem(i)) % 1; return `<circle cx="${n1(x + 40 * s + u * 150 + sem(i + 3) * 60)}" cy="${n1(y - 170 * s + u * u * 170 * s - S(u * PI) * 50)}" r="7" fill="#a5713f" opacity="${(1 - u * 0.4).toFixed(2)}"/>`; });
const planos = [
  Q16(1, 23, "Naquele dia, não me perguntareis mais nada.", (t, d) => {
    const c = Z(t, d, 1.02, 1.12);
    return campo(c, t, "ouro", {}) + clarao(540, 420, 1000, 0.8) + cam(c, vivo(540, 1215, 2.3, t, { pose: "acolhe", cara: "riso", olhar: [[0, -0.6], [1, 0.6]], luz: 0.75 }) + G14(t, [["tome", 230, 1260, 2.1, { dir: 1, cara: "riso", olhar: 0.8, pose: [[0, "coca16"], [0.9, "ora"]] }], ["filipe", 860, 1260, 2.1, { dir: -1, cara: "riso", olhar: 0.8, pose: "peito" }], ["joao", -40, 1235, 2, { dir: 1, cara: "riso", olhar: 0.8, pose: "peito" }], ["pedro", 1130, 1235, 2, { dir: -1, cara: "riso", olhar: 0.8, pose: "ora" }]]));
  }, { tr: "luz", musica: "sereno", som: [[0.2, "passaros"]] }),
  Q16(1, 23, "Em verdade, em verdade vos digo:", (t, d) => rosto(t, d, { pose: [[0, "peito"], [0.8, "acolhe"]], cara: "feliz", olhar: [[0, 0.5], [0.9, -0.4]] }, { lados: ["menor", "tadeu"] }), { tr: "funde" }),
  Q16(1, 23, "se pedirdes alguma coisa a meu Pai em meu nome,", (t, d) => {
    const c = Z(t, d, 1.02, 1.14);
    return casaDentro(c, t, { noite: 1 }) + feixe(540, -200, 540, 1300, 80, 420, 0.5) + cam(c, clarao(540, 960, 640, 0.8) + g(540, 640, 0.62, cruz()) + clarao(540, 560, 260, 0.6) + quem("pai", 290, 1255, 2.1, t, { dir: 1, pose: "ora", cara: "reza", ajoelha: 1 }) + quem("mae", 790, 1255, 2.1, t, { dir: -1, pose: "ora", cara: "reza", ajoelha: 1 }) + quem("menina2", 540, 1290, 2, t, { pose: "ora", cara: "feliz", cima: 0.8, ajoelha: 1 }) + (LARGO ? quem("avo", 20, 1250, 2, t, { dir: 1, pose: "ora", cara: "reza", ajoelha: 1 }) + quem("jovem", 1070, 1250, 2, t, { dir: -1, pose: "ora", cara: "reza", ajoelha: 1 }) : "")) + incenso16(t, 540, 900, 0.6);
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  Q16(1, 23, "ele vos dará.", (t, d) => {
    const c = Z(t, d, 1.02, 1.1);
    return campo(c, t, "madrugada", { semFlor: 1 }) + clarao(540, 60, 1000, 1) + raios(540, 60, 1400, t, 32, 0.45) + chuvaDeLuz(t, 40) + cam(c, fileira(t, ["mae", "menino", "avo", "homem", "menina", "freira"], LARGO ? [-250, 60, 340, 650, 950, 1270] : [120, 370, 640, 930], 1240, 2, (i) => ({ pose: ["ceu14", "alegria", "oferece"][i % 3], cara: "riso", cima: 0.9 })));
  }, { tr: "luz", pausa: 0.7 }),
  Q16(2, 24, "Até agora não pedistes nada em meu nome.", (t, d) => {
    const c = Z(t, d, 1.05, 1.18, 540);
    return noTerraco(t, c, [["J", 380, 1235, 2.35, { dir: 1, pose: "maos", fala: 1, cara: "feliz", olhar: 0.8 }], ["pedro", 760, 1255, 2.15, { dir: -1, pose: [[0, "maos"], [0.9, "coca16"]], cara: [[0, "surpresa"], [1.1, "riso"]], olhar: 0.7 }], ["andre", 20, 1225, 1.95, { dir: 1, olhar: 0.7 }], ["mateus", 1090, 1225, 1.95, { dir: -1, olhar: 0.7 }]], { luz: 0.7 });
  }, { tr: "funde" }),
  Q16(2, 24, "Pedi e recebereis,", (t, d) => {
    const c = Z(t, d, 1.02, 1.12), u = ease((t - 0.7) / 0.6);
    return casaDentro(c, t) + cam(c, clarao(540, 940, 560, 0.7) + quem("menino", 330, 1280, 2.3, t, { dir: 1, pose: [[0, "levaDois"], [0.8, "maos"]], cara: [[0, "feliz"], [0.9, "riso"]], olhar: 0.7, cima: 0.6 }) + quem("pai", 760, 1250, 2.35, t, { dir: -1, pose: [[0, "maos"], [0.5, "leva"]], cara: "riso", olhar: 0.8, cima: -0.4 }) + pao16(lerp(600, 390, u), lerp(980, 1060, u), 1.4) + (LARGO ? quem("mae", 1120, 1235, 2.1, t, { dir: -1, cara: "riso", olhar: 0.8, pose: "peito" }) + quem("menina", -20, 1260, 2, t, { dir: 1, cara: "riso", olhar: 0.8, pose: "maos" }) : ""));
  }, { tr: "luz", musica: "caminho", som: [[0.9, "risada"]] }),
  Q16(2, 24, "para que a vossa alegria seja completa.", (t, d) => {
    const c = pan(t, d, 460, 620, 1.04);
    return campo(c, t, "dia", {}) + clarao(540, 240, 800, 0.8) + cam(c, fileira(t, ["menina2", "frade", "mulher2", "menino", "irma", "jovem", "menino2", "avo"], LARGO ? [-330, -120, 130, 340, 580, 830, 1050, 1290] : [60, 300, 540, 780, 1010], 1240, 1.95, (i) => ({ pose: ["alegria", "acena"][i % 2], cara: "riso" })).replace(/^/, "") + semear(t, 1.3, 14, 1310)) + vezes(12, (i) => { const u = (t * 0.4 + sem(i)) % 1; return op(S(u * PI), g(-300 + i * 150 + S(t + i) * 30, 570 - u * 400, 0.6 + sem(i) * 0.4, coracao16)); });
  }, { tr: "desliza", som: [[0.1, "risada"], [0.6, "passaros"]], pausa: 0.9 }),
  Q16(3, 25, "Eu vos disse estas coisas por meio de parábolas.", (t, d) => {
    const c = pan(t, d, 420, 640, 1.04);
    return campo(c, t, "ouro", { semFlor: 1 }) + cam(c, `<path d="M-900 1170 H2100 V2400 H-900Z" fill="#a87a4a"/>${vezes(8, (i) => `<path d="M-900 ${1186 + i * 40} H2100" stroke="#8a5f38" stroke-width="8"/>`)}` + semeador16(t, 220 + t * 40, 1240, 2.15, { cara: "feliz", olhar: 0.7 }) + g(820, 1230, 1.25, ovelha(t)) + g(1040, 1260, 1.2, ovelha(t + 1)) + P("pastor", 960, 1225, 1.9, t, { dir: -1, cara: "feliz", olhar: 0.6 }) + (LARGO ? g(-300, 1190, 1.5, figueira16(t)) + g(1370, 1190, 1.3, figueira16(t)) : ""));
  }, { tr: "luz", musica: "sereno", som: [[0.1, "passaros"]] }),
  Q16(3, 25, "Está chegando a hora em que já não vos falarei por parábolas,", (t, d) => {
    const c = Z(t, d, 1.05, 1.2, 540);
    return naSala(t, c, [["tiago", 60, 1205, 1.9, { cara: "feliz" }], ["simao", 1040, 1205, 1.9, { cara: "feliz" }], ["J", 540, 1230, 2.4, { fala: 1, pose: [[0, "nega"], [0.9, "maos"]], olhar: [[0, -0.6], [1.2, 0.6]], cara: "feliz" }], ["joao", 240, 1255, 2.05, { cara: "surpresa", olhar: 0.8 }], ["filipe", 850, 1255, 2.05, { cara: "surpresa", olhar: 0.8 }]], { luz: 0.8 });
  }, { tr: "funde" }),
  Q16(3, 25, "mas vos falarei claramente do Pai.", (t, d) => {
    const c = Z(t, d, 1.02, 1.1), u = ease((t - 0.2) / 1.1);
    return ceuAberto(t, "ouro", 220, 0.6) + cam(c, vezes(2, (l) => vezes(5, (i) => nuvem(540 + (l ? 1 : -1) * (120 + i * 230 + u * 220), 420 + (i % 2) * 110, 2, 0.98, "#fff"))) + `<path d="M-900 1130 Q300 1070 2100 1130 V2400 H-900Z" fill="#7cb86a"/>` + vivo(540, 1215, 2.2, t, { pose: [[0, "maos"], [0.7, "ceu14"]], fala: 1, cara: "riso", cima: 0.7, luz: 0.5 }) + G14(t, [["andre", 130, 1275, 2, { dir: 1, cima: 0.9, cara: "feliz", pose: "ora" }], ["tome", 960, 1275, 2, { dir: -1, cima: 0.9, cara: "feliz", pose: "ora" }], ["bartolomeu", -120, 1255, 1.95, { cima: 0.9 }], ["tadeu", 1210, 1255, 1.95, { cima: 0.9 }]]));
  }, { tr: "luz", som: [[0.3, "coro"]], pausa: 0.6 }),
  Q16(4, 26, "Naquele dia pedireis em meu nome.", (t, d) => {
    const c = pan(t, d, 480, 610, 1.04);
    return igreja16(c, t) + cam(c, g(540, 700, 0.75, cruz()) + clarao(540, 620, 420, 0.8) + fileira(t, ["avo", "mae", "menino", "irma", "jovem", "medico", "menina", "freira"], LARGO ? [-340, -100, 130, 350, 590, 830, 1060, 1300] : [40, 290, 540, 790, 1030], 1240, 1.95, (i) => ({ pose: "ora", cara: i % 2 ? "reza" : "feliz", cima: i % 2 ? 0 : 0.8 }))) + incenso16(t, 270, 600, 0.5) + incenso16(t + 1, 800, 600, 0.5);
  }, { tr: "funde", som: [[0.1, "coro"]] }),
  Q16(4, 26, "E não vos digo que vou pedir ao Pai por vós,", (t, d) => {
    const c = Z(t, d, 1.05, 1.22, 540);
    return naSala(t, c, [["J", 400, 1235, 2.4, { dir: 1, fala: 1, pose: [[0, "maos"], [0.8, "maoNoOmbro"]], cara: "feliz", olhar: 0.7 }], ["joao", 740, 1250, 2.15, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.4 }], ["menor", 60, 1205, 1.9, {}], ["pedro", 1080, 1210, 1.95, {}]], { luz: 0.8 });
  }, { tr: "funde" }),
  Q16(5, 27, "porque o próprio Pai vos ama.", (t, d) => {
    const c = pan(t, d, 620, 460, 1.02);
    return ceuAberto(t, "ouro", 120, 0.65) + bando(260 + t * 60, 420, t, 5, "#fff") + chuvaDeLuz(t, 24, 0.8) + cam(c, `<path d="M-900 1040 Q-200 940 500 1030 T2100 1010 V2400 H-900Z" fill="#8fc76f"/><path d="M-900 1130 Q300 1080 2100 1130 V2400 H-900Z" fill="#6fb35c"/>` + g(-200, 1090, 0.8, casa(220, 220, "#f3e1b8")) + g(1290, 1090, 0.8, casa(220, 240, "#f0d6a0")) + fileira(t, ["mae", "menino", "idosa", "homem2", "menina", "frade"], LARGO ? [-60, 170, 400, 660, 910, 1140] : [110, 340, 590, 850], 1240, 2, (i) => ({ pose: ["peito", "alegria", "ora"][i % 3], cara: "riso", cima: 0.9 })) + semear(t, 1.3, 12, 1310));
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"]] }),
  Q16(5, 27, "Ele vos ama porque vós me amastes", (t, d) => {
    const c = Z(t, d, 1.06, 1.22, 500);
    return naSala(t, c, [["J", 400, 1235, 2.4, { dir: 1, pose: "envolve16", cara: "riso", olhar: 0.5, cima: -0.2 }], ["pedro", 1060, 1220, 2, { dir: -1, cara: "riso", olhar: 0.8, pose: "peito" }], ["andre", 10, 1215, 1.95, { dir: 1, cara: "riso", olhar: 0.8, pose: "peito" }], ["joao", 660, 1250, 2.15, { dir: -1, pose: "abraca", cara: "riso", tomba: -7, olhar: 0.6, cima: 0.4 }]], { luz: 0.9 });
  }, { tr: "funde", som: [[0.4, "risada"]] }),
  Q16(5, 27, "e crestes que eu saí de Deus.", (t, d) => {
    const c = Z(t, d, 1.02, 1.1);
    return campo(c, t, "madrugada", { luz: 1 }) + feixe(540, -200, 540, 1300, 100, 380, 0.7) + clarao(540, 60, 800, 0.9) + cam(c, clarao(540, 860, 560, 0.9) + J(540, 1200, 2.35, t, { pose: "acolhe", cara: "feliz", olhar: 0 }) + G14(t, [["filipe", 230, 1240, 2, { dir: 1, pose: "ora", cara: "feliz", olhar: 0.8, cima: 0.5, ajoelha: 1 }], ["mateus", 860, 1240, 2, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.8, cima: 0.5, ajoelha: 1 }], ["simao", -20, 1225, 1.95, { dir: 1, pose: "peito", cara: "feliz", olhar: 0.8, ajoelha: 1 }], ["tiago", 1110, 1225, 1.95, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.8, ajoelha: 1 }]]));
  }, { tr: "luz", pausa: 0.8 }),
  Q16(6, 28, "Eu saí do Pai", (t, d) => {
    const u = ease(t / d), c = [540, 740, 1.02 + u * 0.05];
    return cam(c, ceu("noite"), 0.1) + estrelas(t, 160, 1700) + clarao(540, -60, 1500, 1) + raios(540, -60, 1900, t, 40, 0.6) + feixe(540, -200, 540, lerp(500, 1120, u), 60, 160, 0.9) + clarao(540, lerp(420, 1020, u), 240, 1) + `<circle cx="540" cy="${n1(lerp(420, 1020, u))}" r="26" fill="#fffdf0"/>` + g(540, LARGO ? 1400 : 1500, 1, `<g transform="scale(${LARGO ? 3.8 : 4.2})">${mundo(1, 0)}</g>`);
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"]] }),
  Q16(6, 28, "e vim ao mundo.", (t, d) => {
    const c = Z(t, d, 1.02, 1.14, 540);
    return estabulo(c, t) + feixe(540, -200, 540, 1200, 40, 260, 0.75) + clarao(540, 1040, 460, 0.95) + cam(c, P("maria", 270, 1230, 2.1, t, { dir: 1, pose: "ora", cara: "feliz", olhar: 0.7, cima: -0.5 }) + P("jose", 820, 1230, 2.15, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7, cima: -0.5 }) + g(540, 1190, 1.45, cocho(t)) + (LARGO ? g(-160, 1220, 1.5, jumento(t)) + g(1270, 1220, 1.4, vaca(t)) : ""));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  Q16(6, 28, "Agora deixo o mundo", (t, d) => {
    const u = ease(t / d), c = Z(t, d, 1, 1.05);
    return campo(c, t, "tarde", { semFlor: 1 }) + clarao(540, 100, 1000, 0.95) + raios(540, 100, 1400, t, 32, 0.4) + cam(c, vivo(540, lerp(1190, 1000, u), lerp(2.2, 2, u), t, { pose: "bencao16", cara: "feliz", olhar: [[0, -0.5], [1, 0.4]], cima: -0.4 }) + G14(t, [["pedro", 130, 1320, 2.1, { cima: 1, cara: "surpresa", pose: "ceu14" }], ["andre", 960, 1320, 2.1, { cima: 1, cara: "surpresa", pose: "ora" }], ["filipe", -110, 1295, 2, { cima: 1, cara: "feliz" }], ["tome", 1200, 1295, 2, { cima: 1, cara: "feliz" }]]));
  }, { tr: "luz" }),
  Q16(6, 28, "e volto para o Pai.”", (t, d) => {
    const u = ease(t / d);
    return ceuAberto(t, "ouro", 150, 0.7) + nuvens(t, lerp(700, 860, u), 7, "#fff0d0") + cam([540, 740, 1], vivo(540, lerp(1080, 840, u), lerp(1.9, 1.35, u), t, { pose: "ceu14", cara: "riso", cima: 0.9 })) + clarao(540, 150, 700, u) + nuvens(t + 5, lerp(1080, 1180, u), 10, "#fff");
  }, { tr: "sobe", som: [[0.1, "vento"], [0.5, "coro"]], pausa: 1 }),
];
function figueira16(t) { return arvore(t, 2, "#7aa85a", "#5f8f48"); }
