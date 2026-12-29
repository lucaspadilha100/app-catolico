// inclui: 14-pecas.js
const nevoa = (t, o = 0.7) => op(o, vezes(9, (i) => nuvem(-900 + ((i * 330 + t * (30 + i * 6)) % 2700), 940 + (i % 3) * 110, 2.2, 0.55, "#dfe3ea")));
const encruzilhada = (c, t) => campo(c, t, "tempestade", { semFlor: 1, nuvem: "#8b95a3" }) + cam(c, [[-160, -1], [540, 0], [1240, 1]].map(([x, l]) => `<path d="M${x - 24} 1108 Q${540 + l * 230} 1150 ${540 - 190} 1330 V2400 H${540 + 190} V1330 Q${540 + l * 330} 1180 ${x + 24} 1108Z" fill="#8d9496"/>`).join("") + g(850, 1165, 1.35, `<path d="M0 6 V-250" stroke="#5a4534" stroke-width="20" stroke-linecap="round"/><path d="M-10 -232 H100 L136 -204 L100 -176 H-10Z M10 -166 H-100 L-136 -138 L-100 -110 H10Z" fill="#8a6a4c" stroke="#5a4534" stroke-width="6"/>`));
const planos = [
  Q14(1, 5, "Tomé lhe disse:", (t, d) => {
    const c = zum(t, d, 1.05, 1.22, 600, LARGO ? 850 : 810);
    return cenaculo(c, t) + cam(c, clarao(600, 860, 620, 0.7) + G14(t, [["mateus", 60, 1195, 1.8], ["filipe", 1080, 1195, 1.8], ["J", 300, 1230, 2.2, { olhar: 0.7 }], ["tome", 720, lerp(1290, 1235, ease(t / 0.5)), 2.25, { pose: [[0, "maos"], [0.5, "abre14"]], fala: [[0, 0], [0.6, 1]], cara: "triste", olhar: 0.7 }]]) + toalha(1120, servida(t, 1120)));
  }, { tr: "funde" }),
  Q14(2, 5, "“Senhor, não sabemos para onde vais.", (t, d) => {
    const c = zum(t, d, 1, 1.12, 540, LARGO ? 850 : 830);
    return encruzilhada(c, t) + cam(c, ap("tome", 450, 1240, 2.25, t, { pose: [[0, "testa"], [1.3, "abre14"]], cara: "triste", olhar: S(t * 2.6), dir: 1, fala: 1 })) + nevoa(t, 0.5);
  }, { tr: "luz", som: [[0, "vento"]] }),
  Q14(2, 5, "Como podemos saber o caminho?”", (t, d) => {
    const x = chaves(t, [[0, 260], [0.9, 620], [1.7, 330], [d, 480]])[0], dir = t < 0.9 ? 1 : t < 1.7 ? -1 : 1, c = [540, LARGO ? 850 : 830, 1.1];
    return encruzilhada(c, t) + cam(c, ap("tome", x, 1240, 2.2, t, { anda: "corre", dir, cara: "surpresa", olhar: 0.7, pose: "abre14" })) + nevoa(t + 4, 0.5);
  }, { som: [[0.1, "passos"]] }),
  Q14(3, 6, "Jesus lhe respondeu:", (t, d) => {
    const c = zum(t, d, 1.05, 1.2, 540, LARGO ? 850 : 810);
    return cenaculo(c, t) + cam(c, clarao(420, 860, 640, 0.9) + G14(t, [["andre", 60, 1195, 1.75, { cima: 0.2 }], ["tadeu", 1060, 1195, 1.75], ["J", 390, 1235, 2.35, { pose: [[0, "maos"], [0.3, "sobre14"]], fala: [[0, 0], [0.7, 1]], olhar: 0.7 }], ["tome", 720, 1245, 2.15, { cara: "triste", cima: 0.3 }]]));
  }, { tr: "funde" }),
  Q14(4, 6, "“Eu sou o caminho,", (t, d) => {
    const u = ease(t / 1.1), c = zum(t, d, 1, 1.14, 540, LARGO ? 900 : 830);
    return campo(c, t, "madrugada", { luz: 1, semArvore: 1 }) + op(u, cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 940, 900, 1) + raios(540, 940, 1300, t, 30, 0.5), 0.4) + cam(c, monte(1050, 40, 1, "#e0a955"), 0.6) + cam(c, `<path d="M-900 1130 Q200 1094 900 1126 T2300 1120 V2400 H-900Z" fill="#c9913f"/>`)) + cam(c, viaDeLuz(540, 1092, 0.4 + 0.6 * u) + clarao(540, 840, 520, 0.9) + J(540, 1235, 2.35, t, { pose: [[0, "maos"], [0.3, "acolhe"]], fala: 1, cara: "feliz", olhar: 0 })) + op(1 - u, nevoa(t, 0.9));
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"]] }),
  Q14(4, 6, "a verdade", (t, d) => {
    const u = ease(t / 0.45), c = zum(t, d, 1.05, 1.15, 540, LARGO ? 850 : 810), l = [["homem", 60], ["mulher", 210], ["idoso", 880], ["menina", 1010], ["jovem", -110], ["mae", 1190]];
    return cam(c, ceu("noite"), 0.1) + cam(c, `<path d="M-900 1130 Q300 1090 2100 1130 V2400 H-900Z" fill="#2a3560"/>` + op(u, clarao(540, 860, 900, 1) + raios(540, 700, 1000, t, 30, 0.35)) + l.map(([n, x], i) => { const q = 0.1 + Math.abs(x - 540) / 2600; return quem(n, x, 1215, 1.75, t, { dir: x < 540 ? 1 : -1, pose: [[0, "maos"], [q, i % 2 ? "peito" : "ora"]], cara: [[0, "triste"], [q, "feliz"]], olhar: 0.6, cima: [[0, -0.6], [q, 0.3]], k: i }); }).join("") + multiplica("#1a2250", 0.7 * (1 - u)) + J(540, 1235, 2.35, t, { pose: "calice", mao: g(0, 34, 0.7, chama(t)), cara: "feliz", fala: 1, olhar: 0 }));
  }),
  Q14(4, 6, "e a vida.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 850 : 830), u = t / (d * 0.75);
    return deserto(c, t, "dia") + op(ease(u), cam(c, `<path d="M-900 1130 Q200 1094 900 1126 T2300 1120 V2400 H-900Z" fill="#7fbf62"/>`)) + cam(c, clarao(540, 880, 700, 0.8) + vezes(26, (i) => { const x = 540 + (i % 2 ? 1 : -1) * (150 + i * 34), q = pop(u, i * 0.03, 0.25); return q <= 0 ? "" : g(x, 1190 + sem(i) * 80, (0.9 + sem(i + 3) * 0.6) * q, flor(t, i, ["#ff8fa6", "#fff1a0", "#fff", "#ffb06a", "#b9a2ff"][i % 5])); }) + g(170, 1160, 1.2 * pop(u, 0.2, 0.5), arvore(t, 1)) + g(960, 1160, 1.3 * pop(u, 0.35, 0.5), arvore(t, 2)) + J(540, 1240, 2.35, t, { pose: [[0, "peito"], [0.3, "abre14"]], cara: "riso", fala: 1, olhar: 0 }) + g(150 + t * 24, 640 + S(t * 4) * 30, 1.3, borboleta(t)) + g(930 - t * 24, 560 + S(t * 3) * 40, 1.2, borboleta(t + 1, "#ffd35c")));
  }, { som: [[0, "passaros"]], pausa: 0.6 }),
  Q14(5, 6, "Ninguém vem ao Pai", (t, d) => {
    const c = chaves(t, [[0, LARGO ? 420 : 260, LARGO ? 850 : 830, 1.16], [d, LARGO ? 540 : 440, LARGO ? 850 : 820, 1]]);
    return abismo(c, t) + cam(c, G14(t, [["homem2", -170, 1080, 1.5], ["mulher", -40, 1085, 1.55, { pose: "ora", cima: 0.3 }], ["menino", 75, 1100, 1.6, { pose: "acena" }], ["idoso", 180, 1088, 1.6, { pose: "testa", cara: "triste" }]]));
  }, { tr: "luz", som: [[0, "vento"]] }),
  Q14(5, 6, "senão por mim.", (t, d) => {
    const u = ease(t / 0.8), c = zum(t, d, 1, 1.08, LARGO ? 540 : 480, LARGO ? 870 : 820), x = lerp(-120, 20, t / d);
    return abismo(c, t) + cam(c, clarao(540, 1060, 700, 0.9 * u) + g(lerp(-900, 0, u), 0, 1, `<path d="M742 1008 H822 L896 1196 H800Z" fill="#b98350"/><path d="M800 1196 H896 V1230 H800Z" fill="#6b4426"/><path d="M96 1076 H1010 L1030 1124 H60Z" fill="#b98350"/><path d="M60 1124 H1030 V1164 H60Z" fill="#7d4f2a"/><path d="M130 1092 H980 M110 1110 H990" stroke="#9a6538" stroke-width="5"/>`) + J(590, 1106, 1.75, t, { dir: -1, pose: "leva", fala: 1, cara: "feliz", olhar: 0.7 }) + G14(t, [["idoso", x + 340, 1100, 1.55, { anda: "anda", dir: 1, pose: "leva", cima: 0.2, cara: "riso" }], ["menino", x + 210, 1100, 1.55, { anda: "anda", dir: 1, pose: "acena", cara: "riso" }], ["mulher", x + 70, 1090, 1.55, { anda: "anda", dir: 1, pose: "peito" }], ["homem2", x - 90, 1085, 1.5, { anda: "anda", dir: 1 }]]));
  }, { som: [[0, "batida"], [0.5, "passos"]], pausa: 0.5 }),
  Q14(6, 7, "Se vós me conhecêsseis,", (t, d) => salaPerto(t) + clarao(540, 800, 900, 0.85) + J(540, 1450, lerp(3, 3.2, ease(t / d)), t, { pose: "peito", fala: 1, cara: "feliz", olhar: [[0, -0.6], [0.9, 0.4]] }), { tr: "funde" }),
  Q14(6, 7, "com certeza conheceríeis também o meu Pai.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 840 : 800), u = ease(t / 1.4);
    return jordao(c, t, "ouro") + feixe(540, -200, 540, 1240, 110, 420, 0.85) + clarao(540, 100, 900, 1) + raios(540, 100, 1300, t, 30, 0.45) + pombaDeLuz(t, 540, lerp(250, LARGO ? 330 : 420, u), 0.55) + cam(c, clarao(540, 860, 480, 0.8) + J(540, 1230, 2.2, t, { pose: "ora", cara: "feliz", olhar: 0, cima: 0.9 }) + P("joao", 830, 1225, 2, t, { dir: -1, pose: "ora", cara: "surpresa", olhar: 0.6, cima: 0.7 }) + `<path d="M-900 1165 Q200 1140 1000 1168 T2300 1150 V2400 H-900Z" fill="#4f9fc4" opacity=".78"/><path d="M380 1190 q80 -16 150 0 t160 0 M250 1230 q80 -16 150 0 t160 0 M700 1235 q80 -16 150 0" stroke="#d8f0fa" stroke-width="7" fill="none" opacity=".8"/>`);
  }, { tr: "luz", som: [[0, "agua"], [0.4, "coro"]] }),
  Q14(7, 7, "Mas desde agora o conheceis,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 850 : 810), u = ease(t / d);
    return cenaculo(c, t, { semLampada: 1, luz: 0.3 + 0.4 * u, janela: "madrugada" }) + cam(c, clarao(540, 860, 560, 0.8) + G14(t, [["filipe", -60, 1195, 1.75, { cima: 0.4 }], ["tome", 110, 1205, 1.85, { cima: 0.4, pose: "queixo14" }], ["joao", 290, 1235, 2.05, { cima: 0.4, pose: "ora" }], ["pedro", 800, 1235, 2.05, { cima: 0.4, pose: "peito" }], ["mateus", 970, 1205, 1.85, { cima: 0.4 }], ["simao", 1140, 1195, 1.75, { cima: 0.4 }], ["J", 540, 1230, 2.35, { pose: "acolhe", fala: 1, olhar: [[0, 0.5], [1.1, -0.5]] }]]));
  }, { tr: "funde" }),
  Q14(7, 7, "e já o vistes.”", (t, d) => {
    const c = zum(t, d, 1.04, 1.16, 540, LARGO ? 860 : 830);
    return campo(c, t, "ouro", { luz: 1 }) + cam(c, clarao(540, 860, 760, 1) + raios(540, 800, 900, t, 28, 0.4) + G14(t, [["mulher2", 40, 1200, 1.8, { cara: "riso" }], ["joao", 1040, 1200, 1.8, { pose: "peito" }], ["J", 540, 1215, 2.35, { pose: "acolhe", cima: -0.5, olhar: [[0, -0.6], [0.8, 0.6]] }], ["menino", 330, 1245, 2.05, { pose: "acena", cara: "riso", cima: 0.6 }], ["menina2", 750, 1245, 2.05, { pose: "alegria", cara: "riso", cima: 0.6 }], ["menina", 190, 1250, 1.95, { pose: "maos", cara: "riso", cima: 0.5 }], ["menino2", 890, 1250, 1.95, { pose: "peito", cara: "riso", cima: 0.5 }]]));
  }, { tr: "luz", som: [[0.1, "risada"]] }),
];
// o vale fundo, e do outro lado a luz
function abismo(c, t) {
  return cam(c, ceu("madrugada"), 0.08) + cam(c, clarao(1150, 640, 1100, 1) + raios(1150, 640, 1500, t, 32, 0.5), 0.5) + cam(c, monte(1180, 40, 1, "#54467c") + vezes(5, (i) => nuvem(-100 + i * 260 + S(t + i) * 20, 1230 + (i % 2) * 60, 1.8, 0.5, "#b7a6d4")), 0.6)
    + cam(c, `<path d="M-1500 1090 H150 Q240 1100 230 1160 L270 1330 L220 1520 L280 2400 H-1500Z" fill="#4a3f70"/><path d="M-1500 1090 H150 Q240 1100 230 1160 Q80 1120 -1500 1130Z" fill="#7d6aa6"/><path d="M930 1090 H2600 V2400 H830 L880 1500 L840 1320 L860 1150 Q860 1096 930 1090Z" fill="#b9853f"/><path d="M930 1090 H2600 V1130 Q1100 1118 860 1160 Q860 1096 930 1090Z" fill="#ffe0a0"/>` + g(1240, 1095, 1.1, morada(t, 150, 170, "#fff4d6", 0)) + g(1470, 1095, 1.2, morada(t, 150, 190, "#fde7bd", 1)) + g(1040, 1095, 0.9, arvore(t, 1, "#9fcf7a", "#83b862")));
}
