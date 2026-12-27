// inclui: elenco.js
// peças dos capítulos 4, 5 e 6 de Atos: o templo, o conselho, a prisão, a casa dos irmãos e a gente de Jerusalém
const deAtos = (cap) => (f, v, t, d, o = {}) => ({ f, ref: `At ${cap},${v}`, t, d, ...o });
const A4 = deAtos(4);
POSES.impoe4 = (t) => ({ d: [104, -206 + S(t * 1.6) * 2], e: [64, -200 + S(t * 1.6) * 2], frente: 1 });
POSES.impoeAlto4 = (t) => ({ d: [96, -150 + S(t * 1.6) * 2], e: [58, -146 + S(t * 1.6) * 2], frente: 1 });
POSES.pousa4 = (t) => ({ d: [96, -58 + S(t * 2) * 2], e: [64, -52 + S(t * 2) * 2], frente: 1 });
POSES.puxa4 = (t) => ({ d: [126, -118 + S(t * 3) * 3], e: [-60, -84] });
POSES.umDedo4 = (t) => ({ d: [70, -254 + S(t * 6) * 5], e: [-58, -82], frente: 1 });
POSES.ombros4 = (t) => ({ d: [92, -150 + S(t * 3) * 3], e: [-92, -150 + S(t * 3) * 3] });
POSES.lendo4 = (t) => ({ d: [62, -128 + S(t * 2) * 2], e: [-62, -128 + S(t * 2) * 2], frente: 1 });
POSES.ombro4a = (t) => ({ d: [142, -138 + S(t * 2) * 2], e: [-58, -80] });
POSES.roer4 = (t) => ({ d: [24, -186 + S(t * 11) * 3], e: [-10, -178 - S(t * 11) * 3], frente: 1 });
POSES.sentado4 = (t) => ({ d: [54, -40 + S(t * 2) * 1.5], e: [-54, -40 + S(t * 2) * 1.5], frente: 1 });

Object.assign(ELENCO, {
  curado: ["homem", { tunica: "#bcd08c", manto: "#a5583c", faixa: "#6b3a26", pele: 1, cabelo: "#6f6257", barba: 1 }, 7.7],
  anas: ["idoso", { tunica: "#ead9b6", manto: "#6a4460", faixa: OURO, calvo: 0, turbante: "#f7efdc", pele: 1, cabelo: "#f3f0e8", barba: 2 }, 8.2],
  caifas: ["fariseu", CHEFES[0], 1],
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
// lista: [quem, x, y, escala, opções], de trás para a frente
const todos4 = (t, l, f = () => ({})) => l.map(([q, x, y, s, o], i) => at(q, x, y, s, t, { ...f(q, i, x), ...(o ?? {}) })).join("");
const fila4 = (t, nomes, x0, passo, y, s, f = () => ({})) => nomes.map((q, i) => at(q, x0 + i * passo, y + (i % 2) * 22, s, t, f(i, q, x0 + i * passo))).join("");
const anda4 = (t, d, x0, x1) => lerp(x0, x1, t / d);
const saco4 = (s = 0.8) => ({ pose: "bolsaNaMao", mao: g(-34, -8, s, bolsinha()) });
const moedas4 = (n = 7) => vezes(n, (i) => `<ellipse cx="${n1(-70 + (i % 5) * 34 + (i > 4 ? 17 : 0))}" cy="${n1(-8 - Math.floor(i / 5) * 17)}" rx="21" ry="12" fill="${i % 2 ? OURO : "#ffe08a"}" stroke="#b5822a" stroke-width="4"/>`);

// ---- o templo ----
const CORES4 = { dia: ["#fff8e6", "#eadcb8", "#8a5a2e"], ouro: ["#ffeec2", "#e6c78a", "#8a5226"], tarde: ["#f7cf9c", "#d49a6a", "#6f3f26"], noite: ["#8f93b8", "#6a6f9a", "#33304f"], madrugada: ["#e9c9bd", "#b995a3", "#5c4050"] };
const PEDRA4 = { dia: ["#f3e6c6", "#e2cfa2", "#cbb486"], ouro: ["#f8dca2", "#e8c17a", "#cfa35c"], tarde: ["#e2ab7c", "#c98a60", "#a86c4c"], noite: ["#565c8c", "#474d7c", "#383d68"], madrugada: ["#e0c0b6", "#c9a3a2", "#a98694"] };
const fachada4 = (s = 1, n = "dia") => { const [a, b, p] = CORES4[n]; return g(0, 0, s, `<rect x="-230" y="-196" width="460" height="196" fill="${b}"/><rect x="-150" y="-320" width="300" height="320" fill="${a}"/><path d="M-164 -336 H164 V-306 H-164Z" fill="${OURO}"/>${vezes(9, (i) => `<path d="M${-156 + i * 37} -336 l9 -26 l9 26Z" fill="${OURO}"/>`)}<path d="M-240 -208 H-150 V-186 H-240Z M150 -208 H240 V-186 H150Z" fill="${OURO}"/>${[-122, -70, 70, 122].map((x) => `<rect x="${x - 15}" y="-270" width="30" height="270" fill="${a}"/><rect x="${x + 4}" y="-270" width="11" height="270" fill="#000" opacity=".12"/><rect x="${x - 21}" y="-282" width="42" height="16" fill="${OURO}"/>`).join("")}<path d="M-46 0 V-190 Q0 -236 46 -190 V0Z" fill="${p}"/><path d="M-46 0 V-190 Q0 -236 46 -190 V0" fill="none" stroke="${OURO}" stroke-width="10"/><path d="M-250 0 H250 V14 H-250Z M-270 14 H270 V28 H-270Z" fill="${b}"/>`); };
const coluna4 = (x, y, h, s, n = "dia") => { const [a, b] = PEDRA4[n]; return g(x, y, s, `<rect x="-62" y="-24" width="124" height="28" rx="6" fill="${b}"/><rect x="-42" y="${-h}" width="84" height="${h - 20}" fill="${a}"/><path d="M-18 ${-h} V-24 M8 ${-h} V-24" stroke="${b}" stroke-width="6"/><rect x="20" y="${-h}" width="22" height="${h - 20}" fill="#000" opacity=".09"/><rect x="-60" y="${-h - 16}" width="120" height="34" rx="8" fill="${OURO}"/>`); };
const lajes4 = (n) => { const [, b, d] = PEDRA4[n]; return `<path d="M-1200 1070 H2300 V2400 H-1200Z" fill="${b}"/>${vezes(5, (i) => `<path d="M-1200 ${1100 + i * i * 22 + i * 34} H2300" stroke="${d}" stroke-width="${4 + i}" opacity=".55"/>`)}${vezes(15, (i) => `<path d="M${n1(540 + (i - 7) * 130)} 1070 L${n1(540 + (i - 7) * 330)} 1700" stroke="${d}" stroke-width="5" opacity=".45"/>`)}`; };
const atrio4 = (c, t, n = "dia", o = {}) => { const [a, b, d] = PEDRA4[n]; return cam(c, ceu(n), 0.08) + (n === "noite" ? cam(c, estrelas(t, 80, 900), 0.12) : cam(c, nuvem(-220 + t * 14, 330, 1) + nuvem(820 + t * 9, 240, 0.8), 0.2)) + cam(c, clarao(540, 700, 620, 0.35) + g(540, 1010, 1.75, fachada4(1, n)), 0.45) + cam(c, [-1, 1].map((l) => { const x = 540 + l * 760; return `<rect x="${x - 460}" y="560" width="920" height="80" fill="${b}"/><rect x="${x - 470}" y="540" width="940" height="28" fill="${OURO}"/><rect x="${x - 460}" y="640" width="920" height="400" fill="${d}" opacity=".75"/>${vezes(6, (i) => coluna4(x - 400 + i * 160, 1050, 400, 1, n))}`; }).join("") + `<path d="M-900 1040 H2000 V1090 H-900Z" fill="${a}"/>`, 0.7) + (o.meio ?? "") + cam(c, lajes4(n)); };
// o pórtico de Salomão
const galeria4 = (c, t, n = "dia", o = {}) => { const [a, b, d] = PEDRA4[n]; return ret(d) + cam(c, `<rect x="-900" y="-300" width="2900" height="1400" fill="${b}"/>${vezes(7, (i) => `<path d="M${-620 + i * 390} 1080 V560 Q${-500 + i * 390} 420 ${-380 + i * 390} 560 V1080Z" fill="${{ dia: "#a9dcf3", ouro: "#ffe6a8", tarde: "#f7b278", noite: "#1a2a5c", madrugada: "#f2b8a0" }[n]}"/>`)}`, 0.5) + cam(c, `<rect x="-900" y="180" width="2900" height="110" fill="${a}"/><rect x="-900" y="280" width="2900" height="26" fill="${OURO}"/>` + vezes(5, (i) => coluna4(-360 + i * 450, 1090, 790, 1.1, n)), 0.8) + cam(c, lajes4(n)) + (o.semLuz ? "" : vezes(3, (i) => feixe(120 + i * 420, 200, -60 + i * 420, 1300, 60, 150, 0.22))); };

// ---- o conselho: duas filas sentadas em semicírculo ----
const FRENTE4 = ["ch1", "alexandre", "ch4", "anas", "caifas", "joaoS", "gamaliel", "ch2", "ch3"];
const plenario4 = (c, t, f = () => ({}), o = {}) => {
  const some = (x) => o.vao && Math.abs(x - o.vao[0]) < o.vao[1];
  return conselho(c, t) + cam(c, feixe(200, -300, 60, 1300, 90, 260, 0.22) + feixe(900, -300, 1040, 1300, 90, 260, 0.22))
    + cam(c, vezes(11, (i) => { const x = -545 + i * 217; return some(x) ? "" : chefe((i * 3 + 1) % 5, x, 752, 0.94, t + i * 1.7, { k: i * 1.3 + 20, dir: x < 540 ? 1 : -1, olhar: 0.5, cara: "serio", pose: ["maos", "cruzados", "peito"][i % 3], ...f(i + 20, "tras", x) }); })
      + `<rect x="-900" y="694" width="2900" height="150" fill="#5a4f74"/><rect x="-900" y="684" width="2900" height="24" fill="#8a7ca4"/>`
      + FRENTE4.map((q, i) => { const x = -328 + i * 217; return some(x) || o.sem?.includes(q) ? "" : at(q, x, 902, 1.14, t, { dir: x < 540 ? 1 : -1, olhar: 0.5, cara: "serio", pose: ["maos", "peito", "cruzados", "maos"][i % 4], ...f(i, q, x) }); }).join("")
      + `<rect x="-900" y="836" width="2900" height="276" fill="#665a84"/><rect x="-900" y="824" width="2900" height="26" fill="#a698b2"/>${vezes(14, (i) => `<rect x="${-860 + i * 208}" y="880" width="176" height="190" rx="14" fill="#574c74"/>`)}<path d="M-900 1104 H2000" stroke="#7a6f96" stroke-width="12"/>`);
};
const salaPerto4 = (t, x = 540, z = 1.32) => conselho([x, 740, z], t) + feixe(780, -260, 420, 1500, 110, 420, 0.26);

// ---- parede com porta de duas folhas: u abre ----
const PAREDES4 = {
  conselho: ["#7a6f96", "#6a5f86", "#574e70", "#8a5a34", "#4a3f62"],
  carcere: ["#5b5f86", "#4a4e74", "#3c4064", "#5a4632", "#20233f"],
  carcereDia: ["#b9a48c", "#a58f76", "#8f7a62", "#6b4a30", "#3f342c"],
  casa: ["#e3c594", "#d3b07c", "#b58a58", "#8a5a34", "#ffdf9e"],
  noite: ["#565a8a", "#474b78", "#3d4168", "#6b4a34", "#ffcf86"],
};
const porta4 = (c, t, u, o = {}) => {
  const [m, p, ch, f, d] = PAREDES4[o.tipo ?? "conselho"], w = 214 * (1 - 0.86 * u);
  return ret(m) + (o.ceu ? cam(c, ceu(o.ceu), 0.08) + (o.ceu === "noite" ? cam(c, estrelas(t, 70, 600), 0.1) : "") : "") + cam(c, `<rect x="-1200" y="${o.ceu ? 330 : -500}" width="3500" height="1700" fill="${m}"/>${o.ceu ? `<rect x="-1200" y="306" width="3500" height="36" fill="${p}"/>` : ""}${vezes(27, (i) => { const x = -1120 + (i % 9) * 400 + (Math.floor(i / 9) % 2) * 190, y = 420 + Math.floor(i / 9) * 230; return x > 90 && x < 850 ? "" : `<rect x="${x}" y="${y}" width="230" height="84" rx="14" fill="${p}" opacity=".7"/>`; })}<clipPath id="vao4"><path d="M326 1134 V640 Q540 400 754 640 V1134Z"/></clipPath><g clip-path="url(#vao4)"><rect x="300" y="380" width="480" height="780" fill="${d}"/>${o.luz ? clarao(540, 900, 520 * o.luz, 1) : ""}${o.dentro ?? ""}${[-1, 1].map((l) => `<g transform="translate(${540 - l * 214} 0) scale(${l} 1)"><path d="M0 1134 V560 L${n1(w)} ${n1(500 + 50 * u)} V1134Z" fill="${f}"/><path d="M${n1(w * 0.3)} 1134 V560 M${n1(w * 0.65)} 1134 V540" stroke="#000" stroke-opacity=".2" stroke-width="8"/><path d="M0 760 H${n1(w)} M0 1000 H${n1(w)}" stroke="${o.tipo?.startsWith("carcere") ? "#2b2c3c" : "#b58a4a"}" stroke-width="22"/>${u < 0.5 ? `<circle cx="${n1(w - 26)}" cy="890" r="15" fill="none" stroke="${o.tipo?.startsWith("carcere") ? "#9aa0ae" : OURO}" stroke-width="8"/>` : ""}</g>`).join("")}</g><path d="M326 1134 V640 Q540 400 754 640 V1134" fill="none" stroke="${p}" stroke-width="40"/>${(o.tochas ?? 1) ? [150, 930].map((x, i) => g(x, 800, 1, `<path d="M-20 6 H20 L8 60 H-8Z" fill="#c9973a"/>${chama(t + i, 1)}`)).join("") : ""}<path d="M-1200 1124 H2300 V2400 H-1200Z" fill="${ch}"/>${vezes(9, (i) => `<path d="M-1200 ${1160 + i * 50} H2300" stroke="#000" stroke-opacity=".08" stroke-width="6"/>`)}`);
};
// a cela por dentro: o.ceu na janela, o.abre (0 a 1) abre a porta da direita para a luz
const prisao4 = (c, t, o = {}) => ret("#1f2446") + cam(c, `<rect x="-1200" y="-400" width="3500" height="1580" fill="${o.muro ?? "#4a4f76"}"/>${vezes(63, (i) => `<rect x="${-1080 + (i % 9) * 360 + (Math.floor(i / 9) % 2) * 170}" y="${-60 + Math.floor(i / 9) * 180}" width="320" height="150" rx="18" fill="#fff" opacity=".045"/>`)}<rect x="-1200" y="1150" width="3500" height="1300" fill="${o.chao ?? "#353a60"}"/><path d="M190 620 V450 Q300 340 410 450 V620Z" fill="${o.janela ?? "#7d93d9"}"/>${o.lua ? `<circle cx="318" cy="470" r="34" fill="#fff6d8"/>` : ""}<path d="M246 390 V620 M300 370 V620 M354 390 V620" stroke="#20243f" stroke-width="14"/><path d="M190 620 V450 Q300 340 410 450 V620Z" fill="none" stroke="#2a2f52" stroke-width="20"/>${o.semPorta ? "" : `<path d="M720 1156 V640 Q860 500 1000 640 V1156Z" fill="${o.abre ? "#fff3c0" : "#5a4632"}"/>${o.abre ? "" : `<path d="M790 1156 V570 M860 1156 V545 M930 1156 V570 M720 760 H1000 M720 1010 H1000" stroke="#2b2c3c" stroke-width="16"/>`}${o.abre && o.abre < 1 ? `<path d="M${n1(720 + 280 * o.abre)} 1156 V640 Q${n1(860 + 140 * o.abre)} 520 1000 640 V1156Z" fill="#5a4632"/>` : ""}<path d="M720 1156 V640 Q860 500 1000 640 V1156" fill="none" stroke="#2a2f52" stroke-width="26"/>`}${vezes(24, (i) => `<path d="M${n1(-460 + sem(i) * 2000)} ${n1(1196 + sem(i + 4) * 70)} l${n1(40 - sem(i + 2) * 80)} -16" stroke="#c9a85a" stroke-width="6" stroke-linecap="round"/>`)}` + feixe(300, 520, 470, 1290, 80, 320, o.feixe ?? 0.42) + (o.abre ? clarao(860, 860, 900 * o.abre, 1) + raios(860, 860, 1200 * o.abre, t, 26, 0.55) : ""));

// ---- ruas, campo, gente miúda ----
const rua4 = (c, t, n = "dia", luz = 0) => vila(c, t, n, luz);
const muitos4 = (t, linhas, o = {}) => linhas.map(([y, s], r) => vezes(Math.ceil(2500 / (88 * s)), (j) => gente15(-700 + j * 88 * s + (r % 2) * 44 * s, y + sem(j + r * 17) * 14, s, j + r * 47 + (o.k ?? 0), t, { frente: 1, ...o }))).join("").replaceAll("M-6 -76 q6 -5 12 0", o.serio ? "M-7 -77 h14" : "M-9 -81 q9 9 18 0");
const campo4 = (c, t, n = "dia", o = {}) => cam(c, ceu(n), 0.08) + cam(c, nuvem(-160 + t * 12, 330, 1, 0.9) + nuvem(800 + t * 8, 250, 0.85, 0.9), 0.2) + cam(c, monte(880, 60, 0.8, n === "tarde" ? "#c99a72" : "#b9d39a") + (o.cidade ? g(o.cidade, 860, 0.6, cidadinha) : ""), 0.35) + cam(c, monte(980, 40, 2.4, n === "tarde" ? "#b58f5a" : "#98c27a") + g(-330, 1000, 0.9, oliveira15(t, 1)) + g(1380, 1000, 1, oliveira15(t, 3)), 0.65) + cam(c, `<path d="M-1200 1050 Q540 1010 2300 1050 V2400 H-1200Z" fill="${n === "tarde" ? "#c9a052" : "#dcb95c"}"/>${vezes(3, (r) => vezes(46, (i) => { const x = -900 + i * 62 + (r % 2) * 30, y = 1080 + r * 60, a = S(t * 1.8 + i * 0.5 + r) * 9; return `<path d="M${x} ${y} Q${n1(x + a * 0.4)} ${y - 46} ${n1(x + a)} ${y - 84}" stroke="#b98a34" stroke-width="6" fill="none"/><ellipse cx="${n1(x + a)}" cy="${y - 96}" rx="8" ry="20" fill="#f0cf72" transform="rotate(${n1(a)} ${n1(x + a)} ${y - 96})"/>`; }))}<path d="M-1200 1206 Q540 1176 2300 1206 V2400 H-1200Z" fill="#a9b45e"/><path d="M-1200 1236 Q540 1206 2300 1236 V1330 Q540 1300 -1200 1330Z" fill="#ead6a0"/>`);
// leito no chão: esteira e pessoa coberta. deitado para a direita
const leito4 = (tipo, x, y, s, t, o = {}) => g(x, y, [s * (o.dir ?? 1), s], `<ellipse cy="28" rx="330" ry="22" fill="#000" opacity=".14"/><path d="M-300 -14 H300 L320 26 H-320Z" fill="#c98f52"/><path d="M-300 -14 H300 L304 -4 H-304Z" fill="#e6b478"/>${vezes(9, (i) => `<path d="M${-260 + i * 64} -10 l-6 34" stroke="#a56f39" stroke-width="7"/>`)}${g(0, 22, 0.98, deitado(tipo, t, { manta: "#a98a6a", ...o }))}`);
// mendigo sentado no chão, pernas cruzadas sobre a esteira
const noChao4 = (q, x, y, s, t, o = {}) => { const T = { ...TIPOS[ELENCO[q][0]], ...ELENCO[q][1] }; return g(x, y, s, `<ellipse cy="4" rx="150" ry="15" fill="#000" opacity=".15"/><path d="M-150 -8 H150 L166 14 H-166Z" fill="#c98f52"/>`) + at(q, x, y - 34 * s, s, t, { ajoelha: 1, ...o }) + g(x, y, s, `<path d="M-60 -52 Q-120 -34 -104 -6 Q-40 8 0 -8 Q40 8 104 -6 Q120 -34 60 -52 Q0 -36 -60 -52Z" fill="${T.tunica}"/><path d="M-20 -14 Q10 -24 40 -12" stroke="#000" stroke-opacity=".12" stroke-width="7" fill="none"/><ellipse cx="-70" cy="0" rx="24" ry="12" fill="${PELE[T.pele]}"/><ellipse cx="70" cy="0" rx="24" ry="12" fill="${PELE[T.pele]}"/>`); };
const mesaPosta4 = (l, t) => mesaDePao(l, vezes(Math.floor(l / 90), (i) => g(-l + 90 + i * 180, -44, 0.95, i % 3 === 2 ? `<path d="M-60 4 Q0 44 60 4Z" fill="#a8643a"/>${vezes(5, (j) => `<circle cx="${-36 + j * 18}" cy="${-4 - (j % 2) * 10}" r="13" fill="${["#c8453c", "#7a5aa0", "#8fae4a"][j % 3]}"/>`)}` : pao())));
const cestaDePao4 = (s = 1) => cesto(vezes(4, (i) => g(-52 + i * 35, -38 - (i % 2) * 14, 0.8, pao())), s);
const gato4 = (t, k = 0, cor = "#8a7f74") => `<path d="M-50 -14 Q-100 ${n1(-40 + S(t * 3 + k) * 16)} -82 ${n1(-78 + S(t * 3 + k) * 10)}" stroke="${cor}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M-30 0 V-16 M26 0 V-16" stroke="${cor}" stroke-width="15" stroke-linecap="round"/><ellipse cy="-34" rx="54" ry="30" fill="${cor}"/>${g(48, -62, 1, `<path d="M-24 -14 L-22 -42 L-4 -26Z M24 -14 L22 -42 L4 -26Z" fill="${cor}"/><circle r="28" fill="${cor}"/><circle cx="-9" cy="-4" r="4.500" fill="${TINTA}"/><circle cx="11" cy="-4" r="4.500" fill="${TINTA}"/><path d="M-4 6 h10 l-5 6Z" fill="#e59a8a"/>`, S(t * 1.7 + k) * 7)}`;
const cenarioCasa4 = (c, t, o = {}) => cenaculo(c, t, o) + cam(c, clarao(540, 760, 900, o.luz ?? 0.4));
const nome4 = (txt, x, y, t, ini = 0.2, tam = 92) => letreiro(txt, x, y, tam, t, ini, "#fff");
const HERODES4 = { tunica: "#d98a3a", manto: "#4a7a5a", faixa: OURO, pele: 0, cabelo: "#5a3a22", barba: 1, coroa: 1 };
const herodes4 = (x, y, s, t, o = {}) => P("rei", x, y, s, t, { k: 2.2, cara: "serio", ...o, roupa: HERODES4 });
const planos = [];
