// inclui: 9-pecas.js
const laranja = (x, y, r = 22, rot = 0) => g(x, y, r / 22, `<circle r="22" fill="#f08a2e"/><circle cx="-7" cy="-8" r="6" fill="#ffc07a"/><path d="M0 -20 q10 -14 22 -8 q-8 12 -22 8Z" fill="#5e9e4a"/>`, rot);
const tapete = (t) => `<path d="M-90 0 Q0 ${n1(20 + S(t * 9) * 16)} 90 0 V150 Q0 ${n1(170 + S(t * 9) * 26)} -90 150Z" fill="#b8452f"/><path d="M-90 36 Q0 ${n1(56 + S(t * 9) * 16)} 90 36 M-90 112 Q0 ${n1(132 + S(t * 9) * 22)} 90 112" stroke="${OURO}" stroke-width="12" fill="none"/>`;
const caixote = (s = 1) => g(0, 0, s, `<rect x="-120" y="-110" width="240" height="110" rx="8" fill="#a56d3f"/><path d="M-120 -74 H120 M-120 -38 H120" stroke="#7d5230" stroke-width="8"/><path d="M-96 -110 V0 M96 -110 V0" stroke="#8a5a34" stroke-width="18"/>`);
const jarrao = (s = 1) => g(0, 0, s, `<ellipse rx="92" ry="14" fill="#000" opacity=".16"/><path d="M-50 -250 H50 Q46 -214 70 -190 Q120 -130 92 -50 Q76 0 0 2 Q-76 0 -92 -50 Q-120 -130 -70 -190 Q-46 -214 -50 -250Z" fill="#c67a45"/><rect x="-62" y="-266" width="124" height="28" rx="12" fill="#a9602f"/><path d="M-86 -130 Q0 -104 86 -130" stroke="${OURO}" stroke-width="12" fill="none"/>`);
const lameado = (x, y, s, u = 1) => op(u, g(x, y - 212 * s, s, `<path d="M-44 -10 q6 -20 34 -14 q30 -10 48 4 q12 18 -6 24 q-22 10 -40 4 q-34 4 -36 -18Z M-6 26 q14 -6 22 4 q-4 12 -18 8Z" fill="#7a4f2e"/>`));
const lembranca = (c) => c + `<rect x="-900" y="-400" width="2900" height="2900" fill="#e8c98a" opacity=".28"/>`;

const planos = [
  V9(1, 8, "Então os vizinhos", (t, d) => {
    const c = [540, 780, 1.03], u = (i) => ease((t - 0.1 - i * 0.18) / 0.35), sobe = (i) => 140 - 150 * u(i), T = d;
    return rua9(c, t) + cam(c, `<rect x="-1300" y="330" width="3700" height="830" fill="#ecd3a2"/><rect x="-1300" y="310" width="3700" height="40" fill="#c9a86e"/>${vezes(16, (i) => `<rect x="${-1200 + i * 230}" y="${400 + (i % 3) * 250}" width="90" height="34" rx="10" fill="#000" opacity=".05"/>`)}`
      + janela(210, 640, 1.35, g(0, sobe(0), 1, cre("avozinha", 0, 290, 1.35, t, { pose: "boca", cara: "surpresa", olhar: 0.4, cima: -0.7 })), u(0))
      + janela(850, 640, 1.35, g(0, sobe(1), 1, cre("ze", 0, 290, 1.35, t, { dir: -1, cara: "surpresa", olhar: 0.4, cima: -0.7 })), u(1))
      + janela(-330, 640, 1.35, g(0, sobe(2), 1, cre("avo", 0, 290, 1.35, t, { cara: "surpresa", olhar: 0.6, cima: -0.7 })), u(2))
      + janela(1390, 640, 1.35, g(0, sobe(3), 1, cre("tia", 0, 290, 1.35, t, { dir: -1, cara: "surpresa", olhar: 0.6, cima: -0.7 })), u(3))
      + ele(lerp(240, 720, t / T), 1240, 1.75, t, { anda: "anda", pose: "acena", cara: "riso", olhar: S(t * 4) * 0.6, cima: 0.8 }) + g(150, 1255, 1.2, galinha(t)));
  }, { tr: "luz", musica: "caminho", som: [[0.2, "porta"], [0.5, "porta"]] }),
  V9(1, 8, "e os que antes o tinham visto", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), q = cl((t - 0.6) / 1.2);
    return mercado(c, t) + cam(c, G(t, [["rute", 330, 1195, 2.2, { cara: "surpresa", pose: "boca", olhar: 0.6 }], ["avo", 80, 1210, 2, { cara: "surpresa" }], ["tia", -150, 1200, 2, { cara: "surpresa" }]]) + cre("ze", 760, 1205, 2.35, t, { dir: 1, pose: "carrega", cara: "surpresa", olhar: [[0, 0.6], [0.5, -0.7]], inclina: [[0, 0], [0.7, 0], [1, 8]] }) + g(840, 1000, 1.25, cesto()) + vezes(6, (i) => { const v = cl((t - 0.7 - i * 0.12) / 0.7); return v <= 0 ? laranja(780 + i * 26, 950 - (i % 2) * 18) : laranja(860 + i * 34 + 260 * v * (i % 2 ? 1 : -1.6), 950 + 300 * v * v - 60 * S(v * PI), 24, v * 400 * (i % 2 ? 1 : -1)); }) + P("menino", 1180, 1250, 1.9, t, { dir: -1, cara: "riso", pose: "aponta" }) + g(1330 - 120 * q, 1260, 1.4, vira(cabra(t, 0, { come: 1 }))));
  }, { som: [[0.8, "batida"], [1.1, "batida"]] }),
  V9(1, 8, "pedindo esmola diziam:", (t, d) => {
    const c = zum(t, d, 1.08, 1.16, 540, 850);
    return lembranca(rua9(c, t, "tarde") + cam(c, muroDaRua(-1300, 1130, 3700, 260) + eleSentado(540, 1220, 2.6, t, { pose: "pedeEsmola", cara: "reza", cima: 0.3 }, 66) + g(850, 1262, 1.5, tigela(1, 1)) + vezes(1, () => { const v = cl((t - 0.4) / 0.5); return g(850, lerp(820, 1205, v * v), v < 1 ? 1 : 0, moeda11(0, 0, 1)); }) + P("mulher2", lerp(1000, 1130, t / d), 1200, 2.1, t, { anda: "anda", pose: "carrega", cara: "feliz" }) + P("homem", lerp(80, -120, t / d), 1200, 2.1, t, { dir: -1, anda: "anda", cara: "serio" })));
  }, { tr: "funde", som: [[0.3, "passos"], [0.9, "batida"]] }),
  V9(2, 8, "“Não é este aquele que ficava sentado", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return rua9(c, t) + cam(c, ele(900, 1160, 1.5, t, { pose: "mostra", cara: "surpresa", olhar: 0.4, cima: -0.4, inclina: 6 }) + g(1010, 1165, 1.7, flor(t, 1, "#ff9bb0")) + bb(1010 + S(t * 3) * 26, 960 + C(t * 4) * 18, t) + cre("rute", 360, 1290, 2.6, t, { pose: "cochicha", fala: 1, cara: "surpresa", olhar: 0.6 }) + cre("avozinha", 60, 1300, 2.35, t, { pose: "boca", cara: "surpresa", olhar: 0.7 }) + cre("avo", -210, 1290, 2.3, t, { pose: "queixo", olhar: 0.7 }) + G(t, [["ze", 1290, 1200, 1.9, { cara: "surpresa" }]]));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V9(2, 8, "pedindo esmola?”", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 540, 900);
    return rua9(c, t) + cam(c, muroDaRua(-1300, 1130, 3700, 260) + `<ellipse cx="540" cy="1215" rx="330" ry="34" fill="#c9a05e" opacity=".7"/><path d="M700 1220 L800 820" stroke="#7d5230" stroke-width="20" stroke-linecap="round"/>` + g(450, 1225, 2.6, tigela(1, 1)) + g(230, 1230, 2, gato(t, 1)) + g(lerp(1300, 860, ease(t / 0.8)), 1262, 1.6, vira(galinha(t, 1, { anda: 1 }))) + g(1280, 1240, 1.6, jarrao()) + g(-260, 1240, 1.5, jarrao()));
  }, { som: [[0.4, "vento"]] }),
  V9(3, 8, "Uns respondiam: “É ele.”", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return rua9(c, t) + cam(c, ele(790, 1200, 2.3, t, { dir: -1, pose: "ombrinhos", cara: "riso", olhar: 0.5 }) + G(t, [["avozinha", 400, 1200, 2.1, { pose: "aponta", fala: 1, cara: "riso" }], ["ze", 180, 1190, 2.1, { pose: "aplaude", cara: "riso" }], ["menino2", 280, 1262, 1.9, { pose: "alegria", cara: "riso" }], ["tia", -50, 1205, 2.05, { cara: "riso", pose: "aponta" }], ["pastor", -270, 1200, 2, { cara: "riso" }], ["avo", 1100, 1200, 2, { pose: "cruzados", cara: "serio" }], ["rute", 1320, 1205, 2, { pose: "queixo", cara: "serio" }]]));
  }, { som: [[0.3, "risada"]] }),
  V9(4, 9, "Outros diziam: “Não é;", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return rua9(c, t) + cam(c, ele(290, 1200, 2.3, t, { pose: "ombros", cara: [[0, "riso"], [0.5, "surpresa"]], olhar: 0.6 }) + cre("avo", 700, 1200, 2.3, t, { dir: -1, pose: "nega", fala: 1, cara: "serio", olhar: [[0, -0.5], [0.4, 0.5], [0.8, -0.5], [1.2, 0.5]] }) + G(t, [["rute", 950, 1195, 2.1, { pose: "cruzados", cara: "serio" }], ["pastor", 1180, 1205, 2.1, { pose: "nega", cara: "serio" }], ["mulher2", 1390, 1200, 2, { pose: "queixo" }], ["avozinha", 20, 1200, 2, { pose: "quadril", cara: "surpresa" }], ["ze", -210, 1200, 2, { cara: "surpresa" }]]));
  }),
  V9(4, 9, "é outro que se parece com ele.”", (t, d) => {
    const u = ease((t - 0.2) / 0.6), c = [540, 780, lerp(1.02, 1.1, t / d)];
    return rua9(c, t) + cam(c, ele(700, 1450, 3, t, { dir: -1, pose: "soltos", cara: [[0, "surpresa"], [1.1, "riso"]], olhar: 0.6 }) + cre("avo", lerp(80, 330, u), 1455, 2.9, t, { pose: "queixo", cara: "serio", olhar: 0.7, cima: 0.1, inclina: 9 * u }) + G(t, [["pastor", 1080, 1440, 2.7, { pose: "queixo", cara: "serio" }], ["rute", 1370, 1440, 2.6, { cara: "surpresa" }], ["mulher2", -230, 1440, 2.6, { pose: "coca" }]]));
  }, { som: [[0.3, "passos"]] }),
  V9(5, 9, "Mas ele dizia:", (t, d) => {
    const u = ease((t - 0.05) / 0.4), c = zum(t, d, 1, 1.06);
    return rua9(c, t) + cam(c, g(540, 1230, 1.5, caixote()) + ele(540, lerp(1230, 1066, u), 2.1, t, { pose: "ergue", cara: "riso", olhar: S(t * 5) * 0.7, cima: 0.1 }) + G(t, [["avozinha", 190, 1215, 2, { cara: "surpresa", cima: 0.6 }], ["ze", -30, 1205, 2, { cara: "surpresa", cima: 0.6 }], ["avo", 890, 1215, 2, { cara: "surpresa", cima: 0.6 }], ["rute", 1110, 1205, 2, { cara: "surpresa", cima: 0.6 }], ["tia", -250, 1210, 1.95, { cima: 0.6 }], ["pastor", 1330, 1210, 1.95, { cima: 0.6 }]]));
  }, { som: [[0.3, "batida"]] }),
  V9(5, 9, "“Sou eu mesmo.”", (t, d) => rua9([540, 750, 1.3], t) + clarao(540, 760, 760, 0.7) + ele(540, 1500 - Math.abs(S(t * 5)) * 24, lerp(3.35, 3.5, t / d), t, { pose: [[0, "peito"], [0.7, "abre"]], fala: 1, cara: "riso", olhar: 0 }) + G(t, [["avozinha", -190, 1470, 2.6, { cara: "surpresa" }], ["avo", 1280, 1470, 2.6, { cara: "surpresa" }]]), { musica: "gloria", som: [[0.4, "risada"]], pausa: 0.7 }),
  V9(6, 10, "Perguntaram-lhe então:", (t, d) => {
    const u = ease(t / 0.7), c = zum(t, d, 1.04, 1.12), k = 60 * (1 - u);
    return rua9(c, t) + cam(c, G(t, [["pastor", 270 - k, 1140, 2, { olhar: 0.6 }], ["mulher2", 810 + k, 1140, 2, { olhar: 0.6 }]]) + ele(540, 1190, 2.2, t, { pose: "soltos", cara: "riso", olhar: S(t * 5) * 0.8 }) + G(t, [["avozinha", 190 - k * 2, 1235, 2.15, { inclina: 7 * u, fala: 1, pose: "maos", cara: "surpresa" }], ["avo", 890 + k * 2, 1235, 2.15, { inclina: 7 * u, fala: 1, pose: "maos", cara: "surpresa" }], ["ze", -60 - k * 2, 1215, 2.1, { inclina: 6, fala: 1 }], ["rute", 1140 + k * 2, 1215, 2.1, { inclina: 6, fala: 1 }], ["menino", 400, 1290, 1.7, { cima: 0.7, cara: "surpresa" }], ["menina", 690, 1290, 1.7, { cima: 0.7, cara: "surpresa" }]]));
  }, { musica: "caminho", som: [[0.1, "passos"], [0.4, "passos"]] }),
  V9(6, 10, "“Como foi que se abriram", (t, d) => {
    const c = zum(t, d, 1.05, 1.12, 540, 800);
    return rua9([540, 760, 1.35], t) + cam(c, cre("avozinha", 310, 1430, 2.9, t, { pose: "ombros", fala: 1, cara: "surpresa", olhar: 0.3, cima: 0.1 }) + cre("ze", 800, 1420, 2.9, t, { dir: -1, pose: "coca", cara: "surpresa", olhar: 0.3 }) + G(t, [["rute", -180, 1420, 2.7, { cara: "surpresa" }], ["pastor", 1270, 1420, 2.7, { cara: "surpresa" }]]) + pergunta(560, 420, 170, t, 0.4));
  }),
  V9(6, 10, "os teus olhos?”", (t, d) => {
    const z = lerp(5.4, 6.2, ease(t / d));
    return ceu("ouro") + clarao(540, 700, 900, 0.8) + ele(540, 740 + 212 * z, z, t, { pose: "soltos", cara: "surpresa", olhar: [[0, -0.8], [0.6, 0.8], [1.1, 0]], cima: [[0, 0], [0.6, 0.4], [1.2, 0]] }) + vezes(5, (i) => bb(100 + i * 230 + S(t * 2 + i) * 60, 330 + (i % 2) * 130 + C(t * 3 + i) * 40, t + i));
  }, { tr: "funde" }),
  V9(7, 11, "Ele respondeu:", (t, d) => {
    const c = zum(t, d, 1.03, 1.1, 540, 830);
    return rua9(c, t, "ouro") + cam(c, G(t, [["avo", 190, 1150, 1.9], ["avozinha", -40, 1160, 1.9], ["ze", 900, 1150, 1.9], ["rute", 1130, 1160, 1.9, { cara: "riso" }]]) + g(540, 1215, 1.6, caixote()) + eleSentado(540, 1050, 2.1, t, { pose: "prega", fala: 1, cara: "riso", olhar: S(t * 2) * 0.6, cima: -0.3 }, 60) + baixo("menino", 200, 1290, 2, t, { cara: "riso", olhar: 0.6, cima: 0.6 }) + baixo("menina2", 880, 1290, 2, t, { dir: -1, cara: "riso", olhar: 0.6, cima: 0.6, k: 3 }) + baixo("menino2", -90, 1280, 1.95, t, { cara: "riso", olhar: 0.6, cima: 0.6, k: 1 }) + baixo("menina", 1170, 1280, 1.95, t, { dir: -1, cara: "riso", olhar: 0.6, cima: 0.6, k: 5 }));
  }, { tr: "funde", musica: "sereno" }),
  V9(7, 11, "“Aquele homem que se chama Jesus", (t, d) => {
    const x = lerp(380, 560, t / d), c = zum(t, d, 1.02, 1.1);
    return rua9(c, t, "ouro") + clarao(x, 820, 900, 1) + raios(x, 800, 1200, t, 26, 0.35) + cam(c, J(x, 1210, 2.6, t, { anda: "anda", cara: "feliz", olhar: [[0, 0.5], [d * 0.6, 0]] }) + vezes(9, (i) => g(-420 + i * 240, 1290 + (i % 2) * 30, 1.3, flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3]))) + g(1130, 1200, 1.5, vira(ovelha(t, 1))) + g(-140, 1200, 1.4, ovelha(t, 3)));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V9(7, 11, "fez lama,", (t, d) => {
    const c = zum(t, d, 1.05, 1.14, 540, 860);
    return rua9(c, t, "ouro") + cam(c, `<ellipse cx="540" cy="1262" rx="300" ry="40" fill="#7a4f2e"/><ellipse cx="500" cy="1254" rx="180" ry="18" fill="#a9764a" opacity=".7"/>` + eleSentado(540, 1190, 2.3, t, { pose: "amassa", cara: "riso", olhar: S(t * 3) * 0.6, cima: -0.6 }, 62) + baixo("menino", 210, 1270, 2.2, t, { pose: "amassa", cara: "riso", olhar: 0.5, cima: -0.6 }) + baixo("menina2", 870, 1270, 2.2, t, { dir: -1, pose: "amassa", cara: "riso", olhar: 0.5, cima: -0.6, k: 3 }) + vezes(7, (i) => { const v = (t * 1.6 + i / 7) % 1; return `<circle cx="${n1(540 + (sem(i) - 0.5) * 560 * v)}" cy="${n1(1240 - 200 * v + 230 * v * v)}" r="${n1(7 + sem(i + 3) * 8)}" fill="#7a4f2e"/>`; }) + G(t, [["avozinha", -120, 1200, 2, { cara: "surpresa", pose: "tapa" }], ["avo", 1190, 1200, 2, { cara: "riso" }]]));
  }, { som: [[0.1, "agua"], [0.6, "agua"]] }),
  V9(7, 11, "passou-a nos meus olhos", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 540, 820);
    return rua9([540, 760, 1.3], t, "ouro") + cam(c, ele(320, 1450, 2.9, t, { pose: "apontaOlhos", fala: 1, cara: "riso", olhar: 0.6 }) + P("menino", 790, 1420, 3, t, { dir: -1, pose: "apontaOlhos", cara: "riso", olhar: 0.4 }) + g(0, 0, 1, g(790, 1420 - 162 * 3, [-3, 3], `<path d="M-40 -6 q8 -22 36 -14 q32 -10 46 6 q8 18 -8 22 q-20 10 -38 4 q-34 4 -36 -18Z" fill="#7a4f2e" opacity=".001"/>`)) + G(t, [["avozinha", 1240, 1420, 2.7, { cara: "surpresa", pose: "tapa" }], ["avo", -190, 1430, 2.6, { cara: "riso" }]]));
  }),
  V9(7, 11, "e me disse:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return rua9(c, t, "ouro") + cam(c, G(t, [["avo", 150, 1170, 2, { pose: "ouvido" }], ["ze", 930, 1170, 2, { pose: "ouvido" }], ["avozinha", -90, 1190, 2, { pose: "ouvido" }], ["rute", 1160, 1190, 2]]) + ele(540, 1200, 2.4, t, { pose: "um", fala: 1, cara: "feliz", olhar: [[0, -0.6], [d * 0.6, 0.6]] }) + G(t, [["menino", 330, 1270, 1.9, { cima: 0.6, cara: "riso" }], ["menina2", 760, 1270, 1.9, { cima: 0.6, cara: "riso" }]]));
  }),
  V9(8, 11, "‘Vai ao tanque de Siloé e lava-te.’", (t, d) => {
    const u = t / d, c = [lerp(300, 640, u), lerp(700, 830, u), lerp(0.98, 1.12, u)];
    return siloe(c, t, "ouro") + clarao(620, 1000, 800, 0.6) + cam(c, P("homem", 180, 1262, 1.9, t, { pose: "carrega", cara: "feliz", olhar: 0.4 }) + g(270, 1262, 1, jarrao(0.7)) + P("menina2", 860, 1262, 1.9, t, { dir: -1, pose: "alegria", cara: "riso" }) + respingos(720, 1120, t, 0.3, 8, 150) + g(1130, 1170, 1.4, pomba(t)) + g(1240, 1170, 1.3, vira(pomba(t, 2))));
  }, { tr: "luz", som: [[0.3, "agua"]] }),
  V9(9, 11, "Eu fui,", (t, d) => {
    const c = [lerp(480, 600, t / d), 900, 1.35], x = lerp(400, 660, t / d);
    return rua9(c, t, "ouro") + cam(c, `<path d="M-1300 1130 H2400 V2400 H-1300Z" fill="#dcc188"/>${vezes(14, (i) => `<ellipse cx="${-600 + i * 190}" cy="${1190 + (i % 3) * 50}" rx="60" ry="12" fill="#c9ab6c" opacity=".6"/>`)}` + ele(x, 1240, 1.9, t, { anda: "corre", pose: "cajado", mao: g(0, -20, 0.7, BASTAO), cara: "reza", cima: 0.3 }) + poeirao(x - 110, 1240, t, 0, 8, 0.8) + g(x + 260, 1262, 1.4, galinha(t, 1, { corre: 1, susto: 1 })));
  }, { tr: "funde", som: [[0, "passos"], [0.4, "passos"]] }),
  V9(9, 11, "lavei-me", (t, d) => {
    const c = zum(t, d, 1.06, 1.14, 540, 850);
    return rua9(c, t, "ouro") + cam(c, G(t, [["avo", 160, 1180, 2.1, { cara: "surpresa", pose: "pare" }], ["ze", 930, 1180, 2.1, { cara: "riso", pose: "pare" }], ["avozinha", -90, 1200, 2.1, { cara: "riso", pose: "tapa" }], ["rute", 1170, 1200, 2.1, { cara: "surpresa", pose: "pare" }]]) + ele(540, 1205, 2.4, t, { pose: "lavaRosto", cara: "dorme" }) + respingos(540, 760, t, 0.1, 22, 430) + g(330, 1290, 1.5, tigela(1.3, 0)));
  }, { som: [[0.1, "agua"], [0.5, "risada"]] }),
  V9(9, 11, "e agora enxergo.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return campo(c, t, "ouro", { cidade: [860, 880, 0.6] }) + clarao(540, 700, 900, 0.7) + cam(c, vezes(16, (i) => g(-520 + i * 140, 1250 + (i % 3) * 36, 1.6, flor(t, i, ["#fff", "#ff9bb0", "#ffd35c", "#b99be8"][i % 4]))) + ele(540, 1210, 2.7, t, { pose: "abre", cara: "riso", olhar: S(t * 4) * 0.9, cima: 0.4 }) + vezes(6, (i) => bb([90, 230, 860, 1010, -150, 1240][i] + S(t * 2 + i) * 40, [500, 800, 780, 480, 620, 640][i] + C(t * 3 + i) * 36, t + i))) + bando(700 + t * 80, 280, t, 5, "#fff");
  }, { tr: "luz", musica: "gloria", som: [[0.2, "passaros"]], pausa: 0.7 }),
  V9(10, 12, "Perguntaram-lhe: “Onde está ele?”", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return rua9(c, t) + cam(c, ele(560, 1190, 2.2, t, { cara: "feliz", pose: "soltos", olhar: S(t * 4) * 0.8 }) + g(930, 1230, 1.7, jarrao()) + cre("ze", 800, 1210, 2, t, { inclina: 24, pose: "espia", cara: "surpresa", olhar: 0.6, cima: -0.7 }) + G(t, [["avozinha", 240, 1200, 2.1, { fala: 1, pose: "ombros" }], ["avo", 20, 1190, 2, { dir: -1, pose: "espia", cara: "surpresa" }], ["rute", 1170, 1200, 2, { dir: 1, pose: "espia", cara: "surpresa" }], ["menino", 380, 1290, 1.8, { inclina: 14, cima: -0.7, pose: "espia" }], ["tia", -220, 1200, 2, { dir: -1, pose: "espia" }]]));
  }, { tr: "funde", musica: "caminho", som: [[0.4, "passos"]] }),
  V9(11, 12, "Respondeu: “Não sei.”", (t, d) => rua9([540, 750, 1.3], t) + ele(540, 1490, lerp(3.2, 3.35, t / d), t, { pose: "ombros", fala: 1, cara: "riso", olhar: [[0, -0.5], [0.8, 0.5]] }) + g(180, 1240, 1.6, galinha(t)) + G(t, [["avozinha", -200, 1470, 2.6, { pose: "coca" }], ["ze", 1290, 1470, 2.6, { pose: "coca" }]])),
];
