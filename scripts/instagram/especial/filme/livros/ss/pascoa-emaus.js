// inclui: pascoa-pecas.js
const casaE = (c, t, o = {}) => casaDentro(c, t, { noite: 1, ...o });
const naMesa = (x, y, l, t, meio = "") => g(x, y, 1, mesaDePao(l, g(-l * 0.72, -20, 1, copo) + g(l * 0.72, -20, 1, copo) + g(-l * 0.42, -24, 1, vela15(t)) + meio));
const dois = (t, x, y, s, f = () => ({}), a = 270) => viajante(0, x - a, y, s, t, { ...f(0) }) + viajante(1, x + a, y + 14, s, t, { dir: -1, ...f(1) });
const ceuCom = (quem, t, u) => quem.map(([q, x, y, s], i) => { const v = pop(t, 0.15 + i * 0.28, 0.5); return v <= 0 ? "" : retrato(q, t, x, y, s * v); }).join("");

const planos = [
  Q(58, "Lc 24,13", "Naquele mesmo dia,", (t, d) => {
    const u = ease(t / d), c = [540, 780, 1.02], a = lerp(-0.5, 0.25, u);
    return cam(c, ceu("dia"), 0.06) + clarao(540 + S(a) * 700, 900 - C(a) * 460, 560, 1) + `<circle cx="${n1(540 + S(a) * 700)}" cy="${n1(900 - C(a) * 460)}" r="84" fill="#fff6d2"/>` + cam(c, nuvem(-60 + t * 60, 330, 1) + nuvem(900 + t * 60, 420, 0.9), 0.2) + cam(c, monte(1000, 60, 1.6, "#a9cfa0"), 0.4) + cam(c, `<path d="M-900 1130 Q540 1090 2300 1130 V2400 H-900Z" fill="#8fc46a"/>` + g(540, 1130, 1.15, cidade15("#ecd2a4", "#d9b98a")) + trilha + florido(t, 1350));
  }, { tr: "funde", musica: "caminho", som: [[0.3, "passaros"]] }),
  Q(58, "Lc 24,13", "dois deles iam para uma aldeia chamada Emaús,", (t, d) => {
    const u = t / d, c = [lerp(480, 600, u), 780, 1.03], x = lerp(330, 520, u);
    return estrada(c, t, "dia") + cam(c, g(-160, 1110, 0.7, cidade15("#ecd2a4", "#d9b98a")) + g(1290, 1160, 1.7, arvore(t, 1)) + viajante(0, x - 130, 1235, 2.15, t, { anda: "anda", cara: "triste", olhar: 0.5, cima: -0.4 }) + viajante(1, x + 170, 1245, 2.15, t, { anda: "anda", cara: "triste", olhar: -0.4, cima: -0.4 }));
  }, { tr: "funde", som: [[0.2, "passos"], [1.1, "passos"]] }),
  Q(58, "Lc 24,13", "que ficava a sessenta estádios de Jerusalém.", (t, d) => {
    const u = ease(t / (d * 0.95)), c = zum(t, d, 1, 1.04), pt = (q) => [lerp(170, 900, q), 990 - 250 * q + S(q * 8) * 90], n = 24;
    const p = Array.from({ length: n + 1 }, (_, i) => pt(i / n)), [a, b] = pt(0.42 * u + 0.06);
    return ret("#a9c98a") + cam(c, `<rect x="-900" y="-300" width="2900" height="2700" fill="#b9d69a"/>` + vezes(14, (i) => `<path d="M${n1(-420 + sem(i) * 1920)} ${n1(280 + sem(i + 9) * 960)} q60 -70 120 0Z" fill="${i % 2 ? "#a3c784" : "#94bd78"}"/>`) + `<path d="${p.map((q, i) => `${i ? "L" : "M"}${n1(q[0])} ${n1(q[1])}`).join(" ")}" stroke="#efd9a0" stroke-width="64" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + p.filter((_, i) => i / n <= u).map(([x, y]) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="8" fill="#a5733f"/>`).join("") + g(170, 1010, 1.1, cidadinha) + [[840, 700], [960, 720], [900, 660]].map(([x, y], i) => g(x, y, 0.4, casa(230, 260, ["#f0dcb4", "#e6cfa0", "#f6ead2"][i]))).join("") + g(a - 34, b + 10, 0.6, viajante(0, 0, 0, 1, t, { anda: "anda", cara: "triste" })) + g(a + 40, b + 14, 0.6, viajante(1, 0, 0, 1, t, { anda: "anda", cara: "triste" }))) + letreiroP("Jerusalém", 200, 770, t, 0.2, 62) + letreiroP("Emaús", 880, 520, t, 0.8, 70);
  }, { tr: "funde", som: [[0.4, "passos"]] }),
  Q(61, "Lc 24,15", "Enquanto conversavam e discutiam entre si,", (t, d) => {
    const x = 540 + t * 40, c = [x, 780, 1.05];
    return estrada(c, t, "dia") + cam(c, viajante(0, x - 210, 1300, 2.5, t, { anda: "anda", pose: "prega", fala: 1, cara: "triste", olhar: 0.8 }) + viajante(1, x + 230, 1310, 2.5, t, { dir: -1, pose: [[0, "queixo"], [1.4, "leva"]], fala: [[0, 0], [1.4, 1]], cara: "triste", olhar: 0.8 }));
  }, { som: [[0.2, "passos"]] }),
  Q(61, "Lc 24,15", "o próprio Jesus se aproximou", (t, d) => {
    const u = ease(t / d), x = 640 + t * 50, c = [540, 780, 1.03];
    return estrada(c, t, "dia") + cam(c, viajante(1, x + 250, 1220, 1.85, t, { anda: "anda", cara: "triste", olhar: -0.4 }) + viajante(0, x + 20, 1235, 1.95, t, { anda: "anda", cara: "triste", olhar: 0.5 }) + clarao(lerp(20, 250, u), 880, 520, 0.85) + peregrino(lerp(20, 230, u), 1235, 2.25, t, { anda: "anda", pose: "lampada", mao: g(0, 0, 0.9, cajado), cara: "feliz", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.3, "passos"], [0.5, "vento"]] }),
  Q(61, "Lc 24,15", "e começou a caminhar com eles.", (t, d) => {
    const x = 540 + t * 70, c = [x, 780, 1.04];
    return estrada(c, t, "dia") + cam(c, clarao(x, 860, 560, 0.75) + viajante(0, x - 330, 1240, 2.1, t, { anda: "anda", cara: "triste", olhar: 0.7 }) + viajante(1, x + 330, 1240, 2.1, t, { anda: "anda", cara: "surpresa", olhar: -0.7 }) + peregrino(x, 1225, 2.25, t, { anda: "anda", cara: "feliz", olhar: S(t * 2) * 0.6 }));
  }, { som: [[0.1, "passos"], [0.9, "passos"]] }),
  Q(64, "Lc 24,16", "Mas os olhos dos dois estavam como que fechados,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return estrada([540, 720, 1.35], t, "dia") + multiplica("#8f96c4", 0.35) + cam(c, viajante(0, 290, 1420, 2.85, t, { cara: "triste", olhar: 0.7 }) + viajante(1, 790, 1420, 2.85, t, { dir: -1, cara: "triste", olhar: 0.7 })) + vezes(9, (i) => `<ellipse cx="${n1(-400 + i * 250 + S(t * 0.8 + i) * 60)}" cy="${n1(790 + (i % 3) * 60 + S(t + i * 2) * 14)}" rx="260" ry="46" fill="#f3f0ff" opacity=".26"/>`);
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  Q(64, "Lc 24,16", "para que não o reconhecessem.", (t, d) => estrada([540, 700, 1.4], t, "dia") + clarao(540, 740, 900, 0.8) + peregrino(540, 1490, lerp(3.15, 3.35, ease(t / d)), t, { cara: [[0, "sereno"], [0.8, "feliz"]], olhar: [[0, -0.6], [1, 0.5]] })),
  Q(66, "Lc 24,17", "Ele lhes perguntou:", (t, d) => {
    const c = zum(t, d, 1.02, 1.06);
    return estrada(c, t, "dia") + cam(c, clarao(540, 860, 560, 0.7) + dois(t, 540, 1250, 2.15, () => ({ cara: "triste", olhar: 0.7 }), 340) + peregrino(540, 1235, 2.3, t, { pose: [[0, "maos"], [0.5, "acolhe"]], cara: "sereno", olhar: [[0, -0.5], [0.8, 0.5]] }));
  }, { tr: "funde" }),
  Q(66, "Lc 24,17", "“Que é isso que ides conversando", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return estrada([400, 760, 1.15], t, "dia") + cam(c, viajante(0, 200, 1310, 2.3, t, { pose: "peito", cara: "triste", olhar: 0.7 }) + clarao(700, 820, 500, 0.7) + peregrino(700, 1330, 2.65, t, { dir: -1, pose: [[0, "maos"], [0.4, "leva"]], fala: 1, cara: "sereno", olhar: 0.7 }));
  }),
  Q(66, "Lc 24,17", "e discutindo um com o outro,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return estrada([700, 760, 1.15], t, "dia") + cam(c, viajante(1, 890, 1310, 2.3, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7, cima: -0.2 }) + clarao(390, 820, 500, 0.7) + peregrino(390, 1330, 2.65, t, { pose: "leva", fala: 1, cara: "sereno", olhar: 0.7 }));
  }),
  Q(66, "Lc 24,17", "e por que estais tristes?”", (t, d) => estrada([540, 680, 1.45], t, "dia") + clarao(540, 740, 900, 0.8) + peregrino(540, 1490, lerp(3.2, 3.4, ease(t / d)), t, { pose: "noPeito", fala: [[0, 1], [d - 0.4, 0]], cara: "sereno", olhar: [[0, 0.4], [1.1, 0]] })),
  Q(70, "Lc 24,19", "Os dois responderam:", (t, d) => {
    const c = zum(t, d, 1.02, 1.07);
    return estrada([540, 760, 1.12], t, "dia") + cam(c, viajante(0, 300, 1330, 2.6, t, { pose: [[0, "maos"], [0.6, "noPeito"]], cara: "triste", fala: [[0, 0], [0.6, 1]], olhar: 0.6, cima: -0.2 }) + viajante(1, 790, 1330, 2.6, t, { dir: -1, pose: [[0, "maos"], [0.9, "leva"]], cara: "triste", fala: [[0, 0], [0.9, 1]], olhar: 0.3 }));
  }, { tr: "funde" }),
  Q(70, "Lc 24,19", "“O que aconteceu com Jesus Nazareno,”", (t, d) => {
    const c = zum(t, d, 1, 1.09, 540, 740);
    return moldura(calvario(c, t, "tarde", { luz: [540, 520, 900] }) + cam(c, crucificado(540, 1010, 1, t, { quieto: 1, rosto: 0 })), 0.7);
  }, { tr: "luz", som: [[0.2, "vento"]] }),
  Q(72, "Lc 24,21", "“Nós esperávamos que fosse ele", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return estrada([400, 740, 1.25], t, "dia") + cam(c, peregrino(960, 1300, 2.25, t, { dir: -1, pose: "maos", cara: "sereno", olhar: 0.7 }) + viajante(1, 120, 1310, 2.2, t, { pose: "peito", cara: "triste", olhar: 0.6, cima: -0.5 }) + viajante(0, 500, 1360, 2.75, t, { pose: [[0, "peito"], [1.1, "noPeito"]], cara: "triste", lagrima: 1, fala: 1, olhar: [[0, 0.7], [1.2, 0.2]] }));
  }, { tr: "funde" }),
  Q(72, "Lc 24,21", "quem iria resgatar Israel.”", (t, d) => estrada([700, 680, 1.45], t, "dia") + clarao(540, 760, 760, 0.45) + viajante(1, 540, 1490, lerp(3.1, 3.3, ease(t / d)), t, { dir: -1, pose: "noPeito", cara: "triste", lagrima: 1, fala: [[0, 1], [d - 0.5, 0]], olhar: 0.2, cima: [[0, 0.4], [1.1, -0.6]] })),
  Q(74, "Lc 24,25", "Então Jesus lhes disse:", (t, d) => {
    const c = zum(t, d, 1, 1.06);
    return estrada(c, t, "tarde") + cam(c, clarao(540, 840, 620, 0.85) + dois(t, 540, 1255, 2.05, () => ({ pose: "peito", cara: "triste", olhar: 0.7 }), 350) + peregrino(540, 1235, 2.4, t, { pose: [[0, "maos"], [0.5, "peito"]], cara: "sereno", olhar: S(t * 2) * 0.6 }));
  }, { tr: "luz" }),
  Q(74, "Lc 24,25", "“Ó insensatos, lentos de coração para crer", (t, d) => estrada([540, 680, 1.45], t, "tarde") + clarao(540, 740, 900, 0.75) + peregrino(540, 1490, lerp(3.05, 3.25, ease(t / d)), t, { pose: [[0, "noPeito"], [1.3, "leva"]], fala: 1, cara: "sereno", olhar: [[0, -0.5], [1.4, 0.5]] })),
  Q(74, "Lc 24,25", "em tudo o que os profetas anunciaram!", (t, d) => {
    const c = zum(t, d, 1, 1.05);
    return noiteAntiga(c, t, { semArvore: 1 }) + ceuCom([["isaias", 170, 420, 1.2], ["davi", 540, 330, 1.25], ["zacarias", 910, 420, 1.2]], t) + cam(c, clarao(540, 960, 520, 0.8) + peregrino(540, 1255, 2, t, { pose: "bencao", fala: 1, cara: "sereno", cima: 0.7 }) + dois(t, 540, 1265, 1.8, () => ({ cara: "surpresa", pose: "maos", olhar: 0.3, cima: 0.9 }), 320));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  Q(77, "Lc 24,26", "Não era preciso que o Cristo sofresse essas coisas", (t, d) => {
    const c = zum(t, d, 1.02, 1.07);
    return calvario([700, 760, 1], t, "tarde", { semCidade: 1, luz: [820, 640, 700] }) + cam([700, 760, 1], tresCruzes(840, 940, 0.62, t)) + cam(c, clarao(360, 900, 480, 0.7) + peregrino(350, 1330, 2.55, t, { pose: [[0, "noPeito"], [1.2, "leva"]], fala: 1, cara: "triste", olhar: [[0, 0.1], [1.2, 0.7]] }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  Q(77, "Lc 24,26", "e assim entrasse na sua glória?”", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1.05, 1);
    return cam(c, ceu("ouro"), 0.06) + clarao(540, 420, 1100 * (0.5 + 0.5 * u), 1) + raios(540, 420, 1900 * u, t, 34, 0.6) + cam(c, nuvens(t, 900, 9, "#fff3cf", 1.4), 0.4) + cam(c, `<path d="M-900 1180 Q540 1120 2300 1180 V2400 H-900Z" fill="#a9c97c"/>` + clarao(540, 900, 560, 0.8) + peregrino(540, 1245, 2.35, t, { pose: "ergue", fala: 1, cara: "feliz", cima: 0.8 }) + dois(t, 540, 1265, 1.95, () => ({ cara: [[0, "triste"], [0.7, "surpresa"]], pose: "peito", olhar: 0.3, cima: 0.9 }), 350));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  Q(79, "Lc 24,27", "E, começando por Moisés e passando por todos os profetas,", (t, d) => {
    const u = ease(t / d), c = [540, 760, 1.02], xs = [135, 405, 675, 945];
    return noiteAntiga(c, t, { semArvore: 1 }) + cam(c, [["moises"], ["davi"], ["isaias"], ["zacarias"]].map(([q], i) => { const v = ease((t - i * 0.5) / 0.6), x = xs[i], y = 1200 + (i % 2) * 36; return clarao(x, y - 280, 330 * v, 0.7 * v) + op(0.3 + 0.7 * v, q === "moises" ? P("moises", x, y, 1.6, t, { pose: "carrega", cara: "sereno", olhar: 0.6 }) + g(x + 8, y - 130, 0.85, `<path d="M-62 46 V-30 Q-62 -66 -31 -66 Q0 -66 0 -30 V46Z M0 46 V-30 Q0 -66 31 -66 Q62 -66 62 -30 V46Z" fill="#c9c0b4" stroke="#8f8578" stroke-width="6"/><path d="M-48 -24 H-14 M-48 -4 H-14 M-48 16 H-14 M14 -24 H48 M14 -4 H48 M14 16 H48" stroke="#8f8578" stroke-width="6"/>`) : autor(q, x, y, 1.6, t, { pose: "leva", cara: "sereno", olhar: 0.6, mao: g(0, -24, 0.34, rolo(t, 1, 1, 4)) })); }).join("")) + fioDeLuz(120, 560, 1000, 560, u, t, 130);
  }, { tr: "funde", som: [[0.3, "vento"], [1.4, "coro"]] }),
  Q(79, "Lc 24,27", "explicava-lhes o que dele se dizia em todas as Escrituras.", (t, d) => {
    const x = 540 + t * 45, c = [x, 780, 1.04];
    return estrada(c, t, "ouro") + cam(c, clarao(x, 840, 640, 0.9) + viajante(0, x - 340, 1245, 2.15, t, { anda: "anda", cara: [[0, "surpresa"], [1.2, "feliz"]], olhar: 0.8 }) + brasa(x - 340, 1245 - 215, 0.42, t, ease((t - 0.8) / 0.8)) + viajante(1, x + 340, 1245, 2.15, t, { dir: -1, pose: "ora", cara: [[0, "surpresa"], [1.6, "feliz"]], olhar: 0.8 }) + brasa(x + 340, 1245 - 215, 0.42, t, ease((t - 1.2) / 0.8)) + peregrino(x, 1235, 2.35, t, { pose: "peito", fala: 1, cara: "feliz", olhar: S(t * 2) * 0.7 }));
  }, { tr: "luz", som: [[0.3, "passos"]] }),
  Q(81, "Lc 24,28", "Quando chegaram perto da aldeia para onde iam,", (t, d) => {
    const u = t / d, c = [540, 780, lerp(1, 1.05, u)], x = lerp(180, 380, u);
    return colinas(c, t, "tarde") + cam(c, `<path d="M-900 1120 Q540 1080 2300 1120 V2400 H-900Z" fill="#b8a05c"/>` + trilha + [[760, 1120, 1.05], [1010, 1130, 1.2], [1290, 1125, 1.1], [880, 1150, 1.3]].map(([a, y, s], i) => g(a, y, s, casa(230, 250 + (i % 3) * 40, ["#f0dcb4", "#e6cfa0", "#f6ead2"][i % 3], { luz: 1 }))).join("") + g(620, 1140, 1.2, palmeira(t)) + viajante(0, x - 170, 1235, 1.75, t, { anda: "anda", cara: "feliz", olhar: 0.7 }) + peregrino(x, 1225, 1.85, t, { anda: "anda", cara: "feliz", olhar: 0.5 }) + viajante(1, x + 175, 1240, 1.75, t, { anda: "anda", cara: "feliz", olhar: -0.6 }));
  }, { tr: "funde", musica: "sereno", som: [[0.2, "passos"], [1.2, "passaros"]] }),
  Q(81, "Lc 24,28", "Jesus fez de conta que ia mais adiante.", (t, d) => {
    const u = ease(t / d), c = [540, 780, 1.03];
    return estrada(c, t, "tarde") + cam(c, g(-60, 1150, 1.8, casa(300, 330, "#f0dcb4", { luz: 1 })) + viajante(0, 200, 1245, 2.05, t, { pose: [[0, "maos"], [0.8, "acena"]], cara: "surpresa", olhar: 0.8 }) + viajante(1, 420, 1255, 2.05, t, { pose: [[0, "maos"], [1, "estende"]], cara: "surpresa", olhar: 0.8 }) + clarao(lerp(660, 900, u), 880, 440, 0.7) + peregrino(lerp(660, 900, u), 1230, 2.1, t, { anda: "anda", pose: "lampada", mao: g(0, 0, 0.9, cajado), cara: "feliz", olhar: [[0, 0.6], [1.3, -0.8]] }));
  }, { som: [[0.2, "passos"], [1, "passos"]] }),
  Q(83, "Lc 24,29", "Mas eles insistiram com ele, dizendo:", (t, d) => {
    const c = zum(t, d, 1.02, 1.07);
    return estrada(c, t, "tarde") + cam(c, clarao(690, 860, 520, 0.8) + viajante(1, 960, 1250, 2.2, t, { dir: -1, anda: 0, pose: "oferece", cara: "feliz", olhar: 0.7 }) + peregrino(650, 1240, 2.3, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + viajante(0, 290, 1260, 2.25, t, { pose: "segura", cara: "feliz", fala: 1, olhar: 0.8 }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  Q(83, "Lc 24,29", "“Fica conosco, porque já é tarde", (t, d) => estrada([300, 680, 1.4], t, "tarde") + clarao(900, 640, 800, 0.7) + viajante(0, 540, 1490, lerp(3.1, 3.3, ease(t / d)), t, { pose: [[0, "ora"], [1.1, "oferece"]], cara: "feliz", fala: 1, olhar: 0.5, cima: 0.3 }), {}),
  Q(83, "Lc 24,29", "e o dia está terminando.”", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1, 1.04), y = lerp(860, 1030, u);
    return cam(c, ceu("tarde"), 0.06) + clarao(640, y, 760, 1) + raios(640, y, 1300, t, 24, 0.35) + `<circle cx="640" cy="${n1(y)}" r="120" fill="#ffe9ae"/>` + cam(c, monte(1040, 60, 1.6, "#a5688a"), 0.4) + cam(c, `<path d="M-900 1130 Q540 1090 2300 1130 V2400 H-900Z" fill="#6f5a6e"/>` + vulto(viajante(1, 830, 1230, 1.9, t, { dir: -1, pose: "leva", olhar: 0.6 }) + viajante(0, 250, 1230, 1.9, t, { pose: "maos" }), "#3a2438") + halo(540, 1220 - 226 * 2, 82 * 2, 0.7) + vulto(P("jesus", 540, 1220, 2, t, { pose: "maos", roupa: { aureola: 0 } }), "#3a2438")) + bando(200 + 400 * u, 420, t, 5, "#5a3048");
  }, { tr: "funde", som: [[0.3, "passaros"]] }),
  Q(86, "Lc 24,29", "E ele entrou com os dois.", (t, d) => {
    const u = ease(t / d), c = [540, 790, lerp(1, 1.12, u)], x = lerp(330, 510, u);
    return aldeia(c, t, "noite", 0.8) + cam(c, g(560, 1150, 2.5, casa(420, 420, "#d9c39a")) + clarao(560, 1000, 520, 0.95) + `<path d="M420 1150 V800 Q560 650 700 800 V1150Z" fill="#ffd98a"/><path d="M420 1150 V800 Q560 650 700 800 V1150" fill="none" stroke="#8a5a34" stroke-width="24"/><path d="M420 1150 H700 L860 1420 H260Z" fill="#ffd98a" opacity=".35"/>` + viajante(1, 880, 1235, 1.85, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7 }) + peregrino(x, 1215, 1.95, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + viajante(0, x - 250, 1240, 1.85, t, { anda: "anda", cara: "riso", olhar: 0.7 }));
  }, { som: [[0.3, "passos"], [0.9, "porta"]] }),
  Q(87, "Lc 24,30", "Aconteceu que, estando com eles à mesa,", (t, d) => {
    const c = zum(t, d, 1, 1.06);
    return casaE(c, t) + cam(c, clarao(540, 880, 700, 0.95) + viajante(0, 170, 1170, 2, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + viajante(1, 910, 1170, 2, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + peregrino(540, 1160, 2.15, t, { pose: "maos", cara: "feliz", olhar: S(t * 2) * 0.6 }) + naMesa(540, 1140, 560, t, g(0, -48, 1.15, pao(1))));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  Q(87, "Lc 24,30", "tomou o pão, abençoou-o, partiu-o e lhes deu.", (t, d) => {
    const a = d * 0.32, b = d * 0.6, e = d * 0.8, c = zum(t, d, 1.04, 1.12, 540, 820), u = ease((t - b) / 0.5), v = ease((t - e) / 0.5);
    return casaE([540, 760, 1.25], t) + cam(c, clarao(540, 820, 760, 0.9) + doAlto(t, 540, 0.45 * ease((t - a) / 0.5), 0.8) + viajante(0, 60, 1290, 2.25, t, { pose: v > 0.3 ? "oferece" : "maos", cara: "surpresa", olhar: 0.8 }) + viajante(1, 1020, 1290, 2.25, t, { dir: -1, pose: v > 0.3 ? "oferece" : "maos", cara: "surpresa", olhar: 0.8 }) + peregrino(540, 1290, 2.75, t, { pose: v > 0 ? "acolhe" : "parte", cara: "sereno", cima: [[0, -0.4], [a, 0.9], [b, -0.4]], olhar: 0 }) + (v > 0 ? g(lerp(470, 235, v), lerp(925, 1005, v), 1.35, metadePao(-1)) + g(lerp(610, 845, v), lerp(925, 1005, v), 1.35, metadePao(1)) : clarao(540, 915, 230, 0.8) + (u > 0 ? paoPartido(540, 915, 1.35, u) : g(540, 915, 1.5, pao(1)))) + naMesa(540, 1230, 640, t));
  }, { pausa: 0.3, som: [[0.6, "vento"]] }),
  Q(89, "Lc 24,31", "Nesse momento, os olhos deles se abriram", (t, d) => {
    const k = d * 0.45, u = ease((t - k) / 0.5), c = zum(t, d, 1.02, 1.1);
    return casaE([540, 720, 1.35], t) + multiplica("#8f96c4", 0.3 * (1 - u)) + clarao(540, 760, 1100 * u, 0.9) + cam(c, viajante(0, 290, 1420, 2.85, t, { cara: [[0, "reza"], [k, "surpresa"], [k + 0.9, "riso"]], olhar: 0.7, pose: [[0, "maos"], [k + 0.3, "cobre"]] }) + viajante(1, 790, 1420, 2.85, t, { dir: -1, cara: [[0, "reza"], [k + 0.1, "surpresa"], [k + 1, "riso"]], olhar: 0.7, pose: [[0, "maos"], [k + 0.5, "noPeito"]] })) + op(1 - u, vezes(9, (i) => `<ellipse cx="${n1(-400 + i * 250 + S(t * 0.8 + i) * 60)}" cy="${n1(790 + (i % 3) * 60)}" rx="260" ry="46" fill="#f3f0ff" opacity=".26"/>`)) + faiscas(540, 760, t, k, 24, 620);
  }, { tr: "luz", musica: "gloria", som: [[0.9, "coro"]] }),
  Q(89, "Lc 24,31", "e o reconheceram.", (t, d) => {
    const u = ease(t / 0.8), c = zum(t, d, 1, 1.07);
    return casaE(c, t) + clarao(540, 760, 1100 * u, 0.9) + cam(c, peregrino(540, 1160, 2.3, t, { pose: "acolhe", cara: "riso" }) + op(u, jesus(540, 1160, 2.3, t, { pose: "acolhe", cara: "riso" })) + viajante(0, 130, 1180, 2.05, t, { pose: "noPeito", cara: "riso", lagrima: 1, olhar: 0.8 }) + viajante(1, 950, 1180, 2.05, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.8 }) + naMesa(540, 1140, 560, t, g(0, -46, 1, paoPartido(0, 0, 1, 1))));
  }, {}),
  Q(91, "Lc 24,31", "Mas ele desapareceu da vista deles.", (t, d) => {
    const u = ease((t - 0.35) / 0.8), c = zum(t, d, 1.06, 1);
    return casaE(c, t) + clarao(540, 760, 1000 * (1 - 0.35 * u), 0.9) + cam(c, op(1 - u, jesus(540, 1160, 2.3, t, { pose: "acolhe", cara: "riso" })) + vezes(20, (i) => { const v = cl((t - 0.4 - sem(i) * 0.3) / 1.6); return v <= 0 || v >= 1 ? "" : estrelinha(540 + (sem(i + 4) - 0.5) * 300, 1080 - sem(i + 9) * 420 - 260 * v, 1.5 * (1 - v), t * 90 + i * 40); }) + viajante(0, 130, 1180, 2.05, t, { pose: [[0, "noPeito"], [0.7, "cobre"]], cara: [[0, "riso"], [0.6, "surpresa"]], olhar: 0.8 }) + viajante(1, 950, 1180, 2.05, t, { dir: -1, pose: [[0, "ora"], [0.8, "tapa"]], cara: [[0, "riso"], [0.6, "surpresa"]], olhar: 0.8 }) + clarao(540, 1090, 260, 0.9) + naMesa(540, 1140, 560, t, g(0, -46, 1, paoPartido(0, 0, 1, 1))));
  }, { pausa: 0.3, som: [[0.4, "vento"]] }),
  Q(92, "Lc 24,32", "Então disseram um ao outro:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return casaE([540, 740, 1.2], t) + cam(c, clarao(540, 820, 620, 0.85) + viajante(0, 290, 1330, 2.6, t, { pose: "segura", cara: "riso", olhar: 0.8 }) + viajante(1, 790, 1330, 2.6, t, { dir: -1, pose: "segura", cara: "riso", olhar: 0.8 }));
  }, { tr: "funde" }),
  Q(92, "Lc 24,32", "“Não é verdade que o nosso coração ardia dentro de nós", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return casaE([540, 720, 1.35], t) + cam(c, clarao(540, 860, 620, 0.7) + viajante(0, 290, 1410, 2.8, t, { pose: "parado", cara: "riso", fala: 1, olhar: 0.7 }) + viajante(1, 790, 1410, 2.8, t, { dir: -1, pose: "parado", cara: "riso", olhar: 0.7 }) + brasa(300, 1055, 0.85, t, ease((t - 0.5) / 0.7)) + brasa(780, 1055, 0.85, t, ease((t - 0.9) / 0.7)));
  }, { som: [[0.6, "coro"]] }),
  Q(92, "Lc 24,32", "quando ele nos falava pelo caminho", (t, d) => {
    const x = 540 + t * 60, c = [x, 780, 1.04];
    return moldura(estrada(c, t, "ouro") + cam(c, clarao(x, 860, 640, 0.95) + viajante(0, x - 330, 1240, 2.05, t, { anda: "anda", cara: "feliz", olhar: 0.8 }) + brasa(x - 330, 1035, 0.42, t) + viajante(1, x + 330, 1240, 2.05, t, { anda: "anda", cara: "feliz", olhar: -0.8 }) + brasa(x + 330, 1035, 0.42, t) + peregrino(x, 1230, 2.25, t, { anda: "anda", pose: "peito", fala: 1, cara: "feliz", olhar: S(t * 2) * 0.6 })), 0.75);
  }, { tr: "luz", som: [[0.2, "passos"]] }),
  Q(92, "Lc 24,32", "e nos explicava as Escrituras?”", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return moldura(noiteAntiga(c, t, { semArvore: 1 }) + cam(c, clarao(540, 700, 800, 0.9) + g(540, 560, 1.5, rolo(t + 2, 1, 1, 6)) + clarao(540, 1000, 420, 0.6) + peregrino(540, 1265, 1.95, t, { pose: "acolhe", fala: 1, cara: "feliz", cima: 0.4 }) + dois(t, 540, 1275, 1.8, () => ({ pose: "ora", cara: "feliz", olhar: 0.4, cima: 0.7 }), 320)), 0.6);
  }, { tr: "funde" }),
  Q(96, "Lc 24,33", "Na mesma hora se levantaram e voltaram para Jerusalém,", (t, d) => {
    const x = 540 + t * 190, c = [x, 780, 1.03];
    return colinas(c, t, "noite") + cam([540, 780, 1], estrelas(t, 90, 800), 0.1) + multiplica("#7a7ac0", 0.45) + cam(c, trilha + vezes(5, (i) => g(-300 + i * 520, 1130, 1.5, arvore(t, i))) + clarao(x, 900, 640, 0.85) + viajante(0, x - 200, 1235, 2.15, t, { anda: "corre", pose: "lampada", mao: g(0, -14, 0.9, lamparina(t)), cara: "riso", olhar: 0.7 }) + viajante(1, x + 190, 1245, 2.15, t, { anda: "corre", cara: "riso", olhar: -0.4 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.7, "passos"]] }),
  Q(96, "Lc 24,33", "onde encontraram reunidos os onze", (t, d) => {
    const c = zum(t, d, 1.06, 1), q = sai(t / 0.6);
    return cenaculoNoite(c, t, { escuro: 0.45 }) + cam(c, clarao(600, 860, 760, 0.85) + grupo(t, [[7, 430, 1185, 1.6], [2, 640, 1195, 1.75], [1, 850, 1195, 1.75], [5, 1060, 1195, 1.7], [4, 1260, 1200, 1.7]], () => ({ dir: -1, pose: "ergue", cara: "riso", olhar: 0.8 })) + apostolo(0, 740, 1260, 2.05, t, { dir: -1, pose: "abre", cara: "riso", olhar: 0.8 }) + apostolo(3, 1000, 1260, 2, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.8 }) + viajante(0, lerp(-500, -20, q), 1235, 2.05, t, { anda: q < 0.95 ? "corre" : 0, pose: q < 0.95 ? undefined : "joelhos", cara: "riso", olhar: 0.8 }) + viajante(1, lerp(-240, 280, q), 1255, 2.1, t, { anda: q < 0.95 ? "corre" : 0, pose: q < 0.95 ? undefined : "maos", cara: "riso", fala: 1, olhar: 0.8 }));
  }, { tr: "funde", som: [[0, "porta"], [0.2, "passos"]] }),
  Q(96, "Lc 24,33", "e os que estavam com eles,", (t, d) => {
    const c = chaves(t, [[0, 440, 790, 1.08], [d, 640, 790, 1.08]]);
    return cenaculoNoite(c, t, { escuro: 0.4 }) + cam(c, clarao(540, 860, 760, 0.8) + dama(2, -180, 1210, 1.9, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + P("idoso", 40, 1210, 1.95, t, { pose: "ergue", cara: "riso", olhar: 0.7 }) + dama(0, 290, 1245, 2.2, t, { pose: "ora", cara: "riso", olhar: 0.4 }) + P("maria", 560, 1240, 2.2, t, { pose: "ora", cara: "riso", cima: 0.4 }) + dama(1, 830, 1245, 2.15, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.5 }) + P("menino", 1040, 1250, 1.95, t, { dir: -1, pose: "alegria", cara: "riso" }) + P("homem2", 1250, 1210, 1.95, t, { dir: -1, pose: "ergue", cara: "riso", olhar: 0.7 }));
  }),
  Q(99, "Lc 24,34", "que diziam: “O Senhor ressuscitou de verdade", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), sl = (i) => Math.abs(S(t * 6 + i)) * 26;
    return cenaculoNoite(c, t, { escuro: 0.3 }) + cam(c, clarao(540, 800, 860, 0.9) + grupo(t, [[4, -160, 1210, 1.95], [2, 130, 1225 - sl(1), 2.1], [6, 1230, 1210, 1.95], [1, 940, 1225 - sl(2), 2.1]], (i) => ({ dir: i === 6 || i === 1 ? -1 : 1, pose: "alegria", cara: "riso", fala: 1, olhar: 0.6 })) + apostolo(3, 540, 1270, 2.45, t, { pose: "ergue", cara: "riso", fala: 2, olhar: S(t * 3) * 0.5 }));
  }, { som: [[0.3, "coro"]] }),
  Q(99, "Lc 24,34", "e apareceu a Simão.”", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return moldura(horto(c, t, "ouro", { semCruz: 1 }) + cam(c, florido(t, 1330) + jesus(740, 1225, 2.35, t, { dir: -1, pose: "acolhe", cara: "riso", olhar: 0.6 }) + apostolo(0, 300, 1255, 2.3, t, { ajoelha: 1, pose: "noPeito", cara: "riso", lagrima: 1, olhar: 0.7, cima: 0.6 })), 0.75);
  }, { tr: "luz" }),
];
