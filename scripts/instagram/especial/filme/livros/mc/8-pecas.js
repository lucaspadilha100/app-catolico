// inclui: ../../roteiros/mc-6-34-44.js
// peças que as partes do capítulo 8 usam em comum
const DOZE = {
  pedro: ["pedro", {}], andre: ["andre", {}], tiago: ["tiago", {}], joao: ["evangelista", { aureola: 0 }],
  filipe: ["homem", { tunica: "#c9a23f", manto: "#3f8f86", pele: 2, cabelo: "#1d120a", faixa: "#7a5a1f" }],
  bartolomeu: ["homem", { tunica: "#e8d9b8", manto: "#8f3f5a", pele: 3, cabelo: "#5a3a1f", longo: 1, faixa: "#8f3f5a" }],
  mateus: ["homem", { tunica: "#7a5aa0", manto: "#d9a94a", pele: 0, cabelo: "#2a1a0c", turbante: "#e9dcc0", faixa: "#4a3568" }],
  tome: ["homem", { tunica: "#5f8f9a", manto: "#b5793f", pele: 1, cabelo: "#8a5527", faixa: "#35565e" }],
  menor: ["homem2", { tunica: "#8fb05f", manto: "#6a5a8a", pele: 3, cabelo: "#3b2412", faixa: "#4f6a2f" }],
  tadeu: ["homem", { tunica: "#4f9a6a", manto: "#efe3c8", pele: 0, cabelo: "#6b4426", longo: 1, faixa: "#d9a94a" }],
  simao: ["homem", { tunica: "#c2543f", manto: "#3f4f7a", pele: 4, cabelo: "#17100a", faixa: "#2f3a5a" }],
  judas: ["homem", { tunica: "#8f8a6a", manto: "#5a5a4c", pele: 1, cabelo: "#3a2413", faixa: "#3f3f34" }],
};
const NOMES = Object.keys(DOZE);
const ap = (n, x, y, s, t, o = {}) => P(DOZE[n][0], x, y, s, t, { k: NOMES.indexOf(n) * 1.3 + 1, ...o, roupa: { ...DOZE[n][1], ...(o.roupa ?? {}) } });
const V8 = (f, v, t, d, o = {}) => ({ f, ref: `Mc 8,${v}`, t, d, ...o });
const vira = (c, l = -1) => `<g transform="scale(${l} 1)">${c}</g>`;

POSES.parte0 = () => ({ d: [17, -132], e: [-17, -132], frente: 1 });
POSES.parte1 = (t) => ({ d: [70, -146 + S(t * 3) * 3], e: [-70, -146 - S(t * 3) * 3], frente: 1 });
POSES.boca = (t) => ({ d: [15, -190 + S(t * 16) * 2], e: [-62, -84] });
POSES.ouvido = (t) => ({ d: [74, -226 + S(t * 9) * 3], e: [-62, -76], frente: 1 });
POSES.coca = (t) => ({ d: [44 + S(t * 13) * 10, -272], e: [-60, -84], frente: 1 });
POSES.impoe = (t) => ({ d: [128, -214 + S(t * 3) * 2], e: [96, -206 + S(t * 3 + 1) * 2], frente: 1 });
POSES.conta = (t) => ({ d: [112, -190 + S(t * 14) * 22], e: [-62, -82] });
POSES.rema = (t) => ({ d: [78 + S(t * 5) * 34, -122 + C(t * 5) * 18], e: [34 + S(t * 5) * 34, -112 + C(t * 5) * 18], frente: 1 });

const ERMO = {
  dia: ["#d6b3a4", "#dcb285", "#eccb94", "#cfa668"], ouro: ["#d99a68", "#e0a866", "#eebf78", "#c99650"], tarde: ["#a8644a", "#bd7a50", "#cf935c", "#a8703f"],
  noite: ["#26315e", "#333a66", "#45466c", "#363859"], madrugada: ["#8f6f90", "#b98578", "#d6a078", "#a87a5a"], tempestade: ["#4a4a68", "#5a5570", "#726a7e", "#585268"],
};
// lugar deserto: chão de terra, pedras e mato seco. o.ceu troca o céu
const ermo = (c, t, n = "dia", o = {}) => { const q = ERMO[n]; return cam(c, o.ceu ?? ceu(n), 0.08) + (n === "noite" ? cam(c, estrelas(t, 80, 900), 0.12) : o.ceu ? "" : cam(c, nuvem(-160 + t * 14, 300, 1, 0.9, n === "tempestade" ? "#5a6078" : "#fff") + nuvem(800 + t * 9, 215, 0.8, 0.9, n === "tempestade" ? "#4a5368" : "#fff"), 0.2))
  + cam(c, monte(890, 70, 1.3, q[0]), 0.35) + cam(c, monte(985, 34, 3.1, q[1]) + g(-190, 990, 0.8, palmeira(t)) + g(1270, 985, 0.9, palmeira(t, 2)), 0.65)
  + cam(c, `<path d="M-1200 1082 Q300 1040 2300 1086 V2400 H-1200Z" fill="${q[2]}"/>` + vezes(13, (i) => { const x = -620 + i * 190 + sem(i) * 70, y = 1120 + sem(i + 5) * 170; return i % 3 === 0 ? g(x, y, 0.2 + sem(i) * 0.16, pedra()) : `<path d="M${n1(x)} ${n1(y)} q-6 -30 -20 -42 M${n1(x + 4)} ${n1(y)} q2 -34 4 -52 M${n1(x + 8)} ${n1(y)} q8 -26 24 -36" stroke="${q[3]}" stroke-width="7" fill="none" stroke-linecap="round"/>`; })); };
const cabra = (t, k = 0, o = {}) => { const f = t * 11 + k, a = o.anda ? 1 : 0, m = o.come ? S(t * 13 + k) * 4 : 0, L = ["#6b4a30", "#c08f62", "#f0dcc2"]; return `<g transform="translate(0 ${n1(a ? -Math.abs(S(f)) * 9 : 0)})">${[[-46, 0], [-28, PI], [30, PI], [48, 0]].map(([x, p]) => `<path d="M${x} -44 L${n1(x + (a ? S(f + p) * 20 : 0))} ${n1(-(a ? Math.max(0, C(f + p)) * 10 : 0) - 4)}" stroke="${L[0]}" stroke-width="14" stroke-linecap="round"/>`).join("")}<path d="M-62 -84 q-22 -10 -18 ${n1(-34 + S(t * 9 + k) * 8)}" stroke="${L[0]}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-68 -66 Q-66 -102 -10 -100 Q52 -102 62 -76 Q66 -34 20 -32 H-36 Q-68 -32 -68 -66Z" fill="${L[1]}"/><path d="M-52 -46 Q0 -26 50 -46 Q30 -30 0 -30 Q-34 -30 -52 -46Z" fill="${L[2]}"/>${g(62, -112, 1, `<path d="M-34 54 Q-22 6 -20 -6 L22 4 Q12 42 2 60Z" fill="${L[1]}"/><path d="M-6 -20 Q-12 -58 -42 -60 M10 -22 Q8 -64 -20 -72" stroke="#7d6a55" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M-10 -10 q-36 -8 -42 14 q24 10 44 0Z" fill="#a87850"/><ellipse cx="8" rx="28" ry="26" fill="${L[1]}"/><path d="M24 20 q4 26 18 ${n1(28 + m)} q4 -18 2 -30Z" fill="${L[2]}"/><ellipse cx="33" cy="${n1(9 + m * 0.6)}" rx="21" ry="15" fill="${L[2]}"/><circle cx="14" cy="-6" r="${o.susto ? 9 : 7}" fill="${TINTA}"/><circle cx="16" cy="-9" r="2.600" fill="#fff"/><path d="M28 ${n1(15 + m)} q10 6 20 -2" stroke="${TINTA}" stroke-width="4" fill="none" stroke-linecap="round"/>`, S(t * 2 + k) * 5 + (o.baixa ?? 0))}</g>`; };
const gaivota = (t, k = 0, o = {}) => `<path d="M-8 -14 V4 l-10 5 M10 -14 V4 l-10 5" stroke="#e59a2e" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-66 -34 Q-30 -66 20 -58 Q48 -50 40 -26 Q10 -4 -26 -14 Q-50 -20 -66 -34Z" fill="#fff"/><path d="M-78 -38 Q-34 -${n1(66 + Math.max(0, S(t * 8 + k)) * 10)} 12 -44 Q-10 -20 -78 -38Z" fill="#a9b7c6"/>${g(30, -66, 1, `<circle r="22" fill="#fff"/><path d="M18 -6 l34 8 l-34 9Z" fill="#f0a93a"/><circle cx="7" cy="-5" r="5" fill="${TINTA}"/><circle cx="9" cy="-7" r="1.800" fill="#fff"/>`, S(t * 4 + k) * 12 + (o.baixa ?? 0))}`;
const pedaco = (s = 1, r = 0) => g(0, 0, s, `<path d="M-44 0 Q-40 -26 0 -26 Q30 -26 40 -8 Q26 -6 28 6 Q14 8 16 22 Q-40 30 -44 0Z" fill="#d99a4e"/><path d="M40 -8 Q26 -6 28 6 Q14 8 16 22" stroke="#fff0cc" stroke-width="9" fill="none" stroke-linejoin="round"/><path d="M-20 -10 l10 16 M0 -14 l8 14" stroke="#a86a2a" stroke-width="6" stroke-linecap="round"/>`, r);
// cestão com alça: o da segunda multiplicação é maior que o cesto dos cinco pães. Base em y = 0
const cestao = (c = "", s = 1) => g(0, 0, s, `<ellipse cy="2" rx="86" ry="11" fill="#000" opacity=".15"/>${c}${[-1, 1].map((l) => `<path d="M${l * 92} -128 q${l * 44} 6 ${l * 34} 50 q${l * -8} 24 ${l * -40} 22" stroke="#8a5a2e" stroke-width="13" fill="none" stroke-linecap="round"/>`).join("")}<path d="M-100 -146 H100 Q98 -50 74 0 H-74 Q-98 -50 -100 -146Z" fill="#cf9c58"/>${vezes(4, (i) => `<path d="M${-96 + i * 6} ${-116 + i * 30} Q0 ${-104 + i * 30} ${96 - i * 6} ${-116 + i * 30}" stroke="#9a6a34" stroke-width="7" fill="none"/>`)}${vezes(6, (i) => `<path d="M${-75 + i * 30} -140 L${-58 + i * 23} -4" stroke="#9a6a34" stroke-width="5" opacity=".55"/>`)}<rect x="-108" y="-160" width="216" height="26" rx="13" fill="#b5803f"/>`);
const deSobras = (k = 0, s = 1) => cestao(vezes(11, (i) => g(-72 + (i % 6) * 29, -168 - Math.floor(i / 6) * 26, 0.72, pedaco(1, (sem(i + k) - 0.5) * 120))), s);
const lugares7 = [[-126, 0], [-42, 0], [42, 0], [126, 0], [-84, -44], [0, -44], [84, -44]];
const sete = (s = 1, n = 7, y = () => 0) => g(0, 0, s, lugares7.slice(0, n).map(([a, b], i) => g(a, b + y(i), 1, pao(), (sem(i) - 0.5) * 16)).join(""));
const lugares5 = [[-84, 0], [0, 0], [84, 0], [-42, -44], [42, -44]];
const cinco = (s = 1) => g(0, 0, s, lugares5.map(([a, b], i) => g(a, b, 1, pao(), (sem(i) - 0.5) * 16)).join(""));
const bandeja = (c = "", s = 1, l = 190) => g(0, 0, s, `${c}<path d="M${-l} 14 Q0 46 ${l} 14 L${l * 0.8} 50 Q0 78 ${-l * 0.8} 50Z" fill="#a56d3f"/><path d="M${-l} 14 Q0 46 ${l} 14" stroke="#7d4f2a" stroke-width="9" fill="none"/>`);
const seixos = (cor, x0, x1, y, n = 12) => vezes(n, (i) => `<ellipse cx="${n1(lerp(x0, x1, i / n))}" cy="${y + (i % 2) * 22}" rx="17" ry="8" fill="${cor}" opacity=".7"/>`);
const poeirao = (x, y, t, ini, n = 9, s = 1, cor = "#f3dfb4") => { const u = (t - ini) / 0.8; return u <= 0 || u >= 1 ? "" : vezes(n, (i) => `<circle cx="${n1(x + (i - n / 2) * 46 * s * (0.6 + u))}" cy="${n1(y - 40 * u * (1 + sem(i)))}" r="${n1((20 + sem(i + 2) * 26) * s * (0.6 + u))}" fill="${cor}" opacity="${(0.8 * (1 - u)).toFixed(2)}"/>`); };
const pergunta = (x, y, tam, t, ini, cor = OURO) => letreiro("?", x, y + S(t * 5 + x) * 10, tam, t, ini, cor);
const estouro = (x, y, t, ini, r = 420) => { const u = cl((t - ini) / 0.4); return u <= 0 || u >= 1 ? "" : vezes(16, (i) => { const a = i * PI / 8, l = r * (0.4 + 0.6 * sai(u)); return `<path d="M${n1(x + C(a) * l)} ${n1(y + S(a) * l)} l${n1(C(a) * 60)} ${n1(S(a) * 60)}" stroke="#fff" stroke-width="${n1(16 * (1 - u))}" stroke-linecap="round"/>`; }); };
const respinga = (x, y, t, ini, n = 14, r = 200) => { const u = (t - ini) / 0.8; return u <= 0 || u >= 1 ? "" : vezes(n, (i) => { const a = PI * (1.08 + 0.84 * (i / (n - 1))), l = r * (0.5 + sem(i) * 0.7); return `<ellipse cx="${n1(x + C(a) * l * u * 1.2)}" cy="${n1(y + S(a) * l * u * 2.1 + 330 * u * u)}" rx="${n1(11 * (1 - u) + 3)}" ry="${n1(17 * (1 - u) + 3)}" fill="#dff3ff"/>`; }); };
// barco no mar com gente a bordo: [nome, x no convés, opções]; "jesus" é Jesus
const aBordo = (t, l, s = 1.02) => l.map(([n, x, o]) => (n === "jesus" ? P("jesus", x, -30, s * 1.08, t, o) : ap(n, x, -30, s, t, o))).join("");
const noMar = (c, t, n, gente, o = {}) => mar(c, t, { ceu: n, barco: 1.9, semVela: 1, x: 540, ...o, gente });
const barco8 = (t, x, y, s, gente, giro = 0) => g(x, y, s, barco(t, gente), giro + S(t * 2) * 1.6);
const BASTAO = `<path d="M0 -150 L6 250" stroke="#7d5230" stroke-width="15" stroke-linecap="round"/><circle cy="-150" r="13" fill="#7d5230"/>`;

const planos = [];
