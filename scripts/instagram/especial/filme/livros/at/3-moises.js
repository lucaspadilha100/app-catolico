// inclui: 3-pecas.js
const jardim3 = (n = "ouro") => (c, t) => { const [a, b, e] = CHAO_A[n]; return cam(c, ceu(n), 0.08) + cam(c, clarao(540, 480, 900, 0.8) + nuvensA(t, n), 0.15) + cam(c, monte(960, 60, 1.2, b), 0.4) + cam(c, `<path d="M-1300 1060 Q540 1010 2400 1060 V2400 H-1300Z" fill="${a}"/><path d="M-1300 1150 Q540 1080 2400 1150" stroke="${b}" stroke-width="10" fill="none"/>` + g(20, 1090, 1.3, oliveira15(t, 1)) + g(1080, 1090, 1.3, oliveira15(t, 2)) + g(-360, 1100, 1.4, oliveira15(t, 3)) + g(1450, 1100, 1.4, oliveira15(t, 4))); };
const acampa3 = (n) => (c, t) => deserto3(n)(c, t) + cam(c, [[-260, 1080, 0.9, "#a8604a"], [80, 1060, 0.8, "#7f8f5a"], [420, 1050, 0.75, "#c98f4a"], [760, 1056, 0.8, "#6f7f9a"], [1100, 1066, 0.88, "#a87a5a"], [1420, 1080, 0.95, "#8a5a7a"]].map(([x, y, s, cor]) => g(x, y, s, tenda3(cor))).join(""), 0.8);
const planos = [
  A3("19a", "Arrependei-vos, pois, e convertei-vos,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 780);
    return patio3("tarde", { x: 540 })(c, t) + cam(c, turmaA(t, [["pedro", 540, 1190, 2.05, { fala: 1, cara: "feliz", pose: "maos" }], ["homemB", 180, 1310, 2.15, { ajoelha: 1, dir: 1, cara: "reza", pose: "noPeito" }], ["moca2", 880, 1310, 2.15, { ajoelha: 1, dir: -1, cara: "reza", pose: "ora" }], ["parente1", -110, 1290, 2.1, { ajoelha: 1, dir: 1, cara: "reza", pose: "noPeito" }], ["avoh", 1190, 1290, 2.1, { ajoelha: 1, dir: -1, cara: "reza", pose: "ora" }]]));
  }, { tr: "luz", musica: "sereno", som: [[0.3, "vento"]] }),
  A3("19a", "para que os vossos pecados vos sejam perdoados,", (t, d) => {
    const c = [540, lerp(860, 750, ease(t / d)), 1.05], u = ease((t - 0.3) / 1.2);
    return patio3("ouro", { x: 700 })(c, t) + cam(c, doAlto(t, 540, u) + vezes(6, (i) => { const q = (t * 0.45 + i / 6) % 1; return `<ellipse cx="${n1(330 + (i % 2) * 430 + S(q * 6 + i) * 50)}" cy="${n1(900 - q * 640)}" rx="${n1(16 + q * 26)}" ry="${n1(10 + q * 15)}" fill="#6b5f78" opacity="${(0.32 * (1 - q)).toFixed(2)}"/>`; }) + turmaA(t, [["homemB", 330, 1300, 2.4, { cara: u > 0.5 ? "riso" : "reza", pose: u > 0.5 ? "ergue" : "noPeito", cima: 0.7 * u }], ["moca2", 760, 1300, 2.4, { cara: u > 0.5 ? "riso" : "reza", pose: u > 0.5 ? "maos" : "ora", cima: 0.7 * u }], ["menina2", -150, 1300, 2.1, { cara: "riso", olhar: 0.7, dir: 1 }], ["parente1", 1200, 1290, 2.2, { cara: "riso", pose: "ora", cima: 0.6 }]]));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  A3("20a", "a fim de que, quando vierem os tempos do refrigério", (t, d) => {
    const c = [lerp(460, 620, ease(t / d)), 790, 1.05];
    return jardim3("dia")(c, t) + cam(c, g(560, 1140, 1, `<path d="M-90 0 Q-30 -40 40 -30 Q150 -20 200 20 L420 1200 H-300Z" fill="#6cc3ea"/>${vezes(6, (i) => `<path d="M${n1(-60 + i * 34)} ${n1(40 + ((t * 80 + i * 60) % 200))} q24 -12 50 0" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>`)}`) + turmaA(t, [["avoh", 215, 1275, 2.1, { dir: 1, cara: "riso", pose: "noPeito", cima: 0.3 }], ["menina", 420, 1305, 1.95, { dir: 1, ajoelha: 1, cara: "riso", pose: "concha", cima: -0.4 }], ["moca1", 930, 1280, 2.15, { dir: -1, cara: "riso", pose: "maos", cima: 0.4 }], ["homemA", -90, 1270, 2.1, { dir: 1, cara: "feliz" }], ["menino2", 1170, 1290, 2, { dir: -1, cara: "riso", pose: "alegria" }]]) + folhasA(t, 8) + g(720, 1300, 1, pomba15(t)));
  }, { tr: "luz", musica: "caminho", som: [[0.2, "agua"], [0.9, "passaros"]] }),
  A3("20a", "diante do Senhor,", (t, d) => {
    const c = [540, lerp(860, 720, ease(t / d)), 1.05];
    return jardim3("ouro")(c, t) + cam(c, clarao(540, 440, 760, 1) + raios(540, 440, 1200, t, 28, 0.45) + [[210, 1220, 1.7, 1], [400, 1240, 1.8, 4], [600, 1235, 1.8, 7], [800, 1220, 1.7, 12], [-60, 1230, 1.7, 15], [1080, 1230, 1.7, 18]].map(([x, y, s, i]) => gentA(x, y, s, i, t, { bracos: i % 3 === 1 })).join("") + g(500, 1290, 1.1, ovelha(t)));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  A3("20a", "ele envie aquele Jesus Cristo", (t, d) => {
    const c = [540, lerp(720, 790, ease(t / d)), 1.05], y = lerp(1020, 1190, ease(t / d));
    return ceuA("ouro", 540, 520, 1300)(c, t) + cam(c, [[80, 900, 0], [1000, 900, 1], [-200, 1020, 2], [1290, 1020, 3]].map(([x, yy, i]) => P("anjo", x, yy + S(t * 2 + i) * 12, 1.45, t, { voa: 1, dir: x > 540 ? -1 : 1, pose: "ora", cara: "feliz", k: i })).join("") + turmaA(t, [["jesus", 540, y, 2.5, { voa: 1, pose: "acolhe", cara: "feliz" }]]) + nuvem(540, y + 60, 2.3, 1, "#fff8e6") + nuvem(-60, 1290, 2.2, 1, "#fff8e6") + nuvem(1140, 1290, 2.2, 1, "#fff8e6"));
  }, { tr: "funde", musica: "gloria", som: [[0.2, "coro"]] }),
  A3("20a", "que vos foi pregado.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 760);
    return portico3("ouro")(c, t) + cam(c, turmaA(t, [["joao", 990, 1300, 2.4, { dir: -1, cara: "riso", pose: "maos", olhar: 0.6 }], ["menino", 90, 1320, 2.2, { dir: 1, cara: "riso", pose: "maos", olhar: 0.7, cima: 0.5 }], ["avo1", -190, 1300, 2.3, { dir: 1, cara: "riso", pose: "ora", olhar: 0.7 }], ["homemA", 1290, 1300, 2.3, { dir: -1, cara: "feliz" }]]) + at("pedro", 540, 1380, 2.85, t, { fala: 1, cara: "riso", pose: "noPeito", olhar: S(t * 2) * 0.6 }));
  }, { tr: "funde" }),
  A3("21a", "É necessário que o céu o receba", (t, d) => {
    const c = [540, lerp(860, 700, ease(t / d)), 1.05], y = lerp(1060, 860, ease(t / d));
    return olivalA("ouro", { x: 1010 })(c, t) + cam(c, clarao(540, 300, 700, 1) + raios(540, 300, 1100, t, 26, 0.35) + turmaA(t, [["jesus", 540, y, 2, { voa: 1, pose: "bencao", cara: "feliz", cima: 0.4 }]]) + nuvem(540, y + 40, 1.7, 1, "#fff8e6") + turmaA(t, [["pedro", 200, 1300, 1.7, { cima: 1, cara: "surpresa", pose: "maos" }], ["joao", 420, 1310, 1.7, { cima: 1, cara: "surpresa", pose: "ergue" }], ["maria", 680, 1310, 1.7, { cima: 1, cara: "feliz", pose: "ora" }], ["andre", 900, 1300, 1.7, { cima: 1, cara: "surpresa", pose: "maos" }], ["tiago", -20, 1290, 1.7, { cima: 1 }], ["tome", 1120, 1290, 1.7, { cima: 1 }]]));
  }, { tr: "luz", som: [[0.2, "vento"], [0.7, "coro"]] }),
  A3("21a", "até os tempos da restauração de todas as coisas,", (t, d) => {
    const c = [lerp(440, 640, ease(t / d)), 790, 1.05], u = ease(t / (d * 0.75)), xb = lerp(-520, 1700, u);
    return jardim3("ouro")(c, t) + `<clipPath id="seco-3"><rect x="${n1(xb)}" y="-200" width="2600" height="2600"/></clipPath><g clip-path="url(#seco-3)">${cam(c, `<path d="M-1300 1060 Q540 1010 2400 1060 V2400 H-1300Z" fill="#b99c78"/>` + g(1080, 1100, 1.1, secaA(t)) + g(20, 1100, 1.1, secaA(t + 1)) + g(1450, 1110, 1.2, secaA(t + 2)) + `<path d="M300 1180 l60 40 l-20 50 l80 40 M760 1190 l-50 46 l30 50" stroke="#8f7450" stroke-width="9" fill="none"/>`)}</g>` + cam(c, clarao(xb, 900, 420, 0.8 * (1 - u * 0.6)) + vezes(9, (i) => { const x = -300 + i * 190, v = ease((xb - x) / 260); return i === 4 || i === 6 ? "" : g(x, 1210 + (i % 3) * 44, 1.3 * v, flor(t, i, ["#ff8fa6", "#fff1a0", "#b9a2ff", "#fff"][i % 4])); }) + g(250, 1220, 1.3, ovelha(t)) + g(560, 1290, 1.25, `<ellipse cx="0" cy="4" rx="96" ry="11" fill="#000" opacity=".13"/>` + caoA(t, 0, { lingua: 1 })) + turmaA(t, [["menina2", 850, 1280, 2, { cara: "riso", pose: "alegria", dir: -1 }]]));
  }, { tr: "funde", som: [[0.2, "vento"], [1, "passaros"]] }),
  A3("21a", "das quais Deus falou pela boca dos seus santos profetas", (t, d) => {
    const c = [lerp(480, 600, ease(t / d)), 780, 1.05];
    return noiteAntiga(c, t, {}) + cam(c, clarao(540, 220, 560, 0.9) + turmaA(t, [["isaias3", 540, 1290, 2.5, { fala: 1, pose: "segura28", cara: "feliz" }], ["elias3", 220, 1270, 2.25, { pose: "maos", dir: 1, cima: 0.7 }], ["jeremias3", 860, 1270, 2.25, { pose: "ora", dir: -1, cima: 0.7 }], ["samuel", -90, 1255, 2.15, { pose: "peito", dir: 1, cima: 0.6 }], ["moises", 1170, 1255, 2.15, { pose: "maos", dir: -1, cima: 0.6 }]], { cara: "feliz", olhar: 0.4 }) + g(540, 1075, 0.85, rolo(t, 1, 1, 6)));
  }, { tr: "funde", musica: "noite", som: [[0.3, "papel"]] }),
  A3("21a", "desde o princípio do mundo.", (t, d) => {
    const c = [540, lerp(720, 790, ease(t / d)), lerp(1.12, 1, ease(t / d))];
    return ret("#0b1033") + cam(c, estrelas(t, 160, 1500), 0.1) + cam(c, clarao(540, 700, 760, 1) + raios(540, 700, 1100, t, 28, 0.35) + g(540, 760, 1.35 * ease(t / 1.1), globoA(200, t)) + vezes(7, (i) => { const a = i * 0.9 + t * 0.4; return estrelinha(540 + C(a) * 430, 760 + S(a) * 400, 1, t * 40, 0.8); }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  A3("22a", "Moisés disse: ‘O Senhor, vosso Deus,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 770);
    return acampa3("ouro")(c, t) + cam(c, clarao(540, 260, 560, 0.8) + quemA("moises", 540, 1330, 2.75, t, { fala: 1, cara: "feliz", pose: "apontaAlto", dir: 1, olhar: 0.3, cima: 0.5 }) + turmaA(t, [["homemC", 60, 1310, 2.1, { dir: 1, olhar: 0.7 }], ["moca1", 1040, 1310, 2.1, { dir: -1, olhar: 0.7, pose: "maos" }], ["menino", -170, 1300, 2, { dir: 1, olhar: 0.7 }], ["avoh", 1270, 1290, 2.1, { dir: -1, olhar: 0.7 }]])) + nomeA("Moisés", 540, DEITADO ? 330 : 380, t, 0.2, 96);
  }, { tr: "luz", musica: "caminho", som: [[0.3, "vento"]] }),
  A3("22a", "vos suscitará dentre vossos irmãos", (t, d) => {
    const c = [540, lerp(830, 770, ease(t / d)), 1.04];
    return acampa3("ouro")(c, t) + cam(c, clarao(540, 940, 420 * ease(t / 1.2), 1) + raios(540, 900, 620, t, 22, 0.4 * ease(t / 1.2)) + povoA(t, 1200, 1.5, 15, { livre: [430, 650] }) + povoA(t, 1290, 1.8, 13, { livre: [400, 690] }) + g(540, 1290, 1.3, `<path d="M-4 0 Q-8 -70 0 -${n1(30 + 130 * ease(t / 1.3))}" stroke="#6a9a4a" stroke-width="13" fill="none" stroke-linecap="round"/>${op(ease((t - 0.7) / 0.5), `<path d="M-2 -80 Q-60 -120 -78 -78 Q-40 -58 -2 -80Z M0 -110 Q56 -156 80 -112 Q40 -84 0 -110Z" fill="#8fc466"/>` + g(0, -160, 1, flor(t, 1, "#fff")))}`));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  A3("22a", "um profeta semelhante a mim.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 780);
    return noiteAntiga(c, t, { semArvore: 1 }) + cam(c, clarao(780, 760, 620, 1) + raios(780, 760, 820, t, 24, 0.35) + turmaA(t, [["jesus", 780, 1300, 2.6, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.5 }]]) + quemA("moises", 290, 1300, 2.45, t, { dir: 1, cara: "feliz", pose: "noPeito", olhar: 0.7, cima: 0.2 }) + g(-140, 1250, 1.25, ovelha(t)) + g(1190, 1250, 1.2, ovelha(t, 1)));
  }, { tr: "luz", musica: "gloria", som: [[0.2, "coro"]] }),
  A3("22a", "A ele ouvireis em tudo o que vos disser.", lembraA((t, d) => {
    const c = [540, lerp(830, 780, ease(t / d)), 1.04];
    return colinas(c, t, "dia") + cam(c, clarao(540, 860, 440, 0.6) + J(540, 1130, 2.1, t, { fala: 1, cara: "feliz", pose: "abre" }) + turmaA(t, [["moca1", 110, 1290, 1.9, { dir: 1, ajoelha: 1, pose: "maos" }], ["menino2", 330, 1310, 1.85, { dir: 1, ajoelha: 1, pose: "queixo", cara: "riso" }], ["homemA", 760, 1300, 1.9, { dir: -1, ajoelha: 1, pose: "peito" }], ["avo1", 980, 1290, 1.9, { dir: -1, ajoelha: 1, pose: "ora" }], ["homemB", -130, 1280, 1.9, { dir: 1 }], ["menina", 1220, 1290, 1.9, { dir: -1 }]], { cima: 0.6, olhar: 0.7, cara: "feliz" }));
  }), { tr: "funde", som: [[0.3, "passaros"]] }),
  A3("23a", "E acontecerá que toda pessoa", (t, d) => {
    const c = [lerp(460, 620, ease(t / d)), 790, 1.05];
    return acampa3("tarde")(c, t) + cam(c, quemA("moises", 250, 1280, 2.3, t, { dir: 1, fala: 1, cara: "serio", pose: "contaA", dir: -1, olhar: -0.5 }) + turmaA(t, [["homemC", 560, 1270, 2.1, { pose: "maos", cara: "feliz" }], ["moca2", 780, 1275, 2.1, { pose: "peito", cara: "surpresa" }], ["parente3", 1000, 1270, 2.1, { pose: "cruzados", olhar: -0.7 }], ["menina", 1210, 1280, 2, { cara: "feliz" }], ["avoh", -50, 1265, 2.05, { dir: 1, cara: "feliz" }]], { dir: -1, olhar: 0.7, cara: "serio" }));
  }, { tr: "luz", musica: "tenso", som: [[0.3, "vento"]] }),
  A3("23a", "que não ouvir aquele profeta", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 770);
    return acampa3("tarde")(c, t) + cam(c, quemA("moises", -60, 1290, 2.2, t, { dir: 1, fala: 1, cara: "triste", pose: "estende", olhar: 0.7 }) + quemA("parente3", 600, 1360, 2.75, t, { dir: 1, cara: "serio", pose: "ouvidos", olhar: 0.6, cima: -0.4 }) + turmaA(t, [["moca2", 1130, 1290, 2.1, { dir: -1, cara: "triste", olhar: 0.7, pose: "ora" }]]));
  }, { tr: "funde" }),
  A3("23a", "será exterminada do meio do povo.’", (t, d) => {
    const c = [lerp(500, 640, ease(t / d)), 790, lerp(1.08, 1, ease(t / d))];
    return acampa3("noite")(c, t) + cam(c, clarao(60, 1030, 460, 0.8) + g(60, 1180, 1.3, `<path d="M-60 0 L60 -26 M-60 -26 L60 0" stroke="#6b4426" stroke-width="18" stroke-linecap="round"/>` + g(0, -18, 1, chama(t, 1.5))) + [[-170, 1220, 1.4, 3], [-40, 1240, 1.45, 8], [190, 1236, 1.45, 12], [320, 1216, 1.4, 17]].map(([x, y, s, i]) => gentA(x, y, s, i, t)).join("") + vulto(quemA("parente3", 760 + t * 40, 1200, 1.35, t, { dir: 1, anda: "anda", cara: "triste", cima: -0.8 }), "#1f2650") + vezes(5, (i) => `<ellipse cx="${520 + i * 50}" cy="${1204 + (i % 2) * 12}" rx="13" ry="6" fill="#222a58" opacity=".7"/>`));
  }, { tr: "funde", som: [[0.3, "vento"], [0.8, "sombra"]] }),
  A3("24a", "Todos os profetas, desde Samuel", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 770);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(700, 760, 620, 0.9) + quemA("samuel", 400, 1330, 2.7, t, { dir: 1, cara: "feliz", pose: "carrega", mao: g(4, 10, 0.62, `<path d="M-74 -44 Q-70 30 0 36 Q74 34 104 -46 Q60 -2 6 -6 Q-22 -10 -26 -44Z" fill="#e9d3a0"/><path d="M-10 34 Q-14 14 -4 -6 M34 30 Q28 12 34 -10" stroke="#b98f56" stroke-width="7" fill="none"/><ellipse cx="-50" cy="-46" rx="28" ry="11" fill="#8a5a34"/>`), olhar: 0.5 }) + g(850, 1240, 2.4, vela15(t)) + quemA("menino", 1130, 1290, 2, t, { dir: -1, cara: "surpresa", olhar: 0.7, pose: "ora" })) + nomeA("Samuel", 540, DEITADO ? 330 : 380, t, 0.2, 96);
  }, { tr: "luz", musica: "noite", som: [[0.3, "vento"]] }),
  A3("24a", "e quantos falaram depois dele,", (t, d) => {
    const c = [lerp(340, 740, ease(t / d)), 780, 1.05];
    return noiteAntiga(c, t, { estrela: [900, 380] }) + cam(c, clarao(900, 560, 700, 0.6) + `<path d="M-1300 1210 Q540 1130 2400 1210 V1250 Q540 1170 -1300 1250Z" fill="#6a5f9a" opacity=".6"/>` + andaA(t, [["samuel", 960, 1230, 1.95], ["elias3", 720, 1240, 1.95], ["isaias3", 480, 1235, 1.95], ["jeremias3", 240, 1240, 1.95]], 24, { cara: "feliz", cima: 0.6, olhar: 0.7 }) + autor("davi", 1210 + t * 24, 1235, 1.95, t, { dir: 1, anda: "anda", cara: "feliz", cima: 0.6 }) + g(20 + t * 24, 1250, 1.15, ovelha(t)));
  }, { tr: "desliza", som: [[0.2, "passos"], [1, "passos"]] }),
  A3("24a", "anunciaram estes dias.", (t, d) => {
    const c = [540, lerp(860, 750, ease(t / d)), 1.05];
    return ceuA("ouro", 540, 520, 1200)(c, t) + cam(c, clarao(540, 520, 460, 1) + g(540, 900, 0.8, jerusA("ouro")) + chao2a("#c9c06c", "#b3b05a", 940) + g(540, 1110, 0.9, sobrado3(t)) + [[90, 1230, 1.5, 3], [250, 1250, 1.55, 8], [830, 1250, 1.55, 12], [990, 1230, 1.5, 17], [-90, 1240, 1.5, 21], [1180, 1240, 1.5, 24]].map(([x, y, s, i]) => gentA(x, y, s, i, t, { bracos: i % 2 })).join("")) + pombaDeLuz(540, 380 + S(t * 2) * 10, 0.8, t);
  }, { tr: "luz", musica: "gloria", som: [[0.2, "coro"]] }),
  A3("25a", "Vós sois os filhos dos profetas", (t, d) => {
    const c = [lerp(470, 610, ease(t / d)), 790, 1.05];
    return portico3("ouro")(c, t) + cam(c, turmaA(t, [["pedro", 300, 1290, 2.4, { dir: 1, fala: 1, cara: "riso", pose: "maos", olhar: 0.7, cima: -0.3 }], ["menina2", 580, 1310, 2.1, { dir: -1, cara: "riso", pose: "maos", olhar: 0.7, cima: 0.5 }], ["menino", 780, 1310, 2.1, { dir: -1, cara: "riso", pose: "alegria", olhar: 0.7, cima: 0.5 }], ["moca1", 1010, 1285, 2.2, { dir: -1, cara: "riso", pose: "ora", olhar: 0.6 }], ["avo1", 1250, 1280, 2.1, { dir: -1, cara: "feliz", olhar: 0.6 }]]) + quemA("coxo", 30, 1285, 2.15, t, { dir: 1, cara: "riso", pose: "peito", olhar: 0.7 }) + quemA("parente2", -210, 1275, 2.1, t, { dir: 1, cara: "feliz", olhar: 0.7 }));
  }, { tr: "funde", musica: "sereno", som: [[0.3, "risada"]] }),
  A3("25a", "e da aliança que Deus fez com nossos pais,", (t, d) => {
    const c = [540, lerp(840, 760, ease(t / d)), 1.04];
    return deserto3("noite")(c, t) + cam(c, doAlto(t, 540, 1, 1.3) + g(540, 1200, 1.35, `<ellipse cy="6" rx="190" ry="16" fill="#000" opacity=".2"/>${[[-110, 0], [-36, 0], [38, 0], [112, 0], [-74, -62], [0, -62], [74, -62]].map(([x, y], i) => `<rect x="${x - 40}" y="${y - 60}" width="80" height="60" rx="20" fill="${i % 2 ? "#a89aa8" : "#bfb2b8"}"/>`).join("")}` + g(0, -126, 1, chama(t, 1.8))) + turmaA(t, [["abraao", 160, 1310, 2.25, { dir: 1, ajoelha: 1, cima: 0.9, pose: "ergue", cara: "feliz" }], ["isaac", 930, 1310, 2.15, { dir: -1, ajoelha: 1, cima: 0.9, pose: "ora", cara: "feliz" }], ["jaco", 1180, 1300, 2.1, { dir: -1, ajoelha: 1, cima: 0.9, pose: "ora", cara: "feliz" }], ["sara3", -90, 1290, 2.1, { dir: 1, ajoelha: 1, cima: 0.9, pose: "ora", cara: "feliz" }]]));
  }, { tr: "luz", musica: "noite", som: [[0.3, "coro"]] }),
  A3("25a", "quando disse a Abraão:", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 740);
    return deserto3("noite")(c, t) + cam(c, clarao(780, 240, 620, 1) + g(1060, 1130, 1.2, tenda3("#8a5a4a")) + quemA("abraao", 440, 1360, 2.85, t, { dir: 1, cima: 0.6, olhar: 0.5, cara: "surpresa", pose: "noPeito" }) + g(-150, 1250, 1.3, ovelha(t))) + nomeA("Abraão", 540, DEITADO ? 310 : 360, t, 0.2, 90);
  }, { tr: "funde" }),
  A3("25a", "‘Na tua descendência serão abençoadas", (t, d) => {
    const c = [540, lerp(860, 700, ease(t / d)), 1.05];
    return deserto3("noite")(c, t) + cam(c, vezes(46, (i) => estrelinha(-420 + sem(i) * 1950, 220 + sem(i + 40) * 700, 0.5 + sem(i + 7) * 0.9, t * 20, Math.max(0.15, S(t * 2 + i)))) + clarao(540, 380, 460, 0.9) + estrelinha(540, 380, 3, t * 14, 1) + quemA("abraao", 390, 1290, 1.9, t, { dir: 1, cima: 1, cara: "riso", pose: "ergue" }) + quemA("sara3", 650, 1290, 1.8, t, { dir: -1, cima: 1, cara: "riso", pose: "maos" }) + g(960, 1250, 1.1, ovelha(t)) + g(80, 1250, 1.1, ovelha(t, 1)));
  }, { tr: "sobe", musica: "gloria", som: [[0.2, "coro"]] }),
  A3("25a", "todas as famílias da terra.’", (t, d) => {
    const c = [540, 790, lerp(1.12, 1, ease(t / d))];
    return ceuA("ouro", 540, 620, 1100)(c, t) + cam(c, g(540, 1560, 2.6, globoA(200, t * 0.6)) + [[-130, -34, "homemC", "moca1", "menina"], [150, -15, "parente2", "moca2", "menino2"], [540, 0, "homemA", "avo1", "menino"], [930, 15, "homemB", "parente3", "menina2"], [1210, 34, "parente1", "moca1", "menina"]].map(([x, a, p, m, f], i) => `<g transform="translate(${x} ${n1(1050 + Math.abs(a) ** 1.7 * 0.62)}) rotate(${a * 0.5})">${quemA(p, -84, 0, 1.45, t, { cara: "riso", dir: 1, pose: "maos", k: i })}${quemA(m, 84, 0, 1.4, t, { cara: "riso", dir: -1, pose: "maos", k: i + 2 })}${quemA(f, 0, 36 - Math.abs(S(t * 4 + i)) * 16, 1.3, t, { cara: "riso", pose: "alegria", k: i + 4 })}</g>`).join("")) + bando(120 + t * 120, 420, t, 6, "#fff");
  }, { tr: "luz", som: [[0.3, "risada"], [0.9, "passaros"]] }),
  A3("26a", "Foi para vós primeiro que Deus,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 770);
    return portico3("ouro")(c, t) + cam(c, clarao(540, 300, 480, 0.8) + turmaA(t, [["homemB", 60, 1280, 2.1, { dir: 1, cara: "surpresa" }], ["moca2", 1020, 1280, 2.1, { dir: -1, cara: "surpresa", pose: "peito" }], ["menino2", -160, 1290, 2, { dir: 1 }], ["avoh", 1250, 1275, 2.1, { dir: -1, pose: "ora" }]], { olhar: 0.7 }) + at("pedro", 540, 1380, 2.85, t, { fala: 1, cara: "feliz", pose: "maos", olhar: S(t * 2) * 0.7 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  A3("26a", "ressuscitando o seu Filho,", (t, d) => {
    const c = [540, lerp(850, 760, ease(t / d)), 1.05];
    return horto(c, t, "ouro", { tumulo: [820, 1140, 1.2, 1, 1], flor: 1 }) + cam(c, turmaA(t, [["jesus", 360, 1280, 2.55, { pose: "bencao", cara: "feliz" }]]) + g(780, 1290, 1.4, flor(t, 0, "#fff")) + g(900, 1300, 1.3, flor(t, 1, "#fff1a0")) + borboletas(t, 3, 620, 460));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  A3("26a", "o enviou para vos abençoar,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 780);
    return ceuA("ouro", 540, 600, 1200)(c, t) + cam(c, chao2a("#c9c06c", "#b3b05a", 1060) + turmaA(t, [["jesus", 540, 1220, 2.4, { pose: "acolhe", cara: "feliz" }]]) + turmaA(t, [["menina", 240, 1310, 1.95, { dir: 1, cara: "riso", pose: "ora" }], ["avoh", 30, 1300, 1.95, { dir: 1, cara: "feliz", pose: "ora" }], ["menino2", 840, 1310, 1.95, { dir: -1, cara: "riso", pose: "ora" }], ["moca1", 1060, 1300, 1.95, { dir: -1, cara: "feliz", pose: "ora" }], ["homemA", -200, 1290, 1.95, { dir: 1, cara: "feliz", pose: "noPeito" }], ["parente1", 1290, 1290, 1.95, { dir: -1, cara: "feliz", pose: "noPeito" }]], { ajoelha: 1, olhar: 0.7, cima: 0.5 }));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  A3("26a", "a fim de que cada um se afaste da sua maldade.”", (t, d) => {
    const c = [lerp(400, 680, ease(t / d)), 790, 1.05];
    return jardim3("ouro")(c, t) + cam(c, `<path d="M-1300 -300 H-60 L-220 2400 H-1300Z" fill="#3a3350" opacity=".7"/>` + clarao(1080, 760, 640, 0.9) + `<path d="M-1300 1250 Q540 1180 2400 1230 V1330 Q540 1270 -1300 1360Z" fill="#f6dfa4"/>` + g(120, 1290, 1.1, `<path d="M-90 0 Q-110 -70 -30 -80 L-46 -108 H30 L16 -80 Q100 -70 86 0Z" fill="#5a4f5f"/><path d="M-32 -82 H18" stroke="#3a3040" stroke-width="10"/>`) + andaA(t, [["homemB", 420, 1280, 2.25, { pose: "alegria" }], ["moca2", 660, 1285, 2.2, { pose: "maos" }], ["menino", 860, 1300, 1.9, { pose: "maos" }]], 46, { cara: "riso", olhar: 0.6 }) + quemA("coxo", 1080 + t * 46, 1280 - pulo3(t, 60), 2.2, t, { voa: 1, cara: "riso", pose: "alegria" })) + bando(120 + t * 120, 400, t, 5, "#fff");
  }, { tr: "luz", musica: "caminho", som: [[0.2, "passos"], [0.9, "risada"]] }),
];
