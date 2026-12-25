// inclui: 14-pecas.js
const horto = (c, t, o = {}) => getsemani(c, t, { semArvore: 1, ...o }) + luar(o.luar ?? 0.28);
const fogoLonge = (x, o = 0.55, r = 620) => clarao(x, 760, r, o);
const jovem = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { pose: "peito", cara: "surpresa", ...o, roupa: { tunica: "#f4efe4", manto: "#e2dac8", barba: 0, cabelo: "#6b3f22", faixa: "#e2dac8", pele: 0 } });
const praca = (c, t) => templo(c, t);
const chuvaDeFolhas = (t) => folhas(t, 9, "#6f8a90");

const planos = [
  V(1, 43, "Jesus ainda estava falando", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return horto(c, t) + cam(c, halo(560, 1225, 2.2) + ap("tiago", 110, 1220, 1.95, t, { pose: "maos", cara: "surpresa", olhar: [[0, 0.6], [0.9, 0.9]] }) + ap("pedro", 300, 1240, 2.05, t, { pose: "maos", cara: [[0, "triste"], [0.9, "surpresa"]], olhar: 0.8 }) + ap("joao", 880, 1225, 2, t, { dir: 1, pose: "maos", cara: [[0, "triste"], [0.7, "surpresa"]], olhar: [[0, -0.6], [0.7, 0.8]] }) + J(570, 1225, 2.2, t, { pose: "acolhe", fala: [[0, 1], [d - 0.5, 0]], cara: "serio", olhar: [[0, -0.5], [0.8, 0.7]] })) + fogoLonge(1500, 0.7 * ease(t / 1.2), 900);
  }, { tr: "funde", som: [[0.7, "passos"]] }),
  V(1, 43, "quando chegou Judas Iscariotes,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease(t / 0.9);
    return horto(c, t, { luar: 0.35, lua: [900, 560, 60] }) + cam(c, tropa(t, [[60, "t"], [300, ""], [800, ""], [1020, "t"]], 1130, 1.25, () => ({ anda: "anda", olhar: 0 })) + ap("judas", 540, lerp(1170, 1235, u), lerp(1.9, 2.25, u), t, { anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "abraca", cara: "triste", olhar: 0.3, cima: -0.4 })) + nome("Judas", 540, 360, t, 0.5);
  }, { som: [[0.1, "passos"], [0.6, "passos"]] }),
  V(1, 43, "um dos doze,", (t, d) => jardimPerto(t, 400) + luar(0.35) + fogoLonge(100, 0.4) + ap("judas", 540, 1480, lerp(3.2, 3.35, ease(t / d)), t, { pose: "peito", cara: "triste", olhar: [[0, 0.7], [0.7, 0.2]], cima: [[0, 0], [0.8, -0.8]], inclina: 4 }), { som: [[0.3, "sombra"]] }),
  V(1, 43, "e com ele uma grande multidão", (t, d) => {
    const c = chaves(t, [[0, 380, 780, 1], [d, 700, 780, 1.04]]);
    return horto(c, t) + cam(c, tropa(t, vezes2(9, (i) => [-420 + i * 230, i % 3 === 1 ? "t" : ""]), 1100, 1.35, () => ({ anda: "anda", olhar: 0.4 })) + tropa(t + 2, vezes2(8, (i) => [-380 + i * 260, i % 3 === 2 ? "t" : ""]), 1235, 1.75, () => ({ anda: "anda", olhar: 0.4 })));
  }, { som: [[0.1, "passos"], [0.7, "passos"], [1.3, "passos"]] }),
  V(1, 43, "armada de espadas e paus,", (t, d) => {
    const c = zum(t, d, 1.1, 1.02);
    return horto(c, t, { luar: 0.35 }) + cam(c, tropa(t, [[-300, "p"], [-60, "e"], [190, "p"], [440, "t"], [690, "e"], [930, "p"], [1170, "e"], [1400, "t"]], 1260, 2, () => ({ anda: "anda", olhar: 0.3 })));
  }, { som: [[0.3, "batida"], [0.8, "batida"]] }),
  V(1, 43, "enviada pelos chefes dos sacerdotes,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return conselho(c, t) + cam(c, chefe(0, 540, 1220, 2.2, t, { pose: [[0, "maos"], [0.5, "alto"]], fala: 1, olhar: 0.6 }) + chefe(1, 230, 1210, 1.95, t, { pose: "maos", olhar: 0.6 }) + chefe(3, 870, 1210, 1.95, t, { dir: -1, pose: "maos", olhar: 0.6 }) + chefe(2, -60, 1195, 1.85, t, { pose: "peito", olhar: 0.6 }) + chefe(4, 1160, 1195, 1.85, t, { dir: -1, pose: "peito", olhar: 0.6 }));
  }, { tr: "funde" }),
  V(1, 43, "pelos escribas e pelos anciãos.", (t, d) => {
    const c = chaves(t, [[0, 440, 780, 1.06], [d, 640, 780, 1.06]]);
    return conselho(c, t) + cam(c, [[2, 60], [6, 300], [5, 560], [1, 810], [4, 1060]].map(([k, x], i) => chefe(k, x, 1240 + (i % 2) * 20, 2.05, t, { dir: i < 2 ? 1 : -1, pose: ["escreve", "maos", "queixo", "peito", "maos"][i], olhar: 0.6, cara: i % 2 ? "firme" : "serio" })).join("") + g(200, 1010, 0.6, rolo(t, 1, 1, 5)));
  }),
  V(2, 44, "O traidor lhes tinha dado um sinal, dizendo:", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return horto(c, t, { luar: 0.4 }) + fogoLonge(540, 0.35) + cam(c, ap("judas", 420, 1240, 2.2, t, { pose: [[0, "maos"], [0.6, "peito"]], fala: [[0, 0], [0.8, 1]], cara: "triste", olhar: 0.6, cima: -0.2 }) + tropa(t, [[720, ""], [960, "t"], [1200, ""], [140, ""], [-120, "t"]], 1210, 1.9, (i) => ({ dir: i < 3 ? -1 : 1, olhar: 0.7 })));
  }, { tr: "funde" }),
  V(2, 44, "“Aquele a quem eu beijar, é esse.", (t, d) => jardimPerto(t, 640) + luar(0.42) + fogoLonge(1100, 0.45) + ap("judas", 430, 1460, 3, t, { pose: "peito", fala: [[0, 1], [d - 0.4, 0]], cara: "triste", olhar: [[0, 0.7], [1.2, -0.3]], cima: [[0, 0], [1.3, -0.7]] }) + guarda(0, 1010, 1440, 2.7, t, { dir: -1, pose: "queixo", olhar: 0.7 })),
  V(2, 44, "Prendei-o e levai-o com cuidado.”", (t, d) => {
    const u = ease((t - 0.3) / 0.8);
    return jardimPerto(t, 640) + luar(0.45) + fogoLonge(540, 0.6) + maozona(lerp(60, 330, u), 860, 14, 1.15, "#4c5248", PELE[1]) + maozona(lerp(1030, 760, u), 900, 168, 1.15, "#6a6f5a", PELE[2], { polegarBaixo: 1 }) + g(545, 880, 2.6, corda(t));
  }, { som: [[0.5, "sombra"]] }),
  V(3, 45, "Assim que chegou, foi logo até Jesus", (t, d) => {
    const c = zum(t, d, 1, 1.08), u = ease(t / (d * 0.8));
    return horto(c, t, { luar: 0.35 }) + cam(c, tropa(t, [[-330, ""], [-160, "t"], [20, ""]], 1140, 1.5, () => ({ anda: "anda", olhar: 0.7 })) + halo(800, 1225, 2.2, 0.85) + ap("joao", 1060, 1210, 1.85, t, { dir: -1, pose: "abraca", cara: "surpresa", olhar: 0.8 }) + J(800, 1225, 2.2, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7 }) + ap("judas", lerp(120, 470, u), 1235, 2.1, t, { anda: u < 0.97 ? "anda" : 0, pose: u < 0.97 ? undefined : "maos", cara: "triste", olhar: 0.6, cima: -0.3 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.6, "passos"], [1.1, "passos"]] }),
  V(3, 45, "e disse: “Deus te salve, Mestre!”", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return jardimPerto(t, 640) + luar(0.35) + cam(c, halo(760, 1360, 2.7, 0.8) + J(770, 1360, 2.7, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7, cima: -0.2 }) + ap("judas", 310, 1360, 2.5, t, { pose: [[0, "maos"], [0.5, "oferece"]], fala: [[0, 0], [0.5, 1]], cara: "triste", olhar: [[0, 0.6], [1.4, 0.2]], cima: [[0, 0.1], [1.4, -0.6]] }));
  }),
  V(3, 45, "E o beijou.", (t, d) => {
    const u = ease((t - 0.2) / 0.9), c = zum(t, d, 1, 1.06);
    return cam(c, ceu("noite"), 0.08) + estrelas(t, 60, 1000) + cam(c, clarao(540, 720, 760, 0.6) + `<circle cx="540" cy="720" r="360" fill="#fdf3d0"/>`) + cam(c, `<path d="M-900 1220 Q540 1170 2300 1220 V2400 H-900Z" fill="#141a38"/>` + recorte(ap("judas", lerp(300, 372, u), 1300, 2.25, t, { pose: "maos", tomba: 9 * u, cara: "triste" }) + P("jesus", 660, 1300, 2.4, t, { pose: "maos", roupa: { aureola: 0 } }), "#141a38") + `<circle cx="660" cy="${n1(1300 - 226 * 2.4)}" r="196" fill="none" stroke="${OURO}" stroke-width="11" opacity=".95"/>`) + chuvaDeFolhas(t);
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V(4, 46, "Então eles lançaram as mãos sobre Jesus", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.3) / 0.9);
    return horto(c, t, { luar: 0.35 }) + cam(c, halo(540, 1225, 2.3, 0.9) + tropa(t, [[-180, "t"], [1260, "t"]], 1200, 1.85, () => ({ olhar: 0 })) + J(540, 1225, 2.3, t, { pose: "maos", cara: "serio", olhar: 0 }) + guarda(2, lerp(40, 215, u), 1240, 2, t, { anda: u < 0.96 ? "anda" : 0, pose: u < 0.4 ? undefined : "estende", olhar: 0.7 }) + guarda(1, lerp(1040, 865, u), 1240, 2, t, { dir: -1, anda: u < 0.96 ? "anda" : 0, pose: u < 0.4 ? undefined : "estende", olhar: 0.7 }));
  }, { som: [[0.2, "passos"], [0.9, "batida"]] }),
  V(4, 46, "e o prenderam.", (t, d) => jardimPerto(t, 640) + luar(0.32) + clarao(540, 800, 760, 0.7) + preso(540, 1450, lerp(3.05, 3.2, ease(t / d)), t, { cara: "serio", olhar: 0, cima: [[0, -0.5], [0.8, 0.3]] }), { som: [[0.2, "sombra"]] }),
  V(5, 47, "Um dos que estavam ali puxou da espada,", (t, d) => {
    const c = zum(t, d, 1.04, 1.1, 540, 700), u = sai((t - 0.6) / 0.35);
    return horto(c, t, { luar: 0.4, lua: [540, 470, 150] }) + cam(c, clarao(540, 940, 560, 0.7) + tropa(t, [[-220, "t"], [1290, "t"]], 1200, 1.7, () => ({ cara: "surpresa", olhar: 0.6 })) + recorte(P("homem", 540, 1250, 2.2, t, { pose: [[0, "peito"], [0.6, "alto"]], mao: g(0, 0, 0.9, espada(1.2)) }), "#10163a")) + (u > 0 && u < 1 ? raios(745, 520, 260 * u, t, 12, 1 - u) : "") + estrelinha(760, 430, 1.9 * Math.max(0, S((t - 0.7) * 5)), t * 60);
  }, { som: [[0.6, "batida"]] }),
  V(5, 47, "feriu um servo do sumo sacerdote", (t, d) => {
    const u = cl(t / 0.55), c = zum(t, d, 1.02, 1.08);
    return horto(c, t, { luar: 0.35 }) + cam(c, guarda(2, 200, 1225, 1.95, t, { pose: "cobre", cara: "surpresa", olhar: 0.7 }) + ap("andre", 1000, 1220, 1.95, t, { dir: -1, pose: "cobre", cara: "surpresa", olhar: 0.7 }) + P("homem2", lerp(560, 590, ease(t / 0.5)), 1235, 2.15, t, { pose: [[0, "maos"], [0.25, "abre"], [0.9, "ouvido"]], cara: "surpresa", olhar: -0.5, tomba: 8 * S(cl(t / 1) * PI), roupa: { tunica: "#8a8f7a", manto: "#5a6070", barba: 0 } })) + op(1 - ease((t - 0.25) / 0.4), `<path d="M250 420 Q640 420 860 820" stroke="#fff" stroke-width="26" fill="none" stroke-linecap="round" stroke-dasharray="${n1(900 * u)} 1400"/>`);
  }, { som: [[0.1, "vento"], [0.4, "batida"]] }),
  V(5, 47, "e lhe cortou uma orelha.", (t, d) => {
    const u = ease(t / 0.5), c = zum(t, d, 1.02, 1.12, 540, 900);
    return getsemani([540, 960, 1.7], t, { semArvore: 1, semLua: 1 }) + luar(0.35) + cam(c, clarao(540, 960, 560, 0.5) + `<ellipse cx="560" cy="1120" rx="${n1(330 * u)}" ry="34" fill="#101736" opacity=".5"/>` + g(lerp(620, 440, u), lerp(420, 1090, u * u), 2.6, espada(1.2), lerp(20, 96, u) + (t > 0.5 ? S((t - 0.5) * 26) * 5 * Math.exp(-(t - 0.5) * 5) : 0)) + (t > 0.45 && t < 1.2 ? vezes(8, (i) => `<circle cx="${n1(560 + (i - 3.5) * 90 * (1 + (t - 0.45)))}" cy="${n1(1100 - 50 * S((t - 0.45) * 4))}" r="${n1(16 * (1.2 - t))}" fill="#8792b4"/>`) : "") + vezes(9, (i) => `<path d="M${120 + i * 105} 1190 q-8 -40 -24 -58 M${128 + i * 105} 1190 q4 -46 8 -70 M${136 + i * 105} 1190 q12 -34 34 -48" stroke="#5a7490" stroke-width="9" fill="none" stroke-linecap="round"/>`));
  }, { som: [[0.45, "batida"]] }),
  V(6, 48, "Jesus lhes disse:", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return horto(c, t) + cam(c, halo(540, 1230, 2.4, 0.9) + tropa(t, [[-190, "t"], [70, "e"], [1010, "p"], [1270, "t"]], 1200, 1.85, (i) => ({ dir: i < 2 ? 1 : -1, olhar: 0.7 })) + preso(540, 1230, 2.4, t, { fala: [[0, 0], [0.3, 1]], olhar: [[0, -0.6], [0.8, 0.6]] }));
  }, { tr: "funde" }),
  V(6, 48, "“Viestes prender-me com espadas e paus,", (t, d) => {
    const c = chaves(t, [[0, 420, 790, 1.08], [d, 660, 790, 1.08]]);
    return horto(c, t, { luar: 0.35 }) + cam(c, tropa(t, [[-90, "p"], [170, "e"], [440, "p"], [700, "t"], [950, "e"], [1210, "p"]], 1290, 2.15, (i) => ({ cara: [[0, "serio"], [0.6 + i * 0.12, "triste"]], olhar: [[0, 0.6], [0.8 + i * 0.1, -0.4]], cima: [[0, 0], [1 + i * 0.1, -0.5]] })));
  }, {}),
  V(6, 48, "como se eu fosse um ladrão?", (t, d) => jardimPerto(t, 640) + luar(0.3) + clarao(540, 780, 760, 0.65) + preso(540, 1480, lerp(3.25, 3.4, ease(t / d)), t, { fala: 1, cara: "triste", olhar: [[0, 0.5], [0.9, 0]], cima: 0.1 })),
  V(7, 49, "Todos os dias eu estava convosco,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return praca(c, t) + cam(c, clarao(540, 820, 560, 0.7) + multidao(t, [80, 270, 830, 1020, -120, 1210], 1215, 1.75, ["idoso", "mulher2", "homem", "idosa", "homem2", "mulher"], (i) => ({ dir: [1, 1, -1, -1, 1, -1][i], cara: i % 2 ? "riso" : "feliz", olhar: 0.7, pose: i % 3 ? "maos" : "peito" })) + J(550, 1235, 2.25, t, { pose: [[0, "maos"], [0.4, "acolhe"]], cara: "riso", olhar: S(t * 2.2) * 0.7 }));
  }, { tr: "luz", som: [[0.3, "passaros"]] }),
  V(7, 49, "ensinando no Templo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return praca([540, 740, 1.2], t) + cam(c, clarao(640, 800, 520, 0.7) + J(720, 1200, 2.35, t, { dir: -1, pose: "oferece", fala: 1, cara: "riso", olhar: 0.7 }) + multidao(t, [50, 220, 390], 1280, 1.8, ["menina", "menino2", "menino"], (i) => ({ ajoelha: 1, cara: "riso", olhar: 0.7, cima: 0.4, pose: "maos" })) + P("mulher", 1050, 1220, 1.9, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.6 }) + P("idoso", -120, 1210, 1.8, t, { pose: "maos", cara: "feliz", olhar: 0.7 }));
  }, { tr: "funde" }),
  V(7, 49, "e não me prendestes.", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return horto(c, t, { luar: 0.32 }) + cam(c, halo(400, 1300, 2.6, 0.8) + tropa(t, [[1230, "t"], [1000, ""]], 1290, 2.2, () => ({ dir: -1, cara: "triste", olhar: [[0, 0.7], [0.8, 0.1]], cima: [[0, 0], [0.8, -0.7]] })) + guarda(1, 760, 1310, 2.25, t, { dir: -1, pose: "maos", cara: "triste", olhar: [[0, 0.7], [0.9, 0]], cima: [[0, 0], [0.9, -0.8]] }) + preso(390, 1300, 2.6, t, { fala: [[0, 1], [d - 0.4, 0]], olhar: 0.7 }));
  }, { tr: "funde" }),
  V(8, 49, "Mas isto acontece para que", (t, d) => jardimPerto(t, 640) + luar(0.25) + feixe(540, -200, 540, 1400, 120, 560, 0.6 * ease(t / 0.8)) + clarao(540, 760, 820, 0.7) + preso(540, 1480, 3.25, t, { fala: 1, cara: "serio", cima: [[0, 0], [0.5, 0.8]] }), { tr: "luz" }),
  V(8, 49, "se cumpram as Escrituras.”", (t, d) => ret("#2c2a58") + clarao(540, 760, 1100, 1) + raios(540, 760, 1300, t, 28, 0.4) + g(540, 790, lerp(2, 2.12, t / d), rolo(t + 0.4, 1, lerp(0.4, 1, sai(t / 0.7)), 6)) + poeira(t, 26), { tr: "luz", som: [[0.3, "coro"]] }),
  V(9, 50, "Então os seus discípulos o abandonaram", (t, d) => {
    const c = zum(t, d, 1.1, 1), v = ease((t - 0.4) / 1.8) * 520;
    return horto(c, t, { luar: 0.38 }) + cam(c, ["andre", "tome", "tiago", "mateus", "joao", "filipe"].map((n, i) => { const l = i % 2 ? 1 : -1, x = 540 + l * (230 + (i >> 1) * 130 + v * (0.8 + (i >> 1) * 0.2)); return ap(n, x, 1150 + (i >> 1) * 20, 1.55, t, { dir: l, anda: "corre", cara: "surpresa", olhar: -0.8 }); }).join("") + halo(540, 1235, 2.2, 0.9) + preso(540, 1235, 2.2, t, { cara: "triste", olhar: S(t * 1.6) * 0.6 }));
  }, { tr: "funde", musica: "noite", som: [[0.4, "passos"], [1, "passos"]] }),
  V(9, 50, "e fugiram todos.", (t, d) => {
    const c = [540, 780, lerp(1.06, 1, t / d)], u = t / d;
    return horto(c, t, { semArvore: 0, luar: 0.42 }) + cam(c, [["pedro", 1], ["simao", -1], ["tadeu", 1], ["menor", -1], ["bartolomeu", 1]].map(([n, l], i) => { const s = lerp(1.15, 0.6, u) * (1 - i * 0.05); return ap(n, 540 + l * (90 + i * 60 + 430 * u), lerp(1210, 1100, u) + i * 8, s, t, { dir: l, anda: "corre", cara: "surpresa" }); }).join("") + clarao(540, 1050, 240, 0.5) + g(540, 1070, 1.5, lamparina(t, 0.35), -34)) + chuvaDeFolhas(t);
  }, { som: [[0.1, "passos"], [0.6, "passos"], [1.1, "vento"]] }),
  V(10, 51, "Um jovem o seguia,", (t, d) => {
    const u = t / d, c = [lerp(480, 580, u), 780, 1.03];
    return horto(c, t, { semArvore: 0 }) + cam(c, tropa(t, [[860 + u * 120, "t"], [1040 + u * 120, ""], [1230 + u * 120, "t"]], 1090, 1.15, () => ({ anda: "anda" })) + clarao(980 + u * 120, 900, 260, 0.5) + clarao(lerp(240, 400, u), 1000, 340, 0.45) + jovem(lerp(230, 400, u), 1235, 1.95, t, { anda: "anda", cara: "triste", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.2, "passos"], [0.9, "passos"]] }),
  V(10, 51, "coberto apenas com um lençol sobre o corpo nu.", (t, d) => jardimPerto(t, 640) + luar(0.36) + fogoLonge(1000, 0.4) + jovem(540, 1450, lerp(2.9, 3.05, ease(t / d)), t, { pose: [[0, "abraca"], [1.4, "peito"]], cara: "surpresa", olhar: [[0, 0.7], [1, -0.7], [1.8, 0.7]] }) + g(540, 1450, lerp(2.9, 3.05, ease(t / d)), `<path d="M-52 -128 Q0 -94 54 -130 M-40 -96 Q6 -70 48 -98 M-30 -60 Q8 -40 40 -62" stroke="#c9bfab" stroke-width="6" fill="none" stroke-linecap="round"/>`)),
  V(10, 51, "E o agarraram.", (t, d) => {
    const u = ease(t / 0.45);
    return getsemani([540, 900, 1.7], t, { semArvore: 1, semLua: 1 }) + luar(0.35) + clarao(540, 780, 620, 0.5) + g(780, 900, 1, `<path d="M-330 -60 Q-160 -150 40 -190 Q260 -230 1000 -260 V400 Q300 330 40 190 Q-140 100 -330 60Z" fill="#f4efe4"/><path d="M-250 -40 Q40 -90 420 -170 M-250 10 Q60 10 460 20 M-250 40 Q40 110 400 220" stroke="#cfc6b4" stroke-width="12" fill="none" stroke-linecap="round"/>`, S(t * 12) * 2) + maozona(lerp(60, 400, u), 890, 4, 1.35, "#4c5248", PELE[1]);
  }, { som: [[0.3, "batida"]] }),
  V(11, 52, "Mas ele largou o lençol", (t, d) => {
    const u = ease(t / (d * 0.75)), c = [540, 780, 1.04];
    return horto(c, t, { semArvore: 0, luar: 0.38 }) + cam(c, clarao(540, 900, 480, 0.55) + `<ellipse cx="540" cy="1085" rx="${n1(290 * u)}" ry="30" fill="#101736" opacity=".4"/>` + g(540 + S(u * 7) * 70, lerp(560, 1050, u), lerp(1.9, 1.7, u), lencol(t), S(u * 8) * 12 * (1 - u))) + chuvaDeFolhas(t);
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  V(11, 52, "e fugiu nu.", (t, d) => {
    const u = t / d, c = zum(t, d, 1.08, 1);
    return horto(c, t, { luar: 0.4 }) + cam(c, vezes(7, (i) => op(0.75 * cl(u * 9 - i), `<ellipse cx="${668 + i * 34}" cy="${1088 - i * 8 + (i % 2) * 18}" rx="${15 - i}" ry="${7 - i * 0.5}" fill="#0a0f28"/>`)) + g(930, 1030, 0.95, `<g transform="rotate(${n1(S(t * 13) * 3 * cl(2.2 - t * 1.3))})"><path d="M-160 20 Q-190 -70 -100 -110 Q-60 -190 20 -160 Q120 -180 130 -90 Q200 -40 150 24Z" fill="#3e5560"/><path d="M-90 -90 Q-40 -150 20 -130 M20 -60 Q70 -110 110 -70" stroke="#557280" stroke-width="12" fill="none" stroke-linecap="round"/></g>`) + clarao(380, 960, 420, 0.5) + g(380, 1060, 1.6, lencol(t)));
  }, { som: [[0.1, "passos"], [0.5, "passos"], [0.9, "vento"]] }),
];
