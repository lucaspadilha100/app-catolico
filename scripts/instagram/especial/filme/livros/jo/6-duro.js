// inclui: 6-pecas.js
const margem = (c, t, n = "tarde", o = {}) => relva(c, t, n, o);
// quem vai embora, de costas para Jesus, cada vez mais longe
const indo = (t, l, v = 60) => l.map(([n, x, y, s, e], i) => quem(n, x + e * t * v, y, s, t, { dir: e, anda: "anda", cara: "triste", olhar: 0.4, cima: -0.4, k: i * 2 })).join("");
const MESA6 = `<rect x="180" y="1100" width="720" height="40" rx="10" fill="#a56d3f"/><path d="M240 1140 V1330 M840 1140 V1330" stroke="#7d4f2a" stroke-width="34"/>`;

const planos = [
  V6("a", 60, "Muitos dos seus discípulos, ouvindo isso, disseram:", (t, d) => {
    const c = chaves(t, [[0, 420, 800, 1.1], [d, 660, 800, 1.1]]), b = (i) => (Math.floor(t * 3.4 + i) % 2 ? 1 : 0);
    return vila(c, t, "tarde") + cam(c, elenco(t, [["homem", -300, 1235, 2.05, { pose: "cochicha", cara: "surpresa", fala: b(1), olhar: 0.7 }], ["mulher2", -100, 1235, 2.05, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7 }], ["dan", 170, 1240, 2.25, { pose: "coca", cara: "triste", olhar: 0.7 }], ["mestre", 420, 1240, 2.2, { dir: -1, pose: "queixo", cara: "surpresa", fala: b(0), olhar: 0.7 }], ["noe", 690, 1240, 2.25, { pose: "maos", cara: "surpresa", fala: b(1), olhar: 0.5 }], ["moco", 930, 1240, 2.2, { dir: -1, pose: "cruzados", cara: "triste", olhar: 0.7 }], ["mara", 1180, 1235, 2.05, { pose: "queixo", cara: "surpresa", olhar: 0.7 }], ["homem2", 1390, 1235, 2, { dir: -1, pose: "cruzados", cara: "triste", olhar: 0.7 }]]));
  }, { tr: "luz", som: [[0.4, "sombra"]] }),
  V6("b", 60, "“Duro é este discurso!", (t, d) => vila([540, 740, 1.4], t, "tarde") + elenco(t, [["dan", -200, 1430, 2.7, { pose: "queixo", cara: "triste", olhar: 0.7 }], ["mara", 1290, 1430, 2.7, { dir: -1, pose: "maos", cara: "triste", olhar: 0.6 }], ["moco", 540, 1500, 3.4, { pose: [[0, "maos"], [0.4, "nega"]], cara: "triste", fala: 1, olhar: [[0, 0.5], [0.7, -0.5]] }]])),
  V6("b", 60, "Quem o pode ouvir?”", (t, d) => {
    const c = zum(t, d, 1.06, 1.14);
    return vila(c, t, "tarde") + cam(c, alas(t, ["homem", "mulher2", "mestre", "homem2"], 1235, 2.05, { cara: "triste" }) + elenco(t, [["dan", 200, 1240, 2.35, { pose: "cobre", cara: "triste", olhar: 0.6 }], ["noe", 540, 1250, 2.45, { pose: "coca", cara: "surpresa", fala: 1, olhar: S(t * 4) * 0.7 }], ["eli", 880, 1240, 2.3, { dir: -1, pose: "nega", cara: "triste", olhar: 0.6 }]]));
  }),
  V6("a", 61, "Mas Jesus, sabendo por si mesmo", (t, d) => fala(t, d, (c) => vila(c, t, "tarde"), { luz: 0.7, j: { fala: 0, pose: "peito", cara: "triste", olhar: [[0, 0.5], [0.9, 0]], cima: [[0, 0], [0.9, -0.3]] } }), { tr: "funde" }),
  V6("a", 61, "que os seus discípulos murmuravam por isso,", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), b = (i) => (Math.floor(t * 3.4 + i) % 2 ? 1 : 0);
    return vila(c, t, "tarde") + cam(c, clarao(860, 860, 400, 0.6) + J(880, 1230, 2.3, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7 }) + elenco(t, [["noe", 120, 1240, 2.2, { pose: "cochicha", cara: "surpresa", fala: b(0), olhar: 0.7 }], ["dan", 370, 1240, 2.2, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7 }], ["moco", -150, 1235, 2.1, { pose: "cochicha", cara: "triste", fala: b(1), olhar: 0.7 }], ["homem2", -360, 1235, 2.05, { pose: "cruzados", cara: "triste", olhar: 0.7 }]]) + ap("joao", 1170, 1230, 2.05, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.7 }) + ap("pedro", 1390, 1230, 2.05, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }));
  }),
  V6("a", 61, "disse-lhes:", (t, d) => {
    const c = zum(t, d, 1.08, 1.18);
    return vila(c, t, "tarde") + cam(c, clarao(620, 840, 460, 0.6) + quem("dan", 90, 1240, 2.2, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }) + quem("noe", 330, 1240, 2.25, t, { pose: "peito", cara: "surpresa", olhar: 0.7 }) + J(700, 1240, 2.5, t, { dir: -1, pose: [[0, "peito"], [0.3, "oferece"]], cara: "feliz", fala: [[0, 0], [0.3, 1]], olhar: 0.7 }) + ap("joao", 1010, 1235, 2.15, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }) + alas(t, ["homem2", "moco", "", ""], 1235, 2, { cara: "triste" }) + ap("pedro", 1270, 1235, 2.05, t, { dir: -1, pose: "maos", olhar: 0.7 }));
  }),
  V6("b", 61, "“Isto vos escandaliza?", (t, d) => fala(t, d, (c) => vila(c, t, "tarde"), { j: { pose: [[0, "peito"], [0.4, "acolhe"]], cara: "triste", olhar: [[0, -0.5], [0.8, 0.5]] } })),
  V6("b", 62, "Que será, então, se virdes o Filho do Homem", (t, d) => {
    const c = [540, 780, 1.03], l = [["pedro", 230, 1], ["joao", 430, 1], ["tiago", 660, -1], ["andre", 860, -1], ["filipe", 20, 1], ["tome", -190, 1], ["mateus", 1070, -1], ["bartolomeu", 1290, -1]];
    return relva(c, t, "ouro") + clarao(540, 200, 1000, 0.9) + feixe(540, -200, 540, 1200, 90, 300, 0.5) + cam(c, l.map(([n, x, e], i) => ap(n, x, 1240 + (i % 2) * 14, 2.15, t, { dir: e, pose: i % 3 === 0 ? "aponta" : i % 3 === 1 ? "cobre" : "peito", cara: "surpresa", cima: 1, olhar: 0.3 })).join("") + P("maria", 545, 1275, 2, t, { pose: "ora", cara: "feliz", cima: 1 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V6("b", 62, "subir para onde estava antes?", (t, d) => {
    const u = ease(t / d), y = lerp(1120, 860, u), c = [540, 780, 1.02];
    return ouroVivo(c, t, 540, 300, 1100) + feixe(540, -200, 540, 1300, 120, 380, 0.55) + cam(c, povo(t, 1190, 1250, 2, 1, 1.15, { ...LADOS, olhar: 0, bracos: 1 })) + clarao(540, y - 240, 620, 1) + J(540, y, 2.1, t, { ...alva({ tunica: "#ffffff" }), voa: 1, pose: "acolhe", cara: "riso", olhar: 0, cima: [[0, 0], [1.2, 0.7]] }) + g(540, y + 30, 1.1, nuvem(0, 0, 1.6)) + g(420, y + 60, 0.9, nuvem(0, 0, 1.5));
  }, { tr: "funde", som: [[0.3, "coro"], [0.9, "vento"]] }),
  V6("b", 63, "O espírito é que dá a vida;", (t, d) => {
    const u = ease(t / 1.1), x = lerp(900, 560, u), y = lerp(260, 560, u), a = ease((t - 0.8) / 0.4);
    return casaDentro([540, 790, 1.12], t, { noite: 1 }) + multiplica("#4a4a7a", 0.4 * (1 - a)) + clarao(x, y, 520, 1) + raios(x, y, 700, t, 24, 0.45) + rajada(t, 5) + clarao(600, 960, 560 * a, 0.9) + MESA6 + g(540, 1096, 3, lamparina(t, a)) + g(x, y, 2.2, ave(t, "#ffffff"));
  }, { tr: "funde", som: [[0.2, "vento"], [0.9, "coro"]] }),
  V6("b", 63, "a carne de nada serve.", (t, d) => casaDentro([540, 790, lerp(1.12, 1.2, t / d)], t, { noite: 1 }) + multiplica("#3a3a6a", 0.55) + MESA6 + g(540, 1096, 3, lamparina(t, 0)) + vezes(4, (i) => { const v = (t * 0.45 + i / 4) % 1; return `<path d="M${n1(608 + S(v * 7 + i) * 18)} ${n1(1000 - v * 330)} q-26 -32 0 -62 q26 -30 0 -62" stroke="#cfd3e6" stroke-width="10" fill="none" stroke-linecap="round" opacity="${n1((1 - v) * 5) / 10}"/>`; }), { tr: "funde", som: [[0.2, "sombra"]] }),
  V6("b", 63, "As palavras que eu vos disse", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return vila(c, t, "tarde") + clarao(700, 840, 560, 0.75) + vezes(9, (i) => { const v = (t * 0.6 + i / 9) % 1, a = -0.55 + (i % 5) * 0.27; return `<circle cx="${n1(600 - C(a) * 560 * v)}" cy="${n1(900 + S(a) * 300 * v)}" r="${n1(9 + 6 * S(v * PI))}" fill="#fff3c4" opacity="${n1(10 * S(v * PI)) / 10}"/>`; }) + cam(c, J(740, 1240, 2.5, t, { dir: -1, pose: "oferece", cara: "feliz", fala: 1, olhar: 0.7 }) + ap("joao", 280, 1245, 2.3, t, { pose: "peito", cara: "feliz", olhar: 0.7 }) + ap("andre", 40, 1235, 2.15, t, { pose: "ouvido", cara: "surpresa", olhar: 0.7 }) + ap("tiago", -190, 1235, 2.05, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + ap("pedro", 1060, 1235, 2.15, t, { dir: -1, pose: "maos", olhar: 0.7 }) + ap("filipe", 1300, 1235, 2.05, t, { dir: -1, pose: "peito", olhar: 0.7 }));
  }, { tr: "funde" }),
  V6("b", 63, "são espírito e vida.", (t, d) => {
    const c = [540, 790, lerp(1, 1.08, t / d)], u = sai(t / 1.3);
    return campo(c, t, "ouro") + clarao(540, 420, 700, 0.95) + raios(540, 420, 900, t, 24, 0.4) + cam(c, vezes(34, (i) => { const q = pop(t, 0.1 + sem(i) * 0.9, 0.4); return g(-560 + (i % 17) * 134 + sem(i) * 40, 1190 + Math.floor(i / 17) * 80, 1.5 * q, flor(t, i, ["#ff8fa6", "#fff1a0", "#b9a2ff", "#ffffff", "#ffb06a"][i % 5])); }) + P("menina", 360, 1262, 2.4, t, { pose: "alegria", cara: "riso", cima: 0.7 }) + P("idoso", 760, 1240, 2.15, t, { dir: -1, pose: "ora", cara: "riso", cima: 0.7 }) + g(130, 1245, 1.4, ovelha(t)) + P("mulher2", 1130, 1235, 2, t, { dir: -1, pose: "eleva", cara: "riso", cima: 0.7 }) + P("homem", -190, 1235, 2.05, t, { pose: "peito", cara: "riso", cima: 0.7 })) + g(540, lerp(300, 460, u) + S(t * 2) * 12, 1.9, ave(t, "#ffffff"));
  }, { tr: "luz", som: [[0.2, "coro"], [0.8, "passaros"]] }),
  V6("b", 64, "Mas há alguns de vós que não creem.”", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return vila(c, t, "tarde") + multiplica("#8a7a9a", 0.25) + cam(c, clarao(560, 840, 440, 0.6) + J(560, 1240, 2.5, t, { pose: "peito", cara: "triste", fala: 1, olhar: [[0, -0.6], [1.1, 0.6]] }) + quem("moco", 140, 1240, 2.2, t, { dir: -1, pose: "cruzados", cara: "triste", olhar: 0.3, cima: -0.5 }) + quem("noe", 980, 1240, 2.2, t, { pose: "cruzados", cara: "triste", olhar: 0.3, cima: -0.5 }) + alas(t, ["mestre", "dan", "mara", "homem2"], 1235, 2.05, (i) => ({ cara: i % 2 ? "triste" : "surpresa", pose: i % 2 ? "queixo" : "peito" })));
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  V6("a", 64, "Pois Jesus sabia desde o princípio", (t, d) => fala(t, d, (c) => vila(c, t, "noite"), { luz: 0.75, j: { fala: 0, pose: "peito", cara: "triste", olhar: [[0, 0], [1, 0.6]], cima: -0.2 } }), { tr: "funde" }),
  V6("a", 64, "quem eram os que não acreditavam", (t, d) => {
    const c = chaves(t, [[0, 440, 800, 1.1], [d, 640, 800, 1.1]]);
    return vila(c, t, "noite", { luz: 0.6 }) + cam(c, elenco(t, [["mestre", -200, 1235, 2.1, { dir: -1, pose: "maos", cara: "triste", olhar: 0.4, cima: -0.5 }], ["moco", 120, 1240, 2.25, { pose: "cruzados", cara: "triste", olhar: 0.4, cima: -0.5 }], ["homem2", 400, 1240, 2.2, { dir: -1, pose: "queixo", cara: "triste", olhar: 0.4 }], ["noe", 700, 1240, 2.25, { pose: "nega", cara: "triste", olhar: 0.4 }], ["dan", 980, 1240, 2.2, { dir: -1, pose: "cruzados", cara: "triste", olhar: 0.4, cima: -0.5 }], ["homem", 1280, 1235, 2.1, { pose: "maos", cara: "triste", olhar: 0.4 }]]) + multiplica("#3a4478", 0.25));
  }),
  V6("a", 64, "e quem o havia de entregar.", (t, d) => {
    const c = zum(t, d, 1.03, 1.12), u = ease((t - 0.3) / 1);
    return vila(c, t, "noite", { luz: 0.6 }) + cam(c, clarao(230, 900, 420, 0.6) + ap("joao", 120, 1235, 2.1, t, { pose: "peito", cara: "feliz", olhar: 0.5 }) + ap("pedro", 350, 1235, 2.15, t, { pose: "maos", cara: "feliz", olhar: -0.5 }) + ap("tiago", -110, 1235, 2.05, t, { pose: "maos", olhar: 0.6 }) + ap("filipe", -330, 1230, 2, t, { pose: "peito", olhar: 0.6 }) + `<ellipse cx="800" cy="1240" rx="300" ry="40" fill="#0e1330" opacity="${n1(u * 6) / 10}"/>` + ap("judas", 800, 1240, 2.25, t, { dir: 1, pose: "maos", cara: "triste", olhar: 0.3, cima: -0.5 }) + `<path d="M620 1260 V640 Q800 560 980 640 V1260Z" fill="#0e1330" opacity="${n1(u * 3) / 10}"/>`);
  }, { tr: "funde", som: [[0.4, "sombra"]] }),
  V6("a", 65, "E dizia:", (t, d) => {
    const c = zum(t, d, 1.04, 1.14);
    return vila(c, t, "noite", { luz: 0.8 }) + cam(c, clarao(540, 840, 520, 0.7) + ap("joao", 210, 1240, 2.2, t, { pose: "peito", olhar: 0.7 }) + ap("andre", 890, 1240, 2.2, t, { dir: -1, pose: "maos", olhar: 0.7 }) + J(550, 1240, 2.5, t, { pose: [[0, "peito"], [0.3, "oferece"]], cara: "feliz", fala: 1, olhar: [[0, -0.6], [0.6, 0.5]] }) + alas(t, ["tiago", "filipe", "tome", "mateus"], 1230, 2));
  }, { tr: "funde" }),
  V6("b", 65, "“Por isso eu vos disse", (t, d) => fala(t, d, (c) => vila(c, t, "noite", { luz: 0.8 }), { luz: 0.7, j: { pose: "prega", cara: "feliz", olhar: [[0, -0.4], [0.7, 0.3]] } })),
  V6("b", 65, "que ninguém pode vir a mim,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return margem(c, t, "noite") + `<circle cx="780" cy="400" r="70" fill="#fdf3cf"/>` + clarao(780, 400, 380, 0.4) + cam(c, clarao(860, 860, 420, 0.8) + J(860, 1230, 2.3, t, { dir: -1, pose: "acolhe", cara: "feliz", olhar: 0.7 }) + quem("dan", 280, 1240, 2.25, t, { pose: "maos", cara: "triste", olhar: 0.7, cima: -0.2 }) + quem("rute", 40, 1240, 2.1, t, { pose: "ora", cara: "triste", olhar: 0.7 }) + quem("eli", -190, 1235, 2.05, t, { pose: "maos", cara: "triste", olhar: 0.7 }) + ap("joao", 1130, 1230, 2, t, { dir: -1, pose: "maos", olhar: 0.7 }) + ap("pedro", 1360, 1230, 2, t, { dir: -1, pose: "maos", olhar: 0.7 }));
  }, { tr: "funde" }),
  V6("b", 65, "se isso não lhe for concedido por meu Pai.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.2) / 0.7), x = lerp(280, 520, ease((t - 0.8) / 1.2));
    return margem(c, t, "noite") + clarao(x, 40, 900, 0.9 * u) + feixe(x, -200, x, 1260, 70, 230, 0.8 * u) + cam(c, clarao(860, 860, 460, 0.8) + J(860, 1230, 2.3, t, { dir: -1, pose: [[0, "acolhe"], [1.6, "oferece"]], cara: "riso", olhar: 0.7 }) + quem("dan", x, 1240, 2.25, t, { anda: t > 0.8 && t < 2 ? "anda" : 0, pose: t < 0.8 ? "peito" : t > 2 ? "ora" : undefined, cara: [[0, "triste"], [0.7, "surpresa"], [1.2, "riso"]], olhar: 0.7, cima: [[0, 0], [0.5, 1], [1.3, 0.2]] }) + quem("rute", 40, 1240, 2.1, t, { pose: "ora", cara: [[0, "triste"], [0.9, "feliz"]], olhar: 0.7, cima: 0.8 }) + quem("eli", -190, 1235, 2.05, t, { pose: "ora", cara: "feliz", cima: 0.8 }) + ap("joao", 1130, 1230, 2, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + ap("pedro", 1360, 1230, 2, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }));
  }, { som: [[0.3, "coro"]] }),
  V6("a", 66, "Desde então, muitos dos seus discípulos voltaram atrás", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return margem(c, t, "madrugada") + multiplica("#8a86b0", 0.2) + cam(c, clarao(180, 860, 380, 0.6) + J(180, 1230, 2.2, t, { pose: [[0, "oferece"], [1.2, "maos"]], cara: "triste", olhar: 0.7 }) + ap("joao", -90, 1230, 2, t, { pose: "peito", cara: "triste", olhar: 0.7 }) + ap("andre", -310, 1230, 1.95, t, { pose: "maos", cara: "triste", olhar: 0.7 }) + indo(t, [["mestre", 1200, 1225, 1.95, 1], ["homem2", 980, 1235, 2.05, 1], ["noe", 720, 1245, 2.15, 1], ["mara", 480, 1240, 2.1, 1]], 46));
  }, { tr: "luz", som: [[0.3, "passos"], [1.2, "passos"], [2, "vento"]] }),
  V6("a", 66, "e já não andavam com ele.", (t, d) => {
    const c = [540, 790, lerp(1.08, 1, t / d)], u = t / d;
    return margem(c, t, "madrugada", { semArvore: 1 }) + multiplica("#8a86b0", 0.2) + cam(c, `<path d="M300 1500 Q420 1200 760 1090 T1120 1000 L1180 1004 Q960 1100 800 1160 Q600 1260 560 1500Z" fill="#e0cba0"/>` + [["moco", 770, 0.95], ["noe", 900, 0.8], ["homem2", 1010, 0.68], ["mara", 700, 1.08], ["mestre", 1090, 0.6]].map(([n, x, s], i) => quem(n, x + u * 50, lerp(1130, 1030, (x - 700) / 400) - u * 12, s, t, { anda: "anda", cara: "triste", olhar: 0.6, k: i })).join("") + clarao(300, 860, 420, 0.7) + J(300, 1240, 2.4, t, { pose: "maos", cara: "triste", olhar: 0.8 }) + ap("pedro", 40, 1240, 2.1, t, { pose: "queixo", cara: "triste", olhar: 0.8 }) + ap("filipe", -190, 1235, 2, t, { pose: "maos", cara: "triste", olhar: 0.8 }));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  V6("a", 67, "Então Jesus disse aos Doze:", (t, d) => {
    const c = zum(t, d, 1, 1.06);
    return margem(c, t, "ouro") + cam(c, clarao(540, 840, 560, 0.7) + NOMES.map((n, i) => { const x = i < 6 ? -330 + i * 150 : 670 + (i - 6) * 150; return ap(n, x, 1215 + (i % 2) * 40, 1.85, t, { dir: i < 6 ? 1 : -1, pose: ["maos", "peito", "queixo"][i % 3], cara: n === "judas" ? "triste" : i % 2 ? "triste" : "surpresa", olhar: 0.7 }); }).join("") + J(540, 1235, 2.3, t, { pose: [[0, "maos"], [0.8, "acolhe"]], cara: "feliz", fala: [[0, 0], [0.8, 1]], olhar: [[0, -0.6], [1.1, 0.6]] }));
  }, { tr: "funde" }),
  V6("b", 67, "“Também vós quereis retirar-vos?”", (t, d) => fala(t, d, (c) => margem(c, t, "ouro"), { luz: 0.7, j: { pose: [[0, "peito"], [0.6, "oferece"]], cara: "triste", olhar: [[0, -0.5], [1, 0.4]] } })),
  V6("a", 68, "Simão Pedro lhe respondeu:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), u = sai(t / 0.7);
    return margem(c, t, "ouro") + cam(c, clarao(820, 840, 460, 0.65) + ap("andre", 30, 1230, 2, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }) + ap("tiago", -180, 1230, 1.95, t, { pose: "peito", olhar: 0.7 }) + ap("filipe", -370, 1230, 1.95, t, { pose: "maos", olhar: 0.7 }) + J(820, 1235, 2.4, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + ap("joao", 1100, 1230, 2, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7 }) + ap("tome", 1310, 1230, 1.95, t, { dir: -1, pose: "maos", olhar: 0.7 }) + ap("pedro", lerp(160, 440, u), 1240, 2.4, t, { anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "peito", cara: "feliz", fala: [[0, 0], [0.9, 1]], olhar: 0.7 }));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  V6("b", 68, "“Senhor, para quem iremos nós?", (t, d) => margem([540, 740, 1.5], t, "ouro") + clarao(980, 700, 700, 0.7) + ap("andre", -200, 1430, 2.7, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + ap("joao", 1290, 1430, 2.7, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.6 }) + ap("pedro", 540, 1500, lerp(3.3, 3.5, t / d), t, { pose: [[0, "peito"], [0.6, "abre"]], cara: "surpresa", fala: 1, olhar: 0.7, cima: 0.2, lagrima: 1 })),
  V6("b", 68, "Tu tens palavras da vida eterna.", (t, d) => {
    const c = zum(t, d, 1.03, 1.12);
    return margem(c, t, "ouro") + clarao(760, 800, 820, 0.95) + raios(760, 780, 960, t, 24, 0.35) + cam(c, J(780, 1235, 2.5, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7 }) + ap("pedro", 420, 1245, 2.35, t, { ajoelha: [[0.2, 0], [0.8, 1]], pose: "ora", cara: "feliz", fala: 1, olhar: 0.7, cima: [[0, 0.2], [0.8, 0.7]] }) + ap("joao", 150, 1240, 2.1, t, { ajoelha: 1, pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.4 }) + alas(t, ["filipe", "andre", "tome", "mateus"], 1230, 2, { pose: "ora", cara: "feliz" }));
  }, { tr: "luz", som: [[0.3, "coro"]], musica: "gloria" }),
  V6("b", 69, "E nós cremos e conhecemos", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), l = [["tome", -330], ["filipe", -140], ["andre", 60], ["tiago", 280], ["pedro", 520], ["joao", 750], ["mateus", 960], ["bartolomeu", 1160], ["tadeu", 1370]];
    return margem(c, t, "ouro") + clarao(540, 760, 900, 0.5) + cam(c, l.map(([n, x], i) => ap(n, x, 1240 + (i % 2) * 22, n === "pedro" ? 2.4 : 2.05, t, { pose: [[0, "maos"], [0.2 + i * 0.07, "peito"]], cara: "riso", fala: n === "pedro" ? 1 : 0, olhar: 0.3, cima: 0.3 })).join(""));
  }, { tr: "funde" }),
  V6("b", 69, "que tu és o Cristo,", (t, d) => {
    const u = ease(t / 0.8);
    return cam([540, 780, 1.02], ceu("ouro"), 0.08) + clarao(540, 700, 1200, 1) + raios(540, 700, 1500, t, 34, 0.6 * u) + J(540, 1500, lerp(3.2, 3.5, t / d), t, { pose: [[0, "peito"], [0.5, "acolhe"]], cara: "feliz", olhar: 0 }) + faiscas(540, 800, t, 0.3, 20, 620);
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  V6("b", 69, "Filho de Deus.”", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.12, t / d)];
    return margem(c, t, "ouro") + ceuDoPai(t, 1) + cam(c, clarao(540, 860, 520, 0.8) + J(540, 1200, 2.3, t, { pose: "acolhe", cara: "feliz", olhar: 0, cima: 0.3 }) + [["pedro", 230, 1], ["andre", 40, 1], ["tiago", -170, 1], ["filipe", -350, 1], ["joao", 850, -1], ["tome", 1040, -1], ["mateus", 1240, -1], ["menor", 1420, -1]].map(([n, x, e], i) => ap(n, x, 1250 + (i % 2) * 18, 2, t, { dir: e, ajoelha: 1, pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.6 })).join(""));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  V6("a", 70, "Jesus lhes disse:", (t, d) => {
    const c = zum(t, d, 1.05, 1.13);
    return margem(c, t, "tarde") + cam(c, clarao(540, 840, 460, 0.6) + ap("pedro", 180, 1240, 2.2, t, { pose: "peito", cara: "feliz", olhar: 0.7 }) + ap("joao", 910, 1240, 2.2, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + J(545, 1240, 2.5, t, { pose: [[0, "maos"], [0.4, "peito"]], cara: [[0, "feliz"], [0.6, "serio"]], fala: [[0, 0], [0.5, 1]], olhar: [[0, -0.6], [0.8, 0.5]] }) + alas(t, ["tiago", "andre", "tome", "filipe"], 1230, 2));
  }, { tr: "funde", musica: "noite" }),
  V6("b", 70, "“Não vos escolhi eu, a vós os doze,", (t, d) => {
    const c = chaves(t, [[0, 380, 800, 1.04], [d, 700, 800, 1.04]]);
    return margem(c, t, "tarde") + cam(c, clarao(540, 900, 760, 0.45) + NOMES.map((n, i) => { const x = -350 + i * 162; return ap(n, x, 1215 + (i % 2) * 50, 1.95, t, { dir: x < 540 ? 1 : -1, pose: ["peito", "maos"][i % 2], cara: n === "judas" ? "triste" : "feliz", olhar: n === "judas" ? -0.4 : 0.5, cima: n === "judas" ? -0.4 : 0.1 }); }).join(""));
  }, { tr: "funde" }),
  V6("b", 70, "e contudo um de vós é um diabo?”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 510), u = ease(t / 1.2);
    return margem(c, t, "tarde") + multiplica("#4a3f6a", 0.45 * u) + cam(c, clarao(230, 860, 420, 0.75) + J(250, 1235, 2.35, t, { pose: "peito", cara: "triste", fala: 1, olhar: 0.7 }) + ap("joao", -20, 1230, 2.05, t, { pose: "cobre", cara: "surpresa", olhar: 0.7 }) + ap("pedro", -250, 1230, 2.05, t, { pose: "boca", cara: "surpresa", olhar: 0.7 }) + `<path d="M620 1245 L${n1(lerp(700, 1500, u))} 1330 H${n1(lerp(900, 1800, u))} L960 1245Z" fill="#0e0f26" opacity=".55"/>` + ap("judas", 800, 1240, 2.25, t, { pose: "maos", cara: "triste", olhar: 0.5, cima: -0.5 }) + ap("tome", 1080, 1230, 2.05, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + ap("andre", 1310, 1230, 2, t, { dir: -1, pose: "cobre", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.4, "sombra"]] }),
  V6("a", 71, "Ele falava de Judas Iscariotes, filho de Simão,", (t, d) => margem([540, 740, lerp(1.4, 1.5, t / d)], t, "noite") + multiplica("#2a2c5a", 0.2) + ap("judas", 540, 1500, lerp(3.3, 3.5, t / d), t, { pose: "maos", cara: "triste", olhar: [[0, 0.4], [1.2, -0.4]], cima: -0.4 }) + ap("menor", -190, 1420, 2.6, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.4 }) + ap("tadeu", 1280, 1420, 2.6, t, { pose: "maos", cara: "feliz", olhar: 0.4 }) + `<path d="M-600 -100 H1700 V2000 H-600Z" fill="#0e1330" opacity="${n1(3 * ease(t / 1.5)) / 10}"/>` + letreiro("Judas", 540, 430, 150, t, 0.5), { tr: "funde", som: [[0.4, "vento"]] }),
  V6("a", 71, "porque era ele quem o havia de entregar,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return margem(c, t, "noite") + `<circle cx="280" cy="400" r="66" fill="#fdf3cf"/>` + cam(c, clarao(230, 860, 440, 0.8) + J(240, 1235, 2.3, t, { pose: "oferece", cara: "triste", olhar: 0.8 }) + g(560, 1210, 1.3, oliveira(t, 1, OLIVA.noite)) + ap("judas", lerp(800, 860, t / d), 1240, 2.2, t, { anda: "anda", cara: "triste", olhar: 0.2, cima: -0.5 }) + `<path d="M700 1255 H1300 L1500 1330 H660Z" fill="#0a0d24" opacity=".45"/>` + ap("joao", -60, 1230, 2, t, { pose: "peito", cara: "triste", olhar: 0.7 }) + ap("andre", -290, 1230, 1.95, t, { pose: "maos", cara: "triste", olhar: 0.7 }) + multiplica("#2a2c5a", 0.15));
  }, { tr: "funde", som: [[0.5, "passos"], [1.2, "sombra"]] }),
  V6("a", 71, "sendo um dos Doze.", (t, d) => {
    const c = [540, 790, lerp(1.1, 1, ease(t / d))];
    return margem(c, t, "noite") + `<circle cx="780" cy="390" r="66" fill="#fdf3cf"/>` + clarao(780, 390, 360, 0.4) + cam(c, g(560, 1290, 1.8, chama(t)) + clarao(560, 1140, 620, 0.7) + NOMES.map((n, i) => { const a = i < 6 ? i : i - 6, x = i < 6 ? 420 - a * 160 : 720 + a * 160; return ap(n, x, 1190 + a * 14, 1.75, t, { dir: i < 6 ? 1 : -1, ajoelha: 1, pose: ["maos", "peito", "queixo"][i % 3], cara: n === "judas" ? "triste" : i % 2 ? "triste" : "feliz", olhar: n === "judas" ? -0.4 : 0.6, cima: n === "judas" ? -0.5 : 0 }); }).join("") + J(565, 1150, 1.95, t, { ajoelha: 1, pose: "maos", cara: "triste", olhar: [[0, 0], [1, 0.6]] }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
];
