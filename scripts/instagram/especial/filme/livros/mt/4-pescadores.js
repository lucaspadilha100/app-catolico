// inclui: 4-pecas.js
const J4 = { roupa: JOVEM };
const agulha = `<path d="M-26 -14 L34 16" stroke="#7d4f2a" stroke-width="10" stroke-linecap="round"/>`;
const planos = [
  M4(1, 18, "Caminhando à beira do mar da Galileia,", (t, d) => {
    const x = 620 - t * 90, c = [x - 60, 800, 1.02];
    return praia(c, t, "ouro") + cam(c, clarao(x, 860, 540, 0.75) + vezes(9, (i) => `<ellipse cx="${n1(x + 90 + i * 74)}" cy="${1240 + (i % 2) * 22}" rx="19" ry="9" fill="#c9a768" opacity=".7"/>`) + P("jesus", x, 1240, 2.4, t, { dir: -1, anda: "anda", cara: "feliz", olhar: [[0, 0.5], [1.2, -0.4], [2, 0.6]] }) + [[-330, 1170], [-250, 1230], [-420, 1250]].map(([q, y], i) => { const v = Math.max(0, t - 0.7 - i * 0.12); return v > 0 ? gaivota4(x + q - v * 170, y - v * 330 - 40, 1.1, t * 1.6 + i) : g(x + q, y, 0.9, `<path d="M-40 -20 Q0 -62 44 -30 Q20 0 -14 0Z" fill="#fff" stroke="#9fb4c4" stroke-width="4"/><circle cx="-36" cy="-36" r="17" fill="#fff" stroke="#9fb4c4" stroke-width="4"/><path d="M-52 -36 l-16 5 l16 6Z" fill="#e59a2e"/><circle cx="-41" cy="-39" r="4" fill="${TINTA}"/><path d="M-4 0 v16 M10 0 v16" stroke="#e59a2e" stroke-width="5"/>`); }).join(""));
  }, { tr: "luz", som: [[0.1, "agua"], [0.9, "passaros"]] }),
  M4(1, 18, "Jesus viu dois irmãos,", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1], [d, 560, 790, 1.08]]);
    return mar(c, t, { barco: 0.95, x: 740, gente: P("pedro", -115, -6, 1.2, t, { pose: "puxa4", cara: "feliz", olhar: 0.4 }) + P("andre", 115, -6, 1.2, t, { dir: -1, pose: "puxa4", cara: "riso", olhar: 0.4, k: 3 }) }) + cam(c, `<path d="M-900 1180 Q100 1130 520 1230 Q640 1290 700 2400 H-900Z" fill="#efd6a0"/>` + clarao(240, 900, 460, 0.8) + P("jesus", 270, 1300, 2.5, t, { pose: [[0, "maos"], [0.7, "peito"]], cara: "feliz", olhar: 0.9, cima: -0.1 }));
  }, { tr: "desliza", som: [[0.2, "agua"]] }),
  M4(1, 18, "Simão, chamado Pedro,", (t, d) => {
    const c = vem(t, d, 1.02, 1.12, 540, 760);
    return mar(c, t, { barco: 2.3, x: 620, semVela: 1, gente: P("pedro", -50, 20, 1.2, t, { pose: "puxa4", tomba: S(t * 6) * 4, cara: [[0, "sereno"], [0.9, "riso"]], olhar: 0.3, cima: [[0, -0.5], [0.9, 0]], mao: `<path d="M-90 10 Q0 -16 170 60" stroke="#8a6436" stroke-width="12" fill="none"/>` }) }) + letreiro("Pedro", 540, 265, 105, t, 0.5, OURO);
  }, { som: [[0.5, "estouro"]] }),
  M4(1, 18, "e seu irmão André,", (t, d) => {
    const c = vem(t, d, 1.02, 1.12, 540, 760), v = (t * 0.8) % 1;
    return mar(c, t, { barco: 2.3, x: 440, semVela: 1, gente: g(150, 0, 0.6, cesto(vezes(4, (i) => g(-54 + i * 36, -44 - (i % 2) * 14, 0.8, peixe(1, ["#8fc0a4", "#7fa8c9"][i % 2]), -50 + i * 30)))) + P("andre", 20, 20, 1.18, t, { dir: 1, pose: [[0, "maos"], [0.8, "peito"]], cara: "riso", olhar: [[0, 0.4], [0.8, -0.2]] }) }) + letreiro("André", 540, 265, 105, t, 0.4, OURO) + pulaPeixe(720, 1120, 260, 190, t, 0.3, 0.9, 1.4, "#f0a95a");
  }, { tr: "desliza", som: [[0.4, "estouro"], [0.9, "agua"]] }),
  M4(2, 18, "que lançavam a rede ao mar,", (t, d) => {
    const u = ease(t / (d * 0.9)), y = lerp(150, 760, u);
    return fundoDoMar(t) + vezes(9, (i) => { const w = ((t * 0.13 + i / 9) % 1), x = i % 2 ? -260 + 1600 * w : 1340 - 1600 * w; return g(x, 700 + (i % 5) * 110 + S(t * 3 + i) * 16, [i % 2 ? 1.2 : -1.2, 1.2], peixe(1, ["#f0a95a", "#7fa8c9", "#8fc0a4", "#d98a9a"][i % 4])); }) + `<path d="M540 ${n1(y - 130)} Q560 ${n1(y - 420)} 540 -100" stroke="#e9d9b0" stroke-width="9" fill="none"/>` + g(540, y, 1 + 0.55 * u, tarrafa(250, 0.45, 150)) + g(780, 150, 1.6, `<path d="M-310 -70 Q-270 60 -190 70 H190 Q270 60 320 -84Z" fill="#7d4f2a"/>`) + vezes(16, (i) => { const v = (t * 0.6 + i / 16) % 1; return `<circle cx="${n1(330 + sem(i) * 420 + S(v * 8 + i) * 16)}" cy="${n1(y - 40 - v * 620)}" r="${n1(5 + sem(i + 3) * 10)}" fill="none" stroke="#dff3ff" stroke-width="4" opacity="${(1 - v).toFixed(2)}"/>`; });
  }, { tr: "funde", som: [[0.1, "agua"], [0.8, "agua"]] }),
  M4(2, 18, "pois eram pescadores.", (t, d) => {
    const c = vem(t, d, 1.02, 1.08, 540, 800), v = ease((t - 0.7) / 0.5), foge = Math.max(0, t - 1.25) * 380;
    return praia(c, t) + cam(c, g(1010, 1120, 1.05, barco(t, "", { semVela: 1 })) + P("andre", 250, 1210, 2.2, t, { pose: "oferece", cara: "riso", olhar: 0.6, cima: -0.4, mao: g(0, -14, 0.9, peixe(1, "#7fa8c9"), 20 + S(t * 14) * 8) }) + P("pedro", 740, 1210, 2.35, t, { dir: -1, pose: [[0, "maos"], [1.3, "abre"]], cara: [[0, "riso"], [1.3, "surpresa"]], olhar: [[0, 0.5], [1.3, 0.2]], cima: -0.5 }) + g(500, 1190, 1.15, cesto(vezes(6, (i) => g(-66 + i * 26, -46 - (i % 2) * 16, 0.95, peixe(1, ["#8fc0a4", "#7fa8c9", "#f0a95a"][i % 3]), -60 + i * 24)))) + g(lerp(150, 330, v) - foge, 1270, [t > 1.2 ? -1.35 : 1.35, 1.35], gato4(t * (t > 1.2 ? 3 : 1), 0, { cor: "#d98a4a" }) + (t > 1.15 ? g(0, -92, 0.75, peixe(1, "#f0a95a")) : "")));
  }, { som: [[1.2, "risada"]] }),

  M4(3, 19, "E lhes disse: “Vinde comigo,", (t, d) => {
    const c = chaves(t, [[0, 540, 790, 1], [d, 540, 780, 1.06]]);
    return praia(c, t, "ouro") + cam(c, clarao(360, 820, 700, 0.95) + raios(360, 800, 900, t, 20, 0.3) + P("jesus", 260, 1250, 2.6, t, { pose: [[0, "peito"], [0.6, "estende"]], fala: 1, cara: "feliz", olhar: 0.7 }) + P("pedro", 690, 1235, 2.05, t, { dir: -1, pose: [[0, "maos"], [0.9, "peito"]], cara: [[0, "surpresa"], [1.2, "feliz"]], olhar: 0.7, cima: 0.1 }) + P("andre", 925, 1220, 1.95, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7, k: 3 }));
  }, { tr: "luz", som: [[0.4, "agua"]] }),
  M4(3, 19, "e eu farei de vós", (t, d) => {
    const c = vem(t, d, 1, 1.05, 540, 760);
    return praia(c, t, "ouro") + clarao(540, 700, 900, 0.9) + cam(c, P("pedro", 195, 1290, 2.35, t, { pose: "peito", cara: [[0, "sereno"], [0.6, "feliz"]], olhar: 0.7, cima: 0.2 }) + P("andre", 885, 1290, 2.3, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7, cima: 0.2, k: 3 }) + P("jesus", 540, 1300, 2.75, t, { pose: [[0, "maos"], [0.3, "ombro4"]], fala: 1, cara: "feliz", olhar: [[0, -0.5], [d * 0.5, 0.5]] }));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  M4(3, 19, "pescadores de homens.”", (t, d) => {
    const u = ease((t - 0.3) / (d * 0.65)), c = vem(t, d, 1.08, 1, 540, 780), y = lerp(1330, 1140, u);
    return mar(c, t, { ceu: "noite", barco: 1.75, x: 330, semVela: 0, atras: clarao(330, 640, 900, 1) + raios(330, 620, 1200, t, 26, 0.4 + 0.2 * u), gente: P("jesus", -95, -6, 1.28, t, { pose: "peito", cara: "feliz", olhar: 0.6 }) + P("pedro", 130, -4, 1.2, t, { pose: "estende", tomba: 8 - 8 * u, cara: [[0, "sereno"], [1, "riso"]], olhar: 0.8, cima: -0.4 }), frente: clarao(790, y - 220, 380 * u, 0.8) + P("homem2", 850, y, 1.85, t, { dir: -1, pose: "estende", cara: [[0, "triste"], [0.9, "riso"]], olhar: 0.7, cima: 0.5 }) + P("mulher", 1110, y + 60, 1.75, t, { dir: -1, pose: [[0, "maos"], [0.8, "ora"]], cara: [[0, "triste"], [1.1, "feliz"]], olhar: 0.7, cima: 0.5, k: 3 }) + P("menina", 1310, y + 30, 1.9, t, { dir: -1, pose: "acena", cara: "feliz", olhar: 0.7, cima: 0.4 }) });
  }, { tr: "luz", som: [[0.3, "agua"], [0.8, "coro"]] }),
  M4(4, 20, "Eles deixaram imediatamente as redes", (t, d) => {
    const c = vem(t, d, 1, 1.08, 540, 860), q = cl((t - 0.2) / 0.35), s = Math.max(0, t - 0.75) * 620;
    return praia(c, t) + cam(c, P("andre", 300 + s, 1190, 2.2, t, { anda: s ? "corre" : 0, pose: s ? undefined : [[0, "maos"], [0.2, "abre"]], cara: "riso", olhar: 0.7, k: 2 }) + P("pedro", 660 + s, 1200, 2.35, t, { anda: s ? "corre" : 0, pose: s ? undefined : [[0, "maos"], [0.2, "abre"]], cara: "riso", olhar: 0.7 }) + g(500, lerp(960, 1240, q * q), 1.25, panoDeRede(-260, 0, 260, 0, 60, t * (q < 1 ? 1 : 0.4), -30, "#8a6436")) + g(840, 1310, 1.3, caranguejo(t, 0, q >= 1 ? 1 : 0)) + (s ? poeira(t, 6) : ""));
  }, { tr: "desliza", som: [[0.5, "batida"], [0.8, "passos"]] }),
  M4(4, 20, "e o seguiram.", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.12], [d, 540, 770, 0.98]]);
    return praia(c, t, "ouro") + clarao(540, 560, 900, 0.8) + cam(c, vezes(7, (i) => `<ellipse cx="${n1(540 + (i % 2 ? 60 : -60))}" cy="${1330 + i * 60}" rx="24" ry="11" fill="#c9a768" opacity=".7"/>`) + P("jesus", 540, 1220 + S(t * 9) * 5, 2.45, t, { anda: "anda", cara: "feliz", olhar: [[0, -0.4], [0.9, 0.4]] }) + P("pedro", 240, 1270 + S(t * 9 + 1) * 6, 2.15, t, { anda: "anda", cara: "riso", olhar: 0.6, k: 1 }) + P("andre", 850, 1270 + S(t * 9 + 2) * 6, 2.1, t, { anda: "anda", cara: "feliz", olhar: -0.6, k: 2 })) + bando(200 + t * 170, 400, t, 5, "#fff");
  }, { tr: "funde", som: [[0.1, "passos"], [0.6, "passaros"]] }),

  M4(5, 21, "Passando adiante, viu outros dois irmãos,", (t, d) => {
    const x = 180 + t * 95, c = [x + 330, 800, 0.98];
    return praia(c, t) + cam(c, g(1010, 1115, 1, barco(t, P("tiago", -100, -6, 1.15, t, { pose: "maos", cima: -0.6, olhar: 0.4 }) + P("evangelista", 130, -6, 1.12, t, { ...J4, dir: -1, pose: "maos", cima: -0.6, olhar: 0.4, k: 3 }), { semVela: 1 })) + clarao(x + 150, 900, 440, 0.7) + P("andre", x - 330, 1240, 1.95, t, { anda: "anda", cara: "feliz", olhar: 0.7, k: 3 }) + P("pedro", x - 90, 1255, 2, t, { anda: "anda", cara: "feliz", olhar: 0.7, k: 1 }) + P("jesus", x + 170, 1250, 2.3, t, { anda: "anda", cara: "feliz", olhar: 0.8 }));
  }, { tr: "desliza", som: [[0.2, "passos"], [1, "passos"]] }),
  M4(5, 21, "Tiago, filho de Zebedeu,", (t, d) => {
    const c = vem(t, d, 1.02, 1.1, 540, 760), puxa = S(t * 5);
    return praia(c, t) + cam(c, P("tiago", 330, 1260, 2.65, t, { pose: "maos", cara: [[0, "sereno"], [0.8, "feliz"]], olhar: [[0, 0.3], [0.8, 0.7]], cima: -0.3, mao: agulha }) + P("idoso", 780, 1260, 2.4, t, { dir: -1, roupa: ZEBEDEU, pose: "maos", cara: "riso", olhar: 0.6, cima: -0.1 }) + panoDeRede(330, 960, 780, 970, 230, t + puxa * 0.05, 26, "#8a6436", 14, 5)) + letreiro("Tiago", 540, 330, 130, t, 0.2, OURO);
  }, { som: [[0.2, "estouro"]] }),
  M4(5, 21, "e seu irmão João,", (t, d) => {
    const c = vem(t, d, 1, 1.1, 540, 760), v = cl((t - 0.3) / 0.5);
    return mar(c, t, { barco: 2.3, x: 560, semVela: 1, gente: P("evangelista", -20, 20 + 40 * (1 - Math.min(1, pop(t, 0.05, 0.4))), 1.25, t, { ...J4, pose: [[0, "maos"], [0.5, "acena"]], cara: "riso", olhar: S(t * 4) * 0.5, cima: 0.2 }) }) + letreiro("João", 540, 265, 110, t, 0.35, OURO) + gaivota4(60 + t * 120, 480, 1.4, t);
  }, { tr: "desliza", som: [[0.35, "estouro"], [0.7, "risada"]] }),
  M4(5, 21, "que estavam num barco com seu pai, Zebedeu,", (t, d) => {
    const c = chaves(t, [[0, 540, 790, 1.14], [d, 540, 780, 0.98]]);
    return mar(c, t, { barco: 1.75, gente: P("tiago", -190, -6, 1.15, t, { pose: "maos", cara: "feliz", olhar: 0.6, cima: -0.3 }) + P("idoso", 20, -6, 1.22, t, { roupa: ZEBEDEU, pose: [[0, "maos"], [1, "ombro4"]], cara: "riso", olhar: S(t * 2) * 0.6 }) + P("evangelista", 220, -6, 1.12, t, { ...J4, dir: -1, pose: "maos", cara: "riso", olhar: 0.6, cima: -0.3, k: 3 }) }) + pulaPeixe(840, 1130, 240, 180, t, 0.8, 0.9, 1.1, "#8fc0a4");
  }, { tr: "funde", som: [[0.3, "agua"], [1, "risada"]] }),
  M4(5, 21, "consertando as redes.", (t, d) => {
    const c = vem(t, d, 1.02, 1.12, 540, 800), k = S(t * 5);
    return praia([540, 740, 1.4], t) + cam(c, P("idoso", 540, 1420, 3, t, { roupa: ZEBEDEU, pose: "maos", tomba: k * 2, cara: [[0, "sereno"], [d * 0.6, "riso"]], olhar: [[0, 0.2], [d * 0.6, 0]], cima: [[0, -0.9], [d * 0.6, 0]] }) + P("menino", -260, 1300, 2, t, { pose: "maos", cara: "feliz", olhar: 0.8 }) + malha(15, 7, (u, v) => { const x = -420 + 1920 * u, y = 985 + 330 * v + 26 * S(u * 3.1) + S(u * 8 + t * 3) * 6, q = Math.hypot(x - 640, y - 1080) || 1, e = 90 * (1 - ease(t / (d * 0.8))) * Math.exp(-Math.pow(q / 150, 2)); return [x + (x - 640) / q * e, y + (y - 1080) / q * e]; }, "#f3e6c4", 8) + g(660 + k * 46, 1040 + C(t * 5) * 34, 1.5, `<path d="M-60 -34 L46 34" stroke="#7d4f2a" stroke-width="15" stroke-linecap="round"/><path d="M46 34 Q90 80 20 120" stroke="#ffe2a0" stroke-width="6" fill="none"/>`) + g(660 + k * 46, 1046 + C(t * 5) * 34, 1, `<circle r="42" fill="${PELE[ZEBEDEU.pele ?? 1]}"/>`));
  }, { som: [[0.3, "agua"]] }),
  M4(5, 21, "E os chamou.", (t, d) => {
    const c = chaves(t, [[0, 420, 780, 1.1], [d, 600, 780, 1.02]]);
    return praia(c, t, "ouro") + cam(c, clarao(260, 820, 620, 0.9) + g(800, 1150, 1.55, barco(t, P("tiago", -105, -6, 1.2, t, { dir: -1, pose: [[0, "maos"], [0.5, "peito"]], cara: "surpresa", olhar: 0.8, cima: [[0, -0.6], [0.4, 0.2]] }) + P("evangelista", 95, -6, 1.18, t, { ...J4, dir: -1, pose: [[0, "maos"], [0.6, "acena"]], cara: [[0, "surpresa"], [0.6, "riso"]], olhar: 0.8, k: 3 }), { semVela: 1 })) + P("jesus", 250, 1290, 2.65, t, { pose: [[0, "maos"], [0.25, "acena"]], fala: 1, cara: "feliz", olhar: 0.8 }));
  }, { tr: "desliza", som: [[0.6, "agua"]] }),
  M4(6, 22, "Na mesma hora, eles deixaram as redes e o pai", (t, d) => {
    const c = vem(t, d, 1.02, 1.1, 540, 780), s = Math.max(0, t - d * 0.62) * 260;
    return praia(c, t, "ouro") + cam(c, g(860, 1130, 1.25, barco(t, g(-60, -80, 1, panoDeRede(-170, 0, 170, 0, 40, t * 0.4, 6, "#e9d9b0")), { semVela: 1 })) + P("idoso", 700, 1230, 2.25, t, { dir: -1, roupa: ZEBEDEU, pose: [[0, "oferece"], [d * 0.62, "acena"]], cara: [[0, "surpresa"], [0.9, "feliz"]], olhar: 0.7 }) + P("evangelista", 440 - s, 1250, 2.1, t, { ...J4, dir: s ? -1 : 1, anda: s ? "anda" : 0, pose: s ? undefined : [[0, "maos"], [0.4, "ombroD4"]], cara: "feliz", olhar: 0.7 }) + P("tiago", 190 - s, 1260, 2.15, t, { dir: s ? -1 : 1, anda: s ? "anda" : 0, pose: s ? undefined : "peito", cara: "feliz", olhar: 0.7, k: 2 }));
  }, { tr: "funde", som: [[1.6, "passos"]] }),
  M4(6, 22, "e o seguiram.", (t, d) => {
    const x = 640 + 150 * t, c = [x - 130, 790, lerp(1.06, 0.9, ease(t / d))];
    return cam(c, ceu("ouro"), 0.08) + clarao(900, 620, 900, 1) + cam(c, monte(960, 50, 1, "#c9a25a"), 0.4) + cam(c, `<path d="M-1400 1150 Q300 1090 1200 1130 T3400 1110 V2500 H-1400Z" fill="#a9b45a"/><path d="M-1400 1230 Q300 1180 1200 1220 T3400 1200 V1350 Q1200 1330 -1400 1370Z" fill="#efd9a0"/>` + clarao(x + 180, 880, 460, 0.8) + [["evangelista", -560, 1250, J4], ["tiago", -370, 1270, {}], ["andre", -190, 1250, {}], ["pedro", 0, 1270, {}]].map(([p, q, y, o], i) => P(p, x + q, y, 2, t, { anda: "anda", cara: i % 2 ? "feliz" : "riso", olhar: 0.7, k: i * 1.9, ...o })).join("") + P("jesus", x + 215, 1260, 2.3, t, { anda: "anda", cara: "feliz", olhar: [[0, 0.6], [0.8, -0.5]] }) + vezes(8, (i) => g(-200 + i * 260, 1200, 0.8, flor(t, i, FOLHAS[i % 3]))));
  }, { tr: "luz", som: [[0.1, "passos"], [0.6, "passaros"]] }),
];
