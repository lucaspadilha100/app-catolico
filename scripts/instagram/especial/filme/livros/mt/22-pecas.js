// inclui: 21-pecas.js
// peças de Mateus 22: o rei e as bodas do filho, a veste nupcial, os fariseus com os herodianos, o doutor da lei
const M22 = (f, v, t, d, o = {}) => ({ f: `${v}${f}`, ref: `Mt 22,${v}`, t, ...(Array.isArray(d) ? { usa: d } : { d }), ...o });
const C22 = C20;
const rei22 = veste11("homem", { tunica: "#fbf0d4", manto: "#2f6f7a", faixa: OURO, coroa: 1, barba: 2, cabelo: "#8d7f70", pele: 1, longo: 1 });
const filho22 = veste11("homem2", { tunica: "#fbf0d4", manto: "#c9922f", faixa: "#8a5a1f", barba: 0, cabelo: "#5a3a1f", pele: 1 });
const noiva22 = veste11("mulher", { tunica: "#fdf6ea", manto: "#e3b8a0", faixa: OURO, veu: "#fffaf0", pele: 1, cabelo: "#4a2e18" });
const srv22 = (i) => servo19(i);
// os que recusam: rostos variados
const REC22 = [
  ["homem", { tunica: "#e3e6c4", manto: "#7a8f3f", faixa: "#4f5f28", turbante: "#e6c35a", barba: 1, cabelo: "#8a5527", pele: 0 }],
  ["homem2", { tunica: "#f0cfae", manto: "#a8553f", faixa: "#6b3226", barba: 0, cabelo: "#2a1a0c", pele: 0 }],
  ["homem", { tunica: "#ddd0e8", manto: "#6f5a94", faixa: "#443563", turbante: "#efe3f5", barba: 2, cabelo: "#b8b0a4", pele: 3 }],
];
const rec22 = (i) => (x, y, s, t, o = {}) => P(REC22[i][0], x, y, s, t, { ...o, k: (o.k ?? 1) + i * 1.9, roupa: REC22[i][1] });
// a veste nupcial: a mesma para todos, dourada e clara, com faixa bordada
const VN22 = { tunica: "#fdf3da", manto: "#e8bd5c", faixa: "#b5762a" };
const CV22 = [["idoso", { pele: 1 }], ["mulher", { veu: "#f7e3b0", pele: 2 }], ["homem", { barba: 1, cabelo: "#17100a", pele: 4 }], ["menina2", {}], ["idosa", { veu: "#f7e3b0" }], ["homem2", { barba: 0, cabelo: "#8a5527", pele: 0 }], ["menino", {}], ["mulher2", { pele: 4 }]];
const cv22 = (i) => (x, y, s, t, o = {}) => P(CV22[i][0], x, y, s, t, { cara: "riso", ...o, k: (o.k ?? 1) + i * 1.7, roupa: { ...VN22, ...CV22[i][1] } });
// os mesmos, com a roupa de todo dia
const cc22 = (i) => (x, y, s, t, o = {}) => P(CV22[i][0], x, y, s, t, { ...o, k: (o.k ?? 1) + i * 1.7, roupa: { ...[{ tunica: "#cfd6c0", manto: "#6f8070", faixa: "#465245" }, { tunica: "#e6d0dc", manto: "#8f5a7a", faixa: "#5f3a50" }, { tunica: "#cfdce6", manto: "#4f7391", faixa: "#33506a" }, {}, { tunica: "#e0d6ea", manto: "#7f6f9e", faixa: "#52466b" }, { tunica: "#e8d3b0", manto: "#9a6f3a", faixa: "#5f4522" }, {}, { tunica: "#f0d9b0", manto: "#c9702f", faixa: "#7a431c" }][i], ...Object.fromEntries(Object.entries(CV22[i][1]).filter(([k]) => k !== "veu")) } });
const homem22 = veste11("homem", { tunica: "#b9b3a6", manto: "#5f6b73", faixa: "#3c464d", barba: 1, cabelo: "#6b4426", pele: 0 });
// a veste dobrada, nas mãos de quem oferece
const veste22 = (s = 1) => g(0, 0, s, `<path d="M-60 0 H60 L190 120 L150 216 L78 150 L118 520 H-118 L-78 150 L-150 216 L-190 120Z" fill="#fdf3da"/><path d="M-60 0 L-190 120 L-150 216 L-78 150 L-118 520 H-34 L-16 60Z" fill="#e8bd5c"/><path d="M-90 262 H90" stroke="#b5762a" stroke-width="24"/><path d="M-112 494 H112" stroke="#b5762a" stroke-width="13" stroke-dasharray="15 12"/><path d="M-158 196 L-184 132 M158 196 L184 132" stroke="#b5762a" stroke-width="12"/><path d="M-32 0 Q0 46 32 0" stroke="#b5762a" stroke-width="11" fill="none"/>`);
const guirl22 = (y, t) => vezes(6, (i) => `<path d="M${-900 + i * 480} ${y} q240 ${n1(120 + S(t * 1.5 + i) * 8)} 480 0" stroke="#6b8a4a" stroke-width="10" fill="none"/>` + vezes(6, (j) => { const u = (j + 0.5) / 6; return `<circle cx="${n1(-900 + i * 480 + u * 480)}" cy="${n1(y + 4 * u * (1 - u) * 60 + S(t * 1.5 + i) * 4)}" r="17" fill="${["#ff8fa6", "#ffd95a", "#fff", "#f0a05a"][(i + j) % 4]}"/>`; }));
const sala22 = (c, t) => salaDoRei19(c, t) + cam(c, guirl22(290, t), 0.96);
const palacio22 = (n, luz = 0) => (c, t) => colinas(c, t, n) + cam(c, casarao20(800, 1090, 1.25, luz, "#f6e3b4") + g(800, 690, 1, `<path d="M0 0 V-190" stroke="#8a5a34" stroke-width="14"/><path d="M0 -190 Q70 ${n1(-214 + S(t * 3) * 10)} 150 -176 Q80 ${n1(-140 + S(t * 3) * 10)} 0 -112Z" fill="#2f6f7a"/><circle cy="-196" r="13" fill="#f2c14e"/>`) + trilha5);
const convite22 = (s = 1) => g(0, 0, s, `<rect x="-70" y="-44" width="140" height="88" rx="8" fill="#fdf3da"/><path d="M-44 -18 H44 M-44 4 H26" stroke="#a5855a" stroke-width="8" stroke-linecap="round"/><circle cx="34" cy="26" r="17" fill="#c23a34"/><rect x="-82" y="-54" width="22" height="108" rx="10" fill="#c9a062"/><rect x="60" y="-54" width="22" height="108" rx="10" fill="#c9a062"/>`);
const herod22 = veste11("homem2", { tunica: "#3f7a5a", manto: "#a83a5a", faixa: OURO, pele: 0, cabelo: "#5a3216", barba: 0 });
const doutor22 = veste11("homem", { tunica: "#dfe9e4", manto: "#2f7f78", faixa: "#d9a94a", turbante: "#fbf3e0", barba: 1, cabelo: "#4a2c18", pele: 1 });
const tabua22 = (x, y, s, ini = 0) => g(x, y, s, `<path d="M-120 170 V-90 Q-120 -190 0 -190 Q120 -190 120 -90 V170Z" fill="#b9b0a4"/><path d="M-120 170 V-90 Q-120 -190 0 -190 Q20 -190 36 -186 Q-84 -170 -84 -80 V170Z" fill="#d3cbbf"/>${vezes(5, (i) => `<path d="M-66 ${-100 + i * 52} H${66 - (i % 2) * 30}" stroke="#857b6e" stroke-width="12" stroke-linecap="round"/>`)}`);
const praca22 = (n, o) => (c, t) => vila(c, t, n, o);
const coracao22 = (x, y, s, cor) => g(x, y, s, `<circle r="110" fill="url(#clarao)"/><path d="M0 56 C-104 -12 -70 -96 0 -46 C70 -96 104 -12 0 56Z" fill="${cor}"/><path d="M-46 -36 q12 -20 32 -10" stroke="#fff" stroke-opacity=".7" stroke-width="8" fill="none" stroke-linecap="round"/>`);
const planos = [];
