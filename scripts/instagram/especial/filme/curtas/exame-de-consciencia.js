// inclui: pecas-confissao.js
const TITULO = "Exame de consciência";
Object.assign(TIPOS.mulher2, { pele: 3, cabelo: "#4a2c18" });
const quarto = (c, t, o = {}) => casaDentro(c, t, { noite: 1, ...o }) + cam(c, cruzNaParede(300, 520, 1.1));
const moca = (x, y, s, t, o = {}) => sentado("mulher2", x, y, s, t, o);
const espelho = (x, y, s, dentro) => g(x, y, s, `<ellipse rx="190" ry="250" fill="#8a5a34"/><clipPath id="espelho"><ellipse rx="160" ry="220"/></clipPath><ellipse rx="160" ry="220" fill="#cfe6ee"/><g clip-path="url(#espelho)">${dentro}<path d="M-150 -60 L-20 -230 L30 -230 L-150 20Z" fill="#fff" opacity=".35"/></g>`);

const planos = [
  { f: 0, t: "Você sabe fazer o exame de consciência?", limpo: 1, som: [[0.3, "vento"]], d: abertura("Exame de", "consciência", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 980);
    return quarto([c[0], c[1], c[2]], t) + cam(c, clarao(540, 1080, 620, 0.8) + moca(500, 1640, 2.2, t, { olhar: [[0, 0.4], [1, -0.3]], cima: [[0, 0.5], [1.4, 0.1]], cara: "feliz", pose: "peito", k: 2 }) + balao(860, 960, 0.85 * pop(t, 0.7), txt(5, -40, 170, "?", ROXO)));
  }, "Quaresma em desenho") },
  Q(1, "É parar um pouco diante de Deus", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return nave(c, t) + cam(c, feixe(545, -200, 545, 1150, 60, 340, 0.55) + g(545, 1030, 0.95, cristoNaCruz(1, t)) + ajoelhado("mulher2", 270, 1270, 2.4, t, { cara: [[0, "feliz"], [0.8, "reza"]], cima: 0.4, k: 2 }));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(1, "e olhar a própria vida com sinceridade.", (t, d) => {
    const c = zoom(t, d, 1.12, 1, 560, 800);
    return casaDentro(c, t) + cam(c, clarao(660, 700, 560, 0.7) + espelho(720, 720, 1.25, P("mulher2", 0, 330, 1.75, t, { dir: -1, cara: [[0, "triste"], [1.3, "feliz"]], olhar: 0.4, k: 2 })) + P("mulher2", 270, 1250, 2.35, t, { cara: [[0, "surpresa"], [1.3, "feliz"]], olhar: 0.7, cima: 0.1, pose: "peito", k: 2 }));
  }, { tr: "funde" }),
  Q(2, "Não tenha medo: Deus já conhece você", (t, d) => {
    const c = zoom(t, d, 1, 1.1, 540, 820);
    return colinas(c, t, "ouro") + cam(c, raios(540, 760, 1000, t, 24, 0.4) + P("jesus", 370, 1240, 2.6, t, { olhar: 0.6, cima: -0.1, cara: "feliz", pose: [[0, "abre"], [0.7, "estende"]] }) + P("mulher2", 780, 1240, 2.25, t, { dir: -1, olhar: 0.6, cima: 0.3, cara: [[0, "triste"], [1.1, "feliz"]], pose: "peito", k: 4 }));
  }, { tr: "luz", som: [[0.2, "passaros"]] }),
  Q(2, "e ama você.", (t, d) => {
    const c = zoom(t, d, 1.06, 1.18, 560, 800);
    return colinas(c, t, "ouro") + cam(c, raios(540, 760, 1000, t, 24, 0.5) + P("jesus", 370, 1240, 2.6, t, { olhar: 0.6, cima: -0.1, cara: "riso", pose: "estende" }) + P("mulher2", 780, 1240, 2.25, t, { dir: -1, olhar: 0.6, cima: 0.3, cara: "riso", pose: "peito", k: 4 }) + faiscas(590, 560, t, 0.15, 18, 300));
  }, { som: [[0.1, "coro"]] }),
  Q(3, "Primeiro, peça a luz do Espírito Santo.", (t, d) => {
    const c = zoom(t, d, 1, 1.1, 540, 780);
    return quarto(c, t) + cam(c, feixe(560, 380, 540, 1250, 50, 330, 0.8) + pombaDeLuz(560, lerp(300, 420, sai(t / 1)), 1.25, t) + ajoelhado("mulher2", 540, 1270, 2.5, t, { cara: [[0, "reza"], [1.3, "feliz"]], cima: 0.7, k: 2 })) + poeira(t, 16);
  }, { tr: "funde", som: [[0, "vento"], [0.4, "coro"]] }),
  Q(4, "Depois, lembre os dez mandamentos", (t, d) => {
    const c = zoom(t, d, 1, 1.08, 540, 800);
    return cam(c, ceu("madrugada"), 0.08) + cam(c, raios(540, 640, 1000, t, 24, 0.35) + monte(1140, 24, 1, "#7a6a94") + clarao(540, 660, 560, 0.9) + g(540, lerp(560, 640, pop(t, 0, 0.6)), 2.35, tabuas(1), S(t * 2) * 2) + P("menino", 210, 1260, 2.3, t, { olhar: 0.6, cima: 0.7, cara: "surpresa", pose: "maos", k: 3 }) + P("mulher2", 890, 1250, 1.9, t, { dir: -1, olhar: 0.6, cima: 0.6, cara: "feliz", pose: "peito", k: 5 }));
  }, { tr: "desliza", som: [[0.1, "estouro"]] }),
  Q(4, "e as palavras de Jesus no Evangelho.", (t, d) => {
    const c = zoom(t, d, 1.02, 1.12, 540, 800);
    return colinas(c, t, "dia") + cam(c, clarao(540, 650, 620, 0.6) + P("jesus", 540, 1160, 2.3, t, { fala: 1, pose: "prega", cara: "feliz", olhar: S(t * 1.6) * 0.6 }) + P("mulher2", 170, 1270, 2, t, { olhar: 0.6, cima: 0.5, cara: "feliz", pose: "maos", k: 5 }) + P("menina", 350, 1300, 1.9, t, { olhar: 0.4, cima: 0.7, cara: "riso", pose: "maos", k: 2 }) + P("idoso", 910, 1270, 2, t, { dir: -1, olhar: 0.6, cima: 0.4, cara: "feliz", pose: "peito", k: 7 }));
  }, { tr: "funde", som: [[0.2, "passaros"]] }),
  Q(5, "Eu rezo?", (t, d) => {
    const c = zoom(t, d, 1, 1.14, 560, 800);
    return quarto(c, t) + cam(c, clarao(700, 620, 480, 0.7) + P("mulher2", 330, 1250, 2.5, t, { olhar: 0.6, cima: 0.5, cara: "surpresa", pose: "procura", k: 2 }) + balao(720, 600, 1.35 * pop(t, 0.05), g(0, -30, 1, terco(1.05, S(t * 3) * 6))));
  }, { tr: "desliza", som: [[0.1, "estouro"]] }),
  Q(5, "Vou à missa no domingo?", (t, d) => {
    const c = [lerp(480, 600, t / d), 810, lerp(1, 1.06, t / d)];
    return adro(c, t, "dia", 820, 1) + cam(c, clarao(820, 1040, 360, 0.8) + P("mulher2", lerp(230, 340, t / d), 1250, 2.4, t, { anda: "anda", olhar: 0.7, cima: 0.4, cara: "feliz", k: 2 }));
  }, { som: [[0, "passos"], [0.3, "passaros"]] }),
  Q(6, "Como trato a minha família?", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 560, 820);
    return casaDentro(c, t) + cam(c, P("mulher2", 230, 1240, 2.35, t, { olhar: 0.7, cara: "triste", pose: "peito", k: 2 }) + P("menino2", 560, 1270, 2.5, t, { dir: -1, olhar: 0.6, cima: 0.5, cara: "triste", pose: "colo", k: 4 }) + P("homem2", 850, 1240, 2.3, t, { dir: -1, olhar: 0.6, cara: "triste", pose: "peito", k: 6 }));
  }, { tr: "funde" }),
  Q(6, "Menti? Magoei alguém?", (t, d) => {
    const c = zoom(t, d, 1.02, 1.14, 540, 820);
    return casaDentro(c, t) + multiplica("#8a86b0", 0.25) + cam(c, P("menina", 300, 1260, 3, t, { olhar: [[0, 0.7], [1, -0.4]], cima: -0.3, cara: "triste", pose: "colo", k: 2 }) + P("menino", 790, 1260, 3, t, { dir: 1, olhar: 0.6, cima: -0.4, cara: "triste", lagrima: 1, pose: "colo", k: 5 }) + g(550, 1262, 1.7, `<path d="M-70 0 Q-60 -80 0 -86 L20 -50 L2 -20 L26 0Z" fill="#c9663f"/><path d="M44 0 L24 -24 L46 -52 L30 -84 Q76 -66 84 0Z" fill="#b55834"/>`));
  }, { tr: "desliza", som: [[0.1, "sombra"]] }),
  Q(6, "Deixei de ajudar quem precisava?", (t, d) => {
    const x = lerp(520, 860, t / d), c = [lerp(500, 600, t / d), 820, 1.04];
    return colinas(c, t, "tarde") + cam(c, vezes(5, (i) => g(-60 + i * 300, 1060, 1, casa(220, 300 + (i % 3) * 60, ["#e0c08e", "#e8cda0", "#d4a877"][i % 3]))) + `<path d="M-900 1070 H2000 V2400 H-900Z" fill="#d9b27e"/>` + P("idoso", 230, 1250, 2.2, t, { ajoelha: 1, olhar: 0.7, cima: 0.4, cara: "triste", pose: "estende", k: 3, roupa: { tunica: "#a59a82", manto: "#8d8372" } }) + P("mulher2", x, 1240, 2.3, t, { anda: "anda", olhar: [[0, 0.6], [1, 0.6], [1.5, -0.9]], cara: [[0, "feliz"], [1.4, "triste"]], k: 2 }));
  }, { som: [[0, "passos"]] }),
  Q(7, "Olhe os seus pecados, não os dos outros.", (t, d) => {
    const c = zoom(t, d, 1, 1.14, 460, 820);
    return nave(c, t) + cam(c, P("idosa", 830, 1200, 1.5, t, { dir: -1, cara: "feliz", olhar: -0.5, k: 6 }) + P("homem2", 1010, 1200, 1.55, t, { dir: -1, cara: "feliz", olhar: -0.6, k: 8 }) + clarao(330, 820, 520, 0.8 * ease((t - 1) / 0.5)) + P("mulher2", 330, 1250, 2.6, t, { pose: [[0, "aponta"], [1.1, "batePeito"]], cara: [[0, "surpresa"], [1.2, "reza"]], olhar: [[0, 0.7], [1, 0.7], [1.4, 0]], cima: [[1, 0], [1.4, -0.5]], k: 2 }));
  }, { tr: "funde", som: [[1.3, "batida"], [2.4, "batida"]] }),
  Q(8, "Por fim, peça perdão a Deus", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return nave(c, t) + cam(c, raios(545, 720, 900, t, 22, 0.35) + g(545, 1040, 1.05, cristoNaCruz(1, t)) + ajoelhado("mulher2", 250, 1280, 2.3, t, { cara: "reza", pose: "batePeito", k: 2 }) + g(850, 1240, 1.6, vela(t)) + g(960, 1250, 1.3, vela(t + 1)));
  }, { tr: "funde", som: [[0, "coro"]] }),
  Q(8, "e procure um padre para se confessar.", (t, d) => {
    const c = zoom(t, d, 1, 1.1, 540, 820);
    return nave(c, t) + cam(c, clarao(540, 760, 620, 0.6) + cruzNoMeio(t) + conversa("mulher2", t, { cara: "feliz", pose: "colo", fala: 0 }, { cara: "feliz", fala: 1, pose: "maos" }));
  }, { som: [[0.2, "passos"]] }),
  { f: 9, ...fecho((t, d) => nave([540, 820, 1.06], t) + clarao(540, 800, 700, 0.8) + P("mulher2", 540, 1450, 3.2, t, { cara: "reza", pose: "batePeito" }), "O exame de consciência está no app."), t: "Meu Deus, tem piedade de mim, que sou pecador!" },
];
