// inclui: ../ss/quinta-pecas.js
const LARGO = VISTA[0] !== 0;
const Q14 = (f, v, t, d, o = {}) => ({ f, ref: `Jo 14,${v}`, t, d, ...o });

POSES.sobre14 = (t) => ({ d: [126, -190 + S(t * 2) * 3], e: [-60, -80] });
POSES.junto14 = (t) => ({ d: [58, -116 + S(t * 3) * 3], e: [-62, -80], frente: 1 });
POSES.maosDadas = (t) => ({ d: [96, -92 + S(t * 4) * 4], e: [-96, -92 + S(t * 4) * 4] });
POSES.maoDir = (t) => ({ d: [98, -96 + S(t * 4) * 4], e: [-58, -82] });
POSES.abre14 = (t) => ({ d: [122, -128 + S(t * 2) * 4], e: [-122, -128 + S(t * 2) * 4] });
POSES.ceu14 = (t) => ({ d: [118, -258 + S(t * 2) * 5], e: [-118, -258 + S(t * 2) * 5] });
POSES.testa = (t) => ({ d: [62, -236 + S(t * 3) * 2], e: [-58, -84] });
POSES.queixo14 = (t) => ({ d: [24, -176 + S(t * 3) * 3], e: [30, -110], frente: 1 });
POSES.levaDois = (t) => ({ d: [36, -118 + S(t * 3) * 3], e: [-36, -118 + S(t * 3) * 3], frente: 1 });
POSES.bate14 = (t) => ({ d: [112 + Math.max(0, S(t * 9)) * 12, -168], e: [-58, -82] });

// ---- gente do futuro, que leva o Evangelho ----
const FUTURO = {
  frade: ["homem", { tunica: "#8a5f3a", manto: "#8a5f3a", faixa: "#f3e6c8", pele: 0, cabelo: "#4a2e18", calvo: 1 }],
  freira: ["mulher", { tunica: "#e9edf2", manto: "#4f6f9a", veu: "#f8f5ee", faixa: "#4f6f9a", pele: 1 }],
  irma: ["mulher", { tunica: "#cfd4da", manto: "#55606e", veu: "#3f4854", faixa: "#8a939e", pele: 4 }],
  medico: ["homem2", { tunica: "#f7f9fa", manto: "#5fa8a0", faixa: "#5fa8a0", pele: 2 }],
  mae: ["mulher2", { tunica: "#4fa38a", manto: "#e5934f", pele: 3, cabelo: "#3a2413", faixa: "#e5934f" }],
  pai: ["homem2", { tunica: "#e07a4a", manto: "#35608a", pele: 1, cabelo: "#2a1a0c", barba: 1, faixa: "#35608a" }],
  avo: ["idosa", { tunica: "#b98ac0", manto: "#7a5a9a", veu: "", pele: 0, faixa: "#7a5a9a" }],
  jovem: ["homem2", { tunica: "#58a0c9", manto: "#f0c04a", pele: 4, faixa: "#2f5f86" }],
  moca: ["mulher2", { tunica: "#e86f8a", manto: "#f3d9a8", pele: 1, cabelo: "#4a2a18", faixa: "#b8455f" }],
  escriba: ["homem", { tunica: "#d8c39a", manto: "#6a7f4f", pele: 3, cabelo: "#d9d5cc", barba: 2, faixa: "#4f5f35" }],
};
const quem = (n, x, y, s, t, o = {}) => n === "J" ? J(x, y, s, t, o) : DOZE[n] ? ap(n, x, y, s, t, o) : FUTURO[n] ? P(FUTURO[n][0], x, y, s, t, { ...o, roupa: { ...FUTURO[n][1], ...(o.roupa ?? {}) } }) : P(n, x, y, s, t, o);
const G14 = (t, l) => l.map(([n, x, y, s, o = {}], i) => quem(n, x, y, s, t, { dir: x < 540 ? 1 : -1, olhar: 0.6, cara: "feliz", pose: "maos", k: i * 1.7 + 1, ...o })).join("");
const alva = { tunica: "#fffdf6", manto: "#fbefcf", faixa: "#f0d58a" };

// ---- campo aberto, com o tom de cada céu ----
const TOM14 = {
  dia: ["#a7d58c", "#84c072", "#68ab5b", "#efd9a0", "#4f9a55", "#3d7f46"],
  ouro: ["#ecc26a", "#dba650", "#c48d3f", "#fbeabd", "#c98a3a", "#a86f2c"],
  tarde: ["#dd9264", "#bf6f55", "#9f574b", "#f0c296", "#8f5a45", "#744538"],
  madrugada: ["#9a7fb4", "#7d679f", "#625289", "#d4b0c0", "#5b5a86", "#47476e"],
  noite: ["#33447a", "#2a3868", "#222d58", "#5f6b9c", "#2f4a66", "#243a54"],
  tempestade: ["#5c6b74", "#4b5962", "#3e4a53", "#8d9496", "#43564f", "#35463f"],
};
const caminhoLonge = (x, cor, x1 = 540) => `<path d="M${x - 9} 1012 Q${x + 120} 1050 ${x - 40} 1088 Q${x1 - 330} 1150 ${x1 - 330} 1420 V2400 H${x1 + 330} V1420 Q${x1 + 330} 1170 ${x + 90} 1090 Q${x + 200} 1046 ${x + 9} 1012Z" fill="${cor}"/>`;
const campo = (c, t, n = "dia", o = {}) => {
  const q = o.tons ?? TOM14[n], N = n === "noite" || n === "madrugada", x = o.x ?? 540;
  return cam(c, ceu(n), 0.08) + (N ? cam(c, estrelas(t, n === "noite" ? 100 : 40, 760), 0.1) : cam(c, nuvem(-160 + t * 14, 330, 1.1, 0.8, o.nuvem ?? "#fff") + nuvem(760 + t * 9, 250, 0.9, 0.8, o.nuvem ?? "#fff") + nuvem(1300 + t * 11, 400, 0.8, 0.7, o.nuvem ?? "#fff"), 0.2))
    + (o.luz ? cam(c, clarao(x, 960, 760, o.luz) + raios(x, 960, 1000, t, 26, 0.3 * o.luz), 0.4) : "")
    + cam(c, monte(980, 56, 0.8, q[0]), 0.4) + (o.longe ? cam(c, o.longe, 0.5) : "") + cam(c, monte(1050, 34, 2.6, q[1]) + (o.semArvore ? "" : [[-420, 1052, 0.9], [-120, 1044, 1.05], [1000, 1040, 1.1], [1290, 1052, 0.95]].map(([a, b, e], i) => g(a, b, e, arvore(t, i, q[4], q[5]))).join("")), 0.7)
    + cam(c, `<path d="M-900 1130 Q200 1094 900 1126 T2300 1120 V2400 H-900Z" fill="${q[2]}"/>` + (o.estrada ? caminhoLonge(x, q[3], o.x1 ?? 540).replace(/1012/g, "1100").replace(/1050/g, "1118").replace(/1046/g, "1116").replace(/1088/g, "1140").replace(/1090/g, "1142") : "") + (o.semFlor ? "" : vezes(12, (i) => { const a = -340 + i * 160 + sem(i) * 50; return Math.abs(a - 540) < (o.estrada ? 300 : 0) ? "" : g(a, 1180 + sem(i + 5) * 80, 0.7, flor(t, i, N ? "#c9b8e8" : ["#ff8fa6", "#fff1a0", "#fff", "#ffb06a"][i % 4])); })));
};
// a estrada de luz que sai dos pés e sobe até o horizonte
const viaDeLuz = (x, y0, u = 1, o = 0.9, x1 = 540) => u <= 0 ? "" : `<clipPath id="via14"><rect x="-1500" y="${n1(lerp(1700, y0 - 10, u))}" width="4000" height="1600"/></clipPath><g clip-path="url(#via14)" opacity="${o}"><path d="M${x - 16} ${y0} Q${x + 60} ${y0 + 120} ${x1 - 90} ${y0 + 260} Q${x1 - 260} ${y0 + 460} ${x1 - 420} 2300 H${x1 + 420} Q${x1 + 280} ${y0 + 460} ${x1 + 130} ${y0 + 260} Q${x + 150} ${y0 + 110} ${x + 16} ${y0}Z" fill="#fff3c4"/><path d="M${x - 6} ${y0} Q${x + 80} ${y0 + 120} ${x1 - 30} ${y0 + 260} Q${x1 - 100} ${y0 + 460} ${x1 - 170} 2300 H${x1 + 170} Q${x1 + 120} ${y0 + 460} ${x1 + 60} ${y0 + 260} Q${x + 110} ${y0 + 110} ${x + 6} ${y0}Z" fill="#fff"/></g>`;

// ---- a casa do Pai: muitas moradas de luz ----
const morada = (t, w, h, cor, k = 0) => `<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h + 12}" rx="10" fill="${cor}"/><rect x="${w * 0.24}" y="${-h}" width="${w * 0.26}" height="${h + 12}" fill="#c98a3a" opacity=".16"/>${k % 3 === 0 ? `<path d="M${-w * 0.42} ${-h} Q${-w * 0.4} ${-h - w * 0.52} 0 ${-h - w * 0.56} Q${w * 0.4} ${-h - w * 0.52} ${w * 0.42} ${-h}Z" fill="#f2c25a"/><circle cy="${-h - w * 0.6}" r="9" fill="#fff3c4"/>` : k % 3 === 1 ? `<path d="M${-w * 0.58} ${-h + 4} L0 ${-h - w * 0.42} L${w * 0.58} ${-h + 4}Z" fill="#e8a45a"/>` : `<rect x="${-w / 2 - 10}" y="${-h - 16}" width="${w + 20}" height="24" rx="8" fill="#fff6df"/>`}<circle cy="${-h * 0.32}" r="${w * 0.6}" fill="url(#clarao)" opacity="${(0.75 + 0.15 * S(t * 2 + k)).toFixed(2)}"/><path d="M${-w * 0.17} 10 V${-h * 0.42} Q0 ${-h * 0.72} ${w * 0.17} ${-h * 0.42} V10Z" fill="#fff6c8"/><path d="M${-w * 0.17} 10 V${-h * 0.42} Q0 ${-h * 0.72} ${w * 0.17} ${-h * 0.42} V10" fill="none" stroke="#e0a94a" stroke-width="7"/>${[-1, 1].map((l) => `<circle cx="${l * w * 0.32}" cy="${-h * 0.7}" r="${w * 0.075}" fill="#fff1b0" stroke="#e0a94a" stroke-width="4"/>`).join("")}`;
const MORADAS = [[540, 560, 0.62, 0], [330, 610, 0.6, 1], [750, 610, 0.6, 2], [140, 690, 0.72, 0], [430, 700, 0.78, 2], [660, 700, 0.78, 1], [940, 690, 0.72, 0], [-60, 800, 0.9, 1], [215, 820, 0.98, 0], [540, 830, 1.06, 1], [865, 820, 0.98, 2], [1140, 800, 0.9, 0], [-250, 930, 1.1, 2], [40, 960, 1.18, 1], [340, 975, 1.24, 2], [740, 975, 1.24, 0], [1050, 960, 1.18, 1], [1330, 930, 1.1, 2], [-430, 860, 0.9, 0], [1500, 860, 0.9, 1]];
const casaDoPai = (c, t, o = {}) => {
  const f = o.f ?? 0.8;
  return cam(c, ceu(o.ceu ?? "ouro"), 0.08) + (o.ceu === "madrugada" || o.ceu === "noite" ? cam(c, estrelas(t, 70, 700), 0.1) : "") + cam(c, clarao(540, 330, 1200, 1) + raios(540, 330, 1500, t, 34, 0.45), 0.3)
    + cam(c, `<path d="M-900 1060 Q-200 900 60 700 Q300 520 540 500 Q780 520 1020 700 Q1280 900 2000 1060 V2400 H-900Z" fill="#fbe3a4"/>` + nuvens(t, 1010, 10, "#fffaf0") + MORADAS.map(([x, y, s, k], i) => { const q = o.ini === undefined ? 1 : pop(t, o.ini + i * 0.09, 0.4); return q <= 0 ? "" : g(x, y, s * q, morada(t, 150, 150 + (i % 3) * 26, ["#fff4d6", "#fde7bd", "#fffaf0"][i % 3], k)); }).join("") + [[250, 720, 0.4], [850, 720, 0.4], [420, 850, 0.5], [670, 850, 0.5], [120, 960, 0.6], [960, 960, 0.6], [-140, 960, 0.6], [1230, 960, 0.6]].map(([x, y, s], i) => g(x, y, s, arvore(t, i, "#9fcf7a", "#83b862"))).join("") + nuvens(t + 3, 1080, 10, "#fffdf6"), f);
};
const chaoDeNuvem = (t, y = 1190) => nuvens(t, y, 10, "#fffaf0") + `<rect x="-1200" y="${y + 40}" width="3600" height="1400" fill="#fffaf0"/>`;

// ---- o Espírito Santo, sempre em figura de pomba ----
const espirito = (t, s = 1, r = 0) => {
  const a = S(t * 5) * 9, asa = (l) => `<g transform="scale(${l} 1) rotate(${n1(a)} 14 -10)"><path d="M10 -22 Q70 -110 190 -118 Q176 -92 150 -80 Q170 -78 176 -66 Q150 -48 128 -46 Q140 -40 142 -28 Q110 -10 84 -12 Q50 6 12 14Z" fill="#fff"/><path d="M40 -44 Q90 -86 150 -98 M42 -26 Q90 -58 146 -66 M42 -8 Q80 -26 116 -34" stroke="#cfd9ea" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
  return g(0, 0, s, `<circle r="250" fill="url(#clarao)"/>${asa(-1)}${asa(1)}<path d="M-22 40 L-54 112 Q-28 104 -18 118 Q0 106 18 118 Q28 104 54 112 L22 40Z" fill="#fff"/><path d="M-10 60 L-22 104 M10 60 L22 104" stroke="#cfd9ea" stroke-width="5" stroke-linecap="round"/><path d="M0 -62 Q38 -50 34 4 Q28 56 0 66 Q-28 56 -34 4 Q-38 -50 0 -62Z" fill="#fff"/><circle cy="-66" r="25" fill="#fff"/><path d="M-7 -84 L0 -106 L7 -84Z" fill="#eaa45a"/><circle cx="-10" cy="-72" r="4" fill="${TINTA}"/><circle cx="10" cy="-72" r="4" fill="${TINTA}"/>`, r);
};
const pombaDeLuz = (t, x, y, s, o = {}) => clarao(x, y, 420 * s, o.o ?? 0.95) + raios(x, y, 560 * s, t, 28, 0.5) + g(x, y, s, espirito(t, 1, o.r ?? 180));
const lingua = (t, x, y, s = 1) => g(x, y, s, chama(t + x));
const peitoAceso = (x, y, s, o = 0.9) => clarao(x, y - 92 * s, 92 * s, o) + op(o, g(x, y - 92 * s, s * 0.8, `<path d="M0 -34 L8 -8 L34 0 L8 8 L0 34 L-8 8 L-34 0 L-8 -8Z" fill="#fff6c8"/>`));
const sopro = (t, o = 0.6, cor = "#fff") => op(o, vezes(9, (i) => { const x = -700 + ((t * (700 + sem(i) * 500) + sem(i + 2) * 2500) % 2500); return `<path d="M${n1(x)} ${n1(300 + sem(i + 5) * 700)} q120 ${n1(S(t * 4 + i) * 40)} 230 -10 q60 -30 40 -60 q-30 -26 -46 6" stroke="${cor}" stroke-width="8" stroke-linecap="round" fill="none" opacity=".6"/>`; }));

// ---- casas da terra ----
const casinha = (x, y, s, luz = 0, ab = 0, noite = 1) => g(x, y, s, `<rect x="-300" y="-460" width="600" height="470" fill="${noite ? "#6d6590" : "#efd6a8"}"/><rect x="130" y="-460" width="170" height="470" fill="#000" opacity=".1"/><rect x="-326" y="-492" width="652" height="44" rx="12" fill="${noite ? "#544c78" : "#c98f5a"}"/>${luz ? `<circle cx="-170" cy="-250" r="190" fill="url(#clarao)" opacity="${luz}"/>` : ""}<rect x="-222" y="-310" width="110" height="120" rx="14" fill="${luz ? "#ffdf8a" : "#2b2648"}"/><path d="M-167 -310 V-190 M-222 -250 H-112" stroke="${noite ? "#4a4270" : "#a8703f"}" stroke-width="9"/>${ab ? `<circle cx="60" cy="-150" r="${n1(330 * ab)}" fill="url(#clarao)" opacity="${ab}"/>` : ""}<path d="M-40 10 V-240 Q60 -350 160 -240 V10Z" fill="${ab ? "#fff0b8" : "#2b2648"}"/><g transform="translate(-40 0) scale(${n1(1 - 0.78 * ab)} 1)"><path d="M0 10 V-240 Q100 -350 200 -240 V10Z" fill="#7a4a2c"/><path d="M50 0 V-280 M100 0 V-296 M150 0 V-280" stroke="#5a331d" stroke-width="8"/><circle cx="168" cy="-120" r="12" fill="${OURO}"/></g>`);
const vila = (c, t, n = "noite", l = 0.8) => { const N = n === "noite", q = TONS[N ? "noite" : "dia"]; return cam(c, vezes(8, (i) => g(-560 + i * 300, 1130, 0.8, casa(210, 230 + (i % 3) * 60, q[i % 4], { luz: N ? l * (i % 2) : 0 }))), 0.8); };
const disco = (x, y, r, id, c) => `<clipPath id="${id}"><circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}"/></clipPath>${clarao(x, y, r * 1.6, 0.8)}<g clip-path="url(#${id})">${c}</g><circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="none" stroke="#fff3c4" stroke-width="12"/>`;
// a Terra, que se acende pouco a pouco
const terraAcesa = (x, y, s, t, u) => clarao(x, y, 460 * s, 0.6) + g(x, y, s, mundo(1.6, 0)) + vezes(34, (i) => { const a = i * 2.4, r = 34 * Math.sqrt(i + 0.6) * s, q = pop(u * 1.3, i / 34, 0.12); return q <= 0 ? "" : clarao(x + C(a) * r, y + S(a) * r, 46 * s * q, 0.95) + `<circle cx="${n1(x + C(a) * r)}" cy="${n1(y + S(a) * r)}" r="${n1(5.5 * s * q)}" fill="#fff7cf"/>`; });
// três cruzes no monte, ao longe
const calvario = (x, y, s, a = "#4a2f38") => g(x, y, s, `<path d="M-620 60 Q-260 -60 0 -80 Q260 -60 620 60Z" fill="${a}"/>` + g(-150, -46, 0.62, cruz(1, a, a)) + g(150, -46, 0.62, cruz(1, a, a)) + g(0, -74, 0.95, cruz(1, a, a)));
const flores14 = (t, cs = ["#fff", "#ffd35c", "#ff9eb5"]) => (LARGO ? "" : [[90, 1560, 2.4], [330, 1700, 2.9], [640, 1580, 2.1], [860, 1740, 3], [1010, 1520, 2.2]].map(([x, y, s], i) => g(x, y, s, flor(t, i, cs[i % 3]))).join(""));
// igreja por dentro, com a luz entrando pelas janelas
function igreja14(c, t) {
  return ret("#e9d3a8") + cam(c, `<rect x="-900" y="-500" width="2900" height="1660" fill="#ecd9b2"/><path d="M200 1160 V420 Q540 60 880 420 V1160Z" fill="#f8ead0"/>${[-560, -200, 1280, 1640].map((x) => `<path d="M${x - 80} 860 V420 Q${x} 280 ${x + 80} 420 V860Z" fill="#9fd0e8"/><path d="M${x} 330 V860 M${x - 80} 560 H${x + 80} M${x - 80} 710 H${x + 80}" stroke="#c9a05a" stroke-width="12"/><path d="M${x - 80} 860 V420 Q${x} 280 ${x + 80} 420 V860Z" fill="none" stroke="#c9a05a" stroke-width="18"/>`).join("")}${[-20, 1100].map((x) => `<rect x="${x - 44}" y="200" width="88" height="960" fill="#fff6e2"/><rect x="${x + 10}" y="200" width="34" height="960" fill="#000" opacity=".07"/><rect x="${x - 64}" y="180" width="128" height="40" rx="8" fill="${OURO}"/>`).join("")}`, 0.85) + cam(c, `<rect x="-900" y="1150" width="2900" height="1300" fill="#c79b68"/>`);
}
function altar14(t) { return g(905, 1200, 1, `<ellipse cy="2" rx="62" ry="12" fill="#000" opacity=".16"/><path d="M-50 0 L-26 -30 H26 L50 0Z" fill="#a8814c"/><rect x="-9" y="-410" width="18" height="384" fill="#c9a05a"/>` + g(0, -400, 0.56, cristoNaCruz(1, 0, { halo: 0 }))) + `<rect x="270" y="1010" width="540" height="190" fill="#fffaf0"/><rect x="250" y="992" width="580" height="34" rx="6" fill="#fff"/><path d="M270 1150 H810" stroke="${OURO}" stroke-width="12"/><path d="M540 1060 V1130 M512 1084 H568" stroke="${OURO}" stroke-width="12" stroke-linecap="round"/>` + g(320, 994, 0.9, vela(t)) + g(760, 994, 0.9, vela(t + 2)) + g(640, 990, 0.72, calice()); }
const planos = [];
