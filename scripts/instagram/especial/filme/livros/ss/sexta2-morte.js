// inclui: sexta2-pecas.js
const TREVA2 = { treva: 0.85, luzTreva: [540, 520, 600, 0.8] };
const MADE = { mad: "#1c1a33" };
const TODOS2 = [["mulher", 1], ["idoso", 1], ["menino", 1], ["homem", 0], ["menina", 1], ["homem2", 1], ["idosa", 1], ["pastor", 1], ["mulher2", 1], ["menino2", 1]];
const rolo2 = (t, x, y, s, u, k = 5) => g(x, y, s, rolo(t, 1, u, k));
const espigas2 = (x, y, s, u) => g(x, y, s, [-1, 1].map((l) => `<path d="M0 0 Q${l * 30} -30 ${n1(l * 74 * u)} ${n1(-74 * u)}" stroke="#7fae5f" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M${n1(l * 70 * u)} ${n1(-70 * u)} q${l * 56 * u} ${-6 * u} ${l * 66 * u} ${-56 * u} q${-l * 58 * u} ${-4 * u} ${-l * 66 * u} ${56 * u}Z" fill="#8fc46a"/>`).join(""));
const lado2 = (x, y, s, t, u, o = {}) => cruz2(x, y, s, t, { cabeca: -16, quieto: 1, ...o }) + `<g stroke-linecap="round"><path d="M${n1(x - 26 * s)} ${n1(y - 300 * s)} L${n1(x - 26 * s - 330 * s * u)} ${n1(y - 300 * s + 300 * s * u)}" stroke="#ff6b5e" stroke-width="${n1(46 * s)}" opacity="${n1(0.28 * u)}"/><path d="M${n1(x - 26 * s)} ${n1(y - 300 * s)} L${n1(x - 26 * s - 330 * s * u)} ${n1(y - 300 * s + 300 * s * u)}" stroke="#ff8a78" stroke-width="${n1(17 * s)}" opacity="${n1(0.9 * u)}"/><path d="M${n1(x - 26 * s)} ${n1(y - 288 * s)} L${n1(x - 26 * s - 250 * s * u)} ${n1(y - 288 * s + 370 * s * u)}" stroke="#ffffff" stroke-width="${n1(46 * s)}" opacity="${n1(0.32 * u)}"/><path d="M${n1(x - 26 * s)} ${n1(y - 288 * s)} L${n1(x - 26 * s - 250 * s * u)} ${n1(y - 288 * s + 370 * s * u)}" stroke="#ffffff" stroke-width="${n1(17 * s)}" opacity="${n1(0.95 * u)}"/></g>` + clarao(x - 26 * s, y - 294 * s, 150 * s * u, 0.95 * u);

const planos = comPausas([
  V2("Mt 27,45", "Desde o meio-dia, toda a terra", (t, d) => {
    const u = ease(t / d), c = [540, 760, lerp(1.05, 1.13, t / d)];
    return calvario([540, 900, 1.3], t, "tarde", { semCidade: 1, luz: [540, 560, 800] }) + op(u, calvario([540, 900, 1.3], t, "breu", { semCidade: 1, treva: 0.4, luzTreva: [540, 640, 700, 0.6] })) + cam(c, g(480, 1150, 1.7, relogioDeSol(lerp(PI * 0.5, PI * 0.22, u)))) + multiplica("#5a5a90", 0.55 * u);
  }, { musica: "noite", tr: "funde", som: [[0.4, "sombra"]] }),
  V2("Mt 27,45", "ficou coberta de trevas até as três horas da tarde.", (t, d) => {
    const u = ease(t / (d * 0.7)), c = [540, 790, 1.03];
    return viela(c, t, "noite") + multiplica("#4a4a80", 0.3 + 0.45 * u) + cam(c, [["idoso", 150], ["mulher", 390], ["menino2", 590], ["homem", 800], ["idosa", 1010], ["mulher2", -110], ["homem2", 1230]].map(([n, x], i) => P(n, x, 1215 + (i % 2) * 20, 1.85, t, { k: i * 1.7, cara: "triste", olhar: S(t + i) * 0.4, cima: 0.8, pose: i % 2 ? "noPeito" : "maos" })).join("")) + multiplica("#5a5a90", 0.6 * u) + cam(c, clarao(500, 1010, 360, 0.75 * u) + g(500, 1035, 1, lamparina(t, 1)));
  }, { tr: "funde", som: [[0.5, "vento"]] }),
  V2("Mt 27,46", "Por volta das três horas da tarde,", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.1, t / d)];
    return calvario(c, t, "breu", TREVA2) + cam(c, tres2(540, 1000, 0.95, t, { ...MADE, cabeca: 6, ladroes: MADE }));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  V2("Mt 27,46", "Jesus deu um grande grito:", (t, d) => {
    const c = chaves(t, [[0, 540, 740, 1.02], [d, 540, 640, 1.18]]);
    return calvario(c, t, "breu", TREVA2) + cam(c, clarao(540, 540, 700 * ease(t / d), 0.6) + onda2(540, 560, 640, t / d) + cruz2(540, 1000, 1.12, t, { ...MADE, cabeca: lerp(6, -2, ease(t / d)) }) + vulto(sold(0, 190, 1175, 0.95, t) + P("homem", 50, 1190, 0.95, t) + P("homem2", 890, 1185, 0.95, t, { dir: -1 }), "#0b0d20")) + bando(200 - t * 70, 520 - t * 40, t, 4, "#0b0d20");
  }, { tr: "funde", som: [[0.2, "trovao"]] }),
  V2("Mt 27,46", "“Eli, Eli, lamma sabacthani?”, que quer dizer:", (t, d) => {
    const u = ease(t / d), c = [540, lerp(620, 580, u), lerp(1.5, 1.65, u)];
    return calvario(c, t, "breu", { ...TREVA2, semCidade: 1 }) + cam(c, feixe(540, -120, 540, 1050, 50, 200, 0.18 + 0.2 * u) + cruz2(540, 1000, 1.05, t, { ...MADE, cabeca: lerp(8, -2, u) }));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  V2("Mt 27,46", "“Meu Deus, meu Deus,", (t, d) => {
    const u = ease(t / d), c = [540, lerp(720, 660, u), 1.12];
    return calvario(c, t, "breu", { ...TREVA2, treva: 0.85 - 0.2 * u }) + cam(c, doAlto2(540, 1050, 0.15 + 0.4 * u, t) + cruz2(540, 1000, 1.1, t, { ...MADE, cabeca: -2 }));
  }, { tr: "funde" }),
  V2("Mt 27,46", "por que me abandonaste?”", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1.12, 0.98, u)];
    return calvario(c, t, "breu", { ...TREVA2, treva: 0.65, janelas: 0.5 }) + cam(c, doAlto2(540, 1060, 0.6, t) + cruz2(540, 1000, 1, t, { ...MADE, cabeca: -3 }) + vulto(P("mulher", 300, 1140, 0.85, t, { pose: "ora", inclina: 6 }) + P("homem", 760, 1140, 0.85, t, { dir: -1, pose: "noPeito", inclina: 6 }), "#0e1026")) + poeira(t, 26);
  }, { tr: "funde", pausa: 1.2, som: [[0.3, "coro"]] }),

  V2("Sl 21(22),15", "Eu me derramei como água,", profecia("davi", (t, d) => {
    const u = ease((t - 0.2) / 0.7), q = ease((t - 0.7) / 1.4);
    return [`<path d="M-600 1000 H1900 V1400 H-600Z" fill="#9a8a6a"/>` + g(500, 860, 1.7, jarra2(), lerp(0, 98, u)), clarao(760, 940, 340, 0.6) + (t > 0.6 ? `<path d="M${n1(808)} ${n1(836)} Q850 860 852 ${n1(lerp(870, 1000, cl((t - 0.6) / 0.3)))}" stroke="#7fc4e8" stroke-width="30" stroke-linecap="round" fill="none"/><path d="M846 ${n1(850)} V${n1(lerp(870, 990, cl((t - 0.6) / 0.3)))}" stroke="#e6f6ff" stroke-width="7"/><ellipse cx="${n1(800)}" cy="1016" rx="${n1(300 * q)}" ry="${n1(38 * q)}" fill="#7fc4e8"/><ellipse cx="780" cy="1010" rx="${n1(200 * q)}" ry="${n1(16 * q)}" fill="#e6f6ff" opacity=".7"/>` : "")];
  }, { abre: 1 }), { tr: "funde", som: [[0.8, "agua"]] }),
  V2("Sl 21(22),15", "e todos os meus ossos se desconjuntaram.", (t, d) => {
    const c = [540, 780, lerp(1.04, 1.12, t / d)];
    return noiteAntiga(c, t, { semArvore: 1 }) + cam(c, clarao(640, 700, 560, 0.5) + cruz2(700, 1000, 1, t, { ...MADE, cabeca: 14 }) + autor("davi", 240, 1235, 2, t, { pose: "noPeito", cara: "triste", lagrima: 1, olhar: 0.7, cima: 0.7 }));
  }, { tr: "luz" }),
  V2("Sl 21(22),16", "O meu vigor secou como barro cozido,", profecia("davi", (t, d) => [
    `<path d="M-600 1000 H1900 V1400 H-600Z" fill="#c9a878"/>${vezes(9, (i) => `<path d="M${-460 + i * 230} 1010 l${40 + sem(i) * 60} 40 l${-60 + sem(i + 3) * 30} 50 M${-420 + i * 230} 1050 l80 -10" stroke="#8a6a44" stroke-width="7" fill="none"/>`)}`,
    clarao(560, 830, 520, 0.7) + g(560, 1010, 2.3, jarra2("#b5673f", ease((t - 0.3) / 1))),
  ]), { tr: "funde", som: [[0.5, "sombra"]] }),
  V2("Sl 21(22),16", "e a minha língua se colou à minha garganta;", profecia("davi", (t, d) => [
    `<path d="M-600 1000 H1900 V1400 H-600Z" fill="#c9a878"/>${vezes(9, (i) => `<path d="M${-460 + i * 230} 1010 l${40 + sem(i) * 60} 40 l${-60 + sem(i + 3) * 30} 50" stroke="#8a6a44" stroke-width="7" fill="none"/>`)}` + P("homem", 380, 1010, 1.9, t, { k: 3, ajoelha: 1, cara: "triste", pose: "maos", olhar: 0.7, cima: -0.4 }),
    clarao(760, 880, 380, 0.6) + g(760, 1005, 1.25, jarra2("#b5673f", 1), 84) + `<circle cx="908" cy="${n1(lerp(985, 1010, cl(t / 0.8)))}" r="${n1(11 * (1 - cl((t - 0.6) / 0.5)))}" fill="#7fc4e8"/>`,
  ]), { pausa: 1 }),

  V2("Jo 19,28", "Depois disso, Jesus sabia que tudo já estava cumprido.", (t, d) => {
    const c = [540, 780, lerp(1.1, 1, t / d)], u = ease(t / d);
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 80, 1200), 0.1) + cam(c, clarao(540, 620, 760, 0.6) + vezes(5, (i) => { const q = ease((t - i * 0.22) / 0.7), a = -PI * (0.1 + 0.2 * i); return op(q, rolo2(t + i, 540 + C(a) * 480, 760 + S(a) * 400, 0.42, q, 4)); }) + cruz2(540, 1130, 0.9, t, { ...MADE, cabeca: 4 }));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  V2("Jo 19,28", "E, para se cumprir uma palavra da Escritura", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.12, t / d)];
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 80, 1200), 0.1) + cam(c, clarao(540, 740, 700, 0.95) + raios(540, 740, 900, t, 22, 0.25) + rolo2(t, 540, 740, 1.6, ease(t / (d * 0.6)), 6));
  }, { tr: "funde" }),
  V2("Jo 19,28", "que ainda restava, ele disse: “Tenho sede.”", (t, d) => {
    const u = ease(t / d), c = [540, lerp(640, 590, u), lerp(1.35, 1.6, u)];
    return calvario(c, t, "breu", { ...TREVA2, semCidade: 1 }) + cam(c, cruz2(540, 1000, 1.08, t, { ...MADE, cabeca: lerp(12, 3, u) }));
  }, { tr: "funde", pausa: 0.9 }),
  V2("Sl 68(69),22", "Puseram fel na minha comida,", profecia("davi", (t, d) => [
    `<path d="M-600 960 H1900 V1000 H-600Z" fill="#8a7450"/><path d="M-600 1000 H1900 V1400 H-600Z" fill="#7a6644"/><path d="M250 800 Q270 960 420 965 H660 Q810 960 830 800 Q540 850 250 800Z" fill="#a08254"/><ellipse cx="540" cy="804" rx="290" ry="54" fill="#6b5636"/>` + g(620, 790, 1.1, paes(2)),
    clarao(540, 760, 420, 0.4) + vezes(3, (i) => { const v = cl((t - 0.4 - i * 0.35) / 0.6); return v <= 0 || v >= 1 ? "" : `<path d="M${440 + i * 30} ${n1(lerp(540, 790, v * v))} q-16 24 0 36 q16 -12 0 -36Z" fill="#7a8f3a"/>`; }) + op(cl((t - 0.8) / 0.8), `<ellipse cx="455" cy="806" rx="120" ry="24" fill="#7a8f3a" opacity=".8"/>`),
  ], { abre: 1 }), { tr: "funde" }),
  V2("Sl 68(69),22", "e na minha sede me deram vinagre para beber.", profecia("davi", (t, d) => [
    `<path d="M-600 960 H1900 V1000 H-600Z" fill="#8a7450"/><path d="M-600 1000 H1900 V1400 H-600Z" fill="#7a6644"/><path d="M310 800 Q330 960 460 965 H640 Q770 960 790 800 Q550 850 310 800Z" fill="#a08254"/>`,
    clarao(550, 760, 420, 0.5) + `<ellipse cx="550" cy="804" rx="235" ry="46" fill="#7a2f42"/>` + g(550, lerp(640, 775, ease(t / 0.8)) - 130 * ease((t - 1.4) / 0.9), 1.5, esponja2()) + vezes(2, (i) => { const v = cl((t - 2 - i * 0.3) / 0.5); return v <= 0 || v >= 1 ? "" : `<circle cx="${520 + i * 60}" cy="${n1(lerp(720, 800, v))}" r="9" fill="#7a2f42"/>`; }),
  ]), { pausa: 0.9, som: [[0.7, "agua"]] }),

  V2("Jo 19,30", "Depois de tomar o vinagre,", (t, d) => {
    const u = ease(t / 0.9), c = [540, 760, lerp(1.02, 1.08, t / d)];
    return calvario(c, t, "breu", { ...TREVA2, treva: 0.6 }) + cam(c, cruz2(540, 1000, 1.1, t, { ...MADE, cabeca: 9 }) + vulto(sold(1, 840, 1150, 1.35, t, { dir: -1, pose: "ergue", cima: 0.7 }), "#0e1026") + g(850, 850, 0.72, vara2(470) + esponja2(-480), lerp(0, -37, u)));
  }, { tr: "funde" }),
  V2("Jo 19,30", "Jesus disse: “Tudo está cumprido.”", (t, d) => {
    const u = ease(t / d), c = [540, lerp(700, 650, u), lerp(1.12, 1.25, u)];
    return calvario(c, t, "breu", { ...TREVA2, treva: 0.75 - 0.35 * u }) + cam(c, clarao(540, 540, 500 + 460 * u, 0.9 * u) + raios(540, 540, 1100 * u, t, 26, 0.35) + cruz2(540, 1000, 1.12, t, { ...MADE, cabeca: lerp(8, 0, u) }));
  }, { tr: "funde", pausa: 1.3, som: [[0.5, "coro"]] }),
  V2("Lc 23,46", "Jesus deu um grande grito e disse:", (t, d) => {
    const u = t / d, c = [540, lerp(760, 680, u), lerp(1.02, 1.12, u)];
    return calvario(c, t, "breu", { ...TREVA2, treva: 0.5 }) + cam(c, clarao(540, 540, 900, 0.7) + onda2(540, 560, 760, u) + cruz2(540, 1000, 1.12, t, { ...MADE, cabeca: 0 }) + vulto([[70, "homem"], [220, "mulher"], [880, "idoso"], [1010, "mulher2"]].map(([x, n], i) => P(n, x, 1190, 1, t, { k: i * 2, dir: i > 1 ? -1 : 1, pose: "noPeito", cima: 0.6 })).join(""), "#0e1026"));
  }, { tr: "funde", som: [[0.2, "trovao"]] }),
  V2("Lc 23,46", "“Pai, nas tuas mãos entrego o meu espírito.”", (t, d) => {
    const u = ease(t / (d * 0.8)), v = ease((t - d * 0.45) / (d * 0.5)), c = [540, lerp(700, 620, u), 1.2], y = lerp(700, 200, v);
    return calvario(c, t, "breu", { ...TREVA2, treva: 0.45 }) + cam(c, doAlto2(540, 1050, 0.4 + 0.6 * u, t) + cruz2(540, 1000, 1.12, t, { ...MADE, cabeca: -3, corAro: "#fff0c0" }) + (v > 0 ? clarao(540, y, 190, 0.95) + `<circle cx="540" cy="${n1(y)}" r="${n1(20 + 3 * S(t * 4))}" fill="#fffdf0"/>` : ""));
  }, { tr: "funde", pausa: 0.9, som: [[0.3, "coro"]] }),
  V2("Lc 23,46", "E, dizendo isso, expirou.", (t, d) => expira(t, d, 0), { tr: "funde", pausa: 0.05 }),
  calado("Lc 23,46", 4.4, (t, d) => expira(t, d, 1), { tr: undefined }),

  V2("Mt 27,51", "E eis que o véu do templo se rasgou em duas partes,", (t, d) => {
    const u = ease((t - 1) / (d - 0.8)), c = chaves(t, [[0, 540, 790, 1], [1, 540, 780, 1.03], [d, 540, 620, 1.25]]), [a, b] = treme(t, t > 1 ? 4 : 0);
    return `<g transform="translate(${n1(a)} ${n1(b)})">` + santuario(c, t, t > 1 ? 0.02 + 0.5 * u : 0, { frente: g(20, 1190, 1.5, candelabro15(t)) + g(1060, 1190, 1.5, candelabro15(t + 2)) }) + "</g>";
  }, { tr: "funde", som: [[0.95, "trovao"]] }),
  V2("Mt 27,51", "de alto a baixo;", (t, d) => santuario(chaves(t, [[0, 540, 660, 1.2], [d, 540, 790, 0.98]]), t, lerp(0.5, 1, sai(t / (d * 0.75)))), { som: [[0.2, "coro"]] }),
  V2("Mt 27,51", "a terra tremeu", (t, d) => {
    const [a, b] = treme(t, 9), c = [540, 790, 1.08];
    return `<g transform="translate(${n1(a)} ${n1(b)})">` + viela(c, t, "noite") + cam(c, P("homem", 230, 1225, 2, t, { k: 2, cara: "surpresa", pose: "maos", olhar: 0.5, inclina: S(t * 9) * 5 }) + P("mulher", 600, 1225, 2, t, { k: 4, cara: "triste", colo: { manta: "#f3e2c0" }, inclina: S(t * 8 + 1) * 5 }) + P("idoso", 900, 1225, 1.95, t, { k: 6, dir: -1, cara: "triste", pose: "noPeito", inclina: S(t * 9 + 2) * 5 }) + sold(1, -120, 1225, 1.95, t, { cara: "triste", inclina: S(t * 8) * 5 }) + sold(2, 1230, 1225, 1.95, t, { dir: -1, cara: "triste", inclina: S(t * 8 + 2) * 5 })) + poeira(t, 40) + "</g>";
  }, { f: "Mt 27,51 a terra", pausa: 0.75, tr: "funde", som: [[0.05, "explosao"]] }),
  V2("Mt 27,51", "e as pedras se partiram.", (t, d) => {
    const [a, b] = treme(t, 6 * (1 - t / d)), c = [540, 780, lerp(1.04, 1.1, t / d)], u = sai((t - 0.2) / 0.6), pedra = (x, y, s, k) => g(x, y, s, clarao(0, -120, 260 * u, 0.9 * u) + [-1, 1].map((l) => g(l * 46 * u, 0, 1, `<path d="M0 0 L${l * 14} -70 L${-l * 8} -140 L${l * 10} -230 L${l * 120} -206 Q${l * 210} -120 ${l * 190} 0Z" fill="${l < 0 ? "#6f6a86" : "#5a5672"}"/><path d="M${l * 10} -230 L${l * 120} -206 L${l * 70} -180Z" fill="#fff" opacity=".12"/>`, l * 7 * u)).join(""));
    return `<g transform="translate(${n1(a)} ${n1(b)})">` + calvario(c, t, "breu", { treva: 0.45, luzTreva: [540, 420, 620, 0.8] }) + cam(c, cruz2(540, 830, 0.55, 0, { ...MADE, quieto: 1, cabeca: -16 }) + pedra(270, 1210, 1.25, 0) + pedra(830, 1225, 1.1, 1) + pedra(-190, 1230, 1, 2) + pedra(1290, 1220, 1, 3)) + poeira(t, 30) + "</g>";
  }, { f: "Mt 27,51 as pedras", pausa: 1, som: [[0.2, "estouro"]] }),

  V2("Mc 15,39", "O centurião, que estava bem em frente dele,", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.1, t / d)];
    return calvario(c, t, "noite", { luz: [620, 500, 800] }) + cam(c, cruz2(720, 970, 0.95, 0, { quieto: 1, cabeca: -16 }) + clarao(270, 960, 480, 0.6) + centuriao(270, 1235, 2.2, t, { pose: "maos", cara: "triste", olhar: 0.7, cima: 0.4 }));
  }, { musica: "gloria", tr: "funde" }),
  V2("Mc 15,39", "vendo que Jesus tinha expirado", (t, d) => {
    const u = ease((t - 0.5) / 0.9);
    return calvario([620, 740, 1.4], t, "noite", { semCidade: 1, luz: [900, 380, 760] }) + clarao(820, 420, 700, 0.7) + centuriao(500, 1470, 3, t, { semElmo: u > 0.02, pose: [[0, "maos"], [0.4, "noPeito"]], cara: "triste", olhar: 0.7, cima: 0.7 }) + (u > 0.02 ? g(lerp(500, 330, u), lerp(860, 1190, u), 2.1, elmo15(), -14 * u) : "");
  }, { tr: "funde", som: [[0.5, "vento"]] }),
  V2("Mc 15,39", "com aquele grito, disse:", (t, d) => {
    const c = [540, 790, lerp(1.04, 1.12, t / d)];
    return calvario(c, t, "noite", { luz: [640, 480, 900], semCidade: 1 }) + cam(c, cruz2(740, 960, 0.9, 0, { quieto: 1, cabeca: -16 }) + g(120, 1245, 1.5, elmo15()) + clarao(330, 1010, 460, 0.7) + centuriao(330, 1235, 2.25, t, { semElmo: 1, ajoelha: [[0.2, 0], [1, 1]], pose: "noPeito", cara: "triste", olhar: 0.7, cima: 0.8 }));
  }, { tr: "funde" }),
  V2("Mc 15,39", "“Verdadeiramente este homem", (t, d) => calvario([600, 720, 1.4], t, "tarde", { semCidade: 1, luz: [860, 360, 900] }) + clarao(800, 420, 800, 0.8) + centuriao(540, 1520, lerp(3.3, 3.5, ease(t / d)), t, { semElmo: 1, pose: "noPeito", cara: "sereno", lagrima: 1, fala: 1, olhar: 0.6, cima: 0.8 }), { tr: "luz", som: [[0.2, "coro"]] }),
  V2("Mc 15,39", "era Filho de Deus.”", (t, d) => {
    const u = ease(t / d), c = [540, lerp(700, 760, u), lerp(1.12, 1, u)];
    return calvario(c, t, "ouro", { luz: [540, 520, 1200] }) + cam(c, clarao(540, 500, 900, 1) + raios(540, 500, 1200, t, 30, 0.25 + 0.3 * u) + cruz2(540, 1000, 1.1, 0, { quieto: 1, cabeca: -16 }) + vulto(centuriao(250, 1200, 1.25, t, { semElmo: 1, ajoelha: 1, pose: "noPeito", cima: 0.8 }), "#4f3038"));
  }, { tr: "funde", pausa: 1.1, som: [[0.1, "coro"]] }),
  V2("Lc 23,48", "E toda a multidão que estava ali", (t, d) => {
    const c = [lerp(480, 600, t / d), 790, 1.05];
    return calvario(c, t, "noite", { luz: [540, 420, 800], semCidade: 1 }) + cam(c, clarao(540, 820, 760, 0.4) + [["homem", -150], ["idosa", 90], ["mulher2", 330], ["homem2", 580], ["menina", 790], ["idoso", 990], ["mulher", 1230]].map(([n, x], i) => P(n, x, 1220 + (i % 2) * 24, 2, t, { k: i * 1.9, cara: "triste", pose: i % 2 ? "maos" : "noPeito", olhar: 0.1, cima: 0.8 })).join(""));
  }, { musica: "sereno", tr: "funde" }),
  V2("Lc 23,48", "e viu o que tinha acontecido", (t, d) => {
    const c = [540, 780, lerp(1.08, 1.02, t / d)];
    return calvario(c, t, "noite", { luz: [540, 520, 850] }) + cam(c, cruz2(540, 960, 0.85, 0, { quieto: 1, cabeca: -16 }) + vulto(plateia(t, FILAS, { k: 9 }), "#1b2148", 0.75));
  }, { tr: "funde" }),
  V2("Lc 23,48", "ia embora batendo no peito.", (t, d) => {
    const c = [540, 790, lerp(1.08, 1, t / d)], h = -t * 40;
    return calvario(c, t, "noite", { luz: [820, 500, 700] }) + cam(c, cruz2(850, 900, 0.6, 0, { quieto: 1, cabeca: -16 }) + [["homem", 180], ["mulher2", 430], ["idoso", 690], ["idosa", -90], ["homem2", 960], ["mulher", 1230]].map(([n, x], i) => P(n, x + h, 1215 + (i % 2) * 22, 1.95, t, { k: i * 2.3, dir: -1, anda: "anda", cara: "triste", pose: "batePeito", inclina: 6, cima: -0.5, lagrima: i === 1 ? 1 : 0 })).join(""));
  }, { tr: "funde", pausa: 1, som: [[0.3, "passos"]] }),

  V2("Jo 19,33", "Mas, quando chegaram a Jesus,", (t, d) => {
    const c = [540, 790, 1.04], x = lerp(980, 860, ease(t / d));
    return calvario(c, t, "tarde", { luz: [440, 520, 850] }) + cam(c, cruz2(400, 975, 0.95, 0, { quieto: 1, cabeca: -16 }) + sold(1, x, 1215, 1.75, t, { dir: -1, anda: "anda", olhar: 0.5, cima: 0.4, pose: "leva", mao: g(0, 0, 0.75, `<path d="M-14 60 L-24 -170 Q0 -190 24 -170 L14 60Z" fill="#7d5230"/>`) }) + sold(3, x + 260, 1225, 1.75, t, { dir: -1, anda: "anda", olhar: 0.5 }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  V2("Jo 19,33", "viram que ele já estava morto.", (t, d) => calvario([500, 740, 1.4], t, "tarde", { luz: [260, 420, 800], semCidade: 1 }) + cruz2(215, 960, 0.75, 0, { quieto: 1, cabeca: -16 }) + clarao(620, 760, 520, 0.4) + sold(1, 650, 1480, 3, t, { dir: -1, cara: "triste", olhar: 0.6, cima: [[0, 0.2], [0.8, 0.8]], pose: "maos" }), { tr: "funde" }),
  V2("Jo 19,33", "Por isso não quebraram as pernas dele.", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.08, t / d)];
    return calvario(c, t, "tarde", { luz: [540, 500, 900] }) + cam(c, clarao(540, 700, 560, 0.7) + cruz2(540, 975, 1, 0, { quieto: 1, cabeca: -16 }) + sold(1, 215, 1215, 1.7, t, { cara: "triste", olhar: 0.3, cima: [[0, 0.6], [1, -0.6]], pose: "noPeito" }) + sold(3, 870, 1220, 1.7, t, { dir: -1, cara: "triste", pose: "maos", olhar: 0.3, cima: 0.6 }) + g(330, 1240, 0.9, `<path d="M-120 0 L110 -22 Q132 0 110 22Z" fill="#7d5230"/>`));
  }, { tr: "funde", pausa: 0.9 }),
  V2("Jo 19,34", "Mas um dos soldados abriu o lado de Jesus com uma lança,", (t, d) => {
    const c = [540, 760, lerp(1.05, 1.12, t / d)];
    return calvario(c, t, "tarde", { luz: [540, 640, 900] }) + cam(c, cruz2(540, 1000, 0.62, 0, { quieto: 1, cabeca: -16 }) + vulto(sold(1, 385, 1060, 0.62, t, { pose: "leva", olhar: 0.5, cima: 0.6, mao: g(0, 0, 0.62, lanca2(330)) }) + P("mulher", 700, 1062, 0.6, t, { dir: -1, pose: "noPeito", inclina: 10 }) + P("homem2", 770, 1066, 0.6, t, { dir: -1, pose: "noPeito", inclina: 10 }), "#3a2438"));
  }, { tr: "funde", som: [[0.6, "vento"]] }),
  V2("Jo 19,34", "e imediatamente saiu sangue e água.", (t, d) => {
    const u = ease((t - 0.35) / 1.2), c = [540, 770, lerp(1.02, 1.08, t / d)];
    return calvario(c, t, "tarde", { luz: [560, 520, 560] }) + multiplica("#5f4a86", 0.62) + cam(c, clarao(620, 520, 420, 0.75) + lado2(620, 985, 1.05, 0, u, { corAro: "#fff0c0" }) + clarao(220, 1080, 420 * u, 0.85 * u) + maria2(175, 1225, 1.5, t, { pose: "ora", olhar: 0.7, cima: 0.9 }) + joao2(355, 1240, 1.5, t, { pose: "noPeito", olhar: 0.7, cima: 0.9 }));
  }, { tr: "luz", musica: "gloria", pausa: 1.6, som: [[0.4, "coro"]] }),

  V2("Jo 19,36", "Tudo isso aconteceu", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.08, t / d)];
    return casaDentro(c, t, { noite: 1 }) + multiplica("#4a4080", 0.3) + cam(c, clarao(560, 840, 620, 0.7) + joao2(540, 1290, 2.6, t, { pose: "escreve", olhar: 0.1, cima: -0.5, roupa: { cabelo: "#e8e2d8" } }) + `<rect x="60" y="1066" width="960" height="330" rx="14" fill="#6b4426"/><rect x="30" y="1040" width="1020" height="46" rx="14" fill="#8a5a34"/><path d="M380 1040 L420 996 H720 L760 1040Z" fill="#f6e8c6"/>${vezes(3, (i) => `<path d="M${430 - i * 8} ${1008 + i * 11} H${n1(430 + 250 * cl(t * 0.9 - i * 0.5))}" stroke="#5f4a30" stroke-width="4"/>`)}` + g(170, 1040, 1.3, vela15(t)));
  }, { tr: "funde" }),
  V2("Jo 19,36", "para se cumprir esta palavra da Escritura:", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.12, t / d)];
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 80, 1200), 0.1) + cam(c, clarao(540, 740, 700, 0.95) + raios(540, 740, 900, t, 22, 0.25) + rolo2(t, 540, 740, 1.6, ease(t / (d * 0.6)), 5));
  }, { tr: "funde" }),
  V2("Jo 19,36", "“Não quebrareis nenhum dos seus ossos.”", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1, 1.08, u)];
    return casaDentro(c, t, { noite: 1 }) + multiplica("#5a4a80", 0.35) + cam(c, clarao(540, 860, 700, 1) + raios(540, 860, 800, t, 22, 0.35 * u) + vulto(P("homem", 60, 1210, 1.9, t, { pose: "ora" }) + P("mulher", 1010, 1210, 1.9, t, { dir: -1, pose: "ora" }) + P("menino", -200, 1220, 1.9, t, { pose: "maos" }) + P("idoso", 1270, 1210, 1.9, t, { dir: -1, pose: "maos" }), "#3a2c50") + g(515, 1180, 3.1, ovelha(t * 0.4)));
  }, { tr: "luz", pausa: 0.9, som: [[0.3, "coro"]] }),
  V2("Jo 19,37", "E outra passagem da Escritura diz ainda:", profecia("zacarias", (t, d) => [CHAO2, clarao(560, 700, 420, 0.7) + rolo2(t, 560, 760, 1.15, ease((t - 0.3) / 1), 5)], { abre: 1 }), { tr: "funde" }),
  V2("Jo 19,37", "“Eles verão aquele a quem traspassaram.”", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1.1, 1, u)];
    return calvario(c, t, "ouro", { luz: [540, 480, 1100] }) + cam(c, clarao(540, 500, 900, 1) + raios(540, 500, 1200, t, 30, 0.3) + cruz2(540, 960, 0.9, 0, { quieto: 1, cabeca: -16, corAro: "#fff0c0" }) + clarao(518, 700, 130, 0.9) + TODOS2.map(([n], i) => { const l = i % 2 ? 1 : -1, k = Math.floor(i / 2); return P(n, 540 + l * (190 + k * 165), 1235 - (k % 2) * 40, 1.35, t, { k: i * 1.7, dir: -l, cara: "sereno", pose: i % 3 ? "ora" : "noPeito", olhar: 0.6, cima: 0.9 }); }).join(""));
  }, { tr: "luz", pausa: 1.1, som: [[0.3, "coro"]] }),

  V2("1Pd 2,24", "Ele mesmo levou os nossos pecados", profecia("pedro", (t, d) => [
    CHAO2 + [["homem", 180], ["mulher", 340], ["idoso", 800], ["mulher2", 950]].map(([n, x], i) => P(n, x, 1000, 1.45, t, { k: i * 2, dir: i > 1 ? -1 : 1, cara: "triste", pose: "maos", inclina: lerp(10, 0, ease((t - 0.4 - i * 0.2) / 1)), olhar: 0.5, cima: 0.4 })).join("") + [180, 340, 800, 950].map((x, i) => { const v = ease((t - 0.4 - i * 0.2) / 1.1); return g(lerp(x, 560, v), lerp(760, 620, v) - 160 * S(v * PI), 0.8 * (1 - 0.45 * v), fardo2(1.1 - 1.1 * ease((v - 0.6) / 0.4))); }).join(""),
    clarao(560, 600, 520, 0.8) + cruz2(560, 985, 0.95, t, { cabeca: 6 }),
  ], { abre: 1 }), { musica: "sereno", tr: "funde", som: [[0.3, "sombra"]] }),
  V2("1Pd 2,24", "em seu corpo sobre o madeiro,", profecia("pedro", (t, d) => [CHAO2, clarao(560, 600, 600, 0.95) + raios(560, 560, 760, t, 24, 0.4 * ease(t / d)) + cruz2(560, 1000, lerp(1, 1.06, t / d), t, { cabeca: 4 })])),
  V2("1Pd 2,24", "para que, mortos para os pecados,", (t, d) => {
    const u = ease((t - 0.3) / (d * 0.7)), c = [540, 790, 1.04], gente = [["mulher", 200], ["homem", 540], ["menino2", 860], ["idoso", -130], ["idosa", 1200]];
    return colinas(c, t, "madrugada") + multiplica("#4a4a80", 0.5 * (1 - u)) + cam(c, clarao(540, 760, 900 * u, 0.8 * u) + gente.map(([n, x], i) => op(1 - u, g(lerp(0, i % 2 ? 60 : -60, u), lerp(0, 260, u), 1, vulto(P(n, x, 1215, 2.2, t, { k: i * 2 }), "#1c1a33"))) + P(n, x, 1215, 2, t, { k: i * 2, cara: [[0, "triste"], [d * 0.6, "sereno"]], pose: "noPeito", inclina: lerp(9, 0, u), cima: lerp(-0.6, 0.5, u) })).join(""));
  }, { tr: "luz" }),
  V2("1Pd 2,24", "vivamos para a justiça.", (t, d) => {
    const c = [540, 780, lerp(1, 1.06, t / d)], u = ease((t - 0.1) / (d * 0.7)), h = t * 38;
    return JARDIM_DE_LUZ(c, t) + cam(c, g(700, 1110, 1, `<rect x="-24" y="-620" width="48" height="640" rx="8" fill="#8a5a34"/><rect x="-190" y="-470" width="380" height="46" rx="8" fill="#9a683e"/>`) + espigas2(700, 640, 0.9, u) + espigas2(560, 640, 0.8, u) + espigas2(840, 640, 0.8, u) + espigas2(700, 860, 1, u) + [["mulher", 60], ["menino2", 230], ["homem", 390], ["idosa", -130]].map(([n, x], i) => P(n, x - 95 + h * 0.7, 1235 + (i % 2) * 16, 1.6, t, { k: i * 2, anda: "anda", cara: "feliz", olhar: 0.6, cima: 0.4 })).join("") + P("menina", 960, 1240, 1.7, t, { dir: -1, k: 4, cara: "feliz", pose: "ora", olhar: 0.6, cima: 0.6 }) + P("idoso", 1200, 1235, 1.7, t, { dir: -1, k: 7, cara: "feliz", pose: "noPeito", olhar: 0.6, cima: 0.5 }));
  }, { tr: "funde", som: [[0.2, "passaros"]] }),
  V2("1Pd 2,24", "Por suas chagas fostes curados.", (t, d) => {
    const u = ease(t / d);
    return calvario([460, 720, 1.4], t, "ouro", { semCidade: 1, luz: [860, 420, 1000] }) + cruz2(900, 950, 0.75, t, { corAro: "#fff0c0" }) + feixe(890, 560, 380, 1400, 40, 420, 0.5 * u) + autor("pedro", 400, 1510, lerp(3, 3.15, u), t, { pose: "noPeito", cara: [[0, "triste"], [d * 0.5, "sereno"]], lagrima: 1, olhar: 0.7, cima: 0.5 });
  }, { tr: "funde", pausa: 1, som: [[0.3, "coro"]] }),
  V2("Fl 2,8", "Humilhou-se a si mesmo,", profecia("paulo", (t, d) => [
    CHAO2 + autor("pedro", 850, 1000, 1.7, t, { dir: -1, pose: "noPeito", cara: "triste", olhar: 0.6, cima: -0.3 }) + g(620, 1010, 1.1, `<path d="M-120 -50 Q-110 6 -60 8 H60 Q110 6 120 -50Z" fill="#8a7450"/><ellipse cy="-50" rx="120" ry="24" fill="#6b5636"/>`),
    clarao(400, 830, 420, 0.85) + `<ellipse cx="620" cy="955" rx="104" ry="17" fill="#9fd4ee"/>` + J(400, 1010, 1.9, t, { ajoelha: 1, pose: "oferece", cara: "sereno", olhar: 0.6, cima: -0.5 }),
  ], { abre: 1 }), { tr: "funde", som: [[0.4, "agua"]] }),
  V2("Fl 2,8", "fazendo-se obediente até a morte,", profecia("paulo", (t, d) => [
    CHAO2 + g(850, 1000, 1, oliveira15(t, 1)) + `<path d="M560 1000 Q570 880 680 870 Q790 880 800 1000Z" fill="#8a7a5a"/>`,
    feixe(420, 200, 430, 1010, 50, 230, 0.6) + clarao(420, 780, 380, 0.7) + J(420, 1010, 1.9, t, { ajoelha: 1, pose: "ora", cara: "reza", olhar: 0.3, cima: 0.7 }),
  ])),
  V2("Fl 2,8", "e morte de cruz.", (t, d) => {
    const u = ease(t / d), c = [540, lerp(740, 780, u), lerp(1.12, 0.98, u)];
    return calvario(c, t, "tarde", { luz: [540, 600, 1100] }) + cam(c, clarao(540, 560, 800, 0.9) + cruz2(540, 1000, 1.05, 0, { quieto: 1, cabeca: -16 }));
  }, { tr: "luz", pausa: 1.5, som: [[0.2, "coro"]] }),

  V2("Jo 19,41", "No lugar onde Jesus foi crucificado havia um jardim,", (t, d) => {
    const u = ease(t / (d * 0.9)), c = [lerp(180, 640, u), 790, 1.12];
    return jardim(c, t, "tarde", { tumulo: [860, 1150, 0.8, 1, 0], cruz: 120, flor: 0.8 }) + multiplica("#8a7ab8", 0.4);
  }, { musica: "noite", tr: "funde", som: [[0.4, "vento"]] }),
  V2("Jo 19,41", "e no jardim havia um sepulcro novo,", (t, d) => {
    const c = [560, 800, lerp(1.02, 1.12, t / d)];
    return jardim(c, t, "tarde", { tumulo: [600, 1160, 1.35, 1, 0], semCruz: 1, flor: 0.8 }) + multiplica("#8a7ab8", 0.4) + cam(c, clarao(640, 700, 700, 0.35));
  }, { tr: "funde" }),
  V2("Jo 19,41", "onde ninguém ainda tinha sido sepultado.", (t, d) => {
    const c = [lerp(170, 560, ease(t / (d * 0.85))), 800, 1.04];
    return dentro(c, t, { semPanos: 1, luz: 0.6 }) + multiplica("#7a78b0", 0.5) + cam(c, clarao(540, 900, 640, 0.35)) + poeira(t, 20);
  }, { tr: "funde", pausa: 1.4 }),
]);
const CHAO2 = `<path d="M-600 985 Q540 950 1900 985 V1400 H-600Z" fill="#9a8a6a"/>`;
const fardo2 = (o) => `<g opacity="${cl(o).toFixed(2)}"><path d="M-62 34 Q-84 -22 -40 -52 Q6 -78 48 -46 Q86 -12 62 34 Q0 56 -62 34Z" fill="#4a4038"/><path d="M-66 -4 Q0 22 74 -8 M-6 -66 Q-14 0 6 46" stroke="#2a221c" stroke-width="7" fill="none"/></g>`;
// a cabeça se inclina, a luz baixa e, no silêncio, a mesma câmera se afasta até Maria e João
const expira = (t, d, n) => {
  const u = n ? 1 : ease(t / (d * 0.8)), w = n ? ease(t / d) : 0, c = [540, lerp(620, 800, w), lerp(1.2, 0.95, w)], T = n ? 3 + t : t;
  return calvario(c, T * 0.3, "breu", { treva: lerp(0.45, 0.75, u), luzTreva: [540, 520, 640, 0.85] }) + cam(c, clarao(540, 520, 620, lerp(0.8, 0.4, u)) + cruz2(540, 1000, 1.12, 0, { ...MADE, quieto: 1, cabeca: lerp(-3, -17, u), aro: 0.7 }) + clarao(540, 1130, 420, 0.25 * w) + op(ease(w * 1.7), maria2(255, 1235, 1.4, T * 0.5, { pose: "noPeito", inclina: 8, olhar: 0.5, cima: lerp(0.6, -0.4, w) }) + joao2(820, 1240, 1.45, T * 0.5, { dir: -1, pose: "noPeito", inclina: 8, olhar: 0.4, cima: lerp(0.6, -0.5, w) }))) + multiplica("#5a5a90", 0.35);
};
