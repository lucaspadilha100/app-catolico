// inclui: 11-pecas.js
const DOIS = ["filipe", "tadeu"];
const rasto = (x, y, t, n = 5) => vezes(n, (i) => { const u = (t * 1.6 + i / n) % 1; return `<circle cx="${n1(x - 30 - u * 120)}" cy="${n1(y - 14 - u * 46)}" r="${n1(12 + 22 * u)}" fill="#f8ead0" opacity="${(0.7 * (1 - u)).toFixed(2)}"/>`; });
const estaca = `<path d="M0 6 V-150" stroke="#7d5230" stroke-width="24" stroke-linecap="round"/><circle cy="-120" r="17" fill="none" stroke="#5c3b22" stroke-width="9"/>`;
// a casa com a porta onde o jumentinho está preso
const casaDoAsno = (x, y, s) => g(x, y, s, casa(300, 340, "#f1dcb8") + `<path d="M-46 6 V-130 Q0 -186 46 -130 V6Z" fill="#7a4a2a"/><path d="M-46 6 V-130 Q0 -186 46 -130 V6" fill="none" stroke="#b5793f" stroke-width="12"/><path d="M0 0 V-150" stroke="#5c3b22" stroke-width="5"/><circle cx="16" cy="-66" r="7" fill="${OURO}"/>`);
const plateia = (t, y0, y1, n, s0, s1, o = {}) => povo(t, y0, y1, n, s0, s1, { ...LADOS, bracos: 1, pula: 14, ...o });
const comRamo = (n, x, y, s, t, o = {}) => P(n, x, y, s, t, { pose: "balancaRamo", cara: "riso", olhar: 0.6, cima: 0.2, mao: g(0, 0, 0.72, palma(1, -24 + S(t * 8 + (o.k ?? 0)) * 16)), ...o });
const ruaDeFesta = (c, t, n = "ouro") => campo(c, t, n, { cidade: [820, 850, 0.72] });
const harpa = (t) => `<path d="M-40 60 Q-84 -40 -30 -110 Q16 -84 62 -96 Q50 -10 -20 66Z" fill="none" stroke="${OURO}" stroke-width="15" stroke-linejoin="round"/>${vezes(5, (i) => `<path d="M${-34 + i * 18} ${n1(50 - i * 22)} Q${n1(-32 + i * 18 + S(t * 30 + i) * 4)} ${-20 - i * 8} ${-22 + i * 18} ${-102 + i * 3}" stroke="#fff3cf" stroke-width="4" fill="none"/>`)}`;
const nuvensOuro = (t, y, n = 9) => vezes(n, (i) => nuvem(-640 + i * 290 + S(t * 0.6 + i) * 20, y + (i % 2) * 46, 1.7, 1, i % 3 ? "#fff6dc" : "#ffeab8"));

const planos = [
  V11(1, 1, "Quando se aproximavam de Jerusalém, de Betfagé", (t, d) => {
    const x = lerp(520, 760, t / d), c = chaves(t, [[0, 420, 800, 1.18], [d, 640, 770, 1]]);
    return campo(c, t, "dia", { cidade: [900, 850, 0.9] }) + cam(c, emFila(t, x - 20, 1190, 1.65, ["pedro", "joao", "andre", "mateus", "tiago"], 118) + P("jesus", x + 60, 1205, 2, t, { anda: "anda", cara: "riso", olhar: 0.7, cima: 0.2 })) + bando(250 + t * 150, 420, t, 5, "#fff");
  }, { tr: "luz", musica: "caminho", som: [[0.2, "passos"], [1, "passaros"]] }),
  V11(1, 1, "e de Betânia, perto do monte das Oliveiras,", (t, d) => {
    const c = chaves(t, [[0, 760, 800, 1.22], [d, 420, 770, 1.02]]), cb = 1230;
    return campo(c, t, "dia", { semArvore: 1 }) + cam(c, `<path d="M-1200 1090 Q-300 1030 60 900 Q420 560 780 900 Q1150 1040 2300 1080 V1200 H-1200Z" fill="#a9c083"/>` + [[430, 742, 0.6], [310, 800, 0.62], [545, 800, 0.62], [200, 890, 0.75], [420, 890, 0.8], [660, 890, 0.75], [80, 990, 0.9], [330, 1000, 0.95], [580, 1000, 0.95]].map(([x, y, s], i) => g(x, y, s * pop(t, i * 0.07, 0.4), oliveira(t, i))).join("") + [[880, 1060, 0.72], [1010, 1075, 0.85], [1160, 1060, 0.75], [1290, 1078, 0.85]].map(([x, y, s], i) => g(x, y, s, casa(190, 200 + (i % 2) * 50, CASAS11.dia[i]))).join("") + `<path d="M-1200 1150 Q300 1112 2300 1150 V1290 Q800 1258 -1200 1300Z" fill="#f0dfae"/>` + g(300, cb, 1.45, vira(cabra(t, 0, { come: 1 }))) + g(lerp(760, 560, t / d), cb + 20, 1.1, vira(cabra(t, 2, { anda: 1 })))) + borboleta1(720 - t * 60, 700 + S(t * 4) * 40, t);
  }, { tr: "desliza", som: [[0.2, "passaros"]] }),
  V11(1, 1, "Jesus enviou dois dos seus discípulos", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.12, t / d)], u = sai((t - 0.3) / 0.7);
    return campo(c, t) + cam(c, ["pedro", "joao", "andre"].map((n, i) => ap(n, [-200, -60, 70][i], 1165 + (i % 2) * 16, 1.75, t, { cara: "surpresa", olhar: 0.7 })).join("") + clarao(330, 850, 440, 0.6) + P("jesus", 330, 1205, 2.35, t, { pose: [[0, "maos"], [d * 0.45, "aponta"]], cara: "feliz", olhar: 0.7 }) + DOIS.map((n, i) => ap(n, lerp(1180 + i * 220, 690 + i * 215, u), 1215 - i * 26, 2.15, t, { dir: -1, anda: u < 0.95 ? "anda" : 0, pose: u < 0.95 ? undefined : i ? "peito" : "maos", cara: i ? "riso" : "surpresa", olhar: 0.6 })).join(""));
  }, { som: [[0.4, "passos"]] }),
  V11(2, 2, "e lhes disse:", (t, d) => campo([600, 760, 1.35], t) + clarao(540, 760, 660, 0.5) + ap("tadeu", 960, 1420, 2.6, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7, tomba: 6 }) + ap("filipe", 110, 1420, 2.6, t, { pose: "peito", cara: "surpresa", olhar: 0.7, tomba: 6 }) + P("jesus", 535, 1470, 3.05, t, { pose: [[0, "maos"], [0.4, "oferece"]], fala: [[0, 0], [0.35, 1]], cara: "riso", olhar: [[0, -0.6], [0.8, 0.6]] })),
  V11(2, 2, "“Ide à aldeia que está à vossa frente.", (t, d) => {
    const u = t / d, c = chaves(t, [[0, 540, 760, 1.12], [d, 560, 740, 1]]);
    return cam(c, ceu("dia"), 0.08) + nuvens11(c, t, "dia") + cam(c, monte(860, 50, 1.7, "#b9cf96"), 0.35) + cam(c, `<path d="M-1200 900 Q300 780 2300 900 V2400 H-1200Z" fill="#c9c987"/>` + vezes(8, (i) => g(330 + (i % 4) * 130 + (i > 3 ? 60 : 0), 850 + Math.floor(i / 4) * 50, 0.46, casa(200, 220 + (i % 3) * 60, CASAS11.dia[i % 4]))) + g(280, 890, 0.45, palmeira(t)) + g(900, 890, 0.5, palmeira(t, 2)) + `<path d="M560 900 Q700 980 520 1080 Q380 1180 420 1420 H900 Q760 1180 800 1080 Q820 960 640 900Z" fill="#f0dfae"/>` + g(110, 1110, 1.05, oliveira(t)) + g(1040, 1120, 1.1, oliveira(t, 3)) + g(-300, 1120, 1.2, oliveira(t, 2)) + g(1400, 1130, 1.2, oliveira(t, 4)) + DOIS.map((n, i) => ap(n, lerp(480, 560, u) + i * 170, lerp(1290, 1130, u) - i * 20, lerp(1.9, 1.35, u), t, { anda: "corre", cara: "riso", olhar: i ? -0.5 : 0.5, cima: 0.4 })).join("") + g(lerp(300, 450, u), lerp(1310, 1190, u), lerp(1.2, 0.9, u), cabra(t, 1, { anda: 1 })));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.9, "passos"]] }),
  V11(2, 2, "Logo que entrardes nela,", (t, d) => {
    const u = sai(t / d), c = chaves(t, [[0, 440, 790, 1.1], [d, 600, 780, 1]]);
    return vila(c, t) + cam(c, DOIS.map((n, i) => ap(n, lerp(-260, 420, u) + i * 210, 1190 + i * 26, 2.05, t, { anda: "anda", cara: i ? "surpresa" : "riso", olhar: [[0, 0.7], [0.8, -0.6], [1.4, 0.7]] })).join("") + P("idosa", 1000, 1165, 1.8, t, { dir: -1, pose: "acena", cara: "riso", olhar: 0.7 }) + [0, 1, 2].map((i) => g(lerp(520, 1000, u) + i * 90 - 60, 1270 + i * 22 + salto(t, 0.3 + i * 0.15, 90, 0.5), 1.25, galinha(t, i * 2, { anda: 1, cor: ["#f3e6cf", "#d98f5a", "#8a5a3c"][i] }))).join(""));
  }, { som: [[0.2, "passos"], [0.8, "risada"]] }),
  V11(2, 2, "encontrareis amarrado um jumentinho,", (t, d) => {
    const c = chaves(t, [[0, 540, 840, 0.98], [d, 610, 870, 1.35]]);
    return vila(c, t, "dia", { casas: [-560, -240, 1290, 1600] }) + cam(c, casaDoAsno(330, 1090, 1.5) + g(330, 1190, 1.3, estaca) + corda(330, 1035, 742, 860, 120) + g(600, 1210, 2.05, burrico(t, { orelha: 10 * S(t * 7), baixa: 5 * S(t * 2) })) + borboleta1(880 + S(t * 3) * 60, 640 + S(t * 5) * 40, t));
  }, { tr: "funde", som: [[0.4, "passaros"]] }),
  V11(2, 2, "que ninguém ainda montou.", (t, d) => {
    const u = ease((t - 0.1) / 0.6), v = ease((t - d * 0.62) / 0.4), c = [540, 820, 1.16];
    return vila(c, t, "dia", { casas: [-560, -240, 90, 1290, 1600] }) + cam(c, g(560, 1220 + salto(t, d * 0.62, 90, 0.4), 2.25, burrico(t, { susto: u > 0.9 && v < 0.5, baixa: -8 * u + 16 * v })) + P("menino", lerp(-160, 170, u) - 60 * v, 1240, 2.1, t, { anda: u < 0.95 ? "corre" : 0, pose: u < 0.95 ? undefined : [[0, "estende"], [d * 0.62, "abre"]], cara: [[0, "riso"], [d * 0.62, "surpresa"], [d * 0.8, "riso"]], olhar: 0.7, cima: 0.3 }) + g(lerp(1100, 545, u) + 300 * v, lerp(560, 880, u) - 360 * v, 1, v > 0 || u < 0.98 ? ave(t, "#e8973f") : g(0, 0, 0.9, pomba(t).replaceAll("#fff\"", "#e8973f\""))));
  }, { som: [[0.2, "passaros"], [1, "risada"]] }),
  V11(2, 2, "Soltai-o e trazei-o.", (t, d) => {
    const h = d * 0.45, u = ease((t - h) / 0.5), c = [540, 830, 1.2];
    return vila(c, t, "dia", { casas: [-560, -240, 90, 1290, 1600] }) + cam(c, g(170, 1220, 1.7, estaca) + (u < 0.1 ? corda(170, 1010, 420, 1000, 20) : "") + ap("tadeu", 380, 1225, 2.25, t, { pose: [[0, "maos"], [h, "puxa"]], cara: [[0, "serio"], [h, "riso"]], olhar: [[0, -0.7], [h, 0.6]], cima: [[0, -0.5], [h, 0]] }) + g(780 + 40 * u, 1220 + (u > 0 ? salto((t - h) % 0.5, 0, 34, 0.5) : 0), 1.95, burrico(t, { anda: u > 0, baixa: 6 })) + corda(u < 0.1 ? 420 : 610, u < 0.1 ? 1000 : 970, 985 + 40 * u, 850, 60));
  }, { som: [[0.7, "batida"]] }),
  V11(3, 3, "Se alguém vos perguntar:", (t, d) => {
    const u = pop(t, 0.35, 0.4), c = chaves(t, [[0, 540, 820, 1.05], [d, 640, 820, 1.18]]);
    return vila(c, t, "dia", { casas: [-560, -240, 90, 1290, 1600] }) + cam(c, g(760, 1100, 1.75, casa(300, 400, "#eed6ae") + `<rect x="-88" y="-300" width="176" height="150" rx="20" fill="#4a2f22"/>`) + `<clipPath id="j11"><rect x="606" y="300" width="308" height="535" rx="30"/></clipPath><g clip-path="url(#j11)">${dono(1, 760, 1150 + 260 * (1 - u), 1.75, t, { pose: "maos", cara: "surpresa", olhar: -0.7, cima: -0.4, fala: [[0, 0], [0.6, 1]] })}</g><rect x="590" y="826" width="340" height="30" rx="10" fill="#a57b52"/>` + ap("filipe", 180, 1215, 2.1, t, { pose: "peito", cara: [[0, "feliz"], [0.45, "surpresa"]], olhar: 0.7, cima: 0.5 }) + g(400, 1270, 1.35, galinha(t, 2)));
  }, { tr: "funde", som: [[0.35, "porta"]] }),
  V11(3, 3, "‘Que estais fazendo?’,", (t, d) => {
    const c = [540, 800, lerp(1.1, 1.22, t / d)];
    return vila(c, t) + cam(c, g(1010, 1210, 1.6, vira(burrico(t, { baixa: 8 }))) + dono(0, 330, 1225, 2.5, t, { pose: [[0, "cruzados"], [0.45, "ombros"]], fala: 1, cara: "serio", olhar: 0.7 }) + ap("tadeu", 760, 1220, 2.2, t, { dir: -1, pose: "ombros", cara: "surpresa", olhar: 0.6 })) + pergunta(560, 400, 230, t, 0.2);
  }, { som: [[0.2, "batida"]] }),
  V11(3, 3, "dizei que o Senhor precisa dele", (t, d) => campo([540, 750, 1.35], t, "ouro") + clarao(540, 760, 820, 0.8) + raios(540, 740, 1000, t, 24, 0.35) + P("jesus", 540, 1500, lerp(3.2, 3.5, t / d), t, { pose: [[0, "oferece"], [d * 0.45, "peito"]], fala: 1, cara: "riso", olhar: [[0, 0.5], [d * 0.5, 0]] }), { tr: "luz", som: [[0.2, "coro"]] }),
  V11(3, 3, "e logo o mandará de volta para cá.”", (t, d) => {
    const u = t / d, c = chaves(t, [[0, 420, 800, 1.05], [d, 660, 800, 1.05]]), x = lerp(360, 860, u);
    return vila(c, t) + cam(c, dono(0, 160, 1190, 2, t, { pose: "acena", cara: "riso", olhar: 0.7 }) + rasto(x - 130, 1210, t) + g(x, 1215 - Math.abs(S(t * 7)) * 46, 1.95, burrico(t * 1.3, { anda: 1, baixa: -8 })) + [0, 1].map((i) => g(x - 260 - i * 110, 1275, 1.1, galinha(t, i * 3, { anda: 1, cor: ["#d98f5a", "#f3e6cf"][i] }))).join(""));
  }, { som: [[0.1, "passos"], [0.8, "risada"]] }),
  V11(4, 4, "Eles foram", (t, d) => {
    const x = 360 + t * 260, c = [x + 150, 790, 1.06];
    return campo(c, t, "dia") + cam(c, DOIS.map((n, i) => ap(n, x + i * 230, 1200 + i * 24, 2.05, t, { anda: "corre", cara: "riso", olhar: 0.6 })).join("") + rasto(x - 60, 1215, t) + g(x - 250, 1260, 1.2, cabra(t, 1, { anda: 1 })));
  }, { tr: "desliza", som: [[0, "passos"], [0.5, "passos"]] }),
  V11(4, 4, "e encontraram o jumentinho amarrado", (t, d) => {
    const u = sai(t / 0.6), h = 0.65, c = chaves(t, [[0, 460, 800, 1.02], [d, 580, 810, 1.14]]);
    return vila(c, t, "dia", { casas: [-560, -240, 90, 1290, 1600] }) + cam(c, casaDoAsno(850, 1090, 1.35) + g(960, 1200, 1.35, estaca) + corda(960, 1035, 570, 905, 110) + g(740, 1220, 1.85, vira(burrico(t, { susto: t > h && t < h + 0.6, orelha: 16 * S(t * 5) }))) + DOIS.map((n, i) => ap(n, lerp(-400, [130, 320][i], u), 1200 + i * 28, 2.1, t, { anda: u < 0.96 ? "corre" : 0, pose: u < 0.96 ? undefined : i ? "aponta" : "alegria", cara: [[0, "feliz"], [h, "surpresa"], [h + 0.5, "riso"]], olhar: 0.7 })).join(""));
  }, { som: [[0.1, "passos"], [0.8, "risada"]] }),
  V11(4, 4, "do lado de fora de uma porta, no cruzamento,", (t, d) => {
    const c = chaves(t, [[0, 640, 860, 1.5], [d, 540, 760, 0.94]]), x = lerp(-420, 260, t / d);
    return vila(c, t, "dia", { casas: [-560, -240, 1290, 1600] }) + cam(c, `<path d="M-1200 1170 H2300 V1290 H-1200Z M330 1070 H600 L820 1700 H60Z" fill="#f8ead0" opacity=".75"/>` + casaDoAsno(760, 1090, 1.3) + g(880, 1165, 1.1, estaca) + corda(880, 1030, 640, 950, 90) + g(745, 1190, 1.35, vira(burrico(t))) + P("mulher", x, 1180, 1.5, t, { anda: "anda", pose: "carrega", cara: "feliz", olhar: 0.6 }) + g(x + 6, 1045, 0.75, cesto(vezes(4, (i) => `<circle cx="${-45 + i * 30}" cy="-44" r="22" fill="${["#e2583e", "#f0a93a"][i % 2]}"/>`))) + DOIS.map((n, i) => ap(n, 300 + i * 160, 1290 + i * 14, 1.7, t, { pose: i ? "aponta" : "maos", cara: "riso", olhar: 0.7, cima: 0.2 })).join("") + P("menina2", lerp(1300, 1010, t / d), 1290, 1.8, t, { dir: -1, anda: "corre", cara: "riso", olhar: 0.6 }));
  }, { som: [[0.3, "passos"], [1.4, "passaros"]] }),
  V11(4, 4, "e o soltaram.", (t, d) => {
    const h = d * 0.42, u = cl((t - h) / 0.45), c = [540, 840, 1.28];
    return vila(c, t, "dia", { casas: [-560, -240, 90, 1290, 1600] }) + cam(c, ap("filipe", 270, 1250, 2.35, t, { pose: [[0, "maos"], [h, "alegria"]], cara: [[0, "serio"], [h, "riso"]], olhar: 0.7, cima: [[0, -0.5], [h, 0.3]] }) + g(850, 1230 + salto(t, h + 0.1, 80, 0.4), 2.1, vira(burrico(t, { baixa: t > h ? 18 + S(t * 9) * 8 : 2, come: t > h }))) + (u < 1 ? g(lerp(470, 540, u), 1000 - 260 * u + 420 * u * u, 1.25, `<path d="M-50 0 q50 -46 100 0 q-50 46 -100 0 M-90 24 q60 -20 90 -24 M90 24 q-60 -20 -90 -24" stroke="#7d5230" stroke-width="13" fill="none" stroke-linecap="round"/>`, u * 260) : ""));
  }, { som: [[0.5, "batida"], [0.9, "risada"]] }),
  V11(5, 5, "Alguns dos que estavam ali lhes perguntaram:", (t, d) => {
    const h = d * 0.42, c = [540, 800, lerp(1.02, 1.14, t / d)];
    return vila(c, t) + cam(c, g(120, 1150, 1.1, vira(burrico(t, { anda: 1 }))) + ap("tadeu", -40, 1150, 1.45, t, { pose: "puxa", cara: "riso", olhar: 0.4 }) + [[0, 300, 1210], [1, 560, 1235], [2, 820, 1210]].map(([i, x, y]) => dono(i, x, y, 2.3, t, { pose: [[0, ["maos", "queixo", "cruzados"][i]], [h + i * 0.12, ["pare", "ombros", "peito"][i]]], dir: -1, cara: [[0, "feliz"], [h + i * 0.12, "surpresa"]], olhar: [[0, i ? -0.7 : 0.7], [h + i * 0.12, 0.8]], fala: [[0, 0], [h + 0.5, 1]] })).join("") + g(1010, 1290, 1.4, vira(galinha(t, 1))));
  }, { tr: "funde", som: [[0.8, "batida"]] }),
  V11(5, 5, "“Que estais fazendo, soltando o jumentinho?”", (t, d) => {
    const c = chaves(t, [[0, 700, 800, 1.2], [d * 0.5, 380, 820, 1.2], [d, 520, 800, 1.04]]);
    return vila(c, t) + cam(c, dono(2, 1010, 1200, 2.1, t, { dir: -1, pose: "cruzados", cara: "serio", olhar: 0.7 }) + dono(0, 810, 1225, 2.4, t, { dir: -1, pose: "pare", fala: 1, cara: "serio", olhar: 0.8 }) + g(430, 1215, 1.8, vira(burrico(t, { orelha: -20, susto: 1, baixa: 6 * S(t * 3) }))) + corda(270, 870, 130, 985, 50) + ap("filipe", 80, 1220, 2.1, t, { pose: "puxa", cara: "surpresa", olhar: 0.8, tomba: S(t * 20) * 1.2 }) + ap("tadeu", -170, 1200, 2, t, { pose: "ombros", cara: "surpresa", olhar: 0.8 })) + pergunta(DEITADO11 ? 640 : 620, 400, 200, t, 0.9);
  }, { som: [[0.2, "batida"], [1.6, "risada"]] }),
  V11(6, 6, "Eles responderam como Jesus lhes tinha mandado,", (t, d) => {
    const u = pop(t, 0.5, 0.45), c = [540, 800, 1.04];
    return vila(c, t, "ouro") + cam(c, ap("filipe", 330, 1220, 2.2, t, { pose: "prega", fala: 1, cara: "riso", olhar: 0.7 }) + ap("tadeu", 110, 1200, 2.05, t, { pose: "peito", cara: "feliz", olhar: 0.7 }) + dono(0, 860, 1220, 2.15, t, { dir: -1, pose: "queixo", cara: [[0, "serio"], [d * 0.6, "surpresa"]], olhar: 0.6 }) + dono(1, 1060, 1200, 2, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 })) + bolha(610, 460, 0.98 * u, `<clipPath id="b11"><rect x="-210" y="-150" width="420" height="290" rx="112"/></clipPath><g clip-path="url(#b11)"><rect x="-220" y="-160" width="440" height="320" fill="#ffe9ae"/>${clarao(0, 0, 260, 0.9)}${g(-20, 330, 1.45, boneco({ tipo: "jesus", cara: "riso", pose: "peito" }, t))}${g(130, 142, 0.6, vira(burrico(t)))}</g>`, -1);
  }, { som: [[0.5, "coro"]] }),
  V11(6, 6, "e os homens os deixaram levá-lo.", (t, d) => {
    const u = ease((t - 0.7) / (d - 0.6)), c = chaves(t, [[0, 440, 800, 1.1], [d, 620, 790, 1]]);
    return vila(c, t, "ouro") + cam(c, dono(1, 90, 1190, 2, t, { pose: "acena", cara: "riso", olhar: 0.7 }) + dono(2, -140, 1180, 2, t, { pose: "acena", cara: "feliz", olhar: 0.7 }) + dono(0, 300, 1210, 2.15, t, { pose: [[0, "abraco"], [0.8, "acena"]], cara: [[0, "dorme"], [0.7, "riso"]], olhar: 0.7, inclina: t < 0.7 ? 9 : 0 }) + g(lerp(540, 800, u), 1220, 1.85, burrico(t, { anda: u > 0.02, orelha: 10 })) + ap("tadeu", lerp(860, 1090, u), 1200, 2, t, { anda: u > 0.02 ? "anda" : 0, pose: "leva", cara: "riso", olhar: -0.4 }));
  }, { tr: "funde", som: [[0.9, "passos"], [0.3, "risada"]] }),
  V11(7, 7, "Levaram o jumentinho a Jesus,", (t, d) => {
    const u = sai(t / (d * 0.6)), h = d * 0.6, c = chaves(t, [[0, 460, 800, 1.02], [d, 600, 810, 1.14]]);
    return campo(c, t, "ouro", { cidade: [860, 850, 0.7] }) + cam(c, ap("filipe", lerp(-420, 40, u), 1190, 2, t, { anda: u < 0.95 ? "anda" : 0, pose: u < 0.95 ? undefined : "alegria", cara: "riso", olhar: 0.7 }) + clarao(840, 860, 480, 0.8) + P("jesus", 850, 1205, 2.3, t, { dir: -1, pose: [[0, "abre"], [h, "afaga"]], cara: "riso", olhar: 0.7, cima: [[0, 0], [h, -0.3]] }) + g(lerp(-160, 390, u), 1225, 1.95, burrico(t, { anda: u < 0.95, dorme: t > h + 0.3, baixa: t > h ? 6 + S(t * 4) * 5 : -4 })));
  }, { tr: "funde", som: [[0.1, "passos"], [1.1, "risada"]] }),
  V11(7, 7, "cobriram-no com as suas capas,", (t, d) => {
    const c = [540, 810, 1.1], v = (i) => cl((t - 0.15 - i * 0.4) / 0.42), l = [[0, 1, 80, "#d9583c"], [1, -1, 1000, "#3f8fb0"], [2, 1, 60, "#e0a63a"]];
    const cai = v(2);
    return campo(c, t, "ouro") + cam(c, g(540, 1225, 2.3, burrico(t, { mantas: [v(0) >= 1 ? "#d9583c" : 0, v(1) >= 1 ? "#3f8fb0" : 0].filter(Boolean), orelha: cai >= 1 ? 0 : 8, baixa: cai >= 1 ? S(t * 14) * 10 : 0 })) + (cai >= 1 ? g(812 + S(t * 14) * 12, 735, 1.5, capaVoando(1, "#e0a63a", S(t * 14) * 10)) : "") + ap("pedro", 130, 1210, 2.1, t, { pose: [[0, "ergue"], [0.6, "alegria"]], cara: "riso", olhar: 0.7 }) + ap("andre", 1000, 1210, 2.05, t, { dir: -1, pose: [[0, "peito"], [0.45, "ergue"], [1.4, "cobre"]], cara: [[0, "riso"], [1.45, "surpresa"], [d - 0.4, "riso"]], olhar: 0.7 }) + l.map(([i, , x0, cor]) => { const q = v(i); return q <= 0 || q >= 1 ? "" : g(lerp(x0, i === 2 ? 812 : 540, q), lerp(640, i === 2 ? 735 : 940, q) - 260 * S(PI * q), 1.5, capaVoando(1, cor, q * 200)); }).join(""));
  }, { som: [[0.5, "vento"], [1.5, "risada"]] }),
  V11(7, 7, "e Jesus montou nele.", (t, d) => {
    const u = sai(t / 0.5), c = [540, 790, lerp(1.04, 1.18, t / d)];
    return campo(c, t, "ouro") + cam(c, clarao(520, 820, 760, 0.95) + raios(520, 760, 980 * u, t, 26, 0.45)) + cam(c, montado(540, 1225 - 0, 2.35, t, { cara: "riso", pose: [[0, "abre"], [0.6, "redea"]], olhar: 0.3, bicho: { baixa: -8 * u, orelha: 8 } }) + ["tiago", "joao"].map((n, i) => ap(n, i ? 1010 : 70, 1190, 1.85, t, { dir: i ? -1 : 1, pose: "alegria", cara: "riso", olhar: 0.7 })).join(""));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  V11(8, 8, "Muitos estendiam as suas capas no caminho,", (t, d) => {
    const c = chaves(t, [[0, 320, 830, 1.15], [d, 680, 810, 1.02]]), gente = [["mulher", 60, 1165, 1], ["homem2", 330, 1165, 1], ["idosa", 600, 1165, 1], ["homem", 860, 1165, 1], ["mulher2", 1130, 1165, 1]];
    return ruaDeFesta(c, t) + cam(c, plateia(t, 1040, 1080, 2, 0.8, 0.95, { bracos: 0 }) + gente.map(([n, x, y], i) => { const q = 0.1 + i * (d * 0.16); return P(n, x, y, 1.85, t, { ajoelha: [[q, 0], [q + 0.35, 0.8]], pose: [[0, "ergue"], [q, "oferece"]], cara: "riso", olhar: 0.4, cima: [[0, 0.3], [q, -0.6]], k: i * 2 }) + capaNoChao(x + 60, 1262 - 40 * (1 - cl((t - q) / 0.3)), 1.15, CAPAS[i], sai((t - q) / 0.4)); }).join("") + P("menino2", lerp(-300, 520, t / d), 1345, 2, t, { anda: "corre", cara: "riso", pose: "carrega", olhar: 0.6 }) + g(lerp(-300, 520, t / d) + 10, 1230, 0.85, capaVoando(1, CAPAS[5], S(t * 9) * 8)));
  }, { tr: "desliza", musica: "gloria", som: [[0.2, "vento"], [1.2, "risada"]] }),
  V11(8, 8, "e outros cortavam ramos das árvores", (t, d) => {
    const c = chaves(t, [[0, 540, 640, 1.08], [d, 540, 790, 1.02]]), cai = cl((t - d * 0.35) / 0.5), py = lerp(560, 905, cai * cai);
    return ruaDeFesta(c, t) + cam(c, g(300, 1190, 2.35, palmeira(t)) + P("menino", 330, 690, 1.7, t, { pose: [[0, "bate"], [d * 0.35, "acena"]], cara: "riso", olhar: 0.7, cima: 0.3 }) + g(1080, 1190, 2, palmeira(t, 2)) + P("menino2", 1080, 780, 1.6, t, { dir: -1, pose: "alegria", cara: "riso", k: 4 }) + dono(1, 640, 1235, 2.2, t, { pose: [[0, "ergue"], [d * 0.35 + 0.45, "ombros"]], cara: [[0, "feliz"], [d * 0.35 + 0.45, "surpresa"], [d * 0.9, "riso"]], cima: [[0, 0.9], [d * 0.6, 0]] }) + (cai > 0 ? g(lerp(420, 560, cai), cai >= 1 ? 655 : py - 200, 1.05, palma(1, lerp(-40, 62, cai))) : "") + P("menina", 880, 1255, 2.1, t, { dir: -1, pose: "ergue", cara: "riso", cima: 0.8, olhar: 0.4 }) + g(880, 1010, 0.8, palma(1, 80 + S(t * 5) * 6)));
  }, { som: [[0.3, "batida"], [1.3, "risada"]] }),
  V11(8, 8, "e os espalhavam pelo chão.", (t, d) => {
    const c = chaves(t, [[0, 420, 940, 1.25], [d, 660, 920, 1.2]]), x = lerp(180, 640, t / d);
    return ruaDeFesta(c, t) + cam(c, vezes(7, (i) => capaNoChao(-260 + i * 270, 1245 + (i % 2) * 40, 1.1, CAPAS[i], 1)) + vezes(9, (i) => { const q = cl((t - 0.1 - i * 0.14) / 0.35), px = 120 + i * 130; return q <= 0 ? "" : q < 1 ? g(px, lerp(880, 1235, q) - 120 * S(PI * q), 0.8, palma(1, 90 + 200 * q)) : palmaNoChao(px - 60, 1240 + (i % 2) * 44, 0.95, 82 + (i % 3) * 14); }) + montado(x, 1235, 1.75, t, { anda: 1, cara: "feliz", olhar: 0.5 }) + P("menina2", 960, 1175, 1.95, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7 }));
  }, { som: [[0.1, "passos"], [0.9, "passos"]] }),
  V11(9, 9, "Tanto os que iam à frente", (t, d) => {
    const x = 300 + t * 130, c = [x + 220, 800, 1.04];
    return ruaDeFesta(c, t) + cam(c, plateia(t, 1030, 1075, 2, 0.8, 0.95) + [["menina", 0], ["menino2", 185], ["menina2", 370], ["menino", 555]].map(([n, dx], i) => comRamo(n, x + dx, 1235 + (i % 2) * 26 + salto((t + i * 0.17) % 0.6, 0, 60, 0.6), 2.25, t, { k: i * 1.7, anda: "corre", olhar: 0.5 })).join("") + g(x + 720, 1290, 1.25, cabra(t, 0, { anda: 1 })));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.4, "risada"]] }),
  V11(9, 9, "como os que vinham atrás", (t, d) => {
    const x = 420 + t * 90, c = [x + 60, 800, 1.04];
    return ruaDeFesta(c, t) + cam(c, plateia(t, 1030, 1075, 2, 0.8, 0.95, { k: 90 }) + [["mateus", -400], ["andre", -240], ["simao", -80], ["pedro", 90], ["bartolomeu", 255]].map(([n, dx], i) => ap(n, x + dx, 1195 + (i % 2) * 40, 2, t, { anda: "anda", pose: i % 2 ? "balancaRamo" : "alegria", mao: i % 2 ? g(0, 0, 0.72, palma(1, -20 + S(t * 8 + i) * 16)) : "", cara: "riso", olhar: 0.5 })).join("") + comRamo("idosa", x - 580, 1230, 1.95, t, { k: 3 }) + P("mulher", x + 430, 1225, 1.95, t, { anda: "anda", cara: "riso", colo: { acordado: 1 }, olhar: 0.5 }));
  }, { som: [[0.1, "passos"], [0.9, "passos"]] }),
  V11(9, 9, "aclamavam Jesus, dizendo:", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 0.96], [d, 540, 790, 1.12]]);
    return ruaDeFesta(c, t) + cam(c, plateia(t, 1000, 1090, 3, 0.85, 1.1, { boca: "a" }) + clarao(520, 850, 640, 0.8) + vezes(4, (i) => capaNoChao(240 + i * 220, 1240, 1, CAPAS[i + 2])) + montado(530, 1215, 2.05, t, { anda: 1, cara: "riso", olhar: S(t * 2.4) * 0.6 }) + comRamo("homem2", 120, 1250, 2.05, t, { fala: 2, k: 2 }) + comRamo("mulher2", 990, 1250, 2.05, t, { dir: -1, fala: 2, k: 5 }));
  }, { som: [[0.2, "coro"]] }),
  V11(9, 9, "“Hosana!", (t, d) => {
    const c = [540, 800, lerp(1.02, 1.1, t / d)];
    return campo(c, t, "ouro") + clarao(540, 620, 900, 0.8) + raios(540, 640, 1300, t, 28, 0.45) + cam(c, plateia(t, 1000, 1110, 3, 0.95, 1.25, { boca: "a", pula: 30 }) + [["menino", 150, 1], ["menina", 410, 1], ["menino2", 680, -1], ["menina2", 940, -1]].map(([n, x, e], i) => comRamo(n, x, 1290 + salto((t + i * 0.14) % 0.55, 0, 80, 0.55), 2.35, t, { dir: e, fala: 2, k: i * 2 })).join("")) + letreiro("Hosana!", 540, 470, 210, t, 0.05, OURO, 0.05);
  }, { tr: "luz", som: [[0, "coro"], [0.3, "risada"]] }),
  V11(9, 9, "Bendito o que vem em nome do Senhor!", (t, d) => campo([540, 770, 1.3], t, "ouro") + clarao(520, 780, 980, 1) + raios(520, 740, 1300, t, 30, 0.5) + cam([540, 760, lerp(1, 1.08, t / d)], plateia(t, 1060, 1110, 2, 1.1, 1.3, { boca: "a" }) + montado(560, 1520, 3.2, t, { anda: 1, cara: "riso", pose: "peito", olhar: [[0, -0.6], [d * 0.5, 0.5]] }) + vezes(4, (i) => g([10, 190, 930, 1080][i], 1250, 1.5, palma(1, (i < 2 ? -14 : -34) + S(t * 6 + i) * 12)))), { som: [[0.2, "coro"]] }),
  V11(10, 10, "Bendito o reino que vem,", (t, d) => {
    const u = pop(t, 0.1, 0.5), c = [540, 760, lerp(1, 1.1, t / d)];
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 560, 1200, 1) + raios(540, 600, 1500, t, 30, 0.6), 0.4) + cam(c, nuvensOuro(t, 960), 0.7) + cam(c, P("rei", 500, 1190 + 120 * (1 - u), 2.35 * Math.max(0.2, u), t, { pose: "maos", cara: [[0, "feliz"], [1, "riso"]], fala: [[0, 0], [0.5, 1]], olhar: S(t * 2) * 0.5, roupa: { tunica: "#b5452f", manto: "#e8c46a", cabelo: "#a8622c", longo: 1, faixa: OURO } }) + g(630, 940, 1.5, harpa(t), S(t * 3) * 4) + g(180, 1190, 1.3, ovelha(t)) + g(910, 1200, 1.2, vira(ovelha(t, 2))) + nuvensOuro(t, 1200)) + letreiro("Davi", 540, 330, 130, t, 0.5, "#fff");
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  V11(10, 10, "o reino de nosso pai Davi!", (t, d) => {
    const c = chaves(t, [[0, 540, 830, 1.1], [d, 540, 790, 1]]), x = lerp(240, 480, t / d);
    return porta(c, t, "ouro", { luzPorta: 0.9 }) + cam(c, plateia(t, 1085, 1120, 2, 0.8, 0.95, { boca: "a", cada: (j) => ({ bracos: 1, pula: 14, boca: "a" }) }) + clarao(x, 880, 520, 0.8) + vezes(5, (i) => palmaNoChao(200 + i * 160, 1240 + (i % 2) * 30, 0.9, 84)) + montado(x, 1225, 1.9, t, { anda: 1, cara: "riso", olhar: 0.6 }) + P("menina", 900, 760, 1.75, t, { dir: -1, pose: "aponta", fala: 2, cara: "riso", olhar: 0.7, cima: -0.3 }) + P("homem", 900, 1235, 2.1, t, { dir: -1, cara: "riso", pose: "ouvido", olhar: 0.6, k: 4 }));
  }, { tr: "funde", som: [[0.2, "passos"], [0.7, "risada"]] }),
  V11(10, 10, "Hosana no mais alto dos céus!”", (t, d) => {
    const u = ease(t / d), c = [540, lerp(860, 500, u), 1];
    return ruaDeFesta(c, t) + clarao(540, 330, 900 * u + 200, 1) + raios(540, 300, 1300 * u + 200, t, 28, 0.55) + cam(c, plateia(t, 1000, 1150, 4, 0.9, 1.3, { boca: "a", pula: 24 }) + montado(540, 1190, 1.7, t, { anda: 1, cara: "riso", cima: 0.5 }) + vezes(9, (i) => g(-260 + i * 210, 1150 - (i % 2) * 40, 1.1, palma(1, -16 + S(t * 6 + i) * 14)))) + vezes(9, (i) => { const v = cl((t - 0.1 - i * 0.06) / 1.5); return g(540 + (i - 4) * (40 + 120 * v), 1000 - v * (500 + sem(i) * 260), 0.9 + sem(i) * 0.4, `<g transform="scale(${i < 4 ? -1 : 1} 1)">${ave(t, "#fff", i)}</g>`); });
  }, { som: [[0.1, "coro"], [0.6, "passaros"]] }),
  V11(11, 11, "Jesus entrou em Jerusalém e foi ao Templo.", (t, d) => {
    const u = t / d, c = chaves(t, [[0, 540, 640, 1.1], [d, 540, 790, 1.06]]);
    return atrio(c, t, "ouro") + cam(c, povo(t, 1090, 1110, 1, 0.8, 0.8, { ...LADOS, olhar: 0 }) + clarao(540, 900, 480, 0.8) + P("jesus", 540, lerp(1330, 1215, u), lerp(2.5, 2.15, u), t, { anda: "anda", cara: "feliz", olhar: [[0, -0.5], [1.2, 0.5]], cima: 0.4 }) + ap("pedro", lerp(190, 260, u), lerp(1350, 1240, u), 2, t, { anda: "anda", cara: "surpresa", olhar: 0.6, cima: 0.7 }) + ap("joao", lerp(900, 830, u), lerp(1350, 1240, u), 2, t, { dir: -1, anda: "anda", cara: "surpresa", olhar: 0.6, cima: 0.7 }));
  }, { tr: "luz", musica: "sereno", som: [[0.2, "passos"]] }),
  V11(11, 11, "Depois de observar tudo o que havia nele,", (t, d) => {
    const c = chaves(t, [[0, 260, 790, 1.12], [d * 0.55, 800, 790, 1.12], [d, 540, 790, 1.06]]);
    return atrio(c, t, "tarde") + cam(c, g(40, 1190, 1.35, mesaCambio(0)) + cambista(40, 1085, 1.45, t, { pose: "conta", cara: "riso", olhar: 0.4, cima: -0.6 }) + g(1040, 1190, 1.35, gaiola(t, 1)) + g(1200, 1190, 1.35, gaiola(t, 1, 0, 2)) + pombeiro(1330, 1200, 1.85, t, { dir: -1, pose: "maos", cara: "dorme" }) + g(-190, 1230, 1.2, ovelha(t))) + clarao(540, 820, 640, 0.6) + P("jesus", 540, 1430, 3, t, { pose: "maos", cara: "serio", olhar: [[0, -0.9], [d * 0.45, -0.9], [d * 0.65, 0.9], [d, 0.7]] });
  }, { som: [[0.3, "batida"], [1.6, "passaros"]] }),
  V11(11, 11, "como já era tarde,", (t, d) => {
    const u = t / d, c = [540, 760, lerp(1.08, 1, u)], y = lerp(640, 900, u);
    return atrio(c, t, "tarde").replace("</g>", "</g>" + clarao(860, y, 460, 0.9) + `<circle cx="860" cy="${n1(y)}" r="90" fill="#ffe3a0"/>`) + multiplica("#5a4a8a", 0.5 * u) + cam(c, P("idoso", 280, 1210, 2, t, { pose: "lampada", cara: [[0, "feliz"], [0.8, "dorme"]], olhar: 0.7, mao: g(0, 10, 0.8, lanterna(t)) }) + g(690, 1250, 1.3, ovelha(t * 0.4)) + [[90, 1.1, 0.2], [930, 1.1, 0.6], [1190, 1.1, 0.8], [-190, 1.1, 0.4]].map(([x, s, q]) => g(x, 860, s * pop(t, q, 0.4), chama(t))).join(""));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V11(11, 11, "saiu para Betânia com os doze.", (t, d) => {
    const x = lerp(700, 840, t / d), c = [x - 260, 800, 1];
    return campo(c, t, "noite", { cidade: [-120, 850, 0.7], luz: 1 }) + `<circle cx="850" cy="420" r="80" fill="#fdf3cf"/>` + clarao(850, 420, 420, 0.4) + cam(c, [[1290, 1060, 0.8], [1440, 1070, 0.9]].map(([a, b, s], i) => g(a, b, s, casa(200, 210 + i * 40, CASAS11.noite[i], { luz: 1 }))).join("") + vezes(12, (i) => { const n = NOMES[i], px = x - 130 - i * 104; return ap(n, px, 1180 + (i % 3) * 34, 1.35, t, { anda: "anda", pose: i % 4 === 0 ? "lampada" : undefined, mao: i % 4 === 0 ? g(0, 0, 0.7, lanterna(t)) : "", cara: i % 5 === 3 ? "dorme" : "feliz", olhar: 0.6 }); }) + clarao(x + 60, 900, 420, 0.6) + P("jesus", x + 60, 1210, 1.85, t, { anda: "anda", pose: "lampada", cara: "feliz", olhar: 0.6, mao: g(0, 0, 0.8, lanterna(t)) }));
  }, { tr: "funde", musica: "noite", som: [[0.2, "passos"], [1.1, "passos"]] }),
];
const DEITADO11 = VISTA[0] !== 0;
const borboleta1 = (x, y, t) => g(x, y, 1, borboleta(t), S(t * 3) * 14);
