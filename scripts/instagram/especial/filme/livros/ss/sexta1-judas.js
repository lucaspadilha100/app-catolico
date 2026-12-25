// inclui: sexta1-dia.js
const dourado = (c, t) => cam(c, ceu("madrugada"), 0.08) + cam(c, clarao(260, 520, 700, 0.8), 0.15) + cam(c, nuvens15(t, "#e8b4b4", 0.6, 300), 0.2);
// o adro do Templo, de manhã
const adro = (c, t) => dourado(c, t) + cam(c, `<rect x="-1100" y="560" width="3300" height="600" fill="#dcbfba"/><path d="M-1100 536 H2200 V580 H-1100Z" fill="#bd9fa6"/>${vezes(15, (i) => `<rect x="${-1040 + i * 220}" y="580" width="60" height="560" fill="#f1dcd2"/><rect x="${-1010 + i * 220}" y="580" width="30" height="560" fill="#000" opacity=".07"/><rect x="${-1052 + i * 220}" y="576" width="84" height="24" rx="6" fill="#bd9fa6"/>`)}<rect x="280" y="300" width="520" height="840" fill="#f6e6da"/><path d="M250 300 H830 V262 H250Z" fill="${OURO}"/><path d="M430 1140 V720 Q540 600 650 720 V1140Z" fill="#8a5f4a"/><path d="M430 1140 V720 Q540 600 650 720 V1140" fill="none" stroke="${OURO}" stroke-width="18"/>`, 0.7) + cam(c, `<path d="M-1200 1110 H2300 V2400 H-1200Z" fill="#d9bcae"/><path d="M-1200 1110 H2300 V1146 H-1200Z" fill="#f1dcd2"/>${vezes(4, (r) => vezes(14, (i) => `<rect x="${-1100 + i * 250 + (r % 2) * 120}" y="${1160 + r * 70}" width="234" height="58" rx="10" fill="#fff" opacity=".16"/>`))}`);

const planos = [
  S1(68, 68, "Mt 27,1", "Quando amanheceu,", (t, d) => {
    const u = t / d, c = [540, lerp(790, 740, u), 1.02];
    return cam(c, ceu("madrugada"), 0.08) + cam(c, clarao(820, lerp(940, 860, u), 760, 1), 0.3) + cam(c, nuvens15(t, "#e8b4b4", 0.7), 0.2) + cam(c, monte(960, 50, 1, "#9a7f9c"), 0.4) + cam(c, g(480, 1060, 1.05, cidade15("#c79fa4", "#a5808e", 1 - u)), 0.65) + cam(c, `<path d="M-1200 1120 Q540 1070 2300 1130 V2400 H-1200Z" fill="#6f5a68"/>` + [[-330, 1.3], [80, 1.05], [1020, 1.15], [1400, 1.4]].map(([x, s], i) => g(x, 1150, s, oliveira15(t, i, ["#74806f", "#8b9180", "#a8a791"]))).join("")) + bando(300 + 200 * u, 420, t, 5, "#6a4a5a");
  }, { tr: "funde", musica: "tenso", som: [[0.2, "vento"]] }),
  S1(69, 68, "Mt 27,1", "todos os chefes dos sacerdotes e os anciãos do povo", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1.14], [d, 540, 780, 1]]), e = (q) => sai((t - q) / 1.1);
    return sinedrio(c, t, [[1, 120, 1180, 1, 0.1], [2, 960, 1180, -1, 0.35], [4, -130, 1190, 1, 0.5], [3, 1210, 1190, -1, 0.7], [0, 540, 1200, 1, 0]].map(([i, x, y, l, q]) => { const u = i ? e(q) : 1, px = x - l * 520 * (1 - u); return chefe(i, px, y, i ? 2 : 2.2, t, { dir: l, anda: u < 0.96 ? "anda" : 0, pose: i ? (u < 0.96 ? undefined : "maos") : "cruzados", olhar: i ? 0.6 : 0 }); }).join(""));
  }, { tr: "funde", som: [[0.2, "passos"], [1, "passos"]] }),
  S1(70, 68, "Mt 27,1", "reuniram-se em conselho contra Jesus,", (t, d) => {
    const c = [lerp(360, 720, ease(t / d)), 790, 1.1];
    return sinedrio(c, t, [[-60, 2], [150, 4], [360, 1], [580, 0], [790, 3], [1000, 2], [1210, 4]].map(([x, i], j) => chefe(i, x, 1070 + (j % 2) * 14, 1.7, t, { k: j * 1.4, dir: x > 580 ? -1 : 1, pose: ["queixo", "maos", "cochicha", "cruzados"][j % 4], olhar: j % 2 ? 0.7 : -0.4 })).join("") + `<rect x="-900" y="1085" width="2900" height="70" rx="14" fill="#6b4426"/>` + [100, 420, 700, 1020].map((x, i) => rolinho(x, 1070, 0.9, i % 2 ? 6 : -5)).join("") + g(860, 1084, 1.1, vela15(t)) + g(240, 1084, 1.1, vela15(t + 1)));
  }),
  S1(71, 68, "Mt 27,1", "para o condenarem à morte.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return sinedrio(c, t, "") + multiplica("#5a5490", 0.5) + cam(c, op(0.6, vulto([[-90, 1], [130, 1], [950, -1], [1170, -1]].map(([x, l], i) => chefe(i + 1, x, 1200, 2.2, t, { dir: l, pose: i % 2 ? "cruzados" : "aponta" })).join(""), "#231a30")) + clarao(540, 820, 520, 0.9) + preso(540, 1220, 2.3, t, { olhar: 0, cima: [[0, -0.5], [1, 0.1]] }));
  }, { pausa: 0.5, som: [[0.4, "sombra"]] }),
  S1(72, 72, "Mt 27,2", "Levaram-no preso", (t, d) => { const x = 500 + t * 90; return viela([x, 760, 1.5], t, "madrugada", { luz: 0.4 }) + multiplica("#8a7ab0", 0.3) + clarao(560, 800, 640, 0.8) + guarda(1, 60, 1400, 2.6, t, { anda: "anda", olhar: 0.5 }) + guarda(2, 1090, 1390, 2.6, t, { anda: "anda", olhar: 0.3 }) + preso(560, 1420, 2.75, t, { anda: "anda", olhar: 0.5 }); }, { tr: "funde", som: [[0.1, "passos"]] }),
  S1(73, 72, "Mt 27,2", "e o entregaram ao governador Pôncio Pilatos.", (t, d) => {
    const c = chaves(t, [[0, 440, 800, 1.16], [d, 540, 780, 1]]), u = sai(t / (d * 0.7)), an = u < 0.96 ? "anda" : 0;
    return pretorio(c, t, "madrugada") + clarao(320, 780, 520, 0.4) + cam(c, pilatos(lerp(720, 800, u), 1060, 2.05, t, { dir: -1, pose: [[0, "cruzados"], [1.2, "queixo"]], olhar: 0.6 }) + sold(3, 1080, 1066, 1.85, t, { dir: -1, olhar: 0.5 }) + chefe(0, lerp(-60, 100, u), 1200, 2, t, { pose: [[0, "cruzados"], [0.8, "leva"]], olhar: 0.8, anda: an }) + preso(lerp(250, 420, u), 1200, 2.2, t, { anda: an, olhar: 0.6, cima: 0.2 }) + guarda(1, lerp(-330, -150, u), 1210, 1.95, t, { anda: an, olhar: 0.6 }));
  }, { pausa: 0.7, som: [[0.1, "passos"], [1.1, "passos"]] }),

  S1(74, 74, "Mt 27,3", "Então Judas, que o tinha traído,", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return viela(c, t, "madrugada", { luz: 0.3 }) + multiplica("#8a7ab0", 0.35) + cam(c, clarao(420, 860, 420, 0.4) + judas(lerp(300, 430, sai(t / 1.8)), 1220, 2.2, t, { anda: t < 1.6 ? "anda" : 0, pose: t < 1.6 ? undefined : "maos", olhar: 0.7, cima: [[0, -0.6], [1.7, 0.1]] }) + `<rect x="560" y="-100" width="1500" height="1330" fill="#8f7488"/><rect x="560" y="-100" width="46" height="1330" fill="#75607a"/>${vezes(12, (i) => `<rect x="${640 + (i % 3) * 300 + (Math.floor(i / 3) % 2) * 120}" y="${120 + Math.floor(i / 3) * 250}" width="230" height="110" rx="12" fill="#000" opacity=".07"/>`)}`);
  }, { tr: "funde", musica: "noite", som: [[0.2, "passos"]] }),
  S1(75, 74, "Mt 27,3", "vendo que Jesus fora condenado,", (t, d) => {
    const x = 640 + t * 40, c = zum(t, d, 1.02, 1.08);
    return viela(c, t, "madrugada", { luz: 0.3 }) + multiplica("#8a7ab0", 0.3) + cam(c, clarao(x, 960, 420, 0.95) + guarda(2, x + 190, 1120, 1.2, t, { anda: "anda" }) + preso(x, 1130, 1.3, t, { anda: "anda", olhar: 0.3 }) + guarda(1, x - 190, 1120, 1.2, t, { anda: "anda" }) + vulto(judas(150, 1330, 2.7, t, { pose: "abraca", inclina: 5 }), "#3a2c48"));
  }, { som: [[0.2, "passos"]] }),
  S1(76, 74, "Mt 27,3", "tocado de arrependimento,", (t, d) => viela([400, 760, 1.6], t, "madrugada") + multiplica("#7a6aa0", 0.4) + clarao(860, 560, 720, 0.5) + judas(540, 1470, lerp(3.1, 3.25, ease(t / d)), t, { pose: [[0, "maos"], [0.5, "peito"]], lagrima: 1, olhar: [[0, 0.6], [0.9, 0]], cima: [[0, 0], [0.9, -0.8]] }), {}),
  S1(77, 74, "Mt 27,3", "devolveu as trinta moedas de prata", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease(t / 1);
    return adro(c, t) + sombrear(0.25) + cam(c, chefe(0, 850, 1210, 2.15, t, { dir: -1, pose: "cruzados", olhar: 0.7 }) + chefe(1, 1090, 1220, 2, t, { dir: -1, pose: "maos", olhar: 0.7 }) + chefe(3, 1320, 1220, 2, t, { dir: -1, pose: "maos", olhar: 0.7 }) + judas(lerp(60, 300, u), 1220, 2.15, t, { anda: u < 0.96 ? "anda" : 0, pose: "oferece", olhar: 0.7, mao: g(-14, -10, 0.55, bolsa()) }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  S1(78, 74, "Mt 27,3", "aos chefes dos sacerdotes e aos anciãos,", (t, d) => adro([700, 760, 1.35], t) + sombrear(0.3) + [[1, 200, 2.4], [0, 560, 2.75], [4, 910, 2.4]].map(([i, x, s]) => chefe(i, x + (x - 560) * (VISTA[0] ? 0.25 : 0), i ? 1390 : 1430, s, t, { dir: -1, pose: i ? "cruzados" : "maos", olhar: 0.7, cima: -0.3 })).join("")),
  S1(79, 74, "Mt 27,4", "dizendo: “Pequei, entregando sangue inocente.”", (t, d) => {
    const u = ease(t / d);
    return adro([400, 760, 1.5], t) + sombrear(0.35) + clarao(540, 760, 700, 0.55) + judas(540, 1470, lerp(3, 3.3, u), t, { pose: [[0, "oferece"], [1.6, "peito"]], mao: t < 1.6 ? g(-14, -10, 0.55, bolsa()) : "", fala: [[0, 0], [0.8, 1], [d - 0.4, 0]], lagrima: 1, olhar: [[0, 0.7], [2, 0]], cima: [[0, 0.2], [2.2, -0.6]] });
  }, { pausa: 0.6 }),
  S1(80, 80, "Mt 27,4", "Mas eles responderam: “Que nos importa?”", (t, d) => {
    const v = t > 1.1, w = Math.max(0, t - 1.9) * 60, c = zum(t, d, 1.02, 1.07);
    return adro(c, t) + sombrear(0.35) + cam(c, [[0, 760, 2.2], [1, 1010, 2.05], [4, 1250, 2.05]].map(([i, x, s], j) => chefe(i, x + w, 1215, s, t, { dir: v ? 1 : -1, anda: t > 1.9 ? "anda" : 0, pose: j ? "maos" : [[0, "maos"], [0.9, "pare"], [1.9, "cruzados"]], fala: j ? 0 : [[0, 0], [1, 1], [2.8, 0]], olhar: 0.6 })).join("") + judas(240, 1225, 2.1, t, { pose: "oferece", mao: g(-14, -10, 0.55, bolsa()), lagrima: 1, olhar: 0.7, cima: 0.1 }));
  }, { pausa: 0.4 }),
  S1(81, 81, "Mt 27,5", "Ele atirou as moedas no templo e retirou-se;", (t, d) => {
    const x = lerp(700, VISTA[0] ? 1240 : 1010, cl((t - 1) / (d - 1))), c = [540, VISTA[0] ? 900 : 800, lerp(1.04, 1.12, t / d)];
    return adro(c, t) + sombrear(0.35) + cam(c, clarao(500, 1120, 420, 0.7) + judas(t < 1 ? 700 : x, 1165, 1.55, t, { dir: t < 1 ? -1 : 1, anda: t < 1 ? 0 : "anda", pose: t < 1 ? [[0, "abraca"], [0.25, "estende"]] : "maos", olhar: 0.3, cima: -0.8, inclina: t < 1 ? 0 : 7 }) + vezes(30, (i) => { const q = cl((t - 0.35 - (i % 6) * 0.05) / (0.8 + sem(i) * 0.7)), x1 = 40 + (i % 10) * 88 + sem(i + 4) * 50, y1 = 1165 + Math.floor(i / 10) * 32 + sem(i) * 18; return q <= 0 ? "" : g(lerp(560, x1, q), lerp(930, y1, q) - 150 * Math.abs(S(q * PI * 2.5)) * (1 - q), 1.05, q < 1 ? `<ellipse rx="20" ry="${n1(6 + 14 * Math.abs(S(t * 9 + i)))}" fill="#e3e7ec" stroke="#8f98a4" stroke-width="4"/>` : `<ellipse cy="4" rx="21" ry="9" fill="#8f98a4"/><ellipse rx="21" ry="9" fill="#e9edf2"/><ellipse rx="10" ry="4" fill="none" stroke="#8f98a4" stroke-width="2.500"/>`); }));
  }, { tr: "funde", pausa: 0.9, som: [[0.5, "batida"]] }),
];
