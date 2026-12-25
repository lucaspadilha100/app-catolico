// inclui: 12-pecas.js
const rolos = (n, cai = 0) => vezes(n, (i) => { const f = Math.floor(i / 5), q = ease(cl(cai * 1.5 - i * 0.03)), x = -170 + (i % 5) * 85 + (f % 2) * 30, y = -38 - f * 62; return g(lerp(x, x * 2.6 + (sem(i) - 0.5) * 260, q), lerp(y, -24 + sem(i + 4) * 60, q), 1, `<rect x="-62" y="-27" width="124" height="54" rx="20" fill="${["#f8ecc9", "#f2e0b4", "#fbf3da"][i % 3]}"/><path d="M-12 -28 V28 M8 -28 V28" stroke="${["#c23a34", "#4f8fa8", "#7da36c", "#8f6fb0"][i % 4]}" stroke-width="13"/><circle cx="-62" r="24" fill="#d9bd82"/><circle cx="-62" r="11" fill="#a5855a"/>`, lerp(sem(i) * 6 - 3, sem(i + 2) * 420, q)); });
const manta = (x0, x1, y, h, c = "#c9563f") => `<path d="M${x0} ${y} Q${(x0 + x1) / 2} ${y - 60} ${x1} ${y} L${x1 + 24} ${y + h} Q${(x0 + x1) / 2} ${y + h + 34} ${x0 - 24} ${y + h}Z" fill="${c}"/><path d="M${x0 - 14} ${y + h * 0.6} Q${(x0 + x1) / 2} ${y + h * 0.6 + 24} ${x1 + 14} ${y + h * 0.6} M${x0 - 19} ${y + h * 0.78} Q${(x0 + x1) / 2} ${y + h * 0.78 + 28} ${x1 + 19} ${y + h * 0.78}" stroke="${OURO}" stroke-width="13" fill="none"/>`;
const pao12 = (s = 1) => g(0, 0, s, `<ellipse rx="74" ry="44" fill="#d99a4e"/><ellipse cy="-8" rx="66" ry="34" fill="#edb869"/><path d="M-34 -22 L-20 6 M-4 -30 L6 4 M26 -24 L36 4" stroke="#c07f38" stroke-width="8" stroke-linecap="round"/>`);
const viga = (w = 760) => `<rect x="${-w / 2}" y="-34" width="${w}" height="62" rx="10" fill="#a56d3f"/><path d="M${-w / 2 + 20} -10 H${w / 2 - 30} M${-w / 2 + 40} 10 H${w / 2 - 80}" stroke="#7d4f2a" stroke-width="6"/><circle cx="${w / 2}" r="31" fill="#d9a878"/>`;
const sinai = (c, t, n) => cam(c, ceu(n), 0.08) + cam(c, `<path d="M-1300 1300 L-700 700 L-300 960 L120 420 Q200 300 540 270 Q880 300 960 420 L1380 960 L1780 700 L2400 1300Z" fill="${n === "ouro" ? "#cf9a5e" : "#8f6f90"}"/><path d="M540 270 Q880 300 960 420 L1380 960 L900 1300 L700 700Z" fill="#000" opacity=".07"/>`, 0.4) + cam(c, `<path d="M-1300 1060 Q540 1000 2400 1060 V2400 H-1300Z" fill="${n === "ouro" ? "#e8c088" : "#c99a86"}"/>`);
const portaDeLuz = (x, y, s, t, ab = 1) => g(x, y, s, clarao(0, -300, 620 * ab, 1) + raios(0, -300, 900 * ab, t, 26, 0.5) + `<path d="M-190 0 V-420 Q0 -640 190 -420 V0Z" fill="#fff8dc"/><path d="M-190 0 V-420 Q0 -640 190 -420 V0" fill="none" stroke="${OURO}" stroke-width="26"/><path d="M-190 0 H190 L300 90 H-300Z" fill="#fff6cf"/>` + vezes(5, (i) => estrelinha(-110 + i * 55, -200 - (i % 2) * 130, 0.7 + 0.2 * S(t * 3 + i), t * 30)));

const planos = [
  V(1, 28, "Aproximou-se então um dos escribas,", (t, d) => {
    const u = ease(t / (d * 0.85)), c = [540, 790, lerp(1.04, 1.14, t / d)];
    return portico(c, t) + cam(c, clarao(860, 800, 440, 0.6) + jesus(870, 1200, 2.2, t, { dir: -1, pose: "prega", fala: 1, cara: "feliz", olhar: 0.7 }) + TRES12.map((q, i) => q(1060 + i * 190, 1190 + i * 14, 1.95, t, { dir: -1, pose: "peito", cara: "serio", olhar: 0.6 })).join("") + bom(lerp(-160, 400, u), 1220, 2.3, t, { anda: u < 0.97 ? "anda" : 0, pose: "carrega", cara: "feliz", olhar: 0.7, mao: g(0, -20, 0.7, rolinho(1)) }) + g(lerp(-330, 180, u), 1280, 1.1, pombinha(t, 0, { anda: u < 0.97 })));
  }, { tr: "luz", som: [[0.2, "passos"], [0.8, "passos"]] }),
  V(1, 28, "que os tinha ouvido discutir.", (t, d) => {
    const c = [lerp(480, 600, ease(t / d)), 790, 1.12];
    return portico(c, t) + cam(c, g(1010, 1110, 0.62, clarao(0, -300, 500, 0.6) + jesus(130, 0, 2.2, t, { dir: -1, pose: "abre", fala: Math.floor(t * 1.3) % 2, cara: "feliz" }) + TRES12[0](-190, 0, 2.1, t, { pose: "um", fala: 1 - Math.floor(t * 1.3) % 2, cara: "serio", olhar: 0.7 }), 0) + bom(330 + 60 * sai(t / 0.6), 1220, 2.5, t, { pose: "ouvido", cara: [[0, "surpresa"], [1.1, "feliz"]], olhar: 0.9, tomba: 7 }) + coluna(190, 1240, 1100, 170, PAL.dia) + g(180, 1290, 1.4, gato(t, 1)));
  }, { som: [[0.3, "sombra"]] }),
  V(1, 28, "Vendo que Jesus lhes tinha respondido bem,", (t, d) => {
    const c = [540, 780, lerp(1.24, 1.36, t / d)];
    return portico(c, t, "ouro") + clarao(250, 700, 420, 0.5) + bom(770, 1430, 2.9, t, { dir: -1, pose: [[0, "maos"], [0.7, "peito"]], cara: [[0, "surpresa"], [0.7, "riso"]], olhar: 0.7, inclina: S(cl((t - 0.7) / 0.7) * PI * 2) * 9 }) + g(215, 1410, 1.5, jesus(0, 0, 1.8, t, { pose: "maos", cara: "feliz", olhar: 0.6 })) + [0, 1, 2].map((i) => { const v = (t * 0.7 + i / 3) % 1; return op(S(v * PI), estrelinha(620 + (i - 1) * 190, 560 - v * 120, 1.2, t * 60)); }).join("");
  }),
  V(1, 28, "perguntou-lhe qual era o primeiro", (t, d) => {
    const c = [540, 790, lerp(1.08, 1.16, t / d)];
    return patio(c, t, "ouro") + cam(c, clarao(820, 800, 500, 0.7) + jesus(810, 1210, 2.45, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + bom(300, 1220, 2.35, t, { pose: [[0, "peito"], [0.4, "um"]], fala: 1, cara: "feliz", olhar: 0.7, cima: 0.1 }) + g(560, 1290, 1.1, pombinha(t, 0, { bica: 1 })));
  }, { tr: "funde" }),
  V(1, 28, "de todos os mandamentos.", (t, d) => {
    const h = d * 0.5, q = cl((t - h) / 0.8), c = chaves(t, [[0, 540, 760, 1.1], [d, 540, 830, 1.04]]);
    return portico(c, t) + cam(c, bom(840, 1215, 2.2, t, { dir: -1, pose: [[0, "impoe"], [h, "cobre"]], cara: [[0, "feliz"], [h, "surpresa"]], olhar: 0.7, cima: 0.3 }) + P("menino2", 115, 1250, 2.1, t, { pose: [[0, "carrega"], [h, "alegria"]], cara: [[0, "surpresa"], [h + 0.3, "riso"]], olhar: 0.7, cima: 0.4 }) + g(470 + (q > 0 ? 0 : S(t * 5) * 7), 1240, 1.15, rolos(35, q)) + (q > 0 ? poeirao(470, 1240, t, h, 9, 1.6) : ""));
  }, { som: [[1, "batida"], [1.3, "risada"]] }),
  V(2, 29, "Jesus lhe respondeu:", (t, d) => patio([540, 740, 1.5], t, "ouro") + clarao(540, 700, 840, 0.7) + jesus(540, lerp(1480, 1540, ease(t / d)), lerp(3.3, 3.75, ease(t / d)), t, { pose: [[0, "peito"], [0.5, "maos"]], fala: [[0, 0], [0.45, 1]], cara: "riso", olhar: [[0, 0.4], [0.8, 0]] }), { tr: "funde", musica: "gloria" }),
  V(2, 29, "“O primeiro de todos os mandamentos é este:", (t, d) => {
    const u = ease((t - 0.2) / 1), c = [540, 780, lerp(1.04, 1.12, t / d)];
    return portico(c, t, "ouro") + cam(c, g(540, 1240, 0.95, rolos(9, 1)) + clarao(540, lerp(1120, 600, u), 640, 1) + raios(540, lerp(1120, 600, u), 760, t, 26, 0.5) + bom(140, 1215, 2.2, t, { pose: [[0, "maos"], [0.8, "cobre"]], cara: "surpresa", olhar: 0.7, cima: 0.7 }) + jesus(935, 1215, 2.35, t, { dir: -1, pose: "maos", fala: 1, cara: "feliz", olhar: 0.7, cima: 0.5 }) + g(540, lerp(1160, 560, u), lerp(0.4, 0.66, u), pergaminho(1, lerp(0.15, 1, ease((t - 0.7) / 0.6)), g(0, 20, 1.6, coracao(0, 0, 1.5, t))), S(t * 1.6) * 3)) + faiscas(540, 620, t, 0.8, 20, 420);
  }, { som: [[0.3, "coro"]] }),
  V(3, 29, "‘Ouve, Israel,", (t, d) => {
    const c = chaves(t, [[0, 540, 620, 1.1], [d, 540, 800, 1.04]]);
    return sinai(c, t, "ouro") + cam(c, clarao(540, 300, 620, 1), 0.4) + cam(c, povo(t, 1010, 1070, 2, 0.8, 0.95, { ...LARGO, cima: 0.8 }) + G(t, [["idoso", 170, 1215, 2.1, { pose: "ouvido", cara: "feliz", cima: 0.7 }], ["mulher", 390, 1230, 2.1, { pose: "ouvido", cara: "surpresa", cima: 0.7 }], ["menino", 555, 1275, 2.1, { pose: "ouvido", cara: "surpresa", cima: 0.8 }], ["homem2", 730, 1230, 2.1, { pose: "ouvido", cara: "feliz", cima: 0.7 }], ["mulher2", 940, 1215, 2.1, { pose: "ouvido", cara: "feliz", cima: 0.7 }]]) + g(-160, 1250, 1.3, jumento(t)));
  }, { tr: "luz", som: [[0.3, "vento"]] }),
  V(3, 29, "o Senhor teu Deus é o único Deus.", (t, d) => {
    const u = ease(t / (d * 0.8)), c = chaves(t, [[0, 540, 760, 1.16], [d, 540, 700, 1.02]]);
    return sinai(c, t, "ouro") + clarao(540, 420, lerp(300, 1300, u), 1) + raios(540, 420, 1600 * u, t, 34, 0.65) + cam(c, luzViva(540, 430, lerp(20, 78, u), t) + povo(t, 1060, 1110, 2, 0.9, 1.05, { ...LARGO, cima: 0.9 }) + G(t, [["mulher2", 230, 1230, 2, { pose: "ora", cara: "feliz", cima: 0.9, ajoelha: 1 }], ["homem", 440, 1240, 2, { pose: "ergue", cara: "riso", cima: 0.9, ajoelha: 1 }], ["menina", 640, 1260, 2.1, { pose: "ora", cara: "riso", cima: 0.9 }], ["idosa", 850, 1230, 2, { pose: "ora", cara: "feliz", cima: 0.9 }]]));
  }, { som: [[0.1, "coro"]] }),
  V(4, 30, "Amarás o Senhor teu Deus", (t, d) => {
    const c = [540, 780, lerp(1.04, 1.16, t / d)], u = ease(t / 1.2);
    return reino(c, t, 340) + cam(c, monte(1090, 26, 1, "#a7d58c") + `<path d="M-1300 1140 Q540 1090 2400 1140 V2400 H-1300Z" fill="#84c072"/>` + vezes(11, (i) => g(-400 + i * 190, 1200 + (i % 3) * 40, 1.1, flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3]))) + g(540, 1230, 1, P("menina2", 0, 0, 2.9, t, { pose: [[0, "peito"], [0.6, "ergue"]], cara: "riso", cima: 0.9 })) + coracao(540, lerp(860, 420, u), lerp(0.6, 1.5, u), t) + clarao(540, 380, 320 * u, 0.8));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  V(4, 30, "de todo o teu coração,", (t, d) => {
    const c = [540, 800, lerp(1.1, 1.22, t / d)], b = 1 + 0.12 * Math.abs(S(t * 4));
    return reino(c, t, 640) + cam(c, P("homem", 540, 1230, 2.8, t, { pose: "peito", cara: [[0, "feliz"], [0.6, "reza"]], cima: 0.5 }) + clarao(540, 930, 380 * b, 0.9)) + vezes(12, (i) => { const v = (t * 0.7 + i / 12) % 1, a = i * PI / 6; return op(1 - v, coracao(540 + C(a) * 620 * v, 900 + S(a) * 620 * v, 0.45 + v * 0.5, t + i)); }) + cam(c, coracao(545, 960, 0.95 * b, t));
  }, { som: [[0.3, "batida"], [1.1, "batida"]] }),
  V(4, 30, "de toda a tua alma,", (t, d) => {
    const c = [540, 780, lerp(1.06, 1.18, t / d)];
    return interior12(c, t) + cam(c, clarao(810, 640, 620, 1) + raios(810, 640, 900, t, 20, 0.35) + P("idosa", 370, 1220, 2.5, t, { pose: "ora", cara: [[0, "feliz"], [0.8, "reza"]], cima: 0.7, olhar: 0.7, ajoelha: 0 }) + g(700, 1150, 1.05, mesa(190)) + g(700, 1108, 1.4, lamparina(t, 1)) + luzViva(lerp(430, 760, ease(t / d)), lerp(860, 640, ease(t / d)) + S(t * 3) * 20, 18, t) + g(980, 1260, 1.4, gato(t, 0, { dorme: 1 })));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  V(4, 30, "de todo o teu entendimento", (t, d) => {
    const c = [540, 790, lerp(1.06, 1.16, t / d)], h = d * 0.5;
    return interior12(c, t) + cam(c, g(840, 1170, 0.95, rolos(20)) + P("menino", 440, 1215, 2.9, t, { pose: "coca", cara: [[0, "serio"], [h, "surpresa"], [h + 0.3, "riso"]], cima: [[0, -0.7], [h, 0.6]], olhar: S(t * 3) * 0.6 }) + g(440, 1130, 1.1, mesa(260)) + g(440, 1080, 0.55, pergaminho(1, 1, vezes(5, (i) => `<path d="M-220 ${-100 + i * 48} H${200 - (i % 2) * 80}" stroke="#a5855a" stroke-width="13" stroke-linecap="round"/>`)))) + (t > h ? clarao(520, 500, 420 * pop(t, h, 0.4), 0.95) + g(500, 480, pop(t, h, 0.4), estrelinha(0, 0, 4, t * 30)) : "");
  }, { som: [[1, "estouro"]] }),
  V(4, 30, "e de todas as tuas forças.’", (t, d) => {
    const u = t / d, c = [540, 780, 1.06], x = lerp(240, 620, u), y = lerp(1220, 1035, u);
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(900, 420, 620, 1) + raios(900, 420, 1100, t, 26, 0.45), 0.2) + cam(c, monte(1000, 60, 1, "#a7c98c"), 0.4) + cam(c, `<path d="M-1300 1500 L-200 1330 L1150 740 L2400 620 V2400 H-1300Z" fill="#84c072"/><path d="M-1300 1500 L-200 1330 L1150 740 L2400 620 V660 L1150 790 L-200 1390 L-1300 1560Z" fill="#a7d58c"/>` + g(x + 40, y - 300, 3.3, ovelha(t), 8) + P("pastor", x, y, 2.3, t, { anda: "anda", pose: "carrega", cara: "feliz", olhar: 0.7, tomba: 10, cima: 0.4 }) + vezes(3, (i) => g(x - 270 - i * 150, y + 170 + i * 66 + Math.abs(S(t * 8 + i)) * -14, 1.05, ovelha(t * 2 + i), -20))) + vezes(3, (i) => { const v = (t * 1.2 + i / 3) % 1; return op(1 - v, `<path d="M0 -14 Q14 4 0 14 Q-14 4 0 -14Z" transform="translate(${n1(x - 60 - v * 90)} ${n1(y - 380 - v * 70)})" fill="#bfe4f7"/>`); });
  }, { tr: "desliza", som: [[0.2, "passos"], [0.9, "passos"]] }),
  V(5, 30, "Este é o primeiro mandamento.", (t, d) => {
    const c = [540, 790, lerp(1.06, 1.14, t / d)];
    return patio(c, t, "ouro") + cam(c, clarao(540, 760, 620, 0.8) + jesus(540, 1200, 2.6, t, { pose: [[0, "maos"], [0.25, "um"]], fala: 1, cara: "riso" }) + G(t, [["menino", 215, 1265, 2.3, { pose: [[0, "maos"], [0.6, "um"]], cara: "riso", cima: 0.4 }], ["menina2", 865, 1265, 2.3, { pose: [[0, "maos"], [0.75, "um"]], cara: "riso", cima: 0.4 }], ["menina", 10, 1240, 2.1, { pose: [[0, "maos"], [0.9, "um"]], cara: "riso", cima: 0.4 }], ["menino2", 1070, 1240, 2.1, { pose: [[0, "maos"], [1.05, "um"]], cara: "riso", cima: 0.4 }], [bom, 1290, 1200, 2, { pose: "peito", cara: "feliz" }]]));
  }, { tr: "funde", som: [[0.7, "risada"]] }),
  V(6, 31, "E o segundo, semelhante ao primeiro, é este:", (t, d) => {
    const u = ease((t - 0.4) / 0.8), c = [540, 780, lerp(1.06, 1.14, t / d)];
    return patio(c, t, "ouro") + cam(c, jesus(540, 1215, 2.55, t, { pose: [[0, "maos"], [0.4, "abre"]], fala: 1, cara: "feliz", olhar: [[0, -0.7], [1, 0.7]] }) + clarao(230, 520, 260, 1) + coracao(230, 550, 1.35, t) + clarao(850, 520, 260 * u, 1) + (u > 0 ? coracao(lerp(260, 850, u), 550 - 120 * S(u * PI), 1.35 * lerp(0.6, 1, u), t + 1) : "") + G(t, [["menina", 150, 1270, 2.1, { pose: "maos", cara: "riso", cima: 0.8 }], [bom, 960, 1230, 2.1, { pose: "peito", cara: "surpresa", cima: 0.6 }]]));
  }, { musica: "sereno", som: [[0.6, "vento"]] }),
  V(6, 31, "‘Amarás o teu próximo", (t, d) => {
    const u = ease((t - 0.3) / 0.7), c = [540, 790, lerp(1.08, 1.2, t / d)];
    return aldeia(c, t) + cam(c, clarao(560, 950, 440, 0.8) + P("mulher2", 320, 1215, 2.4, t, { pose: "oferece", cara: "riso", olhar: 0.7 }) + pobre12(790, 1220, 2.3, t, { dir: -1, pose: [[0, "maos"], [0.5, "oferece"]], cara: [[0, "triste"], [0.6, "surpresa"], [1, "riso"]], olhar: 0.7 }) + g(lerp(460, 565, u), 930 - 40 * S(u * PI), 0.95, pao12()) + g(1010, 1270, 1.3, cao12(t))) + op(ease((t - 0.8) / 0.4), coracao(560, 640 - t * 26, 0.8, t));
  }, { tr: "funde", som: [[0.9, "risada"]] }),
  V(6, 31, "como a ti mesmo.’", (t, d) => {
    const u = ease((t - 0.3) / 0.7), c = [540, 790, lerp(1.1, 1.22, t / d)];
    return aldeia(c, t, "noite") + cam(c, clarao(540, 960, 560, 0.7) + P("menino2", 390, 1230, 2.7, t, { pose: "maos", cara: [[0, "feliz"], [0.8, "riso"]], olhar: 0.8 }) + P("menina", 690, 1230, 2.7, t, { dir: -1, pose: "maos", cara: [[0, "triste"], [0.8, "riso"]], olhar: 0.8, tomba: S(t * 22) * 1.6 * (1 - u) }) + manta(260, lerp(500, 820, u), 1010, 210) + g(540, 1300, 1.3, gato(t, 1, { dorme: 1, cor: "#c98a4a" }))) + cam(c, estrelas(t, 40, 420), 0.2);
  }, { som: [[0.3, "vento"]] }),
  V(6, 31, "Não há outro mandamento maior do que estes.”", (t, d) => {
    const v = ease((t - 0.1) / 0.8), h = ease((t - 0.9) / 0.8), c = chaves(t, [[0, 540, 780, 1.12], [d, 540, 760, 1]]);
    return reino(c, t, 500) + cam(c, monte(1110, 20, 1, "#a7d58c") + `<path d="M-1300 1150 Q540 1110 2400 1150 V2400 H-1300Z" fill="#84c072"/>`) + cam(c, clarao(540, 560, 700 * v, 0.9) + `<rect x="505" y="${n1(lerp(700, 240, v))}" width="70" height="${n1(lerp(0, 860, v))}" rx="30" fill="#fffbe6"/><rect x="${n1(540 - 285 * h)}" y="455" width="${n1(570 * h)}" height="70" rx="30" fill="#fffbe6"/>` + G(t, [["mulher", 60, 1210, 2, { pose: "ora", cara: "feliz", cima: 0.9 }], ["menino", 215, 1260, 2.2, { pose: "ergue", cara: "riso", cima: 0.9 }], ["homem2", 360, 1220, 2, { pose: "peito", cara: "feliz", cima: 0.9 }], [bom, 730, 1220, 2.1, { pose: "peito", cara: "surpresa", cima: 0.9 }], ["idosa", 900, 1220, 2, { pose: "ora", cara: "feliz", cima: 0.9 }], ["menina2", 1050, 1260, 2.2, { pose: "ergue", cara: "riso", cima: 0.9 }]]));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  V(7, 32, "O escriba lhe disse:", (t, d) => {
    const c = [540, 780, lerp(1.2, 1.32, t / d)];
    return portico(c, t) + jesus(205, 1440, 2.8, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + bom(775, 1450, 2.8, t, { dir: -1, pose: [[0, "peito"], [0.5, "maos"]], fala: [[0, 0], [0.5, 1]], cara: "riso", olhar: 0.7 });
  }, { tr: "funde" }),
  V(7, 32, "“Muito bem, Mestre, disseste a verdade:", (t, d) => {
    const c = [540, 790, lerp(1.04, 1.12, t / d)];
    return portico(c, t) + cam(c, clarao(270, 800, 480, 0.7) + chefe(1)(1120, 1180, 2, t, { dir: -1, pose: "cobre", cara: "surpresa", olhar: 0.7 }) + TRES12[1](940, 1190, 2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + jesus(260, 1210, 2.45, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + bom(650, 1220, 2.4, t, { dir: -1, pose: [[0, "abre"], [1.2, "peito"]], fala: 1, cara: "riso", olhar: 0.7, tomba: S(t * 3) * 3 }) + g(500, 1300, 1.1, pombinha(t, 0, { bica: 1 })) + g(30, 1290, 1.1, pombinha(t, 2)));
  }, { som: [[0.7, "risada"]] }),
  V(7, 32, "Deus é um só,", (t, d) => {
    const u = ease(t / d), c = [540, 760, lerp(1.1, 1, u)];
    return cam(c, ceu("madrugada"), 0.06) + op(u, cam(c, ceu("ouro"), 0.06)) + clarao(540, 560, 1100, 1) + raios(540, 560, 1600, t, 36, 0.6) + luzViva(540, 560, lerp(70, 120, u), t) + cam(c, monte(1010, 50, 1, "#9ab88a"), 0.4) + cam(c, monte(1110, 34, 2.4, "#7da36c") + P("menino", 380, 1190, 1.9, t, { pose: "ergue", cara: "riso", cima: 0.9 }) + P("idoso", 650, 1180, 1.75, t, { pose: "ergue", cara: "riso", cima: 0.9 }) + vezes(7, (i) => g(-420 + i * 320, 1230 + (i % 2) * 30, 1.1, flor(t, i, ["#fff", "#ffd35c"][i % 2]))));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  V(7, 32, "e não há outro além dele.", (t, d) => {
    const u = ease((t - 0.3) / 0.9), c = [540, 790, lerp(1.12, 1.02, t / d)], b = 1 - 0.55 * u;
    return cam(c, ceu("ouro"), 0.06) + clarao(540, 500, 1200 * u + 200, 1) + raios(540, 500, 1500 * u, t, 30, 0.5) + cam(c, `<path d="M-1300 1120 H2400 V2400 H-1300Z" fill="#c9a878"/>` + g(180, 1190, 1.35, bancada12()) + g(540, 1220, 1.35, bancada12()) + g(900, 1190, 1.35, bancada12()) + `<g opacity="${n1(b * 10) / 10}">` + g(180, 1040, 1.5, `<path d="M-80 0 L-92 -84 L-46 -44 L0 -104 L46 -44 L92 -84 L80 0Z" fill="${OURO}" stroke="#b5822a" stroke-width="7"/><circle cy="-20" r="11" fill="#c23a34"/><circle cx="-44" cy="-16" r="8" fill="#4f8fa8"/><circle cx="44" cy="-16" r="8" fill="#4f8fa8"/>`, 9 * u) + g(540, 1066, 1.15, bolsa(1, "#a87f4a", 1)) + vezes(5, (i) => moeda(410 + i * 62, 1066 - (i % 2) * 14, 1, 24)) + g(900, 1040, 1, espelho12()) + `</g>`) + luzViva(540, 500, 40 + 60 * u, t);
  }, { som: [[0.4, "vento"]] }),
  V(8, 33, "E amá-lo de todo o coração,", (t, d) => {
    const c = [540, 800, lerp(1.06, 1.16, t / d)];
    return interior12(c, t) + cam(c, clarao(540, 960, 620, 0.8) + G(t, [["homem2", 190, 1180, 2.2, { pose: "ora", cara: "reza" }], ["mulher", 400, 1160, 2.1, { pose: "ora", cara: "reza" }], ["idosa", 700, 1160, 2.1, { pose: "ora", cara: "reza" }], ["menino", 900, 1200, 2.3, { pose: "ora", cara: [[0, "reza"], [1, "feliz"]], olhar: [[0, 0], [1, 0.8]], cima: -0.4 }]]) + g(540, 1240, 1.35, mesa(420)) + g(540, 1180, 1.2, lamparina(t, 1)) + g(330, 1160, 0.9, pao12()) + g(745, 1160, 0.9, pao12())) + [0, 1, 2].map((i) => { const v = (t * 0.5 + i / 3) % 1; return op(S(v * PI), coracao(400 + i * 140, 480 - 200 * v, 0.6, t)); }).join("");
  }, { tr: "funde" }),
  V(8, 33, "de todo o entendimento, de toda a alma", (t, d) => {
    const c = [540, 770, lerp(1.16, 1.04, t / d)];
    return cam(c, ceu("noite"), 0.06) + cam(c, estrelas(t, 170, 1050), 0.15) + cam(c, monte(1080, 40, 1, "#3d4a7a"), 0.5) + cam(c, clarao(420, 900, 380, 0.4) + `<path d="M-1300 1140 Q540 1100 2400 1140 V2400 H-1300Z" fill="#33406e"/>` + bom(370, 1220, 2.4, t, { pose: [[0, "peito"], [0.9, "apontaAlto"]], cara: "riso", cima: 0.9, olhar: 0.5 }) + P("menina2", 640, 1260, 2.4, t, { pose: "maos", cara: "surpresa", cima: 0.9, olhar: 0.6 }) + g(860, 1240, 1.3, ovelha(t))) + vezes(3, (i) => { const v = cl((t - 0.5 - i * 0.6) / 0.6); return v > 0 && v < 1 ? `<path d="M${n1(1150 - 700 * v - i * 90)} ${n1(300 + 160 * v + i * 40)} l170 -46" stroke="#fff6cf" stroke-width="8" stroke-linecap="round" opacity="${n1(S(v * PI) * 10) / 10}"/>` : ""; });
  }, { som: [[0.6, "vento"]] }),
  V(8, 33, "e de todas as forças,", (t, d) => {
    const u = ease((t - 0.3) / 0.7), y = lerp(1010, 545, u), c = [540, 790, 1.06];
    return aldeia(c, t, "ouro") + cam(c, `<path d="M-120 1120 V760 H60 V1120Z M1020 1120 V760 H1200 V1120Z" fill="#dcbf8e"/>` + g(540, y - 20, 1, viga(1130), S(t * 9) * (1 - u) * 2) + g(700, y - 55, 1.3, pombinha(t, 0)) + G(t, [["homem", 230, 1210, 2.15, { pose: [[0, "maos"], [0.3, "ergue"]], cara: [[0, "surpresa"], [0.7, "riso"]], cima: 0.5 }], ["homem2", 540, 1220, 2.15, { pose: [[0, "maos"], [0.3, "ergue"]], cara: [[0, "surpresa"], [0.7, "riso"]], cima: 0.5 }], ["mulher2", 850, 1210, 2.15, { pose: [[0, "maos"], [0.3, "ergue"]], cara: [[0, "surpresa"], [0.7, "riso"]], cima: 0.5 }]])) + (u >= 1 ? faiscas(540, 540, t, 1, 14, 520) : "");
  }, { tr: "desliza", som: [[0.3, "batida"], [1.1, "risada"]] }),
  V(8, 33, "e amar o próximo como a si mesmo,", (t, d) => {
    const h = 0.7, u = ease((t - h) / 0.6), c = [540, 790, lerp(1.06, 1.16, t / d)];
    return aldeia(c, t) + cam(c, clarao(560, 900, 460, 0.7) + P("idoso", lerp(730, 760, u), 1220, 2.2, t, { dir: -1, pose: [[0, "procura"], [h + 0.4, "maos"]], cara: [[0, "triste"], [h + 0.4, "riso"]], olhar: 0.7, tomba: lerp(14, 0, u) }) + bom(lerp(180, 440, u), 1220, 2.35, t, { anda: t > h && u < 0.97 ? "corre" : 0, pose: u > 0.9 ? "estende" : "carrega", cara: [[0, "surpresa"], [h + 0.5, "riso"]], olhar: 0.7, cima: -0.1 }) + g(lerp(300, 230, u), lerp(1000, 1290, sai((t - h) / 0.5)), 0.9, rolinho(1), 200 * u) + g(990, 1280, 1, `<path d="M-90 0 Q-100 -100 0 -110 Q100 -100 90 0Z" fill="#b98a54"/><path d="M-84 -50 H84 M-88 -20 H88" stroke="#8a5f34" stroke-width="9"/><circle cx="-30" cy="-108" r="30" fill="#e0563f"/><circle cx="30" cy="-112" r="30" fill="#7db85a"/>`));
  }, { tr: "funde", som: [[0.8, "passos"]] }),
  V(8, 33, "vale mais do que todos os holocaustos", (t, d) => {
    const u = ease((t - 0.3) / 1.1), c = chaves(t, [[0, 640, 800, 1.1], [d, 480, 780, 1.04]]);
    return patio(c, t, "ouro") + cam(c, g(860, 1180, 1, `<path d="M-170 0 V-190 H170 V0Z" fill="#c9b48e"/><path d="M-196 -190 H196 V-226 H-196Z M-196 -226 V-262 L-160 -226Z M196 -226 V-262 L160 -226Z" fill="#dcc9a2"/><path d="M-170 -100 H170 M-60 -190 V-100 M70 -100 V0" stroke="#a8916a" stroke-width="7"/>` + chama(t, 3.2).replace(/^/, `<g transform="translate(0 -220)">`) + "</g>") + fumaca(860, 880, t, 0.5, 7, "#ffffff") + clarao(330, 860, 620 * u, 1) + raios(330, 860, 760 * u, t, 26, 0.5) + bom(230, 1215, 2.25, t, { pose: "ombro", cara: "riso", olhar: 0.7 }) + P("idoso", 460, 1220, 2.15, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + coracao(345, 470, 1.5 * pop(t, 0.5, 0.6), t));
  }, { som: [[0.6, "coro"]] }),
  V(8, 33, "e sacrifícios.”", (t, d) => {
    const c = [540, 790, lerp(1.12, 1.24, t / d)];
    return aldeia(c, t, "ouro") + cam(c, clarao(540, 900, 520, 0.8) + g(720, 1230, 2.3, vira(ovelha(t, 1))) + P("menina", 440, 1230, 2.7, t, { pose: "oferece", cara: [[0, "feliz"], [0.5, "riso"]], olhar: 0.8, tomba: 8 }) + g(170, 1270, 1.2, flor(t, 1, "#ff9bb0")) + g(930, 1280, 1.2, flor(t, 2, "#fff"))) + op(ease((t - 0.5) / 0.4), coracao(640, 560 - t * 22, 0.75, t));
  }, { som: [[0.5, "risada"]] }),
  V(9, 34, "Vendo Jesus que o escriba", (t, d) => {
    const c = [lerp(500, 580, ease(t / d)), 780, lerp(1.1, 1.2, t / d)];
    return patio(c, t, "ouro") + cam(c, clarao(320, 800, 580, 0.8) + jesus(330, 1215, 2.65, t, { pose: [[0, "maos"], [1, "peito"]], cara: "riso", olhar: 0.7 }) + bom(790, 1220, 2.4, t, { dir: -1, pose: "peito", cara: [[0, "feliz"], [1.2, "riso"]], olhar: 0.7 }) + P("menina2", 1010, 1270, 2.1, t, { dir: -1, pose: "aplaude", cara: "riso", olhar: 0.5 }));
  }, { tr: "funde", musica: "gloria" }),
  V(9, 34, "tinha respondido com sabedoria,", (t, d) => patio([540, 740, 1.45], t, "ouro") + clarao(540, 640, 720, 0.8) + bom(540, lerp(1480, 1520, t / d), lerp(3.2, 3.5, t / d), t, { pose: "peito", cara: [[0, "feliz"], [0.7, "riso"]], olhar: [[0, -0.7], [1, 0]], cima: 0.2 }) + [0, 1, 2, 3].map((i) => { const v = (t * 0.6 + i / 4) % 1; return op(S(v * PI), estrelinha(180 + i * 240, 480 - v * 130, 1.3, t * 60)); }).join("")),
  V(9, 34, "disse-lhe: “Não estás longe do Reino de Deus.”", (t, d) => {
    const u = ease((t - 0.2) / 1.2), c = chaves(t, [[0, 420, 800, 1.18], [d, 620, 780, 1.02]]);
    return cam(c, ceu("ouro"), 0.08) + cam(c, monte(990, 50, 1, "#c4dba0"), 0.4) + cam(c, `<path d="M-1300 1110 H2400 V2400 H-1300Z" fill="#a7d58c"/><path d="M-1300 1200 H700 L640 1290 H-1300Z" fill="#fff2c4"/>` + portaDeLuz(840, 1180, 1.05, t, u) + jesus(200, 1220, 2.4, t, { pose: [[0, "ombro"], [0.8, "aponta"]], fala: 1, cara: "riso", olhar: 0.7 }) + bom(480, 1225, 2.25, t, { pose: [[0, "peito"], [0.9, "maos"]], cara: [[0, "feliz"], [0.8, "surpresa"], [1.6, "riso"]], olhar: 0.8, cima: 0.3 })) + faiscas(840, 800, t, 0.5, 20, 420);
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  V(10, 34, "E, desde então, ninguém mais se atrevia", (t, d) => {
    const c = [540, 790, 1.08], e = S(t * 5) * 16;
    return portico(c, t) + cam(c, jesus(985, 1190, 2.1, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + [[chefe(3), -60, 0], [TRES12[0], 140, 1], [chefe(1), 355, 2], [herodiano, 575, 3]].map(([q, x, i]) => q(x + e * (i % 2 ? 1 : 0.5), 1200 + (i % 2) * 28, 2.1, t, { dir: i === 3 ? -1 : 1, pose: ["estende", "nega", "estende", "nega"][i], cara: ["bravo", "surpresa", "bravo", "surpresa"][i], olhar: i === 3 ? 0.4 : 0.7, tomba: i % 2 ? -S(t * 5) * 5 : S(t * 5) * 4, k: i })).join(""));
  }, { tr: "desliza", som: [[0.4, "batida"], [1.2, "risada"]] }),
  V(10, 34, "a lhe fazer perguntas.", (t, d) => {
    const u = t / d, c = [540, 790, 1.04];
    return portico(c, t, "tarde") + cam(c, [[chefe(3), 0], [TRES12[0], 1], [herodiano, 2], [chefe(1), 3]].map(([q, i]) => q(lerp(80 + i * 200, 420 + i * 230, u), 1195 + (i % 2) * 24 - Math.abs(S(t * 5 + i)) * 26, 2, t, { anda: "anda", pose: i === 1 ? "um" : "maos", cara: "surpresa", olhar: i % 2 ? -0.8 : 0.7, k: i * 2 })).join("") + g(lerp(-120, 200, u), 1270, 1.2, pombinha(t, 0, { anda: 1 })) + g(lerp(-250, 70, u), 1275, 1, pombinha(t, 1, { anda: 1 })) + g(lerp(-360, -40, u), 1270, 0.85, pombinha(t, 2, { anda: 1 })));
  }, { som: [[0.2, "passos"], [0.8, "passos"], [1.3, "risada"]] }),
];
const TRES12 = [0, 1, 2].map(saduceu);
const interior12 = (c, t, n) => casaDentro(c, t, { noite: n });
const bancada12 = () => `<path d="M-90 0 V-110 H90 V0Z" fill="#b59a74"/><rect x="-108" y="-128" width="216" height="28" rx="8" fill="#d2b88e"/>`;
const espelho12 = () => `<path d="M0 0 V-50" stroke="#b5822a" stroke-width="16"/><ellipse cy="-120" rx="72" ry="86" fill="${OURO}"/><ellipse cy="-120" rx="56" ry="70" fill="#cfe4ea"/><path d="M-26 -160 Q-40 -130 -32 -100" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/><ellipse rx="60" ry="14" fill="#b5822a"/>`;
const cao12 = (t) => `<path d="M58 -40 q34 ${n1(-24 + S(t * 14) * 14)} 40 -50" stroke="#a5703c" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M-50 0 V-40 M-28 0 V-40 M30 0 V-40 M52 0 V-40" stroke="#8a5a2e" stroke-width="13" stroke-linecap="round"/><ellipse cy="-52" rx="66" ry="32" fill="#c08a50"/><circle cx="-66" cy="-88" r="36" fill="#c08a50"/><ellipse cx="-94" cy="-78" rx="20" ry="14" fill="#e6c090"/><circle cx="-110" cy="-82" r="7" fill="${TINTA}"/><circle cx="-74" cy="-96" r="6" fill="${TINTA}"/><path d="M-50 -116 Q-24 -110 -34 -70 Q-54 -80 -58 -108Z" fill="#8a5a2e"/>`;
const pobre12 = veste("homem", { tunica: "#b9ad97", manto: "#8f8269", faixa: "#6f6350", barba: 1, cabelo: "#5a3a1f", pele: 1 });
