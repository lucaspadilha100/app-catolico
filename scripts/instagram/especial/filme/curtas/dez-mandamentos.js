// inclui: pecas-quaresma.js
const TITULO = "Os dez mandamentos";
const pedras = (s = 1, u = 1) => g(0, 0, s, `<path d="M-124 100 V-80 Q-124 -144 -62 -144 Q0 -144 0 -80 V100Z M8 100 V-80 Q8 -144 70 -144 Q132 -144 132 -80 V100Z" fill="#cfc6b8" stroke="#8d8374" stroke-width="8"/>${["I", "II", "III"].map((r, i) => op(cl(u * 10 - i), txt(-62, -78 + i * 60, 40, r, "#5f574b"))).join("")}${["IV", "V", "VI", "VII", "VIII", "IX", "X"].map((r, i) => op(cl(u * 10 - 3 - i), txt(70, -100 + i * 28, 23, r, "#5f574b"))).join("")}`);
const sinai = (c, t, n = "tempestade") => cam(c, ceu(n), 0.08) + cam(c, `<path d="M-500 1200 L60 640 L240 700 L520 380 L640 380 L860 690 L1010 620 L1600 1200Z" fill="#8a6a5c"/><path d="M520 380 L640 380 L700 600 L560 520 L470 640Z" fill="#a98876"/>`, 0.6) + cam(c, clarao(580, 400, 460 + S(t * 5) * 20, 1) + raios(580, 380, 620, t, 22, 0.45) + vezes(7, (i) => g(400 + i * 60, 430 + (i % 2) * 24, 1.5 + (i % 3) * 0.3, chama(t + i))) + vezes(6, (i) => nuvem(150 + i * 170 + S(t * 0.8 + i) * 24, 300 + (i % 2) * 230, 1.1, 0.75, "#8d8a9c")), 0.6) + cam(c, `<path d="M-900 1130 Q540 1080 2100 1130 V2400 H-900Z" fill="#c9a06e"/>${vezes(9, (i) => `<ellipse cx="${-300 + i * 200}" cy="${1190 + (i % 3) * 50}" rx="46" ry="11" fill="#000" opacity=".08"/>`)}`);
const jarro = `<path d="M-40 60 Q-74 0 -34 -48 L-28 -84 H28 L34 -48 Q74 0 40 60Z" fill="#4f9ac0"/><path d="M-52 -4 Q0 18 52 -4" stroke="#fff" stroke-width="9" fill="none" opacity=".7"/>`;
const cacos = `<path d="M-90 20 L-70 -34 L-30 -20 L-24 20Z M-10 20 L4 -40 L40 -26 L50 20Z M64 20 L78 -20 L110 0 L104 20Z" fill="#4f9ac0"/><path d="M-70 -34 L-30 -20 M4 -40 L40 -26" stroke="#fff" stroke-width="7" opacity=".7"/>`;
const pipa = (t, cor = "#e0455a") => `<path d="M0 -84 L58 -8 L0 84 L-58 -8Z" fill="${cor}"/><path d="M0 -84 L58 -8 L0 84Z" fill="#fff" opacity=".25"/><path d="M0 84 Q${n1(30 + S(t * 4) * 16)} 130 0 170 T${n1(S(t * 4) * 20)} 250" stroke="#f0b03a" stroke-width="9" fill="none"/>`;
const lirio = (t) => `<path d="M0 0 Q${n1(S(t * 2) * 8)} -90 0 -180" stroke="#6ab06a" stroke-width="12" fill="none"/><path d="M0 -60 Q50 -100 70 -80 Q50 -50 0 -46Z" fill="#6ab06a"/>${[-40, 0, 40].map((r) => g(0, -180, 1, `<path d="M0 0 Q-34 -50 0 -96 Q34 -50 0 0Z" fill="#fff" stroke="#e8e0d2" stroke-width="4"/>`, r)).join("")}<circle cy="-190" r="10" fill="${OURO}"/>`;

const planos = [
  { f: 0, t: "Você sabe os dez mandamentos de cor?", limpo: 1, som: [[0.3, "batida"], [1.2, "coro"]], d: abertura("Os dez", "mandamentos", (t, d) => {
    const c = zu(t, d, 1, 1.06, 540, 960);
    return colinas([c[0], c[1] - 160, c[2]], t, "ouro") + cam(c, `<rect x="-900" y="1290" width="2900" height="1300" fill="#7cba66"/>` + clarao(540, 1160, 560, 0.9) + g(540, 1180, 1.3 * pop(t, 0.15, 0.5), pedras(1, cl(t / 1.6))) + P("menina", 210, 1610, 2.6, t, { cara: "surpresa", olhar: 0.7, cima: 0.5, pose: "maos" }) + P("menino2", 880, 1610, 2.6, t, { dir: -1, cara: "riso", olhar: 0.7, cima: 0.5, pose: "peito", k: 4 }));
  }, "Quaresma em desenho") },
  Q(1, "No monte Sinai,", (t, d) => {
    const c = zu(t, d, 1, 1.12, 560, 700);
    return sinai(c, t) + cam(c, vezes(7, (i) => P(["homem", "mulher", "idoso", "menina", "homem2", "mulher2", "menino"][i], 90 + i * 150, 1235 + (i % 2) * 30, 1.25, t, { cara: "surpresa", cima: 0.8, olhar: i < 3 ? 0.4 : -0.4, pose: "peito", k: i * 2 })));
  }, { tr: "luz", som: [[0.1, "trovao"]] }),
  Q(1, "Deus deu a Moisés dez palavras.", (t, d) => {
    const c = zu(t, d, 1, 1.08, 540, 800);
    return sinai(c, t) + cam(c, clarao(540, 1000, 420, 0.7) + P("moises", 540, 1245, 2.3, t, { cara: "feliz", cima: 0.6, pose: "abre" }) + g(lerp(900, 540, ease(t / 1.4)), lerp(560, 1110, ease(t / 1.4)), 0.95, pedras(1, cl(t / 2))));
  }, { tr: "sobe", som: [[0.4, "coro"]] }),
  Q(2, "Amar a Deus sobre todas as coisas.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return capela(c, t) + clarao(540, 420, 800, 0.8) + cam(c, clarao(560, 860, 520, 0.8) + P("mulher", 360, 1250, 2.6, t, { ajoelha: [[0, 0], [0.7, 1]], cara: [[0, "feliz"], [0.8, "reza"]], cima: 0.5, pose: "ora" })) + numero(1, t);
  }, { tr: "luz", som: [[0.05, "estouro"], [0.3, "coro"]] }),
  Q(2, "Não tomar seu santo nome em vão.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return colinas(c, t, "ouro") + clarao(540, 380, 900, 0.9) + raios(540, 360, 1100, t, 22, 0.4) + cam(c, P("homem", 540, 1245, 2.8, t, { cara: [[0, "surpresa"], [0.9, "reza"]], cima: 0.6, pose: [[0, "maos"], [0.7, "peito"]] })) + numero(2, t);
  }, { tr: "desliza", som: [[0.05, "estouro"]] }),
  Q(2, "Guardar domingos e festas.", (t, d) => {
    const c = zu(t, d, 1, 1.08, 540, 820), x = lerp(0, 110, t / d);
    return adro(c, t, "dia", 760, 0.95) + cam(c, clarao(760, 960, 380, 0.8) + P("homem2", 170 + x, 1200, 2.1, t, { anda: "anda", cara: "riso", olhar: 0.6 }) + P("mulher2", 390 + x, 1205, 2.1, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + P("menina2", 280 + x, 1285, 2.1, t, { anda: "anda", cara: "riso", olhar: 0.6, k: 3 }) + P("menino", 540 + x, 1285, 2.1, t, { anda: "anda", cara: "riso", olhar: 0.6, k: 5 })) + numero(3, t);
  }, { tr: "desliza", som: [[0.05, "estouro"], [0.5, "passos"], [1.1, "passos"]] }),
  Q(3, "Honrar pai e mãe.", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 820);
    return casaDentro(c, t) + cam(c, clarao(560, 860, 560, 0.8) + P("idoso", 910, 1215, 2, t, { dir: -1, cara: "riso", olhar: 0.5, pose: "peito", k: 2 }) + P("idosa", 690, 1235, 2.2, t, { dir: -1, cara: "riso", olhar: 0.6, pose: "maos" }) + P("homem2", 230, 1250, 2.4, t, { cara: "feliz", olhar: 0.6, cima: -0.1, pose: "oferece", mao: g(0, 0, 0.65, flor(t, 0, "#ffb0c4")) }) + coracao(440, 480, 1.2 * pop(t, 0.7, 0.4), t)) + numero(4, t);
  }, { tr: "desliza", som: [[0.05, "estouro"]] }),
  Q(3, "Não matar.", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 820);
    return colinas(c, t, "ouro") + cam(c, clarao(540, 900, 620, 0.95) + P("mulher2", 540, 1245, 2.8, t, { cara: "feliz", cima: -0.6, colo: {} }) + coracao(790, 640, 1.2 * pop(t, 0.4, 0.4), t) + vezes(7, (i) => g(-40 + i * 190, 1268, 1.1, flor(t, i, ["#fff", "#ffd0dc", "#fff1a0"][i % 3])))) + numero(5, t);
  }, { tr: "desliza", som: [[0.05, "estouro"], [0.4, "coro"]] }),
  Q(3, "Não pecar contra a castidade.", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 820);
    return adro(c, t, "ouro", 540, 1) + cam(c, clarao(540, 900, 620, 0.9) + P("homem2", 320, 1245, 2.5, t, { cara: "feliz", olhar: 0.5, pose: "peito" }) + P("mulher", 770, 1245, 2.5, t, { dir: -1, cara: "feliz", olhar: 0.5, pose: "peito" }) + g(545, 1240, 1.5 * pop(t, 0.3, 0.5), lirio(t))) + numero(6, t);
  }, { tr: "desliza", som: [[0.05, "estouro"], [0.4, "coro"]] }),
  Q(3, "Não furtar.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820), u = ease((t - 0.3) / 0.6);
    return mercado(c, t) + cam(c, P("menino", 320, 1280, 2.7, t, { cara: "feliz", olhar: 0.6, cima: 0.3, pose: "oferece", k: 5 }) + P("idosa", 760, 1240, 2.4, t, { dir: -1, cara: [[0, "surpresa"], [0.8, "riso"]], olhar: 0.6, cima: -0.2, pose: "maos" }) + g(lerp(450, 610, u), lerp(1080, 1040, u), 0.85, `<path d="M-52 40 Q-78 -40 -26 -70 H26 Q78 -40 52 40 Q0 58 -52 40Z" fill="#a8703a"/><path d="M-30 -70 Q0 -56 30 -70 L42 -100 Q0 -84 -42 -100Z" fill="#8a5a2e"/>`)) + numero(7, t);
  }, { tr: "desliza", som: [[0.05, "estouro"]] }),
  Q(3, "Não levantar falso testemunho.", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 820);
    return casaDentro(c, t) + cam(c, P("menina", 300, 1280, 2.8, t, { cara: [[0, "triste"], [1, "feliz"]], fala: [[0, 0], [0.3, 1], [1.4, 0]], olhar: 0.6, cima: 0.4, pose: [[0, "maos"], [0.3, "peito"]] }) + P("mulher2", 800, 1240, 2.5, t, { dir: -1, cara: [[0, "surpresa"], [1, "feliz"]], olhar: 0.6, cima: -0.3, pose: [[0, "maos"], [1, "estende"]] }) + g(545, 1262, 1.1, cacos)) + numero(8, t);
  }, { tr: "desliza", som: [[0.05, "estouro"]] }),
  Q(3, "Não desejar a mulher do próximo.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return casaDentro(c, t) + cam(c, clarao(540, 860, 620, 0.9) + P("homem", 310, 1240, 2.5, t, { cara: "feliz", olhar: 0.6, pose: "oferece", mao: g(0, 0, 0.75, flor(t, 0, "#ff8fa6")) }) + P("mulher2", 780, 1240, 2.5, t, { dir: -1, cara: "riso", olhar: 0.6, pose: "maos" }) + P("menino2", 545, 1290, 1.9, t, { cara: "riso", cima: 0.6, pose: "alegria", k: 3 })) + numero(9, t);
  }, { tr: "desliza", som: [[0.05, "estouro"], [0.8, "risada"]] }),
  Q(3, "Não cobiçar as coisas alheias.", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 820);
    return colinas(c, t, "dia") + cam(c, P("menino", 300, 1285, 2.7, t, { cara: "riso", olhar: 0.6, cima: 0.8, pose: "peito", k: 5 }) + P("menina2", 780, 1285, 2.7, t, { dir: -1, cara: "riso", cima: 0.6, pose: "alegria", k: 2 }) + `<path d="M860 960 Q${n1(760 + S(t * 2) * 30)} 720 ${n1(560 + S(t * 2) * 50)} 560" stroke="#fff" stroke-width="4" fill="none"/>` + g(560 + S(t * 2) * 50, 480, 1.35, pipa(t), S(t * 2) * 12)) + numero(10, t);
  }, { tr: "desliza", som: [[0.05, "estouro"], [0.3, "vento"]] }),
  Q(4, "Três falam do amor a Deus,", (t, d) => {
    const c = zu(t, d, 1, 1.08, 540, 800);
    return sinai(c, t, "ouro") + cam(c, clarao(540, 900, 600, 0.9) + P("moises", 540, 1250, 2.2, t, { cara: "feliz", olhar: -0.6, pose: "abre" }) + g(540, 1090, 1.35, pedras(1)) + coracao(250, 900, 1.7 * pop(t, 0.3, 0.35), t));
  }, { tr: "luz", som: [[0.3, "estouro"]] }),
  Q(4, "sete, do amor ao próximo.", (t, d) => {
    const c = zu(t, d, 1, 1.08, 540, 800);
    return sinai(c, t, "ouro") + cam(c, clarao(540, 900, 600, 0.9) + P("moises", 540, 1250, 2.2, t, { cara: "feliz", olhar: 0.6, pose: "abre" }) + g(540, 1090, 1.35, pedras(1)) + coracao(830, 900, 1.7 * pop(t, 0.3, 0.35), t));
  }, { som: [[0.3, "estouro"]] }),
  Q(5, "Não são grades.", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 820), u = ease((t - 0.35) / 0.7);
    return colinas(c, t, "ouro") + cam(c, clarao(540, 860, 700 * u, 0.95) + P("homem2", 540, 1230, 2.6, t, { cara: [[0, "surpresa"], [0.6, "riso"]], olhar: S(t * 2) * 0.4, pose: [[0, "maos"], [0.7, "abre"]] }) + [-1, 1].map((l) => g(540 + l * 520 * u, 0, 1, vezes(4, (i) => `<rect x="${l < 0 ? -420 + i * 110 : 20 + i * 110}" y="330" width="30" height="940" rx="10" fill="#6a6478"/>`) + `<rect x="${l < 0 ? -440 : 0}" y="420" width="440" height="34" rx="10" fill="#575168"/><rect x="${l < 0 ? -440 : 0}" y="1120" width="440" height="34" rx="10" fill="#575168"/>`)).join(""));
  }, { tr: "funde", som: [[0.4, "porta"]] }),
  Q(5, "São um caminho de liberdade.", (t, d) => {
    const x = 220 + t * 70, c = [x + 320, 810, 1.02];
    return deserto(c, t, "ouro") + cam(c, clarao(x + 620, 800, 620, 0.9) + P("mulher", x - 60, 1215, 1.9, t, { anda: "anda", cara: "riso", olhar: 0.6 }) + P("homem", x + 130, 1225, 1.9, t, { anda: "anda", cara: "riso", olhar: 0.6, k: 3 }) + P("menina", x + 40, 1290, 1.9, t, { anda: "anda", cara: "riso", olhar: 0.6, k: 6 }) + P("moises", x + 420, 1245, 2.5, t, { anda: "anda", cara: "feliz", olhar: 0.6, cima: 0.2, pose: "lampada", mao: `<path d="M0 -190 V190" stroke="#7d5230" stroke-width="13" stroke-linecap="round"/>` }));
  }, { tr: "desliza", som: [[0.2, "passos"], [0.9, "passos"], [1.6, "passos"]] }),
  Q(6, "“Se me amais, guardareis os meus mandamentos.”", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 800);
    return casaDentro(c, t, { noite: 1 }) + clarao(540, 760, 760, 0.8) + cam(c, P("jesus", 540, 1245, 2.8, t, { fala: 1, cara: "feliz", olhar: [[0, -0.4], [2, 0.4]], pose: [[0, "peito"], [1.2, "abre"]] }));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  Q(7, "Hoje, escolha um para viver melhor!", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return casaDentro(c, t) + cam(c, clarao(540, 860, 560, 0.8) + P("homem2", 330, 1245, 2.6, t, { cara: "riso", olhar: 0.6, pose: [[0, "maos"], [0.6, "aponta"]] }) + g(800, 960, 1.25 * pop(t, 0.2, 0.45), pedras(1)));
  }, { tr: "desliza", som: [[0.3, "estouro"]] }),
  { f: 8, ...fecho((t, d) => capela([540, 820, 1.06], t) + clarao(540, 800, 700, 0.85) + P("menino", 540, 1450, 4.2, t, { cara: "reza", pose: "ora", k: 4 }), "Os dez mandamentos no app."), t: "Senhor, ensinai-me o vosso caminho!" },
];
