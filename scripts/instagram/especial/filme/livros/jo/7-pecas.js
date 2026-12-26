// inclui: 6-pecas.js
// peças do capítulo 7: a festa das Tendas em Jerusalém, a água viva, os guardas
const V7 = (f, v, t, d, o = {}) => ({ f: `${v}${f}`, ref: `Jo 7,${v}`, t, d, ...o });
POSES.fala7 = (t) => ({ d: [96 + S(t * 4) * 10, -150 + S(t * 5) * 14], e: [-60, -84], frente: 1 });
POSES.brado = (t) => ({ d: [104 + S(t * 3) * 6, -286 + S(t * 4) * 6], e: [-104 - S(t * 3) * 6, -286 + S(t * 4 + 1) * 6] });
POSES.ergue7 = (t) => ({ d: [84, -246 + S(t * 3) * 6], e: [-60, -90] });
POSES.eleva7 = (t) => ({ d: [34, -262 + S(t * 2) * 2], e: [-34, -262 + S(t * 2) * 2], frente: 1 });
POSES.despeja7 = (t) => ({ d: [92, -178 + S(t * 3) * 2], e: [70, -150 + S(t * 3) * 2], frente: 1 });
POSES.aponta7 = (t) => ({ d: [104, -164 + S(t * 5) * 4], e: [-60, -84], frente: 1 });
POSES.lanca = (t) => ({ d: [84, -118 + S(t * 2) * 2], e: [-60, -80] });
POSES.leva7 = (t) => ({ d: [58, -128 + S(t * 3) * 3], e: [22, -112 + S(t * 3) * 3], frente: 1 });

// os parentes de Jesus são os mesmos homens das bodas de Caná
Object.assign(GENTE, {
  par0: ["homem", { tunica: "#d9c3a0", manto: "#6f7fa8", faixa: "#4a567a", pele: 0, cabelo: "#4a2f1c", barba: 1 }],
  par1: ["homem", { tunica: "#cfd8c0", manto: "#a8704a", faixa: "#6b4426", pele: 1, cabelo: "#2e1d10", barba: 1, turbante: "#efe3c8" }],
  par2: ["homem", { tunica: "#e3d0b0", manto: "#7a9a7a", faixa: "#4f6a4f", pele: 0, cabelo: "#7a4a26", barba: 0 }],
  curado: ["homem", { tunica: "#d8d0c2", manto: "#a08f7c", faixa: "#6f5f4e", pele: 1, cabelo: "#4a3018" }],
  nico: ["idoso", { tunica: "#efe6d2", manto: "#3f6f73", faixa: OURO, turbante: "#dfe8e4", cabelo: "#eee9de", barba: 2, calvo: 0, pele: 0 }],
  abraao: ["idoso", { tunica: "#f0dcb0", manto: "#3f8272", faixa: "#8a5a2e", calvo: 0, turbante: "#fff6e0", cabelo: "#f6f3ec", longo: 1, pele: 1 }],
  davi: ["rei", { tunica: "#e9d2a0", manto: "#8a3f5e", faixa: OURO, barba: 1, cabelo: "#7a4526", pele: 1 }],
  davizinho: ["menino", { tunica: "#e3c088", manto: "#e3c088", faixa: "#8a5a2e", pele: 1, cabelo: "#7a4526" }],
  sacer: ["idoso", { tunica: "#fffaf0", manto: "#f0e6cc", faixa: "#3f6f9a", turbante: "#fffdf5", calvo: 0, cabelo: "#e8e2d4", pele: 1 }],
  levita: ["homem", { tunica: "#fffaf0", manto: "#e6dcc4", faixa: "#b5454a", turbante: "#fffdf5", cabelo: "#3b2412", pele: 3 }],
  g0: ["homem", { tunica: "#6a6f5a", manto: "#3f4658", faixa: "#c9a062", turbante: "#9a9484", pele: 1, cabelo: "#2a1a0c" }],
  g1: ["homem", { tunica: "#7a5f4a", manto: "#3f4658", faixa: "#c9a062", turbante: "#9a9484", pele: 3, cabelo: "#17100a", barba: 0 }],
  g2: ["homem", { tunica: "#6a6f5a", manto: "#3f4658", faixa: "#c9a062", turbante: "#9a9484", pele: 0, cabelo: "#54361d" }],
  g3: ["homem", { tunica: "#7a5f4a", manto: "#3f4658", faixa: "#c9a062", turbante: "#9a9484", pele: 2, cabelo: "#17100a" }],
  ch0: ["fariseu", CHEFES[0]], ch1: ["fariseu", CHEFES[1]], ch2: ["fariseu", CHEFES[2]], ch3: ["fariseu", CHEFES[3]],
});
const bastao = `<path d="M0 -190 V150" stroke="#7d5230" stroke-width="13" stroke-linecap="round"/><path d="M-13 -186 L0 -240 L13 -186Z" fill="#b9b4aa"/>`;
const esteira7 = g(0, 0, 1, `<rect x="-74" y="-24" width="148" height="48" rx="24" fill="#c9a062"/><path d="M-44 -24 V24 M44 -24 V24" stroke="#8a5a2e" stroke-width="8"/><circle cx="74" r="24" fill="#b58a4c"/><path d="M74 -12 a12 12 0 1 1 -10 18" stroke="#8a5a2e" stroke-width="5" fill="none"/>`);
const fala2 = (t, i = 0) => (Math.floor(t * 3.4 + i) % 2 ? 1 : 0);
const tabuas = (s = 1) => g(0, 0, s, `<path d="M-62 50 V-40 Q-62 -72 -31 -72 Q0 -72 0 -40 V50Z M4 50 V-40 Q4 -72 35 -72 Q66 -72 66 -40 V50Z" fill="#cfc6b8" stroke="#8d8374" stroke-width="5"/>${vezes(4, (i) => `<path d="M-50 ${-34 + i * 20} H-12 M16 ${-34 + i * 20} H54" stroke="#8d8374" stroke-width="5" stroke-linecap="round"/>`)}`);

// ---- a festa das Tendas ----
const VERDES = ["#5f9a4a", "#78ae58", "#4c8544", "#8fbf62"];
// um ramo com folhas, saindo da origem para a direita
const ramo7 = (l = 180, k = 0) => `<path d="M0 0 Q${l * 0.5} ${-l * 0.16} ${l} ${l * 0.08}" stroke="#7d6a34" stroke-width="7" fill="none" stroke-linecap="round"/>${vezes(9, (i) => { const u = (i + 1) / 9, x = l * u, y = -l * 0.32 * u * (1 - u) + l * 0.08 * u * u; return `<ellipse cx="${n1(x)}" cy="${n1(y + (i % 2 ? 15 : -13))}" rx="27" ry="10" fill="${VERDES[(i + k) % 4]}" transform="rotate(${(i % 2 ? 34 : -34) + 6} ${n1(x)} ${n1(y + (i % 2 ? 15 : -13))})"/>`; })}`;
const FRUTAS = [
  `<circle cy="24" r="21" fill="#c8453c"/><path d="M-8 4 L0 -6 L8 4Z" fill="#e0a63a"/><circle cx="-7" cy="18" r="5" fill="#fff" opacity=".35"/>`,
  `<ellipse cy="26" rx="17" ry="23" fill="#f2cf4a"/><circle cx="-6" cy="18" r="5" fill="#fff" opacity=".45"/>`,
  vezes(9, (i) => `<circle cx="${[-14, 0, 14, -8, 8, 0, -14, 14, 0][i]}" cy="${[10, 8, 10, 24, 24, 38, 22, 22, 52][i]}" r="10" fill="${i % 2 ? "#7a5aa0" : "#8f6cb8"}"/>`),
];
const pende = (x, y, l, i, t) => g(x, y, 1, `<path d="M0 0 V${l}" stroke="#8a6a3a" stroke-width="4"/>${g(0, l, 1, FRUTAS[i % 3])}`, S(t * 1.6 + i) * 7);
// a cabana de ramos: chão em 0, 330 de altura; o.dentro desenha quem está nela
const cabana = (x, y, s, t, o = {}) => { const k = o.k ?? 0, p = o.pano ?? ["#efe0bd", "#dfb99a", "#c9d3c4"][k % 3]; return g(x, y, s, `<ellipse rx="215" ry="20" fill="#000" opacity=".14"/><rect x="-170" y="-272" width="340" height="272" fill="${p}"/><rect x="-170" y="-272" width="340" height="272" fill="${o.luz ? "#ffd58a" : "#5a3a2c"}" opacity="${o.luz ? 0.55 : 0.24}"/>${o.luz ? `<circle cy="-150" r="170" fill="url(#clarao)"/>` : ""}${o.dentro ?? ""}${[-176, 176].map((q) => `<path d="M${q} 0 V-300" stroke="#8a5a34" stroke-width="20" stroke-linecap="round"/><path d="M${q} -120 q14 -20 0 -40 t0 -40" stroke="#5f9a4a" stroke-width="7" fill="none"/>`).join("")}${vezes(4, (i) => pende(-114 + i * 76, -272, 20 + (i % 2) * 20, i + k, t))}<path d="M-206 -276 H206" stroke="#8a5a34" stroke-width="20" stroke-linecap="round"/>${vezes(5, (i) => g(-200 + i * 78, -286 - (i % 2) * 12, 0.9, ramo7(150, i + k), S(t * 1.3 + i + k) * 3 - 6))}${vezes(5, (i) => g(200 - i * 78, -306 - (i % 2) * 14, [-0.9, 0.9], ramo7(150, i + k + 1), S(t * 1.2 + i + k) * 3 + 6))}`); };
const grinalda = (x0, x1, y, t, k = 0) => vezes(13, (i) => { const u = i / 12, x = lerp(x0, x1, u), q = y + 150 * u * (1 - u) * 1.6 + S(t * 1.4 + k + u * 4) * 4; return g(x, q, 0.62, ramo7(120, i + k), (u - 0.5) * 50 + (i % 2) * 40) + (i % 3 === 1 ? g(x, q + 4, 0.9, pende(0, 0, 14, i + k, t)) : ""); });
const ruaDaFesta = (c, t, n = "dia", o = {}) => vila(c, t, n, { luz: n === "noite" ? 0.8 : 0, ...o }) + cam(c, (o.cabanas ?? [[130, 1130, 1], [960, 1130, 1], [-330, 1140, 1.1], [1420, 1140, 1.1]]).map(([x, y, s], i) => cabana(x, y, s, t, { k: i, luz: n === "noite", dentro: o.dentro?.[i] ?? "" })).join(""), 0.92);
const atrioFesta = (c, t, n = "dia", o = {}) => atrio(c, t, n, o) + cam(c, [-300, 540, 1380].map((x, i) => grinalda(x - 420, x + 420, 330, t, i)).join(""), 0.75);
const galeriaFesta = (c, t, n = "dia", o = {}) => galeria(c, t, n, o) + cam(c, [-135, 315, 765, 1215].map((x, i) => grinalda(x - 200, x + 200, 330, t, i)).join(""), 0.8);
// o feixe de palma, murta e salgueiro que cada um leva na festa
const feixeDeRamos = `<path d="M0 46 V-60" stroke="#8a6a3a" stroke-width="13" stroke-linecap="round"/><path d="M0 -50 Q-16 -170 0 -250 Q16 -170 0 -50Z" fill="#7fae52"/><path d="M-4 -40 Q-44 -120 -40 -186 Q-10 -130 -4 -40Z" fill="#5f9a4a"/><path d="M4 -40 Q44 -120 40 -186 Q10 -130 4 -40Z" fill="#4c8544"/><path d="M-6 -34 Q-60 -80 -76 -130 Q-26 -100 -6 -34Z M6 -34 Q60 -80 76 -130 Q26 -100 6 -34Z" fill="#8fbf62"/><rect x="-13" y="-40" width="26" height="24" rx="6" fill="#e0b84a"/>`;
const fundoFesta = (c, t, n = "dia", o = {}) => vila(c, t, n, o);

// ---- a água viva ----
const jarroOuro = (s = 1, r = 0) => g(0, 0, s, `<path d="M-26 -84 H22 L36 -96 L30 -66 Q66 -40 56 8 Q46 44 0 44 Q-46 44 -56 8 Q-66 -40 -26 -62Z" fill="${OURO}"/><path d="M18 -62 Q66 -40 56 8 Q46 44 6 44 Q46 0 18 -62Z" fill="#c98f2e" opacity=".5"/><path d="M-30 -76 Q-88 -60 -54 0" stroke="${OURO}" stroke-width="13" fill="none"/><path d="M-50 -8 Q0 8 52 -8" stroke="#fff0bd" stroke-width="7" fill="none"/>`, r);
// um rio que nasce no primeiro ponto do traço; u vai de 0 a 1
const rio7 = (d, w, t, u = 1, o = {}) => { const da = `pathLength="100" stroke-dasharray="${n1(100 * cl(u))} 220"`; return u <= 0 ? "" : `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" ${da} stroke="${o.a ?? "#3f9fd6"}" stroke-width="${w}"/><path d="${d}" ${da} stroke="${o.b ?? "#7fd0f3"}" stroke-width="${n1(w * 0.72)}"/><path d="${d}" ${da} stroke="${o.c ?? "#d8f4ff"}" stroke-width="${n1(w * 0.26)}"/>${u > 0.55 ? [-0.3, 0.02, 0.32].map((q, i) => `<path d="${d}" transform="translate(0 ${n1(q * w)})" pathLength="100" stroke-dasharray="3 ${8 + i * 2}" stroke-dashoffset="${n1(-t * (24 + i * 7))}" stroke="#fff" stroke-opacity="${n1(cl((u - 0.55) * 3) * 8) / 10}" stroke-width="${n1(Math.max(4, w * 0.05))}"/>`).join("") : ""}</g>`; };
const gotas = (x, y, t, n = 16, r = 260, k = 0) => vezes(n, (i) => { const v = (t * (0.7 + sem(i + k) * 0.5) + sem(i + 3 + k)) % 1, a = -PI * (0.12 + 0.76 * sem(i + 7 + k)); return `<circle cx="${n1(x + C(a) * r * v)}" cy="${n1(y + S(a) * r * v + 220 * v * v)}" r="${n1(6 + sem(i + 9) * 7)}" fill="${i % 3 ? "#a9e2f9" : "#fff"}" opacity="${n1(10 * (1 - v)) / 10}"/>`; });
// a pomba com contorno dourado, para se ver sobre a luz
const pomba7 = (t, x, y, s, r = 0) => clarao(x, y, 190 * s, 0.95) + raios(x, y, 270 * s, t, 22, 0.35) + g(x, y, s * 1.1, ave(t, "#e9b24a"), r) + g(x, y, s, ave(t, "#fffdf5"), r);
const linguas = (t, x, y, s) => g(x, y + S(t * 5 + x) * 4, s, chama(t + x));
// campo que a água faz florir; u controla o verde
const jardim7 = (c, t, u = 1) => cam(c, ceu("ouro"), 0.08) + clarao(540, 420, 1000, 0.8) + cam(c, monte(980, 40, 1.6, "#d9b673") + op(u, monte(980, 40, 1.6, "#a9c06a")), 0.4) + cam(c, `<path d="M-1200 1070 Q400 1020 2300 1070 V2400 H-1200Z" fill="#dcb878"/>` + op(u, `<path d="M-1200 1070 Q400 1020 2300 1070 V2400 H-1200Z" fill="#93bf5e"/>`) + vezes(24, (i) => g(-560 + (i % 12) * 190 + sem(i) * 60, 1130 + Math.floor(i / 12) * 150 + sem(i + 2) * 40, 1.05 * cl(u * 2.2 - sem(i + 5)), flor(t, i, ["#ff8fa6", "#fff1a0", "#b9a2ff", "#ffffff", "#ffb06a"][i % 5]))));

const talha7 = (i, t, cor) => `<ellipse rx="96" ry="15" fill="#000" opacity=".18"/><path d="M-46 0 Q-122 -70 -98 -172 Q-88 -218 -58 -232 V-262 H58 V-232 Q88 -218 98 -172 Q122 -70 46 0Z" fill="#cfc4b2"/><path d="M58 -262 V-232 Q88 -218 98 -172 Q122 -70 46 0 H10 Q84 -80 40 -262Z" fill="#000" opacity=".1"/><ellipse cy="-262" rx="58" ry="15" fill="#e3d9c8"/><ellipse cy="-262" rx="46" ry="10" fill="${cor}"/>`;

// ---- salas e lembranças ----
const salaChefes = (c, t, n = "tarde") => { const [a, b, d] = [["#9a7f8f", "#84697c", "#6c5468"], ["#5f5a86", "#4c4872", "#3d3a60"]][n === "noite" ? 1 : 0]; return ret(b) + cam(c, `<rect x="-900" y="-400" width="2900" height="1520" fill="${a}"/>${vezes(5, (i) => { const x = -420 + i * 480; return `<path d="M${x - 84} 760 V470 Q${x} 370 ${x + 84} 470 V760Z" fill="${n === "noite" ? "#1a2456" : "#f2b27c"}"/><path d="M${x - 84} 760 V470 Q${x} 370 ${x + 84} 470 V760Z" fill="none" stroke="${d}" stroke-width="18"/>`; })}${vezes(4, (i) => { const x = -180 + i * 480; return `<path d="M${x - 62} 220 H${x + 62} V${720} L${x} 760 L${x - 62} 720Z" fill="#8a3f4e"/><path d="M${x - 62} 660 H${x + 62}" stroke="${OURO}" stroke-width="12"/><circle cx="${x}" cy="440" r="30" fill="none" stroke="${OURO}" stroke-width="9"/>`; })}<rect x="-900" y="180" width="2900" height="46" fill="${d}"/>`, 0.75) + cam(c, `<rect x="-1200" y="1080" width="3500" height="1500" fill="${d}"/><path d="M-200 1130 H1280 L1500 1420 H-420Z" fill="#a5484a"/><path d="M-170 1152 H1250 L1440 1396 H-360Z" fill="none" stroke="${OURO}" stroke-width="9"/>${[-240, 1320].map((x, i) => g(x, 1090, 1.15, `<path d="M0 0 V-330 M-56 0 H56" stroke="#b5822a" stroke-width="17" stroke-linecap="round"/><path d="M-60 -330 H60 L38 -296 H-38Z" fill="${OURO}"/>${g(0, -326, 1.4, chama(t + i))}`) + clarao(x, 660, 300, 0.6)).join("")}`); };
const sinai = (c, t, n = "tarde") => ermo(c, t, n) + cam(c, `<path d="M-500 1130 L60 560 L230 640 L430 380 L640 610 L820 520 L1560 1130Z" fill="#a8644a"/><path d="M430 380 L640 610 L820 520 L1560 1130 H700Z" fill="#8a4f3e"/>`, 0.6) + cam(c, vezes(7, (i) => nuvem(-300 + i * 270 + S(t + i) * 16, 470 + (i % 2) * 70, 1.6, 0.92, i % 2 ? "#ffeab8" : "#fff6dc")), 0.6) + clarao(430, 380, 620, 0.9);
const sombraDe = (c, o = 0.35, cor = "#2c2440") => op(o, c.replace(/fill="#[0-9a-f]{3,6}"/g, `fill="${cor}"`).replace(/stroke="#[0-9a-f]{3,6}"/g, `stroke="${cor}"`));

// o altar de pedra do Templo e o candelabro alto do pátio
const altar7 = (s = 1) => g(0, 0, s, `<rect x="-250" y="-90" width="500" height="90" fill="#cbb48e"/><rect x="-200" y="-230" width="400" height="146" fill="#dcc7a0"/><path d="M-200 -230 l-14 -44 h44 v44Z M200 -230 l14 -44 h-44 v44Z" fill="#dcc7a0"/><path d="M60 -230 H200 V-84 H60Z" fill="#000" opacity=".08"/>${vezes(5, (i) => `<rect x="${-184 + i * 78}" y="${-210 + (i % 2) * 56}" width="56" height="34" rx="6" fill="#000" opacity=".06"/>`)}`);
const candelabro = (t, s = 1, k = 0) => g(0, 0, s, `<path d="M-60 0 H60 L30 -26 H-30Z" fill="#c98f2e"/><path d="M0 -20 V-520" stroke="${OURO}" stroke-width="24"/><path d="M-150 -520 Q-150 -380 0 -380 Q150 -380 150 -520 M-76 -520 Q-76 -440 0 -440 Q76 -440 76 -520" stroke="${OURO}" stroke-width="18" fill="none"/>${[-150, -76, 0, 76, 150].map((x, i) => `<path d="M${x - 30} -540 H${x + 30} L${x + 18} -512 H${x - 18}Z" fill="${OURO}"/>${g(x, -538, 1.3, chama(t + i + k))}`).join("")}`) + clarao(0, -580 * s, 420 * s, 0.55);
const harpa = `<path d="M-40 60 Q-70 -60 -20 -110 Q40 -90 70 -50" stroke="#a5652c" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-40 60 Q30 50 70 -50" stroke="#c98a4a" stroke-width="16" fill="none" stroke-linecap="round"/>${vezes(6, (i) => `<path d="M${-46 + i * 17} ${-60 - i * 6 + i * i * 2} L${-24 + i * 15} ${56 - i * i * 3}" stroke="#fff3d0" stroke-width="3"/>`)}`;
// a cidade de Davi no alto dos campos
const belem7 = (c, t, n = "noite") => cam(c, ceu(n), 0.08) + (n === "noite" ? cam(c, estrelas(t, 110, 900), 0.12) : cam(c, nuvem(100 + t * 12, 320, 1) + nuvem(820 + t * 8, 240, 0.8), 0.2)) + cam(c, monte(960, 60, 1.1, n === "noite" ? "#2f3668" : "#c9b06a") + g(540, 930, 1, cidadezinha(0, 0, 1.15, n, 1, 2)), 0.45) + cam(c, `<path d="M-1200 1070 Q400 1000 2300 1070 V2400 H-1200Z" fill="${n === "noite" ? "#263258" : "#a9b85e"}"/>` + vezes(14, (i) => tufo(-560 + i * 165, 1130 + sem(i) * 160, 0.34, i, t, n === "noite" ? ["#1f3c48", "#2f5560"] : ["#7f9440", "#a3b24e"])));

const letreiroSeguro = (txt, t) => letreiro(txt, 540, 430, 140, t, 0.3);
const palacioDavi = (c, t) => cam(c, `<rect x="-900" y="-400" width="2900" height="1520" fill="#c9825f"/>${vezes(5, (i) => { const x = -420 + i * 480; return `<path d="M${x - 110} 1100 V500 Q${x} 360 ${x + 110} 500 V1100Z" fill="#ffcf96"/><path d="M${x - 110} 1100 V500 Q${x} 360 ${x + 110} 500 V1100" fill="none" stroke="#8f4f3a" stroke-width="20"/>`; })}${vezes(6, (i) => `<rect x="${-690 + i * 480}" y="300" width="60" height="800" fill="#e8c08a"/><rect x="${-706 + i * 480}" y="280" width="92" height="34" fill="${OURO}"/>`)}<rect x="-900" y="210" width="2900" height="50" fill="${OURO}"/>`, 0.75) + cam(c, `<rect x="-1200" y="1080" width="3500" height="1500" fill="#8a4f3e"/><path d="M-100 1130 H1180 L1400 1420 H-320Z" fill="#6a3f80"/><path d="M-70 1152 H1150 L1340 1396 H-260Z" fill="none" stroke="${OURO}" stroke-width="9"/>`);

const planos = [];
