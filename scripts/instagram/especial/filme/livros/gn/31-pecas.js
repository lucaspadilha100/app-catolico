// inclui: 30-pecas.js
// Gênesis 31: a volta para Canaã, a perseguição e a aliança em Galaad
const V31 = planosG(31), f31 = (v, t, d, o = {}) => V31(v, "", t, d, o);
const cz31 = (t, d, o) => o.c ?? zumG(t, d, o.z0 ?? 1.02, o.z1 ?? 1.12, o.x ?? 540, o.y ?? xG(860, 930));
const PED31 = xG([[40, 1230, 0.7], [250, 1196, 0.45], [980, 1210, 0.75], [860, 1380, 0.9], [120, 1400, 1]], [[-400, 1230, 0.9], [-170, 1200, 0.5], [90, 1360, 0.8], [980, 1200, 0.55], [1240, 1250, 0.9], [1470, 1205, 0.7]]);
// o monte de Galaad: serras altas com mata, o chão de pedra e capim
const galaad31 = (t, d, meio, o = {}) => { const c = cz31(t, d, o), h = o.h ?? 0.45, q = o.v ?? 0; return cam(c, ceuG(h, 1000), 0.05) + (o.estr ? cam(c, estrelasG(t, o.estr, 130), 0.07) : "") + (o.lua ? cam(c, luaG(...o.lua, 60, t), 0.09) : "") + (o.sol ? cam(c, solG(...o.sol, 68, t), 0.1) : "") + cam(c, nuvensG(t, h, [[-340, 320, 0.9, 12], [260, 260, 0.7, 9], [860, 330, 1, 13]]), 0.15)
  + cam(c, montanhasG(1010, [[-460 + q * 90, 420, 330], [120 + q * 60, 380, 250], [700 - q * 80, 460, 390], [1300, 420, 300]], ["#9fb39a", "#7f967e", "#e8efe0"]), 0.28)
  + cam(c, `<path d="M-1500 1300 V990 Q-1000 850 -480 960 Q-60 830 420 950 Q900 820 1300 940 Q1800 850 2600 960 V1300Z" fill="#8aa56f"/>${vezes(30, (i) => { const x = -900 + i * 92 + sem(i) * 40; return `<ellipse cx="${n1(x)}" cy="${n1(968 + sem(i + 3) * 50)}" rx="${n1(26 + sem(i + 1) * 16)}" ry="${n1(20 + sem(i + 2) * 12)}" fill="${["#5f8350", "#6f9359", "#547648"][i % 3]}"/>`; })}`, 0.5) + (o.fundo ? cam(c, o.fundo, 0.8) : "")
  + cam(c, `<path d="M-1500 2600 V1140 Q-300 1096 540 1132 T2600 1120 V2600Z" fill="#b5a676"/><path d="M-1500 2600 V1270 Q-200 1226 540 1266 T2600 1250 V2600Z" fill="#a39467"/>${vezes(16, (i) => `<path d="M${n1(-620 + i * 150)} ${n1(1170 + sem(i) * 120)} q12 -34 20 0 q10 -44 22 0 q10 -28 18 0" stroke="#7f9a55" stroke-width="8" fill="none" stroke-linecap="round"/>`)}${PED31.map(([x, y, s]) => g(x, y, s, pedraJ(1))).join("")}`) + cam(c, meio) + luzAbG(h, o.escuro ?? 0.55) + (o.luzes ? cam(c, o.luzes) : ""); };
// as tendas de Jacó (escuras, de listra) e as de Labão (avermelhadas)
const tendasJ31 = (t, o = {}) => [[xG(130, -220), 1136, 0.85], [xG(380, 90), 1120, 0.6], [xG(620, 340), 1128, 0.5]].map(([x, y, s], i) => tendaAbG(x, y, s, t, { luz: o.luz, cor: 0 })).join("");
const tendasL31 = (t, o = {}) => [[xG(940, 1260), 1136, 0.75], [xG(740, 1000), 1122, 0.5]].map(([x, y, s]) => tendaAbG(x, y, s, t, { luz: o.luz, cor: 2 })).join("");
const tenda31 = (t, d, meio, o = {}) => dentroG(cz31(t, d, o), t, { h: 0.5, escuro: 0.35, ...o, meio });
const deserto31 = (t, d, meio, o = {}) => imenso21G(cz31(t, d, o), t, { h: 0.45, ...o, meio });
// o rio largo, que a caravana atravessa pelo vau
const rio31 = (t, d, meio, o = {}) => canaaG(cz31(t, d, o), t, { h: 0.44, seco: 0.4, arv: 0, ...o, meio: `<path d="M-1500 1160 H2600 V1500 H-1500Z" fill="#4f9fc4"/><path d="M-1500 1160 H2600 V1186 Q540 1200 -1500 1186Z" fill="#8fcbe2"/>` + meio + `<path d="M-1500 ${1272 + S(t * 2) * 4} Q-800 ${1258 + S(t * 2 + 1) * 6} -200 1274 T1000 1270 T2600 1272 V2700 H-1500Z" fill="#5fb0cf" opacity=".88"/>${vezes(18, (i) => `<path d="M${n1(-700 + (i % 9) * 270 + ((t * 30) % 270))} ${1300 + Math.floor(i / 9) * 60 + (i % 3) * 16} q34 -12 68 0 t68 0" stroke="#d8f2fb" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>`)}` });
// o sonho do rebanho: a noite azul com os bichos acesos por dentro
const sonho31 = (t, d, meio, o = {}) => noiteVivaG(cz31(t, d, o), t, { n: 260, tinta: 0.2, cs: ["#2a1f6a", "#6a4fa4", "#e0a0b4"], ...o, meio, luzes: clarao(540, 1150, 700, 0.35) + poG(t, 26, { cai: 1, w: 1800 }) + (o.luzes ?? "") });
const perto31 = (t, d, n, p = {}, o = {}) => (o.em ?? galaad31)(t, d, (o.antes ?? "") + (n === "labao" ? labaoJ(o.px ?? 540, o.py ?? 1550, o.ps ?? 3, t, p) : quemG(n, o.px ?? 540, o.py ?? 1560, o.ps ?? 3.1, t, p)) + (o.depois ?? ""), { z0: 1, z1: 1.08, y: xG(840, 880), ...o });
const par31 = (t, a, b, o = {}) => q30("jaco", o.jx ?? xG(290, 260), 1310, o.s ?? 2.15, t, { olhar: 0.5, cara: "sereno", pose: "peito", ...a }) + labaoJ(o.lx ?? xG(770, 860), 1310, o.s ?? 2.1, t, { dir: -1, olhar: 0.5, cara: "sereno", pose: "peito", ...b });
// a caravana que cruza a tela, um pouco menor que a tela, da direita para a frente
const FILA31 = ["camelo:raquel", "camelo:lia", "jumento", "ovelha", "camelo", "cabra", "ovelha"];
const vai31 = (t, d, x0, x1, y, s, l = FILA31, o = {}) => caravanaG(t, lerp(x0, x1, t / d), y, s, l, o);
const citara31 = `<path d="M-34 40 Q-60 -30 -30 -70 Q-10 -40 -14 0 M34 40 Q60 -30 30 -70 Q10 -40 14 0" stroke="#8a5a34" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-40 -58 H40" stroke="#8a5a34" stroke-width="11" stroke-linecap="round"/><path d="M-36 34 H36 L28 60 H-28Z" fill="#b5793f"/>${[-18, -6, 6, 18].map((x) => `<path d="M${x} -56 V36" stroke="#f6ead0" stroke-width="3"/>`).join("")}`;
const fogo31 = (t, x, y = 1310, s = 1) => g(x, y, s, fogueiraG(t, 1));
// Labão dormindo no chão, coberto com o manto
const labaoDorme31 = (t, x, y, s) => g(x, y, s, jacoDormeJ(t, 1, { barba: 1 }).replaceAll("#17100a", "#9b958c").replaceAll("#b3a6bf", "#84303f").replaceAll("#7d728f", "#5f1f2c").replaceAll("#d6cbe0", "#d9a94a").replace("#f2d2b4", TINTA));
// Raquel sentada na sela coberta com o tapete
const sentada31 = (t, x, y, s, o = {}) => q30("raquel", x, y - 62 * s, s, t, { pose: "maosJuntas21G", ajoelha: 0.6, ...o }) + g(x, y, s * 0.74, selaJ2(1));
POSES.contaJ31 = (t) => ({ d: [70 + S(t * 7) * 12, -128 + S(t * 7) * 8], e: [56, -108], frente: 1 });
const suor31 = (x, y, t) => vezes(3, (i) => { const u = (t * 0.9 + i / 3) % 1; return `<path d="M${n1(x + i * 26 + 30 * u)} ${n1(y - 30 * S(PI * u) + 90 * u)} q-8 14 0 20 q8 -6 0 -20Z" fill="#cfeefb" opacity="${n1(10 * S(PI * u)) / 10}"/>`; });
// a fera, só uma sombra na crista do morro
const lobo31 = (t, x, y, s) => g(x, y, s, `<path d="M-420 60 Q-120 -34 80 -26 Q300 -20 560 70Z" fill="#27305e"/>` + g(20, -22, 0.95, vulto21G(caoG(t, {}), "#27305e")) + `<circle cx="66" cy="-104" r="3.500" fill="#ffd98a"/>`);
