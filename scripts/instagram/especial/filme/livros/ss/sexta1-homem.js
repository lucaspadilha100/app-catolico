// inclui: sexta1-dia.js
const lavando = (t) => `<path d="M-900 420 Q-420 260 -150 120" stroke="#fbf6ea" stroke-width="180" stroke-linecap="round" fill="none"/><path d="M900 420 Q420 260 150 120" stroke="#4f6478" stroke-width="180" stroke-linecap="round" fill="none"/>` + [-1, 1].map((l) => g(l * (54 + S(t * 4) * 16), 70 + S(t * 4 + l) * 8, [l, 1], `<path d="M130 70 Q70 60 10 20" stroke="${PELE[0]}" stroke-width="92" stroke-linecap="round" fill="none"/><path d="M12 0 L-44 -14 M0 24 L-56 22 M6 48 L-42 56" stroke="${PELE[0]}" stroke-width="28" stroke-linecap="round"/>`)).join("");
const servo1 = (x, y, s, t, o = {}) => P("homem2", x, y, s, t, { k: 2, cara: "serio", ...o, roupa: { tunica: "#d8c9a0", manto: "#7a8a9a", pele: 1, cabelo: "#5a3a22" } });

const planos = [
  S1(143, 143, "Jo 19,2", "Os soldados teceram uma coroa de espinhos", (t, d) => {
    const u = lerp(0.25, 1, ease(t / d)), c = [540, 760, lerp(1.02, 1.12, t / d)], m = (l) => 540 + l * (235 + S(t * 3 + l) * 18);
    return parede(t) + multiplica("#7a6a80", 0.45) + cam(c, clarao(540, 760, 640, 0.65) + [-1, 1].map((l) => `<path d="M${540 + l * 1100} ${1130} Q${540 + l * 560} 1090 ${n1(m(l) + l * 60)} ${n1(830 + S(t * 3 + l) * 14)}" stroke="#a8352c" stroke-width="170" stroke-linecap="round" fill="none"/>`).join("") + g(540, 780, 2.3, espinhos(1, u, S(t * 1.6) * 4)) + [-1, 1].map((l) => g(m(l), 805 + S(t * 3 + l) * 14, [l, 1], `<path d="M96 40 Q40 46 0 20" stroke="${PELE[1]}" stroke-width="88" stroke-linecap="round" fill="none"/><path d="M4 -4 L-44 -26 M-4 18 L-56 8 M0 40 L-46 42" stroke="${PELE[1]}" stroke-width="28" stroke-linecap="round"/>`)).join(""));
  }, { tr: "funde", musica: "tenso", som: [[0.5, "vento"]] }),
  S1(144, 143, "Jo 19,2", "e a puseram sobre a cabeça dele,", (t, d) => {
    const u = ease((t - 0.2) / (d * 0.6)), c = zum(t, d, 1, 1.08);
    return parede(t) + multiplica("#7a6a80", 0.3) + cam(c, clarao(540, 700, 1000, 0.9) + halo(540, 688, 190, 0.8) + vulto(P("jesus", 540, 1230, 2.4, t, { pose: "amarrado", cima: -0.2, inclina: 4 * u, roupa: { aureola: 0 } }) + g(540, lerp(420, 585, u), 1.35, espinhos()) + [-1, 1].map((l) => `<path d="M${540 + l * 1500} ${n1(lerp(300, 450, u))} Q${540 + l * 420} ${n1(lerp(300, 470, u))} ${540 + l * 165} ${n1(lerp(415, 580, u))}" stroke="#000" stroke-width="66" stroke-linecap="round" fill="none"/>`).join(""), "#4a3040"));
  }, { tr: "funde", som: [[0.6, "sombra"]] }),
  S1(145, 143, "Jo 19,2", "e o vestiram com um manto de púrpura.", (t, d) => {
    const u = ease((t - 0.2) / 1), c = zum(t, d, 1.02, 1.1);
    return patio(c, t, "tarde") + multiplica("#8a7a9a", 0.35) + cam(c, clarao(540, 780, 540, 0.85) + sold(1, 180, 1210, 2, t, { pose: "leva", olhar: 0.7 }) + sold(4, 910, 1210, 2, t, { dir: -1, pose: "leva", olhar: 0.7 }) + coroado(540, 1220, 2.35, t, { cara: [[0, "reza"], [1.6, "sereno"]], olhar: 0, roupa: u < 0.98 ? { manto: "#b5332f", faixa: "#d9b98a" } : {} }) + (u < 0.98 ? op(0.2 + 0.8 * u, g(540, lerp(620, 990, u), lerp(1.4, 1.8, u), pano15("#6a2f86", "#4f2068", 1, t))) : ""));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  S1(146, 146, "Jo 19,3", "Depois vinham até ele e diziam:", (t, d) => {
    const c = [540, 790, lerp(1.08, 1, t / d)];
    return patio(c, t, "tarde") + multiplica("#7a6a90", 0.4) + cam(c, clarao(540, 740, 560, 0.9) + g(540, 1130, 1.5, bloco15()) + coroado(540, 1090, 2.15, t, { olhar: 0, cara: "reza" }) + vulto([-190, 70, 1010, 1270].map((x, i) => P("soldado", x, 1235, 2, t, { dir: x < 540 ? 1 : -1, pose: [[0, "maos"], [0.3 + i * 0.12, "noPeito"]], tomba: 9, k: i * 2 })).join(""), "#3a2438"));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  S1(147, 146, "Jo 19,3", "“Salve, rei dos judeus!”", (t, d) => {
    const u = ease(t / d);
    return parede(t) + clarao(540, 700, 1100, 0.9) + op(0.35 + 0.4 * u, raios(540, 700, 1300, t, 28, 0.8)) + coroado(540, 1490, lerp(3.2, 3.4, u), t, { cara: [[0, "reza"], [0.9, "sereno"]], olhar: 0, cima: [[0, -0.3], [1.2, 0.15]] });
  }, { tr: "luz", pausa: 0.8, som: [[0.4, "coro"]] }),
  S1(148, 148, "Jo 19,4", "Pilatos saiu outra vez e lhes disse:", (t, d) => {
    const u = sai(t / 1), c = [540, 790, lerp(1.02, 1.1, t / d)];
    return pretorio(c, t, "tempestade", { semCortina: 1, porta: "#3a2a44" }) + cam(c, pilatos(540, lerp(1030, 1062, u), lerp(1.7, 2.1, u), t, { anda: u < 0.94 ? "anda" : 0, pose: u < 0.94 ? undefined : "pare", fala: [[0, 0], [1.4, 1]], olhar: S(t * 1.6) * 0.4, cima: -0.3 }) + sold(0, 200, 1062, 1.75, t, { pose: "cruzados" }) + sold(4, 880, 1062, 1.75, t, { dir: -1, pose: "cruzados" }) + plateia(t, FILAS, { k: 9 }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  S1(149, 148, "Jo 19,4", "“Eis que o trago a vós aqui fora,", (t, d) => {
    const u = ease(t / d), c = [lerp(470, 520, u), 740, 1.45];
    return pretorio(c, t, "tempestade", { semCortina: 1, porta: "#3a2a44" }) + pilatos(VISTA[0] ? 860 : 800, 1400, 2.7, t, { dir: -1, pose: "leva", fala: 1, olhar: [[0, 0], [0.7, 0.7]] }) + clarao(330, 900, 460 * u, 0.7) + op(0.55 * u, jesusVulto(330, 1370, 2.1, t, { cor: "#2a1c33" }));
  }),
  S1(150, 148, "Jo 19,4", "para que saibais que não encontro nele crime algum.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return pretorio(c, t, "tempestade", { semCortina: 1, porta: "#3a2a44" }) + cam(c, pilatos(540, 1062, 2.1, t, { pose: [[0, "abre"], [1.6, "nega"]], fala: 1, cara: "triste", olhar: S(t * 1.8) * 0.6, cima: -0.3 }) + sold(0, 200, 1062, 1.75, t, { pose: "cruzados" }) + sold(4, 880, 1062, 1.75, t, { dir: -1, pose: "cruzados" }) + plateia(t, FILAS, { k: 9 }));
  }, { pausa: 0.6 }),
  S1(151, 151, "Jo 19,5", "(Jesus saiu, então, trazendo a coroa de espinhos", (t, d) => {
    const u = ease(t / d), c = [540, lerp(820, 770, u), lerp(1.45, 1.25, u)], y = lerp(1030, 1064, u), s = lerp(1.55, 2.05, u);
    return pretorio(c, t, "tempestade", { semCortina: 1, porta: "#2f2240" }) + multiplica("#5a5a88", 0.3) + cam(c, clarao(540, 800, 520, 0.5 + 0.4 * u) + feixe(540, -100, 540, 1090, 60, 260, 0.45 * u) + coroado(540, y, s, t, { anda: t < d * 0.85 ? "anda" : 0, olhar: 0, cima: -0.3 }));
  }, { tr: "funde", musica: "sereno", som: [[0.4, "passos"], [1.8, "passos"]] }),
  S1(152, 151, "Jo 19,5", "e a veste de púrpura.)", (t, d) => pretorio([540, 700, 1.6], t, "tempestade", { semCortina: 1, porta: "#2f2240" }) + clarao(540, 760, 800, 0.95) + coroado(540, 1480, lerp(3.05, 3.2, ease(t / d)), t, { olhar: [[0, -0.3], [1, 0]], cima: [[0, -0.5], [1, 0]] }), {}),
  S1(153, 153, "Jo 19,5", "E Pilatos lhes disse: “Eis o homem!”", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.02], [d, 540, 760, 1.2]]), l = ease((t - 1.2) / 1.2);
    return pretorio(c, t, "tempestade", { semCortina: 1, porta: "#2f2240" }) + multiplica("#5a5a88", 0.25) + cam(c, clarao(560, 740, 620, 0.7 + 0.3 * l) + feixe(560, -100, 560, 1100, 80, 330, 0.3 + 0.3 * l) + pilatos(250, 1062, 2, t, { pose: [[0, "maos"], [1.1, "leva"]], fala: [[0, 0], [1.2, 1], [d - 0.3, 0]], olhar: 0.6, cara: "triste" }) + coroado(570, 1066, 2.3, t, { olhar: 0, cima: -0.1 }) + sold(1, 860, 1062, 1.75, t, { dir: -1, olhar: 0.6, cima: -0.4 }) + plateia(t * 0.5, FILAS, { k: 9 }));
  }, { pausa: 0.6, som: [[1.3, "coro"]] }),
  mudo1(153.5, "Jo 19,5", 2.6, (t, d) => {
    const c = [lerp(480, 600, t / d), 790, 1.06];
    return pretorio([540, 740, 1.25], t, "tempestade") + multiplica("#5a5a88", 0.35) + cam(c, clarao(560, 860, 700, 0.7) + um(2, 80, 1230, 2.1, t, { cara: "triste", pose: "noPeito", olhar: 0.3, cima: 0.7 }) + chora(1, 320, 1250, 2.2, t, { olhar: 0.3, cima: 0.6 }) + um(7, 520, 1280, 2, t, { cara: "triste", olhar: 0.2, cima: 0.7 }) + um(0, 740, 1240, 2.25, t, { cara: "triste", pose: "peito", olhar: 0.1, cima: 0.6 }) + chora(9, 980, 1250, 2.1, t, { dir: -1, olhar: 0.2, cima: 0.6 }) + um(5, 1220, 1240, 2.2, t, { dir: -1, cara: "triste", olhar: 0.2, cima: 0.5 }) + um(6, -150, 1240, 2.1, t, { cara: "triste", pose: "ora", olhar: 0.3, cima: 0.6 }));
  }, { som: [[0.4, "vento"]] }),

  S1(156, 156, "Jo 19,6", "Quando os chefes dos sacerdotes e os guardas o viram,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return pretorio([540, 740, 1.3], t, "tempestade") + multiplica("#5a5a88", 0.25) + cam(c, guarda(1, -80, 1240, 2.1, t, { pose: "cruzados", olhar: 0.4, cima: 0.4 }) + chefe(1, 170, 1240, 2.15, t, { pose: "maos", olhar: 0.4, cima: 0.4 }) + chefe(0, 470, 1260, 2.35, t, { pose: "cruzados", olhar: 0.3, cima: 0.5 }) + chefe(2, 780, 1250, 2.2, t, { dir: -1, pose: "maos", olhar: 0, cima: 0.4 }) + guarda(2, 1030, 1240, 2.15, t, { dir: -1, pose: "cruzados", olhar: 0.2, cima: 0.4 }) + guarda(0, 1270, 1240, 2.1, t, { dir: -1, pose: "maos", olhar: 0.2, cima: 0.4 }));
  }, { tr: "funde", musica: "tenso", som: [[0.3, "sombra"]] }),
  S1(157, 156, "Jo 19,6", "gritaram: “Crucifica-o!", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return pretorio([540, 740, 1.3], t, "tempestade") + multiplica("#5a5a88", 0.3) + cam(c, vulto(vezes(9, (i) => gente15(-460 + i * 240, 1180, 2.3, i + 3, t, { bracos: 0.5 })), "#3a3759") + chefe(1, 130, 1260, 2.3, t, { pose: "grita", fala: 1, cara: "bravo", olhar: 0.4, cima: 0.4 }) + chefe(0, 520, 1290, 2.6, t, { pose: "grita", fala: 1, cara: "bravo", olhar: 0.2, cima: 0.4 }) + chefe(2, 900, 1265, 2.35, t, { dir: -1, pose: "grita", fala: 1, cara: "bravo", olhar: 0.2, cima: 0.4 }));
  }, { som: [[0.2, "trovao"]] }),
  S1(157.5, 156, "Jo 19,6", "Crucifica-o!”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return pretorio([540, 740, 1.3], t, "tempestade", { semCortina: 1 }) + multiplica("#4a4a78", 0.4) + g(800, 1290, [1.9, 1.75], `<path d="M-26 60 V-560 H26 V60Z M-210 -470 H210 V-420 H-210Z" fill="#17122a" opacity=".5"/>`, 7) + cam(c, clarao(540, 740, 520, 0.9) + coroado(540, 1230, 2.4, t, { olhar: 0, cima: [[0, -0.4], [1, 0.4]] }));
  }, { pausa: 0.6 }),
  S1(158, 158, "Jo 19,6", "Pilatos lhes disse: “Tomai-o vós mesmos e crucificai-o,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return pretorio(c, t, "tempestade") + cam(c, clarao(780, 740, 440, 0.8) + coroado(790, 1064, 2.1, t, { dir: -1, olhar: 0 }) + pilatos(380, 1062, 2.15, t, { pose: [[0, "maos"], [0.6, "nega"], [1.8, "leva"]], fala: 1, cara: "bravo", olhar: [[0, -0.4], [1.8, 0.5]] }) + plateia(t, FILAS, { k: 9 }));
  }, { tr: "funde" }),
  S1(159, 158, "Jo 19,6", "porque eu não encontro nele crime algum.”", (t, d) => pretorio([420, 730, 1.45], t, "tempestade") + pilatos(560, 1470, 3, t, { pose: [[0, "peito"], [1, "abre"]], fala: 1, cara: "triste", olhar: S(t * 1.6) * 0.5, cima: -0.2 }), { pausa: 0.5 }),
  S1(160, 160, "Jo 19,9", "Entrou outra vez no pretório e disse a Jesus:", (t, d) => {
    const u = ease(t / (d * 0.6)), c = [540, 790, 1.05];
    return sala(c, t, "madrugada", { vista: "tempestade" }) + cam(c, clarao(310, 780, 520, 0.7) + coroado(lerp(150, 310, u), 1220, 2.3, t, { anda: u < 0.96 ? "anda" : 0, olhar: 0.5 }) + pilatos(lerp(560, 800, u), 1210, 2.25, t, { dir: u < 0.96 ? 1 : -1, anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "maos", olhar: 0.6 }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  S1(161, 160, "Jo 19,9", "“De onde és tu?”", (t, d) => sala([660, 740, 1.5], t, "madrugada", { vista: "tempestade" }) + clarao(200, 760, 640, 0.45) + pilatos(560, 1470, lerp(3, 3.1, ease(t / d)), t, { dir: -1, pose: "maos", fala: 1, cara: "surpresa", olhar: 0.7 }), { pausa: 0.4 }),
  S1(162, 162, "Jo 19,9", "Mas Jesus não lhe deu resposta alguma.", (t, d) => sala([260, 700, 1.7], t, "madrugada", { vista: "tempestade" }) + multiplica("#5a5a88", 0.35) + clarao(540, 740, 820, 0.95) + feixe(60, 100, 620, 1500, 90, 460, 0.35) + coroado(540, 1490, lerp(3.1, 3.3, ease(t / d)), t, { olhar: [[0, 0.5], [1.2, 0]], cima: [[0, 0], [1.2, -0.2]] }) + poeira(t, 18), { tr: "funde", pausa: 1, som: [[0.6, "vento"]] }),
  S1(163, 163, "Jo 19,10", "Pilatos então lhe disse: “Não me falas?", (t, d) => {
    const u = ease(t / d), c = [540, 790, 1.06];
    return sala(c, t, "madrugada", { vista: "tempestade" }) + cam(c, clarao(300, 780, 520, 0.7) + coroado(300, 1230, 2.4, t, { olhar: 0.4 }) + pilatos(lerp(900, 800, u), 1230, 2.4, t, { dir: -1, anda: t < 1.2 ? "anda" : 0, pose: t < 1.2 ? undefined : "maos", fala: [[0, 0], [1.6, 1]], cara: "surpresa", olhar: 0.7 }));
  }, { tr: "funde" }),
  S1(164, 164, "Jo 19,10", "Não sabes que tenho poder para te crucificar", (t, d) => sala([660, 740, 1.5], t, "madrugada", { vista: "tempestade" }) + g(210, 1390, [1.5, 1.4], `<path d="M-26 60 V-560 H26 V60Z M-210 -470 H210 V-420 H-210Z" fill="#17122a" opacity=".4"/>`, -5) + pilatos(620, 1460, 2.95, t, { dir: -1, pose: [[0, "peito"], [1.1, "pare"]], fala: 1, cara: "bravo", olhar: 0.7 }), { som: [[1.2, "sombra"]] }),
  S1(165, 164, "Jo 19,10", "e poder para te soltar?”", (t, d) => {
    const c = [480, 790, lerp(1.1, 1.16, t / d)];
    return sala(c, t, "madrugada", { vista: "tempestade" }) + cam(c, clarao(300, 780, 520, 0.7) + coroado(300, 1230, 2.4, t, { olhar: 0.5 }) + pilatos(740, 1230, 2.4, t, { dir: -1, pose: "leva", fala: 1, olhar: 0.7, cima: -0.4 }));
  }, { pausa: 0.5 }),
  S1(166, 166, "Jo 19,11", "Jesus respondeu:", (t, d) => {
    const c = zum(t, d, 1.03, 1.08);
    return sala(c, t, "madrugada", { vista: "tempestade" }) + cam(c, pilatos(870, 1230, 2.3, t, { dir: -1, pose: "maos", olhar: 0.7 }) + clarao(380, 760, 620, 0.85) + coroado(380, 1250, 2.55, t, { fala: [[0, 0], [0.7, 1]], olhar: 0.6 }));
  }, { tr: "funde", musica: "sereno" }),
  S1(167, 166, "Jo 19,11", "“Não terias poder algum sobre mim,", (t, d) => sala([260, 700, 1.7], t, "madrugada", { vista: "tempestade" }) + clarao(540, 740, 900, 0.9) + coroado(540, 1490, lerp(3.2, 3.3, ease(t / d)), t, { fala: 1, olhar: 0.3, cima: 0 })),
  S1(168, 166, "Jo 19,11", "se não te fosse dado do alto.”", (t, d) => {
    const u = ease(t / 1.4), c = [540, lerp(790, 740, u), 1.04];
    return sala(c, t, "madrugada", { vista: "tempestade" }) + multiplica("#5a5a88", 0.3) + cam(c, clarao(420, 200, 700 * u, 0.9) + feixe(420, -300, 420, 1260, 130, 420, 0.6 * u) + coroado(420, 1230, 2.35, t, { fala: [[0, 1], [d - 0.4, 0]], olhar: 0.1, cima: [[0, 0], [0.6, 0.9]] }) + pilatos(850, 1230, 2.2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.4, cima: 0.6 })) + poeira(t, 20);
  }, { pausa: 0.9, som: [[0.3, "coro"]] }),
  S1(169, 169, "Jo 19,15", "Pilatos lhes disse: “Hei de crucificar o vosso rei?”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return pretorio(c, t, "tempestade") + cam(c, clarao(720, 720, 560, 0.9) + coroado(740, 1064, 2.25, t, { dir: -1, olhar: 0 }) + pilatos(330, 1062, 2.05, t, { pose: [[0, "maos"], [1.2, "leva"]], fala: [[0, 0], [1.3, 1]], cara: "triste", olhar: [[0, -0.3], [2, 0.5]] }) + plateia(t, FILAS, { k: 9 }));
  }, { tr: "funde", musica: "tenso", som: [[0.1, "passos"]] }),
  S1(170, 170, "Jo 19,15", "Os chefes dos sacerdotes responderam:", (t, d) => {
    const c = zum(t, d, 1.02, 1.06);
    return pretorio([540, 740, 1.3], t, "tempestade") + multiplica("#5a5a88", 0.2) + cam(c, chefe(1, 170, 1240, 2.2, t, { pose: "maos", olhar: 0.5 }) + chefe(2, 900, 1240, 2.2, t, { dir: -1, pose: "cochicha", olhar: 0.6 }) + chefe(0, 540, 1270, 2.45, t, { pose: [[0, "queixo"], [1.4, "cruzados"]], fala: [[0, 0], [1.7, 1]], olhar: [[0, 0.6], [1.4, 0]] }));
  }, { tr: "funde" }),
  S1(171, 170, "Jo 19,15", "“Não temos outro rei senão César.”", (t, d) => pretorio([540, 730, 1.45], t, "tempestade") + multiplica("#5a5a88", 0.25) + g(VISTA[0] ? 1060 : 880, 640, 2.6, `<path d="M0 340 V-60" stroke="#6b4426" stroke-width="13"/><circle r="52" cy="-60" fill="#c9954a"/><circle r="40" cy="-60" fill="none" stroke="#8a5f24" stroke-width="5" stroke-dasharray="12 8"/><path d="M-60 24 H60 V96 L0 82 L-60 96Z" fill="#a5303a"/><path d="M-60 24 H60" stroke="${OURO}" stroke-width="9"/>`) + chefe(0, 470, 1450, lerp(2.85, 2.95, t / d), t, { pose: "abre", fala: 1, olhar: 0.2, cima: 0.2 }), { pausa: 0.8, som: [[0.4, "sombra"]] }),
  S1(172, 172, "Mt 27,24", "Pilatos viu que não conseguia nada", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.12, t / d)];
    return pretorio(c, t, "tempestade") + cam(c, pilatosSentado(540, 975, 2.1, t, { pose: [[0, "maos"], [1.2, "queixo"]], cara: "triste", olhar: [[0, -0.6], [0.8, 0.6], [1.5, 0]], cima: [[0, 0], [1.4, -0.6]] }) + clarao(850, 800, 320, 0.7) + coroado(860, 1062, 1.85, t, { dir: -1, olhar: 0.2 }) + sold(1, 200, 1062, 1.75, t, { pose: "cruzados" }) + plateia(t, FILAS, { k: 9, bracos: 0.2 }));
  }, { tr: "funde", musica: "noite" }),
  S1(173, 172, "Mt 27,24", "e que o tumulto aumentava cada vez mais.", (t, d) => {
    const c = chaves(t, [[0, 540, 830, 1.12], [d, 540, 790, 1]]);
    return pretorio(c, t, "tempestade") + multiplica("#5a5a88", 0.3) + cam(c, clarao(540, 740, 480, 0.85) + coroado(540, 1064, 2.05, t, { olhar: 0 }) + pilatos(230, 1062, 1.9, t, { pose: "maos", cara: "surpresa", olhar: -0.2, cima: -0.4 }) + plateia(t * 1.6, FILAS, { k: 9, bracos: lerp(0.2, 0.7, t / d) }));
  }, { som: [[0.2, "trovao"]] }),
  S1(174, 172, "Mt 27,24", "Então mandou trazer água e lavou as mãos diante do povo,", emDois(0.42, (t, d) => {
    const c = zum(t, d, 1.04, 1.08);
    return pretorio([540, 740, 1.25], t, "tempestade") + cam(c, pilatos(320, 1230, 2.3, t, { pose: "leva", olhar: 0.7, cima: -0.5, cara: "triste" }) + servo1(840, 1230, 2.2, t, { dir: -1, pose: "segura", olhar: 0.6, cima: -0.4 }) + g(590, 850, 1.05, bacia(t)));
  }, (t, d) => {
    const c = zum(t, d, 1, 1.08), q = t * 900;
    return parede(t, "tempestade") + multiplica("#7a7a98", 0.25) + cam(c, clarao(540, 820, 640, 0.6) + g(540, 1010, 2.7, bacia(t)) + g(760, 330, [-1.9, 1.9], jarra, 62) + `<path d="M612 392 Q548 420 540 860" stroke="#bfe2f0" stroke-width="30" fill="none" stroke-linecap="round" opacity=".9"/><path d="M600 398 Q540 430 534 860" stroke="#fff" stroke-width="7" fill="none" stroke-dasharray="70 50" stroke-dashoffset="${n1(-q)}" opacity=".7"/>` + g(540, 700, 1, lavando(t)) + vezes(7, (i) => { const u = (t * 1.5 + i / 7) % 1; return `<ellipse cx="${n1(540 + (i - 3) * 50)}" cy="${n1(lerp(860, 890, u))}" rx="8" ry="${n1(12 * (1 - u) + 3)}" fill="#dff2fa"/>`; }));
  }), { som: [[1.5, "agua"]] }),
  S1(175, 172, "Mt 27,24", "dizendo: “Eu sou inocente do sangue deste justo.”", (t, d) => pretorio([540, 740, 1.4], t, "tempestade") + multiplica("#5a5a88", 0.2) + clarao(VISTA[0] ? 960 : 860, 760, 420, 0.8) + coroado(VISTA[0] ? 960 : 890, 1330, 2.1, t, { dir: -1, olhar: 0.5 }) + pilatos(VISTA[0] ? 440 : 380, 1450, 2.85, t, { pose: [[0, "maos"], [0.7, "oferece"], [2.6, "maos"]], fala: [[0, 0], [0.9, 1], [d - 0.4, 0]], cara: "triste", olhar: [[0, -0.3], [2.4, 0.7]], cima: [[0, 0], [2.6, -0.4]] }), { pausa: 0.5 }),
  mudo1(175.5, "Mt 27,24", 2.7, (t, d) => {
    const c = zum(t, d, 1, 1.12, 540, 820), u = ease((t - 0.3) / 1.6), id = "ref1";
    return parede(t, "tempestade") + multiplica("#5a5a80", 0.4) + cam(c, clarao(540, 820, 700, 0.6) + g(540, 830, 1, `<ellipse cy="16" rx="452" ry="330" fill="#a87632"/><ellipse rx="452" ry="322" fill="#e6bd6c"/><ellipse rx="404" ry="282" fill="#5f8fb0"/><clipPath id="${id}"><ellipse rx="400" ry="278"/></clipPath><g clip-path="url(#${id})">${op(0.8 * u, g(S(t * 2.4) * 7 * (1.4 - u), 0, [1, 1 + 0.03 * S(t * 3)], clarao(0, -10, 420, 0.8) + coroado(0, 610, 2.75, t, { olhar: 0, cima: 0 })))}</g>${vezes(3, (i) => { const q = (t * 0.45 + i / 3) % 1; return `<ellipse rx="${n1(390 * q)}" ry="${n1(270 * q)}" fill="none" stroke="#fff" stroke-width="6" opacity="${(0.45 * (1 - q)).toFixed(2)}"/>`; })}`));
  }, { som: [[0.3, "agua"]] }),
  S1(176, 176, "Mt 27,26", "Então Pilatos soltou-lhes Barrabás", (t, d) => {
    const u = ease(t / d), c = [540, 790, 1.06];
    return pretorio(c, t, "tarde", { semCortina: 1 }) + cam(c, clarao(760, 740, 460, 0.8) + coroado(770, 1064, 2.15, t, { dir: -1, olhar: 0.7 }) + sold(0, 1000, 1062, 1.8, t, { dir: -1 }) + barrabas(lerp(480, 250, u), 1090, 2.1, t, { dir: t < d * 0.45 ? -1 : 1, anda: t < d * 0.6 ? "anda" : 0, pose: "maos", cara: [[0, "surpresa"], [d * 0.45, "triste"]], olhar: t < d * 0.45 ? 0.4 : 0.8 }) + g(520, lerp(960, 1110, cl(t / 0.4)), 1.2, cordaNoChao) + plateia(t, [[1260, 1.6]], { k: 9 }));
  }, { tr: "funde", pausa: 0.5, som: [[0.3, "batida"]] }),
  S1(177, 177, "Mt 27,26", "e, depois de mandar açoitar Jesus,", (t, d) => {
    const c = [540, lerp(720, 800, ease(t / d)), 1.12];
    return patio(c, t, "tarde", { luz: 0.6 }) + multiplica("#7a6a90", 0.4) + cam(c, clarao(540, 820, 620, 0.8) + feixe(300, -200, 560, 1200, 90, 380, 0.4) + `<path d="M530 1180 L1240 1330 H1440 L630 1180Z" fill="#2a1c33" opacity=".3"/>` + g(540, 1190, 1.15, coluna1(t, { nua: 1 })) + g(700, 1200, 1.4, cordaNoChao)) + poeira(t, 26);
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  S1(178, 177, "Mt 27,26", "entregou-o para ser crucificado.", emDois(0.4, (t, d) => {
    const u = ease(t / d), c = [540, 790, 1.06];
    return pretorio(c, t, "tarde") + cam(c, clarao(400, 800, 480, 0.85) + coroado(400, 1190, 2.2, t, { roupa: { manto: "#b5332f", faixa: "#d9b98a" }, olhar: 0 }) + sold(1, 130, 1190, 1.95, t, { olhar: 0.4 }) + pilatos(lerp(780, 860, u), 1062, 2, t, { dir: t < 0.8 ? -1 : 1, anda: t < 0.8 ? 0 : "anda", pose: "maos", cara: "triste", olhar: 0.2, cima: -0.6, inclina: 6 }));
  }, (t, d) => {
    const u = t / d, c = [540, 780, lerp(1, 1.1, u)], x = 540, s = lerp(1.9, 1.6, u), y = lerp(1190, 1140, u);
    return ret("#4a3444") + cam(c, `<rect x="-1200" y="-300" width="3500" height="1500" fill="#5f4350"/>${vezes(45, (i) => `<rect x="${-1100 + (i % 9) * 390 + (Math.floor(i / 9) % 2) * 180}" y="${100 + Math.floor(i / 9) * 210}" width="360" height="180" rx="18" fill="#fff" opacity=".05"/>`)}<path d="M150 1130 V620 Q540 60 930 620 V1130Z" fill="url(#ceu-ouro)"/><path d="M150 1130 V620 Q540 60 930 620 V1130" fill="none" stroke="#3a2634" stroke-width="40"/><path d="M-1200 1126 H2300 V2400 H-1200Z" fill="#7a5560"/><path d="M190 1126 H890 L1180 2300 H-100Z" fill="#e8b98a"/>` + clarao(540, 760, 760, 1) + raios(540, 720, 1100, t, 24, 0.35) + CRUZ_L(540, 1130) + vulto(P("soldado", x - 165 * s, y, s * 0.86, t, { anda: "anda", k: 2 }) + P("soldado", x + 165 * s, y - 8, s * 0.86, t, { anda: "anda", k: 5 }), "#3a2634") + coroado(x, y, s, t, { anda: "anda", roupa: { manto: "#b5332f", faixa: "#d9b98a" }, olhar: 0, cima: -0.3 }));
  }), { tr: "funde", pausa: 1, som: [[0.5, "passos"], [1.5, "coro"]] }),
];
const CRUZ_L = (x, y) => g(x, y, 1, `<path d="M-15 0 V-640 H15 V0Z M-150 -520 H150 V-488 H-150Z" fill="#8a5a40" opacity=".45"/>`);
