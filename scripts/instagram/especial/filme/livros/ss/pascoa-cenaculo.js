// inclui: pascoa-pecas.js
const LADOS = [[4, -330, 1200, 1.7], [2, -120, 1215, 1.85], [6, 1400, 1200, 1.7], [1, 1200, 1215, 1.85]];
const emVolta = (t, f = () => ({}), l = LADOS) => grupo(t, l, (i, x) => ({ dir: x < 540 ? 1 : -1, olhar: 0.8, ...f(i, x) }));
const frente = (t, f = () => ({}), a = 390) => apostolo(0, 540 - a, 1285, 2.05, t, { olhar: 0.8, ...f(0) }) + apostolo(3, 540 + a, 1285, 2.05, t, { dir: -1, olhar: 0.8, ...f(3) });

const planos = [
  Q(101, "Lc 24,36", "Ainda estavam falando disso,", (t, d) => {
    const c = zum(t, d, 1.02, 1.06);
    return cenaculoNoite(c, t, { escuro: 0.55 }) + cam(c, clarao(540, 960, 620, 0.8) + emVolta(t, (i) => ({ pose: "maos", cara: "feliz", fala: i === 2 ? 1 : 0 })) + viajante(1, 280, 1240, 2.05, t, { pose: "prega", fala: 1, cara: "riso", olhar: 0.7 }) + apostolo(3, 800, 1240, 2.05, t, { dir: -1, pose: "queixo", cara: "feliz", olhar: 0.7 }) + g(545, 1275, 1.5, lamparina(t)));
  }, { tr: "funde", musica: "sereno", som: [[0.2, "vento"]] }),
  Q(101, "Lc 24,36", "quando o próprio Jesus apareceu no meio deles e lhes disse:", (t, d) => {
    const k = 0.55, u = sai((t - k) / 0.8), c = chaves(t, [[0, 540, 810, 1.12], [d, 540, 780, 1]]);
    return cenaculoNoite(c, t, { escuro: 0.55 * (1 - u) }) + clarao(540, 760, 1200 * u, 0.9) + cam(c, emVolta(t, () => ({ pose: [[0, "maos"], [k + 0.1, "cobre"]], cara: [[0, "feliz"], [k, "surpresa"]] })) + op(cl(u * 1.7), jesus(540, 1205, 2.35, t, { pose: [[0, "maos"], [k + 0.7, "acolhe"]], cara: "riso" })) + frente(t, () => ({ pose: [[0, "maos"], [k + 0.1, "tapa"]], cara: [[0, "feliz"], [k, "surpresa"]], cima: 0.4 })));
  }, { tr: "luz", som: [[0.5, "coro"]] }),
  Q(103, "Lc 24,36", "“A paz esteja convosco.", (t, d) => cenaculoNoite([540, 700, 1.45], t) + clarao(540, 740, 1100, 0.7) + jesus(540, 1490, lerp(3.05, 3.25, ease(t / d)), t, { pose: "acolhe", cara: "riso", fala: [[0, 1], [d - 0.3, 0]], olhar: [[0, -0.4], [0.9, 0.3]], luz: 0.8 })),
  Q(103, "Lc 24,36", "Sou eu, não tenhais medo.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return cenaculoNoite([540, 760, 1.12], t) + cam(c, jesus(540, 1250, 2.55, t, { pose: [[0, "noPeito"], [1, "acolhe"]], cara: "riso", fala: [[0, 1], [d - 0.4, 0]], olhar: S(t * 2) * 0.5, luz: 0.8 }) + emVolta(t, () => ({ pose: "abraca", cara: "surpresa" })) + frente(t, () => ({ pose: [[0, "abraca"], [1.1, "ora"]], cara: [[0, "surpresa"], [1.3, "feliz"]], cima: 0.5 })));
  }),
  Q(104, "Lc 24,39", "“Olhai as minhas mãos", (t, d) => {
    const c = zum(t, d, 1, 1.06, 540, 800);
    return cenaculoNoite([540, 640, 1.7], t) + clarao(540, 700, 1000, 0.6) + cam(c, `<path d="M330 -300 H750 L960 2400 H120Z" fill="#fff"/><path d="M540 -300 H750 L960 2400 H560Z" fill="#fff6dc"/><path d="M226 1010 Q540 1060 854 1010 L860 1068 Q540 1120 220 1068Z" fill="#ffe28a"/><path d="M450 -300 L520 1020 M630 -300 L560 1020" stroke="#e6dcc8" stroke-width="12" fill="none"/>` + palma(250, 690, 1.9, -7, 1, t) + palma(830, 690, 1.9, 7, -1, t));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  Q(104, "Lc 24,39", "e os meus pés:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 840);
    return ret("#a56f42") + cam(c, `<rect x="-900" y="-300" width="2900" height="1000" fill="#d9bd8f"/><rect x="-900" y="700" width="2900" height="1700" fill="#a56f42"/>${vezes(12, (i) => `<path d="M${-700 + i * 230} 700 L${-1100 + i * 290} 2400" stroke="#7d4f2a" stroke-width="8" opacity=".5"/>`)}` + clarao(540, 800, 700, 0.7) + `<path d="M350 -300 H730 L804 560 H276Z" fill="#fff"/>` + pes(540, 830, 1.75, t) + `<path d="M470 -300 L440 690 M610 -300 L640 690" stroke="#e6dcc8" stroke-width="12" fill="none"/>`);
  }),
  Q(104, "Lc 24,39", "sou eu mesmo.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return cenaculoNoite([540, 760, 1.15], t) + cam(c, clarao(540, 800, 900, 0.7) + jesus(600, 1300, 2.6, t, { dir: -1, pose: "acolhe", cara: "riso", fala: 1, olhar: 0.6, luz: 0.8 }) + apostolo(0, 170, 1330, 2.35, t, { pose: "oferece", cara: "surpresa", lagrima: 1, olhar: 0.7, cima: -0.2 }) + apostolo(2, 1060, 1320, 2.2, t, { dir: -1, pose: "cobre", cara: "surpresa", olhar: 0.7 }));
  }),
  Q(106, "Jo 20,20", "E os discípulos se alegraram por ver o Senhor.", (t, d) => {
    const c = zum(t, d, 1.04, 0.99), sl = (i) => Math.abs(S(t * 6.5 + i * 1.3)) * 44;
    return cenaculoNoite(c, t) + clarao(540, 720, 1200, 0.9) + cam(c, grupo(t, [[4, -330, 1200 - sl(1), 1.7], [2, -120, 1215 - sl(2), 1.85], [6, 1400, 1200 - sl(3), 1.7], [1, 1200, 1215 - sl(4), 1.85]], (i, x) => ({ dir: x < 540 ? 1 : -1, pose: "alegria", cara: "riso", olhar: 0.7 })) + jesus(540, 1205, 2.35, t, { pose: "abre", cara: "riso", olhar: S(t * 2) * 0.6 }) + apostolo(0, 170, 1290 - sl(5), 2.05, t, { pose: "alegria", cara: "riso", lagrima: 1, olhar: 0.7 }) + apostolo(3, 910, 1290 - sl(6), 2.05, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 })) + faiscas(540, 640, t, 0.2, 30, 720);
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  Q(107, "Jo 20,21", "Jesus lhes disse de novo: “A paz esteja convosco.", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return cenaculoNoite(c, t) + cam(c, emVolta(t, () => ({ pose: "peito", cara: "riso" })) + jesus(540, 1205, 2.4, t, { pose: [[0, "maos"], [0.9, "bencao"]], cara: "riso", fala: [[0, 0], [0.9, 1]], luz: 0.9 }) + frente(t, () => ({ pose: "ora", cara: "riso", cima: 0.5 })));
  }, { tr: "funde" }),
  Q(107, "Jo 20,21", "Assim como o Pai me enviou, eu também vos envio.”", (t, d) => {
    const k = d * 0.5, u = ease((t - k) / 0.7), c = zum(t, d, 1.02, 1.07);
    return cenaculoNoite([540, 760, 1.1], t) + doAlto(t, 540, 1, 1.3) + cam(c, jesus(540, 1235, 2.55, t, { pose: [[0, "apontaAlto"], [k, "acolhe"]], cara: "riso", fala: 1, cima: [[0, 0.8], [k, -0.1]], olhar: [[0, 0], [k, 0.4]], luz: 0.9 }) + [[0, 120, 1], [3, 960, -1]].map(([i, x, l]) => feixe(540, 960, x, 1080, 30, 200, 0.55 * u) + clarao(x, 990, 330 * u, 0.8) + apostolo(i, x, 1310, 2.1, t, { dir: l, pose: "ora", cara: "riso", olhar: 0.7, cima: 0.5 })).join(""));
  }, { som: [[0.3, "coro"]] }),
  Q(109, "Jo 20,22", "Depois de dizer isso,", (t, d) => {
    const c = zum(t, d, 1, 1.05);
    return cenaculoNoite(c, t) + cam(c, clarao(400, 840, 640, 0.7) + jesus(300, 1235, 2.4, t, { pose: "noPeito", cara: "feliz", olhar: 0.7, cima: [[0, 0.7], [1, 0]], luz: 0.8 }) + grupo(t, [[2, 1230, 1215, 1.95], [1, 1020, 1225, 2], [3, 830, 1265, 2.05], [0, 640, 1290, 2.05]], () => ({ dir: -1, pose: "ora", cara: "feliz", olhar: 0.8, cima: 0.2 })));
  }, { tr: "funde" }),
  Q(109, "Jo 20,22", "soprou sobre eles e lhes disse:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), onda = (i) => { const u = cl((t - 0.2 - i * 0.1) / 1.2), y = 900 + (i - 2.5) * 62; if (u <= 0) return ""; const x2 = lerp(360, 1500, sai(u)); const p = `M330 ${n1(lerp(822, y, 0.2))} C560 ${n1(y - 60)} 760 ${n1(y + 70 + S(t * 3 + i) * 20)} ${n1(x2)} ${n1(y + S(t * 3 + i) * 26)}`; return `<g fill="none" stroke-linecap="round" opacity="${(0.9 * (1 - Math.max(0, u - 0.8) * 1.5)).toFixed(2)}"><path d="${p}" stroke="#e9b84e" stroke-width="${22 - (i % 3) * 3}" opacity=".45"/><path d="${p}" stroke="#fff" stroke-width="${12 - (i % 3) * 2}"/></g>`; };
    return cenaculoNoite([400, 760, 1.15], t) + cam(c, clarao(260, 800, 620, 0.7) + jesus(230, 1300, 2.65, t, { pose: "maos", cara: "sereno", fala: 1, olhar: 0.8, luz: 0.7 }) + apostolo(1, 1170, 1240, 2.05, t, { dir: -1, pose: "noPeito", cara: "reza", balanca: 1 }) + apostolo(3, 950, 1300, 2.15, t, { dir: -1, pose: "noPeito", cara: [[0, "surpresa"], [1, "feliz"]], olhar: 0.7 }) + apostolo(0, 690, 1330, 2.15, t, { dir: -1, pose: "ora", cara: [[0, "surpresa"], [1, "riso"]], olhar: 0.7, cima: 0.3 }) + vezes(6, onda));
  }, { som: [[0.2, "vento"], [0.9, "vento"]] }),
  Q(111, "Jo 20,22", "“Recebei o Espírito Santo.", (t, d) => {
    const u = sai(t / 1), c = zum(t, d, 1.03, 1);
    return cenaculoNoite(c, t) + clarao(540, 480, 1000, 0.55) + cam(c, vezes(7, (i) => feixe(540, 460, -260 + i * 267, 1240, 20, 130, 0.35 * u)) + jesus(540, 1215, 2.1, t, { pose: "bencao", cara: "riso", fala: 1, luz: 0.7 }) + pombaDeLuz(540, lerp(260, 400, u), 1.1, t) + emVolta(t, () => ({ pose: "ergue", cara: "riso", cima: 0.9 })) + frente(t, () => ({ pose: "ora", cara: "riso", cima: 0.9 }))) + poeira(t, 26);
  }, { tr: "luz", pausa: 0.3, som: [[0.1, "coro"], [0.5, "vento"]] }),
  Q(112, "Jo 20,23", "Àqueles a quem perdoardes os pecados,", (t, d) => {
    const u = ease((t - 0.8) / 1), c = zum(t, d, 1, 1.06);
    return vila(c, t) + doAlto(t, 520, 0.8, 1.1) + cam(c, clarao(520, 900, 560, 0.7) + apostolo(0, 330, 1235, 2.25, t, { pose: [[0, "maos"], [0.6, "estende"]], fala: 1, cara: "sereno", olhar: 0.6, cima: -0.4 }) + P("homem", 700, 1265, 2.15, t, { dir: -1, ajoelha: 1, pose: "noPeito", cara: [[0, "triste"], [1.5, "sereno"]], lagrima: 1, inclina: lerp(12, 3, u), roupa: { tunica: "#9a8f80", manto: "#6f6678" } }) + op(1 - u, g(735, lerp(870, 700, u), 1.1, `<path d="M-90 30 Q-110 -30 -50 -50 Q-20 -96 40 -66 Q104 -60 96 0 Q90 44 0 44 Q-70 48 -90 30Z" fill="#5a5368"/>`)));
  }, { tr: "funde", som: [[0.6, "vento"]] }),
  Q(112, "Jo 20,23", "os pecados lhes serão perdoados;", (t, d) => {
    const c = zum(t, d, 1.03, 1.08);
    return vila([540, 760, 1.15], t) + doAlto(t, 620, 1, 1.3) + cam(c, clarao(560, 860, 720, 0.9) + apostolo(0, 330, 1310, 2.4, t, { pose: "abraca", cara: "riso", olhar: 0.7 }) + P("homem", 720, 1310, 2.4, t, { dir: -1, pose: "alegria", cara: "riso", lagrima: 1, cima: 0.7, roupa: { tunica: "#f7f1e6", manto: "#9fc4a8" } })) + faiscas(700, 700, t, 0.1, 22, 460) + borboletas(t, 3, 160, 560);
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(112, "Jo 20,23", "e àqueles a quem os retiverdes,", (t, d) => cenaculoNoite([540, 700, 1.4], t, { escuro: 0.2 }) + clarao(540, 740, 900, 0.7) + jesus(540, 1490, lerp(3.05, 3.2, ease(t / d)), t, { pose: [[0, "leva"], [1.3, "noPeito"]], cara: "sereno", fala: 1, olhar: [[0, 0.5], [1.2, -0.3]], luz: 0.6 }), { tr: "funde" }),
  Q(112, "Jo 20,23", "eles lhes serão retidos.”", (t, d) => {
    const c = zum(t, d, 1, 1.06);
    return cenaculoNoite(c, t, { escuro: 0.15 }) + cam(c, jesus(540, 1205, 2.4, t, { pose: "acolhe", cara: "sereno", fala: [[0, 1], [d - 0.4, 0]], olhar: S(t * 2) * 0.5, luz: 0.8 }) + emVolta(t, () => ({ pose: "peito", cara: "sereno" })) + frente(t, () => ({ pose: "noPeito", cara: "sereno", cima: 0.5 })));
  }),
];
