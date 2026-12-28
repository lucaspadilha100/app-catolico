// inclui: sexta2-pecas.js
const PASSANTES = [["homem", { tunica: "#a9865a", manto: "#5f7088", pele: 0 }], ["homem", { tunica: "#8a9a76", manto: "#8f5f4a", pele: 3 }], ["idoso", { tunica: "#a59ab0", manto: "#6a5f7a" }], ["homem", { tunica: "#b5a07a", manto: "#7a5a6a", pele: 0, turbante: "#d9c9a4" }]];
const passante2 = (i, x, y, s, t, o = {}) => P(PASSANTES[i][0], x, y, s, t, { k: i * 2.3 + 1, cara: "serio", ...o, roupa: PASSANTES[i][1] });
const placa2 = (s, u = 1) => g(0, 0, s, `<rect x="-350" y="-128" width="700" height="256" rx="18" fill="#d9b27a" stroke="#7d5230" stroke-width="14"/><path d="M-320 -96 q160 14 350 -2 M-310 104 q200 -12 600 4" stroke="#b98d58" stroke-width="7" fill="none"/><circle cx="-318" cy="-96" r="10" fill="#7d5230"/><circle cx="318" cy="-96" r="10" fill="#7d5230"/>${op(u * 2, `<text y="-12" text-anchor="middle" font-family="Literata" font-weight="700" font-size="66" fill="#3a2212">JESUS NAZARENO,</text>`)}${op(u * 2 - 1, `<text y="72" text-anchor="middle" font-family="Literata" font-weight="700" font-size="66" fill="#3a2212">REI DOS JUDEUS</text>`)}`);
const PARTES4 = [["#b5332f", "#8f2624"], ["#a52c2a", "#7d1f1e"], ["#d9b98a", "#b3925f"], ["#c0463c", "#932c28"]];
const bracoDe = (x, y, l, cor, pele, s = 1) => `<path d="M${n1(x + l * 900)} ${n1(y + 260)} Q${n1(x + l * 420)} ${n1(y + 130)} ${n1(x + l * 70 * s)} ${n1(y + 20)}" stroke="${cor}" stroke-width="${n1(120 * s)}" stroke-linecap="round" fill="none"/><circle cx="${n1(x + l * 14 * s)}" cy="${n1(y)}" r="${n1(48 * s)}" fill="${pele}"/>`;
const CHAO_CLARO = `<path d="M-600 985 Q540 950 1900 985 V1400 H-600Z" fill="#9a8a6a"/>`;
const RUMO = (t, u) => cam([540, 780, 1], clarao(540, 500, 900, 0.9 * u) + raios(540, 500, 1100, t, 26, 0.35 * u));
// as sombras que apertam a cruz e a luz que as afasta
const maos2 = (u) => vezes(6, (i) => { const l = i % 2 ? 1 : -1, y = 600 + Math.floor(i / 2) * 135, x = 560 + l * lerp(225 + (i % 3) * 26, 520, u); return `<path d="M${560 + l * 1100} ${y + 40} L${n1(x + l * 60)} ${y}" stroke="#6b5636" stroke-width="${54}" stroke-linecap="round"/><circle cx="${n1(x + l * 30)}" cy="${y}" r="33" fill="#8a7048"/><path d="M${n1(x + l * 26)} ${y - 18} l${-l * 40} -10 M${n1(x + l * 22)} ${y} h${-l * 44} M${n1(x + l * 26)} ${y + 18} l${-l * 38} 10" stroke="#8a7048" stroke-width="17" stroke-linecap="round"/>`; });

const planos = comPausas([
  V2("Jo 19,19", "Pilatos escreveu também uma inscrição", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.1, t / d)];
    return sala(c, t, "tarde", { vista: "tarde" }) + cam(c, clarao(540, 840, 560, 0.45) + pilatos(560, 1290, 2.6, t, { pose: "escreve", olhar: 0.1, cima: -0.6 }) + `<rect x="60" y="1066" width="960" height="330" rx="14" fill="#7d5230"/><rect x="30" y="1040" width="1020" height="46" rx="14" fill="#a56d3f"/>` + g(600, 1026, [0.9, 0.34], placa2(1, 0)) + `<path d="M410 1014 q60 -10 120 0 t${n1(20 + 150 * ease(t / d))} 0" stroke="#3a2212" stroke-width="8" fill="none" stroke-linecap="round"/>` + g(170, 1040, 1.1, vela15(t)));
  }, { tr: "funde" }),
  V2("Jo 19,19", "e a pôs sobre a cruz.", (t, d) => {
    const u = ease(t / (d * 0.7)), c = chaves(t, [[0, 540, 780, 1.02], [d, 540, 660, 1.22]]);
    return calvario(c, t, "tarde", { luz: [540, 460, 950] }) + cam(c, g(655, 1010, 1.15, escada(560), -3) + cruz2(540, 1000, 1.1, t, { cabeca: 6 }) + vulto(sold(1, 690, lerp(690, 640, u), 0.95, t, { dir: -1, pose: [[0, "estende"], [0.3, "apontaAlto"]] }), "#3a2438"));
  }, { tr: "funde", som: [[0.5, "vento"]] }),
  V2("Jo 19,19", "Nela estava escrito:", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.5], [d, 540, 500, 1.7]]);
    return calvario(c, t, "tarde", { luz: [540, 460, 950] }) + cam(c, cruz2(540, 1010, 1.15, t, { cabeca: 6 }));
  }),
  V2("Jo 19,19", "JESUS NAZARENO, REI DOS JUDEUS.", (t, d) => {
    const c = [540, 740, lerp(1, 1.08, t / d)];
    return cam(c, ceu("tarde"), 0.08) + cam(c, clarao(540, 640, 1000, 1) + raios(540, 640, 1200, t, 28, 0.4) + `<rect x="478" y="-200" width="124" height="2300" fill="#4a3040"/><rect x="-900" y="1010" width="2900" height="118" fill="#4a3040"/>` + g(540, 640, 1.25, placa2(1, (t + 0.25) / (d * 0.55))));
  }, { tr: "funde", pausa: 0.9, som: [[0.1, "coro"]] }),

  V2("Jo 19,23", "Depois de crucificarem Jesus,", (t, d) => {
    const c = chaves(t, [[0, 540, 740, 1.12], [d, 540, 820, 1.04]]);
    return calvario(c, t, "tarde", { luz: [540, 520, 900] }) + cam(c, cruz2(540, 965, 0.95, t, {}) + sold(1, 160, 1200, 1.45, t, { olhar: 0.4, pose: "cruzados" }) + sold(2, 915, 1200, 1.45, t, { dir: -1, olhar: 0.4, pose: "cruzados" }) + g(540, 1160, 1, bloco15()) + g(540, 1062, 1.05, dobradas()));
  }, { tr: "funde" }),
  V2("Jo 19,23", "os soldados pegaram as roupas dele", (t, d) => {
    const u = ease((t - 0.3) / 0.8), c = [540, 800, lerp(1.02, 1.1, t / d)], y = lerp(1060, 940, u), w = lerp(120, 235, u);
    return calvario([540, 900, 1.3], t, "tarde", { luz: [540, 500, 800], semCidade: 1 }) + cam(c, sold(1, 215, 1225, 2.2, t, { pose: "oferece", cara: "sereno", olhar: 0.6, cima: -0.4 }) + sold(0, 865, 1225, 2.2, t, { dir: -1, pose: "oferece", cara: "sereno", olhar: 0.6, cima: -0.4 }) + `<path d="M${n1(540 - w)} ${n1(y - 20)} Q540 ${n1(y + 60)} ${n1(540 + w)} ${n1(y - 20)} L${n1(540 + w * 0.86)} ${n1(y + 230)} Q540 ${n1(y + 270 + S(t * 2) * 8)} ${n1(540 - w * 0.86)} ${n1(y + 230)}Z" fill="#b5332f"/><path d="M${n1(540 - w * 0.4)} ${n1(y + 30)} Q${n1(540 - w * 0.3)} ${n1(y + 140)} ${n1(540 - w * 0.4)} ${n1(y + 240)} M${n1(540 + w * 0.4)} ${n1(y + 30)} Q${n1(540 + w * 0.3)} ${n1(y + 140)} ${n1(540 + w * 0.4)} ${n1(y + 240)}" stroke="#8f2624" stroke-width="9" fill="none"/>`);
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V2("Jo 19,23", "e as dividiram em quatro partes,", (t, d) => {
    const c = [540, 780, lerp(1, 1.07, t / d)], u = ease((t - 0.35) / 0.8);
    return ret("#a98c74") + cam(c, vezes(18, (i) => `<rect x="${-560 + (i % 6) * 390 + (Math.floor(i / 6) % 2) * 160}" y="${240 + Math.floor(i / 6) * 330}" width="370" height="310" rx="26" fill="${i % 2 ? "#b89b82" : "#a08268"}" opacity=".7"/>`) + clarao(540, 740, 760, 0.5) + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => g(540 + a * lerp(60, 230, u), 740 + b * lerp(50, 205, u), 1.65, pano2(...PARTES4[i]), a * b * 5 * u)).join("") + `<g opacity="${n1(0.8 * u)}">${sombraDaCruz(540, 1500, 1.1, 0, 0.35)}</g>`);
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  V2("Jo 19,23", "uma para cada soldado.", (t, d) => {
    const c = [540, 800, lerp(1.08, 1.02, t / d)], xs = [-30, 330, 720, 1090];
    return calvario(c, t, "tarde", { luz: [540, 460, 800], semCidade: 1 }) + cam(c, cruz2(525, 900, 0.62, t, {}) + xs.map((x, i) => sold(i, x, 1225 + (i % 2) * 16, 2.05, t, { pose: "oferece", cara: "sereno", dir: i > 1 ? -1 : 1, olhar: [[0, 0.5], [0.5 + i * 0.15, 0.1]], cima: [[0, 0], [0.5 + i * 0.15, -0.7]], mao: g(-22, -6, 0.42, pano2(...PARTES4[i])) })).join(""));
  }, { tr: "funde" }),
  V2("Jo 19,23", "Pegaram também a túnica.", (t, d) => {
    const u = ease(t / (d * 0.8)), c = [540, 780, lerp(1.02, 1.07, t / d)], y = lerp(620, 400, u);
    return calvario([540, 900, 1.3], t, "tarde", { luz: [540, 560, 900], semCidade: 1 }) + cam(c, clarao(540, 700, 760 * u, 0.9) + g(540, y, 1.2, tunica2(t)) + sold(1, 90, 1260, 2.3, t, { pose: "suspende", cara: "sereno", olhar: 0.7, cima: 0.4 }) + sold(2, 990, 1260, 2.3, t, { dir: -1, pose: "suspende", cara: "sereno", olhar: 0.7, cima: 0.4 }));
  }, { tr: "funde", pausa: 0.5 }),
  V2("Jo 19,23", "Mas a túnica não tinha costura:", (t, d) => {
    const c = chaves(t, [[0, 480, 560, 1.5], [d, 600, 900, 1.4]]);
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 700, 1000, 1) + raios(540, 700, 1200, t, 26, 0.3), 0.3) + cam(c, g(540, 340, 1.6, tunica2(t)));
  }, { tr: "funde" }),
  V2("Jo 19,23", "era feita de um tecido só, de cima até embaixo.", (t, d) => {
    const u = ease(t / (d * 0.85)), c = [540, 760, lerp(1.06, 1, t / d)], y = 300 + (620 * u) * 1.45;
    return casaDentro(c, t) + multiplica("#d9b0a0", 0.3) + cam(c, clarao(540, 720, 760, 0.7) + `<path d="M130 230 H950 V262 H130Z" fill="#7d5230"/><path d="M160 230 V1180 M920 230 V1180" stroke="#7d5230" stroke-width="34" stroke-linecap="round"/>${vezes(27, (i) => `<path d="M${n1(190 + i * 26.6)} 262 V1140" stroke="#f3e6cc" stroke-width="4" opacity=".7"/>`)}` + g(540, 300, 1.45, tunica2(t, 1, u)) + g(540 + S(t * 6) * 260 * (1 - u * 0.4), Math.min(1100, y), 1, `<path d="M-70 0 Q0 -30 70 0 Q0 30 -70 0Z" fill="#a56d3f"/><path d="M-30 0 H30" stroke="#fff8ea" stroke-width="12" stroke-linecap="round"/>`));
  }, { tr: "luz", pausa: 0.7, som: [[0.3, "coro"]] }),

  V2("Jo 19,24", "Então disseram uns aos outros:", (t, d) => {
    const c = [540, 800, lerp(1.04, 1.12, t / d)];
    return calvario(c, t, "tarde", { luz: [540, 440, 800], semCidade: 1 }) + cam(c, cruz2(540, 880, 0.6, t, {}) + sold(1, 235, 1240, 2.4, t, { pose: "cochicha", cara: "sereno", fala: [[0, 1], [1.2, 0]], olhar: 0.8 }) + sold(0, 840, 1240, 2.4, t, { dir: -1, pose: "queixo", cara: "sereno", fala: [[0, 0], [1.2, 1]], olhar: 0.8 }));
  }, { tr: "funde" }),
  V2("Jo 19,24", "“Não vamos rasgar a túnica.", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.08, t / d)], u = sai((t - 0.25) / 0.45);
    return calvario([540, 960, 1.6], t, "tarde", { semCidade: 1, luz: [540, 560, 800] }) + cam(c, clarao(540, 700, 700, 0.9) + g(540, 380, 1.3, tunica2(t)) + bracoDe(lerp(250, 330, u), 610, -1, "#a8352c", PELE[1], 1) + bracoDe(lerp(900, 640, u), 640, 1, "#a8352c", PELE[0], 1.1));
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  V2("Jo 19,24", "Vamos tirar a sorte para ver com quem ela fica.”", (t, d) => {
    const c = [500, 850, lerp(1.35, 1.45, t / d)], v = cl((t - 0.4) / 1.1);
    return calvario([540, 1000, 1.8], t, "tarde", { semCidade: 1 }) + cam(c, lajota2(1000) + sombraDaCruz(440, 1500, 0.8, 24, 0.35) + clarao(300, 860, 460, 0.6) + g(215, 1000, 1.6, dobradas(1, { semManto: 1 })) + `<path d="M1700 540 Q1180 600 ${n1(lerp(890, 970, v))} ${n1(lerp(790, 700, v))}" stroke="#a8352c" stroke-width="165" stroke-linecap="round" fill="none"/><circle cx="${n1(lerp(880, 960, v))}" cy="${n1(lerp(805, 715, v))}" r="64" fill="${PELE[0]}"/>` + [0, 1, 2].map((i) => dado2(lerp(840, 470 + i * 135, sai(v)), lerp(840, 965, cl(v * 2)) - 120 * Math.abs(S(v * 7 + i)) * (1 - v), 1.5, (1 - v) * 500 + [8, -10, 14][i])).join(""));
  }, { tr: "funde", pausa: 0.8, som: [[0.7, "batida"]] }),

  V2("Sl 21(22),19", "Repartiram entre si as minhas vestes", profecia("davi", (t, d) => {
    const u = ease((t - 0.8) / 0.9);
    return [CHAO_CLARO + [[190, 1], [360, 1], [740, -1], [900, -1]].map(([x, l], i) => sold(i, x, 1000 + (i % 2) * 14, 1.45, t, { dir: l, pose: "oferece", cara: "sereno", olhar: 0.6, cima: -0.3, mao: op(u, g(-16, -4, 0.44, pano2("#b5332f", "#6b1c1a"))) })).join(""), clarao(550, 620, 420, 0.8) + g(550, 480, 0.62, tunica2(t))];
  }, { abre: 1 }), { tr: "funde", som: [[0.2, "vento"]] }),
  V2("Sl 21(22),19", "e tiraram a sorte sobre a minha túnica.", profecia("davi", (t, d) => [
    CHAO_CLARO + [0, 1, 2].map((i) => { const v = cl((t - 0.2 - i * 0.18) / 1); return dado2(lerp(250 + i * 280, 330 + i * 220, v), lerp(560, 1010, v * v) - 90 * Math.abs(S(v * 8)) * (1 - v), 1.55, (1 - v) * 420 + [8, -12, 16][i]); }).join(""),
    clarao(550, 700, 560, 0.95) + g(550, 420, 0.88, tunica2(t)),
  ]), { pausa: 1, som: [[0.8, "batida"]] }),

  V2("Mt 27,39", "Os que passavam blasfemavam contra ele,", (t, d) => {
    const c = [lerp(500, 580, t / d), 790, 1.03], x = t * 105;
    return calvario(c, t, "tempestade", { luz: [540, 520, 760] }) + cam(c, tres2(540, 960, 0.75, t) + `<path d="M-1200 1170 Q540 1140 2300 1170 V1330 H-1200Z" fill="#5a5872"/>` + passante2(0, 40 + x, 1220, 1.75, t, { anda: "anda", olhar: 0.2, cima: 0.6, fala: 1 }) + passante2(3, 330 + x, 1235, 1.75, t, { anda: "anda", olhar: -0.3, cima: 0.6 }) + passante2(2, -230 + x, 1215, 1.65, t, { anda: "anda", olhar: 0.3, cima: 0.5 }) + passante2(1, 1130 - x * 0.7, 1240, 1.75, t, { dir: -1, anda: "anda", olhar: 0.4, cima: 0.5, fala: 1 }));
  }, { musica: "tenso", tr: "funde", som: [[0.1, "passos"], [1.2, "sombra"]] }),
  V2("Mt 27,39", "balançando a cabeça", (t, d) => {
    const b = (k) => S(t * 5 + k), c = [540, 790, 1.05];
    return calvario(c, t, "tempestade", { luz: [540, 460, 800], semCidade: 1 }) + cam(c, cruz2(540, 880, 0.6, t, {}) + passante2(3, 215, 1290, 2.55, t, { pose: "cruzados", olhar: b(0) * 0.7, inclina: b(0) * 8 }) + passante2(1, 865, 1290, 2.55, t, { dir: -1, pose: "cruzados", olhar: b(1.3) * 0.7, inclina: b(1.3) * 8 }));
  }, { pausa: 0.2 }),
  V2("Mt 27,40", "e dizendo: “Ah! Tu que destróis o templo de Deus", (t, d) => {
    const u = ease((t - 0.9) / (d * 0.5)), c = [540, 780, lerp(1.04, 1, t / d)];
    return cam(c, ceu("tempestade"), 0.08) + cam(c, nuvens15(t, "#4a5368", 0.9), 0.2) + cam(c, clarao(540, 700, 760, 0.5) + templo2(u) + `<path d="M-1200 1110 H2300 V2400 H-1200Z" fill="#6b6a80"/>`) + pó2(540, 1090, t, 1, 12, 2.2);
  }, { tr: "funde", som: [[1, "trovao"]] }),
  V2("Mt 27,40", "e o reconstróis em três dias,", (t, d) => {
    const v = ease(t / (d * 0.75)), c = [540, 780, lerp(1, 1.05, t / d)];
    return cam(c, ceu("madrugada"), 0.08) + op(v, cam(c, ceu("ouro"), 0.08)) + cam(c, clarao(540, lerp(1150, 560, v), 1100 * v + 200, 1) + raios(540, 600, 1300 * v, t, 30, 0.5), 0.4) + cam(c, templo2(1 - v) + `<path d="M-1200 1110 H2300 V2400 H-1200Z" fill="#d9b070"/>` + [0, 1, 2].map((i) => { const q = pop(t, 0.15 + i * d * 0.2, 0.4); return clarao(330 + i * 210, 350, 110 * q, 0.9) + `<circle cx="${330 + i * 210}" cy="350" r="${n1(38 * Math.max(0, q))}" fill="#fff6d2"/>`; }).join(""));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  V2("Mt 27,40", "salva-te a ti mesmo!", (t, d) => calvario([600, 760, 1.3], t, "tempestade", { luz: [830, 420, 800], semCidade: 1 }) + cruz2(830, 1030, 1, t, {}) + passante2(0, 265, 1430, 2.5, t, { pose: [[0, "maos"], [0.3, "abre"]], fala: 1, olhar: 0.7, cima: 0.5 }), { tr: "funde" }),
  V2("Mt 27,40", "Se és Filho de Deus, desce da cruz!”", (t, d) => {
    const c = chaves(t, [[0, 540, 900, 1.2], [d, 540, 620, 1.35]]);
    return calvario(c, t, "tempestade", { luz: [540, 480, 950] }) + cam(c, cruz2(540, 1000, 1.12, t, { cabeca: lerp(-4, -12, ease(t / d)) }) + vulto(passante2(1, 285, 1240, 1.25, t, { pose: "apontaAlto" }) + passante2(3, 800, 1240, 1.25, t, { dir: -1, pose: "abre" }), "#262338"));
  }, { tr: "funde", pausa: 1, som: [[0.5, "vento"]] }),

  V2("Sb 2,18", "Porque, se ele é verdadeiro Filho de Deus,", profecia("sabedoria", (t, d) => [
    CHAO_CLARO + [[180, 1], [330, 1], [800, -1], [940, -1]].map(([x, l], i) => passante2(i, x, 1000 + (i % 2) * 14, 1.4, t, { dir: l, pose: ["aponta", "cruzados", "queixo", "aponta"][i], olhar: 0.6, cima: 0.5 })).join(""),
    clarao(560, 560, 460, 0.8) + cruz2(560, 985, 0.95, t, {}),
  ], { abre: 1 }), { tr: "funde" }),
  V2("Sb 2,18", "Deus o amparará e o livrará das mãos dos seus adversários.", profecia("sabedoria", (t, d) => {
    const u = ease((t - 1) / (d * 0.5));
    return [CHAO_CLARO + op(1 - 0.75 * u, maos2(u)), doAlto2(560, 985, 0.3 + 0.7 * ease(t / 1), t) + clarao(560, 560, 480 + 420 * u, 0.9) + raios(560, 560, 820 * u, t, 26, 0.5) + cruz2(560, 985, lerp(0.95, 1.05, t / d), t, { cabeca: lerp(-8, 2, ease(t / 1.4)) })];
  }), { pausa: 1, som: [[0.4, "coro"]] }),

  V2("Lc 23,39", "Um dos ladrões que estavam crucificados", (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1.02], [d * 0.35, 560, 760, 1.05], [d, 800, 700, 1.5]]);
    return calvario(c, t, "tempestade", { luz: [540, 540, 850] }) + cam(c, tres2(540, 1000, 1.05, t));
  }, { musica: "tenso", tr: "funde", som: [[0.4, "vento"]] }),
  V2("Lc 23,39", "blasfemava contra Jesus:", (t, d) => calvario([700, 740, 1.4], t, "tempestade", { luz: [160, 480, 700], semCidade: 1 }) + cruz2(150, 960, 0.72, t, { cabeca: 6 }) + ladrao2(0, 680, 1500, lerp(3, 3.12, t / d), t, { cara: "bravo", fala: 1, olhar: [[0, 0.2], [0.6, -0.8]], cima: 0.1 }), { tr: "funde" }),
  V2("Lc 23,39", "“Se tu és o Cristo,", (t, d) => {
    const c = [540, lerp(640, 600, t / d), lerp(1.3, 1.45, t / d)];
    return calvario(c, t, "tempestade", { luz: [540, 480, 950], semCidade: 1 }) + cam(c, cruz2(540, 1000, 1.1, t, { cabeca: lerp(-6, 9, ease(t / d)) }));
  }, { tr: "funde" }),
  V2("Lc 23,39", "salva-te a ti mesmo e a nós!”", (t, d) => calvario([680, 740, 1.5], t, "tempestade", { luz: [160, 480, 700], semCidade: 1 }) + cruz2(150, 960, 0.72, t, { cabeca: 9 }) + ladrao2(0, 660, 1540, lerp(3.35, 3.5, t / d), t, { cara: [[0, "bravo"], [1.6, "triste"]], fala: [[0, 1], [2, 0]], olhar: -0.7, cima: [[0, 0.1], [1.6, -0.3]] }), { tr: "funde", pausa: 0.8, som: [[0.4, "sombra"]] }),

  V2("Lc 23,40", "Mas o outro o repreendia:", (t, d) => {
    const c = chaves(t, [[0, 700, 720, 1.3], [d, 300, 720, 1.42]]);
    return calvario(c, t, "tarde", { luz: [540, 540, 850] }) + cam(c, tres2(540, 1000, 1.05, t));
  }, { musica: "sereno", tr: "funde" }),
  V2("Lc 23,40", "“Nem tu temes a Deus, tu que sofres o mesmo castigo?", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.07, t / d)];
    return calvario(c, t, "tarde", { luz: [540, 460, 900], semCidade: 1 }) + cam(c, cruz2(540, 940, 0.72, t, { cabeca: 0 })) + cam([540, 780, 1], ladrao2(1, 215, 1380, 2.05, t, { fala: 1, olhar: 0.8, cima: 0.1 }) + ladrao2(0, 865, 1380, 2.05, t, { cara: [[0, "bravo"], [1.4, "triste"]], olhar: [[0, -0.6], [1.4, -0.1]], cima: [[0, 0], [1.6, -0.6]] }));
  }, { tr: "funde", pausa: 0.6 }),
  V2("Lc 23,41", "Nós sofremos com justiça,", (t, d) => calvario([420, 740, 1.4], t, "tarde", { luz: [900, 480, 700], semCidade: 1 }) + cruz2(925, 960, 0.72, t, {}) + ladrao2(1, 420, 1510, lerp(3.05, 3.15, t / d), t, { fala: 1, olhar: [[0, 0.3], [1, 0]], cima: [[0, 0], [0.9, -0.7]], inclina: [[0.4, 0], [1.2, 7]] }), { tr: "funde" }),
  V2("Lc 23,41", "porque recebemos", (t, d) => {
    const x = 300 + t * 150, c = [lerp(480, 600, t / d), 790, 1.04];
    return viela(c, t, "noite") + multiplica("#5a5a90", 0.35) + cam(c, P("homem", x, 1220, 2, t, { anda: "corre", k: 3.4, cara: "triste", olhar: [[0, 0.4], [0.5, -0.8]], roupa: { ...LADRAO2[1], tunica: "#7a6a58", manto: "#4a4658" }, pose: "abraca", mao: g(-26, 10, 0.72, `<path d="M-58 16 Q-78 -48 -24 -72 H24 Q78 -48 58 16 Q0 34 -58 16Z" fill="#9a6f42"/><path d="M-28 -72 H28" stroke="#5a3a22" stroke-width="11"/>`) }) + vezes(4, (i) => { const u = cl((t - 0.2 - i * 0.3) / 0.6); return u <= 0 ? "" : `<circle cx="${280 + i * 95}" cy="${n1(lerp(1010, 1225, u * u))}" r="13" fill="#e8c46a"/>`; }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  V2("Lc 23,41", "o que merecemos pelo que fizemos.", (t, d) => calvario([420, 740, 1.4], t, "tarde", { luz: [900, 480, 700], semCidade: 1 }) + cruz2(925, 960, 0.72, t, {}) + ladrao2(1, 420, 1540, lerp(3.2, 3.3, t / d), t, { fala: [[0, 1], [1.7, 0]], lagrima: 1, olhar: 0, cima: [[0, -0.6], [1.3, -0.2]], inclina: 6 }), { tr: "funde" }),
  V2("Lc 23,41", "Mas ele não fez mal nenhum.”", (t, d) => {
    const u = ease((t - 0.2) / 0.8), c = [540, 790, lerp(1.02, 1.1, t / d)];
    return memoria(colinas(c, t) + cam(c, clarao(560, 820, 640, 0.8) + J(560, 1215, 2.3, t, { cara: "feliz", pose: "acolhe2", olhar: S(t * 1.8) * 0.6, cima: -0.3 }) + P("menina", lerp(120, 270, u), 1245, 2.5, t, { anda: u < 0.95 ? "corre" : 0, pose: u < 0.95 ? undefined : "abraca", cara: "riso", olhar: 0.7, cima: 0.5 }) + P("menino2", lerp(990, 845, u), 1245, 2.5, t, { dir: -1, anda: u < 0.95 ? "corre" : 0, pose: u < 0.95 ? undefined : "abraca", cara: "riso", olhar: 0.7, cima: 0.5 }) + P("idosa", -130, 1215, 2, t, { pose: "ora", olhar: 0.7, k: 5 }) + P("leproso", 1210, 1215, 2, t, { dir: -1, pose: "noPeito", olhar: 0.7, k: 6 })));
  }, { tr: "luz", pausa: 1, som: [[0.2, "coro"]] }),

  V2("Lc 23,42", "E dizia a Jesus: “Senhor, lembra-te de mim", (t, d) => {
    const u = ease(t / d);
    return calvario([400, 720, 1.45], t, "tarde", { luz: [900, 420, 900], semCidade: 1 }) + clarao(900, 520, 620 + 200 * u, 0.7) + cruz2(925, 950, 0.75, t, { cabeca: 0 }) + ladrao2(1, 430, 1520, lerp(3.05, 3.3, u), t, { fala: [[0, 0], [1.1, 1]], lagrima: 1, olhar: [[0, 0.2], [0.9, 0.8]], cima: [[0, -0.5], [0.9, 0.35]] });
  }, { musica: "sereno", tr: "funde" }),
  V2("Lc 23,42", "quando entrares no teu Reino.”", (t, d) => {
    const u = ease(t / d), c = [560, lerp(740, 700, u), lerp(1.08, 1.2, u)];
    return calvario(c, t, "ouro", { luz: [620, 480, 1100] }) + cam(c, clarao(620, 500, 800 * u + 200, 1) + raios(620, 500, 1200, t, 30, 0.2 + 0.35 * u) + crucificado(620 - 370, 1034, 0.9, t, { santo: 0, cabeca: 14, pano: "#c9b09c" }) + cruz2(620, 1000, 1.08, t, { cabeca: lerp(2, -8, u), corAro: "#fff0c0" }));
  }, { tr: "funde", pausa: 0.9, som: [[0.3, "coro"]] }),
  V2("Lc 23,43", "Jesus lhe respondeu: “Em verdade te digo:", (t, d) => {
    const u = ease(t / d), c = [lerp(560, 500, u), lerp(640, 600, u), lerp(1.4, 1.6, u)];
    return calvario(c, t, "ouro", { luz: [540, 460, 1100], semCidade: 1 }) + cam(c, clarao(540, 520, 700, 0.9) + feixe(500, 520, 60, 1300, 30, 330, 0.5 * u) + cruz2(560, 1000, 1.1, t, { cabeca: lerp(-4, -17, u), corAro: "#fff0c0" }));
  }, { tr: "funde", musica: "gloria" }),
  V2("Lc 23,43", "hoje estarás comigo no paraíso.”", (t, d) => {
    const u = ease((t - 0.2) / (d * 0.6));
    return calvario([400, 720, 1.45], t, "ouro", { luz: [900, 420, 1000], semCidade: 1 }) + clarao(930, 520, 900, 0.9) + feixe(930, 420, 380, 1500, 60, 420, 0.65 * u) + cruz2(925, 950, 0.75, t, { cabeca: -14, corAro: "#fff0c0" }) + clarao(430, 780, 700 * u, 0.85 * u) + ladrao2(1, 430, 1520, lerp(3.2, 3.35, u), t, { cara: [[0, "triste"], [d * 0.45, "feliz"]], lagrima: 1, olhar: 0.75, cima: 0.4 });
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  calado("Lc 23,43", 4.2, (t, d) => {
    const u = t / d, c = [lerp(520, 640, u), lerp(800, 740, u), lerp(1.02, 1.14, u)], x = 400 + t * 46, y = 1225 - t * 13, s = 1.75 - 0.05 * t;
    return JARDIM_DE_LUZ(c, t) + cam(c, clarao(x + 60, y - 260, 620, 0.9) + jesus(x + 90 * s, y - 6, s * 1.04, t, { anda: "anda", pose: "leva", dir: 1, luz: 0.8, olhar: [[0, 0.3], [1.4, -0.7], [3, 0.3]] }) + P("homem", x - 90 * s, y, s, t, { anda: "anda", pose: "leva", k: 3.4, cara: "feliz", olhar: [[0, 0.5], [1.6, 0.7]], cima: 0.2, roupa: { ...LADRAO2[1], tunica: "#fff8ea", manto: "#fff8ea", faixa: "#e8c46a" } }) + `<circle cx="${n1(x + 32 * s)}" cy="${n1(y - 150 * s)}" r="${n1(15 * s)}" fill="${PELE[1]}"/>`) + poeira(t, 24, "#fff") + op(ease((t - d + 0.9) / 0.9) * 0.8, ret("#fffbe8"));
  }, { tr: "luz", som: [[0.2, "coro"], [1.4, "passaros"]] }),

  V2("Jo 19,25", "Junto à cruz de Jesus estavam de pé a sua mãe,", (t, d) => {
    const c = chaves(t, [[0, 540, 600, 1.25], [d * 0.75, 470, 800, 1.2], [d, 460, 800, 1.24]]);
    return calvario(c, t, "tarde", { luz: [540, 520, 900] }) + cam(c, cruz2(640, 985, 1, t, { cabeca: -10 }) + clarao(330, 930, 440, 0.7) + maria2(330, 1220, 1.85, t, { pose: "ora", lagrima: 1, olhar: 0.6, cima: 0.7 }));
  }, { musica: "sereno", tr: "funde", som: [[0.3, "vento"]] }),
  V2("Jo 19,25", "a irmã de sua mãe, Maria, mulher de Cléofas,", (t, d) => {
    const c = chaves(t, [[0, 440, 800, 1.18], [d, 620, 800, 1.18]]);
    return calvario(c, t, "tarde", { luz: [860, 460, 800], semCidade: 1 }) + cam(c, crucificado(1010, 900, 0.7, t, {}) + clarao(660, 850, 460, 0.55) + maria2(250, 1230, 2.2, t, { pose: "ora", olhar: 0.6, cima: 0.6 }) + dama(1, 670, 1235, 2.3, t, { cara: "triste", lagrima: 1, pose: "noPeito", olhar: [[0, -0.5], [1.4, 0.5]], cima: [[0, 0], [1.4, 0.6]] }));
  }, { tr: "funde" }),
  V2("Jo 19,25", "e Maria Madalena.", (t, d) => calvario([420, 740, 1.4], t, "tarde", { semCidade: 1, luz: [860, 440, 800] }) + crucificado(930, 900, 0.6, t, {}) + dama(0, 480, 1500, lerp(3.1, 3.22, t / d), t, { cara: "triste", lagrima: 1, pose: "noPeito", olhar: 0.6, cima: 0.6 }), { tr: "funde", pausa: 0.9 }),
  V2("Jo 19,26", "Jesus viu a sua mãe", (t, d) => {
    const u = ease(t / d), c = chaves(t, [[0, 560, 640, 1.35], [d, 480, 760, 1.12]]);
    return calvario(c, t, "ouro", { luz: [600, 480, 1000] }) + cam(c, clarao(600, 500, 640, 0.8) + feixe(560, 520, 235, 1260, 26, 210, 0.55 * u) + cruz2(600, 985, 1.02, t, { cabeca: lerp(0, -17, u), corAro: "#fff0c0" }) + maria2(235, 1225, 1.5, t, { pose: "ora", olhar: 0.7, cima: 0.9 }));
  }, { tr: "funde" }),
  V2("Jo 19,26", "e, ali com ela, o discípulo que ele amava.", (t, d) => {
    const u = ease(t / 0.9), c = [540, 790, lerp(1.04, 1.12, t / d)];
    return calvario(c, t, "ouro", { luz: [560, 380, 900], semCidade: 1 }) + cam(c, clarao(720, 820, 560, 0.75) + maria2(270, 1230, 2.25, t, { pose: "ora", olhar: 0.4, cima: 0.8 }) + joao2(lerp(900, 760, u), 1235, 2.35, t, { dir: -1, anda: u < 0.95 ? "anda" : 0, pose: u < 0.95 ? undefined : "noPeito", lagrima: 1, olhar: 0.2, cima: 0.8 }));
  }, { tr: "funde" }),
  V2("Jo 19,26", "Então disse à sua mãe:", (t, d) => {
    const c = [540, 780, lerp(1, 1.08, t / d)];
    return calvario(c, t, "ouro", { luz: [540, 500, 1000] }) + cam(c, feixe(540, 500, 210, 1260, 26, 170, 0.45) + cruz2(540, 985, 1.05, t, { cabeca: -15, corAro: "#fff0c0" }) + maria2(215, 1225, 1.55, t, { pose: "noPeito", olhar: 0.6, cima: 0.9 }) + joao2(875, 1230, 1.6, t, { dir: -1, pose: "ora", olhar: 0.6, cima: 0.9 }));
  }, { tr: "funde" }),
  V2("Jo 19,26", "“Mulher, eis aí o teu filho.”", (t, d) => {
    const u = ease((t - d * 0.4) / 0.9);
    return calvario([460, 720, 1.45], t, "ouro", { luz: [620, 300, 1000], semCidade: 1 }) + clarao(480, 640, 820, 0.8) + joao2(lerp(1240, 815, u), 1530, 2.85, t, { dir: -1, pose: "noPeito", olhar: 0.7, cima: 0.1 }) + maria2(345, 1500, lerp(2.95, 3.05, t / d), t, { pose: [[0, "ora"], [d * 0.55, "leva"]], lagrima: 1, olhar: [[0, 0.2], [d * 0.5, 0.75]], cima: [[0, 0.9], [d * 0.55, 0.1]] });
  }, { tr: "funde", musica: "gloria", pausa: 1.1, som: [[0.3, "coro"]] }),
  V2("Jo 19,27", "Depois disse ao discípulo:", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.12, t / d)];
    return calvario(c, t, "ouro", { luz: [540, 460, 1000] }) + cam(c, feixe(540, 500, 860, 1260, 26, 180, 0.45) + cruz2(540, 975, 1.02, t, { cabeca: lerp(-14, 14, ease(t / (d * 0.7))), corAro: "#fff0c0" }) + maria2(330, 1230, 1.6, t, { pose: "noPeito", olhar: 0.7, cima: 0.4 }) + joao2(800, 1235, 1.65, t, { dir: -1, pose: "ora", olhar: 0.5, cima: 0.9 }));
  }, { tr: "funde" }),
  V2("Jo 19,27", "“Eis aí a tua mãe.”", (t, d) => {
    const u = ease((t - d * 0.35) / 0.8);
    return calvario([620, 720, 1.45], t, "ouro", { luz: [480, 300, 1000], semCidade: 1 }) + clarao(560, 640, 820, 0.8) + maria2(lerp(60, 250, u), 1520, 2.85, t, { pose: [[0, "noPeito"], [d * 0.5, "leva"]], lagrima: 1, olhar: 0.7, cima: 0.05 }) + joao2(735, 1510, lerp(2.95, 3.05, t / d), t, { dir: -1, pose: [[0, "ora"], [d * 0.5, "noPeito"]], lagrima: 1, olhar: [[0, 0.1], [d * 0.45, 0.75]], cima: [[0, 0.9], [d * 0.5, 0]] });
  }, { tr: "funde", pausa: 1, som: [[0.3, "coro"]] }),
  V2("Jo 19,27", "E, daquela hora em diante,", (t, d) => {
    const c = [540, 800, lerp(1.05, 1.13, t / d)];
    return calvario(c, t, "ouro", { luz: [540, 420, 1100], semCidade: 1 }) + cam(c, clarao(540, 800, 760, 0.85) + joao2(635, 1235, 2.4, t, { dir: -1, pose: "abraca", cara: "triste", olhar: 0.6, cima: -0.3, inclina: 9 }) + maria2(415, 1230, 2.4, t, { pose: "abraca", cara: "triste", olhar: 0.6, cima: -0.1, inclina: 7 }));
  }, { tr: "funde" }),
  V2("Jo 19,27", "o discípulo a recebeu em sua casa.", (t, d) => {
    const u = t / d, c = [lerp(520, 620, u), 790, lerp(1.02, 1.1, u)], x = 250 + t * 60;
    return porta2(c, t, 1) + cam(c, clarao(x + 80, 960, 420, 0.5) + maria2(x, 1230, 1.85, t, { anda: "anda", pose: "noPeito", olhar: 0.6 }) + joao2(x + 260, 1222, 1.95, t, { anda: "anda", pose: "leva", cara: "sereno", olhar: [[0, -0.7], [1.6, 0.5]] }));
  }, { tr: "funde", pausa: 1, som: [[0.2, "passos"]] }),
]);
const pó2 = (x, y, t, ini, n = 9, s = 1, cor = "#d9d2dc") => { const u = (t - ini) / 1.3; return u <= 0 || u >= 1 ? "" : vezes(n, (i) => `<circle cx="${n1(x + (i - n / 2) * 46 * s * (0.6 + u))}" cy="${n1(y - 60 * u * (1 + sem(i)))}" r="${n1((20 + sem(i + 2) * 26) * s * (0.6 + u))}" fill="${cor}" opacity="${(0.6 * (1 - u)).toFixed(2)}"/>`); };
const templo2 = (u) => { const b = (x, y, w, h, cor, i) => g(lerp(x, x + (sem(i) - 0.5) * 420, u), lerp(y, 1096 - h / 2 - sem(i + 9) * 60, u * u), 1, `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="5" fill="${cor}"/><rect x="${w * 0.2}" y="${-h / 2}" width="${w * 0.3}" height="${h}" fill="#000" opacity=".07"/>`, u * (sem(i + 4) - 0.5) * 150); let s = ""; for (let r = 0; r < 6; r++) for (let k = 0; k < 6; k++) s += b(265 + k * 110, 1052 - r * 92, 104, 86, (r + k) % 2 ? "#f3e2ba" : "#ead3a2", r * 6 + k); return s + op(1 - u * 1.6, `<path d="M470 1096 V850 Q540 760 610 850 V1096Z" fill="#7d5230"/><path d="M470 1096 V850 Q540 760 610 850 V1096" fill="none" stroke="${OURO}" stroke-width="16"/>`) + [255, 385, 695, 825].map((x, i) => b(x, 820, 40, 540, "#fff8e6", 50 + i)).join("") + b(540, 512, 760, 46, OURO, 70); };
