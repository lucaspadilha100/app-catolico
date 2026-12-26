// inclui: pecas-confissao.js
const TITULO = "O ato de contrição";
Object.assign(TIPOS.menino2, { pele: 1, cabelo: "#2e1d10" });
const nuvens = (c, t, n = "ouro") => cam(c, ceu(n), 0.08) + cam(c, vezes(9, (i) => nuvem(-420 + (i % 3) * 560 + S(t * 0.5 + i) * 26, 260 + Math.floor(i / 3) * 420, 1.7, 0.55, "#fff6df")), 0.4);
const mulherReza = (x, y, s, t, o = {}) => ajoelhado("mulher", x, y, s, t, { k: 5, ...o });

const planos = [
  { f: 0, t: "Você sabe rezar o ato de contrição?", limpo: 1, som: [[0.3, "coro"]], d: abertura("O ato de", "contrição", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 1050);
    return nave([c[0], c[1] - 180, c[2]], t) + cam(c, feixe(540, 300, 540, 1600, 90, 420, 0.7) + clarao(540, 1120, 560, 0.7) + mulherReza(560, 1620, 2.9, t, { cara: [[0, "feliz"], [1, "reza"]], pose: "ora" }));
  }, "Reze junto, em desenho") },
  Q(1, "Contrição é a dor de ter pecado", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 820, 560, 0.7) + P("mulher", 540, 1250, 2.9, t, { cara: "triste", cima: -0.3, pose: "batePeito", k: 5 }));
  }, { tr: "funde", som: [[0.4, "batida"], [1.6, "batida"]] }),
  Q(1, "com o propósito de não pecar mais.", (t, d) => {
    const x = lerp(220, 520, t / d), c = [lerp(480, 600, t / d), 820, 1.04];
    return adro(c, t, "madrugada", 880, 0.9) + cam(c, clarao(880, 1000, 620, 0.95) + P("mulher", x, 1240, 2.4, t, { anda: "anda", olhar: 0.6, cima: 0.3, cara: "feliz", k: 5 }));
  }, { som: [[0, "passos"], [0.5, "passaros"]] }),
  Q(2, "Reze comigo, devagar:", (t, d) => {
    const c = zoom(t, d, 1, 1.1, 540, 820);
    return nave(c, t) + cam(c, g(545, 1010, 0.95, cristoNaCruz(1, t)) + ajoelhado("menino2", 190, 1290, 2.5, t, { k: 2, cara: [[0, "feliz"], [0.9, "reza"]] }) + mulherReza(880, 1290, 2.1, t, { dir: -1, cara: [[0, "feliz"], [1, "reza"]] }));
  }, { tr: "luz", som: [[0, "coro"]] }),
  Q(3, "Senhor meu Jesus Cristo,", (t, d) => {
    const c = zoom(t, d, 1, 1.14, 540, 760);
    return nave(c, t, 0.42) + cam(c, raios(540, 640, 1100, t, 26, 0.4) + g(540, 1190, 1.45, cristoNaCruz(1, t)));
  }, { tr: "funde", som: [[0, "coro"]] }),
  Q(3, "Deus e homem verdadeiro,", (t, d) => {
    const c = zoom(t, d, 1.02, 1.12, 540, 820);
    return colinas(c, t, "ouro") + cam(c, raios(540, 700, 1100, t, 26, 0.45) + P("jesus", 540, 1240, 3, t, { olhar: 0, cara: "feliz", pose: [[0, "peito"], [0.4, "abre"]] }));
  }, { tr: "luz" }),
  Q(3, "Criador e Redentor meu,", (t, d) => {
    const c = zoom(t, d, 1, 1.45, 540, 760);
    return cam(c, ceu("noite"), 0.06) + cam(c, estrelas(t), 0.15) + cam(c, clarao(540, 740, 620, 0.9) + raios(540, 740, 900, t * 3, 26, 0.35) + g(540, 940, 1.55, mundo(1, S(t * 2) * 12)) + g(540, 720, 0.58, `<path d="M0 0 V-420 M-126 -290 H126" stroke="${OURO}" stroke-width="34" stroke-linecap="round"/>`));
  }, { tr: "funde", som: [[0, "vento"]] }),
  Q(4, "por serdes vós quem sois,", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 800);
    return nuvens(c, t) + cam(c, luzViva(540, 640, 150, t) + P("mulher", 540, 1330, 2.1, t, { cima: 0.9, cara: "feliz", pose: "maos", k: 5 }));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(4, "sumamente bom e digno de ser amado", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return colinas(c, t, "dia") + cam(c, clarao(540, 760, 560, 0.7) + P("jesus", 540, 1220, 2.5, t, { cara: "riso", pose: "abre", olhar: S(t * 2) * 0.5, cima: -0.4 }) + P("menina", 250, 1290, 2.3, t, { cara: "riso", olhar: 0.6, cima: 0.6, pose: "alegria", k: 2 }) + P("menino2", 830, 1290, 2.3, t, { dir: -1, cara: "riso", olhar: 0.6, cima: 0.6, pose: "maos", k: 7 }));
  }, { tr: "funde", som: [[0.2, "risada"], [0.6, "passaros"]] }),
  Q(4, "sobre todas as coisas,", (t, d) => {
    const c = zoom(t, d, 1, 1.4, 540, 820);
    return cam(c, ceu("madrugada"), 0.08) + cam(c, estrelas(t, 60, 700), 0.12) + cam(c, monte(1080, 40, 1, "#6a5a8a") + raios(540, 640, 800, t * 3, 24, 0.35) + coracao(540, 640, 3, t) + mulherReza(560, 1260, 2.1, t, { cara: "feliz", cima: 0.7 }));
  }, { tr: "funde" }),
  Q(5, "e porque vos amo e estimo,", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return nave(c, t) + cam(c, raios(545, 700, 900, t, 22, 0.3) + g(545, 1010, 0.95, cristoNaCruz(1, t)) + mulherReza(260, 1290, 2.2, t, { cara: "feliz", cima: 0.4, pose: "peito" }) + coracao(300, 620, 0.9 * pop(t, 0.2), t));
  }, { tr: "funde" }),
  Q(6, "pesa-me, Senhor, de todo o meu coração,", (t, d) => {
    const c = zoom(t, d, 1, 1.14, 540, 820);
    return nave(c, t, 0.5) + cam(c, clarao(540, 820, 560, 0.7) + mulherReza(560, 1280, 2.9, t, { cara: "triste", cima: -0.3, pose: "batePeito" }));
  }, { tr: "funde", som: [[0.6, "batida"], [1.8, "batida"]] }),
  Q(6, "de vos ter ofendido.", (t, d) => {
    const c = zoom(t, d, 1.02, 1.12, 540, 780);
    return cam(c, ceu("madrugada"), 0.08) + cam(c, clarao(540, 820, 620, 0.8) + calvario(540, 1030, 1.15) + `<rect x="-900" y="1090" width="2900" height="1300" fill="#4a2f38"/>` + mulherReza(560, 1290, 1.7, t, { cara: "triste", cima: 0.2 }));
  }, { tr: "funde", som: [[0, "vento"]] }),
  Q(7, "Proponho firmemente, ajudado com o auxílio", (t, d) => {
    const c = zoom(t, d, 1, 1.1, 540, 820), u = ease((t - 0.3) / 0.8);
    return colinas(c, t, "ouro") + cam(c, clarao(400, 780, 560, 0.8) + P("jesus", 340, 1240, 2.6, t, { olhar: 0.6, cima: -0.2, cara: "feliz", pose: "estende" }) + P("mulher", 780, 1240, 2.3, t, { dir: -1, ajoelha: [[0, 1], [0.4, 1], [1.3, 0]], olhar: 0.6, cima: 0.4, cara: "feliz", pose: "maos", k: 5 }));
  }, { tr: "luz", som: [[0.5, "coro"]] }),
  Q(7, "da vossa divina graça,", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 780);
    return nuvens(c, t) + cam(c, feixe(540, 420, 540, 1350, 50, 330, 0.8) + pombaDeLuz(540, 460, 1.35, t) + mulherReza(560, 1290, 2.3, t, { cara: "feliz", cima: 0.7 }));
  }, { tr: "funde", som: [[0, "vento"]] }),
  Q(7, "emendar-me e nunca mais vos tornar a ofender,", (t, d) => {
    const x = lerp(230, 520, t / d), c = [lerp(480, 600, t / d), 820, 1.04];
    return adro(c, t, "ouro", 880, 0.9) + cam(c, clarao(880, 1000, 460, 0.9) + P("mulher", x, 1240, 2.4, t, { anda: "anda", olhar: 0.6, cara: "feliz", k: 5 }));
  }, { tr: "desliza", som: [[0, "passos"], [0.9, "passaros"]] }),
  Q(8, "e espero alcançar o perdão das minhas culpas", (t, d) => {
    const c = zoom(t, d, 1, 1.08, 540, 760);
    return nave(c, t) + cam(c, aoPadre("mulher", 560, 1240, 0.98, t, { cara: "feliz", olhar: 0.7, pose: [[0, "colo"], [0.8, "conta"]] }, { cara: "reza", k: 5 }));
  }, { tr: "funde", som: [[0.6, "coro"]] }),
  Q(8, "pela vossa infinita misericórdia.", (t, d) => {
    const c = zoom(t, d, 1.02, 1.14, 540, 820);
    return colinas(c, t, "ouro") + cam(c, raios(540, 760, 1100, t, 26, 0.5) + P("jesus", 370, 1240, 2.6, t, { olhar: 0.6, cima: -0.1, cara: "riso", pose: [[0, "abre"], [0.6, "estende"]] }) + P("mulher", 790, 1240, 2.3, t, { dir: -1, olhar: 0.6, cima: 0.3, cara: "riso", pose: "ora", k: 5 }) + faiscas(590, 560, t, 0.5, 18, 300));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  Q(8, "Amém.", (t, d) => {
    const c = zoom(t, d, 1, 1.14, 540, 820);
    return nave(c, t) + cam(c, raios(545, 700, 900, t, 22, 0.35) + g(545, 1010, 0.95, cristoNaCruz(1, t)) + ajoelhado("menino2", 190, 1290, 2.5, t, { k: 2, cara: "riso", pose: "ora" }) + mulherReza(880, 1290, 2.1, t, { dir: -1, cara: "riso", pose: "ora" }));
  }, { tr: "funde", som: [[0, "coro"]] }),
  { f: 9, ...fecho((t, d) => nave([540, 820, 1.06], t) + clarao(540, 800, 700, 0.8) + P("mulher", 540, 1450, 3.2, t, { cara: "reza", pose: "ora", k: 5 }), "O ato de contrição está no app."), t: "Guarde este vídeo e reze antes da confissão!" },
];
