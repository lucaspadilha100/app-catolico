// inclui: 7-pecas.js
const comRamos = (t, l, o = {}) => l.map(([n, x, y, s, e], i) => quem(n, x, y - Math.abs(S(t * 5 + i)) * 18, s, t, { dir: e, pose: "ergue7", mao: g(0, -10, 0.62, feixeDeRamos, S(t * 6 + i) * 10), cara: "riso", olhar: 0.5, cima: 0.4, k: i * 1.6, ...o })).join("");

const planos = [
  V7("a", 37, "No último dia da festa,", (t, d) => {
    const c = vai(t, d, 470, 610, 1.05), u = t / d;
    return porta(c, t, "ouro") + cam(c, clarao(lerp(430, 600, u), 800, 420, 0.7) + comRamos(t, [["mulher", 60, 1240, 2, 1], ["menino", 230, 1265, 2.1, 1], ["homem2", 900, 1245, 2, -1], ["menina2", 1070, 1265, 2.1, -1], ["idoso", -150, 1240, 2, 1], ["mulher2", -350, 1240, 2, 1], ["homem", 1260, 1240, 2, -1], ["idosa", 1440, 1240, 2, -1]]) + quem("sacer", lerp(430, 600, u), 1235, 2.35, t, { anda: "anda", pose: "maos", cara: "riso", olhar: 0.3 }) + g(lerp(430, 600, u) + 8, 1010 - Math.abs(S(t * 8.5 + 1)) * 8, 1.25, jarroOuro(1, S(t * 4) * 3)));
  }, { tr: "luz", som: [[0.2, "coro"], [0.6, "passos"]], musica: "gloria" }),
  V7("a", 37, "o mais solene,", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.12, ease(t / d))], u = ease((t - 0.3) / 0.7);
    return atrio(c, t, "ouro") + cam(c, g(-230, 1130, 1.15, candelabro(t)) + g(1310, 1130, 1.15, candelabro(t, 1, 3)) + clarao(560, 900, 560, 0.8) + g(620, 1240, 1.35, altar7()) + quem("sacer", 300, 1235, 2.35, t, { pose: "despeja7", cara: "feliz", olhar: 0.7 }) + g(530, 800, 1.2, jarroOuro(1, lerp(0, 62, u))) + (u > 0.6 ? `<path d="M602 830 Q650 850 650 925" stroke="#7fd0f3" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M602 830 Q650 850 650 925" stroke="#e6f8ff" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="20 14" stroke-dashoffset="${n1(-t * 160)}"/>` + gotas(650, 920, t, 14, 150) : "") + quem("levita", 960, 1240, 2.1, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.6 }) + quem("rute", 60, 1250, 2, t, { pose: "ora", cara: "riso", olhar: 0.6 }));
  }, { tr: "luz", som: [[0.4, "agua"], [0.6, "coro"]] }),
  V7("a", 37, "Jesus estava ali, de pé,", (t, d) => {
    const c = [540, 780, lerp(1, 1.1, ease(t / d))];
    return atrioFesta(c, t, "ouro") + cam(c, clarao(540, 820, 620, 0.9) + degrau(540, 1175, 460) + J(540, 1155, 2.5, t, { pose: "maos", cara: "feliz", olhar: [[0, -0.5], [1, 0.5]] }) + povo(t, 1230, 1290, 2, 1.15, 1.3, LADOS));
  }, { tr: "funde" }),
  V7("a", 37, "e levantava a voz, dizendo:", (t, d) => {
    const c = zum(t, d, 1.06, 1.22);
    return atrioFesta(c, t, "ouro") + cam(c, clarao(540, 800, 720, 1) + raios(540, 800, 900, t, 26, 0.35) + J(540, 1240, 2.6, t, { pose: [[0, "maos"], [0.3, "acolhe"]], cara: "feliz", fala: [[0, 0], [0.3, 2]], olhar: 0, cima: 0.3 }) + alas(t, ["dan", "rute", "eli", "mara"], 1240, 2, { cara: "surpresa" }));
  }, { som: [[0.3, "vento"]] }),
  V7("b", 37, "“Se alguém tem sede,", (t, d) => {
    const c = vai(t, d, 490, 590, 1.05);
    return ermo(c, t, "tarde") + `<circle cx="820" cy="380" r="86" fill="#fff0bd"/>` + clarao(820, 380, 520, 0.8) + cam(c, vezes(9, (i) => `<path d="M${-420 + i * 230} 1290 l40 -34 l58 14 l36 -30 M${-360 + i * 230} 1262 l-8 -30" stroke="#8a4a30" stroke-width="7" fill="none" stroke-linecap="round" opacity=".6"/>`) + quem("moco", 330, 1240, 2.35, t, { anda: "anda", pose: "boca", cara: "triste", olhar: 0.4, cima: 0.4 }) + P("mulher2", 650, 1255, 2.15, t, { dir: -1, ajoelha: 1, pose: "maos", cara: "triste", olhar: 0.3, cima: -0.7 }) + g(560, 1262, 1.15, vaso(1, "#b5673f"), 78) + P("idoso", 960, 1245, 2.1, t, { dir: -1, pose: "cajado", mao: cajado, cara: "triste", olhar: 0.3 }) + P("homem", 60, 1245, 2, t, { pose: "maos", cara: "triste", olhar: 0.4 }) + alas(t, ["idosa", "", "", "homem2"], 1245, 1.95, { cara: "triste" }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V7("b", 37, "venha a mim e beba.", (t, d) => {
    const c = [540, 780, lerp(1, 1.08, t / d)], u = ease(t / 0.9);
    return jardim7(c, t, 0.5 + 0.5 * u) + cam(c, clarao(540, 880, 660, 0.95) + rio7("M540 1190 Q420 1230 200 1240 T-520 1300", 78, t, u) + rio7("M540 1190 Q660 1230 880 1240 T1640 1300", 78, t, u) + J(540, 1215, 2.55, t, { pose: "acolhe", cara: "riso", fala: 1, olhar: [[0, -0.5], [1, 0.5]], cima: -0.2 }) + P("menina", 270, 1290, 2.3, t, { ajoelha: 1, pose: "recebe", cara: "riso", olhar: 0.6, cima: 0.4 }) + quem("moco", 850, 1285, 2.15, t, { dir: -1, ajoelha: 1, pose: "recebe", cara: "riso", olhar: 0.6, cima: 0.4 }) + P("mulher2", 60, 1270, 2, t, { ajoelha: 1, pose: "recebe", cara: "riso", olhar: 0.6, cima: 0.4 }) + P("idoso", 1080, 1270, 2, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "riso", olhar: 0.6, cima: 0.4 }) + P("homem", -190, 1265, 1.95, t, { ajoelha: 1, pose: "recebe", cara: "riso", olhar: 0.6 }) + P("idosa", 1310, 1265, 1.95, t, { dir: -1, ajoelha: 1, pose: "recebe", cara: "riso", olhar: 0.6 }));
  }, { tr: "luz", som: [[0.1, "agua"], [0.4, "coro"]] }),
  V7("b", 38, "Quem crê em mim,", (t, d) => {
    const u = ease((t - 0.2) / 0.8);
    return cam([540, 760, 1.2], ceu("ouro"), 0.08) + clarao(540, 900, 900, 0.7) + g(0, 0, 1, nuvens6(t, 1180, 9)) + quem("rute", 540, 1500, lerp(3.2, 3.4, t / d), t, { pose: [[0, "maos"], [0.4, "peito"]], cara: [[0, "feliz"], [0.6, "riso"]], olhar: 0, cima: [[0, 0], [0.7, 0.6]] }) + clarao(540, 1120, 330 * u, 1) + raios(540, 1120, 460 * u, t, 20, 0.4);
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V7("b", 38, "como diz a Escritura,", (t, d) => escritura(t, d, "esc7", `<rect x="-250" y="-200" width="500" height="400" fill="#f2c98a"/>${clarao(60, -60, 300, 0.8)}<path d="M-250 110 H250 V200 H-250Z" fill="#d9a860"/><path d="M40 130 L60 -110 L130 -150 L200 -90 L250 -110 V130Z" fill="#a8745a"/><path d="M130 -150 L200 -90 L250 -110 V130 H150Z" fill="#000" opacity=".12"/>` + rio7("M112 -30 Q100 60 60 110 T-260 170", 44, t, 0.2 + 0.8 * ease(t / 0.9)) + moises(-70, 122, 0.95, t, { pose: "aponta", mao: "", cara: "feliz", olhar: 0.7 }) + P("menino", -170, 150, 0.9, t, { ajoelha: 1, pose: "recebe", cara: "riso", olhar: 0.5 })), { tr: "funde", som: [[0.2, "agua"]] }),
  V7("b", 38, "do seu ventre correrão", (t, d) => {
    const c = [540, 780, lerp(1.1, 1, ease(t / d))], u = ease(t / 1.1);
    return jardim7(c, t, 0.35 + 0.65 * u) + cam(c, clarao(540, 940, 620, 0.95) + rio7("M540 1230 Q560 1290 480 1340 Q300 1900 420 2400", lerp(40, 190, u), t, u) + rio7("M540 1230 Q380 1240 160 1220 T-560 1270", 60, t, u * 1.2) + rio7("M540 1230 Q700 1240 920 1220 T1640 1270", 60, t, u * 1.2) + quem("rute", 540, 1235, 2.55, t, { pose: "acolhe", cara: "riso", olhar: 0, cima: 0.6 }) + rio7("M540 990 Q536 1090 542 1235", lerp(20, 74, u), t, u * 1.6) + clarao(540, 985, 220, 1) + raios(540, 985, 300, t, 18, 0.5) + gotas(540, 1000, t, 18, 260));
  }, { tr: "luz", som: [[0.1, "agua"], [0.4, "coro"]] }),
  V7("b", 38, "rios de água viva.”", (t, d) => {
    const c = [540, lerp(720, 800, ease(t / d)), 1.02], u = ease(t / 1.2);
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 480, 900, 1) + raios(540, 480, 1200, t, 28, 0.35) + cam(c, monte(880, 60, 1.1, "#a9c06a"), 0.4) + cam(c, `<path d="M-1200 960 Q540 880 2300 960 V2400 H-1200Z" fill="#8fbf5e"/>` + clarao(540, 900, 380, 0.9) + g(0, 0, 1, `<path d="M524 912 C470 960 610 1000 590 1050 C560 1110 330 1160 200 1290 C90 1420 40 1700 0 2000 H1080 C1040 1700 980 1400 880 1290 C770 1180 690 1110 690 1050 C690 1000 520 960 556 912Z" fill="#5fbbe8"/><path d="M532 916 C500 960 630 1000 622 1050 C600 1120 470 1170 400 1290 C330 1420 300 1700 280 2000 H800 C780 1700 740 1400 690 1290 C640 1180 662 1110 662 1050 C660 1000 530 960 548 916Z" fill="#a9e2f9"/>` + vezes(22, (i) => { const v = (t * 0.4 + i / 22) % 1; return `<path d="M${n1(540 + S(i * 2.3) * 300 * v * v + S(v * 5) * 60)} ${n1(940 + v * 480)} q${n1(20 + 34 * v)} -10 ${n1(40 + 68 * v)} 0" stroke="#fff" stroke-width="${n1(3 + 7 * v)}" fill="none" stroke-linecap="round" opacity=".85"/>`; })) + [[-300, 1010, 1.1], [40, 990, 0.9], [980, 985, 0.95], [1330, 1015, 1.15]].map(([x, y, s], i) => g(x, y, s * u, arvore(t, i))).join("") + vezes(26, (i) => { const L = i % 2 ? 1 : -1, q = sem(i); return g(540 + L * (420 + q * 640), 1110 + sem(i + 4) * 200, 1.1 * cl(u * 2 - q), flor(t, i, ["#ff8fa6", "#fff1a0", "#b9a2ff", "#ffffff", "#ffb06a"][i % 5])); }) + g(60, 1215, 1.3, ovelha(t)) + g(1010, 1210, 1.25, ovelha(t, 2)) + P("menina", 860, 1100, 1.5, t, { dir: -1, pose: "alegria", cara: "riso" }) + P("menino2", 230, 1090, 1.5, t, { pose: "alegria", cara: "riso" })) + pomba7(t, lerp(400, 600, t / d), 500 + S(t * 3) * 20, 1.2);
  }, { tr: "luz", som: [[0.1, "agua"], [0.5, "passaros"]] }),
  V7("a", 39, "Ele dizia isso falando do Espírito", (t, d) => {
    const u = sai(t / 1.4), y = lerp(330, 620, u), c = [540, 780, 1.02];
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 300, 1100, 1) + raios(540, 260, 1300, t, 30, 0.5) + feixe(540, -200, 540, 1200, 90, 420, 0.5) + cam(c, `<rect x="-1200" y="1010" width="3500" height="1400" fill="#5fbbe8"/><path d="M-1200 1010 H2300 V1040 H-1200Z" fill="#d8f4ff" opacity=".7"/>` + reflexos(t, 1030, 1320, 30, 0.75) + vezes(4, (i) => { const v = (t * 0.45 + i / 4) % 1; return `<ellipse cx="540" cy="1110" rx="${n1(60 + 620 * v)}" ry="${n1(12 + 110 * v)}" fill="none" stroke="#fff" stroke-width="7" opacity="${n1((1 - v) * 8) / 10}"/>`; })) + pomba7(t, 540, y + S(t * 2) * 10, 2.6);
  }, { tr: "luz", som: [[0.2, "vento"], [0.7, "coro"]] }),
  V7("a", 39, "que haviam de receber os que cressem nele;", (t, d) => {
    const c = zum(t, d, 1, 1.07), l = [["pedro", 270], ["joao", 810], ["andre", 60], ["tiago", 1010], ["filipe", -140], ["tome", 1210], ["mateus", -340], ["bartolomeu", 1410]], a = (i) => pop(t, 0.3 + i * 0.09, 0.4);
    return casaDentro(c, t) + clarao(540, 300, 800, 0.95) + raios(540, 300, 1000, t, 28, 0.4) + rajada(t, 5) + cam(c, l.map(([n, x], i) => ap(n, x, 1240 + (i % 2) * 18, 2.05, t, { dir: x < 540 ? 1 : -1, pose: ["ora", "peito"][i % 2], cara: "riso", olhar: 0.3, cima: 0.7 }) + linguas(t, x, 1240 + (i % 2) * 18 - 330 * 2.05 + 40, 1.7 * a(i))).join("") + P("maria", 540, 1250, 2.3, t, { pose: "ora", cara: "feliz", olhar: 0, cima: 0.8 }) + linguas(t, 540, 530, 1.7 * a(2))) + pomba7(t, 540, 330, 1.5);
  }, { tr: "funde", som: [[0.2, "vento"], [0.5, "coro"]] }),
  V7("a", 39, "pois o Espírito ainda não tinha sido dado,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return campo(c, t, "madrugada", { semArvore: 1 }) + clarao(540, 300, 620, 0.8) + op(0.55, pomba7(t, 540, 330, 1.3)) + cam(c, [-1, 1].map((q) => vezes(3, (i) => nuvem(540 + q * (190 + i * 190) + S(t * 0.8 + i) * 14, 380 - i * 30, 1.5, 1, "#f3dccf"))).join(""), 0.2) + cam(c, clarao(540, 880, 460, 0.6) + J(540, 1235, 2.35, t, { pose: "peito", cara: "feliz", olhar: 0, cima: 0.7 }) + [["joao", 250, 1], ["pedro", 830, -1], ["andre", 30, 1], ["filipe", 1050, -1], ["tiago", -190, 1], ["tome", 1280, -1]].map(([n, x, e], i) => ap(n, x, 1245 + (i % 2) * 14, 2.05, t, { dir: e, pose: ["maos", "peito"][i % 2], cara: "surpresa", olhar: 0.4, cima: 0.9 })).join(""));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  V7("a", 39, "porque Jesus ainda não tinha sido glorificado.", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1, 1.08, u)];
    return ouroVivo(c, t, 540, 620, 1200) + cam(c, monte(1100, 60, 1, "#c9a24e"), 0.6) + cam(c, g(540, 1110, 2.3, cruz(1, "#b5803f", "#94652c")) + clarao(540, 820, 640, 1) + raios(540, 820, 820, t, 26, 0.4) + nuvens6(t, 1270, 9, "#ffffff") + J(540, 1235, 2.45, t, { ...alva({ tunica: "#ffffff" }), pose: "acolhe", cara: "feliz", olhar: 0, cima: [[0, 0], [1.4, 0.4]] })) + poeira(t, 26);
  }, { tr: "luz", som: [[0.2, "coro"]] }),
];
