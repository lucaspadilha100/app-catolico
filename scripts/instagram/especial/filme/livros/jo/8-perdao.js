// inclui: 8-pecas.js
// a mulher aparece coberta pelo véu, de longe ou protegida pelo enquadramento, até Jesus falar com ela
const roda8 = (x) => [[0, x - 330, 1165, 1.75], [1, x + 330, 1165, 1.75], [2, x - 490, 1210, 1.9], [3, x + 490, 1210, 1.9]];
const PEDRAS = [[180, 1235, 1, 10], [330, 1290, 0.8, -20], [820, 1245, 1.05, 30], [930, 1300, 0.85, 0], [660, 1320, 0.7, 60], [-160, 1270, 1, 15], [1240, 1260, 1, -30], [-340, 1240, 0.8, 0], [1420, 1290, 0.9, 40]];

const planos = [
  V(1, 1, "Jesus foi para o monte das Oliveiras.", (t, d) => {
    const x = lerp(120, 420, t / d), c = [lerp(480, 560, t / d), 790, 1.04];
    return campo(c, t, "noite", { cidade: [300, 880, 0.62], luz: 1 }) + clarao(860, 380, 420, 0.45) + `<circle cx="860" cy="380" r="74" fill="#fdf3cf"/>` + cam(c, g(930, 1160, 2, oliveira(t, 1, OLIVA.noite)) + g(-300, 1170, 1.9, oliveira(t, 3, OLIVA.noite)) + clarao(x + 80, 960, 430, 0.75) + J(x, 1225, 2, t, { anda: "anda", pose: "lampada", mao: lanterna(t, 0.95), olhar: 0.6, cima: 0.2 }) + g(1340, 1190, 1.9, oliveira(t, 5, OLIVA.noite)) + g(760, 1250, 1.1, vira(ovelha(t * 0.5))));
  }, { tr: "funde", som: [[0.2, "vento"], [0.8, "passos"]] }),
  V(2, 2, "De manhã bem cedo,", (t, d) => {
    const u = ease(t / (d * 0.9)), c = [540, 760, lerp(1.12, 1.02, u)];
    return patio(c, t, "noite") + op(u, patio(c, t, "madrugada")) + sol(860, lerp(760, 470, u), 62, t) + multiplica("#5a5a9a", 0.35 * (1 - u)) + cam(c, g(260, 1180, 2.2, galo(t, 0, t > 0.7 ? 1 : 0)) + pedrasNoChao([[-220, 1270, 0.6, 0]]) + g(lerp(1200, 700, u), lerp(700, 480, u), 0.9, vira(ave(t, "#fff"))));
  }, { tr: "funde", som: [[0.5, "passaros"]] }),
  V(2, 2, "voltou ao Templo,", (t, d) => {
    const x = lerp(140, 520, t / d), c = [540, 790, 1.05];
    return patio(c, t, "madrugada") + clarao(860, 470, 560, 0.7) + cam(c, J(x, 1210, 2.2, t, { anda: "anda", olhar: 0.6, cara: "riso" }) + ap("pedro", x - 260, 1185, 1.9, t, { anda: "anda", olhar: 0.6 }) + ap("joao", x - 430, 1205, 1.85, t, { anda: "anda", olhar: 0.5 }) + vezes(5, (i) => { const v = cl((t - 0.3 - i * 0.1) / 1); return g(x + 170 + i * 60 + 160 * v, 1215 + (i % 2) * 34 - 620 * v, 1, v > 0 && v < 1 ? ave(t, "#fff", i) : v >= 1 ? "" : pomba(t, i)); }));
  }, { som: [[0.2, "passos"], [0.7, "passaros"]] }),
  V(2, 2, "e todo o povo foi até ele.", (t, d) => {
    const u = sai(t / (d * 0.8)), c = zum(t, d, 0.98, 1.06);
    return patio(c, t, "ouro") + cam(c, plateia(t, 1050, 1090, { olhar: 0 }) + clarao(540, 840, 520, 0.7) + J(540, 1180, 2.25, t, { pose: "abre", cara: "riso", olhar: S(t * 2) * 0.5 }) + G(t, [["avo", lerp(-260, 150, u), 1200, 1.9, { anda: "anda" }], ["rute", lerp(-460, -80, u), 1230, 1.9, { anda: "anda", cara: "riso" }], ["ze", lerp(1380, 930, u), 1205, 1.95, { anda: "anda" }], ["tia", lerp(1580, 1150, u), 1235, 1.9, { anda: "anda", cara: "riso" }], ["menino", lerp(-120, 320, u), 1260, 2, { anda: "corre", cara: "riso" }], ["menina2", lerp(1240, 770, u), 1265, 2, { anda: "corre", cara: "riso" }]]));
  }, { tr: "funde", som: [[0.1, "passos"], [0.6, "risada"]] }),
  V(2, 2, "Jesus se sentou e começou a ensinar.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 830);
    return patio(c, t, "ouro") + cam(c, G(t, [["ze", 60, 1130, 1.7, { cima: 0.1 }], ["rute", 1020, 1130, 1.7, { cara: "riso" }], ["tia", -130, 1160, 1.8], ["avo", 1210, 1160, 1.8]]) + `<rect x="330" y="1078" width="420" height="104" rx="8" fill="#e6cf9c"/><rect x="310" y="1060" width="460" height="28" rx="8" fill="#fff3d2"/><rect x="230" y="1160" width="620" height="60" rx="8" fill="#dcc188"/>` + clarao(540, 830, 480, 0.7) + baixo("jesus", 540, 1160, 2.3, t, { pose: "prega", fala: 1, cara: "feliz", olhar: [[0, -0.6], [d * 0.6, 0.6]], cima: -0.3 }) + baixo("menino", 210, 1265, 2.1, t, { pose: "prega", cara: "riso", olhar: 0.6, cima: 0.5 }) + baixo("menina", 870, 1265, 2.1, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6, cima: 0.5, k: 4 }) + g(690, 1290, 1.2, vira(pomba(t))));
  }, { som: [[0.3, "passaros"]] }),
  V(3, 3, "Os escribas e os fariseus trouxeram uma mulher", (t, d) => {
    const u = sai(t / (d * 0.9)), x = lerp(-420, 330, u), c = [540, 790, lerp(1, 1.06, t / d)], a = u < 0.95 ? "anda" : 0;
    return patio(c, t, "dia") + cam(c, G(t, [["menino", 850, 1140, 1.6, { pose: "maos", cara: "surpresa" }], ["avozinha", 1130, 1150, 1.8, { cara: "surpresa", pose: "boca" }], ["ze", 1300, 1160, 1.8, { cara: "surpresa" }]]) + J(790, 1190, 2.15, t, { dir: -1, pose: "maos", cara: "serio", olhar: 0.6 }) + ch(1, x + 200, 1150, 1.9, t, { anda: a, cara: "serio", olhar: 0.6 }) + perdoada(x, 1190, 1.8, t, { anda: a, pose: "guarda", cara: "triste", olhar: 0.2, cima: -0.8, inclina: 12 }) + G(t, [[0, x - 190, 1160, 1.95], [2, x - 470, 1180, 1.95], [3, x - 340, 1215, 1.95]].map(([q, a1, b, s]) => [q, a1, b, s, { anda: a, dir: 1, olhar: 0.7 }])));
  }, { tr: "desliza", musica: "tenso", som: [[0.1, "passos"], [0.6, "passos"], [1.2, "passos"]] }),
  V(3, 3, "que tinha sido apanhada em adultério", (t, d) => {
    const c = zum(t, d, 1.05, 1.14, 540, 800), q = S(t * 5) * 4;
    return cam(c, `<rect x="-900" y="-300" width="2900" height="3000" fill="#e8d6ae"/><g stroke="#d0b987" stroke-width="8" opacity=".8">${vezes(9, (i) => `<path d="M-900 ${260 + i * 150} H2000"/>`)}${vezes(12, (i) => `<path d="M${-700 + i * 230 + (i % 2) * 40} -300 V2400"/>`)}</g>`
      + sombraNoChao(540, 470, 2.4, boneco({ tipo: "mulher", pose: "guarda", inclina: 14, voa: 1 }, t), 0.42, "#4a3b5c", 0.95) + [[40, 1, 0], [1040, -1, 2], [-260, 1, 4], [1340, -1, 5]].map(([x, l, k], i) => sombraNoChao(x + l * 40 * ease(t / d), 420 + (i % 2) * 40, 2.6, `<g transform="scale(${l} 1)">${boneco({ tipo: "fariseu", pose: "aponta", voa: 1, k }, t)}</g>`, 0.3, "#4a3b5c", 0.95)).join("") + g(540 + q, 1190, 1.6, pomba(t)));
  }, { som: [[0.2, "sombra"]] }),
  V(3, 3, "e a puseram no meio de todos.", (t, d) => {
    const c = zum(t, d, 1.14, 0.98), u = ease(t / 0.8);
    return patio(c, t, "dia") + cam(c, plateia(t, 1040, 1070, { boca: "t" }) + G(t, roda8(540).map(([q, x, y, s]) => [q, lerp(540, x, u), y, s, { pose: "aponta", olhar: 0.7 }])) + clarao(540, 960, 320, 0.45) + perdoada(540, 1190, 1.7, t, { pose: "guarda", cara: "triste", cima: -0.9, olhar: [[0, -0.2], [d, 0.2]], inclina: 10 }));
  }, { som: [[0.4, "sombra"]] }),
  V(4, 4, "E disseram a Jesus: “Mestre,", (t, d) => patio([600, 760, 1.3], t, "dia") + J(850, 1440, 2.9, t, { dir: -1, pose: "maos", olhar: 0.7, cara: "serio" }) + ch(0, 300, 1450, 2.8, t, { pose: [[0, "peito"], [0.6, "oferece"]], fala: 1, cara: "serio", olhar: 0.7, tomba: 12 * S(cl(t / 0.9) * PI) })),
  V(4, 4, "esta mulher acaba de ser apanhada em adultério.", (t, d) => {
    const c = chaves(t, [[0, 430, 800, 1.1], [d, 660, 800, 1.16]]);
    return portico(c, t, "dia") + cam(c, ch(0, 60, 1190, 2.3, t, { pose: "aponta", fala: 1, cara: "serio", olhar: 0.7 }) + G(t, [["avozinha", 420, 1200, 2.2, { dir: -1, pose: [[0, "maos"], [d * 0.45, "peito"]], cara: "triste", cima: -0.5 }], ["menina", 610, 1265, 2.1, { dir: -1, pose: "abraco", cara: "surpresa", olhar: 0.5, cima: 0.4 }], ["rute", 850, 1195, 2.2, { dir: -1, pose: [[0, "maos"], [d * 0.55, "guarda"]], cara: "triste", olhar: [[0, 0.5], [d * 0.6, 0]], cima: [[0, 0], [d * 0.6, -0.8]] }], ["ze", 1090, 1210, 2.2, { dir: -1, pose: "ouvido", cara: "serio" }], ["tia", 1330, 1200, 2.1, { dir: -1, pose: "boca", cara: "surpresa" }]]));
  }, { som: [[0.4, "sombra"]] }),
  V(5, 5, "Na Lei, Moisés nos mandou", (t, d) => {
    const c = zum(t, d, 1.02, 1.12), u = ease(t / 0.6), lei = `<path d="M-74 70 V-60 Q-74 -96 -38 -96 Q-2 -96 -2 -60 V70Z M4 70 V-60 Q4 -96 40 -96 Q76 -96 76 -60 V70Z" fill="#b9b3ab"/>${vezes(5, (i) => `<path d="M-60 ${-50 + i * 24} H${-18 - (i % 2) * 10} M18 ${-50 + i * 24} H${60 - (i % 2) * 10}" stroke="#7f776d" stroke-width="7" stroke-linecap="round"/>`)}`;
    return deserto12(c, t, "tarde") + cam(c, plateia(t, 1090, 1130, { olhar: 0, boca: "a" }) + `<path d="M230 1200 Q300 980 540 960 Q790 980 850 1200 L980 1400 H100Z" fill="#9a6a52"/>` + clarao(540, 560, 620 * u, 0.9) + raios(540, 540, 900 * u, t, 24, 0.5) + P("moises", 540, 1140, 1.95, t, { pose: "ergue", cara: "serio", cima: 0.3 }) + g(540, 464, 1.45, lei));
  }, { tr: "luz", som: [[0.2, "trovao"]], larga: [540, 800, 0.86] }),
  V(5, 5, "apedrejar mulheres assim.", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 540, 900), u = ease((t - 0.3) / 0.8);
    return patio([540, 700, 1.5], t, "tarde") + multiplica("#7a5a7a", 0.25) + cam(c, pedrasNoChao([[300, 1160, 1.7, 0], [470, 1190, 1.9, 40], [640, 1165, 1.8, 10], [790, 1195, 1.6, -30], [390, 1110, 1.6, 20], [560, 1100, 1.8, -10], [715, 1105, 1.6, 50], [480, 1040, 1.5, 0], [630, 1035, 1.6, 30], [-200, 1190, 1.5, 9], [1250, 1190, 1.6, 0]]) + g(560, 970, 1.7, pedrinha(1, 12)) + op(0.5, recorte(maozona(560, lerp(520, 800, u), 78, 1.5, "#46588a", PELE[0]), "#2a2140")));
  }, { som: [[0.8, "batida"]] }),
  V(5, 5, "E tu, o que dizes?”", (t, d) => {
    const u = ease(t / d);
    return patio([540, 760, 1.35], t, "dia") + ch(2, 230, 1500 - 20 * u, 3, t, { cara: "serio", olhar: 0.6, cima: -0.1, tomba: 5 * u }) + ch(3, 860, 1500 - 20 * u, 3, t, { dir: -1, cara: "serio", olhar: 0.6, tomba: 5 * u }) + ch(1, 540, lerp(1540, 1500, u), 3.5, t, { cara: "serio", fala: [[0, 1], [d * 0.8, 0]], cima: -0.1, pose: "maos" }) + ch(4, -260, 1480, 2.9, t, { cara: "serio", olhar: 0.7 }) + ch(0, 1350, 1480, 2.9, t, { dir: -1, cara: "serio", olhar: 0.7 });
  }, { pausa: 0.8 }),
  V(6, 6, "Os judeus diziam isso para pôr Jesus à prova", (t, d) => {
    const c = chaves(t, [[0, 420, 790, 1.12], [d, 600, 790, 1.04]]), v = ease((t - 0.8) / 0.5);
    return portico(c, t, "dia") + cam(c, clarao(930, 820, 300, 0.5) + J(930, 1180, 1.8, t, { pose: "maos", olhar: 0, cara: "feliz" }) + coluna(560, 1200, 1000, 150, PAL.dia) + ch(3, lerp(540, 405, v), 1210, 2.15, t, { pose: "queixo", cara: "serio", olhar: 0.9, k: 5 }) + coluna(560, 1230, 1040, 176, PAL.dia) + ch(2, 110, 1225, 2.3, t, { pose: "cochicha", fala: 1, cara: "serio", olhar: 0.7 }) + ch(4, -220, 1210, 2.2, t, { pose: "ouvido", cara: "serio", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.2, "sombra"]] }),
  V(6, 6, "e ter de que acusá-lo.", (t, d) => {
    const c = zum(t, d, 1.05, 1.18, 540, 850), y = 1000 + S(t * 3) * 5;
    return portico(c, t, "dia") + cam(c, ch(4, 540, 1225, 2.8, t, { cara: "serio", olhar: [[0, 0.8], [d * 0.5, -0.8]], cima: 0.1, pose: "maos" }) + g(520, y, 0.72, pergaminho(1, 1, " ")) + `<circle cx="352" cy="${y + 6}" r="33" fill="${PELE[2]}"/><circle cx="690" cy="${y - 34}" r="33" fill="${PELE[2]}"/><path d="M676 ${y - 10} L${n1(610 + S(t * 9) * 8)} ${n1(y + 70)}" stroke="#7d5230" stroke-width="13" stroke-linecap="round"/><path d="M684 ${y - 26} Q720 ${y - 130} 790 ${y - 170} Q770 ${y - 80} 706 ${y - 18}Z" fill="#fff"/>`);
  }),
  V(7, 6, "Mas Jesus se inclinou", (t, d) => {
    const u = ease((t - 0.25) / 0.7), c = zum(t, d, 1, 1.08, 540, 850);
    return patio(c, t, "dia") + cam(c, G(t, [[2, 170, 1120, 1.7, { cara: [[0, "serio"], [0.9, "surpresa"]], cima: -0.6 }], [1, 920, 1120, 1.7, { cara: [[0, "serio"], [0.8, "surpresa"]], cima: -0.6 }], [3, -60, 1160, 1.8, { cara: "serio", cima: -0.4 }], [0, 1160, 1160, 1.8, { cara: "surpresa", cima: -0.4 }]]) + clarao(540, 1000, 480, 0.75) + baixo("jesus", 520, 1230, 2.5, t, { pose: [[0, "maos"], [0.4, "noChao"]], cara: "serio", olhar: [[0, 0], [0.7, 0.4]], cima: [[0, 0], [0.8, -0.9]], tomba: 13 * u, inclina: 6 * u }, lerp(4, 74, u)));
  }, { tr: "funde", musica: "sereno", som: [[0.4, "vento"]] }),
  V(7, 6, "e começou a escrever no chão com o dedo.", (t, d) => {
    const u = cl(t / d), l = cl(u * 3 % 1), i = Math.min(2, Math.floor(u * 3)), x = lerp(200, 780, u >= 1 ? 1 : l), y = [500, 690, 850][i] + S(t * 11) * 22;
    return poDoChao + clarao(520, 640, 700, 0.55) + escrito(u) + maoEscreve(x + 10, y + 6, 1.7) + vezes(6, (k) => { const v = (t * 1.4 + k / 6) % 1; return `<circle cx="${n1(x - 20 + (sem(k) - 0.5) * 70)}" cy="${n1(y + 20 - 40 * v)}" r="${n1(5 + 9 * v)}" fill="#f6e8c4" opacity="${(0.7 * (1 - v)).toFixed(2)}"/>`; });
  }, { som: [[0.2, "vento"]], pausa: 0.9 }),
  V(8, 7, "Como continuavam a perguntar,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 840);
    return patio(c, t, "dia") + cam(c, G(t, [[0, 190, 1140, 2, { pose: "aponta", fala: 1, cima: -0.5, tomba: 8 }], [1, 900, 1140, 2, { pose: "ombros", fala: 2, cima: -0.5, tomba: 8 }], [2, -90, 1180, 2, { pose: "conta", fala: 1, cima: -0.3 }], [4, 1180, 1180, 2, { pose: "aponta", fala: 1, cima: -0.3 }]]) + clarao(540, 1050, 380, 0.7) + baixo("jesus", 520, 1250, 2.1, t, { pose: "noChao", cara: "serio", cima: -0.9, olhar: 0.4, tomba: 12 }) + [0, 1, 2, 3].map((i) => pergunta([120, 940, 380, 700][i], [470, 440, 380, 400][i], 150, t, 0.15 + i * 0.35)).join(""));
  }, { som: [[0.2, "batida"], [0.9, "batida"]] }),
  V(8, 7, "Jesus se levantou e lhes disse:", (t, d) => {
    const u = ease((t - 0.1) / 0.7), c = zum(t, d, 1.06, 1.14, 540, 800);
    return patio(c, t, "dia") + clarao(540, 700, 700 * u, 0.6) + cam(c, G(t, [[2, 130, 1160, 1.95, { cara: [[0, "serio"], [0.6, "surpresa"]], pose: [[0, "aponta"], [0.6, "maos"]] }], [3, 960, 1160, 1.95, { cara: "serio" }], [1, -170, 1190, 1.9], [4, 1240, 1190, 1.9]]) + baixo("jesus", 540, 1210, 2.6, t, { pose: [[0, "noChao"], [0.3, "maos"]], cara: "feliz", olhar: 0, cima: [[0, -0.8], [0.6, 0]], fala: [[0, 0], [0.9, 1]], tomba: 10 * (1 - u) }, 74 * (1 - u) + 2));
  }, { som: [[0.2, "vento"]] }),
  V(9, 7, "“Quem de vós não tiver pecado", (t, d) => {
    const c = [lerp(120, 1000, ease(t / d)), 760, 1], b = (x) => t > (d * (x + 60)) / 1180;
    return cam([540 + (c[0] - 540) * 0.4, 760, 1.25], "") + patio([540 + (c[0] - 540) * 0.5, 760, 1.3], t, "dia") + cam(c, [[0, 0], [2, 330], [1, 660], [3, 990], [4, 1320], [4, -340]].map(([q, x], i) => ch(q, x, 1450, 2.7, t, { dir: 1, pose: b(x) ? "peito" : "segura", mao: b(x) ? "" : g(4, -8, 0.8, pedrinha(1)), cara: b(x) ? "triste" : "serio", olhar: b(x) ? 0 : -0.5, cima: b(x) ? -0.8 : 0, k: i * 2 + 1 })).join(""));
  }, { som: [[0.3, "sombra"]] }),
  V(9, 7, "atire a primeira pedra.”", (t, d) => {
    const u = ease((t - 0.7) / 0.8), tr = S(t * 24) * 3 * (1 - u);
    return patio([540, 760, 1.35], t, "dia") + J(880, 1440, 2.6, t, { dir: -1, pose: "maos", olhar: 0.8, cara: "triste" }) + ch(4, 370, 1530, 3.5, t, { pose: [[0, "mostra"], [0.8, "maos"]], cara: [[0, "serio"], [0.9, "triste"]], olhar: 0.6, cima: [[0, 0.4], [1.1, -0.9]] }) + g(lerp(735, 470, u) + tr, lerp(690, 1140, u), 1.8, pedrinha(1, tr * 3)) + (u > 0.6 ? `<circle cx="${n1(420)}" cy="1165" r="44" fill="${PELE[2]}"/><circle cx="530" cy="1168" r="44" fill="${PELE[2]}"/>` : `<circle cx="${n1(lerp(722, 480, u))}" cy="${n1(lerp(745, 1180, u))}" r="46" fill="${PELE[2]}"/>`);
  }, { pausa: 1 }),
  V(10, 8, "Depois se inclinou de novo", (t, d) => {
    const u = ease((t - 0.15) / 0.7), c = zum(t, d, 1.1, 1.16, 540, 860);
    return patio(c, t, "ouro") + cam(c, G(t, [[1, 90, 1130, 1.75, { cara: "triste", cima: -0.8, pose: "maos" }], [3, 990, 1130, 1.75, { cara: "triste", cima: -0.8, pose: "maos" }], [0, -160, 1160, 1.8, { cara: "triste", cima: -0.8 }], [2, 1240, 1160, 1.8, { cara: "serio", cima: -0.8 }]]) + clarao(540, 1000, 520, 0.8) + baixo("jesus", 560, 1235, 2.6, t, { dir: -1, pose: [[0, "maos"], [0.3, "noChao"]], cara: "feliz", olhar: 0.4, cima: [[0, 0], [0.7, -0.9]], tomba: 13 * u }, lerp(4, 74, u)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V(10, 8, "e continuou a escrever no chão.", (t, d) => {
    const u = cl(t / d), c = [540, lerp(700, 640, u), lerp(1.1, 1.24, u)], x = lerp(560, 800, u);
    return cam(c, poDoChao + escrito(0.72 + 0.28 * u) + clarao(520, 700, 600, 0.6) + maoEscreve(x, 850 + S(t * 10) * 24, 1.5) + [[90, 1], [-250, 1.1], [1180, 0.9]].map(([a, s], i) => sombraNoChao(a - 60 * u * (i < 2 ? 1 : -1), 260, 2 * s, boneco({ tipo: "fariseu", pose: "maos", voa: 1, k: i }, t), 0.2 * (1 - u * 0.8), "#4a3b5c", 0.9)).join(""));
  }, { pausa: 0.8, som: [[0.2, "vento"]] }),
  V(11, 9, "Quando ouviram isso,", (t, d) => {
    const c = zum(t, d, 1.06, 1.12, 540, 1020);
    return patio([540, 860, 1.6], t, "ouro") + cam(c, [[250, "#dccfa6", "#46588a"], [820, "#e6d3a2", "#7a3f5a"], [-220, "#d8d2e6", "#5f6b45"], [1290, "#efe3c8", "#3f7a78"]].map(([x, a, b], i) => `<path d="M${x - 170} 1230 Q${x - 150} 640 ${x - 100} 300 H${x + 100} Q${x + 150} 640 ${x + 170} 1230Z" fill="${a}"/><path d="M${x - 170} 1230 Q${x - 150} 640 ${x - 100} 300 H${x - 10} Q${x - 60} 700 ${x - 40} 1236Z" fill="${b}"/><ellipse cx="${x - 60}" cy="1236" rx="66" ry="32" fill="#4b2f1a"/><ellipse cx="${x + 70}" cy="1236" rx="66" ry="32" fill="#4b2f1a"/>`).join("") + caindo(540, 1210, 2, t, 0.25, 620) + (t > 0.67 ? poeirao(540, 1230, t, 0.67, 9, 1.2) : ""));
  }, { som: [[0.65, "batida"]] }),
  V(11, 9, "eles foram saindo um por um,", (t, d) => {
    const c = zum(t, d, 1.04, 1);
    return cam(c, ceu("ouro"), 0.08) + cam(c, `<rect x="-1300" y="150" width="3700" height="1000" fill="${PAL.ouro.muro2}"/>${ameias(-1300, 2400, 152, PAL.ouro.muro2)}<path d="M270 1140 V640 Q540 380 810 640 V1140Z" fill="#fff0c4"/>` + clarao(540, 800, 520, 0.8) + `<path d="M270 1140 V640 Q540 380 810 640 V1140" fill="none" stroke="${OURO}" stroke-width="26"/>` + lajes12(1140, PAL.ouro)) + cam(c, vezes(5, (i) => { const u = (t + 1.9 - i * 0.62) / 3; return u <= 0 || u >= 1 ? "" : op(1 - ease((u - 0.88) / 0.12), ch([2, 0, 1, 3, 4][i], lerp(-190, 590, u), lerp(1300, 1130, u), lerp(2.3, 0.95, u), t, { anda: "anda", cara: "triste", olhar: 0.3, cima: -0.8, pose: "soltos" })); }) + pedrasNoChao(PEDRAS));
  }, { tr: "funde", som: [[0.1, "passos"], [0.7, "passos"], [1.3, "passos"]] }),
  V(11, 9, "a começar pelos mais velhos.", (t, d) => {
    const x = lerp(560, 330, t / d), c = [lerp(560, 480, t / d), 800, 1.12];
    return patio(c, t, "ouro") + cam(c, ch(4, 1010, 1160, 1.7, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.4, cima: -0.6 }) + ch(1, 1230, 1180, 1.7, t, { dir: -1, cara: "triste", cima: -0.6 }) + ch(2, x, 1220, 2.4, t, { dir: -1, anda: "anda", pose: "segue2", cara: "triste", olhar: 0.3, cima: -0.7, mao: g(0, -30, 0.7, BASTAO) }) + P("idoso", x + 330, 1210, 2.2, t, { dir: -1, anda: "anda", pose: "peito", cara: "triste", cima: -0.7, k: 4 }) + pedrasNoChao([[x + 170, 1290, 1.2, 20], [860, 1280, 1, 0], [120, 1300, 0.9, 40], [-260, 1270, 1, 0]]));
  }, { som: [[0.2, "passos"], [0.9, "passos"]] }),
  V(11, 9, "Jesus ficou sozinho", (t, d) => {
    const c = zum(t, d, 1.2, 0.98, 540, 820);
    return patio(c, t, "ouro") + clarao(540, 560, 700, 0.7) + cam(c, pedrasNoChao(PEDRAS) + clarao(400, 1050, 340, 0.7) + baixo("jesus", 400, 1200, 1.7, t, { pose: "noChao", cara: "feliz", olhar: 0.4, cima: -0.8, tomba: 10 }) + folhasSecas(t));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  V(11, 9, "com a mulher, que continuava de pé, no meio.", (t, d) => {
    const c = chaves(t, [[0, 640, 800, 1.02], [d, 560, 800, 1.12]]);
    return patio(c, t, "ouro") + clarao(540, 560, 700, 0.7) + cam(c, pedrasNoChao(PEDRAS) + clarao(300, 1050, 340, 0.7) + baixo("jesus", 290, 1210, 1.95, t, { pose: "noChao", cara: "feliz", olhar: 0.4, cima: -0.7, tomba: 9 }) + perdoada(730, 1200, 2, t, { dir: -1, pose: "guarda", cara: "triste", olhar: [[0, 0], [d * 0.5, 0.5]], cima: -0.7, inclina: 8 }) + folhasSecas(t));
  }, { pausa: 0.9 }),
  V(12, 10, "Então Jesus se levantou e perguntou:", (t, d) => {
    const u = ease((t - 0.1) / 0.8), c = zum(t, d, 1.08, 1.16, 540, 800);
    return patio(c, t, "ouro") + cam(c, clarao(360, 780, 620, 0.8) + pedrasNoChao(PEDRAS) + baixo("jesus", 330, 1210, 2.4, t, { pose: [[0, "noChao"], [0.3, "maos"]], cara: "feliz", olhar: 0.7, cima: [[0, -0.8], [0.8, 0]], fala: [[0, 0], [1.2, 1]] }, 74 * (1 - u) + 2) + perdoada(800, 1205, 2.15, t, { dir: -1, pose: "guarda", cara: "triste", olhar: 0.4, cima: -0.7, inclina: 8 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V(13, 10, "“Mulher, onde estão os que te acusavam?", (t, d) => {
    const c = [lerp(-160, 1160, ease(t / d)), 860, 1.18];
    return patio(c, t, "ouro") + cam(c, pedrasNoChao([...PEDRAS, [520, 1240, 1.3, 20], [100, 1200, 0.8, 0], [1080, 1210, 0.9, 0]]) + g(520, 1208, 1.5, pomba(t, 1)) + g(1120, 1240, 1.3, vira(pomba(t, 3))) + g(-120, 1238, 1.2, pomba(t, 5)) + folhasSecas(t));
  }, { som: [[0.3, "vento"], [1, "passaros"]] }),
  V(13, 10, "Ninguém te condenou?”", (t, d) => patio([540, 740, 1.4], t, "ouro") + clarao(540, 700, 800, 0.8) + J(540, 1500, lerp(3.5, 3.7, t / d), t, { pose: "maos", fala: 1, cara: "feliz", olhar: 0.4, cima: -0.1, inclina: 5 }), { pausa: 0.8 }),
  V(14, 11, "Ela respondeu:", (t, d) => patio([540, 740, 1.4], t, "ouro") + clarao(220, 760, 800, 0.8) + perdoada(560, 1500, lerp(3.4, 3.55, t / d), t, { dir: -1, pose: [[0, "guarda"], [0.5, "peito"]], cara: "triste", olhar: [[0, 0], [0.7, 0.6]], cima: [[0, -0.9], [0.8, 0.3]], inclina: [[0, 12], [0.8, 0]] })),
  V(14, 11, "“Ninguém, Senhor.”", (t, d) => patio([540, 740, 1.45], t, "ouro") + clarao(180, 740, 900, 0.95) + perdoada(560, 1510, 3.65, t, { dir: -1, pose: "peito", cara: [[0, "triste"], [0.8, "feliz"]], fala: [[0.1, 1], [d * 0.75, 0]], olhar: 0.6, cima: 0.3, lagrima: 1 }), { pausa: 0.9 }),
  V(15, 11, "Então Jesus disse: “Eu também não te condenarei.", (t, d) => {
    const u = ease((t - 0.4) / 0.9), c = zum(t, d, 1.05, 1.16, 540, 810);
    return patio(c, t, "ouro") + clarao(540, 620, 900 * u, 0.9) + raios(540, 620, 1200 * u, t, 26, 0.4) + cam(c, pedrasNoChao(PEDRAS) + J(330, 1205, 2.45, t, { pose: [[0, "maos"], [0.4, "afaga"]], fala: 1, olhar: 0.7, cara: "feliz", inclina: 4 }) + perdoada(740, 1210, 2.15, t, { dir: -1, pose: "ora", cara: [[0, "triste"], [1.2, "feliz"]], olhar: 0.6, cima: [[0, -0.4], [1.2, 0.4]] }));
  }, { tr: "luz", musica: "gloria", som: [[0.4, "coro"]] }),
  V(15, 11, "Vai", (t, d) => {
    const c = zum(t, d, 1.06, 1.1, 540, 800);
    return patio(c, t, "ouro") + cam(c, clarao(900, 800, 620, 0.9) + pedrasNoChao(PEDRAS.slice(0, 2)) + J(270, 1205, 2.4, t, { pose: [[0, "maos"], [0.15, "abre"]], cara: "riso", fala: 1, olhar: 0.7 }) + perdoada(lerp(700, 800, t / d), 1210, 2.15, t, { anda: "anda", pose: "peito", cara: "riso", olhar: -0.5, cima: 0.2 }));
  }, { som: [[0.1, "passos"]] }),
  V(15, 11, "e não peques mais.”", (t, d) => {
    const u = t / d, c = [540, 780, 1.02], x = lerp(470, 610, u), y = lerp(1210, 1090, u), s = lerp(1.9, 1.35, u);
    return porta(c, t, "ouro", { dentro: "#fff3cf", luzPorta: 0.9 }).replaceAll("#6b4a34", "#a8784a") + clarao(860, 420, 620, 0.9) + cam(c, vezes(9, (i) => g(-340 + i * 230, 1330 - (i % 2) * 90, 1.3 * pop(t, 0.1 + i * 0.1, 0.5), flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3]))) + clarao(x, y - 200, 300, 0.7) + perdoada(x, y, s, t, { dir: t < d * 0.55 ? 1 : -1, anda: t < d * 0.5 ? "anda" : 0, pose: t < d * 0.55 ? "soltos" : "acena", cara: "riso", olhar: 0.3, cima: 0.3 })) + bando(200 + 400 * u, 420, t, 5, "#fff");
  }, { tr: "funde", som: [[0.3, "passaros"]] }),
];
function folhasSecas(t) { return vezes(7, (i) => { const x = ((sem(i) * 2200 + t * 190) % 2200) - 560, y = 1170 + sem(i + 4) * 130 + S(t * 4 + i) * 22; return `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="15" ry="7" fill="${i % 2 ? "#b58a4a" : "#93a35a"}" transform="rotate(${n1(t * 160 + i * 50)} ${n1(x)} ${n1(y)})"/>`; }); }
POSES.eleva2 = (t) => ({ d: [46, -262 + S(t * 2) * 2], e: [-46, -262 + S(t * 2) * 2], frente: 1 });
POSES.segue2 = (t) => ({ d: [92, -124 + S(t * 4) * 5], e: [-40, -96], frente: 1 });
