// inclui: 1-pecas.js
const A1 = atosA(1);
// Jesus subindo: y0 e y1 são os pés; a nuvem fecha por baixo
const subindoA = (t, x, y, s, o = {}) => clarao(x, y - 150 * s, 430 * s, 1) + raios(x, y - 170 * s, 560 * s, t, 28, 0.5) + P("jesus", x, y, s, t, { voa: 1, pose: "bencao", cara: "feliz", cima: -0.35, roupa: GLORIA, ...o });
const nuvemA = (x, y, s, u, t) => vezes(7, (i) => nuvem(x + (i - 3) * 120 * s - 90 * s + S(t * 0.8 + i) * 12, y + ((i * 37) % 3) * 26 * s, s * u, 1, ["#fffdf6", "#fff4da", "#ffffff"][i % 3]));
const olhamA = (t, l, f = {}) => turmaA(t, l, (i) => ({ cima: 1, olhar: 0.15, cara: varia(i, ["surpresa", "feliz", "riso"]), pose: varia(i, ["maos", "peito", "sombraA"]), ...f }));
const doisA = (t, y, s, o0 = {}, o1 = {}, xs = [230, 850]) => xs.map((x) => clarao(x, y - 150 * s, 330 * s, 0.95) + raios(x, y - 160 * s, 380 * s, t, 22, 0.45)).join("") + [o0, o1].map((o, i) => P("anjo", xs[i], y, s, t, { k: i * 2.4, cara: "feliz", dir: i ? -1 : 1, olhar: 0.5, ...o, roupa: BRILHO[i] })).join("");
const vai18 = (t, d) => [lerp(450, 640, ease(t / d)), 790, 1.05];
const planos = [
  A1("6a", "Os que estavam reunidos lhe perguntavam:", (t, d) => {
    const c = [lerp(470, 580, ease(t / d)), 790, 1.05];
    return olivalA("dia", { x: 900 })(c, t) + cam(c, turmaA(t, [["bartolomeu", 330, 1130, 1.7], ["filipeApostolo", 750, 1130, 1.7], ["mateus", -40, 1130, 1.7], ["judasTadeu", 1100, 1130, 1.7]], { pose: "maos" }) + turmaA(t, [["jesus", 540, 1240, 2.4, { pose: "acolhe", olhar: S(t * 1.6) * 0.6 }], ["simaoZelote", 190, 1260, 2.15, { pose: "maos", fala: 1, cara: "surpresa" }], ["tiago", 890, 1260, 2.15, { pose: "maos" }], ["pedro", 1200, 1240, 2.05], ["joao", -150, 1240, 2.05, { cara: "riso" }]]));
  }, { tr: "luz", musica: "sereno", som: [[0.2, "passaros"]] }),
  A1("6b", "“Senhor, é neste tempo", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 740);
    return olivalA("dia", { x: 760 })(c, t) + cam(c, turmaA(t, [["simaoZelote", 330, 1430, 3.2, { pose: "maos", fala: 1, cara: "surpresa", olhar: 0.6 }], ["tiago", 820, 1430, 3, { pose: "queixo", olhar: 0.6 }], ["tome", -190, 1360, 2.6], ["andre", 1290, 1360, 2.6]]));
  }, { tr: "funde" }),
  A1("6b", "que vais restituir o reino a Israel?”", (t, d) => {
    const c = zum(t, d, 1, 1.08), u = ease(t / 0.7);
    return imaginado(palacio(c, t) + cam(c, clarao(540, 800, 620, 0.8 * u) + raios(540, 720, 700, t, 20, 0.4) + g(540, 1180, 1.5, trono) + g(540, lerp(640, 880, u) + S(t * 2) * 6, 1.9, `<path d="M-46 0 L-52 -62 L-24 -32 L0 -72 L24 -32 L52 -62 L46 0 Q0 -14 -46 0Z" fill="${OURO}" stroke="#b5822a" stroke-width="4"/>`) + turmaA(t, [["homemA", 130, 1250, 2], ["moca1", 950, 1250, 2], ["menino", -170, 1250, 2], ["homemB", 1230, 1240, 2]], { cara: "riso", pose: "alegria" })));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  A1("7a", "Ele lhes respondeu: “Não é para vós conhecer", (t, d) => {
    const c = zum(t, d, 1, 1.08, 540, 730);
    return olivalA("dia", { x: 1100 })(c, t) + cam(c, turmaA(t, [["jesus", 420, 1420, 3.3, { pose: "maos", fala: 1, olhar: [[0, 0.5], [1.4, 0.2], [2.2, 0.6]] }], ["simaoZelote", 900, 1420, 2.7, { pose: "escutaA", olhar: 0.7 }], ["pedro", 1310, 1380, 2.5, { olhar: 0.7 }], ["joao", -210, 1380, 2.5, { olhar: 0.7 }]]));
  }, { tr: "luz" }),
  A1("7a", "os tempos nem os momentos", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 860), a = -0.9 + (t / d) * 1.8;
    return olivalA(t < d * 0.55 ? "dia" : "tarde", { x: 1300 })(c, t) + cam(c, g(540, 1180, 1.7, relogioDeSol(a, 1)) + g(150, 1230, 1.2, passaroA(t, 0)) + g(960, 1240, 1.1, caoA(t, 0, { cima: 0.4 })) + bando(200 + t * 110, 420, t, 5));
  }, { tr: "funde", som: [[0.2, "vento"], [0.7, "passaros"]] }),
  A1("7a", "que o Pai reservou ao seu poder.", (t, d) => {
    const c = zum(t, d, 1, 1.05);
    return cam(c, ceu("noite"), 0.05) + cam(c, viaLactea(t) + estrelas(t, 160, 1500), 0.1) + clarao(540, 330, 1100, 1) + raios(540, 330, 1500, t, 34, 0.5) + clarao(540, 330, 420, 1) + cam(c, g(540, 1010 + S(t * 1.4) * 8, 1, globoA(190, t)));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  A1("8a", "Mas recebereis o poder do Espírito Santo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 760);
    return olivalA("dia", { x: 540, z: 0.5 })(c, t) + clarao(540, 420, 700, 0.8) + cam(c, turmaA(t, [["jesus", 540, 1270, 2.7, { pose: "acolhe", cima: 0.1 }], ["pedro", 100, 1270, 2.2, { cara: "surpresa", cima: 0.5, pose: "maos" }], ["joao", 980, 1270, 2.2, { cara: "riso", cima: 0.5, pose: "peito" }], ["andre", -220, 1250, 2.1, { cima: 0.4 }], ["mateus", 1300, 1250, 2.1, { cima: 0.4 }]]) + pombaDeLuz(540, 310 + S(t * 2) * 8, 0.7, t));
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"]] }),
  A1("8a", "que descerá sobre vós,", (t, d) => {
    const c = [540, lerp(640, 800, ease(t / d)), 1.06];
    return ceuA("ouro", 540, 260, 1000)(c, t) + cam(c, vezes(18, (i) => { const u = cl(t * 0.9 - i * 0.04), x = -260 + i * 94; return clarao(x, lerp(260, 640 + (i % 3) * 50, ease(u)), 70, 0.95) + `<path d="M${x} 230 V${n1(lerp(240, 640 + (i % 3) * 50, ease(u)))}" stroke="#fff3c0" stroke-width="7" opacity=".5"/>`; }) + olhamA(t, [["tiago", 60, 1260, 2.1], ["pedro", 300, 1280, 2.2], ["joao", 540, 1290, 2.2], ["andre", 780, 1280, 2.2], ["tome", 1020, 1260, 2.1], ["bartolomeu", -190, 1250, 2.1], ["judasTadeu", 1270, 1250, 2.1]], { pose: "maos" }));
  }, { tr: "desliza", som: [[0.1, "vento"]] }),
  A1("8a", "e sereis testemunhas em Jerusalém,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return viela(c, t, "dia") + cam(c, turmaA(t, [["pedro", 330, 1235, 2.4, { pose: "maos", fala: 1, cara: "riso", olhar: 0.7 }], ["homemA", 730, 1245, 2.1, { cara: "surpresa", pose: "queixo" }], ["moca2", 980, 1245, 2.1, { cara: "riso", pose: "noPeito" }], ["joao", 40, 1225, 2.1, { cara: "riso", pose: "maos", olhar: 0.6 }], ["avo1", 1250, 1235, 2, {}], ["menina", -230, 1235, 2.1, { pose: "alegria" }]]));
  }, { tr: "desliza", som: [[0.2, "passos"], [0.8, "risada"]] }),
  A1("8a", "em toda a Judeia e Samaria,", (t, d) => {
    const c = vai18(t, d);
    return estrada(c, t, "ouro") + cam(c, andaA(t, [["filipeApostolo", 330, 1240, 2.1], ["andre", 90, 1245, 2.05]], 60, { cara: "riso" }) + turmaA(t, [["moca1", 1080, 1240, 2, { cara: "surpresa", pose: "acena" }], ["menino2", 1300, 1245, 2.1, { pose: "alegria", cara: "riso" }]]) + g(840, 1250, 1.3, ovelha(t)) + g(-230, 1240, 1.3, ovelha(t, 2)));
  }, { tr: "desliza", som: [[0.2, "passos"], [0.8, "passos"]] }),
  A1("8a", "e até os confins da terra.”", (t, d) => {
    const c = DEITADO ? [540, 700, lerp(1, 0.94, ease(t / d))] : zum(t, d, 1.1, 1);
    return ceuA("ouro", 540, 700, 1100)(c, t) + cam(c, g(540, 760, 1, globoA(330, t * 0.8)) + g(540, 760, 1, vezes(7, (i) => { const a = i * 0.9 + t * 0.5; return clarao(C(a) * 250, S(a) * 210, 80, 0.95); })) + [[0, "apolo"], [1, "avo1"], [2, "menino2"], [3, "moca2"], [4, "homemC"], [5, "menina2"]].map(([i, n]) => { const a = -150 + i * 24 + t * 5, r = 326, q = a * PI / 180; return g(540 + C(q) * r, 760 + S(q) * r, 0.82, (n === "apolo" ? at(n, 0, 0, 1, t, { pose: "alegria", cara: "riso" }) : quemA(n, 0, 0, 1, t, { pose: "alegria", cara: "riso" })), a + 90); }).join("") + g(540 - 420 + t * 26, 1180, 1.3, naveA(t)) + g(960 - t * 20, 1200, [-1.1, 1.1], naveA(t + 1, 1, "#f3c98a")) + `<path d="M-1200 1210 Q-1100 1194 -1000 1210 ${vezes(18, () => "t200 0 ")} V2400 H-1200Z" fill="#4a9fc6"/>`);
  }, { tr: "luz", som: [[0.1, "coro"], [0.8, "agua"]] }),
  A1("9a", "Dito isto, enquanto eles olhavam,", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return olivalA("ouro", { x: 540, z: 0.6 })(c, t) + cam(c, turmaA(t, [["jesus", 540, 1230, 2.4, { pose: [[0, "acolhe"], [0.7, "bencao"]], cima: 0.3 }], ["pedro", 170, 1270, 2.05, { cima: 0.4, pose: "maos" }], ["joao", 910, 1270, 2.05, { cima: 0.4, pose: "peito" }], ["tiago", -90, 1250, 2], ["tome", 1180, 1250, 2], ["andre", -330, 1240, 2], ["mateus", 1430, 1240, 2]], { olhar: 0.7, cima: 0.3 }));
  }, { tr: "luz", som: [[0.2, "vento"]] }),
  A1("9a", "foi elevado,", (t, d) => {
    const u = ease(t / (d * 1.1)), c = [540, lerp(820, 640, u), 1.05];
    return olivalA("ouro", { x: 1050 })(c, t) + cam(c, subindoA(t, 540, lerp(1120, 760, u), 1.9) + olhamA(t, [["pedro", 150, 1290, 2.1], ["joao", 930, 1290, 2.1], ["andre", -120, 1270, 2], ["filipeApostolo", 1200, 1270, 2], ["bartolomeu", 420, 1390, 2.1], ["judasTadeu", 680, 1390, 2.1]], { pose: "maos" }));
  }, { som: [[0, "vento"], [0.3, "coro"]] }),
  A1("9a", "e uma nuvem o recebeu", (t, d) => {
    const u = ease(t / d), c = [540, 740, lerp(1.02, 1.1, u)];
    return ceuA("ouro", 540, 520, 1100)(c, t) + cam(c, nuvens(t, 1240, 9, "#ffe9b8", 1.7) + subindoA(t, 540, lerp(1060, 940, u), 2.1) + nuvemA(540, lerp(1180, 960, u), 1.25, 1, t) + nuvemA(-230, 1010, 1, 1, t) + nuvemA(1310, 1010, 1, 1, t));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  A1("9a", "e o ocultou aos seus olhos.", (t, d) => {
    const u = ease(t / (d * 0.75)), c = zum(t, d, 1, 1.05);
    return ceuA("ouro", 540, 420, 1000)(c, t) + cam(c, op(1 - u, g(540, 560 - u * 50, 1, P("jesus", 0, 0, 0.95, t, { voa: 1, pose: "bencao", cara: "feliz", roupa: GLORIA }))) + nuvemA(540, lerp(560, 420, u), 0.9, 1, t) + op(u, clarao(540, 420, 520, 0.7)) + `<path d="M-1200 1160 Q540 1060 2300 1160 V2400 H-1200Z" fill="${CHAO_A.ouro[0]}"/>` + turmaA(t, OS_DOZE.slice(0, 11).map((n, i) => [n, -330 + i * 176, 1245 + (i % 2) * 40, 1.5]), (i) => ({ cima: 1, olhar: 0.1, cara: varia(i, ["surpresa", "feliz"]), pose: varia(i, ["maos", "sombraA", "peito"]) })));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  A1("10a", "Eles continuavam olhando para o céu", (t, d) => {
    const c = [lerp(420, 660, ease(t / d)), 760, 1.08];
    return olivalA("dia", { x: 1500 })(c, t) + cam(c, olhamA(t, [["pedro", 180, 1340, 2.6, { pose: "sombraA" }], ["joao", 560, 1350, 2.6], ["andre", 920, 1340, 2.6], ["tome", -190, 1320, 2.5], ["tiago", 1270, 1320, 2.5]]) + g(735, 1290, 1.25, ovelha(t)) + g(1100, 640 + S(t * 3) * 14, 0.8, ave(t, "#fff", 1)));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  A1("10a", "enquanto ele subia,", (t, d) => {
    const c = [540, lerp(760, 640, ease(t / d)), 1.03];
    return ceuA("dia", 540, 360, 1000)(c, t) + cam(c, nuvemA(540, 400 - t * 26, 0.8, 1, t) + clarao(540, 380 - t * 26, 420, 0.9) + bando(260 + t * 130, 700, t, 6, "#fff") + g(1010, 1010, 1.5, oliveira15(t, 2, OLIVA_A.dia)) + g(40, 1010, 1.5, oliveira15(t, 4, OLIVA_A.dia)) + g(-300, 1010, 1.4, oliveira15(t, 1, OLIVA_A.dia)) + g(1360, 1010, 1.4, oliveira15(t, 3, OLIVA_A.dia)) + `<path d="M-1200 1010 Q540 940 2300 1010 V2400 H-1200Z" fill="${CHAO_A.dia[0]}"/>` + vezes(11, (i) => gentA(-30 + i * 114, 1190 + (i % 2) * 50, 2, i * 3 + 1, t, { bracos: 0.3 })));
  }, { som: [[0.2, "passaros"]] }),
  A1("10a", "quando dois homens vestidos de branco", (t, d) => {
    const c = zum(t, d, 1, 1.09, 540, 760), u = ease((t - 0.2) / 0.7);
    return olivalA("dia", { x: 540, z: 0.62 })(c, t) + cam(c, op(u, doisA(t, 1250, 2.55, { pose: [[0, "peito"], [1.1, "acolhe"]] }, { pose: [[0, "peito"], [1.3, "acena"]] }, [270, 810])));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  A1("10a", "se puseram ao lado deles", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), v = t > 0.8;
    return olivalA("dia", { x: 540, z: 0.62 })(c, t) + cam(c, doisA(t, 1230, 2.1, { pose: "peito" }, { pose: "peito" }, [40, 1040]) + turmaA(t, [["pedro", 400, 1290, 2.3], ["joao", 700, 1290, 2.2], ["tiago", -280, 1260, 2.1], ["andre", 1370, 1260, 2.1]], (i, n, x) => ({ dir: x < 540 ? (i === 0 ? -1 : 1) : (i === 1 ? 1 : -1), cara: "surpresa", cima: v ? 0.1 : 1, olhar: v ? 0.8 : 0.1, pose: v ? "pasmoA" : "maos" })) + g(550, 1310, 1, passaroA(t, 0)));
  }, { som: [[0.8, "estouro"]] }),
  A1("11a", "e lhes disseram: “Homens da Galileia,", (t, d) => {
    const c = zum(t, d, 1, 1.08, 540, 730);
    return olivalA("dia", { x: 1080 })(c, t) + cam(c, doisA(t, 1410, 3, { pose: "maos", fala: 1 }, { pose: "peito", olhar: 0.3 }, [340, 830]) + at("bartolomeu", -170, 1370, 2.5, t, { olhar: 0.7, cara: "surpresa" }) + at("tome", 1310, 1370, 2.5, t, { dir: -1, olhar: 0.7, cara: "surpresa" }));
  }, { tr: "funde" }),
  A1("11a", "por que estais olhando para o céu?", (t, d) => {
    const c = zum(t, d, 1.03, 1.1, 540, 760), v = t > 1.1;
    return olivalA("dia", { x: 1400 })(c, t) + cam(c, turmaA(t, [["pedro", 330, 1380, 2.9], ["tiago", 800, 1380, 2.8], ["simaoZelote", -130, 1340, 2.5], ["mateus", 1240, 1340, 2.5]], (i) => ({ cima: v ? 0 : 1, olhar: v ? (i % 2 ? 0.8 : 0.7) : 0.1, cara: v ? "riso" : "surpresa", pose: v ? "peito" : "sombraA" })) + g(560, 1300, 1.2, caoA(t, 0, { cima: v ? 0 : 1, lingua: 1 })));
  }, { som: [[1.1, "risada"]] }),
  A1("11a", "Este Jesus, que foi separado de vós e elevado ao céu,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return ceuA("ouro", 540, 380, 1100)(c, t) + cam(c, subindoA(t, 540, 690 - t * 16, 1.1) + nuvemA(540, 750, 0.7, 1, t) + `<path d="M-1200 1130 Q540 1050 2300 1130 V2400 H-1200Z" fill="${CHAO_A.ouro[0]}"/>` + doisA(t, 1270, 2.2, { pose: "apontaAlto", cima: 0.7, fala: 1 }, { pose: "apontaAlto", cima: 0.7 }, [130, 950]) + g(-330, 1130, 1.6, oliveira15(t, 1, OLIVA_A.ouro)) + g(1420, 1130, 1.6, oliveira15(t, 3, OLIVA_A.ouro)));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  A1("11a", "virá do mesmo modo", (t, d) => {
    const u = ease(t / d), c = [540, 740, lerp(1, 1.1, u)], y = lerp(900, 1010, u), s = lerp(1.9, 2.5, u);
    return ceuA("ouro", 540, 560, 1300)(c, t) + cam(c, [-270, 30, 1050, 1350].map((x, i) => op(0.9, g(x, 900 + (i % 2) * 40 + S(t * 2 + i) * 10, 1, P("anjo", 0, 0, 1.35, t, { voa: 1, k: i, dir: x < 540 ? 1 : -1, pose: "ora", cara: "feliz", olhar: 0.5 })))).join("") + subindoA(t, 540, y, s, { pose: "acolhe" }) + nuvemA(540, y + 60, 1.4, 1, t) + nuvens(t, 1230, 9, "#fff6e0", 1.8));
  }, { tr: "luz", som: [[0, "coro"], [0.4, "vento"]] }),
  A1("11a", "como o vistes ir para o céu.”", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return olivalA("ouro", { x: 540, z: 0.6 })(c, t) + clarao(540, 420, 700, 0.8) + cam(c, turmaA(t, [["pedro", 390, 1280, 2.4, { pose: "alegria" }], ["joao", 700, 1290, 2.4, { pose: "peito" }], ["andre", 90, 1260, 2.2, { pose: "maos" }], ["tiago", 1000, 1260, 2.2, { pose: "ora" }], ["filipeApostolo", -210, 1250, 2.1, { pose: "peito" }], ["judasTadeu", 1290, 1250, 2.1, { pose: "maos" }]], { cara: "riso", cima: 0.8, olhar: 0.2 }) + borboletas(t, 3, 60, 520));
  }, { tr: "funde", som: [[0.2, "risada"], [0.5, "coro"]] }),
];
