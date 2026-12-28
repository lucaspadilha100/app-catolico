// inclui: 4-pecas.js
// o homem curado: não para quieto sobre os pés novos
const contente4 = (t, x, y, s, o = {}) => at("curado", x, y + salto(t % 1.1, 0.15, 26 * s, 0.45), s, t, { cara: "riso", ...o });
const parede4 = (t, x, y, w, h, cor = "#d8bd8c") => vezes(Math.floor(h / 92), (l) => vezes(Math.floor(w / 150), (i) => `<rect x="${x + i * 150 + (l % 2) * 40}" y="${y - (l + 1) * 92}" width="142" height="84" rx="12" fill="${(i + l) % 2 ? cor : "#cbaa76"}"/>`));
const arcoDePedra4 = (u) => { const n = 9, pd = (i, f) => { const a = PI - (i + 0.5) * PI / n; return g(540 + C(a) * 250, 860 - S(a) * 250, 1, `<path d="M-40 34 L-54 -56 H54 L40 34Z" fill="${f}" stroke="#a58a5e" stroke-width="5" stroke-linejoin="round"/>`, 90 - a * 180 / PI); }; return `${[-1, 1].map((l) => vezes(4, (i) => `<rect x="${540 + l * 250 - 66}" y="${868 + i * 78}" width="132" height="72" rx="10" fill="${i % 2 ? "#d8bd8c" : "#cbaa76"}"/>`)).join("")}${vezes(n, (i) => (i === 4 ? (u >= 1 ? pd(4, OURO) : "") : pd(i, i % 2 ? "#d8bd8c" : "#cbaa76")))}`; };
const pedraRecusada4 = (x, y, s, r = 0, f = "#e8cf94") => g(x, y, s, `<path d="M-40 34 L-54 -56 H54 L40 34Z" fill="${f}" stroke="#a58a5e" stroke-width="5" stroke-linejoin="round"/>`, r);
const PEDREIROS4 = { h1: { turbante: "#efe0c0" } };

const PRESOS4 = (t, d) => {
    const u = ease(t / 0.8), c = zum(t, d, 1.02, 1.08);
    return galeria4([540, 740, 1.1], t, "tarde") + cam(c, contente4(0.9, 1200, 1200, 1.8, { dir: -1, pose: "tapa", cara: "surpresa", olhar: 0.7 }) + at("m2", -130, 1200, 1.75, t, { pose: "tapa", cara: "surpresa", olhar: 0.7 }) + pedroAt(400, 1240, 2.3, t, { pose: [[0, "maos"], [0.4, "amarrado"]], cara: [[0, "surpresa"], [0.7, "serio"]], olhar: 0.2 }) + at("joao", 660, 1240, 2.2, t, { pose: [[0, "maos"], [0.4, "amarrado"]], cara: [[0, "surpresa"], [0.7, "serio"]], olhar: -0.2 }) + at("g0", lerp(-160, 150, u), 1255, 2.2, t, { anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "puxa4", olhar: 0.6, cara: "serio" }) + at("g3", lerp(1260, 930, u), 1265, 2.2, t, { dir: -1, anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "puxa4", olhar: 0.6, cara: "serio" }));
};
const CELA4 = (t, d) => {
    const u = 1 - ease((t - 0.8) / 0.6), c = zum(t, d, 1.02, 1.1);
    return prisao4(c, t, { janela: "#e8a070", abre: Math.max(0.001, u), feixe: 0.3 }) + cam(c, pedroAt(lerp(640, 350, sai(t / 1.3)), 1235, 2.15, t, { dir: t < 1.3 ? -1 : 1, anda: t < 1.3 ? "anda" : 0, pose: t < 1.3 ? undefined : "maos", cara: "sereno", olhar: 0.6 }) + at("joao", lerp(840, 610, sai(t / 1.3)), 1245, 2.05, t, { dir: -1, anda: t < 1.3 ? "anda" : 0, pose: t < 1.3 ? undefined : "peito", cara: "sereno", olhar: 0.5 }));
};
const planos = [
  A4(1, 1, "Pedro e João ainda falavam ao povo,", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return galeria4(c, t, "tarde") + cam(c, todos4(t, [["h5", -330, 1160, 1.6], ["m5", -120, 1165, 1.6], ["h3", 950, 1165, 1.6], ["m1", 1330, 1160, 1.6]], (q, i, x) => ({ dir: x < 540 ? 1 : -1, olhar: 0.7, cara: "feliz", pose: i % 2 ? "maos" : "peito" })) + pedroAt(450, 1215, 2.1, t, { pose: "prega", fala: 1, cara: "riso", olhar: S(t * 2) * 0.7 }) + at("joao", 720, 1215, 2, t, { pose: [[0, "maos"], [0.9, "peito"]], cara: "riso", olhar: 0.4 }) + contente4(t, 140, 1235, 1.8, { pose: "alegria", olhar: 0.6 }) + plateia(t, [[1400, 2]], { bracos: 0.2 }));
  }, { som: [[0.3, "risada"]] }),
  A4(2, 1, "quando chegaram os sacerdotes,", (t, d) => {
    const u = sai(t / d), c = zum(t, d, 1, 1.05), x = lerp(-420, 0, u);
    return atrio4(c, t, "tarde") + cam(c, todos4(t, [["sacer2", x + 200, 1190, 2], ["sacer3", x + 760, 1200, 2], ["sacer", x + 480, 1235, 2.3], ["ch1", x - 90, 1210, 2], ["ch4", x + 1030, 1215, 2]], () => ({ anda: "anda", cara: "serio", olhar: 0.7 }))) + bando(900 - t * 160, 420, t, 4, "#fff");
  }, { tr: "desliza", musica: "tenso", som: [[0.1, "passos"]] }),
  A4(2, 1, "o chefe da guarda do templo e os saduceus.", (t, d) => {
    const u = ease(t / 1.4), c = zum(t, d, 1.02, 1.09), a = u < 0.97;
    return atrio4([540, 740, 1.2], t, "tarde") + cam(c, at("g1", lerp(-260, 40, u), 1210, 2, t, { anda: a ? "anda" : 0, cara: "serio", olhar: 0.6 }) + at("g2", lerp(780, 1060, u), 1210, 2, t, { anda: a ? "anda" : 0, cara: "serio", olhar: 0.4 }) + at("ch3", lerp(500, 800, u), 1225, 2.1, t, { anda: a ? "anda" : 0, pose: a ? undefined : "queixo", cara: "serio", olhar: [[0, 0.6], [1.6, -0.4]] }) + at("magistrado", lerp(100, 420, u), 1260, 2.5, t, { anda: a ? "anda" : 0, pose: a ? undefined : "cruzados", cara: "serio", olhar: 0.6 }));
  }, { som: [[0.1, "passos"]] }),
  A4(3, 2, "Estavam irritados porque os dois ensinavam o povo", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return galeria4([620, 740, 1.15], t, "tarde") + cam(c, g(860, 1110, 0.8, pedroAt(0, 0, 1.5, t, { dir: -1, pose: "prega", fala: 1, cara: "riso", olhar: 0.6 }) + at("joao", 190, 0, 1.45, t, { dir: -1, pose: "abre", cara: "riso" })) + muitos4(t, [[1150, 1.05]], { k: 3 }) + at("ch1", 180, 1350, 2.7, t, { pose: [[0, "maos"], [0.7, "cruzados"]], cara: "bravo", olhar: 0.7 }) + at("sacer3", 560, 1370, 2.7, t, { pose: [[0, "queixo"], [1.2, "ombros4"]], cara: "bravo", fala: [[0, 0], [1.2, 1]], olhar: [[0, 0.6], [1.2, -0.6]] }));
  }),
  A4(3, 2, "e anunciavam", (t, d) => {
    const u = sai((t - 0.2) / 0.9), c = zum(t, d, 1.05, 1);
    return cam(c, ceu("ouro"), 0.06) + clarao(540, 560, 1000 * u, 1) + jesus(540, 1080, 2.25, t, { pose: [[0, "maos"], [0.7, "acolhe"]], cara: "riso", luz: u }) + cam(c, `<path d="M-1200 1130 Q540 1060 2300 1130 V2400 H-1200Z" fill="#e2b877"/>` + pedroAt(170, 1300, 2, t, { pose: "estende", mao: "", fala: 1, cara: "riso", olhar: 0.6, cima: 0.4 }) + at("joao", 920, 1300, 1.95, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.6, cima: 0.4 }) + todos4(t, [["m2", -160, 1320, 1.8], ["h2", 1240, 1320, 1.8]], (q, i) => ({ dir: i ? -1 : 1, pose: "ora", cara: "riso", olhar: 0.6, cima: 0.4 })));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  A4(3, 2, "que em Jesus os mortos ressuscitam.", (t, d) => {
    const u = sai((t - 0.2) / 1.1), c = chaves(t, [[0, 480, 850, 1.18], [d, 520, 790, 1]]);
    return noPe(c, t, { n: "madrugada", luz: u }) + cam(c, [70, 830, 980, 1160, -120].map((x, i) => lirio(x, 1270 + (i % 2) * 40, 1.5 * pop(t, 0.3 + i * 0.18, 0.6))).join("")) + borboletas(t, 3, 190, 540);
  }, { tr: "luz" }),
  A4(4, 3, "Então prenderam Pedro e João e os deixaram na prisão", emDois(0.4, PRESOS4, CELA4), { som: [[0.1, "passos"], [1.8, "porta"]] }),
  A4(4, 3, "até o dia seguinte, porque já era tarde.", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1.08, 1);
    return cam(c, ceu("tarde"), 0.06) + cam(c, clarao(760, lerp(700, 860, u), 620, 0.95) + `<circle cx="760" cy="${n1(lerp(700, 880, u))}" r="86" fill="#fff0c4"/>`, 0.15) + op(u * 0.85, estrelas(t, 60, 620)) + cam(c, g(540, 1010, 1, cidade15("#c98a6a", "#a86c58", u)), 0.5) + cam(c, `<path d="M-1200 1000 Q540 960 2300 1010 V2400 H-1200Z" fill="#8a5a58"/>` + g(180, 1120, 1.7, oliveira15(t, 1, ["#5f6a5a", "#6f7a62", "#84906e"])) + g(860, 1130, 1.6, gato4(t, 1, "#5a4a52"))) + multiplica("#7a6aa8", 0.5 * u) + bando(200 + t * 170, 520, t, 5, "#5a3a4a");
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  A4(5, 4, "Mas muitos dos que tinham ouvido a pregação creram,", (t, d) => {
    const c = chaves(t, [[0, 440, 780, 1.1], [d, 640, 780, 1.06]]), gs = [["h1", -300], ["m1", -70], ["h4", 170], ["m3", 420], ["h2", 670], ["m2", 910], ["h6", 1150], ["v2", 1390]];
    return rua4(c, t, "noite", 0.8) + cam(c, gs.map(([q, x], i) => { const v = ease((t - 0.3 - i * 0.22) / 0.6); return at(q, x, 1235 + (i % 2) * 24, 2, t, { dir: i % 2 ? -1 : 1, pose: [[0, "maos"], [0.4 + i * 0.22, i % 3 ? "peito" : "ora"]], cara: [[0, "feliz"], [0.5 + i * 0.22, "riso"]], olhar: 0.4, cima: 0.4 * v }) + brasa(x, 1235 - 118 * 2 + (i % 2) * 24, 0.5, t, v); }).join(""));
  }, { tr: "funde", musica: "sereno", som: [[0.5, "coro"]] }),
  A4(5, 4, "e o número deles chegou a cinco mil pessoas.", (t, d) => {
    const c = chaves(t, [[0, 540, 900, 1.5], [d * 0.85, 540, 740, 0.98]]);
    return cam(c, ceu("ouro"), 0.06) + clarao(540, 420, 900, 0.9) + cam(c, g(540, 640, 0.75, cidade15("#e8c08a", "#cf9f6a")), 0.4) + cam(c, `<path d="M-1200 640 Q540 560 2300 640 V2400 H-1200Z" fill="#b9b06a"/>` + muitos4(t, [[690, 0.42], [740, 0.5], [800, 0.6], [870, 0.72], [955, 0.86], [1060, 1.02], [1190, 1.22], [1350, 1.5]], { bracos: 0.35 }));
  }, { tr: "funde" }),

  A4(6, 5, "No dia seguinte, reuniram-se em Jerusalém os chefes do povo,", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1, 1.07), y = lerp(860, 560, u);
    return cam(c, ceu("madrugada"), 0.06) + op(u, cam(c, ceu("dia"), 0.06)) + cam(c, clarao(300, y, 620, 1) + `<circle cx="300" cy="${n1(y)}" r="84" fill="#fff6d2"/>`, 0.15) + cam(c, g(540, 1000, 1.1, cidade15("#f0d9ac", "#d9bb86")), 0.5) + cam(c, `<path d="M-1200 990 Q540 950 2300 1000 V2400 H-1200Z" fill="#a9b46e"/><path d="M380 1000 Q420 1200 200 1500 H880 Q660 1200 700 1000Z" fill="#ead6a0"/>` + [[480, 1100, 0.6, "ch1"], [610, 1110, 0.64, "ch3"], [390, 1230, 0.86, "escriba"], [690, 1270, 0.94, "ch2"]].map(([x, yy, s, q]) => at(q, x, yy - t * 9, s * 1.5, t, { anda: "anda", cara: "serio" })).join("") + g(120, 1210, 1.2, g(0, 0, 1, pomba15(t))) + g(250, 1240, 1, g(0, 0, [-1, 1], pomba15(t, 2))));
  }, { tr: "funde", musica: "caminho", som: [[0.2, "passaros"], [1.1, "passos"]] }),
  A4(6, 5, "os anciãos e os escribas.", (t, d) => {
    const c = zum(t, d, 1.02, 1.07), x = anda4(t, d, -240, 60), q = cl((t - 1) / 0.7);
    return porta4([540, 760, 1], t, 1, { tipo: "conselho", luz: 0.6 }) + cam(c, todos4(t, [["ch1", x - 260, 1210, 1.95], ["ch4", x + 20, 1205, 1.95], ["ch2", x + 300, 1220, 2], ["alexandre", x + 1130, 1210, 1.95]], () => ({ anda: "anda", cara: "serio", olhar: 0.6 })) + at("escriba", x + 640, 1250, 2.15, t, { anda: "anda", pose: "carrega", cara: [[0, "feliz"], [1.1, "surpresa"]], olhar: [[0, 0.6], [1.1, 0.8]], cima: [[0, 0], [1.2, -0.8]], mao: g(20, -12, 0.42, rolo(9, 1, 0.12), -62) + g(30, -44, 0.42, rolo(9, 1, 0.12), -70) + g(34, 14, 0.4, rolo(9, 1, 0.12), -56) }) + g(x + 700 + q * 130, 1000 + 250 * q * q, 0.42, rolo(9, 1, 0.12), -60 - 200 * q));
  }, { som: [[0.1, "passos"], [1.6, "papel"]] }),
  A4(7, 6, "Estavam ali também Anás, o sumo sacerdote,", (t, d) => salaPerto4(t, 540, 1.3) + clarao(540, 800, 640, 0.35) + at("anas", 540, lerp(1490, 1460, ease(t / d)), 2.95, t, { pose: [[0, "maos"], [0.9, "peito"]], cara: "serio", olhar: [[0, -0.6], [1, 0.3]] }) + nome4("Anás", 540, 440, t, 0.4, 130), { tr: "funde" }),
  A4(7, 6, "Caifás, João, Alexandre", (t, d) => {
    const c = zum(t, d, 1.02, 1.06), xs = [170, 540, 910];
    return salaPerto4(t, 540, 1.2) + cam(c, ["joaoS", "alexandre", "caifas"].map((q, k) => { const i = [1, 2, 0][k], v = ease((t - i * 0.6) / 0.4); return at(q, xs[i], 1330 + 40 * (1 - v), 2.35, t, { dir: i === 2 ? -1 : 1, pose: [["maos", "cruzados", "queixo"][i]][0], cara: "serio", olhar: (1 - i) * 0.5 }); }).join("")) + ["Caifás", "João", "Alexandre"].map((n, i) => nome4(n, 540 + (xs[i] - 540) * (i === 2 ? 0.94 : 1.02), i === 1 ? 430 : 530, t, 0.1 + i * 0.5, i === 2 ? 60 : 76)).join("");
  }),
  A4(7, 6, "e todos os da família sacerdotal.", (t, d) => plenario4(chaves(t, [[0, 380, 700, 1.3], [d, 540, 740, 1]]), t, (i) => ({ pose: [[0, "maos"], [0.4 + (i % 7) * 0.2, ["peito", "queixo", "cruzados"][i % 3]]], olhar: S(t * 1.6 + i) * 0.7 })), { tr: "funde", som: [[0.4, "papel"]] }),

  A4(8, 7, "Mandaram trazer Pedro e João para o meio da reunião", (t, d) => {
    const u = ease(t / 1.7), a = u < 0.97, c = zum(t, d, 1, 1.05), x = lerp(-420, 0, u);
    return plenario4(c, t, () => ({ olhar: lerp(0.8, 0.3, u) })) + cam(c, todos4(t, [["g0", 90 + x, 1250, 1.85], ["g3", 1010 + x, 1250, 1.85], ["curado", 760 + x, 1262, 1.85], ["pedro", 330 + x, 1268, 2], ["joao", 550 + x, 1268, 1.9]], (q) => ({ anda: a ? "anda" : 0, pose: a ? (q[0] === "g" ? undefined : "amarrado") : q[0] === "g" ? "parado" : "amarrado", cara: q === "curado" ? "surpresa" : q[0] === "g" ? "serio" : "sereno", olhar: 0.5 })));
  }, { som: [[0.1, "passos"]] }),
  A4(8, 7, "e lhes perguntaram:", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return salaPerto4(t, 540, 1.25) + cam(c, at("ch2", 120, 1330, 2.4, t, { pose: [[0, "maos"], [0.4, "leva"]], fala: 1, cara: "serio", olhar: 0.6 }) + at("alexandre", 500, 1340, 2.4, t, { pose: [[0, "cruzados"], [0.7, "umDedo4"]], fala: [[0, 0], [0.7, 1]], cara: "serio", olhar: 0.2 }) + at("ch1", 890, 1330, 2.4, t, { dir: -1, pose: "queixo", cara: "serio", olhar: 0.6 }) + at("ch4", 1260, 1330, 2.3, t, { dir: -1, pose: "prega", fala: 1, olhar: 0.6 }) + at("joaoS", -230, 1330, 2.3, t, { pose: "queixo", olhar: 0.6 }));
  }),
  A4(9, 7, "“Com que poder ou em nome de quem", (t, d) => salaPerto4(t, 540, 1.32) + clarao(540, 760, 620, 0.3) + at("caifas", 540, lerp(1470, 1500, ease(t / d)), 3.05, t, { pose: [[0, "peito"], [0.5, "leva"], [1.4, "prega"]], fala: 1, cara: "serio", olhar: [[0, -0.4], [1, 0.5]] }), { tr: "funde" }),
  A4(9, 7, "fizestes isto?”", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 560, 860);
    return salaPerto4(t, 540, 1.2) + cam(c, clarao(560, 900, 560, 0.6) + pedroAt(190, 1270, 2.1, t, { pose: "amarrado", cara: "sereno", olhar: 0.6 }) + at("joao", 930, 1270, 2, t, { dir: -1, pose: "amarrado", cara: "sereno", olhar: 0.6 }) + contente4(t, 560, 1270, 2.35, { pose: [[0, "maos"], [0.4, "acolhe"]], olhar: 0, cima: [[0, 0], [0.4, -0.8]] }));
  }, { som: [[0.3, "passos"]] }),

  A4(10, 8, "Então Pedro, cheio do Espírito Santo,", (t, d) => {
    const u = ease((t - 0.2) / 1.1), c = zum(t, d, 1, 1.1, 540, 800);
    return salaPerto4(t, 540, 1.3) + doAlto(t, 540, u) + raios(540, 800, 900 * u, t, 26, 0.35) + cam(c, at("joao", 930, 1330, 1.95, t, { dir: -1, pose: "ora", cara: "reza", olhar: 0.6 }) + pedroAt(500, 1420, 2.7, t, { pose: [[0, "amarrado"], [0.9, "noPeito"]], cara: [[0, "reza"], [1.4, "sereno"]], olhar: 0, cima: [[0, -0.2], [1, 0.7]] })) + poeira(t, 22);
  }, { tr: "luz", musica: "sereno", som: [[0.4, "vento"], [0.8, "coro"]] }),
  A4(10, 8, "lhes respondeu:", (t, d) => salaPerto4(t, 540, 1.4) + doAlto(t, 540, 1) + pedroAt(540, lerp(1480, 1510, t / d), 3.1, t, { pose: [[0, "noPeito"], [0.4, "acolhe"]], cara: "feliz", fala: [[0, 0], [0.7, 1]], olhar: 0, cima: [[0, 0.5], [0.5, 0]] }) + poeira(t, 22)),
  A4(11, 8, "“Chefes do povo e anciãos, ouvi-me!", (t, d) => {
    const c = zum(t, d, 1.06, 1);
    return plenario4(c, t, (i) => ({ olhar: 0.4, inclina: 4, cara: i === 6 ? "feliz" : "serio" })) + cam(c, clarao(420, 900, 480, 0.45) + at("joao", 770, 1268, 1.95, t, { pose: "maos", cara: "sereno", olhar: -0.5 }) + pedroAt(350, 1275, 2.1, t, { pose: [[0, "maos"], [0.4, "acolhe"], [1.7, "prega"]], fala: 1, cara: "sereno", olhar: S(t * 2) * 0.7 }));
  }),
  A4(12, 9, "Hoje nos interrogais por causa do bem que foi feito a um homem doente,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return moldura(atrio4([540, 760, 1.25], t, "ouro") + cam(c, noChao4("curado", 470, 1230, 2.2, t, { pose: [[0, "maos"], [0.6, "estende"]], cara: "triste", olhar: [[0, 0.7], [1.2, 0.3]], cima: 0.4 }) + at("m5", lerp(700, 1130, t / d), 1190, 2, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + at("h5", lerp(-420, 40, t / d), 1180, 1.95, t, { anda: "anda", cara: "feliz", olhar: 0.6 })), 0.75);
  }, { tr: "luz" }),
  A4(12, 9, "e quereis saber com que poder ele foi curado.", (t, d) => {
    const u = ease((t - 0.7) / 0.9), c = zum(t, d, 1.04, 1.1);
    return moldura(atrio4([540, 760, 1.25], t, "ouro") + doAlto(t, 620, u) + cam(c, at("joao", 60, 1230, 2, t, { pose: "ora", cara: "riso", olhar: 0.7 }) + pedroAt(330, 1255, 2.3, t, { pose: "puxa4", cara: "riso", olhar: 0.7, fala: [[0, 1], [0.8, 0]] }) + (u < 0.05 ? noChao4("curado", 740, 1250, 2.2, t, { dir: -1, pose: "puxa4", cara: "surpresa", olhar: 0.7 }) : at("curado", 735, 1250 + 30 * (1 - u) + salto(t, 1.8, 90, 0.5) + salto(t, 2.5, 110, 0.5), 2.2, t, { dir: -1, ajoelha: [[0.7, 1], [1.5, 0]], pose: [[0, "puxa4"], [1.7, "alegria"]], cara: [[0, "surpresa"], [1.2, "riso"]], olhar: 0.6 }))), 0.75);
  }, { som: [[0.8, "coro"]] }),
  A4(13, 10, "Pois ficai sabendo, todos vós e todo o povo de Israel:", (t, d) => {
    const c = chaves(t, [[0, 420, 780, 1.12], [d, 660, 780, 1.06]]);
    return porta4(c, t, 1, { tipo: "conselho", luz: 0.5, dentro: pedroAt(540, 1130, 1.35, t, { pose: "prega", fala: 1, cara: "sereno", olhar: S(t * 2) * 0.6 }) + at("caifas", 400, 1120, 1.2, t, { cara: "serio", olhar: 0.6 }) }) + cam(c, todos4(t, [["h1", 0, 1240, 1.95], ["m1", 190, 1300, 1.9], ["c2", 400, 1370, 1.8], ["h4", 890, 1300, 1.9], ["m3", 1090, 1240, 1.95], ["h2", 1300, 1260, 1.95], ["v2", -220, 1270, 1.95]], (q, i, x) => ({ dir: x < 540 ? 1 : -1, pose: ["ouvidos", "maos", "maos", "queixo", "peito", "maos", "ouvidos"][i], cara: i % 2 ? "surpresa" : "feliz", olhar: 0.7, cima: 0.3 })));
  }, { tr: "funde" }),
  A4(14, 10, "este homem está aqui, diante de vós, curado,", (t, d) => ceu("ouro") + clarao(540, 600, 1100, 1) + raios(540, 700, 1700, t, 32, 0.5) + J(540, 1460, lerp(2.95, 3.1, ease(t / d)), t, { pose: [[0, "maos"], [1, "acolhe"]], cara: "feliz", olhar: 0, cima: 0 }) + poeira(t, 24), { tr: "luz", musica: "gloria", som: [[0.2, "coro"]] }),
  A4(15, 10, "em nome de Nosso Senhor Jesus Cristo Nazareno,", (t, d) => calvario(zum(t, d, 1, 1.12, 540, 700), t, "tarde", { luz: [540, 560, 760] }) + cam(zum(t, d, 1, 1.12, 540, 700), crucificado(540, 1010, 1.05, t, {})) + multiplica("#6a4a78", 0.25), { tr: "funde", musica: "sereno", pausa: 0.4, som: [[0.3, "vento"]] }),
  A4(15, 10, "que vós crucificastes", (t, d) => {
    const u = sai((t - 0.15) / 1), c = zum(t, d, 1.1, 1);
    return noPe(c, t, { luz: u }) + cam(c, jesus(660, 1230, 2.35 * (0.9 + 0.1 * u), t, { pose: [[0, "maos"], [0.6, "abre"]], cara: "riso", luz: u })) + borboletas(t, 2, 160, 480);
  }, { tr: "luz", musica: "gloria", som: [[0.2, "coro"]] }),
  A4(16, 10, "e que Deus", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return salaPerto4(t, 540, 1.25) + cam(c, clarao(640, 860, 520, 0.55) + at("joao", 1040, 1270, 2.05, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + pedroAt(300, 1270, 2.35, t, { pose: [[0, "peito"], [0.4, "leva"]], fala: 1, cara: "feliz", olhar: [[0, 0], [0.5, 0.7]] }) + at("curado", 700, 1280, 2.3, t, { dir: -1, pose: [[0, "maos"], [0.9, "noPeito"]], cara: "riso", olhar: 0.5 }));
  }, { tr: "funde" }),
  A4(16, 10, "ressuscitou dos mortos.", (t, d) => {
    const c = zum(t, d, 1, 1.05);
    return plenario4(c, t, (i) => ({ cara: i % 3 ? "surpresa" : "serio", pose: i % 4 === 1 ? "queixo" : "maos", olhar: 0.4 })) + cam(c, clarao(540, 950, 420, 0.5) + contente4(t, 540, 1275, 2.1, { pose: "alegria", olhar: S(t * 3) * 0.5 }) + pedroAt(230, 1268, 1.9, t, { pose: "leva", cara: "riso", olhar: 0.7 }) + at("joao", 850, 1268, 1.85, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }));
  }, { som: [[0.3, "risada"]] }),

  A4(17, 11, "Jesus é a pedra que vós,", (t, d) => {
    const c = zum(t, d, 1.02, 1.07);
    return campo4(c, t, "dia") + cam(c, `<path d="M-1200 1130 H2300 V2400 H-1200Z" fill="#dcc08e"/>` + parede4(t, 560, 1140, 1100, 380) + at("h1", 240, 1240, 2.2, t, { pose: [[0, "carrega"], [0.9, "nega"]], cara: "serio", olhar: 0.6, roupa: PEDREIROS4.h1 }) + at("h6", 760, 1250, 2.2, t, { dir: -1, pose: [[0, "queixo"], [0.8, "nega"]], cara: "serio", olhar: 0.7 }) + (t < 0.9 ? pedraRecusada4(230, 1010, 0.9, -8) : ""))+ cam(c, t < 0.9 ? "" : pedraRecusada4(lerp(230, 480, sai((t - 0.9) / 0.5)), 1010 + 220 * Math.pow(cl((t - 0.9) / 0.5), 2), 0.9, 160 * sai((t - 0.9) / 0.6)));
  }, { tr: "desliza", som: [[1.3, "batida"]] }),
  A4(17, 11, "os construtores, rejeitastes,", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return campo4(c, t, "dia") + cam(c, `<path d="M-1200 1130 H2300 V2400 H-1200Z" fill="#dcc08e"/>` + g(0, 100, 1, arcoDePedra4(0)) + at("h1", 145, 1260, 1.95, t, { pose: "queixo", cara: "triste", olhar: 0.7, cima: 0.7, roupa: PEDREIROS4.h1 }) + at("h6", 935, 1260, 1.95, t, { dir: -1, pose: [[0, "ombros4"], [0.8, "procura"]], cara: "surpresa", olhar: 0.7, cima: 0.7 }) + pedraRecusada4(330, 1262, 0.9, 160) + g(420, 1290, 0.8, gato4(t)));
  }),
  A4(17, 11, "e que se tornou a pedra angular.", (t, d) => {
    const u = ease((t - 0.15) / 0.9), c = zum(t, d, 1.1, 1);
    return colinas(c, t, "ouro") + cam(c, `<path d="M-1200 1130 H2300 V2400 H-1200Z" fill="#dcc08e"/>` + clarao(540, 700, 700 * u, 1) + raios(540, 720, 950 * u, t, 26, 0.6) + g(0, 100, 1, arcoDePedra4(u)) + (u < 1 ? pedraRecusada4(lerp(330, 540, u), lerp(1262, 710, u) - 90 * S(u * PI), lerp(0.9, 1, u), 160 * (1 - u), OURO) : "") + at("h1", 145, 1260, 1.95, t, { pose: [[0, "tapa"], [1, "alegria"]], cara: [[0, "surpresa"], [1, "riso"]], olhar: 0.7, cima: 0.7, roupa: PEDREIROS4.h1 }) + at("h6", 935, 1260, 1.95, t, { dir: -1, pose: [[0, "tapa"], [1.1, "noPeito"]], cara: [[0, "surpresa"], [1, "riso"]], olhar: 0.7, cima: 0.7 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  A4(18, 12, "Em nenhum outro há salvação,", (t, d) => {
    const u = ease((t - 0.3) / 1), c = zum(t, d, 1.02, 1.1);
    return ceu("breu") + estrelas(t, 60, 900) + clarao(600, 640, 900, 0.9) + feixe(560, -200, 560, 1400, 110, 460, 0.45) + cam(c, `<path d="M-1200 1210 Q300 1090 760 1120 T2300 1200 V2400 H-1200Z" fill="#3a3f63"/>` + halo(680, 1210 - 226 * 2.4, 82 * 2.4, 0.6) + J(680, 1210, 2.4, t, { dir: -1, pose: "puxa4", cara: "feliz", olhar: 0.6, cima: -0.3 }) + at("h5", lerp(250, 300, u), lerp(1430, 1250, u), 2.2, t, { pose: "puxa4", cara: [[0, "triste"], [0.9, "riso"]], olhar: 0.7, cima: 0.6 }) + todos4(t, [["m1", -190, 1340, 2], ["c3", 115, 1420, 1.75]], () => ({ pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.5 })));
  }, { tr: "funde", musica: "gloria" }),
  A4(18, 12, "porque debaixo do céu nenhum outro nome foi dado aos homens", (t, d) => {
    const c = chaves(t, [[0, 540, 640, 1.08], [d, 540, 780, 1]]);
    return cam(c, ceu("noite"), 0.06) + cam(c, estrelas(t, 150, 1000), 0.1) + clarao(540, 330, 760, 1) + raios(540, 330, 1300, t, 30, 0.45) + cam(c, monte(1000, 50, 1.3, "#2f3f74"), 0.4) + cam(c, `<path d="M-1200 1130 Q540 1050 2300 1130 V2400 H-1200Z" fill="#3f5a5f"/>` + todos4(t, [["h2", -330, 1190, 1.7], ["m4", -120, 1210, 1.75], ["v2", 90, 1190, 1.7], ["h3", 300, 1215, 1.8], ["m3", 520, 1195, 1.75], ["h1", 740, 1215, 1.8], ["m5", 960, 1190, 1.7], ["h5", 1170, 1210, 1.75], ["h6", 1390, 1190, 1.7]], (q, i, x) => ({ dir: x < 540 ? 1 : -1, pose: ["ora", "ergue", "maos", "ora", "noPeito"][i % 5], cara: "feliz", olhar: 0.4, cima: 1 })) + todos4(t, [["c2", 420, 1290, 1.8], ["c1", 640, 1290, 1.8]], () => ({ pose: "apontaAlto", cara: "riso", cima: 1 })));
  }),
  A4(18, 12, "pelo qual devamos ser salvos.”", (t, d) => {
    const u = ease(t / 1);
    return salaPerto4(t, 540, 1.3) + doAlto(t, 540, 0.5 + 0.5 * u) + pedroAt(540, lerp(1460, 1490, t / d), 3, t, { pose: [[0, "acolhe"], [0.8, "noPeito"]], fala: [[0, 1], [d - 0.5, 0]], cara: "feliz", olhar: 0, cima: [[0, 0], [1, 0.6]] }) + poeira(t, 20);
  }, { tr: "luz", pausa: 0.8 }),
];
