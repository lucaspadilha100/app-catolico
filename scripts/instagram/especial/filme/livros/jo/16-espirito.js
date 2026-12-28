// inclui: 16-pecas.js
const planos = [
  Q16(1, 8, "E, quando ele vier,", (t, d) => {
    const c = Z(t, d, 1, 1.12), u = ease(t / 1.4);
    return jerusalem(c, t, "dia") + ret("#ffe2a0", 0.25) + pombaDeLuz(t, 540, lerp(60, 430, u), 1.15) + sopro(t, 0.6, "#fff") + cam(c, fileira(t, POVO16, LARGO ? [-330, -120, 90, 300, 520, 740, 950, 1160, 1380] : [90, 310, 540, 770, 990], 1240, 1.75, () => ({ cara: "surpresa", cima: 1, pose: "maos" })));
  }, { tr: "luz", som: [[0, "vento"]] }),
  Q16(1, 8, "convencerá o mundo a respeito do pecado,", (t, d) => {
    const c = Z(t, d, 1.02, 1.12, 500);
    return rua(c, t, "dia") + clarao(400, 760, 620, 0.8) + cam(c, fileira(t, ["homem", "mulher", "jovem", "idosa"], LARGO ? [-330, -130, 1010, 1220] : [70, 1000], 1190, 1.7, (i) => ({ cara: [[0, "surpresa"], [1.4 + i * 0.1, "triste"]], cima: 0.6 })) + g(430, 1200, 1, `<path d="M-190 40 V-60 H190 V40Z" fill="#d9b987"/><path d="M-210 -60 H210 V-34 H-210Z" fill="#efd6a8"/>`) + ap("pedro", 430, 1140, 2.1, t, { fala: 1, pose: [[0, "abre14"], [1.6, "umDedo"]], cara: "feliz", olhar: [[0, -0.6], [1.5, 0.7]] }) + g(430, 520, 0.9, chama(t)) + P("homem2", 790, 1260, 2.1, t, { dir: -1, pose: [[0, "maos"], [1.7, "peito"]], cara: [[0, "surpresa"], [1.7, "triste"]], cima: 0.7, olhar: 0.6 }));
  }, { tr: "funde", pausa: 0.6 }),
  Q16(1, 8, "da justiça e do juízo:", (t, d) => {
    const c = Z(t, d, 1.02, 1.16, 540);
    return rua(c, t, "dia") + clarao(540, 300, 900, 0.8) + pombaDeLuz(t, 540, LARGO ? 290 : 250, 0.55) + feixe(540, 260, 540, 1300, 60, 520, 0.4) + cam(c, ap("pedro", 540, 1220, 2.35, t, { fala: 1, pose: [[0, "umDedo"], [0.9, "acolhe"]], cara: "feliz", cima: [[0, 0.6], [0.9, 0]], olhar: [[0, 0], [1, 0.6]] }) + ap("joao", 190, 1240, 2.05, t, { dir: 1, pose: "ora", cara: "feliz", cima: 0.5 }) + ap("andre", 890, 1240, 2.05, t, { dir: -1, pose: "peito", cara: "feliz", cima: 0.5 }) + (LARGO ? ap("tiago", -110, 1215, 1.95, t, { cara: "feliz" }) + ap("tome", 1190, 1215, 1.95, t, { cara: "feliz" }) : ""));
  }, { pausa: 0.6 }),
  Q16(2, 9, "do pecado,", (t, d) => {
    const c = Z(t, d, 1.08, 1.2, 560);
    return campo(c, t, "tempestade", { semFlor: 1 }) + feixe(760, -200, 700, 1300, 80, 300, 0.7) + cam(c, clarao(720, 960, 420, 0.7) + P("homem2", 420, 1250, 2.4, t, { dir: 1, pose: "tapaOlhos", cara: "triste", balanca: 1, cima: -0.5 }) + J(760, 1235, 2.35, t, { dir: -1, pose: "leva", cara: "triste", olhar: 0.8 }));
  }, { tr: "funde", musica: "noite", som: [[0, "vento"]] }),
  Q16(2, 9, "porque não creram em mim;", (t, d) => {
    const c = Z(t, d, 1.03, 1.12), x = ease(t / d) * 170;
    return colinas(c, t, "tarde") + cam(c, clarao(540, 900, 520, 0.9) + J(540, 1180, 2.35, t, { pose: "acolhe", cara: "triste", olhar: [[0, -0.6], [1, 0.6]] }) + P("homem", 190 - x, 1250, 2.05, t, { dir: -1, anda: "anda", cara: "serio", olhar: 0.8 }) + P("fariseu", 900 + x, 1250, 2.05, t, { dir: 1, anda: "anda", cara: "serio", olhar: 0.8 }));
  }, { tr: "desliza", som: [[0, "passos"]] }),
  Q16(3, 10, "da justiça, porque eu vou para o Pai,", (t, d) => {
    const u = ease(t / d);
    return subida(t, Z(t, d, 1, 1.05), lerp(1130, 900, u), lerp(2.1, 1.9, u), "dia", G14(t, [["pedro", 130, 1330, 2.1, { cima: 1, cara: "surpresa", pose: "ora" }], ["joao", 950, 1330, 2.05, { cima: 1, cara: "feliz", pose: "peito" }], ["andre", -100, 1310, 1.95, { cima: 1, cara: "surpresa" }], ["tome", 1180, 1310, 1.95, { cima: 1, cara: "feliz" }]]));
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"]] }),
  Q16(3, 10, "e vós não me vereis mais;", (t, d) => {
    const c = Z(t, d, 1.08, 1);
    return campo(c, t, "dia", { semArvore: 1 }) + clarao(540, 260, 800, 0.95) + g(540, 330, lerp(1.1, 0.8, t / d), nuvem(-150, 10, 1.7, 1) + nuvem(20, 20, 1.9, 1) + nuvem(160, 4, 1.6, 1)) + cam(c, G14(t, [["pedro", 380, 1240, 2.2, { cima: 1, cara: "surpresa", pose: "testa", olhar: 0.3 }], ["joao", 700, 1240, 2.15, { cima: 1, cara: "triste", pose: "maos", olhar: 0.3 }], ["filipe", 90, 1215, 1.95, { cima: 1, cara: "surpresa" }], ["tiago", 1000, 1215, 1.95, { cima: 1, cara: "triste" }], ["mateus", -160, 1200, 1.85, { cima: 1, cara: "triste" }], ["simao", 1250, 1200, 1.85, { cima: 1, cara: "surpresa" }]]));
  }, { tr: "funde", som: [[0.1, "vento"]], pausa: 0.5 }),
  Q16(4, 11, "e do juízo, enfim,", (t, d) => {
    const c = Z(t, d, 1, 1.12), u = ease(t / d);
    return campo(c, t, "noite", { semFlor: 1, semArvore: 1, semNuvem: 1 }) + clarao(540, 700, 900 * u + 200, 0.95) + raios(540, 700, 1300 * u + 1, t, 30, 0.45) + cam(c, calvario(540, 1160, 1.15, "#2a2140") + TREVA(lerp(150, -60, u), 1180, 1.05, t, 0.85) + TREVA(lerp(930, 1140, u), 1180, 1.05, t + 1, 0.85));
  }, { tr: "funde", musica: "tenso", som: [[0.1, "sombra"], [0.7, "trovao"]] }),
  Q16(4, 11, "porque o príncipe deste mundo já está julgado.", (t, d) => {
    const c = Z(t, d, 1.04, 1.12), u = ease((t - 0.3) / 1.6);
    return deserto(c, t, "madrugada") + clarao(400, 700, 1000 * u + 200, 0.95) + raios(400, 760, 1500 * u + 1, t, 32, 0.45) + cam(c, TREVA(lerp(900, 1330, u), 1200, lerp(1.2, 0.5, u), t, 0.9 * (1 - 0.75 * u)) + J(380, 1235, 2.45, t, { dir: 1, pose: [[0, "maos"], [0.4, "aponta"]], cara: "serio", olhar: 0.8 }) + G14(t, [["mulher", 60, 1215, 1.85, { cara: [[0, "surpresa"], [1.6, "feliz"]] }], ["idosa", -160, 1205, 1.8, { cara: "feliz" }]]) + g(760, 1215, 0.9, corrente16(-90, 0, 2, -20) + corrente16(60, 6, 3, 14)));
  }, { tr: "luz", som: [[0.4, "vento"], [1.2, "coro"]], pausa: 0.9 }),
  Q16(5, 12, "Tenho ainda muitas coisas para vos dizer,", (t, d) => rosto(t, d, { pose: [[0, "maos"], [0.4, "abre14"]], cara: "feliz", olhar: [[0, 0.6], [1, -0.5]] }, { lados: ["simao", "bartolomeu"] }), { tr: "funde", musica: "sereno" }),
  Q16(5, 12, "mas vós não as podeis suportar agora.", (t, d) => {
    const c = Z(t, d, 1.02, 1.1), a = S(t * 4) * 2.5;
    return campo(c, t, "tarde", { estrada: 1 }) + cam(c, G14(t, [["tiago", -130, 1210, 1.9, { cara: "triste" }], ["andre", 1180, 1210, 1.9, { cara: "triste" }]]) + J(790, 1220, 2.3, t, { dir: -1, pose: [[0, "maos"], [0.9, "maoDir"]], cara: "feliz", olhar: 0.8 }) + g(390, 1255, 2.15, `<g transform="rotate(${n1(a - 5)})">${vezes(4, (i) => g(-104, -92 - i * 62, 0.62, `<rect x="-96" y="-56" width="192" height="100" rx="14" fill="${["#b98452", "#c99a64", "#a87444", "#d2a872"][i]}"/><path d="M-96 -6 H96" stroke="#7d4f2a" stroke-width="12"/>`, S(t * 4 + i) * 4))}</g>`) + ap("filipe", 390, 1255, 2.15, t, { pose: "bate14", cara: [[0, "surpresa"], [1.2, "triste"]], tomba: a + 5, olhar: 0.7, cima: 0.4 }));
  }, { som: [[0.2, "passos"]], pausa: 0.8 }),
  Q16(6, 13, "Quando vier, porém, aquele Espírito de verdade,", (t, d) => {
    const c = Z(t, d, 1, 1.12), u = ease(t / d);
    return ceuAberto(t, "madrugada", 380) + nuvens(t, 980, 10, "#e9b8d0") + cam(c, `<path d="M-900 1130 Q200 1040 1000 1120 T2100 1100 V2400 H-900Z" fill="#6b4f8a"/>` + vezes(9, (i) => g(-420 + i * 240, 1150 + (i % 2) * 20, 0.5, casa(220, 250 + (i % 3) * 60, "#8a6aa8", { luz: 1 })))) + pombaDeLuz(t, lerp(700, 540, u), lerp(180, 520, u), lerp(0.8, 1.7, u), { r: 200 - 20 * u });
  }, { tr: "luz", musica: "gloria", som: [[0, "vento"], [0.7, "coro"]] }),
  Q16(6, 13, "ele vos ensinará todas as verdades.", (t, d) => {
    const c = Z(t, d, 1.02, 1.12);
    return casaDentro(c, t) + pombaDeLuz(t, 540, 330, 0.6, { o: 0.8 }) + feixe(540, 330, 540, 1300, 60, 520, 0.45) + cam(c, (LARGO ? escreve16("simao", -220, 1240, 1.9, t, { cara: "feliz", cima: -0.4 }) + escreve16("tiago", 1300, 1240, 1.9, t, { dir: -1, cara: "feliz", cima: -0.4 }) : "") + escreve16("mateus", 270, 1250, 2.15, t, { cara: "feliz", olhar: 0.3, cima: [[0, 0.8], [0.9, -0.6]] }) + escreve16("joao", 810, 1250, 2.15, t + 1, { dir: -1, cara: "feliz", olhar: 0.3, cima: [[0, -0.6], [1.1, 0.8]] }));
  }, { tr: "funde" }),
  Q16(7, 13, "Porque ele não falará por si mesmo,", (t, d) => {
    const c = Z(t, d, 1.06, 1.18, 520);
    return naSala(t, c, [["tadeu", 1090, 1200, 1.85, {}], ["menor", 0, 1200, 1.85, {}], ["J", 360, 1235, 2.35, { dir: 1, pose: [[0, "maos"], [0.5, "umDedo"]], fala: 1, olhar: 0.7, cima: [[0, 0], [0.7, 0.6]] }], ["tome", 740, 1245, 2.15, { dir: -1, pose: "queixo14", cara: "surpresa", olhar: 0.7, cima: [[0, 0.2], [0.9, 0.7]] }]]);
  }, { tr: "funde", musica: "sereno" }),
  Q16(7, 13, "mas dirá tudo o que tiver ouvido,", (t, d) => {
    const c = Z(t, d, 1, 1.08);
    return cam(c, ceu("noite"), 0.1) + estrelas(t, 130, 1500) + clarao(540, -40, 1300, 1) + raios(540, -40, 1700, t, 36, 0.5) + vezes(5, (i) => { const u = (t * 0.45 + i / 5) % 1; return `<ellipse cx="540" cy="${n1(40 + u * 520)}" rx="${n1(90 + u * 330)}" ry="${n1(24 + u * 60)}" fill="none" stroke="#fff3c4" stroke-width="7" opacity="${(0.7 * (1 - u)).toFixed(2)}"/>`; }) + pombaDeLuz(t, 540, 700 + S(t * 1.5) * 14, 1.25) + chaoDeNuvem(t, 1130);
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  Q16(7, 13, "e vos anunciará as coisas que estão para vir.", (t, d) => {
    const c = Z(t, d, 1.02, 1.12, 520, 780), u = pop(t, 0.2, 0.6);
    return cam(c, ceu("madrugada"), 0.1) + estrelas(t, 60, 700) + clarao(690, 400, 700 * u, 0.95) + raios(690, 420, 900 * u + 1, t, 30, 0.45) + g(690, 520, 0.46 * u, `${[-300, 0, 300].map((x, i) => `<path d="M${x - 80} 20 V${i === 1 ? -330 : -250} H${x + 80} V20Z" fill="#fff3cf"/><path d="M${x - 92} ${i === 1 ? -330 : -250} Q${x} ${i === 1 ? -480 : -380} ${x + 92} ${i === 1 ? -330 : -250}Z" fill="#f6c95c"/>`).join("")}<path d="M-470 60 V-170 ${vezes(12, (i) => `H${-470 + i * 80 + 40} V-140 H${-470 + (i + 1) * 80} V-170`)} V60Z" fill="#ffdf8f"/>${[-300, 0, 300].map((x) => `<path d="M${x - 62} 60 V-40 Q${x} -130 ${x + 62} -40 V60Z" fill="#fffdf0"/><path d="M${x - 62} 60 V-40 Q${x} -130 ${x + 62} -40 V60" fill="none" stroke="#e8a94a" stroke-width="12"/>`).join("")}${vezes(12, (i) => `<circle cx="${-440 + i * 80}" cy="-96" r="11" fill="${["#7fd3e8", "#e88fa8", "#8fd69a", "#b9a2ff"][i % 4]}"/>`)}<g transform="translate(-20 90)">${vezes(4, (i) => nuvem(-330 + i * 240, 30, 2, 1))}</g>`) + cam(c, aguas16(t, 1000, 260, "#5a6fb0", "#ffe9b0") + `<path d="M-900 1180 Q100 1090 700 1200 T2100 1220 V2400 H-900Z" fill="#8a7a94"/>` + ap("joao", 300, 1255, 2.35, t, { dir: 1, pose: "ceu14", cara: "feliz", cima: 1, olhar: 0.6, roupa: { cabelo: "#e6e6ea" } }) + g(860, 1250, 0.6, pedra()) + (LARGO ? g(-240, 1230, 0.7, pedra()) + g(1300, 1240, 0.8, pedra()) : ""));
  }, { tr: "luz", som: [[0.1, "agua"], [0.4, "coro"]], pausa: 0.9 }),
  Q16(8, 14, "Ele me glorificará,", (t, d) => {
    const c = Z(t, d, 1, 1.12);
    return ceuAberto(t, "ouro", 560) + pombaDeLuz(t, 540, (LARGO ? 290 : 240) + S(t * 2) * 8, LARGO ? 0.6 : 0.8) + cam(c, vivo(540, 1215, 2.15, t, { pose: [[0, "maos"], [0.4, "acolhe"]], cara: "riso" })) + chaoDeNuvem(t, 1150);
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"]] }),
  Q16(8, 14, "porque receberá do que é meu", (t, d) => {
    const c = Z(t, d, 1.02, 1.1);
    return cam(c, ceu("dia"), 0.1) + clarao(540, 700, 1000, 0.8) + chaoDeNuvem(t, 1140) + cam(c, vivo(330, 1230, 2.4, t, { dir: 1, pose: "leva", cara: "feliz", olhar: 0.8, cima: 0.4, luz: 0.8 }) + fio16(t, 540, 850, 850, 560, 9) + pombaDeLuz(t, 860, 540, 0.85, { r: 180 }));
  }, { tr: "luz" }),
  Q16(8, 14, "e o anunciará a vós.", (t, d) => {
    const c = Z(t, d, 1.02, 1.1, 480);
    return campo(c, t, "dia", {}) + pombaDeLuz(t, 420, 300, 0.55) + feixe(420, 300, 400, 1250, 60, 330, 0.5) + cam(c, quem("frade", 400, 1230, 2.2, t, { dir: 1, fala: 1, pose: [[0, "maos"], [0.4, "abre14"]], cara: "riso", olhar: 0.7 }) + [["menina2", 720, 1275], ["menino", 890, 1250], ["mae", 1100, 1220], ["jovem", 130, 1230], ["idosa", -90, 1215], ["homem", 1300, 1205], ["menino2", -290, 1250]].sort((a, b) => a[2] - b[2]).map(([n, x, y], i) => quem(n, x, y, 1.85, t, { dir: x > 400 ? -1 : 1, cara: i % 2 ? "riso" : "feliz", olhar: 0.7, cima: 0.3, pose: ["maos", "peito"][i % 2] })).join(""));
  }, { tr: "funde", som: [[0.1, "passaros"]], pausa: 0.6 }),
  Q16(9, 15, "Tudo o que o Pai tem é meu;", (t, d) => {
    const c = pan(t, d, 480, 600, 1.02);
    return ceuAberto(t, "dia", 100, 0.4) + bando(700 + t * 60, 360, t, 7, "#fff") + cam(c, colinasLonge16() + aguas16(t, 950, 150) + `<path d="M-900 1070 Q200 1010 1000 1080 T2100 1060 V2400 H-900Z" fill="#7cc46a"/>` + g(-330, 1170, 1.2, arvore(t, 1)) + g(1400, 1170, 1.2, arvore(t, 2)) + g(150, 1235, 1.05, ovelha(t)) + g(-110, 1255, 1, ovelha(t + 1)) + g(900, 1245, 1.05, ovelha(t + 2)) + J(540, 1235, 2.3, t, { pose: [[0, "peito"], [0.4, "abre14"]], cara: "feliz", olhar: [[0, -0.8], [1.2, 0.8]], cima: 0.4 }) + vezes(12, (i) => g(-420 + i * 175, 1290 + (i % 3) * 30, 1.1, flor(t, i, ["#ff8fa6", "#fff1a0", "#fff"][i % 3])))) + clarao(540, 40, 700, 0.9);
  }, { tr: "luz", som: [[0.1, "passaros"]] }),
  Q16(9, 15, "por isso eu vos disse", (t, d) => {
    const c = Z(t, d, 1.05, 1.2, 540);
    return naSala(t, c, [["joao", 220, 1240, 2.05, { cara: "feliz", olhar: 0.8 }], ["pedro", 860, 1240, 2.05, { cara: "feliz", olhar: 0.8 }], ["filipe", -90, 1205, 1.85, {}], ["andre", 1170, 1205, 1.85, {}], ["J", 540, 1230, 2.35, { fala: 1, pose: "maos", cara: "feliz", olhar: [[0, -0.7], [0.8, 0.7]] }]]);
  }, { tr: "funde", musica: "sereno" }),
  Q16(9, 15, "que ele receberá do que é meu", (t, d) => {
    const c = Z(t, d, 1.02, 1.1);
    return igreja16(c, t) + pombaDeLuz(t, 540, 390, 0.7) + feixe(540, 400, 540, 1060, 50, 170, 0.8) + cam(c, quem("mae", 270, 1230, 2.05, t, { dir: 1, ...comBebe, cara: "riso", olhar: 0.6 }) + P("padre", 830, 1230, 2.2, t, { dir: -1, pose: "leva", cara: "feliz", olhar: 0.7, cima: -0.3 }) + g(560, 1255, 1.15, pia16(t)) + (LARGO ? quem("pai", -10, 1215, 2, t, { cara: "riso", olhar: 0.7 }) + quem("avo", 1130, 1215, 1.95, t, { dir: -1, cara: "riso" }) + quem("idosa", 1340, 1205, 1.85, t, { dir: -1, cara: "feliz" }) + quem("jovem", -250, 1205, 1.9, t, { cara: "feliz" }) : ""));
  }, { tr: "luz", som: [[0.3, "agua"]] }),
  Q16(9, 15, "e o anunciará a vós.", (t, d) => {
    const c = Z(t, d, 1.04, 1.14);
    return casaDentro(c, t, { noite: 1 }) + clarao(540, 940, 760, 0.9) + pombaDeLuz(t, 540, 330, 0.4, { o: 0.7 }) + cam(c, quem("idosa", 540, 1240, 2.25, t, { fala: 1, pose: "levaDois", mao: g(-30, -14, 0.5, `<path d="M-90 -60 Q-40 -84 0 -56 Q40 -84 90 -60 V54 Q40 32 0 58 Q-40 32 -90 54Z" fill="#fffaf0"/><path d="M0 -56 V58" stroke="#c9ab76" stroke-width="7"/><path d="M-90 54 Q-40 32 0 58 Q40 32 90 54 V68 Q40 46 0 72 Q-40 46 -90 68Z" fill="#a8334a"/>`), cara: "riso", olhar: [[0, -0.6], [0.7, 0.6]] }) + quem("menino", 230, 1270, 2.1, t, { dir: 1, cara: "riso", olhar: 0.7, pose: "maos" }) + quem("menina2", 850, 1270, 2.1, t, { dir: -1, cara: "riso", olhar: 0.7, pose: "peito" }) + (LARGO ? quem("mae", -60, 1230, 2.05, t, { cara: "feliz", olhar: 0.7 }) + quem("pai", 1150, 1230, 2.05, t, { dir: -1, cara: "feliz", olhar: 0.7 }) : ""));
  }, { tr: "funde", pausa: 0.9 }),
];
