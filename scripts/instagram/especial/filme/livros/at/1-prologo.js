// inclui: 1-pecas.js
const A1 = atosA(1);
const mesaLucas = (t, extra = "") => g(540, 1130, 1.12, mesa(330, "")) + g(330, 1096, 1.1, lamparina(t)) + extra;
const lucasEscreve = (t, x, o = {}) => at("lucas", x, 1130, 2.35, t, { pose: "escreve", cara: "feliz", cima: [[0, -0.6], [1.6, -0.2]], olhar: [[0, -0.2], [1.4, 0.4]], ...o });
const ONZE_A = OS_DOZE.slice(0, 11);
const planos = [
  A1("1a", "No meu primeiro relato, ó Teófilo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 560, 760);
    return estudoA(c, t) + cam(c, lucasEscreve(t, 540) + mesaLucas(t, g(560, 1078, 0.82, rolo(t, 1, 1, 5)) + g(770, 1096, 1.3, rolinhoA("#f8ecc9", "#3f7480"))) + g(598 + S(t * 9) * 8 + (t * 26) % 60, 1046, 0.8, penaA) + g(930, 1230, 1.25, gatoA(t, 1, { dorme: t < 1.3 })));
  }, { tr: "luz", musica: "sereno", som: [[0.3, "papel"], [1.2, "passaros"]] }),
  A1("1a", "falei de todas as coisas", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return casaDentro(c, t) + cam(c, clarao(540, 900, 520, 0.6) + quemA("teofilo", 540, 1230, 2.5, t, { pose: "segura28", cara: [[0, "surpresa"], [0.9, "riso"]], olhar: [[0, -0.4], [0.9, 0.4]], cima: -0.5 }) + g(540, 1010 + S(t * 2) * 4, 1.05, rolo(t, 1, ease(t / 0.7), 6)) + turmaA(t, [["menina", 150, 1240, 2.2, { pose: "alegria", cima: 0.4 }], ["menino", 930, 1240, 2.2, { pose: "maos", cara: "surpresa", cima: 0.3 }], ["moca1", -230, 1225, 2.05, { pose: "peito" }], ["avoh", 1290, 1225, 2.05, { pose: "queixo" }]]));
  }, { tr: "desliza", som: [[0.2, "papel"]] }),
  A1("1a", "que Jesus começou a fazer", lembraA((t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.5) / 0.6);
    return vila(c, t, "ouro") + cam(c, clarao(540, 850, 560, 0.7) + J(330, 1240, 2.4, t, { pose: [[0, "estende"], [1, "acolhe"]], cara: "feliz", olhar: 0.6, cima: -0.2 }) + quemA("menino2", 690, 1250 - 40 * Math.abs(S(t * 6)) * u, 2.5, t, { dir: -1, pose: u > 0.5 ? "alegria" : "peito", cara: u > 0.5 ? "riso" : "triste", olhar: 0.5, cima: 0.4 }) + turmaA(t, [["moca1", 950, 1235, 2.1, { pose: "noPeito", cara: [[0, "surpresa"], [1, "riso"]] }], ["pedro", 60, 1225, 2.05, { cara: "riso", pose: "maos" }], ["joao", -220, 1225, 2], ["homemA", 1270, 1225, 2, { pose: "ora" }]]));
  }), { tr: "luz", som: [[0.7, "risada"]] }),
  A1("1a", "e a ensinar,", lembraA((t, d) => {
    const c = zum(t, d, 1.08, 1);
    return olivalA("dia", { x: 1500 })(c, t) + cam(c, g(540, 1130, 1.1, pedra(1.3)) + J(540, 1050, 2, t, { pose: "prega", cara: "feliz", olhar: S(t * 1.6) * 0.7, cima: -0.2 }) + povoA(t, 1200, 1.7, 16) + povoA(t, 1310, 2.1, 13) + g(900, 1000, 1, ave(t, "#fff", 1)));
  }), { som: [[0.2, "passaros"]] }),
  A1("2a", "até o dia em que subiu ao céu,", (t, d) => {
    const c = [540, lerp(820, 700, ease(t / d)), 1.05];
    return ceuA("ouro", 540, 300, 1100)(c, t) + cam(c, clarao(540, lerp(560, 400, t / d), 420, 0.8) + g(540, lerp(690, 520, t / d), 1, P("jesus", 0, 0, 1.15, t, { voa: 1, pose: "bencao", cara: "feliz", cima: -0.3, roupa: GLORIA })) + nuvens(t, 1000, 9, "#fff6e2", 1.8) + `<path d="M-1200 1150 Q540 1060 2300 1150 V2400 H-1200Z" fill="${CHAO_A.ouro[0]}"/>` + vezes(11, (i) => gentA(90 + i * 90, 1225 + (i % 2) * 40, 1.9, i * 3 + 1, t, { bracos: 0.4 })));
  }, { tr: "luz", som: [[0.1, "vento"], [0.6, "coro"]] }),
  A1("2a", "depois de ter dado instruções, pelo Espírito Santo,", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return quartoA(0)(c, t) + cam(c, doAlto(t, 540, 0.8) + turmaA(t, [["jesus", 540, 1235, 2.45, { pose: "contaA", olhar: S(t * 1.5) * 0.7 }], ["pedro", 190, 1250, 2.15, { pose: "escutaA", olhar: 0.7 }], ["joao", 890, 1250, 2.15, { pose: "maos", olhar: 0.7 }], ["andre", -140, 1235, 2.05, { pose: "queixo", olhar: 0.7 }], ["tiago", 1210, 1235, 2.05, { pose: "escutaA", olhar: 0.7 }]]) + pombaDeLuz(540, 380 + S(t * 2) * 8, 0.62, t));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  A1("2a", "aos apóstolos que escolhera.", (t, d) => {
    const c = [lerp(330, 760, ease(t / d)), 790, 1.12];
    return olivalA("ouro", { x: 1400 })(c, t) + cam(c, turmaA(t, ONZE_A.map((n, i) => [n, -330 + i * 176, i % 2 ? 1110 : 1250, i % 2 ? 1.65 : 2]).sort((a, b) => a[2] - b[2]), (i) => ({ cara: i % 3 ? "feliz" : "riso", olhar: S(t + i) * 0.5, pose: varia(i, ["maos", "peito", "parado", "acena"]) })));
  }, { som: [[0.3, "risada"]] }),
  A1("3a", "A eles também se mostrou vivo depois da sua Paixão,", (t, d) => {
    const c = zum(t, d, 1, 1.09), u = ease((t - 0.5) / 0.9);
    return horto(c, t, "ouro", { tumulo: [960, 1150, 1.05, 1, 0.9], cruz: 90, flor: 1 }) + cam(c, op(u, jesus(500, 1245, 2.5, t, { pose: [[0, "peito"], [1.2, "acolhe"]], olhar: 0.1 })) + g(880, 1240, 1.2, passaroA(t, 1)));
  }, { tr: "luz", som: [[0.1, "passaros"], [0.7, "coro"]] }),
  A1("3a", "com muitas provas,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 760);
    return quartoA(1, { noite: 1, breu: 0.25 })(c, t) + cam(c, turmaA(t, [["jesus", 360, 1330, 2.95, { pose: "segura28", olhar: 0.6, cima: -0.2 }], ["tome", 800, 1340, 2.85, { pose: [[0, "pasmoA"], [0.8, "noPeito"]], cara: [[0, "surpresa"], [0.8, "riso"]], olhar: 0.7 }], ["pedro", 1230, 1290, 2.4, { cara: "riso", pose: "maos" }], ["joao", -110, 1290, 2.4, { pose: "peito", cara: "riso" }]]) + [-40, 40].map((q) => clarao(360 + q * 2.95, 1330 - 118 * 2.95, 62 * (1 + 0.1 * S(t * 3)), 1)).join(""));
  }, { tr: "funde" }),
  A1("3a", "aparecendo-lhes durante quarenta dias", (t, d) => {
    const c = zum(t, d, 1, 1.05), q = (t / d) * 3.2, dia = 0.5 + 0.5 * C(q * 2 * PI), a = q * 2 * PI - PI / 2;
    return cam(c, ceu("noite"), 0.05) + estrelas(t, 90, 800) + op(dia, cam(c, ceu("dia"), 0.05)) + clarao(540 + C(a) * 620, 900 + S(a) * 560, 260, 0.9) + `<circle cx="${n1(540 + C(a) * 620)}" cy="${n1(900 + S(a) * 560)}" r="70" fill="#fff1b0"/><circle cx="${n1(540 - C(a) * 620)}" cy="${n1(900 - S(a) * 560)}" r="56" fill="#f3f0e6"/>` + cam(c, `<path d="M-1200 960 H2300 V1160 H-1200Z" fill="#4f9fc4"/>${vezes(16, (i) => `<path d="M${n1(((sem(i) * 2900 + t * 40) % 2900) - 900)} ${n1(985 + sem(i + 9) * 120)} q30 -8 60 0" stroke="#fff6d2" stroke-opacity=".6" stroke-width="6" fill="none"/>`)}<path d="M-1200 1130 Q540 1090 2300 1130 V2400 H-1200Z" fill="#e8d09a"/>`) + multiplica("#5a62a8", 0.5 * (1 - dia)) + cam(c, andaA(t, [["jesus", 560, 1240, 2.2], ["joao", 300, 1250, 2], ["pedro", 830, 1250, 2, { dir: -1, anda: 0, pose: "maos" }], ["andre", 40, 1235, 1.9], ["tiago", -210, 1235, 1.9], ["mateus", 1080, 1235, 1.9, { dir: -1, anda: 0, pose: "peito" }]], 12, { cara: "riso" }));
  }, { tr: "luz", som: [[0.1, "passaros"], [1.1, "vento"]] }),
  A1("3a", "e falando-lhes do Reino de Deus.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = pop(t, 0.3, 0.6);
    return monteDaGalileia(c, t, "ouro", { luz: 0.5 }) + cam(c, turmaA(t, [["jesus", 540, 1250, 2.4, { pose: "apontaAlto", cima: 0.3, olhar: 0.2 }], ["pedro", 170, 1260, 2.1, { cara: "surpresa", pose: "maos", cima: 0.7, olhar: 0.4 }], ["joao", 900, 1260, 2.1, { cara: "riso", pose: "peito", cima: 0.7, olhar: 0.4 }], ["tome", -170, 1240, 2, { cima: 0.6 }], ["filipeApostolo", 1240, 1240, 2, { cima: 0.6 }]]) + (u > 0 ? g(540, 470, 1, clarao(0, -60, 470 * u, 1) + g(0, 0, 0.5 * u, jerusA("ouro")) + raios(0, -80, 520 * u, t, 24, 0.5)) + vezes(7, (i) => nuvem(-160 + i * 200 + S(t * 0.6 + i) * 12, 482, 0.62, 1, "#fff8e8")) : ""));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  A1("4a", "Estando à mesa com eles,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800);
    return quartoA(3)(c, t) + cam(c, turmaA(t, [["jesus", 540, 1140, 2.3, { pose: "pegaA", olhar: [[0, -0.5], [1, 0.5]], cima: -0.2 }], ["pedro", 170, 1150, 2.1, { cara: "riso", pose: "pegaA" }], ["joao", 900, 1150, 2.1, { cara: "riso", pose: "maos" }], ["mateus", -170, 1140, 2.05], ["bartolomeu", 1250, 1140, 2.05]]) + g(540, 1130, 1, mesa(860, g(-560, -44, 1, paes(2)) + g(-240, -46, 1.3, peixe(1)) + g(60, -44, 1, paes(3)) + g(330, -46, 1.3, peixe(1, "#c9a05a")) + g(620, -40, 0.9, cesto(vezes(4, (i) => `<circle cx="${-48 + i * 32}" cy="${-44 - (i % 2) * 12}" r="20" fill="#8a4a7a"/>`), 0.8)))) + g(860, 1262, 1.05, gatoA(t, 2, { cima: 1 })));
  }, { tr: "funde", som: [[0.4, "risada"]] }),
  A1("4a", "ordenou-lhes que não saíssem de Jerusalém,", (t, d) => {
    const c = zum(t, d, 1, 1.1, 560, 740);
    return ret("#d9b98a") + cam(c, `<rect x="-900" y="-400" width="2900" height="1560" fill="#e2c496"/><clipPath id="jan-a"><path d="M60 940 V480 Q540 160 1020 480 V940Z"/></clipPath><g clip-path="url(#jan-a)">${ceu("tarde")}${nuvensA(t, "tarde")}${g(560, 960, 0.78, jerusA("tarde", 1))}</g><path d="M60 940 V480 Q540 160 1020 480 V940Z" fill="none" stroke="#8a5a34" stroke-width="26"/><path d="M20 948 H1060" stroke="#8a5a34" stroke-width="34" stroke-linecap="round"/><path d="M-1200 1140 H2300 V2400 H-1200Z" fill="#a9764a"/>` + turmaA(t, [["jesus", 200, 1290, 2.5, { pose: "aponta", olhar: [[0, 0.7], [1.2, 0.3]] }], ["pedro", 900, 1300, 2.2, { pose: [[0, "maos"], [1.2, "peito"]], cara: "serio", olhar: 0.6 }], ["andre", 1230, 1270, 2.2], ["simaoZelote", -210, 1270, 2.3]]));
  }, { som: [[0.3, "vento"]] }),
  A1("4a", "mas que esperassem a promessa do Pai,", (t, d) => {
    const c = [540, lerp(860, 760, ease(t / d)), 1.06];
    return quartoA(0)(c, t) + multiplica("#6a5a90", 0.25) + cam(c, doAlto(t, 540, ease(t / 0.8), 1.3) + turmaA(t, [["joao", 540, 1260, 2.3], ["pedro", 200, 1250, 2.2], ["tiago", 880, 1250, 2.2], ["andre", -140, 1235, 2.1], ["judasTadeu", 1220, 1235, 2.1]], (i) => ({ cara: varia(i, ["riso", "surpresa", "feliz"]), cima: 1, olhar: 0.1, pose: varia(i, ["pasmoA", "maos", "peito"]) })));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  A1("4b", "“aquela que ouvistes”, disse ele, “da minha boca.", (t, d) => {
    const c = zum(t, d, 1, 1.08, 540, 720);
    return quartoA(2)(c, t) + cam(c, jesus(560, 1500, 3.8, t, { pose: "maos", fala: 1, olhar: [[0, -0.4], [1.4, 0.4]] }) + at("joao", -80, 1430, 2.9, t, { olhar: 0.8, cara: "feliz", pose: "escutaA" }) + at("pedro", 1240, 1430, 2.9, t, { dir: -1, olhar: 0.8, cara: "feliz", pose: "escutaA" }));
  }, { tr: "funde" }),
  A1("5a", "Porque João batizou com água,", lembraA((t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return jordao(c, t, "dia") + cam(c, quemA("homemB", 690, 1270, 2.1, t, { dir: -1, cara: "reza", pose: "ora", inclina: -8 }) + quemA("batista", 390, 1240, 2.35, t, { pose: "batiza28", mao: conchaD, cara: "feliz", olhar: 0.6 }) + gotas(660, 700, 900, 80, t, 12) + rio(t, 1130) + turmaA(t, [["moca1", 1010, 1120, 1.6, { pose: "ora" }], ["avoh", 1220, 1130, 1.6], ["homemC", 40, 1120, 1.6, { pose: "peito" }], ["menino", -170, 1130, 1.8, { pose: "alegria" }]]));
  }, 0.6), { tr: "luz", som: [[0.2, "agua"]] }),
  A1("5a", "mas vós sereis batizados no Espírito Santo,", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return ceuA("ouro", 540, 480, 1000)(c, t) + cam(c, vezes(26, (i) => { const u = (t * 0.45 + sem(i)) % 1; return clarao(-300 + sem(i + 3) * 1700, 420 + u * 760, 46, 0.9 * S(u * PI)); }) + pombaDeLuz(540, 480 + S(t * 2) * 12, 1.25, t) + turmaA(t, [["pedro", 200, 1260, 2.1], ["joao", 430, 1280, 2.1], ["andre", 660, 1280, 2.1], ["tiago", 890, 1260, 2.1], ["tome", -60, 1250, 2], ["mateus", 1140, 1250, 2], ["bartolomeu", -300, 1240, 2], ["filipeApostolo", 1380, 1240, 2]], (i) => ({ cara: i % 2 ? "riso" : "surpresa", cima: 0.9, olhar: 0.2, pose: varia(i, ["maos", "peito", "pasmoA"]) })));
  }, { tr: "luz", som: [[0.1, "vento"], [0.6, "coro"]] }),
  A1("5a", "não muito depois destes dias.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 760);
    return quartoA(1)(c, t) + cam(c, at("pedro", 330, 1400, 3.1, t, { cara: [[0, "surpresa"], [0.7, "riso"]], olhar: [[0, 0], [0.6, 0.7]], pose: [[0, "pasmoA"], [0.7, "abraca"]] }) + at("joao", 790, 1410, 3, t, { dir: -1, cara: "riso", olhar: 0.7, pose: [[0, "maos"], [0.5, "alegria"]] }) + at("andre", 1260, 1350, 2.6, t, { dir: -1, olhar: 0.6, cara: "riso" }) + at("tiago", -190, 1350, 2.6, t, { olhar: 0.6, cara: "riso" }));
  }, { tr: "funde", som: [[0.6, "risada"]] }),
];
