// inclui: pecas-confissao.js
const TITULO = "Como se confessar";
const JOVEM = { tunica: "#4f8fa8", manto: "#4f8fa8", faixa: "#2f5a6a", pele: 1, cabelo: "#3a2413" };
const rapaz = (x, y, s, t, o = {}) => P("homem2", x, y, s, t, { k: 4, ...o, roupa: JOVEM });
const selo = (n, t, x = 130, y = 330) => numero(n, x, y, 1.05 * pop(t, 0.05, 0.4));

const planos = [
  { f: 0, t: "Faz tempo que você não se confessa?", limpo: 1, som: [[0.3, "passos"]], d: abertura("Como se", "confessar?", (t, d) => {
    const c = zoom(t, d, 1, 1.08, 540, 1050);
    return nave([c[0], c[1] - 180, c[2]], t) + cam(c, clarao(690, 1080, 560, 0.6) + confessionario(745, 1580, 0.95, t, confessor(-238, -10, 2, t, { cara: "feliz", olhar: 0.2, pose: "colo" }), "") + rapaz(lerp(20, 165, ease(t / 1.4)), 1650, 1.9, t, { anda: t < 1.4 ? "anda" : 0, pose: t < 1.4 ? undefined : "peito", olhar: 0.7, cima: 0.3, cara: [[0, "surpresa"], [1.6, "feliz"]] }));
  }, "Passo a passo, em desenho") },
  Q(1, "É mais simples do que parece.", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return nave(c, t) + cam(c, clarao(400, 800, 560, 0.8) + confessor(360, 1240, 2.7, t, { cara: "riso", olhar: 0.6, pose: [[0, "abre"], [1, "estende"]] }) + rapaz(820, 1240, 2.4, t, { dir: -1, cara: [[0, "surpresa"], [0.9, "riso"]], olhar: 0.6, cima: 0.2, pose: "peito" }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  Q(2, "Primeiro: pense na sua vida.", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 560, 820);
    return nave(c, t) + cam(c, feixe(560, -200, 560, 1150, 60, 340, 0.5) + sentado("homem2", 560, 1250, 2.6, t, { cara: [[0, "feliz"], [1.1, "reza"]], cima: -0.2, pose: "peito", k: 4, roupa: JOVEM })) + selo(1, t);
  }, { tr: "desliza", som: [[0.05, "estouro"]] }),
  Q(3, "Segundo: arrependa-se de coração", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return nave(c, t) + cam(c, raios(545, 720, 900, t, 22, 0.3) + g(545, 1040, 1.05, cristoNaCruz(1, t)) + ajoelhado("homem2", 250, 1280, 2.3, t, { cara: "triste", cima: 0.2, pose: "batePeito", k: 4, roupa: JOVEM })) + selo(2, t);
  }, { tr: "desliza", som: [[0.05, "estouro"], [1.2, "batida"]] }),
  Q(3, "e queira mudar de vida.", (t, d) => {
    const x = lerp(300, 560, t / d), c = [lerp(480, 580, t / d), 820, 1.04];
    return adro(c, t, "madrugada", 860, 0.9) + cam(c, clarao(860, 1000, 620, 0.95) + raios(860, 1000, 800, t, 20, 0.35) + rapaz(x, 1240, 2.4, t, { anda: "anda", olhar: 0.6, cima: 0.3, cara: "feliz" }));
  }, { som: [[0, "passos"], [0.3, "passaros"]] }),
  Q(4, "Terceiro: procure o padre.", (t, d) => {
    const c = zoom(t, d, 1, 1.08, 540, 760), u = sai(t / 1.1);
    return nave(c, t) + cam(c, aoPadre("homem2", 560, 1240, 0.98, t, { cara: "feliz" }, { roupa: JOVEM, k: 4, cara: "feliz", pose: "ora" })) + selo(3, t, 120, 1090);
  }, { tr: "desliza", som: [[0.05, "estouro"], [0.4, "passos"]] }),
  Q(4, "Comecem juntos, com o sinal da cruz.", (t, d) => {
    const c = zoom(t, d, 1.02, 1.12, 540, 820), q = [0.45, 0.95, 1.4, 1.85, 2.4];
    return nave(c, t) + cam(c, cruzNoMeio(t) + clarao(540, 800, 620, 0.5) + benze("padre", 290, 1240, 2.4, t, q, { k: 3, cara: "feliz", olhar: -0.3, roupa: ALVA }) + benze("homem2", 790, 1240, 2.4, t, q.map((v) => v + 0.08), { k: 4, cara: "reza", roupa: JOVEM }));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  Q(5, "Quarto: conte os seus pecados.", (t, d) => {
    const c = zoom(t, d, 1, 1.1, 540, 820);
    return nave(c, t) + cam(c, cruzNoMeio(t) + clarao(540, 780, 600, 0.5) + conversa("homem2", t, { cara: "feliz", olhar: 0.7, inclina: 4 }, { roupa: JOVEM, k: 4, fala: 1, cara: "triste", pose: "maos" })) + selo(4, t);
  }, { tr: "desliza", som: [[0.05, "estouro"]] }),
  Q(5, "Esqueceu como se faz?", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 800);
    return nave(c, t) + cam(c, clarao(540, 780, 520, 0.6) + sentado("homem2", 540, 1250, 2.6, t, { roupa: JOVEM, k: 4, cara: "surpresa", olhar: [[0, -0.5], [d, 0.5]], cima: 0.4, pose: "procura" }) + letreiro("?", 850, 560, 260, t, 0.1, OURO));
  }, { som: [[0.1, "estouro"]] }),
  Q(5, "O padre ajuda.", (t, d) => {
    const c = zoom(t, d, 1.02, 1.12, 500, 800);
    return nave(c, t) + cam(c, cruzNoMeio(t) + clarao(300, 760, 480, 0.7) + conversa("homem2", t, { cara: "riso", fala: 1, pose: "maos", olhar: 0.6 }, { roupa: JOVEM, k: 4, cara: "riso", pose: "colo" }));
  }, { som: [[0.3, "risada"]] }),
  Q(6, "Ele dá um conselho e uma penitência.", (t, d) => {
    const c = zoom(t, d, 1, 1.08, 540, 760);
    return nave(c, t) + cam(c, aoPadre("homem2", 560, 1240, 0.98, t, { fala: 1, cara: "feliz", pose: "conta" }, { roupa: JOVEM, k: 4, cara: "feliz", pose: "peito" }));
  }, { tr: "funde" }),
  Q(7, "Quinto: reze o ato de contrição.", (t, d) => {
    const c = zoom(t, d, 1, 1.14, 540, 820);
    return nave(c, t) + cam(c, feixe(540, -200, 540, 1200, 60, 360, 0.6) + clarao(540, 820, 560, 0.7) + ajoelhado("homem2", 540, 1280, 2.8, t, { fala: 1, cara: "reza", cima: 0.2, pose: "ora", k: 4, roupa: JOVEM })) + selo(5, t);
  }, { tr: "desliza", som: [[0.05, "estouro"], [0.3, "coro"]] }),
  Q(8, "Então o padre dá a absolvição:", (t, d) => {
    const c = zoom(t, d, 1, 1.1, 560, 820);
    return nave(c, t) + cam(c, cruzNoMeio(t, 640, 560) + clarao(640, 900, 560, 0.7) + ajoelhado("homem2", 740, 1290, 2.1, t, { dir: -1, cara: "reza", pose: "ora", k: 4, roupa: JOVEM }) + confessor(330, 1250, 2.65, t, { fala: 1, cara: "feliz", olhar: 0.6, cima: -0.3, pose: [[0, "maos"], [0.4, "absolve"]] }));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  Q(8, "Deus perdoa você!", (t, d) => {
    const c = zoom(t, d, 1.02, 1.14, 540, 820);
    return colinas(c, t, "ouro") + cam(c, raios(540, 760, 1100, t, 26, 0.45) + P("jesus", 370, 1240, 2.6, t, { olhar: 0.6, cima: -0.1, cara: "riso", pose: "estende" }) + rapaz(790, 1240, 2.35, t, { dir: -1, olhar: 0.6, cima: 0.3, cara: "riso", pose: "peito" }) + faiscas(590, 560, t, 0.2, 18, 300));
  }, { tr: "luz", som: [[0, "coro"], [0.2, "estouro"]] }),
  Q(9, "Agradeça e cumpra a sua penitência.", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return nave(c, t) + cam(c, raios(545, 700, 900, t, 22, 0.3) + altar(t) + ajoelhado("homem2", 400, 1330, 2.2, t, { cara: "feliz", cima: 0.4, pose: "ora", k: 4, roupa: JOVEM }));
  }, { tr: "funde", som: [[0.1, "coro"]] }),
  { f: 10, ...fecho((t, d) => adro([540, 820, 1.02], t, "ouro", 800, 1) + rapaz(330, 1330, 2.6, t, { cara: "riso", pose: "alegria", olhar: 0.3 }), "Prepare a sua confissão no app."), t: "Vá em paz!" },
];
