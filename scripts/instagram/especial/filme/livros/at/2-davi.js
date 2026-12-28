// inclui: 2-pecas.js
const patioDavi2 = (c, t, n = "dia") => cam(c, ceu(n), 0.08) + cam(c, nuvensA(t, n), 0.15) + cam(c, g(540, 1000, 0.8, jerusA(PEDRA_A[n] ? n : "noite", n === "noite" ? 0.8 : 0)), 0.45) + cam(c, `<path d="M-1300 1060 H2400 V2400 H-1300Z" fill="${n === "noite" ? "#4a4e78" : "#dcc592"}"/><path d="M-1300 1150 H2400 M-1300 1270 H2400" stroke="#000" stroke-opacity=".07" stroke-width="8"/>`);
const tronoLiso2 = trono.replace(/<circle[^>]*>/, "");
const tronoReal2 = (c, t) => { const l = "#7a4f86"; return ret(l) + cam(c, `<rect x="-1200" y="-300" width="3500" height="1440" fill="#8f5f9a"/>${vezes(8, (i) => `<rect x="${-560 + i * 300}" y="150" width="74" height="1000" fill="#efdcc0"/><rect x="${-526 + i * 300}" y="150" width="40" height="1000" fill="#000" opacity=".1"/><rect x="${-580 + i * 300}" y="120" width="114" height="44" rx="8" fill="${OURO}"/>`)}<path d="M-1200 1110 H2300 V2400 H-1200Z" fill="#a8806a"/><path d="M380 1110 H700 L960 2400 H120Z" fill="#a83a4a"/><path d="M400 1110 L150 2400 M680 1110 L930 2400" stroke="${OURO}" stroke-width="10"/>`); };
const planos = [
  A2("29a", "Irmãos, seja-me permitido dizer-vos com franqueza", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 770);
    return sobradoA("dia", { luz: 1 })(c, t) + cam(c, turmaA(t, [["parto", 60, 1300, 2.3, { olhar: 0.7 }], ["egipcia", 1010, 1300, 2.3, { olhar: 0.7 }], ["pedro", 540, 1350, 2.8, { fala: 1, pose: [[0, "noPeito"], [1, "maos"]], cara: "feliz", olhar: S(t * 1.7) * 0.6 }], ["capadocio", -210, 1280, 2.2], ["romano", 1270, 1280, 2.2]]));
  }, { tr: "luz", musica: "caminho", som: [[0.3, "passos"]] }),
  A2("29a", "a respeito do patriarca Davi:", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 780);
    return tronoReal2(c, t) + cam(c, clarao(540, 780, 560, 0.7) + g(540, 1180, 1.55, trono) + autor("davi", 540, 1200, 2.3, t, { cara: "feliz", pose: "abraca", olhar: -0.3 }) + g(670, 960, 1.3, harpa(1)) + g(110, 1220, 2.1, vela15(t)) + g(970, 1220, 2.1, vela15(t + 1)) + g(-140, 1240, 1.1, gatoA(t, 1)));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  A2("29a", "ele morreu e foi sepultado,", (t, d) => {
    const c = [lerp(440, 620, ease(t / d)), 790, 1.05];
    return patioDavi2(c, t, "tarde") + cam(c, g(860, 1130, 0.9, tumuloDavi2(t)) + turmaA(t, [["avoh", 40, 1250, 2, { pose: "ora" }], ["moca1", 250, 1260, 2, { pose: "noPeito" }], ["homemA", 460, 1250, 2, { pose: "lampada", mao: lamparina(t) }], ["menino", -150, 1255, 2, { pose: "ora" }]], { dir: 1, cara: "reza", cima: -0.3 }) + g(620, 1240, 1.3, flor(t, 0, "#fff")));
  }, { tr: "funde", musica: "noite", som: [[0.3, "vento"]] }),
  A2("29a", "e o seu sepulcro está entre nós até o dia de hoje.", (t, d) => {
    const c = [540, 790, lerp(1.1, 1, ease(t / d))];
    return patioDavi2(c, t, "dia") + cam(c, g(540, 1130, 1.05, tumuloDavi2(t)) + turmaA(t, [["pedro", 80, 1270, 2, { dir: 1, pose: "contaA", dir: -1, fala: 1 }], ["menina2", 300, 1280, 1.9, { cara: "surpresa", olhar: 0.7, dir: 1 }], ["arabe", 960, 1270, 2, { cara: "surpresa", pose: "peito", dir: -1 }], ["meda", -170, 1260, 1.95, { dir: 1 }], ["cretense", 1210, 1260, 1.95, { dir: -1, pose: "queixo" }]]) + g(800, 1290, 1, pomba15(t)) + g(700, 1300, 0.9, pomba15(t, 2)));
  }, { tr: "luz", som: [[0.3, "passaros"]] }),
  A2("30a", "Sendo, pois, profeta,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 740);
    return noiteAntiga(c, t, { estrela: [800, 400] }) + cam(c, pombaDeLuz(780, 480 + S(t * 2) * 8, 0.7, t) + clarao(540, 760, 560, 0.7) + autor("davi", 460, 1300, 2.7, t, { cima: 0.7, olhar: 0.6, pose: "noPeito", cara: "feliz" }) + g(1010, 1240, 1.3, ovelha(t)) + g(-150, 1240, 1.3, ovelha(t, 1)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  A2("30a", "e sabendo que Deus lhe tinha prometido com juramento", (t, d) => {
    const c = [540, lerp(840, 740, ease(t / d)), 1.05];
    return noiteAntiga(c, t, {}) + cam(c, doAlto(t, 540, 1) + raios(540, 260, 1100, t, 26, 0.35) + autor("davi", 540, 1310, 2.5, t, { ajoelha: 1, cima: 1, pose: "ora", cara: "feliz" }) + g(240, 1260, 1.2, `<path d="M0 0 Q-60 -40 -66 -96 M0 0 Q60 -40 66 -96" stroke="none"/>` + ovelha(t)) + g(840, 1260, 1.2, ovelha(t, 1)));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  A2("30a", "que um fruto do seu sangue", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800);
    return quartoA(2, { noite: 1, breu: 0.5, velas: [-330, 1400] })(c, t) + cam(c, clarao(540, 820, 620, 1) + raios(540, 800, 760, t, 24, 0.35) + P("jose", 860, 1280, 2.4, t, { dir: -1, cara: "feliz", pose: "ora", olhar: 0.7, cima: -0.3 }) + P("maria", 330, 1280, 2.4, t, { k: 2.3, dir: 1, cara: "feliz", pose: "ora", olhar: 0.7, cima: -0.4 }) + g(595, 1190, 1.35, `<path d="M-120 0 L-92 -76 H92 L120 0Z" fill="#8a5a34"/><path d="M-100 -60 Q0 -130 100 -60 L92 -40 H-92Z" fill="#e8c86a"/>` + `<ellipse cx="14" cy="-92" rx="72" ry="30" fill="#fffaf0"/><circle cx="-46" cy="-104" r="34" fill="#f3cba4"/><path d="M-60 -108 q7 6 14 0 M-40 -108 q7 6 14 0" stroke="${TINTA}" stroke-width="4" fill="none"/><path d="M-50 -92 q6 5 12 0" stroke="${TINTA}" stroke-width="3.5" fill="none"/><path d="M-78 -112 Q-70 -142 -42 -140 Q-18 -138 -14 -114 Q-40 -128 -78 -112Z" fill="#8a5a2b"/>` + `<circle cx="-46" cy="-106" r="48" fill="none" stroke="${OURO}" stroke-width="6"/>`));
  }, { tr: "luz", musica: "sereno", som: [[0.3, "coro"]] }),
  A2("30a", "se sentaria sobre o seu trono,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 780);
    return ceuA("ouro", 540, 700, 1200)(c, t) + cam(c, nuvem(-60, 1190, 2.2, 1, "#fff8e6") + nuvem(1120, 1190, 2.2, 1, "#fff8e6") + nuvem(540, 1240, 2.6, 1, "#fff8e6") + [[90, 0], [990, 1]].map(([x, i]) => P("anjo", x, 1180 + S(t * 2 + i) * 10, 1.7, t, { voa: 1, dir: i ? -1 : 1, pose: "ora", cara: "reza", k: i })).join("") + g(540, 1200, 1.75, tronoLiso2) + turmaA(t, [["jesus", 540, 1210, 2.4, { pose: "bencao", cara: "feliz" }]]));
  }, { tr: "luz", musica: "gloria", som: [[0.2, "coro"]] }),
  A2("31a", "ele previu isto e falou da Ressurreição de Cristo,", (t, d) => {
    const c = [540, lerp(820, 770, ease(t / d)), 1.05];
    return noiteAntiga(c, t, {}) + cam(c, op(ease(t / 0.9), clarao(830, 700, 560, 1) + g(830, 900, 0.6, `<path d="M-440 20 Q-430 -330 -140 -410 Q170 -450 350 -270 Q470 -120 460 20Z" fill="#a8949a"/><path d="M-160 10 V-150 Q-150 -270 -20 -270 Q110 -270 120 -150 V10Z" fill="#fff3c0"/>`) + g(1030, 860, 0.6, rochedo(1, t * 14)) + raios(818, 830, 520, t, 22, 0.5)) + autor("davi", 280, 1290, 2.5, t, { dir: 1, fala: 1, cima: 0.4, olhar: 0.8, pose: "pasmoA", cara: "riso" }) + g(720, 1260, 1.15, ovelha(t)) + g(-170, 1240, 1.2, ovelha(t, 1)));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  A2("31a", "que não foi deixado no inferno,", (t, d) => {
    const c = [lerp(480, 600, ease(t / d)), 780, 1.05];
    return caverna2(t, 0.9) + cam(c, portao2(t, 1) + turmaA(t, [["jesus", 620, 1230, 2.4, { voa: 1, dir: -1, pose: "leva", cara: "feliz", olhar: 0.7 }], ["avoh", 240, 1270, 2.1, { dir: 1, pose: "estende", cara: "riso", olhar: 0.8 }], ["avo1", -20, 1265, 2, { dir: 1, pose: "ora", cara: "riso", olhar: 0.8 }], ["abraao", 1000, 1270, 2.05, { dir: -1, pose: "ergue", cara: "riso" }], ["joel", 1240, 1265, 2, { dir: -1, pose: "maos", cara: "riso" }]]));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  A2("31a", "nem a sua carne viu a corrupção.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800);
    return horto(c, t, "ouro", { tumulo: [330, 1130, 1.15, 1, 1], flor: 1 }) + cam(c, turmaA(t, [["jesus", 650, 1280, 2.6, { pose: "abre", cara: "feliz" }]]) + vezes(5, (i) => g(330 + i * 160, 1310 - (i % 2) * 20, 1.3, flor(t, i, ["#fff", "#fff1a0", "#ff8fa6"][i % 3]))) + borboletas(t, 3, 860, 640));
  }, { tr: "luz", som: [[0.3, "passaros"]] }),
  A2("32a", "A este Jesus Deus ressuscitou,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 760);
    return sobradoA("ouro", { luz: 1 })(c, t) + cam(c, turmaA(t, [["joao", 60, 1300, 2.3, { cara: "riso", pose: "ergue" }], ["andre", 1020, 1300, 2.3, { cara: "riso", pose: "maos" }]]) + at("pedro", 540, 1400, 3.1, t, { fala: 1, cara: "riso", pose: [[0, "maos"], [0.5, "suspende"]], cima: 0.3 }));
  }, { tr: "luz", musica: "gloria", som: [[0.4, "coro"]] }),
  A2("32a", "e disso todos nós somos testemunhas.", (t, d) => {
    const c = [540, 780, lerp(1.12, 1, ease(t / d))];
    return sobradoA("ouro", { luz: 1 })(c, t) + cam(c, turmaA(t, ["tome", "bartolomeu", "mateus", "tiagoAlfeu", "simaoZelote", "judasTadeu"].map((n, i) => [n, -60 + i * 240, 1035, 1.7]), (i) => ({ cara: "riso", pose: varia(i, ["peito", "maos"]) })) + turmaA(t, ["andre", "tiago", "pedro", "joao", "filipeApostolo", "matias"].map((n, i) => [n, 40 + i * 200 - 0, 1290, 2]), (i) => ({ cara: "riso", pose: varia(i, ["peito", "noPeito", "maos"]) })));
  }, { tr: "funde", som: [[0.4, "risada"]] }),
  A2("33a", "Assim, exaltado pela direita de Deus", (t, d) => {
    const c = [540, lerp(900, 740, ease(t / d)), 1.05];
    return ceuA("ouro", 540, 340, 1300)(c, t) + cam(c, clarao(540, 330, 560, 1) + nuvem(-80, 1180, 2.2, 1, "#fff8e6") + nuvem(1140, 1180, 2.2, 1, "#fff8e6") + nuvem(540, 1230, 2.4, 1, "#fff8e6") + [[70, 900, 0], [1010, 900, 1], [-200, 1080, 2], [1280, 1080, 3]].map(([x, y, i]) => P("anjo", x, y + S(t * 2 + i) * 12, 1.5, t, { voa: 1, dir: x > 540 ? -1 : 1, pose: "ora", cara: "reza", k: i })).join("") + turmaA(t, [["jesus", 540, 1180, 2.5, { voa: 1, pose: "bencao", cara: "feliz", cima: 0.3 }]]));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  A2("33a", "e tendo recebido do Pai a promessa do Espírito Santo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 740);
    return ceuA("ouro", 540, 300, 1300)(c, t) + cam(c, clarao(540, 260, 620, 1) + turmaA(t, [["jesus", 540, 1300, 2.6, { voa: 1, pose: "maos", cara: "feliz", cima: 0.7 }]]) + pombaDeLuz(540, lerp(330, 420, ease(t / d)) + S(t * 2) * 8, 1.1, t) + nuvem(-60, 1290, 2.3, 1, "#fff8e6") + nuvem(1140, 1290, 2.3, 1, "#fff8e6"));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  A2("33a", "ele derramou sobre nós este que vós vedes e ouvis.", (t, d) => {
    const c = [540, 780, lerp(1.1, 1, ease(t / d))], l = [["joao", 60, 1280, 2.1], ["andre", 300, 1290, 2.1], ["pedro", 540, 1300, 2.2, { fala: 1 }], ["tiago", 780, 1290, 2.1], ["matias", 1020, 1280, 2.1], ["mateus", -190, 1275, 2], ["tome", 1270, 1275, 2]];
    return sobradoA("ouro", { luz: 1 })(c, t) + cam(c, doAlto(t, 540, 1, 1.6) + pombaDeLuz(540, 320, 0.8, t) + turmaA(t, l, (i) => ({ cara: "riso", pose: varia(i, ["maos", "peito", "ergue"]), cima: 0.4 })) + fogos2(l, t, (i) => ease((t - i * 0.08) / 0.8)));
  }, { tr: "luz", som: [[0.2, "vento"], [0.7, "coro"]] }),
  A2("34a", "Pois Davi não subiu ao céu,", (t, d) => {
    const c = [540, lerp(760, 820, ease(t / d)), 1.05];
    return patioDavi2(c, t, "noite") + cam(c, g(540, 1130, 1.05, tumuloDavi2(t)) + g(180, 1260, 1.1, gatoA(t, 1, { cor: "#6a6590" })) + g(900, 1250, 1.2, flor(t, 2, "#fff")) + g(980, 1265, 1, flor(t, 1, "#b9a2ff")));
  }, { tr: "funde", musica: "noite", som: [[0.3, "vento"]] }),
  A2("34a", "mas ele mesmo diz:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 780);
    return tronoReal2(c, t) + cam(c, clarao(540, 820, 480, 0.8) + autor("davi", 420, 1270, 2.6, t, { dir: 1, pose: "escreve", fala: 1, cara: "feliz", olhar: 0.4 }) + g(700, 1190, 1, mesa(220, "")) + g(680, 1080, 0.85, rolo(t, 1, 1, 6)) + g(600 + S(t * 9) * 16, 1050, 0.75, penaA) + g(850, 1140, 1.5, vela15(t)) + g(-120, 1240, 1.2, caoA(t, 0, { lingua: 1 })));
  }, { tr: "funde", som: [[0.3, "papel"]] }),
  A2("34a", "‘O Senhor disse ao meu Senhor:", (t, d) => {
    const c = [540, lerp(820, 740, ease(t / d)), 1.05];
    return ceuA("ouro", 640, 420, 1300)(c, t) + cam(c, clarao(800, 420, 620, 1) + turmaA(t, [["jesus", 380, 1260, 2.6, { voa: 1, dir: 1, pose: "peito", cara: "feliz", olhar: 0.7, cima: 0.7 }]]) + nuvem(-100, 1240, 2.4, 1, "#fff8e6") + nuvem(400, 1290, 2.6, 1, "#fff8e6") + nuvem(1160, 1240, 2.4, 1, "#fff8e6"));
  }, { tr: "luz", musica: "gloria", som: [[0.2, "coro"]] }),
  A2("34a", "Senta-te à minha direita,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 780);
    return ceuA("ouro", 700, 560, 1300)(c, t) + cam(c, clarao(860, 680, 560, 1) + raios(860, 680, 800, t, 26, 0.4) + g(360, 1200, 1.7, tronoLiso2) + turmaA(t, [["jesus", 360, 1210, 2.4, { dir: 1, pose: "maos", cara: "feliz", olhar: 0.6 }]]) + nuvem(-140, 1250, 2.2, 1, "#fff8e6") + nuvem(390, 1290, 2.6, 1, "#fff8e6") + nuvem(1080, 1250, 2.4, 1, "#fff8e6"));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  A2("35a", "até que eu ponha os teus inimigos", (t, d) => {
    const c = [540, 790, lerp(1.1, 1, ease(t / d))], u = ease(t / (d * 0.8));
    return cam(c, ceu("tempestade"), 0.08) + cam(c, nuvens15(t, "#4a5368", 0.9, 300), 0.2) + cam(c, clarao(540, 260, 700 * u, 0.9) + `<path d="M-1300 1090 Q540 1040 2400 1090 V2400 H-1300Z" fill="#4a4660"/>` + [[120, 0], [330, 1], [760, 2], [960, 3], [-110, 4], [1190, 5]].map(([x, i]) => vulto(P("soldado", x, 1230 + (i % 2) * 24, 1.8, t, { ajoelha: u, dir: x > 540 ? -1 : 1, pose: "parado", cima: -u, k: i }), "#26233c") + g(x + (x > 540 ? -110 : 110), lerp(1010, 1250, u), 1, `<path d="M0 0 V-190" stroke="#1d1a30" stroke-width="12"/><path d="M-16 -186 L0 -230 L16 -186Z" fill="#1d1a30"/>`, 84 * u)).join(""));
  }, { tr: "funde", musica: "tenso", som: [[0.3, "batida"], [0.8, "trovao"]] }),
  A2("35a", "por estrado dos teus pés.’", (t, d) => {
    const c = zum(t, d, 1.04, 1.1, 540, 880);
    return ceuA("ouro", 540, 700, 1300)(c, t) + cam(c, g(540, 1130, 1.75, tronoLiso2) + turmaA(t, [["jesus", 540, 1120, 2.4, { pose: "bencao", cara: "feliz" }]]) + `<path d="M330 1118 H750 L790 1190 H290Z" fill="#a8703f"/><path d="M330 1118 H750 L756 1132 H322Z" fill="#c98a52"/><path d="M340 1190 V1230 M740 1190 V1230" stroke="#6b4426" stroke-width="26" stroke-linecap="round"/><path d="M310 1160 H770" stroke="${OURO}" stroke-width="8"/>` + nuvem(540, 1330, 2.6, 1, "#fff8e6") + nuvem(-120, 1260, 2.2, 1, "#fff8e6") + nuvem(1180, 1260, 2.2, 1, "#fff8e6"));
  }, { tr: "luz", musica: "gloria", som: [[0.2, "coro"]] }),
  A2("36a", "Saiba, pois, com toda a certeza,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 760);
    return temploA("ouro", { x: 760 })(c, t) + cam(c, turmaA(t, [["joao", 1010, 1300, 2.35, { dir: -1, olhar: 0.5, pose: "peito" }], ["tiago", 60, 1300, 2.35, { dir: 1, olhar: 0.5, pose: "maos" }], ["andre", -230, 1285, 2.2, { dir: 1 }], ["matias", 1300, 1285, 2.2, { dir: -1 }]]) + at("pedro", 540, 1390, 3, t, { fala: 1, cara: "feliz", pose: [[0, "noPeito"], [0.7, "maos"]], olhar: S(t * 1.8) * 0.5 }));
  }, { tr: "funde" }),
  A2("36a", "toda a casa de Israel", (t, d) => {
    const c = [540, lerp(830, 770, ease(t / d)), lerp(1.13, 1, ease(t / d))];
    return temploA("ouro", { x: 540 })(c, t) + cam(c, turmaA(t, [["pedro", 540, 1070, 1.7, { fala: 1, pose: "abre", cara: "feliz" }], ["joao", 320, 1065, 1.55], ["tiago", 760, 1065, 1.55], ["andre", 130, 1060, 1.5], ["mateus", 950, 1060, 1.5]]) + povoA(t, 1200, 1.5, 18) + povoA(t, 1300, 1.85, 15));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  A2("36a", "que Deus fez a este Jesus, que vós crucificastes,", (t, d) => {
    const c = [540, lerp(790, 740, ease(t / d)), 1.05];
    return calvario(c, t, "ouro", { luz: [540, 560, 900] }) + cam(c, clarao(540, 700, 560, 0.9) + raios(540, 640, 900, t, 26, 0.4) + crucificado(540, 1010, 1, t, { vazia: 1, lencol: 1 }) + turmaA(t, [["homemB", 200, 1250, 1.95, { pose: "noPeito", cara: "triste", cima: 0.5 }], ["moca2", 880, 1250, 1.95, { pose: "ora", cara: "triste", cima: 0.5 }], ["avoh", -90, 1245, 1.9, { pose: "tapa", cara: "triste" }], ["arabe", 1170, 1245, 1.9, { pose: "noPeito", cara: "triste", cima: 0.4 }]], { olhar: 0.6 }));
  }, { tr: "funde", musica: "sereno", som: [[0.3, "vento"]] }),
  A2("36a", "não só Senhor, mas também Cristo.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 740);
    return ceuA("ouro", 540, 700, 1300)(c, t) + cam(c, nuvem(-140, 1290, 2.3, 1, "#fff8e6") + nuvem(1200, 1290, 2.3, 1, "#fff8e6") + [[60, 0], [1020, 1], [-260, 2], [1340, 3]].map(([x, i]) => P("anjo", x, 1120 + S(t * 2 + i) * 12, 1.6, t, { voa: 1, dir: x > 540 ? -1 : 1, pose: "ora", cara: "feliz", k: i })).join("") + turmaA(t, [["jesus", 540, 1390, 3.1, { pose: "bencao", cara: "feliz" }]]) + nuvem(540, 1400, 2.4, 1, "#fff8e6"));
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"]] }),
];
