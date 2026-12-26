// inclui: 14-pecas.js
const mesaDoLar = (y, c = "") => `<path d="M170 ${y + 40} V${y + 190} M910 ${y + 40} V${y + 190}" stroke="#6b4426" stroke-width="30"/><rect x="110" y="${y}" width="860" height="46" rx="12" fill="#a86f42"/><rect x="110" y="${y + 34}" width="860" height="14" fill="#7d4f2a"/>${c}`;
const planos = [
  Q14(1, 21, "Quem tem os meus mandamentos e os guarda,", (t, d) => {
    const c = zum(t, d, 1.03, 1.14, 540, LARGO ? 850 : 830);
    return casaDentro(c, t) + cam(c, clarao(540, 880, 640, 0.7) + G14(t, [["avo", 320, 1235, 2.15, { pose: "maos", fala: 1, cima: -0.4, olhar: 0.7 }], ["menino", 660, 1250, 2.1, { dir: -1, pose: "peito", cara: "riso", cima: 0.3 }], ["menina", 880, 1250, 2.05, { dir: -1, pose: "maos", cara: "riso", cima: 0.3 }]]) + g(440, 1105, 0.66, rolo(t, 1, 1, 5), -8 + S(t * 2) * 2));
  }, { tr: "funde", musica: "caminho" }),
  Q14(1, 21, "esse é o que me ama.", (t, d) => {
    const c = zum(t, d, 1.03, 1.1, LARGO ? 600 : 670, LARGO ? 850 : 830);
    return casaDentro(c, t) + cam(c, clarao(620, 940, 560, 0.8) + g(790, 1225, 1.35, `<rect x="-190" y="-96" width="400" height="104" rx="16" fill="#7d4f2a"/><rect x="176" y="-190" width="34" height="198" rx="10" fill="#6b4426"/><rect x="-186" y="-134" width="380" height="58" rx="24" fill="#f4ead2"/>`) + g(1000, 1085, 1.75, `<g transform="rotate(90) scale(-1 1)">${P("idoso", 0, 210, 1, t, { cara: "riso" })}</g>`) + `<path d="M560 1084 Q720 1030 880 1088 L890 1186 H556Z" fill="#c98f9f"/>` + quem("medico", 390, 1240, 2.2, t, { pose: "leva", cara: "feliz", olhar: 0.7, cima: -0.5, mao: g(4, 0, 0.8, copo()) }) + quem("moca", 150, 1235, 2, t, { pose: "ora", cara: "feliz", olhar: 0.7 }));
  }),
  Q14(1, 21, "E quem me ama será amado por meu Pai,", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1, 1.12, 540, LARGO ? 850 : 810);
    return campo(c, t, "ouro") + feixe(540, -200, 540, 1300, 140, 520, 0.9 * u) + clarao(540, 40, 1100, 1) + raios(540, 40, 1600, t, 34, 0.5 * u) + cam(c, clarao(540, 900, 520, 0.9) + quem("moca", 540, 1240, 2.35, t, { pose: [[0, "ora"], [0.7, "ceu14"]], cara: "riso", olhar: 0, cima: 1 })) + petalas(t, 16, "#fff3c8");
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  Q14(1, 21, "e eu também o amarei", (t, d) => {
    const c = zum(t, d, 1.04, 1.18, 540, LARGO ? 850 : 820);
    return campo(c, t, "dia") + cam(c, clarao(540, 880, 680, 0.8) + J(370, 1235, 2.35, t, { pose: "sobre14", cara: "riso", olhar: 0.7 }) + quem("moca", 700, 1245, 2.15, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7, cima: 0.3 })) + petalas(t, 12, "#fff");
  }, { tr: "luz", som: [[0, "passaros"]] }),
  Q14(1, 21, "e me manifestarei a ele.”", (t, d) => {
    const c = zum(t, d, 1.03, 1.14, 540, LARGO ? 850 : 820), u = ease((t - 0.3) / 0.9);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(740, 860, 800 * u + 1, 1) + raios(740, 860, 900 * u + 1, t, 28, 0.45) + op(u, J(740, 1225, 2.35, t, { dir: -1, pose: "acolhe", cara: "feliz", olhar: 0.7, cima: -0.2, roupa: VESTE })) + quem("jovem", 280, 1245, 2.1, t, { pose: "ora", cara: [[0, "reza"], [0.9, "riso"]], olhar: 0.7, cima: [[0, -0.2], [0.9, 0.3]] }) + g(80, 1245, 1.2, vela(t)));
  }, { tr: "funde" }),
  Q14(2, 22, "Judas, não o Iscariotes, lhe disse:", (t, d) => {
    const c = zum(t, d, 1.05, 1.2, 560, LARGO ? 850 : 810);
    return cenaculo(c, t) + cam(c, clarao(560, 860, 600, 0.75) + G14(t, [["menor", 60, 1195, 1.8], ["simao", 1080, 1195, 1.8], ["J", 290, 1230, 2.2, { olhar: 0.7 }], ["tadeu", 690, lerp(1290, 1240, ease(t / 0.5)), 2.25, { pose: [[0, "maos"], [0.7, "junto14"]], fala: [[0, 0], [1, 1]], olhar: 0.7 }]])) + nome("JUDAS TADEU", 540, LARGO ? 270 : 330, t, 0.3, 96);
  }, { tr: "funde", musica: "sereno" }),
  Q14(3, 22, "“Senhor, como é que te hás de manifestar", (t, d) => {
    const c = zum(t, d, 1, 1.12, 540, LARGO ? 850 : 820);
    return campo(c, t, "madrugada", { luz: 0.7 }) + cam(c, clarao(540, 860, 560, 0.6) + ap("tadeu", 540, 1240, 2.35, t, { pose: [[0, "queixo14"], [1.3, "abre14"]], cara: [[0, "surpresa"], [1.6, "feliz"]], fala: 1, olhar: S(t * 2) * 0.7, cima: 0.5 }));
  }, { tr: "luz" }),
  Q14(3, 22, "a nós e não ao mundo?”", (t, d) => {
    const c = chaves(t, [[0, LARGO ? 460 : 330, LARGO ? 850 : 830, 1.08], [d, LARGO ? 620 : 750, LARGO ? 850 : 830, 1.08]]);
    return jerusalem(c, t, "tarde", { semTrilha: 1 }) + cam(c, clarao(180, 980, 420, 0.9) + G14(t, [["joao", 20, 1220, 1.7], ["tadeu", 190, 1240, 1.8, { fala: 1 }], ["pedro", 350, 1220, 1.7]]) + G14(t, [["homem", 720, 1200, 1.5], ["mulher", 830, 1215, 1.5], ["idoso", 940, 1200, 1.5], ["menino", 1030, 1225, 1.55], ["mulher2", 1130, 1205, 1.5], ["homem2", 1240, 1200, 1.5]].map(([n, x, y, s], i) => [n, x, y, s, { dir: i % 2 ? 1 : -1, cara: i % 3 ? "feliz" : "surpresa", olhar: 0.6 }])));
  }, { tr: "luz" }),
  Q14(4, 23, "Jesus lhe respondeu:", (t, d) => salaPerto(t) + clarao(540, 800, 860, 0.8) + J(400, 1460, lerp(2.85, 3, ease(t / d)), t, { pose: [[0, "maos"], [0.4, "acolhe"]], fala: [[0, 0], [0.5, 1]], cara: "feliz", olhar: 0.6 }) + ap("tadeu", 880, 1490, 2.6, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7, cima: 0.2 }), { tr: "funde" }),
  Q14(5, 23, "“Se alguém me ama,", (t, d) => {
    const c = zum(t, d, 1, 1.12, 560, LARGO ? 850 : 830);
    return campo(c, t, "noite", { semFlor: 1 }) + cam(c, casinha(720, 1215, 1.25, 0.8, 0) + clarao(420, 900, 420, 0.8) + J(430, 1240, 2.2, t, { pose: "bate14", cara: "feliz", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.3, "batida"], [0.9, "batida"]] }),
  Q14(5, 23, "guardará a minha palavra;", (t, d) => {
    const u = ease(t / 0.9), c = zum(t, d, 1.03, 1.14, 540, LARGO ? 850 : 820);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 900, 640, 0.9) + quem("pai", 540, 1240, 2.35, t, { pose: "abraca", cara: "reza", olhar: 0 }) + g(540, lerp(960, 1050, u), lerp(0.85, 0.52, u), rolo(t + 2, 1, 1, 5), S(t * 2) * 3) + clarao(540, 1050, 220, 0.7 * u) + G14(t, [["menina2", 220, 1250, 2, { pose: "ora", cima: 0.4 }], ["mae", 880, 1235, 2.1, { pose: "ora", cima: 0.1 }]]) + g(80, 1245, 1.2, vela(t)));
  }, { tr: "funde", som: [[0, "porta"]] }),
  Q14(5, 23, "meu Pai o amará, e nós viremos a ele", (t, d) => {
    const c = chaves(t, [[0, 420, LARGO ? 850 : 830, 1], [d, 640, LARGO ? 850 : 830, 1.14]]), x = lerp(140, 470, ease(t / d));
    return campo(c, t, "madrugada", { semFlor: 1 }) + feixe(x, -200, x, 1300, 120, 460, 0.9) + clarao(x, 60, 1000, 1) + pombaDeLuz(t, x + 10, LARGO ? 310 : 400, 0.5) + cam(c, casinha(860, 1215, 1.2, 0.9, 0.5 + 0.5 * ease(t / d)) + clarao(x, 880, 640, 1) + raios(x, 880, 800, t, 28, 0.4) + J(x, 1240, 2.2, t, { anda: "anda", pose: "acolhe", cara: "feliz", olhar: 0.6 }));
  }, { tr: "luz", musica: "gloria", som: [[0.2, "coro"]] }),
  Q14(5, 23, "e faremos nele morada.", (t, d) => {
    const c = zum(t, d, 1.03, 1.14, 540, LARGO ? 850 : 820);
    return casaDentro(c, t) + `<rect x="-1500" y="-900" width="4000" height="3600" fill="#fff0c0" opacity=".28"/>` + cam(c, clarao(540, 820, 900, 1) + raios(540, 760, 1100, t, 30, 0.35) + G14(t, [["mae", 190, 1190, 2, { cara: "riso", cima: 0.2 }], ["pai", 890, 1190, 2, { cara: "riso", cima: 0.2, pose: "peito" }], ["J", 540, 1190, 2.3, { pose: "acolhe", olhar: [[0, -0.6], [0.9, 0.6]] }], ["avo", 1100, 1185, 1.85], ["menina2", 350, 1215, 1.85, { cara: "riso", cima: 0.4 }], ["menino", 730, 1215, 1.85, { cara: "riso", cima: 0.4 }]]) + mesaDoLar(1080, g(320, 1070, 0.8, cesto(vezes(3, (i) => g(-46 + i * 46, -44, 0.42, pao())))) + g(540, 1076, 0.9, lamparina(t)) + g(720, 1078, 0.9, copo()) + g(860, 1078, 0.9, prato(0.8))));
  }, { tr: "luz", pausa: 0.6 }),
  Q14(6, 24, "Quem não me ama", (t, d) => {
    const u = ease((t - 0.2) / 0.5), c = zum(t, d, 1.1, 1, 560, LARGO ? 850 : 830);
    return campo(c, t, "noite", { semFlor: 1 }) + cam(c, casinha(700, 1215, 1.25, 0.35, 1 - u) + clarao(230, 940, 460, 0.8) + J(230, 1245, 2.05, t, { pose: "peito", cara: "triste", olhar: 0.7 }));
  }, { tr: "funde", musica: "noite", som: [[0.4, "porta"]] }),
  Q14(6, 24, "não guarda as minhas palavras.", (t, d) => {
    const c = zum(t, d, 1, 1.08, 540, LARGO ? 850 : 830), x = lerp(620, 1000, t / d);
    return campo(c, t, "tempestade", { nuvem: "#8b95a3" }) + sopro(t, 0.6) + cam(c, vezes(5, (i) => { const u = cl(t / d * 1.1 - i * 0.08); return g(lerp(520, -100 + i * 40, u), lerp(1180, 520 + i * 90, u) + S(t * 4 + i) * 30, 0.36, rolo(9, 1, 1, 4), t * 80 + i * 40); }) + P("homem", x, 1240, 2.15, t, { anda: "anda", dir: 1, cara: "triste", cima: -0.6, olhar: 0.7, pose: "maos" }));
  }, { som: [[0, "vento"]] }),
  Q14(7, 24, "E a palavra que ouvistes não é minha,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 850 : 810);
    return praia(c, t, "ouro") + cam(c, g(1010, 1130, 0.9, barco(t)) + clarao(420, 860, 560, 0.9) + J(380, 1235, 2.3, t, { pose: "prega", fala: 1, cara: "feliz", olhar: 0.7 }) + G14(t, [["filipe", 700, 1245, 1.95, { cima: 0.3 }], ["tadeu", 880, 1230, 1.85, { cima: 0.3, pose: "ora" }], ["mateus", 1050, 1215, 1.8, { pose: "peito" }], ["tiago", 60, 1215, 1.8]]));
  }, { tr: "luz", musica: "caminho", som: [[0, "agua"]] }),
  Q14(7, 24, "mas do Pai que me enviou.", (t, d) => {
    const c = zum(t, d, 1, 1.14, 540, LARGO ? 860 : 860);
    return estabulo(c, t) + clarao(540, 140, 640, 0.9) + feixe(540, -200, 540, 1120, 40, 300, 0.7) + cam(c, clarao(540, 980, 420, 0.9) + P("maria", 320, 1205, 1.8, t, { pose: "ora", cara: "feliz", olhar: 0.6, cima: -0.5 }) + P("jose", 770, 1205, 1.85, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.6, cima: -0.5 }) + g(540, 1115, 1.2, cocho(t))) + poeira(t, 26, "#fff3c8");
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  Q14(8, 25, "Eu vos disse estas coisas", (t, d) => ceia11(t, chaves(t, [[0, 420, 830, 1.12], [d, 660, 830, 1.12]]), { pose: "acolhe", fala: 1, cara: "feliz", olhar: [[0, -0.6], [0.8, 0.6]] }, (n, i) => ({ cara: i % 3 ? "feliz" : "surpresa", pose: ["maos", "peito", "ora"][i % 3], olhar: 0.8, cima: 0.2 }), { luz: 0.7 }), { tr: "funde", musica: "sereno" }),
  Q14(8, 25, "enquanto permaneço convosco.", (t, d) => {
    const c = zum(t, d, 1.02, 1.16, 540, LARGO ? 880 : 900);
    return cenaculo(c, t, { semLampada: 1, luz: 0.35 }) + cam(c, clarao(540, 900, 520, 0.85) + J(540, 1215, 2.2, t, { pose: "peito", cara: "feliz", olhar: [[0, -0.5], [1, 0.5]] }) + G14(t, [["joao", 250, 1220, 1.95, { pose: "ora" }], ["pedro", 830, 1220, 1.95, { pose: "peito" }]]) + toalha(1070, servida(t, 1070)) + g(540, 1062, 1.2, `<rect x="-24" y="${n1(-46 + 14 * t / d)}" width="48" height="${n1(48 - 14 * t / d)}" rx="8" fill="#fbf3df"/>${g(0, -50 + 14 * t / d, 1.1, chama(t))}`));
  }),
  Q14(9, 26, "Mas o Consolador, que é o Espírito Santo,", (t, d) => {
    const u = ease(t / d), c = [540, LARGO ? 840 : 800, lerp(1, 1.08, u)];
    return campo(c, t, "madrugada", { luz: 1 }) + sopro(t, 0.5, "#fff3c8") + pombaDeLuz(t, 540 + S(t * 1.4) * 40, (LARGO ? 560 : 640) + S(t * 2.2) * 20, lerp(1.4, 1.75, u));
  }, { tr: "luz", musica: "gloria", som: [[0, "vento"], [0.3, "coro"]] }),
  Q14(9, 26, "a quem o Pai enviará em meu nome,", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1, 1.06, 540, LARGO ? 840 : 810), x = lerp(-60, 560, u), y = lerp(180, LARGO ? 480 : 560, u);
    return jerusalem(c, t, "tarde", { semTrilha: 1 }) + multiplica("#ffe9b0", 0.25) + clarao(-60, 120, 1100, 1) + raios(-60, 120, 1600, t, 34, 0.5) + vezes(7, (i) => { const q = cl(u - i * 0.06); return clarao(lerp(-60, 560, q), lerp(180, LARGO ? 480 : 560, q), 160 - i * 14, 0.5); }) + pombaDeLuz(t, x, y, 0.95, { r: 120 });
  }, { tr: "luz" }),
  Q14(9, 26, "ele vos ensinará todas as coisas", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 850 : 800), u = ease(t / 0.7), l = [["tome", 40, 1190, 1.75], ["andre", 1050, 1190, 1.75], ["tiago", -140, 1185, 1.7], ["mateus", 1220, 1185, 1.7], ["pedro", 230, 1230, 2], ["joao", 850, 1230, 2]];
    return cenaculo(c, t, { semLampada: 1, janela: "ouro", luz: 0.7 }) + sopro(t, 0.4, "#fff3c8") + cam(c, clarao(540, 440, 620, 1) + raios(540, 440, 900, t, 28, 0.45) + g(540, 450, 0.75, espirito(t, 1, 180)) + clarao(540, 900, 560, 0.7) + G14(t, l.map(([n, x, y, s], i) => [n, x, y, s, { pose: ["ora", "peito"][i % 2], cara: i % 3 ? "riso" : "feliz", cima: 0.7, olhar: 0.4 }])) + P("maria", 540, 1240, 2.15, t, { pose: "ora", cara: "feliz", olhar: 0, cima: 0.7 }) + [...l.map(([, x, y, s]) => [x, y - 306 * s, s * 0.5]), [540, 1240 - 306 * 2.15, 1]].map(([x, y, s], i) => op(u, lingua(t + i, x, y, 0.85))).join(""));
  }, { tr: "luz", som: [[0, "vento"]] }),
  Q14(10, 26, "e vos fará lembrar tudo", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 850 : 830);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(560, 900, 620, 0.8) + quem("evangelista", 430, 1225, 2.3, t, { pose: "queixo14", cara: "feliz", olhar: 0.5, cima: 0.8, roupa: { cabelo: "#d9d5cc", barba: 1 } }) + mesaDoLar(1090, g(700, 1056, 0.62, `<path d="M-190 -20 H190 L230 60 H-230Z" fill="#f8ecc9"/><path d="M-150 4 H60 M-160 24 H120 M-170 44 H-20" stroke="#7d5a38" stroke-width="8" stroke-linecap="round"/>`) + g(880, 1084, 0.95, lamparina(t)) + g(560, 1070, 0.9, `<path d="M0 0 L26 -96 Q56 -120 60 -90 Q52 -40 8 4Z" fill="#fff"/><path d="M0 0 L46 -92" stroke="#c9cfd8" stroke-width="5"/>`))) + pombaDeLuz(t, LARGO ? 900 : 800, LARGO ? 400 : 460, 0.5);
  }, { tr: "funde", musica: "sereno" }),
  Q14(10, 26, "o que eu vos tenho dito.", (t, d) => {
    const c = chaves(t, [[0, 460, LARGO ? 850 : 830, 1.04], [d, 620, LARGO ? 850 : 830, 1.1]]);
    return mar(c, t, { ceu: "dia", atras: g(620, 1130 + S(t * 1.6) * 10, 1.4, barco(t, J(-60, -20, 1.45, t, { pose: "prega", fala: 1, cara: "feliz", olhar: -0.6 }) + ap("pedro", 120, -20, 1.2, t, { dir: -1, cara: "feliz", olhar: 0.7 }), { semVela: 1 })) }) + cam(c, `<path d="M-900 1200 Q200 1150 640 1290 T2300 1330 V2400 H-900Z" fill="#e8cf9a"/>` + G14(t, [["mulher", 60, 1250, 1.75, { cima: 0.4 }], ["menino", 230, 1290, 1.8, { cima: 0.5, cara: "riso" }], ["idoso", -110, 1240, 1.7, { cima: 0.3 }]]));
  }, { tr: "luz", som: [[0, "agua"]], pausa: 0.6 }),
];
