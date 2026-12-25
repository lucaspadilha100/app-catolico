// inclui: quinta-pecas.js
const fogo = (x, o = 0.5, r = 620) => clarao(x, 760, r, o);
const MALCO = { tunica: "#a8936a", manto: "#4f6a80", pele: 3, cabelo: "#5a3a1f", barba: 0, faixa: "#c9a062" };
const malco = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 7.3, ...o, roupa: MALCO });
POSES.ferido = (t) => ({ d: [28, -92 + S(t * 3) * 2], e: [-22, -118] });
const maoNaOrelha = (x, y, s, t) => g(x, y, s, `<path d="M-46 -112 Q-104 -128 -76 -186" stroke="${MALCO.manto}" stroke-width="34" fill="none" stroke-linecap="round"/><circle cx="${n1(-66 + S(t * 5) * 1.5)}" cy="-206" r="19" fill="${PELE[3]}"/>`);
const cai = (i, x, y, s, t, ini, l, a = 78) => { const u = ease((t - ini) / 0.55), q = t > ini + 0.5 ? S((t - ini - 0.5) * 18) * 3 * Math.exp(-(t - ini - 0.5) * 5) : 0; return g(x + l * 70 * u, y - 30 * u * 0, 1, `<g transform="rotate(${n1(l * a * u + q)})">${guarda(i, 0, -70 * s * u * 0, s, t, { voa: 0, pose: u > 0.05 ? "alegria" : "peito", cara: "surpresa", olhar: 0 })}</g>`); };
const pilha = (t, ini, x, y) => { const u = cl((t - ini) / 0.5); return g(x, lerp(y - 420, y, u * u), 1.5, tocha(t), lerp(10, 96, u)); };
const deLado = (t, c, x, s, o = {}) => cam(c, halo(x, 1225, s, 0.85) + J(x, 1225, s, t, o));

const planos = [
  L(1, "Mt 26,45", "Então voltou aos discípulos e lhes disse:", (t, d) => {
    const u = ease(t / (d * 0.55)), c = chao(t, d, 1, 1.08);
    return getsemani(c, t, { lua: [800, 400, 66] }) + luar(0.34) + cam(c, dormindo2("tiago", 610, 1215, 1.75, t, -14) + dormindo2("joao", 790, 1235, 1.8, t, 15) + dormindo2("pedro", 970, 1215, 1.85, t, -12) + halo(lerp(-60, 290, u), 1220, 2.2, 0.75) + J(lerp(-60, 290, u), 1225, 2.2, t, { anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "peito", fala: [[0, 0], [d * 0.7, 1]], cara: "serio", olhar: 0.7, cima: -0.2 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.8, "passos"]] }),
  L(2, "Mt 26,45", "“Dormi agora e descansai. Eis que chegou a hora", (t, d) => jardimPerto(t, 640) + luar(0.28) + clarao(540, 780, 820, 0.65) + fogo(1300, 0.6 * ease((t - 1.4) / 0.8), 700) + J(540, 1450, lerp(3.05, 3.25, ease(t / d)), t, { pose: [[0, "acolhe"], [1.5, "peito"]], fala: 1, cara: [[0, "feliz"], [1.5, "serio"]], olhar: [[0, -0.5], [1.6, 0.8]], cima: [[0, -0.4], [1.6, 0.2]] }), { som: [[1.6, "batida"]] }),
  L(2, "Mt 26,45", "em que o Filho do Homem será entregue", (t, d) => {
    const c = zum(t, d, 1, 1.08), u = t / d;
    return jerusalem(c, t, "noite", { lua: [800, 400, 66], semTrilha: 1 }) + luar(0.2) + cam(c, vezes(13, (i) => { const v = cl(u * 0.7 + 0.35 - i * 0.05); return v <= 0.02 ? "" : g(lerp(560, 300, v) + 80 * S(v * 6), lerp(900, 1120, v), lerp(0.18, 0.55, v), chama(t + i)); }) + halo(800, 1320, 2.4, 0.6) + J(800, 1320, 2.4, t, { dir: -1, pose: "peito", cara: "serio", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.4, "passos"], [1.2, "passos"]] }),
  L(2, "Mt 26,45", "nas mãos dos pecadores.", (t, d) => {
    const x = t * 60, c = zum(t, d, 1.03, 1.08);
    return getsemani(c, t, { lua: [540, 330, 66], semArvore: 1 }) + luar(0.3) + fogo(540, 0.5, 900) + cam(c, tropa2(t, [[-330 + x, "p"], [-90 + x, "l"], [170 + x, "e"], [420 + x, "t"], [680 + x, "p"], [920 + x, "l"], [1190 + x, "e"]], 1225, 1.95, () => ({ anda: "anda", olhar: 0.6 })));
  }, { silencio: 0.4, som: [[0.1, "passos"], [0.8, "passos"]] }),
  L(3, "Mt 26,46", "Levantai-vos, vamos!", (t, d) => {
    const c = chao(t, d, 1.05, 1.12), v = (i) => t > 0.25 + i * 0.18, e = (n, x, y, s, l, i) => (v(i) ? ap(n, x, y, s, t, { dir: l, pose: "maos", cara: "surpresa", olhar: 0.7 }) : dormindo2(n, x, y, s, t, 12 * l));
    return noJardim(c, t, { luar: 0.3 }) + cam(c, halo(560, 1225, 2.3, 0.7) + e("tiago", 40, 1215, 1.85, 1, 2) + e("pedro", 250, 1235, 1.95, 1, 0) + e("joao", 890, 1230, 1.95, -1, 1) + J(560, 1225, 2.25, t, { pose: [[0, "maos"], [0.15, "bencao"], [1, "acolhe"]], fala: 1, cara: "serio", olhar: [[0, -0.6], [0.8, 0.6]] }));
  }, { tr: "funde", som: [[0.4, "passos"]] }),
  L(3, "Mt 26,46", "Eis que está chegando aquele que me há de entregar.”", (t, d) => {
    const c = zum(t, d, 1, 1.14, 540, 800), k = lerp(0.75, 0.95, t / d);
    return getsemani(c, t, { lua: [240, 400, 60] }) + luar(0.3) + fogo(840, 0.4) + cam(c, tropa2(t, vezes2(7, (i) => [560 + i * 105 - t * 12, ["l", "", "t", "p"][i % 4]]), 1080, k, () => ({ anda: "anda", dir: -1, olhar: 0.3 })) + halo(230, 1300, 2.4, 0.8) + J(210, 1300, 2.4, t, { pose: [[0, "maos"], [0.5, "aponta"]], fala: [[0, 1], [d - 0.5, 0]], cara: "serio", olhar: 0.8 }));
  }, { som: [[0.1, "passos"], [0.8, "passos"], [1.6, "passos"]] }),
  L(4, "Jo 18,3", "Judas, então, tomou um destacamento de soldados", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return rua(c, t, "noite", 0.4) + luar(0.2) + cam(c, fogo(540, 0.45, 760) + tropa2(t, [[-300, "rt"], [-100, "r"], [100, "re"], [980, "r"], [1180, "rt"], [1380, "r"], [280, "rl"], [810, "r"]], 1195, 1.8, (i, x) => ({ dir: x < 540 ? 1 : -1, olhar: 0.6 })) + ap("judas", 540, 1235, 2.2, t, { pose: [[0, "carrega"], [0.9, "aponta"]], cara: "triste", olhar: [[0, 0], [0.9, 0.6]], cima: -0.3 }) + op(1 - ease((t - 0.8) / 0.3), g(545, 1235 - 95 * 2.2, 0.85, bolsa())));
  }, { tr: "funde", som: [[0.2, "passos"], [1.2, "passos"]] }),
  L(4, "Jo 18,3", "e os guardas enviados pelos chefes dos sacerdotes", (t, d) => {
    const c = chaves(t, [[0, 420, 780, 1.03], [d, 660, 780, 1.08]]);
    return conselho(c, t) + cam(c, chefe(0, 480, 1215, 2.15, t, { pose: [[0, "maos"], [0.6, "aponta"]], fala: [[0, 0], [0.6, 1], [1.9, 0]], cara: "serio", olhar: 0.6 }) + chefe(1, 240, 1210, 1.9, t, { pose: "maos", olhar: 0.6, cara: "triste" }) + chefe(4, 20, 1200, 1.85, t, { pose: "queixo", olhar: 0.6 }) + chefe(6, -190, 1195, 1.8, t, { pose: "maos", olhar: 0.6 }) + tropa2(t, [[790 + t * 34, "l"], [980 + t * 34, "p"], [1180 + t * 34, "t"], [1390 + t * 34, "e"]], 1220, 1.9, () => ({ anda: "anda", olhar: 0.5 })));
  }, { tr: "funde", som: [[0.8, "passos"]] }),
  L(4, "Jo 18,3", "e pelos fariseus,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return conselho(c, t) + cam(c, tropa2(t, [[1000 + t * 40, "l"], [1210 + t * 40, "p"], [1420 + t * 40, "t"]], 1200, 1.8, () => ({ anda: "anda", olhar: 0.5 })) + chefe(4, 130, 1220, 2.05, t, { pose: "queixo", olhar: 0.6, cara: "serio" }) + chefe(1, 400, 1235, 2.15, t, { pose: [[0, "maos"], [0.3, "aponta"]], olhar: 0.7, cara: "serio", fala: 1 }) + chefe(6, -130, 1210, 1.95, t, { pose: "maos", olhar: 0.6, cara: "serio" }));
  }, { som: [[0.2, "passos"]] }),
  L(4, "Jo 18,3", "e chegou ali com lanternas, tochas e armas.", (t, d) => {
    const c = chaves(t, [[0, 380, 780, 1.02], [d, 660, 780, 1.1]]), x = t * 34;
    return noJardim(c, t, { luar: 0.35 }) + cam(c, tropa2(t, vezes2(8, (i) => [-520 + i * 240 + x, ["rt", "p", "r", "l"][i % 4]]), 1090, 1.35, () => ({ anda: "anda", olhar: 0.5 })) + tropa2(t + 2, [[-440 + x, "l"], [-200 + x, "e"], [40 + x, "t"], [290 + x, "p"], [780 + x, "l"], [1020 + x, "e"], [1260 + x, "t"]], 1240, 1.85, () => ({ anda: "anda", olhar: 0.5 })) + ap("judas", 530 + x, 1250, 2.05, t, { anda: "anda", cara: "triste", olhar: 0.5, cima: -0.4 }));
  }, { silencio: 0.4, som: [[0.1, "passos"], [0.8, "passos"], [1.5, "passos"]] }),
  L(5, "Mt 26,49", "Logo se aproximou de Jesus e disse:", (t, d) => {
    const c = zum(t, d, 1, 1.1), u = ease(t / (d * 0.75));
    return noJardim(c, t, { luar: 0.35 }) + fogo(0, 0.4) + cam(c, tropa2(t, [[-360, "l"], [-170, "t"], [20, "p"]], 1150, 1.5, () => ({ olhar: 0.7 })) + halo(790, 1225, 2.3, 0.85) + ap("pedro", 1060, 1210, 1.9, t, { dir: -1, pose: "abraca", cara: "surpresa", olhar: 0.8 }) + ap("tiago", 1260, 1200, 1.8, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.8 }) + J(790, 1225, 2.3, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7 }) + ap("judas", lerp(140, 450, u), 1235, 2.15, t, { anda: u < 0.97 ? "anda" : 0, pose: u < 0.97 ? undefined : "maos", cara: "triste", olhar: 0.6, cima: -0.3 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.6, "passos"], [1.1, "passos"]] }),
  L(6, "Mt 26,49", "“Deus te salve, Mestre.”", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return jardimPerto(t, 640) + luar(0.35) + cam(c, halo(770, 1360, 2.7, 0.8) + J(780, 1360, 2.7, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7, cima: -0.2 }) + ap("judas", 310, 1360, 2.5, t, { pose: "maos", fala: [[0, 1], [d - 0.4, 0]], cara: "triste", olhar: [[0, 0.6], [1, 0.3]], cima: [[0, 0.1], [1, -0.5]] }));
  }, { tr: "funde" }),
  L(6, "Mt 26,49", "E o beijou.", (t, d) => {
    const u = ease((t - 0.1) / 0.7), c = zum(t, d, 1, 1.07);
    return cam(c, ceu("noite"), 0.08) + estrelas(t, 60, 1000) + cam(c, clarao(540, 720, 760, 0.6) + `<circle cx="540" cy="720" r="360" fill="#fdf3d0"/>`) + cam(c, `<path d="M-900 1220 Q540 1170 2300 1220 V2400 H-900Z" fill="#141a38"/>` + recorte(ap("judas", lerp(235, 318, u), 1300, 2.25, t, { pose: "maos", tomba: 9 * u, cara: "triste" }) + P("jesus", 665, 1300, 2.4, t, { pose: "maos", roupa: { aureola: 0 } }), "#141a38") + `<circle cx="665" cy="${n1(1300 - 226 * 2.4)}" r="196" fill="none" stroke="${OURO}" stroke-width="11" opacity=".95"/>`) + folhas(t, 9, "#6f8a90");
  }, { tr: "funde", silencio: 0.9, som: [[0.4, "vento"]] }),
  L(7, "Lc 22,48", "Jesus lhe disse: “Judas,", (t, d) => jardimPerto(t, 640) + luar(0.32) + clarao(700, 780, 760, 0.65) + ap("judas", 240, 1420, 2.6, t, { pose: "abraca", cara: "triste", olhar: [[0, 0.6], [0.9, 0.1]], cima: [[0, 0.1], [0.9, -0.7]] }) + J(760, 1430, 2.95, t, { dir: -1, pose: [[0, "maos"], [0.6, "ombro"]], fala: [[0, 0], [0.7, 1]], cara: "triste", olhar: 0.7 }), { tr: "funde" }),
  L(7, "Lc 22,48", "é com um beijo que entregas o Filho do Homem?”", (t, d) => jardimPerto(t, 640) + luar(0.3) + clarao(540, 780, 820, 0.6) + J(540, 1460, lerp(3.25, 3.45, ease(t / d)), t, { dir: -1, pose: "peito", fala: [[0, 1], [d - 0.4, 0]], cara: "triste", lagrima: 1, olhar: [[0, 0.6], [1.8, 0.3]], cima: 0 }), { silencio: 0.8 }),
  L(8, "Jo 18,4", "Jesus, que sabia tudo o que lhe ia acontecer,", (t, d) => jardimPerto(t, 640) + luar(0.3) + multiplica("#2a2f5a", 0.25) + clarao(430, 780, 820, 0.7) + sombraDaCruz(830, 640, 1, 0) + g(850, 760, 1, clarao(0, -200, 420 * ease((t - 0.5) / 1), 0.8) + op(ease((t - 0.5) / 1), g(0, 0, 1.25, cruz(1, "#141a38", "#0c1028")))) + J(420, 1440, lerp(2.95, 3.1, ease(t / d)), t, { pose: "peito", cara: "serio", olhar: [[0, 0], [0.6, 0.6]], cima: [[0, -0.2], [0.6, 0.5]] }), { tr: "funde" }),
  L(8, "Jo 18,4", "adiantou-se e lhes disse: “A quem buscais?”", (t, d) => {
    const u = ease(t / (d * 0.42)), c = zum(t, d, 1.02, 1.1), x = lerp(960, 700, u);
    return noJardim(c, t, { luar: 0.32 }) + fogo(60, 0.45) + cam(c, tropa2(t, [[-330, "rt"], [-140, "l"], [50, "p"], [250, "re"]], 1215, 1.85, (i) => ({ olhar: 0.7, cara: i % 2 ? "surpresa" : "serio" })) + ap("joao", 1190, 1200, 1.8, t, { dir: -1, pose: "abraca", cara: "surpresa", olhar: 0.7 }) + ap("pedro", 1040, 1210, 1.9, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + halo(x, 1225, 2.4, 0.95) + J(x, 1225, 2.4, t, { dir: -1, anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "acolhe", fala: [[0, 0], [d * 0.55, 1]], cara: "serio", olhar: 0.7 }));
  }, { som: [[0.1, "passos"], [0.6, "passos"]] }),
  L(9, "Jo 18,5", "Eles responderam: “A Jesus Nazareno.”", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return noJardim(c, t, { luar: 0.35 }) + fogo(540, 0.4, 760) + cam(c, tropa2(t, [[-240, "p"], [30, "rl"], [300, "t"], [560, "re"], [830, "l"], [1080, "rp"], [1340, "t"]], 1290, 2.1, (i) => ({ olhar: 0.6, fala: [[0, 0], [0.7 + (i % 3) * 0.1, 1]] })));
  }, {}),
  L(10, "Jo 18,5", "Jesus lhes disse: “Eu sou.”", (t, d) => {
    const u = ease((t - d * 0.5) / 0.5);
    return jardimPerto(t, 640) + luar(0.3 * (1 - u)) + clarao(540, 780, 760 + 700 * u, 0.7 + 0.3 * u) + raios(540, 780, 1700 * u, t, 38, 0.6 * u) + J(540, 1440, lerp(3, 3.15, ease(t / d)), t, { pose: [[0, "maos"], [d * 0.5, "acolhe"]], fala: [[0, 0], [d * 0.5, 1]], cara: "serio", olhar: [[0, -0.5], [d * 0.45, 0]], cima: 0.1 });
  }, { tr: "funde", silencio: 0.7, som: [[0.9, "coro"]] }),
  L(11, "Jo 18,6", "Assim que Jesus lhes disse: “Eu sou”,", (t, d) => {
    const u = ease((t - d * 0.6) / 0.5), c = zum(t, d, 1.1, 1);
    return noJardim(c, t, { luar: 0.3 }) + cam(c, clarao(540, 860, 620 + 800 * u, 0.85) + raios(540, 860, 1500 * u, t, 34, 0.55 * u) + J(540, 1225, 2.3, t, { pose: "acolhe", fala: [[0, 0], [d * 0.6, 1]], cara: "serio", olhar: 0 }) + tropa2(t, [[120, "t"], [-110, "l"], [-330, "p"], [960, "l"], [1190, "t"], [1410, "p"]], 1230, 1.9, (i, x) => ({ dir: x < 540 ? 1 : -1, cara: "surpresa", olhar: 0.7, tomba: -10 * u })));
  }, { tr: "funde" }),
  L(11, "Jo 18,6", "recuaram e caíram por terra.", (t, d) => {
    const c = zum(t, d, 1, 1.04);
    return noJardim(c, t, { luar: 0.25 }) + cam(c, clarao(540, 860, 1200, 0.95) + raios(540, 860, 1500, t, 34, 0.45) + pilha(t, 0.25, 110, 1150) + pilha(t, 0.45, 940, 1140) + cai(0, -60, 1080, 1.35, t, 0.3, -1) + cai(1, 1140, 1080, 1.35, t, 0.4, 1) + cai(1, 420, 1050, 1.2, t, 0.2, -1) + cai(3, 660, 1050, 1.2, t, 0.35, 1) + cai(2, -40, 1210, 1.6, t, 0.1, -1) + cai(4, 1120, 1210, 1.6, t, 0.25, 1) + J(540, 1215, 2.2, t, { pose: "acolhe", cara: "serio", olhar: [[0, -0.5], [0.9, 0.5]], cima: -0.2 }) + cai(3, 400, 1190, 1.4, t, 0.15, -1) + cai(1, 690, 1190, 1.4, t, 0.3, 1));
  }, { silencio: 0.6, som: [[0.5, "batida"], [0.8, "batida"]] }),
  L(12, "Jo 18,8", "“Se, pois, é a mim que buscais,", (t, d) => jardimPerto(t, 640) + luar(0.3) + fogo(-60, 0.5) + clarao(540, 780, 780, 0.65) + J(540, 1450, lerp(3, 3.15, ease(t / d)), t, { dir: -1, pose: [[0, "maos"], [0.4, "peito"]], fala: 1, cara: "serio", olhar: 0.6 }), { tr: "funde" }),
  L(12, "Jo 18,8", "deixai ir estes.”", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return noJardim(c, t, { luar: 0.3 }) + fogo(-60, 0.4) + cam(c, ap("andre", 1290, 1195, 1.8, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7 }) + ap("tiago", 1110, 1205, 1.85, t, { dir: -1, pose: "abraca", cara: "triste", olhar: 0.7 }) + ap("joao", 940, 1215, 1.9, t, { dir: -1, pose: "ora", cara: "triste", olhar: 0.7 }) + ap("pedro", 790, 1225, 1.95, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + tropa2(t, [[-280, "t"], [-60, "rl"], [120, "p"]], 1215, 1.8, () => ({ olhar: 0.7, cara: "surpresa" })) + halo(480, 1230, 2.45, 0.95) + J(480, 1230, 2.45, t, { dir: -1, pose: [[0, "maos"], [0.2, "acolhe"]], fala: [[0, 1], [d - 0.4, 0]], cara: "serio", olhar: [[0, 0.7], [0.3, -0.5], [1.2, 0.7]] }));
  }, {}),
  L(13, "Jo 18,10", "Simão Pedro, que tinha uma espada,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return jardimPerto(t, 640) + luar(0.35) + fogo(-60, 0.5) + cam(c, g(560, 1420, 2.8, g(-52, -92, 0.62, `<path d="M-14 -6 L-10 158 L0 176 L10 158 L14 -6Z" fill="#6b4426"/><path d="M0 -6 V-46" stroke="#5a3a22" stroke-width="16" stroke-linecap="round"/><path d="M-28 -8 H28" stroke="#b5822a" stroke-width="13" stroke-linecap="round"/>`, 16)) + ap("pedro", 560, 1420, 2.8, t, { pose: [[0, "maos"], [0.9, "puxa"]], cara: [[0, "surpresa"], [0.8, "bravo"]], olhar: -0.7, cima: 0 }) + op(1, g(560, 1420, 2.8, g(-56, -100, 0.62, `<path d="M-14 -6 L-10 158 L0 176 L10 158 L14 -6Z" fill="#7d5230"/><path d="M0 -6 V-46" stroke="#5a3a22" stroke-width="16" stroke-linecap="round"/><path d="M-28 -8 H28" stroke="#d9a03a" stroke-width="13" stroke-linecap="round"/>`, 16))));
  }, { tr: "funde", som: [[0.9, "batida"]] }),
  L(13, "Jo 18,10", "desembainhou-a e feriu um servo do sumo sacerdote,", (t, d) => {
    const q = d * 0.42, c = zum(t, d, 1.02, 1.1), u = cl((t - q) / 0.45);
    if (t < q) return noJardim(c, t, { luar: 0.4, lua: [540, 520, 170] }) + cam(c, clarao(540, 940, 560, 0.7) + tropa2(t, [[-180, "t"], [1270, "l"]], 1200, 1.7, () => ({ cara: "surpresa", olhar: 0.6 })) + recorte(ap("pedro", 540, 1250, 2.2, t, { pose: [[0, "peito"], [0.3, "alto"]], mao: g(0, 0, 0.9, espada(1.2)) }), "#10163a")) + estrelinha(760, 440, 1.9 * Math.max(0, S((t - 0.5) * 5)), t * 60);
    return noJardim(c, t, { luar: 0.35 }) + cam(c, clarao(560, 900, 520, 0.5) + guarda(2, 170, 1225, 1.95, t, { pose: "cobre", cara: "surpresa", olhar: 0.7 }) + ap("tiago", 1010, 1220, 1.95, t, { dir: -1, pose: "cobre", cara: "surpresa", olhar: 0.7 }) + malco(560 + 30 * ease((t - q) / 0.5), 1235, 2.2, t - q, { pose: [[0, "maos"], [0.25, "peito"], [0.8, "ferido"]], cara: [[0, "surpresa"], [0.9, "triste"]], olhar: -0.5, tomba: 8 * S(cl(t - q) * PI) }) + (t - q > 0.85 ? maoNaOrelha(590, 1235, 2.2, t) : "")) + op(1 - ease((t - q - 0.25) / 0.4), `<path d="M250 420 Q640 420 860 820" stroke="#fff" stroke-width="26" fill="none" stroke-linecap="round" stroke-dasharray="${n1(900 * u)} 1400"/>`);
  }, { som: [[1.3, "vento"], [1.6, "batida"]] }),
  L(13, "Jo 18,10", "cortando-lhe a orelha direita.", (t, d) => jardimPerto(t, 400) + luar(0.32) + clarao(540, 820, 700, 0.5) + malco(540, 1430, lerp(2.85, 3, ease(t / d)), t, { pose: "ferido", cara: "triste", lagrima: 1, olhar: [[0, 0.2], [0.8, -0.4]], cima: -0.4, inclina: -7, tomba: 0 }) + maoNaOrelha(540, 1430, lerp(2.85, 3, ease(t / d)), t) + guarda(1, 1080, 1420, 2.3, t, { dir: -1, pose: "cobre", cara: "surpresa", olhar: 0.7 }), { silencio: 0.5 }),
  L(14, "Jo 18,11", "Mas Jesus disse a Pedro:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), u = ease(t / 0.6);
    return noJardim(c, t, { luar: 0.3 }) + cam(c, ap("andre", 1240, 1200, 1.8, t, { dir: -1, pose: "cobre", cara: "surpresa", olhar: 0.7 }) + ap("pedro", 840, 1235, 2.15, t, { dir: -1, pose: "alto", cara: [[0, "bravo"], [0.8, "surpresa"]], olhar: 0.7, mao: g(0, 0, 0.8, espada(1.1)) }) + halo(420, 1230, 2.4, 0.9) + J(lerp(300, 420, u), 1230, 2.4, t, { anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "estende", fala: [[0, 0], [0.7, 1]], cara: "serio", olhar: 0.7 }) + malco(80, 1240, 1.95, t, { pose: "ferido", cara: "triste", olhar: 0.4, cima: -0.4 }) + maoNaOrelha(80, 1240, 1.95, t));
  }, { tr: "funde" }),
  L(14, "Jo 18,11", "“Mete a tua espada na bainha.", (t, d) => {
    const u = ease((t - 0.5) / 0.8);
    return jardimPerto(t, 640) + luar(0.3) + clarao(260, 820, 720, 0.7) + J(240, 1420, 2.7, t, { pose: "ombro", fala: 1, cara: "serio", olhar: 0.7 }) + ap("pedro", 790, 1430, 2.7, t, { dir: -1, pose: [[0, "alto"], [0.5, "maos"]], cara: [[0, "surpresa"], [0.9, "triste"]], olhar: [[0, 0.7], [1, 0.3]], cima: [[0, 0.2], [1.1, -0.6]] }) + g(lerp(560, 870, u), lerp(720, 1080, u), 2, espada(1.1), lerp(0, 190, u));
  }, { som: [[1.1, "batida"]] }),
  L(14, "Jo 18,11", "Não hei de beber o cálice que o Pai me deu?”", (t, d) => {
    const u = ease((t - 0.4) / 0.9);
    return jardimPerto(t, 640) + luar(0.25) + clarao(400, 780, 780, 0.65) + op(u, feixe(810, -200, 810, 900, 80, 220, 0.55) + clarao(810, 620, 380, 1) + raios(810, 620, 460, t, 26, 0.45) + g(810, 710 + S(t * 1.8) * 10, 1.8, calice())) + J(400, 1440, lerp(2.95, 3.05, ease(t / d)), t, { pose: [[0, "maos"], [0.9, "peito"]], fala: [[0, 1], [d - 0.4, 0]], cara: "feliz", olhar: 0.7, cima: [[0, 0], [0.7, 0.6]] });
  }, { tr: "luz", silencio: 0.6, som: [[0.4, "coro"]] }),
  L(15, "Lc 22,51", "E, tocando-lhe a orelha, o curou.", (t, d) => {
    const u = ease((t - 0.3) / 0.6), v = ease((t - 0.9) / 0.5), c = zum(t, d, 1, 1.07);
    return jardimPerto(t, 640) + luar(0.3 - 0.15 * v) + cam(c, clarao(300, 820, 700, 0.65) + malco(760, 1400, 2.65, t, { dir: -1, pose: [[0, "ouvido"], [0.6, "maos"], [1.7, "peito"]], cara: [[0, "triste"], [1.1, "surpresa"], [1.7, "feliz"]], olhar: 0.5, cima: 0.1 }) + J(290, 1410, 2.8, t, { pose: [[0, "maos"], [0.2, "tocaOrelha"]], cara: "feliz", olhar: 0.7, cima: 0.1 }) + clarao(610, 830, 330 * v, 1) + raios(610, 830, 420 * v, t, 24, 0.6) + faiscas(610, 830, t, 0.95, 16, 240));
  }, { tr: "funde", silencio: 0.8, som: [[0.9, "coro"]] }),
  L(16, "Mt 26,50", "Então os outros se aproximaram,", (t, d) => {
    const c = zum(t, d, 1, 1.1), u = ease(t / d);
    return noJardim(c, t, { luar: 0.36 }) + cam(c, halo(540, 1225, 2.3, 0.85) + J(540, 1225, 2.3, t, { pose: "maos", cara: "serio", olhar: [[0, -0.6], [1, 0.6]] }) + tropa2(t, [[lerp(-560, -330, u), "rt"], [lerp(-300, -90, u), "p"], [lerp(-40, 140, u), "l"], [lerp(1120, 940, u), "re"], [lerp(1380, 1170, u), "t"], [lerp(1640, 1410, u), "rl"]], 1225, 1.9, (i, x) => ({ dir: x < 540 ? 1 : -1, anda: "anda", olhar: 0.7 })));
  }, { tr: "funde", som: [[0.1, "passos"], [0.8, "passos"]] }),
  L(16, "Mt 26,50", "lançaram as mãos sobre Jesus e o prenderam.", (t, d) => {
    const q = d * 0.6, c = zum(t, d, 1.04, 1.14), u = ease((t - 0.1) / 0.8);
    if (t > q) return jardimPerto(t, 640) + luar(0.32) + clarao(540, 800, 760, 0.7) + preso(540, 1440, lerp(3, 3.12, ease((t - q) / (d - q))), t, { cara: "triste", olhar: 0, cima: [[0, -0.5], [q + 0.4, 0.4]] });
    return noJardim(c, t, { luar: 0.35 }) + cam(c, halo(540, 1225, 2.3, 0.9) + tropa2(t, [[-180, "t"], [1260, "l"]], 1200, 1.85, () => ({ olhar: 0 })) + J(540, 1225, 2.3, t, { pose: "maos", cara: "serio", olhar: 0 }) + guarda(2, lerp(40, 215, u), 1240, 2, t, { anda: u < 0.96 ? "anda" : 0, pose: u < 0.4 ? undefined : "estende", olhar: 0.7 }) + guarda(1, lerp(1040, 865, u), 1240, 2, t, { dir: -1, anda: u < 0.96 ? "anda" : 0, pose: u < 0.4 ? undefined : "estende", olhar: 0.7 }));
  }, { silencio: 0.8, som: [[0.2, "passos"], [0.9, "sombra"]] }),
  L(17, "Lc 22,53", "“Estando eu todos os dias convosco no templo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return templo(c, t) + cam(c, clarao(540, 820, 620, 0.7) + multidao(t, [70, 260, 840, 1030, -130, 1220], 1215, 1.75, ["idosa", "homem2", "mulher", "idoso", "mulher2", "homem"], (i) => ({ dir: [1, 1, -1, -1, 1, -1][i], cara: i % 2 ? "riso" : "feliz", olhar: 0.7, pose: i % 3 ? "maos" : "peito" })) + J(550, 1225, 2.25, t, { pose: [[0, "maos"], [0.4, "oferece"], [1.5, "acolhe"]], fala: 1, cara: "riso", olhar: S(t * 2.2) * 0.7 }) + multidao(t, [360, 740], 1255, 1.9, ["menino2", "menina"], (i) => ({ dir: i ? -1 : 1, cara: "riso", olhar: 0.7, cima: 0.5, pose: "maos" })));
  }, { tr: "luz", som: [[0.3, "passaros"]] }),
  L(17, "Lc 22,53", "nunca estendestes as mãos contra mim.", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return noJardim(c, t, { luar: 0.32 }) + fogo(1100, 0.4) + cam(c, halo(400, 1290, 2.6, 0.85) + tropa2(t, [[1230, "t"], [1000, "rl"]], 1290, 2.1, () => ({ dir: -1, cara: "triste", olhar: [[0, 0.7], [1, 0.1]], cima: [[0, 0], [1, -0.7]] })) + guarda(1, 770, 1310, 2.2, t, { dir: -1, pose: [[0, "estende"], [0.9, "maos"]], cara: "triste", olhar: [[0, 0.7], [1, 0]], cima: [[0, 0], [1, -0.8]] }) + preso(390, 1300, 2.6, t, { fala: 1, olhar: 0.7 }));
  }, { tr: "funde" }),
  L(18, "Lc 22,53", "Mas esta é a vossa hora e o poder das trevas.”", (t, d) => {
    const u = ease(t / (d * 0.8));
    return jardimPerto(t, 640) + luar(0.4) + multiplica("#10142e", 0.35 + 0.45 * u) + clarao(540, 820, lerp(900, 620, u), 0.95) + preso(540, 1440, lerp(3, 3.12, ease(t / d)), t, { fala: [[0, 1], [d - 0.4, 0]], cara: "serio", olhar: [[0, 0.5], [1.4, 0]], cima: 0.1 }) + vezes(6, (i) => { const l = i % 2 ? 1 : -1, x = 540 + l * lerp(980, 640, u) + 40 * S(t * 1.1 + i); return `<ellipse cx="${n1(x + l * i * 20)}" cy="${430 + i * 130}" rx="420" ry="230" fill="url(#treva)" opacity=".8"/>`; });
  }, { silencio: 0.8, som: [[0.3, "sombra"], [1.4, "vento"]] }),
  L(19, "Mt 26,56", "Então todos os discípulos o abandonaram", (t, d) => {
    const c = zum(t, d, 1.1, 1), v = ease((t - 0.5) / 2.1) * 760, l = ["andre", "tome", "tiago", "mateus", "joao", "filipe", "pedro", "tadeu"];
    return noJardim(c, t, { luar: 0.38 }) + cam(c, l.map((n, i) => { const e = i % 2 ? 1 : -1, x = 540 + e * (250 + (i >> 1) * 110 + v * (0.75 + (i >> 1) * 0.16)); return ap(n, x, 1130 + (i >> 1) * 22, 1.6, t, { dir: e, anda: "corre", cara: "surpresa", olhar: -0.8 }); }).join("") + halo(540, 1235, 2.2, 0.95) + preso(540, 1235, 2.2, t, { cara: "triste", olhar: [[0, -0.6], [1.2, 0.6], [2.4, 0]], cima: [[0, 0], [2.4, -0.5]] }));
  }, { tr: "funde", som: [[0.4, "passos"], [1, "passos"]] }),
  L(19, "Mt 26,56", "e fugiram.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12), v = t * 90;
    return getsemani(c, t, { lua: [540, 380, 84] }) + luar(0.4) + cam(c, [["joao", -1, 330], ["pedro", 1, 760], ["tiago", 1, 900], ["andre", -1, 190], ["tome", 1, 1040], ["mateus", -1, 50]].map(([n, l, x]) => ap(n, x + l * v, 1075, 0.85, t, { dir: l, anda: "corre", cara: "surpresa" })).join("") + halo(540, 1235, 2.2, 0.95) + preso(540, 1240, 2.25, t, { cara: "triste", olhar: 0, cima: [[0, 0], [0.5, -0.5]] })) + folhas(t, 10, "#6f8a90");
  }, { silencio: 1.4, som: [[0.2, "passos"], [0.8, "vento"]] }),
];
POSES.tocaOrelha = (t) => ({ d: [116, -206 + S(t * 2) * 2], e: [-58, -80] });
const dormindo2 = (n, x, y, s, t, i) => apDeJoelhos(n, x, y, s, t * 0.6, { cara: "dorme", pose: "maos", inclina: i });
