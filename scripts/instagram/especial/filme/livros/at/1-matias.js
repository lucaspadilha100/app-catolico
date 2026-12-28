// inclui: 1-pecas.js
const A1 = atosA(1);
const doisNomes = (t, o0 = {}, o1 = {}, y = 1290, s = 2.5, xs = [300, 780]) => turmaA(t, [["barsabas", xs[0], y, s, { dir: 1, ...o0 }], ["matias", xs[1], y, s, { dir: -1, ...o1 }]]);
const luzNoPeito = (x, y, s, t, u = 1) => u <= 0 ? "" : g(x, y - 116 * s, 0.42 * s * u * (1 + 0.07 * S(t * 6)), `<circle r="120" fill="url(#clarao)"/><path d="M0 44 C-70 0 -56 -58 0 -30 C56 -58 70 0 0 44Z" fill="#ffb03a"/><path d="M0 28 C-36 2 -30 -28 0 -14 C30 -28 36 2 0 28Z" fill="#fff0b8"/>`);
const vasoA = (t, s = 1, u = 0) => g(0, 0, s, `<path d="M-22 -64 H22 V-44 Q54 -26 46 14 Q40 46 0 46 Q-40 46 -46 14 Q-54 -26 -22 -44Z" fill="#c9743f"/><ellipse cy="-64" rx="24" ry="8" fill="#7a3f22"/><path d="M-46 -4 H46 M-44 12 H44" stroke="#f3dcb0" stroke-width="6"/>`);
const pedrinhaA = (txt, s = 1, cor = "#f3ead6") => g(0, 0, s, `<path d="M-74 6 Q-80 -34 -30 -42 Q40 -50 72 -20 Q86 20 40 36 Q-50 46 -74 6Z" fill="${cor}" stroke="#a8926a" stroke-width="6"/><text y="10" text-anchor="middle" font-family="Literata" font-weight="700" font-size="34" fill="#4a2f1a">${txt}</text>`);
const planos = [
  A1("23a", "Então apresentaram dois homens.", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return quartoA(1)(c, t) + cam(c, clarao(540, 900, 560, 0.7) + turmaA(t, [["pedro", 540, 1130, 1.8, { pose: "abre", cara: "feliz" }], ["avo1", 60, 1120, 1.6], ["dama1", 1010, 1120, 1.6], ["homemA", -160, 1115, 1.6], ["avoh", 1230, 1115, 1.6]], { olhar: 0.6 }) + turmaA(t, [["barsabas", lerp(60, 330, sai(t / 0.8)), 1290, 2.3, { anda: t < 0.8 ? "anda" : 0, cara: "surpresa", pose: t < 0.8 ? undefined : "peito" }], ["matias", lerp(1020, 750, sai(t / 0.8)), 1290, 2.3, { dir: -1, anda: t < 0.8 ? "anda" : 0, cara: "surpresa", pose: t < 0.8 ? undefined : "maos" }]]));
  }, { tr: "funde", musica: "caminho", som: [[0.1, "passos"]] }),
  A1("23a", "Um era José, chamado Barsabás,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 760);
    return quartoA(2)(c, t) + cam(c, turmaA(t, [["avo1", 60, 1300, 2.2, { cara: "riso", olhar: 0.7, pose: "ora" }], ["menino", 1010, 1310, 2.4, { cara: "riso", olhar: 0.7, cima: 0.5, pose: "oferece", mao: g(20, 0, 0.7, pao(1)) }], ["barsabas", 540, 1390, 3, { pose: [[0, "noPeito"], [1.4, "acolhe"]], cara: [[0, "surpresa"], [1, "riso"]], olhar: [[0, 0], [1.4, 0.4]], cima: [[0, 0], [1.4, -0.3]] }]]) + nomeA("José Barsabás", 540, 470, t, 0.15, 84));
  }, { som: [[0.9, "risada"]] }),
  A1("23a", "que tinha o sobrenome de Justo.", (t, d) => {
    const c = [lerp(470, 600, ease(t / d)), 790, 1.05];
    return vila(c, t, "ouro") + cam(c, turmaA(t, [["barsabas", 330, 1250, 2.4, { dir: 1, pose: "oferece", mao: g(0, -10, 0.95, pao(1)), cara: "riso", olhar: 0.6, cima: -0.3 }], ["avo1", 760, 1255, 2.05, { cara: "riso", pose: "maos", olhar: 0.7 }], ["menino", 980, 1265, 2.1, { cara: "riso", pose: "alegria", olhar: 0.7 }], ["menina2", -30, 1255, 2.1, { cara: "riso", pose: "maos", olhar: 0.6 }], ["homemB", 1270, 1240, 2, { cara: "feliz", olhar: 0.7 }]]) + g(620, 1280, 1.1, caoA(t, 0, { lingua: 1, cima: 0.5 })) + nomeA("Justo", 330, 520, t, 0.2, 92));
  }, { tr: "luz", som: [[0.4, "risada"]] }),
  A1("23a", "O outro era Matias.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 760);
    return quartoA(3)(c, t) + cam(c, turmaA(t, [["tome", 60, 1300, 2.3, { cara: "riso", olhar: 0.7, pose: "estende" }], ["moca1", 1020, 1300, 2.2, { cara: "riso", olhar: 0.6, pose: "maos" }], ["matias", 540, 1390, 3, { dir: -1, pose: "noPeito", cara: [[0, "surpresa"], [0.8, "feliz"]], olhar: 0.2 }]]) + nomeA("Matias", 540, 470, t, 0.1, 96));
  }, { tr: "desliza", som: [[0.5, "risada"]] }),
  A1("24a", "E rezaram assim: “Senhor,", (t, d) => {
    const c = [540, lerp(850, 770, ease(t / d)), 1.05];
    return quartoA(0, { noite: 1, breu: 0.35 })(c, t) + cam(c, doAlto(t, 540, 0.9) + turmaA(t, [["dama0", 90, 1120, 1.65], ["tome", 310, 1115, 1.65], ["tiagoAlfeu", 770, 1115, 1.65], ["dama1", 990, 1120, 1.65], ["parente1", -140, 1115, 1.65], ["parente2", 1220, 1115, 1.65]], { cara: "reza", pose: "ora" }) + turmaA(t, [["barsabas", 200, 1290, 2.1], ["pedro", 540, 1300, 2.3, { fala: 1, cima: 0.7, pose: "maos", cara: "feliz" }], ["matias", 880, 1290, 2.1], ["joao", -130, 1270, 2], ["andre", 1210, 1270, 2]], { cara: "reza", pose: "ora" }));
  }, { tr: "luz", musica: "noite", som: [[0.3, "coro"]] }),
  A1("24a", "tu conheces o coração de todos.", (t, d) => {
    const c = [lerp(460, 620, ease(t / d)), 780, 1.06], l = [["avo1", 120, 1280, 2.2], ["mateus", 400, 1290, 2.2], ["menina", 660, 1290, 2.3], ["parente3", 930, 1285, 2.2], ["moca2", -160, 1270, 2.1], ["avoh", 1220, 1270, 2.1]];
    return quartoA(1, { noite: 1, breu: 0.7 })(c, t) + cam(c, turmaA(t, l, { cara: "reza", pose: "parado" }) + l.map(([n, x, y, s], i) => luzNoPeito(x, y - (n === "menina" ? -40 : 0), n === "menina" ? 1.6 : s, t + i, ease((t - 0.1 - i * 0.12) / 0.4))).join(""));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  A1("24a", "Mostra-nos qual destes dois escolheste", (t, d) => {
    const c = zum(t, d, 1, 1.09, 540, 770);
    return quartoA(2, { noite: 1, breu: 0.4 })(c, t) + cam(c, doAlto(t, 300, 0.6, 0.7) + doAlto(t, 780, 0.6, 0.7) + doisNomes(t, { cara: "reza", pose: "ora", cima: 0.4 }, { cara: "reza", pose: "ora", cima: 0.4 }) + turmaA(t, [["pedro", -130, 1270, 2.2, { cima: 0.6, pose: "maos" }], ["joao", 1210, 1270, 2.2, { cima: 0.6, pose: "maos" }]]));
  }, { tr: "luz" }),
  A1("25a", "para ocupar o lugar de Judas neste ministério e apostolado.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800);
    return quartoA(3, { noite: 1, breu: 0.3 })(c, t) + cam(c, clarao(540, 900, 520, 0.9) + turmaA(t, [["tiago", 150, 1290, 2.3, { pose: "leva", cara: "feliz", olhar: 0.6 }], ["andre", 930, 1290, 2.3, { pose: "leva", cara: "feliz", olhar: 0.6 }], ["filipeApostolo", -170, 1265, 2.1], ["bartolomeu", 1250, 1265, 2.1]], { olhar: 0.7 }) + g(540, 1000 + S(t * 2) * 6, 2.1, cajado) + g(540, 1290, 1.3, `<path d="M-90 -8 Q-90 -44 -40 -40 L-14 -30 Q-6 -10 -20 -2 H-84Z M90 -8 Q90 -44 40 -40 L14 -30 Q6 -10 20 -2 H84Z" fill="#8a5a34"/><path d="M-70 -36 L-52 -8 M70 -36 L52 -8" stroke="#5e3d27" stroke-width="8"/>`));
  }, { tr: "funde", som: [[0.3, "batida"]] }),
  A1("25a", "Judas o abandonou, pelo seu pecado,", (t, d) => {
    const c = zum(t, d, 1, 1.12, 540, 980), a = 1 - ease((t - 0.7) / 0.6);
    return ret("#2a2844") + cam(c, `<rect x="-1200" y="-400" width="3500" height="1530" fill="#3f3b5c"/><path d="M-1200 1130 H2300 V2400 H-1200Z" fill="#54425a"/>` + vezes(12, (i) => i === 6 ? "" : g(-330 + i * 156, 1130 + (i % 2) * 10, 1.3, clarao(36, -40, 90, 0.8) + lamparina(t + i))) + g(-330 + 6 * 156, 1130, 1.3, lamparina(t, Math.max(0.001, a))) + (a < 0.3 ? vapor(655, 1090, 0.6, t, 5) : "") + prata(520, 1215, 0.9) + prata(570, 1230, 0.9) + prata(720, 1218, 0.9));
  }, { tr: "funde", musica: "tenso", som: [[0.7, "sombra"]] }),
  A1("25a", "para ir para o lugar que era dele.”", (t, d) => {
    const c = [540, 790, lerp(1.08, 1, ease(t / d))], s = lerp(1.05, 0.7, t / d);
    return cam(c, ceu("noite"), 0.06) + cam(c, estrelas(t, 60, 800), 0.1) + cam(c, `<path d="M-1300 1000 Q540 940 2400 1000 V2400 H-1300Z" fill="#2c3154"/><path d="M470 966 H560 Q600 1100 900 2400 H-160 Q420 1100 470 966Z" fill="#4a4e78"/>` + g(-120, 1020, 1.2, vulto(secaA(t), "#191a33")) + g(1180, 1020, 1.3, vulto(secaA(t + 2), "#191a33")) + vulto(judas(512, lerp(1090, 1010, t / d), s, t, { anda: "anda", cara: "reza" }), "#141430")) + multiplica("#5a5a98", 0.25);
  }, { tr: "funde", som: [[0.2, "passos"], [0.8, "vento"]] }),
  A1("26a", "Então tiraram a sorte entre os dois,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 860), sac = t < 1.1, u = ease((t - 1.1) / 0.5);
    return quartoA(0)(c, t) + cam(c, turmaA(t, [["pedro", 480, 1200, 2.4, { dir: 1, pose: sac ? "sacodeA" : "despeja", cara: "serio", olhar: 0.1, cima: -0.4 }], ["barsabas", 60, 1270, 2.2, { pose: "maos", cara: "surpresa", olhar: 0.7, cima: -0.4 }], ["matias", 1050, 1270, 2.2, { pose: "ora", cara: "surpresa", olhar: 0.7, cima: -0.4 }], ["tome", -200, 1255, 2.1, { olhar: 0.7 }], ["tiago", 1280, 1255, 2.1, { olhar: 0.7 }]]) + g(560, 1150, 0.95, mesa(330, "")) + (sac ? g(480, 850 + S(t * 16) * 22, 1.6, vasoA(t)) : g(790, 760, 1.35, `<g transform="rotate(118)">${vasoA(t)}</g>`) + g(lerp(740, 660, u), lerp(800, 1090, u * u), 1, pedrinhaA("Matias", 1), u * 360) + g(lerp(740, 450, u), lerp(800, 1094, u * u), 1, pedrinhaA("José", 1), -u * 354)));
  }, { tr: "luz", musica: "sereno", som: [[0.2, "batida"], [0.7, "batida"], [1.5, "batida"]] }),
  A1("26a", "e o escolhido foi Matias.", (t, d) => {
    const c = zum(t, d, 1, 1.09, 540, 760);
    return quartoA(1)(c, t) + cam(c, doAlto(t, 540, ease(t / 0.6)) + turmaA(t, [["barsabas", 130, 1310, 2.4, { cara: "riso", pose: "abraca", olhar: 0.7 }], ["joao", 970, 1310, 2.4, { cara: "riso", pose: "alegria", olhar: 0.7 }], ["pedro", 1270, 1280, 2.2, { cara: "riso", pose: "maos" }], ["andre", -190, 1280, 2.2, { cara: "riso", pose: "maos" }]]) + quemA("matias", 540, 1380, 2.9, t, { pose: "segura28", cara: [[0, "surpresa"], [0.7, "riso"]], olhar: 0.1, cima: [[0, -0.5], [0.9, 0.5]] }) + g(540, 1035, 1.25, pedrinhaA("Matias", 1)));
  }, { tr: "luz", musica: "gloria", som: [[0.3, "coro"], [0.7, "risada"]] }),
  A1("26a", "E ele passou a fazer parte do grupo, com os onze apóstolos.", (t, d) => {
    const c = [540, 800, lerp(1.16, 1, ease(t / d))];
    const tras = ["tome", "bartolomeu", "mateus", "tiagoAlfeu", "simaoZelote", "judasTadeu"], frente = ["andre", "joao", "pedro", "matias", "tiago", "filipeApostolo"];
    return quartoA(0)(c, t) + cam(c, clarao(540, 820, 760, 0.8) + turmaA(t, tras.map((n, i) => [n, 40 + i * 200, 1090 + (i % 2) * 14, 1.65]), (i) => ({ cara: "riso", pose: varia(i, ["alegria", "maos"]) })) + turmaA(t, frente.map((n, i) => [n, 40 + i * 200, 1290 - Math.abs(i - 2.5) * 6, 1.85]), (i) => ({ cara: "riso", olhar: 0.4, pose: varia(i, ["peito", "maos", "acena"]) })) + nomeA("Doze", 540, 440, t, 0.4, 130));
  }, { tr: "luz", som: [[0.3, "coro"], [0.8, "risada"]] }),
];
