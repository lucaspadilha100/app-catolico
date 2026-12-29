// inclui: 11-pecas.js
const joaoB = (x, y, s, t, o = {}) => P("joao", x, y, s, t, o);
const pequeno = (t, x, y, id, dentro, fundo = "#bfe6f7") => `<clipPath id="${id}"><rect x="-208" y="-148" width="416" height="286" rx="110"/></clipPath><g clip-path="url(#${id})"><rect x="-220" y="-160" width="440" height="320" fill="${fundo}"/>${dentro}</g>`;
const ceuAberto = (t, x = 0, y = -110) => `${clarao(x, y, 260, 1)}${raios(x, y, 420, t, 20, 0.7)}${nuvem(-190, -70, 0.7, 1, "#fff6dc")}${nuvem(80, -70, 0.7, 1, "#fff6dc")}`;
const homens11 = (t) => [-110, 0, 110].map((x, i) => g(x, 190, 0.85, boneco({ tipo: ["homem", "homem2", "idoso"][i], pose: "maos", cara: "feliz", k: i * 2 }, t))).join("");
const roda5 = (t, o = () => ({})) => [[2, 200, 1165, 1.9, 1], [4, 880, 1165, 1.9, -1], [0, 340, 1215, 2.05, 1], [1, 740, 1215, 2.05, -1], [3, 540, 1190, 2, 1]].map(([i, x, y, s, e], j) => chefe(i, x, y, s, t, { dir: e, pose: "cochicha", cara: "serio", olhar: 0.7, tomba: j === 4 ? 0 : 5, ...o(j, i) })).join("");
const gota = (x, y, t, k = 0) => `<path d="M${n1(x)} ${n1(y + ((t * 90 + k * 40) % 110))} q16 26 0 36 q-16 -10 0 -36Z" fill="#9fdcf7"/>`;
const rio11 = (c, t, n = "dia") => jordao(c, t, n);

const planos = [
  V11(27, 27, "Voltaram outra vez a Jerusalém.", (t, d) => {
    const x = lerp(380, 620, t / d), c = chaves(t, [[0, 460, 790, 1.08], [d, 620, 770, 1]]);
    return campo(c, t, "dia", { cidade: [880, 850, 1] }) + cam(c, emFila(t, x, 1190, 1.7, ["joao", "pedro", "tome", "filipe", "andre", "tadeu"], 128) + P("jesus", x + 80, 1205, 2.05, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + g(x + 290, 1280, 1.15, cabra(t, 0, { anda: 1 }))) + bando(700 - t * 90, 400, t, 5, "#fff");
  }, { tr: "luz", musica: "caminho", som: [[0.2, "passos"], [1.1, "passos"]] }),
  V11(27, 27, "Enquanto Jesus andava pelo Templo,", (t, d) => {
    const x = lerp(360, 660, t / d), c = [x + 20, 790, 1.04];
    return galeria(c, t) + cam(c, clarao(x, 880, 460, 0.6) + P("jesus", x, 1215, 2.3, t, { anda: "anda", cara: "feliz", olhar: [[0, 0.6], [1, -0.7]] }) + P("menina", x - 240, 1270, 2.1, t, { anda: "corre", cara: "riso", olhar: 0.7 }) + P("menino2", x - 430, 1250, 2.1, t, { anda: "corre", cara: "riso", olhar: 0.7, k: 4 }) + [0, 1, 2].map((i) => g(x + 300 + i * 95 + t * 60, 1290 - (i % 2) * 24, 1.1, pomba(t * 1.5, i))).join(""));
  }, { som: [[0.3, "passos"], [1, "risada"]] }),
  V11(27, 27, "aproximaram-se dele", (t, d) => {
    const u = sai(t / (d * 0.8)), c = [540, 800, lerp(1.02, 1.12, t / d)];
    return atrio(c, t) + cam(c, clarao(540, 880, 460, 0.6) + P("jesus", 540, 1180, 2.2, t, { pose: "maos", cara: "feliz", olhar: [[0, -0.6], [d * 0.6, 0.6]] }) + [[0, -420, 160, 1220], [2, -640, -40, 1190], [1, 1500, 920, 1220], [3, 1720, 1120, 1190]].map(([i, a, b, y]) => chefe(i, lerp(a, b, u), y, 2.15, t, { dir: b < 540 ? 1 : -1, anda: u < 0.95 ? "anda" : 0, pose: u < 0.95 ? undefined : "cruzados", cara: "serio", olhar: 0.7 })).join(""));
  }, { musica: "tenso", som: [[0.1, "passos"], [0.6, "passos"]] }),
  V11(27, 27, "os chefes dos sacerdotes, os escribas e os anciãos", (t, d) => {
    const c = chaves(t, [[0, 130, 790, 1.14], [d * 0.2, 130, 790, 1.14], [d * 0.45, 540, 790, 1.14], [d * 0.62, 540, 790, 1.14], [d, 950, 790, 1.14]]);
    return galeria(c, t) + cam(c, [[0, -10], [3, 240], [1, 440], [4, 650], [2, 860], [2, 1060]].map(([i, x], j) => chefe(i, x, 1210 + (j % 2) * 20, 2.25, t, { k: j * 2, pose: i === 1 || i === 4 ? "carrega" : i === 2 ? "lampada" : "cruzados", cara: "serio", olhar: S(t * 1.6 + j) * 0.5, roupa: j === 5 ? { manto: "#7a5a8a", tunica: "#e0d6c0", pele: 3 } : {}, mao: i === 2 ? g(0, 0, 0.8, BASTAO) : "" }) + (i === 1 || i === 4 ? g(x + 6, 1010 + (j % 2) * 20, 0.62, rolo(t, 1, 0.3), 74) : "")).join(""));
  }, { som: [[0.4, "batida"], [1.6, "batida"]] }),
  V11(28, 28, "e lhe perguntaram:", (t, d) => {
    const c = [540, 790, lerp(1.1, 1.2, t / d)];
    return atrio(c, t) + cam(c, clarao(770, 860, 420, 0.6) + P("jesus", 780, 1210, 2.35, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + chefe(3, 110, 1200, 2.1, t, { pose: "queixo", cara: "serio", olhar: 0.8 }) + chefe(0, 340, 1230, 2.3, t, { pose: [[0, "peito"], [0.3, "ombros"]], fala: [[0, 0], [0.3, 1]], cara: "serio", olhar: 0.8 }));
  }),
  V11(28, 28, "“Com que autoridade fazes essas coisas?", (t, d) => {
    const u = pop(t, 0.5, 0.45), c = [540, 800, 1.06];
    return atrio(c, t) + cam(c, chefe(0, 320, 1235, 2.5, t, { pose: [[0, "ombros"], [0.7, "prega"]], fala: 1, cara: "bravo", olhar: 0.7 }) + chefe(1, 60, 1210, 2.1, t, { pose: "cruzados", cara: "serio", olhar: 0.7 }) + P("jesus", 900, 1215, 2.2, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.6 })) + bolha(620, 400, 0.94 * u, pequeno(t, 0, 0, "a11", g(0, 120, 0.95, mesaCaida()) + vezes(5, (i) => moeda11(-150 + i * 75, 122, 0.8)) + g(110, -40 - 30 * S(t * 3), 0.7, ave(t)) + g(-110, -70 + 20 * S(t * 3 + 1), 0.6, ave(t, "#fff", 2)), "#ffe9c4"), -1);
  }, { som: [[0.5, "batida"]] }),
  V11(28, 28, "Quem te deu poder para fazê-las?”", (t, d) => {
    const c = chaves(t, [[0, 380, 790, 1.2], [d, 560, 790, 1.05]]);
    return atrio(c, t) + cam(c, clarao(560, 860, 480, 0.7) + chefe(1, 170, 1230, 2.35, t, { pose: [[0, "ombros"], [d * 0.45, "apontaAlto"]], fala: 1, cara: "serio", olhar: 0.7 }) + chefe(4, 960, 1230, 2.3, t, { dir: -1, pose: "ombros", cara: "bravo", olhar: 0.7, fala: [[0, 0], [d * 0.5, 1]] }) + P("jesus", 565, 1190, 2.3, t, { pose: "peito", cara: "feliz", olhar: [[0, -0.7], [d * 0.6, 0.7]] })) + pergunta(300, 360, 170, t, 0.3) + pergunta(830, 360, 170, t, 0.8);
  }, { som: [[0.3, "batida"], [0.9, "batida"]] }),
  V11(29, 29, "Jesus lhes respondeu:", (t, d) => atrio([560, 750, 1.35], t) + clarao(540, 760, 700, 0.6) + chefe(3, 60, 1420, 2.5, t, { pose: "queixo", cara: "serio", olhar: 0.8 }) + P("jesus", 590, 1490, lerp(3.1, 3.3, t / d), t, { dir: -1, pose: [[0, "maos"], [0.4, "abraco"]], fala: [[0, 0], [0.4, 1]], cara: "feliz", olhar: 0.4 }), { tr: "funde", musica: "sereno" }),
  V11(29, 29, "“Também eu vos farei uma pergunta.", (t, d) => {
    const h = d * 0.5, c = [540, 800, 1.1];
    return atrio(c, t) + cam(c, clarao(300, 860, 460, 0.7) + P("jesus", 300, 1220, 2.45, t, { pose: [[0, "oferece"], [h, "lampada"]], fala: 1, cara: "feliz", olhar: 0.7 }) + [[0, 700, 1220], [2, 890, 1195], [1, 1070, 1225]].map(([i, x, y], j) => chefe(i, x, y, 2.1, t, { dir: -1, pose: [[0, "cruzados"], [h + j * 0.12, "maos"]], cara: [[0, "serio"], [h + j * 0.12, "surpresa"]], olhar: 0.7, tomba: 5 * ease((t - h) / 0.4) })).join("")) + pergunta(560, 440, 240, t, h);
  }, { som: [[1, "batida"]] }),
  V11(29, 29, "Respondei-me, e então eu vos direi", (t, d) => {
    const c = chaves(t, [[0, 640, 800, 1.1], [d, 480, 800, 1.14]]);
    return galeria(c, t) + cam(c, clarao(400, 860, 480, 0.7) + chefe(4, 1010, 1210, 2.1, t, { dir: -1, pose: "queixo", cara: "serio", olhar: 0.7 }) + chefe(0, 800, 1235, 2.25, t, { dir: -1, pose: [[0, "maos"], [0.8, "peito"]], cara: "surpresa", olhar: [[0, 0.7], [d * 0.5, -0.6]] }) + P("jesus", 400, 1225, 2.5, t, { pose: [[0, "oferece"], [d * 0.5, "maos"]], fala: 1, cara: "feliz", olhar: 0.6 }) + P("menino", 120, 1280, 2.1, t, { pose: "maos", cara: "surpresa", olhar: 0.7, cima: 0.6 }));
  }),
  V11(29, 29, "com que autoridade faço essas coisas.", (t, d) => {
    const u = sai(t / 1), c = [540, 780, lerp(1, 1.1, t / d)];
    return atrio(c, t, "ouro") + clarao(540, 260, 900 * u, 1) + raios(540, 220, 1500 * u, t, 30, 0.55) + feixe(540, -300, 540, 1240, 30, 330, 0.55 * u) + cam(c, P("jesus", 540, 1225, 2.55, t, { pose: [[0, "maos"], [0.5, "abre"]], fala: [[0, 1], [d - 0.4, 0]], cara: "feliz", cima: 0.3 }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  V11(30, 30, "O batismo de João", (t, d) => {
    const c = [540, 780, lerp(1.12, 1.02, t / d)];
    return rio11(c, t) + cam(c, joaoB(360, 1200, 2.3, t, { pose: "batizar11", cara: "riso", olhar: 0.7, cima: -0.2, mao: `<path d="M-6 -10 Q30 -34 44 0 Q30 26 -4 14Z" fill="#fbe7c8" stroke="#d9a94a" stroke-width="4"/>` }) + vezes(12, (i) => { const v = (t * 1.9 + i / 12) % 1; return `<circle cx="${n1(655 + S(i * 7) * 16)}" cy="${n1(lerp(620, 760, v * v))}" r="${n1(11 - 4 * v)}" fill="${i % 3 ? "#9fdcf7" : "#e6f7ff"}"/>`; }) + P("mulher2", 670, 1250, 2.05, t, { dir: -1, pose: "ora", cara: [[0, "reza"], [d * 0.6, "riso"]], cima: 0.4 }) + P("homem", 960, 1180, 1.8, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7 }) + P("idoso", 60, 1160, 1.7, t, { pose: "peito", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.2, "agua"]] }),
  V11(30, 30, "vinha do céu ou dos homens?", (t, d) => {
    const h = d * 0.5, u = ease((t - h) / 0.35), c = [540, 780, 1.04];
    return rio11(c, t) + clarao(540, 260, 900 * (1 - u * 0.6), 1 - u * 0.5) + raios(540, 230, 1200, t, 26, 0.6 * (1 - u)) + cam(c, [["homem", 60, 1], ["idosa", 230, 1], ["homem2", 850, -1], ["mulher", 1020, -1]].map(([n, x, e], i) => P(n, x - e * 700 * (1 - u), 1210 + (i % 2) * 24, 1.9, t, { dir: e, anda: u > 0 && u < 0.95 ? "anda" : 0, pose: u < 0.95 ? undefined : i % 3 ? "maos" : "acena", cara: "riso", olhar: 0.6, k: i * 2 })).join("") + joaoB(540, 1200, 2.3, t, { pose: [[0, "apontaAlto"], [h, "maos"]], cara: "feliz", cima: [[0, 0.7], [h, 0.7], [h + 0.4, -0.1]] })) + pergunta(870, 420, 170, t, 0.3);
  }, { som: [[0.2, "coro"], [1, "passos"]] }),
  V11(30, 30, "Respondei-me.”", (t, d) => {
    const c = [540, 790, lerp(1.1, 1.22, t / d)];
    return atrio(c, t) + cam(c, povo(t, 1060, 1090, 2, 0.8, 0.95, { ...LADOS, boca: "a" }) + clarao(540, 860, 480, 0.7) + chefe(0, 130, 1225, 2.2, t, { pose: "queixo", cara: "surpresa", olhar: -0.6 }) + chefe(1, 950, 1225, 2.2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: -0.6 }) + P("jesus", 540, 1215, 2.45, t, { pose: "oferece", fala: [[0, 1], [d * 0.6, 0]], cara: "feliz", olhar: [[0, -0.5], [d * 0.6, 0.5]] }));
  }, { tr: "funde" }),
  V11(31, 31, "Eles discutiam entre si:", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1], [d, 540, 800, 1.14]]), q = Math.floor(t * 3) % 4;
    return galeria(c, t) + cam(c, roda5(t, (j) => ({ fala: j === q ? 2 : 0, pose: j === q ? "prega" : "cochicha" })) + g(540, 1300, 1.3, pomba(t)));
  }, { tr: "funde", musica: "tenso", som: [[0.2, "batida"], [0.8, "batida"]] }),
  V11(31, 31, "“Se dissermos que vinha do céu,", (t, d) => {
    const u = pop(t, 0.35, 0.45), c = [540, 800, 1.08];
    return galeria(c, t) + cam(c, chefe(3, 190, 1235, 2.3, t, { pose: [[0, "cochicha"], [0.4, "apontaAlto"]], fala: 1, cara: "serio", olhar: 0.7 }) + chefe(0, 900, 1235, 2.3, t, { dir: -1, pose: "queixo", cara: "serio", olhar: 0.7, cima: 0.5 }) + chefe(2, 545, 1240, 1.8, t, { pose: "maos", cara: "surpresa", olhar: 0, cima: 0.8 })) + bolha(600, 420, 0.98 * u, pequeno(t, 0, 0, "d11", ceuAberto(t, 60) + g(60, 190, 1.05, boneco({ tipo: "joao", pose: "abre", cara: "riso" }, t))), -1);
  }, { som: [[0.4, "vento"]] }),
  V11(31, 31, "ele vai dizer: ‘Então por que não acreditastes nele?’", (t, d) => {
    const c = [540, 800, lerp(1.05, 1.14, t / d)], h = d * 0.55;
    return galeria(c, t) + cam(c, chefe(4, 130, 1235, 2.35, t, { pose: [[0, "prega"], [h, "ombros"]], fala: 1, cara: [[0, "serio"], [h, "surpresa"]], olhar: 0.7 }) + chefe(1, 380, 1205, 2.1, t, { pose: [[0, "maos"], [h, "cobre8"]], cara: [[0, "serio"], [h, "triste"]], olhar: 0.5 })) + bolha(760, 470, 1.15 * pop(t, 0.3, 0.4), pequeno(t, 0, 0, "e11", clarao(0, -10, 240, 0.8) + g(0, 330, 1.5, boneco({ tipo: "jesus", pose: "oferece", cara: "feliz", fala: 1, olhar: S(t * 2) * 0.4 }, t)), "#ffe9ae"), -1) + (t > h ? pergunta(930, 830, 170, t, h) : "");
  }, { som: [[1.6, "batida"]] }),
  V11(32, 32, "E não podemos dizer que vinha dos homens,", (t, d) => {
    const u = pop(t, 0.35, 0.45), c = [540, 800, 1.08];
    return galeria(c, t) + cam(c, chefe(1, 170, 1235, 2.3, t, { pose: [[0, "queixo"], [0.4, "oferece"]], fala: 1, cara: "serio", olhar: 0.7 }) + chefe(2, 530, 1240, 1.8, t, { pose: "maos", cara: "serio", olhar: 0.3, cima: 0.7 }) + chefe(0, 880, 1235, 2.3, t, { dir: -1, pose: "nega", cara: "surpresa", olhar: 0.6 })) + bolha(600, 420, 0.98 * u, pequeno(t, 0, 0, "f11", `<path d="M-220 80 H220 V160 H-220Z" fill="#dcc98c"/>` + homens11(t)), -1);
  }, { tr: "funde", som: [[0.5, "batida"]] }),
  V11(32, 32, "pois temos medo do povo.”", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.16], [d, 540, 780, 1]]);
    return atrio(c, t, "tarde") + cam(c, povo(t, 980, 1130, 4, 0.9, 1.35, { ...LADOS, boca: "t" }) + [[1, 400, 1250], [4, 690, 1250], [0, 545, 1290]].map(([i, x, y], j) => chefe(i, x + S(t * 34 + j) * 2.5, y, 1.95, t, { pose: j === 2 ? "cobre8" : "carrega", cara: "surpresa", olhar: S(t * 6 + j) * 0.9, tomba: (545 - x) * -0.03 })).join("") + gota(620, 700, t) + gota(330, 720, t, 1));
  }, { som: [[0.3, "sombra"], [1, "risada"]] }),
  V11(32, 32, "É que todos consideravam João um verdadeiro profeta.", (t, d) => {
    const c = chaves(t, [[0, 540, 830, 1.15], [d, 540, 770, 1]]);
    return rio11(c, t, "ouro") + clarao(540, 640, 800, 0.9) + raios(540, 640, 1200, t, 26, 0.45) + cam(c, `<path d="M330 1160 Q360 1030 540 1020 Q720 1030 760 1160Z" fill="#9a8f86"/>` + joaoB(540, 1045, 2.2, t, { pose: [[0, "apontaAlto"], [1.2, "abre"]], fala: 1, cara: "riso", olhar: S(t * 2.4) * 0.6, balanca: 0.6 }) + povo(t, 1180, 1240, 2, 1, 1.15, { ...LADOS, cada: (j) => ({ bracos: j % 3 === 0, pula: 8 }) }) + [["mulher", 110, 1], ["homem2", 300, 1], ["idosa", 790, -1], ["menino", 960, -1]].map(([n, x, e], i) => P(n, x, 1310, TIPOS[n].crianca ? 2.2 : 1.9, t, { dir: e, pose: ["ora", "maos", "peito", "maos"][i], cara: "riso", olhar: 0.7, cima: 0.7, k: i * 2 })).join(""));
  }, { tr: "luz", musica: "sereno", som: [[0.2, "agua"], [0.7, "coro"]] }),
  V11(33, 33, "Então responderam a Jesus:", (t, d) => {
    const c = [540, 800, 1.06];
    return atrio(c, t) + cam(c, clarao(850, 860, 440, 0.6) + P("jesus", 860, 1215, 2.3, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + [[4, -120], [1, 60], [3, 235], [0, 420]].map(([i, x], j) => chefe(i, lerp(x - 160, x, sai(t / 0.6)), 1200 + (j % 2) * 28, 2.1, t, { anda: t < 0.55 ? "anda" : 0, pose: t < 0.55 ? undefined : "maos", cara: "serio", olhar: [[0, 0.7], [0.8 + j * 0.1, -0.5], [1.4, 0.7]] })).join(""));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  V11(33, 33, "“Não sabemos.”", (t, d) => {
    const c = [540, 790, lerp(1.05, 1.12, t / d)], h = 0.25;
    return atrio(c, t) + cam(c, [[4, -190], [1, 60], [0, 300], [3, 540], [2, 780], [1, 1030], [4, 1280]].map(([i, x], j) => chefe(i, x, 1225 + (j % 2) * 24 + salto(t, h + Math.abs(j - 3) * 0.05, 26, 0.35), 2.1, t, { k: 2, pose: [[0, "maos"], [h + Math.abs(j - 3) * 0.05, "ombrinhos"]], fala: [[0, 0], [h, 1]], cara: "surpresa", olhar: [[h, 0], [h + 0.6, j % 2 ? 0.7 : -0.7]] })).join("") + g(420, 1330, 1.3, pomba(t)) + g(690, 1330, 1.3, vira(pomba(t, 2)))) + pergunta(540, 380, 200, t, h);
  }, { som: [[0.25, "batida"], [0.8, "risada"]] }),
  V11(33, 33, "E Jesus lhes disse:", (t, d) => {
    const c = [540, 790, lerp(1.06, 1.16, t / d)];
    return atrio(c, t, "ouro") + cam(c, clarao(560, 850, 560, 0.7) + chefe(0, 140, 1210, 2.05, t, { pose: "maos", cara: "surpresa", olhar: 0.8 }) + P("jesus", 590, 1225, 2.6, t, { dir: -1, pose: [[0, "peito"], [0.4, "oferece"]], fala: [[0, 0], [0.35, 1]], cara: "feliz", olhar: 0.6 }) + P("menina2", 960, 1270, 2.2, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7, cima: 0.5 }));
  }, { tr: "funde" }),
  V11(33, 33, "“Pois eu também não vos digo", (t, d) => atrio([540, 750, 1.4], t, "ouro") + clarao(540, 760, 740, 0.7) + P("jesus", 540, 1500, lerp(3.2, 3.45, t / d), t, { pose: [[0, "maos"], [0.6, "peito"]], fala: 1, cara: "feliz", olhar: [[0, -0.5], [d * 0.6, 0.4]] })),
  V11(33, 33, "com que autoridade faço essas coisas.”", (t, d) => {
    const u = ease((t - 0.5) / (d - 0.5)), c = chaves(t, [[0, 480, 800, 1.1], [d, 600, 780, 1]]), x = lerp(430, 720, u);
    return atrio(c, t, "ouro") + clarao(900, 500, 800, 0.8) + cam(c, [[1, -30], [0, 150]].map(([i, a], j) => chefe(i, a, 1195 + j * 20, 2, t, { pose: j ? "coca" : "ombros", cara: "surpresa", olhar: 0.8 })).join("") + clarao(x, 860, 480, 0.8) + P("jesus", x, 1220, 2.4, t, { anda: u > 0.02 ? "anda" : 0, pose: u > 0.02 ? undefined : "maos", cara: "riso", olhar: 0.6, fala: [[0, 1], [d * 0.6, 0]] }) + P("menina2", x + 230, 1270, 2.1, t, { dir: u > 0.02 ? 1 : -1, anda: u > 0.02 ? "corre" : 0, cara: "riso", olhar: -0.5 }) + P("menino2", x - 230, 1275, 2.1, t, { anda: u > 0.02 ? "corre" : 0, cara: "riso", olhar: 0.6, k: 5 })) + bando(500 + t * 160, 360, t, 5, "#fff");
  }, { musica: "gloria", som: [[0.6, "passos"], [1, "coro"]] }),
];
POSES.batizar11 = (t) => ({ d: [116, -272 + S(t * 3) * 3], e: [-56, -80] });
POSES.cobre8 = () => ({ d: [26, -212], e: [-62, -88] });
