// inclui: 14-pecas.js
const sono = (n, x, y, s, t, o = {}) => ap(n, x, y, s, t * 0.6, { ajoelha: 1, cara: "dorme", pose: "maos", inclina: 15, ...o });
const prostrado = (x, y, s, t, o = {}) => J(x, y, s, t, { ajoelha: 1, tomba: 60, pose: "chao", cara: "reza", cima: -0.4, ...o });
const deJoelhos = (x, y, s, t, o = {}) => J(x, y, s, t, { ajoelha: 1, pose: "ora", cara: "reza", ...o });
const onzeAndando = (t, x, y, s, f = () => ({})) => ["menor", "tadeu", "simao", "filipe", "bartolomeu", "tome", "mateus", "andre"].map((n, i) => ap(n, x - 760 + i * 95, y + (i % 3) * 22, s, t, { anda: "anda", cara: "serio", olhar: 0.5, ...f(n, i) })).join("");
const calcada = (y = 1165, cor = "#4d5c7e") => `<path d="M-900 ${y} Q540 ${y - 30} 2200 ${y} V${y + 140} Q540 ${y + 110} -900 ${y + 140}Z" fill="${cor}"/>`;
const fila = (t, x, y, n, passo, s = 0.5) => vezes(n, (i) => g(x + i * passo, y + S(i * 1.3) * 10 + S(t * 6 + i) * 3, s, chama(t + i * 0.3)));

const planos = [
  V(1, 27, "Então Jesus lhes disse:", (t, d) => {
    const x = 430 + t * 60, c = [540, 780, 1.04];
    return getsemani([lerp(480, 560, t / d), 780, 1.04], t, { semArvore: 1 }) + luar() + cam(c, halo(x + 130, 1225, 2.1) + ap("tiago", x - 400, 1200, 1.85, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + ap("andre", x - 560, 1190, 1.8, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + ap("pedro", x - 170, 1230, 1.95, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + J(x + 130, 1225, 2.1, t, { anda: "anda", cara: "serio", fala: [[0, 0], [0.6, 1]], olhar: [[0, 0.5], [0.6, -0.6]] }) + ap("joao", x + 400, 1220, 1.9, t, { dir: 1, anda: "anda", cara: "feliz", olhar: -0.6 }));
  }, { tr: "funde", som: [[0.2, "passos"], [0.9, "passos"]] }),
  V(1, 27, "“Esta noite todos vós ficareis abalados na fé", (t, d) => {
    const c = chaves(t, [[0, 440, 790, 1.08], [d, 580, 790, 1.08]]);
    return getsemani(c, t, { semArvore: 1 }) + luar() + cam(c, ["andre", "joao", "pedro", "tiago", "tome", "mateus"].map((n, i) => ap(n, -120 + i * 265, 1300 + (i % 2) * 24, 2.25, t, { cara: [[0, "feliz"], [0.15 + i * 0.18, "surpresa"]], pose: [[0, "maos"], [0.2 + i * 0.18, i % 2 ? "peito" : "queixo"]], olhar: i < 3 ? 0.6 : -0.6 })).join("")) + folhas(t, 10, "#6f8a90");
  }, { som: [[0.4, "vento"]] }),
  V(1, 27, "por minha causa,", (t, d) => jardimPerto(t, 640) + luar(0.28) + clarao(540, 780, 780, 0.6) + J(540, 1470, lerp(3.1, 3.25, ease(t / d)), t, { pose: [[0, "maos"], [0.3, "peito"]], fala: 1, cara: "triste", olhar: [[0, -0.6], [0.9, 0.6]] })),
  V(1, 27, "pois está escrito:", (t, d) => jardimPerto(t) + multiplica("#30386a", 0.55) + clarao(540, 760, 900, 0.95) + raios(540, 760, 1000, t, 24, 0.35) + g(540, 780, lerp(1.75, 1.9, t / d), rolo(t, 1, lerp(0.3, 1, sai(t / 0.6)), 6)), { tr: "luz" }),
  V(1, 27, "‘Ferirei o pastor,", (t, d) => {
    const u = ease((t - 0.6) / 0.5), c = zum(t, d, 1.02, 1.1);
    return cam(c, ceu("tempestade"), 0.08) + cam(c, clarao(540, 760, 620, 0.7), 0.3) + cam(c, monte(1000, 50, 1, "#3a4260"), 0.4) + cam(c, `<path d="M-900 1130 Q540 1080 2300 1130 V2400 H-900Z" fill="#2f3654"/>` + recorte(P("pastor", 520, 1190, 2.1, t, { pose: [[0, "lampada"], [0.6, "peito"]], tomba: 10 * u, inclina: 14 * u }), "#1f2644") + g(lerp(715, 800, u), lerp(1180, 1190, u), 2.1, `<path d="M0 0 V-190 q0 -44 34 -44 q32 0 30 34" stroke="#1f2644" stroke-width="13" fill="none" stroke-linecap="round"/>`, 82 * u) + [140, 300, 880, 1010].map((x, i) => g(x, 1215 + (i % 2) * 24, [x < 540 ? 1 : -1, 1], ovelha(t, i))).join("")) + multiplica("#7a80a8", 0.35) + rajada(t, 5);
  }, { tr: "funde", som: [[0.4, "trovao"], [0.9, "batida"]] }),
  V(1, 27, "e as ovelhas se dispersarão.’", (t, d) => {
    const c = zum(t, d, 1.1, 1), v = 40 + t * 170;
    return cam(c, ceu("tempestade"), 0.08) + cam(c, monte(1000, 50, 1, "#3a4260"), 0.4) + cam(c, `<path d="M-900 1080 Q540 1030 2300 1080 V2400 H-900Z" fill="#454d70"/>` + [[-1, 480, 1110, 0.8], [1, 600, 1120, 0.85], [-1, 400, 1190, 1.1], [1, 700, 1180, 1.1], [-1, 530, 1270, 1.4], [1, 560, 1270, 1.35], [1, 640, 1080, 0.7]].map(([l, x, y, s], i) => { const px = x + l * v * (0.8 + sem(i) * 0.5); return vezes(3, (j) => op(0.35, `<circle cx="${n1(px - l * (60 + j * 40))}" cy="${n1(y - 6 - j * 8)}" r="${14 + j * 6}" fill="#aab0cc"/>`)) + g(px, y - Math.abs(S(t * 13 + i)) * 34, [l * s, s], ovelha(t * 4, i)); }).join("")) + multiplica("#8f94b8", 0.3) + rajada(t, 6);
  }, { som: [[0.1, "passos"], [0.6, "vento"]] }),
  V(2, 28, "Mas, depois que eu ressuscitar,", (t, d) => {
    const u = sai(t / 1), c = zum(t, d, 1.08, 1);
    return cam(c, ceu("madrugada"), 0.08) + op(u, cam(c, ceu("ouro"), 0.08)) + cam(c, monte(1000, 50, 1, "#c9a68c"), 0.35) + cam(c, `<path d="M-900 1130 Q540 1090 2300 1130 V2400 H-900Z" fill="#84b862"/>` + sepulcro(540, 1150, 1.35, u, t, u) + vezes(9, (i) => g(-330 + i * 220, 1260 + (i % 2) * 60, 1.4 * pop(t, 0.3 + i * 0.1, 0.5), flor(t, i, ["#fff", "#ffd35c", "#ff9bb0", "#b9a2ff"][i % 4])))) + bando(160 + t * 220, 330, t, 5, "#fff");
  }, { tr: "luz", som: [[0.2, "coro"], [1.2, "passaros"]] }),
  V(2, 28, "irei esperar-vos na Galileia.”", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 820, 800, 1), 0.2) + cam(c, monte(860, 60, 1, "#d9b28a"), 0.35) + cam(c, `<rect x="-900" y="880" width="2900" height="300" fill="#4a9cc4"/>${vezes(18, (i) => `<path d="M${n1(((sem(i) * 2400 + t * 50) % 2400) - 700)} ${n1(905 + sem(i + 8) * 200)} q34 -9 68 0" stroke="#fff6d2" stroke-opacity=".7" stroke-width="6" fill="none" stroke-linecap="round"/>`)}` + g(160 + t * 14, 1000, 0.55, barco(t)) + g(960 - t * 10, 960, 0.38, barco(t + 1)), 0.6) + cam(c, `<path d="M-900 1130 Q540 1080 2300 1130 V2400 H-900Z" fill="#efd6a0"/>` + halo(540, 1215, 2.2, 0.9) + J(540, 1215, 2.2, t, { pose: [[0, "maos"], [0.6, "acena"]], cara: "riso", roupa: { tunica: "#ffffff", manto: "#fffbea", faixa: "#ffe28a" } })) + nome("Galileia", 540, 360, t, 0.3);
  }, { tr: "luz", som: [[0.3, "agua"]] }),
  V(3, 29, "Pedro lhe disse: “Ainda que todos", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return getsemani(c, t, { semArvore: 1 }) + luar() + cam(c, halo(760, 1220, 2.2) + ap("tiago", 60, 1195, 1.8, t, { pose: "maos", cara: "serio", olhar: 0.6 }) + ap("andre", -110, 1200, 1.8, t, { pose: "maos", cara: "serio", olhar: 0.6 }) + J(760, 1220, 2.2, t, { dir: -1, pose: "maos", cara: "serio", olhar: 0.7 }) + ap("joao", 1040, 1200, 1.8, t, { dir: -1, pose: "maos", cara: "serio", olhar: 0.6 }) + ap("pedro", lerp(250, 380, ease(t / 0.5)), 1235, 2.25, t, { anda: t < 0.5 ? "anda" : 0, pose: t < 0.5 ? undefined : "prega", fala: [[0, 0], [0.8, 1]], cara: "firme", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  V(3, 29, "fiquem abalados na fé por tua causa,", (t, d) => {
    const c = zum(t, d, 1.04, 1.1);
    return jardimPerto(t, 400) + luar() + cam(c, ["tome", "mateus", "filipe", "menor"].map((n, i) => ap(n, 90 + i * 300, 1290 + (i % 2) * 24, 2.2, t, { dir: i < 2 ? 1 : -1, cara: [[0, "surpresa"], [0.8, "triste"]], pose: ["peito", "queixo", "abraca", "maos"][i], olhar: [[0, 0.7], [0.9, -0.6]], cima: [[0, 0], [0.9, -0.4]] })).join(""));
  }),
  V(3, 29, "eu não ficarei.”", (t, d) => jardimPerto(t) + luar(0.25) + clarao(760, 760, 640, 0.5) + ap("pedro", 540, 1480, lerp(3.2, 3.4, ease(t / d)), t, { pose: [[0, "maos"], [0.3, "peito"]], fala: 1, cara: "firme", olhar: 0.6, cima: 0.2 }), { som: [[0.4, "batida"]] }),
  V(4, 30, "Jesus lhe respondeu: “Em verdade te digo:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return jardimPerto(t) + luar(0.25) + cam(c, halo(690, 1340, 2.7, 0.85) + ap("pedro", 270, 1340, 2.4, t, { pose: "peito", cara: [[0, "firme"], [1, "surpresa"]], olhar: 0.7, cima: 0.2 }) + J(730, 1340, 2.7, t, { dir: -1, pose: [[0, "maos"], [0.8, "estende"]], fala: [[0, 0], [1, 1]], cara: "feliz", olhar: 0.7 }));
  }),
  V(4, 30, "hoje, nesta mesma noite,", (t, d) => {
    const c = [540, lerp(800, 700, t / d), lerp(1.02, 1.1, t / d)];
    return jerusalem(c, t, "noite", { lua: [540, 420, 96], semTrilha: 1 }) + op(0.75, nuvem(-200 + t * 70, 470, 1.4, 0.55, "#4a5a94") + nuvem(620 + t * 60, 340, 1.2, 0.5, "#4a5a94"));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V(4, 30, "antes que o galo cante duas vezes,", (t, d) => {
    const c = zum(t, d, 1, 1.1, 540, 800);
    return cam(c, ceu("noite"), 0.08) + estrelas(t, 90, 1000) + lua(780, 430, 110, 0.6) + cam(c, `<rect x="-900" y="1010" width="2900" height="1400" fill="#4c4f7c"/><rect x="-900" y="986" width="2900" height="40" fill="#63659a"/>${vezes(18, (i) => `<rect x="${-860 + (i % 9) * 320 + (i > 8 ? 150 : 0)}" y="${i > 8 ? 1190 : 1070}" width="190" height="64" rx="10" fill="#000" opacity=".09"/>`)}` + g(500, 986, 2.9, galo(t, 0, 0)));
  }),
  V(4, 30, "tu me negarás três vezes.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return jardimPerto(t) + luar(0.3) + cam(c, halo(700, 1360, 2.7, 0.8) + J(740, 1360, 2.75, t, { dir: -1, pose: "estende", fala: [[0, 1], [d - 0.4, 0]], cara: "triste", olhar: 0.7 }) + ap("pedro", 280, 1360, 2.5, t, { pose: [[0, "peito"], [0.9, "cobre"]], cara: [[0, "surpresa"], [1.2, "triste"]], olhar: 0.7, cima: 0.2 }));
  }, { som: [[0.8, "sombra"]] }),
  V(5, 31, "Mas Pedro insistia ainda mais:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return getsemani(c, t, { semArvore: 1 }) + luar(0.28) + cam(c, halo(800, 1220, 2.2) + J(800, 1220, 2.2, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7 }) + ap("pedro", 380, 1240, 2.3, t, { pose: [[0, "nega"], [0.9, "prega"]], fala: 1, cara: "bravo", olhar: 0.7, tomba: 4 }) + ap("andre", 60, 1210, 1.85, t, { pose: "peito", cara: "serio", olhar: 0.7 }));
  }, {}),
  V(5, 31, "“Mesmo que eu tenha de morrer contigo,", (t, d) => jardimPerto(t) + luar(0.25) + clarao(860, 760, 700, 0.55) + J(1010, 1440, 2.7, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.7 }) + ap("pedro", 430, 1470, lerp(3, 3.15, ease(t / d)), t, { pose: [[0, "peito"], [1, "oferece"]], fala: 1, cara: "triste", lagrima: 0, olhar: 0.7, cima: 0.2 })),
  V(5, 31, "não te negarei.”", (t, d) => jardimPerto(t) + luar(0.25) + clarao(700, 740, 600, 0.5) + ap("pedro", 540, 1500, lerp(3.5, 3.7, ease(t / d)), t, { pose: "peito", fala: 1, cara: "firme", olhar: [[0, 0.7], [0.6, 0.3]], cima: 0.2 }), { som: [[0.3, "batida"]] }),
  V(5, 31, "E todos os outros diziam o mesmo.", (t, d) => {
    const c = zum(t, d, 1.08, 1), l = [["filipe", -260, 1180], ["menor", -110, 1170], ["mateus", 40, 1180], ["andre", 190, 1170], ["tadeu", 900, 1170], ["tome", 1050, 1180], ["simao", 1200, 1170], ["bartolomeu", 1350, 1180], ["joao", 330, 1240], ["tiago", 760, 1240]];
    return getsemani(c, t, { semArvore: 1 }) + luar(0.28) + cam(c, halo(540, 1210, 2) + l.slice(0, 8).map(([n, x, y], i) => ap(n, VISTA[0] ? x : 540 + (x - 540) * 0.75, y, 1.6, t, { dir: x < 540 ? 1 : -1, pose: [[0, "maos"], [0.2 + (i % 4) * 0.2, "peito"]], fala: [[0, 0], [0.3 + (i % 4) * 0.2, 1]], cara: "serio", olhar: 0.7 })).join("") + J(540, 1210, 2, t, { pose: "maos", cara: "triste", olhar: S(t * 2) * 0.5 }) + l.slice(8).map(([n, x, y], i) => ap(n, x + (i ? 60 : -60), y + 20, 1.85, t, { dir: x < 540 ? 1 : -1, pose: "peito", fala: 1, cara: "serio", olhar: 0.7 })).join(""));
  }, { tr: "funde" }),
  V(6, 32, "Chegaram depois a uma propriedade chamada Getsêmani,", (t, d) => {
    const u = t / d, c = [lerp(460, 560, u), 770, 1], x = lerp(420, 640, u);
    return getsemani(c, t, { lua: [860, 520, 66] }) + luar(0.25) + cam(c, halo(x, 1220, 1.7, 0.7) + onzeAndando(t, x - 200, 1185, 1.35) + ap("tiago", x - 330, 1225, 1.5, t, { anda: "anda", cara: "serio", olhar: 0.5 }) + ap("joao", x - 210, 1210, 1.5, t, { anda: "anda", cara: "serio", olhar: 0.5 }) + ap("pedro", x - 100, 1230, 1.5, t, { anda: "anda", cara: "serio", olhar: 0.5 }) + J(x + 50, 1220, 1.7, t, { anda: "anda", cara: "serio", olhar: 0.5 })) + nome("Getsêmani", 540, 340, t, 0.8);
  }, { tr: "funde", som: [[0.2, "passos"], [1.2, "passos"]] }),
  V(6, 32, "e Jesus disse aos seus discípulos:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return getsemani(c, t) + luar(0.28) + cam(c, halo(560, 1220, 2.2) + ap("mateus", 60, 1190, 1.7, t, { pose: "maos", cara: "serio", olhar: 0.7 }) + ap("andre", 260, 1210, 1.8, t, { pose: "maos", cara: "serio", olhar: 0.7 }) + ap("tome", 900, 1200, 1.75, t, { dir: -1, pose: "maos", cara: "serio", olhar: 0.7 }) + ap("filipe", 1090, 1190, 1.7, t, { dir: -1, pose: "maos", cara: "serio", olhar: 0.7 }) + J(570, 1230, 2.2, t, { pose: [[0, "maos"], [0.5, "acolhe"]], fala: [[0, 0], [0.7, 1]], cara: "serio", olhar: [[0, -0.6], [1, 0.6]] }));
  }),
  V(6, 32, "“Sentai-vos aqui, enquanto eu oro.”", (t, d) => {
    const c = zum(t, d, 1.05, 1.02), q = (i) => [[0.2 + i * 0.12, 0], [0.7 + i * 0.12, 1]];
    return getsemani(c, t) + luar(0.28) + cam(c, halo(800, 1215, 2.1) + ap("mateus", 40, 1215, 1.8, t, { ajoelha: q(0), pose: "maos", cara: "serio", olhar: 0.7 }) + ap("andre", 220, 1235, 1.85, t, { ajoelha: q(1), pose: "maos", cara: "serio", olhar: 0.7 }) + ap("tadeu", 390, 1215, 1.8, t, { ajoelha: q(2), pose: "maos", cara: "serio", olhar: 0.7 }) + ap("bartolomeu", -130, 1235, 1.8, t, { ajoelha: q(3), pose: "maos", cara: "serio", olhar: 0.7 }) + J(800, 1215, 2.1, t, { dir: -1, pose: [[0, "acolhe"], [1.1, "ora"]], fala: [[0, 1], [d - 0.4, 0]], cara: "serio", olhar: 0.7 }));
  }),
  V(7, 33, "Levou consigo Pedro, Tiago e João,", (t, d) => {
    const x = 560 + t * 90, c = [540, 780, 1.03];
    return getsemani([lerp(460, 620, t / d), 780, 1.03], t, { lua: [240, 420, 70] }) + luar(0.3) + cam(c, halo(x + 190, 1220, 2, 0.7) + ap("joao", x - 370, 1220, 1.85, t, { anda: "anda", cara: "serio", olhar: 0.6 }) + ap("tiago", x - 190, 1235, 1.85, t, { anda: "anda", cara: "serio", olhar: 0.6 }) + ap("pedro", x - 10, 1220, 1.85, t, { anda: "anda", cara: "serio", olhar: 0.6 }) + J(x + 200, 1220, 2, t, { anda: "anda", cara: "triste", olhar: 0.5, cima: -0.3 }));
  }, { tr: "funde", som: [[0.2, "passos"], [1, "passos"]] }),
  V(7, 33, "e começou a sentir pavor e grande angústia.", (t, d) => jardimPerto(t, 640) + luar(0.45) + op(0.8, nuvem(-420 + t * 80, 330, 1.7, 0.7, "#2a3560") + nuvem(640 + t * 70, 260, 1.5, 0.7, "#2a3560")) + halo(540, 1480, 3.1, 0.6) + J(540, 1480, lerp(3.2, 3.4, ease(t / d)), t, { pose: [[0, "maos"], [0.7, "peito"]], cara: "triste", olhar: [[0, 0.3], [1.2, -0.3]], cima: [[0, 0.5], [1.4, -0.5]], inclina: [[0, 0], [1.6, 7]], balanca: 0.6 }) + folhas(t, 14, "#6f8a90"), { som: [[0.3, "vento"], [1.5, "vento"]] }),
  V(8, 34, "Então lhes disse:", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return getsemani(c, t, { semArvore: 1 }) + luar(0.35) + cam(c, halo(770, 1230, 2.2, 0.7) + ap("tiago", 60, 1220, 1.95, t, { pose: "maos", cara: "triste", olhar: 0.7 }) + ap("joao", 250, 1235, 2, t, { pose: "peito", cara: "triste", olhar: 0.7 }) + ap("pedro", 455, 1220, 2, t, { pose: "maos", cara: "triste", olhar: 0.7 }) + J(790, 1230, 2.25, t, { dir: -1, pose: "peito", fala: [[0, 0], [0.4, 1]], cara: "triste", olhar: 0.7 }));
  }),
  V(8, 34, "“A minha alma está numa tristeza de morte.", (t, d) => jardimPerto(t, 640) + luar(0.4) + clarao(540, 760, 760, 0.55) + J(540, 1500, lerp(3.55, 3.75, ease(t / d)), t, { pose: "peito", fala: [[0, 1], [d - 0.4, 0]], cara: "triste", lagrima: 1, olhar: [[0, 0.4], [1.5, 0]], cima: [[0, 0.1], [1.6, -0.5]] }) + folhas(t, 10, "#6f8a90")),
  V(8, 34, "Ficai aqui e vigiai.”", (t, d) => {
    const c = zum(t, d, 1.04, 1.1);
    return getsemani(c, t, { semArvore: 1 }) + luar(0.35) + cam(c, halo(360, 1240, 2.3, 0.7) + J(330, 1240, 2.3, t, { pose: [[0, "peito"], [0.3, "estende"]], fala: 1, cara: "serio", olhar: 0.7 }) + ap("pedro", 660, 1235, 2.05, t, { dir: -1, pose: "peito", cara: "serio", olhar: 0.7 }) + ap("tiago", 860, 1220, 1.95, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7 }) + ap("joao", 1040, 1235, 1.95, t, { dir: -1, pose: "ora", cara: "triste", olhar: 0.7 }) + g(540, 1240, 1.2, lamparina(t)));
  }),
  V(9, 35, "Jesus avançou um pouco,", (t, d) => {
    const u = t / d, x = lerp(500, 780, u), c = [lerp(520, 620, u), 780, 1.03];
    return getsemani(c, t, { lua: [780, 340, 74] }) + luar(0.35) + cam(c, g(1090, 1200, 1.1, rocha()) + halo(x, 1210, 1.9, 0.65) + J(x, 1210, lerp(1.95, 1.8, u), t, { anda: "anda", cara: "triste", olhar: 0.4, cima: -0.4 }) + sentadosLonge(t, 130));
  }, { tr: "funde", som: [[0.2, "passos"], [0.9, "passos"]] }),
  V(9, 35, "prostrou-se por terra", (t, d) => {
    const u = ease((t - 0.1) / 1), c = zum(t, d, 1.02, 1.14, 560, 900);
    return getsemani(c, t, { semArvore: 1, lua: [780, 340, 74] }) + luar(0.35) + cam(c, doCeu(600, 1200, t, 0.45 * u) + g(960, 1200, 1.05, rocha()) + clarao(560, 1080, 420, 0.6) + J(lerp(430, 400, u), 1220, 2.1, t, { ajoelha: [[0, 0], [0.6, 1]], tomba: 60 * ease((t - 0.45) / 0.8), pose: [[0, "maos"], [0.5, "chao"]], cara: [[0, "triste"], [0.9, "reza"]], cima: -0.4 }));
  }, { som: [[0.8, "vento"]] }),
  V(9, 35, "e orava.", (t, d) => {
    const c = zum(t, d, 1.12, 1.02, 540, 860);
    return getsemani(c, t, { lua: [240, 360, 70] }) + luar(0.32) + cam(c, doCeu(560, 1220, t, 0.8) + clarao(560, 1040, 440, 0.6) + g(800, 1215, 1.25, rocha()) + deJoelhos(510, 1220, 2.3, t, { cara: "triste", fala: 1, olhar: 0.4, cima: 0.7 }));
  }, { tr: "funde" }),
  V(9, 35, "Pedia que, se fosse possível, aquela hora passasse longe dele.", (t, d) => {
    const u = t / d;
    return cam([540, 740, 1], ceu("noite"), 1) + estrelas(t, 110, 1300) + lua(540, 560, 130, 0.65) + op(0.95, nuvem(lerp(-520, 760, u), 600, 2.1, 0.92, "#2f3b6c") + nuvem(lerp(-900, 420, u), 480, 1.7, 0.9, "#3a477c")) + cam([540, 740, 1], [-360, 60, 1010, 1440].map((x, i) => g(x, 1270, 2.3, oliveira(t, i, 1))).join("") + `<path d="M-900 1240 Q540 1180 2300 1240 V2400 H-900Z" fill="#26335a"/>` + halo(540, 1260, 1.2, 0.6) + deJoelhos(540, 1230, 1.2, t, { cima: 0.6, cara: "reza" }));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  V(10, 36, "E dizia: “Abbá, Pai,", (t, d) => jardimPerto(t, 640) + luar(0.3) + feixe(540, -200, 540, 1400, 130, 620, 0.75 * ease(t / 0.9)) + clarao(540, 260, 900, 0.85 * ease(t / 0.9)) + clarao(540, 800, 700, 0.5) + J(540, 1470, 3.2, t, { pose: "ora", fala: [[0, 0], [0.7, 1]], cara: "triste", olhar: 0, cima: [[0, 0], [0.6, 1]] }), { tr: "luz", som: [[0.3, "coro"]] }),
  V(10, 36, "tudo te é possível.", (t, d) => {
    const u = ease(t / d), c = [540, lerp(760, 700, u), lerp(1.06, 1, u)];
    return getsemani(c, t, { semLua: 1 }) + luar(0.2) + clarao(540, 80, 1300 * (0.6 + 0.4 * u), 1) + raios(540, 80, 1700, t, 34, 0.5) + feixe(540, -200, 540, 1240, 120, 420, 0.6) + cam(c, clarao(540, 1090, 380, 0.7) + deJoelhos(540, 1225, 1.7, t, { pose: "acolhe", fala: 1, cara: "feliz", cima: 1 })) + vezes(16, (i) => estrelinha(-300 + sem(i) * 1680, 260 + sem(i + 9) * 460, (0.5 + sem(i + 3) * 0.7) * Math.abs(S(t * 1.5 + i)), i * 20)).toString();
  }, { som: [[0.1, "coro"]] }),
  V(10, 36, "Afasta de mim este cálice;", (t, d) => {
    const c = zum(t, d, 1, 1.08, 540, 800), y = 520 + S(t * 1.8) * 12;
    return getsemani(c, t, { semLua: 1, semArvore: 1 }) + luar(0.38) + feixe(700, -200, 700, 900, 90, 260, 0.55) + cam(c, clarao(720, y - 40, 420, 1) + raios(720, y - 40, 560, t, 26, 0.5) + op(0.92, g(720, y + 40, 1.9, calice())) + clarao(720, y - 120, 150, 0.6) + clarao(380, 1000, 420, 0.5) + deJoelhos(360, 1240, 2.35, t, { pose: "ora", fala: [[0, 1], [d - 0.4, 0]], cara: "triste", olhar: 0.7, cima: 0.9 }));
  }, { tr: "luz", som: [[0.3, "vento"]] }),
  V(10, 36, "mas não se faça o que eu quero,", (t, d) => jardimPerto(t, 640) + luar(0.3) + feixe(540, -200, 540, 1400, 130, 620, 0.5) + clarao(540, 780, 700, 0.5) + J(540, 1450, lerp(3.05, 3.15, t / d), t, { pose: [[0, "ora"], [0.7, "peito"]], fala: 1, cara: "triste", lagrima: 1, olhar: 0, cima: [[0, 0.7], [0.9, -0.5]], inclina: [[0, 0], [1, 5]] }), { tr: "funde" }),
  V(10, 36, "e sim o que tu queres.”", (t, d) => {
    const u = ease(t / (d * 0.8)), c = zum(t, d, 1.12, 1, 540, 820);
    return getsemani(c, t, { semLua: 1 }) + luar(0.2) + clarao(540, 60, 1300, 1) + raios(540, 60, 1700 * u, t, 32, 0.45) + feixe(540, -200, 540, 1240, 140, 480, 0.8 * u) + cam(c, clarao(540, 960, 620 * u, 0.7) + deJoelhos(540, 1235, 2.2, t, { pose: [[0, "peito"], [0.4, "abre"]], fala: [[0, 1], [d - 0.4, 0]], cara: "feliz", cima: 1 }));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  V(11, 37, "Depois voltou e os encontrou dormindo.", (t, d) => {
    const u = ease(t / (d * 0.55)), c = zum(t, d, 1, 1.08);
    return getsemani(c, t, { lua: [240, 400, 70] }) + luar(0.34) + cam(c, sono("joao", 330, 1230, 1.95, t, { inclina: 18 }) + sono("tiago", 130, 1215, 1.9, t, { inclina: 14 }) + sono("pedro", 520, 1240, 2, t, { inclina: -16 }) + g(640, 1300, 1.3, lamparina(t, 0.5)) + halo(lerp(1200, 840, u), 1215, 2, 0.7) + J(lerp(1200, 850, u), 1215, 2.1, t, { dir: -1, anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "peito", cara: "triste", olhar: 0.7, cima: -0.4 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.8, "passos"]] }),
  V(11, 37, "Disse então a Pedro:", (t, d) => {
    const c = zum(t, d, 1.06, 1.14);
    return jardimPerto(t, 400) + luar(0.32) + cam(c, halo(720, 1300, 2.4, 0.7) + sono("pedro", 300, 1330, 2.5, t, { inclina: -14, dir: 1 }) + J(740, 1300, 2.5, t, { dir: -1, pose: [[0, "maos"], [0.4, "estende"]], fala: [[0, 0], [0.7, 1]], cara: "triste", olhar: 0.7, cima: -0.3, tomba: 6 }));
  }),
  V(12, 37, "“Simão, estás dormindo?", (t, d) => jardimPerto(t, 400) + luar(0.3) + clarao(560, 860, 560, 0.45) + ap("pedro", 500, 1440, 3.1, t, { ajoelha: 0.6, pose: [[0, "maos"], [0.9, "coca"]], cara: [[0, "dorme"], [0.7, "surpresa"], [1.5, "triste"]], inclina: [[0, -16], [0.6, -14], [0.9, 0]], olhar: [[0, 0], [1, 0.7]], cima: [[0, 0], [1, 0.4]] }), {}),
  V(12, 37, "Não pudeste vigiar uma hora?", (t, d) => jardimPerto(t, 640) + luar(0.3) + clarao(540, 780, 760, 0.55) + J(540, 1490, lerp(3.3, 3.45, ease(t / d)), t, { dir: -1, pose: [[0, "maos"], [0.8, "peito"]], fala: 1, cara: "triste", olhar: 0.6, cima: -0.3 })),
  V(13, 38, "Vigiai e orai,", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), a = pop(t, 0.3, 0.5);
    return getsemani(c, t, { semArvore: 1 }) + luar(0.32) + cam(c, clarao(540, 1100, 520 * a, 0.8) + ap("tiago", 130, 1240, 2, t, { ajoelha: 1, pose: "ora", cara: [[0, "dorme"], [0.4, "serio"]], olhar: 0.7, cima: 0.3 }) + ap("pedro", 330, 1260, 2.05, t, { ajoelha: 1, pose: "ora", cara: [[0, "surpresa"], [0.6, "serio"]], olhar: 0.7, cima: 0.3 }) + ap("joao", 950, 1240, 2, t, { dir: -1, ajoelha: 1, pose: "ora", cara: [[0, "dorme"], [0.5, "serio"]], olhar: 0.7, cima: 0.3 }) + J(650, 1220, 2.2, t, { dir: -1, pose: [[0, "maos"], [0.3, "ora"]], fala: 1, cara: "serio", olhar: 0.5 }) + g(520, 1310, 1.6, lamparina(t, a)));
  }, { tr: "funde" }),
  V(13, 38, "para não entrardes em tentação.", (t, d) => {
    const c = [540, 790, lerp(1.08, 1, t / d)], r = 470 + 22 * S(t * 2);
    return getsemani(c, t, { semLua: 1 }) + multiplica("#12183a", 0.82) + cam(c, clarao(540, 1020, r, 0.95) + ap("tiago", 330, 1230, 1.9, t, { ajoelha: 1, pose: "ora", cara: "reza", olhar: 0.5 }) + ap("joao", 750, 1230, 1.9, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "reza", olhar: 0.5 }) + ap("pedro", 540, 1215, 2, t, { ajoelha: 1, pose: "ora", cara: [[0, "serio"], [1.1, "reza"]], olhar: [[0, -0.6], [0.8, 0.6]] }) + g(530, 1310, 1.7, lamparina(t))) + vezes(6, (i) => { const l = i % 2 ? 1 : -1, x = 540 + l * (560 + 60 * S(t * 1.2 + i)); return `<ellipse cx="${n1(x + l * i * 30)}" cy="${560 + i * 130}" rx="260" ry="150" fill="#070b1e" opacity=".5"/>`; });
  }, { som: [[0.4, "vento"]] }),
  V(13, 38, "O espírito está pronto,", (t, d) => jardimPerto(t, 640) + luar(0.25) + clarao(400, 760, 760, 0.6) + ap("pedro", 430, 1450, 2.95, t, { pose: "lampada", cara: [[0, "serio"], [0.5, "feliz"]], olhar: [[0, 0.2], [0.6, 0.6]], cima: 0.4, mao: g(0, -14, 0.75, lamparina(t, lerp(0.9, 1.25, ease(t / d)))) }), { tr: "luz" }),
  V(13, 38, "mas a carne é fraca.”", (t, d) => {
    const u = ease((t - 0.3) / 0.9);
    return jardimPerto(t, 640) + luar(0.25 + 0.2 * u) + clarao(400, 860, 520 * (1 - 0.5 * u), 0.5) + ap("pedro", 430, 1450, 2.95, t * 0.7, { pose: "lampada", ajoelha: 0.7 * u, cara: [[0, "feliz"], [0.35, "triste"], [0.75, "dorme"]], inclina: 16 * u, cima: -0.5 * u, tomba: 4 * u, mao: g(0, -14, 0.75, lamparina(t, 1.25 - u)) });
  }, { som: [[0.5, "sombra"]] }),
  V(14, 39, "Foi outra vez orar,", (t, d) => {
    const x = lerp(420, 700, t / d), c = [540, 780, 1.03];
    return getsemani([lerp(520, 640, t / d), 780, 1.03], t, { lua: [800, 400, 74] }) + luar(0.36) + cam(c, halo(x, 1210, 1.9, 0.65) + J(x, 1215, 1.95, t, { anda: "anda", pose: "ora", cara: "triste", olhar: 0.4, cima: -0.3 }) + g(1130, 1200, 1.1, rocha())) + folhas(t, 9, "#6f8a90");
  }, { tr: "funde", som: [[0.2, "passos"], [0.8, "passos"]] }),
  V(14, 39, "dizendo as mesmas palavras.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 560, 900);
    return getsemani(c, t, { semLua: 1, semArvore: 1 }) + luar(0.34) + cam(c, doCeu(600, 1220, t, 0.9) + clarao(560, 1080, 440, 0.6) + g(930, 1215, 1.15, rocha()) + prostrado(400, 1200, 2.15, t, { fala: 1, tomba: 50 }) + clarao(700, 1100, 300, 0.35));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  V(15, 40, "Ao voltar, encontrou-os outra vez dormindo,", (t, d) => {
    const c = chaves(t, [[0, 760, 800, 1.12], [d * 0.6, 560, 820, 1.06], [d, 560, 830, 1.1]]);
    return getsemani(c, t, { semArvore: 1 }) + luar(0.36) + cam(c, g(60, 1200, 2.7, oliveira(t, 2, 1)) + sono("tiago", 180, 1240, 1.95, t, { inclina: 16 }) + sono("pedro", 390, 1255, 2.05, t, { inclina: 14 }) + sono("joao", 590, 1240, 1.95, t, { inclina: -16 }) + halo(930, 1215, 2.1, 0.7) + J(930, 1215, 2.15, t, { dir: -1, anda: t < d * 0.35 ? "anda" : 0, pose: t < d * 0.35 ? undefined : "maos", cara: "triste", olhar: 0.7, cima: -0.3 }));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  V(15, 40, "porque estavam com os olhos pesados de sono.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return jardimPerto(t, 400) + luar(0.34) + cam(c, clarao(540, 900, 560, 0.5) + ap("tiago", 160, 1400, 2.5, t * 0.6, { ajoelha: 0.6, pose: "maos", cara: [[0, "triste"], [0.7, "dorme"]], inclina: 12 }) + ap("joao", 900, 1400, 2.5, t * 0.6, { dir: -1, ajoelha: 0.6, pose: "maos", cara: "dorme", inclina: 14 }) + ap("pedro", 530, 1430, 2.8, t, { ajoelha: 0.6, pose: [[0, "maos"], [0.4, "coca"], [1.3, "maos"]], cara: [[0, "dorme"], [0.5, "triste"], [1.4, "dorme"]], inclina: [[0, 12], [0.5, 0], [1.6, 12]] }));
  }),
  V(15, 40, "E não sabiam o que lhe responder.", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return getsemani(c, t, { semArvore: 1 }) + luar(0.34) + cam(c, halo(820, 1220, 2.2, 0.7) + J(820, 1225, 2.2, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7 }) + ap("tiago", 70, 1240, 1.95, t, { ajoelha: 1, pose: "maos", cara: "triste", olhar: [[0, 0.6], [0.8, -0.4]], cima: -0.7 }) + ap("joao", 270, 1250, 2, t, { ajoelha: 1, pose: "peito", cara: "triste", olhar: [[0, 0.6], [1.1, -0.2]], cima: -0.7 }) + ap("pedro", 480, 1240, 2.05, t, { ajoelha: 1, pose: "queixo", cara: "triste", olhar: [[0, 0.7], [0.9, 0]], cima: [[0, 0.3], [0.9, -0.8]] }));
  }),
  V(16, 41, "Voltou pela terceira vez e lhes disse:", (t, d) => {
    const u = ease(t / (d * 0.6)), c = zum(t, d, 1, 1.07);
    return getsemani(c, t, { lua: [800, 340, 66] }) + luar(0.34) + cam(c, sono("tiago", 700, 1235, 1.9, t, { inclina: -14, dir: 1 }) + sono("joao", 880, 1245, 1.9, t, { inclina: 15 }) + sono("pedro", 1060, 1235, 1.95, t, { inclina: -12 }) + halo(lerp(-60, 330, u), 1220, 2.2, 0.75) + J(lerp(-60, 330, u), 1220, 2.2, t, { anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "peito", fala: [[0, 0], [d * 0.7, 1]], cara: "serio", olhar: 0.7, cima: -0.2 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.8, "passos"]] }),
  V(16, 41, "“Podeis dormir agora e descansar.", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 540, 860);
    return getsemani(c, t, { semArvore: 1 }) + luar(0.32) + cam(c, clarao(540, 940, 520, 0.6) + J(540, 1200, 2.2, t, { pose: "acolhe", fala: 1, cara: "feliz", olhar: [[0, -0.5], [1, 0.5]], cima: -0.4 }) + sono("pedro", 190, 1270, 2, t, { inclina: 14 }) + sono("joao", 890, 1270, 2, t, { inclina: -14 }) + sono("tiago", 1080, 1255, 1.9, t, { inclina: 12 })) + folhas(t, 8, "#6f8a90");
  }),
  V(16, 41, "Basta.", (t, d) => jardimPerto(t, 640) + luar(0.28) + clarao(540, 780, 820, 0.65) + J(540, 1490, lerp(3.35, 3.55, ease(t / d)), t, { pose: "maos", fala: 1, cara: "serio", olhar: [[0, 0], [0.8, 0.8]], cima: [[0, 0], [0.8, 0.3]] }), { som: [[0.8, "batida"]] }),
  V(16, 41, "Chegou a hora: o Filho do Homem vai ser entregue", (t, d) => {
    const c = zum(t, d, 1, 1.08), u = t / d;
    return jerusalem(c, t, "noite", { lua: [800, 330, 66], semTrilha: 1 }) + luar(0.2) + cam(c, vezes(11, (i) => { const v = cl(u * 0.7 + 0.35 - i * 0.055); return v <= 0.02 ? "" : g(lerp(560, 330, v) + 70 * S(v * 6), lerp(900, 1130, v), lerp(0.18, 0.5, v), chama(t + i)); }) + halo(800, 1330, 2.4, 0.6) + J(800, 1330, 2.4, t, { dir: -1, pose: "peito", cara: "serio", olhar: 0.7 }));
  }, { tr: "funde", musica: "tenso", som: [[0.4, "passos"], [1.2, "passos"]] }),
  V(16, 41, "nas mãos dos pecadores.", (t, d) => {
    const x = t * 60, c = zum(t, d, 1.03, 1.08);
    return getsemani(c, t, { lua: [540, 330, 66], semArvore: 1 }) + cam(c, tropa(t, [[-330 + x, ""], [-90 + x, "t"], [170 + x, ""], [420 + x, "t"], [680 + x, ""], [920 + x, "t"], [1190 + x, ""]], 1225, 1.95, () => ({ anda: "anda", olhar: 0.6 }))) + multiplica("#5a5aa0", 0.45);
  }, { som: [[0.1, "passos"], [0.8, "passos"]] }),
  V(17, 42, "Levantai-vos, vamos!", (t, d) => {
    const c = zum(t, d, 1.04, 1.1), q = (i) => [[0, 1], [0.25 + i * 0.15, 1], [0.7 + i * 0.15, 0]];
    return getsemani(c, t, { semArvore: 1 }) + luar(0.3) + cam(c, halo(560, 1225, 2.3, 0.7) + J(560, 1225, 2.3, t, { pose: [[0, "maos"], [0.2, "acolhe"]], fala: 1, cara: "serio", olhar: [[0, -0.6], [0.8, 0.6]] }) + ap("pedro", 210, 1250, 2.05, t, { ajoelha: q(0), pose: "maos", cara: [[0, "dorme"], [0.3, "surpresa"]], olhar: 0.7 }) + ap("tiago", 20, 1230, 1.9, t, { ajoelha: q(2), pose: "maos", cara: [[0, "dorme"], [0.6, "surpresa"]], olhar: 0.7 }) + ap("joao", 910, 1245, 2.05, t, { dir: -1, ajoelha: q(1), pose: "maos", cara: [[0, "dorme"], [0.45, "surpresa"]], olhar: 0.7 }));
  }, { tr: "funde", som: [[0.4, "passos"]] }),
  V(17, 42, "Já vem chegando aquele que vai me entregar.”", (t, d) => {
    const c = [540, lerp(760, 800, t / d), lerp(1, 1.14, t / d)], k = lerp(0.8, 0.9, t / d);
    return getsemani(c, t, { lua: [240, 340, 60] }) + luar(0.3) + cam(c, tropa(t, vezes2(7, (i) => [150 + i * 130 + t * 14, i % 2 ? "" : "t"]), 1090, k, () => ({ anda: "anda", olhar: 0.3 })));
  }, { som: [[0.1, "passos"], [0.7, "passos"]] }),
];
POSES.coca = (t) => ({ d: [36 + S(t * 8) * 7, -232], e: [-60, -84], frente: 1 });
const sentadosLonge = (t, x) => ["tiago", "pedro", "joao"].map((n, i) => ap(n, x - 130 + i * 130, 1185 + (i % 2) * 14, 1.25, t, { ajoelha: 1, pose: "maos", cara: "triste", olhar: 0.7 })).join("");
