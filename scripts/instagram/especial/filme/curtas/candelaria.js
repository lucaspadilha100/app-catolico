// inclui: pecas.js
const TITULO = "A bênção das velas";
const Q = (f, t, d, o = {}) => ({ f, t, d, ...o });
const templo2 = (c, t) => ret("#7a4a2a") + cam(c, `<rect x="-600" y="-500" width="2300" height="1650" fill="#c98f4f"/><path d="M250 1140 V360 Q540 120 830 360 V1140Z" fill="#8f2f45"/>${vezes(6, (i) => `<path d="M${300 + i * 96} 1140 Q${n1(300 + i * 96 + S(t * 1.4 + i) * 10)} 700 ${300 + i * 96} ${n1(330 - Math.sin((i + 0.5) / 6 * PI) * 120)}" stroke="#fff" stroke-opacity=".12" stroke-width="16" fill="none"/>`)}<path d="M250 1140 V360 Q540 120 830 360 V1140" fill="none" stroke="${OURO}" stroke-width="26"/>`, 0.65) + cam(c, vezes(4, (i) => g([-140, 130, 950, 1220][i], 1140, 1, `<rect x="-52" y="-1300" width="104" height="1300" fill="#f3e2bb"/><rect x="14" y="-1300" width="38" height="1300" fill="#000" opacity=".09"/><rect x="-74" y="-46" width="148" height="50" rx="8" fill="${OURO}"/>`)), 0.85) + cam(c, `<rect x="-600" y="1120" width="2300" height="1300" fill="#e6cf9f"/>${vezes(8, (i) => `<path d="M${-500 + i * 300} 1120 L${-1000 + i * 440} 2400" stroke="#cfb27a" stroke-width="8"/>`)}<path d="M-600 1230 H1700 M-600 1400 H1700" stroke="#cfb27a" stroke-width="8"/>` + [60, 1020].map((x) => g(x, 1130, 1.1, `<path d="M0 0 V-250 M-44 0 H44" stroke="#c9983e" stroke-width="18" stroke-linecap="round"/><path d="M-50 -270 H50 L36 -240 H-36Z" fill="#e0b04a"/>${g(0, -270, 1.1, chama(t + x))}`)).join(""));
const rolinha = (t, k = 0) => `<g transform="translate(0 ${n1(-Math.abs(S(t * 5 + k)) * 14)})"><path d="M-70 -30 Q-120 -46 -134 -20 Q-100 -4 -60 -4Z" fill="#c9bfae"/><path d="M-76 -22 Q-30 -104 40 -66 Q70 -34 30 4 Q-30 24 -76 -22Z" fill="#efe6d6"/><path d="M-50 -26 Q-10 -66 24 -30 Q-6 6 -50 -26Z" fill="#d3c6b2"/>${g(48, -76, 1, `<circle r="33" fill="#efe6d6"/><circle cx="10" cy="-6" r="7" fill="${TINTA}"/><circle cx="12" cy="-8" r="2.500" fill="#fff"/><path d="M28 -4 l24 8 l-24 9Z" fill="#e59a2e"/><circle cx="-2" cy="12" r="8" fill="#f0a0a0" opacity=".5"/>`, S(t * 4 + k) * 9)}<path d="M-10 6 V26 M10 4 V24" stroke="#d9763a" stroke-width="7" stroke-linecap="round"/></g>`;
const maria = (x, y, s, t, o = {}) => P("maria", x, y, s, t, { k: 2.3, ...o });
const jose = (x, y, s, t, o = {}) => P("jose", x, y, s, t, { k: 4, ...o });
const simeao = (x, y, s, t, o = {}) => P("simeao", x, y, s, t, { k: 6.1, ...o });
const BEBE = { santo: 1, acordado: 1 };
const velinha = (t, acesa = 1, L = 120) => g(0, 34, 1, cirio(t, L, acesa));
const comVela = (p, x, y, s, t, o = {}) => P(p, x, y, s, t, { pose: "lampada", mao: velinha(t + (o.k ?? 1), o.acesa ?? 1), ...o });
const branco = (x, y, s, t, o = {}) => casula(ALVO, x, y, s, t, o);
const cesta = (t, ac) => cesto([-60, -30, 0, 30, 60].map((x, i) => g(x, -10 + (i % 2) * 6, 0.8, cirio(t + i, 150, ac), (i - 2) * 6)).join(""), 1);

const planos = [
  { f: 0, t: "Por que a Igreja benze velas hoje?", limpo: 1, som: [[0.2, "passos"]], d: abertura("Por que a Igreja", "benze velas?", (t, d) => {
    const c = chaves(t, [[0, 540, 940, 1], [d, 540, 980, 1.07]]);
    return igreja(c, t) + multiplica("#8a78a8", 0.4) + cam(c, altar(t) + clarao(600, 980, 760, 0.8) + branco(lerp(120, 340, sai(t / 0.8)), 1500, 2.4, t, { cara: "feliz", pose: "lampada", mao: g(0, 44, 1, cirio(t, 74)), olhar: 0.5 }) + P("menino", 850, 1520, 2.8, t, { dir: -1, cara: [[0, "feliz"], [0.8, "surpresa"]], olhar: 0.7, cima: 0.3, pose: [[0, "parado"], [0.8, "maos"]], k: 5 }));
  }, "Você sabia? Em desenho") },
  Q(1, "Quarenta dias depois do Natal,", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.02], [d, 540, 820, 1.14]]), n = Math.min(40, Math.floor(1 + 41 * ease(t / (d * 0.7))));
    return casaDentro(c, t) + cam(c, P("menina", 250, 1290, 3, t, { olhar: 0.7, cima: 0.4, cara: "surpresa", pose: "aponta" }) + g(700, 640, 1.35, folhinha(n, n < 8 ? "NATAL" : "DIAS", n < 40 ? "#2f6fb0" : "#c9983e", 1, S(t * 14) * 3 * (n < 40 ? 1 : 0))) + (n >= 40 ? faiscas(700, 640, t, d * 0.68, 16, 380) : ""));
  }, { som: [[0.1, "vento"]] }),
  Q(1, "é a festa da Apresentação do Senhor.", (t, d) => {
    const c = chaves(t, [[0, 480, 800, 1], [d, 600, 800, 1.1]]), x = lerp(60, 420, t / d);
    return templo(c, t) + cam(c, clarao(x + 40, 900, 420, 0.6) + jose(x + 250, 1210, 2.1, t, { anda: "anda", olhar: 0.3, pose: "maos" }) + maria(x, 1225, 2.1, t, { anda: "anda", pose: "carrega", colo: BEBE, olhar: 0.3, cima: -0.4 }) + g(180 + t * 260, 560 - t * 60, 0.8, ave(t)) + g(90 + t * 250, 640 - t * 40, 0.65, ave(t, "#fff", 2)));
  }, { som: [[0, "passos"]] }),
  Q(2, "Maria e José levaram o Menino Jesus ao templo,", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.02], [d, 540, 840, 1.16]]);
    return templo2(c, t) + cam(c, clarao(420, 980, 460, 0.8) + jose(810, 1240, 2.6, t, { dir: -1, olhar: 0.5, cara: "feliz", pose: "maos", mao: g(-44, 4, 0.66, cesto(g(-30, -34, 0.6, rolinha(t)) + g(40, -34, 0.6, rolinha(t, 2)))) }) + maria(lerp(120, 290, sai(t / 1)), 1270, 2.9, t, { anda: t < 0.9 ? "anda" : 0, pose: "carrega", colo: BEBE, cara: "riso", olhar: 0.3, cima: [[0, 0], [1.2, -0.5]] }));
  }, { tr: "funde" }),
  Q(2, "e ali Simeão esperava pelo Salvador.", (t, d) => {
    const c = chaves(t, [[0, 640, 820, 1], [d, 500, 800, 1.14]]);
    return templo2(c, t) + cam(c, feixe(560, -200, 540, 1300, 70, 330, 0.6) + simeao(540, 1480, 3.3, t, { cara: [[0, "reza"], [1.1, "surpresa"], [1.7, "riso"]], pose: [[0, "ora"], [1.3, "alegria"]], olhar: [[0, 0], [1, 0], [1.4, -0.7]] }));
  }, { som: [[1.1, "coro"]] }),
  Q(3, "Ele tomou o Menino nos braços", (t, d) => {
    const c = chaves(t, [[0, 540, 840, 1], [d, 560, 860, 1.12]]), u = ease((t - 0.4) / 0.8);
    return templo2(c, t) + cam(c, clarao(lerp(300, 720, u), 980, 520, 0.85) + maria(290, 1240, 2.6, t, { pose: u < 0.5 ? "carrega" : "ora", colo: u < 0.02 ? BEBE : undefined, cara: "feliz", olhar: 0.6 }) + simeao(760, 1250, 2.8, t, { dir: -1, pose: [[0, "oferece"], [1, "carrega"]], cara: "riso", olhar: 0.4, cima: -0.4, colo: u > 0.98 ? BEBE : undefined }) + (u >= 0.02 && u <= 0.98 ? g(lerp(318, 730, u), lerp(948, 938, u) - 90 * S(u * PI), 3, nenem(t, { ...BEBE, manta: "#ffe3a3" }), -6) : ""));
  }),
  Q(3, "e o chamou de luz para todos os povos.", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.1], [d, 540, 830, 1]]), u = ease(t / 1.1);
    return templo2(c, t) + cam(c, clarao(540, 960, 1000 * u, 1) + raios(540, 960, 1300 * u, t, 30, 0.55) + multidao(t, [70, 235, 850, 1010], 1180, 2, ["mulher2", "homem2", "mago3", "mulher"], (i) => ({ dir: i < 2 ? 1 : -1, olhar: 0.7, cara: [[0, "surpresa"], [0.9, "riso"]], pose: "maos", roupa: i === 2 ? { coroa: 0 } : {} })) + simeao(540, 1330, 3, t, { pose: "carrega", colo: BEBE, fala: 1, cima: [[0, 0], [0.8, 0.5]] }));
  }, { tr: "luz", som: [[0, "coro"]] }),
  Q(4, "Por isso, neste dia, o padre benze as velas", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1], [d, 520, 860, 1.14]]), a = ease((t - 1.2) / 0.5);
    return igreja(c, t) + cam(c, branco(680, 1210, 2.7, t, { dir: -1, olhar: 0.4, cima: -0.3, pose: [[0, "abre"], [0.9, "estende"]], fala: 1 }) + g(330, 1150, 1, mesa(210) + g(0, -80, 1.25, cesta(t, 0))) + clarao(330, 960, 420 * a, 0.9));
  }, { tr: "funde", som: [[1.2, "vento"]] }),
  Q(4, "e o povo entra na igreja com elas acesas.", (t, d) => {
    const x = lerp(70, 190, t / d), c = chaves(t, [[0, 540, 820, 1], [d, 620, 820, 1.04]]);
    return adro(c, t, "madrugada", 860, 0.95, { noite: 1 }) + multiplica("#7a78b8", 0.35) + cam(c, clarao(860, 1040, 420, 0.8) + [["mulher", -60], ["homem2", 230], ["mulher2", 520]].map(([p, a], i) => P(p, a + x, 1220, 1.9, t, { k: i * 1.7 + 1, anda: "anda", olhar: 0.5, cara: "feliz", pose: "lampada" })).join("") + [-60, 230, 520].map((a, i) => g(a + x + 180, 990 - Math.abs(S(t * 8.5 + i)) * 16, 1.7, cirio(t + i, 100)) + `<circle cx="${n1(a + x + 178)}" cy="${n1(950 - Math.abs(S(t * 8.5 + i)) * 16)}" r="28" fill="${PELE[[0, 2, 4][i]]}"/>`).join("") + P("menina", 790 + x, 1240, 2, t, { anda: "anda", olhar: -0.5, cima: 0.4, cara: "riso", k: 7 }));
  }, { som: [[0, "passos"]] }),
  Q(5, "Cada chama lembra que Jesus é a luz do mundo!", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.02], [d, 540, 820, 1.12]]), u = ease((t - 0.7) / 1);
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 80, 900), 0.12) + op(u, cam(c, ceu("ouro"), 0.08)) + cam(c, vezes(9, (i) => g(-60 + i * 150, 1240 + (i % 2) * 40, 1.5, cirio(t + i, 150))) + op(1, clarao(540, 800, 1000 * u, 1) + raios(540, 800, 1300 * u, t, 30, 0.5)) + op(u, P("jesus", 540, 1390, 3, t, { cara: "feliz", pose: "abre" })) + vezes(9, (i) => g(-120 + i * 170, 1370 + (i % 2) * 40, 1.8, cirio(t + i * 2, 140))));
  }, { tr: "luz", som: [[0.7, "coro"]] }),
  Q(6, "A vela benta não é amuleto:", (t, d) => {
    const c = chaves(t, [[0, 560, 860, 1.02], [d, 500, 880, 1.14]]);
    return casaDentro(c, t) + cam(c, P("menino2", 800, 1280, 3.1, t, { dir: -1, cara: [[0, "feliz"], [0.9, "surpresa"]], olhar: 0.6, cima: 0.3, pose: "parado" }) + P("idosa", 340, 1250, 2.8, t, { pose: [[0, "lampada"]], mao: velinha(t, 0, 130), cara: "feliz", inclina: S(t * 5) * 9, olhar: 0.5, fala: 1 }));
  }),
  Q(6, "em casa, ela é um sinal de Cristo e da nossa fé.", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.14], [d, 540, 820, 1]]);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 820, 640, 0.9) + g(540, 1130, 1, mesa(200) + g(-110, -24, 1.2, vela(t)) + g(110, -24, 1.2, vela(t + 2)) + g(0, -20, 0.62, crucifixo(1, t, { halo: 0, placa: 0 }))) + P("homem", 150, 1240, 2.05, t, { olhar: 0.5, cara: "reza", pose: "ora", k: 2 }) + P("mulher", 930, 1240, 2.4, t, { dir: -1, olhar: 0.5, cara: "reza", pose: "ora", k: 4 }) + P("menina", 330, 1290, 2.2, t, { olhar: 0.5, cima: 0.4, cara: [[0, "feliz"], [1.4, "reza"]], pose: "ora", k: 5 }));
  }, { tr: "funde" }),
  Q(7, "Veja se a sua paróquia tem a bênção hoje", (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1], [d, 540, 820, 1.16]]);
    return adro(c, t, "tarde", 540, 1.05) + cam(c, clarao(540, 1030, 420, 0.9) + P("mulher2", 230, 1240, 2.2, t, { pose: [[0, "parado"], [0.5, "acena"]], cara: "riso", olhar: 0.3 }) + P("menino", 420, 1270, 2.3, t, { cara: "riso", olhar: 0.4, cima: 0.4, pose: [[0, "maos"], [1, "aponta"]], k: 3 }) + P("homem", 870, 1240, 2.2, t, { dir: -1, cara: "feliz", olhar: 0.4, k: 6 }));
  }, { tr: "desliza", som: [[0.2, "passaros"]] }),
  Q(7, "e vá com a sua família!", (t, d) => {
    const x = lerp(-60, 260, t / d), c = [x + 280, 840, 1.1];
    return adro(c, t, "tarde", 980, 1) + cam(c, P("mulher", x - 40, 1220, 2.2, t, { anda: "anda", olhar: 0.4, cara: "riso", k: 1 }) + P("menina2", x + 215, 1250, 2.2, t, { anda: "corre", cara: "riso", olhar: 0.4, k: 3 }) + P("idoso", x + 480, 1220, 2.1, t, { anda: "anda", cara: "riso", olhar: -0.2, k: 5 }));
  }, { som: [[0, "passos"], [0.5, "risada"]] }),
  { f: 8, ...fecho((t, d) => templo2([540, 800, 1.08], t) + clarao(540, 960, 900, 0.95) + raios(540, 960, 1200, t, 28, 0.5) + simeao(540, 1440, 3.2, t, { pose: "carrega", colo: BEBE, cara: "riso" }), "Missas perto de você no app."), t: "Jesus, nossa luz, brilhai em nossa casa!" },
];
