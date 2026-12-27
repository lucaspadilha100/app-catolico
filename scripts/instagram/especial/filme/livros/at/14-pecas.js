// inclui: 13-pecas.js
// peças de Atos 14: Icônio, Listra e o templo à entrada da cidade, os touros enfeitados, Derbe e o porto de Atália
const V14 = atos12(14);
Object.assign(ELENCO, {
  coxo14: ["homem2", { tunica: "#dcb98a", manto: "#7f8f4a", faixa: "#55622f", pele: 1, cabelo: "#4a2f1a", barba: 1 }, 3.2],
  sacerdote14: ["idoso", { tunica: "#f1ebdc", manto: "#8a6aa0", faixa: OURO, pele: 0, cabelo: "#d6cec0", calvo: 0 }, 5.7],
  maeDoCoxo14: ["mulher", { tunica: "#ead2ac", manto: "#a8785a", veu: "#d9c79a", faixa: "#6f4a34", pele: 1, cabelo: "#4a2f1a" }, 2.6],
  presbitero14: ["homem2", { tunica: "#e6dcc0", manto: "#4f7f7a", faixa: "#355a56", pele: 2, cabelo: "#8f867c", barba: 1 }, 6.2],
});
// o povo de Listra: gente das montanhas, mantos de lã
const LISTRA14 = [
  veste9("homem2", { tunica: "#d9c39a", manto: "#8a5f3a", faixa: "#5a3c22", pele: 0, cabelo: "#8a5a30", barba: 1 }, 1.8),
  veste9("mulher2", { tunica: "#e8b98a", manto: "#5f8a7a", faixa: "#3f5f54", pele: 1, cabelo: "#3a2414", coque: 1 }, 4.4),
  veste9("idoso", { tunica: "#cfd0b8", manto: "#7a6a8a", faixa: "#534760", pele: 1, cabelo: "#e9e4d8", calvo: 1 }, 6.8),
  veste9("homem", { tunica: "#e2cf9a", manto: "#b0683a", faixa: "#744322", pele: 2, cabelo: "#1f140b", barba: 1 }, 2.5),
  veste9("mulher2", { tunica: "#f0d9b0", manto: "#9a4f6a", faixa: "#6a3449", pele: 3, cabelo: "#17100a", coque: 1 }, 5.8),
  veste9("menino2", { tunica: "#e0b04a", manto: "#e0b04a", faixa: "#8f6a22", pele: 0, cabelo: "#8a5a30", crianca: 1 }, 3.6),
  veste9("menina2", { tunica: "#8fb8a0", manto: "#8fb8a0", faixa: "#557a66", pele: 2, cabelo: "#2a1a0c", crianca: 1 }, 7.2),
];
const q14 = (n) => (x, y, s, t, o) => at(n, x, y, s, t, o);

POSES.rasga14 = (t) => ({ d: [74 + S(t * 9) * 5, -124], e: [-74 - S(t * 9) * 5, -124], frente: 1 });
POSES.puxaCorda14 = (t) => ({ d: [92 + S(t * 5) * 8, -104], e: [58, -92], frente: 1 });
POSES.tiraCoroa14 = (t) => ({ d: [58, -272 + S(t * 4) * 4], e: [-58, -272 + S(t * 4) * 4], frente: 1 });

// a veste rasgada de alto a baixo sobre o peito; por baixo, a túnica de dentro. (x, y) é o pé, u quanto já se abriu
const rasgo14 = (x, y, s, u = 1, dir = 1) => u <= 0 ? "" : g(x, y, [s * dir, s], `<path d="M${n1(-23 * u)} -146 L${n1(-18 * u)} -130 L${n1(-23 * u)} -120 L${n1(-13 * u)} -109 L${n1(-15 * u)} -99 L${n1(-5 * u)} -92 L0 ${n1(-146 + 66 * u)} L${n1(6 * u)} -93 L${n1(15 * u)} -101 L${n1(12 * u)} -111 L${n1(23 * u)} -122 L${n1(18 * u)} -132 L${n1(23 * u)} -146 Q0 -134 ${n1(-23 * u)} -146Z" fill="#e6d3ab"/><path d="M${n1(-23 * u)} -146 L${n1(-18 * u)} -130 L${n1(-23 * u)} -120 L${n1(-13 * u)} -109 L${n1(-15 * u)} -99 L${n1(-5 * u)} -92 L0 ${n1(-146 + 66 * u)} L${n1(6 * u)} -93 L${n1(15 * u)} -101 L${n1(12 * u)} -111 L${n1(23 * u)} -122 L${n1(18 * u)} -132 L${n1(23 * u)} -146" stroke="#3a2010" stroke-opacity=".45" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M${n1(30 * u)} -10 L${n1(26 * u)} -30 L${n1(32 * u)} -44 L${n1(38 * u)} -28 L${n1(44 * u)} -11Z" fill="#3a2010" opacity=".45"/>`);
const paulo14 = (x, y, s, t, o = {}) => paulo(x, y, s, t, o) + rasgo14(x, y, s, 1, o.dir ?? 1);
const barnabe14 = (x, y, s, t, o = {}) => at("barnabe", x, y, s, t, o) + rasgo14(x, y, s, 1, o.dir ?? 1);

// ---- lugares ----
const CASAS14 = ["#e9d3a4", "#d9bd8a", "#efdcb4", "#cfae7c"];
// Icônio: cidade de planície, com álamos
const iconio14 = (n = "dia") => (c, t) => ceu9(c, t, n) + cam(c, monte(930, 40, 0.8, n === "tarde" ? "#b98a7a" : "#a3b8c4"), 0.25) + cam(c, vezes(8, (i) => g(-560 + i * 320, 1090, 1, `<path d="M-9 0 V-120 H9 V0Z" fill="#7a5334"/><path d="M0 -430 Q62 -270 40 -110 Q0 -84 -40 -110 Q-62 -270 0 -430Z" fill="${n === "tarde" ? "#6a7a4a" : "#5f9a5a"}"/>`, S(t * 1.2 + i) * 1.4)), 0.55) + cam(c, vezes(8, (i) => g(-600 + i * 320, 1120, 1, casa(230, 250 + (i * 71) % 130, CASAS14[i % 4]))), 0.75) + cam(c, `<path d="M-1300 1110 Q540 1080 2500 1110 V2500 H-1300Z" fill="${n === "tarde" ? "#d3a272" : "#e2c892"}"/>` + pedrinhas9("#000", 0.08));
// Listra: aldeia de pedra ao pé do monte solitário
const listra14 = (n = "dia") => (c, t) => { const td = n === "tarde", nt = n === "noite", m = td ? "#96707a" : nt ? "#3a3f74" : "#93a9a0"; return ceu9(c, t, n) + cam(c, `<path d="M-900 1100 Q-300 1000 120 700 Q330 520 470 516 Q560 530 700 700 Q1100 1010 1900 1100Z" fill="${m}"/><path d="M350 556 Q410 516 470 516 Q560 530 620 600 L560 584 L510 616 L460 580 L410 610Z" fill="#fff" opacity="${nt ? 0.35 : 0.8}"/>`, 0.2) + cam(c, monte(1030, 30, 2.6, td ? "#a58a5a" : nt ? "#474a80" : "#a9bf7f"), 0.5) + cam(c, vezes(9, (i) => { const x = -640 + i * 300, h = 170 + (i * 67) % 90, a = nt ? "#5f6496" : td ? "#c9976a" : ["#d3c0a0", "#c2ad8c", "#dccbac"][i % 3]; return g(x, 1130, 1, `<rect x="-115" y="${-h}" width="230" height="${h + 10}" rx="10" fill="${a}"/><path d="M-138 ${-h + 8} L0 ${-h - 84} L138 ${-h + 8}Z" fill="${nt ? "#4a4d80" : td ? "#94683f" : "#a88550"}"/><path d="M0 ${-h - 84} L138 ${-h + 8} H60Z" fill="#000" opacity=".1"/><path d="M-26 10 V-66 Q0 -96 26 -66 V10Z" fill="${nt ? "#ffd27a" : "#5c4030"}"/><rect x="50" y="${-h + 52}" width="34" height="38" rx="5" fill="${nt ? "#ffd27a" : "#5c4030"}"/>`); }), 0.8) + cam(c, `<path d="M-1300 1118 Q540 1090 2500 1118 V2500 H-1300Z" fill="${td ? "#c99a6a" : nt ? "#4a4d80" : "#d9c08a"}"/>` + pedrinhas9("#000", 0.09)); };
// a porta de Listra e, ao lado, o templo só com as colunas e a cortina fechada
const portaListra14 = (n = "dia") => (c, t) => listra14(n)(c, t) + cam(c, `<rect x="-200" y="560" width="560" height="580" fill="${n === "tarde" ? "#b98a62" : "#c9b694"}"/><path d="M-200 560 V520 h60 v40 h60 v-40 h60 v40 h60 v-40 h60 v40 h60 v-40 h60 v40 h60 v-40 h80 V560Z" fill="${n === "tarde" ? "#b98a62" : "#c9b694"}"/><path d="M-40 1140 V800 Q80 670 200 800 V1140Z" fill="#5c4030"/><path d="M-40 1140 V800 Q80 670 200 800 V1140" fill="none" stroke="#e6d8ba" stroke-width="20"/><path d="M500 1140 V1096 H1240 V1140Z M530 1096 V1060 H1210 V1096Z" fill="#e2dccb"/><rect x="560" y="700" width="620" height="362" fill="#8f7f9a"/><path d="M560 700 H1180 V1062 H560Z" fill="none"/>${vezes(8, (i) => `<path d="M${590 + i * 78} 706 Q${n1(604 + i * 78 + S(t * 1.5 + i) * 5)} 880 ${590 + i * 78} 1060" stroke="#776886" stroke-width="12" fill="none"/>`)}${vezes(5, (i) => `<rect x="${556 + i * 142}" y="700" width="52" height="362" fill="#f0ead9"/><path d="M${570 + i * 142} 706 V1056 M${590 + i * 142} 706 V1056" stroke="#d3cab2" stroke-width="7"/><rect x="${544 + i * 142}" y="688" width="76" height="22" rx="6" fill="#e2dccb"/>`)}<rect x="530" y="642" width="680" height="50" fill="#e9e2cf"/><path d="M516 646 L870 500 L1224 646Z" fill="#f3eddc" stroke="#d3cab2" stroke-width="10"/>`);
const derbe14 = (n = "dia") => (c, t) => ceu9(c, t, n) + cam(c, monte(900, 70, 2.2, "#a3b28a") + monte(1000, 40, 4, "#b8c48f"), 0.35) + cam(c, vezes(7, (i) => g(-520 + i * 340, 1118, 1, casa(240, 220 + (i * 83) % 120, ["#f0dcb0", "#e6bf94", "#f3e6c4"][i % 3])) + g(-350 + i * 340, 1118, 0.9, arvore(t, i))), 0.75) + cam(c, `<path d="M-1300 1110 Q540 1086 2500 1110 V2500 H-1300Z" fill="#cfc88a"/>` + vezes(6, (i) => g(-300 + i * 330, 1330 + (i % 2) * 40, 0.9, flor(t, i, ["#fff", "#f2a65a", "#e87f9a"][i % 3]))));

// ---- a cura e o engano do povo ----
const banquinho14 = `<path d="M-120 8 V-26 H120 V8Z" fill="#8f7a5a"/><path d="M-130 -26 H130 V-44 H-130Z" fill="#a8906a"/>`;
const coxo14 = (x, y, s, t, o = {}) => noChao12("coxo14", x, y, s, t, o);
const esteira14 = (x, y, s = 1) => g(x, y, s, `<path d="M-190 0 L-150 -34 H150 L190 0Z" fill="#c9a45a"/>${vezes(9, (i) => `<path d="M${-170 + i * 42} -2 L${-136 + i * 34} -32" stroke="#a5803c" stroke-width="5"/>`)}`);
// a fala que os apóstolos não entendem: só riscos ondulados no balão
const falaEstranha14 = (x, y, s, t, k = 0, l = 1) => g(x, y, [s * l, s], `<path d="M-130 -80 Q-130 -130 -76 -130 H86 Q140 -130 140 -80 V-10 Q140 40 86 40 H-30 L-86 96 L-74 38 Q-130 30 -130 -10Z" fill="#fff"/>` + vezes(3, (r) => `<path d="M-88 ${-86 + r * 40} ${vezes(5 - (r === 2 ? 2 : 0), (i) => `q9 ${n1((i + r + k) % 2 ? 22 : -22)} 18 0 q9 ${n1((i + k) % 3 ? -14 : 14)} 18 0`)}" stroke="${["#8a5f3a", "#5f8a7a", "#9a4f6a"][(r + k) % 3]}" stroke-width="8" fill="none" stroke-linecap="round"/>`));
const grinalda14 = (t, r = 70, k = 0) => vezes(12, (i) => { const a = (i / 12) * 2 * PI; return `<ellipse transform="translate(${n1(C(a) * r)} ${n1(S(a) * r)}) rotate(${n1(i * 30 + 60)})" rx="24" ry="12" fill="${i % 2 ? "#4f8f4a" : "#6aa85a"}"/>`; }) + vezes(6, (i) => { const a = (i / 6) * 2 * PI + 0.3; return `<circle cx="${n1(C(a) * r)}" cy="${n1(S(a) * r)}" r="13" fill="${["#f2a65a", "#fff", "#e87f9a"][(i + k) % 3]}"/><circle cx="${n1(C(a) * r)}" cy="${n1(S(a) * r)}" r="5" fill="${OURO}"/>`; });
// coroa de folhas na cabeça: (x, y) é o pé
const naCabeca14 = (x, y, s, t, k = 0, dx = 0) => g(x + dx * s, y - 262 * s, [s * 0.86, s * 0.34], grinalda14(t, 64, k));
const touro14 = (x, y, s, t, k = 0, o = {}) => g(x, y, [s * (o.dir ?? 1), s], boi9(t * (o.anda ? 1 : 0), k, o.cor ?? "#e6ddd0") + g(112, -146, [0.62, 0.86], grinalda14(t, 76, k)) + (o.come ? g(222, -140, 0.42, grinalda14(t, 60, k + 1), S(t * 9) * 12) : ""));
const mesaDeFlores14 = (t) => `<rect x="-120" y="-130" width="240" height="140" rx="10" fill="#bdb3a2"/><path d="M-140 -130 H140 V-154 H-140Z" fill="#d6cdbc"/>` + g(-50, -160, 0.55, grinalda14(t, 66, 0)) + g(60, -164, 0.5, grinalda14(t, 66, 1));
// gente em volta, sentada ou de pé; f(i) muda cada um
const povo14 = (t, l, f = () => ({})) => l.map(([i, x, y, s], k) => LISTRA14[i](x, y, s, t, { dir: x > 540 ? -1 : 1, olhar: 0.5, cara: "riso", ...f(i, k, x) })).join("");
const RODA14 = [[0, 110, 1240, 1.95], [1, 290, 1245, 1.9], [3, 830, 1240, 1.95], [4, 1000, 1245, 1.9], [5, 220, 1330, 1.75], [6, 900, 1330, 1.75]];

// ---- as pedras: só no chão ----
const pedraSolta14 = (x, y, s, k = 0) => g(x, y, s, `<ellipse cy="14" rx="46" ry="9" fill="#000" opacity=".2"/><path d="M-42 12 Q-48 -16 -20 -28 Q8 -38 32 -20 Q50 -4 40 12Z" fill="${["#a89a8a", "#94877a", "#b8aa98"][k % 3]}"/><path d="M-20 -28 Q8 -38 32 -20 Q8 -14 -20 -28Z" fill="#fff" opacity=".25"/>`);
const pedras14 = (l) => l.map(([x, y, s], k) => pedraSolta14(x, y, s, k)).join("");
const muro14 = (y = 420) => (c, t) => muralha9("tarde", { topo: y })(c, t);
const paredeDeSombras14 = (t, xs = [[90, 1.9], [990, 1.9]], o = 0.42) => op(o, `<g style="filter:brightness(0)">` + xs.map(([x, s], i) => semSombra12(P(i % 2 ? "homem2" : "homem", x, 1130, s, t * 0.6, { k: i * 2 + 1, pose: i % 2 ? "ergue" : "aponta", dir: x > 540 ? -1 : 1 }))).join("") + "</g>");
const iconioNome14 = (x, y, t, ini) => g(x, y, pop(t, ini, 0.4), `<text text-anchor="middle" font-family="Literata" font-weight="700" font-size="92" fill="#fff3d0" stroke="#2a1608" stroke-width="8.300" stroke-linejoin="round" paint-order="stroke">Icônio</text>`);
const pauloCaido14 = (x, y, s, t, o = {}) => g(x, y, 1, semSombra12(paulo(0, 0, s, t * 0.35, { pose: "maos", cara: "reza", ...o })) + rasgo14(0, 0, s), o.gira ?? -86);

// ---- a volta ----
const portoAtalia14 = (n = "dia") => (c, t) => beiraMar9(n)(c, t);
const portaDaFe14 = (u) => clarao(540, 800, 700 * u, 0.9) + `<path d="M230 1140 V640 Q540 330 850 640 V1140Z" fill="#cdb48a"/><path d="M290 1140 V670 Q540 420 790 670 V1140Z" fill="#fff3cf"/>` + [-1, 1].map((l) => `<path d="M${540 + l * 250} 1140 V670 Q${n1(540 + l * lerp(125, 222, u))} ${n1(lerp(470, 600, u))} ${n1(540 + l * lerp(2, 196, u))} ${n1(lerp(545, 640, u))} V${n1(lerp(1140, 1176, u))}Z" fill="#8a5a34"/><path d="M${540 + l * 250} 760 L${n1(540 + l * lerp(2, 196, u))} ${n1(lerp(760, 780, u))} M${540 + l * 250} 1000 L${n1(540 + l * lerp(2, 196, u))} ${n1(lerp(1000, 1026, u))}" stroke="#d9a94a" stroke-width="14"/>`).join("");
