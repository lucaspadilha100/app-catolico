// inclui: 6-pecas.js
const estraga = (u) => `<ellipse rx="44" ry="26" fill="#d99a4e"/><ellipse rx="44" ry="26" fill="#93906c" opacity="${n1(u * 6) / 10}"/><path d="M-20 -10 l10 16 M0 -14 l10 18 M20 -12 l8 14" stroke="#a86a2a" stroke-width="6" stroke-linecap="round"/>${vezes(7, (i) => (u > 0.2 + i * 0.08 ? `<circle cx="${n1(-32 + i * 11)}" cy="${n1(-8 + (i % 3) * 9)}" r="${4 + (i % 3) * 2}" fill="#6d8a6a"/>` : ""))}`;
const paoDeLuz = (x, y, r, t) => clarao(x, y, r * 3.4, 1) + raios(x, y, r * 3.6, t, 24, 0.55) + g(x, y, r / 62, redondo());
const enxada = `<path d="M0 -150 V120" stroke="#7d5230" stroke-width="13" stroke-linecap="round"/><path d="M-6 -150 L64 -128 L56 -96 L-6 -122Z" fill="#8d96a6"/>`;

const planos = [
  V6("a", 26, "Jesus lhes respondeu:", (t, d) => {
    const c = zum(t, d, 1.06, 1.14);
    return vila(c, t, "ouro") + cam(c, alas(t, ["homem2", "mulher2", "andre", "joao"], 1220, 1.95) + clarao(620, 840, 460, 0.55) + J(640, 1235, 2.5, t, { dir: -1, pose: [[0, "peito"], [0.7, "prega"]], fala: [[0, 0], [0.7, 1]], olhar: 0.7 }) + quem("dan", 90, 1235, 2.15, t, { pose: "peito", cara: "surpresa", olhar: 0.7 }) + quem("noe", 310, 1240, 2.2, t, { pose: "queixo", cara: "surpresa", olhar: 0.7 }) + ap("pedro", 960, 1225, 2.05, t, { dir: -1, pose: "maos", olhar: 0.7 }));
  }, { tr: "funde", musica: "sereno" }),
  V6("b", 26, "“Em verdade, em verdade vos digo:", (t, d) => fala(t, d, (c) => vila(c, t, "ouro"), { j: { pose: [[0, "prega"], [0.8, "um"]], cara: "serio" } })),
  V6("b", 26, "vós me procurais,", (t, d) => {
    const c = chaves(t, [[0, 420, 800, 1.1], [d, 660, 800, 1.1]]);
    return vila(c, t, "ouro") + cam(c, vezes(3, (i) => quem(["moco", "homem2", "mulher"][i], -260 + i * 640, 1190, 1.8, t, { pose: "procura", cara: "surpresa", olhar: S(t * 2.5 + i) })) + elenco(t, [["rute", 80, 1235, 2.15, { pose: "abre", cara: "surpresa", olhar: S(t * 2) }], ["dan", 330, 1240, 2.25, { pose: "procura", cara: "surpresa", olhar: S(t * 3 + 1) }], ["menino2", 560, 1275, 2.4, { pose: "procura", cara: "surpresa", olhar: S(t * 2.6 + 2) }], ["noe", 800, 1240, 2.25, { dir: -1, pose: "procura", cara: "surpresa", olhar: S(t * 2.2 + 3) }], ["eli", 1060, 1235, 2.15, { dir: -1, pose: "coca", cara: "surpresa", olhar: S(t * 2 + 4) }]]));
  }),
  V6("b", 26, "não porque vistes os milagres,", (t, d) => {
    const c = [540, 780, 1.04], a = pop(t, 0.15, 0.4);
    return vila(c, t, "ouro") + cam(c, alas(t, ["homem2", "mulher2", "mulher", "homem"], 1220, 1.95, { cara: "surpresa" }) + J(890, 1230, 2.3, t, { dir: -1, fala: 1, pose: [[0, "prega"], [0.8, "nega"]], olhar: 0.7 }) + quem("dan", 160, 1235, 2.25, t, { pose: "coca", cara: "surpresa", olhar: 0.5, cima: 0.5 })) + quadro(520, 408, 0.94 * a, "q26", `<rect x="-300" y="-220" width="600" height="440" fill="#ffe3a0"/>${clarao(0, 60, 260, 0.9)}<path d="M-300 130 H300 V220 H-300Z" fill="#a3b24e"/>` + J(-110, 180, 1.05, t, { pose: "oferece", cara: "riso", olhar: 0.7 }) + P("homem", 100, 180 - Math.abs(S(t * 6)) * 26, 0.95, t, { dir: -1, pose: "alegria", cara: "riso", roupa: { tunica: "#b9ad9c", manto: "#93867a" } }), -1);
  }, { tr: "desliza" }),
  V6("b", 26, "mas porque comestes dos pães", (t, d) => relva([540, 740, 1.5], t, "ouro") + elenco(t, [["mulher2", -270, 1400, 2.6, { pose: "come", cara: "riso", mao: pedaco() }], ["moco", 1350, 1400, 2.6, { dir: -1, pose: "come", cara: "feliz", mao: pedaco() }], ["dan", 250, 1430, 3, { pose: "come", cara: Math.floor(t * 6) % 2 ? "feliz" : "surpresa", inclina: S(t * 12) * 4, mao: pedaco(1.2) }], ["noe", 800, 1430, 3, { dir: -1, pose: "come", cara: Math.floor(t * 6 + 1) % 2 ? "feliz" : "surpresa", inclina: S(t * 11 + 2) * 4, mao: pedaco(1.2) }]]), { tr: "funde", som: [[0.4, "risada"]] }),
  V6("b", 26, "e ficastes saciados.", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return relva(c, t, "tarde") + cam(c, povo(t, 1050, 1090, 2, 0.8, 0.9, { ...LADOS, senta: 1.4 }) + alas(t, ["idoso", "mulher", "homem2", "menina2"], 1240, 1.95, { pose: "barriga", cara: "riso" }) + elenco(t, [["noe", 270, 1250, 2.3, { ajoelha: 1, tomba: -7, pose: "barriga", cara: "dorme" }], ["dan", 570, 1255, 2.4, { ajoelha: 1, pose: "barriga", cara: "riso" }], ["eli", 860, 1245, 2.3, { dir: -1, ajoelha: 1, tomba: 6, pose: "barriga", cara: "riso" }]]) + g(80, 1290, 1.2, sobras6(2)));
  }, { som: [[0.6, "risada"]] }),
  V6("b", 27, "Trabalhai,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), b = (k) => S(t * 6 + k);
    return campo(c, t, "madrugada") + cam(c, vezes(5, (i) => `<path d="M-900 ${1180 + i * 34} Q540 ${1160 + i * 34} 2000 ${1180 + i * 34}" stroke="#8a6a48" stroke-width="14" fill="none" opacity=".5"/>`) + [["moco", -200, 0], ["noe", 230, 1.6], ["dan", 620, 3], ["homem2", 1010, 4.4], ["homem", 1400, 5]].map(([n, x, k], i) => quem(n, x, 1235 + (i % 2) * 16, 2.15, t, { pose: b(k) > 0 ? "ergue" : "oferece", mao: enxada, inclina: 10 - 10 * b(k), cara: "feliz", cima: -0.6, olhar: 0.3 })).join("") + (b(0) < -0.7 ? poeirao(640, 1240, 0.3, 0, 5) : ""));
  }, { tr: "desliza", som: [[0.2, "batida"], [0.8, "batida"]] }),
  V6("b", 27, "não pelo alimento que perece,", (t, d) => {
    const c = zum(t, d, 1.04, 1.16, 540, 860), u = cl((t - 0.3) / (d * 0.6));
    return casaDentro(c, t) + multiplica("#7a6a7a", 0.4 * u) + cam(c, `<rect x="-900" y="1080" width="2900" height="50" rx="8" fill="#a56d3f"/><rect x="-900" y="1130" width="2900" height="700" fill="#7d4f2a"/><ellipse cx="400" cy="1086" rx="270" ry="30" fill="#c9a27a"/>` + [[-90, 0], [90, 0], [0, -52]].map(([a, b]) => g(400 + a, 1050 + b, 2.1, estraga(u))).join("") + g(20, 1080, 1.5, vaso(1)) + P("menino2", 850, 1290, 3, t, { dir: -1, pose: [[0, "maos"], [d * 0.5, "cobre"]], cara: [[0, "feliz"], [d * 0.5, "surpresa"]], olhar: 0.7, cima: -0.2 }) + g(-240, 1080, 1.4, cesto("")) + vezes(3, (i) => (u > 0.5 ? g(400 + S(t * 5 + i * 2) * 130, 900 + C(t * 4 + i * 3) * 40, 0.55, `<circle r="9" fill="${TINTA}"/><path d="M-4 -4 q-18 -18 -22 -2 M4 -4 q18 -18 22 -2" stroke="#fff" stroke-width="5" fill="none"/>`) : "")));
  }, { som: [[0.8, "sombra"]] }),
  V6("b", 27, "mas pelo que dura até a vida eterna,", (t, d) => {
    const c = [540, 780, lerp(1, 1.08, t / d)];
    return ouroVivo(c, t, 540, 620, 1100) + cam(c, nuvens6(t, 1230)) + paoDeLuz(540, 640 + S(t * 1.6) * 14, 150, t) + faiscas(540, 640, t, 0.2, 18, 480) + cam(c, [[-160, 1210, "mulher2", 1], [110, 1230, "menino", 1], [960, 1230, "menina2", -1], [1230, 1210, "idoso", -1]].map(([x, y, n, e]) => P(n, x, y, TIPOS[n].crianca ? 2.2 : 1.8, t, { dir: e, pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.8 })).join(""));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V6("b", 27, "que o Filho do Homem vos dará.", (t, d) => fala(t, d, (c) => vila(c, t, "ouro"), { luz: 0.8, j: { pose: [[0, "peito"], [0.4, "acolhe"]], cara: "riso", olhar: 0 } })),
  V6("b", 27, "Pois foi nele que Deus Pai imprimiu o seu selo.”", (t, d) => {
    const u = ease((t - 0.2) / 0.8), c = [540, 780, lerp(1.02, 1.12, t / d)];
    return vila(c, t, "ouro") + ceuDoPai(t, u) + cam(c, alas(t, ["mulher", "homem", "idosa", "moco"], 1220, 1.9, { pose: "ora", cima: 0.6 }) + J(540, 1235, 2.5, t, { pose: "peito", cara: "feliz", cima: 0.7 }) + g(540, 1010, 0.9 * pop(t, 0.9, 0.5), `<circle r="80" fill="url(#clarao)"/>`)) + faiscas(540, 960, t, 0.9, 20, 420);
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  V6("a", 28, "Eles lhe perguntaram:", (t, d) => {
    const c = zum(t, d, 1.06, 1.14);
    return vila(c, t, "ouro") + cam(c, alas(t, ["homem", "mulher2", "joao", "tiago"], 1220, 1.95, { cara: "surpresa" }) + J(900, 1230, 2.3, t, { dir: -1, pose: "maos", olhar: 0.7 }) + elenco(t, [["eli", 90, 1225, 2.1, { pose: "peito", cara: "surpresa", olhar: 0.7 }], ["rute", 340, 1235, 2.2, { pose: "oferece", cara: "surpresa", fala: 1, olhar: 0.7 }], ["moco", 590, 1240, 2.25, { pose: [[0, "maos"], [0.6, "oferece"]], cara: "surpresa", fala: 1, olhar: 0.7 }]]));
  }, { tr: "funde" }),
  V6("b", 28, "“Que devemos fazer", (t, d) => relva([540, 740, 1.5], t, "ouro") + elenco(t, [["dan", -200, 1420, 2.6, { pose: "queixo", cara: "surpresa", olhar: 0.7 }], ["idosa", 1290, 1420, 2.6, { dir: -1, pose: "ora", cara: "surpresa", olhar: 0.7 }], ["moco", 540, 1500, 3.4, { pose: [[0, "maos"], [0.4, "oferece"]], cara: "surpresa", fala: 1, olhar: [[0, 0.3], [0.8, 0.6]], cima: 0.4 }]]) + pergunta(830, 440, 150, t, 0.3)),
  V6("b", 28, "para realizar as obras de Deus?”", (t, d) => {
    const c = chaves(t, [[0, 360, 800, 1.1], [d, 720, 800, 1.1]]);
    return vila(c, t, "ouro") + cam(c, P("idoso", -230, 1225, 1.95, t, { pose: "ora", cara: "reza", ajoelha: 1 }) + P("idosa", 40, 1240, 2, t, { pose: "oferece", cara: "feliz", olhar: 0.7 }) + P("menino", 210, 1275, 2.2, t, { dir: -1, pose: "come", cara: "riso", olhar: 0.5, mao: pao(0.8) }) + quem("moco", 470, 1235, 2.2, t, { pose: "carrega", cara: "feliz", olhar: 0.5 }) + g(476, 1075, 1.1, vaso(1)) + quem("noe", 800, 1240, 2.2, t, { pose: "abraco", cara: "feliz", olhar: 0.7 }) + P("idoso", 980, 1240, 2, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6, k: 11, roupa: { tunica: "#d8cba4", manto: "#7a6a5a" } }) + quem("mara", 1320, 1235, 2.05, t, { pose: "carrega", cara: "riso", colo: { acordado: 1 } }));
  }, { tr: "desliza" }),
  V6("a", 29, "Jesus lhes respondeu:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return vila(c, t, "ouro") + cam(c, alas(t, ["eli", "mulher2", "joao", "tiago"], 1220, 1.95) + clarao(560, 840, 480, 0.6) + quem("rute", 170, 1235, 2.2, t, { pose: "ora", cara: "feliz", olhar: 0.7 }) + quem("moco", 930, 1235, 2.2, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + J(550, 1235, 2.5, t, { pose: [[0, "maos"], [0.5, "prega"]], fala: [[0, 0], [0.5, 1]], olhar: [[0, -0.7], [0.8, 0.7]] }));
  }, { tr: "funde" }),
  V6("b", 29, "“A obra de Deus é esta:", (t, d) => fala(t, d, (c) => vila(c, t, "ouro"), { luz: 0.7, j: { pose: "um", cara: "riso", cima: 0.4 } })),
  V6("b", 29, "que creiais naquele que ele enviou.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.12), u = ease((t - 0.4) / 0.6);
    return relva(c, t, "ouro") + clarao(760, 840, 620, 0.7) + cam(c, alas(t, ["homem", "mulher2", "idosa", "homem2"], 1230, 1.9, { pose: "ora", cima: 0.4 }) + quem("rapaz", 190, 1270, 2.4, t, { pose: "peito", cara: "riso", olhar: 0.7, cima: 0.5 }) + quem("moco", 430, 1240, 2.3, t, { ajoelha: [[0.3, 0], [0.8, 1]], pose: [[0, "maos"], [0.6, "ora"]], cara: [[0, "surpresa"], [0.7, "feliz"]], olhar: 0.7, cima: 0.6 }) + J(770, 1230, 2.4, t, { dir: -1, pose: "acolhe", cara: "riso", olhar: 0.7, cima: -0.3 * u }));
  }, { tr: "funde", som: [[0.6, "coro"]] }),
  V6("a", 30, "Disseram-lhe então:", (t, d) => {
    const c = zum(t, d, 1.08, 1.18);
    return vila(c, t, "ouro") + cam(c, alas(t, ["homem", "mulher2", "idoso", "tiago"], 1220, 1.95, { cara: "surpresa" }) + J(900, 1230, 2.3, t, { dir: -1, pose: "maos", cara: "serio", olhar: 0.7 }) + elenco(t, [["mestre", 130, 1235, 2.25, { pose: "queixo", cara: "serio", olhar: 0.7 }], ["noe", 470, 1240, 2.35, { pose: [[0, "cruzados"], [0.6, "oferece"]], cara: "surpresa", fala: [[0, 0], [0.5, 1]], olhar: 0.7 }]]));
  }, { tr: "funde" }),
  V6("b", 30, "“Que milagre fazes tu,", (t, d) => vila([540, 740, 1.5], t, "ouro") + elenco(t, [["moco", 1290, 1430, 2.7, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6 }], ["mestre", -200, 1430, 2.7, { pose: "queixo", cara: "serio", olhar: 0.7 }], ["noe", 540, 1500, 3.4, { pose: [[0, "oferece"], [0.7, "abre"]], cara: "surpresa", fala: 1, olhar: 0.7 }]])),
  V6("b", 30, "para que o vejamos e creiamos em ti?", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), l = [["mestre", 90, 2.2], ["mulher2", 310, 2.1], ["dan", 540, 2.25], ["eli", 770, 2.15], ["homem2", 990, 2.15]];
    return vila(c, t, "ouro") + cam(c, alas(t, ["idosa", "homem", "mulher", "moco"], 1225, 1.95, { pose: "cruzados", cara: "surpresa" }) + l.map(([n, x, s], i) => quem(n, x, 1235 + (i % 2) * 14, s, t, { pose: i % 2 ? "procura" : "cruzados", cara: i % 2 ? "surpresa" : "serio", fala: i === 2 ? 1 : 0, olhar: 0.2, cima: [[0, 0], [0.4 + i * 0.12, 0.7]] })).join(""));
  }),
  V6("b", 30, "Que obra realizas?", (t, d) => {
    const c = zum(t, d, 1.1, 1.2);
    return vila(c, t, "ouro") + cam(c, alas(t, ["homem", "mulher2", "pedro", "andre"], 1225, 1.95, { cara: "surpresa" }) + clarao(760, 840, 420, 0.55) + quem("mestre", 330, 1240, 2.4, t, { pose: [[0, "peito"], [0.4, "oferece"]], cara: "surpresa", fala: 1, olhar: 0.7 }) + J(770, 1240, 2.45, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.7 }));
  }),
  V6("a", 31, "Nossos pais comeram o maná", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), i0 = 0.4;
    return acampamento(c, t, "madrugada") + cam(c, manaNoChao() + flocos(t, 60) + P("homem", 120, 1230, 2, t, { ajoelha: 1, pose: "oferece", cara: "riso", olhar: 0.6, cima: -0.6, roupa: { tunica: "#e8c98a", manto: "#8a5a6a" } }) + g(280, 1250, 1.3, vaso(1, "#c2703f", 1)) + P("mulher", 430, 1215, 2, t, { pose: "despeja", cara: "surpresa", olhar: 0.4, cima: -0.3, roupa: { tunica: "#d8e0c0", manto: "#5a7a9a" } }) + P("menino", 640, 1262, 2.4, t, { pose: "alegria", cara: "riso", cima: 0.8 }) + P("menina", 840, 1262, 2.4, t, { dir: -1, pose: "come", cara: t > i0 ? "riso" : "surpresa", cima: 0.2, mao: `<circle r="12" fill="#fffaf0"/>` }) + P("idoso", 1010, 1220, 2, t, { dir: -1, pose: "eleva", cara: "feliz", cima: 0.7 }) + P("homem2", -240, 1225, 1.95, t, { pose: "carrega", cara: "riso" }) + g(-236, 1090, 1, vaso(1, "#a8643a", 1)) + P("mulher2", 1290, 1225, 1.95, t, { dir: -1, pose: "oferece", cara: "riso", cima: 0.5 }));
  }, { tr: "luz", som: [[0.2, "vento"], [0.7, "coro"]] }),
  V6("a", 31, "no deserto,", (t, d) => {
    const u = t / d, c = [lerp(480, 600, u), 790, 1.03];
    return ermo(c, t, "ouro") + cam(c, vezes(3, (r) => vezes(17, (j) => gentinha(-560 + j * 130 + u * 110 + (r % 2) * 60, 1030 + r * 46, 0.6 + r * 0.14, j + r * 17, t, { pula: 9, olhar: 0.8 }))) + moises(700 + u * 90, 1225, 2.1, t, { anda: "anda", pose: "cajado", olhar: 0.7 }) + P("mulher", 420 + u * 90, 1235, 1.9, t, { anda: "anda", olhar: 0.7, roupa: { tunica: "#d8e0c0", manto: "#5a7a9a" } }) + g(210 + u * 90, 1245, 1.1, cabra(t, 1, { anda: 1 })) + P("homem", 20 + u * 90, 1230, 1.9, t, { anda: "anda", olhar: 0.7, roupa: { tunica: "#e8c98a", manto: "#8a5a6a" } }));
  }, { tr: "funde", som: [[0.2, "passos"], [0.6, "vento"]] }),
  V6("a", 31, "como está escrito:", (t, d) => casaDentro([540, 800, 1.2], t, { noite: 1 }) + clarao(540, 900, 760, 0.8) + quem("mestre", 540, 1320, 2.9, t, { pose: "oferece", cara: "feliz", olhar: S(t * 1.6) * 0.4, cima: -0.8 }) + g(540, 1150, 1.3, pergaminho(0.9, ease(t / 0.8))) + [90, 990].map((x, i) => g(x, 1180, 1.6, lamparina(t + i))).join("") + quem("menina", -190, 1300, 2.7, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }) + quem("menino2", 1270, 1300, 2.7, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }), { tr: "funde", som: [[0.2, "sombra"]] }),
  V6("b", 31, "‘Deu-lhes a comer o pão do céu.’”", (t, d) => {
    const c = [540, 780, lerp(1.1, 1, ease(t / d))];
    return acampamento(c, t, "madrugada", {}) + clarao(540, 60, 1100, 0.95) + raios(540, 60, 1400, t, 28, 0.4) + flocos(t, 120, { y0: -40 }) + cam(c, manaNoChao(1130, 1310, 120) + povo(t, 1160, 1250, 2, 1, 1.25, { ...LADOS, bracos: 1, olhar: 0, pula: 10 })) + flocos(t + 3, 30, { y0: 100, y1: 1360 });
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  V6("a", 32, "Jesus lhes respondeu:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return vila(c, t, "ouro") + cam(c, alas(t, ["dan", "mulher2", "joao", "homem"], 1225, 1.95) + quem("mestre", 160, 1235, 2.2, t, { pose: "peito", cara: "surpresa", olhar: 0.7 }) + quem("noe", 910, 1235, 2.2, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7 }) + clarao(540, 840, 480, 0.6) + J(540, 1235, 2.5, t, { pose: [[0, "peito"], [0.5, "oferece"]], cara: "feliz", fala: [[0, 0], [0.5, 1]], olhar: [[0, 0], [0.5, -0.7]] }));
  }, { tr: "funde" }),
  V6("b", 32, "“Em verdade, em verdade vos digo:", (t, d) => fala(t, d, (c) => vila(c, t, "ouro"), { j: { pose: [[0, "peito"], [0.6, "um"]], cara: "serio", olhar: [[0, 0.5], [1, -0.4]] } })),
  V6("b", 32, "não foi Moisés quem vos deu o pão do céu,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return acampamento(c, t, "madrugada") + cam(c, manaNoChao() + flocos(t, 50) + moises(540, 1235, 2.5, t, { pose: [[0, "cajado"], [0.9, "nega"]], cara: "feliz", olhar: [[0, 0], [1, 0.4]], cima: [[0, 0], [1.4, 0.8]] }) + P("mulher", 170, 1230, 2, t, { pose: "carrega", cara: "riso", olhar: 0.7, roupa: { tunica: "#d8e0c0", manto: "#5a7a9a" } }) + g(174, 1090, 1, vaso(1, "#c2703f", 1)) + P("homem", 910, 1230, 2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7, roupa: { tunica: "#e8c98a", manto: "#8a5a6a" } }) + P("menino2", -170, 1262, 2.2, t, { pose: "alegria", cara: "riso", cima: 0.7 }) + P("idosa", 1230, 1230, 1.95, t, { dir: -1, pose: "ora", cara: "feliz", cima: 0.6 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V6("b", 32, "mas é meu Pai quem vos dá", (t, d) => {
    const c = [540, 780, lerp(1, 1.08, t / d)];
    return ermo(c, t, "ouro") + ceuDoPai(t, 1) + clarao(540, 120, 800 + 200 * S(t * 2) * 0.2, 0.9) + cam(c, J(540, 1235, 2.3, t, { pose: "eleva", cara: "riso", fala: 1, cima: 0.8 }) + alas(t, ["mulher2", "homem", "idoso", "menina"], 1230, 1.95, { pose: "eleva", cara: "feliz", cima: 0.8 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V6("b", 32, "o verdadeiro pão do céu.", (t, d) => {
    const y = lerp(300, 640, ease(t / d)), c = [540, 780, 1.02];
    return ouroVivo(c, t, 540, y, 1000) + feixe(540, -200, 540, 1300, 100, 420, 0.6) + cam(c, nuvens6(t, 1220)) + paoDeLuz(540, y, 145, t) + vezes(14, (i) => { const v = (t * 0.4 + sem(i)) % 1, a = i * 2.4; return `<circle cx="${n1(540 + C(a) * (200 + 300 * v))}" cy="${n1(y + S(a) * (200 + 300 * v))}" r="7" fill="#fff8dc" opacity="${n1((1 - v) * 10) / 10}"/>`; });
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  V6("b", 33, "Porque o pão de Deus", (t, d) => fala(t, d, (c) => vila(c, t, "ouro"), { luz: 0.9, j: { pose: "peito", cara: "riso", olhar: 0 } }), { tr: "funde" }),
  V6("b", 33, "é aquele que desceu do céu", (t, d) => {
    const u = ease(t / d), c = [540, lerp(700, 790, u), lerp(1, 1.06, u)];
    return belem(c, t) + feixe(540, -200, 540, 1150, 30, 240, 0.8) + raios(540, 330, 520, t, 18, 0.5) + clarao(540, 330, 420, 0.95) + `<path d="M540 250 L556 316 L622 330 L556 346 L540 440 L524 346 L458 330 L524 316Z" fill="#fff6cf"/>` + `<circle cx="540" cy="${n1(lerp(380, 1080, u))}" r="34" fill="#fffdf2"/>` + clarao(540, lerp(380, 1080, u), 260, 1);
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  V6("b", 33, "e dá a vida ao mundo.”", (t, d) => { const c = [540, 800, lerp(1.02, 1.14, ease(t / d))]; return presepio(c, t, { dentro: P("pastor", 40, 1240, 1.9, t, { ajoelha: 1, pose: "ora", cara: "riso", olhar: 0.7 }) + P("menino2", 1010, 1262, 2.1, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "riso", olhar: 0.7 }) + g(-240, 1230, 1.5, ovelha(t)) + g(1290, 1230, 1.5, `<g transform="scale(-1 1)">${ovelha(t, 2)}</g>`) }); }, { tr: "funde", som: [[0.4, "coro"]] }),
  V6("a", 34, "Eles lhe disseram:", (t, d) => {
    const c = zum(t, d, 1.06, 1.14);
    return vila(c, t, "ouro") + cam(c, alas(t, ["homem", "mulher2", "joao", "pedro"], 1225, 1.95) + clarao(880, 840, 460, 0.6) + J(880, 1230, 2.35, t, { dir: -1, pose: "maos", olhar: 0.7 }) + elenco(t, [["eli", 80, 1230, 2.1, { pose: "peito", cara: "feliz", olhar: 0.7 }], ["dan", 310, 1240, 2.2, { pose: "ora", cara: "surpresa", olhar: 0.7 }], ["rute", 560, 1240, 2.25, { pose: [[0, "maos"], [0.5, "oferece"]], cara: "riso", fala: 1, olhar: 0.7 }]]));
  }, { tr: "funde" }),
  V6("b", 34, "“Senhor, dá-nos sempre deste pão.”", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return vila(c, t, "ouro") + cam(c, povo(t, 1050, 1120, 2, 0.85, 1, { ...LADOS, bracos: 1, olhar: 0 }) + alas(t, ["homem2", "idosa", "mulher", "homem"], 1230, 2, { pose: "oferece", cara: "feliz", cima: 0.6 }) + elenco(t, [["dan", 130, 1240, 2.3, { pose: "recebe", cara: "feliz", cima: 0.6 }], ["menina", 330, 1275, 2.5, { pose: "oferece", cara: "riso", cima: 0.8 }], ["rute", 560, 1245, 2.35, { pose: "recebe", cara: "riso", fala: 1, cima: 0.6 }], ["rapaz", 780, 1275, 2.5, { dir: -1, pose: "oferece", cara: "riso", cima: 0.8 }], ["noe", 970, 1240, 2.3, { dir: -1, pose: "recebe", cara: "surpresa", cima: 0.6 }]]));
  }),
  V6("a", 35, "Jesus lhes respondeu:", (t, d) => {
    const c = zum(t, d, 1, 1.1), u = ease(t / d);
    return sinag(c, t, "ouro") + cam(c, sentados(t, 1100, 1.5, () => ({ cima: 0 }), { vao: [540, 190] }) + clarao(540, 840, 560, 0.4 + 0.4 * u) + J(540, 1235, 2.5, t, { pose: [[0, "maos"], [0.6, "peito"]], cara: "feliz", fala: [[0, 0], [0.6, 1]], olhar: [[0, -0.5], [0.7, 0]] }));
  }, { tr: "luz" }),
  V6("b", 35, "“Eu sou o pão da vida.", (t, d) => {
    const c = [540, 780, 1.02], u = ease(t / 0.8);
    return ouroVivo(c, t, 540, 720, 1100) + cam(c, vezes(26, (i) => g(-520 + i * 86, 1300 + (i % 2) * 30, 1.05 + sem(i) * 0.4, trigo(t, i * 0.6, u, i % 3 ? "#e2ae42" : "#f0c463")))) + J(540, 1500, lerp(3.2, 3.5, t / d), t, { pose: [[0, "peito"], [0.4, "acolhe"]], cara: "riso", fala: [[0, 1], [1.8, 0]], olhar: 0 }) + vezes(9, (i) => g(-380 + i * 230, 1330, 1.2, trigo(t, i * 0.9 + 2, u, "#f0c463")));
  }, { tr: "luz", som: [[0.2, "coro"]], musica: "gloria" }),
  V6("b", 35, "Quem vem a mim nunca terá fome,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12), u = sai(t / 1);
    return relva(c, t, "ouro") + clarao(720, 840, 680, 0.8) + cam(c, alas(t, ["idosa", "homem2", "mulher2", "idoso"], 1230, 1.95, { pose: "peito" }) + J(740, 1240, 2.5, t, { dir: -1, pose: [[0, "abre"], [0.9, "abraco"]], cara: "riso", olhar: 0.7, cima: -0.5 }) + P("menino2", lerp(-120, 500, u), 1272, 2.8, t, { anda: u < 0.97 ? "corre" : 0, pose: u < 0.97 ? undefined : "abraco", cara: "riso", olhar: 0.7, cima: 0.7 }) + P("mulher", lerp(-420, 200, sai((t - 0.2) / 1.1)), 1235, 2.1, t, { anda: t < 1.2 ? "anda" : 0, pose: t < 1.2 ? undefined : "maos", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.2, "passos"], [1, "risada"]] }),
  V6("b", 35, "e quem crê em mim nunca terá sede.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return campo(c, t, "ouro") + cam(c, `<path d="M-900 1080 Q-200 1040 540 1074 T2000 1060 V1190 Q1200 1160 540 1186 T-900 1190Z" fill="#6fc3e6"/>` + vezes(18, (i) => `<path d="M${n1(((sem(i) * 2600 + t * 220) % 2600) - 800)} ${1088 + (i % 4) * 24} q34 -10 68 0" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>`) + J(560, 1215, 2.3, t, { pose: "acolhe", cara: "riso", olhar: -0.4, cima: -0.4 }) + P("idoso", 220, 1235, 2.05, t, { ajoelha: 1, pose: "recebe", cara: "riso", olhar: 0.6, cima: 0.2 }) + P("menina", 860, 1265, 2.5, t, { dir: -1, pose: [[0, "recebe"], [1, "alegria"]], cara: "riso", olhar: 0.7, cima: 0.4 }) + g(1090, 1230, 1.4, vira(ovelha(t))) + quem("noe", -120, 1235, 2, t, { ajoelha: 1, pose: "recebe", cara: "riso", olhar: 0.6 }) + quem("mara", 1290, 1225, 2, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.6 }) + vezes(5, (i) => { const v = (t * 1.1 + i / 5) % 1; return `<circle cx="${220 + (i - 2) * 12}" cy="${n1(1080 + 120 * v * v)}" r="${n1(9 - 4 * v)}" fill="#9adcf5"/>`; }));
  }, { som: [[0.3, "agua"]] }),
  V6("b", 36, "Mas eu já vos disse:", (t, d) => {
    const c = zum(t, d, 1.05, 1.14);
    return sinag(c, t, "ouro") + cam(c, sentados(t, 1100, 1.5, (i) => ({ cara: i % 2 ? "serio" : "surpresa", pose: i % 2 ? "cruzados" : "queixo" }), { vao: [600, 200], k: 3 }) + clarao(600, 840, 460, 0.55) + J(600, 1235, 2.5, t, { dir: -1, pose: [[0, "peito"], [0.4, "prega"]], cara: "triste", fala: 1, olhar: 0.7 }));
  }, { tr: "funde", musica: "sereno" }),
  V6("b", 36, "vós me vistes", (t, d) => {
    const c = chaves(t, [[0, 400, 800, 1.15], [d, 680, 800, 1.15]]);
    return sinag(c, t, "ouro") + cam(c, elenco(t, [["homem", -330, 1235, 2.1, { pose: "queixo", cara: "surpresa", olhar: 0.6 }], ["mestre", -80, 1240, 2.2, { pose: "queixo", cara: "serio", olhar: 0.6, cima: 0.2 }], ["noe", 180, 1240, 2.25, { pose: "maos", cara: "surpresa", olhar: 0.6 }], ["rute", 440, 1240, 2.2, { pose: "maos", cara: "surpresa", olhar: 0.4 }], ["dan", 700, 1240, 2.25, { dir: -1, pose: "cobre", cara: "surpresa", olhar: 0.4 }], ["eli", 960, 1240, 2.2, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.6 }], ["mulher2", 1230, 1240, 2.15, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6 }]]));
  }),
  V6("b", 36, "e não credes.", (t, d) => {
    const c = zum(t, d, 1.08, 1.18);
    return sinag(c, t, "ouro") + multiplica("#8a7a8a", 0.2) + cam(c, alas(t, ["homem", "mulher2", "homem2", "idoso"], 1230, 2, { pose: "cruzados", cara: "serio", olhar: -0.3 }) + clarao(560, 830, 380, 0.5) + J(560, 1235, 2.4, t, { pose: "peito", cara: "triste", olhar: [[0, -0.6], [0.8, 0.6]] }) + quem("mestre", 160, 1240, 2.3, t, { dir: t < 0.5 ? 1 : -1, pose: "cruzados", cara: "serio", olhar: 0.6 }) + quem("noe", 960, 1240, 2.3, t, { dir: 1, pose: "nega", cara: "triste", olhar: 0.6 }));
  }, { som: [[0.4, "sombra"]] }),
  V6("b", 37, "Todo aquele que meu Pai me dá", (t, d) => {
    const c = [540, 780, lerp(1, 1.08, t / d)], l = [["menina", 250, 0.1], ["idoso", 420, 0.3], ["mulher2", 640, 0.2], ["homem2", 830, 0.4], ["menino2", 60, 0.35], ["mara", 1010, 0.15], ["dan", -170, 0.3], ["idosa", -380, 0.1], ["moco", 1220, 0.35], ["rute", 1430, 0.2]];
    return relva(c, t, "ouro") + ceuDoPai(t, 1) + cam(c, l.map(([n, x, k], i) => { const u = pop(t, k, 0.5); return clarao(x, 1010, 190 * u, 0.7) + quem(n, x, 1235 + (i % 2) * 18, (TIPOS[n]?.crianca ? 2.3 : 1.95), t, { pose: i % 2 ? "eleva" : "peito", cara: "riso", cima: 0.8, olhar: 0 }); }).join(""));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V6("b", 37, "virá a mim,", (t, d) => {
    const c = zum(t, d, 1, 1.1), u = t / d;
    return relva(c, t, "ouro") + clarao(540, 880, 700, 0.85) + cam(c, J(540, 1130, 1.9, t, { pose: "acolhe", cara: "riso", olhar: 0 }) + [["menina", -120, 1], ["idoso", -330, 1], ["mulher2", 60, 1], ["homem2", 1030, -1], ["menino2", 1210, -1], ["mara", 1420, -1]].map(([n, x, e], i) => quem(n, x + e * 200 * u, 1235 + (i % 3) * 20, TIPOS[n]?.crianca ? 2.4 : 2, t, { dir: e, anda: TIPOS[n]?.crianca ? "corre" : "anda", cara: "riso", olhar: 0.7, cima: 0.2 })).join(""));
  }, { som: [[0.2, "passos"], [0.8, "risada"]] }),
  V6("b", 37, "e quem vem a mim", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), u = sai(t / d);
    return vila(c, t, "tarde") + clarao(820, 860, 520, 0.6) + cam(c, J(860, 1235, 2.35, t, { dir: -1, pose: "oferece", cara: "feliz", olhar: 0.7 }) + P("homem", lerp(120, 420, u), 1240, 2.2, t, { roupa: { tunica: "#a89a88", manto: "#7d7166", pele: 1 }, anda: "anda", inclina: 10, cara: "triste", olhar: 0.5, cima: 0.4 }) + alas(t, ["idoso", "", "joao", "andre"], 1225, 1.95));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  V6("b", 37, "eu não o lançarei fora.", (t, d) => {
    const c = zum(t, d, 1.12, 1.24);
    return vila(c, t, "tarde") + clarao(600, 840, 620, 0.75) + cam(c, alas(t, ["idoso", "", "joao", "andre"], 1225, 1.95, { cara: "riso" }) + P("homem", 460, 1245, 2.35, t, { roupa: { tunica: "#a89a88", manto: "#7d7166", pele: 1 }, pose: "abraco", cara: [[0, "triste"], [0.7, "riso"]], olhar: 0.6, cima: 0.3, lagrima: 1 }) + J(690, 1240, 2.5, t, { dir: -1, pose: "abraco", cara: "riso", olhar: 0.6, inclina: 4 }));
  }, { som: [[0.6, "coro"]] }),
  V6("b", 38, "Pois eu desci do céu", (t, d) => {
    const c = [540, 780, lerp(1.04, 1.14, ease(t / d))];
    return casaDentro(c, t, { noite: 1 }) + feixe(540, -200, 540, 1200, 60, 320, 0.7) + clarao(560, 900, 620, 0.85) + cam(c, P("maria", 420, 1240, 2.6, t, { pose: "carrega", cara: "feliz", olhar: 0.5, cima: -0.6, colo: { santo: 1, acordado: 1 } }) + P("jose", 815, 1235, 2.4, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7, cima: -0.4 }) + g(-10, 1235, 1.7, ovelha(t)));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V6("b", 38, "não para fazer a minha vontade,", (t, d) => fala(t, d, (c) => sinag(c, t, "ouro"), { j: { pose: [[0, "peito"], [0.5, "nega"]], cara: "serio", olhar: [[0, 0], [0.6, -0.5]] } }), { tr: "funde" }),
  V6("b", 38, "mas a vontade daquele que me enviou.", (t, d) => {
    const c = [540, 780, lerp(1, 1.08, t / d)];
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 90, 900), 0.12) + ceuDoPai(t, 0.9) + cam(c, `<path d="M-1200 1210 Q540 1060 2300 1210 V2400 H-1200Z" fill="#33506e"/>` + g(-120, 1165, 1.6, oliveira(t, 1, OLIVA.noite)) + g(1230, 1165, 1.6, oliveira(t, 4, OLIVA.noite)) + J(540, 1170, 2.3, t, { ajoelha: 1, pose: "eleva", cara: "feliz", cima: 0.9 }));
  }, { tr: "funde" }),
  V6("b", 39, "E esta é a vontade do Pai que me enviou:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return sinag(c, t, "tarde") + ceuDoPai(t, 0.5) + cam(c, sentados(t, 1100, 1.5, () => ({ cima: 0.2 }), { vao: [540, 190], k: 5 }) + J(540, 1235, 2.5, t, { pose: [[0, "peito"], [0.6, "um"]], cara: "feliz", fala: 1, olhar: [[0, 0.6], [1.2, -0.6]], cima: 0.2 }));
  }, { tr: "funde" }),
  V6("b", 39, "que eu não perca nenhum", (t, d) => {
    const c = zum(t, d, 1.04, 1.14);
    return campo(c, t, "tarde") + clarao(540, 840, 620, 0.7) + cam(c, J(540, 1235, 2.5, t, { pose: "carrega", cara: "riso", olhar: 0.4, cima: -0.5 }) + g(550, 1090, 1.25, ovelha(t, 1)) + vezes(5, (i) => g([60, 270, 850, 1050, 1290][i], 1250 + (i % 2) * 20 - Math.abs(S(t * 5 + i)) * 10, 1.35, i > 1 ? vira(ovelha(t, i)) : ovelha(t, i))) + g(-200, 1245, 1.35, ovelha(t, 3)));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  V6("b", 39, "de todos aqueles que ele me deu,", (t, d) => {
    const u = t / d, c = [lerp(420, 660, u), 790, 1.06], l = ["idosa", "dan", "menina", "mara", "homem2", "rapaz", "idoso", "mulher2", "moco", "menino2", "rute", "noe"];
    return campo(c, t, "tarde") + cam(c, povo(t, 1070, 1120, 2, 0.85, 1, { ...LADOS, bracos: 1 }) + clarao(540, 840, 420, 0.5) + l.map((n, i) => { const x = -560 + i * 190; return quem(n, x < 540 ? x - 40 : x + 40, 1235 + (i % 2) * 24, TIPOS[n]?.crianca || n === "rapaz" ? 2.2 : 1.85, t, { dir: x < 540 ? 1 : -1, pose: i % 3 ? "peito" : "maos", cara: "riso", olhar: 0.6 }); }).join("") + J(540, 1225, 2.2, t, { pose: "acolhe", cara: "riso", olhar: S(t * 2) * 0.7 }));
  }),
  V6("b", 39, "mas que o ressuscite no último dia.", (t, d) => {
    const u = ease((t - 0.4) / 1.2), c = [540, 780, lerp(1.04, 1.12, t / d)];
    return ret("#1c1a34") + clarao(780, 620, 1100, 0.95) + raios(780, 560, 1300, t, 28, 0.45) + cam(c, `<path d="M-900 1260 Q100 1230 420 1290 L560 2400 H-900Z" fill="#12102a"/><path d="M620 1230 Q1200 1150 2300 1180 V2400 H700Z" fill="#c9a24e"/>` + P("jesus", 790, 1235, 2.5, t, { dir: -1, ...alva(), pose: "oferece", cara: "riso", olhar: 0.7, cima: -0.3 }) + P("idoso", lerp(250, 400, u), lerp(1420, 1240, u), 2.2, t, { ajoelha: 1 - u, pose: "oferece", cara: [[0, "dorme"], [0.6, "surpresa"], [1.2, "riso"]], olhar: 0.7, cima: 0.5, roupa: { tunica: "#f7f1e0", manto: "#ffffff" } })) + faiscas(600, 960, t, 1, 18, 360);
  }, { tr: "funde", som: [[0.6, "coro"]] }),
  V6("b", 40, "E a vontade de meu Pai, que me enviou, é esta:", (t, d) => fala(t, d, (c) => sinag(c, t, "tarde"), { luz: 0.8, j: { pose: [[0, "peito"], [1.2, "prega"]], cara: "feliz", olhar: [[0, 0], [1.4, 0.5]], cima: [[0, 0.6], [1.2, 0]] } }), { tr: "funde" }),
  V6("b", 40, "que todo aquele que vê o Filho", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return relva(c, t, "tarde") + clarao(800, 820, 720, 0.85) + raios(800, 780, 800, t, 20, 0.25) + cam(c, J(820, 1230, 2.4, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + [["dan", 420, 0.5], ["menina", 250, 0.2], ["idosa", 60, 0.7], ["noe", -170, 0.4], ["mulher2", -380, 0.6]].map(([n, x, k], i) => quem(n, x, 1240 + (i % 2) * 18, n === "menina" ? 2.4 : 2.05, t, { pose: [[0, "cobre"], [k + 0.4, "peito"]], cara: [[0, "surpresa"], [k + 0.4, "riso"]], olhar: 0.8, cima: 0.2 })).join(""));
  }, { tr: "funde" }),
  V6("b", 40, "e crê nele", (t, d) => relva([540, 740, 1.5], t, "tarde") + clarao(760, 700, 800, 0.8) + quem("dan", 540, 1500, lerp(3.3, 3.5, t / d), t, { pose: [[0, "peito"], [0.4, "ora"]], cara: [[0, "surpresa"], [0.5, "riso"]], olhar: 0.7, cima: 0.4, lagrima: 1 }) + quem("rute", -180, 1430, 2.6, t, { pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.4 }) + quem("eli", 1270, 1430, 2.6, t, { dir: -1, pose: "ora", cara: "reza", olhar: 0.5 })),
  V6("b", 40, "tenha a vida eterna;", (t, d) => {
    const c = [540, 780, lerp(1, 1.08, t / d)];
    return ouroVivo(c, t, 540, 560, 1200) + cam(c, nuvens6(t, 1090, 9, "#ffeab8") + povo(t, 1150, 1210, 2, 1, 1.15, { ...LADOS, bracos: 1, pula: 12 }) + familia(t, 540, 1250, 2.3) + nuvens6(t + 2, 1340, 9)) + g(180, 520 + S(t * 3) * 14, 1, ave(t)) + g(890, 460 + S(t * 3 + 1) * 14, 0.9, vira(ave(t, "#fff", 2)));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  V6("b", 40, "e eu o ressuscitarei", (t, d) => {
    const u = ease((t - 0.3) / 0.9), c = [540, 790, lerp(1.02, 1.1, t / d)];
    return cam(c, ceu("madrugada"), 0.08) + clarao(540, 700, 1000, 0.5 + 0.45 * u) + cam(c, `<path d="M-1200 1180 Q-200 700 300 640 Q560 600 860 650 Q1400 740 2300 1160 V2400 H-1200Z" fill="#9a8a86"/><path d="M-1200 1200 Q540 1150 2300 1200 V2400 H-1200Z" fill="#8fae86"/><path d="M350 1200 V880 Q540 660 730 880 V1200Z" fill="#fff4cf"/>` + clarao(540, 1000, 560, u) + raios(540, 980, 760, t, 22, 0.55 * u) + (u > 0.3 ? P("idosa", 540, 1215, 1.75, t, { pose: "abre", cara: "riso", cima: 0.6, roupa: { tunica: "#fffaf0", manto: "#ffffff", veu: "#ffffff" } }) : "") + g(lerp(540, 930, u), 1070, 1.12, `<circle r="170" fill="#b8ada3"/><circle r="170" fill="none" stroke="#8f857c" stroke-width="12"/><path d="M-80 -60 l40 30 M50 40 l50 26" stroke="#8f857c" stroke-width="9" stroke-linecap="round"/>`, u * 120) + vezes(8, (i) => g(-360 + i * 260, 1290 + (i % 2) * 24, 0.9, flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3]))));
  }, { tr: "funde", som: [[0.4, "porta"], [0.9, "coro"]] }),
  V6("b", 40, "no último dia.”", (t, d) => {
    const c = [540, 790, lerp(1.04, 1.14, t / d)], b = sai(t / 0.7);
    return relva(c, t, "madrugada") + clarao(540, 760, 1000, 0.9) + raios(540, 700, 1200, t, 26, 0.35) + cam(c, P("idosa", 620, 1245, 2.45, t, { dir: -1, pose: "abraco", cara: "riso", olhar: 0.6, roupa: { tunica: "#fffaf0", manto: "#ffffff", veu: "#ffffff" } }) + quem("mara", lerp(-100, 370, b), 1245, 2.35, t, { anda: b < 0.97 ? "corre" : 0, pose: b < 0.97 ? undefined : "abraco", cara: "riso", olhar: 0.7, lagrima: 1 }) + P("menina2", lerp(1300, 880, b), 1275, 2.4, t, { dir: -1, anda: b < 0.97 ? "corre" : 0, pose: b < 0.97 ? undefined : "alegria", cara: "riso", olhar: 0.7 }) + quem("dan", -190, 1235, 2.1, t, { pose: "alegria", cara: "riso", olhar: 0.7 }) + quem("eli", 1290, 1235, 2.05, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }));
  }, { som: [[0.6, "risada"]] }),
];
