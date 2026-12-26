// inclui: pecas-quaresma.js
const TITULO = "O que é jejuar?";
const prato = (c = "", s = 1) => g(0, 0, s, `<ellipse cy="14" rx="190" ry="60" fill="#e4d8c4"/><ellipse rx="190" ry="58" fill="#fffaf2"/><ellipse rx="140" ry="40" fill="#f1e8da"/>${c}`);
const comida = `<path d="M-120 0 Q-110 -58 -46 -58 Q10 -56 8 2Z" fill="#fffdf6" stroke="#e4d8c4" stroke-width="5"/><path d="M-6 4 Q0 -46 58 -48 Q116 -40 116 4Z" fill="#7a3d24"/>${vezes(7, (i) => `<ellipse cx="${14 + (i % 4) * 26}" cy="${-12 - Math.floor(i / 4) * 18}" rx="11" ry="8" fill="#5a2a18"/>`)}<path d="M-20 -50 q-10 -46 34 -54 q10 40 -34 54Z M10 -50 q20 -40 58 -28 q-12 38 -58 28Z" fill="#6cbf5a"/>`;
const caneca = `<path d="M34 -40 q40 4 30 40 q-8 18 -34 16" stroke="#c9d8e8" stroke-width="13" fill="none"/><path d="M-40 -60 H40 L34 34 H-34Z" fill="#e8f0f8"/><ellipse cy="-60" rx="40" ry="11" fill="#8a5a34"/>`;
const relogio = (h, s) => g(0, 0, s, `<circle r="110" fill="#fffdf6" stroke="#8a5a34" stroke-width="16"/>${vezes(12, (i) => `<circle cx="${n1(S(i * PI / 6) * 84)}" cy="${n1(-C(i * PI / 6) * 84)}" r="6" fill="#8a5a34"/>`)}<path d="M0 0 L${n1(S(h * PI / 6) * 48)} ${n1(-C(h * PI / 6) * 48)}" stroke="${TINTA}" stroke-width="14" stroke-linecap="round"/><path d="M0 0 L${n1(S(h * 2 * PI) * 76)} ${n1(-C(h * 2 * PI) * 76)}" stroke="${RUBRO}" stroke-width="9" stroke-linecap="round"/>`);

const planos = [
  { f: 0, t: "Jejuar é passar o dia inteiro sem comer?", limpo: 1, som: [[0.4, "estouro"]], d: abertura("O que é", "jejuar?", (t, d) => {
    const c = zu(t, d, 1, 1.07, 540, 960);
    return casaDentro(c, t) + cam(c, clarao(540, 1100, 560, 0.7) + P("homem2", 540, 1500, 2.5, t, { cara: [[0, "surpresa"], [1.2, "triste"]], olhar: S(t * 3) * 0.5, cima: -0.2, pose: [[0, "maos"], [0.8, "peito"]] }) + g(540, 1500, 1.2, mesa(420)) + g(540, 1432, 1, prato()) + P("menina", 170, 1640, 2.4, t, { olhar: 0.6, cima: 0.3, cara: "surpresa", pose: "maos", k: 3 }));
  }, "Você sabia? Em desenho") },
  Q(1, "Não é bem assim!", (t, d) => {
    const c = zu(t, d, 1.05, 1.15, 540, 820);
    return capela(c, t, { semAltar: 1 }) + cam(c, clarao(540, 820, 560, 0.8) + casula(ROXO, 540, 1240, 2.7, t, { cara: "riso", fala: 1, olhar: S(t * 3) * 0.4, pose: "abre" }));
  }, { tr: "desliza", som: [[0.3, "risada"]] }),
  Q(2, "No jejum da Igreja, há uma refeição completa", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return casaDentro(c, t) + cam(c, clarao(540, 780, 620, 0.8) + g(880, 420, 0.9, relogio(12 + t * 0.02, 1)) + P("homem2", 300, 1130, 2.3, t, { cara: "riso", pose: "ora", olhar: 0.4 }) + P("mulher", 800, 1130, 2.3, t, { dir: -1, cara: "feliz", pose: "ora", olhar: 0.4, k: 4 }) + g(540, 1130, 1.2, mesa(420)) + g(540, 1068, 1.05 * pop(t, 0.2, 0.5), prato(comida)) + vezes(3, (i) => `<path d="M${n1(480 + i * 60 + S(t * 3 + i) * 8)} 930 q-24 -40 0 -80 t0 -80" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" opacity=".5"/>`));
  }, { tr: "luz", som: [[0.2, "estouro"]] }),
  Q(2, "e só um pouquinho de manhã e à noite.", (t, d) => {
    const c = zu(t, d, 1, 1.08, 540, 800), u = ease((t - d * 0.5) / 0.4);
    return casaDentro(c, t) + op(u, casaDentro(c, t, { noite: 1 })) + cam(c, clarao(540, 900, 520, 0.7) + g(270, 420, 0.95, relogio(lerp(7, 19, u), 1)) + P("mulher", 700, 1130, 2.4, t, { cara: "feliz", olhar: -0.5, cima: -0.3, pose: "maos" }) + g(540, 1130, 1.2, mesa(420)) + g(400, 1080, 0.62, prato(g(0, -20, 1.7, pao(1)))) + g(600, 1075, 1.1, caneca));
  }, { som: [[0.1, "passaros"], [1.4, "vento"]] }),
  Q(3, "Ele é pedido na Quarta-feira de Cinzas", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820), o = { k: 2, cara: "reza", pose: "ora" };
    return capela(c, t, { semAltar: 1 }) + cam(c, clarao(560, 800, 560, 0.8) + casula(ROXO, 270, 1240, 2.6, t, { olhar: 0.6, cara: "feliz", pose: [[0, "maos"], [0.3, "aponta"], [1.3, "maos"]] }) + P("mulher2", 730, 1245, 2.5, t, o) + (t > 0.8 ? naTesta("mulher2", 730, 1245, 2.5, t, o, cruzCinza) : ""));
  }, { tr: "funde", som: [[0.1, "coro"]] }),
  Q(3, "e na Sexta-feira Santa,", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 760);
    return cam(c, ceu("tarde"), 0.08) + multiplica("#7a5a8a", 0.35) + clarao(540, 620, 820, 0.9) + raios(540, 620, 1200, t, 24, 0.25) + cam(c, `<path d="M-900 2400 Q-200 1150 540 1130 Q1300 1150 2000 2400Z" fill="#5f4a5a"/>` + g(540, 1150, 1.25, crucifixo(1, t, {})));
  }, { som: [[0, "vento"]] }),
  Q(3, "dos dezoito aos cinquenta e nove anos.", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 800);
    return colinas(c, t, "dia") + cam(c, clarao(540, 700, 640, 0.8) + P("homem2", 280, 1240, 2.3, t, { cara: "riso", olhar: 0.4, pose: "maos", roupa: { tunica: "#4fa38c", manto: "#e8c46a", pele: 3, cabelo: "#3b2412" } }) + P("mulher", 545, 1250, 2.3, t, { cara: "feliz", pose: "peito", k: 3 }) + P("homem", 810, 1240, 2.3, t, { dir: -1, cara: "feliz", olhar: 0.4, pose: "maos", k: 5, roupa: { cabelo: "#8d8076" } }) + [[250, "18", 0.1], [830, "59", 0.9]].map(([x, n, q]) => g(x, 420 + S(t * 3 + x) * 8, 1.05 * pop(t, q, 0.45), `<circle r="108" fill="${ROXO}"/><circle r="108" fill="none" stroke="${OURO}" stroke-width="12"/>` + txt(0, 2, 112, n, "#fff"))).join("") + op(cl((t - 0.7) / 0.3), `<path d="M385 420 H695" stroke="${OURO}" stroke-width="14" stroke-dasharray="4 34" stroke-linecap="round"/>`));
  }, { tr: "luz", som: [[0.1, "estouro"], [0.9, "estouro"]] }),
  Q(4, "Quem está doente pode pedir dispensa.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return casaDentro(c, t) + cam(c, clarao(560, 860, 560, 0.8) + g(700, 1190, 1, cama(`<ellipse cx="190" cy="-76" rx="120" ry="40" fill="#fff"/>`)) + P("homem", 800, 1140, 2.1, t, { dir: -1, cara: "feliz", olhar: 0.5, pose: "peito", k: 2 }) + g(700, 1190, 1, `<path d="M-320 -66 H320 V30 H-320Z" fill="#7f9fd0"/><path d="M-320 -66 H320 V-40 H-320Z" fill="#fff"/>`) + P("padre", 270, 1245, 2.4, t, { fala: 1, cara: "feliz", olhar: 0.6, cima: -0.1, pose: "estende", k: 3, roupa: { estola: undefined, pele: 2, cabelo: "#2a1a10", tunica: "#3a3440", manto: "#3a3440", faixa: "#2a2430" } }) + g(270, 1245, 2.4, `<rect x="-15" y="-172" width="30" height="13" rx="4" fill="#fff"/>`));
  }, { tr: "desliza", som: [[0.2, "passos"]] }),
  Q(5, "Jejum não é dieta!", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 820), a = S(t * 5) * 5;
    return casaDentro(c, t) + cam(c, clarao(540, 700, 560, 0.7) + g(700, 640, 1.2, `<path d="M0 -150 V260" stroke="#8a5a34" stroke-width="22" stroke-linecap="round"/><path d="M-90 266 H90" stroke="#8a5a34" stroke-width="26" stroke-linecap="round"/>` + g(0, -140, 1, `<path d="M-200 0 H200" stroke="#c9a05a" stroke-width="18" stroke-linecap="round"/><path d="M-200 0 L-250 150 H-150Z M200 0 L150 150 H250Z" fill="none" stroke="#c9a05a" stroke-width="6"/><path d="M-260 150 H-140 Q-150 200 -200 200 Q-250 200 -260 150Z M140 150 H260 Q250 200 200 200 Q150 200 140 150Z" fill="#d9a94a"/>` + g(-200, 140, 1, pao(1)) + g(200, 146, 1, `<circle cx="-18" cy="-14" r="24" fill="#e2583e"/><circle cx="22" cy="-12" r="22" fill="#7fb04a"/>`), a)) + P("mulher2", 220, 1250, 2.4, t, { cara: "riso", olhar: 0.6, pose: "nega", k: 2 }));
  }, { som: [[0.2, "risada"]] }),
  Q(5, "É a fome que nos lembra: preciso de Deus.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 800);
    return cam(c, ceu("madrugada"), 0.08) + clarao(540, 280, 900, 1) + raios(540, 280, 1300, t, 26, 0.45) + cam(c, monte(1140, 22, 2, "#6a5088") + P("homem2", 540, 1300, 2.8, t, { cara: [[0, "triste"], [1.3, "feliz"]], cima: [[0, -0.4], [1.2, 0.7]], pose: [[0, "peito"], [1.4, "ora"]] }));
  }, { tr: "funde", som: [[1.2, "coro"]] }),
  Q(6, "Jesus ensinou: sem cara triste!", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 800);
    return colinas(c, t, "dia") + cam(c, clarao(400, 760, 560, 0.8) + P("jesus", 340, 1230, 2.6, t, { fala: 1, cara: "feliz", olhar: 0.6, pose: [[0, "maos"], [0.5, "estende"]] }) + P("andre", 790, 1240, 2.2, t, { dir: -1, cara: [[0, "triste"], [1.4, "riso"]], olhar: 0.6, cima: 0.2, pose: [[0, "maos"], [1.4, "peito"]], k: 4 }));
  }, { tr: "luz", som: [[0, "passaros"]] }),
  Q(6, "Lave o rosto: basta que o Pai saiba.", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 820);
    return casaDentro(c, t) + clarao(800, 480, 700, 1) + raios(800, 480, 1100, t, 24, 0.45) + cam(c, P("mulher", 480, 1240, 2.6, t, { cara: [[0, "reza"], [1, "riso"]], olhar: 0.3, cima: [[0, -0.2], [1, 0.4]], pose: [[0, "grita"], [1, "maos"]] }) + g(780, 1150, 1, `<path d="M-120 -40 H120 Q104 50 0 54 Q-104 50 -120 -40Z" fill="#5f9ab8"/><ellipse cy="-40" rx="120" ry="28" fill="#cfe9f7"/><path d="M-40 54 L-60 110 H60 L40 54Z" fill="#8a5a34"/>`) + respingo(560, 760, t, 0.1, 12, 200) + respingo(560, 760, t, 0.6, 10, 160));
  }, { som: [[0.1, "agua"], [0.6, "agua"]] }),
  Q(7, "E o que sobra vai para quem tem fome.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return colinas(c, t, "ouro") + cam(c, clarao(540, 880, 700, 0.8) + P("mulher2", 270, 1240, 2.4, t, { cara: "riso", olhar: 0.6, pose: "oferece", mao: g(26, 0, 0.6, prato(comida)) }) + P("idoso", 810, 1240, 2.3, t, { dir: -1, cara: [[0, "surpresa"], [0.8, "riso"]], olhar: 0.6, pose: "maos", k: 4 }) + coracao(560, 470 + S(t * 3) * 8, 1.15 * pop(t, 0.5, 0.45), t));
  }, { tr: "funde", som: [[0.5, "estouro"]] }),
  Q(8, "Nesta semana, corte um excesso", (t, d) => {
    const h = d * 0.45, u = ease((t - h) / 0.6), c = zu(t, d, 1, 1.12, 540, 820);
    return casaDentro(c, t) + cam(c, clarao(540, 820, 560, 0.8) + g(700, 1120, 1, mesa(300)) + g(lerp(620, 860, u), 1036, 1.15, `<ellipse cy="20" rx="80" ry="16" fill="#e9e2d6"/><path d="M-50 16 Q-50 -50 0 -54 Q50 -50 50 16Z" fill="#8a4a2a"/><path d="M-50 -14 Q-20 6 0 -10 T50 -14 Q50 -52 0 -54 Q-50 -52 -50 -14Z" fill="#fff0d6"/><circle cy="-60" r="11" fill="#c23a34"/>`) + P("homem2", 330, 1240, 2.5, t, { cara: [[0, "surpresa"], [h + 0.4, "riso"]], olhar: 0.6, cima: -0.2, pose: [[0, "maos"], [h, "estende"]] }));
  }, { tr: "desliza", som: [[0.9, "vento"]] }),
  Q(8, "e faça alguém sorrir com ele!", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return adro(c, t, "ouro", 850, 0.9) + cam(c, clarao(500, 880, 620, 0.8) + P("homem2", 270, 1240, 2.4, t, { cara: "riso", olhar: 0.6, cima: -0.2, pose: "oferece", mao: g(20, -4, 0.8, cesto(g(-36, -36, 1, pao(1)) + g(30, -40, 1, `<circle r="24" fill="#e2583e"/>`))) }) + P("idosa", 740, 1240, 2.3, t, { dir: -1, cara: "riso", olhar: 0.6, pose: "maos", k: 3 }) + faiscas(520, 780, t, 0.4, 14, 320));
  }, { som: [[0.3, "risada"]] }),
  { f: 9, ...fecho((t, d) => colinas([540, 800, 1.05], t, "ouro") + clarao(540, 780, 860, 0.9) + P("jesus", 540, 1420, 3, t, { cara: "feliz", pose: "abre" }), "A Quaresma, dia a dia, no app."), t: "Jesus, vós sois o pão da vida!" },
];
