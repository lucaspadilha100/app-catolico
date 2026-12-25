// inclui: sexta1-noite.js
const OUVINTES = [["idosa", {}], ["menino", {}], ["homem", { tunica: "#c9a23f", manto: "#3f8f86", pele: 2, cabelo: "#1d120a" }], ["mulher", { tunica: "#e8c9a4", manto: "#7a5aa0", veu: "#7a5aa0", pele: 3, cabelo: "#2a1a10" }], ["pastor", {}], ["menina", {}], ["homem2", { tunica: "#8fb05f", manto: "#6a5a8a", pele: 0, cabelo: "#8a5527" }]];
const ouvinte = (i, x, y, s, t, o = {}) => P(OUVINTES[i % 7][0], x, y, s, t, { k: i * 1.7, cara: "feliz", olhar: 0.6, cima: 0.3, ...o, roupa: OUVINTES[i % 7][1] });
const pregacao = (c, t) => colinas(c, t, "dia") + cam(c, clarao(540, 700, 620, 0.7) + ouvinte(0, 130, 1200, 1.6, t) + ouvinte(2, -110, 1170, 1.65, t) + ouvinte(5, 290, 1235, 1.6, t) + ouvinte(4, 1200, 1170, 1.65, t, { dir: -1 }) + ouvinte(3, 960, 1200, 1.7, t, { dir: -1 }) + ouvinte(1, 800, 1235, 1.6, t, { dir: -1 }) + ouvinte(6, -330, 1210, 1.65, t) + ouvinte(0, 1420, 1210, 1.6, t, { dir: -1 }) + J(540, 1150, 2.1, t, { pose: "abre", fala: 1, cara: "feliz", olhar: S(t * 1.6) * 0.5 }));

const portico1 = (c, t) => cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 70, 700), 0.1) + cam(c, lua(540, 560, 70), 0.12) + cam(c, `<path d="M-900 -300 H2000 V1130 H800 V720 Q540 420 280 720 V1130 H-900Z" fill="#4c4f7c"/><path d="M280 1130 V720 Q540 420 800 720 V1130" fill="none" stroke="#6d70a2" stroke-width="34"/><path d="M-900 1120 H2100 V2400 H-900Z" fill="#474b75"/><path d="M280 1120 H800 L980 2300 H100Z" fill="#59608f" opacity=".6"/>`) + cam(c, [100, 980].map((x, i) => g(x, 800, 1.2, tocha(t + i))).join(""));
POSES.noPeito1 = (t) => ({ d: [-14, -130 + S(t * 2) * 2], e: [14, -118 + S(t * 2) * 2], frente: 1 });
POSES.olhaMao = (t) => ({ d: [44, -128 + S(t * 2) * 2], e: [-58, -84], frente: 1 });

const planos = [
  S1(3, 3, "Lc 22,54", "Então prenderam Jesus", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return getsemani([540, 740, 1.25], t, { semArvore: 1, lua: [200, 330, 66] }) + cam(c, clarao(540, 820, 760, 0.45) + tropa(t, [[-170, "t"], [60, ""], [1010, "t"], [1240, ""]], 1230, 2.05, (i, x) => ({ dir: x < 540 ? 1 : -1, olhar: 0.7 })) + halo(540, 1260, 2.4, 0.9) + PR(540, 1260, 2.4, t, { olhar: 0, cima: [[0, -0.5], [0.9, 0.1]] }));
  }, { tr: "funde", som: [[0.2, "sombra"]] }),
  S1(4, 3, "Lc 22,54", "e o levaram à casa do sumo sacerdote.", (t, d) => {
    const u = t / d, x = lerp(150, 430, u), c = [lerp(470, 560, u), 780, lerp(1, 1.1, u)];
    return casarao(c, t) + cam(c, tropa(t, [[x - 260, "t"], [x - 130, ""]], 1190, 1.12, () => ({ anda: "anda", olhar: 0.5 })) + halo(x + 10, 1205, 1.25, 0.9) + PR(x + 10, 1205, 1.25, t, { anda: "anda", olhar: 0.5 }) + tropa(t + 1, [[x + 150, "t"], [x + 280, ""]], 1190, 1.12, () => ({ anda: "anda", olhar: 0.5 })));
  }, { tr: "funde", som: [[0.1, "passos"], [1.2, "passos"]] }),
  S1(5, 5, "Lc 22,54", "Pedro o seguia de longe.", (t, d) => {
    const u = t / d, c = [lerp(500, 580, u), 780, 1.05];
    return rua(c, t, "noite", 0.6) + cam(c, tropa(t, [[840 + u * 90, "t"], [940 + u * 90, ""]], 1110, 0.8, () => ({ anda: "anda" })) + clarao(890 + u * 90, 1000, 230, 0.55) + `<rect x="-60" y="60" width="250" height="1180" fill="#4a4f80"/><rect x="150" y="60" width="40" height="1180" fill="#2f3460"/>` + pedro(lerp(210, 380, u), 1240, 2.2, t, { anda: "anda", pose: "abraca", olhar: 0.8 }));
  }, { pausa: 0.6, som: [[0.2, "passos"]] }),
  S1(6, 6, "Jo 18,19", "Enquanto isso, o sumo sacerdote interrogou Jesus", (t, d) => {
    const c = chaves(t, [[0, 420, 790, 1.12], [d, 560, 780, 1.04]]), u = ease(t / 1.6);
    return conselho([540, 740, 1.1], t) + contra(0.15) + cam(c, guarda(1, 1080, 1220, 1.9, t, { dir: -1, olhar: 0.6, pose: "maos" }) + guarda(4, -110, 1220, 1.9, t, { olhar: 0.6, pose: "maos" }) + halo(780, 1250, 2.2, 0.9) + PR(780, 1250, 2.2, t, { dir: -1, olhar: 0.5 }) + chefe(0, lerp(120, 330, u), 1245, 2.25, t, { anda: u < 0.95 ? "anda" : 0, pose: [[0, "maos"], [1.7, "acolhe"]], fala: [[0, 0], [1.8, 1]], olhar: 0.7 }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  S1(7, 6, "Jo 18,19", "a respeito dos seus discípulos e da sua doutrina.", (t, d) => conselho([540, 740, 1.35], t) + clarao(430, 900, 560, 0.35) + chefe(0, 330, 1470, 2.75, t, { pose: "queixo", fala: 1, olhar: 0.8, cima: 0.5 }) + sonho(690, 470, 1.12 * pop(t, 0.15, 0.5), "s1a", `<rect x="-300" y="-220" width="600" height="440" fill="#bfe6f5"/><path d="M-300 90 Q-60 40 300 100 V230 H-300Z" fill="#b9d08a"/>` + ap("pedro", -205, 196, 0.86, t, { olhar: 0.7 }) + ap("joao", -110, 206, 0.84, t, { olhar: 0.7 }) + J(18, 200, 1.02, t, { pose: "prega", fala: 1 }) + ap("tiago", 138, 206, 0.84, t, { dir: -1, olhar: 0.7 }) + ap("andre", 228, 196, 0.86, t, { dir: -1, olhar: 0.7 }), -1)),
  S1(8, 8, "Jo 18,20", "Jesus lhe respondeu: “Eu falei abertamente ao mundo.”", emDois(0.4, (t, d) => conselho([540, 720, 1.4], t, { semLuz: 1 }) + contra(0.2) + clarao(540, 760, 860, 0.85) + PR(540, 1480, lerp(3.2, 3.3, t / d), t, { fala: [[0, 0], [0.9, 1]], olhar: [[0, 0.4], [0.9, 0.5]], cima: 0 }), (t, d) => pregacao([540, 790, lerp(1, 1.08, t / d)], t)), { tr: "funde", som: [[1.8, "passaros"]] }),
  S1(9, 9, "Jo 18,21", "“Por que me interrogas?", (t, d) => conselho([540, 740, 1.3], t) + contra(0.15) + clarao(690, 780, 700, 0.75) + PR(700, 1400, 2.8, t, { dir: -1, fala: [[0, 1], [d - 0.3, 0]], olhar: 0.7 }) + chefe(0, 190, 1400, 2.6, t, { pose: "queixo", olhar: 0.7 }), { tr: "funde" }),
  S1(10, 10, "Jo 18,21", "Interroga os que ouviram o que eu lhes disse.”", (t, d) => {
    const c = [lerp(420, 660, ease(t / d)), 800, 1.1];
    return colinas([540, 740, 1.15], t, "ouro") + cam(c, clarao(540, 800, 700, 0.5) + [2, 0, 5, 3, 1, 6, 4, 0].map((k, i) => ouvinte(k, -260 + i * 230, 1235 + (i % 2) * 34, [2.1, 2, 2.1][i % 3], t, { dir: i % 2 ? -1 : 1, olhar: 0, cima: 0, pose: ["noPeito1", "ora", "maos", "noPeito1"][i % 4], cara: i % 3 ? "feliz" : "sereno" })).join(""));
  }, { tr: "luz", pausa: 0.5, som: [[0.3, "coro"]] }),
  S1(11, 11, "Jo 18,22", "Quando ele disse isso,", (t, d) => {
    const c = zum(t, d, 1.04, 1.1);
    return conselho([540, 740, 1.2], t) + contra(0.25) + cam(c, guarda(2, 170, 1290, 2.35, t, { pose: "maos", cara: [[0, "serio"], [0.5, "bravo"]], olhar: [[0, 0.2], [0.5, 0.8]] }) + halo(690, 1320, 2.5, 0.9) + PR(690, 1320, 2.5, t, { olhar: 0.5 }));
  }, { tr: "funde" }),
  S1(12, 11, "Jo 18,22", "um dos guardas que estavam ali", (t, d) => conselho([420, 740, 1.4], t) + contra(0.35) + guarda(2, lerp(300, 480, ease(t / d)), 1440, lerp(2.7, 3, ease(t / d)), t, { anda: "anda", cara: "bravo", olhar: 0.8 }), { som: [[0.1, "passos"]] }),
  S1(13, 11, "Jo 18,22", "deu uma bofetada em Jesus, dizendo:", (t, d) => {
    const q = d * 0.42, k = t < q ? 0 : 1, breu = Math.max(0, 1 - Math.abs(t - q - 0.12) / 0.3), u = ease((t - q) / 0.5);
    return paredeDeSombra(t, 0.75 - 0.2 * k) + sombras(t, [[lerp(120, 200, ease(t / q)), 1, k ? "maos" : "alto"]], 1230, 2.5, 0.62) + g(700, 1240, 1, luzDele(0, 0, 2.25, t, { inclina: 0 }), 15 * u) + feixe(700, -200, 700, 1240, 60, 300, 0.4 * u) + op(breu * 0.96, ret("#0d0a1c"));
  }, { som: [[1.1, "sombra"]], pausa: 0.5 }),
  S1(14, 11, "Jo 18,22", "“É assim que respondes ao sumo sacerdote?”", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return conselho([540, 740, 1.25], t) + contra(0.3) + cam(c, chefe(0, 1090, 1260, 2.2, t, { dir: -1, pose: "maos", olhar: 0.6, cara: "surpresa" }) + halo(760, 1330, 2.45, 0.85) + PR(760, 1330, 2.45, t, { dir: -1, cara: "triste", cima: -0.7, olhar: 0.2, inclina: [[0, 9], [d, 4]] }) + guarda(2, 280, 1320, 2.5, t, { pose: "acolhe", fala: 1, cara: "bravo", olhar: 0.7 }));
  }, { tr: "funde" }),
  S1(15, 15, "Jo 18,23", "Jesus lhe disse:", (t, d) => conselho([540, 720, 1.4], t, { semLuz: 1 }) + contra(0.3) + clarao(540, 760, 860, 0.85) + PR(540, 1490, 3.3, t, { inclina: [[0, 6], [0.9, 0]], olhar: [[0, 0], [0.8, -0.5]], cima: [[0, -0.8], [0.8, 0]] })),
  S1(16, 15, "Jo 18,23", "“Se falei mal, dá testemunho do mal;", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return conselho([540, 740, 1.25], t) + contra(0.2) + cam(c, clarao(730, 780, 640, 0.85) + guarda(2, 240, 1330, 2.45, t, { pose: "maos", cara: [[0, "bravo"], [1.2, "serio"]], olhar: 0.7 }) + PR(750, 1340, 2.6, t, { dir: -1, fala: 1, olhar: 0.7 }));
  }),
  S1(17, 15, "Jo 18,23", "mas, se falei bem, por que me feres?”", (t, d) => {
    const u = ease(t / d);
    return conselho([420, 740, 1.4], t) + contra(0.3 - 0.2 * u) + clarao(820, 700, 760, 0.6 + 0.3 * u) + guarda(2, 330, 1430, lerp(2.9, 3.05, u), t, { pose: [[0, "maos"], [1.7, "olhaMao"]], cara: [[0, "serio"], [1.3, "triste"]], olhar: [[0, 0.7], [1.9, 0.3]], cima: [[0, 0.1], [1.9, -0.8]] }) + PR(820, 1430, 2.9, t, { dir: -1, fala: [[0, 1], [d - 0.9, 0]], cara: "triste", olhar: 0.7 });
  }, { pausa: 1.1 }),

  S1(18, 18, "Mc 14,55", "Os chefes dos sacerdotes e todo o conselho", (t, d) => {
    const c = chaves(t, [[0, 780, 800, 1.12], [d, 360, 800, 1.12]]);
    return sessao(t, c, (i) => ({ pose: ["maos", "queixo", "escreve", "peito"][i % 4], olhar: i % 2 ? 0.7 : -0.5, fala: i % 3 === 0 ? 1 : 0 }));
  }, { tr: "funde", musica: "tenso", som: [[0.3, "porta"]] }),
  S1(19, 18, "Mc 14,55", "procuravam algum testemunho contra Jesus", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return conselho(c, t) + cam(c, chefe(2, 230, 1240, 2.15, t, { pose: "escreve", olhar: [[0, 0.7], [0.8, -0.5]], cima: -0.5 }) + chefe(6, 810, 1240, 2.15, t, { dir: -1, pose: "procura", olhar: [[0, 0.7], [0.9, -0.7]] }) + chefe(5, 1070, 1225, 2, t, { dir: -1, pose: "queixo", olhar: 0.6 }) + chefe(4, -40, 1225, 2, t, { pose: "queixo", olhar: 0.6 }) + g(520, 1215, 1.2, mesa(260, g(-60, -80, 0.55, rolo(t, 1, 1, 5)) + g(150, -64, 0.45, rolo(t, 1, 0.3, 0)))));
  }),
  S1(20, 18, "Mc 14,55", "para condená-lo à morte, mas não encontravam.", (t, d) => {
    const c = zum(t, d, 1.1, 1), k = d * 0.5;
    return conselho(c, t, { semLuz: 1 }) + contra(0.45) + cam(c, op(1 - 0.6 * ease((t - k) / 0.8), sombras(t, [[-60, 1, "aponta"], [150, 1, "aponta"], [940, -1, "aponta"], [1150, -1, "aponta"]], 1200, 2.3, 0.6)) + feixe(540, -200, 540, 1240, 80, 330, 0.5) + halo(540, 1235, 2.2, 1) + PR(540, 1235, 2.2, t, { olhar: 0, cima: [[0, -0.4], [1.4, 0.2]] }));
  }, { pausa: 0.6, som: [[0.3, "sombra"]] }),
  S1(21, 21, "Mc 14,60", "Então o sumo sacerdote se levantou no meio do conselho", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.3) / 0.9);
    return sessao(t, c, () => ({ olhar: 0.7, cima: 0.3 * u }), { vao: [540, 120] }) + cam(c, chefe(0, 540, lerp(1330, 1220, u), lerp(2, 2.3, u), t, { pose: u > 0.9 ? "peito" : "maos", olhar: 0 }));
  }, { tr: "funde", som: [[0.4, "batida"]] }),
  S1(22, 21, "Mc 14,60", "e perguntou a Jesus:", (t, d) => {
    const c = zum(t, d, 1.12, 1);
    return sessao(t, c, () => ({ olhar: 0.7 })) + cam(c, halo(740, 1235, 1.95, 0.9) + PR(740, 1235, 1.95, t, { dir: -1, olhar: 0.5 }) + chefe(0, lerp(150, 340, ease(t / 1)), 1235, 2, t, { anda: t < 1 ? "anda" : 0, pose: t < 1 ? undefined : "maos", olhar: 0.7 }));
  }, { som: [[0.1, "passos"]] }),
  S1(23, 21, "Mc 14,60", "“Não respondes nada", (t, d) => conselho([540, 740, 1.4], t) + clarao(960, 780, 620, 0.4) + chefe(0, 470, 1470, 2.95, t, { pose: "acolhe", fala: 1, olhar: 0.7 })),
  S1(24, 21, "Mc 14,60", "ao que estes testemunham contra ti?”", (t, d) => {
    const c = chaves(t, [[0, 400, 780, 1.08], [d, 680, 780, 1.08]]);
    return conselho(c, t) + cam(c, [0, 1, 2, 3].map((k, i) => teste(k, -60 + i * 260, 1260 + (i % 2) * 20, 2.05, t, { pose: i % 2 ? "maos" : "peito", cara: "serio", olhar: [0.7, -0.4, 0.3, -0.6][i], cima: -0.3 })).join("") + chefe(0, 1010, 1270, 2.3, t, { dir: -1, pose: "acolhe", fala: 1, olhar: 0.7 }));
  }),
  S1(25, 25, "Mc 14,61", "Mas ele ficou em silêncio e nada respondeu.", (t, d) => conselho([540, 720, 1.35], t, { semLuz: 1 }) + contra(0.35) + clarao(540, 780, 860, 0.85) + PR(540, 1480, lerp(3.1, 3.5, ease(t / d)), t, { olhar: 0, cima: [[0, -0.3], [1.6, 0]], cara: [[0, "reza"], [1.4, "sereno"]] }) + poeira(t, 16), { tr: "funde", pausa: 1.1, som: [[0.6, "vento"]] }),
  S1(26, 26, "Mc 14,61", "O sumo sacerdote o interrogou de novo:", (t, d) => {
    const c = zum(t, d, 1.04, 1.1);
    return sessao(t, c, () => ({ olhar: 0.7 }), { vao: [760, 10] }) + cam(c, halo(790, 1245, 2.2, 0.9) + PR(790, 1245, 2.2, t, { dir: -1, olhar: 0.5 }) + chefe(0, 330, 1250, 2.25, t, { pose: [[0, "peito"], [0.6, "acolhe"]], fala: [[0, 0], [0.7, 1]], olhar: 0.7 }));
  }, { tr: "funde" }),
  S1(27, 26, "Mc 14,61", "“És tu o Cristo, o Filho de Deus bendito?”", (t, d) => {
    const u = ease(t / d);
    return conselho([540, 740, 1.35], t, { semLuz: 1 }) + contra(0.25) + clarao(760, 780, 760, 0.55 + 0.35 * u) + PR(770, 1420, lerp(2.7, 2.85, u), t, { dir: -1, olhar: [[0, 0.6], [2, 0.1]], cima: [[0, 0], [2, 0.4]] }) + chefe(0, lerp(190, 230, u), 1430, 2.7, t, { pose: "oferece", fala: [[0, 1], [d - 0.4, 0]], olhar: 0.7 });
  }, { pausa: 0.7 }),
  S1(28, 28, "Mc 14,62", "Jesus disse: “Eu o sou.", (t, d) => { const u = ease((t - 0.8) / 1); return conselho([540, 720, 1.4], t, { semLuz: 1 }) + clarao(540, 740, 1000 * (0.7 + 0.5 * u), 1) + raios(540, 740, 1500 * u, t, 34, 0.5) + feixe(540, -200, 540, 1400, 130, 620, 0.5 * u) + PR(540, 1500, lerp(3.3, 3.5, ease(t / d)), t, { fala: [[0, 0], [1.2, 1], [d - 0.3, 0]], olhar: 0, cima: 0.15 }); }, { tr: "luz", musica: "gloria", som: [[0.9, "coro"]] }),
  S1(29, 29, "Mc 14,62", "E vereis o Filho do Homem", (t, d) => {
    const u = ease(t / d), c = [540, lerp(860, 760, u), 1.03];
    return cam(c, ceu("madrugada"), 0.08) + op(u, cam(c, ceu("ouro"), 0.08)) + clarao(540, 560, 1200, 1) + raios(540, 560, 1700 * u, t, 36, 0.6) + cam(c, nuvens(t, lerp(900, 1060, u), 9, "#ffe3b0"), 0.7) + cam(c, J(540, lerp(1130, 1180, u), lerp(1.2, 1.9, u), t, { pose: "abre", cara: "feliz", roupa: GLORIA }) + nuvens(t, 1230));
  }, { tr: "luz" }),
  S1(30, 29, "Mc 14,62", "sentado à direita do poder de Deus,", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(900, 560, 1000, 1) + raios(900, 560, 1900, t, 40, 0.75) + clarao(900, 560, 360, 1), 0.7) + cam(c, clarao(380, 880, 560, 0.9) + g(380, 1160, 1.75, trono.replace(/<circle[^>]*>/, "")) + J(380, 1180, 2.2, t, { ajoelha: 0.35, pose: "abre", cara: "feliz", roupa: GLORIA }) + nuvens(t, 1220));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  S1(31, 29, "Mc 14,62", "vindo sobre as nuvens do céu.”", (t, d) => {
    const u = ease(t / d), c = [540, 780, 1.02];
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 620, 1300, 1) + raios(540, 620, 1800, t, 38, 0.65) + cam(c, [[-250, 960], [30, 880], [1050, 880], [1330, 960]].map(([x, y], i) => P("anjo", VISTA[0] ? x : 540 + (x - 540) * 0.72, y + 60, 1.25, t, { k: i, voa: 1, dir: x < 540 ? 1 : -1, pose: "ora", cara: "feliz", olhar: 0.7 })).join("") + J(540, lerp(1080, 1190, u), lerp(1.7, 2.3, u), t, { pose: "abre", cara: "feliz", roupa: GLORIA }) + nuvens(t * 2, lerp(1130, 1240, u)));
  }, { tr: "funde", pausa: 0.6 }),
  S1(32, 32, "Mt 26,65", "Então o sumo sacerdote", (t, d) => {
    const u = ease(t / d);
    return sessao(t, [540, 740, 1.12], () => ({ cara: "surpresa", olhar: 0.5 }), { vao: [700, 150] }) + contra(0.25) + clarao(800, 760, 700 * (1 - 0.35 * u), 0.9) + PR(800, 1310, 2.4, t, { dir: -1, olhar: 0.5 }) + chefe(0, lerp(330, 250, u), 1320, 2.45, t, { pose: [[0, "maos"], [0.5, "peito"]], cara: "surpresa", olhar: 0.7 });
  }, { tr: "funde", musica: "tenso" }),
  S1(32.5, 32, "Mt 26,65", "rasgou as suas vestes, dizendo:", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), u = ease((t - 0.2) / 0.6);
    return sessao(t, [540, 740, 1.05], () => ({ olhar: 0.5, cara: "surpresa" }), { vao: [540, 10] }) + cam(c, chefe(0, 540, 1290, 2.6, t, { pose: "rasga", cara: [[0, "surpresa"], [0.4, "bravo"]], fala: [[0, 0], [d - 0.6, 1]], olhar: 0.4 }) + g(540, 1290, 2.6, `<path d="M${n1(-26 * u)} -148 L-8 -122 L${n1(-18 * u)} -104 L0 ${n1(-104 + 34 * u)} L${n1(18 * u)} -108 L8 -124 L${n1(26 * u)} -148Z" fill="#f6ead2" stroke="#8a7a5a" stroke-width="3" stroke-linejoin="round"/>`));
  }, { som: [[0.2, "batida"]] }),
  S1(33, 32, "Mt 26,65", "“Blasfemou!", (t, d) => paredeDeSombra(t, 0.6) + op(0.55, recorte(chefe(0, 700, 1330, 3.7, t, { pose: "grita", semSombra: 1 }), ESCURO1)) + chefe(0, 400, 1420, 2.75, t, { pose: "grita", cara: "bravo", fala: 1, olhar: 0.5 }), { som: [[0.2, "sombra"]] }),
  S1(33.5, 32, "Mt 26,65", "Que necessidade temos ainda de testemunhas?", (t, d) => {
    const c = chaves(t, [[0, 460, 780, 1.06], [d, 620, 780, 1.06]]);
    return sessao(t, c, () => ({ olhar: 0.7 }), { vao: [540, 10] }) + cam(c, chefe(0, 560, 1250, 2.25, t, { pose: "acolhe", fala: 1, olhar: [[0, -0.7], [1.6, 0.7]] }) + teste(0, 80, 1270, 1.95, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }) + teste(2, 1010, 1270, 1.95, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }));
  }),
  S1(34, 34, "Mt 26,65", "Eis que acabais de ouvir a blasfêmia.", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return conselho([540, 740, 1.25], t) + contra(0.2) + cam(c, halo(780, 1360, 2.6, 0.9) + PR(800, 1360, 2.6, t, { dir: -1, olhar: 0.4 }) + chefe(0, 260, 1350, 2.45, t, { dir: -1, pose: "alto", fala: 1, olhar: -0.3 }));
  }),
  S1(35, 35, "Mt 26,66", "Que vos parece?”", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return sessao(t, c, (i) => ({ pose: "queixo", olhar: S(t * 2 + i * 2) * 0.8 })) + cam(c, chefe(0, 540, 1245, 2.15, t, { pose: [[0, "maos"], [0.3, "acolhe"]], fala: 1, olhar: S(t * 3) * 0.8 }));
  }),
  S1(36, 36, "Mt 26,66", "Eles responderam: “É réu de morte.”", (t, d) => {
    const c = zum(t, d, 1, 1.1), u = (i) => cl((t - 0.2 - i * 0.12) * 3), xs = vezes2(9, (i) => -330 + i * 217);
    return conselho(c, t, { semLuz: 1 }) + cam(c, chefe(1, xs[6], 1120, 1.55, t, { pose: "cobre", cara: "triste", cima: -0.7, olhar: 0 })) + contra(0.6) + cam(c, op(0.88, recorte(xs.map((x, i) => (i === 6 ? "" : chefe(i + 1, x, 1120, 1.55, t, { pose: u(i) > 0.5 ? "alto" : "maos" }))).join(""), ESCURO1)) + feixe(540, -200, 540, 1240, 90, 330, 0.5) + halo(540, 1245, 2.1, 1) + PR(540, 1245, 2.1, t, { cara: "triste", olhar: 0, cima: [[0, 0], [1.2, 0.6]] }));
  }, { tr: "funde", pausa: 0.9, som: [[0.4, "sombra"]] }),
  S1(37, 37, "Lc 22,63", "Enquanto isso, os que tinham prendido Jesus", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease(t / d);
    return portico1(c, t) + cam(c, guarda(0, lerp(-200, 120, u), 1220, 1.95, t, { anda: "anda", olhar: 0.7 }) + guarda(2, lerp(1300, 950, u), 1220, 1.95, t, { dir: -1, anda: "anda", olhar: 0.7 }) + guarda(4, lerp(-420, -110, u), 1230, 1.9, t, { anda: "anda", olhar: 0.7 }) + halo(540, 1235, 2.1, 0.95) + PR(540, 1235, 2.1, t, { olhar: 0, cima: -0.3 }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  S1(38, 37, "Lc 22,63", "zombavam dele e o espancavam.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return paredeDeSombra(t) + cam(c, sombras(t, [[-160, 1, "maos"], [90, 1, "abraca"], [990, -1, "abraca"], [1240, -1, "maos"]], 1200, lerp(2.2, 2.45, t / d), 0.62) + luzDele(540, 1235, 2.1, t, { inclina: 5 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  S1(39, 39, "Lc 22,64", "Vendavam-lhe os olhos, batiam-lhe no rosto", (t, d) => {
    const u = ease((t - 0.1) / 1.1);
    return paredeDeSombra(t) + clarao(540, 700, 800, 0.8) + luzDele(540, 1400, 2.9, t) + g(540, lerp(140, 740, u), 1, `<path d="M-262 40 Q-280 -290 0 -300 Q280 -290 262 40 Q${n1(290 + S(t * 4) * 10)} 170 ${n1(300 + S(t * 4) * 10)} 250 Q150 210 0 262 Q-150 210 ${n1(-300 + S(t * 4) * 10)} 250 Q-290 170 -262 40Z" fill="#8371ab"/><path d="M-150 -210 Q-190 0 -170 200 M-20 -260 Q-40 0 0 220 M140 -220 Q190 0 180 200" stroke="#66578f" stroke-width="14" fill="none" stroke-linecap="round"/>`) + clarao(540, 760, 420, 0.35 * u);
  }, { som: [[0.4, "sombra"]] }),
  S1(40, 39, "Lc 22,64", "e lhe perguntavam:", (t, d) => { const a = 0.9 + 0.1 * S(t * 15); return ret("#2f2946") + clarao(540, 760, 760, 0.6 * a) + `<rect x="-900" y="1060" width="2900" height="1400" fill="#241f38"/>` + op(0.55, recorte([[60, 1], [300, 1], [800, -1], [1030, -1]].map(([x, l], i) => guarda(i, x, 1150, 2, t, { dir: l, pose: i % 2 ? "alto" : "maos" })).join(""), "#17122a")) + g(540, 1060, 2.6, vela(t, a, 1)); }),
  S1(41, 39, "Lc 22,64", "“Adivinha quem foi que te bateu?”", (t, d) => {
    const c = zum(t, d, 1.12, 1), a = 1 - 0.7 * ease(t / d) + 0.08 * S(t * 15);
    return paredeDeSombra(t, 0.75 * a) + cam(c, sombras(t, [[-270, 1, "maos"], [-20, 1, "prega"], [1100, -1, "prega"], [1350, -1, "maos"]], 1190, 2, 0.5) + luzDele(540, 1240, 2, t, { ajoelha: 1, dy: 116 }) + feixe(540, -200, 540, 1240, 80, 320, 0.4));
  }, { pausa: 0.6, som: [[0.3, "vento"]] }),
];
