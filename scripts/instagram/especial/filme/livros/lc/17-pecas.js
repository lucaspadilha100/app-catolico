// inclui: 14-pecas.js
// peças do capítulo 17 e do 18 de Lucas
const L17 = (f, v, ...resto) => ({ ...L13(`q${f}`, v, ...resto), ref: `Lc 17,${v}` });
const J17 = (x, y, s, t, o = {}) => clarao(x, y - 200 * s, 250 * s, 0.9) + jesus13(x, y, s, t, o);
const muda17 = (t, a, b, ini, dur) => lerp(a, b, ease((t - ini) / dur));
const pedraMo17 = (s = 1, r = 0) => g(0, 0, s, `<circle r="150" fill="#8f867e"/><circle r="150" fill="none" stroke="#756c65" stroke-width="16"/>${vezes(10, (i) => `<path d="M${n1(C(i * PI / 5) * 56)} ${n1(S(i * PI / 5) * 56)} Q${n1(C(i * PI / 5 + 0.2) * 100)} ${n1(S(i * PI / 5 + 0.2) * 100)} ${n1(C(i * PI / 5) * 132)} ${n1(S(i * PI / 5) * 132)}" stroke="#756c65" stroke-width="8" fill="none" stroke-linecap="round"/>`)}<circle r="36" fill="#4a423e"/><path d="M-112 -76 A136 136 0 0 1 -20 -134" stroke="#fff" stroke-opacity=".35" stroke-width="12" fill="none" stroke-linecap="round"/>`, r);
// o moinho de mão, com as duas pedras deitadas
const moinho17 = (x, y, s, t) => { const a = t * 3.4; return g(x, y, s, `<ellipse cy="34" rx="210" ry="30" fill="#000" opacity=".16"/><path d="M-200 -10 V22 Q0 72 200 22 V-10Z" fill="#7d746d"/><ellipse cy="-10" rx="200" ry="44" fill="#a39a90"/><path d="M-158 -66 V-22 Q0 22 158 -22 V-66Z" fill="#8f867e"/><ellipse cy="-66" rx="158" ry="36" fill="#b9b0a6"/><ellipse cy="-68" rx="30" ry="9" fill="#4a423e"/><path d="M${n1(C(a) * 112)} ${n1(-68 + S(a) * 24)} v-58" stroke="#7d5230" stroke-width="18" stroke-linecap="round"/>${vezes(6, (i) => { const u = (t * 0.8 + i / 6) % 1; return `<circle cx="${n1(-190 + i * 76)}" cy="${n1(-6 + u * 46)}" r="${n1(9 * (1 - u * 0.5))}" fill="#fbf0d0"/>`; })}`); };
// a amoreira; u levanta a árvore e mostra as raízes
const amoreira17 = (t, u = 0) => `${u > 0.02 ? `<g opacity="${cl(u * 3).toFixed(2)}">${[-1, 1, -0.4, 0.5].map((l, i) => `<path d="M${n1(l * 14)} 0 q${n1(l * 26)} 30 ${n1(l * 40 + S(t * 6 + i) * 8)} 66 q${n1(l * 4)} 20 ${n1(l * 20)} 34" stroke="#6b4426" stroke-width="13" fill="none" stroke-linecap="round"/>`).join("")}</g>` : ""}<path d="M-26 8 Q-10 -70 -30 -160 L30 -160 Q10 -70 28 8Z" fill="#7d5230"/><path d="M0 -120 Q-50 -170 -90 -190 M0 -130 Q50 -170 92 -196" stroke="#7d5230" stroke-width="18" fill="none" stroke-linecap="round"/>${g(0, -170, 1, `<circle cx="-96" cy="-30" r="82" fill="#3d7f46"/><circle cx="98" cy="-36" r="84" fill="#3d7f46"/><circle cy="-96" r="112" fill="#4f9a55"/><circle cx="-50" cy="-10" r="70" fill="#4f9a55"/><circle cx="54" cy="-14" r="70" fill="#5aa85f"/>${vezes(14, (i) => `<ellipse cx="${[-120, -70, -20, 40, 90, 140, -100, -45, 10, 66, 118, -60, 20, 84][i]}" cy="${[-40, -120, -160, -140, -90, -30, 10, -60, -100, -50, 14, 24, -10, 34][i]}" rx="10" ry="14" fill="${i % 3 ? "#7a2f5a" : "#a83f6a"}"/>`)}`, S(t * 1.6) * 1.5)}`;
const terraCova17 = (x, y, s) => g(x, y, s, `<ellipse rx="130" ry="26" fill="#6b4a30"/><ellipse cy="4" rx="96" ry="16" fill="#4a3222"/>`);
const semente17 = (s = 1) => `<ellipse rx="${8 * s}" ry="${7 * s}" fill="#c98f2e"/><circle cx="${-2 * s}" cy="${-2 * s}" r="${2 * s}" fill="#ffe9ae"/>`;
const arado17 = `<path d="M-150 -150 L-60 -40 L150 -70" stroke="#7d5230" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-76 -56 L-30 26 L10 -34Z" fill="#8f96a8"/>`;
const sulcos17 = (y = 1120, n = 6) => `<path d="M-1300 ${y} H2400 V2600 H-1300Z" fill="#9a6a42"/>` + vezes(n, (i) => `<path d="M-1300 ${y + 40 + i * 40} H2400" stroke="#7a5230" stroke-width="9" opacity=".6"/>`);
const patrao17 = veste13("homem", { tunica: "#ecd9ae", manto: "#8a5a3a", faixa: "#c98f3f", turbante: "#d9b06a", pele: 1, cabelo: "#5a4636", barba: 1 }, 3.3);
const servo17 = veste13("homem2", { tunica: "#d9c79a", manto: "#6a8f7a", faixa: "#3f6552", pele: 3, cabelo: "#2a1a10" }, 4.6);
const irmaoA17 = veste13("homem2", { tunica: "#e6c08a", manto: "#4f8a7a", faixa: "#2f5f52", pele: 1, cabelo: "#5a3a1f" }, 1.8);
const irmaoB17 = veste13("homem2", { tunica: "#d9b0a0", manto: "#a8553f", faixa: "#6b3022", pele: 1, cabelo: "#2e1d10" }, 5.1);

// os dez doentes de lepra; o 0 é o samaritano
const DEZ17 = [
  ["homem", { pele: 2, cabelo: "#2a1a10", turbante: "#d98a3a" }, { tunica: "#f0c878", manto: "#c9682f", faixa: "#7a3a1c" }],
  ["homem", { pele: 1, cabelo: "#4a3a2c" }, { tunica: "#e3d3a8", manto: "#5f8a5f", faixa: "#3f5f3f" }],
  ["homem2", { pele: 0, cabelo: "#8a5527" }, { tunica: "#d9e0c0", manto: "#8a5a7a", faixa: "#5a3650" }],
  ["idoso", { pele: 1 }, { tunica: "#efe2c4", manto: "#7a6a4a", faixa: "#54472f" }],
  ["homem", { pele: 3, cabelo: "#1d120a" }, { tunica: "#e8b98a", manto: "#4f7f86", faixa: "#2f5560" }],
  ["homem2", { pele: 4, cabelo: "#17100a" }, { tunica: "#f0dca0", manto: "#a84a4a", faixa: "#6b2a2a" }],
  ["homem", { pele: 0, cabelo: "#6b4426", longo: 1 }, { tunica: "#d3e0d6", manto: "#a87f3f", faixa: "#6b4f22" }],
  ["homem2", { pele: 1, cabelo: "#3b2412" }, { tunica: "#e9c9b0", manto: "#6f7f3f", faixa: "#454f24" }],
  ["idoso", { pele: 3, calvo: 0, longo: 1 }, { tunica: "#dfd6e6", manto: "#6a5a8a", faixa: "#453a5f" }],
  ["homem", { pele: 1, cabelo: "#8a4a22", barba: 1 }, { tunica: "#f0e0b8", manto: "#8f5a3a", faixa: "#5f3a22" }],
];
const CINZA17 = ["#a9a398", "#b3a994", "#9f9a92", "#b0a48e"], CINZB17 = ["#8d8679", "#968a74", "#837d76", "#8f826c"];
const doente17 = (i, x, y, s, t, o = {}) => P(DEZ17[i][0], x, y, s, t, { k: i * 1.7 + 1, cara: "triste", ...o, roupa: { ...DEZ17[i][1], tunica: CINZA17[i % 4], manto: CINZB17[i % 4], faixa: i ? "#6b6459" : "#c9783a", faixas: 1, ...(o.roupa ?? {}) } });
const limpo17 = (i, x, y, s, t, o = {}) => P(DEZ17[i][0], x, y, s, t, { k: i * 1.7 + 1, cara: "riso", ...o, roupa: { ...DEZ17[i][1], ...DEZ17[i][2], ...(o.roupa ?? {}) } });
const sam17 = (x, y, s, t, o = {}) => limpo17(0, x, y, s, t, o);
// a transformação de um deles, com luz: u de 0 a 1
const muda17b = (i, x, y, s, t, u, o = {}) => (u <= 0 ? doente17(i, x, y, s, t, o) : u >= 1 ? limpo17(i, x, y, s, t, o) : `<g>${doente17(i, x, y, s, t, o)}</g>` + op(u, limpo17(i, x, y, s, t, o)) + clarao(x, y - 160 * s, 260 * s * S(u * PI), 1));
POSES.prostra17 = () => ({ d: [104, -62], e: [66, -50], frente: 1 });
const aosPes17 = (x, y, s, t, o = {}) => sam17(x, y, s, t, { dir: 1, ajoelha: 1, tomba: 52, pose: "prostra17", cara: "reza", ...o });
const colina17 = (n = "dia") => (c, t) => ceu13(c, t, n) + cam(c, monte(920, 80, 0.6, "#b9cf96"), 0.35) + cam(c, vezes(7, (i) => g(760 + (i % 4) * 130, 985 - Math.floor(i / 4) * 60, 0.55, casa(190, 210 + (i % 3) * 40, COR13[i % 4]))) + g(420, 1010, 0.9, oliveira(t, 1)) + g(-260, 1000, 1, oliveira(t, 2)) + g(1420, 1010, 1, oliveira(t, 3)), 0.6) + cam(c, chao13("#c9c987", 1050) + `<path d="M-1300 1130 Q540 1092 2400 1130 V1300 Q540 1270 -1300 1300Z" fill="#efd9a0"/>` + vezes(11, (i) => g(-460 + i * 200, 1346 + (i % 2) * 24, 0.8, flor(t, i, ["#ffd166", "#fff", "#e58fa6"][i % 3]))));

// o relâmpago que clareia o céu de um lado ao outro
const relampago17 = (u, o = 1) => { const p = "M-460 420 L-150 360 L-60 470 L240 330 L330 460 L640 300 L720 440 L1010 320 L1100 430 L1560 340"; return `<g opacity="${cl(o).toFixed(2)}" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="${p}" pathLength="1" stroke-dasharray="${cl(u).toFixed(3)} 1" stroke="#ffe9ae" stroke-width="54" opacity=".4"/><path d="${p}" pathLength="1" stroke-dasharray="${cl(u).toFixed(3)} 1" stroke="#fffdf0" stroke-width="20"/></g>`; };
// o Filho do Homem na sua glória: Jesus na luz, sobre as nuvens
const gloria17 = (x, y, s, t, o = {}) => raios(x, y - 220 * s, 720 * s, t, 32, 0.6) + clarao(x, y - 200 * s, 520 * s, 1) + jesus13(x, y, s, t, { pose: "abre", cara: "sereno", ...o }) + nuvem(x - 330 * s, y + 6 * s, 1.5 * s, 0.98) + nuvem(x + 60 * s, y + 16 * s, 1.5 * s, 0.98) + nuvem(x - 130 * s, y + 40 * s, 1.6 * s, 1);
const NOE17 = { tunica: "#e9dcc0", manto: "#7a5a8a", faixa: "#8a5a2e", calvo: 0, cabelo: "#f3f0e8", longo: 1, pele: 1 };
const noe17 = (x, y, s, t, o = {}) => P("idoso", x, y, s, t, { k: 6, ...o, roupa: NOE17 });
const arca17 = (t, o = {}) => `${o.dentro ?? ""}<path d="M-250 -230 L-190 -330 H190 L250 -230Z" fill="#7d4f2a"/><rect x="-210" y="-232" width="420" height="60" fill="#b57a48"/>${vezes(5, (i) => `<rect x="${-180 + i * 82}" y="-220" width="34" height="34" rx="6" fill="#ffd98a"/>`)}<path d="M-520 -240 Q-470 60 -330 70 H330 Q470 60 520 -240 Q300 -170 0 -170 T-520 -240Z" fill="#a56d3f"/><path d="M-505 -160 Q-280 -100 0 -100 T505 -160 M-470 -70 Q-260 -26 0 -26 T470 -70" stroke="#7d4f2a" stroke-width="9" fill="none"/>${o.porta === undefined ? "" : `<path d="M-60 70 V-60 Q0 -116 60 -60 V70Z" fill="#ffd98a"/><g transform="translate(-60 0) scale(${Math.max(0.001, 1 - o.porta).toFixed(3)} 1)"><path d="M0 70 V-60 Q60 -116 120 -60 V70Z" fill="#6b4426"/></g>`}`;
const loA17 = { pai: veste13("idoso", { tunica: "#e3d0a0", manto: "#6f7f5a", faixa: "#4a5a3a", calvo: 0, turbante: "#d9c08a", pele: 1, cabelo: "#cfc6b4" }, 1.4), f1: veste13("mulher", { tunica: "#efc9a0", manto: "#a86a4a", veu: "#c98a5f", faixa: "#7a4630", pele: 1 }, 2.6), f2: veste13("mulher", { tunica: "#ead8b0", manto: "#7a8a4a", veu: "#a3b06a", faixa: "#54602f", pele: 1 }, 4.3) };
const familiaLo17 = (t, x, y, s, o = {}) => [["f2", -260, 6], ["f1", -130, 14], ["pai", 0, 0]].map(([n, dx, dy], i) => loA17[n](x + dx * s, y + dy, s, t, { dir: 1, anda: "anda", cara: "sereno", olhar: 0.7, ...o })).join("");
const aguia17 = (t, k = 0, s = 1) => { const a = S(t * 2.2 + k) * 16; return g(0, 0, s, `<path d="M-14 -6 Q-90 ${n1(-60 - a)} -210 ${n1(-40 - a)} Q-196 ${n1(-18 - a)} -214 ${n1(-6 - a)} Q-180 ${n1(4 - a * 0.7)} -190 ${n1(18 - a * 0.6)} Q-100 30 -14 22Z" fill="#6b4a30"/><path d="M14 -6 Q90 ${n1(-60 - a)} 210 ${n1(-40 - a)} Q196 ${n1(-18 - a)} 214 ${n1(-6 - a)} Q180 ${n1(4 - a * 0.7)} 190 ${n1(18 - a * 0.6)} Q100 30 14 22Z" fill="#7d5838"/><path d="M-26 0 Q0 -40 26 0 L18 50 L34 92 H-34 L-18 50Z" fill="#6b4a30"/><path d="M-34 92 H34 L26 70 H-26Z" fill="#fff6e6"/><circle cy="-26" r="24" fill="#fff6e6"/><path d="M-9 -34 L0 -4 L9 -34Z" fill="#e8a33a"/><circle cx="-10" cy="-32" r="4" fill="${TINTA}"/><circle cx="10" cy="-32" r="4" fill="${TINTA}"/>`); };
const leito17 = (x, y, s, quem, manta = "#7a8f9f") => g(x, y, s, `<rect x="-300" y="-8" width="600" height="46" rx="16" fill="#8a5a34"/><rect x="-290" y="-46" width="580" height="50" rx="24" fill="#efe3c8"/>${quem}<path d="M-130 -96 Q20 -132 180 -108 Q276 -92 284 0 H-140 Q-156 -60 -130 -96Z" fill="${manta}"/><path d="M-136 -78 Q20 -108 200 -84" stroke="#fff" stroke-opacity=".35" stroke-width="10" fill="none"/>`);
const cabecaNoLeito17 = (tipo, t, o = {}) => `<clipPath id="tr${o.k}"><rect x="-300" y="-240" width="166" height="260"/></clipPath><g clip-path="url(#tr${o.k})">` + g(16, -66, 0.92, `<g transform="rotate(-90)">${boneco({ tipo, voa: 1, ...o }, t)}</g>`) + "</g>";
const quarto17 = (c, t) => casaDentro(c, t, { noite: 1 });
const corLuz17 = (x, y, t, k = 0, s = 1) => { const b = 1 + 0.08 * S(t * 4 + k); return clarao(x, y, 120 * s * b, 1) + g(x, y, 0.62 * s * b, `<path d="M0 26 C-54 -14 -30 -54 0 -26 C30 -54 54 -14 0 26Z" fill="#ff9b82" stroke="#fff3c0" stroke-width="7"/>`); };
POSES.sobre17 = (t) => ({ d: [104, -112 + S(t * 2) * 3], e: [-104, -112 + S(t * 2 + 1) * 3], frente: 1 });
POSES.ombro17 = (t) => ({ d: [138, -146 + S(t * 3) * 4], e: [-58, -80] });
POSES.ergue17 = (t) => ({ d: [66, -188 + S(t * 3) * 3], e: [40, -176 + S(t * 3) * 3], frente: 1 });
POSES.mexe17 = (t) => ({ d: [96 + S(t * 5) * 18, -132], e: [54, -108], frente: 1 });
POSES.come17 = (t) => ({ d: [lerp(66, 20, Math.max(0, S(t * 3))), lerp(-96, -180, Math.max(0, S(t * 3)))], e: [-46, -92], frente: 1 });
POSES.impoe17 = (t) => ({ d: [134, -170 + S(t * 3) * 2], e: [100, -160 + S(t * 3 + 1) * 2], frente: 1 });
POSES.coca17 = (t) => ({ d: [44 + S(t * 13) * 10, -272], e: [-60, -84], frente: 1 });
const bau17 = (x, y, s) => g(x, y, s, `<rect x="-110" y="-100" width="220" height="100" rx="12" fill="#a56d3f"/><path d="M-116 -100 Q0 -176 116 -100Z" fill="#8a5630"/><path d="M-116 -100 H116" stroke="#d9a441" stroke-width="12"/><rect x="-18" y="-112" width="36" height="40" rx="8" fill="#e8b84a"/>`);
const nuvemPo17 = (x, y, t, ini, n = 10, s = 1) => { const u = (t - ini) / 0.8; return u <= 0 || u >= 1 ? "" : vezes(n, (i) => `<circle cx="${n1(x + (i - n / 2) * 44 * s * (0.5 + u))}" cy="${n1(y - 50 * u * (1 + sem(i)) * s)}" r="${n1((18 + sem(i + 2) * 22) * (1 - u) * s)}" fill="#f3dfb4" opacity=".85"/>`); };
const ovelhas17 = (t, l) => l.map(([x, y, s], i) => g(x, y, s, ovelha(t, i * 1.7))).join("");
const fogao17 = (x, y, s, t) => g(x, y, s, `<path d="M-120 0 Q-120 -90 0 -96 Q120 -90 120 0Z" fill="#8a6a52"/><path d="M-50 0 Q-46 -56 0 -58 Q46 -56 50 0Z" fill="#2f2230"/>${g(0, -4, 0.8, chama(t))}<path d="M-86 -150 Q-92 -88 0 -84 Q92 -88 86 -150Z" fill="#5f4a40"/><ellipse cy="-150" rx="86" ry="18" fill="#d99a4a"/>${vezes(3, (i) => `<path d="M${-36 + i * 36} ${n1(-180 - ((t * 40 + i * 20) % 50))} q14 -20 0 -40 q-14 -20 0 -40" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".55"/>`)}`);
const espiga17 = (t, k) => `<path d="M0 0 Q${n1(S(t * 2 + k) * 6)} -60 ${n1(S(t * 2 + k) * 12)} -130" stroke="#8fae4a" stroke-width="9" fill="none" stroke-linecap="round"/><ellipse cx="${n1(S(t * 2 + k) * 12)}" cy="-150" rx="15" ry="36" fill="#f0c45a"/>`;
const saco17 = () => `<path d="M-70 0 Q-94 -96 -26 -130 H26 Q94 -96 70 0Z" fill="#c9a06a"/><path d="M-34 -128 H34" stroke="#8a5f38" stroke-width="14" stroke-linecap="round"/><path d="M-30 -132 L-46 -162 M0 -132 V-168 M30 -132 L46 -162" stroke="#c9a06a" stroke-width="16" stroke-linecap="round"/>`;
const planos = [];
