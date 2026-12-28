// inclui: 5-pecas.js
const rato5 = (t) => `<ellipse cy="-26" rx="50" ry="30" fill="#8d8894"/><path d="M46 -20 Q110 ${n1(-10 + S(t * 6) * 14)} 130 -50" stroke="#c9a0a4" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="-46" cy="-44" r="26" fill="#8d8894"/><circle cx="-38" cy="-72" r="16" fill="#c9a0a4"/><circle cx="-56" cy="-48" r="5" fill="${TINTA}"/><circle cx="-72" cy="-38" r="5" fill="#d98a94"/>`;
const naCela5 = (t, f, y = 1240) => doze5(t, f, { y, s: 1.7, sobe: 130, z: 0.92 });
const guardaDePe5 = (q, x, y, s, t, o = {}) => at(q, x, y, s, t, { cara: "serio", pose: "cruzados", ...o });
const NOITE5 = (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return porta4(c, t, 0, { tipo: "carcere", ceu: "noite" }) + cam(c, `<circle cx="820" cy="220" r="52" fill="#fdf3cf"/>` + clarao(820, 220, 240, 0.7) + guardaDePe5("g1", 190, 1255, 2.05, t, { pose: "cruzados", cara: "dorme", inclina: 5 + S(t * 1.6) * 3 }) + guardaDePe5("g2", 890, 1255, 2.05, t, { dir: -1, pose: "cruzados", cara: [[0, "serio"], [0.8, "dorme"]], inclina: [[0, 0], [1, 7]] }) + g(540, 1262, 0.9, gato4(t)));
};
const ANJO5 = (t, d) => {
    const u = ease(t / 0.9), c = zum(t, d, 1.02, 1.1);
    return prisao4(c, t, { lua: 1, feixe: 0.4 * (1 - u) }) + clarao(540, 780, 1100 * u, 1) + cam(c, op(u, anjo5(540, lerp(1180, 1240, u), 2.35, t, { pose: [[0, "ora"], [0.8, "acolhe"]], olhar: 0 })));
};
const planos = [
  A5(29, 17, "Então o sumo sacerdote e todos os que estavam com ele,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return galeria4([540, 740, 1.15], t, "tarde") + cam(c, todos4(t, [["ch1", -230, 1290, 2.1], ["alexandre", 150, 1300, 2.2], ["joaoS", 930, 1300, 2.2], ["ch4", 1310, 1290, 2.1]], (q, i, x) => ({ dir: x < 540 ? 1 : -1, pose: ["cruzados", "cochicha", "queixo", "maos"][i], fala: i === 1 ? 1 : 0, cara: "serio", olhar: 0.7 })) + at("caifas", 540, 1345, 2.55, t, { pose: [[0, "maos"], [1, "cruzados"]], cara: [[0, "serio"], [1.6, "bravo"]], olhar: S(t * 1.6) * 0.5 }));
  }, { tr: "funde", musica: "tenso", som: [[0.2, "passos"]] }),
  A5(29, 17, "do grupo dos saduceus,", (t, d) => plenario4(chaves(t, [[0, 700, 720, 1.25], [d, 460, 720, 1.2]]), t, (i) => ({ pose: ["cruzados", "queixo", "cochicha"][i % 3], cara: "serio", olhar: i % 2 ? 0.7 : -0.6 })), { tr: "funde" }),
  A5(29, 17, "ficaram cheios de inveja e de ciúme.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), y = (i) => lerp(1410, 1340, ease((t - 0.2 - i * 0.2) / 0.35));
    return salaPerto4(t, 540, 1.25) + multiplica("#8f7a5a", 0.25) + cam(c, at("ch1", 170, y(0), 2.4, t, { pose: [[0, "maos"], [0.4, "ergue"]], cara: "bravo", olhar: 0.5 }) + at("caifas", 545, y(1) + 30, 2.6, t, { pose: [[0, "maos"], [0.5, "cruzados"], [1.4, "umDedo4"]], cara: "bravo", fala: [[0, 0], [1.3, 1]], olhar: S(t * 2.4) * 0.6 }) + at("alexandre", 920, y(2), 2.4, t, { dir: -1, pose: [[0, "maos"], [0.7, "queixo"]], cara: "bravo", olhar: 0.5 }));
  }),
  A5(30, 18, "Mandaram prender os apóstolos", (t, d) => {
    const u = ease(t / 1), c = zum(t, d, 1.02, 1.07);
    const preso = (i) => ({ cara: [[0, "feliz"], [0.6 + (i % 3) * 0.1, i % 2 ? "surpresa" : "sereno"]], pose: [[0, "maos"], [0.7, "amarrado"]], olhar: 0.3 });
    return galeria4(c, t, "tarde") + cam(c, todos4(t, [["tome", -390, 1130, 1.6], ["mateus", -200, 1130, 1.6], ["andre", 430, 1105, 1.6], ["matias", 650, 1105, 1.6], ["filipeApostolo", 1280, 1130, 1.6], ["simaoZelote", 1470, 1130, 1.6], ["tiago", 325, 1225, 1.75], ["joao", 755, 1225, 1.75], ["pedro", 540, 1235, 1.9]], (q, i, x) => ({ dir: x < 540 ? 1 : -1, ...preso(i) })) + at("g0", lerp(-420, 85, u), 1262, 2, t, { anda: u < 0.97 ? "anda" : 0, pose: u < 0.97 ? undefined : "maos", cara: "serio", olhar: 0.6 }) + at("g3", lerp(1500, 995, u), 1262, 2, t, { dir: -1, anda: u < 0.97 ? "anda" : 0, pose: u < 0.97 ? undefined : "maos", cara: "serio", olhar: 0.6 }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  A5(30, 18, "e os puseram na cadeia pública.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = 1 - ease((t - 1) / 0.6);
    return porta4(c, t, u, { tipo: "carcere", ceu: "tarde", dentro: at("matias", 430, 1120, 1.4, t, { cara: "sereno", pose: "maos", olhar: 0.3 }) + at("joao", 650, 1120, 1.4, t, { dir: -1, cara: "sereno", pose: "maos", olhar: 0.3 }) + pedroAt(540, 1135, 1.5, t, { cara: "sereno", pose: "noPeito", olhar: 0 }) }) + cam(c, guardaDePe5("g1", 180, 1255, 2.1, t, { olhar: 0.6 }) + guardaDePe5("g2", 900, 1255, 2.1, t, { dir: -1, pose: [[0, "estende"], [1.4, "cruzados"]], olhar: 0.6 }));
  }, { tr: "funde", som: [[1.3, "porta"]] }),
  A5(31, 19, "Mas, durante a noite, o anjo do Senhor", emDois(0.45, NOITE5, ANJO5), { tr: "funde", musica: "noite", som: [[1, "coro"]] }),
  A5(31, 19, "abriu as portas da prisão,", (t, d) => {
    const u = ease((t - 0.5) / 0.9), c = zum(t, d, 1.02, 1.08);
    return porta4(c, t, u, { tipo: "carcere", ceu: "noite", tochas: 0, dentro: clarao(540, 900, 520, 0.9) + at("joao", 670, 1120, 1.3, t, { dir: -1, pose: "ora", cara: "surpresa", olhar: 0.4 }) + pedroAt(520, 1130, 1.45, t, { dir: -1, pose: "ora", cara: "surpresa", olhar: 0.5 }) }) + clarao(170, 840, 700, 0.8) + cam(c, anjo5(140, 1250, 1.65, t, { pose: [[0, "ora"], [0.3, "estende"]], olhar: 0.6 }) + guardaDePe5("g2", 960, 1255, 1.95, t, { dir: -1, cara: "dorme", inclina: 7 }));
  }, { som: [[0.6, "porta"]] }),
  A5(31, 19, "levou os apóstolos para fora e lhes disse:", (t, d) => {
    const u = t / d, c = zum(t, d, 1.02, 1.07);
    return rua4(c, t, "noite", 0.3) + cam(c, clarao(820, 860, 760, 0.8) + anjo5(880, 1240, 2.15, t, { dir: -1, pose: [[0, "leva"], [1.5, "bencao"]], fala: [[0, 0], [1.4, 1]], olhar: 0.6 }) + [["mateus", -330, 1190], ["tome", -170, 1200], ["andre", 0, 1190], ["tiago", 110, 1215], ["joao", 270, 1240], ["pedro", 500, 1250]].map(([q, x, y], i) => at(q, x - 120 + u * 120, y, q === "pedro" ? 2.1 : 1.9, t, { anda: t < d * 0.7 ? "anda" : 0, pose: t < d * 0.7 ? undefined : "ora", cara: "riso", olhar: 0.7, cima: 0.2 })).join(""));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  A5(32, 20, "“Ide, apresentai-vos no templo", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return cam(c, ceu("noite"), 0.06) + cam(c, estrelas(t, 90, 900), 0.1) + cam(c, clarao(800, 620, 420, 0.7) + g(880, 760, 0.85, fachada4(1, "ouro")), 0.45) + cam(c, `<path d="M-1200 1000 Q540 900 2300 1000 V2400 H-1200Z" fill="#33406a"/>` + anjo5(350, 1400, 2.7, t, { pose: [[0, "acolhe"], [0.5, "apontaAlto"]], fala: 1, olhar: 0.6 }));
  }, { tr: "luz" }),
  A5(32, 20, "e anunciai ao povo todas as palavras desta Vida.”", (t, d) => {
    const u = ease((t - 0.3) / 1.2);
    return ret("#1d2350") + estrelas(t, 90, 1100) + clarao(540, 640, 1100, 1) + raios(540, 640, 1500, t, 30, 0.4) + anjo5(540, lerp(1450, 1480, t / d), 2.75, t, { pose: [[0, "leva"], [1, "bencao"]], fala: 1, cara: "riso", olhar: 0 }) + vezes(9, (i) => { const v = (t * 0.45 + i / 9) % 1, a = -PI * (0.05 + 0.9 * i / 8); return g(540 + C(a) * (260 + 460 * v), 760 + S(a) * (240 + 360 * v), 0.9 * u, estrelinha(0, 0, 0.8 * S(v * PI), t * 30)); });
  }, { som: [[0.3, "coro"]] }),
  A5(33, 21, "Eles obedeceram e, ao amanhecer, entraram no templo", (t, d) => {
    const c = zum(t, d, 1, 1.08), u = ease(t / d);
    return atrio4(c, t, "madrugada") + op(u * 0.6, cam(c, clarao(540, 700, 900, 1), 0.4)) + cam(c, [["matias", -160, 1130, 1.3], ["bartolomeu", 60, 1125, 1.3], ["andre", 260, 1130, 1.35], ["tome", 830, 1130, 1.35], ["mateus", 1020, 1125, 1.3], ["filipeApostolo", 1230, 1130, 1.3], ["tiago", 180, 1230, 1.75], ["pedro", 420, 1250, 1.95], ["joao", 660, 1245, 1.85], ["judasTadeu", 890, 1230, 1.75]].map(([q, x, y, s], i) => at(q, lerp(x, 540 + (x - 540) * 0.9, u), y - 34 * u, s, t, { dir: x < 540 ? 1 : -1, anda: "anda", cara: "riso", olhar: 0.4, cima: 0.3 })).join("")) + bando(300 + t * 160, 380, t, 5, "#fff");
  }, { tr: "funde", musica: "caminho", som: [[0.1, "passaros"], [0.8, "passos"]] }),
  A5(33, 21, "e começaram a ensinar.", (t, d) => {
    const c = zum(t, d, 1.04, 1);
    return galeria4(c, t, "ouro") + cam(c, at("tiago", 130, 1220, 1.95, t, { pose: "leva", fala: 1, cara: "riso", olhar: -0.4 }) + at("joao", 930, 1220, 1.95, t, { dir: -1, pose: "peito", cara: "riso", fala: 1, olhar: -0.4 }) + pedroAt(530, 1235, 2.2, t, { pose: [[0, "maos"], [0.4, "acolhe"]], fala: 2, cara: "riso", olhar: S(t * 2) * 0.7 }) + plateia(t, [[1390, 1.9]], { bracos: 0.2, k: 12 }));
  }),
  A5(34, 21, "O sumo sacerdote e os que estavam com ele chegaram", (t, d) => {
    const c = zum(t, d, 1.02, 1.05), x = anda4(t, d, -260, 60);
    return porta4(c, t, 1, { tipo: "conselho", luz: 0.6 }) + cam(c, todos4(t, [["joaoS", x - 20, 1215, 1.95], ["ch2", x + 1100, 1215, 1.95], ["alexandre", x + 250, 1235, 2], ["ch4", x + 830, 1235, 2], ["caifas", x + 540, 1260, 2.25]], (q) => ({ anda: "anda", cara: q === "caifas" ? "feliz" : "serio", olhar: 0.6 })));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  A5(34, 21, "e reuniram o conselho", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return salaPerto4(t, 540, 1.28) + cam(c, at("caifas", 540, 1400, 2.65, t, { pose: [[0, "maos"], [0.3, "ergue"]], fala: [[0, 0], [0.3, 1]], cara: "feliz", olhar: S(t * 3) * 0.6 }) + at("escriba", 940, 1330, 2.15, t, { dir: -1, pose: "escreve", cara: "serio", olhar: 0.5, cima: -0.5 }) + g(940, 1130, 0.6, rolo(9)) + at("g2", 130, 1330, 2.1, t, { pose: "maos", cara: "serio", olhar: 0.6 }));
  }, { tr: "funde", som: [[0.4, "papel"]] }),
  A5(34, 21, "e todos os anciãos do povo de Israel.", (t, d) => plenario4(chaves(t, [[0, 260, 720, 1.2], [d * 0.55, 800, 720, 1.2], [d, 540, 740, 1]]), t, (i) => ({ pose: [[0, "maos"], [0.5 + (i % 6) * 0.3, ["peito", "cruzados", "queixo"][i % 3]]], cara: i % 4 ? "serio" : "feliz", olhar: S(t * 1.5 + i) * 0.7 })), { tr: "funde", som: [[0.5, "papel"]] }),
  A5(34, 21, "Depois mandaram buscar os apóstolos na prisão.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), k = 1.1, x = Math.max(0, t - k) * 320;
    return salaPerto4(t, 540, 1.22) + cam(c, at("g1", 780 + x, 1275, 2.15, t, { dir: t < k ? -1 : 1, anda: t < k ? 0 : "anda", pose: t < k ? "maos" : undefined, inclina: [[0, 0], [0.4, 8], [0.8, 0]], cara: "serio", olhar: 0.6 }) + at("caifas", 330, 1340, 2.55, t, { pose: [[0, "leva"], [k, "cruzados"]], fala: [[0, 1], [k, 0]], cara: "serio", olhar: 0.6 }));
  }, { tr: "funde", som: [[1.2, "passos"]] }),
  A5(35, 22, "Os guardas foram até lá e abriram a prisão,", (t, d) => {
    const u = ease((t - 1.4) / 0.6), c = zum(t, d, 1.02, 1.08);
    return porta4(c, t, u, { tipo: "carcere", ceu: "dia", tochas: 0, dentro: g(540, 1128, 0.75, rato5(t)) }) + cam(c, at("g0", lerp(60, 280, ease(t / 1.1)), 1262, 2.1, t, { anda: t < 1.1 ? "anda" : 0, pose: t < 1.1 ? undefined : "estende", cara: "serio", olhar: 0.6 }) + at("g1", lerp(1100, 850, ease(t / 1.1)), 1262, 2.1, t, { dir: -1, anda: t < 1.1 ? "anda" : 0, pose: t < 1.1 ? undefined : "estende", cara: [[0, "serio"], [1.9, "surpresa"]], olhar: 0.6 }));
  }, { tr: "funde", som: [[0.1, "passos"], [1.5, "porta"]] }),
  A5(35, 22, "mas não encontraram os apóstolos.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return prisao4(c, t, { janela: "#a9dcf3", abre: 1, feixe: 0.5 }) + cam(c, at("g0", 260, 1240, 2.1, t, { pose: [[0, "procura"], [0.8, "ombros4"]], cara: "surpresa", olhar: [[0, -0.7], [0.5, 0.7], [0.9, 0]] }) + at("g1", 690, 1240, 2.05, t, { dir: -1, pose: [[0, "procura"], [0.7, "tapa"]], cara: "surpresa", olhar: 0.5, cima: [[0, 0.5], [0.6, -0.8]] }) + g(480, 1300, 0.75, rato5(t)));
  }),
  A5(35, 22, "Então voltaram e deram a notícia:", (t, d) => {
    const u = ease(t / 0.9), c = zum(t, d, 1, 1.05), a = u < 0.97;
    return plenario4(c, t, () => ({ olhar: 0.4, cara: "serio" }), { vao: [540, 330] }) + cam(c, at("g0", lerp(-420, 390, u), 1262, 2, t, { anda: a ? "corre" : 0, pose: a ? undefined : "leva", fala: a ? 0 : 1, cara: "surpresa", olhar: 0.3 }) + at("g1", lerp(-120, 700, u), 1255, 1.95, t, { anda: a ? "corre" : 0, pose: a ? undefined : "nosOlhos", cara: "surpresa", olhar: -0.3 }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  A5(36, 23, "“Encontramos a prisão", (t, d) => salaPerto4(t, 540, 1.35) + at("g0", 540, lerp(1450, 1480, ease(t / d)), 2.9, t, { pose: [[0, "maos"], [0.4, "acolhe"]], fala: 1, cara: "surpresa", olhar: S(t * 3) * 0.6 })),
  A5(36, 23, "muito bem fechada", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 860);
    return imaginado(porta4(c, t, 0, { tipo: "carcere", ceu: "dia", tochas: 0 }) + cam(c, vezes(3, (i) => g(540, 700 + i * 150, sai((t - 0.3 - i * 0.35) / 0.3), `<rect x="-250" y="-20" width="500" height="40" rx="12" fill="#8f94a8"/><rect x="-42" y="-34" width="84" height="68" rx="12" fill="#c9a062"/><circle cy="-4" r="11" fill="#3c4064"/><rect x="-5" y="-2" width="10" height="24" fill="#3c4064"/>`)) + at("g1", 175, 1255, 1.95, t, { pose: "leva", cara: "serio", olhar: 0.7 })));
  }, { tr: "funde", som: [[0.4, "batida"]] }),
  A5(36, 23, "e os guardas de pé diante das portas.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return imaginado(porta4(c, t, 0, { tipo: "carcere", ceu: "dia", tochas: 0 }) + cam(c, guardaDePe5("g2", 330, 1260, 2.2, t, { olhar: S(t * 2) * 0.8 }) + guardaDePe5("g3", 750, 1260, 2.2, t, { dir: -1, olhar: S(t * 2 + 1) * 0.8 }) + g(540, 1285, 0.85, gato4(t))));
  }),
  A5(36, 23, "Mas, quando abrimos,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return imaginado(prisao4(c, t, { janela: "#a9dcf3", abre: ease((t - 0.2) / 0.7), feixe: 0.5 }) + cam(c, g(430, 1230, 1.5, rato5(t))));
  }, { tr: "funde", som: [[0.2, "porta"]], larga: [540, 900, 1] }),
  A5(36, 23, "não havia ninguém lá dentro!”", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return salaPerto4(t, 540, 1.25) + cam(c, at("g1", 880, 1310, 2.2, t, { dir: -1, pose: [[0, "maos"], [0.6, "ombros4"]], cara: "surpresa", olhar: 0.6 }) + at("g0", 380, 1330, 2.45, t, { pose: [[0, "maos"], [0.4, "ombros4"]], fala: 1, cara: "surpresa", olhar: S(t * 3) * 0.7 }));
  }, { tr: "funde", pausa: 0.4 }),
  A5(37, 24, "Quando ouviram isso, os chefes da guarda do templo", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return salaPerto4(t, 540, 1.28) + cam(c, at("magistrado", 350, 1370, 2.6, t, { pose: [[0, "cruzados"], [1, "queixo"]], cara: [[0, "serio"], [0.9, "surpresa"]], olhar: [[0, 0.5], [1.4, -0.5]] }) + at("ch3", 780, 1360, 2.45, t, { dir: -1, pose: [[0, "maos"], [1.3, "nosOlhos"]], cara: "surpresa", olhar: 0.5 }));
  }, { tr: "funde" }),
  A5(37, 24, "e os chefes dos sacerdotes ficaram confusos,", (t, d) => plenario4(chaves(t, [[0, 420, 720, 1.22], [d, 640, 720, 1.22]]), t, (i) => ({ pose: [[0, "maos"], [0.3 + (i % 5) * 0.22, ["ombros4", "queixo", "tapa", "nosOlhos"][i % 4]]], cara: "surpresa", olhar: S(t * 2.6 + i * 2) * 0.9 })), { tr: "funde" }),
  A5(37, 24, "sem saber o que tinha acontecido com os apóstolos.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return salaPerto4(t, 540, 1.25) + cam(c, at("ch1", 160, 1340, 2.4, t, { pose: [[0, "queixo"], [1.4, "ombros4"]], cara: "surpresa", olhar: S(t * 2.5) * 0.8 }) + at("caifas", 545, 1380, 2.6, t, { pose: [[0, "queixo"], [1.3, "ouvidos"]], cara: "triste", olhar: S(t * 2) * 0.6 }) + at("escriba", 925, 1340, 2.35, t, { dir: -1, pose: "lendo4", cara: "surpresa", olhar: S(t * 4) * 0.5, cima: -0.5 }) + g(925, 1100, 0.72, rolo(9), 180));
  }, { som: [[0.4, "papel"]] }),
  A5(38, 25, "Nesse momento, chegou alguém e lhes disse:", (t, d) => {
    const u = ease(t / 1), c = zum(t, d, 1.02, 1.07), a = u < 0.97;
    return porta4(c, t, ease(t / 0.4), { tipo: "conselho", luz: 0.7 }) + cam(c, at("ch4", 110, 1250, 2.05, t, { pose: "tapa", cara: "surpresa", olhar: 0.7 }) + at("ch2", 970, 1250, 2.05, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + at("mo2", 540, lerp(1120, 1262, u), lerp(1.4, 2.3, u), t, { anda: a ? "corre" : 0, pose: a ? undefined : [[0, "maos"], [1.3, "apontaAlto"]], fala: a ? 0 : 1, cara: "riso", olhar: S(t * 3) * 0.6 }));
  }, { tr: "funde", musica: "caminho", som: [[0.1, "porta"], [0.4, "passos"]] }),
  A5(39, 25, "“Os homens que pusestes na prisão estão", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return salaPerto4(t, 540, 1.3) + cam(c, at("caifas", 860, 1400, 2.5, t, { dir: -1, pose: [[0, "cruzados"], [1.2, "tapa"]], cara: [[0, "serio"], [1.2, "surpresa"]], olhar: 0.6 }) + at("mo2", 330, 1390, 2.6, t, { pose: [[0, "leva"], [1.2, "acolhe"]], fala: 1, cara: "riso", olhar: 0.6 }));
  }, { tr: "funde" }),
  A5(39, 25, "no templo, ensinando o povo!”", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return atrio4(c, t, "dia") + cam(c, doze5(t, (i, q) => ({ pose: q === "pedro" ? "acolhe" : i < 3 ? "maos" : ["maos", "noPeito", "peito"][i % 3], fala: i % 3 ? 0 : 1, cara: "riso" }), { y: 1190, s: 1.55, sobe: 100, z: 0.86 }) + plateia(t, [[1330, 1.7], [1440, 2]], { bracos: 0.3, k: 7 }));
  }, { tr: "luz", som: [[0.3, "risada"]] }),
  A5(40, 26, "Então o chefe da guarda foi com os seus homens", (t, d) => {
    const x = anda4(t, d, 180, 460), c = [lerp(470, 590, t / d), 780, 1.03];
    return rua4(c, t, "dia") + cam(c, todos4(t, [["g3", x - 420, 1225, 2], ["g0", x - 210, 1235, 2.05], ["g1", x + 330, 1230, 2.05]], () => ({ anda: "anda", cara: "serio", olhar: 0.6 })) + at("magistrado", x + 60, 1255, 2.35, t, { anda: "anda", cara: "serio", olhar: [[0, 0.6], [1.2, -0.5], [1.8, 0.6]] }) + at("c1", x - 620, 1275, 1.9, t, { anda: "corre", pose: "alegria", cara: "riso" }));
  }, { tr: "funde", som: [[0.1, "passos"], [1.3, "passos"]] }),
  A5(40, 26, "e trouxe os apóstolos, mas sem violência,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), x = anda4(t, d, -60, 100);
    return atrio4([540, 740, 1.1], t, "dia") + cam(c, at("magistrado", x + 740, 1250, 2.2, t, { dir: 1, anda: "anda", cara: "feliz", olhar: -0.5 }) + pedroAt(x + 420, 1255, 2.25, t, { anda: "anda", cara: "riso", olhar: 0.6 }) + at("joao", x + 150, 1245, 2.1, t, { anda: "anda", cara: "riso", olhar: 0.5 }) + at("andre", x - 110, 1235, 2, t, { anda: "anda", cara: "riso", olhar: 0.5 }) + at("tiago", x - 340, 1235, 2, t, { anda: "anda", cara: "riso", olhar: 0.5 }) + at("g2", x + 1000, 1235, 2, t, { anda: "anda", cara: "feliz", olhar: 0.5 }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  A5(40, 26, "porque os guardas tinham medo de ser apedrejados pelo povo.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return atrio4([540, 740, 1.1], t, "dia") + cam(c, muitos4(t, [[1090, 1.05], [1160, 1.2]], { bracos: 0, k: 3 }) + at("magistrado", 330, 1345, 2.5, t, { pose: [[0, "maos"], [0.8, "roer4"]], cara: "surpresa", olhar: S(t * 3.4) * 0.9 }) + at("g1", 800, 1340, 2.3, t, { dir: -1, pose: [[0, "maos"], [1.2, "peito"]], cara: [[0, "surpresa"], [1.2, "feliz"]], olhar: S(t * 3) * 0.7, cima: [[0, -0.6], [1.2, 0]] }) + g(1010, 1330, 0.8, pedra()) + g(100, 1350, 0.6, pedra()));
  }, { tr: "funde", pausa: 0.8 }),
];
