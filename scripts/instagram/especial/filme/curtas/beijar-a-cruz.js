// inclui: pecas-confissao.js
const TITULO = "Por que beijamos a cruz?";
const altarNu = `<rect x="270" y="1010" width="540" height="190" fill="#cbbba4"/><rect x="250" y="986" width="580" height="38" rx="6" fill="#ded1bb"/><path d="M540 1056 V1156 M506 1088 H574" stroke="#a8957a" stroke-width="12" stroke-linecap="round"/>`;
const beija = (tipo, x, y, s, t, o = {}) => ajoelhado(tipo, x, y, s, t, { tomba: 9 + S(t * 2) * 2, cara: "reza", pose: "peito", k: 5, ...o });
const pedestal = (x, y, h) => `<ellipse cx="${x}" cy="${y + h}" rx="130" ry="18" fill="#000" opacity=".16"/><path d="M${x - 46} ${y} H${x + 46} L${x + 64} ${y + h - 34} H${x - 64}Z" fill="#b98a5a"/><rect x="${x - 104}" y="${y + h - 36}" width="208" height="38" rx="8" fill="#a06b3d"/><rect x="${x - 64}" y="${y - 14}" width="128" height="26" rx="8" fill="#a06b3d"/>`;
const paulo = (x, y, s, t, o = {}) => P("idoso", x, y, s, t, { k: 2, ...o, roupa: { tunica: "#4f7a5a", manto: "#a8432f", faixa: "#33523c", cabelo: "#4a2f1c", pele: 1, aureola: 1 } });
const espada = (x, y, s, r) => g(x, y, s, `<path d="M-13 -40 L-13 -330 L0 -364 L13 -330 V-40Z" fill="#dfe5ea"/><path d="M0 -40 V-364 L13 -330 V-40Z" fill="#b9c4cc"/><rect x="-62" y="-48" width="124" height="20" rx="8" fill="${OURO}"/><rect x="-11" y="-30" width="22" height="78" rx="8" fill="#7d4f2a"/><circle cy="54" r="16" fill="${OURO}"/>`, r);
const retrato = (s) => g(0, 0, s, `<rect x="-88" y="-104" width="176" height="208" rx="10" fill="#8a5a34"/><rect x="-68" y="-84" width="136" height="168" fill="#e8dcc0"/><circle cy="-8" r="44" fill="${PELE[3]}"/><path d="M-50 6 Q-60 -66 0 -66 Q60 -66 50 6 Q40 -34 0 -36 Q-40 -34 -50 6Z" fill="#e9e4da"/><circle cx="-16" cy="-6" r="6" fill="${TINTA}"/><circle cx="16" cy="-6" r="6" fill="${TINTA}"/><path d="M-16 14 Q0 28 16 14" stroke="${TINTA}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-62 84 Q-50 40 0 40 Q50 40 62 84Z" fill="#7b6a8a"/>`);

const planos = [
  { f: 0, t: "Por que beijamos a cruz?", limpo: 1, som: [[0.3, "passos"], [1, "coro"]], d: abertura("Por que beijamos", "a cruz?", (t, d) => {
    const c = zoom(t, d, 1, 1.1, 540, 1050);
    return nave([c[0], c[1] - 180, c[2]], t) + cam(c, clarao(620, 1100, 620, 0.8) + pedestal(730, 1490, 130) + g(730, 1490, 1.05, cristoNaCruz(1, t)) + beija("menina", 530, 1660, 3.1, t, { cara: [[0, "feliz"], [0.9, "reza"]], cima: 0.4 }));
  }, "Quaresma em desenho") },
  Q(1, "Na Sexta-feira Santa, toda a Igreja", (t, d) => {
    const c = zoom(t, d, 1, 1.1, 540, 800);
    return nave(c, t, 0.45) + cam(c, clarao(540, 760, 560, 0.7) + altarNu + g(545, 1230, 1.35, cristoNaCruz(1, t)) + casula(RUBRO, 210, 1250, 2.2, t, { cara: "feliz", olhar: 0.6, cima: 0.4, pose: "ora" }) + P("mulher", 890, 1250, 2.1, t, { dir: -1, cara: "feliz", olhar: 0.6, cima: 0.5, pose: "ora", k: 5 }));
  }, { tr: "funde", som: [[0.1, "coro"]] }),
  Q(1, "venera a cruz de Jesus.", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return nave(c, t, 0.45) + cam(c, clarao(700, 860, 520, 0.7) + pedestal(740, 1030, 190) + g(740, 1030, 1.25, cristoNaCruz(1, t)) + beija("mulher", 545, 1290, 2.3, t) + P("homem2", 190, 1230, 1.9, t, { cara: "reza", pose: "ora", k: 8 }));
  }, { tr: "desliza", som: [[0.3, "coro"]] }),
  Q(2, "Não é a madeira que adoramos:", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 800);
    return nave(c, t) + cam(c, clarao(560, 780, 560, 0.7) + g(790, 1220, 1.4, madeiro(S(t * 1.6) * 1.5)) + confessor(330, 1250, 2.6, t, { fala: 1, cara: "feliz", olhar: 0.5, pose: [[0, "aponta"], [0.9, "maos"]] }));
  }, { tr: "luz", som: [[0.3, "batida"]] }),
  Q(2, "adoramos só a Deus.", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 800);
    return cam(c, ceu("ouro"), 0.08) + cam(c, vezes(9, (i) => nuvem(-420 + (i % 3) * 560 + S(t * 0.5 + i) * 26, 260 + Math.floor(i / 3) * 420, 1.7, 0.55, "#fff6df")), 0.4) + cam(c, luzViva(540, 620, 170, t) + ajoelhado("menina", 300, 1290, 2.7, t, { cara: "reza", cima: 0.8, k: 5 }) + ajoelhado("homem2", 790, 1290, 2, t, { dir: -1, cara: "reza", cima: 0.8, k: 8 }));
  }, { tr: "luz", som: [[0, "coro"]] }),
  Q(3, "Quem beija a foto da avó", (t, d) => {
    const c = zoom(t, d, 1, 1.14, 540, 820);
    return casaDentro(c, t) + cam(c, clarao(560, 860, 520, 0.8) + P("menina", 430, 1260, 3.4, t, { cara: [[0, "feliz"], [0.8, "reza"]], olhar: 0.7, pose: "oferece", tomba: 4, k: 5 }) + g(730 - 16 * ease((t - 0.7) / 0.4), 960, 1.25, retrato(1), 4));
  }, { tr: "funde", som: [[0.8, "estouro"]] }),
  Q(3, "não ama o papel: ama a avó.", (t, d) => {
    const c = zoom(t, d, 1, 1.14, 540, 820);
    return casaDentro(c, t) + cam(c, clarao(540, 820, 620, 0.8) + P("idosa", 720, 1240, 2.4, t, { dir: -1, cara: "riso", olhar: 0.6, cima: -0.3, pose: "estende", k: 3 }) + P("menina", 350, 1260, 3, t, { cara: "riso", olhar: 0.7, cima: 0.5, pose: "maos", k: 5 }) + coracao(550, 520, 1.5 * pop(t, 0.5), t));
  }, { som: [[0.6, "risada"]] }),
  Q(4, "Assim, o beijo na cruz é para Jesus,", (t, d) => {
    const c = zoom(t, d, 1, 1.14, 580, 800);
    return nave(c, t) + cam(c, raios(700, 680, 900, t, 24, 0.3) + pedestal(720, 1070, 160) + g(720, 1070, 1.3, cristoNaCruz(1, t)) + beija("menina", 540, 1300, 2.9, t) + coracao(330, 620, 1.1 * pop(t, 0.8), t));
  }, { tr: "funde", som: [[0.8, "coro"]] }),
  Q(4, "que nela morreu por nós.", (t, d) => {
    const c = zoom(t, d, 1, 1.14, 540, 760);
    return nave(c, t, 0.42) + cam(c, raios(540, 640, 1100, t, 26, 0.4) + g(540, 1190, 1.45, cristoNaCruz(1, t)));
  }, { tr: "funde", som: [[0, "vento"]] }),
  Q(5, "Ele nos amou até o fim.", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return cam(c, ceu("tarde"), 0.08) + cam(c, clarao(540, 720, 700, 0.8) + calvario(820, 940, 0.6, "#8a4a48") + `<rect x="-900" y="970" width="2900" height="1500" fill="#8a4a48"/>` + coracao(700, 560, 1.4 * pop(t, 0.3), t) + P("jesus", 400, 1240, 2.6, t, { cara: "feliz", olhar: 0.2, pose: "peito" }));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  Q(6, "São Paulo escreveu:", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 760, 620, 0.8) + monte(1100, 40, 1, "#c9a06a") + espada(200, 1150, 1.6, -8) + paulo(500, 1250, 2.7, t, { cara: "feliz", olhar: 0.2, fala: 1, pose: "oferece", mao: g(6, 0, 0.55, biblia(1)) }));
  }, { tr: "desliza", som: [[0.1, "estouro"]] }),
  Q(6, "“Deus me livre de me gloriar a não ser na cruz", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 800);
    return cam(c, ceu("ouro"), 0.08) + cam(c, raios(740, 720, 1000, t, 24, 0.4) + monte(1100, 40, 1, "#c9a06a") + g(760, 1200, 1.4, cristoNaCruz(1, t)) + paulo(330, 1250, 2.4, t, { cara: "riso", olhar: 0.7, cima: 0.4, fala: 1, pose: "maos" }));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  Q(6, "de nosso Senhor Jesus Cristo.”", (t, d) => {
    const c = zoom(t, d, 1.05, 1.25, 540, 660);
    return cam(c, ceu("ouro"), 0.08) + cam(c, raios(540, 640, 1100, t, 26, 0.45) + monte(1180, 40, 1, "#c9a06a") + g(540, 1210, 1.5, cristoNaCruz(1, t)));
  }),
  Q(7, "Hoje é sexta: beije a cruz", (t, d) => {
    const c = zoom(t, d, 1, 1.16, 540, 820), u = ease((t - 0.7) / 0.5);
    return casaDentro(c, t) + cam(c, clarao(560, 880, 520, 0.9) + P("menino2", 480, 1260, 3.6, t, { cara: [[0, "feliz"], [1, "reza"]], olhar: 0.6, pose: "segura", k: 2, tomba: 4 * u }) + g(660 - 30 * u, 1130 - 60 * u, 0.62, cristoNaCruz(1, t, { halo: 0 }), -10 * u));
  }, { tr: "desliza", som: [[1, "coro"]] }),
  Q(7, "e diga: obrigado, Jesus!", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return casaDentro(c, t) + cam(c, cruzNaParede(540, 480, 1.1) + clarao(540, 560, 420, 0.9) + P("menino2", 280, 1270, 2.9, t, { cara: "riso", cima: 0.6, olhar: 0.3, pose: "peito", fala: 1, k: 2 }) + P("mulher", 560, 1230, 2.1, t, { cara: "feliz", cima: 0.5, olhar: 0, pose: "ora", k: 5 }) + P("menina", 850, 1270, 2.9, t, { dir: -1, cara: "riso", cima: 0.6, olhar: 0.3, pose: "peito", fala: 1, k: 7 }));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  { f: 8, ...fecho((t, d) => nave([540, 820, 1.06], t) + raios(540, 740, 1100, t, 24, 0.4) + g(540, 1330, 1.7, cristoNaCruz(1, t)), "Reze a Via-Sacra no app."), t: "Nós vos adoramos, ó Cristo, e vos bendizemos!" },
];
