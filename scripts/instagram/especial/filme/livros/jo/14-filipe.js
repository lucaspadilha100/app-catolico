// inclui: 14-pecas.js
const seguem = (t, x, y, s, l, o = {}) => l.map((n, i) => ap(n, x - i * 175, y + (i % 2) * 22, s, t, { anda: "anda", olhar: 0.6, cara: "riso", ...o, k: i * 1.6 + 1 })).join("");
const pes = (t, y, l) => l.map(([x, s], i) => g(x, y, s, cesto(vezes(3, (j) => g(-46 + j * 46, -44, 0.42, pao()))))).join("");
const planos = [
  Q14(1, 8, "Filipe lhe disse:", (t, d) => {
    const c = zum(t, d, 1.05, 1.2, 500, LARGO ? 850 : 810);
    return cenaculo(c, t) + cam(c, clarao(520, 860, 600, 0.75) + G14(t, [["bartolomeu", 60, 1195, 1.8, { olhar: 0.7 }], ["tiago", 1080, 1195, 1.8], ["J", 760, 1230, 2.25, { olhar: 0.7 }], ["filipe", lerp(280, 380, ease(t / 0.6)), 1240, 2.2, { pose: [[0, "maos"], [0.4, "junto14"]], fala: [[0, 0], [0.6, 1]], olhar: 0.8, cima: 0.2 }]]));
  }, { tr: "funde", musica: "sereno" }),
  Q14(2, 8, "“Senhor, mostra-nos o Pai,", (t, d) => {
    const c = zum(t, d, 1, 1.12, 540, LARGO ? 840 : 780);
    return campo(c, t, "noite") + cam(c, vezes(2, (i) => { const q = (t * 0.5 + i / 2) % 1; return op(S(q * PI), `<path d="M${220 + i * 560} ${270 + i * 90} l-90 50" stroke="#fff5d6" stroke-width="5" stroke-linecap="round"/>`); }), 0.2) + cam(c, clarao(540, 700, 620, 0.35) + ap("filipe", 540, 1240, 2.35, t, { pose: [[0, "testa"], [1.1, "ceu14"]], cara: "surpresa", olhar: S(t * 2) * 0.7, cima: 1, fala: 1 }));
  }, { tr: "luz" }),
  Q14(2, 8, "e isso nos basta.”", (t, d) => salaPerto(t) + clarao(540, 820, 760, 0.7) + ap("filipe", 540, 1470, lerp(3, 3.2, ease(t / d)), t, { pose: "ora", cara: "feliz", fala: 1, olhar: 0.7, cima: 0.4 }), { tr: "funde" }),
  Q14(3, 9, "Jesus lhe respondeu:", (t, d) => {
    const c = zum(t, d, 1.08, 1.2, 540, LARGO ? 850 : 810);
    return cenaculo(c, t) + cam(c, clarao(640, 860, 640, 0.9) + G14(t, [["andre", 1090, 1195, 1.75], ["tome", 10, 1195, 1.75], ["filipe", 320, 1240, 2.1, { pose: "ora", cima: 0.3 }], ["J", 690, 1235, 2.35, { dir: -1, pose: [[0, "maos"], [0.4, "acolhe"]], fala: [[0, 0], [0.6, 1]], olhar: 0.7 }]]));
  }),
  Q14(4, 9, "“Há tanto tempo estou convosco,", (t, d) => {
    const x = lerp(720, 900, t / d), c = [540, LARGO ? 850 : 820, 1.04];
    return campo([540 + t * 60, c[1], 1.04], t, "dia", { semFlor: 1 }) + cam(c, `<path d="M-900 1150 H2100 V1330 H-900Z" fill="#efd9a0"/>` + J(x, 1240, 2.15, t, { anda: "anda", pose: "leva", cara: "riso", olhar: -0.5 }) + seguem(t, x - 230, 1230, 1.85, ["filipe", "pedro", "joao", "tiago", "andre", "mateus"]) + g(1180 - t * 40, 1262, 1, ovelha(t)));
  }, { tr: "luz", som: [[0, "passaros"], [0.2, "passos"]] }),
  Q14(4, 9, "e ainda não me conheceis?", (t, d) => {
    const c = zum(t, d, 1.05, 1.18, 540, LARGO ? 850 : 820);
    return campo(c, t, "tarde") + cam(c, clarao(540, 880, 640, 0.8) + G14(t, [["J", 540, 1190, 2.2, { pose: "acolhe", fala: 1, olhar: [[0, -0.6], [1, 0.6]] }], ["filipe", 230, 1240, 2, { pose: "queixo14", cara: "triste", cima: 0.2 }], ["pedro", 850, 1240, 2, { pose: "maos", cara: "surpresa", cima: 0.2 }], ["joao", 30, 1200, 1.75], ["tiago", 1050, 1200, 1.75, { pose: "peito" }]]));
  }, { tr: "luz" }),
  Q14(5, 9, "Filipe, quem me vê, vê também o Pai.", (t, d) => {
    const u = ease(t / d);
    return salaPerto(t, { luz: 0.35 }) + op(u, cam([540, 740, 1], ceu("ouro"), 1)) + clarao(540, 820, 700 + 500 * u, 1) + raios(540, 820, 1500 * u, t, 34, 0.5 * u) + J(540, 1450, lerp(3, 3.25, u), t, { pose: [[0, "maos"], [0.8, "peito"]], fala: 1, cara: "feliz", olhar: 0 });
  }, { tr: "luz", som: [[0.6, "coro"]], pausa: 0.6 }),
  Q14(6, 9, "Como, então, dizes:", (t, d) => {
    const c = zum(t, d, 1.04, 1.16, 540, LARGO ? 850 : 810);
    return cenaculo(c, t) + cam(c, clarao(420, 860, 600, 0.8) + G14(t, [["simao", 1100, 1195, 1.75], ["J", 360, 1235, 2.3, { pose: "sobre14", fala: 1, olhar: 0.7 }], ["filipe", 720, 1245, 2.1, { pose: "ora", cara: "surpresa", cima: 0.3 }]]));
  }, { tr: "funde" }),
  Q14(6, 9, "‘Mostra-nos o Pai’?", (t, d) => {
    const c = zum(t, d, 1, 1.1, 540, LARGO ? 850 : 810), u = ease(t / 0.9);
    return campo(c, t, "noite") + cam(c, clarao(730, 860, 760 * u, 1) + raios(730, 860, 900 * u + 1, t, 28, 0.45) + J(740, 1235, 2.3, t, { dir: -1, pose: "acolhe", cara: "feliz", olhar: 0.7 }) + ap("filipe", 300, 1245, 2.1, t, { dir: [[0, -1], [d * 0.55, 1]][t > d * 0.55 ? 1 : 0][1], pose: [[0, "testa"], [d * 0.55, "ora"]], cara: [[0, "triste"], [d * 0.55, "surpresa"]], olhar: 0.8, cima: [[0, 1], [d * 0.55, 0.2]] }));
  }, { tr: "luz" }),
  Q14(7, 10, "Não credes que eu estou no Pai", (t, d) => {
    const u = ease(t / d), c = [540, lerp(LARGO ? 850 : 860, LARGO ? 830 : 780, u), 1.02];
    return cam(c, ceu("madrugada"), 0.06) + cam(c, estrelas(t, 60, 700), 0.1) + clarao(540, 260, 1300, 1) + raios(540, 260, 1800, t, 38, 0.6) + cam(c, clarao(540, 880, 560, 0.9) + monte(1190, 120, 0.1, "#7a6396") + J(540, 1150, 2.1, t, { pose: "ceu14", cara: "feliz", fala: 1, olhar: 0, cima: 0.8 }));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q14(7, 10, "e que o Pai está em mim?", (t, d) => cam([540, 740, 1], ceu("ouro"), 1) + clarao(540, 900, 1100, 1) + raios(540, 900, 1200, t, 28, 0.45) + J(540, 1450, lerp(3, 3.2, ease(t / d)), t, { pose: "abre14", fala: 1, cara: "feliz", olhar: 0 }) + peitoAceso(540, 1430, 3, 0.85 + 0.15 * S(t * 5))),
  Q14(8, 10, "As palavras que eu vos digo,", (t, d) => {
    const c = chaves(t, [[0, 440, LARGO ? 850 : 830, 1.12], [d, 600, LARGO ? 850 : 810, 1]]);
    return campo(c, t, "dia") + cam(c, `<path d="M120 1160 Q300 930 540 910 Q800 930 960 1160Z" fill="#79b765"/>` + clarao(540, 700, 480, 0.8) + J(540, 940, 1.9, t, { pose: "prega", fala: 1, cara: "feliz", olhar: S(t * 2) * 0.6 }) + G14(t, [["filipe", 100, 1160, 1.7, { cima: 0.7 }], ["mulher", 270, 1210, 1.8, { cima: 0.7, pose: "ora" }], ["menino", 420, 1250, 1.85, { cima: 0.8 }], ["idoso", 810, 1210, 1.8, { cima: 0.7, pose: "peito" }], ["menina", 660, 1250, 1.85, { cima: 0.8 }], ["pai", 990, 1160, 1.7, { cima: 0.7 }]]));
  }, { tr: "funde", musica: "caminho" }),
  Q14(8, 10, "não as digo por mim mesmo;", (t, d) => {
    const c = zum(t, d, 1, 1.12, 540, LARGO ? 850 : 800);
    return campo(c, t, "madrugada", { luz: 0.6 }) + feixe(540, -200, 540, 1260, 80, 330, 0.7) + clarao(540, 100, 700, 0.8) + cam(c, g(240, 1180, 1.1, rocha(1)) + clarao(540, 900, 460, 0.7) + rezando(560, 1235, 2.2, t, { cara: "feliz", olhar: 0.4, cima: 1, pose: "ora" }));
  }, { tr: "luz", som: [[0, "vento"]] }),
  Q14(8, 10, "mas o Pai, que está em mim,", (t, d) => cam([540, 740, 1], ceu("noite"), 1) + estrelas(t, 90, 1300) + feixe(540, -200, 540, 1500, 160, 620, 0.9) + clarao(540, 60, 1100, 1) + J(540, 1450, lerp(2.9, 3.1, ease(t / d)), t, { pose: "peito", fala: 1, cara: "feliz", olhar: 0, cima: 0.9 }) + peitoAceso(555, 1430, 2.9, 0.8)),
  Q14(8, 10, "é quem faz as obras.", (t, d) => {
    const c = zum(t, d, 1.04, 1.16, 540, LARGO ? 850 : 820), q = 0.9;
    return rua(c, t, "dia") + cam(c, clarao(540, 860, 300 + 400 * ease((t - q) / 0.5), 0.9) + J(350, 1235, 2.3, t, { pose: [[0, "leva"], [q, "sobre14"]], cara: "feliz", olhar: 0.7 }) + P("leproso", 700, 1245, 2.1, t, { dir: -1, pose: [[0, "ora"], [q, "peito"]], cara: [[0, "triste"], [q, "riso"]], olhar: 0.7, cima: 0.3, roupa: { faixas: t > q ? 0 : 1, tunica: t > q ? "#e8d3a0" : "#a9a398" } }) + G14(t, [["mulher2", 1010, 1200, 1.75, { pose: [[0, "maos"], [q, "alegria"]], cara: [[0, "surpresa"], [q, "riso"]] }], ["andre", 60, 1200, 1.75, { cara: "feliz" }]]));
  }, { tr: "luz", som: [[0.8, "coro"]] }),
  Q14(9, 11, "Não credes que eu estou no Pai", (t, d) => {
    const c = zum(t, d, 1, 1.1, 540, LARGO ? 840 : 800), u = 0.5 + 0.5 * ease(t / d);
    return cam(c, ceu("dia"), 0.08) + clarao(540, 560, 1200, u) + raios(540, 560, 1600, t, 34, 0.7 * u) + cam(c, `<path d="M-900 1500 L-300 1190 L80 1290 L540 1040 L1000 1290 L1400 1180 L2100 1500 V2400 H-900Z" fill="#8a86b4"/><path d="M540 1040 L400 1116 L470 1130 L540 1100 L620 1134 L680 1116Z" fill="#fff"/>` + clarao(540, 820, 520, 1) + J(540, 1070, 2, t, { pose: "abre14", cara: "feliz", olhar: 0, cima: 0.7, roupa: VESTE, fala: 1 }) + nuvem(-60, 1180, 1.6) + nuvem(760, 1200, 1.6) + nuvem(-420, 1240, 1.7) + nuvem(1240, 1230, 1.7));
  }, { tr: "luz" }),
  Q14(9, 11, "e que o Pai está em mim?", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 540, LARGO ? 850 : 820);
    return mar(c, t, { ceu: "ouro", atras: clarao(540, 960, 900, 1) + raios(540, 960, 1300, t, 30, 0.5) + `<path d="M430 1020 H650 L760 1400 H320Z" fill="#fff3c4" opacity=".55"/>` + J(540, 1160, 2.2, t, { pose: "peito", cara: "feliz", fala: 1, olhar: 0 }) + peitoAceso(550, 1150, 2.2, 0.9) }) + bando(200 + t * 90, 420, t, 6, "#fff");
  }, { som: [[0, "agua"]] }),
  Q14(10, 12, "Crede ao menos por causa das próprias obras.", (t, d) => {
    const u = [0.1, 0.9, 1.7].map((a) => pop(t, a, 0.45)), pos = LARGO ? [[20, 640, 240], [540, 640, 250], [1060, 640, 240]] : [[300, 470, 235], [770, 690, 235], [310, 960, 235]];
    const cs = [mar([540, 760, 1], t, { atras: "" }) + `<path d="M-200 1000 H1300 V1500 H-200Z" fill="#84c072"/>` + J(420, 1080, 1.9, t, { pose: "acolhe", cara: "feliz" }) + pes(t, 1060, [[640, 0.8]]) + P("menino", 720, 1090, 1.7, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7 }),
      rua([540, 760, 1], t, "tarde") + J(400, 1100, 1.95, t, { pose: "leva", cara: "feliz", olhar: 0.7 }) + P("homem", 640, 1105, 1.8, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7, cima: 0.3 }),
      cam([540, 760, 1], ceu("madrugada")) + sepulcro(620, 1080, 1.05, 1, t, 0.9) + J(390, 1100, 1.8, t, { pose: "leva", cara: "feliz", olhar: 0.7 }) + P("homem", 650, 1100, 1.6, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.6, roupa: { tunica: "#f1e8d4", manto: "#d8cba8", faixa: "#d8cba8" } })];
    return cam([540, 740, 1], ceu("noite"), 1) + estrelas(t, 100, 1500) + clarao(540, 760, 900, 0.5) + pos.map(([x, y, r], i) => u[i] <= 0 ? "" : g(x, y + S(t * 1.6 + i) * 10, u[i], disco(0, 0, r, `ob14${i}`, `<g transform="scale(${n1(r / 330)}) translate(-540 -820)">${cs[i]}</g>`))).join("");
  }, { tr: "funde", musica: "gloria" }),
  Q14(11, 12, "Em verdade, em verdade vos digo:", (t, d) => salaPerto(t) + clarao(540, 800, 860, 0.8) + J(540, 1450, lerp(3.2, 3, ease(t / d)), t, { pose: [[0, "maos"], [0.4, "prega"]], fala: 1, cara: "feliz", olhar: [[0, 0.5], [1.2, -0.4]] }), { tr: "funde" }),
  Q14(11, 12, "quem crê em mim", (t, d) => {
    const c = zum(t, d, 1.04, 1.16, 540, LARGO ? 850 : 820);
    return campo(c, t, "ouro", { luz: 0.8 }) + cam(c, clarao(540, 880, 700, 0.8) + G14(t, [["idoso", 30, 1205, 1.8], ["frade", 1060, 1205, 1.8, { pose: "ora" }], ["mae", 230, 1235, 1.95, { pose: "peito" }], ["jovem", 850, 1235, 1.95, { pose: "peito" }], ["freira", 430, 1245, 2, { pose: "ora", cara: "reza" }], ["menino", 640, 1255, 2.1, { pose: "ora" }]].map(([n, x, y, s, o]) => [n, x, y, s, { cima: 0.8, olhar: 0.2, ...o }])) + [30, 1060, 230, 850, 430, 640].map((x, i) => peitoAceso(x, 1235, 1.9, 0.7 * ease((t - i * 0.12) / 0.5))).join(""));
  }, { tr: "luz" }),
  Q14(11, 12, "fará também as obras que eu faço,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 850 : 820), q = 0.8;
    return cam(c, ceu("dia"), 0.08) + cam(c, nuvem(-100 + t * 14, 260, 1) + nuvem(900, 330, 0.9), 0.2) + cam(c, `<rect x="-900" y="380" width="2900" height="760" fill="#f1deb4"/>${vezes(8, (i) => `<rect x="${-560 + i * 300}" y="380" width="86" height="760" fill="#fff6df"/><rect x="${-516 + i * 300}" y="380" width="42" height="760" fill="#000" opacity=".06"/><rect x="${-580 + i * 300}" y="366" width="126" height="40" rx="8" fill="${OURO}"/>`)}`, 0.8) + cam(c, `<rect x="-900" y="1130" width="2900" height="1300" fill="#dcc08c"/>` + clarao(560, 860, 520, 0.8) + ap("pedro", 330, 1235, 2.2, t, { pose: "leva", cara: "feliz", olhar: 0.7 }) + ap("joao", 110, 1215, 1.95, t, { pose: "ora", cara: "riso", olhar: 0.7 }) + P("homem2", 640, lerp(1330, 1240, ease((t - 0.3) / 0.6)) + salto(t, q + 0.4, 30), 2.05, t, { dir: -1, pose: [[0, "leva"], [q, "ora"]], cara: [[0, "triste"], [q, "riso"]], olhar: 0.7, cima: 0.4 }) + G14(t, [["mulher", 900, 1205, 1.8, { pose: [[0, "maos"], [q, "alegria"]], cara: [[0, "surpresa"], [q, "riso"]] }], ["idoso", 1100, 1205, 1.8, { cara: "surpresa" }]]));
  }, { tr: "luz", som: [[0.8, "coro"]] }),
  Q14(12, 12, "e fará outras ainda maiores,", (t, d) => cam([540, 740, 1], ceu("noite"), 1) + estrelas(t, 110, 1500) + terraAcesa(540, LARGO ? 640 : 720, lerp(1.45, 1.65, ease(t / d)) * (LARGO ? 0.98 : 1), t, t / (d * 0.85)), { tr: "luz", som: [[0.2, "coro"]] }),
  Q14(12, 12, "porque eu vou para o Pai.", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1, 1.04, 540, LARGO ? 800 : 780);
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 120, 1300, 1) + raios(540, 120, 1800, t, 38, 0.6) + cam(c, vezes(11, (i) => `<path d="M${330 + i * 14} ${1200 - i * 62} H${750 - i * 14} L${758 - i * 14} ${1236 - i * 62} H${322 + i * 14}Z" fill="#fff" opacity="${n1(0.95 - i * 0.05)}"/>`) + nuvens(t, 1240, 10, "#fffaf0") + clarao(540, lerp(960, 660, u), 420, 0.9) + J(540, lerp(1180, 800, u), lerp(2, 1.35, u), t, { anda: "anda", pose: "acolhe", cara: "feliz", olhar: 0, cima: 0.7, roupa: VESTE }));
  }, { tr: "luz" }),
  Q14(13, 13, "E tudo o que pedirdes ao Pai em meu nome,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 850 : 830);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 960, 620, 0.8) + g(540, 700, 1.1, cruz(0.7, "#c98f4a", "#a8703a")) + clarao(540, 560, 260, 0.6) + G14(t, [["avo", 120, 1215, 1.95, { pose: "ora", cara: "reza" }], ["pai", 330, 1230, 2.1, { pose: "ora", cima: 0.5 }], ["mae", 760, 1230, 2.05, { pose: "ora", cima: 0.5 }], ["menino", 545, 1255, 2.1, { pose: "ora", cara: "reza" }], ["menina", 950, 1255, 2, { pose: "ora", cima: 0.6 }]]) + g(1090, 1240, 1.3, vela(t))) + poeira(t, 20, "#fff3c8");
  }, { tr: "funde", musica: "sereno" }),
  Q14(13, 13, "eu o farei,", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 640, LARGO ? 850 : 830), u = ease(t / 0.9);
    return campo(c, t, "noite", { semFlor: 1 }) + cam(c, casinha(820, 1210, 1.05, 0.5 + 0.5 * u, 0.2 + 0.8 * u) + clarao(330, 860, 520, 1) + J(340, 1240, 2.2, t, { pose: "leva", cara: "feliz", olhar: 0.7 })) + faiscas(LARGO ? 800 : 700, 860, t, 0.5, 20, 340);
  }, { tr: "luz" }),
  Q14(13, 13, "para que o Pai seja glorificado no Filho.", (t, d) => {
    const c = zum(t, d, 1, 1.1, 540, LARGO ? 830 : 790), u = ease(t / 1);
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 200, 1300, 1) + raios(540, 420, 1800, t, 40, 0.65 * u) + cam(c, nuvens(t, 1130, 10, "#fffaf0") + `<rect x="-1200" y="1180" width="3600" height="1400" fill="#fffaf0"/>` + g(540, 1090, 2.05, cruz(1, "#e2b04a", "#b98327")) + clarao(540, 760, 520, 0.9) + G14(t, [["anjo", 130, 1190, 1.6, { pose: "ora", cima: 0.4 }], ["anjo", 950, 1190, 1.6, { pose: "ora", cima: 0.4 }], ["anjo", -150, 1160, 1.5, { pose: "ora" }], ["anjo", 1230, 1160, 1.5, { pose: "ora" }]]) + J(540, 1180, 2.2, t, { pose: "abre14", cara: "feliz", olhar: 0, cima: 0.4, roupa: VESTE }));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q14(14, 14, "Se me pedirdes alguma coisa em meu nome,", (t, d) => {
    const c = chaves(t, [[0, 460, LARGO ? 850 : 830, 1.14], [d, 600, LARGO ? 850 : 830, 1.04]]);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(420, 940, 520, 0.8) + g(760, 1225, 1.3, `<rect x="-190" y="-96" width="400" height="104" rx="16" fill="#7d4f2a"/><rect x="-200" y="-190" width="34" height="198" rx="10" fill="#6b4426"/><rect x="-176" y="-134" width="380" height="58" rx="24" fill="#e9dcc0"/>`) + g(560, 1090, 1.75, `<g transform="rotate(-90)">${P("menina2", 0, 210, 1, t, { cara: "dorme" })}</g>`) + `<path d="M690 1086 Q850 1030 1020 1090 L1030 1180 H680Z" fill="#7fa8c4"/>` + quem("mae", 330, 1240, 2.2, t, { pose: "ora", cara: "triste", olhar: 0.5, cima: 0.9, k: 2 }) + g(110, 1240, 1.3, vela(t)));
  }, { tr: "funde" }),
  Q14(14, 14, "eu a farei.", (t, d) => {
    const c = zum(t, d, 1.03, 1.14, 540, LARGO ? 850 : 820);
    return campo(c, t, "dia") + cam(c, clarao(540, 880, 720, 0.8) + J(825, 1215, 2.15, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7 }) + quem("mae", 230, 1240, 2.1, t, { pose: "ora", cara: "riso", olhar: 0.7, cima: 0.4, k: 2 }) + P("menina2", 540, 1250 + salto(t, 0.4, 40), 2.05, t, { pose: "alegria", cara: "riso", olhar: S(t * 4) * 0.5, cima: 0.4 }) + g(560, 560 + S(t * 4) * 30, 1.2, borboleta(t, "#ffd35c")));
  }, { tr: "luz", som: [[0, "passaros"], [0.3, "risada"]], pausa: 0.6 }),
];
