// inclui: 15-pecas.js
const horto = (c, t, n, o = {}) => jardim(c, t, n, { cruz: -200, ...o });
const TARDINHA = (k = 0.35) => multiplica("#8a7ab8", k);
const carrega15 = (x, y, s, t, o = {}) => arimateia(x, y, s, t, { pose: "oferece", ...o }) + g(x + 34 * s * (o.dir ?? 1), y - 98 * s, [0.78 * s * (o.dir ?? 1), 0.78 * s], envolto(1, -3));

const planos = [
  V15("42", "Já era tarde.", (t, d) => {
    const u = t / d, c = [540, 780, lerp(1.05, 1, u)];
    return calvario(c, t, "tarde", { luz: [250, lerp(700, 820, u), 700] }) + cam(c, tresCruzes(540, 990, 0.6, t, { cabeca: 16, quieto: 1 })) + multiplica("#8a7ab8", 0.3 * u) + bando(700 - 200 * u, 420, t, 5, "#5a3c50");
  }, { musica: "noite", tr: "funde", som: [[0.3, "vento"]] }),
  V15("42", "Era o dia da preparação,", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.08, t / d)];
    return casaDentro(c, t) + multiplica("#c9a0b0", 0.35) + cam(c, clarao(540, 860, 620, 0.5) + P("mulher", 300, 1200, 2.1, t, { k: 3, pose: "oferece", cara: "sereno", olhar: 0.6, cima: -0.4 }) + P("menina", 830, 1220, 2.1, t, { dir: -1, k: 5, pose: "oferece", cara: "sereno", olhar: 0.6, cima: -0.2 }) + g(570, 1140, 1.2, mesa(210)) + g(520, 1096, 1.1, paes(4)) + g(700, 1096, 1.1, jarro("#a8643a", 0)));
  }, { tr: "funde" }),
  V15("42", "isto é, a véspera do sábado.", (t, d) => {
    const u = ease((t - 0.4) / 0.9), c = [540, 780, lerp(1, 1.1, t / d)];
    return casaDentro(c, t, { noite: 1 }) + multiplica("#5a4a88", 0.35 * (1 - u)) + cam(c, clarao(540, 900, 700 * u, 0.9) + `<rect x="-900" y="1070" width="2900" height="70" rx="12" fill="#7d5230"/><rect x="-900" y="1138" width="2900" height="1200" fill="#4a2e1c"/><path d="M170 1070 H910 L950 1210 H130Z" fill="#fffaf0"/>` + g(420, 1070, 2.3, vela15(t, u)) + g(660, 1070, 2.3, vela15(t + 1, ease((t - 0.8) / 0.9))) + g(540, 1064, 1, paes(3)));
  }, { tr: "funde", som: [[0.4, "sombra"]] }),
  V15("43a", "Então veio José de Arimateia,", (t, d) => {
    const x = 330 + t * 90, c = [540, 780, 1.03];
    return viela(c, t, "tarde") + TARDINHA(0.25) + cam(c, clarao(x, 860, 480, 0.6) + arimateia(x, 1215, 2.2, t, { anda: "anda", olhar: 0.5, cara: "sereno" })) + letras("José de Arimateia", 540, 400, 92, t, 0.5, "#fff0d0");
  }, { tr: "funde", som: [[0.2, "passos"], [0.9, "passos"]] }),
  V15("43a", "ilustre membro do conselho,", (t, d) => casaDentro([600, 740, 1.4], t, { noite: 1 }) + clarao(540, 700, 760, 0.7) + arimateia(540, 1500, lerp(3.2, 3.35, t / d), t, { cara: "sereno", pose: "peito", olhar: 0.2, cima: 0.2 }), { tr: "funde" }),
  V15("43a", "que também esperava o Reino de Deus.", (t, d) => {
    const u = t / d, c = [540, lerp(800, 740, u), 1.03];
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 90, 1000), 0.12) + cam(c, clarao(640, 470, 640, 0.85) + raios(640, 470, 800, t, 22, 0.12), 0.3) + cam(c, monte(1050, 50, 1.2, "#2b3566") + g(980, 1050, 0.7, cidade15("#3a4678", "#303a68", 1)), 0.5) + cam(c, `<path d="M-1200 1170 Q540 1120 2300 1170 V2400 H-1200Z" fill="#232c56"/>` + g(1010, 1190, 1.6, oliveira15(t, 1, ["#3f5570", "#4a6280", "#587292"])) + arimateia(380, 1220, 2.1, t, { ajoelha: 1, pose: "ora", cara: "reza", olhar: 0.5, cima: 0.9 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V15("43b", "Ele foi com toda a coragem até Pilatos", (t, d) => {
    const u = ease(t / d), c = [lerp(480, 560, u), 790, 1.04], x = lerp(120, 560, u);
    return pretorio(c, t, "tarde") + cam(c, sold(1, 250, 1062, 1.75, t, { pose: "cruzados", olhar: -0.4 }) + sold(3, 830, 1062, 1.75, t, { dir: -1, pose: "cruzados", olhar: 0.4 }) + clarao(x, 860, 440, 0.6) + arimateia(x, 1225, 2.2, t, { anda: "anda", cara: "sereno", olhar: 0.6, cima: 0.3 }));
  }, { tr: "funde", som: [[0.2, "passos"], [1, "passos"]] }),
  V15("43b", "e lhe pediu o corpo de Jesus.", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.12, t / d)];
    return sala(c, t, "tarde", { vista: "tarde" }) + cam(c, clarao(330, 860, 480, 0.6) + arimateia(330, 1220, 2.3, t, { pose: [[0, "noPeito"], [0.7, "oferece"]], cara: "triste", fala: 1, olhar: 0.7, cima: 0.2 }) + pilatos(780, 1210, 2.25, t, { dir: -1, pose: "maos", olhar: 0.7 }));
  }, { tr: "funde" }),
  V15("44a", "Pilatos se admirou de que Jesus", (t, d) => sala([640, 720, 1.6], t, "tarde", { vista: "tarde" }) + pilatos(540, 1510, lerp(3.3, 3.45, t / d), t, { dir: -1, pose: [[0, "maos"], [0.4, "queixo"]], cara: "surpresa", olhar: [[0, 0.6], [1.3, -0.2]], cima: 0.1 }), { tr: "funde" }),
  V15("44a", "já tivesse morrido tão depressa.", (t, d) => {
    const c = chaves(t, [[0, 480, 740, 1.15], [d, 440, 720, 1.32]]);
    return sala(c, t, "tarde", { vista: "tarde" }) + cam(c, pilatos(660, 1210, 2.1, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7, cima: 0.3 }));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  V15("44b", "Chamou o centurião", (t, d) => {
    const u = sai((t - 0.3) / 0.9), c = [540, 790, 1.05];
    return sala(c, t, "tarde", { vista: "tarde" }) + cam(c, pilatos(300, 1210, 2.2, t, { pose: [[0, "aponta"], [1, "maos"]], olhar: 0.7, fala: [[0, 1], [0.8, 0]] }) + centuriao(lerp(1250, 800, u), 1215, 2.25, t, { dir: -1, anda: u < 0.95 ? "anda" : 0, pose: u < 0.95 ? undefined : "noPeito", cara: "triste", olhar: 0.6 }));
  }, { tr: "funde", som: [[0.4, "passos"]] }),
  V15("44b", "e lhe perguntou se ele já estava morto.", (t, d) => sala([620, 740, 1.45], t, "tarde", { vista: "tarde" }) + pilatos(270, 1420, 2.7, t, { pose: "oferece", cara: "triste", fala: 1, olhar: 0.7, cima: 0.1 }) + centuriao(800, 1420, 2.75, t, { dir: -1, pose: "noPeito", cara: "triste", olhar: [[0, 0.6], [1.4, 0.2]], cima: [[0, 0], [1.4, -0.7]], inclina: [[1.2, 0], [1.9, 9]] })),
  V15("45", "O centurião confirmou,", (t, d) => {
    const c = [540, 780, lerp(1, 1.08, t / d)];
    return sala([700, 760, 1.5], t, "tarde", { vista: "tarde" }) + cam(c, clarao(540, 760, 560, 0.5) + centuriao(540, 1390, 2.9, t, { semElmo: 1, pose: "noPeito", cara: "triste", fala: 1, olhar: 0.5, cima: 0.1 }));
  }, { tr: "funde" }),
  V15("45", "e Pilatos deu o corpo a José.", (t, d) => {
    const c = [540, 790, lerp(1.04, 1.12, t / d)];
    return sala(c, t, "tarde", { vista: "tarde" }) + cam(c, clarao(720, 860, 500, 0.7) + pilatos(300, 1210, 2.25, t, { pose: "leva", cara: "triste", olhar: 0.7, fala: [[0, 1], [0.9, 0]] }) + arimateia(740, 1220, 2.3, t, { dir: -1, pose: "noPeito", cara: "sereno", olhar: 0.5, cima: [[0, 0.1], [0.9, -0.6]], inclina: [[0.6, 0], [1.2, 12]] }));
  }),
  V15("46a", "José comprou um lençol,", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.08, t / d)];
    return viela(c, t, "tarde") + TARDINHA(0.2) + cam(c, `<rect x="560" y="1040" width="620" height="180" rx="14" fill="#8a5a34"/><rect x="540" y="1012" width="660" height="40" rx="12" fill="#a8713f"/>` + P("homem2", 900, 1170, 2, t, { dir: -1, k: 6, pose: "oferece", cara: "sereno", olhar: 0.6 }) + `<rect x="560" y="1040" width="620" height="180" rx="14" fill="#8a5a34"/><rect x="540" y="1012" width="660" height="40" rx="12" fill="#a8713f"/>` + g(1060, 1012, 0.9, dobradas(1, { semManto: 1 })) + clarao(420, 900, 460, 0.6) + arimateia(330, 1225, 2.25, t, { pose: "oferece", cara: "triste", olhar: 0.6 }) + g(500, 1010, 1.25, dobradas(1, { semManto: 1 })));
  }, { tr: "funde",  }),
  V15("46a", "tirou Jesus da cruz,", (t, d) => {
    const c = [540, 760, lerp(1.1, 1, t / d)];
    return calvario(c, t, "tarde", { luz: [540, 560, 1000] }) + cam(c, clarao(540, 560, 700, 0.8) + g(660, 1010, 1.1, escada(500), 12) + crucificado(540, 1000, 1.15, t, { vazia: 1, lencol: 1 }) + vulto(arimateia(320, 1120, 1.15, t, { pose: "suspende", cima: 0.8 }), "#3a2438"));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V15("46a", "envolveu-o no lençol", (t, d) => {
    const c = [540, 800, lerp(1.04, 1.12, t / d)];
    return horto(c, t, "tarde", { flor: 0.8 }) + TARDINHA(0.35) + cam(c, clarao(540, 960, 640, 0.95) + arimateia(540, 1080, 2.1, t, { ajoelha: 1, pose: "oferece", cara: "reza", inclina: 8 }) + g(540, 1115, 2.05, `<ellipse cy="40" rx="230" ry="22" fill="#000" opacity=".16"/><rect x="-220" y="14" width="440" height="40" rx="12" fill="#b8a39c"/>` + envolto()));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  V15("46a", "e o colocou num sepulcro", (t, d) => {
    const u = ease(t / d), c = [540, 790, 1.03], x = lerp(170, 330, u);
    return horto(c, t, "tarde", { tumulo: [780, 1160, 1.3, 1, 0], semCruz: 0 }) + TARDINHA(0.35) + cam(c, clarao(x + 80, 960, 520, 0.8) + carrega15(x, 1235, 1.9, t, { anda: "anda", cara: "triste", olhar: 0.5 }));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  V15("46a", "escavado na rocha.", (t, d) => {
    const c = [lerp(700, 750, t / d), 800, 1.03];
    return dentro(c, t, { semPanos: 1, luz: 0.7 }) + multiplica("#7a6aa0", 0.5) + cam(c, clarao(880, 940, 620, 0.9) + g(920, 960, 1.5, envolto()) + arimateia(450, 1215, 2, t, { ajoelha: 1, pose: "ora", cara: "reza", olhar: 0.5, inclina: 8 }));
  }, { tr: "funde" }),
  V15("46b", "Depois rolou uma pedra", (t, d) => {
    const u = lerp(1, 0.35, ease(t / d)), c = [lerp(740, 580, ease(t / d)), 790, 1.04], px = 560 + (-20 + 310 * u) * 1.45;
    return horto(c, t, "tarde", { tumulo: [560, 1165, 1.45, u, 0] }) + TARDINHA(0.4) + cam(c, arimateia(px + 330, 1215, 2.1, t, { dir: -1, anda: "anda", pose: "empurra", cara: "triste", olhar: 0.6, tomba: 8 }));
  }, { tr: "funde", som: [[0.2, "batida"]] }),
  V15("46b", "para a entrada do sepulcro.", (t, d) => {
    const u = lerp(0.35, 0, sai(t / 1)), c = [540, 790, lerp(1, 1.1, t / d)], px = 560 + (-20 + 310 * u) * 1.45;
    return horto(c, t, "tarde", { tumulo: [560, 1165, 1.45, u, 0] }) + TARDINHA(0.5) + cam(c, clarao(900, 960, 420, 0.4) + arimateia(px + 340, 1215, 2.1, t, { dir: -1, pose: [[0, "empurra"], [1.1, "noPeito"]], cara: "triste", olhar: 0.6, inclina: [[1.1, 0], [1.7, 10]] }));
  }, { som: [[0.7, "batida"]] }),
  V15("47", "Enquanto isso, Maria Madalena e Maria, mãe de José,", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.09, t / d)];
    return horto([300, 790, 1.2], t, "tarde") + TARDINHA(0.4) + cam(c, clarao(540, 900, 600, 0.7) + dama(0, 390, 1240, 2.4, t, { cara: "triste", lagrima: 1, pose: "noPeito", olhar: 0.6, cima: 0.1 }) + dama(1, 700, 1245, 2.35, t, { cara: "triste", pose: "abraca", olhar: 0.6, cima: 0.1 }));
  }, { musica: "sereno", tr: "funde", som: [[0.3, "vento"]] }),
  V15("47", "observavam onde o corpo de Jesus era colocado.", (t, d) => {
    const u = t / d, c = [540, 780, lerp(1.05, 0.98, u)];
    return horto(c, t, "madrugada", { tumulo: [720, 1160, 1.2, 0, 0], semCruz: 0 }) + multiplica("#6a6aa8", 0.35) + cam(c, clarao(695, 1010, 460 * ease(u), 0.35) + clarao(840, 380, 220, 0.9) + `<path d="M840 330 L850 370 L890 380 L850 390 L840 430 L830 390 L790 380 L830 370Z" fill="#fff6d2"/>` + dama(0, 150, 1250, 1.65, t, { cara: "triste", pose: "noPeito", olhar: 0.7 }) + dama(1, 345, 1260, 1.6, t, { cara: "triste", pose: "ora", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.6, "coro"]] }),
];
