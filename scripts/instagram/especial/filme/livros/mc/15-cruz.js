// inclui: 15-pecas.js
const dado = (x, y, s, r) => g(x, y, s, `<rect x="-24" y="-24" width="48" height="48" rx="10" fill="#f3e6cc" stroke="#a8926a" stroke-width="5"/><circle cx="-9" cy="-9" r="5" fill="#5f4a30"/><circle cx="9" cy="9" r="5" fill="#5f4a30"/>`, r);
const passante = (i) => [["homem", { tunica: "#a9865a", manto: "#5f7088", pele: 1 }], ["homem2", { tunica: "#8a9a76", manto: "#8f5f4a", pele: 3 }], ["idoso", { tunica: "#a59ab0", manto: "#6a5f7a" }], ["homem", { tunica: "#b5a07a", manto: "#7a5a6a", pele: 0, turbante: "#d9c9a4" }]][i % 4];
const pass = (i, x, y, s, t, o = {}) => P(passante(i)[0], x, y, s, t, { k: i * 2.3 + 1, cara: "serio", ...o, roupa: passante(i)[1] });
const LONGE = (x, y, s, t, o = {}) => tresCruzes(x, y, s, t, o);
const inscricao = (s, txt = 1) => g(0, 0, s, `<rect x="-330" y="-105" width="660" height="210" rx="18" fill="#d9b27a" stroke="#7d5230" stroke-width="14"/><path d="M-300 -52 q160 14 330 -2 M-290 66 q200 -12 560 4" stroke="#b98d58" stroke-width="7" fill="none"/>${txt ? `<text y="24" text-anchor="middle" font-family="Literata" font-weight="700" font-size="58" letter-spacing="1" fill="#3a2212">O REI DOS JUDEUS</text>` : ""}`);
const pergaminho = (t, s, u) => g(0, 0, s, rolo(t, 1, u, 6));

const planos = [
  V15("24a", "Depois de o crucificarem,", (t, d) => {
    const u = ease(t / (d * 0.9)), c = [540, 780, lerp(1.02, 1.1, t / d)];
    return calvario(c, t, "tarde", { luz: [540, 620, 900] }) + cam(c, g(0, 0, 1, clarao(540, 560, 700 * u, 0.8)) + crucificado(540, 1000, 1.15, t, { halo: u, quieto: 1 }) + vulto(P("mulher", 250, 1180, 1.25, t, { pose: "ora", inclina: 6, cima: 0.5 }) + P("homem", -30, 1195, 1.3, t, { pose: "noPeito", inclina: 6, k: 4 }) + P("idosa", 930, 1180, 1.2, t, { dir: -1, pose: "ora", inclina: 6, k: 6 }), "#33202f"));
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  V15("24a", "repartiram as suas roupas,", (t, d) => {
    const c = [540, 800, lerp(1.02, 1.12, t / d)], a = ease((t - 0.5) / 0.7);
    return calvario(c, t, "tarde", { luz: [540, 640, 800] }) + cam(c, sold(0, 230, 1190, 2.1, t, { ajoelha: 1, pose: "oferece", olhar: 0.7, cima: -0.4 }) + sold(3, 850, 1190, 2.1, t, { dir: -1, ajoelha: 1, pose: "oferece", olhar: 0.7, cima: -0.4 }) + g(540, 1130, 1.1, bloco15()) + g(lerp(540, 420, a), 1010 - 30 * S(a * PI), 1.15, dobradas(1, { semManto: 1 })) + g(lerp(540, 660, a), lerp(1010, 1014, a) - 60 * S(a * PI), 1.15, dobradas(1, { semBranca: 1 })));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  V15("24a", "tirando a sorte sobre elas", (t, d) => {
    const c = [540, 780, lerp(1, 1.1, t / d)], v = cl((t - 0.2) / 0.9);
    return calvario([540, 1000, 1.8], t, "tarde", { semCidade: 1 }) + cam(c, clarao(540, 860, 620, 0.6) + `<path d="M-900 1020 H2000 V2400 H-900Z" fill="#b79c78"/><path d="M-900 1020 H2000 V1048 H-900Z" fill="#d4bc98"/>` + g(180, 1020, 1.5, dobradas()) + `<path d="M1700 560 Q1180 600 ${n1(lerp(900, 960, v))} ${n1(lerp(800, 720, v))}" stroke="#a8352c" stroke-width="170" stroke-linecap="round" fill="none"/><circle cx="${n1(lerp(890, 950, v))}" cy="${n1(lerp(815, 735, v))}" r="66" fill="${PELE[1]}"/>` + [0, 1, 2].map((i) => dado(lerp(850, 420 + i * 130, sai(v)), lerp(850, 985, cl(v * 2)) - 120 * Math.abs(S(v * 7 + i)) * (1 - v), 1.5, (1 - v) * 500 + [8, -10, 14][i])).join(""));
  }, { som: [[0.5, "batida"]] }),
  V15("24a", "para ver o que cada um levaria.", (t, d) => {
    const c = [540, 790, lerp(1.1, 1.02, t / d)];
    return calvario(c, t, "tarde", { luz: [300, 520, 800], semCidade: 1 }) + cam(c, crucificado(250, 1010, 0.62, t, {}) + sold(2, 930, 1210, 1.9, t, { dir: 1, anda: "anda", olhar: 0.3 }) + sold(1, 600, 1220, 2.4, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7, cima: [[0, -0.6], [0.9, 0.7]] }) + g(590, 1030, 0.95, dobradas(1, { semBranca: 1 })) + `<circle cx="500" cy="1012" r="34" fill="${PELE[0]}"/><circle cx="680" cy="1012" r="34" fill="${PELE[0]}"/>`);
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  V15("25", "Era a hora terceira", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.12, t / d)], a = lerp(PI * 0.97, PI * 0.82, ease(t / d));
    return calvario([540, 900, 1.3], t, "ouro", { semCidade: 1 }) + cam(c, clarao(lerp(960, 900, t / d), lerp(560, 470, t / d), 460, 1) + `<circle cx="${n1(lerp(960, 900, t / d))}" cy="${n1(lerp(560, 470, t / d))}" r="70" fill="#fff3c8"/>` + g(480, 1150, 1.7, relogioDeSol(a)));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  V15("25", "quando o crucificaram.", (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1], [d, 540, 700, 1.2]]);
    return calvario(c, t, "ouro", { luz: [540, 560, 1000] }) + cam(c, raios(540, 480, 900, t, 26, 0.35) + crucificado(540, 1000, 1.15, t, { rosto: 1, pele: "#d9a981", cabelo: "#5c3a1f", mad: "#6f4a30", pano: "#fdf6ea", tabua: "#d9b27a" }) + vulto(P("mulher", 170, 1190, 0.95, t, { ajoelha: 1, pose: "ora", inclina: 8 }) + P("homem2", 900, 1190, 0.95, t, { dir: -1, pose: "noPeito", inclina: 8, k: 4 }), "#5f3c34"));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  V15("26", "A causa da sua condenação", (t, d) => {
    const c = [540, 780, lerp(1, 1.08, t / d)], q = t * 5;
    return ret("#6e5a52") + cam(c, clarao(540, 700, 900, 0.7) + `<path d="M-900 900 H2000 V2400 H-900Z" fill="#8a6f5a"/><path d="M-900 900 H2000 V930 H-900Z" fill="#a88a70"/>` + g(500, 800, 1.35, inscricao(1, 0), -3) + `<path d="M210 770 Q260 730 330 772 T440 770" stroke="#3a2212" stroke-width="13" fill="none" stroke-linecap="round" pathLength="100" stroke-dasharray="${n1(100 * ease(t / d))} 100"/>` + g(470 + S(q) * 12 + 70 * ease(t / d), 790 + C(q) * 8, 1, `<path d="M0 0 L140 -190" stroke="#c9a062" stroke-width="17" stroke-linecap="round"/><path d="M-16 24 Q-6 -10 10 -16 L20 -2 Q12 14 -16 24Z" fill="#3a2212"/><path d="M96 -120 Q300 40 1300 190" stroke="#a8352c" stroke-width="150" stroke-linecap="round" fill="none"/><circle cx="100" cy="-120" r="62" fill="${PELE[3]}"/>`));
  }, { tr: "funde" }),
  V15("26", "estava escrita na inscrição:", (t, d) => {
    const c = chaves(t, [[0, 540, 900, 1.5], [d, 540, 500, 1.5]]);
    return calvario(c, t, "tarde", { luz: [540, 460, 900] }) + cam(c, crucificado(540, 1010, 1.15, t, {}));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V15("26", "“O REI DOS JUDEUS”.", (t, d) => {
    const c = [540, 740, lerp(1, 1.08, t / d)];
    return cam(c, ceu("tarde"), 0.08) + cam(c, clarao(540, 660, 1000, 1) + raios(540, 660, 1200, t, 28, 0.4) + `<rect x="478" y="-200" width="124" height="2300" fill="#4a3040"/><rect x="-900" y="1010" width="2900" height="118" fill="#4a3040"/>` + g(540, 660, 1.3, inscricao(1)));
  }, { tr: "funde", som: [[0.1, "coro"]] }),
  V15("27", "Com ele crucificaram também dois ladrões,", (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1.18], [d, 540, 770, 0.98]]);
    return calvario(c, t, "tarde", { luz: [540, 600, 900] }) + cam(c, LONGE(540, 1000, 1.05, t));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  V15("27", "um à sua direita e outro à esquerda.", (t, d) => {
    const c = chaves(t, [[0, 380, 720, 1.45], [d * 0.38, 360, 720, 1.45], [d * 0.72, 720, 720, 1.45], [d, 730, 720, 1.45]]);
    return calvario(c, t, "tarde", { luz: [540, 600, 900] }) + cam(c, LONGE(540, 1000, 1.05, t, { ladroes: { mad: "#5a3c48" } }));
  }),
  V15("28", "E cumpriu-se a Escritura, que diz:", (t, d) => {
    const u = lerp(0.12, 1, ease(t / (d * 0.7))), c = [540, 780, lerp(1, 1.08, t / d)];
    return casaDentro(c, t, { noite: 1 }) + multiplica("#4a4080", 0.3) + clarao(540, 820, 900, 0.75) + P("idoso", 540, 1330, 3, t, { pose: "abre", cara: "reza", cima: -0.4, roupa: { tunica: "#d9c49a", manto: "#4f5f8a", faixa: "#8a6a3a", calvo: 0, longo: 1, cabelo: "#efeae0", pele: 1 } }) + g(540, 1010, 1.2, pergaminho(t, 1.15, u));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V15("28", "“Foi contado entre os malfeitores.”", (t, d) => {
    const c = [540, 780, lerp(1, 1.06, t / d)], u = ease(t / 0.8);
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 80, 1000), 0.12) + cam(c, monte(1080, 40, 1.2, "#26315e") + `<path d="M-1200 1170 Q540 1110 2300 1170 V2400 H-1200Z" fill="#1d2447"/>`) + op(u, cam(c, clarao(640, 560, 780, 1) + g(640, 830, 0.62, tresCruzes(0, 0, 1.05, t, {})) + nuvem(300, 880, 1.3, 0.9, "#6a6fa8") + nuvem(610, 900, 1.5, 0.9, "#6a6fa8") + nuvem(860, 880, 1.1, 0.9, "#6a6fa8"))) + cam(c, P("idoso", 190, 1235, 1.9, t, { ajoelha: 1, pose: "ora", cara: "triste", olhar: 0.7, cima: 0.9, roupa: { tunica: "#d9c49a", manto: "#4f5f8a", faixa: "#8a6a3a", calvo: 0, longo: 1, cabelo: "#efeae0", pele: 1 } }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V15("29a", "Os que passavam blasfemavam contra ele,", emDois(0.5, (t, d) => {
    const c = [540, 780, 1.02], x = t * 130;
    return calvario(c, t, "tarde", { luz: [540, 560, 800] }) + cam(c, LONGE(540, 960, 0.72, t) + `<path d="M-1200 1170 Q540 1140 2300 1170 V1330 H-1200Z" fill="#c08a68"/>` + pass(0, 60 + x, 1220, 1.7, t, { anda: "anda", olhar: 0.2, cima: 0.6 }) + pass(1, 300 + x, 1235, 1.7, t, { anda: "anda", olhar: -0.3, cima: 0.6 }) + pass(2, -190 + x, 1215, 1.6, t, { anda: "anda", olhar: 0.3, cima: 0.5 }) + pass(3, 1100 - x * 0.6, 1240, 1.7, t, { dir: -1, anda: "anda", olhar: 0.4, cima: 0.5 }));
  }, (t, d) => {
    const c = [540, 780, lerp(1.02, 1.12, t / d)];
    return calvario(c, t, "tarde", { luz: [540, 520, 900] }) + cam(c, crucificado(540, 985, 1, t, {}) + vulto(pass(0, 90, 1240, 2.1, t, { pose: "aponta", cima: 0.5 }) + pass(1, 1000, 1240, 2.1, t, { dir: -1, pose: "acena", cima: 0.5 }) + pass(2, -330, 1250, 2, t, { pose: "maos" }) + pass(3, 1420, 1250, 2, t, { dir: -1, pose: "maos" }), "#3d2636"));
  }), { musica: "tenso", tr: "funde", som: [[0.1, "passos"], [1.2, "sombra"]] }),
  V15("29a", "balançando a cabeça e dizendo:", (t, d) => {
    const b = (k) => S(t * 5 + k), c = [540, 790, 1.04];
    return calvario(c, t, "tarde", { luz: [540, 520, 900] }) + multiplica("#8a7a9a", 0.3) + cam(c, crucificado(540, 900, 0.6, t, {}) + pass(0, 250, 1290, 2.6, t, { pose: "cruzados", olhar: b(0) * 0.7, inclina: b(0) * 8, fala: [[0, 0], [1.2, 1]] }) + pass(3, 830, 1290, 2.6, t, { dir: -1, pose: "cruzados", olhar: b(1.3) * 0.7, inclina: b(1.3) * 8 }));
  }, { tr: "funde" }),
  V15("29b", "“Ah! Tu que destróis o templo de Deus", (t, d) => {
    const u = ease((t - 0.6) / (d * 0.55)), c = [540, 780, lerp(1.04, 1, t / d)];
    return cam(c, ceu("tarde"), 0.08) + cam(c, nuvens15(t, "#c98a7a", 0.8), 0.2) + cam(c, clarao(540, 700, 760, 0.6) + templo15(u, t) + `<path d="M-1200 1110 H2300 V2400 H-1200Z" fill="#b98a5f"/>`) + poeirao15(540, 1090, t, 0.7, 12, 2.2);
  }, { tr: "funde", som: [[0.7, "trovao"]] }),
  V15("29b", "e o reconstróis em três dias,", (t, d) => {
    const u = 1 - ease(t / (d * 0.7)), c = [540, 780, lerp(1, 1.04, t / d)], v = 1 - u;
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 640, 1100 * v + 200, 1) + raios(540, 640, 1300 * v, t, 30, 0.5), 0.4) + cam(c, templo15(u, t) + `<path d="M-1200 1110 H2300 V2400 H-1200Z" fill="#d9b070"/>` + [0, 1, 2].map((i) => { const q = pop(t, 0.2 + i * d * 0.2, 0.4); return clarao(330 + i * 210, 330, 110 * q, 0.9) + `<circle cx="${330 + i * 210}" cy="330" r="${n1(38 * Math.max(0, q))}" fill="#fff6d2"/>`; }).join(""));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  V15("30", "salva-te a ti mesmo,", (t, d) => calvario([600, 760, 1.3], t, "tarde", { luz: [820, 440, 800], semCidade: 1 }) + crucificado(830, 1040, 1, t, {}) + pass(1, 270, 1430, 2.5, t, { pose: [[0, "maos"], [0.4, "abre"]], fala: 1, olhar: 0.7, cima: 0.5 }), { tr: "funde" }),
  V15("30", "descendo da cruz!”", (t, d) => {
    const c = chaves(t, [[0, 540, 960, 1.45], [d, 540, 560, 1.35]]);
    return calvario(c, t, "tarde", { luz: [540, 520, 1000] }) + cam(c, feixe(540, -100, 540, 1000, 90, 260, 0.5) + crucificado(540, 1000, 1.15, t, {}));
  }, { tr: "funde", som: [[0.5, "vento"]] }),
  V15("31a", "Da mesma forma, os chefes dos sacerdotes,", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.1, t / d)], u = sai(t / 1);
    return calvario(c, t, "tarde", { luz: [760, 480, 700], cidade: 1300 }) + cam(c, crucificado(860, 960, 0.8, t, {}) + chefe(0, lerp(260, 470, u), 1230, 2.1, t, { anda: u < 0.95 ? "anda" : 0, pose: "cruzados", olhar: 0.7, cima: 0.5 }) + chefe(1, lerp(-40, 170, u), 1240, 2.1, t, { anda: u < 0.95 ? "anda" : 0, pose: "maos", olhar: 0.7, cima: 0.5 }));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  V15("31a", "com os escribas,", (t, d) => {
    const c = [540, 790, lerp(1.1, 1.04, t / d)];
    return calvario(c, t, "tarde", { luz: [260, 480, 700], semCidade: 1 }) + cam(c, crucificado(210, 960, 0.8, t, {}) + chefe(4, 610, 1230, 2.05, t, { dir: -1, pose: "queixo", olhar: 0.7, cima: 0.4 }) + chefe(3, 900, 1240, 2.05, t, { dir: -1, pose: "oferece", olhar: 0.7, cima: 0.4, mao: g(-20, -14, 0.9, `<rect x="-70" y="-17" width="140" height="34" rx="8" fill="#f8ecc9"/><path d="M-40 -17 V17" stroke="#b5533f" stroke-width="9"/>`) }));
  }),
  V15("31a", "zombavam dele e diziam uns aos outros:", (t, d) => calvario([540, 760, 1.35], t, "tarde", { luz: [540, 420, 800], semCidade: 1 }) + crucificado(540, 880, 0.62, t, {}) + chefe(0, 260, 1400, 2.6, t, { pose: "cochicha", fala: [[0, 1], [1.4, 0]], olhar: 0.8 }) + chefe(1, 820, 1400, 2.6, t, { dir: -1, pose: "cruzados", fala: [[0, 0], [1.4, 1]], olhar: 0.8 }), { tr: "funde", som: [[0.3, "sombra"]] }),
  V15("31b", "“Salvou os outros,", (t, d) => {
    const u = ease((t - 0.2) / 0.8), c = [540, 790, lerp(1.02, 1.1, t / d)];
    return memoria(casaDentro(c, t) + clarao(560, 760, 760, 0.8) + cam(c, J(790, 1210, 2.4, t, { dir: -1, pose: "leva", cara: "feliz", olhar: 0.7, cima: -0.2 }) + P("menina", 400, lerp(1290, 1230, u), 2.6, t, { ajoelha: [[0.2, 1], [1, 0]], pose: "leva", cara: [[0, "surpresa"], [0.7, "riso"]], olhar: 0.7, cima: 0.5 }) + P("mulher", 130, 1210, 2, t, { pose: "ora", cara: "riso", olhar: 0.7 })));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  V15("31b", "e a si mesmo não pode salvar!", (t, d) => {
    const c = chaves(t, [[0, 540, 640, 1.3], [d, 540, 760, 1]]);
    return calvario(c, t, "tarde", { luz: [540, 520, 1100], cidade: 540 }) + cam(c, raios(540, 480, 1000, t, 28, 0.3) + crucificado(540, 1000, 1.2, t, {}));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  V15("32a", "O Cristo, o rei de Israel,", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.1, t / d)];
    return calvario(c, t, "tempestade", { luz: [760, 460, 620], semCidade: 1 }) + cam(c, crucificado(800, 970, 0.86, t, {}) + chefe(0, 240, 1230, 2.3, t, { pose: [[0, "cruzados"], [0.4, "apontaAlto"]], fala: 1, olhar: 0.7, cima: 0.5 }) + chefe(3, -20, 1240, 2.1, t, { pose: "cruzados", olhar: 0.7, cima: 0.4 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V15("32a", "desça agora da cruz,", (t, d) => {
    const c = chaves(t, [[0, 540, 620, 1.12], [d, 540, 790, 1.12]]);
    return calvario(c, t, "tempestade", { luz: [540, 480, 800] }) + cam(c, crucificado(540, 1000, 1.15, t, {}) + vulto(chefe(1, 330, 1230, 1.2, t, { pose: "abre" }) + chefe(4, 760, 1230, 1.2, t, { dir: -1, pose: "apontaAlto" }), "#262338"));
  }),
  V15("32a", "para que vejamos e creiamos!”", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.08, t / d)];
    return calvario(c, t, "tempestade", { luz: [540, 430, 640], semCidade: 1 }) + cam(c, crucificado(540, 880, 0.66, t, {}) + chefe(1, 190, 1230, 2.2, t, { pose: "nosOlhos", fala: [[0, 1], [1.3, 0]], olhar: 0.6, cima: 0.6 }) + chefe(3, -60, 1240, 2.1, t, { pose: "cruzados", olhar: 0.6 }) + clarao(850, 960, 380, 0.7) + P("mulher2", 790, 1230, 2.1, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "reza", olhar: 0.4, cima: 0.3 }) + P("menino", 980, 1250, 2.1, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "reza", olhar: 0.4, cima: 0.3 }));
  }, { tr: "funde" }),
  V15("32b", "Também os que tinham sido crucificados com ele", (t, d) => {
    const c = [lerp(480, 600, t / d), 760, 1.08];
    return calvario(c, t, "tempestade", { luz: [540, 560, 760] }) + cam(c, LONGE(540, 1000, 1.05, t, { ladroes: { cabeca: 6 } }));
  }, { tr: "funde", som: [[0.6, "vento"]] }),
  V15("32b", "o insultavam.", (t, d) => {
    const c = chaves(t, [[0, 540, 640, 1.4], [d, 540, 600, 1.6]]);
    return calvario(c, t, "tempestade", { luz: [540, 520, 900], treva: 0.25 * ease(t / d) }) + cam(c, crucificado(540, 1000, 1.1, t, { cabeca: 13 }));
  }, { tr: "funde", som: [[0.4, "trovao"]] }),
];
const poeirao15 = (x, y, t, ini, n = 9, s = 1, cor = "#f3dfb4") => { const u = (t - ini) / 1.3; return u <= 0 || u >= 1 ? "" : vezes(n, (i) => `<circle cx="${n1(x + (i - n / 2) * 46 * s * (0.6 + u))}" cy="${n1(y - 60 * u * (1 + sem(i)))}" r="${n1((20 + sem(i + 2) * 26) * s * (0.6 + u))}" fill="${cor}" opacity="${(0.75 * (1 - u)).toFixed(2)}"/>`); };
// o templo em blocos: u = 1 desfeito, u = 0 inteiro
const templo15 = (u, t) => { const b = (x, y, w, h, cor, i) => g(lerp(x, x + (sem(i) - 0.5) * 420, u), lerp(y, 1096 - h / 2 - sem(i + 9) * 60, u * u), 1, `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="5" fill="${cor}"/><rect x="${w * 0.2}" y="${-h / 2}" width="${w * 0.3}" height="${h}" fill="#000" opacity=".07"/>`, u * (sem(i + 4) - 0.5) * 150); let s = ""; for (let r = 0; r < 6; r++) for (let k = 0; k < 6; k++) s += b(265 + k * 110, 1052 - r * 92, 104, 86, (r + k) % 2 ? "#f3e2ba" : "#ead3a2", r * 6 + k); return s + op(1 - u * 1.6, `<path d="M470 1096 V850 Q540 760 610 850 V1096Z" fill="#7d5230"/><path d="M470 1096 V850 Q540 760 610 850 V1096" fill="none" stroke="${OURO}" stroke-width="16"/>`) + [255, 385, 695, 825].map((x, i) => b(x, 820, 40, 540, "#fff8e6", 50 + i)).join("") + b(540, 512, 760, 46, OURO, 70); };
