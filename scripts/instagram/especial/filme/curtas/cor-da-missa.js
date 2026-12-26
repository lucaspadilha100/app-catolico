// inclui: pecas.js
const TITULO = "Por que a cor da missa muda?";
const Q = (f, t, d, o = {}) => ({ f, t, d, ...o });
// a igreja com panos da cor do tempo, dos dois lados do altar
const nave = (c, t, cor, o = {}) => igreja(c, t) + cam(c, [40, 1040].map((x, i) => `<path d="M${x - 110} 150 H${x + 110} V${n1(860 + S(t * 1.8 + i) * 8)} L${x} ${n1(930 + S(t * 1.8 + i) * 10)} L${x - 110} ${n1(860 + S(t * 1.8 + i + 1) * 8)}Z" fill="${cor}"/><path d="M${x - 110} 150 H${x + 110} V178 H${x - 110}Z" fill="${OURO}"/><path d="M${x} 420 V640 M${x - 54} 490 H${x + 54}" stroke="${OURO}" stroke-width="16" stroke-linecap="round"/>`).join(""), 0.92) + (o.semAltar ? "" : cam(c, altar(t) + `<path d="M430 992 H650 V1130 L540 1180 L430 1130Z" fill="${cor === ALVO ? "#fff3cf" : cor}"/><path d="M540 1040 V1120 M512 1068 H568" stroke="${OURO}" stroke-width="12" stroke-linecap="round"/>`));
const CORES = [VERDE, RUBRO, ALVO, ROXO];

const planos = [
  { f: 0, t: "Por que o padre troca de cor?", limpo: 1, som: [[0.75, "vento"], [1.45, "vento"]], d: abertura("Por que a cor", "da missa muda?", (t, d) => {
    const c = chaves(t, [[0, 540, 960, 1], [d, 540, 1000, 1.05]]), i = Math.min(3, Math.floor(t / 0.7)), q = (t % 0.7) / 0.18, larg = i < 3 || q < 1 ? 0.25 + 0.75 * Math.abs(C(Math.min(1, q) * PI)) : 1;
    return igreja(c, t) + cam(c, clarao(500, 960, 640, 0.7) + g(500, 0, [larg, 1], casula(CORES[i], 0, 1530, 2.5, t, { cara: "riso", pose: "abre" })) + (q < 1 ? faiscas(500, 1330, (t % 0.7) + 0.1, 0, 12, 420, i) : "") + P("menino2", 910, 1550, 2.3, t, { dir: -1, cara: "surpresa", olhar: 0.7, cima: 0.3, pose: "grita", k: 5 }));
  }, "Você sabia? Em desenho") },
  Q(1, "Não é moda, nem gosto dele!", (t, d) => {
    const c = chaves(t, [[0, 540, 840, 1.02], [d, 540, 840, 1.12]]);
    return casaDentro(c, t) + cam(c, `<path d="M370 420 H1020" stroke="#8a5a34" stroke-width="20" stroke-linecap="round"/>` + [ALVO, RUBRO, VERDE, ROXO].map((k, i) => g(450 + i * 160, 420, 1, `<path d="M0 0 q-2 -34 20 -30" stroke="#5c3b22" stroke-width="8" fill="none"/><path d="M-20 20 Q0 6 20 20 L74 92 L58 330 Q0 352 -58 330 L-74 92Z" fill="${k}"/><path d="M0 22 V338" stroke="${OURO}" stroke-width="15"/>`, S(t * 3 + i) * 4)).join("") + P("padre", 230, 1250, 2.4, t, { olhar: [[0, 0.6], [0.9, 0]], cara: "riso", pose: [[0, "parado"], [0.7, "abre"]], k: 3, roupa: { estola: undefined, pele: 2, cabelo: "#2a1a10", tunica: "#ffffff", manto: "#ffffff", faixa: "#d9cdb8" } }) + P("menina", 760, 1290, 2.4, t, { dir: -1, olhar: 0.5, cima: 0.5, cara: "riso", pose: "maos" }));
  }, { som: [[0.7, "risada"]] }),
  Q(1, "Cada cor conta o que a Igreja celebra.", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1], [d, 540, 780, 1.1]]), i = Math.min(3, Math.floor(t / (d / 4)));
    return nave(c, t, CORES[(i + 2) % 4]) + cam(c, raios(540, 700, 900, t, 20, 0.4) + casula(CORES[(i + 2) % 4], 540, 1230, 2.6, t, { pose: "abre", cara: "feliz", cima: 0.2 }));
  }, { som: [[0.2, "coro"]] }),
  Q(2, "Branco é dia de festa: Natal, Páscoa,", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.02], [d, 540, 820, 1.12]]), u = t < d * 0.62;
    return (u ? estabulo(c, t) + cam(c, clarao(540, 960, 620, 0.9) + raios(540, 960, 760, t, 20, 0.45) + P("maria", 240, 1200, 2.2, t, { ajoelha: 1, pose: "ora", olhar: 0.5, cima: -0.5, k: 2 }) + P("jose", 850, 1200, 2.2, t, { dir: -1, pose: "ora", olhar: 0.5, cima: -0.5, k: 4 }) + g(540, 1110, 1.5, cocho(t))) : cam(c, ceu("ouro"), 0.08) + raios(540, 760, 1400, t, 32, 0.6) + cam(c, clarao(540, 760, 960, 1) + P("jesus", 540, 1370, 3, t, { cara: "riso", pose: "abre" }) + vezes(8, (i) => g(-20 + i * 160, 1240, 1.3, flor(t, i, "#fff"))))) + (u ? "" : ret("#fff6d6", 1 - ease((t - d * 0.62) / 0.35)));
  }, { tr: "luz", som: [[0, "coro"]] }),
  Q(2, "Nossa Senhora.", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1], [d, 540, 780, 1.14]]);
    return cam(c, ceu("dia"), 0.08) + raios(540, 720, 1300, t, 28, 0.5) + cam(c, clarao(540, 760, 800, 0.9) + nuvem(-80 + t * 20, 1160, 2.5) + nuvem(580, 1180, 2.6) + P("maria", 540, 1390, 3, t, { cara: "feliz", pose: [[0, "ora"], [0.5, "abre"]] }));
  }),
  Q(3, "Vermelho é do Espírito Santo, em Pentecostes,", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1], [d, 540, 800, 1.12]]), u = ease((t - 0.3) / 0.8);
    return ret("#8a2f2a") + cam(c, `<rect x="-900" y="-400" width="2900" height="1560" fill="#b5483a"/><rect x="-900" y="1140" width="2900" height="1300" fill="#7d3a2a"/>` + clarao(540, 420, 900, 0.95) + raios(540, 420, 1300, t, 30, 0.55) + g(540, 330 + S(t * 2) * 12, 1.7, ave(t)) + [["andre", 90, 1190, 2], ["pedro", 300, 1210, 2.1], ["maria", 540, 1240, 2.3], ["evangelista", 790, 1210, 2.1], ["tiago", 1000, 1190, 2]].map(([p, x, y, s], i) => P(p, x, y, s, t, { k: i * 1.6 + 1, cara: [[0, "surpresa"], [1.1, "riso"]], cima: 0.6, olhar: (540 - x) / 900, pose: i === 2 ? "ora" : "maos", roupa: i === 3 ? { aureola: 0 } : {} }) + g(x, y - 330 * s + (i === 2 ? -10 : 0) + 30 * s - 90 * (1 - u), 0.8 * u, chama(t + i))).join(""));
  }, { tr: "luz", som: [[0, "vento"], [0.6, "coro"]] }),
  Q(3, "e dos mártires, que deram a vida por Jesus.", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.12], [d, 540, 820, 1]]);
    return nave(c, t, RUBRO, { semAltar: 1 }) + cam(c, feixe(540, -200, 540, 1300, 120, 520, 0.6) + [["estevao", 250, 2.3], ["mulher", 540, 2.4], ["homem2", 830, 2.3]].map(([p, x, s], i) => P(p, x, 1235, s, t, { k: i * 2 + 1, cara: "feliz", cima: [[0, 0], [0.8, 0.5]], pose: "peito", roupa: { aureola: 1, ...(i === 1 ? { tunica: "#f3dccf", manto: "#d9a94a", veu: "#fdf3e4" } : i === 2 ? { tunica: "#e7c9a0", manto: "#6b4a8a" } : {}) } }) + g(x - 70 * s, 1235 - 70 * s, 0.75 * s / 2.3, palma(1, -14 + S(t * 2 + i) * 4))).join(""));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  Q(4, "Verde é do Tempo Comum,", (t, d) => {
    const x = lerp(260, 700, t / d), c = [x + 40, 820, 1.05];
    return colinas(c, t, "dia") + cam(c, vezes(5, (i) => g(-60 + i * 330, 1150, 1 + (i % 2) * 0.2, arvore(t, i))) + casula(VERDE, x, 1220, 2.4, t, { anda: "anda", cara: "riso", olhar: 0.5, pose: "acena" }) + P("menino", x - 250, 1245, 2.4, t, { anda: "anda", cara: "riso", olhar: 0.5, k: 1 }) + P("idosa", x + 270, 1225, 2, t, { anda: "anda", cara: "feliz", olhar: -0.3, k: 6 }));
  }, { tr: "desliza", som: [[0, "passaros"]] }),
  Q(4, "que ocupa a maior parte do ano.", (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1], [d, 540, 760, 1.08]]), n = Math.floor(52 * ease(t / (d * 0.75)));
    const cs = [...Array(4).fill(ROXO), ...Array(3).fill(ALVO), ...Array(5).fill(VERDE), ...Array(6).fill(ROXO), ...Array(8).fill(ALVO), ...Array(26).fill(VERDE)];
    return colinas(c, t, "ouro") + cam(c, clarao(540, 660, 700, 0.8) + cs.map((k, i) => { if (i > n) return ""; const a = -PI / 2 + (i / 52) * 2 * PI, b = a + (2 * PI) / 52 + 0.006, p = (r, q) => `${n1(540 + C(q) * r)} ${n1(660 + S(q) * r)}`; return `<path d="M${p(210, a)} L${p(370, a)} A370 370 0 0 1 ${p(370, b)} L${p(210, b)} A210 210 0 0 0 ${p(210, a)}Z" fill="${k}" stroke="#7d5230" stroke-width="2.500"/>`; }).join("") + `<circle cx="540" cy="660" r="206" fill="#fffdf6"/>` + txt(540, 630, 72, "O ANO", "#3a2212") + txt(540, 706, 52, "DA IGREJA", "#a8323f") + P("menina", 190, 1290, 2.1, t, { cima: 0.6, olhar: 0.5, cara: "surpresa", pose: "apontaAlto" }) + P("menino2", 890, 1290, 2.1, t, { dir: -1, cima: 0.6, olhar: 0.5, cara: "riso", pose: "maos", k: 4 }));
  }, { som: [[0, "vento"]] }),
  Q(5, "E o roxo é do Advento e da Quaresma,", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1], [d, 540, 840, 1.14]]);
    return nave(c, t, ROXO) + multiplica("#b9a0d8", 0.35) + cam(c, clarao(540, 860, 620, 0.7) + casula(ROXO, lerp(300, 540, ease(t / 1)), 1240, 2.7, t, { anda: t < 1 ? "anda" : 0, pose: t < 1 ? undefined : "ora", cara: [[0, "feliz"], [1.1, "reza"]], olhar: 0.2 }));
  }, { tr: "funde", som: [[0, "passos"]] }),
  Q(5, "tempos de preparar o coração.", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1], [d, 540, 860, 1.14]]);
    return cam(c, ceu("madrugada"), 0.08) + cam(c, monte(1130, 24, 2, "#6a5088") + clarao(540, 900, 640, 0.85) + P("mulher2", 540, 1470, 3.4, t, { cara: [[0, "feliz"], [0.9, "reza"]], pose: [[0, "maos"], [0.8, "peito"]], cima: -0.2 }) + coracao(540, 1120, lerp(0.9, 1.7, ease(t / d)), t));
  }),
  Q(6, "E é nesta quarta-feira, com as Cinzas,", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1], [d, 540, 800, 1.12]]);
    return casaDentro(c, t) + cam(c, clarao(540, 620, 520, 0.8) + g(540, 640, 1.35 * pop(t, 0, 0.5), folhinha("10", "FEVEREIRO", ROXO, 1, S(t * 3) * 3)) + P("homem", 180, 1250, 2.3, t, { olhar: 0.6, cima: 0.4, cara: "surpresa", pose: "maos", k: 2 }) + P("menina2", 890, 1280, 2.6, t, { dir: -1, olhar: 0.6, cima: 0.5, cara: "riso", pose: "apontaAlto", k: 5 }));
  }, { tr: "desliza", som: [[0.1, "estouro"]] }),
  Q(6, "que sai o verde e entra o roxo!", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.02], [d, 540, 820, 1.12]]), u = ease((t - d * 0.4) / 0.7), x = lerp(-300, 1500, u), id = "corte";
    const cenaCor = (k) => nave(c, t, k) + cam(c, casula(k, 540, 1240, 2.7, t, { cara: "feliz", pose: "abre", cima: 0.2 }));
    return cenaCor(VERDE) + `<clipPath id="${id}"><rect x="-200" y="-200" width="${n1(Math.max(1, x + 200))}" height="2400"/></clipPath><g clip-path="url(#${id})">${cenaCor(ROXO)}</g>` + (u > 0 && u < 1 ? `<rect x="${n1(x - 14)}" y="-100" width="28" height="2200" fill="#fff6d0" opacity=".9"/>` + clarao(x, 760, 320, 0.8) : "");
  }, { som: [[1, "vento"]] }),
  Q(7, "Repare na cor quando o padre entrar", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1], [d, 540, 840, 1.1]]), y = lerp(1060, 1220, t / d);
    return nave(c, t, ROXO, { semAltar: 1 }) + cam(c, clarao(540, 760, 520, 0.7) + `<path d="M430 1150 H650 L860 2300 H220Z" fill="#8a4aa8"/>` + casula(ROXO, 540, y, lerp(1.5, 2.3, t / d), t, { anda: "anda", pose: "ora", cara: "feliz" }) + P("idoso", 110, 1290, 2.3, t, { olhar: 0.7, cima: 0.2, cara: "riso", pose: "peito", k: 2 }) + P("menino", 280, 1330, 2.6, t, { olhar: 0.7, cima: 0.3, cara: "surpresa", pose: "maos", k: 1 }) + P("mulher", 960, 1290, 2.3, t, { dir: -1, olhar: 0.7, cima: 0.2, cara: "riso", pose: "ora", k: 6 }));
  }, { tr: "funde", som: [[0, "passos"]] }),
  Q(7, "e conte o segredo a quem estiver ao seu lado.", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1], [d, 560, 880, 1.16]]);
    return nave(c, t, ROXO, { semAltar: 1 }) + cam(c, P("menino", 360, 1340, 3.5, t, { olhar: 0.8, cima: 0.3, fala: [[0, 0], [0.4, 1]], tomba: 5, pose: [[0, "maos"], [0.4, "estende"]], k: 1 }) + P("idoso", 790, 1290, 2.8, t, { dir: -1, olhar: 0.6, cima: -0.4, cara: [[0, "feliz"], [1.2, "surpresa"], [1.9, "riso"]], inclina: -6, pose: "peito", k: 2 }));
  }, { som: [[1.9, "risada"]] }),
  { f: 8, ...fecho((t, d) => nave([540, 820, 1.06], t, ROXO, { semAltar: 1 }) + casula(ROXO, 540, 1430, 3, t, { cara: "feliz", pose: "acena" }), "A cor de cada dia está no app."), t: "Boa preparação para a Quaresma!" },
];
