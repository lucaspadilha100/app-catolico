// inclui: 12-pecas.js
// peças de Atos 21, 22 e 23: o mapa da viagem, a praia de Tiro, a casa de Filipe, o templo, a escadaria da fortaleza, a gente de Jerusalém
// peças de outros capítulos
Object.assign(ELENCO, {
  joaoS: ["fariseu", { tunica: "#efe6d2", manto: "#3f6f86", faixa: "#d9b060", turbante: "#e4ecec", cabelo: "#5a3a1f", pele: 1, barba: 1 }, 4.1],
  alexandre: ["fariseu", { tunica: "#ecdcc0", manto: "#9a6a3a", faixa: "#6b4426", turbante: "#f3e2bc", cabelo: "#17100a", pele: 2, barba: 1 }, 6.3],
  ch1: ["fariseu", CHEFES[1], 3.1], ch2: ["fariseu", CHEFES[2], 5.2], ch3: ["fariseu", CHEFES[3], 7.3], ch4: ["fariseu", CHEFES[4], 9.4],
  escriba: ["fariseu", { tunica: "#e3dcc8", manto: "#6f7a5a", faixa: "#4a5238", turbante: "#efe8d6", cabelo: "#4a3018", pele: 0, barba: 1 }, 2.7],
  magistrado: ["homem", { tunica: "#efe4cb", manto: "#35596b", faixa: OURO, turbante: "#d9b060", pele: 3, cabelo: "#2a1a0c", barba: 1 }, 3.9],
  sacer: ["idoso", { tunica: "#fffaf0", manto: "#f0e6cc", faixa: "#3f6f9a", turbante: "#fffdf5", calvo: 0, cabelo: "#e8e2d4", pele: 1 }, 5.8],
  sacer2: ["homem", { tunica: "#fffaf0", manto: "#e6dcc4", faixa: "#4f8a6a", turbante: "#fffdf5", cabelo: "#3b2412", pele: 3 }, 9.1],
  sacer3: ["homem", { tunica: "#fffaf0", manto: "#ece2ca", faixa: "#8a5a9a", turbante: "#fffdf5", cabelo: "#6b4423", pele: 2, barba: 2 }, 1.9],
  g0: ["homem", { tunica: "#6a6f5a", manto: "#3f4658", faixa: "#c9a062", turbante: "#9a9484", pele: 1, cabelo: "#2a1a0c" }, 3.2],
  g1: ["homem", { tunica: "#7a5f4a", manto: "#3f4658", faixa: "#c9a062", turbante: "#9a9484", pele: 3, cabelo: "#17100a", barba: 0 }, 5.3],
  g2: ["homem", { tunica: "#6a6f5a", manto: "#3f4658", faixa: "#c9a062", turbante: "#9a9484", pele: 0, cabelo: "#54361d" }, 7.4],
  g3: ["homem", { tunica: "#7a5f4a", manto: "#3f4658", faixa: "#c9a062", turbante: "#9a9484", pele: 2, cabelo: "#17100a" }, 9.5],
  m1: ["mulher", { tunica: "#f0cfa0", manto: "#b5653f", veu: "#c97a4a", faixa: "#7a4022", pele: 2, cabelo: "#2a1a10" }, 1.3],
  m2: ["mulher", { tunica: "#e9d9b8", manto: "#7a8f4a", veu: "#8fa65a", faixa: "#55662f", pele: 1, cabelo: "#3a2413" }, 2.6],
  m3: ["mulher2", {}, 3.4],
  m4: ["mulher", { tunica: "#f3dcc8", manto: "#a05a7a", veu: "#b56a8a", faixa: "#6f3a54", pele: 0, cabelo: "#6b3f22" }, 4.9],
  m5: ["mulher", { tunica: "#e6dcee", manto: "#6f5a9a", veu: "#8a72b5", faixa: "#4a3a6f", pele: 3, cabelo: "#2a1a10" }, 6.2],
  v1: ["idosa", {}, 7.1],
  v2: ["idosa", { tunica: "#d9c7a8", manto: "#a5654a", veu: "#f0e6d2", faixa: "#6b3f2c", pele: 2 }, 8.3],
  h1: ["homem", { tunica: "#8fae6c", manto: "#c98a3f", faixa: "#6b4a22", pele: 1, cabelo: "#2e1d10" }, 1.8],
  h2: ["homem2", { tunica: "#c9743f", manto: "#4f6a5a", faixa: "#33463b", pele: 4, cabelo: "#120c08" }, 2.9],
  h3: ["homem", { tunica: "#6f8fb5", manto: "#e0c890", faixa: "#4a6283", pele: 3, cabelo: "#8a5527" }, 4.2],
  h4: ["idoso", { tunica: "#d9cba8", manto: "#7a6a4f", faixa: "#54472f" }, 5.5],
  h5: ["homem", { tunica: "#a9789a", manto: "#e9d3a0", faixa: "#6f4a63", pele: 2, cabelo: "#17100a", turbante: "#efe0c0" }, 6.8],
  h6: ["homem2", { tunica: "#e0b060", manto: "#7a4a5a", faixa: "#54303c", pele: 0, cabelo: "#6b4423" }, 8.1],
  c1: ["menino", {}, 2.2], c2: ["menina", {}, 3.7], c3: ["menino2", {}, 5.1], c4: ["menina2", {}, 6.6],
});
const CORES21 = { dia: ["#fff8e6", "#eadcb8", "#8a5a2e"], ouro: ["#ffeec2", "#e6c78a", "#8a5226"], tarde: ["#f7cf9c", "#d49a6a", "#6f3f26"], noite: ["#8f93b8", "#6a6f9a", "#33304f"], madrugada: ["#e9c9bd", "#b995a3", "#5c4050"] };
const PEDRA21 = { dia: ["#f3e6c6", "#e2cfa2", "#cbb486"], ouro: ["#f8dca2", "#e8c17a", "#cfa35c"], tarde: ["#e2ab7c", "#c98a60", "#a86c4c"], noite: ["#565c8c", "#474d7c", "#383d68"], madrugada: ["#e0c0b6", "#c9a3a2", "#a98694"] };
const fachada21 = (s = 1, n = "dia") => { const [a, b, p] = CORES21[n]; return g(0, 0, s, `<rect x="-230" y="-196" width="460" height="196" fill="${b}"/><rect x="-150" y="-320" width="300" height="320" fill="${a}"/><path d="M-164 -336 H164 V-306 H-164Z" fill="${OURO}"/>${vezes(9, (i) => `<path d="M${-156 + i * 37} -336 l9 -26 l9 26Z" fill="${OURO}"/>`)}<path d="M-240 -208 H-150 V-186 H-240Z M150 -208 H240 V-186 H150Z" fill="${OURO}"/>${[-122, -70, 70, 122].map((x) => `<rect x="${x - 15}" y="-270" width="30" height="270" fill="${a}"/><rect x="${x + 4}" y="-270" width="11" height="270" fill="#000" opacity=".12"/><rect x="${x - 21}" y="-282" width="42" height="16" fill="${OURO}"/>`).join("")}<path d="M-46 0 V-190 Q0 -236 46 -190 V0Z" fill="${p}"/><path d="M-46 0 V-190 Q0 -236 46 -190 V0" fill="none" stroke="${OURO}" stroke-width="10"/><path d="M-250 0 H250 V14 H-250Z M-270 14 H270 V28 H-270Z" fill="${b}"/>`); };
const coluna21 = (x, y, h, s, n = "dia") => { const [a, b] = PEDRA21[n]; return g(x, y, s, `<rect x="-62" y="-24" width="124" height="28" rx="6" fill="${b}"/><rect x="-42" y="${-h}" width="84" height="${h - 20}" fill="${a}"/><path d="M-18 ${-h} V-24 M8 ${-h} V-24" stroke="${b}" stroke-width="6"/><rect x="20" y="${-h}" width="22" height="${h - 20}" fill="#000" opacity=".09"/><rect x="-60" y="${-h - 16}" width="120" height="34" rx="8" fill="${OURO}"/>`); };
const lajes21 = (n) => { const [, b, d] = PEDRA21[n]; return `<path d="M-1200 1070 H2300 V2400 H-1200Z" fill="${b}"/>${vezes(5, (i) => `<path d="M-1200 ${1100 + i * i * 22 + i * 34} H2300" stroke="${d}" stroke-width="${4 + i}" opacity=".55"/>`)}${vezes(15, (i) => `<path d="M${n1(540 + (i - 7) * 130)} 1070 L${n1(540 + (i - 7) * 330)} 1700" stroke="${d}" stroke-width="5" opacity=".45"/>`)}`; };
const atrio21 = (c, t, n = "dia", o = {}) => { const [a, b, d] = PEDRA21[n]; return cam(c, ceu(n), 0.08) + (n === "noite" ? cam(c, estrelas(t, 80, 900), 0.12) : cam(c, nuvem(-220 + t * 14, 330, 1) + nuvem(820 + t * 9, 240, 0.8), 0.2)) + cam(c, clarao(540, 700, 620, 0.35) + g(540, 1010, 1.75, fachada21(1, n)), 0.45) + cam(c, [-1, 1].map((l) => { const x = 540 + l * 760; return `<rect x="${x - 460}" y="560" width="920" height="80" fill="${b}"/><rect x="${x - 470}" y="540" width="940" height="28" fill="${OURO}"/><rect x="${x - 460}" y="640" width="920" height="400" fill="${d}" opacity=".75"/>${vezes(6, (i) => coluna21(x - 400 + i * 160, 1050, 400, 1, n))}`; }).join("") + `<path d="M-900 1040 H2000 V1090 H-900Z" fill="${a}"/>`, 0.7) + (o.meio ?? "") + cam(c, lajes21(n)); };
const galeria21 = (c, t, n = "dia", o = {}) => { const [a, b, d] = PEDRA21[n]; return ret(d) + cam(c, `<rect x="-900" y="-300" width="2900" height="1400" fill="${b}"/>${vezes(7, (i) => `<path d="M${-620 + i * 390} 1080 V560 Q${-500 + i * 390} 420 ${-380 + i * 390} 560 V1080Z" fill="${{ dia: "#a9dcf3", ouro: "#ffe6a8", tarde: "#f7b278", noite: "#1a2a5c", madrugada: "#f2b8a0" }[n]}"/>`)}`, 0.5) + cam(c, `<rect x="-900" y="180" width="2900" height="110" fill="${a}"/><rect x="-900" y="280" width="2900" height="26" fill="${OURO}"/>` + vezes(5, (i) => coluna21(-360 + i * 450, 1090, 790, 1.1, n)), 0.8) + cam(c, lajes21(n)) + (o.semLuz ? "" : vezes(3, (i) => feixe(120 + i * 420, 200, -60 + i * 420, 1300, 60, 150, 0.22))); };
// o conselho no ano de Ananias: os saduceus à esquerda, os fariseus à direita, o sumo sacerdote no meio
Object.assign(ELENCO, {
  sumo21: ["fariseu", { tunica: "#f7f2e6", manto: "#dcc692", faixa: "#3f5f9a", turbante: "#fbf7ec", cabelo: "#d6cfc2", barba: 2 }, 3.7],
  sad1: ["homem", { tunica: "#f0e2c0", manto: "#9a4f4a", faixa: "#d9a94a", pele: 1, cabelo: "#6b6058", barba: 2 }, 1.3],
  sad2: ["idoso", { tunica: "#efe3c6", manto: "#b5743f", faixa: "#d9a94a", pele: 0, cabelo: "#dcd5ca", barba: 2, calvo: 1 }, 5.2],
  sad3: ["homem", { tunica: "#f3e8cc", manto: "#7a4460", faixa: "#d9a94a", pele: 2, cabelo: "#2a1a10", barba: 1 }, 2.6],
  sad4: ["homem2", { tunica: "#f0e4c8", manto: "#a5673f", faixa: "#d9a94a", pele: 1, cabelo: "#4a2c16", barba: 1 }, 7.1],
  far1: ["fariseu", { tunica: "#e3dcc6", manto: "#3f6a7a", faixa: "#2c4a56", turbante: "#e9e2cf", cabelo: "#3a2616", pele: 1, barba: 2 }, 4.4],
  far2: ["fariseu", { tunica: "#dfe2cf", manto: "#4f7a58", faixa: "#34543c", turbante: "#efe8d2", cabelo: "#8d8379", pele: 2, barba: 2 }, 6.2],
  far3: ["fariseu", { tunica: "#e6dccb", manto: "#5a5a92", faixa: "#3e3e68", turbante: "#f1ead6", cabelo: "#efeae0", pele: 0, barba: 2 }, 2.1],
  far4: ["fariseu", { tunica: "#e2dcc9", manto: "#6f6a4a", faixa: "#4c4832", turbante: "#e6dfc8", cabelo: "#22150c", pele: 2, barba: 1 }, 8.3],
});
const FRENTE21 = ["sad1", "sad2", "sad4", "sad3", "sumo21", "far1", "far3", "far2", "far4"];
const plenario21 = (c, t, f = () => ({}), o = {}) => {
  const some = (x) => o.vao && Math.abs(x - o.vao[0]) < o.vao[1];
  return conselho(c, t) + cam(c, feixe(200, -300, 60, 1300, 90, 260, 0.22) + feixe(900, -300, 1040, 1300, 90, 260, 0.22))
    + cam(c, vezes(11, (i) => { const x = -545 + i * 217; return some(x) ? "" : at((x < 540 ? "sad" : "far") + (((i * 3) % 4) + 1), x, 752, 0.94, t + i * 1.7, { k: i * 1.3 + 20, dir: x < 540 ? 1 : -1, olhar: 0.5, cara: "serio", pose: ["maos", "cruzados", "peito"][i % 3], ...f(i + 20, "tras", x) }); })
      + `<rect x="-900" y="694" width="2900" height="150" fill="#5a4f74"/><rect x="-900" y="684" width="2900" height="24" fill="#8a7ca4"/>`
      + FRENTE21.map((q, i) => { const x = -328 + i * 217; return some(x) || o.sem?.includes(q) ? "" : at(q, x, 902, 1.14, t, { dir: x < 540 ? 1 : -1, olhar: 0.5, cara: "serio", pose: ["maos", "peito", "cruzados", "maos"][i % 4], ...f(i, q, x) }); }).join("")
      + `<rect x="-900" y="836" width="2900" height="344" fill="#665a84"/><rect x="-900" y="824" width="2900" height="26" fill="#a698b2"/>${vezes(14, (i) => `<rect x="${-860 + i * 208}" y="880" width="176" height="190" rx="14" fill="#574c74"/>`)}<path d="M-900 1172 H2000" stroke="#7a6f96" stroke-width="14"/>`);
};
const salaPerto21 = (t, x = 540, z = 1.32) => conselho([x, 740, z], t) + feixe(780, -260, 420, 1500, 110, 420, 0.26);
const PAREDES21 = {
  conselho: ["#7a6f96", "#6a5f86", "#574e70", "#8a5a34", "#4a3f62"],
  carcere: ["#5b5f86", "#4a4e74", "#3c4064", "#5a4632", "#20233f"],
  carcereDia: ["#b9a48c", "#a58f76", "#8f7a62", "#6b4a30", "#3f342c"],
  casa: ["#e3c594", "#d3b07c", "#b58a58", "#8a5a34", "#ffdf9e"],
  noite: ["#565a8a", "#474b78", "#3d4168", "#6b4a34", "#ffcf86"],
};
const porta21 = (c, t, u, o = {}) => {
  const [m, p, ch, f, d] = PAREDES21[o.tipo ?? "conselho"], w = 214 * (1 - 0.86 * u);
  return ret(m) + (o.ceu ? cam(c, ceu(o.ceu), 0.08) + (o.ceu === "noite" ? cam(c, estrelas(t, 70, 600), 0.1) : "") : "") + cam(c, `<rect x="-1200" y="${o.ceu ? 330 : -500}" width="3500" height="1700" fill="${m}"/>${o.ceu ? `<rect x="-1200" y="306" width="3500" height="36" fill="${p}"/>` : ""}${vezes(27, (i) => { const x = -1120 + (i % 9) * 400 + (Math.floor(i / 9) % 2) * 190, y = 420 + Math.floor(i / 9) * 230; return x > 90 && x < 850 ? "" : `<rect x="${x}" y="${y}" width="230" height="84" rx="14" fill="${p}" opacity=".7"/>`; })}<clipPath id="vao4"><path d="M326 1134 V640 Q540 400 754 640 V1134Z"/></clipPath><g clip-path="url(#vao4)"><rect x="300" y="380" width="480" height="780" fill="${d}"/>${o.luz ? clarao(540, 900, 520 * o.luz, 1) : ""}${o.dentro ?? ""}${[-1, 1].map((l) => `<g transform="translate(${540 - l * 214} 0) scale(${l} 1)"><path d="M0 1134 V560 L${n1(w)} ${n1(500 + 50 * u)} V1134Z" fill="${f}"/><path d="M${n1(w * 0.3)} 1134 V560 M${n1(w * 0.65)} 1134 V540" stroke="#000" stroke-opacity=".2" stroke-width="8"/><path d="M0 760 H${n1(w)} M0 1000 H${n1(w)}" stroke="${o.tipo?.startsWith("carcere") ? "#2b2c3c" : "#b58a4a"}" stroke-width="22"/>${u < 0.5 ? `<circle cx="${n1(w - 26)}" cy="890" r="15" fill="none" stroke="${o.tipo?.startsWith("carcere") ? "#9aa0ae" : OURO}" stroke-width="8"/>` : ""}</g>`).join("")}</g><path d="M326 1134 V640 Q540 400 754 640 V1134" fill="none" stroke="${p}" stroke-width="40"/>${(o.tochas ?? 1) ? [150, 930].map((x, i) => g(x, 800, 1, `<path d="M-20 6 H20 L8 60 H-8Z" fill="#c9973a"/>${chama(t + i, 1)}`)).join("") : ""}<path d="M-1200 1124 H2300 V2400 H-1200Z" fill="${ch}"/>${vezes(9, (i) => `<path d="M-1200 ${1160 + i * 50} H2300" stroke="#000" stroke-opacity=".08" stroke-width="6"/>`)}`);
};
const muitos21 = (t, linhas, o = {}) => linhas.map(([y, s], r) => vezes(Math.ceil(2500 / (88 * s)), (j) => gente15(-700 + j * 88 * s + (r % 2) * 44 * s, y + sem(j + r * 17) * 14, s, j + r * 47 + (o.k ?? 0), t, { frente: 1, ...o }))).join("").replaceAll("M-6 -76 q6 -5 12 0", o.serio ? "M-7 -77 h14" : "M-9 -81 q9 9 18 0");
const perto21 = (a, b, x = 540, y = 820) => (t, d) => zum(t, d, a, b, x, y);
const lado21 = (x0, x1, z = 1.02, y = 785) => (t, d) => [lerp(x0, x1, ease(t / d) * 0.5 + (t / d) * 0.5), y, z];
const q21 = (fundo, camera, lista, o = {}) => (t, d) => { const c = camera(t, d); return fundo(c, t) + (o.tras ? o.tras(t, d, c) : "") + cam(c, gente9(t, ...lista(t, t / d, d))) + (o.sobre ? o.sobre(t, d, c) : ""); };
const nomeNoAlto21 = (txt, x, t, ini = 0.3, tam = 100) => nome9(txt, x, DEITADO ? 322 : 390, t, ini, tam);
POSES.levaCarta21 = (t) => ({ d: [96, -168 + S(t * 3) * 3], e: [-58, -80] });
POSES.leCarta21 = (t) => ({ d: [58, -132 + S(t * 2) * 2], e: [-58, -132 + S(t * 2) * 2], frente: 1 });
POSES.sentaMao21 = (t) => ({ d: [44, -104 + S(t * 2) * 2], e: [-44, -104 + S(t * 2 + 1) * 2], frente: 1 });
const FAR21 = [
  veste9("homem", { tunica: "#e4dcc2", manto: "#3f5f6f", faixa: "#2a424e", pele: 1, cabelo: "#2a1a0c", barba: 2, turbante: "#f3ead2" }, 1.7),
  veste9("homem", { tunica: "#d6d2b8", manto: "#6b5a7a", faixa: "#473a54", pele: 2, cabelo: "#17100a", barba: 1, turbante: "#e6d3a6" }, 4.2),
  veste9("idoso", { tunica: "#ece2c8", manto: "#8a6a3f", faixa: "#5c4526", pele: 0, turbante: "#cfd8d0" }, 6.8),
];
const PRES21 = [
  veste9("idoso", { tunica: "#e6dcc6", manto: "#4f6a7a", faixa: "#334853", pele: 3, calvo: 1 }, 3.2),
  veste9("homem", { tunica: "#d9c79a", manto: "#8a5f3a", faixa: "#5c3d22", pele: 1, cabelo: "#9a9088", barba: 2 }, 5.7),
  veste9("idoso", { tunica: "#dfe0cc", manto: "#7a6a8a", faixa: "#4f4360", pele: 0, calvo: 0 }, 7.9),
];
const conc21 = (o = {}) => (c, t) => cenaculo(c, t, { noite: o.n === "noite" ? 1 : 0 }) + (o.n === "tarde" ? ret("#ffb066", 0.13) : "") + cam(c, `<rect x="-1200" y="1004" width="3500" height="30" rx="8" fill="#cda66c"/><rect x="-1200" y="1034" width="3500" height="116" fill="#b58a54"/>${vezes(12, (i) => `<path d="M${-1100 + i * 290} 1034 V1150" stroke="#96703f" stroke-width="7"/>`)}<path d="M40 1176 H1040 L1210 1430 H-130Z" fill="#4f7f7a" opacity=".85"/><path d="M76 1196 H1004 L1150 1406 H-70Z" fill="none" stroke="#f0c98a" stroke-width="9" opacity=".8"/>`) + (o.n === "noite" ? multiplica("#5f5c9c", 0.55) + cam(c, [[-190, 700], [1270, 700]].map(([x, y]) => clarao(x, y, 640, 0.7) + g(x, y, 1.1, `<path d="M-46 0 H50 L28 46 H-24Z" fill="#8a5a34"/>` + chama(t))).join("")) : cam(c, feixe(140, 420, 420, 1330, 80, 300, 0.26) + feixe(840, 420, 700, 1330, 80, 300, 0.2)));
const BANCO21 = [[PRES21[0], -400], ["tome", -225], [ANCIAO11[0], -50], ["andre", 125], ["joao", 292], [FAR21[0], 792], [ANCIAO11[1], 962], [FAR21[1], 1132], ["mateus", 1302], [PRES21[1], 1475]];
const banco21 = (t, f = () => ({}), lista = BANCO21) => lista.map(([q, x], i) => quem9(q, x, 1172, 1.55, t, { k: i * 1.7 + 1, ajoelha: 1, dir: x > 540 ? -1 : 1, olhar: 0.6, cara: "sereno", pose: ["maos", "sentaMao21", "peito", "maos", "sentaMao21"][i % 5], ...f(i, x) })).join("");
const sala21 = (camera, lista, o = {}) => q21((c, t) => conc21(o)(c, t) + cam(c, banco21(t, o.banco, o.lista)), camera, lista, o);
const rolinho21 = (s = 1, r = 20) => g(0, 0, s, `<rect x="-17" y="-84" width="34" height="128" rx="14" fill="#f3e2b4" stroke="#c9a062" stroke-width="5"/><path d="M-17 -26 H17" stroke="#8a4a3a" stroke-width="10"/><circle cy="-20" r="9" fill="#8a4a3a"/>`, r);
const folha21 = (t, s = 1) => g(0, 0, s, `<path d="M-66 -40 Q0 -54 66 -40 V52 Q0 40 -66 52Z" fill="#f8ecc9" stroke="#c9a062" stroke-width="5"/>${vezes(4, (i) => `<path d="M-46 ${-20 + i * 18} H${36 - (i % 2) * 18}" stroke="#7d5a38" stroke-width="6" stroke-linecap="round"/>`)}`);
const naCarta21 = (c) => { const [x, y, w, h] = VISTA, e = DEITADO ? 74 : 40; return c + `<radialGradient id="perg15" cx=".5" cy=".44" r=".72"><stop offset=".55" stop-color="#f3dfae" stop-opacity="0"/><stop offset="1" stop-color="#f3dfae" stop-opacity=".95"/></radialGradient><rect ${QUADRO} fill="url(#perg15)"/>` + [x + e / 2, x + w - e / 2].map((q) => `<rect x="${q - e / 2}" y="${y}" width="${e}" height="${h}" fill="#c9a062"/><rect x="${q - e / 2}" y="${y}" width="${e * 0.3}" height="${h}" fill="#fff" opacity=".22"/><rect x="${q + e * 0.22}" y="${y}" width="${e * 0.28}" height="${h}" fill="#000" opacity=".14"/>`).join(""); };
const noBarco21 = (t, l, s = 0.98) => l.map(([q, x, cara, pose]) => quem9(q, x, 34, s, t, { cara: cara ?? "riso", pose: pose ?? "peito", dir: 1, olhar: 0.5 })).join("");
const grupo21 = (t, l, s = 0.34, o = {}) => g(0, 0, s, l.map((q, i) => quem9(q, (i - (l.length - 1) / 2) * 124, 0, 1, t, { anda: "anda", dir: 1, cara: "riso", ...o })).join(""));
const pombo21 = (t, k = 0, o = {}) => { const v = (t * 0.7 + k) % 2, b = o.bica && v < 0.5 ? 34 * Math.abs(S(v * 12)) : 0; return `<path d="M-8 0 v20 M12 0 v20" stroke="#c9705a" stroke-width="7" stroke-linecap="round"/><path d="M-98 -26 Q-60 -60 -14 -62 Q40 -62 46 -26 Q34 8 -8 8 Q-50 6 -98 -26Z" fill="#a9b0bf"/><path d="M-92 -28 Q-44 -52 8 -34 Q-22 -4 -92 -28Z" fill="#7f879a"/><path d="M-70 -30 l22 10 M-46 -36 l22 12" stroke="#59607a" stroke-width="6"/>` + g(30, -46, 1, `<path d="M-22 20 Q-20 -22 0 -36 Q26 -30 22 10Z" fill="#8a9a9f"/><circle cx="6" cy="-38" r="21" fill="#9aa3b5"/><circle cx="12" cy="-42" r="5" fill="${TINTA}"/><path d="M25 -40 l22 7 l-22 6Z" fill="#e0a85a"/>`, b); };
const batiza21 = (t, quem, ministro, x, o = {}) => (o.rio ? (q) => q + g(x + 230, 1262, 1.25, jarro("#c9663f")) : (q) => tanque10(x, 1215, o.w ?? 250, t, semSombra10(q)))(quem(x + 20, 1240, o.s ?? 2, t, { dir: -1, ajoelha: 0.7, pose: "ora", cara: "reza", ...(o.q ?? {}) })) + ministro(x - 270, 1232, 2.05, t, { pose: "batiza28", mao: conchaD, cara: "sereno", olhar: 0.7, dir: 1 }) + batismo9(x - 8, 874, t, 90, 330);
const cenas21 = (cap) => {
  let ant;
  return (v, f, txt, fundo, camera, lista, mais) => {
    const livre = typeof camera !== "function", o = (livre ? camera : mais) ?? {}, { tras, sobre, frente, ...r } = o;
    const tr = o.tr ?? (livre || fundo !== ant ? "funde" : undefined);
    ant = livre ? undefined : fundo;
    const d = livre ? fundo : (t, d) => { const c = camera(t, d); return fundo(c, t) + (tras ? tras(t, d, c) : "") + cam(c, gente9(t, ...lista(t, t / d, d))) + (sobre ? sobre(t, d, c) : ""); };
    return { f: `${v}${f}`, ref: `At ${cap},${v}`, t: txt, ...r, tr: tr || undefined, d };
  };
};
const vai21 = (a, b, t, ini, dur) => lerp(a, b, ease((t - ini) / dur));
const naBarca21 = (t, l) => l.map(([q, x, o = {}], i) => quem9(q, x, -26, 0.92, t, { dir: 1, cara: "feliz", olhar: 0.6, ...(ELENCO[q] ? {} : { k: i * 2 + 1 }), ...o })).join("");
const trofimo21 = veste9("homem", { tunica: "#e8d6c8", manto: "#9a5577", faixa: "#683750", pele: 0, cabelo: "#c9a05a", barba: 0 }, 7.6);
const coberta21 = (t, s = 1) => g(0, 0, s, `<ellipse rx="130" ry="16" fill="#000" opacity=".18"/><path d="M-100 0 V-120 H100 V0Z" fill="#b9b2a6"/><rect x="-120" y="-140" width="240" height="28" rx="6" fill="#cfc9bd"/><path d="M-70 -138 Q-84 -300 -40 -390 Q0 -440 40 -390 Q84 -300 70 -138Z" fill="#a59d90"/><path d="M-30 -140 Q-40 -290 -14 -400 M24 -140 Q40 -280 14 -402" stroke="#8d857a" stroke-width="9" fill="none"/>`);
const fumo21 = (x, y, t, cor = "#8d8a94") => vezes(9, (i) => { const u = (sem(i) + t * 0.22) % 1; return `<circle cx="${n1(x + S(u * 6 + i) * 40 * u + 20)}" cy="${n1(y - u * 420)}" r="${n1(20 + 54 * u)}" fill="${cor}" opacity="${(0.42 * (1 - u)).toFixed(2)}"/>`; });
PAREDES21.templo = ["#ead9ae", "#d3bd8a", "#cdb27e", "#a8743a", "#fff3cf"];
const nome21 = (txt, x = 540, ini = 0.3, tam = 100, y = DEITADO ? 322 : 390) => (t) => nome9(txt, x, y, t, ini, tam);

// ---- gente ----
const FILHAS21 = [
  veste9("mulher", { tunica: "#f1e2c4", manto: "#7f9a6a", veu: "#a3b884", faixa: "#566b45", pele: 2, cabelo: "#2a1a0c" }, 2.1),
  veste9("mulher", { tunica: "#f3dcc4", manto: "#b86a4a", veu: "#d98f6a", faixa: "#7f432c", pele: 1, cabelo: "#2a1a0c" }, 4.3),
  veste9("mulher", { tunica: "#efe6d8", manto: "#8a6aa8", veu: "#b79ccb", faixa: "#5c4474", pele: 2, cabelo: "#2a1a0c" }, 6.5),
  veste9("menina2", { tunica: "#e8c25a", manto: "#e8c25a", faixa: "#9a7424", pele: 2, cabelo: "#2a1a0c" }, 8.7),
];
const mnasao21 = veste9("idoso", { tunica: "#f0e2bf", manto: "#b8733c", faixa: "#7d4a22", pele: 1, calvo: 1 }, 3.4);
const TIRO21 = [
  veste9("homem", { tunica: "#e6d3a8", manto: "#8f4f6f", faixa: "#5f3248", pele: 1, cabelo: "#2a1a0c", barba: 1 }, 1.6),
  veste9("mulher", { tunica: "#f0dcc0", manto: "#5f8a70", veu: "#d9b27a", faixa: "#3f5f4c", pele: 1, cabelo: "#2a1a10" }, 3.2),
  veste9("homem2", { tunica: "#d8dcc0", manto: "#b5703f", faixa: "#754625", pele: 3, cabelo: "#17100a" }, 4.8),
  veste9("mulher2", { tunica: "#e9cfae", manto: "#a8587f", faixa: "#6c3650", pele: 3, cabelo: "#17100a" }, 6.4),
  veste9("idosa", { tunica: "#e2d6c6", manto: "#8a7a6a", veu: "#efe6d4", faixa: "#5d5146", pele: 0 }, 7.9),
  veste9("menino", { tunica: "#7fb08a", manto: "#7fb08a", faixa: "#4c7355", pele: 1, cabelo: "#2a1a0c" }, 2.4),
  veste9("menina", { tunica: "#e88f6a", manto: "#e88f6a", faixa: "#9a5438", pele: 3, cabelo: "#17100a" }, 5.6),
  veste9("menino2", { tunica: "#e0b04a", manto: "#e0b04a", faixa: "#8f6a22", pele: 1, cabelo: "#4a2e18" }, 8.2),
];
const cabeludo21 = (tun, man, fx, pele, cab, k, o = {}) => veste9("homem", { tunica: tun, manto: man, faixa: fx, pele, cabelo: cab, barba: 2, longo: 1, ...o }, k);
const VOTO21 = [
  cabeludo21("#dccba0", "#6f8a6a", "#485c45", 1, "#3a2413", 1.8),
  cabeludo21("#e3d6b8", "#8f6f94", "#5f4864", 2, "#17100a", 3.7),
  cabeludo21("#cfc9a8", "#b07a42", "#754f28", 0, "#a5652c", 5.5),
  cabeludo21("#e6dcc6", "#5f7f84", "#3e5558", 3, "#22160c", 7.3),
];
const rapado21 = (i) => (x, y, s, t, o = {}) => VOTO21[i](x, y, s, t, { ...o, roupa: { longo: 0, cabelo: ["#e5b98e", "#c98f63", "#f3cda6", "#a5714a"][i], barba: 0, calvo: 0 } });
const AGIT21 = [
  veste9("homem", { tunica: "#d6cba6", manto: "#6a5a78", faixa: "#443952", pele: 1, cabelo: "#4a3a2c", barba: 2, turbante: "#d2b98a" }, 2.0),
  veste9("homem2", { tunica: "#cfd3b8", manto: "#8f5a3f", faixa: "#5c3826", pele: 2, cabelo: "#17100a", barba: 1 }, 4.4),
  veste9("homem", { tunica: "#e0d2b0", manto: "#4f6a62", faixa: "#334640", pele: 0, cabelo: "#6b3f22", barba: 1, turbante: "#b98a5a" }, 6.6),
];
const cent21 = (x, y, s, t, o = {}) => P("soldado", x, y, s, t, { k: 5.2, cara: "serio", ...o, roupa: { tunica: "#7d4a34", manto: "#3f6f66", faixa: OURO, pele: 3 } });
const trib21 = (x, y, s, t, o = {}) => at("tribuno", x, y, s, t, { cara: "serio", ...o });
const agabo21 = (x, y, s, t, o = {}) => agabo11(x, y, s, t, o);
const NOS21 = (t, x, o = {}, y = 1245) => [["timoteo", x - 250, y - 10, 1.9, "anda", "riso", { dir: 1, ...o }], [trofimo21, x - 70, y - 4, 1.95, "anda", "feliz", { dir: 1, ...o }], ["lucas", x + 120, y, 1.95, "anda", "riso", { dir: 1, pose: "leva", mao: g(0, 40, 0.6, saco11()), ...o }], [paulo, x + 320, y + 5, 2.05, "anda", "riso", { dir: 1, ...o }]];
// o povo: rostos de gente comum, tristes, inquietos ou atentos
const POVO21 = ["h4", "m2", "h1", "v1", "h5", "m1", "h3", "m4", "h6", "v2", "h2", "m5"];
const povo21 = (t, l, f = () => ({})) => l.map(([i, x, y, s], k) => at(POVO21[i % 12], x, y, s, t, { dir: x > 540 ? -1 : 1, olhar: 0.6, cara: "triste", pose: ["maos", "peito", "noPeito", "queixo"][k % 4], ...f(i, k, x) })).join("");

// ---- o cinto de Paulo ----
const COR_CINTO21 = "#7a3a22";
const semCinto21 = (x, y, s, t, o = {}) => paulo(x, y, s, t, { ...o, roupa: { faixa: "#3f7a5a", ...(o.roupa ?? {}) } });
const cintoSolto21 = (t, k = 0) => `<path d="M0 0 Q${n1(-20 + S(t * 3 + k) * 6)} 60 ${n1(-6 + S(t * 3 + k + 1) * 8)} 128 M0 0 Q${n1(22 + S(t * 3 + k) * 6)} 50 ${n1(20 + S(t * 3 + k + 2) * 8)} 104" stroke="${COR_CINTO21}" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M0 0 Q${n1(-20 + S(t * 3 + k) * 6)} 60 ${n1(-6 + S(t * 3 + k + 1) * 8)} 128" stroke="#a8603f" stroke-width="4" fill="none"/>`;
const NOS_PULSOS21 = `<path d="M-44 -8 Q-13 6 18 -8 M-44 5 Q-13 19 18 5" stroke="${COR_CINTO21}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-13 12 q-14 30 -4 52 M-13 12 q12 22 8 44" stroke="${COR_CINTO21}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
// Ágabo sentado no chão, os pés juntos para a frente; pes e maos (0 a 1) dizem o que já está atado
const agaboNoChao21 = (x, y, s, t, o = {}) => { const T = { tunica: "#c9ab78" }; return g(x, y, s, `<ellipse cy="10" rx="130" ry="17" fill="#000" opacity=".18"/>`) + semSombra12(agabo11(x, y - 34 * s, s, t, { ajoelha: 1, ...(o.maos ? { pose: "amarrado", mao: NOS_PULSOS21 } : { pose: "debruca9" }), cara: "sereno", ...o.q })) + g(x, y, s, `<path d="M-64 -58 Q-74 -14 -40 2 H40 Q74 -14 64 -58 Q0 -40 -64 -58Z" fill="${T.tunica}"/><path d="M-4 -40 V0" stroke="#000" stroke-opacity=".12" stroke-width="7"/><ellipse cx="-23" cy="8" rx="24" ry="13" fill="#d9a57a"/><ellipse cx="25" cy="8" rx="24" ry="13" fill="#d9a57a"/>${o.pes ? `<path d="M-46 -12 Q0 4 46 -12 M-48 0 Q0 16 48 0" stroke="${COR_CINTO21}" stroke-width="11" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="${n1(o.pes * 1.02 + 0.001)} 2"/>` : ""}`); };

// ---- a viagem ----
const LUGAR21 = { Mileto: [70, 250], Cós: [60, 400], Rodes: [210, 520], Pátara: [420, 470], Chipre: [800, 640], Tiro: [1130, 840], Ptolemaida: [1108, 940], Cesareia: [1085, 1045], Jerusalém: [1215, 1175], Fenícia: [1200, 760], Síria: [1330, 560], Antipátride: [1140, 1110], Tarso: [960, 300] };
const TERRA21 = "M-1600 -900 H3200 V2600 H820 Q960 1380 1035 1230 Q1070 1090 1062 1010 Q1068 960 1092 900 Q1098 820 1120 760 Q1140 640 1120 540 Q1150 440 1110 380 Q1040 330 950 350 Q880 330 830 400 Q740 460 650 430 Q600 370 540 400 Q520 470 430 500 Q330 480 280 440 Q200 440 150 380 Q90 340 60 300 Q20 280 10 200 Q-60 120 -60 -20 Q-140 -100 -200 -260 Q-600 -200 -1600 -300Z";
const mapa21 = (c, t, o = {}) => { const pt = (q) => { const r = o.rota, n = r.length - 1, k = Math.min(n - 1, Math.floor(q * n)), v = q * n - k, [x1, y1] = r[k], [x2, y2] = r[k + 1]; return [lerp(x1, x2, v), lerp(y1, y2, v) - (o.arco ?? 10) * 4 * v * (1 - v)]; }, u = cl(o.u ?? 1); let p = ""; if (o.rota) for (let i = 0; i <= 60 * u; i++) p += `${i ? "L" : "M"}${pt(i / 60).map(n1).join(" ")} `; const fim = o.rota ? pt(u) : [0, 0];
  return ret("#9fcbd3") + cam(c, `<rect x="-1700" y="-900" width="5000" height="3600" fill="#9fcbd3"/>${vezes(34, (i) => `<path d="M${n1(-500 + sem(i) * 1500 + S(t + i) * 8)} ${n1(620 + sem(i + 9) * 900)} q20 -14 40 0 t40 0" stroke="#6f9fa8" stroke-width="6" fill="none" stroke-linecap="round" opacity=".6"/>`)}<path d="${TERRA21}" fill="#f3e0b0" stroke="#7da9ae" stroke-width="16"/><path d="${TERRA21}" fill="none" stroke="#fff6da" stroke-width="5"/><path d="M640 650 Q690 590 800 600 Q900 560 960 540 Q930 620 880 650 Q800 700 710 690 Q650 700 640 650Z M160 520 Q200 480 236 520 Q240 570 200 590 Q160 580 160 520Z M-10 420 Q30 396 80 412 Q60 440 10 440Z M-330 560 Q-200 520 -60 580 Q-190 620 -330 600Z" fill="#e6cc8f" stroke="#b9974f" stroke-width="6"/><path d="M1240 700 Q1226 800 1236 900 Q1226 1010 1240 1100 M1240 1100 Q1216 1150 1236 1230 Q1262 1170 1240 1100Z" stroke="#7fb3bf" stroke-width="9" fill="#7fb3bf"/>${[[560, 250], [760, 260], [330, 330], [1180, 420], [1330, 700], [1330, 900], [1010, 120], [1360, 1080], [-90, 40]].map(([x, y]) => `<path d="M${x - 46} ${y} L${x} ${y - 66} L${x + 46} ${y}Z" fill="#d9bd80"/><path d="M${x} ${y - 66} L${x + 46} ${y} H${x + 8}Z" fill="#c4a35f"/>`).join("")}`)
    + cam(c, `<path d="${p}" fill="none" stroke="#b0402e" stroke-width="10" stroke-dasharray="4 22" stroke-linecap="round"/>` + (o.nomes ?? []).map((q, i) => { const s = pop(t, (o.ini ?? 0.1) + i * (o.passo ?? 0.4), 0.4), [x, y] = LUGAR21[q], l = o.lado?.[q] ?? "d", so = ["Chipre", "Fenícia", "Síria"].includes(q); return s <= 0 ? "" : g(x, y, s, (so ? "" : g(0, 0, 0.72, castelinho9)) + `<text x="${l === "d" ? 44 : l === "e" ? -44 : 0}" y="${l === "b" ? 54 : l === "c" ? -58 : 6}" text-anchor="${l === "d" ? "start" : l === "e" ? "end" : "middle"}" font-family="Literata" font-weight="700" font-size="46" fill="#4a2c14" stroke="#f8ecc9" stroke-width="9" stroke-linejoin="round" paint-order="stroke">${q}</text>`); }).join("") + (o.ponta ? g(fim[0], fim[1], 1, o.ponta) : "") + (o.depois ?? "")); };
const barquinho21 = (t, s = 0.26, l = 1) => g(0, 0, [s * l, s], barco(t), S(t * 2) * 5);
const golfinho21 = (t, x, y, s, k = 0) => { const u = ((t * 0.62 + k) % 1), a = u * PI, py = -S(a) * 190, px = lerp(-190, 190, u); return u > 0.98 ? "" : g(x + px * s, y + py * s, s, `<path d="M-96 6 Q-40 -50 40 -34 Q84 -24 112 6 Q84 16 58 14 Q0 44 -96 6Z" fill="#6f8fa8"/><path d="M-40 14 Q20 30 58 14 Q20 6 -40 14Z" fill="#dfeaf0"/><path d="M0 -42 Q8 -78 -26 -84 Q-20 -58 -34 -36Z M-88 4 L-138 -26 L-120 8 L-140 34Z" fill="#59788f"/><circle cx="66" cy="-8" r="6" fill="${TINTA}"/><path d="M72 8 q14 6 28 -2" stroke="#3f5a70" stroke-width="4" fill="none" stroke-linecap="round"/>`, lerp(-46, 46, u)); };
const espirro21 = (x, y, t, k = 0) => { const u = (t * 0.62 + k) % 1, v = Math.min(u, 1 - u) * 8; return v > 1 ? "" : vezes(6, (i) => `<circle cx="${n1(x + (u > 0.5 ? 1 : -1) * 150 + (i - 2.5) * 16)}" cy="${n1(y - 40 * S(v * PI) * (0.5 + sem(i)))}" r="7" fill="#fff" opacity="${n1(1 - v)}"/>`); };
// a praia de Tiro: a cidade na ilha, o molhe e a areia; o barco à espera
const tiro21 = (n = "dia", o = {}) => (c, t) => { const [mr, on, ar] = { dia: ["#3f9fd0", "#dff3fd", "#efd6a0"], ouro: ["#dfa766", "#fff0cc", "#edc98e"], tarde: ["#c98a68", "#ffe3c0", "#deb083"], madrugada: ["#a98aa8", "#f3dce6", "#dcbfa8"] }[n], [a, b, e] = { dia: ["#f1dfb8", "#dcc190", "#8a6844"], ouro: ["#f3d49c", "#dcb074", "#85552f"], tarde: ["#dba67a", "#bd855f", "#7a4c38"], madrugada: ["#cfa9a4", "#ad8590", "#6c4c60"] }[n];
  return ceu9(c, t, n) + cam(c, `<rect x="-1500" y="800" width="4300" height="380" fill="${mr}"/>${vezes(26, (i) => `<path d="M${n1(((sem(i) * 3300 + t * (24 + sem(i + 3) * 30)) % 3300) - 1100)} ${n1(840 + sem(i + 8) * 250)} q34 -10 68 0" stroke="${on}" stroke-opacity=".6" stroke-width="6" fill="none" stroke-linecap="round"/>`)}${o.semCidade ? "" : `<path d="M-900 860 Q-500 800 60 850 L330 868 H-900Z" fill="${b}"/>${vezes(12, (i) => g(-560 + i * 74, 850 + (i % 3) * 6, 0.62, `<rect x="-62" y="${-150 - (i * 67) % 130}" width="124" height="${160 + (i * 67) % 130}" fill="${i % 2 ? a : b}"/><rect x="-14" y="${-116 - (i * 67) % 130}" width="28" height="38" rx="13" fill="${e}"/>`))}<path d="M-620 872 V820 ${vezes(24, () => "h20 v-16 h20 v16 ")} V872Z" fill="${a}"/>`}`, 0.5) + (o.barco === 0 ? "" : cam(c, g((o.bx ?? 880) + (o.bv ?? 0) * t, 1090 + S(t * 1.6) * 8, o.bs ?? 0.95, barco(t, o.gente ?? ""), S(t * 1.4) * 2), 0.85)) + cam(c, `<path d="M-1300 1130 Q${n1(200 + S(t) * 20)} ${n1(1112 + S(t * 1.3) * 8)} 900 1134 T2400 1126 V2500 H-1300Z" fill="${ar}"/><path d="M-1300 1130 Q${n1(200 + S(t) * 20)} ${n1(1112 + S(t * 1.3) * 8)} 900 1134 T2400 1126" stroke="#fff" stroke-opacity=".75" stroke-width="12" fill="none"/>${vezes(12, (i) => g(-440 + i * 170, 1190 + (i % 4) * 44, 0.5 + (i % 3) * 0.12, i % 3 ? `<ellipse rx="26" ry="8" fill="#000" opacity=".07"/>` : concha21(i)))}`); };
const concha21 = (k = 0) => `<path d="M-30 6 Q-34 -30 0 -36 Q34 -30 30 6 Q0 16 -30 6Z" fill="${["#f6d9cc", "#f2e2c4", "#e9c3b6"][k % 3]}"/><path d="M0 10 V-32 M-10 10 L-18 -26 M10 10 L18 -26" stroke="#c98f7a" stroke-width="4" stroke-linecap="round"/>`;
const porto21 = (n = "dia", o = {}) => (c, t) => tiro21(n, o)(c, t) + cam(c, `<rect x="-1300" y="1124" width="3700" height="1400" fill="${{ dia: "#cfb58a", ouro: "#d3ac74", tarde: "#b98a66", madrugada: "#a98a92" }[n]}"/><path d="M-1300 1124 H2400 V1150 H-1300Z" fill="#fff" opacity=".28"/>${vezes(30, (i) => `<rect x="${-1280 + (i % 10) * 360 + (Math.floor(i / 10) % 2) * 170}" y="${1166 + Math.floor(i / 10) * 74}" width="320" height="58" rx="10" fill="#000" opacity=".06"/>`)}`);
const anfora21 = (cor = "#c0653f") => `<ellipse cy="2" rx="40" ry="8" fill="#000" opacity=".16"/><path d="M-10 0 Q-48 -50 -40 -104 Q-34 -134 -16 -144 V-166 H16 V-144 Q34 -134 40 -104 Q48 -50 10 0Z" fill="${cor}"/><path d="M-16 -154 Q-50 -150 -40 -112 M16 -154 Q50 -150 40 -112" stroke="${cor}" stroke-width="10" fill="none"/><path d="M-42 -90 H42" stroke="#fff" stroke-opacity=".35" stroke-width="7"/>`;
const sacos21 = (l) => l.map(([x, y, s, c]) => g(x, y, s, c === "a" ? anfora21() : saco11(c))).join("");

// ---- casas ----
const casaT21 = (o = {}) => quarto9({ parede: "#e6cba0", tapete: "#8f5a6a", j: 850, ...o });
const casaF21 = (o = {}) => quarto9({ parede: "#ecd8b2", tapete: "#5f7f6a", j: 260, sem: 1, ...o });
const patioF21 = (n = "dia") => patio10({ n });
const casaMn21 = (x = 540, u = 0, o = {}) => (c, t) => viela(c, t, o.n ?? "dia", { luz: 0 }) + cam(c, porta9(x, u, { luz: o.luz }) + `<path d="M${x - 1900} 1134 H${x + 1900} V2500 H${x - 1900}Z" fill="#dcc397"/>` + pedrinhas9("#000", 0.1));
const subida21 = (n = "dia", o = {}) => (c, t) => ceu9(c, t, n) + cam(c, jerusalem9(o.x ?? 640, 1010, o.s ?? 0.78), 0.6) + cam(c, `<path d="M-1300 1110 Q540 1060 2400 1100 V2500 H-1300Z" fill="${n === "tarde" ? "#c99a6a" : "#dcc08a"}"/>` + g(-220, 1100, 1.1, oliveira15(t, 1)) + g(1340, 1096, 1.15, oliveira15(t, 4)) + pedrinhas9());

// ---- a escadaria da fortaleza, junto ao templo: os degraus sobem de y = 1130 até a porta, em y = 800 ----
const MURO21 = { dia: ["#e2cb9b", "#cdb27e", "#ad8f5e", "#6b5138", "#d9c49a"], ouro: ["#eccd92", "#d3ab6c", "#ac844c", "#64452c", "#dfc08a"], tarde: ["#d09a72", "#b5805a", "#8f6046", "#553728", "#c49070"], noite: ["#5b608f", "#4b507d", "#3b3f69", "#2b2f55", "#4a4f7c"] };
const escadaria21 = (n = "dia", o = {}) => (c, t) => { const [a, b, e, f, ch] = MURO21[n], torre = (x, w, h) => `<rect x="${x - w / 2}" y="${1130 - h}" width="${w}" height="${h + 10}" fill="${b}"/><rect x="${x + w * 0.18}" y="${1130 - h}" width="${w * 0.32}" height="${h + 10}" fill="#000" opacity=".08"/><rect x="${x - w / 2 - 16}" y="${1122 - h}" width="${w + 32}" height="28" rx="6" fill="${e}"/>${ameias12(x - w / 2 - 16, 1122 - h, w + 32, b, 4)}<path d="M${x - 18} ${1250 - h} v-44 q18 -26 36 0 v44Z" fill="${f}"/>`;
  return ceu9(c, t, n) + cam(c, g(-260, 1010, 1.25, fachada21(1, n === "noite" ? "noite" : n)), 0.55) + cam(c, `<rect x="-1300" y="520" width="3700" height="620" fill="${a}"/>${blocos12(b, -1280, 2380, 590, 1100, 0.55)}<rect x="-1300" y="500" width="3700" height="30" fill="${e}"/>${ameias12(-1300, 500, 3700, a, 34)}${torre(-300, 300, 860)}${torre(1380, 300, 860)}<path d="M400 812 V590 Q540 470 680 590 V812Z" fill="${o.aberta ? (n === "noite" ? "#ffcf7a" : "#4a3a30") : "#6b4a2e"}"/>${o.aberta ? "" : `<path d="M540 520 V812 M470 540 V812 M610 540 V812 M400 660 H680" stroke="#4a3020" stroke-width="8"/>`}<path d="M400 812 V590 Q540 470 680 590 V812" fill="none" stroke="${e}" stroke-width="24"/>`) + (o.meio ?? "") + cam(c, `${vezes(8, (i) => { const y = 806 + i * 41, w = 250 + i * 34; return `<rect x="${540 - w}" y="${y}" width="${w * 2}" height="${44}" fill="${i % 2 ? a : b}"/><rect x="${540 - w}" y="${y}" width="${w * 2}" height="11" fill="#fff" opacity=".35"/>`; })}<path d="M290 806 L30 1134 H-70 L240 780Z M790 806 L1050 1134 H1150 L840 780Z" fill="${e}"/><path d="M-1300 1130 H2400 V2500 H-1300Z" fill="${ch}"/>${vezes(5, (i) => `<path d="M-1300 ${1168 + i * 44 + i * i * 8} H2400" stroke="${e}" stroke-width="5" opacity=".35"/>`)}`); };
// gente de costas ao pé da escada, em primeiro plano
const plateia21 = (t, y = 1330, s = 1.7, o = {}) => vezes(5, (r) => vezes(16, (j) => gente15(-560 + j * 142 * (s / 1.7) + (r % 2) * 66, y + r * 120 + sem(j + r * 9) * 18, s + r * 0.2, j + r * 31, t, o))) + `<rect x="-1300" y="${y + 520}" width="3700" height="900" fill="#2c2430"/>`;
// correntes de Paulo: uma em cada pulso
const DUAS_CORRENTES21 = (x, y, s, l = 150) => corrente12(x - 40 * s, y - 116 * s, x - l * s, y - 40 * s, 26 * s, s * 0.5) + corrente12(x + 40 * s, y - 116 * s, x + l * s, y - 40 * s, 26 * s, s * 0.5);
const algemas21 = g(0, 0, 1, `<rect x="-42" y="-13" width="34" height="22" rx="9" fill="#a5adbd"/><rect x="-14" y="-13" width="34" height="22" rx="9" fill="#a5adbd"/><path d="M-42 -3 H20" stroke="#7b8394" stroke-width="6"/><path d="M-12 8 q-10 26 0 44" stroke="#8d95a8" stroke-width="8" stroke-dasharray="9 7" fill="none"/>`);
const pauloPreso21 = (x, y, s, t, o = {}) => paulo(x, y, s, t, { pose: "amarrado", mao: algemas21, ...o });
// o alvoroço, só em sombra: braços erguidos, sem rosto
const sombras21 = (t, l, cor = "#4a3a4a", pose) => vulto(l.map(([x, y, s, p], i) => P(i % 3 ? "homem" : "homem2", x, y, s, t, { k: i * 1.7 + 1, dir: x > 540 ? -1 : 1, pose: p ?? pose ?? ["apontaAlto", "punho9", "maos"][i % 3] })).join(""), cor);
const templo21 = (n = "dia", o = {}) => (c, t) => atrio21(c, t, n, o);
const portico21 = (n = "dia", o = {}) => (c, t) => galeria21(c, t, n, o);
const cordeiro21 = (t, k = 0, o = {}) => g(0, 0, 0.72, ovelha(t, k, o));
const tabuas21 = `<path d="M-62 50 V-40 Q-62 -72 -31 -72 Q0 -72 0 -40 V50Z M4 50 V-40 Q4 -72 35 -72 Q66 -72 66 -40 V50Z" fill="#cfc6b8" stroke="#8d8374" stroke-width="5"/>${vezes(4, (i) => `<path d="M-50 ${-34 + i * 20} H-12 M16 ${-34 + i * 20} H54" stroke="#8d8374" stroke-width="5" stroke-linecap="round"/>`)}`;
const lembranca21 = (c, f = 0.7) => moldura(c, f, "lem21");
// pensamento: o que a pessoa imagina, na nuvem
const pensa21 = (x, y, s, id, conteudo, lado = -1) => sonho(x, y, s, id, `<rect x="-300" y="-220" width="600" height="460" fill="#f3e0b4"/>` + conteudo, lado);
POSES.solta21 = (t) => ({ d: [96, -206 + S(t * 2) * 3], e: [-96, -206 + S(t * 2 + 1) * 3], frente: 1 });
POSES.abaixa21 = (t) => ({ d: [78, -96 + S(t * 2) * 2], e: [-78, -96 + S(t * 2) * 2] });
POSES.sinal21 = (t) => ({ d: [96, -262 + S(t * 3) * 5], e: [-58, -82] });
// o convés do navio, com a amurada na frente e a vela ao lado
const conves21 = (c, t) => cam(c, `<rect x="-1500" y="840" width="4300" height="400" fill="#3f9fd0"/>${vezes(28, (i) => `<path d="M${n1(((sem(i) * 3300 + t * 60) % 3300) - 1100)} ${n1(870 + sem(i + 8) * 200)} q34 -10 68 0" stroke="#dff3fd" stroke-opacity=".65" stroke-width="6" fill="none" stroke-linecap="round"/>`)}`, 0.5) + cam([c[0], c[1] + S(t * 1.5) * 6, c[2]], `<path d="M1290 1200 V-200" stroke="#6b4426" stroke-width="34"/><path d="M1300 160 Q${n1(1560 + S(t * 2) * 16)} 500 1300 880Z" fill="#f6eeda"/><path d="M-1300 1010 H2400" stroke="#7d4f2a" stroke-width="26"/>${vezes(20, (i) => `<rect x="${-1280 + i * 190}" y="1010" width="22" height="140" fill="#8a5a34"/>`)}<path d="M-1300 1140 H2400 V2500 H-1300Z" fill="#9a6538"/>${vezes(5, (i) => `<path d="M-1300 ${1188 + i * 62} H2400" stroke="#7d4f2a" stroke-width="7"/>`)}`);
// os anciãos de Jerusalém nos bancos da sala de Tiago
const ANC21 = [[PRES21[0], -400], [FAR21[1], -225], [ANCIAO11[0], -50], [PRES21[1], 125], [FAR21[2], 292], [FAR21[0], 792], [ANCIAO11[1], 962], [PRES21[2], 1132], [DISCUTE11[1], 1302], [IRMAO10[3], 1475]];
const comTiago21 = (camera, lista, o = {}) => sala21(camera, lista, { lista: ANC21, ...o });
const tiago21 = (x, y, s, t, o = {}) => at("tiagoAlfeu", x, y, s, t, o);
// o tanque da purificação: degraus que descem para a água
const purifica21 = (n = "dia") => (c, t) => galeria21(c, t, n) + cam(c, `<path d="M60 1150 H1020 L1120 1420 H-40Z" fill="#d8c49a"/><path d="M130 1176 H950 L1030 1400 H50Z" fill="#5aa9c4"/><path d="M130 1176 H950 L962 1210 H118Z" fill="#3f86a4"/>${vezes(9, (i) => `<path d="M${n1(150 + (i % 5) * 170 + S(t * 1.6 + i) * 14)} ${1240 + (i % 3) * 46} q28 -10 56 0" stroke="#fff" stroke-opacity=".65" stroke-width="6" fill="none" stroke-linecap="round"/>`)}`);
const cordeiros21 = (t, l) => l.map(([x, y, s, k]) => g(x, y, s, ovelha(t, k))).join("");
const almofada21 = (cor = "#a8587f") => `<path d="M-90 0 Q-100 -46 -80 -84 Q0 -100 80 -84 Q100 -46 90 0 Q0 16 -90 0Z" fill="${cor}"/><path d="M-60 -20 Q0 -8 60 -20" stroke="#fff" stroke-opacity=".35" stroke-width="7" fill="none"/>`;
const esteira21 = (cor = "#c98f52") => `<path d="M-150 14 L-120 -14 H120 L150 14Z" fill="${cor}"/>${vezes(7, (i) => `<path d="M${-120 + i * 40} 12 L${-98 + i * 33} -12" stroke="#000" stroke-opacity=".14" stroke-width="6"/>`)}<path d="M-126 -10 Q-132 -36 -100 -38 H-60 Q-40 -30 -46 -8Z" fill="#efe3cc"/>`;
// a sala da guarda, dentro da fortaleza: pedra clara, janela larga, escudos na parede
const salaF21 = (o = {}) => (c, t) => { const n = o.n ?? "dia", nt = n === "noite", [a, b, e] = nt ? ["#6a6790", "#5c587f", "#474368"] : ["#cdb68e", "#b89e74", "#94794f"], j = o.j ?? 540; return ret(a) + cam(c, `<rect x="-1300" y="-500" width="3700" height="1660" fill="${a}"/>${blocos12(b, -1280, 2380, 240, 1080, 0.55)}<path d="M-1300 -500 H2400 V200 H-1300Z" fill="${e}"/>${vezes(10, (i) => `<rect x="${-1200 + i * 380}" y="170" width="56" height="70" rx="6" fill="#5f4630"/>`)}<clipPath id="jf21${n}"><path d="M${j - 130} 700 V470 Q${j} 340 ${j + 130} 470 V700Z"/></clipPath><g clip-path="url(#jf21${n})"><rect x="${j - 140}" y="330" width="280" height="380" fill="url(#ceu-${n})"/>${nt ? vezes(12, (i) => `<circle cx="${n1(j - 120 + sem(i) * 240)}" cy="${n1(400 + sem(i + 30) * 260)}" r="4" fill="#fff5d6"/>`) : g(j, 720, 0.34, fachada21(1, "dia"))}</g><path d="M${j - 130} 700 V470 Q${j} 340 ${j + 130} 470 V700Z" fill="none" stroke="${e}" stroke-width="24"/>${[j - 420, j + 420, j - 1000, j + 1000].map((x, i) => g(x, 560, 1, `<ellipse rx="92" ry="110" fill="${nt ? "#6e3640" : "#a03f36"}"/><ellipse rx="92" ry="110" fill="none" stroke="#d9b060" stroke-width="13"/><circle r="26" fill="#d9b060"/><path d="M0 -84 V84 M-66 0 H66" stroke="#d9b060" stroke-width="7"/>`)).join("")}<path d="M-1300 1130 H2400 V2500 H-1300Z" fill="${nt ? "#4a466a" : "#b09468"}"/><path d="M-1300 1130 H2400" stroke="${e}" stroke-width="12"/>${vezes(5, (i) => `<path d="M-1300 ${1176 + i * 56} H2400" stroke="${e}" stroke-width="5" opacity=".35"/>`)}`) + (nt ? cam(c, [j - 220, j + 220].map((x) => clarao(x, 660, 520, 0.6) + g(x, 690, 1.1, `<path d="M-14 0 L-8 90 H8 L14 0Z" fill="#6b4426"/>` + chama(t))).join("")) : cam(c, feixe(j, 440, j - 160, 1330, 130, 420, 0.25))); };
const cao21 = (t, k = 0, o = {}) => `<ellipse rx="84" ry="10" fill="#000" opacity=".14"/><g transform="translate(0 ${n1(o.anda ? -Math.abs(S(t * 11 + k)) * 9 : 0)})"><path d="M-66 -78 Q-112 ${n1(-96 + S(t * 15 + k) * 22)} -104 -132" stroke="#b07a48" stroke-width="16" fill="none" stroke-linecap="round"/>${[-52, -28, 34, 56].map((x, i) => `<path d="M${x} -44 L${n1(x + (o.anda ? S(t * 11 + k + i * 1.9) * 20 : 0))} -6" stroke="${i % 2 ? "#b07a48" : "#8f5f36"}" stroke-width="19" stroke-linecap="round"/>`).join("")}<ellipse cy="-66" rx="80" ry="36" fill="#b07a48"/><ellipse cx="20" cy="-52" rx="40" ry="20" fill="#e6cda4"/>${g(82, -108, 1, `<path d="M-26 -26 Q-54 -20 -44 26 Q-24 26 -14 -8Z" fill="#7a4d2a"/><ellipse rx="40" ry="34" fill="#b07a48"/><ellipse cx="34" cy="10" rx="28" ry="18" fill="#e6cda4"/><ellipse cx="56" cy="4" rx="9" ry="7" fill="${TINTA}"/><circle cx="10" cy="-8" r="6.500" fill="${TINTA}"/><circle cx="12" cy="-10" r="2.200" fill="#fff"/>${o.lingua ? `<path d="M36 24 q8 ${n1(20 + S(t * 13) * 5)} 16 2Z" fill="#e8736a"/>` : ""}`, (o.cima ?? 0) * -34 + S(t * 2.6 + k) * 6)}</g>`;
const planos = [];
