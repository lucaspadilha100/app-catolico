// inclui: 5-pecas.js
const noBarco = (t, l) => l.map(([n, x, o = {}, y = -6, s = 1.1]) => quem(n, x, y, s, t, { cara: "feliz", ...o })).join("");
const planos = [
  L5("a", 1, "Certa vez, a multidão se apertava", (t, d) => {
    const c = vai(t, d, 480, 570, 1.04), e = (i) => S(t * 5 + i) * 7;
    return areia5(c, t, "dia", [[1330, 0.95, 1]]) + cam(c, alas(t, ["homem2", "rute", "dan", "mulher2"], 1215, 2, (i) => ({ pose: "maos", cara: "riso" })) + quem("mulher", 300 + e(1), 1215, 2.05, t, { pose: "peito", cara: "riso", olhar: 0.7 }) + J(590, 1235, 2.35, t, { pose: "maos", cara: "riso", olhar: S(t * 1.6) * 0.6 }) + quem("noe", 860 + e(2), 1210, 2, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + quem("menino2", 450 + e(3), 1262, 2.05, t, { pose: "alegria", cara: "riso", olhar: 0.6, cima: 0.5 }));
  }, { tr: "luz", musica: "caminho", som: [[0.1, "agua"], [0.5, "passos"]] }),
  L5("a", 1, "ao redor de Jesus para ouvir a palavra de Deus,", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return praia(c, t, "dia") + cam(c, clarao(540, 700, 760, 0.45) + quem("idosa", -230, 1240, 2.4, t, { pose: "ouvido", cara: "feliz", olhar: 0.6 }) + quem("eli", 235, 1250, 2.4, t, { pose: "ouvido", cara: "riso", olhar: 0.5 }) + quem("mara", 565, 1245, 2.35, t, { pose: "noPeito5", cara: "feliz", olhar: 0.4 }) + quem("rapaz", 870, 1275, 2.6, t, { pose: "queixo", cara: "surpresa", olhar: 0.4 }) + quem("dan", 1280, 1250, 2.4, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.4 }));
  }, { som: [[0.3, "coro"]] }),
  L5("a", 1, "e ele estava à beira do lago de Genesaré.", (t, d) => {
    const c = [lerp(600, 500, ease(t / d)), 760, lerp(1.02, 1.08, t / d)];
    return lago5(c, t, "dia", bote5(t, 900, 1075, 0.62, "", { semVela: 0 }) + g(200, 1040, 0.4, barco(t)), { vx: 160, frente: 1240, meio: `<path d="M-1200 1215 Q-300 1150 360 1180 Q520 1190 560 1262 Q300 1330 -1200 1330Z" fill="#efd6a0"/>` + J(300, 1210, 1.35, t, { pose: "abre", cara: "riso", olhar: 0.4 }) }) + nomeL("Lago de Genesaré", 540, 420, 96, t, 0.35) + bando(820 - 80 * t, 640, t, 3, "#fff");
  }, { tr: "desliza", som: [[0.2, "agua"], [0.9, "passaros"]] }),
  L5("a", 2, "Viu dois barcos parados à beira do lago.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return praia(c, t, "dia") + cam(c, bote5(t, 300, 1130, 1.15, "", { k: 1 }) + bote5(t, 840, 1165, 1.3, "", { k: 3 }) + `<path d="M660 1140 Q560 1210 470 1235" stroke="#e8d3a0" stroke-width="9" fill="none"/><path d="M470 1190 V1262" stroke="#6b4426" stroke-width="20" stroke-linecap="round"/>` + g(640, 1092 + S(t * 1.6 + 3) * 10, 1.05, gaivota5(t)) + g(60, 1255, 1.1, siri5(t)) + J(-160, 1235, 2.1, t, { pose: "queixo", cara: "feliz", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.2, "agua"], [0.8, "passaros"]] }),
  L5("b", 2, "Os pescadores tinham descido deles", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = cl(t / 0.75), pu = salto(t, 0.1, 150, 0.6);
    return areia5(c, t, "dia", [[830, 1.25, 1], [-190, 1.1, 2]]) + cam(c, quem("andre", 250, 1250, 2.35, t, { pose: "cobre5", cara: "dorme", olhar: 0.2 }) + quem("pedro", lerp(840, 610, ease(u)), lerp(1130, 1250, ease(u)) + pu, 2.35, t, { dir: -1, pose: u < 0.9 ? "ombros" : "ombrinhos", cara: "feliz", olhar: 0.4 }) + (t > 0.7 ? po11(610, 1250, t, 0.7, 9, 1.3) : ""));
  }, { tr: "desliza", som: [[0.15, "agua"], [0.7, "batida"]] }),
  L5("b", 2, "e lavavam as suas redes.", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return areia5(c, t, "dia", [[1360, 1, 1]]) + cam(c, `<path d="M-1200 1215 Q540 1170 2300 1215 V2600 H-1200Z" fill="#4aa9d8"/>` + quem("tiago", 240, 1220, 2.3, t, { pose: "lava5", cara: "feliz", olhar: 0.7, cima: -0.4 }) + quem("pedro", 835, 1220, 2.3, t, { dir: -1, pose: "lava5", cara: "feliz", olhar: 0.7, cima: -0.4 }) + malha5(11, 4, (u, v) => [lerp(400, 680, u), 930 + 210 * u * (1 - u) + v * 260 + S(t * 7 + u * 8) * 12 * v]) + g(560, 1130 + S(t * 7) * 10, 0.9, `<path d="M0 -40 q-24 30 -4 60 q20 30 -4 60 M0 -40 q30 26 14 56" stroke="#4f9a4a" stroke-width="12" fill="none" stroke-linecap="round"/>`) + onda5(t, 1222, "#3a97c8", 1, 8)) + vezes(9, (i) => { const u = (t * 1.3 + i / 9) % 1; return `<ellipse cx="${n1(430 + i * 28)}" cy="${n1(1080 + 170 * u)}" rx="7" ry="11" fill="#dff3ff" opacity="${(1 - u).toFixed(2)}"/>`; });
  }, { som: [[0.1, "agua"], [0.8, "agua"]] }),
  L5("a", 3, "Ele entrou num dos barcos, que era de Simão,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease((t - 0.1) / 0.8);
    return praia(c, t, "dia") + cam(c, bote5(t, 660, 1150, 1.65, noBarco(t, [["jesus", lerp(-215, 20, u), { anda: u < 0.98 ? "anda" : 0, pose: u < 0.98 ? undefined : "peito", olhar: -0.5, cara: "riso" }, -6 + salto(t, 0, 20, 0.5)]])) + quem("pedro", 225, 1252, 2.25, t, { pose: [[0, "maos"], [0.5, "ombrinhos"]], cara: [[0, "surpresa"], [1.2, "riso"]], olhar: 0.7, cima: 0.3 })) + nomeL("Simão", 540, 380, 130, t, 0.9);
  }, { tr: "funde", som: [[0.1, "agua"], [0.4, "batida"], [0.9, "estouro"]] }),
  L5("a", 3, "e lhe pediu que o afastasse um pouco da terra.", (t, d) => {
    const u = ease(t / d), c = vai(t, d, 470, 560, 1.03);
    return praia(c, t, "dia") + cam(c, `<path d="M330 1215 Q700 1150 2300 1180 V2600 H100Z" fill="#4aa9d8"/>` + bote5(t, lerp(560, 760, u), 1160, 1.6, noBarco(t, [["jesus", 40, { dir: -1, pose: "aponta7", cara: "riso", fala: 1, olhar: 0.5 }]])) + quem("pedro", lerp(90, 270, u), 1255, 2.3, t, { anda: "anda", pose: "iça5", cara: "riso", tomba: 13, olhar: 0.6 }) + onda5(t, 1235, "#3a97c8", 1, 9)) + salpico5(lerp(330, 420, u), 1230, t, 0.3, 12, 150);
  }, { som: [[0.2, "agua"], [1, "agua"]] }),
  L5("b", 3, "Depois, sentado,", (t, d) => {
    const c = zum(t, d, 1.05, 1.14);
    return lago5(c, t, "dia", bote5(t, 540, 1190, 1.95, `<rect x="-120" y="-70" width="240" height="40" rx="10" fill="#8a5a34"/>` + noBarco(t, [["jesus", 0, { ajoelha: [[0, 0], [0.6, 1]], pose: "maos", cara: "riso", olhar: 0.2 }, -34, 1.2]])), { frente: 1255 });
  }, { tr: "funde", som: [[0.4, "agua"]] }),
  L5("b", 3, "ensinava o povo do barco.", (t, d) => {
    const c = zum(t, d, 1.06, 1), v = (i) => (t * 0.5 + i / 4) % 1;
    return lago5(c, t, "dia", bote5(t, 540, 1080, 1.25, noBarco(t, [["jesus", 0, { ajoelha: 1, pose: "prega", fala: 1, cara: "riso", olhar: S(t * 2) * 0.6 }, -30, 1.25]])) + vezes(4, (i) => `<ellipse cx="540" cy="1105" rx="${n1(420 + 900 * v(i))}" ry="${n1(40 + 130 * v(i))}" fill="none" stroke="#fff3c0" stroke-width="${n1(11 * (1 - v(i)) + 1)}" opacity="${(0.8 * (1 - v(i))).toFixed(2)}"/>`), { frente: 1175, meio: `<path d="M-1200 1240 Q540 1180 2300 1240 V2600 H-1200Z" fill="#efd6a0"/>` + quem("menina", 190, 1300, 2.1, t, { pose: "maos", cara: "riso", olhar: 0.7, cima: 0.7 }) + quem("rapaz", 880, 1300, 2.1, t, { dir: -1, pose: "queixo", cara: "riso", olhar: 0.7, cima: 0.7 }) + quem("rute", -190, 1290, 1.9, t, { pose: "peito", cara: "riso", olhar: 0.7 }) + quem("eli", -400, 1290, 1.9, t, { pose: "ouvido", cara: "riso", olhar: 0.7 }) + quem("noe", 1270, 1290, 1.9, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + quem("idosa", 1470, 1290, 1.9, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7 }) });
  }, { som: [[0.3, "coro"], [0.9, "agua"]] }),
  L5("a", 4, "Quando acabou de falar, disse a Simão:", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return lago5(c, t, "dia", bote5(t, 540, 1190, 1.95, noBarco(t, [["pedro", -165, { pose: "maos", cara: "feliz", olhar: 0.7 }], ["jesus", 105, { dir: -1, pose: [[0, "maos"], [0.9, "fala7"]], fala: [[0, 0], [0.9, 1]], cara: "riso", olhar: [[0, -0.6], [0.8, 0.6]] }, -6, 1.16]])), { frente: 1255 });
  }, { tr: "desliza", som: [[0.4, "agua"]] }),
  L5("a", 4, "“Vai mais para o largo,", (t, d) => {
    const u = ease(t / d), c = [540, 780, 1];
    return lago5(c, t, "dia", bote5(t, lerp(250, 620, u), 1130, 1.1, noBarco(t, [["andre", -170, { pose: "rema", cara: "riso", olhar: 0.6 }], ["pedro", -70, { pose: "rema", cara: "feliz", olhar: 0.6 }], ["jesus", 130, { pose: "aponta", cara: "riso", fala: 1, olhar: 0.7 }, -6, 1.12]]), { semVela: 0, giro: -2 }), { vx: lerp(260, 40, u), frente: 1185 }) + bando(700 + 100 * t, 440, t, 4, "#fff");
  }, { tr: "funde", som: [[0.1, "vento"], [0.6, "agua"]] }),
  L5("a", 4, "e lançai as vossas redes para pescar.”", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return lago5(c, t, "dia", bote5(t, 540, 1190, 1.95, noBarco(t, [["jesus", -120, { pose: "mostraL", fala: 1, cara: "riso", olhar: 0.7 }, -6, 1.16]]) + g(40, -40, 0.85, tarrafa5(118, 0.4, 80)) + quem("andre", 170, -6, 1.06, t, { dir: -1, pose: "leva7", cara: "surpresa", olhar: 0.6 })), { frente: 1255 });
  }, { som: [[0.3, "agua"]] }),
  L5("a", 5, "Simão respondeu:", (t, d) => {
    const c = zum(t, d, 1.05, 1.13);
    return lago5([420, 760, 1.2], t, "dia") + cam(c, clarao(540, 700, 620, 0.4) + quem("pedro", 540, 1330, 3.1, t, { pose: "coca", cara: [[0, "surpresa"], [0.6, "feliz"]], fala: [[0, 0], [0.7, 1]], olhar: 0.5, cima: 0.2 }));
  }, { tr: "funde", som: [[0.3, "agua"]] }),
  L5("b", 5, "“Mestre, trabalhamos a noite inteira", (t, d) => {
    const u = t / d, c = vai(t, d, 480, 590, 1.02), a = PI * (0.95 - 0.8 * u);
    return lago5(c, t, "noite", `<circle cx="${n1(540 + C(a) * 560)}" cy="${n1(900 - S(a) * 520)}" r="66" fill="#fdf3cf"/>` + clarao(540 + C(a) * 560, 900 - S(a) * 520, 340, 0.5) + bote5(t, 1290, 1040, 0.72, noBarco(t, [["tiago", -90, { pose: "iça5", cara: "serio" }], ["joao", 90, { dir: -1, pose: "iça5", cara: "serio" }]])) + bote5(t, 500, 1150, 1.5, noBarco(t, [["pedro", -140, { pose: "iça5", cara: "serio", olhar: 0.6 }], ["andre", 60, { pose: "iça5", cara: "dorme", olhar: 0.6 }]]) + g(270, -150, 0.8, lanterna(t)))) + g(920 + 20 * S(t * 3), 1160, 0.8, tarrafa5(150, 0.35, 40));
  }, { tr: "funde", musica: "noite", som: [[0.2, "agua"], [1, "agua"]] }),
  L5("b", 5, "e não apanhamos nada.", (t, d) => {
    const c = zum(t, d, 1, 1.07), y = lerp(180, 60, ease(t / d));
    return fundo5(c, t, casco5(430, 215, 1.2) + `<path d="M560 230 L640 ${n1(y + 260)}" stroke="#d9c79a" stroke-width="8"/>` + g(640, y + 260, 1.2, bolsa5(t, 190, 380, 0, { vazia: 1, cor: "#d9c79a" })) + g(640, y + 610, 1, `<path d="M0 -40 q-24 30 -4 60 q20 30 -4 60" stroke="#5fae6a" stroke-width="13" fill="none" stroke-linecap="round"/>`) + g(lerp(560, 130, t / d), 1010 + S(t * 4) * 18, [-1.8, 1.8], peixe(1, "#f0b35a")) + g(lerp(760, 1280, t / d), 1120 + S(t * 4 + 1) * 14, 1.3, peixe(1, "#8fc6b0")), { noite: 1 });
  }, { tr: "funde", som: [[0.3, "agua"]] }),
  L5("c", 5, "Mas, pela tua palavra,", (t, d) => {
    const c = zum(t, d, 1.03, 1.12);
    return lago5([600, 760, 1.15], t, "dia") + clarao(800, 620, 760, 0.55 * ease(t / 0.8)) + cam(c, quem("pedro", 300, 1290, 2.5, t, { pose: [[0, "maos"], [0.4, "peito"]], fala: 1, cara: "feliz", olhar: 0.7, cima: 0.3 }) + J(770, 1290, 2.5, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  L5("c", 5, "lançarei a rede.”", (t, d) => {
    const c = zum(t, d, 1.04, 1), u = cl((t - 0.35) / 0.9);
    return lago5(c, t, "dia", bote5(t, 340, 1165, 1.45, noBarco(t, [["jesus", -120, { pose: "peito", cara: "riso", olhar: 0.7 }], ["pedro", 100, { pose: [[0, "carrega"], [0.25, "joga5"]], cara: "riso", olhar: 0.7, cima: 0.5, tomba: 10 * ease(t / 0.5) }]])) + g(lerp(700, 850, u), 720 - 330 * u + 660 * u * u, lerp(0.35, 1, sai(u)), tarrafa5(260, 0.42, 70), 14 * u), { frente: 1230 });
  }, { som: [[0.3, "vento"], [1.2, "agua"]] }),
  L5("a", 6, "Assim fizeram", (t, d) => {
    const c = zum(t, d, 1, 1.06), y = lerp(250, 560, ease(t / d));
    return fundo5(c, t, casco5(300, 210, 1.15) + g(620, y, lerp(0.8, 1.25, ease(t / d)), tarrafa5(330, 0.36, 250)) + clarao(620, y, 420, 0.35) + cardume5(t, 540, 1050, 9, 620, 90, 0.7)) + salpico5(620, 230, t, 0.02, 12, 180);
  }, { tr: "sobe", musica: "gloria", som: [[0, "agua"], [0.4, "coro"]] }),
  L5("a", 6, "e apanharam tanta quantidade de peixes", (t, d) => {
    const c = zum(t, d, 0.98, 1.05), u = ease(t / d);
    return fundo5(c, t, casco5(540, 205, 1.3) + clarao(540, 700, 700, 0.5) + g(540, 300, 1.35, bolsa5(t, lerp(200, 300, u), lerp(380, 500, u), Math.floor(lerp(14, 40, u)))) + cardume5(t, 540, 760, 34, lerp(1000, 560, u), lerp(480, 330, u), 1.5, 1.1));
  }, { som: [[0.1, "agua"], [0.6, "coro"]] }),
  L5("a", 6, "que a rede se rompia.", (t, d) => {
    const c = [...chaves(t, [[0, 540, 780, 1.03], [d, 540, 800, 1.1]])], q = Math.floor(t * 2.2) + 1;
    return lago5(c, t, "dia", bote5(t, 540, 1080, 1.55, noBarco(t, [["pedro", -110, { pose: "iça5", cara: "surpresa", cima: -0.3, olhar: 0.3 }], ["andre", 110, { dir: -1, pose: "iça5", cara: "surpresa", cima: -0.3, olhar: 0.3 }]]), { vel: 4 }) + g(540, 985, 1.15, bolsa5(t, 245, 300, 34, { rasga: Math.min(4, q) })) + vezes(3, (i) => salta5(540, 1050, (i - 1) * 420 + 80, 260, t, 0.3 + i * 0.45, 0.8, 1.2, PEIXES[i])), { frente: 1235 }) + salpico5(540, 1180, t, 0.4, 14, 260);
  }, { tr: "sobe", som: [[0.3, "estouro"], [0.8, "agua"], [1.2, "estouro"]] }),
  L5("a", 7, "Por isso fizeram sinal aos companheiros,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return lago5(c, t, "dia", bote5(t, 540, 1180, 1.9, noBarco(t, [["andre", 40, { pose: "pano5", fala: 2, cara: "riso", olhar: 0.7, mao: `<path d="M0 0 Q40 -50 96 ${n1(-40 + S(t * 9) * 18)} Q120 0 92 40 Q40 30 0 0Z" fill="#d9583c"/>` }, -6, 1.12]]) + g(-150, -34, 0.95, pilha5(t, 150, 70, 14))), { frente: 1250, meio: "" });
  }, { tr: "desliza", som: [[0.2, "agua"], [0.6, "passaros"]] }),
  L5("a", 7, "que estavam no outro barco,", (t, d) => {
    const c = zum(t, d, 1.1, 1.02);
    return lago5(c, t, "dia", bote5(t, 540, 1150, 1.7, noBarco(t, [["tiago", -110, { dir: -1, pose: "olhos5", cara: "surpresa", olhar: 0.6 }], ["joao", 110, { dir: -1, pose: [[0, "maos"], [0.7, "acena"]], cara: [[0, "surpresa"], [0.7, "riso"]], olhar: 0.7 }]])), { vx: 820, frente: 1215 });
  }, { tr: "desliza", som: [[0.3, "agua"]] }),
  L5("a", 7, "para que viessem ajudá-los.", (t, d) => {
    const u = ease(t / d), c = [540, 780, 1.02];
    return lago5(c, t, "dia", bote5(t, lerp(1180, 745, u), 1090, 1.15, noBarco(t, [["tiago", -130, { dir: -1, pose: "rema", cara: "riso", tomba: -4 }], ["joao", 20, { dir: -1, pose: "rema", cara: "riso" }], ["ze", 160, { dir: -1, pose: "rema", cara: "feliz" }]]), { vel: 4 }) + bote5(t, 150, 1175, 1.35, noBarco(t, [["pedro", 60, { pose: "acena", cara: "riso", fala: 2, olhar: 0.7 }]]) + g(-120, -34, 0.95, pilha5(t, 150, 60, 14))), { frente: 1240 }) + salpico5(lerp(1000, 620, u), 1170, t, 0.3, 10, 120);
  }, { som: [[0.1, "agua"], [0.7, "agua"]] }),
  L5("b", 7, "Eles vieram e encheram tanto os dois barcos", (t, d) => {
    const c = zum(t, d, 1, 1.06), u = ease(t / d);
    return lago5(c, t, "dia", bote5(t, 270, 1140, 1.05, noBarco(t, [["pedro", -110, { pose: "joga5", cara: "riso", olhar: 0.6 }], ["andre", 150, { dir: -1, pose: "alegria", cara: "riso" }]]) + g(10, -36, 1, pilha5(t, 200, lerp(50, 130, u), 28))) + bote5(t, 850, 1140, 1.05, noBarco(t, [["tiago", -150, { pose: "abre", cara: "riso", olhar: 0.6 }], ["joao", 120, { dir: -1, pose: "joga5", cara: "riso" }]], ) + g(10, -36, 1, pilha5(t, 200, lerp(40, 130, u), 28, 3)), { k: 2 }) + vezes(7, (i) => salta5(300 + i * 80, 1080, (i % 2 ? -1 : 1) * 330, 360, t, i * 0.33, 0.95, 1.1, PEIXES[i % 6])), { frente: 1200 });
  }, { tr: "funde", som: [[0.2, "agua"], [0.6, "risada"], [1.1, "agua"]] }),
  L5("b", 7, "que por pouco não afundavam.", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), a = lerp(1160, 1205, ease(t / d));
    return lago5(c, t, "dia", bote5(t, 540, a, 1.7, noBarco(t, [["joao", -160, { pose: "despeja7", cara: "surpresa", olhar: -0.4, mao: vaso(0.5) }], ["ze", 170, { dir: -1, pose: "cabeca5", cara: "surpresa", olhar: 0.5 }]]) + g(10, -36, 1.05, pilha5(t, 215, 150, 35)) + g(0, -210, 0.7, gaivota5(t)), { vel: 2.4 }), { frente: 1218 }) + salpico5(250, 1120, t % 0.9, 0.02, 9, 110);
  }, { som: [[0.1, "agua"], [0.7, "agua"], [1.1, "passaros"]] }),
  L5("a", 8, "Ao ver isso, Simão Pedro", (t, d) => {
    const c = zum(t, d, 1.04, 1.16);
    return lago5([500, 760, 1.15], t, "ouro") + clarao(860, 560, 820, 0.7 * ease(t / 1)) + cam(c, quem("pedro", 540, 1290, 2.95, t, { pose: [[0, "ombros"], [0.7, "maos"]], cara: "surpresa", olhar: [[0, -0.5], [0.8, 0.7]], cima: [[0, -0.8], [0.9, 0.2]] }) + g(540, 1240, 1.8, pilha5(t, 330, 60, 21)));
  }, { tr: "luz", musica: "sereno", som: [[0.4, "coro"]] }),
  L5("a", 8, "lançou-se aos pés de Jesus, dizendo:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease((t - 0.1) / 0.6);
    return lago5(c, t, "ouro", bote5(t, 540, 1180, 1.9, clarao(110, -200, 330, 0.8) + noBarco(t, [["jesus", 120, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.6, cima: -0.6 }, -14, 1.16], ["pedro", lerp(-215, -110, u), { ajoelha: [[0, 0], [0.4, 1]], pose: [[0, "abre"], [0.5, "ora"]], cara: "triste", tomba: 14 * u, olhar: 0.5, cima: [[0, 0.2], [0.8, -0.5]] }, -10]]) + g(-10, -30, 0.8, pilha5(t, 300, 20, 14)), { vel: 1.2 }), { frente: 1245 });
  }, { som: [[0.4, "batida"], [0.7, "agua"]] }),
  L5("b", 8, "“Afasta-te de mim, Senhor,", (t, d) => {
    const c = zum(t, d, 1.05, 1.13);
    return lago5([420, 760, 1.25], t, "ouro") + clarao(900, 520, 760, 0.7) + cam(c, quem("pedro", 500, 1300, 3, t, { pose: "para5", fala: 1, cara: "triste", olhar: -0.3, cima: -0.6, inclina: -8 }));
  }, { tr: "funde", som: [[0.3, "agua"]] }),
  L5("b", 8, "porque sou um homem pecador.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), o = 0.8;
    return ret("#c98f5c") + cam(c, clarao(860, 420, 760, 0.8) + quem("pedro", 540, 1000, 2.5, t, { ajoelha: 1, pose: "ora", fala: 1, cara: "triste", lagrima: 1, olhar: 0.1, cima: -0.7 }) + `<path d="M-1200 1000 H2300 V2600 H-1200Z" fill="#b57f58"/>` + op(0.3, `<clipPath id="agua5"><rect x="-1500" y="1002" width="4000" height="1500"/></clipPath><g clip-path="url(#agua5)"><g transform="translate(${n1(S(t * 2) * 6)} 2004) scale(1 -1)">${quem("pedro", 540, 1000, 2.5, t, { ajoelha: 1, pose: "ora", cara: "triste", olhar: 0.1, cima: -0.7 })}</g></g>`) + vezes(9, (i) => `<path d="M${n1(-300 + i * 190 + S(t * 1.6 + i) * 24)} ${1040 + (i % 4) * 46} q50 -12 100 0" stroke="#ffe2b0" stroke-width="7" fill="none" stroke-linecap="round" opacity="${o}"/>`) + g(990, 1100 + S(t * 3) * 6, [-1.2, 1.2], peixe(1, "#c3d3de")) + g(150, 1130 + S(t * 3 + 2) * 6, 1, peixe(1, "#e0938c")));
  }, { som: [[0.4, "sombra"]] }),
  L5("a", 9, "É que o espanto tinha tomado conta dele", (t, d) => {
    const c = zum(t, d, 1.08, 1.2);
    return lago5([540, 760, 1.2], t, "ouro") + cam(c, clarao(540, 700, 640, 0.5) + vezes(5, (i) => salta5(-60 + i * 260, 1180, (i % 2 ? -1 : 1) * 260, 420, t, i * 0.3, 1, 1.5, PEIXES[i])) + quem("pedro", 540, 1330, 3.2, t, { pose: "cabeca5", cara: "surpresa", olhar: S(t * 3) * 0.6, cima: -0.3 }));
  }, { tr: "funde", som: [[0.2, "agua"], [0.8, "agua"]] }),
  L5("a", 9, "e de todos os que estavam com ele,", (t, d) => {
    const c = vai(t, d, 500, 580, 1.05);
    return lago5(c, t, "ouro", bote5(t, 540, 1190, 1.95, noBarco(t, [["jo", -158, { pose: "ombros", cara: "surpresa", olhar: 0.4, cima: -0.5 }, -6, 1.06], ["andre", 0, { pose: "maos", cara: "surpresa", olhar: 0.2, cima: -0.5 }, -6, 1.1], ["ze", 158, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.5, cima: -0.5 }, -6, 1.06]]) + g(0, -24, 1, pilha5(t, 270, 50, 21))), { frente: 1255 });
  }, { som: [[0.3, "agua"]] }),
  L5("a", 9, "ao verem a pesca que tinham feito,", (t, d) => {
    const c = zum(t, d, 1.12, 1);
    return lago5(c, t, "ouro", clarao(540, 700, 900, 0.6) + `<path d="M-440 1190 Q-300 960 -40 1000 Q160 560 540 520 Q920 560 1120 980 Q1380 940 1540 1190Z" fill="#8fb0c4"/>` + g(540, 1150, 1.6, pilha5(t, 420, 420, 63)) + g(-60, 1150, 1.5, pilha5(t, 260, 200, 28, 2)) + g(1150, 1150, 1.5, pilha5(t, 260, 220, 28, 4)), { frente: 1190 }) + vezes(9, (i) => estrelinha(200 + sem(i) * 700, 560 + sem(i + 4) * 480, 1.3 * Math.max(0, S(t * 4 + i * 2)), 0)) + g(560, lerp(520, 540, ease(t / d)), 1.1, gaivota5(t));
  }, { tr: "sobe", som: [[0.2, "coro"], [0.8, "passaros"]] }),
  L5("a", 10, "e assim também de Tiago e João, filhos de Zebedeu,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return lago5(c, t, "ouro", bote5(t, 540, 1190, 1.95, noBarco(t, [["tiago", -135, { pose: "ombros", cara: "surpresa", olhar: 0.6 }, -6, 1.12], ["joao", 135, { dir: -1, pose: "cabeca5", cara: "surpresa", olhar: 0.6 }, -6, 1.12]]) + g(0, -24, 1, pilha5(t, 270, 40, 21))), { frente: 1255 }) + nomeL("Tiago", 285, 400, 108, t, 0.3) + nomeL("João", 800, 400, 108, t, 0.7);
  }, { tr: "desliza", som: [[0.3, "estouro"], [0.7, "estouro"]] }),
  L5("a", 10, "que eram companheiros de Simão.", (t, d) => {
    const c = zum(t, d, 1.05, 1);
    return lago5(c, t, "ouro", bote5(t, 230, 1150, 1.25, noBarco(t, [["andre", -55, { pose: "maos", cara: "riso", olhar: 0.6 }], ["pedro", 140, { pose: "oferece", cara: "feliz", olhar: 0.7 }]]), { k: 1 }) + bote5(t, 890, 1150, 1.25, noBarco(t, [["joao", -130, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7 }], ["tiago", 62, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6 }]]), { k: 2.4 }) + corda(420, 1090, 700, 1090, 40), { frente: 1220 });
  }, { som: [[0.4, "agua"]] }),
  L5("b", 10, "Mas Jesus disse a Simão:", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return lago5([600, 760, 1.15], t, "ouro") + clarao(480, 640, 760, 0.6) + cam(c, quem("pedro", 800, 1330, 2.7, t, { dir: -1, ajoelha: 1, pose: "ora", cara: [[0, "triste"], [0.9, "surpresa"]], olhar: 0.6, cima: 0.6 }) + J(360, 1290, 2.85, t, { pose: [[0, "maos"], [0.4, "ombro5"]], cara: "riso", olhar: 0.7, cima: -0.3 }));
  }, { tr: "funde", som: [[0.5, "coro"]] }),
  L5("b", 10, "“Não tenhas medo.", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return lago5([560, 760, 1.25], t, "ouro") + cam(c, clarao(540, 700, 780, 0.8) + raios(540, 700, 900, t, 24, 0.3) + J(540, 1400, 3.35, t, { pose: "acolhe", fala: 1, cara: "riso", olhar: 0.2, cima: -0.2 }));
  }, { som: [[0.2, "coro"]] }),
  L5("c", 10, "De agora em diante serás pescador de homens.”", (t, d) => {
    const c = zum(t, d, 1.1, 1), u = sai(t / 0.8), l = [["menina2", -205], ["idosa", -120], ["noe", 130], ["mulher2", 215]];
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 460, 1100, 0.9) + raios(540, 460, 1300, t, 28, 0.35) + cam(c, onda5(t, 1000, "#f3c26a", 0, 10) + g(540, 1130 + S(t * 1.5) * 10, 1.6, `<path d="M0 -30 V-560" stroke="#6b4426" stroke-width="20"/><path d="M-190 -520 H190 Q${n1(214 + S(t * 2) * 10)} -400 176 -280 H-176 Q${n1(-214 + S(t * 2) * 8)} -400 -190 -520Z" fill="#fffaf0"/><path d="M0 -490 V-310 M-54 -430 H54" stroke="#b5332f" stroke-width="22" stroke-linecap="round"/>` + l.map(([n, x], i) => op(cl(t * 3 - i * 0.5), quem(n, x, -8, TIPOS[n]?.crianca ? 1.2 : 0.98, t, { dir: x < 0 ? 1 : -1, pose: ["alegria", "ora", "peito", "maos"][i], cara: "riso", olhar: 0.4 }))).join("") + quem("pedro", 0, -8, 1.12, t, { pose: "maos", cara: "riso", olhar: S(t * 2) * 0.4 }) + `<path d="M-310 -70 Q-270 60 -190 70 H190 Q270 60 320 -84 Q240 -34 0 -30 Q-240 -34 -310 -70Z" fill="#9a6538"/><path d="M-310 -70 Q-240 -34 0 -30 Q240 -34 320 -84 L316 -58 Q240 -8 0 -4 Q-240 -8 -302 -46Z" fill="#7d4f2a"/>`, S(t * 1.5) * 1.6) + onda5(t, 1190, "#e0a552", 2, 12) + quem("homem2", -260, 1290, 1.9, t, { pose: "alegria", cara: "riso", olhar: 0.6, cima: 0.5 }) + quem("menino", 1330, 1290, 2.2, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6, cima: 0.5 }) + onda5(t, 1255, "#cf9248", 4, 12)) + op(u, "");
  }, { tr: "luz", musica: "gloria", som: [[0.2, "coro"], [1, "agua"]] }),
  L5("a", 11, "Quando levaram os barcos para a terra,", (t, d) => {
    const u = ease(t / d), c = [540, 780, 1.03];
    return praia(c, t, "ouro") + cam(c, g(lerp(1130, 990, u), 1165, 1.45, barco(t, g(0, -34, 0.95, pilha5(t, 220, 80, 21)), { semVela: 1 }), -4) + `<path d="M${n1(lerp(770, 630, u))} 1100 L${n1(lerp(550, 430, u))} 1010" stroke="#e8d3a0" stroke-width="13" stroke-linecap="round"/>` + quem("andre", lerp(690, 570, u), 1240, 2.15, t, { dir: -1, anda: "anda", pose: "puxa", cara: "riso", tomba: 10, olhar: 0.4 }) + quem("pedro", lerp(385, 275, u), 1250, 2.3, t, { dir: -1, anda: "anda", pose: "puxa", cara: "riso", tomba: 10, olhar: 0.4 }) + quem("joao", lerp(-60, -170, u), 1240, 2.15, t, { dir: -1, anda: "anda", pose: "puxa", cara: "riso", tomba: 10, olhar: 0.4 }));
  }, { tr: "funde", som: [[0.1, "agua"], [0.6, "passos"]] }),
  L5("a", 11, "deixaram tudo", (t, d) => {
    const c = vai(t, d, 480, 610, 1.05);
    return praia(c, t, "ouro") + cam(c, g(330, 1150, 1.35, barco(t, g(0, -34, 0.95, pilha5(t, 220, 90, 21)), { semVela: 1 }), -5) + pegadas5(620, 1700, 1232) + g(700, 1215, 0.9, tarrafa5(170, 0.3, 70)) + g(700, 1150, 1.15, siri5(t)) + g(160, 1062, 0.85, gaivota5(t, 2)) + g(-330, 1180, 1.2, barco(t, "", { semVela: 1 }), 4));
  }, { som: [[0.3, "passaros"], [0.7, "agua"]] }),
  L5("a", 11, "e o seguiram.", (t, d) => {
    const u = 150 * t / d, c = [540 + u * 0.6, 780, lerp(1.06, 1, ease(t / d))];
    return praia(c, t, "ouro") + clarao(900, 520, 900, 0.7) + cam(c, pegadas5(-900, 700 + u, 1236) + J(790 + u, 1235, 2.25, t, { anda: "anda", cara: "riso", olhar: -0.4 }) + [["pedro", 500, 2.15], ["andre", 215, 2.1], ["joao", -140, 2.1], ["tiago", -390, 2.1]].map(([n, x, s], i) => quem(n, x + u, 1240 - (i % 2) * 12, s, t, { anda: "anda", cara: "riso", olhar: 0.5 })).join(""));
  }, { som: [[0.1, "passos"], [0.6, "coro"]] }),
];
