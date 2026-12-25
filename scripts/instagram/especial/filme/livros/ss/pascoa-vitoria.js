// inclui: pascoa-pecas.js
const povo = (t, l, f = () => ({})) => l.map(([q, x, y, s], i) => P(q, x, y, s, t, { k: i * 2 + 1, dir: x < 540 ? 1 : -1, cara: "riso", olhar: 0.6, ...f(i, q) })).join("");
const chaoR = `<path d="M-900 1130 Q540 1010 2000 1130 V1600 H-900Z" fill="#a8926a"/>`;

const planos = [
  Q(116, "1Cor 15,3", "Cristo morreu pelos nossos pecados,", profecia("paulo", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return [cam(c, monte(1010, 40, 1.2, "#cfc0a0") + g(-120, 1120, 0.8, cidade15("#b8a27a", "#a8926a")) + chaoR), cam(c, clarao(540, 720, 520, 0.9) + raios(540, 700, 660, t, 24, 0.4) + g(540, 1070, 1, `<path d="M-17 0 V-560 H17 V0Z M-190 -440 H190 V-408 H-190Z" fill="#7a4a2a"/>`))];
  }, { abre: 1 }), { tr: "luz", musica: "gloria", som: [[0.3, "vento"]] }),
  Q(116, "1Cor 15,3", "segundo as Escrituras;", (t, d) => {
    const u = ease(t / (d * 0.9)), c = zum(t, d, 1, 1.05);
    return noiteAntiga(c, t, { semArvore: 1 }) + retrato("isaias", t, 180, 430, 1.3) + retrato("davi", t, 540, 330, 1.3) + retrato("zacarias", t, 900, 430, 1.3) + [[180, 655], [540, 555], [900, 655]].map(([x, y]) => fioDeLuz(x, y, 540, 1010, u, t, 10)).join("") + cam(c, clarao(540, 940, 520, 0.9) + autor("paulo", 540, 1270, 1.85, t, { pose: "carrega", cara: "feliz", olhar: 0, cima: 0.4 }) + g(545, 1108, 0.56, rolo(t + 2, 1, 1, 4)));
  }, { tr: "funde" }),
  Q(118, "1Cor 15,4", "que foi sepultado", profecia("paulo", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return [cam(c, monte(1010, 40, 1.2, "#cfc0a0") + chaoR + sepulcro(560, 1080, 1.05, 0, t, 0) + arimateia(220, 1130, 1.2, t, { pose: "ora" }) + dama(0, 880, 1135, 1.15, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "triste" })), ""];
  }), { tr: "funde" }),
  Q(118, "1Cor 15,4", "e que ressuscitou ao terceiro dia,", (t, d) => {
    const u = sai((t - 0.3) / 1), c = zum(t, d, 1.08, 1);
    return horto(c, t, "ouro", { tumulo: [540, 1150, 1.6, 1, 0.55 * u], semCruz: 1, flor: 0.5 + 0.8 * u }) + clarao(510, 930, 860 * u, 0.6) + raios(510, 930, 1900 * u, t, 36, 0.6) + cam(c, florido(t, 1300, 12, 1.5 * u) + [150, 860, 960].map((x, i) => lirio(x, 1250 + (i % 2) * 20, 1.5 * pop(t, 0.6 + i * 0.2, 0.5))).join("")) + faiscas(510, 900, t, 0.3, 30, 720) + bando(200 + t * 260, 380, t, 6, "#fff");
  }, { tr: "luz", som: [[0.2, "explosao"], [0.4, "coro"]] }),
  Q(118, "1Cor 15,4", "segundo as Escrituras;", (t, d) => noiteAntiga([540, 720, 1.2], t, { semChao: 1 }) + clarao(540, 760, 1000, 0.85) + raios(540, 760, 1300, t, 24, 0.25) + autor("paulo", 540, 1480, lerp(3.05, 3.2, ease(t / d)), t, { pose: "ergue", cara: "riso", fala: 1, olhar: [[0, -0.4], [0.9, 0.4]], cima: 0.3 }), { tr: "funde" }),
  Q(121, "1Cor 15,54", "“A morte foi tragada na vitória.", (t, d) => {
    const u = ease((t - 0.2) / (d * 0.75)), c = zum(t, d, 1.05, 1);
    return ret("#ffdf94") + cam(c, ceu("ouro"), 0.06) + clarao(540, 640, 1500 * u, 1) + raios(540, 640, 2100 * u, t, 36, 0.85 * u) + cam(c, `<path d="M-900 1160 Q540 1060 2300 1160 V2400 H-900Z" fill="#8fc46a"/>` + florido(t, 1320, 12, 1.5 * u)) + `<g opacity="${(1 - 0.35 * u).toFixed(2)}">` + vezes(26, (i) => { const a = i * 0.483 * PI, r = 60 + sem(i) * 1000, q = 1 - u, x = 540 + C(a) * (r * 0.9 + 1400 * u * u), y = 700 + S(a) * (r * 0.8 + 1100 * u * u), z = 330 * (0.4 + 0.6 * q); return `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(z)}" fill="${["#1d1d40", "#262550", "#17173a"][i % 3]}" opacity="${(0.92 * cl(q * 2)).toFixed(2)}"/>`; }) + `</g>` + op(u, cam(c, g(540, 1150, 1.25, `<path d="M-16 0 V-520 H16 V0Z M-170 -400 H170 V-368 H-170Z" fill="${OURO}"/>`))) + clarao(540, 640, 420 * u, 1);
  }, { tr: "luz", som: [[0.3, "sombra"], [1, "coro"]] }),
  Q(121, "1Cor 15,55", "Onde está, ó morte, a tua vitória?”", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1, 1.06);
    return dentro([700, 800, 1.05], t, { semPanos: 1, luz: 1 }) + cam(c, clarao(820, 940, 620, 0.95) + g(800, 992, 1.8, lencois) + raios(820, 940, 900 * u, t, 24, 0.45) + autor("paulo", 330, 1255, 2.3, t, { pose: [[0, "leva"], [1.3, "abre"]], cara: "riso", fala: 1, olhar: [[0, 0.7], [1.3, 0.2]] }) + [620, 1010, 1160].map((x, i) => lirio(x, 1240, 1.4 * pop(t, 0.3 + i * 0.25, 0.5))).join("")) + poeira(t, 24);
  }, { tr: "funde" }),
  Q(123, "1Cor 15,57", "Mas graças a Deus, que nos deu a vitória", (t, d) => {
    const c = zum(t, d, 1.03, 1), sl = (i) => Math.abs(S(t * 6 + i * 1.1)) * 38;
    return colinas(c, t, "ouro") + doAlto(t, 540, 0.9, 1.7) + cam(c, povo(t, [["mulher2", -320, 1200 - sl(1), 1.8], ["homem2", -110, 1210, 1.95], ["idosa", 120, 1220 - sl(2), 1.9], ["idoso", 960, 1220, 1.95], ["mulher", 1190, 1210 - sl(3), 1.9], ["pastor", 1390, 1200, 1.8]], (i) => ({ pose: i % 2 ? "alegria" : "ergue", cima: 0.9 })) + autor("paulo", 540, 1235, 2.25, t, { pose: "ergue", cara: "riso", fala: 1, cima: 0.9 }) + P("menino2", 320, 1290 - sl(4), 2, t, { pose: "alegria", cara: "riso", k: 3 }) + P("menina", 770, 1290 - sl(5), 2, t, { dir: -1, pose: "alegria", cara: "riso", k: 6 }) + florido(t, 1380)) + bando(200 + t * 240, 380, t, 6, "#fff");
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  Q(123, "1Cor 15,57", "por nosso Senhor Jesus Cristo.", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return cam(c, ceu("ouro"), 0.06) + clarao(540, 600, 1300, 1) + raios(540, 620, 1900, t, 36, 0.6) + cam(c, nuvens(t, 980, 9, "#fff6dc", 1.5), 0.5) + cam(c, jesus(540, 1260, 2.8, t, { pose: "abre", cara: "riso" })) + poeira(t, 28) + faiscas(540, 700, t, 0.2, 26, 760);
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(125, "Mt 28,20", "“E estai certos de que eu estou convosco", (t, d) => {
    const c = zum(t, d, 1, 1.06);
    return colinas(c, t, "ouro") + cam(c, grupo(t, [[4, -330, 1200, 1.7], [2, -110, 1215, 1.85], [6, 1400, 1200, 1.7], [1, 1190, 1215, 1.85]], (i, x) => ({ dir: x < 540 ? 1 : -1, pose: "peito", cara: "riso", olhar: 0.8 })) + jesus(540, 1205, 2.45, t, { pose: [[0, "noPeito"], [1, "acolhe"]], cara: "riso", fala: 1, olhar: S(t * 2) * 0.5 }) + apostolo(0, 160, 1290, 2.05, t, { pose: "ora", cara: "riso", olhar: 0.8, cima: 0.4 }) + apostolo(3, 920, 1290, 2.05, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.8, cima: 0.4 }));
  }, { tr: "funde", som: [[0.3, "passaros"]] }),
  Q(125, "Mt 28,20", "todos os dias, até o fim do mundo.”", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1.06, 1);
    return cam(c, ceu("madrugada"), 0.06) + op(0.55 + 0.45 * u, cam(c, ceu("ouro"), 0.06)) + clarao(540, 520, 1200, 0.95) + raios(540, 520, 1700, t, 32, 0.4) + jesus(540, 1130, 2.9, t * 0.7, { pose: "abre", cara: "riso", cima: -0.3, luz: 1 }) + cam(c, monte(1060, 50, 1.9, "#a9c97c"), 0.5) + cam(c, `<path d="M-900 1100 Q540 1030 2300 1100 V2400 H-900Z" fill="#84b862"/><path d="M500 1090 Q560 1180 420 1260 Q300 1340 380 2400 H760 Q640 1340 620 1240 Q640 1150 580 1090Z" fill="#f3dfae"/>` + povo(t, [["idosa", 120, 1230, 1.3], ["homem2", 260, 1225, 1.35], ["menina", 370, 1250, 1.35], ["padre", 540, 1200, 1.35], ["menino2", 700, 1250, 1.35], ["mulher", 815, 1225, 1.35], ["idoso", 960, 1230, 1.3], ["mulher2", -80, 1240, 1.3], ["pastor", 1160, 1240, 1.3]], (i, q) => ({ pose: q === "padre" ? "abre" : i % 2 ? "ora" : "acena", cima: 0.6 })) + florido(t, 1370)) + bando(-60 + 230 * u, 430, t, 5, "#fff");
  }, { tr: "luz", pausa: 1.2, som: [[0.2, "coro"]] }),
];
