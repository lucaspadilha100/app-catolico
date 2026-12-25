// inclui: segunda-pecas.js
const caraLuz = (t, x, y, r) => clarao(x, y, r, 0.95) + raios(x, y, r * 1.2, t, 26, 0.4);
const campoTarde = (c, t, o = {}) => jerusalem(c, t, o.ceu ?? "tarde", { semArvore: 1, semTrilha: 1, ...o });
const planos = [
  cena("Jo 12,9", "jo9", "Uma grande multidão de judeus soube que Jesus estava ali,", (t, d) => {
    const c = chaves(t, [[0, 420, 800, 1.12], [d, 660, 790, 1.04]]), l = [["homem", 60, 0], ["idosa", 320, 0.6], ["homem2", 600, 1.2], ["mulher", 880, 1.8], ["idoso", 1150, 2.2]];
    return rua(c, t, "ouro", 0) + cam(c, multidao(t, [-300, -90, 180, 460, 740, 1010, 1290], 1130, 1.35, ["mulher2", "homem", "menino", "idoso", "mulher", "homem2"], (i) => ({ pose: "maos", olhar: S(t * 2 + i), cara: "surpresa" })) + l.map(([n, x, q], i) => P(n, x, 1240 + (i % 2) * 14, 2.15, t, { pose: [[0, "maos"], [q, i % 2 ? "ouvido" : "poeOmbro"]], cara: [[0, "feliz"], [q, "surpresa"], [q + 0.6, "riso"]], fala: [[0, 0], [q + 0.4, 1], [q + 1.1, 0]], olhar: [[0, -0.5], [q + 0.4, 0.8]], k: i * 2 + 1 })).join(""));
  }, { tr: "luz", som: [[0.3, "passos"], [1.2, "passos"]] }),
  cena("Jo 12,9", "jo9", "e vieram, não só por causa dele,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), a = (n, x, y, s, e, k) => { const u = sai((t - k * 0.1) / 1.2); return P(n, x - e * 420 * (1 - u), y, s, t, { dir: e, anda: u < 0.95 ? "anda" : 0, pose: u < 0.95 ? undefined : k % 2 ? "peito" : "maos", cara: "riso", olhar: 0.7, k: k * 2 }); };
    return rua(c, t, "ouro", 0) + cam(c, g(560, 1120, 1.9, casa(330, 380, "#f1dcb8")) + clarao(560, 900, 620, 0.95) + J(560, 1190, 2.25, t, { pose: "abre", cara: "riso", olhar: [[0, -0.6], [1, 0.6]] }) + a("idosa", 270, 1240, 2, 1, 0) + a("homem2", 50, 1230, 2.05, 1, 1) + a("mulher2", 850, 1240, 2, -1, 2) + a("idoso", 1070, 1230, 2, -1, 3) + a("menino", 390, 1285, 1.9, 1, 4) + a("menina2", 740, 1285, 1.9, -1, 5) + a("homem", -190, 1235, 2, 1, 2) + a("mulher", 1300, 1235, 2, -1, 1));
  }, { som: [[0.2, "passos"], [0.9, "risada"]] }),
  cena("Jo 12,9", "jo9b", "mas também para ver Lázaro,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return casaDentro([540, 760, 1.15], t) + cam(c, clarao(540, 860, 640, 0.85) + P("mulher", 60, 1235, 1.95, t, { pose: "peito", cara: "surpresa", olhar: 0.7 }) + P("idoso", 1030, 1235, 1.95, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7 }) + P("homem2", -170, 1230, 1.95, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }) + P("mulher2", 1260, 1230, 1.95, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + lazaro(545, 1240, 2.5, t, { pose: [[0, "abre"], [1.2, "peito"]], cara: "riso", olhar: [[0, 0.5], [1, -0.6]] }) + P("menino2", 290, 1285, 2.1, t, { pose: [[0, "maos"], [0.5, "estende"]], cara: [[0, "surpresa"], [1, "riso"]], olhar: 0.7, cima: 0.6 }) + P("menina", 800, 1285, 2.1, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7, cima: 0.6 }));
  }, { tr: "funde", som: [[0.8, "risada"]] }),
  cena("Jo 12,9", "jo9b", "a quem ele havia ressuscitado dos mortos.", (t, d) => casaDentro([540, 740, 1.4], t) + clarao(420, 800, 760, 0.9) + lazaro(390, 1480, lerp(3, 3.15, ease(t / d)), t, { pose: "peito", cara: [[0, "feliz"], [1, "riso"]], olhar: [[0, 0.6], [1.2, 0.1]], cima: 0.3 }) + sonho(770, 480, 0.82 * pop(t, 0.2, 0.45), "tum", `<rect x="-300" y="-220" width="600" height="440" fill="#ffe3a0"/><path d="M-300 110 H300 V240 H-300Z" fill="#c9b56a"/>${sepulcro(60, 120, 0.72, 1, t, 0.8)}${J(-170, 215, 1.25, t, { pose: "estica", cara: "riso", olhar: 0.7 })}`), { som: [[0.5, "coro"]] }),
  cena("Jo 12,10", "jo10", "Os chefes dos sacerdotes, porém,", (t, d) => {
    const c = zum(t, d, 0.98, 1.08), l = [[1, 150, 0], [0, 400, 0.15], [4, 720, 0.3], [6, 960, 0.45]];
    return camara(c, t) + cam(c, l.map(([i, x, q]) => { const u = sai((t - q) / 0.9), e = x < 540 ? -1 : 1; return cchefe(i, x + e * 520 * (1 - u), 1235, 2.05, t, { dir: -e, anda: u < 0.96 ? "anda" : 0, pose: i % 3 ? "maos" : "queixo", olhar: 0.7 }); }).join("") + tampo(t, 1));
  }, { tr: "funde", som: [[0.2, "passos"], [0.9, "sombra"]] }),
  cena("Jo 12,10", "jo10", "decidiram matar também Lázaro,", (t, d) => {
    const c = zum(t, d, 1, 1.12, 560, 780), u = ease((t - 0.4) / 0.9);
    return rua([540, 760, 1.1], t, "noite", 0.2) + cam(c, `<rect x="250" y="360" width="620" height="800" fill="#575a8a"/><rect x="220" y="330" width="680" height="46" rx="8" fill="#6d70a2"/><path d="M380 900 V620 Q560 470 740 620 V900Z" fill="#ffd98a"/>` + clarao(560, 740, 420, 0.8) + `<clipPath id="jan-l"><path d="M380 900 V620 Q560 470 740 620 V900Z"/></clipPath><g clip-path="url(#jan-l)">${lazaro(560, 1110, 1.6, t, { pose: "maos", cara: "riso", olhar: S(t * 2) * 0.5 })}${marta(690, 1100, 1.4, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.6 })}</g><path d="M380 900 V620 Q560 470 740 620 V900" fill="none" stroke="#3b2a4a" stroke-width="22"/><path d="M356 904 H764" stroke="#3b2a4a" stroke-width="26" stroke-linecap="round"/>`) + multiplica("#5a5a94", 0.25 * u) + recorte([[1, lerp(-260, 130, u), 1], [0, lerp(-520, -200, u), 1], [4, lerp(1340, 960, u), -1], [6, lerp(1600, 1290, u), -1]].map(([i, x, e]) => cchefe(i, x, 1290, 2.1, t, { dir: e, tomba: 6, pose: i % 2 ? "queixo" : "maos" })).join(""), "#12132f");
  }, { som: [[0.4, "sombra"], [1.2, "vento"]] }),

  // a hora
  cena("Jo 12,27", "jo27", "“Agora a minha alma está perturbada.", (t, d) => campoTarde([540, 760, 1.3], t) + op(0.8, nuvens(t, 330, 9, "#8a5a6a")) + multiplica("#7a5a80", 0.3) + clarao(540, 780, 820, 0.7) + J(540, 1480, lerp(3.2, 3.4, ease(t / d)), t, { pose: "peito", fala: [[0, 1], [d - 0.4, 0]], cara: "triste", olhar: [[0, -0.4], [1.2, 0.2]], cima: -0.3, inclina: 3 }), { tr: "funde", som: [[0.2, "trovao"], [0.9, "vento"]] }),
  cena("Jo 12,27", "jo27", "E que direi?", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return campoTarde([540, 760, 1.1], t) + op(0.8, nuvens(t, 330, 9, "#8a5a6a")) + multiplica("#7a5a80", 0.3) + cam(c, clarao(360, 880, 520, 0.7) + ap("joao", 850, 1290, 2.15, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.7, cima: 0.3 }) + ap("andre", 1130, 1280, 2.1, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7 }) + J(400, 1300, 2.6, t, { pose: [[0, "peito"], [0.3, "acolhe"]], fala: 1, cara: "triste", olhar: 0.7 }));
  }),
  cena("Jo 12,27", "jo27", "Pai, livra-me desta hora.", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return campoTarde(c, t) + op(0.8, nuvens(t, 330, 9, "#8a5a6a")) + multiplica("#7a5a80", 0.3) + op(ease((t - 0.2) / 0.8), doCeu(540, 1100, t, 0.8)) + cam(c, clarao(540, 900, 520, 0.7) + ap("joao", 150, 1265, 1.9, t, { pose: "peito", cara: "triste", olhar: 0.7 }) + ap("pedro", 930, 1265, 1.9, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.7 }) + J(540, 1250, 2.35, t, { pose: "ora", fala: 1, cara: "triste", olhar: 0, cima: [[0, 0.3], [0.5, 0.9]] }));
  }),
  cena("Jo 12,27", "jo27", "Mas foi para padecer nesta hora que eu vim.", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1, 1.08, u)];
    return cam(c, ceu("tarde"), 0.08) + cam(c, clarao(700, 640, 700 * u + 200, 0.95) + raios(700, 640, 1000 * u, t, 26, 0.35), 0.4) + cam(c, monte(1000, 40, 1, "#8a4f4a"), 0.35) + cam(c, `<path d="M-1200 1130 Q300 1100 700 880 Q1050 1090 2300 1130 V2400 H-1200Z" fill="#5f3a44"/>` + op(ease((t - 0.4) / 0.9), g(700, 896, 1.1, cruz(1, "#3a2230", "#2a1826"))) + clarao(270, 920, 420, 0.7) + J(270, 1270, 2.4, t, { pose: [[0, "maos"], [0.8, "peito"]], fala: [[0, 1], [d - 0.5, 0]], cara: [[0, "triste"], [1.2, "serio"]], olhar: 0.7, cima: 0.3 }));
  }, { tr: "funde", som: [[0.5, "vento"]] }),
  cena("Jo 12,28", "jo28a", "Pai, glorifica o teu nome.”", (t, d) => {
    const c = zum(t, d, 1, 1.1, 540, 740);
    return campoTarde(c, t) + doCeu(540, 1200, t, 1, 1.2) + cam(c, clarao(540, 820, 760, 0.95) + J(540, 1270, 2.6, t, { pose: [[0, "ora"], [0.4, "bencao"]], fala: 1, cara: "feliz", olhar: 0, cima: 0.9 }));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  cena("Jo 12,28", "jo28b", "Então veio uma voz do céu:", (t, d) => {
    const c = [540, lerp(860, 760, ease(t / d)), 1.02], u = ease((t - 0.2) / 0.8);
    return cam(c, ceu("tarde"), 0.08) + clarao(540, 380, 1000 * u, 1) + raios(540, 360, 1500 * u, t, 34, 0.55) + op(1, vezes(8, (i) => { const l = i % 2 ? 1 : -1; return nuvem(540 + l * (170 + (i >> 1) * 170 + 130 * u) - 90, 400 + ((i * 53) % 130), 1.6, 1, i % 3 ? "#fff1d8" : "#ffdca8"); })) + cam(c, monte(1040, 40, 1, "#a8644a") + `<path d="M-1200 1130 H2300 V2400 H-1200Z" fill="#8a5440"/>` + multidao(t, [-330, -130, 80, 290, 790, 1000, 1210, 1410], 1210, 1.7, ["homem", "mulher2", "idoso", "menino", "mulher", "homem2", "idosa"], (i) => ({ dir: i < 4 ? 1 : -1, pose: i % 2 ? "peito" : "maos", cara: "surpresa", olhar: 0.3, cima: 1 })) + clarao(540, 1000, 330, 0.8) + J(540, 1230, 2, t, { pose: "ora", cara: "feliz", cima: 0.9 }));
  }, { tr: "luz", som: [[0.2, "trovao"], [0.7, "coro"]] }),
  cena("Jo 12,28", "jo28b", "“Não só já o glorifiquei, como ainda o glorificarei.”", (t, d) => {
    const c = [540, 740, lerp(1.1, 1, ease(t / d))], h = d * 0.5, u = ease((t - h) / 0.8);
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 640, 1300, 1) + raios(540, 620, 1700, t, 40, 0.55) + vezes(6, (i) => { const v = (t * 0.5 + i / 6) % 1; return `<circle cx="540" cy="620" r="${n1(120 + 820 * v)}" fill="none" stroke="#fff" stroke-width="${n1(14 * (1 - v) + 2)}" opacity="${(0.6 * S(v * PI)).toFixed(2)}"/>`; }) + nuvens(t, 1010, 9, "#fff6dc") + `<circle cx="540" cy="620" r="${n1(150 + S(t * 3) * 8 + 70 * u)}" fill="#fffdf0"/>` + g(540, 740, 0.62 * u, `<rect x="-17" y="-330" width="34" height="334" rx="6" fill="${OURO}"/><rect x="-104" y="-262" width="208" height="33" rx="6" fill="${OURO}"/>`) + bando(200 + t * 90, 900, t, 5, "#fff");
  }, { som: [[0.1, "coro"], [1.8, "trovao"]] }),
  cena("Jo 12,32", "jo32", "“E eu, quando for levantado da terra,", (t, d) => {
    const u = ease(t / d), c = [540, lerp(880, 740, u), 1.05];
    return cam(c, ceu("tarde"), 0.08) + cam(c, clarao(540, 560, 900, 1) + raios(540, 520, 1200, t, 30, 0.5), 0.6) + cam(c, monte(1040, 30, 1, "#a8644a"), 0.4) + cam(c, `<path d="M-1200 1200 Q240 1160 540 960 Q840 1160 2300 1200 V2400 H-1200Z" fill="#6f4240"/>` + g(540, lerp(1090, 978, sai(t / 1.4)), 1.75, cruz(1, "#8a5a34", "#6b4426")) + clarao(540, 520, 330, 0.7) + vezes(9, (i) => g(-260 + i * 200, 1230 + (i % 2) * 46, 1, flor(t, i, "#ffd98a"))));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  cena("Jo 12,32", "jo32", "atrairei a mim todas as coisas.”", (t, d) => {
    const c = [540, 780, lerp(1.1, 1, ease(t / d))], u = sai(t / (d * 0.8)), l = [["menino", 330, 1290], ["menina2", 760, 1290], ["mulher", 170, 1240], ["homem2", 920, 1240], ["idosa", -20, 1215], ["idoso", 1100, 1215], ["mulher2", -210, 1250], ["homem", 1290, 1250]];
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 700, 1200, 1) + raios(540, 700, 1600, t, 36, 0.5) + cam(c, `<path d="M-1200 1130 Q540 1060 2300 1130 V2400 H-1200Z" fill="#c9a85a"/>` + J(540, 1150, 2.35, t, { pose: "acolhe", fala: [[0, 1], [d - 0.4, 0]], cara: "riso", olhar: S(t * 2) * 0.5 }) + l.map(([n, x, y], i) => P(n, x + (x < 540 ? -1 : 1) * 360 * (1 - u), y, 1.75, t, { dir: x < 540 ? 1 : -1, anda: u < 0.96 ? "corre" : 0, pose: u < 0.96 ? undefined : i % 2 ? "alegria" : "ora", cara: "riso", olhar: 0.7, cima: 0.5, k: i * 1.7 })).join("") + g(540, 1330, 1.1, ovelha(t))) + vezes(6, (i) => { const a = t * 0.8 + i * PI / 3; return g(540 + C(a) * (560 - 170 * u), 350 + S(a) * 90, 0.9, C(a + PI / 2) > 0 ? ave(t, "#fff", i) : vira(ave(t, "#fff", i))); });
  }, { som: [[0.3, "risada"], [0.9, "coro"]] }),
  cena("Jo 12,33", "jo33", "(Dizia isto para indicar de que morte havia de morrer.)", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1.08, 1, u)];
    return cam(c, ceu("breu"), 0.06) + cam(c, ceu("tarde").replace("<rect", `<rect opacity=".55"`), 0.08) + cam(c, clarao(540, 700, 620, 0.9), 0.5) + cam(c, `<path d="M-1200 1120 Q240 1080 540 930 Q840 1080 2300 1120 V2400 H-1200Z" fill="#2e2440"/>` + g(540, 946, 1.35, cruz(1, "#1c1530", "#150f26")) + recorte([["joao", 220, 1], ["pedro", -90, 1], ["andre", 860, -1], ["tiago", 1170, -1]].map(([n, x, e], i) => ap(n, x, 1240, 1.6, t, { dir: e, pose: "peito", cara: "triste", olhar: 0.6, cima: 0.4 })).join(""), "#1a1430")) + op(0.7, nuvens(t, 300, 8, "#5a4a70")) + poeira(t, 18);
  }, { tr: "funde", som: [[0.4, "vento"]] }),
];
