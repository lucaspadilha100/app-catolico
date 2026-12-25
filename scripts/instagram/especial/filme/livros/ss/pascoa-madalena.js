// inclui: pascoa-pecas.js
const canto = (c, t, n = "ouro", o = {}) => horto(c, t, n, { tumulo: [-60, 1145, 1.2, 1, 0.35], semCruz: 1, ...o });
const regador = `<path d="M-44 -66 H44 L36 14 H-36Z" fill="#b5794a"/><path d="M-44 -66 Q0 -130 44 -66" stroke="#8a5a34" stroke-width="10" fill="none"/>`;

const planos = [
  Q(36, "Mc 16,9", "Tendo ressuscitado de manhã, no primeiro dia da semana,", (t, d) => {
    const u = ease(t / d), c = [lerp(480, 560, u), 790, 1.03], x = lerp(560, 680, u);
    return canto(c, t, "ouro", { sol: [900, lerp(820, 680, u)] }) + cam(c, vezes(11, (i) => { const q = -300 + i * 150; return g(q, 1320 + (i % 2) * 20, 1.6 * cl((x + 80 - q) / 180), flor(t, i, ["#ff8fa6", "#fff1a0", "#b9a2ff", "#fff"][i % 4])); }) + jesus(x, 1230, 2.3, t, { anda: "anda", cara: "riso", olhar: S(t * 2) * 0.5, luz: 0.8 })) + bando(200 + 500 * u, 380, t, 5, "#fff");
  }, { tr: "luz", musica: "sereno", som: [[0.3, "passaros"], [1.4, "coro"]] }),
  Q(36, "Mc 16,9", "Jesus apareceu primeiro a Maria Madalena,", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return canto(c, t) + cam(c, g(1230, 1160, 1.9, arvore(t, 2)) + clarao(870, 920, 400, 0.7) + jesus(870, 1200, 1.95, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7, luz: 0.5 }) + dama(0, 270, 1250, 2.2, t, { dir: -1, pose: "nosOlhos", cara: "triste", lagrima: 1, olhar: 0.2, cima: -0.5 }) + florido(t, 1330));
  }, { tr: "funde" }),
  Q(38, "Jo 20,11", "Maria, porém, ficou do lado de fora,", (t, d) => {
    const c = zum(t, d, 1.05, 1, 540, 800);
    return canto(c, t, "ouro", { tumulo: [660, 1150, 1.5, 1, 0.3] }) + multiplica("#9a8ac0", 0.22) + cam(c, dama(0, 250, 1240, 2.1, t, { pose: "abraca", cara: "triste", lagrima: 1, olhar: 0.6, cima: -0.3 }));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  Q(38, "Jo 20,11", "junto ao sepulcro, chorando.", (t, d) => canto([200, 700, 1.4], t) + multiplica("#9a8ac0", 0.25) + clarao(540, 760, 700, 0.5) + dama(0, 540, 1490, lerp(3.2, 3.4, ease(t / d)), t, { pose: "ora", cara: "triste", lagrima: 1, olhar: [[0, -0.3], [1.2, 0]], cima: -0.6, inclina: 5 }) + vezes(2, (i) => { const v = (t * 0.6 + i * 0.5) % 1; return `<path d="M${470 + i * 150} ${n1(860 + v * 200)} q-13 24 0 34 q13 -10 0 -34Z" fill="#bfe6fb" opacity="${(0.9 * (1 - v)).toFixed(2)}"/>`; })),
  Q(40, "Jo 20,14", "voltou-se para trás e viu Jesus de pé,", (t, d) => {
    const k = 0.7, c = chaves(t, [[0, 400, 800, 1.14], [d * 0.6, 560, 790, 1.02], [d, 560, 790, 1.04]]);
    return canto(c, t) + cam(c, clarao(860, 850, 500, 0.75) + oculto(860, 1215, 2.3, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + dama(0, 300, 1245, 2.3, t, { dir: t < k ? -1 : 1, pose: [[0, "ora"], [k, "peito"]], cara: [[0, "triste"], [k + 0.1, "surpresa"]], lagrima: 1, olhar: 0.7, cima: [[0, -0.5], [k, 0.2]] }) + florido(t, 1340));
  }, { tr: "luz", som: [[0.7, "vento"]] }),
  Q(40, "Jo 20,14", "mas não sabia que era Jesus.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return canto([760, 740, 1.3], t) + clarao(760, 640, 900, 0.7) + cam(c, `<g filter="url(#turva-p)">` + oculto(830, 1330, 2.7, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.6 }) + `</g><filter id="turva-p" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${n1(9 + 3 * S(t * 2))}"/></filter>` + dama(0, 310, 1400, 2.85, t, { pose: "nosOlhos", cara: "triste", lagrima: 1, olhar: 0.7, cima: 0.1 }));
  }),
  Q(42, "Jo 20,15", "Jesus lhe disse: “Mulher, por que choras?", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return canto([700, 760, 1.15], t) + cam(c, dama(0, 190, 1300, 2.35, t, { pose: "ora", cara: "triste", lagrima: 1, olhar: 0.7, cima: 0.1 }) + clarao(700, 820, 560, 0.75) + oculto(700, 1310, 2.6, t, { dir: -1, pose: [[0, "maos"], [0.7, "oferece"]], cara: "sereno", fala: [[0, 0], [0.7, 1]], olhar: 0.7, cima: -0.2 }));
  }),
  Q(42, "Jo 20,15", "A quem procuras?”", (t, d) => canto([800, 720, 1.5], t) + clarao(540, 740, 900, 0.8) + oculto(540, 1490, lerp(3.2, 3.4, ease(t / d)), t, { dir: -1, pose: "noPeito", cara: "feliz", fala: [[0, 1], [d - 0.4, 0]], olhar: [[0, 0.5], [0.8, 0.2]] }), {}),
  Q(44, "Jo 20,15", "Ela, pensando que era o jardineiro, disse-lhe:", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return canto(c, t) + cam(c, g(1010, 1250, 1.6, regador) + vezes(3, (i) => lirio(1130 + i * 80, 1260 + (i % 2) * 20, 1.2)) + oculto(790, 1225, 2.2, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + dama(0, 270, 1250, 2.25, t, { pose: [[0, "maos"], [1.3, "estende"]], cara: "triste", lagrima: 1, olhar: [[0, 0.7], [1.2, 0.8]], cima: 0.1 }) + florido(t, 1350));
  }, { tr: "funde" }),
  Q(45, "Jo 20,15", "“Senhor, se foste tu que o levaste,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return canto([240, 760, 1.15], t) + cam(c, oculto(920, 1300, 2.25, t, { dir: -1, pose: "peito", cara: "sereno", olhar: 0.7 }) + dama(0, 350, 1340, 2.6, t, { pose: [[0, "ora"], [0.9, "oferece"]], cara: "triste", lagrima: 1, fala: 1, olhar: 0.7 }));
  }),
  Q(45, "Jo 20,15", "dize-me onde o puseste, e eu o levarei.”", (t, d) => canto([200, 700, 1.45], t) + clarao(540, 780, 760, 0.55) + dama(0, 540, 1490, lerp(3.1, 3.3, ease(t / d)), t, { pose: [[0, "oferece"], [1.4, "noPeito"]], cara: "triste", lagrima: 1, fala: [[0, 1], [d - 0.4, 0]], olhar: [[0, 0.5], [1.4, 0]], cima: [[0, 0.3], [1.6, -0.5]] })),
  Q(47, "Jo 20,16", "Jesus lhe disse: “Maria!”", (t, d) => {
    const k = d * 0.55, u = sai((t - k) / 0.9);
    return canto([820, 700, 1.5], t) + clarao(540, 740, 700 + 700 * u, 0.7 + 0.3 * u) + raios(540, 740, 1500 * u, t, 30, 0.6 * u) + oculto(540, 1490, 3.35, t, { dir: -1, pose: [[0, "noPeito"], [k, "acolhe"]], cara: [[0, "sereno"], [k, "riso"]], fala: [[0, 0], [k, 1]], olhar: 0.25 }) + op(u, jesus(540, 1490, 3.35, t, { dir: -1, pose: [[0, "noPeito"], [k, "acolhe"]], cara: "riso", fala: 1, olhar: 0.25, luz: 0.9 })) + faiscas(540, 760, t, k, 26, 620);
  }, { tr: "luz", musica: "gloria", pausa: 0.7, som: [[1, "coro"]] }),
  Q(48, "Jo 20,16", "Ela, voltando-se, disse-lhe:", (t, d) => {
    const k = 0.45, u = ease((t - k) / 0.6);
    return canto([240, 720, 1.4], t) + clarao(960, 640, 1000, 0.5 + 0.5 * u) + dama(0, 540, 1470, 3.15, t, { dir: t < k ? -1 : 1, pose: [[0, "ora"], [k + 0.15, "cobre"], [1.4, "noPeito"]], cara: [[0, "triste"], [k, "surpresa"], [1.1, "riso"]], lagrima: 1, olhar: 0.5, cima: [[0, -0.6], [k, 0.4]] }) + faiscas(540, 760, t, k + 0.2, 20, 560);
  }, { som: [[0.4, "vento"]] }),
  Q(48, "Jo 20,16", "“Rabôni!” (que quer dizer Mestre).", (t, d) => {
    const v = sai(t / 0.6), c = zum(t, d, 1, 1.08);
    return canto(c, t, "ouro", { tumulo: [-160, 1140, 1, 1, 0.8] }) + clarao(700, 760, 1100, 0.8) + cam(c, florido(t, 1340) + jesus(760, 1225, 2.45, t, { dir: -1, pose: "acolhe", cara: "riso", olhar: 0.6, cima: -0.3 }) + dama(0, lerp(40, 330, v), 1265, 2.35, t, { ajoelha: [[0.4, 0], [0.9, 1]], anda: v < 0.9 ? "corre" : 0, pose: v < 0.9 ? undefined : "oferece", cara: "riso", lagrima: 1, fala: 1, olhar: 0.7, cima: 0.6 })) + bando(300 + t * 200, 380, t, 6, "#fff") + borboletas(t, 2, 120, 560);
  }, { tr: "luz", pausa: 0.5, som: [[0.1, "passos"], [0.6, "coro"]] }),
  Q(50, "Jo 20,17", "“Mas vai a meus irmãos e dize-lhes", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return canto([700, 760, 1.15], t) + cam(c, jesus(680, 1310, 2.65, t, { dir: -1, pose: [[0, "maos"], [0.6, "leva"]], cara: "riso", fala: 1, olhar: 0.6, cima: -0.2, luz: 0.8 }) + dama(0, 190, 1330, 2.2, t, { ajoelha: 1, pose: "ora", cara: "riso", lagrima: 1, olhar: 0.7, cima: 0.7 }));
  }, { tr: "funde" }),
  Q(50, "Jo 20,17", "que vou para meu Pai e vosso Pai,", (t, d) => {
    const c = zum(t, d, 1.05, 1);
    return cam(c, ceu("ouro"), 0.08) + cam(c, nuvem(-160, 460, 1.3) + nuvem(1050, 520, 1.3), 0.3) + doAlto(t, 540, 1, 1.5) + raios(540, 120, 1500, t, 30, 0.4) + cam(c, monte(1090, 40, 2.2, "#a9c97c"), 0.7) + cam(c, `<path d="M-900 1190 Q540 1120 2300 1190 V2400 H-900Z" fill="#84b862"/>` + florido(t, 1330) + jesus(540, 1230, 2.35, t, { pose: "apontaAlto", cara: "riso", fala: 1, cima: 0.8, luz: 0.8 }) + dama(0, 130, 1265, 1.95, t, { ajoelha: 1, pose: "ora", cara: "riso", olhar: 0.5, cima: 0.9 }));
  }, { som: [[0.2, "coro"]] }),
  Q(50, "Jo 20,17", "para meu Deus e vosso Deus.”", (t, d) => canto([800, 700, 1.5], t) + doAlto(t, 540, 1, 1.6) + jesus(540, 1490, lerp(3.15, 3.35, ease(t / d)), t, { dir: -1, pose: [[0, "noPeito"], [0.8, "acolhe"]], cara: "riso", fala: [[0, 1], [d - 0.4, 0]], olhar: 0.2, cima: [[0, 0.5], [0.9, 0]], luz: 0.8 })),
  Q(53, "Jo 20,18", "Maria Madalena foi anunciar aos discípulos", (t, d) => {
    const x = 300 + t * 130, c = [lerp(480, 620, t / d), 780, 1.04];
    return vila(c, t) + cam(c, P("menina", 1010, 1240, 2, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7, k: 4 }) + P("idosa", 1230, 1215, 1.8, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + dama(0, x, 1240, 2.4, t, { anda: "corre", cara: "riso", olhar: 0.7 })) + bando(200 + t * 240, 380, t, 5, "#fff");
  }, { tr: "desliza", som: [[0.1, "passos"], [0.7, "passos"]] }),
  Q(53, "Jo 20,18", "que tinha visto o Senhor", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return cenaculo(c, t, { escuro: 0.2 }) + cam(c, clarao(400, 850, 700, 0.85) + dama(0, 330, 1255, 2.4, t, { pose: [[0, "abre"], [1, "nosOlhos"]], cara: "riso", lagrima: 1, fala: 2, olhar: 0.7 }) + grupo(t, [[2, 1240, 1200, 1.9], [1, 1040, 1215, 2]], () => ({ dir: -1, pose: "peito", cara: "surpresa", olhar: 0.8 })) + apostolo(3, 690, 1215, 2, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.8 }) + apostolo(0, 880, 1250, 2.15, t, { dir: -1, pose: "maos", cara: [[0, "surpresa"], [1, "feliz"]], olhar: 0.8 }));
  }, { tr: "funde", som: [[0.1, "porta"]] }),
  Q(53, "Jo 20,18", "e que ele lhe tinha dito estas coisas.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return moldura(canto(c, t, "ouro", { tumulo: [-160, 1140, 1, 1, 0.6] }) + cam(c, florido(t, 1340) + jesus(720, 1225, 2.35, t, { dir: -1, pose: "leva", cara: "riso", fala: 1, olhar: 0.6 }) + dama(0, 300, 1255, 2.2, t, { pose: "noPeito", cara: "riso", olhar: 0.7, cima: 0.4 })), 0.75);
  }, { tr: "luz" }),
  Q(56, "Sl 117(118),24", "Este é o dia que o Senhor fez:", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1, 1.05), y = lerp(1000, 560, u);
    return cam(c, ceu("madrugada"), 0.06) + op(u, cam(c, ceu("ouro"), 0.06)) + clarao(780, y, 900, 1) + raios(780, y, 1700, t, 32, 0.55) + `<circle cx="780" cy="${n1(y)}" r="120" fill="#fff6d2"/>` + cam(c, monte(1050, 50, 1.8, "#c9a68c"), 0.4) + cam(c, `<path d="M-900 1140 Q540 1080 2300 1140 V2400 H-900Z" fill="#84b862"/>` + florido(t, 1320) + autor("davi", 330, 1240, 2.3, t, { pose: "ergue", cara: "riso", fala: 1, olhar: 0.6, cima: 0.7 }) + g(620, 1190, 1.8, harpa(1))) + bando(700 + 300 * u, 380, t, 6, "#fff");
  }, { tr: "luz", som: [[0.2, "passaros"], [1, "coro"]] }),
  Q(56, "Sl 117(118),24", "regozijemo-nos e alegremo-nos nele.", (t, d) => {
    const c = zum(t, d, 1.03, 1), sl = (i) => Math.abs(S(t * 6 + i * 1.1)) * 46;
    return colinas(c, t, "ouro") + clarao(540, 620, 1000, 0.8) + raios(540, 620, 1500, t, 28, 0.35) + cam(c, [["mulher2", -330, 1200, 1.8], ["homem2", -130, 1205, 1.9], ["idosa", 90, 1215, 1.85], ["rei", 540, 1225, 2.1], ["idoso", 960, 1215, 1.9], ["mulher", 1180, 1205, 1.85], ["pastor", 1390, 1200, 1.8]].map(([q, x, y, s], i) => q === "rei" ? autor("davi", x, y - sl(i), s, t, { pose: "alegria", cara: "riso", fala: 2 }) : P(q, x, y - sl(i), s, t, { k: i * 2, dir: x < 540 ? 1 : -1, pose: i % 2 ? "alegria" : "ergue", cara: "riso", olhar: 0.5 })).join("") + P("menino", 310, 1270 - sl(8), 2, t, { pose: "alegria", cara: "riso", k: 3 }) + P("menina", 760, 1270 - sl(9), 2, t, { dir: -1, pose: "alegria", cara: "riso", k: 7 }) + g(1030, 1330 - sl(3), 1.3, ovelha(t * 2)) + florido(t, 1370)) + bando(300 + t * 220, 380, t, 6, "#fff") + borboletas(t, 3, 130, 560);
  }, { som: [[0.2, "coro"]] }),
];
