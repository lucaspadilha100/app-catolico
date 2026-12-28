// inclui: sexta1-dia.js
// quem incita são os chefes. no meio do povo há quem chore e quem se cale
const claudia = (x, y, s, t, o = {}) => P("mulher", x, y, s, t, { k: 5.4, cara: "triste", ...o, roupa: { tunica: "#efe6f2", manto: "#8a6aa8", veu: 0, pele: 0, cabelo: "#5c3a1f", coque: 1, faixa: OURO } });
const quarto = (c, t, dentro) => ret("#26264a") + cam(c, `<rect x="-1200" y="-300" width="3500" height="1500" fill="#3a3866"/><path d="M620 760 V420 Q760 250 900 420 V760Z" fill="#6f83c4"/><circle cx="790" cy="480" r="40" fill="#fff4d6"/><path d="M620 760 V420 Q760 250 900 420 V760" fill="none" stroke="#8f86c0" stroke-width="20"/><path d="M560 250 Q640 520 590 900 H520 V250Z M960 250 Q880 520 930 900 H1000 V250Z" fill="#8a6aa8"/><path d="M-1200 1130 H2300 V2400 H-1200Z" fill="#2b2a4e"/>` + feixe(790, 480, 420, 1250, 90, 420, 0.3) + dentro);

const planos = [
  S1(109, 109, "Mt 27,15", "No dia da festa,", (t, d) => {
    const x = t * 60, c = [500 + x, 780, 1.02];
    return viela(c, t, "dia") + cam(c, vezes(9, (i) => `<path d="M${-500 + i * 260} 470 Q${-370 + i * 260} ${560 + S(t * 1.6 + i) * 8} ${-240 + i * 260} 470" stroke="#7d9a5a" stroke-width="13" fill="none"/>${vezes(3, (j) => g(-435 + i * 260 + j * 65, 512 + (j === 1 ? 14 : 0), 0.34, flor(t, i + j, ["#ff9bb0", "#fff1a0", "#fff"][j])))}`) + [[6, 40, 1.8], [0, 260, 1.95], [8, 440, 1.95], [9, 640, 1.85], [3, 860, 1.95], [7, 1040, 1.95], [1, 1270, 1.85], [2, -190, 1.85]].map(([n, px, s], i) => um(n, px + x * 1.6, 1190 + (i % 2) * 34, s, t, { anda: "anda", cara: "sereno", olhar: 0.5, k: i * 1.6 })).join(""));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  S1(110, 109, "Mt 27,15", "o governador costumava soltar um preso, aquele que o povo quisesse.", emDois(0.45, (t, d) => {
    const u = ease((t - 0.2) / 0.9), c = [540, 790, lerp(1.08, 1.02, t / d)];
    return cela(c, t, clarao(980, 860, 720 * u, 0.9) + P("homem", lerp(330, 560, ease((t - 0.7) / 1.2)), 1200, 2.2, t, { anda: t > 0.8 ? "anda" : 0, pose: t > 0.8 ? undefined : "maos", cara: [[0, "triste"], [0.7, "surpresa"], [1.2, "feliz"]], olhar: 0.6, k: 2, roupa: { tunica: "#a89a80", manto: "#7f8896", cabelo: "#5a4a3a", longo: 1 } }) + sold(1, 960, 1200, 2.05, t, { dir: -1, pose: "cruzados", olhar: 0.6 }), { abre: u });
  }, (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return pretorio(c, t, "dia") + cam(c, pilatos(540, 1062, 2, t, { pose: "pare", olhar: S(t * 1.6) * 0.5, cima: -0.3 }) + sold(1, 250, 1060, 1.7, t, { pose: "cruzados" }) + sold(4, 830, 1060, 1.7, t, { dir: -1, pose: "cruzados" }) + plateia(t, FILAS, { k: 5, bracos: 0.25 }));
  }), { tr: "funde", som: [[0.3, "porta"]] }),
  S1(111, 111, "Mt 27,16", "Naquela ocasião, havia um preso famoso,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return cela(c, t, barrabas(540, 1230, 2.2, t, { ajoelha: 1, pose: "cruzados", inclina: 12, olhar: -0.2, cima: -0.7 }));
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  S1(112, 111, "Mt 27,16", "chamado Barrabás.", (t, d) => cela([540, 760, 1.35], t, "") + barrabas(540, 1420, lerp(2.8, 2.95, ease(t / d)), t, { pose: "cruzados", olhar: [[0, -0.3], [0.8, 0]], cima: [[0, -0.7], [0.8, 0]] }), { pausa: 0.4 }),
  S1(113, 113, "Mt 27,17", "Quando todos estavam reunidos,", (t, d) => {
    const c = chaves(t, [[0, 540, 830, 1.14], [d, 540, 780, 1]]), sobe = 60 * (1 - sai(t / d));
    return pretorio(c, t, "dia") + cam(c, sold(0, 300, 1060, 1.75, t, { pose: "cruzados" }) + sold(2, 780, 1060, 1.75, t, { dir: -1, pose: "cruzados" }) + g(0, sobe, 1, plateia(t * 1.5, FILAS, { k: 9 })));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  S1(113.5, 113, "Mt 27,17", "Pilatos lhes perguntou:", (t, d) => pretorio([540, 720, 1.5], t, "dia") + pilatos(540, 1480, 3.1, t, { pose: [[0, "maos"], [0.4, "pare"]], fala: [[0, 0], [0.7, 1]], olhar: [[0, -0.4], [d, 0.4]], cima: -0.3 })),
  S1(114, 113, "Mt 27,17", "“Quem quereis que eu vos solte:", (t, d) => {
    const c = zum(t, d, 1.04, 1.1);
    return pretorio(c, t, "dia") + cam(c, pilatos(540, 1062, 2.05, t, { pose: "abre", fala: 1, olhar: S(t * 2.4) * 0.6, cima: -0.3 }) + plateia(t, FILAS, { k: 9 }));
  }),
  S1(115, 113, "Mt 27,17", "Barrabás ou Jesus, que é chamado Cristo?”", (t, d) => {
    const v = t > d * 0.36, c = [lerp(440, 640, ease((t - d * 0.3) / 0.7)), 780, 1.12];
    return pretorio(c, t, "dia") + cam(c, sold(1, 40, 1062, 1.8, t, { olhar: 0.5 }) + barrabas(280, 1066, 2.15, t, { pose: "amarrado", mao: CORDA, olhar: 0, cima: -0.2 }) + pilatos(540, 1040, 1.85, t, { dir: v ? 1 : -1, pose: "leva", fala: 1, olhar: 0.6 }) + clarao(800, 720, 520, 0.9) + preso(800, 1066, 2.25, t, { olhar: 0, cima: -0.1 }) + sold(0, 1060, 1062, 1.8, t, { dir: -1, olhar: 0.5 }) + plateia(t, [[1230, 1.55]], { k: 3 }));
  }, { pausa: 0.6 }),
  S1(116, 116, "Mt 27,19", "Enquanto Pilatos estava sentado no tribunal,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return pretorio(c, t, "dia") + cam(c, pilatosSentado(540, 975, 2.1, t, { pose: [[0, "maos"], [1.2, "queixo"]], olhar: [[0, -0.5], [1, 0.5]] }) + sold(0, 200, 1060, 1.75, t, { pose: "cruzados" }) + sold(4, 880, 1060, 1.75, t, { dir: -1, pose: "cruzados" }) + plateia(t, FILAS, { k: 9 }));
  }, { tr: "funde" }),
  S1(117, 116, "Mt 27,19", "sua mulher lhe mandou dizer:", (t, d) => {
    const u = sai(t / 0.9), c = [560, 790, 1.08];
    return sala(c, t, "madrugada", { vista: "dia" }) + cam(c, clarao(300, 760, 460, 0.6) + claudia(290, 1210, 2.2, t, { pose: "oferece", mao: rolinho(0, -14, 0.8, -8), olhar: 0.7, cara: "triste" }) + P("homem2", lerp(980, 720, u), 1210, 2.05, t, { dir: -1, k: 2, anda: u < 0.95 ? "anda" : 0, pose: u < 0.95 ? undefined : "maos", cara: "sereno", olhar: 0.7, roupa: { tunica: "#d8c9a0", manto: "#7a8a9a", pele: 1, cabelo: "#5a3a22" } }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  S1(118, 116, "Mt 27,19", "“Não te envolvas com esse justo,", (t, d) => {
    const u = ease((t - 0.4) / 0.8), c = zum(t, d, 1.02, 1.08);
    return pretorio([540, 740, 1.25], t, "dia") + cam(c, clarao(800, 760, 480, 0.85) + preso(800, 1240, 2.3, t, { dir: -1, olhar: 0.2 }) + pilatos(330, 1250, 2.45, t, { pose: "segura", cara: [[0, "serio"], [0.6, "surpresa"], [1.6, "triste"]], olhar: [[0, 0.3], [1.5, 0.8]], cima: [[0, -0.6], [1.5, 0]] }) + op(u, g(500, 860, 1, `<rect x="-86" y="-100" width="172" height="200" rx="10" fill="#fffaf0"/><rect x="-100" y="-112" width="200" height="26" rx="12" fill="#c9a062"/><rect x="-100" y="88" width="200" height="26" rx="12" fill="#c9a062"/><path d="M-56 -56 H56 M-56 -22 H44 M-56 12 H56 M-56 46 H20" stroke="#8a7a68" stroke-width="9" stroke-linecap="round"/>`)));
  }, { tr: "funde" }),
  S1(119, 116, "Mt 27,19", "porque hoje, em sonho,", (t, d) => {
    const u = ease(t / 1.2), c = [VISTA[0] ? 540 : 400, 785, lerp(1.02, 1.06, t / d)];
    return quarto(c, t, `<rect x="60" y="1000" width="800" height="130" rx="26" fill="#6b4a6a"/><rect x="60" y="960" width="800" height="90" rx="40" fill="#d8cfe8"/><ellipse cx="220" cy="950" rx="130" ry="52" fill="#fffaf0"/>` + g(720, 985, 1, claudia(0, 0, 2.1, t, { cara: "dorme", pose: "maos" }), -86) + `<path d="M40 1010 Q460 900 880 1000 V1168 H40Z" fill="#8a6aa8"/><path d="M120 1010 Q460 940 820 1010" stroke="#fff" stroke-opacity=".2" stroke-width="9" fill="none"/>`) + op(u, clarao(620, 420, 420, 0.4) + poeira(t, 20));
  }, { tr: "luz", som: [[0.2, "vento"]] }),
  S1(120, 116, "Mt 27,19", "sofri muito por causa dele.”", (t, d) => {
    const u = ease(t / 1.3), c = zum(t, d, 1.02, 1.1);
    return quarto(c, t, "") + multiplica("#5a5a9a", 0.35) + cam(c, op(0.95 * u, clarao(700, 640, 620, 0.95) + J(720, 1030, 2.1, t, { cara: "triste", olhar: -0.3, cima: 0 })) + `<g opacity="${(0.5 * u).toFixed(2)}">${nuvem(480, 1010, 1.3, 0.8, "#cfc8f0")}${nuvem(900, 1030, 1.3, 0.8, "#cfc8f0")}</g>` + claudia(300, 1290, 2.5, t, { pose: "noPeito", lagrima: 1, olhar: 0.7, cima: 0.4 }));
  }, { tr: "funde", pausa: 0.8, som: [[0.5, "sombra"]] }),
  S1(121, 121, "Mt 27,20", "Mas os chefes dos sacerdotes e os anciãos", (t, d) => pretorio([400, 720, 1.4], t, "tempestade") + chefe(0, VISTA[0] ? 260 : 330, 1440, 2.8, t, { pose: "cochicha", fala: 1, olhar: [[0, 0.2], [0.6, 0.8]] }) + chefe(2, 790, 1440, 2.7, t, { dir: -1, pose: "queixo", olhar: [[0, 0.7], [1.2, 0.2]] }), { tr: "funde", musica: "tenso", som: [[0.2, "vento"]] }),
  S1(122, 121, "Mt 27,20", "convenceram o povo a pedir Barrabás", (t, d) => {
    const x = lerp(120, 330, ease(t / d)), c = [540, 790, 1.06];
    return pretorio(c, t, "tempestade") + cam(c, um(3, 590, 1200, 2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6 }) + um(0, 830, 1210, 2.05, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.4 }) + chefe(1, x, 1235, 2.2, t, { anda: t < d * 0.7 ? "anda" : 0, pose: "cochicha", fala: 1, olhar: 0.8 }) + chefe(0, 1090, 1240, 2.15, t, { dir: -1, pose: "cochicha", fala: 1, olhar: 0.8 }) + um(2, -100, 1200, 1.95, t, { pose: "cruzados", cara: "triste", olhar: 0.2, cima: -0.5 }) + chora(1, 1340, 1210, 2, t, { dir: -1 }));
  }, { som: [[0.1, "passos"]] }),
  S1(123, 121, "Mt 27,20", "e a pedir a morte de Jesus.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return pretorio(c, t, "tempestade") + multiplica("#5a5a88", 0.35) + cam(c, clarao(540, 720, 560, 0.9) + preso(540, 1064, 2.25, t, { olhar: 0, cima: -0.2 }) + vulto(chefe(1, 80, 1240, 2.1, t, { pose: "leva" }) + chefe(0, 1000, 1240, 2.1, t, { dir: -1, pose: "leva" }), "#2a2746") + plateia(t, [[1330, 1.7]], { k: 9 }));
  }, { pausa: 0.4, som: [[0.3, "sombra"]] }),
  S1(124, 124, "Mt 27,22", "Pilatos lhes disse: “Então, que farei de Jesus,", (t, d) => {
    const u = sai(t / 1.3), c = [540, 790, lerp(1.02, 1.1, t / d)];
    return pretorio(c, t, "tempestade") + cam(c, clarao(780, 760, 440, 0.8) + preso(780, 1062, 2.1, t, { dir: -1, olhar: 0.3 }) + pilatos(lerp(360, 420, u), 1062, 2.15, t, { anda: u < 0.95 ? "anda" : 0, pose: u < 0.95 ? "maos" : [[0, "maos"], [2.2, "leva"]], fala: [[0, 0], [1.2, 1]], olhar: [[0, -0.4], [2.4, 0.7]] }) + plateia(t, FILAS, { k: 9 }));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  S1(125, 124, "Mt 27,22", "que é chamado Cristo?”", (t, d) => pretorio([540, 700, 1.6], t, "tempestade") + clarao(540, 740, 760, 0.95) + feixe(540, 0, 540, 1400, 90, 330, 0.4) + preso(540, 1480, lerp(3.05, 3.2, ease(t / d)), t, { olhar: [[0, -0.3], [0.9, 0]], cima: -0.1 }), { pausa: 0.4 }),
  S1(126, 126, "Mt 27,23", "Todos responderam: “Seja crucificado!”", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.1, t / d)];
    return pretorio([540, 740, 1.25], t, "tempestade") + multiplica("#5a5a88", 0.3) + cam(c, vulto(vezes(11, (i) => gente15(-560 + i * 225, 1180 + (i % 2) * 30, 2.5, i + 3, t, { bracos: t > 1.3 ? 0.7 : 0.1 })), "#3a3759") + chefe(1, 60, 1240, 2.15, t, { pose: [[0, "cochicha"], [1.3, "grita"]], fala: [[0, 0], [1.3, 1]], cara: "bravo", olhar: 0.6 }) + chefe(0, 330, 1265, 2.3, t, { pose: [[0, "maos"], [1.3, "grita"]], fala: [[0, 0], [1.3, 1]], cara: "bravo", olhar: 0.6 }) + chefe(2, 1060, 1250, 2.2, t, { dir: -1, pose: [[0, "maos"], [1.3, "grita"]], fala: [[0, 0], [1.3, 1]], cara: "bravo", olhar: 0.6 }) + clarao(720, 940, 300, 0.7) + chora(1, 740, 1290, 2.2, t, { dir: -1, olhar: -0.3 }));
  }, { tr: "funde", pausa: 0.4, som: [[1.3, "trovao"]] }),
  S1(127, 127, "Mt 27,23", "O governador disse: “Mas que mal ele fez?”", emDois(0.5, (t, d) => pretorio([420, 730, 1.45], t, "tempestade") + pilatos(560, 1470, 3, t, { dir: -1, pose: [[0, "maos"], [0.6, "abre"]], fala: [[0, 0], [0.6, 1]], cara: "triste", olhar: [[0, 0.7], [d, -0.2]] }), (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return memoria(praia(c, t) + clarao(600, 760, 700, 0.6) + cam(c, J(660, 1210, 2.4, t, { dir: -1, pose: "leva", cara: "feliz", olhar: 0.7, cima: -0.3 }) + P("leproso", 300, 1240, 2.1, t, { ajoelha: 1, pose: "ora", cara: [[0, "triste"], [0.4, "feliz"]], olhar: 0.7, cima: 0.6 }) + um(8, 910, 1245, 2, t, { dir: -1, cara: "feliz", olhar: 0.7, cima: 0.5 })));
  }), { tr: "funde", som: [[1.8, "coro"]] }),
  S1(128, 128, "Mt 27,23", "Eles, porém, gritavam ainda mais:", (t, d) => {
    const c = [540, 800, lerp(1.02, 1.1, t / d)];
    return pretorio([540, 740, 1.25], t, "tempestade") + multiplica("#5a5a88", 0.4) + cam(c, vulto(vezes(11, (i) => gente15(-560 + i * 225, 1210 + (i % 2) * 40, 2.7, i + 3, t, { bracos: 1 })), "#3a3759") + vulto(vezes(11, (i) => gente15(-450 + i * 225, 1330, 2.7, i + 30, t, { bracos: 0.6 })), "#2a2746") + clarao(540, 900, 560, 0.75) + chora(9, 270, 1250, 2.1, t, { olhar: 0.3 }) + chora(1, 560, 1265, 2.3, t, { pose: "noPeito", olhar: [[0, -0.4], [1.2, 0.3]], cima: 0.2 }) + um(8, 790, 1290, 2.05, t, { dir: -1, pose: "abraca", cara: "triste", olhar: 0.7, cima: 0.3 }) + (VISTA[0] ? um(2, 60, 1240, 2.1, t, { cara: "triste", cima: -0.6 }) + um(0, 1040, 1240, 2.15, t, { dir: -1, cara: "triste", pose: "nosOlhos" }) : ""));
  }, { tr: "funde", som: [[0.2, "trovao"]] }),
  S1(129, 128, "Mt 27,23", "“Seja crucificado!”", (t, d) => {
    const u = sai(t / 0.9), c = [540, 790, 1.06];
    return pretorio([540, 740, 1.3], t, "tempestade", { semCortina: 1 }) + multiplica("#4a4a78", 0.4) + g(lerp(1300, 800, u), 1290, [1.9, 1.75], `<path d="M-26 60 V-560 H26 V60Z M-210 -470 H210 V-420 H-210Z" fill="#17122a" opacity=".5"/>`, 7) + cam(c, clarao(540, 740, 480, 0.8) + preso(540, 1230, 2.4, t, { cara: [[0, "serio"], [0.6, "reza"]], olhar: 0, cima: -0.1 }));
  }, { pausa: 0.8, som: [[0.1, "sombra"]] }),
  S1(130, 130, "Jo 19,1", "Então Pilatos tomou Jesus e o mandou açoitar.", (t, d) => {
    const x = lerp(330, 560, t / d), c = [lerp(480, 580, t / d), 790, 1.04];
    return patio(c, t, "tarde", { luz: 0.6 }) + multiplica("#7a6a90", 0.35) + cam(c, g(900, 1100, 0.95, coluna1(t, { nua: 1 })) + clarao(x, 860, 480, 0.8) + sold(0, x + 230, 1170, 1.85, t, { anda: "anda", olhar: 0.4 }) + preso(x, 1190, 2.05, t, { anda: "anda", olhar: 0.4 }) + sold(1, x - 230, 1180, 1.85, t, { anda: "anda", olhar: 0.4 }));
  }, { tr: "funde", musica: "noite", som: [[0.2, "passos"], [1.4, "passos"]] }),
  mudo1(130.5, "Jo 19,1", 2.9, (t, d) => {
    const c = [lerp(600, 540, t / d), 790, lerp(1.1, 1, t / d)];
    return patio(c, t, "tarde", { luz: 0.6 }) + multiplica("#6a5a88", 0.5) + cam(c, clarao(400, 820, 560, 0.75) + `<path d="M390 1180 L1100 1330 H1300 L490 1180Z" fill="#2a1c33" opacity=".35"/>` + g(400, 1190, 1, coluna1(t)) + g(610, 1216, 1, bloco15() + g(0, -98, 0.95, dobradas())) + sold(1, 890, 1220, 2.2, t, { pose: [[0, "maos"], [1.2, "nosOlhos"]], cara: "triste", olhar: 0.6, cima: -0.5, inclina: 8 })) + poeira(t, 20);
  }, { som: [[0.6, "vento"]] }),
];
