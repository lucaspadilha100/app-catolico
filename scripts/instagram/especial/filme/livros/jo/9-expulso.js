// inclui: 9-pecas.js
const rabiscos = (x, y, t, s = 1) => vezes(5, (i) => { const u = (t * 0.9 + i / 5) % 1; return `<path d="M${n1(x + (i - 2) * 60 * s)} ${n1(y - 60 * u)} q18 -26 30 0 t30 0 M${n1(x + (i - 2) * 60 * s + 4)} ${n1(y + 26 - 60 * u)} l40 -8" stroke="#2a1a33" stroke-width="10" fill="none" stroke-linecap="round" opacity="${(S(u * PI) * 0.8).toFixed(2)}"/>`; });
const roloSemFim = (t, y = 1262) => { let p = ""; const n = Math.floor(6 + t * 9); for (let i = 0; i <= 46; i++) p += ` L${1180 - i * 34} ${n1(y + S(i * 0.55 + t * 1.5) * 9)}`; return `<path d="M1180 ${y}${p}" stroke="#d9bd84" stroke-width="62" fill="none"/><path d="M1180 ${y}${p}" stroke="#f8ecc9" stroke-width="50" fill="none"/>${vezes(Math.min(n, 40), (i) => `<path d="M${1130 - i * 38} ${n1(y - 12 + S(i * 0.6 + t * 1.5) * 9)} h22 M${1130 - i * 38} ${n1(y + 6 + S(i * 0.6 + t * 1.5) * 9)} h16" stroke="#a5855a" stroke-width="7"/>`)}`; };

const planos = [
  V9(1, 24, "Então chamaram de novo o homem", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), u = ease((t - 0.3) / 0.7);
    return rua9(c, t, "tarde") + cam(c, muroDaRua(-1300, 1130, 1850, 230) + ele(420, 1210, 2.2, t, { pose: "mostra", cara: [[0, "riso"], [0.9, "surpresa"]], olhar: [[0, -0.5], [0.9, 0.9]], cima: [[0, -0.3], [0.9, 0.1]] }) + P("menina", 170, 1250, 1.9, t, { pose: "oferece", mao: g(0, -10, 1.1, flor(t, 1, "#ff9bb0")), cara: "riso", cima: 0.4, olhar: 0.6 }) + P("menino2", -50, 1250, 1.85, t, { pose: "alegria", cara: "riso", olhar: 0.6 }) + ch(1, lerp(1080, 880, u), 1200, 2.15, t, { dir: -1, anda: u < 0.95 ? "anda" : 0, pose: "puxa", fala: 1, cara: "serio", olhar: 0.7 }) + g(1230, 1235, 1.5, jarrao9()));
  }, { tr: "funde", musica: "caminho", som: [[0.4, "passos"]] }),
  V9(1, 24, "que tinha sido cego", (t, d) => {
    const u = t / d, c = [540, lerp(820, 780, u), lerp(1, 1.14, u)];
    return portaDaSinagoga(c, t, ease(t / 0.5), { cor: "#d3a87c", meio: clarao(540, 800, 600, 1) }) + cam(c, ele(lerp(250, 415, u), lerp(1290, 1185, u), lerp(2.1, 1.75, u), t, { anda: "anda", cara: "feliz", olhar: S(t * 3) * 0.8, cima: 0.7 }) + ch(1, lerp(720, 690, u), lerp(1270, 1180, u), lerp(2, 1.7, u), t, { anda: "anda", cara: "serio", dir: -1 }) + g(-150, 1230, 1.5, jarrao9()) + g(1240, 1230, 1.5, jarrao9()) + g(-330, 1245, 1.5, pomba(t)));
  }, { som: [[0.1, "porta"], [0.6, "passos"]] }),
  V9(2, 24, "e lhe disseram: “Dá glória a Deus.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return conselho(c, t, "tarde") + cam(c, fila(t, [[2, 260, 1205, 2.5, { fala: 1, pose: "apontaAlto", cima: 0.4 }], [1, -20, 1195, 2.2, { pose: "cruzados" }], [0, -260, 1205, 2.15], [3, 990, 1200, 2.25, { pose: "queixo" }], [4, 1240, 1205, 2.15, { pose: "cruzados" }]]) + ele(680, 1215, 2.25, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.5, cima: 0.7 }));
  }, { tr: "funde", musica: "tenso" }),
  V9(2, 24, "Nós sabemos que esse homem é um pecador.”", (t, d) => {
    const k = Math.floor(t * 2.4) % 2;
    return conselho([540, 760, 1.35], t, "tarde") + cam(zum(t, d, 1.02, 1.1, 540, 800), fila(t, [[1, 130, 1440, 2.8, { pose: "cruzados" }], [4, 950, 1440, 2.8, { pose: "cruzados" }], [2, 540, 1465, 3, { fala: 1, pose: "nega", dir: 1, olhar: S(t * 3) * 0.6 }], [0, -210, 1440, 2.7, { pose: "cruzados" }]]) + ch(3, 1300, 1440, 2.7, t, { dir: -1, cara: "triste", cima: -0.5, olhar: k ? 0.3 : 0.6 }));
  }),
  V9(3, 25, "Ele respondeu: “Se ele é pecador, eu não sei.", (t, d) => {
    const c = zum(t, d, 1.03, 1.12);
    return conselho(c, t, "tarde") + cam(c, fila(t, [[2, 120, 1190, 2.2], [1, -120, 1200, 2.15], [3, 960, 1190, 2.2], [4, 1200, 1200, 2.15]]) + ele(540, 1220, 2.5, t, { pose: [[0, "maos"], [0.7, "ombros"]], fala: 1, cara: "feliz", olhar: [[0, -0.6], [d * 0.5, 0.6]] }));
  }, { musica: "sereno" }),
  V9(3, 25, "Só sei uma coisa:", (t, d) => conselho([540, 760, 1.35], t, "tarde") + clarao(540, 740, 800, 0.7) + ele(540, 1490, lerp(3.1, 3.35, t / d), t, { pose: "um", fala: 1, cara: "feliz", olhar: 0 }) + fila(t, [[2, -190, 1460, 2.7, { cara: "surpresa" }], [3, 1280, 1460, 2.7, { cara: "surpresa" }]])),
  V9(3, 25, "eu era cego", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return ret("#0d0b1c") + clarao(540, 900, 520, 0.35) + cam(c, vezes(4, (i) => { const u = (t * 0.5 + i / 4) % 1; return `<circle cx="640" cy="1190" r="${n1(60 + 520 * u)}" fill="none" stroke="#8f86c4" stroke-width="7" opacity="${((1 - u) * 0.5).toFixed(2)}" transform="translate(0 ${n1(1190 * 0.72)}) scale(1 .28)"/>`; }) + ele(540, 1200, 2.4, t, { pose: "cajado", mao: g(0, -20, 0.68, BASTAO), cara: "reza", cima: 0.3, inclina: S(t * 2) * 2 })) + multiplica("#5c5a94", 0.45);
  }, { tr: "funde", som: [[0.2, "sombra"], [0.7, "batida"]], pausa: 0.5 }),
  V9(3, 25, "e agora vejo.”", (t, d) => {
    const u = ease(t / 0.6), c = zum(t, d, 1.02, 1.12);
    return campo(c, t, "dia", { cidade: [860, 880, 0.6] }) + sol(840, 380, 74, t) + clarao(540, 760, 900 * u, 0.7) + cam(c, vezes(18, (i) => g(-540 + i * 130, 1250 + (i % 3) * 34, 1.7 * pop(t, 0.05 + (i % 6) * 0.07, 0.4), flor(t, i, ["#ff6f61", "#ffd35c", "#b99be8", "#fff", "#ff9bb0"][i % 5]))) + ele(540, 1210, 2.8, t, { pose: "ergue", cara: "riso", olhar: S(t * 4) * 0.8, cima: 0.2 }) + bb(200 + S(t * 2) * 40, 560, t) + bb(900 + S(t * 3) * 40, 660, t + 1) + bb(-150, 640, t + 2) + bb(1230, 540, t + 1) + g(1080, 1210, 1.5, vira(ovelha(t, 2))) + g(-60, 1210, 1.5, ovelha(t, 1))) + bando(120 + t * 60, 330, t, 5, "#fff");
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"], [0.7, "passaros"]], pausa: 0.9 }),
  V9(4, 26, "Então lhe perguntaram:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), u = ease(t / 0.6);
    return conselho(c, t, "tarde") + cam(c, ele(540, 1190, 2.2, t, { pose: "soltos", cara: "surpresa", olhar: S(t * 5) * 0.9 }) + fila(t, [[2, 215, 1220, 2.35, { fala: 1, inclina: 9 * u }], [1, -40, 1205, 2.2, { inclina: 6 * u }], [3, 875, 1220, 2.35, { inclina: 9 * u, fala: 1 }], [4, 1130, 1205, 2.2, { inclina: 6 * u }], [0, 1370, 1205, 2.1]]));
  }, { tr: "funde", musica: "caminho", som: [[0.1, "passos"]] }),
  V9(4, 26, "“O que foi que ele te fez?", (t, d) => conselho([600, 760, 1.35], t, "tarde") + cam(zum(t, d, 1.02, 1.1, 540, 800), ch(2, 340, 1460, 3, t, { pose: "oferece", fala: 1, olhar: 0.7, inclina: 4 }) + ele(860, 1460, 2.8, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6 }) + fila(t, [[1, -180, 1440, 2.6], [0, 1390, 1440, 2.6]]))),
  V9(4, 26, "Como te abriu os olhos?”", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 790);
    return conselho([540, 760, 1.35], t, "tarde") + cam(c, ele(330, 1460, 2.8, t, { pose: "apontaOlhos", cara: "riso", olhar: 0.6 }) + ch(4, 820, 1460, 3, t, { dir: -1, pose: "ombros", fala: 1, cara: "surpresa", olhar: 0.7 }) + fila(t, [[3, 1330, 1440, 2.7, { pose: "queixo" }], [1, -200, 1440, 2.6]]));
  }),
  V9(5, 27, "Ele respondeu: “Eu já vos disse,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return conselho(c, t, "tarde") + cam(c, fila(t, [[2, 150, 1195, 2.2, { pose: "ouvido" }], [1, -90, 1205, 2.15, { pose: "ouvido" }], [3, 940, 1195, 2.2, { pose: "ouvido" }], [4, 1180, 1205, 2.15, { pose: "ouvido" }]]) + ele(540, 1220, 2.45, t, { pose: [[0, "peito"], [d * 0.45, "ombros"]], fala: 1, cara: "riso", olhar: S(t * 2.4) * 0.8 }));
  }),
  V9(5, 27, "e vós não me ouvistes.", (t, d) => conselho([540, 760, 1.35], t, "tarde") + cam(zum(t, d, 1.02, 1.1, 540, 800), ele(300, 1460, 2.9, t, { pose: "aponta", fala: 1, cara: "riso", olhar: 0.7 }) + ch(4, 800, 1460, 2.95, t, { dir: -1, pose: "ouvido", cara: "surpresa", olhar: [[0, 0.7], [0.6, -0.5]] }) + fila(t, [[1, 1260, 1440, 2.7, { pose: "ouvido", cara: "surpresa" }], [2, -200, 1440, 2.7, { pose: "ouvido" }]]))),
  V9(5, 27, "Por que quereis ouvir outra vez?", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return conselho(c, t, "tarde") + cam(c, `<rect x="640" y="1130" width="520" height="30" rx="8" fill="#a56d3f"/>` + ch(0, 1010, 1150, 2.1, t, { dir: -1, pose: "escreve", cara: "serio", olhar: 0.5, cima: -0.6 }) + g(1010, 1160, 1, mesa(200)) + g(1160, 1120, 1.3, rolinho()) + roloSemFim(t) + ch(1, 1310, 1200, 2.1, t, { dir: -1, pose: "coca", cara: "surpresa", cima: -0.4 }) + ele(410, 1220, 2.45, t, { pose: "ombros", fala: 1, cara: "riso", olhar: [[0, 0.7], [d * 0.6, 0]], cima: [[0, -0.6], [d * 0.6, 0]] }) + fila(t, [[2, 60, 1195, 2.15, { cara: "surpresa" }], [3, -200, 1205, 2.1]]));
  }, { larga: [540, 930, 0.88], som: [[0.3, "vento"]] }),
  V9(5, 27, "Será que também quereis", (t, d) => {
    const u = ease((t - 0.1) / 0.5);
    return conselho([540, 760, 1.35], t, "tarde") + cam(zum(t, d, 1.02, 1.1, 540, 800), ch(3, 800, 1450, 2.95, t, { dir: -1, pose: "soltos", cara: "surpresa", olhar: 0.7, inclina: -5 * u }) + ele(lerp(210, 330, u), 1465, 3, t, { pose: "cochicha", fala: 1, cara: "riso", olhar: 0.7, inclina: 7 * u }) + fila(t, [[2, 1270, 1440, 2.7, { cara: "surpresa" }], [1, -210, 1440, 2.6, { cara: "surpresa" }]]));
  }),
  V9(5, 27, "ser discípulos dele?”", (t, d) => {
    const c = zum(t, d, 1.14, 1.02), q = cl((t - 0.5) / 0.5);
    return conselho(c, t, "tarde") + cam(c, fila(t, [[2, 330, 1210, 2.4, { cara: [[0, "serio"], [0.3, "surpresa"]], olhar: 0.7 }], [1, 80, 1195, 2.25, { cara: [[0, "serio"], [0.45, "surpresa"]], pose: [[0, "cruzados"], [0.45, "boca"]] }], [4, -170, 1205, 2.2, { cara: [[0, "serio"], [0.6, "surpresa"]] }], [3, 850, 1210, 2.4, { cara: [[0, "serio"], [0.4, "surpresa"]], pose: [[0, "queixo"], [0.4, "pare"]] }], [0, 1100, 1195, 2.25, { cara: [[0, "serio"], [0.7, "surpresa"]] }]]) + ele(590, 1225, 2, t, { pose: "abre", cara: "riso", olhar: S(t * 3) * 0.7 }) + g(330 - 40 * q, lerp(960, 1262, q * q), 1.2, rolinho(1, 200 * q)) + ch(1, 1340, 1205, 2.1, t, { dir: -1, cara: "surpresa" }));
  }, { som: [[1, "batida"], [0.3, "risada"]], pausa: 0.6 }),
  V9(6, 28, "Então eles o cobriram de insultos", (t, d) => {
    const c = zum(t, d, 1.03, 1.14);
    return conselho(c, t, "tarde") + multiplica("#7a5a8a", 0.35) + cam(c, fila(t, [[2, 180, 1205, 2.4, { pose: "grita", cara: "bravo", fala: 1 }], [1, -80, 1195, 2.25, { pose: "nega", cara: "bravo", fala: 1 }], [4, 910, 1205, 2.4, { pose: "grita", cara: "bravo", fala: 1 }], [0, 1160, 1195, 2.25, { pose: "nega", cara: "bravo", fala: 1 }]]) + ch(3, 1390, 1200, 2.1, t, { dir: -1, cara: "triste", cima: -0.6 }) + rabiscos(200, 520, t) + rabiscos(900, 520, t + 0.4) + clarao(540, 950, 360, 0.8) + ele(540, 1225, 2, t, { pose: "peito", cara: "feliz", olhar: 0, cima: 0.2 }));
  }, { tr: "funde", musica: "tenso", som: [[0.2, "trovao"]] }),
  V9(6, 28, "e lhe disseram: “Discípulo dele és tu!", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800);
    return conselho([540, 760, 1.35], t, "tarde") + cam(c, ch(2, 270, 1455, 3, t, { pose: "aponta", fala: 1, cara: "bravo", olhar: 0.7 }) + clarao(800, 850, 460, 0.8) + ele(800, 1465, 2.9, t, { dir: -1, pose: "peito", cara: [[0, "surpresa"], [d * 0.55, "riso"]], olhar: [[0, 0.6], [d * 0.55, 0]], cima: [[0, 0], [d * 0.55, 0.3]] }) + fila(t, [[1, -210, 1440, 2.6, { pose: "cruzados" }], [4, 1330, 1440, 2.6, { pose: "cruzados" }]]));
  }),
  V9(6, 28, "Nós somos discípulos de Moisés.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return portico(c, t, "ouro") + clarao(540, 480, 600, 0.7) + op(0.55 * ease(t / 0.7), g(540, 700, 1, g(0, 330, 1.75, boneco({ tipo: "moises", pose: "parado", cara: "serio", voa: 1 }, t)))) + cam(c, fila(t, [[2, 190, 1215, 2.3, { pose: "carrega", fala: 1 }], [1, -60, 1200, 2.15, { pose: "carrega" }], [0, -290, 1205, 2.1], [3, 890, 1215, 2.3, { pose: "carrega" }], [4, 1140, 1200, 2.15, { pose: "carrega" }]]) + g(215, 990, 1, rolinho(1, -20)) + g(865, 990, 1, rolinho(1, 20)) + g(-40, 985, 1, rolinho(1, -20)) + g(1120, 985, 1, rolinho(1, 20)));
  }, { tr: "luz", musica: "caminho" }),
  V9(7, 29, "Sabemos que Deus falou a Moisés.", (t, d) => {
    const c = zum(t, d, 1, 1.1, 540, 700);
    return ceu("tarde") + clarao(560, 430, 900, 1) + raios(560, 430, 1300, t, 26, 0.4) + cam(c, monte(1000, 80, 2, "#8a5a5a") + `<path d="M60 1160 L430 560 Q560 500 690 560 L1060 1160Z" fill="#7a4a4a"/><path d="M560 520 Q640 530 690 560 L1060 1160 H700Z" fill="#000" opacity=".12"/><path d="M-1300 1150 H2400 V2400 H-1300Z" fill="#a8704e"/>` + vezes(7, (i) => nuvem(120 + i * 140 + S(t + i) * 14, 330 + (i % 2) * 60, 0.9, 0.9)) + clarao(550, 380, 300, 0.9) + P("moises", 545, 590, 1.2, t, { pose: "maos", cara: "feliz", cima: 0.8 }) + povo(t, 1130, 1210, 2, 0.8, 0.4, { ...LADOS, olhar: 0 }));
  }, { tr: "funde", som: [[0.3, "trovao"]] }),
  V9(7, 29, "Mas esse homem, não sabemos de onde ele é.”", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return portico(c, t, "ouro") + cam(c, fila(t, [[2, 400, 1210, 2.4, { pose: "ombros", fala: 1, dir: 1 }], [1, 130, 1195, 2.25, { pose: "coca" }], [0, -130, 1205, 2.15, { pose: "ombros" }], [3, 730, 1205, 2.35, { pose: "queixo", cara: "surpresa", cima: 0.3 }], [4, 990, 1195, 2.2, { pose: "cruzados" }]]) + ele(1250, 1205, 2.1, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6 })) + pergunta(300, 440, 130, t, 0.3) + pergunta(760, 430, 130, t, 0.6);
  }, { tr: "funde" }),
  V9(8, 30, "O homem respondeu: “É mesmo de admirar", (t, d) => conselho([540, 760, 1.35], t, "tarde") + clarao(540, 740, 760, 0.6) + ele(540, 1490, lerp(3.1, 3.3, t / d), t, { pose: [[0, "maos"], [0.9, "ombros"]], fala: 1, cara: [[0, "surpresa"], [1, "riso"]], olhar: [[0, -0.6], [d * 0.6, 0.6]] }) + fila(t, [[2, -190, 1460, 2.7], [1, 1290, 1460, 2.7]]), { musica: "sereno" }),
  V9(8, 30, "que vós não saibais de onde ele é,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), pilha = (x, y) => vezes(9, (i) => { const l = i < 4 ? 0 : i < 7 ? 1 : 2, k = i < 4 ? i : i < 7 ? i - 4 : i - 7; return g(x + (k - (3 - l) / 2) * 116, y - l * 42, 0.85, rolinho(1, S(i * 3) * 5)); });
    return conselho(c, t, "tarde") + cam(c, fila(t, [[2, 170, 1170, 2.2, { cara: "surpresa" }], [1, -70, 1180, 2.15, { cima: -0.4 }], [3, 1010, 1170, 2.2, { cara: "surpresa", cima: -0.4 }], [4, 1260, 1180, 2.15]]) + ele(590, 1215, 2.4, t, { pose: "oferece", fala: 1, cara: "riso", olhar: [[0, -0.7], [d * 0.5, 0.7]], cima: -0.2 }) + pilha(200, 1262) + pilha(1010, 1262));
  }, { larga: [540, 930, 0.88] }),
  V9(8, 30, "e, no entanto, ele me abriu os olhos!", (t, d) => {
    const z = lerp(5.2, 5.8, t / d);
    return ceu("ouro") + clarao(540, 700, 1000, 1) + raios(540, 700, 1300, t, 26, 0.35) + ele(540, 740 + 212 * z, z, t, { pose: "soltos", fala: 1, cara: "riso", olhar: [[0, -0.7], [0.7, 0.7], [1.3, 0]], cima: 0.2 }) + bb(150 + S(t * 2) * 40, 420, t) + bb(960 + S(t * 2) * 40, 380, t + 1);
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V9(9, 31, "Nós sabemos que Deus não ouve os pecadores.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return conselho(c, t, "tarde") + cam(c, ele(540, 1130, 2.1, t, { pose: "conta", fala: 1, cara: "feliz", olhar: S(t * 2) * 0.7 }) + [[2, 200, 1230, 2.1], [3, 880, 1230, 2.1], [1, -60, 1220, 2.05], [4, 1140, 1220, 2.05], [0, 1390, 1225, 2]].map(([i, x, y, s]) => baixo("fariseu", x, y, s, t, { dir: x < 540 ? 1 : -1, cara: i % 2 ? "serio" : "surpresa", pose: "maos", olhar: 0.6, cima: 0.6, k: i, roupa: CHEFES[i] })).join(""));
  }, { tr: "funde", musica: "caminho" }),
  V9(9, 31, "Mas, se alguém honra a Deus", (t, d) => {
    const c = zum(t, d, 1.03, 1.12);
    return casaDentro(c, t, { noite: true }) + cam(c, clarao(540, 800, 620, 0.8) + g(540, 1010, 1, mesa(210)) + g(540, 990, 1.5, lamparina(t)) + baixo("idosa", 300, 1240, 2.2, t, { pose: "ora", cara: "reza", olhar: 0.4, cima: 0.4 }) + baixo("menina2", 800, 1250, 2.1, t, { dir: -1, pose: "ora", cara: "reza", olhar: 0.4, cima: 0.4 }) + creSentado("ze", 1090, 1240, 2.1, t, { dir: -1, pose: "ora", cara: "reza" }) + creSentado("rute", 10, 1240, 2.1, t, { pose: "ora", cara: "reza" }) + g(-230, 1240, 1.4, gato(t, 0, { dorme: 1 })));
  }, { tr: "funde", musica: "sereno" }),
  V9(9, 31, "e faz a vontade dele,", (t, d) => {
    const c = zum(t, d, 1.03, 1.12);
    return rua9(c, t, "ouro") + cam(c, muroDaRua(680, 1130, 1700, 240) + cre("rute", 330, 1210, 2.3, t, { pose: "oferece", mao: g(20, -6, 1.1, pao(1)), cara: "riso", olhar: 0.6, cima: -0.3 }) + baixo("idoso", 800, 1240, 2.1, t, { dir: -1, pose: "estende", cara: "riso", olhar: 0.6, cima: 0.4 }) + P("menino2", 70, 1250, 1.9, t, { pose: "carrega", mao: "", cara: "riso", olhar: 0.6 }) + g(70, 1085, 0.8, cesto(`${g(-30, -34, 0.8, pao(1))}${g(30, -36, 0.8, pao(1))}`)) + g(1010, 1250, 1.5, vira(galinha(t))) + G(t, [["tia", -180, 1205, 2, { cara: "riso" }], ["levita", 1230, 1205, 2, { cara: "riso" }]]));
  }, { som: [[0.4, "passaros"]] }),
  V9(9, 31, "Deus o escuta.", (t, d) => {
    const u = ease(t / 0.8), c = zum(t, d, 1.02, 1.1);
    return ceu("ouro") + doAlto(t, 540, u, 330, 420) + cam(c, monte(1100, 40, 1, "#d6b264") + creSentado("avozinha", 540, 1230, 2.5, t, { pose: "ora", cara: [[0, "reza"], [0.9, "feliz"]], olhar: 0, cima: 0.8 }) + vezes(9, (i) => g(-420 + i * 240, 1290, 1.4 * pop(t, 0.3 + i * 0.05, 0.4), flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3]))) + g(880, 1240, 1.4, vira(pomba(t))) + g(-180, 1140, 1.6, oliveira(t, 1, OLIVA.ouro)) + g(1270, 1140, 1.6, oliveira(t, 2, OLIVA.ouro)));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V9(10, 32, "Desde que o mundo existe,", (t, d) => {
    const u = ease(t / d);
    return ceu("noite") + estrelas(t, 90, 1700) + sol(lerp(100, 260, u), lerp(420, 330, u), 70, t) + clarao(620, 800, 700, 0.7) + g(620, 800, lerp(0.8, 1.05, u), mundo(330, t * 3)) + `<circle cx="${n1(620 + C(t * 1.2) * 470)}" cy="${n1(800 + S(t * 1.2) * 150)}" r="34" fill="#e6e2f5"/>`;
  }, { tr: "funde", musica: "caminho", som: [[0.3, "vento"]] }),
  V9(10, 32, "nunca se ouviu dizer", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return deserto12(c, t, "ouro") + cam(c, abraao(330, 1210, 2.3, t, { pose: "queixo", cara: "surpresa", olhar: 0.4 }) + P("moises", 600, 1200, 2.25, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.4 }) + P("rei", 870, 1210, 2.2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.4 }) + P("idoso", 70, 1205, 2.15, t, { pose: "coca", cara: "surpresa", olhar: 0.4, roupa: { tunica: "#8a5a3a", manto: "#c9a45f" } }) + P("profeta" in TIPOS ? "profeta" : "pastor", 1130, 1205, 2.1, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.4 }) + P("idosa", -180, 1205, 2.05, t, { pose: "ombros", cara: "surpresa", olhar: 0.4 }) + P("homem", 1370, 1205, 2.05, t, { dir: -1, pose: "maos", cara: "surpresa" }));
  }, { tr: "desliza" }),
  V9(10, 32, "que alguém tenha aberto os olhos", (t, d) => {
    const u = ease((t - 0.15) / (d * 0.65)), pisca = t > d * 0.45 && t < d * 0.6 ? 0.55 : 1;
    return borrao("vista9", 26 * (1 - u), siloe([540, 760, 1.08], t, "dia") + clarao(540, 760, 800, 0.6) + P("menina2", 330, 1262, 2.2, t, { pose: "acena", cara: "riso" }) + g(800, 1170, 1.8, pomba(t)) + g(-200, 1250, 1.6, jarrao9()) + g(1200, 1170, 1.6, vira(pomba(t, 2)))) + palpebras(u * pisca);
  }, { tr: "funde", som: [[0.5, "agua"]] }),
  V9(10, 32, "de um cego de nascença.", (t, d) => {
    const c = zum(t, d, 1.03, 1.12), q = cl((t - 0.5) / 0.5);
    return conselho(c, t, "tarde") + clarao(540, 800, 620, 0.7) + cam(c, fila(t, [[2, 130, 1190, 2.15, { cara: "surpresa", cima: -0.5 }], [1, -110, 1200, 2.1, { cara: "surpresa", cima: -0.5 }], [3, 980, 1190, 2.15, { cara: "surpresa", cima: -0.5 }], [4, 1220, 1200, 2.1]]) + ele(540, 1215, 2.4, t, { pose: "ombros", cara: "riso", olhar: [[0, 0.5], [0.9, 0]], cima: [[0, -0.5], [0.9, 0]] }) + g(760, 1255, 1, `<g transform="rotate(${n1(lerp(4, 84, q * q))})"><path d="M0 0 V-400" stroke="#7d5230" stroke-width="20" stroke-linecap="round"/></g>`) + (q >= 1 ? poeirao(930, 1250, t, 1, 8, 0.7) : ""));
  }, { tr: "funde", som: [[1, "batida"]] }),
  V9(11, 33, "Se este homem não fosse de Deus,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return ceu("ouro") + doAlto(t, 540, 1, 300, 420) + cam(c, monte(1110, 40, 1, "#d6b264") + g(-240, 1140, 1.7, oliveira(t, 1, OLIVA.ouro)) + g(1320, 1140, 1.7, oliveira(t, 3, OLIVA.ouro)) + J(540, 1215, 2.5, t, { pose: "daMao", cara: "feliz", olhar: 0.3 }) + P("menino", 830, 1255, 2, t, { dir: -1, pose: "estende", cara: "riso", olhar: 0.6, cima: 0.5 }) + g(230, 1250, 1.6, ovelha(t, 1)));
  }, { tr: "luz", musica: "gloria", som: [[0.3, "coro"]] }),
  V9(11, 33, "não poderia fazer nada.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return conselho(c, t, "tarde") + clarao(540, 780, 700, 0.8) + cam(c, ele(540, 1220, 2.6, t, { pose: "quadril", fala: [[0, 1], [d * 0.8, 0]], cara: "riso", olhar: 0, cima: 0.1 }) + fila(t, [[2, 170, 1195, 2.2, { cara: "surpresa" }], [1, -80, 1205, 2.15, { cara: "surpresa" }], [3, 910, 1195, 2.2, { cara: "surpresa", cima: -0.3 }]]) + cre("levita", 1150, 1200, 2.15, t, { dir: -1, pose: "aplaude", cara: "riso", olhar: 0.6 }) + G(t, [["avo", 1380, 1205, 2.05, { cara: "riso" }], ["rute", -300, 1205, 2.05, { cara: "riso" }]]));
  }, { tr: "funde", pausa: 0.7 }),
  V9(12, 34, "Eles lhe responderam: “Tu és todo pecado", (t, d) => conselho([540, 760, 1.35], t, "tarde") + multiplica("#8a6a8a", 0.25) + cam(zum(t, d, 1.02, 1.12, 540, 800), fila(t, [[1, 150, 1440, 2.8, { cara: "bravo", pose: "cruzados" }], [4, 930, 1440, 2.8, { cara: "bravo", pose: "cruzados" }], [2, 540, 1465, 3.05, { dir: 1, fala: 1, cara: "bravo", pose: "oferece", olhar: S(t * 2) * 0.5 }], [0, -200, 1440, 2.7, { cara: "bravo" }]]) + ch(3, 1300, 1440, 2.7, t, { dir: -1, cara: "triste", cima: -0.5 })), { musica: "tenso" }),
  V9(12, 34, "desde o ventre de tua mãe,", (t, d) => {
    const c = zum(t, d, 1.04, 1.14, 540, 810);
    return portico(c, t, "madrugada") + clarao(560, 700, 520, 0.45) + cam(c, mae(400, 1215, 2.5, t, { pose: "peito", cara: "triste", olhar: 0.6, lagrima: 1 }) + ele(730, 1220, 2.5, t, { dir: -1, pose: "leva", cara: "feliz", olhar: 0.6 }) + pai(110, 1205, 2.2, t, { pose: "maos", cara: "triste", olhar: 0.6 }) + g(-170, 1240, 1.4, pomba(t)) + fila(t, [[1, 1190, 1160, 1.7, { cara: "bravo" }], [0, 1370, 1160, 1.7]]));
  }, { tr: "funde" }),
  V9(12, 34, "e queres nos ensinar?”", (t, d) => {
    const c = zum(t, d, 1.03, 1.12);
    return conselho(c, t, "tarde") + cam(c, ch(2, 350, 1215, 2.6, t, { pose: "peito", fala: 1, cara: "bravo", olhar: 0.7, cima: 0.1 }) + fila(t, [[1, 80, 1200, 2.3, { pose: "cruzados", cara: "bravo" }], [4, -180, 1205, 2.2, { pose: "cruzados", cara: "bravo" }], [3, 1040, 1200, 2.2, { cara: "triste", pose: "queixo", cima: -0.4 }]]) + ele(740, 1220, 2.2, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.6 }) + cre("levita", 1290, 1205, 2.1, t, { dir: -1, cara: "triste" }));
  }, { tr: "funde" }),
  V9(13, 34, "E o expulsaram.", (t, d) => {
    const u = 1 - ease((t - 0.15) / 0.55), c = [lerp(540, 460, ease(t / d)), 800, 1.04], x = lerp(520, 300, ease(t / (d * 0.8)));
    return portaDaSinagoga(c, t, u, { cor: "#c98f6a", meio: clarao(540, 800, 500, 1) }) + cam(c, op(u, `<path d="M280 1160 L800 1160 L1000 1700 L80 1700Z" fill="#fff0c4" opacity=".5"/>`) + (t > 0.7 ? poeirao(540, 1170, t, 0.7, 12, 1) : "") + ele(x, lerp(1190, 1275, ease(t / d)), 2.1, t, { dir: -1, anda: t < d * 0.8 ? "anda" : 0, pose: "maos", cara: "triste", olhar: [[0, -0.6], [d * 0.6, 0.4]] }) + g(1220, 1230, 1.5, jarrao9()) + g(-170, 1235, 1.5, pomba(t)) + g(950, 1262, 1.5, vira(gato(t)))) + multiplica("#c98a6a", 0.25);
  }, { som: [[0.2, "porta"], [0.7, "batida"]], pausa: 1 }),
];
