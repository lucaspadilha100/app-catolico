// inclui: 7-pecas.js
const N = (f, v, t, d, o = {}) => ({ f, ref: `Mc 7,${v}`, t, d, ...o });
const vem = (t, tipo, de, x, y, s, ini, dur, o = {}) => { const u = sai((t - ini) / dur), corre = t < ini + dur * 0.75; return P(tipo, lerp(de, x, u), y, s, t, { dir: de < x ? 1 : -1, ...o, ...(corre ? { anda: "corre", pose: undefined } : {}) }); };

const planos = [
  N(1, 24, "Jesus partiu dali e foi para a região", (t, d) => {
    const x = 360 + t * 130, c = [x + 170, 780, 1.02];
    return colinas(c, t) + cam(c, `<path d="M-900 1160 Q200 1120 1000 1160 T2400 1140 V1290 Q1500 1260 700 1292 T-900 1300Z" fill="#efd9a0"/>` + P("tiago", x - 260, 1200, 1.85, t, { anda: "anda", cara: "feliz", olhar: 0.6, k: 5 }) + P("andre", x - 20, 1180, 1.85, t, { anda: "anda", cara: "riso", olhar: 0.6, k: 7 }) + P("pedro", x + 200, 1215, 1.9, t, { anda: "anda", pose: "m7solta", cara: [[0, "feliz"], [1, "surpresa"]], olhar: 0.7, mao: `<path d="M-50 20 Q-60 -40 0 -50 Q60 -40 50 20Z" fill="#a87f4a"/>` }) + P("jesus", x + 470, 1200, 2.1, t, { anda: "anda", cara: "feliz", olhar: 0.6 })) + bando(500 + t * 120, 400, t, 5, "#fff");
  }, { som: [[0.1, "passos"], [0.9, "passaros"]] }),
  N(1, 24, "de Tiro e de Sidônia.", (t, d) => {
    const c = chaves(t, [[0, 420, 760, 1.08], [d, 660, 760, 1]]);
    return costa(c, t, "dia", { navios: [[1000, 0.75, "#7a3a8f"], [120, 0.5, "#c23a44"], [560, 0.38, "#2f7d74"]] }) + cam(c, `<path d="M-900 1180 Q-300 980 220 1010 Q420 1030 470 1180 V2400 H-900Z M640 1180 Q700 990 1000 980 Q1500 970 2000 1120 V2400 H640Z" fill="#d9c08a"/>` + [[-60, 1040, 0.7], [90, 1030, 0.85], [240, 1040, 0.75], [350, 1060, 0.55], [780, 1040, 0.65], [900, 1020, 0.85], [1050, 1010, 0.7], [1180, 1010, 0.9]].map(([x, y, s], i) => g(x, y, s * pop(t, 0.05 + (i > 3 ? 0.55 : 0) + (i % 4) * 0.08, 0.4), casaDoPorto(210, 260 + (i % 3) * 90, ["#f6ead2", "#efc9b4", "#e9d3e6"][i % 3]))).join("") + g(500, 1200, 1.1, palmeira(t, 1))) + letras("Tiro", 210, 600, 120, t, 0.1, OURO) + letras("Sidônia", 850, 560, 120, t, 0.75, OURO);
  }, { tr: "desliza", som: [[0.2, "agua"], [0.8, "vento"]] }),
  N(2, 24, "Entrou numa casa", (t, d) => {
    const u = cl(t / (d * 0.7)), a = ease((t - 0.1) / 0.3), c = chaves(t, [[0, 540, 780, 1], [d, 580, 830, 1.18]]);
    return rua(c, t, "tarde") + cam(c, g(640, 1130, 1, `<rect x="-300" y="-820" width="600" height="830" rx="10" fill="#efc9b4"/><rect x="-330" y="-850" width="660" height="50" rx="12" fill="#5f8fb0"/>${[-190, 190].map((x) => `<path d="M${x - 50} -560 V-660 Q${x} -710 ${x + 50} -660 V-560Z" fill="#ffd27a" stroke="#6b4426" stroke-width="14"/>`).join("")}<path d="M-120 6 V-300 Q0 -420 120 -300 V6Z" fill="#ffd89a"/><path d="M-120 6 V-300 Q0 -420 120 -300 V6" fill="none" stroke="#6b4426" stroke-width="22"/><g transform="translate(-120 0) scale(${(1 - 0.84 * a).toFixed(3)} 1)"><path d="M0 6 V-300 Q120 -420 240 -300 V6Z" fill="#7a3a8f"/><path d="M80 0 V-340 M160 0 V-340" stroke="#5a2668" stroke-width="8"/></g>`) + op(1 - ease((u - 0.82) / 0.18), P("jesus", lerp(300, 650, u), lerp(1220, 1140, u), lerp(1.95, 1.35, u), t, { anda: "anda", cara: "feliz", olhar: 0.6 })) + P("pedro", lerp(-60, 330, ease(t / 1.1)), 1230, 2, t, { anda: t < 0.95 ? "anda" : 0, pose: t < 0.95 ? undefined : "maos", cara: "feliz", olhar: [[0, 0.7], [1.1, -0.8]] }) + P("andre", lerp(1300, 960, ease(t / 1)), 1230, 2, t, { dir: -1, anda: t < 0.9 ? "anda" : 0, cara: "feliz", olhar: [[0, 0.7], [1.2, -0.7]], k: 5 }));
  }, { tr: "desliza", som: [[0.1, "porta"], [0.6, "passos"]] }),
  N(2, 24, "e não queria que ninguém soubesse,", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1], [d, 540, 780, 1.1]]), x = lerp(170, 260, t / d);
    return quarto(c, t, { escuro: 0.45 }) + cam(c, clarao(640, 860, 620, 0.55) + P("jesus", 770, 1180, 2.2, t, { pose: "peito", cara: "feliz", olhar: -0.4 }) + g(1080, 1130, 1, mesa(120, g(0, -30, 1.3, lamparina(t)))) + P("pedro", x, 1230, 2.3, t, { pose: "m7psiu", anda: "anda", cara: "serio", olhar: S(t * 4) * 0.9 }) + P("tiago", x - 260, 1210, 2, t, { pose: "m7psiu", anda: "anda", cara: "surpresa", olhar: -S(t * 4) * 0.9, k: 5 }));
  }, { som: [[0.3, "sombra"], [1.1, "passos"]] }),
  N(2, 24, "mas não conseguiu ficar escondido.", (t, d) => {
    const c = chaves(t, [[0, 640, 720, 1.35], [d, 560, 780, 1.02]]), q = [["menina", 640, 0.15], ["menino2", 800, 0.4], ["menino", 950, 0.6]], jan = (x, w) => `<path d="M${x - w} 690 V400 Q${x} 250 ${x + w} 400 V690Z"`;
    return quarto(c, t) + cam(c, `<clipPath id="m7jan"><path d="M560 690 V400 Q790 230 1030 400 V690Z"/></clipPath>${jan(795, 235)} fill="#a9def5"/><g clip-path="url(#m7jan)">${g(0, 0, 1, P("idosa", 890, lerp(1180, 860, sai((t - 0.95) / 0.35)), 1.75, t, { pose: "acena", cara: "riso", olhar: -0.6, k: 8 }) + q.map(([p, x, i], j) => P(p, x, lerp(1160, 880, sai((t - i) / 0.3)), 1.75, t, { pose: j === 1 ? "alegria" : "acena", cara: "riso", olhar: -0.7, cima: -0.3, k: j * 3 })).join(""))}</g>${jan(795, 235)} fill="none" stroke="#6b4426" stroke-width="28"/><rect x="530" y="680" width="530" height="34" rx="12" fill="#8a5a34"/>` + P("jesus", 330, 1200, 2.3, t, { pose: [[0, "peito"], [0.9, "acena"]], cara: [[0, "feliz"], [0.8, "riso"]], olhar: [[0, 0], [0.6, 0.8]] }) + P("pedro", 960, 1290, 2.1, t, { dir: -1, pose: [[0, "m7psiu"], [0.5, "abre"]], cara: [[0, "serio"], [0.5, "surpresa"]], olhar: 0.4, cima: 0.2 }));
  }, { som: [[0.2, "estouro"], [0.5, "estouro"], [1, "risada"]] }),
  N(3, 25, "Uma mulher, cuja filha estava possuída", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.02], [d, 500, 830, 1.2]]);
    return quarto(c, t, { escuro: 1 }) + cam(c, clarao(640, 940, 520, 0.5) + g(400, 1190, 1.35, camaDela(t, { cara: "triste" })) + maeSiria(860, 1230, 2.3, t, { dir: -1, pose: [[0, "peito"], [0.9, "m7solta"]], cara: "triste", olhar: 0.8, cima: -0.5, inclina: 10 }) + g(1130, 1140, 1, mesa(110, g(0, -30, 1.3, lamparina(t, 0.8 + 0.15 * S(t * 9))))));
  }, { tr: "funde", musica: "tenso", som: [[0.2, "vento"]] }),
  N(3, 25, "por um espírito impuro,", (t, d) => {
    const u = ease(t / 0.9), c = [540, 790, lerp(1.05, 1.15, t / d)];
    return quarto(c, t, { escuro: 1, vento: 1 }) + cam(c, sombra(330, lerp(200, 640, u), 1.9, t, 0.95) + g(400, 1190, 1.35, camaDela(t, { cara: "triste" })) + maeSiria(760, 1225, 2.35, t, { dir: -1, pose: "m7solta", cara: "surpresa", olhar: 0.7, cima: [[0, -0.3], [0.7, 0.6]], balanca: 1.2, tomba: 4 })) + rajada(t, 5) + multiplica("#4a4a80", 0.25 * u);
  }, { som: [[0.1, "sombra"], [0.6, "vento"]] }),
  N(3, 25, "logo que ouviu que ele estava ali,", (t, d) => {
    const k = d * 0.45, c = chaves(t, [[0, 540, 780, 1.02], [d, 480, 780, 1.16]]);
    return rua(c, t, "tarde") + cam(c, P("idosa", lerp(1100, 800, sai(t / 0.5)), 1210, 2.2, t, { dir: -1, anda: t < 0.4 ? "corre" : 0, pose: t < 0.4 ? undefined : "aponta", cara: "riso", fala: 1, olhar: 0.6 }) + clarao(390, 720, 420 * ease((t - k) / 0.4), 0.8) + maeSiria(390, 1225, 2.45, t, { pose: [[0, "peito"], [k, "cobre"], [k + 0.6, "ora"]], cara: [[0, "triste"], [k, "surpresa"], [k + 0.5, "riso"]], olhar: [[0, 0.7], [k, 0]], cima: [[0, 0], [k + 0.2, 0.4]] }) + P("menino", 1040, 1250, 2.1, t, { dir: -1, pose: "apontaAlto", cara: "riso", olhar: 0.5, k: 3 }));
  }, { tr: "desliza", som: [[0.2, "passos"]] }),
  N(3, 25, "entrou e se lançou aos seus pés.", (t, d) => {
    const u = sai(t / (d * 0.5)), a = u > 0.93, c = chaves(t, [[0, 440, 780, 1], [d, 560, 810, 1.14]]);
    return quarto(c, t) + cam(c, `<path d="M-330 1140 V560 Q-170 410 0 560 V1140Z" fill="#ffe3a3"/><path d="M-330 1140 V560 Q-170 410 0 560 V1140" fill="none" stroke="#6b4426" stroke-width="26"/>` + clarao(-160, 850, 420, 0.6) + P("pedro", 1010, 1190, 2, t, { dir: -1, pose: "cobre", cara: "surpresa", olhar: 0.8 }) + P("jesus", 720, 1190, 2.35, t, { dir: -1, pose: [[0, "maos"], [d * 0.5, "oferece"]], cara: [[0, "surpresa"], [d * 0.5, "feliz"]], olhar: 0.8, cima: [[0, 0], [d * 0.55, -0.6]] }) + maeSiria(lerp(-260, 390, u), 1230, 2.2, t, { anda: a ? 0 : "corre", pose: a ? "ora" : undefined, ajoelha: [[d * 0.42, 0], [d * 0.6, 1]], tomba: a ? 9 : 0, cara: "triste", olhar: 0.8, cima: a ? 0.5 : 0, lagrima: 1 }));
  }, { som: [[0, "porta"], [0.2, "passos"], [1.1, "batida"]] }),
  N(4, 26, "Era uma mulher gentia,", (t, d) => rua([540, 760, lerp(1.2, 1.4, t / d)], t, "tarde") + clarao(540, 760, 760, 0.55) + g(80, 1330, 1.7, coluna(620)) + g(1010, 1330, 1.7, coluna(620)) + maeSiria(540, 1500, lerp(3.2, 3.5, ease(t / d)), t, { pose: [[0, "maos"], [0.6, "peito"]], cara: [[0, "feliz"], [1, "riso"]], olhar: [[0, -0.6], [0.8, 0.3]], cima: [[0, -0.3], [0.8, 0.3]], balanca: 0.6 }), { tr: "funde", musica: "sereno", som: [[0.1, "vento"]] }),
  N(4, 26, "de origem siro-fenícia,", (t, d) => {
    const x = 380 + t * 70, c = [540, 780, 1.03];
    return costa(c, t, "dia", { navios: [[1240 - t * 90, 0.95, "#7a3a8f"], [160, 0.5, "#2f7d74"]], casas: TIRO }) + cam(c, `<path d="M-900 1180 Q540 1160 2000 1180 V1250 H-900Z" fill="#b98a5a"/>${vezes(16, (i) => `<path d="M${-420 + i * 130} 1172 V1250" stroke="#8a5a34" stroke-width="7"/>`)}` + maeSiria(x, 1215, 2.2, t, { anda: "anda", pose: "m7leva", cara: "riso", olhar: 0.6, balanca: 0.8 }) + filha(x + 280, 1220 + salto((t * 1.4) % 1, 0, 26, 1), 2.35, t, { anda: "anda", pose: "alegria", cara: "riso", olhar: [[0, 0.6], [0.7, -0.7]] }));
  }, { tr: "luz", som: [[0.2, "agua"], [0.9, "risada"]] }),
  N(4, 26, "e lhe pedia que expulsasse", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1.05], [d, 540, 800, 1.25]]);
    return quarto(c, t) + cam(c, clarao(690, 780, 560, 0.6) + P("andre", 1040, 1190, 1.95, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.8, k: 5 }) + P("jesus", 730, 1200, 2.4, t, { dir: -1, pose: [[0, "peito"], [0.7, "oferece"]], cara: "feliz", olhar: 0.8, cima: -0.5, inclina: 7 }) + maeSiria(340, 1200, 2.35, t, { ajoelha: 1, pose: "m7roga", cara: "triste", lagrima: 1, fala: 1, olhar: 0.8, cima: 0.4, tomba: 4 + S(t * 4) * 3 }));
  }, { tr: "desliza" }),
  N(4, 26, "o demônio da sua filha.", (t, d) => {
    const s = pop(t, 0.05, 0.45), c = [540, 780, 1.03];
    return quarto(c, t) + cam(c, maeSiria(300, 1330, 2.75, t, { pose: "ora", cara: "triste", lagrima: 1, olhar: 0.6, cima: 0.7 }) + `<clipPath id="m7sonho"><rect x="-250" y="-190" width="500" height="380" rx="110"/></clipPath>` + g(765, 540, 1.02 * s, `<circle cx="-250" cy="214" r="30" fill="#fff"/><circle cx="-306" cy="268" r="17" fill="#fff"/><rect x="-270" y="-210" width="540" height="420" rx="126" fill="#fff"/><g clip-path="url(#m7sonho)"><rect x="-250" y="-190" width="500" height="380" fill="#5a5288"/>${sombra(-70 + S(t * 2) * 20, -80, 0.85, t)}${g(0, 130, 0.72, camaDela(t, { cara: "triste" }))}</g>`));
  }, { som: [[0.1, "sombra"]] }),
  N(5, 27, "Jesus lhe disse: “Deixa que primeiro", (t, d) => quarto([540, 760, 1.3], t) + clarao(500, 740, 860, 0.7) + P("jesus", 540, 1530, lerp(3.35, 3.7, ease(t / d)), t, { pose: [[0, "peito"], [0.9, "m7solta"]], cara: "feliz", fala: [[0, 0], [0.7, 1]], olhar: [[0, -0.7], [d, -0.4]], cima: -0.4, inclina: [[0, -5], [d, 5]] }), { tr: "luz" }),
  N(5, 27, "os filhos fiquem saciados,", (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1], [d, 500, 790, 1.14]]), m = (i) => t > 0.3 + i * 0.25;
    return casaDentro(c, t) + cam(c, clarao(480, 800, 640, 0.6) + P("homem", 935, 1190, 2.1, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7, cima: -0.2, mao: g(-10, 6, 0.8, cesto(g(-36, -40, 1, pao()) + g(36, -44, 1, pao()))) }) + g(-70, 0, 1, familia(t, [0, 1, 2].map((i) => ({ pose: m(i) ? "grita" : "ergue", cara: m(i) ? "riso" : "surpresa", inclina: m(i) ? S(t * 13 + i) * 5 : 0, tomba: S(t * 5 + i) * 3 })))) + g(400, 1140, 1.25, mesa(360, [-220, -10, 210].map((x, i) => g(x, -46, 1.05, m(i) ? pao(0.75) : pao(1.1))).join("") + g(110, -44, 1, peixe()) + g(-140, -50, 1, `<path d="M-34 -30 H34 L24 28 H-24Z" fill="#d98a4a"/>`))));
  }, { tr: "funde", som: [[0.3, "risada"]] }),
  N(5, 27, "pois não é bom tirar o pão dos filhos", (t, d) => {
    const c = [540, 780, lerp(1.06, 1.16, t / d)], p = S(t * 7) * 10;
    return casaDentro(c, t) + cam(c, P("menina", 180, 1230, 2.6, t, { pose: "maos", cara: "riso", olhar: 0.7, k: 4 }) + P("menino", 500, 1240, 2.9, t, { pose: "m7solta", cara: [[0, "feliz"], [1.2, "riso"]], olhar: [[0, 0.6], [1.1, 0]], cima: 0.1, tomba: p * 0.3, mao: g(-18, -6, 1.4, pao()) }) + g(900, 1245, [-1.6, 1.6], cao(t, { ...CAES[0], lambe: 1, olha: 1 })) + g(330, 1255, 1.2, mesa(260, g(-150, -46, 1.2, pao()))));
  }, { tr: "desliza", som: [[0.6, "passos"]] }),
  N(5, 27, "e jogá-lo aos cães.”", (t, d) => {
    const c = chaves(t, [[0, 540, 830, 1], [d, 540, 900, 1.2]]), s = pop(t, 0.2, 0.45);
    return casaDentro(c, t) + cam(c, g(330, 1215, 2.1, cao(t, { ...CAES[0], olha: 1 })) + g(850, 1225, [-1.7, 1.7], cao(t, { ...CAES[1], olha: 1 })) + g(640, 560, 0.95 * s, `<rect x="-170" y="-120" width="340" height="230" rx="96" fill="#fff"/><circle cx="-110" cy="146" r="24" fill="#fff"/><circle cx="-150" cy="196" r="14" fill="#fff"/>${g(0, -6, 2.1, pao(), S(t * 5) * 8)}`));
  }, { som: [[0.2, "estouro"]] }),
  N(6, 28, "Mas ela respondeu: “É verdade, Senhor;", (t, d) => {
    const c = chaves(t, [[0, 480, 780, 1], [d, 420, 790, 1.15]]);
    return quarto(c, t) + clarao(480, 740, 700, 0.6) + cam(c, P("jesus", 900, 1330, 2.6, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.8, cima: -0.2 }) + maeSiria(360, 1390, 3, t, { pose: [[0, "ora"], [0.8, "peito"]], cara: [[0, "triste"], [0.7, "feliz"], [1.4, "riso"]], fala: [[0, 0], [0.9, 1]], olhar: 0.7, cima: [[0, -0.4], [0.8, 0.4]] }));
  }, { tr: "luz" }),
  N(6, 28, "mas também os cachorrinhos, debaixo da mesa,", (t, d) => {
    const u = ease(t / (d * 0.5)), c = [540, lerp(560, 800, u), 1.02];
    return embaixo(c, t, g(250, 1180, 1.9, cao(t, { ...CAES[0], olha: 1 })) + g(790, 1205, [-1.6, 1.6], cao(t, { ...CAES[1], olha: 1 })) + g(lerp(1700, 1190, sai((t - 0.9) / 0.8)), 1190, [-1.4, 1.4], cao(t, { ...CAES[2], anda: t < 1.6, olha: 1 })) + g(-190, 1190, 1.3, cao(t, { ...CAES[1], olha: 1, k: 7 })));
  }, { tr: "sobe", som: [[0.9, "passos"]] }),
  N(6, 28, "comem das migalhas", (t, d) => {
    const c = chaves(t, [[0, 540, 900, 1.15], [d, 540, 940, 1.32]]), b = (i) => ease((t - 0.45 - i * 0.15) / 0.25);
    return embaixo(c, t, vezes(16, (i) => { const v = Math.min(1, (t + 0.35 - (i % 8) * 0.12) / 0.55); return v <= 0 ? "" : migalha(300 + (i * 71) % 520, lerp(420, 1190 + (i % 3) * 14, v * v), i); }) + g(230, 1190, 2, cao(t, { ...CAES[0], lambe: 1, baixa: b(0) * (0.75 + 0.25 * S(t * 13)) })) + g(850, 1210, [-1.75, 1.75], cao(t, { ...CAES[1], lambe: 1, baixa: b(1) * (0.75 + 0.25 * S(t * 12)) })));
  }, { som: [[0.3, "estouro"], [0.7, "risada"]] }),
  N(6, 28, "que os filhos deixam cair.”", (t, d) => {
    const c = [540, 780, lerp(1.04, 1.14, t / d)];
    return casaDentro(c, t) + cam(c, familia(t, [{ pose: "m7tapa", cara: "riso", olhar: 0.8 }, { pose: "estende", cara: [[0, "riso"], [0.8, "feliz"], [1, "riso"]], olhar: [[0, 0.5], [0.7, 0.5], [1, -0.4]], cima: -0.4, x: 0 }, { pose: "alegria", cara: "riso", olhar: 0.7, tomba: S(t * 8) * 5 }]) + vezes(14, (i) => { const v = (t * 1.3 + i / 14) % 1; return migalha(700 + S(i * 5) * 40, lerp(1010, 1240, v * v), i); }) + g(380, 1140, 1, mesa(300, g(-190, -46, 1.2, pao()) + g(20, -44, 1.1, peixe()))) + g(870, 1260, [-1.35, 1.35], cao(t, { ...CAES[0], lambe: 1, olha: 1 })) + g(1160, 1250, [-1.2, 1.2], cao(t, { ...CAES[2], olha: 1 })));
  }, { tr: "desliza", som: [[0.4, "risada"]] }),
  N(7, 29, "Então Jesus lhe disse:", (t, d) => quarto([540, 760, 1.3], t) + clarao(540, 720, 760 + 260 * ease(t / 0.6), 0.85) + raios(540, 740, 1000 * ease(t / 0.7), t, 22, 0.4) + P("jesus", 540, 1540, lerp(3.4, 3.8, ease(t / d)), t, { pose: [[0, "peito"], [0.6, "abre"]], cara: [[0, "surpresa"], [0.5, "riso"]], olhar: -0.4, cima: -0.2, inclina: [[0, 0], [0.7, -6]] }), { tr: "luz", musica: "gloria", som: [[0.2, "coro"]] }),
  N(7, 29, "“Por causa do que disseste, vai:", (t, d) => {
    const u = ease((t - 0.2) / 0.6), c = [540, 780, lerp(1.03, 1.12, t / d)];
    return quarto(c, t) + cam(c, clarao(560, 760, 760, 0.7) + P("andre", 60, 1190, 1.95, t, { pose: "maos", cara: "riso", olhar: 0.7, k: 5 }) + P("pedro", 1060, 1200, 2, t, { dir: -1, pose: "peito", cara: [[0, "surpresa"], [0.8, "riso"]], olhar: 0.7 }) + P("jesus", 370, 1195, 2.4, t, { pose: [[0, "m7leva"], [1, "aponta"]], cara: "riso", fala: 1, olhar: 0.7 }) + maeSiria(760, 1210, 2.25, t, { dir: -1, ajoelha: [[0, 1], [0.2, 1], [0.8, 0]], pose: [[0, "ora"], [0.9, "peito"]], cara: [[0, "surpresa"], [0.7, "riso"]], olhar: 0.7, cima: lerp(0.5, 0.1, u), lagrima: 1 }));
  }, {}),
  N(7, 29, "o demônio já saiu da tua filha.”", (t, d) => {
    const u = ease((t - 0.15) / 0.7), c = chaves(t, [[0, 640, 760, 1.05], [d, 480, 820, 1.18]]), l = ease((t - 0.7) / 0.6);
    return quarto(c, t, { escuro: 1 - u, vento: 1 - l }) + cam(c, sombra(lerp(330, 800, u), lerp(680, 480, u), lerp(1.7, 0.2, u), t * 2, 1 - ease((t - 0.7) / 0.3)) + feixe(800, 460, 330, 1200, 110, 330, 0.75 * l) + clarao(300, 1000, 520 * l, 0.8) + g(400, 1190, 1.35, camaDela(t, { cara: [[0, "triste"], [0.8, "surpresa"], [1.3, "riso"]] }))) + (l > 0 ? poeira(t, 22) : "");
  }, { tr: "funde", som: [[0.1, "vento"], [0.8, "coro"]] }),
  N(8, 30, "Ela voltou para casa", (t, d) => {
    const x = 330 + t * 330, c = [x + 150, 780, 1.04];
    return rua(c, t, "ouro") + cam(c, vezes(6, (i) => g(-100 + i * 420, 1110, 0.9, casaDoPorto(230, 330 + (i % 2) * 90, ["#f6ead2", "#efc9b4", "#e9d3e6"][i % 3]))) + P("idoso", 330, 1180, 1.9, t, { pose: "acena", cara: "riso", olhar: 0.7 }) + P("menino2", 900, 1190, 2, t, { pose: "alegria", cara: "riso", olhar: -0.5, k: 5 }) + maeSiria(x, 1225, 2.4, t, { anda: "corre", cara: "riso", olhar: 0.7, balanca: 1.4 }) + g(x - 330, 1250, 1.2, cao(t, { ...CAES[0], anda: 1, lambe: 1 })));
  }, { som: [[0, "passos"], [0.5, "passos"]] }),
  N(8, 30, "e encontrou a menina deitada na cama,", (t, d) => {
    const a = ease(t / 0.3), c = chaves(t, [[0, 640, 780, 1], [d, 480, 820, 1.2]]);
    return quarto(c, t) + cam(c, `<path d="M1010 1140 V520 Q1190 370 1370 520 V1140Z" fill="#fff0c0"/><path d="M1010 1140 V520 Q1190 370 1370 520 V1140" fill="none" stroke="#6b4426" stroke-width="26"/>` + feixe(1190, 700, 560, 1400, 150, 380, 0.5 * a) + clarao(360, 960, 460, 0.6) + g(380, 1190, 1.4, camaDela(t, { cara: [[0, "dorme"], [1.1, "feliz"], [1.6, "riso"]], olhar: 0.4 })) + maeSiria(lerp(1190, 850, sai((t - 0.1) / 0.8)), 1230, 2.3, t, { dir: -1, anda: t < 0.75 ? "corre" : 0, pose: t < 0.75 ? undefined : "cobre", cara: [[0, "surpresa"], [1.4, "riso"]], olhar: 0.8, cima: -0.3 }));
  }, { tr: "desliza", som: [[0, "porta"], [0.3, "passos"]] }),
  N(8, 30, "e o demônio já a tinha deixado.", (t, d) => {
    const u = sai(t / 0.5), a = u > 0.95, h = a ? salto((t - 0.5) % 0.7, 0, 36, 0.6) : 0, c = chaves(t, [[0, 540, 780, 1], [d, 540, 800, 1.22]]);
    return quarto(c, t) + cam(c, clarao(540, 820, 760, 0.85) + raios(540, 820, 900, t, 22, 0.4) + g(100, 1190, 1.2, camaDela(t, { vazia: 1 })) + maeSiria(690, 1225, 2.4, t, { dir: -1, ajoelha: 0.5, pose: "m7solta", cara: a ? "riso" : "surpresa", olhar: 0.6, cima: -0.3, inclina: a ? 9 : 0, tomba: a ? S(t * 4) * 3 : 0, lagrima: 1 }) + filha(lerp(120, 330, u), 1215 + h, 2.6, t, { anda: a ? 0 : "corre", pose: a ? "abre" : undefined, cara: "riso", olhar: 0.6, inclina: a ? 8 : 0 }) + g(970, 1250 + salto((t + 0.2) % 0.6, 0, 50, 0.5), [-1.5, 1.5], cao(t, { ...CAES[0], lambe: 1, olha: 1 })) + vezes(3, (i) => { const v = (t * 0.6 + i / 3) % 1; return op(1 - v, coracao(420 + i * 130, 560 - 260 * v, 0.65, t + i)); }));
  }, { som: [[0.3, "risada"], [0.9, "coro"]] }),
  N(9, 31, "Jesus saiu outra vez da região de Tiro", (t, d) => {
    const x = 420 + t * 70, c = [lerp(520, 640, t / d), 780, 1.02];
    return costa(c, t, "dia", { casas: TIRO }) + cam(c, maeSiria(-20, 1190, 1.9, t, { pose: "acena", cara: "riso", olhar: 0.7 }) + filha(170, 1215 + salto((t * 1.5) % 1, 0, 40, 0.8), 2.2, t, { pose: "acena", cara: "riso", olhar: 0.7 }) + g(290, 1262, 1, cao(t, { ...CAES[0] })) + P("andre", x + 40, 1190, 1.9, t, { anda: "anda", cara: "feliz", olhar: 0.6, k: 5 }) + P("jesus", x + 280, 1215, 2.15, t, { anda: "anda", pose: [[0, "acena"], [1.4, "parado"]], cara: "riso", olhar: [[0, -0.8], [1.3, -0.8], [1.8, 0.6]] }) + P("pedro", x + 540, 1200, 1.95, t, { anda: "anda", cara: "riso", olhar: 0.6 }));
  }, { musica: "caminho", som: [[0.1, "passos"], [1, "agua"]] }),
  N(9, 31, "e, passando por Sidônia,", (t, d) => {
    const x = 230 + t * 140, c = [lerp(480, 620, t / d), 760, 1.04];
    return costa(c, t, "ouro", { navios: [[1260 - t * 60, 0.95, "#c23a44"], [420, 0.8, "#7a3a8f"], [-60, 0.5, "#2f7d74"]], casas: [[-420, 240, 440, "#efc9b4"], [1420, 260, 520, "#f6ead2"]] }) + cam(c, ["tiago", "andre", "jesus", "pedro"].map((p, i) => P(p, x - 180 + i * 230, 1205 + (i % 2) * 20, p === "jesus" ? 1.95 : 1.75, t, { anda: "anda", cara: i % 2 ? "riso" : "feliz", olhar: 0.6, k: i * 2 + 1 })).join("") + pulaPeixe(900, 1080, 220, 260, t, 0.5, 0.9, 1.1)) + letras("Sidônia", 540, 420, 124, t, 0.15, OURO);
  }, { tr: "desliza", som: [[0.2, "agua"], [0.6, "passos"]] }),
  N(9, 31, "foi para o mar da Galileia,", (t, d) => {
    const c = chaves(t, [[0, 540, 940, 1.2], [d, 540, 760, 0.98]]);
    return cam(c, ceu("dia"), 0.08) + cam(c, nuvem(-60 + t * 14, 300, 1) + nuvem(740 + t * 9, 220, 0.8), 0.2) + cam(c, monte(760, 60, 1, "#a9cfa0"), 0.35) + cam(c, `<ellipse cx="540" cy="930" rx="1100" ry="170" fill="#3f9fd0"/>${vezes(16, (i) => `<path d="M${n1(-300 + sem(i) * 1700 + S(t * 1.5 + i) * 20)} ${n1(830 + sem(i + 8) * 190)} q30 -8 60 0" stroke="#fff" stroke-opacity=".6" stroke-width="5" fill="none" stroke-linecap="round"/>`)}${g(330 + t * 20, 900, 0.3, barco(t))}${g(840 - t * 14, 960, 0.38, barco(t + 1))}`, 0.7) + cam(c, `<path d="M-900 1180 Q540 1000 2000 1180 V2400 H-900Z" fill="#84c072"/>` + P("jesus", 520, 1150, 2, t, { pose: [[0, "parado"], [0.7, "abre"]], cara: "riso", olhar: 0.3, cima: 0.2 }) + vem(t, "pedro", -300, 200, 1190, 1.9, 0.1, 0.7, { pose: "ergue", cara: "riso", olhar: 0.4 }) + vem(t, "andre", -500, 850, 1190, 1.85, 0, 0.9, { pose: "aponta", cara: "riso", olhar: 0.5, k: 5 }));
  }, { tr: "sobe", som: [[0.3, "vento"], [0.9, "passaros"]] }),
  N(9, 31, "atravessando o território da Decápole.", (t, d) => {
    const x = 130 + t * 110, c = [540, 770, lerp(1, 1.08, t / d)];
    return decapole(c, t, "dia", { templo: 330 }) + cam(c, ["tiago", "andre", "jesus", "pedro"].map((p, i) => P(p, x - 120 + i * 220, 1205 + (i % 2) * 20, p === "jesus" ? 1.95 : 1.75, t, { anda: "anda", cara: p === "pedro" ? "surpresa" : "feliz", olhar: p === "pedro" ? S(t * 4) * 0.9 : 0.6, cima: p === "pedro" ? 0.6 : 0, k: i * 2 + 1 })).join("") + g(1370, 1240, [-1.2, 1.2], jumento(t))) + letras("Decápole", 540, 400, 128, t, 0.4, OURO);
  }, { tr: "desliza", som: [[0.1, "passos"], [1, "passos"]] }),
  N(10, 32, "Trouxeram-lhe um surdo que era mudo", (t, d) => {
    const x = lerp(260, 470, t / d), c = [540, 780, lerp(1.02, 1.12, t / d)];
    return decapole(c, t, "tarde", { templo: 760 }) + cam(c, P("menino2", x + 420, 1255, 2.3, t, { anda: "anda", pose: "m7solta", dir: 1, cara: "riso", olhar: -0.6, k: 7 }) + g(x + 480, 1130, 1, `<path d="M-60 -40 V40 Q0 66 60 40 V-40Z" fill="#c9563f"/><ellipse cy="-40" rx="60" ry="20" fill="#fff3da"/><path d="M-60 -30 L-30 48 L0 -20 L30 48 L60 -30" stroke="${OURO}" stroke-width="7" fill="none"/>`) + ondas(x + 480, 1090, -1, t, 3, "#fff3c0") + P("homem", x - 270, 1200, 2.15, t, { anda: "anda", pose: "m7leva", cara: "triste", olhar: 0.7, k: 2 }) + P("mulher2", x + 215, 1185, 1.95, t, { anda: "anda", pose: "acena", cara: "riso", fala: 1, olhar: -0.5, k: 6 }) + surdo(x, 1215, 2.3, t, { anda: "anda", pose: "peito", cara: "triste", olhar: [[0, 0], [0.9, -0.5], [1.7, 0.4]], cima: -0.2 }));
  }, { tr: "funde", som: [[0.2, "batida"], [0.8, "batida"], [1.4, "batida"]] }),
  N(10, 32, "e lhe pediam que pusesse a mão sobre ele.", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.12, t / d)];
    return decapole(c, t, "tarde", { templo: 100 }) + cam(c, clarao(790, 760, 520, 0.6) + P("mulher2", 20, 1190, 1.95, t, { pose: "ora", cara: "surpresa", olhar: 0.8, k: 6 }) + P("jesus", 830, 1200, 2.4, t, { dir: -1, pose: [[0, "peito"], [1.3, "oferece"]], cara: "feliz", olhar: 0.8 }) + P("homem", 210, 1225, 2.2, t, { pose: [[0, "m7roga"], [1, "aponta"], [1.8, "m7roga"]], cara: "surpresa", fala: 1, olhar: 0.8, k: 2, tomba: 5 }) + surdo(490, 1235, 2.2, t, { pose: "m7sono", cara: [[0, "triste"], [1.4, "surpresa"]], olhar: [[0, 0], [1.2, 0.8]], cima: [[0, -0.5], [1.3, 0.2]] }));
  }, { tr: "desliza" }),
  N(11, 33, "Jesus o tirou do meio da multidão", (t, d) => {
    const x = 320 + t * 105, c = [lerp(480, 620, t / d), 780, 1.05];
    return decapole(c, t, "tarde") + cam(c, [["idosa", -160], ["homem", 30], ["mulher2", 200], ["idoso", -330], ["menino2", 330]].map(([p, q], i) => P(p, q, 1170 + (i % 2) * 24, TIPOS[p].crianca ? 2 : 1.8, t, { pose: i % 2 ? "peito" : "cobre", cara: "surpresa", olhar: 0.8, k: i * 2 })).join("") + surdo(x, 1225, 2.2, t, { anda: "anda", pose: "m7leva", cara: [[0, "surpresa"], [1, "feliz"]], olhar: 0.7 }) + P("jesus", x + 370, 1215, 2.35, t, { anda: "anda", pose: "parado", cara: "feliz", olhar: [[0, -0.8], [d, -0.3]] }) + `<circle cx="${n1(x + 290)}" cy="1016" r="33" fill="${PELE[1]}"/><circle cx="${n1(x + 304)}" cy="1010" r="26" fill="${PELE[0]}"/>`);
  }, { musica: "sereno", som: [[0.1, "passos"], [0.9, "passos"]] }),
  N(11, 33, "e, levando-o à parte,", (t, d) => {
    const x = lerp(330, 520, t / d), c = [540, 780, lerp(0.98, 1.06, t / d)];
    return recanto(c, t) + folhas(t, 5) + cam(c, surdo(x - 130, 1190, 1.7, t, { anda: "anda", cara: "feliz", olhar: 0.7, cima: 0.2 }) + P("jesus", x + 130, 1190, 1.85, t, { anda: "anda", pose: "m7leva", dir: 1, cara: "riso", olhar: -0.6 }) + g(930, 1240, [-1.2, 1.2], ovelha(t))) + g(lerp(200, 900, t / d), 560 + S(t * 4) * 30, 1, borboleta(t));
  }, { tr: "funde", som: [[0.3, "passaros"]] }),
  N(11, 33, "colocou os dedos nos seus ouvidos;", (t, d) => {
    const u = ease((t - 0.25) / 0.65), q = lerp(420, 0, u), y = 760, dedo = (l) => g(540 + l * (238 + q), y + 14, [l, 1], `<path d="M60 26 L900 300" stroke="${l < 0 ? "#b5332f" : "#f7f1e6"}" stroke-width="150" stroke-linecap="round"/><path d="M60 26 L140 52" stroke="${PELE[0]}" stroke-width="82" stroke-linecap="round"/><circle cx="52" cy="20" r="52" fill="${PELE[0]}"/><path d="M44 -8 L-14 -10" stroke="${PELE[0]}" stroke-width="34" stroke-linecap="round"/><path d="M36 34 q-22 4 -26 24 M56 48 q-18 6 -20 24" stroke="#dca880" stroke-width="7" fill="none" stroke-linecap="round"/>`);
    return recanto([540, 720, 1.5], t) + clarao(540, 760, 760, 0.45 + 0.35 * u) + surdo(540, 1560, 3.7, t * 0.6, { pose: "m7sono", cara: [[0, "surpresa"], [0.7, "feliz"], [1.4, "dorme"]], olhar: 0, inclina: 0 }) + dedo(-1) + dedo(1);
  }, { som: [[0.4, "vento"]] }),
  N(12, 33, "depois cuspiu e com a sua saliva", (t, d) => {
    const c = chaves(t, [[0, 520, 780, 1.02], [d, 540, 780, 1.1]]);
    return recanto(c, t) + folhas(t, 5) + cam(c, clarao(400, 760, 560, 0.6) + P("jesus", 330, 1230, 2.6, t, { pose: [[0, "peito"], [0.35, "m7psiu"], [1.4, "lampada"]], cara: "feliz", olhar: [[0, 0.5], [0.4, -0.4], [1.4, 0.7]], cima: [[0, 0], [0.4, -0.5], [1.4, 0]] }) + surdo(800, 1235, 2.4, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.8 }) + (t > 1.5 ? clarao(330 + 92 * 2.6, 1230 - 156 * 2.6, 90, 0.9) : ""));
  }, { tr: "desliza" }),
  N(12, 33, "tocou-lhe a língua.", (t, d) => {
    const u = ease(t / 0.55), c = [540, 780, lerp(1.05, 1.22, t / d)];
    return recanto(c, t) + cam(c, clarao(690, 760, 620 * u, 0.85) + surdo(760, 1260, 2.7, t * 0.7, { dir: -1, pose: "m7sono", cara: [[0, "surpresa"], [d * 0.7, "dorme"]], olhar: 0.35, inclina: 0 }) + P("jesus", 270, 1260, 2.8, t * 0.7, { pose: [[0, "peito"], [0.1, "m7toca"]], cara: "feliz", olhar: 0.8 }));
  }, { som: [[0.4, "coro"]] }),
  N(13, 34, "Levantou os olhos para o céu,", (t, d) => {
    const u = ease((t - 0.3) / 0.8);
    return cam([540, 700 - 60 * u, 1.1], ceu("ouro"), 0.2) + cam([540, 700, 1.1], nuvem(-160 - 180 * u, 420, 1.8, 0.95) + nuvem(700 + 200 * u, 400, 1.7, 0.95), 0.6) + folhas(t, 5) + feixe(540, -100, 540, 1500, 160 * u + 20, 420, 0.75 * u) + clarao(540, 240, 620 * u, 0.9) + P("jesus", 540, 1520, lerp(3.4, 3.6, u), t, { pose: [[0, "parado"], [0.5, "abre"]], cara: "feliz", olhar: [[0, 0.6], [0.7, 0]], cima: [[0, 0], [0.9, 0.85]] });
  }, { tr: "luz", som: [[0.3, "vento"], [0.7, "coro"]] }),
  N(13, 34, "deu um suspiro", (t, d) => {
    const u = ease(t / 0.6), v = ease((t - 0.6) / 0.6);
    return recanto([540, 720, 1.45], t, "ouro") + folhas(t * 1.4, 9) + clarao(540, 700, 820, 0.7) + P("jesus", 540, 1530 - 26 * u + 40 * v, 3.6, t, { pose: "peito", cara: "dorme", cima: 0.5, inclina: 4 * u - 6 * v }) + vezes(6, (i) => { const q = cl((t - 0.55 - i * 0.07) / 0.9); return q <= 0 || q >= 1 ? "" : `<path d="M${n1(600 + q * 560)} ${n1(790 + i * 26 - q * 60)} q60 -30 120 0 t120 0" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" opacity="${(0.75 * (1 - q)).toFixed(2)}"/>`; });
  }, { som: [[0.5, "vento"]] }),
  N(13, 34, "e lhe disse: “Efatá”,", (t, d) => {
    const k = d * 0.42, u = sai((t - k) / 0.5), [a, b] = treme(t, t > k ? 9 * cl(1 - (t - k) * 2.4) : 0), c = [540, 780, lerp(1, 1.08, t / d)];
    return `<g transform="translate(${n1(a)} ${n1(b)})">` + recanto(c, t, "ouro") + cam(c, clarao(420, 780, 900 * u, 1) + raios(420, 780, 1300 * u, t, 28, 0.6) + P("jesus", 350, 1210, 2.45, t, { pose: [[0, "peito"], [k, "estende"]], cara: [[0, "feliz"], [k, "riso"]], fala: [[0, 0], [k, 2]], olhar: 0.7 }) + surdo(830, 1225, 2.3, t, { dir: -1, pose: [[0, "maos"], [k + 0.1, "m7ouvidos"]], cara: "surpresa", olhar: 0.7, cima: 0.1, tomba: -4 * u }) + faiscas(600, 760, t, k, 22, 520)) + "</g>" + letras("Efatá", 540, 345, 200, t, k, OURO, 0.04);
  }, { tr: "luz", musica: "gloria", som: [[0.8, "explosao"]] }),
  N(13, 34, "que quer dizer: “Abre-te!”", (t, d) => {
    const k = d * 0.38, u = ease((t - k) / 0.6), c = chaves(t, [[0, 540, 760, 1.15], [d, 540, 760, 1]]);
    return ret("#6b4426") + cam(c, `<rect x="-900" y="-300" width="2900" height="1500" fill="#a57b52"/>${vezes(30, (i) => `<rect x="${-840 + (i % 6) * 480 + (Math.floor(i / 6) % 2) * 220}" y="${160 + Math.floor(i / 6) * 210}" width="400" height="150" rx="20" fill="#000" opacity=".06"/>`)}<clipPath id="m7porta"><path d="M150 1160 V560 Q540 200 930 560 V1160Z"/></clipPath><g clip-path="url(#m7porta)">${ceu("ouro")}${raios(540, 700, 1100, t, 26, 0.6)}${clarao(540, 700, 760, 1)}${monte(1000, 40, 1, "#8fbf6b")}${bando(300 + t * 160, 560, t, 5, "#fff")}</g><path d="M150 1160 V560 Q540 200 930 560 V1160" fill="none" stroke="#5c3b22" stroke-width="40"/>${[-1, 1].map((l) => `<g transform="translate(${540 + l * 390} 0) scale(${(-l * (1 - 0.86 * u)).toFixed(3)} 1)"><path d="M0 1160 V560 Q180 388 390 380 V1160Z" fill="#8a5a34"/><path d="M90 1160 V500 M200 1160 V430 M310 1160 V396" stroke="#6b4426" stroke-width="10"/><path d="M0 700 H390 M0 980 H390" stroke="${OURO}" stroke-width="16"/><circle cx="346" cy="840" r="22" fill="${OURO}"/></g>`).join("")}<rect x="-900" y="1160" width="2900" height="1300" fill="#7d5a3a"/>`) + feixe(540, 900, 540, 1700, 40 + 340 * u, 700 * u, 0.6 * u) + clarao(540, 760, 900 * u, 0.7) + letras("Abre-te!", 540, 640, 170, t, k + 0.25, "#fff", 0.04);
  }, { tr: "funde", som: [[0.75, "porta"], [1, "coro"]] }),
  N(14, 35, "No mesmo instante, os seus ouvidos se abriram,", (t, d) => {
    const k = 0.5, u = ease((t - k) / 0.4);
    return recanto([540, 720, 1.4], t) + clarao(540, 760, 900 * u, 0.8) + ondas(400, 780, -1, t, 4, OURO2) + ondas(680, 780, 1, t, 4, OURO2) + surdo(540, 1560, 3.6, t, { pose: [[0, "m7ouvidos"], [1.6, "alegria"]], cara: [[0, "dorme"], [k, "surpresa"], [1.5, "riso"]], olhar: [[0, 0], [1, -0.8], [1.8, 0.8]], cima: 0.2 }) + g(lerp(-400, 100, sai((t - k) / 0.7)), 480 + S(t * 5) * 14, 1.2, ave(t, "#ffd35c")) + nota(lerp(300, 200, u), 620 - 60 * u, 0.9 * pop(t, 0.9), "#7a3a8f", S(t * 5) * 10) + nota(930, 560 + S(t * 4) * 14, 1.1 * pop(t, 1.2), "#2f7d74", S(t * 5 + 1) * 10);
  }, { tr: "luz", som: [[0.4, "passaros"], [1.2, "passaros"]] }),
  N(14, 35, "a sua língua se soltou,", (t, d) => {
    const h = d * 0.5, v = Math.max(0, t - h), p = cl(t / h) * 14, c = [540, 780, lerp(1.04, 1.12, t / d)];
    return ceu("ouro") + clarao(540, 740, 760 + 300 * cl(v * 2), 0.8) + raios(540, 740, 1200, t, 26, 0.35 + 0.25 * cl(v * 2)) + cam(c, `<path d="M-900 1130 Q540 1080 2000 1130 V2400 H-900Z" fill="#8fbf6b"/>` + surdo(540, 1220, 2.5, t, { pose: [[0, "m7tapa"], [h, "abre"]], cara: [[0, "surpresa"], [h, "riso"]], fala: [[0, 0], [h, 2]], cima: [[0, 0], [h, 0.4]] }) + (v ? vezes(12, (i) => { const a = (i / 12) * 2 * PI; return `<path d="M${n1(540 + C(a) * (120 + v * 700))} ${n1(700 + S(a) * (100 + v * 600))} q20 -30 40 0 t40 0" stroke="${["#c23a5a", "#7a3a8f", "#2f7d74"][i % 3]}" stroke-width="15" fill="none" stroke-linecap="round" opacity="${cl(1.2 - v).toFixed(2)}"/>`; }) : `<path d="M${n1(240 - p * 6)} 850 Q430 ${n1(790 - p)} 500 820 Q600 880 570 790 Q520 740 500 830 Q520 910 600 850 Q680 800 ${n1(850 + p * 6)} 850" stroke="#c23a5a" stroke-width="30" fill="none" stroke-linecap="round"/>`));
  }, { som: [[0.75, "estouro"], [0.9, "risada"]] }),
  N(14, 35, "e ele começou a falar sem dificuldade.", (t, d) => {
    const c = [540, 780, lerp(1, 1.08, t / d)], cs = ["#c23a5a", "#7a3a8f", "#2f7d74", "#d98a3a"];
    return recanto(c, t) + cam(c, surdo(480, 1200, 2.4, t, { pose: "prega", cara: "riso", fala: 2, olhar: S(t * 4.5) * 0.9, tomba: S(t * 6) * 4 }) + P("jesus", 900, 1190, 2.2, t, { dir: -1, pose: "m7roga", cara: "riso", olhar: 0.7 }) + g(130, 1250, 1.6, ovelha(t), S(t * 3) * 3) + g(700, 1262, [-1.2, 1.2], galinha(t, 0, { susto: 1 }))) + vezes(5, (i) => { const u = (t * 0.75 + i / 5) % 1, x = 420 + S(i * 2.4) * 380, y = 470 - 220 * u; return op(S(u * PI), g(x, y, 0.45 + 0.4 * u, `<rect x="-150" y="-84" width="300" height="168" rx="74" fill="#fff"/><path d="M-90 70 L-130 130 L-30 80Z" fill="#fff"/><path d="M-90 0 q22 -44 45 0 t45 0 t45 0 t45 0" stroke="${cs[i % 4]}" stroke-width="18" fill="none" stroke-linecap="round"/>`)); });
  }, { tr: "desliza", som: [[0.2, "estouro"], [0.8, "estouro"], [1.4, "risada"]] }),
  N(15, 36, "Jesus lhes ordenou que não contassem", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1], [d, 540, 780, 1.14]]);
    return decapole(c, t, "tarde", { templo: 830 }) + cam(c, P("jesus", 540, 1180, 2.4, t, { pose: [[0, "abre"], [0.7, "m7psiu"]], cara: "feliz", olhar: [[0, -0.6], [1, 0.6], [1.8, -0.2]] }) + [["mulher2", 60, 1, 6], ["homem", 240, 1, 2], ["idosa", 1030, -1, 8]].map(([p, x, e, k], i) => P(p, x, 1220 + (i % 2) * 24, 2, t, { dir: e, pose: [[0, "peito"], [1.1 + i * 0.12, "m7tapa"]], cara: [[0, "riso"], [1.1, "surpresa"]], olhar: 0.7, k })).join("") + surdo(850, 1240, 2.05, t, { dir: -1, pose: [[0, "maos"], [1.2, "m7tapa"]], cara: [[0, "riso"], [1.1, "surpresa"]], olhar: 0.7 }));
  }, { tr: "funde" }),
  N(15, 36, "isso a ninguém.", (t, d) => {
    const c = [540, 780, lerp(1.1, 1.2, t / d)], i = 1 + 0.16 * ease((t - 0.3) / 0.8);
    return decapole(c, t, "tarde") + cam(c, P("mulher2", 160, 1330, 2.7, t, { pose: "m7tapa", cara: "surpresa", olhar: [[0, 0], [0.7, 0.8]], cima: S(t * 9) * 0.3, k: 6 }) + P("homem", 930, 1330, 2.7, t, { dir: -1, pose: "m7tapa", cara: "surpresa", olhar: [[0, 0], [0.6, 0.8]], cima: S(t * 9 + 1) * 0.3, k: 2 }) + g(545 + S(t * 30) * 4 * i, 1300, [i, 1], P("menino2", 0, 0, 3.4, t, { pose: "m7tapa", cara: "surpresa", olhar: S(t * 7) * 0.8, k: 7 })));
  }, { som: [[0.6, "risada"]] }),
  N(15, 36, "Mas, quanto mais ele o proibia,", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1.04], [d, 540, 780, 1.12]]), q = (x, y, i) => vezes(3, (j) => { const u = (t * 1.3 + j / 3 + i * 0.3) % 1; return op(1 - u, `<path d="M${n1(x + u * 60)} ${n1(y - u * 50)} q14 -18 0 -38" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/>`); });
    return decapole(c, t, "tarde", { templo: 100 }) + cam(c, P("mulher2", 110, 1180, 2, t, { pose: "m7psiu", fala: 1, cara: "riso", olhar: -0.7, tomba: -8, k: 6 }) + P("idosa", -230, 1190, 2, t, { pose: "m7ouvidos", cara: "surpresa", olhar: 0.7, tomba: 6, k: 8 }) + P("jesus", 480, 1200, 2.4, t, { pose: "nega", cara: "feliz", olhar: [[0, 0.7], [1, 0.7], [1.5, -0.7]] }) + P("homem", 780, 1220, 2.1, t, { dir: -1, pose: "m7tapa", cara: "surpresa", olhar: 0.7, k: 2 }) + P("menino2", 965, 1250, 2.3, t, { pose: "m7psiu", fala: 1, cara: "riso", olhar: 0.8, tomba: 7, k: 7 }) + P("idoso", 1270, 1200, 1.95, t, { dir: -1, pose: "m7ouvidos", cara: "surpresa", olhar: 0.7, k: 3 }) + q(150, 740, 0) + q(1040, 880, 1));
  }, { tr: "desliza" }),
  N(15, 36, "mais eles o espalhavam.", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1.25], [d, 540, 740, 0.96]]);
    return aldeia(c, t, "ouro", 0.6) + cam(c, vezes(7, (i) => { const s = pop(t, 0.1 + i * 0.17, 0.4), x = -330 + ((i * 3) % 7) * 300, y = 640 - (i % 3) * 110; return g(x, y, 0.75 * s, `<rect x="-130" y="-100" width="260" height="190" rx="76" fill="#fff"/><path d="M-40 76 L-70 140 L30 84Z" fill="#fff"/>${i % 2 ? `<path d="M0 44 C-52 6 -34 -40 0 -14 C34 -40 52 6 0 44Z" fill="#ff7272"/>` : `<path d="M-60 0 q18 -36 36 0 t36 0 t36 0" stroke="#7a3a8f" stroke-width="17" fill="none" stroke-linecap="round"/>`}`); }) + P("menino2", 60 + t * 460, 1230, 2.3, t, { anda: "corre", pose: "grita", cara: "riso", fala: 2, olhar: 0.6, k: 7 }) + surdo(-260 + t * 420, 1200, 2.2, t, { anda: "corre", pose: "alegria", cara: "riso", fala: 2, olhar: 0.6 }) + P("mulher2", 930, 1190, 2, t, { dir: -1, pose: "acena", cara: "riso", fala: 1, olhar: 0.7, k: 6 }) + g(1240, 1240, [-1.3, 1.3], galinha(t, 0, { corre: 1, susto: 1 })));
  }, { som: [[0.1, "estouro"], [0.4, "estouro"], [0.8, "risada"]] }),
  N(16, 37, "E ficavam cada vez mais admirados, dizendo:", (t, d) => {
    const c = chaves(t, [[0, 300, 780, 1.2], [d * 0.7, 800, 780, 1.2], [d, 540, 770, 1]]);
    return decapole(c, t, "ouro", { templo: 500 }) + cam(c, [["idosa", -160, 1.95], ["homem", 60, 2.05], ["mulher2", 290, 2.1], ["idoso", 760, 2.1], ["mulher", 980, 2.05], ["homem2", 1200, 1.95]].map(([p, x, s], i) => { const q = 0.15 + i * 0.3; return P(p, x, 1200 + (i % 2) * 24, s, t, { dir: i < 3 ? 1 : -1, pose: [[0, "peito"], [q, "cobre"], [q + 0.7, "alegria"]], cara: [[0, "feliz"], [q, "surpresa"], [q + 0.7, "riso"]], olhar: 0.5, cima: 0.3, k: i * 2 }); }).join("") + P("menina", 525, 1250 + salto((t * 1.6) % 1, 0, 50, 0.9), 2.4, t, { pose: "alegria", cara: "riso", cima: 0.5, k: 4 }));
  }, { tr: "funde", som: [[0.5, "risada"]] }),
  N(16, 37, "“Ele fez bem todas as coisas:", (t, d) => {
    const u = sai(t / 0.8), c = [540, 770, lerp(1, 1.1, t / d)];
    return recanto(c, t, "ouro") + clarao(540, 740, 900 * u, 0.9) + raios(540, 740, 1300 * u, t, 28, 0.5) + cam(c, vezes(9, (i) => g(-420 + i * 240, 1290 + (i % 2) * 30, 1.5 * pop(t, 0.2 + i * 0.07, 0.5), flor(t, i, ["#ff8fa6", "#fff1a0", "#b9a2ff", "#fff"][i % 4]))) + P("jesus", 540, 1200, 2.5, t, { pose: [[0, "maos"], [0.5, "abre"]], cara: "riso", olhar: S(t * 2) * 0.5 }) + P("menina", 170, 1250, 2.4, t, { pose: "alegria", cara: "riso", olhar: 0.7, cima: 0.4, k: 4 }) + P("menino2", 920, 1250, 2.4, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7, cima: 0.4, k: 7 }) + g(-190, 1250, 1.5, ovelha(t)) + g(1260, 1240, [-1.4, 1.4], ovelha(t, 2))) + bando(160 + t * 260, 380, t, 5, "#fff");
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  N(16, 37, "fez os surdos ouvirem", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.1, t / d)];
    return recanto(c, t) + cam(c, P("menina2", 210, 1240, 2.5, t, { pose: "m7roga", cara: "feliz", olhar: 0.6, k: 5, mao: `<path d="M-80 -26 L70 18" stroke="#8a5a34" stroke-width="20" stroke-linecap="round"/><path d="M-40 -14 h2 M-10 -6 h2 M20 2 h2" stroke="#3a2414" stroke-width="9" stroke-linecap="round"/>` }) + surdo(740, 1215 + salto((t * 1.7) % 1, 0, 34, 0.9), 2.4, t, { dir: -1, pose: [[0, "m7ouvidos"], [0.8, "alegria"]], cara: "riso", olhar: 0.7, tomba: S(t * 7) * 9 }) + g(1080, 1250, [-1.3, 1.3], ovelha(t * 2))) + vezes(5, (i) => { const u = (t * 0.55 + i / 5) % 1; return op(S(u * PI), nota(lerp(330, 560, u), 760 - 200 * S(u * PI) - i * 14, 0.8, ["#c23a5a", "#7a3a8f", "#2f7d74"][i % 3], S(t * 6 + i) * 14)); });
  }, { tr: "desliza", som: [[0.2, "passaros"], [0.8, "risada"]] }),
  N(16, 37, "e os mudos falarem.”", (t, d) => {
    const c = chaves(t, [[0, 540, 790, 1.12], [d, 540, 770, 1]]), b = S(t * 5) * 6;
    return decapole(c, t, "ouro", { templo: 180 }) + cam(c, clarao(560, 760, 800, 0.8) + raios(560, 760, 1000, t, 24, 0.35) + P("jesus", 775, 1190, 2.4, t, { dir: -1, pose: "abre", cara: "riso", olhar: 0.6 }) + P("homem", 60, 1210, 2.1, t, { pose: "alegria", cara: "riso", fala: 1, tomba: b, olhar: 0.6, k: 2 }) + surdo(370, 1225, 2.35, t, { pose: "alegria", cara: "riso", fala: 2, tomba: b, olhar: 0.5, cima: 0.3 }) + P("mulher2", 1060, 1205, 2, t, { dir: -1, pose: "alegria", cara: "riso", fala: 1, tomba: -b, olhar: 0.6, k: 6 }) + P("menino2", 560, 1290 + salto((t * 1.6) % 1, 0, 40, 0.9), 2.1, t, { pose: "alegria", cara: "riso", fala: 1, cima: 0.3, k: 7 }));
  }, { tr: "luz", som: [[0.2, "coro"], [0.6, "risada"]] }),
];
