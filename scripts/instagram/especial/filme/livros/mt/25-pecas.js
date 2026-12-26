// inclui: 18-pecas.js
// peças do capítulo 25 de Mateus: as dez virgens e o esposo, os talentos, o Rei no trono
const M25 = (f, v, t, d, o) => ({ f, ref: `Mt 25,${v}`, t, d, ...o });
POSES.lampada25 = (t) => ({ d: [86, -124 + S(t * 3) * 3], e: [-44, -100 + S(t * 2) * 2], frente: 1 });
POSES.pavio25 = (t) => ({ d: [58, -128 + S(t * 2) * 2], e: [30 + S(t * 7) * 6, -146], frente: 1 });
POSES.olhos25 = (t) => ({ d: [40, -206 + S(t * 6) * 3], e: [-52, -84], frente: 1 });
POSES.cava25 = (t) => ({ d: [76, -110 - Math.max(0, S(t * 5)) * 56], e: [34, -92 - Math.max(0, S(t * 5)) * 30], frente: 1 });

// v: 1 a 5 levam a vasilha de azeite (véus verdes, azuis e ouro); 6 a 10, só a lâmpada (véus rosados)
const VIRGENS25 = [
  { tunica: "#f6ead0", manto: "#3f8a7a", veu: "#5fae98", faixa: "#e0b84a", pele: 1, cabelo: "#2a1a10" },
  { tunica: "#fff3da", manto: "#c9973a", veu: "#eec566", faixa: "#8a5a22", pele: 0, cabelo: "#6b3f22" },
  { tunica: "#ece4f4", manto: "#7a5a9a", veu: "#b79ad0", faixa: "#e0b84a", pele: 4, cabelo: "#17100a" },
  { tunica: "#f4ead6", manto: "#5a8a4f", veu: "#93bf78", faixa: "#3f6a3a", pele: 3, cabelo: "#3b2412" },
  { tunica: "#eef2ea", manto: "#8a9a4a", veu: "#c9d08a", faixa: "#5f6a30", pele: 0, cabelo: "#2e1d10" },
  { tunica: "#fbe6dc", manto: "#c2566f", veu: "#ea8fa0", faixa: "#8f3a50", pele: 0, cabelo: "#5c3a1f" },
  { tunica: "#f7e2c8", manto: "#cf6b3f", veu: "#f0a070", faixa: "#8f4524", pele: 2, cabelo: "#17100a" },
  { tunica: "#f6e0ea", manto: "#a3568f", veu: "#cf8ac0", faixa: "#6f3560", pele: 1, cabelo: "#2a1a10" },
  { tunica: "#fbeedd", manto: "#b5454f", veu: "#df7f7f", faixa: "#7a2a34", pele: 3, cabelo: "#3b2412" },
  { tunica: "#f9e4d6", manto: "#d08a5a", veu: "#f3c09a", faixa: "#8f5a34", pele: 0, cabelo: "#8a5527" },
];
const vasilha25 = (s = 1, cor = "#b5653f") => g(0, 0, s, `<ellipse rx="50" ry="8" fill="#000" opacity=".14"/><path d="M-20 -124 H20 L16 -104 Q58 -76 48 -26 Q38 2 0 4 Q-38 2 -48 -26 Q-58 -76 -16 -104Z" fill="${cor}"/><path d="M-16 -108 Q-52 -110 -46 -70 M16 -108 Q52 -110 46 -70" stroke="#8a4a2a" stroke-width="9" fill="none"/><path d="M-50 -52 Q0 -36 50 -52" stroke="#f3dcb0" stroke-width="8" fill="none"/><ellipse cy="-124" rx="20" ry="7" fill="#e6c14a"/>`);
// luz: o tamanho da chama; vaso: a vasilha na outra mão
const lamp25 = (t, luz = 1, s = 1) => g(0, 0, s, lamparina(t, luz));
const virgem25 = (i, x, y, s, t, { luz = 1, vaso, lamp = 1, ...o } = {}) => {
  const l = o.dir ?? 1, com = vaso ?? i < 5;
  return P("mulher", x, y, s, t, { k: i * 1.7 + 1, pose: "lampada25", cara: "feliz", olhar: 0.5, mao: lamp ? lamp25(t + i, luz) : "", ...o, roupa: VIRGENS25[i] }) + (com ? g(x - l * 52 * s, y - 78 * s, 0.56 * s, vasilha25(1, ["#b5653f", "#a8743a", "#8f5a6a", "#7f7f4a", "#5f7f8a"][i])) : "");
};
const PRUD25 = [0, 1, 2, 3, 4], INS25 = [5, 6, 7, 8, 9];
const fila25 = (t, l, y, s, o = {}) => l.map(([i, x, q = {}], j) => virgem25(i, x, y + (j % 2) * 14, s, t, { dir: x > 540 ? -1 : 1, ...o, ...q })).join("");
// sentada no degrau, encostada, a lâmpada no chão
const dorme25 = (i, x, y, s, t, o = {}) => virgem25(i, x, y, s, t, { ajoelha: 1, lamp: 0, vaso: 0, pose: "maos", cara: "dorme", inclina: (o.dir ?? 1) * 11 + S(t * 1.3 + i) * 1.5, ...o });
const noivo25 = veste11("homem", { ...NOIVO5, tunica: "#fffaf0", manto: "#f0cf7a", pele: 1 });
const noiva25 = veste11("mulher", { ...NOIVA5, faixa: OURO, cabelo: "#2a1a10" });
const noite25 = (o = {}) => (c, t) => campo(c, t, "noite", o) + cam(c, lua12(o.lua?.[0] ?? 860, o.lua?.[1] ?? 330), 0.15);
const estrada25 = (n = "noite", o = {}) => (c, t) => campo(c, t, n, o) + (n === "noite" ? cam(c, lua12(o.lua?.[0] ?? 860, o.lua?.[1] ?? 330), 0.15) : "") + cam(c, `<path d="M-1200 1140 Q400 1100 2400 1140 V1330 Q500 1290 -1200 1330Z" fill="${n === "noite" ? "#5d5f8c" : "#dcb67c"}"/>`);
const enfeite25 = (t, y = 470, luz = 1) => grinalda(180, 540, y, t, 0) + grinalda(540, 900, y, t, 4) + (luz ? [180, 540, 900].map((x) => clarao(x, y + 20, 150, 0.5)).join("") : "");
const festa25 = (o = {}) => (c, t) => casaDentro(c, t, { noite: 1 }) + cam(c, luzes15(t) + grinalda(-300, 200, 330, t, 1) + grinalda(880, 1380, 330, t, 3), 0.92) + cam(c, clarao(540, 760, 700, 0.6));
const tocha25 = (t, x, y, s = 1) => g(x, y, s, tocha12(t));
const venda25 = (t, luz = 1) => g(0, 0, 1, `<path d="M-300 0 V-570 M300 0 V-570" stroke="#7d5230" stroke-width="24"/><rect x="-330" y="-190" width="660" height="54" rx="12" fill="#a56d3f"/><path d="M-310 -140 H310 V0 H-310Z" fill="#8a5a34"/>${[-220, -110, 0, 110, 220].map((x, i) => g(x, -192, 0.95, vasilha25(1, ["#b5653f", "#a8743a", "#5f7f8a"][i % 3]))).join("")}<path d="M-350 -560 Q0 -650 350 -560 V-510 H-350Z" fill="#6f8f4a"/>${vezes(7, (i) => `<path d="M${-350 + i * 100} -512 a50 40 0 0 0 100 0Z" fill="${i % 2 ? "#f0e2bc" : "#6f8f4a"}"/>`)}`) + (luz ? g(-225, -440, 0.8, lanterna(t, 1)) : "");

// ---- os talentos: sacos lacrados, para se poder contar ----
const SENHOR25 = { tunica: "#f3e6c2", manto: "#b5782e", faixa: "#2f5f6a", turbante: "#f1d58a", pele: 1, cabelo: "#8f877b", barba: 2 };
const senhor25 = veste11("homem", SENHOR25);
const talento25 = (s = 1) => g(0, 0, s, `<ellipse rx="70" ry="10" fill="#000" opacity=".14"/><path d="M-64 2 Q-92 -72 -28 -102 H28 Q92 -72 64 2 Q0 16 -64 2Z" fill="#c9a06a"/><path d="M20 -102 Q92 -72 64 2 Q40 10 12 10 Q56 -50 20 -102Z" fill="#000" opacity=".1"/><path d="M-30 -102 Q0 -88 30 -102 L44 -136 Q0 -118 -44 -136Z" fill="#a87f4a"/><path d="M-33 -102 H33" stroke="#7a2f2a" stroke-width="11" stroke-linecap="round"/><circle cy="-46" r="28" fill="${OURO}" stroke="#b5822a" stroke-width="6"/><circle cy="-46" r="13" fill="none" stroke="#b5822a" stroke-width="5"/>`);
const saquinhos25 = (l, x, y, s, t, ini = -9, passo = 0.14) => l.map(([dx, dy], i) => { const u = pop(t, ini + i * passo, 0.34); return u <= 0 ? "" : g(x + dx * s, alto25(y) + dy * s, s * u, talento25()); }).join("");
// deitado, a legenda cobre o chão: o que se conta sobe um pouco
const alto25 = (y) => (DEITADO && y > 1150 ? y - 112 : y);
const CINCO25 = [[-150, 0], [0, 0], [150, 0], [-76, -112], [76, -112]], DOIS25 = [[-78, 0], [78, 0]];
const servoA25 = servo19(0), servoB25 = servo19(1), servoC25 = servo19(2);
const enxada25 = (r = 0) => g(0, 0, 1, `<path d="M0 90 V-190" stroke="#8a5a34" stroke-width="16" stroke-linecap="round"/><path d="M-16 -196 H70 Q86 -170 78 -128 H-16Z" fill="#8f98a8"/>`, r);
const cova25 = (u = 1, dentro = "") => `<ellipse rx="${n1(170 * u)}" ry="${n1(48 * u)}" fill="#4a2f1f"/><ellipse cy="8" rx="${n1(140 * u)}" ry="${n1(34 * u)}" fill="#2f1c12"/>${dentro}<path d="M${n1(-176 * u)} 6 Q0 ${n1(86 * u)} ${n1(176 * u)} 6 Q0 ${n1(56 * u)} ${n1(-176 * u)} 6Z" fill="#8a6038"/>`;
const terra25 = (s = 1) => g(0, 0, s, `<path d="M-120 6 Q-80 -86 0 -96 Q90 -86 124 6Z" fill="#8a6038"/><circle cx="-34" cy="-34" r="12" fill="#6f4a2a"/><circle cx="30" cy="-52" r="10" fill="#6f4a2a"/><circle cx="64" cy="-16" r="13" fill="#6f4a2a"/>`);

// ---- o Juízo ----
const rei25 = (x, y, s, t, o = {}) => P("jesus", x, y, s, t, { cara: "feliz", ...o, roupa: { coroa: 1, faixa: OURO } });
const gloria25 = (c, t, chao = "#ffe9b8") => cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 600, 1000, 0.8) + raios(540, 620, 1400, t, 28, 0.4), 0.4) + cam(c, nuvem(-160 + t * 10, 930, 2, 0.95, "#fff0cf") + nuvem(760 - t * 8, 950, 2.1, 0.95, "#fff0cf") + nuvem(300, 1000, 1.8, 0.95, "#fff6e0"), 0.7) + cam(c, `<path d="M-1500 1120 Q540 1060 2700 1120 V2800 H-1500Z" fill="${chao}"/><path d="M-1500 1120 Q540 1060 2700 1120" stroke="#fffaf0" stroke-width="18" fill="none"/><path d="M400 1090 H680 L1000 2300 H80Z" fill="#fff6dc" opacity=".8"/>`);
const ESQ25 = [
  ["homem", { tunica: "#7a3f96", manto: "#c9a24a", turbante: "#e8c46a", faixa: "#53286b", pele: 0 }],
  ["mulher", { tunica: "#b8406a", manto: "#5d3a7a", veu: "#5d3a7a", faixa: "#e0b84a", pele: 3 }],
  ["estevao", { tunica: "#d9d2e6", manto: "#37618f", cabelo: "#d9a94a", pele: 0, faixa: "#22405f" }],
  ["idoso", { tunica: "#d8d0c0", manto: "#6a5f4a", faixa: "#3f382c", pele: 1 }],
  ["homem2", { tunica: "#a9c0b0", manto: "#3f5f58", faixa: "#2a403c", pele: 4 }],
  ["mulher2", { tunica: "#d0a56a", manto: "#7f4a3a", faixa: "#4f2c22", pele: 1, cabelo: "#2a1a10" }],
];
const esq25 = (i, x, y, s, t, o = {}) => P(ESQ25[i][0], x, y, s, t, { k: i * 1.9 + 1, cara: "triste", ...o, roupa: ESQ25[i][1] });
// a sombra do afastamento: nada de fogo e ninguém sofrendo; a luz fica longe, atrás
const longe25 = (c, t, o = {}) => sombra16(c, t, o);
const indo25 = (t, l, y, s, cor = "#0f0d1a") => l.map(([i, x, dir = 1], k) => vulto25(esq25(i, x, y + (k % 2) * 10, s, t, { dir, anda: "anda" }), cor)).join("");
const vulto25 = (c, cor = "#0f0d1a") => `<filter id="v25${cor.slice(1)}" x="-30%" y="-30%" width="160%" height="160%"><feFlood flood-color="${cor}"/><feComposite in2="SourceAlpha" operator="in"/></filter><g filter="url(#v25${cor.slice(1)})">${c}</g>`;
const planos = [];
