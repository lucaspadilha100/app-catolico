// inclui: sexta1-dia.js
const HERODES = { tunica: "#d98a3a", manto: "#4a7a5a", faixa: OURO, pele: 0, cabelo: "#5a3a22", barba: 1, coroa: 1 };
const herodes = (x, y, s, t, o = {}) => P("rei", x, y, s, t, { k: 2.2, cara: "sereno", ...o, roupa: HERODES });
// a roupa branca, resplandecente
const alvo = (x, y, s, t, o = {}) => J(x, y, s, t, { pose: "amarrado", mao: CORDA, ...o, roupa: { tunica: "#ffffff", manto: "#fbf7ff", faixa: "#e6dff2" } });
const corte = (c, t, dentro) => palacio(c, t) + `<rect x="-1200" y="0" width="1" height="1" fill="none"/>` + cam(c, `<rect x="-1200" y="1120" width="640" height="1300" fill="#8f6aa8"/><rect x="1690" y="1120" width="700" height="1300" fill="#8f6aa8"/>` + dentro);

const planos = [
  S1(100, 100, "Lc 23,7", "Soube então que Jesus era da região governada por Herodes.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return sala(c, t, "madrugada", { vista: "dia" }) + cam(c, cadeira(860, 1200, 2) + pilatos(840, 1210, 2.2, t, { dir: -1, pose: "queixo", cara: [[0, "serio"], [1.2, "surpresa"]], olhar: 0.7 }) + centuriao(400, 1220, 2.2, t, { pose: [[0, "maos"], [0.4, "leva"]], fala: [[0, 1], [2, 0]], olhar: 0.7 }) + sold(0, 90, 1210, 2, t, { olhar: 0.6 }));
  }, { tr: "funde" }),
  S1(101, 100, "Lc 23,7", "Por isso o enviou a Herodes,", (t, d) => { const x = 380 + t * 130, c = [x + 130, 790, 1.04]; return viela(c, t, "dia") + cam(c, clarao(x + 160, 860, 460, 0.6) + chefe(1, x - 420, 1180, 1.75, t, { anda: "anda", olhar: 0.6 }) + sold(0, x + 460, 1190, 1.95, t, { anda: "anda", olhar: 0.4 }) + preso(x + 160, 1210, 2.15, t, { anda: "anda", olhar: 0.5 }) + sold(1, x - 150, 1200, 1.95, t, { anda: "anda", olhar: 0.5 }) + chora(9, x + 760, 1120, 1.5, t, { dir: -1 })); }, { som: [[0.1, "passos"], [0.8, "passos"]] }),
  S1(102, 100, "Lc 23,7", "que naqueles dias também estava em Jerusalém.", (t, d) => {
    const u = ease(t / d), c = [540, lerp(700, 800, u), lerp(1.12, 1.02, u)];
    return corte(c, t, g(540, 1150, 2.1, trono) + herodes(540, 1120, 2.1, t, { pose: [[0, "maos"], [1.4, "noPeito"]], cara: [[0, "sereno"], [1.4, "surpresa"]], olhar: [[0, 0], [1.5, -0.6]] }) + sold(1, 120, 1190, 1.9, t, { olhar: 0.4, pose: "cruzados" }) + sold(2, 960, 1190, 1.9, t, { dir: -1, olhar: 0.4, pose: "cruzados" }) + chefe(3, -200, 1200, 1.9, t, { olhar: 0.6 }) + chefe(1, 1290, 1200, 1.9, t, { dir: -1, olhar: 0.6 }));
  }, { tr: "funde", pausa: 0.5 }),
  S1(103, 103, "Lc 23,9", "Herodes fez muitas perguntas,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), x = lerp(230, 330, ease(t / d));
    return corte(c, t, clarao(790, 800, 520, 0.7) + preso(800, 1230, 2.3, t, { dir: -1, olhar: 0.2, cima: -0.3 }) + herodes(x, 1230, 2.3, t, { pose: [[0, "maos"], [0.7, "queixo"], [1.8, "leva"]], fala: 1, cara: [[0, "feliz"], [1.1, "surpresa"], [2.1, "serio"]], olhar: 0.7 }) + chefe(2, 1090, 1220, 2, t, { dir: -1, pose: "leva", fala: 1, olhar: 0.7 }) + chefe(0, 1320, 1220, 2, t, { dir: -1, pose: "cruzados", olhar: 0.7 }) + sold(1, -40, 1210, 1.9, t, { olhar: 0.6 }));
  }, { tr: "funde" }),
  S1(104, 103, "Lc 23,9", "mas Jesus não respondeu nada.", (t, d) => palacio([540, 720, 1.4], t) + multiplica("#6a5a90", 0.45) + clarao(540, 760, 860, 0.9) + preso(540, 1480, lerp(3.1, 3.35, ease(t / d)), t, { olhar: 0, cima: [[0, 0], [0.8, -0.4]], cara: "sereno" }) + poeira(t, 18), { pausa: 1, som: [[0.5, "vento"]] }),
  S1(105, 105, "Lc 23,11", "Herodes e os seus soldados trataram Jesus", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return corte(c, t, herodes(540, 1230, 2.3, t, { pose: "cruzados", cara: "bravo", fala: [[0, 0], [1, 1]], olhar: 0.5 }) + [[0, 180, 1], [2, 880, -1], [1, -60, 1], [4, 1130, -1]].map(([i, x, l]) => sold(i, x, 1225, 2, t, { dir: l, pose: "maos", olhar: 0.6 })).join(""));
  }, { tr: "funde" }),
  S1(106, 105, "Lc 23,11", "com desprezo e zombaram dele.", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return ret("#5a3a70") + clarao(540, 760, 900, 0.7) + `<rect x="-900" y="1150" width="2900" height="1300" fill="#3f2a52"/>` + cam(c, op(0.6, vulto([[-150, 1, "apontaAlto"], [90, 1, "aponta"], [980, -1, "aponta"], [1230, -1, "apontaAlto"]].map(([x, l, p], i) => sold(i, x, 1210, 2.2, t, { dir: l, pose: p })).join(""), "#2a1838")) + feixe(540, -200, 540, 1240, 80, 320, 0.45) + jesusVulto(540, 1235, 2.15, t, { pose: "amarrado", inclina: 0 }));
  }, { som: [[0.4, "sombra"]] }),
  S1(107, 107, "Lc 23,11", "Herodes mandou vesti-lo com uma roupa branca", (t, d) => {
    const u = ease((t - 0.2) / 1.1), c = zum(t, d, 1.02, 1.1);
    return corte(c, t, clarao(540, 800, 620, 0.6 + 0.3 * u) + sold(1, 190, 1220, 2.05, t, { pose: "leva", olhar: 0.7 }) + sold(2, 900, 1220, 2.05, t, { dir: -1, pose: "leva", olhar: 0.7 }) + (u < 0.97 ? preso(540, 1230, 2.35, t, { olhar: 0, cara: "reza" }) + op(0.4 + 0.6 * u, g(540, lerp(480, 960, u), lerp(1.4, 1.9, u), pano15("#ffffff", "#d9d2ea", 1, t))) : alvo(540, 1230, 2.35, t, { olhar: 0, cara: "sereno" })));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  S1(108, 107, "Lc 23,11", "e o enviou de volta a Pilatos.", (t, d) => { const x = 700 - t * 120, c = [x, 790, 1.04]; return viela(c, t, "dia") + cam(c, clarao(x, 840, 560, 0.95) + sold(0, x - 300, 1190, 1.95, t, { dir: -1, anda: "anda" }) + alvo(x, 1215, 2.2, t, { dir: -1, anda: "anda", olhar: 0.4 }) + sold(1, x + 310, 1200, 1.95, t, { dir: -1, anda: "anda" }) + chora(1, x - 760, 1130, 1.6, t) + chora(8, x - 640, 1150, 1.5, t)); }, { pausa: 0.6, som: [[0.1, "passos"], [0.9, "passos"]] }),
];
