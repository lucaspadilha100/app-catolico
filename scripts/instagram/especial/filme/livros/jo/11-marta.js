// inclui: 11-pecas.js
const planos = [
  Q11(1, "17", "Quando Jesus chegou,", (t, d) => {
    const x = lerp(160, 560, ease(t / d)), c = [lerp(480, 580, t / d), LARGO ? 800 : 780, 1.02];
    return encontro(c, t, "tarde") + cam(c, clarao(x, 860, 480, 0.65) + J(x, 1245, 2.3, t, { anda: "anda", cara: "serio", olhar: 0.7 }) + ap("joao", x - 290, 1225, 1.95, t, { anda: "anda", cara: "serio", olhar: 0.7 }) + ap("tome", x - 520, 1240, 1.95, t, { anda: "anda", cara: "serio", olhar: 0.7 }));
  }, { tr: "luz", musica: "sereno", som: [[0.3, "passos"], [0.9, "passos"]] }),
  Q11(1, "17", "Lázaro já estava no sepulcro havia quatro dias.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 560, 880);
    return horto(c, t, "tarde", 0, 0, 560, 1.25) + cam(c, vezes(4, (i) => { const u = pop(t, 0.3 + i * 0.35, 0.35); return u ? g(400 + i * 110, 1215, 1.25 * u, vela(t + i)) + clarao(400 + i * 110, 1130, 90, 0.6) : ""; }) + g(250, 1220, 1, flor(t, 1, "#fff")) + g(890, 1220, 1, flor(t, 2, "#d9b9f0")));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  Q11(2, "18", "(Betânia ficava perto de Jerusalém,", (t, d) => {
    const c = chaves(t, [[0, 300, 800, 1.12], [d, 640, 780, 1]]);
    return colinas(c, t, "tarde") + cam(c, g(860, 930, 0.95, temploLonge(1, 0)) + vezes(7, (i) => g(640 + i * 80, 960, 0.42, casa(190, 220 + (i % 3) * 50, TONS.dia[i % 4]))) + `<path d="M120 1240 Q520 1230 560 1100 Q600 1000 800 970 L860 970 Q690 1020 690 1110 Q680 1290 160 1330Z" fill="#efd9a0"/>` + [[-60, 1190, 1], [170, 1160, 0.9], [-280, 1160, 0.9]].map(([x, y, s], i) => g(x, y, s, casa(230, 250 + (i % 2) * 60, TONS.dia[i % 4], { luz: 0.6 }))).join("") + g(360, 1190, 1.2, oliveira(t, 1)));
  }, { tr: "funde", som: [[0.4, "passaros"]] }),
  Q11(2, "18", "a uns três quilômetros de distância.)", (t, d) => {
    const x = lerp(120, 940, t / d), c = [lerp(480, 600, t / d), LARGO ? 860 : 790, 1.05];
    return estrada11(c, t, "tarde") + cam(c, g(1110, 1000, 0.7, temploLonge(1, 0)) + vezes(8, (i) => g(60 + i * 130, 1270 - (i % 2) * 14, 0.5, pedra(0.7))) + P("idoso", x, 1230, 1.8, t, { anda: "anda", olhar: 0.7 }) + g(x - 210, 1235, 1.25, jumento(t, 1)));
  }, { som: [[0.2, "passos"], [0.9, "passos"]] }),
  Q11(3, "19", "Muitos judeus tinham ido à casa de Marta e de Maria,", (t, d) => {
    const c = zum(t, d, 1, 1.08, 560, LARGO ? 800 : 800), u = lerp(-120, 0, ease(t / d));
    return frente11(c, t, "tarde") + cam(c, marta(930, 1210, 1.9, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7 }) + visitas(t, [[5, 640 + u, 1220, 1.85, { anda: "anda", pose: "leva", mao: g(10, 10, 0.75, jarro("#b5793f", 1)) }], [2, 380 + u, 1240, 1.95, { anda: "anda", pose: "leva", mao: g(6, -4, 0.8, pao()) }], [3, 130 + u, 1225, 1.8, { anda: "anda" }], [0, -100 + u, 1240, 1.85, { anda: "anda" }], [6, -320 + u, 1230, 1.8, { anda: "anda" }]]));
  }, { tr: "luz", som: [[0.3, "passos"], [1, "passos"]] }),
  Q11(3, "19", "para consolá-las pela morte do irmão.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, LARGO ? 830 : 840);
    return luto(c, t) + cam(c, clarao(540, 900, 620, 0.7) + visitas(t, [[0, 60, 1190, 1.95], [4, 1040, 1190, 1.95]]) + ela(420, 1255, 2.15, t, { pose: "choro", cara: "triste", lagrima: 1, inclina: 6 }) + marta(690, 1255, 2.15, t, { dir: -1, pose: "ampara", cara: "triste", olhar: 0.7, lagrima: 1 }) + vis(3, 190, 1270, 2, t, { pose: "poeOmbro", olhar: 0.7 }) + vis(5, 910, 1270, 2, t, { dir: -1, pose: "poeOmbro", olhar: 0.7 }));
  }, { tr: "funde" }),
  Q11(4, "20", "Quando Marta soube que Jesus estava chegando,", (t, d) => {
    const c = zum(t, d, 1.03, 1.14, 520, LARGO ? 830 : 840);
    return luto(c, t) + cam(c, clarao(560, 860, 560, 0.7) + P("menino2", 850, lerp(1300, 1255, pop(t, 0, 0.3)), 1.9, t, { dir: -1, pose: "aponta", fala: [[0, 1], [1.2, 0]], cara: "surpresa", olhar: 0.7, cima: 0.5 }) + marta(510, 1250, 2.35, t, { pose: [[0, "maos"], [0.8, "peito"]], cara: [[0, "triste"], [0.8, "surpresa"]], olhar: 0.7 }) + ela(200, 1240, 2, t, { pose: "ora", cara: "triste", cima: -0.7, inclina: 5 }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  Q11(4, "20", "foi ao encontro dele.", (t, d) => {
    const x = lerp(250, 760, t / d), c = [lerp(460, 600, t / d), 800, 1.04];
    return encontro(c, t, "tarde", { casas: [-560, -440, -320, -200, -80], oliva: 1050 }) + cam(c, marta(x, 1245, 2.3, t, { anda: "corre", cara: "triste", olhar: 0.7 }) + poeira(t, 0));
  }, { som: [[0.1, "passos"], [0.6, "passos"]] }),
  Q11(4, "20", "Maria ficou sentada em casa.", (t, d) => {
    const c = zum(t, d, 1.04, 1.14, 540, LARGO ? 900 : 860);
    return luto(c, t) + cam(c, feixe(800, 560, 480, 1200, 70, 280, 0.3) + ajoelhada(500, 1240, 2.35, 1, P("mulher", 0, 0, 1, t, { k: 2.7, ajoelha: 1, tomba: 4, pose: "ora", cara: "triste", cima: -0.7, lagrima: 1, roupa: MULHER })) + g(860, 1235, 1.4, vela(t)) + clarao(860, 1140, 160, 0.6));
  }, { tr: "funde" }),
  Q11(5, "21", "Marta disse a Jesus:", (t, d) => {
    const u = ease(t / (d * 0.6)), c = zum(t, d, 1.02, 1.1);
    return encontro(c, t, "tarde") + cam(c, clarao(330, 860, 540, 0.75) + ap("joao", 30, 1220, 1.95, t, { cara: "serio", olhar: 0.7 }) + J(330, 1250, 2.4, t, { pose: [[0, "maos"], [0.5, "estende"]], cara: "triste", olhar: 0.7 }) + marta(lerp(1100, 790, u), 1260, 2.2, t, { dir: -1, anda: u < 0.97 ? "corre" : 0, pose: "maos", cara: "triste", lagrima: 1, olhar: 0.7, cima: 0.3 }));
  }, { tr: "luz", som: [[0.1, "passos"]] }),
  Q11(5, "21", "“Senhor, se tivesses estado aqui,", (t, d) => encontro([540, 780, 1.3], t, "tarde") + clarao(200, 800, 560, 0.6) + (LARGO ? J(60, 1430, 2.75, t, { pose: "maos", cara: "triste", olhar: 0.7 }) : "") + marta(560, lerp(1440, 1470, ease(t / d)), 3.05, t, { dir: -1, pose: [[0, "peito"], [0.8, "maos"]], fala: 1, cara: "triste", lagrima: 1, olhar: 0.6, cima: 0.4 })),
  Q11(5, "21", "meu irmão não teria morrido.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, LARGO ? 830 : 840);
    return lembranca(casaDentro(c, t) + cam(c, clarao(540, 860, 640, 0.8) + leito(420, 1190, 1.35, t, { senta: 0.55, eu: { cara: "feliz" } }) + J(850, 1230, 2.15, t, { dir: -1, pose: "estende", cara: "feliz", olhar: 0.7, cima: -0.3 }) + marta(80, 1235, 1.9, t, { pose: "peito", cara: "feliz", olhar: 0.7 })));
  }, { tr: "funde" }),
  Q11(6, "22", "Mas eu sei que, mesmo agora,", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), a = t < 0.7 ? "triste" : "feliz";
    return encontro([540, 780, 1.2], t, "ouro") + cam(c, clarao(330, 840, 560, 0.75) + J(330, 1290, 2.55, t, { pose: "maos", olhar: 0.7 }) + marta(770, 1300, 2.45, t, { dir: -1, pose: [[0, "maos"], [0.6, "peito"]], fala: 1, cara: a, lagrima: t < 1.2 ? 1 : 0, olhar: 0.7, cima: 0.3 }));
  }, { tr: "funde" }),
  Q11(6, "22", "Deus te dará", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 760);
    return colinas(c, t, "ouro") + clarao(540, 260, 700, 0.95) + feixe(540, -200, 540, 1200, 110, 420, 0.6) + cam(c, J(540, 1260, 2.45, t, { pose: "ora", cara: "reza", cima: 0.5 }) + ap("andre", 130, 1210, 1.8, t, { pose: "ora", cara: "reza" }) + ap("joao", 950, 1210, 1.8, t, { dir: -1, pose: "ora", cara: "reza" }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  Q11(6, "22", "tudo o que lhe pedires.”", (t, d) => encontro([540, 780, 1.25], t, "ouro") + clarao(560, 760, 800, 0.8) + raios(560, 200, 1000, t, 22, 0.3) + marta(550, lerp(1440, 1470, ease(t / d)), 3, t, { dir: -1, pose: "ora", fala: [[0, 1], [d - 0.6, 0]], cara: "feliz", olhar: 0.4, cima: [[0, 0.3], [0.8, 0.8]] }) + folhasDeLuz(t)),
  Q11(7, "23", "Jesus lhe disse:", (t, d) => {
    const c = zum(t, d, 1.03, 1.12);
    return encontro(c, t, "ouro") + cam(c, clarao(360, 860, 580, 0.8) + marta(800, 1255, 2.2, t, { dir: -1, pose: "ora", cara: "surpresa", olhar: 0.7, cima: 0.3 }) + J(360, 1260, 2.5, t, { pose: [[0, "maos"], [0.5, "poeOmbro"]], fala: [[0, 0], [0.7, 1]], olhar: 0.7 }));
  }),
  Q11(7, "23", "“Teu irmão vai ressuscitar.”", (t, d) => encontro([540, 780, 1.3], t, "ouro") + clarao(540, 780, 900, 0.95) + raios(540, 760, 1100, t, 26, 0.3) + J(540, lerp(1470, 1500, ease(t / d)), 3.15, t, { pose: [[0, "peito"], [0.8, "acolhe"]], fala: 1, cara: "feliz", olhar: 0.4 }), { som: [[0.6, "coro"]] }),
  Q11(8, "24", "Marta respondeu:", (t, d) => encontro([540, 780, 1.3], t, "ouro") + clarao(500, 820, 700, 0.7) + marta(500, lerp(1470, 1500, ease(t / d)), 3.1, t, { pose: [[0, "maos"], [0.4, "peito"]], fala: [[0, 0], [0.5, 1]], cara: "triste", lagrima: 1, olhar: 0.6, cima: 0.3 })),
  Q11(8, "24", "“Eu sei que ele vai ressuscitar", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 560, 860), u = ease((t - 0.3) / (d * 0.7));
    return horto(c, t, "ouro", u, 0.7 * u, 560, 1.25) + cam(c, clarao(540, 1000, 420 * u, 0.9) + g(180, 1230, 1.1, flor(t, 1, "#fff")) + g(930, 1230, 1.1, flor(t, 3, "#d9b9f0"))) + folhasDeLuz(t);
  }, { tr: "luz", som: [[0.4, "vento"]] }),
  Q11(8, "24", "na ressurreição, no último dia.”", (t, d) => {
    const c = zum(t, d, 1.1, 1), u = (i) => ease((t - 0.1 - i * 0.12) / 0.7), l = [["idoso", 130], ["mulher2", 330], ["homem", 540], ["menina", 740], ["idosa", 940], ["homem2", -80], ["mulher", 1150], ["menino2", -290], ["homem2", 1350]];
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 420, 1200, 1) + raios(540, 420, 1500, t, 32, 0.5) + cam(c, `<path d="M-1200 1100 Q540 1040 2300 1100 V2400 H-1200Z" fill="#9fcf7a"/>` + l.map(([n, x], i) => op(cl(u(i) * 1.6), P(n, x, 1240 + (i % 2) * 24 + 110 * (1 - u(i)), 1.75, t, { k: i, pose: ["ora", "peito", "maos"][i % 3], cara: "riso", cima: 0.7, roupa: { tunica: "#fff8e8", manto: ["#e8d9f4", "#d9ecf4", "#fbe6c8", "#dff0d2"][i % 4], veu: "#fff3dc", turbante: "#fff3dc" } }))).join("")) + folhasDeLuz(t, 30);
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  Q11(9, "25", "Jesus lhe disse:", (t, d) => {
    const c = zum(t, d, 1.04, 1.14);
    return encontro(c, t, "ouro") + cam(c, clarao(380, 860, 640, 0.9) + marta(810, 1250, 2.15, t, { dir: -1, pose: "ora", cara: "surpresa", olhar: 0.7, cima: 0.4 }) + J(380, 1260, 2.55, t, { pose: [[0, "maos"], [0.4, "acolhe"]], fala: [[0, 0], [0.5, 1]], olhar: 0.7 }));
  }, { tr: "funde" }),
  Q11(9, "25", "“Eu sou a ressurreição e a vida.", (t, d) => jardimDoTumulo([540, 760, 1.3], t) + clarao(540, 760, 1100, 1) + raios(540, 740, 1400, t, 30, 0.55) + J(540, lerp(1450, 1500, ease(t / d)), lerp(3, 3.2, ease(t / d)), t, { pose: [[0, "maos"], [0.4, "peito"], [1.4, "acolhe"]], fala: 1, cara: "feliz", olhar: [[0, 0.4], [1, 0]] }) + vezes(7, (i) => { const u = pop(t, 0.5 + i * 0.18, 0.4); return u ? g(-240 + i * 260, 1200 + (i % 2) * 40, 1.6 * u, flor(t, i, ["#fff", "#ffd35c", "#ff9eb5"][i % 3])) : ""; }) + folhasDeLuz(t, 30), { tr: "luz", musica: "gloria", som: [[0.3, "coro"]], pausa: 0.5 }),
  Q11(9, "25", "Quem crê em mim,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 840 : 860), a = (k) => ease((t - 0.2 - k * 0.15) / 0.6);
    return jardimDoTumulo(c, t) + cam(c, clarao(540, 800, 760, 0.95) + raios(540, 760, 900, t, 24, 0.3) + ap("joao", 60, 1200, 1.75, t, { ajoelha: a(2), pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.5 }) + ap("tome", 1030, 1200, 1.75, t, { dir: -1, ajoelha: a(3), pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.5 }) + J(540, 1210, 2.4, t, { pose: "acolhe", fala: 1, olhar: S(t * 1.5) * 0.4 }) + marta(860, 1270, 1.95, t, { dir: -1, ajoelha: a(0), pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.7 }) + P("homem2", 220, 1270, 1.95, t, { k: 3, ajoelha: a(1), pose: "ora", olhar: 0.7, cima: 0.7 }));
  }),
  Q11(9, "25", "ainda que esteja morto, viverá.", (t, d) => {
    const c = zum(t, d, 1.1, 1, 540, 900), u = cl(t / (d * 0.7));
    return colinas(c, t, "ouro") + clarao(540, 700, 900, u) + raios(540, 760, 1000, t, 24, 0.4 * u) + cam(c, `<path d="M-1200 1080 Q540 1040 2300 1080 V2400 H-1200Z" fill="#9a7450"/><ellipse cx="540" cy="1090" rx="190" ry="26" fill="#7a5a3c"/>` + g(540, 1090, 1, `<path d="M0 0 Q${n1(S(t * 2) * 10)} ${n1(-190 * u)} 0 ${n1(-380 * u)}" stroke="#6b9a4a" stroke-width="26" fill="none" stroke-linecap="round"/>${vezes(6, (i) => { const q = pop(u * 2, 0.35 + i * 0.22, 0.4); return q ? g(0, -80 - i * 56, q * 1.5, `<path d="M0 0 Q50 -50 100 -20 Q60 20 0 0Z" fill="${i % 2 ? "#6cbf5a" : "#8fd06a"}" transform="scale(${i % 2 ? 1 : -1} 1)"/>`) : ""; })}${g(0, -380 * u, 1.5 * pop(u, 0.55, 0.35), vezes(8, (i) => `<ellipse cy="-46" rx="24" ry="42" fill="#fff" transform="rotate(${i * 45})"/>`) + `<circle r="26" fill="#ffd35c"/>`)}`)) + folhasDeLuz(t);
  }, { tr: "funde", som: [[0.4, "vento"], [1, "passaros"]] }),
  Q11(10, "26", "E todo aquele que vive e crê em mim", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 540, LARGO ? 800 : 780);
    return colinas(c, t, "ouro") + clarao(540, 640, 900, 0.9) + cam(c, J(540, 1200, 2.3, t, { pose: "acolhe", fala: 1, olhar: S(t * 1.6) * 0.6 }) + jovens11(t, [["idosa", 250], ["homem2", 840], ["mulher2", 20], ["idoso", 1070], ["homem", -200], ["mulher", 1290]], 1240, 1.85, (i) => ({ pose: i % 2 ? "ora" : "peito", cima: 0.4 })) + jovens11(t, [["menina", 350], ["menino", 740]], 1300, 1.6, () => ({ pose: "ora", cima: 0.7 })));
  }, { tr: "luz" }),
  Q11(10, "26", "nunca morrerá.", (t, d) => {
    const c = chaves(t, [[0, 540, 900, 1.15], [d, 540, 740, 1]]), x = (i) => 200 + i * 170;
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 420, 1200, 1) + raios(540, 420, 1500, t, 34, 0.55) + cam(c, nuvem(-200 + t * 20, 520, 1.3) + nuvem(1050 - t * 16, 560, 1.2) + `<path d="M-1200 1090 Q540 1020 2300 1090 V2400 H-1200Z" fill="#a9d884"/><path d="M280 1400 Q470 1130 520 1050 H560 Q610 1130 800 1400Z" fill="#fff0c0"/>` + J(540, 1070, 1.35, t, { pose: "abre", cara: "riso" }) + [["menina", 290], ["homem", 800], ["idosa", 90], ["mulher2", 1000]].map(([n, q], i) => P(n, q + (540 - q) * 0.14 * ease(t / d), 1250 - 20 * ease(t / d), 1.8, t, { k: i, dir: q < 540 ? 1 : -1, anda: "anda", cara: "riso", olhar: 0.6, cima: 0.7 })).join("")) + bando(200 + t * 140, 380, t, 6, "#fff");
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  Q11(10, "26", "Crês nisto?”", (t, d) => encontro([540, 780, 1.35], t, "ouro") + clarao(540, 800, 800, 0.9) + J(540, lerp(1510, 1540, ease(t / d)), 3.35, t, { pose: "estende", fala: [[0, 1], [0.9, 0]], cara: "feliz", olhar: 0.55, tomba: 3 }), { tr: "funde", pausa: 0.5 }),
  Q11(11, "27", "Ela respondeu:", (t, d) => encontro([540, 780, 1.3], t, "ouro") + clarao(540, 820, 700, 0.75) + marta(540, lerp(1460, 1490, ease(t / d)), 3.05, t, { dir: -1, pose: [[0, "maos"], [0.5, "peito"]], fala: [[0, 0], [0.6, 1]], cara: "feliz", lagrima: 1, olhar: 0.4, cima: 0.4 })),
  Q11(11, "27", "“Sim, Senhor,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 830 : 850), u = ease(t / 0.8);
    return encontro(c, t, "ouro") + cam(c, clarao(340, 860, 640, 0.95) + J(340, 1250, 2.45, t, { pose: "estende", cara: "feliz", olhar: 0.7, cima: -0.4 }) + marta(780, 1260, 2.2, t, { dir: -1, ajoelha: u, pose: "ora", fala: 1, cara: "feliz", lagrima: 1, olhar: 0.7, cima: 0.7 }));
  }),
  Q11(11, "27", "eu creio que tu és o Cristo, o Filho de Deus,", (t, d) => colinas([540, 760, 1.2], t, "ouro") + clarao(540, 700, 1200, 1) + raios(540, 700, 1500, t, 34, 0.6) + feixe(540, -300, 540, 1300, 160, 520, 0.4) + J(540, lerp(1420, 1390, ease(t / d)), 2.95, t, { pose: "abre11", cara: "feliz", cima: [[0, 0], [1.2, 0.4]] }) + folhasDeLuz(t, 34), { tr: "luz", som: [[0.3, "coro"]] }),
  Q11(11, "27", "que vieste a este mundo.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 540, LARGO ? 820 : 860);
    return estabulo(c, t) + clarao(540, 140, 640, 0.9) + feixe(540, -200, 540, 1120, 40, 300, 0.7) + cam(c, clarao(540, 980, 420, 0.9) + P("maria", 320, 1205, 1.8, t, { pose: "ora", cara: "feliz", olhar: 0.6, cima: -0.5 }) + P("jose", 770, 1205, 1.85, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.6, cima: -0.5 }) + g(540, 1115, 1.2, cocho(t))) + poeira(t, 26, "#fff3c8");
  }, { tr: "funde", som: [[0.4, "coro"]] }),
];
