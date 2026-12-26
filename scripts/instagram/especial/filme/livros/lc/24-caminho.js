// inclui: 24-pecas.js
const doisE = (t, x, y, s, f = () => ({}), a = 270) => viajante(0, x - a, y, s, t, { ...f(0) }) + viajante(1, x + a, y + 14, s, t, { dir: -1, ...f(1) });
const planos = [
  L24(20, 13, "Naquele mesmo dia,", EMA("Naquele mesmo dia,"), { tr: "funde" }),
  L24(20, 13, "dois deles iam para uma aldeia chamada Emaús,", EMA("dois deles iam para uma aldeia chamada Emaús,"), { tr: "funde", som: [[0.2, "passos"], [1.1, "passos"]] }),
  L24(20, 13, "que ficava a sessenta estádios de Jerusalém.", EMA("que ficava a sessenta estádios de Jerusalém."), { tr: "funde", pausa: 0.4 }),
  L24(21, 14, "Iam conversando um com o outro", (t, d) => {
    const x = 540 + t * 60, c = [x, 780, 1.04];
    return estrada(c, t, "dia") + cam(c, vezes(5, (i) => g(-500 + i * 560, 1140, 1.6, oliveira15(t, i))) + viajante(1, x - 200, 1265, 2.35, t, { anda: "anda", pose: "prega", fala: t % 2 < 1 ? 1 : 0, cara: "triste", olhar: 0.7 }) + viajante(0, x + 190, 1255, 2.3, t, { anda: "anda", pose: "queixo", fala: t % 2 < 1 ? 0 : 1, cara: "triste", olhar: -0.7 }));
  }, { tr: "funde", som: [[0.2, "passos"], [1, "passos"]] }),
  L24(21, 14, "sobre tudo o que tinha acontecido.", (t, d) => {
    const c = zum(t, d, 1, 1.05), v = sai(t / 0.6);
    return estrada(c, t, "dia") + cam(c, viajante(1, 260, 1350, 2.1, t, { pose: "maos", cara: "triste", olhar: 0.4, cima: 0.7 }) + viajante(0, 830, 1350, 2.1, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.4, cima: 0.7 }) + g(540, 460, 0.98 * v, `<rect x="-290" y="-220" width="580" height="440" rx="126" fill="#fff"/><circle cx="-150" cy="262" r="26" fill="#fff"/><circle cx="160" cy="262" r="26" fill="#fff"/><clipPath id="b24a"><rect x="-270" y="-200" width="540" height="400" rx="110"/></clipPath><g clip-path="url(#b24a)">${ret("#f2b27a")}${clarao(0, -20, 300, 0.9)}<path d="M-400 120 Q0 40 400 120 V400 H-400Z" fill="#8a5048"/>${g(0, 96, 0.62, `<path d="M-14 10 V-330 H14 V10Z M-96 -262 H96 V-234 H-96Z M-222 24 V-250 H-200 V24Z M-266 -200 H-156 V-178 H-266Z M200 24 V-250 H222 V24Z M156 -200 H266 V-178 H156Z" fill="#4a2f38"/>`)}</g>`));
  }, { tr: "funde", pausa: 0.4 }),
  L24(22, 15, "Enquanto conversavam e discutiam entre si,", EMA("Enquanto conversavam e discutiam entre si,"), { tr: "funde", som: [[0.2, "passos"]] }),
  L24(22, 15, "o próprio Jesus se aproximou", EMA("o próprio Jesus se aproximou"), { tr: "luz", musica: "sereno", som: [[0.3, "passos"], [0.5, "vento"]] }),
  L24(22, 15, "e começou a caminhar com eles.", EMA("e começou a caminhar com eles."), { pausa: 0.4, som: [[0.1, "passos"], [0.9, "passos"]] }),
  L24(23, 16, "Mas os olhos dos dois estavam como que fechados,", EMA("Mas os olhos dos dois estavam como que fechados,"), { tr: "funde" }),
  L24(23, 16, "para que não o reconhecessem.", EMA("para que não o reconhecessem."), { pausa: 0.4 }),
  L24(24, 17, "Ele lhes perguntou:", EMA("Ele lhes perguntou:"), { tr: "funde" }),
  L24(24, 17, "“Que é isso que ides conversando", EMA("“Que é isso que ides conversando")),
  L24(24, 17, "e discutindo um com o outro,", EMA("e discutindo um com o outro,")),
  L24(24, 17, "e por que estais tristes?”", EMA("e por que estais tristes?”"), { pausa: 0.5 }),
  L24(25, 18, "Um deles, chamado Cléofas, respondeu:", (t, d) => {
    const c = zum(t, d, 1.02, 1.07);
    return estrada([460, 740, 1.2], t, "dia") + cam(c, viajante(1, 1230, 1290, 2.1, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.6 }) + viajante(0, 520, 1370, 2.75, t, { pose: [[0, "maos"], [0.9, "leva"]], cara: "triste", fala: [[0, 0], [1, 1]], olhar: 0.6 })) + letreiroP("Cléofas", 540, 480, t, 0.3, 84);
  }, { tr: "funde", som: [[0.2, "passaros"]] }),
  L24(25, 18, "“Tu és o único forasteiro em Jerusalém", (t, d) => {
    const c = vai(t, d, 480, 580, 1.05);
    return estrada(c, t, "dia") + cam(c, g(880, 1120, 0.62, cidade15("#ecd2a4", "#d9b98a")), 0.8) + cam(c, clarao(350, 880, 480, 0.6) + peregrino(350, 1275, 2.4, t, { pose: "lampada", mao: g(0, 0, 0.9, cajado), cara: "sereno", olhar: 0.5 }) + viajante(0, 830, 1300, 2.3, t, { dir: -1, pose: "leva", fala: 1, cara: "triste", olhar: 0.7 }));
  }),
  L24(25, 18, "que não sabe o que ali aconteceu nestes dias?”", (t, d) => {
    const u = ease(t / d), c = [540, lerp(800, 720, u), lerp(1, 1.12, u)];
    return estrada(c, t, "dia") + sombra24(0.25 * u) + cam(c, g(540, 1130, 1.25, cidade15("#e2c598", "#cbab7c")) + g(-140, 1110, 0.55, cruzes(0, 0, 1, "#8a6a5a"))) + cam(c, vulto(viajante(1, 180, 1500, 2.2, t, { pose: "leva", dir: 1 }) + viajante(0, 900, 1500, 2.2, t, { dir: -1, pose: "maos" }), "#4a3a4e"));
  }, { tr: "funde", pausa: 0.5 }),
  L24(26, 19, "Ele lhes perguntou: “O quê?”", (t, d) => estrada([420, 690, 1.4], t, "dia") + clarao(540, 740, 900, 0.75) + peregrino(540, 1470, lerp(3, 3.15, ease(t / d)), t, { dir: -1, pose: [[0, "maos"], [0.9, "acolhe"]], fala: [[0, 0], [1, 1]], cara: "sereno", olhar: [[0, 0.5], [1, 0.1]] }), { tr: "funde" }),
  L24(26, 19, "Os dois responderam:", EMA("Os dois responderam:")),
  L24(26, 19, "“O que aconteceu com Jesus Nazareno,", (t, d) => {
    const c = zum(t, d, 1, 1.09);
    return lembra24(colinas(c, t, "ouro") + cam(c, clarao(540, 840, 700, 0.9) + mestre(540, 1260, 2.6, t, { pose: "acolhe", cara: "feliz", olhar: S(t * 1.6) * 0.4 }) + florido(t, 1350)), 0.8);
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  L24(26, 19, "que foi um profeta poderoso em obras", (t, d) => {
    const h = salto((t * 1.3) % 1, 0, 70, 0.9), c = vai(t, d, 500, 580, 1.04);
    return lembra24(vila(c, t, "dia") + cam(c, clarao(320, 860, 520, 0.7) + mestre(320, 1250, 2.4, t, { pose: "leva", cara: "riso", olhar: 0.7 }) + P("homem", 800, 1255 + h, 2.2, t, { dir: -1, pose: "alegria", cara: "riso", k: 4 }) + `<path d="M680 1330 l210 26 M900 1350 l190 -24" stroke="#8a5a34" stroke-width="16" stroke-linecap="round"/>` + P("mulher2", 1290, 1235, 2, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7, k: 2 }) + P("menino", -170, 1250, 1.9, t, { pose: "alegria", cara: "riso", k: 6 })));
  }, { tr: "funde", som: [[0.5, "risada"]] }),
  L24(26, 19, "e em palavras", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return lembra24(colinas(c, t, "dia") + cam(c, mestre(540, 1130, 2.1, t, { pose: "prega", fala: 1, cara: "feliz", olhar: S(t * 2) * 0.6 }) + [["idoso", 150, 1], ["menina", 380, 1], ["mulher", 700, -1], ["homem2", 930, -1], ["idosa", -170, 1], ["homem", 1270, -1]].map(([n, x, l], i) => P(n, x, 1300 + (i % 2) * 22, n === "menina" ? 1.75 : 1.85, t, { dir: l, pose: ["peito", "maos", "ora"][i % 3], cara: "feliz", olhar: 0.6, cima: 0.7, k: i * 2, ...(n === "mulher" ? { roupa: { tunica: "#efe0c4", manto: "#b5714f", veu: "#b5714f", faixa: "#7d4a30", pele: 1 } } : {}) })).join("")));
  }, { tr: "funde" }),
  L24(26, 19, "diante de Deus e de todo o povo,", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return lembra24(colinas(c, t, "ouro") + cam(c, doAlto(t, 540, ease(t / 0.8), 1.1) + mestre(540, 1230, 2.3, t, { pose: "bencao", cara: "sereno", cima: 0.9 }) + [["homem", 170, 1], ["idosa", 920, -1], ["menino", -120, 1], ["homem2", 1260, -1]].map(([n, x, l], i) => P(n, x, 1290, 1.9, t, { dir: l, pose: i % 2 ? "ora" : "peito", cara: "feliz", olhar: 0.7, cima: 0.5, k: i * 2 + 1 })).join("")));
  }, { tr: "luz", pausa: 0.3 }),
  L24(27, 20, "e como os chefes dos sacerdotes e os nossos magistrados", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return estrada([600, 740, 1.2], t, "dia") + sombra24(0.3) + cam(c, peregrino(-150, 1290, 2.1, t, { cara: "sereno", pose: "maos", olhar: 0.7 }) + viajante(0, 250, 1330, 2.4, t, { pose: "queixo", cara: "triste", olhar: 0.6, cima: -0.4 }) + viajante(1, 760, 1350, 2.6, t, { dir: -1, pose: "prega", fala: 1, cara: "triste", olhar: 0.6 }));
  }, { tr: "funde", musica: "noite" }),
  L24(27, 20, "o entregaram para ser condenado à morte", (t, d) => {
    const x = 540 + t * 26, c = [540, 780, lerp(1.02, 1.08, t / d)];
    return lembra24(pretorio(c, t, "tempestade") + cam(c, clarao(x, 860, 480, 0.8) + vulto(sold(0, x - 330, 1235, 2, t, { anda: "anda" }) + sold(1, x + 330, 1235, 2, t, { anda: "anda" }), "#3a3350") + preso(x, 1240, 2.25, t, { anda: "anda", cara: "sereno", olhar: 0.2, cima: -0.2 })), 0.35);
  }, { tr: "funde", som: [[0.2, "passos"], [1.1, "passos"]] }),
  L24(27, 20, "e o crucificaram.", (t, d) => {
    const c = zum(t, d, 1, 1.08, 540, 740);
    return calvario(c, t, "tarde", { luz: [540, 520, 900] }) + cam(c, crucificado(540, 1000, 0.95, t, { quieto: 1, rosto: 0 }));
  }, { tr: "funde", pausa: 0.8, som: [[0.2, "vento"]] }),
  L24(28, 21, "Nós esperávamos que fosse ele", EMA("“Nós esperávamos que fosse ele"), { tr: "funde", musica: "sereno" }),
  L24(28, 21, "quem iria resgatar Israel.", EMA("quem iria resgatar Israel.”"), { pausa: 0.5 }),
  L24(29, 21, "Mas, além de tudo isso, hoje já é o terceiro dia", (t, d) => {
    const c = zum(t, d, 1.02, 1.06), u = t / (d * 0.72);
    return estrada([540, 700, 1.3], t, "dia") + cam(c, [0, 1, 2].map((i) => { const v = pop(t, 0.3 + i * 0.75, 0.5); return v <= 0 ? "" : g(270 + i * 270, 480 - (i === 1 ? 60 : 0), v, `<circle r="120" fill="url(#clarao)"/><circle r="${i === 2 ? 66 : 54}" fill="${["#c98a6a", "#a9b4d9", "#ffd35c"][i]}" stroke="#fff6d2" stroke-width="10"/>`); }).join("") + viajante(1, 540, 1400, 2.85, t, { pose: "dedos24", cara: "triste", fala: 1, olhar: -0.3, cima: 0.5 }));
  }, { tr: "funde" }),
  L24(29, 21, "desde que essas coisas aconteceram.", (t, d) => {
    const u = t / d, c = [540, 780, lerp(1.06, 1, u)];
    return cam(c, ceu("ouro"), 0.08) + op(1 - u * 1.4, cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 60, 800), 0.1)) + cam(c, clarao(lerp(100, 700, u), lerp(1000, 560, u), 700, 1), 0.2) + cam(c, nuvens15(t * 5, "#fff", 0.8, 300), 0.2) + cam(c, monte(1040, 60, 1.2, "#c9a07a"), 0.5) + cam(c, `<path d="M-1200 1200 Q540 960 2300 1200 V2400 H-1200Z" fill="#a98a5c"/>` + cruzes(540, 1090, 1.35, "#6b4a44") + g(150, 1230, 0.6, pedra()) + g(900, 1240, 0.7, pedra()) + florido(t, 1370, 8, 1.1));
  }, { tr: "funde", pausa: 0.5, som: [[0.3, "vento"]] }),
  L24(30, 22, "É verdade que algumas mulheres das que estavam conosco", (t, d) => {
    const x = 540 + t * 46, c = [x, 780, 1.04];
    return estrada(c, t, "tarde") + cam(c, vezes(4, (i) => g(-300 + i * 620, 1145, 1.6, oliveira15(t, i + 2))) + clarao(x + 320, 880, 420, 0.5) + viajante(1, x - 330, 1250, 2.1, t, { anda: "anda", cara: "triste", olhar: 0.7 }) + viajante(0, x - 10, 1265, 2.25, t, { anda: "anda", pose: "prega", fala: 1, cara: "surpresa", olhar: 0.6 }) + peregrino(x + 320, 1250, 2.25, t, { anda: "anda", cara: "feliz", olhar: -0.6 }));
  }, { tr: "funde", som: [[0.2, "passos"], [1.2, "passos"]] }),
  L24(30, 22, "nos deixaram espantados.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), q = sai(t / 0.5);
    return lembra24(cenaculo([600, 720, 1.25], t) + cam(c, dama(1, lerp(-560, -170, q), 1280, 2.1, t, { pose: "alegria", cara: "riso", olhar: 0.7 }) + dama(0, lerp(-300, 190, q), 1310, 2.35, t, { pose: "abre", cara: "riso", fala: 1, olhar: 0.7 }) + viajante(0, 620, 1310, 2.3, t, { dir: -1, pose: "tapa", cara: "surpresa", olhar: 0.7 }) + viajante(1, 930, 1290, 2.2, t, { dir: -1, pose: "cobre", cara: "surpresa", olhar: 0.7 })), 0.5);
  }, { tr: "funde", som: [[0, "porta"]] }),
  L24(31, 22, "Elas foram ao sepulcro de madrugada", (t, d) => {
    const u = t / d, x = lerp(240, 560, u), c = [lerp(480, 600, u), 780, 1.02];
    return lembra24(horto(c, t, "madrugada", { tumulo: [1180, 1140, 0.95, 1, 0.5] }) + cam(c, clarao(x, 960, 520, 0.35) + ([0, 1, 2].map((i) => dama(i, x - 270 + i * 230, 1250 + (i % 2) * 16, 2, t, { anda: "anda", pose: "jarro", mao: comJarro(i), olhar: 0.6, cara: "triste" })).join(""))), 0.35);
  }, { tr: "funde", som: [[0.2, "passos"], [1, "passos"]] }),
  L24(31, 23, "e, não tendo encontrado o seu corpo,", (t, d) => {
    const c = [lerp(700, 860, ease(t / d)), 830, 1.15];
    return lembra24(dentro(c, t, { luz: 0.9 }) + cam(c, clarao(900, 960, 460, 0.8)), 0.35);
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  L24(31, 23, "voltaram dizendo que tinham tido", (t, d) => {
    const x = lerp(700, 520, t / d), c = [540, 780, 1.03];
    return lembra24(viela(c, t, "dia") + cam(c, [2, 1, 0].map((i, k) => dama(i, x + 280 - k * 270, 1250 + (k % 2) * 18, 2.1, t, { dir: -1, anda: "corre", cara: "riso", fala: i === 0 ? 1 : 0, olhar: 0.5 })).join("")), 0.45);
  }, { tr: "funde", som: [[0.1, "passos"], [0.7, "passos"]] }),
  L24(31, 23, "também uma visão de anjos,", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return lembra24(dentro(c, t, { semPanos: 1, semLeito: 1, luz: 1 }) + cam(c, homemDeLuz(0, 330, 1200, 2.35, t, { pose: "acolhe", olhar: 0.3 }) + homemDeLuz(1, 760, 1200, 2.35, t, { dir: -1, pose: "maos", olhar: 0.3 })), 0.6);
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  L24(31, 23, "que dizem que ele está vivo.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return estrada([500, 740, 1.2], t, "tarde") + cam(c, viajante(0, 210, 1320, 2.35, t, { pose: "maos", cara: "surpresa", fala: 1, olhar: 0.7 }) + clarao(680, 820, 620, 0.95) + peregrino(680, 1330, 2.7, t, { dir: -1, pose: "noPeito", cara: "feliz", olhar: [[0, 0.5], [1.2, 0]] }));
  }, { tr: "funde", pausa: 0.5 }),
  L24(32, 24, "Alguns dos nossos foram ao sepulcro", COR("Os dois corriam juntos,"), { tr: "funde", som: [[0.1, "passos"], [0.8, "passos"]] }),
  L24(32, 24, "e encontraram tudo como as mulheres tinham dito;", COR("que tinha chegado primeiro ao sepulcro;"), { tr: "funde" }),
  L24(32, 24, "mas a ele não o encontraram.”", (t, d) => {
    const c = zum(t, d, 1.06, 1);
    return estrada(c, t, "tarde") + cam(c, clarao(540, 800, 520, 0.95) + peregrino(540, 1130, 1.75, t, { pose: "acolhe", cara: "feliz", olhar: S(t * 1.8) * 0.6 }) + viajante(0, 215, 1400, 2.65, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.4, cima: -0.6 }) + viajante(1, 865, 1400, 2.65, t, { pose: "noPeito", cara: "triste", olhar: 0.4, cima: -0.6 }) + "");
  }, { tr: "funde", pausa: 0.7 }),
  L24(33, 25, "Então Jesus lhes disse:", EMA("Então Jesus lhes disse:"), { tr: "luz" }),
  L24(33, 25, "“Ó insensatos, lentos de coração para crer", EMA("“Ó insensatos, lentos de coração para crer")),
  L24(33, 25, "em tudo o que os profetas anunciaram!", EMA("em tudo o que os profetas anunciaram!"), { tr: "funde", pausa: 0.4, som: [[0.3, "coro"]] }),
  L24(34, 26, "Não era preciso que o Cristo sofresse essas coisas", EMA("Não era preciso que o Cristo sofresse essas coisas"), { tr: "funde", som: [[0.3, "vento"]] }),
  L24(34, 26, "e assim entrasse na sua glória?”", EMA("e assim entrasse na sua glória?”"), { tr: "luz", musica: "gloria", pausa: 0.5, som: [[0.3, "coro"]] }),
  L24(35, 27, "E, começando por Moisés", (t, d) => {
    const u = ease(t / (d * 0.8)), c = zum(t, d, 1.02, 1.08), onda = (l) => `<path d="M${540 + l * 1700} 2400 V640 Q${540 + l * (900 - 300 * (1 - u))} ${n1(560 + S(t * 2) * 10)} ${540 + l * (330 * u + 60)} ${n1(690 + S(t * 2.4 + l) * 12)} Q${540 + l * (210 * u + 40)} 760 ${540 + l * (250 * u + 40)} 900 Q${540 + l * (280 * u + 40)} 1080 ${540 + l * (380 * u + 40)} 1240 L${540 + l * (900 * u + 60)} 2400Z" fill="#3f86b8"/><path d="M${540 + l * 1700} 760 Q${540 + l * 900} 660 ${540 + l * (330 * u + 90)} 790 M${540 + l * 1700} 980 Q${540 + l * 1000} 880 ${540 + l * (300 * u + 100)} 1000" stroke="#a9dcf0" stroke-width="16" fill="none" stroke-linecap="round" opacity=".8"/>`;
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 620, 760, 1) + raios(540, 620, 1200, t, 26, 0.4), 0.2) + cam(c, `<path d="M-1200 1130 H2300 V2400 H-1200Z" fill="#e3c892"/>` + onda(-1) + onda(1) + moises24(540, 1290, 2.35, t, { pose: "ergue", cara: "sereno", cima: 0.6 }));
  }, { tr: "funde", som: [[0.2, "agua"]] }),
  L24(35, 27, "e passando por todos os profetas,", EMA("E, começando por Moisés e passando por todos os profetas,"), { tr: "funde", desde: 1.6 }),
  L24(35, 27, "explicava-lhes o que dele se dizia", EMA("explicava-lhes o que dele se dizia em todas as Escrituras."), { tr: "funde", desde: 1.6, som: [[0.2, "passos"]] }),
  L24(35, 27, "em todas as Escrituras.", (t, d) => {
    const c = zum(t, d, 1, 1.06), x = 540 + t * 26;
    return cam(c, ceu("tarde"), 0.08) + cam(c, clarao(540, 620, 760, 1) + raios(540, 620, 1200, t, 26, 0.35), 0.2) + cam(c, g(540, 580, 1.35, rolo(t + 1, 1.15, ease((t + 0.4) / 0.9), 6)) + `<path d="M-1200 1120 Q540 1060 2300 1120 V2400 H-1200Z" fill="#8a5a48"/>` + vulto(viajante(0, x - 260, 1225, 1.45, t, { anda: "anda", olhar: 0.6 }) + peregrino(x, 1220, 1.6, t, { anda: "anda" }) + viajante(1, x + 260, 1225, 1.45, t, { anda: "anda", olhar: -0.6 }), "#4a2f3e"));
  }, { tr: "luz", pausa: 0.5 }),
];
