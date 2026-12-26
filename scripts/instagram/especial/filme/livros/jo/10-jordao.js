// inclui: 10-pecas.js
const batista = (x, y, s, t, o = {}) => P("joao", x, y, s, t, { balanca: 0.5, ...o });
const agua = (t, y, o = 0.94) => { const faixa = (r) => { let p = `M-900 ${y + r * 70}`; for (let x = -900; x <= 1980; x += 45) p += ` L${x} ${n1(y + r * 70 + S(x / 90 + t * (2.3 - r * 0.4) + r * 2) * 9)}`; return `<path d="${p} V2400 H-900Z" fill="${["#46a6d6", "#3a97c8", "#2f88ba"][r]}" opacity="${o}"/>`; }; return faixa(0) + faixa(1) + faixa(2) + vezes(16, (i) => `<path d="M${n1(((sem(i) * 1900 + t * 60) % 1900) - 400)} ${n1(y + 24 + sem(i + 5) * 260)} q34 -9 68 0" stroke="#fff" stroke-opacity=".5" stroke-width="6" fill="none" stroke-linecap="round"/>`); };
const margem = (c, t, n = "dia") => cam(c, ceu(n), 0.08) + cam(c, nuvem(60 + t * 14, 330, 1) + nuvem(720 + t * 9, 220, 0.8), 0.2) + cam(c, monte(880, 46, 1, "#a9cfa0"), 0.4) + cam(c, monte(950, 26, 3, "#7fb878") + g(30, 950, 1, palmeira(t)) + g(1060, 945, 1.1, arvore(t, 2)) + g(300, 955, 0.8, arvore(t, 4)), 0.75);
const rio = (c, t, y, dentro, frente = "", n = "dia") => margem(c, t, n) + cam(c, agua(t, 965, 1) + dentro + agua(t, y, 0.95) + frente);
POSES.batiza10 = (t) => ({ d: [116, -272 + S(t * 3) * 3], e: [-56, -80] });
const concha10 = `<path d="M-6 -10 Q30 -34 44 0 Q30 26 -4 14Z" fill="#fbe7c8" stroke="#d9a94a" stroke-width="4"/>`;
const fio10 = (x0, y0, x1, y1, t, n = 12) => vezes(n, (i) => { const v = (t * 1.9 + i / n) % 1; return `<circle cx="${n1(lerp(x0, x1, v) + S(i * 7) * 8)}" cy="${n1(lerp(y0, y1, v * v))}" r="${n1(11 - 4 * v)}" fill="${i % 3 ? "#9fdcf7" : "#e6f7ff"}"/>`; });
const planos = [
  cena(39, "39", "Então os judeus procuravam prendê-lo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease(t / (d * 0.8));
    return alpendre([540, 780, 1.1], t) + cam(c, clarao(540, 860, 420, 0.7) + J(540, 1180, 2.05, t, { pose: "maos", cara: "serio", olhar: [[0, -0.6], [0.9, 0.6]] }) + [[1, 60, 1], [3, 1020, -1], [4, -190, 1], [0, 1270, -1]].map(([i, x, e], k) => chefe(i, x + e * 130 * u, 1270 + (k > 1 ? -20 : 10), 2.1, t, { dir: e, anda: u < 0.96 ? "anda" : 0, pose: "estende", cara: "bravo", olhar: 0.7 })).join(""));
  }, { tr: "funde", musica: "tenso", som: [[0.2, "passos"], [0.9, "passos"]] }),
  cena(39, "39", "mas ele escapou das suas mãos.", (t, d) => {
    const x = lerp(560, 1010, ease(t / d)), c = chaves(t, [[0, 480, 780, 1.04], [d, 640, 780, 1.04]]);
    return alpendre(c, t) + cam(c, chefe(1, 160, 1230, 2, t, { pose: "abre", cara: "surpresa", olhar: S(t * 7) * 0.8 }) + chefe(3, 380, 1260, 2.05, t, { dir: -1, pose: "coca", cara: "surpresa", olhar: S(t * 6 + 1) * 0.8 }) + chefe(4, -80, 1240, 2, t, { pose: "procura", cara: "surpresa", olhar: S(t * 6) * 0.7 }) + clarao(x, 860, 440, 0.75) + J(x, 1230, 2.2, t, { anda: "anda", cara: "feliz", olhar: 0.4 }) + colunaT(700, 1330, 1100, 1.2));
  }, { tr: "desliza", som: [[0.2, "passos"], [0.8, "passos"]] }),
  cena(40, "40", "E retirou-se outra vez", (t, d) => {
    const x = lerp(330, 640, t / d), c = [lerp(480, 570, t / d), 780, 1.03];
    return ermo(c, t, "ouro") + cam(c, `<path d="M-1200 1150 Q540 1110 2300 1150 V1300 Q540 1270 -1200 1310Z" fill="#f4dfae"/>` + clarao(x, 860, 480, 0.6) + ap("tiago", x - 460, 1215, 1.8, t, { anda: "anda", olhar: 0.5 }) + ap("pedro", x - 270, 1235, 1.9, t, { anda: "anda", olhar: 0.5, pose: "ombrinhos" }) + ap("joao", x + 230, 1210, 1.8, t, { anda: "anda", olhar: 0.5 }) + J(x, 1245, 2.3, t, { anda: "anda", cara: "feliz", olhar: 0.5 })) + rajada(t, 3);
  }, { tr: "funde", musica: "caminho", som: [[0.2, "passos"], [0.9, "passos"]] }),
  cena(40, "40", "para o outro lado do Jordão,", (t, d) => {
    const x = lerp(300, 720, t / d), c = [540, 790, 1.04];
    return rio(c, t, 1170, clarao(x, 860, 480, 0.6) + ap("pedro", x - 300, 1240, 2, t, { anda: "anda", pose: "ombrinhos", cara: "surpresa", olhar: 0.5 }) + ap("andre", x - 520, 1230, 1.95, t, { anda: "anda", olhar: 0.5 }) + J(x, 1240, 2.3, t, { anda: "anda", cara: "feliz", olhar: 0.5 }) + `<path d="M900 1130 Q1100 1060 2200 1070 V1400 H880Z" fill="#8fbf6b"/>`, vezes(3, (i) => { const v = (t * 0.8 + i / 3) % 1; return g(-60 + i * 190 + v * 60, 1300 - 130 * S(v * PI), 0.75, peixe(t), -40 + v * 80); }), "ouro") + bando(700 - t * 80, 420, t, 4, "#fff");
  }, { som: [[0.1, "agua"], [0.9, "agua"]] }),
  cena(40, "40", "ao lugar onde João batizava no princípio,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return lembranca(rio(c, t, 1150, batista(360, 1230, 2.4, t, { pose: "batiza10", cara: "riso", olhar: 0.7, mao: concha10 }) + P("homem2", 690, 1260, 2.1, t, { dir: -1, pose: "ora", cara: "reza" }) + fio10(660, 640, 690, 760, t) + P("mulher", 960, 1235, 1.9, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7 }) + P("idoso", 1180, 1225, 1.9, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7 }) + P("menino", 60, 1235, 2, t, { pose: "alegria", cara: "riso", olhar: 0.6 })));
  }, { tr: "luz", musica: "sereno", som: [[0.2, "agua"], [0.9, "agua"]] }),
  cena(40, "40", "e ficou ali.", (t, d) => {
    const c = zum(t, d, 1.12, 1);
    return jordao(c, t, "tarde") + cam(c, clarao(540, 900, 520, 0.8) + g(690, 1262, 1.7, pedra(0.8)) + J(540, 1235, 2.2, t, { ajoelha: 1, pose: "maos", cara: "feliz", olhar: S(t * 1.5) * 0.6 }) + ap("joao", 270, 1250, 1.9, t, { ajoelha: 1, cara: "feliz", olhar: 0.7 }) + ap("pedro", 830, 1255, 2, t, { dir: -1, ajoelha: 1, cara: "feliz", olhar: 0.7 }) + g(540, 1300, 1.1, `<path d="M-60 6 L46 -20 M60 6 L-46 -20" stroke="#5c3b22" stroke-width="20" stroke-linecap="round"/>${g(-18, -14, 1.2, chama(t))}${g(20, -12, 1, chama(t + 2))}`) + ov("vovo", 60, 1290, 1.7, t, { deita: 1, cara: "dorme" }) + ap("andre", 1090, 1240, 1.9, t, { dir: -1, ajoelha: 1, olhar: 0.7 }) + ap("filipe", -180, 1240, 1.9, t, { ajoelha: 1, olhar: 0.7 }));
  }, { tr: "funde", som: [[0.2, "agua"]] }),
  cena(41, "41", "Muitos foram até ele e diziam:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), l = [["mulher", 0, 1.9, { colo: { acordado: 1 } }], ["homem2", 1, 1.95, {}], ["idoso", 2, 1.85, {}], ["menina", 0.5, 2, {}], ["homem", 3, 1.9, {}], ["mulher2", 4, 1.9, {}], ["menino2", 3.4, 2, {}]];
    return jordao(c, t) + cam(c, `<path d="M-900 1200 Q200 1165 900 1200 T2300 1190 V1290 Q900 1270 -900 1300Z" fill="#e6cf98"/>` + clarao(840, 860, 480, 0.75) + J(850, 1230, 2.25, t, { dir: -1, pose: "acolhe", cara: "riso", olhar: 0.6 }) + ap("pedro", 1130, 1220, 1.95, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.6 }) + l.map(([n, q, s, o], i) => { const u = sai((t + 0.3 - q * 0.08) / 1.4), px = 540 - q * 165; return P(n, px - 420 * (1 - u), 1235 + (i % 3) * 22, s, t, { anda: u < 0.95 ? "anda" : 0, cara: "riso", olhar: 0.7, fala: i % 2 ? 1 : 0, k: i * 1.7, ...o }); }).join(""));
  }, { tr: "luz", som: [[0.1, "passos"], [0.7, "passos"], [1, "passaros"]] }),
  cena(41, "41", "“É certo que João não fez milagre algum,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return jordao([540, 780, 1.25], t) + cam(c, P("menina", 560, 1290, 2, t, { pose: "peito", cara: "surpresa", olhar: 0.6, cima: 0.7 }) + P("homem2", 830, 1290, 2.4, t, { dir: -1, pose: "queixo", cara: "feliz", olhar: 0.7 }) + P("idosa", 1100, 1270, 2.1, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }) + P("idoso", 280, 1300, 2.55, t, { pose: [[0, "abre"], [d * 0.55, "nega"]], fala: 1, cara: "feliz", olhar: 0.7 }) + P("homem", -40, 1270, 2.1, t, { pose: "queixo", cara: "feliz", olhar: 0.7 }));
  }, { som: [[0.4, "agua"]] }),
  cena(42, "42", "mas tudo o que João disse deste homem", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), x = lerp(1010, 840, t / d);
    return lembranca(jordao(c, t, "ouro") + cam(c, `<path d="M-900 1200 Q200 1165 900 1200 T2300 1190 V1290 Q900 1270 -900 1300Z" fill="#e6cf98"/>` + clarao(x, 860, 560, 0.9) + raios(x, 850, 620, t, 20, 0.35) + J(x, 1240, 2.3, t, { dir: -1, anda: "anda", cara: "feliz", olhar: 0.5 }) + batista(270, 1250, 2.4, t, { pose: [[0, "peito"], [0.4, "aponta"]], fala: 1, cara: "riso", olhar: 0.7 }) + ov("pingo", 520, 1290, 1.9, t, { cara: "riso", olhar: 0.7, cima: 0.7 }) + P("homem", 20, 1220, 1.9, t, { pose: "peito", cara: "surpresa", olhar: 0.7 }) + P("mulher2", -200, 1220, 1.9, t, { pose: "peito", cara: "riso", olhar: 0.7 })));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  cena(42, "42", "era verdadeiro.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return jordao([540, 780, 1.3], t) + clarao(540, 780, 700, 0.6) + cam(c, P("mulher", 850, 1310, 2.35, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6 }) + P("idoso", 270, 1310, 2.4, t, { pose: "ora", cara: "riso", olhar: 0.6 }) + P("menino", 560, 1310 + salto(t, 0.3, 80, 0.45) + salto(t, 0.9, 80, 0.45), 2.2, t, { pose: "alegria", cara: "riso" }) + P("homem2", 1160, 1290, 2.2, t, { dir: -1, pose: "alegria", cara: "riso" }) + P("idosa", -60, 1290, 2.15, t, { pose: "ora", cara: "riso" }));
  }, { som: [[0.4, "risada"]] }),
  cena(42, "42", "E muitos creram nele.", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1.2], [d, 540, 770, 0.98]]), n = ["idoso", "mulher", "homem2", "idosa", "homem", "mulher2", "menino", "menina", "menino2", "menina2"];
    return jordao(c, t, "ouro") + clarao(540, 760, 900, 1) + raios(540, 740, 1200, t, 28, 0.4) + cam(c, J(540, 1160, 2, t, { pose: "abre", cara: "riso", olhar: S(t * 2) * 0.6 }) + vezes(10, (i) => { const x = i < 5 ? 330 - i * 165 : 750 + (i - 5) * 165; return P(n[(i * 3) % 10], x, 1225 + (i % 5) * 6 + (i % 2) * 44, 1.8, t, { dir: x < 540 ? 1 : -1, pose: ["ora", "alegria", "peito", "ora", "alegria"][i % 5], cara: i % 5 === 3 ? "reza" : "riso", ajoelha: i % 5 === 0 ? 1 : 0, olhar: 0.7, cima: 0.4, k: i }); }) + ov("pingo", 540, 1310, 1.7, t, { cara: "riso", cima: 0.9 })) + bando(240 + t * 110, 420, t, 6, "#fff");
  }, { tr: "luz", musica: "gloria", som: [[0.2, "coro"]] }),
];
