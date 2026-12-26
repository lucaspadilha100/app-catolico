// inclui: ../mc/7-pecas.js
// peças do capítulo 15 de Mateus: os escribas, a cananeia na estrada de Tiro, o monte das curas
const A15 = (v, t, d, o = {}) => ({ f: o.g ?? v, ref: `Mt 15,${v}`, t, ...(Array.isArray(d) ? { usa: d } : { d }), ...o });
const Z15 = (v, txt, fundo, a, b, dentro, o = {}) => A15(v, txt, (t, d) => { const u = ease(t / d), c = [0, 1, 2].map((i) => lerp(a[i], b[i], u)); return fundo(c, t, d) + cam(c, dentro(t, d)); }, o);
const DOZE15 = {
  pedro: ["pedro", {}], andre: ["andre", {}], tiago: ["tiago", {}], joao: ["evangelista", { aureola: 0 }],
  filipe: ["homem", { tunica: "#c9a23f", manto: "#3f8f86", pele: 2, cabelo: "#1d120a", faixa: "#7a5a1f" }],
  mateus: ["homem", { tunica: "#7a5aa0", manto: "#d9a94a", pele: 0, cabelo: "#2a1a0c", turbante: "#e9dcc0", faixa: "#4a3568" }],
  tome: ["homem", { tunica: "#5f8f9a", manto: "#b5793f", pele: 1, cabelo: "#8a5527", faixa: "#35565e" }],
};
const ap = (n, x, y, s, t, o = {}) => P(DOZE15[n][0], x, y, s, t, { k: Object.keys(DOZE15).indexOf(n) * 1.3 + 1, ...o, roupa: { ...DOZE15[n][1], ...(o.roupa ?? {}) } });
const J = (x, y, s, t, o = {}) => P("jesus", x, y, s, t, o);
const ESCRIBA15 = [{}, { tunica: "#d9c59a", manto: "#5a7a6a", turbante: "#efe4c8", cabelo: "#5a4634", barba: 1, pele: 3 }, { manto: "#8a5464", cabelo: "#bdb6aa", turbante: "#fbf3df", pele: 1 }];
const escriba = (i, x, y, s, t, o = {}) => P("fariseu", x, y, s, t, { roupa: ESCRIBA15[i], k: i * 2.7 + 1, ...o });
const BOM15 = { tunica: "#efe4cc", manto: "#6f9a72", turbante: "#fbf3df", barba: 1, cabelo: "#8a5a34", pele: 3, faixa: "#4f7a56" };
const bom = (x, y, s, t, o = {}) => P("fariseu", x, y, s, t, { k: 8.3, ...o, roupa: BOM15 });
POSES.pensa15 = (t) => ({ d: [16, -158 + S(t * 3) * 3], e: [40, -92], frente: 1 });
POSES.ouvido15 = (t) => ({ d: [80, -222 + S(t * 4) * 3], e: [-60, -80] });
POSES.come15 = (t) => ({ d: [24, -176 + S(t * 9) * 5], e: [-60, -80], frente: 1 });
POSES.leva15 = (t) => ({ d: [92, -112 + S(t * 4) * 3], e: [52, -104 + S(t * 4) * 3], frente: 1 });
POSES.toca15 = (t) => ({ d: [116, -104 + S(t * 2) * 2], e: [-54, -84] });
const venda15 = (x, y, s, cor = "#e9dfc8") => g(x, y, s, `<path d="M-62 -14 Q0 -30 62 -14 V14 Q0 -2 -62 14Z" fill="${cor}"/><path d="M-62 0 l-26 -14 l6 26Z M-60 8 l-22 20 l22 2Z" fill="${cor}"/><path d="M-50 -4 Q0 -18 50 -4" stroke="#c9b98f" stroke-width="4" fill="none"/>`);
const bengala15 = `<path d="M0 -40 L30 150" stroke="#8a5a34" stroke-width="12" stroke-linecap="round"/>`;
const muleta15 = `<path d="M0 0 V-190 M-30 -194 H30" stroke="#8a5a34" stroke-width="15" stroke-linecap="round"/><path d="M-8 -90 H26" stroke="#8a5a34" stroke-width="10" stroke-linecap="round"/>`;
const treva15 = (x, y, s, t, o = 1, n = 9) => op(o, g(x, y, s, `<circle r="170" fill="url(#treva)" opacity=".75"/>` + vezes(n, (i) => { const a = i * 0.7 + t * 1.1, l = 44 + 26 * S(t * 3 + i * 2); return `<circle cx="${n1(C(a) * l)}" cy="${n1(S(a) * l * 0.85)}" r="${n1(34 + 10 * S(t * 4 + i))}" fill="${i % 2 ? "#2b2848" : "#3a3560"}" opacity=".92"/>`; })));
const ervas15 = (t, n, x0, x1, y, cor) => vezes(n, (i) => g(lerp(x0, x1, i / (n - 1)), y + (i % 2) * 26, 1, flor(t, i, cor[i % cor.length])));
// a estrada à beira-mar de Tiro
const estrada15 = (n = "dia") => (c, t) => costa(c, t, n, { casas: TIRO, navios: [[930, 0.55, "#7a3a8f"], [250, 0.4, "#c23a44"]] });
// o monte perto do mar da Galileia, com o lago lá embaixo
const monte15 = (n = "dia") => (c, t) => cam(c, ceu(n), 0.08) + cam(c, nuvem(-60 + t * 12, 280, 1) + nuvem(760 + t * 8, 200, 0.8), 0.2) + cam(c, monte(860, 40, 2, n === "dia" ? "#9fc7b4" : "#c9a07a"), 0.3) + cam(c, `<rect x="-900" y="880" width="2900" height="160" fill="${n === "dia" ? "#4aa5d6" : "#d09a68"}"/>${vezes(14, (i) => `<path d="M${n1(((sem(i) * 2400 + t * 40) % 2400) - 700)} ${n1(900 + sem(i + 8) * 90)} q34 -9 68 0" stroke="#fff" stroke-opacity=".5" stroke-width="5" fill="none" stroke-linecap="round"/>`)}`, 0.5) + cam(c, `<path d="M-1200 1200 Q-300 1010 540 1000 Q1300 1010 2300 1190 V2400 H-1200Z" fill="${n === "dia" ? "#8fc466" : "#b9b45e"}"/><path d="M-1200 1290 Q300 1130 2300 1280 V2500 H-1200Z" fill="${n === "dia" ? "#7bb254" : "#a5a050"}"/>` + g(-300, 1130, 1.5, arvore(t, 1)) + g(1330, 1120, 1.4, arvore(t, 3)) + ervas15(t, 9, -420, 1500, 1290, ["#fff", "#ffd35c", "#ff9bb0"]));
const planos = [];
