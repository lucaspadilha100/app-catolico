// inclui: sexta1-noite.js
const servo = (i, x, y, s, t, o = {}) => (i === 2 ? P("homem2", x, y, s, t, { k: 5, cara: "serio", ...o, roupa: { tunica: "#8a8f7a", manto: "#6b5a7a", pele: 0, cabelo: "#7a4a22" } }) : guarda(i, x, y, s, t, o));
const mudo1 = (n, ref, mudo, d, o = {}) => ({ n, f: `m${n}`, ref, t: "", mudo, limpo: 1, tr: "funde", d, ...o });
// a galeria de perto, com a aurora entrando
const galeria = (t, a = 0.6) => ret("#3b3866") + op(a, `<rect x="-900" y="-300" width="2900" height="2700" fill="#a8809a"/>`) + vezes(7, (i) => { const x = -840 + i * 460; return `<path d="M${x - 170} 1300 V520 Q${x} 230 ${x + 170} 520 V1300Z" fill="url(#ceu-madrugada)"/><path d="M${x - 170} 1300 V520 Q${x} 230 ${x + 170} 520 V1300" fill="none" stroke="#6f6394" stroke-width="30"/><rect x="${x + 200}" y="-300" width="60" height="1700" fill="#8378a8"/><rect x="${x + 236}" y="-300" width="24" height="1700" fill="#000" opacity=".14"/>`; });
const cenaLembrada = (t) => cenaculo([540, 740, 1.2], t) + clarao(540, 760, 900, 0.6);

const planos = [
  S1(44, 44, "Lc 22,55", "Acenderam uma fogueira no meio do pátio", (t, d) => {
    const c = chaves(t, [[0, 600, 640, 1], [d, 500, 800, 1.1]]), u = ease((t - 0.3) / 1.3);
    return patio1(c, t, { lua: [180, 260, 56], dentro: vultoAlto(t, 720, 0.55) }) + cam(c, clarao(500, 1040, 560 * u, 0.6) + servo(0, 250, 1200, 1.85, t, { ajoelha: 1, pose: "estende", olhar: 0.7, cima: -0.5 }) + servo(1, 790, 1190, 1.8, t, { dir: -1, anda: t < 1 ? "anda" : 0, pose: "maos", olhar: 0.6 }) + g(500, 1130, 0.25 + 0.7 * u, fogueira(t)));
  }, { tr: "funde", musica: "noite", som: [[0.3, "vento"]] }),
  S1(45, 44, "Lc 22,55", "e sentaram-se todos em volta,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), q = (i) => ease((t - i * 0.15) / 0.8);
    return patio1(c, t, { dentro: vultoAlto(t) }) + cam(c, brasa(t, 540, 1060, 0.5) + [[0, 130, 1], [4, 940, -1], [2, 1130, -1], [1, -60, 1]].map(([k, x, l], i) => servo(k, x, 1200 + (i % 2) * 16, 1.85, t, { dir: l, ajoelha: q(i), pose: "maos", olhar: 0.7, cima: -0.2 })).join("") + g(540, 1110, 0.95, fogueira(t)));
  }),
  S1(46, 44, "Lc 22,55", "e Pedro estava no meio deles.", (t, d) => perto1(t, { x: 460 }) + brasa(t, 760, 1050, 0.6) + servo(1, 1010, 1330, 2.2, t, { dir: -1, pose: "maos", olhar: 0.6 }) + servo(0, -30, 1330, 2.2, t, { pose: "maos", olhar: 0.6 }) + pedro(480, 1430, lerp(2.7, 2.85, t / d), t, { pose: "abraca", olhar: [[0, 0.6], [1, 0.4]], cima: [[0, -0.4], [1, 0.8]] }) + g(840, 1180, 0.9, fogueira(t)), { pausa: 0.5 }),
  S1(47, 47, "Lc 22,56", "Uma criada, vendo-o sentado junto ao fogo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease(t / 1.6);
    return patio1(c, t) + cam(c, brasa(t, 480, 1080, 0.5) + pedro(250, 1200, 2.05, t, { ajoelha: 1, pose: "estende", olhar: 0.5, cima: -0.4 }) + g(520, 1110, 0.9, fogueira(t)) + criada(lerp(1080, 830, u), 1225, 2.1, t, { dir: -1, anda: u < 0.96 ? "anda" : 0, pose: "lampada", cara: [[0, "feliz"], [1.7, "surpresa"]], olhar: 0.8, mao: g(0, -12, 0.75, lamparina(t)) }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  S1(48, 47, "Lc 22,56", "olhou bem para ele e disse:", (t, d) => perto1(t) + brasa(t, 200, 1100, 0.6) + criada(560, 1450, lerp(2.9, 3.15, ease(t / d)), t, { k: 1, dir: -1, pose: [[0, "queixo"], [1.1, "maos"]], cara: "surpresa", fala: [[0, 0], [1.2, 1]], olhar: 0.7, tomba: 3 })),
  S1(49, 47, "Lc 22,56", "“Este também estava com aquele homem.”", (t, d) => {
    const c = zum(t, d, 1.04, 1.1);
    return perto1(t) + cam(c, brasa(t, 560, 1150, 0.6) + pedro(260, 1330, 2.5, t, { pose: [[0, "maos"], [0.7, "peito"]], cara: "surpresa", olhar: [[0, 0.7], [1.3, -0.6]] }) + servo(0, 1090, 1290, 2.1, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + criada(780, 1320, 2.4, t, { dir: -1, pose: "estende", fala: 1, cara: "serio", olhar: 0.7 }));
  }),
  S1(50, 50, "Lc 22,57", "Mas Pedro negou, dizendo:", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return patio1(c, t, { dentro: vultoAlto(t) }) + cam(c, brasa(t, 600, 1100, 0.5) + servo(0, 1000, 1210, 1.9, t, { dir: -1, pose: "maos", olhar: 0.7 }) + criada(720, 1235, 2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + pedro(300, 1250, 2.2, t, { pose: [[0, "peito"], [0.5, "nega"]], fala: [[0, 0], [0.8, 1]], olhar: [[0, 0.6], [0.7, -0.6]] }));
  }),
  S1(51, 50, "Lc 22,57", "“Mulher, eu não o conheço.”", (t, d) => perto1(t) + brasa(t, 900, 1100, 0.5) + pedro(540, 1480, lerp(3.1, 3.3, ease(t / d)), t, { pose: [[0, "nega"], [1.6, "abraca"]], fala: [[0, 1], [d - 0.6, 0]], olhar: [[0, 0.5], [0.9, -0.6], [1.8, 0]], cima: [[0, 0], [1.8, -0.7]] }), { pausa: 0.8 }),
  S1(52, 52, "Lc 22,58", "Pouco depois, um outro o viu e disse:", (t, d) => {
    const c = zum(t, d, 1, 1.09), u = ease(t / 1.4);
    return patio1(c, t, { lua: [420, 260, 56], dentro: vultoAlto(t) }) + cam(c, brasa(t, 760, 1100, 0.4) + g(820, 1120, 0.7, fogueira(t)) + servo(2, lerp(1200, 690, u), 1235, 2.05, t, { dir: -1, anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "queixo", fala: [[0, 0], [2, 1]], olhar: 0.7 }) + pedro(240, 1250, 2.15, t, { dir: -1, pose: "abraca", olhar: [[0, 0.4], [1.8, -0.7]] }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  S1(53, 52, "Lc 22,58", "“Tu também és um deles.”", (t, d) => perto1(t, { x: 700 }) + brasa(t, 160, 1100, 0.5) + servo(2, 560, 1460, lerp(2.9, 3.05, ease(t / d)), t, { dir: -1, pose: "oferece", fala: 1, olhar: 0.7 })),
  S1(54, 54, "Lc 22,58", "Pedro respondeu: “Homem, não sou.”", (t, d) => {
    const u = ease(t / d);
    return perto1(t, { x: 420 }) + multiplica("#5a5490", 0.3) + clarao(840, 1000, 560, 0.45) + pedro(500, 1480, lerp(3, 3.2, u), t, { pose: [[0, "maos"], [1.2, "nega"], [2.4, "abraca"]], fala: [[0, 0], [1.4, 1], [d - 0.5, 0]], olhar: [[0, 0.6], [1.3, -0.5], [2.4, 0]], cima: [[0, 0], [2.4, -0.7]], inclina: S(t * 6) * 2 });
  }, { pausa: 0.8 }),
  S1(55, 55, "Lc 22,59", "Passada mais ou menos uma hora,", (t, d) => {
    const u = t / d, c = [540, lerp(640, 760, u), lerp(1.12, 1.02, u)];
    return patio1(c, t * 1, { claro: 0.25 * u, lua: [lerp(300, -20, u), lerp(230, 330, u), 56], dentro: vultoAlto(t, 720, 0.55) }) + cam(c, clarao(500, 1080, lerp(420, 260, u), 0.5) + servo(0, 860, 1200, 1.75, t, { dir: -1, ajoelha: 1, pose: "maos", cara: "dorme", inclina: -7, cima: -0.6 }) + servo(4, 1080, 1210, 1.75, t, { dir: -1, ajoelha: 1, pose: "maos", cara: "dorme", inclina: 6 }) + pedro(210, 1220, 1.95, t, { ajoelha: 1, pose: "abraca", olhar: 0.6, cima: [[0, -0.6], [1, 0.8]] }) + g(520, 1125, lerp(0.7, 0.42, u), fogueira(t)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  S1(56, 55, "Lc 22,59", "outro afirmava o mesmo, dizendo:", (t, d) => {
    const c = zum(t, d, 1.04, 1.1);
    return patio1([540, 780, 1.15], t, { claro: 0.3 }) + cam(c, brasa(t, 540, 1150, 0.35) + pedro(240, 1300, 2.35, t, { pose: "abraca", olhar: 0.7 }) + servo(1, 1090, 1280, 2.15, t, { dir: -1, pose: "maos", olhar: 0.7 }) + servo(4, 770, 1310, 2.35, t, { dir: -1, pose: [[0, "maos"], [0.8, "acolhe"]], fala: [[0, 0], [1, 1]], olhar: 0.7 }));
  }),
  S1(57, 55, "Lc 22,59", "“Certamente este também estava com ele,", (t, d) => perto1(t, { x: 640, claro: 0.3 }) + brasa(t, 200, 1100, 0.4) + servo(4, 580, 1470, lerp(2.95, 3.1, ease(t / d)), t, { dir: -1, pose: "estende", fala: 1, olhar: 0.7 })),
  S1(58, 55, "Lc 22,59", "pois também é galileu.”", (t, d) => perto1(t, { x: 440, claro: 0.35 }) + brasa(t, 540, 1100, 0.35) + pedro(300, 1400, 2.55, t, { pose: "peito", cara: "surpresa", olhar: [[0, 0.7], [0.9, -0.3]], cima: 0.3 }) + servo(4, 850, 1390, 2.5, t, { dir: -1, pose: "maos", fala: 1, olhar: 0.7 }) + sonho(600, 440, 0.84 * pop(t, 0.2, 0.4), "s1p", `<rect x="-300" y="-220" width="600" height="250" fill="#bfe6f5"/><path d="M-300 30 Q-120 -80 60 -10 Q180 -70 300 20 V60 H-300Z" fill="#9cc47a"/><rect x="-300" y="30" width="600" height="200" fill="#4a9cc4"/>${vezes(6, (i) => `<path d="M${n1(-280 + i * 100 + S(t * 2 + i) * 8)} ${70 + (i % 3) * 40} q24 -8 48 0" stroke="#fff" stroke-opacity=".6" stroke-width="6" fill="none" stroke-linecap="round"/>`)}${g(20 + S(t) * 12, 110, 0.42, barco(t))}`)),
  S1(59, 59, "Lc 22,60", "Pedro respondeu:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return patio1(c, t, { claro: 0.4, dentro: vultoAlto(t) }) + cam(c, brasa(t, 540, 1080, 0.35) + servo(4, 850, 1230, 1.95, t, { dir: -1, pose: "maos", olhar: 0.7 }) + servo(0, 1060, 1220, 1.9, t, { dir: -1, pose: "maos", olhar: 0.7 }) + criada(60, 1220, 1.9, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }) + pedro(420, 1250, 2.25, t, { pose: "nega", fala: [[0, 0], [0.6, 1]], olhar: S(t * 4) * 0.7 }));
  }),
  S1(60, 59, "Lc 22,60", "“Homem, não sei o que estás dizendo.”", (t, d) => perto1(t, { claro: 0.4 }) + multiplica("#5a5490", 0.25) + clarao(540, 800, 620, 0.4) + pedro(540, 1500, lerp(3.4, 3.6, ease(t / d)), t, { pose: "nega", fala: 1, olhar: [[0, 0.6], [1.2, -0.6], [2.2, 0.5]], inclina: S(t * 7) * 3 })),
  S1(61, 61, "Lc 22,60", "E no mesmo instante, enquanto ele ainda falava,", (t, d) => {
    const u = ease(t / d), c = [lerp(480, 620, u), lerp(800, 700, u), lerp(1.12, 1.04, u)];
    return patio1(c, t, { claro: lerp(0.4, 0.7, u), dentro: servo(1, 860, 652, 0.6, t, { dir: -1, olhar: 0.6 }) + halo(720, 652, 0.62, 1) + PR(720, 652, 0.62, t, { dir: -1, anda: t < 1.4 ? "anda" : 0, olhar: 0.5 }) + servo(0, 580, 652, 0.6, t, { dir: -1 }) }) + cam(c, brasa(t, 640, 1080, 0.25) + g(660, 1125, 0.5, fogueira(t)) + servo(4, 900, 1230, 1.9, t, { dir: -1, pose: "maos", olhar: 0.7 }) + pedro(300, 1240, 2.15, t, { pose: [[0, "nega"], [1.8, "acolhe"]], fala: [[0, 1], [d - 0.2, 0]], olhar: 0.6 }));
  }, { tr: "funde" }),
  S1(62, 61, "Lc 22,60", "o galo cantou.", (t, d) => {
    const c = zum(t, d + 0.8, 1, 1.12, 540, 800), k = t > 0.35 ? 1 : 0;
    return muro(c, t) + cam(c, g(460, 976, 2.9, galo(t, 1, k), k ? -8 * S(cl((t - 0.35) / 1.7) * PI) : 0) + (k ? ondas(690, 680, t - 0.35, 5, 1) : ""));
  }, { pausa: 0.9, som: [[0.35, "vento"], [0.6, "coro"]] }),
  S1(63, 63, "Lc 22,61", "O Senhor se voltou e olhou para Pedro.", (t, d) => {
    const u = ease(t / (d * 0.95)), v = t > 0.9, c = [lerp(520, 590, u), lerp(800, 690, u), lerp(1, 1.36, u)];
    return patio1(c, t, { claro: 0.75, dentro: op(1 - 0.35 * u, servo(1, 880, 652, 0.6, t, { olhar: 0.3 }) + servo(0, 570, 652, 0.6, t, { olhar: 0.3 })) + clarao(720, 520, 300, 0.6 * u) + PR(720, 652, 0.66, t, { dir: v ? -1 : 1, anda: v ? 0 : "anda", olhar: v ? 0.5 : 0.3, cima: v ? -0.6 : 0 }) }) + cam(c, clarao(560, 1100, 260, 0.35) + g(600, 1125, 0.4, fogueira(t)) + pedro(350, 1230, 1.9, t, { pose: "abraca", cara: "surpresa", olhar: [[0, 0.3], [0.9, 0.7]], cima: [[0, 0], [0.9, 0.9]] }));
  }, { tr: "funde", musica: "sereno", pausa: 0.2, som: [[0.2, "passos"]] }),
  mudo1(63.2, "Lc 22,61", 4, (t, d) => {
    const u = ease(t / d);
    return galeria(t, 0.55 + 0.2 * u) + op(0.75, recorte(guarda(1, 1110, 1330, 2.5, t, { dir: -1 }) + guarda(0, -30, 1330, 2.5, t, {}), "#4a3a66")) + multiplica("#8a7ab0", 0.3 * (1 - u)) + clarao(540, 720, 980, 0.9) + feixe(1300, -100, 420, 1500, 140, 700, 0.3 * u) + PR(540, lerp(1430, 1850, u), lerp(3.1, 5.1, u), t, { k: 0.4, olhar: [[0, 0.6], [0.9, 0]], cima: [[0, 0], [0.9, -0.2]], inclina: [[0, 0], [2.2, 3]] });
  }, { tr: "luz", som: [[0.4, "vento"]] }),
  mudo1(63.4, "Lc 22,61", 3.1, (t, d) => {
    const u = ease(t / d), c = [lerp(530, 505, u), lerp(760, 730, u) - (VISTA[0] ? 0 : 90), lerp(1.12, 1.28, u)], raio = (l) => `<path d="M712 494 L${n1(300 - 86 * l)} ${n1(800 - 124 * l)} L${n1(300 + 86 * l)} ${n1(800 + 124 * l)} L728 524Z" fill="#fff1c4" opacity="${(0.17 * u).toFixed(2)}"/>`;
    return patio1(c, t, { claro: 0.85, dentro: op(0.8, recorte(servo(1, 900, 652, 0.6, t) + servo(0, 540, 652, 0.6, t), "#54446e")) }) + multiplica("#8a7ab0", 0.45) + cam(c, clarao(720, 520, 380, 0.75) + raio(1.3) + raio(0.9) + raio(0.5) + g(0, 0, 1, `<clipPath id="gal1"><rect x="600" y="300" width="240" height="341"/></clipPath><g clip-path="url(#gal1)">${PR(720, 652, 0.7, t, { dir: -1, olhar: 0.6, cima: -0.6 })}</g>`) + op(0.92, recorte([[930, 1240], [1140, 1230], [1330, 1240]].map(([x, y], i) => guarda(i, x, y, 1.9, t, { dir: -1 })).join("") + criada(-60, 1230, 1.9, t), "#3b3160")) + clarao(300, 860, 420, 0.7 * u) + pedro(300, 1250, 2.15, t, { pose: [[0, "abraca"], [1.4, "peito"]], olhar: 0.7, cima: 0.95 }));
  }),
  mudo1(63.6, "Lc 22,61", 3, (t, d) => {
    const u = ease(t / d);
    return perto1(t, { x: 380, claro: 0.8 }) + multiplica("#8a7ab0", 0.3 * (1 - u)) + clarao(860, 420, 900 * (0.5 + 0.5 * u), 0.9) + feixe(1100, -100, 480, 1500, 120, 640, 0.42 * u) + pedro(500, lerp(1500, 1560, u), lerp(3.3, 3.7, u), t, { pose: "abraca", cara: [[0, "surpresa"], [1.1, "triste"]], lagrima: t > 1.5 ? 1 : 0, olhar: 0.6, cima: [[0, 0.8], [d, 0.6]] });
  }, { pausa: 0.2 }),
  S1(64, 64, "Lc 22,61", "E Pedro se lembrou da palavra", (t, d) => perto1(t, { x: 380, claro: 0.8 }) + clarao(860, 420, 900, 0.9) + feixe(1100, -100, 480, 1500, 120, 640, 0.42) + pedro(500, 1560, lerp(3.7, 3.85, ease(t / d)), t, { pose: "peito", lagrima: 1, olhar: [[0, 0.6], [0.8, 0]], cima: [[0, 0.6], [0.8, -0.6]] }), { tr: "funde" }),
  S1(65, 64, "Lc 22,61", "que o Senhor lhe tinha dito:", (t, d) => cenaLembrada(t) + J(540, 1460, 3, t, { pose: "acolhe", fala: [[0, 0], [0.7, 1]], cara: "sereno", olhar: -0.4 }) + LEMBRANCA(t), { tr: "luz" }),
  S1(66, 64, "Lc 22,61", "“Antes que o galo cante, tu me negarás três vezes.”", emDois(0.62, (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return cenaLembrada(t) + cam(c, halo(730, 1330, 2.6, 0.9) + pedro(300, 1340, 2.4, t, { pose: "peito", cara: "surpresa", olhar: 0.7, cima: 0.2 }) + J(740, 1335, 2.65, t, { dir: -1, pose: "ombro", fala: 1, cara: "sereno", olhar: 0.7 })) + LEMBRANCA(t);
  }, (t, d) => perto1(t, { claro: 0.85 }) + clarao(760, 480, 680, 0.6) + pedro(540, 1490, lerp(3.4, 3.55, ease(t / d)), t, { pose: "cobre", lagrima: 1, olhar: 0, cima: -0.6, inclina: 5 })), { tr: "funde", som: [[2.6, "vento"]] }),
  S1(67, 67, "Lc 22,62", "E, saindo para fora, Pedro chorou amargamente.", (t, d) => {
    const u = ease(t / d), c = [540, 800, lerp(1.16, 1.02, u)];
    return muro(c, t) + cam(c, `<path d="M-900 1130 H2100 V2400 H-900Z" fill="#6a6290"/>` + clarao(480, 1000, 460, 0.4 + 0.3 * u) + pedro(480, 1230, 2.3, t, { ajoelha: 1, pose: "tapaChoro", lagrima: 1, olhar: 0.2, cima: -0.8, inclina: 7 + S(t * 5) * 1.6 }) + vezes(4, (i) => { const v = (t * 0.7 + i / 4) % 1; return `<path d="M0 -14 Q11 4 0 10 Q-11 4 0 -14Z" fill="#8fd3f5" opacity="${(0.9 * (1 - v)).toFixed(2)}" transform="translate(${n1(480 + (i % 2 ? 78 : -34))} ${n1(860 + 190 * v)}) scale(1.5)"/>`; }));
  }, { tr: "funde", som: [[0.6, "vento"]] }),
  mudo1(67.5, "Lc 22,62", 2.6, (t, d) => {
    const u = ease(t / d), c = VISTA[0] ? [560, lerp(800, 740, u), lerp(1.02, 0.96, u)] : [560, lerp(700, 620, u), lerp(1.3, 1.18, u)];
    return muro(c, t, { claro: 1 }) + cam(c, clarao(900, lerp(960, 860, u), 820, 1) + `<circle cx="900" cy="${n1(lerp(1010, 880, u))}" r="96" fill="#fff3c9"/><rect x="-900" y="976" width="2900" height="160" fill="#7d74a4"/><path d="M-900 1130 H2100 V2400 H-900Z" fill="#7f7399"/>` + feixe(900, 860, 420, 1260, 40, 460, 0.45 * u) + pedro(430, 1230, 2, t, { ajoelha: 1, pose: [[0, "tapaChoro"], [1.6, "peito"]], lagrima: 1, olhar: 0.5, cima: [[0, -0.8], [1.8, 0.6]], inclina: [[0, 6], [1.8, 0]] }));
  }, { pausa: 0.3, som: [[0.5, "coro"]] }),
];
