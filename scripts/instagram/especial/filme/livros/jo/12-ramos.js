// inclui: 12-pecas.js
// João 12,12-19: a multidão, os ramos, o jumentinho e o que os discípulos entenderam depois
const fumaca = (x, y, t) => vezes(5, (i) => { const u = (t * 0.35 + i / 5) % 1; return `<circle cx="${n1(x + S(u * 6 + i) * 16)}" cy="${n1(y - 190 * u)}" r="${n1(12 + 26 * u)}" fill="#fff" opacity="${(0.35 * (1 - u)).toFixed(2)}"/>`; });
const tenda12 = (x, y, s, cor) => g(x, y, s, `<path d="M-170 0 L-30 -190 L0 -170 L30 -190 L170 0Z" fill="${cor}"/><path d="M0 -170 L-46 0 H46Z" fill="#4a2f22"/><path d="M30 -190 L170 0 H46 L0 -170Z" fill="#000" opacity=".12"/>`);
const alturaDaMuralha = (c, t, n = "ouro") => cam(c, ceu(n), 0.08) + nuvens11(c, t, n) + cam(c, monte(900, 60, 1.7, "#d9b06a") + vezes(6, (i) => g(-260 + i * 300, 930, 0.6, oliveira(t, i, OLIVA.ouro))), 0.35) + cam(c, `<path d="M520 940 Q640 1000 500 1090 H700 Q820 1000 600 940Z" fill="#f8e2ae"/>`, 0.5) + cam(c, vezes(13, (i) => `<rect x="${-900 + i * 230}" y="960" width="120" height="130" fill="#e3b87a"/>`) + `<rect x="-1200" y="1060" width="3600" height="1500" fill="#d9a968"/><rect x="-1200" y="1060" width="3600" height="26" fill="#f0cd90"/>${vezes(24, (i) => `<rect x="${-1160 + (i % 12) * 290 + (i > 11 ? 140 : 0)}" y="${1130 + (i > 11 ? 130 : 0)}" width="190" height="60" rx="12" fill="#000" opacity=".07"/>`)}`);
const cenaDepois = (c, t) => ret("#6b4438") + cam(c, `<rect x="-900" y="-500" width="2900" height="1700" fill="#9a6650"/>${vezes(30, (i) => `<rect x="${-700 + (i % 6) * 400 + (Math.floor(i / 6) % 2) * 190}" y="${230 + Math.floor(i / 6) * 180}" width="240" height="88" rx="16" fill="#000" opacity=".05"/>`)}<path d="M790 760 V560 Q890 430 990 560 V760Z" fill="#fff0c0"/><path d="M790 760 V560 Q890 430 990 560 V760Z" fill="none" stroke="#6b4426" stroke-width="22"/>${clarao(890, 620, 420, 0.8)}<rect x="-1200" y="1130" width="3600" height="1500" fill="#7d5040"/>`);
const montadoL = (x, y, s, t, o) => clarao(x, y - 260 * s, 300 * s, 0.8) + montado(x, y, s, t, o);

const planos = [
  Q12(12, 12, "No dia seguinte,", (t, d) => {
    const u = ease(t / d), c = [540, lerp(820, 780, u), 1.04];
    return cam(c, ceu("madrugada"), 0.08) + op(u, cam(c, ceu("ouro"), 0.08)) + cam(c, clarao(760, lerp(900, 720, u), 700, 1) + `<circle cx="760" cy="${n1(lerp(930, 740, u))}" r="86" fill="#fff3cf"/>`, 0.3) + cam(c, monte(940, 40, 1.2, "#d9a06a") + g(560, 960, 1, cidade(1.1, "ouro", 0.4)), 0.4) + cam(c, `<path d="M-1200 1030 Q500 990 2300 1030 V2400 H-1200Z" fill="#c99a62"/>` + tenda12(-330, 1180, 1.4, "#c2703f") + tenda12(110, 1190, 1.5, "#5f8f9a") + tenda12(960, 1185, 1.5, "#d9a94a") + tenda12(1360, 1190, 1.4, "#8f3f5a") + fumaca(420, 1140, t) + g(620, 1230, 1.7, galo(t, 1, t > 0.4 ? 1 : 0)) + P("idoso", 330, 1240, 1.7, t, { pose: [[0, "maos"], [0.7, "alegria"]], cara: [[0, "dorme"], [0.7, "riso"]], olhar: 0.5 }));
  }, { tr: "luz", musica: "gloria", som: [[0.3, "passaros"]] }),
  de(12, 12, "uma grande multidão, que tinha vindo para a festa,", "ramos-festa", 2, { z: [1.02, 1.1], em: [540, 860] }, { som: [[0.2, "passos"], [1, "risada"]] }),
  Q12(12, 12, "ouviu dizer que Jesus", (t, d) => {
    const u = cl(t / 1.1), c = [540, 790, 1.05];
    return vila(c, t, "ouro") + cam(c, turma(t, [["idosa", 700, 1240, 2.1, { pose: "ouvido", cara: "surpresa" }], ["homem", 910, 1245, 2.15, { pose: "maos", cara: "surpresa" }], ["mulher2", 1120, 1240, 2.05, { cara: "surpresa" }]]) + P("menino", lerp(-260, 430, sai(u)), 1275, 2.6, t, { anda: u < 0.95 ? "corre" : 0, pose: u < 0.95 ? undefined : "alegria", fala: [[0, 0], [0.8, 2]], cara: "riso", olhar: 0.7 }) + g(120, 1290, 1.3, galinha(t, 1, { anda: 1 })));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.9, "risada"]] }),
  Q12(12, 12, "estava chegando a Jerusalém.", (t, d) => {
    const c = chaves(t, [[0, 440, 800, 1.16], [d, 580, 790, 1.02]]), x = lerp(430, 560, t / d);
    return alturaDaMuralha(c, t) + cam([c[0], c[1], c[2]], montado(x, 985, 0.62, t, { anda: 1, cara: "riso" }) + ["pedro", "joao", "tiago"].map((n, i) => ap(n, x - 90 - i * 55, 985, 0.5, t, { anda: "anda", olhar: 0.6 })).join(""), 0.6) + cam(c, turma(t, [["homem2", 190, 1230, 2, { pose: "procura", cara: "surpresa" }], ["menina", 350, 1255, 2.1, { pose: "ora", cara: "riso", cima: 0.2 }], ["mulher", 930, 1235, 2, { pose: "peito", cara: "riso" }], ["menino2", 1090, 1255, 2.1, { cara: "riso" }], ["idoso", -60, 1235, 1.95, { cara: "riso" }]]));
  }, { som: [[0.3, "vento"], [1, "risada"]] }),
  Q12(13, 13, "Tomaram ramos de palmeira", (t, d) => {
    const c = zum(t, d, 1.1, 1.02, 540, 820), u = ease((t - 0.5) / 0.7);
    return campo(c, t, "ouro", { cidade: [560, 850, 0.8] }) + cam(c, g(300, 1210, 2.6, palmeira(t)) + g(1060, 1200, 2.2, palmeira(t, 2)) + P("menino2", 330, 760, 1.75, t, { pose: "passa", cara: "riso", olhar: 0.7, cima: -0.5, voa: 1 }) + g(lerp(480, 640, u), lerp(720, 900, u), 0.9, palma(1, lerp(60, -16, u))) + turma(t, [["homem", 640, 1240, 2.2, { dir: 1, pose: [[0, "alegria"], [1.1, "peito"]], cara: "riso", cima: 0.6 }], ["menina2", 850, 1280, 2.2, { pose: "ora", cara: "riso", cima: 0.6 }], ["mulher", 90, 1240, 2.05, { cara: "riso", cima: 0.6 }]]) + vezes(5, (i) => palmaNoChao(300 + i * 130, 1290 + (i % 2) * 26, 1.05, 70 + i * 9)));
  }, { tr: "funde", som: [[0.4, "vento"], [1.1, "risada"]] }),
  de(13, 13, "e saíram ao seu encontro, clamando:", "ramos-festa", 5, { z: [1.12, 1.02], em: [540, 850] }, { som: [[0.1, "passos"], [0.7, "risada"]] }),
  Q12(13, 13, "“Hosana!", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), T = VISTA[0] ? [540, 330] : [540, 330];
    return vila(c, t, "ouro", { casas: [-560, -260, 1340, 1640] }) + clarao(540, 700, 900, 0.7) + cam(c, plateia(t, 1040, 1120, 3, 0.85, 1.2, { boca: "a", pula: 22 }) + ["menina", "menino", "menina2", "menino2"].map((n, i) => P(n, 160 + i * 255, 1260 + salto((t + i * 0.13) % 0.6, 0, 60, 0.6), 2.5, t, { pose: "ora", cara: "riso", fala: 2, cima: 0.6, olhar: S(t * 3 + i) * 0.5, k: i * 2 })).join("") + comRamo("homem2", -150, 1260, 2.3, t, { fala: 2 }) + comRamo("mulher2", 1230, 1260, 2.3, t, { fala: 2, dir: -1 })) + letreiro("Hosana!", T[0], T[1], 190, t, 0.1, OURO);
  }, { tr: "luz", som: [[0.1, "coro"], [0.5, "risada"]] }),
  Q12(13, 13, "Bendito seja o Rei de Israel,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return campo([540, 780, 1.15], t, "ouro", { cidade: [250, 850, 0.8] }) + raios(560, 760, 1300, t, 28, 0.4) + cam(c, plateia(t, 1050, 1100, 2, 0.95, 1.15, { boca: "a" }) + montadoL(590, 1340, 2.75, t, { dir: -1, anda: 1, cara: "feliz", pose: [[0, "redea"], [0.6, "bencao"]], olhar: [[0, 0.5], [1, -0.2]] }) + comRamo("idosa", 1090, 1330, 2.3, t, { dir: -1, fala: 1 }) + comRamo("homem", -190, 1330, 2.3, t, { fala: 2, k: 4 }));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  Q12(13, 13, "que vem em nome do Senhor!”", (t, d) => {
    const c = chaves(t, [[0, 540, 900, 1.24], [d, 540, 770, 1.02]]);
    return porta(c, t, "ouro", { luzPorta: 0.9 }) + feixe(540, -200, 540, 1200, 140, 520, 0.5) + cam(c, plateia(t, 1060, 1090, 2, 0.75, 0.9, { boca: "a", pula: 18 }) + montadoL(530, 1210, 1.75, t, { anda: 1, cara: "riso", pose: "redea", olhar: 0.3 }) + vezes(6, (i) => capaNoChao(120 + i * 170, 1240 + (i % 2) * 26, 0.9, CAPAS[i % 7])) + comRamo("mulher", 70, 1290, 2.1, t, { fala: 2 }) + comRamo("menino", 260, 1310, 2.15, t, { fala: 2, k: 3 }) + comRamo("homem2", 1010, 1290, 2.1, t, { dir: -1, fala: 2, k: 5 }) + comRamo("menina", 850, 1310, 2.15, t, { dir: -1, fala: 2, k: 7 })) + bando(200 + t * 120, 380, t, 5, "#fff");
  }, { som: [[0.1, "coro"], [0.7, "passaros"]] }),

  Q12(14, 14, "Jesus encontrou um jumentinho", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 560, 800);
    return campo([540, 780, 1.12], t, "dia") + cam(c, clarao(360, 880, 480, 0.6) + g(800, 1290, 2.5, vira(burrico(t, { orelha: 14 * S(t * 4), baixa: 10 }))) + J3(330, 1300, 2.5, t, { pose: [[0, "maos"], [0.5, "passa"]], cara: "riso", olhar: 0.7 }) + g(700 - t * 40, 560 + S(t * 4) * 30, 1, borboleta(t)));
  }, { tr: "funde", musica: "caminho", som: [[0.4, "passaros"]] }),
  Q12(14, 14, "e montou nele,", (t, d) => {
    const u = ease((t - 0.1) / 0.6), c = zum(t, d, 1.02, 1.08);
    return campo(c, t, "dia", { cidade: [860, 850, 0.8] }) + cam(c, turma(t, [["andre", 110, 1220, 1.95, { cara: "riso" }], ["filipe", 1040, 1220, 1.95, { cara: "riso", pose: "ora" }], ["tome", 1150, 1210, 1.9, { cara: "feliz" }], ["tiago", -90, 1210, 1.9]]) + montadoL(530, 1265 + salto(t, 0.1, 40, 0.5), 2.25, t, { cara: "riso", pose: "redea", olhar: [[0, 0.5], [0.8, 0]], jesus: lerp(0.9, 0.98, u) }));
  }, { som: [[0.3, "batida"]] }),
  Q12(14, 14, "conforme está escrito:", (t, d) => {
    const c = zum(t, d, 1.04, 1.14);
    return ret("#5a4a63") + cam(c, `<rect x="-900" y="-500" width="2900" height="1640" fill="#7a5a4c"/>${vezes(8, (i) => `<rect x="${-840 + i * 360}" y="330" width="300" height="620" rx="16" fill="#5f4438"/>${vezes(12, (j) => `<circle cx="${-780 + i * 360 + (j % 4) * 60}" cy="${440 + Math.floor(j / 4) * 200}" r="24" fill="#f0dcae"/><circle cx="${-780 + i * 360 + (j % 4) * 60}" cy="${440 + Math.floor(j / 4) * 200}" r="9" fill="#a56d3f"/>`)}`)}<rect x="-1200" y="1130" width="3600" height="1500" fill="#4f3a34"/>`) + clarao(540, 860, 720, 0.85) + cam(c, P("idoso", 540, 1300, 2.7, t, { pose: "parte1", cara: "feliz", fala: [[0, 0], [0.7, 1]], olhar: S(t * 2.4) * 0.4, cima: -0.7 }) + g(540, 1040, 1.05, rolo(t, 1, lerp(0.4, 1, sai(t / 0.7)), 5)) + P("menino", 160, 1330, 2.5, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }) + P("menina2", 930, 1330, 2.5, t, { dir: -1, pose: "queixo", cara: "feliz", olhar: 0.7 }));
  }, { tr: "funde", musica: "sereno", som: [[0.3, "vento"]] }),

  Q12(15, 15, "“Não temas, filha de Sião.", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 520, 800);
    return alturaDaMuralha(c, t) + cam(c, clarao(500, 860, 520, 0.8) + P("menina", 520, 1300, 3.6, t, { pose: "ora", cara: [[0, "triste"], [1, "feliz"], [1.6, "riso"]], olhar: [[0, -0.4], [1, 0.5]], cima: 0.3, balanca: 0.3 }) + P("mulher", 200, 1290, 2.6, t, { pose: "abraco", cara: "feliz", olhar: 0.6, cima: -0.3 }));
  }, { tr: "luz", som: [[0.3, "vento"]] }),
  Q12(15, 15, "Eis que vem o teu rei,", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1], [d, 540, 850, 1.18]]);
    return porta(c, t, "ouro", { luzPorta: 1 }) + cam(c, clarao(540, 900, 640, 1) + raios(540, 900, 900, t, 26, 0.5) + montado(520, 1160, 1.35, t, { anda: 1, cara: "feliz", olhar: 0 }) + vezes(7, (i) => palmaNoChao(270 + i * 90, 1215 + (i % 3) * 26, 0.9, 60 + i * 12)));
  }, { som: [[0.2, "coro"]] }),
  Q12(15, 15, "montado num jumentinho, filho da jumenta.”", (t, d) => {
    const x = t * 34, c = [540 + x * 0.5, 800, 1.06];
    return campo(c, t, "ouro", { cidade: [900, 850, 0.7] }) + cam(c, montadoL(760 + x, 1245, 2.1, t, { anda: 1, cara: "riso", olhar: 0.4 }) + g(90 + x, 1275, 2.35, burrico(t, { anda: 1, k: 2, mantas: ["#5f9a6a"], baixa: 6 })) + comRamo("menino2", 1240 + x, 1290, 2.1, t, { dir: -1, fala: 1 }) + P("homem", -220 + x, 1260, 2, t, { anda: "anda", cara: "riso", olhar: 0.6 }));
  }, { som: [[0.2, "passos"], [1, "passos"]] }),

  Q12(16, 16, "No princípio, os seus discípulos", (t, d) => {
    const c = chaves(t, [[0, 380, 800, 1.16], [d, 640, 800, 1.06]]);
    return vila(c, t, "ouro") + cam(c, turma(t, [["pedro", 130, 1250, 2.15, { cara: "riso", olhar: 0.6 }], ["andre", 370, 1240, 2.1, { pose: "coca", cara: "surpresa" }], ["joao", 610, 1255, 2.15, { dir: 1, cara: "feliz", pose: "queixo" }], ["filipe", 850, 1240, 2.1, { pose: "ombros", cara: "surpresa" }], ["mateus", 1080, 1250, 2.1, { cara: "feliz" }], ["tiago", -100, 1240, 2.1]]) + vezes(5, (i) => palmaNoChao(100 + i * 220, 1300, 1, 60 + i * 20)));
  }, { tr: "funde", musica: "caminho", som: [[0.4, "risada"]] }),
  Q12(16, 16, "não refletiram nessas coisas;", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return vila([540, 770, 1.25], t, "ouro") + cam(c, ap("tome", 880, 1390, 2.6, t, { dir: -1, pose: "ombros", cara: "surpresa", olhar: 0.6 }) + ap("andre", 330, 1400, 2.8, t, { pose: "coca", cara: "surpresa", olhar: [[0, 0.7], [1, -0.3]], cima: 0.4 }) + pergunta(560, 330, 150, t, 0.4));
  }, { som: [[0.3, "risada"]] }),
  Q12(16, 16, "mas, quando Jesus foi glorificado,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 760);
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 700, 1200, 1) + raios(540, 660, 1700, t, 38, 0.6) + nuvensO(t, 1090) + cam(c, P("jesus", 540, 1200, 2.5, t, { pose: "erguido", cara: "riso", olhar: 0, cima: 0, roupa: { tunica: "#fffdf5", manto: "#fff3cf", faixa: OURO } })) + nuvensO(t + 3, 1250) + poeira(t, 24, "#fff3c8");
  }, { tr: "luz", musica: "gloria", som: [[0.2, "coro"]] }),
  Q12(16, 16, "lembraram-se de que assim estava escrito", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return cenaDepois(c, t) + cam(c, clarao(540, 960, 620, 0.9) + turma(t, [["tiago", 60, 1230, 2.05, { cara: "surpresa" }], ["pedro", 270, 1245, 2.15, { cara: [[0, "surpresa"], [1.2, "riso"]], pose: "peito", cima: -0.4 }], ["andre", 830, 1245, 2.15, { cara: [[0, "surpresa"], [1.5, "riso"]], cima: -0.4 }], ["filipe", 1040, 1230, 2.05, { cara: "surpresa" }]]) + ap("joao", 550, 1270, 2.35, t, { pose: "parte1", fala: [[0, 1], [d - 0.4, 0]], cara: "riso", olhar: S(t * 3) * 0.4, cima: -0.6 }) + g(550, 1060, 0.85, rolo(t, 1, 1, 5)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  Q12(16, 16, "a respeito dele,", (t, d) => {
    const c = zum(t, d, 1.05, 1.16);
    return cenaDepois([540, 760, 1.6], t) + clarao(540, 760, 900, 0.9) + cam(c, g(540, 760, 2.15, rolo(t, 1, 1, 0) + `<rect x="-160" y="-108" width="320" height="216" rx="10" fill="#fff3cf"/><path d="M-160 70 Q0 50 160 70 V98 Q150 108 -150 108 Q-160 104 -160 70Z" fill="#c9a86a"/>` + g(6, 84, 0.5, clarao(0, -230, 260, 0.9) + montado(0, 0, 1, t, { cara: "feliz", olhar: 0 })) + g(-118, 90, 0.4, palma(1, -14)) + g(112, 90, 0.4, palma(1, -30))) + g(180, 1200, 1.5, lamparina(t)) + luzVela(230, 1170, 300, t));
  }),
  Q12(16, 16, "e de que eles mesmos tinham contribuído", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease((t - 0.3) / 0.7);
    return memoria3(campo(c, t, "dia") + cam(c, g(560, 1270, 2.35, burrico(t, { mantas: u >= 1 ? ["#c96f4a", "#e0a63a"] : ["#c96f4a"] })) + (u < 1 ? g(lerp(260, 560, u), lerp(800, 1000, u) - 60 * S(u * PI), 2.1, capaVoando(1, "#e0a63a", -10)) : "") + ap("filipe", 160, 1260, 2.3, t, { pose: "oferece", cara: "riso", olhar: 0.7 }) + ap("tadeu", 960, 1260, 2.3, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7 })));
  }, { tr: "luz", som: [[0.4, "batida"]] }),
  Q12(16, 16, "para que isso se cumprisse.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return cenaDepois([540, 760, 1.25], t) + clarao(540, 820, 820, 0.8) + cam(c, ap("pedro", 330, 1360, 2.6, t, { pose: "peito", cara: [[0, "surpresa"], [0.7, "riso"]], olhar: 0.7 }) + ap("joao", 770, 1370, 2.6, t, { dir: -1, pose: [[0, "maos"], [0.6, "ora"]], cara: "riso", olhar: [[0, 0.7], [1.1, 0.1]], cima: [[0, 0], [1.1, 0.6]] }));
  }, { tr: "funde", som: [[0.5, "coro"]] }),

  Q12(17, 17, "A grande multidão que estava com Jesus", (t, d) => {
    const c = chaves(t, [[0, 620, 800, 1.16], [d, 460, 800, 1.04]]);
    return campo(c, t, "ouro", { cidade: [260, 850, 0.7] }) + cam(c, plateia(t, 1030, 1120, 3, 0.9, 1.2, { bracos: 0 }) + montadoL(790, 1235, 1.9, t, { anda: 1, dir: -1, cara: "riso", olhar: 0.5 }) + turma(t, [["mulher2", 120, 1270, 2.1, { anda: "anda", pose: undefined, cara: "riso", dir: -1 }], ["homem", 350, 1285, 2.15, { anda: "anda", pose: undefined, cara: "riso", dir: -1 }], ["idosa", 1090, 1290, 2.1, { anda: "anda", pose: undefined, cara: "riso" }]]));
  }, { tr: "luz", musica: "caminho", som: [[0.2, "passos"], [0.9, "risada"]] }),
  de(17, 17, "quando ele chamou Lázaro do sepulcro", "segunda-lazaro", 6, { z: [1.02, 1.12], em: [560, 850] }, { tr: "luz", som: [[0.3, "coro"]] }),
  de(17, 17, "e o ressuscitou dos mortos", "segunda-lazaro", 11, { z: [1.02, 1.1], em: [540, 850] }, { som: [[0.4, "risada"]] }),
  Q12(17, 17, "dava testemunho dele.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return porta(c, t, "ouro") + cam(c, turma(t, [["homem2", 140, 1240, 2.05, { cara: "surpresa" }], ["idoso", 900, 1240, 2.1, { cara: "surpresa", pose: "queixo" }], ["mulher", 1100, 1235, 2.05, { cara: "surpresa" }], ["menino", 330, 1290, 2.2, { cara: "surpresa", cima: 0.6 }]]) + P("mulher2", 590, 1270, 2.5, t, { pose: [[0, "peito"], [0.6, "ora"], [1.3, "peito"]], fala: 1, cara: "riso", olhar: [[0, -0.6], [0.8, 0.6]] }) + lazaro(-110, 1240, 2.05, t, { pose: "peito", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.4, "risada"]] }),
  Q12(18, 18, "Foi também por isso que o povo saiu ao seu encontro:", (t, d) => {
    const c = chaves(t, [[0, 540, 840, 1.14], [d, 540, 790, 1]]), fila = Array.from({ length: 26 }, (_, i) => i).map((i) => { const v = ((t * 0.08 + i / 26) % 1); return [v, i]; }).sort((a, b) => a[0] - b[0]);
    return porta(c, t, "ouro", { luzPorta: 0.8 }) + cam(c, fila.map(([v, i]) => P(GENTE[i % 10], 540 + S(v * 5 + (i % 3)) * lerp(10, 330, v) + ((i % 3) - 1) * 190 * v, lerp(1080, 1330, v), lerp(0.7, 1.9, v), t, { anda: "anda", cara: "riso", olhar: S(i) * 0.5, k: i * 1.3 })).join(""));
  }, { som: [[0.2, "passos"], [1, "passos"], [1.8, "risada"]] }),
  Q12(18, 18, "porque ouviram que ele tinha feito esse milagre.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), u = pop(t, 0.4, 0.45);
    return vila([540, 780, 1.1], t, "ouro") + cam(c, P("idosa", 270, 1290, 2.5, t, { pose: [[0, "maos"], [0.4, "passa"]], fala: 1, cara: "riso", olhar: 0.7 }) + turma(t, [["menina", 620, 1320, 2.6, { cara: "surpresa", cima: 0.4 }], ["menino2", 810, 1325, 2.6, { cara: "surpresa", cima: 0.4, pose: "queixo" }], ["menina2", 1010, 1320, 2.6, { cara: "riso", cima: 0.4 }], ["homem", 1240, 1280, 2.2, { cara: "surpresa" }]])) + bolha(720, 440, 1.25 * u, `<clipPath id="lz12"><rect x="-206" y="-146" width="412" height="282" rx="108"/></clipPath><g clip-path="url(#lz12)"><rect x="-220" y="-160" width="440" height="320" fill="#ffe6a8"/><path d="M-220 90 V-20 Q-60 -160 220 -60 V90Z" fill="#a8949a"/><path d="M-50 90 V0 Q10 -80 70 0 V90Z" fill="#fff6d8"/><rect x="-220" y="86" width="440" height="80" fill="#c9b06a"/>${g(10, 128, 0.82, P("homem", 0, 0, 1, t, { pose: "alegria", cara: "riso", roupa: LAZARO }))}</g>`, -1);
  }, { tr: "funde", som: [[0.5, "risada"]] }),

  Q12(19, 19, "Então os fariseus disseram entre si:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return vila(c, t, "tarde") + cam(c, plateia(t, 1040, 1080, 2, 0.75, 0.9, { bracos: 1 }) + fari(2, 860, 1255, 2.3, t, { dir: -1, pose: "peito", olhar: 0.7, cara: "surpresa" }) + fari(0, 250, 1255, 2.3, t, { pose: "queixo", olhar: 0.7 }) + fari(1, 555, 1275, 2.4, t, { pose: [[0, "maos"], [0.6, "passa"]], fala: [[0, 0], [0.8, 1]], cara: "sereno", olhar: 0.7 }));
  }, { tr: "funde", musica: "tenso", som: [[0.3, "sombra"]] }),
  Q12(19, 19, "“Vedes que não conseguimos nada?", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return vila([540, 770, 1.35], t, "tarde") + cam(c, fari(2, 960, 1430, 2.5, t, { dir: -1, pose: "ombros", cara: "surpresa", olhar: 0.7 }) + fari(0, 420, 1440, 2.9, t, { pose: [[0, "abre"], [0.9, "ombros"]], fala: 1, cara: "triste", olhar: [[0, 0.7], [1.2, -0.2]] }));
  }),
  Q12(19, 19, "Eis que o mundo inteiro vai atrás dele!”", (t, d) => {
    const c = chaves(t, [[0, 700, 760, 1.2], [d, 520, 790, 1]]), x = t * 26;
    return campo(c, t, "ouro", { cidade: [900, 850, 0.9] }) + cam(c, vezes(4, (r) => vezes(11 - r, (i) => P(GENTE[(i * 3 + r) % 10], 500 - i * 150 - (3 - r) * 40 + x * (0.6 + r * 0.14), 1060 + r * 62, 0.95 + r * 0.3, t, { anda: "anda", cara: "riso", olhar: 0.6, k: i * 1.3 + r }))) + montadoL(830 + x, 1225, 1.75, t, { anda: 1, cara: "riso", olhar: 0.3 }) + [1, 0, 2].map((i) => grego(i, 520 + x - i * 150, 1290, 2, t, { anda: "anda", cara: "riso", olhar: 0.7 })).join(""));
  }, { tr: "luz", som: [[0.2, "passos"], [0.9, "coro"]] }),
];
