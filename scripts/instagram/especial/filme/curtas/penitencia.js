// inclui: pecas-confissao.js
const TITULO = "Para que serve a penitência?";
Object.assign(TIPOS.menino, { pele: 0, cabelo: "#8a5527" });
const vidraca = (x, y, s, quebrada, t) => g(x, y, s, `<rect x="-130" y="-160" width="260" height="320" rx="10" fill="#8a5a34"/><rect x="-106" y="-136" width="212" height="272" fill="${quebrada ? "#3d3a52" : "#a9dcf0"}"/>${quebrada ? `<path d="M-106 -136 H106 V-40 L60 -80 L36 -20 L-8 -70 L-50 -10 L-70 -70 L-106 -30Z M-106 136 V60 L-60 90 L-20 50 L20 96 L70 40 L106 80 V136Z" fill="#a9dcf0"/>` : `<path d="M-90 -40 L-10 -130 L30 -130 L-90 10Z" fill="#fff" opacity=".6"/>`}<path d="M0 -136 V136 M-106 0 H106" stroke="#8a5a34" stroke-width="13"/>`);
const bola = (x, y, s, r) => g(x, y, s, `<circle r="40" fill="#e2583e"/><path d="M-40 0 Q0 -22 40 0 M0 -40 Q-22 0 0 40" stroke="#fff3da" stroke-width="7" fill="none"/>`, r);
const rua = (c, t, quebrada) => cam(c, ceu("dia"), 0.08) + cam(c, nuvem(-60 + t * 14, 300, 0.9) + nuvem(260 + t * 9, 210, 0.8), 0.2) + cam(c, `<rect x="330" y="330" width="900" height="800" fill="#f1dcb8"/><path d="M280 340 L780 120 L1290 340Z" fill="#c4633f"/><rect x="930" y="700" width="190" height="430" rx="10" fill="#8a5a34"/><path d="M-900 1120 H2000 V2400 H-900Z" fill="#8fc277"/><path d="M-900 1200 H2000 V1330 H-900Z" fill="#e3c89a"/>` + vidraca(660, 700, 1.05, quebrada, t));
const moeda = (x, y, s = 1) => g(x, y, s, `<circle r="24" fill="${OURO}" stroke="#b5822a" stroke-width="5"/><circle r="12" fill="none" stroke="#b5822a" stroke-width="4"/>`);
const sicomoro = (x, y, s, t) => g(x, y, s, `<path d="M-46 0 Q-20 -160 -40 -330 H40 Q20 -160 50 0Z" fill="#8a6238"/><path d="M-10 -260 Q-150 -330 -190 -430 M10 -260 Q140 -330 190 -420" stroke="#8a6238" stroke-width="34" fill="none" stroke-linecap="round"/>${[[-190, -470, 110], [-60, -540, 140], [100, -530, 130], [210, -450, 105]].map(([a, b, r], i) => `<circle cx="${n1(a + S(t * 1.4 + i) * 6)}" cy="${b}" r="${r}" fill="${i % 2 ? "#5fa45c" : "#4f9150"}"/>`).join("")}`);
const zaqueu = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 6, ...o, roupa: { tunica: "#3f7a86", manto: "#c9a24a", faixa: "#2a4f58", pele: 0, cabelo: "#5c3a1f" } });

const planos = [
  { f: 0, t: "Por que o padre dá uma penitência?", limpo: 1, som: [[0.3, "passos"]], d: abertura("Para que serve", "a penitência?", (t, d) => {
    const c = zoom(t, d, 1, 1.08, 540, 1050);
    return nave([c[0], c[1] - 180, c[2]], t) + cam(c, clarao(540, 1080, 620, 0.7) + aoPadre("menino", 540, 1610, 1.02, t, { fala: 1, cara: "feliz", pose: "conta" }, { cara: "surpresa", olhar: 0.6, cima: 0.4, k: 5, pose: "ora" }));
  }, "Você sabia? Em desenho") },
  Q(1, "Não é para humilhar: é para o nosso bem.", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return nave(c, t) + cam(c, clarao(420, 800, 560, 0.8) + confessor(360, 1240, 2.7, t, { cara: "riso", olhar: 0.6, cima: -0.4, pose: "estende" }) + P("menino", 780, 1260, 3, t, { dir: -1, cara: [[0, "surpresa"], [1.2, "riso"]], olhar: 0.6, cima: 0.6, pose: "maos", k: 5 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  Q(2, "Na confissão, Deus perdoa o pecado.", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return colinas(c, t, "ouro") + cam(c, raios(540, 760, 1100, t, 26, 0.45) + P("jesus", 380, 1240, 2.6, t, { olhar: 0.6, cima: -0.5, cara: "feliz", pose: "estende" }) + P("menino", 790, 1260, 3, t, { dir: -1, olhar: 0.6, cima: 0.6, cara: "riso", pose: "peito", k: 5 }) + coracao(620, 520, 1.4 * pop(t, 0.6), t));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(2, "Mas o pecado deixa estragos.", (t, d) => {
    const c = zoom(t, d, 1.12, 1, 560, 820), u = cl(t / 0.75);
    return rua(c, t, u >= 1) + cam(c, (u < 1 ? bola(lerp(250, 660, u), 900 - 260 * S(u * PI * 0.72), 1, t * 500) : faiscas(660, 700, t, 0.75, 14, 260)) + P("menino", 230, 1270, 2.9, t, { olhar: 0.6, cima: 0.5, cara: [[0, "feliz"], [0.8, "surpresa"], [1.7, "triste"]], pose: [[0, "aponta"], [0.8, "cobre"]], k: 5 }));
  }, { tr: "desliza", som: [[0, "vento"], [0.72, "estouro"], [0.76, "batida"]] }),
  Q(3, "Quem quebra a janela do vizinho", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 600, 820);
    return rua(c, t, 1) + cam(c, P("idosa", 900, 1250, 2.2, t, { dir: -1, cara: "surpresa", olhar: 0.6, cima: 0.3, pose: "maos", k: 3 }) + P("menino", 300, 1270, 2.8, t, { olhar: 0.6, cima: 0.2, cara: "triste", pose: "colo", k: 5 }));
  }),
  Q(3, "pede perdão e conserta o vidro.", (t, d) => {
    const c = zoom(t, d, 1.02, 1.14, 620, 800), u = t > d * 0.55;
    return rua(c, t, !u) + cam(c, (u ? clarao(660, 700, 380, 0.7) + faiscas(660, 700, t, d * 0.55, 16, 260) : "") + P("idosa", 920, 1250, 2.2, t, { dir: -1, cara: "riso", olhar: 0.6, pose: "peito", k: 3 }) + P("menino", 380, 1270, 2.8, t, { olhar: 0.6, cima: 0.7, cara: [[0, "feliz"], [1.4, "riso"]], pose: [[0, "peito"], [0.7, "ergue"]], k: 5 }));
  }, { som: [[1.1, "batida"], [1.4, "estouro"]] }),
  Q(4, "Com a alma é parecido:", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 780), u = ease((t - 0.5) / 0.6);
    return cam(c, ceu("madrugada"), 0.08) + cam(c, raios(540, 740, 1000, t, 24, 0.35) + coracao(540, 740, 4.6, t) + op(1 - u, g(540, 740, 4.6, `<path d="M-6 -36 L12 -14 L-10 4 L6 30" stroke="#8a2f3a" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`)) + faiscas(540, 740, t, 0.7, 18, 420));
  }, { tr: "funde", som: [[0.6, "coro"]] }),
  Q(4, "perdoados, ainda precisamos sarar", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return nave(c, t) + cam(c, raios(545, 700, 900, t, 22, 0.35) + g(545, 1030, 1, cristoNaCruz(1, t)) + ajoelhado("menino", 270, 1290, 3, t, { cara: "feliz", cima: 0.5, pose: "peito", k: 5 }));
  }, { tr: "funde" }),
  Q(4, "e reparar o mal que fizemos.", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820), u = ease((t - 0.5) / 0.6);
    return colinas(c, t, "dia") + cam(c, P("menino", 300, 1270, 3, t, { olhar: 0.7, cara: "feliz", pose: "oferece", k: 5, mao: t < 0.9 ? bola(20, -20, 0.8, 20) : "" }) + P("menina", 790, 1270, 3, t, { dir: -1, olhar: 0.7, cara: [[0, "triste"], [0.9, "riso"]], pose: [[0, "colo"], [0.6, "oferece"]], k: 2, mao: t >= 0.9 ? bola(20, -20, 0.8, 20) : "" }));
  }, { tr: "desliza", som: [[0.8, "risada"]] }),
  Q(5, "Pode ser uma oração,", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 800);
    return nave(c, t) + cam(c, clarao(540, 800, 560, 0.8) + ajoelhado("menino", 540, 1270, 3.4, t, { cara: "reza", pose: "ora", k: 5 }) + g(850, 620, 1.5 * pop(t, 0.1), terco(1, S(t * 3) * 6)));
  }, { tr: "funde", som: [[0.1, "estouro"]] }),
  Q(5, "um sacrifício ou uma obra de misericórdia.", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return colinas(c, t, "tarde") + cam(c, clarao(560, 860, 520, 0.7) + P("idoso", 800, 1250, 2.3, t, { dir: -1, olhar: 0.6, cara: [[0, "triste"], [0.9, "riso"]], pose: "oferece", k: 3, roupa: { tunica: "#a59a82", manto: "#8d8372" } }) + P("menino", 290, 1270, 3, t, { olhar: 0.7, cima: 0.4, cara: "feliz", pose: "oferece", k: 5, mao: g(20, -14, 1.2, pao(1)) }));
  }, { tr: "desliza", som: [[0.6, "risada"]] }),
  Q(6, "Zaqueu disse a Jesus:", (t, d) => {
    const c = zoom(t, d, 1, 1.1, 540, 800);
    return colinas(c, t, "dia") + cam(c, `<path d="M-900 1130 Q540 1090 2000 1130 V2400 H-900Z" fill="#e3c89a"/>` + sicomoro(860, 1150, 1.05, t) + P("jesus", 270, 1240, 2.6, t, { olhar: 0.6, cima: -0.3, cara: "feliz", pose: "maos" }) + zaqueu(690, 1250, 1.8, t, { dir: -1, olhar: 0.6, cima: 0.6, cara: "riso", fala: 1, pose: "abre" }));
  }, { tr: "funde", som: [[0.2, "passaros"]] }),
  Q(6, "“Vou devolver quatro vezes mais.”", (t, d) => {
    const c = zoom(t, d, 1.04, 1.16, 560, 820);
    return colinas(c, t, "dia") + cam(c, `<path d="M-900 1130 Q540 1090 2000 1130 V2400 H-900Z" fill="#e3c89a"/>` + P("mulher2", 800, 1240, 2.2, t, { dir: -1, olhar: 0.7, cara: "riso", pose: "oferece", k: 8 }) + zaqueu(330, 1250, 2.2, t, { olhar: 0.7, cara: "riso", fala: 1, pose: "oferece" }) + [0, 1, 2, 3].map((i) => { const u = cl((t - 0.3 - i * 0.28) / 0.5); return u <= 0 ? "" : moeda(lerp(560, 640, u), lerp(930, 965 - i * 16, u) - 90 * S(u * PI), 1.1); }).join(""));
  }, { som: [[0.5, "estouro"], [0.9, "estouro"], [1.3, "estouro"]] }),
  Q(7, "A penitência nos une a Jesus,", (t, d) => {
    const x = lerp(520, 620, t / d), c = [x - 90, 810, lerp(1, 1.06, t / d)];
    return colinas(c, t, "tarde") + multiplica("#d9a27a", 0.25) + cam(c, `<path d="M-900 1150 Q540 1100 2200 1150 V2400 H-900Z" fill="#d9b384"/>` + clarao(x, 780, 560, 0.75) + comACruz(x, 1220, 2, t, { cara: "feliz", olhar: -0.5 }) + P("menino", x - 400, 1270, 2.4, t, { anda: "anda", pose: "ergue", cara: "feliz", olhar: 0.7, cima: 0.2, k: 5 }));
  }, { tr: "funde", som: [[0, "passos"]] }),
  Q(7, "que pagou por nós na cruz.", (t, d) => {
    const c = zoom(t, d, 1, 1.14, 540, 760);
    return nave(c, t, 0.42) + cam(c, raios(540, 640, 1100, t, 26, 0.4) + g(540, 1190, 1.45, cristoNaCruz(1, t)));
  }, { tr: "funde", som: [[0, "coro"]] }),
  Q(8, "Cumpra logo a sua, com amor.", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return nave(c, t) + cam(c, altar(t) + clarao(400, 860, 480, 0.6) + ajoelhado("menino", 420, 1330, 3, t, { cara: [[0, "feliz"], [1, "reza"]], pose: "ora", k: 5 }));
  }, { tr: "funde", som: [[0.1, "coro"]] }),
  { f: 9, ...fecho((t, d) => nave([540, 820, 1.06], t) + clarao(540, 800, 700, 0.8) + P("menino", 540, 1450, 4.4, t, { cara: "reza", pose: "ora", k: 5 }), "Prepare a sua confissão no app."), t: "Senhor, dai-nos um coração novo!" },
];
