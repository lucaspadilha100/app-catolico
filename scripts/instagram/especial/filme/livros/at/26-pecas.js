// inclui: 25-pecas.js
// peças de Atos 26: Paulo menino e moço, os patriarcas e profetas, o trigo que brota, o boi e o aguilhão, a luz de Damasco
const B26 = (f, v, t, d, o = {}) => ({ f: `${v}${f}`, ref: `At 26,${v}`, t, d, ...o });
const saulinho26 = veste9("menino", { tunica: "#3f7a5a", manto: "#3f7a5a", faixa: "#7a3a22", pele: 1, cabelo: "#4a2e18" }, 3.9);
const saulo26 = veste9("homem2", { tunica: "#3f7a5a", manto: "#a9562f", faixa: "#7a3a22", pele: 1, cabelo: "#4a2e18" }, 6.2);
const abraao26 = veste9("idoso", { tunica: "#e9d9b4", manto: "#8a6a3f", faixa: "#5a4226", pele: 1, calvo: 0 }, 2.3);
const moises26 = veste9("idoso", { tunica: "#e6dcc2", manto: "#6a7a5f", faixa: "#4a5540", pele: 1, calvo: 0 }, 4.8);
const profeta26 = veste9("idoso", { tunica: "#e2d3b8", manto: "#7a3f34", faixa: "#4f2820", pele: 2, calvo: 0 }, 7.4);
const PLATEIA26 = [[oficial25, -330], [CONS25[0], -120], [CONS25[1], 1130], [DAMA25, 1400]];
const caidos26 = (t, xs, y, s, f = () => ({})) => xs.map((x, i) => TURMA9[i % 3](x, y + (i % 2) * 24, s, t, { dir: x > 540 ? -1 : 1, olhar: 0.6, cara: "surpresa", ...f(i) })).join("");

const DE26 = { dia: ["#dfc18a", "#ecd3a0"], ouro: ["#dcb06c", "#edc98a"], tarde: ["#c48a5f", "#d8a278"], noite: ["#454f80", "#525c90"], madrugada: ["#a98aa0", "#c2a2ac"] };
const campo26 = (n = "dia", o = {}) => (c, t) => { const [a, b] = DE26[n]; return ceu9(c, t, n) + (o.sol ? cam(c, clarao(o.sol[0], o.sol[1], o.sol[2] ?? 620, 0.95) + `<circle cx="${o.sol[0]}" cy="${o.sol[1]}" r="${o.r ?? 70}" fill="#fff6d2"/>`, 0.1) : "") + cam(c, monte(940, 60, 1.2, a), 0.35) + cam(c, monte(1030, 34, 2.6, b), 0.6) + cam(c, `<path d="M-1300 1110 Q540 1070 2400 1110 V2500 H-1300Z" fill="${o.chao ?? a}"/>` + (o.sulcos ? vezes(9, (i) => `<path d="M-1300 ${1150 + i * 46} Q540 ${1118 + i * 50} 2400 ${1150 + i * 46}" stroke="#7d5230" stroke-width="13" fill="none" opacity=".5"/>`) : pedrinhas9("#000", 0.07))); };
const tendas26 = (t, acesas = 12) => vezes(12, (i) => { const f = Math.floor(i / 6), x = -330 + (i % 6) * 350 + f * 175, y = 1050 + f * 170, s = 0.52 + f * 0.2, on = cl(acesas - i); return g(x, y, s, `<ellipse cy="6" rx="190" ry="16" fill="#000" opacity=".2"/><path d="M-180 0 L-20 -240 H20 L180 0Z" fill="${["#8a5a4a", "#7a6a4a", "#5f6a7a", "#7a5a7a", "#9a7a4a", "#5a7a6a"][i % 6]}"/><path d="M-60 0 L0 -190 L60 0Z" fill="${on > 0.5 ? "#ffdf98" : "#3a3048"}"/>`) + op(on, clarao(x, y - 60 * s, 190 * s, 0.9)); });
const trigo26 = (u, t, k = 0) => { const h = 330 * u, b = S(t * 1.4 + k) * 12 * u; return `<path d="M0 0 Q${n1(b * 0.4)} ${n1(-h * 0.5)} ${n1(b)} ${n1(-h)}" stroke="${u > 0.75 ? "#c9a23f" : "#7fa84a"}" stroke-width="10" fill="none" stroke-linecap="round"/>${u > 0.25 ? `<path d="M0 ${n1(-h * 0.35)} q-50 -20 -66 -70 q58 8 66 62 M${n1(b * 0.4)} ${n1(-h * 0.55)} q50 -20 66 -66 q-58 8 -66 58" fill="#8fb552"/>` : ""}${u > 0.6 ? g(b, -h, (u - 0.6) / 0.4, vezes(9, (i) => `<ellipse cx="${i % 2 ? 13 : -13}" cy="${-8 - i * 13}" rx="10" ry="17" fill="#e9bf4a" transform="rotate(${i % 2 ? 24 : -24} ${i % 2 ? 13 : -13} ${-8 - i * 13})"/>`) + `<ellipse cy="-130" rx="10" ry="18" fill="#f0cf72"/>`) : ""}`; };
const terra26 = (t, u) => `<path d="M-1300 1080 Q540 1050 2400 1080 V2500 H-1300Z" fill="#8a5a36"/><path d="M-1300 1080 Q540 1050 2400 1080 V1120 Q540 1090 -1300 1120Z" fill="#a5713f"/>${vezes(26, (i) => `<ellipse cx="${n1(-400 + sem(i) * 1880)}" cy="${n1(1150 + sem(i + 5) * 420)}" rx="${n1(12 + sem(i + 9) * 26)}" ry="${n1(8 + sem(i + 3) * 12)}" fill="#6f4628" opacity=".6"/>`)}`;
const capas26 = (x, y, s) => g(x, y, s, [["#6b5a44", "#8a7a5f", -70], ["#7a4a3a", "#9a6a55", 60], ["#4f6a5a", "#6f8a78", 0]].map(([a, b, dx], i) => g(dx, -i * 34, 1 - i * 0.12, `<ellipse cy="30" rx="200" ry="20" fill="#000" opacity="${i ? 0 : 0.16}"/><path d="M-190 30 Q-200 -10 -120 -26 Q-80 -70 0 -52 Q60 -78 110 -32 Q184 -28 194 30Z" fill="${a}"/><path d="M-190 30 Q-110 6 -30 16 Q60 30 194 30Z" fill="${b}"/><path d="M-110 -24 Q-50 -16 -24 26 M0 -50 Q26 -8 70 26" stroke="#000" stroke-opacity=".18" stroke-width="8" fill="none" stroke-linecap="round"/>`)).join(""));
const muroSombra26 = (c, t, n, dentro) => viela(c, t, n) + dentro;
const cidadeDeLuz26 = (x, y, s, t) => g(x, y, s, clarao(0, -160, 620, 1) + `<path d="M-420 0 V-150 h60 v-40 h60 v40 h60 V-250 h50 v-50 h60 v50 h50 V-190 h50 v-190 L0 -470 L70 -380 V-190 h50 V-270 h50 v-46 h60 v46 h40 V-150 h60 v-40 h50 v40 h50 V0Z" fill="#fff3c8"/><path d="M-54 0 V-130 Q0 -200 54 -130 V0Z" fill="#fff"/>${vezes(7, (i) => `<path d="M${-330 + i * 110} -60 v-34 q14 -20 28 0 v34Z" fill="#ffd98a"/>`)}`);
const vela26 = (t) => `<path d="M-10 0 V-70 H10 V0Z" fill="#fff6e4"/>` + g(0, -72, 0.7, chama(t));
const comVela26 = (q, x, y, s, t, o = {}) => quem9(q, x, y, s, t, { pose: "vela26", cara: "riso", ...o, mao: g(0, -10, 0.9, vela26(t + x)) }) + clarao(x, y - 170 * s, 150 * s, 0.45);
const venda26 = (x, y, s, o = 1) => op(o, g(x, y, s, `<path d="M-56 -14 Q0 -26 56 -14 V12 Q0 2 -56 12Z" fill="#6b6488"/><path d="M52 -8 l40 -14 M52 4 l34 18" stroke="#6b6488" stroke-width="11" stroke-linecap="round"/>`));
POSES.vela26 = (t) => ({ d: [66, -122 + S(t * 2) * 2], e: [40, -104], frente: 1 });
POSES.estendeMao26 = (t) => ({ d: [142, -186 + S(t * 2) * 4], e: [-58, -96] });
POSES.puxaRedea26 = (t) => ({ d: [104, -128 + S(t * 3) * 5], e: [58, -112 + S(t * 3) * 4], frente: 1 });
POSES.deitaVara26 = (t) => ({ d: [96, -96], e: [-56, -78], frente: 1 });
POSES.livre26 = (t) => ({ d: [96, -206 + S(t * 3) * 5], e: [-96, -206 + S(t * 3 + 1) * 5] });
const ananias26 = veste9("fariseu", { tunica: "#efe6d2", manto: "#a88f5f", faixa: "#6a5a8a", turbante: "#f4ecd8", cabelo: "#8a7f70", barba: 2, pele: 1 }, 5.1);
POSES.ombros26 = (t) => ({ d: [106, -150 + S(t * 3) * 4], e: [-106, -150 + S(t * 3) * 4] });
POSES.ouve26 = (t) => ({ d: [84, -212 + S(t * 3) * 2], e: [-58, -84] });
POSES.aponta26 = (t) => ({ d: [128, -146 + S(t * 5) * 5], e: [-58, -88] });
// "Saulo, Saulo" em letras hebraicas, desenhadas com luz
const shaul26 = (x, y, s, o = 1) => op(o, g(x, y, s, `<g fill="none" stroke="#fffdf0" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"><path d="M88 -40 L96 32 H150 Q164 6 164 -40 M126 -38 Q128 -4 98 8"/><path d="M4 -40 L64 36 M58 -40 Q64 -12 40 -6 M22 -16 Q0 0 2 36"/><path d="M-46 -38 H-26 V36"/><path d="M-116 -84 V-38 H-70 Q-68 0 -100 36"/></g>`));
const ceuMeio26 = (sol = 1) => (c, t) => ceu9(c, t, "dia") + cam(c, clarao(540, 300, 480 * sol, 1) + `<circle cx="540" cy="300" r="${n1(74 * sol)}" fill="#fff8d8"/>`, 0.1);
const luzGrande26 = (t, x, y, u) => clarao(x, y, 1500 * u, 1) + clarao(x, y, 900 * u, 1) + raios(x, y, 2300 * u, t, 40, 0.8 * u);
const boiCampo26 = (t, k = 0) => (c) => cam(c, `<path d="M-1300 1090 H2400 V2500 H-1300Z" fill="#a06a3f"/>${vezes(9, (i) => `<path d="M-1300 ${1130 + i * 42} H2400" stroke="#7d5230" stroke-width="13" opacity=".55"/>`)}`);
const arado26 = `<path d="M150 -128 L-150 -50 L-196 -190 M-150 -50 L-104 6 L-182 4Z" stroke="#7a5230" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const manto26 = (x, y, s, u, t) => g(x, y, s, `<path d="M-90 -230 Q0 -280 90 -230 Q${n1(130 + S(t * 2) * 6)} -100 110 -8 Q0 14 -110 -8 Q${n1(-130 - S(t * 2) * 6)} -100 -90 -230Z" fill="#fff8e0" opacity="${(0.55 * u).toFixed(2)}"/>`);
POSES.reluta26 = (t) => ({ d: [96, -210], e: [-60, -90] });
const tresCruzes26 = (t) => cruzes(540, 1000, 1.35, "#4a2f3f");
const cesta26 = paes(3) + `<path d="M-100 -14 Q-90 60 -56 66 H56 Q90 60 100 -14 Q0 20 -100 -14Z" fill="#b5803f"/><path d="M-94 14 Q0 44 94 14 M-80 40 Q0 64 80 40" stroke="#7d5426" stroke-width="7" fill="none"/>`;
const isaias26 = veste9("idoso", { tunica: "#e9dcc0", manto: "#5a6a8a", faixa: "#3f4c66", pele: 0, calvo: 0 }, 9.6);
POSES.algemas26 = (t) => ({ d: [100, -186 + S(t * 2) * 5], e: [-100, -186 + S(t * 2 + 1) * 5], frente: 1 });
POSES.boceja26 = (t) => ({ d: [70, -190], e: [-60, -90] });
POSES.basta26 = (t) => ({ d: [120, -168 + S(t * 3) * 3], e: [-62, -112] });
