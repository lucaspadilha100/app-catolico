// inclui: 16-pecas.js
const PEREGRINO = { tunica: "#b98f62", manto: "#7d6a8a", faixa: "#5c4630", veu: undefined };
const CAMINHANTES = [{ tunica: "#6f9a8a", manto: "#c98a4a", cabelo: "#5c3a1f", pele: 1, faixa: "#4a3a22" }, { tunica: "#c9b06a", manto: "#5a6f9a", cabelo: "#2a1a0c", pele: 3, faixa: "#33507a" }];
const viajante = (i, x, y, s, t, o = {}) => P(i ? "homem" : "homem2", x, y, s, t, { k: i * 3 + 2, ...o, roupa: CAMINHANTES[i] });
const cajado = `<path d="M0 -120 V150" stroke="#8a5a34" stroke-width="16" stroke-linecap="round"/><path d="M0 -116 q-4 -40 30 -36" stroke="#8a5a34" stroke-width="16" fill="none" stroke-linecap="round"/>`;
const nevoa = (x, y, s, t, o = 1) => op(o, g(x, y, s, `<circle r="170" fill="url(#treva)" opacity=".7"/>` + vezes(8, (i) => { const a = i * 0.78 + t * 0.9, l = 50 + 24 * S(t * 3 + i * 2); return `<circle cx="${n1(C(a) * l)}" cy="${n1(S(a) * l * 0.85)}" r="${n1(38 + 10 * S(t * 4 + i))}" fill="${i % 2 ? "#3a3560" : "#4a4574"}" opacity=".85"/>`; })));
// o cenáculo: sala de cima, com a mesa e as janelas
const sala = (c, t, o = {}) => { const e = o.escuro ?? 0; return ret("#d9b98a") + cam(c, `<rect x="-900" y="-400" width="2900" height="1560" fill="#e2c496"/>${[-330, 60, 760, 1150].map((x) => `<path d="M${x} 640 V430 Q${x + 80} 320 ${x + 160} 430 V640Z" fill="${e > 0.4 ? "#1d2350" : "#bfe6f5"}" stroke="#8a5a34" stroke-width="18"/>`).join("")}<path d="M420 700 V380 Q540 230 660 380 V700Z" fill="#d3b180" stroke="#8a5a34" stroke-width="18"/><rect x="-900" y="-400" width="2900" height="590" fill="#a87a4a"/>${vezes(10, (i) => `<rect x="${-560 + i * 240}" y="150" width="44" height="70" fill="#7d5530"/>`)}`, 0.8) + cam(c, `<rect x="-900" y="1130" width="2900" height="1300" fill="#a56f42"/>${vezes(12, (i) => `<path d="M${-700 + i * 230} 1130 L${-1100 + i * 290} 2400" stroke="#7d4f2a" stroke-width="7" opacity=".5"/>`)}`) + (e ? multiplica("#5a5a98", 0.7 * e) : ""); };
const nuvens = (t, y, n = 9, cor = "#ffffff", s = 1.9) => vezes(n, (i) => nuvem(-460 + i * 260 + S(t * 0.6 + i) * 22, y + (i % 2) * 60, s, 1, cor));
const grupo = (t, lista, f = () => ({})) => lista.map(([i, x, y, s]) => apostolo(i, x, y, s, t, f(i, x))).join("");

const planos = [
  N(9, 9, "Tendo ressuscitado de manhã,", (t, d) => {
    const u = ease(t / d), c = chaves(t, [[0, 540, 840, 1.12], [d, 540, 770, 1]]);
    return jardim(c, t, "ouro", { sol: [300, 720 - 120 * u], tumulo: [820, 1150, 1.3, 1, 0.8], semCruz: 1 }) + cam(c, jesus(330, 1225, 2.35, t, { pose: [[0, "maos"], [0.7, "abre"]], cara: "riso", olhar: 0.3, cima: 0.3 }) + vezes(3, (i) => g([20, 700, 880][i] + S(t * 2 + i) * 30, 560 + (i % 2) * 110 + S(t * 3 + i) * 24, 0.8, borboleta(t + i)))) + bando(500 + t * 180, 380, t, 5, "#fff");
  }, { musica: "gloria", som: [[0.1, "coro"], [1, "passaros"]] }),
  N(9, 9, "no primeiro dia da semana,", (t, d) => {
    const x = 380 + t * 110, c = [lerp(520, 600, t / d), 790, 1.04];
    return jardim(c, t, "dia", { semCruz: 1, flor: 1.3 }) + cam(c, vezes(9, (i) => { const q = -260 + i * 170; return g(q, 1315, 1.6 * cl((x + 60 - q) / 160), flor(t, i, ["#ff8fa6", "#fff1a0", "#b9a2ff", "#fff"][i % 4])); }) + jesus(x, 1225, 2.35, t, { anda: "anda", cara: "riso", olhar: S(t * 2) * 0.6 }) + g(x - 330, 1250 - Math.abs(S(t * 7)) * 34, 1.2, ovelha(t * 3)));
  }, { tr: "desliza", som: [[0.2, "passaros"]] }),
  N(9, 9, "Jesus apareceu primeiro a Maria Madalena,", (t, d) => {
    const k = 0.9, c = [540, 780, lerp(1.02, 1.12, t / d)];
    return jardim(c, t, "ouro", { tumulo: [-250, 1140, 0.9, 1, 0.4], semCruz: 1 }) + cam(c, jesus(740, 1220, 2.45, t, { dir: -1, pose: [[0, "maos"], [k, "leva"]], cara: "riso", olhar: 0.7, cima: -0.2, luz: 0.5 + 0.5 * ease(t / k) }) + dama(0, 290, 1245, 2.35, t, { ajoelha: [[k + 0.2, 0], [k + 0.7, 0.8]], pose: [[0, "peito"], [k, "cobre"], [k + 0.7, "ora"]], cara: [[0, "triste"], [k, "surpresa"], [k + 0.6, "riso"]], olhar: [[0, -0.5], [k, 0.8]], cima: [[0, -0.4], [k, 0.4]], lagrima: 1 }));
  }, { tr: "luz", som: [[0.7, "coro"]] }),
  N(9, 9, "de quem tinha expulsado sete demônios.", (t, d) => {
    const k = 0.7, u = sai((t - k) / 1.1), c = [540, 780, lerp(1.02, 1.08, t / d)];
    return colinas(c, t, "tarde") + multiplica("#5a4a80", 0.5 * (1 - u)) + cam(c, clarao(430, 780, 800 * u, 0.9) + raios(430, 780, 1100 * u, t, 24, 0.4) + vezes(7, (i) => { const a = -PI * 0.72 + (i * PI) / 7; return nevoa(760 + C(a) * (250 + 900 * u), 850 + S(a) * (270 + 700 * u), 0.62 * (1 - 0.6 * u), t + i, 1 - ease((u - 0.35) / 0.6)); }) + P("jesus", 280, 1220, 2.4, t, { pose: [[0, "peito"], [k, "estende"]], cara: "feliz", olhar: 0.7 }) + dama(0, 740, 1235, 2.35, t, { dir: -1, pose: [[0, "tapa"], [k + 0.6, "ora"]], cara: [[0, "triste"], [k + 0.7, "feliz"]], olhar: 0.7, cima: [[0, -0.6], [k + 0.7, 0.3]] }));
  }, { tr: "funde", som: [[0.1, "sombra"], [0.8, "vento"]] }),
  N(10, 10, "Ela foi anunciar isso", (t, d) => {
    const x = 210 + t * 150, c = [lerp(500, 580, t / d), 780, 1.04];
    return aldeia(c, t, "ouro", 0) + cam(c, P("menina", 930, 1230, 2.1, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7, k: 4 }) + dama(0, x, 1225, 2.45, t, { anda: "corre", cara: "riso", olhar: 0.7, lagrima: 0 }) + g(x - 380, 1250, 1.2, galinha(t, 0, { corre: 1, susto: 1 })));
  }, { tr: "desliza", som: [[0, "passos"], [0.5, "passos"]] }),
  N(10, 10, "aos que tinham andado com ele,", (t, d) => {
    const x = 380 + t * 60, c = [540, 780, 1.03];
    return colinas(c, t, "dia") + cam(c, P("jesus", x + 220, 1205, 2.05, t, { anda: "anda", cara: "feliz", olhar: -0.5 }) + grupo(t, [[2, x - 480, 1205, 1.75], [3, x - 260, 1225, 1.75], [1, x - 30, 1205, 1.75], [0, x + 470, 1220, 1.8]], () => ({ anda: "anda", cara: "riso", olhar: 0.6 }))) + op(0.25, `<rect width="1080" height="1920" fill="#fff1c8"/>`);
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  N(10, 10, "os quais estavam aflitos e chorando.", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.12, t / d)];
    return sala(c, t, { escuro: 0.7 }) + cam(c, clarao(540, 1090, 560, 0.7) + grupo(t, [[4, -190, 1200, 1.9], [2, 130, 1215, 2.05], [1, 930, 1215, 2.05], [6, 1250, 1200, 1.9]], (i) => ({ dir: i === 1 || i === 6 ? -1 : 1, pose: i === 2 ? "queixo" : "peito", cara: "triste", cima: -0.5, olhar: 0.4 })) + apostolo(0, 400, 1255, 2.3, t, { pose: "maos", cara: "triste", lagrima: 1, cima: -0.6, olhar: 0.3 }) + apostolo(3, 670, 1255, 2.2, t, { dir: -1, pose: "ora", cara: "triste", lagrima: 1, cima: -0.4, olhar: 0.4 }) + g(535, 1300, 1.3, lamparina(t)));
  }, { tr: "funde", musica: "sereno", som: [[0.2, "vento"]] }),
  N(11, 11, "Mas eles, ouvindo dizer que Jesus estava vivo", (t, d) => {
    const c = [540, 780, lerp(1, 1.08, t / d)];
    return sala(c, t, { escuro: 0.35 }) + cam(c, clarao(300, 800, 620, 0.8) + dama(0, 290, 1230, 2.4, t, { pose: [[0, "abre"], [1, "prega"]], cara: "riso", fala: 2, olhar: 0.7 }) + grupo(t, [[1, 640, 1200, 1.95], [2, 1160, 1205, 1.9]], () => ({ dir: -1, pose: "peito", cara: "surpresa", olhar: 0.8 })) + apostolo(0, 890, 1240, 2.15, t, { dir: -1, pose: [[0, "maos"], [1.2, "queixo"]], cara: [[0, "surpresa"], [1.6, "triste"]], olhar: 0.8 }) + apostolo(4, -140, 1200, 1.9, t, { pose: "queixo", cara: "surpresa", olhar: 0.8 }));
  }, { tr: "desliza" }),
  N(11, 11, "e que ela o tinha visto,", (t, d) => {
    const c = [540, 780, 1.03];
    return sala(c, t, { escuro: 0.35 }) + cam(c, clarao(300, 800, 560, 0.8) + dama(0, 290, 1330, 2.75, t, { pose: "peito", cara: "riso", olhar: 0.6, cima: 0.7 })) + sonho(770, 540, 1 * pop(t, 0.1, 0.45), "s16c", `<rect x="-300" y="-220" width="600" height="440" fill="#f9d98a"/><path d="M-300 110 Q0 70 300 110 V230 H-300Z" fill="#84b862"/>${vezes(5, (i) => g(-220 + i * 110, 180, 0.6, flor(t, i, ["#fff", "#ff9bb0"][i % 2])))}${jesus(0, 170, 1.2, t, { pose: "abre", cara: "riso" })}`);
  }, {}),
  N(11, 11, "não acreditaram.", (t, d) => {
    const c = [540, 780, lerp(1.04, 1.14, t / d)];
    return sala(c, t, { escuro: 0.45 }) + cam(c, apostolo(4, -170, 1230, 2.1, t, { pose: "nega", cara: "triste", olhar: S(t * 5) * 0.7 }) + apostolo(1, 190, 1260, 2.35, t, { pose: "queixo", cara: "triste", olhar: S(t * 4) * 0.8 }) + apostolo(2, 890, 1260, 2.35, t, { dir: -1, pose: "nega", cara: "triste", olhar: S(t * 4 + 1) * 0.8 }) + apostolo(6, 1260, 1230, 2.1, t, { dir: -1, pose: "queixo", cara: "triste", olhar: 0.5 }) + apostolo(0, 540, 1290, 2.55, t, { pose: "maos", cara: "triste", olhar: [[0, 0], [0.7, -0.6]], tomba: S(t * 5) * 3 }));
  }, { som: [[0.3, "vento"]] }),
  N(12, 12, "Depois disso, ele se mostrou", (t, d) => {
    const x = 350 + t * 30, c = [540, 780, 1.03];
    return colinas(c, t, "tarde") + cam(c, `<path d="M-900 1150 Q200 1110 1000 1150 T2400 1130 V1290 Q1500 1260 700 1292 T-900 1300Z" fill="#efd9a0"/>` + viajante(0, x + 270, 1215, 1.9, t, { anda: "anda", cara: "triste", olhar: 0.5, cima: -0.3 }) + viajante(1, x + 540, 1230, 1.95, t, { anda: "anda", cara: "triste", olhar: -0.5, cima: -0.3 }) + clarao(x - 180, 900, 480, 0.8) + P("jesus", x - 200 + t * 15, 1205, 2, t, { roupa: PEREGRINO, anda: "anda", pose: "leva", cara: "feliz", olhar: 0.7, mao: cajado }));
  }, { tr: "funde", som: [[0.2, "passos"], [1, "passos"]] }),
  N(12, 12, "com outra aparência", (t, d) => colinas([540, 700, 1.35], t, "tarde") + clarao(540, 720, 820, 0.85) + raios(540, 720, 900 * ease(t / 0.8), t, 20, 0.3) + P("jesus", 540, 1510, lerp(3.3, 3.6, ease(t / d)), t, { roupa: PEREGRINO, pose: "leva", mao: cajado, cara: "feliz", olhar: [[0, -0.5], [0.8, 0.5]] }), { tr: "luz" }),
  N(12, 12, "a dois deles que iam caminhando", (t, d) => {
    const x = 270 + t * 60, c = [540, 780, 1.04];
    return colinas([540 + t * 60, 780, 1.04], t, "tarde") + cam(c, `<path d="M-900 1150 Q200 1110 1000 1150 T2400 1130 V1290 Q1500 1260 700 1292 T-900 1300Z" fill="#efd9a0"/>` + clarao(x + 210, 850, 520, 0.7) + viajante(0, x - 120, 1225, 2.2, t, { anda: "anda", pose: "peito", cara: [[0, "surpresa"], [1, "feliz"]], olhar: 0.8 }) + P("jesus", x + 210, 1205, 2.3, t, { roupa: PEREGRINO, anda: "anda", pose: "maos", cara: "riso", fala: 1, olhar: S(t * 3) * 0.7 }) + viajante(1, x + 530, 1230, 2.2, t, { anda: "anda", pose: "peito", cara: [[0, "surpresa"], [1.2, "feliz"]], olhar: -0.8 }));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.9, "passos"]] }),
  N(12, 12, "para uma aldeia.", (t, d) => {
    const u = t / d, c = [540, 800, lerp(1, 1.1, u)];
    return cam(c, ceu("tarde"), 0.08) + cam(c, clarao(780, 760, 700, 0.9) + `<circle cx="780" cy="800" r="110" fill="#ffe9ae"/>`, 0.2) + cam(c, monte(980, 70, 1, "#b9826a"), 0.35) + cam(c, vezes(7, (i) => g(360 + (i % 4) * 190 + (i > 3 ? 90 : 0), 1010 + (i > 3 ? 70 : 0), 0.62, casa(230, 250 + (i % 3) * 50, ["#f0dcb4", "#e6cfa0"][i % 2]).replaceAll("#2b3560", "#ffd27a"))) + g(230, 1040, 0.9, palmeira(t)), 0.75) + cam(c, `<path d="M-900 1120 Q540 1080 2300 1120 V2400 H-900Z" fill="#b8a05c"/><path d="M60 2400 Q200 1400 520 1200 T760 1095 L800 1095 Q720 1200 640 1260 T640 2400Z" fill="#efd9a0"/>` + g(lerp(420, 500, u), lerp(1270, 1215, u), 1, viajante(0, -130, 0, 1.25, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + P("jesus", 20, -6, 1.35, t, { roupa: PEREGRINO, anda: "anda", cara: "feliz", olhar: 0.6 }) + viajante(1, 175, 0, 1.25, t, { anda: "anda", cara: "feliz", olhar: -0.6 }))) + bando(200 + 300 * u, 420, t, 5, "#7a4a3a");
  }, { tr: "funde", som: [[0.3, "passaros"]] }),
  N(13, 13, "Estes foram contar aos outros,", (t, d) => {
    const c = [540, 780, lerp(1, 1.08, t / d)], q = sai(t / 0.6);
    return sala(c, t, { escuro: 0.4 }) + cam(c, clarao(230, 850, 600, 0.7) + viajante(0, lerp(-500, 60, q), 1220, 2.15, t, { anda: q < 0.95 ? "corre" : 0, pose: q < 0.95 ? undefined : "maos", cara: "riso", fala: 2, olhar: 0.8 }) + viajante(1, lerp(-250, 340, q), 1235, 2.15, t, { anda: q < 0.95 ? "corre" : 0, pose: q < 0.95 ? undefined : "estende", cara: "riso", fala: 1, olhar: 0.8 }) + grupo(t, [[2, 1130, 1200, 1.95], [1, 700, 1205, 2]], () => ({ dir: -1, pose: "cobre", cara: "surpresa", olhar: 0.8 })) + apostolo(0, 920, 1240, 2.15, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.8 }));
  }, { tr: "desliza", som: [[0, "porta"], [0.3, "passos"]] }),
  N(13, 13, "que também não lhes deram crédito.", (t, d) => {
    const c = [540, 780, lerp(1.03, 1.12, t / d)];
    return sala(c, t, { escuro: 0.5 }) + cam(c, viajante(1, 130, 1235, 2.15, t, { pose: [[0, "abre"], [1, "maos"]], cara: [[0, "surpresa"], [1, "triste"]], olhar: 0.8 }) + viajante(0, -170, 1220, 2.05, t, { pose: "peito", cara: "triste", olhar: 0.8 }) + apostolo(2, 460, 1210, 2.1, t, { pose: "nega", cara: "triste", olhar: S(t * 5) * 0.8 }) + apostolo(4, 1210, 1210, 2.05, t, { dir: -1, pose: "nega", cara: "triste", olhar: S(t * 5 + 2) * 0.8 }) + apostolo(0, 850, 1250, 2.35, t, { pose: "queixo", cara: "triste", olhar: 0.7, tomba: S(t * 4) * 3 }));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  N(14, 14, "Por fim, Jesus apareceu aos onze", (t, d) => {
    const k = 0.5, u = sai((t - k) / 0.6), c = chaves(t, [[0, 540, 820, 1.15], [d, 540, 770, 0.98]]);
    return sala(c, t, { escuro: 0.7 * (1 - u) }) + clarao(540, 760, 1200 * u, 0.9) + cam(c, raios(540, 760, 1300 * u, t, 30, 0.55) + grupo(t, [[7, -330, 1190, 1.55], [5, -150, 1205, 1.6], [2, 40, 1220, 1.7], [9, 1410, 1190, 1.55], [8, 1230, 1205, 1.6], [1, 1040, 1220, 1.7]], (i) => ({ dir: [9, 8, 1].includes(i) ? -1 : 1, pose: [[0, "peito"], [k + 0.15, "cobre"]], cara: [[0, "triste"], [k + 0.1, "surpresa"]], olhar: 0.8, cima: 0.2 })) + op(cl(u * 2), jesus(540, 1200, 2.3, t, { pose: [[0, "maos"], [k + 0.4, "abre"]], cara: "riso" })) + grupo(t, [[0, 230, 1300, 1.85], [3, 850, 1300, 1.85]], (i) => ({ dir: i ? -1 : 1, pose: [[0, "maos"], [k + 0.15, "grita"]], cara: [[0, "triste"], [k + 0.1, "surpresa"]], olhar: 0.8, cima: 0.4 })));
  }, { tr: "funde", musica: "gloria", som: [[0.4, "coro"]] }),
  N(14, 14, "enquanto estavam à mesa", (t, d) => {
    const c = chaves(t, [[0, 420, 800, 1.06], [d, 640, 800, 1.06]]), xs = [-380, -200, -20, 160, 340, 740, 920, 1100, 1280, 1460, 1640];
    return sala(c, t) + cam(c, clarao(540, 760, 900, 0.8) + xs.map((x, i) => apostolo([7, 5, 10, 2, 0, 3, 1, 4, 8, 6, 9][i], x, 1170 + (i % 2) * 16, 1.65, t, { dir: i < 5 ? 1 : -1, pose: ["cobre", "peito", "maos"][i % 3], cara: i % 3 ? "surpresa" : "riso", olhar: 0.8 })).join("") + jesus(540, 1160, 1.95, t, { pose: "maos", cara: "feliz", olhar: S(t * 2) * 0.7, luz: 0.6 }) + g(620, 1130, 1, `<rect x="-1130" y="-30" width="2260" height="190" fill="#fff6e4"/><path d="M-1130 30 H1130" stroke="#c23a5a" stroke-width="12" stroke-dasharray="40 24"/><rect x="-1150" y="-52" width="2300" height="40" rx="14" fill="#fffdf4"/>${vezes(9, (i) => g(-960 + i * 230, -70, 1, i % 3 === 0 ? pao(1) : i % 3 === 1 ? peixe() : `<path d="M-30 -44 H30 L22 16 H-22Z" fill="#d98a4a"/>`))}`));
  }, { tr: "desliza" }),
  N(14, 14, "e repreendeu a incredulidade", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.12, t / d)];
    return sala(c, t, { escuro: 0.2 }) + cam(c, jesus(330, 1230, 2.55, t, { pose: [[0, "peito"], [0.5, "leva"]], cara: "serio", fala: 1, olhar: 0.7 }) + apostolo(0, 780, 1270, 2.2, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.4, cima: -0.7 }) + apostolo(1, 1050, 1230, 2.05, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.4, cima: -0.6 }) + apostolo(2, -100, 1230, 2.05, t, { pose: "peito", cara: "triste", olhar: 0.5, cima: -0.6 }));
  }, { tr: "luz" }),
  N(14, 14, "e a dureza de coração deles,", (t, d) => {
    const u = ease((t - 0.7) / 0.8), c = [540, 760, lerp(1, 1.1, t / d)], F = "M0 210 C-330 0 -250 -300 0 -140 C250 -300 330 0 0 210Z";
    return ret("#6b5a7a") + clarao(540, 740, 900, 0.5 + 0.5 * u) + raios(540, 740, 1300, t, 26, 0.25 + 0.35 * u) + cam(c, g(540, 760, 1.35 * (1 + 0.04 * u * S(t * 8)), `<path d="${F}" fill="#ff7272"/><path d="M-130 -110 q30 -50 78 -30" stroke="#fff" stroke-width="18" fill="none" stroke-linecap="round"/><clipPath id="m16cor"><path d="${F}"/></clipPath><g clip-path="url(#m16cor)">${[[-1, 0], [1, 0]].map(([l]) => `<g transform="translate(${n1(l * 260 * u)} ${n1(120 * u)}) rotate(${n1(l * 16 * u)})"><path d="M0 -320 L${l * 30} -120 L${-l * 24} -20 L${l * 26} 90 L0 260 H${l * 380} V-320Z" fill="${l < 0 ? "#a59aa6" : "#8f8592"}"/><path d="M${l * 90} -120 l${l * 50} 40 M${l * 80} 40 l${l * 60} -20" stroke="#6b626e" stroke-width="10" stroke-linecap="round"/></g>`).join("")}</g><path d="${F}" fill="none" stroke="#fff3da" stroke-opacity="${(0.3 + 0.6 * u).toFixed(2)}" stroke-width="10"/>`)) + faiscas(540, 760, t, 0.9, 20, 520);
  }, { tr: "funde", som: [[0.7, "batida"]] }),
  N(14, 14, "porque não tinham acreditado", (t, d) => {
    const c = [540, 780, lerp(1.04, 1.14, t / d)];
    return sala(c, t, { escuro: 0.25 }) + cam(c, clarao(540, 700, 760, 0.6) + grupo(t, [[4, -190, 1220, 2.05], [2, 130, 1250, 2.2], [1, 940, 1250, 2.2], [6, 1270, 1220, 2.05]], (i) => ({ dir: i === 1 || i === 6 ? -1 : 1, pose: "peito", cara: "triste", olhar: 0.3, cima: [[0, -0.8], [1.2, 0.1]] })) + apostolo(0, 535, 1290, 2.6, t, { pose: [[0, "tapa"], [1, "peito"]], cara: [[0, "triste"], [1.4, "feliz"]], lagrima: 1, olhar: [[0, 0], [1.3, 0.5]], cima: [[0, -0.7], [1.4, 0.7]] }));
  }, {}),
  N(14, 14, "nos que o tinham visto ressuscitado.", (t, d) => {
    const c = [540, 780, lerp(1, 1.08, t / d)];
    return jardim(c, t, "ouro", { semCruz: 1, flor: 1.2 }) + cam(c, jesus(540, 1190, 2.4, t, { pose: [[0, "maos"], [0.7, "abre"]], cara: "riso", olhar: S(t * 2) * 0.6 }) + dama(0, 190, 1255, 2.2, t, { pose: "ora", cara: "riso", olhar: 0.7, cima: 0.3 }) + viajante(1, 890, 1255, 2.15, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7, cima: 0.3 }) + viajante(0, 1200, 1235, 2, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  N(15, 19, "Assim, o Senhor Jesus, depois de lhes ter falado,", (t, d) => {
    const c = [540, 780, lerp(1, 1.07, t / d)];
    return colinas(c, t, "ouro") + cam(c, `<path d="M-900 1160 Q540 1060 2000 1160 V2400 H-900Z" fill="#8fc46a"/>` + grupo(t, [[5, -330, 1180, 1.55], [2, -120, 1200, 1.75], [8, 1410, 1180, 1.55], [1, 1200, 1200, 1.75]], (i) => ({ dir: i === 8 || i === 1 ? -1 : 1, pose: "peito", cara: "feliz", olhar: 0.8 })) + jesus(540, 1180, 2.4, t, { pose: [[0, "prega"], [1.8, "bencao"]], cara: "riso", fala: [[0, 1], [1.8, 0]], olhar: S(t * 2.4) * 0.6 }) + apostolo(0, 170, 1270, 2, t, { pose: "peito", cara: "riso", olhar: 0.8, cima: 0.4 }) + apostolo(3, 910, 1270, 2, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.8, cima: 0.4 }));
  }, { tr: "luz", som: [[0.2, "passaros"]] }),
  N(15, 19, "foi elevado ao céu,", (t, d) => {
    const u = ease(t / (d * 1.05)), y = lerp(980, 720, u), c = [540, 760, lerp(1.06, 0.98, u)];
    return cam(c, ceu("ouro"), 0.08) + feixe(540, -100, 540, 1300, 220, 560, 0.7) + clarao(540, 260, 760, 1) + raios(540, 260, 1300, t, 30, 0.45) + cam(c, nuvem(-180, 420, 1.4) + nuvem(1180, 470, 1.4), 0.4) + cam(c, monte(1130, 40, 1, "#a3c97a"), 0.7) + cam(c, `<path d="M-900 1220 Q540 1130 2000 1220 V2400 H-900Z" fill="#84b862"/>` + jesus(540, y, 1.5, t, { pose: "bencao", cara: "riso", cima: -0.3, voa: 1 }) + [-1, 0, 1].map((i) => nuvem(540 + i * 120 + S(t + i) * 8, y + 24 + Math.abs(i) * 14, 0.95, 1)).join("") + grupo(t, [[7, -400, 1255, 1.3], [4, -240, 1270, 1.35], [2, -70, 1285, 1.4], [0, 120, 1300, 1.45], [1, 320, 1310, 1.45], [10, 540, 1330, 1.35], [3, 760, 1310, 1.45], [5, 960, 1300, 1.45], [6, 1150, 1285, 1.4], [8, 1320, 1270, 1.35], [9, 1480, 1255, 1.3]], (i) => ({ dir: [3, 5, 6, 8, 9].includes(i) ? -1 : 1, pose: ["ergue", "apontaAlto", "alegria", "ergue"][i % 4], cara: "riso", olhar: 0.4, cima: 1 })));
  }, { tr: "sobe", som: [[0.2, "coro"], [0.6, "vento"]] }),
  N(15, 19, "onde está sentado à direita de Deus.", (t, d) => {
    const c = [540, 760, lerp(1.06, 1, t / d)];
    return ceu("ouro") + clarao(740, 640, 1300, 1) + raios(740, 640, 1700, t, 36, 0.6) + cam(c, nuvens(t, 700, 9, "#fff3cf", 1.5), 0.6) + cam(c, [[-300, 960, 1.15, 1], [1370, 960, 1.15, -1], [-120, 640, 0.85, 1]].map(([x, y, s, l], i) => P("anjo", x, y, s, t, { dir: l, pose: ["ora", "alegria", "peito"][i], cara: "riso", olhar: 0.7, voa: 1, k: i * 2 })).join("") + luzViva(800, 660, 150, t) + g(300, 1130, 1.15, trono) + clarao(300, 760, 520, 0.8) + sentado(P("jesus", 300, 1010, 1.95, t, { ajoelha: 1, pose: "bencao", cara: "riso", olhar: 0.4, roupa: GLORIA }), 300, 1010, 1.95, "#ffffff", "#ffe28a") + nuvens(t, 1180, 10, "#ffffff", 2)) + poeira(t, 24);
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  N(16, 20, "Eles partiram e pregaram por toda parte,", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.1], [d, 540, 770, 0.98]]), u = t / d, v = 130 * u;
    return cam(c, ceu("dia"), 0.08) + cam(c, nuvem(-60, 300, 1) + nuvem(740, 220, 0.8), 0.2) + cam(c, monte(960, 60, 1, "#a9cfa0") + g(-300, 960, 0.5, casa(230, 300, "#f0dcb4")) + g(1250, 960, 0.5, casa(230, 340, "#e6cfa0")) + g(200, 950, 0.36, casa(230, 300, "#f6ead2")) + g(860, 950, 0.36, casa(230, 340, "#efc9b4")), 0.5) + cam(c, `<path d="M-900 1020 Q540 980 2000 1020 V2400 H-900Z" fill="#8fc46a"/><path d="M540 1240 L-900 1160 V1270Z M540 1240 L2000 1160 V1270Z M500 1240 L330 1000 H370 L580 1240Z M580 1240 L740 1000 H700 L500 1240Z" fill="#efd9a0"/>` + apostolo(1, 380 - v * 0.35, 1130 - v * 0.25, 1.3 - 0.25 * u, t, { dir: -1, anda: "anda", cara: "riso", olhar: 0.6 }) + apostolo(4, 700 + v * 0.35, 1130 - v * 0.25, 1.3 - 0.25 * u, t, { anda: "anda", cara: "riso", olhar: 0.6 }) + apostolo(2, 190 - v, 1240, 2, t, { dir: -1, anda: "corre", pose: "ergue", cara: "riso", olhar: 0.7, mao: g(0, -50, 0.35, rolo(t, 1, 1, 4)) }) + apostolo(3, 890 + v, 1240, 2, t, { anda: "corre", pose: "alegria", cara: "riso", olhar: 0.7 }) + apostolo(0, 540, 1290, 2.15, t, { pose: "grita", cara: "riso", fala: 2, olhar: S(t * 3) * 0.6 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.8, "passos"]] }),
  N(16, 20, "e o Senhor agia com eles", (t, d) => {
    const c = [540, 780, lerp(1, 1.06, t / d)], u = ease(t / 0.9);
    return aldeia(c, t, "ouro", 0) + clarao(540, 560, 1000 * u, 0.9) + op(0.85 * u, cam(c, jesus(540, 1190, 3, t * 0.6, { pose: "abre", cara: "feliz", cima: -0.4 }), 0.8)) + cam(c, P("mulher2", -100, 1210, 1.8, t, { pose: "maos", cara: "riso", olhar: 0.8, k: 6 }) + P("idoso", 1180, 1210, 1.8, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.8, k: 3 }) + P("menina", 60, 1275, 2, t, { pose: "alegria", cara: "riso", olhar: 0.8, k: 4 }) + apostolo(0, 330, 1290, 1.75, t, { pose: "prega", cara: "riso", fala: 2, olhar: -0.6 }) + apostolo(3, 760, 1290, 1.75, t, { pose: "prega", cara: "riso", fala: 1, olhar: 0.6 }) + P("menino2", 1010, 1280, 2, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7, k: 7 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  N(16, 20, "e confirmava a sua pregação", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.12, t / d)];
    return aldeia(c, t, "dia", 0) + feixe(540, -100, 540, 1300, 120, 380, 0.65 * ease(t / 0.6)) + cam(c, clarao(540, 740, 620, 0.8) + apostolo(0, 540, 1240, 2.45, t, { pose: "ergue", cara: "riso", fala: 1, cima: 0.7 }) + P("mulher", 160, 1255, 2.05, t, { pose: "ora", cara: "riso", olhar: 0.8, cima: 0.3 }) + P("homem2", 920, 1255, 2.1, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.8, cima: 0.3 }) + P("idosa", -160, 1230, 1.95, t, { pose: "peito", cara: "riso", olhar: 0.8 }) + P("menino", 1230, 1250, 2.1, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.8 }));
  }, { tr: "desliza" }),
  N(16, 20, "com os milagres que a acompanhavam.", (t, d) => {
    const h = salto((t * 1.5) % 1, 0, 90, 0.9), c = [540, 780, lerp(1.04, 0.98, t / d)];
    return jardim(c, t, "ouro", { semCruz: 1, flor: 1.3, sol: [540, 640] }) + cam(c, clarao(540, 760, 900, 0.8) + raios(540, 740, 1200, t, 28, 0.4) + P("homem", 540, 1230 + h, 2.3, t, { pose: "alegria", cara: "riso", k: 4 }) + `<path d="M300 1306 l210 26 M590 1330 l190 -30" stroke="#8a5a34" stroke-width="16" stroke-linecap="round"/>` + apostolo(3, 230, 1235, 2.1, t, { pose: "leva", cara: "riso", olhar: 0.8 }) + apostolo(0, 850, 1240, 2.1, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 }) + P("menina2", 1120, 1260, 2.1, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7, k: 5 }) + P("mulher2", -80, 1220, 2, t, { pose: "ora", cara: "riso", olhar: 0.8, k: 6 })) + bando(140 + t * 260, 380, t, 6, "#fff");
  }, { tr: "luz", som: [[0.2, "coro"], [0.7, "risada"]] }),
];
