// inclui: 5-pecas.js
const REUS5 = [["andre", -300, 1235, 1.75], ["tome", -110, 1240, 1.75], ["mateus", 90, 1238, 1.75], ["tiago", 280, 1250, 1.8], ["joao", 730, 1250, 1.8], ["filipeApostolo", 920, 1240, 1.75], ["judasTadeu", 1110, 1238, 1.75], ["matias", 1310, 1235, 1.75], ["pedro", 505, 1268, 2]];
const reus5 = (t, f = () => ({})) => todos4(t, REUS5, (q, i, x) => ({ dir: x < 540 ? 1 : -1, pose: "maos", cara: "sereno", olhar: 0.3, ...f(q, i, x) }));
const historia5 = (c) => moldura(c + multiplica("#e0b880", 0.38), 0.85, "mold-h5");
const povoSombra5 = (t, n, x0, passo, y, s, u = 0, o = {}) => vezes(n, (i) => at(["h1", "m2", "h5", "h2", "m1", "h6", "h4", "m4"][i % 8], x0 + i * passo, y + (i % 2) * 20, s, t, { dir: 1, cara: "feliz", olhar: 0.6, pose: ["ergue", "maos", "peito"][i % 3], ...o }));
const pilha5 = (t, u) => vezes(6, (i) => { const y = 1200 - i * 82, q = cl((u - (5 - i) * 0.05) / 0.6), dx = [0, -8, 7, -5, 9, -3][i], w = 150 - i * 9; return g(540 + dx + q * [-70, 110, -210, 230, -320, 350][i], y + Math.min(1225 - y, 900 * q * q), 1, `<rect x="${-w}" y="-80" width="${2 * w}" height="78" rx="10" fill="${["#d8bd8c", "#c9a56a", "#e2cb9c", "#cbaa76", "#d8bd8c", "#e8cf94"][i]}" stroke="#a58a5e" stroke-width="5"/>`, q * [14, -38, 60, -84, 100, -70][i] + S(t * 3 + i) * (0.4 + i * 0.5) * (1 - q)); });
// o que o sumo sacerdote não quer olhar: o Calvário ao longe, pela janela
const MESA5 = `<rect x="-900" y="836" width="2900" height="276" fill="#665a84"/><rect x="-900" y="824" width="2900" height="26" fill="#a698b2"/>${vezes(14, (i) => `<rect x="${-860 + i * 208}" y="880" width="176" height="190" rx="14" fill="#574c74"/>`)}<path d="M-900 1104 H2000" stroke="#7a6f96" stroke-width="12"/>`;
const janela5 = (t) => `<clipPath id="jan5"><path d="M590 1000 V480 Q790 300 990 480 V1000Z"/></clipPath><g clip-path="url(#jan5)"><rect x="570" y="300" width="440" height="720" fill="url(#ceu-tarde)"/>${clarao(790, 640, 300, 0.95)}<path d="M560 940 Q790 800 1020 940 V1020 H560Z" fill="#5a3a4a"/>${[[790, 1], [690, 0.72], [890, 0.72]].map(([x, s]) => g(x, 872 + (s < 1 ? 24 : 0), s, `<path d="M0 0 V-190 M-58 -140 H58" stroke="#3a2438" stroke-width="15" stroke-linecap="round"/>`)).join("")}</g><path d="M590 1000 V480 Q790 300 990 480 V1000Z" fill="none" stroke="#a698b2" stroke-width="30"/>`;

const DESFEITOS5 = [["h6", -190], ["h1", 60], ["m2", 300], ["h4", 540], ["h5", 780], ["m1", 1020], ["h2", 1270]];
const LONGE5 = [["m1", 150, 930, -1], ["h2", 930, 935, 1], ["h5", 330, 990, -1], ["m2", 760, 1000, 1], ["h6", 40, 1090, -1], ["h4", 1040, 1100, 1], ["h1", 420, 1170, -1], ["m4", 690, 1190, 1]];
const planos = [
  A5(41, 27, "Trouxeram os apóstolos e os apresentaram ao conselho.", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return plenario4(c, t, () => ({ olhar: 0.3 })) + cam(c, reus5(t, (q) => ({ cara: "sereno", cima: q === "joao" ? 0.4 : 0 })));
  }, { tr: "funde", musica: "tenso", som: [[0.2, "passos"]] }),
  A5(41, 27, "O sumo sacerdote os interrogou:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return salaPerto4(t, 540, 1.28) + cam(c, at("ch1", 150, 1340, 2.25, t, { pose: "cruzados", cara: "serio", olhar: 0.6 }) + at("ch4", 930, 1340, 2.25, t, { dir: -1, pose: "queixo", cara: "serio", olhar: 0.6 }) + at("caifas", 540, lerp(1450, 1400, ease(t / 0.8)), 2.7, t, { pose: [[0, "maos"], [0.9, "umDedo4"]], fala: [[0, 0], [0.9, 1]], cara: "serio", olhar: 0.3 }));
  }, { tr: "funde" }),
  A5(42, 28, "“Nós vos demos ordem expressa", (t, d) => salaPerto4(t, 540, 1.35) + at("caifas", 540, lerp(1500, 1540, ease(t / d)), 3.15, t, { pose: [[0, "peito"], [0.9, "umDedo4"]], fala: 1, cara: "bravo", olhar: S(t * 1.8) * 0.5 })),
  A5(42, 28, "para não ensinar neste nome.", (t, d) => {
    const c = zum(t, d, 1.1, 1.02);
    return plenario4(c, t, (i) => ({ pose: i % 2 ? "umDedo4" : "cruzados", cara: "bravo", olhar: 0.3 })) + cam(c, clarao(505, 960, 520, 0.5) + reus5(t, (q, i) => ({ pose: i % 2 ? "noPeito" : "maos" })));
  }, { tr: "funde" }),
  A5(43, 28, "Mas vós enchestes Jerusalém com a vossa doutrina", (t, d) => {
    const c = chaves(t, [[0, 420, 760, 1.12], [d, 680, 760, 1.04]]), P0 = [[-330, 800], [-60, 680], [220, 800], [500, 640], [800, 780], [1100, 660], [1400, 800]];
    return rua4(c, t, "ouro", 0.9) + cam(c, vezes(6, (i) => fioDeLuz(P0[i][0], P0[i][1], P0[i + 1][0], P0[i + 1][1], cl((t - 0.2 - i * 0.4) / 0.6), t + i, 90)) + todos4(t, [["h2", -330, 1235, 1.9], ["m4", -60, 1240, 1.9], ["h1", 220, 1235, 1.9], ["m5", 500, 1245, 1.95], ["h4", 800, 1235, 1.9], ["m1", 1100, 1240, 1.9], ["h6", 1400, 1235, 1.9]], (q, i) => ({ dir: i % 2 ? -1 : 1, pose: [[0, "maos"], [0.2 + i * 0.35, ["leva", "ora", "peito"][i % 3]]], cara: "riso", fala: i % 3 ? 0 : 1, olhar: 0.7 })));
  }, { tr: "luz", som: [[0.4, "risada"]] }),
  A5(43, 28, "e quereis pôr sobre nós a culpa pelo sangue desse homem!”", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return conselho([540, 740, 1.2], t) + multiplica("#4a4070", 0.4) + cam([540, 740, 1], janela5(t)) + cam(c, at("caifas", 300, 1390, 2.5, t, { pose: [[0, "leva"], [1.4, "nosOlhos"]], fala: [[0, 1], [1.6, 0]], cara: [[0, "bravo"], [1.4, "triste"]], olhar: [[0, 0.6], [1.4, -0.5]] }));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  A5(44, 29, "Pedro e os apóstolos responderam:", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return salaPerto4(t, 540, 1.22) + feixe(540, -200, 540, 1400, 100, 420, 0.4) + cam(c, at("tiago", 110, 1310, 2.15, t, { pose: "maos", cara: "sereno", olhar: 0.5 }) + at("joao", 970, 1310, 2.15, t, { dir: -1, pose: "noPeito", cara: "sereno", olhar: 0.5 }) + at("andre", -260, 1300, 2.05, t, { pose: "maos", cara: "sereno", olhar: 0.5 }) + at("mateus", 1330, 1300, 2.05, t, { dir: -1, pose: "maos", cara: "sereno", olhar: 0.5 }) + pedroAt(540, 1350, 2.55, t, { pose: [[0, "maos"], [0.9, "acolhe"]], fala: [[0, 0], [1.4, 1]], cara: "sereno", olhar: 0.1 }));
  }, { tr: "funde", musica: "sereno" }),
  A5(45, 29, "“É preciso obedecer mais a Deus", (t, d) => {
    const u = ease((t - 0.3) / 0.9);
    return salaPerto4(t, 540, 1.32) + doAlto(t, 540, u, 1.2) + raios(540, 240, 1100 * u, t, 26, 0.3) + pedroAt(540, lerp(1470, 1490, t / d), 2.9, t, { pose: [[0, "noPeito"], [0.7, "apontaAlto"]], fala: 1, cara: "sereno", olhar: 0, cima: [[0, 0], [0.8, 0.7]] });
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  A5(45, 29, "do que aos homens.", (t, d) => {
    const c = zum(t, d, 1.02, 1.07);
    return plenario4(c, t, (i, q) => ({ cara: q === "gamaliel" ? "feliz" : i % 2 ? "bravo" : "surpresa", pose: q === "gamaliel" ? "queixo" : i % 2 ? "cruzados" : "tapa", olhar: 0.3 })) + cam(c, reus5(t, (q) => ({ pose: q === "pedro" ? "leva" : "maos", fala: q === "pedro" ? 1 : 0 })));
  }),
  A5(46, 30, "O Deus de nossos pais", (t, d) => {
    const c = zum(t, d, 1, 1.09, 540, 700);
    return noiteAntiga(c, t, { estrela: [560, 380] }) + cam(c, clarao(420, 900, 620, 0.5) + P("idoso", 380, 1250, 2.4, t, { k: 3, pose: [[0, "maos"], [0.6, "ergue"]], cara: "riso", olhar: 0.4, cima: 0.9, roupa: { tunica: "#e9d8b4", manto: "#8a5a3a", faixa: "#5a3a22" } }) + P("menino", 740, 1262, 1.9, t, { k: 5, dir: -1, pose: "apontaAlto", cara: "riso", cima: 0.9, roupa: { tunica: "#d9b06a", manto: "#d9b06a" } }) + g(960, 1255, 0.95, ovelha(t)));
  }, { tr: "luz", musica: "gloria", som: [[0.3, "coro"]] }),
  A5(46, 30, "ressuscitou Jesus,", (t, d) => {
    const u = sai((t - 0.1) / 0.8), c = zum(t, d, 1.1, 1);
    return noPe(c, t, { luz: u }) + cam(c, jesus(650, 1235, 2.4 * (0.9 + 0.1 * u), t, { pose: [[0, "maos"], [0.4, "abre"]], cara: "riso", luz: u })) + borboletas(t, 3, 140, 460);
  }, { tr: "luz" }),
  A5(46, 30, "que vós matastes, pregando-o numa cruz.", (t, d) => {
    const c = zum(t, d, 1, 1.12, 540, 700);
    return calvario(c, t, "tarde", { luz: [540, 560, 820] }) + cam(c, crucificado(540, 1010, 1.05, t, {})) + multiplica("#6a4a78", 0.22);
  }, { tr: "funde", musica: "sereno", som: [[0.4, "vento"]], pausa: 0.5 }),
  A5(47, 31, "Deus o elevou com a sua mão direita,", (t, d) => {
    const u = ease(t / d), y = lerp(1240, 1010, u);
    return ceu("ouro") + clarao(540, 420, 1200, 1) + raios(540, 380, 1700, t, 34, 0.5) + jesus(540, y, 2.1, t, { pose: [[0, "maos"], [0.5, "acolhe"]], cara: "riso", olhar: 0, luz: 1 }) + nuvens(t, 1120 + 60 * u, 9, "#fff3d6", 1.5);
  }, { tr: "luz", musica: "gloria", som: [[0.3, "coro"]] }),
  A5(47, 31, "como Príncipe e Salvador,", (t, d) => ceu("ouro") + clarao(540, 660, 1200, 1) + raios(540, 700, 1700, t, 34, 0.5) + jesus(540, lerp(1440, 1470, ease(t / d)), 2.85, t, { pose: [[0, "acolhe"], [0.8, "bencao"]], cara: "feliz", olhar: 0, luz: 1 }) + poeira(t, 26)),
  A5(47, 31, "para dar a Israel o arrependimento", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return rua4([540, 740, 1.2], t, "madrugada", 0.4) + doAlto(t, 540, ease(t / 1.2), 1.1) + cam(c, at("h5", 540, 1350, 2.35, t, { ajoelha: [[0.2, 0], [0.9, 1]], pose: [[0, "nosOlhos"], [1.1, "noPeito"]], cara: "triste", lagrima: 1, olhar: 0.2, cima: [[0, -0.6], [1.4, 0.5]] }) + at("m1", 130, 1320, 2.15, t, { ajoelha: 1, pose: "ora", cara: "reza", olhar: 0.4 }) + at("h4", 940, 1320, 2.15, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "reza", olhar: 0.4 }));
  }, { tr: "funde" }),
  A5(47, 31, "e o perdão dos pecados.", (t, d) => {
    const c = zum(t, d, 1.05, 1), u = ease(t / 1);
    return ceu("ouro") + clarao(540, 700, 1100, 1) + raios(540, 700, 1500, t, 30, 0.4) + cam(c, `<path d="M-1200 1190 Q540 1110 2300 1190 V2400 H-1200Z" fill="#a9c27a"/>` + jesus(420, 1240, 2.35, t, { pose: "impoe4", cara: "feliz", olhar: 0.5, cima: -0.4, luz: u }) + at("h5", 730, 1300, 2.05, t, { dir: -1, ajoelha: 1, pose: "noPeito", cara: [[0, "reza"], [0.9, "riso"]], olhar: 0.4, cima: [[0, 0], [0.9, 0.6]] }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  A5(48, 32, "Nós somos testemunhas dessas coisas,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return salaPerto4(t, 540, 1.15) + clarao(540, 820, 800, 0.5) + cam(c, doze5(t, (i, q) => ({ pose: [[0, "maos"], [0.4 + (i % 4) * 0.12, "noPeito"]], cara: i % 3 ? "feliz" : "sereno", fala: q === "pedro" ? 1 : 0 }), { y: 1260, s: 1.85, sobe: 135 }));
  }, { tr: "funde" }),
  A5(48, 32, "nós e o Espírito Santo,", (t, d) => {
    const u = ease(t / 0.9);
    return ret("#5a4f86") + clarao(540, 560, 1100, 0.95) + raios(540, 560, 1500 * u, t, 32, 0.45) + pombaDeLuz(540, lerp(420, 600, u) + S(t * 2) * 10, 2.1, t) + poeira(t, 40, "#fff6d0") + rajada(t, 5);
  }, { tr: "luz", som: [[0.1, "vento"], [0.6, "coro"]] }),
  A5(48, 32, "que Deus deu a todos os que lhe obedecem.”", (t, d) => {
    const c = zum(t, d, 1.04, 1);
    return casaDosIrmaos5(c, t) + doAlto(t, 540, 1, 1.4) + cam(c, [["m5", -300], ["h2", -90], ["v1", 120], ["mo1", 330], ["m2", 545], ["h3", 760], ["c1", 940], ["m4", 1120], ["h1", 1330]].map(([q, x], i) => at(q, x, q === "c1" ? 1275 : 1240 + (i % 2) * 20, q === "c1" ? 1.85 : 1.95, t, { dir: x < 540 ? 1 : -1, pose: ["ora", "noPeito", "ergue"][i % 3], cara: "riso", olhar: 0.2, cima: 0.7 }) + brasa(x, 1240 - 236, 0.36, t, ease((t - 0.3 - i * 0.1) / 0.5))).join("")) + poeira(t, 26);
  }, { tr: "funde", pausa: 0.6 }),
  A5(49, 33, "Quando ouviram isso, ficaram furiosos", (t, d) => plenario4(chaves(t, [[0, 540, 740, 1], [d, 540, 720, 1.2]]), t, (i, q) => (q === "gamaliel" ? { cara: "triste", pose: "queixo", olhar: 0.2 } : { cara: "bravo", fala: i % 2 ? 1 : 0, pose: [[0, "maos"], [0.2 + (i % 5) * 0.12, ["ergue", "umDedo4", "ouvidos"][i % 3]]], olhar: 0.3 })), { tr: "funde", musica: "tenso", som: [[0.3, "batida"]] }),
  A5(49, 33, "e queriam matar os apóstolos.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return salaPerto4(t, 540, 1.3) + multiplica("#5a4f86", 0.45) + cam(c, at("ch1", 170, 1370, 2.45, t, { pose: "cochicha", fala: 1, cara: "bravo", olhar: 0.7, inclina: 6 }) + at("alexandre", 910, 1370, 2.45, t, { dir: -1, pose: "cochicha", cara: "bravo", olhar: 0.7, inclina: 6 }) + at("caifas", 540, 1410, 2.6, t, { pose: "cruzados", cara: "bravo", olhar: S(t * 1.6) * 0.4 }));
  }, { tr: "funde", som: [[0.4, "sombra"]], pausa: 0.5 }),

  A5(50, 34, "Mas um fariseu chamado Gamaliel,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return salaPerto4(t, 540, 1.3) + clarao(540, 800, 760, 0.5) + cam(c, at("gamaliel", 540, 1440, 2.8, t, { pose: [[0, "queixo"], [1, "maos"]], cara: [[0, "serio"], [1, "sereno"]], olhar: [[0, -0.4], [1, 0.2]] })) + nome4("Gamaliel", 540, 430, t, 0.7, 120);
  }, { tr: "funde", musica: "sereno" }),
  A5(50, 34, "doutor da lei, respeitado por todo o povo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return moldura(atrio4([540, 740, 1.15], t, "dia") + cam(c, at("gamaliel", 520, 1235, 2.25, t, { pose: "lendo4", cara: "feliz", olhar: S(t * 2.4) * 0.5, cima: -0.2 }) + g(520, 995, 0.72, rolo(9)) + todos4(t, [["h1", 130, 1225, 1.95], ["m2", -120, 1215, 1.9], ["h2", 920, 1225, 1.95], ["v1", 1170, 1215, 1.9]], (q, i, x) => ({ dir: x < 540 ? 1 : -1, pose: ["maos", "ora", "peito", "maos"][i], cara: "feliz", olhar: 0.7, inclina: 5 })) + todos4(t, [["mo1", 270, 1340, 1.85], ["c2", 760, 1345, 1.8]], (q, i) => ({ dir: i ? -1 : 1, ajoelha: 1, pose: "maos", cara: "feliz", olhar: 0.7, cima: 0.7 }))), 0.6);
  }, { tr: "luz", som: [[0.5, "papel"]] }),
  A5(50, 34, "levantou-se no conselho. Mandou que levassem os apóstolos", (t, d) => {
    const c = chaves(t, [[0, 960, 740, 1.4], [d, 860, 740, 1.25]]), u = ease((t - 0.3) / 0.7);
    return plenario4(c, t, (i, q) => (q === "gamaliel" ? {} : { cara: "surpresa", pose: "maos", olhar: 0.7 }), { sem: ["gamaliel"] }) + cam(c, at("gamaliel", 974, lerp(902, 915, u), lerp(1.14, 1.42, u), t, { dir: -1, pose: [[0, "maos"], [0.8, "acolhe"], [1.9, "leva"]], cara: "sereno", fala: [[0, 0], [1.2, 1]], olhar: 0.4 }) + MESA5);
  }, { tr: "funde" }),
  A5(50, 34, "para fora por um momento", (t, d) => {
    const u = t / d, c = zum(t, d, 1, 1.05);
    return porta4(c, t, 1, { tipo: "conselho", luz: 0.5, dentro: at("gamaliel", 540, 1125, 1.45, t, { pose: "leva", cara: "sereno", olhar: -0.4 }) }) + cam(c, [["tome", -330], ["andre", -110], ["tiago", 90], ["joao", 300], ["pedro", 790], ["mateus", 1010], ["matias", 1230]].map(([q, x], i) => at(q, x + (x < 540 ? -1 : 1) * u * 90, 1240 + (i % 2) * 16, q === "pedro" ? 2.05 : 1.9, t, { dir: x < 540 ? -1 : 1, anda: "anda", cara: "sereno", olhar: 0.4 })).join(""));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  A5(51, 35, "e disse: “Israelitas,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return salaPerto4(t, 540, 1.25) + cam(c, at("ch2", 130, 1330, 2.2, t, { pose: "maos", cara: "serio", olhar: 0.7 }) + at("joaoS", 960, 1330, 2.2, t, { dir: -1, pose: "queixo", cara: "serio", olhar: 0.7 }) + at("gamaliel", 545, 1370, 2.6, t, { pose: [[0, "maos"], [0.8, "acolhe"]], fala: [[0, 0], [0.7, 1]], cara: "sereno", olhar: S(t * 2) * 0.6 }));
  }, { tr: "funde" }),
  A5(51, 35, "pensai bem no que ides fazer com estes homens.", (t, d) => salaPerto4(t, 540, 1.35) + clarao(540, 780, 640, 0.35) + at("gamaliel", 540, lerp(1480, 1510, ease(t / d)), 3, t, { pose: [[0, "acolhe"], [0.8, "umDedo4"], [2.2, "peito"]], fala: 1, cara: "serio", olhar: S(t * 1.7) * 0.5 })),
  A5(52, 36, "Algum tempo atrás, apareceu Teudas,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease(t / 1);
    return historia5(estrada([540, 740, 1.1], t, "dia") + cam(c, at("teudas", 540, lerp(1240, 1330, u), lerp(1.8, 2.5, u), t, { anda: u < 0.97 ? "anda" : 0, pose: u < 0.97 ? undefined : "cruzados", cara: "feliz", olhar: 0.3, cima: 0.2 }))) + nome4("Teudas", 540, 440, t, 1.1, 116);
  }, { tr: "luz", musica: "caminho", som: [[0.1, "passos"]] }),
  A5(52, 36, "que dizia ser alguém importante,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease((t - 0.3) / 0.5);
    return historia5(vila([540, 740, 1.05], t, "dia") + cam(c, `<path d="M400 1240 L420 1130 H680 L700 1240Z" fill="#a8864e"/><rect x="404" y="1116" width="292" height="26" rx="8" fill="#c9a86a"/>` + at("teudas", 550, lerp(1240, 1122, u), 2, t, { pose: [[0, "maos"], [0.7, "peito"], [1.2, "ergue"]], fala: 1, cara: "riso", olhar: S(t * 2) * 0.5, cima: 0.3 }) + todos4(t, [["h1", 170, 1255, 1.9], ["m2", -90, 1250, 1.9], ["h2", 920, 1255, 1.9], ["h4", 1170, 1250, 1.9]], (q, i, x) => ({ dir: x < 540 ? 1 : -1, pose: ["queixo", "tapa", "maos", "queixo"][i], cara: "surpresa", olhar: 0.7, cima: 0.5 })))); 
  }),
  A5(52, 36, "e umas quatrocentas pessoas se juntaram a ele.", (t, d) => {
    const c = chaves(t, [[0, 540, 940, 1.4], [d, 540, 760, 1]]);
    return historia5(cam(c, ceu("dia"), 0.06) + cam(c, monte(760, 60, 0.7, "#c3d6a4"), 0.35) + cam(c, `<path d="M-1200 760 Q540 700 2300 760 V2400 H-1200Z" fill="#c9b27a"/>` + g(540, 800, 1, at("teudas", 0, 0, 1.15, t, { pose: "ergue", cara: "riso" })) + muitos4(t, [[900, 0.72], [980, 0.86], [1080, 1.02], [1200, 1.22], [1350, 1.5]], { bracos: 0.5, k: 21 })));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  A5(53, 36, "Mas ele foi morto,", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return historia5(estrada([540, 740, 1.1], t, "tarde") + cam(c, mantoNoChao5(520, 1200, 1.15, "#5a3a4a", "#c9a062") + g(760, 1210, 1, `<path d="M-150 0 L150 -26" stroke="#7d5230" stroke-width="17" stroke-linecap="round"/>`))) + multiplica("#7a6a9a", 0.4) + rajada(t, 7);
  }, { tr: "funde", som: [[0.1, "vento"]], larga: [540, 930, 1] }),
  A5(53, 36, "e todos os que acreditavam nele", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return historia5(estrada([540, 740, 1.05], t, "tarde") + cam(c, DESFEITOS5.map(([q, x], i) => at(q, x, 1235 + (i % 2) * 24, 1.95, t, { dir: x < 540 ? 1 : -1, pose: ["queixo", "maos", "nosOlhos", "peito"][i % 4], cara: "triste", olhar: 0.5, cima: -0.5 })).join(""))) + rajada(t, 5);
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  A5(53, 36, "se dispersaram, e tudo acabou em nada.", (t, d) => {
    const c = zum(t, d, 1.02, 1.06);
    return historia5(estrada([540, 740, 1.05], t, "tarde") + cam(c, DESFEITOS5.map(([q, x], i) => { const l = x < 540 ? -1 : 1, v = Math.max(0, t - 0.1 - i * 0.05); return at(q, x + l * (v * 130 + v * v * 60), 1235 + (i % 2) * 24, 1.95, t, { dir: l, anda: v ? "anda" : 0, pose: v ? undefined : "maos", cara: "triste", olhar: 0.4, cima: -0.4 }); }).join(""))) + rajada(t, 9) + vezes(20, (i) => { const v = (t * 0.5 + sem(i)) % 1; return `<circle cx="${n1(1300 - v * 1500)}" cy="${n1(760 + sem(i + 3) * 460)}" r="${n1(5 + sem(i + 5) * 9)}" fill="#c9a868" opacity="${n1(0.6 * S(v * PI))}"/>`; });
  }, { som: [[0.2, "passos"]] }),
  A5(54, 37, "Depois dele,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), u = ease((t - 0.2) / 0.6);
    return historia5(praia([540, 740, 1.1], t, "dia") + cam(c, at("judasG", 540, lerp(1400, 1350, u), 2.5, t, { ajoelha: 1 - u, pose: [[0, "maos"], [0.7, "ergue"], [1.8, "apontaAlto"]], cara: "serio", fala: [[0, 0], [0.8, 1]], olhar: 0.3 }))) + nome4("Judas, o Galileu", 540, 420, t, 0.8, 84);
  }, { tr: "luz", som: [[0.2, "agua"]] }),
  A5(54, 37, "no tempo do recenseamento,", (t, d) => {
    const c = zum(t, d, 1.02, 1.07), x = t * 26;
    return historia5(rua4([540, 740, 1.05], t, "dia") + cam(c, at("felix", 830, 1190, 1.95, t, { dir: -1, pose: "escreve", cara: "serio", olhar: 0.5, cima: -0.5 }) + g(830, 1215, 0.9, mesa(210, g(-20, -30, 0.5, rolo(9)))) + todos4(t, [["h4", 540, 1240, 1.95], ["m4", 330, 1235, 1.9], ["c1", 170, 1300, 1.75], ["h3", 0, 1240, 1.95], ["m1", -220, 1235, 1.9]], (q, i, xx) => ({ anda: t % 1.2 < 0.6 ? "anda" : 0, pose: "maos", cara: i % 2 || q === "c1" ? "feliz" : "sereno", olhar: 0.6 })) + g(1080, 1255, 1, jumento(t))));
  }, { tr: "funde", som: [[0.4, "papel"]], larga: [540, 880, 1] }),
  A5(54, 37, "apareceu Judas, o Galileu, e arrastou o povo atrás de si.", (t, d) => {
    const x = lerp(560, 820, t / d), c = [lerp(480, 600, t / d), 780, 1.03];
    return historia5(estrada(c, t, "dia") + cam(c, povoSombra5(t, 7, x - 1290, 175, 1225, 1.85, 0, { anda: "anda", pose: undefined }) + at("judasG", x + 40, 1250, 2.25, t, { anda: "anda", cara: "serio", olhar: -0.4 })));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  A5(55, 37, "Mas ele também morreu,", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return historia5(praia([540, 740, 1.1], t, "tarde") + cam(c, vezes(8, (i) => op(cl(1.2 - t / d - i * 0.06), g(300 + i * 66, 1240 - i * 22, 1, `<ellipse rx="15" ry="9" cy="${(i % 2) * 18}" fill="#a07a4e"/>`))) + mantoNoChao5(800, 1110, 0.7, "#6a4a2a", "#9aa86a"))) + multiplica("#6f6aa0", 0.4) + rajada(t, 5);
  }, { tr: "funde", som: [[0.2, "agua"]], larga: [540, 860, 1] }),
  A5(55, 37, "e todos os que o seguiam se dispersaram.", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return historia5(cam(c, ceu("tarde"), 0.06) + cam(c, monte(860, 60, 0.7, "#c9966a"), 0.35) + cam(c, `<path d="M-1200 860 Q540 800 2300 860 V2400 H-1200Z" fill="#cfa870"/>` + LONGE5.map(([q, x, y, l], i) => at(q, 540 + (x - 540) * (1 + t * 0.16), y + (y - 1040) * t * 0.05, lerp(0.8, 1.8, (y - 900) / 300), t, { dir: l, anda: "anda", cara: "triste", olhar: 0.4 })).join("")));
  }, { tr: "funde", som: [[0.3, "passos"]], pausa: 0.5 }),
  A5(56, 38, "Por isso, agora eu vos digo:", (t, d) => salaPerto4(t, 540, 1.32) + clarao(540, 800, 700, 0.4) + at("gamaliel", 540, lerp(1470, 1500, ease(t / d)), 2.95, t, { pose: [[0, "maos"], [0.6, "acolhe"]], fala: 1, cara: "sereno", olhar: S(t * 2) * 0.4 }), { tr: "funde", musica: "sereno" }),
  A5(56, 38, "não vos metais com estes homens e deixai-os em paz.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return porta4(c, t, 1, { tipo: "conselho", luz: 0.5, dentro: at("gamaliel", 540, 1130, 1.6, t, { pose: "acolhe", fala: 1, cara: "sereno", olhar: 0 }) }) + cam(c, pedroAt(130, 1255, 2.15, t, { pose: "maos", cara: "sereno", olhar: 0.6 }) + at("joao", 940, 1250, 2.05, t, { dir: -1, pose: "ora", cara: "reza", olhar: 0.6 }) + at("andre", -160, 1245, 2, t, { pose: "maos", cara: "sereno", olhar: 0.6 }) + at("tiago", 1210, 1245, 2, t, { dir: -1, pose: "maos", cara: "sereno", olhar: 0.6 }));
  }, { tr: "funde" }),
  A5(57, 38, "Se este plano ou esta obra vem dos homens,", (t, d) => {
    const c = zum(t, d, 1.02, 1.07);
    return imaginado(campo4([540, 740, 1.05], t, "dia") + cam(c, `<path d="M-1200 1200 H2300 V2400 H-1200Z" fill="#d9bd8a"/>` + pilha5(t, 0) + at("h1", 190, 1255, 2.1, t, { pose: [[0, "carrega"], [1, "alegria"]], cara: "riso", olhar: 0.7, cima: 0.3 }) + at("h6", 890, 1255, 2.1, t, { dir: -1, pose: [[0, "queixo"], [1.2, "maos"]], cara: "feliz", olhar: 0.7, cima: 0.3 })));
  }, { tr: "luz" }),
  A5(57, 38, "vai acabar sozinha.", (t, d) => {
    const c = zum(t, d, 1.07, 1.02);
    return imaginado(campo4([540, 740, 1.05], t, "dia") + cam(c, `<path d="M-1200 1200 H2300 V2400 H-1200Z" fill="#d9bd8a"/>` + at("h1", 150, 1255, 2.1, t, { pose: [[0, "alegria"], [0.3, "tapa"]], cara: "surpresa", olhar: 0.7 }) + at("h6", 930, 1255, 2.1, t, { dir: -1, pose: [[0, "maos"], [0.4, "nosOlhos"]], cara: "surpresa", olhar: 0.7 }) + pilha5(t, cl((t - 0.1) / 0.9))));
  }, { som: [[0.2, "batida"], [0.7, "batida"]], pausa: 0.4 }),
  A5(58, 39, "Mas, se vem de Deus, não podereis destruí-la.", (t, d) => {
    const c = zum(t, d, 1.08, 1), v = 0.6 + 0.4 * Math.abs(S(t * 2));
    return cam(c, ceu("tempestade"), 0.06) + clarao(540, 700, 900, 0.95) + raios(540, 700, 1300, t, 28, 0.4) + cam(c, `<path d="M-1200 1180 Q540 1100 2300 1180 V2400 H-1200Z" fill="#6f8a5a"/><path d="M230 1240 Q250 1080 380 1060 H700 Q830 1080 860 1240Z" fill="#a8a29a"/><path d="M230 1240 Q300 1120 420 1110 Q600 1090 860 1240Z" fill="#8f8a84"/>` + g(540, 1090, 2.5, `<path d="M-40 0 Q-20 -70 -34 -130 H34 Q20 -70 44 0Z" fill="#7d5230"/>${[[0, -165, 74], [-90, -170, 70], [90, -176, 72], [0, -230, 92], [-60, -110, 54], [64, -112, 54]].map(([x, y, r], i) => `<circle cx="${n1(x + S(t * 5 + i) * 5 * v)}" cy="${y}" r="${r}" fill="${i % 2 ? "#5fa55a" : "#4f9550"}"/>`).join("")}`, S(t * 3) * 1.6)) + rajada(t, 14);
  }, { tr: "luz", musica: "gloria", som: [[0.1, "vento"], [1.2, "coro"]] }),
  A5(58, 39, "Cuidado, para que não pareça que estais lutando contra Deus!”", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), u = ease((t - 0.5) / 1);
    return salaPerto4(t, 540, 1.28) + doAlto(t, 540, u, 1.2) + cam(c, at("gamaliel", 540, 1400, 2.65, t, { pose: [[0, "peito"], [0.9, "apontaAlto"]], fala: 1, cara: "sereno", olhar: 0.1, cima: [[0, 0], [1, 0.6]] }) + at("ch2", 120, 1330, 2.2, t, { pose: [[0, "cruzados"], [1.3, "queixo"]], cara: "surpresa", olhar: 0.6, cima: 0.4 }) + at("ch3", 970, 1330, 2.2, t, { dir: -1, pose: [[0, "cruzados"], [1.6, "maos"]], cara: "serio", olhar: 0.6, cima: 0.4 }));
  }, { tr: "funde" }),
  A5(59, 39, "E eles seguiram o conselho de Gamaliel.", (t, d) => plenario4(zum(t, d, 1.08, 1), t, (i, q) => ({ cara: q === "gamaliel" ? "feliz" : i % 3 ? "serio" : "feliz", inclina: 7 * Math.max(0, S(t * 4 - i * 0.5)), pose: [[0, "queixo"], [0.4 + (i % 6) * 0.15, i % 3 === 1 ? "cruzados" : "maos"]], olhar: q === "gamaliel" ? 0 : 0.5 })), { tr: "funde", pausa: 0.6 }),

  A5(60, 40, "Chamaram os apóstolos, mandaram açoitá-los,", (t, d) => {
    const u = 1 - ease((t - 0.2) / 0.9), c = chaves(t, [[0, 540, 780, 1.02], [d, 540, 840, 1.12]]);
    return porta4(c, t, u, { tipo: "conselho", dentro: pedroAt(540, 1128, 1.5, t, { pose: "maos", cara: "sereno", olhar: 0 }) + at("joao", 400, 1120, 1.35, t, { pose: "ora", cara: "reza" }) }) + multiplica("#4f467a", 0.55 * (1 - u)) + cam(c, at("gamaliel", 915, 1255, 1.95, t, { dir: -1, pose: [[0, "maos"], [1.3, "nosOlhos"]], cara: "triste", olhar: 0.5, cima: -0.5 }) + at("g1", 160, 1255, 1.95, t, { dir: -1, pose: [[0, "maos"], [1.2, "ouvidos"]], cara: "triste", olhar: 0.4, cima: -0.5 }));
  }, { tr: "funde", musica: "tenso", som: [[1, "porta"]], pausa: 0.7 }),
  A5(60, 40, "deram-lhes ordem de não falar mais em nome de Jesus", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return salaPerto4(t, 540, 1.25) + multiplica("#6a6090", 0.3) + cam(c, at("caifas", 850, 1370, 2.45, t, { dir: -1, pose: "umDedo4", fala: 1, cara: "bravo", olhar: 0.6 }) + pedroAt(370, 1340, 2.3, t, { pose: "noPeito", cara: "sereno", olhar: 0.6 }) + at("joao", 90, 1320, 2.15, t, { pose: "maos", cara: "sereno", olhar: 0.6 }));
  }, { tr: "funde" }),
  A5(60, 40, "e os soltaram.", (t, d) => {
    const u = ease(t / 0.8), c = zum(t, d, 1.02, 1.07);
    return porta4(c, t, u, { tipo: "conselho", luz: 1, dentro: clarao(540, 800, 520, 1) + at("joao", 402, 1112, 1.2, t, { pose: "ora", cara: "riso" }) + at("tiago", 678, 1112, 1.2, t, { dir: -1, pose: "maos", cara: "riso" }) + pedroAt(540, 1132, 1.5, t, { pose: "noPeito", cara: "riso", olhar: 0.1, cima: 0.4 }) });
  }, { som: [[0.1, "porta"]] }),
  A5(61, 41, "Os apóstolos saíram do conselho cheios de alegria,", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return atrio4(c, t, "ouro") + cam(c, doze5(t, (i, q) => ({ pose: i < 3 ? ["maos", "noPeito", "ora"][i] : ["ergue", "peito", "ora"][i % 3], cara: "riso", cima: i % 2 ? 0.7 : 0.2, olhar: 0.4 }), { y: 1235, s: 1.75, sobe: 130 })) + bando(200 + t * 190, 420, t, 7, "#fff");
  }, { tr: "luz", musica: "gloria", som: [[0.2, "risada"], [1.1, "coro"]] }),
  A5(61, 41, "porque tinham sido considerados dignos", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return atrio4([540, 740, 1.25], t, "ouro") + clarao(540, 800, 760, 0.5) + cam(c, pedroAt(350, 1350, 2.5, t, { pose: "abraca", cara: "riso", lagrima: 1, olhar: 0.7 }) + at("joao", 720, 1350, 2.4, t, { dir: -1, pose: "abraca", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde" }),
  A5(61, 41, "de sofrer humilhações pelo nome de Jesus.", (t, d) => {
    const c = zum(t, d, 1.04, 1), u = ease(t / 1.2);
    return ceu("ouro") + clarao(540, 480, 1100 * u, 1) + raios(540, 480, 1500 * u, t, 32, 0.45) + jesus(540, 880, 1.75, t, { pose: "acolhe", cara: "feliz", luz: u, olhar: 0 }) + nuvens(t, 915, 8, "#fff3d6", 1.2) + cam(c, `<path d="M-1200 1150 Q540 1090 2300 1150 V2400 H-1200Z" fill="#b9a86a"/>` + [["tome", -190], ["andre", 0], ["tiago", 190], ["pedro", 395], ["joao", 640], ["mateus", 860], ["matias", 1060], ["judasTadeu", 1260]].map(([q, x], i) => at(q, x, 1340, q === "pedro" ? 2.05 : 1.95, t, { ajoelha: 1, dir: x < 540 ? 1 : -1, pose: i % 2 ? "noPeito" : "ora", cara: "riso", olhar: 0.3, cima: 0.9 })).join(""));
  }, { tr: "luz", som: [[0.3, "coro"]], pausa: 0.6 }),
  A5(62, 42, "E todos os dias, no templo e pelas casas,", (t, d) => {
    const c = zum(t, d, 1.02, 1.06), k = d * 0.5;
    return t < k ? galeria4(c, t, "dia") + cam(c, at("tiago", 170, 1220, 1.95, t, { pose: "leva", fala: 1, cara: "riso", olhar: -0.3 }) + pedroAt(530, 1235, 2.2, t, { pose: "acolhe", fala: 1, cara: "riso", olhar: S(t * 2) * 0.6 }) + at("andre", 890, 1220, 1.95, t, { dir: -1, pose: "maos", cara: "riso", olhar: -0.3 }) + plateia(t, [[1390, 1.9]], { bracos: 0.2, k: 5 }))
      : casaDentro(c, t) + cam(c, at("joao", 540, 1225, 2.15, t, { pose: "acolhe", fala: 1, cara: "riso", olhar: S(t * 2) * 0.6 }) + todos4(t, [["m2", 160, 1290, 2], ["h1", 920, 1290, 2], ["v1", -110, 1270, 1.95], ["m4", 1190, 1270, 1.95]], (q, i, x) => ({ dir: x < 540 ? 1 : -1, ajoelha: 1, pose: "maos", cara: "riso", olhar: 0.7, cima: 0.4 })) + todos4(t, [["c3", 370, 1350, 1.85], ["c2", 710, 1350, 1.85]], (q, i) => ({ dir: i ? -1 : 1, ajoelha: 1, pose: "queixo", cara: "riso", olhar: 0.5, cima: 0.8 })));
  }, { tr: "funde", musica: "caminho", som: [[0.3, "passaros"]] }),
  A5(62, 42, "não paravam de ensinar", (t, d) => {
    const c = chaves(t, [[0, 420, 780, 1.08], [d, 660, 780, 1.05]]);
    return vila(c, t, "noite", 0.9) + cam(c, clarao(540, 980, 700, 0.6) + at("mateus", 330, 1240, 2.1, t, { pose: "leva", fala: 1, cara: "riso", olhar: 0.7 }) + todos4(t, [["h4", 60, 1245, 2], ["m1", 640, 1245, 2], ["h2", 900, 1240, 2], ["v2", 1160, 1240, 1.95]], (q, i, x) => ({ dir: x < 330 ? 1 : -1, pose: ["peito", "ora", "queixo", "maos"][i], cara: "riso", olhar: 0.7 })) + at("c1", 480, 1310, 1.8, t, { dir: -1, pose: [[0, "maos"], [0.8, "nosOlhos"]], cara: [[0, "feliz"], [0.8, "dorme"]] }) + g(770, 1310, 0.85, gato4(t)));
  }, { tr: "funde" }),
  A5(62, 42, "e de anunciar Jesus Cristo.", (t, d) => {
    const c = zum(t, d, 1.06, 1);
    return ceu("ouro") + clarao(540, 560, 1200, 1) + raios(540, 600, 1700, t, 32, 0.5) + jesus(540, 1130, 2.4, t, { pose: [[0, "acolhe"], [0.7, "abre"]], cara: "riso", olhar: 0, luz: 1 }) + cam(c, g(540, 1250, 0.7, cidade15("#e8c08a", "#cf9f6a"), 0) + `<path d="M-1200 1240 Q540 1180 2300 1240 V2400 H-1200Z" fill="#b9a86a"/>`);
  }, { tr: "luz", musica: "gloria", som: [[0.2, "coro"]], pausa: 0.8 }),
];
