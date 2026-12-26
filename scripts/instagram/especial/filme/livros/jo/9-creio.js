// inclui: 9-pecas.js
const degrau = (y = 1235) => `<rect x="250" y="${y - 76}" width="580" height="80" rx="10" fill="#c9a86e"/><rect x="230" y="${y - 96}" width="620" height="30" rx="10" fill="#efdcb0"/>`;
const cortina = (t, u) => `<g>${vezes(9, (i) => { const x = -520 + i * 260 * (0.24 + 0.76 * u); return `<path d="M${n1(x)} -400 Q${n1(x + 80 + S(t * 2 + i) * 16)} 400 ${n1(x)} 1300 H${n1(x + 270)} Q${n1(x + 200 + S(t * 2 + i) * 16)} 400 ${n1(x + 270)} -400Z" fill="${i % 2 ? "#4a3468" : "#3d2a59"}"/>`; })}</g>`;

const planos = [
  V9(1, 35, "Jesus ouviu dizer que o tinham expulsado", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = sai(t / 0.6);
    return rua9(c, t, "tarde", { luz: 1 }) + cam(c, ap("pedro", 980, 1195, 2.1, t, { dir: -1, cara: "surpresa", olhar: 0.6 }) + ap("joao", 1210, 1205, 2.05, t, { dir: -1, cara: "triste", olhar: 0.6 }) + J(650, 1210, 2.45, t, { dir: -1, pose: [[0, "maos"], [d * 0.6, "peito"]], cara: [[0, "feliz"], [d * 0.4, "serio"]], olhar: 0.6, cima: -0.2 }) + cre("levita", lerp(-60, 300, u), 1205, 2.15, t, { anda: u < 0.95 ? "corre" : 0, pose: "aponta", dir: -1, fala: 1, cara: "triste", olhar: -0.7 }) + P("menino", lerp(-260, 60, u), 1250, 1.9, t, { anda: u < 0.95 ? "corre" : 0, cara: "triste", olhar: 0.6, cima: 0.4 }) + g(-240, 1235, 1.5, jarrao9()));
  }, { tr: "funde", musica: "sereno", som: [[0.1, "passos"], [0.4, "passos"]] }),
  V9(1, 35, "e, quando o encontrou, lhe disse:", (t, d) => {
    const x = lerp(-80, 340, sai(t / d)), c = [lerp(480, 560, t / d), 790, lerp(1, 1.08, t / d)];
    return campo(c, t, "tarde", { cidade: [250, 880, 0.6], luz: 1 }) + cam(c, g(960, 1170, 2, oliveira(t, 1, OLIVA.tarde ?? OLIVA.ouro)) + g(800, 1240, 1, `<rect x="-150" y="-76" width="300" height="80" rx="26" fill="#a89a86"/>`) + clarao(x, 860, 560, 0.8) + eleSentado(800, 1176, 2.1, t, { dir: -1, pose: "maos", cara: [[0, "triste"], [d * 0.55, "surpresa"]], olhar: [[0, -0.2], [d * 0.55, 0.7]], cima: [[0, -0.7], [d * 0.55, 0.3]] }) + J(x, 1215, 2.4, t, { anda: t < d * 0.85 ? "anda" : 0, cara: "feliz", olhar: 0.7, fala: [[0, 0], [d * 0.8, 1]] }) + g(1090, 1250, 1.4, vira(pomba(t))) + g(-260, 1180, 1.8, oliveira(t, 3, OLIVA.tarde ?? OLIVA.ouro)));
  }, { som: [[0.2, "passos"], [0.8, "passos"]] }),
  V9(2, 35, "“Tu crês no Filho de Deus?”", (t, d) => campo([540, 760, 1.3], t, "tarde", { cidade: [250, 880, 0.6], luz: 1 }) + clarao(540, 700, 900, 0.8) + J(540, 1500, lerp(3.3, 3.5, t / d), t, { pose: "maos", fala: 1, cara: "feliz", olhar: 0.4, cima: -0.1 }), { musica: "sereno", pausa: 0.6 }),
  V9(3, 36, "Ele respondeu: “Quem é ele, Senhor,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800);
    return campo([600, 760, 1.3], t, "tarde", { cidade: [560, 860, 0.5], luz: 1 }) + clarao(260, 700, 800, 0.7) + cam(c, J(250, 1470, 3.1, t, { cara: "feliz", olhar: 0.7, pose: "maos" }) + ele(780, 1475, 2.9, t, { dir: -1, pose: [[0, "maos"], [0.8, "peito"]], fala: [[0, 0], [0.6, 1]], cara: "surpresa", olhar: 0.7, cima: 0.35 }) + ap("pedro", 1300, 1450, 2.6, t, { dir: -1, olhar: 0.7 }) + ap("joao", -230, 1440, 2.6, t, { olhar: 0.7 }));
  }),
  V9(3, 36, "para que eu creia nele?”", (t, d) => campo([540, 760, 1.3], t, "ouro", { cidade: [860, 880, 0.6] }) + clarao(140, 640, 1000, 0.9) + ele(540, 1510, lerp(3.4, 3.6, t / d), t, { dir: -1, pose: "peito", fala: 1, cara: "feliz", olhar: 0.5, cima: 0.5 })),
  V9(4, 37, "Jesus lhe disse: “Tu já o viste:", (t, d) => {
    const c = zum(t, d, 1.03, 1.12);
    return campo(c, t, "ouro", { cidade: [860, 880, 0.55] }) + clarao(400, 760, 800, 0.9) + cam(c, J(370, 1210, 2.55, t, { pose: [[0, "maos"], [0.7, "daMao"]], fala: 1, cara: "riso", olhar: 0.7, cima: -0.1 }) + ele(740, 1215, 2.4, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7, cima: 0.3 }) + ap("joao", 60, 1200, 2.05, t, { cara: "riso", olhar: 0.7 }) + ap("pedro", -170, 1205, 2.05, t, { cara: "riso", olhar: 0.7 }) + g(1180, 1180, 1.8, oliveira(t, 1, OLIVA.ouro)));
  }),
  V9(4, 37, "é aquele mesmo que está falando contigo.”", (t, d) => {
    const u = ease(t / (d * 0.7)), c = zum(t, d, 1, 1.12, 540, 800);
    return ceu("ouro") + clarao(400, 640, 1300 * (0.5 + u * 0.5), 1) + raios(330, 640, 1500 * u, t, 32, 0.5) + cam(c, monte(1240, 20, 1, "#e0b968") + J(310, 1470, 3.15, t, { pose: "peito", fala: 1, cara: "riso", olhar: 0.7 }) + ele(800, 1475, 2.95, t, { dir: -1, pose: [[0, "maos"], [d * 0.5, "peito"]], cara: [[0, "surpresa"], [d * 0.6, "riso"]], olhar: 0.7, cima: 0.3, lagrima: t > d * 0.6 ? 1 : 0 }));
  }, { tr: "luz", musica: "gloria", som: [[0.4, "coro"]], pausa: 0.8 }),
  V9(5, 38, "Ele disse: “Eu creio, Senhor.”", (t, d) => ceu("ouro") + clarao(540, 700, 1100, 1) + raios(120, 560, 1500, t, 28, 0.4) + monte(1130, 30, 1, "#e0b968") + vezes(9, (i) => g(-420 + i * 240, 1190, 1.3, flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3]))) + ele(540, 1510, lerp(3.4, 3.65, t / d), t, { dir: -1, pose: "peito", fala: [[0, 0], [0.7, 1]], cara: "riso", olhar: 0.4, cima: 0.4, lagrima: 1 }), { tr: "funde" }),
  V9(5, 38, "E, prostrando-se, o adorou.", (t, d) => {
    const u = ease((t - 0.15) / 0.8), c = zum(t, d, 1, 1.1, 540, 830);
    return ceu("ouro") + clarao(430, 640, 1200, 1) + raios(400, 640, 1600, t, 34, 0.5) + cam(c, monte(1110, 40, 1, "#e0b968") + g(-280, 1140, 1.7, oliveira(t, 1, OLIVA.ouro)) + g(1330, 1140, 1.7, oliveira(t, 3, OLIVA.ouro)) + J(370, 1205, 2.6, t, { pose: "bencao", cara: "feliz", olhar: 0.6, cima: -0.4 }) + baixo("homem2", 780, 1225, 2.2, t, { k: 2.2, dir: -1, pose: "ora", cara: [[0, "riso"], [0.6, "reza"]], olhar: 0.4, cima: -0.5 * u, inclina: 34 * u, roupa: ELE }, lerp(6, 74, u)) + vezes(9, (i) => g(-440 + i * 240, 1295, 1.4, flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3]))) + g(1090, 1240, 1.5, vira(pomba(t))));
  }, { tr: "funde", som: [[0.5, "coro"]], pausa: 1 }),
  V9(6, 39, "Jesus lhe disse: “Eu vim a este mundo", (t, d) => {
    const u = ease(t / (d * 0.9));
    return ceu("noite") + estrelas(t, 90, 1700) + clarao(540, lerp(260, 620, u), 700, 1) + raios(540, lerp(260, 620, u), 1100, t, 26, 0.35) + feixe(540, -100, 540, 900, 60, 420 * u, 0.5) + g(540, 960, 1.15, mundo(330, t * 2)) + op(u, clarao(540, 900, 620, 0.8)) + `<circle cx="540" cy="${n1(lerp(260, 600, u))}" r="${n1(26 + S(t * 6) * 4)}" fill="#fffbe8"/>`;
  }, { tr: "funde", musica: "sereno" }),
  V9(6, 39, "para exercer um juízo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), a = S(t * 2.2) * 9 * (1 - t / d);
    return ceu("ouro") + clarao(540, 620, 1000, 0.9) + cam(c, monte(1120, 30, 1, "#d6b264") + J(230, 1210, 2.3, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + g(700, 1215, 1.35, balanca(a, clarao(0, -40, 120, 1) + `<circle cy="-40" r="34" fill="#fffbe8"/>`, `<circle cy="-34" r="34" fill="#3d2f5c"/>`)) + g(-240, 1140, 1.7, oliveira(t, 1, OLIVA.ouro)) + ele(1180, 1210, 2, t, { dir: -1, cara: "feliz", olhar: 0.6 }));
  }, { tr: "luz" }),
  V9(6, 39, "a fim de que os que não veem vejam,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.2) / (d * 0.6)), abre = (k) => [[0, "reza"], [0.35 + k * 0.22, "surpresa"], [0.9 + k * 0.22, "riso"]];
    return rua9(c, t, "madrugada") + op(u, rua9(c, t, "ouro")) + clarao(lerp(-300, 540, u), 640, 1100, 1) + cam(c, cre("avozinha", 60, 1200, 2.15, t, { pose: "maos", cara: abre(0), olhar: 0.3, cima: 0.3 }) + cre("ze", 310, 1205, 2.2, t, { pose: "maos", cara: abre(1), olhar: 0.2, cima: 0.3 }) + P("menina2", 540, 1255, 2.1, t, { pose: "maos", cara: abre(2), cima: 0.4 }) + cre("avo", 780, 1205, 2.2, t, { dir: -1, pose: "maos", cara: abre(3), olhar: 0.3, cima: 0.3 }) + cre("tia", 1030, 1200, 2.15, t, { dir: -1, pose: "maos", cara: abre(4), olhar: 0.3, cima: 0.3 }) + G(t, [["pastor", -190, 1205, 2.1, { pose: "maos", cara: abre(0) }], ["menino", 1260, 1250, 2, { cara: abre(5) }]]));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  V9(6, 39, "e os que veem se tornem cegos.”", (t, d) => {
    const c = zum(t, d, 1.03, 1.12), u = ease((t - 0.2) / (d * 0.6));
    return conselho(c, t, "tarde") + cam(c, clarao(540, 560, 700 * (1 - u), 1) + `<g>${[-1, 1].map((l) => `<path d="M${n1(540 + l * lerp(620, -40, u))} 380 Q${n1(540 + l * (lerp(620, 0, u) + 50 + S(t * 3) * 10))} 780 ${n1(540 + l * lerp(620, 0, u))} 1130 H${540 + l * 1500} V380Z" fill="${l < 0 ? "#3d2a59" : "#4a3468"}"/>`).join("")}<rect x="-1000" y="356" width="3080" height="30" rx="12" fill="#8a5a34"/></g>` + fila(t, [[2, 330, 1215, 2.4, { cara: [[0, "serio"], [0.8, "dorme"]], pose: "cruzados", dir: 1 }], [1, 70, 1200, 2.25, { cara: [[0, "serio"], [1, "dorme"]], pose: "cruzados" }], [4, 640, 1215, 2.4, { cara: [[0, "serio"], [0.9, "dorme"]], pose: "cruzados" }], [0, 910, 1200, 2.25, { cara: [[0, "serio"], [1.1, "dorme"]], pose: "cruzados" }], [3, 1160, 1205, 2.2, { cara: "triste", olhar: 0.6 }], [4, -190, 1205, 2.15, { cara: [[0, "serio"], [0.9, "dorme"]] }]]), 1) + multiplica("#4a3f7a", 0.5 * u);
  }, { tr: "funde", musica: "tenso", som: [[0.4, "sombra"]] }),
  V9(7, 40, "Alguns dos fariseus que estavam com ele", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return portico(c, t, "ouro") + cam(c, J(300, 1210, 2.4, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + ele(50, 1210, 2.15, t, { cara: "feliz", olhar: 0.7 }) + ap("joao", -190, 1205, 2.05, t, { olhar: 0.7 }) + fila(t, [[2, 640, 1205, 2.3, { pose: "cochicha", dir: 1 }], [3, 880, 1200, 2.3, { pose: "ouvido" }], [1, 1120, 1205, 2.2, { pose: "queixo" }], [4, 1350, 1200, 2.15, {}]]));
  }, { tr: "desliza", musica: "caminho" }),
  V9(7, 40, "ouviram isso e lhe disseram:", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), u = ease(t / 0.7);
    return portico([600, 760, 1.3], t, "ouro") + cam(c, J(240, 1460, 2.9, t, { cara: "feliz", olhar: 0.7, pose: "maos" }) + ch(3, lerp(900, 760, u), 1460, 2.9, t, { dir: -1, anda: u < 0.95 ? "anda" : 0, pose: "peito", cara: "surpresa", fala: [[0, 0], [0.8, 1]], olhar: 0.7 }) + fila(t, [[2, 1180, 1440, 2.7, { pose: "cruzados" }], [1, 1420, 1440, 2.6]]) + ele(-210, 1440, 2.6, t, { cara: "feliz", olhar: 0.7 }));
  }, { som: [[0.2, "passos"]] }),
  V9(7, 40, "“Então também nós somos cegos?”", (t, d) => portico([540, 760, 1.35], t, "ouro") + ch(2, 540, 1490, lerp(3.15, 3.3, t / d), t, { pose: [[0, "peito"], [d * 0.5, "ombros"]], fala: 1, cara: "surpresa", olhar: -0.5, dir: 1 }) + fila(t, [[1, -190, 1460, 2.75, { cara: "serio", pose: "queixo" }], [3, 1290, 1460, 2.75, { cara: "triste", pose: "queixo" }]])),
  V9(8, 41, "Jesus lhes respondeu:", (t, d) => {
    const c = zum(t, d, 1.03, 1.12);
    return portico(c, t, "ouro") + clarao(420, 800, 620, 0.7) + cam(c, J(420, 1215, 2.6, t, { pose: [[0, "maos"], [0.5, "oferece"]], fala: [[0, 0], [0.5, 1]], cara: "serio", olhar: 0.7 }) + ele(120, 1210, 2.15, t, { cara: "feliz", olhar: 0.7 }) + ap("joao", -130, 1205, 2.05, t, { olhar: 0.7 }) + fila(t, [[2, 830, 1205, 2.3, { pose: "cruzados" }], [3, 1080, 1200, 2.25, { pose: "queixo", cara: "triste" }], [1, 1320, 1205, 2.15, {}]]));
  }, { tr: "funde", musica: "sereno" }),
  V9(8, 41, "“Se fôsseis cegos, não teríeis culpa.", (t, d) => {
    const c = zum(t, d, 1.03, 1.12, 540, 840);
    return lembranca9(rua9(c, t, "ouro") + cam(c, muroDaRua(690, 1130, 1700, 240) + clarao(640, 900, 620, 0.8) + J(370, 1215, 2.4, t, { pose: "daMao", cara: "feliz", olhar: 0.7, cima: -0.4 }) + eleSentado(790, 1230, 2.3, t, { dir: -1, pose: "maos", cara: "reza", cima: 0.4 }) + g(1060, 1262, 1.2, tigela(1, 1)) + g(1240, 1240, 1.5, gato(t)) + ap("andre", 60, 1205, 2, t, { olhar: 0.7 }) + ap("filipe", -170, 1205, 2, t, { olhar: 0.7 })));
  }, { tr: "luz" }),
  V9(8, 41, "Mas, como agora dizeis:", (t, d) => portico([540, 760, 1.35], t, "tarde") + clarao(540, 740, 700, 0.6) + J(540, 1490, lerp(3.2, 3.35, t / d), t, { pose: "maos", fala: 1, cara: "serio", olhar: 0.6 }) + fila(t, [[1, -190, 1460, 2.7, { pose: "cruzados" }], [2, 1290, 1460, 2.7, { pose: "cruzados" }]]), { tr: "funde" }),
  V9(8, 41, "‘Nós vemos’,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return portico(c, t, "tarde") + cam(c, fila(t, [[2, 390, 1210, 2.45, { cara: "dorme", fala: 1, pose: "peito", cima: 0.8, dir: 1 }], [1, 120, 1200, 2.3, { cara: "dorme", pose: "quadril", cima: 0.8 }], [4, 690, 1210, 2.4, { cara: "dorme", pose: "peito", cima: 0.8 }], [0, 960, 1200, 2.3, { cara: "dorme", pose: "quadril", cima: 0.8 }]]) + ch(3, 1220, 1205, 2.2, t, { dir: -1, cara: "surpresa", olhar: 0.6 }) + G(t, [["menino2", -130, 1250, 2, { cara: "surpresa", pose: "coca", cima: 0.4 }]]));
  }, { musica: "caminho" }),
  V9(8, 41, "o vosso pecado permanece.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.14), u = ease(t / d);
    return portico(c, t, "noite") + clarao(330, 800, 760, 0.95) + cam(c, J(330, 1215, 2.55, t, { pose: "daMao", cara: "triste", olhar: 0.7 }) + op(0.8, fila(t, [[2, 900, 1190, 2.2, { dir: 1, cara: "serio", olhar: 0.5 }], [1, 1150, 1200, 2.15, { dir: 1, cara: "serio" }], [0, 1370, 1205, 2.1, { dir: 1, cara: "serio" }]])) + ch(3, 690, 1225, 2.3, t, { dir: -1, pose: "peito", cara: "triste", olhar: [[0, -0.4], [d * 0.45, 0.7]], cima: [[0, -0.7], [d * 0.45, 0.2]] }) + ele(40, 1210, 2.1, t, { cara: "feliz", olhar: 0.7 }) + ap("joao", -190, 1205, 2, t, { olhar: 0.7 })) + `<rect x="-900" y="-400" width="2900" height="2900" fill="#1b1638" opacity="${n1(0.12 * u)}"/>`;
  }, { tr: "funde", musica: "sereno", som: [[0.3, "vento"]], pausa: 1.1 }),
];
function lembranca9(c) { return c + `<rect x="-900" y="-400" width="2900" height="2900" fill="#e8c98a" opacity=".22"/>`; }
