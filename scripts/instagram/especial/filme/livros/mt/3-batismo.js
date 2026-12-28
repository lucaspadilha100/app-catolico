// inclui: 3-pecas.js
const planos = [
  M3(1, 13, "Então Jesus veio da Galileia", (t, d) => {
    const x = lerp(260, 1500, t / d), c = [x + 60, 780, 1.04];
    return cam(c, ceu("dia"), 0.08) + cam(c, nuvem(-60 + t * 14, 280, 1) + nuvem(780 + t * 9, 210, 0.8), 0.2) + cam(c, monte(900, 50, 1, "#a9cfa0") + `<path d="M1900 780 H3200 V2400 H1900Z" fill="#a9cfa0"/>`, 0.4) + cam(c, `<path d="M-1400 940 H760 Q660 1080 300 1090 H-1400Z" fill="#4aa9d8"/>${vezes(7, (i) => `<path d="M${n1(-700 + i * 190 + S(t * 2 + i) * 18)} ${980 + (i % 3) * 32} q30 -9 60 0" stroke="#fff" stroke-opacity=".6" stroke-width="6" fill="none"/>`)}` + g(330, 1040, 0.5, barco(t)) + `<path d="M-1400 1080 Q700 1040 1500 1070 T3600 1090 V2500 H-1400Z" fill="#8fbf6b"/><path d="M1500 1000 Q1560 1080 1760 1100 T2400 1110 T3600 1090 V1010 Q2400 960 1500 1000Z" fill="#46a6d6"/>` + [700, 960, 1180].map((q, i) => g(q, 1085, 1, arvore(t, i))).join("") + [1560, 1950, 2250].map((q, i) => g(q, 1105, 1.1, palmeira(t, i))).join("") + `<path d="M-1400 1190 Q700 1150 1500 1190 T3600 1190 V1330 Q1500 1290 700 1310 T-1400 1340Z" fill="#e6cf96"/>` + vezes(12, (i) => g(-100 + i * 240, 1180, 0.8, flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3]))) + clarao(x, 880, 460, 0.7) + P("jesus", x, 1245, 2.4, t, { anda: "anda", cara: "feliz", olhar: 0.5 }) + g(x - 330, 1270, 1.15, ovelha(t * 3)));
  }, { tr: "luz", musica: "caminho", som: [[0.1, "passos"], [0.9, "passos"], [1.7, "passos"]] }),
  M3(1, 13, "até o rio Jordão,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), h = d * 0.38, u = ease((t - 0.1) / 0.8);
    return rio(c, t, 1160, JOAO3(330, 1210, 2.4, t, { pose: [[0, "maos"], [h + 0.15, "aoPeito3"]], cara: [[0, "feliz"], [h, "surpresa"]], olhar: [[0, -0.5], [h, 0.8]] }) + P("mulher2", 60, 1240, 1.9, t, { pose: "ora", cara: [[0, "reza"], [h + 0.2, "surpresa"]], olhar: 0.7 }), `<path d="M2400 1100 Q1200 1080 700 1210 Q560 1290 520 2400 H2400Z" fill="#8fbf6b"/>` + clarao(840, 860, 560 * u, 0.9) + P("jesus", lerp(1180, 830, u), 1260, 2.45, t, { dir: -1, anda: u < 0.97 ? "anda" : 0, pose: u < 0.97 ? undefined : "peito", cara: "feliz", olhar: 0.6 }), "dia");
  }, { tr: "desliza", som: [[0.2, "agua"]] }),
  M3(1, 13, "para ser batizado por João.", (t, d) => {
    const c = zum(t, d, 1, 1.07, 560), h = d * 0.45;
    return rio(c, t, 1160, JOAO3(110, 1210, 1.95, t, { pose: "batizar", mao: concha, cara: "feliz", olhar: 0.7, cima: -0.2 }) + P("idosa", 335, 1240, 1.85, t, { dir: -1, pose: "ora", cara: "reza", cima: 0.4 }) + pingos(330, 690, 780, t, 9), `<path d="M2400 1120 Q900 1110 560 1230 Q470 1300 430 2400 H2400Z" fill="#8fbf6b"/>` + clarao(840, 860, 480, 0.75) + P("homem", 575, 1290, 1.95, t, { dir: -1, pose: "aoPeito3", cara: [[0, "sereno"], [h, "surpresa"]], olhar: [[0, 0.4], [h, -0.8]] }) + P("jesus", 865, 1270, 2.15, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.3, cima: -0.1 }) + P("mulher", 1130, 1290, 1.9, t, { dir: -1, pose: "maos", cara: "sereno", olhar: 0.4 }) + P("homem2", 1360, 1290, 1.9, t, { dir: -1, pose: "maos", olhar: 0.4 }), "ouro");
  }, { som: [[0.3, "agua"]] }),

  M3(2, 14, "Mas João tentava impedi-lo, dizendo:", (t, d) => {
    const c = zum(t, d, 1.02, 1.12), r = ease((t - 0.2) / 0.5);
    return rio(c, t, 1170, clarao(720, 860, 520, 0.7) + JOAO3(lerp(380, 280, r), 1220, 2.45, t, { pose: [[0, "maos"], [0.2, "detem3"]], fala: 1, cara: "surpresa", olhar: 0.7, tomba: -5 * r, cima: 0.1 }) + P("jesus", 800, 1250, 2.4, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.6 }), "", "dia");
  }, { tr: "funde", musica: "sereno", som: [[0.2, "agua"]] }),
  M3(3, 14, "“Eu é que devo ser batizado por ti,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 820);
    return rio(c, t, 1210, clarao(700, 800, 600, 0.8) + P("jesus", 790, 1250, 2.5, t, { dir: -1, pose: "maos", cara: "sereno", olhar: 0.5, cima: -0.4 }) + JOAO3(300, 1270, 2.35, t, { ajoelha: [[0.05, 0], [0.7, 1]], pose: [[0, "aoPeito3"], [1.1, "ampara3"]], mao: t > 1.15 ? g(0, -10, 1.1, concha) : "", fala: 1, cara: "sereno", olhar: 0.7, cima: 0.7 }), "", "ouro");
  }, { tr: "luz", som: [[0.4, "agua"]] }),
  M3(3, 14, "e tu vens a mim?”", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return margem([700, 740, 1.7], t, "ouro") + clarao(900, 620, 700, 0.8) + cam(c, agua(t, 1060, 1) + JOAO3(500, 1560, 3.7, t, { pose: [[0, "maos"], [0.5, "aoPeito3"]], fala: 1, cara: "surpresa", olhar: 0.6, cima: 0.5 }) + `<circle cx="${n1(500 + 0.6 * 70 + 82)}" cy="${n1(800 + ((t * 46) % 60))}" r="11" fill="#bfe8fb"/>`);
  }),
  M3(4, 15, "Jesus lhe respondeu: “Por agora, deixa que seja assim,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800);
    return margem([500, 740, 1.6], t, "ouro") + clarao(400, 620, 800, 0.7) + cam(c, agua(t, 1080, 1) + JOAO3(850, 1440, 2.6, t, { dir: -1, pose: "maos", cara: [[0, "surpresa"], [1.4, "sereno"]], olhar: 0.7, cima: 0.2 }) + P("jesus", 380, 1450, 2.9, t, { pose: [[0, "peito"], [0.6, "ombroM3"]], fala: [[0, 0], [d * 0.45, 1]], cara: "feliz", olhar: 0.6 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  M3(4, 15, "porque convém", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.18], [d, 540, 770, 1]]), l = `<path d="M470 990 H610 L${n1(860 + S(t * 2) * 10)} 2000 H${n1(220 + S(t * 2 + 1) * 10)}Z" fill="#fff3c4" opacity=".55"/>`;
    return margem(c, t, "ouro") + clarao(540, 800, 900, 0.85) + raios(540, 860, 1100, t, 24, 0.35) + cam(c, agua(t, 985, 1) + l + P("jesus", 360, 1230, 2.3, t, { pose: [[0, "aoPeito3"], [0.5, "estende"]], fala: 1, cara: "feliz", olhar: 0.6 }) + JOAO3(740, 1220, 2.2, t, { dir: -1, pose: "maos", olhar: 0.6 }) + agua(t, 1180, 0.9));
  }, { som: [[0.3, "agua"]] }),
  M3(4, 15, "que cumpramos toda a justiça.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.1) / 0.8);
    return margem(c, t, "ouro") + clarao(540, 520, 800 * u, 1) + raios(540, 500, 1200 * u, t, 24, 0.4 * u) + cam(c, g(540, 395, 0.98, rolo(t * 1.6, 1, 0.1 + 0.9 * u, 6)) + agua(t, 985, 1) + P("jesus", 350, 1240, 2.15, t, { pose: [[0, "aoPeito3"], [0.8, "ora"]], fala: t < d * 0.75 ? 1 : 0, cara: "sereno", olhar: 0.3, cima: 0.6 }) + JOAO3(740, 1230, 2.1, t, { dir: -1, pose: "aoPeito3", cara: "sereno", olhar: 0.3, cima: 0.7 }) + agua(t, 1180, 0.92));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  M3(5, 15, "Então João concordou.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 560, 800), h = d * 0.5;
    return rio(c, t, 1170, clarao(420, 860, 520, 0.7) + JOAO3(790, 1220, 2.35, t, { dir: -1, pose: "maos", mao: t > h ? g(6, -8, 1.25, concha) : "", cara: [[0, "sereno"], [h, "feliz"]], inclina: [[0, 0], [0.4, 12], [h, 12], [h + 0.4, 0]], olhar: 0.6, cima: [[0, 0], [0.4, -0.8], [h, -0.8], [h + 0.4, 0]] }) + P("jesus", 340, lerp(1240, 1300, ease((t - 0.3) / 1)), 2.4, t, { pose: [[0, "peito"], [0.9, "ora"]], cara: "feliz", olhar: 0.5, cima: -0.1 }), "", "ouro");
  }, { som: [[0.8, "agua"]] }),

  M3(6, 16, "Depois de batizado,", (t, d) => {
    const c = zum(t, d, 1.16, 1.04, 540, 780), h = d * 0.45;
    return margem([540, 740, 1.5], t, "ouro") + clarao(540, 560, 900, 0.8) + raios(540, 420, 1200, t, 24, 0.3) + cam(c, agua(t, 1010, 1) + P("jesus", 540, 1480, 3.05, t, { pose: "ora", cara: [[0, "reza"], [h, "feliz"]], cima: [[0, -0.5], [h, 0.4]] }) + escorre(352, 790, 40, 400, t, 8) + escorre(728, 790, 40, 400, t + 0.4, 8) + agua(t, 1250, 0.94) + aneis3(540, 1270, t, 4, 520));
  }, { tr: "funde", som: [[0.2, "agua"]] }),
  M3(6, 16, "Jesus logo saiu da água.", (t, d) => {
    const u = ease((t - 0.1) / (d * 0.75)), c = zum(t, d, 1, 1.06, 580), x = lerp(330, 720, u), y = lerp(1330, 1235, u);
    return margem(c, t, "ouro") + cam(c, agua(t, 985, 1) + JOAO3(150, 1220, 2, t, { pose: "aoPeito3", cara: "sereno", olhar: 0.8 }) + (u < 0.5 ? P("jesus", x, y, 2.4, t, { anda: "anda", cara: "feliz", olhar: 0.4 }) : "") + agua(t, 1165, 0.93) + `<path d="M2400 1090 Q1100 1060 640 1190 Q520 1260 480 2400 H2400Z" fill="#8fbf6b"/><path d="M2400 1090 Q1100 1060 640 1190 Q520 1260 480 2400" stroke="#d9c58a" stroke-width="16" fill="none"/>` + clarao(x, 880, 480 * u, 0.7) + (u >= 0.5 ? P("jesus", x, y, 2.4, t, { anda: u < 0.98 ? "anda" : 0, pose: u < 0.98 ? undefined : "maos", cara: "feliz", olhar: 0.3 }) : "") + escorre(x, y - 90, 210, 90, t, 9) + vezes(6, (i) => g(720 + i * 130, 1150 + (i % 2) * 14, 0.8, flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3]))));
  }, { som: [[0.2, "agua"], [0.9, "passos"]] }),
  M3(7, 16, "E eis que os céus se abriram para ele,", (t, d) => {
    const u = sai((t - 0.4) / 1.2), [a, b] = treme(t, 5 * cl(1 - Math.abs(t - 0.55) * 2)), c = chaves(t, [[0, 540, 900, 1.12], [d, 540, 740, 1]]);
    return `<g transform="translate(${n1(a)} ${n1(b)})">` + ceu("dia") + multiplica("#7a86c0", 0.3) + ceuAberto3(t, u) + feixe(540, 380, 540, 1400, 160 * u, 380 * u, 0.6) + cam(c, monte(1000, 24, 1, "#7fb878") + agua(t, 1050, 1) + `<path d="M-1200 1180 Q540 1130 2300 1180 V2400 H-1200Z" fill="#8fbf6b"/>` + JOAO3(170, 1240, 1.55, t, { pose: "aoPeito3", cara: "surpresa", olhar: 0.5, cima: 1 }) + P("jesus", 540, 1270, 2.05, t, { pose: [[0, "aoPeito3"], [0.7, "maos"]], cara: "feliz", cima: 1 }) + P("mulher", 930, 1245, 1.5, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.5, cima: 1 })) + "</g>";
  }, { tr: "luz", musica: "gloria", som: [[0.4, "trovao"], [0.7, "coro"]] }),
  M3(8, 16, "e ele viu o Espírito de Deus", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 540, 760), u = ease(t / (d * 0.8));
    return ceu("ouro") + clarao(lerp(200, 540, u), 60, 1000, 1) + raios(540, 0, 1500, t, 26, 0.5) + cam(c, feixe(540, -200, 540, 1500, 120, 520, 0.6 * u) + P("jesus", 540, 1520, 3.6, t, { pose: "aoPeito3", cara: "feliz", cima: 1, olhar: 0.05 })) + vezes(16, (i) => { const y = (t * (120 + sem(i) * 160) + sem(i + 4) * 1300) % 1300 - 40; return `<circle cx="${n1(sem(i + 8) * 1400 - 160)}" cy="${n1(y)}" r="${n1(4 + sem(i) * 8)}" fill="#fffbe0" opacity=".8"/>`; });
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  M3(8, 16, "descendo como pomba", (t, d) => {
    const v = t / d, y = lerp(520, 690, ease(v));
    return ceu("ouro") + clarao(540, -60, 1300, 1) + raios(540, -80, 1700, t, 26, 0.5) + feixe(540, -500, 540, 2000, 150, 420, 0.55) + vezes(12, (i) => { const q = (1.1 - (t * (0.35 + sem(i) * 0.2) + i / 12) % 1.2), e = i % 2 ? 1 : -1; return nuvem(540 + e * (420 + sem(i + 3) * 460) - 90, lerp(-100, 1900, q), 1.2 + sem(i) * 0.9, 0.9, i % 3 ? "#fff6e0" : "#ffffff"); }) + clarao(540, y, 560, 1) + g(540 + S(t * 2.2) * 40, y, 4.4, ave(t * 0.55, "#fffdf5"), S(t * 2.2) * 5) + vezes(9, (i) => { const q = (t * 0.55 + i / 9) % 1; return g(540 + (sem(i) - 0.5) * 420, y + 60 - 640 * q, 1 - q * 0.5, `<circle r="7" fill="#fff" opacity="${(1 - q).toFixed(2)}"/>`); });
  }, { tr: "luz", som: [[0.1, "vento"], [0.7, "coro"]] }),
  M3(8, 16, "e vindo sobre ele.", (t, d) => {
    const u = sai(t / 1), c = zum(t, d, 1, 1.08), y = lerp(150, 470, u);
    return margem(c, t, "ouro") + clarao(540, 60, 1000, 1) + raios(540, 20, 1500, t, 26, 0.45) + cam(c, feixe(540, -300, 540, 1300, 90, 330, 0.65) + agua(t, 1000, 1) + `<path d="M-1200 1140 Q540 1090 2300 1140 V2400 H-1200Z" fill="#9fb566"/>` + clarao(540, 700, 420, 0.8) + pombaS(540, y + S(t * 3) * 6, 2.1, t) + P("jesus", 540, 1250, 2.35, t, { pose: "abre", cara: [[0, "feliz"], [0.9, "reza"]], cima: 0.5 }) + JOAO3(135, 1310, 1.85, t, { ajoelha: [[0.2, 0], [0.8, 1]], pose: "aoPeito3", cara: "sereno", olhar: 0.5, cima: 0.9 }) + P("idoso", 950, 1310, 1.8, t, { dir: -1, ajoelha: [[0.4, 0], [1, 1]], pose: "ora", cara: "surpresa", olhar: 0.5, cima: 0.9 }));
  }, { som: [[0.5, "coro"]] }),

  M3(9, 17, "E uma voz dos céus dizia:", (t, d) => {
    const c = zum(t, d, 1, 1.08, 540, 720);
    return ceu("ouro") + clarao(540, -20, 1200, 1) + raios(540, -40, 1700, t, 28, 0.6) + ondasLuz(t, 540, 0) + cam(c, monte(960, 60, 1, "#b9c46a") + monte(1030, 36, 2.6, "#a3b45a") + `<path d="M-1200 1040 Q300 1010 760 1080 T2400 1120 V1230 Q900 1200 300 1130 T-1200 1160Z" fill="#7fc0dc"/><path d="M-1200 1140 Q300 1120 900 1210 T2400 1220 V2400 H-1200Z" fill="#8fa552"/>` + g(-40, 1140, 1.2, palmeira(t * 2)) + g(1090, 1200, 1.2, arvore(t * 2, 1, "#8a9a3f", "#72833a")) + [["homem", 200], ["mulher2", 400], ["idosa", 690], ["homem2", 890], ["pastor", -130], ["mulher", 1230]].map(([p, x], i) => P(p, x, 1215 + (i % 2) * 24, 1.55, t, { dir: x < 540 ? 1 : -1, pose: ["aoPeito3", "maos"][i % 2], cara: "surpresa", olhar: 0.3, cima: 1, balanca: 1.2, k: i * 2 })).join("") + g(545, 1350, 1.2, ovelha(t))) + rajada(t, 4);
  }, { tr: "funde", som: [[0.1, "trovao"], [0.5, "coro"]] }),
  M3(10, 17, "“Este é o meu Filho amado,", (t, d) => {
    const c = chaves(t, [[0, 540, 740, 0.96], [d, 540, 750, 1.14]]);
    return ceu("ouro") + cam(c, clarao(540, 60, 1100, 1) + raios(540, 20, 1600, t, 28, 0.6) + feixe(540, -300, 540, 1600, 130, 460, 0.75) + pombaS(540, 420 + S(t * 3) * 8, 1.7, t) + P("jesus", 540, 1560, 3.1, t, { pose: [[0, "aoPeito3"], [0.7, "abre"]], cara: "feliz", olhar: 0, cima: [[0, 0.7], [d * 0.6, 0.1]] })) + vezes(18, (i) => { const y = (t * (160 + sem(i) * 200) + sem(i + 4) * 1300) % 1300 - 40; return `<circle cx="${n1(sem(i + 8) * 1500 - 210)}" cy="${n1(y)}" r="${n1(4 + sem(i) * 9)}" fill="#fffbe0" opacity=".8"/>`; });
  }, { tr: "luz", som: [[0, "coro"]] }),
  M3(10, 17, "em quem tenho todo o meu agrado.”", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.22], [d, 540, 750, 0.98]]);
    return margem(c, t, "ouro") + clarao(540, 40, 1200, 1) + raios(540, 0, 1700, t, 28, 0.55) + cam(c, feixe(540, -400, 540, 1300, 100, 340, 0.7) + agua(t, 985, 1) + `<path d="M-1200 1140 Q540 1090 2300 1140 V2400 H-1200Z" fill="#9fb566"/>` + pombaS(540, 500 + S(t * 3) * 8, 1.7, t) + clarao(540, 900, 480, 0.7) + P("jesus", 540, 1240, 2.15, t, { pose: "abre", cara: "feliz", cima: 0.3 }) + JOAO3(180, 1330, 1.95, t, { ajoelha: 1, pose: "ora", cara: "feliz", olhar: 0.5, cima: 0.7 }) + P("mulher", 910, 1330, 1.85, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "reza", olhar: 0.5, cima: 0.7 }) + P("homem2", 1210, 1320, 1.85, t, { dir: -1, ajoelha: 1, pose: "aoPeito3", cara: "surpresa", olhar: 0.5, cima: 0.7 }) + P("idosa", -120, 1320, 1.85, t, { ajoelha: 1, pose: "ora", cara: "feliz", olhar: 0.5, cima: 0.7 }) + vezes(8, (i) => g(-340 + i * 250, 1400, 0.9, flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3]))));
  }, { pausa: 1, som: [[0.9, "coro"]] }),
];
