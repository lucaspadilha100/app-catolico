// inclui: 10-pecas.js
const B11 = (f, v, t, d, o = {}) => ({ f: `${v}${f}`, ref: `At 11,${v}`, t, d, ...o });
const DISCUTE11 = [
  veste9("homem", { tunica: "#d8cba6", manto: "#6a7f8f", faixa: "#45566a", pele: 1, cabelo: "#2a1a0c", barba: 2, turbante: "#efe4c8" }, 1.9),
  veste9("idoso", { tunica: "#e6dabd", manto: "#8a7a4a", faixa: "#5c5030", pele: 0, turbante: "#b5895a" }, 3.6),
  veste9("homem2", { tunica: "#cfd8c4", manto: "#8f5f4a", faixa: "#5f3a2c", pele: 2, cabelo: "#17100a", barba: 1 }, 5.3),
  veste9("mulher", { tunica: "#ead9c8", manto: "#6f8a6a", veu: "#d9c08f", faixa: "#4c6048", pele: 1, cabelo: "#2a1a10" }, 7.1),
];
const agabo11 = veste9("homem", { tunica: "#c9ab78", manto: "#5f4a63", faixa: "#3f3044", pele: 1, cabelo: "#9a9088", barba: 2, longo: 1 }, 4.3);
const CIRENE11 = [
  veste9("homem", { tunica: "#e6b95a", manto: "#2f7f86", faixa: "#1f565c", pele: 3, cabelo: "#17100a", barba: 1 }, 2.7),
  veste9("homem2", { tunica: "#d9e0c0", manto: "#c2683f", faixa: "#7f3f24", pele: 1, cabelo: "#5a351c" }, 6.3),
  veste9("mulher2", { tunica: "#d98a5a", manto: "#d9b45a", faixa: "#8a6a2a", pele: 3 }, 8.4),
];
const ANT11 = [
  GREGO9[0],
  veste9("mulher2", { tunica: "#f1e2c8", manto: "#c0625a", faixa: "#7f3a34", pele: 0, cabelo: "#8a5527" }, 1.4),
  veste9("idoso", { tunica: "#f1ead8", manto: "#7f9a5a", faixa: "#546a38", pele: 1, calvo: 1 }, 3.9),
  GREGO9[2],
  veste9("mulher", { tunica: "#f0d9b0", manto: "#8f6aa0", veu: "#e6cfe0", faixa: "#5f4470", pele: 2, cabelo: "#2a1a10" }, 5.8),
  veste9("menino", { tunica: "#e08a5a", manto: "#e08a5a", faixa: "#8f4f2c", pele: 1, cabelo: "#2a1a0c" }, 7.7),
  veste9("menina", { tunica: "#9fc4a0", manto: "#9fc4a0", faixa: "#5a7f5c", pele: 0, cabelo: "#a5652c" }, 9.1),
];
const lingua11 = (t, k = 0, s = 1) => g(0, 0, s, `<circle cy="-30" r="80" fill="url(#clarao)" opacity=".8"/><path d="M-18 0 Q-32 -36 ${n1(S(t * 9 + k) * 7)} ${n1(-82 - S(t * 13 + k) * 7)} Q32 -36 18 0 Q0 13 -18 0Z" fill="#f0692f"/><path d="M-10 0 Q-17 -24 ${n1(S(t * 9 + k) * 4)} ${n1(-50 - S(t * 13 + k) * 5)} Q17 -24 10 0 Q0 9 -10 0Z" fill="#ffc04a"/>`);
// a casa dos irmãos em Jerusalém
const casaJ11 = (o = {}) => quarto9({ parede: "#e0cba6", tapete: "#6f5a7a", j: 900, ...o });
// a casa em Antioquia, com colunas e a parede esverdeada
const casaA11 = (o = {}) => salaC10({ n: "dia", cor: "#dfe2c6", ...o });
const SAL11 = salaC10({ n: "dia" });
// a parede iluminada pela lamparina, onde as mãos e os bichos viram sombra
const parede11 = (c, t, dentro) => ret("#4a3348") + cam(c, `<rect x="-1200" y="-500" width="3500" height="2900" fill="#7a5648"/><ellipse cx="540" cy="700" rx="760" ry="520" fill="#f2c98a" opacity=".55"/><ellipse cx="540" cy="700" rx="${n1(610 + S(t * 9) * 10)}" ry="${n1(420 + S(t * 9) * 8)}" fill="#ffe3ac"/>` + dentro);
const sombra11 = (b) => vulto(b, "#5c3a34");
// Antioquia vista de fora: o rio, a ponte, a muralha que sobe o monte
const antioquia11 = (n = "dia") => (c, t) => ceu9(c, t, n) + cam(c, `<path d="M-1200 1000 Q-300 420 260 760 Q700 330 1240 640 Q1700 520 2400 1000 V1300 H-1200Z" fill="${n === "dia" ? "#9ab27a" : "#c79a6a"}"/>${vezes(15, (i) => `<rect x="${330 + i * 62}" y="${n1(716 - S((i / 14) * PI) * 170)}" width="46" height="60" rx="3" fill="#e6d0a0"/>`)}`, 0.5) + cam(c, vezes(26, (i) => { const x = -420 + (i % 13) * 160 + (i > 12 ? 70 : 0), y = i > 12 ? 1010 : 930, h = 90 + sem(i) * 90; return `<rect x="${n1(x)}" y="${n1(y - h)}" width="140" height="${n1(h + 60)}" fill="${["#f4e6c6", "#e8d2a4", "#f1dcb8", "#dcc391"][i % 4]}"/><path d="M${n1(x - 8)} ${n1(y - h)} L${n1(x + 70)} ${n1(y - h - 34)} L${n1(x + 148)} ${n1(y - h)}Z" fill="${i % 3 ? "#c9774f" : "#b5654a"}"/><path d="M${n1(x + 54)} ${n1(y - h + 74)} v-34 q14 -18 28 0 v34Z" fill="#6b4632"/>`; }) + `<path d="M400 1080 V840 H680 V1080 H610 V950 Q540 870 470 950 V1080Z" fill="#fbf0d4"/><rect x="380" y="812" width="320" height="34" fill="#e2c896"/><path d="M400 812 L540 740 L680 812Z" fill="#f4e4c0"/>`, 0.8) + cam(c, `<rect x="-1300" y="1060" width="3900" height="90" fill="#5fb0cf"/>${vezes(16, (i) => `<path d="M${n1(((sem(i) * 3400 + t * 40) % 3400) - 1100)} ${n1(1078 + sem(i + 4) * 50)} q30 -8 60 0" stroke="#e6f6fc" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>`)}<path d="M-1300 1140 H2500 V2500 H-1300Z" fill="${n === "dia" ? "#dcc894" : "#d9b078"}"/><path d="M390 1150 V1050 H690 V1150 Q540 1030 390 1150Z" fill="#cdb07c"/><path d="M430 1150 L650 1150 L900 2400 H140Z" fill="#edd9ac"/>` + pedrinhas9());
// Tarso, ao pé dos montes, com o rio
const tarso11 = (n = "dia") => (c, t) => ceu9(c, t, n) + cam(c, `<path d="M-1300 1150 L-700 760 L-420 900 L20 600 L330 860 L640 660 L1010 900 L1400 700 L2400 1150Z" fill="${n === "dia" ? "#9db4c0" : "#b98f86"}"/><path d="M20 600 L122 686 Q74 700 44 680 Q10 712 -16 680 Q-52 706 -82 670Z M640 660 L722 713 Q690 730 660 712 Q626 738 604 712 Q578 724 560 712Z" fill="#fff" opacity=".9"/>`, 0.5) + cam(c, vezes(8, (i) => g(-520 + i * 290, 1100, 1.2, casa(190, 210 + sem(i) * 110, ["#efe0bc", "#e2c99a", "#f6ead0"][i % 3]))) + g(70, 1110, 1, palmeira(t)) + g(1010, 1110, 1.1, palmeira(t, 2)), 0.85) + cam(c, `<path d="M-1300 1096 H2400 V2500 H-1300Z" fill="#dcc592"/>` + pedrinhas9());
const pano11 = (t, w = 620, h = 330, cor = "#8a6f54") => { const b = S(t * 1.7) * 8; return `<path d="M${-w / 2} ${-h} H${w / 2} V${n1(-30 + b)} Q${w / 4} ${n1(-4 - b)} 0 ${n1(-26 + b)} Q${-w / 4} ${n1(-50 + b)} ${-w / 2} ${n1(-22 - b)}Z" fill="${cor}"/>${vezes(5, (i) => `<path d="M${-w / 2 + 30 + i * (w / 5)} ${-h} V-40" stroke="#6b5340" stroke-width="16" opacity=".55"/>`)}`; };
// a oficina de tendas de Saulo
const oficina11 = (n = "dia") => (c, t) => tarso11(n)(c, t) + cam(c, `<path d="M-170 1150 V560 M1250 1150 V560" stroke="#7a5230" stroke-width="30"/>${g(540, 890, 1, pano11(t, 1480, 370))}<path d="M-260 1150 V500 M1330 1150 V500" stroke="#7a5230" stroke-width="26"/><path d="M-330 520 Q540 380 1410 520 L1500 640 Q540 520 -420 640Z" fill="#a98a66"/><path d="M-420 640 ${vezes(12, (i) => `q80 46 160 ${i < 6 ? -20 : 20}`)}" stroke="#7a5f44" stroke-width="12" fill="none"/>`);
const saco11 = (cor = "#b98a55", s = 1) => g(0, 0, s, `<path d="M-46 0 Q-66 -56 -20 -92 H20 Q66 -56 46 0 Q0 14 -46 0Z" fill="${cor}"/><path d="M-22 -92 Q-34 -120 -12 -124 Q0 -112 12 -124 Q34 -120 22 -92Z" fill="${cor}"/><path d="M-24 -92 H24" stroke="#6b4426" stroke-width="9" stroke-linecap="round"/>`);
const moedas11 = (n = 5) => vezes(n, (i) => `<ellipse cx="${-40 + ((i * 37) % 90)}" cy="${-8 - Math.floor(i / 3) * 12}" rx="19" ry="9" fill="#e9b949" stroke="#b5832a" stroke-width="4"/>`);
const arcaDaColeta11 = (n = 8) => `<path d="M-150 0 V-110 H150 V0Z" fill="#9a6a40"/><path d="M-150 -110 L-170 -190 H130 L150 -110Z" fill="#7a5230"/><path d="M-138 -112 L-154 -176 H122 L138 -112Z" fill="#5c3b22"/>${g(-30, -112, 1.5, moedas11(n))}<path d="M-150 -40 H150" stroke="#d9b060" stroke-width="12"/><rect x="-18" y="-66" width="36" height="42" rx="5" fill="#d9b060"/>`;
const moeda11 = (t) => { const b = 0.93 + 0.07 * C(t * 1.6); return `<g transform="scale(${b.toFixed(3)} 1)"><circle r="270" fill="#b5832a"/><circle r="252" fill="#e9b949"/><circle r="222" fill="none" stroke="#b5832a" stroke-width="7" stroke-dasharray="3 17" stroke-linecap="round"/><path d="M-70 176 Q-40 130 -52 86 Q-104 60 -110 -30 Q-104 -146 14 -150 Q98 -146 104 -66 L140 -2 Q142 12 114 14 L112 40 L118 52 L108 64 Q112 104 60 98 Q44 136 74 176Z" fill="#cf9a35"/><path d="M-104 -46 Q0 -120 104 -84" stroke="#8f6a1f" stroke-width="11" fill="none"/>${vezes(8, (i) => `<ellipse transform="translate(${-92 + i * 26} ${n1(-52 - S((i / 7) * PI * 0.8) * 52)}) rotate(${-50 + i * 9})" rx="21" ry="9" fill="#8f6a1f"/>`)}<circle cx="70" cy="-34" r="7" fill="#8f6a1f"/><path d="M112 40 Q96 44 86 40" stroke="#8f6a1f" stroke-width="6" fill="none"/></g>`; };
const mistura11 = (a, b, u) => { const h = (q, i) => parseInt(q.slice(1 + i * 2, 3 + i * 2), 16); return "#" + [0, 1, 2].map((i) => Math.round(lerp(h(a, i), h(b, i), u)).toString(16).padStart(2, "0")).join(""); };
// a seara que seca
const seara11 = (t, u, o = {}) => { const cor = mistura11("#e2b13f", "#a5916c", u), ch = mistura11("#c9a04a", "#c9a27a", u); return `<path d="M-1300 1050 H2400 V2500 H-1300Z" fill="${ch}"/>` + vezes(3, (r) => vezes(34, (i) => { const x = -900 + i * 88 + r * 30, y = 1090 + r * 74, k = S(t * 1.5 + i * 0.5 + r) * lerp(12, 4, u) + u * (22 + 40 * sem(i + r * 7)), h = lerp(170, 120, u); return `<path d="M${x} ${y} Q${x} ${n1(y - h * 0.6)} ${n1(x + k)} ${n1(y - h)}" stroke="${cor}" stroke-width="9" fill="none"/><ellipse transform="translate(${n1(x + k)} ${n1(y - h - 12)}) rotate(${n1(k)})" rx="${n1(lerp(12, 7, u))}" ry="${n1(lerp(34, 22, u))}" fill="${cor}"/>`; })) + op(u, vezes(7, (i) => `<path d="M${-600 + i * 330} ${1290 + (i % 3) * 40} l60 26 l34 -20 l50 40 M${-540 + i * 330} ${1316 + (i % 3) * 40} l-14 50" stroke="#8f6f50" stroke-width="7" fill="none" stroke-linecap="round"/>`)); };
// a toalha já no chão do terraço, só a frente e as pontas, para Pedro espiar por cima
const toalhaPerto11 = (t) => { const b = S(t * 1.5) * 7; return [-1, 1].map((l) => `<path d="M${l * 330} -250 L${l * 200} -1900" stroke="#fffdf0" stroke-width="8"/>`).join("") + `<path d="M-330 -250 Q-300 ${n1(-20 + b)} -170 0 H170 Q300 ${n1(-20 + b)} 330 -250 Q180 ${n1(-190 + b)} 0 ${n1(-186 + b)} Q-180 ${n1(-190 + b)} -330 -250Z" fill="#fffaf0"/><path d="M-330 -250 Q-180 ${n1(-190 + b)} 0 ${n1(-186 + b)} Q180 ${n1(-190 + b)} 330 -250" stroke="#dcc08c" stroke-width="12" fill="none"/><path d="M-120 -10 Q-170 -100 -220 -170 M0 -6 V-150 M120 -10 Q170 -100 220 -170" stroke="#e9dcc0" stroke-width="9" fill="none"/>${[-1, 1].map((l) => `<circle cx="${l * 330}" cy="-250" r="17" fill="#fff" stroke="#dcc08c" stroke-width="8"/>`).join("")}`; };
const ANCIAO11 = [
  veste9("idoso", { tunica: "#e9dfc8", manto: "#5f6f4f", faixa: "#3f4c34", pele: 1, turbante: "#d9b878" }, 2.6),
  veste9("idoso", { tunica: "#dccfb0", manto: "#9a6a4a", faixa: "#64422c", pele: 2, calvo: 1 }, 4.7),
];
const sonhoJudeia11 = (t) => sonho(DEITADO ? 930 : 740, DEITADO ? 400 : 390, 0.9, "jud11", `<rect x="-400" y="-400" width="800" height="800" fill="#f3d9a8"/><path d="M-400 90 H400 V400 H-400Z" fill="#cfa878"/>` + g(-120, 100, 0.8, casa(150, 150, "#e9cf9f")) + g(150, 100, 0.8, casa(170, 180, "#dcc08c")) + DISCUTE11[3](-60, 200, 0.95, t, { pose: "peito", cara: "triste" }) + P("menino", 60, 205, 0.95, t, { pose: "peito", cara: "triste", k: 4 }), -1);
