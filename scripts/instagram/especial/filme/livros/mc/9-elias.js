// inclui: ../../roteiros/mc-9-2-10.js
const Q = (f, v, t, d, o = {}) => ({ f, ref: `Mc 9,${v}`, t, d, ...o });
const chao = (cor = "#efd9a0") => `<path d="M-900 1130 Q200 1090 1000 1130 T2400 1110 V1262 Q1500 1240 700 1272 T-900 1280Z" fill="${cor}"/>`;
const pedrinha = (r = 0) => `<g transform="rotate(${n1(r)})"><path d="M-62 30 Q-74 -34 -20 -44 Q50 -52 64 -6 Q66 34 40 36 Q-20 42 -62 30Z" fill="#b8ab9c"/><path d="M-20 -44 Q50 -52 64 -6 Q20 -26 -20 -44Z" fill="#fff" opacity=".25"/></g>`;
const curva = (t, k = 0) => g(0, 0, 1, arvore(t, k), 9 + S(t * 6 + k) * 5);
const grade = (x, y0, y1, n, passo) => `<path d="${Array.from({ length: n }, (_, i) => `M${x + i * passo} ${n1(y0)} V${n1(y1)}`).join(" ")} M${x - 40} ${n1(y1 - 90)} H${x + (n - 1) * passo + 40} M${x - 40} ${n1(y1 - 740)} H${x + (n - 1) * passo + 40}" stroke="#1b1a2c" stroke-width="24" stroke-linecap="round"/>`;

const planos = [
  Q(1, 1, "E dizia-lhes ainda:", (t, d) => {
    const c = chaves(t, [[0, 540, 790, 0.98], [d, 540, 770, 1.12]]);
    return colinas(c, t, "tarde") + cam(c, clarao(540, 820, 560, 0.7) + rocha(540, 1180, 1.7) + P("jesus", 540, 1130, 2.1, t, { pose: [[0, "maos"], [0.5, "abre"]], fala: 1, cara: "feliz", olhar: [[0, -0.7], [0.5, -0.7], [1, 0.6]] }) + tres(t, [["pedro", 150, 1200, 1.8, { pose: "maos", cara: "feliz", olhar: 0.7, cima: 0.3 }], ["tiago", 930, 1200, 1.8, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7, cima: 0.3 }], ["joao", 1230, 1185, 1.75, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }]]) + P("andre", -150, 1185, 1.75, t, { pose: "peito", cara: "riso", olhar: 0.7 })) + bando(200 + t * 170, 380, t, 5, "#6a3f3a");
  }, { som: [[0.1, "vento"]] }),
  Q(1, 1, "“Em verdade vos digo:", (t, d) => {
    const s = lerp(3.3, 3.8, ease(t / d));
    return colinas([540, 720, 1.4], t, "tarde") + clarao(540, 760, 1000, 0.9) + P("jesus", 540, 1470 + (s - 3.3) * 170, s, t, { pose: [[0, "peito"], [0.6, "estende"]], fala: 1, cara: "feliz", olhar: [[0, 0.5], [d, -0.2]] }) + vezes(7, (i) => { const u = (t * 0.35 + i / 7) % 1; return g(lerp(-400, 1500, u), 420 + sem(i) * 700 + S(t * 3 + i) * 50, 1, `<path d="M-22 0 Q0 -20 22 0 Q0 18 -22 0Z" fill="#e8a94a"/>`, t * 160 + i * 50); });
  }),
  Q(2, 1, "alguns dos que estão aqui", (t, d) => {
    const x = lerp(230, 850, ease(t / d)), c = [x, 750, 1.12], p = (i) => (Math.abs(x - [230, 540, 850][i]) < 170 ? 1 : 0);
    return colinas(c, t, "tarde") + multiplica("#8a6a9a", 0.35) + cam(c, clarao(x, 760, 520, 1) + tres(t, [["pedro", 230, 1370, 2.9, { pose: p(0) ? "peito" : "parado", cara: p(0) ? "surpresa" : "feliz", cima: p(0) ? 0.5 : 0 }], ["tiago", 540, 1390, 2.9, { pose: p(1) ? "peito" : "parado", cara: p(1) ? "surpresa" : "feliz", cima: p(1) ? 0.5 : 0 }], ["joao", 850, 1370, 2.9, { pose: p(2) ? "maos" : "parado", cara: p(2) ? "riso" : "feliz", cima: p(2) ? 0.5 : 0 }]]));
  }, { tr: "desliza" }),
  Q(2, 1, "não provarão a morte", (t, d) => {
    const v = 0.5 + 0.5 * S(t * 7), c = [540, 780, lerp(1.05, 1.2, t / d)];
    return deserto(c, t, "noite", ["#3a4378", "#333b6c", "#2c3360"]) + estrelas(t, 60, 800) + cam(c, clarao(560, 900, 560 + 60 * v, 0.95) + P("pedro", 330, 1240, 2.4, t, { pose: "oferece", cara: [[0, "surpresa"], [d * 0.6, "feliz"]], olhar: 0.7, cima: -0.3, tomba: 5 }) + joao(800, 1240, 2.4, t, { dir: -1, pose: "oferece", cara: [[0, "surpresa"], [d * 0.6, "riso"]], olhar: 0.7, cima: -0.3, tomba: 5 }) + g(560, 960, 1.5, lamparina(t, 0)) + g(612, 957, 1.5 + (0.3 - 0.75 * v) * (1 - ease((t - d * 0.5) / 0.6)) + 0.5 * ease((t - d * 0.5) / 0.6), chama(t), 22 * v)) + rajada(t, 9);
  }, { tr: "funde", som: [[0, "vento"]] }),
  Q(2, 1, "sem antes verem o Reino de Deus", (t, d) => {
    const u = ease(t / (d * 0.85)), y = lerp(1180, 660, u), c = [540, 790, 1];
    return ceu("madrugada") + op(u, ceu("ouro")) + clarao(540, y, 500 + 700 * u, 1) + raios(540, y, 1500 * u, t, 30, 0.6) + `<circle cx="540" cy="${n1(y)}" r="150" fill="#fff6d0"/>` + monte(1000, 70, 1, "#a87f8a") + cam(c, monte(1130, 30, 3, "#6f8f5a") + tres(t, [["pedro", lerp(-80, 200, sai(t / 1)), 1210, 2, { anda: t < 0.9 ? "corre" : 0, pose: t < 0.9 ? undefined : "apontaAlto", cara: "surpresa", olhar: 0.6, cima: 0.6 }], ["tiago", lerp(260, 520, sai(t / 1.1)), 1245, 2, { anda: t < 1 ? "corre" : 0, pose: t < 1 ? undefined : "procura", cara: "riso", olhar: 0.3, cima: 0.8 }], ["joao", lerp(1160, 860, sai(t / 1)), 1210, 2, { dir: -1, anda: t < 0.9 ? "corre" : 0, pose: t < 0.9 ? undefined : "alegria", cara: "riso", olhar: 0.6, cima: 0.6 }]]));
  }, { tr: "luz", som: [[0.2, "passos"], [0.9, "coro"]] }),
  Q(2, 1, "chegar com poder.”", (t, d) => {
    const u = ease(t / (d * 0.7)), x = lerp(-700, 540, u), c = chaves(t, [[0, 440, 790, 1.12], [d, 540, 760, 0.98]]);
    return colinas(c, t, "ouro") + cam(c, vezes(4, (i) => g(-180 + i * 480, 1120, 1.25, curva(t, i)))) + clarao(x, 640, 1300, 1) + raios(x, 640, 1700, t, 34, 0.75) + luzViva(x, 640, 150, t) + cam(c, vezes(11, (i) => g(-420 + i * 190, 1240 + (i % 2) * 40, 1.4 * pop(t, 0.2 + i * 0.09, 0.5), flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3]))) + P("menina", 220, 1220, 2.2, t, { pose: [[0, "cobre"], [0.6, "alegria"]], cara: [[0, "surpresa"], [0.6, "riso"]], cima: 0.8, olhar: 0.5, balanca: 1.4 }) + P("idoso", 860, 1220, 2.1, t, { dir: -1, pose: [[0, "maos"], [0.8, "ergue"]], cara: [[0, "surpresa"], [0.8, "riso"]], cima: 0.8, olhar: 0.5, balanca: 1.4 })) + rajada(t, 7);
  }, { som: [[0, "vento"], [0.6, "coro"]] }),

  Q(3, 11, "E lhe perguntaram:", (t, d) => {
    const x = 640 + t * 120, c = [x - 60, 790, 1.04], v = sai(t / 1.1);
    return colinas(c, t, "tarde") + cam(c, chao("#eac08a") + P("jesus", x + 190, 1200, 2.2, t, { anda: "anda", cara: "feliz", olhar: [[0, 0.6], [0.7, 0.6], [1, -0.8]] }) + tres(t, [["joao", x - 560 + 60 * v, 1190, 1.95, { anda: "corre", cara: "riso", olhar: 0.7 }], ["tiago", x - 370 + 60 * v, 1215, 1.95, { anda: "corre", cara: "surpresa", olhar: 0.7 }], ["pedro", x - 330 + 150 * v, 1235, 2.05, { anda: "corre", pose: "maos", cara: "riso", fala: 1, olhar: 0.7 }]]) + g(x - 760, 1240, 1.1, ovelha(t * 3)));
  }, { tr: "funde", musica: "caminho", som: [[0, "passos"], [0.8, "passos"]] }),
  Q(4, 11, "“Por que os fariseus e os escribas dizem", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1.14], [d, 540, 780, 1]]), a = pop(t, 0.15, 0.6);
    return sinagoga(c, t) + cam(c, P("fariseu", 210, 1200, 2.3, t, { pose: [[0, "peito"], [0.5, "aponta"]], fala: 1, cara: "serio", olhar: 0.7, cima: -0.1 }) + P("fariseu", 900, 1200, 2.3, t, { dir: -1, pose: [[0, "prega"], [1.4, "apontaAlto"]], fala: t > 1 ? 1 : 0, cara: "serio", olhar: 0.7, k: 5, roupa: { tunica: "#e8dcc0", manto: "#8a5a4a", faixa: "#8a5a4a", cabelo: "#d9d5cc" } }) + g(550, 1000, [1.15, 1.15], rolo(t * 1.3, 1, Math.min(1, a), 6), S(t * 3) * 2) + P("menino", 1260, 1220, 2, t, { dir: -1, pose: "procura", cara: "surpresa", olhar: 0.8, k: 8 }));
  }, { tr: "desliza", som: [[0.15, "vento"]] }),
  Q(4, 11, "que Elias deve vir primeiro?”", (t, d) => {
    const x = lerp(120, 660, t / d), c = [540, 780, lerp(1, 1.08, t / d)];
    return ret("#4a2f24") + cam(c, clarao(540, 700, 900, 0.7) + g(540, 760, [3.9, 3.9], rolo(9, 1, 1, 0)) + `<path d="M-150 1090 Q300 1050 700 1086 T1230 1070 V1262 H-150Z" fill="#e2bf80"/><path d="M-150 1090 Q300 1050 700 1086 T1230 1070" stroke="#a9782f" stroke-width="9" fill="none"/>` + g(1000, 1090, 1.2, palmeira(t)) + g(60, 1090, 0.9, palmeira(t, 2)) + elias(x, 1190, 2.2, t, { anda: "anda", pose: "lampada", cara: "serio", olhar: 0.7, mao: `<path d="M0 150 V-120 Q0 -170 44 -160" stroke="#7d5230" stroke-width="15" fill="none" stroke-linecap="round"/>` })) + letreiro("Elias", 540, 400, 150, t, 0.3, OURO, 0.06);
  }, { tr: "sobe", som: [[0.2, "passos"], [1, "passos"]] }),

  Q(5, 12, "Ele lhes respondeu: “Elias, quando vier primeiro,", (t, d) => {
    const c = chaves(t, [[0, 400, 780, 1.2], [d, 540, 780, 1.04]]);
    return colinas(c, t, "tarde") + cam(c, chao("#eac08a") + rocha(280, 1200, 1.3) + P("jesus", 290, 1180, 2.35, t, { pose: [[0, "maos"], [0.7, "estende"], [2, "prega"]], fala: 1, cara: "feliz", olhar: 0.7 }) + tres(t, [["pedro", 650, 1230, 2, { dir: -1, pose: [[0, "procura"], [1.4, "peito"]], cara: [[0, "surpresa"], [1.4, "feliz"]], olhar: 0.8, cima: 0.2 }], ["joao", 860, 1205, 2, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.8, cima: 0.2 }], ["tiago", 1070, 1230, 2, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.8, cima: 0.2 }]])) + g(lerp(1300, 700, t / d), 560 + S(t * 5) * 50, 1.2, borboleta(t, "#fff6d0"));
  }, { tr: "funde" }),
  Q(5, 12, "restaurará todas as coisas.", (t, d) => {
    const c = [540, 790, lerp(1.08, 1, t / d)], ps = [[-120, 0], [0, 0], [120, 0], [-60, 1], [60, 1], [0, 2]], u = ease((t - 0.3) / 0.8);
    return deserto(c, t, "madrugada") + op(u, colinas(c, t, "ouro")) + cam(c, clarao(700, 940, 700 * u, 0.9) + ps.map(([x, l], i) => { const v = sai((t - 0.15 - i * 0.16) / 0.5); return g(lerp(700 + x * 3.4, 700 + x * 1.15, v), lerp(1230, 1190 - l * 84, v) - 260 * S(PI * v) * (1 - v * 0.4), 1.25, pedrinha(260 * (1 - v))); }).join("") + (t > 1.2 ? g(700, 985, 1.4 * pop(t, 1.2, 0.5), chama(t)) : "") + elias(260, 1210, 2.3, t, { pose: [[0, "abre"], [0.4, "ergue"]], cara: [[0, "serio"], [1.2, "riso"]], olhar: 0.7, cima: [[0, 0], [0.6, 0.6]], balanca: 0.8 }) + g(1030, 1180, 1.5 * ease((t - 0.7) / 0.8), arvore(t, 2)) + g(20, 1180, 1.4 * ease((t - 0.9) / 0.8), arvore(t, 5)) + vezes(6, (i) => g(420 + i * 130, 1310, 1.2 * pop(t, 1 + i * 0.08, 0.4), flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3]))));
  }, { tr: "luz", som: [[0.3, "batida"], [0.8, "batida"], [1.3, "coro"]] }),
  Q(6, 12, "E, como está escrito a respeito do Filho do Homem,", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1.22], [d, 540, 770, 1.04]]);
    return sinagoga(c, t) + multiplica("#5a4a70", 0.55) + cam(c, clarao(540, 900, 760, 0.9) + P("jesus", 540, 1180, 2.7, t, { pose: "abre", cara: "serio", olhar: [[0, -0.6], [d * 0.6, 0.5], [d, 0]], cima: [[0, -0.7], [d * 0.7, -0.7], [d * 0.9, 0.1]] }) + g(540, 1010, 1.35, rolo(t * 1.1, 1, 1, 6)) + g(140, 1140, 1.8, lamparina(t)) + g(910, 1140, 1.8, lamparina(t + 2)));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  Q(6, 12, "ele deve sofrer muito", (t, d) => {
    const x = lerp(230, 560, t / d), c = [540, 790, 1.03], q = Math.abs(S(t * 2.6));
    return ceu("tempestade") + cam(c, `<path d="M-900 1500 L1100 760 L2200 600 V2600 H-900Z" fill="#4d5266"/>`, 0.5) + cam(c, cruzes(1010, 830, 0.42, "#2a2d3e"), 0.5) + cam(c, `<path d="M-900 1320 L1900 1020 V2600 H-900Z" fill="#6b6472"/><path d="M-900 1320 L1900 1020 V1052 L-900 1360Z" fill="#8d8390"/>` + clarao(x, 860, 620, 0.85) + P("jesus", x, 1216 - (x - 230) * 0.107, 2.4, t, { anda: "anda", pose: "carrega", cara: "triste", olhar: 0.7, cima: 0.1, tomba: 8 + 6 * q, balanca: -1.6 })) + chuva(t, 60, 0.4) + rajada(t, 9);
  }, { tr: "funde", som: [[0, "vento"], [0.4, "sombra"]] }),
  Q(6, 12, "e ser desprezado.", (t, d) => {
    const u = ease((t - 0.2) / (d * 0.8)), c = [540, 790, lerp(1.12, 1, t / d)], vai = [["fariseu", 330, -1], ["mulher", 210, -1], ["homem2", 60, -1], ["homem", 770, 1], ["idosa", 900, 1], ["fariseu", 1050, 1]];
    return colinas(c, t, "tarde") + multiplica("#6a6488", 0.6) + cam(c, vai.map(([p, x, l], i) => P(p, x + l * 420 * u, 1150 + (i % 2) * 24, 1.85, t, { dir: l, anda: "anda", cara: "serio", olhar: 0.5, k: i * 1.6 })).join("") + clarao(540, 860, 560, 0.8) + P("jesus", 540, 1220, 2.4, t, { pose: [[0, "estende"], [0.9, "peito"]], cara: "triste", olhar: [[0, 0.6], [0.8, -0.5], [d, 0]] }) + g(lerp(1000, 760, u), 1260, [-1.35, 1.35], ovelha(t * 2)));
  }, { som: [[0.2, "passos"], [1, "passos"]] }),

  Q(7, 13, "Mas eu vos digo que Elias já veio,", (t, d) => {
    const u = ease((t - d * 0.38) / 0.6), c = [540, 780, lerp(1.02, 1.12, t / d)];
    return op(1 - u, deserto(c, t, "madrugada")) + op(u, jordao(c, t, "ouro")) + clarao(540, 760, 700 + 300 * S(u * PI), 0.8) + raios(540, 760, 1100, t, 24, 0.2 + 0.4 * S(u * PI)) + cam(c, op(1 - u, elias(540, 1200, 2.7, t, { pose: "apontaAlto", cara: "serio", olhar: 0.2, cima: 0.3 })) + op(u, P("joao", 540, 1200, 2.7, t, { pose: [[0, "apontaAlto"], [d * 0.7, "abre"]], cara: "riso", olhar: 0.2, cima: 0.3, k: 8 }) + P("mulher", 160, 1240, 1.9, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + P("homem2", 930, 1240, 1.9, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 })));
  }, { tr: "luz", som: [[0.2, "vento"], [1, "agua"]] }),
  Q(7, 13, "e fizeram com ele tudo o que quiseram,", (t, d) => {
    const u = ease((t - 0.5) / 0.4), c = chaves(t, [[0, 540, 800, 1.2], [d, 540, 770, 1.02]]);
    return ret("#2e2d48") + cam(c, `<rect x="-600" y="-400" width="2300" height="1550" fill="#3d3c5c"/>${vezes(24, (i) => `<rect x="${-560 + (i % 6) * 380 + (Math.floor(i / 6) % 2) * 170}" y="${120 + Math.floor(i / 6) * 260}" width="290" height="110" rx="16" fill="#fff" opacity=".045"/>`)}<path d="M700 620 V470 Q780 390 860 470 V620Z" fill="#9fb0e8"/><rect x="-600" y="1130" width="2300" height="1300" fill="#2a2942"/>` + feixe(780, 470, 480, 1240, 70, 260, 0.45) + P("joao", 550, 1210, 2.4, t, { pose: [[0, "abre"], [0.6, "maos"], [1.3, "ora"]], cara: [[0, "serio"], [1.2, "triste"]], olhar: 0.4, cima: [[0, 0], [1.2, 0.7]] }) + g(0, -1100 * (1 - u), 1, grade(175, 260, 1230, 6, 130)));
  }, { tr: "funde", som: [[0.75, "porta"]] }),
  Q(7, 13, "como está escrito a seu respeito.”", (t, d) => {
    const c = chaves(t, [[0, 480, 780, 1.12], [d, 560, 760, 1.2]]);
    return colinas(c, t, "tarde") + cam(c, chao("#eac08a") + clarao(560, 860, 640, 0.7) + tres(t, [["pedro", 190, 1230, 2.2, { pose: [[0, "maos"], [0.7, "peito"]], cara: [[0, "surpresa"], [0.7, "triste"]], olhar: 0.6, cima: [[0, 0.2], [0.8, -0.6]] }], ["tiago", 940, 1230, 2.2, { dir: -1, pose: [[0, "procura"], [0.9, "ora"]], cara: [[0, "surpresa"], [1, "reza"]], olhar: 0.6, cima: [[0, 0.2], [1, -0.6]] }]]) + joao(690, 1215, 2.2, t, { dir: -1, pose: "peito", cara: [[0, "triste"], [1.3, "feliz"]], olhar: 0.8, cima: 0.4 }) + P("jesus", 420, 1205, 2.45, t, { pose: [[0, "parado"], [0.5, "estende"]], fala: 1, cara: "feliz", olhar: 0.8 }));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
];
