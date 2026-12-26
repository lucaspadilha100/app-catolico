// inclui: pecas.js
const TITULO = "A bênção da garganta";
const Q = (f, t, d, o = {}) => ({ f, t, d, ...o });
const BRAS = { tunica: RUBRO, manto: RUBRO, estola: "#f3d98a", faixa: RUBRO, pele: 1, cabelo: "#5b4634", barba: 2, aureola: 1 };
const bras = (x, y, s, t, o = {}) => { const e = o.dir ?? 1; return P("padre", x, y, s, t, { k: 2, ...o, roupa: BRAS }) + g(x, y + (-218 + S(t * 2.6 + (o.k ?? 2)) + (o.sobe ?? 0)) * s, [e * s, s], mitra(), S(t * 1.9 + (o.k ?? 2)) * 2 + (o.pende ?? 0)); };
const MAE = { tunica: "#e8c9a0", manto: "#3f8f98", veu: "#3f8f98", pele: 1, cabelo: "#3b2412", faixa: "#2c6a72" };
const mae = (x, y, s, t, o = {}) => P("mulher", x, y, s, t, { k: 4, ...o, roupa: MAE });
const filho = (x, y, s, t, o = {}) => P("menino", x, y, s, t, { k: 1.3, ...o, roupa: { tunica: "#e5744f", manto: "#e5744f", pele: 1, ...(o.roupa ?? {}) } });
const padre = (x, y, s, t, o = {}) => P("padre", x, y, s, t, { k: 3, ...o, roupa: { estola: "#c23a34", manto: "#ffffff", pele: 2, cabelo: "#2a1a10" } });
const espinha = (s = 1, r = 0, cor = "#fffaf0") => g(0, 0, s, `<path d="M-70 0 H60" stroke="${cor}" stroke-width="10" stroke-linecap="round"/>${[-48, -24, 0, 24, 46].map((x, i) => `<path d="M${x - 8} ${-(30 - Math.abs(i - 2) * 3)} L${x} 0 L${x - 8} ${30 - Math.abs(i - 2) * 3}" stroke="${cor}" stroke-width="8" fill="none" stroke-linecap="round"/>`).join("")}`, r);
const rua = (c, t, n = "ouro") => colinas(c, t, n) + cam(c, g(40, 1150, 1, casa(330, 430, "#e2c08c")) + g(1060, 1150, 1, casa(360, 520, "#d9ad78")), 0.9);

const planos = [
  { f: 0, t: "Duas velas cruzadas na garganta?", limpo: 1, som: [[0.3, "passos"]], d: abertura("A bênção", "da garganta", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1], [d, 520, 900, 1.14]]), u = ease((t - 0.5) / 0.9);
    return igreja(c, t) + cam(c, clarao(540, 900, 520, 0.7) + P("menina", 330, 1330, 3.3, t, { cara: [[0, "feliz"], [0.9, "surpresa"]], olhar: 0.5, cima: 0.2, pose: "maos" }) + padre(lerp(1240, 830, sai(t / 0.8)), 1330, 2.4, t, { dir: -1, cara: "feliz", pose: "oferece" }) + g(lerp(1100, 350, u), lerp(800, 1035, u), 1.05, cruzadas(t, u)));
  }, "Você sabia? Em desenho") },
  Q(1, "Todo dia três de fevereiro,", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.02], [d, 540, 760, 1.12]]);
    return igreja(c, t) + cam(c, altar(t) + multidao(t, [120, 330, 750, 960], 1240, 2, ["mulher2", "menino", "idosa", "homem"], (i) => ({ olhar: i < 2 ? 0.6 : -0.6, dir: i < 2 ? 1 : -1, pose: "ora" })) + padre(540, lerp(1020, 1230, ease(t / 1.2)), lerp(1.8, 2.3, ease(t / 1.2)), t, { anda: t < 1.2 ? "anda" : 0, pose: "abre" }));
  }, { som: [[0, "passos"]] }),
  Q(1, "muitas paróquias dão a bênção da garganta.", (t, d) => {
    const c = [540, 860, 1.05], x = lerp(-30, 60, t / d);
    return igreja(c, t) + cam(c, [["idosa", 200], ["homem2", -10], ["mulher", -230]].map(([p, a], i) => P(p, a + x, 1220 + i * 8, 2.1, t, { k: i + 1, anda: "anda", pose: "ora", olhar: 0.6 })).join("") + P("menino2", 520, 1240, 2.5, t, { olhar: 0.7, cima: 0.35, cara: [[0, "surpresa"], [1.3, "riso"]], pose: "ora" }) + padre(860, 1240, 2.5, t, { dir: -1, fala: 1, pose: "estende" }) + g(530, 1030 + S(t * 2) * 4, 0.85, cruzadas(t, ease(t / 0.5))));
  }),
  Q(2, "É por causa de São Brás,", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1], [d, 540, 760, 1.12]]), u = ease(t / 0.7);
    return colinas(c, t, "ouro") + cam(c, raios(540, 800, 900 * u, t, 20, 0.45) + clarao(540, 800, 640 * u, 0.9) + bras(540, 1430, 3.3 * (0.9 + 0.1 * u), t, { pose: [[0, "peito"], [0.9, "acena"]], cara: "feliz", olhar: [[0, -0.3], [1, 0.3]] }));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(2, "bispo e mártir do século quatro.", (t, d) => {
    const c = chaves(t, [[0, 460, 860, 1.02], [d, 620, 860, 1.06]]), x = lerp(360, 560, t / d);
    return deserto(c, t, "ouro") + cam(c, multidao(t, [x - 330, x - 170], 1200, 1.9, ["mulher2", "homem2"], (i) => ({ anda: "anda", olhar: 0.7 })) + bras(x + 60, 1210, 2.5, t, { anda: "anda", pose: "apontaAlto", cara: "feliz", olhar: 0.5 }) + P("menina2", x + 320, 1230, 2.3, t, { anda: "anda", cara: "riso", olhar: -0.6 }));
  }, { som: [[0, "passos"]] }),
  Q(3, "Conta a tradição que um menino", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1], [d, 500, 880, 1.12]]);
    return casaDentro(c, t) + cam(c, mae(820, 1160, 2.5, t, { dir: -1, cara: "feliz", olhar: 0.5 }) + g(700, 1130, 1, mesa(290, g(-60, -48, 1, `<ellipse cy="22" rx="128" ry="18" fill="#f4ead6"/>` + peixe(1.5)) + g(150, -40, 1, pao(1.1)))) + filho(330, 1310, 3.4, t, { cara: "riso", olhar: 0.5, pose: [[0, "alegria"], [0.9, "maos"]] }));
  }),
  Q(3, "se engasgou com uma espinha de peixe.", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.02], [d, 540, 820, 1.1]]), tr = S(t * 22) * 5;
    return casaDentro(c, t) + multiplica("#6a5a8a", 0.25) + cam(c, mae(860, 1240, 2.8, t, { dir: -1, cara: "surpresa", olhar: 0.7, pose: [[0, "peito"], [0.8, "cobre"]] }) + filho(420 + tr, 1330, 4.1, t, { cara: "triste", cima: 0.4, pose: "grita" }) + g(430, 420, lerp(0.3, 1, pop(t, 0.3, 0.5)), balao(0, 0, 1.15, espinha(1.2, S(t * 5) * 10, "#8a7a6a"))));
  }, { som: [[0.2, "batida"]] }),
  Q(4, "A mãe correu com ele até o bispo.", (t, d) => {
    const c = chaves(t, [[0, 420, 860, 1], [d, 640, 860, 1.05]]), x = lerp(60, 400, ease(t / (d * 0.9)));
    return rua(c, t, "ouro") + cam(c, poeira(t) + mae(x, 1220, 2.4, t, { anda: "corre", cara: "triste", olhar: 0.7 }) + filho(x + 210, 1235, 2.5, t, { anda: "corre", pose: "grita", cara: "triste", olhar: 0.6 }) + bras(960, 1215, 2.4, t, { dir: -1, cara: [[0, "feliz"], [1, "surpresa"]], olhar: 0.7, pose: [[0, "parado"], [1.1, "peito"]] }));
  }, { som: [[0, "passos"], [1, "vento"]] }),
  Q(5, "Brás rezou, abençoou o menino,", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1.02], [d, 540, 820, 1.15]]), u = ease((t - 0.9) / 0.8);
    return rua(c, t, "ouro") + multiplica("#8a78a8", 0.25 * (1 - u)) + cam(c, feixe(560, -100, 430, 1240, 60, 260, 0.7 * u) + clarao(420, 960, 460 * u, 0.9) + mae(180, 1240, 2.4, t, { cara: "reza", pose: "ora", olhar: 0.6, ajoelha: 1 }) + filho(440, 1250, 3, t, { cara: [[0, "triste"], [1.6, "surpresa"]], cima: 0.4, olhar: 0.6, pose: "grita" }) + bras(900, 1250, 2.6, t, { dir: -1, cara: "reza", olhar: 0.5, cima: -0.2, pose: [[0, "ora"], [1, "estende"]] }));
  }, { som: [[0.9, "coro"]] }),
  Q(5, "e o menino voltou a respirar!", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.08], [d, 540, 840, 1]]), v = Math.max(0, t - 0.25), y = 700 - 620 * v + 900 * v * v;
    return rua(c, t, "dia") + cam(c, raios(540, 820, 760, t, 18, 0.35) + mae(180, 1240, 2.5, t, { cara: "riso", olhar: 0.6, pose: "alegria" }) + bras(880, 1240, 2.6, t, { dir: -1, cara: "riso", olhar: 0.5, pose: "abre" }) + filho(520, 1260 + salto(t, 0.9, 130, 0.7), 3.3, t, { cara: "riso", pose: [[0, "abre"], [0.8, "alegria"]] }) + (t > 0.2 ? g(560 + 330 * v, y, 0.75, espinha(1, 540 * v)) : "") + faiscas(520, 900, t, 0.8, 16, 420));
  }, { tr: "luz", som: [[0.2, "estouro"], [1, "risada"]] }),
  Q(6, "Por isso, no dia dele,", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.1], [d, 540, 800, 1.02]]);
    return igreja(c, t) + cam(c, altar(t) + clarao(540, 700, 520, 0.6) + padre(540, 1260, 3, t, { cara: "feliz", pose: [[0, "abre"], [0.7, "ergue"]], cima: 0.3 }) + g(540, lerp(900, 470, ease((t - 0.5) / 0.6)), 1 * ease(t / 0.4), cruzadas(t, ease((t - 0.7) / 0.5))));
  }, { tr: "funde" }),
  Q(6, "o padre põe as velas junto à garganta", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1], [d, 500, 880, 1.16]]), u = ease(t / 1);
    return igreja(c, t) + cam(c, padre(900, 1250, 2.9, t, { dir: -1, pose: "estende", cara: "feliz", olhar: 0.4 }) + P("idosa", 380, 1540, 4.2, t, { cara: [[0, "feliz"], [1, "reza"]], olhar: 0.4, pose: "ora" }) + g(lerp(760, 392, u), lerp(860, 1010, u), 1.3, cruzadas(t, u)));
  }),
  Q(6, "e pede a Deus que nos livre", (t, d) => {
    const c = chaves(t, [[0, 640, 800, 1.02], [d, 640, 740, 1.12]]);
    return igreja(c, t) + cam(c, feixe(560, -100, 560, 1300, 90, 330, 0.6) + raios(560, 300, 700, t, 18, 0.35) + padre(640, 1500, 4, t, { dir: -1, fala: 1, cima: [[0, 0], [0.7, 0.5]], olhar: 0.3, pose: "abre" }));
  }, { som: [[0.2, "coro"]] }),
  Q(6, "dos males da garganta e de toda doença.", (t, d) => {
    const c = chaves(t, [[0, 480, 860, 1.05], [d, 600, 860, 1.05]]);
    return colinas(c, t, "dia") + cam(c, multidao(t, [110, 330, 560, 780, 980], 1210, 2.1, ["mulher2", "menino2", "idoso", "menina", "homem"], (i) => ({ cara: "riso", fala: i % 2 ? 2 : 0, pose: i % 2 ? "alegria" : "abre" })) + g(lerp(200, 700, t / d), 700 + S(t * 3) * 40, 1.4, borboleta(t)));
  }, { som: [[0.1, "passaros"]] }),
  Q(7, "Não é mágica, e não dispensa o médico:", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1.02], [d, 540, 880, 1.14]]);
    return casaDentro(c, t) + cam(c, P("menino2", 340, 1300, 3.5, t, { olhar: 0.6, cima: 0.3, cara: "surpresa", fala: [[0, 0], [0.6, 2]] }) + P("mulher", 890, 1200, 2.7, t, { dir: -1, olhar: 0.5, cara: "feliz", pose: "estende", mao: `<rect x="-8" y="-6" width="76" height="16" rx="8" fill="#d9b98a"/>`, roupa: { tunica: "#ffffff", manto: "#ffffff", veu: 0, coque: 1, pele: 3, cabelo: "#1d120a", faixa: "#7fb8c9" } }) + g(890, 935, 2.7 / 2.4, `<path d="M-34 -4 Q-30 74 0 78 Q30 74 34 -4 M0 78 V112" stroke="#4b5a78" stroke-width="9" fill="none"/><circle cy="122" r="16" fill="#c3cad8" stroke="#4b5a78" stroke-width="6"/>`));
  }),
  Q(7, "é a Igreja rezando por você.", (t, d) => {
    const c = chaves(t, [[0, 540, 840, 1.12], [d, 540, 800, 1]]);
    return igreja(c, t) + cam(c, feixe(540, -100, 540, 1280, 90, 360, 0.7) + multidao(t, [130, 340, 740, 950], 1180, 2, ["homem2", "idosa", "mulher", "idoso"], () => ({ cara: "reza", pose: "ora" })) + P("menina", 540, 1270, 3, t, { cara: [[0, "reza"], [1.1, "riso"]], pose: "ora" }) + faiscas(540, 600, t, 0.4, 14, 520));
  }, { som: [[0, "coro"]] }),
  { f: 8, ...fecho((t, d) => colinas([540, 820, 1.05], t, "ouro") + raios(540, 760, 900, t, 20, 0.4) + bras(540, 1430, 3.3, t, { cara: "feliz", pose: "acena" }), "A história de cada santo no app."), t: "São Brás, rogai por nós!" },
];
