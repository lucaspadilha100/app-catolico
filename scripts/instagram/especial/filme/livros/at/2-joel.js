// inclui: 2-pecas.js
const ONZE_2 = ["andre", "tiago", "joao", "filipeApostolo", "tome", "bartolomeu", "mateus", "tiagoAlfeu", "simaoZelote", "judasTadeu", "matias"];
const onze2 = (t, y, s, p = {}, passo = 172) => turmaA(t, ONZE_2.map((n, i) => [n, 540 + (i - 5) * passo, y + (i % 2) * 14, s]), (i, n) => ({ cara: varia(i, ["feliz", "serio", "feliz"]), pose: varia(i, ["maos", "peito", "parado"]), olhar: 0.4, ...(typeof p === "function" ? p(i, n) : p) }));
const joelDiz2 = (c, t) => noiteAntiga(c, t, {});
const planos = [
  A2("14a", "Então Pedro se pôs de pé, com os onze,", (t, d) => {
    const c = [540, 780, lerp(1.12, 1, ease(t / d))];
    return sobradoA("dia", { luz: 1 })(c, t) + cam(c, onze2(t, 1150, 1.6, {}, 178) + at("pedro", 540, 1285, 2.35, t, { pose: "maos", cara: "feliz", olhar: [[0, -0.5], [1, 0.5]] }));
  }, { tr: "luz", musica: "gloria", som: [[0.3, "passos"]] }),
  A2("14a", "levantou a voz e falou assim:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 760);
    return sobradoA("dia", { luz: 1 })(c, t) + cam(c, turmaA(t, [["andre", 60, 1300, 2.2], ["joao", 1010, 1300, 2.2], ["tiago", -230, 1280, 2.1], ["mateus", 1300, 1280, 2.1]], { olhar: 0.6 }) + at("pedro", 540, 1390, 3, t, { fala: 1, cara: "feliz", pose: [[0, "maos"], [0.5, "suspende"], [1.7, "maos"]], olhar: S(t * 1.5) * 0.6, cima: 0.2 }));
  }, { som: [[0.3, "passos"]] }),
  A2("14a", "“Homens da Judeia, e todos vós que morais em Jerusalém,", (t, d) => {
    const c = [540, lerp(820, 770, ease(t / d)), lerp(1.14, 1, ease(t / d))];
    return sobradoA("dia", { luz: 1 })(c, t) + cam(c, turmaA(t, [["pedro", 540, 1060, 1.65, { fala: 1, pose: "abre", cara: "feliz" }], ["joao", 330, 1055, 1.5], ["andre", 750, 1055, 1.5], ["tiago", 150, 1050, 1.5], ["tome", 930, 1050, 1.5]]) + povoA(t, 1190, 1.45, 18) + povoA(t, 1290, 1.8, 16));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  A2("14a", "ficai sabendo disto", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 540, 760);
    return viela(c, t, "dia") + cam(c, turmaA(t, [["arabe", 200, 1320, 2.6, { cara: "serio", pose: "queixo" }], ["romana", 540, 1335, 2.6, { pose: "maos" }], ["libio", 880, 1320, 2.6, { pose: "peito" }], ["capadocio", -200, 1300, 2.4], ["meda", 1290, 1300, 2.4]], { olhar: 0.4, cima: 0.3 }));
  }),
  A2("14a", "e escutai com atenção as minhas palavras.", (t, d) => {
    const c = [lerp(460, 620, ease(t / d)), 790, 1.05];
    return vila(c, t, "dia") + cam(c, turmaA(t, [["avoh", 90, 1250, 2.1, { pose: "ouvidos", cara: "feliz" }], ["menino2", 330, 1265, 2.15, { cara: "feliz", pose: "maos", cima: 0.4 }], ["menina", 550, 1265, 2.15, { cara: "surpresa", pose: "queixo", cima: 0.4 }], ["egipcia", 790, 1250, 2.15, { cara: "feliz", pose: "peito" }], ["parto", 1040, 1255, 2.15, { cara: "surpresa", pose: "cruzados" }], ["pontico", 1290, 1245, 2.05], ["elamita", -160, 1245, 2.05]], { olhar: 0.6, dir: 1 }) + g(440, 1295, 1.05, caoA(t, 0, { cima: 0.6 })));
  }, { tr: "desliza" }),
  A2("15a", "Estes homens não estão embriagados, como pensais,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 770);
    return sobradoA("dia", { luz: 1 })(c, t) + cam(c, turmaA(t, [["tome", 80, 1290, 2.2, { cara: "riso", pose: "peito" }], ["joao", 1000, 1290, 2.2, { cara: "riso", pose: "peito" }], ["bartolomeu", -190, 1275, 2.1, { pose: "maos" }], ["filipeApostolo", 1260, 1275, 2.1, { pose: "maos" }], ["pedro", 540, 1350, 2.8, { fala: 1, pose: "nega", cara: "feliz", olhar: S(t * 2) * 0.5 }]]));
  }, { tr: "funde", som: [[0.6, "risada"]] }),
  A2("15a", "pois ainda são nove horas da manhã.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 860);
    return vila(c, t, "ouro") + clarao(860, 420, 420, 0.9) + `<circle cx="860" cy="420" r="70" fill="#fff6cf"/>` + cam(c, g(540, 1180, 1.25, relogioDeSol(-46 + t * 2)) + g(210, 1255, 1.3, galinha(t, 0, { bica: 6 })) + g(900, 1260, 1.05, gatoA(t, 1)) + quemA("menina2", -140, 1250, 2.1, t, { cara: "feliz" }) + quemA("homemB", 1240, 1240, 2.1, t, { dir: -1, cara: "surpresa", pose: "queixo" }));
  }, { tr: "luz", som: [[0.2, "passaros"]] }),
  A2("16a", "O que está acontecendo é o que foi dito pelo profeta Joel:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 780);
    return joelDiz2(c, t) + cam(c, clarao(540, 720, 640, 0.8) + quemA("joel", 540, 1270, 2.7, t, { pose: "segura28", cara: "feliz", fala: 1, cima: [[0, -0.4], [1.2, 0.8]] }) + g(540, 1040 + S(t * 2) * 4, 1, rolo(t, 1, ease(t / 0.7), 6)) + g(-190, 1240, 1.3, ovelha(t)) + g(1210, 1240, 1.3, ovelha(t, 2))) + nomeA("Joel", 540, 380, t, 0.2, 110);
  }, { tr: "luz", musica: "noite", som: [[0.2, "papel"], [0.8, "vento"]] }),
  A2("17a", "‘Nos últimos dias, diz o Senhor,", (t, d) => {
    const c = [540, lerp(840, 740, ease(t / d)), 1.05];
    return noiteAntiga(c, t, { estrela: [540, 380] }) + cam(c, clarao(540, 380, 700, 0.9) + raios(540, 380, 1000, t, 26, 0.35) + quemA("joel", 260, 1270, 2.1, t, { cima: 1, dir: 1, olhar: 0.5, pose: "ergue", cara: "feliz" }) + g(840, 1240, 1.2, ovelha(t)) + g(990, 1260, 1.1, ovelha(t, 2)));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  A2("17a", "derramarei do meu Espírito sobre todas as pessoas.", (t, d) => {
    const c = [540, 790, lerp(1.1, 1, ease(t / d))];
    return ceuA("ouro", 540, 420, 1000)(c, t) + cam(c, chao2("#c9c06c", "#b3b05a", 1060) + pombaDeLuz(540, 380 + S(t * 2) * 10, 1.1, t) + vezes(26, (i) => { const u = (t * 0.5 + sem(i)) % 1; return clarao(-420 + sem(i + 7) * 1920, lerp(420, 1180, u), 46, S(u * PI)); }) + turmaA(t, [["homemC", 60, 1250, 2, { pose: "ergue" }], ["asiana", 290, 1260, 2, { pose: "ora" }], ["menino2", 500, 1265, 2.1, { pose: "alegria" }], ["avo1", 710, 1255, 2, { pose: "maos" }], ["libio", 940, 1250, 2, { pose: "ergue" }], ["avoh", -170, 1245, 2, { pose: "ora" }], ["panfilia", 1180, 1250, 2, { pose: "maos" }], ["arabe", 1410, 1245, 2, {}]], { cima: 1, cara: "riso", olhar: 0.3 }));
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"], [0.8, "vento"]] }),
  A2("17a", "Os vossos filhos e as vossas filhas profetizarão,", (t, d) => {
    const c = [lerp(460, 620, ease(t / d)), 800, 1.06];
    return olivalA("dia", { x: 540, z: 0.9, trilha: 1 })(c, t) + cam(c, turmaA(t, [["menino", 200, 1260, 2.35, { pose: "contaA", fala: 1, dir: -1 }], ["menina", 520, 1265, 2.35, { pose: "maos", fala: 1 }], ["menino2", 830, 1260, 2.35, { pose: "ergue", fala: 1 }], ["menina2", -110, 1255, 2.3, { pose: "maos", fala: 1 }], ["avo1", 1160, 1240, 2.1, { pose: "ora" }]], { cara: "riso", olhar: 0.4 }) + fogos2([["menino", 200, 1260, 1.75], ["menina", 520, 1265, 1.75], ["menino2", 830, 1260, 1.75], ["menina2", -110, 1255, 1.75]], t) + borboletas(t, 3, 380, 700));
  }, { tr: "funde", som: [[0.3, "risada"]] }),
  A2("17a", "os vossos jovens terão visões,", (t, d) => {
    const c = [540, lerp(820, 760, ease(t / d)), 1.05];
    return olivalA("madrugada", { x: 1300, z: 0.6 })(c, t) + cam(c, clarao(760, 560, 620, 0.9) + g(760, 780, 0.66, `<g opacity=".9">${jerusA("ouro", 1)}</g>`) + nuvem(480, 800, 1.1, 0.95) + nuvem(900, 810, 1.3, 0.95) + nuvem(700, 830, 1.2, 0.95) + quemA("jovem", 240, 1260, 2.5, t, { dir: 1, cima: 0.8, olhar: 0.7, pose: "pasmoA", cara: "surpresa" }) + quemA("moca2", -110, 1250, 2.3, t, { dir: 1, cima: 0.8, olhar: 0.7, pose: "noPeito", cara: "riso" }) + g(1010, 1250, 1.25, ovelha(t)));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  A2("17a", "e os vossos anciãos terão sonhos.", (t, d) => {
    const c = zum(t, d, 1.03, 1.12, 540, 850);
    return quartoA(1, { noite: 1, breu: 0.6, velas: [-330, 1400] })(c, t) + cam(c, g(540, 1190, 1.55, cama(deitado("idoso", t, { cara: "dorme", roupa: { tunica: "#c9b48a", manto: "#7a6a4a" } }))) + op(ease(t / 0.8), nuvem(620, 560 + S(t * 1.5) * 8, 2.1, 0.95) + `<circle cx="430" cy="790" r="20" fill="#fff" opacity=".9"/><circle cx="380" cy="850" r="12" fill="#fff" opacity=".9"/>` + `<clipPath id="sonho-2"><rect x="450" y="450" width="360" height="190" rx="95"/></clipPath><g clip-path="url(#sonho-2)"><rect x="440" y="440" width="380" height="210" fill="#8fcdf0"/><circle cx="720" cy="500" r="30" fill="#fff3bf"/><path d="M430 600 Q620 540 830 600 V660 H430Z" fill="#8fbf62"/>${g(580 + S(t * 1.2) * 16, 610, 0.62, ovelha(t))}${g(690, 540 - S(t * 2) * 10, 0.5, ave(t, "#fff", 0))}</g>`) + g(1130, 1240, 1.05, gatoA(t * 0.4, 0, { dorme: 1 })));
  }, { tr: "funde", musica: "noite", som: [[0.3, "vento"]] }),
  A2("18a", "Sim, naqueles dias derramarei do meu Espírito", (t, d) => {
    const c = zum(t, d, 1, 1.09, 540, 700);
    return ceuA("ouro", 540, 560, 1100)(c, t) + cam(c, pombaDeLuz(540, 600 + S(t * 2) * 12, 1.8, t) + vezes(14, (i) => { const u = (t * 0.45 + i / 14) % 1, x = -300 + sem(i + 3) * 1700; return op(S(u * PI), g(x, lerp(700, 1250, u), 0.9, linguaA(t, i))); }));
  }, { tr: "luz", musica: "gloria", som: [[0.2, "vento"], [0.7, "coro"]] }),
  A2("18a", "sobre os meus servos e sobre as minhas servas,", (t, d) => {
    const c = [lerp(450, 630, ease(t / d)), 790, 1.05];
    return vila(c, t, "ouro") + cam(c, turmaA(t, [["servo", 250, 1250, 2.35, { dir: 1, pose: "abraca", mao: g(10, 0, 0.75, cesto(g(-30, -46, 0.8, pao()) + g(28, -50, 0.8, pao()))), cara: "riso" }], ["serva", 760, 1255, 2.35, { dir: -1, pose: "jarro", mao: g(-40, 34, 0.95, jarro("#b5653f", 1)), cara: "riso" }], ["servo", 1170, 1245, 2.1, { roupa: { tunica: "#a8b08a", manto: "#6f7a50", pele: 2 }, pose: "maos", cara: "feliz" }], ["serva", -140, 1245, 2.1, { roupa: { tunica: "#d9b0a0", manto: "#9a6a5a", veu: "#c99a8a", pele: 1 }, pose: "ora" }]], { cima: 0.5 }) + fogos2([["servo", 250, 1250, 2.35], ["serva", 760, 1255, 2.35], ["servo", 1170, 1245, 2.1], ["serva", -140, 1245, 2.1]], t, (i) => ease((t - 0.3 - i * 0.15) / 0.7)));
  }, { tr: "desliza", som: [[0.5, "coro"]] }),
  A2("18a", "e eles profetizarão.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 770);
    return vila(c, t, "ouro") + cam(c, turmaA(t, [["serva", 280, 1310, 2.6, { fala: 1, pose: "maos", cara: "riso", dir: 1 }], ["servo", 810, 1310, 2.6, { fala: 1, pose: "ergue", cara: "riso", cima: 0.6 }]]) + fogos2([["serva", 280, 1310, 2.6], ["servo", 810, 1310, 2.6]], t) + turmaA(t, [["menino", -140, 1280, 2.2, { cara: "surpresa" }], ["avoh", 1240, 1270, 2.2, { cara: "riso", pose: "maos" }]]));
  }),
  A2("19a", "Farei aparecer prodígios no alto do céu", (t, d) => {
    const c = [540, lerp(860, 660, ease(t / d)), 1.05];
    return noiteAntiga(c, t, {}) + cam(c, vezes(7, (i) => { const u = (t * 0.5 + i / 7) % 1, x = 1500 - u * 1300 + sem(i) * 400 - 500, y = 180 + u * 420 + sem(i + 5) * 160; return op(S(u * PI), `<path d="M${n1(x + 200)} ${n1(y - 90)} L${n1(x)} ${n1(y)}" stroke="#fff3c4" stroke-width="7" stroke-linecap="round" opacity=".6"/>` + estrelinha(x, y, 1.7, t * 60)); }) + quemA("joel", 540, 1270, 2, t, { cima: 1, pose: "pasmoA", cara: "surpresa" }) + g(230, 1250, 1.2, ovelha(t)));
  }, { tr: "luz", musica: "tenso", som: [[0.2, "vento"]] }),
  A2("19a", "e sinais embaixo, na terra:", (t, d) => {
    const c = [540 + S(t * 26) * 7, 820, 1.05];
    return cam(c, ceu("tempestade"), 0.08) + cam(c, nuvens15(t, "#4a5368", 0.9, 260), 0.2) + cam(c, montes2("#5a5470", "#6a6480", 1010), 0.5) + cam(c, chao2("#6a5a58", "#574a50", 1010) + `<path d="M420 1080 L500 1130 L470 1190 L590 1250 L560 1340 L690 1500" stroke="#2a2030" stroke-width="${n1(20 + 12 * ease(t))}" fill="none"/>` + g(-160, 1110, 1.3, secaA(t)) + g(1240, 1110, 1.2, secaA(t + 1)) + g(820 + t * 60, 1090, 1.1, ovelha(t * 3)) + g(960 + t * 60, 1110, 1.1, ovelha(t * 3, 2)) + bando(260 - t * 40, 640, t * 1.6, 5, "#2a2840")) + (S(t * 3.1) > 0.94 ? ret("#fff", 0.35) : "");
  }, { tr: "funde", som: [[0.1, "trovao"]] }),
  A2("19a", "sangue, fogo e nuvens de fumaça.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 860);
    return cam(c, ceu("tarde"), 0.08) + cam(c, montes2("#5a3a50", "#6f4658", 1000), 0.5) + cam(c, `<path d="M-1300 1090 H2400 V2400 H-1300Z" fill="#4a3040"/><path d="M-1300 1130 Q200 1100 900 1150 T2400 1140 V1230 Q900 1250 200 1210 T-1300 1220Z" fill="#8a3038"/>` + [[120, 1.8], [540, 2.6], [930, 1.9], [-250, 1.7], [1290, 1.8]].map(([x, s], i) => clarao(x, 1010, 240, 0.8) + g(x, 1120, s, chama(t + i))).join("") + [[120, 0], [540, 1], [930, 2], [1290, 3], [-250, 4]].map(([x, k]) => vezes(16, (i) => { const u = (t * 0.22 + i / 16) % 1; return `<ellipse cx="${n1(x + S(u * 5 + k) * 60 * u)}" cy="${n1(930 - u * 760)}" rx="${n1(26 + u * 130)}" ry="${n1(34 + u * 80)}" fill="#8f8290" opacity="${(0.17 * (1 - u * 0.8)).toFixed(3)}"/>`; })).join(""));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  A2("20a", "O sol vai se transformar em trevas,", (t, d) => {
    const c = zum(t, d, 1, 1.06, 540, 640), u = ease(t / (d * 0.8));
    return cam(c, ceu("tarde"), 0.08) + op(u * 0.8, ret("#0e1026")) + cam(c, clarao(540, 440, 620 * (1 - u * 0.4), 1 - 0.5 * u) + `<circle cx="540" cy="440" r="150" fill="#ffe9a0"/><circle cx="${n1(lerp(190, 540, u))}" cy="${n1(lerp(350, 440, u))}" r="154" fill="#15132c"/>`) + cam(c, `<path d="M-1300 1050 Q540 1000 2400 1050 V2400 H-1300Z" fill="#241c38"/>` + turmaA(t, [["homemA", 330, 1240, 1.9, { pose: "sombraA" }], ["asiana", 700, 1245, 1.9, { pose: "tapa" }], ["menino", 1010, 1250, 1.9, {}], ["avo1", -40, 1240, 1.9, { pose: "ora" }]], { cima: 1, cara: "surpresa" })) + op(u * 0.45, ret("#0e1026"));
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  A2("20a", "e a lua, em sangue,", (t, d) => {
    const c = zum(t, d, 1, 1.08, 540, 640), u = ease(t / (d * 0.8));
    return cam(c, ceu("noite"), 0.06) + cam(c, estrelas(t, 70, 900), 0.1) + cam(c, clarao(540, 450, 460, 0.5) + `<circle cx="540" cy="450" r="160" fill="#f6efd8"/>` + op(u, `<circle cx="540" cy="450" r="160" fill="#b5433a"/>`) + `<circle cx="480" cy="410" r="26" fill="#000" opacity=".08"/><circle cx="600" cy="490" r="38" fill="#000" opacity=".08"/><circle cx="570" cy="370" r="18" fill="#000" opacity=".08"/>` + nuvem(330 + t * 20, 590, 1.2, 0.35, "#5a4a78") + `<path d="M-1300 1050 Q540 1000 2400 1050 V2400 H-1300Z" fill="#1b1b40"/>` + g(540, 1090, 0.72, jerusA("noite", 0.7)));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  A2("20a", "antes que venha o grande e glorioso dia do Senhor.", (t, d) => {
    const c = [540, lerp(820, 700, ease(t / d)), 1.05], u = ease(t / (d * 0.7)), y = lerp(1060, 720, u);
    return cam(c, ceu(u > 0.5 ? "ouro" : "madrugada"), 0.08) + cam(c, clarao(540, y, 900, 1) + raios(540, y, 1500, t, 30, 0.6) + `<circle cx="540" cy="${n1(y)}" r="130" fill="#fffbe6"/>`) + cam(c, nuvem(120, 540, 1.4, 0.9, "#fff6e2") + nuvem(980, 480, 1.3, 0.9, "#fff6e2") + `<path d="M-1300 1050 Q540 1000 2400 1050 V2400 H-1300Z" fill="#b3a85a"/>` + g(540, 1066, 0.8, jerusA("ouro")) + `<path d="M-1300 1120 Q540 1080 2400 1130 V2400 H-1300Z" fill="#c9c06c"/>`) + bando(100 + t * 120, 480, t, 6, "#fff");
  }, { tr: "luz", musica: "gloria", som: [[0.3, "coro"]] }),
  A2("21a", "E todo aquele que invocar o nome do Senhor", (t, d) => {
    const c = [lerp(450, 630, ease(t / d)), 780, 1.05];
    return olivalA("ouro", { x: 700, z: 0.7 })(c, t) + cam(c, clarao(540, 420, 700, 0.9) + turmaA(t, [["romano", 90, 1250, 2.15, { pose: "ergue" }], ["meda", 330, 1255, 2.15, { pose: "ora", cara: "reza" }], ["avoh", 570, 1250, 2.15, { pose: "ergue" }], ["libio", 810, 1255, 2.15, { pose: "ora", cara: "reza" }], ["menina2", 1030, 1260, 2.2, { pose: "maos" }], ["mesopotamio", -160, 1245, 2.1, { pose: "ora", cara: "reza" }], ["romana", 1270, 1245, 2.1, { pose: "ergue" }]], { cima: 1, fala: 1, cara: "feliz", olhar: 0.2 }));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  A2("21a", "será salvo.’", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 740);
    return ceuA("ouro", 540, 720, 1100)(c, t) + cam(c, chao2("#c9c06c", "#b3b05a", 1080) + turmaA(t, [["jesus", 540, 1290, 2.6, { pose: "acolhe", cara: "feliz" }], ["avo1", 190, 1290, 2.1, { pose: "peito", cara: "riso", olhar: 0.7, dir: 1 }], ["libio", 890, 1290, 2.15, { pose: "peito", cara: "riso", olhar: 0.7, dir: -1 }], ["menino2", -80, 1280, 2.1, { cara: "riso", pose: "alegria" }], ["panfilia", 1180, 1280, 2.1, { cara: "riso", pose: "maos" }]]));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
];
