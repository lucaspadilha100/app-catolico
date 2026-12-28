// inclui: quinta-pecas.js
const amigos = (n, i) => ({ cara: i % 4 === 1 ? "reza" : "feliz", pose: ["ora", "peito", "maos"][i % 3], olhar: 0.8, cima: 0.2 });
const vento = (t, o) => op(o, vezes(8, (i) => { const x = -600 + ((t * (900 + sem(i) * 600) + sem(i + 2) * 2300) % 2300); return `<path d="M${n1(x)} ${n1(320 + sem(i + 5) * 620)} q90 ${n1(S(t * 6 + i) * 30)} 250 0" stroke="#dfe6f5" stroke-width="8" stroke-linecap="round" fill="none" opacity=".5"/>`; }));
const GENTE = ["idosa", "homem2", "mulher2", "menino", "mulher", "idoso", "menina2", "homem", "menina", "menino2"];

const planos = [
  L(1, "Jo 13,34", "“Eu vos dou um novo mandamento:", (t, d) => ceia11(t, zum(t, d, 1.02, 1.2, 540, 840), { pose: [[0, "maos"], [0.4, "acolhe"]], fala: 1, cara: "feliz", olhar: [[0, -0.5], [1.2, 0.5]] }, amigos, { luz: 0.8 }), { tr: "luz", som: [[0.2, "coro"]] }),
  L(1, "Jo 13,34", "amai-vos uns aos outros.", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), u = ease((t - 0.3) / 0.6), l = (x, v) => lerp(x, v, u);
    return cenaculo(c, t) + cam(c, clarao(540, 900, 700, 0.8) + ap("tome", l(-190, -130), 1190, 1.8, t, { pose: [[0, "maos"], [0.4, "abraca"]], cara: "riso", olhar: 0.6 }) + ap("filipe", l(60, 20), 1200, 1.8, t, { dir: -1, pose: [[0, "maos"], [0.4, "abraca"]], cara: "riso", olhar: 0.6 }) + ap("bartolomeu", l(1260, 1200), 1190, 1.8, t, { dir: -1, pose: [[0, "maos"], [0.4, "abraca"]], cara: "riso", olhar: 0.6 }) + ap("simao", l(1010, 1050), 1200, 1.8, t, { pose: [[0, "maos"], [0.4, "abraca"]], cara: "riso", olhar: 0.6 }) + ap("andre", l(170, 290), 1235, 2.1, t, { pose: [[0, "maos"], [0.4, "abraca"]], cara: "riso", olhar: 0.7 }) + ap("mateus", l(600, 480), 1240, 2.1, t, { dir: -1, pose: [[0, "maos"], [0.4, "abraca"]], cara: "riso", olhar: 0.7 }) + ap("tiago", l(960, 830), 1240, 2.05, t, { dir: -1, pose: [[0, "maos"], [0.5, "abraca"]], cara: "riso", olhar: 0.7 }) + ap("joao", l(700, 680), 1235, 2.05, t, { pose: [[0, "maos"], [0.5, "abraca"]], cara: "riso", olhar: 0.7 }));
  }),
  L(1, "Jo 13,34", "Como eu vos amei,", (t, d) => salaPerto(t, { luz: 0.35 }) + clarao(540, 760, 1000, 0.9) + J(540, 1450, lerp(3.05, 3.25, ease(t / d)), t, { pose: [[0, "maos"], [0.3, "peito"]], fala: 1, cara: "feliz", olhar: [[0, 0.4], [0.8, 0]] }) + santo(t, 555, 1075, 200 + 26 * S(t * 4), 0.55)),
  L(1, "Jo 13,34", "amai-vos também vós uns aos outros.”", (t, d) => {
    const c = chaves(t, [[0, 420, 780, 1.06], [d, 660, 780, 1.06]]);
    return colinas(c, t, "ouro") + cam(c, clarao(540, 860, 820, 0.8) + P("mulher", 60, 1215, 1.95, t, { pose: "leva", cara: "riso", olhar: 0.7, mao: g(8, -20, 0.95, pao()) }) + P("leproso", 290, 1220, 1.85, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7, roupa: { faixas: 0 } }) + P("idosa", 560, 1215, 1.9, t, { pose: "ora", cara: "feliz", olhar: 0.5 }) + P("menino", 420, 1240, 2, t, { pose: "abraca", cara: "riso", olhar: 0.7, cima: 0.4 }) + P("homem2", 790, 1215, 2, t, { pose: "abraca", cara: "riso", olhar: 0.7 }) + P("homem", 1010, 1215, 2, t, { dir: -1, pose: "abraca", cara: "riso", olhar: 0.7 }) + P("mulher2", -190, 1210, 1.85, t, { colo: { acordado: 1 }, pose: "carrega", cara: "riso", olhar: 0.5, cima: -0.6 }) + P("menina", 1240, 1240, 1.95, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 }));
  }, { tr: "luz", silencio: 0.8, som: [[0.3, "passaros"]] }),
  L(2, "Jo 15,13", "“Ninguém tem amor maior do que este:", (t, d) => salaPerto(t) + clarao(540, 800, 820, 0.8) + J(540, 1450, lerp(3, 3.2, ease(t / d)), t, { pose: [[0, "maos"], [0.8, "oferece"]], fala: 1, cara: [[0, "feliz"], [1.4, "serio"]], olhar: [[0, -0.6], [1.2, 0.5]] }), { tr: "funde" }),
  L(2, "Jo 15,13", "dar a própria vida pelos seus amigos.", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1.04, 1.14, 540, 820), l = [["tiago", 110, 1], ["joao", 290, 1], ["pedro", 800, -1], ["andre", 980, -1], ["tome", -90, 1], ["filipe", 1170, -1], ["tadeu", -290, 1], ["simao", 1370, -1]];
    return cam(c, ceu("madrugada"), 0.08) + cam(c, clarao(540, 660, 1100, 1) + raios(540, 660, 1500, t, 32, 0.45 * u), 0.4) + cam(c, `<path d="M-900 1120 Q300 1080 540 950 Q780 1080 2100 1120 V2400 H-900Z" fill="#5a4a72"/>` + g(540, 985, 1.75, cruz(1, "#5a3b3a", "#4a2c30")) + clarao(540, 700, 420, 0.7) + l.map(([n, x, k], i) => ap(n, x, 1220 + (i % 2) * 18, 1.85, t, { dir: k, pose: i % 2 ? "ora" : "peito", cara: i % 3 ? "feliz" : "reza", olhar: 0.7, cima: 0.7 })).join(""));
  }, { tr: "luz", silencio: 0.8, som: [[0.2, "coro"]] }),
  L(3, "Jo 15,14", "Vós sois meus amigos,", (t, d) => {
    const c = zum(t, d, 1.04, 1.14);
    return cenaculo(c, t) + cam(c, clarao(540, 860, 700, 0.8) + ap("mateus", 1240, 1190, 1.8, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + ap("andre", 1040, 1200, 1.85, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }) + ap("tiago", 40, 1200, 1.85, t, { pose: "peito", cara: "feliz", olhar: 0.7 }) + ap("tadeu", -160, 1190, 1.8, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + J(540, 1225, 2.35, t, { pose: [[0, "maos"], [0.3, "acolhe"]], fala: 1, cara: "riso", olhar: [[0, -0.6], [0.9, 0.6]] }) + ap("joao", 270, 1245, 2.05, t, { pose: "ora", cara: "riso", olhar: 0.7, cima: 0.3 }) + ap("pedro", 815, 1245, 2.1, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7, cima: 0.3 }));
  }, { tr: "funde" }),
  L(3, "Jo 15,14", "se fizerdes o que eu vos mando.”", (t, d) => {
    const c = chao(t, d, 1.02, 1.12);
    return sala(c, t) + cam(c, clarao(540, 960, 760, 0.75) + sentado("menor", 760, 1205, 1.9, t, { dir: -1, bacia: 1, cara: "riso", olhar: 0.7, cima: -0.4, pose: "peito" }) + apDeJoelhos("simao", 440, 1220, 1.95, t, { cara: "feliz", olhar: 0.7 }) + ap("bartolomeu", 80, 1200, 1.7, t, { pose: "leva", cara: "riso", olhar: 0.7, mao: g(10, -20, 0.6, azimo()) }) + ap("tome", -150, 1195, 1.7, t, { pose: "oferece", cara: "riso", olhar: 0.7 }) + ap("filipe", 1130, 1200, 1.75, t, { dir: -1, pose: "leva", cara: "feliz", olhar: 0.7, mao: g(6, -40, 0.7, jarro("#5f9fb0")) }));
  }, { som: [[0.2, "agua"]] }),
  L(4, "Jo 14,27", "“Eu vos deixo a paz, eu vos dou a minha paz.", (t, d) => {
    const u = ease(t / (d * 0.8)), c = zum(t, d, 1.04, 1.16, 540, 830);
    return ceia11(t, c, { pose: [[0, "maos"], [0.4, "acolhe"]], fala: 1, cara: "feliz", olhar: [[0, 0], [1.2, -0.5], [2, 0.5]] }, (n, i) => ({ cara: [[0, "triste"], [0.6 + (i % 5) * 0.25, i % 3 ? "feliz" : "reza"]], pose: i % 2 ? "ora" : "peito", olhar: 0.8, cima: 0.2 }), { sala: { luz: 0.3 + 0.5 * u }, antes: clarao(540, 760, 300 + 760 * u, 0.75) });
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  L(4, "Jo 14,27", "Não vos dou a paz como o mundo a dá.", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), q = ease((t - 0.7) / 0.4), s = (k, i) => g(k, 1050, 1, vela(t + i, 1 - q, 1) + op(q * (1 - ease((t - 1.3) / 0.9)), `<path d="M0 -76 q${n1(16 + S(t * 5) * 8)} -40 0 -80 q-16 -30 8 -60" stroke="#d8d4e0" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>`));
    return cenaculo(c, t, { semLampada: 1, luz: 0.3 }) + multiplica("#3a3a62", 0.15 + 0.4 * q) + cam(c, clarao(540, 880, 620, 0.9) + ap("tiago", 150, 1190, 1.85, t, { pose: "peito", cara: [[0, "feliz"], [0.8, "surpresa"]], olhar: [[0, 0.6], [0.8, -0.7]] }) + ap("andre", 930, 1190, 1.85, t, { dir: -1, pose: "peito", cara: [[0, "feliz"], [0.8, "surpresa"]], olhar: [[0, 0.6], [0.8, -0.7]] }) + J(540, 1220, 2.4, t, { pose: [[0, "maos"], [0.5, "calice"]], fala: 1, cara: "feliz", olhar: [[0, -0.5], [1.3, 0.5]] }) + toalha(1060, [[60, 0], [250, 1], [830, 2], [1020, 3], [-200, 4], [1260, 5]].map(([k, i]) => s(k, i)).join("") + g(540, 1050, 1.35, vela(t * 0.7, 1.15, 1)) + clarao(540, 930, 300, 0.7))) + vento(t, q);
  }, { som: [[0.5, "vento"]] }),
  L(5, "Jo 14,27", "Não se perturbe o vosso coração, nem tenha medo.”", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return salaPerto(t) + clarao(440, 820, 820, 0.75) + cam(c, J(330, 1420, 2.85, t, { pose: [[0, "peito"], [0.5, "ombro"]], fala: [[0, 1], [d - 0.5, 0]], cara: "feliz", olhar: 0.7, cima: 0 }) + ap("joao", 850, 1420, 2.6, t, { dir: -1, pose: [[0, "abraca"], [1.7, "peito"]], cara: [[0, "triste"], [1.6, "feliz"]], olhar: [[0, 0.1], [1, 0.7]], cima: [[0, -0.6], [1.2, 0.3]] }));
  }, { silencio: 0.6 }),
  L(6, "Jo 17,1", "Depois de falar assim, Jesus levantou os olhos para o céu e disse:", (t, d) => {
    const c = zum(t, d, 1.02, 1.12), u = ease((t - 0.5) / 0.9);
    return cenaculo(c, t, { luz: 0.4 }) + cam(c, ["mateus", "tiago", "joao", "pedro", "andre", "tome"].map((n, i) => { const x = [-150, 50, 240, 850, 1040, 1240][i]; return ap(n, x, 1200 + (i % 2) * 14, 1.85, t, { dir: x < 540 ? 1 : -1, pose: "ora", cara: i % 2 ? "feliz" : "reza", olhar: 0.7, cima: 0.4 }); }).join("")) + feixe(540, -200, 540, 1300, 110, 460, 0.8 * u) + clarao(540, 80, 900, 0.95 * u) + cam(c, clarao(540, 900, 460, 0.6) + J(540, 1230, 2.4, t, { pose: [[0, "maos"], [0.6, "acolhe"]], fala: [[0, 0], [d - 0.7, 1]], cara: "feliz", olhar: [[0, 0.5], [0.6, 0]], cima: [[0, 0], [0.9, 1]] }));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  L(7, "Jo 17,1", "“Pai, chegou a hora.", (t, d) => salaPerto(t, { luz: 0.35 }) + feixe(540, -200, 540, 1400, 150, 680, 0.8) + clarao(540, 60, 1100, 1) + raios(540, 60, 1300, t, 30, 0.35 * ease(t / d)) + J(540, 1450, lerp(3, 3.15, ease(t / d)), t, { pose: [[0, "ora"], [1.4, "acolhe"]], fala: 1, cara: "feliz", olhar: 0, cima: 1 }), { tr: "luz" }),
  L(7, "Jo 17,1", "Glorifica o teu Filho, para que o teu Filho te glorifique,”", (t, d) => {
    const u = ease(t / d), c = [540, lerp(800, 740, u), 1.02];
    return cam(c, ceu("madrugada"), 0.08) + op(u, cam(c, ceu("ouro"), 0.08)) + clarao(540, 100, 1300, 1) + raios(540, 100, 1700, t, 36, 0.6 * u) + cam(c, `<path d="M-900 1130 Q540 1040 2100 1130 V2400 H-900Z" fill="#6a5478"/>` + clarao(540, 900, 640, 0.9) + J(540, 1160, 2, t, { pose: [[0, "peito"], [0.4, "bencao"]], fala: [[0, 1], [d - 0.4, 0]], cara: "feliz", olhar: 0, cima: 1 }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  L(8, "Jo 17,20", "“Eu não rogo só por eles,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return cenaculo(c, t, { luz: 0.4 }) + feixe(540, -200, 540, 1300, 110, 500, 0.6) + clarao(540, 80, 800, 0.8) + cam(c, clarao(540, 900, 520, 0.7) + [["bartolomeu", -260], ["andre", -90], ["tiago", 90], ["mateus", 990], ["tome", 1170], ["filipe", 1340]].map(([n, x], i) => ap(n, x, 1195 + (i % 2) * 16, 1.75, t, { dir: x < 540 ? 1 : -1, pose: "ora", cara: i % 2 ? "reza" : "feliz", olhar: 0.7, cima: 0.3 })).join("") + J(540, 1225, 2.35, t, { pose: "acolhe", fala: 1, cara: "feliz", olhar: [[0, 0], [0.7, -0.6], [1.3, 0.6]], cima: [[0, 0.8], [0.6, 0]] }) + ap("joao", 270, 1245, 2, t, { pose: "ora", cara: "reza" }) + ap("pedro", 815, 1245, 2.05, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.3 }));
  }, { tr: "funde" }),
  L(8, "Jo 17,20", "mas também por aqueles que vão crer em mim", (t, d) => salaPerto(t, { luz: 0.35 }) + feixe(540, -200, 540, 1400, 150, 680, 0.6) + clarao(540, 60, 1000, 0.9) + J(540, 1450, 3.1, t, { pose: [[0, "peito"], [0.5, "estende"]], fala: 1, cara: "feliz", olhar: [[0, 0], [0.5, 0.8]], cima: [[0, 0.9], [0.5, 0.3]] })),
  L(8, "Jo 17,20", "por meio da palavra deles,", (t, d) => {
    const c = chaves(t, [[0, 320, 780, 1.05], [d, 760, 780, 1.05]]), xs = [380, 540, 700, 860, 1020, 1190, 1360, 1530], l = ["menino", "mulher2", "homem2", "idosa", "menina2", "homem", "mulher", "menino2"];
    return colinas(c, t, "ouro") + clarao(120, 640, 700, 0.6) + cam(c, clarao(100, 900, 520, 0.8) + ap("pedro", 60, 1225, 2.15, t, { pose: "prega", fala: 1, cara: "riso", olhar: 0.7 }) + ap("joao", -180, 1210, 1.95, t, { pose: "leva", cara: "feliz", olhar: 0.7, mao: g(6, -30, 0.34, rolo(t, 1, 1, 5)) }) + xs.map((x, i) => { const q = 0.3 + i * 0.24; return P(l[i], x, 1215 + (i % 2) * 26, 1.85, t, { dir: i % 3 === 2 ? 1 : -1, pose: [[0, "maos"], [q, i % 2 ? "ora" : "peito"]], cara: [[0, "surpresa"], [q, i % 3 ? "riso" : "feliz"]], olhar: 0.7, cima: 0.3, k: i * 1.6 }); }).join("") + xs.map((x, i) => clarao(x, 900, 210 * S(cl((t - 0.3 - i * 0.24) / 0.7) * PI), 0.45)).join(""));
  }, { tr: "luz", som: [[0.3, "passaros"]] }),
  L(9, "Jo 17,21", "para que todos sejam um.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), xs = vezes2(10, (i) => -340 + i * 196);
    return colinas(c, t, "ouro") + clarao(540, 420, 900, 0.9) + cam(c, clarao(540, 860, 800, 0.8) + xs.map((x, i) => [x, i]).sort((a, b) => (TIPOS[GENTE[a[1]]].crianca ? 1 : 0) - (TIPOS[GENTE[b[1]]].crianca ? 1 : 0)).map(([x, i]) => { const w = lerp(x + (x < 540 ? -60 : 60), x, ease(t / 0.8)), cr = TIPOS[GENTE[i]].crianca; return P(GENTE[i], w, cr ? 1230 : 1205, cr ? 1.95 : 1.85, t, { pose: "deMaos", cara: "riso", olhar: S(t * 2 + i) * 0.6, cima: 0.1, k: i * 1.6 }); }).join(""));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  L(9, "Jo 17,21", "Como tu, Pai, estás em mim, e eu em ti,”", (t, d) => {
    const u = ease(t / d);
    return cam([540, 740, 1], ceu("noite"), 1) + estrelas(t, 110, 1500) + clarao(540, 20, 1300, 1) + raios(540, 20, 1700, t, 34, 0.5) + feixe(540, -200, 540, 1500, 170, 720, 0.75) + clarao(540, 800, 1000 * (0.6 + 0.4 * u), 0.95) + J(540, 1440, lerp(2.95, 3.1, u), t, { pose: [[0, "acolhe"], [0.8, "peito"]], fala: [[0, 1], [d - 0.4, 0]], cara: "feliz", olhar: 0, cima: 1 }) + santo(t, 545, 1085, 220 + 24 * S(t * 3.5), 0.6);
  }, { tr: "luz", silencio: 0.8, som: [[0.1, "coro"]] }),
];
POSES.deMaos = (t) => ({ d: [100, -100 + S(t * 3) * 6], e: [-100, -100 + S(t * 3) * 6] });
