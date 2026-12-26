// inclui: pecas.js
const TITULO = "De onde vêm as cinzas?";
const Q = (f, t, d, o = {}) => ({ f, t, d, ...o });
const seca = (s, r) => palma(s, r).replaceAll("#5fae5a", "#cfae66").replaceAll("#4f9a55", "#b8924c").replaceAll("#3d7f46", "#8f6c34");
const ramo = (u, s, r) => u <= 0 ? palma(s, r) : u >= 1 ? seca(s, r) : palma(s, r) + `<g opacity="${n1(u * 10) / 10}">${seca(s, r)}</g>`;
const bacia = (s, dentro = "") => g(0, 0, s, `<ellipse cy="6" rx="150" ry="18" fill="#000" fill-opacity=".16"/><path d="M-70 0 L-50 -40 H50 L70 0Z" fill="#8a7a6a"/>${dentro}<path d="M-180 -140 H180 Q168 -34 0 -28 Q-168 -34 -180 -140Z" fill="#b08a4a"/><path d="M-180 -140 H180 Q178 -118 172 -104 H-172 Q-178 -118 -180 -140Z" fill="${OURO}"/>`);
const cinza = (s = 1) => g(0, 0, s, `<path d="M-150 -138 Q-90 -196 -20 -206 Q70 -204 150 -138Z" fill="#7d7680"/><path d="M-96 -156 q40 -30 84 -30 M10 -176 q50 4 84 26" stroke="#9b949e" stroke-width="10" fill="none" stroke-linecap="round"/>`);
const fumaca = (x, y, t, n = 5) => vezes(n, (i) => { const v = (t * 0.45 + i / n) % 1; return `<circle cx="${n1(x + S(v * 6 + i) * 34)}" cy="${n1(y - v * 380)}" r="${n1(22 + v * 58)}" fill="#fff" opacity="${n1((0.32 * (1 - v)) * 100) / 100}"/>`; });
const ruaRamos = (c, t) => colinas(c, t, "dia") + cam(c, `<path d="M430 1130 H650 L980 2300 H100Z" fill="#e8d0a0"/>` + g(110, 1150, 0.95, igrejinha(t, 1)), 0.8);

const planos = [
  { f: 0, t: "De onde vêm as cinzas de amanhã?", limpo: 1, som: [[0.3, "vento"]], d: abertura("De onde vêm", "as cinzas?", (t, d) => {
    const c = chaves(t, [[0, 540, 960, 1], [d, 540, 1000, 1.08]]);
    return igreja(c, t) + multiplica("#b9a0d8", 0.4) + cam(c, clarao(540, 1150, 520, 0.8) + g(540, 1480, 1.35, bacia(1, cinza(1 + 0.02 * S(t * 4)))) + faiscas(540, 1230, t, 0.4, 12, 260) + P("menina", 170, 1490, 2.7, t, { cara: [[0, "feliz"], [0.5, "surpresa"]], olhar: 0.6, cima: -0.3, pose: "maos", k: 2 }) + P("menino", 915, 1490, 2.7, t, { dir: -1, cara: "surpresa", olhar: 0.6, cima: -0.3, pose: [[0, "maos"], [0.8, "procura"]], k: 5 }));
  }, "Você sabia? Em desenho") },
  Q(1, "Elas já foram verdes!", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1], [d, 540, 780, 1.1]]);
    return colinas(c, t, "dia") + cam(c, raios(540, 760, 1100, t, 26, 0.4) + clarao(540, 760, 700, 0.9) + [-52, -26, 0, 26, 52].map((r, i) => g(540 + r * 1.2, 1130, 1, palma(2.1 * pop(t, 0.12 + i * 0.09, 0.5), r + S(t * 3 + i) * 4))).join("") + faiscas(540, 780, t, 0.3, 16, 460));
  }, { tr: "luz", som: [[0.2, "estouro"], [0.5, "passaros"]] }),
  Q(1, "Lembra dos ramos do Domingo de Ramos?", (t, d) => {
    const c = chaves(t, [[0, 460, 820, 1.04], [d, 620, 820, 1.04]]);
    return ruaRamos(c, t) + cam(c, [["mulher", 110, 2], ["menino", 390, 2.4], ["idoso", 680, 2], ["menina2", 970, 2.4]].map(([p, x, s], i) => P(p, x, 1230 + (i % 2) * 20, s, t, { k: i * 1.7 + 1, cara: "riso", olhar: S(t * 2 + i) * 0.4, cima: 0.3, pose: "apontaAlto", mao: palma(1.15, -16 + S(t * 5 + i) * 14) })).join(""));
  }, { som: [[0.2, "coro"]] }),
  Q(2, "Nesse dia, o povo canta para Jesus.", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1], [d, 540, 800, 1.1]]);
    return igreja(c, t) + cam(c, raios(540, 700, 1000, t, 24, 0.4) + g(545, 960, 0.95, crucifixo(1, t, { placa: 1 })) + [["menina", 230, 2.4], ["idosa", 410, 1.8], ["menino2", 690, 2.3], ["mulher2", 860, 1.8]].map(([p, x, s], i) => P(p, x, 1260, s, t, { k: i * 1.7 + 1, fala: 1, cima: 0.5, olhar: -0.3, dir: i < 2 ? -1 : 1, pose: i % 3 ? "peito" : "apontaAlto", mao: i % 3 ? "" : palma(1.1, -14 + S(t * 5 + i) * 12) })).join(""));
  }, { som: [[0, "coro"]] }),
  Q(3, "Muita gente guarda o ramo em casa,", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1], [d, 600, 780, 1.14]]), u = ease((t - 0.5) / 0.7);
    return casaDentro(c, t) + cam(c, clarao(660, 560, 420, 0.8) + `<path d="M660 430 V690 M580 510 H740" stroke="#8a5a34" stroke-width="28" stroke-linecap="round"/>` + g(lerp(560, 650, u), lerp(860, 720, u), 1, palma(1.35, lerp(20, 30, u) + S(t * 3) * 3)) + P("idosa", 350, 1250, 2.6, t, { cima: 0.4, olhar: 0.6, cara: "feliz", pose: [[0, "carrega"], [0.5, "estende"], [1.5, "ora"]], k: 2 }) + P("menina", 860, 1290, 2.6, t, { dir: -1, cima: 0.6, olhar: 0.5, cara: "riso", pose: "maos", k: 5 }));
  }, { tr: "funde" }),
  Q(3, "e, com o tempo, ele seca.", (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1.05], [d, 540, 740, 1.2]]), u = ease((t - 0.2) / (d - 0.5)), n = Math.min(3, Math.floor((t / d) * 4));
    return casaDentro(c, t) + cam(c, clarao(500, 660, 560, 0.75) + `<path d="M500 420 V900 M350 570 H650" stroke="#8a5a34" stroke-width="42" stroke-linecap="round"/>` + g(470, 960, 1, ramo(u, 2, 22 + u * 10 + S(t * 2) * 2)) + (u > 0.5 ? vezes(4, (i) => { const v = ((t + i * 0.3) * 0.6) % 1; return `<path d="M0 0 q16 -10 34 0 q-16 12 -34 0" fill="#c9a45a" transform="translate(${n1(520 + i * 46 + S(v * 8) * 26)} ${n1(720 + v * 420)}) rotate(${n1(v * 300)})" opacity="${n1(1 - v)}"/>`; }) : "") + g(840, 1030, 0.72, folhinha("", ["MAIO", "AGOSTO", "NOVEMBRO", "FEVEREIRO"][n], "#2f6fb0", 1, S(t * 9) * 3)));
  }, { som: [[0.2, "vento"]] }),
  Q(4, "Os ramos do ano passado são queimados", (t, d) => {
    const c = chaves(t, [[0, 540, 840, 1], [d, 560, 880, 1.14]]), u = ease((t - 0.7) / 0.5);
    return adro(c, t, "tarde", 860, 0.8) + cam(c, clarao(600, 1010, 480 * (0.4 + 0.6 * u), 0.9) + casula(ROXO, 220, 1240, 2.5, t, { olhar: 0.6, cima: -0.4, cara: "feliz", pose: [[0, "estende"], [0.75, "maos"]] }) + (t < 0.75 ? g(lerp(420, 560, ease(t / 0.7)), lerp(980, 1030, ease(t / 0.7)), 1, seca(1.1, 40)) : "") + fumaca(620, 960, t) + g(620, 1260, 1.15, bacia(1, [-46, 0, 46].map((x, i) => g(x, -120, 1, seca(0.75, x * 0.7))).join("") + [-70, 0, 70].map((x, i) => g(x, -138, (1.5 + (i === 1 ? 0.6 : 0)) * u, chama(t + i))).join(""))));
  }, { tr: "desliza", som: [[0.7, "vento"]] }),
  Q(4, "e viram a cinza que a Igreja abençoa.", (t, d) => {
    const c = chaves(t, [[0, 540, 840, 1], [d, 540, 900, 1.16]]);
    return igreja(c, t) + multiplica("#b9a0d8", 0.3) + cam(c, feixe(560, -200, 560, 1200, 70, 330, 0.7) + clarao(600, 1000, 460, 0.8) + casula(ROXO, 280, 1240, 2.7, t, { olhar: 0.5, cima: -0.3, cara: "reza", pose: [[0, "maos"], [0.4, "estende"]] }) + g(700, 1260, 1.25, bacia(1, cinza())) + faiscas(700, 1010, t, 0.7, 14, 260));
  }, { som: [[0.4, "coro"]] }),
  Q(5, "Amanhã, ela será posta sobre nós", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1], [d, 560, 780, 1.2]]), o = { olhar: 0, cima: -0.2, cara: "reza", pose: "ora", k: 3 };
    return igreja(c, t) + multiplica("#b9a0d8", 0.3) + cam(c, clarao(620, 780, 560, 0.7) + P("idoso", 660, 1240, 2.5, t, o) + (t > 0.95 ? naTesta("idoso", 660, 1240, 2.5, t, o, cruzCinza) : "") + casula(ROXO, 250, 1240, 2.7, t, { olhar: 0.6, cara: "feliz", pose: [[0, "maos"], [0.4, "aponta"], [1.5, "maos"]] }) + P("mulher", 960, 1230, 2.2, t, { dir: -1, cara: "reza", pose: "ora", k: 6 }));
  }, { tr: "funde", som: [[0, "passos"]] }),
  Q(5, "para lembrar que somos pequenos", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.5], [d, 540, 760, 1]]);
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t), 0.15) + cam(c, monte(1160, 20, 1, "#3d3a68") + clarao(540, 1060, 320, 0.6) + P("homem2", 460, 1200, 1.25, t, { cima: 0.7, cara: "surpresa", pose: "peito", olhar: 0.2 }) + P("menina", 610, 1205, 1.3, t, { cima: 0.7, cara: "surpresa", pose: "maos", olhar: -0.2, k: 4 }));
  }, { tr: "funde", som: [[0, "vento"]] }),
  Q(5, "e que precisamos da misericórdia de Deus.", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1], [d, 540, 820, 1.14]]);
    return colinas(c, t, "ouro") + cam(c, raios(540, 760, 1000, t, 24, 0.45) + clarao(540, 820, 640, 0.9) + P("jesus", 380, 1250, 2.8, t, { olhar: 0.5, cima: -0.2, cara: "feliz", pose: [[0, "abre"], [0.7, "estende"]] }) + P("homem2", lerp(960, 760, sai(t / 1)), 1250, 2.4, t, { dir: -1, anda: t < 0.9 ? "anda" : 0, olhar: 0.5, cima: 0.2, cara: [[0, "triste"], [1.1, "feliz"]], pose: t < 0.9 ? undefined : "peito" }) + coracao(640, 430 + S(t * 3) * 10, 1.3 * pop(t, 0.9, 0.5), t));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  Q(6, "O ramo da festa vira sinal de conversão:", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1], [d, 540, 780, 1.1]]), u = ease((t - 0.7) / 0.8);
    return cam(c, ceu("madrugada"), 0.08) + cam(c, clarao(830, 780, 420, 0.9) + clarao(300, 780, 420, 0.8) + raios(540, 760, 1200, t, 26, 0.25) + g(250, 1010, 1, palma(1.9, -4 + S(t * 3) * 4)) + op(cl((t - 0.3) / 0.4), `<path d="M430 780 H${n1(lerp(440, 610, u))}" stroke="#fff6d0" stroke-width="24" stroke-linecap="round"/><path d="M${n1(lerp(400, 570, u))} 735 L${n1(lerp(450, 620, u))} 780 L${n1(lerp(400, 570, u))} 825" stroke="#fff6d0" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`) + g(830, 780, 6 * pop(t, 0.9, 0.5), cruzCinza));
  }, { tr: "desliza", som: [[0.9, "estouro"]] }),
  Q(6, "é hora de voltar para Deus.", (t, d) => {
    const x = lerp(240, 560, t / d), c = chaves(t, [[0, 480, 820, 1.02], [d, 600, 820, 1.1]]);
    return adro(c, t, "ouro", 850, 1) + cam(c, clarao(850, 1040, 420, 0.9) + P("homem2", x, 1230, 2.4, t, { anda: "anda", olhar: 0.5, cara: "feliz", pose: undefined, k: 2 }));
  }, { som: [[0, "passos"], [0.6, "passaros"]] }),
  Q(7, "Procure a missa das Cinzas na sua paróquia", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1], [d, 540, 840, 1.12]]);
    return casaDentro(c, t) + cam(c, clarao(560, 640, 480, 0.8) + g(560, 620, 1.3 * pop(t, 0, 0.5), folhinha("10", "FEVEREIRO", ROXO, 1, S(t * 3) * 3)) + P("mulher", 200, 1250, 2.4, t, { fala: 1, olhar: 0.5, cima: 0.3, pose: "maos", k: 2 }) + P("menino2", 880, 1290, 2.7, t, { dir: -1, olhar: 0.5, cima: 0.5, cara: "riso", pose: "alegria", k: 5 }));
  }, { tr: "funde", som: [[0.1, "estouro"]] }),
  Q(7, "e leve a sua família!", (t, d) => {
    const x = lerp(-20, 200, t / d), c = [x + 340, 820, 1.02];
    return adro(c, t, "tarde", 860, 1) + cam(c, clarao(860, 1040, 420, 0.8) + [["idosa", 0, 2.1], ["homem2", 230, 2.2], ["menino2", 440, 2.5], ["mulher", 660, 2.1]].map(([p, dx, s], i) => P(p, x + dx, 1230 + (i % 2) * 18, s, t, { anda: i === 2 ? "corre" : "anda", cara: "riso", olhar: 0.4, k: i * 1.7 + 1 })).join(""));
  }, { som: [[0, "passos"], [0.8, "risada"]] }),
  { f: 8, ...fecho((t, d) => igreja([540, 820, 1.06], t) + multiplica("#b9a0d8", 0.35) + clarao(540, 800, 700, 0.8) + P("mulher2", 540, 1450, 3.4, t, { cara: "reza", pose: "ora" }), "A Quaresma, dia a dia, no app."), t: "Senhor, convertei o nosso coração!" },
];
