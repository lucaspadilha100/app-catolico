// inclui: pecas-quaresma.js
const TITULO = "O que o padre diz nas Cinzas?";
const IDOSA = { k: 2, cara: "reza", pose: "ora" };

const planos = [
  { f: 0, t: "O que o padre diz quando põe as cinzas?", limpo: 1, som: [[0.3, "coro"]], d: abertura("O que o padre", "diz nas Cinzas?", (t, d) => {
    const c = zu(t, d, 1, 1.08, 540, 960, 540, 990), o = { ...IDOSA, dir: -1 };
    return capela(c, t, { semAltar: 1 }) + cam(c, clarao(540, 1040, 620, 0.8) + casula(ROXO, 310, 1590, 2.55, t, { olhar: 0.6, cara: "feliz", fala: [[0, 0], [0.6, 1]], pose: [[0, "maos"], [0.5, "aponta"], [1.5, "maos"]] }) + P("idosa", 745, 1600, 2.45, t, o) + (t > 1 ? naTesta("idosa", 745, 1600, 2.45, t, o, cruzCinza) : ""));
  }, "Você sabia? Em desenho") },
  Q(1, "Ele pode dizer uma de duas frases.", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 800);
    return capela(c, t) + cam(c, clarao(540, 640, 620, 0.7) + casula(ROXO, 540, 1230, 2.4, t, { fala: 1, cara: "feliz", pose: "abre" }) + [[190, 0.2], [890, 0.7]].map(([x, q], i) => g(x, 470 + S(t * 3 + i) * 10, 1.05 * pop(t, q, 0.5), `<path d="M-130 -90 H130 V80 H${i ? 40 : 20} L${i ? -70 : 70} 150 L${i ? -30 : -30} 80 H-130Z" fill="#fff"/>` + txt(0, 0, 130, String(i + 1), ROXO))).join(""));
  }, { tr: "luz", som: [[0.2, "estouro"], [0.7, "estouro"]] }),
  Q(1, "E as duas vêm da Bíblia!", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 780);
    return capela(c, t, { semAltar: 1 }) + cam(c, raios(540, 720, 1100, t, 26, 0.5) + clarao(540, 720, 640, 0.9) + g(540, 720 + S(t * 2) * 10, 1.35 * pop(t, 0, 0.5), livro(1, t, { cruz: 1 })) + P("menina", 170, 1270, 2.4, t, { olhar: 0.6, cima: 0.5, cara: "surpresa", pose: "maos" }) + P("menino2", 910, 1270, 2.4, t, { dir: -1, olhar: 0.6, cima: 0.5, cara: "riso", pose: "apontaAlto", k: 4 }) + faiscas(540, 720, t, 0.3, 16, 420));
  }, { som: [[0.1, "coro"]] }),
  Q(2, "A primeira está no livro do Gênesis:", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820);
    return cam(c, ceu("madrugada"), 0.08) + cam(c, estrelas(t, 60, 700), 0.15) + clarao(540, 300, 800, 0.9) + raios(540, 300, 1200, t, 24, 0.4) + cam(c, monte(1060, 40, 1, "#7a5a78"), 0.5) + cam(c, monte(1150, 16, 3, "#a5774f") + g(540, 860, 1.5, livro(1, t)) + faiscas(540, 800, t, 0.3, 14, 380));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  Q(2, "“Tu és pó, e ao pó hás de voltar.”", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 860);
    return cam(c, ceu("tarde"), 0.08) + clarao(540, 420, 900, 0.8) + cam(c, monte(1080, 40, 1, "#c98a62"), 0.5) + cam(c, monte(1160, 14, 3, "#b5794a") + P("homem2", 480, 1240, 2.5, t, { olhar: 0.5, cima: -0.4, cara: [[0, "surpresa"], [1.2, "feliz"]], pose: "estende", mao: `<path d="M-26 -6 Q0 -34 26 -6 Q0 10 -26 -6Z" fill="#a8743f"/>` }) + po(835, 965, t, 22));
  }, { som: [[0, "vento"]] }),
  Q(3, "Não é para dar medo.", (t, d) => {
    const c = zu(t, d, 1.05, 1.15, 540, 820);
    return capela(c, t, { semAltar: 1 }) + cam(c, clarao(540, 820, 560, 0.8) + casula(ROXO, 330, 1240, 2.6, t, { olhar: 0.6, cima: -0.2, cara: "riso", pose: [[0, "maos"], [0.4, "estende"]] }) + P("menino", 740, 1290, 3, t, { dir: -1, olhar: 0.6, cima: 0.5, cara: [[0, "surpresa"], [0.9, "riso"]], pose: "maos", k: 4 }));
  }, { tr: "desliza", som: [[0.9, "risada"]] }),
  Q(3, "É para lembrar: a vida é presente,", (t, d) => {
    const c = zu(t, d, 1, 1.1, 540, 800);
    return colinas(c, t, "ouro") + cam(c, clarao(540, 760, 760, 0.9) + raios(540, 700, 1100, t, 24, 0.35) + P("mulher", 380, 1230, 2.4, t, { olhar: 0.3, cara: "riso", pose: "carrega", colo: { acordado: 1 } }) + P("homem", 700, 1230, 2.4, t, { dir: -1, olhar: 0.5, cima: -0.2, cara: "riso", pose: "peito", k: 3 }) + coracao(540, 440 + S(t * 3) * 10, 1.2 * pop(t, 0.4, 0.5), t) + vezes(5, (i) => g(40 + i * 250, 1250, 1.1, flor(t, i, ["#fff", "#ffd0dc", "#fff1a0"][i % 3]))));
  }, { tr: "luz", som: [[0.2, "passaros"]] }),
  Q(3, "e nós precisamos de Deus.", (t, d) => {
    const c = zu(t, d, 1.35, 1, 540, 860);
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t), 0.15) + clarao(540, 260, 900, 0.9) + raios(540, 260, 1300, t, 24, 0.4) + cam(c, monte(1160, 20, 1, "#3d3a68") + P("homem2", 400, 1210, 1.7, t, { cima: 0.8, olhar: 0.2, cara: "feliz", pose: "peito" }) + P("mulher2", 590, 1220, 1.65, t, { cima: 0.8, cara: "feliz", pose: "ora", k: 4 }) + P("menina2", 750, 1225, 1.8, t, { dir: -1, cima: 0.8, cara: "surpresa", pose: "maos", k: 6 }));
  }, { tr: "funde", som: [[0, "coro"]] }),
  Q(4, "A segunda frase é de Jesus:", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 800);
    return cam(c, ceu("dia"), 0.08) + cam(c, `<rect x="-900" y="930" width="3600" height="300" fill="#4a9ac4"/>${vezes(9, (i) => `<path d="M${n1(-300 + i * 220 + S(t * 2 + i) * 14)} ${980 + (i % 3) * 36} q30 -14 60 0 t60 0" stroke="#bfe4f2" stroke-width="7" fill="none" stroke-linecap="round"/>`)}`, 0.6) + cam(c, monte(1130, 14, 2, "#8fc46a") + clarao(400, 800, 560, 0.8) + P("jesus", 390, 1225, 2.6, t, { fala: 1, olhar: 0.5, cara: "feliz", pose: [[0, "maos"], [0.5, "abre"]] }) + [["idoso", 760, 2], ["mulher", 950, 2]].map(([p, x, s], i) => P(p, x, 1235 + i * 16, s, t, { dir: -1, olhar: 0.6, cima: 0.2, cara: "feliz", pose: i ? "maos" : "peito", k: i * 3 + 1 })).join(""));
  }, { tr: "desliza", som: [[0, "passaros"]] }),
  Q(4, "“Fazei penitência e crede no Evangelho.”", (t, d) => {
    const c = zu(t, d, 1.02, 1.18, 540, 840);
    return colinas(c, t, "ouro") + cam(c, clarao(540, 840, 860, 0.95) + raios(540, 800, 1200, t, 26, 0.4) + P("jesus", 540, 1310, 2.9, t, { fala: 1, cara: "feliz", pose: [[0, "abre"], [d * 0.6, "peito"]], olhar: S(t * 2) * 0.3 }));
  }, { som: [[0.2, "coro"]] }),
  Q(5, "Fazer penitência é mudar o coração:", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 820), u = ease((t - 0.4) / (d - 0.8));
    return cam(c, ceu("noite"), 0.08) + op(u, cam(c, ceu("ouro"), 0.08)) + cam(c, monte(1130, 24, 2, "#7a6a92") + op(u, monte(1130, 24, 2, "#8fc277")) + clarao(540, 900, 300 + 520 * u, 0.9) + P("homem", 540, 1400, 3.3, t, { cara: [[0, "triste"], [d * 0.5, "feliz"]], pose: "peito", cima: [[0, -0.5], [d * 0.6, 0.3]] }) + coracao(540, 1070, lerp(0.8, 1.7, u), t));
  }, { tr: "funde", som: [[0.7, "coro"]] }),
  Q(5, "largar o pecado e voltar para Deus.", (t, d) => {
    const h = d * 0.42, x = t < h ? lerp(420, 330, t / h) : lerp(330, 620, ease((t - h) / (d - h))), c = zu(t, d, 1.02, 1.1, 480, 820, 600, 820);
    return adro(c, t, "ouro", 860, 1) + cam(c, vulto(-40, 1240, 1.3 - 0.5 * cl(t / d), t, 0.75 * (1 - 0.7 * cl(t / d))) + clarao(860, 1030, 480, 0.95) + P("homem", x, 1235, 2.4, t, { dir: t < h ? -1 : 1, anda: "anda", cara: [[0, "triste"], [h, "feliz"]], olhar: 0.5, cima: t < h ? -0.4 : 0.2 }));
  }, { som: [[0, "passos"], [1, "passaros"]] }),
  Q(6, "Hoje, quando receber as cinzas,", (t, d) => {
    const c = zu(t, d, 1, 1.12, 540, 800), o = { k: 5, cara: "reza", pose: "ora", dir: -1 };
    return capela(c, t, { semAltar: 1 }) + cam(c, clarao(560, 780, 520, 0.8) + casula(ROXO, 280, 1240, 2.6, t, { olhar: 0.6, fala: 1, cara: "feliz", pose: [[0, "maos"], [0.3, "aponta"], [1.3, "maos"]] }) + P("homem2", 720, 1245, 2.5, t, o) + (t > 0.8 ? naTesta("homem2", 720, 1245, 2.5, t, o, cruzCinza) : "") + P("menina", 985, 1290, 2.4, t, { dir: -1, cara: "feliz", pose: "ora", olhar: 0.5, cima: 0.3 }));
  }, { tr: "desliza", som: [[0, "passos"]] }),
  Q(6, "escute bem as palavras", (t, d) => {
    const c = zu(t, d, 1, 1.16, 540, 840), o = { k: 5, cara: "feliz", pose: "peito" };
    return capela(c, t, { semAltar: 1 }) + cam(c, clarao(540, 820, 620, 0.9) + P("homem2", 540, 1430, 3.5, t, o) + naTesta("homem2", 540, 1430, 3.5, t, o, cruzCinza) + vezes(3, (i) => { const v = (t * 0.9 + i / 3) % 1; return [-1, 1].map((l) => `<path d="M${n1(540 + l * (430 - 150 * v))} 590 q${l * -34} 60 0 120" stroke="#fff6d0" stroke-width="13" fill="none" stroke-linecap="round" opacity="${S(v * PI).toFixed(2)}"/>`).join(""); }));
  }),
  Q(6, "e responda por dentro: eu quero voltar!", (t, d) => {
    const c = zu(t, d, 1, 1.14, 540, 820), o = { k: 2, cara: [[0, "reza"], [1.1, "feliz"]], pose: "ora", cima: 0.2 };
    return capela(c, t) + cam(c, clarao(540, 700, 620, 0.9) + raios(905, 720, 700, t, 20, 0.35) + P("mulher", 420, 1240, 2.6, t, o) + naTesta("mulher", 420, 1240, 2.6, t, o, cruzCinza) + coracao(420, 420 + S(t * 3) * 8, 1.2 * pop(t, 0.6, 0.5), t));
  }, { tr: "funde", som: [[0.6, "coro"]] }),
  { f: 7, ...fecho((t, d) => capela([540, 820, 1.06], t, { semAltar: 1 }) + clarao(540, 800, 700, 0.85) + P("idoso", 540, 1440, 3.3, t, { cara: "reza", pose: "ora" }) + naTesta("idoso", 540, 1440, 3.3, t, { cara: "reza", pose: "ora" }, cruzCinza), "A Quaresma, dia a dia, no app."), t: "Senhor, eu quero voltar para vós!" },
];
