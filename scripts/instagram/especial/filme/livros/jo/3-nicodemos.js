// inclui: 3-pecas.js
const planos = [
  V3(1, 1, "Havia entre os fariseus", (t, d) => {
    const c = chaves(t, [[0, 420, 800, 1.12], [d, 600, 800, 1.04]]), l = [[-250, 1, 0], [-20, 0, 1], [230, 2, 2], [860, 3, 3], [1130, 1, 4], [1380, 4, 5]];
    return galeria(c, t, "tarde") + cam(c, l.map(([x, i, k]) => chefe(i, x, 1200, 2.05, t, { dir: x < 540 ? 1 : -1, pose: ["queixo", "maos", "peito", "conta3", "maos", "queixo"][k], fala: k === 3 || k === 0 ? 1 : 0, cara: ["sereno", "serio", "surpresa", "sereno", "feliz", "serio"][k], olhar: 0.6, k: k * 2 })).join("") + clarao(545, 860, 420, 0.7) + nico(545, 1225, 2.25, t, { pose: [[0, "maos"], [0.9, "queixo"]], cara: "sereno", olhar: [[0, -0.5], [0.7, -0.5], [1.1, 0.4]], cima: 0.4 }));
  }, { tr: "luz", som: [[0.3, "passos"]] }),
  V3(1, 1, "um homem chamado Nicodemos,", (t, d) => galeria([lerp(440, 520, t / d), 700, 1.5], t, "tarde") + clarao(540, 880, 700, 0.8) + nico(540, 1510, 3.3, t, { pose: [[0, "maos"], [0.8, "peito"]], cara: "feliz", olhar: [[0, -0.5], [0.6, 0]], cima: 0.1 }) + letreiro("Nicodemos", 540, 350, 150, t, 0.35, "#ffe9ae", 0.05), { som: [[0.3, "batida"]] }),
  V3(1, 1, "um dos chefes dos judeus.", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1.15], [d, 540, 790, 1]]);
    return galeria(c, t, "tarde") + cam(c, [[-190, 0], [120, 3], [960, 2], [1270, 1]].map(([x, i]) => chefe(i, x, 1170, 1.95, t, { dir: x < 540 ? 1 : -1, pose: "maos", cara: "feliz", olhar: 0.6, k: i * 3 })).join("") + clarao(540, 880, 520, 0.7) + nico(540, 1190, 2.3, t, { pose: "conta3", fala: 1, olhar: [[0, -0.5], [0.9, 0.5]] }) + g(540, 1270, 1.05, `<rect x="-330" y="-20" width="660" height="150" rx="14" fill="#8a5a34"/><rect x="-340" y="-34" width="680" height="30" rx="10" fill="#a8713f"/>`) + g(540, 1180, 0.8, rolo(t, 1, sai(t / 0.6), 5)));
  }, { som: [[0.2, "vento"]] }),
  V3(2, 2, "Ele foi de noite", (t, d) => {
    const x = lerp(250, 640, t / d), c = [540, 780, lerp(1.1, 1, t / d)];
    return vila(c, t, "noite") + sombraM("#5a5fa0", 0.35) + cam(c, clarao(x + 130, 980, 520, 0.85) + nico(x, 1230, 2.25, t, { anda: "anda", pose: "lampada", olhar: [[0, 0.6], [0.6, -0.7], [1.1, 0.6]], cara: "serio", mao: lanterna(t, 0.75) }));
  }, { tr: "funde", musica: "noite", som: [[0.2, "passos"], [0.9, "passos"]] }),
  V3(2, 2, "procurar Jesus e lhe disse:", (t, d) => {
    const c = chaves(t, [[0, 640, 790, 1.12], [d, 520, 790, 1.02]]), x = lerp(1180, 800, sai(t / (d * 0.6))), p = t > d * 0.55;
    return terraco(c, t) + luzVela(540, 1000, 760, t) + cam(c, J3(270, 1215, 2.3, t, { pose: [[0, "maos"], [d * 0.45, "bencao"]], cara: [[0, "feliz"], [d * 0.45, "riso"]], olhar: 0.7 }) + nico(x, 1215, 2.2, t, { dir: -1, anda: p ? 0 : "anda", pose: p ? "peito" : "lampada", cara: "feliz", olhar: 0.6, inclina: p ? 8 : 0, mao: p ? "" : lanterna(t, 0.7) }) + mesinha(t, 540, 1260, 0.95));
  }, { som: [[0.1, "passos"], [0.7, "passos"]] }),
  V3(3, 2, "“Rabi, sabemos que és um Mestre", (t, d) => {
    const c = chaves(t, [[0, 540, 790, 1], [d, 600, 790, 1.12]]);
    return terraco(c, t) + cam(c, sentados(t, { pose: "maos", olhar: 0.7 }, { fala: 1, pose: [[0, "peito"], [0.8, "conta3"]], cara: "feliz", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  V3(3, 2, "vindo da parte de Deus,", (t, d) => terraco([700, 650, 1.35], t) + clarao(540, 260, 700 * ease(t / d), 0.9) + feixe(540, -200, 540, 900, 60, 330, 0.55 * ease(t / 0.8)) + luzVela(300, 1250, 600, t) + nico(570, 1500, 3.4, t, { dir: -1, pose: [[0, "peito"], [0.5, "apontaAlto"]], fala: 1, cara: "feliz", olhar: 0.5, cima: [[0, 0], [0.6, 0.9]] }), { som: [[0.4, "coro"]] }),
  V3(4, 2, "porque ninguém pode fazer", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.02], [d, 580, 800, 1.1]]);
    return terraco(c, t) + cam(c, sentados(t, { olhar: 0.7 }, { fala: 1, pose: "nega", cara: "surpresa", olhar: 0.7, cima: 0.2 }));
  }),
  V3(4, 2, "estes milagres que tu fazes,", (t, d) => {
    const m = t < d * 0.5, v = m ? t : t - d * 0.5, c = [540, 790, 1.06];
    return m ? campo(c, t, "dia") + cam(c, clarao(560, 900, 560, 0.8) + ["mulher2", "menino"].map((n, i) => P(n, 1130 + i * 220, 1220, 2, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6 })).join("") + J3(330, 1220, 2.3, t, { pose: "segue3", olhar: 0.7 }) + P("homem2", 780, 1220 - 60 * sai(v / 0.4) * S(cl(v / 0.7) * PI), 2.1, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.5, cima: 0.4 }) + g(980, 1290, 1.3, `<path d="M-80 0 L70 -46 M-80 -40 L70 -6" stroke="#8a5a34" stroke-width="16" stroke-linecap="round"/>`)) + faiscas(780, 800, v, 0.2, 18, 360)
      : campo(c, t, "ouro") + cam(c, clarao(560, 900, 560, 0.8) + J3(380, 1225, 2.4, t, { pose: "bencao", olhar: 0.7, cima: -0.3 }) + P("menina", 760, 1230, 2.7, t, { dir: -1, pose: [[0, "tapa3"], [d * 0.5 + 0.3, "alegria"]], cara: [[0, "surpresa"], [d * 0.5 + 0.3, "riso"]], cima: 0.6, olhar: 0.5 }) + P("mulher", 1020, 1215, 2.1, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.6 })) + faiscas(760, 880, v, 0.25, 18, 340);
  }, { tr: "luz", som: [[0.3, "estouro"], [1.2, "coro"]] }),
  V3(4, 2, "se Deus não estiver com ele.”", (t, d) => terraco([330, 640, 1.4], t) + clarao(540, 820, 760 * ease(t / d) + 200, 1) + raios(540, 820, 900 * ease(t / d), t, 20, 0.35) + J3(540, 1510, 3.3, t, { pose: "maos", cara: "feliz", olhar: [[0, 0.7], [1, 0.1]], cima: [[0, 0], [1.2, 0.3]] }), { tr: "funde", som: [[0.3, "coro"]] }),
  V3(5, 3, "Jesus lhe respondeu:", (t, d) => {
    const c = chaves(t, [[0, 540, 790, 1.02], [d, 500, 790, 1.1]]);
    return terraco(c, t) + cam(c, sentados(t, { pose: [[0, "maos"], [0.4, "segue3"]], olhar: 0.7, fala: [[0, 0], [0.7, 1]] }, { pose: "queixo", olhar: 0.7 }));
  }),
  V3(5, 3, "“Em verdade, em verdade te digo:", (t, d) => terraco([lerp(360, 420, t / d), 640, 1.4], t) + luzVela(860, 1300, 700, t) + clarao(480, 850, 600, 0.6) + J3(500, 1500, 3.35, t, { pose: [[0, "peito"], [0.9, "bencao"]], fala: 1, cara: "feliz", olhar: 0.6 })),
  V3(6, 3, "ninguém pode ver o Reino de Deus,", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 0.98], [d, 540, 760, 1.06]]), sal = (i) => 90 * Math.abs(S(t * 3.4 + i * 1.3));
    return cam(c, ceu("madrugada"), 0.08) + cam(c, clarao(540, 640, 1100, 1) + raios(540, 700, 1300, t, 30, 0.7) + nuvem(-300 + t * 14, 420, 1.4, 0.9) + nuvem(980 - t * 14, 460, 1.4, 0.9), 0.4) + cam(c, `<rect x="-1300" y="740" width="3700" height="420" fill="#b98f7a"/><rect x="-1300" y="700" width="3700" height="52" rx="8" fill="#e0b99a"/>${vezes(36, (i) => `<rect x="${-1290 + (i % 12) * 310 + (Math.floor(i / 12) % 2) * 150}" y="${782 + Math.floor(i / 12) * 124}" width="270" height="96" rx="12" fill="#fff" opacity=".08"/>`)}` + monte(1150, 14, 1, "#6f8a5e") + [["homem", -230], ["mulher2", 60], ["menino", 330], ["homem2", 640], ["idoso", 900], ["menina2", 1200]].map(([n, x], i) => P(n, x, 1240 - sal(i), 1.95, t, { pose: i % 2 || i === 4 ? "sobe3" : "apontaAlto", dir: i % 2 ? 1 : -1, cara: i % 2 ? "surpresa" : "triste", cima: 1, olhar: 0.2, k: i })).join(""));
  }, { tr: "luz", som: [[0.2, "coro"], [0.8, "passos"]] }),
  V3(6, 3, "se não nascer de novo.”", (t, d) => {
    const u = ease((t - 0.25) / (d * 0.55)), c = [540, 770, lerp(1.1, 1, t / d)], by = 760 - 260 * u;
    return cam(c, ceu("ouro"), 0.08) + clarao(540, by, 900, 1) + raios(540, by, 1100 * u, t, 26, 0.55) + cam(c, monte(1120, 30, 2, "#8fbf6b") + `<path d="M-500 560 Q100 470 540 540 T1600 500" stroke="#7d5a34" stroke-width="42" fill="none" stroke-linecap="round"/><path d="M-500 550 Q100 460 540 530 T1600 490" stroke="#a57a48" stroke-width="10" fill="none"/>${[[120, 505, -20], [820, 530, 30], [-160, 520, 10], [1180, 520, -20]].map(([x, y, r], i) => g(x, y, 2, `<path d="M0 0 Q30 -46 76 -30 Q50 8 0 0Z" fill="${i % 2 ? "#7fae6a" : "#97c57a"}"/>`, r + S(t * 2 + i) * 5)).join("")}` + g(540, 540, 1.5, `<path d="M0 0 V24" stroke="#e9dcc0" stroke-width="8"/><path d="M${n1(-46 - 22 * u)} 40 Q0 0 ${n1(46 + 22 * u)} 40 Q${n1(60 + 24 * u)} 130 ${n1(16 + 40 * u)} 220 L0 ${n1(236 - 190 * u)} L${n1(-16 - 40 * u)} 220 Q${n1(-60 - 24 * u)} 130 ${n1(-46 - 22 * u)} 40Z" fill="#d9c08a" stroke="#b5945a" stroke-width="7"/>`, S(t * 5) * 6 * (1 - u))) + (u > 0.05 ? g(540 + S(t * 2) * 30 * u, by, 5.2 * u, borboleta(t, "#ffb04a")) : "") + faiscas(540, 760, t, 0.5, 24, 460);
  }, { tr: "luz", som: [[0.6, "coro"]] }),
  V3(7, 4, "Nicodemos lhe disse:", (t, d) => terraco([700, 650, 1.35], t) + luzVela(240, 1300, 640, t) + nico(570, 1500, 3.35, t, { dir: -1, pose: [[0, "queixo"], [0.8, "maos"]], cara: "surpresa", olhar: [[0, 0.7], [0.6, -0.2], [1, 0.6]], inclina: [[0, 0], [0.6, 9]] }), { tr: "funde" }),
  V3(7, 4, "“Como pode um homem nascer, sendo velho?", (t, d) => terraco([640, 650, 1.35], t) + luzVela(240, 1300, 640, t) + nico(620, 1520, 3.1, t, { dir: -1, pose: [[0, "peito"], [d * 0.45, "ombros"]], fala: 1, cara: "surpresa", olhar: [[0, 0.6], [d * 0.4, 0]], cima: [[0, 0], [d * 0.35, -0.6], [d * 0.7, 0.1]] }) + bolha(260, 470, 1.05 * pop(t, 0.25), g(-96, 132, 1.02, nico(0, 0, 1.02, t, { pose: "lampada", cara: "triste", tomba: 8, mao: `<path d="M0 -60 V150" stroke="#8a5a34" stroke-width="13" stroke-linecap="round"/>` })) + g(112, 66, 1.35, nenem(t, { acordado: 1 })), 1), { som: [[0.3, "estouro"]] }),
  V3(8, 4, "Pode, por acaso, entrar outra vez no ventre de sua mãe", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.12, t / d)], u = ease((t - 0.9) / 0.6);
    return memoria3(casaDentro(c, t) + cam(c, clarao(600, 880, 560, 0.8) + P("mulher", 700, 1215, 2.35, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.3, cima: -0.7, roupa: { tunica: "#d98a7a", manto: "#7f9fb8", veu: "#7f9fb8" }, colo: { acordado: 1, manta: "#dfe8e4" } }) + nico(260, 1225, 2.3, t, { pose: [[0, "queixo"], [1, "peito"], [d * 0.7, "ombros"]], cara: [[0, "surpresa"], [d * 0.7, "triste"]], olhar: 0.7, cima: -0.2, inclina: 6 * u })));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  V3(8, 4, "e nascer de novo?”", (t, d) => {
    const c = chaves(t, [[0, 540, 790, 1.06], [d, 500, 790, 1.14]]);
    return terraco(c, t) + cam(c, sentados(t, { pose: "maos", cara: "riso", olhar: 0.7 }, { fala: 1, pose: "ombros", cara: "surpresa", olhar: 0.7, cima: 0.1 }));
  }, { tr: "funde" }),
  V3(9, 5, "Jesus respondeu: “Em verdade, em verdade te digo:", (t, d) => {
    const c = chaves(t, [[0, 540, 790, 1.02], [d, 480, 790, 1.12]]);
    return terraco(c, t) + cam(c, sentados(t, { fala: [[0, 0], [0.9, 1]], pose: [[0, "maos"], [0.8, "bencao"]], olhar: 0.7 }, { pose: "maos", olhar: 0.7, cara: "surpresa" }));
  }),
  V3(9, 5, "quem não renascer da água e do Espírito Santo", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.12], [d, 540, 770, 1]]), u = ease((t - d * 0.4) / 0.7);
    return jordao(c, t, "ouro") + clarao(560, 330, 700 * u, 1) + feixe(560, 200, 600, 1100, 50, 300, 0.6 * u) + cam(c, ap("pedro", 330, 1230, 2.25, t, { pose: "batiza", cara: "feliz", olhar: 0.7, cima: -0.2, mao: concha }) + P("homem", 690, 1235, 2.05, t, { dir: -1, pose: "ora", cara: [[0, "reza"], [d * 0.7, "riso"]], cima: 0.5, roupa: BRANCO3 }) + fio(596, 640, 650, 760, t, 12) + P("mulher", 1010, 1220, 2, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.6 }) + P("menino2", 60, 1260, 2.2, t, { pose: "maos", cara: "surpresa", olhar: 0.7, cima: 0.6 })) + (u > 0 ? op(u, g(620, lerp(180, 400, u), 1.35, pombaClara(t, 1.2))) : "");
  }, { tr: "luz", musica: "sereno", larga: [540, 790, 0.92], som: [[0.1, "agua"], [1.1, "coro"]] }),
  V3(9, 5, "não pode entrar no Reino de Deus.", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1], [d, 540, 780, 1.08]]), x = lerp(160, 330, sai(t / 0.9));
    return cam(c, ceu("madrugada"), 0.08) + cam(c, chaoLuz("#a99ab0", "#8d7f9d") + portaLuz(700, 1150, 1.15, t, 0.08 + 0.05 * S(t * 2)) + `<path d="M700 1150 Q640 1230 860 1300 T760 1900" stroke="#6cc0e8" stroke-width="90" fill="none"/>${[-22, 4, 28].map((o, i) => `<path d="M${700 + o} 1160 Q${640 + o} 1236 ${858 + o} 1304 T${760 + o} 1900" stroke="#dff3ff" stroke-width="${6 + i}" stroke-linecap="round" stroke-dasharray="${30 + i * 26} ${90 + i * 40}" stroke-dashoffset="${n1(-t * (150 + i * 50))}" fill="none"/>`).join("")}` + P("homem2", x, 1235, 2.15, t, { anda: t < 0.9 ? "anda" : 0, pose: t < 0.9 ? 0 : [[0, "maos"], [1.3, "queixo"]], cara: "surpresa", olhar: 0.8, cima: [[0, 0.5], [1.6, 0.5], [2, -0.5]] }) + g(x - 170, 1240, 1.2, saco3));
  }, { larga: [540, 830, 0.92], som: [[0.2, "passos"], [1, "porta"]] }),
  V3(10, 6, "O que nasceu da carne é carne,", (t, d) => {
    const c = chaves(t, [[0, 460, 800, 1.12], [d, 540, 800, 1.02]]);
    return casaDentro(c, t) + cam(c, clarao(500, 900, 560, 0.75) + P("mulher", 420, 1215, 2.3, t, { pose: "maos", cara: "riso", olhar: 0.3, cima: -0.7, colo: { acordado: 1 } }) + P("homem", 790, 1215, 2.2, t, { dir: -1, pose: [[0, "peito"], [0.8, "alegria"]], cara: "riso", olhar: 0.7, cima: -0.3 }) + P("menina2", 120, 1240, 2.2, t, { pose: "alegria", cara: "riso", olhar: 0.7, cima: 0.7 }) + g(1240, 1240, 1.4, galinha(t)) + g(-240, 1230, 1.3, cabra(t)));
  }, { tr: "funde", som: [[0.4, "risada"]] }),
  V3(10, 6, "e o que nasceu do espírito é espírito.", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.1], [d, 540, 770, 1]]), u = ease(t / (d * 0.6));
    return ret("#e9d2a4") + cam(c, `<rect x="-900" y="-300" width="2900" height="1450" fill="#f3e2ba"/>${[-420, 60, 540, 1020, 1500].map((x) => `<path d="M${x - 130} 960 V480 Q${x} 330 ${x + 130} 480 V960Z" fill="${x === 540 ? "#fff8dc" : "#c9e6f0"}"/>`).join("")}<rect x="-900" y="1140" width="2900" height="1500" fill="#cfae78"/>`) + clarao(540, 420, 800 * u, 1) + feixe(540, 180, 560, 1080, 50, 280, 0.7 * u) + cam(c, P("padre", 270, 1220, 2.25, t, { pose: "batiza", cara: "feliz", olhar: 0.7, cima: -0.5, mao: concha }) + P("mulher", 850, 1215, 2.2, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.5, cima: -0.6, colo: { acordado: 1, manta: "#ffffff" } }) + P("homem", 1120, 1210, 2.2, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.6 }) + P("idosa", -60, 1220, 2.05, t, { pose: "ora", cara: "riso", olhar: 0.7 }) + g(560, 1330, 1.15, pia(t)) + fio(530, 640, 560, 1080, t, 14)) + op(u, g(560, lerp(200, 400, u), 1.2, pombaClara(t, 1.1)));
  }, { tr: "luz", larga: [540, 790, 0.92], som: [[0.2, "agua"], [0.9, "coro"]] }),
  V3(11, 7, "Não te admires de eu te dizer:", (t, d) => {
    const c = chaves(t, [[0, 570, 790, 1.12], [d, 540, 790, 1.02]]);
    return terraco(c, t) + cam(c, sentados(t, { fala: 1, pose: "segue3", cara: "riso", olhar: 0.7 }, { cara: "surpresa", pose: [[0, "peito"], [1.1, "queixo"]], olhar: 0.7 }));
  }, { tr: "funde" }),
  V3(11, 7, "‘Deveis nascer outra vez.’", (t, d) => terraco([330, 640, 1.42], t) + luzVela(900, 1300, 640, t) + clarao(500, 840, 640, 0.65) + J3(510, 1500, 3.35, t, { pose: [[0, "bencao"], [1, "peito"]], fala: 1, cara: "feliz", olhar: [[0, 0.7], [1, 0.1]] }), { som: [[0.3, "coro"]] }),
  V3(12, 8, "O espírito sopra onde quer.", (t, d) => {
    const c = [lerp(420, 660, t / d), 790, 1.02];
    return vila(c, t, "noite") + cam(c, [[-120, 1240, 1.9], [980, 1230, 1.9]].map(([x, y, s], i) => g(x, y, s, `<g transform="skewX(${n1(-7 + S(t * 5 + i) * 4)})">${oliveira(t * 3, i, OLIVA.madrugada)}</g>`)).join("") + `<path d="M-500 560 Q200 640 1600 540" stroke="#6b4426" stroke-width="6" fill="none"/>${[["#f3e6cf", 80], ["#c9785a", 300], ["#7fa3b8", 520], ["#fff6e0", 740]].map(([k, x], i) => `<path d="M${x} 596 h150 Q${n1(x + 230 + S(t * 8 + i) * 26)} 690 ${n1(x + 250 + S(t * 8 + i) * 34)} ${n1(770 + S(t * 9 + i) * 20)} L${n1(x + 90 + S(t * 8 + i) * 30)} ${n1(790 + S(t * 7 + i) * 18)} Q${x + 60} 690 ${x} 596Z" fill="${k}"/>`).join("")}` + g(560, 1290, 1.4, galinha(t))) + sopro(t, 10, 0.8) + folhas3(t, 14);
  }, { tr: "desliza", som: [[0, "vento"], [1, "vento"]] }),
  V3(12, 8, "Tu ouves a sua voz,", (t, d) => terraco([lerp(640, 700, t / d), 650, 1.35], t) + luzVela(240, 1300, 560, t) + sopro(t, 7, 0.55) + nico(560, 1500, 3.35, t, { dir: -1, pose: "ouvido", cara: [[0, "surpresa"], [0.8, "feliz"]], olhar: [[0, 0.5], [0.9, -0.5]], cima: 0.5, balanca: 1.2, inclina: 7 }) + folhas3(t, 8), { som: [[0.1, "vento"]] }),
  V3(12, 8, "mas não sabes de onde vem", (t, d) => {
    const c = [lerp(720, 380, t / d), 770, 1.02];
    return ermoN(c, t) + cam(c, vezes(12, (i) => g(-600 + i * 210, 1190 + (i % 3) * 40, 1.3, capim(t * 2.4, i))) + P("menino", 440, 1240, 2.6, t, { dir: -1, pose: "procura", cara: "surpresa", olhar: 0.7, cima: 0.4, balanca: 1.6 }) + g(700, 1250, 1.6, vira(ovelha(t, 1)))) + sopro(t, 11, 0.75) + folhas3(t + 2, 12);
  }, { tr: "desliza", som: [[0.1, "vento"]] }),
  V3(12, 8, "nem para onde vai.", (t, d) => {
    const c = [540, 770, lerp(1.12, 1, t / d)], u = t / d;
    return ermoN(c, t) + cam(c, vezes(12, (i) => g(-600 + i * 210, 1190 + (i % 3) * 40, 1.3, capim(t * 2.4, i))) + P("menino", 330, 1240, 2.6, t, { pose: [[0, "aponta"], [0.8, "acena"]], cara: "riso", olhar: 0.8, cima: 0.5, balanca: 1.6 }) + g(60, 1250, 1.6, ovelha(t, 1))) + vezes(9, (i) => { const v = cl(u * 1.2 - i * 0.03); return g(lerp(500 + i * 60, 1180 + i * 20, v), lerp(980 - i * 70, 360 - i * 14, v), lerp(1.6, 0.5, v), `<path d="M-26 0 Q0 -20 26 0 Q0 20 -26 0Z" fill="${["#a7c98a", "#7fae6a", "#e0c06a"][i % 3]}"/>`, t * 300 + i * 40); }) + sopro(t + 1, 9, 0.6);
  }, { som: [[0.1, "vento"]] }),
  V3(13, 8, "Assim é todo aquele que nasceu do espírito.”", (t, d) => {
    const x = t * 120, c = [540, 790, lerp(1.08, 1, t / d)], l = [["homem2", -330], ["mulher2", -110], ["idoso", 130], ["menina", 350], ["mulher", 560], ["homem", 790], ["menino2", 1000], ["idosa", 1220]];
    return colinas(c, t, "ouro") + clarao(900, 520, 900, 0.9) + cam(c, l.map(([n, px], i) => P(n, px - 90 + x, 1210 + (i % 2) * 40, TIPOS[n].crianca ? 2.2 : 1.95, t, { anda: "anda", pose: ["abre", "ora", 0, "alegria"][i % 4], cara: "riso", olhar: 0.5, cima: 0.4, balanca: 1.3, k: i * 2, roupa: { manto: "#fffaf0" } })).join("")) + sopro(t, 9, 0.75) + g(lerp(260, 800, t / d), 400 + S(t * 2) * 24, 1.2, pombaClara(t, 1));
  }, { tr: "luz", som: [[0, "vento"], [0.8, "coro"]] }),
  V3(14, 9, "Nicodemos lhe perguntou: “Como pode ser isso?”", (t, d) => {
    const c = chaves(t, [[0, 540, 790, 1.02], [d, 580, 790, 1.12]]);
    return terraco(c, t) + cam(c, sentados(t, { pose: "maos", olhar: 0.7 }, { fala: [[0, 0], [d * 0.45, 1]], pose: [[0, "queixo"], [d * 0.45, "ombros"]], cara: "surpresa", olhar: 0.7 }));
  }, { tr: "funde" }),
  V3(15, 10, "Jesus lhe respondeu: “Tu és mestre em Israel", (t, d) => {
    const c = chaves(t, [[0, 490, 790, 1.12], [d, 550, 790, 1.02]]);
    return terraco(c, t) + cam(c, sentados(t, { fala: [[0, 0], [0.9, 1]], pose: [[0, "maos"], [0.9, "segue3"]], olhar: 0.7 }, { pose: [[0, "maos"], [1.6, "peito"]], olhar: 0.7, cara: "surpresa" }));
  }),
  V3(15, 10, "e ignoras estas coisas?", (t, d) => {
    const c = [540, 780, lerp(1.04, 1.12, t / d)];
    return casaDentro(c, t, { noite: 1 }) + cam(c, luzVela(760, 960, 560, t) + [[-190, 1225], [10, 1228], [-90, 1187], [1130, 1225], [1310, 1228]].map(([x, y], i) => g(x, y, 0.75, `<rect x="-120" y="-26" width="240" height="52" rx="24" fill="${["#efdcae", "#e0c48a", "#f3e4bd"][i % 3]}"/><circle cx="-120" r="22" fill="#c9a062"/><circle cx="120" r="22" fill="#c9a062"/>`, S(i * 3) * 3)).join("") + nico(500, 1180, 2.35, t, { pose: [[0, "maos"], [0.7, "queixo"]], cara: [[0, "serio"], [0.7, "surpresa"]], olhar: [[0, -0.5], [0.5, 0.5], [1.1, 0]], cima: -0.5 }) + g(540, 1270, 1.05, `<rect x="-400" y="-20" width="800" height="190" rx="14" fill="#8a5a34"/><rect x="-410" y="-34" width="820" height="30" rx="10" fill="#a8713f"/>`) + g(500, 1180, 0.85, rolo(t, 1, 1, 6)) + g(830, 1200, 1.1, lamparina(t)));
  }, { tr: "funde", larga: [540, 890, 0.88], som: [[0.4, "vento"]] }),
  V3(16, 11, "Em verdade, em verdade te digo:", (t, d) => terraco([lerp(420, 340, t / d), 640, 1.4], t) + luzVela(900, 1300, 660, t) + clarao(500, 850, 560, 0.6) + J3(500, 1520, 3.4, t, { pose: [[0, "maos"], [0.7, "bencao"]], fala: 1, cara: "feliz", olhar: 0.6 }), { tr: "funde" }),
  V3(16, 11, "nós dizemos o que sabemos", (t, d) => {
    const c = chaves(t, [[0, 420, 790, 1.06], [d, 600, 790, 1.02]]);
    return campo(c, t, "tarde") + cam(c, clarao(420, 880, 560, 0.7) + ap("joao", 120, 1215, 2, t, { pose: "conta3", fala: 1, cara: "riso", olhar: 0.7 }) + ap("andre", -130, 1240, 2, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + J3(420, 1230, 2.35, t, { pose: "segue3", fala: 1, cara: "feliz", olhar: 0.6 }) + [["mulher", 800, 0], ["idoso", 1010, 1], ["homem2", 1230, 2], ["menino", 680, 3]].map(([n, x, i]) => P(n, x, 1225 + (i === 3 ? 60 : 0), i === 3 ? 2.1 : 2, t, { dir: -1, pose: ["peito", "queixo", "maos", "maos"][i], cara: i === 1 ? "surpresa" : "feliz", olhar: 0.7, k: i * 3 })).join(""));
  }, { tr: "funde", som: [[0.3, "passaros"]] }),
  V3(16, 11, "e damos testemunho do que vimos,", (t, d) => {
    const c = [540, 780, lerp(1, 1.08, t / d)];
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 420, 900, 1) + raios(540, 420, 1200, t, 28, 0.5) + cam(c, nuvem(-300, 420, 1.6) + nuvem(900, 440, 1.6), 0.4) + cam(c, chaoLuz() + J3(540, 1200, 2.5, t, { pose: [[0, "peito"], [0.6, "apontaAlto"]], fala: 1, cara: "feliz", cima: [[0, 0.1], [0.7, 0.9]], olhar: 0.2 }) + bat3(180, 1215, 2, t, { pose: "aponta", cara: "riso", olhar: 0.7 }) + moises3(910, 1215, 2, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.6, cima: 0.6 }));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  V3(16, 11, "e mesmo assim vós não recebeis o nosso testemunho.", (t, d) => {
    const c = chaves(t, [[0, 500, 790, 1.02], [d, 560, 790, 1.04]]), q = (k) => sai((t - 0.7 - k * 0.3) / 0.7);
    return galeria(c, t, "tarde") + cam(c, clarao(200, 880, 520, 0.7) + J3(200, 1220, 2.3, t, { pose: "segue3", cara: "triste", olhar: 0.7 }) + [[640, 0], [880, 3], [1130, 1]].map(([x, i], k) => chefe(i, x + q(k) * 90, 1210 + (k % 2) * 30, 2.1, t, { dir: q(k) > 0.35 ? 1 : -1, pose: k === 1 ? "nega" : "cruzados", cara: k === 1 ? "triste" : "serio", olhar: q(k) > 0.35 ? 0.6 : 0.7, k: k * 3 })).join("") + P("menino2", 420, 1290, 2, t, { pose: "ouvido", cara: "feliz", dir: -1, olhar: 0.7, cima: 0.7 }));
  }, { som: [[0.3, "sombra"], [1.2, "passos"]] }),
  V3(17, 12, "Se vos falei das coisas da terra e não me credes,", (t, d) => {
    const c = [540, 790, 1.02], q = Math.min(2, Math.floor((t / d) * 3)), v = t - (q * d) / 3;
    return terraco([420, 650, 1.35], t) + luzVela(900, 1300, 640, t) + J3(560, 1530, 3.05, t, { pose: "segue3", fala: 1, cara: "feliz", olhar: 0.6 }) + g(250, 430, 1.25 * pop(v, 0, 0.35), `<circle r="150" fill="#fff"/><clipPath id="t3${q}"><circle r="136"/></clipPath><g clip-path="url(#t3${q})">${[`<rect x="-150" y="-150" width="300" height="300" fill="#a4dcf5"/><rect x="-150" y="20" width="300" height="140" fill="#4aa9d8"/><path d="M-150 40 q38 -14 75 0 t75 0 t75 0 t75 0" stroke="#fff" stroke-width="8" fill="none"/><path d="M-150 80 q38 -14 75 0 t75 0 t75 0 t75 0" stroke="#fff" stroke-width="8" fill="none" opacity=".6"/>`, `<rect x="-150" y="-150" width="300" height="300" fill="#8fd4b0"/><rect x="-150" y="70" width="300" height="90" fill="#6a9a4f"/>${g(0, 100, 0.95, `<g transform="skewX(-10)">${arvore(t * 3)}</g>`)}${vezes(3, (i) => `<path d="M${-150 + ((t * 300 + i * 100) % 300)} ${-90 + i * 50} h70" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`)}`, `<rect x="-150" y="-150" width="300" height="300" fill="#f6d9a8"/>${g(10, 20, 2, nenem(t, { acordado: 1 }))}`][q]}</g><circle r="143" fill="none" stroke="${OURO}" stroke-width="10"/>`);
  }, { tr: "funde", som: [[0.1, "agua"], [1.1, "vento"], [2.1, "risada"]] }),
  V3(17, 12, "como me crereis se eu vos falar", (t, d) => {
    const c = chaves(t, [[0, 570, 790, 1.1], [d, 540, 790, 1.02]]);
    return terraco(c, t) + cam(c, sentados(t, { fala: 1, pose: [[0, "peito"], [0.7, "apontaAlto"]], olhar: 0.6, cima: [[0, 0], [0.8, 0.5]] }, { pose: "maos", cara: "surpresa", olhar: 0.6, cima: [[0, 0], [1, 0.8]] }));
  }),
  V3(17, 12, "das coisas do céu?", (t, d) => {
    const u = ease(t / d), c = [540, lerp(900, 640, u), 1];
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 200, 1200), 0.4) + clarao(540, lerp(200, 480, u), 1000 * u, 0.9) + raios(540, lerp(200, 480, u), 1200 * u, t, 32, 0.5) + vezes(7, (i) => { const a = i / 7 * 2 * PI + t * 0.4; return g(540 + C(a) * 420, 520 + S(a) * 170, 1, estrelinha(0, 0, 2 + S(t * 3 + i), t * 40)); }) + cam(c, vezes(5, (i) => g(-200 + i * 370, 1230, 1.1, casa(210, 170 + (i % 2) * 60, i % 2 ? "#474b7c" : "#3a3f6c", { luz: i % 2 }))) + `<rect x="-900" y="1220" width="2900" height="900" fill="#2c3260"/>`);
  }, { som: [[0.2, "coro"]] }),
];
