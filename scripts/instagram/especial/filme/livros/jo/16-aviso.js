// inclui: 16-pecas.js
const planos = [
  Q16(1, 1, "“Eu vos disse estas coisas", (t, d) => ceia11(t, Z(t, d, 1.05, 1.26, 540, LARGO ? 850 : 840), { pose: [[0, "maos"], [0.5, "acolhe"]], fala: 1, cara: "feliz", olhar: [[0, -0.6], [0.9, 0.6]] }, (n, i) => ({ cara: i % 3 ? "feliz" : "triste", olhar: 0.8, cima: 0.1, pose: ["maos", "peito", "queixo"][i % 3] }), { luz: 0.8 }), { tr: "luz", som: [[0.2, "vento"]] }),
  Q16(1, 1, "para que não percais a fé.", (t, d) => {
    const c = Z(t, d, 1.02, 1.12), a = S(t * 3) * 3;
    return campo(c, t, "tempestade", { semFlor: 1, nuvem: "#8b95a3" }) + rajada(t, 10) + cam(c, clarao(540, 930, 560, 0.95) + G14(t, [["andre", 60, 1215, 1.95, { pose: "abraca", tomba: 5 + a, cara: "triste" }], ["tiago", 1010, 1215, 1.95, { pose: "abraca", tomba: 5 - a, cara: "triste" }], ["filipe", -130, 1205, 1.85, { pose: "abraca", tomba: 6 + a, cara: "triste" }], ["tome", 1210, 1205, 1.85, { pose: "abraca", tomba: 6 - a, cara: "triste" }], ["joao", 290, 1240, 2.15, { pose: "abraca", tomba: a, cara: "surpresa" }], ["pedro", 640, 1240, 2.25, { dir: 1, pose: "lampada", mao: g(0, 0, 1.2, lamparina(t)), cara: "feliz", olhar: 0.4, cima: 0.2 }]]));
  }, { tr: "funde", som: [[0, "vento"]] }),
  Q16(2, 2, "Eles vos expulsarão das sinagogas;", (t, d) => {
    const u = 1 - ease((t - 0.7) / 0.6), c = Z(t, d, 1.02, 1.1, 540, LARGO ? 850 : 830);
    return porta16(c, t, u, { meio: clarao(540, 800, 420, 0.8) + chefe(4, 540, 1150, 1.7, t, { pose: [[0, "nega"], [0.7, "maos"]], cara: "triste", olhar: 0 }) }) + cam(c, G14(t, [["pedro", lerp(420, 190, ease(t / 1)), 1265, 2.15, { dir: 1, cara: "triste", olhar: 0.7, pose: "peito" }], ["joao", lerp(660, 900, ease(t / 1)), 1265, 2.1, { dir: -1, cara: "triste", olhar: 0.7, pose: "abraca" }]]));
  }, { tr: "funde", musica: "tenso", som: [[0.1, "passos"], [1.2, "porta"]] }),
  Q16(3, 2, "e está chegando o tempo", (t, d) => {
    const u = t / d, c = pan(t, d, 470, 610, 1.05);
    return jerusalem(c, t, "tarde") + multiplica("#5a4a7a", 0.55 * u) + vezes(6, (i) => nuvem(1700 - i * 330 - u * 380, 330 + (i % 2) * 90, 2, 0.75, "#5f5876")) + cam(c, G14(t, [["tiago", 330, 1245, 2.1, { cara: "surpresa", cima: 0.7, pose: "testa" }], ["bartolomeu", 600, 1250, 2.1, { dir: 1, cara: "triste", cima: 0.7, pose: "maos" }], ["menor", 60, 1225, 1.9, { cara: "triste", cima: 0.7 }], ["simao", 860, 1235, 2, { dir: 1, cara: "triste", cima: 0.7 }]])) + rajada(t, 8);
  }, { som: [[0, "vento"]] }),
  Q16(3, 2, "em que todo aquele que vos matar", (t, d) => {
    const c = Z(t, d, 1.04, 1.14, 520);
    return colinas(c, t, "tarde") + multiplica("#8a6a9a", 0.35) + feixe(400, -200, 400, 1300, 90, 330, 0.85) + clarao(400, 100, 700, 0.9) + cam(c, P("estevao", 400, 1250, 2.3, t, { pose: [[0, "ora"], [1, "ceu14"]], cara: "feliz", olhar: 0.2, cima: 1, ajoelha: 1 }) + [[180, 1230, 0.3], [640, 1240, 0.36], [250, 1290, 0.22], [560, 1300, 0.24], [90, 1280, 0.26]].map(([x, y, s]) => g(x, y, s, pedra())).join("") + saulo(890, 1220, 2, t, { dir: -1, pose: "carrega", cara: "serio", olhar: [[0, 0.7], [1.2, -0.4]] }) + g(890, 1035, 1.05, `<path d="M-70 0 Q-10 -34 66 0 L54 66 Q0 84 -60 62Z" fill="#c9a062"/><path d="M-60 24 Q0 0 62 26" stroke="#8a5a2e" stroke-width="8" fill="none"/>`) + G14(t, [["fariseu", 1180, 1215, 1.9, { cara: "triste", pose: "queixo14" }], ["idosa", -90, 1220, 1.9, { cara: "triste", pose: "ora" }]]));
  }, { tr: "funde", som: [[0.2, "sombra"]] }),
  Q16(3, 2, "julgará estar prestando um serviço a Deus.", (t, d) => {
    const u = t / d, x = lerp(300, 560, u), c = [lerp(430, 580, u), Y, 1.08], q = ease((u - 0.55) / 0.4);
    return deserto(c, t, "dia") + cam(c, `<path d="M-900 1160 H2100 V1330 H-900Z" fill="#f3d9a0" opacity=".8"/>` + saulo(x, 1235, 2.2, t, { anda: u < 0.7 ? "anda" : 0, pose: "leva", mao: g(6, -14, 0.4, rolo(t, 1, 0.4, 0)), cara: [[0, "serio"], [d * 0.62, "surpresa"]], olhar: 0.7, cima: [[0, 0], [d * 0.62, 0], [d * 0.7, 1]] }) + g(x - 330, 1240, 1.35, burrico16(t))) + clarao(lerp(900, 700, q), 160, 900 * q, 1) + raios(700, 160, 1200 * q + 1, t, 26, 0.4);
  }, { som: [[0, "passos"], [1.6, "coro"]], pausa: 0.6 }),
  Q16(4, 3, "E eles vos tratarão assim", (t, d) => {
    const c = Z(t, d, 1, 1.1);
    return prisao(c, t) + cam(c, clarao(540, 960, 460, 0.6) + G14(t, [["pedro", 390, 1235, 2.2, { pose: "ora", cara: [[0, "triste"], [0.8, "reza"]], cima: 0.6 }], ["joao", 700, 1235, 2.15, { pose: "peito", cara: "feliz", cima: 0.8 }], ["tiago", -60, 1215, 1.9, { pose: "maos", cara: "triste" }], ["andre", 1140, 1215, 1.9, { pose: "ora", cara: "reza" }]]) + corrente16(60, 1262, 5, 6) + corrente16(850, 1270, 4, -8));
  }, { tr: "funde", som: [[0.1, "porta"]] }),
  Q16(4, 3, "porque não conhecem o Pai, nem a mim.", (t, d) => {
    const c = Z(t, d, 1.02, 1.1);
    return rua(c, t, "tarde") + feixe(540, -200, 540, 1300, 90, 330, 0.7) + clarao(540, 100, 700, 0.8) + cam(c, clarao(540, 900, 520, 0.9) + J(540, 1185, 2.6, t, { pose: [[0, "acolhe"], [1.6, "peito"]], cara: "triste", olhar: S(t * 1.7) * 0.7 }) + corridos16(t, [["homem", 330, 0.6, bolsa(0.8)], ["fariseu", -300, 2.4, ""], ["mulher", 300, 3.4, ""], ["homem2", -330, 5.2, bolsa(0.7)]], 1290, 1.55));
  }, { tr: "luz", som: [[0, "passos"]], pausa: 0.6 }),
  Q16(5, 4, "Mas eu vos disse estas coisas", (t, d) => rosto(t, d, { pose: [[0, "maos"], [0.4, "oferece"]], olhar: [[0, -0.6], [0.8, 0.5]] }, { lados: ["tome", "filipe"], caras: "triste" }), { tr: "funde", musica: "sereno" }),
  Q16(5, 4, "para que, quando chegar esse tempo,", (t, d) => {
    const c = Z(t, d, 1.2, 1.06, 500);
    return prisao(c, t, { janela: "#1d2550", luz: 0.25 }) + multiplica("#4a4a86", 0.35) + cam(c, clarao(720, 990, 420, 0.8) + ap("pedro", 500, 1245, 2.4, t, { dir: 1, pose: [[0, "queixo14"], [1.2, "peito"]], cara: [[0, "triste"], [1.5, "surpresa"]], olhar: 0.5, cima: [[0, -0.5], [1.2, 0.5]] }) + g(790, 1240, 1.2, vela(t)) + corrente16(130, 1262, 5, 5) + G14(t, [["tadeu", 1160, 1215, 1.9, { cara: "triste", pose: "maos" }], ["simao", -90, 1215, 1.9, { cara: "triste", pose: "peito" }]]));
  }, { tr: "funde", som: [[0.2, "sombra"]] }),
  Q16(5, 4, "vos lembreis de que eu vos falei delas.", (t, d) => {
    const u = pop(t, 0.1, 0.5);
    return prisao([540, 740, 1.2], t, { janela: "#1d2550", luz: 0.2 }) + multiplica("#4a4a86", 0.3) + clarao(540, 560, 800 * u, 0.7) + ap("pedro", 270, 1410, 2.6, t, { pose: "peito", cara: "feliz", olhar: 0.6, cima: 0.9 }) + sonho(LARGO ? 780 : 690, 560, 1.12 * u, "lembra16", ret("#9a6650") + clarao(0, 0, 330, 1) + J(-10, 260, 1.6, t, { pose: "acolhe", fala: 1, cara: "riso", olhar: -0.4 }) + ap("joao", 180, 270, 1.3, t, { dir: -1, olhar: 0.7 }) + ap("andre", -200, 270, 1.3, t, { olhar: 0.7 }));
  }, { tr: "luz", som: [[0.1, "coro"]], pausa: 0.6 }),
  Q16(6, 5, "Não vos falei delas desde o princípio,", (t, d) => {
    const c = Z(t, d, 1.02, 1.12, 500);
    return praia(c, t, "dia") + cam(c, g(900, 1120, 0.95, barco(t)) + J(230, 1235, 2.2, t, { anda: t < 0.7 ? "anda" : 0, pose: [[0, "maos"], [0.7, "leva"]], cara: "riso", olhar: 0.7 }) + G14(t, [["pedro", 560, 1245, 2.05, { dir: -1, pose: "jarro", cara: [[0, "surpresa"], [1.1, "riso"]] }], ["andre", 800, 1240, 2, { dir: -1, pose: "peito", cara: [[0, "surpresa"], [1.1, "riso"]] }], ["menino", -120, 1245, 1.9, { pose: "acena", cara: "riso" }]]) + g(570, 1262, 0.9, `<path d="M-90 -10 Q0 -70 90 -10 Q60 24 0 24 Q-60 24 -90 -10Z" fill="none" stroke="#8a6a44" stroke-width="7"/><path d="M-60 -34 L20 22 M-20 -48 L62 14 M60 -34 L-20 22 M20 -48 L-62 14" stroke="#8a6a44" stroke-width="5"/>`));
  }, { tr: "luz", musica: "caminho", som: [[0.1, "agua"]] }),
  Q16(6, 5, "porque estava convosco.", (t, d) => {
    const x = t * 110, c = [540, Y, 1.05];
    return colinas([540 + t * 70, Y, 1.05], t, "dia") + cam(c, g(980 + x, 1262, 1, ovelha(t * 2)) + G14(t, [["tiago", 60 + x, 1220, 1.9, { anda: "anda", dir: 1, cara: "riso", pose: undefined }], ["joao", 260 + x, 1240, 2, { anda: "anda", dir: 1, cara: "riso", olhar: 0.8 }], ["J", 500 + x, 1235, 2.25, { anda: "anda", dir: 1, cara: "riso", olhar: [[0, 0.7], [0.8, -0.7]], pose: "acolhe" }], ["pedro", 760 + x, 1240, 2.05, { anda: "anda", dir: 1, cara: "riso", olhar: -0.8 }], ["filipe", -150 + x, 1210, 1.85, { anda: "anda", dir: 1, cara: "riso" }]])) + bando(300 + t * 120, 400, t, 5, "#fff");
  }, { tr: "desliza", som: [[0.1, "passos"], [0.6, "risada"]], pausa: 0.6 }),
  Q16(7, 5, "Agora, porém, vou para aquele que me enviou,", (t, d) => {
    const c = Z(t, d, 1.03, 1.15, 560);
    return cenaculo(c, t, { semLampada: 1, luz: 0.25 }) + multiplica("#5a5a8f", 0.3) + feixe(700, -200, 600, 1300, 110, 420, 0.75) + clarao(700, 60, 800, 0.9) + cam(c, clarao(600, 860, 480, 0.8) + G14(t, [["pedro", 90, 1210, 1.95, { cara: "triste" }], ["J", 560, 1235, 2.4, { dir: 1, pose: [[0, "peito"], [1, "umDedo"]], fala: 1, olhar: 0.4, cima: 0.9 }], ["tome", 1010, 1210, 1.9, { cara: "triste" }], ["mateus", -130, 1200, 1.85, { cara: "triste" }], ["bartolomeu", 1220, 1200, 1.85, { cara: "triste" }]]));
  }, { tr: "luz", musica: "noite", som: [[0.3, "coro"]] }),
  Q16(7, 5, "e nenhum de vós me pergunta:", (t, d) => {
    const c = pan(t, d, 260, 830, 1.2);
    return cenaculo(c, t, { luz: 0.3 }) + cam(c, G14(t, [["tiago", -60, 1200, 1.9], ["bartolomeu", 130, 1225, 2, {}], ["andre", 330, 1235, 2.1, {}], ["tadeu", 540, 1225, 2, {}], ["menor", 740, 1235, 2.1, {}], ["filipe", 940, 1225, 2, {}], ["simao", 1140, 1200, 1.9]].map(([n, x, y, s], i) => [n, x, y, s, { cara: "triste", pose: ["maos", "queixo14", "peito", "coca16", "maos", "queixo14", "peito"][i], olhar: [[0, i % 2 ? 0.9 : -0.9], [0.5 + i * 0.24, i % 2 ? -0.7 : 0.8]], cima: -0.7 }])) + toalha(1120, servida(t, 1120)));
  }),
  Q16(7, 5, "‘Para onde vais?’", (t, d) => {
    const c = Z(t, d, 1.02, 1.12);
    return campo(c, t, "noite", { estrada: 1, luz: 0.7 }) + cam(c, clarao(540, 1000, 520, 0.7) + G14(t, [["filipe", 250, 1300, 2, { dir: 1, cara: "surpresa", pose: "testa", cima: 0.3 }], ["menor", 850, 1300, 2, { dir: -1, cara: "surpresa", pose: "queixo14", cima: 0.3 }], ["tadeu", -60, 1280, 1.9, { cara: "triste" }], ["simao", 1150, 1280, 1.9, { cara: "triste" }]])) + letreiro("?", 540, 560, 230, t, 0.2, "#ffe9b0");
  }, { tr: "funde", pausa: 0.6 }),
  Q16(8, 6, "Ao contrário, porque eu vos disse estas coisas,", (t, d) => {
    const c = Z(t, d, 1.05, 1.18, 560);
    return naSala(t, c, [["andre", 60, 1200, 1.85, { cara: "triste" }], ["tiago", 1070, 1200, 1.85, { cara: "triste" }], ["J", 380, 1235, 2.3, { dir: 1, pose: [[0, "maos"], [0.6, "oferece"]], fala: 1, cara: "feliz", olhar: 0.7 }], ["joao", 730, 1245, 2.15, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7, cima: [[0, 0.3], [1.2, -0.6]] }]], { sala: { luz: 0.3 } });
  }, { tr: "funde" }),
  Q16(8, 6, "a tristeza tomou conta do vosso coração.", (t, d) => cenaculo([540, 720, 1.38], t, { semLampada: 1, luz: 0.3 }) + multiplica("#5a5a9a", 0.42) + (LARGO ? ap("tome", -190, 1440, 2.6, t, { pose: "queixo14", cara: "triste", cima: -0.6 }) + ap("andre", 1280, 1440, 2.6, t, { dir: -1, pose: "peito", cara: "triste", cima: -0.6 }) : "") + ap("pedro", 800, 1470, 2.85, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.5, cima: -0.6, lagrima: 1 }) + ap("joao", 280, 1480, lerp(2.9, 3.05, t / d), t, { pose: "peito", cara: "triste", olhar: 0.4, cima: [[0, 0], [1, -0.8]], lagrima: 1, balanca: 1 }) + op(0.8, chuva(t, 40, 0.25)), { tr: "funde", som: [[0.1, "vento"]], pausa: 0.6 }),
  Q16(9, 7, "Mas eu vos digo a verdade:", (t, d) => {
    const c = Z(t, d, 1.08, 1.24, 560);
    return naSala(t, c, [["joao", 100, 1210, 1.95, { cara: "triste" }], ["filipe", 1090, 1205, 1.85, { cara: "triste" }], ["pedro", 760, 1245, 2.2, { dir: -1, pose: "maos", cara: [[0, "triste"], [0.9, "surpresa"]], olhar: 0.7, cima: [[0, -0.5], [0.8, 0.3]] }], ["J", 420, 1235, 2.35, { dir: 1, pose: [[0, "maos"], [0.3, "maoNoOmbro"]], fala: 1, olhar: 0.7 }]]);
  }, { tr: "luz", musica: "sereno" }),
  Q16(9, 7, "convém a vós que eu vá.", (t, d) => {
    const u = ease(t / d), c = Z(t, d, 1, 1.06);
    return campo(c, t, "madrugada", { luz: 1, semArvore: 1 }) + cam(c, viaDeLuz(540, 1080, 1) + clarao(540, lerp(980, 860, u), 420, 1) + J(540, lerp(1210, 1120, u), lerp(2, 1.4, u), t, { anda: "anda", pose: "acolhe", cara: "riso", olhar: [[0, 0], [1, -0.5]] }) + G14(t, [["andre", 90, 1290, 2, { cara: "triste", pose: "maos" }], ["tome", 990, 1290, 2, { cara: "triste", pose: "peito" }], ["mateus", -120, 1270, 1.9, { cara: "triste" }], ["tadeu", 1200, 1270, 1.9, { cara: "triste" }]]));
  }, { tr: "luz", som: [[0.1, "passos"]] }),
  Q16(9, 7, "Porque, se eu não for, o Consolador não virá a vós;", (t, d) => {
    const c = Z(t, d, 1.12, 1.02), u = t / d;
    return cam(c, ceu("noite"), 0.08) + estrelas(t, 60, 800) + clarao(700, 330, 520, 0.8) + g(700, 330, 0.42, espirito(t, 1, 180)) + vezes(7, (i) => nuvem(-300 + i * 260 + u * 60, 330 + (i % 2) * 70, 1.7, 0.9, "#5a628f")) + cam(c, `<path d="M-900 1130 Q300 1090 2100 1130 V2400 H-900Z" fill="#2a3462"/>` + sobrado(t, 540, 1160, 1.05, 1) + g(170, 1230, 1.3, oliveira(t, 1, 1)) + g(960, 1230, 1.3, oliveira(t, 2, 1)) + g(-220, 1220, 1.3, oliveira(t, 3, 1)) + g(1290, 1220, 1.3, oliveira(t, 4, 1)));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  Q16(9, 7, "mas, se eu for, eu o enviarei a vós.", (t, d) => {
    const c = Z(t, d, 1, 1.08), u = ease(t / 1.2), l = [["andre", -130], ["tiago", 40], ["joao", 210], ["pedro", 880], ["filipe", 1050], ["tome", 1220]], q = (t - 0.7) / 1.2;
    return cenaculo(c, t, { semLampada: 1, janela: "ouro", luz: 0.8 }) + clarao(540, 250, 1000, 0.9) + sopro(t, 0.6, "#fff3c8") + pombaDeLuz(t, 540, lerp(120, LARGO ? 400 : 410, u), 0.95) + cam(c, l.map(([n, x], i) => ap(n, x, 1215 + (i % 2) * 18, 1.95, t, { dir: x < 540 ? 1 : -1, pose: i % 2 ? "ora" : "peito", cara: [[0, "surpresa"], [0.9 + i * 0.08, "riso"]], cima: 0.8, olhar: 0.4 })).join("") + MARIA16(540, 1240, 2.15, t, { cara: "feliz", cima: 0.7 }) + linguas(t, [...l.map(([, x], i) => [x, 660 + (i % 2) * 18]), [540, 625]], q));
  }, { tr: "luz", musica: "gloria", som: [[0, "vento"], [0.5, "coro"]], pausa: 0.8 }),
];
function burrico16(t) { return jumento(t, 1); }
function corridos16(t, l, y, s) { return l.map(([n, v, k, m], i) => { const x = v > 0 ? -760 + ((k * 330 + t * v) % 2600) : 1840 - ((k * 330 - t * v) % 2600); return Math.abs(x - 540) < 1 ? "" : quem(n, x, y + (i % 2) * 24, s, t, { anda: "anda", dir: v > 0 ? 1 : -1, cara: "serio", olhar: 0.8, cima: -0.7, pose: "levaDois", mao: m, k: i * 1.3 }); }).join(""); }
