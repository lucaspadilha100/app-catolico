// inclui: ../ss/quinta-pecas.js
const J18 = (f, v, t, d, o = {}) => ({ f, ref: `Jo 18,${v}`, t, d, ...o });
const JA18 = (f, v, t, parte, o = {}) => ({ f, ref: `Jo 18,${v}`, t, usa: [parte, t], d: () => ret("#20264f"), ...o });
const PRISAO18 = "quinta-prisao";
const fogo18 = (x, o = 0.5, r = 620) => clarao(x, 760, r, o);
const MALCO18 = { tunica: "#a8936a", manto: "#4f6a80", pele: 3, cabelo: "#5a3a1f", barba: 0, faixa: "#c9a062" };
const malco18 = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 7.3, ...o, roupa: MALCO18 });
const maoNaOrelha18 = (x, y, s, t) => g(x, y, s, `<path d="M-46 -112 Q-104 -128 -76 -186" stroke="${MALCO18.manto}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="${n1(-66 + S(t * 5) * 1.5)}" cy="-206" r="19" fill="${PELE[3]}"/>`);
POSES.ferido18 = (t) => ({ d: [28, -92 + S(t * 3) * 2], e: [-22, -118] });
const grupo18 = (t, l, y, s, f = () => ({})) => l.map(([n, x], i) => (n === "jesus" ? halo(x, y + 14, s * 1.12, 0.85) + J(x, y + 14, s * 1.12, t, { cara: "serio", olhar: 0.6, ...f(i, n) }) : ap(n, x, y + (i % 2) * 18, s, t, { olhar: 0.6, cara: "serio", ...f(i, n) }))).join("");

const cedron18 = (c, t) => cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 90, 800), 0.1) + cam(c, lua(300, 360, 70), 0.12)
  + cam(c, monte(930, 60, 1, "#26335f") + vezes(6, (i) => g(-560 + i * 120, 900, 0.4, casa(170, 210 + (i % 3) * 60, "#454a78", { luz: i % 2 ? 0.7 : 0 }))), 0.35)
  + cam(c, monte(1010, 40, 2.1, "#2e3d66") + [620, 820, 1040, 1290, 1540].map((x, i) => g(x, 1010 + (i % 2) * 14, 1.05, oliveira(t, i, 1))).join(""), 0.65)
  + cam(c, `<path d="M-1200 1100 Q540 1060 2300 1100 V2600 H-1200Z" fill="#374a6a"/><path d="M470 1078 Q430 1160 360 1260 Q240 1500 130 2600 H980 Q860 1500 730 1260 Q650 1160 610 1078Z" fill="#23305c"/><path d="M490 1080 Q460 1160 400 1270 Q300 1500 210 2600 H900 Q800 1500 690 1270 Q630 1160 590 1080Z" fill="#4a7fa8"/>${vezes(16, (i) => { const u = (t * 0.16 + i / 16) % 1, y = lerp(1090, 1900, u * u), w = lerp(60, 300, u); return `<path d="M${n1(540 - w + S(i * 2.3) * w * 0.6)} ${n1(y)} q${n1(w * 0.3)} -10 ${n1(w * 0.6)} 0" stroke="#cfe6f6" stroke-width="${n1(3 + 6 * u)}" fill="none" stroke-linecap="round" opacity="${(0.7 * S(u * PI)).toFixed(2)}"/>`; })}`);
const ponte18 = `<path d="M250 1190 Q540 1150 830 1190 L850 1236 Q540 1196 230 1236Z" fill="#8b86a8"/><path d="M230 1236 Q540 1196 850 1236 L846 1270 Q540 1226 236 1270Z" fill="#5d5a80"/>${vezes(8, (i) => `<path d="M${300 + i * 68} ${n1(1186 - S((i + 0.7) / 8 * PI) * 22)} v44" stroke="#5d5a80" stroke-width="5"/>`)}`;
const portao18 = (t) => `<path d="M-900 1010 H250 V1160 H-900Z M830 1010 H2100 V1160 H830Z" fill="#5a628e"/><path d="M-900 996 H262 V1022 H-900Z M818 996 H2100 V1022 H818Z" fill="#7a83b0"/>${vezes(14, (i) => `<rect x="${(i < 7 ? -840 : 860) + (i % 7) * 156}" y="${1040 + (i % 2) * 56}" width="104" height="38" rx="10" fill="#000" opacity=".1"/>`)}<rect x="226" y="860" width="60" height="310" rx="8" fill="#6d76a4"/><rect x="794" y="860" width="60" height="310" rx="8" fill="#6d76a4"/><path d="M212 868 Q540 700 868 868 L868 830 Q540 650 212 830Z" fill="#7a83b0"/>`;

const planos = [
  J18(1, 1, "Depois de dizer estas palavras,", (t, d) => salaPerto(t) + clarao(540, 760, 860, 0.8) + J(540, 1450, lerp(3, 3.12, ease(t / d)), t, { pose: [[0, "ora"], [1.1, "maos"]], cara: [[0, "reza"], [1, "sereno"]], olhar: [[0, 0], [1.3, 0.5]], cima: [[0, 0.5], [1.1, 0]] }), { tr: "luz" }),
  J18(1, 1, "Jesus saiu com os seus discípulos", (t, d) => {
    const c = chaves(t, [[0, 480, 780, 1.04], [d, 600, 780, 1.1]]), x = t * 46;
    return rua(c, t, "noite", 0.8) + luar(0.2) + cam(c, grupo18(t, [["tome", -330 + x], ["andre", -130 + x], ["tiago", 70 + x], ["pedro", 270 + x], ["joao", 760 + x], ["jesus", 510 + x], ["filipe", -520 + x]], 1210, 1.95, () => ({ anda: "anda" })));
  }, { som: [[0.1, "passos"], [0.9, "passos"]] }),
  J18(1, 1, "para o outro lado da torrente do Cedron,", (t, d) => {
    const c = [540, VISTA[0] ? 900 : 780, lerp(1, 1.08, ease(t / d))], x = t * 40;
    return cedron18(c, t) + cam(c, ponte18 + grupo18(t, [["tiago", 10 + x], ["pedro", 160 + x], ["joao", 320 + x], ["jesus", 500 + x], ["andre", -150 + x]], 1205, 1.35, () => ({ anda: "anda" })));
  }, { tr: "funde", som: [[0.1, "agua"], [1.1, "passos"]] }),
  J18(1, 1, "onde havia um horto,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 820);
    return getsemani(c, t, { lua: [540, 480, 80] }) + luar(0.22) + cam(c, clarao(540, 960, 420, 0.4) + portao18(t)) + folhas(t, 8, "#6f8a90");
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  J18(1, 1, "no qual entrou com os seus discípulos.", (t, d) => {
    const c = chaves(t, [[0, 500, 790, 1.12], [d, 580, 790, 1.03]]), x = t * 34;
    return noJardim(c, t, { luar: 0.28 }) + cam(c, grupo18(t, [["mateus", -360 + x], ["andre", -150 + x], ["pedro", 60 + x], ["tiago", 830 + x], ["joao", 260 + x], ["jesus", 520 + x], ["tadeu", 1040 + x]], 1225, 1.85, (i) => ({ anda: "anda", olhar: i % 2 ? 0.6 : 0.2 })));
  }, { som: [[0.1, "passos"], [0.9, "passos"]] }),

  J18(2, 2, "Judas, que o entregava, também conhecia esse lugar,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return rua([540, 740, 1.3], t, "noite", 0.4) + luar(0.32) + cam(c, clarao(320, 860, 620, 0.35) + ap("judas", 290, 1330, 2.6, t, { pose: "peito", cara: "triste", olhar: [[0, 0.3], [0.9, 0.7]], cima: [[0, -0.5], [0.9, 0.5]] }) + sonho(740, 560, 0.95 * pop(t, 0.3, 0.5), "h18a", `<rect x="-300" y="-220" width="600" height="440" fill="#2b3a68"/><circle cx="120" cy="-110" r="46" fill="#fdf3d0"/><path d="M-300 60 Q0 20 300 60 V230 H-300Z" fill="#3f5674"/>` + g(-150, 90, 0.95, oliveira(t, 1, 1)) + g(150, 100, 1.05, oliveira(t, 2, 1)) + g(0, 60, 0.6, oliveira(t, 4, 1)), -1));
  }, { tr: "funde" }),
  J18(2, 2, "porque Jesus tinha ido ali muitas vezes", (t, d) => {
    const c = chaves(t, [[0, 460, 790, 1.06], [d, 620, 790, 1.06]]), x = t * 36;
    return getsemani(c, t, { ceu: "ouro", semLua: 1 }) + ret("#ffd79a", 0.2) + cam(c, clarao(500, 860, 760, 0.9) + J(330 + x, 1235, 2.2, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + ap("judas", 620 + x, 1225, 2, t, { anda: "anda", cara: "feliz", olhar: 0.4 }) + ap("filipe", 60 + x, 1215, 1.9, t, { anda: "anda", olhar: 0.6 }) + ap("mateus", 860 + x, 1215, 1.9, t, { anda: "anda", olhar: 0.5 }) + ap("tome", -170 + x, 1220, 1.85, t, { anda: "anda", olhar: 0.6 }));
  }, { tr: "luz", som: [[0.2, "passaros"]] }),
  J18(2, 2, "com os seus discípulos.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return getsemani(c, t, { ceu: "ouro", semLua: 1 }) + ret("#ffd79a", 0.2) + cam(c, clarao(540, 860, 760, 0.95) + [["pedro", 60, 1], ["tiago", -160, 1], ["judas", 1010, -1], ["andre", 1230, -1]].map(([n, x, l]) => ap(n, x, 1205, 1.8, t, { dir: l, ajoelha: 1, pose: "maos", cara: "feliz", olhar: 0.7, cima: 0.4 })).join("") + ap("joao", 255, 1235, 1.85, t, { ajoelha: 1, pose: "ora", olhar: 0.7, cima: 0.4 }) + ap("tadeu", 820, 1235, 1.85, t, { dir: -1, ajoelha: 1, pose: "maos", olhar: 0.7, cima: 0.4 }) + J(540, 1215, 2.25, t, { pose: "acolhe", fala: 1, cara: "feliz", olhar: S(t * 2) * 0.6 }));
  }),

  JA18(3, 3, "Judas, então, tomou um destacamento de soldados", PRISAO18, { tr: "funde", som: [[0.2, "passos"], [1.2, "passos"]] }),
  JA18(3, 3, "e os guardas enviados pelos chefes dos sacerdotes", PRISAO18, { tr: "funde", som: [[0.8, "passos"]] }),
  JA18(3, 3, "e pelos fariseus,", PRISAO18),
  J18(3, 3, "e chegou ali com lanternas, tochas e armas.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12), x = t * 30;
    return getsemani(c, t, { lua: [540, 420, 66], semArvore: 1 }) + luar(0.3) + fogo18(300, 0.45, 800) + cam(c, clarao(540, 960, 420, 0.35) + tropa2(t, vezes2(7, (i) => [-560 + i * 170 + x, ["rt", "l", "r", "p"][i % 4]]), 1100, 0.95, () => ({ anda: "anda", olhar: 0.5 })) + portao18(t) + tropa2(t + 2, [[-160 + x, "l"], [60 + x, "rt"], [470 + x, "e"], [690 + x, "l"], [900 + x, "rp"]], 1240, 1.75, () => ({ anda: "anda", olhar: 0.5 })) + ap("judas", 270 + x, 1250, 1.95, t, { anda: "anda", cara: "triste", olhar: 0.5, cima: -0.3 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.8, "passos"], [1.5, "passos"]] }),

  JA18(4, 4, "Jesus, que sabia tudo o que lhe ia acontecer,", PRISAO18, { tr: "funde" }),
  JA18(4, 4, "adiantou-se e lhes disse: “A quem buscais?”", PRISAO18, { som: [[0.1, "passos"], [0.6, "passos"]] }),
  JA18(5, 5, "Eles responderam: “A Jesus Nazareno.”", PRISAO18),
  JA18(6, 5, "Jesus lhes disse: “Eu sou.”", PRISAO18, { tr: "funde", som: [[0.9, "coro"]] }),
  J18(7, 5, "Judas, que o entregava,", (t, d) => jardimPerto(t, 640) + luar(0.32) + clarao(540, 860, 520, 0.3) + ap("judas", 540, 1470, lerp(2.95, 3.1, ease(t / d)), t, { pose: "maos", cara: "triste", olhar: [[0, 0.7], [0.9, 0]], cima: [[0, 0.1], [0.9, -0.6]] }), { tr: "funde" }),
  J18(7, 5, "também estava com eles.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return jardimPerto(t, 640) + luar(0.32) + fogo18(200, 0.45, 760) + cam(c, tropa2(t, [[-240, "rt"], [40, "l"], [1010, "rp"], [1270, "t"]], 1330, 2.2, (i, x) => ({ dir: 1, olhar: 0.7 })) + ap("judas", 540, 1370, 2.55, t, { pose: [[0, "maos"], [1, "peito"]], cara: "triste", olhar: [[0, 0.7], [1.2, 0]], cima: [[0, 0], [1.3, -0.8]] }));
  }, {}),
  JA18(8, 6, "Assim que Jesus lhes disse: “Eu sou”,", PRISAO18, { tr: "funde" }),
  JA18(8, 6, "recuaram e caíram por terra.", PRISAO18, { som: [[0.5, "batida"], [0.8, "batida"]] }),

  J18(9, 7, "Jesus perguntou-lhes de novo:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return noJardim(c, t, { luar: 0.3 }) + cam(c, clarao(540, 860, 760, 0.85) + J(540, 1225, 2.35, t, { pose: "acolhe", cara: "sereno", fala: [[0, 0], [0.8, 1]], olhar: [[0, -0.6], [1.1, 0.6]], cima: -0.4 }) + [[0, 90, 1], [1, 980, -1], [3, -150, 1], [4, 1220, -1]].map(([i, x, l], k) => guarda(i, x, 1225 + (k % 2) * 16, 1.85, t, { dir: l, ajoelha: 1 - 0.5 * ease((t - 0.5 - k * 0.15) / 1.2), pose: k % 2 ? "maos" : "peito", cara: "surpresa", olhar: 0.7, cima: 0.6 })).join(""));
  }, { tr: "funde" }),
  J18(9, 7, "“A quem buscais?”", (t, d) => jardimPerto(t, 640) + luar(0.26) + clarao(540, 780, 860, 0.8) + J(540, 1450, lerp(3.05, 3.2, ease(t / d)), t, { dir: -1, pose: [[0, "maos"], [0.2, "acolhe"]], fala: [[0, 1], [d - 0.3, 0]], cara: "sereno", olhar: 0.5, cima: -0.1 })),
  J18(9, 7, "Eles responderam: “A Jesus Nazareno.”", (t, d) => {
    const c = chaves(t, [[0, 400, 790, 1.1], [d, 640, 790, 1.1]]);
    return noJardim(c, t, { luar: 0.36 }) + fogo18(540, 0.35, 760) + cam(c, tropa2(t, [[-120, "l"], [140, "r"], [400, "t"], [670, ""], [930, "rl"], [1190, "p"]], 1290, 2.1, (i) => ({ olhar: [[0, 0.1], [0.9, 0.7]], cima: [[0, -0.6], [0.9, 0.2]], cara: i % 2 ? "surpresa" : "serio", fala: [[0, 0], [0.9 + (i % 3) * 0.12, 1]] })));
  }),

  J18(10, 8, "Jesus disse: “Já vos disse que eu sou.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return noJardim(c, t, { luar: 0.3 }) + fogo18(0, 0.35) + cam(c, clarao(700, 860, 620, 0.8) + tropa2(t, [[-160, "t"], [60, "r"], [270, "l"]], 1220, 1.9, () => ({ olhar: 0.7, cara: "surpresa" })) + J(720, 1240, 2.45, t, { dir: -1, pose: [[0, "maos"], [0.7, "peito"]], fala: [[0, 0], [0.6, 1]], cara: "sereno", olhar: 0.7 }) + ap("joao", 1000, 1215, 1.9, t, { dir: -1, pose: "ora", cara: "triste", olhar: 0.7 }) + ap("andre", 1210, 1210, 1.85, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7 }));
  }, { tr: "funde" }),
  JA18(11, 8, "Se, pois, é a mim que buscais,", PRISAO18, { usa: [PRISAO18, "“Se, pois, é a mim que buscais,"] }),
  JA18(11, 8, "deixai ir estes.”", PRISAO18),

  J18(12, 9, "Era para que se cumprisse a palavra que ele tinha dito:", (t, d) => salaPerto(t) + clarao(540, 740, 960, 0.9) + feixe(540, -200, 540, 1400, 110, 520, 0.4) + J(540, 1450, lerp(3, 3.12, ease(t / d)), t, { pose: [[0, "ora"], [1.3, "acolhe"]], cara: "sereno", fala: [[0, 0], [1.8, 1]], olhar: 0, cima: 0.6 }), { tr: "luz" }),
  J18(12, 9, "“Dos que me deste, não perdi nenhum.”", (t, d) => {
    const c = chaves(t, [[0, 420, 800, 1.06], [d, 660, 800, 1.06]]), n = NOMES.filter((q) => q !== "judas");
    return noJardim(c, t, { luar: 0.2 }) + cam(c, clarao(540, 860, 900, 0.9) + raios(540, 860, 1300, t, 28, 0.2) + n.slice(4).map((q, i) => ap(q, [-390, -190, 70, 330, 760, 990, 1240][i], 1085, 1.5, t, { dir: i < 4 ? 1 : -1, pose: "maos", cara: "triste", olhar: 0.6 })).join("") + [["pedro", -60, 1], ["tiago", 190, 1], ["joao", 890, -1], ["andre", 1130, -1]].map(([q, x, l]) => ap(q, x, 1225, 1.85, t, { dir: l, pose: "maos", cara: "triste", olhar: 0.7, cima: 0.2 })).join("") + J(540, 1240, 2.45, t, { pose: "acolhe", fala: 1, cara: "sereno", olhar: S(t * 1.8) * 0.5 }));
  }, { tr: "funde" }),

  JA18(13, 10, "Simão Pedro, que tinha uma espada,", PRISAO18, { tr: "funde", som: [[0.9, "batida"]] }),
  JA18(13, 10, "desembainhou-a e feriu um servo do sumo sacerdote,", PRISAO18, { som: [[1.3, "vento"], [1.6, "batida"]] }),
  JA18(13, 10, "cortando-lhe a orelha direita.", PRISAO18),
  J18(14, 10, "O servo se chamava Malco.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), s = 2.5;
    return jardimPerto(t, 400) + luar(0.3) + cam(c, clarao(540, 900, 760, 0.6) + malco18(540, 1330, s, t, { pose: "ferido18", cara: "triste", lagrima: 1, olhar: [[0, -0.3], [1, 0]], cima: [[0, -0.4], [1, 0.1]], inclina: -6 }) + maoNaOrelha18(540, 1330, s, t)) + nome("Malco", 540, 480, t, 0.7, 150);
  }, { tr: "funde" }),

  JA18(15, 11, "Mas Jesus disse a Pedro:", PRISAO18, { tr: "funde" }),
  JA18(15, 11, "“Mete a tua espada na bainha.", PRISAO18, { som: [[1.1, "batida"]] }),
  JA18(16, 11, "Não hei de beber o cálice que o Pai me deu?”", PRISAO18, { tr: "luz", som: [[0.4, "coro"]] }),
];
