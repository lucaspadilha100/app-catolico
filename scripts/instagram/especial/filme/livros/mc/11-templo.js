// inclui: 11-pecas.js
// a feira no pátio: bancas, gaiolas e bichos ao fundo
const feira = (c, t, n = "dia", o = {}) => atrio(c, t, n, { meio: o.vazio ? "" : cam(c, [[-380, "#d9583c"], [-60, "#3f8fb0"], [1130, "#e0a63a"], [1440, "#5f9a6a"]].map(([x, cor], i) => g(x, 1100, 0.95, `<path d="M-120 0 V-280 M120 0 V-280" stroke="#7d5230" stroke-width="14"/><rect x="-128" y="-90" width="256" height="92" rx="10" fill="#a56d3f"/>${vezes(5, (j) => `<circle cx="${-90 + j * 45}" cy="${-102 - (j % 2) * 10}" r="20" fill="${["#c98a4a", "#e8d3a0", "#b5653f"][(i + j) % 3]}"/>`)}<path d="M-150 -256 Q0 -${n1(330 + S(t * 2 + i) * 6)} 150 -256 V-226 H-150Z" fill="${cor}"/>${vezes(6, (j) => `<path d="M${-150 + j * 50} -228 a25 25 0 0 0 50 0Z" fill="${j % 2 ? "#fff3da" : cor}"/>`)}`)).join(""), 0.85) });
const moedas = (x, y, t, ini, n = 16, forca = 420) => { const u = t - ini; return u <= 0 ? "" : vezes(n, (i) => { const a = PI * (1.1 + 0.8 * (i / (n - 1))), v = 0.6 + sem(i) * 0.7, px = x + C(a) * forca * v * u * 1.5, cai = y + S(a) * forca * 1.7 * v * u + 1150 * u * u, ch = 1200 + sem(i + 3) * 80; return moeda11(cai > ch ? x + C(a) * forca * v * Math.min(u, 0.95) * 1.5 : px, Math.min(cai, ch), 0.95, cai > ch ? 0 : t * 500 + i * 40); }); };
const voam = (x, y, t, ini, n = 7, k = 0) => { const v = t - ini; return v <= 0 ? "" : vezes(n, (i) => { const l = i % 2 ? 1 : -1; return g(x + l * (30 + (120 + sem(i + k) * 260) * v), y - v * (240 + sem(i + 3 + k) * 260) + S(t * 5 + i) * 12, 0.85 + sem(i) * 0.3, `<g transform="scale(${l} 1)">${ave(t, "#fff", i)}</g>`); }); };
const escada = `<path d="M-230 -22 H230 M-230 22 H230 ${vezes(7, (i) => `M${-190 + i * 63} -22 V22 `)}" stroke="#8a5a2e" stroke-width="15" stroke-linecap="round"/>`;
const jarrao = (cor = "#c9663f") => `<path d="M-34 -190 H34 V-160 Q96 -120 84 -46 Q70 8 0 8 Q-70 8 -84 -46 Q-96 -120 -34 -160Z" fill="${cor}"/><path d="M-84 -76 Q0 -52 86 -76" stroke="#fff" stroke-opacity=".55" stroke-width="11" fill="none"/><path d="M-36 -176 Q-92 -160 -80 -112 M36 -176 Q92 -160 80 -112" stroke="${cor}" stroke-width="15" fill="none"/>`;
const silhueta = (cor, c, k) => `<filter id="s11${k}" x="-40%" y="-40%" width="180%" height="180%"><feFlood flood-color="${cor}"/><feComposite in2="SourceAlpha" operator="in"/></filter><g filter="url(#s11${k})">${c}</g>`;
const oramos = (t, l) => l.map(([n, x, y, s], i) => P(n, x, y, s, t, { dir: x < 540 ? 1 : -1, pose: "ora", cara: "reza", cima: 0.4, k: i * 2.1 })).join("");
const NACOES = [["mulher2", {}], ["idoso", {}], ["homem2", { tunica: "#e8973f", manto: "#3a7f8f" }], ["mulher", { tunica: "#c94f6a", manto: "#f0c04a", veu: "#f0c04a", pele: 3 }], ["homem", { tunica: "#3f8f6a", manto: "#e8d0a0", pele: 4, cabelo: "#17100a", turbante: "#e0a63a" }], ["mulher2", { tunica: "#7a5aa0", manto: "#d9a94a", pele: 1, cabelo: "#3b2412" }], ["idosa", {}]];
const nacao = (i, x, y, s, t, o = {}) => P(NACOES[i][0], x, y, s, t, { k: i * 1.9 + 1, ...o, roupa: NACOES[i][1] });
const roda11 = (t, cx, cy, rx, n, s) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * PI + t * 0.5, x = cx + C(a) * rx, y = cy + S(a) * rx * 0.17; return [y, nacao(i % 7, x, y, s * (1 + 0.14 * S(a)), t, { pose: "abre", cara: "riso", olhar: -C(a) * 0.5 })]; }).sort((a, b) => a[0] - b[0]).map((q) => q[1]).join("");

const planos = [
  V11(15, 15, "Chegaram a Jerusalém.", (t, d) => {
    const u = t / d, c = chaves(t, [[0, 540, 640, 1.06], [d, 540, 790, 1.04]]);
    return porta(c, t, "dia") + cam(c, P("mulher", lerp(1150, 900, u), 1150, 1.6, t, { dir: -1, anda: "anda", pose: "carrega", cara: "feliz", olhar: 0.6 }) + g(lerp(1390, 1120, u), 1160, 1.2, vira(burrico(t, { anda: 1, mantas: ["#a87f4a"] }))) + emFila(t, lerp(200, 330, u), 1190, 1.75, ["pedro", "joao", "andre", "mateus", "simao"], 135) + P("jesus", lerp(280, 430, u), 1215, 2.1, t, { anda: "anda", cara: "feliz", olhar: 0.6 }));
  }, { tr: "luz", musica: "caminho", som: [[0.2, "passos"]] }),
  V11(15, 15, "Jesus entrou no Templo", (t, d) => {
    const c = chaves(t, [[0, 460, 800, 1.1], [d, 600, 790, 1]]), h = d * 0.5;
    return feira(c, t) + cam(c, g(760, 1200, 1.3, mesaCambio(0)) + cambista(760, 1105, 1.55, t, { pose: "conta", fala: 1, cara: "riso", olhar: -0.5 }) + g(1010, 1210, 1.25, gaiola(t, 1)) + P("homem2", 1130, 1230, 1.9, t, { dir: -1, pose: "oferece", fala: 1, cara: "feliz", olhar: 0.6 }) + g(540, 1290, 1.15, ovelha(t)) + clarao(240, 880, 440, 0.6) + P("jesus", lerp(60, 260, sai(t / h)), 1235, 2.45, t, { anda: t < h ? "anda" : 0, pose: t < h ? undefined : "maos", cara: [[0, "feliz"], [h, "serio"]], olhar: [[0, 0.4], [h + 0.2, 0.8]] }));
  }, { som: [[0.3, "passos"], [0.9, "batida"]] }),
  V11(15, 15, "e começou a expulsar os que vendiam e compravam ali.", (t, d) => {
    const c = [540, 800, lerp(1.08, 1, t / d)], x = 560 + t * 210;
    return feira(c, t) + cam(c, clarao(230, 880, 520, 0.7) + pombeiro(x + 440, 1190, 1.95, t, { anda: "corre", pose: "carrega", cara: "surpresa", olhar: 0.4 }) + g(x + 450, 1010, 0.85, gaiola(t, 1)) + P("homem2", x + 210, 1220, 2, t, { anda: "corre", cara: "surpresa", olhar: 0.6 }) + cambista(x, 1215, 2.05, t, { anda: "corre", pose: "carrega", cara: "surpresa", olhar: -0.6 }) + g(x + 6, 1035, 0.95, saco(1)) + [0, 1, 2].map((i) => g(480 + ((t * 330 + i * 260) % 1100), 1290 + (i % 2) * 20 - Math.abs(S(t * 8 + i)) * 46, 1.1, ovelha(t * 3, i))).join("") + P("jesus", 220, 1230, 2.5, t, { pose: [[0, "maos"], [0.25, "aponta"]], fala: 1, cara: "serio", olhar: 0.7 }));
  }, { musica: "tenso", som: [[0.2, "passos"], [0.9, "passos"], [1.6, "batida"]] }),
  V11(15, 15, "Derrubou as mesas dos cambistas", (t, d) => {
    const h = 0.55, u = ease((t - h) / 0.45), c = chaves(t, [[0, 480, 820, 1.06], [d, 600, 820, 1.1]]);
    return feira(c, t) + cam(c, cambista(lerp(860, 1040, u), 1190, 1.95, t, { dir: -1, anda: u > 0.1 && u < 0.95 ? "corre" : 0, pose: u > 0.05 ? "cobre" : "maos", cara: [[0, "riso"], [h, "surpresa"]], olhar: 0.6 }) + g(690, 1230, 1.75, tombaMesa(u)) + clarao(260, 880, 460, 0.6) + P("jesus", 270, 1240, 2.45, t, { pose: [[0, "maos"], [h - 0.25, "puxa"], [h + 0.5, "estende"]], cara: "serio", olhar: 0.7, tomba: 7 * S(cl((t - h + 0.25) / 0.7) * PI) }) + moedas(800, 960, t, h + 0.1, 20, 430));
  }, { som: [[0.6, "batida"], [0.95, "batida"]] }),
  V11(15, 15, "e as cadeiras dos que vendiam pombas,", (t, d) => {
    const h = 0.5, u = ease((t - h) / 0.4), c = chaves(t, [[0, 540, 840, 1.12], [d, 540, 760, 1]]);
    return feira(c, t) + cam(c, clarao(540, 700, 640 * u, 0.6) + pombeiro(1010, 1200, 1.95, t, { dir: -1, pose: [[0, "maos"], [h, "ombros"]], cara: "surpresa", olhar: 0.6, cima: [[h, 0], [h + 0.4, 0.9]] }) + g(650, 1235, 1.75, vira(banco(96 * u))) + g(790, 1240, 1.25, gaiola(t, 0, u > 0.4)) + g(925, 1270, 1.15, gaiola(t, 0, u > 0.4)) + voam(840, 1060, t, h + 0.12, 9) + P("jesus", 170, 1240, 2.4, t, { pose: [[0, "puxa"], [h + 0.3, "ergue"]], cara: [[0, "serio"], [h + 0.5, "feliz"]], olhar: 0.6, cima: [[h, 0], [h + 0.5, 0.8]] }) + P("menina2", 1230, 1290, 2, t, { dir: -1, pose: "alegria", cara: "riso", cima: 0.8, olhar: 0.5 }));
  }, { som: [[0.55, "batida"], [0.8, "passaros"], [1.4, "risada"]] }),
  V11(16, 16, "e não deixava ninguém", (t, d) => {
    const u = sai(t / 0.55), c = [540, 800, 1.1], fre = t > 0.5 ? S(t * 16) * 5 * Math.exp(-(t - 0.5) * 2) : 0;
    return feira(c, t, "dia", { vazio: 1 }) + cam(c, clarao(300, 880, 460, 0.6) + P("jesus", 300, 1235, 2.5, t, { pose: [[0, "maos"], [0.3, "pare"]], cara: "serio", olhar: 0.7 }) + P("homem", lerp(1500, 830, u), 1235, 2.2, t, { dir: -1, anda: u < 0.96 ? "corre" : 0, pose: "ergue", cara: [[0, "feliz"], [0.45, "surpresa"]], olhar: 0.7, tomba: fre }) + g(lerp(1500, 830, u) - fre * 8, 590 + (u < 0.96 ? S(t * 15) * 8 : 0), 1.05, jarrao(), -fre * 1.4));
  }, { tr: "funde", som: [[0.1, "passos"], [0.5, "batida"]] }),
  V11(16, 16, "carregar nenhum objeto através do Templo.", (t, d) => {
    const c = chaves(t, [[0, 620, 800, 1.08], [d, 500, 790, 1]]), x = lerp(560, 1010, t / d);
    return feira(c, t, "dia", { vazio: 1 }) + cam(c, P("homem2", x + 330, 1190, 1.9, t, { anda: "anda", pose: "ergue", cara: "triste", olhar: 0.4 }) + g(x + 330, 625 + S(t * 8) * 6, 0.95, escada, S(t * 4) * 3) + P("homem", x, 1225, 2.1, t, { anda: "anda", pose: "ergue", cara: "surpresa", olhar: -0.6 }) + g(x, 605 + S(t * 8.5) * 7, 1, jarrao()) + g(x - 210, 1285, 1.1, ovelha(t * 2)) + g(x - 205, 1190, 0.75, saco(1, "#c9a062")) + clarao(150, 880, 460, 0.6) + P("jesus", 150, 1230, 2.4, t, { pose: "aponta", cara: "serio", olhar: 0.7 }));
  }, { som: [[0.3, "passos"], [1.2, "risada"]] }),
  V11(17, 17, "E os ensinava, dizendo:", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.16], [d, 540, 780, 1]]);
    return atrio(c, t, "ouro") + cam(c, povo(t, 1050, 1090, 2, 0.8, 0.95, { ...LADOS, senta: 1 }) + clarao(540, 820, 560, 0.8) + g(540, 1235, 1.4, pedra()) + P("jesus", 540, 1110, 2.2, t, { pose: "prega", fala: 1, cara: "feliz", olhar: S(t * 2.6) * 0.7 }) + [["menino", 180, 1290, 1], ["mulher", 330, 1270, 1], ["idoso", 770, 1270, -1], ["menina2", 920, 1290, -1]].map(([n, x, y, e], i) => P(n, x, y, TIPOS[n].crianca ? 2.1 : 1.75, t, { dir: e, ajoelha: 1, pose: i % 2 ? "maos" : "peito", cara: i % 2 ? "feliz" : "riso", olhar: 0.7, cima: 0.7, k: i * 2 })).join("") + g(1080, 1240, 1.1, pomba(t)) + g(20, 1240, 1.1, vira(pomba(t, 2))));
  }, { tr: "funde", musica: "sereno", som: [[0.3, "passaros"]] }),
  V11(17, 17, "“Não está escrito:", (t, d) => {
    const u = sai(t / 0.7), c = [540, 790, lerp(1.04, 1.12, t / d)];
    return atrio(c, t, "ouro") + clarao(540, 900, 700, 0.8) + cam(c, P("jesus", 540, 1290, 2.9, t, { pose: "oferece", fala: 1, cara: "feliz", cima: [[0, -0.6], [0.8, 0]], olhar: 0 }) + g(560, 1095, 1.35, rolo(t * 1.5, 1, lerp(0.15, 1, u), 6)));
  }, { som: [[0.2, "vento"]] }),
  V11(17, 17, "‘A minha casa será chamada", (t, d) => {
    const u = ease(t / d), c = [540, lerp(860, 740, u), lerp(1.12, 1.02, u)];
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 560, 900 * u + 200, 1) + raios(540, 560, 1500 * u, t, 32, 0.6) + cam(c, vezes(7, (i) => nuvem(-560 + i * 330, 1020 + (i % 2) * 40, 1.8, 1, "#fff6dc")) + g(540, 1150, 2.35, fachada(1, "dia")) + vezes(9, (i) => nuvem(-640 + i * 290 + S(t * 0.6 + i) * 16, 1180 + (i % 2) * 46, 1.7, 1, i % 3 ? "#fff6dc" : "#ffeab8"))) + bando(200 + t * 180, 330, t, 5, "#fff");
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  V11(17, 17, "casa de oração", (t, d) => {
    const c = [540, 800, lerp(1.12, 1.02, t / d)];
    return galeria(c, t, "ouro") + cam(c, vezes(5, (i) => { const u = (t * 0.35 + i / 5) % 1; return `<circle cx="${n1(540 + S(u * 6 + i) * 60)}" cy="${n1(1010 - 640 * u)}" r="${n1(24 + 60 * u)}" fill="#fff" opacity="${(0.42 * (1 - u)).toFixed(2)}"/>`; }) + `<path d="M470 1150 L500 1050 H580 L610 1150Z" fill="${OURO}"/><path d="M480 1050 Q540 1090 600 1050 Q590 1010 540 1010 Q490 1010 480 1050Z" fill="#d9a03a"/>` + oramos(t, [["idoso", 90, 1200, 1.95], ["mulher", 300, 1230, 2.05], ["homem2", 780, 1230, 2.05], ["idosa", 990, 1200, 1.95]]) + P("menino2", 440, 1290, 2.1, t, { pose: "ora", cara: [[0, "reza"], [0.8, "feliz"], [1.2, "reza"]], olhar: 0.7, k: 9 }) + P("menina", 650, 1290, 2.1, t, { dir: -1, pose: "ora", cara: "reza", k: 11 }));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  V11(17, 17, "para todas as nações’?", (t, d) => {
    const c = [540, 780, lerp(1.1, 1, t / d)];
    return atrio(c, t, "ouro") + clarao(540, 700, 900, 0.8) + raios(540, 640, 1200, t, 26, 0.4) + cam(c, povo(t, 1050, 1090, 2, 0.8, 0.95, { ...LADOS, bracos: 1, pula: 12 }) + roda11(t, 540, 1220, 430, 8, 1.65) + vezes(3, (i) => g(330 + i * 210, 430 + S(t * 3 + i) * 20, 0.8, ave(t, "#fff", i))));
  }, { som: [[0.2, "coro"], [0.7, "risada"]] }),
  V11(17, 17, "Mas vós fizestes dela", (t, d) => {
    const c = chaves(t, [[0, 420, 790, 1.14], [d, 620, 800, 1.06]]);
    return feira(c, t, "tarde") + cam(c, clarao(330, 860, 460, 0.6) + g(800, 1235, 1.5, mesaCaida()) + moedas(860, 1000, 3, 0, 14, 260) + g(1090, 1250, 1.2, saco(1.1)) + cambista(1080, 1180, 1.8, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.7, cima: -0.4 }) + P("jesus", 330, 1235, 2.5, t, { pose: [[0, "maos"], [0.3, "estende"]], fala: 1, cara: "serio", olhar: 0.7 }));
  }, { tr: "funde", musica: "tenso", som: [[0.4, "batida"]] }),
  V11(17, 17, "um covil de ladrões.”", (t, d) => {
    const c = [540, 790, lerp(1, 1.12, t / d)], olhos = [[330, 760, 0], [700, 700, 1.3], [820, 880, 2.2]];
    return ret("#1d1728") + cam(c, `<rect x="-900" y="1120" width="2900" height="1300" fill="#2a2136"/>` + clarao(540, 1040, 520 + 30 * S(t * 9), 0.85) + olhos.map(([x, y, k]) => ((t + k) % 1.9 < 0.14 ? "" : `<ellipse cx="${n1(x - 24 + S(t * 2 + k) * 8)}" cy="${y}" rx="13" ry="17" fill="#ffe9ae"/><ellipse cx="${n1(x + 24 + S(t * 2 + k) * 8)}" cy="${y}" rx="13" ry="17" fill="#ffe9ae"/><circle cx="${n1(x - 22 + S(t * 2 + k) * 13)}" cy="${y + 2}" r="7" fill="#1d1728"/><circle cx="${n1(x + 26 + S(t * 2 + k) * 13)}" cy="${y + 2}" r="7" fill="#1d1728"/>`)).join("") + g(380, 1190, 1.5, saco()) + g(690, 1195, 1.7, saco(1, "#8f6a3f")) + g(540, 1215, 1.5, `<path d="M-90 20 V-60 H90 V20Z" fill="#9a6538"/><path d="M-96 -60 Q0 -110 96 -60Z" fill="#b5763f"/><rect x="-16" y="-66" width="32" height="36" rx="7" fill="${OURO}"/>`) + vezes(10, (i) => moeda11(250 + i * 64, 1235 + (i % 3) * 16, 0.95)) + g(540, 1090, 1.1, chama(t)) + caverna + g(lerp(1150, 660, sai((t - 0.3) / 0.8)), 1290, 1.1, rato(t)));
  }, { som: [[0.2, "sombra"], [0.9, "batida"]] }),
  V11(18, 18, "Os chefes dos sacerdotes e os escribas ouviram isso", (t, d) => {
    const c = chaves(t, [[0, 760, 800, 1.12], [d, 430, 800, 1.06]]), v = (i) => sai((t - 0.35 - i * 0.3) / 0.45);
    return galeria(c, t, "tarde") + cam(c, [[0, 90, -1], [3, 540, 1], [1, 990, 1]].map(([i, x, e], j) => chefe(i, x + e * lerp(30, 175, v(j)), 1190 + (j === 1 ? 14 : 0), 2.1, t, { dir: -e, pose: j === 1 ? "queixo" : "ouvido", cara: [[0, "serio"], [0.8 + j * 0.3, "surpresa"]], olhar: 0.6, mao: "" }) + colunaT(x, 1235, 940, 1.35, "tarde")).join(""));
  }, { tr: "desliza", som: [[0.4, "passos"], [1.6, "sombra"]] }),
  V11(18, 18, "e procuravam um modo de matá-lo;", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.12, t / d)], gente = (o) => [[0, 330, 1], [4, 545, 1], [1, 760, -1]].map(([i, x, e], j) => chefe(i, x, 1210 + (j === 1 ? -20 : 0), 2, t, { dir: e, pose: j === 1 ? "queixo" : "cochicha", fala: Math.floor(t * 1.6) % 2 === (j === 0 ? 0 : 1) && j !== 1 ? 1 : 0, cara: "serio", olhar: 0.7, tomba: j === 1 ? 0 : 6, ...o })).join("");
    return ret("#3a3150") + cam(c, `<rect x="-900" y="-300" width="2900" height="1430" fill="#51456c"/>${vezes(24, (i) => `<rect x="${-560 + (i % 6) * 380 + (Math.floor(i / 6) % 2) * 170}" y="${180 + Math.floor(i / 6) * 230}" width="250" height="96" rx="16" fill="#fff" opacity=".035"/>`)}<rect x="-900" y="1120" width="2900" height="1300" fill="#3f3557"/>` + clarao(540, 1100, 900, 0.5) + `<g transform="translate(540 1120) scale(1.45) translate(-545 -1190)" opacity=".5">${silhueta("#1f1932", gente({}), "a")}</g>` + gente({}) + g(545, 1330, 1.7, lamparina(t)));
  }, { som: [[0.3, "sombra"]] }),
  V11(18, 18, "pois tinham medo dele,", (t, d) => {
    const c = [540, 790, lerp(1.05, 1.15, t / d)], x = lerp(1000, 850, t / d);
    return atrio(c, t, "tarde") + cam(c, clarao(x, 850, 420, 0.8) + P("jesus", x, 1150, 1.75, t, { dir: -1, anda: "anda", cara: "feliz", olhar: 0.4 }) + [[3, 330, 1250, 0.4], [0, 130, 1230, 0]].map(([i, a, y, q]) => chefe(i, a + S(t * 34 + i) * 2.5, y, 2.35, t, { pose: i ? "carrega" : "cobre8", cara: "surpresa", olhar: 0.8, tomba: -6 })).join("") + [[430, 640], [40, 640]].map(([a, y], i) => `<path d="M${a} ${n1(y + ((t * 90 + i * 40) % 110))} q16 26 0 36 q-16 -10 0 -36Z" fill="#9fdcf7"/>`).join(""));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  V11(18, 18, "porque todo o povo se admirava do seu ensinamento.", (t, d) => {
    const c = chaves(t, [[0, 300, 820, 1.2], [d * 0.5, 760, 820, 1.2], [d, 540, 780, 0.98]]);
    return atrio(c, t, "ouro") + cam(c, povo(t, 1020, 1090, 3, 0.8, 1.05, { ...LADOS, boca: "a", cada: (j) => ({ boca: "a", olhar: 0, bracos: (j % 4) === 0, pula: 6 }) }) + clarao(540, 820, 620, 0.9) + g(540, 1220, 1.3, pedra()) + P("jesus", 540, 1105, 2.15, t, { pose: "prega", fala: 1, cara: "riso", olhar: S(t * 2.5) * 0.7 }) + [["homem2", 110, 1240, 1], ["mulher2", 300, 1275, 1], ["idosa", 780, 1275, -1], ["homem", 970, 1240, -1]].map(([n, x, y, e], i) => P(n, x, y, 1.95, t, { dir: e, pose: ["grita", "peito", "maos", "peito"][i], cara: "surpresa", olhar: 0.7, cima: 0.5, k: i * 2 })).join("") + P("menino", 1190, 1290, 2, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6 }));
  }, { musica: "sereno", som: [[0.4, "risada"]] }),
  V11(19, 19, "Ao cair da tarde, Jesus e os discípulos saíram da cidade.", (t, d) => {
    const u = t / d, c = [540, 780, lerp(1.12, 0.98, u)];
    return porta(c, t, "tarde", { luz: 1, luzPorta: 0.8 }) + multiplica("#7a5a8a", 0.35 * u) + cam(c, [["tiago", 170, 60], ["andre", 910, 60], ["pedro", 330, 130], ["joao", 750, 130]].map(([n, x, y], i) => ap(n, lerp(lerp(540, x, 0.4), x, u), lerp(1090, 1120 + y, u), lerp(1.2, 1.75, u), t, { anda: "anda", cara: "feliz", olhar: x < 540 ? -0.3 : 0.3 })).join("") + clarao(540, 900, 420, 0.7) + P("jesus", 540, lerp(1120, 1260, u), lerp(1.35, 2.15, u), t, { anda: "anda", cara: "feliz", olhar: 0 })) + bando(850 - 420 * u, 360, t, 5, "#5a3b3a");
  }, { tr: "funde", musica: "noite", som: [[0.3, "passos"], [1.3, "passos"]] }),
];
const rato = (t) => `<path d="M46 -14 Q${n1(90 + S(t * 8) * 8)} -30 110 -4" stroke="#c98f8a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-60 -10 Q-40 -52 10 -48 Q56 -44 54 -6 Q0 6 -60 -10Z" fill="#8a7d92"/><circle cx="-18" cy="-46" r="15" fill="#a898b0"/><circle cx="-38" cy="-24" r="5" fill="#1d1728"/><circle cx="-62" cy="-12" r="6" fill="#e59a9a"/><path d="M-30 -4 V6 M26 -4 V6" stroke="#c98f8a" stroke-width="7" stroke-linecap="round"/>`;
POSES.cobre8 = () => ({ d: [26, -212], e: [-62, -88] });
