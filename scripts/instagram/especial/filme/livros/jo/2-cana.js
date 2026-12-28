// inclui: 2-pecas.js
const planos = [
  V2(1, 1, "Três dias depois,", (t, d) => {
    const u = t / d, v = (u * 3) % 1, q = Math.min(2, Math.floor(u * 3)), x = 300 + t * 120, c = [x + 200, 780, 1.02], sx = lerp(-60, 1140, v), sy = 760 - 420 * S(v * PI);
    return ceu(["madrugada", "dia", "ouro"][q]) + clarao(sx, sy, 360, 0.9) + `<circle cx="${n1(sx)}" cy="${n1(sy)}" r="66" fill="#ffe27a"/>` + cam(c, monte(980, 60, 1, "#a9b26a"), 0.3) + cam(c, `<path d="M-900 1130 Q500 1080 2600 1130 V2500 H-900Z" fill="#9fb562"/><path d="M-900 1180 Q500 1140 2600 1190 V1290 Q500 1250 -900 1290Z" fill="#efd9a0"/>` + vezes(9, (i) => g(-420 + i * 290, 1130, 0.9, oliveira(t, i, OLIVA.ouro))) + [["andre", -300], ["pedro", -110], ["natanael", 60], ["filipe", 225]].map(([n, dx], i) => quem2(n, x + dx, 1212 + (i % 2) * 18, 1.65, t, { anda: "anda", cara: i % 2 ? "riso" : "feliz", olhar: 0.5, fala: i === 1 ? 2 : 0 })).join("") + J2(x + 420, 1220, 1.9, t, { anda: "anda", cara: "riso", olhar: 0.6 }));
  }, { tr: "luz", musica: "caminho", som: [[0.2, "passaros"], [0.9, "passos"]] }),
  V2(1, 1, "houve um casamento em Caná da Galileia,", (t, d) => {
    const c = chaves(t, [[0, 540, 640, 1.14], [d, 540, 790, 0.96]]);
    return cana(c, t, "ouro") + cam(c, g(540, 1190, 1, dossel(t, 0, 0)) + noivo(400, 1200, 2.1, t, { pose: "maos", olhar: 0.7, dir: 1 }) + noiva(680, 1200, 2, t, { dir: -1, pose: "ora", olhar: 0.7 }) + coroa(680, 1200 - 268 * 2, 1.25) + [["mulher", 60, 1.9], ["idoso", -170, 1.9], ["menino2", 200, 2], ["homem2", 1010, 1.9], ["idosa", 1230, 1.9], ["menina", 880, 2], ["mulher2", 1450, 1.9], ["pastor", -400, 1.9]].map(([n, x, s], i) => P(n, x, 1262, s, t, { dir: x < 540 ? 1 : -1, pose: ["palmas", "alegria"][i % 2], cara: "riso", olhar: 0.6, k: i * 2 })).join("")) + flores(t, 18) + letreiro("Caná", 540, 330, 130, t, d * 0.5, OURO, 0.05);
  }, { tr: "luz", musica: "gloria", som: [[0.2, "risada"], [1.1, "coro"]] }),
  V2(1, 1, "e a mãe de Jesus estava lá.", (t, d) => {
    const c = chaves(t, [[0, 520, 780, 1.02], [d, 540, 770, 1.14]]);
    return cana(c, t, "ouro") + cam(c, clarao(500, 900, 560, 0.75) + mae(500, 1240, 2.4, t, { pose: [[0, "bandeja"], [d * 0.55, "oferece"]], cara: "riso", olhar: 0.7, cima: -0.3, mao: "" }) + g(500 + 150, 1240 - 100 * 2.4, 1.5, `<ellipse rx="74" ry="16" fill="#c9723f"/>${[-40, -12, 16, 42].map((x) => g(x, -20, 0.95, doce)).join("")}`) + P("menina2", 890, 1262, 2.4, t, { dir: -1, pose: "ergue", cara: "riso", olhar: 0.6, cima: 0.7 }) + P("menino", 1110, 1270, 2.3, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6, cima: 0.6 }) + P("idosa", 170, 1230, 2, t, { pose: "palmas", cara: "riso", olhar: 0.6 }) + P("homem2", -90, 1230, 2, t, { pose: "maos", cara: "feliz", olhar: 0.6 }) + noiva(1300, 1230, 2, t, { dir: -1, pose: "acena", olhar: 0.6 }));
  }, { som: [[0.4, "risada"]] }),
  V2(2, 2, "Jesus também foi convidado para o casamento,", (t, d) => {
    const c = chaves(t, [[0, 480, 790, 1.1], [d, 560, 790, 1]]), x = lerp(-120, 330, sai(t / (d * 0.55))), v = t > d * 0.5;
    return cana(c, t, "ouro") + cam(c, clarao(x, 850, 520, 0.7) + J2(x, 1230, 2.35, t, { anda: v ? 0 : "anda", pose: v ? "abre" : 0, cara: "riso", olhar: 0.7 }) + noivo(800, 1235, 2.2, t, { dir: -1, pose: [[0, "acena"], [d * 0.5, "abre"]], olhar: 0.7, tomba: v ? 5 : 0 }) + noiva(1060, 1230, 2.05, t, { dir: -1, pose: "ora", olhar: 0.7 }) + coroa(1060, 1230 - 268 * 2.05, 1.25) + P("idoso", 1330, 1235, 2, t, { dir: -1, pose: "palmas", cara: "riso", olhar: 0.6 })) + flores(t, 8);
  }, { tr: "desliza", som: [[0.2, "passos"], [1.2, "risada"]] }),
  V2(2, 2, "com os seus discípulos.", (t, d) => {
    const c = chaves(t, [[0, 420, 790, 1.12], [d, 640, 790, 1.04]]);
    return cana(c, t, "ouro") + cam(c, [["natanael", 30, "lePao"], ["andre", 270, "brinda"], ["pedro", 530, "comer"], ["joao", 790, "palmas"], ["filipe", 1040, "alegria"], ["tiago", -230, "maos"]].map(([n, x, q], i) => quem2(n, x, 1150, 2.1, t, { pose: { lePao: "peito", comer: "prova", brinda: "brinda", palmas: "palmas", alegria: "alegria", maos: "maos" }[q], cara: "riso", olhar: S(t * 2 + i) * 0.7, dir: i % 2 ? 1 : -1, mao: q === "comer" ? g(0, 4, 0.9, pao()) : q === "brinda" ? g(0, 24, 0.9, tacaBarro()) : "" })).join("") + g(540, 1130, 1.15, mesaFesta(t, 640, { pano: 1080, tacas: [-0.55, -0.24, 0.1, 0.3] })) + P("menino", 420, 1340, 2, t, { pose: "ergue", cara: "riso", cima: 0.7, olhar: 0.3 }));
  }, { som: [[0.3, "risada"], [1, "batida"]] }),
  V2(3, 3, "Como o vinho acabou,", (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1], [d, 540, 800, 1.14]]), r = lerp(70, 128, ease(t / (d * 0.4))), q = t > d * 0.45;
    return cana([540, 760, 1.35], t, "tarde") + cam(c, servente(0, 300, 1480, 2.9, t, { pose: "mostra", cara: [[0, "feliz"], [d * 0.4, "surpresa"]], olhar: 0.7, cima: -0.3 }) + g(660, 860, 1.9, jarro2("#d98a4a", r)) + pingo(745, 1010, 1190, t, VINHO2, q ? 1 : 3) + g(745, 1290, 1.9, tacaBarro("")) + servente(2, 960, 1500, 3.1, t, { dir: -1, pose: [[0, "maos"], [d * 0.45, "cobre"]], cara: q ? "surpresa" : "feliz", olhar: 0.6, cima: 0.2 }));
  }, { tr: "funde", musica: "sereno", som: [[0.5, "agua"]] }),
  V2(3, 3, "a mãe de Jesus lhe disse:", (t, d) => {
    const c = chaves(t, [[0, 560, 790, 1.12], [d, 540, 790, 1.02]]), x = lerp(-60, 300, sai(t / (d * 0.6)));
    return cana(c, t, "tarde") + cam(c, clarao(760, 880, 560, 0.7) + g(1010, 1140, 0.9, mesaFesta(t, 360, { cor: "", tacas: [-0.3, 0.1] })) + quem2("joao", 1130, 1200, 2, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.6 }) + J2(740, 1230, 2.35, t, { dir: -1, pose: "maos", olhar: 0.7, cara: "feliz" }) + mae(x, 1230, 2.2, t, { anda: t < d * 0.6 ? "anda" : 0, pose: "peito", cara: "feliz", olhar: 0.7, cima: 0.2 }) + P("mulher2", -230, 1230, 2, t, { pose: "palmas", cara: "riso", olhar: 0.4 }));
  }, { som: [[0.3, "passos"]] }),
  V2(3, 3, "“Eles não têm vinho.”", (t, d) => cana([600, 760, 1.4], t, "tarde") + J2(860, 1510, 3, t, { dir: -1, pose: "peito", olhar: 0.7, cima: -0.05 }) + mae(330, 1510, 3.05, t, { pose: [[0, "cochicha"], [d * 0.5, "oferece"]], fala: [[0, 1], [d * 0.85, 0]], cara: "triste", olhar: 0.7, cima: 0.15 }) + g(610, 1290, 1.5, tacaBarro("")), {}),
  V2(4, 4, "Jesus lhe respondeu: “Mulher,", (t, d) => {
    const c = chaves(t, [[0, 560, 770, 1], [d, 600, 760, 1.12]]);
    return cana([600, 760, 1.4], t, "tarde") + clarao(740, 760, 700, 0.6) + cam(c, mae(240, 1500, 2.8, t, { pose: "peito", cara: "feliz", olhar: 0.7, cima: 0.1 }) + J2(760, 1510, 3.3, t, { dir: -1, pose: [[0, "maos"], [d * 0.4, "segue2"]], fala: [[0, 0], [d * 0.45, 1]], olhar: 0.7 }));
  }, { tr: "funde" }),
  V2(4, 4, "que importa isso a mim e a vós?", (t, d) => {
    const c = chaves(t, [[0, 540, 790, 1.03], [d, 540, 780, 1.13]]);
    return cana(c, t, "noite") + cam(c, clarao(540, 900, 640, 0.8) + noivo(-60, 1190, 1.7, t, { pose: "palmas", olhar: 0.5 }) + noiva(-250, 1190, 1.6, t, { pose: "alegria", olhar: 0.5 }) + P("homem2", 1130, 1190, 1.7, t, { dir: -1, pose: "ergue", cara: "riso", mao: pandeiro(t, 0.9) }) + P("menina", 1310, 1200, 1.9, t, { dir: -1, pose: "alegria", cara: "riso" }) + mae(310, 1240, 2.3, t, { pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.2 }) + J2(760, 1240, 2.45, t, { dir: -1, pose: [[0, "maos"], [d * 0.5, "peito"]], fala: 1, olhar: 0.7 }));
  }, { som: [[0.4, "vento"]] }),
  V2(4, 4, "A minha hora ainda não chegou.”", (t, d) => {
    const c = chaves(t, [[0, 540, 790, 1.08], [d, 540, 740, 1]]), u = t / d;
    return cam(c, ceu("tarde"), 0.08) + clarao(780, 760, 900, 0.9) + `<circle cx="780" cy="${n1(lerp(700, 780, u))}" r="130" fill="#ffe2a0"/>` + cam(c, monte(1010, 60, 1, "#a8604a"), 0.3) + cam(c, `<path d="M-900 1160 Q300 1130 560 1040 Q760 900 960 1030 Q1240 1140 2200 1160 V2500 H-900Z" fill="#7a4038"/>` + g(770, 960, 1, `<path d="M0 0 V-250 M-78 -176 H78" stroke="#4a2620" stroke-width="26" stroke-linecap="round"/>`), 0.6) + cam(c, `<path d="M-900 1230 Q540 1180 2200 1230 V2500 H-900Z" fill="#5a3034"/>` + J2(300, 1300, 2.7, t, { pose: "peito", cara: [[0, "feliz"], [d * 0.4, "serio"]], fala: [[0, 1], [d * 0.7, 0]], olhar: 0.7, cima: 0.35 }));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  V2(5, 5, "A mãe de Jesus disse aos que serviam:", (t, d) => {
    const c = chaves(t, [[0, 520, 790, 1.12], [d, 560, 790, 1.02]]);
    return cana(c, t, "noite") + cam(c, clarao(300, 900, 560, 0.7) + mae(280, 1240, 2.4, t, { pose: [[0, "segue2"], [d * 0.5, "prega"]], fala: [[0, 1]], cara: "riso", olhar: 0.7 }) + servente(0, 660, 1235, 2.25, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + servente(1, 900, 1230, 2.2, t, { dir: -1, pose: "ouvido", cara: "feliz", olhar: 0.7 }) + servente(2, 1090, 1262, 2.3, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7, cima: 0.3 }) + g(780, 1290, 0.95, jarro2()) + J2(-130, 1200, 2, t, { pose: "maos", olhar: 0.7 }));
  }, { musica: "caminho", som: [[0.3, "passos"]] }),
  V2(5, 5, "“Fazei tudo o que ele vos disser.”", (t, d) => {
    const c = chaves(t, [[0, 470, 760, 1.12], [d, 560, 760, 1]]);
    return cana([600, 760, 1.4], t, "noite") + clarao(400, 760, 800, 0.8) + cam(c, J2(930, 1390, 2.3, t, { dir: -1, pose: [[0, "maos"], [d * 0.6, "acena"]], cara: "riso", olhar: 0.7 }) + mae(390, 1510, 3.3, t, { pose: [[0, "peito"], [d * 0.35, "segue2"]], fala: 1, cara: "riso", olhar: [[0, 0], [d * 0.35, 0.7], [d * 0.7, 0]] }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  V2(6, 6, "Havia ali seis talhas de pedra,", (t, d) => {
    const c = chaves(t, [[0, 260, 830, 1.32], [d, 540, 800, 1]]);
    return cana(c, t, "noite") + cam(c, vezes(6, (i) => clarao(100 + i * 176, 1080, 200, 0.35)) + fila6(t, 1210, 1.12) + g(980, 905 + 0, 0.95, vira(galinha(t, 1))) + P("menino", -120, 1240, 2, t, { pose: "aponta", cara: "riso", olhar: 0.7 }) + P("menina2", 1260, 1240, 2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "desliza", som: [[0.3, "batida"]] }),
  V2(6, 6, "destinadas às purificações", (t, d) => cana([540, 760, 1.4], t, "noite") + clarao(560, 900, 700, 0.6) + P("idoso", 300, 1480, 2.8, t, { pose: "bandeja", cara: "reza", olhar: 0.7, cima: -0.5 }) + servente(1, 880, 1480, 2.8, t, { dir: -1, pose: "mostra", cara: "feliz", olhar: 0.6, cima: -0.4 }) + g(630, 800, 1.35, jarro2("#cfc4b2", -72)) + jorro(500, 800, 470, 1050, t, AGUA2, 24) + g(470, 1230, 1.6, `<path d="M-120 -30 H120 Q100 40 0 44 Q-100 40 -120 -30Z" fill="#b5703f"/><ellipse cy="-30" rx="120" ry="24" fill="#8f4a26"/><ellipse cy="-28" rx="102" ry="17" fill="${AGUA2}"/>`) + respingo(470, 1190, t % 0.8, 0, 8, 0.35), { som: [[0.1, "agua"]] }),
  V2(6, 6, "que os judeus costumavam fazer;", (t, d) => {
    const c = chaves(t, [[0, 420, 790, 1.08], [d, 640, 790, 1.08]]);
    return cana(c, t, "noite") + cam(c, talhaPedra(1010, 1230, 1.4, t, { cor: AGUA2, n: 0.4 }) + [["homem2", 820, 2.1], ["mulher", 610, 2.05], ["menino", 440, 2.2], ["idosa", 260, 2], ["homem", 40, 2.1], ["menina", -140, 2.2], ["pastor", 1260, 2]].map(([n, x, s], i) => P(n, x, 1240, s, t, { dir: x > 1100 ? -1 : 1, pose: i === 0 ? "estende" : i === 6 ? "maos" : ["maos", "ergue", "peito", "ora", "alegria"][i - 1], cara: i % 2 ? "riso" : "feliz", olhar: 0.6, k: i * 2 })).join("") + pingo(935, 1000, 1190, t, AGUA2, 3));
  }, {}),
  V2(6, 6, "cada uma levava dois ou três barris pequenos.", (t, d) => {
    const q = t > d * 0.55, c = chaves(t, [[0, 540, 780, 1.12], [d, 540, 770, 1.02]]);
    return cana([540, 760, 1.4], t, "noite") + cam(c, clarao(560, 900, 560, 0.6) + g(560, 1500, 1, P("menino", 40, -640 + (q ? 14 : 0) + S(t * 8) * 4, 2.7, t, { pose: q ? "alegria" : "maos", cara: q ? "riso" : "surpresa", olhar: 0.3, cima: 0.2 })) + talhaPedra(590, 1330, 2.45, t) + servente(1, 170, 1330, 2.5, t, { pose: q ? "coca" : "abre", cara: "riso", olhar: 0.7, cima: 0.3 }) + [0, 1, 2].map((i) => g(950 + (i % 2) * 60 - (i === 2 ? 20 : 0), 1330 - (i === 2 ? 130 : i * 6), pop(t, 0.2 + i * 0.35, 0.4), jarro2(["#d98a4a", "#c9723f", "#e0a060"][i], 0, 1.15))).join(""));
  }, { som: [[0.3, "batida"], [1.5, "risada"]] }),
  V2(7, 7, "Jesus lhes disse:", (t, d) => {
    const c = chaves(t, [[0, 440, 790, 1.14], [d, 540, 790, 1.03]]);
    return cana(c, t, "noite") + cam(c, fila6(t, 1165, 0.8, {}, 470, 150) + clarao(260, 880, 600, 0.8) + J2(270, 1240, 2.45, t, { pose: [[0, "maos"], [d * 0.4, "prega"]], fala: [[0, 0], [d * 0.4, 1]], cara: "riso", olhar: 0.7 }) + servente(0, 690, 1250, 2.2, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + servente(2, 900, 1262, 2.3, t, { dir: -1, pose: "ouvido", cara: "surpresa", olhar: 0.7, cima: 0.2 }) + mae(-60, 1220, 2, t, { pose: "ora", olhar: 0.7 }) + servente(1, 1120, 1240, 2.1, t, { dir: -1, pose: "carrega", cara: "feliz", olhar: 0.7 }));
  }, { tr: "funde", musica: "sereno" }),
  V2(7, 7, "“Enchei de água essas talhas.”", (t, d) => {
    const c = chaves(t, [[0, 520, 760, 1.1], [d, 560, 770, 1]]);
    return cana([600, 760, 1.4], t, "noite") + cam(c, [820, 1090, -190].map((x, i) => talhaPedra(x, 1340 - i * 20, 1.9, t)).join("") + clarao(360, 800, 700, 0.8) + J2(360, 1510, 3.1, t, { pose: [[0, "peito"], [d * 0.3, "aponta"]], fala: 1, cara: "riso", olhar: 0.7, cima: -0.1 }));
  }, {}),
  V2(7, 7, "E eles as encheram", (t, d) => {
    const c = chaves(t, [[0, 420, 790, 1.06], [d, 660, 790, 1.06]]), n = cl(t / d);
    return cana(c, t, "noite") + cam(c, talhaPedra(180, 1225, 1.35, t, { cor: AGUA2, n }) + talhaPedra(620, 1225, 1.35, t, { cor: AGUA2, n: n * 0.8 }) + talhaPedra(1060, 1225, 1.35, t, { cor: AGUA2, n: n * 0.6 }) + talhaPedra(-240, 1225, 1.35, t, { cor: AGUA2 }) + talhaPedra(1440, 1225, 1.35, t, { cor: AGUA2, n: 0.3 }) + servente(0, 400, 1250, 2.15, t, { dir: -1, pose: "mostra", cara: "riso", olhar: 0.6 }) + g(262, 775, 1, jarro2("#d98a4a", -78)) + jorro(178, 772, 172, 866, t, AGUA2, 20) + servente(1, 845, 1250, 2.15, t, { dir: -1, pose: "mostra", cara: "riso", olhar: 0.6 }) + g(706, 775, 1, jarro2("#c9723f", -78)) + jorro(622, 772, 614, 866, t, AGUA2, 20) + servente(2, lerp(1420, 1260, t / d), 1270, 2.3, t, { dir: -1, anda: "corre", pose: "ergue", cara: "riso", olhar: 0.6, mao: g(-30, -30, 0.8, jarro2("#e0a060")) }) + respingo(175, 870, t % 0.7, 0, 8, 0.3) + respingo(616, 870, (t + 0.3) % 0.7, 0, 8, 0.3));
  }, { tr: "desliza", som: [[0.1, "agua"], [0.9, "agua"]] }),
  V2(7, 7, "até em cima.", (t, d) => {
    const u = ease(t / (d * 0.5)), c = chaves(t, [[0, 540, 800, 1.18], [d, 540, 800, 1]]);
    return cana([540, 760, 1.4], t, "noite") + cam(c, clarao(540, 700, 560, 0.7) + talhaPedra(20, 1390, 2.1, t, { cor: AGUA2, derrama: 1 }) + talhaPedra(1060, 1390, 2.1, t, { cor: AGUA2, derrama: 1 }) + servente(2, 230, 1330, 2.3, t, { pose: "alegria", cara: "riso", olhar: 0.7, cima: 0.1 }) + servente(0, 850, 1310, 2.2, t, { dir: -1, pose: "ergue", cara: "riso", olhar: 0.7 }) + talhaPedra(540, 1430, 2.7, t, { cor: AGUA2, n: u, derrama: u > 0.95 ? 1 : 0 }) + respingo(540, 720, t, d * 0.45, 22, 0.8));
  }, { som: [[0.2, "agua"], [0.8, "agua"]] }),
  V2(8, 8, "Então Jesus lhes disse: “Tirai agora", (t, d) => {
    const c = chaves(t, [[0, 500, 770, 1.02], [d, 580, 780, 1.12]]), q = d * 0.55, h = 90 * S(cl((t - q) / 0.7) * PI);
    return cana([600, 760, 1.35], t, "noite") + cam(c, clarao(300, 780, 700, 0.8) + J2(290, 1490, 3, t, { pose: [[0, "prega"], [q, "estende"]], fala: 1, cara: "riso", olhar: 0.7 }) + servente(0, 960, 1450, 2.6, t, { dir: -1, pose: "mostra", cara: "surpresa", olhar: 0.6, cima: -0.5 }) + g(690, 990 - 90 + h, 1.05, `<path d="M0 0 V-190" stroke="#8a5a34" stroke-width="17" stroke-linecap="round"/><path d="M-44 0 H44 Q44 62 0 62 Q-44 62 -44 0Z" fill="#b5703f"/><ellipse rx="44" ry="11" fill="${AGUA2}"/>`) + talhaPedra(680, 1560, 2, t, { cor: AGUA2 }));
  }, { tr: "funde", som: [[1.2, "agua"]] }),
  V2(8, 8, "e levai ao encarregado do banquete.”", (t, d) => {
    const c = chaves(t, [[0, 420, 790, 1.08], [d, 640, 790, 1.02]]);
    return cana(c, t, "noite") + cam(c, J2(170, 1240, 2.4, t, { pose: "aponta", fala: 1, cara: "riso", olhar: 0.7 }) + servente(0, 440, 1250, 2.05, t, { pose: "bandeja", cara: "feliz", olhar: 0.7, mao: "" }) + g(440 + 116, 1250 - 116 * 2.05, 1.05, jarro2()) + clarao(900, 820, 380, 0.6) + mestreSala(890, 1170, 2.2, t, { dir: -1, pose: [[0, "abre"], [d * 0.5, "cinge2"]], cara: "riso", olhar: S(t * 2) * 0.7 }) + g(960, 1150, 0.95, mesaFesta(t, 330, { cor: "", tacas: [-0.3, 0.1] })) + mae(-110, 1225, 2, t, { pose: "ora", olhar: 0.7 }) + P("idoso", 1190, 1165, 1.9, t, { dir: -1, pose: "maos", cara: "dorme" }));
  }, {}),
  V2(8, 8, "E eles levaram.", (t, d) => {
    const x = 340 + t * 210, c = [x + 130, 790, 1.06];
    return cana(c, t, "noite") + cam(c, [["mulher2", 260], ["homem2", 640], ["menina", 880], ["idosa", 1150], ["homem", -60]].map(([n, px], i) => P(n, px, 1150, 1.75, t, { dir: i % 2 ? 1 : -1, pose: ["alegria", "palmas"][i % 2], cara: "riso", k: i * 2, olhar: 0.4 })).join("") + servente(0, x + 240, 1250, 2.2, t, { anda: "anda", pose: "bandeja", cara: "surpresa", olhar: [[0, 0.5], [d * 0.4, -0.7], [d * 0.8, 0.5]] }) + g(x + 240 + 126, 1250 - 116 * 2.2 + S(t * 8) * 5, 1.1, jarro2()) + clarao(x + 366, 960, 260, 0.6) + servente(2, x - 20, 1262, 2.3, t, { anda: "corre", pose: "peito", cara: "surpresa", olhar: 0.7 }) + g(x - 260, 1290, 1.1, galinha(t, 1, { cor: "#d9a066" })));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.8, "passos"]] }),
  V2(9, 9, "O encarregado do banquete provou a água", (t, d) => {
    const q = d * 0.55, c = chaves(t, [[0, 540, 780, 1], [d, 540, 750, 1.15]]);
    return cana([540, 760, 1.4], t, "noite") + clarao(540, 800, 760, 0.7) + cam(c, servente(0, 960, 1470, 2.3, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + servente(2, 130, 1480, 2.6, t, { pose: "peito", cara: "surpresa", olhar: 0.7, cima: 0.2 }) + mestreSala(530, 1510, 3.3, t, { pose: [[0, "maos"], [q, "prova"]], cara: [[0, "feliz"], [q + 0.2, "reza"]], olhar: 0.2, cima: [[0, -0.7], [q, 0.2]] }) + (() => { const u = ease((t - q + 0.15) / 0.45); return g(lerp(690, 640, u), lerp(1080, 995, u), 1.7, tacaBarro("#9a3f5a"), -16 * u); })());
  }, { tr: "funde", musica: "gloria", som: [[1.2, "agua"]] }),
  V2(9, 9, "que se tinha transformado em vinho.", (t, d) => {
    const u = cl((t - 0.25) / (d * 0.6)), c = chaves(t, [[0, 540, 760, 1.05], [d, 540, 780, 1.2]]);
    const mist = (a, b, v) => `#${[1, 3, 5].map((i) => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), v)).toString(16).padStart(2, "0")).join("")}`, cor = mist("#6cc0e8", "#8a1f35", u);
    return ret("#3a2444") + clarao(540, 740, 1000, 0.9) + raios(540, 760, 1200, t, 26, 0.25 + 0.35 * u) + cam(c, g(820, 520, 2.1, jarro2("#d98a4a", -76)) + jorro(630, 512, 540, 880, t, mist("#6cc0e8", "#8a1f35", cl(u * 1.6)), 56) + g(540, 1150, 5, `<path d="M-52 -66 H52 Q56 4 12 12 V26 H34 V38 H-34 V26 H-12 V12 Q-56 4 -52 -66Z" fill="#c9723f"/><ellipse cy="-66" rx="52" ry="15" fill="#8f4a26"/><ellipse cy="${n1(-58 - 5 * u)}" rx="${n1(42 + 3 * u)}" ry="11" fill="${cor}"/><path d="M-54 -40 H54" stroke="#f0c98a" stroke-width="8"/>`) + respingo(540, 860, t % 0.6, 0, 12, 0.45).replace(/#dff3ff|#8fd4f5/g, mist("#dff3ff", "#c9405a", u))) + faiscas(540, 840, t, d * 0.4, 34, 700);
  }, { tr: "luz", som: [[0.1, "agua"], [0.6, "coro"]] }),
  V2(9, 9, "Ele não sabia de onde viera,", (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1.1], [d, 540, 760, 1]]);
    return cana([540, 760, 1.4], t, "noite") + clarao(540, 760, 700, 0.6) + cam(c, mestreSala(540, 1510, 3.3, t, { pose: [[0, "prova"], [d * 0.35, "ombros"]], cara: "surpresa", olhar: [[0, -0.7], [d * 0.35, 0.7], [d * 0.7, -0.6]], cima: 0.2 })) + letreiro("?", 330, 480, 220, t, d * 0.3, OURO) + letreiro("?", 760, 440, 170, t, d * 0.5, "#fff");
  }, { som: [[0.8, "vento"]] }),
  V2(9, 9, "mas os serventes sabiam,", (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1], [d, 540, 770, 1.1]]);
    return cana([540, 760, 1.4], t, "noite") + cam(c, clarao(540, 900, 700, 0.6) + servente(0, 270, 1480, 2.8, t, { pose: "cochicha", cara: "riso", olhar: 0.7, tomba: 4 }) + servente(1, 810, 1480, 2.8, t, { dir: -1, pose: [[0, "maos"], [d * 0.5, "cochicha"]], cara: "riso", olhar: 0.7, tomba: 4 }) + servente(2, 545, 1540, 2.9, t, { pose: "maos", cara: [[0, "riso"], [d * 0.6, "feliz"]], olhar: S(t * 4) * 0.7, cima: 0.4 }));
  }, { tr: "desliza", som: [[0.3, "risada"]] }),
  V2(9, 9, "porque tinham sido eles a tirar a água.", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1.06], [d, 540, 780, 1]]), p = pop(t, 0.2, 0.5);
    return cana([540, 760, 1.35], t, "noite") + cam(c, servente(0, 300, 1470, 2.5, t, { pose: "aponta", cara: "riso", olhar: 0.7, cima: 0.4 }) + servente(2, 780, 1490, 2.7, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.5, cima: 0.6 }) + bolha(560, 440, 1.15 * p, `<clipPath id="tl2"><rect x="-208" y="-148" width="416" height="286" rx="110"/></clipPath><g clip-path="url(#tl2)"><rect x="-220" y="-160" width="440" height="320" fill="#8a6a86"/><rect x="-220" y="90" width="440" height="80" fill="#6d5272"/>${[-150, 0, 150].map((x) => talhaPedra(x, 120, 0.72, t, { cor: AGUA2 })).join("")}${g(-2, -60 - 30 * Math.abs(S(t * 3)), 0.5, `<path d="M0 0 V-190" stroke="#c98a5a" stroke-width="20" stroke-linecap="round"/><path d="M-44 0 H44 Q44 62 0 62 Q-44 62 -44 0Z" fill="#b5703f"/><ellipse rx="44" ry="11" fill="${AGUA2}"/>`)}</g>`, -1));
  }, { som: [[0.4, "agua"]] }),
  V2(9, 9, "Então o encarregado chamou o noivo", (t, d) => {
    const c = chaves(t, [[0, 420, 790, 1.08], [d, 620, 790, 1.02]]), q = d * 0.45;
    return cana(c, t, "noite") + cam(c, g(960, 1190, 0.85, dossel(t, 0, 0)) + noiva(1060, 1205, 2, t, { dir: -1, pose: "ora", olhar: 0.5 }) + coroa(1060, 1205 - 268 * 2, 1.25) + noivo(lerp(850, 740, sai((t - q) / (d - q))), 1225, 2.15, t, { dir: -1, anda: t > q ? "anda" : 0, pose: [[0, "maos"], [q, "peito"]], cara: [[0, "riso"], [q * 0.7, "surpresa"]], olhar: 0.7 }) + mestreSala(270, 1235, 2.3, t, { pose: [[0, "acena"], [q, "grita"]], fala: 2, cara: "riso", olhar: 0.7 }) + P("idoso", 30, 1220, 1.9, t, { pose: "orelha", cara: "surpresa", olhar: 0.7 }) + P("mulher2", -190, 1220, 1.9, t, { pose: "palmas", cara: "riso", olhar: 0.5 }));
  }, { tr: "desliza", musica: "caminho", som: [[0.2, "estouro"]] }),
  V2(10, 10, "e lhe disse:", (t, d) => cana([540, 760, 1.4], t, "noite") + clarao(540, 800, 700, 0.6) + cam([540, 760, 1 + 0.06 * (t / d)], mestreSala(310, 1490, 3, t, { pose: "abraco", cara: "riso", fala: 1, olhar: 0.7, tomba: 3 }) + noivo(790, 1490, 2.9, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 })), {}),
  V2(10, 10, "“Todo homem serve primeiro o vinho bom", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1.06], [d, 540, 780, 1]]);
    return cana(c, t, "dia") + cam(c, clarao(540, 760, 460, 0.8) + P("homem2", 540, 1130, 2.1, t, { pose: "ergue", cara: "riso", olhar: S(t * 2) * 0.5, mao: g(0, 6, 1.1, jarro2("#e8b04a")) }) + [["mulher", 90, "brinda"], ["idoso", 990, "brinda"], ["homem", -150, "palmas"], ["idosa", 1220, "palmas"]].map(([n, x, q], i) => P(n, x, 1140, 2, t, { dir: x < 540 ? 1 : -1, pose: q, cara: "riso", olhar: 0.6, k: i, mao: q === "brinda" ? g(0, 26, 0.95, tacaBarro()) : "" })).join("") + g(540, 1130, 1.15, mesaFesta(t, 620, { pano: 1080, tacas: [-0.3, -0.1, 0.14, 0.34] })) + estrelinha(700, 560, 1.7 * Math.abs(S(t * 4)), 0) + estrelinha(400, 600, 1.3 * Math.abs(S(t * 4 + 1)), 0));
  }, { tr: "luz", som: [[0.3, "risada"]] }),
  V2(10, 10, "e, quando os convidados já beberam bastante,", (t, d) => {
    const c = chaves(t, [[0, 400, 790, 1.1], [d, 680, 790, 1.1]]);
    return cana(c, t, "noite") + cam(c, [["idoso", 190, "dorme", 8], ["homem", 450, "riso", -7], ["homem2", 700, "riso", 7], ["pastor", 930, "dorme", -9], ["idosa", -60, "riso", 3], ["mulher", 1180, "riso", -3]].map(([n, x, cara, r], i) => P(n, x, 1150, 2.05, t, { dir: i % 2 ? 1 : -1, pose: ["cruza", "abraco", "abraco", "cruza", "maos", "palmas"][i], cara, tomba: r + S(t * 2.4 + i) * 4, k: i * 2, olhar: 0.3 })).join("") + g(540, 1130, 1.15, mesaFesta(t, 700, { pano: 1080, cor: "", tacas: [-0.52, -0.3, -0.05, 0.2, 0.4] })) + [190, 930].map((x, i) => vezes(3, (j) => { const v = (t * 0.6 + j / 3) % 1; return `<text x="${n1(x + 90 + 60 * v)}" y="${n1(690 - 190 * v)}" font-family="Literata" font-weight="700" font-size="${n1(34 + 40 * v)}" fill="#fff" stroke="#2a1608" stroke-width="6" paint-order="stroke" opacity="${S(v * PI).toFixed(2)}">z</text>`; })).join(""));
  }, { som: [[0.5, "risada"]] }),
  V2(10, 10, "serve o inferior.", (t, d) => {
    const q = d * 0.45, c = chaves(t, [[0, 540, 770, 1], [d, 540, 760, 1.12]]);
    return cana([540, 760, 1.4], t, "tarde") + cam(c, P("homem2", 890, 1490, 2.5, t, { dir: -1, pose: "acena", cara: "feliz", olhar: 0.6 }) + g(640, 760, 1.3, jarro2("#8a7a6a", -76)) + (t < q ? jorro(522, 754, 474, 1010, t, "#a8705a", 18) : "") + P("homem", 330, 1480, 2.9, t, { pose: [[0, "maos"], [q, "prova"], [q + 0.5, "nega"]], cara: [[0, "feliz"], [q + 0.25, "surpresa"], [q + 0.6, "triste"]], olhar: 0.5, cima: -0.2, roupa: { tunica: "#a9c3d6", manto: "#c98a5a", faixa: "#54708a", pele: 0, cabelo: "#6b4a2a", barba: 1 } }) + g(t < q ? 470 : lerp(470, 430, ease((t - q) / 0.2)), t < q ? 1090 : lerp(1090, 1000, ease((t - q) / 0.2)), 1.45, tacaBarro("#a8705a")));
  }, { som: [[0.2, "agua"], [1, "risada"]] }),
  V2(10, 10, "Tu, ao contrário,", (t, d) => cana([540, 760, 1.4], t, "noite") + clarao(700, 760, 700, 0.6) + cam([560, 760, 1 + 0.08 * (t / d)], mestreSala(290, 1480, 2.9, t, { pose: "segue2", cara: "riso", fala: 1, olhar: 0.7 }) + noivo(830, 1500, 3, t, { dir: -1, pose: [[0, "peito"], [d * 0.45, "ombros"]], cara: "surpresa", olhar: 0.6 })), { tr: "funde" }),
  V2(10, 10, "guardaste o vinho bom até agora.”", (t, d) => {
    const c = chaves(t, [[0, 540, 790, 1.12], [d, 540, 780, 1]]);
    return cana(c, t, "noite") + cam(c, clarao(540, 700, 620, 0.9) + noiva(965, 1220, 2.05, t, { dir: -1, pose: "palmas", olhar: 0.6 }) + coroa(965, 1220 - 268 * 2.05, 1.25) + noivo(210, 1225, 2.15, t, { pose: "palmas", olhar: 0.5 }) + mestreSala(500, 1250, 2.4, t, { pose: "brinda", fala: 1, cara: "riso", olhar: 0.3, cima: 0.4, mao: g(0, 26, 1.1, tacaBarro("#8a1f35")) }) + P("idoso", -190, 1230, 2, t, { pose: "brinda", cara: "riso", mao: g(0, 26, 0.95, tacaBarro("#8a1f35")), olhar: 0.6 }) + P("mulher", 1230, 1230, 2, t, { dir: -1, pose: "palmas", cara: "riso", mao: "", olhar: 0.6 }) + P("menino", -400, 1250, 2.1, t, { pose: "alegria", cara: "riso" }) + P("homem2", 1450, 1230, 2, t, { dir: -1, pose: "ergue", cara: "riso", mao: pandeiro(t, 0.9) })) + flores(t, 16);
  }, { som: [[0.2, "risada"], [0.9, "coro"]] }),
  V2(11, 11, "Foi com este milagre, em Caná da Galileia,", (t, d) => {
    const c = chaves(t, [[0, 540, 830, 1.2], [d, 540, 780, 1]]);
    return cana(c, t, "noite", {}) + cam(c, vezes(6, (i) => clarao(100 + i * 176, 1160, 200, 0.45)) + J2(540, 1130, 2.1, t, { pose: "abre", cara: "feliz" }) + fila6(t, 1260, 1.02, (i) => ({ cor: "#8a1f35" })) + mae(-160, 1200, 2, t, { pose: "ora", olhar: 0.6 }) + quem2("joao", 1260, 1200, 2, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.6 })) + faiscas(540, 960, t, 0.4, 30, 620);
  }, { tr: "luz", musica: "gloria", som: [[0.2, "coro"]] }),
  V2(11, 11, "que Jesus deu início aos seus milagres.", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.14], [d, 540, 760, 1]]), u = t / d, m = (i) => pop(t, 0.35 + i * 0.3, 0.5);
    const disco = (x, y, i, cor, cont) => (m(i) <= 0 ? "" : g(x, y, m(i) * 0.82, `<circle r="196" fill="#fff8e4"/><clipPath id="d2${i}"><circle r="178"/></clipPath><g clip-path="url(#d2${i})"><rect x="-200" y="-200" width="400" height="400" fill="${cor}"/>${cont}</g><circle r="188" fill="none" stroke="${OURO}" stroke-width="12"/>`));
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 90, 900), 0.12) + clarao(540, 960, 900, 0.8) + raios(540, 900, 1200, t, 24, 0.3) + cam(c, `<path d="M-900 1180 Q540 1130 2200 1180 V2500 H-900Z" fill="#5a4a74"/>` + disco(195, 520, 0, "#8a6a86", talhaPedra(0, 140, 1.05, t, { cor: "#8a1f35" })) + disco(540, 405, 1, "#bfe6f7", `<rect x="-200" y="70" width="400" height="140" fill="#a8cf7a"/>${g(0, 70, 0.95, cesto(vezes(8, (i) => g(-62 + (i % 5) * 31, -34 - Math.floor(i / 5) * 24, 0.75, pao(), (sem(i) - 0.5) * 50)) + g(34, -72, 0.8, peixe(), -30)))}`) + disco(885, 520, 2, "#8fd0ee", `<rect x="-200" y="60" width="400" height="160" fill="#3a97c8"/>${g(0, 64, 0.42, barco(t), S(t * 2) * 4)}`) + J2(540, 1255, 2.2, t, { pose: [[0, "peito"], [0.4, "abre"]], cara: "riso", cima: 0.2 }));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  V2(11, 11, "Assim manifestou a sua glória,", (t, d) => {
    const u = sai(t / (d * 0.7)), c = chaves(t, [[0, 540, 780, 1.16], [d, 540, 760, 1]]);
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 700, 1300 * u, 1) + raios(540, 700, 1600 * u, t, 30, 0.7) + cam(c, `<path d="M-900 1160 Q540 1110 2200 1160 V2500 H-900Z" fill="#cf9a58"/>` + J2(540, 1290, 2.95, t, { pose: [[0, "peito"], [0.3, "abre"]], cara: "feliz", cima: [[0, 0], [0.5, 0.3]] })) + faiscas(540, 700, t, 0.2, 34, 900);
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  V2(11, 11, "e os seus discípulos creram nele.", (t, d) => {
    const c = chaves(t, [[0, 540, 790, 1.1], [d, 540, 780, 0.99]]);
    return cana(c, t, "noite") + cam(c, clarao(540, 850, 640, 0.9) + J2(540, 1170, 2.3, t, { pose: "maos", cara: "riso", olhar: S(t * 2) * 0.6 }) + [["natanael", 250], ["pedro", 830], ["andre", 20], ["joao", 1060], ["tiago", -210], ["filipe", 1290]].map(([n, x], i) => quem2(n, x, 1250, 2.1, t, { dir: x < 540 ? 1 : -1, ajoelha: i < 2 ? [[0.3, 0], [0.8, 1]] : 0, pose: i % 2 ? "ora" : "peito", cara: i % 3 === 1 ? "surpresa" : "riso", olhar: 0.7, cima: 0.4 })).join(""));
  }, { tr: "funde", som: [[0.5, "sombra"]] }),
  V2(12, 12, "Depois disso, foram para Cafarnaum,", (t, d) => {
    const x = 240 + t * 90, c = [x + 330, 780, 1];
    return praia(c, t, "dia") + cam(c, [1150, 1350, 1560, 1760].map((px, i) => g(px, 1120 - (i % 2) * 24, 1, casa(200, 230 + (i % 3) * 50, ["#e8cfa6", "#f1dcb8", "#dfc297"][i % 3]))).join("") + `<path d="M-900 1160 Q500 1130 2600 1160 V1290 Q500 1260 -900 1290Z" fill="#efd9a0"/>` + quem2("pedro", x - 90, 1220, 1.75, t, { anda: "anda", cara: "riso", olhar: 0.6, pose: "aponta" }) + quem2("joao", x + 100, 1230, 1.7, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + mae(x + 480, 1225, 1.8, t, { anda: "anda", olhar: 0.6 }) + J2(x + 700, 1225, 2, t, { anda: "anda", cara: "riso", olhar: [[0, 0.6], [d * 0.5, -0.6]] }) + P("homem", x + 290, 1220, 1.75, t, { anda: "anda", cara: "feliz", olhar: 0.6, roupa: PARENTES[0] }) + g(x - 330, 1285, 1.1, cabra(t, 0, { anda: 1 }))) + letreiro("Cafarnaum", 540, 380, 120, t, d * 0.35, "#fff", 0.04);
  }, { tr: "luz", musica: "caminho", som: [[0.2, "passos"], [1, "agua"]] }),
  V2(12, 12, "ele, sua mãe, seus irmãos", (t, d) => {
    const c = chaves(t, [[0, 420, 780, 1.12], [d, 620, 790, 1.02]]);
    return praia(c, t, "dia") + cam(c, clarao(330, 860, 520, 0.7) + J2(200, 1230, 2.35, t, { pose: [[0, "maos"], [d * 0.5, "peito"]], cara: "riso", olhar: 0.6 }) + mae(480, 1235, 2.2, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.6 }) + PARENTES.map((r, i) => P("homem", 745 + i * 215, 1230 + (i % 2) * 18, 2.1, t, { dir: -1, pose: ["peito", "maos", "peito"][i], cara: i === 1 ? "riso" : "feliz", olhar: 0.6, k: i * 3, roupa: r })).join("") + g(30, 1290, 1.2, gaivota(t)));
  }, {}),
  V2(12, 12, "e seus discípulos,", (t, d) => {
    const c = chaves(t, [[0, 440, 790, 1.1], [d, 640, 790, 1.06]]);
    return praia(c, t, "dia") + cam(c, g(1240, 1120, 1.1, barco(t, "", { semVela: 1 })) + [["natanael", 60, "abraco"], ["filipe", 290, "palmas"], ["andre", 530, "maos"], ["pedro", 770, "peito"], ["joao", 1010, "acena"], ["tiago", -170, "maos"]].map(([n, x, q], i) => quem2(n, x, 1230 + (i % 2) * 20, 2.15, t, { dir: x < 540 ? 1 : -1, pose: q, cara: "riso", olhar: S(t * 2 + i) * 0.6, mao: q === "ergue" ? g(6, -10, 1.1, peixe(1, "#ff9b54"), -70) : "" })).join(""));
  }, { som: [[0.3, "risada"], [1, "agua"]] }),
  V2(12, 12, "mas não ficaram ali muitos dias.", (t, d) => {
    const x = 340 + t * 130, c = [x + 60, 780, 1.02], u = t / d;
    return campo(c, t, "tarde") + clarao(820, lerp(500, 640, u), 520, 0.9) + `<circle cx="820" cy="${n1(lerp(500, 640, u))}" r="84" fill="#ffe2a0"/>` + cam(c, emFila(t, x - 40, 1200, 1.6, ["pedro", "andre", "joao", "filipe"], 165) + mae(x + 130, 1215, 1.75, t, { anda: "anda", olhar: 0.6 }) + J2(x + 340, 1220, 1.95, t, { anda: "anda", pose: "aponta", cara: "riso", olhar: 0.6 }) + P("menina", x - 1040 + 380, 1235, 1.8, t, { pose: "acena", cara: "riso", olhar: 0.6 })) + bando(200 + 500 * u, 380, t, 5, "#7a4a3a");
  }, { tr: "funde", som: [[0.2, "passos"], [1.1, "vento"]] }),
];
