// inclui: 8-pecas.js
const aldeia = (c, t, n = "dia", luz = 0, cs = ["#e8cfa6", "#f1dcb8", "#dfc297", "#eed6ae"], chao = "#e3c08a") => cam(c, ceu(n), 0.08) + (n === "noite" ? cam(c, estrelas(t, 70, 900), 0.12) : cam(c, nuvem(-60 + t * 14, 300, 1) + nuvem(720 + t * 9, 210, 0.8), 0.2)) + cam(c, monte(930, 46, 1, n === "noite" ? "#26345f" : "#9fc79a"), 0.35) + cam(c, vezes(9, (i) => g(-420 + i * 230, 1010, 0.82, casa(190, 230 + (i % 3) * 60, cs[(i + 1) % 4], { luz: luz * (i % 2) }))) + g(640, 1010, 0.9, palmeira(t, 2)), 0.62) + cam(c, `<path d="M-900 1070 H2100 V2400 H-900Z" fill="${chao}"/>` + vezes(6, (i) => g(-330 + i * 350, 1090, 1.2, casa(230, 260 + (i % 2) * 60, cs[i % 4], { luz }))) + vezes(9, (i) => `<ellipse cx="${-300 + i * 190}" cy="${1190 + sem(i) * 120}" rx="${20 + sem(i + 3) * 22}" ry="8" fill="#000" opacity=".07"/>`));
const galinha = (t, k = 0, o = {}) => { const bica = o.dorme ? 0 : Math.max(0, S(t * 5 + k)) * (o.bica ?? 0); return `<g transform="translate(0 ${n1(o.corre ? -Math.abs(S(t * 16 + k)) * 14 : 0)})">${o.dorme ? "" : `<path d="M-12 -20 V2 l-10 6 M-12 2 l12 5 M14 -20 V2 l-10 6 M14 2 l12 5" stroke="#e59a2e" stroke-width="7" fill="none" stroke-linecap="round"/>`}<path d="M-52 -50 Q-88 -104 -62 -118 Q-40 -96 -26 -70Z" fill="#e8dcc6"/><ellipse cy="-46" rx="54" ry="38" fill="#fffaf0"/><path d="M-26 -52 q26 ${n1(26 + (o.corre ? S(t * 30) * 16 : S(t * 3) * 3))} 44 -4" fill="#e8dcc6"/>${g(40, -70, 1, `<path d="M-24 24 Q-20 -40 4 -42 Q30 -38 20 24Z" fill="#fffaf0"/><path d="M-14 -36 q2 -26 12 -12 q8 -18 14 -2 q14 -6 8 16Z" fill="#d9402f"/><path d="M22 -20 l24 8 l-24 9Z" fill="#e59a2e"/><path d="M20 -4 q8 18 -2 18 q-8 -2 -4 -18Z" fill="#d9402f"/>${o.dorme ? `<path d="M2 -20 q6 6 13 0" stroke="${TINTA}" stroke-width="4" fill="none"/>` : `<circle cx="9" cy="-20" r="${o.susto ? 7 : 5}" fill="${TINTA}"/>`}`, bica * 50)}</g>`; };
const CEGO = { tunica: "#a9bfae", manto: "#b5793f", pele: 2, cabelo: "#2a1a0e", barba: 1, faixa: "#5c4a35" };
const cego = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 2.2, ...o, roupa: CEGO });
POSES.puxa = (t) => ({ d: [66, -96 + S(t * 3) * 3], e: [-128, -118], frente: 1 });
POSES.segue = (t) => ({ d: [124, -122 + S(t * 3) * 2], e: [-62, -80], frente: 1 });
POSES.nosOlhos = (t) => ({ d: [156, -204 + S(t * 5) * 2], e: [122, -194 + S(t * 5 + 1) * 2], frente: 1 });
POSES.toca = (t) => ({ d: [152, -198 + S(t * 6) * 3], e: [-60, -84], frente: 1 });
POSES.psiu = () => ({ d: [12, -190], e: [-62, -80] });
const campo = (c, t, n = "dia") => colinas(c, t, n) + cam(c, vezes(9, (i) => g(-560 + i * 270, 1200 + (i % 2) * 60, 0.6, flor(t, i, ["#ff8fa6", "#fff1a0", "#b9a2ff"][i % 3]))));
const borrao = (id, v, c) => (v < 0.4 ? c : `<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${n1(v)}"/></filter><g filter="url(#${id})">${c}</g>`);
const palpebras = (u) => { const a = 1000 * (1 - u); return `<path d="M-1400 -400 H2500 V${n1(300 + a)} Q540 ${n1(-560 + a * 1.75)} -1400 ${n1(300 + a)}Z" fill="#5a3524"/><path d="M-1400 2700 H2500 V${n1(1150 - a * 0.2)} Q540 ${n1(2020 - a)} -1400 ${n1(1150 - a * 0.2)}Z" fill="#5a3524"/>`; };
const homemArvore = (t, k, cor) => { const f = t * 8.5 + k; return `<g transform="translate(0 ${n1(-Math.abs(S(f)) * 12)}) rotate(${n1(S(f) * 4)})"><path d="M-26 -40 L${n1(-26 + S(f) * 34)} 0 M26 -40 L${n1(26 - S(f) * 34)} 0" stroke="#6b4426" stroke-width="30" stroke-linecap="round"/><path d="M-50 -30 Q-34 -140 -40 -230 H40 Q34 -140 50 -30Z" fill="#8a5a34"/><path d="M-34 -190 L${n1(-104)} ${n1(-236 + S(f) * 16)} M34 -190 L104 ${n1(-236 - S(f) * 16)}" stroke="#8a5a34" stroke-width="24" stroke-linecap="round"/>${[[-76, -280, 66], [76, -280, 66], [0, -262, 74], [-44, -352, 70], [48, -350, 68], [0, -410, 58], [-116, -246, 34], [116, -246, 34]].map(([x, y, r], i) => `<circle cx="${x}" cy="${n1(y + S(t * 4 + i) * 3)}" r="${r}" fill="${i % 2 ? "#5fa04e" : cor}"/>`).join("")}</g>`; };
const caminhoClaro = `<path d="M-1200 1150 Q300 1120 2300 1150 V1300 Q800 1270 -1200 1310Z" fill="#f0d9a4"/>`;

const planos = [
  V8(1, 22, "Chegaram a Betsaida.", (t, d) => {
    const u = sai(t / (d * 0.6)), x = lerp(-420, 300, u), c = [540, 780, 1];
    return praia(c, t, "madrugada") + clarao(900, 700, 620, 0.8) + cam(c, [560, 760, 960, 1170, 1380, 1590].map((a, i) => g(a, 1080 - (i % 2) * 20, 0.95, casa(190, 210 + (i % 3) * 60, ["#e8cfa6", "#f1dcb8", "#dfc297"][i % 3], { luz: i % 2 }))).join("") + g(660, 1130, 0.9, palmeira(t)) + P("menino2", 900, 1230, 1.9, t, { dir: -1, pose: "acena", cara: "riso", olhar: 0.7 }) + g(1010, 1250, 1.2, vira(galinha(t, 1, { corre: 1 }))) + barco8(t, x, 1140, 1.2, aBordo(t, [["andre", -170, { pose: "acena", cara: "riso", olhar: 0.7 }], ["pedro", -60, { pose: "rema", cara: "feliz", olhar: 0.7 }], ["jesus", 150, { pose: "peito", cara: "feliz", olhar: 0.7 }]], 1.08))) + letreiro("Betsaida", 540, 400, 150, t, 0.5, "#fff", 0.045);
  }, { tr: "luz", som: [[0.2, "agua"], [1, "batida"]] }),
  V8(1, 22, "Trouxeram-lhe um cego", (t, d) => {
    const x = lerp(150, 430, t / d), c = [540, 790, 1.03];
    return aldeia(c, t) + cam(c, P("jesus", 920, 1190, 2.15, t, { dir: -1, pose: [[0, "maos"], [d * 0.5, "abre"]], cara: "feliz", olhar: 0.7 }) + P("mulher2", x - 210, 1190, 2, t, { anda: "anda", pose: "estende", cara: "feliz", olhar: 0.7 }) + cego(x, 1210, 2.15, t, { anda: "anda", pose: "estende", cara: "reza", mao: g(0, -46, 0.62, BASTAO) }) + P("menino", x + 215, 1250, 2.1, t, { dir: -1, pose: "estende", anda: "anda", cara: "riso", olhar: 0.6 }) + g(80, 1290, 1.3, galinha(t, 0, { bica: 1 })));
  }, { tr: "desliza", som: [[0.2, "passos"], [1, "passos"]] }),
  V8(1, 22, "e lhe pediam que o tocasse.", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.05], [d, 600, 800, 1.16]]);
    return aldeia(c, t) + cam(c, clarao(850, 860, 420, 0.5) + P("jesus", 870, 1190, 2.4, t, { dir: -1, pose: [[0, "maos"], [d * 0.55, "oferece"]], cara: "feliz", olhar: 0.7 }) + P("mulher2", 170, 1200, 2.1, t, { pose: "ora", cara: "triste", olhar: 0.7, cima: 0.4 }) + cego(420, 1200, 2.3, t, { pose: "maos", cara: "reza", cima: 0.4 }) + P("menino", 610, 1270, 2.4, t, { pose: "ora", fala: 1, cara: "riso", olhar: 0.7, cima: 0.8 }));
  }),
  V8(2, 23, "Jesus tomou o cego pela mão", (t, d) => {
    const u = ease((t - 0.2) / 0.5), hx = lerp(560, 540, u);
    return aldeia([540, 760, 1.35], t) + clarao(540, 1080, 520 * u, 0.9) + cego(215, 1480, 3, t, { pose: "segue", cara: [[0, "reza"], [0.8, "dorme"]], cima: 0.3 }) + P("jesus", lerp(960, 900, u), 1480, 3.2, t, { dir: -1, pose: "segue", cara: "feliz", olhar: 0.6, cima: -0.2 }) + faiscas(hx, 1090, t, 0.6, 14, 260);
  }, { tr: "funde", som: [[0.6, "coro"]] }),
  V8(2, 23, "e o levou para fora da aldeia.", (t, d) => {
    const x = 330 + t * 130, c = [x + 110, 790, 1];
    return cam(c, ceu("dia"), 0.08) + cam(c, nuvem(-60 + t * 14, 300, 1) + nuvem(820 + t * 9, 230, 0.8), 0.2) + cam(c, monte(960, 60, 1, "#a9d08a"), 0.5) + cam(c, `<path d="M-1200 1070 H2600 V2400 H-1200Z" fill="#9ccf78"/>` + caminhoClaro + vezes(5, (i) => g(-620 + i * 190, 1080, 1, casa(200, 230 + (i % 2) * 60, ["#e8cfa6", "#f1dcb8", "#dfc297"][i % 3]))) + vezes(6, (i) => g(620 + i * 260, 1090, 0.9, arvore(t, i))) + g(x - 330 - Math.abs(S(t * 2)) * 30, 1280, 1.2, galinha(t, 0, { corre: 1 })) + cego(x - 60, 1215, 2.1, t, { anda: "anda", pose: "segue", cara: "dorme", cima: 0.2 }) + P("jesus", x + 245, 1205, 2.2, t, { anda: "anda", pose: "puxa", cara: "feliz", olhar: [[0, 0.5], [d * 0.4, -0.7]] }));
  }, { tr: "desliza", som: [[0.2, "passos"], [0.9, "passaros"]] }),
  V8(3, 23, "Cuspiu nos seus olhos,", (t, d) => {
    const u = ease((t - 0.3) / 0.5);
    return campo([540, 740, 1.4], t) + clarao(480, 900, 520, 0.7) + cego(380, 1530, 3.7, t, { cara: "reza", cima: 0.3, balanca: 0.4 }) + P("jesus", lerp(1010, 945, u), 1500, 3.4, t, { dir: -1, pose: [[0, "maos"], [0.3, "toca"]], cara: "feliz", olhar: 0.7, inclina: 8 * u, tomba: 4 * u }) + (u > 0.8 ? vezes(6, (i) => { const v = cl((t - 0.8 - i * 0.07) / 0.7); return `<path d="M${n1(420 + i * 26 + (sem(i) - 0.5) * 40)} ${n1(905 + sem(i + 2) * 40 + 120 * v)} q9 18 0 26 q-14 -8 0 -26Z" fill="#c9ecfb" opacity="${(1 - v).toFixed(2)}"/>`; }) : "");
  }, { tr: "funde" }),
  V8(3, 23, "impôs-lhe as mãos", (t, d) => {
    const u = ease((t - 0.15) / 0.6), c = [540, 790, 1.12];
    return campo(c, t) + cam(c, clarao(420, 740, 560 * u, 1) + raios(420, 740, 800 * u, t, 22, 0.55) + cego(360, 1225, 2.2, t, { ajoelha: 1, pose: "maos", cara: "reza", cima: 0.4 }) + P("jesus", 650, 1200, 2.6, t, { dir: -1, pose: "impoe", cara: "feliz", olhar: 0.6, cima: -0.5, inclina: 5 }));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  V8(3, 23, "e perguntou se ele via alguma coisa.", (t, d) => {
    const c = chaves(t, [[0, 560, 790, 1.06], [d, 520, 800, 1.16]]), b = `translate(${n1(565 + S(t * 3) * 34)} ${n1(500 + C(t * 4) * 34)})`;
    return campo(c, t) + cam(c, cego(330, 1210, 2.4, t, { pose: [[0, "maos"], [d * 0.5, "estende"]], cara: "reza", cima: 0.4 }) + P("jesus", 800, 1200, 2.5, t, { dir: -1, pose: "oferece", fala: 1, cara: "feliz", olhar: 0.7, inclina: 5 }) + `<g transform="${b} scale(1.5)">${borboleta(t, "#ff9d4a")}</g>`);
  }, { tr: "funde", som: [[0.4, "passaros"]] }),
  V8(4, 24, "Ele levantou os olhos e disse:", (t, d) => campo([540, 740, 1.4], t) + clarao(540, 700, 760, 0.6) + cego(540, 1540, 3.8, t, { k: 4.4, pose: [[0, "maos"], [d * 0.6, "cobre"]], cara: [[0, "reza"], [d * 0.42, "surpresa"]], cima: [[0, -0.4], [d * 0.45, 0.8]], olhar: [[0, 0], [d * 0.7, -0.6], [d * 0.85, 0.6]], inclina: [[0, 6], [d * 0.45, -4]] })),
  V8(4, 24, "“Vejo os homens;", (t, d) => borrao("m8va", 26, colinas([540, 780, 1.05], t, "dia") + ["pedro", "andre", "tiago", "filipe"].map((n, i) => ap(n, lerp(-200, 260, t / d) + i * 290, 1200 - (i % 2) * 50, 2, t, { anda: "anda", cara: "feliz", dir: i % 2 ? 1 : 1 })).join("")) + palpebras(ease(t / 0.6)), { tr: "luz", som: [[0.1, "vento"]] }),
  V8(4, 24, "andam e parecem árvores.”", (t, d) => borrao("m8vb", lerp(16, 5, ease(t / (d * 0.6))), colinas([540, 780, 1.05], t, "dia") + vezes(5, (i) => g(lerp(-330, 60, t / d) + i * 280, 1210 - (i % 2) * 60, 1.5 + (i % 2) * 0.18, homemArvore(t, i * 1.7, ["#7cbf5e", "#8fcf6a", "#6db55a"][i % 3])))) + palpebras(0.97 + 0.03 * S(t * 3)), { som: [[0.2, "passos"], [1, "passos"]] }),
  V8(5, 25, "Jesus pôs outra vez as mãos sobre os olhos dele,", (t, d) => {
    const u = ease((t - 0.3) / 0.7);
    return campo([540, 740, 1.4], t, "ouro") + clarao(420, 880, 640 * u, 1) + raios(420, 880, 900 * u, t, 24, 0.55) + cego(350, 1520, 3.5, t, { cara: "reza", cima: 0.2, balanca: 0.3 }) + P("jesus", 900, 1500, 3.4, t, { dir: -1, pose: [[0, "maos"], [0.3, "nosOlhos"]], cara: "feliz", olhar: 0.7, inclina: 5 }) + faiscas(420, 880, t, 0.8, 18, 380);
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  V8(5, 25, "e ele começou a ver.", (t, d) => borrao("m8vc", 22 * (1 - ease((t - 0.25) / (d * 0.65))), campo([540, 760, 1.2], t, "ouro") + clarao(540, 780, 860, 0.8) + raios(540, 780, 1000, t, 24, 0.4) + P("jesus", 540, 1500, 3.7, t, { pose: "abre", cara: "riso", olhar: 0, inclina: S(t * 2) * 3 })) + palpebras(ease(t / 0.8)), { tr: "luz", musica: "gloria" }),
  V8(5, 25, "Ficou completamente curado", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.1], [d, 540, 780, 1]]), y = salto(t % 0.8, 0.05, 150, 0.6);
    return campo(c, t) + clarao(500, 700, 620, 0.6) + cam(c, P("jesus", 860, 1190, 2.3, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6 }) + ap("joao", 150, 1180, 2, t, { pose: "alegria", cara: "riso", olhar: 0.7 }) + cego(490, 1215 + y, 2.35, t, { pose: "alegria", cara: "riso", cima: 0.4, voa: y < -10 ? 1 : 0 }) + g(690 + t * 260, 560 - 560 * t + 160 * t * t, 1, BASTAO, t * 420)) + faiscas(500, 720, t, 0.1, 22, 520);
  }, { tr: "funde", som: [[0.2, "risada"], [0.9, "coro"]] }),
  V8(5, 25, "e via tudo com clareza.", (t, d) => {
    const c = [540, 790, 1.06], h = d * 0.5;
    return campo(c, t) + cam(c, g(300, 1190, 1.9, arvore(t, 0)) + g(720, 560, 0.7, ave(t, "#5aa0d8")) + cego(530, 1220, 2.4, t, { dir: t < h ? -1 : 1, pose: [[0, "abre"], [h, "aponta"]], cara: "riso", olhar: 0.7, cima: t < h ? 0.7 : 0.2 }) + ap("pedro", 900, 1200, 2.3, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.5, tomba: S(t * 3) * 4 }) + `<g transform="translate(${n1(190 + t * 60)} ${n1(1010 + S(t * 5) * 20)}) scale(1.4)">${borboleta(t, "#ff9d4a")}</g>`);
  }, { som: [[0.2, "passaros"], [1, "risada"]] }),
  V8(6, 26, "Jesus o mandou para casa, dizendo:", (t, d) => {
    const c = chaves(t, [[0, 480, 790, 1.1], [d, 600, 780, 1.02]]);
    return campo(c, t, "ouro") + cam(c, `<path d="M-1200 1210 Q500 1190 860 1090 T1080 960 L1110 962 Q1080 1080 960 1180 T-1200 1330Z" fill="#f0d9a4"/>` + g(1090, 965, 0.55, casa(200, 190, "#f1dcb8", { luz: 1 })) + P("jesus", 230, 1200, 2.35, t, { pose: [[0, "peito"], [0.4, "apontaAlto"]], fala: 1, cara: "feliz", olhar: 0.7 }) + cego(660, 1220, 2.25, t, { dir: t < d * 0.5 ? -1 : 1, pose: [[0, "maos"], [d * 0.5, "peito"]], cara: "riso", olhar: 0.7, cima: 0.3 }));
  }, { tr: "funde", som: [[0.3, "passaros"]] }),
  V8(6, 26, "“Vai para a tua casa", (t, d) => {
    const x = lerp(-60, 380, t / d), c = [540, 790, 1.02], a = ease((t - d * 0.35) / 0.4);
    return campo(c, t, "ouro") + cam(c, `<path d="M-1200 1170 Q400 1150 2300 1170 V1290 Q800 1270 -1200 1300Z" fill="#f0d9a4"/>` + g(860, 1160, 2, casa(230, 250, "#f1dcb8", { luz: 1 })) + clarao(860, 1050, 320 * a, 0.9) + cego(x, 1220, 2.2, t, { anda: "corre", pose: "abre", cara: "riso", olhar: 0.7 }) + P("mulher", lerp(860, 760, a), 1200, 2 * Math.max(0.01, Math.min(1, a * 3)), t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 }) + P("menina2", lerp(860, 590, a), 1240, 2.1 * Math.max(0.01, Math.min(1, a * 3)), t, { dir: -1, anda: "corre", pose: "alegria", cara: "riso", olhar: 0.7 }));
  }, { tr: "desliza", som: [[0.2, "passos"], [0.9, "risada"]] }),
  V8(6, 26, "e, se entrares na aldeia,", (t, d) => {
    const x = lerp(200, 620, t / d), c = [540, 790, 1.02];
    return aldeia(c, t, "tarde", 1) + cam(c, P("idosa", 130, 1160, 1.9, t, { pose: "boca", cara: "surpresa", olhar: 0.7 }) + P("homem2", 960, 1170, 1.95, t, { dir: -1, pose: "coca", cara: "surpresa", olhar: 0.7 }) + cego(x, 1225, 2.2, t, { anda: "anda", cara: "feliz", olhar: S(t * 4) * 0.8, cima: 0.3 }) + vezes(3, (i) => g(x - 190 - i * 110, 1285 + (i % 2) * 14, 1 - i * 0.1, galinha(t, i, { corre: 1 }))));
  }, { som: [[0.2, "passos"], [1, "risada"]] }),
  V8(6, 26, "não contes isso a ninguém.”", (t, d) => aldeia([540, 760, 1.35], t, "tarde", 1) + P("idosa", 130, 1420, 2.5, t, { pose: "ouvido", cara: "surpresa", olhar: 0.8, inclina: 8 }) + P("homem2", 960, 1420, 2.5, t, { dir: -1, pose: "ouvido", cara: "surpresa", olhar: 0.8, inclina: 8 }) + cego(540, 1500, 3.3, t, { pose: [[0, "maos"], [0.4, "psiu"]], cara: "feliz", olhar: [[0, -0.8], [0.9, 0.8], [1.5, 0]], cima: 0.2 }) + g(800, 1250, 1.5, vira(galinha(t, 2))), { som: [[0.9, "risada"]] }),
];
