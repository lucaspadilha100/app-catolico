// inclui: 21-pecas.js
// as três perguntas: a mesma praia, e a cada resposta acende mais uma brasa
const ALTO = VISTA[0] ? 90 : 0;
const dois = ([cx, cy, cz], t, n, pj, pp, o = {}) => praia21([540, 770 + ALTO, 1.1], t, { barco: 0 }) + cam([cx, cy + ALTO, cz], jesus(300, 1270, 2.5, t, { cara: "feliz", olhar: 0.7, luz: 0.7, ...pj }) + D("pedro", 800, 1285, 2.35, t, { dir: -1, olhar: 0.7, cara: "feliz", ...pp }) + (o.semFogo ? "" : fogo21(550, 1250 - ALTO, 0.68, t, { vazio: 1 })) + (n ? tresBrasas(560, 480, 1.1, t, n, o.novo ?? 0.4) : "") + (o.resto ?? ""));
const pertoJ = (t, d, o = {}, a = 3.05, b = 3.25) => praia([420, 700, 1.4], t, "ouro") + clarao(540, 700, 900, 0.7) + jesus(540, 1490, lerp(a, b, ease(t / d)), t, { cara: "feliz", olhar: 0.5, luz: 0.8, ...o });
const pertoP = (t, d, o = {}, a = 3.1, b = 3.3) => praia([700, 700, 1.4], t, "ouro") + clarao(200, 700, 800, 0.6) + D("pedro", 540, 1490, lerp(a, b, ease(t / d)), t, { dir: -1, olhar: 0.5, cima: 0.2, ...o });
const LUGAR = [["topete", -300, 1200, 1.5], ["mel", 120, 1215, 1.5], ["canela", 960, 1210, 1.5, { dir: -1 }], ["vovo", 1330, 1200, 1.5, { dir: -1 }], ["pingo", 270, 1290, 1.7], ["pinga", 820, 1290, 1.7, { dir: -1 }], ["malha", -90, 1280, 1.6], ["carvao", 1160, 1280, 1.6, { dir: -1 }]];
const pastorP = (x, y, s, t, o = {}) => D("pedro", x, y, s, t, { pose: "cajado21", mao: CAJADO21, cara: "riso", ...o });

const planos = [
  N21("a", 15, "Depois que comeram,", (t, d) => {
    const c = chaves(t, [[0, 640, 800, 1.06], [d, 520, 780, 1]]);
    return praia21(c, t, { bx: 1500 }) + cam(c, D("tome", 860, 1270, 2, t, { dir: -1, ajoelha: 1, pose: "noPeito", cara: "riso", olhar: 0.6 }) + D("natanael", 1080, 1265, 1.95, t, { dir: -1, ajoelha: 1, pose: "maos", cara: "riso", fala: 1, olhar: 0.6 }) + D("tiago", 1300, 1265, 1.95, t, { dir: -1, ajoelha: 1, pose: "peito", cara: "riso", olhar: 0.6 }) + jesus(330, 1235, 2.3, t, { pose: "maos", cara: "riso", olhar: -0.6, luz: 0.6 }) + D("pedro", 60, 1265, 2.1, t, { ajoelha: 1, pose: "maos", cara: "feliz", olhar: 0.6 }) + D("joao", -190, 1260, 2, t, { ajoelha: 1, pose: "ora", cara: "riso", olhar: 0.7 }) + fogo21(610, DEITADO ? 1085 : 1230, 0.9, t, { vazio: 1 }));
  }, { tr: "funde", musica: "sereno", som: [[0.3, "agua"]] }),
  N21("a", 15, "Jesus perguntou a Simão Pedro:", (t, d) => dois(zum(t, d, 1.02, 1.08), t, 0, { pose: [[0, "maos"], [0.7, "leva"]], fala: [[0, 0], [0.7, 1]] }, { pose: "maos", cara: [[0, "feliz"], [0.8, "surpresa"]] }, { resto: D("joao", 1180, 1240, 1.95, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) })),
  N21("a", 15, "“Simão, filho de João,", (t, d) => pertoJ(t, d, { pose: "noPeito", fala: 1, cara: "feliz" })),
  N21("a", 15, "tu me amas mais do que estes?”", (t, d) => {
    const c = chaves(t, [[0, 440, 780, 1.12], [d, 600, 780, 1.04]]);
    return praia21(c, t, { barco: 0 }) + cam(c, jesus(230, 1270, 2.45, t, { pose: [[0, "maos"], [0.7, "leva"]], fala: 1, cara: "feliz", olhar: 0.7, luz: 0.7 }) + D("pedro", 620, 1285, 2.3, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7 }) + [["tome", 890, 1240, 1.95], ["natanael", 1090, 1235, 1.95], ["tiago", 1290, 1240, 1.95]].map(([n, x, y, s]) => D(n, x, y, s, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 })).join(""));
  }),
  N21("b", 15, "Ele respondeu: “Sim, Senhor,", (t, d) => dois(zum(t, d, 1.04, 1.1), t, 0, { pose: "maos", cara: "feliz" }, { pose: [[0, "peito"], [0.8, "ora"]], cara: "feliz", fala: [[0, 0], [0.7, 1]], cima: 0.3 }), { tr: "funde" }),
  N21("b", 15, "tu sabes que te amo.”", (t, d) => pertoP(t, d, { pose: "noPeito", cara: "riso", fala: [[0, 1], [d - 0.5, 0]] }) + tresBrasas(540, 430, 1.6, t, 1), { som: [[0.4, "batida"], [0.9, "batida"]] }),
  N21("c", 15, "Jesus lhe disse: “Apascenta os meus cordeiros.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return prado21([540, 780, 1.04], t, "dia") + cam(c, P("jesus", 330, 1235, 2.4, t, { pose: "colo21", cara: "riso", fala: [[0, 0], [0.7, 1]], olhar: 0.6, roupa: GLORIA }) + ov("pingo", 330 + 10, 1235 - 172, 2.35, t, { deita: 1, semSombra: 1 }) + D("pedro", 790, 1245, 2.3, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7, cima: -0.2 }) + rebanho(t, [["pinga", 560, 1290, 1.9], ["pingo", 1060, 1280, 1.8, { dir: -1 }], ["pinga", -40, 1280, 1.8], ["pingo", -270, 1240, 1.7], ["pinga", 1300, 1240, 1.7, { dir: -1 }]], { cara: "riso" }));
  }, { tr: "luz", som: [[0.4, "passaros"]] }),
  N21("a", 16, "Jesus lhe perguntou outra vez:", (t, d) => {
    const u = ease(t / d), c = [540, 780, 1.06];
    return praia(c, t, "ouro") + cam(c, pegadas(-400, 280, 1240) + jesus(lerp(330, 430, u), 1245, 2.4, t, { anda: "anda", cara: "feliz", fala: [[0, 0], [0.8, 1]], olhar: 0.7, luz: 0.7 }) + D("pedro", lerp(700, 800, u), 1250, 2.3, t, { anda: "anda", cara: "feliz", olhar: -0.6 }));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  N21("a", 16, "“Simão, filho de João, tu me amas?”", (t, d) => pertoJ(t, d, { pose: [[0, "leva"], [1.2, "noPeito"]], fala: [[0, 1], [d - 0.4, 0]], dir: 1 }, 3.2, 3.35)),
  N21("b", 16, "Ele respondeu: “Sim, Senhor,", (t, d) => {
    const c = zum(t, d, 1.05, 1.12, 560);
    return praia([640, 770, 1.12], t, "ouro") + cam(c, D("pedro", 760, 1290, 2.6, t, { dir: -1, pose: [[0, "peito"], [0.8, "maos"]], cara: "feliz", fala: [[0, 0], [0.7, 1]], olhar: 0.6, cima: 0.2 }) + jesus(230, 1270, 2.4, t, { pose: "maos", cara: "riso", olhar: 0.7, luz: 0.6 }));
  }),
  N21("b", 16, "tu sabes que eu te amo.”", (t, d) => pertoP(t, d, { pose: "ora", cara: "riso", fala: [[0, 1], [d - 0.5, 0]], cima: 0.4 }) + tresBrasas(540, 430, 1.6, t, 2), { som: [[0.4, "batida"], [0.9, "batida"]] }),
  N21("c", 16, "Jesus lhe disse:", (t, d) => dois(zum(t, d, 1.03, 1.09), t, 2, { pose: "acolhe", cara: "riso", fala: [[0, 0], [0.4, 1]] }, { pose: "noPeito", cara: "riso" }, { novo: -1 }), { tr: "funde" }),
  N21("c", 16, "“Apascenta os meus cordeiros.”", (t, d) => {
    const u = t / d, c = vai(t, d, 480, 600, 1.04), x = lerp(420, 640, u);
    return prado21(c, t, "ouro") + cam(c, rebanho(t, [["pingo", x - 230, 1205, 1.8], ["pinga", x - 420, 1200, 1.7], ["mel", x - 640, 1200, 1.6], ["topete", x + 260, 1195, 1.6]], { anda: "anda", cara: "riso" }) + pastorP(x, 1245, 2.35, t, { anda: "anda", olhar: -0.5 }) + rebanho(t, [["pinga", x - 170, 1300, 1.8], ["pingo", x + 230, 1300, 1.9], ["canela", x - 420, 1300, 1.7], ["malha", x + 480, 1300, 1.7]], { anda: "anda", cara: "riso" }));
  }, { tr: "luz", som: [[0.4, "passaros"]] }),
  N21("a", 17, "Jesus lhe perguntou pela terceira vez:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return praia([540, 770, 1.1], t, "ouro") + clarao(300, 800, 700, 0.7) + cam(c, jesus(300, 1275, 2.5, t, { pose: [[0, "maos"], [0.8, "leva"]], fala: [[0, 0], [0.8, 1]], olhar: 0.7, luz: 0.6 }) + D("pedro", 800, 1285, 2.35, t, { dir: -1, pose: "maos", cara: [[0, "feliz"], [1, "surpresa"]], olhar: 0.7 }) + fogo21(550, DEITADO ? 1090 : 1255, 0.7, t, { vazio: 1 }));
  }, { tr: "funde", musica: "noite", som: [[0.6, "vento"]] }),
  N21("a", 17, "“Simão, filho de João, tu me amas?”", (t, d) => pertoJ(t, d, { pose: "noPeito", fala: [[0, 1], [d - 0.4, 0]], cima: -0.2 }, 3.25, 3.45)),
  N21("b", 17, "Pedro ficou triste,", (t, d) => pertoP(t, d, { pose: [[0, "maos"], [0.7, "nosOlhos"]], cara: "triste", lagrima: 1, olhar: [[0, 0.4], [0.8, 0]], cima: [[0, 0.1], [0.8, -0.6]] }), { som: [[0.3, "sombra"]] }),
  N21("b", 17, "porque Jesus lhe perguntou pela terceira vez:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return patio([540, 760, 1.2], t, "noite") + noEscuro(0.35) + clarao(540, 980, 760, 0.7) + cam(c, D("pedro", 540, 1240, 2.35, t, { pose: "abraca", cara: "triste", lagrima: 1, olhar: [[0, 0.5], [1, -0.5]], cima: -0.4 }) + sombraSerena(P("homem", 110, 1240, 2, t, { pose: "maos" }) + P("mulher", 970, 1240, 2, t, { dir: -1, pose: "maos" }) + P("homem2", -190, 1230, 1.9, t, { pose: "maos" }) + P("homem", 1260, 1230, 1.9, t, { dir: -1, pose: "maos", k: 5 })) + g(540, DEITADO ? 1130 : 1275, 1.05, brasas18(t))) + moldura("", 0.35, "m21a");
  }, { tr: "funde", som: [[0.4, "sombra"]] }),
  N21("b", 17, "“Tu me amas?”", (t, d) => dois(zum(t, d, 1.06, 1.14), t, 0, { pose: "acolhe", fala: 1, cara: "feliz", cima: -0.2 }, { pose: "nosOlhos", cara: "triste", lagrima: 1, cima: -0.5 }), { tr: "funde", pausa: 0.5 }),
  N21("c", 17, "E respondeu: “Senhor, tu sabes tudo;", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return praia([600, 770, 1.12], t, "ouro") + cam(c, jesus(270, 1265, 2.45, t, { pose: "leva", cara: "feliz", olhar: 0.7, cima: -0.4, luz: 0.8 }) + D("pedro", 800, 1320, 2.4, t, { dir: -1, ajoelha: 1, pose: [[0, "nosOlhos"], [0.8, "ora"]], cara: "triste", lagrima: 1, fala: [[0, 0], [0.8, 1]], olhar: 0.7, cima: 0.6 }));
  }),
  N21("c", 17, "tu sabes que eu te amo.”", (t, d) => pertoP(t, d, { pose: "noPeito", cara: "riso", lagrima: 1, fala: [[0, 1], [d - 0.5, 0]], cima: 0.6 }, 3.2, 3.45) + tresBrasas(540, 420, 1.6, t, 3), { pausa: 0.5, som: [[0.4, "batida"], [0.9, "batida"], [1.4, "coro"]] }),
  N21("d", 17, "Jesus lhe disse:", (t, d) => {
    const c = zum(t, d, 1.04, 1.1);
    return praia([540, 770, 1.12], t, "ouro") + clarao(500, 760, 900, 0.8) + cam(c, jesus(330, 1265, 2.5, t, { pose: [[0, "maos"], [0.4, "leva"]], cara: "riso", fala: [[0, 0], [0.5, 1]], olhar: 0.7, luz: 0.8 }) + D("pedro", 760, 1275, 2.35, t, { dir: -1, ajoelha: [[0, 1], [0.8, 0]], pose: "noPeito", cara: "riso", lagrima: 1, olhar: 0.7, cima: 0.3 }) + tresBrasas(550, 480, 1.1, t, 3, -1));
  }, { tr: "funde", musica: "gloria" }),
  N21("d", 17, "“Apascenta as minhas ovelhas.", (t, d) => {
    const c = chaves(t, [[0, 540, 830, 1.12], [d, 540, 780, 1]]);
    return colinas(c, t, "ouro") + clarao(540, 620, 1100, 0.8) + raios(540, 620, 1500, t, 30, 0.3) + cam(c, cupula(230, 1050, 0.95), 0.75) + cam(c, trilha + rebanho(t, LUGAR.slice(0, 4), { cara: "riso" }) + pastorP(540, 1235, 2.55, t, { olhar: S(t * 2) * 0.5 }) + rebanho(t, LUGAR.slice(4), { cara: "riso" }));
  }, { tr: "luz", som: [[0.3, "coro"], [1.2, "passaros"]] }),
  N21("a", 18, "Em verdade, em verdade te digo:", (t, d) => pertoJ(t, d, { pose: "maos", fala: [[0, 0], [0.3, 1]], cara: "feliz" }), { tr: "funde" }),
  N21("a", 18, "quando eras mais moço,", (t, d) => {
    const u = t / d, c = vai(t, d, 480, 600, 1.05), x = lerp(330, 660, u);
    return moldura(praia(c, t, "dia") + cam(c, g(1180, 1100, 1.2, barco(t, "", {})) + D("pedro", x, 1245, 2.4, t, { anda: "corre", cara: "riso", olhar: 0.6, roupa: MOCO }) + po21(x - 80, 1245, t)), 0.6, "m21b");
  }, { tr: "luz", som: [[0.3, "passos"], [0.9, "agua"]] }),
  N21("a", 18, "tu mesmo amarravas a tua cintura e ias para onde querias.", (t, d) => {
    const v = t < d * 0.45, u = cl((t - d * 0.45) / (d * 0.55)), c = [540, 780, 1.06];
    return moldura(prado21(c, t, "dia") + cam(c, D("pedro", v ? 400 : lerp(400, 780, u), 1245, 2.45, t, { anda: v ? 0 : "anda", pose: v ? "cinge" : undefined, cara: "riso", olhar: v ? 0.2 : 0.7, cima: v ? -0.4 : 0, roupa: MOCO }) + g(1090, 1260, 1.1, ovelha(t))) + bando(260 + 200 * u, 380, t, 4), 0.6, "m21c");
  }, { som: [[1.3, "passos"]] }),
  N21("a", 18, "Mas, quando fores velho,", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return prado21([540, 780, 1.08], t, "tarde") + clarao(540, 700, 800, 0.6) + cam(c, D("pedro", 520, 1270, 2.55, t, { pose: "cajado21", mao: CAJADO21, cara: "feliz", olhar: [[0, 0.4], [1, 0]], cima: 0.2, roupa: VELHINHO }) + rebanho(t, [["mel", 210, 1290, 1.7], ["pingo", 860, 1290, 1.8, { dir: -1 }], ["vovo", -90, 1260, 1.6], ["topete", 1140, 1260, 1.6, { dir: -1 }]], { cara: "feliz" }));
  }, { tr: "funde", musica: "sereno", som: [[0.3, "vento"]] }),
  N21("a", 18, "estenderás as tuas mãos,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return cam(c, ceu("ouro"), 0.06) + clarao(540, 640, 1300, 1) + raios(540, 640, 1700, t, 30, 0.35) + cam(c, monte(1080, 30, 1.3, "#b98a6a"), 0.6) + cam(c, `<path d="M-900 1190 Q540 1090 2300 1190 V2400 H-900Z" fill="#8a5f56"/>` + sombraSerena(P("idoso", 540, 1190, 2.4, t, { pose: "maosAbertas", cara: "reza", cima: 0.4 })));
  }, { tr: "luz", som: [[0.3, "vento"], [1, "coro"]] }),
  N21("a", 18, "e outro vai te amarrar", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return cam(c, ceu("ouro"), 0.06) + clarao(620, 640, 1200, 0.9) + cam(c, monte(1080, 30, 1.3, "#b98a6a"), 0.6) + cam(c, `<path d="M-900 1200 Q540 1130 2300 1200 V2400 H-900Z" fill="#8a5f56"/>` + sombraSerena(P("idoso", 430, 1215, 2.35, t, { pose: "maos", cara: "reza" }) + P("homem", 850, 1220, 2.35, t, { dir: -1, pose: "oferece" })) + `<path d="M300 1022 Q430 1062 566 1020 L${n1(610 + S(t * 3) * 6)} 1010" stroke="#f3e0b0" stroke-width="17" fill="none" stroke-linecap="round"/>`);
  }, { tr: "funde" }),
  N21("a", 18, "e te levar para onde não queres.”", (t, d) => {
    const u = t / d, c = vai(t, d, 480, 600, 1.02), x = lerp(180, 420, u);
    return cam(c, ceu("tarde"), 0.06) + clarao(980, 620, 1000, 0.9) + cam(c, monte(1060, 40, 1.3, "#b07a62"), 0.5) + cam(c, `<path d="M-900 1200 Q540 1130 2300 1180 V2400 H-900Z" fill="#7d544e"/>` + sombraSerena(P("idoso", x, 1225, 2.2, t, { anda: "anda", pose: "ora", cima: 0.4 }) + P("homem", x + 400, 1220, 2.25, t, { anda: "anda" }))) + clarao(940, 560, 420, 0.8);
  }, { som: [[0.3, "passos"], [1, "passos"]] }),
  N21("a", 19, "Jesus disse isso para mostrar com que morte", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return praia([540, 770, 1.1], t, "tarde") + cam(c, jesus(310, 1270, 2.5, t, { pose: "leva", cara: "feliz", olhar: 0.7, cima: -0.2, luz: 0.7 }) + D("pedro", 780, 1280, 2.35, t, { dir: -1, pose: "noPeito", cara: "triste", olhar: 0.7, cima: 0.3 }));
  }, { tr: "funde" }),
  N21("a", 19, "Pedro ia dar glória a Deus.", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1.08, 1, u)];
    return cam(c, ceu("ouro"), 0.06) + clarao(540, 420, 1500, 1) + raios(540, 340, 1900, t, 34, 0.5) + doAlto(t, 540, u, 1.6) + cam(c, `<path d="M-900 1210 Q540 1040 2300 1210 V2400 H-900Z" fill="#9a7058"/>` + sombraSerena(P("idoso", 540, 1140, 2.1, t, { pose: "alegria", cima: 0.8 })) + vezes(7, (i) => lirio(-300 + i * 280, 1270 + (i % 2) * 26, 1.6))) + bando(260 + 300 * u, 420, t, 5, "#fff");
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  N21("b", 19, "Depois de falar assim,", (t, d) => dois(zum(t, d, 1.04, 1.09), t, 0, { pose: "maos", cara: "feliz" }, { pose: "peito", cara: "feliz", cima: 0.2 }), { tr: "funde" }),
  N21("b", 19, "disse a Pedro: “Segue-me.”", (t, d) => pertoJ(t, d, { pose: [[0, "maos"], [0.5, "acolhe"]], cara: "riso", fala: [[0, 0], [0.5, 1], [d - 0.5, 0]], olhar: [[0, 0.4], [0.6, 0]] }, 3.15, 3.4), { pausa: 0.7, som: [[0.5, "coro"]] }),
];
