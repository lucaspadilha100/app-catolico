// inclui: 1-natanael.js
const estradaClara = `<path d="M-900 1130 Q200 1090 1000 1130 T2400 1110 V1250 Q1500 1230 700 1262 T-900 1270Z" fill="#efd9a0"/>`;
const PEC = DEITADO1() ? 0 : 330;
function DEITADO1() { return VISTA[0] !== 0; }
const capaJoao1 = (t, d, x0 = 540) => {
  const x = x0 > 600 ? x0 - 70 : x0;
  const c = [540, 760, lerp(1, 1.05, t / d)], v = sai((t - 0.3) / 1.4);
  return cam(c, ceu("ouro"), 0.08) + clarao(x, 720 + PEC, 1000, 1) + raios(x, 720 + PEC, 1500, t, 30, 0.6) + cam(c, monte(960 + PEC * 0.7, 40, 1, "#d9c070") + monte(1070 + PEC * 0.85, 24, 3, "#c4b465") + `<path d="M-1200 ${1180 + PEC} Q540 ${1140 + PEC} 2300 ${1180 + PEC} V2600 H-1200Z" fill="#a8b25a"/>`
    + vezes(10, (i) => g(-420 + i * 220, 1265 + PEC + (i % 2) * 40, 1, flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3])))
    + P("joao", x + 330, 1250 + PEC, 2.1, t, { dir: -1, pose: [[0, "maos"], [0.7, "peito"]], cara: "riso", olhar: 0.6, cima: 0.3, balanca: 0.4 })
    + (VISTA[0] && x > 600 ? "" : filipe(x - 345, 1250 + PEC, 1.95, t, { pose: [[0, "maos"], [0.8, "ora"]], cara: "riso", olhar: 0.6, cima: 0.3 }))
    + (VISTA[0] ? natanael(x + 560, 1260, 1.9, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.6, cima: 0.3 }) : "")
    + J1(x, 1290 + PEC, 2.85, t, { pose: [[0, "peito"], [0.6, "bencao"]], cara: "riso", olhar: [[0, 0], [2, -0.5], [3, 0.5], [4, 0]] })
    + g(x + 200, 1330 + PEC, 1.25, vira(ovelha(t))))
    + g(lerp(x + 560, x + 330, v), lerp(330, 480, v) + PEC * 1.05 + S(t * 3) * 10, 1.15, ave(t * 0.8, "#fffdf5"));
};
const planos = [
  { d: (t, d, x) => capaJoao1(t, d, x) },
  { d: (t, d) => { const u = t / d, c = [540, lerp(700, 790, u), lerp(1, 1.08, u)]; return deserto(c, t, "madrugada") + clarao(860, lerp(1000, 760, u), 700, 0.9) + `<circle cx="860" cy="${n1(lerp(1000, 760, u))}" r="90" fill="#ffe9ae"/>` + cam(c, monte(1110, 26, 2, "#d99a62") + g(120, 1190, 1.3, palmeira(t)) + g(1290, 1200, 1.2, palmeira(t, 3)) + g(-280, 1210, 1.3, pedra()) + g(lerp(1150, 420, u), 1230, 1.3, vira(cabra(t, 0, { anda: 1 }))) + g(lerp(1330, 600, u), 1250, 0.8, vira(cabra(t, 2, { anda: 1 })))) + bando(160 + 480 * u, 460, t, 5, "#6a4a5a"); } },
  { d: (t, d) => { const u = t / d, c = [lerp(420, 640, u), 780, 1.04]; return jordao(c, t, "dia") + cam(c, [0, 1, 2].map((i) => { const v = (u * 1.4 + i * 0.36) % 1; return g(120 + i * 380 + 240 * v, 1130 - 260 * S(PI * v), 1.2, peixe(1, ["#ff9b54", "#7fd0c9", "#f59ac0"][i]), -48 + 96 * v); }).join("") + P("menino2", 300, 1250 + salto(t % 0.7, 0, 60, 0.5), 2.3, t, { pose: "aponta", cara: "riso", olhar: 0.7 }) + P("menina", 520, 1260, 2.2, t, { pose: "alegria", cara: "riso", olhar: 0.6 }) + g(860, 1250, 1.6, vira(ovelha(t * 2)))) + bando(200 + 560 * u, 420, t, 5, "#fff"); } },
  { d: (t, d) => { const c = [540, lerp(860, 740, t / d), lerp(1.12, 1, t / d)]; return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 100, 950), 0.12) + `<circle cx="830" cy="420" r="82" fill="#fdf3cf"/>` + clarao(830, 420, 420, 0.4) + cam(c, monte(960, 50, 1, "#26345f") + monte(1050, 30, 3, "#2f3c68") + `<path d="M-1200 1130 Q540 1090 2300 1130 V2500 H-1200Z" fill="#3a4270"/>` + g(560, 1190, 1.7, casa(260, 270, "#7a7398", { luz: 1 })) + clarao(560, 1060, 420, 0.7) + g(250, 1240, 1.3, ovelha(t * 0.4)) + g(150, 1262, 1.1, ovelha(t * 0.4, 2)) + g(1000, 1200, 1.2, arvore(t, 1, "#35557a", "#2b4668")) + g(-260, 1190, 1.3, arvore(t, 3, "#35557a", "#2b4668")) + g(1330, 1190, 1, casa(220, 230, "#6a6590", { luz: 0.6 }))); } },
  { d: (t, d) => { const u = t / d, x = lerp(300, 720, u), c = [x + 40, 780, 1.02]; return campo(c, t, "madrugada") + cam(c, clarao(x + 900, 700, 700, 0.8) + emFila(t, x + 60, 1210, 1.6, ["pedro", "andre", "joao"], 165) + J1(x + 60, 1215, 1.75, t, { anda: "anda", cara: "riso", olhar: [[0, 0.5], [1, -0.6], [2, 0.5]] }) + g(x - 560, 1285, 1.1, cabra(t, 0, { anda: 1 }))) + bando(140 + 520 * u, 430, t, 5, "#fff"); } },
];
