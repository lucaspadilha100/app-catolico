// inclui: 15-pecas.js
const Y = LARGO ? 850 : 820;
const planos = [
  Q15(1, 9, "Assim como meu Pai me amou,", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 540, LARGO ? 840 : 800);
    return jordao(c, t) + feixe(540, -200, 540, 1300, 150, 620, 0.9) + cam(c, pombaDeLuz(t, 540, lerp(330, 460, ease(t / d)), 0.72) + clarao(540, 860, 460, 0.8) + J(540, 1200, 2.2, t, { pose: "ora", cara: "reza", cima: 0.4, roupa: { manto: "#f7f1e6" } }));
  }, { tr: "luz", musica: "sereno", som: [[0, "agua"]] }),
  Q15(1, 9, "eu também vos amei.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, Y);
    return praia(c, t, "tarde") + cam(c, clarao(540, 880, 640, 0.8) + J(540, 1220, 2.35, t, { pose: "acolhe", fala: 1, cara: "feliz", olhar: [[0, -0.6], [0.8, 0.6]] }) + G14(t, [["tiago", 60, 1210, 1.8], ["mateus", 1025, 1210, 1.8, { pose: "peito" }], ["joao", 275, 1245, 2.05, { pose: "peito", cara: "riso", cima: 0.3 }], ["pedro", 815, 1245, 2.05, { pose: "ora", cima: 0.3 }]]));
  }, { tr: "luz", som: [[0, "agua"]] }),
  Q15(1, 9, "Permanecei no meu amor.", (t, d) => {
    const c = zum(t, d, 1.02, 1.18, 540, Y);
    return campo(c, t, "madrugada", { luz: 1 }) + cam(c, clarao(540, 900, 800, 1) + raios(540, 960, 900, t, 30, 0.45) + J(540, 1245, 2.7, t, { pose: "abre14", cara: "feliz", olhar: 0 }) + clarao(540, 985, 170, 1) + g(540, 990, 1.1 + 0.06 * S(t * 5), `<path d="M0 34 C-62 -8 -44 -52 -16 -48 Q-4 -46 0 -30 Q4 -46 16 -48 C44 -52 62 -8 0 34Z" fill="#e8574a"/><path d="M-22 -34 q-12 6 -10 22" stroke="#fff" stroke-opacity=".7" stroke-width="6" fill="none" stroke-linecap="round"/>`)) + petalas(t, 14, "#fff1c2");
  }, { tr: "luz", som: [[0.1, "coro"]], pausa: 0.5 }),
  Q15(2, 10, "Se guardardes os meus mandamentos,", (t, d) => {
    const c = zum(t, d, 1.04, 1.14, 540, Y);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(560, 960, 560, 0.85) + quem("mae", 330, 1235, 2.2, t, { pose: "maoDir", fala: 1, cara: "feliz", olhar: 0.6, cima: -0.4 }) + G14(t, [["menino", 730, 1250, 2.15, { pose: "ora", cara: "riso", cima: 0.3 }], ["menina2", 930, 1240, 2, { pose: "peito", cima: 0.3 }]]) + g(545, 1090, 0.72, rolo(t, 1, ease(t / 0.8), 6)));
  }, { tr: "funde", musica: "caminho" }),
  Q15(2, 10, "permanecereis no meu amor,", (t, d) => {
    const c = zum(t, d, 1, 1.16, 600, LARGO ? 900 : 880);
    return campo(c, t, "tempestade", { semFlor: 1 }) + cam(c, clarao(650, 940, 700, 0.9) + casinha(620, 1215, 1.2, 1, 0) + g(420, 915, 1, disco(0, 0, 74, "janela15", `<rect x="-90" y="-90" width="180" height="180" fill="#ffdf8a"/>` + quem("mae", -26, 170, 0.8, t, { cara: "riso" }) + quem("menino", 36, 164, 0.9, t, { cara: "riso" })))) + chuva(t, 50, 0.4);
  }, { som: [[0, "agua"]] }),
  Q15(2, 10, "assim como eu guardei os mandamentos de meu Pai", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, Y);
    return casaDentro(c, t) + cam(c, clarao(540, 940, 560, 0.7) + P("jose", 280, 1225, 2.2, t, { pose: "maoDir", cara: "feliz", olhar: 0.7, cima: -0.4 }) + P("maria", 850, 1225, 2.1, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7, cima: -0.3 }) + P("jesusMenino", 560, 1185, 2.3, t, { pose: "levaDois", cara: "feliz", olhar: S(t * 2) * 0.4 }) + g(560, 1150, 1, mesa(210)) + g(560 + S(t * 6) * 40, 1106, 1, `<rect x="-50" y="-22" width="100" height="34" rx="8" fill="#8a5a34"/><path d="M-30 -22 q30 -40 60 0" fill="none" stroke="#5f3c20" stroke-width="13"/>`) + vezes(5, (i) => `<path d="M${430 + i * 60} ${1118 - (i % 2) * 8} q14 -22 26 -2 q6 14 -10 10" stroke="#f0cf96" stroke-width="7" fill="none"/>`));
  }, { tr: "luz" }),
  Q15(2, 10, "e permaneço no seu amor.", (t, d) => {
    const c = zum(t, d, 1, 1.12, 540, LARGO ? 860 : 840);
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 300, 1200, 1) + raios(540, 300, 1700, t, 34, 0.45) + nuvens(t, 1010, 9, "#fff1cf") + cam(c, `<path d="M-900 1500 Q0 1400 260 1200 Q540 1090 820 1200 Q1080 1400 2000 1500 V2400 H-900Z" fill="#a8763f"/>` + rezando(540, 1180, 2.2, t, { cima: 0.8, cara: "feliz" }));
  }, { som: [[0, "vento"]] }),
  Q15(3, 11, "Eu vos disse estas coisas", (t, d) => {
    const c = zum(t, d, 1.05, 1.16, 540, Y);
    return cenaculo(c, t) + cam(c, clarao(540, 860, 640, 0.9) + G14(t, [["andre", 90, 1200, 1.85], ["filipe", 1000, 1200, 1.85, { pose: "peito" }], ["simao", -120, 1190, 1.75], ["mateus", 1210, 1190, 1.75]]) + J(540, 1235, 2.4, t, { pose: "prega", fala: 1, cara: "feliz", olhar: [[0, -0.5], [0.9, 0.5]] }));
  }, { tr: "funde" }),
  Q15(3, 11, "para que a minha alegria esteja em vós,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, Y), p = (k) => Math.abs(S(t * 5 + k)) * 46;
    return campo(c, t, "dia") + cam(c, clarao(540, 880, 620, 0.7) + J(540, 1215, 2.3, t, { pose: "acolhe", cara: "riso", olhar: S(t * 2) * 0.6, cima: -0.4 }) + G14(t, [["menina", 280, 1245 - p(0), 2.1, { pose: "alegria", cara: "riso" }], ["menino2", 800, 1245 - p(1), 2.1, { pose: "alegria", cara: "riso" }], ["menina2", 90, 1230 - p(2), 2, { cara: "riso" }], ["menino", 985, 1230 - p(0.6), 2, { cara: "riso" }]])) + petalas(t, 12, "#ffd35c") + borboleta(t, "#ff9eb5");
  }, { tr: "luz", musica: "gloria", som: [[0, "risada"], [0.2, "passaros"]] }),
  Q15(3, 11, "e a vossa alegria seja completa.", (t, d) => {
    const c = zum(t, d, 1.12, 1, 540, Y), p = (k) => Math.abs(S(t * 4.4 + k)) * 34;
    return vinhedo(c, t, "outono", { ceu: "ouro", luz: 0.8 }) + cam(c, G14(t, [["frade", -150, 1190, 1.7], ["irma", 1230, 1190, 1.7], ["avo", 60, 1200, 1.8, { cara: "riso" }], ["escriba", 1025, 1200, 1.8, { cara: "riso" }], ["moca", 270, 1225 - p(0), 2, { pose: "deMaos15", cara: "riso" }], ["jovem", 540, 1225 - p(1), 2.05, { pose: "deMaos15", cara: "riso" }], ["mae", 810, 1225 - p(2), 2, { pose: "deMaos15", cara: "riso" }], ["menino", 400, 1262 - p(0.4), 1.9, { cara: "riso", pose: "peito" }], ["menina", 680, 1262 - p(1.4), 1.9, { cara: "riso" }]])) + petalas(t, 26, "#fff") + petalas(t + 4, 16, "#e8574a");
  }, { tr: "luz", som: [[0, "risada"], [0.2, "coro"]], pausa: 0.5 }),
  Q15(4, 12, "O meu mandamento é este:", (t, d) => vinhedo([540, LARGO ? 700 : 760, 1.25], t, "primavera", { ceu: "madrugada", luz: 1 }) + clarao(540, 820, 820, 0.8) + J(540, 1470, lerp(3, 3.25, ease(t / d)), t, { pose: [[0, "maos"], [0.5, "acolhe"]], fala: 1, cara: "feliz", olhar: [[0, -0.4], [0.7, 0.3]] }), { tr: "funde", musica: "sereno" }),
  Q15(4, 12, "amai-vos uns aos outros,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, LARGO ? 850 : 860), l = [["frade", -0.86], ["mulher", -0.64], ["jovem", -0.42], ["avo", -0.2], ["moca", 0.02], ["escriba", 0.24], ["irma", 0.45], ["pai", 0.66], ["mae", 0.88]];
    return cam(c, ceu("madrugada"), 0.08) + cam(c, estrelas(t, 70, 900), 0.1) + cam(c, clarao(540, 1100, 1000, 0.9) + `<g transform="rotate(${n1(-10 + 20 * t / d)} 540 1900)"><circle cx="540" cy="1900" r="790" fill="#4f9ad0"/><path d="M120 1240 Q300 1130 440 1200 Q470 1300 330 1380 Q180 1420 120 1240Z M620 1150 Q780 1140 900 1260 Q880 1420 740 1370 Q620 1290 620 1150Z M-150 1600 Q0 1480 130 1560 Q160 1720 -60 1760Z M1000 1420 Q1160 1460 1220 1600 Q1120 1720 1010 1600Z" fill="#7cbf5a"/>${l.map(([n, a], i) => `<g transform="rotate(${n1(a * 48)} 540 1900)">${quem(n, 540, 1118, 1.35, t, { pose: "deMaos15", cara: "riso", olhar: i % 2 ? 0.6 : -0.6, k: i * 1.3 })}</g>`).join("")}</g>`);
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q15(4, 12, "como eu vos amei.", (t, d) => {
    const c = zum(t, d, 1.04, 1.18, 540, Y);
    return deserto(c, t, "tarde") + cam(c, clarao(520, 900, 560, 0.8) + J(370, 1235, 2.35, t, { pose: "ombro15", cara: "feliz", olhar: 0.7, cima: -0.2 }) + P("homem", 700, 1240, 2.15, t, { dir: -1, pose: "ora", cara: [[0, "triste"], [0.7, "riso"]], olhar: 0.7, cima: 0.3, lagrima: 1, roupa: { tunica: "#a99b8a", manto: "#8f8274", faixa: "#6f6254" } }));
  }, { tr: "luz", pausa: 0.5 }),
  Q15(5, 13, "Ninguém tem amor maior do que este:", (t, d) => {
    const c = zum(t, d, 1.02, 1.16, 540, Y);
    return cam(c, ceu("tarde"), 0.08) + cam(c, clarao(540, 900, 900, 0.9), 0.3) + cam(c, calvario(980, 1090, 0.42, "#7d4a4c") + monte(1080, 40, 1, "#9a5f55"), 0.6) + cam(c, `<path d="M-900 1130 Q300 1090 2100 1140 V2400 H-900Z" fill="#7d4a4c"/>` + J(400, 1240, 2.5, t, { pose: "peito", fala: 1, cara: [[0, "feliz"], [1.3, "serio"]], olhar: [[0, 0], [1.3, 0.7]] }));
  }, { tr: "funde", musica: "noite", som: [[0, "vento"]] }),
  Q15(5, 13, "dar a própria vida", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1, 1.12, 540, LARGO ? 820 : 800);
    return cam(c, ceu("madrugada"), 0.08) + clarao(540, 640, 1100, 0.6 + 0.4 * u) + raios(540, 640, 1600, t, 34, 0.5 * u) + cam(c, `<path d="M-900 1180 Q240 1120 540 990 Q840 1120 2100 1180 V2400 H-900Z" fill="#4a3a62"/>` + g(540, 1020, 1.9, cruz(1, "#5a3b3a", "#4a2c30")) + clarao(540, 660, 420, 0.8));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  Q15(5, 13, "pelos seus amigos.", (t, d) => {
    const c = zum(t, d, 1.03, 1.12, 540, Y);
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 560, 1100, 1) + raios(540, 560, 1600, t, 34, 0.45) + cam(c, `<path d="M-900 1160 Q300 1110 2100 1160 V2400 H-900Z" fill="#c98f4a"/>` + g(540, 1020, 1.75, cruz(1, "#7a4b34", "#5a3524")) + G14(t, [["joao", 320, 1220, 1.95, { pose: "ora", cara: "feliz", cima: 0.8 }], ["pedro", 760, 1220, 1.95, { pose: "peito", cima: 0.8, lagrima: 1 }], ["irma", 110, 1235, 1.85, { pose: "ora", cara: "reza" }], ["frade", 970, 1235, 1.85, { pose: "ora", cima: 0.8 }], ["menina", 460, 1262, 1.85, { pose: "ora", cima: 0.8 }], ["menino2", 625, 1262, 1.85, { pose: "peito", cima: 0.8 }], ["mae", -110, 1235, 1.85, { pose: "peito", cima: 0.8 }], ["escriba", 1190, 1235, 1.85, { cima: 0.8 }]]));
  }, { tr: "luz", pausa: 0.8 }),
];
