// inclui: 20-pecas.js
// peças de Mateus 21: a jumenta com o jumentinho, a figueira, os dois filhos e a vinha arrendada
const M21 = (f, v, t, d, o = {}) => ({ f: `${v}${f}`, ref: `Mt 21,${v}`, t, ...(Array.isArray(d) ? { usa: d } : { d }), ...o });
const C21 = C20;
// a mãe e o filhote, sempre os dois juntos
const par21 = (t, x, y, s, o = {}) => { const e = o.dir ?? 1; return g(x, y, [s * e, s], burrico(t, { cabresto: 1, ...o.mae })) + g(x + (o.dx ?? 235) * s * e, y + 14, [s * 0.62 * e, s * 0.62], burrico(t, { k: 1.3, cabresto: 0, ...o.filho })); };
// Jesus no jumentinho e a jumenta ao lado
const rei21 = (x, y, s, t, o = {}) => g(x + (o.mx ?? -300) * s, y - 26, s * 1.12, burrico(t, { k: 2, anda: o.anda, mantas: ["#e0a63a", "#7a5aa0"] })) + montado(x, y, s, t, { ...o });
const ramo21 = (n, x, y, s, t, o = {}) => quem(n, x, y, s, t, { pose: "balancaRamo", cara: "riso", olhar: 0.6, cima: 0.2, mao: g(0, 0, 0.72, palma(1, -24 + S(t * 8 + (o.k ?? 0)) * 16)), ...o });
const zac21 = veste11("idoso", { tunica: "#d9c9a0", manto: "#4f7358", faixa: "#d9a94a", pele: 1, cabelo: "#b9b0a0", calvo: 0, turbante: "#f1e6cc", barba: 2 });
const rolinho21 = `<rect x="-120" y="-70" width="240" height="170" rx="8" fill="#fbf0d4"/><path d="M-86 -34 H86 M-86 0 H60 M-86 34 H80 M-86 66 H20" stroke="#8a5a34" stroke-width="10" stroke-linecap="round"/><path d="M-128 -86 V116 M128 -86 V116" stroke="#b5793f" stroke-width="20" stroke-linecap="round"/>`;
const cegoM21 = veste11("homem", { tunica: "#dcd0b0", manto: "#5f8f86", faixa: "#3d5f59", barba: 1, pele: 0, cabelo: "#8a5527" });
const coxoM21 = veste11("homem2", { tunica: "#e6d2b4", manto: "#a3663f", faixa: "#6b3f22", barba: 0, pele: 3, cabelo: "#17100a" });
const cegaM21 = veste11("idosa", {});
// os dois filhos: o primeiro, de tranças de sol e túnica laranja; o segundo, de cabelo escuro e túnica verde-mar
const pai21 = veste11("idoso", { tunica: "#efe3c4", manto: "#8a5a9a", faixa: "#d9a94a", pele: 0, calvo: 0, cabelo: "#cfc8ba", turbante: "#fff3da", barba: 2 });
const filhoA21 = veste11("homem2", { tunica: "#f0c68a", manto: "#c9702f", faixa: "#7a3f1a", barba: 0, pele: 2, cabelo: "#2a1a0c" });
const filhoB21 = veste11("homem2", { tunica: "#d3e6df", manto: "#2f8a7f", faixa: "#1f5f57", barba: 0, pele: 0, cabelo: "#8a5527" });
const publicano21 = veste11("homem", { tunica: "#e6cf9a", manto: "#4f7f5a", faixa: "#d9a94a", turbante: "#c94f3f", barba: 1, pele: 0, cabelo: "#5a3a1f" });
const mulherA21 = veste11("mulher", { tunica: "#f0d9c4", manto: "#b5566f", faixa: "#7a3348", veu: "#b5566f", pele: 0 });
const mulherB21 = veste11("mulher", { tunica: "#efe3c4", manto: "#6f8f4a", faixa: "#4a5f30", veu: "#d9b45a", pele: 3 });
const casaPai21 = (n) => (c, t) => colinas(c, t, n) + cam(c, casarao20(830, 1090, 1.1, n === "tarde" ? 0.7 : 0) + trilha5);
const templo21 = (n, o) => (c, t) => atrio(c, t, n, o);
const gal21 = (n) => (c, t) => galeria(c, t, n);
const rede21 = (x, y, s, t) => g(x, y, s, `<path d="M-300 -330 V60 M300 -330 V60" stroke="#7d5230" stroke-width="26" stroke-linecap="round"/><path d="M-300 -240 Q0 ${n1(20 + S(t * 1.6) * 8)} 300 -240" stroke="#c98a4a" stroke-width="10" fill="none"/><path d="M-262 -214 Q0 ${n1(130 + S(t * 1.6) * 8)} 262 -214 Q0 ${n1(-20 + S(t * 1.6) * 8)} -262 -214Z" fill="#e6cfa0"/>`);
const mar21 = (c, t) => cam(c, ceu("dia"), 0.08) + nuvens11(c, t, "dia") + cam(c, `<path d="M-2000 960 H3000 V3000 H-2000Z" fill="#3f93c4"/>` + vezes(12, (i) => `<path d="M${n1(-420 + i * 170 + S(t * 1.4 + i) * 34)} ${1000 + (i % 4) * 66} q46 -20 92 0 q46 20 92 0" stroke="#dff3fa" stroke-width="9" fill="none" stroke-linecap="round" opacity=".75"/>`), 0.9);
const lazaro21 = veste11("homem", { tunica: "#e6d3a6", manto: "#5f8f7a", pele: 3, cabelo: "#5a3520", barba: 1, faixa: "#8a5a2e" });
const marta21 = veste11("mulher", { tunica: "#f0c98a", manto: "#b5603f", veu: "#f3e3c3", faixa: "#8a4a2a", pele: 3, cabelo: "#4a2c18" });
const mariaB21 = veste11("mulher", { tunica: "#dfe8c6", manto: "#4f8f5a", veu: "#7fae74", faixa: "#2f5f3a", pele: 3, cabelo: "#4a2c18" });
const planos = [];
