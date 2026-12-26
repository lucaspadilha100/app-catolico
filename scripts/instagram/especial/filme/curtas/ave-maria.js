// inclui: pecas.js
const TITULO = "Quem disse a primeira Ave-Maria?";
const Q = (f, t, d, o = {}) => ({ f, t, d, ...o });
const gab = (x, y, s, t, o = {}) => P("anjo", x, y, s, t, { k: 5, voa: 1, ...o });
const maria = (x, y, s, t, o = {}) => P("maria", x, y, s, t, { k: 2.3, ...o });
const ISABEL = { tunica: "#e6ecd0", manto: "#6f9a5a", veu: "#f3ead6", faixa: "#4f7a42", pele: 0 };
const isabel = (x, y, s, t, o = {}) => P("idosa", x, y, s, t, { k: 4.6, ...o, roupa: ISABEL });
const lirios = (t, s = 1) => g(0, 0, s, [-22, 0, 24].map((x, i) => g(x, -70, 1, `<path d="M0 60 Q4 0 0 -60" stroke="#6f9a5a" stroke-width="8" fill="none"/><path d="M0 -56 Q-46 -72 -36 -120 Q-12 -110 0 -86 Q12 -110 36 -120 Q46 -72 0 -56Z" fill="#fffdf4"/><path d="M0 -58 Q-18 -90 0 -130 Q18 -90 0 -58Z" fill="#f1ead2"/>`, (i - 1) * 14 + S(t * 2 + i) * 3)).join("") + `<path d="M-40 -60 H40 L30 10 Q0 20 -30 10Z" fill="#c9663f"/>`);
const mesinha = (t) => g(930, 1140, 1, mesa(110) + g(0, -30, 1, lirios(t)));

const planos = [
  { f: 0, t: "Quem disse a primeira Ave-Maria?", limpo: 1, som: [[0.6, "vento"]], d: abertura("Quem disse a", "primeira Ave-Maria?", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1], [d, 560, 900, 1.08]]), u = ease((t - 0.6) / 1.2);
    return casaDentro(c, t) + cam(c, mesinha(t) + feixe(-60, 420, 600, 1330, 50, 260, 0.75 * u) + clarao(-20, 700, 760 * u, 1) + raios(-20, 700, 900 * u, t, 22, 0.4) + maria(590, 1470, 2.6, t, { cara: [[0, "reza"], [1, "surpresa"]], olhar: [[0, 0], [0.9, 0], [1.4, -0.8]], pose: [[0, "ora"], [1.1, "peito"]] }));
  }, "Você sabia? Em desenho") },
  Q(1, "Foi um anjo!", (t, d) => {
    const c = [540, 760, 1], u = sai(t / 0.9), s = lerp(0.8, 2.9, u);
    return cam(c, ceu("ouro"), 0.08) + raios(540, 700, 1300, t, 26, 0.5) + nuvem(-40 + t * 60, 1040, 2.4) + nuvem(620 - t * 40, 1130, 2.6) + clarao(540, 760, 760 * u, 0.9) + gab(lerp(960, 540, u), lerp(420, 1330, u), s, t, { cara: "riso", pose: [[0, "abre"], [0.9, "acena"]] }) + faiscas(540, 760, t, 0.3, 18, 560);
  }, { tr: "luz", som: [[0, "vento"], [0.3, "coro"]] }),
  Q(1, "Deus enviou Gabriel a Maria, em Nazaré,", (t, d) => {
    const c = chaves(t, [[0, 480, 760, 1], [d, 640, 820, 1.12]]), u = ease(t / (d * 0.95));
    return colinas(c, t, "madrugada") + cam(c, vezes(4, (i) => g([-60, 180, 430, 1080][i], 1120 - (i % 2) * 20, 0.8, casa(210, 230 + (i % 2) * 60, ["#e8cfa6", "#f1dcb8", "#dfc297", "#eed6ae"][i]))) + g(790, 1190, 1.25, casa(260, 270, "#fbe7c0", { luz: 0.4 + 0.6 * u })) + clarao(790, 1090, 420 * u, 0.9) + clarao(lerp(140, 640, u), lerp(470, 860, u), 340, 0.9) + gab(lerp(140, 610, u), lerp(720, 1000, u), 1.25, t, { pose: "aponta", tomba: 14, olhar: 0.6, cima: -0.3 }));
  }, { som: [[0.2, "vento"]] }),
  Q(1, "e ele a saudou:", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.02], [d, 540, 820, 1.12]]);
    return casaDentro(c, t) + cam(c, clarao(300, 760, 760, 0.95) + gab(lerp(-120, 290, sai(t / 0.6)), 1190, 2.4, t, { pose: [[0, "abre"], [0.6, "oferece"]], cara: "riso", olhar: 0.6 }) + maria(820, 1230, 2.4, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.6, cima: 0.2 }));
  }),
  Q(2, "“Deus te salve, cheia de graça,", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1], [d, 540, 760, 1.14]]), u = ease(t / 1.2);
    return casaDentro(c, t) + cam(c, feixe(540, -200, 540, 1400, 90, 420, 0.8 * u) + raios(540, 760, 980 * u, t, 24, 0.5) + clarao(540, 780, 760 * u, 0.85) + maria(540, 1560, 3.7, t, { cara: [[0, "surpresa"], [0.9, "feliz"]], cima: [[0, 0], [0.8, 0.5]], pose: [[0, "peito"], [1, "ora"]] })) + vezes(12, (i) => { const v = (t * 0.4 + i / 12) % 1; return estrelinha(180 + sem(i) * 720, 200 + v * 950, 1.1 * S(v * PI), t * 60 + i * 30); });
  }, { som: [[0.1, "coro"]] }),
  Q(2, "o Senhor é contigo.”", (t, d) => {
    const c = chaves(t, [[0, 600, 820, 1.12], [d, 540, 800, 1]]);
    return casaDentro(c, t) + cam(c, feixe(780, -200, 780, 1260, 70, 330, 0.85) + clarao(780, 820, 620, 0.8) + gab(300, 1200, 2.3, t, { fala: 1, pose: [[0, "oferece"], [0.6, "apontaAlto"]], olhar: 0.6 }) + maria(790, 1240, 2.5, t, { dir: -1, ajoelha: [[0, 0], [1, 1]], pose: "ora", cara: "feliz", olhar: 0.4, cima: 0.4 }));
  }),
  Q(3, "Maria foi às pressas visitar Isabel.", (t, d) => {
    const x = lerp(180, 720, t / d), c = [x + 100, 800, 1.08];
    return deserto(c, t, "dia", ["#a9cfa0", "#8fc080", "#7fb86a"]) + cam(c, g(-60, 1150, 1.1, arvore(t)) + g(560, 1140, 0.9, arvore(t, 2)) + g(1240, 1150, 1.2, casa(300, 330, "#f1dcb8")) + maria(x, 1220, 2.3, t, { anda: "corre", cara: "riso", olhar: 0.6 }) + g(x + 330, 640 + S(t * 4) * 50, 1.1, borboleta(t)) + g(x - 330, 1230, 0.9, ovelha(t * 2))) + poeira(t);
  }, { som: [[0, "passos"], [0.6, "passaros"]], tr: "desliza" }),
  Q(4, "E Isabel, cheia do Espírito Santo, disse:", (t, d) => {
    const c = chaves(t, [[0, 540, 840, 1], [d, 520, 780, 1.14]]), u = ease((t - 0.3) / 0.9);
    return casaDentro(c, t) + cam(c, clarao(520, 760, 820 * u, 0.9) + raios(520, 760, 900 * u, t, 22, 0.45) + g(520, lerp(150, 330, u), 1.1, ave(t)) + isabel(520, 1480, 3.3, t, { cara: [[0, "surpresa"], [1.2, "riso"]], cima: [[0, 0.4], [1.3, 0]], pose: [[0, "maos"], [1.2, "alegria"]] }));
  }, { som: [[0.3, "coro"]] }),
  Q(4, "“Bendita és tu entre as mulheres,", (t, d) => {
    const c = chaves(t, [[0, 540, 840, 1.14], [d, 540, 820, 1]]), u = ease((t - 0.2) / 0.8);
    return colinas(c, t, "ouro") + cam(c, clarao(540, 760, 700, 0.9) + [["mulher2", 215, 1110], ["mulher", 905, 1110], ["menina2", 60, 1250], ["menina", 1010, 1250]].map(([p, x, y], i) => P(p, x + (x < 540 ? -1 : 1) * 320 * (1 - u), y, [2.2, 2.2, 2, 2][i], t, { k: i + 1, dir: x < 540 ? 1 : -1, olhar: 0.7, cara: "riso", pose: i > 1 ? "alegria" : "maos" })).join("") + isabel(330, 1290, 2.2, t, { fala: 1, pose: "estende", olhar: 0.6 }) + maria(640, 1270, 2.7, t, { dir: -1, cara: "feliz", olhar: 0.3, pose: "peito" }));
  }),
  Q(4, "e bendito é o fruto do teu ventre!”", (t, d) => {
    const c = chaves(t, [[0, 540, 840, 1], [d, 540, 900, 1.16]]), q = 1 + 0.12 * S(t * 4);
    return casaDentro(c, t) + cam(c, maria(540, 1420, 3.2, t, { cara: "feliz", cima: [[0, 0], [0.8, -0.6]], pose: "maos" }) + clarao(540, 1090, 330 * q, 0.95) + raios(540, 1090, 420 * q, t, 18, 0.55));
  }),
  Q(5, "Esse fruto é Jesus!", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1], [d, 540, 800, 1.12]]);
    return estabulo(c, t) + cam(c, clarao(540, 820, 900, 0.9) + raios(540, 860, 1000, t, 26, 0.5) + maria(540, 1330, 3, t, { cara: "riso", cima: -0.5, olhar: 0.1, tomba: S(t * 2) * 3, pose: "carrega", colo: { santo: 1, acordado: 1 } }) + faiscas(540, 900, t, 0.1, 18, 480));
  }, { tr: "luz", som: [[0, "coro"]] }),
  Q(6, "Aí a Igreja junta o seu pedido:", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.02], [d, 540, 800, 1.14]]);
    return igreja(c, t) + cam(c, altar(t) + ["homem2", "idosa", "menina", "mulher2", "homem"].map((p, i) => boneChega(p, i < 3 ? -260 : 1340, [120, 330, 540, 750, 960][i], 1230 + (i % 2) * 20, [2, 2, 2.6, 2, 2][i], t, 0.5 + i * 0.12, "ora", { k: i * 1.6 + 1, cara: "feliz", olhar: 0 })).join(""));
  }, { som: [[0, "passos"]] }),
  Q(7, "“Santa Maria, Mãe de Deus,", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.12], [d, 540, 780, 1]]);
    return cam(c, ceu("dia"), 0.08) + raios(540, 700, 1300, t, 30, 0.5) + cam(c, clarao(540, 720, 860, 0.95) + nuvem(-80 + t * 20, 1100, 2.6) + nuvem(560 - t * 14, 1130, 2.8) + maria(540, 1240, 3, t, { voa: 1, cara: "feliz", pose: "carrega", colo: { santo: 1, acordado: 1 } }) + nuvem(180 + t * 12, 1290, 2.8)) ;
  }, { tr: "funde", som: [[0.1, "coro"]] }),
  Q(7, "rogai por nós, pecadores,", (t, d) => {
    const c = chaves(t, [[0, 440, 860, 1], [d, 560, 860, 1.12]]);
    return igreja(c, t) + multiplica("#b9a8d8", 0.35) + cam(c, feixe(760, -200, 560, 1260, 80, 420, 0.6) + P("homem", 300, 1240, 2.5, t, { ajoelha: 1, pose: [[0, "peito"], [1, "ora"]], cara: [[0, "triste"], [1, "reza"]], olhar: 0.3, cima: [[0, -0.5], [1.1, 0.5]] }) + P("mulher2", 570, 1250, 2.5, t, { ajoelha: 1, pose: "ora", cara: "reza", k: 3 }) + P("menino", 810, 1250, 2.8, t, { pose: "ora", cima: 0.5, k: 5, olhar: -0.2 }));
  }),
  Q(7, "agora e na hora da nossa morte.”", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1], [d, 500, 820, 1.12]]), u = ease((t - 0.4) / 1.2);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(250, 660, 620 * u, 0.9) + op(cl((t - 0.15) / 0.35), maria(230, 980, 2, t, { voa: 1, pose: "abre", olhar: 0.5, cima: -0.4 })) + `<path d="M200 1300 V880 Q540 790 880 880 V1300Z" fill="#7d4f2a"/><path d="M240 1300 V910 Q540 830 840 910 V1300Z" fill="#9a6538"/>` + P("mulher", 930, 1180, 2.1, t, { dir: -1, olhar: 0.7, cima: -0.3, pose: "ora", k: 5 }) + P("idoso", 560, 1300, 2.7, t, { cara: "feliz", olhar: [[0, 0.5], [0.8, 0.5], [1.4, -0.7]], cima: [[0, 0], [1.3, 0.4]], pose: "peito" }) + g(540, 1230, 1.25, `<path d="M-290 -90 Q0 -150 290 -90 L380 900 H-380Z" fill="#8fa9d6"/><path d="M-290 -90 Q0 -150 290 -90 V-50 Q0 -110 -290 -50Z" fill="#fff" opacity=".7"/>`) + P("menina", 830, 1290, 2.2, t, { dir: -1, olhar: 0.8, cara: "feliz", pose: "estende" }));
  }),
  Q(8, "Que tal rezar uma agora mesmo,", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1.02], [d, 500, 860, 1.14]]);
    return casaDentro(c, t) + cam(c, P("menino2", 830, 1260, 3.1, t, { dir: -1, cara: [[0, "surpresa"], [0.8, "riso"]], olhar: 0.6, cima: 0.2, pose: [[0, "parado"], [0.8, "alegria"]] }) + P("mulher", 290, 1240, 2.6, t, { cara: "riso", olhar: 0.6, fala: [[0, 1], [1.2, 0]], pose: [[0, "estende"]], mao: g(0, 46, 0.5, terco(1, S(t * 4) * 8)) }));
  }, { tr: "funde", som: [[0.8, "risada"]] }),
  Q(8, "com quem está perto de você?", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.16], [d, 540, 840, 1]]);
    return casaDentro(c, t) + cam(c, clarao(540, 420, 520, 0.7) + g(540, 640, 0.34, crucifixo(1, t, { halo: 0 })) + multidao(t, [130, 345, 560, 770, 975], 1210, 2.15, ["idoso", "mulher", "menino2", "homem2", "idosa"], (i) => ({ cara: i === 2 ? "feliz" : "reza", pose: "ora", olhar: i < 2 ? 0.4 : i > 2 ? -0.4 : 0 })));
  }),
  { f: 9, ...fecho((t, d) => cam([540, 780, 1.04], ceu("ouro"), 0.08) + raios(540, 760, 1200, t, 26, 0.5) + nuvem(-80 + t * 20, 1140, 2.6) + nuvem(560, 1170, 2.8) + maria(540, 1400, 3.1, t, { cara: "feliz", pose: "abre" }), "O terço guiado está no app."), t: "Ave, Maria, cheia de graça!" },
];
