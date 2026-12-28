// inclui: 4-pecas.js
const planos = [
  M4(1, 1, "Então Jesus foi levado pelo Espírito", (t, d) => {
    const x = 330 + t * 120, c = [x + 190, 790, 1.03];
    return cam(c, ceu("dia"), 0.08) + cam(c, nuvem(120 + t * 20, 360, 1.1) + nuvem(900 + t * 20, 280, 0.9), 0.25) + cam(c, monte(960, 60, 1, "#c9b487"), 0.4) + cam(c, `<path d="M-900 1130 Q300 1100 1000 1150 T2600 1130 V2400 H-900Z" fill="#e8c08c"/><path d="M-900 1130 Q0 1100 460 1140 Q400 1260 260 1400 L100 2400 H-900Z" fill="#9fbf6f"/>${[-160, 90].map((q, i) => g(q, 1145, 1.05, arvore(t * 1.4, i))).join("")}` + vezes(5, (i) => g(-120 + i * 130, 1190 + (i % 2) * 40, 0.8, flor(t, i, FOLHAS[i % 3]))) + clarao(x, 860, 520, 0.8) + feixe(x + 380, 480, x + 40, 1150, 40, 200, 0.35) + soprar(x - 120, 820, t, 6) + P("jesus", x, 1230, 2.4, t, { anda: "anda", cara: "feliz", olhar: 0.6, cima: 0.5 }) + pomba(x + 330, 500 + S(t * 3) * 14, 0.85, t));
  }, { tr: "luz", som: [[0, "vento"], [0.6, "passos"]] }),
  M4(1, 1, "ao deserto,", (t, d) => {
    const x = lerp(430, 590, t / d), c = [540, 800, lerp(1.18, 1, ease(t / d))];
    return duna(c, t, "dia", calor(t) + clarao(x, 1010, 320, 0.8) + g(120, 1200, 1.1, `<path d="M0 0 Q-6 -120 10 -210 M4 -90 Q-60 -120 -70 -190 M6 -130 Q60 -160 70 -230" stroke="#8a6a4a" stroke-width="18" fill="none" stroke-linecap="round"/>`) + passadas(x, 1190, 9, 62) + P("jesus", x, 1190, 1.25, t, { anda: "anda", cara: "sereno", olhar: 0.6 }) + g(930, 1240, 1.15, camelo(t))) + `<circle cx="830" cy="380" r="90" fill="#fff6cf"/>` + clarao(830, 380, 480, 1);
  }, { tr: "funde", som: [[0.1, "vento"]] }),
  M4(1, 1, "para ser tentado pelo diabo.", (t, d) => {
    const u = ease(t / d), c = vem(t, d, 1.1, 1, 540, 800);
    return duna(c, t, "tarde", `<path d="M1700 1130 Q${n1(lerp(1300, 760, u))} 1150 ${n1(lerp(1200, 560, u))} 1270 Q${n1(lerp(1250, 700, u))} 1330 1700 1340Z" fill="#17142c" opacity=".7"/>` + multiplica("#5a4a90", 0.4 * u) + clarao(380, 900, 520, 0.85) + P("jesus", 380, 1230, 2.3, t, { ajoelha: 1, pose: "ora", cara: "reza", cima: 0.3 }) + sombra(lerp(1500, 980, u), 1140, 1.2, t, 0.85), AREIA_ESCURA) + rajada(t, 6);
  }, { tr: "desliza", som: [[0.1, "sombra"], [0.8, "vento"]] }),

  M4(2, 2, "Depois de jejuar quarenta dias", (t, d) => {
    const c = vem(t, d, 1, 1.06, 540, 780), dia = Math.floor(t / (d / 4)), k = (t / (d / 4)) % 1, n = Math.min(40, Math.ceil((t / d) * 44)), sx = lerp(-260, 1340, k), sy = 620 - 330 * S(k * PI);
    return duna(c, t, k < 0.18 ? "ouro" : k > 0.8 ? "tarde" : "dia", P("jesus", 540, 965, 1.75, t, { pose: "ora", cara: "reza", cima: [[0, 0.2], [d / 2, -0.4]] }) + vezes(n, (i) => g(185 + (i % 10) * 79 + sem(i) * 14, 990 + Math.floor(i / 10) * 34 + sem(i + 3) * 8, pop(t, (i / 44) * d, 0.2), `<ellipse cx="3" cy="7" rx="25" ry="9" fill="#000" opacity=".15"/><ellipse rx="${n1(20 + sem(i + 5) * 6)}" ry="13" fill="${["#a79a8c", "#8f8478", "#c0b3a2"][i % 3]}"/><ellipse cx="-6" cy="-5" rx="9" ry="4" fill="#fff" opacity=".35"/>`))) + clarao(sx, sy, 300, 1) + `<circle cx="${n1(sx)}" cy="${n1(sy)}" r="58" fill="#fff6cf"/>`;
  }, { tr: "funde", som: [[0.3, "batida"], [0.9, "batida"], [1.5, "batida"]] }),
  M4(2, 2, "e quarenta noites,", (t, d) => {
    const c = vem(t, d, 1.02, 1.1, 540, 780), k = t / d, x = lerp(150, 950, k), y = 560 - 250 * S(k * PI);
    return ret("#1b2150") + estrelas(t, 120, 900) + `<path d="M${n1(200 + t * 420)} ${n1(330 + t * 90)} l-130 -36" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="${(1 - cl(t / 0.9)).toFixed(2)}"/>` + clarao(x, y, 340, 0.7) + luaFase(x, y, 66, lerp(-1, 1, k) * 0.9) + cam(c, `<path d="M-900 1040 Q100 960 760 1040 T2400 1010 V2400 H-900Z" fill="#33386a"/><path d="M-900 1160 Q300 1110 1100 1160 T2400 1140 V2400 H-900Z" fill="#454a80"/>` + clarao(430, 950, 420, 0.55) + P("jesus", 400, 1225, 2.25, t, { ajoelha: 1, pose: "ora", cara: "reza", cima: 0.6 }) + g(820, 1230, 1.45, leao(t)) + g(150, 1290, 1.05, raposa(t, { dorme: 1 })));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  M4(2, 2, "teve fome.", (t, d) => {
    const c = vem(t, d, 1, 1.16, 500, 860);
    return duna(c, t, "ouro", clarao(540, 900, 620, 0.8) + g(860, 1250, 1.2, `<path d="M-92 -40 H92 Q86 40 34 52 H-34 Q-86 40 -92 -40Z" fill="#b5803f"/><ellipse cy="-40" rx="92" ry="20" fill="#6b4426"/>`) + P("jesus", 440, 1300, 2.9, t, { pose: [[0, "calma4"], [0.35, "barriga"]], cara: "sereno", olhar: [[0, 0.1], [0.7, 0.6]], cima: [[0, 0], [0.7, -0.6]] }) + g(1020, 1180, 0.8, `<path d="M0 0 Q-6 -120 10 -210 M4 -90 Q-60 -120 -70 -190" stroke="#8a6a4a" stroke-width="18" fill="none" stroke-linecap="round"/>`));
  }, { som: [[0.2, "vento"]] }),

  M4(3, 3, "O tentador se aproximou e lhe disse:", (t, d) => {
    const u = ease(t / (d * 0.85)), c = vem(t, d, 1.02, 1.12, 540, 780);
    return duna(c, t, "tarde", vezes(5, (i) => sombra(lerp(1500, 860 + (i % 3) * 130, u) + i * 40, 1010 + i * 40, 0.5 + 0.28 * i * u + 0.2, t + i * 1.7, 0.5)) + multiplica("#5a4a90", 0.3 * u) + clarao(360, 860, 560, 0.8) + P("jesus", 360, 1260, 2.6, t, { pose: [[0, "ora"], [0.7, "calma4"]], cara: [[0, "reza"], [0.6, "sereno"]], olhar: [[0, 0], [0.7, 0.8]] }), AREIA_ESCURA) + rajada(t, 7);
  }, { tr: "desliza", musica: "tenso", som: [[0, "sombra"], [0.7, "vento"]] }),
  M4(3, 3, "“Se és Filho de Deus,", (t, d) => {
    const u = ease(t / d), c = vem(t, d, 1, 1.08, 540, 780);
    return duna(c, t, "ouro", "", AREIA_ESCURA) + clarao(720, 480, 700, 1) + raios(720, 480, 1000, t, 24, 0.5) + `<circle cx="720" cy="480" r="120" fill="#fff6cf"/>` + fumaca(lerp(1500, 830, u), 760, 1.9, t, 0.85, -1) + multiplica("#5a4a90", 0.35 * u) + cam(c, clarao(400, 900, 460, 0.9) + P("jesus", 400, 1250, 2.35, t, { pose: "calma4", cara: "sereno", olhar: 0.5, cima: [[0, 0.8], [d * 0.6, 0.2]] }));
  }, { tr: "funde", som: [[0.2, "sombra"]] }),
  M4(3, 3, "manda que estas pedras", (t, d) => {
    const c = [lerp(330, 760, ease(t / d)), 860, 1.12];
    return duna(c, t, "tarde", [[-60, 1090, 1.5], [210, 1010, 1.1], [420, 1120, 1.9], [700, 1030, 1.3], [880, 1150, 1.8], [1160, 1050, 1.4], [1380, 1160, 1.7], [30, 1250, 1.8], [560, 1290, 1.9], [1080, 1300, 1.8]].map(([x, y, s]) => areiaPedra4(x, y, s)).join("") + op(0.7, `<path d="M-300 1330 Q${n1(200 + t * 260)} 960 ${n1(620 + t * 260)} 1090 Q${n1(760 + t * 260)} 1160 ${n1(560 + t * 260)} 1210 Q300 1230 -300 1420Z" fill="#17142c"/>`) + fumaca(200 + t * 260, 950, 1, t, 0.6, 0.6), AREIA_ESCURA) + rajada(t, 5);
  }, { som: [[0.2, "batida"], [0.7, "sombra"]] }),
  M4(3, 3, "se transformem em pães.”", (t, d) => {
    const c = vem(t, d, 1.02, 1.1, 540, 790), e = (i) => ease((t - 0.2 - i * 0.14) / 0.5) * (1 - ease((t - d * 0.82) / 0.3));
    return duna(c, t, "tarde", fumaca(720, 1160, 2, t, 0.75) + [[560, 1010, 1.1], [790, 960, 1.25], [980, 1060, 1.1], [690, 1150, 1.35], [930, 1200, 1.25]].map(([x, y, s], i) => clarao(x, y, 190 * e(i), 0.6) + g(x, y, s, op(1 - e(i), pedraPao()) + op(e(i), paoGrande()))).join("") + multiplica("#5a4a90", 0.2) + clarao(250, 900, 460, 0.8) + P("jesus", 250, 1270, 2.5, t, { dir: -1, pose: "calma4", cara: [[0, "sereno"], [d * 0.45, "reza"]], olhar: 0.2, cima: 0.4 }), AREIA_ESCURA);
  }, { tr: "funde", som: [[0.25, "sombra"]] }),

  M4(4, 4, "Jesus respondeu: “Está escrito:", (t, d) => {
    const c = vem(t, d, 1, 1.12, 540, 780), a = Math.min(1, pop(t, 0.5, 0.6)), f = ease(t / d);
    return duna(c, t, "ouro", sombra(lerp(1000, 1400, f), 1140, 1.4 - 0.5 * f, t, 0.8 * (1 - f)) + clarao(540, 760, 860, 0.95) + raios(540, 700, 1100, t, 24, 0.35) + g(540, 375, 0.92, rolo(t - 0.4, 1, a, 5)) + P("jesus", 540, 1250, 2.6, t, { pose: [[0, "calma4"], [0.35, "ergue"]], fala: 1, cara: "sereno", olhar: 0.1, cima: [[0, 0], [0.4, 0.3]] }), AREIA);
  }, { tr: "luz", musica: "gloria", som: [[0.5, "coro"]] }),
  M4(4, 4, "Não só de pão vive o homem,", (t, d) => {
    const c = vem(t, d, 1.02, 1.1, 540, 820);
    return colinas(c, t, "dia") + cam(c, g(130, 1180, 1, `<path d="M-190 0 V-180 Q0 -420 190 -180 V0Z" fill="#c98f62"/><path d="M-90 0 V-110 Q0 -220 90 -110 V0Z" fill="#4a2f1d"/>${g(0, -10, 1.3, chama(t))}`) + P("homem", 450, 1240, 2.2, t, { pose: "reparte4", cara: "feliz", olhar: 0.6, mao: g(0, -6, 0.9, pao()) }) + g(470, 1090, 1, mesa(240, g(-150, -40, 1.5, pao()) + g(-30, -52, 1.1, paoGrande()))) + P("menino", 850, 1250, 2.2, t, { dir: -1, pose: [[0, "maos"], [0.7, "oferece"]], cara: [[0, "feliz"], [0.8, "riso"]], olhar: 0.6, cima: 0.2 }) + g(1010, 1290, 1.2, gato4(t, 2)));
  }, { tr: "desliza", som: [[0.5, "risada"]] }),
  M4(4, 4, "mas de toda palavra", (t, d) => {
    const c = vem(t, d, 1.02, 1.12, 540, 800), a = Math.min(1, pop(t, 0.05, 0.6));
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 900, 720, 0.95) + P("idoso", 290, 1190, 2.2, t, { pose: "oferece", cara: "feliz", fala: 1, olhar: 0.6, cima: -0.4 }) + P("menina", 800, 1210, 2.2, t, { dir: -1, pose: "maos", cara: [[0, "surpresa"], [0.9, "riso"]], olhar: 0.6, cima: -0.4 }) + P("menino2", 990, 1260, 2, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.6, cima: -0.3, k: 3 }) + g(560, 1040, 0.98, rolo(t, 1, a, 5)) + faiscas(560, 1000, t, 0.4, 14, 320));
  }, { tr: "luz", som: [[0.2, "estouro"]] }),
  M4(4, 4, "que sai da boca de Deus.”", (t, d) => {
    const c = vem(t, d, 1.08, 1, 540, 780);
    return colinas(c, t, "ouro") + clarao(540, 60, 1200, 1) + raios(540, 20, 1700, t, 30, 0.6) + feixe(540, -500, 540, 1300, 130, 520, 0.75) + cam(c, simbolos(t, 540, 150, 40, 900, 950) + vezes(16, (i) => { const x = -520 + i * 145, h = 190 * sai((t - 0.1 - i * 0.03) / 1); return `<path d="M${x} 1190 Q${n1(x + S(t * 2 + i) * 10)} ${n1(1190 - h * 0.6)} ${n1(x + S(t * 2 + i) * 16)} ${n1(1190 - h)}" stroke="#d9a03a" stroke-width="11" fill="none"/>${g(x + S(t * 2 + i) * 16, 1190 - h, 1, `<ellipse cy="-24" rx="16" ry="42" fill="#f0c050"/>`)}`; }) + [["mulher", 200, 1240], ["homem2", 430, 1270], ["idosa", 680, 1270], ["pastor", 900, 1240], ["homem", -140, 1240], ["mulher2", 1250, 1240]].map(([p, x, y], i) => P(p, x, y, 1.8, t, { dir: x < 540 ? 1 : -1, pose: ["ora", "maos", "peito", "ora"][i % 4], cara: i % 2 ? "feliz" : "reza", olhar: 0.2, cima: 1, k: i * 2 })).join(""));
  }, { tr: "luz", som: [[0.1, "coro"]] }),

  M4(5, 5, "Então o diabo o levou à cidade santa", (t, d) => {
    const u = ease(t / d), c = [lerp(480, 600, u), 780, lerp(1, 1.08, u)];
    return jeru(c, t, "tarde", clarao(560, 860, 620, 0.8) + g(560, 1100, 1.15, temploAlto()) + `<path d="M-1200 1160 Q540 1120 2400 1170 V2400 H-1200Z" fill="#c9a56a"/>` + P("jesus", 250, 1290, 2.2, t, { anda: t < d * 0.7 ? "anda" : 0, pose: t < d * 0.7 ? undefined : "calma4", cara: "sereno", olhar: 0.6, cima: 0.3 })) + fumaca(lerp(1200, 860, u), 560, 1.7, t, 0.85, -0.8) + fumaca(lerp(1400, 1010, u), 760, 1.4, t + 3, 0.7, -0.8) + multiplica("#6a5aa0", 0.3 * u) + letreiro("Jerusalém", 540, 300, 110, t, 0.3, OURO);
  }, { tr: "funde", musica: "tenso", som: [[0, "vento"], [0.8, "sombra"]] }),
  M4(5, 5, "e o colocou na parte mais alta do templo,", (t, d) => {
    const u = ease(t / (d * 0.85)), y = lerp(-600, 60, u);
    return ceu("tarde") + nuvem(80 + t * 14, 420, 1.1) + nuvem(860 - t * 14, 330, 0.9) + `<g transform="translate(0 ${n1(y)})"><rect x="-1400" y="900" width="3900" height="2600" fill="#fbf1d8"/>${vezes(20, (i) => `<rect x="${-1300 + i * 190}" y="960" width="60" height="2500" fill="#e9d9b2"/>`)}<rect x="-1400" y="880" width="3900" height="60" fill="${OURO}"/><rect x="-1400" y="770" width="3900" height="120" fill="#ead3a0"/>${vezes(22, (i) => `<rect x="${-1400 + i * 178}" y="712" width="104" height="66" fill="#ead3a0"/><rect x="${-1408 + i * 178}" y="702" width="120" height="18" rx="6" fill="${OURO}"/>`)}</g>` + `<g transform="translate(0 ${n1(y)})">${sombra(800, 750, 1.15, t, 0.85)}${clarao(400, 560, 420, 0.9)}${P("jesus", 400, 800, 1.85, t, { pose: "calma4", cara: "sereno", olhar: 0.5 })}<rect x="-1400" y="770" width="3900" height="120" fill="#ead3a0"/>${vezes(22, (i) => `<rect x="${-1400 + i * 178}" y="712" width="104" height="66" fill="#ead3a0"/><rect x="${-1408 + i * 178}" y="702" width="120" height="18" rx="6" fill="${OURO}"/>`)}<rect x="-1400" y="880" width="3900" height="30" fill="${OURO}"/></g>` + bando(-60 + t * 60, lerp(760, 420, u), t, 5, "#fff") + rajada(t, 5);
  }, { tr: "sobe", som: [[0, "vento"], [1.1, "passaros"]] }),
  M4(6, 6, "e lhe disse: “Se és Filho de Deus,", (t, d) => {
    const c = vem(t, d, 1.02, 1.12, 540, 780), u = ease(t / d);
    return terraco4(c, t, "tarde", sombra(lerp(900, 790, u), 1230, 1.7, t, 0.9) + multiplica("#5a4a90", 0.3) + clarao(330, 880, 560, 0.9) + P("jesus", 330, 1260, 2.45, t, { pose: "calma4", cara: "sereno", olhar: [[0, 0.7], [d * 0.6, 0]], cima: 0.1 }));
  }, { som: [[0.2, "sombra"]] }),
  M4(6, 6, "atira-te daqui para baixo,", (t, d) => {
    const c = vem(t, d, 1.1, 1.02, 540, 800), u = ease((t - 0.2) / 1);
    return terraco4(c, t, "tarde", op(0.85, sombra(860, 1080, 1.6, t, 0.9) + fumaca(980, lerp(900, 1010, u), 1.2, t, 0.8, 1.2)) + multiplica("#5a4a90", 0.3) + clarao(420, 860, 660, 1) + raios(420, 840, 760, t, 20, 0.3) + P("jesus", 420, 1270, 2.75, t, { dir: -1, pose: [[0, "calma4"], [0.7, "peito"]], cara: [[0, "sereno"], [0.7, "reza"]], olhar: 0.2, cima: 0.3 })) + rajada(t, 9);
  }, { tr: "funde", som: [[0.1, "vento"], [0.6, "sombra"]] }),
  M4(6, 6, "porque está escrito:", (t, d) => {
    const c = vem(t, d, 1, 1.12, 540, 760), a = Math.min(1, pop(t, 0.1, 0.5));
    return ret("#1d1838") + clarao(540, 700, 640, 0.35) + cam(c, sombra(540, 1220, 2.6, t, 1) + op(0.75, g(540, 740, 1.5, rolo(t * 1.4, 1, a, 6))) + fumaca(300, 1080, 1.5, t + 1, 0.85) + fumaca(800, 1080, 1.5, t + 4, 0.85) + fumaca(540, 1180, 1.6, t + 6, 0.8));
  }, { som: [[0.1, "sombra"]] }),
  M4(7, 6, "‘Ele mandou aos seus anjos", (t, d) => {
    const c = vem(t, d, 1.12, 1, 540, 760);
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 200, 1100, 1) + raios(540, 120, 1500, t, 30, 0.5) + cam(c, [[540, 700, 1.05, 0], [300, 760, 1.15, 1], [780, 760, 1.15, 1], [80, 870, 1.3, 2], [1000, 870, 1.3, 2], [-190, 960, 1.4, 3], [1270, 960, 1.4, 3]].map(([x, y, s, k], i) => nuvem(x - 90, y + 40, s * 0.9, 0.95) + anjo(x, y + 40 * (1 - sai((t - k * 0.12) / 0.5)), s, t, { dir: x < 540 ? 1 : -1, pose: "ora", cara: i % 2 ? "feliz" : "reza", olhar: 0.3, k: i * 1.3 })).join("") + anjo(330, 1230, 1.85, t, { pose: [[0, "ora"], [0.8, "peito"]], cara: "feliz", olhar: 0.4, k: 4 }) + anjo(750, 1230, 1.85, t, { dir: -1, pose: [[0, "ora"], [0.9, "peito"]], cara: "feliz", olhar: 0.4, k: 6 }) + vezes(7, (i) => nuvem(-500 + i * 300 + S(t + i) * 14, 1230 + (i % 2) * 40, 1.5)));
  }, { tr: "luz", musica: "sereno", som: [[0, "coro"]] }),
  M4(7, 6, "que cuidem de ti,", (t, d) => {
    const c = vem(t, d, 1.02, 1.1, 560, 800);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(420, 780, 640, 0.95) + anjo(330, 1200, 2.3, t, { pose: "ora", cara: "feliz", olhar: 0.6, cima: -0.5 }) + `<g transform="translate(-62 0)"><rect x="520" y="1050" width="560" height="150" rx="34" fill="#8a5a34"/><rect x="540" y="1010" width="520" height="80" rx="34" fill="#f3e6cc"/>` + g(690, 985, 2, `<g transform="rotate(90)">${boneco({ tipo: "menino", pose: "parado", cara: "dorme", voa: 1 }, t)}</g>`) + `<path d="M600 1080 Q590 ${n1(900 + S(t * 2) * 8)} 740 ${n1(880 + S(t * 2) * 8)} Q860 ${n1(880 + S(t * 2) * 6)} 890 930 L900 1080Z" fill="#6f8fc0"/><path d="M850 ${n1(884 + S(t * 2) * 6)} Q880 900 890 930 L900 1080 H862 Q868 960 836 ${n1(882 + S(t * 2) * 6)}Z" fill="#fff" opacity=".5"/></g>` + g(600, 1300, 1.05, gato4(t, 1, { dorme: 1 })));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  M4(7, 6, "e eles te levarão nas palmas das mãos,", (t, d) => {
    const c = vem(t, d, 1, 1.1, 540, 780), v = S(t * 2) * 14;
    return cam(c, ceu("dia"), 0.08) + cam(c, nuvem(60 + t * 40, 420, 1.1) + nuvem(800 + t * 40, 330, 0.9), 0.3) + clarao(540, 640, 900, 0.9) + cam(c, vezes(7, (i) => nuvem(-460 + i * 320 - t * 50, 1200 + (i % 2) * 40, 1.5)) + anjo(540, 1240 + v, 2.7, t, { pose: "oferta4", cara: "feliz", olhar: 0, cima: -0.7 }) + g(540, 915 + v, 1.15, `<path d="M-120 0 Q-112 72 0 76 Q112 72 120 0Z" fill="#a8743f"/><path d="M-116 10 q56 24 116 14 t112 -14 M-100 36 q50 20 100 12 t96 -12" stroke="#7d5230" stroke-width="8" fill="none"/>${[-62, 0, 62].map((x, i) => g(x, -8 + S(t * 7 + i * 2) * 5, 0.8, `<circle r="34" fill="${["#ffe9ae", "#fff", "#ffd9a0"][i]}"/><circle cx="-10" cy="-6" r="5" fill="${TINTA}"/><circle cx="12" cy="-6" r="5" fill="${TINTA}"/><path d="M-8 4 h16 l-8 ${n1(12 + Math.max(0, S(t * 9 + i)) * 10)}Z" fill="#e59a2e"/>`)).join("")}`)) + bando(200 + t * 140, 420, t, 3, "#fff");
  }, { tr: "luz", som: [[0.3, "passaros"], [0.9, "vento"]] }),
  M4(7, 6, "para que o teu pé não tropece", (t, d) => {
    const x = 300 + t * 85, c = [x + 220, 790, 1.04], u = ease((t - 0.35) / 0.8);
    return colinas(c, t, "ouro") + cam(c, `<path d="M-900 1170 Q540 1130 2400 1170 V1340 Q540 1300 -900 1340Z" fill="#efd9a0"/>` + vezes(5, (i) => g(-100 + i * 330, 1165, 0.8, flor(t, i, FOLHAS[i % 3]))) + anjo(lerp(790, 860, u), 1200, 2, t, { dir: 1, pose: "oferece", cara: "feliz", olhar: 0.5, cima: -0.7 }) + clarao(900, 640, 420, 0.3) + g(lerp(690, 960, u), 1290 - S(u * PI) * 50, 1.1, pedraPao(), u * 150) + P("idosa", x, 1260, 2.2, t, { anda: "anda", cara: "feliz", olhar: 0.4, cima: -0.2, k: 2 }) + g(x + 112, 1050, 1, `<path d="M0 -20 V240" stroke="#8a5a34" stroke-width="15" stroke-linecap="round"/>`, S(t * 5) * 5));
  }, { som: [[0.2, "passos"], [0.6, "batida"]] }),
  M4(7, 6, "em pedra alguma.’”", (t, d) => {
    const c = vem(t, d, 1.16, 1.02, 540, 760);
    return terraco4(c, t, "tarde", sombra(130, 1160, 1.5, t, 0.85) + sombra(1000, 1160, 1.7, t + 2, 0.85) + multiplica("#5a4a90", 0.34) + clarao(540, 820, 520, 1) + P("jesus", 540, 1270, 2.65, t, { pose: "calma4", cara: "sereno", olhar: [[0, -0.4], [0.8, 0.5]], cima: 0.1 }));
  }, { tr: "funde", som: [[0.1, "sombra"]] }),

  M4(8, 7, "Jesus lhe disse: “Também está escrito:", (t, d) => {
    const c = vem(t, d, 1, 1.12, 500, 780), f = ease(t / d);
    return terraco4(c, t, "madrugada", sombra(lerp(860, 1160, f), 1200, 1.7 - 0.5 * f, t, 0.9 - 0.4 * f) + clarao(400, 820, 820 * (0.5 + 0.5 * f), 1) + raios(400, 800, 1000 * f, t, 24, 0.4) + P("jesus", 400, 1265, 2.65, t, { pose: [[0, "calma4"], [0.35, "firme4"]], fala: 1, cara: "sereno", olhar: 0.8 }));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  M4(8, 7, "Não tentarás o Senhor teu Deus.”", (t, d) => {
    const c = vem(t, d, 1.3, 1, 540, 780), u = ease((t - 0.3) / 1);
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 420, 1100, 1) + raios(540, 420, 1500, t, 30, 0.55) + cam(c, vezes(9, (i) => g(-620 + i * 290, 1190 + (i % 2) * 30, 0.8, casa(190, 200 + (i % 3) * 50, ["#e8cfa6", "#f1dcb8", "#dfc297"][i % 3]))) + g(540, 1190, 1.42, temploAlto()) + clarao(540, 420, 260, 0.6) + P("jesus", 540, 556, 0.85, t, { pose: "apontaAlto", fala: 1, cara: "sereno", cima: 0.3 }) + `<rect x="290" y="516" width="500" height="54" fill="#ead3a0"/>${vezes(6, (i) => `<rect x="${290 + i * 90}" y="494" width="50" height="26" fill="#ead3a0"/>`)}<rect x="270" y="550" width="540" height="34" fill="${OURO}"/>` + fumaca(lerp(760, 1700, u), lerp(480, 200, u), 0.8 - 0.4 * u, t * 1.6, 1 - 0.7 * u, 1.5) + P("menina", 170, 1330, 1.8, t, { pose: "acena", cara: "riso", olhar: 0.4, cima: 0.8 }) + P("homem", 930, 1330, 1.75, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.4, cima: 0.8 })) + bando(200 + t * 160, 420, t, 4, "#fff");
  }, { tr: "luz", som: [[0.3, "explosao"], [0.6, "coro"]] }),

  M4(9, 8, "O diabo o levou ainda a um monte muito alto", (t, d) => {
    const u = ease(t / d), y = lerp(-900, 60, u);
    return ceu("madrugada") + estrelas(t, 50, 800) + `<g transform="translate(0 ${n1(y)})">` + `<path d="M-900 2500 L120 1120 Q260 960 330 900 H750 Q820 960 960 1120 L2000 2500Z" fill="#6d5a6e"/><path d="M330 900 H750 Q820 960 960 1120 L1200 1440 Q900 1300 760 1160 Q560 1100 400 1150 Q240 1240 -90 1400 L120 1120 Q260 960 330 900Z" fill="#a890a0"/><path d="M330 900 H750 L800 950 Q540 990 282 950Z" fill="#fff" opacity=".8"/>` + sombra(690, 900, 1, t, 0.88) + clarao(450, 700, 360, 0.9) + P("jesus", 450, 912, 1.5, t, { pose: "calma4", cara: "sereno", olhar: 0.5 }) + vezes(14, (i) => nuvem(-460 + (i % 7) * 300 + S(t * 0.6 + i) * 30, 1240 + Math.floor(i / 7) * 330 + (i % 3) * 60, 1.4, 0.9, "#d9cfe6")) + "</g>" + rajada(t, 8);
  }, { tr: "sobe", musica: "tenso", som: [[0, "vento"], [1.2, "sombra"]] }),
  M4(9, 8, "e lhe mostrou todos os reinos do mundo", (t, d) => {
    const c = vem(t, d, 1, 1.05, 540, 780), e = (i) => pop(t, 0.2 + i * 0.26, 0.5), l = [[200, 440, 1.02, piramides], [860, 470, 1.02, romano], [560, 600, 0.9, zigurate], [880, 830, 0.9, palacio4], [-190, 700, 1, palacio4], [1260, 640, 1, piramides]];
    return ret("#221c40") + estrelas(t, 40, 700) + cam(c, sombra(700, 1250, 2.9, t, 0.85) + l.map(([x, y, s, q], i) => { const z = e(i); return z <= 0 ? "" : g(x, y + S(t * 2 + i) * 8, s * z, `<circle r="176" cy="-50" fill="#f0c98a"/><circle r="176" cy="-50" fill="none" stroke="#5a4a7a" stroke-width="16"/>${g(0, 40, 0.68, q)}`); }).join("") + `<path d="M-900 1200 Q300 1150 700 1190 T2400 1210 V2400 H-900Z" fill="#5d4c66"/>` + clarao(230, 950, 420, 0.9) + P("jesus", 250, 1290, 2.1, t, { pose: "calma4", cara: "sereno", olhar: 0.5, cima: 0.5 }));
  }, { tr: "funde", som: [[0.2, "estouro"], [0.5, "estouro"], [0.8, "estouro"]] }),
  M4(9, 8, "e a glória deles.", (t, d) => {
    const c = [lerp(420, 700, t / d), 780, 1.06];
    return ret("#3a2f58") + cam(c, `<rect x="-900" y="-300" width="3200" height="1450" fill="#5b4a80"/>${vezes(9, (i) => `<rect x="${-560 + i * 300}" y="-300" width="80" height="1450" fill="#7a66a4"/><path d="M${-560 + i * 300 + 110} -60 V${n1(420 + S(t * 2 + i) * 16)} l45 -50 l45 50 V-60Z" fill="${i % 2 ? "#a8323f" : "#c98a2a"}"/>`)}`, 0.7) + cam(c, `<rect x="-900" y="1120" width="3200" height="1300" fill="#8a3a44"/>` + clarao(620, 800, 620, 0.55) + g(620, 1140, 1.5, trono) + [[200, 1170], [1040, 1170], [-140, 1170], [1370, 1170]].map(([x, y], k) => g(x, y, 1, `<path d="M-120 0 Q-60 -150 0 -160 Q60 -150 120 0Z" fill="${OURO}"/>${vezes(9, (i) => g(-90 + i * 22, -22 - (i % 3) * 38, 0.9, moeda4))}`) + g(x, y - 190 + S(t * 3 + k) * 6, 0.85, coroa4())).join("")) + vezes(16, (i) => estrelinha(60 + sem(i) * 960, 300 + sem(i + 5) * 700, 0.6 + 0.6 * S(t * 4 + i), t * 70)) + fumaca(120, 1240, 1.4, t, 0.8) + fumaca(980, 1240, 1.4, t + 3, 0.8);
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  M4(10, 9, "E lhe disse: “Eu te darei", (t, d) => {
    const c = vem(t, d, 1.02, 1.1, 540, 780), u = ease(t / d);
    return cume(c, t, "tarde", { u: () => 1, larg: 1.1, quem: op(0.85, fumaca(700, 1010, 1.7, t, 0.9) + fumaca(880, 940, 1.7, t + 3, 0.9)) + [[640, 880, 1.2, coroa4()], [860, 760, 1.4, coroa4()], [1010, 930, 1.1, coroa4()]].map(([x, y, s, q], i) => g(x - 40 * u, y + S(t * 3 + i) * 10, s, q, S(t * 2 + i) * 6)).join("") + multiplica("#5a4a90", 0.32) + clarao(280, 900, 480, 0.9) + P("jesus", 280, 1225, 2.3, t, { pose: "calma4", cara: "sereno", olhar: [[0, 0.7], [d * 0.6, -0.3]] }) });
  }, { som: [[0.2, "sombra"]] }),
  M4(10, 9, "tudo isto, se te ajoelhares e me adorares.”", (t, d) => {
    const c = vem(t, d, 1.06, 1, 540, 780), u = ease(t / d);
    return ret("#453a78") + clarao(300, 900, 760, 0.55) + cam(c, op(0.55, clarao(760, 620, 620, 0.4)) + sombra(780, 1230, 1.6 + 1.7 * u, t, 1) + `<path d="M-900 1200 Q540 1160 2400 1210 V2400 H-900Z" fill="#3a3158"/>` + clarao(270, 940, 520, 1) + raios(270, 900, 560, t, 18, 0.35) + P("jesus", 270, 1260, 2.2, t, { pose: "calma4", cara: "sereno", olhar: 0.6, cima: 0.5 })) + rajada(t, 6);
  }, { tr: "funde", som: [[0.1, "sombra"], [0.9, "vento"]] }),
  M4(11, 10, "Então Jesus lhe disse:", (t, d) => {
    const c = vem(t, d, 1, 1.18, 540, 740);
    return cume(c, t, "madrugada", { larg: 1.2, quem: clarao(540, 700, 900, 0.95) + P("jesus", 540, 1480, 3.6, t, { pose: "calma4", fala: [[0, 0], [d * 0.5, 1]], cara: "sereno", olhar: 0.5, cima: 0 }) }) + fumaca(1010, 1080, 1.3, t, 0.75, 0.4);
  }, { tr: "luz" }),
  M4(11, 10, "“Vai-te, Satanás,", (t, d) => {
    const c = vem(t, d, 1, 1.1, 540, 780), u = ease((t - 0.3) / (d * 0.7));
    return cume(c, t, u > 0.6 ? "ouro" : "madrugada", { larg: 1.1, quem: clarao(320, 840, 700 + 500 * u, 1) + raios(320, 840, 1300 * u, t, 26, 0.5) + sombra(lerp(820, 1250, u), lerp(1190, 960, u), 1.9 - 1.2 * u, t * 1.6, 0.95 - 0.7 * u) + P("jesus", 320, 1230, 2.5, t, { pose: [[0, "calma4"], [0.12, "firme4"]], fala: 1, cara: "serio", olhar: 0.8 }) }) + rajada(t, 12);
  }, { musica: "gloria", som: [[0.2, "explosao"], [0.4, "vento"]] }),
  M4(11, 10, "porque está escrito:", (t, d) => {
    const c = vem(t, d, 1.02, 1.12, 540, 760), l = (x, k) => g(x, 860, 1.05, `<path d="M-170 300 V-120 Q-170 -270 0 -270 Q170 -270 170 -120 V300Z" fill="#b9b0a4"/><path d="M-146 280 V-116 Q-146 -246 0 -246 Q146 -246 146 -116 V280Z" fill="#d3cabd"/>${vezes(5, (i) => `<path d="M-100 ${-130 + i * 80} H${n1(-100 + cl(t * 500 - (i + k * 3) * 60, 0, 200 - (i % 2) * 50))}" stroke="${OURO2}" stroke-width="18" stroke-linecap="round"/>`)}`);
    return cume(c, t, "ouro", { larg: 1.2, quem: clarao(540, 800, 900, 1) + raios(540, 760, 1200, t, 26, 0.45) + l(355, 0) + l(725, 1) }) + faiscas(540, 800, t, 0.3, 18, 420);
  }, { tr: "luz", som: [[0.2, "batida"], [0.5, "coro"]] }),
  M4(11, 10, "Adorarás o Senhor teu Deus,", (t, d) => {
    const c = vem(t, d, 1.02, 1.1, 540, 800);
    return ceu("ouro") + clarao(540, 100, 1200, 1) + raios(540, 60, 1600, t, 30, 0.55) + feixe(540, -500, 540, 1300, 130, 460, 0.7) + cam(c, monte(1000, 40, 1, "#a9b46a") + `<path d="M-1200 1140 Q540 1090 2300 1140 V2400 H-1200Z" fill="#8fa552"/>` + [["homem", 200, 1240, 2.1], ["mulher", 440, 1250, 2.05], ["menina", 650, 1260, 2.1], ["idosa", 880, 1240, 2.05], ["idoso", -110, 1240, 2], ["homem2", 1200, 1240, 2]].map(([p, x, y, s], i) => P(p, x, y, s, t, { dir: x < 540 ? 1 : -1, ajoelha: [[0.1 + i * 0.07, 0], [0.7 + i * 0.07, 1]], pose: "ora", cara: [[0, "feliz"], [0.9 + i * 0.1, "reza"]], olhar: 0.3, cima: 0.9, k: i * 2 })).join("") + vezes(6, (i) => g(-340 + i * 340, 1370, 0.9, flor(t, i, FOLHAS[i % 3]))));
  }, { tr: "funde", som: [[0.1, "coro"]] }),
  M4(11, 10, "e só a ele servirás.”", (t, d) => {
    const c = vem(t, d, 1.12, 1, 540, 780), u = (i) => ease((t - 0.15 - i * 0.1) / 0.7);
    return cume(c, t, "ouro", { u: (i) => 1 - 0.8 * u(i), chao: "#d9bf74", larg: 1.1, quem: clarao(540, 760, 1000, 1) + raios(540, 740, 1300, t, 28, 0.45) + P("jesus", 540, 1240, 2.7, t, { pose: [[0, "ora"], [0.7, "abre"]], fala: 1, cara: "feliz", cima: 0.6 }) }) + bando(180 + t * 170, 400, t, 6, "#fff");
  }, { som: [[0.3, "vento"], [0.7, "passaros"]] }),

  M4(12, 11, "Então o diabo o deixou.", (t, d) => {
    const u = ease((t - 0.15) / (d * 0.8)), c = vem(t, d, 1.06, 1, 540, 800), sx = 200, sy = lerp(1050, 620, u);
    return ceu("madrugada") + op(u, ceu("ouro")) + clarao(sx, sy, 600 + 400 * u, 1) + `<circle cx="${sx}" cy="${n1(sy)}" r="100" fill="#fff6cf"/>` + raios(sx, sy, 1700 * u, t, 26, 0.5) + cam(c, `<path d="M-900 1040 Q200 960 1000 1050 T2400 1020 V2400 H-900Z" fill="#d9a878"/><path d="M-900 1170 Q300 1120 1100 1170 T2400 1150 V2400 H-900Z" fill="#e8c08c"/>` + fumaca(lerp(760, 1330, u), lerp(1020, 860, u), lerp(1, 0.12, u), t * 1.5, 0.9 * (1 - u * 0.8), 1.3) + clarao(430, 940, 420, 0.7) + P("jesus", 430, 1250, 2.3, t, { pose: [[0, "calma4"], [d * 0.6, "peito"]], cara: [[0, "sereno"], [d * 0.6, "feliz"]], olhar: 0.6 })) + rajada(t, 6);
  }, { tr: "funde", som: [[0, "vento"], [0.3, "sombra"]] }),
  M4(12, 11, "E eis que vieram os anjos", (t, d) => {
    const c = vem(t, d, 1.02, 1.08, 540, 780), e = (i) => sai((t - 0.1 - i * 0.18) / 0.9);
    return duna(c, t, "ouro", clarao(540, 300, 1100, 1) + raios(540, 160, 1500, t, 30, 0.5) + [[170, 1180, 1.75, -200, 100], [910, 1180, 1.75, 1300, 100], [330, 640, 1.05, 100, -100], [750, 640, 1.05, 980, -100], [-170, 1000, 1.5, -500, 200], [1250, 1000, 1.5, 1600, 200]].map(([x, y, s, a, b], i) => anjo(lerp(a, x, e(i % 3)), lerp(b, y, e(i % 3)), s, t, { dir: x < 540 ? 1 : -1, pose: "ora", cara: "feliz", olhar: 0.5, k: i * 1.7 })).join("") + clarao(540, 900, 380, 0.6) + P("jesus", 540, 1260, 2.1, t, { pose: "maos", cara: "feliz", cima: 0.9 }));
  }, { tr: "luz", som: [[0, "coro"], [0.5, "vento"]] }),
  M4(12, 11, "e o serviram.", (t, d) => {
    const c = vem(t, d, 1, 1.08, 540, 800);
    return duna(c, t, "ouro", clarao(540, 840, 760, 0.95) + g(-60, 1160, 1.5, palmeira(t)) + g(1150, 1160, 1.4, palmeira(t, 2)) + anjo(190, 1230, 1.95, t, { pose: "reparte4", cara: "feliz", olhar: 0.6, cima: -0.2, mao: g(6, -10, 0.85, jarro) }) + anjo(860, 1230, 1.95, t, { dir: -1, pose: "reparte4", cara: "feliz", olhar: 0.6, cima: -0.2, k: 2, mao: g(0, 4, 0.72, cestoD) }) + anjo(-190, 1200, 1.7, t, { pose: "ora", cara: "feliz", olhar: 0.6, k: 4 }) + anjo(1290, 1200, 1.7, t, { dir: -1, pose: "ora", cara: "reza", olhar: 0.6, k: 5 }) + P("jesus", 525, 1260, 2.3, t, { pose: "peito", cara: "riso", olhar: [[0, -0.5], [0.8, 0.6]] }) + g(730, 1340, 1.05, raposa(t)) + vezes(5, (i) => g(60 + i * 240, 1370, pop(t, 0.1 + i * 0.12, 0.5) * 0.8, broto(1, t, i))));
  }, { som: [[0.3, "agua"], [0.8, "passaros"]], pausa: 0.8 }),
];
