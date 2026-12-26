// inclui: 11-pecas.js
const rolando = (t, l, y, s, o = {}) => l.map(([n, x, r], i) => P(n, x, y + i * 14, s, t, { k: i * 2 + 1, pose: "empurra", cara: "serio", tomba: 12, olhar: 0.8, anda: o.anda ? "anda" : 0, roupa: r ?? {}, ...(o.eu ?? {}) })).join("");
const planos = [
  Q11(1, "38", "Jesus, gemendo outra vez em si mesmo,", (t, d) => jardimDoTumulo([540, 780, 1.25], t, "tarde") + multiplica("#9a90b8", 0.35) + clarao(540, 820, 680, 0.65) + cam([540, 780, 1], (LARGO ? marta(130, 1400, 2.35, t, { cara: "triste", pose: "peito", olhar: 0.7 }) + ela(960, 1400, 2.35, t, { dir: -1, cara: "triste", lagrima: 1, pose: "ora", olhar: 0.7 }) : "") + J(540, lerp(1470, 1500, ease(t / d)), 3.1, t, { anda: "anda", pose: "peito", cara: "triste", olhar: 0.3, cima: -0.5 })), { tr: "luz" }),
  Q11(1, "38", "chegou ao sepulcro.", (t, d) => {
    const x = lerp(60, 330, ease(t / d)), c = zum(t, d, 1.02, 1.08, 560, LARGO ? 840 : 820);
    return horto(c, t, "tarde", 0, 0, 800, 1) + cam(c, clarao(x, 880, 420, 0.6) + marta(x - 240, 1225, 1.9, t, { anda: "anda", cara: "triste", olhar: 0.7 }) + ela(x - 430, 1240, 1.9, t, { anda: "anda", cara: "triste", olhar: 0.7 }) + J(x, 1250, 2.2, t, { anda: "anda", cara: "triste", olhar: 0.7 }));
  }, { som: [[0.2, "passos"], [0.8, "passos"]] }),
  Q11(2, "38", "Era uma gruta,", (t, d) => {
    const c = zum(t, d, 1, 1.12, 540, 880);
    return horto(c, t, "tarde", 0, 0, 560, 1.4) + bando(700 - t * 60, 330, t, 4, "#7a4a3a");
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  Q11(2, "38", "e sobre ela fora colocada uma pedra.", (t, d) => {
    const c = zum(t, d, 1, 1.1, 540, 900);
    return jardimDoTumulo([540, 780, 1.4], t, "tarde") + cam(c, sepulcro(565, 1250, 2.15, 0, t) + g(140, 1262, 1.6, flor(t, 1, "#fff")) + g(980, 1262, 1.6, flor(t, 2, "#d9b9f0")));
  }),
  Q11(3, "39", "Jesus disse: “Tirai a pedra.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 520, LARGO ? 840 : 840);
    return horto(c, t, "tarde", 0, 0, 900, 0.95) + cam(c, clarao(340, 860, 560, 0.75) + J(340, 1255, 2.5, t, { pose: [[0, "maos"], [0.7, "estica"]], fala: [[0, 0], [0.8, 1]], cara: "serio", olhar: 0.8 }) + ap("pedro", 60, 1235, 2, t, { cara: "surpresa", olhar: 0.8 }));
  }, { tr: "funde" }),
  Q11(3, "39", "Marta, a irmã do morto, lhe disse:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, LARGO ? 840 : 850);
    return horto(c, t, "tarde", 0, 0, 1180, 0.8) + cam(c, clarao(300, 860, 480, 0.65) + J(290, 1250, 2.4, t, { pose: "maos", olhar: 0.7 }) + marta(lerp(860, 720, ease(t / 0.6)), 1265, 2.3, t, { dir: -1, pose: [[0, "peito"], [0.7, "maos"]], fala: [[0, 0], [1, 1]], cara: "triste", olhar: 0.7 }));
  }),
  Q11(3, "39", "“Senhor, ele já cheira mal,", (t, d) => jardimDoTumulo([540, 780, 1.3], t, "tarde") + clarao(540, 820, 620, 0.55) + marta(540, lerp(1460, 1490, ease(t / d)), 3.05, t, { dir: -1, pose: [[0, "maos"], [0.6, "choro"], [1.4, "peito"]], fala: 1, cara: "triste", lagrima: 1, olhar: [[0, 0.6], [0.6, -0.4]] })),
  Q11(3, "39", "porque está morto há quatro dias.”", (t, d) => {
    const c = zum(t, d, 1.08, 1, 540, 880), k = cl(t / d) * 4;
    return horto(c, t, "tarde", 0, 0, 560, 1.25) + multiplica("#2c3470", 0.55 * (0.5 - 0.5 * C(k * 2 * PI))) + clarao(540 - 520 * C(k * PI), 420, 200, 0.5) + cam(c, vezes(4, (i) => (k > i ? g(395 + i * 110, 1215, 1.2 * pop(k, i, 0.5), vela(t + i, 0.6)) : "")));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  Q11(4, "40", "Jesus lhe disse:", (t, d) => {
    const c = zum(t, d, 1.03, 1.12, 540, LARGO ? 840 : 850);
    return horto(c, t, "tarde", 0, 0, 1180, 0.8) + cam(c, clarao(340, 860, 600, 0.85) + J(340, 1255, 2.45, t, { pose: "poeOmbro", fala: [[0, 0], [0.5, 1]], cara: "feliz", olhar: 0.7 }) + marta(760, 1265, 2.25, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.7, cima: 0.4 }));
  }, { tr: "funde" }),
  Q11(4, "40", "“Não te disse que, se creres,", (t, d) => jardimDoTumulo([540, 780, 1.3], t, "tarde") + clarao(540, 800, 860, 0.9) + J(540, lerp(1470, 1500, ease(t / d)), 3.15, t, { pose: [[0, "peito"], [0.8, "estende"]], fala: 1, cara: "feliz", olhar: 0.55 })),
  Q11(4, "40", "verás a glória de Deus?”", (t, d) => {
    const u = ease(t / 1);
    return jardimDoTumulo([540, 780, 1.25], t, "ouro") + clarao(170, 460, 1000, u) + raios(170, 460, 1300, t, 26, 0.45 * u) + marta(560, lerp(1440, 1460, ease(t / d)), 2.95, t, { dir: -1, pose: [[0, "maos"], [0.6, "ora"]], cara: [[0, "triste"], [0.5, "surpresa"], [1.3, "feliz"]], olhar: 0.6, cima: 0.7 }) + folhasDeLuz(t);
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  Q11(5, "41", "Tiraram, então, a pedra.", (t, d) => {
    const u = ease((t - 0.3) / (d * 0.75)), c = zum(t, d, 1.02, 1.06, 600, LARGO ? 850 : 860), px = 560 - 20 * 1.25 + 310 * 1.25 * u;
    return horto(c, t, "tarde", u, 0, 560, 1.25) + cam(c, rolando(t, [["homem2", px - 270], ["andre", px - 420]].map(([n, x]) => [n === "andre" ? "homem" : n, x, n === "andre" ? DOZE.andre[1] : {}]), 1235, 1.9, { anda: u < 0.98 }) + poeira(t, 10, "#e8d3a8"));
  }, { tr: "funde", som: [[0.3, "porta"], [1.2, "batida"]] }),
  Q11(5, "41", "Jesus levantou os olhos ao céu e disse:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 540, LARGO ? 820 : 820);
    return horto(c, t, "ouro", 1, 0, 1000, 0.85) + clarao(420, 220, 620, 0.8) + feixe(420, -200, 420, 1200, 90, 380, 0.45) + cam(c, J(420, 1255, 2.5, t, { pose: [[0, "maos"], [0.7, "ora"]], fala: [[0, 0], [1.4, 1]], cara: "feliz", olhar: 0, cima: [[0, 0], [0.5, 1]] }));
  }, { tr: "luz" }),
  Q11(5, "41", "“Pai, eu te dou graças porque me ouviste.", (t, d) => colinas([540, 780, 1.2], t, "ouro") + clarao(540, 260, 900, 1) + raios(540, 240, 1200, t, 28, 0.45) + feixe(540, -200, 540, 1300, 140, 480, 0.45) + J(540, lerp(1470, 1450, ease(t / d)), 3, t, { pose: [[0, "ora"], [1, "abre11"]], fala: 1, cara: "feliz", olhar: 0, cima: 1 }) + folhasDeLuz(t), { som: [[0.4, "coro"]] }),
  Q11(6, "42", "Eu bem sabia que sempre me ouves;", (t, d) => {
    const c = zum(t, d, 1, 1.08, 540, 700);
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 320, 900, 1) + raios(540, 320, 1200, t, 28, 0.4) + cam(c, nuvem(-260 + t * 14, 560, 1.2) + nuvem(1000 - t * 12, 500, 1.1), 0.3) + cam(c, `<path d="M-1200 1060 Q540 880 2300 1060 V2400 H-1200Z" fill="#b7bd6e"/>` + J(540, 1160, 1.9, t, { pose: "ora", fala: 1, cara: "reza", cima: 0.8 })) + folhasDeLuz(t);
  }, { tr: "funde" }),
  Q11(6, "42", "mas falei assim por causa deste povo", (t, d) => {
    const c = chaves(t, [[0, 380, LARGO ? 840 : 830, 1.08], [d, 680, LARGO ? 840 : 830, 1.08]]);
    return jardimDoTumulo(c, t) + cam(c, visitas(t, [[7, -160, 1220, 1.9], [2, 190, 1215, 1.9, { pose: "queixo" }], [4, 560, 1215, 1.9], [0, 930, 1215, 1.9], [3, 10, 1265, 2.05, { pose: "ora" }], [5, 380, 1265, 2.05, { pose: "ora" }], [1, 750, 1265, 2.05, { pose: "peito" }], [6, 1110, 1275, 1.9, { pose: "ora" }]], { cara: "surpresa", cima: 0.3 }));
  }),
  Q11(6, "42", "que está ao meu redor,", (t, d) => {
    const c = zum(t, d, 1.08, 1, 540, LARGO ? 840 : 820);
    return horto(c, t, "ouro", 1, 0, 540, 1.1) + cam(c, clarao(540, 900, 520, 0.85) + visitas(t, [[0, 130, 1170, 1.6], [4, 950, 1170, 1.6], [2, -60, 1190, 1.65], [7, 1140, 1190, 1.65]], { cara: "surpresa" }) + J(540, 1220, 2.1, t, { pose: "abre11", fala: 1, olhar: S(t * 2) * 0.6 }) + marta(250, 1270, 1.85, t, { pose: "ora", olhar: 0.7 }) + ela(830, 1270, 1.85, t, { dir: -1, pose: "ora", olhar: 0.7 }));
  }),
  Q11(6, "42", "para que creiam que tu me enviaste.”", (t, d) => {
    const c = zum(t, d, 1.03, 1.12, 540, LARGO ? 840 : 840);
    return jardimDoTumulo([540, 780, 1.2], t) + clarao(560, 300, 700, 0.8) + cam(c, vis(0, 60, 1260, 2.1, t, { cara: "surpresa", pose: "peito", cima: 0.5 }) + vis(2, 1030, 1260, 2.15, t, { dir: -1, cara: "surpresa", pose: "peito", cima: 0.5 }) + vis(5, 350, 1300, 2.35, t, { cara: "feliz", pose: "ora", cima: 0.6 }) + vis(4, 740, 1300, 2.35, t, { dir: -1, cara: [[0, "surpresa"], [1, "feliz"]], pose: "peito", cima: 0.6 }));
  }, { som: [[0.5, "vento"]] }),
  Q11(7, "43", "Dito isso, gritou em alta voz:", (t, d) => {
    const c = zum(t, d, 1.04, 1.16, 540, LARGO ? 840 : 850), sh = t > d * 0.5 ? 4 * S(t * 40) * Math.exp(-(t - d * 0.5) * 3) : 0;
    return horto([c[0] + sh, c[1], c[2]], t, "ouro", 1, 0, 1050, 0.9) + cam(c, clarao(360, 860, 640, 0.9) + J(360, 1265, 2.6, t, { pose: [[0, "maos"], [d * 0.45, "estica"]], fala: [[0, 0], [d * 0.5, 2]], cara: "serio", olhar: 0.8 }) + (t > d * 0.5 ? ondas(520, 760, t, 4, 1) : ""));
  }, { tr: "luz", som: [[1, "vento"]] }),
  Q11(7, "43", "“Lázaro, sai para fora!”", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, LARGO ? 640 : 560, LARGO ? 840 : 860), u = ease((t - 0.8) / 0.9);
    return horto(c, t, "ouro", 1, 0.45 * u, LARGO ? 760 : 800, LARGO ? 1.25 : 1.05) + cam(c, J(LARGO ? 160 : 270, 1270, LARGO ? 2.5 : 2.3, t, { pose: "estica", fala: [[0, 2], [d - 0.4, 0]], cara: "serio", olhar: 0.8 }) + ondas(LARGO ? 360 : 440, 850, t, 5, 1));
  }, { som: [[0.1, "estouro"], [0.9, "coro"]], pausa: 0.8 }),
  Q11(8, "44", "No mesmo instante saiu o que estivera morto,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 850 : 860), u = ease((t - 0.2) / (d * 0.8)), y = lerp(1150, 1262, u), pulinho = Math.abs(S(t * 7)) * 14 * (u < 0.98 ? 1 : 0);
    return horto(c, t, "ouro", 1, 0.9, 560, 1.4) + cam(c, op(cl(t * 2.4), enfaixado(545, y - pulinho, lerp(1.45, 2.05, u), t, { olhar: S(t * 3) * 0.4, tomba: S(t * 7) * 3 })) + marta(70, 1270, 1.95, t, { pose: "choro", cara: "surpresa", olhar: 0.8 }) + ela(1030, 1270, 1.95, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.8 }));
  }, { tr: "luz", musica: "gloria", som: [[0.2, "coro"], [0.9, "passos"]] }),
  Q11(8, "44", "com os pés e as mãos amarrados com ataduras", (t, d) => {
    const c = LARGO ? chaves(t, [[0, 540, 1000, 1.2], [d * 0.4, 540, 960, 1.15], [d, 540, 870, 1]]) : chaves(t, [[0, 540, 1190, 1.35], [d * 0.45, 540, 1130, 1.35], [d, 540, 930, 1.2]]);
    return horto(c, t, "ouro", 1, 0.8, 560, 1.9) + cam(c, enfaixado(540, 1300, 2.6, t, { olhar: S(t * 3) * 0.5 }) + `<path d="M430 1278 Q540 1312 650 1278 M440 1304 Q540 1334 640 1304" stroke="${FAIXA}" stroke-width="22" fill="none" stroke-linecap="round"/>`);
  }),
  Q11(8, "44", "e o rosto envolto num lenço.", (t, d) => jardimDoTumulo([540, 760, 1.35], t) + clarao(540, 800, 900, 1) + raios(540, 800, 1100, t, 24, 0.4) + enfaixado(540, lerp(1500, 1530, ease(t / d)), lerp(3.2, 3.4, ease(t / d)), t, { olhar: [[0, -0.6], [0.8, 0.6], [1.6, 0]] })),
  Q11(9, "44", "Jesus disse aos presentes:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, LARGO ? 840 : 840);
    return jardimDoTumulo(c, t) + cam(c, clarao(540, 860, 640, 0.9) + vis(0, 60, 1225, 1.95, t, { cara: "surpresa", pose: "choro" }) + vis(4, 1030, 1225, 1.95, t, { dir: -1, cara: "surpresa", pose: "choro" }) + marta(260, 1265, 2.05, t, { cara: "surpresa", lagrima: 1, pose: "peito", olhar: 0.7 }) + J(540, 1245, 2.4, t, { pose: "maos", fala: [[0, 0], [0.7, 1]], cara: "feliz", olhar: [[0, -0.6], [1, 0.6]] }) + ela(830, 1265, 2.05, t, { dir: -1, cara: "surpresa", lagrima: 1, pose: "peito", olhar: 0.7 }));
  }, { tr: "funde" }),
  Q11(9, "44", "“Desatai-o e deixai-o ir.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 540, LARGO ? 840 : 840), h = d * 0.5, u = ease((t - h) / 0.6);
    return jardimDoTumulo(c, t) + cam(c, sepulcro(1160, 1120, 0.85, 1, t, 0.4) + clarao(230, 860, 520, 0.8) + (u < 0.6 ? enfaixado(600, 1250, 2.15, t, { olhar: -0.3, tomba: S(t * 8) * 1.5 }) : lazaro(600, 1250, 2.15, t, { pose: "ombros", cara: "riso", olhar: -0.6 }) + faiscas(600, 860, t, h + 0.3, 18, 330)) + ela(880, 1265, 2, t, { dir: -1, pose: "puxaFaixa", cara: "riso", olhar: 0.7 }) + (u < 1 ? `<path d="M${n1(lerp(670, 750, u))} 1010 Q740 ${n1(1060 + S(t * 8) * 20)} 790 ${n1(990 + 60 * u)}" stroke="${FAIXA}" stroke-width="24" fill="none" stroke-linecap="round"/>` : "") + J(250, 1250, 2.35, t, { pose: [[0, "maos"], [0.2, "oferece"]], fala: [[0, 1], [d - 0.6, 0]], cara: [[0, "feliz"], [h, "riso"]], olhar: 0.7 }));
  }, { som: [[1.1, "coro"], [1.7, "risada"]], pausa: 0.6 }),
  Q11(10, "45", "Então muitos dos judeus", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, LARGO ? 840 : 840);
    return jardimDoTumulo([540, 780, 1.15], t) + cam(c, clarao(540, 860, 700, 0.8) + vis(4, 40, 1240, 2, t, { cara: "surpresa", pose: "choro" }) + vis(7, 1050, 1240, 2, t, { dir: -1, cara: "surpresa", pose: "peito" }) + vis(5, 290, 1290, 2.3, t, { cara: [[0, "surpresa"], [0.8, "riso"]], pose: "ora", olhar: 0.6 }) + vis(0, 790, 1290, 2.3, t, { dir: -1, cara: [[0, "surpresa"], [0.6, "riso"]], lagrima: 1, pose: "peito", olhar: 0.6 }));
  }, { tr: "luz" }),
  Q11(10, "45", "que tinham vindo visitar Maria e Marta,", (t, d) => {
    const c = zum(t, d, 1.06, 1, 540, LARGO ? 830 : 830), u = ease(t / 0.7);
    return jardimDoTumulo(c, t) + cam(c, clarao(540, 860, 640, 0.9) + lazaro(540, 1235, 2.4, t, { pose: "peito", cara: "riso", olhar: S(t * 2) * 0.5 }) + ela(lerp(120, 255, u), 1265, 2.05, t, { pose: "ampara", cara: "riso", lagrima: 1, olhar: 0.7 }) + marta(lerp(960, 825, u), 1265, 2.05, t, { dir: -1, pose: "ampara", cara: "riso", lagrima: 1, olhar: 0.7 })) + petalas(t, 16, "#fff");
  }, { som: [[0.3, "risada"]] }),
  Q11(10, "45", "e que tinham visto o que Jesus fizera,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, LARGO ? 840 : 840);
    return horto(c, t, "ouro", 1, 0.5, 1050, 0.85) + cam(c, clarao(560, 860, 560, 0.8) + J(330, 1245, 2.35, t, { pose: "estende", cara: "riso", olhar: 0.7 }) + lazaro(690, 1255, 2.25, t, { dir: -1, pose: "ora", cara: "riso", lagrima: 1, olhar: 0.7 }) + vis(5, 60, 1230, 1.9, t, { cara: "surpresa", pose: "choro" }) + vis(0, 980, 1240, 1.9, t, { dir: -1, cara: "surpresa", pose: "peito" }));
  }),
  Q11(10, "45", "creram nele.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 840 : 850), a = (k) => ease((t - 0.1 - k * 0.12) / 0.6);
    return jardimDoTumulo(c, t) + clarao(540, 740, 900, 1) + raios(540, 720, 1200, t, 28, 0.4) + cam(c, J(540, 1200, 2.3, t, { pose: "acolhe", cara: "feliz", olhar: S(t * 1.6) * 0.5 }) + [[3, 60, 1], [0, 270, 0], [2, 830, 0], [5, 1030, 1], [4, -160, 2], [7, 1250, 2]].map(([i, x, k]) => vis(i, x, 1265 + (i % 2) * 16, 1.85, t, { dir: x < 540 ? 1 : -1, ajoelha: a(k), pose: "ora", cara: "feliz", cima: 0.6, olhar: 0.7 })).join("")) + folhasDeLuz(t, 30);
  }, { tr: "luz", som: [[0.2, "coro"]] }),
];
