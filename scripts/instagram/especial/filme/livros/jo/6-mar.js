// inclui: 6-pecas.js
const remos6 = (t, xs, v = 5) => xs.map((x, i) => { const hx = x + 60 + S(t * v) * 34, hy = -150 + C(t * v) * 18; return `<path d="M${n1(hx - 26)} ${n1(hy - 34)} L${n1(hx + 74 - S(t * v) * 80)} 116" stroke="#c9a062" stroke-width="13" stroke-linecap="round"/><ellipse cx="${n1(hx + 78 - S(t * v) * 84)}" cy="126" rx="15" ry="36" fill="#a8783f" transform="rotate(${n1(-16 + S(t * v) * 14)} ${n1(hx + 78 - S(t * v) * 84)} 126)"/>`; }).join("");
const bote6 = (t, x, y, s, gente, o = {}) => g(x, y + S(t * (o.vel ?? 1.6)) * 12 * (o.f ?? 1), s, barco(t, gente, { semVela: 1, ...o }) + (o.extra ?? ""), (o.giro ?? 0) + S(t * (o.vel ?? 1.6) + 1) * 2.2 * (o.f ?? 1));
const aneis6 = (x, y, t, s = 1, o = 0.8) => vezes(3, (i) => { const v = (t * 0.9 + i / 3) % 1; return `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1((50 + 190 * v) * s)}" ry="${n1((12 + 40 * v) * s)}" fill="none" stroke="#fff3c4" stroke-width="${n1(9 * (1 - v) * s + 1)}" opacity="${(o * (1 - v)).toFixed(2)}"/>`; });
const espuma6 = (t, y, n = 26) => vezes(n, (i) => `<path d="M${n1(((sem(i) * 2500 - t * (260 + sem(i + 3) * 200)) % 2500 + 2500) % 2500 - 700)} ${n1(y + sem(i + 6) * 150)} q30 -18 60 0 q26 -14 50 0" stroke="#e6f3ff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".6"/>`);
const bravo6 = (c, t, dentro, o = {}) => mar(c, t, { tempestade: 1, frente: dentro, ...o }) + multiplica("#5a68b0", o.escuro ?? 0.42);
const ondao = (t, y, cor, alt = 46, vel = 2.4) => `<path d="M-900 ${y} ${vezes(12, (i) => `q75 ${n1(-alt + S(t * vel + i) * 14)} 150 0 t150 0`)} V2400 H-900Z" fill="${cor}"/>`;
const caisDe = (t, n = "ouro") => `<path d="M-900 1150 Q200 1100 700 1130 T2000 1120 V2400 H-900Z" fill="${n === "noite" ? "#4a5a7c" : "#efd6a0"}"/>`;
const remar = (l, cara) => l.map(([n, x], i) => [n, x, { pose: "rema", cara: cara(i), olhar: 0.6 }]);

const planos = [
  V6("a", 16, "Ao entardecer,", (t, d) => {
    const u = t / d, c = [540, lerp(730, 780, u), 1.04], y = lerp(820, 940, u);
    return mar(c, t, { ceu: "tarde" }) + clarao(540, y, 760, 0.9) + `<clipPath id="sol6"><rect x="-600" y="0" width="2300" height="962"/></clipPath><g clip-path="url(#sol6)"><circle cx="540" cy="${n1(y)}" r="110" fill="#ffe0a0"/></g>` + cam(c, vezes(8, (i) => `<rect x="${n1(540 - 90 + i * 8 + S(t * 3 + i) * 14)}" y="${985 + i * 26}" width="${180 - i * 16}" height="8" rx="4" fill="#ffe6b0" opacity=".7"/>`) + bando(180 + 260 * u, 460, t, 6, "#5a3a4a"));
  }, { tr: "luz", som: [[0.2, "agua"], [0.8, "passaros"]] }),
  V6("a", 16, "os seus discípulos desceram para o mar.", (t, d) => {
    const u = t / d, c = [lerp(420, 640, u), 800, 1.04], l = [["pedro", 0], ["joao", 180], ["andre", 370], ["tiago", 560], ["filipe", 740], ["tome", 920]];
    return cam(c, ceu("tarde"), 0.08) + cam(c, nuvem(-60 + t * 14, 300, 1, 0.9, "#ffe3c2") + nuvem(760, 220, 0.8, 0.9, "#ffe3c2"), 0.2) + cam(c, `<rect x="-900" y="950" width="2900" height="500" fill="#c98a62"/>` + reflexos(t, 965, 1140), 0.7) + cam(c, `<path d="M-1200 930 Q100 950 700 1130 Q1100 1220 2300 1210 V2400 H-1200Z" fill="#8a7f4e"/><path d="M-1200 990 Q100 1010 700 1170 Q1100 1240 2300 1230 V2400 H-1200Z" fill="#dcb98a"/>` + g(-330, 1010, 1.2, oliveira(t, 1, OLIVA.tarde)) + bote6(t, 1330, 1160, 1.2, "", { f: 0.5 }) + l.slice().reverse().map(([n, a], i) => { const x = 170 + u * 430 - a * 0.92 + 400, y = x < 100 ? 1070 : lerp(1070, 1225, cl((x - 100) / 640)); return ap(n, x, y, 1.95, t, { anda: "anda", cara: i % 2 ? "feliz" : "riso", olhar: 0.6 }); }).join(""));
  }, { som: [[0.2, "passos"], [0.9, "passos"]] }),
  V6("a", 17, "Entraram num barco", (t, d) => {
    const c = zum(t, d, 1.04, 1.1), u = ease((t - 0.3) / 0.7);
    return mar(c, t, { ceu: "tarde", barco: 1.7, x: 600, semVela: 1, gente: aBordo(t, [["pedro", -150, { cara: "riso", pose: "estende", dir: -1, olhar: 0.6 }], ["tiago", 60, { cara: "feliz", pose: "rema", olhar: 0.4 }], ["joao", 190, { dir: -1, cara: "riso", pose: "acena", olhar: 0.6 }]]) }) + cam(c, `<path d="M-900 1160 Q-300 1110 160 1170 Q260 1210 240 1300 H-900Z" fill="#dcb98a"/>` + ap("andre", lerp(-40, 190, u), lerp(1190, 1130, u) - 60 * S(PI * u), 1.85, t, { anda: u < 1 ? "anda" : 0, pose: u < 1 ? undefined : "oferece", cara: "riso", olhar: 0.7 }) + ap("filipe", -190, 1215, 1.85, t, { pose: "carrega", olhar: 0.7 }) + g(-186, 1090, 0.8, sobras6(3)) + ap("tome", -390, 1210, 1.85, t, { pose: "acena", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.4, "porta"], [0.8, "agua"]] }),
  V6("a", 17, "e atravessaram para o outro lado, rumo a Cafarnaum.", (t, d) => {
    const x = lerp(280, 820, t / d), c = [lerp(470, 600, t / d), 790, 1.03];
    return mar(c, t, { ceu: "tarde", barco: 1.6, x, atras: g(1230, 1090, 1.05, cidadezinha(0, 0, 1, "tarde", 0.8, 1)) + `<path d="M760 1100 Q1200 1060 2200 1086 V1130 H760Z" fill="#c09a72"/>`, gente: aBordo(t, [["andre", -190, { pose: "rema", cara: "feliz", olhar: 0.7 }], ["joao", -65, { pose: "peito", cara: "riso", olhar: 0.7 }], ["tiago", 70, { pose: "rema", cara: "feliz", olhar: 0.7 }], ["pedro", 195, { pose: "aponta", cara: "riso", olhar: 0.8 }]]) + "" }) ;
  }, { som: [[0.2, "agua"], [1.6, "agua"]] }),
  V6("a", 17, "Já estava escuro,", (t, d) => {
    const u = ease(t / (d * 0.8)), c = zum(t, d, 1.02, 1.1);
    return mar(c, t, { ceu: "noite", barco: 1.75, semVela: 1, x: 540, gente: aBordo(t, [["filipe", -170, { pose: "abraco", cara: "surpresa", olhar: S(t * 2) * 0.8 }], ["pedro", 20, { pose: "ergue", cara: "surpresa", olhar: 0.6 }], ["andre", 185, { pose: "rema", cara: "surpresa", olhar: 0.5 }]]) }) + multiplica("#4a5488", 0.3 * u) + cam(c, clarao(632, 560, 520, 0.6) + g(632, 500 + S(t * 1.6) * 21, 1.1, lanterna(t, 1), S(t * 2) * 6));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V6("a", 17, "e Jesus ainda não tinha vindo até eles.", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return mar(c, t, { ceu: "noite", barco: 0, atras: `<path d="M-700 1100 Q-200 720 200 640 Q560 700 900 1000 Q1000 1080 1100 1100Z" fill="#34508a"/>` + clarao(205, 590, 260, 0.9) + J(205, 665, 0.62, t, { ajoelha: 1, pose: "ora", cara: "reza", olhar: 0.3, cima: 0.5 }) }) + cam(c, bote6(t, 760, 1210, 1.5, aBordo(t, [["pedro", -150, { dir: -1, pose: "cobre", cara: "triste", olhar: 0.7, cima: 0.4 }], ["joao", 20, { dir: -1, pose: "ora", cara: "triste", olhar: 0.7, cima: 0.4 }], ["tiago", 180, { dir: -1, pose: "rema", cara: "triste", olhar: 0.6 }]])));
  }, { som: [[0.4, "vento"], [1.4, "agua"]] }),
  V6("a", 18, "Enquanto isso, o mar começava a se agitar", (t, d) => {
    const u = ease(t / d), c = [540, 790, 1.04];
    return bravo6(c, t, bote6(t, 540, lerp(1170, 1130, u), 1.7, aBordo(t, [["andre", -170, { pose: "rema", cara: "surpresa", olhar: 0.5 }], ["pedro", 10, { pose: "abraco", cara: "surpresa", olhar: S(t * 4) * 0.8 }], ["tiago", 185, { dir: -1, pose: "rema", cara: "surpresa", olhar: 0.5 }]]), { f: 1 + 2.4 * u, vel: 2.4 }) + ondao(t, lerp(1300, 1210, u), "#2c5a94", 50 + 60 * u) + espuma6(t, 1190));
  }, { tr: "funde", som: [[0.2, "agua"], [1, "trovao"]], musica: "tenso" }),
  V6("a", 18, "por causa do vento forte que soprava.", (t, d) => {
    const c = [540 + S(t * 9) * 5, 780, 1.12];
    return bravo6(c, t, bote6(t, 540, 1180, 2.2, aBordo(t, [["filipe", -130, { tomba: 12, pose: "cobre", cara: "surpresa", olhar: 0.6 }], ["mateus", 130, { tomba: 14, pose: "estende", cara: "surpresa", olhar: 0.7 }]]), { f: 2.6, vel: 2.6 }) + ondao(t, 1250, "#2c5a94", 90) + espuma6(t, 1190)) + rajada(t, 16) + g(lerp(300, 1500, sai(t / 1.3)), 700 - 260 * S(cl(t / 1.3) * PI), 1.4, `<path d="M-60 0 Q-30 -26 0 0 Q30 26 60 0 L54 22 Q28 46 0 22 Q-28 -4 -56 22Z" fill="#f3ead2"/>`, t * 200);
  }, { som: [[0.1, "vento"], [1.1, "vento"]] }),
  V6("a", 19, "Depois de terem navegado", (t, d) => {
    const c = [540, 790, 1.02];
    return bravo6(c, t, bote6(t, 540, 1175, 1.95, aBordo(t, remar([["andre", -195], ["tiago", -70], ["simao", 65], ["pedro", 195]], (i) => (Math.floor(t * 3 + i) % 3 ? "serio" : "surpresa")), 1), { f: 1.8, vel: 2.2, extra: remos6(t, [-215, -90, 45, 165], 6) }) + espuma6(t, 1230)) + rajada(t, 7) + vezes(5, (i) => { const v = (t * 1.1 + i / 5) % 1; return `<circle cx="${n1(260 + i * 130)}" cy="${n1(740 + 200 * v * v)}" r="${n1(8 * (1 - v) + 2)}" fill="#bfe6ff" opacity="${n1(1 - v)}"/>`; });
  }, { som: [[0.2, "agua"], [1.1, "vento"]] }),
  V6("a", 19, "uns vinte e cinco ou trinta estádios,", (t, d) => {
    const u = t / d, c = [540, 790, lerp(1.06, 1, u)], x = lerp(120, 560, u);
    return bravo6(c, t, clarao(x, 1060, 340, 0.5) + bote6(t, x, 1110, 0.62, aBordo(t, remar([["andre", -190], ["tiago", -65], ["simao", 65], ["pedro", 190]], () => "serio"), 1), { f: 1.6, vel: 2.4, extra: remos6(t, [-215, -90, 45, 165], 7) }), { escuro: 0.3 }) + ondao(t, 1230, "#2c5a94", 70) + espuma6(t, 1180) + rajada(t, 9);
  }, { som: [[0.3, "agua"], [1.4, "trovao"]] }),
  V6("a", 19, "viram Jesus andando sobre o mar", (t, d) => {
    const u = t / d, c = [540, 790, lerp(1.14, 1, ease(u))], x = lerp(480, 600, u), y = 1195 + S(t * 2) * 6;
    return mar(c, t, { ceu: "noite", frente: clarao(x, y - 240, 760, 0.85) + raios(x, y - 260, 760, t, 22, 0.28) + aneis6(x, y, t, 1.2) + J(x, y, 2.3, t, { anda: "anda", pose: "peito", cara: "feliz", olhar: 0.3 }) + vezes(12, (i) => `<rect x="${n1(x - 130 + sem(i) * 260 + S(t * 3 + i) * 12)}" y="${1206 + i * 9}" width="${n1(50 + sem(i + 2) * 70)}" height="6" rx="3" fill="#ffe9b0" opacity=".55"/>`) });
  }, { tr: "luz", som: [[0.2, "coro"]], musica: "gloria" }),
  V6("a", 19, "e chegando perto do barco,", (t, d) => {
    const u = t / d, c = [540, 790, 1.04], x = lerp(1050, 860, u), y = 1190;
    return mar(c, t, { ceu: "noite", frente: clarao(x, 900, 620, 0.8) + bote6(t, 230, 1180, 1.75, aBordo(t, [["tiago", -170, { pose: "ergue", cara: "surpresa", olhar: 0.7 }], ["joao", 0, { pose: "cobre", cara: "surpresa", olhar: 0.8 }], ["pedro", 170, { pose: "boca", cara: "surpresa", olhar: 0.8 }]]), { f: 1.3 }) + aneis6(x, y, t, 1.1) + J(x, y, 2.1, t, { dir: -1, anda: "anda", pose: "estende", olhar: 0.7 }) });
  }, { som: [[0.3, "agua"]] }),
  V6("a", 19, "e ficaram com medo.", (t, d) => {
    const c = [540 + S(t * 26) * 4, 790, lerp(1.1, 1.2, t / d)];
    return mar(c, t, { ceu: "noite", frente: clarao(1300, 700, 900, 0.7) + bote6(t, 540, 1190, 2.35, aBordo(t, [["andre", -205, { pose: "cobre", cara: "surpresa", olhar: 0.7 }], ["tiago", -70, { pose: "abraco", cara: "surpresa", olhar: 0.8 }], ["filipe", 70, { dir: -1, pose: "abraco", cara: "surpresa", olhar: 0.6 }], ["pedro", 205, { pose: "boca", cara: "surpresa", olhar: 0.8 }]], 1.05), { f: 0.7 }) });
  }, { som: [[0.1, "estouro"], [0.7, "vento"]] }),
  V6("a", 20, "Mas ele lhes disse: “Sou eu,", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1], [d, 540, 740, 1.18]]);
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 90, 900), 0.12) + cam(c, clarao(540, 800, 1000, 1) + raios(540, 800, 1300, t * 1.4, 28, 0.6) + ondao(t, 1150, "#24508a", 26, 1.4) + aneis6(540, 1330, t, 2.2) + J(540, 1340, 3.2, t, { pose: [[0, "peito"], [0.6, "acolhe"]], cara: "riso", fala: [[0, 0], [0.3, 1]], olhar: 0 }));
  }, { tr: "funde", som: [[0.5, "coro"]] }),
  V6("b", 20, "não temais.”", (t, d) => {
    const c = zum(t, d, 1.04, 1.14);
    return mar(c, t, { ceu: "noite", frente: clarao(760, 900, 700, 0.85) + bote6(t, 180, 1185, 1.9, aBordo(t, [["joao", -20, { pose: "ora", cara: [[0, "surpresa"], [0.6, "feliz"]], olhar: 0.7 }], ["pedro", 165, { pose: [[0, "cobre"], [0.6, "peito"]], cara: [[0, "surpresa"], [0.6, "riso"]], olhar: 0.8 }]]), { f: 0.6 }) + aneis6(800, 1195, t, 1.1) + J(800, 1195, 2.3, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7 }) });
  }),
  V6("a", 21, "Quiseram, então, recebê-lo no barco,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.4) / 0.9);
    return mar(c, t, { ceu: "noite", frente: clarao(640, 860, 720, 0.8) + bote6(t, 540, 1180, 2.05, aBordo(t, [["tiago", -200, { pose: "alegria", cara: "riso", olhar: 0.7 }], ["joao", -75, { pose: "oferece", cara: "riso", olhar: 0.8 }]]) + J(lerp(330, 120, u), lerp(18, -30, u) - 50 * S(PI * u), 1.1, t, { dir: -1, pose: "estende", cara: "riso", olhar: 0.7 }), { f: 0.6 }) + (u < 0.9 ? aneis6(1150, 1215, t, 1) : "") });
  }, { som: [[0.3, "risada"], [0.9, "agua"]] }),
  V6("a", 21, "e logo o barco chegou à terra para onde iam.", (t, d) => {
    const x = lerp(80, 560, sai(t / 1.4)), c = [560, 790, 1.03];
    return mar(c, t, { ceu: "madrugada", barco: 1.7, x, atras: g(1020, 1085, 1.25, cidadezinha(0, 0, 1, "madrugada", 0.9, 1)) + `<path d="M460 1110 Q1000 1060 2200 1080 V1140 H460Z" fill="#c0a08a"/>`, gente: aBordo(t, [["pedro", -185, { pose: "alegria", cara: "riso", olhar: 0.6 }], ["joao", -60, { pose: "peito", cara: "riso", olhar: 0.7 }], ["jesus", 70, { pose: "aponta", olhar: 0.6 }], ["andre", 200, { pose: "maos", cara: "riso", olhar: 0.6 }]]) }) + cam(c, `<path d="M820 1190 Q1100 1130 2000 1150 V1320 H760Z" fill="#d9bfa0"/>` + (t > 1.2 ? poeirao(850, 1190, t, 1.2) : ""));
  }, { tr: "desliza", som: [[0.2, "agua"], [1.3, "batida"]] }),
  V6("a", 22, "No dia seguinte,", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1.1, 1.02, u)];
    return relva(c, t, "madrugada") + clarao(260, lerp(960, 800, u), 760, 0.95) + `<circle cx="260" cy="${n1(lerp(960, 800, u))}" r="84" fill="#fff0bd"/>` + cam(c, g(560, 1235 - 14 * cl(S(t * 3)), 3, galo(t, 0, t > 0.4 ? 1 : 0)) + g(860, 1250, 1.4, vaso(1)) + g(300, 1260, 1.2, sobras6(4)));
  }, { tr: "luz", som: [[0.4, "passaros"]], musica: "caminho" }),
  V6("a", 22, "o povo que tinha ficado do outro lado do mar", (t, d) => {
    const c = vai(t, d, 480, 600, 1.05);
    return relva(c, t, "madrugada") + cam(c, povo(t, 1060, 1120, 3, 0.8, 1, { ...LADOS, olhar: 0 }) + alas(t, ["idoso", "homem", "mulher2", "idosa"], 1230, 1.95) + elenco(t, [["dan", 110, 1240, 2.2, { pose: "alegria", cara: "feliz", boca: 1 }], ["rute", 330, 1235, 2.15, { pose: "maos", cara: "surpresa", olhar: S(t * 2) * 0.7 }], ["menina", 530, 1270, 2.4, { pose: "coca", cara: [[0, "dorme"], [0.8, "surpresa"]] }], ["noe", 740, 1240, 2.2, { pose: "procura", cara: "serio", olhar: S(t * 2.4) * 0.8 }], ["eli", 960, 1235, 2.15, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.6 }]]));
  }),
  V6("a", 22, "percebeu que ali não houvera outro barco, a não ser aquele,", (t, d) => {
    const c = chaves(t, [[0, 420, 800, 1.08], [d, 660, 800, 1.08]]);
    return praia(c, t) + cam(c, elenco(t, [["moco", -230, 1215, 1.95, { pose: "queixo", cara: "surpresa", olhar: 0.7 }], ["noe", -20, 1225, 2.1, { pose: "conta", cara: "serio", olhar: 0.4 }], ["dan", 200, 1235, 2.15, { pose: "aponta", cara: "surpresa", fala: 1, olhar: 0.7 }]]) + `<path d="M620 1230 Q830 1300 1060 1230 Q830 1262 620 1230Z" fill="#c9a96c"/>` + vezes(5, (i) => `<path d="M${680 + i * 78} ${1180 - i * 14} L${700 + i * 78} ${1210 - i * 14}" stroke="#c9a96c" stroke-width="9" stroke-linecap="round"/>`) + op(0.5 + 0.35 * S(t * 3), g(840, 1200, 1.1, `<path d="M-310 -70 Q-270 60 -190 70 H190 Q270 60 320 -84 Q240 -34 0 -30 Q-240 -34 -310 -70Z M-8 -30 V-420" fill="none" stroke="#fff" stroke-width="9" stroke-dasharray="26 20" stroke-linecap="round"/>`)) + g(1330, 1230, 1.2, gaivota(t, 1)));
  }, { som: [[0.3, "agua"]] }),
  V6("a", 22, "e que Jesus não tinha entrado no barco com os seus discípulos,", (t, d) => {
    const c = [540, 780, 1.04], a = pop(t, 0.2, 0.4);
    return praia(c, t) + cam(c, elenco(t, [["noe", 190, 1235, 2.3, { pose: [[0, "conta"], [1.4, "coca"]], cara: "surpresa", fala: 1, olhar: 0.3, cima: 0.6 }], ["mara", 900, 1235, 2.2, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.3, cima: 0.6 }], ["moco", -210, 1230, 2, { pose: "queixo", cara: "surpresa", olhar: 0.5, cima: 0.5 }], ["idosa", 1300, 1230, 2, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.5, cima: 0.5 }]])) + quadro(540, 408, 0.94 * a, "q22", `<rect x="-300" y="-220" width="600" height="440" fill="#f2a46c"/><path d="M-300 60 H300 V220 H-300Z" fill="#c98a62"/><path d="M-300 220 V20 Q-200 0 -110 70 L-60 220Z" fill="#8a7f4e"/>` + g(-215, 62, 1, J(0, 0, 0.72, t, { pose: "acena", olhar: 0.6 })) + g(lerp(60, 250, t / d), 100, 0.52, barco(t, ap("pedro", -90, -30, 1.05, t, { pose: "rema" }) + ap("andre", 90, -30, 1.05, t, { pose: "rema" }), { semVela: 1 })), -1);
  }, { tr: "funde" }),
  V6("a", 22, "mas que os discípulos tinham partido sozinhos.", (t, d) => {
    const x = lerp(430, 700, t / d), c = [540, 780, 1.02];
    return mar(c, t, { ceu: "tarde", barco: 1.35, x, gente: aBordo(t, [["tiago", -150, { pose: "rema", cara: "feliz", olhar: 0.6 }], ["pedro", 0, { pose: "maos", cara: "triste", olhar: -0.8 }], ["andre", 150, { pose: "rema", cara: "feliz", olhar: 0.6 }]]) }) + cam(c, g(-60, 1240, 1.3, pedra()) + bando(200 + 300 * t / d, 440, t, 4, "#6a4a5a"));
  }, { som: [[0.3, "agua"]] }),
  V6("a", 23, "Entretanto, chegaram de Tiberíades outros barcos,", (t, d) => {
    const u = ease(t / d), c = [540, 790, 1.03];
    return mar(c, t, { ceu: "dia", atras: g(120, 1078, 0.7, cidadezinha(0, 0, 1, "dia", 0, 2)) + `<path d="M-700 1086 Q100 1062 560 1090 V1110 H-700Z" fill="#dcc58c"/>` }) + cam(c, [[-300, 1130, 0.75, "moco", 0.35], [1000, 1120, 0.7, "noe", 0.3], [100, 1185, 1.05, "homem2", 0.6], [760, 1215, 1.25, "dan", 0.8]].map(([x, y, s, n, v], i) => bote6(t + i, x + 260 * v * u, y, s, quem(n, 70, -30, 1.15, t, { pose: i % 2 ? "acena" : "rema", cara: "riso", olhar: 0.5 }), { semVela: 0, f: 0.6 })).join(""));
  }, { tr: "desliza", som: [[0.2, "agua"], [1.4, "passaros"]] }),
  V6("a", 23, "perto do lugar onde tinham comido o pão,", (t, d) => {
    const c = chaves(t, [[0, 700, 800, 1.1], [d, 460, 800, 1.1]]);
    return relva(c, t) + cam(c, bote6(t, 1260, 1000, 0.8, "", { semVela: 0, f: 0.4 }) + `<ellipse cx="300" cy="1180" rx="440" ry="52" fill="#79bb5e"/>` + quem("rapaz", 700, 1255, 2.6, t, { dir: -1, pose: "aponta", cara: "riso", fala: 1, olhar: 0.7 }) + quem("moco", 960, 1225, 2.1, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + vezes(5, (i) => g(60 + i * 96, 1175 + (i % 2) * 22, 0.9, pedaco(1, i * 50))) + [0, 1, 2].map((i) => g(120 + i * 130 + S(t * 5 + i) * 8, 1130 - i * 14 - Math.abs(S(t * 6 + i)) * 16, 0.85, ave(t + i, ["#a87a52", "#8a6a4a", "#c99a6a"][i], i))).join(""));
  }, { tr: "funde", som: [[0.4, "passaros"]] }),
  V6("a", 23, "depois de o Senhor ter dado graças.", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return relva([540, 780, 1.2], t, "ouro") + clarao(540, 200, 900, 0.95) + feixe(540, -100, 540, 1260, 130, 420, 0.6) + cam(c, J(540, 1260, 2.7, t, { pose: "carrega", cara: "reza", cima: 0.9 }) + g(540, 1035, 1.15, bandeja(cinco(1)))) + poeira(t, 24);
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V6("a", 24, "Quando o povo viu que nem Jesus nem os seus discípulos estavam ali,", (t, d) => {
    const c = chaves(t, [[0, 380, 800, 1.06], [d, 700, 800, 1.06]]);
    return relva(c, t) + cam(c, povo(t, 1050, 1110, 2, 0.8, 0.95, { ...LADOS, olhar: S(t * 2) * 0.8 }) + alas(t, ["mulher2", "homem", "menino2", "idoso"], 1230, 1.95, (i) => ({ pose: i % 2 ? "procura" : "abre", cara: "surpresa" })) + elenco(t, [["noe", 90, 1240, 2.2, { pose: "procura", cara: "surpresa", olhar: S(t * 2.6) }], ["menina", 300, 1268, 2.4, { ajoelha: 0, pose: "abre", cara: "surpresa", olhar: S(t * 2 + 1) }], ["dan", 540, 1240, 2.25, { pose: "coca", cara: "serio", olhar: S(t * 3 + 2) * 0.8 }], ["rute", 770, 1235, 2.15, { pose: "abre", cara: "surpresa", olhar: S(t * 2.4 + 3) }], ["eli", 990, 1235, 2.15, { dir: -1, pose: "procura", cara: "surpresa", olhar: 0.7 }]]));
  }, { tr: "funde", som: [[0.5, "sombra"]] }),
  V6("a", 24, "entrou naqueles barcos", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return praia(c, t) + cam(c, bote6(t, 860, 1130, 1.45, elenco(t, [["eli", -130, -30, 1.05, { pose: "acena", cara: "riso" }], ["menina2", 10, -30, 1.25, { pose: "alegria", cara: "riso" }], ["moco", 150, -30, 1.1, { pose: "rema", cara: "feliz" }]]), { semVela: 0, f: 0.7 }) + [["noe", 0], ["mara", 0.5], ["rapaz", 1.0], ["dan", 1.5], ["idosa", 2]].map(([n, a], i) => { const v = t * 0.75 - a + 1.1, x = lerp(330, 600, v), y = 1230 - (v > 0.7 ? 30 : 0); return v > 1.05 ? "" : quem(n, x, y, TIPOS[n]?.crianca || n === "rapaz" ? 2.3 : 1.9, t, { anda: "corre", cara: "riso", olhar: 0.7 }); }).join(""));
  }, { som: [[0.2, "passos"], [0.9, "porta"]] }),
  V6("a", 24, "e foi até Cafarnaum à procura de Jesus.", (t, d) => {
    const u = t / d, c = [540, 790, 1.03];
    return mar(c, t, { ceu: "dia", atras: g(1080, 1085, 1.1, cidadezinha(0, 0, 1, "dia", 0, 1)) + `<path d="M560 1100 Q1100 1060 2200 1086 V1130 H560Z" fill="#dcc58c"/>` }) + cam(c, [[-420, 1150, 0.85, "dan", 1], [-60, 1130, 0.75, "mara", 0], [240, 1215, 1.45, "noe", 1]].map(([x, y, s, n, k], i) => bote6(t + i * 2, x + 330 * u, y, s, quem(n, 130, -30, 1.15, t, { pose: "procura", cara: "surpresa", olhar: 0.8 }) + quem(k ? "rapaz" : "homem", -20, -30, k ? 1.5 : 1.1, t, { pose: k ? "aponta" : "rema", cara: "riso", olhar: 0.7 }) + quem(k ? "homem2" : "idosa", -170, -30, 1.1, t, { pose: "rema", cara: "feliz", olhar: 0.6 }), { semVela: i === 2 ? 1 : 0, f: 0.7 })).join(""));
  }, { som: [[0.2, "agua"]] }),
  V6("a", 25, "Quando o encontraram do outro lado do mar,", (t, d) => {
    const u = sai(t / 1), c = zum(t, d, 1.02, 1.1);
    return vila(c, t, "ouro") + cam(c, clarao(780, 850, 440, 0.5) + ap("joao", 1000, 1200, 1.95, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6 }) + ap("pedro", 1240, 1205, 1.95, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.6 }) + J(770, 1220, 2.3, t, { dir: -1, pose: [[0, "maos"], [1, "acolhe"]], olhar: 0.7 }) + [["rapaz", 480, 2.4, 0], ["noe", 300, 2.1, 0.1], ["rute", 90, 2, 0.2], ["dan", -110, 2, 0.3], ["eli", -310, 1.95, 0.35]].map(([n, x, s, q]) => { const v = sai((t - q) / 0.9); return quem(n, lerp(x - 700, x, v), 1235, s, t, { anda: v < 0.97 ? "corre" : 0, pose: v < 0.97 ? undefined : n === "rapaz" ? "alegria" : "peito", cara: "riso", olhar: 0.7 }); }).join(""));
  }, { tr: "funde", som: [[0.1, "passos"], [0.8, "risada"]] }),
  V6("a", 25, "perguntaram-lhe: “Mestre, quando chegaste aqui?”", (t, d) => {
    const c = zum(t, d, 1.08, 1.18);
    return vila(c, t, "ouro") + cam(c, alas(t, ["homem2", "mulher2", "pedro", "andre"], 1220, 1.95, { cara: "surpresa" }) + clarao(800, 840, 420, 0.5) + J(800, 1235, 2.45, t, { dir: -1, pose: "maos", olhar: 0.7 }) + elenco(t, [["dan", 90, 1220, 2.1, { pose: "queixo", cara: "surpresa", olhar: 0.7 }], ["noe", 380, 1240, 2.4, { pose: [[0, "cobre"], [0.8, "oferece"]], cara: "surpresa", fala: [[0, 0], [0.7, 1]], olhar: 0.7 }]]) + pergunta(500, 500, 130, t, 1));
  }),
];
