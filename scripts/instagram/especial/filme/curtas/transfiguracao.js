// inclui: pecas-confissao.js
const TITULO = "A Transfiguração";
const GLORIA = { tunica: "#ffffff", manto: "#fffbea", faixa: "#ffe28a" };
const luzDeJesus = (x, y, s, t, u, o = {}) => clarao(x, y - 150 * s, 340 * s * u, 1) + raios(x, y - 160 * s, 430 * s * u, t, 26, 0.75 * u) + P("jesus", x, y, s, t, { cara: "feliz", ...o, roupa: u > 0.5 ? GLORIA : {} });
const moises = (x, y, s, t, o = {}) => P("moises", x, y, s, t, { cara: "feliz", k: 3, pose: "segura", mao: g(-56, 0, [-0.46, 0.46], tabuas(1)), ...o });
const elias = (x, y, s, t, o = {}) => P("joao", x, y, s, t, { cara: "feliz", k: 8, ...o, roupa: { cabelo: "#6b5d50", tunica: "#c79a62", manto: "#8f6a96", bagunca: 0 } });
const joaozinho = (x, y, s, t, o = {}) => P("evangelista", x, y, s, t, { k: 6, ...o, roupa: { aureola: 0 } });
const alto = (c, t, n = "madrugada") => { const no = n === "madrugada", a = no ? "#4a4a7a" : "#9a84a8", b = no ? "#3a3d68" : "#b79ab0";
  return cam(c, ceu(n), 0.08) + (no ? cam(c, estrelas(t, 60, 800), 0.1) : "") + cam(c, `<path d="M-900 1500 L-420 640 L-180 900 L60 700 L330 1000 L640 760 L900 960 L1240 600 L1600 980 L2000 700 V2400 H-900Z" fill="${b}"/>`, 0.3)
    + cam(c, vezes(7, (i) => nuvem(-420 + i * 270 + S(t * 0.5 + i) * 30, 1010 + (i % 2) * 46, 1.5, 0.92, no ? "#8f93c4" : "#fff1dc")), 0.55)
    + cam(c, `<path d="M-900 2400 L-560 1500 L-300 1240 L-150 1150 Q100 1108 420 1120 T960 1126 L1200 1160 L1360 1260 L1640 1540 L2000 2400Z" fill="${a}"/><path d="M-300 1240 L-150 1150 Q100 1108 420 1120 T960 1126 L1200 1160 L1360 1260 Q900 1180 420 1186 T-300 1240Z" fill="${no ? "#5a6a7a" : "#8fae72"}"/>`); };
const naLadeira = (x) => 1244 - x * 0.6;
const ladeira = (c, t, n, dentro) => cam(c, ceu(n), 0.08) + cam(c, nuvem(-60 + t * 14, 330, 1) + nuvem(260 + t * 9, 220, 0.8), 0.2) + cam(c, monte(1080, 70, 1, "#c9a68c"), 0.4) + cam(c, `<path d="M-900 1784 L1900 104 V2600 H-900Z" fill="#a58f7a"/><path d="M-900 1784 L1900 104 V170 L-900 1850Z" fill="#8fae72"/>${vezes(5, (i) => g(-420 + i * 420, 1500 - i * 252, 0.8, arvore(t, i)))}` + dentro);
const nuvemDeLuz = (t, u) => clarao(540, 430, 1000 * u, 0.95) + op(u, vezes(11, (i) => nuvem(-260 + (i % 4) * 330 + S(t * 0.9 + i) * 50, 210 + Math.floor(i / 4) * 200 + C(t * 0.7 + i) * 20, 2.1, 0.85, i % 2 ? "#fff6df" : "#ffeab8"))) + clarao(540, 380, 620 * u, 0.9);
const osTres = (t, o = {}) => P("pedro", 180, 1285, 1.95, t, { k: 2, cara: "surpresa", olhar: 0.6, cima: 0.7, pose: "maos", ...o }) + P("tiago", 900, 1285, 1.95, t, { dir: -1, k: 4, cara: "surpresa", olhar: 0.6, cima: 0.7, pose: "peito", ...o });

const planos = [
  { f: 0, t: "Por que Jesus ficou cheio de luz?", limpo: 1, som: [[0.7, "coro"]], d: abertura("Por que Jesus", "ficou em luz?", (t, d) => {
    const c = zoom(t, d, 1.1, 1, 540, 980), u = sai((t - 0.6) / 1);
    return alto([c[0], c[1] - 160, c[2]], t) + cam(c, luzDeJesus(540, 1600, 2.3, t, u, { pose: [[0, "ora"], [0.8, "abre"]], cara: [[0, "reza"], [0.9, "feliz"]] }));
  }, "2º domingo da Quaresma") },
  Q(1, "Jesus subiu a um monte alto", (t, d) => {
    const x = 60 + t * 120, c = [x + 260, naLadeira(x) - 280, 1];
    return ladeira(c, t, "dia", [["evangelista", -40, 1.6], ["tiago", 130, 1.6], ["pedro", 305, 1.6]].map(([q, dx, s], i) => (q === "evangelista" ? joaozinho : (...a) => P(q, ...a))(x + dx, naLadeira(x + dx) + 8, s, t, { anda: "anda", cara: "feliz", olhar: 0.6, cima: 0.4, tomba: 6, k: i * 2 })).join("") + P("jesus", x + 540, naLadeira(x + 540) + 8, 1.75, t, { anda: "anda", cara: "feliz", olhar: 0.5, cima: 0.5 }));
  }, { tr: "luz", som: [[0, "passos"], [0.6, "passaros"]] }),
  Q(1, "com Pedro, Tiago e João.", (t, d) => {
    const c = zoom(t, d, 1.02, 1.14, 540, 820);
    return alto(c, t, "ouro") + cam(c, [["pedro", 210], ["tiago", 540], ["joao", 870]].map(([q, x], i) => { const y = 1240 + salto(t, 0.25 + i * 0.4, 40, 0.4), o = { cara: "riso", olhar: 0, pose: [[0, "peito"], [0.25 + i * 0.4, "maos"]], k: i * 2 + 1 }; return q === "joao" ? joaozinho(x, y, 2.1, t, o) : P(q, x, y, 2.1, t, o); }).join("") + letreiro("Pedro", 210, 600, 74, t, 0.15, "#fff", 0.03) + letreiro("Tiago", 540, 600, 74, t, 0.6, "#fff", 0.03) + letreiro("João", 870, 600, 74, t, 1, "#fff", 0.03));
  }, { som: [[0.3, "estouro"], [0.7, "estouro"], [1.1, "estouro"]] }),
  Q(2, "E transfigurou-se diante deles.", (t, d) => {
    const u = ease((t - 0.25) / (d * 0.5)), c = zoom(t, d, 1.3, 1.02, 540, 740);
    return alto(c, t) + cam(c, luzDeJesus(540, 1150, 2.3, t, u, { pose: [[0, "ora"], [0.6, "abre"]], cara: [[0, "reza"], [0.8, "feliz"]] }) + osTres(t)) + faiscas(540, 700, t, 0.7, 26, 600);
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  Q(2, "As suas roupas ficaram brancas como a neve.", (t, d) => {
    const s = lerp(3.1, 3.7, ease(t / d));
    return ceu("ouro") + clarao(540, 700, 1300, 0.9) + raios(540, 720, 1300, t, 30, 0.7) + P("jesus", 540, 1430 + (s - 3.1) * 90, s, t, { roupa: GLORIA, pose: [[0, "peito"], [0.6, "abre"]], cara: "feliz", olhar: [[0, -0.4], [d, 0.4]] }) + vezes(16, (i) => { const u = (t * 0.7 + i / 16) % 1; return estrelinha((i % 2 ? 60 : 800) + sem(i) * 220, 1250 - u * 700, 1.1 + sem(i + 3) * 1.6, t * 90 + i * 30, S(u * PI)); });
  }, { tr: "luz" }),
  Q(3, "Apareceram Elias e Moisés,", (t, d) => {
    const a = ease((t - 0.2) / 0.5), b = ease((t - d * 0.5) / 0.5), c = zoom(t, d, 1.12, 1, 540, 790), chega = (x, u, q) => (u <= 0 ? "" : op(u, g(0, -80 * (1 - u), 1, q)));
    return alto(c, t) + cam(c, luzDeJesus(540, 1140, 2, t, 1, { pose: "maos", olhar: [[0, -0.6], [d * 0.4, -0.6], [d * 0.6, 0.6]] }) + chega(190, a, elias(190, 1170, 2, t, { pose: "peito", olhar: 0.7 })) + chega(890, b, moises(890, 1170, 2, t, { dir: -1, olhar: 0.7 })) + letreiro("Elias", 190, 560, 84, t, 0.3, "#fff", 0.03) + letreiro("Moisés", 880, 560, 84, t, d * 0.52, "#fff", 0.03));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  Q(3, "e conversavam com Jesus.", (t, d) => {
    const c = chaves(t, [[0, 430, 740, 1.2], [d, 650, 740, 1.2]]), q = t < d / 2;
    return alto(c, t) + cam(c, luzDeJesus(540, 1140, 2.05, t, 1, { pose: "maos", olhar: [[0, -0.7], [d * 0.4, -0.7], [d * 0.65, 0.7]] }) + elias(190, 1170, 2.05, t, { pose: "maos", fala: q ? 1 : 0, olhar: 0.8 }) + moises(890, 1170, 2.05, t, { dir: -1, fala: q ? 0 : 1, olhar: 0.8 }));
  }),
  Q(4, "Então uma nuvem os cobriu, e uma voz disse:", (t, d) => {
    const u = ease(t / 1.4), c = zoom(t, d, 1, 1.08, 540, 860);
    return alto(c, t) + nuvemDeLuz(t, u) + cam(c, osTres(t, { pose: "cobre" }) + joaozinho(540, 1300, 1.95, t, { cara: "surpresa", cima: 0.8, pose: "maos" }));
  }, { tr: "funde", som: [[0, "vento"], [1, "trovao"]] }),
  Q(4, "“Este é o meu Filho muito amado: ouvi-o.”", (t, d) => {
    const c = zoom(t, d, 1, 1.1, 540, 800);
    return alto(c, t) + nuvemDeLuz(t, 1) + feixe(540, 100, 540, 1250, 90, 420, 0.8) + cam(c, luzDeJesus(540, 1220, 2.5, t, 1, { pose: "abre", cara: "feliz", cima: 0.3 }));
  }, { tr: "luz", som: [[0, "coro"]] }),
  Q(5, "Era a voz do Pai!", (t, d) => {
    const c = zoom(t, d, 1.1, 1, 540, 800);
    return alto(c, t) + nuvemDeLuz(t, 1) + raios(540, 380, 1100, t, 30, 0.6) + cam(c, osTres(t, { pose: "maos" }) + joaozinho(540, 1300, 1.95, t, { cara: "surpresa", cima: 0.8, pose: "peito" }));
  }, { tr: "funde" }),
  Q(6, "Jesus ia sofrer e morrer na cruz.", (t, d) => {
    const c = zoom(t, d, 1, 1.5, 540, 820);
    return cam(c, ceu("madrugada"), 0.08) + cam(c, clarao(540, 820, 620, 0.7) + calvario(540, 1060, 1.35) + `<rect x="-900" y="1120" width="2900" height="1300" fill="#4a2f38"/>`);
  }, { tr: "funde", som: [[0, "vento"]] }),
  Q(6, "Antes, mostrou a sua glória aos amigos,", (t, d) => {
    const c = zoom(t, d, 1.06, 1.16, 540, 800);
    return alto(c, t) + cam(c, luzDeJesus(540, 1130, 2.1, t, 1, { pose: "abre" }) + P("pedro", 180, 1290, 2, t, { k: 2, cara: "riso", olhar: 0.6, cima: 0.6, pose: "maos" }) + P("tiago", 900, 1290, 2, t, { dir: -1, k: 4, cara: "riso", olhar: 0.6, cima: 0.6, pose: "peito" }));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(6, "para firmar a fé deles.", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return alto(c, t, "ouro") + cam(c, P("jesus", 300, 1230, 2.4, t, { cara: "feliz", olhar: 0.6, pose: "estende" }) + P("pedro", 620, 1250, 2.05, t, { dir: -1, cara: "feliz", olhar: 0.6, cima: 0.3, pose: "peito", k: 2 }) + joaozinho(900, 1250, 2, t, { dir: -1, cara: "feliz", olhar: 0.6, cima: 0.3, pose: "ora" }) + coracao(620, 560, 1.1 * pop(t, 0.4), t));
  }, { tr: "funde" }),
  Q(7, "Depois da cruz, vem a Ressurreição!", (t, d) => {
    const c = zoom(t, d, 1.02, 1.12, 540, 820);
    return colinas(c, t, "ouro") + cam(c, sepulcro(830, 1130, 0.9, 1, t) + ressuscitado(440, 1230, 2.5, t) + faiscas(440, 720, t, 0.3, 22, 520));
  }, { tr: "luz", som: [[0, "coro"], [0.3, "passaros"]] }),
  Q(8, "E o que o Pai pede a nós?", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return colinas(c, t, "tarde") + cam(c, feixe(540, -200, 540, 1200, 80, 420, 0.7) + clarao(540, 700, 600, 0.6) + P("mulher", 230, 1240, 2.2, t, { cara: "feliz", olhar: 0.3, cima: 0.8, pose: "peito", k: 2 }) + P("menino", 540, 1270, 2.5, t, { cara: "surpresa", cima: 0.8, pose: "maos", k: 4 }) + P("homem2", 860, 1240, 2.2, t, { dir: -1, cara: "feliz", olhar: 0.3, cima: 0.8, pose: "peito", k: 6 }));
  }, { tr: "funde", som: [[0, "vento"]] }),
  Q(8, "Ouvir Jesus.", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return casaDentro(c, t) + cam(c, clarao(540, 800, 560, 0.8) + cruzNaParede(300, 500, 1) + P("mulher", 230, 1240, 2.2, t, { cara: "feliz", olhar: 0.6, cima: -0.3, pose: "peito", k: 2 }) + P("menino", 840, 1270, 2.6, t, { dir: -1, cara: "feliz", olhar: 0.6, cima: -0.2, pose: "maos", k: 4 }) + g(545, 1010, 1.35, biblia(1, S(t * 2) * 2)) + faiscas(545, 1000, t, 0.4, 12, 260));
  }, { som: [[0.3, "coro"]] }),
  Q(8, "Leia o Evangelho de hoje com a família.", (t, d) => {
    const c = zoom(t, d, 1.02, 1.14, 540, 820);
    return casaDentro(c, t) + cam(c, clarao(560, 700, 560, 0.75) + P("idosa", 200, 1240, 2.1, t, { cara: "feliz", olhar: 0.6, pose: "peito", k: 2 }) + P("homem2", 560, 1230, 2.3, t, { fala: 1, cima: -0.3, pose: "segura", k: 5, mao: g(-50, -4, 0.62, biblia()) }) + P("menina2", 900, 1270, 2.5, t, { dir: -1, cara: "riso", olhar: 0.6, cima: 0.4, pose: "maos", k: 7 }));
  }, { som: [[0.1, "passaros"]] }),
  { f: 9, ...fecho((t, d) => nave([540, 820, 1.06], t) + clarao(540, 800, 700, 0.8) + P("menino", 540, 1450, 4.4, t, { cara: "reza", pose: "ora" }), "O Evangelho de cada dia no app."), t: "Jesus, eu quero vos ouvir!" },
];
