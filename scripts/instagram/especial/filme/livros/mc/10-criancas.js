// inclui: 10-pecas.js
const BRINCAM = [["menino", {}], ["menina", {}], ["menino2", {}], ["menina2", {}], ["menino", { tunica: "#7a9ad0", manto: "#7a9ad0", pele: 2, cabelo: "#17100a", faixa: "#4a6aa0" }], ["menina", { tunica: "#f0a04a", manto: "#f0a04a", pele: 4, cabelo: "#17100a", faixa: "#a8642a" }]];
const cr = (i, x, y, s, t, o = {}) => P(BRINCAM[i][0], x, y, s, t, { k: i * 2.3 + 1, cara: "riso", ...o, roupa: BRINCAM[i][1] });
const cavalinho = `<path d="M0 0 L-150 60" stroke="#8a5a34" stroke-width="13" stroke-linecap="round"/><path d="M-10 14 Q-20 -40 16 -60 L26 -84 L36 -56 Q70 -36 66 -14 L36 -16 Q30 10 -10 14Z" fill="#c98a4a"/><circle cx="34" cy="-42" r="5" fill="${TINTA}"/><path d="M-12 4 Q-34 -40 8 -64" stroke="#6b4426" stroke-width="9" fill="none"/>`;
const pipa = (t) => `<path d="M0 -60 L44 0 L0 70 L-44 0Z" fill="#e2583e"/><path d="M0 -60 L44 0 L0 0Z M0 70 L-44 0 L0 0Z" fill="#f6c95c"/><path d="M0 70 Q${n1(S(t * 5) * 30)} 120 0 160 T${n1(S(t * 5 + 1) * 24)} 250" stroke="#fff" stroke-width="6" fill="none"/>`;

const planos = [
  V10(1, 13, "Traziam-lhe crianças", (t, d) => {
    const u = t / d, x = lerp(140, 430, u), c = [lerp(480, 560, u), 780, 1];
    return estrada(c, t) + cam(c, g(1040, 1130, 1.7, arvore(t, 1)) + P("mulher", x - 330, 1185, 1.95, t, { anda: "anda", cara: "riso", olhar: 0.7, colo: { acordado: 1 } }) + P("homem2", x - 40, 1190, 2.05, t, { anda: "anda", pose: "ergue", cara: "riso", olhar: 0.5 }) + g(x - 40, 562 - Math.abs(S(t * 8.5)) * 14, 1.42, boneco({ tipo: "menino2", pose: "abre", cara: "riso", olhar: 0.5, voa: 1, k: 3, tomba: S(t * 5) * 7 }, t)) + P("idosa", x + 250, 1195, 1.9, t, { anda: "anda", pose: "estende", cara: "riso", olhar: 0.6 }) + cr(1, x + 440, 1235, 2, t, { anda: "corre" }) + cr(0, x - 200, 1260, 2.05, t, { anda: "corre", pose: "oferece", mao: g(0, 0, 0.8, cavalinho) }) + g(x + 610, 1250 - Math.abs(S(t * 8)) * 24, 1.05, cabra(t, 1, { anda: 1 }))) + bando(900 - t * 90, 400, t, 4, "#fff");
  }, { tr: "luz", musica: "caminho", som: [[0.1, "passos"], [0.8, "risada"]] }),
  V10(1, 13, "para que as tocasse,", (t, d) => {
    const c = chaves(t, [[0, 540, 790, 1], [d, 520, 800, 1.14]]), u = ease(t / 0.9);
    return estrada(c, t) + cam(c, clarao(820, 840, 460, 0.55) + P("jesus", 850, 1200, 2.4, t, { dir: -1, pose: [[0, "maos"], [0.9, "oferece"]], cara: "riso", olhar: 0.7, cima: -0.2 }) + P("mulher", lerp(-60, 330, u), 1205, 2.1, t, { anda: u < 0.96 ? "anda" : 0, pose: "oferece", cara: "riso", olhar: 0.7 }) + g(lerp(-60, 330, u) + 215, 1010 + S(t * 3) * 6, 1.6, vira(nenem(t, { acordado: 1, manta: "#ffd9a0", pele: PELE[0] }))) + cr(3, lerp(-200, 130, u), 1260, 2.1, t, { anda: u < 0.96 ? "corre" : 0, pose: u < 0.96 ? undefined : "alegria", olhar: 0.7, cima: 0.5 }));
  }, { som: [[0.8, "risada"]] }),
  V10(1, 13, "mas os discípulos repreendiam os que as traziam.", (t, d) => {
    const c = chaves(t, [[0, 640, 790, 1.12], [d, 520, 790, 1]]), h = d * 0.35, u = ease((t - h) / 0.4);
    return estrada(c, t) + cam(c, ap("andre", 890, 1185, 2.05, t, { dir: -1, pose: "nega", fala: 1, cara: "serio", olhar: 0.7 }) + ap("pedro", 660, 1210, 2.2, t, { dir: -1, pose: [[0, "abre"], [h, "nega"]], fala: 1, cara: "bravo", olhar: 0.7, cima: -0.2 }) + ap("tiago", 1080, 1210, 2, t, { dir: -1, pose: "cruza", cara: "serio", olhar: 0.7 }) + P("mulher", 170 - 60 * u, 1195, 2, t, { pose: "maos", cara: [[0, "surpresa"], [h, "triste"]], olhar: 0.7, colo: { acordado: 1 } }) + cr(0, 360 - 50 * u, 1255, 2.1, t, { cara: [[0, "surpresa"], [h, "triste"]], pose: "peito", olhar: 0.7, cima: 0.7 }) + cr(3, -60 - 40 * u, 1255, 2, t, { cara: "triste", pose: "maos", olhar: 0.7, cima: 0.6 }) + g(470, 1290, 1.15, galinha(t, 0, { corre: 1, susto: 1 })));
  }, { tr: "desliza", som: [[0.2, "batida"], [1.2, "batida"]] }),
  V10(2, 14, "Vendo isso, Jesus ficou muito indignado", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1], [d * 0.4, 540, 780, 1], [d, 620, 770, 1.22]]), h = d * 0.35;
    return estrada(c, t) + cam(c, ap("pedro", 200, 1190, 2, t, { dir: -1, pose: "abre", cara: "serio", olhar: [[0, 0.6], [h + 0.4, -0.7]] }) + cr(2, 20, 1255, 2, t, { cara: "triste", olhar: 0.6, cima: 0.6 }) + clarao(690, 760, 560, 0.5) + P("jesus", 690, 1225, 2.7, t, { dir: -1, pose: [[0, "parado"], [h, "peito"]], cara: [[0, "surpresa"], [h, "bravo"]], olhar: 0.7, inclina: [[0, 0], [h + 0.3, 4]] }));
  }, { tr: "funde", som: [[0.9, "sombra"]] }),
  V10(2, 14, "e lhes disse:", (t, d) => estrada([540, 750, 1.35], t) + clarao(540, 740, 760, 0.5) + ap("pedro", 110, 1440, 2.5, t, { pose: "boca", cara: "surpresa", olhar: 0.8, cima: 0.2 }) + ap("tiago", 980, 1440, 2.5, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.8, cima: 0.2 }) + P("jesus", 540, 1470, 3.2, t, { pose: [[0, "peito"], [0.4, "oferece"]], fala: 1, cara: "serio", olhar: [[0, -0.7], [0.6, 0.7]] })),
  V10(3, 14, "“Deixai vir a mim as crianças", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.1], [d, 540, 790, 1]]), u = sai(t / (d * 0.8)), a = u < 0.95, l = [[0, 150, 1235], [3, 330, 1265], [1, 760, 1265], [2, 930, 1235], [4, -20, 1200], [5, 1090, 1200]];
    return estrada(c, t, "ouro") + g(lerp(40, 200, t / d), 400 + S(t * 3) * 20, 0.95, pipa(t), 14) + cam(c, clarao(540, 860, 620, 0.9) + raios(540, 820, 900, t, 22, 0.4) + P("jesus", 540, 1190, 2.45, t, { pose: "abre", fala: 1, cara: "riso", olhar: S(t * 2.4) * 0.6, cima: -0.4 }) + l.map(([i, x, y], j) => { const e = x < 540 ? 1 : -1; return cr(i, x - e * 720 * (1 - u), y, 2.05, t, { dir: e, anda: a ? "corre" : 0, pose: a ? undefined : "alegria", olhar: 0.6, cima: 0.4 }) + (a ? passada(x - e * 720 * (1 - u) - e * 60, y - 10, t, e) : ""); }).join(""));
  }, { tr: "luz", musica: "gloria", som: [[0.1, "passos"], [0.6, "risada"]] }),
  V10(3, 14, "e não as impeçais,", (t, d) => {
    const u = ease((t - 0.35) / 0.5), c = [540, 790, 1.06];
    return estrada(c, t, "ouro") + cam(c, clarao(540, 860, 400, 0.6) + P("jesus", 540, 1150, 2, t, { pose: "abre", cara: "riso", olhar: -0.4 }) + ap("andre", 250 - 170 * u, 1215, 2.15, t, { dir: -1, pose: u > 0.3 ? "abre" : "cruza", cara: [[0, "serio"], [0.5, "surpresa"]], olhar: -0.5, tomba: 8 * u }) + ap("pedro", 800 + 170 * u, 1215, 2.15, t, { pose: u > 0.3 ? "abre" : "cruza", cara: [[0, "serio"], [0.5, "surpresa"]], olhar: -0.5, tomba: 8 * u }) + cr(2, lerp(520, 420, u), lerp(1420, 1250, u), 2, t, { anda: "corre", pose: "alegria", cima: 0.6 }) + cr(1, lerp(600, 670, u), lerp(1460, 1260, u), 2, t, { anda: "corre", pose: "alegria", cima: 0.6 }));
  }, { som: [[0.4, "risada"]] }),
  V10(3, 14, "porque o Reino de Deus", (t, d) => {
    const c = [540, 780, lerp(1.12, 1, t / d)], l = [[0, 170, 1210], [5, 380, 1240], [2, 690, 1240], [3, 910, 1210]];
    return nuvemDoCeu(c, t) + cam(c, g(540, 1130, 1.15, `<path d="M-250 0 V-420 Q-250 -640 0 -650 Q250 -640 250 -420 V0Z" fill="#fff8e2"/><path d="M-250 0 V-420 Q-250 -640 0 -650 Q250 -640 250 -420 V0" fill="none" stroke="${OURO}" stroke-width="34"/>`) + clarao(540, 820, 520, 1) + raios(540, 820, 700, t, 20, 0.6) + l.map(([i, x, y], j) => cr(i, x, y - 40 * Math.abs(S(t * 5 + j)), 2, t, { dir: x < 540 ? 1 : -1, pose: j % 2 ? "alegria" : "maos", cara: j % 2 ? "riso" : "surpresa", olhar: 0.6, cima: 0.6 })).join("")) + faiscas(540, 700, t, 0.3, 20, 520);
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  V10(3, 14, "é dos que são como elas.", (t, d) => {
    const a = t * 1.7, c = [540, 790, 1.03];
    return colinas(c, t, "ouro") + clarao(540, 700, 800, 0.7) + cam(c, [0, 1, 2, 3, 4].map((i) => { const q = a + (i / 5) * 2 * PI; return { y: 1190 + S(q) * 60, c: cr([0, 3, 2, 1, 4][i], 540 + C(q) * 330, 1190 + S(q) * 60, 2 + S(q) * 0.25, t, { dir: S(q) > 0 ? -1 : 1, anda: "corre", pose: "alegria", olhar: 0.5 }) }; }).concat([{ y: 1185, c: P("idoso", 540, 1185 - Math.abs(S(t * 5)) * 24, 2.35, t, { pose: "alegria", cara: "riso", olhar: S(t * 4) * 0.7 }) }]).sort((p, q) => p.y - q.y).map((p) => p.c).join("")) + g(lerp(180, 420, t / d), 420, 1.2, borboleta(t, "#fff6d0"));
  }, { som: [[0.1, "risada"], [1, "risada"]] }),
  V10(4, 15, "Em verdade vos digo:", (t, d) => estrada([540, 740, 1.4], t, "ouro") + clarao(540, 740, 860, 0.7) + cr(3, 850, 1380, 2.7, t, { dir: -1, pose: "peito", olhar: 0.7, cima: 0.6 }) + P("jesus", 480, 1480, 3.3, t, { pose: "maos", fala: 1, cara: "feliz", olhar: [[0, -0.6], [0.7, 0.6]], cima: [[0, 0], [0.8, -0.3]] }), { tr: "funde" }),
  V10(4, 15, "quem não receber o Reino de Deus", (t, d) => {
    const u = ease((t - 0.2) / 0.9), y = lerp(330, 1040, u), c = [540, 790, lerp(1, 1.1, t / d)];
    return colinas(c, t, "madrugada") + cam(c, clarao(540, y, 520, 0.8) + ap("tome", 130, 1195, 2, t, { pose: "cruza", cara: "serio", olhar: 0.7, cima: 0.5 }) + ap("mateus", 950, 1195, 2, t, { dir: -1, pose: "queixo", cara: "serio", olhar: 0.7, cima: 0.5 }) + cr(2, 540, 1240, 2.6, t, { pose: [[0, "maos"], [0.5, "ergue"], [1.3, "maos"]], cara: [[0, "surpresa"], [0.9, "riso"]], cima: [[0, 0.7], [0.8, -0.3]] }) + luzViva(lerp(780, 540, u), y, 46, t));
  }, { tr: "funde", som: [[0.6, "coro"]] }),
  V10(4, 15, "como uma criança", (t, d) => colinas([540, 740, 1.5], t, "ouro") + clarao(540, 1000, 700, 0.9) + cr(2, 540, 1500, 4.4, t, { pose: "maos", cara: "riso", olhar: [[0, -0.5], [d, 0.5]], cima: [[0, -0.6], [0.8, 0.3]], inclina: S(t * 2) * 6 }) + luzViva(540, 1080 + S(t * 3) * 8, 46, t) + g(lerp(180, 330, t / d), 560 + S(t * 4) * 30, 1.3, borboleta(t, "#fff6d0")), { tr: "luz", som: [[0.6, "risada"]] }),
  V10(4, 15, "não entrará nele.”", (t, d) => {
    const h = 0.55, u = ease((t - h) / 0.5), c = [540, 780, 1.03], bate = t < h ? 1 : 0;
    return nuvemDoCeu(c, t) + cam(c, `<path d="M-900 1150 V560 H400 V1150Z M680 1150 V560 H2000 V1150Z M400 1150 V560 H680 V880 Q540 700 400 880Z" fill="#f3e2b4"/><path d="M400 1150 V880 Q540 700 680 880 V1150Z" fill="#fff"/><path d="M400 1150 V880 Q540 700 680 880 V1150" fill="none" stroke="${OURO}" stroke-width="22"/>` + clarao(540, 980, 320, 1) + ap("simao", lerp(-260, 220, sai(t / h)) + 40 - 40 * u, 1215, 2, t, { anda: t < h * 0.9 ? "corre" : 0, pose: t < h ? undefined : "coca", cara: t < h ? "serio" : "surpresa", olhar: 0.7, cima: [[0, 0], [h, -0.4]], tomba: t > h ? -9 * S(cl((t - h) / 0.5) * PI) : 0 }) + cr(1, lerp(760, 548, ease((t - 0.5) / 0.9)), 1200, 1.7, t, { dir: -1, anda: "corre", olhar: 0.6 })) + estouro(330, 860, t, h, 170);
  }, { tr: "funde", som: [[0.55, "batida"], [1.1, "risada"]] }),
  V10(5, 16, "E as abraçava,", (t, d) => {
    const c = [540, 790, lerp(1, 1.12, t / d)];
    return estrada(c, t, "ouro") + cam(c, clarao(540, 820, 660, 0.9) + cr(3, 850, 1250, 2.2, t, { dir: -1, pose: "abraca", olhar: 0.5, cima: 0.6 }) + cr(0, 190, 1255, 2.2, t, { pose: "abraca", olhar: 0.5, cima: 0.6 }) + abracado(480, 1210, 2.6, t, { tomba: S(t * 2.4) * 3 }) + [0, 1].map((i) => { const u = (t * 0.6 + i * 0.5) % 1; return op(1 - u, g(300 + i * 480 + S(u * 8) * 20, 760 - 330 * u, 0.7 + 0.3 * u, coracao(0, 0, 1, t))); }).join(""));
  }, { tr: "luz", som: [[0.2, "risada"]] }),
  V10(5, 16, "impunha as mãos sobre elas", (t, d) => {
    const u = ease((t - 0.2) / 0.6), c = [540, 800, 1.1];
    return estrada(c, t, "ouro") + cam(c, clarao(540, 860, 620 * u, 1) + raios(540, 860, 800 * u, t, 22, 0.5) + cr(2, 268, 1262, 2.3, t, { cara: "reza", pose: "ora", olhar: 0.2 }) + cr(1, 812, 1262, 2.3, t, { dir: -1, cara: "reza", pose: "ora", olhar: 0.2 }) + P("jesus", 540, 1175, 2.6, t, { pose: [[0, "maos"], [0.2, "sobre"]], cara: "feliz", olhar: [[0, -0.5], [d * 0.6, 0.5]], cima: -0.5 }));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  V10(5, 16, "e as abençoava.", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1.14], [d, 540, 790, 0.98]]);
    return colinas(c, t, "ouro") + cam(c, feixe(540, -200, 540, 1200, 120, 620, 0.8) + clarao(540, 760, 800, 0.9) + raios(540, 700, 1100, t, 26, 0.5) + faiscas(540, 640, t, 0.3, 26, 560) + P("mulher", 60, 1130, 1.75, t, { pose: "ora", cara: "riso", olhar: 0.6 }) + P("homem2", 1020, 1130, 1.75, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.6 }) + P("jesus", 540, 1170, 2.5, t, { pose: "alto", cara: "riso", cima: 0.1, olhar: S(t * 2) * 0.4 }) + [[4, 70, 1240], [0, 250, 1262], [3, 800, 1262], [2, 985, 1240]].map(([i, x, y], j) => cr(i, x, y, 2.05, t, { dir: x < 540 ? 1 : -1, pose: ["maos", "ora", "alegria", "maos"][j], olhar: 0.6, cima: 0.6 })).join(""))+ g(lerp(140, 700, t / d), 285, 0.9, ave(t));
  }, { tr: "luz", som: [[0.2, "coro"], [0.8, "risada"]] }),
];
