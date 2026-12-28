// inclui: 24-pecas.js
const roda24 = (t, f = () => ({}), l) => roda(t, l ?? [["tiago", -150, 1230, 1.95], ["filipe", 1240, 1230, 1.95], ["pedro", 170, 1290, 2.1], ["joao", 915, 1290, 2.1]], f);
// a chaga nos pés, em luz, na barra da túnica
const pesLuz = (x, y, s, t) => [-22, 22].map((q) => clarao(x + q * s, y - 4 * s, 26 * s * (1 + 0.12 * S(t * 3)), 1)).join("");
const mesa24 = (t, x, y, l, meio) => g(x, y, 1, mesaDePao(l, g(-l * 0.86, -24, 1, vela15(t)) + g(l * 0.86, -24, 1, vela15(t + 2)) + meio));
const planos = [
  L24(60, 36, "Ainda estavam falando disso,", CEN("Ainda estavam falando disso,"), { tr: "funde", som: [[0.2, "vento"]] }),
  L24(60, 36, "quando o próprio Jesus apareceu no meio deles e lhes disse:", CEN("quando o próprio Jesus apareceu no meio deles e lhes disse:"), { tr: "luz", som: [[0.5, "coro"]] }),
  L24(60, 36, "“A paz esteja convosco.", CEN("“A paz esteja convosco."), { musica: "gloria" }),
  L24(60, 36, "Sou eu, não tenhais medo.”", CEN("Sou eu, não tenhais medo.”"), { pausa: 0.6 }),
  L24(61, 37, "Eles ficaram assustados e cheios de medo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), tr = S(t * 16) * 2.5;
    return cenaculoNoite([640, 720, 1.3], t, { escuro: 0.35 }) + clarao(540, 700, 900, 0.5) + cam(c, D("mateus", -190, 1290, 2.2, t, { pose: "cobre", cara: "surpresa", olhar: 0.7, cima: 0.4 }) + D("simao", 1290, 1290, 2.2, t, { dir: -1, pose: "abraca", cara: "surpresa", olhar: 0.7, cima: 0.4 }) + D("andre", 190 + tr, 1330, 2.35, t, { pose: "abraca", cara: "surpresa", olhar: 0.6, cima: 0.5 }) + D("natanael", 890 - tr, 1330, 2.35, t, { dir: -1, pose: "tapa", cara: "surpresa", olhar: 0.6, cima: 0.5 }) + D("tiago", 540, 1370 + tr, 2.5, t, { pose: "cobre", cara: "surpresa", olhar: 0, cima: 0.8 }));
  }, { tr: "funde" }),
  L24(61, 37, "pensando que estavam vendo um espírito.", (t, d) => {
    const c = zum(t, d, 1.06, 1), o = 0.5 + 0.2 * S(t * 3);
    return cenaculoNoite(c, t, { escuro: 0.4 }) + cam(c, clarao(540, 820, 720, 0.9) + op(o, jesus(540, 1130, 2.3, t, { pose: "acolhe", cara: "sereno", luz: 0.9 })) + vulto(D("pedro", 190, 1390, 2, t, { pose: "tapa" }) + D("joao", 890, 1390, 2, t, { dir: -1, pose: "tapa" }) + D("tome", -190, 1370, 2.1, t, { pose: "maos" }) + D("tadeu", 1280, 1370, 2.1, t, { dir: -1, pose: "maos" }), "#3a2a3e"));
  }, { tr: "funde", pausa: 0.5 }),
  L24(62, 38, "Jesus lhes disse: “Por que estais perturbados?", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return cenaculoNoite([600, 740, 1.2], t) + cam(c, jesus(720, 1290, 2.65, t, { dir: -1, pose: [[0, "maos"], [0.8, "leva"]], cara: "feliz", fala: [[0, 0], [0.9, 1]], olhar: 0.6, luz: 0.7 }) + D("pedro", 190, 1340, 2.3, t, { pose: "peito", cara: "triste", olhar: 0.7, cima: 0.3 }) + D("andre", -210, 1300, 2.1, t, { pose: "abraca", cara: "surpresa", olhar: 0.8 }));
  }, { tr: "funde" }),
  L24(62, 38, "E por que esses pensamentos no vosso coração?", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return cenaculoNoite([400, 720, 1.3], t, { escuro: 0.25 }) + cam(c, D("filipe", 280, 1340, 2.5, t, { pose: "queixo", cara: "triste", olhar: 0.2, cima: -0.3 }) + D("menor", 800, 1340, 2.5, t, { dir: -1, pose: "noPeito", cara: "triste", olhar: 0.2, cima: -0.3 }) + [280, 800].map((x, k) => vezes(4, (i) => { const v = (t * 0.45 + i / 4 + k * 0.13) % 1; return g(x + S(v * 7 + i) * 34, 630 - v * 330, 0.6 + v * 0.7, `<path d="M-46 14 Q-74 6 -58 -20 Q-46 -46 -16 -36 Q8 -62 36 -38 Q74 -34 62 0 Q56 22 26 18 Q-8 34 -46 14Z" fill="#6f6a92" opacity="${(0.85 * S(v * PI)).toFixed(2)}"/>`); })).join(""));
  }, { pausa: 0.4 }),
  L24(63, 39, "Olhai as minhas mãos", CEN20("Depois de dizer isso, mostrou-lhes as mãos"), { tr: "luz", som: [[0.2, "coro"]] }),
  L24(63, 39, "e os meus pés:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 840);
    return ret("#a56f42") + cam(c, `<rect x="-900" y="-300" width="2900" height="1000" fill="#d9bd8f"/><rect x="-900" y="700" width="2900" height="1700" fill="#a56f42"/>${vezes(12, (i) => `<path d="M${-700 + i * 230} 700 L${-1100 + i * 290} 2400" stroke="#7d4f2a" stroke-width="8" opacity=".5"/>`)}` + clarao(540, 800, 760, 0.85) + raios(540, 850, 900, t, 26, 0.3) + `<path d="M350 -300 H730 L804 560 H276Z" fill="#fff"/>` + pes(540, 830, 1.75, t).replaceAll("#b5525a", "#f0b24a") + `<path d="M470 -300 L440 690 M610 -300 L640 690" stroke="#e6dcc8" stroke-width="12" fill="none"/>` + [410, 670].map((x) => clarao(x, 858, 110 * (1 + 0.1 * S(t * 3)), 1)).join(""));
  }),
  L24(63, 39, "sou eu mesmo.", CEN("sou eu mesmo.”"), { tr: "funde" }),
  L24(63, 39, "Tocai em mim e vede:", (t, d) => {
    const u = ease(t / 0.9), c = zum(t, d, 1.02, 1.08);
    return cenaculoNoite([440, 720, 1.35], t) + clarao(540, 760, 900, 0.7) + cam(c, jesus(320, 1360, 2.75, t, { pose: "leva", cara: "feliz", olhar: 0.7, luz: 0.7 }) + D("joao", lerp(900, 790, u), 1380, 2.45, t, { dir: -1, pose: "toca24", cara: [[0, "surpresa"], [0.9, "feliz"]], olhar: 0.7 }) + clarao(512, 1000, 84, 0.95));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L24(63, 39, "um espírito não tem carne nem ossos,", (t, d) => {
    const c = chaves(t, [[0, 520, 860, 1.25], [d, 540, 800, 1.02]]), x = 470;
    return cenaculoNoite(c, t, { escuro: 0.25 }) + cam(c, `<path d="M${x - 60} 1236 L${x + 330} 1176 Q${x + 470} 1130 ${x + 560} 1140 Q${x + 610} 1172 ${x + 540} 1206 Q${x + 430} 1222 ${x + 340} 1216 L${x + 70} 1262Z" fill="#3a2214" opacity=".42"/>` + jesus(x, 1240, 2.45, t, { pose: "mostraMaos", cara: "feliz", fala: 1, olhar: S(t * 1.6) * 0.5, luz: 0.55 }) + chagas(x, 1240, 2.45, t) + pesLuz(x, 1240, 2.45, t) + D("tome", 900, 1290, 2.05, t, { dir: -1, pose: "tapa", cara: "surpresa", olhar: 0.6, cima: -0.7 }) + D("pedro", -170, 1290, 2.1, t, { pose: "peito", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "funde" }),
  L24(63, 39, "como vedes que eu tenho.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return cenaculoNoite([540, 760, 1.15], t) + cam(c, jesus(540, 1265, 2.55, t, { pose: "ombros", cara: "riso", olhar: S(t * 2) * 0.6, luz: 0.8 }) + D("pedro", 200, 1310, 2.25, t, { pose: "noPeito", cara: "feliz", lagrima: 1, olhar: 0.7, cima: 0.2 }) + D("andre", 885, 1310, 2.25, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.2 }) + D("tiago", -190, 1270, 2.05, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + D("mateus", 1290, 1270, 2.05, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }));
  }, { pausa: 0.4 }),
  L24(64, 40, "Depois de dizer isso, mostrou-lhes as mãos e os pés.", (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1.12], [d, 540, 800, 1.0]]);
    return cenaculoNoite(c, t) + cam(c, jesus(540, 1205, 2.35, t, { pose: "mostraMaos", cara: "feliz", olhar: S(t * 1.8) * 0.5, luz: 1 }) + chagas(540, 1205, 2.35, t) + pesLuz(540, 1205, 2.35, t) + D("joao", 160, 1330, 2.1, t, { ajoelha: 1, pose: "ora", cara: "surpresa", olhar: 0.7, cima: 0.7 }) + D("simao", 920, 1330, 2.1, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "surpresa", olhar: 0.7, cima: 0.7 }) + D("natanael", -190, 1270, 2, t, { pose: "cobre", cara: "surpresa", olhar: 0.7 }) + D("tadeu", 1290, 1270, 2, t, { dir: -1, pose: "cobre", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "luz", pausa: 0.6, som: [[0.3, "coro"]] }),
  L24(65, 41, "Eles ainda não acreditavam,", (t, d) => {
    const c = zum(t, d, 1.02, 1.07);
    return cenaculoNoite([700, 720, 1.3], t) + clarao(540, 780, 900, 0.7) + cam(c, D("menor", 280, 1340, 2.5, t, { pose: "ouvidos", cara: "surpresa", olhar: 0.6 }) + D("tadeu", 800, 1340, 2.5, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.6 }) + D("mateus", -220, 1300, 2.2, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }) + D("filipe", 1300, 1300, 2.2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "funde" }),
  L24(65, 41, "de tanta alegria e admiração.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), h = (i) => salto((t * 1.4 + i * 0.3) % 1, 0, 46, 0.9);
    return cenaculoNoite(c, t) + cam(c, jesus(540, 1200, 2.3, t, { pose: "acolhe", cara: "riso", olhar: S(t * 2) * 0.6, luz: 0.9 }) + roda24(t, (n, i) => ({ pose: ["alegria", "ergue", "alegria", "ergue"][i], cara: "riso" }), [["tiago", -170, 1240 + h(0), 1.95], ["andre", 1250, 1240 + h(1), 1.95], ["pedro", 170, 1300 + h(2), 2.1], ["joao", 910, 1300 + h(3), 2.1]]));
  }, { som: [[0.3, "risada"]] }),
  L24(65, 41, "Então Jesus perguntou: “Tendes aqui", (t, d) => {
    const c = zum(t, d, 1.02, 1.07);
    return cenaculoNoite([460, 720, 1.35], t) + clarao(540, 760, 900, 0.7) + cam(c, jesus(420, 1370, 2.85, t, { pose: [[0, "maos"], [0.5, "acolhe1b"]], cara: "riso", fala: [[0, 0], [0.4, 1]], olhar: 0.6, luz: 0.7 }) + D("pedro", 900, 1360, 2.3, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }));
  }, { tr: "funde" }),
  L24(65, 41, "alguma coisa para comer?”", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 540, 900);
    return cenaculoNoite([540, 760, 1.2], t) + cam(c, clarao(540, 900, 640, 0.7) + D("tome", 190, 1230, 2.1, t, { pose: "queixo", cara: "surpresa", olhar: 0.4, cima: -0.7 }) + D("natanael", 890, 1230, 2.1, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.4, cima: -0.7 }) + mesa24(t, 540, 1190, 640, g(-150, -50, 1.1, pao(1)) + g(150, -20, 1.2, copo)));
  }, { pausa: 0.5 }),
  L24(66, 42, "Eles lhe ofereceram um pedaço de peixe assado", (t, d) => {
    const u = ease(t / 1), c = zum(t, d, 1.02, 1.08, 540, 840);
    return cenaculoNoite([640, 740, 1.25], t) + clarao(540, 860, 760, 0.8) + cam(c, D("andre", 150, 1300, 2.4, t, { pose: "estende", cara: "riso", olhar: 0.6, cima: -0.4 }) + jesus(850, 1300, 2.6, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6, cima: -0.4, luz: 0.7 }) + g(lerp(330, 480, u), 1050, 1, peixeAssado(1.25)) + fumacinha(t, lerp(330, 480, u), 960, 1.1));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  L24(66, 42, "e um favo de mel.", (t, d) => {
    const c = zum(t, d, 1.04, 1.14, 540, 900);
    return casaDentro([540, 760, 1.4], t, { noite: 1 }) + clarao(540, 900, 760, 0.9) + cam(c, mesa24(t, 540, 1080, 660, g(-250, -84, 1.05, peixeAssado(1)) + g(190, -96, 1.35, favo(1)))) + poeira(t, 14, "#ffe9ae");
  }, { pausa: 0.4 }),
  L24(67, 43, "Jesus comeu diante deles,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return cenaculoNoite(c, t) + cam(c, jesus(540, 1190, 2.45, t, { pose: "come24", cara: "feliz", fala: S(t * 9) > 0.2 ? 1 : 0, olhar: S(t * 1.6) * 0.5, luz: 0.8 }) + [["pedro", 150, 1], ["joao", 930, -1], ["filipe", -170, 1], ["tiago", 1250, -1]].map(([n, x, l], i) => D(n, x, 1210, 2, t, { dir: l, pose: i % 2 ? "maos" : "peito", cara: i % 2 ? "riso" : "surpresa", olhar: 0.7 })).join("") + mesa24(t, 540, 1190, 900, g(-190, -60, 1, peixeAssado(0.85)) + g(210, -64, 1, favo(0.95))));
  }, { tr: "luz" }),
  L24(67, 43, "tomou o que sobrou e lhes deu.", (t, d) => {
    const u = ease(t / 1.2), c = vai(t, d, 480, 590, 1.05);
    return cenaculoNoite(c, t) + cam(c, jesus(330, 1200, 2.4, t, { pose: "estende", cara: "riso", olhar: 0.7, luz: 0.7 }) + D("simao", 800, 1215, 2.15, t, { dir: -1, pose: "estende", cara: "riso", olhar: 0.7, cima: -0.2 }) + D("tadeu", 1240, 1200, 2, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + mesa24(t, 540, 1190, 900, g(-120, -64, 1, favo(0.95))) + g(lerp(500, 600, u), 985, 1, peixeAssado(0.72)));
  }, { pausa: 0.6 }),
  L24(68, 44, "Depois lhes disse:", (t, d) => {
    const c = zum(t, d, 1.02, 1.07);
    return cenaculoNoite([540, 740, 1.2], t) + cam(c, jesus(540, 1250, 2.55, t, { pose: [[0, "maos"], [1, "mostraMaos"]], cara: "feliz", fala: [[0, 0], [1, 1]], olhar: S(t * 1.8) * 0.5, luz: 0.8 }) + op((t - 1.1) / 0.4, chagas(540, 1250, 2.55, t)) + D("mateus", 140, 1300, 2.1, t, { pose: "peito", cara: "feliz", olhar: 0.7 }) + D("andre", 940, 1300, 2.1, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }));
  }, { tr: "funde", musica: "sereno" }),
  L24(68, 44, "“Era isto que eu queria dizer,", (t, d) => {
    const c = vai(t, d, 480, 600, 1.03);
    return lembra24(colinas(c, t, "dia") + cam(c, trilha + mestre(540, 1245, 2.35, t, { anda: "anda", pose: "prega", fala: 1, olhar: S(t * 2) * 0.7 }) + D("pedro", 200, 1265, 2.1, t, { anda: "anda", cara: "feliz", olhar: 0.7 }) + D("tiago", 880, 1265, 2.1, t, { anda: "anda", cara: "sereno", olhar: -0.7 }) + D("joao", 1220, 1250, 2, t, { anda: "anda", cara: "feliz", olhar: -0.7 }) + D("andre", -150, 1250, 2, t, { anda: "anda", cara: "feliz", olhar: 0.7 })));
  }, { tr: "luz", som: [[0.2, "passos"], [1.1, "passos"]] }),
  L24(68, 44, "quando ainda estava convosco e vos falava:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return lembra24(cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 70, 800), 0.1) + cam(c, monte(1020, 60, 1.3, "#3a3f6a"), 0.4) + cam(c, `<path d="M-1200 1160 Q540 1110 2300 1160 V2400 H-1200Z" fill="#4a5a52"/>` + clarao(540, 1130, 560, 1) + mestre(540, 1160, 2, t, { pose: "abre", cara: "feliz", fala: 1, olhar: S(t * 2) * 0.6 }) + D("mateus", 190, 1200, 1.85, t, { pose: "maos", olhar: 0.7 }) + D("filipe", 890, 1200, 1.85, t, { dir: -1, pose: "peito", olhar: 0.7 }) + D("natanael", -120, 1240, 1.9, t, { pose: "joelhos", olhar: 0.7 }) + D("simao", 1200, 1240, 1.9, t, { dir: -1, pose: "joelhos", olhar: 0.7 }) + g(540, 1290, 1.3, `<path d="M-90 14 L90 -10 M-90 -10 L90 14" stroke="#6b4426" stroke-width="24" stroke-linecap="round"/>` + g(0, -14, 1.5, chama(t)) + g(-26, -6, 1, chama(t + 1)) + g(26, -6, 1, chama(t + 2)))), 0.45);
  }, { tr: "funde" }),
  L24(68, 44, "era preciso que se cumprisse", (t, d) => {
    const u = ease(t / (d * 0.8)), c = zum(t, d, 1, 1.05);
    return noiteAntiga(c, t, { semArvore: 1 }) + cam(c, papiro24(300, 640, 0.85, t + 3) + fioDeLuz(470, 640, 800, 640, u, t, 130) + op((t - d * 0.5) / 0.6, clarao(810, 690, 420, 0.9) + g(810, 800, 0.62, `<path d="M-14 10 V-330 H14 V10Z M-96 -262 H96 V-234 H-96Z" fill="#fff3cf"/>`)) + clarao(540, 1090, 460, 0.7) + jesus(540, 1290, 1.75, t, { pose: "bencao", cara: "sereno", cima: 0.7, luz: 0.7 }));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  L24(68, 44, "tudo o que está escrito sobre mim", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 760);
    return noiteAntiga(c, t, { semChao: 1 }) + clarao(540, 720, 900, 0.8) + cam(c, g(540, 760, 1.75, rolo(t, 1.15, ease((t + 0.3) / 0.8), 6))) + poeira(t, 20, "#ffe9ae");
  }, { tr: "funde" }),
  L24(68, 44, "na Lei de Moisés,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return noiteAntiga(c, t, { semArvore: 1 }) + clarao(540, 760, 700, 0.7) + cam(c, moises24(540, 1320, 2.75, t, { pose: "recebe", cara: "sereno", cima: 0.3 }) + g(540, 1000 + S(t * 2) * 3, 1.75, tabuas24(1)));
  }, { tr: "luz" }),
  L24(68, 44, "nos Profetas", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return noiteAntiga([420, 780, 1.1], t, { semArvore: 1 }) + clarao(540, 760, 700, 0.7) + cam(c, autor("zacarias", 850, 1290, 2.2, t, { dir: -1, pose: "peito", cima: 0.6 }) + autor("isaias", 360, 1320, 2.6, t, { pose: "recebe", olhar: 0.3 }) + g(360, 1050, 1, rolo(t + 3, 0.85, 1, 5)));
  }, { tr: "funde" }),
  L24(68, 44, "e nos Salmos.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return noiteAntiga([660, 780, 1.1], t, { semArvore: 1 }) + clarao(540, 760, 760, 0.8) + cam(c, autor("davi", 440, 1320, 2.6, t, { pose: "leva", cara: "feliz", fala: S(t * 5) > 0 ? 1 : 0, olhar: 0.4, cima: 0.5 }) + g(760, 1120, 2.1, harpa(1)) + vezes(3, (i) => { const v = (t * 0.5 + i / 3) % 1; return `<circle cx="${n1(790 + S(v * 6 + i) * 50)}" cy="${n1(900 - v * 360)}" r="${n1(15 - v * 5)}" fill="#ffe9a8" opacity="${S(v * PI).toFixed(2)}"/>`; }));
  }, { tr: "funde", pausa: 0.5 }),
  L24(69, 45, "Então Jesus lhes abriu o entendimento,", (t, d) => {
    const u = ease((t - 0.4) / 0.9), c = zum(t, d, 1.02, 1.07);
    return cenaculoNoite(c, t, { escuro: 0.4 * (1 - u) }) + cam(c, jesus(540, 1180, 2.25, t, { pose: [[0, "maos"], [0.4, "acolhe"]], cara: "feliz", olhar: 0, luz: 0.8 }) + [["pedro", 160, 1290, 2.1], ["joao", 920, 1290, 2.1], ["tiago", -170, 1240, 1.95], ["tome", 1250, 1240, 1.95]].map(([n, x, y, s], i) => op(u, clarao(x, y - 216 * s, 210 * s, 1) + raios(x, y - 216 * s, 230 * s, t + i, 16, 0.5)) + D(n, x, y, s, t, { dir: x < 540 ? 1 : -1, pose: "noPeito", cara: [[0, "surpresa"], [0.9, "riso"]], olhar: 0.5, cima: [[0, 0], [0.8, 0.8]] })).join(""));
  }, { tr: "luz", musica: "gloria", som: [[0.4, "coro"]] }),
  L24(69, 45, "para que compreendessem as Escrituras.", (t, d) => {
    const c = zum(t, d, 1.03, 1.1, 540, 860);
    return cenaculoNoite([540, 740, 1.2], t) + clarao(540, 980, 760, 0.9) + cam(c, D("filipe", 140, 1240, 2.05, t, { pose: "prega", cara: "riso", fala: t % 1 < 0.5 ? 1 : 0, olhar: 0.5, cima: -0.7 }) + D("mateus", 410, 1215, 2.05, t, { pose: "maos", cara: "feliz", olhar: 0.3, cima: -0.7 }) + D("menor", 680, 1215, 2.05, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.3, cima: -0.7 }) + D("natanael", 940, 1240, 2.05, t, { dir: -1, pose: "leva", cara: "riso", fala: t % 1 < 0.5 ? 0 : 1, olhar: 0.5, cima: -0.7 }) + D("andre", -170, 1225, 2, t, { pose: "maos", cara: "feliz", olhar: 0.7, cima: -0.5 }) + D("simao", 1250, 1225, 2, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7, cima: -0.5 }) + mesa24(t, 540, 1220, 800, "") + g(540, 1110, 1.05, rolo(t + 3, 1.25, 1, 5)));
  }, { tr: "funde", pausa: 0.6 }),
];
