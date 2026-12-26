// inclui: pecas-quaresma.js
const TITULO = "Cadê o Aleluia?";
const PALAVRA = "ALELUIA!";
const COR = ["#f6c95c", "#ff8fa6", "#7fc8e8", "#8fd08a", "#ffb06a", "#b9a2ff", "#f6c95c", "#ff8fa6"];
// cada letra é uma plaquinha; f(i) dá [x, y, escala, giro]
const letras = (f) => [...PALAVRA].map((ch, i) => { const [x, y, s, r] = f(i); return s <= 0 ? "" : g(x, y, s, `<rect x="-52" y="-64" width="104" height="128" rx="20" fill="#000" opacity=".16" transform="translate(5 8)"/><rect x="-52" y="-64" width="104" height="128" rx="20" fill="${COR[i]}"/>` + txt(0, 2, 100, ch, "#fff"), r); }).join("");
// o baú que guarda a palavra; u = 1 aberto
const bau = (s, u, dentro = "") => g(0, 0, s, `<ellipse cy="6" rx="250" ry="22" fill="#000" opacity=".18"/><path d="M-220 -170 Q-220 ${n1(-170 - 150 * u)} 0 ${n1(-180 - 150 * u)} Q220 ${n1(-170 - 150 * u)} 220 -170Z" fill="#6b4426"/>${u > 0.05 ? `<ellipse cy="-170" rx="206" ry="${n1(46 * u)}" fill="#3a2414"/>` : ""}${dentro}<path d="M-220 -172 H220 V0 H-220Z" fill="#8a5a34"/>${u < 0.5 ? `<path d="M-226 -176 Q-220 -290 0 -294 Q220 -290 226 -176Z" fill="#9a6538" opacity="${(1 - 2 * u).toFixed(2)}"/>` : ""}<path d="M-220 -172 H220 V-140 H-220Z M-160 -172 H-124 V0 H-160Z M124 -172 H160 V0 H124Z" fill="${OURO}"/><rect x="-34" y="-168" width="68" height="76" rx="12" fill="${OURO}"/><path d="M0 -146 V-112 M-14 -134 H14" stroke="#6b4426" stroke-width="9" stroke-linecap="round"/>`);
const ambao = (s = 1, cor = ROXO) => g(0, 0, s, `<path d="M-90 0 L-60 -300 H60 L90 0Z" fill="#a56d3f"/><path d="M-110 -300 L-130 -370 H130 L110 -300Z" fill="#8a5a34"/><path d="M-62 -300 H62 V-130 L0 -96 L-62 -130Z" fill="${cor}"/><path d="M0 -262 V-170 M-30 -232 H30" stroke="${OURO}" stroke-width="12" stroke-linecap="round"/>`);
const nota = (x, y, s, cor = "#fff") => g(x, y, s, `<ellipse cx="-14" cy="20" rx="20" ry="15" fill="${cor}"/><path d="M4 18 V-50 Q34 -40 34 -12" stroke="${cor}" stroke-width="10" fill="none" stroke-linecap="round"/>`);

const planos = [
  { f: 0, t: "Cadê o Aleluia? Sumiu da missa!", limpo: 1, som: [[0.4, "vento"], [1.1, "estouro"]], d: abertura("Cadê o", "Aleluia?", (t, d) => {
    const c = zu(t, d, 1, 1.06, 540, 960);
    return capela(c, t, { semAltar: 1 }) + cam(c, clarao(540, 1000, 560, 0.7) + letras((i) => { const v = cl((t - 0.7 - i * 0.12) / 0.5); return [120 + i * 120, 860 - 240 * v + S(t * 4 + i) * 10, 1 - v, S(t * 3 + i) * 7]; }) + P("menino", 250, 1600, 2.8, t, { cara: [[0, "riso"], [1, "surpresa"]], olhar: 0.3, cima: 0.7, pose: [[0, "maos"], [1, "procura"]] }) + P("idosa", 800, 1600, 2.3, t, { dir: -1, cara: [[0, "feliz"], [1.1, "surpresa"]], olhar: 0.3, cima: 0.6, pose: "maos", k: 4 }));
  }, "Você sabia? Em desenho") },
  Q(1, "Calma, ninguém esqueceu!", (t, d) => {
    const c = zu(t, d, 1.03, 1.14, 540, 820);
    return capela(c, t, { semAltar: 1 }) + cam(c, clarao(540, 800, 560, 0.8) + casula(ROXO, 380, 1240, 2.6, t, { cara: "riso", fala: 1, olhar: 0.5, pose: [[0, "maos"], [0.5, "abre"]] }) + P("menino", 850, 1290, 2.7, t, { dir: -1, cara: [[0, "surpresa"], [1, "riso"]], olhar: 0.5, cima: 0.4, pose: "maos", k: 4 }));
  }, { tr: "desliza", som: [[0.9, "risada"]] }),
  Q(2, "Aleluia quer dizer: louvai o Senhor!", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 800);
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 640, 900, 1) + raios(540, 640, 1300, t, 28, 0.5) + cam(c, letras((i) => [120 + i * 120, 520 + S(t * 4 + i * 0.7) * 26, pop(t, 0.05 + i * 0.1, 0.45), S(t * 3 + i) * 6]) + [["mulher", 190, 2.1], ["menino2", 420, 2.5], ["homem2", 660, 2.1], ["menina", 900, 2.5]].map(([p, x, s], i) => P(p, x, 1240 + (i % 2) * 22, s, t, { cara: "riso", cima: 0.6, pose: i % 2 ? "alegria" : "peito", k: i * 2 + 1 })).join(""));
  }, { tr: "luz", som: [[0.2, "estouro"], [0.5, "coro"]] }),
  Q(3, "É o canto alegre da Páscoa.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return cam(c, ceu("dia"), 0.08) + clarao(540, 760, 960, 1) + raios(540, 760, 1300, t, 30, 0.6) + cam(c, monte(1150, 14, 2, "#8fc277") + P("jesus", 540, 1260, 2.8, t, { cara: "riso", pose: "abre" }) + vezes(9, (i) => g(-60 + i * 150, 1250 + (i % 2) * 20, 1.3, flor(t, i, ["#fff", "#fff1a0"][i % 2]))) + vezes(4, (i) => nota(150 + i * 260, 430 + S(t * 3 + i * 2) * 40, 1.1 * pop(t, 0.2 + i * 0.15, 0.4), OURO)));
  }, { som: [[0, "coro"], [0.3, "passaros"]] }),
  Q(4, "Na Quaresma, a Igreja guarda essa palavra,", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 860), u = 1 - ease((t - d * 0.72) / 0.5), pos = (i) => { const v = ease((t - 0.1 - i * 0.16) / 0.7); return [lerp(120 + i * 120, 480 + (i % 4) * 40, v), lerp(480, 1080, v * v) - 90 * S(v * PI), v >= 0.98 ? 0 : 0.95 * (1 - 0.35 * v), S(t * 3 + i) * 6]; };
    return capela(c, t, { semAltar: 1 }) + cam(c, clarao(540, 1000, 520, 0.8) + letras(pos) + g(540, 1240, 1.1, bau(1, u)) + P("menina2", 150, 1290, 2.4, t, { cara: "feliz", olhar: 0.6, cima: 0.1, pose: "maos" }) + casula(ROXO, 930, 1240, 2.1, t, { dir: -1, cara: "feliz", olhar: 0.6, cima: -0.1, pose: "maos" }));
  }, { tr: "funde", som: [[0.3, "vento"], [2, "porta"]] }),
  Q(4, "como quem guarda a roupa da festa.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return casaDentro(c, t) + cam(c, clarao(640, 780, 560, 0.8) + `<rect x="430" y="330" width="500" height="830" rx="16" fill="#8a5a34"/><rect x="462" y="362" width="436" height="766" rx="8" fill="#4a2f22"/><path d="M462 440 H898" stroke="#c9a05a" stroke-width="16"/>` + [[570, "#fffaf0"], [700, "#f6c95c"], [810, "#ff8fa6"]].map(([x, k], i) => g(x, 440, 1.15, `<path d="M0 0 q-2 -30 18 -26" stroke="#c9a05a" stroke-width="8" fill="none"/><path d="M-20 20 Q0 6 20 20 L56 84 L78 400 Q0 424 -78 400 L-56 84Z" fill="${k}"/><path d="M-58 200 Q0 214 58 200" stroke="#000" stroke-opacity=".12" stroke-width="12" fill="none"/>`, S(t * 3 + i) * 3)).join("") + P("menina", 230, 1290, 2.8, t, { cara: "riso", olhar: 0.7, cima: 0.4, pose: [[0, "maos"], [0.6, "aponta"]] }));
  }, { som: [[0.2, "porta"]] }),
  Q(5, "Antes do Evangelho, entra outro canto,", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return capela(c, t, { semAltar: 1 }) + cam(c, clarao(540, 760, 620, 0.8) + [["homem2", 180, 2.2], ["mulher", 420, 2.2], ["menino2", 660, 2.6], ["mulher2", 890, 2.2]].map(([p, x, s], i) => P(p, x, 1245 + (i % 2) * 18, s, t, { fala: 1, cara: "feliz", cima: 0.3, olhar: 0.2, pose: "maos", k: i * 1.7 + 1, balanca: 0.4 })).join("") + vezes(5, (i) => { const v = (t * 0.5 + i / 5) % 1; return op(S(v * PI), nota(140 + i * 200 + S(v * 6) * 24, 620 - 260 * v, 1, "#fff")); }));
  }, { tr: "desliza", som: [[0.1, "coro"]] }),
  Q(5, "para receber Jesus, que vai falar.", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return capela(c, t, { semAltar: 1 }) + cam(c, clarao(640, 720, 640, 0.95) + raios(640, 760, 1000, t, 24, 0.35) + casula(ROXO, 640, 1160, 2.4, t, { cara: "feliz", olhar: -0.2, cima: -0.1, pose: "ora" }) + g(640, 1245, 1.15, ambao(1)) + g(640, 838, 0.75, livro(1, 9, { cruz: 1 })) + P("menina", 150, 1290, 2.4, t, { cara: "feliz", olhar: 0.7, cima: 0.4, pose: "ora" }) + P("idoso", 975, 1275, 1.75, t, { dir: -1, cara: "feliz", olhar: 0.7, cima: 0.3, pose: "peito", k: 3 }));
  }, { som: [[0.2, "coro"]] }),
  Q(6, "Dá até saudade, não é?", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 840);
    return capela(c, t, { semAltar: 1 }) + cam(c, clarao(540, 900, 520, 0.7) + g(700, 1240, 1.1, bau(1, 0)) + op(0.5 + 0.4 * S(t * 4), clarao(700, 1060, 300, 0.9)) + P("menino", 340, 1300, 3, t, { cara: "feliz", olhar: 0.6, cima: -0.4, pose: "peito" }));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  Q(7, "Mas, na noite da Vigília Pascal,", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820), u = ease((t - 0.2) / 1);
    return igreja(c, t) + multiplica("#2f2a5a", 0.78 - 0.25 * u) + cam(c, clarao(540, 560, 760 * u, 0.95) + g(540, 1240, 1.6, `<path d="M-60 0 H60 L40 -50 H-40Z" fill="#a8814c"/>` + g(0, -50, 1, cirio(t, 330, u) + `<path d="M0 -270 V-150 M-14 -232 H14" stroke="#c23a34" stroke-width="9" stroke-linecap="round"/>`)) + [["mulher", 130, 2.1], ["menina2", 330, 2.4], ["homem2", 770, 2.1], ["idosa", 960, 2.1]].map(([p, x, s], i) => P(p, x, 1260, s, t, { dir: x < 540 ? 1 : -1, cara: "feliz", olhar: 0.6, cima: 0.4, pose: "lampada", mao: g(6, 34, 0.42, cirio(t + i, 80, u)), k: i * 2 })).join(""));
  }, { tr: "funde", som: [[0.1, "vento"], [0.6, "coro"]] }),
  Q(7, "o padre canta três vezes, cada vez mais alto:", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 820), q = [0.2, d * 0.36, d * 0.68];
    return igreja(c, t) + clarao(540, 700, 800, 0.8) + cam(c, casula(ALVO, 540, 1240, 2.6, t, { fala: 1, cara: "feliz", cima: 0.4, pose: [[0, "maos"], [0.4, "abre"]] }) + q.map((ini, i) => { const k = pop(t, ini, 0.45); return [-1, 1].map((l) => op(k ? 0.95 : 0, `<path d="M${540 + l * (300 + i * 80)} ${860 - i * 130} q${l * 46} -80 0 -160" stroke="${OURO}" stroke-width="${22 + i * 6}" fill="none" stroke-linecap="round"/>`) + nota(540 + l * (240 + i * 100), 760 - i * 150 + S(t * 5 + i) * 10, k * (0.9 + i * 0.35), "#a8323f")).join(""); }).join(""));
  }, { tr: "luz", som: [[0.2, "coro"], [1.1, "coro"], [2, "coro"]] }),
  Q(7, "Aleluia!", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return igreja(c, t) + clarao(540, 560, 1000, 1) + raios(540, 560, 1300, t, 30, 0.6) + cam(c, letras((i) => [120 + i * 120, 440 + S(t * 6 + i * 0.7) * 26, pop(t, i * 0.05, 0.4), S(t * 4 + i) * 7]) + [["mulher", 150, 2.1], ["menino2", 350, 2.5], ["homem2", 560, 2.1], ["menina", 760, 2.5], ["idoso", 950, 2]].map(([p, x, s], i) => P(p, x, 1245 + (i % 2) * 20, s, t, { fala: 1, cara: "riso", cima: 0.6, pose: i % 2 ? "alegria" : "peito", k: i * 2 + 1 })).join("") + vezes(9, (i) => g(-60 + i * 150, 1290, 1.2, flor(t, i, ["#fff", "#fff1a0"][i % 2])))) + faiscas(540, 560, t, 0.1, 22, 520);
  }, { tr: "luz", som: [[0, "coro"], [0.1, "estouro"]] }),
  Q(8, "Até lá, guarde silêncio no coração", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 820);
    return cam(c, ceu("madrugada"), 0.08) + cam(c, estrelas(t, 60, 600), 0.15) + cam(c, monte(1130, 24, 2, "#6a5088") + clarao(540, 900, 640, 0.85) + P("mulher2", 540, 1440, 3.3, t, { cara: "reza", pose: "peito" }) + coracao(540, 1120, lerp(0.9, 1.6, ease(t / d)), t));
  }, { tr: "funde", som: [[0.1, "vento"]] }),
  Q(8, "e marque: 27 de março, à noite!", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return casaDentro(c, t) + cam(c, clarao(540, 620, 520, 0.8) + g(540, 610, 1.3 * pop(t, 0, 0.5), folhinha("27", "MARÇO", "#c9962f", 1, S(t * 3) * 3)) + (t > 1 ? g(540, 660, 1, `<ellipse rx="190" ry="140" fill="none" stroke="${RUBRO}" stroke-width="16" stroke-dasharray="1050" stroke-dashoffset="${n1(1050 * (1 - ease((t - 1) / 0.7)))}" stroke-linecap="round"/>`) : "") + P("homem", 180, 1250, 2.3, t, { olhar: 0.6, cima: 0.4, cara: "riso", pose: "aponta" }) + P("menina2", 890, 1285, 2.6, t, { dir: -1, olhar: 0.6, cima: 0.5, cara: "riso", pose: "alegria", k: 5 }));
  }, { tr: "desliza", som: [[0.1, "estouro"], [1, "vento"]] }),
  { f: 9, ...fecho((t, d) => capela([540, 820, 1.06], t, { semAltar: 1 }) + clarao(540, 800, 700, 0.85) + P("idosa", 540, 1440, 3.3, t, { cara: "reza", pose: "ora" }), "A Quaresma, dia a dia, no app."), t: "Senhor, preparai-nos para a Páscoa!" },
];
