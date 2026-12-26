// inclui: 27-pecas.js
const conselho27 = (c, t) => ret("#3a3454") + cam(c, `<rect x="-900" y="-400" width="2900" height="1560" fill="#6a5f82"/>${vezes(8, (i) => g(-460 + i * 290, 1140, 1, `<path d="M-100 0 V-560 Q0 -720 100 -560 V0Z" fill="#574d72"/>`))}<path d="M430 760 V520 Q540 400 650 520 V760Z" fill="#f3b8a0"/><path d="M430 760 V520 Q540 400 650 520 V760" fill="none" stroke="#453c60" stroke-width="22"/><path d="M-1200 1130 H2300 V2400 H-1200Z" fill="#8a7a8a"/><path d="M-1200 1130 H2300 V1158 H-1200Z" fill="#b5a4ac"/>`);
const planos = [
  M27("1a", 1, "Quando amanheceu,", (t, d) => {
    const u = ease(t / d), c = [540, lerp(800, 760, u), 1.03];
    return cam(c, ceu("madrugada"), 0.08) + cam(c, clarao(780, lerp(1000, 820, u), 900, 1) + raios(780, lerp(1000, 820, u), 1200, t, 26, 0.3 * u) + `<circle cx="780" cy="${n1(lerp(1010, 830, u))}" r="86" fill="#fff0cf"/>`, 0.25) + cam(c, nuvens15(t, "#e8b4b4", 0.7, 320), 0.2) + cam(c, monte(1060, 40, 1.3, "#a88098") + g(480, 1070, 1.15, cidade15("#c79aa0", "#ad8496", 1)), 0.5) + cam(c, `<path d="M-1200 1180 Q540 1130 2300 1180 V2400 H-1200Z" fill="#77607a"/>` + g(250, 1230, 2.4, oliveira15(t, 1, ["#6f7a78", "#828d86", "#9aa29a"])) + g(1180, 1220, 2, oliveira15(t, 3, ["#6f7a78", "#828d86", "#9aa29a"])) + g(720, 1225, 1.6, pomba15(t, 1)) + g(850, 1240, 1.4, pomba15(t, 3)));
  }, { tr: "funde", som: [[0.2, "passaros"]] }),
  M27("1b", 1, "todos os chefes dos sacerdotes e os anciãos do povo", 0, { usa: ["sexta1-judas", "todos os chefes dos sacerdotes e os anciãos do povo", { v: 1, z: 1.08 }] }),
  M27("1c", 1, "reuniram-se em conselho contra Jesus,", (t, d) => {
    const c = z27(t, d, 1.08, 1);
    return conselho27(c, t) + cam(c, `<path d="M-300 1080 Q540 960 1380 1080 V1200 Q540 1090 -300 1200Z" fill="#6b4a3a"/>` + [[-120, 1190, 4], [110, 1150, 1], [330, 1125, 2], [750, 1125, 0], [970, 1150, 3], [1200, 1190, 1]].map(([x, y, i], k) => chefe(i, x, y, 1.75, t, { dir: x < 540 ? 1 : -1, pose: ["cochicha", "queixo", "maos"][k % 3], fala: k % 3 === 0 ? 1 : 0, olhar: 0.6 })).join("") + `<path d="M-300 1120 Q540 1010 1380 1120 V1330 Q540 1220 -300 1330Z" fill="#8a6248"/><path d="M-300 1120 Q540 1010 1380 1120 V1146 Q540 1036 -300 1146Z" fill="#a87c5a"/>`);
  }, { tr: "funde", som: [[0.3, "porta"]] }),
  M27("1d", 1, "para o condenarem à morte.", (t, d) => {
    const u = ease(t / d), c = z27(t, d, 1, 1.09);
    return conselho27(c, t) + multiplica("#5a4a80", 0.4) + cam(c, clarao(540, 760, 700, 0.85) + op(0.55 * u, sombraDaCruz(540, 1160, 0.95, 0, 0.8)) + preso(540, 1210, 2.35, t, { olhar: 0, cima: [[0, -0.3], [1.3, 0.3]] }) + chefe(0, 110, 1230, 1.9, t, { pose: "cruzados", olhar: 0.7 }) + chefe(4, 970, 1230, 1.9, t, { dir: -1, pose: "cruzados", olhar: 0.7 }));
  }, { som: [[0.5, "sombra"]] }),
  M27(2, 2, "Levaram-no preso", (t, d) => {
    const x = 380 + t * 90, c = [540 + t * 30, 780, 1.03], l = (q) => 1180 - (q - 380) * 0.1;
    return cam(c, ceu("madrugada"), 0.08) + cam(c, clarao(700, 640, 1000, 1), 0.2) + cam(c, nuvens15(t, "#ffd0b8", 0.8, 280), 0.2) + cam(c, monte(1040, 40, 1.3, "#b58a98") + g(1080, 1030, 0.8, cidade15("#c79aa0", "#ad8496", 0.6)), 0.4) + cam(c, `<path d="M-1200 1360 L2300 990 V2400 H-1200Z" fill="#5f4a68"/>` + vulto(P("homem", x + 300, l(x + 300), 1.55, t, { anda: "anda", k: 2, pose: "guarda27", mao: g(0, 6, 1, lanca27) }) + P("homem", x - 290, l(x - 290), 1.55, t, { anda: "anda", k: 5 }) + P("fariseu", x - 530, l(x - 530), 1.5, t, { anda: "anda", k: 7 }) + P("fariseu", x - 740, l(x - 740), 1.5, t, { anda: "anda", k: 9 }), "#3a2c48") + jesusVulto(x, l(x), 1.75, t, { anda: "anda", pose: "amarrado", cor: "#3a2c48" }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.9, "passos"]] }),
  M27(2, 2, "e o entregaram ao governador Pôncio Pilatos.", 0, { usa: ["sexta1-judas", "e o entregaram ao governador Pôncio Pilatos.", { v: 1, z: 1.05 }], pausa: 0.6 }),
  M27("3a", 3, "Então Judas, que o tinha traído,", 0, { usa: ["sexta1-judas", "Então Judas, que o tinha traído,", { v: 1, z: 1.06 }], tr: "funde", musica: "noite", som: [[0.2, "passos"]] }),
  M27("3a", 3, "vendo que Jesus fora condenado,", (t, d) => {
    const x = 430 + t * 70, c = z27(t, d, 1.04, 1.12);
    return viela([600, 780, 1.1], t, "madrugada", { luz: 0.3 }) + multiplica("#8a7ab0", 0.3) + cam(c, clarao(x, 930, 420, 0.9) + guarda27(1, x + 190, 1120, 1.25, t) + preso(x, 1130, 1.35, t, { anda: "anda", olhar: [[0, 0.4], [0.9, -0.8]], cima: 0.1 }) + guarda27(2, x - 190, 1120, 1.25, t) + `<rect x="800" y="-300" width="1600" height="1700" fill="#7a6480"/><rect x="800" y="-300" width="46" height="1700" fill="#5f4c68"/>` + judas27(740, 1420, 2.9, t, { dir: -1, pose: "noPeito", olhar: 0.7, cima: 0, inclina: -5 }));
  }, { som: [[0.2, "passos"]] }),
  M27("3a", 3, "tocado de arrependimento,", (t, d) => {
    const c = z27(t, d, 1.02, 1.1);
    return viela([520, 760, 1.5], t, "madrugada") + multiplica("#5f5490", 0.5) + cam(c, feixe(860, -200, 560, 1240, 60, 300, 0.4) + clarao(560, 900, 560, 0.7) + `<rect x="180" y="1080" width="760" height="70" rx="12" fill="#8f7a94"/><rect x="100" y="1148" width="920" height="1200" fill="#75627e"/>` + judas27(540, 1200, 2.7, t, { ajoelha: 1, pose: [[0, "maos"], [0.7, "nosOlhos"]], lagrima: 1, olhar: 0, cima: -0.7, inclina: 6 }) + g(850, 1076, 1.3, saco27()) + [[700, 1112], [752, 1122], [930, 1110]].map(([x, y]) => noChao27(x, y, 1.3)).join(""));
  }, { som: [[0.4, "vento"]] }),
  M27("3b", 3, "devolveu as trinta moedas de prata", (t, d) => {
    const c = z27(t, d, 1, 1.1), u = ease(t / 1.1);
    return portico27([540, 820, 1.7], t) + multiplica("#7a6a90", 0.45) + cam(c, clarao(540, 800, 620, 0.7) + mao27(lerp(300, 430, u), 900, -1, "#5a5a4c", PELE[0], 1.2) + mao27(lerp(780, 660, u), 900, 1, "#8f8a6a", PELE[0], 1.2) + g(540, lerp(890, 850, u), 2.6, `<path d="M-92 30 Q-116 -30 -70 -40 H70 Q116 -30 92 30 Q0 60 -92 30Z" fill="#9a6f42"/><ellipse cy="-40" rx="72" ry="17" fill="#5a3a22"/>`) + vezes(12, (i) => moeda27(540 + (i % 6 - 2.5) * 58 + (i > 5 ? 26 : 0), lerp(890, 850, u) - 108 - Math.floor(i / 6) * 34 + S(t * 3 + i) * 2, 1.25, i * 20)));
  }, { tr: "funde", som: [[0.6, "batida"]] }),
  M27("3b", 3, "aos chefes dos sacerdotes e aos anciãos,", 0, { usa: ["sexta1-judas", "aos chefes dos sacerdotes e aos anciãos,", { v: 1, z: 1.05 }] }),
  M27("4a", 4, "dizendo: “Pequei, entregando sangue inocente.”", 0, { usa: ["sexta1-judas", "dizendo: “Pequei, entregando sangue inocente.”", { v: 1, z: 1.04 }], pausa: 0.6 }),
  M27("4b", 4, "Mas eles responderam: “Que nos importa?", 0, { usa: ["sexta1-judas", "Mas eles responderam: “Que nos importa?”", { v: 1, z: 1.05 }] }),
  M27("4b", 4, "Tu é que devias ver o que fazias.”", (t, d) => {
    const u = ease(t / d), c = z27(t, d, 1.03, 1.1, 480);
    return portico27(c, t) + multiplica("#7a6a90", 0.4) + cam(c, [[0, 640], [4, 840], [1, 1040]].map(([i, x], k) => chefe(i, x + u * 190, 1205 - k * 8, 1.95, t, { anda: "anda", olhar: k ? 0.5 : [[0, -0.6], [0.8, 0.5]], fala: k ? 0 : [[0, 1], [1.2, 0]] })).join("") + clarao(210, 900, 420, 0.5) + judas27(210, 1220, 2.1, t, { pose: [[0, "oferece"], [1.2, "maos"]], mao: t < 1.2 ? g(-14, -10, 0.55, saco27()) : "", lagrima: 1, olhar: 0.7, cima: [[0, 0.1], [1.2, -0.7]] }));
  }, { pausa: 0.6, som: [[0.5, "passos"]] }),
  M27("5a", 5, "Ele atirou as moedas no templo e retirou-se;", 0, { usa: ["sexta1-judas", "Ele atirou as moedas no templo e retirou-se;", { v: 1, z: 1.04 }], tr: "funde", pausa: 0.5, som: [[0.5, "batida"]] }),
  // só a partida: as moedas ficam, ele some na escuridão, e a luz continua acesa atrás dele
  M27("5b", 5, "e foi enforcar-se.", (t, d) => {
    const u = t / d, c = [540, 790, lerp(1.06, 1, ease(u))], x = lerp(640, 760, u), y = lerp(1010, 960, u);
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 30, 700), 0.1) + cam(c, clarao(760, 980, 620, 0.35) + monte(980, 50, 1.4, "#2a3363"), 0.4) + cam(c, `<path d="M-1200 1010 Q540 950 2300 1010 V2400 H-1200Z" fill="#2d3664"/><path d="M420 1180 Q700 1090 660 1030 Q650 990 830 940 L850 944 Q720 1000 740 1040 Q780 1110 700 1180Z" fill="#6a6f9c"/>`) + cam(c, vulto(judas27(x, y, lerp(0.72, 0.5, u), t, { anda: "anda", inclina: 10, cima: -1 }), "#141a38") + clarao(330, 1010, 520, 0.8) + `<rect x="-1200" y="1140" width="3500" height="1300" fill="#a8908e"/><rect x="-1200" y="1140" width="3500" height="26" fill="#d9c0b4"/><rect x="60" y="180" width="110" height="970" fill="#8f7a88"/><rect x="60" y="180" width="40" height="970" fill="#c9b0ac"/><rect x="980" y="180" width="110" height="970" fill="#6f5f78"/><path d="M-1200 -400 H2300 V200 H-1200Z" fill="#6f5f78"/>` + g(118, 700, 1.1, lamparina(t, 1)) + vezes(18, (i) => noChao27(240 + sem(i * 3 + 1) * 620, 1190 + sem(i * 7 + 2) * 110, 1.1 + sem(i) * 0.3)));
  }, { tr: "funde", pausa: 1.5, som: [[0.3, "vento"]] }),
  M27("6a", 6, "Os chefes dos sacerdotes", (t, d) => {
    const c = z27(t, d, 1, 1.07);
    return portico27(c, t, { n: "dia", a: "#c9ad92", b: "#f1e2cc", ch: "#dcc6a8" }) + cam(c, [[1, 170, 2.05], [0, 540, 2.3], [3, 910, 2.05]].map(([i, x, s], k) => chefe(i, x, 1220 + (k === 1 ? 16 : 0), s, t, { dir: x > 540 ? -1 : 1, pose: ["queixo", "maos", "maos"][k], cima: -0.9, olhar: 0.2 })).join("") + vezes(16, (i) => noChao27(150 + (i % 8) * 112 + sem(i) * 40, 1262 + Math.floor(i / 8) * 40, 1.4)));
  }, { tr: "funde", musica: "caminho" }),
  M27("6a", 6, "recolheram o dinheiro", (t, d) => {
    const c = z27(t, d, 1.02, 1.1), n = Math.floor(cl(t / (d * 0.85)) * 9);
    return portico27([540, 860, 1.6], t, { n: "dia", a: "#c9ad92", b: "#f1e2cc", ch: "#dcc6a8" }) + cam(c, chefe(1, 330, 1215, 2.4, t, { ajoelha: 1, pose: "estende", olhar: 0.6, cima: -0.9 }) + chefe(3, 880, 1205, 2.2, t, { dir: -1, ajoelha: 1, pose: "oferece", mao: g(-14, -10, 0.6, saco27()), olhar: 0.6, cima: -0.8 }) + vezes(9, (i) => i < n ? "" : noChao27(500 + (i % 5) * 62, 1240 + Math.floor(i / 5) * 40, 1.6)));
  }, { som: [[0.4, "batida"], [1, "batida"]] }),
  M27("6b", 6, "e disseram: “Não é lícito colocá-lo", (t, d) => {
    const c = z27(t, d, 1.02, 1.08);
    return portico27([660, 780, 1.3], t, { n: "dia", a: "#c9ad92", b: "#f1e2cc", ch: "#dcc6a8" }) + cam(c, chefe(0, 330, 1330, 2.7, t, { pose: [[0, "maos"], [0.5, "pare"]], fala: [[0, 0], [0.6, 1]], olhar: 0.7 }) + chefe(3, 830, 1330, 2.55, t, { dir: -1, pose: "oferece", mao: g(-14, -10, 0.6, saco27()), olhar: 0.7, cara: "surpresa" }));
  }, {}),
  M27("6b", 6, "no cofre das esmolas,", (t, d) => {
    const c = z27(t, d, 1, 1.08), u = cl((t - 0.5) / 0.6);
    return portico27([540, 800, 1.3], t, { n: "dia", a: "#c9ad92", b: "#f1e2cc", ch: "#dcc6a8" }) + cam(c, clarao(640, 860, 560, 0.8) + g(720, 1230, 1.6, `<ellipse cy="6" rx="140" ry="16" fill="#000" opacity=".15"/><rect x="-120" y="-170" width="240" height="176" rx="14" fill="#8a5a34"/><rect x="-134" y="-190" width="268" height="40" rx="10" fill="#a8713f"/><path d="M-96 -286 Q0 -254 96 -286 L26 -188 H-26Z" fill="${OURO}"/><ellipse cy="-286" rx="96" ry="20" fill="#f3d27a"/><ellipse cy="-284" rx="66" ry="12" fill="#6b4a1c"/><path d="M-120 -90 H120" stroke="${OURO}" stroke-width="10"/>`) + P("idosa", 310, 1225, 2, t, { k: 3, cara: "feliz", pose: "leva", olhar: 0.6, cima: 0 }) + (u < 1 ? moeda27(lerp(560, 700, u), lerp(925, 780, S(u * PI * 0.5)) + 0, 0.8, t * 200) : ""));
  }, { tr: "funde", som: [[1, "batida"]] }),
  M27("6b", 6, "porque é preço de sangue.”", (t, d) => {
    const c = z27(t, d, 1, 1.12, 540, 860);
    return portico27([540, 800, 1.5], t, { n: "tarde", a: "#8a5f5a", b: "#b98a80", ch: "#8f6a62" }) + multiplica("#7a4a5a", 0.45) + cam(c, chefe(0, 130, 1210, 2.1, t, { dir: -1, pose: "cruzados", olhar: 0.5, cima: -0.3 }) + chefe(1, 960, 1210, 2.1, t, { pose: "cruzados", olhar: 0.5, cima: -0.3 }) + clarao(540, 950, 420, 0.7) + `<rect x="330" y="1060" width="420" height="40" rx="10" fill="#6b4426"/><path d="M370 1100 H710 L730 1400 H350Z" fill="#4f3220"/>` + g(540, 1046, 1.9, saco27()) + [[420, 1056], [680, 1056]].map(([x, y]) => noChao27(x, y, 1.4)).join(""));
  }, { pausa: 0.7, som: [[0.4, "sombra"]] }),
  M27(7, 7, "Depois de deliberarem em conselho,", (t, d) => {
    const c = z27(t, d, 1.08, 1.01);
    return conselho27(c, t) + cam(c, clarao(540, 860, 620, 0.7) + chefe(2, 540, 1120, 1.95, t, { pose: "maos", cima: -0.7, olhar: 0 }) + chefe(1, 230, 1160, 2.05, t, { pose: "oferece", fala: [[0, 1], [1.2, 0]], olhar: 0.7 }) + chefe(4, 850, 1160, 2.05, t, { dir: -1, pose: "queixo", fala: [[0, 0], [1.2, 1]], olhar: 0.7 }) + `<rect x="120" y="1060" width="840" height="46" rx="14" fill="#a8713f"/><path d="M170 1106 H910 L930 1420 H150Z" fill="#7a4e2c"/>` + g(540, 1052, 1.3, saco27()) + vezes(5, (i) => noChao27(330 + (i > 2 ? i * 110 : i * 60), 1062, 1.2)) + g(790, 1056, 1.1, vela15(t)));
  }, { tr: "funde" }),
  M27(7, 7, "compraram com ele o campo de um oleiro,", (t, d) => {
    const c = z27(t, d, 1, 1.07);
    return campo27(c, t, "ouro") + cam(c, `<path d="M640 1160 V760 L880 640 L1120 760 V1160Z" fill="#d9a878"/><path d="M600 780 L880 620 L1160 780" stroke="#8a5a34" stroke-width="26" fill="none" stroke-linejoin="round"/><path d="M800 1160 V900 Q880 830 960 900 V1160Z" fill="#6b4426"/>` + pote27(1060, 1180, 1) + pote27(690, 1176, 0.8, "#c98a5a") + P("homem", 640, 1230, 2.15, t, { dir: -1, k: 4, pose: "oferece", cara: "sereno", olhar: 0.7, roupa: OLEIRO }) + chefe(1, 230, 1230, 2.15, t, { pose: "oferece", mao: g(-14, -10, 0.55, saco27()), olhar: 0.7 }) + g(940, 1250, 1.2, torno27(t)));
  }, { tr: "funde", som: [[0.3, "passaros"], [0.9, "batida"]] }),
  M27(7, 7, "para servir de cemitério aos forasteiros.", (t, d) => {
    const c = z27(t, d, 1.07, 1);
    return campo27(c, t, "tarde", { terra: "#a8664a" }) + TARDE27(0.2) + cam(c, tumba27(300, 1190, 1.1) + tumba27(790, 1170, 0.9) + tumba27(1110, 1230, 1) + tumba27(-60, 1240, 1) + clarao(540, 940, 460, 0.6) + P("pastor", 480, 1265, 2, t, { k: 3, cara: "triste", pose: "noPeito", cima: -0.6, olhar: -0.3 }) + P("mulher2", 690, 1275, 1.95, t, { dir: -1, k: 5, cara: "reza", pose: "ora", cima: -0.4 })) + bando(200 + t * 60, 400, t, 4, "#5a3c50");
  }, { tr: "funde", pausa: 0.6, som: [[0.3, "vento"]] }),
  M27(8, 8, "Por isso aquele campo é chamado até hoje", (t, d) => {
    const c = z27(t, d, 1, 1.06);
    return campo27(c, t, "tarde", { luz: [240, 600, 800], cidade: 900 }) + cam(c, clarao(420, 900, 480, 0.5) + P("idoso", 360, 1230, 2.15, t, { k: 6, cara: "triste", pose: [[0, "maos"], [0.6, "estende"]], fala: 1, olhar: 0.6 }) + P("menino2", 660, 1245, 2.1, t, { k: 2, cara: "sereno", olhar: [[0, -0.6], [0.9, 0.7]], cima: 0.2 }) + tumba27(1010, 1230, 1));
  }, { tr: "funde" }),
  M27(8, 8, "Haceldama,", (t, d) => campo27(z27(t, d, 1.05, 1.1), t, "tarde") + TARDE27(0.25) + cam([540, 785, 1.05], tumba27(230, 1200, 1.1) + tumba27(860, 1190, 1)) + letreiro("Haceldama", 540, 640, 150, t, 0.1, "#fff0d0"), { som: [[0.1, "coro"]] }),
  M27(8, 8, "isto é, Campo de Sangue.", (t, d) => {
    const c = z27(t, d, 1.02, 1.14, 540, 900);
    return campo27(c, t, "tarde", { terra: "#8f4a34" }) + TARDE27(0.25) + cam(c, tumba27(540, 1090, 0.9) + vezes(26, (i) => g(-380 + (i % 13) * 150 + sem(i) * 60, 1150 + Math.floor(i / 13) * 110 + sem(i + 3) * 40, 1.4 + (i > 12 ? 0.7 : 0), papoula27(t, i))));
  }, { pausa: 0.8, som: [[0.2, "vento"]] }),
  M27("9a", 9, "Cumpriu-se então o que foi anunciado", (t, d) => {
    const c = z27(t, d, 1, 1.07);
    return noiteAntiga(c, t, { estrela: [760, 330] }) + cam(c, clarao(540, 860, 560, 0.5) + autor("jeremias", 540, 1225, 2.4, t, { pose: "maos", olhar: 0.2, cima: [[0, -0.6], [1.2, 0.6]] }) + g(548, 930, 0.72, rolo(t, 1, 1, 4)));
  }, { tr: "luz", som: [[0.3, "papel"]] }),
  M27("9a", 9, "pelo profeta Jeremias, que diz:", (t, d) => noiteAntiga([540, 760, 1.3], t, { semChao: 1 }) + clarao(540, 760, 700, 0.6) + autor("jeremias", 540, 1500, lerp(3.2, 3.35, ease(t / d)), t, { pose: "peito", fala: [[0, 0], [d * 0.6, 1]], olhar: 0.1, cima: 0.5 }) + letras("Jeremias", 540, 400, 110, t, 0.3, "#fff0d0"), {}),
  M27("9b", 9, "“Tomaram as trinta moedas de prata,", profecia("jeremias", (t) => [
    chao27 + P("fariseu", 330, 1000, 1.7, t, { pose: "oferece", olhar: 0.7, k: 2 }) + P("fariseu", 830, 1000, 1.7, t, { dir: -1, pose: "leva", olhar: 0.7, k: 5 }),
    clarao(560, 700, 300, 0.6) + vezes(10, (i) => { const u = cl((t - 0.6 - i * 0.09) / 0.5); return u <= 0 ? "" : moeda27(lerp(440, 655, u), lerp(745, 765 - (i % 5) * 12, u) - 90 * S(u * PI), 0.85, i * 40); }),
  ], { abre: 1 }), { som: [[0.2, "papel"], [1, "batida"]] }),
  M27("9b", 9, "preço daquele que foi avaliado,", profecia("jeremias", (t) => [
    chao27 + [[190, 1], [360, 1], [900, -1], [1040, -1]].map(([x, l], i) => P(i % 2 ? "homem" : "idoso", x, 1005, 1.35, t, { dir: l, pose: "queixo", olhar: 0.7, k: i })).join(""),
    clarao(620, 700, 420, 0.95) + J(620, 1005, 1.95, t, { pose: "maos", olhar: 0, cima: 0 }),
  ])),
  M27("9b", 9, "a quem os filhos de Israel puseram preço,", profecia("jeremias", (t, d) => {
    const q = lerp(12, -9, ease((t - 0.3) / 1.2)), a = q * PI / 180, X = 560, Y = 560, L = 230, p = (l) => [X + l * L * C(a), Y + l * L * S(a)], [x1, y1] = p(-1), [x2, y2] = p(1), prato = (x, y) => `<path d="M${n1(x)} ${n1(y)} L${n1(x - 86)} ${n1(y + 190)} M${n1(x)} ${n1(y)} L${n1(x + 86)} ${n1(y + 190)}" stroke="#7a4a20" stroke-width="5"/><path d="M${n1(x - 104)} ${n1(y + 188)} H${n1(x + 104)} Q${n1(x + 60)} ${n1(y + 238)} ${n1(x)} ${n1(y + 238)} Q${n1(x - 60)} ${n1(y + 238)} ${n1(x - 104)} ${n1(y + 188)}Z" fill="#a86f2e"/>`;
    return [chao27 + `<path d="M${X} 540 V1010 M${X - 110} 1010 H${X + 110}" stroke="#7a4a20" stroke-width="22" stroke-linecap="round"/><path d="M${n1(x1)} ${n1(y1)} L${n1(x2)} ${n1(y2)}" stroke="#7a4a20" stroke-width="15" stroke-linecap="round"/>` + prato(x1, y1) + prato(x2, y2), vezes(9, (i) => moeda27(x2 - 56 + (i % 4) * 36, y2 + 170 - Math.floor(i / 4) * 26, 0.85, i * 30)) + clarao(x1, y1 + 110, 260, 1) + raios(x1, y1 + 110, 330, t, 18, 0.5) + g(x1, y1 + 186, 0.95, ovelha(t))];
  }), { som: [[0.6, "sombra"]] }),
  M27(10, 10, "e deram-nas pelo campo de um oleiro,", profecia("jeremias", (t) => [
    chao27 + pote27(330, 1000, 1.2) + pote27(500, 1010, 0.9) + P("homem", 800, 1005, 1.75, t, { dir: -1, pose: "amassa27", olhar: 0.5, cima: -0.7, k: 3, roupa: OLEIRO }) + g(670, 960, 1, torno27(t)),
    clarao(430, 760, 260, 0.5) + vezes(5, (i) => moeda27(330 + i * 44, 700 + S(t * 2 + i) * 8, 0.8, i * 50)),
  ]), { som: [[0.3, "batida"]] }),
  M27(10, 10, "como o Senhor me ordenou.”", (t, d) => {
    const u = ease(t / d), c = z27(t, d, 1.02, 1.08);
    return noiteAntiga(c, t, {}) + cam(c, doAlto2(540, 1240, 0.35 + 0.6 * u, t) + autor("jeremias", 540, 1225, 2.2, t, { ajoelha: 1, pose: "acolhe2", olhar: 0, cima: lerp(0.3, 1, u), cara: "sereno" })) + poeira(t, 26, "#ffe9ae");
  }, { tr: "luz", pausa: 0.9, som: [[0.3, "coro"]] }),
];
const guarda27 = (i, x, y, s, t) => P("homem", x, y, s, t, { anda: "anda", k: i * 2.1 + 3, cara: "sereno", roupa: { tunica: i % 2 ? "#7a5f4a" : "#6a6f5a", manto: "#3f4658", faixa: "#c9a062", turbante: "#9a9484", pele: i % 2, cabelo: "#2a1a0c" } });
