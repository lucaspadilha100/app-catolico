// inclui: pecas-quaresma.js
const TITULO = "Setenta vezes sete";
const servo = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 4, ...o, roupa: { tunica: "#dccb9c", manto: "#4f7f9a", faixa: "#6b4426", barba: 1, cabelo: "#2f1f12", pele: 1, turbante: 0 } });
const colega = (x, y, s, t, o = {}) => P("homem2", x, y, s, t, { k: 7, ...o, roupa: { tunica: "#e3d3b0", manto: "#9ab08a", faixa: "#7d5230", barba: 0, pele: 2 } });
const rico = (x, y, s, t, o = {}) => P("rei", x, y, s, t, { k: 2, ...o });
const conta = (s = 1, u = 1) => g(0, 0, s, `<path d="M-90 -${n1(130 * u)} H90 V${n1(130 * u)} H-90Z" fill="#fbf0d2"/>${vezes(5, (i) => `<path d="M-60 ${-80 + i * 40} H${30 + (i % 2) * 26}" stroke="#a5824a" stroke-width="9" stroke-linecap="round" opacity="${u > 0.8 ? 1 : 0}"/>`)}<rect x="-104" y="${n1(-130 * u - 14)}" width="208" height="28" rx="14" fill="#d9b06a"/><rect x="-104" y="${n1(130 * u - 14)}" width="208" height="28" rx="14" fill="#d9b06a"/>`);

const planos = [
  { f: 0, t: "Quantas vezes eu preciso perdoar?", limpo: 1, som: [[0.3, "estouro"], [0.7, "estouro"], [1.1, "estouro"]], d: abertura("Perdoar", "quantas vezes?", (t, d) => {
    const c = zu(t, d, 1, 1.06, 540, 960);
    return adro([c[0], c[1] - 160, c[2]], t, "tarde", 540, 0.9) + cam(c, `<rect x="-900" y="1290" width="2900" height="1300" fill="#7cba66"/>` + P("menina2", 300, 1610, 3.1, t, { dir: 1, cara: "triste", olhar: -0.5, pose: "peito", k: 3 }) + P("menino", 780, 1610, 3.1, t, { dir: -1, cara: [[0, "triste"], [1.2, "surpresa"]], olhar: [[0, -0.4], [1, 0.6]], pose: [[0, "maos"], [1, "oferece"]], k: 5 }) + [1, 2, 3].map((n, i) => { const k = 0.3 + i * 0.4; return t > k && (i > 1 || t < k + 0.4) ? numero(n + "×", t - k, 540, 1000, 0.95) : ""; }).join(""));
  }, "O Evangelho em desenho") },
  Q(1, "Pedro fez essa pergunta a Jesus:", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 800);
    return colinas(c, t, "dia") + cam(c, P("pedro", 300, 1240, 2.5, t, { fala: 1, cara: "serio", olhar: 0.6, pose: [[0, "maos"], [0.7, "oferece"]] }) + P("jesus", 760, 1240, 2.6, t, { dir: -1, cara: "feliz", olhar: 0.6, pose: "peito" }));
  }, { tr: "luz", som: [[0.2, "passaros"]] }),
  Q(1, "“Até sete vezes?”", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 800);
    return colinas(c, t, "dia") + cam(c, P("pedro", 380, 1240, 2.7, t, { fala: 1, cara: "surpresa", olhar: 0.5, cima: 0.3, pose: [[0, "maos"], [0.4, "oferece"]] }) + g(820, 640 + S(t * 4) * 10, 1.4 * pop(t, 0.3, 0.45), txt(0, 0, 200, "7×", "#fff")));
  }, { som: [[0.4, "estouro"]] }),
  Q(2, "E Jesus respondeu:", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 800);
    return colinas(c, t, "ouro") + clarao(700, 700, 700, 0.7) + cam(c, P("pedro", 270, 1240, 2.3, t, { cara: "surpresa", olhar: 0.6, pose: "maos" }) + P("jesus", 720, 1240, 2.7, t, { dir: -1, fala: 1, cara: "feliz", olhar: 0.6, pose: [[0, "maos"], [0.4, "peito"]] }));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(2, "“Até setenta vezes sete vezes.”", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 800);
    return colinas(c, t, "ouro") + clarao(540, 700, 800, 0.8) + cam(c, P("jesus", 340, 1240, 2.7, t, { fala: 1, cara: "feliz", olhar: 0.5, pose: [[0, "maos"], [0.5, "oferece"]] }) + g(780, 620 + S(t * 4) * 10, 0.88 * pop(t, 0.5, 0.5), txt(0, 0, 200, "70×7", "#fff")));
  }, { som: [[0.5, "estouro"]] }),
  Q(3, "Não é conta para fazer:", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820), u = ease((t - 0.7) / 0.5);
    return casaDentro(c, t) + cam(c, P("menino", 300, 1285, 2.9, t, { cara: [[0, "surpresa"], [0.9, "riso"]], olhar: 0.7, cima: 0.4, pose: [[0, "escreve"], [0.8, "maos"]], k: 5 }) + g(740, 1240, 1.25, `<rect x="-230" y="-390" width="460" height="310" rx="16" fill="#8a5a34"/><rect x="-206" y="-366" width="412" height="262" rx="8" fill="#2f5f4c"/><path d="M-160 -80 L-190 10 M160 -80 L190 10" stroke="#8a5a34" stroke-width="24" stroke-linecap="round"/>` + op(1 - u, txt(0, -266, 96, "70 × 7", "#fff") + txt(0, -160, 84, "= ?", "#ffe28a")) + op(u, coracao(0, -226, 1.7, t))));
  }, { tr: "desliza", som: [[0.7, "estouro"]] }),
  Q(3, "é perdoar sempre.", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 820);
    return adro(c, t, "ouro", 540, 1) + clarao(540, 800, 800, 0.9) + cam(c, P("menina2", 330, 1270, 2.9, t, { cara: "riso", olhar: 0.6, pose: "estende", k: 3 }) + P("menino", 760, 1270, 2.9, t, { dir: -1, cara: "riso", olhar: 0.6, pose: "estende", k: 5 }) + coracao(545, 610, 1.6 * pop(t, 0.3, 0.45), t));
  }, { tr: "luz", som: [[0.2, "coro"], [0.6, "risada"]] }),
  Q(4, "E contou: um homem devia uma fortuna ao rei,", (t, d) => {
    const c = zu(t, d, 1, 1.08, 540, 820);
    return palacio(c, t) + cam(c, rico(280, 1230, 2.4, t, { cara: "serio", olhar: 0.6, pose: "maos" }) + servo(800, 1255, 2.3, t, { dir: -1, ajoelha: [[0, 0], [1.2, 0], [1.6, 1]], cara: "triste", fala: [[0, 0], [1.6, 1]], olhar: 0.5, cima: 0.5, pose: [[0, "maos"], [1.4, "ora"]] }) + g(540, 760, 1.35, conta(1, ease(t / 1))));
  }, { tr: "desliza", som: [[0.3, "batida"]] }),
  Q(4, "e o rei perdoou tudo.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820), u = ease((t - 0.3) / 0.6);
    return palacio(c, t) + clarao(540, 760, 800 * u, 0.9) + cam(c, rico(290, 1230, 2.5, t, { cara: "riso", olhar: 0.6, pose: "abre" }) + servo(800, 1240, 2.4, t, { dir: -1, cara: [[0, "surpresa"], [0.7, "riso"]], olhar: 0.5, pose: [[0, "maos"], [0.8, "peito"]] }) + op(1 - u, g(545 - 60 * u, 760 - 160 * u, 1.2, conta(1, 1 - u * 0.5), -30 * u)) + faiscas(545, 700, t, 0.4, 20, 380));
  }, { tr: "luz", som: [[0.3, "estouro"], [0.5, "coro"]] }),
  Q(5, "Mas ele não perdoou um colega", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 820);
    return mercado(c, t) + cam(c, servo(300, 1240, 2.5, t, { cara: "bravo", fala: 1, olhar: 0.6, pose: "nega" }) + colega(790, 1255, 2.4, t, { dir: -1, ajoelha: 1, cara: "triste", olhar: 0.5, cima: 0.5, pose: "ora" }));
  }, { tr: "desliza", som: [[0.2, "sombra"]] }),
  Q(5, "que lhe devia bem pouco.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return mercado(c, t) + cam(c, colega(540, 1240, 2.8, t, { cara: "triste", lagrima: 1, olhar: S(t * 2) * 0.4, cima: -0.4, pose: "oferece" }) + vezes(4, (i) => { const v = pop(t, 0.2 + i * 0.18, 0.3); return moeda(700 + (i % 2) * 60, 1060 - Math.floor(i / 2) * 50 + S(t * 3 + i) * 5, 1.4 * v, 0); }));
  }, { som: [[0.3, "estouro"], [0.6, "estouro"]] }),
  Q(6, "Deus já perdoou tanto a gente!", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return capela(c, t) + clarao(540, 420, 900, 0.8) + cam(c, clarao(500, 820, 600, 0.9) + P("mulher", 420, 1250, 2.7, t, { cara: [[0, "reza"], [0.9, "feliz"]], olhar: 0.5, cima: 0.6, pose: "peito" }));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  Q(7, "Perdoar não é fingir que não doeu.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 820, 480, 0.6) + P("homem2", 540, 1240, 2.8, t, { cara: "triste", lagrima: 1, olhar: S(t * 1.5) * 0.4, cima: -0.4, pose: [[0, "peito"], [1.2, "maos"]] }) + nuvem(lerp(560, 500, t / d), 470, 0.95, 0.9, "#4a4466"));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  Q(7, "É entregar essa dor a Deus", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820), u = ease((t - 0.3) / 1.3);
    return capela(c, t) + clarao(540, 380, 700 * u, 0.95) + cam(c, P("homem2", 380, 1250, 2.6, t, { cara: [[0, "triste"], [1.1, "reza"]], cima: 0.6, pose: [[0, "carrega"], [0.3, "ergue"]] }) + op(1 - u * 0.9, nuvem(lerp(300, 440, u), lerp(980, 380, u), 0.7, 0.95, "#4a4466")));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  Q(7, "e rezar por quem machucou.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return capela(c, t) + cam(c, clarao(560, 820, 620, 0.85) + P("homem2", 300, 1250, 2.5, t, { cara: "reza", ajoelha: 1, pose: "ora" }) + balao(570, 420, 1.05 * pop(t, 0.3, 0.4), g(0, 100, 0.62, P("mulher2", 0, 0, 1.25, t, { cara: "feliz", pose: "parado" })), 1));
  }, { tr: "funde", som: [[0.3, "estouro"], [0.7, "coro"]] }),
  Q(8, "Pensou em alguém agora?", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return colinas(c, t, "tarde") + cam(c, clarao(540, 820, 520, 0.7) + P("mulher", 540, 1245, 2.9, t, { cara: [[0, "feliz"], [0.6, "surpresa"]], olhar: [[0, 0.5], [0.8, -0.3]], cima: 0.4, pose: [[0, "maos"], [0.6, "peito"]] }));
  }, { tr: "desliza" }),
  Q(8, "Diga o nome dessa pessoa a Jesus.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return casaDentro(c, t, { noite: 1 }) + cam(c, naParede(590, 520, 1.05, t) + clarao(500, 860, 560, 0.7) + P("mulher", 270, 1250, 2.6, t, { cara: "reza", fala: 1, pose: "ora", olhar: 0.4, cima: 0.5 }));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  { f: 9, ...fecho((t, d) => colinas([540, 820, 1.06], t, "ouro") + clarao(540, 800, 700, 0.85) + P("menina2", 540, 1450, 4.2, t, { cara: "reza", pose: "ora", k: 4 }), "O Evangelho de cada dia no app."), t: "Jesus, ensinai-me a perdoar!" },
];
