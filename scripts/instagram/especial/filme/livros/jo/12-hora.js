// inclui: 12-pecas.js
// João 12,20-36: os gentios, o grão de trigo, a hora, a voz do céu, a luz por pouco tempo
const patioT = (c, t, n = "ouro", f = 0) => atrio(c, t, n) + (f ? multiplica("#d9a0a0", f) : "");
const lagoDe = (c, t) => cam(c, ceu("dia"), 0.08) + cam(c, nuvem(-60 + t * 12, 330, 1) + nuvem(760 + t * 9, 260, 0.9), 0.2) + cam(c, monte(860, 60, 1, "#93bf97"), 0.35) + cam(c, vezes(8, (i) => g(620 + (i % 4) * 100, 900 - Math.floor(i / 4) * 34, 0.42, casa(170, 200 + (i % 3) * 40, i % 2 ? "#fbeecb" : "#f1dcb8"))), 0.5) + cam(c, `<rect x="-1200" y="880" width="3600" height="330" fill="#3f9fd0"/>${vezes(16, (i) => `<path d="M${n1(-600 + ((i * 197 + t * 40) % 2400))} ${920 + (i % 5) * 48} q24 -12 48 0" stroke="#fff" stroke-opacity=".6" stroke-width="7" fill="none" stroke-linecap="round"/>`)}${g(210, 1040, 0.95, barco(t), S(t * 2) * 2.5)}<path d="M-1200 1180 Q500 1140 2300 1180 V2500 H-1200Z" fill="#ecd9a4"/>`);
const terraC = (c, t, n, y = 850) => cam(c, ceu(n), 0.08) + (n === "noite" ? cam(c, estrelas(t, 70, 700), 0.12) : "") + cam(c, monte(y - 60, 40, 1.4, n === "noite" ? "#26335f" : "#d9b06a"), 0.4) + cam(c, `<path d="M-1200 ${y} Q540 ${y - 26} 2300 ${y} V2600 H-1200Z" fill="#7a5236"/><path d="M-1200 ${y} Q540 ${y - 26} 2300 ${y} V${y + 40} Q540 ${y + 16} -1200 ${y + 44}Z" fill="#a8753f"/>${vezes(34, (i) => `<ellipse cx="${n1(-900 + sem(i) * 2900)}" cy="${n1(y + 90 + sem(i + 9) * 560)}" rx="${n1(12 + sem(i + 3) * 26)}" ry="${n1(8 + sem(i + 5) * 14)}" fill="${i % 3 ? "#65422a" : "#94683f"}"/>`)}`);
const calcada = (n = "tarde") => lajes(n);
const sombraCruz = (x, y, s, o, cor = "#4a2a3a") => op(o, `<g transform="translate(${x} ${y}) scale(${s} ${n1(s * 0.42)}) skewX(-32)"><rect x="-26" y="-60" width="52" height="640" fill="${cor}"/><rect x="-190" y="150" width="380" height="50" fill="${cor}"/></g>`);
const pessoasDaLuz = (t, y, s) => turma(t, [["idoso", 170, y, s], ["mulher", 900, y, s], ["homem2", -60, y - 10, s], ["mulher2", 1120, y - 10, s]], { cara: "surpresa", cima: 0.9 });

const planos = [
  de(20, 20, "Havia alguns gentios", "ramos-templo", 10, { z: [1.02, 1.12], em: [540, 860] }, { tr: "luz", musica: "sereno", som: [[0.1, "passos"], [0.7, "passaros"]] }),
  de(20, 20, "entre os que tinham vindo adorar a Deus", "ramos-templo", 11, { z: [1.14, 1.04], em: [540, 850] }, { som: [[0.4, "coro"]] }),
  Q12(20, 20, "no dia da festa.", (t, d) => {
    const c = chaves(t, [[0, 700, 790, 1.12], [d, 440, 790, 1.02]]);
    return vila(c, t, "ouro") + cam(c, plateia(t, 1040, 1110, 3, 0.85, 1.1, { bracos: 1, pula: 14 }) + turma(t, [["mulher2", 140, 1250, 2.05, { pose: "alegria", cara: "riso" }], ["menino", 380, 1290 + salto(t % 0.6, 0, 50, 0.6), 2.2, { pose: "ora", cara: "riso" }], ["idosa", 900, 1250, 2.05, { cara: "riso" }], ["homem", 1130, 1250, 2.05, { cara: "riso" }]]) + g(640, 1260, 1.7, ovelha(t * 2)));
  }, { som: [[0.1, "risada"], [0.6, "passos"]] }),
  Q12(21, 21, "Eles se aproximaram de Filipe,", (t, d) => {
    const u = sai(t / 1.1), c = zum(t, d, 1.02, 1.1);
    return galeria(c, t, "ouro") + cam(c, ap("filipe", 300, 1260, 2.45, t, { pose: [[0, "cruzados"], [0.8, "peito"]], cara: [[0, "feliz"], [0.8, "surpresa"], [1.4, "riso"]], olhar: 0.7 }) + [2, 1, 0].map((i) => grego(i, lerp(420, 0, u) + [700, 920, 1140][i], 1255 - i * 8, i ? 2.1 : 2.25, t, { dir: -1, anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : i ? "maos" : "peito", cara: "feliz", olhar: 0.7 })).join(""));
  }, { tr: "funde", som: [[0.1, "passos"], [0.6, "passos"]] }),
  Q12(21, 21, "que era de Betsaida da Galileia,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return lagoDe(c, t) + cam(c, ap("filipe", 700, 1290, 2.5, t, { dir: -1, pose: "puxa", cara: "riso", olhar: 0.4 }) + `<path d="M590 1040 Q470 1100 420 1260 Q520 1330 640 1290 Q650 1160 620 1030Z" fill="#d9c49a" opacity=".55"/>${vezes(5, (i) => `<path d="M${600 - i * 38} ${1050 + i * 46} L${640 - i * 6} ${1070 + i * 52} M${470 + i * 36} ${1120 + i * 6} L${450 + i * 42} 1290" stroke="#8a6a42" stroke-width="5"/>`)}` + g(520, 1240, 0.7, peixe()) + ap("andre", 1080, 1260, 2.1, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + ap("pedro", -40, 1260, 2.1, t, { pose: "maos", cara: "riso", olhar: 0.7 })) + letreiro("Betsaida", 540, 320, 120, t, 0.2);
  }, { tr: "luz", som: [[0.3, "agua"]] }),
  de(21, 21, "e lhe fizeram este pedido:", "ramos-templo", 15, { z: [1.04, 1.14], em: [560, 860] }, { tr: "funde" }),
  Q12(21, 21, "“Senhor, queríamos ver Jesus.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return galeria([540, 770, 1.15], t, "ouro") + clarao(540, 800, 900, 0.7) + cam(c, grego(2, 860, 1370, 2.6, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.5, cima: 0.3 }) + grego(0, 210, 1370, 2.6, t, { pose: "peito", cara: "feliz", olhar: 0.5, cima: 0.3 }) + grego(1, 540, 1400, 2.85, t, { pose: "ora", fala: [[0, 1], [d - 0.4, 0]], cara: "riso", olhar: [[0, -0.3], [0.8, 0.3]], cima: 0.3 }));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  Q12(22, 22, "Filipe foi dizê-lo a André,", (t, d) => {
    const u = sai(t / 1), c = zum(t, d, 1.02, 1.1);
    return galeria(c, t, "ouro") + cam(c, ap("andre", 330, 1250, 2.35, t, { pose: [[0, "maos"], [1.1, "ouvido"]], cara: [[0, "feliz"], [1.4, "surpresa"]], olhar: 0.7 }) + ap("filipe", lerp(1300, 720, u), 1255, 2.4, t, { dir: -1, anda: u < 0.96 ? "corre" : 0, pose: u < 0.96 ? undefined : "peito", fala: [[0, 0], [1, 1]], cara: "riso", olhar: 0.8 }) + g(960 - t * 20, 1300, 1.2, vira(pomba(t))));
  }, { tr: "funde", som: [[0.1, "passos"], [0.5, "passos"]] }),
  Q12(22, 22, "e então André e Filipe", (t, d) => {
    const x = t * 120, c = [540, 790, 1.05];
    return atrio([540 + x * 0.4, 790, 1.05], t, "ouro") + cam(c, plateia(t, 1040, 1080, 2, 0.8, 0.9, { bracos: 0 }) + [0, 1].map((i) => grego(i, -90 - i * 200 + x, 1215, 1.95, t, { anda: "anda", cara: "feliz", olhar: 0.7 })).join("") + ap("filipe", 230 + x, 1250, 2.35, t, { anda: "anda", cara: "riso", olhar: 0.7 }) + ap("andre", 520 + x, 1255, 2.4, t, { anda: "anda", cara: "riso", olhar: 0.7 }));
  }, { som: [[0.1, "passos"], [0.7, "passos"]] }),
  de(22, 22, "o disseram a Jesus.", "ramos-templo", 18, { z: [1.06, 1.16], em: [560, 860] }, {}),
  Q12(23, 23, "Jesus lhes respondeu:", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return patioT([540, 780, 1.15], t, "tarde", 0.2) + cam(c, clarao(420, 840, 640, 0.85) + turma(t, [["filipe", 990, 1310, 2.25, { cara: "feliz" }], ["andre", 760, 1320, 2.3, { cara: "feliz" }]]) + J3(400, 1330, 2.75, t, { pose: [[0, "maos"], [0.4, "passa"]], fala: [[0, 0], [0.5, 1]], cara: "feliz", olhar: 0.7 }));
  }, { tr: "luz" }),
  Q12(23, 23, "“Chegou a hora", (t, d) => {
    const u = ease(t / d), c = [540, lerp(700, 760, u), 1.05];
    return cam(c, ceu("tarde"), 0.08) + cam(c, clarao(540, lerp(420, 620, u), 800, 1) + raios(540, lerp(420, 620, u), 1100, t, 24, 0.4) + `<circle cx="540" cy="${n1(lerp(420, 620, u))}" r="118" fill="#fff0c0"/>`, 0.4) + cam(c, vezes(7, (i) => g(-360 + i * 300, 1010, 0.9, casa(220, 240 + (i % 3) * 60, CASAS11.tarde[i % 4]))) + g(540, 1090, 1.5, fachada(1, "tarde")), 0.7) + cam(c, calcada("tarde")) + multiplica("#8a4a6a", 0.12 + 0.3 * u) + bando(260 + t * 90, 520, t, 6, "#5a3040");
  }, { musica: "tenso", som: [[0.2, "vento"]] }),
  de(23, 23, "em que o Filho do Homem será glorificado.", "ramos-templo", 20, { z: [1.02, 1.1], em: [540, 820] }, { som: [[0.4, "coro"]] }),

  Q12(24, 24, "Em verdade, em verdade vos digo:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease((t - 0.4) / 0.6);
    return patioT([540, 770, 1.3], t, "ouro") + cam(c, clarao(420, 820, 760, 0.8) + grego(0, 960, 1400, 2.5, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + J3(400, 1420, 2.85, t, { pose: [[0, "maos"], [0.3, "mostraGrao"]], fala: 1, cara: "feliz", olhar: [[0, 0.7], [1.2, 0.4]] }) + clarao(706, 880, 170 * u, 1) + g(706, 872, 1.2 * u, grao(1, 20)));
  }, { tr: "funde", musica: "sereno" }),
  Q12(24, 24, "se o grão de trigo", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), x = t * 60;
    return campo(c, t, "ouro", { semEstrada: 1, semArvore: 1 }) + cam(c, vezes(5, (i) => `<path d="M-1200 ${1140 + i * 60} Q500 ${1112 + i * 60} 2300 ${1140 + i * 60}" stroke="#a8753f" stroke-width="22" fill="none" opacity=".6"/>`) + P("homem", 330 + x, 1250, 2.4, t, { anda: "anda", pose: "carrega", cara: "feliz", olhar: 0.5, cima: -0.3 }) + g(340 + x, 1120, 1.1, saco3) + vezes(9, (i) => { const v = (t * 0.9 + i / 9) % 1; return g(450 + x + v * (150 + (i % 4) * 60), 940 + 340 * v * v - 60 * S(v * PI), 0.42, grao(1, v * 300)); }) + bando(760, 540, t, 4));
  }, { tr: "luz", som: [[0.2, "passos"], [0.8, "passaros"]] }),
  Q12(24, 24, "que cai na terra não morrer,", (t, d) => {
    const v = cl((t - 0.1) / 0.7), y = lerp(480, 1010, v * v), c = chaves(t, [[0, 540, 700, 1.16], [d, 540, 830, 1.22]]);
    return terraC(c, t, "ouro", 900) + cam(c, clarao(540, y, 200, 0.9) + g(540, y, 1.7, grao(1, lerp(150, 24, v))) + (v >= 1 ? po11(540, 910, t, 0.8, 7, 0.8, "#d9b07a") : "") + vezes(3, (i) => espiga(t, i) && g(-240 + i * 780, 910, 1.1, espiga(t, i))));
  }, { som: [[0.8, "batida"]] }),
  Q12(24, 24, "fica sozinho;", (t, d) => {
    const c = zum(t, d, 1.04, 1.2, 540, 900);
    return ret("#3a3454") + cam(c, `<rect x="-900" y="-500" width="2900" height="1600" fill="#4f4768"/>${vezes(20, (i) => `<rect x="${-760 + (i % 5) * 480 + (Math.floor(i / 5) % 2) * 190}" y="${230 + Math.floor(i / 5) * 200}" width="230" height="84" rx="16" fill="#000" opacity=".08"/>`)}<rect x="-900" y="1060" width="2900" height="60" fill="#8a6a54"/><rect x="-900" y="1120" width="2900" height="1300" fill="#5a4238"/>${g(120, 1060, 1.5, saco(1, "#7d6a58"))}${g(970, 1060, 1.3, `<path d="M-50 0 Q-86 -70 -40 -130 H40 Q86 -70 50 0Z" fill="#8a5a4a"/><ellipse cy="-130" rx="42" ry="12" fill="#5a3428"/>`)}`) + feixe(700, -200, 540, 1080, 40, 190, 0.5) + cam(c, `<ellipse cx="550" cy="1062" rx="70" ry="10" fill="#000" opacity=".25"/>` + g(540, 1022, 1.5, grao(1, 66 + S(t * 1.5) * 3))) + poeira(t, 18, "#d9cfe0");
  }, { tr: "funde", som: [[0.1, "vento"]] }),
  Q12(24, 24, "mas, se morrer,", (t, d) => {
    const u = ease((t - 0.3) / (d - 0.4)), c = zum(t, d, 1.2, 1.08, 540, 860);
    return terraC(c, t, "madrugada", 860) + cam(c, clarao(540, 1040, 300 + 160 * u, 0.9) + `<path d="M540 1040 Q524 960 ${n1(540 + S(t * 3) * 4)} ${n1(1030 - 300 * u)}" stroke="#a9d06a" stroke-width="18" fill="none" stroke-linecap="round"/>` + (u > 0.55 ? g(540, 1036 - 300 * u, pop(t, d * 0.6, 0.35), `<path d="M0 0 Q-60 -50 -92 -16 Q-60 26 0 0Z M0 0 Q60 -60 96 -30 Q64 18 0 0Z" fill="#8fc45a"/>`) : "") + `<path d="M540 1070 q-26 ${n1(60 * u)} -90 ${n1(110 * u)} M540 1070 q4 ${n1(80 * u)} 2 ${n1(160 * u)} M540 1070 q28 ${n1(50 * u)} 96 ${n1(96 * u)} M520 1080 q-60 ${n1(10 * u)} -${n1(110 * u)} ${n1(30 * u)}" stroke="#f1deb8" stroke-width="9" fill="none" stroke-linecap="round"/>` + g(540, 1050, 1.6 * (1 - 0.5 * u), grao(1, 10)));
  }, { som: [[0.4, "batida"]] }),
  Q12(24, 24, "produz muito fruto.", (t, d) => {
    const c = chaves(t, [[0, 540, 900, 1.24], [d, 540, 780, 1.02]]);
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 560, 1000, 1) + raios(540, 560, 1300, t, 28, 0.5), 0.3) + cam(c, monte(980, 40, 1.4, "#d9a54a"), 0.4) + cam(c, `<path d="M-1200 1040 H2300 V2400 H-1200Z" fill="#d99f3a"/>` + vezes(4, (r) => vezes(26, (i) => g(-660 + i * 94 + (r % 2) * 46, 1080 + r * 62, (0.95 + r * 0.12) * pop(t, 0.02 * i + r * 0.08, 0.4), espiga(t, i + r * 3))) + (r === 2 ? turma(t, [["mulher", 230, 1300, 2, { cara: "riso", pose: "ora" }], ["homem", 540, 1310, 2.1, { pose: "alegria", cara: "riso" }], ["menino2", 850, 1310, 2.1, { pose: "alegria", cara: "riso" }], ["idoso", 1180, 1300, 2, { cara: "riso" }], ["menina", -120, 1310, 2.1, { cara: "riso" }]]) : "")));
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"], [0.7, "risada"]] }),

  Q12(25, 25, "Quem ama a sua vida a perderá;", (t, d) => {
    const c = zum(t, d, 1.02, 1.12), n = 9;
    return ret("#3f3a54") + cam(c, `<rect x="-900" y="-500" width="2900" height="1620" fill="#574f70"/><rect x="-900" y="1120" width="2900" height="1300" fill="#4a3a44"/>${vezes(6, (i) => `<rect x="${-600 + i * 420}" y="300" width="200" height="200" rx="20" fill="#000" opacity=".08"/>`)}`) + clarao(540, 960, 620, 0.7) + cam(c, g(190, 1230, 1.8, saco(1, "#a87f4a")) + g(930, 1230, 1.7, saco(1, "#b5894f")) + P("homem", 540, 1290, 2.6, t, { pose: "abraco", cara: "triste", olhar: S(t * 2) * 0.6, cima: -0.4, roupa: { tunica: "#c98f5a", manto: "#5f3f7a", turbante: "#e9dcc0", faixa: OURO } }) + g(560, 1060, 1.2, `<path d="M-120 0 V-70 Q0 -120 120 -70 V0Z" fill="#9a6538"/><path d="M-120 -56 H120" stroke="${OURO}" stroke-width="14"/>`) + vezes(n, (i) => { const v = (t * 0.7 + i / n) % 1; return moeda11(430 + (i % 5) * 62, 1060 + 230 * v * v, 0.9, v * 220); })) + escuro(540, 900, lerp(1500, 760, ease(t / d)), 0.85);
  }, { tr: "funde", musica: "caminho", som: [[0.4, "batida"], [1.1, "batida"]] }),
  Q12(25, 25, "e quem odeia a sua vida neste mundo", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.4) / 0.7);
    return vila(c, t, "tarde") + cam(c, clarao(540, 900, 520, 0.6) + P("leproso", 760, 1300, 2.2, t, { dir: -1, ajoelha: 1, pose: "ora", cara: [[0, "triste"], [1.1, "feliz"]], olhar: 0.6, cima: 0.5 }) + P("homem2", 360, 1270, 2.4, t, { pose: [[0, "junto"], [0.4, "oferece"]], cara: "feliz", olhar: 0.7, cima: -0.3, ...(u > 0.5 ? { roupa: { manto: "#5d86b5" } } : {}) }) + g(lerp(380, 740, u), lerp(1040, 1110, u) - 70 * S(u * PI), lerp(1.1, 1.5, u), `<path d="M-90 -40 Q0 -76 90 -40 L104 70 Q0 96 -104 70Z" fill="#d9a94a"/><path d="M-40 -56 Q-30 10 -46 84 M40 -56 Q30 10 46 84" stroke="#a87a2a" stroke-width="8" fill="none"/>`) + turma(t, [["idosa", -60, 1240, 1.95, { cara: "surpresa" }], ["menino", 1080, 1290, 2.1, { cara: "surpresa" }]]));
  }, { som: [[0.6, "vento"]] }),
  Q12(25, 25, "a conservará para a vida eterna.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), a = Math.min(1, ease(t / 1));
    return cam(c, ceu("ouro"), 0.08) + cam(c, portaLuz(540, 1130, 1.25, t, a), 0.8) + nuvensO(t, 1130) + cam(c, turma(t, [["idoso", 100, 1250, 2, { cara: "riso", roupa: BRANCO3 }], ["mulher2", 990, 1250, 2, { cara: "riso", roupa: BRANCO3 }], ["mulher", -120, 1240, 1.95, { cara: "riso", roupa: BRANCO3 }], ["idosa", 1210, 1240, 1.95, { cara: "riso", roupa: BRANCO3 }]]) + P("homem2", 540, 1270, 2.4, t, { pose: [[0, "peito"], [0.8, "ora"]], cara: "riso", olhar: 0, cima: 0.6, roupa: { manto: "#5d86b5" } })) + poeira(t, 22, "#fff3c8");
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  Q12(26, 26, "Se alguém me serve, siga-me;", (t, d) => {
    const x = t * 70, c = [540 + x * 0.6, 790, 1.05];
    return campo(c, t, "ouro", { cidade: [900, 850, 0.8] }) + cam(c, clarao(780 + x, 880, 460, 0.7) + [["mulher", 0], ["homem", 1], ["grego", 2], ["joao", 3]].map(([n, i]) => (n === "grego" ? grego(0, 90 + i * 150 + x, 1230 + (i % 2) * 20, 2.05, t, { anda: "anda", cara: "riso", olhar: 0.6 }) : n === "joao" ? ap(n, 90 + i * 150 + x, 1250, 2.05, t, { anda: "anda", cara: "riso", olhar: 0.6 }) : P(n, 90 + i * 150 - 220 * (i === 0) + x, 1230 + (i % 2) * 20, 2, t, { anda: "anda", cara: "riso", olhar: 0.6 }))).join("") + J3(830 + x, 1260, 2.45, t, { anda: "anda", cara: "riso", olhar: [[0, 0.6], [0.8, -0.6]] }));
  }, { tr: "funde", som: [[0.2, "passos"], [0.9, "passos"]] }),
  Q12(26, 26, "e onde eu estiver,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return casaDentro(c, t) + cam(c, clarao(420, 880, 560, 0.7) + g(765, 1200, 1.35, cama(deitado("idoso", t, { cara: "feliz", olhar: -0.4 }))) + J3(260, 1290, 2.5, t, { ajoelha: 1, pose: "passa", cara: "feliz", olhar: 0.7, cima: -0.3 }));
  }, { tr: "luz" }),
  Q12(26, 26, "ali estará também aquele que me serve.", (t, d) => {
    const c = zum(t, d, 1.1, 1.02), u = sai(t / 1);
    return casaDentro(c, t) + cam(c, clarao(420, 880, 560, 0.7) + g(765, 1200, 1.35, cama(deitado("idoso", t, { cara: "riso", olhar: -0.4 }))) + J3(260, 1290, 2.5, t, { ajoelha: 1, pose: "peito", cara: "riso", olhar: [[0, 0.7], [0.8, 0.9]] }) + P("mulher", lerp(1350, 1010, u), 1300, 2.3, t, { dir: -1, anda: u < 0.96 ? "anda" : 0, pose: "oferece", cara: "riso", olhar: 0.7, mao: g(-16, -20, 0.8, `<path d="M-60 0 Q-46 40 0 40 Q46 40 60 0Z" fill="#c07f45"/><ellipse rx="60" ry="14" fill="#f1deb8"/>`) }) + ap("andre", lerp(-560, -270, u), 1290, 2.2, t, { anda: u < 0.96 ? "anda" : 0, pose: "oferece", cara: "feliz", olhar: 0.7, mao: g(-10, -10, 0.7, cesto(vezes(3, (i) => g(-40 + i * 40, -34, 0.75, pao())))) }));
  }, { som: [[0.2, "passos"], [1, "risada"]] }),
  Q12(26, 26, "Se alguém me servir, meu Pai o honrará.", (t, d) => {
    const u = ease((t - 0.5) / 1), c = zum(t, d, 1.02, 1.1);
    return casaDentro([540, 760, 1.2], t, { noite: 1 }) + op(u, clarao(540, 300, 900, 1) + raios(540, 260, 1500, t, 26, 0.5) + feixe(540, -200, 540, 1300, 130, 420, 0.8)) + cam(c, P("mulher", 540, 1330, 2.75, t, { pose: [[0, "oferece"], [0.8, "ora"]], cara: [[0, "feliz"], [1.2, "riso"]], olhar: 0, cima: [[0, -0.4], [0.9, 0.9]] }) + turma(t, [["andre", 130, 1320, 2.2, { cara: "riso" }], ["idosa", 950, 1320, 2.2, { cara: "riso" }]])) + op(u, poeira(t, 26, "#fff3c8"));
  }, { tr: "funde", som: [[0.6, "coro"]] }),

  Q12(27, 27, "Agora a minha alma está perturbada.", (t, d) => patioT([540, 760, 1.35], t, "tarde") + op(0.75, nuvensO(t, 330, 9, "#8a5a6a")) + multiplica("#7a5a80", 0.35) + clarao(480, 780, 780, 0.7) + J3(480, 1480, lerp(3.15, 3.35, ease(t / d)), t, { dir: -1, pose: "peito", fala: [[0, 1], [d - 0.4, 0]], cara: "triste", olhar: [[0, 0.4], [1.2, -0.2]], cima: -0.3, inclina: 3 }), { tr: "funde", musica: "tenso", som: [[0.2, "trovao"], [0.9, "vento"]] }),
  Q12(27, 27, "E que direi?", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return patioT([540, 780, 1.1], t, "tarde") + op(0.75, nuvensO(t, 330, 9, "#8a5a6a")) + multiplica("#7a5a80", 0.35) + cam(c, clarao(700, 860, 460, 0.6) + turma(t, [["joao", 140, 1300, 2.2, { cara: "triste" }], ["pedro", 370, 1290, 2.15, { cara: "triste", pose: "maos" }], ["andre", -100, 1290, 2.1, { cara: "triste" }]]) + J3(780, 1310, 2.5, t, { pose: "maos", fala: 1, cara: "triste", olhar: 0.6, cima: 0.3 }));
  }),
  Q12(27, 27, "Pai, livra-me desta hora.", (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1], [d, 540, 850, 1.16]]);
    return patioT(c, t, "tarde") + op(0.75, nuvensO(t, 330, 9, "#8a5a6a")) + multiplica("#7a5a80", 0.45) + op(ease((t - 0.2) / 0.8), feixe(540, -200, 540, 1220, 90, 300, 0.9)) + cam(c, clarao(540, 900, 420, 0.8) + J3(540, 1200, 2, t, { ajoelha: 1, pose: "ora", fala: 1, cara: "triste", olhar: 0, cima: [[0, 0.3], [0.5, 0.9]] }));
  }),
  Q12(27, 27, "Mas foi para padecer nesta hora que eu vim.", (t, d) => {
    const u = ease(t / d), c = [540, lerp(800, 870, u), lerp(1.04, 1.12, u)];
    return patioT(c, t, "tarde") + op(0.6, nuvensO(t, 330, 9, "#8a5a6a")) + multiplica("#a86a70", 0.3) + cam(c, clarao(540, 700, 720, 0.8) + sombraCruz(520, 1130, 1.25, 0.6 * u) + J3(560, 1130, 2, t, { pose: [[0, "maos"], [0.8, "peito"]], fala: [[0, 1], [d - 0.5, 0]], cara: [[0, "triste"], [1.2, "sereno"]], olhar: 0, cima: 0.5 }));
  }, { tr: "funde", som: [[0.5, "vento"]], larga: [540, 860, 0.94] }),
  Q12(28, 28, "Pai, glorifica o teu nome.”", (t, d) => {
    const c = zum(t, d, 1.1, 1, 540, 760);
    return patioT(c, t, "ouro") + ceuAberto(t, 540, 260, ease(t / 1.2)) + cam(c, clarao(540, 860, 620, 0.9) + turma(t, [["joao", 60, 1230, 1.8, { cara: "surpresa", cima: 0.6 }], ["pedro", 1020, 1230, 1.8, { cara: "surpresa", cima: 0.6 }]]) + J3(540, 1260, 2.3, t, { pose: [[0, "ora"], [0.3, "erguido"]], fala: 1, cara: "feliz", olhar: 0, cima: 0.9 }));
  }, { tr: "luz", musica: "gloria", som: [[0.4, "coro"]] }),
  Q12(28, 28, "Então veio uma voz do céu:", (t, d) => {
    const c = [540, lerp(900, 760, ease(t / d)), 1.04], u = ease((t - 0.2) / 0.7);
    return cam(c, ceu("ouro"), 0.08) + ceuAberto(t, 540, 400, 0.4 + 0.6 * u) + ondasDeVoz(540, 380, t) + cam(c, g(540, 1090, 1.6, fachada(1, "ouro")), 0.8) + cam(c, calcada("ouro")) + cam(c, [-280, -90, 110, 300, 480, 660, 850, 1040, 1230, 1400].map((x, i) => P(GENTE[i], x, 1250 + (i % 2) * 24, 1.7, t, { dir: x < 540 ? 1 : -1, pose: i % 3 ? "maos" : "ora", cara: "surpresa", olhar: 0.3, cima: 1, k: i * 1.7 })).join(""));
  }, { som: [[0.2, "trovao"], [0.7, "coro"]] }),
  Q12(28, 28, "“Não só já o glorifiquei,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 760);
    return jordao(c, t, "ouro") + ondasDeVoz(540, 300, t) + clarao(540, 330, 900, 1) + raios(540, 300, 1400, t, 30, 0.5) + feixe(540, -200, 540, 1200, 110, 380, 0.7) + cam(c, clarao(540, 860, 560, 0.9) + J3(540, 1290, 2.4, t, { pose: "ora", cara: "reza", olhar: 0, cima: 0.4 })) + g(540, lerp(330, 480, ease(t / d)), 1.5, pombaClara(t, 1));
  }, { tr: "luz", som: [[0.2, "coro"], [0.6, "agua"]] }),
  Q12(28, 28, "como ainda o glorificarei.”", (t, d) => {
    const u = ease(t / d), c = [540, 790, lerp(1.02, 1.14, u)], L = 0.4 + 0.6 * u;
    return cam(c, ceu("madrugada"), 0.08) + op(u, cam(c, ceu("ouro"), 0.08)) + cam(c, monte(980, 50, 1.2, "#a98694"), 0.4) + cam(c, `<path d="M-1200 1130 Q540 1100 2300 1130 V2400 H-1200Z" fill="#a8b06a"/><path d="M0 1150 Q20 640 540 580 Q1060 640 1080 1150Z" fill="#b5a0a0"/><path d="M120 800 Q300 590 560 580 Q860 600 980 800 Q760 690 540 700 Q300 690 120 800Z" fill="#8fae5f"/><path d="M380 1150 V900 Q540 740 700 900 V1150Z" fill="#fff8de"/>` + clarao(540, 980, 640 * L, 1) + raios(540, 960, 1300 * L, t, 32, 0.6) + g(850, 1060, 1.15, `<circle r="130" fill="#d9c9c0"/><circle r="96" fill="none" stroke="#b5a29a" stroke-width="10"/>`) + vezes(9, (i) => g(-260 + i * 200, 1220 + (i % 2) * 40, 1.2 * pop(t, 0.2 + i * 0.1, 0.4), flor(t, i, ["#fff", "#ffd98a", "#ffb9cb"][i % 3])))) + ondasDeVoz(540, 960, t) + bando(260 + t * 90, 420, t, 5, "#fff");
  }, { som: [[0.2, "coro"], [0.9, "trovao"]] }),

  Q12(29, 29, "O povo que estava ali e tinha ouvido a voz", (t, d) => {
    const c = chaves(t, [[0, 380, 800, 1.14], [d, 660, 800, 1.04]]);
    return patioT(c, t, "ouro") + cam(c, turma(t, [["idoso", 100, 1250, 2.1, { pose: "ouvido", cara: "surpresa" }], ["mulher", 330, 1245, 2.1, { cara: "surpresa" }], ["homem", 560, 1260, 2.15, { dir: 1, cara: "surpresa", pose: "coca" }], ["idosa", 790, 1245, 2.1, { cara: "surpresa" }], ["homem2", 1010, 1250, 2.1, { cara: "surpresa", pose: "queixo" }], ["mulher2", -130, 1240, 2.05, { cara: "surpresa" }]], { cima: 0.8 }));
  }, { tr: "funde", musica: "caminho", som: [[0.2, "trovao"]] }),
  Q12(29, 29, "dizia que tinha sido um trovão.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), f = t < 0.16 || (t > 0.75 && t < 0.86) ? 1 : 0;
    return patioT([540, 780, 1.15], t, "tarde") + op(0.85, nuvensO(t, 320, 9, "#7a7090")) + multiplica("#8a86b8", 0.3) + op(f * 0.7, ret("#fff")) + cam(c, P("menino", 860, 1310, 2.4, t, { dir: -1, pose: "tapa3", cara: "surpresa", cima: 0.5, olhar: 0.4 }) + P("homem", 330, 1290, 2.6, t, { pose: [[0, "procura"], [0.9, "peito"]], fala: [[0, 0], [0.6, 1]], cara: "surpresa", olhar: 0.7, cima: [[0, 0.8], [1, 0.2]] }) + P("idoso", 620, 1280, 2.3, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7, cima: 0.7 }) + P("mulher", 1090, 1270, 2.25, t, { dir: -1, pose: "ora", cara: "surpresa", cima: 0.7, olhar: 0.4 }));
  }, { som: [[0.1, "trovao"], [0.8, "trovao"]] }),
  Q12(29, 29, "Outros diziam: “Um anjo lhe falou.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = pop(t, 0.5, 0.45);
    return patioT([540, 780, 1.15], t, "ouro") + cam(c, P("mulher2", 290, 1290, 2.5, t, { pose: [[0, "maos"], [0.4, "ora"]], fala: [[0, 0], [0.7, 1]], cara: "riso", olhar: 0.6, cima: 0.3 }) + P("idosa", 740, 1310, 1.95, t, { dir: -1, pose: "ora", cara: "surpresa", olhar: 0.7 }) + P("menina2", 990, 1310, 2.4, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7, cima: 0.4 })) + bolha(660, 420, 1.2 * u, `<clipPath id="an12"><rect x="-206" y="-146" width="412" height="282" rx="108"/></clipPath><g clip-path="url(#an12)"><rect x="-220" y="-160" width="440" height="320" fill="#ffeec0"/>${clarao(0, -10, 200, 1)}${g(0, 196, 1.02, P("anjo", 0, 0, 1, t, { pose: "ora", cara: "feliz", voa: 1 }))}</g>`, -1);
  }, { tr: "funde", som: [[0.6, "coro"]] }),
  Q12(30, 30, "Jesus respondeu: “Esta voz não veio por causa de mim,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return patioT([540, 770, 1.3], t, "ouro") + cam(c, clarao(540, 820, 800, 0.8) + turma(t, [["homem", 80, 1420, 2.3, { cara: "surpresa" }], ["idosa", 1000, 1420, 2.3, { cara: "surpresa" }]]) + J3(540, 1450, 2.95, t, { pose: [[0, "maos"], [0.7, "peito"]], fala: [[0, 0], [0.8, 1]], cara: "feliz", olhar: [[0, -0.5], [1.4, 0.5]] }));
  }, { tr: "luz", musica: "sereno" }),
  Q12(30, 30, "mas por causa de vós.", (t, d) => {
    const c = chaves(t, [[0, 300, 800, 1.1], [d, 760, 800, 1.1]]);
    return patioT(c, t, "ouro") + clarao(540, 420, 900, 0.8) + cam(c, turma(t, [["menino2", 90, 1300, 2.6, { cara: "riso" }], ["mulher", 310, 1290, 2.3, { cara: "feliz" }], ["homem2", 550, 1290, 2.4, { dir: 1, cara: "surpresa" }], ["idoso", 800, 1290, 2.35, { cara: "feliz", pose: "ora" }], ["menina", 1010, 1305, 2.6, { cara: "riso", pose: "ora" }], ["mulher2", 1240, 1290, 2.3, { cara: "feliz" }], ["homem", -140, 1290, 2.3]], { cima: 0.4 }) + feixe(540, -300, 540, 1400, 300, 900, 0.4));
  }, { som: [[0.3, "coro"]] }),

  Q12(31, 31, "Agora é o juízo do mundo;", (t, d) => {
    const u = ease(t / d), c = [540, 760, lerp(1.08, 1, u)];
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 120, 1500), 0.12) + cam(c, clarao(lerp(-300, 240, u), 380, 1100, 1) + raios(lerp(-300, 240, u), 380, 1500, t, 30, 0.4) + mundo(540, 760, 330, t, { s: 0.001 }) + `<clipPath id="mu12"><circle cx="540" cy="760" r="331"/></clipPath><g clip-path="url(#mu12)">${escuro(lerp(60, 420, u), 560, lerp(330, 760, u), 0.92)}</g>`);
  }, { tr: "funde", musica: "tenso", som: [[0.3, "sombra"]] }),
  Q12(31, 31, "agora o príncipe deste mundo", (t, d) => {
    const c = zum(t, d, 1, 1.1), x = 540 + S(t * 3) * 8;
    return ret("#120e28") + cam(c, `<path d="M-1200 1120 Q540 1080 2300 1120 V2400 H-1200Z" fill="#1c1636"/>`) + treva(t, 1, 1, "#0a0820") + treva(t + 2, 1, -1, "#0a0820") + cam(c, clarao(540, 700, 620, 0.35) + g(x, 860, 2.6, `<path d="M-92 40 L-104 -70 L-54 -18 L0 -92 L54 -18 L104 -70 L92 40 Q0 62 -92 40Z" fill="#6a5580" stroke="#a48fc0" stroke-width="6"/>${[-60, 0, 60].map((q) => `<circle cx="${q}" cy="22" r="11" fill="#d04a55"/>`).join("")}`, S(t * 2) * 3)) + op(0.35, treva(t + 5, 1, 1, "#0d0a22"));
  }, { som: [[0.2, "sombra"], [0.9, "vento"]] }),
  Q12(31, 31, "será lançado fora.", (t, d) => {
    const u = ease((t - 0.15) / 0.8), c = zum(t, d, 1.04, 1);
    return cam(c, ceu("ouro"), 0.08) + clarao(300, 600, 1300, 1) + raios(300, 600, 2000, t, 36, 0.6) + cam(c, `<path d="M-1200 1120 Q540 1080 2300 1120 V2400 H-1200Z" fill="#a8b06a"/>` + vezes(7, (i) => g(-120 + i * 170, 1200 + (i % 2) * 40, 1.2 * pop(t, 0.5 + i * 0.08, 0.4), flor(t, i, ["#fff", "#ffd98a", "#ffb9cb"][i % 3])))) + op(1 - ease((t - 0.7) / 0.7), `<g transform="translate(${n1(1500 * u)} 0)">${treva(t, 1, 1, "#0a0820")}</g>` + g(540 + 900 * u, 860 - 260 * S(u * PI) + 300 * u, 2.6 * (1 - 0.6 * u), `<path d="M-92 40 L-104 -70 L-54 -18 L0 -92 L54 -18 L104 -70 L92 40 Q0 62 -92 40Z" fill="#6a5580" stroke="#a48fc0" stroke-width="6"/>`, 520 * u)) + clarao(540, 700, 900 * u, 0.7);
  }, { tr: "luz", som: [[0.1, "estouro"], [0.5, "coro"]] }),

  Q12(32, 32, "E eu, quando for levantado da terra,", (t, d) => {
    const u = ease(t / d), c = [540, lerp(900, 760, u), 1.04];
    return cam(c, ceu("tarde"), 0.08) + cam(c, clarao(540, 560, 1000, 1) + raios(540, 540, 1400, t, 32, 0.45), 0.6) + cam(c, monte(1040, 30, 1, "#a8644a"), 0.4) + cam(c, `<path d="M-1200 1200 Q240 1170 540 1020 Q840 1170 2300 1200 V2400 H-1200Z" fill="#5f3a44"/>` + crucificado(540, lerp(1130, 1040, sai(t / 1.4)), 1.3, t, {}));
  }, { tr: "funde", musica: "gloria", som: [[0.3, "coro"]] }),
  Q12(32, 32, "atrairei a mim todas as coisas.”", (t, d) => {
    const u = ease(t / (d * 0.95)), c = [540, 800, lerp(1.12, 1, u)], l = [["idosa", 170, 1290, 1.7], ["menino", 330, 1310, 1.8], ["mulher2", 20, 1300, 1.8], ["homem", 910, 1290, 1.7], ["menina2", 760, 1310, 1.8], ["idoso", 1070, 1300, 1.8], ["mulher", -170, 1300, 1.8], ["homem2", 1260, 1300, 1.8]];
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 600, 1200, 1) + raios(540, 600, 1700, t, 38, 0.55) + cam(c, `<path d="M-1200 1170 Q240 1140 540 1000 Q840 1140 2300 1170 V2400 H-1200Z" fill="#b5894f"/>` + crucificado(540, 1020, 0.95, t, {}) + l.map(([n, x, y, s], i) => P(n, x + (x < 540 ? -1 : 1) * 260 * (1 - u), y, s, t, { dir: x < 540 ? 1 : -1, anda: u < 0.97 ? "anda" : 0, pose: u < 0.97 ? undefined : i % 2 ? "ora" : "peito", cara: "riso", olhar: 0.6, cima: 0.8, k: i * 1.7 })).join("") + g(lerp(330, 460, u), 1330, 1.2, ovelha(t * 2)) + g(lerp(760, 640, u), 1340, 1.1, vira(ovelha(t * 2, 2)))) + bando(lerp(-60, 240, u), 420, t, 5, "#fff");
  }, { tr: "luz", som: [[0.3, "coro"], [0.8, "passos"]] }),
  Q12(33, 33, "(Dizia isto para indicar", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(760, 960, 520, 0.9) + P("evangelista", 480, 1290, 2.6, t, { pose: "escreve", cara: "sereno", olhar: [[0, 0.4], [1, 0.1]], cima: -0.7, roupa: { cabelo: "#8d8478", barba: 1 } }) + g(560, 1180, 1.6, mesa(300)) + g(560, 1130, 0.7, `<rect x="-150" y="-20" width="300" height="24" rx="8" fill="#f8ecc9"/>`) + g(800, 1120, 1.35, lamparina(t)));
  }, { tr: "funde", musica: "noite", som: [[0.4, "vento"]] }),
  Q12(33, 33, "de que morte havia de morrer.)", (t, d) => {
    const u = ease(t / d), c = [540, 790, lerp(1.1, 1, u)];
    return cam(c, ceu("breu"), 0.06) + cam(c, clarao(540, 720, 760, 0.95), 0.5) + op(0.8, nuvensO(t, 330, 9, "#4a3a60")) + cam(c, `<path d="M-1200 1130 Q240 1090 540 960 Q840 1090 2300 1130 V2400 H-1200Z" fill="#2a2040"/>` + g(540, 980, 1.35, cruz12(1, "#1c1530", "#150f26")) + g(250, 1070, 0.95, cruz12(1, "#1c1530", "#150f26")) + g(830, 1070, 0.95, cruz12(1, "#1c1530", "#150f26"))) + poeira(t, 16);
  }, { som: [[0.3, "vento"]] }),

  Q12(34, 34, "O povo lhe respondeu:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return patioT(c, t, "tarde") + cam(c, clarao(850, 880, 420, 0.6) + J3(900, 1240, 2.2, t, { dir: -1, pose: "maos", cara: "sereno", olhar: 0.7 }) + turma(t, [["mulher", -60, 1240, 2], ["idoso", 150, 1255, 2.1, { pose: "queixo" }], ["homem", 440, 1270, 2.3, { pose: [[0, "maos"], [0.4, "passa"]], fala: [[0, 0], [0.5, 1]] }]]));
  }, { tr: "funde", musica: "caminho", som: [[0.3, "passos"]] }),
  Q12(34, 34, "“Nós ouvimos da Lei", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return galeria([540, 780, 1.1], t, "noite") + clarao(540, 880, 760, 0.8) + cam(c, turma(t, [["homem", 110, 1310, 2.15, { cara: "feliz", cima: 0.2 }], ["menino", 890, 1330, 2.4, { cara: "surpresa" }], ["mulher2", 1100, 1300, 2.1]]) + P("idoso", 540, 1290, 2.5, t, { pose: "parte1", fala: 1, cara: "sereno", olhar: S(t * 3) * 0.4, cima: -0.7 }) + g(540, 1070, 1.05, rolo(t, 1, 1, 6)));
  }, { tr: "luz" }),
  Q12(34, 34, "que o Cristo permanece para sempre.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 760);
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 130, 1500), 0.12) + clarao(540, 640, 900, 0.9) + raios(540, 640, 1400, t, 30, 0.35) + cam(c, g(540, 1080, 1.9, `<path d="M-120 0 V-250 Q0 -340 120 -250 V0Z" fill="#b5822a"/><path d="M-92 -20 V-236 Q0 -300 92 -236 V-20Z" fill="#8f2f3a"/><path d="M-150 0 V-110 H-104 V0Z M150 0 V-110 H104 V0Z" fill="${OURO}"/><rect x="-170" y="-14" width="340" height="34" rx="8" fill="${OURO}"/><rect x="-210" y="20" width="420" height="30" rx="8" fill="#b5822a"/>`) + g(540, 520 + S(t * 2) * 8, 1.7, `<path d="M-46 0 L-52 -56 L-25 -28 L0 -66 L25 -28 L52 -56 L46 0 Q0 14 -46 0Z" fill="#ffe28a" stroke="#b5822a" stroke-width="5"/>`)) + nuvensO(t, 1180, 9, "#c9b9e0");
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  Q12(34, 34, "Como, então, dizes:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return patioT([540, 770, 1.3], t, "tarde") + cam(c, P("idosa", 990, 1400, 2.3, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + P("homem", 430, 1420, 2.8, t, { pose: [[0, "peito"], [0.4, "ombros"]], fala: 1, cara: "surpresa", olhar: 0.6 }));
  }, { tr: "funde" }),
  Q12(34, 34, "‘É preciso que o Filho do Homem seja levantado’?", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 760), u = ease((t - 0.3) / 1);
    return patioT([540, 780, 1.1], t, "tarde") + op(0.6 * u, clarao(540, 480, 620, 1)) + cam(c, turma(t, [["idoso", 60, 1250, 2.1, { cima: 0.9 }], ["mulher", 290, 1260, 2.15, { cima: 0.9 }], ["homem2", 800, 1260, 2.15, { cima: 0.9 }], ["mulher2", 1030, 1250, 2.1, { cima: 0.9 }], ["menino", 545, 1300, 2.5, { cima: 1, dir: 1 }]], { cara: "surpresa" })) + op(u, bolha(540, 440, 1.15, `<clipPath id="lv12"><rect x="-206" y="-146" width="412" height="282" rx="108"/></clipPath><g clip-path="url(#lv12)"><rect x="-220" y="-160" width="440" height="320" fill="#ffd9a0"/>${clarao(0, -10, 220, 1)}${raios(0, -10, 300, t, 20, 0.4)}<path d="M-220 110 Q-60 100 0 60 Q60 100 220 110 V170 H-220Z" fill="#6f4240"/>${g(0, 72, 0.55, cruz12(1, "#7d4f2a", "#6b4426"))}</g>`, -1));
  }, { som: [[0.4, "sombra"]] }),
  Q12(34, 34, "Quem é esse Filho do Homem?”", (t, d) => {
    const c = chaves(t, [[0, 330, 800, 1.16], [d * 0.45, 330, 800, 1.18], [d * 0.9, 720, 800, 1.22]]);
    return patioT(c, t, "tarde") + cam(c, clarao(760, 860, 480, 0.8) + P("mulher", 250, 1280, 2.4, t, { pose: "ora", fala: [[0, 1], [d * 0.7, 0]], cara: "surpresa", olhar: 0.7, cima: 0.2 }) + P("homem2", -20, 1270, 2.2, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + J3(770, 1300, 2.6, t, { dir: -1, pose: "peito", cara: "feliz", olhar: [[0, 0.7], [d * 0.6, 0]] }));
  }, { som: [[0.5, "vento"]] }),

  Q12(35, 35, "Jesus lhes disse: “Ainda por um pouco de tempo", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1.02, 1.08);
    return cam(c, ceu("tarde"), 0.08) + cam(c, clarao(860, lerp(620, 740, u), 640, 1) + `<circle cx="860" cy="${n1(lerp(620, 750, u))}" r="96" fill="#fff0c0"/>`, 0.4) + cam(c, vezes(7, (i) => g(-360 + i * 300, 1040, 1, casa(220, 240 + (i % 3) * 60, CASAS11.tarde[i % 4]))), 0.6) + cam(c, calcada("tarde")) + multiplica("#a8607a", 0.12 + 0.2 * u) + cam(c, clarao(400, 860, 520, 0.8) + J3(400, 1310, 2.7, t, { pose: [[0, "maos"], [0.6, "passa"]], fala: [[0, 0], [0.7, 1]], cara: "feliz", olhar: [[0, 0.4], [0.9, 0.7]] }));
  }, { tr: "luz", musica: "sereno", som: [[0.4, "vento"]] }),
  Q12(35, 35, "a luz está convosco.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return patioT(c, t, "noite") + clarao(540, 840, 1000, 1) + raios(540, 820, 1100, t, 28, 0.35) + cam(c, J3(540, 1250, 2.4, t, { pose: "acolhe", cara: "riso", olhar: S(t * 2) * 0.5 }) + turma(t, [["idosa", 180, 1270, 2, { cara: "riso" }], ["homem", 910, 1270, 2, { cara: "riso" }], ["menino", 340, 1310, 2.1, { cara: "riso", cima: 0.7 }], ["menina", 745, 1310, 2.1, { cara: "riso", cima: 0.7 }], ["mulher2", -40, 1260, 1.95, { cara: "feliz" }], ["idoso", 1120, 1260, 1.95, { cara: "feliz" }]]));
  }, { som: [[0.3, "coro"]] }),
  Q12(35, 35, "Andai enquanto tendes a luz,", (t, d) => {
    const x = t * 80, c = [540 + x * 0.5, 790, 1.05];
    return campo(c, t, "tarde", { cidade: [900, 850, 0.7] }) + cam(c, clarao(860, 780, 520, 0.9), 0.4) + cam(c, turma(t, [["homem", 130, 1240, 2.05], ["mulher", 360, 1245, 2.05], ["menino2", 560, 1290, 2.1], ["idoso", 760, 1245, 2.05], ["idosa", -90, 1240, 2]].map(([n, X, y, s]) => [n, X + x, y, s, { dir: 1, anda: "anda", pose: undefined, cara: "riso" }])));
  }, { tr: "funde", som: [[0.2, "passos"], [0.8, "passos"]] }),
  Q12(35, 35, "para que as trevas não vos surpreendam;", (t, d) => {
    const u = ease(t / d), x = t * 60, c = [540, 790, 1.05];
    return campo(c, t, "tarde", { cidade: [900, 850, 0.7] }) + multiplica("#5a4a8a", 0.2 + 0.4 * u) + `<g transform="translate(${n1(lerp(-1700, -760, u))} 0)">${treva(t, 1, 1, "#14102e")}${treva(t + 3, 1, -1, "#0e0b24")}</g>` + cam(c, turma(t, [["mulher", 430, 1250, 2.1], ["menina2", 640, 1290, 2.2], ["homem2", 850, 1250, 2.15]].map(([n, X, y, s]) => [n, X + x, y, s, { dir: 1, anda: "corre", pose: undefined, cara: "surpresa", olhar: [[0, 0.7], [0.8, -0.6]] }])));
  }, { musica: "tenso", som: [[0.2, "sombra"], [0.7, "passos"]] }),
  Q12(35, 35, "porque quem caminha nas trevas", (t, d) => {
    const x = lerp(300, 560, t / d), c = [540, 800, 1.08];
    return ermoN(c, t) + multiplica("#2a2a5a", 0.6) + cam(c, P("homem", x, 1270, 2.4, t, { anda: "anda", pose: "tateia", cara: "surpresa", olhar: S(t * 3) * 0.7 }) + g(900, 1290, 1.3, pedra())) + escuro(540 + (x - 540) * 1.08, 860, 640, 0.9);
  }, { tr: "funde", som: [[0.2, "passos"], [0.9, "vento"]] }),
  Q12(35, 35, "não sabe para onde vai.", (t, d) => {
    const c = zum(t, d, 1.16, 1.02, 540, 880);
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 40, 700), 0.12) + cam(c, `<path d="M-1200 960 Q540 900 2300 960 V2500 H-1200Z" fill="#2b3160"/><path d="M430 1700 L480 1130 Q470 1060 60 1000 H190 Q500 1040 540 1100 Q580 1040 890 1000 H1020 Q610 1060 600 1130 L650 1700Z" fill="#454c80"/><path d="M480 1080 V1000 H600 V1080Z" fill="none"/>` + g(540, 1060, 1.1, `<path d="M0 0 V-190" stroke="#6b5a6a" stroke-width="18"/><path d="M0 -180 H-120 L-146 -154 L-120 -128 H0Z M0 -110 H120 L146 -84 L120 -58 H0Z" fill="#8a7684"/>`) + P("homem", 540, 1290, 2.2, t, { pose: "ombros", cara: "triste", olhar: [[0, -0.8], [0.7, 0.8], [1.4, -0.8]] })) + multiplica("#3a3a7a", 0.35) + escuro(540, 880, 860, 0.7);
  }, { som: [[0.3, "vento"]] }),
  Q12(36, 36, "Enquanto tendes a luz, crede na luz,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return patioT([540, 770, 1.2], t, "noite") + clarao(560, 900, 900, 1) + cam(c, J3(330, 1330, 2.65, t, { pose: "passa", fala: [[0, 1], [d - 0.4, 0]], cara: "feliz", olhar: 0.7, cima: -0.4 }) + P("menina", 790, 1340, 3.1, t, { dir: -1, pose: "oferece", cara: [[0, "surpresa"], [0.8, "riso"]], olhar: 0.6, cima: 0.4 }) + luzVela(590, 1000, 420, t) + g(560, 1020, 1.5, lamparina(t)));
  }, { tr: "luz", musica: "gloria", som: [[0.4, "coro"]] }),
  Q12(36, 36, "para que sejais filhos da luz.”", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1.2], [d, 540, 780, 1]]), l = [["mulher2", 60, 1240, 1.9], ["idoso", 290, 1230, 1.85], ["homem", 760, 1230, 1.85], ["idosa", 990, 1240, 1.9], ["menino", 180, 1310, 2.2], ["menina", 420, 1320, 2.2], ["menino2", 650, 1320, 2.2], ["menina2", 890, 1310, 2.2], ["mulher", -170, 1240, 1.9], ["homem2", 1220, 1240, 1.9]];
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 120, 1000), 0.12) + cam(c, monte(980, 40, 1.2, "#2f3f78"), 0.4) + cam(c, `<path d="M-1200 1090 Q540 1050 2300 1090 V2400 H-1200Z" fill="#4a4a7a"/>` + l.map(([n, x, y, s], i) => (t > i * 0.12 ? comLuz(n, x, y, s, t, { k: i * 1.7 }) : P(n, x, y, s, t, { k: i * 1.7, pose: "lampada" }))).join(""));
  }, { som: [[0.3, "coro"], [0.9, "risada"]] }),
  Q12(36, 36, "Depois de dizer isso, Jesus retirou-se", (t, d) => {
    const u = t / d, c = zum(t, d, 1.02, 1.08);
    return galeria(c, t, "tarde") + cam(c, turma(t, [["homem", 60, 1270, 2.1, { cara: "feliz" }], ["mulher", 280, 1280, 2.1, { cara: "surpresa" }]]) + clarao(lerp(560, 980, u), 900, 380, 0.6) + J3(lerp(560, 980, u), lerp(1230, 1180, u), lerp(2.2, 1.8, u), t, { anda: "anda", cara: "sereno", olhar: 0.7 }));
  }, { tr: "funde", musica: "noite", som: [[0.2, "passos"], [0.9, "passos"]] }),
  Q12(36, 36, "e escondeu-se deles.", (t, d) => {
    const c = chaves(t, [[0, 400, 800, 1.1], [d, 660, 800, 1.1]]);
    return patioT(c, t, "noite") + cam(c, turma(t, [["homem2", 200, 1250, 2.1, { pose: "procura", cara: "surpresa", olhar: S(t * 3) * 0.8 }], ["menina", 520, 1300, 2.3, { cara: "triste", olhar: S(t * 2.4 + 1) * 0.8, dir: 1 }], ["idosa", 880, 1250, 2.1, { cara: "surpresa", olhar: S(t * 2 + 2) * 0.8 }]]));
  }, { som: [[0.4, "vento"]] }),
];
