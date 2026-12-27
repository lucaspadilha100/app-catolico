// inclui: 2-pecas.js
const SALA_2 = [["tiago", 60, 1150, 1.7], ["andre", 250, 1140, 1.7], ["mateus", 830, 1140, 1.7], ["tome", 1020, 1150, 1.7], ["dama0", -150, 1150, 1.65], ["dama1", 1230, 1150, 1.65], ["bartolomeu", -330, 1145, 1.65], ["filipeApostolo", 1410, 1145, 1.65]];
const FRENTE_2 = [["pedro", 190, 1290, 2.05], ["maria", 540, 1270, 2.1], ["joao", 880, 1290, 2.05], ["matias", -130, 1285, 2], ["judasTadeu", 1210, 1285, 2]];
const reunidos2 = (t, p = {}, u = null) => turmaA(t, SALA_2, p) + (u ? fogos2(SALA_2, t, (i) => u(i + 5)) : "") + turmaA(t, FRENTE_2, p) + (u ? fogos2(FRENTE_2, t, u) : "");
const panos2 = (t) => `<path d="M-900 560 Q540 640 2000 560" stroke="#8a6a44" stroke-width="9" fill="none"/>` + [[-360, "#e9c46a"], [-130, "#8fb3c9"], [110, "#d98aa0"], [860, "#9ab07a"], [1090, "#f1e3c0"], [1320, "#c9703a"]].map(([x, cor], i) => { const w = S(t * 9 + i) * 22; return `<path d="M${x} ${580 + 40 * (1 - Math.abs(x - 540) / 1300)} h150 q${n1(70 + w)} 90 ${n1(120 + w)} ${n1(180 + w)} q-70 -30 -150 ${n1(8 - w)} q-50 -90 -120 -190Z" fill="${cor}"/>`; }).join("");
const planos = [
  A2("1a", "Quando se completavam os dias de Pentecostes,", (t, d) => {
    const c = [lerp(440, 640, ease(t / d)), 790, 1.05];
    return temploA("dia", { x: 540 })(c, t) + cam(c, andaA(t, [["parto", 700, 1240, 2.05, { pose: "carrega", mao: g(56, 44, 0.75, feixe2) }], ["meda", 470, 1250, 2.05, { cara: "riso" }], ["menina", 250, 1260, 2.1, { cara: "riso", anda: "corre", pose: "alegria" }], ["egipcio", 10, 1240, 2.05, { cara: "riso" }], ["arabe", -220, 1250, 2.05, { cara: "riso" }]], 34) + turmaA(t, [["romano", 1010, 1240, 2, { pose: "acena", cara: "riso" }], ["avo1", 1250, 1245, 2, { cara: "riso" }]]) + g(120 + t * 40, 1285, 1.2, ovelha(t)));
  }, { tr: "luz", musica: "sereno", som: [[0.2, "passos"], [0.8, "risada"]] }),
  A2("1a", "estavam todos reunidos no mesmo lugar.", (t, d) => {
    const c = [540, 790, lerp(1.12, 1.01, ease(t / d))];
    return quartoA(0)(c, t) + cam(c, reunidos2(t, (i, n) => ({ olhar: 0.4, cara: n === "maria" || i % 3 === 0 ? "reza" : "feliz", pose: varia(i, ["ora", "maos", "peito"]), ajoelha: 1 })));
  }, { tr: "funde" }),
  A2("2a", "De repente veio do céu um estrondo,", (t, d) => {
    const c = [540 + S(t * 27) * 7 * Math.max(0, 1 - t), 760, lerp(1, 1.09, ease(t / d))];
    return sobradoA("ouro")(c, t) + cam(c, vezes(4, (i) => nuvem(-200 + i * 500 + S(t * 4 + i) * 30, 170 + (i % 2) * 60, 1.5, 0.85, "#fff6e2")) + clarao(300, 250, 620, 0.9 * (0.7 + 0.3 * S(t * 9))) + g(470, 366, 0.95, gatoA(t * 3, 1)) + turmaA(t, [["menino", 850, 1240, 1.8, { pose: "pasmoA", cara: "surpresa", cima: 1 }], ["avoh", 1040, 1245, 1.8, { pose: "sombraA", cara: "surpresa", cima: 0.9 }], ["moca1", 1260, 1240, 1.8, { cara: "surpresa", cima: 0.8 }]])) + ventoA(t, 7) + folhasA(t, 12);
  }, { tr: "desliza", musica: "tenso", som: [[0, "vento"], [0.1, "trovao"]] }),
  A2("2a", "como de um vento que soprava com força,", (t, d) => {
    const c = [lerp(440, 620, ease(t / d)), 790, 1.05];
    return viela(c, t, "dia") + cam(c, panos2(t) + turmaA(t, [["moca2", 200, 1240, 2.05, { pose: "abraca", cara: "surpresa", dir: 1 }], ["homemA", 480, 1250, 2.05, { pose: "ouvidos", cara: "surpresa" }], ["homemC", 1140, 1245, 2.05, { cara: "surpresa", pose: "nosOlhos" }]]) + quemA("menina2", 780 - t * 40, 1260, 2.1, t, { dir: 1, anda: "corre", cara: "riso", pose: "alegria" }) + g(760 + t * 230, 900 - S(t * 3) * 120, 1.2, `<path d="M-60 16 Q-70 -34 0 -42 Q70 -34 60 16 Q0 34 -60 16Z" fill="#f1e3c0"/><path d="M-58 4 Q0 22 58 4" stroke="#a8784f" stroke-width="10" fill="none"/>`, t * 200) + g(30, 1290, 1.1, galinha(t * 2, 1, { bica: 3 }))) + ventoA(t, 13) + folhasA(t, 22);
  }, { som: [[0, "vento"], [0.9, "vento"]] }),
  A2("2a", "e encheu toda a casa onde estavam sentados.", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.1, ease(t / d))];
    return quartoA(1)(c, t) + cam(c, clarao(540, 620, 700, 0.8) + reunidos2(t, (i, n) => ({ olhar: 0.3, cima: 0.7, cara: n === "maria" ? "feliz" : varia(i, ["surpresa", "feliz", "surpresa"]), pose: n === "maria" ? "noPeito" : varia(i, ["maos", "peito", "pasmoA"]), ajoelha: 1 }))) + ventoA(t, 12) + folhasA(t, 10);
  }, { tr: "funde", som: [[0.1, "vento"], [0.9, "vento"]] }),
  A2("3a", "Apareceram-lhes umas como línguas de fogo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 700), y = lerp(330, 470, ease(t / d));
    return quartoA(2)(c, t) + multiplica("#8a7a9a", 0.25) + cam(c, clarao(540, y, 700, 1) + raios(540, y, 820, t, 24, 0.4) + g(540, y + 60, 2.6, linguaA(t, 0)) + turmaA(t, [["pedro", 200, 1310, 2.6, { cima: 0.9, cara: "surpresa", pose: "maos", olhar: 0.5 }], ["joao", 880, 1310, 2.6, { cima: 0.9, cara: "feliz", pose: "peito", olhar: 0.5 }], ["dama0", -190, 1290, 2.4, { cima: 0.8, pose: "ora" }], ["tiago", 1270, 1290, 2.4, { cima: 0.8, cara: "surpresa" }]]));
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"]] }),
  A2("3a", "repartidas,", (t, d) => {
    const c = zum(t, d, 1.06, 1, 540, 640), u = ease(t / 0.9);
    return ceuA("ouro", 540, 620, 1100)(c, t) + cam(c, vezes(11, (i) => { const a = (-160 + i * 14) * PI / 180; return g(540 + C(a) * (DEITADO ? 760 : 430) * u, 900 + S(a) * 480 * u, lerp(2.6, 1.25, u), linguaA(t, i)); }) + clarao(540, 900, 500, 0.8));
  }, { tr: "luz", som: [[0.1, "vento"]] }),
  A2("3a", "que pousaram sobre cada um deles.", (t, d) => {
    const c = [540, 790, lerp(1.08, 1, ease(t / d))];
    return quartoA(3)(c, t) + multiplica("#8a7a9a", 0.18) + cam(c, clarao(540, 700, 800, 0.8) + reunidos2(t, (i, n) => ({ olhar: 0.2, cima: 0.6, cara: n === "maria" ? "feliz" : varia(i, ["feliz", "surpresa", "riso"]), pose: varia(i, ["maos", "ora", "peito"]) }), (i) => ease((t - i * 0.07) / 0.7)));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  A2("4a", "Todos ficaram cheios do Espírito Santo", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 760), l = [["maria", 540, 1370, 2.8, { cara: "reza", pose: "noPeito" }], ["dama0", 60, 1330, 2.4, { cara: "reza", pose: "ora" }], ["joao", 1010, 1330, 2.4, { cara: "reza", pose: "ora" }], ["dama1", -300, 1310, 2.3, { cara: "reza", pose: "peito" }], ["parente3", 1360, 1310, 2.3, { cara: "reza", pose: "peito" }]];
    return quartoA(0)(c, t) + multiplica("#8a7a9a", 0.18) + cam(c, doAlto(t, 540, 0.8) + turmaA(t, l.slice(1)) + turmaA(t, l.slice(0, 1)) + fogos2(l.slice(1), t) + sobreA(540, 1370, 2.8, t, 0, 1, 330));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  A2("4a", "e começaram a falar em várias línguas,", (t, d) => {
    const c = [lerp(450, 630, ease(t / d)), 760, 1.05], l = [["pedro", 200, 1290, 2.3, { pose: "contaA", dir: -1 }], ["andre", 560, 1300, 2.3, { pose: "maos" }], ["mateus", 910, 1290, 2.3, { pose: "contaA", dir: 1 }], ["tiago", -170, 1280, 2.2, { pose: "maos" }], ["bartolomeu", 1250, 1280, 2.2, { pose: "maos" }]];
    return quartoA(1)(c, t) + cam(c, clarao(540, 700, 760, 0.8) + turmaA(t, l, { fala: 1, cara: "riso", olhar: 0.5 }) + fogos2(l, t));
  }, { tr: "desliza", som: [[0.2, "risada"]] }),
  A2("4a", "conforme o Espírito Santo lhes concedia que falassem.", (t, d) => {
    const c = zum(t, d, 1, 1.08, 540, 740), l = [["tome", 150, 1300, 2.3], ["filipeApostolo", 540, 1310, 2.35, { cima: 0.6 }], ["matias", 930, 1300, 2.3], ["simaoZelote", -200, 1285, 2.2], ["judasTadeu", 1280, 1285, 2.2]];
    return quartoA(2)(c, t) + cam(c, doAlto(t, 540, 1) + pombaDeLuz(540, 400 + S(t * 2) * 10, 0.95, t) + turmaA(t, l, { fala: 1, cara: "riso", olhar: 0.4, pose: "maos" }) + fogos2(l, t));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
];
