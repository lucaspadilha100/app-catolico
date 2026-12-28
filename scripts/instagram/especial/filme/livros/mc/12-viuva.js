// inclui: 12-pecas.js
const rico = (i) => veste("homem", [{ tunica: "#fbf5e6", manto: "#8a3f9e", faixa: OURO, turbante: "#8a3f9e", barba: 1, pele: 0, cabelo: "#3a2413" }, { tunica: "#f2dfae", manto: "#2f6f9e", faixa: OURO, turbante: "#e9b94a", barba: 1, pele: 2, cabelo: "#1f140c" }, { tunica: "#f7e0d0", manto: "#b5453f", faixa: OURO, turbante: "#fff1d0", barba: 2, pele: 1, cabelo: "#8d8076" }][i]);
const tresCofres = (t, xs, y, s = 1) => xs.map((x) => g(x, y, s, cofre(1))).join("");
const cai12 = (t, ini, x0, y0, x1, y1, r = 20, n = 1, f = cobre) => vezes(n, (i) => { const v = (t - ini - i * 0.13) / 0.55; return v <= 0 || v >= 1 ? "" : f(lerp(x0, x1, v), lerp(y0, y1, v * v) - 90 * S(v * PI), r / 20, v * 300); });
const arca = (s = 1, aberta = 1) => g(0, 0, s, `<path d="M-150 0 V-140 H150 V0Z" fill="#8a5a34"/><path d="M-150 -140 H150 V-104 H-150Z" fill="${OURO}"/>${aberta ? vezes(13, (i) => moeda(-120 + (i % 7) * 40, -150 - (i > 6 ? 30 : 0) - (i % 2) * 8, 1, 24)) + `<path d="M-150 -160 Q-160 -300 0 -310 Q160 -300 150 -160 L130 -170 Q0 -220 -130 -170Z" fill="#6b4426"/>` : ""}<rect x="-24" y="-122" width="48" height="56" rx="10" fill="${OURO}"/><circle cy="-98" r="9" fill="#5a3a1f"/>`);
const banco12 = (x, y, s) => g(x, y, s, `<rect x="-190" y="-110" width="380" height="40" rx="12" fill="#d9c49a"/><path d="M-160 -72 V0 H-110 V-72Z M110 -72 V0 H160 V-72Z" fill="#c4ab7c"/>`);

const planos = [
  V(1, 41, "Jesus estava sentado diante do cofre das ofertas", (t, d) => {
    const c = chaves(t, [[0, 720, 830, 1.18], [d, 500, 800, 1.04]]);
    return tesouro(c, t, "ouro", { cofres: [] }) + cam(c, clarao(290, 850, 480, 0.7) + banco12(290, 1230, 1.1) + jesus(290, 1205, 2.4, t, { senta: 1, pose: "maos", cara: "feliz", olhar: 0.7 }) + tresCofres(t, [780, 1070, 1360], 1230, 1.25) + g(560, 1290, 1.2, pombinha(t, 0, { bica: 1 })) + g(60, 1300, 1, pombinha(t, 2)));
  }, { tr: "luz", som: [[0.4, "passaros"]] }),
  V(1, 41, "e observava como o povo", (t, d) => {
    const u = t / d, c = [540, 790, 1.04];
    return tesouro(c, t, "ouro", { cofres: [] }) + cam(c, [["mulher", 0], ["menino", 1], ["homem2", 2], ["idosa", 3], ["mulher2", 4], ["pastor", 5], ["menina2", 6]].map(([n, i]) => P(n, lerp(-520 + i * 235, -300 + i * 235, u), 1190 + (i % 2) * 24, ["menino", "menina2"].includes(n) ? 2 : 1.95, t, { anda: "anda", pose: "carrega", cara: "feliz", olhar: 0.6, k: i * 2 })).join("") + g(1240, 1230, 1.2, cofre(1))) + clarao(170, 900, 420, 0.6) + jesus(215, 1530, 2.7, t, { pose: "maos", cara: "feliz", olhar: lerp(0.2, 0.8, u), cima: 0.1 });
  }, { som: [[0.3, "passos"], [0.9, "passos"]] }),
  V(1, 41, "depositava ali o dinheiro.", (t, d) => {
    const c = [540, 790, lerp(1.06, 1.14, t / d)];
    return tesouro(c, t, "ouro", { cofres: [] }) + cam(c, P("homem2", 850, 1200, 2.15, t, { dir: -1, pose: [[0, "carrega"], [0.9, "lanca"]], cara: "feliz", olhar: 0.7, cima: -0.2 }) + P("mulher", 1080, 1190, 2, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + P("pastor", 200, 1190, 2.15, t, { pose: "impoe", cara: "riso", olhar: 0.7, cima: 0.2 }) + g(540, 1240, 1.35, cofre(1)) + P("menino", 305, 975, 1.7, t, { voa: 0.4, pose: [[0, "maos"], [0.4, "lanca"]], cara: "riso", olhar: 0.7, cima: -0.3 }) + cai12(t, 0.55, 420, 740, 535, 800, 24, 2) + cai12(t, 1.1, 700, 760, 545, 800, 24, 3));
  }, { som: [[1, "batida"], [1.6, "batida"]] }),
  V(1, 41, "Muitos ricos depositavam com generosidade.", (t, d) => {
    const c = chaves(t, [[0, 640, 780, 1.12], [d, 500, 800, 1.04]]);
    return tesouro(c, t, "ouro", { cofres: [] }) + cam(c, [0, 1, 2].map((i) => rico(i)([800, 1040, 90][i], [1200, 1190, 1200][i], 2.25, t, { dir: i === 2 ? 1 : -1, pose: i === 1 ? "carrega" : "lanca", cara: i === 1 ? "feliz" : "riso", olhar: 0.7, cima: 0.2, mao: "" })).join("") + g(440, 1240, 1.45, cofre(1, { luz: 0.4 })) + g(1050, 1070, 0.9, bolsa(1, "#a87f4a", 1)) + g(640, 780, 0.95, bolsa(1, "#a87f4a", 1), -118) + cai12(t % 1.1, 0, 580, 790, 450, 780, 26, 5, moeda) + cai12(t % 1.1, 0.2, 250, 800, 430, 780, 26, 4, moeda) + vezes(4, (i) => moeda(300 + i * 90 + sem(i) * 40, 1262 + (i % 2) * 16, 1, 24)));
  }, { tr: "funde", som: [[0.3, "batida"], [0.9, "batida"], [1.5, "batida"]] }),
  V(2, 42, "Chegou uma viúva pobre", (t, d) => {
    const u = ease(t / (d * 0.9)), c = chaves(t, [[0, 420, 800, 1.06], [d, 520, 800, 1.18]]);
    return tesouro(c, t, "ouro", { cofres: [] }) + cam(c, rico(0)(860, 1180, 2.1, t, { dir: 1, anda: "anda", pose: "quadril", cara: "feliz", cima: 0.3 }) + rico(1)(1080, 1180, 2.1, t, { dir: 1, anda: "anda", pose: "maos", cara: "feliz" }) + clarao(lerp(80, 470, u), 950, 420, 0.8) + viuva(lerp(80, 470, u), 1220, 2.2, t, { anda: u < 0.97 ? "anda" : 0, pose: "peito", cara: "feliz", olhar: 0.6, cima: -0.2 }) + g(lerp(-110, 240, u), 1280, 1.1, pombinha(t, 0, { anda: 1 })));
  }, { tr: "luz", som: [[0.4, "passos"]] }),
  V(2, 42, "e lançou duas pequenas moedas,", (t, d) => {
    const c = chaves(t, [[0, 460, 800, 1.14], [d, 580, 820, 1.3]]);
    return tesouro(c, t, "ouro", { cofres: [] }) + cam(c, clarao(700, 820, 420, 0.8) + viuva(360, 1220, 2.3, t, { pose: [[0, "peito"], [0.5, "lanca"]], cara: [[0, "feliz"], [1.1, "riso"]], olhar: 0.7, cima: [[0, -0.2], [1.2, 0.4]] }) + g(730, 1240, 1.35, cofre(1, { luz: 0.6 })) + [0, 1].map((i) => { const v = cl((t - 0.7 - i * 0.45) / 0.8); return t < 0.7 + i * 0.45 || v >= 1 ? "" : clarao(lerp(560, 728, v), lerp(790, 800, v) - 130 * S(v * PI), 90, 1) + cobre(lerp(560, 728, v), lerp(790, 800, v) - 130 * S(v * PI), 1.3, v * 400); }).join(""));
  }, { som: [[1.5, "batida"], [1.95, "batida"]] }),
  V(2, 42, "que juntas valiam um centavo.", (t, d) => {
    const c = [540, 800, lerp(1.1, 1.2, t / d)];
    return ret("#a8764a") + clarao(540, 760, 900, 0.9) + cam(c, g(540, 1130, 1.6, `<path d="M-300 130 Q-330 -10 -200 -40 Q-60 -70 40 -58 Q180 -70 250 -20 Q330 40 300 130Z" fill="#d9a878"/><path d="M-200 -40 Q-300 -96 -260 -128 Q-200 -140 -130 -52Z" fill="#cf9b6a"/><path d="M-120 -6 Q0 44 150 -4 M-60 50 Q40 80 160 40" stroke="#b98458" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-330 130 Q0 60 330 130 V420 H-330Z" fill="#6d7690"/>`) + g(410, 940, pop(t, 0.1, 0.4), g(0, 0, [1, 0.94], cobre(0, 0, 3.4, 0))) + g(640, 950, pop(t, 0.4, 0.4), g(0, 0, [1, 0.94], cobre(0, 0, 3.4, 0)))) + faiscas(525, 900, t, 0.4, 14, 300);
  }, { tr: "funde" }),
  V(3, 43, "Jesus chamou os seus discípulos e lhes disse:", (t, d) => {
    const u = sai((t - 0.3) / 0.9), c = [540, 790, lerp(1.04, 1.12, t / d)];
    return tesouro(c, t, "ouro", { cofres: [] }) + cam(c, clarao(260, 800, 520, 0.7) + jesus(260, 1215, 2.45, t, { pose: [[0, "acena"], [1.1, "oferece"]], fala: 1, cara: "riso", olhar: 0.7 }) + [["pedro", 560, 1220], ["joao", 760, 1200], ["andre", 950, 1225], ["tiago", 1130, 1195], ["mateus", 1310, 1215]].map(([n, x, y], i) => ap(n, lerp(x + 760, x, u), y, 2.05, t, { dir: -1, anda: u < 0.96 ? "corre" : 0, pose: u < 0.96 ? undefined : i % 2 ? "maos" : "peito", cara: "surpresa", olhar: 0.7, k: i * 2 })).join(""));
  }, { tr: "desliza", musica: "gloria", som: [[0.4, "passos"], [0.9, "passos"]] }),
  V(3, 43, "“Em verdade vos digo:", (t, d) => tesouro([540, 740, 1.5], t, "ouro", { cofres: [] }) + clarao(540, 700, 840, 0.7) + jesus(540, lerp(1490, 1540, t / d), lerp(3.35, 3.7, t / d), t, { pose: [[0, "peito"], [0.6, "maos"]], fala: 1, cara: "riso", olhar: [[0, -0.5], [0.8, 0.4]] })),
  V(3, 43, "esta viúva pobre deu mais", (t, d) => {
    const c = chaves(t, [[0, 460, 800, 1.12], [d, 560, 800, 1.24]]);
    return tesouro(c, t, "ouro", { cofres: [] }) + cam(c, clarao(660, 850, 620, 1) + raios(660, 850, 700, t, 22, 0.35) + g(1060, 1230, 1.3, cofre(1, { luz: 0.6 })) + viuva(735, 1220, 2.3, t, { dir: -1, pose: "peito", cara: [[0, "feliz"], [0.9, "riso"]], olhar: 0.4, cima: -0.2 }) + jesus(265, 1215, 2.4, t, { pose: [[0, "maos"], [0.3, "oferece"]], fala: 1, cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.5, "coro"]] }),
  V(3, 43, "do que todos os outros que lançaram no cofre.", (t, d) => {
    const a = lerp(-13, 13, ease((t - 0.7) / 0.7)), r = a * PI / 180, c = [540, 790, lerp(1.08, 1, t / d)], lx = -330 * C(r), ly = -330 * S(r);
    const prato = (x, y, dentro) => g(x, y, 1, `<path d="M0 0 L-120 230 M0 0 L120 230" stroke="#b5822a" stroke-width="8"/>${dentro}<path d="M-150 230 H150 Q120 300 0 304 Q-120 300 -150 230Z" fill="${OURO}"/>`);
    return reino(c, t, 420) + cam(c, `<path d="M-1300 1150 H2400 V2400 H-1300Z" fill="#c9a878"/>` + g(540, 1230, 1, `<path d="M-130 0 Q0 -60 130 0Z" fill="#b5822a"/><path d="M0 -20 V-700" stroke="#cf9440" stroke-width="30"/><circle cy="-706" r="34" fill="${OURO}"/>`) + g(540, 524, 1, `<path d="M${n1(lx)} ${n1(ly)} L${n1(-lx)} ${n1(-ly)}" stroke="#cf9440" stroke-width="24" stroke-linecap="round"/>` + prato(lx, ly, vezes(18, (i) => moeda(-96 + (i % 6) * 38, 214 - Math.floor(i / 6) * 30, 1, 26))) + prato(-lx, -ly, clarao(0, 200, 210, 1) + cobre(-40, 196, 1.45) + cobre(42, 196, 1.45)))) + faiscas(870, 850, t, 1.2, 16, 280);
  }, { tr: "luz", som: [[1, "batida"]] }),
  V(4, 44, "Pois todos os outros deram do que lhes sobrava;", (t, d) => {
    const c = [540, 790, lerp(1.04, 1.12, t / d)];
    return casaDentro(c, t, {}) + cam(c, g(130, 1200, 1.15, arca()) + g(930, 1210, 1.25, arca()) + g(1240, 1180, 1.1, arca()) + rico(1)(530, 1215, 2.45, t, { pose: [[0, "quadril"], [0.7, "lanca"]], cara: "riso", olhar: 0.7, cima: 0.2 }) + cai12(t % 1.4, 0.3, 730, 780, 900, 1010, 26, 3, moeda) + vezes(8, (i) => moeda(250 + i * 90, 1262 + (i % 3) * 14, 1, 26)) + g(930, 830, 1.2, gato(t, 0, { dorme: 1 })));
  }, { tr: "funde", som: [[0.8, "batida"]] }),
  V(4, 44, "mas ela, da sua pobreza,", (t, d) => {
    const c = [540, 800, lerp(1.06, 1.16, t / d)];
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(560, 1010, 460, 0.8) + viuva(350, 1200, 2.35, t, { pose: "maos", cara: "feliz", olhar: 0.7, cima: -0.4 }) + g(690, 1210, 1.3, mesa(260)) + g(600, 1155, 1.4, lamparina(t, 1)) + g(780, 1150, 1.1, `<path d="M-70 -30 H70 Q60 22 0 26 Q-60 22 -70 -30Z" fill="#b5764a"/><ellipse cy="-30" rx="70" ry="15" fill="#7d4a2a"/>`) + g(960, 1270, 1.3, gato(t, 2)));
  }, {  }),
  V(4, 44, "deu tudo o que tinha,", (t, d) => {
    const u = ease((t - 0.4) / 0.9), c = [540, 790, lerp(1.16, 1.28, t / d)];
    return tesouro(c, t, "ouro", { cofres: [] }) + cam(c, clarao(560, 800, 620, 1) + raios(560, lerp(860, 430, u), 620, t, 22, 0.4) + viuva(540, 1230, 2.6, t, { pose: [[0, "oferece"], [0.4, "ergue"]], cara: [[0, "feliz"], [0.6, "riso"]], cima: 0.8 }) + [-1, 1].map((l) => clarao(540 + l * 215, lerp(900, 400, u), 100, 1) + cobre(540 + l * 215, lerp(900, 400, u), 1.6, 0)).join("")) + (u >= 0.6 ? coracao(540, 380 - 40 * u, 0.9 * (u - 0.6) * 2.5, t) : "");
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  V(4, 44, "tudo o que lhe restava para o seu sustento.”", (t, d) => {
    const u = t / d, c = chaves(t, [[0, 600, 800, 1.1], [d, 480, 780, 1]]);
    return patio(c, t, "ouro") + clarao(840, 520, 760, 0.9) + raios(840, 520, 1100, t, 26, 0.35) + cam(c, clarao(230, 800, 560, 0.7) + clarao(lerp(660, 840, u), 960, 320, 0.8) + viuva(lerp(660, 840, u), 1160, 1.75, t, { anda: "anda", pose: "peito", cara: "riso", olhar: 0.5, cima: 0.3 }) + jesus(230, 1220, 2.5, t, { pose: "peito", fala: [[0, 1], [d - 0.7, 0]], cara: "riso", olhar: 0.8 }) + g(lerp(480, 640, u), 1260, 1.1, pombinha(t, 0, { anda: 1 })) + g(lerp(390, 540, u), 1285, 1, pombinha(t, 1, { anda: 1 }))) + bando(620 + 300 * u, 360, t, 5, "#fff");
  }, { som: [[0.6, "coro"]] }),
];
