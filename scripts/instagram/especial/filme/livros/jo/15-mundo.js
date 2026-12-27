// inclui: 15-pecas.js
const Y = LARGO ? 850 : 820;
const planos = [
  Q15(1, 18, "Se o mundo vos odeia,", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 540, Y), u = ease((t - 0.1) / 0.6);
    return campo(c, t, "tempestade", { semFlor: 1 }) + cam(c, portasFechadas(t, 700, 1190, 1.02, 0.25 + 0.75 * u) + ap("tiago", 130, 1235, 1.95, t, { pose: "maos", cara: "triste", olhar: 0.7 }) + ap("joao", 370, 1250, 2.05, t, { pose: "peito", cara: [[0, "surpresa"], [0.7, "triste"]], olhar: 0.7 }));
  }, { tr: "funde", musica: "tenso", som: [[0.4, "porta"], [0, "vento"]] }),
  Q15(1, 18, "sabei que ele me odiou primeiro,", (t, d) => {
    const c = [540 + t * 20, LARGO ? 850 : 840, 1.06], x = (LARGO ? 400 : 310) + t * 24;
    return deserto(c, t, "noite", ["#4a5488", "#3d4678", "#323a68"]) + estrelas(t, 110, 800) + cam(c, clarao(x, 900, 520, 0.75) + g(x + 10, 1235, 2.05, jumento(t, 1)) + P("maria", x - 10, 1090, 1.55, t, { pose: "carrega", cara: "feliz", olhar: 0.4, cima: -0.7 }) + g(x + 16, 958, 0.75, `<ellipse cx="0" cy="24" rx="64" ry="44" fill="#fff8ec"/><circle cy="-12" r="38" fill="${PELE[0]}"/><circle cx="-13" cy="-10" r="4" fill="${TINTA}"/><circle cx="13" cy="-10" r="4" fill="${TINTA}"/><path d="M-10 4 Q0 12 10 4" stroke="${TINTA}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-36 -22 Q0 -66 36 -22 Q0 -36 -36 -22Z" fill="#8a5a2b"/><circle cy="-14" r="56" fill="none" stroke="${OURO}" stroke-width="6"/>`) + P("jose", x + 420, 1245, 2, t, { anda: "anda", pose: "leva", cara: "feliz", olhar: 0.6, mao: g(4, 30, 0.8, `<path d="M0 130 V-170" stroke="#6b4426" stroke-width="15" stroke-linecap="round"/>`) }));
  }, { tr: "luz", som: [[0, "passos"]] }),
  Q15(1, 18, "antes de vós.", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 540, Y);
    return campo(c, t, "tempestade", { semFlor: 1, luz: 0.6 }) + cam(c, clarao(620, 880, 560, 0.9) + G14(t, [["tiago", 130, 1235, 1.95, { pose: "peito", cima: 0.2 }], ["joao", 330, 1250, 2.05, { pose: "ora", cima: 0.3 }]]) + J(745, 1235, 2.4, t, { dir: -1, pose: "ombro15", fala: 1, cara: "feliz", olhar: 0.7 }));
  }, { tr: "luz", musica: "caminho", pausa: 0.5 }),
  Q15(2, 19, "Se fôsseis do mundo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, Y);
    return palacio(c, t) + cam(c, clarao(540, 900, 520, 0.7) + g(540, 1235, 1, vezes(3, (i) => g(-300 + i * 300, 20, 1.25, bolsa())) + vezes(16, (i) => g(-330 + (i * 97) % 660, 24 + (i % 3) * 14, 0.55, moeda(0, 0)))) + ap("andre", 330, 1235, 2.15, t, { pose: "peito", cara: "surpresa", cima: -0.5, olhar: 0.5, mao: "" }) + ap("tome", 760, 1235, 2.15, t, { dir: -1, pose: "maos", cara: "serio", cima: -0.5 }) + [330, 760].map((x, i) => g(x, 640 + S(t * 3 + i) * 10, 1.1, `<path d="M-60 30 L-72 -40 L-32 -8 L0 -58 L32 -8 L72 -40 L60 30Z" fill="${OURO}" stroke="#a8762a" stroke-width="6" stroke-linejoin="round"/><circle cy="8" r="9" fill="#d9483f"/>`)).join(""));
  }, { tr: "funde", musica: "sereno" }),
  Q15(2, 19, "o mundo amaria o que é seu;", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, Y), p = (k) => Math.abs(S(t * 5 + k)) * 22;
    return rua(c, t, "ouro") + cam(c, `<rect x="330" y="1080" width="420" height="120" rx="14" fill="#8f5a3a"/><rect x="310" y="1060" width="460" height="36" rx="10" fill="#b57a4a"/>` + P("homem2", 540, 1065, 2.05, t, { pose: "abre14", cara: "riso", roupa: { tunica: "#7a3f8a", manto: OURO, faixa: OURO, pele: 1 } }) + g(540, 1065 - 292 * 2.05 + 2, 0.95, `<path d="M-60 30 L-72 -40 L-32 -8 L0 -58 L32 -8 L72 -40 L60 30Z" fill="${OURO}" stroke="#a8762a" stroke-width="6" stroke-linejoin="round"/>`) + G14(t, [["homem", 90, 1245 - p(0), 1.95, { cara: "riso", pose: "ora", cima: 0.6 }], ["mulher", 260, 1265 - p(1), 1.85, { cara: "riso", cima: 0.6 }], ["pastor", 840, 1265 - p(2), 1.85, { cara: "riso", cima: 0.6 }], ["mulher2", 1010, 1245 - p(0.5), 1.95, { cara: "riso", pose: "ora", cima: 0.6 }]])) + petalas(t, 30, OURO);
  }, { som: [[0, "risada"]] }),
  Q15(2, 19, "mas, porque não sois do mundo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, Y), v = t * 150, l = ["homem", "mulher", "pastor", "homem2", "idoso", "mulher2"];
    return mercado(c, t) + cam(c, l.map((n, i) => { const x = 1500 - ((i * 370 + v) % 2220); return P(n, x, 1185, 1.8, t, { dir: -1, anda: "anda", pose: "maos", cara: "parado", olhar: 0.7, k: i }); }).join("") + clarao(lerp(380, 560, t / d), 930, 380, 0.85) + ap("joao", lerp(380, 560, t / d), 1255, 2.2, t, { anda: "anda", pose: "peito", cara: "feliz", olhar: 0.7, cima: 0.3 }));
  }, { tr: "desliza", som: [[0, "passos"]] }),
  Q15(2, 19, "e eu vos escolhi do mundo,", (t, d) => {
    const c = zum(t, d, 1.03, 1.14, 540, Y);
    return rua(c, t, "dia") + cam(c, clarao(420, 880, 560, 0.8) + ap("mateus", 780, 1190, 2.15, t, { dir: -1, pose: "peito", cara: [[0, "surpresa"], [0.8, "riso"]], olhar: 0.7 }) + g(800, 1150, 1, mesa(230)) + vezes(9, (i) => g(650 + i * 38, 1112 - (i % 3) * 10, 0.5, moeda(0, 0))) + J(350, 1235, 2.35, t, { pose: "estende", fala: 1, cara: "feliz", olhar: 0.7 }));
  }, { tr: "luz" }),
  Q15(2, 19, "é por isso que o mundo vos odeia.", (t, d) => {
    const c = [540 + t * 16, Y, 1.06], x = 540 + t * 26;
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 80, 700), 0.1) + vila(c, t, "noite", 0) + cam(c, `<path d="M-900 1130 H2100 V2400 H-900Z" fill="#2f3560"/>` + clarao(x + 60, 980, 520, 1) + ap("tiago", x - 140, 1235, 2.05, t, { anda: "anda", pose: "peito", cara: "feliz", olhar: 0.6 }) + ap("filipe", x + 150, 1245, 2.1, t, { anda: "anda", pose: "leva", cara: "feliz", olhar: 0.6, mao: g(6, 44, 0.8, lanterna(t)) })) + rajada(t, 6);
  }, { tr: "funde", musica: "noite", som: [[0, "vento"]], pausa: 0.6 }),
  Q15(3, 20, "Lembrai-vos da palavra que eu vos disse:", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 840 : 800);
    return cenaculo(c, t) + cam(c, clarao(360, 900, 560, 0.7) + ap("pedro", 270, 1240, 2.3, t, { pose: "queixo14", cara: "feliz", olhar: 0.6, cima: 0.8 }) + ap("joao", 60, 1210, 1.85, t, { pose: "peito", olhar: 0.7, cima: 0.7 }) + g(0, 0, 1, sonho(730, 690, 0.88, "lembra15", `<rect x="-300" y="-220" width="600" height="460" fill="#ffe3b0"/>` + clarao(0, 0, 260, 0.9) + servoDeJoelhos(-60, 190, 1.25, t, {}) + g(130, 170, 0.8, jarro()))));
  }, { tr: "funde", musica: "caminho" }),
  Q15(3, 20, "o servo não é maior do que o seu senhor.", (t, d) => {
    const c = [540 + t * 30, Y, 1.05], x = 700 + t * 40;
    return praia(c, t, "madrugada") + cam(c, vezes(9, (i) => `<ellipse cx="${n1(x - 90 - i * 74)}" cy="${1250 + (i % 2) * 22}" rx="20" ry="9" fill="#8a7460" opacity=".55"/>`) + clarao(x, 880, 520, 0.8) + ap("pedro", x - 330, 1235, 2.05, t, { anda: "anda", pose: "maos", cara: "feliz", olhar: 0.6, cima: -0.5 }) + ap("andre", x - 540, 1225, 1.85, t, { anda: "anda", pose: "peito", cara: "feliz", olhar: 0.6 }) + J(x, 1235, 2.35, t, { anda: "anda", pose: "leva", cara: "feliz", olhar: 0.5 }));
  }, { tr: "luz", som: [[0, "passos"], [0.1, "agua"]] }),
  Q15(3, 20, "Se me perseguiram,", (t, d) => {
    const c = [540 + t * 22, Y, 1.08], x = 580 + t * 30;
    return cam(c, ceu("tarde"), 0.08) + cam(c, clarao(900, 900, 800, 0.9), 0.3) + cam(c, calvario(1050, 1080, 0.45, "#6b4048").replace(/$/, ""), 0.5) + cam(c, `<path d="M-900 1150 Q300 1130 2100 1090 V2400 H-900Z" fill="#8f5a50"/>` + g(x - 20, 1120, 1.75, cruz(1, "#7a4b34", "#5a3524"), -58) + J(x + 40, 1240, 2.2, t, { anda: "anda", pose: "carrega", cara: "serio", olhar: 0.6, cima: 0.2, tomba: 5 }));
  }, { tr: "funde", musica: "noite", som: [[0, "passos"]] }),
  Q15(3, 20, "também vos perseguirão;", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, Y);
    return catacumba(c, t) + cam(c, clarao(540, 960, 620, 0.9) + G14(t, [["idoso", 540, 1205, 2.05, { pose: "ora", cara: "feliz", cima: 0.6 }], ["mulher", 290, 1230, 2, { pose: "ora", cara: "reza" }], ["homem", 800, 1230, 2, { pose: "peito", cima: 0.5 }], ["menina", 440, 1262, 1.95, { pose: "ora", cara: "feliz", cima: 0.5 }], ["mulher2", 1000, 1220, 1.85, { pose: "ora", cara: "reza" }], ["homem2", 90, 1220, 1.85, { pose: "peito" }]]) + [[190, 1262], [660, 1268], [900, 1262]].map(([x, y]) => g(x, y, 1, lamparina(t + x))).join(""));
  }, { tr: "funde" }),
  Q15(3, 20, "se guardaram a minha palavra,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, Y);
    return campo(c, t, "dia") + cam(c, clarao(540, 860, 520, 0.7) + g(540, 1200, 1.2, pedra(1)) + J(540, 1095, 1.95, t, { pose: "prega", fala: 1, cara: "feliz", olhar: [[0, -0.6], [0.8, 0.6]] }) + G14(t, [["mulher2", 90, 1235, 1.95, { pose: "peito", cima: 0.6 }], ["pastor", 280, 1255, 1.95, { pose: "ora", cima: 0.6 }], ["idosa", 820, 1255, 1.95, { pose: "peito", cima: 0.6 }], ["homem", 1000, 1235, 1.95, { pose: "maos", cima: 0.6 }]]));
  }, { tr: "luz", musica: "sereno", som: [[0, "passaros"]] }),
  Q15(3, 20, "também guardarão a vossa.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, Y);
    return cam(c, ceu("tarde"), 0.08) + cam(c, clarao(700, 940, 800, 0.9), 0.3) + cam(c, monte(1060, 30, 2, "#c9774a"), 0.6) + cam(c, `<path d="M-900 1130 Q300 1110 2100 1140 V2400 H-900Z" fill="#a85f3c"/>` + g(850, 1160, 2.5, arvore(t, 1, "#7f9a45", "#5f7a35")) + quem("frade", 300, 1235, 2.2, t, { pose: "leva", fala: 1, cara: "feliz", olhar: 0.7, mao: g(0, 14, 0.7, cruz(0.5, "#7a4b34", "#5a3524")) }) + G14(t, [["mulher2", 620, 1225, 2, { dir: -1, pose: "peito", cara: "riso" }], ["jovem", 890, 1230, 2, { dir: -1, pose: "peito" }], ["menino2", 735, 1262, 2, { dir: -1, pose: "ora", cara: "riso", cima: 0.3 }], ["menina2", 1030, 1258, 1.9, { dir: -1, cara: "riso" }]]));
  }, { tr: "luz", pausa: 0.5 }),
  Q15(4, 21, "Mas eles vos farão todos esses maus-tratos", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 850 : 830);
    return cela(c, t) + cam(c, clarao(540, 960, 520, 0.8) + ap("pedro", 370, 1235, 2.2, t, { pose: "ora", cara: "feliz", olhar: 0.3, cima: 0.8 }) + P("estevao", 720, 1240, 2.15, t, { dir: -1, pose: "peito", cara: "reza", cima: 0.6 }) + g(110, 1240, 1.1, `<path d="M-60 0 H60 L48 -50 H-48Z" fill="#8a7a5a"/><ellipse cy="-50" rx="48" ry="12" fill="#a8d0e0"/>`)) + poeira(t, 20, "#fff3c8");
  }, { tr: "funde", musica: "noite", som: [[0, "porta"]] }),
  Q15(4, 21, "por causa do meu nome,", (t, d) => {
    const c = zum(t, d, 1.1, 1, 540, Y);
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 480, 1200, 1) + raios(540, 480, 1700, t, 36, 0.5) + nuvens(t, 1040, 10, "#fff6dc") + cam(c, `<path d="M-900 1170 Q300 1140 2100 1170 V2400 H-900Z" fill="#f3d79a"/>` + [["mulher", 540, 1205, 2.05], ["homem", 300, 1225, 2.05], ["idoso", 790, 1225, 2.05], ["moca", 100, 1240, 1.9], ["jovem", 990, 1240, 1.9], ["menino", 430, 1262, 1.95], ["frade", -110, 1230, 1.85], ["irma", 1190, 1230, 1.85]].map(([n, x, y, s], i) => martir(n, x, y, s, t, { dir: x < 540 ? 1 : -1, cara: i % 2 ? "riso" : "feliz", k: i })).join(""));
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"]], pausa: 0.4 }),
  Q15(4, 21, "porque não conhecem aquele que me enviou.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, Y);
    return campo(c, t, "madrugada", { semFlor: 1 }) + clarao(700, 330, 700, 1) + raios(700, 330, 900, t, 26, 0.45) + cam(c, nuvem(640 + S(t) * 10, 420, 2.3, 0.95, "#6d6590") + nuvem(860 - S(t) * 10, 470, 1.8, 0.95, "#5c557e") + P("homem", 330, 1240, 2.15, t, { pose: "queixo14", cara: "triste", cima: -0.6, olhar: -0.4 }) + P("homem2", 720, 1240, 2.1, t, { pose: "maos", cara: "parado", cima: -0.5, olhar: 0.7 })) + vezes(5, (i) => `<ellipse cx="${n1(-200 + i * 420 + S(t * 0.8 + i) * 60)}" cy="${1190 + (i % 2) * 60}" rx="420" ry="54" fill="#cfc6e6" opacity=".38"/>`);
  }, { tr: "funde", musica: "sereno", som: [[0, "vento"]] }),
];
