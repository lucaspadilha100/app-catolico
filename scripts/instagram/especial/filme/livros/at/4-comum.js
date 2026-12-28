// inclui: 4-pecas.js
const PATIO4 = (c, t, n = "ouro") => patio(c, t, n);
const apostolos4 = (t, y = 1190, s = 1.8, f = () => ({})) => [["tiago", 120], ["pedro", 330], ["joao", 540], ["andre", 750], ["mateus", 960]].map(([q, x], i) => at(q, x, y + (q === "pedro" ? 10 : 0), q === "pedro" ? s * 1.05 : s, t, { dir: x < 540 ? 1 : -1, olhar: 0.4, cara: "feliz", pose: "maos", ...f(q, i, x) })).join("");
const barna = (x, y, s, t, o = {}) => at("barnabe", x, y, s, t, { cara: "feliz", ...o });
const UNIDOS4 = [["h3", -330, 1185], ["m5", -110, 1200], ["v1", 110, 1190], ["pedro", 330, 1205], ["m2", 545, 1195], ["joao", 755, 1205], ["h2", 975, 1190], ["m1", 1190, 1200], ["h5", 1410, 1185]];
const planos = [
  A4(42, 32, "A multidão dos que acreditavam", (t, d) => {
    const c = chaves(t, [[0, 440, 780, 1.08], [d, 620, 780, 1.04]]);
    return PATIO4(c, t) + cam(c, UNIDOS4.map(([q, x, y], i) => at(q, x, y, 1.9, t, { dir: i % 2 ? -1 : 1, pose: ["maos", "leva", "peito"][i % 3], fala: i % 3 === 1 ? 1 : 0, cara: "riso", olhar: 0.8 })).join("") + at("c2", lerp(120, 480, t / d), 1310, 1.8, t, { anda: "corre", pose: "alegria", cara: "riso" }));
  }, { tr: "funde", musica: "sereno", som: [[0.3, "risada"]] }),
  A4(42, 32, "tinha um só coração e uma só alma.", (t, d) => {
    const c = zum(t, d, 1.08, 1), u = ease((t - 0.3) / 1.2);
    return PATIO4(c, t) + cam(c, UNIDOS4.map(([q, x, y], i) => at(q, x, y, 1.9, t, { dir: x < 540 ? 1 : -1, pose: [[0, "maos"], [0.2 + (i % 3) * 0.15, "noPeito"]], cara: "riso", olhar: 0.5, cima: 0.5 * u })).join("") + todos4(t, [["c2", 220, 1300, 1.8], ["c3", 650, 1310, 1.8], ["c1", 870, 1300, 1.8]], () => ({ pose: "alegria", cara: "riso", cima: 0.7 })) + UNIDOS4.map(([, x, y], i) => { const v = ease((t - 0.2 - i * 0.04) / 1); return v >= 1 ? "" : brasa(lerp(x, 540, v), lerp(y - 220, 480, v), 0.35 * (1 + v * 0.5), t); }).join("")) + brasa(540, 480, 1.9, t, sai((t - 1.1) / 0.5)) + (t > 1.1 ? raios(540, 480, 620, t, 24, 0.4) : "");
  }, { som: [[1, "coro"]] }),
  A4(43, 32, "Ninguém dizia que as coisas que possuía eram só suas,", (t, d) => {
    const u = ease((t - 0.7) / 0.7), c = zum(t, d, 1.02, 1.08), manta = (x, y) => g(x, y, 1, `<path d="M-90 -40 H90 L104 30 H-104Z" fill="#4f8f8a"/><path d="M-96 -8 H98" stroke="#fff1c4" stroke-width="8"/>`);
    return vila(c, t, "dia") + cam(c, at("m4", 220, 1250, 2.2, t, { pose: [[0, "carrega"], [0.7, "oferece"], [1.7, "acolhe"]], cara: "riso", olhar: 0.7 }) + at("v2", 660, 1250, 2.15, t, { dir: -1, pose: [[0, "maos"], [0.7, "oferece"], [1.7, "abraca"]], cara: [[0, "triste"], [0.9, "riso"]], olhar: 0.6 }) + manta(lerp(230, 640, u), 1010 - 40 * S(u * PI)) + at("c1", 890, 1290, 2, t, { pose: [[0, "carrega"], [1.4, "oferece"]], cara: "riso", olhar: 0.7, mao: t < 1.6 ? g(20, -10, 0.7, pao()) : "" }) + at("c3", 1100, 1290, 2, t, { dir: -1, pose: [[0, "maos"], [1.4, "oferece"]], cara: "riso", olhar: 0.7, mao: t >= 1.6 ? g(10, -10, 0.7, pao()) : "" }));
  }, { tr: "funde" }),
  A4(43, 32, "mas entre eles tudo era de todos.", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return PATIO4(c, t, "tarde") + cam(c, todos4(t, [["h1", -260, 1150, 1.75], ["m3", -60, 1150, 1.75], ["h4", 140, 1150, 1.75], ["m2", 340, 1150, 1.75], ["bartolomeu", 540, 1150, 1.8], ["v1", 740, 1150, 1.75], ["h2", 940, 1150, 1.75], ["m5", 1140, 1150, 1.75], ["h6", 1340, 1150, 1.75]], (q, i, x) => ({ dir: i % 2 ? -1 : 1, pose: ["oferece", "maos", "leva", "peito"][i % 4], cara: "riso", olhar: 0.8, fala: i % 4 === 2 ? 1 : 0 })) + g(540, 1160, 1, mesaPosta4(920, t)) + g(lerp(-200, 1150, t / d), 1275, 0.9, gato4(t * 2))) + clarao(540, 900, 700, 0.35);
  }, { som: [[0.5, "risada"]] }),
  A4(44, 33, "Com grande poder, os apóstolos davam testemunho", (t, d) => {
    const c = zum(t, d, 1.05, 1);
    return galeria4(c, t, "dia") + cam(c, at("tiago", 130, 1225, 2, t, { pose: "abre", fala: 1, cara: "riso", olhar: -0.4 }) + at("andre", 930, 1225, 2, t, { pose: "prega", fala: 1, cara: "riso", olhar: 0.4 }) + pedroAt(530, 1240, 2.25, t, { pose: [[0, "peito"], [0.6, "acolhe"]], fala: 2, cara: "riso", olhar: S(t * 2) * 0.7 }) + plateia(t, [[1390, 1.9]], { bracos: 0.25, k: 4 }));
  }, { tr: "funde", musica: "caminho" }),
  A4(44, 33, "da Ressurreição de Jesus Cristo, nosso Senhor,", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return noPe(c, t, { luz: 1 }) + cam(c, jesus(660, 1230, 2.4, t, { pose: [[0, "acolhe"], [1, "abre"]], cara: "riso", olhar: 0, luz: ease(t / 0.8) }) + g(150, 1270, 1, lirio(0, 0, 1.6)) + g(990, 1280, 1, lirio(0, 0, 1.5)));
  }, { tr: "luz", musica: "gloria", som: [[0.2, "coro"]] }),
  A4(44, 33, "e a graça era grande em todos eles.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return casaDentro(c, t) + cam(c, [["h5", -170], ["m1", 80], ["filipeApostolo", 320], ["v1", 560], ["tome", 800], ["m2", 1040], ["h3", 1290]].map(([q, x], i) => { const u = ease((t - i * 0.15) / 0.8); return clarao(x, 850, 260 * u, 0.6) + feixe(x, -260, x, 1240, 26, 100, 0.3 * u) + at(q, x, 1235 + (i % 2) * 24, 2, t, { dir: x < 540 ? 1 : -1, pose: ["ora", "noPeito", "maos"][i % 3], cara: i % 3 ? "riso" : "reza", olhar: 0.2, cima: 0.6 }); }).join("")) + poeira(t, 30);
  }, { tr: "luz", pausa: 0.7 }),
  A4(45, 34, "Entre eles ninguém passava necessidade,", (t, d) => {
    const u = ease((t - 0.5) / 0.7), c = zum(t, d, 1.02, 1.08);
    return vila(c, t, "ouro") + cam(c, at("judasTadeu", 210, 1250, 2.2, t, { pose: "oferece", cara: "riso", olhar: 0.7 }) + at("v2", 700, 1255, 2.1, t, { dir: -1, pose: [[0, "tapa"], [0.9, "oferece"]], cara: [[0, "surpresa"], [0.9, "riso"]], olhar: 0.6 }) + g(lerp(330, 580, u), 1010 - 30 * S(u * PI), 0.95, cestaDePao4()) + todos4(t, [["c2", 910, 1290, 1.9], ["c3", 1090, 1290, 1.9]], () => ({ dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 })) + g(500, 1285, 0.9, pomba15(t)));
  }, { tr: "funde", musica: "sereno", som: [[0.8, "risada"]] }),
  A4(45, 34, "porque os que tinham campos ou casas os vendiam,", (t, d) => {
    const c = chaves(t, [[0, 460, 780, 1.03], [d, 620, 780, 1.03]]);
    return campo4(c, t, "dia") + cam(c, at("h1", 190, 1260, 2.05, t, { pose: [[0, "maos"], [0.4, "leva"]], cara: "feliz", olhar: [[0, 0], [0.5, -0.5]] }) + g(700, 1200, 1.6, casa(230, 250, "#f1dcb8")) + at("m1", 940, 1255, 2, t, { dir: -1, pose: [[0, "peito"], [1.2, "leva"]], cara: "feliz", olhar: 0.7 }) + g(430, 1258, 1, `<path d="M-120 0 L-96 -60 L-20 -74 L30 0Z" fill="#8a5a34" opacity="0"/>${g(0, 0, 0.9, ovelha(t))}`));
  }, { tr: "funde" }),
  A4(45, 34, "traziam o dinheiro da venda", (t, d) => {
    const c = zum(t, d, 1, 1.05), k = d * 0.5, u = t / d;
    return rua4(c, t, "dia") + cam(c, todos4(t, [["h1", lerp(-60, 200, u), 1245, 2.1], ["m1", lerp(280, 540, u), 1235, 2.05], ["h4", lerp(600, 860, u), 1250, 2.05], ["h6", lerp(-400, -140, u), 1240, 2.05], ["m4", lerp(920, 1200, u), 1240, 2]], (q, i) => ({ anda: "anda", cara: "riso", olhar: 0.5, ...saco4(0.62) })) + g(lerp(-250, 20, u), 1290, 0.9, gato4(t * 2, 1)));
  }, { som: [[0.1, "passos"], [1.2, "passos"]] }),
  A4(46, 35, "e o punham aos pés dos apóstolos.", (t, d) => {
    const u = ease((t - 0.5) / 0.7), c = zum(t, d, 1.02, 1.08);
    return PATIO4(c, t) + cam(c, apostolos4(t, 1090, 1.7, (q, i) => ({ pose: i % 2 ? "acolhe" : "maos", cima: -0.4 })) + g(540, 1168, 0.8, bolsinha(1.1)) + g(640, 1172, 0.7, bolsinha(1.1)) + g(lerp(300, 410, u), lerp(1130, 1190, u), 0.75, bolsinha(1.1)) + at("h1", 200, 1345, 1.8, t, { ajoelha: [[0, 0], [0.8, 1]], pose: [[0, "oferece"], [0.8, "pousa4"]], cara: "feliz", olhar: 0.7, cima: 0 }) + at("m1", 880, 1345, 1.75, t, { dir: -1, ajoelha: [[0.4, 0], [1.1, 1]], pose: [[0, "maos"], [1, "peito"]], cara: "feliz", olhar: 0.7, cima: 0.2 }));
  }, { tr: "funde" }),
  A4(46, 35, "Depois o dinheiro era repartido,", (t, d) => {
    const c = zum(t, d, 1.03, 1);
    return casaDentro([540, 740, 1.05], t) + cam(c, at("mateus", 540, 1160, 2.05, t, { pose: "lendo4", cara: "feliz", olhar: S(t * 3) * 0.6, cima: -0.4 }) + at("tiagoAlfeu", 250, 1160, 1.95, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7 }) + at("simaoZelote", 830, 1160, 1.95, t, { pose: "oferece", cara: "riso", olhar: 0.7 }) + g(540, 1195, 1, mesa(480, g(-300, -56, 0.8, cestaDePao4()) + g(-90, -24, 1, moedas4(8)) + g(110, -26, 0.8, bolsinha()) + g(320, -56, 0.8, cestaDePao4()))) + at("v1", -60, 1290, 2, t, { pose: "oferece", cara: "riso", olhar: 0.7, mao: g(-20, -10, 0.8, pao()) }) + at("h2", 1140, 1290, 2, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7, mao: g(-20, -10, 0.8, pao()) }));
  }),
  A4(46, 35, "conforme a necessidade de cada um.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), u = ease((t - 0.4) / 0.6);
    return casaDentro([540, 740, 1.2], t) + clarao(540, 820, 640, 0.4) + cam(c, at("tome", 250, 1290, 2.4, t, { pose: [[0, "oferece"], [1, "acolhe"]], cara: "riso", olhar: 0.6, cima: -0.3 }) + at("m5", 860, 1290, 2.3, t, { dir: -1, pose: "abraca", cara: "riso", olhar: 0.6 }) + at("c4", 560, 1330, 2.3, t, { pose: [[0, "alegria"], [1, "abraca"]], cara: "riso", olhar: 0.2, cima: 0.3, roupa: u > 0.5 ? { tunica: "#3f9a8f", manto: "#3f9a8f", faixa: "#f3d38a" } : {} }) + (u < 0.98 ? g(lerp(330, 560, u), 1090 + 60 * u, 1, `<path d="M-70 -60 L-110 -10 L-80 14 L-62 -8 L-70 90 H70 L62 -8 L80 14 L110 -10 L70 -60Z" fill="#3f9a8f"/><path d="M-66 30 H66" stroke="#f3d38a" stroke-width="9"/>`) : ""));
  }, { som: [[1, "risada"]], pausa: 0.7 }),
  A4(47, 36, "Foi o que fez José,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return PATIO4([540, 740, 1.1], t, "dia") + cam(c, apostolos4(t, 1120, 1.75, (q, i) => ({ pose: i % 2 ? "leva" : "maos", cara: "riso", cima: -0.2 })) + barna(540, lerp(1480, 1445, sai(t / 0.8)), 2, t, { pose: [[0, "maos"], [0.5, "acena"]], cara: "riso", olhar: [[0, -0.5], [0.9, 0.4]] }));
  }, { tr: "funde", musica: "caminho" }),
  A4(47, 36, "um levita natural de Chipre.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return PATIO4([540, 740, 1.2], t, "dia") + cam(c, at("joao", 90, 1240, 2, t, { pose: "leva", cara: "riso", fala: 1, olhar: 0.7 }) + pedroAt(990, 1245, 2.1, t, { dir: -1, pose: "leva", cara: "riso", fala: 1, olhar: 0.7 }) + barna(540, 1310, 2.5, t, { pose: [[0, "maos"], [0.5, "noPeito"]], cara: "riso", olhar: [[0, -0.5], [0.8, 0.5]] })) + nome4("Barnabé", 540, 470, t, 0.3, 124);
  }),
  A4(47, 36, "Os apóstolos o chamavam de Barnabé,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return vila([540, 740, 1.2], t, "ouro") + clarao(540, 860, 620, 0.5) + cam(c, barna(330, 1290, 2.5, t, { pose: "abraca", cara: [[0, "feliz"], [1.2, "riso"]], olhar: 0.7, cima: -0.4, inclina: 5 }) + at("c1", 580, 1310, 2.3, t, { dir: -1, pose: [[0, "nosOlhos"], [1.2, "maos"]], cara: [[0, "triste"], [1.2, "riso"]], lagrima: 1, olhar: 0.6, cima: 0.6 }) + at("v1", 890, 1290, 2.2, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.6 }) + g(590, 1330, 1, t > 1 ? g(140, 0, 0.8, pomba15(t)) : ""));
  }, { tr: "funde" }),
  A4(47, 36, "que quer dizer filho da consolação.", (t, d) => {
    const k = d * 0.36, c = zum(t, d, 1, 1.05);
    return t < k ? atrio4(c, t, "dia") + cam(c, barna(540, 1250, 2.4, t, { pose: "segura28", cara: "feliz", olhar: 0.2, roupa: { tunica: "#fffaf0", manto: "#ece2ca", turbante: "#fffdf5" }, mao: g(0, 0, 0.36, rolo(9)) }) + at("sacer3", 170, 1220, 1.9, t, { anda: "anda", pose: "maos", olhar: 0.6 }) + at("sacer2", 920, 1220, 1.9, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.6 }))
      : mar(c, t, { barco: 1.05, x: lerp(380, 520, (t - k) / (d - k)), gente: barna(-90, -6, 1.3, t, { pose: "apontaAlto", cara: "riso", olhar: 0.6 }), atras: g(850, 1070, 1, `<path d="M-330 20 Q-250 -70 -140 -96 Q-60 -210 40 -150 Q150 -190 210 -80 Q330 -50 380 20Z" fill="#7fb878"/><path d="M-330 20 Q0 -20 380 20Z" fill="#efd9a0"/>${g(-60, -110, 0.5, palmeira(t))}${g(140, -110, 0.55, arvore(t))}${g(40, -20, 0.36, casa(200, 180, "#fff3dc"))}`) }) + bando(700, 420, t, 4, "#fff");
  }, { som: [[1, "agua"]] }),
  A4(48, 37, "Ele tinha um campo.", (t, d) => {
    const c = zum(t, d, 1.05, 1);
    return campo4(c, t, "ouro", { cidade: 860 }) + cam(c, barna(420, 1265, 2.3, t, { pose: [[0, "maos"], [0.4, "abre"]], cara: "riso", olhar: 0.3 }) + g(760, 1262, 1.05, jumento(t)));
  }, { tr: "funde", som: [[0.2, "passaros"]] }),
  A4(48, 37, "Vendeu o campo, trouxe o dinheiro", (t, d) => {
    const v = ease((t - 0.15) / 0.4), u = cl((t - 0.75) / (d - 0.75)), x = 640 - 420 * u, c = [540, 780, 1.03];
    return campo4(c, t, "ouro") + cam(c, at("h5", 930, 1255, 2.15, t, { dir: -1, pose: [[0, "oferece"], [0.7, "acena"]], cara: "riso", olhar: 0.7 }) + barna(x, 1265, 2.25, t, { dir: t < 0.75 ? 1 : -1, cara: "riso", olhar: 0.6, ...(t < 0.75 ? { pose: "oferece" } : { anda: "anda", ...saco4(0.72) }) }) + (t < 0.75 ? g(lerp(830, 740, v), 1005 - 24 * S(v * PI), 0.8, bolsinha(1.1)) : ""));
  }, { som: [[0.8, "passos"]] }),
  A4(48, 37, "e o pôs aos pés dos apóstolos.", (t, d) => {
    const u = ease((t - 0.3) / 0.6), c = zum(t, d, 1.03, 1.1, 540, 820);
    return PATIO4([540, 740, 1.1], t, "ouro") + clarao(540, 860, 760, 0.4) + cam(c, apostolos4(t, 1160, 1.95, (q) => ({ pose: q === "pedro" || q === "joao" ? [[0, "maos"], [1.2, "acolhe"]] : "maos", cara: "riso", cima: -0.3 })) + barna(660, 1330, 2.25, t, { dir: -1, ajoelha: [[0, 0], [0.7, 1]], pose: [[0, "bolsaNaMao"], [0.3, "pousa4"], [1.3, "noPeito"]], cara: "riso", olhar: 0.6, cima: [[0, 0], [1.3, 0.6]] }) + g(lerp(600, 440, u), lerp(1100, 1262, u), 0.95, bolsinha(1.1)));
  }, { tr: "funde", musica: "gloria", som: [[0.8, "coro"]], pausa: 0.8 }),
];
