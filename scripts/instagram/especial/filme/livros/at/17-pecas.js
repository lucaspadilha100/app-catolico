// inclui: 16-pecas.js
// peças de Atos 17: Tessalônica, Bereia, Atenas, o Areópago e o altar ao Deus desconhecido
const B17 = (f, v, t, d, o = {}) => ({ f: `${v}${f}`, ref: `At 17,${v}`, t, d, ...o });
const jasao17 = veste9("homem", { tunica: "#e4d3a6", manto: "#4f8a8a", faixa: "#2f5c5c", pele: 1, cabelo: "#5a351c", barba: 1 }, 3.3);
const TESSA17 = [
  veste9("homem", { tunica: "#dcd3b0", manto: "#5a7a5f", faixa: "#3b5340", pele: 1, cabelo: "#2a1a0c", barba: 2, turbante: "#e9dcb8" }, 1.5),
  veste9("idoso", { tunica: "#e6dcc4", manto: "#7a5f7f", faixa: "#4f3d54", pele: 0, turbante: "#c9b48a" }, 2.9),
  veste9("homem2", { tunica: "#d6dcc0", manto: "#b0724a", faixa: "#74482c", pele: 2, cabelo: "#17100a", turbante: "#efe3c2" }, 4.6),
];
const CIUME17 = [
  veste9("homem", { tunica: "#d2cba8", manto: "#6f5a6f", faixa: "#483a4a", pele: 1, cabelo: "#5c5048", barba: 2, turbante: "#d9c79a" }, 2.0),
  veste9("homem", { tunica: "#cfd0b8", manto: "#4f6578", faixa: "#334452", pele: 0, cabelo: "#4a2c16", barba: 1, turbante: "#b5895a" }, 5.0),
];
const RALE17 = [
  veste9("homem2", { tunica: "#b59a72", manto: "#b59a72", faixa: "#5f4a30", pele: 1, cabelo: "#3a2413", bagunca: 1 }, 1.2),
  veste9("homem", { tunica: "#9aa07a", manto: "#9aa07a", faixa: "#565c3f", pele: 0, cabelo: "#8a4f26", barba: 1, bagunca: 1 }, 3.9),
  veste9("homem2", { tunica: "#a98a94", manto: "#a98a94", faixa: "#5f4650", pele: 3, cabelo: "#17100a" }, 6.0),
];
const NOBRE17 = [
  veste9("mulher2", { tunica: "#f0e6d2", manto: "#5f9a8a", faixa: OURO, pele: 0, cabelo: "#6a4426" }, 2.5),
  veste9("mulher2", { tunica: "#efe0ea", manto: "#b5688a", faixa: OURO, pele: 1, cabelo: "#2a1a10" }, 4.8),
  veste9("mulher", { tunica: "#efe6d0", manto: "#c9964a", veu: "#eed9a8", faixa: OURO, pele: 1, cabelo: "#3a2413" }, 7.0),
];
const POLIT17 = [
  veste9("homem", { tunica: "#e6ead8", manto: "#c2954a", faixa: "#7a5a26", pele: 1, cabelo: "#9a948c", barba: 1 }, 1.9),
  veste9("homem2", { tunica: "#e3e6ea", manto: "#6f9a7f", faixa: "#466553", pele: 0, cabelo: "#6a4426" }, 4.0),
];
const BEREIA17 = [
  veste9("homem", { tunica: "#e2d6ae", manto: "#5f7fa0", faixa: "#3d5570", pele: 1, cabelo: "#3a2413", barba: 2, turbante: "#efe6cf" }, 1.1),
  veste9("idoso", { tunica: "#e9e2cc", manto: "#8a9a5a", faixa: "#5a6638", pele: 2, calvo: 1 }, 2.7),
  veste9("mulher", { tunica: "#efdcc0", manto: "#a86a7a", veu: "#e0b8a8", faixa: "#6f4250", pele: 0, cabelo: "#5a351c" }, 4.3),
  veste9("homem2", { tunica: "#dfe3cc", manto: "#c98a4a", faixa: "#85582c", pele: 1, cabelo: "#5a351c" }, 5.9),
  veste9("menino", { tunica: "#a9c08a", manto: "#a9c08a", faixa: "#667a4f", pele: 1, cabelo: "#3a2413" }, 7.5),
];
const EPIC17 = [
  veste9("homem2", { tunica: "#f0dccb", manto: "#d9906a", faixa: "#8f5638", pele: 0, cabelo: "#b5813a" }, 1.7),
  veste9("homem", { tunica: "#efe6d2", manto: "#7fa8a0", faixa: "#4c6e68", pele: 1, cabelo: "#6a4426", barba: 1 }, 4.2),
];
const ESTO17 = [
  veste9("homem", { tunica: "#cfcabb", manto: "#6f7480", faixa: "#454953", pele: 0, cabelo: "#8f8a84", barba: 2 }, 2.8),
  veste9("idoso", { tunica: "#d9d4c4", manto: "#7a6a58", faixa: "#4c4136", pele: 1, calvo: 1 }, 5.6),
];
const dionisio17 = veste9("homem", { tunica: "#e9e6da", manto: "#4f5f94", faixa: OURO, pele: 1, cabelo: "#5c5048", barba: 1 }, 3.5);
const damaris17 = veste9("mulher2", { tunica: "#dcefe4", manto: "#cf7a5a", faixa: "#8a4a34", pele: 0, cabelo: "#3a2413" }, 6.4);
const AREO17 = [
  veste9("idoso", { tunica: "#e6e2d4", manto: "#8a8f6f", faixa: "#5a5e46", pele: 0, calvo: 1 }, 1.4),
  veste9("homem", { tunica: "#e2dccb", manto: "#a5806a", faixa: "#6c5040", pele: 1, cabelo: "#a09a92", barba: 2 }, 3.0),
  veste9("idoso", { tunica: "#dfe0d6", manto: "#6f8a94", faixa: "#475c64", pele: 1 }, 5.2),
  veste9("homem2", { tunica: "#e9e0c8", manto: "#8f7a9a", faixa: "#5c4c64", pele: 0, cabelo: "#7a736b" }, 7.7),
];

const temploG17 = (s = 1, cs = ["#f3e6c8", "#dcc79c", "#c9a878"]) => g(0, 0, s, `<rect x="-250" y="-18" width="500" height="20" fill="${cs[1]}"/><rect x="-228" y="-36" width="456" height="20" fill="${cs[0]}"/><rect x="-206" y="-190" width="412" height="156" fill="${cs[2]}"/>${vezes(8, (i) => `<rect x="${-210 + i * 57}" y="-190" width="22" height="156" fill="${cs[0]}"/>`)}<rect x="-226" y="-212" width="452" height="26" fill="${cs[0]}"/><path d="M-236 -212 L0 -284 L236 -212Z" fill="${cs[1]}"/><path d="M-170 -218 L0 -268 L170 -218Z" fill="${cs[2]}"/>`);
const CORES17 = { dia: { a: "#efdfbc", b: "#d8bf92", tel: "#c9704c", c: "#a3b884", ch: "#e0caa0", m: "#3f9fd0" }, tarde: { a: "#e6b48a", b: "#c9936c", tel: "#a8553e", c: "#a98a6c", ch: "#cda27c", m: "#c98a68" }, ouro: { a: "#f0d29a", b: "#dcb478", tel: "#c07848", c: "#c2a46a", ch: "#e2c48c", m: "#dca068" }, noite: { a: "#6c71a4", b: "#545a8c", tel: "#40446e", c: "#3a4868", ch: "#4b4f7a", m: "#27518a" }, madrugada: { a: "#c4acc0", b: "#a48ea8", tel: "#865c70", c: "#8c84a0", ch: "#b49aa6", m: "#6f7fae" } };
// Tessalônica: a cidade do porto, com a torre branca e o mar
const tessal17 = (n = "dia") => (c, t) => { const q = CORES17[n]; return ceu9(c, t, n) + cam(c, `<path d="M-1300 960 Q-600 760 60 900 Q500 700 1000 860 Q1600 740 2400 960 V1200 H-1300Z" fill="${q.c}"/><rect x="-1400" y="900" width="4100" height="260" fill="${q.m}"/>${vezes(14, (i) => `<path d="M${n1(-900 + i * 230 + S(t + i) * 12)} ${926 + (i % 3) * 34} q28 -10 56 0" stroke="#fff" stroke-opacity=".55" stroke-width="6" fill="none" stroke-linecap="round"/>`)}${g(260 + t * 6, 930, 0.34, barco(t))}`, 0.4) + cam(c, vezes(10, (i) => i === 4 || i === 5 ? "" : g(-760 + i * 270, 1080, 1.2, casa(210, 260 + (i % 3) * 80, i % 2 ? q.a : q.b, { luz: n === "noite" && i % 2 ? 0.8 : 0 }) + `<path d="M-120 ${-256 - (i % 3) * 80} L0 ${-316 - (i % 3) * 80} L120 ${-256 - (i % 3) * 80}Z" fill="${q.tel}"/>`)) + g(420, 1086, 1, `<path d="M-90 0 V-470 H90 V0Z" fill="${q.a}"/><path d="M40 0 V-470 H90 V0Z" fill="#000" opacity=".08"/>${vezes(5, (i) => `<rect x="${-100 + i * 42}" y="-506" width="30" height="40" fill="${q.a}"/>`)}<path d="M-26 -300 V-350 Q0 -380 26 -350 V-300Z M-26 -120 V-170 Q0 -200 26 -170 V-120Z" fill="${n === "noite" ? "#ffd98a" : "#6b4a34"}"/>`), 0.7) + cam(c, `<path d="M-1300 1090 H2400 V2500 H-1300Z" fill="${q.ch}"/>${vezes(30, (i) => `<path d="M${-1200 + (i % 10) * 370 + Math.floor(i / 10) * 130} ${1130 + Math.floor(i / 10) * 76} h290" stroke="#000" stroke-opacity=".07" stroke-width="8"/>`)}`); };
// Bereia, ao pé do monte, com as fontes e as árvores
const bereia17 = (n = "dia") => (c, t) => { const q = CORES17[n]; return ceu9(c, t, n) + cam(c, `<path d="M-1300 1100 L-500 560 L-120 820 L360 380 L820 800 L1200 520 L2400 1100Z" fill="${n === "dia" ? "#8fa8b0" : q.b}"/><path d="M360 380 L468 478 Q410 500 370 474 Q320 512 262 470Z" fill="#fff" opacity=".85"/>`, 0.35) + cam(c, vezes(9, (i) => i % 3 === 1 ? g(-700 + i * 300, 1080, 1.15, arvore(t, i)) : g(-700 + i * 300, 1080, 1.1, casa(210, 230 + (i % 3) * 60, i % 2 ? q.a : q.b, { luz: n === "noite" && i % 2 ? 0.8 : 0 }) + `<path d="M-120 ${-226 - (i % 3) * 60} L0 ${-286 - (i % 3) * 60} L120 ${-226 - (i % 3) * 60}Z" fill="${q.tel}"/>`)), 0.7) + cam(c, `<path d="M-1300 1090 H2400 V2500 H-1300Z" fill="${n === "dia" ? "#d9cf9a" : q.ch}"/>` + pedrinhas9()); };
// estátua de longe: um bloco sem rosto e sem cor própria
const estatua17 = (k = 0, cor = "#c9c0b2") => `<rect x="-44" y="-80" width="88" height="80" fill="${cor}"/><rect x="-54" y="-92" width="108" height="16" fill="${cor}"/><path d="M-32 -92 Q-40 -190 -22 -222 Q-26 -262 0 -266 Q26 -262 22 -222 Q40 -190 32 -92Z" fill="${cor}"/><path d="${k % 2 ? "M24 -206 Q62 -236 58 -286" : "M-24 -206 Q-60 -180 -50 -130"}" stroke="${cor}" stroke-width="17" fill="none" stroke-linecap="round"/>`;
// Atenas: a Acrópole ao fundo e o pórtico da praça
const atenas17 = (n = "dia", o = {}) => (c, t) => { const q = CORES17[n], p = n === "dia" ? "#d6c6a0" : q.b; return ceu9(c, t, n) + cam(c, `<path d="M-1300 1000 Q-600 760 -100 900 Q100 860 180 720 Q240 600 330 590 H800 Q900 610 950 740 Q1010 880 1300 900 Q1800 780 2500 1000 V1200 H-1300Z" fill="${q.c}"/><path d="M196 740 Q246 610 330 592 H800 Q890 610 940 740 Q880 680 800 690 Q700 660 600 696 Q480 660 380 700 Q270 690 196 740Z" fill="${p}"/>` + g(560, 596, 0.86, temploG17(1, n === "dia" ? undefined : [q.a, q.b, q.tel])), 0.4) + cam(c, vezes(9, (i) => i % 3 === 1 ? g(-760 + i * 300, 1080, 0.95, arvore(t, i, "#7f9a68", "#667f55")) : g(-760 + i * 300, 1080, 1.05, casa(200, 210 + (i % 3) * 50, i % 2 ? q.a : q.b, { luz: n === "noite" && i % 2 ? 0.8 : 0 }) + `<path d="M-114 ${-206 - (i % 3) * 50} L0 ${-262 - (i % 3) * 50} L114 ${-206 - (i % 3) * 50}Z" fill="${q.tel}"/>`)), 0.7) + (o.est ? cam(c, vezes(o.est, (i) => g(-560 + i * (2200 / o.est), 1096, 1.15 + (i % 3) * 0.2, estatua17(i, n === "dia" ? "#cbc3b4" : n === "tarde" ? "#b89a86" : "#c6ae92"))), 0.85) : "") + cam(c, `<path d="M-1300 1096 H2400 V2500 H-1300Z" fill="${q.ch}"/>${vezes(30, (i) => `<path d="M${-1200 + (i % 10) * 370 + Math.floor(i / 10) * 130} ${1136 + Math.floor(i / 10) * 76} h290" stroke="#000" stroke-opacity=".07" stroke-width="8"/>`)}`); };
// o Areópago: a rocha com os degraus e os bancos, e a cidade embaixo
const areopago17 = (n = "dia") => (c, t) => { const q = CORES17[n]; return ceu9(c, t, n) + cam(c, `<path d="M-1300 1000 Q-200 900 180 760 Q240 640 330 630 H800 Q900 650 950 780 Q1300 920 2500 1000 V1200 H-1300Z" fill="${q.c}"/>` + g(570, 636, 0.72, temploG17(1, n === "dia" ? undefined : [q.a, q.b, q.tel])) + vezes(16, (i) => g(-700 + i * 170, 1000 + (i % 3) * 16, 0.5, casa(150, 130 + (i % 3) * 40, i % 2 ? q.a : q.b, { luz: n === "noite" && i % 2 ? 0.8 : 0 }))), 0.4) + cam(c, `<path d="M-1400 1010 L-900 940 L-420 980 L-300 900 L-60 960 H1140 L1300 900 L1500 976 L2000 930 L2500 1010 V2500 H-1400Z" fill="${n === "dia" ? "#cbbfa6" : q.b}"/><path d="M-1300 1040 H-20 L20 1010 H1060 L1100 1040 H2400 V1096 H-1300Z" fill="${n === "dia" ? "#ddd2ba" : q.a}"/><path d="M-1300 1096 H2400 V2500 H-1300Z" fill="${n === "dia" ? "#b9ac92" : q.ch}"/>${vezes(16, (i) => `<path d="M${-1100 + i * 230} ${1130 + (i % 4) * 60} l60 -14 l44 20" stroke="#000" stroke-opacity=".12" stroke-width="8" fill="none"/>`)}`); };
const BANCO17 = [[AREO17[0], -330], [EPIC17[1], -150], [AREO17[1], 40], [AREO17[2], 215], [dionisio17, 820], [AREO17[3], 1000], [ESTO17[0], 1190], [ESTO17[1], 1370]];
const bancoA17 = (t, f = () => ({}), lista = BANCO17) => lista.map(([q, x], i) => quem9(q, x, 1160, 1.5, t, { k: i * 1.9 + 2, ajoelha: 1, dir: x > 540 ? -1 : 1, olhar: 0.6, cara: "sereno", pose: ["sentaMao15", "queixo", "maos", "peito"][i % 4], ...f(i, x) })).join("");
const areo17 = (camera, lista, o = {}) => q15((c, t) => { const emPe = lista(t, 3).map((x) => x[0]); return areopago17(o.n)(c, t) + cam(c, bancoA17(t, o.banco, BANCO17.filter(([q]) => !emPe.includes(q)))); }, camera, lista, o);
const nomeA17 = (txt, t, ini = 0.3, tam = 104) => nome9(txt, 540, DEITADO ? 282 : 296, t, ini, tam);
const sinag17 = (o = {}) => (c, t) => sinagoga(c, t) + (o.cor ? multiplica(o.cor, o.f ?? 0.3) : "");
const casaT17 = (o = {}) => quarto9({ parede: "#e6cfb0", tapete: "#3f7a7a", j: 860, ...o });
// o altar com a inscrição que o texto traz
const altar17 = (s = 1) => g(0, 0, s, `<ellipse rx="230" ry="22" fill="#000" opacity=".16"/><rect x="-210" y="-40" width="420" height="44" rx="6" fill="#b9ad96"/><rect x="-170" y="-330" width="340" height="294" fill="#d8cdb6"/><rect x="60" y="-330" width="110" height="294" fill="#000" opacity=".07"/><rect x="-200" y="-376" width="400" height="50" rx="8" fill="#c6baa2"/><path d="M-200 -376 Q-190 -410 -160 -400 Q-150 -384 -130 -376Z M200 -376 Q190 -410 160 -400 Q150 -384 130 -376Z" fill="#c6baa2"/><text y="-222" text-anchor="middle" font-family="Literata" font-weight="700" font-size="50" fill="#5c4a34">AO DEUS</text><text y="-164" text-anchor="middle" font-family="Literata" font-weight="700" font-size="33" fill="#5c4a34">DESCONHECIDO</text>`);
const globo17 = (x, y, r, t) => { const id = `gl17${Math.round(r)}`; return `<circle cx="${x}" cy="${y}" r="${r + 16}" fill="#fff6d8" opacity=".35"/><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><circle cx="${x}" cy="${y}" r="${r}" fill="#4a9fd0"/><g clip-path="url(#${id})"><g transform="translate(${n1(x + S(t * 0.4) * r * 0.2)} ${y}) scale(${(r / 200).toFixed(3)})"><path d="M-150 -110 Q-80 -170 -20 -120 Q20 -60 -40 -30 Q-20 40 -70 90 Q-120 60 -110 0 Q-180 -40 -150 -110Z M40 -140 Q130 -170 190 -90 Q200 -10 130 0 Q110 80 60 60 Q20 0 60 -50 Q20 -90 40 -140Z M90 110 Q140 90 160 130 Q130 170 90 150Z" fill="#8fbf6a"/><path d="M-230 -40 Q-120 -70 -60 -40 M20 100 Q110 70 220 110" stroke="#fff" stroke-width="20" stroke-linecap="round" opacity=".6" fill="none"/></g><circle cx="${x - r * 0.35}" cy="${y - r * 0.4}" r="${r * 1.1}" fill="#fff" opacity=".1"/></g>`; };
const grupoA17 = (t, x, l, y = 1240, s = 1.95, o = {}) => l.map(([q, dx, ds = 0], i) => [q, x + dx, y + (i % 2) * 8, s + ds, "anda", "riso", { dir: 1, ...o }]);
