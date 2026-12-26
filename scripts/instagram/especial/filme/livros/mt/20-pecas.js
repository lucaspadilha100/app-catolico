// inclui: ../lc/20-pecas.js
// peças de Mateus 20: o pai de família e os trabalhadores de cada hora, o relógio de sol, os dois cegos de Jericó
const M20 = (f, v, t, d, o = {}) => ({ f: `${v}${f}`, ref: `Mt 20,${v}`, t, ...(Array.isArray(d) ? { usa: d } : { d }), ...o });
const C20 = (fundo, [z0, z1, x = 540, y = 780], dentro, frente) => (t, d) => { const c = zum(t, d, z0, z1, x, y); return fundo(c, t, d) + cam(c, dentro(t, d)) + (frente ? frente(t, d, c) : ""); };
const largo20 = (c) => (DEITADO ? c : "");
const F20 = FUNDOS11;
const dono20M = veste11("homem", { tunica: "#fbf0d4", manto: "#c9782f", faixa: "#7a4a22", turbante: "#fff6e0", barba: 2, cabelo: "#b8b0a4", calvo: 0, pele: 0 });
const feitor20 = veste11("homem2", { tunica: "#e9dfc6", manto: "#55649a", faixa: "#2f3d6a", barba: 1, pele: 3, cabelo: "#3b2412" });
const TR20 = [
  ["homem", { tunica: "#a9bf7c", manto: "#6f8f4a", faixa: "#4a5f30", barba: 1, cabelo: "#8a5527", pele: 0 }],
  ["homem", { tunica: "#e0ab78", manto: "#a8643a", faixa: "#6b3f22", turbante: "#e9dcc0", barba: 1, cabelo: "#2a1a0c", pele: 1 }],
  ["homem2", { tunica: "#9cc4d3", manto: "#4f7f9a", faixa: "#33566b", barba: 0, pele: 2, cabelo: "#17100a" }],
  ["homem", { tunica: "#e6cc80", manto: "#93732f", faixa: "#5f4a1c", barba: 1, pele: 3, cabelo: "#5a3a1f" }],
  ["homem", { tunica: "#cdb2d6", manto: "#7a5a90", faixa: "#4f3a60", turbante: "#efe3c8", barba: 1, pele: 4, cabelo: "#17100a" }],
  ["homem2", { tunica: "#ecc0a8", manto: "#b5654f", faixa: "#6f3a2c", barba: 0, pele: 0, cabelo: "#c98a4a" }],
  ["idoso", { tunica: "#e2dac2", manto: "#7f9070", faixa: "#4f5f45", pele: 1 }],
  ["homem", { tunica: "#d3c4a0", manto: "#5f7f7a", faixa: "#3a524e", barba: 1, pele: 2, cabelo: "#2a1a0c" }],
  ["homem2", { tunica: "#d9d0e6", manto: "#8f7fae", faixa: "#5a4d75", barba: 0, pele: 3, cabelo: "#6b4426" }],
];
const tr20 = (i) => (x, y, s, t, o = {}) => P(TR20[i][0], x, y, s, t, { ...o, k: (o.k ?? 1) + i * 1.7, roupa: TR20[i][1] });
const sol20 = (x, y, r = 62) => (t) => clarao(x, y, r * 5.5, 0.95) + `<circle cx="${x}" cy="${y}" r="${n1(r + S(t * 4) * 3)}" fill="#fff1c0"/>`;
// o fundo com o sol na hora certa: a vinha, a praça, o caminho
const comSol20 = (fundo, sx, sy, r) => (c, t, d) => fundo(c, t, d) + cam(c, sol20(sx, sy, r)(t), 0.15);
const vinhaF20 = (n, o = {}) => (c, t) => vinha20(c, t, n, o);
const caminho20 = (n) => (c, t) => colinas(c, t, n) + cam(c, trilha5);
const banco20 = (x, y, w = 520) => `<rect x="${x - w / 2}" y="${y - 60}" width="${w}" height="66" rx="12" fill="#cdb88f"/><rect x="${x - w / 2 - 16}" y="${y - 84}" width="${w + 32}" height="32" rx="10" fill="#e6d5ae"/>`;
const praca20 = (n, o = {}) => (c, t) => vila(c, t, n, o) + cam(c, [[60, "#4f8f8a"], [1020, "#c9834a"], [-330, "#8a6fa8"], [1400, "#6f9a5a"]].map(([x, cor]) => g(x, 1120, 0.9, `<path d="M-120 0 V-270 M120 0 V-270" stroke="#7d5230" stroke-width="14"/><path d="M-150 -270 Q-120 -340 0 -340 Q120 -340 150 -270 L130 -236 L100 -266 L66 -236 L33 -266 L0 -236 L-33 -266 L-66 -236 L-100 -266 L-130 -236Z" fill="${cor}"/><rect x="-128" y="-90" width="256" height="92" rx="10" fill="#a8764a"/>`)).join(""));
// relógio de sol: u de 0 (manhã) a 1 (tarde)
const relogio20 = (u, s = 1) => { const a = lerp(-62, 62, u) * PI / 180; return g(0, 0, s, `<path d="M-70 330 L-50 40 H50 L70 330Z" fill="#c4ae86"/><path d="M10 40 H50 L70 330 H20Z" fill="#000" opacity=".1"/><ellipse cy="22" rx="250" ry="46" fill="#b79f74"/><path d="M-250 0 A250 250 0 0 1 250 0Z" fill="#efe0bb" stroke="#b79f74" stroke-width="16"/>${vezes(9, (i) => { const b = (-80 + i * 20) * PI / 180; return `<path d="M${n1(S(b) * 196)} ${n1(-C(b) * 196)} L${n1(S(b) * 226)} ${n1(-C(b) * 226)}" stroke="#8a6a3a" stroke-width="${i % 2 ? 7 : 12}" stroke-linecap="round"/>`; })}<path d="M0 -6 L${n1(S(a) * 178)} ${n1(-C(a) * 178)}" stroke="#4b3a2a" stroke-width="20" stroke-linecap="round"/><circle cy="-6" r="20" fill="#a8702e"/>`); };
const den20 = (x, y, s, t = 0) => g(x, y, s, clarao(0, 0, 90, 0.7) + pratinha20(0, 0, 1.2, S(t * 2) * 8));
const mao20 = (x, y, s, cor, pele, r = 0) => g(x, y, s, `<path d="M-1800 60 L-900 40 Q-420 30 -80 6" stroke="${cor}" stroke-width="170" stroke-linecap="round" fill="none"/><path d="M-1800 94 L-900 74 Q-420 66 -90 44" stroke="#000" stroke-opacity=".1" stroke-width="90" stroke-linecap="round" fill="none"/><path d="M-100 8 L-10 0" stroke="${pele}" stroke-width="88" stroke-linecap="round"/><ellipse rx="66" ry="54" fill="${pele}"/><path d="M20 -34 H112 M28 -8 H132 M26 18 H122 M14 42 H92" stroke="${pele}" stroke-width="28" stroke-linecap="round"/><path d="M42 -21 H112 M46 5 H120 M42 31 H104" stroke="#000" stroke-opacity=".13" stroke-width="5" stroke-linecap="round"/><path d="M-20 -34 Q14 -78 62 -72" stroke="${pele}" stroke-width="30" stroke-linecap="round" fill="none"/>`, r);
const mesaPaga20 = (c = "") => `<path d="M-190 0 V-120 M190 0 V-120" stroke="#6b4426" stroke-width="24"/><path d="M-230 -146 H230 V-70 Q115 -46 0 -70 Q-115 -46 -230 -70Z" fill="#6f8fb0"/><rect x="-240" y="-160" width="480" height="30" rx="8" fill="#a56d3f"/>${c}`;
const cegoC20 = veste11("idoso", { tunica: "#c6cfd6", manto: "#6f7f94", faixa: "#465266", pele: 1 });
const cegoD20 = veste11("homem2", { tunica: "#e3c79a", manto: "#8f6f3a", faixa: "#5f4722", pele: 2, cabelo: "#17100a", barba: 1 });
const vara20 = (l = 170) => `<path d="M0 -60 L26 ${l}" stroke="#7d5230" stroke-width="12" stroke-linecap="round"/>`;
const jericoF20 = (n, o = {}) => jerico19(n, o);
const rostoF20 = (n, cor) => (c) => cam(c, ceu(n), 0.08) + clarao(540, 700, 900, 0.7) + cam(c, `<path d="M-1200 1120 Q540 1050 2300 1120 V2400 H-1200Z" fill="${cor}"/>`, 0.8);
const estrelinhas20 = (t) => vezes(6, (i) => { const u = (t * 0.7 + i / 6) % 1; return op(S(u * PI), estrelinha([190, 270, 330, 760, 830, 900][i], 880 - u * 260 - (i % 2) * 80, 1.4, t * 60 + i * 30)); });
const bau20 = () => `<path d="M-130 0 V-110 H130 V0Z" fill="#a56d3f"/><path d="M-130 -110 Q-120 -200 -60 -214 H70 Q124 -200 134 -110" fill="#7d4f2a"/>${[[-80, 0], [-30, 14], [22, 4], [76, 12], [-56, 34], [0, 40], [50, 36]].map(([x, y], i) => pratinha20(x, -112 - y, 1.1, i * 30)).join("")}<path d="M-130 -70 H130" stroke="#6b4426" stroke-width="12"/>`;
const pensa20 = (x, y, s, id, dentro, lado = -1) => g(x, y, s, `<circle cx="${lado * 170}" cy="250" r="30" fill="#fff"/><circle cx="${lado * 214}" cy="306" r="17" fill="#fff"/><rect x="-290" y="-220" width="580" height="440" rx="126" fill="#fff"/><clipPath id="${id}"><rect x="-270" y="-200" width="540" height="400" rx="110"/></clipPath><g clip-path="url(#${id})">${dentro}</g>`);
// o fim da tarde: o sol já encostado nos morros, a luz roxa e as lanternas acesas
const poente20 = (c, t) => colinas(c, t, "tarde") + cam(c, sol20(880, 800, 84)(t), 0.4) + multiplica("#a884b4", 0.42);
POSES.toca20 = (t) => ({ d: [92 + S(t * 7) * 8, -150], e: [46 - S(t * 7) * 8, -120], frente: 1 });
const planos = [];
