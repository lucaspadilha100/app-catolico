// inclui: 1-pecas.js
const A1 = atosA(1);
const duplaA = (k, a, b, ga, gb, extra = () => "", o = {}) => (t, d) => {
  const c = [lerp(480, 600, ease(t / d)), o.y ?? 770, o.z ?? 1.08];
  return quartoA(k, o)(c, t) + cam(c, extra(t, 0) + turmaA(t, [[a[0], a[2], 1275, 2.45, { dir: 1, ...a[3] }], ...(b ? [[b[0], b[2], 1275, 2.4, { dir: -1, ...b[3] }]] : []), ...(o.fundo ?? [])]) + extra(t, 1) + nomeA(a[1], ga, 520, t, 0.1) + (b ? nomeA(b[1], gb, 520, t, 0.55) : ""));
};
const rezamA = (t, l, f = {}) => turmaA(t, l, (i) => ({ cara: "reza", pose: varia(i, ["ora", "ora", "noPeito"]), olhar: 0.1, inclina: i % 2 ? 4 : -3, ...f }));
const planos = [
  A1("12a", "Então os apóstolos voltaram para Jerusalém,", (t, d) => {
    const c = [lerp(440, 640, ease(t / d)), 790, 1.05];
    return olivalA("dia", { x: 1350, z: 0.7, trilha: 1 })(c, t) + cam(c, andaA(t, [["pedro", 640, 1245, 2.15, { cara: "riso" }], ["joao", 390, 1260, 2.15, { cara: "riso", pose: "alegria" }], ["tiago", 130, 1245, 2.05], ["andre", -130, 1255, 2.05, { cara: "riso" }], ["mateus", 900, 1250, 2.1, { cara: "riso" }]], 52) + g(1150 + t * 50, 1270, 1.2, caoA(t, 0, { anda: 1, lingua: 1 })));
  }, { tr: "luz", musica: "caminho", som: [[0.1, "passos"], [0.8, "passos"], [1.2, "risada"]] }),
  A1("12a", "do monte chamado das Oliveiras.", (t, d) => {
    const c = zum(t, d, 1, 1.06), u = t / d;
    return cam(c, ceu("dia"), 0.08) + cam(c, nuvensA(t, "dia"), 0.15) + cam(c, g(980, 1010, 0.8, jerusA("dia")), 0.45) + cam(c, `<path d="M-1300 520 Q-300 560 300 860 Q800 1090 2300 1110 V2400 H-1300Z" fill="#93bb62"/><path d="M-1300 640 Q-330 660 240 940 Q760 1170 2300 1180 V1290 Q700 1290 130 1040 Q-420 790 -1300 770Z" fill="#efdcaa"/>` + [[-330, 640, 1.3, 1], [60, 780, 1, 2], [-90, 1230, 1.7, 3], [1200, 1130, 1.2, 4], [660, 1070, 0.8, 5]].map(([x, y, s, k]) => g(x, y, s, oliveira15(t, k, OLIVA_A.dia))).join("") + [["pedro", 0.62], ["joao", 0.52], ["andre", 0.42], ["tome", 0.33], ["mateus", 0.24], ["tiago", 0.15], ["judasTadeu", 0.06], ["filipeApostolo", -0.02]].map(([n, q]) => { const v = q + u * 0.13, x = lerp(-420, 1150, v), y = 700 + 545 * Math.pow(cl(v * 1.05), 1.0) - 26 * S(v * 3.1); return at(n, x, y, lerp(0.95, 1.5, v), t, { anda: "anda", cara: "riso" }); }).reverse().join(""));
  }, { tr: "funde", som: [[0.2, "passaros"], [0.9, "passos"]] }),
  A1("12a", "Esse monte fica perto da cidade,", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 540, 820);
    return cam(c, ceu("tarde"), 0.08) + cam(c, clarao(860, 520, 520, 0.9) + nuvensA(t, "tarde"), 0.15) + cam(c, g(540, 1030, 1.15, jerusA("tarde", 1)), 0.6) + cam(c, `<path d="M-1300 1060 H2400 V2400 H-1300Z" fill="${CHAO_A.tarde[0]}"/><path d="M400 1062 H680 Q760 1200 1160 2400 H-80 Q320 1200 400 1062Z" fill="${CHAO_A.tarde[2]}"/>` + g(-300, 1160, 1.6, oliveira15(t, 1, OLIVA_A.tarde)) + g(1380, 1160, 1.6, oliveira15(t, 3, OLIVA_A.tarde)) + vezes(11, (i) => gentA(330 + (i % 4) * 130 + (i % 3) * 20, 1130 + Math.floor(i / 4) * 80 - t * 9, 1.2 + Math.floor(i / 4) * 0.26, i * 3 + 1, t)) + g(150 + t * 14, 1230, 1.3, jumento(t, 1)));
  }, { som: [[0.2, "vento"]] }),
  A1("12a", "à distância que se podia caminhar num sábado.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 900), u = ease(t / 0.9);
    return quartoA(3, { noite: 1, breu: 0.45, velas: [] })(c, t) + cam(c, clarao(540, 960, 620, 0.9) + turmaA(t, [["avo1", 230, 1190, 2.15, { pose: "cobre", cara: "reza" }], ["avoh", 780, 1190, 2.15, { pose: "ora", cara: "reza" }], ["menina", -110, 1200, 2.1, { cara: "surpresa", pose: "maos" }], ["menino", 1190, 1200, 2.1, { pose: "maos" }]]) + g(540, 1170, 1.15, mesaDePao(430, g(-110, -24, 1.3, vela15(t, u)) + g(110, -24, 1.3, vela15(t + 2, u)) + g(0, -46, 1.1, pao(1)))));
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  A1("13a", "Entraram numa casa e subiram ao quarto de cima,", (t, d) => {
    const c = [lerp(500, 600, ease(t / d)), 790, 1.04];
    return sobradoA("tarde", { luz: 1 })(c, t) + cam(c, [["pedro", 0.95], ["joao", 0.76], ["tiago", 0.57], ["andre", 0.38], ["filipeApostolo", 0.19], ["tome", 0]].map(([n, q]) => { const v = q - 0.24 + (t / d) * 0.24, [x, y] = v < 0 ? [-20 + v * 900, 1192] : subidaA(v); return v > 1 ? "" : at(n, x, y, 1.02, t, { anda: "anda", cara: "riso" }); }).join("") + turmaA(t, [["moca1", 960, 1235, 1.75, { pose: "acena", cara: "riso", dir: -1, olhar: 0.5, cima: 0.4 }]]) + g(690, 1230, 1.1, gatoA(t, 1, { cima: 0.8 })));
  }, { tr: "luz", som: [[0.1, "passos"], [0.9, "passos"], [1.6, "porta"]] }),
  A1("13a", "onde costumavam ficar. Eram Pedro e João,", duplaA(0, ["pedro", "Pedro", 300, { pose: "lampada", mao: g(6, -4, 1, lamparina(1)), cara: "riso", olhar: 0.5 }], ["joao", "João", 790, { pose: "abraca", cara: "riso", olhar: 0.6 }], 300, 790, (t, z) => z ? g(660, 985, 1.4, `<rect x="-90" y="-34" width="180" height="68" rx="30" fill="#c9743f"/><path d="M-50 -34 V34 M0 -34 V34 M50 -34 V34" stroke="${OURO}" stroke-width="11"/>`) : "", { fundo: [["avo1", 1260, 1225, 2.05, { pose: "acena", cara: "riso" }]] }), { tr: "luz", som: [[0.3, "passos"]] }),
  A1("13a", "Tiago e André,", duplaA(2, ["tiago", "Tiago", 300, { pose: "estende", cara: "serio", olhar: 0.6 }], ["andre", "André", 790, { pose: "estende", cara: "riso", olhar: 0.6 }], 300, 790, (t, z) => z ? g(545, 1010 + S(t * 8) * 6, 2.1, jarro("#b5653f", 1)) : ""), { tr: "desliza", som: [[0.3, "agua"]] }),
  A1("13a", "Filipe e Tomé,", duplaA(1, ["filipeApostolo", "Filipe", 290, { pose: "oferece", mao: g(0, -14, 0.95, pao(1)), cara: "riso", olhar: 0.6 }], ["tome", "Tomé", 800, { pose: [[0, "queixo"], [0.8, "peito"]], cara: [[0, "serio"], [0.9, "riso"]], olhar: 0.7 }], 290, 800, () => "", { z: 1.2, y: 800 }), { tr: "desliza", som: [[0.8, "risada"]] }),
  A1("13a", "Bartolomeu e Mateus,", duplaA(3, ["bartolomeu", "Bartolomeu", 320, { pose: "queixo", cara: "surpresa", olhar: 0.7, cima: -0.3 }], ["mateus", "Mateus", 790, { pose: "escreve", cara: "feliz", olhar: 0.3, cima: -0.6 }], 290, 790, (t, z) => z ? g(735, 1062, 0.72, rolo(t, 1, 1, 6)) + g(712 + S(t * 9) * 12, 1050, 0.62, penaA) + g(1010, 1090, 1.3, lamparina(t)) + g(1010, 1180, 1, `<path d="M-60 90 V-60 H60 V90" stroke="#6b4426" stroke-width="18" fill="none"/>`) : "", { noite: 1, breu: 0.35 }), { tr: "desliza", som: [[0.2, "papel"]] }),
  A1("13a", "Tiago, filho de Alfeu,", duplaA(2, ["tiagoAlfeu", "Tiago", 500, { pose: "segura", cara: "riso", olhar: [[0, -0.4], [0.7, 0.5]], mao: g(-6, 20, 1, `<g transform="rotate(12)"><path d="M0 -150 V120" stroke="#8a5a34" stroke-width="12" stroke-linecap="round"/><path d="M-34 176 L-16 112 H16 L34 176Z" fill="#d9b060"/><path d="M-18 172 L-8 122 M0 174 V122 M18 172 L8 122" stroke="#a8803a" stroke-width="5"/></g>`) }], null, 500, 0, (t, z) => z ? poeira(t, 14, "#e8cfa0") + g(900 + t * 22, 1270, 1, passaroA(t, 1)) : ""), { tr: "desliza", som: [[0.2, "vento"]] }),
  A1("13a", "Simão, o Zelote,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 760);
    return ret("#d9b98a") + cam(c, `<rect x="-900" y="-400" width="2900" height="1560" fill="#e2c496"/><clipPath id="jan-b"><path d="M330 900 V480 Q620 250 910 480 V900Z"/></clipPath><g clip-path="url(#jan-b)">${ceu("tarde")}${g(640, 930, 0.6, jerusA("tarde", 1))}${bando(500 + t * 70, 520, t, 4)}</g><path d="M330 900 V480 Q620 250 910 480 V900Z" fill="none" stroke="#8a5a34" stroke-width="24"/><path d="M296 908 H944" stroke="#8a5a34" stroke-width="32" stroke-linecap="round"/><path d="M-1200 1140 H2300 V2400 H-1200Z" fill="#a9764a"/>` + potesA([[-300, 1150, 1.4, "#b5653f"], [1290, 1150, 1.3, "#5f9fb0"]]) + turmaA(t, [["simaoZelote", 420, 1290, 2.6, { pose: "estende", cara: "serio", olhar: [[0, 0.7], [1, 0.3]] }]]) + nomeA("Simão", 300, 500, t, 0.1));
  }, { tr: "desliza", som: [[0.2, "vento"]] }),
  A1("13a", "e Judas, irmão de Tiago.", duplaA(0, ["judasTadeu", "Judas Tadeu", 420, { pose: "estende", cara: "riso", olhar: 0.7 }], null, 440, 0, (t, z) => z ? g(420 + 142 * 2.45, 1275 - 128 * 2.45, 1.1, passaroA(t, 0)) + g(930, 1180, 1.1, cesto(g(0, -36, 0.8, pao()))) + g(960, 1105, 1, passaroA(t, 2, "#6a8fb0")) : "", { fundo: [["tiagoAlfeu", -200, 1240, 2.1, { cara: "riso" }], ["menina", 1240, 1260, 2.1, { pose: "maos", cara: "riso" }]] }), { tr: "desliza", som: [[0.2, "passaros"]] }),
  A1("14a", "Todos eles, unidos, perseveravam na oração,", (t, d) => {
    const c = [540, 800, lerp(1.1, 1, ease(t / d))];
    return quartoA(1, { noite: 1, breu: 0.3 })(c, t) + cam(c, clarao(540, 900, 700, 0.8) + rezamA(t, [["tome", 290, 1120, 1.7], ["bartolomeu", 540, 1110, 1.7], ["mateus", 790, 1120, 1.7], ["tiagoAlfeu", 40, 1115, 1.7], ["judasTadeu", 1040, 1115, 1.7], ["filipeApostolo", -210, 1110, 1.7], ["simaoZelote", 1290, 1110, 1.7]]) + rezamA(t, [["andre", 130, 1280, 2], ["pedro", 410, 1300, 2.1], ["joao", 690, 1300, 2.1], ["tiago", 960, 1280, 2]]) + [[270, 1], [820, 2]].map(([x, k]) => g(x, 1330, 0.9, lamparina(t + k))).join(""));
  }, { tr: "luz", musica: "noite", som: [[0.3, "coro"]] }),
  A1("14a", "com as mulheres,", (t, d) => {
    const c = [lerp(480, 600, ease(t / d)), 780, 1.07];
    return quartoA(2, { noite: 1, breu: 0.3 })(c, t) + cam(c, clarao(540, 900, 560, 0.8) + rezamA(t, [["dama0", 330, 1270, 2.35], ["dama1", 700, 1280, 2.35], ["dama2", 1040, 1260, 2.2], ["avo1", 0, 1260, 2.2], ["moca1", -290, 1250, 2.1], ["moca2", 1340, 1250, 2.1]]));
  }, { tr: "funde" }),
  A1("14a", "com Maria, Mãe de Jesus,", (t, d) => {
    const c = zum(t, d, 1, 1.09, 540, 780);
    return quartoA(0, { noite: 1, breu: 0.3 })(c, t) + cam(c, doAlto(t, 540, 0.75) + clarao(540, 860, 620, 0.8) + rezamA(t, [["joao", 160, 1290, 2.1], ["dama0", 920, 1290, 2.1], ["pedro", -130, 1270, 2], ["dama1", 1210, 1270, 2]]) + P("maria", 540, 1290, 2.75, t, { k: 2.3, cara: "reza", pose: "ora", cima: 0.3 }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  A1("14a", "e com os irmãos dele.", (t, d) => {
    const c = [lerp(600, 480, ease(t / d)), 780, 1.07];
    return quartoA(3, { noite: 1, breu: 0.3 })(c, t) + cam(c, clarao(540, 900, 520, 0.8) + rezamA(t, [["parente1", 230, 1270, 2.3], ["parente2", 560, 1285, 2.35], ["parente3", 880, 1270, 2.3], ["tiagoAlfeu", -120, 1255, 2.1], ["avoh", 1210, 1255, 2.1]]) + g(1090, 1310, 0.9, gatoA(t, 1, { dorme: 1 })));
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
];
