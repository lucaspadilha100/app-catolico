// inclui: 14-pecas.js
const mercado14 = (c, t) => mercado(c, t);
const corridos = (t, l, y, s) => l.map(([n, v, k, m], i) => { const x = v > 0 ? -760 + ((k * 330 + t * v) % 2600) : 1840 - ((k * 330 - t * v) % 2600); return quem(n, x, y + (i % 3) * 20, s, t, { anda: "corre", dir: v > 0 ? 1 : -1, cara: "triste", olhar: 0.8, cima: -0.5, pose: "levaDois", mao: m, k: i * 1.3 }); }).join("");
const PRESSA = [["homem", 420, 1, bolsa(0.8)], ["fariseu", -360, 3, bolsa(0.7)], ["homem2", 380, 4.4, bolsa(0.8)], ["mulher", -400, 6, ""], ["idoso", 330, 6.6, bolsa(0.7)], ["moca", -420, 0.4, ""]];
const planos = [
  Q14(1, 15, "Se me amais,", (t, d) => {
    const c = zum(t, d, 1.05, 1.2, 540, LARGO ? 850 : 820);
    return praia(c, t, "ouro") + cam(c, clarao(540, 880, 640, 0.8) + J(370, 1235, 2.35, t, { pose: [[0, "maos"], [0.3, "peito"]], fala: 1, cara: "feliz", olhar: 0.7 }) + ap("pedro", 720, 1245, 2.15, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7, cima: 0.3 }));
  }, { tr: "luz", som: [[0, "agua"]] }),
  Q14(1, 15, "guardai os meus mandamentos.", (t, d) => {
    const c = chaves(t, [[0, 400, LARGO ? 850 : 830, 1.08], [d, 680, LARGO ? 850 : 830, 1.08]]);
    return rua(c, t, "dia") + cam(c, clarao(540, 900, 760, 0.7) + G14(t, [["freira", 110, 1230, 1.95, { pose: "leva", olhar: 0.7, mao: g(6, -10, 0.85, pao()) }], ["idoso", 330, 1240, 1.9, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7 }], ["jovem", 600, 1230, 1.95, { dir: 1, pose: "leva", mao: g(6, -30, 0.6, jarro("#5f9fb0")), olhar: 0.7 }], ["menina", 810, 1250, 1.95, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7, cima: 0.4 }], ["pai", 1040, 1225, 1.95, { dir: 1, pose: "abraca", cara: "riso", olhar: 0.7 }], ["avo", 1240, 1235, 1.9, { dir: -1, pose: "abraca", cara: "riso", olhar: 0.7 }], ["menino2", -120, 1245, 1.9, { pose: "acena", cara: "riso" }]]));
  }, { tr: "luz", som: [[0.2, "passaros"]] }),
  Q14(2, 16, "E eu rogarei ao Pai,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 850 : 810);
    return campo(c, t, "noite") + feixe(540, -200, 540, 1300, 100, 460, 0.8) + clarao(540, 60, 900, 1) + cam(c, clarao(540, 880, 480, 0.7) + J(540, 1235, 2.35, t, { pose: [[0, "ora"], [0.5, "ceu14"]], fala: 1, cara: "feliz", olhar: 0, cima: 1 }));
  }, { tr: "luz", musica: "gloria" }),
  Q14(2, 16, "e ele vos dará outro Paráclito,", (t, d) => {
    const u = ease(t / d);
    return cam([540, 740, 1], ceu("ouro"), 1) + clarao(540, 0, 1400, 1) + raios(540, 0, 1900, t, 40, 0.6) + nuvens(t, 1180, 10, "#fffaf0") + pombaDeLuz(t, 540, lerp(330, LARGO ? 600 : 700, u), lerp(0.9, 1.7, u));
  }, { tr: "luz", som: [[0, "vento"], [0.3, "coro"]] }),
  Q14(2, 16, "para que fique convosco para sempre:", (t, d) => {
    const c = chaves(t, [[0, 60, LARGO ? 850 : 830, 1.05], [d, 1020, LARGO ? 850 : 830, 1.05]]), l = [["pedro", -380], ["mulher", -200], ["andre", -20], ["idosa", 170], ["frade", 360], ["irma", 550], ["menino", 720], ["pai", 890], ["mae", 1070], ["jovem", 1260], ["menina2", 1430], ["avo", 1600]];
    return campo([540 + (c[0] - 540) * 0.7, c[1], 1.05], t, "ouro", { semFlor: 1 }) + pombaDeLuz(t, 540 + S(t * 1.2) * 60, 420 + S(t * 2) * 20, 0.75, { r: 180 }) + cam(c, l.map(([n, x], i) => quem(n, x, 1225 + (i % 2) * 22, 1.95, t, { anda: "anda", dir: 1, cara: i % 3 ? "riso" : "feliz", pose: ["ora", "maos", "peito"][i % 3], olhar: 0.6, cima: 0.3, k: i * 1.6 })).join(""));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  Q14(3, 17, "o Espírito de verdade,", (t, d) => cam([540, 740, 1], ceu("madrugada"), 1) + estrelas(t, 70, 900) + vezes(3, (i) => { const u = (t * 0.4 + i / 3) % 1; return `<circle cx="540" cy="${LARGO ? 620 : 700}" r="${n1(200 + u * 900)}" fill="none" stroke="#fff3c4" stroke-width="${n1(14 * (1 - u))}" opacity="${n1(0.6 * (1 - u))}"/>`; }) + pombaDeLuz(t, 540, (LARGO ? 620 : 700) + S(t * 2) * 14, lerp(1.7, 2.05, ease(t / d))), { tr: "luz", som: [[0.1, "coro"]] }),
  Q14(3, 17, "que o mundo não pode receber,", (t, d) => {
    const c = zum(t, d, 1, 1.08, 540, LARGO ? 850 : 830);
    return rua(c, t, "tarde") + pombaDeLuz(t, lerp(200, 800, t / d), 470, 0.6) + cam(c, corridos(t, PRESSA, 1220, 1.9));
  }, { tr: "luz", som: [[0, "passos"]] }),
  Q14(3, 17, "porque não o vê nem o conhece.", (t, d) => {
    const c = zum(t, d, 1.05, 1.16, 540, LARGO ? 850 : 820), n = t > 0.8 ? 1 : 0;
    return mercado(c, t) + clarao(760, 520, 620, 0.8) + pombaDeLuz(t, 780, 470 + S(t * 2) * 20, 0.75) + cam(c, clarao(400, 960, 300, 0.3) + P("homem", 440, 1245, 2.3, t, { dir: -1, pose: "mostra", cara: "feliz", olhar: 0.2, cima: -0.9, k: 1, mao: g(0, -10, 1, vezes(4, (i) => moeda(-30 + i * 20, -Math.abs(S(t * 6 + i)) * 26, 0.8))) }) + g(210, 1235, 1.5, bolsa()) + G14(t, [["moca", 860, 1220, 1.95, { dir: 1, pose: "queixo14", olhar: 0.8 }]]));
  }),
  Q14(4, 17, "Mas vós o conhecereis,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 850 : 810), u = ease(t / 0.8);
    return cenaculo(c, t, { semLampada: 1, janela: "ouro", luz: 0.5 + 0.4 * u }) + sopro(t, 0.5 * u, "#fff3c8") + clarao(540, 300, 900 * u, 0.9) + cam(c, clarao(540, 900, 640, 0.8) + G14(t, [["filipe", 60, 1195, 1.8], ["tome", 240, 1235, 2, { pose: "ora" }], ["joao", 440, 1250, 2.1, { pose: "peito" }], ["pedro", 650, 1250, 2.1, { pose: "ora" }], ["tiago", 850, 1235, 2, { pose: "peito" }], ["mateus", 1030, 1195, 1.8], ["andre", -120, 1190, 1.75], ["simao", 1200, 1190, 1.75]].map(([n, x, y, s, o = {}], i) => [n, x, y, s, { cara: [[0, "surpresa"], [0.7 + (i % 4) * 0.15, "riso"]], cima: 0.9, olhar: 0.3, ...o }])));
  }, { tr: "luz", musica: "caminho", som: [[0, "vento"]] }),
  Q14(4, 17, "porque ele permanecerá convosco", (t, d) => {
    const c = [540, LARGO ? 850 : 820, 1.04], x = lerp(560, 760, t / d);
    return campo([540 + t * 70, c[1], 1.04], t, "tarde", { semFlor: 1 }) + pombaDeLuz(t, lerp(540, 640, t / d), 440 + S(t * 2) * 18, 0.7) + cam(c, `<path d="M-900 1160 H2100 V1340 H-900Z" fill="#f0c296"/>` + ap("pedro", x, 1245, 2.1, t, { anda: "anda", pose: "leva", mao: g(0, 40, 0.62, `<path d="M0 230 V-190" stroke="#7d5230" stroke-width="18" stroke-linecap="round"/>`), cara: "riso", olhar: 0.6, cima: 0.3 }) + ap("joao", x - 260, 1235, 2.05, t, { anda: "anda", pose: "ora", cara: "feliz", olhar: 0.6, cima: 0.4 }) + ap("tome", x - 500, 1225, 1.95, t, { anda: "anda", cara: "riso", olhar: 0.6 }));
  }, { tr: "luz", som: [[0, "passos"]] }),
  Q14(4, 17, "e estará em vós.", (t, d) => {
    const u = ease((t - 0.2) / 0.7), l = [["joao", 300, 2.75], ["pedro", 780, 2.75]];
    return cam([540, 740, 1], ceu("ouro"), 1) + clarao(540, 300, 1100, 0.9) + raios(540, 300, 1500, t, 30, 0.4) + (LARGO ? ap("tome", -120, 1440, 2.6, t, { pose: "peito", cara: "reza" }) + ap("filipe", 1200, 1440, 2.6, t, { dir: -1, pose: "peito", cara: "feliz", cima: 0.6 }) : "") + l.map(([n, x, s], i) => ap(n, x, 1450, s, t, { dir: i ? -1 : 1, pose: "peito", cara: i ? "feliz" : "reza", olhar: 0.3, cima: 0.7 })).join("") + (LARGO ? [-120, 300, 780, 1200] : [300, 780]).map((x) => peitoAceso(x, 1430, 2.7, u * (0.85 + 0.15 * S(t * 5)))).join("");
  }, { tr: "luz", som: [[0.2, "coro"]], pausa: 0.6 }),
  Q14(5, 18, "Não vos deixarei órfãos;", (t, d) => {
    const c = zum(t, d, 1.04, 1.18, 540, LARGO ? 860 : 850), q = 1;
    return rua(c, t, "noite", 0.4) + op(1 - ease((t - 0.8) / 0.8), chuva(t, 60, 0.5)) + cam(c, clarao(540, 900, 640, 0.9) + J(540, 1215, 2.35, t, { pose: "acolhe", cara: "feliz", olhar: [[0, -0.5], [1.2, 0.5]], cima: -0.7 }) + P("menino", 330, 1245, 2, t, { pose: "abraca", cara: [[0, "triste"], [q, "feliz"]], olhar: 0.7, cima: 0.7 }) + P("menina", 750, 1245, 2, t, { dir: -1, pose: "abraca", cara: [[0, "triste"], [q, "riso"]], olhar: 0.7, cima: 0.7 }));
  }, { tr: "luz", musica: "sereno", som: [[0, "vento"]] }),
  Q14(5, 18, "eu virei a vós.", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1, 1.05, 540, LARGO ? 880 : 850);
    return campo(c, t, "madrugada", { luz: 1 }) + cam(c, viaDeLuz(540, 1104, 1, 0.75) + clarao(540, lerp(960, 880, u), 520, 1) + J(540, lerp(1130, 1230, u), lerp(0.9, 2.1, u), t, { anda: "anda", pose: "acolhe", cara: "feliz", olhar: 0, roupa: VESTE }) + G14(t, [["andre", 90, 1290, 2, { cara: "riso", pose: "ceu14" }], ["filipe", 990, 1290, 2, { cara: "riso", pose: "acena" }]]));
  }, { tr: "luz", som: [[0.1, "passos"]] }),
  Q14(6, 19, "Ainda um pouco, e o mundo já não me verá.", (t, d) => {
    const c = zum(t, d, 1.12, 1, 540, LARGO ? 840 : 800);
    return cam(c, ceu("tarde"), 0.08) + cam(c, clarao(540, 900, 900, 0.7), 0.3) + cam(c, calvario(LARGO ? 60 : 240, 1040, 0.85, "#5a3340"), 0.6) + cam(c, `<path d="M-900 1130 Q300 1080 2100 1130 V2400 H-900Z" fill="#4a2f3e"/>` + sepulcro(660, 1190, 0.95, 0, t, 0) + g(1080, 1210, 1.4, oliveira(t, 3, 1)) + g(250, 1240, 1, flor(t, 1, "#e8d9f0")) + g(800, 1240, 1, flor(t, 2, "#e8d9f0")));
  }, { tr: "funde", musica: "noite", som: [[0, "vento"]] }),
  Q14(6, 19, "Mas vós me vereis,", (t, d) => {
    const c = zum(t, d, 1.03, 1.14, 540, LARGO ? 850 : 810), u = ease(t / 0.6);
    return cenaculo(c, t, { semLampada: 1, luz: 0.3 }) + multiplica("#5a5a9a", 0.4 * (1 - u)) + cam(c, clarao(540, 820, 900 * u, 1) + raios(540, 820, 1000 * u + 1, t, 30, 0.5) + G14(t, [["tiago", 60, 1200, 1.8], ["andre", 1030, 1200, 1.8], ["filipe", -130, 1190, 1.75], ["mateus", 1210, 1190, 1.75]].map(([n, x, y, s], i) => [n, x, y, s, { cara: [[0, "surpresa"], [1, "riso"]], pose: i % 2 ? "ora" : "peito", cima: 0.2 }])) + op(u, J(540, 1215, 2.35, t, { pose: "acolhe", cara: "feliz", olhar: [[0, -0.5], [0.9, 0.5]], roupa: VESTE })) + G14(t, [["joao", 270, 1245, 2, { pose: "ora", cara: [[0, "surpresa"], [0.7, "riso"]] }], ["pedro", 820, 1245, 2.05, { pose: [[0, "maos"], [0.6, "ora"]], cara: [[0, "surpresa"], [0.7, "riso"]] }]]));
  }, { tr: "luz", som: [[0, "coro"]] }),
  Q14(7, 19, "porque eu vivo", (t, d) => {
    const c = zum(t, d, 1, 1.12, 540, LARGO ? 850 : 820);
    return campo(c, t, "ouro", { luz: 1 }) + cam(c, sepulcro(590, 1130, 1.25, 1, t, 0.95) + clarao(540, 860, 760, 1) + raios(540, 860, 1100, t, 32, 0.55) + J(520, 1240, 2.4, t, { pose: [[0, "peito"], [0.3, "ceu14"]], cara: "riso", fala: 1, olhar: 0, cima: 0.3, roupa: VESTE })) + petalas(t, 18, "#fff");
  }, { tr: "luz", musica: "gloria", som: [[0, "estouro"], [0.2, "coro"]] }),
  Q14(7, 19, "e vós vivereis.", (t, d) => {
    const c = zum(t, d, 1.1, 1, 540, LARGO ? 850 : 820), l = [["idoso", 100], ["mulher", 260], ["homem", 900], ["avo", 1060], ["menino", 380], ["menina2", 700], ["irma", -80], ["jovem", 1230], ["tome", 540]];
    return campo(c, t, "dia", { luz: 0.9 }) + cam(c, clarao(540, 820, 860, 0.9) + l.map(([n, x], i) => { const y = 1215 + (i % 3) * 18 + salto(t, 0.2 + i * 0.12, 40), cr = n.startsWith("men"); return quem(n, x, y, cr ? 1.95 : 1.85, t, { dir: x < 540 ? 1 : -1, pose: ["peito", "maos", "ora"][i % 3], cara: "riso", olhar: S(t * 2 + i) * 0.5, cima: 0.6, k: i, roupa: alva }); }).join("")) + petalas(t, 22, "#fff") + bando(150 + t * 150, 400, t, 7, "#fff");
  }, { tr: "luz", som: [[0.1, "passaros"]], pausa: 0.6 }),
  Q14(8, 20, "Naquele dia, conhecereis", (t, d) => {
    const u = ease(t / d), c = [540, LARGO ? 840 : 800, lerp(1, 1.08, u)];
    return cam(c, ceu("madrugada"), 0.08) + op(u, cam(c, ceu("ouro"), 0.08)) + cam(c, clarao(540, lerp(1120, 900, u), 1100, 1) + raios(540, lerp(1120, 900, u), 1500, t, 34, 0.55 * u) + `<circle cx="540" cy="${n1(lerp(1140, 890, u))}" r="120" fill="#fffbe0"/>`, 0.4) + cam(c, monte(1040, 50, 1, "#a8764f"), 0.6) + cam(c, `<path d="M-900 1140 Q300 1090 2100 1140 V2400 H-900Z" fill="#7a5540"/>` + G14(t, [["pedro", 200, 1235, 1.9], ["joao", 390, 1250, 1.95], ["tome", 720, 1250, 1.95], ["filipe", 910, 1235, 1.9], ["andre", 20, 1220, 1.8], ["tiago", 1090, 1220, 1.8]].map(([n, x, y, s], i) => [n, x, y, s, { pose: i % 2 ? "peito" : "ora", cara: "riso", cima: 0.6, olhar: 0.3 }])));
  }, { tr: "luz" }),
  Q14(8, 20, "que eu estou em meu Pai,", (t, d) => {
    const u = ease(t / d);
    return cam([540, 740, 1], ceu("ouro"), 1) + `<rect x="-1500" y="-900" width="4000" height="3600" fill="#fff6da" opacity=".5"/>` + clarao(540, LARGO ? 620 : 700, 1400, 1) + raios(540, LARGO ? 620 : 700, 1900, t, 44, 0.8) + J(540, LARGO ? 1130 : 1180, lerp(2.2, 2.5, u), t, { pose: "abre14", cara: "feliz", fala: 1, olhar: 0, cima: 0.3, roupa: VESTE });
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q14(8, 20, "e vós em mim, e eu em vós.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 850 : 810);
    return igreja14(c, t) + cam(c, clarao(540, 640, 460, 0.95) + raios(540, 640, 560, t, 28, 0.5) + P("padre", 540, 1175, 2.15, t, { pose: "eleva", cara: "feliz", olhar: 0, cima: 0.8, mao: "" }) + g(540, 1175 - 318 * 2.15 + 20, 0.62, `<circle r="62" fill="#fffdf4" stroke="#f0dca4" stroke-width="5"/><path d="M0 -34 V34 M-24 -10 H24" stroke="#ead59c" stroke-width="7" stroke-linecap="round"/>`) + altar14(t) + G14(t, [["mae", 90, 1285, 1.9], ["avo", 250, 1310, 1.9], ["pai", 830, 1310, 1.9], ["menina", 990, 1310, 1.95], ["jovem", -90, 1270, 1.85], ["irma", 1170, 1270, 1.85]].map(([n, x, y, s], i) => [n, x, y, s, { pose: "ora", cara: i % 2 ? "reza" : "feliz", cima: 0.6 }])) + [90, 250, 830, 990, -90, 1170].map((x) => peitoAceso(x, 1290, 1.9, 0.6 * ease((t - 1) / 0.6))).join(""));
  }, { tr: "luz", som: [[0.2, "coro"]], pausa: 0.6 }),
];
