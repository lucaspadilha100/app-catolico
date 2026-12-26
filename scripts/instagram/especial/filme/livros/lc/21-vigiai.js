// inclui: 21-pecas.js
const pedraCoracao = (s, t) => g(0, 0, s, `<path d="M0 44 C-82 -12 -54 -78 0 -38 C54 -78 82 -12 0 44Z" fill="#9a7f8a"/><path d="M-36 -30 q10 -16 24 -8" stroke="#fff" stroke-opacity=".5" stroke-width="7" stroke-linecap="round" fill="none"/>`, S(t * 2) * 3);
const contas = (t) => vezes(5, (i) => g([-250, -120, 20, 150, 270][i], -330 - (i % 2) * 90 + S(t * 2 + i) * 12, 0.62, `<rect x="-62" y="-46" width="124" height="92" rx="10" fill="#f3e2b4"/>${vezes(3, (j) => `<path d="M-42 ${-22 + j * 22} h${84 - j * 18}" stroke="#a5855a" stroke-width="8" stroke-linecap="round"/>`)}`, -14 + i * 7));
const planos = [
  L21(1, 34, "Tomai cuidado convosco,", (t, d) => ensina21([540, 790, lerp(1.04, 1.12, t / d)], t, "ouro", { pose: [[0, "maos"], [0.7, "peito"]], cara: "serio" }), { tr: "funde", musica: "sereno" }),
  L21(1, 34, "para que os vossos corações não fiquem pesados", (t, d) => {
    const u = ease(t / 1.2), c = [540, 800, lerp(1.06, 1.14, t / d)], y = lerp(850, 985, u);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 900, 480, 0.6) + P("homem", 540, 1245, 2.6, t, { pose: "carrega", cara: "triste", olhar: 0, cima: -0.7, inclina: 8 * u, tomba: 2 + 3 * u }) + g(545, y + 20, 2.1, pedraCoracao(1, t)));
  }, { som: [[0.9, "batida"]] }),
  L21(1, 34, "com os excessos da comida e da bebida", (t, d) => {
    const c = [540, 800, lerp(1.1, 1.02, t / d)];
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 880, 560, 0.6) + P("homem2", 560, 1190, 2.5, t * 0.5, { pose: "maos", cara: "dorme", tomba: 6, inclina: 8 }) + g(540, 1110, 1.25, mesa(420)) + g(230, 1080, 1.25, cestao(vezes(5, (i) => g(-60 + i * 30, -168, 0.7, pedaco(1, i * 30))), 0.8)) + [[420, 0.95], [890, 1.05], [780, 0.85]].map(([x, s]) => g(x, 1084, s, `<path d="M-34 0 L-22 -20 V-64 Q-54 -88 -50 -140 H50 Q54 -88 22 -64 V-20 L34 0Z" fill="#b5764a"/><ellipse cy="-140" rx="50" ry="11" fill="#6b2f4a"/>`)).join("") + vezes(8, (i) => `<circle cx="${n1(500 + (i % 4) * 36)}" cy="${1070 - Math.floor(i / 4) * 30}" r="19" fill="${i % 2 ? "#7a4a7e" : "#8f5a94"}"/>`)) + roncos(700, 640, t, 3);
  }),
  L21(1, 34, "e com as preocupações desta vida,", (t, d) => {
    const c = [540, 800, lerp(1.04, 1.12, t / d)];
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 960, 480, 0.75) + g(540, 1000, 1, contas(t)) + P("mulher2", 540, 1200, 2.5, t, { pose: "queixo", cara: "triste", olhar: S(t * 2) * 0.6, cima: 0.2 }) + g(540, 1130, 1.2, mesa(380)) + g(300, 1092, 1, vezes(7, (i) => moeda((i % 4) * 34, -8 - (i > 3 ? 20 : 0), 0.9))) + g(800, 1090, 1.5, lamparina(t)));
  }),
  L21(1, 34, "e para que aquele dia não vos apanhe de surpresa.", POR("para que não aconteça que, vindo de repente,"), { tr: "funde", som: [[0.2, "passos"], [1, "passos"]] }),
  L21(2, 35, "Pois, como um laço, ele prenderá", (t, d) => {
    const u = cl((t - 0.7) / 1.1), v = ease(u), c = [540, 800, lerp(1.1, 1.02, t / d)], r = lerp(190, 60, ease((t - 0.8) / 0.6));
    return campo(c, t, "tarde") + cam(c, `<ellipse cx="540" cy="1090" rx="${n1(r)}" ry="${n1(r * 0.3)}" fill="none" stroke="#8a5a2e" stroke-width="15"/><path d="M${n1(540 + r)} 1090 Q820 1140 1010 1030 L1180 900" stroke="#8a5a2e" stroke-width="15" fill="none"/>${vezes(6, (i) => `<circle cx="${480 + i * 24}" cy="${1096 + (i % 2) * 10}" r="6" fill="#e6c07a"/>`)}` + (u <= 0 ? g(540, 1092, 1.6, pombinha(t, 0, { bica: 1 })) : g(lerp(540, 300, v), lerp(1000, 520, v), 1.25, ave(t * 1.4, "#fff", 0))));
  }, { tr: "funde", som: [[0.7, "vento"]] }),
  L21(2, 35, "todos os que habitam sobre a face de toda a terra.", (t, d) => {
    const c = [540, lerp(800, 760, t / d), lerp(1.1, 1, t / d)];
    return terra(c, t, "madrugada", t / d) + cam(c, clarao(540, 1100, 520, 0.6) + [3, 6, 2, 1, 4, 0].map((k, i) => nacao(k, [30, 235, 440, 640, 850, 1060][i], 1240 + (i % 2) * 26, 1.85, t, { dir: i < 3 ? 1 : -1, pose: "maos", cara: "feliz", olhar: 0.3, cima: 0.3 })).join(""));
  }),
  L21(3, 36, "Vigiai, pois, orando em todo tempo,", POR("Ficai atentos, vigiai e orai,"), { tr: "luz", som: [] }),
  L21(3, 36, "para que vos torneis dignos de escapar", (t, d) => {
    const c = [540, 800, lerp(1.04, 1.14, t / d)];
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 980, 660, 0.95) + gente21(t, [["idoso", 90, 1225, 2, { pose: "ora" }], ["mulher", 300, 1250, 2.1, { pose: "ora" }], ["homem", 790, 1250, 2.1, { dir: -1, pose: "ora" }], ["idosa", 1000, 1225, 2, { dir: -1, pose: "ora" }], ["menina2", 545, 1290, 2, { pose: "ora" }]].map(([n, x, y, s, o]) => [n, x, y, s, { cara: "reza", cima: 0.4, ...o }])) + g(540, 1140, 0.1, pedra()) + g(545, 760, 1.5, lamparina(t)));
  }),
  L21(3, 36, "de todos esses males que hão de acontecer,", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.1, t / d)];
    return nuvemEscura(c, t) + cam(c, encosta("#4c4a66") + clarao(540, 860, 640, 1) + raios(540, 820, 620, t, 22, 0.3) + P("menino", 330, 1280, 2, t, { pose: "abraco", cara: "feliz", olhar: 0.7, cima: 0.6 }) + P("mulher", 150, 1230, 2.05, t, { pose: "peito", cara: "feliz", olhar: 0.7, cima: 0.4 }) + P("jesus", 540, 1225, 2.6, t, { pose: "abraco", cara: "feliz", olhar: S(t * 1.3) * 0.5, cima: -0.3 }) + P("menina", 750, 1280, 2, t, { dir: -1, pose: "abraco", cara: "feliz", olhar: 0.7, cima: 0.6 }) + P("idoso", 940, 1230, 2.05, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7, cima: 0.4 })) + chuva(t, 26, 0.3) + rajada(t, 5);
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L21(3, 36, "e de vos apresentar com confiança", (t, d) => {
    const u = t / d, c = [540, 790, 1.04];
    return campo(c, t, "ouro", { atras: clarao(900, 560, 1000, 1) + raios(900, 560, 1500, t, 32, 0.65) }) + cam(c, gente21(t, [["idosa", 0, 1210, 2, {}], ["homem2", 1, 1240, 2.1, {}], ["mulher", 2, 1215, 2.05, {}], ["menino", 3, 1275, 2.05, {}], ["homem", 4, 1230, 2.1, {}]].map(([n, i, y, s]) => [n, -20 + i * 200 + u * 130, y, s, { anda: "anda", pose: ["peito", "maos", "peito", "acena", "maos"][i], cara: "riso", olhar: 0.7, cima: 0.6, inclina: -5 }])));
  }, { tr: "luz", musica: "gloria", som: [[0.3, "passos"]] }),
  L21(3, 36, "diante do Filho do Homem.”", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.1, t / d)];
    return cam(c, ceu("ouro"), 0.08) + raios(540, 640, 1500, t, 36, 0.7) + clarao(540, 700, 1000, 1) + cam(c, naGloria(540, 1060, 2.1, t, { pose: "abre" }) + gente21(t, [["homem", 90, 1280, 1.95, { pose: "ergue" }], ["idosa", 290, 1310, 1.9, { pose: "peito" }], ["menino", 790, 1320, 1.9, { dir: -1, pose: "alegria" }], ["mulher", 990, 1280, 1.95, { dir: -1, pose: "ora" }]].map(([n, x, y, s, o]) => [n, x, y, s, { cara: "riso", olhar: 0.5, cima: 0.8, ...o }])));
  }, { som: [[0.2, "coro"]] }),
  L21(4, 37, "Durante o dia, Jesus ensinava no templo;", (t, d) => ensina21(chaves(t, [[0, 380, 780, 1.12], [d, 600, 790, 1.02]]), t, "dia", { cara: "riso", pose: [[0, "maos"], [1, "peito"]] }, { cara: "riso" }), { tr: "funde", som: [[0.3, "passaros"]] }),
  L21(4, 37, "à noite, saía para ficar", (t, d) => {
    const x = lerp(420, 600, t / d), c = [x + 20, 790, 1.04];
    return porta(c, t, "noite", { luz: 1, luzPorta: 0.8 }) + cam(c, clarao(x, 960, 520, 0.8) + ap("andre", x - 430, 1215, 1.95, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + ap("joao", x - 230, 1240, 2, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + P("jesus", x, 1225, 2.4, t, { anda: "anda", pose: "maos", cara: "feliz", olhar: 0.6 }) + ap("pedro", x + 260, 1240, 2.05, t, { anda: "anda", pose: "lampada", cara: "feliz", olhar: 0.6, mao: g(0, 6, 0.9, lanterna(t, 1)) }));
  }, { tr: "funde", som: [[0.2, "passos"], [1, "passos"]] }),
  L21(4, 37, "no monte chamado das Oliveiras.", (t, d) => {
    const c = chaves(t, [[0, 640, 760, 1.02], [d, 480, 790, 1.12]]);
    return morro(c, t, "noite", { luz: 1, x: 800, s: 1.1, atras: clarao(250, 380, 380, 0.8) + `<circle cx="250" cy="380" r="76" fill="#fdf3cf"/>` }) + cam(c, clarao(430, 900, 560, 0.9) + P("jesus", 430, 1235, 2.35, t, { ajoelha: 1, pose: "ora", cara: "reza", cima: 0.6 }) + ap("tiago", 760, 1290, 1.9, t * 0.4, { dir: -1, ajoelha: 1, pose: "abraco", cara: "dorme", tomba: 6, inclina: 8 }) + ap("andre", 960, 1270, 1.9, t * 0.4, { dir: -1, ajoelha: 1, pose: "abraco", cara: "dorme", tomba: 6, inclina: 8 }) + g(130, 1280, 1.4, ovelha(t * 0.3)));
  }, { som: [[0.3, "vento"]] }),
  L21(5, 38, "E todo o povo ia até ele de madrugada", (t, d) => {
    const u = t / d, c = [540, 790, lerp(1.04, 1.1, u)];
    return porta(c, t, "madrugada", { luzPorta: 0.9 }) + cam(c, clarao(540, 960, 420, 0.8) + [["idosa", -150, 1290, 1], ["homem", 60, 1245, 1], ["menina", 260, 1280, 1], ["mulher2", 850, 1255, -1], ["menino2", 1030, 1290, -1], ["idoso", 1220, 1240, -1]].map(([n, x, y, l], i) => P(n, x + l * u * 130, y - u * 40, lerp(2.05, 1.8, u), t, { dir: l, anda: "anda", pose: i % 3 === 0 ? "lampada" : "maos", cara: "riso", olhar: 0.7, k: i * 1.9, mao: i % 3 === 0 ? g(0, 6, 0.8, lanterna(t, 1)) : "" })).join(""));
  }, { tr: "luz", som: [[0.2, "passos"], [0.9, "passos"]] }),
  L21(5, 38, "para ouvi-lo no templo.", (t, d) => {
    const c = [540, lerp(760, 800, t / d), lerp(1.14, 1.02, t / d)];
    return atrio(c, t, "madrugada", { meio: "" }) + raios(540, 560, 1200, t, 28, 0.35) + cam(c, clarao(540, 840, 680, 0.95) + ouvintes(t, { cara: "riso" }) + P("jesus", 540, 1215, 2.4, t, { pose: [[0, "maos"], [0.9, "bencao"]], fala: 1, cara: "riso", olhar: [[0, 0.5], [1.4, -0.4]] }) + P("menina2", 330, 1300, 1.95, t, { pose: "maos", cara: "riso", olhar: 0.7, cima: 0.6 }) + P("menino", 750, 1300, 1.95, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7, cima: 0.6 }));
  }, { som: [[0.4, "passaros"]] }),
];
