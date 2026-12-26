// inclui: 13-pecas.js
// peças do capítulo 14 de Lucas
const L14 = (f, v, ...resto) => ({ ...L13(`q${f}`, v, ...resto), ref: `Lc 14,${v}` });
const anfitriao14 = veste13("fariseu", { tunica: "#f0e2c0", manto: "#2f6f6a", faixa: "#c98f3f", turbante: "#e6c27a", pele: 1, cabelo: "#4a3a2e" }, 2.1);
// o homem hidrópico: inchado, sempre com respeito; larg volta a 1 quando fica curado
const HIDRO14 = { tunica: "#d9b48a", manto: "#5f7f9a", faixa: "#3f5a70", pele: 2, cabelo: "#2a1a10" };
const hidropico14 = (x, y, s, t, larg = 1.24, o = {}) => g(x, y, [s * larg, s], boneco({ tipo: "homem", k: 3.3, voa: 1, ...o, roupa: HIDRO14 }, t)) + (larg > 1.02 ? "" : "");
const senhor14 = veste13("homem", { tunica: "#f3dfae", manto: "#9a3f4a", faixa: "#c98f3f", turbante: "#e8c46a", pele: 2, cabelo: "#7a7068", barba: 2 }, 4.2);
const servo14 = veste13("homem2", { tunica: "#cfe3b5", manto: "#5f8f5a", faixa: "#3f6a3a", pele: 1, cabelo: "#5a3a1f" }, 1.6);
const vaidoso14 = veste13("homem", { tunica: "#e9b8c4", manto: "#7a3f7a", faixa: "#e8c46a", turbante: "#f0c04a", pele: 0, cabelo: "#5a3a1f" }, 3.9);
const humilde14 = veste13("homem2", { tunica: "#c9b08a", manto: "#7a8f6a", faixa: "#4f5f42", pele: 3, cabelo: "#1d120a" }, 5.2);
const noivo14 = veste13("homem2", { tunica: "#fbf0d6", manto: "#c98f3f", faixa: "#9a5f2a", pele: 2, cabelo: "#2a1a10" }, 1.2);
const noiva14 = veste13("mulher", { tunica: "#fff6e6", manto: "#f0c9bf", veu: "#fffaf0", faixa: "#d98a8a", pele: 1, cabelo: "#5c3a1f" }, 2.7);
// os pobres da ceia, cada um com nome próprio de cor e jeito, sempre com dignidade
const cego14 = (x, y, s, t, o = {}) => P("idoso", x, y, s, t, { k: 2.2, cara: "dorme", ...o, roupa: { tunica: "#d3bf98", manto: "#7f8a5f", faixa: "#5a6242", pele: 1 }, mao: `<path d="M8 -70 L34 190" stroke="#7d5230" stroke-width="12" stroke-linecap="round"/>` });
const coxo14 = (x, y, s, t, o = {}) => g(x - 74 * s * (o.dir ?? 1), y, s * 0.95, `<path d="M0 0 V-176 M-26 -176 H26" stroke="#8a5a34" stroke-width="15" stroke-linecap="round"/>`) + P("homem", x, y, s, t, { k: 3.6, ...o, roupa: { tunica: "#e0b07a", manto: "#4f7f8a", faixa: "#2f5560", pele: 3, cabelo: "#1d120a" } });
const aleijado14 = (x, y, s, t, o = {}) => P("homem2", x, y, s, t, { k: 4.7, ...o, roupa: { tunica: "#b9cbe0", manto: "#a8653f", faixa: "#6b3f22", pele: 0, cabelo: "#7a4a26" } }) + g(x, y, [s * (o.dir ?? 1), s], `<path d="M-34 -170 Q-10 -110 30 -104 Q52 -116 40 -164" fill="none" stroke="#fbf3df" stroke-width="13" stroke-linejoin="round"/>`);
const mae14 = (x, y, s, t, o = {}) => P("mulher", x, y, s, t, { k: 5.5, ...o, roupa: { tunica: "#e6c9a0", manto: "#8a6a4a", veu: "#b98a5f", faixa: "#5f4630", pele: 2 } });
const POBRES14 = [cego14, coxo14, mae14, aleijado14];
const almofada14 = (x, y, s, cor = "#c9584a") => g(x, y, s, `<path d="M-130 -10 Q-150 -58 -96 -60 H96 Q150 -58 130 -10 Q120 14 0 14 Q-120 14 -130 -10Z" fill="${cor}"/><path d="M-110 -44 Q0 -30 110 -44" stroke="#fff" stroke-opacity=".4" stroke-width="8" fill="none"/><circle cx="-134" cy="-28" r="13" fill="${OURO}"/><circle cx="134" cy="-28" r="13" fill="${OURO}"/>`);
const guirlanda14 = (y, t) => vezes(5, (i) => `<path d="M${-500 + i * 420} ${y} q210 ${n1(110 + S(t * 1.5 + i) * 8)} 420 0" stroke="#6b8a4a" stroke-width="10" fill="none"/>` + vezes(6, (j) => { const u = (j + 0.5) / 6; return `<circle cx="${n1(-500 + i * 420 + u * 420)}" cy="${n1(y + 4 * u * (1 - u) * 55 + S(t * 1.5 + i) * 4)}" r="17" fill="${["#ff8fa6", "#ffd95a", "#fff", "#f0a05a"][(i + j) % 4]}"/>`; }));
const lustre14 = (x, y, t, k = 0) => `<path d="M${x} -200 V${y - 60}" stroke="#6b4426" stroke-width="8"/>` + lampada13(x, y, 1.3, t, k);
const salaF14 = (n) => (c, t) => casaDentro(c, t, n ? { noite: 1 } : undefined);
const festa14 = (n) => (c, t) => casaDentro(c, t, n ? { noite: 1 } : undefined) + (n ? multiplica("#ffd9a0", 0.35) : "") + cam(c, guirlanda14(250, t) + lustre14(470, 380, t, 0) + lustre14(1010, 440, t, 2) + lustre14(-260, 440, t, 4) + lustre14(1390, 470, t, 5), 0.9);
const COMIDA14 = (t) => [prato13(g(0, -26, 1, pao())), uva13(), prato13(g(0, -26, 0.75, peixe(1, "#7f9fb8"))), g(0, -4, 0.62, jarro13(0, 0, 1, "#c9784a")), prato13(vezes(4, (i) => g(-42 + i * 28, -26 - (i % 2) * 10, 0.62, figo13()))), g(0, -4, 0.8, `<path d="M-32 -74 H32 Q34 -20 0 -12 Q-34 -20 -32 -74Z" fill="#d9a94a"/><path d="M0 -14 V4 M-24 6 H24" stroke="#b5822a" stroke-width="11" stroke-linecap="round"/>`)];
const mesaCheia14 = (x, y, w, t, k = 0) => mesa13(x, y, w, vezes(Math.floor(w / 165), (i) => g(x - w / 2 + 95 + i * 165, y - 18, 0.85, COMIDA14(t)[(i + k) % 6])));
const convite14 = (s = 1) => g(0, 0, s, `<rect x="-52" y="-34" width="104" height="68" rx="8" fill="#f8ecc9"/><rect x="-62" y="-42" width="16" height="84" rx="8" fill="#b5703f"/><rect x="46" y="-42" width="16" height="84" rx="8" fill="#b5703f"/><circle cy="4" r="15" fill="#b8323f"/>`);
const boi14 = (t, k = 0) => vaca(t + k).replaceAll("#c79a6d", ["#c79a6d", "#a8785a", "#d9b48a"][Math.floor(k) % 3]);
const canga14 = `<path d="M-150 -150 Q0 -176 150 -150" stroke="#7d5230" stroke-width="22" fill="none" stroke-linecap="round"/>`;
const poco14 = (x, y, s, dentro = "") => g(x, y, s, `<ellipse cy="-150" rx="190" ry="46" fill="#2a2438"/>${dentro}<path d="M-190 -150 Q-190 -104 0 -104 Q190 -104 190 -150 V0 Q190 44 0 44 Q-190 44 -190 0Z" fill="#b3a698"/>${vezes(9, (i) => `<rect x="${-178 + (i % 5) * 74 + Math.floor(i / 5) * 36}" y="${-84 + Math.floor(i / 5) * 58}" width="62" height="44" rx="12" fill="#978a7e"/>`)}<path d="M-190 -150 Q-190 -104 0 -104 Q190 -104 190 -150" fill="none" stroke="#cfc3b4" stroke-width="22"/>`);
const cena14 = (n = "dia", cor) => rua13(n, cor);
const patio14 = (n = "ouro") => (c, t) => ceu13(c, t, n) + cam(c, monte(860, 50, 0.9, "#c9b07a"), 0.3) + cam(c, vezes(4, (i) => g(-420 + i * 640, 1010, 1.25, palmeira(t, i))) + `<path d="M-1300 780 H2400 V1100 H-1300Z" fill="#e6c08a"/>` + vezes(24, (i) => `<rect x="${-1200 + i * 150 + (i % 2) * 20}" y="${820 + (i % 3) * 80}" width="110" height="44" rx="10" fill="#d3a970" opacity=".6"/>`) + `<rect x="-1300" y="752" width="3700" height="42" fill="#c99b63"/>`, 0.8) + cam(c, chao13("#d9b07c", 1090) + guirlanda14(420, t), 1);
// na ressurreição ninguém traz mais a muleta nem a tipoia
const coxo14x = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 3.6, ...o, roupa: { tunica: "#e0b07a", manto: "#4f7f8a", faixa: "#2f5560", pele: 3, cabelo: "#1d120a" } });
const aleijado14x = (x, y, s, t, o = {}) => P("homem2", x, y, s, t, { k: 4.7, ...o, roupa: { tunica: "#b9cbe0", manto: "#a8653f", faixa: "#6b3f22", pele: 0, cabelo: "#7a4a26" } });
const cego14x = (x, y, s, t, o = {}) => P("idoso", x, y, s, t, { k: 2.2, ...o, roupa: { tunica: "#d3bf98", manto: "#7f8a5f", faixa: "#5a6242", pele: 1 } });
const PATR14 = veste13("idoso", { tunica: "#f0e6cf", manto: "#3f6f5a", faixa: "#c98f3f", calvo: 0, turbante: "#e8c46a", pele: 1 }, 2.8);
const casaF14b = (n = "dia") => (c, t) => ceu13(c, t, n) + cam(c, vezes(9, (i) => g(-560 + i * 290, 1030, 0.9, casa(210, 210 + (i % 3) * 50, ["#e8cfa6", "#f1dcb8", "#dfc297"][i % 3]))), 0.7) + cam(c, chao13(n === "noite" ? "#55507a" : "#dcc08c", 1070));
const rua14 = () => (c, t) => ceu13(c, t, "noite") + cam(c, vezes(9, (i) => g(-700 + i * 330, 1040, 1.05, casa(230, 250 + (i % 3) * 60, ["#8b7f9c", "#7c7192", "#93879f"][i % 3], { luz: i % 2 }))), 0.8) + cam(c, chao13("#7a6f95", 1080));
const noiva14b = veste13("mulher2", { tunica: "#f3dcc4", manto: "#7a9a6a", faixa: "#4f6f42", pele: 2, cabelo: "#2a1a10" }, 0.9);
const convidado14c = veste13("mulher", { tunica: "#f0dcc0", manto: "#6f8a5a", veu: "#94ab78", faixa: "#4f6a3c", pele: 1 }, 5.1);
const terra14 = () => (c, t) => ceu13(c, t, "tarde") + cam(c, monte(860, 50, 0.8, "#b58f7a"), 0.3) + cam(c, chao13("#b08a5a", 1000) + vezes(7, (i) => `<path d="M${-500 + i * 330} ${1090 + (i % 3) * 50} l60 20 l40 -14 l70 30" stroke="#8a6840" stroke-width="7" fill="none" stroke-linecap="round"/>`));
const planos = [];
