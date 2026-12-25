// inclui: 8-pecas.js
const FARI = [{}, { manto: "#3f5f7a", pele: 3, cabelo: "#17100a" }, { manto: "#7a4a3a", pele: 2, cabelo: "#cfc6b8" }, { manto: "#5a6a45", pele: 0, cabelo: "#5a3a1f" }];
const fari = (i, x, y, s, t, o = {}) => P("fariseu", x, y, s, t, { k: i * 2.1 + 1, ...o, roupa: { ...FARI[i], ...(o.roupa ?? {}) } });
const VILA = [[-560, 0.9], [-330, 1.1], [-90, 0.95], [1130, 1], [1370, 1.15], [1600, 0.9]];
// a praia de Dalmanuta, com a vila nos lados e o mar ao fundo
const cais = (c, t, n = "dia", o = {}) => praia(c, t, n) + cam(c, VILA.map(([x, s], i) => g(x, 1080 - (i % 2) * 14, s, casa(200, 220 + (i % 3) * 50, ["#e8cfa6", "#f1dcb8", "#dfc297"][i % 3]))).join("") + (o.barco === 0 ? "" : g(o.x ?? 640, 1070 + S(t * 2) * 4, 0.62, barco(t, ""), S(t * 1.6) * 2)), 0.8);
const massa = (t, u, s = 1, topo = "") => g(0, 0, s, `<ellipse cy="4" rx="${n1(150 + 70 * u)}" ry="16" fill="#000" opacity=".15"/><path d="M${n1(-128 - 34 * u)} ${n1(-96)} Q${n1(-150 - 70 * u)} ${n1(-120 - 190 * u)} ${n1(-30)} ${n1(-128 - 240 * u + S(t * 5) * 5)} Q${n1(150 + 80 * u)} ${n1(-130 - 210 * u)} ${n1(130 + 34 * u)} -96 Q0 -60 ${n1(-128 - 34 * u)} -96Z" fill="#f4e3bd"/><path d="M${n1(60 + 40 * u)} ${n1(-120 - 170 * u)} Q${n1(130 + 70 * u)} ${n1(-120 - 130 * u)} ${n1(120 + 30 * u)} -96 Q80 -84 40 -82 Q${n1(110 + 40 * u)} -120 ${n1(60 + 40 * u)} ${n1(-120 - 170 * u)}Z" fill="#dcc391"/>${vezes(6, (i) => { const v = (t * 1.1 + i / 6) % 1; return `<circle cx="${n1((sem(i + 1) - 0.5) * (180 + 90 * u))}" cy="${n1(-110 - (30 + 190 * u) * sem(i + 4))}" r="${n1(18 * S(v * PI))}" fill="#fff8e2" stroke="#d9bd84" stroke-width="4"/>`; })}${topo ? g(0, -128 - 236 * u + S(t * 5) * 5, 1, topo, S(t * 4) * 6) : ""}<path d="M-150 -104 H150 Q140 0 60 4 H-60 Q-140 0 -150 -104Z" fill="#b5714a"/><path d="M-158 -116 H158 V-90 H-158Z" fill="#c9845a"/><path d="M-120 -56 q30 -18 60 0 t60 0 t60 0 t60 0" stroke="#e9c08f" stroke-width="7" fill="none"/>`);
const coroa = `<path d="M-60 0 L-72 -74 L-34 -40 L0 -92 L34 -40 L72 -74 L60 0Z" fill="${OURO}" stroke="#b5822a" stroke-width="5" stroke-linejoin="round"/><circle cy="-20" r="10" fill="#c8453c"/><circle cx="-34" cy="-16" r="8" fill="#4f7fd0"/><circle cx="34" cy="-16" r="8" fill="#4f7fd0"/>`;
const raio = `<path d="M10 -60 L-34 8 H-4 L-16 62 L34 -14 H4Z" fill="${OURO}" stroke="#b5822a" stroke-width="5" stroke-linejoin="round"/>`;
const sol = (t) => vezes(8, (i) => `<path d="M0 -44 V-62" stroke="${OURO}" stroke-width="10" stroke-linecap="round" transform="rotate(${n1(i * 45 + t * 60)})"/>`) + `<circle r="34" fill="${OURO}"/>`;
const saco8 = `<path d="M-46 -8 Q-66 70 -40 116 Q0 128 44 112 Q66 70 46 -8Z" fill="#a8773f"/><path d="M-50 -4 Q0 14 50 -4" stroke="#6b4426" stroke-width="13" fill="none" stroke-linecap="round"/>`;
const pensa = (x, y, s, c) => balao(x, y, s, c, 1);
const sonho8 = (t, u, dentro) => u <= 0 ? "" : `<clipPath id="m8n">${vezes(12, (i) => { const a = i * PI / 6; return `<circle cx="${n1(540 + C(a) * 560 * u)}" cy="${n1(720 + S(a) * 380 * u + S(t * 2 + i) * 8)}" r="${n1(190 * u)}"/>`; })}<ellipse cx="540" cy="720" rx="${n1(600 * u)}" ry="${n1(420 * u)}"/></clipPath>${vezes(12, (i) => { const a = i * PI / 6; return `<circle cx="${n1(540 + C(a) * 560 * u)}" cy="${n1(720 + S(a) * 380 * u + S(t * 2 + i) * 8)}" r="${n1(214 * u)}" fill="#fff"/>`; })}<g clip-path="url(#m8n)">${dentro}</g>`;
const vezesL = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const curado = (t) => g(0, 0, 1, `<path d="M-60 -8 H60" stroke="#c9845a" stroke-width="22" stroke-linecap="round"/><path d="M-40 -8 H-20 M10 -8 H30" stroke="#f1dcb8" stroke-width="22"/>`);

const planos = [
  V8(1, 11, "Os fariseus vieram", (t, d) => {
    const x = lerp(-120, 330, t / d), c = chaves(t, [[0, 420, 820, 1.2], [d, 540, 790, 1.02]]);
    return cais(c, t) + cam(c, P("jesus", 900, 1190, 2.1, t, { dir: -1, pose: [[0, "maos"], [d * 0.6, "abre"]], cara: "feliz", olhar: 0.7 }) + [[2, -390, 1190], [1, -190, 1215], [0, 20, 1200]].map(([i, dx, y]) => fari(i, x + dx + 90, y, 2.1, t, { anda: "anda", cara: "serio", olhar: 0.7 })).join("") + g(x + 330, 1270, 1.3, gaivota(t * 1.6, 0), S(t * 14) * 5));
  }, { tr: "funde", musica: "tenso", som: [[0.1, "passos"], [0.9, "passos"]] }),
  V8(1, 11, "e começaram a discutir com ele,", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.12, t / d)], v = (i) => Math.floor(t * 2.6) % 3 === i;
    return cais(c, t, "dia", { barco: 0 }) + cam(c, clarao(540, 860, 420, 0.5) + fari(0, 185, 1230, 2.25, t, { pose: v(0) ? "apontaAlto" : "peito", fala: v(0) ? 2 : 0, cara: "bravo", olhar: 0.7, tomba: v(0) ? 6 : 0 }) + fari(1, 900, 1230, 2.25, t, { dir: -1, pose: v(1) ? "grita" : "maos", fala: v(1) ? 2 : 0, cara: "bravo", olhar: 0.7, tomba: v(1) ? 6 : 0 }) + P("jesus", 540, 1190, 2.35, t, { pose: "maos", cara: "feliz", olhar: v(0) ? -0.7 : v(1) ? 0.7 : 0.2 }) + g(720, 1290, 1.3, vira(gaivota(t, 0, { baixa: v(0) || v(1) ? 16 : 0 }))) + [[330, 560, 0], [745, 560, 1]].map(([x, y, i]) => (v(i) ? g(x, y, 1, vezes(3, (j) => `<path d="M${(j - 1) * 34} 20 L${(j - 1) * 56} -30" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`)) : "")).join(""));
  }, { som: [[0.2, "batida"], [0.9, "batida"]] }),
  V8(1, 11, "pedindo-lhe um sinal do céu,", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.08], [d, 540, 740, 0.98]]), cs = [g(0, 0, 1.25, raio), g(0, 0, 1.25, sol(t)), `<path d="M0 -76 L20 -22 L76 -22 L32 12 L48 68 L0 34 L-48 68 L-32 12 L-76 -22 L-20 -22Z" fill="${OURO}" stroke="#b5822a" stroke-width="5" stroke-linejoin="round" transform="rotate(${n1(S(t * 5) * 14)})"/>`];
    return cais(c, t, "dia", { barco: 0 }) + cam(c, [[0, 200, 1230], [2, 540, 1215], [1, 880, 1230]].map(([i, x, y], j) => fari(i, x, y, 2.05, t, { dir: j === 2 ? -1 : 1, pose: "apontaAlto", cara: "serio", olhar: 0.4, cima: 1, fala: j === 1 ? 1 : 0 }) + pensa(x + (j - 1) * 30, 560 - (j === 1 ? 60 : 0), 0.8 * pop(t, 0.25 + j * 0.3, 0.3), cs[j])).join(""));
  }, { som: [[0.3, "vento"]] }),
  V8(1, 11, "para pô-lo à prova.", (t, d) => {
    const c = [540, 800, lerp(1.15, 1.05, t / d)], b = Math.max(0, S(t * 9));
    return cais(c, t, "dia") + cam(c, P("jesus", 860, 1180, 2, t, { dir: -1, pose: "maos", cara: "serio", olhar: 0.7 }) + fari(3, 380, 1235, 2.7, t, { pose: "peito", cara: "serio", olhar: [[0, 0.8], [0.8, -0.7], [1.2, 0.8]], tomba: S(t * 9) * 1.5 }) + g(400, 1238, 1, `<path d="M0 0 h70" stroke="#5c3b22" stroke-width="24" stroke-linecap="round"/>`, -14 * b) + g(625, 1285, 1.45, vira(gaivota(t, 0)), S(t * 9) * 3) + g(615, 1287, 1, `<path d="M0 0 h-34" stroke="#e59a2e" stroke-width="10" stroke-linecap="round"/>`, 24 * b));
  }, { som: [[0.3, "batida"], [0.95, "batida"]] }),
  V8(2, 12, "Jesus deu um profundo suspiro e disse:", (t, d) => {
    const h = d * 0.62, u = t < h * 0.55 ? ease(t / (h * 0.55)) : 1 - ease((t - h * 0.55) / (h * 0.5));
    return cais([540, 740, 1.3], t, "tarde") + clarao(540, 760, 620, 0.5) + P("jesus", 540, 1500 - 26 * u, lerp(3.4, 3.52, u), t, { pose: [[0, "maos"], [h * 0.4, "peito"]], cara: [[0, "triste"], [0.2, "reza"], [h, "triste"]], cima: 0.4 * u, olhar: 0.5, inclina: -5 * u, balanca: 0.3 }) + (t > h * 0.55 ? vezes(6, (i) => { const v = cl((t - h * 0.55) / 1.1 - i * 0.06); return v <= 0 || v >= 1 ? "" : `<path d="M${n1(650 + v * 460 + i * 20)} ${n1(860 + (i - 3) * 34)} q40 -22 80 0 t80 0" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity="${(0.8 * (1 - v)).toFixed(2)}"/>`; }) : "");
  }, { tr: "funde", som: [[0.9, "vento"]] }),
  V8(2, 12, "“Por que esta geração pede um sinal?", (t, d) => {
    const x = lerp(-60, 760, t / d), c = chaves(t, [[0, 540, 800, 1.1], [d, 540, 780, 1]]);
    return cais(c, t, "dia") + cam(c, P("homem2", x, 1150, 1.95, t, { anda: "corre", pose: "ergue", cara: "riso", olhar: 0.4, mao: g(-56, -10, 1.5, curado(t)) }) + P("menina", x - 200, 1165, 2, t, { anda: "corre", pose: "alegria", cara: "riso", k: 2 }) + P("idosa", x - 420, 1150, 1.85, t, { anda: "corre", pose: "alegria", cara: "riso", k: 4 }) + [[0, 95, 1265, 1], [1, 965, 1265, -1]].map(([i, a, y, e]) => fari(i, a, y, 2.2, t, { dir: e, pose: "coca", cara: "serio", olhar: S(t * 2 + i) * 0.4, cima: 1 })).join("") + g(560, 1300, 1.3, vira(gaivota(t, 2, { baixa: -20 }))));
  }, { som: [[0.2, "passos"], [0.8, "risada"]] }),
  V8(2, 12, "Em verdade vos digo:", (t, d) => cais([560, 740, 1.35], t, "tarde") + clarao(520, 740, 700, 0.6) + fari(0, 150, 1430, 2.5, t, { pose: "peito", cara: [[0, "bravo"], [0.8, "surpresa"]], olhar: 0.8 }) + P("jesus", 600, 1500, 3.5, t, { dir: -1, pose: [[0, "peito"], [0.4, "oferece"]], fala: 1, cara: "serio", olhar: 0.6 })),
  V8(2, 12, "a esta geração não será dado nenhum sinal.”", (t, d) => {
    const u = t / d, c = chaves(t, [[0, 540, 800, 1.1], [d, 540, 760, 0.98]]);
    return cam(c, ceu("dia"), 0.08) + op(ease((u - 0.3) / 0.5), cam(c, ceu("tarde"), 0.08)) + cam(c, clarao(-200 + 1500 * u, 900 - 560 * S(PI * (0.15 + 0.75 * u)), 260, 0.9) + `<circle cx="${n1(-200 + 1500 * u)}" cy="${n1(900 - 560 * S(PI * (0.15 + 0.75 * u)))}" r="64" fill="#fff1b0"/>`, 0.2) + cam(c, nuvem(-500 + 700 * u, 330, 0.9) + nuvem(500 + 700 * u, 260, 0.7), 0.3) + cam(c, `<rect x="-900" y="1000" width="3000" height="160" fill="#3f93c8"/>${vezes(12, (i) => `<path d="M${-500 + i * 190} ${1030 + (i % 3) * 26} q30 -10 60 0" stroke="#fff" stroke-opacity=".5" stroke-width="6" fill="none"/>`)}<path d="M-900 1130 Q540 1080 2100 1130 V2400 H-900Z" fill="#ecd29a"/>` + [[0, 190, 1240, 1], [1, 530, 1225, 1], [3, 870, 1240, -1]].map(([i, x, y, e]) => `<ellipse cx="${n1(x + lerp(130, -190, u))}" cy="${y + 8}" rx="${n1(70 + 170 * Math.abs(u - 0.4))}" ry="13" fill="#000" opacity=".13"/>` + fari(i, x, y, 2.05, t, { dir: e, pose: i === 1 ? "cobre" : "coca", cara: u > 0.7 ? "triste" : "serio", olhar: lerp(-0.7, 0.7, u) * e, cima: 1 })).join("") + g(700, 1300, 1.35, gaivota(t, 0, { baixa: u > 0.5 ? 30 : -30 })));
  }, { tr: "funde", som: [[0.3, "vento"], [1.6, "passaros"]] }),
  V8(3, 13, "E, deixando-os,", (t, d) => {
    const x = 470 + t * 170, c = [540, 790, 1.04];
    return cais(c, t, "tarde", { x: 950 }) + cam(c, [[1, 60, 1170], [2, 250, 1210]].map(([i, a, y]) => fari(i, a, y, 1.95, t, { pose: "maos", cara: "surpresa", olhar: 0.7 })).join("") + seixos("#cfae70", 330, x - 40, 1215, 7) + P("jesus", x, 1215, 2.2, t, { anda: "anda", cara: "serio", olhar: 0.4 }) + ap("pedro", x + 305, 1195, 1.95, t, { anda: "anda", cara: "feliz", olhar: [[0, -0.8], [0.7, 0.6]] }));
  }, { tr: "desliza", musica: "caminho", som: [[0.1, "passos"], [0.8, "passos"]] }),
  V8(3, 13, "entrou outra vez no barco", (t, d) => {
    const h = d * 0.3, v = cl((t - h) / 0.45), bx = 640, by = 1140 + (v >= 1 ? 9 : 0) + S(t * 3) * 5, jx = bx + 130;
    const c = [560, 800, 1.05];
    return cais(c, t, "tarde", { barco: 0 }) + cam(c, barco8(t, bx, by, 1.5, ap("pedro", -175, -30, 1.16, t, { pose: [[0, "estende"], [h + 0.45, "alegria"]], cara: "riso", olhar: 0.5 }) + ap("andre", -80, -30, 1.12, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + (v >= 1 ? P("jesus", 87, -30, 1.36, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.5 }) : ""), v >= 1 ? 4 * Math.exp(-(t - h - 0.45) * 3.5) * S(t * 14) : 0) + (v < 1 ? P("jesus", lerp(1080, jx, v), lerp(1220, by - 45, v) - 200 * 4 * v * (1 - v) * 0.6, 2.04, t, { dir: -1, anda: v > 0 ? 0 : "anda", pose: v > 0 ? "abre" : undefined, cara: "feliz", voa: v > 0 ? 1 : 0 }) : "") + respinga(bx, by + 70, t, h + 0.45, 12, 180));
  }, { som: [[0.75, "batida"], [0.9, "agua"]] }),
  V8(3, 13, "e foi para a outra margem.", (t, d) => {
    const x = lerp(180, 700, t / d), c = chaves(t, [[0, 540, 820, 1.12], [d, 540, 760, 0.98]]);
    return mar(c, t, { ceu: "tarde", barco: 1.15, x, gente: aBordo(t, [["pedro", -185, { pose: "rema", cara: "riso" }], ["andre", -80, { pose: "rema", cara: "feliz" }], ["joao", 60, { pose: "maos", cara: "feliz" }], ["jesus", 175, { cara: "feliz", olhar: 0.6 }]], 1.02) }) + cam(c, vezes(3, (i) => { const u = ((t - 0.2 - i * 0.45) / 0.8); return u <= 0 || u >= 1 ? "" : g(x + 280 + i * 60 + 130 * u, 1160 - 230 * 4 * u * (1 - u), 1, peixe(1, ["#7fa8c9", "#e0905a", "#9fbf8f"][i]), -50 + 100 * u); }) + g(x - 330 - t * 20, 760 + S(t * 4) * 16, 0.8, ave(t, "#fff")));
  }, { som: [[0.2, "agua"], [1.1, "agua"]] }),
  V8(4, 14, "Os discípulos tinham se esquecido", (t, d) => {
    const h = d * 0.5, c = chaves(t, [[0, 540, 780, 1], [d, 540, 790, 1.14]]);
    return noMar(c, t, "dia", aBordo(t, [["andre", -200, { pose: [[0, "rema"], [h + 0.15, "abre"]], cara: [[0, "feliz"], [h + 0.1, "surpresa"]], olhar: 0.7 }], ["pedro", -78, { pose: [[0, "rema"], [h, "cobre"]], cara: [[0, "riso"], [h, "surpresa"]], cima: t > h ? 0.6 : 0, voa: 0 }], ["tiago", 78, { dir: -1, pose: [[0, "rema"], [h + 0.25, "maos"]], cara: [[0, "feliz"], [h + 0.2, "surpresa"]], olhar: 0.7 }], ["joao", 196, { dir: -1, pose: [[0, "acena"], [h + 0.3, "cobre"]], cara: [[0, "riso"], [h + 0.3, "surpresa"]], olhar: 0.7 }]]));
  }, { tr: "funde", som: [[0.2, "agua"], [1.1, "batida"]] }),
  V8(4, 14, "de levar pão,", (t, d) => {
    const c = chaves(t, [[0, 640, 830, 1.05], [d, 560, 880, 1.22]]);
    return praia(c, t, "dia") + cam(c, g(880 + t * 40, 930 + S(t * 3) * 4, 0.34, barco(t, vezes(3, (i) => ap(["pedro", "andre", "joao"][i], -140 + i * 130, -30, 1.1, t, { dir: -1, pose: "abre", cara: "surpresa" })), {})) + g(400, 1230, 1.35, pedra()) + g(400, 1075, 1.35, cestao(vezes(8, (i) => g(-66 + (i % 5) * 33, -166 - Math.floor(i / 5) * 28, 0.8, pao(), (sem(i) - 0.5) * 60)))) + g(200, 1290, 1.7, gaivota(t, 0, { baixa: -26 })) + g(700, 1250, 1.8, vira(gaivota(t, 2)) + g(-76, -112, 0.75, pao(), S(t * 4 + 2) * 12)) + g(420, 760 + S(t * 6) * 10, 1.1, ave(t, "#fff", 1)));
  }, { tr: "desliza", som: [[0.2, "passaros"], [0.8, "risada"]] }),
  V8(4, 14, "e no barco não tinham consigo", (t, d) => {
    const c = [540, 790, 1.04], coisas = [`<ellipse rx="40" ry="28" fill="none" stroke="#d9b070" stroke-width="14"/>`, `<path d="M-30 -40 H30 L20 34 H-20Z" fill="#c9663f"/>`, `<path d="M-50 -8 Q-10 -28 50 -8 Q54 18 0 18 Q-54 18 -50 -8Z" fill="#8a5a34"/>`, g(0, 0, 0.8, peixe(1))];
    return noMar(c, t, "dia", ap("tome", -190, -10, 1.02, t, { pose: "despeja", cara: "surpresa", cima: -0.6, tomba: 14 + S(t * 14) * 4 }) + ap("pedro", -60, 26, 1.02, t, { pose: "despeja", cara: "serio", cima: -0.8, tomba: 10 - S(t * 14) * 4 }) + ap("filipe", 80, -10, 1.02, t, { dir: -1, pose: "alegria", cara: "surpresa", olhar: S(t * 7) * 0.8, cima: -0.4 }) + ap("joao", 200, -30, 1.02, t, { dir: -1, pose: "maos", cara: "surpresa", cima: -0.5, tomba: 8 }) + vezes(8, (i) => { const v = (t * 1.1 + i / 8) % 1, l = i % 2 ? 1 : -1; return g((i % 4) * 90 - 130 + l * 120 * v, -250 - 260 * 4 * v * (1 - v) - 20 * v, 0.72, coisas[i % 4], t * 300 + i * 80); }));
  }, { tr: "funde", som: [[0.2, "batida"], [0.8, "batida"], [1.3, "agua"]] }),
  V8(4, 14, "mais do que um só.", (t, d) => {
    const u = sai(t / 0.4), l = [["andre", 110, 1350, 1], ["tiago", 970, 1350, -1], ["filipe", 290, 1430, 1], ["joao", 800, 1430, -1]];
    return mar([540, 760, 1.2], t, { ceu: "dia" }) + clarao(540, 640, 480 * u, 1) + raios(540, 640, 720 * u, t, 22, 0.55) + l.map(([n, x, y, e], i) => ap(n, x, y, 2.5, t, { dir: e, pose: "maos", cara: "surpresa", olhar: 0.7, cima: 0.9 })).join("") + ap("pedro", 545, 1530, 2.7, t, { pose: "ergue", cara: [[0, "surpresa"], [d * 0.6, "riso"]], cima: 1 }) + g(540, lerp(900, 655, u), 2.3, pao(), S(t * 4) * 6);
  }, { som: [[0.15, "coro"]] }),
  V8(5, 15, "Jesus os advertiu:", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1.02], [d, 620, 780, 1.16]]);
    return noMar(c, t, "tarde", aBordo(t, [["andre", -200, { pose: "peito", cara: "surpresa", olhar: 0.7 }], ["pedro", -90, { pose: "carrega", cara: "feliz", olhar: 0.7, mao: g(-56, 4, 0.9, pao()) }], ["joao", 38, { pose: "peito", cara: "surpresa", olhar: 0.8 }], ["jesus", 185, { dir: -1, pose: [[0, "parado"], [0.3, "apontaAlto"]], fala: [[0, 0], [0.5, 1]], cara: "serio", olhar: 0.7 }]]));
  }, { tr: "funde", som: [[0.2, "agua"]] }),
  V8(5, 15, "“Olhai bem e tomai cuidado", (t, d) => mar([540, 740, 1.3], t, { ceu: "tarde" }) + clarao(540, 740, 760, 0.6) + P("jesus", 540, lerp(1480, 1540, ease(t / d)), lerp(3.4, 3.8, ease(t / d)), t, { pose: [[0, "aponta"], [d * 0.55, "oferece"]], fala: 1, cara: "serio", olhar: [[0, -0.6], [0.7, 0.6], [1.3, 0]] })),
  V8(5, 15, "com o fermento dos fariseus", (t, d) => {
    const u = ease((t - 0.15) / (d * 0.85)), c = [540, 800, lerp(1.1, 1, t / d)];
    return casaDentro(c, t) + multiplica("#5a4a7a", 0.3) + cam(c, clarao(540, 900, 520, 0.5) + fari(1, 190, 1190, 2.2, t, { pose: [[0, "peito"], [d * 0.5, "maos"]], cara: [[0, "serio"], [d * 0.5, "surpresa"]], olhar: 0.7 }) + fari(0, 890, 1190, 2.2, t, { dir: -1, pose: [[0, "oferece"], [d * 0.6, "cobre"]], cara: [[0, "serio"], [d * 0.6, "surpresa"]], olhar: 0.7 }) + g(540, 1240, 1.05, massa(t, u * 1.3)));
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  V8(5, 15, "e com o fermento de Herodes.”", (t, d) => {
    const u = ease((t - 0.1) / (d * 0.85)), c = [540, 800, lerp(1.08, 1, t / d)];
    return palacio(c, t) + multiplica("#5a4a7a", 0.3) + cam(c, P("rei", 190, 1190, 2.2, t, { pose: [[0, "peito"], [d * 0.45, "estende"]], cara: [[0, "serio"], [d * 0.45, "surpresa"]], olhar: 0.7, cima: [[0, 0], [d * 0.45, 0.8]], roupa: { coroa: 0 } }) + P("soldado", 920, 1190, 2, t, { dir: -1, cara: "surpresa", olhar: 0.7, cima: 0.5 }) + g(560, 1240, 1.05, massa(t, 0.4 + u * 1.2, 1, coroa)));
  }, { som: [[0.5, "sombra"]] }),
  V8(6, 16, "Eles comentavam entre si:", (t, d) => {
    const v = (i) => Math.floor(t * 3) % 4 === i;
    return mar([540, 760, 1.25], t, { ceu: "tarde" }) + [["tiago", 190, 1400, 2.7, 1, 0], ["filipe", 890, 1400, 2.7, -1, 1], ["andre", 390, 1480, 2.9, 1, 2], ["pedro", 720, 1480, 2.9, -1, 3]].map(([n, x, y, s, e, i]) => ap(n, x, y, s, t, { dir: e, pose: v(i) ? "boca" : "maos", fala: v(i) ? 1 : 0, cara: v(i) ? "serio" : "surpresa", olhar: 0.8, inclina: 7, tomba: 5 })).join("");
  }, { tr: "desliza", som: [[0.2, "agua"], [1, "risada"]] }),
  V8(6, 16, "“É porque não temos pão.”", (t, d) => {
    const c = [540, 790, lerp(1.04, 1.12, t / d)];
    return noMar(c, t, "tarde", aBordo(t, [["filipe", -200, { pose: "barriga", cara: "triste", olhar: 0.6 }], ["pedro", -62, { pose: "despeja", cara: "triste", fala: 1, cima: -0.5, olhar: 0.4, mao: g(0, 26, 0.62, saco8, 180) }], ["andre", 74, { dir: -1, pose: "maos", cara: "triste", olhar: 0.6 }], ["joao", 200, { dir: -1, pose: "barriga", cara: "triste", olhar: 0.7 }]])) + cam(c, vezes(3, (i) => { const u = t * 0.9 - i * 0.25; return u > 0 && u < 1 ? `<circle cx="${430 + i * 14}" cy="${n1(960 + 170 * u * u)}" r="8" fill="#d99a4e"/>` : ""; }));
  }, { som: [[0.7, "trovao"]] }),
  V8(7, 17, "Percebendo isso, Jesus lhes disse:", (t, d) => {
    const h = d * 0.4, c = chaves(t, [[0, 700, 790, 1.2], [d, 560, 780, 1.04]]);
    return noMar(c, t, "tarde", aBordo(t, [["andre", -205, { pose: "boca", cara: [[0, "serio"], [h, "surpresa"]], olhar: [[0, 0.3], [h, 0.8]] }], ["tiago", -115, { pose: [[0, "boca"], [h, "peito"]], cara: [[0, "serio"], [h, "surpresa"]], olhar: [[0, -0.8], [h, 0.8]] }], ["pedro", -10, { pose: [[0, "boca"], [h, "maos"]], cara: [[0, "serio"], [h, "riso"]], olhar: [[0, -0.8], [h, 0.8]] }], ["jesus", 170, { dir: t < h * 0.8 ? 1 : -1, pose: [[0, "parado"], [h, "oferece"]], fala: [[0, 0], [h + 0.3, 1]], cara: [[0, "feliz"], [h, "serio"]], olhar: 0.7 }]]));
  }, { tr: "funde", musica: "sereno", som: [[0.3, "agua"]] }),
  V8(7, 17, "“Por que estais pensando que é por não terdes pão?", (t, d) => {
    const c = [540, 760, 1], l = [["andre", -205], ["tiago", -105], ["pedro", 0]];
    return noMar(c, t, "tarde", aBordo(t, [...l.map(([n, x], i) => [n, x, { pose: "maos", cara: "surpresa", olhar: [[0, -0.4], [0.5 + i * 0.2, 0.7]], cima: 0.6 }]), ["jesus", 172, { dir: -1, pose: [[0, "maos"], [d * 0.55, "peito"]], fala: 1, cara: "serio", olhar: 0.7, cima: 0.3 }]])) + cam(c, l.map(([n, x], i) => pensa(140 + i * 215, 470 - (i % 2) * 110, 0.85 * pop(t, 0.2 + i * 0.3, 0.3), g(0, 4, 1.7, pao(), S(t * 4 + i) * 12))).join(""));
  }, { som: [[0.4, "batida"], [0.8, "batida"]] }),
  V8(7, 17, "Ainda não percebeis nem compreendeis?", (t, d) => mar([540, 760, 1.25], t, { ceu: "tarde" }) + [["filipe", 190, 1390, 2.6, 1], ["joao", 890, 1390, 2.6, -1], ["pedro", 540, 1490, 3, 1]].map(([n, x, y, s, e], i) => ap(n, x, y, s, t, { dir: e, pose: i === 2 ? "coca" : "abre", cara: "surpresa", olhar: S(t * 3 + i) * 0.7, cima: 0.7, inclina: (i - 1) * 6 }) + pergunta(x, i === 2 ? 560 : 640, i === 2 ? 210 : 160, t, 0.2 + i * 0.25)).join(""), { som: [[0.3, "batida"], [0.9, "risada"]] }),
  V8(7, 17, "Ainda tendes o coração cego?", (t, d) => {
    const b = 1 + 0.05 * S(t * 6), u = t / d;
    return ret("#3a3560") + vezes(8, (i) => nuvem(-420 + i * 260 + S(t * 0.6 + i) * 30, 420 + (i % 3) * 330, 1.5, 0.35, "#5a5488")) + clarao(lerp(-200, 330, ease(u)), 800, 520, 0.9) + raios(lerp(-200, 330, ease(u)), 800, 560, t, 18, 0.35) + coracao(560, 790, 4.4 * b, t) + `<path d="M250 700 Q560 640 870 700 L872 830 Q560 770 248 830Z" fill="#f4ead2"/><path d="M250 742 Q560 682 870 742 M250 790 Q560 730 870 790" stroke="#d9c79a" stroke-width="7" fill="none"/>${g(872, 764, 1, `<path d="M0 -20 Q80 -90 120 -40 Q90 -4 6 0Z M0 4 Q90 14 ${n1(120 + S(t * 5) * 8)} 90 Q50 90 0 20Z" fill="#e6d8b4"/><circle r="26" fill="#f4ead2"/>`)}`;
  }, { tr: "funde", som: [[0.2, "sombra"]] }),
  V8(8, 18, "Tendo olhos, não vedes?", (t, d) => {
    const v = ((t - 0.35) / 0.9);
    return mar([540, 760, 1.25], t, { ceu: "tarde" }) + (v > 0 && v < 1 ? g(lerp(1060, 700, v), 980 - 420 * 4 * v * (1 - v) * 0.8, 1.9, vira(peixe(1, "#e0905a")), 50 - 100 * v) : "") + ap("pedro", 480, 1520, 3.7, t, { pose: [[0, "parado"], [0.5, "abre"]], cara: "surpresa", olhar: [[0, -0.8], [0.9, 0], [1.3, -0.8]], cima: 0.1 }) + ap("andre", 940, 1420, 2.6, t, { dir: -1, pose: "apontaAlto", cara: "surpresa", olhar: 0.2, cima: 0.7 });
  }, { tr: "desliza", som: [[0.4, "agua"], [1.1, "agua"]] }),
  V8(8, 18, "Tendo ouvidos, não ouvis?", (t, d) => {
    const v = Math.abs(S(t * 7));
    return mar([540, 760, 1.25], t, { ceu: "tarde" }) + ap("tiago", 420, 1510, 3.6, t, { pose: "ouvido", cara: [[0, "serio"], [d * 0.6, "surpresa"]], olhar: [[0, -0.7], [d * 0.6, 0.8]], inclina: 8 }) + g(860, 930 + S(t * 3) * 8, 1, `<path d="M-160 14 H1100" stroke="#7d5230" stroke-width="26" stroke-linecap="round"/>` + g(20, 6, 2.5, vira(gaivota(t, 0, { baixa: -18 })))) + [0, 1, 2].map((i) => `<path d="M${690 - i * 36} ${n1(730 - i * 22)} q${-20 - i * 8} ${40 + i * 14} 0 ${84 + i * 32}" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" opacity="${(v * (1 - i * 0.2)).toFixed(2)}"/>`).join("");
  }, { som: [[0.3, "passaros"], [1, "risada"]] }),
  V8(8, 18, "E não vos lembrais", (t, d) => {
    const u = ease((t - 0.45) / (d - 0.5)), c = [540, 780, 1.02];
    return noMar(c, t, "tarde", aBordo(t, [["andre", -205, { pose: "maos", cara: "surpresa", olhar: 0.5, cima: 0.9 }], ["pedro", -85, { pose: "coca", cara: "surpresa", olhar: 0.5, cima: 0.9 }], ["joao", 45, { pose: "maos", cara: "surpresa", olhar: 0.4, cima: 0.9 }], ["jesus", 180, { dir: -1, pose: "apontaAlto", fala: 1, cara: "feliz", olhar: 0.5, cima: 0.7 }]])) + g(540 * (1 - u), 460 * (1 - u) - 60 * u, u, sonho8(t, 1, colinas([540, 760, 1], t, "dia")));
  }, { som: [[0.5, "vento"]] }),
  V8(8, 19, "de quando parti cinco pães", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.14, t / d)], h = d * 0.45, u = sai((t - h) / 0.35);
    return colinas(c, t, "dia") + clarao(540, 700, 760, 0.6) + cam(c, vezes(8, (i) => g(-420 + i * 270, 1190 + (i % 2) * 40, 0.7, flor(t, i, ["#ff8fa6", "#fff1a0", "#b9a2ff"][i % 3]))) + P("jesus", 540, 1210, 2.4, t, { pose: [[0, "carrega"], [h, "parte1"]], cara: "feliz", cima: 0.4 }) + (t < h ? g(540, 985, 1.15, bandeja(cinco(1))) : g(540, 1130, 1.15, bandeja(g(0, 0, 1, [[-84, 0], [0, 0], [84, 0], [-42, -44]].map(([a, b], i) => g(a, b, 1, pao(), (sem(i) - 0.5) * 16)).join(""))))) + (u > 0 ? [-1, 1].map((l) => g(540 + l * lerp(20, 150, u), 850, 1.5, vira(pedaco(1), l), l * 14)).join("") : "")) + (u > 0 ? faiscas(540, 830, t, h, 18, 420) : "");
  }, { tr: "luz", som: [[0.8, "batida"]] }),
  V8(8, 19, "para cinco mil?", (t, d) => {
    const c = chaves(t, [[0, 540, 940, 2.2], [d * 0.8, 540, 760, 0.95]]);
    return colinas(c, t, "dia") + cam(c, `<path d="M-1200 640 Q540 520 2300 640 V2400 H-1200Z" fill="#7dbb5a"/>` + povo(t, 660, 1230, 12, 0.35, 1.1, { de: () => -900, ate: 2000, senta: 1, bracos: 1 }) + clarao(540, 1090, 300, 0.7) + P("jesus", 540, 1220, 1.6, t, { pose: "abre", cara: "riso" })) + letreiro("5.000", 540, 340, 200, t, 0.35, "#fff", 0.06, 0.52);
  }, { som: [[0.2, "vento"], [0.5, "estouro"]] }),
  V8(9, 19, "Quantos cestos cheios de pedaços recolhestes?”", (t, d) => {
    const c = chaves(t, [[0, 640, 780, 1.16], [d, 540, 780, 1.02]]);
    return noMar(c, t, "tarde", aBordo(t, [["andre", -205, { pose: "conta", cara: "serio", olhar: 0.3, cima: 0.7 }], ["pedro", -85, { pose: "conta", cara: "surpresa", olhar: 0.4, cima: 0.8 }], ["joao", 45, { pose: "maos", cara: "serio", olhar: 0.2, cima: 0.8 }], ["jesus", 180, { dir: -1, pose: "oferece", fala: 1, cara: "feliz", olhar: 0.7 }]])) + cam(c, vezes(3, (i) => g(190 + i * 190, 455 - (i % 2) * 50 + S(t * 4 + i) * 12, 0.75 * pop(t, 0.3 + i * 0.35, 0.3), cesto("", 1.1))));
  }, { tr: "funde", som: [[0.5, "batida"], [1.2, "batida"]] }),
  V8(9, 19, "Eles responderam: “Doze.”", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1.25], [d, 540, 790, 0.98]]), l = [...vezesL(3, (i) => [270 + i * 270, DEITADO ? 900 : 1010]), ...vezesL(4, (i) => [135 + i * 270, DEITADO ? 990 : 1130]), ...vezesL(5, (i) => [90 + i * 225, DEITADO ? 1080 : 1255])], q = (i) => 0.05 + i * (d * 0.6) / 12;
    return colinas(c, t, "dia") + cam(c, ap("andre", 340, DEITADO ? 860 : 960, 1.9, t, { pose: [[0, "conta"], [d * 0.68, "alegria"]], cara: [[0, "surpresa"], [d * 0.68, "riso"]], cima: -0.3 }) + ap("pedro", 740, DEITADO ? 860 : 960, 1.95, t, { dir: -1, pose: [[0, "maos"], [d * 0.68, "alegria"]], cara: "riso", cima: -0.2 }) + l.map(([x, y], i) => { const v = cl((t - q(i)) / 0.18); return t < q(i) ? "" : g(x, y - 420 * (1 - v * v), 0.78, cheio(t, i)); }).join(""));
  }, { tr: "luz", som: [[0.2, "batida"], [0.7, "batida"], [1.2, "batida"]] }),
  V8(10, 20, "“E quando parti sete pães", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.14, t / d)], h = d * 0.45, u = sai((t - h) / 0.35);
    return ermo(c, t, "ouro") + clarao(540, 700, 760, 0.6) + cam(c, P("jesus", 540, 1210, 2.4, t, { pose: [[0, "carrega"], [h, "parte1"]], cara: "feliz", cima: 0.4 }) + (t < h ? g(540, 985, 1.15, bandeja(sete(1))) : g(540, 1130, 1.15, bandeja(sete(1, 6)))) + (u > 0 ? [-1, 1].map((l) => g(540 + l * lerp(20, 150, u), 850, 1.5, vira(pedaco(1), l), l * 14)).join("") : "")) + (u > 0 ? faiscas(540, 830, t, h, 18, 420) : "");
  }, { tr: "luz", som: [[0.8, "batida"]] }),
  V8(10, 20, "para quatro mil,", (t, d) => {
    const c = chaves(t, [[0, 540, 940, 2.2], [d * 0.8, 540, 760, 0.95]]);
    return ermo(c, t, "ouro") + cam(c, `<path d="M-1200 640 Q540 520 2300 640 V2400 H-1200Z" fill="#eebf78"/>` + povo(t, 660, 1230, 12, 0.35, 1.1, { de: () => -900, ate: 2000, senta: 1, bracos: 1 }) + clarao(540, 1090, 300, 0.7) + P("jesus", 540, 1220, 1.6, t, { pose: "abre", cara: "riso" })) + letreiro("4.000", 540, 340, 200, t, 0.35, "#fff", 0.06, 0.52);
  }, { som: [[0.2, "vento"], [0.5, "estouro"]] }),
  V8(10, 20, "quantos cestos de pedaços recolhestes?”", (t, d) => {
    return mar([560, 760, 1.25], t, { ceu: "tarde" }) + clarao(730, 760, 620, 0.5) + ap("pedro", 215, 1460, 2.8, t, { pose: "conta", cara: "surpresa", olhar: 0.5, cima: 0.8 }) + P("jesus", 710, 1500, 3.3, t, { dir: -1, pose: [[0, "maos"], [0.8, "peito"]], fala: 1, cara: "feliz", olhar: 0.7 }) + vezes(3, (i) => g(130 + i * 170, 600 - (i % 2) * 70 + S(t * 4 + i) * 12, 0.55 * pop(t, 0.3 + i * 0.3, 0.3), cestao("")));
  }, { tr: "funde", som: [[0.5, "batida"], [1.1, "batida"]] }),
  V8(10, 20, "Eles responderam: “Sete.”", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1.25], [d, 540, 800, 1]]), l = [[260, 1080], [540, 1080], [820, 1080], [130, 1250], [400, 1250], [680, 1250], [950, 1250]], q = (i) => 0.05 + i * (d * 0.6) / 7;
    return ermo(c, t, "ouro") + cam(c, ap("joao", 330, 1010, 2, t, { pose: [[0, "conta"], [d * 0.68, "alegria"]], cara: "riso", cima: -0.3 }) + ap("tiago", 760, 1010, 2, t, { dir: -1, pose: [[0, "maos"], [d * 0.68, "alegria"]], cara: "riso", cima: -0.2 }) + l.map(([x, y], i) => { const v = cl((t - q(i)) / 0.2); return t < q(i) ? "" : g(x, y - 460 * (1 - v * v), 1.08, deSobras(i * 9)) + poeirao(x, y, t, q(i) + 0.2, 5, 0.6); }).join(""));
  }, { tr: "luz", som: [[0.3, "batida"], [0.8, "batida"], [1.2, "batida"]] }),
  V8(11, 21, "E Jesus lhes dizia:", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1.02], [d, 660, 790, 1.2]]);
    return noMar(c, t, "ouro", aBordo(t, [["filipe", -205, { pose: "peito", cara: "surpresa", olhar: 0.7 }], ["pedro", -90, { pose: "carrega", cara: "surpresa", olhar: 0.7, mao: g(-56, 4, 0.9, pao()) }], ["andre", 34, { pose: "maos", cara: "surpresa", olhar: 0.7 }], ["jesus", 182, { dir: -1, pose: [[0, "acena"], [d * 0.6, "peito"]], fala: [[0, 0], [0.4, 1]], cara: "feliz", olhar: 0.7 }]]));
  }, { tr: "funde", som: [[0.2, "agua"]] }),
  V8(11, 21, "“Como é que ainda não entendeis?”", (t, d) => {
    const h = d * 0.5;
    return mar([540, 760, 1.25], t, { ceu: "ouro" }) + [["andre", 180, 1410, 2.7, 1], ["joao", 900, 1410, 2.7, -1]].map(([n, x, y, s, e], i) => ap(n, x, y, s, t, { dir: e, pose: "maos", cara: "surpresa", olhar: 0.7, cima: [[0, -0.5], [h, 0.2]], inclina: 6 })).join("") + ap("pedro", 540, 1500, 3.1, t, { pose: [[0, "carrega"], [h, "coca"]], cara: "surpresa", olhar: [[0, 0], [h, -0.7], [h + 0.5, 0.7]], cima: [[0, -0.8], [h, 0.3]] }) + (t < h ? g(540, 1130, 2, pao(), S(t * 4) * 5) : pergunta(690, 560, 170, t, h)) + (() => { const v = (t - h - 0.1) / 0.8; return v > 0 && v < 1 ? g(230 + 620 * v, 1050 - 520 * 4 * v * (1 - v) * 0.9, 1.6, peixe(1, "#7fa8c9"), -50 + 100 * v) : ""; })();
  }, { som: [[1.2, "risada"]] }),
];
